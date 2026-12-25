// manga-image-translator Review — translate text inside manga pages and images
// Slug: manga-image-translator-review. Companion to: koharu-review, pdfmathtranslate-review, translate-books-with-llms-review.
// Sources (all read 2026-12-25, no hands-on testing): github.com/zyddnys/manga-image-translator (README, server code, translator keys, commits).
// No price: free GPL-3.0 software. No founder badge. No hero image (owner rule).

import { authorPerson } from '@/lib/author'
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
    originalSource: 'https://cotrans.touhou.ai',
    nugget: {
      angle: 'Default target language is Simplified Chinese',
      fact: 'The documented configuration defaults are the sugoi translator and the target language CHS (Simplified Chinese), so readers who want another language have to set it.',
      sourceUrl: 'https://github.com/zyddnys/manga-image-translator#readme',
      readDate: '2026-12-25',
    },
    title: 'Manga Image Translator Review: Local Setup and Limits',
    seoTitle: 'Manga Image Translator Review: Local Setup and Limits',
    intro: '[manga-image-translator](https://cotrans.touhou.ai) is an open-source tool that finds the text in comics and other images, translates it and writes the translation back into the picture. This review is based on the GitHub repository, including parts of the source code, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'manga-image-translator detects, reads and replaces text in manga and images, with offline models. Setup with Python or Docker, data flow and limits.',
    twitterDescription: 'manga-image-translator review: a free GPL-3.0 pipeline for text in comics and images, with offline translators, a web server and Python or Docker setup.',
    audience: 'Readers and tinkerers who want to know whether manga-image-translator runs on their own computer, how to set it up and what leaves the machine.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'manga-image-translator review',
    targetKeywords: [
      'manga image translator review',
      'manga image translator install',
      'offline manga translator',
      'manga translator docker',
    ],
    current_models_mentioned: [
      'Sugoi',
      'NLLB',
      'M2M100',
      'Qwen2',
    ],
    current_hardware_mentioned: [
      'NVIDIA CUDA',
      'Apple MPS',
      'CPU',
    ],
    leadAnswerBlock: '**manga-image-translator is a free pipeline that detects, reads, removes and re-letters text in comic pages and other images.** **It can translate offline with downloaded models, and it can also send text to cloud services if you choose one.**',
    quickAnswerTop: {
      en: {
        question: 'Can manga-image-translator work offline?',
        answer: 'Yes, according to the README: translators such as sugoi, NLLB, M2M100 and Qwen2 run offline. Models are downloaded automatically at first use, and cloud translators are separate options that need API keys.',
        bullets: [
          'Needs Python 3.12 or later, or the Docker image of about 15 GB.',
          'GPU use is switched on with --use-gpu (CUDA or Apple MPS).',
          'The documented default target language is Simplified Chinese.',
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
        label: 'What Is manga-image-translator?',
        anchor: 'what-is-manga-image-translator',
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
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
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
            text: 'manga-image-translator is GPL-3.0 software that translates the text inside images using detection, OCR, inpainting and translation models.',
          },
          {
            type: 'plain-terms',
            text: 'You give it a page, it finds the writing, erases it and writes the translated words in its place.',
          },
        ],
        items: [
          'Development: commits on 23 December 2026, so no stale-project warning applies; the last tagged release, beta-0.3, dates from April 2022.',
          'Offline translators include sugoi, NLLB, M2M100, mBART50 and Qwen2.',
          'Interfaces: batch command line, a web page and an HTTP API.',
          'Price: free; cloud translators are billed by their providers.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review from 25 December 2026. PromptQuorum translated no pages, so translation and layout quality are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Set the target language:** the configuration reference lists sugoi as the default translator and CHS (Simplified Chinese) as the default target.',
          '**Plan the download:** the README calls the Docker image quite large, about 15 GB; a local install downloads models at runtime.',
          '**Keep the server private:** the README’s Docker commands listen on all interfaces, and we found no user login in the [server code](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py).',
          '**Respect rights:** publishing translations of comics you do not hold rights to can infringe copyright. This page is not legal advice.',
          '**When an alternative fits:** choose [Koharu](/power-local-llm/koharu-review) if you want a desktop app with an installer instead of Python or Docker.',
        ],
      },
      overview: {
        id: 'what-is-manga-image-translator',
        title: 'What Is manga-image-translator?',
        content: [
          '**manga-image-translator chains text detection, OCR, translation, text removal and typesetting.** The README says it mainly supports Japanese and also handles Chinese, English and many other languages.',
          'The maintainers describe the project as still being at an early stage with many shortcomings.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install from the repository with pip, or run the published Docker image.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[cotrans.touhou.ai](https://cotrans.touhou.ai)',
          },
          {
            Option: 'Source code (free)',
            'How to get it': '[GitHub repository](https://github.com/zyddnys/manga-image-translator), GPL-3.0',
          },
          {
            Option: 'Desktop window',
            'How to get it': 'MangaStudioMain.py in the repository, with a Windows batch launcher; needs the Python setup',
          },
          {
            Option: 'Docker image',
            'How to get it': 'zyddnys/manga-image-translator:main, see the [README](https://github.com/zyddnys/manga-image-translator#readme)',
          },
          {
            Option: 'Hosted demo',
            'How to get it': '[touhou.ai/imgtrans](https://touhou.ai/imgtrans/); images are processed on the server',
          },
          {
            Option: 'Browser script',
            'How to get it': '[Greasy Fork](https://greasyfork.org/scripts/437569), maintained by QiroNT',
          },
        ],
        note: 'For a local run the README gives: python -m manga_translator local -v -i followed by the image folder.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Python 3.12 or later is the starting point.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Software',
            'What the sources say': 'Python 3.12 or later, or Docker',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Microsoft C++ Build Tools before the pip install',
          },
          {
            Item: 'Graphics',
            'What the sources say': 'Optional; NVIDIA CUDA or Apple MPS, with ROCm and XPU requirement files in the repository',
          },
          {
            Item: 'Disk',
            'What the sources say': 'About 15 GB for the Docker image',
          },
          {
            Item: 'Memory',
            'What the sources say': 'No minimum stated in the parts we read',
          },
        ],
        note: 'PyTorch has to match your CUDA version; the README points to the PyTorch install page.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        items: [
          '**Full image pipeline.** Detection, OCR, translation, inpainting and lettering, plus optional upscaling and colorization.',
          '**Many translators.** Offline models or services such as DeepL, ChatGPT, DeepSeek, Gemini and Groq.',
          '**Own local LLM.** The custom_openai translator defaults to the [Ollama](https://ollama.com) address on your computer; you name the model.',
          '**Glossaries.** Glossary files and replacement dictionaries help keep names consistent.',
          '**Web and API.** A web page and an HTTP API with OpenAPI documentation.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**With an offline translator, the processing described happens on your computer.** Model files are fetched from the internet first.',
          'Cloud translators receive the recognised text, and the ChatGPT two-stage mode also uses the service for OCR correction. The hosted demo and the browser script work with a remote server.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum did not inspect network traffic and found no privacy policy for the hosted demo in the repository.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Tinkerers** who are comfortable with Python or Docker.',
          '**Developers** who want an API for translating images.',
          '**Not for people who want a ready-made installer.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Translation quality and speed.** We ran no pages.',
          '**Model licences.** We did not check the licences of the downloaded models; do so before commercial use.',
          '**The hosted site.** cotrans.touhou.ai builds its content in the browser and we did not use it.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[Koharu](/power-local-llm/koharu-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT or Apache-2.0',
            'Key difference': 'Desktop app for manga translation with an installer',
          },
          {
            App: '[PDFMathTranslate](/power-local-llm/pdfmathtranslate-review)',
            Platforms: 'Windows, Mac, Linux, Web',
            License: 'AGPL-3.0',
            'Key difference': 'Translates scientific PDFs and keeps the layout',
          },
          {
            App: '[Translate Books with LLMs](/power-local-llm/translate-books-with-llms-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'AGPL-3.0',
            'Key difference': 'Translates whole books and documents, not pictures',
          },
        ],
        note: 'Short descriptions from our own reviews; none of these was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which languages does it translate?',
            a: 'The README says mainly Japanese, plus Simplified and Traditional Chinese, English and about 20 others.',
          },
          {
            q: 'Do I need a graphics card?',
            a: 'No, the README shows a CPU web server; a GPU is used with --use-gpu.',
          },
          {
            q: 'Can I use my own model with Ollama?',
            a: 'Yes, through the custom_openai translator and a model name you set.',
          },
          {
            q: 'Is there a tagged release to install?',
            a: 'The last tagged release is beta-0.3 from April 2022; the README installs from the current code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'manga-image-translator is a flexible choice if you want to run image translation yourself and do not mind a technical setup. Set the target language, pick an offline translator if the text should stay local, and keep the web server off public networks.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[GitHub repository](https://github.com/zyddnys/manga-image-translator) and its [README](https://github.com/zyddnys/manga-image-translator#readme), read 25 December 2026.',
          '[Server code](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py) and [commit 35bb0de](https://github.com/zyddnys/manga-image-translator/commit/35bb0de) of 23 December 2026.',
          '[Project homepage](https://cotrans.touhou.ai).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Koharu Review](/power-local-llm/koharu-review) — desktop manga translator.',
          '[PDFMathTranslate Review](/power-local-llm/pdfmathtranslate-review) — layout-keeping PDF translation.',
          '[Translate Books with LLMs Review](/power-local-llm/translate-books-with-llms-review) — long document translation.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Manga Image Translator Review: Local Setup and Limits',
      description: 'manga-image-translator detects, reads and replaces text in manga and images, with offline models. Setup with Python or Docker, data flow and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/manga-image-translator-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'People who want to translate text inside comics and images on their own computer',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'manga-image-translator',
        },
        {
          '@type': 'Thing',
          name: 'Image translation',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
        {
          '@type': 'Thing',
          name: 'OCR',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/manga-image-translator-review',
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
          name: 'manga-image-translator Review',
          item: 'https://www.promptquorum.com/power-local-llm/manga-image-translator-review',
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
    title: 'Manga Image Translator Review: Einrichtung und Grenzen',
    seoTitle: 'Manga Image Translator Review: Einrichtung und Grenzen',
    intro: '[manga-image-translator](https://cotrans.touhou.ai) ist ein Open-Source-Werkzeug, das Text in Comics und anderen Bildern findet, übersetzt und die Übersetzung ins Bild schreibt. Dieses Review stützt sich auf das GitHub-Repository einschließlich Teilen des Quellcodes, gelesen am 25. Dezember 2026; PromptQuorum hat die Software nicht installiert oder getestet.',
    metaDescription: 'manga-image-translator erkennt, liest und ersetzt Text in Mangas und Bildern, auch mit Offline-Modellen. Einrichtung, Datenfluss und Grenzen im Blick.',
    twitterDescription: 'manga-image-translator im Review: freie GPL-3.0-Pipeline für Text in Comics und Bildern, mit Offline-Übersetzern, Webserver und Python oder Docker.',
    audience: 'Leser und Bastler, die wissen wollen, ob manga-image-translator auf dem eigenen Rechner läuft, wie man ihn einrichtet und was den Rechner verlässt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'manga-image-translator Review',
    targetKeywords: [
      'manga image translator review',
      'manga image translator installieren',
      'offline manga übersetzer',
      'manga übersetzer docker',
    ],
    current_models_mentioned: [
      'Sugoi',
      'NLLB',
      'M2M100',
      'Qwen2',
    ],
    current_hardware_mentioned: [
      'NVIDIA CUDA',
      'Apple MPS',
      'CPU',
    ],
    leadAnswerBlock: '**manga-image-translator ist eine kostenlose Pipeline, die Text auf Comicseiten und anderen Bildern erkennt, liest, entfernt und neu setzt.** **Sie kann offline mit geladenen Modellen übersetzen und auf Wunsch auch Text an Cloud-Dienste senden.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert manga-image-translator offline?',
        answer: 'Laut README ja: Übersetzer wie sugoi, NLLB, M2M100 und Qwen2 laufen offline. Modelle werden beim ersten Gebrauch automatisch geladen; Cloud-Übersetzer sind eigene Optionen mit API-Schlüssel.',
        bullets: [
          'Benötigt Python 3.12 oder neuer oder das Docker-Image mit etwa 15 GB.',
          'Die GPU wird mit --use-gpu aktiviert (CUDA oder Apple MPS).',
          'Die dokumentierte Standard-Zielsprache ist vereinfachtes Chinesisch.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist manga-image-translator?',
        anchor: 'what-is-manga-image-translator',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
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
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen im Vergleich',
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
            text: 'manga-image-translator ist Software unter GPL-3.0, die Text in Bildern mit Modellen für Erkennung, OCR, Retusche und Übersetzung überträgt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie geben eine Seite hinein, das Programm findet die Schrift, entfernt sie und setzt die übersetzten Wörter an ihre Stelle.',
          },
        ],
        items: [
          'Entwicklung: Commits am 23. Dezember 2026, ein Veraltet-Hinweis ist nicht nötig; das letzte getaggte Release beta-0.3 stammt vom April 2022.',
          'Offline-Übersetzer sind unter anderem sugoi, NLLB, M2M100, mBART50 und Qwen2.',
          'Bedienung: Stapelverarbeitung in der Kommandozeile, Webseite und HTTP-API.',
          'Preis: kostenlos; Cloud-Übersetzer rechnen ihre Anbieter ab.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasiertes Review vom 25. Dezember 2026. PromptQuorum hat keine Seiten übersetzt; Übersetzungs- und Satzqualität sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Zielsprache einstellen:** Die Konfigurationsreferenz nennt sugoi als Standard-Übersetzer und CHS (vereinfachtes Chinesisch) als Standard-Ziel.',
          '**Download einplanen:** Das README nennt das Docker-Image recht groß, etwa 15 GB; eine lokale Installation lädt Modelle zur Laufzeit.',
          '**Server privat halten:** Die Docker-Befehle im README lauschen auf allen Schnittstellen, und im [Servercode](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py) fanden wir keine Benutzeranmeldung.',
          '**Rechte beachten:** Übersetzungen von Comics ohne Rechte zu veröffentlichen kann das Urheberrecht verletzen. Diese Seite ist keine Rechtsberatung.',
          '**Wann eine Alternative passt:** [Koharu](/de/power-local-llm/koharu-review), wenn Sie eine Desktop-App mit Installationsprogramm statt Python oder Docker wollen.',
        ],
      },
      overview: {
        id: 'what-is-manga-image-translator',
        title: 'Was ist manga-image-translator?',
        content: [
          '**manga-image-translator verkettet Texterkennung, OCR, Übersetzung, Textentfernung und Satz.** Laut README wird vor allem Japanisch unterstützt, außerdem Chinesisch, Englisch und viele weitere Sprachen.',
          'Die Entwickler beschreiben das Projekt als noch in einem frühen Stadium mit vielen Schwächen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Installieren Sie aus dem Repository mit pip oder nutzen Sie das veröffentlichte Docker-Image.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'Website',
            Bezugsweg: '[cotrans.touhou.ai](https://cotrans.touhou.ai)',
          },
          {
            Option: 'Quellcode (kostenlos)',
            Bezugsweg: '[GitHub-Repository](https://github.com/zyddnys/manga-image-translator), GPL-3.0',
          },
          {
            Option: 'Desktop-Fenster',
            Bezugsweg: 'MangaStudioMain.py im Repository, mit Windows-Startdatei; setzt die Python-Einrichtung voraus',
          },
          {
            Option: 'Docker-Image',
            Bezugsweg: 'zyddnys/manga-image-translator:main, siehe [README](https://github.com/zyddnys/manga-image-translator#readme)',
          },
          {
            Option: 'Gehostete Demo',
            Bezugsweg: '[touhou.ai/imgtrans](https://touhou.ai/imgtrans/); Bilder werden auf dem Server verarbeitet',
          },
          {
            Option: 'Browser-Skript',
            Bezugsweg: '[Greasy Fork](https://greasyfork.org/scripts/437569), gepflegt von QiroNT',
          },
        ],
        note: 'Für einen lokalen Lauf nennt das README: python -m manga_translator local -v -i, gefolgt vom Bildordner.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Ausgangspunkt ist Python 3.12 oder neuer.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'Software',
            'Angaben der Quellen': 'Python 3.12 oder neuer, oder Docker',
          },
          {
            Punkt: 'Windows',
            'Angaben der Quellen': 'Microsoft C++ Build Tools vor der pip-Installation',
          },
          {
            Punkt: 'Grafik',
            'Angaben der Quellen': 'Optional; NVIDIA CUDA oder Apple MPS, im Repository auch Dateien für ROCm und XPU',
          },
          {
            Punkt: 'Speicherplatz',
            'Angaben der Quellen': 'Etwa 15 GB für das Docker-Image',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Angaben der Quellen': 'In den gelesenen Teilen kein Minimum genannt',
          },
        ],
        note: 'PyTorch muss zur CUDA-Version passen; das README verweist auf die Installationsseite von PyTorch.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        items: [
          '**Ganze Bildpipeline.** Erkennung, OCR, Übersetzung, Retusche und Satz, dazu optional Hochskalieren und Kolorieren.',
          '**Viele Übersetzer.** Offline-Modelle oder Dienste wie DeepL, ChatGPT, DeepSeek, Gemini und Groq.',
          '**Eigenes lokales LLM.** Der Übersetzer custom_openai nutzt standardmäßig die [Ollama](https://ollama.com)-Adresse auf Ihrem Rechner; das Modell geben Sie an.',
          '**Glossare.** Glossardateien und Ersetzungswörterbücher halten Namen einheitlich.',
          '**Web und API.** Eine Webseite und eine HTTP-API mit OpenAPI-Dokumentation.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Mit einem Offline-Übersetzer läuft die beschriebene Verarbeitung auf Ihrem Rechner.** Die Modelldateien werden vorher aus dem Internet geladen.',
          'Cloud-Übersetzer erhalten den erkannten Text; der zweistufige ChatGPT-Modus nutzt den Dienst auch zur OCR-Korrektur. Die gehostete Demo und das Browser-Skript arbeiten mit einem entfernten Server.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat den Netzwerkverkehr nicht untersucht und im Repository keine Datenschutzerklärung für die Demo gefunden.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Bastler,** die mit Python oder Docker umgehen können.',
          '**Entwickler,** die eine API zum Übersetzen von Bildern brauchen.',
          '**Nicht für alle, die ein fertiges Installationsprogramm wollen.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Übersetzungsqualität und Tempo.** Wir haben keine Seiten verarbeitet.',
          '**Modelllizenzen.** Die Lizenzen der geladenen Modelle haben wir nicht geprüft; tun Sie das vor kommerzieller Nutzung.',
          '**Die gehostete Seite.** cotrans.touhou.ai baut ihre Inhalte im Browser auf; wir haben sie nicht genutzt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Wesentlicher Unterschied',
        ],
        rows: [
          {
            App: '[Koharu](/de/power-local-llm/koharu-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT oder Apache-2.0',
            'Wesentlicher Unterschied': 'Desktop-App für Manga-Übersetzung mit Installationsprogramm',
          },
          {
            App: '[PDFMathTranslate](/de/power-local-llm/pdfmathtranslate-review)',
            Plattformen: 'Windows, Mac, Linux, Web',
            Lizenz: 'AGPL-3.0',
            'Wesentlicher Unterschied': 'Übersetzt wissenschaftliche PDFs und erhält das Layout',
          },
          {
            App: '[Translate Books with LLMs](/de/power-local-llm/translate-books-with-llms-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'AGPL-3.0',
            'Wesentlicher Unterschied': 'Übersetzt ganze Bücher und Dokumente, keine Bilder',
          },
        ],
        note: 'Kurzangaben aus unseren eigenen Reviews; ein Vergleichstest fand nicht statt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Welche Sprachen übersetzt es?',
            a: 'Laut README vor allem Japanisch, dazu vereinfachtes und traditionelles Chinesisch, Englisch und etwa 20 weitere.',
          },
          {
            q: 'Brauche ich eine Grafikkarte?',
            a: 'Nein, das README zeigt einen Webserver auf der CPU; eine GPU wird mit --use-gpu genutzt.',
          },
          {
            q: 'Kann ich ein eigenes Modell mit Ollama nutzen?',
            a: 'Ja, über den Übersetzer custom_openai und einen Modellnamen.',
          },
          {
            q: 'Gibt es ein getaggtes Release?',
            a: 'Das letzte getaggte Release ist beta-0.3 vom April 2022; das README installiert den aktuellen Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'manga-image-translator ist eine flexible Wahl, wenn Sie Bildübersetzung selbst betreiben möchten und eine technische Einrichtung nicht scheuen. Stellen Sie die Zielsprache ein, wählen Sie einen Offline-Übersetzer, wenn der Text lokal bleiben soll, und halten Sie den Webserver aus öffentlichen Netzen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[GitHub-Repository](https://github.com/zyddnys/manga-image-translator) und [README](https://github.com/zyddnys/manga-image-translator#readme), gelesen am 25. Dezember 2026.',
          '[Servercode](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py) und [Commit 35bb0de](https://github.com/zyddnys/manga-image-translator/commit/35bb0de) vom 23. Dezember 2026.',
          '[Projekt-Homepage](https://cotrans.touhou.ai).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Koharu Review](/de/power-local-llm/koharu-review) — Manga-Übersetzer für den Desktop.',
          '[PDFMathTranslate Review](/de/power-local-llm/pdfmathtranslate-review) — PDF-Übersetzung mit erhaltenem Layout.',
          '[Translate Books with LLMs Review](/de/power-local-llm/translate-books-with-llms-review) — Übersetzung langer Dokumente.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Avis Manga Image Translator : installation et limites',
    seoTitle: 'Avis Manga Image Translator : installation et limites',
    intro: '[manga-image-translator](https://cotrans.touhou.ai) est un outil open source qui repère le texte dans des bandes dessinées et d’autres images, le traduit et réécrit la traduction dans l’image. Cet article repose sur le dépôt GitHub, dont une partie du code, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'manga-image-translator détecte, lit et remplace le texte des mangas et images, avec des modèles hors ligne. Installation, données et limites à connaître.',
    twitterDescription: 'Avis manga-image-translator : chaîne libre GPL-3.0 pour le texte des BD et images, traducteurs hors ligne, serveur web, installation Python ou Docker.',
    audience: 'Lecteurs et bricoleurs qui veulent savoir si manga-image-translator tourne sur leur ordinateur, comment l’installer et ce qui sort de la machine.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis manga-image-translator',
    targetKeywords: [
      'manga image translator avis',
      'installer manga image translator',
      'traducteur manga hors ligne',
      'traducteur manga docker',
    ],
    current_models_mentioned: [
      'Sugoi',
      'NLLB',
      'M2M100',
      'Qwen2',
    ],
    current_hardware_mentioned: [
      'NVIDIA CUDA',
      'Apple MPS',
      'CPU',
    ],
    leadAnswerBlock: '**manga-image-translator est une chaîne gratuite qui détecte, lit, efface et replace le texte des planches et d’autres images.** **Elle traduit hors ligne avec des modèles téléchargés et peut aussi envoyer le texte à un service en ligne si vous le choisissez.**',
    quickAnswerTop: {
      fr: {
        question: 'manga-image-translator fonctionne-t-il hors ligne ?',
        answer: 'Oui d’après le README : les traducteurs sugoi, NLLB, M2M100 et Qwen2 tournent hors ligne. Les modèles sont téléchargés au premier usage et les services en ligne sont des options avec clé d’API.',
        bullets: [
          'Demande Python 3.12 ou plus récent, ou l’image Docker d’environ 15 Go.',
          'Le GPU s’active avec --use-gpu (CUDA ou Apple MPS).',
          'La langue cible par défaut documentée est le chinois simplifié.',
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
        label: 'Qu’est-ce que manga-image-translator ?',
        anchor: 'what-is-manga-image-translator',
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
        label: 'Fonctions',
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
            text: 'manga-image-translator est un logiciel GPL-3.0 qui traduit le texte des images avec des modèles de détection, d’OCR, de retouche et de traduction.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lui donnez une page, il trouve l’écriture, l’efface et écrit les mots traduits à la place.',
          },
        ],
        items: [
          'Développement : des commits le 23 décembre 2026, aucun avertissement d’abandon ; la dernière version étiquetée, beta-0.3, date d’avril 2022.',
          'Traducteurs hors ligne : sugoi, NLLB, M2M100, mBART50 et Qwen2 notamment.',
          'Usage : traitement par lots en ligne de commande, page web et API HTTP.',
          'Prix : gratuit ; les services en ligne sont facturés par leurs éditeurs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Avis fondé sur les sources, daté du 25 décembre 2026. PromptQuorum n’a traduit aucune page : qualité de traduction et de mise en page non évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Réglez la langue cible :** la référence de configuration donne sugoi comme traducteur par défaut et CHS (chinois simplifié) comme cible.',
          '**Prévoyez le téléchargement :** le README juge l’image Docker assez lourde, environ 15 Go ; l’installation locale télécharge les modèles à l’usage.',
          '**Gardez le serveur privé :** les commandes Docker du README écoutent sur toutes les interfaces et nous n’avons vu aucune connexion dans le [code serveur](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py).',
          '**Respectez les droits :** publier la traduction de BD dont vous n’avez pas les droits peut enfreindre le droit d’auteur. Ceci n’est pas un conseil juridique.',
          '**Quand préférer une alternative :** [Koharu](/fr/power-local-llm/koharu-review) si vous voulez une application de bureau avec installateur plutôt que Python ou Docker.',
        ],
      },
      overview: {
        id: 'what-is-manga-image-translator',
        title: 'Qu’est-ce que manga-image-translator ?',
        content: [
          '**manga-image-translator enchaîne détection du texte, OCR, traduction, effacement et lettrage.** Le README indique surtout le japonais, mais aussi le chinois, l’anglais et de nombreuses autres langues.',
          'Les auteurs décrivent le projet comme encore jeune et imparfait.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Installez depuis le dépôt avec pip ou utilisez l’image Docker publiée.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[cotrans.touhou.ai](https://cotrans.touhou.ai)',
          },
          {
            Option: 'Code source (gratuit)',
            'Comment l’obtenir': '[Dépôt GitHub](https://github.com/zyddnys/manga-image-translator), GPL-3.0',
          },
          {
            Option: 'Fenêtre de bureau',
            'Comment l’obtenir': 'MangaStudioMain.py dans le dépôt, avec lanceur Windows ; suppose l’installation Python',
          },
          {
            Option: 'Image Docker',
            'Comment l’obtenir': 'zyddnys/manga-image-translator:main, voir le [README](https://github.com/zyddnys/manga-image-translator#readme)',
          },
          {
            Option: 'Démo hébergée',
            'Comment l’obtenir': '[touhou.ai/imgtrans](https://touhou.ai/imgtrans/) ; les images sont traitées sur le serveur',
          },
          {
            Option: 'Script navigateur',
            'Comment l’obtenir': '[Greasy Fork](https://greasyfork.org/scripts/437569), maintenu par QiroNT',
          },
        ],
        note: 'Pour un essai local, le README donne : python -m manga_translator local -v -i suivi du dossier d’images.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Le point de départ est Python 3.12 ou plus récent.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Logiciels',
            'Ce que disent les sources': 'Python 3.12 ou plus récent, ou Docker',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Microsoft C++ Build Tools avant l’installation pip',
          },
          {
            'Élément': 'Graphique',
            'Ce que disent les sources': 'Facultatif ; NVIDIA CUDA ou Apple MPS, avec des fichiers ROCm et XPU dans le dépôt',
          },
          {
            'Élément': 'Disque',
            'Ce que disent les sources': 'Environ 15 Go pour l’image Docker',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Aucun minimum dans les passages lus',
          },
        ],
        note: 'PyTorch doit correspondre à votre version de CUDA ; le README renvoie à la page d’installation de PyTorch.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        items: [
          '**Chaîne complète.** Détection, OCR, traduction, retouche et lettrage, avec agrandissement et colorisation en option.',
          '**Nombreux traducteurs.** Modèles hors ligne ou services tels que DeepL, ChatGPT, DeepSeek, Gemini et Groq.',
          '**Votre LLM local.** Le traducteur custom_openai vise par défaut l’adresse d’[Ollama](https://ollama.com) sur votre machine ; vous indiquez le modèle.',
          '**Glossaires.** Fichiers de glossaire et dictionnaires de remplacement pour des noms cohérents.',
          '**Web et API.** Une page web et une API HTTP avec documentation OpenAPI.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Avec un traducteur hors ligne, le traitement décrit a lieu sur votre ordinateur.** Les modèles sont d’abord téléchargés.',
          'Les services en ligne reçoivent le texte reconnu ; le mode ChatGPT en deux étapes leur confie aussi la correction de l’OCR. La démo et le script navigateur travaillent avec un serveur distant.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a pas inspecté le trafic et n’a trouvé dans le dépôt aucune politique de confidentialité pour la démo.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Bricoleurs** à l’aise avec Python ou Docker.',
          '**Développeurs** qui veulent une API de traduction d’images.',
          '**Pas pour qui veut un installateur prêt à l’emploi.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Nous n’avons traité aucune page.',
          '**Licences des modèles.** Non vérifiées ; faites-le avant tout usage commercial.',
          '**Le site hébergé.** cotrans.touhou.ai construit son contenu dans le navigateur ; nous ne l’avons pas utilisé.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Koharu](/fr/power-local-llm/koharu-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT ou Apache-2.0',
            'Différence principale': 'Application de bureau pour mangas avec installateur',
          },
          {
            Application: '[PDFMathTranslate](/fr/power-local-llm/pdfmathtranslate-review)',
            Plateformes: 'Windows, Mac, Linux, Web',
            Licence: 'AGPL-3.0',
            'Différence principale': 'Traduit des PDF scientifiques en gardant la mise en page',
          },
          {
            Application: '[Translate Books with LLMs](/fr/power-local-llm/translate-books-with-llms-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'AGPL-3.0',
            'Différence principale': 'Traduit des livres et documents, pas des images',
          },
        ],
        note: 'Descriptions tirées de nos propres articles ; aucun test comparatif n’a été fait.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelles langues traduit-il ?',
            a: 'Selon le README, surtout le japonais, plus le chinois simplifié et traditionnel, l’anglais et environ 20 autres.',
          },
          {
            q: 'Faut-il une carte graphique ?',
            a: 'Non, le README montre un serveur web sur CPU ; le GPU s’utilise avec --use-gpu.',
          },
          {
            q: 'Puis-je utiliser mon modèle Ollama ?',
            a: 'Oui, avec le traducteur custom_openai et un nom de modèle.',
          },
          {
            q: 'Existe-t-il une version étiquetée ?',
            a: 'La dernière est beta-0.3 d’avril 2022 ; le README installe le code actuel.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'manga-image-translator est un choix souple pour faire soi-même la traduction d’images, à condition d’accepter une installation technique. Réglez la langue cible, prenez un traducteur hors ligne si le texte doit rester local et n’exposez pas le serveur web.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt GitHub](https://github.com/zyddnys/manga-image-translator) et son [README](https://github.com/zyddnys/manga-image-translator#readme), lus le 25 décembre 2026.',
          '[Code serveur](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py) et [commit 35bb0de](https://github.com/zyddnys/manga-image-translator/commit/35bb0de) du 23 décembre 2026.',
          '[Page du projet](https://cotrans.touhou.ai).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Koharu](/fr/power-local-llm/koharu-review) — traducteur de mangas de bureau.',
          '[Avis PDFMathTranslate](/fr/power-local-llm/pdfmathtranslate-review) — traduction de PDF avec mise en page.',
          '[Avis Translate Books with LLMs](/fr/power-local-llm/translate-books-with-llms-review) — traduction de longs documents.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Análisis de Manga Image Translator: uso y límites',
    seoTitle: 'Análisis de Manga Image Translator: uso y límites',
    intro: '[manga-image-translator](https://cotrans.touhou.ai) es una herramienta de código abierto que encuentra el texto en cómics y otras imágenes, lo traduce y escribe la traducción en la imagen. Este análisis se basa en el repositorio de GitHub, con partes del código, leído el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'manga-image-translator detecta, lee y sustituye texto en manga e imágenes, con modelos sin conexión. Instalación, flujo de datos y límites a saber.',
    twitterDescription: 'Análisis de manga-image-translator: cadena libre GPL-3.0 para texto en cómics e imágenes, traductores sin conexión, servidor web y Python o Docker.',
    audience: 'Lectores y aficionados que quieren saber si manga-image-translator funciona en su ordenador, cómo instalarlo y qué sale del equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de manga-image-translator',
    targetKeywords: [
      'manga image translator análisis',
      'instalar manga image translator',
      'traductor de manga sin conexión',
      'traductor manga docker',
    ],
    current_models_mentioned: [
      'Sugoi',
      'NLLB',
      'M2M100',
      'Qwen2',
    ],
    current_hardware_mentioned: [
      'NVIDIA CUDA',
      'Apple MPS',
      'CPU',
    ],
    leadAnswerBlock: '**manga-image-translator es una cadena gratuita que detecta, lee, borra y vuelve a rotular el texto de páginas de cómic y otras imágenes.** **Puede traducir sin conexión con modelos descargados y también enviar texto a servicios en la nube si eliges uno.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona manga-image-translator sin conexión?',
        answer: 'Sí, según el README: traductores como sugoi, NLLB, M2M100 y Qwen2 funcionan sin conexión. Los modelos se descargan al primer uso y los servicios en la nube son opciones que piden clave de API.',
        bullets: [
          'Requiere Python 3.12 o posterior, o la imagen de Docker de unos 15 GB.',
          'La GPU se activa con --use-gpu (CUDA o Apple MPS).',
          'El idioma de destino por defecto documentado es el chino simplificado.',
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
        label: '¿Qué es manga-image-translator?',
        anchor: 'what-is-manga-image-translator',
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
        label: 'Funciones',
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
            text: 'manga-image-translator es software GPL-3.0 que traduce el texto de imágenes con modelos de detección, OCR, retoque y traducción.',
          },
          {
            type: 'plain-terms',
            text: 'Le das una página, encuentra las letras, las borra y escribe en su lugar las palabras traducidas.',
          },
        ],
        items: [
          'Desarrollo: cambios del 23 de diciembre de 2026, sin aviso de abandono; la última versión etiquetada, beta-0.3, es de abril de 2022.',
          'Traductores sin conexión: sugoi, NLLB, M2M100, mBART50 y Qwen2, entre otros.',
          'Uso: lotes por línea de comandos, página web y API HTTP.',
          'Precio: gratis; los servicios en la nube los cobran sus proveedores.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes del 25 de diciembre de 2026. PromptQuorum no tradujo ninguna página, así que no valora la calidad de traducción ni de rotulado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Fija el idioma de destino:** la referencia de configuración indica sugoi como traductor por defecto y CHS (chino simplificado) como destino.',
          '**Prevé la descarga:** el README describe la imagen de Docker como grande, unos 15 GB; la instalación local descarga los modelos al usarlos.',
          '**Mantén privado el servidor:** los comandos de Docker del README escuchan en todas las interfaces y no hallamos inicio de sesión en el [código del servidor](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py).',
          '**Respeta los derechos:** publicar traducciones de cómics sin tener los derechos puede infringir la propiedad intelectual. Esto no es asesoramiento legal.',
          '**Cuándo conviene otra opción:** [Koharu](/es/power-local-llm/koharu-review) si quieres una app de escritorio con instalador en lugar de Python o Docker.',
        ],
      },
      overview: {
        id: 'what-is-manga-image-translator',
        title: '¿Qué es manga-image-translator?',
        content: [
          '**manga-image-translator encadena detección de texto, OCR, traducción, borrado y rotulado.** El README dice que admite sobre todo japonés, además de chino, inglés y muchos otros idiomas.',
          'Sus autores describen el proyecto como aún temprano y con muchas carencias.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Instálalo desde el repositorio con pip o usa la imagen de Docker publicada.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Web',
            'Cómo conseguirlo': '[cotrans.touhou.ai](https://cotrans.touhou.ai)',
          },
          {
            Opción: 'Código fuente (gratis)',
            'Cómo conseguirlo': '[Repositorio de GitHub](https://github.com/zyddnys/manga-image-translator), GPL-3.0',
          },
          {
            Opción: 'Ventana de escritorio',
            'Cómo conseguirlo': 'MangaStudioMain.py en el repositorio, con lanzador para Windows; requiere la instalación de Python',
          },
          {
            Opción: 'Imagen de Docker',
            'Cómo conseguirlo': 'zyddnys/manga-image-translator:main, consulta el [README](https://github.com/zyddnys/manga-image-translator#readme)',
          },
          {
            Opción: 'Demo alojada',
            'Cómo conseguirlo': '[touhou.ai/imgtrans](https://touhou.ai/imgtrans/); las imágenes se procesan en el servidor',
          },
          {
            Opción: 'Script de navegador',
            'Cómo conseguirlo': '[Greasy Fork](https://greasyfork.org/scripts/437569), mantenido por QiroNT',
          },
        ],
        note: 'Para ejecutarlo en local, el README da: python -m manga_translator local -v -i seguido de la carpeta de imágenes.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**El punto de partida es Python 3.12 o posterior.**',
        ],
        columns: [
          'Aspecto',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'Software',
            'Lo que dicen las fuentes': 'Python 3.12 o posterior, o Docker',
          },
          {
            Aspecto: 'Windows',
            'Lo que dicen las fuentes': 'Microsoft C++ Build Tools antes de instalar con pip',
          },
          {
            Aspecto: 'Gráficos',
            'Lo que dicen las fuentes': 'Opcional; NVIDIA CUDA o Apple MPS, con archivos para ROCm y XPU en el repositorio',
          },
          {
            Aspecto: 'Disco',
            'Lo que dicen las fuentes': 'Unos 15 GB para la imagen de Docker',
          },
          {
            Aspecto: 'Memoria',
            'Lo que dicen las fuentes': 'Sin mínimo en las partes leídas',
          },
        ],
        note: 'PyTorch debe coincidir con tu versión de CUDA; el README remite a la página de instalación de PyTorch.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        items: [
          '**Cadena completa.** Detección, OCR, traducción, retoque y rotulado, con ampliación y coloreado opcionales.',
          '**Muchos traductores.** Modelos sin conexión o servicios como DeepL, ChatGPT, DeepSeek, Gemini y Groq.',
          '**Tu LLM local.** El traductor custom_openai apunta por defecto a la dirección de [Ollama](https://ollama.com) en tu equipo; tú indicas el modelo.',
          '**Glosarios.** Archivos de glosario y diccionarios de sustitución para mantener los nombres.',
          '**Web y API.** Una página web y una API HTTP con documentación OpenAPI.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Con un traductor sin conexión, el proceso descrito ocurre en tu ordenador.** Antes se descargan los modelos.',
          'Los servicios en la nube reciben el texto reconocido; el modo ChatGPT en dos fases también les pide corregir el OCR. La demo y el script de navegador trabajan con un servidor remoto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no inspeccionó el tráfico y no encontró en el repositorio una política de privacidad de la demo.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Aficionados** que se manejan con Python o Docker.',
          '**Desarrolladores** que quieren una API para traducir imágenes.',
          '**No es para quien busca un instalador listo.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** No procesamos páginas.',
          '**Licencias de los modelos.** No las revisamos; hazlo antes de un uso comercial.',
          '**El sitio alojado.** cotrans.touhou.ai genera su contenido en el navegador y no lo usamos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Koharu](/es/power-local-llm/koharu-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT o Apache-2.0',
            'Diferencia principal': 'App de escritorio para manga con instalador',
          },
          {
            App: '[PDFMathTranslate](/es/power-local-llm/pdfmathtranslate-review)',
            Plataformas: 'Windows, Mac, Linux, Web',
            Licencia: 'AGPL-3.0',
            'Diferencia principal': 'Traduce PDF científicos conservando el diseño',
          },
          {
            App: '[Translate Books with LLMs](/es/power-local-llm/translate-books-with-llms-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'AGPL-3.0',
            'Diferencia principal': 'Traduce libros y documentos, no imágenes',
          },
        ],
        note: 'Descripciones breves de nuestros propios análisis; no se probaron en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué idiomas traduce?',
            a: 'Según el README, sobre todo japonés, además de chino simplificado y tradicional, inglés y unos 20 más.',
          },
          {
            q: '¿Necesito tarjeta gráfica?',
            a: 'No, el README muestra un servidor web en CPU; la GPU se usa con --use-gpu.',
          },
          {
            q: '¿Puedo usar mi modelo de Ollama?',
            a: 'Sí, con el traductor custom_openai y un nombre de modelo.',
          },
          {
            q: '¿Hay una versión etiquetada?',
            a: 'La última es beta-0.3 de abril de 2022; el README instala el código actual.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'manga-image-translator es una opción flexible si quieres traducir imágenes por tu cuenta y no te asusta una instalación técnica. Fija el idioma de destino, elige un traductor sin conexión si el texto debe quedarse en casa y no expongas el servidor web.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio de GitHub](https://github.com/zyddnys/manga-image-translator) y su [README](https://github.com/zyddnys/manga-image-translator#readme), leídos el 25 de diciembre de 2026.',
          '[Código del servidor](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py) y [commit 35bb0de](https://github.com/zyddnys/manga-image-translator/commit/35bb0de) del 23 de diciembre de 2026.',
          '[Página del proyecto](https://cotrans.touhou.ai).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Koharu](/es/power-local-llm/koharu-review) — traductor de manga de escritorio.',
          '[Análisis de PDFMathTranslate](/es/power-local-llm/pdfmathtranslate-review) — traducción de PDF con su diseño.',
          '[Análisis de Translate Books with LLMs](/es/power-local-llm/translate-books-with-llms-review) — traducción de documentos largos.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Análise do Manga Image Translator: uso e limites',
    seoTitle: 'Análise do Manga Image Translator: uso e limites',
    intro: 'O [manga-image-translator](https://cotrans.touhou.ai) é uma ferramenta de código aberto que encontra o texto em quadrinhos e outras imagens, traduz e escreve a tradução na própria imagem. Esta análise se baseia no repositório do GitHub, com partes do código, lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou a ferramenta.',
    metaDescription: 'O manga-image-translator detecta, lê e troca textos em mangás e imagens, com modelos offline. Instalação, fluxo de dados e limites para conhecer.',
    twitterDescription: 'Análise do manga-image-translator: cadeia livre GPL-3.0 para texto em quadrinhos e imagens, tradutores offline, servidor web e Python ou Docker.',
    audience: 'Leitores e entusiastas que querem saber se o manga-image-translator roda no próprio computador, como instalar e o que sai da máquina.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do manga-image-translator',
    targetKeywords: [
      'manga image translator análise',
      'instalar manga image translator',
      'tradutor de mangá offline',
      'tradutor de mangá docker',
    ],
    current_models_mentioned: [
      'Sugoi',
      'NLLB',
      'M2M100',
      'Qwen2',
    ],
    current_hardware_mentioned: [
      'NVIDIA CUDA',
      'Apple MPS',
      'CPU',
    ],
    leadAnswerBlock: '**O manga-image-translator é uma cadeia gratuita que detecta, lê, apaga e reescreve o texto de páginas de quadrinhos e outras imagens.** **Ele traduz offline com modelos baixados e também pode enviar texto a serviços na nuvem se você escolher um.**',
    quickAnswerTop: {
      pt: {
        question: 'O manga-image-translator funciona offline?',
        answer: 'Sim, segundo o README: tradutores como sugoi, NLLB, M2M100 e Qwen2 rodam offline. Os modelos são baixados no primeiro uso e os serviços na nuvem são opções que exigem chave de API.',
        bullets: [
          'Exige Python 3.12 ou superior, ou a imagem Docker de cerca de 15 GB.',
          'A GPU é ligada com --use-gpu (CUDA ou Apple MPS).',
          'O idioma de destino padrão documentado é o chinês simplificado.',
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
        label: 'O que é o manga-image-translator?',
        anchor: 'what-is-manga-image-translator',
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
            text: 'O manga-image-translator é um software GPL-3.0 que traduz o texto de imagens com modelos de detecção, OCR, retoque e tradução.',
          },
          {
            type: 'plain-terms',
            text: 'Você entrega uma página, ele acha as letras, apaga e escreve no lugar as palavras traduzidas.',
          },
        ],
        items: [
          'Desenvolvimento: commits em 23 de dezembro de 2026, sem aviso de abandono; a última versão marcada, beta-0.3, é de abril de 2022.',
          'Tradutores offline incluem sugoi, NLLB, M2M100, mBART50 e Qwen2.',
          'Uso: processamento em lote no terminal, página web e API HTTP.',
          'Preço: gratuito; os serviços na nuvem são cobrados pelos provedores.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes, de 25 de dezembro de 2026. O PromptQuorum não traduziu páginas, por isso não avalia a qualidade da tradução nem da diagramação.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Defina o idioma de destino:** a referência de configuração traz sugoi como tradutor padrão e CHS (chinês simplificado) como destino.',
          '**Planeje o download:** o README chama a imagem Docker de grande, cerca de 15 GB; a instalação local baixa os modelos durante o uso.',
          '**Mantenha o servidor privado:** os comandos Docker do README escutam em todas as interfaces e não achamos login no [código do servidor](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py).',
          '**Respeite os direitos:** publicar traduções de quadrinhos sem ter os direitos pode violar direitos autorais. Esta página não é aconselhamento jurídico.',
          '**Quando outra opção serve:** [Koharu](/pt/power-local-llm/koharu-review) se você quer um app de desktop com instalador em vez de Python ou Docker.',
        ],
      },
      overview: {
        id: 'what-is-manga-image-translator',
        title: 'O que é o manga-image-translator?',
        content: [
          '**O manga-image-translator encadeia detecção de texto, OCR, tradução, remoção e letreiramento.** O README diz que atende principalmente o japonês, além de chinês, inglês e muitos outros idiomas.',
          'Os autores descrevem o projeto como ainda inicial e com muitas falhas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Instale pelo repositório com pip ou use a imagem Docker publicada.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Site',
            'Como obter': '[cotrans.touhou.ai](https://cotrans.touhou.ai)',
          },
          {
            Opção: 'Código-fonte (grátis)',
            'Como obter': '[Repositório no GitHub](https://github.com/zyddnys/manga-image-translator), GPL-3.0',
          },
          {
            Opção: 'Janela de desktop',
            'Como obter': 'MangaStudioMain.py no repositório, com inicializador para Windows; exige a instalação em Python',
          },
          {
            Opção: 'Imagem Docker',
            'Como obter': 'zyddnys/manga-image-translator:main, veja o [README](https://github.com/zyddnys/manga-image-translator#readme)',
          },
          {
            Opção: 'Demo hospedada',
            'Como obter': '[touhou.ai/imgtrans](https://touhou.ai/imgtrans/); as imagens são processadas no servidor',
          },
          {
            Opção: 'Script de navegador',
            'Como obter': '[Greasy Fork](https://greasyfork.org/scripts/437569), mantido por QiroNT',
          },
        ],
        note: 'Para rodar localmente, o README indica: python -m manga_translator local -v -i seguido da pasta de imagens.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O ponto de partida é Python 3.12 ou superior.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Software',
            'O que dizem as fontes': 'Python 3.12 ou superior, ou Docker',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'Microsoft C++ Build Tools antes da instalação com pip',
          },
          {
            Item: 'Gráficos',
            'O que dizem as fontes': 'Opcional; NVIDIA CUDA ou Apple MPS, com arquivos para ROCm e XPU no repositório',
          },
          {
            Item: 'Disco',
            'O que dizem as fontes': 'Cerca de 15 GB para a imagem Docker',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Sem mínimo nos trechos lidos',
          },
        ],
        note: 'O PyTorch precisa combinar com a sua versão do CUDA; o README aponta para a página de instalação do PyTorch.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        items: [
          '**Cadeia completa.** Detecção, OCR, tradução, retoque e letreiramento, com ampliação e colorização opcionais.',
          '**Muitos tradutores.** Modelos offline ou serviços como DeepL, ChatGPT, DeepSeek, Gemini e Groq.',
          '**Seu LLM local.** O tradutor custom_openai aponta por padrão para o endereço do [Ollama](https://ollama.com) no seu computador; você informa o modelo.',
          '**Glossários.** Arquivos de glossário e dicionários de substituição mantêm os nomes.',
          '**Web e API.** Uma página web e uma API HTTP com documentação OpenAPI.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Com um tradutor offline, o processamento descrito acontece no seu computador.** Antes, os modelos são baixados.',
          'Serviços na nuvem recebem o texto reconhecido; o modo ChatGPT em duas etapas também pede a correção do OCR. A demo e o script de navegador usam um servidor remoto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não inspecionou o tráfego e não achou no repositório uma política de privacidade para a demo.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Entusiastas** que se viram com Python ou Docker.',
          '**Desenvolvedores** que querem uma API para traduzir imagens.',
          '**Não serve para quem busca um instalador pronto.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** Não processamos páginas.',
          '**Licenças dos modelos.** Não conferimos; faça isso antes de uso comercial.',
          '**O site hospedado.** O cotrans.touhou.ai monta o conteúdo no navegador e não o usamos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Koharu](/pt/power-local-llm/koharu-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'MIT ou Apache-2.0',
            'Diferença principal': 'App de desktop para mangá com instalador',
          },
          {
            App: '[PDFMathTranslate](/pt/power-local-llm/pdfmathtranslate-review)',
            Plataformas: 'Windows, Mac, Linux, Web',
            Licença: 'AGPL-3.0',
            'Diferença principal': 'Traduz PDFs científicos mantendo o layout',
          },
          {
            App: '[Translate Books with LLMs](/pt/power-local-llm/translate-books-with-llms-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'AGPL-3.0',
            'Diferença principal': 'Traduz livros e documentos, não imagens',
          },
        ],
        note: 'Descrições curtas das nossas próprias análises; não houve teste lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Que idiomas ele traduz?',
            a: 'Segundo o README, principalmente japonês, além de chinês simplificado e tradicional, inglês e cerca de 20 outros.',
          },
          {
            q: 'Preciso de placa de vídeo?',
            a: 'Não, o README mostra um servidor web na CPU; a GPU é usada com --use-gpu.',
          },
          {
            q: 'Posso usar meu modelo no Ollama?',
            a: 'Sim, pelo tradutor custom_openai e um nome de modelo.',
          },
          {
            q: 'Existe versão marcada?',
            a: 'A última é beta-0.3, de abril de 2022; o README instala o código atual.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O manga-image-translator é uma opção flexível para quem quer traduzir imagens por conta própria e não teme uma instalação técnica. Defina o idioma de destino, escolha um tradutor offline se o texto deve ficar em casa e não exponha o servidor web.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório no GitHub](https://github.com/zyddnys/manga-image-translator) e seu [README](https://github.com/zyddnys/manga-image-translator#readme), lidos em 25 de dezembro de 2026.',
          '[Código do servidor](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py) e [commit 35bb0de](https://github.com/zyddnys/manga-image-translator/commit/35bb0de) de 23 de dezembro de 2026.',
          '[Página do projeto](https://cotrans.touhou.ai).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Koharu](/pt/power-local-llm/koharu-review) — tradutor de mangá para desktop.',
          '[Análise do PDFMathTranslate](/pt/power-local-llm/pdfmathtranslate-review) — tradução de PDF com layout.',
          '[Análise do Translate Books with LLMs](/pt/power-local-llm/translate-books-with-llms-review) — tradução de documentos longos.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'manga-image-translatorレビュー：導入と注意点',
    seoTitle: 'manga-image-translatorレビュー：導入と注意点',
    intro: '[manga-image-translator](https://cotrans.touhou.ai)は、漫画などの画像内の文字を見つけて翻訳し、訳文を画像に書き戻すオープンソースツールです。本レビューは2026年12月25日に確認したGitHubリポジトリ（ソースコードの一部を含む）に基づきます。PromptQuorumはインストールも試用もしていません。',
    metaDescription: 'manga-image-translatorは漫画や画像の文字を検出・翻訳して書き戻すツールで、オフラインモデルも使えます。導入方法、データの流れ、制限を整理しました。',
    twitterDescription: 'manga-image-translatorレビュー。漫画や画像の文字を翻訳する無料のGPL-3.0ツールで、オフライン翻訳とWebサーバーに対応。PythonかDockerで導入します。',
    audience: '手元のPCで動くのか、どう導入するのか、何がPCの外に出るのかを知りたい読者や技術好き向け。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'manga-image-translator レビュー',
    targetKeywords: [
      'manga image translator レビュー',
      'manga image translator インストール',
      'オフライン 漫画翻訳',
      '漫画翻訳 docker',
    ],
    current_models_mentioned: [
      'Sugoi',
      'NLLB',
      'M2M100',
      'Qwen2',
    ],
    current_hardware_mentioned: [
      'NVIDIA CUDA',
      'Apple MPS',
      'CPU',
    ],
    leadAnswerBlock: '**manga-image-translatorは、漫画などの画像内の文字を検出し、読み取り、消して書き直す無料のツールです。** **ダウンロードしたモデルでオフライン翻訳でき、選べばクラウドサービスに文章を送ることもできます。**',
    quickAnswerTop: {
      ja: {
        question: 'manga-image-translatorはオフラインで使えますか？',
        answer: 'READMEによると使えます。sugoi、NLLB、M2M100、Qwen2などはオフラインで動きます。モデルは初回利用時に自動で取得し、クラウド翻訳はAPIキーが必要な別の選択肢です。',
        bullets: [
          'Python 3.12以降、または約15GBのDockerイメージが必要です。',
          'GPUは--use-gpuで有効にします（CUDAまたはApple MPS）。',
          'ドキュメント上の既定の翻訳先は簡体字中国語です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'manga-image-translatorとは',
        anchor: 'what-is-manga-image-translator',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要環境',
        anchor: 'requirements',
      },
      {
        label: '機能',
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
            text: 'manga-image-translatorは、検出、OCR、修復、翻訳のモデルで画像内の文字を翻訳するGPL-3.0のソフトです。',
          },
          {
            type: 'plain-terms',
            text: 'ページを渡すと、文字を見つけて消し、その場所に訳した言葉を書き込みます。',
          },
        ],
        items: [
          '開発状況：2026年12月23日にもコミットがあり、放置の警告は不要です。タグ付きの最新版beta-0.3は2022年4月です。',
          'オフライン翻訳はsugoi、NLLB、M2M100、mBART50、Qwen2など。',
          '使い方：コマンドラインの一括処理、Web画面、HTTP API。',
          '価格：無料。クラウド翻訳は提供元の料金がかかります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点の資料に基づくレビューです。ページを翻訳していないため、訳と文字組みの品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に',
        items: [
          '**翻訳先の言語を設定：** 設定の一覧では既定の翻訳器がsugoi、既定の翻訳先がCHS（簡体字中国語）です。',
          '**ダウンロード量を想定：** READMEはDockerイメージをかなり大きい約15GBとしています。ローカル導入では実行時にモデルを取得します。',
          '**サーバーは非公開に：** READMEのDockerコマンドは全インターフェースで待ち受け、[サーバーのコード](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py)に利用者ログインは見当たりませんでした。',
          '**権利に注意：** 権利のない漫画の翻訳を公開すると著作権侵害になり得ます。本ページは法的助言ではありません。',
          '**他を選ぶ場面：** PythonやDockerではなくインストーラー付きのデスクトップアプリなら[Koharu](/ja/power-local-llm/koharu-review)。',
        ],
      },
      overview: {
        id: 'what-is-manga-image-translator',
        title: 'manga-image-translatorとは',
        content: [
          '**manga-image-translatorは、文字検出、OCR、翻訳、文字消し、文字入れをつなげたツールです。** READMEは主に日本語、ほかに中国語、英語など多くの言語に対応するとしています。',
          '開発者は、まだ初期段階で課題が多いプロジェクトだと説明しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**リポジトリからpipで導入するか、公開されているDockerイメージを使います。**',
        ],
        columns: [
          '手段',
          '入手方法',
        ],
        rows: [
          {
            '手段': 'Webサイト',
            '入手方法': '[cotrans.touhou.ai](https://cotrans.touhou.ai)',
          },
          {
            '手段': 'ソースコード（無料）',
            '入手方法': '[GitHubリポジトリ](https://github.com/zyddnys/manga-image-translator)、GPL-3.0',
          },
          {
            '手段': 'デスクトップ画面',
            '入手方法': 'リポジトリ内のMangaStudioMain.py（Windows用起動バッチ付き）。Pythonの環境構築が前提',
          },
          {
            '手段': 'Dockerイメージ',
            '入手方法': 'zyddnys/manga-image-translator:main、[README](https://github.com/zyddnys/manga-image-translator#readme)を参照',
          },
          {
            '手段': '公開デモ',
            '入手方法': '[touhou.ai/imgtrans](https://touhou.ai/imgtrans/)。画像はサーバーで処理されます',
          },
          {
            '手段': 'ブラウザースクリプト',
            '入手方法': '[Greasy Fork](https://greasyfork.org/scripts/437569)、QiroNTが保守',
          },
        ],
        note: 'ローカル実行は、READMEによると python -m manga_translator local -v -i に画像フォルダーを続けます。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要環境',
        content: [
          '**出発点はPython 3.12以降です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'ソフト',
            '情報源の記載': 'Python 3.12以降、またはDocker',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'pipの前にMicrosoft C++ Build Toolsが必要',
          },
          {
            '項目': 'グラフィック',
            '情報源の記載': '任意。NVIDIA CUDAかApple MPS。ROCmとXPU用のファイルもあり',
          },
          {
            '項目': 'ディスク',
            '情報源の記載': 'Dockerイメージは約15GB',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': '確認した範囲に最低値の記載なし',
          },
        ],
        note: 'PyTorchはCUDAのバージョンに合わせる必要があり、READMEはPyTorchの導入ページを案内しています。',
      },
      features: {
        id: 'key-features',
        title: '機能',
        items: [
          '**一連の画像処理。** 検出、OCR、翻訳、修復、文字入れ。任意で拡大と着色も。',
          '**多数の翻訳器。** オフラインモデルか、DeepL、ChatGPT、DeepSeek、Gemini、Groqなどのサービス。',
          '**自前のローカルLLM。** custom_openaiは既定で手元の[Ollama](https://ollama.com)のアドレスを使い、モデル名は自分で指定します。',
          '**用語集。** 用語ファイルや置換辞書で名前の表記をそろえます。',
          '**WebとAPI。** Web画面と、OpenAPI文書付きのHTTP API。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**オフライン翻訳を使う場合、説明されている処理は手元のPCで行われます。** 先にモデルを取得します。',
          'クラウド翻訳には認識した文章が送られ、ChatGPTの2段階モードはOCR補正もサービスに任せます。公開デモとブラウザースクリプトは遠隔サーバーを使います。',
        ],
        callouts: [
          {
            type: 'note',
            text: '通信内容は調べておらず、デモのプライバシーポリシーはリポジトリ内に見つかりませんでした。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**PythonやDockerを扱える**人。',
          '**画像翻訳のAPIが欲しい**開発者。',
          '**完成済みのインストーラーを求める人には向きません。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**翻訳の品質と速度。** ページを処理していません。',
          '**モデルのライセンス。** 確認していないため、商用利用の前に確認してください。',
          '**公開サイト。** cotrans.touhou.aiは内容をブラウザー側で生成するため、利用していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応OS',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Koharu](/ja/power-local-llm/koharu-review)',
            '対応OS': 'Mac、Windows、Linux',
            'ライセンス': 'MITまたはApache-2.0',
            '主な違い': 'インストーラー付きの漫画翻訳デスクトップアプリ',
          },
          {
            'アプリ': '[PDFMathTranslate](/ja/power-local-llm/pdfmathtranslate-review)',
            '対応OS': 'Windows、Mac、Linux、Web',
            'ライセンス': 'AGPL-3.0',
            '主な違い': 'レイアウトを保って論文PDFを翻訳',
          },
          {
            'アプリ': '[Translate Books with LLMs](/ja/power-local-llm/translate-books-with-llms-review)',
            '対応OS': 'Mac、Windows、Linux',
            'ライセンス': 'AGPL-3.0',
            '主な違い': '画像ではなく本や文書全体を翻訳',
          },
        ],
        note: '当サイトの各レビューに基づく短い説明で、並べて試験したものではありません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'どの言語を翻訳できますか？',
            a: 'READMEによると主に日本語で、簡体字と繁体字の中国語、英語など約20言語にも対応します。',
          },
          {
            q: 'グラフィックカードは必須ですか？',
            a: 'いいえ。READMEにはCPUのWebサーバー例があり、GPUは--use-gpuで使います。',
          },
          {
            q: 'Ollamaの自分のモデルは使えますか？',
            a: 'はい。custom_openai翻訳器とモデル名を指定します。',
          },
          {
            q: 'タグ付きのリリースはありますか？',
            a: '最新は2022年4月のbeta-0.3で、READMEは現行コードを導入します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'manga-image-translatorは、画像翻訳を自分で動かしたくて技術的な導入をいとわない人向けの柔軟な選択肢です。翻訳先を設定し、文章を手元にとどめたいならオフライン翻訳を選び、Webサーバーは公開しないでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[GitHubリポジトリ](https://github.com/zyddnys/manga-image-translator)と[README](https://github.com/zyddnys/manga-image-translator#readme)、2026年12月25日確認。',
          '[サーバーのコード](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py)と2026年12月23日の[コミット35bb0de](https://github.com/zyddnys/manga-image-translator/commit/35bb0de)。',
          '[プロジェクトのホームページ](https://cotrans.touhou.ai)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Koharuレビュー](/ja/power-local-llm/koharu-review) — デスクトップ型の漫画翻訳。',
          '[PDFMathTranslateレビュー](/ja/power-local-llm/pdfmathtranslate-review) — レイアウトを保つPDF翻訳。',
          '[Translate Books with LLMsレビュー](/ja/power-local-llm/translate-books-with-llms-review) — 長文書の翻訳。',
          '[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'manga-image-translator 评测：安装与限制',
    seoTitle: 'manga-image-translator 评测：安装与限制',
    intro: '[manga-image-translator](https://cotrans.touhou.ai) 是一款开源工具，能找出漫画等图片中的文字，翻译后再把译文写回图中。本文基于 2026 年 12 月 25 日查阅的 GitHub 仓库（包括部分源代码）；PromptQuorum 没有安装或试用过它。',
    metaDescription: 'manga-image-translator 能识别、翻译并替换漫画和图片中的文字，支持离线模型。本文整理 Python 与 Docker 安装方法、数据流向、使用限制以及安装前要注意的事项。',
    twitterDescription: 'manga-image-translator 评测：免费的 GPL-3.0 图片文字翻译工具，支持离线翻译与网页服务器，可用 Python 或 Docker 安装。',
    audience: '想知道它能否在自己电脑上运行、如何安装、哪些数据会离开电脑的读者和动手型用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'manga-image-translator 评测',
    targetKeywords: [
      'manga image translator 评测',
      'manga image translator 安装',
      '离线漫画翻译',
      '漫画翻译 docker',
    ],
    current_models_mentioned: [
      'Sugoi',
      'NLLB',
      'M2M100',
      'Qwen2',
    ],
    current_hardware_mentioned: [
      'NVIDIA CUDA',
      'Apple MPS',
      'CPU',
    ],
    leadAnswerBlock: '**manga-image-translator 是一套免费工具链，能检测、识别、抹去并重新嵌入漫画页和其他图片中的文字。** **它可以用下载的模型离线翻译，也可以按你的选择把文字发给云服务。**',
    quickAnswerTop: {
      zh: {
        question: 'manga-image-translator 能离线使用吗？',
        answer: '根据 README 可以：sugoi、NLLB、M2M100、Qwen2 等翻译器离线运行。模型首次使用时自动下载，云翻译服务是需要 API 密钥的另一类选项。',
        bullets: [
          '需要 Python 3.12 或更高版本，或约 15 GB 的 Docker 镜像。',
          '用 --use-gpu 启用 GPU（CUDA 或 Apple MPS）。',
          '文档中的默认目标语言是简体中文。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '简短回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装之前',
        anchor: 'before-you-install',
      },
      {
        label: 'manga-image-translator 是什么？',
        anchor: 'what-is-manga-image-translator',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '数据流与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '我们无法核实的内容',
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
            text: 'manga-image-translator 是一款 GPL-3.0 软件，用检测、OCR、修补和翻译模型翻译图片中的文字。',
          },
          {
            type: 'plain-terms',
            text: '把一页图交给它，它找到文字、抹掉，再在原处写上译文。',
          },
        ],
        items: [
          '开发情况：2026 年 12 月 23 日仍有提交，无需停更提醒；最近一次带标签的版本 beta-0.3 发布于 2022 年 4 月。',
          '离线翻译器包括 sugoi、NLLB、M2M100、mBART50 和 Qwen2 等。',
          '使用方式：命令行批处理、网页界面和 HTTP API。',
          '价格：免费；云翻译由服务商收费。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于 2026 年 12 月 25 日的公开资料。PromptQuorum 未翻译任何页面，故不评价译文和嵌字质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装之前',
        items: [
          '**设置目标语言：** 配置说明中默认翻译器为 sugoi，默认目标语言为 CHS（简体中文）。',
          '**预估下载量：** README 称 Docker 镜像很大，约 15 GB；本地安装则在运行时下载模型。',
          '**服务器勿对外：** README 的 Docker 命令监听所有接口，且在[服务器代码](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py)中未发现用户登录。',
          '**注意版权：** 发布无授权漫画的译本可能侵犯著作权。本页面不构成法律意见。',
          '**何时选替代品：** 想要带安装程序的桌面应用而非 Python 或 Docker，可选 [Koharu](/zh/power-local-llm/koharu-review)。',
        ],
      },
      overview: {
        id: 'what-is-manga-image-translator',
        title: 'manga-image-translator 是什么？',
        content: [
          '**manga-image-translator 把文字检测、OCR、翻译、去字和嵌字串在一起。** README 称主要支持日语，也支持中文、英语等多种语言。',
          '开发者表示项目仍处于早期阶段，还有不少不足。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**从仓库用 pip 安装，或使用官方发布的 Docker 镜像。**',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': '网站',
            '如何获取': '[cotrans.touhou.ai](https://cotrans.touhou.ai)',
          },
          {
            '方式': '源代码（免费）',
            '如何获取': '[GitHub 仓库](https://github.com/zyddnys/manga-image-translator)，GPL-3.0',
          },
          {
            '方式': '桌面窗口',
            '如何获取': '仓库中的 MangaStudioMain.py，附 Windows 批处理启动脚本；需先配置 Python 环境',
          },
          {
            '方式': 'Docker 镜像',
            '如何获取': 'zyddnys/manga-image-translator:main，见 [README](https://github.com/zyddnys/manga-image-translator#readme)',
          },
          {
            '方式': '在线演示',
            '如何获取': '[touhou.ai/imgtrans](https://touhou.ai/imgtrans/)；图片在服务器上处理',
          },
          {
            '方式': '浏览器脚本',
            '如何获取': '[Greasy Fork](https://greasyfork.org/scripts/437569)，由 QiroNT 维护',
          },
        ],
        note: '本地运行时，README 给出的命令是 python -m manga_translator local -v -i，后面接图片文件夹。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**起点是 Python 3.12 或更高版本。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': '软件',
            '资料说明': 'Python 3.12 或更高版本，或 Docker',
          },
          {
            '项目': 'Windows',
            '资料说明': 'pip 安装前需先装 Microsoft C++ Build Tools',
          },
          {
            '项目': '显卡',
            '资料说明': '可选；NVIDIA CUDA 或 Apple MPS，仓库中另有 ROCm 和 XPU 依赖文件',
          },
          {
            '项目': '磁盘',
            '资料说明': 'Docker 镜像约 15 GB',
          },
          {
            '项目': '内存',
            '资料说明': '所查阅部分未给出最低值',
          },
        ],
        note: 'PyTorch 需与你的 CUDA 版本匹配，README 指向 PyTorch 安装页面。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        items: [
          '**完整图片流程。** 检测、OCR、翻译、修补和嵌字，另可选放大和上色。',
          '**多种翻译器。** 离线模型，或 DeepL、ChatGPT、DeepSeek、Gemini、Groq 等服务。',
          '**自带本地 LLM。** custom_openai 默认连接本机的 [Ollama](https://ollama.com) 地址，模型名由你指定。',
          '**术语表。** 术语文件和替换词典有助于统一人名。',
          '**网页与 API。** 网页界面和带 OpenAPI 文档的 HTTP API。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流与隐私',
        content: [
          '**使用离线翻译器时，上述处理在你的电脑上进行。** 模型需先从网络下载。',
          '云翻译服务会收到识别出的文字；ChatGPT 两阶段模式还让该服务校正 OCR。在线演示和浏览器脚本使用远程服务器。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未检查网络流量，仓库中也未找到在线演示的隐私政策。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**熟悉 Python 或 Docker** 的动手型用户。',
          '**需要图片翻译 API** 的开发者。',
          '**不适合想要现成安装程序的人。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**翻译质量和速度。** 我们没有处理任何页面。',
          '**模型许可证。** 未核查下载模型的许可证，商用前请自行确认。',
          '**在线网站。** cotrans.touhou.ai 的内容在浏览器中生成，我们没有使用它。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Koharu](/zh/power-local-llm/koharu-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'MIT 或 Apache-2.0',
            '主要区别': '带安装程序的漫画翻译桌面应用',
          },
          {
            '应用': '[PDFMathTranslate](/zh/power-local-llm/pdfmathtranslate-review)',
            '平台': 'Windows、Mac、Linux、Web',
            '许可证': 'AGPL-3.0',
            '主要区别': '保留版式翻译科研 PDF',
          },
          {
            '应用': '[Translate Books with LLMs](/zh/power-local-llm/translate-books-with-llms-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'AGPL-3.0',
            '主要区别': '翻译整本书和文档，而非图片',
          },
        ],
        note: '简述来自本站各自的评测，未做并列测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '支持翻译哪些语言？',
            a: 'README 称主要是日语，另有简体和繁体中文、英语等约 20 种。',
          },
          {
            q: '必须有显卡吗？',
            a: '不必，README 给出了 CPU 网页服务器示例；用 --use-gpu 启用 GPU。',
          },
          {
            q: '能用 Ollama 里自己的模型吗？',
            a: '可以，通过 custom_openai 翻译器并指定模型名。',
          },
          {
            q: '有带标签的版本吗？',
            a: '最近一版是 2022 年 4 月的 beta-0.3；README 安装的是当前代码。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你想自己运行图片翻译、又不怕技术性的安装，manga-image-translator 是灵活的选择。请设置目标语言，希望文字留在本地就选离线翻译器，网页服务器不要暴露到公网。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[GitHub 仓库](https://github.com/zyddnys/manga-image-translator)与 [README](https://github.com/zyddnys/manga-image-translator#readme)，2026 年 12 月 25 日查阅。',
          '[服务器代码](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py)与 2026 年 12 月 23 日的[提交 35bb0de](https://github.com/zyddnys/manga-image-translator/commit/35bb0de)。',
          '[项目主页](https://cotrans.touhou.ai)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Koharu 评测](/zh/power-local-llm/koharu-review) — 桌面端漫画翻译。',
          '[PDFMathTranslate 评测](/zh/power-local-llm/pdfmathtranslate-review) — 保留版式的 PDF 翻译。',
          '[Translate Books with LLMs 评测](/zh/power-local-llm/translate-books-with-llms-review) — 长文档翻译。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'مراجعة Manga Image Translator: الإعداد والقيود المهمة',
    seoTitle: 'مراجعة Manga Image Translator: الإعداد والقيود المهمة',
    intro: '[manga-image-translator](https://cotrans.touhou.ai) أداة مفتوحة المصدر تعثر على النص في القصص المصورة وغيرها من الصور وتترجمه وتكتب الترجمة داخل الصورة. تستند هذه المراجعة إلى مستودع GitHub، ومنه أجزاء من الشيفرة، كما قُرئ في 25 ديسمبر 2026؛ ولم يقم PromptQuorum بتثبيتها أو تجربتها.',
    metaDescription: 'يكشف manga-image-translator النص في المانغا والصور ويترجمه ويعيد كتابته، مع نماذج تعمل دون اتصال. الإعداد وتدفق البيانات والحدود.',
    twitterDescription: 'مراجعة manga-image-translator: أداة حرة برخصة GPL-3.0 لترجمة النص داخل الصور، مع مترجمات دون اتصال وخادم ويب وإعداد عبر Python أو Docker.',
    audience: 'للقراء والهواة الذين يريدون معرفة إن كانت تعمل على حواسيبهم، وكيف تُثبَّت، وما الذي يخرج من الجهاز.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة manga-image-translator',
    targetKeywords: [
      'مراجعة manga image translator',
      'تثبيت manga image translator',
      'مترجم مانغا دون اتصال',
      'مترجم مانغا docker',
    ],
    current_models_mentioned: [
      'Sugoi',
      'NLLB',
      'M2M100',
      'Qwen2',
    ],
    current_hardware_mentioned: [
      'NVIDIA CUDA',
      'Apple MPS',
      'CPU',
    ],
    leadAnswerBlock: '**‏manga-image-translator سلسلة أدوات مجانية تكشف النص في صفحات القصص المصورة والصور وتقرؤه وتمسحه وتعيد كتابته.** **تستطيع الترجمة دون اتصال بنماذج منزّلة، ويمكنها أيضاً إرسال النص إلى خدمات سحابية إن اخترت ذلك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل manga-image-translator دون اتصال؟',
        answer: 'نعم بحسب README: تعمل مترجمات مثل sugoi وNLLB وM2M100 وQwen2 دون اتصال. تُنزَّل النماذج تلقائياً عند أول استخدام، والخدمات السحابية خيارات منفصلة تحتاج إلى مفتاح API.',
        bullets: [
          'يحتاج إلى Python 3.12 أو أحدث، أو صورة Docker بحجم نحو 15 جيجابايت.',
          'يُفعَّل المعالج الرسومي بالخيار --use-gpu (CUDA أو Apple MPS).',
          'لغة الهدف الافتراضية الموثّقة هي الصينية المبسطة.',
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
        label: 'ما هو manga-image-translator؟',
        anchor: 'what-is-manga-image-translator',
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
        label: 'الميزات',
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
            text: '‏manga-image-translator برنامج برخصة GPL-3.0 يترجم النص داخل الصور بنماذج للكشف وOCR والترميم والترجمة.',
          },
          {
            type: 'plain-terms',
            text: 'تعطيه صفحة، فيجد الكتابة ويمحوها ويكتب مكانها الكلمات المترجمة.',
          },
        ],
        items: [
          'التطوير: توجد تعديلات بتاريخ 23 ديسمبر 2026، فلا حاجة إلى تحذير من التوقف؛ وآخر إصدار موسوم beta-0.3 يعود إلى أبريل 2022.',
          'من المترجمات غير المتصلة: sugoi وNLLB وM2M100 وmBART50 وQwen2.',
          'طرق الاستخدام: معالجة دفعية من سطر الأوامر، وصفحة ويب، وواجهة HTTP.',
          'السعر: مجاني؛ وتُحاسب الخدمات السحابية لدى مزوّديها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة قائمة على المصادر بتاريخ 25 ديسمبر 2026. لم يترجم PromptQuorum أي صفحة، لذا لا نقيّم جودة الترجمة ولا التنسيق.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**اضبط لغة الهدف:** يذكر مرجع الإعدادات أن المترجم الافتراضي sugoi وأن الهدف الافتراضي CHS (الصينية المبسطة).',
          '**خطط للتنزيل:** يصف README صورة Docker بأنها كبيرة، نحو 15 جيجابايت؛ أما التثبيت المحلي فينزّل النماذج أثناء التشغيل.',
          '**أبقِ الخادم خاصاً:** أوامر Docker في README تستمع على جميع الواجهات، ولم نجد تسجيل دخول للمستخدمين في [شيفرة الخادم](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py).',
          '**احترم الحقوق:** نشر ترجمات قصص لا تملك حقوقها قد ينتهك حقوق المؤلف. هذه الصفحة ليست استشارة قانونية.',
          '**متى يناسبك بديل:** اختر [Koharu](/ar/power-local-llm/koharu-review) إن أردت تطبيقاً مكتبياً بمثبّت بدل Python أو Docker.',
        ],
      },
      overview: {
        id: 'what-is-manga-image-translator',
        title: 'ما هو manga-image-translator؟',
        content: [
          '**يربط manga-image-translator بين كشف النص وOCR والترجمة والمحو والتنضيد.** ويذكر README أنه يدعم اليابانية أساساً، إضافة إلى الصينية والإنجليزية ولغات كثيرة.',
          'يصف المطوّرون المشروع بأنه لا يزال في مرحلة مبكرة وفيه نواقص كثيرة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**ثبّته من المستودع عبر pip، أو استخدم صورة Docker المنشورة.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[cotrans.touhou.ai](https://cotrans.touhou.ai)',
          },
          {
            'الخيار': 'الشيفرة المصدرية (مجاني)',
            'طريقة الحصول': '[مستودع GitHub](https://github.com/zyddnys/manga-image-translator)، برخصة GPL-3.0',
          },
          {
            'الخيار': 'نافذة مكتبية',
            'طريقة الحصول': 'الملف MangaStudioMain.py في المستودع مع مشغّل لنظام Windows؛ ويتطلب إعداد Python',
          },
          {
            'الخيار': 'صورة Docker',
            'طريقة الحصول': 'zyddnys/manga-image-translator:main، انظر [README](https://github.com/zyddnys/manga-image-translator#readme)',
          },
          {
            'الخيار': 'عرض تجريبي مستضاف',
            'طريقة الحصول': '[touhou.ai/imgtrans](https://touhou.ai/imgtrans/)؛ تُعالَج الصور على الخادم',
          },
          {
            'الخيار': 'سكربت للمتصفح',
            'طريقة الحصول': '[Greasy Fork](https://greasyfork.org/scripts/437569)، يشرف عليه QiroNT',
          },
        ],
        note: 'للتشغيل المحلي يعطي README الأمر: python -m manga_translator local -v -i متبوعاً بمجلد الصور.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**نقطة البداية هي Python 3.12 أو أحدث.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'البرمجيات',
            'ما تقوله المصادر': 'Python 3.12 أو أحدث، أو Docker',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'أدوات Microsoft C++ Build Tools قبل التثبيت عبر pip',
          },
          {
            'البند': 'الرسوميات',
            'ما تقوله المصادر': 'اختيارية؛ NVIDIA CUDA أو Apple MPS، مع ملفات لمنصتي ROCm وXPU في المستودع',
          },
          {
            'البند': 'القرص',
            'ما تقوله المصادر': 'نحو 15 جيجابايت لصورة Docker',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'لا حد أدنى مذكور في الأجزاء التي قرأناها',
          },
        ],
        note: 'يجب أن يتوافق PyTorch مع إصدار CUDA لديك؛ ويحيل README إلى صفحة تثبيت PyTorch.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        items: [
          '**سلسلة كاملة للصور.** كشف وOCR وترجمة وترميم وتنضيد، مع تكبير وتلوين اختياريين.',
          '**مترجمات كثيرة.** نماذج دون اتصال أو خدمات مثل DeepL وChatGPT وDeepSeek وGemini وGroq.',
          '**نموذجك المحلي.** يتجه المترجم custom_openai افتراضياً إلى عنوان [Ollama](https://ollama.com) على جهازك، وتحدد أنت اسم النموذج.',
          '**مسارد.** ملفات المسرد وقواميس الاستبدال تساعد على توحيد الأسماء.',
          '**ويب وواجهة برمجية.** صفحة ويب وواجهة HTTP موثّقة بصيغة OpenAPI.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**مع مترجم دون اتصال تجري المعالجة الموصوفة على حاسوبك.** وتُنزَّل النماذج قبل ذلك.',
          'تتلقى الخدمات السحابية النص المتعرَّف عليه، ويعتمد وضع ChatGPT ذو المرحلتين عليها أيضاً في تصحيح OCR. ويعمل العرض التجريبي وسكربت المتصفح مع خادم بعيد.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يفحص PromptQuorum حركة الشبكة ولم يجد في المستودع سياسة خصوصية للعرض التجريبي.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الهواة** المرتاحون مع Python أو Docker.',
          '**المطوّرون** الذين يريدون واجهة برمجية لترجمة الصور.',
          '**لا يناسب من يريد مثبّتاً جاهزاً.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الترجمة وسرعتها.** لم نعالج أي صفحة.',
          '**رخص النماذج.** لم نتحقق منها؛ افعل ذلك قبل الاستخدام التجاري.',
          '**الموقع المستضاف.** يبني cotrans.touhou.ai محتواه داخل المتصفح ولم نستخدمه.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الرخصة',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Koharu](/ar/power-local-llm/koharu-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الرخصة': 'MIT أو Apache-2.0',
            'الفرق الأساسي': 'تطبيق مكتبي لترجمة المانغا بمثبّت',
          },
          {
            'التطبيق': '[PDFMathTranslate](/ar/power-local-llm/pdfmathtranslate-review)',
            'المنصات': 'Windows وMac وLinux وWeb',
            'الرخصة': 'AGPL-3.0',
            'الفرق الأساسي': 'يترجم ملفات PDF العلمية مع حفظ التنسيق',
          },
          {
            'التطبيق': '[Translate Books with LLMs](/ar/power-local-llm/translate-books-with-llms-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الرخصة': 'AGPL-3.0',
            'الفرق الأساسي': 'يترجم الكتب والمستندات لا الصور',
          },
        ],
        note: 'أوصاف موجزة من مراجعاتنا؛ ولم تُختبر هذه البرامج جنباً إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما اللغات التي يترجمها؟',
            a: 'بحسب README: اليابانية أساساً، والصينية المبسطة والتقليدية والإنجليزية ونحو 20 لغة أخرى.',
          },
          {
            q: 'هل أحتاج إلى بطاقة رسوميات؟',
            a: 'لا، يعرض README خادم ويب يعمل على المعالج المركزي؛ ويُستخدم الرسومي بالخيار --use-gpu.',
          },
          {
            q: 'هل أستطيع استخدام نموذجي على Ollama؟',
            a: 'نعم، عبر المترجم custom_openai واسم النموذج.',
          },
          {
            q: 'هل توجد إصدارة موسومة؟',
            a: 'آخرها beta-0.3 من أبريل 2022؛ ويثبّت README الشيفرة الحالية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: '‏manga-image-translator خيار مرن إن أردت تشغيل ترجمة الصور بنفسك ولا تمانع إعداداً تقنياً. اضبط لغة الهدف، واختر مترجماً دون اتصال إن أردت بقاء النص محلياً، ولا تعرّض خادم الويب للشبكات العامة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع GitHub](https://github.com/zyddnys/manga-image-translator) وملف [README](https://github.com/zyddnys/manga-image-translator#readme)، قُرئا في 25 ديسمبر 2026.',
          '[شيفرة الخادم](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py) و[التعديل 35bb0de](https://github.com/zyddnys/manga-image-translator/commit/35bb0de) بتاريخ 23 ديسمبر 2026.',
          '[صفحة المشروع](https://cotrans.touhou.ai).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Koharu](/ar/power-local-llm/koharu-review) — مترجم مانغا مكتبي.',
          '[مراجعة PDFMathTranslate](/ar/power-local-llm/pdfmathtranslate-review) — ترجمة PDF مع حفظ التنسيق.',
          '[مراجعة Translate Books with LLMs](/ar/power-local-llm/translate-books-with-llms-review) — ترجمة المستندات الطويلة.',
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
    title: 'manga-image-translator 리뷰: 설치와 주의점',
    seoTitle: 'manga-image-translator 리뷰: 설치와 주의점',
    intro: '[manga-image-translator](https://cotrans.touhou.ai)는 만화 같은 이미지에서 글자를 찾아 번역하고 번역문을 그림에 다시 써 넣는 오픈 소스 도구입니다. 이 리뷰는 2026년 12월 25일에 확인한 GitHub 저장소(소스 코드 일부 포함)를 바탕으로 하며, PromptQuorum은 설치하거나 사용해 보지 않았습니다.',
    metaDescription: 'manga-image-translator는 만화와 이미지의 글자를 찾아 번역해 다시 넣으며 오프라인 모델을 지원합니다. 설치 방법, 데이터 흐름, 한계를 정리했습니다.',
    twitterDescription: 'manga-image-translator 리뷰: 이미지 속 글자를 번역하는 무료 GPL-3.0 도구. 오프라인 번역기와 웹 서버를 지원하며 Python 또는 Docker로 설치합니다.',
    audience: '내 컴퓨터에서 실행되는지, 어떻게 설치하는지, 무엇이 컴퓨터 밖으로 나가는지 알고 싶은 독자와 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'manga-image-translator 리뷰',
    targetKeywords: [
      'manga image translator 리뷰',
      'manga image translator 설치',
      '오프라인 만화 번역기',
      '만화 번역 docker',
    ],
    current_models_mentioned: [
      'Sugoi',
      'NLLB',
      'M2M100',
      'Qwen2',
    ],
    current_hardware_mentioned: [
      'NVIDIA CUDA',
      'Apple MPS',
      'CPU',
    ],
    leadAnswerBlock: '**manga-image-translator는 만화 페이지와 이미지의 글자를 감지하고 읽고 지운 뒤 다시 써 넣는 무료 도구입니다.** **내려받은 모델로 오프라인 번역이 가능하며, 원하면 클라우드 서비스로 글자를 보낼 수도 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'manga-image-translator는 오프라인으로 쓸 수 있나요?',
        answer: 'README에 따르면 가능합니다. sugoi, NLLB, M2M100, Qwen2 같은 번역기는 오프라인으로 동작합니다. 모델은 처음 사용할 때 자동으로 내려받으며, 클라우드 번역은 API 키가 필요한 별도 선택지입니다.',
        bullets: [
          'Python 3.12 이상 또는 약 15GB의 Docker 이미지가 필요합니다.',
          'GPU는 --use-gpu로 켭니다(CUDA 또는 Apple MPS).',
          '문서상 기본 번역 대상 언어는 중국어 간체입니다.',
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
        label: '설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'manga-image-translator란?',
        anchor: 'what-is-manga-image-translator',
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
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 것',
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
            text: 'manga-image-translator는 감지, OCR, 인페인팅, 번역 모델로 이미지 속 글자를 번역하는 GPL-3.0 소프트웨어입니다.',
          },
          {
            type: 'plain-terms',
            text: '페이지를 주면 글자를 찾아 지우고 그 자리에 번역한 말을 써 넣습니다.',
          },
        ],
        items: [
          '개발 상황: 2026년 12월 23일에도 커밋이 있어 방치 경고는 필요 없습니다. 태그가 붙은 최신 버전 beta-0.3은 2022년 4월 것입니다.',
          '오프라인 번역기에는 sugoi, NLLB, M2M100, mBART50, Qwen2 등이 있습니다.',
          '사용 방식: 명령줄 일괄 처리, 웹 화면, HTTP API.',
          '가격: 무료. 클라우드 번역은 제공업체가 요금을 부과합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 자료를 바탕으로 한 리뷰입니다. 페이지를 번역하지 않았으므로 번역과 식자 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전에',
        items: [
          '**대상 언어를 설정하세요:** 설정 문서의 기본 번역기는 sugoi, 기본 대상 언어는 CHS(중국어 간체)입니다.',
          '**다운로드 용량:** README는 Docker 이미지가 약 15GB로 꽤 크다고 안내합니다. 로컬 설치는 실행 중에 모델을 받습니다.',
          '**서버는 비공개로:** README의 Docker 명령은 모든 인터페이스에서 접속을 받으며, [서버 코드](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py)에서 사용자 로그인을 찾지 못했습니다.',
          '**저작권 주의:** 권리가 없는 만화의 번역본을 배포하면 저작권 침해가 될 수 있습니다. 이 페이지는 법률 자문이 아닙니다.',
          '**대안이 맞는 경우:** Python이나 Docker 대신 설치 프로그램이 있는 데스크톱 앱을 원하면 [Koharu](/ko/power-local-llm/koharu-review).',
        ],
      },
      overview: {
        id: 'what-is-manga-image-translator',
        title: 'manga-image-translator란?',
        content: [
          '**manga-image-translator는 글자 감지, OCR, 번역, 글자 제거, 식자를 이어 붙인 도구입니다.** README는 주로 일본어를 지원하며 중국어, 영어 등 여러 언어도 지원한다고 설명합니다.',
          '개발자는 아직 초기 단계이며 부족한 점이 많다고 밝힙니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**저장소에서 pip로 설치하거나 공개된 Docker 이미지를 사용합니다.**',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': '웹사이트',
            '받는 곳': '[cotrans.touhou.ai](https://cotrans.touhou.ai)',
          },
          {
            '방법': '소스 코드(무료)',
            '받는 곳': '[GitHub 저장소](https://github.com/zyddnys/manga-image-translator), GPL-3.0',
          },
          {
            '방법': '데스크톱 창',
            '받는 곳': '저장소의 MangaStudioMain.py와 Windows 실행 배치 파일. Python 설치가 필요',
          },
          {
            '방법': 'Docker 이미지',
            '받는 곳': 'zyddnys/manga-image-translator:main, [README](https://github.com/zyddnys/manga-image-translator#readme) 참고',
          },
          {
            '방법': '호스팅 데모',
            '받는 곳': '[touhou.ai/imgtrans](https://touhou.ai/imgtrans/). 이미지는 서버에서 처리됩니다',
          },
          {
            '방법': '브라우저 스크립트',
            '받는 곳': '[Greasy Fork](https://greasyfork.org/scripts/437569), QiroNT 관리',
          },
        ],
        note: '로컬 실행 명령은 README에 따르면 python -m manga_translator local -v -i 뒤에 이미지 폴더를 붙입니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: [
          '**출발점은 Python 3.12 이상입니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '소프트웨어',
            '출처의 설명': 'Python 3.12 이상 또는 Docker',
          },
          {
            '항목': 'Windows',
            '출처의 설명': 'pip 설치 전에 Microsoft C++ Build Tools 필요',
          },
          {
            '항목': '그래픽',
            '출처의 설명': '선택 사항. NVIDIA CUDA 또는 Apple MPS, 저장소에 ROCm·XPU용 파일 있음',
          },
          {
            '항목': '디스크',
            '출처의 설명': 'Docker 이미지 약 15GB',
          },
          {
            '항목': '메모리',
            '출처의 설명': '확인한 부분에 최소값 없음',
          },
        ],
        note: 'PyTorch는 CUDA 버전에 맞아야 하며 README는 PyTorch 설치 페이지를 안내합니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        items: [
          '**전체 이미지 처리.** 감지, OCR, 번역, 인페인팅, 식자. 업스케일과 채색은 선택 기능입니다.',
          '**다양한 번역기.** 오프라인 모델 또는 DeepL, ChatGPT, DeepSeek, Gemini, Groq 같은 서비스.',
          '**내 로컬 LLM.** custom_openai 번역기는 기본적으로 내 컴퓨터의 [Ollama](https://ollama.com) 주소를 사용하며 모델 이름은 직접 지정합니다.',
          '**용어집.** 용어 파일과 치환 사전으로 이름을 통일합니다.',
          '**웹과 API.** 웹 화면과 OpenAPI 문서가 있는 HTTP API.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**오프라인 번역기를 쓰면 설명된 처리는 내 컴퓨터에서 이뤄집니다.** 그전에 모델을 내려받습니다.',
          '클라우드 번역 서비스는 인식한 글자를 받으며, ChatGPT 2단계 모드는 OCR 교정도 그 서비스에 맡깁니다. 호스팅 데모와 브라우저 스크립트는 원격 서버를 사용합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '네트워크 트래픽은 조사하지 않았고, 저장소에서 데모의 개인정보 처리방침은 찾지 못했습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**Python이나 Docker에 익숙한** 사용자.',
          '**이미지 번역 API가 필요한** 개발자.',
          '**완성된 설치 프로그램을 원하는 사람에게는 맞지 않습니다.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**번역 품질과 속도.** 페이지를 처리하지 않았습니다.',
          '**모델 라이선스.** 확인하지 않았으니 상업적 이용 전에 확인하세요.',
          '**호스팅 사이트.** cotrans.touhou.ai는 내용을 브라우저에서 만들어 내며 우리는 사용하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Koharu](/ko/power-local-llm/koharu-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT 또는 Apache-2.0',
            '주요 차이': '설치 프로그램이 있는 만화 번역 데스크톱 앱',
          },
          {
            '앱': '[PDFMathTranslate](/ko/power-local-llm/pdfmathtranslate-review)',
            '플랫폼': 'Windows, Mac, Linux, Web',
            '라이선스': 'AGPL-3.0',
            '주요 차이': '레이아웃을 유지하며 학술 PDF 번역',
          },
          {
            '앱': '[Translate Books with LLMs](/ko/power-local-llm/translate-books-with-llms-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'AGPL-3.0',
            '주요 차이': '이미지가 아닌 책과 문서 전체를 번역',
          },
        ],
        note: '자체 리뷰를 바탕으로 한 짧은 설명이며 나란히 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '어떤 언어를 번역하나요?',
            a: 'README에 따르면 주로 일본어이며 중국어 간체·번체, 영어 등 약 20개 언어를 더 지원합니다.',
          },
          {
            q: '그래픽 카드가 필요한가요?',
            a: '아닙니다. README에 CPU 웹 서버 예시가 있으며 GPU는 --use-gpu로 사용합니다.',
          },
          {
            q: 'Ollama의 내 모델을 쓸 수 있나요?',
            a: '네, custom_openai 번역기와 모델 이름을 지정합니다.',
          },
          {
            q: '태그가 붙은 릴리스가 있나요?',
            a: '마지막은 2022년 4월의 beta-0.3이며 README는 현재 코드를 설치합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'manga-image-translator는 이미지 번역을 직접 운영하고 싶고 기술적인 설치를 꺼리지 않는 사람에게 유연한 선택지입니다. 대상 언어를 설정하고, 글자를 로컬에 두려면 오프라인 번역기를 고르며, 웹 서버는 공개망에 노출하지 마세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub 저장소](https://github.com/zyddnys/manga-image-translator)와 [README](https://github.com/zyddnys/manga-image-translator#readme), 2026년 12월 25일 확인.',
          '[서버 코드](https://github.com/zyddnys/manga-image-translator/blob/main/server/main.py)와 2026년 12월 23일의 [커밋 35bb0de](https://github.com/zyddnys/manga-image-translator/commit/35bb0de).',
          '[프로젝트 홈페이지](https://cotrans.touhou.ai).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Koharu 리뷰](/ko/power-local-llm/koharu-review) — 데스크톱 만화 번역기.',
          '[PDFMathTranslate 리뷰](/ko/power-local-llm/pdfmathtranslate-review) — 레이아웃을 유지하는 PDF 번역.',
          '[Translate Books with LLMs 리뷰](/ko/power-local-llm/translate-books-with-llms-review) — 긴 문서 번역.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
