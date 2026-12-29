// Kraken Review
// Slug: kraken-review
// Sources read 2026-12-25, no hands-on testing: kraken.re, github.com/mittagessen/kraken (README, releases 7.1-7.3, issues). Apache-2.0, no prices. No founder badge. HQ unset (academic project, no privacy policy or impressum).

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
    originalSource: 'https://kraken.re',
    nugget: {"angle": "open-source local text recognition for historical and non-Latin documents", "fact": "Kraken is an Apache-2.0 command-line and Python tool for automatic text recognition of historical and non-Latin documents; it runs on Linux and macOS and you choose the recognition models.", "sourceUrl": "https://kraken.re/main/getting_started.html", "readDate": "2026-12-25"},
    title: 'Kraken OCR Review: Open-Source Historical Script OCR',
    seoTitle: 'Kraken OCR Review: Open-Source Historical Script OCR',
    intro: 'Kraken is an open-source OCR system built for historical and non-Latin writing. Two points come before the first scan: the [installation guide](https://kraken.re/main/getting_started.html) names Linux and macOS only, and you download a recognition model yourself after installing. PromptQuorum has not installed or tested it.',
    metaDescription: 'Kraken is an Apache-2.0 command-line and Python tool that reads historical and non-Latin documents locally. Runs on Linux and macOS; you choose the models.',
    twitterDescription: 'Kraken is an Apache-2.0 command-line and Python tool that reads historical and non-Latin documents locally. Runs on Linux and macOS; you choose the models.',
    audience: 'Researchers, archivists and developers who transcribe historical or non-Latin documents on their own computer.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kraken OCR review',
    targetKeywords: [
      'Kraken OCR review',
      'kraken ocr',
      'kraken htr',
      'mittagessen kraken',
      'historical document ocr',
    ],
    current_models_mentioned: [
      'PP-OCRv6',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kraken is an Apache-2.0 command-line and Python tool for automatic text recognition of historical and non-Latin documents.** **It works through commands and models you choose yourself, so you can match the recognition model to your material.**',
    quickAnswerTop: {
      en: {
        question: 'Does Kraken run on Windows?',
        answer: 'The project’s installation guide names Linux and macOS, on x64 and ARM. Windows is not listed.',
        bullets: [
          'Free and open source under Apache-2.0.',
          'Install with `pipx` or `pip`.',
          'Models are fetched with `kraken get`.',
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
        label: 'Before You Install Kraken',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Kraken?',
        anchor: 'what-is-kraken',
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
            text: 'Kraken is an OCR engine that finds lines on a page image and transcribes them with a model you choose.',
          },
          {
            type: 'plain-terms',
            text: 'It turns photos or scans of old or unusual writing into text, using commands typed in a terminal.',
          },
        ],
        items: [
          'Maintenance: version [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) is dated 4 December 2026, so no stale-project warning applies.',
          'Scripts: right-to-left, bidirectional and top-to-bottom writing are supported.',
          'Output: ALTO, PageXML, abbyyXML and hOCR, with word boxes.',
          'Training: you can train layout and recognition models on your own pages.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Kraken',
        content: [
          '**Check your system and your script before you set it up.**',
        ],
        items: [
          'System: the [installation guide](https://kraken.re/main/getting_started.html) names Linux and macOS with Python 3.10 to 3.13. No Windows instructions are given.',
          'Models: recognition needs a downloaded model. Version [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) makes a multilingual medium model the default for `kraken ocr`.',
          'Accuracy: the maker’s own [score table](https://github.com/mittagessen/kraken/releases/tag/7.1) for the 7.1 base models varies widely by language, so test on your pages.',
          'Upgrades: [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) changes how PP-OCR models are padded; the maker says models trained earlier may need one or two epochs of fine-tuning.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Kraken.',
      },
      overview: {
        id: 'what-is-kraken',
        title: 'What Is Kraken?',
        content: [
          '**Kraken splits text recognition into layout analysis, recognition and output.** Each step is a command you can chain, or a call in the Python API.',
          'The project is developed at the École Pratique des Hautes Études, Université PSL. There is no graphical interface of its own; the documentation points to eScriptorium and other front ends.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install it in its own Python environment.** Then download a model.',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[kraken.re](https://kraken.re)',
          },
          {
            Option: 'pipx',
            'How to get it': '`pipx install kraken`',
          },
          {
            Option: 'PDF input',
            'How to get it': '`pip install kraken[pdf]`',
          },
          {
            Option: 'Default model',
            'How to get it': '`kraken get 10.5281/zenodo.21788409`',
          },
          {
            Option: 'Model list',
            'How to get it': '`kraken list`',
          },
          {
            Option: 'Source code',
            'How to get it': '[mittagessen/kraken](https://github.com/mittagessen/kraken), Apache-2.0',
          },
          {
            Option: 'Price',
            'How to get it': 'Free',
          },
        ],
        note: 'A basic run looks like `kraken -i image.tif image.txt segment -bl ocr`. The [guide](https://kraken.re/main/getting_started.html) also shows other models.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The documented strengths are hard material.**',
        ],
        items: [
          '**Layout:** trainable line detection and reading order.',
          '**Scripts:** right-to-left and top-to-bottom text.',
          '**Formats:** structured XML output for archives and editions.',
          '**Extensions:** a plugin system for segmentation and recognition.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Recognition runs on your own computer.** Installing and fetching models needs a network connection to package and model servers.',
          'The project is a library and command-line tool, so where your files go depends on any front end you add.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Historians and archivists** with manuscripts or early prints.',
          '**Developers** who want a Python OCR engine they can train.',
          '**Not for you** if you want a Windows desktop app for office scans.',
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
            Tool: '[OCRmyPDF](/power-local-llm/ocrmypdf-review)',
            'What it is': 'Adds a text layer to scanned PDFs',
            'Choose it when': 'you want searchable PDFs from printed pages',
          },
          {
            Tool: '[PaddleOCR](/power-local-llm/paddleocr-review)',
            'What it is': 'OCR toolkit with pretrained models',
            'Choose it when': 'you read modern printed or scene text',
          },
          {
            Tool: '[Marker](/power-local-llm/marker-review)',
            'What it is': 'Converts documents to Markdown',
            'Choose it when': 'you want structured text from PDFs',
          },
          {
            Tool: '[Docling](/power-local-llm/docling-review)',
            'What it is': 'Document parsing library',
            'Choose it when': 'you feed documents into AI pipelines',
          },
        ],
        note: 'We have not compared accuracy on any material.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Kraken free for commercial work?',
            a: 'The code is Apache-2.0. Check the licence of each model you download.',
          },
          {
            q: 'Do I need a GPU?',
            a: 'No GPU is listed as required. Version 7.2 notes that a GPU now speeds up segmentation noticeably.',
          },
          {
            q: 'Can I train my own model?',
            a: 'Yes, the ketos commands train layout, recognition and reading-order models.',
          },
          {
            q: 'Which languages does the default base model cover?',
            a: 'The 7.1 score table lists many European and Middle Eastern languages among others; Japanese, Korean and Chinese are not in that table.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kraken suits people with difficult historical or non-Latin material who accept a terminal and some model choice. For Windows or everyday office scans, another tool is the simpler start.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[kraken.re](https://kraken.re), official documentation.',
          '[Getting Started](https://kraken.re/main/getting_started.html), installation and first run.',
          '[README](https://github.com/mittagessen/kraken#readme), features and funding.',
          '[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3), release of 4 December 2026.',
          '[7.1](https://github.com/mittagessen/kraken/releases/tag/7.1), PP-OCRv6 base models and scores.',
          '[Issues](https://github.com/mittagessen/kraken/issues), open reports.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OCRmyPDF Review](/power-local-llm/ocrmypdf-review), searchable PDFs.',
          '[PaddleOCR Review](/power-local-llm/paddleocr-review), a general OCR toolkit.',
          '[RapidOCR Review](/power-local-llm/rapidocr-review), a small cross-platform OCR library.',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Kraken OCR Review: Open-Source Historical Script OCR',
      description: 'Kraken is an Apache-2.0 command-line and Python tool that reads historical and non-Latin documents locally. Runs on Linux and macOS; you choose the models.',
      url: 'https://www.promptquorum.com/power-local-llm/kraken-review',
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
        audienceType: 'Researchers, archivists and developers who transcribe historical or non-Latin documents on their own computer.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Kraken OCR',
        },
        {
          '@type': 'Thing',
          name: 'Optical character recognition',
        },
        {
          '@type': 'Thing',
          name: 'Historical documents',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/kraken-review',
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
          name: 'Kraken Review',
          item: 'https://www.promptquorum.com/power-local-llm/kraken-review',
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
    title: 'Kraken OCR im Check: Open-Source-OCR für alte Schriften',
    seoTitle: 'Kraken OCR im Check: Open-Source-OCR für alte Schriften',
    intro: 'Kraken ist ein quelloffenes OCR-System für historische und nichtlateinische Schriften. Zwei Punkte vorab: Die [Installationsanleitung](https://kraken.re/main/getting_started.html) nennt nur Linux und macOS, und ein Erkennungsmodell laden Sie nach der Installation selbst. PromptQuorum hat das Programm weder installiert noch getestet.',
    metaDescription: 'Kraken ist ein Apache-2.0-Kommandozeilen- und Python-Tool, das historische und nichtlateinische Dokumente lokal liest. Linux und macOS, Modelle wählbar.',
    twitterDescription: 'Kraken ist ein Apache-2.0-Kommandozeilen- und Python-Tool, das historische und nichtlateinische Dokumente lokal liest. Linux und macOS, Modelle wählbar.',
    audience: 'Forschende, Archivare und Entwickler, die historische oder nichtlateinische Dokumente auf dem eigenen Rechner transkribieren.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kraken OCR Test',
    targetKeywords: [
      'Kraken OCR Test',
      'kraken ocr',
      'kraken htr',
      'mittagessen kraken',
      'ocr historische dokumente',
    ],
    current_models_mentioned: [
      'PP-OCRv6',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kraken ist ein Kommandozeilen- und Python-Werkzeug unter Apache-2.0 für die Texterkennung historischer und nichtlateinischer Dokumente.** **Es arbeitet mit Befehlen und Modellen, die Sie selbst wählen, sodass Sie das Erkennungsmodell auf Ihr Material abstimmen können.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Kraken unter Windows?',
        answer: 'Die Installationsanleitung des Projekts nennt Linux und macOS auf x64 und ARM. Windows ist nicht aufgeführt.',
        bullets: [
          'Kostenlos und quelloffen unter Apache-2.0.',
          'Installation mit `pipx` oder `pip`.',
          'Modelle werden mit `kraken get` geladen.',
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
        label: 'Bevor Sie Kraken installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Kraken?',
        anchor: 'what-is-kraken',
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
            text: 'Kraken ist eine OCR-Engine, die Zeilen auf einem Seitenbild findet und mit einem gewählten Modell transkribiert.',
          },
          {
            type: 'plain-terms',
            text: 'Es macht aus Fotos oder Scans alter oder ungewöhnlicher Schrift Text, gesteuert über Befehle im Terminal.',
          },
        ],
        items: [
          'Pflege: Version [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) stammt vom 4. Dezember 2026, daher keine Warnung wegen Stillstands.',
          'Schriften: rechtsläufige, bidirektionale und von oben nach unten laufende Schrift wird unterstützt.',
          'Ausgabe: ALTO, PageXML, abbyyXML und hOCR mit Wortrahmen.',
          'Training: Layout- und Erkennungsmodelle lassen sich mit eigenen Seiten trainieren.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Kraken installieren',
        content: [
          '**Prüfen Sie vor der Einrichtung Ihr System und Ihre Schrift.**',
        ],
        items: [
          'System: Die [Installationsanleitung](https://kraken.re/main/getting_started.html) nennt Linux und macOS mit Python 3.10 bis 3.13. Anweisungen für Windows gibt es nicht.',
          'Modelle: Die Erkennung braucht ein geladenes Modell. Ab Version [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) ist ein mehrsprachiges mittleres Modell Standard für `kraken ocr`.',
          'Genauigkeit: Die [Werte des Entwicklers](https://github.com/mittagessen/kraken/releases/tag/7.1) für die Basismodelle von 7.1 schwanken stark je nach Sprache; testen Sie eigene Seiten.',
          'Update: [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) ändert das Padding von PP-OCR-Modellen; laut Entwickler brauchen früher trainierte Modelle eventuell ein bis zwei Epochen Nachtraining.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Kraken weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-kraken',
        title: 'Was ist Kraken?',
        content: [
          '**Kraken teilt die Texterkennung in Layoutanalyse, Erkennung und Ausgabe.** Jeder Schritt ist ein verkettbarer Befehl oder ein Aufruf der Python-API.',
          'Entwickelt wird es an der École Pratique des Hautes Études, Université PSL. Eine eigene grafische Oberfläche gibt es nicht; die Dokumentation verweist auf eScriptorium und andere Frontends.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Installieren Sie in eine eigene Python-Umgebung.** Danach laden Sie ein Modell.',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Website',
            Bezug: '[kraken.re](https://kraken.re)',
          },
          {
            Option: 'pipx',
            Bezug: '`pipx install kraken`',
          },
          {
            Option: 'PDF-Eingabe',
            Bezug: '`pip install kraken[pdf]`',
          },
          {
            Option: 'Standardmodell',
            Bezug: '`kraken get 10.5281/zenodo.21788409`',
          },
          {
            Option: 'Modellliste',
            Bezug: '`kraken list`',
          },
          {
            Option: 'Quellcode',
            Bezug: '[mittagessen/kraken](https://github.com/mittagessen/kraken), Apache-2.0',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos',
          },
        ],
        note: 'Ein einfacher Lauf: `kraken -i image.tif image.txt segment -bl ocr`. Die [Anleitung](https://kraken.re/main/getting_started.html) zeigt auch andere Modelle.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Die dokumentierten Stärken liegen bei schwierigem Material.**',
        ],
        items: [
          '**Layout:** trainierbare Zeilenerkennung und Lesereihenfolge.',
          '**Schriften:** rechtsläufiger und vertikaler Text.',
          '**Formate:** strukturierte XML-Ausgabe für Archive und Editionen.',
          '**Erweiterungen:** ein Plugin-System für Segmentierung und Erkennung.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die Erkennung läuft auf Ihrem Rechner.** Installation und Modell-Download brauchen eine Verbindung zu Paket- und Modellservern.',
          'Kraken ist Bibliothek und Kommandozeilenwerkzeug; wohin Dateien gehen, hängt von einem zusätzlichen Frontend ab.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die Software eignet',
        items: [
          '**Historiker und Archivare** mit Handschriften oder frühen Drucken.',
          '**Entwickler**, die eine trainierbare Python-OCR suchen.',
          '**Nichts für Sie**, wenn Sie eine Windows-App für Büroscans wollen.',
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
            Programm: '[OCRmyPDF](/de/power-local-llm/ocrmypdf-review)',
            'Was es ist': 'Fügt gescannten PDFs eine Textebene hinzu',
            'Passend, wenn': 'Sie durchsuchbare PDFs aus Druckseiten wollen',
          },
          {
            Programm: '[PaddleOCR](/de/power-local-llm/paddleocr-review)',
            'Was es ist': 'OCR-Baukasten mit vortrainierten Modellen',
            'Passend, wenn': 'Sie modernen Druck oder Szenentext lesen',
          },
          {
            Programm: '[Marker](/de/power-local-llm/marker-review)',
            'Was es ist': 'Wandelt Dokumente in Markdown um',
            'Passend, wenn': 'Sie strukturierten Text aus PDFs wollen',
          },
          {
            Programm: '[Docling](/de/power-local-llm/docling-review)',
            'Was es ist': 'Bibliothek zum Parsen von Dokumenten',
            'Passend, wenn': 'Sie Dokumente in KI-Pipelines geben',
          },
        ],
        note: 'Die Genauigkeit haben wir an keinem Material verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Darf ich Kraken kommerziell nutzen?',
            a: 'Der Code steht unter Apache-2.0. Prüfen Sie die Lizenz jedes geladenen Modells.',
          },
          {
            q: 'Brauche ich eine GPU?',
            a: 'Eine GPU ist nicht als Voraussetzung genannt. Laut 7.2 beschleunigt sie die Segmentierung deutlich.',
          },
          {
            q: 'Kann ich ein eigenes Modell trainieren?',
            a: 'Ja, die ketos-Befehle trainieren Layout-, Erkennungs- und Lesereihenfolge-Modelle.',
          },
          {
            q: 'Deckt das Basismodell Deutsch ab?',
            a: 'Die Tabelle zu 7.1 führt Deutsch auf, für deutsche Kurzschrift mit deutlich höherer Fehlerquote.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Kraken passt zu schwierigem historischem oder nichtlateinischem Material, wenn Terminal und Modellwahl kein Hindernis sind. Für Windows oder Büroscans ist ein anderes Programm der einfachere Start.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[kraken.re](https://kraken.re), offizielle Dokumentation.',
          '[Getting Started](https://kraken.re/main/getting_started.html), Installation und erster Lauf.',
          '[README](https://github.com/mittagessen/kraken#readme), Funktionen und Förderung.',
          '[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3), Version vom 4. Dezember 2026.',
          '[7.1](https://github.com/mittagessen/kraken/releases/tag/7.1), PP-OCRv6-Basismodelle und Werte.',
          '[Issues](https://github.com/mittagessen/kraken/issues), offene Meldungen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[OCRmyPDF Review](/de/power-local-llm/ocrmypdf-review), durchsuchbare PDFs.',
          '[PaddleOCR Review](/de/power-local-llm/paddleocr-review), ein allgemeiner OCR-Baukasten.',
          '[RapidOCR Review](/de/power-local-llm/rapidocr-review), eine kleine plattformübergreifende OCR-Bibliothek.',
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
    title: 'Kraken OCR : OCR open source pour écritures anciennes',
    seoTitle: 'Kraken OCR : OCR open source pour écritures anciennes',
    intro: 'Kraken est un système d’OCR open source conçu pour les écritures historiques et non latines. Deux points avant le premier scan : le [guide d’installation](https://kraken.re/main/getting_started.html) ne cite que Linux et macOS, et vous téléchargez vous-même un modèle de reconnaissance. PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Kraken est un outil Apache-2.0 en ligne de commande et Python qui lit en local les documents historiques et non latins. Linux et macOS, modèles au choix.',
    twitterDescription: 'Kraken est un outil Apache-2.0 en ligne de commande et Python qui lit en local les documents historiques et non latins. Linux et macOS, modèles au choix.',
    audience: 'Chercheurs, archivistes et développeurs qui transcrivent des documents historiques ou non latins sur leur propre ordinateur.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Kraken OCR',
    targetKeywords: [
      'avis Kraken OCR',
      'kraken ocr',
      'kraken htr',
      'mittagessen kraken',
      'ocr documents historiques',
    ],
    current_models_mentioned: [
      'PP-OCRv6',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kraken est un outil en ligne de commande et en Python sous Apache-2.0 pour reconnaître le texte de documents historiques et non latins.** **Il fonctionne par commandes et avec des modèles que vous choisissez, ce qui permet d’adapter la reconnaissance à vos documents.**',
    quickAnswerTop: {
      fr: {
        question: 'Kraken fonctionne-t-il sous Windows ?',
        answer: 'Le guide d’installation du projet cite Linux et macOS, en x64 et ARM. Windows n’y figure pas.',
        bullets: [
          'Gratuit et open source sous Apache-2.0.',
          'Installation par `pipx` ou `pip`.',
          'Les modèles se récupèrent avec `kraken get`.',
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
        label: 'Avant d’installer Kraken',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Kraken ?',
        anchor: 'what-is-kraken',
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
            text: 'Kraken est un moteur d’OCR qui repère les lignes d’une image de page et les transcrit avec le modèle choisi.',
          },
          {
            type: 'plain-terms',
            text: 'Il transforme des photos ou scans d’écritures anciennes ou rares en texte, via des commandes dans un terminal.',
          },
        ],
        items: [
          'Suivi : la version [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) date du 4 décembre 2026, aucun avertissement de projet inactif.',
          'Écritures : droite à gauche, bidirectionnelles et verticales sont prises en charge.',
          'Sorties : ALTO, PageXML, abbyyXML et hOCR, avec les cadres des mots.',
          'Entraînement : on peut entraîner les modèles sur ses propres pages.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Kraken',
        content: [
          '**Vérifiez votre système et votre écriture avant l’installation.**',
        ],
        items: [
          'Système : le [guide d’installation](https://kraken.re/main/getting_started.html) cite Linux et macOS avec Python 3.10 à 3.13. Aucune consigne pour Windows.',
          'Modèles : la reconnaissance exige un modèle téléchargé. La version [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) prend un modèle multilingue moyen par défaut pour `kraken ocr`.',
          'Précision : les [scores publiés par le développeur](https://github.com/mittagessen/kraken/releases/tag/7.1) pour les modèles 7.1 varient beaucoup selon la langue ; testez vos pages.',
          'Mise à jour : la [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) modifie le remplissage des modèles PP-OCR ; selon le développeur, les anciens modèles peuvent demander une à deux époques de réglage fin.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Kraken.',
      },
      overview: {
        id: 'what-is-kraken',
        title: 'Qu’est-ce que Kraken ?',
        content: [
          '**Kraken découpe la reconnaissance en analyse de mise en page, lecture et sortie.** Chaque étape est une commande à enchaîner ou un appel de l’API Python.',
          'Il est développé à l’École Pratique des Hautes Études, Université PSL. Il n’a pas d’interface graphique propre ; la documentation renvoie à eScriptorium et à d’autres interfaces.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Installez-le dans son propre environnement Python.** Puis téléchargez un modèle.',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[kraken.re](https://kraken.re)',
          },
          {
            Option: 'pipx',
            'Comment l’obtenir': '`pipx install kraken`',
          },
          {
            Option: 'Entrée PDF',
            'Comment l’obtenir': '`pip install kraken[pdf]`',
          },
          {
            Option: 'Modèle par défaut',
            'Comment l’obtenir': '`kraken get 10.5281/zenodo.21788409`',
          },
          {
            Option: 'Liste des modèles',
            'Comment l’obtenir': '`kraken list`',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[mittagessen/kraken](https://github.com/mittagessen/kraken), Apache-2.0',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit',
          },
        ],
        note: 'Un essai simple : `kraken -i image.tif image.txt segment -bl ocr`. Le [guide](https://kraken.re/main/getting_started.html) montre aussi d’autres modèles.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Les points forts documentés concernent les documents difficiles.**',
        ],
        items: [
          '**Mise en page :** détection des lignes et ordre de lecture entraînables.',
          '**Écritures :** texte de droite à gauche et vertical.',
          '**Formats :** sorties XML structurées pour archives et éditions.',
          '**Extensions :** un système de plugins.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: [
          '**La reconnaissance s’exécute sur votre ordinateur.** L’installation et les modèles demandent une connexion à des serveurs de paquets et de modèles.',
          'Kraken est une bibliothèque en ligne de commande ; le trajet des fichiers dépend de l’interface que vous ajoutez.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse l’outil',
        items: [
          '**Historiens et archivistes** avec manuscrits ou imprimés anciens.',
          '**Développeurs** qui veulent un moteur d’OCR Python entraînable.',
          '**Pas pour vous** si vous cherchez une application Windows pour des scans de bureau.',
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
            Outil: '[OCRmyPDF](/fr/power-local-llm/ocrmypdf-review)',
            'Ce que c’est': 'Ajoute une couche de texte aux PDF scannés',
            'À choisir si': 'vous voulez des PDF interrogeables',
          },
          {
            Outil: '[PaddleOCR](/fr/power-local-llm/paddleocr-review)',
            'Ce que c’est': 'Boîte à outils OCR avec modèles préentraînés',
            'À choisir si': 'vous lisez de l’imprimé moderne ou du texte en scène',
          },
          {
            Outil: '[Marker](/fr/power-local-llm/marker-review)',
            'Ce que c’est': 'Convertit des documents en Markdown',
            'À choisir si': 'vous voulez un texte structuré issu de PDF',
          },
          {
            Outil: '[Docling](/fr/power-local-llm/docling-review)',
            'Ce que c’est': 'Bibliothèque d’analyse de documents',
            'À choisir si': 'vous alimentez des chaînes d’IA',
          },
        ],
        note: 'Nous n’avons comparé la précision sur aucun corpus.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Kraken est-il utilisable en entreprise ?',
            a: 'Le code est sous Apache-2.0. Vérifiez la licence de chaque modèle téléchargé.',
          },
          {
            q: 'Faut-il un GPU ?',
            a: 'Aucun GPU n’est indiqué comme requis. La 7.2 précise qu’il accélère nettement la segmentation.',
          },
          {
            q: 'Peut-on entraîner son modèle ?',
            a: 'Oui, les commandes ketos entraînent mise en page, reconnaissance et ordre de lecture.',
          },
          {
            q: 'Le modèle de base couvre-t-il le français ?',
            a: 'Le tableau de la 7.1 liste le français et le moyen français.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kraken convient aux documents historiques ou non latins difficiles, si le terminal et le choix des modèles ne vous freinent pas. Sous Windows ou pour des scans courants, un autre outil est plus simple.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[kraken.re](https://kraken.re), documentation officielle.',
          '[Getting Started](https://kraken.re/main/getting_started.html), installation et premier essai.',
          '[README](https://github.com/mittagessen/kraken#readme), fonctions et financement.',
          '[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3), version du 4 décembre 2026.',
          '[7.1](https://github.com/mittagessen/kraken/releases/tag/7.1), modèles PP-OCRv6 et scores.',
          '[Issues](https://github.com/mittagessen/kraken/issues), signalements ouverts.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[OCRmyPDF Review](/fr/power-local-llm/ocrmypdf-review), PDF interrogeables.',
          '[PaddleOCR Review](/fr/power-local-llm/paddleocr-review), une boîte à outils OCR générale.',
          '[RapidOCR Review](/fr/power-local-llm/rapidocr-review), une petite bibliothèque OCR multiplateforme.',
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
    title: 'Kraken OCR: OCR de código abierto para escrituras antiguas',
    seoTitle: 'Kraken OCR: OCR de código abierto para escrituras antiguas',
    intro: 'Kraken es un sistema de OCR de código abierto pensado para escrituras históricas y no latinas. Dos puntos antes del primer escaneo: la [guía de instalación](https://kraken.re/main/getting_started.html) solo cita Linux y macOS, y el modelo de reconocimiento lo descargas tú después. PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Kraken es una herramienta Apache-2.0 de línea de comandos y Python que lee en local documentos históricos y no latinos. Linux y macOS; tú eliges modelos.',
    twitterDescription: 'Kraken es una herramienta Apache-2.0 de línea de comandos y Python que lee en local documentos históricos y no latinos. Linux y macOS; tú eliges modelos.',
    audience: 'Investigadores, archiveros y desarrolladores que transcriben documentos históricos o no latinos en su propio equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kraken OCR opinión',
    targetKeywords: [
      'Kraken OCR opinión',
      'kraken ocr',
      'kraken htr',
      'mittagessen kraken',
      'ocr documentos históricos',
    ],
    current_models_mentioned: [
      'PP-OCRv6',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kraken es una herramienta de línea de comandos y Python bajo Apache-2.0 para reconocer texto en documentos históricos y no latinos.** **Funciona con comandos y con modelos que eliges tú, así que puedes ajustar el modelo de reconocimiento a tu material.**',
    quickAnswerTop: {
      es: {
        question: '¿Kraken funciona en Windows?',
        answer: 'La guía de instalación del proyecto cita Linux y macOS, en x64 y ARM. Windows no aparece.',
        bullets: [
          'Gratis y de código abierto bajo Apache-2.0.',
          'Se instala con `pipx` o `pip`.',
          'Los modelos se obtienen con `kraken get`.',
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
        label: 'Antes de instalar Kraken',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Kraken?',
        anchor: 'what-is-kraken',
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
            text: 'Kraken es un motor de OCR que localiza las líneas de una página y las transcribe con el modelo que elijas.',
          },
          {
            type: 'plain-terms',
            text: 'Convierte fotos o escaneos de escritura antigua o poco común en texto, con comandos en una terminal.',
          },
        ],
        items: [
          'Mantenimiento: la versión [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) es del 4 de diciembre de 2026, así que no hay aviso de proyecto parado.',
          'Escrituras: admite derecha a izquierda, bidireccional y vertical.',
          'Salida: ALTO, PageXML, abbyyXML y hOCR, con cajas de palabras.',
          'Entrenamiento: puedes entrenar modelos con tus propias páginas.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Kraken',
        content: [
          '**Comprueba tu sistema y tu escritura antes de instalar.**',
        ],
        items: [
          'Sistema: la [guía de instalación](https://kraken.re/main/getting_started.html) cita Linux y macOS con Python 3.10 a 3.13. No da instrucciones para Windows.',
          'Modelos: el reconocimiento necesita un modelo descargado. La versión [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) usa por defecto un modelo multilingüe mediano en `kraken ocr`.',
          'Precisión: las [cifras del desarrollador](https://github.com/mittagessen/kraken/releases/tag/7.1) para los modelos 7.1 varían mucho según el idioma; prueba tus páginas.',
          'Actualización: la [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) cambia el relleno de los modelos PP-OCR; según el desarrollador, los modelos anteriores pueden necesitar una o dos épocas de ajuste.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Kraken.',
      },
      overview: {
        id: 'what-is-kraken',
        title: '¿Qué es Kraken?',
        content: [
          '**Kraken divide el reconocimiento en análisis de página, lectura y salida.** Cada paso es un comando encadenable o una llamada a la API de Python.',
          'Se desarrolla en la École Pratique des Hautes Études, Université PSL. No tiene interfaz gráfica propia; la documentación remite a eScriptorium y otras interfaces.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Instálalo en su propio entorno de Python.** Después descarga un modelo.',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[kraken.re](https://kraken.re)',
          },
          {
            'Opción': 'pipx',
            'Cómo obtenerlo': '`pipx install kraken`',
          },
          {
            'Opción': 'Entrada PDF',
            'Cómo obtenerlo': '`pip install kraken[pdf]`',
          },
          {
            'Opción': 'Modelo por defecto',
            'Cómo obtenerlo': '`kraken get 10.5281/zenodo.21788409`',
          },
          {
            'Opción': 'Lista de modelos',
            'Cómo obtenerlo': '`kraken list`',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[mittagessen/kraken](https://github.com/mittagessen/kraken), Apache-2.0',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis',
          },
        ],
        note: 'Un ejemplo básico: `kraken -i image.tif image.txt segment -bl ocr`. La [guía](https://kraken.re/main/getting_started.html) muestra también otros modelos.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Los puntos fuertes documentados son los materiales difíciles.**',
        ],
        items: [
          '**Diseño de página:** detección de líneas y orden de lectura entrenables.',
          '**Escrituras:** texto de derecha a izquierda y vertical.',
          '**Formatos:** salida XML estructurada para archivos y ediciones.',
          '**Extensiones:** un sistema de plugins.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El reconocimiento se ejecuta en tu equipo.** Instalar y descargar modelos requiere conexión con servidores de paquetes y modelos.',
          'Kraken es una biblioteca de línea de comandos; el destino de tus archivos depende de la interfaz que añadas.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le conviene',
        items: [
          '**Historiadores y archiveros** con manuscritos o impresos antiguos.',
          '**Desarrolladores** que quieren un motor OCR en Python entrenable.',
          '**No es para ti** si buscas una app de Windows para escaneos de oficina.',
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
            Herramienta: '[OCRmyPDF](/es/power-local-llm/ocrmypdf-review)',
            'Qué es': 'Añade capa de texto a PDF escaneados',
            'Elígela si': 'quieres PDF con búsqueda',
          },
          {
            Herramienta: '[PaddleOCR](/es/power-local-llm/paddleocr-review)',
            'Qué es': 'Conjunto OCR con modelos preentrenados',
            'Elígela si': 'lees impreso moderno o texto en escenas',
          },
          {
            Herramienta: '[Marker](/es/power-local-llm/marker-review)',
            'Qué es': 'Convierte documentos a Markdown',
            'Elígela si': 'quieres texto estructurado a partir de PDF',
          },
          {
            Herramienta: '[Docling](/es/power-local-llm/docling-review)',
            'Qué es': 'Biblioteca de análisis de documentos',
            'Elígela si': 'alimentas flujos de IA',
          },
        ],
        note: 'No hemos comparado la precisión en ningún material.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar Kraken en el trabajo?',
            a: 'El código es Apache-2.0. Revisa la licencia de cada modelo que descargues.',
          },
          {
            q: '¿Necesito GPU?',
            a: 'No se indica que haga falta. La 7.2 señala que acelera bastante la segmentación.',
          },
          {
            q: '¿Puedo entrenar mi modelo?',
            a: 'Sí, los comandos ketos entrenan diseño, reconocimiento y orden de lectura.',
          },
          {
            q: '¿El modelo base cubre el español?',
            a: 'La tabla de la 7.1 incluye el español.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Kraken encaja con material histórico o no latino difícil si no te frenan la terminal ni elegir modelos. En Windows o para escaneos corrientes, otra herramienta es un comienzo más sencillo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[kraken.re](https://kraken.re), documentación oficial.',
          '[Getting Started](https://kraken.re/main/getting_started.html), instalación y primer uso.',
          '[README](https://github.com/mittagessen/kraken#readme), funciones y financiación.',
          '[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3), versión del 4 de diciembre de 2026.',
          '[7.1](https://github.com/mittagessen/kraken/releases/tag/7.1), modelos PP-OCRv6 y cifras.',
          '[Issues](https://github.com/mittagessen/kraken/issues), informes abiertos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[OCRmyPDF Review](/es/power-local-llm/ocrmypdf-review), PDF con búsqueda.',
          '[PaddleOCR Review](/es/power-local-llm/paddleocr-review), un conjunto OCR general.',
          '[RapidOCR Review](/es/power-local-llm/rapidocr-review), una biblioteca OCR pequeña y multiplataforma.',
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
    title: 'Kraken OCR: OCR open source para escritas históricas',
    seoTitle: 'Kraken OCR: OCR open source para escritas históricas',
    intro: 'O Kraken é um sistema de OCR de código aberto para escritas históricas e não latinas. Dois pontos antes da primeira digitalização: o [guia de instalação](https://kraken.re/main/getting_started.html) cita apenas Linux e macOS, e você baixa o modelo de reconhecimento depois de instalar. A PromptQuorum não o instalou nem testou.',
    metaDescription: 'Kraken é uma ferramenta Apache-2.0 de linha de comando e Python que lê localmente documentos históricos e não latinos. Linux e macOS; você escolhe modelos.',
    twitterDescription: 'Kraken é uma ferramenta Apache-2.0 de linha de comando e Python que lê localmente documentos históricos e não latinos. Linux e macOS; você escolhe modelos.',
    audience: 'Pesquisadores, arquivistas e desenvolvedores que transcrevem documentos históricos ou não latinos no próprio computador.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kraken OCR análise',
    targetKeywords: [
      'Kraken OCR análise',
      'kraken ocr',
      'kraken htr',
      'mittagessen kraken',
      'ocr documentos históricos',
    ],
    current_models_mentioned: [
      'PP-OCRv6',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Kraken é uma ferramenta de linha de comando e Python sob Apache-2.0 para reconhecer texto em documentos históricos e não latinos.** **Funciona por comandos e com modelos que você escolhe, então dá para adequar o modelo de reconhecimento ao seu material.**',
    quickAnswerTop: {
      pt: {
        question: 'O Kraken roda no Windows?',
        answer: 'O guia de instalação do projeto cita Linux e macOS, em x64 e ARM. O Windows não aparece.',
        bullets: [
          'Gratuito e de código aberto sob Apache-2.0.',
          'Instala com `pipx` ou `pip`.',
          'Os modelos são baixados com `kraken get`.',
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
        label: 'Antes de instalar o Kraken',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Kraken?',
        anchor: 'what-is-kraken',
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
            text: 'O Kraken é um motor de OCR que encontra as linhas de uma página e as transcreve com o modelo escolhido.',
          },
          {
            type: 'plain-terms',
            text: 'Ele transforma fotos ou digitalizações de escrita antiga ou incomum em texto, com comandos no terminal.',
          },
        ],
        items: [
          'Manutenção: a versão [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) é de 4 de dezembro de 2026, portanto não há aviso de projeto parado.',
          'Escritas: aceita da direita para a esquerda, bidirecional e vertical.',
          'Saída: ALTO, PageXML, abbyyXML e hOCR, com caixas de palavras.',
          'Treino: é possível treinar modelos com suas próprias páginas.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Kraken',
        content: [
          '**Confira seu sistema e sua escrita antes de instalar.**',
        ],
        items: [
          'Sistema: o [guia de instalação](https://kraken.re/main/getting_started.html) cita Linux e macOS com Python 3.10 a 3.13. Não há instruções para Windows.',
          'Modelos: o reconhecimento precisa de um modelo baixado. A versão [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) usa por padrão um modelo multilíngue médio no `kraken ocr`.',
          'Precisão: os [números do desenvolvedor](https://github.com/mittagessen/kraken/releases/tag/7.1) para os modelos 7.1 variam muito por idioma; teste suas páginas.',
          'Atualização: a [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) muda o preenchimento dos modelos PP-OCR; segundo o desenvolvedor, modelos antigos podem precisar de uma ou duas épocas de ajuste.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Kraken.',
      },
      overview: {
        id: 'what-is-kraken',
        title: 'O que é o Kraken?',
        content: [
          '**O Kraken divide o reconhecimento em análise de layout, leitura e saída.** Cada etapa é um comando encadeável ou uma chamada da API Python.',
          'É desenvolvido na École Pratique des Hautes Études, Université PSL. Não tem interface gráfica própria; a documentação indica o eScriptorium e outras interfaces.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale em um ambiente Python próprio.** Depois baixe um modelo.',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[kraken.re](https://kraken.re)',
          },
          {
            'Opção': 'pipx',
            'Como obter': '`pipx install kraken`',
          },
          {
            'Opção': 'Entrada PDF',
            'Como obter': '`pip install kraken[pdf]`',
          },
          {
            'Opção': 'Modelo padrão',
            'Como obter': '`kraken get 10.5281/zenodo.21788409`',
          },
          {
            'Opção': 'Lista de modelos',
            'Como obter': '`kraken list`',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[mittagessen/kraken](https://github.com/mittagessen/kraken), Apache-2.0',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito',
          },
        ],
        note: 'Um exemplo básico: `kraken -i image.tif image.txt segment -bl ocr`. O [guia](https://kraken.re/main/getting_started.html) mostra também outros modelos.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Os pontos fortes documentados são materiais difíceis.**',
        ],
        items: [
          '**Layout:** detecção de linhas e ordem de leitura treináveis.',
          '**Escritas:** texto da direita para a esquerda e vertical.',
          '**Formatos:** saída XML estruturada para arquivos e edições.',
          '**Extensões:** um sistema de plugins.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O reconhecimento roda no seu computador.** Instalar e baixar modelos exige conexão com servidores de pacotes e modelos.',
          'O Kraken é uma biblioteca de linha de comando; o destino dos arquivos depende da interface que você acrescentar.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Historiadores e arquivistas** com manuscritos ou impressos antigos.',
          '**Desenvolvedores** que querem um motor OCR em Python treinável.',
          '**Não é para você** se procura um app Windows para digitalizações de escritório.',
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
            Ferramenta: '[OCRmyPDF](/pt/power-local-llm/ocrmypdf-review)',
            'O que é': 'Adiciona camada de texto a PDFs digitalizados',
            'Escolha quando': 'você quer PDFs pesquisáveis',
          },
          {
            Ferramenta: '[PaddleOCR](/pt/power-local-llm/paddleocr-review)',
            'O que é': 'Conjunto de OCR com modelos pré-treinados',
            'Escolha quando': 'você lê impresso moderno ou texto em cenas',
          },
          {
            Ferramenta: '[Marker](/pt/power-local-llm/marker-review)',
            'O que é': 'Converte documentos em Markdown',
            'Escolha quando': 'você quer texto estruturado a partir de PDF',
          },
          {
            Ferramenta: '[Docling](/pt/power-local-llm/docling-review)',
            'O que é': 'Biblioteca de análise de documentos',
            'Escolha quando': 'você alimenta fluxos de IA',
          },
        ],
        note: 'Não comparamos a precisão em nenhum material.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o Kraken no trabalho?',
            a: 'O código é Apache-2.0. Confira a licença de cada modelo baixado.',
          },
          {
            q: 'Preciso de GPU?',
            a: 'Nenhuma é listada como obrigatória. A 7.2 diz que ela acelera bastante a segmentação.',
          },
          {
            q: 'Posso treinar meu modelo?',
            a: 'Sim, os comandos ketos treinam layout, reconhecimento e ordem de leitura.',
          },
          {
            q: 'O modelo base cobre o português?',
            a: 'A tabela da 7.1 inclui o português, com taxa de erro maior que a média geral nos dados do desenvolvedor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Kraken combina com material histórico ou não latino difícil, se o terminal e a escolha de modelos não forem obstáculo. No Windows ou para digitalizações comuns, outra ferramenta é um começo mais simples.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[kraken.re](https://kraken.re), documentação oficial.',
          '[Getting Started](https://kraken.re/main/getting_started.html), instalação e primeiro uso.',
          '[README](https://github.com/mittagessen/kraken#readme), funções e financiamento.',
          '[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3), versão de 4 de dezembro de 2026.',
          '[7.1](https://github.com/mittagessen/kraken/releases/tag/7.1), modelos PP-OCRv6 e números.',
          '[Issues](https://github.com/mittagessen/kraken/issues), relatos abertos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[OCRmyPDF Review](/pt/power-local-llm/ocrmypdf-review), PDFs pesquisáveis.',
          '[PaddleOCR Review](/pt/power-local-llm/paddleocr-review), um conjunto OCR geral.',
          '[RapidOCR Review](/pt/power-local-llm/rapidocr-review), uma biblioteca OCR pequena e multiplataforma.',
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
    title: 'Kraken OCR：歴史的文字のオープンソースOCR',
    seoTitle: 'Kraken OCR：歴史的文字のオープンソースOCR',
    intro: 'Krakenは、歴史資料や非ラテン文字向けのオープンソースOCRです。始める前の要点は二つあります。[導入ガイド](https://kraken.re/main/getting_started.html)の対象はLinuxとmacOSだけで、認識モデルは導入後に自分でダウンロードします。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'KrakenはApache-2.0のコマンドライン／Pythonツールで、歴史的文書や非ラテン文字の文書をローカルで読み取ります。LinuxとmacOSで動作し、モデルは自分で選びます。',
    twitterDescription: 'KrakenはApache-2.0のコマンドライン／Pythonツールで、歴史的文書や非ラテン文字の文書をローカルで読み取ります。LinuxとmacOSで動作し、モデルは自分で選びます。',
    audience: '歴史資料や非ラテン文字の文書を自分のPCで翻刻したい研究者、アーキビスト、開発者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kraken OCR レビュー',
    targetKeywords: [
      'Kraken OCR レビュー',
      'kraken ocr',
      'kraken htr',
      'mittagessen kraken',
      '古文書 ocr',
    ],
    current_models_mentioned: [
      'PP-OCRv6',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Krakenは、歴史資料や非ラテン文字の文書を読み取る、Apache-2.0のコマンドライン兼Pythonツールです。** **コマンドと自分で選ぶモデルで動作するため、資料に合わせて認識モデルを選べます。**',
    quickAnswerTop: {
      ja: {
        question: 'KrakenはWindowsで動きますか？',
        answer: 'プロジェクトの導入ガイドが挙げるのは、x64とARMのLinuxとmacOSです。Windowsは記載されていません。',
        bullets: [
          'Apache-2.0の無料オープンソースです。',
          '`pipx`か`pip`で導入します。',
          'モデルは`kraken get`で取得します。',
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
        label: 'Krakenを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Krakenとは',
        anchor: 'what-is-kraken',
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
            text: 'Krakenは、ページ画像の行を検出し、選んだモデルで文字に起こすOCRエンジンです。',
          },
          {
            type: 'plain-terms',
            text: '古い文字や珍しい文字の写真・スキャンを、ターミナルの命令でテキストにします。',
          },
        ],
        items: [
          '保守状況：[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3)は2026年12月4日付けのため、更新停止の警告はありません。',
          '文字方向：右横書き、双方向、縦書きに対応します。',
          '出力：ALTO、PageXML、abbyyXML、hOCRと単語の座標。',
          '学習：自分のページでレイアウトと認識のモデルを学習できます。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Krakenを導入する前に',
        content: [
          '**導入の前に、OSと扱う文字を確認してください。**',
        ],
        items: [
          'OS：[導入ガイド](https://kraken.re/main/getting_started.html)はLinuxとmacOS、Python 3.10から3.13を挙げています。Windowsの手順はありません。',
          'モデル：認識にはダウンロードしたモデルが必要です。[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3)から`kraken ocr`の既定は多言語の中型モデルです。',
          '精度：7.1の基本モデルの[開発者公表値](https://github.com/mittagessen/kraken/releases/tag/7.1)は言語で大きく異なり、日本語・韓国語・中国語は表にありません。',
          '更新：[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3)はPP-OCRモデルのパディングを変えました。開発者は、以前学習したモデルに1～2エポックの追加学習が必要な場合があるとしています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはKrakenをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-kraken',
        title: 'Krakenとは',
        content: [
          '**Krakenは文字認識をレイアウト解析、認識、出力に分けます。** 各工程はつなげられるコマンドで、Python APIからも呼べます。',
          '開発元はÉcole Pratique des Hautes Études（PSL大学）です。専用の画面はなく、文書はeScriptoriumなどの前面ツールを紹介しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**専用のPython環境に導入し、続けてモデルを取得します。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[kraken.re](https://kraken.re)',
          },
          {
            '項目': 'pipx',
            '入手先': '`pipx install kraken`',
          },
          {
            '項目': 'PDF入力',
            '入手先': '`pip install kraken[pdf]`',
          },
          {
            '項目': '既定モデル',
            '入手先': '`kraken get 10.5281/zenodo.21788409`',
          },
          {
            '項目': 'モデル一覧',
            '入手先': '`kraken list`',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[mittagessen/kraken](https://github.com/mittagessen/kraken)、Apache-2.0',
          },
          {
            '項目': '価格',
            '入手先': '無料',
          },
        ],
        note: '基本の実行例は`kraken -i image.tif image.txt segment -bl ocr`です。[ガイド](https://kraken.re/main/getting_started.html)には他のモデルの例もあります。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**文書化された強みは、難しい資料への対応です。**',
        ],
        items: [
          '**レイアウト：**行検出と読み順を学習できます。',
          '**文字：**右横書きや縦書き。',
          '**形式：**アーカイブや校訂向けの構造化XML出力。',
          '**拡張：**プラグイン機構があります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**認識は手元のコンピューターで実行します。** 導入とモデル取得には、配布サーバーへの接続が必要です。',
          'Krakenはコマンドラインのライブラリで、ファイルの行き先は追加する画面ツールに左右されます。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**写本や初期刊本を扱う**歴史研究者やアーキビスト。',
          '**学習できるPythonのOCRがほしい**開発者。',
          '**事務書類向けのWindowsアプリを探す方には向きません。**',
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
            'ツール': '[OCRmyPDF](/ja/power-local-llm/ocrmypdf-review)',
            '概要': 'スキャンPDFにテキスト層を追加',
            '選ぶ場面': '検索できるPDFがほしい',
          },
          {
            'ツール': '[PaddleOCR](/ja/power-local-llm/paddleocr-review)',
            '概要': '学習済みモデル付きOCRツール群',
            '選ぶ場面': '現代の活字や画像内の文字を読む',
          },
          {
            'ツール': '[Marker](/ja/power-local-llm/marker-review)',
            '概要': '文書をMarkdownに変換',
            '選ぶ場面': 'PDFから構造化テキストがほしい',
          },
          {
            'ツール': '[Docling](/ja/power-local-llm/docling-review)',
            '概要': '文書解析ライブラリ',
            '選ぶ場面': 'AIの処理に文書を渡す',
          },
        ],
        note: 'どの資料でも精度の比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '仕事で使えますか？',
            a: 'コードはApache-2.0です。取得する各モデルのライセンスも確認してください。',
          },
          {
            q: 'GPUは必要ですか？',
            a: '必須とはされていません。7.2ではGPUで行の分割が大きく速くなると説明されています。',
          },
          {
            q: '自分のモデルを学習できますか？',
            a: 'はい、ketosコマンドでレイアウト、認識、読み順を学習できます。',
          },
          {
            q: '日本語の古文書は読めますか？',
            a: '7.1の公表表に日本語はありません。日本語向けのモデルがあるかは`kraken list`で確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '難しい歴史資料や非ラテン文字を扱い、ターミナルとモデル選びを受け入れられる方に向きます。Windowsや日常の書類なら、別のツールが手軽です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[kraken.re](https://kraken.re), 公式ドキュメント。',
          '[Getting Started](https://kraken.re/main/getting_started.html), 導入と最初の実行。',
          '[README](https://github.com/mittagessen/kraken#readme), 機能と助成。',
          '[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3), 2026年12月4日のリリース。',
          '[7.1](https://github.com/mittagessen/kraken/releases/tag/7.1), PP-OCRv6基本モデルと数値。',
          '[Issues](https://github.com/mittagessen/kraken/issues), 未解決の報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OCRmyPDF Review](/ja/power-local-llm/ocrmypdf-review), 検索できるPDF。',
          '[PaddleOCR Review](/ja/power-local-llm/paddleocr-review), 汎用OCRツール群。',
          '[RapidOCR Review](/ja/power-local-llm/rapidocr-review), 小型のマルチプラットフォームOCR。',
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
    title: 'Kraken OCR：面向历史文字的开源 OCR',
    seoTitle: 'Kraken OCR：面向历史文字的开源 OCR',
    intro: 'Kraken 是面向历史文献和非拉丁文字的开源 OCR 系统。扫描之前先注意两点：[安装指南](https://kraken.re/main/getting_started.html)只列出 Linux 和 macOS；识别模型需要安装后自行下载。PromptQuorum 未安装或测试过它。',
    metaDescription: 'Kraken 是 Apache-2.0 的命令行和 Python 工具，可在本地识别历史文献和非拉丁文字文档。支持 Linux 和 macOS，模型由你自己选择。',
    twitterDescription: 'Kraken 是 Apache-2.0 的命令行和 Python 工具，可在本地识别历史文献和非拉丁文字文档。支持 Linux 和 macOS，模型由你自己选择。',
    audience: '在自己电脑上转写历史文献或非拉丁文字的研究者、档案工作者和开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kraken OCR 评测',
    targetKeywords: [
      'Kraken OCR 评测',
      'kraken ocr',
      'kraken htr',
      'mittagessen kraken',
      '古籍 ocr',
    ],
    current_models_mentioned: [
      'PP-OCRv6',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kraken 是采用 Apache-2.0 的命令行与 Python 工具，用于识别历史文献和非拉丁文字。** **它通过命令和你自己选择的模型工作，因此可以让识别模型匹配你的资料。**',
    quickAnswerTop: {
      zh: {
        question: 'Kraken 能在 Windows 上运行吗？',
        answer: '项目安装指南列出的是 x64 和 ARM 上的 Linux 与 macOS，没有列出 Windows。',
        bullets: [
          'Apache-2.0 开源免费。',
          '用 `pipx` 或 `pip` 安装。',
          '用 `kraken get` 获取模型。',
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
        label: '安装 Kraken 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Kraken 是什么？',
        anchor: 'what-is-kraken',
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
            text: 'Kraken 是一款 OCR 引擎，检测页面图像中的文本行，再用所选模型转写。',
          },
          {
            type: 'plain-terms',
            text: '它通过终端命令，把古老或少见文字的照片和扫描件变成文本。',
          },
        ],
        items: [
          '维护情况：[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) 版本日期为 2026年12月4日，因此无停更警告。',
          '文字方向：支持从右向左、双向和竖排。',
          '输出：ALTO、PageXML、abbyyXML 和 hOCR，含词框。',
          '训练：可用自己的页面训练版面和识别模型。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Kraken 之前',
        content: [
          '**安装前先确认操作系统和要识别的文字。**',
        ],
        items: [
          '系统：[安装指南](https://kraken.re/main/getting_started.html)列出 Linux 和 macOS，Python 3.10 到 3.13，没有 Windows 步骤。',
          '模型：识别需要下载模型。从 [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) 起，`kraken ocr` 默认使用多语言中型模型。',
          '准确率：7.1 基础模型的[开发者公布数据](https://github.com/mittagessen/kraken/releases/tag/7.1)因语言差异很大，表中没有中文、日文和韩文。',
          '升级：[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) 改变了 PP-OCR 模型的填充方式；开发者称此前训练的模型可能需要再微调一到两轮。',
        ],
        note: '阅读日期为 2026年12月25日；PromptQuorum 未安装或测试 Kraken。',
      },
      overview: {
        id: 'what-is-kraken',
        title: 'Kraken 是什么？',
        content: [
          '**Kraken 把文字识别分为版面分析、识别和输出。** 每一步都是可串联的命令，也可通过 Python API 调用。',
          '项目由 École Pratique des Hautes Études（PSL 大学）开发。它没有自带图形界面，文档推荐 eScriptorium 等前端。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**在独立的 Python 环境中安装，然后下载模型。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[kraken.re](https://kraken.re)',
          },
          {
            '项目': 'pipx',
            '获取方式': '`pipx install kraken`',
          },
          {
            '项目': 'PDF 输入',
            '获取方式': '`pip install kraken[pdf]`',
          },
          {
            '项目': '默认模型',
            '获取方式': '`kraken get 10.5281/zenodo.21788409`',
          },
          {
            '项目': '模型列表',
            '获取方式': '`kraken list`',
          },
          {
            '项目': '源代码',
            '获取方式': '[mittagessen/kraken](https://github.com/mittagessen/kraken)，Apache-2.0',
          },
          {
            '项目': '价格',
            '获取方式': '免费',
          },
        ],
        note: '基本用法为 `kraken -i image.tif image.txt segment -bl ocr`。[指南](https://kraken.re/main/getting_started.html)还给出其他模型示例。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**文档强调的长处是处理难识别的资料。**',
        ],
        items: [
          '**版面：**可训练的行检测与阅读顺序。',
          '**文字：**从右向左与竖排文本。',
          '**格式：**面向档案和校勘的结构化 XML 输出。',
          '**扩展：**插件系统。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**识别在你自己的电脑上进行。** 安装和下载模型需要连接软件包与模型服务器。',
          'Kraken 是命令行库，文件去向取决于你另外添加的前端。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**研究手稿或早期刻本的**历史与档案工作者。',
          '**需要可训练的 Python OCR 引擎的**开发者。',
          '**想要处理办公扫描件的 Windows 软件者不适合。**',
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
            '工具': '[OCRmyPDF](/zh/power-local-llm/ocrmypdf-review)',
            '类型': '为扫描 PDF 添加文字层',
            '适用情形': '需要可搜索的 PDF',
          },
          {
            '工具': '[PaddleOCR](/zh/power-local-llm/paddleocr-review)',
            '类型': '带预训练模型的 OCR 工具包',
            '适用情形': '识别现代印刷体或场景文字',
          },
          {
            '工具': '[Marker](/zh/power-local-llm/marker-review)',
            '类型': '把文档转换为 Markdown',
            '适用情形': '想从 PDF 得到结构化文本',
          },
          {
            '工具': '[Docling](/zh/power-local-llm/docling-review)',
            '类型': '文档解析库',
            '适用情形': '为 AI 流程提供文档',
          },
        ],
        note: '我们未在任何材料上比较准确率。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '工作中可以使用吗？',
            a: '代码为 Apache-2.0。请另外查看所下载模型的许可证。',
          },
          {
            q: '需要 GPU 吗？',
            a: '未要求 GPU。7.2 说明称 GPU 能明显加快版面分割。',
          },
          {
            q: '能训练自己的模型吗？',
            a: '可以，ketos 命令可训练版面、识别和阅读顺序模型。',
          },
          {
            q: '能识别中文古籍吗？',
            a: '7.1 公布的表格不含中文。可用 `kraken list` 查看是否有适用模型。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你处理的是难识别的历史或非拉丁文字资料，并能接受终端和模型选择，Kraken 很合适。用 Windows 或日常扫描件，换别的工具更省事。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[kraken.re](https://kraken.re), 官方文档。',
          '[Getting Started](https://kraken.re/main/getting_started.html), 安装与首次运行。',
          '[README](https://github.com/mittagessen/kraken#readme), 功能与资助。',
          '[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3), 2026年12月4日发布。',
          '[7.1](https://github.com/mittagessen/kraken/releases/tag/7.1), PP-OCRv6 基础模型与数据。',
          '[Issues](https://github.com/mittagessen/kraken/issues), 未解决的问题报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[OCRmyPDF Review](/zh/power-local-llm/ocrmypdf-review), 可搜索 PDF。',
          '[PaddleOCR Review](/zh/power-local-llm/paddleocr-review), 通用 OCR 工具包。',
          '[RapidOCR Review](/zh/power-local-llm/rapidocr-review), 小型跨平台 OCR 库。',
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
    title: 'Kraken OCR: تعرّف مفتوح المصدر على الخطوط التاريخية',
    seoTitle: 'Kraken OCR: تعرّف مفتوح المصدر على الخطوط التاريخية',
    intro: 'Kraken نظام OCR مفتوح المصدر مصمم للخطوط التاريخية وغير اللاتينية. نقطتان قبل أول مسح: [دليل التثبيت](https://kraken.re/main/getting_started.html) لا يذكر سوى Linux وmacOS، ونموذج التعرف تنزّله بنفسك بعد التثبيت. لم تثبّته PromptQuorum ولم تختبره.',
    metaDescription: 'Kraken أداة Apache-2.0 بسطر الأوامر وPython تقرأ محليًا الوثائق التاريخية وغير اللاتينية. تعمل على لينكس وmacOS وتختار النماذج بنفسك.',
    twitterDescription: 'Kraken أداة Apache-2.0 بسطر الأوامر وPython تقرأ محليًا الوثائق التاريخية وغير اللاتينية. تعمل على لينكس وmacOS وتختار النماذج بنفسك.',
    audience: 'الباحثون وأمناء الأرشيف والمطورون الذين ينسخون وثائق تاريخية أو غير لاتينية على حواسيبهم.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Kraken OCR',
    targetKeywords: [
      'مراجعة Kraken OCR',
      'kraken ocr',
      'kraken htr',
      'mittagessen kraken',
      'التعرف على المخطوطات',
    ],
    current_models_mentioned: [
      'PP-OCRv6',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kraken أداة سطر أوامر وPython برخصة Apache-2.0 للتعرف على النص في الوثائق التاريخية وغير اللاتينية.** **يعمل عبر الأوامر ونماذج تختارها بنفسك، فيمكنك مطابقة نموذج التعرّف مع موادك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Kraken على Windows؟',
        answer: 'يذكر دليل تثبيت المشروع Linux وmacOS على معماريتي x64 وARM، ولا يذكر Windows.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة Apache-2.0.',
          'يُثبَّت عبر `pipx` أو `pip`.',
          'تُجلب النماذج بالأمر `kraken get`.',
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
        label: 'قبل تثبيت Kraken',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Kraken؟',
        anchor: 'what-is-kraken',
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
            text: 'Kraken محرك OCR يكتشف الأسطر في صورة الصفحة وينسخها بالنموذج الذي تختاره.',
          },
          {
            type: 'plain-terms',
            text: 'يحوّل صور الكتابات القديمة أو النادرة إلى نص عبر أوامر في الطرفية.',
          },
        ],
        items: [
          'الصيانة: تاريخ الإصدار [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) هو 4 ديسمبر 2026، فلا تحذير من توقف المشروع.',
          'الخطوط: يدعم الكتابة من اليمين إلى اليسار وثنائية الاتجاه والعمودية.',
          'المخرجات: ALTO وPageXML وabbyyXML وhOCR مع مربعات الكلمات.',
          'التدريب: يمكنك تدريب النماذج على صفحاتك.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Kraken',
        content: [
          '**تحقّق من نظامك ومن خط وثائقك قبل الإعداد.**',
        ],
        items: [
          'النظام: يذكر [دليل التثبيت](https://kraken.re/main/getting_started.html) Linux وmacOS مع Python من 3.10 إلى 3.13، دون تعليمات لنظام Windows.',
          'النماذج: يتطلب التعرف نموذجاً منزّلاً. منذ [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) صار النموذج المتوسط متعدد اللغات هو الافتراضي في `kraken ocr`.',
          'الدقة: [أرقام المطوّر](https://github.com/mittagessen/kraken/releases/tag/7.1) لنماذج 7.1 الأساسية تتفاوت كثيراً بين اللغات، ومنها العربية بمعدل خطأ أعلى من المتوسط العام.',
          'الترقية: يغيّر الإصدار [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) الحشو في نماذج PP-OCR، ويقول المطوّر إن النماذج السابقة قد تحتاج إلى ضبط إضافي لدورة أو دورتين.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج Kraken ولم تختبره.',
      },
      overview: {
        id: 'what-is-kraken',
        title: 'ما هو Kraken؟',
        content: [
          '**يقسّم Kraken التعرف إلى تحليل التخطيط والقراءة والإخراج.** كل خطوة أمر قابل للربط أو استدعاء في واجهة Python.',
          'يُطوَّر في École Pratique des Hautes Études بجامعة PSL. ليست له واجهة رسومية خاصة، وتشير وثائقه إلى eScriptorium وواجهات أخرى.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**ثبّته في بيئة Python خاصة به، ثم نزّل نموذجاً.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[kraken.re](https://kraken.re)',
          },
          {
            'الخيار': 'pipx',
            'طريقة الحصول عليه': '`pipx install kraken`',
          },
          {
            'الخيار': 'إدخال PDF',
            'طريقة الحصول عليه': '`pip install kraken[pdf]`',
          },
          {
            'الخيار': 'النموذج الافتراضي',
            'طريقة الحصول عليه': '`kraken get 10.5281/zenodo.21788409`',
          },
          {
            'الخيار': 'قائمة النماذج',
            'طريقة الحصول عليه': '`kraken list`',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[mittagessen/kraken](https://github.com/mittagessen/kraken)، Apache-2.0',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني',
          },
        ],
        note: 'مثال أساسي: `kraken -i image.tif image.txt segment -bl ocr`. ويعرض [الدليل](https://kraken.re/main/getting_started.html) نماذج أخرى أيضاً.',
      },
      features: {
        id: 'key-features',
        title: 'ما الذي يقدمه',
        content: [
          '**نقاط القوة الموثقة في المواد الصعبة.**',
        ],
        items: [
          '**التخطيط:** اكتشاف الأسطر وترتيب القراءة قابلان للتدريب.',
          '**الخطوط:** نص من اليمين إلى اليسار وعمودي.',
          '**الصيغ:** مخرجات XML منظمة للأرشيفات والتحقيقات.',
          '**الإضافات:** نظام إضافات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**يجري التعرف على حاسوبك.** أما التثبيت وتنزيل النماذج فيتطلبان اتصالاً بخوادم الحزم والنماذج.',
          'Kraken مكتبة سطر أوامر، ومسار ملفاتك يتوقف على الواجهة التي تضيفها.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المؤرخون وأمناء الأرشيف** مع المخطوطات والمطبوعات القديمة.',
          '**المطورون** الذين يريدون محرك OCR قابلاً للتدريب بلغة Python.',
          '**لا يناسبك** إن أردت تطبيق Windows لمسح أوراق المكتب.',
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
            'الأداة': '[OCRmyPDF](/ar/power-local-llm/ocrmypdf-review)',
            'ما هي': 'تضيف طبقة نصية إلى ملفات PDF الممسوحة',
            'اخترها عندما': 'تريد ملفات PDF قابلة للبحث',
          },
          {
            'الأداة': '[PaddleOCR](/ar/power-local-llm/paddleocr-review)',
            'ما هي': 'مجموعة OCR بنماذج مدربة مسبقاً',
            'اخترها عندما': 'تقرأ مطبوعاً حديثاً أو نصاً في الصور',
          },
          {
            'الأداة': '[Marker](/ar/power-local-llm/marker-review)',
            'ما هي': 'تحوّل المستندات إلى Markdown',
            'اخترها عندما': 'تريد نصاً منظماً من PDF',
          },
          {
            'الأداة': '[Docling](/ar/power-local-llm/docling-review)',
            'ما هي': 'مكتبة لتحليل المستندات',
            'اخترها عندما': 'تغذي مسارات الذكاء الاصطناعي بالمستندات',
          },
        ],
        note: 'لم نقارن الدقة على أي مادة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن استخدامه في العمل؟',
            a: 'الشيفرة برخصة Apache-2.0. راجع رخصة كل نموذج تنزّله.',
          },
          {
            q: 'هل أحتاج إلى GPU؟',
            a: 'لا تُذكر كشرط. ويشير الإصدار 7.2 إلى أنها تسرّع تجزئة الصفحة بوضوح.',
          },
          {
            q: 'هل يمكنني تدريب نموذجي؟',
            a: 'نعم، تدرّب أوامر ketos نماذج التخطيط والتعرف وترتيب القراءة.',
          },
          {
            q: 'هل يغطي النموذج الأساسي العربية؟',
            a: 'نعم، تدرج جداول 7.1 العربية، مع خطأ أعلى من المتوسط العام وفق بيانات المطوّر.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Kraken المواد التاريخية أو غير اللاتينية الصعبة لمن لا تعيقه الطرفية واختيار النماذج. أما على Windows أو للمسح اليومي فأداة أخرى أبسط.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[kraken.re](https://kraken.re), الوثائق الرسمية.',
          '[Getting Started](https://kraken.re/main/getting_started.html), التثبيت وأول تشغيل.',
          '[README](https://github.com/mittagessen/kraken#readme), الوظائف والتمويل.',
          '[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3), إصدار 4 ديسمبر 2026.',
          '[7.1](https://github.com/mittagessen/kraken/releases/tag/7.1), نماذج PP-OCRv6 الأساسية وأرقامها.',
          '[Issues](https://github.com/mittagessen/kraken/issues), البلاغات المفتوحة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[OCRmyPDF Review](/ar/power-local-llm/ocrmypdf-review), ملفات PDF قابلة للبحث.',
          '[PaddleOCR Review](/ar/power-local-llm/paddleocr-review), مجموعة OCR عامة.',
          '[RapidOCR Review](/ar/power-local-llm/rapidocr-review), مكتبة OCR صغيرة متعددة الأنظمة.',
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
    title: 'Kraken OCR: 역사 문자를 위한 오픈소스 OCR',
    seoTitle: 'Kraken OCR: 역사 문자를 위한 오픈소스 OCR',
    intro: 'Kraken은 역사 문헌과 비라틴 문자를 위한 오픈소스 OCR 시스템입니다. 스캔 전에 두 가지를 확인하십시오. [설치 안내](https://kraken.re/main/getting_started.html)에는 Linux와 macOS만 있고, 인식 모델은 설치 후 직접 내려받아야 합니다. PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Kraken은 역사 문서와 비라틴 문자 문서를 로컬에서 읽는 Apache-2.0 명령줄·Python 도구입니다. Linux와 macOS에서 동작하며 모델은 직접 고릅니다.',
    twitterDescription: 'Kraken은 역사 문서와 비라틴 문자 문서를 로컬에서 읽는 Apache-2.0 명령줄·Python 도구입니다. Linux와 macOS에서 동작하며 모델은 직접 고릅니다.',
    audience: '역사 문헌이나 비라틴 문자 문서를 자신의 컴퓨터에서 전사하려는 연구자, 기록 담당자, 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kraken OCR 리뷰',
    targetKeywords: [
      'Kraken OCR 리뷰',
      'kraken ocr',
      'kraken htr',
      'mittagessen kraken',
      '고문서 ocr',
    ],
    current_models_mentioned: [
      'PP-OCRv6',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kraken은 역사 문헌과 비라틴 문자 문서를 인식하는 Apache-2.0 명령줄·Python 도구입니다.** **명령어와 직접 고른 모델로 동작하므로 자료에 맞는 인식 모델을 선택할 수 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Kraken은 Windows에서 실행됩니까?',
        answer: '프로젝트 설치 안내에는 x64와 ARM의 Linux와 macOS가 있으며 Windows는 없습니다.',
        bullets: [
          'Apache-2.0 무료 오픈소스입니다.',
          '`pipx` 또는 `pip`로 설치합니다.',
          '모델은 `kraken get`으로 받습니다.',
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
        label: 'Kraken 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'Kraken란?',
        anchor: 'what-is-kraken',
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
            text: 'Kraken은 페이지 이미지에서 글줄을 찾아 선택한 모델로 전사하는 OCR 엔진입니다.',
          },
          {
            type: 'plain-terms',
            text: '오래되었거나 드문 글자의 사진과 스캔을 터미널 명령으로 텍스트로 바꿉니다.',
          },
        ],
        items: [
          '유지 관리: [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3) 버전은 2026년 12월 4일자이므로 중단 경고가 없습니다.',
          '문자 방향: 오른쪽에서 왼쪽, 양방향, 세로쓰기를 지원합니다.',
          '출력: 단어 좌표를 포함한 ALTO, PageXML, abbyyXML, hOCR.',
          '학습: 자신의 페이지로 레이아웃과 인식 모델을 학습할 수 있습니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Kraken 설치 전에 확인할 것',
        content: [
          '**설치 전에 운영체제와 읽으려는 문자를 확인하십시오.**',
        ],
        items: [
          '시스템: [설치 안내](https://kraken.re/main/getting_started.html)는 Python 3.10~3.13의 Linux와 macOS를 안내하며 Windows 절차는 없습니다.',
          '모델: 인식에는 내려받은 모델이 필요합니다. [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3)부터 `kraken ocr` 기본값은 다국어 중형 모델입니다.',
          '정확도: 7.1 기본 모델의 [개발자 발표 수치](https://github.com/mittagessen/kraken/releases/tag/7.1)는 언어별 차이가 크며 한국어, 일본어, 중국어는 표에 없습니다.',
          '업그레이드: [7.3](https://github.com/mittagessen/kraken/releases/tag/7.3)은 PP-OCR 모델의 패딩을 바꿨습니다. 개발자는 이전에 학습한 모델에 1~2 에포크의 추가 학습이 필요할 수 있다고 합니다.',
        ],
        note: '2026년 12월 25일에 확인했으며 PromptQuorum은 Kraken을 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-kraken',
        title: 'Kraken란?',
        content: [
          '**Kraken은 문자 인식을 레이아웃 분석, 인식, 출력으로 나눕니다.** 각 단계는 이어 쓰는 명령이거나 Python API 호출입니다.',
          'École Pratique des Hautes Études(PSL 대학)에서 개발합니다. 자체 그래픽 화면은 없으며 문서는 eScriptorium 등 프런트엔드를 안내합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**전용 Python 환경에 설치한 뒤 모델을 내려받습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '받는 방법': '[kraken.re](https://kraken.re)',
          },
          {
            '항목': 'pipx',
            '받는 방법': '`pipx install kraken`',
          },
          {
            '항목': 'PDF 입력',
            '받는 방법': '`pip install kraken[pdf]`',
          },
          {
            '항목': '기본 모델',
            '받는 방법': '`kraken get 10.5281/zenodo.21788409`',
          },
          {
            '항목': '모델 목록',
            '받는 방법': '`kraken list`',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[mittagessen/kraken](https://github.com/mittagessen/kraken), Apache-2.0',
          },
          {
            '항목': '가격',
            '받는 방법': '무료',
          },
        ],
        note: '기본 실행 예는 `kraken -i image.tif image.txt segment -bl ocr`입니다. [안내](https://kraken.re/main/getting_started.html)에는 다른 모델 예도 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**문서가 강조하는 강점은 까다로운 자료입니다.**',
        ],
        items: [
          '**레이아웃:** 학습 가능한 글줄 검출과 읽기 순서.',
          '**문자:** 오른쪽에서 왼쪽, 세로쓰기 텍스트.',
          '**형식:** 기록물과 교감본용 구조화 XML 출력.',
          '**확장:** 플러그인 체계.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**인식은 본인 컴퓨터에서 실행됩니다.** 설치와 모델 다운로드에는 패키지·모델 서버 연결이 필요합니다.',
          'Kraken은 명령줄 라이브러리이므로 파일의 이동 경로는 추가하는 화면 도구에 따라 다릅니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 맞나',
        items: [
          '**필사본이나 고판본을 다루는** 역사 연구자와 기록 담당자.',
          '**학습 가능한 Python OCR 엔진이 필요한** 개발자.',
          '**사무용 스캔을 위한 Windows 앱을 찾는다면 맞지 않습니다.**',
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
            '도구': '[OCRmyPDF](/ko/power-local-llm/ocrmypdf-review)',
            '설명': '스캔 PDF에 텍스트 층 추가',
            '선택할 때': '검색 가능한 PDF가 필요할 때',
          },
          {
            '도구': '[PaddleOCR](/ko/power-local-llm/paddleocr-review)',
            '설명': '사전 학습 모델이 있는 OCR 도구 모음',
            '선택할 때': '현대 인쇄물이나 장면 속 글자를 읽을 때',
          },
          {
            '도구': '[Marker](/ko/power-local-llm/marker-review)',
            '설명': '문서를 Markdown으로 변환',
            '선택할 때': 'PDF에서 구조화 텍스트가 필요할 때',
          },
          {
            '도구': '[Docling](/ko/power-local-llm/docling-review)',
            '설명': '문서 분석 라이브러리',
            '선택할 때': 'AI 파이프라인에 문서를 넣을 때',
          },
        ],
        note: '어떤 자료에서도 정확도를 비교하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '업무에 쓸 수 있습니까?',
            a: '코드는 Apache-2.0입니다. 내려받는 모델별 라이선스를 확인하십시오.',
          },
          {
            q: 'GPU가 필요합니까?',
            a: '필수로 안내되지 않습니다. 7.2에는 GPU가 분할 속도를 크게 높인다고 되어 있습니다.',
          },
          {
            q: '직접 모델을 학습할 수 있습니까?',
            a: '예, ketos 명령으로 레이아웃, 인식, 읽기 순서 모델을 학습합니다.',
          },
          {
            q: '한글 문헌도 읽습니까?',
            a: '7.1 발표 표에 한국어는 없습니다. `kraken list`로 적합한 모델이 있는지 확인하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '까다로운 역사 문헌이나 비라틴 문자를 다루고 터미널과 모델 선택이 괜찮다면 적합합니다. Windows나 일상 문서라면 다른 도구가 더 간단합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[kraken.re](https://kraken.re), 공식 문서.',
          '[Getting Started](https://kraken.re/main/getting_started.html), 설치와 첫 실행.',
          '[README](https://github.com/mittagessen/kraken#readme), 기능과 지원 기관.',
          '[7.3](https://github.com/mittagessen/kraken/releases/tag/7.3), 2026년 12월 4일 릴리스.',
          '[7.1](https://github.com/mittagessen/kraken/releases/tag/7.1), PP-OCRv6 기본 모델과 수치.',
          '[Issues](https://github.com/mittagessen/kraken/issues), 열린 이슈.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OCRmyPDF Review](/ko/power-local-llm/ocrmypdf-review), 검색 가능한 PDF.',
          '[PaddleOCR Review](/ko/power-local-llm/paddleocr-review), 범용 OCR 도구 모음.',
          '[RapidOCR Review](/ko/power-local-llm/rapidocr-review), 작은 크로스 플랫폼 OCR 라이브러리.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
