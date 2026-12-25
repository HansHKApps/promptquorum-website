// Ratica Review: Offline PDF Book Translator With No Scan Support Yet
// Slug: ratica-review
// Companion to: pdfmathtranslate-review, translate-books-with-llms-review, argos-translate-review
// Sources (all read 2026-12-25, no hands-on testing): ratica.kaancavdar.com (robots.txt allows all), the kaanncavdar/ratica GitHub repository (README, LICENSE,
// docs/ARCHITECTURE.md) and its v0.1.4 release page (1 October 2026; newest substantive commit on main 7 October 2026).
// No privacy-policy page, imprint or company is published, so no HQ flag. The app is free; the project lists no prices, so non-EN blocks carry no currency figures.
// geo-translation applied to the 8 non-EN blocks. No pictures (owner rule 2026-12-25): no heroImage in any block.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://ratica.kaancavdar.com/",
    nugget: {
      angle: "scanned PDFs are not translated yet",
      fact: "The README lists scanned PDFs (pages that are images) as not translated yet, with OCR only planned for a later version, and says the first start downloads about 5 to 6 GB.",
      sourceUrl: "https://github.com/kaanncavdar/ratica#known-limitations",
      readDate: "2026-12-25",
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Ratica Review: Offline PDF Book Translator With No Scan Support Yet",
    seoTitle: "Ratica Review: No Scanned PDFs, 5-6 GB First Download",
    intro: "Ratica is a free, AGPL-3.0 desktop app for Windows, macOS and Linux that translates PDF books with a local AI model and writes the translation back into the original pages. This review reflects the official site, the project's README and architecture notes and the v0.1.4 release, checked on 25 December 2026; PromptQuorum has not installed or tested Ratica.",
    metaDescription: "Ratica translates PDF books offline with a local Gemma model, but not scanned PDFs, and it downloads 5 to 6 GB on first start. Needs, limits, alternatives.",
    twitterDescription: "Ratica review: a free app that translates PDF books offline and keeps the layout, but not scanned pages. What it needs, what it downloads and what is unverified.",
    audience: "Readers with a PDF book to translate who want to know what Ratica needs, what it cannot translate, what it downloads and which of its speed, quality and privacy claims the sources leave unconfirmed.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Ratica review",
    targetKeywords: [
      "ratica review",
      "ratica pdf translator",
      "offline pdf book translator",
      "translate pdf keep layout",
      "local ai pdf translation",
      "ratica gemma llama.cpp",
      "translate scanned pdf offline",
    ],
    current_models_mentioned: ["Gemma"],
    current_hardware_mentioned: ["NVIDIA GPU", "Apple Silicon", "AMD GPU", "Intel GPU"],
    leadAnswerBlock: "**Ratica (version 0.1.4, beta) is a free app that translates text-based PDF books on your own computer and keeps the page layout.** **Per its README it does not translate scanned PDFs yet, so a book made of page images needs another tool.**",
    quickAnswerTop: {
      en: {
        question: "What does Ratica need, and what can it not translate?",
        answer: "It needs about 6 GB of free disk space and, for a sensible speed, an NVIDIA graphics card with 6 GB or more or an Apple Silicon Mac. The README says it works on text-based PDFs only: pages that are scanned images are not translated yet.",
        bullets: [
          "The first start downloads the translation engine and AI model, about 5 to 6 GB, once.",
          "Free to use under AGPL-3.0, with no account, subscription or API key.",
          "The project gives about 30 to 45 minutes for a 200-page book on an entry-level 6 GB gaming graphics card, and many hours without a graphics card.",
          "It translates in any direction between 23 languages, per the project.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer",
      },
      {
        label: "Before You Install Ratica",
        anchor: "before-you-install",
      },
      {
        label: "What Is Ratica?",
        anchor: "what-is-ratica",
      },
      {
        label: "Get It",
        anchor: "get-it",
      },
      {
        label: "Requirements",
        anchor: "requirements",
      },
      {
        label: "Features Confirmed by the Sources",
        anchor: "key-features",
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy",
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use",
      },
      {
        label: "What We Could Not Verify",
        anchor: "who-should-not-use",
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Related Reading",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ratica is a free desktop app that translates PDF books with a local AI model and keeps the layout of the original pages.",
          },
          {
            type: "plain-terms",
            text: "You open a PDF, pick the target language, and the app writes a translated PDF and an EPUB next to the original without sending the book to a cloud service, according to its maker.",
          },
        ],
        items: [
          "Maintenance: the newest release, version 0.1.4, is from 1 October 2026 and the newest code change on the main branch is from 7 October 2026, so no stale-project warning applies.",
          "Model: Gemma-4-E4B-it (Apache 2.0 per the README), run through llama.cpp.",
          "Output: a translated PDF in the original layout, plus an EPUB.",
          "Status: the README calls Ratica a beta.",
          "Maker: Kaan Çavdar; the site and the repository name no company, address or country.",
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the Ratica site, its README, architecture notes and release page, checked on 25 December 2026. PromptQuorum has not installed, run or benchmarked Ratica, so translation quality and speed are not assessed.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Ratica",
        content: "**Ratica translates only PDFs that contain real text, and it needs a large first download, so check both before you start a book.**",
        items: [
          "What the headline does not say: per the [README](https://github.com/kaanncavdar/ratica#known-limitations), scanned PDFs (pages that are images) are not translated yet, text inside images stays in the original language, and OCR is only planned.",
          "Known limits: the first start downloads the engine and model, about 5 to 6 GB, and the README says translation without a graphics card works but takes many hours.",
          "Be careful: the Windows installer is not code-signed, so Windows may show \"Windows protected your PC\"; the macOS app is signed and notarized by Apple, and the README calls Ratica a beta.",
          "Alternatives: [PDFMathTranslate](/power-local-llm/pdfmathtranslate-review) for scientific PDFs, [Translate Books with LLMs](/power-local-llm/translate-books-with-llms-review) for EPUB and text books, or [Argos Translate](/power-local-llm/argos-translate-review) for offline text translation.",
          "What this page adds: the limits, hardware and download size in one place, each with its source.",
        ],
        note: "Read on 25 December 2026; PromptQuorum has not installed or tested Ratica.",
      },
      overview: {
        id: "what-is-ratica",
        title: "What Is Ratica?",
        content: [
          "**Ratica is a desktop app that reads a PDF book, translates it paragraph by paragraph with a local AI model and writes the translation back into the original pages.** Per the README, headings, lists, tables of contents, figures, colours and formulas stay where they were, and it also writes an EPUB for e-readers. It is published by Kaan Çavdar at [ratica.kaancavdar.com](https://ratica.kaancavdar.com/), with the code at [kaanncavdar/ratica](https://github.com/kaanncavdar/ratica).",
          "The model is [Gemma-4-E4B-it](https://huggingface.co/google/gemma-4-E4B-it), which the README lists under the Apache 2.0 licence, run through [llama.cpp](https://github.com/ggml-org/llama.cpp). The project says it chose the model after comparing several open models and publishes its comparison scripts in a bench folder; PromptQuorum has not run them.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Ratica is a free download from the GitHub releases page, with one file per operating system.**",
        ],
        columns: ["Option", "How to get it"],
        rows: [
          {
            Option: "Windows 10/11",
            "How to get it": "[Ratica-0.1.4-Windows-Setup.exe](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Windows-Setup.exe), installer not code-signed",
          },
          {
            Option: "Mac, Apple Silicon",
            "How to get it": "[Ratica-0.1.4-macOS-AppleSilicon.dmg](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-macOS-AppleSilicon.dmg), signed and notarized",
          },
          {
            Option: "Linux, x64",
            "How to get it": "[Ratica-0.1.4-Linux-x64.tar.gz](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Linux-x64.tar.gz), unpack it and run Ratica/Ratica",
          },
          {
            Option: "Price",
            "How to get it": "Free; no account, subscription or API key",
          },
          {
            Option: "Website",
            "How to get it": "[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)",
          },
          {
            Option: "Privacy policy",
            "How to get it": "No privacy-policy page found; the README has a short privacy section",
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/kaanncavdar/ratica](https://github.com/kaanncavdar/ratica) (AGPL-3.0)",
          },
        ],
        note: "Version reviewed: 0.1.4, released on 1 October 2026 per the GitHub release page. Changes to the main branch up to 7 October 2026 are not in that release. The installers contain the app only; the translation engine and the model are downloaded on first start.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Ratica needs about 6 GB of free disk space and, for a usable speed, an NVIDIA graphics card with 6 GB or more or an Apple Silicon Mac.**",
        ],
        columns: ["Item", "What the sources say"],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "Windows 10/11, macOS 12 or newer on Apple Silicon (M1 or newer), Linux x64",
          },
          {
            Item: "NVIDIA graphics card",
            "What the sources say": "6 GB or more recommended (CUDA)",
          },
          {
            Item: "Apple Silicon Mac",
            "What the sources say": "Supported (Metal)",
          },
          {
            Item: "AMD or Intel graphics card",
            "What the sources say": "Should work (Vulkan), not yet tested",
          },
          {
            Item: "No graphics card",
            "What the sources say": "Works, but slow: many hours per book",
          },
          {
            Item: "Disk space",
            "What the sources say": "About 6 GB free for the engine and the model",
          },
          {
            Item: "Speed",
            "What the sources say": "About 30 to 45 minutes for a 200-page book on an entry-level 6 GB gaming graphics card",
          },
          {
            Item: "Internet",
            "What the sources say": "Needed once, for the first-start download",
          },
        ],
        note: "The speed figure is the project's own and was not tested by PromptQuorum. The sources give no RAM requirement.",
      },
      features: {
        id: "key-features",
        title: "Features Confirmed by the Sources",
        content: [
          "**Every item below comes from the Ratica site or the README; none has been tested.**",
        ],
        items: [
          "**Layout kept.** Each paragraph is translated in its own box on the original page, with images, tables, charts, colours and page numbers in place; longer translations use free space next to them before the text gets smaller.",
          "**23 languages.** Translation in any direction between 23 languages, with the language of the book recognised automatically.",
          "**Code, formulas and URLs untouched.** They are left exactly as they are, so a sentence inside a formula stays in the original language.",
          "**Pause and resume.** Progress is saved, translation resumes after sleep or closing the app, and a time estimate is shown before it starts.",
          "**EPUB output.** A reflowable EPUB for phones and e-readers is written next to the translated PDF.",
          "**Command line.** `ratica translate book.pdf --to de` translates from a terminal; an option keeps chosen names unchanged and a reflow mode typesets a new PDF instead of keeping the layout.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The README says everything runs on your computer and that Ratica goes online only to download the engine and the model on first launch; it says Ratica never uploads your files or text.** The architecture notes add that the model download is pinned by SHA-256 and can resume, and that NVIDIA machines also download a CUDA runtime of about 370 MB.",
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements, not audit results. PromptQuorum has not inspected the app's network traffic, and no privacy-policy page, imprint or company name was found.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Readers with a text-based PDF book** (textbook, manual, novel) who want it in another language with the layout intact.",
          "**Owners of an NVIDIA card with 6 GB or more or an Apple Silicon Mac** who want to translate without uploading the book.",
          "**People who accept a beta** and are willing to report problems on GitHub.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "What We Could Not Verify",
        items: [
          "**Translation quality.** The project compared models itself; PromptQuorum translated no pages, so quality for any language pair is unchecked.",
          "**Speed.** The 30 to 45 minute figure is the project's and covers one kind of graphics card.",
          "**AMD, Intel and CPU-only use.** The README itself calls AMD and Intel support untested.",
          "**Network and privacy statements.** Not checked against the source code or network traffic.",
          "**Maker details.** No company, address or privacy-policy page was found.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: ["App", "Platforms", "Price / license", "Key difference"],
        rows: [
          {
            App: "[PDFMathTranslate](/power-local-llm/pdfmathtranslate-review)",
            Platforms: "Windows, Mac, Linux, self-hosted, web",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Keeps formulas and layout of scientific PDFs; the default translation service is a cloud one, local models via Ollama are possible",
          },
          {
            App: "[Translate Books with LLMs](/power-local-llm/translate-books-with-llms-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Translates EPUB, TXT and SRT books with a local Ollama model or cloud models and resumes where it left off",
          },
          {
            App: "[Argos Translate](/power-local-llm/argos-translate-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline translation library for Python and the command line with downloadable language packages",
          },
        ],
        note: "Compare current price, license and platforms on each app's own page before choosing; none of these was tested against Ratica.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "How do I free the disk space Ratica uses?",
            a: "The window shows what the downloaded engine and model take and has a delete button; the Windows uninstaller asks whether to remove them too, and macOS and Linux users can delete the data folder named in the README. Translated books stay next to your PDFs.",
          },
          {
            q: "Can I run it from a terminal or from source?",
            a: "Yes. The README documents `ratica translate`, `ratica setup` and `ratica info`, and a source download starts with start.bat, start.command or ./start.sh, which installs uv first.",
          },
          {
            q: "What happens when a translation does not fit the page?",
            a: "Per the README, text that cannot fit its place at a readable size keeps the original, and a paragraph with mixed styles takes the paragraph's main style.",
          },
          {
            q: "Who makes Ratica and where do I report problems?",
            a: "The site credits Kaan Çavdar. Bugs and hardware reports go to the [GitHub issue tracker](https://github.com/kaanncavdar/ratica/issues); the README asks especially for reports from AMD, Intel and Apple graphics hardware.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Ratica is a young, free app that packages a local Gemma model and a layout-keeping PDF pipeline into installers for Windows, macOS and Linux, and its README lists its own limits plainly. Against that, it is a beta, it does not translate scanned PDFs, the first start downloads about 5 to 6 GB, translation without a graphics card takes many hours, and PromptQuorum tested none of its speed, quality or privacy claims. It suits readers with a text-based PDF book and an NVIDIA card with 6 GB or more or an Apple Silicon Mac; anyone with scanned books or an older computer should look at the alternatives above first.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Ratica website](https://ratica.kaancavdar.com/) — product description, requirements, limitations and languages, checked 25 December 2026.",
          "[Ratica README](https://github.com/kaanncavdar/ratica) — install, requirements, privacy, known limitations and licence, checked 25 December 2026.",
          "[Architecture notes](https://github.com/kaanncavdar/ratica/blob/main/docs/ARCHITECTURE.md) — first-start downloads, checked 25 December 2026.",
          "[Release v0.1.4](https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4) — assets and install notes, published 1 October 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[PDFMathTranslate Review](/power-local-llm/pdfmathtranslate-review) — scientific PDFs with formulas and layout.",
          "[Translate Books with LLMs Review](/power-local-llm/translate-books-with-llms-review) — EPUB, text and subtitle books with local or cloud models.",
          "[Argos Translate Review](/power-local-llm/argos-translate-review) — an offline translation library for Python and the command line.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Ratica Review: Offline PDF Book Translator With No Scan Support Yet",
      description: "Ratica review: a free offline app that translates PDF books with a local Gemma model. Requirements, limits such as no scanned PDFs, privacy statements and what the sources leave unconfirmed.",
      url: "https://www.promptquorum.com/power-local-llm/ratica-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Readers evaluating an offline PDF book translator",
      },
      about: [
        {
          "@type": "Thing",
          name: "Ratica",
        },
        {
          "@type": "Thing",
          name: "Local AI translation",
        },
        {
          "@type": "Thing",
          name: "PDF translation",
        },
        {
          "@type": "Thing",
          name: "Gemma",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ratica-review",
      },
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Ratica Review",
          item: "https://www.promptquorum.com/power-local-llm/ratica-review",
        },
      ],
    },
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Ratica-Rezension: Offline-Übersetzer für PDF-Bücher, noch ohne Scan-Unterstützung",
    seoTitle: "Ratica-Rezension: Keine Scan-PDFs, 5–6 GB Download",
    intro: "Ratica ist eine kostenlose Desktop-App (AGPL-3.0) für Windows, macOS und Linux, die PDF-Bücher mit einem lokalen KI-Modell übersetzt und die Übersetzung in die Originalseiten zurückschreibt. Diese Rezension stützt sich auf die offizielle Website, die README und die Architekturhinweise des Projekts sowie das Release v0.1.4, geprüft am 25. Dezember 2026; PromptQuorum hat Ratica weder installiert noch getestet.",
    metaDescription: "Ratica übersetzt PDF-Bücher offline mit einem lokalen Gemma-Modell, aber keine Scan-PDFs; der erste Start lädt 5 bis 6 GB. Anforderungen und Grenzen.",
    twitterDescription: "Ratica-Rezension: kostenlose App, die PDF-Bücher offline übersetzt und das Layout behält, aber keine gescannten Seiten. Was sie braucht, lädt und ungeprüft bleibt.",
    audience: "Leser mit einem zu übersetzenden PDF-Buch, die wissen möchten, was Ratica braucht, was es nicht übersetzen kann, was es herunterlädt und welche Angaben zu Tempo, Qualität und Datenschutz die Quellen offenlassen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Ratica Rezension",
    targetKeywords: [
      "ratica rezension",
      "ratica pdf übersetzer",
      "offline pdf buch übersetzer",
      "pdf übersetzen layout behalten",
      "lokale ki pdf übersetzung",
      "ratica gemma llama.cpp",
      "gescanntes pdf offline übersetzen",
    ],
    current_models_mentioned: ["Gemma"],
    current_hardware_mentioned: ["NVIDIA GPU", "Apple Silicon", "AMD GPU", "Intel GPU"],
    leadAnswerBlock: "**Ratica (Version 0.1.4, Beta) ist eine kostenlose App, die textbasierte PDF-Bücher auf Ihrem eigenen Computer übersetzt und das Seitenlayout beibehält.** **Laut README übersetzt sie gescannte PDFs noch nicht; ein Buch aus Seitenbildern braucht daher ein anderes Werkzeug.**",
    quickAnswerTop: {
      de: {
        question: "Was braucht Ratica, und was kann es nicht übersetzen?",
        answer: "Es braucht rund 6 GB freien Speicherplatz und für ein sinnvolles Tempo eine NVIDIA-Grafikkarte mit mindestens 6 GB oder einen Mac mit Apple Silicon. Laut README funktioniert es nur mit textbasierten PDFs: Seiten, die als Scan-Bild vorliegen, werden noch nicht übersetzt.",
        bullets: [
          "Der erste Start lädt einmalig die Übersetzungs-Engine und das KI-Modell herunter, zusammen etwa 5 bis 6 GB.",
          "Kostenlos unter AGPL-3.0, ohne Konto, Abonnement oder API-Schlüssel.",
          "Das Projekt nennt etwa 30 bis 45 Minuten für ein 200-seitiges Buch auf einer einfachen Gaming-Grafikkarte mit 6 GB und viele Stunden ohne Grafikkarte.",
          "Laut Projekt übersetzt es in jede Richtung zwischen 23 Sprachen.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer",
      },
      {
        label: "Bevor Sie Ratica installieren",
        anchor: "before-you-install",
      },
      {
        label: "Was ist Ratica?",
        anchor: "what-is-ratica",
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it",
      },
      {
        label: "Anforderungen",
        anchor: "requirements",
      },
      {
        label: "Von den Quellen bestätigte Funktionen",
        anchor: "key-features",
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy",
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use",
      },
      {
        label: "Was wir nicht überprüfen konnten",
        anchor: "who-should-not-use",
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives",
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq",
      },
      {
        label: "Fazit",
        anchor: "verdict",
      },
      {
        label: "Quellen",
        anchor: "sources",
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ratica ist eine kostenlose Desktop-App, die PDF-Bücher mit einem lokalen KI-Modell übersetzt und das Layout der Originalseiten beibehält.",
          },
          {
            type: "plain-terms",
            text: "Sie öffnen ein PDF, wählen die Zielsprache, und die App schreibt laut Hersteller ein übersetztes PDF und ein EPUB neben das Original, ohne das Buch an einen Cloud-Dienst zu senden.",
          },
        ],
        items: [
          "Pflege: Das neueste Release, Version 0.1.4, stammt vom 1. Oktober 2026, die neueste Code-Änderung im Hauptzweig vom 7. Oktober 2026; eine Warnung vor einem verwaisten Projekt entfällt.",
          "Modell: Gemma-4-E4B-it (laut README Apache 2.0), ausgeführt über llama.cpp.",
          "Ausgabe: ein übersetztes PDF im Originallayout sowie ein EPUB.",
          "Status: Die README nennt Ratica eine Beta.",
          "Hersteller: Kaan Çavdar; Website und Repository nennen weder Firma noch Adresse oder Land.",
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension stützt sich auf die Ratica-Website, die README, die Architekturhinweise und die Release-Seite, geprüft am 25. Dezember 2026. PromptQuorum hat Ratica weder installiert noch ausgeführt oder gemessen; Übersetzungsqualität und Tempo werden daher nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Ratica installieren",
        content: "**Ratica übersetzt nur PDFs mit echtem Text und braucht einen großen ersten Download; prüfen Sie beides, bevor Sie ein Buch beginnen.**",
        items: [
          "Was die Überschrift nicht sagt: Laut [README](https://github.com/kaanncavdar/ratica#known-limitations) werden gescannte PDFs (Seiten als Bild) noch nicht übersetzt, Text in Bildern bleibt in der Originalsprache, und OCR ist nur geplant.",
          "Bekannte Grenzen: Der erste Start lädt Engine und Modell herunter, etwa 5 bis 6 GB, und laut README funktioniert die Übersetzung ohne Grafikkarte, dauert aber viele Stunden.",
          "Vorsicht: Der Windows-Installer ist nicht code-signiert, daher kann Windows eine SmartScreen-Warnung anzeigen (in der README: „Windows protected your PC“); die macOS-App ist von Apple signiert und notarisiert, und die README nennt Ratica eine Beta.",
          "Alternativen: [PDFMathTranslate](/de/power-local-llm/pdfmathtranslate-review) für wissenschaftliche PDFs, [Translate Books with LLMs](/de/power-local-llm/translate-books-with-llms-review) für EPUB- und Textbücher oder [Argos Translate](/de/power-local-llm/argos-translate-review) für Offline-Textübersetzung.",
          "Was diese Seite ergänzt: Grenzen, Hardware und Downloadgröße an einer Stelle, jeweils mit Quelle.",
        ],
        note: "Gelesen am 25. Dezember 2026; PromptQuorum hat Ratica weder installiert noch getestet.",
      },
      overview: {
        id: "what-is-ratica",
        title: "Was ist Ratica?",
        content: [
          "**Ratica ist eine Desktop-App, die ein PDF-Buch einliest, Absatz für Absatz mit einem lokalen KI-Modell übersetzt und die Übersetzung in die Originalseiten zurückschreibt.** Laut README bleiben Überschriften, Listen, Inhaltsverzeichnisse, Abbildungen, Farben und Formeln an ihrem Platz, und zusätzlich entsteht ein EPUB für E-Reader. Veröffentlicht wird sie von Kaan Çavdar unter [ratica.kaancavdar.com](https://ratica.kaancavdar.com/), der Code liegt unter [kaanncavdar/ratica](https://github.com/kaanncavdar/ratica).",
          "Als Modell dient [Gemma-4-E4B-it](https://huggingface.co/google/gemma-4-E4B-it), das die README unter der Apache-2.0-Lizenz aufführt, ausgeführt über [llama.cpp](https://github.com/ggml-org/llama.cpp). Das Projekt sagt, es habe das Modell nach dem Vergleich mehrerer offener Modelle gewählt und veröffentliche die Vergleichsskripte in einem Ordner „bench“; PromptQuorum hat sie nicht ausgeführt.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Ratica ist ein kostenloser Download von der GitHub-Release-Seite, mit einer Datei je Betriebssystem.**",
        ],
        columns: ["Option", "Bezug"],
        rows: [
          {
            Option: "Windows 10/11",
            Bezug: "[Ratica-0.1.4-Windows-Setup.exe](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Windows-Setup.exe), Installer nicht code-signiert",
          },
          {
            Option: "Mac, Apple Silicon",
            Bezug: "[Ratica-0.1.4-macOS-AppleSilicon.dmg](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-macOS-AppleSilicon.dmg), signiert und notarisiert",
          },
          {
            Option: "Linux, x64",
            Bezug: "[Ratica-0.1.4-Linux-x64.tar.gz](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Linux-x64.tar.gz), entpacken und Ratica/Ratica starten",
          },
          {
            Option: "Preis",
            Bezug: "Kostenlos; kein Konto, kein Abonnement, kein API-Schlüssel",
          },
          {
            Option: "Website",
            Bezug: "[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)",
          },
          {
            Option: "Datenschutzerklärung",
            Bezug: "Keine Datenschutzseite gefunden; die README hat einen kurzen Datenschutzabschnitt",
          },
          {
            Option: "Quellcode",
            Bezug: "[github.com/kaanncavdar/ratica](https://github.com/kaanncavdar/ratica) (AGPL-3.0)",
          },
        ],
        note: "Geprüfte Version: 0.1.4, laut GitHub-Release-Seite am 1. Oktober 2026 veröffentlicht. Änderungen am Hauptzweig bis zum 7. Oktober 2026 sind in diesem Release nicht enthalten. Die Installer enthalten nur die App; Übersetzungs-Engine und Modell werden beim ersten Start heruntergeladen.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Ratica braucht etwa 6 GB freien Speicherplatz und für ein brauchbares Tempo eine NVIDIA-Grafikkarte mit mindestens 6 GB oder einen Mac mit Apple Silicon.**",
        ],
        columns: ["Punkt", "Angaben der Quellen"],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Angaben der Quellen": "Windows 10/11, macOS 12 oder neuer auf Apple Silicon (M1 oder neuer), Linux x64",
          },
          {
            Punkt: "NVIDIA-Grafikkarte",
            "Angaben der Quellen": "Ab 6 GB empfohlen (CUDA)",
          },
          {
            Punkt: "Mac mit Apple Silicon",
            "Angaben der Quellen": "Unterstützt (Metal)",
          },
          {
            Punkt: "AMD- oder Intel-Grafikkarte",
            "Angaben der Quellen": "Soll funktionieren (Vulkan), noch nicht getestet",
          },
          {
            Punkt: "Keine Grafikkarte",
            "Angaben der Quellen": "Funktioniert, aber langsam: viele Stunden pro Buch",
          },
          {
            Punkt: "Speicherplatz",
            "Angaben der Quellen": "Etwa 6 GB frei für Engine und Modell",
          },
          {
            Punkt: "Tempo",
            "Angaben der Quellen": "Etwa 30 bis 45 Minuten für ein 200-seitiges Buch auf einer einfachen Gaming-Grafikkarte mit 6 GB",
          },
          {
            Punkt: "Internet",
            "Angaben der Quellen": "Einmalig nötig, für den Download beim ersten Start",
          },
        ],
        note: "Die Tempoangabe stammt vom Projekt und wurde von PromptQuorum nicht getestet. Die Quellen nennen keine RAM-Anforderung.",
      },
      features: {
        id: "key-features",
        title: "Von den Quellen bestätigte Funktionen",
        content: [
          "**Alle Punkte unten stammen von der Ratica-Website oder der README; keiner wurde getestet.**",
        ],
        items: [
          "**Layout bleibt erhalten.** Jeder Absatz wird in einem eigenen Feld auf der Originalseite übersetzt, Bilder, Tabellen, Diagramme, Farben und Seitenzahlen bleiben an ihrem Platz; längere Übersetzungen nutzen zuerst freien Platz daneben, bevor die Schrift kleiner wird.",
          "**23 Sprachen.** Übersetzung in jede Richtung zwischen 23 Sprachen, die Sprache des Buches wird automatisch erkannt.",
          "**Code, Formeln und URLs bleiben unverändert.** Sie werden exakt übernommen, daher bleibt ein Satz innerhalb einer Formel in der Originalsprache.",
          "**Pausieren und fortsetzen.** Der Fortschritt wird gespeichert, die Übersetzung läuft nach dem Ruhezustand oder Schließen der App weiter, und vor dem Start erscheint eine Zeitschätzung.",
          "**EPUB-Ausgabe.** Neben dem übersetzten PDF entsteht ein EPUB, das sich für Smartphones und E-Reader umbricht.",
          "**Kommandozeile.** `ratica translate book.pdf --to de` übersetzt im Terminal; eine Option lässt ausgewählte Namen unverändert, und ein Reflow-Modus setzt ein neues PDF, statt das Layout zu behalten.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut README läuft alles auf Ihrem Computer, und Ratica geht beim ersten Start nur online, um Engine und Modell herunterzuladen; es lade nie Ihre Dateien oder Texte hoch.** Die Architekturhinweise ergänzen, dass der Modell-Download per SHA-256 festgelegt ist und fortgesetzt werden kann und dass NVIDIA-Rechner zusätzlich eine CUDA-Laufzeit von etwa 370 MB laden.",
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht, und es wurden weder Datenschutzseite noch Impressum oder Firmenname gefunden.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Leser mit einem textbasierten PDF-Buch** (Lehrbuch, Handbuch, Roman), die es mit erhaltenem Layout in einer anderen Sprache wollen.",
          "**Besitzer einer NVIDIA-Karte mit mindestens 6 GB oder eines Mac mit Apple Silicon**, die übersetzen möchten, ohne das Buch hochzuladen.",
          "**Wer eine Beta in Kauf nimmt** und Probleme auf GitHub meldet.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Was wir nicht überprüfen konnten",
        items: [
          "**Übersetzungsqualität.** Das Projekt hat Modelle selbst verglichen; PromptQuorum hat keine Seite übersetzt, daher ist die Qualität für kein Sprachpaar geprüft.",
          "**Tempo.** Die Angabe von 30 bis 45 Minuten stammt vom Projekt und gilt für eine Art Grafikkarte.",
          "**AMD, Intel und Betrieb ohne Grafikkarte.** Die README nennt die Unterstützung für AMD und Intel selbst ungetestet.",
          "**Netzwerk- und Datenschutzangaben.** Weder mit dem Quellcode noch mit dem Netzwerkverkehr abgeglichen.",
          "**Angaben zum Hersteller.** Weder Firma noch Adresse oder Datenschutzseite wurden gefunden.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: ["App", "Plattformen", "Preis / Lizenz", "Wichtigster Unterschied"],
        rows: [
          {
            App: "[PDFMathTranslate](/de/power-local-llm/pdfmathtranslate-review)",
            Plattformen: "Windows, Mac, Linux, selbst gehostet, Web",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Behält Formeln und Layout wissenschaftlicher PDFs; der Standard-Übersetzungsdienst ist ein Cloud-Dienst, lokale Modelle über Ollama sind möglich",
          },
          {
            App: "[Translate Books with LLMs](/de/power-local-llm/translate-books-with-llms-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Übersetzt EPUB-, TXT- und SRT-Bücher mit einem lokalen Ollama-Modell oder Cloud-Modellen und setzt dort fort, wo es aufgehört hat",
          },
          {
            App: "[Argos Translate](/de/power-local-llm/argos-translate-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Offline-Übersetzungsbibliothek für Python und die Kommandozeile mit ladbaren Sprachpaketen",
          },
        ],
        note: "Vergleichen Sie aktuellen Preis, Lizenz und Plattformen vor der Wahl auf der Seite der jeweiligen App; keine davon wurde gegen Ratica getestet.",
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Wie gebe ich den von Ratica belegten Speicherplatz frei?",
            a: "Das Fenster zeigt, was die heruntergeladene Engine und das Modell belegen, und hat eine Löschen-Schaltfläche; der Windows-Deinstaller fragt, ob beides mitgelöscht werden soll, und unter macOS und Linux löschen Sie den in der README genannten Datenordner. Übersetzte Bücher bleiben neben Ihren PDFs liegen.",
          },
          {
            q: "Kann ich Ratica im Terminal oder aus dem Quellcode starten?",
            a: "Ja. Die README beschreibt `ratica translate`, `ratica setup` und `ratica info`; ein Quellcode-Download startet mit start.bat, start.command oder ./start.sh, wobei zuerst uv installiert wird.",
          },
          {
            q: "Was passiert, wenn eine Übersetzung nicht auf die Seite passt?",
            a: "Laut README behält ein Text, der in lesbarer Größe nicht an seinen Platz passt, das Original, und ein Absatz mit gemischten Stilen übernimmt den Hauptstil des Absatzes.",
          },
          {
            q: "Wer stellt Ratica her, und wo melde ich Probleme?",
            a: "Die Website nennt Kaan Çavdar. Fehler und Hardwareberichte gehören in den [GitHub-Issue-Tracker](https://github.com/kaanncavdar/ratica/issues); die README bittet besonders um Berichte von AMD-, Intel- und Apple-Hardware.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Ratica ist eine junge, kostenlose App, die ein lokales Gemma-Modell und eine layouterhaltende PDF-Pipeline in Installer für Windows, macOS und Linux packt; die README nennt ihre eigenen Grenzen offen. Dem stehen gegenüber: Es ist eine Beta, gescannte PDFs werden nicht übersetzt, der erste Start lädt etwa 5 bis 6 GB, die Übersetzung ohne Grafikkarte dauert viele Stunden, und PromptQuorum hat weder Tempo noch Qualität noch Datenschutzangaben getestet. Es passt zu Lesern mit einem textbasierten PDF-Buch und einer NVIDIA-Karte ab 6 GB oder einem Mac mit Apple Silicon; wer gescannte Bücher oder einen älteren Rechner hat, sollte zuerst die Alternativen oben ansehen.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Ratica-Website](https://ratica.kaancavdar.com/) — Produktbeschreibung, Anforderungen, Einschränkungen und Sprachen, geprüft am 25. Dezember 2026.",
          "[Ratica-README](https://github.com/kaanncavdar/ratica) — Installation, Anforderungen, Datenschutz, bekannte Einschränkungen und Lizenz, geprüft am 25. Dezember 2026.",
          "[Architekturhinweise](https://github.com/kaanncavdar/ratica/blob/main/docs/ARCHITECTURE.md) — Downloads beim ersten Start, geprüft am 25. Dezember 2026.",
          "[Release v0.1.4](https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4) — Dateien und Installationshinweise, veröffentlicht am 1. Oktober 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[PDFMathTranslate-Rezension](/de/power-local-llm/pdfmathtranslate-review) — wissenschaftliche PDFs mit Formeln und Layout.",
          "[Translate-Books-with-LLMs-Rezension](/de/power-local-llm/translate-books-with-llms-review) — EPUB-, Text- und Untertitelbücher mit lokalen oder Cloud-Modellen.",
          "[Argos-Translate-Rezension](/de/power-local-llm/argos-translate-review) — eine Offline-Übersetzungsbibliothek für Python und die Kommandozeile.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.",
        ],
      },
    },
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Reseña de Ratica: traductor offline de libros PDF, aún sin escaneados",
    seoTitle: "Reseña de Ratica: sin PDF escaneados, 5-6 GB al inicio",
    intro: "Ratica es una aplicación de escritorio gratuita (AGPL-3.0) para Windows, macOS y Linux que traduce libros en PDF con un modelo de IA local y escribe la traducción en las páginas originales. Esta reseña se basa en el sitio oficial, el README y las notas de arquitectura del proyecto y la versión v0.1.4, revisados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Ratica.",
    metaDescription: "Ratica traduce libros PDF sin conexión con un modelo Gemma local, pero no PDF escaneados, y descarga de 5 a 6 GB en el primer inicio. Requisitos y límites.",
    twitterDescription: "Reseña de Ratica: app gratuita que traduce libros PDF sin conexión y conserva el diseño, pero no páginas escaneadas. Qué necesita, qué descarga y qué no está verificado.",
    audience: "Lectores con un libro en PDF que traducir y que quieren saber qué necesita Ratica, qué no puede traducir, qué descarga y qué afirmaciones sobre velocidad, calidad y privacidad las fuentes dejan sin confirmar.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña Ratica",
    targetKeywords: [
      "reseña ratica",
      "ratica traductor pdf",
      "traductor offline de libros pdf",
      "traducir pdf conservando el diseño",
      "traducción pdf con ia local",
      "ratica gemma llama.cpp",
      "traducir pdf escaneado sin conexión",
    ],
    current_models_mentioned: ["Gemma"],
    current_hardware_mentioned: ["NVIDIA GPU", "Apple Silicon", "AMD GPU", "Intel GPU"],
    leadAnswerBlock: "**Ratica (versión 0.1.4, beta) es una app gratuita que traduce libros en PDF con texto en tu propio ordenador y conserva el diseño de las páginas.** **Según su README, todavía no traduce PDF escaneados, así que un libro hecho de imágenes de página necesita otra herramienta.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué necesita Ratica y qué no puede traducir?",
        answer: "Necesita unos 6 GB de espacio libre en disco y, para una velocidad razonable, una tarjeta gráfica NVIDIA de 6 GB o más o un Mac con Apple Silicon. El README dice que solo funciona con PDF con texto: las páginas que son imágenes escaneadas aún no se traducen.",
        bullets: [
          "El primer inicio descarga una sola vez el motor de traducción y el modelo de IA, unos 5 a 6 GB.",
          "Uso gratuito con licencia AGPL-3.0, sin cuenta, suscripción ni clave de API.",
          "El proyecto indica unos 30 a 45 minutos para un libro de 200 páginas en una tarjeta gráfica gaming básica de 6 GB, y muchas horas sin tarjeta gráfica.",
          "Según el proyecto, traduce en cualquier dirección entre 23 idiomas.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar Ratica",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es Ratica?",
        anchor: "what-is-ratica",
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Funciones confirmadas por las fuentes",
        anchor: "key-features",
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy",
      },
      {
        label: "Para quién es",
        anchor: "who-should-use",
      },
      {
        label: "Lo que no pudimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fuentes",
        anchor: "sources",
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ratica es una app de escritorio gratuita que traduce libros en PDF con un modelo de IA local y conserva el diseño de las páginas originales.",
          },
          {
            type: "plain-terms",
            text: "Abres un PDF, eliges el idioma de destino y, según su creador, la app escribe un PDF traducido y un EPUB junto al original sin enviar el libro a un servicio en la nube.",
          },
        ],
        items: [
          "Mantenimiento: la última versión, la 0.1.4, es del 1 de octubre de 2026 y el último cambio de código en la rama principal es del 7 de octubre de 2026, por lo que no hay aviso de proyecto abandonado.",
          "Modelo: Gemma-4-E4B-it (Apache 2.0 según el README), ejecutado con llama.cpp.",
          "Resultado: un PDF traducido con el diseño original y un EPUB.",
          "Estado: el README llama beta a Ratica.",
          "Creador: Kaan Çavdar; ni el sitio ni el repositorio indican empresa, dirección o país.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en el sitio de Ratica, su README, las notas de arquitectura y la página de la versión, revisados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Ratica, por lo que no se evalúan la calidad de traducción ni la velocidad.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Ratica",
        content: "**Ratica solo traduce PDF que contienen texto real y necesita una descarga inicial grande; comprueba ambas cosas antes de empezar un libro.**",
        items: [
          "Lo que el titular no dice: según el [README](https://github.com/kaanncavdar/ratica#known-limitations), los PDF escaneados (páginas que son imágenes) aún no se traducen, el texto dentro de imágenes queda en el idioma original y el OCR solo está planeado.",
          "Límites conocidos: el primer inicio descarga el motor y el modelo, unos 5 a 6 GB, y el README dice que traducir sin tarjeta gráfica funciona pero tarda muchas horas.",
          "Ten cuidado: el instalador de Windows no está firmado, por lo que Windows puede mostrar «Windows protegió su PC»; la app de macOS está firmada y notarizada por Apple, y el README llama beta a Ratica.",
          "Alternativas: [PDFMathTranslate](/es/power-local-llm/pdfmathtranslate-review) para PDF científicos, [Translate Books with LLMs](/es/power-local-llm/translate-books-with-llms-review) para libros EPUB y de texto o [Argos Translate](/es/power-local-llm/argos-translate-review) para traducción de texto sin conexión.",
          "Qué añade esta página: los límites, el hardware y el tamaño de descarga en un solo lugar, cada uno con su fuente.",
        ],
        note: "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Ratica.",
      },
      overview: {
        id: "what-is-ratica",
        title: "¿Qué es Ratica?",
        content: [
          "**Ratica es una app de escritorio que lee un libro en PDF, lo traduce párrafo a párrafo con un modelo de IA local y escribe la traducción en las páginas originales.** Según el README, los títulos, listas, índices, figuras, colores y fórmulas se quedan donde estaban, y además genera un EPUB para lectores electrónicos. La publica Kaan Çavdar en [ratica.kaancavdar.com](https://ratica.kaancavdar.com/), con el código en [kaanncavdar/ratica](https://github.com/kaanncavdar/ratica).",
          "El modelo es [Gemma-4-E4B-it](https://huggingface.co/google/gemma-4-E4B-it), que el README indica con licencia Apache 2.0, ejecutado con [llama.cpp](https://github.com/ggml-org/llama.cpp). El proyecto dice que eligió el modelo tras comparar varios modelos abiertos y publica sus scripts de comparación en una carpeta bench; PromptQuorum no los ha ejecutado.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Ratica es una descarga gratuita desde la página de versiones de GitHub, con un archivo por sistema operativo.**",
        ],
        columns: ["Opción", "Cómo obtenerlo"],
        rows: [
          {
            "Opción": "Windows 10/11",
            "Cómo obtenerlo": "[Ratica-0.1.4-Windows-Setup.exe](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Windows-Setup.exe), instalador sin firma de código",
          },
          {
            "Opción": "Mac, Apple Silicon",
            "Cómo obtenerlo": "[Ratica-0.1.4-macOS-AppleSilicon.dmg](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-macOS-AppleSilicon.dmg), firmado y notarizado",
          },
          {
            "Opción": "Linux, x64",
            "Cómo obtenerlo": "[Ratica-0.1.4-Linux-x64.tar.gz](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Linux-x64.tar.gz), descomprimir y ejecutar Ratica/Ratica",
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; sin cuenta, suscripción ni clave de API",
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)",
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No se encontró página de política de privacidad; el README tiene una sección breve sobre privacidad",
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/kaanncavdar/ratica](https://github.com/kaanncavdar/ratica) (AGPL-3.0)",
          },
        ],
        note: "Versión revisada: 0.1.4, publicada el 1 de octubre de 2026 según la página de versiones de GitHub. Los cambios en la rama principal hasta el 7 de octubre de 2026 no están en esa versión. Los instaladores solo contienen la app; el motor de traducción y el modelo se descargan en el primer inicio.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Ratica necesita unos 6 GB de espacio libre en disco y, para una velocidad utilizable, una tarjeta gráfica NVIDIA de 6 GB o más o un Mac con Apple Silicon.**",
        ],
        columns: ["Elemento", "Lo que dicen las fuentes"],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Lo que dicen las fuentes": "Windows 10/11, macOS 12 o posterior en Apple Silicon (M1 o posterior), Linux x64",
          },
          {
            Elemento: "Tarjeta gráfica NVIDIA",
            "Lo que dicen las fuentes": "Se recomiendan 6 GB o más (CUDA)",
          },
          {
            Elemento: "Mac con Apple Silicon",
            "Lo que dicen las fuentes": "Compatible (Metal)",
          },
          {
            Elemento: "Tarjeta gráfica AMD o Intel",
            "Lo que dicen las fuentes": "Debería funcionar (Vulkan), sin probar aún",
          },
          {
            Elemento: "Sin tarjeta gráfica",
            "Lo que dicen las fuentes": "Funciona, pero lento: muchas horas por libro",
          },
          {
            Elemento: "Espacio en disco",
            "Lo que dicen las fuentes": "Unos 6 GB libres para el motor y el modelo",
          },
          {
            Elemento: "Velocidad",
            "Lo que dicen las fuentes": "Unos 30 a 45 minutos para un libro de 200 páginas en una tarjeta gaming básica de 6 GB",
          },
          {
            Elemento: "Internet",
            "Lo que dicen las fuentes": "Necesario una vez, para la descarga del primer inicio",
          },
        ],
        note: "La cifra de velocidad es del propio proyecto y PromptQuorum no la ha probado. Las fuentes no indican requisitos de RAM.",
      },
      features: {
        id: "key-features",
        title: "Funciones confirmadas por las fuentes",
        content: [
          "**Todo lo siguiente procede del sitio de Ratica o de su README; nada se ha probado.**",
        ],
        items: [
          "**Diseño conservado.** Cada párrafo se traduce en su propio cuadro sobre la página original, con imágenes, tablas, gráficos, colores y números de página en su sitio; las traducciones más largas usan primero el espacio libre contiguo antes de reducir el texto.",
          "**23 idiomas.** Traducción en cualquier dirección entre 23 idiomas, con reconocimiento automático del idioma del libro.",
          "**Código, fórmulas y URL intactos.** Se dejan tal cual, así que una frase dentro de una fórmula se queda en el idioma original.",
          "**Pausar y reanudar.** El progreso se guarda, la traducción continúa tras la suspensión o el cierre de la app y se muestra una estimación de tiempo antes de empezar.",
          "**Salida EPUB.** Junto al PDF traducido se escribe un EPUB adaptable para móviles y lectores electrónicos.",
          "**Línea de comandos.** `ratica translate book.pdf --to es` traduce desde un terminal; una opción mantiene sin cambios los nombres elegidos y un modo de reflujo compone un PDF nuevo en lugar de conservar el diseño.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El README dice que todo se ejecuta en tu ordenador y que Ratica solo se conecta para descargar el motor y el modelo en el primer inicio; afirma que nunca sube tus archivos ni tu texto.** Las notas de arquitectura añaden que la descarga del modelo está fijada con SHA-256 y puede reanudarse, y que los equipos NVIDIA descargan además un runtime CUDA de unos 370 MB.",
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red de la app y no se encontró página de política de privacidad, aviso legal ni nombre de empresa.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Lectores con un libro en PDF con texto** (manual, libro de estudio, novela) que lo quieren en otro idioma con el diseño intacto.",
          "**Propietarios de una tarjeta NVIDIA de 6 GB o más o de un Mac con Apple Silicon** que quieren traducir sin subir el libro.",
          "**Quienes aceptan una beta** y están dispuestos a informar de problemas en GitHub.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Lo que no pudimos verificar",
        items: [
          "**Calidad de traducción.** El proyecto comparó modelos por su cuenta; PromptQuorum no tradujo ninguna página, así que la calidad en cualquier par de idiomas no está comprobada.",
          "**Velocidad.** La cifra de 30 a 45 minutos es del proyecto y vale para un tipo de tarjeta gráfica.",
          "**AMD, Intel y uso solo con CPU.** El propio README dice que el soporte de AMD e Intel no está probado.",
          "**Declaraciones de red y privacidad.** No se contrastaron con el código fuente ni con el tráfico de red.",
          "**Datos del creador.** No se encontró empresa, dirección ni página de política de privacidad.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: ["App", "Plataformas", "Precio / licencia", "Diferencia clave"],
        rows: [
          {
            App: "[PDFMathTranslate](/es/power-local-llm/pdfmathtranslate-review)",
            Plataformas: "Windows, Mac, Linux, autoalojado, web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Conserva fórmulas y diseño de PDF científicos; el servicio de traducción por defecto es en la nube, con modelos locales posibles mediante Ollama",
          },
          {
            App: "[Translate Books with LLMs](/es/power-local-llm/translate-books-with-llms-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Traduce libros EPUB, TXT y SRT con un modelo local de Ollama o modelos en la nube y retoma donde lo dejó",
          },
          {
            App: "[Argos Translate](/es/power-local-llm/argos-translate-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Biblioteca de traducción sin conexión para Python y la línea de comandos con paquetes de idioma descargables",
          },
        ],
        note: "Compara el precio, la licencia y las plataformas actuales en la página de cada app antes de elegir; ninguna se probó frente a Ratica.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Cómo libero el espacio en disco que usa Ratica?",
            a: "La ventana muestra lo que ocupan el motor y el modelo descargados y tiene un botón de borrar; el desinstalador de Windows pregunta si también debe eliminarlos, y en macOS y Linux puedes borrar la carpeta de datos que indica el README. Los libros traducidos quedan junto a tus PDF.",
          },
          {
            q: "¿Puedo ejecutarlo desde un terminal o desde el código fuente?",
            a: "Sí. El README documenta `ratica translate`, `ratica setup` y `ratica info`, y una descarga del código fuente se inicia con start.bat, start.command o ./start.sh, que instala uv primero.",
          },
          {
            q: "¿Qué pasa cuando una traducción no cabe en la página?",
            a: "Según el README, el texto que no cabe en su sitio con un tamaño legible conserva el original, y un párrafo con estilos mixtos adopta el estilo principal del párrafo.",
          },
          {
            q: "¿Quién hace Ratica y dónde informo de problemas?",
            a: "El sitio atribuye Ratica a Kaan Çavdar. Los errores y los informes de hardware van al [rastreador de incidencias de GitHub](https://github.com/kaanncavdar/ratica/issues); el README pide en especial informes de hardware gráfico de AMD, Intel y Apple.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Ratica es una app joven y gratuita que empaqueta un modelo Gemma local y un flujo de PDF que conserva el diseño en instaladores para Windows, macOS y Linux, y su README expone con claridad sus propios límites. En contra: es una beta, no traduce PDF escaneados, el primer inicio descarga unos 5 a 6 GB, traducir sin tarjeta gráfica tarda muchas horas y PromptQuorum no probó ninguna de sus afirmaciones de velocidad, calidad o privacidad. Encaja con lectores con un libro en PDF con texto y una tarjeta NVIDIA de 6 GB o más o un Mac con Apple Silicon; quien tenga libros escaneados o un ordenador antiguo debería mirar antes las alternativas anteriores.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web de Ratica](https://ratica.kaancavdar.com/) — descripción del producto, requisitos, limitaciones e idiomas, revisado el 25 de diciembre de 2026.",
          "[README de Ratica](https://github.com/kaanncavdar/ratica) — instalación, requisitos, privacidad, limitaciones conocidas y licencia, revisado el 25 de diciembre de 2026.",
          "[Notas de arquitectura](https://github.com/kaanncavdar/ratica/blob/main/docs/ARCHITECTURE.md) — descargas del primer inicio, revisado el 25 de diciembre de 2026.",
          "[Versión v0.1.4](https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4) — archivos y notas de instalación, publicada el 1 de octubre de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de PDFMathTranslate](/es/power-local-llm/pdfmathtranslate-review) — PDF científicos con fórmulas y diseño.",
          "[Reseña de Translate Books with LLMs](/es/power-local-llm/translate-books-with-llms-review) — libros EPUB, de texto y de subtítulos con modelos locales o en la nube.",
          "[Reseña de Argos Translate](/es/power-local-llm/argos-translate-review) — una biblioteca de traducción sin conexión para Python y la línea de comandos.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.",
        ],
      },
    },
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Avis sur Ratica : traducteur hors ligne de livres PDF, sans scans pour l'instant",
    seoTitle: "Avis sur Ratica : pas de PDF scannés, 5 à 6 Go au départ",
    intro: "Ratica est une application de bureau gratuite (AGPL-3.0) pour Windows, macOS et Linux qui traduit des livres PDF avec un modèle d'IA local et réécrit la traduction dans les pages d'origine. Cet avis s'appuie sur le site officiel, le README et les notes d'architecture du projet ainsi que sur la version v0.1.4, consultés le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Ratica.",
    metaDescription: "Ratica traduit des livres PDF hors ligne avec un modèle Gemma local, mais pas les PDF scannés, et télécharge 5 à 6 Go au départ. Besoins et limites.",
    twitterDescription: "Avis sur Ratica : appli gratuite qui traduit des livres PDF hors ligne en gardant la mise en page, mais pas les pages scannées. Besoins, téléchargement, points non vérifiés.",
    audience: "Lecteurs ayant un livre PDF à traduire qui veulent savoir ce dont Ratica a besoin, ce qu'elle ne sait pas traduire, ce qu'elle télécharge et quelles affirmations sur la vitesse, la qualité et la confidentialité restent non confirmées par les sources.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis Ratica",
    targetKeywords: [
      "avis ratica",
      "ratica traducteur pdf",
      "traducteur hors ligne livre pdf",
      "traduire pdf en gardant la mise en page",
      "traduction pdf ia locale",
      "ratica gemma llama.cpp",
      "traduire pdf scanné hors ligne",
    ],
    current_models_mentioned: ["Gemma"],
    current_hardware_mentioned: ["NVIDIA GPU", "Apple Silicon", "AMD GPU", "Intel GPU"],
    leadAnswerBlock: "**Ratica (version 0.1.4, bêta) est une appli gratuite qui traduit sur votre propre ordinateur des livres PDF contenant du texte et conserve la mise en page.** **Selon son README, elle ne traduit pas encore les PDF scannés ; un livre fait d'images de pages demande donc un autre outil.**",
    quickAnswerTop: {
      fr: {
        question: "De quoi Ratica a-t-elle besoin, et que ne sait-elle pas traduire ?",
        answer: "Elle demande environ 6 Go d'espace disque libre et, pour une vitesse correcte, une carte graphique NVIDIA de 6 Go ou plus ou un Mac Apple Silicon. Le README indique qu'elle ne fonctionne que sur des PDF avec texte : les pages qui sont des images scannées ne sont pas encore traduites.",
        bullets: [
          "Le premier lancement télécharge une seule fois le moteur de traduction et le modèle d'IA, soit environ 5 à 6 Go.",
          "Gratuite sous licence AGPL-3.0, sans compte, abonnement ni clé d'API.",
          "Le projet annonce environ 30 à 45 minutes pour un livre de 200 pages sur une carte graphique gaming d'entrée de gamme de 6 Go, et de nombreuses heures sans carte graphique.",
          "Selon le projet, elle traduit dans toutes les directions entre 23 langues.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer",
      },
      {
        label: "Avant d’installer Ratica",
        anchor: "before-you-install",
      },
      {
        label: "Qu'est-ce que Ratica ?",
        anchor: "what-is-ratica",
      },
      {
        label: "Où l'obtenir",
        anchor: "get-it",
      },
      {
        label: "Prérequis",
        anchor: "requirements",
      },
      {
        label: "Fonctions confirmées par les sources",
        anchor: "key-features",
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy",
      },
      {
        label: "À qui s'adresse-t-il",
        anchor: "who-should-use",
      },
      {
        label: "Ce que nous n'avons pas pu vérifier",
        anchor: "who-should-not-use",
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Questions fréquentes",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Lectures associées",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ratica est une appli de bureau gratuite qui traduit des livres PDF avec un modèle d'IA local et garde la mise en page des pages d'origine.",
          },
          {
            type: "plain-terms",
            text: "Vous ouvrez un PDF, choisissez la langue cible, et l'appli écrit, selon son auteur, un PDF traduit et un EPUB à côté de l'original sans envoyer le livre à un service cloud.",
          },
        ],
        items: [
          "Maintenance : la dernière version, la 0.1.4, date du 1er octobre 2026 et la dernière modification du code sur la branche principale du 7 octobre 2026 ; aucun avertissement de projet à l'abandon ne s'applique.",
          "Modèle : Gemma-4-E4B-it (Apache 2.0 selon le README), exécuté via llama.cpp.",
          "Sortie : un PDF traduit dans la mise en page d'origine, plus un EPUB.",
          "Statut : le README qualifie Ratica de bêta.",
          "Auteur : Kaan Çavdar ; ni le site ni le dépôt n'indiquent d'entreprise, d'adresse ou de pays.",
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis s'appuie sur le site de Ratica, son README, ses notes d'architecture et la page de la version, consultés le 25 décembre 2026. PromptQuorum n'a ni installé, ni exécuté, ni mesuré Ratica ; la qualité de traduction et la vitesse ne sont donc pas évaluées.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Ratica",
        content: "**Ratica ne traduit que les PDF contenant du vrai texte et exige un gros premier téléchargement ; vérifiez les deux avant de commencer un livre.**",
        items: [
          "Ce que le titre ne dit pas : d'après le [README](https://github.com/kaanncavdar/ratica#known-limitations), les PDF scannés (pages sous forme d'images) ne sont pas encore traduits, le texte à l'intérieur des images reste dans la langue d'origine et l'OCR n'est que prévu.",
          "Limites connues : le premier lancement télécharge le moteur et le modèle, environ 5 à 6 Go, et le README indique que la traduction sans carte graphique fonctionne mais prend de nombreuses heures.",
          "Soyez prudent : l'installateur Windows n'est pas signé, Windows peut donc afficher « Windows a protégé votre ordinateur » ; l'appli macOS est signée et notarisée par Apple, et le README qualifie Ratica de bêta.",
          "Alternatives : [PDFMathTranslate](/fr/power-local-llm/pdfmathtranslate-review) pour les PDF scientifiques, [Translate Books with LLMs](/fr/power-local-llm/translate-books-with-llms-review) pour les livres EPUB et texte, ou [Argos Translate](/fr/power-local-llm/argos-translate-review) pour la traduction de texte hors ligne.",
          "Ce que cette page ajoute : les limites, le matériel et la taille du téléchargement au même endroit, chacun avec sa source.",
        ],
        note: "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Ratica.",
      },
      overview: {
        id: "what-is-ratica",
        title: "Qu'est-ce que Ratica ?",
        content: [
          "**Ratica est une appli de bureau qui lit un livre PDF, le traduit paragraphe par paragraphe avec un modèle d'IA local et réécrit la traduction dans les pages d'origine.** D'après le README, les titres, listes, tables des matières, figures, couleurs et formules restent à leur place, et elle produit aussi un EPUB pour liseuses. Elle est publiée par Kaan Çavdar sur [ratica.kaancavdar.com](https://ratica.kaancavdar.com/), le code se trouvant sur [kaanncavdar/ratica](https://github.com/kaanncavdar/ratica).",
          "Le modèle est [Gemma-4-E4B-it](https://huggingface.co/google/gemma-4-E4B-it), que le README indique sous licence Apache 2.0, exécuté via [llama.cpp](https://github.com/ggml-org/llama.cpp). Le projet dit avoir choisi ce modèle après avoir comparé plusieurs modèles ouverts et publie ses scripts de comparaison dans un dossier bench ; PromptQuorum ne les a pas exécutés.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Où l'obtenir",
        content: [
          "**Ratica se télécharge gratuitement depuis la page des versions GitHub, avec un fichier par système d'exploitation.**",
        ],
        columns: ["Option", "Comment l'obtenir"],
        rows: [
          {
            Option: "Windows 10/11",
            "Comment l'obtenir": "[Ratica-0.1.4-Windows-Setup.exe](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Windows-Setup.exe), installateur non signé",
          },
          {
            Option: "Mac, Apple Silicon",
            "Comment l'obtenir": "[Ratica-0.1.4-macOS-AppleSilicon.dmg](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-macOS-AppleSilicon.dmg), signé et notarisé",
          },
          {
            Option: "Linux, x64",
            "Comment l'obtenir": "[Ratica-0.1.4-Linux-x64.tar.gz](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Linux-x64.tar.gz), à décompresser puis lancer Ratica/Ratica",
          },
          {
            Option: "Prix",
            "Comment l'obtenir": "Gratuit ; sans compte, abonnement ni clé d'API",
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)",
          },
          {
            Option: "Politique de confidentialité",
            "Comment l'obtenir": "Aucune page de politique de confidentialité trouvée ; le README contient une courte section sur la confidentialité",
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[github.com/kaanncavdar/ratica](https://github.com/kaanncavdar/ratica) (AGPL-3.0)",
          },
        ],
        note: "Version examinée : 0.1.4, publiée le 1er octobre 2026 selon la page de version GitHub. Les modifications de la branche principale jusqu'au 7 octobre 2026 ne figurent pas dans cette version. Les installateurs ne contiennent que l'appli ; le moteur de traduction et le modèle sont téléchargés au premier lancement.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**Ratica demande environ 6 Go d'espace disque libre et, pour une vitesse utilisable, une carte graphique NVIDIA de 6 Go ou plus ou un Mac Apple Silicon.**",
        ],
        columns: ["Élément", "Ce que disent les sources"],
        rows: [
          {
            "Élément": "Système d'exploitation",
            "Ce que disent les sources": "Windows 10/11, macOS 12 ou plus récent sur Apple Silicon (M1 ou plus récent), Linux x64",
          },
          {
            "Élément": "Carte graphique NVIDIA",
            "Ce que disent les sources": "6 Go ou plus recommandés (CUDA)",
          },
          {
            "Élément": "Mac Apple Silicon",
            "Ce que disent les sources": "Pris en charge (Metal)",
          },
          {
            "Élément": "Carte graphique AMD ou Intel",
            "Ce que disent les sources": "Devrait fonctionner (Vulkan), pas encore testé",
          },
          {
            "Élément": "Sans carte graphique",
            "Ce que disent les sources": "Fonctionne, mais lentement : de nombreuses heures par livre",
          },
          {
            "Élément": "Espace disque",
            "Ce que disent les sources": "Environ 6 Go libres pour le moteur et le modèle",
          },
          {
            "Élément": "Vitesse",
            "Ce que disent les sources": "Environ 30 à 45 minutes pour un livre de 200 pages sur une carte gaming d'entrée de gamme de 6 Go",
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Nécessaire une fois, pour le téléchargement du premier lancement",
          },
        ],
        note: "La vitesse annoncée est celle du projet et n'a pas été testée par PromptQuorum. Les sources n'indiquent aucune exigence de RAM.",
      },
      features: {
        id: "key-features",
        title: "Fonctions confirmées par les sources",
        content: [
          "**Tout ce qui suit provient du site de Ratica ou de son README ; rien n'a été testé.**",
        ],
        items: [
          "**Mise en page conservée.** Chaque paragraphe est traduit dans sa propre zone sur la page d'origine, avec images, tableaux, graphiques, couleurs et numéros de page en place ; les traductions plus longues utilisent d'abord l'espace libre voisin avant que le texte ne rétrécisse.",
          "**23 langues.** Traduction dans toutes les directions entre 23 langues, la langue du livre étant reconnue automatiquement.",
          "**Code, formules et URL intacts.** Ils sont laissés tels quels ; une phrase à l'intérieur d'une formule reste donc dans la langue d'origine.",
          "**Pause et reprise.** La progression est enregistrée, la traduction reprend après la mise en veille ou la fermeture de l'appli, et une estimation de durée s'affiche avant le début.",
          "**Sortie EPUB.** Un EPUB redimensionnable pour téléphones et liseuses est écrit à côté du PDF traduit.",
          "**Ligne de commande.** `ratica translate book.pdf --to fr` traduit depuis un terminal ; une option garde certains noms inchangés et un mode reflow compose un nouveau PDF au lieu de garder la mise en page.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Le README indique que tout s'exécute sur votre ordinateur et que Ratica ne se connecte que pour télécharger le moteur et le modèle au premier lancement ; il affirme que Ratica n'envoie jamais vos fichiers ou votre texte.** Les notes d'architecture précisent que le téléchargement du modèle est verrouillé par SHA-256 et peut reprendre, et que les machines NVIDIA téléchargent aussi un runtime CUDA d'environ 370 Mo.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations de l'auteur, pas des résultats d'audit. PromptQuorum n'a pas examiné le trafic réseau de l'appli, et aucune page de politique de confidentialité, de mentions légales ni de nom d'entreprise n'a été trouvée.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s'adresse-t-il",
        items: [
          "**Lecteurs ayant un livre PDF avec texte** (manuel, roman, ouvrage d'étude) qui le veulent dans une autre langue avec la mise en page intacte.",
          "**Propriétaires d'une carte NVIDIA de 6 Go ou plus ou d'un Mac Apple Silicon** qui veulent traduire sans envoyer le livre.",
          "**Ceux qui acceptent une bêta** et signalent les problèmes sur GitHub.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Ce que nous n'avons pas pu vérifier",
        items: [
          "**Qualité de traduction.** Le projet a comparé des modèles lui-même ; PromptQuorum n'a traduit aucune page, la qualité n'est donc vérifiée pour aucune paire de langues.",
          "**Vitesse.** Le chiffre de 30 à 45 minutes vient du projet et vaut pour un seul type de carte graphique.",
          "**AMD, Intel et usage sans carte graphique.** Le README dit lui-même que la prise en charge d'AMD et d'Intel n'est pas testée.",
          "**Déclarations sur le réseau et la confidentialité.** Non vérifiées par rapport au code source ni au trafic réseau.",
          "**Informations sur l'auteur.** Aucune entreprise, adresse ni page de politique de confidentialité trouvée.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: ["Application", "Plateformes", "Prix / licence", "Différence principale"],
        rows: [
          {
            Application: "[PDFMathTranslate](/fr/power-local-llm/pdfmathtranslate-review)",
            Plateformes: "Windows, Mac, Linux, auto-hébergé, web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Garde formules et mise en page des PDF scientifiques ; le service de traduction par défaut est dans le cloud, des modèles locaux via Ollama sont possibles",
          },
          {
            Application: "[Translate Books with LLMs](/fr/power-local-llm/translate-books-with-llms-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Traduit des livres EPUB, TXT et SRT avec un modèle Ollama local ou des modèles cloud et reprend là où il s'est arrêté",
          },
          {
            Application: "[Argos Translate](/fr/power-local-llm/argos-translate-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Bibliothèque de traduction hors ligne pour Python et la ligne de commande avec des paquets de langues téléchargeables",
          },
        ],
        note: "Comparez le prix, la licence et les plateformes actuels sur la page de chaque appli avant de choisir ; aucune n'a été testée face à Ratica.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Comment libérer l'espace disque utilisé par Ratica ?",
            a: "La fenêtre indique l'espace pris par le moteur et le modèle téléchargés et propose un bouton de suppression ; le désinstallateur Windows demande s'il doit aussi les supprimer, et sous macOS et Linux on peut supprimer le dossier de données indiqué dans le README. Les livres traduits restent à côté de vos PDF.",
          },
          {
            q: "Puis-je la lancer depuis un terminal ou depuis le code source ?",
            a: "Oui. Le README documente `ratica translate`, `ratica setup` et `ratica info`, et un téléchargement du code source se lance avec start.bat, start.command ou ./start.sh, qui installe d'abord uv.",
          },
          {
            q: "Que se passe-t-il quand une traduction ne tient pas dans la page ?",
            a: "Selon le README, un texte qui ne tient pas à sa place en taille lisible garde l'original, et un paragraphe aux styles mixtes prend le style principal du paragraphe.",
          },
          {
            q: "Qui fait Ratica et où signaler les problèmes ?",
            a: "Le site cite Kaan Çavdar. Les bogues et les rapports matériels vont au [suivi des tickets GitHub](https://github.com/kaanncavdar/ratica/issues) ; le README demande surtout des retours sur le matériel graphique AMD, Intel et Apple.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Ratica est une appli jeune et gratuite qui intègre un modèle Gemma local et une chaîne PDF conservant la mise en page dans des installateurs pour Windows, macOS et Linux, et son README expose clairement ses propres limites. En face : c'est une bêta, elle ne traduit pas les PDF scannés, le premier lancement télécharge environ 5 à 6 Go, la traduction sans carte graphique prend de nombreuses heures, et PromptQuorum n'a testé aucune de ses affirmations de vitesse, de qualité ou de confidentialité. Elle convient aux lecteurs ayant un livre PDF avec texte et une carte NVIDIA de 6 Go ou plus ou un Mac Apple Silicon ; qui a des livres scannés ou un ordinateur ancien devrait d'abord regarder les alternatives ci-dessus.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Ratica](https://ratica.kaancavdar.com/) — description du produit, besoins, limites et langues, consulté le 25 décembre 2026.",
          "[README de Ratica](https://github.com/kaanncavdar/ratica) — installation, besoins, confidentialité, limites connues et licence, consulté le 25 décembre 2026.",
          "[Notes d'architecture](https://github.com/kaanncavdar/ratica/blob/main/docs/ARCHITECTURE.md) — téléchargements du premier lancement, consultées le 25 décembre 2026.",
          "[Version v0.1.4](https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4) — fichiers et notes d'installation, publiée le 1er octobre 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur PDFMathTranslate](/fr/power-local-llm/pdfmathtranslate-review) — PDF scientifiques avec formules et mise en page.",
          "[Avis sur Translate Books with LLMs](/fr/power-local-llm/translate-books-with-llms-review) — livres EPUB, texte et sous-titres avec des modèles locaux ou cloud.",
          "[Avis sur Argos Translate](/fr/power-local-llm/argos-translate-review) — une bibliothèque de traduction hors ligne pour Python et la ligne de commande.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale.",
        ],
      },
    },
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Ratica レビュー：スキャンPDF非対応のオフラインPDF書籍翻訳",
    seoTitle: "Ratica レビュー：スキャンPDF非対応、初回5〜6GB",
    intro: "Ratica は、ローカルAIモデルでPDFの書籍を翻訳し、元のページに訳文を書き戻す、Windows・macOS・Linux向けの無料デスクトップアプリ（AGPL-3.0）です。このレビューは、公式サイト、プロジェクトのREADMEとアーキテクチャ資料、v0.1.4リリースを2026年12月25日に確認した内容に基づいており、PromptQuorumはRaticaをインストールもテストもしていません。",
    metaDescription: "RaticaはローカルのGemmaモデルでPDF書籍をオフライン翻訳しますが、スキャンPDFは非対応で、初回起動時に5〜6GBをダウンロードします。必要環境と制限を解説。",
    twitterDescription: "Ratica レビュー：PDF書籍をオフラインで翻訳しレイアウトを保つ無料アプリ。スキャンページは非対応。必要環境、ダウンロード量、未検証の点。",
    audience: "翻訳したいPDFの書籍があり、Raticaに必要なもの、翻訳できないもの、ダウンロード量、そして速度・品質・プライバシーに関する主張のうち情報源が確認していない点を知りたい読者。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Ratica レビュー",
    targetKeywords: [
      "ratica レビュー",
      "ratica pdf 翻訳",
      "オフライン pdf 書籍 翻訳",
      "pdf 翻訳 レイアウト維持",
      "ローカルAI pdf 翻訳",
      "ratica gemma llama.cpp",
      "スキャン pdf オフライン 翻訳",
    ],
    current_models_mentioned: ["Gemma"],
    current_hardware_mentioned: ["NVIDIA GPU", "Apple Silicon", "AMD GPU", "Intel GPU"],
    leadAnswerBlock: "**Ratica（バージョン0.1.4、ベータ版）は、テキストを含むPDFの書籍を自分のパソコン上で翻訳し、ページのレイアウトを保つ無料アプリです。** **READMEによると、スキャンPDFにはまだ対応していないため、ページ画像で作られた書籍には別のツールが必要です。**",
    quickAnswerTop: {
      ja: {
        question: "Raticaに必要なものは何で、何が翻訳できませんか？",
        answer: "約6GBのディスク空き容量が必要で、実用的な速度にはVRAM 6GB以上のNVIDIAグラフィックスカードか、Apple SiliconのMacが必要です。READMEによると、対応するのはテキストを含むPDFのみで、スキャン画像のページはまだ翻訳されません。",
        bullets: [
          "初回起動時に翻訳エンジンとAIモデルを一度だけダウンロードします（合計約5〜6GB）。",
          "AGPL-3.0で無料。アカウント、サブスクリプション、APIキーは不要です。",
          "プロジェクトによると、6GBの入門クラスのゲーム用グラフィックスカードで200ページの書籍に約30〜45分、グラフィックスカードなしでは数時間かかります。",
          "プロジェクトによると、23言語の間で任意の方向に翻訳できます。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "簡易回答",
        anchor: "quick-answer",
      },
      {
        label: "Raticaをインストールする前に",
        anchor: "before-you-install",
      },
      {
        label: "Raticaとは",
        anchor: "what-is-ratica",
      },
      {
        label: "入手方法",
        anchor: "get-it",
      },
      {
        label: "必要環境",
        anchor: "requirements",
      },
      {
        label: "情報源で確認できた機能",
        anchor: "key-features",
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy",
      },
      {
        label: "こんな人向け",
        anchor: "who-should-use",
      },
      {
        label: "確認できなかったこと",
        anchor: "who-should-not-use",
      },
      {
        label: "競合と代替",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "総評",
        anchor: "verdict",
      },
      {
        label: "情報源",
        anchor: "sources",
      },
      {
        label: "関連記事",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Raticaは、ローカルAIモデルでPDFの書籍を翻訳し、元のページのレイアウトを保つ無料のデスクトップアプリです。",
          },
          {
            type: "plain-terms",
            text: "PDFを開いて翻訳先の言語を選ぶと、作者によれば、書籍をクラウドサービスに送ることなく、元のファイルの隣に翻訳済みPDFとEPUBが書き出されます。",
          },
        ],
        items: [
          "メンテナンス：最新リリースのバージョン0.1.4は2026年10月1日、メインブランチの最新のコード変更は2026年10月7日のもので、放置プロジェクトの警告は該当しません。",
          "モデル：Gemma-4-E4B-it（READMEによるとApache 2.0）を、llama.cpp経由で実行します。",
          "出力：元のレイアウトを保った翻訳済みPDFと、EPUB。",
          "状態：READMEはRaticaをベータ版と呼んでいます。",
          "作者：Kaan Çavdar。サイトにもリポジトリにも、会社、住所、国の記載はありません。",
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは、Raticaのサイト、README、アーキテクチャ資料、リリースページを2026年12月25日に確認した内容に基づいています。PromptQuorumはRaticaをインストール・実行・計測していないため、翻訳品質と速度は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Raticaをインストールする前に",
        content: "**Raticaが翻訳できるのは実際のテキストを含むPDFだけで、初回のダウンロードも大きいので、書籍を始める前にこの2点を確認してください。**",
        items: [
          "見出しに書かれていないこと：[README](https://github.com/kaanncavdar/ratica#known-limitations)によると、スキャンPDF（ページが画像のもの）はまだ翻訳されず、画像内の文字は元の言語のままで、OCRは計画段階にとどまります。",
          "既知の制限：初回起動時にエンジンとモデル（約5〜6GB）をダウンロードし、READMEによればグラフィックスカードなしでも翻訳は動作しますが、数時間かかります。",
          "注意：Windows版インストーラーにはコード署名がないため、「Windows によって PC が保護されました」と表示されることがあります。macOS版はAppleの署名と公証を受けており、READMEはRaticaをベータ版としています。",
          "代替：科学系PDFには[PDFMathTranslate](/ja/power-local-llm/pdfmathtranslate-review)、EPUBやテキストの書籍には[Translate Books with LLMs](/ja/power-local-llm/translate-books-with-llms-review)、オフラインのテキスト翻訳には[Argos Translate](/ja/power-local-llm/argos-translate-review)があります。",
          "このページが加えるもの：制限、必要なハードウェア、ダウンロード量を、それぞれの出典とともに1か所にまとめています。",
        ],
        note: "2026年12月25日に確認。PromptQuorumはRaticaをインストールもテストもしていません。",
      },
      overview: {
        id: "what-is-ratica",
        title: "Raticaとは",
        content: [
          "**Raticaは、PDFの書籍を読み込み、ローカルAIモデルで段落ごとに翻訳し、元のページに訳文を書き戻すデスクトップアプリです。** READMEによると、見出し、リスト、目次、図、色、数式は元の位置に残り、電子書籍リーダー向けのEPUBも書き出されます。公開しているのはKaan Çavdar氏で、サイトは[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)、コードは[kaanncavdar/ratica](https://github.com/kaanncavdar/ratica)にあります。",
          "モデルは[Gemma-4-E4B-it](https://huggingface.co/google/gemma-4-E4B-it)（READMEによるとApache 2.0ライセンス）で、[llama.cpp](https://github.com/ggml-org/llama.cpp)経由で実行されます。プロジェクトは、複数のオープンモデルを比較してこのモデルを選んだと述べ、比較用スクリプトをbenchフォルダーで公開していますが、PromptQuorumはそれらを実行していません。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: ["**Raticaは、GitHubのリリースページから無料でダウンロードでき、OSごとに1つのファイルがあります。**"],
        columns: ["項目", "入手方法"],
        rows: [
          {
            "項目": "Windows 10/11",
            "入手方法": "[Ratica-0.1.4-Windows-Setup.exe](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Windows-Setup.exe)（インストーラーはコード署名なし）",
          },
          {
            "項目": "Mac（Apple Silicon）",
            "入手方法": "[Ratica-0.1.4-macOS-AppleSilicon.dmg](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-macOS-AppleSilicon.dmg)（署名・公証済み）",
          },
          {
            "項目": "Linux（x64）",
            "入手方法": "[Ratica-0.1.4-Linux-x64.tar.gz](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Linux-x64.tar.gz)（展開してRatica/Raticaを実行）",
          },
          {
            "項目": "価格",
            "入手方法": "無料。アカウント、サブスクリプション、APIキーは不要",
          },
          {
            "項目": "公式サイト",
            "入手方法": "[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)",
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "プライバシーポリシーのページは見つからず。READMEに短いプライバシーの節あり",
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/kaanncavdar/ratica](https://github.com/kaanncavdar/ratica)（AGPL-3.0）",
          },
        ],
        note: "確認したバージョン：0.1.4。GitHubのリリースページによると2026年10月1日公開です。2026年10月7日までのメインブランチの変更は、このリリースに含まれていません。インストーラーにはアプリ本体のみが含まれ、翻訳エンジンとモデルは初回起動時にダウンロードされます。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要環境",
        content: [
          "**Raticaには約6GBのディスク空き容量が必要で、実用的な速度にはVRAM 6GB以上のNVIDIAグラフィックスカードか、Apple SiliconのMacが必要です。**",
        ],
        columns: ["項目", "情報源の記載"],
        rows: [
          {
            "項目": "OS",
            "情報源の記載": "Windows 10/11、Apple Silicon（M1以降）上のmacOS 12以降、Linux x64",
          },
          {
            "項目": "NVIDIAグラフィックスカード",
            "情報源の記載": "6GB以上を推奨（CUDA）",
          },
          {
            "項目": "Apple Silicon搭載Mac",
            "情報源の記載": "対応（Metal）",
          },
          {
            "項目": "AMDまたはIntelのグラフィックスカード",
            "情報源の記載": "動作するはず（Vulkan）だが、未検証",
          },
          {
            "項目": "グラフィックスカードなし",
            "情報源の記載": "動作するが遅く、1冊に数時間",
          },
          {
            "項目": "ディスク容量",
            "情報源の記載": "エンジンとモデル用に約6GBの空き",
          },
          {
            "項目": "速度",
            "情報源の記載": "6GBの入門クラスのゲーム用グラフィックスカードで、200ページの書籍に約30〜45分",
          },
          {
            "項目": "インターネット",
            "情報源の記載": "初回起動時のダウンロードに1回だけ必要",
          },
        ],
        note: "速度の数値はプロジェクト自身のもので、PromptQuorumは検証していません。情報源にRAMの要件は記載されていません。",
      },
      features: {
        id: "key-features",
        title: "情報源で確認できた機能",
        content: ["**以下はすべてRaticaのサイトまたはREADMEの記載で、いずれもテストしていません。**"],
        items: [
          "**レイアウトを保持。** 各段落は元のページ上の専用の枠で翻訳され、画像、表、グラフ、色、ページ番号は元の位置に残ります。訳文が長い場合は、文字を小さくする前に隣の空きスペースを使います。",
          "**23言語。** 23言語の間で任意の方向に翻訳でき、書籍の言語は自動的に判別されます。",
          "**コード、数式、URLはそのまま。** 元のまま残されるため、数式の中の文は元の言語のままです。",
          "**一時停止と再開。** 進行状況は保存され、スリープやアプリ終了後も翻訳を再開でき、開始前に所要時間の見積もりが表示されます。",
          "**EPUB出力。** スマートフォンや電子書籍リーダー向けのリフロー型EPUBが、翻訳済みPDFの隣に書き出されます。",
          "**コマンドライン。** `ratica translate book.pdf --to ja`でターミナルから翻訳できます。選んだ名前を変更しないオプションと、レイアウトを保たず新しいPDFを組み直すリフローモードもあります。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**READMEによると、処理はすべてお使いのパソコン上で行われ、Raticaがオンラインになるのは初回起動時にエンジンとモデルをダウンロードするときだけで、ファイルやテキストをアップロードすることはないとされています。** アーキテクチャ資料には、モデルのダウンロードはSHA-256で固定され再開でき、NVIDIA搭載機では約370MBのCUDAランタイムも追加でダウンロードされると記載されています。",
        ],
        callouts: [
          {
            type: "note",
            text: "これは作者の説明であり、監査の結果ではありません。PromptQuorumはアプリの通信を調べておらず、プライバシーポリシーのページ、運営者情報、会社名は見つかりませんでした。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "こんな人向け",
        items: [
          "**テキストを含むPDFの書籍を持つ読者**（教科書、マニュアル、小説など）で、レイアウトを保ったまま別の言語で読みたい人。",
          "**VRAM 6GB以上のNVIDIAカードまたはApple SiliconのMacを持つ人**で、書籍をアップロードせずに翻訳したい人。",
          "**ベータ版を受け入れられる人**で、GitHubで問題を報告できる人。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "確認できなかったこと",
        items: [
          "**翻訳品質。** プロジェクトは自らモデルを比較しましたが、PromptQuorumはページを翻訳しておらず、どの言語の組み合わせでも品質は未確認です。",
          "**速度。** 30〜45分という数値はプロジェクトのもので、1種類のグラフィックスカードの場合です。",
          "**AMD、Intel、CPUのみでの利用。** READMEはAMDとIntelの対応が未検証だと自ら述べています。",
          "**通信とプライバシーの説明。** ソースコードや通信内容とは照合していません。",
          "**作者の詳細。** 会社、住所、プライバシーポリシーのページは見つかりませんでした。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: ["アプリ", "対応", "価格／ライセンス", "主な違い"],
        rows: [
          {
            "アプリ": "[PDFMathTranslate](/ja/power-local-llm/pdfmathtranslate-review)",
            "対応": "Windows、Mac、Linux、セルフホスト、Web",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "科学系PDFの数式とレイアウトを保持。既定の翻訳サービスはクラウド型で、Ollama経由のローカルモデルも利用可能",
          },
          {
            "アプリ": "[Translate Books with LLMs](/ja/power-local-llm/translate-books-with-llms-review)",
            "対応": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "EPUB・TXT・SRTの書籍を、ローカルのOllamaモデルまたはクラウドモデルで翻訳し、中断した位置から再開",
          },
          {
            "アプリ": "[Argos Translate](/ja/power-local-llm/argos-translate-review)",
            "対応": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Pythonとコマンドライン向けのオフライン翻訳ライブラリで、言語パッケージをダウンロードして使用",
          },
        ],
        note: "選ぶ前に、各アプリのページで現在の価格、ライセンス、対応プラットフォームを比較してください。いずれもRaticaとの比較テストは行っていません。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Raticaが使うディスク容量を空けるには？",
            a: "ウィンドウにダウンロード済みのエンジンとモデルの容量が表示され、削除ボタンがあります。Windowsのアンインストーラーは、それらも削除するか確認します。macOSとLinuxでは、READMEに記載のデータフォルダーを削除できます。翻訳済みの書籍はPDFの隣に残ります。",
          },
          {
            q: "ターミナルやソースコードから実行できますか？",
            a: "はい。READMEには`ratica translate`、`ratica setup`、`ratica info`が記載されており、ソースコード版はstart.bat、start.command、./start.shで起動し、最初にuvをインストールします。",
          },
          {
            q: "訳文がページに収まらないときはどうなりますか？",
            a: "READMEによると、読める大きさで収まらないテキストは原文のままになり、複数の書式が混在する段落は、その段落の主な書式が使われます。",
          },
          {
            q: "Raticaは誰が作っていて、問題はどこに報告しますか？",
            a: "サイトにはKaan Çavdar氏の名前があります。不具合やハードウェアの報告は[GitHubのIssue](https://github.com/kaanncavdar/ratica/issues)へ。READMEは、AMD、Intel、Appleのグラフィックスハードウェアからの報告を特に求めています。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Raticaは、ローカルのGemmaモデルとレイアウトを保つPDF処理を、Windows・macOS・Linux向けのインストーラーにまとめた、新しい無料アプリで、READMEは自らの制限を率直に記載しています。一方で、ベータ版であること、スキャンPDFを翻訳しないこと、初回起動で約5〜6GBをダウンロードすること、グラフィックスカードなしでは数時間かかること、そして速度・品質・プライバシーの主張をPromptQuorumが一切テストしていないことが挙げられます。テキストを含むPDFの書籍と、VRAM 6GB以上のNVIDIAカードまたはApple SiliconのMacを持つ読者に向いています。スキャンした書籍や古いパソコンを使う場合は、まず上記の代替を確認してください。",
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Ratica公式サイト](https://ratica.kaancavdar.com/) — 製品説明、必要環境、制限、対応言語。2026年12月25日に確認。",
          "[Ratica README](https://github.com/kaanncavdar/ratica) — インストール、必要環境、プライバシー、既知の制限、ライセンス。2026年12月25日に確認。",
          "[アーキテクチャ資料](https://github.com/kaanncavdar/ratica/blob/main/docs/ARCHITECTURE.md) — 初回起動時のダウンロード。2026年12月25日に確認。",
          "[リリースv0.1.4](https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4) — 配布ファイルとインストール手順。2026年10月1日公開。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[PDFMathTranslateのレビュー](/ja/power-local-llm/pdfmathtranslate-review) — 数式とレイアウトを含む科学系PDF。",
          "[Translate Books with LLMsのレビュー](/ja/power-local-llm/translate-books-with-llms-review) — ローカルまたはクラウドのモデルで翻訳するEPUB・テキスト・字幕の書籍。",
          "[Argos Translateのレビュー](/ja/power-local-llm/argos-translate-review) — Pythonとコマンドライン向けのオフライン翻訳ライブラリ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。",
        ],
      },
    },
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Análise do Ratica: tradutor offline de livros PDF, ainda sem escaneados",
    seoTitle: "Análise do Ratica: sem PDF escaneado, 5 a 6 GB no início",
    intro: "O Ratica é um aplicativo de desktop gratuito (AGPL-3.0) para Windows, macOS e Linux que traduz livros em PDF com um modelo de IA local e grava a tradução nas páginas originais. Esta análise se baseia no site oficial, no README e nas notas de arquitetura do projeto e na versão v0.1.4, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Ratica.",
    metaDescription: "O Ratica traduz livros PDF offline com um modelo Gemma local, mas não PDFs escaneados, e baixa de 5 a 6 GB na primeira abertura. Requisitos e limites.",
    twitterDescription: "Análise do Ratica: app gratuito que traduz livros PDF offline e mantém o layout, mas não páginas escaneadas. O que exige, o que baixa e o que não foi verificado.",
    audience: "Leitores com um livro em PDF para traduzir que querem saber o que o Ratica exige, o que ele não consegue traduzir, o que baixa e quais afirmações sobre velocidade, qualidade e privacidade as fontes deixam sem confirmação.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise Ratica",
    targetKeywords: [
      "análise ratica",
      "ratica tradutor pdf",
      "tradutor offline de livro pdf",
      "traduzir pdf mantendo o layout",
      "tradução de pdf com ia local",
      "ratica gemma llama.cpp",
      "traduzir pdf escaneado offline",
    ],
    current_models_mentioned: ["Gemma"],
    current_hardware_mentioned: ["NVIDIA GPU", "Apple Silicon", "AMD GPU", "Intel GPU"],
    leadAnswerBlock: "**O Ratica (versão 0.1.4, beta) é um app gratuito que traduz livros em PDF com texto no seu próprio computador e mantém o layout das páginas.** **Segundo o README, ele ainda não traduz PDFs escaneados; um livro feito de imagens de página precisa de outra ferramenta.**",
    quickAnswerTop: {
      pt: {
        question: "O que o Ratica exige e o que ele não consegue traduzir?",
        answer: "Ele exige cerca de 6 GB de espaço livre em disco e, para uma velocidade razoável, uma placa de vídeo NVIDIA com 6 GB ou mais ou um Mac com Apple Silicon. O README diz que só funciona com PDFs com texto: páginas que são imagens escaneadas ainda não são traduzidas.",
        bullets: [
          "A primeira abertura baixa uma única vez o mecanismo de tradução e o modelo de IA, cerca de 5 a 6 GB.",
          "Uso gratuito sob a licença AGPL-3.0, sem conta, assinatura ou chave de API.",
          "O projeto indica cerca de 30 a 45 minutos para um livro de 200 páginas em uma placa de vídeo gamer básica de 6 GB e muitas horas sem placa de vídeo.",
          "Segundo o projeto, traduz em qualquer direção entre 23 idiomas.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar o Ratica",
        anchor: "before-you-install",
      },
      {
        label: "O que é o Ratica?",
        anchor: "what-is-ratica",
      },
      {
        label: "Como obter",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Recursos confirmados pelas fontes",
        anchor: "key-features",
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy",
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use",
      },
      {
        label: "O que não conseguimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Ratica é um app de desktop gratuito que traduz livros em PDF com um modelo de IA local e mantém o layout das páginas originais.",
          },
          {
            type: "plain-terms",
            text: "Você abre um PDF, escolhe o idioma de destino e, segundo o criador, o app grava um PDF traduzido e um EPUB ao lado do original sem enviar o livro a um serviço na nuvem.",
          },
        ],
        items: [
          "Manutenção: a versão mais recente, a 0.1.4, é de 1º de outubro de 2026 e a alteração de código mais recente no ramo principal é de 7 de outubro de 2026, então não há aviso de projeto abandonado.",
          "Modelo: Gemma-4-E4B-it (Apache 2.0, segundo o README), executado pelo llama.cpp.",
          "Saída: um PDF traduzido no layout original, além de um EPUB.",
          "Status: o README chama o Ratica de beta.",
          "Criador: Kaan Çavdar; nem o site nem o repositório citam empresa, endereço ou país.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia no site do Ratica, no README, nas notas de arquitetura e na página da versão, consultados em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Ratica, então a qualidade da tradução e a velocidade não são avaliadas.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Ratica",
        content: "**O Ratica só traduz PDFs com texto de verdade e exige um download inicial grande; confira os dois pontos antes de começar um livro.**",
        items: [
          "O que o título não diz: segundo o [README](https://github.com/kaanncavdar/ratica#known-limitations), PDFs escaneados (páginas que são imagens) ainda não são traduzidos, o texto dentro de imagens fica no idioma original e o OCR é apenas planejado.",
          "Limites conhecidos: a primeira abertura baixa o mecanismo e o modelo, cerca de 5 a 6 GB, e o README diz que traduzir sem placa de vídeo funciona, mas leva muitas horas.",
          "Cuidado: o instalador do Windows não tem assinatura de código, então o Windows pode mostrar «O Windows protegeu o computador»; o app para macOS é assinado e notarizado pela Apple, e o README chama o Ratica de beta.",
          "Alternativas: [PDFMathTranslate](/pt/power-local-llm/pdfmathtranslate-review) para PDFs científicos, [Translate Books with LLMs](/pt/power-local-llm/translate-books-with-llms-review) para livros EPUB e de texto ou [Argos Translate](/pt/power-local-llm/argos-translate-review) para tradução de texto offline.",
          "O que esta página acrescenta: os limites, o hardware e o tamanho do download em um só lugar, cada um com sua fonte.",
        ],
        note: "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Ratica.",
      },
      overview: {
        id: "what-is-ratica",
        title: "O que é o Ratica?",
        content: [
          "**O Ratica é um app de desktop que lê um livro em PDF, o traduz parágrafo por parágrafo com um modelo de IA local e grava a tradução nas páginas originais.** Segundo o README, títulos, listas, sumários, figuras, cores e fórmulas ficam onde estavam, e ele também gera um EPUB para leitores digitais. É publicado por Kaan Çavdar em [ratica.kaancavdar.com](https://ratica.kaancavdar.com/), com o código em [kaanncavdar/ratica](https://github.com/kaanncavdar/ratica).",
          "O modelo é o [Gemma-4-E4B-it](https://huggingface.co/google/gemma-4-E4B-it), que o README indica sob a licença Apache 2.0, executado pelo [llama.cpp](https://github.com/ggml-org/llama.cpp). O projeto diz que escolheu o modelo depois de comparar vários modelos abertos e publica seus scripts de comparação em uma pasta bench; a PromptQuorum não os executou.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Ratica é um download gratuito da página de versões do GitHub, com um arquivo por sistema operacional.**",
        ],
        columns: ["Opção", "Como obter"],
        rows: [
          {
            "Opção": "Windows 10/11",
            "Como obter": "[Ratica-0.1.4-Windows-Setup.exe](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Windows-Setup.exe), instalador sem assinatura de código",
          },
          {
            "Opção": "Mac, Apple Silicon",
            "Como obter": "[Ratica-0.1.4-macOS-AppleSilicon.dmg](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-macOS-AppleSilicon.dmg), assinado e notarizado",
          },
          {
            "Opção": "Linux, x64",
            "Como obter": "[Ratica-0.1.4-Linux-x64.tar.gz](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Linux-x64.tar.gz), descompactar e executar Ratica/Ratica",
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; sem conta, assinatura ou chave de API",
          },
          {
            "Opção": "Site",
            "Como obter": "[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)",
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma página de política de privacidade encontrada; o README tem uma seção curta sobre privacidade",
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/kaanncavdar/ratica](https://github.com/kaanncavdar/ratica) (AGPL-3.0)",
          },
        ],
        note: "Versão analisada: 0.1.4, publicada em 1º de outubro de 2026 segundo a página de versão do GitHub. As alterações no ramo principal até 7 de outubro de 2026 não estão nessa versão. Os instaladores contêm só o app; o mecanismo de tradução e o modelo são baixados na primeira abertura.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O Ratica exige cerca de 6 GB de espaço livre em disco e, para uma velocidade utilizável, uma placa de vídeo NVIDIA com 6 GB ou mais ou um Mac com Apple Silicon.**",
        ],
        columns: ["Item", "O que dizem as fontes"],
        rows: [
          {
            Item: "Sistema operacional",
            "O que dizem as fontes": "Windows 10/11, macOS 12 ou mais recente em Apple Silicon (M1 ou mais recente), Linux x64",
          },
          {
            Item: "Placa de vídeo NVIDIA",
            "O que dizem as fontes": "Recomendados 6 GB ou mais (CUDA)",
          },
          {
            Item: "Mac com Apple Silicon",
            "O que dizem as fontes": "Compatível (Metal)",
          },
          {
            Item: "Placa de vídeo AMD ou Intel",
            "O que dizem as fontes": "Deve funcionar (Vulkan), ainda não testado",
          },
          {
            Item: "Sem placa de vídeo",
            "O que dizem as fontes": "Funciona, mas lento: muitas horas por livro",
          },
          {
            Item: "Espaço em disco",
            "O que dizem as fontes": "Cerca de 6 GB livres para o mecanismo e o modelo",
          },
          {
            Item: "Velocidade",
            "O que dizem as fontes": "Cerca de 30 a 45 minutos para um livro de 200 páginas em uma placa gamer básica de 6 GB",
          },
          {
            Item: "Internet",
            "O que dizem as fontes": "Necessária uma vez, para o download da primeira abertura",
          },
        ],
        note: "O número de velocidade é do próprio projeto e não foi testado pela PromptQuorum. As fontes não informam requisito de RAM.",
      },
      features: {
        id: "key-features",
        title: "Recursos confirmados pelas fontes",
        content: ["**Tudo abaixo vem do site do Ratica ou do README; nada foi testado.**"],
        items: [
          "**Layout mantido.** Cada parágrafo é traduzido em sua própria caixa na página original, com imagens, tabelas, gráficos, cores e números de página no lugar; traduções mais longas usam primeiro o espaço livre ao lado antes de reduzir o texto.",
          "**23 idiomas.** Tradução em qualquer direção entre 23 idiomas, com o idioma do livro reconhecido automaticamente.",
          "**Código, fórmulas e URLs intactos.** Ficam exatamente como estão, então uma frase dentro de uma fórmula permanece no idioma original.",
          "**Pausar e retomar.** O progresso é salvo, a tradução continua após a suspensão ou o fechamento do app e uma estimativa de tempo aparece antes de começar.",
          "**Saída em EPUB.** Um EPUB adaptável para celulares e leitores digitais é gravado ao lado do PDF traduzido.",
          "**Linha de comando.** `ratica translate book.pdf --to pt` traduz a partir de um terminal; uma opção mantém nomes escolhidos sem alteração e um modo de refluxo compõe um PDF novo em vez de manter o layout.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O README diz que tudo roda no seu computador e que o Ratica só se conecta à internet para baixar o mecanismo e o modelo na primeira abertura; afirma que nunca envia seus arquivos ou textos.** As notas de arquitetura acrescentam que o download do modelo é fixado por SHA-256 e pode ser retomado, e que máquinas NVIDIA também baixam um runtime CUDA de cerca de 370 MB.",
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do criador, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do app e não encontrou página de política de privacidade, aviso legal nem nome de empresa.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Leitores com um livro em PDF com texto** (didático, manual, romance) que o querem em outro idioma com o layout intacto.",
          "**Donos de uma placa NVIDIA de 6 GB ou mais ou de um Mac com Apple Silicon** que querem traduzir sem enviar o livro.",
          "**Quem aceita uma beta** e está disposto a relatar problemas no GitHub.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que não conseguimos verificar",
        items: [
          "**Qualidade da tradução.** O projeto comparou modelos por conta própria; a PromptQuorum não traduziu nenhuma página, então a qualidade em qualquer par de idiomas não foi verificada.",
          "**Velocidade.** O número de 30 a 45 minutos é do projeto e vale para um tipo de placa de vídeo.",
          "**AMD, Intel e uso só com CPU.** O próprio README diz que o suporte a AMD e Intel não foi testado.",
          "**Declarações sobre rede e privacidade.** Não conferidas com o código-fonte nem com o tráfego de rede.",
          "**Dados do criador.** Nenhuma empresa, endereço ou página de política de privacidade foi encontrada.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: ["App", "Plataformas", "Preço / licença", "Principal diferença"],
        rows: [
          {
            App: "[PDFMathTranslate](/pt/power-local-llm/pdfmathtranslate-review)",
            Plataformas: "Windows, Mac, Linux, auto-hospedado, web",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Mantém fórmulas e layout de PDFs científicos; o serviço de tradução padrão é na nuvem, com modelos locais possíveis via Ollama",
          },
          {
            App: "[Translate Books with LLMs](/pt/power-local-llm/translate-books-with-llms-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Traduz livros EPUB, TXT e SRT com um modelo local do Ollama ou modelos na nuvem e retoma de onde parou",
          },
          {
            App: "[Argos Translate](/pt/power-local-llm/argos-translate-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Biblioteca de tradução offline para Python e linha de comando com pacotes de idioma baixáveis",
          },
        ],
        note: "Compare preço, licença e plataformas atuais na página de cada app antes de escolher; nenhum deles foi testado contra o Ratica.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Como libero o espaço em disco usado pelo Ratica?",
            a: "A janela mostra quanto o mecanismo e o modelo baixados ocupam e tem um botão de apagar; o desinstalador do Windows pergunta se deve removê-los também, e no macOS e no Linux dá para apagar a pasta de dados indicada no README. Os livros traduzidos ficam ao lado dos seus PDFs.",
          },
          {
            q: "Posso executá-lo pelo terminal ou pelo código-fonte?",
            a: "Sim. O README documenta `ratica translate`, `ratica setup` e `ratica info`, e um download do código-fonte começa com start.bat, start.command ou ./start.sh, que instala o uv primeiro.",
          },
          {
            q: "O que acontece quando a tradução não cabe na página?",
            a: "Segundo o README, o texto que não cabe no lugar em tamanho legível mantém o original, e um parágrafo com estilos mistos adota o estilo principal do parágrafo.",
          },
          {
            q: "Quem faz o Ratica e onde relato problemas?",
            a: "O site atribui o Ratica a Kaan Çavdar. Erros e relatórios de hardware vão para o [rastreador de issues do GitHub](https://github.com/kaanncavdar/ratica/issues); o README pede em especial relatos de hardware gráfico AMD, Intel e Apple.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Ratica é um app jovem e gratuito que reúne um modelo Gemma local e um fluxo de PDF que mantém o layout em instaladores para Windows, macOS e Linux, e seu README mostra com clareza os próprios limites. Em contrapartida: é uma beta, não traduz PDFs escaneados, a primeira abertura baixa cerca de 5 a 6 GB, traduzir sem placa de vídeo leva muitas horas e a PromptQuorum não testou nenhuma das afirmações de velocidade, qualidade ou privacidade. Serve para leitores com um livro em PDF com texto e uma placa NVIDIA de 6 GB ou mais ou um Mac com Apple Silicon; quem tem livros escaneados ou um computador mais antigo deve olhar antes as alternativas acima.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Ratica](https://ratica.kaancavdar.com/) — descrição do produto, requisitos, limitações e idiomas, consultado em 25 de dezembro de 2026.",
          "[README do Ratica](https://github.com/kaanncavdar/ratica) — instalação, requisitos, privacidade, limitações conhecidas e licença, consultado em 25 de dezembro de 2026.",
          "[Notas de arquitetura](https://github.com/kaanncavdar/ratica/blob/main/docs/ARCHITECTURE.md) — downloads da primeira abertura, consultadas em 25 de dezembro de 2026.",
          "[Versão v0.1.4](https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4) — arquivos e notas de instalação, publicada em 1º de outubro de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do PDFMathTranslate](/pt/power-local-llm/pdfmathtranslate-review) — PDFs científicos com fórmulas e layout.",
          "[Análise do Translate Books with LLMs](/pt/power-local-llm/translate-books-with-llms-review) — livros EPUB, de texto e de legendas com modelos locais ou na nuvem.",
          "[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) — uma biblioteca de tradução offline para Python e linha de comando.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
        ],
      },
    },
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Ratica: مترجم كتب PDF دون اتصال، بلا دعم للمسح الضوئي بعد",
    seoTitle: "مراجعة Ratica: لا يدعم PDF الممسوح، تنزيل 5-6 جيجابايت",
    intro: "Ratica تطبيق مكتبي مجاني (AGPL-3.0) لأنظمة Windows وmacOS وLinux، يترجم كتب PDF بنموذج ذكاء اصطناعي محلي ويكتب الترجمة داخل الصفحات الأصلية. تعتمد هذه المراجعة على الموقع الرسمي وملف README وملاحظات البنية للمشروع وإصدار v0.1.4، وقد اطلعنا عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Ratica ولم تختبره.",
    metaDescription: "يترجم Ratica كتب PDF دون اتصال بنموذج Gemma محلي، لكنه لا يترجم ملفات PDF الممسوحة ضوئيًا، وينزّل 5 إلى 6 جيجابايت عند أول تشغيل. المتطلبات والحدود.",
    twitterDescription: "مراجعة Ratica: تطبيق مجاني يترجم كتب PDF دون اتصال ويحافظ على التنسيق، لكنه لا يترجم الصفحات الممسوحة ضوئيًا. المتطلبات والتنزيل وما لم يُتحقق منه.",
    audience: "قرّاء لديهم كتاب PDF يريدون ترجمته ويرغبون في معرفة ما يحتاجه Ratica وما لا يستطيع ترجمته وما ينزّله، وأي ادعاءات عن السرعة والجودة والخصوصية لم تؤكدها المصادر.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Ratica",
    targetKeywords: [
      "مراجعة ratica",
      "ratica مترجم pdf",
      "مترجم كتب pdf دون اتصال",
      "ترجمة pdf مع الحفاظ على التنسيق",
      "ترجمة pdf بذكاء اصطناعي محلي",
      "ratica gemma llama.cpp",
      "ترجمة pdf ممسوح ضوئيًا دون اتصال",
    ],
    current_models_mentioned: ["Gemma"],
    current_hardware_mentioned: ["NVIDIA GPU", "Apple Silicon", "AMD GPU", "Intel GPU"],
    leadAnswerBlock: "**Ratica (الإصدار 0.1.4، تجريبي) تطبيق مجاني يترجم كتب PDF التي تحتوي على نص على حاسوبك الشخصي ويحافظ على تنسيق الصفحات.** **بحسب ملف README لا يترجم التطبيق ملفات PDF الممسوحة ضوئيًا بعد، لذا يحتاج الكتاب المكوَّن من صور صفحات إلى أداة أخرى.**",
    quickAnswerTop: {
      ar: {
        question: "ماذا يحتاج Ratica، وما الذي لا يستطيع ترجمته؟",
        answer: "يحتاج نحو 6 جيجابايت من المساحة الحرة على القرص، ولسرعة معقولة بطاقة رسوميات NVIDIA بذاكرة 6 جيجابايت أو أكثر أو جهاز Mac بمعالج Apple Silicon. يذكر README أنه يعمل مع ملفات PDF النصية فقط: الصفحات التي هي صور ممسوحة ضوئيًا لا تُترجم بعد.",
        bullets: [
          "يحمّل التشغيل الأول محرك الترجمة ونموذج الذكاء الاصطناعي مرة واحدة، بحجم إجمالي نحو 5 إلى 6 جيجابايت.",
          "مجاني بترخيص AGPL-3.0، دون حساب أو اشتراك أو مفتاح API.",
          "يذكر المشروع نحو 30 إلى 45 دقيقة لكتاب من 200 صفحة على بطاقة ألعاب مبتدئة بذاكرة 6 جيجابايت، وساعات طويلة دون بطاقة رسوميات.",
          "بحسب المشروع يترجم في أي اتجاه بين 23 لغة.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer",
      },
      {
        label: "قبل تثبيت Ratica",
        anchor: "before-you-install",
      },
      {
        label: "ما هو Ratica؟",
        anchor: "what-is-ratica",
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it",
      },
      {
        label: "المتطلبات",
        anchor: "requirements",
      },
      {
        label: "الميزات التي أكدتها المصادر",
        anchor: "key-features",
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy",
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use",
      },
      {
        label: "ما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use",
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives",
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq",
      },
      {
        label: "الخلاصة",
        anchor: "verdict",
      },
      {
        label: "المصادر",
        anchor: "sources",
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ratica تطبيق مكتبي مجاني يترجم كتب PDF بنموذج ذكاء اصطناعي محلي ويحافظ على تنسيق الصفحات الأصلية.",
          },
          {
            type: "plain-terms",
            text: "تفتح ملف PDF وتختار لغة الهدف، ثم يكتب التطبيق، بحسب صانعه، ملف PDF مترجمًا وملف EPUB بجوار الأصل دون إرسال الكتاب إلى خدمة سحابية.",
          },
        ],
        items: [
          "الصيانة: أحدث إصدار، 0.1.4، صدر في 1 أكتوبر 2026، وأحدث تغيير في الشيفرة على الفرع الرئيسي بتاريخ 7 أكتوبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "النموذج: Gemma-4-E4B-it (بترخيص Apache 2.0 بحسب README)، يعمل عبر llama.cpp.",
          "المخرجات: ملف PDF مترجم بالتنسيق الأصلي، إضافة إلى ملف EPUB.",
          "الحالة: يصف README تطبيق Ratica بأنه تجريبي.",
          "الصانع: Kaan Çavdar؛ لا يذكر الموقع ولا المستودع شركة أو عنوانًا أو بلدًا.",
        ],
        callouts: [
          {
            type: "note",
            text: "تعتمد هذه المراجعة على موقع Ratica وملف README وملاحظات البنية وصفحة الإصدار، وقد اطلعنا عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Ratica ولم تشغّله ولم تقِس أداءه، لذلك لا تُقيَّم جودة الترجمة ولا السرعة.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Ratica",
        content: "**يترجم Ratica ملفات PDF التي تحتوي على نص حقيقي فقط ويتطلب تنزيلًا أوليًا كبيرًا، فتحقق من الأمرين قبل أن تبدأ كتابًا.**",
        items: [
          "ما لا يقوله العنوان: بحسب [README](https://github.com/kaanncavdar/ratica#known-limitations) لا تُترجم ملفات PDF الممسوحة ضوئيًا (الصفحات التي هي صور) بعد، ويبقى النص داخل الصور بلغته الأصلية، والتعرف الضوئي على الحروف (OCR) مجرد خطة.",
          "حدود معروفة: ينزّل التشغيل الأول المحرك والنموذج بنحو 5 إلى 6 جيجابايت، ويذكر README أن الترجمة دون بطاقة رسوميات تعمل لكنها تستغرق ساعات طويلة.",
          "احذر: مثبّت Windows غير موقّع رقميًا، لذا قد يعرض Windows رسالة «Windows protected your PC»؛ أما تطبيق macOS فموقّع وموثَّق من Apple، ويصف README تطبيق Ratica بأنه تجريبي.",
          "البدائل: [PDFMathTranslate](/ar/power-local-llm/pdfmathtranslate-review) لملفات PDF العلمية، و[Translate Books with LLMs](/ar/power-local-llm/translate-books-with-llms-review) لكتب EPUB والنصوص، أو [Argos Translate](/ar/power-local-llm/argos-translate-review) لترجمة النصوص دون اتصال.",
          "ما تضيفه هذه الصفحة: الحدود والعتاد وحجم التنزيل في مكان واحد، لكل منها مصدره.",
        ],
        note: "اطلعنا عليه في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Ratica ولم تختبره.",
      },
      overview: {
        id: "what-is-ratica",
        title: "ما هو Ratica؟",
        content: [
          "**Ratica تطبيق مكتبي يقرأ كتاب PDF ويترجمه فقرة فقرة بنموذج ذكاء اصطناعي محلي ثم يكتب الترجمة داخل الصفحات الأصلية.** بحسب README تبقى العناوين والقوائم وفهارس المحتويات والأشكال والألوان والمعادلات في أماكنها، كما ينتج ملف EPUB لقارئات الكتب الإلكترونية. ينشره Kaan Çavdar على [ratica.kaancavdar.com](https://ratica.kaancavdar.com/)، والشيفرة في [kaanncavdar/ratica](https://github.com/kaanncavdar/ratica).",
          "النموذج هو [Gemma-4-E4B-it](https://huggingface.co/google/gemma-4-E4B-it) الذي يذكر README أنه بترخيص Apache 2.0، ويعمل عبر [llama.cpp](https://github.com/ggml-org/llama.cpp). يقول المشروع إنه اختار النموذج بعد مقارنة عدة نماذج مفتوحة وينشر نصوص المقارنة في مجلد bench؛ ولم تشغّلها PromptQuorum.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**يُنزَّل Ratica مجانًا من صفحة الإصدارات على GitHub، بملف واحد لكل نظام تشغيل.**",
        ],
        columns: ["الخيار", "كيفية الحصول عليه"],
        rows: [
          {
            "الخيار": "Windows 10/11",
            "كيفية الحصول عليه": "[Ratica-0.1.4-Windows-Setup.exe](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Windows-Setup.exe)، المثبّت غير موقّع رقميًا",
          },
          {
            "الخيار": "Mac بمعالج Apple Silicon",
            "كيفية الحصول عليه": "[Ratica-0.1.4-macOS-AppleSilicon.dmg](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-macOS-AppleSilicon.dmg)، موقّع وموثَّق",
          },
          {
            "الخيار": "Linux بمعمارية x64",
            "كيفية الحصول عليه": "[Ratica-0.1.4-Linux-x64.tar.gz](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Linux-x64.tar.gz)، فك الضغط ثم شغّل Ratica/Ratica",
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني؛ دون حساب أو اشتراك أو مفتاح API",
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)",
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "لم نجد صفحة لسياسة الخصوصية؛ في README قسم قصير عن الخصوصية",
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/kaanncavdar/ratica](https://github.com/kaanncavdar/ratica) (AGPL-3.0)",
          },
        ],
        note: "الإصدار الذي اطلعنا عليه: 0.1.4، صدر في 1 أكتوبر 2026 بحسب صفحة الإصدار على GitHub. التغييرات على الفرع الرئيسي حتى 7 أكتوبر 2026 ليست في هذا الإصدار. تحتوي المثبّتات على التطبيق وحده؛ أما محرك الترجمة والنموذج فيُنزَّلان عند أول تشغيل.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يحتاج Ratica نحو 6 جيجابايت من المساحة الحرة على القرص، ولسرعة مقبولة بطاقة رسوميات NVIDIA بذاكرة 6 جيجابايت أو أكثر أو جهاز Mac بمعالج Apple Silicon.**",
        ],
        columns: ["البند", "ما تقوله المصادر"],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Windows 10/11، وmacOS 12 أو أحدث على Apple Silicon (M1 أو أحدث)، وLinux x64",
          },
          {
            "البند": "بطاقة رسوميات NVIDIA",
            "ما تقوله المصادر": "يُنصح بـ 6 جيجابايت أو أكثر (CUDA)",
          },
          {
            "البند": "Mac بمعالج Apple Silicon",
            "ما تقوله المصادر": "مدعوم (Metal)",
          },
          {
            "البند": "بطاقة رسوميات AMD أو Intel",
            "ما تقوله المصادر": "يُفترض أن تعمل (Vulkan)، لم تُختبر بعد",
          },
          {
            "البند": "دون بطاقة رسوميات",
            "ما تقوله المصادر": "يعمل لكن ببطء: ساعات طويلة لكل كتاب",
          },
          {
            "البند": "مساحة القرص",
            "ما تقوله المصادر": "نحو 6 جيجابايت حرة للمحرك والنموذج",
          },
          {
            "البند": "السرعة",
            "ما تقوله المصادر": "نحو 30 إلى 45 دقيقة لكتاب من 200 صفحة على بطاقة ألعاب مبتدئة بذاكرة 6 جيجابايت",
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "مطلوب مرة واحدة لتنزيل التشغيل الأول",
          },
        ],
        note: "رقم السرعة من المشروع نفسه ولم تختبره PromptQuorum. لا تذكر المصادر متطلبات للذاكرة العشوائية (RAM).",
      },
      features: {
        id: "key-features",
        title: "الميزات التي أكدتها المصادر",
        content: ["**كل ما يلي مأخوذ من موقع Ratica أو من README، ولم يُختبر أي منه.**"],
        items: [
          "**الحفاظ على التنسيق.** تُترجم كل فقرة في مربع خاص بها على الصفحة الأصلية، وتبقى الصور والجداول والمخططات والألوان وأرقام الصفحات في أماكنها؛ وتستخدم الترجمات الأطول المساحة الفارغة المجاورة قبل أن يصغر الخط.",
          "**23 لغة.** ترجمة في أي اتجاه بين 23 لغة، مع التعرف التلقائي على لغة الكتاب.",
          "**الشيفرة والمعادلات وعناوين URL دون تغيير.** تُترك كما هي، فتبقى الجملة داخل المعادلة بلغتها الأصلية.",
          "**الإيقاف المؤقت والاستئناف.** يُحفظ التقدم، وتُستأنف الترجمة بعد السكون أو إغلاق التطبيق، ويظهر تقدير للوقت قبل البدء.",
          "**مخرجات EPUB.** يُكتب ملف EPUB متجاوب لقارئات الكتب والهواتف بجوار ملف PDF المترجم.",
          "**سطر الأوامر.** يترجم الأمر `ratica translate book.pdf --to ar` من الطرفية؛ وهناك خيار يُبقي أسماء مختارة دون تغيير، ووضع إعادة التدفق الذي يصفّ ملف PDF جديدًا بدل الحفاظ على التنسيق.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول README إن كل شيء يعمل على حاسوبك وإن Ratica يتصل بالإنترنت فقط لتنزيل المحرك والنموذج عند أول تشغيل، وإنه لا يرفع ملفاتك أو نصوصك أبدًا.** وتضيف ملاحظات البنية أن تنزيل النموذج مثبّت بالتحقق SHA-256 ويمكن استئنافه، وأن أجهزة NVIDIA تنزّل أيضًا بيئة CUDA بحجم نحو 370 ميجابايت.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال الصانع وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للتطبيق، ولم نجد صفحة لسياسة الخصوصية أو بيانات قانونية أو اسم شركة.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**قرّاء لديهم كتاب PDF نصي** (كتاب دراسي أو دليل أو رواية) يريدونه بلغة أخرى مع بقاء التنسيق.",
          "**أصحاب بطاقة NVIDIA بذاكرة 6 جيجابايت أو أكثر أو جهاز Mac بمعالج Apple Silicon** ممن يريدون الترجمة دون رفع الكتاب.",
          "**من يقبلون نسخة تجريبية** ولا مانع لديهم من الإبلاغ عن المشكلات على GitHub.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما لم نتمكن من التحقق منه",
        items: [
          "**جودة الترجمة.** قارن المشروع النماذج بنفسه؛ ولم تترجم PromptQuorum أي صفحة، لذا فالجودة غير مفحوصة لأي زوج لغات.",
          "**السرعة.** رقم 30 إلى 45 دقيقة من المشروع ويخص نوعًا واحدًا من بطاقات الرسوميات.",
          "**AMD وIntel والاستخدام بالمعالج وحده.** يذكر README نفسه أن دعم AMD وIntel لم يُختبر.",
          "**أقوال الشبكة والخصوصية.** لم تُقارن بالشيفرة المصدرية ولا بحركة الشبكة.",
          "**بيانات الصانع.** لم نجد شركة أو عنوانًا أو صفحة لسياسة الخصوصية.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: ["التطبيق", "المنصات", "السعر / الترخيص", "الفرق الأبرز"],
        rows: [
          {
            "التطبيق": "[PDFMathTranslate](/ar/power-local-llm/pdfmathtranslate-review)",
            "المنصات": "Windows وMac وLinux، استضافة ذاتية، ويب",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأبرز": "يحافظ على معادلات وتنسيق ملفات PDF العلمية؛ خدمة الترجمة الافتراضية سحابية، ويمكن استخدام نماذج محلية عبر Ollama",
          },
          {
            "التطبيق": "[Translate Books with LLMs](/ar/power-local-llm/translate-books-with-llms-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأبرز": "يترجم كتب EPUB وTXT وSRT بنموذج Ollama محلي أو بنماذج سحابية ويستأنف من حيث توقف",
          },
          {
            "التطبيق": "[Argos Translate](/ar/power-local-llm/argos-translate-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "مكتبة ترجمة دون اتصال لـ Python وسطر الأوامر مع حزم لغات قابلة للتنزيل",
          },
        ],
        note: "قارن السعر والترخيص والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي منها مقابل Ratica.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "كيف أحرّر مساحة القرص التي يستخدمها Ratica؟",
            a: "تعرض النافذة المساحة التي يشغلها المحرك والنموذج المنزَّلان وفيها زر حذف؛ ويسأل برنامج إزالة التثبيت في Windows هل يحذفهما أيضًا، وفي macOS وLinux يمكنك حذف مجلد البيانات المذكور في README. تبقى الكتب المترجمة بجوار ملفات PDF الخاصة بك.",
          },
          {
            q: "هل يمكن تشغيله من الطرفية أو من الشيفرة المصدرية؟",
            a: "نعم. يوثّق README الأوامر `ratica translate` و`ratica setup` و`ratica info`، ويبدأ تنزيل الشيفرة المصدرية بالملف start.bat أو start.command أو ./start.sh الذي يثبّت uv أولًا.",
          },
          {
            q: "ماذا يحدث عندما لا تتسع الترجمة في الصفحة؟",
            a: "بحسب README، يحتفظ النص الذي لا يتسع في مكانه بحجم مقروء بالأصل، وتتبع الفقرة ذات الأنماط المختلطة النمط الرئيسي للفقرة.",
          },
          {
            q: "من يصنع Ratica وأين أبلّغ عن المشكلات؟",
            a: "يذكر الموقع Kaan Çavdar. تُرسل الأخطاء وتقارير العتاد إلى [متتبع المشكلات على GitHub](https://github.com/kaanncavdar/ratica/issues)؛ ويطلب README خصوصًا تقارير عن عتاد الرسوميات من AMD وIntel وApple.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Ratica تطبيق مجاني حديث يجمع نموذج Gemma محليًا ومسار معالجة PDF يحافظ على التنسيق في مثبّتات لأنظمة Windows وmacOS وLinux، ويذكر README حدوده بوضوح. في المقابل هو نسخة تجريبية، ولا يترجم ملفات PDF الممسوحة ضوئيًا، وينزّل التشغيل الأول نحو 5 إلى 6 جيجابايت، وتستغرق الترجمة دون بطاقة رسوميات ساعات طويلة، ولم تختبر PromptQuorum أيًّا من ادعاءاته عن السرعة أو الجودة أو الخصوصية. يناسب القرّاء الذين لديهم كتاب PDF نصي وبطاقة NVIDIA بذاكرة 6 جيجابايت أو أكثر أو جهاز Mac بمعالج Apple Silicon؛ ومن لديه كتب ممسوحة أو حاسوب أقدم فعليه أن ينظر أولًا في البدائل أعلاه.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Ratica](https://ratica.kaancavdar.com/) — وصف المنتج والمتطلبات والقيود واللغات، اطلعنا عليه في 25 ديسمبر 2026.",
          "[ملف README لـ Ratica](https://github.com/kaanncavdar/ratica) — التثبيت والمتطلبات والخصوصية والقيود المعروفة والترخيص، اطلعنا عليه في 25 ديسمبر 2026.",
          "[ملاحظات البنية](https://github.com/kaanncavdar/ratica/blob/main/docs/ARCHITECTURE.md) — التنزيلات عند أول تشغيل، اطلعنا عليها في 25 ديسمبر 2026.",
          "[الإصدار v0.1.4](https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4) — الملفات وملاحظات التثبيت، نُشر في 1 أكتوبر 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة PDFMathTranslate](/ar/power-local-llm/pdfmathtranslate-review) — ملفات PDF العلمية ذات المعادلات والتنسيق.",
          "[مراجعة Translate Books with LLMs](/ar/power-local-llm/translate-books-with-llms-review) — كتب EPUB والنصوص والترجمات المصاحبة بنماذج محلية أو سحابية.",
          "[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) — مكتبة ترجمة دون اتصال لـ Python وسطر الأوامر.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.",
        ],
      },
    },
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Ratica 点评：离线翻译 PDF 书籍，暂不支持扫描件",
    seoTitle: "Ratica 点评：不支持扫描PDF，首次下载5-6GB",
    intro: "Ratica 是一款免费的桌面应用（AGPL-3.0），支持 Windows、macOS 和 Linux，用本地 AI 模型翻译 PDF 书籍，并把译文写回原页面。本点评依据官方网站、项目的 README 和架构说明以及 v0.1.4 版本，于 2026 年 12 月 25 日查阅；PromptQuorum 没有安装或测试过 Ratica。",
    metaDescription: "Ratica 用本地 Gemma 模型离线翻译 PDF 书籍，但不支持扫描版 PDF，首次启动需下载 5 至 6 GB。本文介绍所需配置、限制与替代方案。",
    twitterDescription: "Ratica 点评：免费应用，离线翻译 PDF 书籍并保留版式，但不支持扫描页。所需配置、下载量与未经验证之处。",
    audience: "手头有 PDF 书籍待翻译的读者，想了解 Ratica 需要什么、不能翻译什么、会下载什么，以及资料对其速度、质量和隐私说法中哪些尚未证实。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Ratica 点评",
    targetKeywords: [
      "ratica 点评",
      "ratica pdf 翻译",
      "离线 pdf 书籍翻译",
      "翻译 pdf 保留版式",
      "本地 ai pdf 翻译",
      "ratica gemma llama.cpp",
      "离线翻译扫描版 pdf",
    ],
    current_models_mentioned: ["Gemma"],
    current_hardware_mentioned: ["NVIDIA GPU", "Apple Silicon", "AMD GPU", "Intel GPU"],
    leadAnswerBlock: "**Ratica（0.1.4 版，测试版）是一款免费应用，在你自己的电脑上翻译含文字的 PDF 书籍，并保留页面版式。** **根据其 README，它暂时还不能翻译扫描版 PDF，因此由页面图片组成的书需要其他工具。**",
    quickAnswerTop: {
      zh: {
        question: "Ratica 需要什么，又不能翻译什么？",
        answer: "它需要约 6 GB 的可用磁盘空间；要获得可用的速度，还需要显存 6 GB 或更多的 NVIDIA 显卡，或 Apple Silicon 的 Mac。README 说明它只适用于含文字的 PDF：由扫描图片构成的页面暂时不会被翻译。",
        bullets: [
          "首次启动时一次性下载翻译引擎和 AI 模型，共约 5 至 6 GB。",
          "采用 AGPL-3.0 许可，免费使用，无需账号、订阅或 API 密钥。",
          "项目称，在 6 GB 的入门级游戏显卡上翻译一本 200 页的书约需 30 至 45 分钟，没有显卡则需要很多小时。",
          "据项目介绍，可在 23 种语言之间任意方向翻译。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer",
      },
      {
        label: "安装 Ratica 之前",
        anchor: "before-you-install",
      },
      {
        label: "Ratica 是什么？",
        anchor: "what-is-ratica",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "运行要求",
        anchor: "requirements",
      },
      {
        label: "资料确认的功能",
        anchor: "key-features",
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy",
      },
      {
        label: "适合谁使用",
        anchor: "who-should-use",
      },
      {
        label: "我们无法核实的内容",
        anchor: "who-should-not-use",
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives",
      },
      {
        label: "常见问题",
        anchor: "faq",
      },
      {
        label: "结论",
        anchor: "verdict",
      },
      {
        label: "资料来源",
        anchor: "sources",
      },
      {
        label: "相关阅读",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ratica 是一款免费的桌面应用，用本地 AI 模型翻译 PDF 书籍，并保留原页面的版式。",
          },
          {
            type: "plain-terms",
            text: "打开 PDF，选择目标语言，据其作者介绍，应用会在原文件旁生成翻译后的 PDF 和一份 EPUB，而不会把书上传到云服务。",
          },
        ],
        items: [
          "维护情况：最新版本 0.1.4 发布于 2026 年 10 月 1 日，主分支最新的代码变更是 2026 年 10 月 7 日，因此不适用项目停更警告。",
          "模型：Gemma-4-E4B-it（据 README 为 Apache 2.0 许可），通过 llama.cpp 运行。",
          "输出：保留原版式的翻译后 PDF，外加一份 EPUB。",
          "状态：README 称 Ratica 为测试版。",
          "作者：Kaan Çavdar；网站和代码仓库均未写明公司、地址或国家。",
        ],
        callouts: [
          {
            type: "note",
            text: "本点评依据 Ratica 网站、README、架构说明和版本发布页，于 2026 年 12 月 25 日查阅。PromptQuorum 没有安装、运行或测量过 Ratica，因此不评估翻译质量和速度。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Ratica 之前",
        content: "**Ratica 只能翻译含真实文字的 PDF，并且首次下载很大，开始翻译一本书之前请先确认这两点。**",
        items: [
          "标题没有说明的一点：据 [README](https://github.com/kaanncavdar/ratica#known-limitations)，扫描版 PDF（页面是图片）暂时不会被翻译，图片中的文字保持原语言，OCR 仅在计划中。",
          "已知限制：首次启动会下载引擎和模型，约 5 至 6 GB；README 称没有显卡也能翻译，但需要很多小时。",
          "请注意：Windows 安装程序没有代码签名，因此 Windows 可能显示“Windows 已保护你的电脑”；macOS 版已由 Apple 签名并公证，README 称 Ratica 为测试版。",
          "替代方案：科学类 PDF 可看 [PDFMathTranslate](/zh/power-local-llm/pdfmathtranslate-review)，EPUB 和文本书籍可看 [Translate Books with LLMs](/zh/power-local-llm/translate-books-with-llms-review)，离线文本翻译可看 [Argos Translate](/zh/power-local-llm/argos-translate-review)。",
          "本页补充的内容：把限制、硬件要求和下载体积集中在一处，并逐项注明出处。",
        ],
        note: "查阅于 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 Ratica。",
      },
      overview: {
        id: "what-is-ratica",
        title: "Ratica 是什么？",
        content: [
          "**Ratica 是一款桌面应用，读取 PDF 书籍，用本地 AI 模型逐段翻译，并把译文写回原页面。** 据 README，标题、列表、目录、插图、颜色和公式保持原位，同时还会生成适合电子书阅读器的 EPUB。它由 Kaan Çavdar 发布，网站为 [ratica.kaancavdar.com](https://ratica.kaancavdar.com/)，代码在 [kaanncavdar/ratica](https://github.com/kaanncavdar/ratica)。",
          "模型是 [Gemma-4-E4B-it](https://huggingface.co/google/gemma-4-E4B-it)（据 README 为 Apache 2.0 许可），通过 [llama.cpp](https://github.com/ggml-org/llama.cpp) 运行。项目称，它是在比较多个开源模型后选定该模型的，并在 bench 文件夹中公开了比较脚本；PromptQuorum 没有运行这些脚本。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: ["**Ratica 可从 GitHub 发布页免费下载，每个操作系统对应一个文件。**"],
        columns: ["选项", "获取方式"],
        rows: [
          {
            "选项": "Windows 10/11",
            "获取方式": "[Ratica-0.1.4-Windows-Setup.exe](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Windows-Setup.exe)，安装程序无代码签名",
          },
          {
            "选项": "Mac（Apple Silicon）",
            "获取方式": "[Ratica-0.1.4-macOS-AppleSilicon.dmg](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-macOS-AppleSilicon.dmg)，已签名并公证",
          },
          {
            "选项": "Linux（x64）",
            "获取方式": "[Ratica-0.1.4-Linux-x64.tar.gz](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Linux-x64.tar.gz)，解压后运行 Ratica/Ratica",
          },
          {
            "选项": "价格",
            "获取方式": "免费；无需账号、订阅或 API 密钥",
          },
          {
            "选项": "官方网站",
            "获取方式": "[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)",
          },
          {
            "选项": "隐私政策",
            "获取方式": "未找到隐私政策页面；README 中有简短的隐私一节",
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/kaanncavdar/ratica](https://github.com/kaanncavdar/ratica)（AGPL-3.0）",
          },
        ],
        note: "查阅的版本：0.1.4，据 GitHub 发布页发布于 2026 年 10 月 1 日。主分支到 2026 年 10 月 7 日的改动不在该版本中。安装程序只包含应用本身；翻译引擎和模型在首次启动时下载。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: [
          "**Ratica 需要约 6 GB 的可用磁盘空间；要获得可用的速度，还需要显存 6 GB 或更多的 NVIDIA 显卡，或 Apple Silicon 的 Mac。**",
        ],
        columns: ["项目", "资料所述"],
        rows: [
          {
            "项目": "操作系统",
            "资料所述": "Windows 10/11，Apple Silicon（M1 或更新）上的 macOS 12 或更高版本，Linux x64",
          },
          {
            "项目": "NVIDIA 显卡",
            "资料所述": "建议 6 GB 或更多（CUDA）",
          },
          {
            "项目": "Apple Silicon 的 Mac",
            "资料所述": "支持（Metal）",
          },
          {
            "项目": "AMD 或 Intel 显卡",
            "资料所述": "应可运行（Vulkan），尚未测试",
          },
          {
            "项目": "没有显卡",
            "资料所述": "可运行但很慢：每本书需要很多小时",
          },
          {
            "项目": "磁盘空间",
            "资料所述": "引擎和模型约需 6 GB 可用空间",
          },
          {
            "项目": "速度",
            "资料所述": "在 6 GB 入门级游戏显卡上，200 页的书约 30 至 45 分钟",
          },
          {
            "项目": "网络",
            "资料所述": "仅首次启动下载时需要一次",
          },
        ],
        note: "速度数字来自项目自身，PromptQuorum 没有测试。资料中没有给出内存（RAM）要求。",
      },
      features: {
        id: "key-features",
        title: "资料确认的功能",
        content: ["**以下内容均来自 Ratica 网站或 README，均未经测试。**"],
        items: [
          "**保留版式。** 每个段落在原页面上的独立文本框中翻译，图片、表格、图表、颜色和页码保持原位；译文较长时，会先利用旁边的空白，再缩小字号。",
          "**23 种语言。** 可在 23 种语言之间任意方向翻译，并自动识别书籍的语言。",
          "**代码、公式和网址不变。** 它们原样保留，因此公式里的句子仍是原语言。",
          "**暂停与继续。** 进度会被保存，休眠或关闭应用后可继续翻译，开始前会显示预计用时。",
          "**EPUB 输出。** 在翻译后的 PDF 旁生成适合手机和电子书阅读器的自适应 EPUB。",
          "**命令行。** `ratica translate book.pdf --to zh` 可在终端中翻译；有一个选项可让指定名称保持不变，还有重排模式，会重新排版生成新的 PDF，而不是保留原版式。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**README 称一切都在你的电脑上运行，Ratica 只在首次启动时联网下载引擎和模型，从不上传你的文件或文字。** 架构说明补充道，模型下载以 SHA-256 固定且可续传，NVIDIA 机器还会额外下载约 370 MB 的 CUDA 运行库。",
        ],
        callouts: [
          {
            type: "note",
            text: "这些是作者的说法，不是审计结果。PromptQuorum 没有检查应用的网络流量，也没有找到隐私政策页面、版权信息页或公司名称。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁使用",
        items: [
          "**有含文字 PDF 书籍的读者**（教材、手册、小说），想要保留版式的另一种语言版本。",
          "**拥有 6 GB 或更多显存的 NVIDIA 显卡或 Apple Silicon Mac 的用户**，想在不上传书籍的情况下翻译。",
          "**能接受测试版的人**，并愿意在 GitHub 上反馈问题。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "我们无法核实的内容",
        items: [
          "**翻译质量。** 项目自己比较过模型；PromptQuorum 没有翻译任何页面，因此任何语言组合的质量都未经检验。",
          "**速度。** 30 至 45 分钟的数字来自项目，且只针对一种显卡。",
          "**AMD、Intel 和仅用 CPU。** README 自己说明对 AMD 和 Intel 的支持尚未测试。",
          "**网络与隐私说法。** 未与源代码或网络流量核对。",
          "**作者信息。** 没有找到公司、地址或隐私政策页面。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: ["应用", "平台", "价格 / 许可证", "主要区别"],
        rows: [
          {
            "应用": "[PDFMathTranslate](/zh/power-local-llm/pdfmathtranslate-review)",
            "平台": "Windows、Mac、Linux、自托管、网页",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "保留科学类 PDF 的公式和版式；默认翻译服务为云端，也可通过 Ollama 使用本地模型",
          },
          {
            "应用": "[Translate Books with LLMs](/zh/power-local-llm/translate-books-with-llms-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "用本地 Ollama 模型或云端模型翻译 EPUB、TXT 和 SRT 书籍，并可从中断处继续",
          },
          {
            "应用": "[Argos Translate](/zh/power-local-llm/argos-translate-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "面向 Python 和命令行的离线翻译库，语言包可下载",
          },
        ],
        note: "选择前请在各应用自己的页面上比较当前的价格、许可证和平台；它们都没有与 Ratica 对比测试过。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "如何释放 Ratica 占用的磁盘空间？",
            a: "窗口会显示已下载的引擎和模型所占空间，并有删除按钮；Windows 卸载程序会询问是否一并删除，macOS 和 Linux 用户可以删除 README 中指出的数据文件夹。翻译后的书会留在你的 PDF 旁边。",
          },
          {
            q: "可以在终端或用源代码运行吗？",
            a: "可以。README 记载了 `ratica translate`、`ratica setup` 和 `ratica info`，源代码下载包通过 start.bat、start.command 或 ./start.sh 启动，会先安装 uv。",
          },
          {
            q: "译文放不进页面时会怎样？",
            a: "据 README，在可读字号下放不进原位置的文字会保留原文，含混合样式的段落会采用该段落的主要样式。",
          },
          {
            q: "Ratica 由谁制作，问题该在哪里反馈？",
            a: "网站署名为 Kaan Çavdar。错误和硬件反馈请提交到 [GitHub 问题页](https://github.com/kaanncavdar/ratica/issues)；README 特别希望收到 AMD、Intel 和 Apple 图形硬件的反馈。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Ratica 是一款年轻的免费应用，把本地 Gemma 模型和保留版式的 PDF 处理流程打包成适用于 Windows、macOS 和 Linux 的安装程序，README 也坦率列出了自身的限制。另一方面，它是测试版，不翻译扫描版 PDF，首次启动要下载约 5 至 6 GB，没有显卡时翻译需要很多小时，而且 PromptQuorum 没有测试其速度、质量或隐私方面的任何说法。它适合手头有含文字 PDF 书籍、并拥有 6 GB 或更多显存的 NVIDIA 显卡或 Apple Silicon Mac 的读者；如果你的书是扫描件或电脑较旧，请先看上面的替代方案。",
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Ratica 官方网站](https://ratica.kaancavdar.com/) — 产品说明、配置要求、限制和语言，查阅于 2026 年 12 月 25 日。",
          "[Ratica README](https://github.com/kaanncavdar/ratica) — 安装、配置要求、隐私、已知限制和许可证，查阅于 2026 年 12 月 25 日。",
          "[架构说明](https://github.com/kaanncavdar/ratica/blob/main/docs/ARCHITECTURE.md) — 首次启动的下载内容，查阅于 2026 年 12 月 25 日。",
          "[v0.1.4 版本](https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4) — 文件和安装说明，发布于 2026 年 10 月 1 日。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[PDFMathTranslate 点评](/zh/power-local-llm/pdfmathtranslate-review) — 含公式和版式的科学类 PDF。",
          "[Translate Books with LLMs 点评](/zh/power-local-llm/translate-books-with-llms-review) — 用本地或云端模型翻译 EPUB、文本和字幕书籍。",
          "[Argos Translate 点评](/zh/power-local-llm/argos-translate-review) — 面向 Python 和命令行的离线翻译库。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。",
        ],
      },
    },
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Ratica 리뷰: 스캔 PDF 미지원 오프라인 PDF 책 번역",
    seoTitle: "Ratica 리뷰: 스캔 PDF 미지원, 첫 다운로드 5~6GB",
    intro: "Ratica는 로컬 AI 모델로 PDF 책을 번역하고 번역문을 원본 페이지에 다시 써 주는 Windows, macOS, Linux용 무료 데스크톱 앱(AGPL-3.0)입니다. 이 리뷰는 공식 사이트, 프로젝트의 README와 아키텍처 문서, v0.1.4 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 하며, PromptQuorum은 Ratica를 설치하거나 테스트하지 않았습니다.",
    metaDescription: "Ratica는 로컬 Gemma 모델로 PDF 책을 오프라인 번역하지만 스캔 PDF는 지원하지 않고, 첫 실행 때 5~6GB를 내려받습니다. 필요 사양과 제한을 살펴봅니다.",
    twitterDescription: "Ratica 리뷰: PDF 책을 오프라인으로 번역하고 레이아웃을 유지하는 무료 앱. 스캔 페이지는 미지원. 필요 사양, 다운로드, 미확인 사항.",
    audience: "번역할 PDF 책이 있고, Ratica에 필요한 것, 번역하지 못하는 것, 내려받는 것, 그리고 속도·품질·개인정보 주장 가운데 자료가 확인하지 않은 부분을 알고 싶은 독자.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Ratica 리뷰",
    targetKeywords: [
      "ratica 리뷰",
      "ratica pdf 번역",
      "오프라인 pdf 책 번역",
      "pdf 번역 레이아웃 유지",
      "로컬 ai pdf 번역",
      "ratica gemma llama.cpp",
      "스캔 pdf 오프라인 번역",
    ],
    current_models_mentioned: ["Gemma"],
    current_hardware_mentioned: ["NVIDIA GPU", "Apple Silicon", "AMD GPU", "Intel GPU"],
    leadAnswerBlock: "**Ratica(버전 0.1.4, 베타)는 텍스트가 있는 PDF 책을 내 컴퓨터에서 번역하고 페이지 레이아웃을 유지하는 무료 앱입니다.** **README에 따르면 스캔 PDF는 아직 번역하지 않으므로, 페이지 이미지로 된 책에는 다른 도구가 필요합니다.**",
    quickAnswerTop: {
      ko: {
        question: "Ratica에는 무엇이 필요하고, 무엇을 번역하지 못하나요?",
        answer: "디스크 여유 공간이 약 6GB 필요하고, 쓸 만한 속도를 내려면 VRAM 6GB 이상의 NVIDIA 그래픽카드나 Apple Silicon Mac이 필요합니다. README에 따르면 텍스트가 있는 PDF에서만 작동하며, 스캔 이미지로 된 페이지는 아직 번역되지 않습니다.",
        bullets: [
          "첫 실행 때 번역 엔진과 AI 모델을 한 번 내려받으며, 합쳐서 약 5~6GB입니다.",
          "AGPL-3.0 라이선스로 무료이며 계정, 구독, API 키가 필요 없습니다.",
          "프로젝트는 6GB급 보급형 게이밍 그래픽카드에서 200쪽 책에 약 30~45분, 그래픽카드가 없으면 몇 시간이 걸린다고 밝힙니다.",
          "프로젝트에 따르면 23개 언어 사이에서 어느 방향으로든 번역합니다.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer",
      },
      {
        label: "Ratica 설치 전에",
        anchor: "before-you-install",
      },
      {
        label: "Ratica란 무엇인가",
        anchor: "what-is-ratica",
      },
      {
        label: "입수 방법",
        anchor: "get-it",
      },
      {
        label: "요구 사항",
        anchor: "requirements",
      },
      {
        label: "자료로 확인된 기능",
        anchor: "key-features",
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy",
      },
      {
        label: "이런 분께 적합",
        anchor: "who-should-use",
      },
      {
        label: "확인하지 못한 내용",
        anchor: "who-should-not-use",
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
      },
      {
        label: "총평",
        anchor: "verdict",
      },
      {
        label: "출처",
        anchor: "sources",
      },
      {
        label: "관련 글",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ratica는 로컬 AI 모델로 PDF 책을 번역하고 원본 페이지의 레이아웃을 유지하는 무료 데스크톱 앱입니다.",
          },
          {
            type: "plain-terms",
            text: "PDF를 열고 번역할 언어를 고르면, 제작자에 따르면 책을 클라우드 서비스로 보내지 않고 원본 옆에 번역된 PDF와 EPUB를 만들어 줍니다.",
          },
        ],
        items: [
          "유지보수: 최신 릴리스인 버전 0.1.4는 2026년 10월 1일, 메인 브랜치의 최신 코드 변경은 2026년 10월 7일로, 방치 프로젝트 경고는 해당하지 않습니다.",
          "모델: Gemma-4-E4B-it(README에 따르면 Apache 2.0)를 llama.cpp로 실행합니다.",
          "출력: 원본 레이아웃을 유지한 번역 PDF와 EPUB.",
          "상태: README는 Ratica를 베타라고 부릅니다.",
          "제작자: Kaan Çavdar. 사이트와 저장소 어디에도 회사, 주소, 국가가 적혀 있지 않습니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 Ratica 사이트, README, 아키텍처 문서, 릴리스 페이지를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 Ratica를 설치, 실행, 측정하지 않았으므로 번역 품질과 속도는 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Ratica 설치 전에",
        content: "**Ratica는 실제 텍스트가 있는 PDF만 번역하고 첫 다운로드도 크므로, 책을 시작하기 전에 두 가지를 확인하세요.**",
        items: [
          "제목에 나오지 않는 점: [README](https://github.com/kaanncavdar/ratica#known-limitations)에 따르면 스캔 PDF(페이지가 이미지인 것)는 아직 번역되지 않고, 이미지 속 글자는 원래 언어로 남으며, OCR은 계획 단계입니다.",
          "알려진 제한: 첫 실행 때 엔진과 모델을 약 5~6GB 내려받으며, README는 그래픽카드 없이도 번역은 되지만 몇 시간이 걸린다고 밝힙니다.",
          "주의: Windows 설치 파일에는 코드 서명이 없어 Windows가 \"Windows의 PC 보호\"를 표시할 수 있습니다. macOS 앱은 Apple의 서명과 공증을 받았고, README는 Ratica를 베타라고 부릅니다.",
          "대안: 과학 PDF에는 [PDFMathTranslate](/ko/power-local-llm/pdfmathtranslate-review), EPUB과 텍스트 책에는 [Translate Books with LLMs](/ko/power-local-llm/translate-books-with-llms-review), 오프라인 텍스트 번역에는 [Argos Translate](/ko/power-local-llm/argos-translate-review)가 있습니다.",
          "이 페이지가 더하는 것: 제한, 하드웨어, 다운로드 크기를 출처와 함께 한곳에 모았습니다.",
        ],
        note: "2026년 12월 25일에 확인했습니다. PromptQuorum은 Ratica를 설치하거나 테스트하지 않았습니다.",
      },
      overview: {
        id: "what-is-ratica",
        title: "Ratica란 무엇인가",
        content: [
          "**Ratica는 PDF 책을 읽어 로컬 AI 모델로 문단 단위로 번역하고, 번역문을 원본 페이지에 다시 쓰는 데스크톱 앱입니다.** README에 따르면 제목, 목록, 목차, 그림, 색상, 수식은 제자리에 남고, 전자책 리더용 EPUB도 만들어 줍니다. 공개한 사람은 Kaan Çavdar이며, 사이트는 [ratica.kaancavdar.com](https://ratica.kaancavdar.com/), 코드는 [kaanncavdar/ratica](https://github.com/kaanncavdar/ratica)에 있습니다.",
          "모델은 [Gemma-4-E4B-it](https://huggingface.co/google/gemma-4-E4B-it)(README에 따르면 Apache 2.0 라이선스)이며 [llama.cpp](https://github.com/ggml-org/llama.cpp)로 실행됩니다. 프로젝트는 여러 오픈 모델을 비교한 뒤 이 모델을 골랐다고 밝히고 비교 스크립트를 bench 폴더에 공개하지만, PromptQuorum은 이를 실행하지 않았습니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: ["**Ratica는 GitHub 릴리스 페이지에서 무료로 내려받으며, 운영체제마다 파일이 하나씩 있습니다.**"],
        columns: ["옵션", "입수 방법"],
        rows: [
          {
            "옵션": "Windows 10/11",
            "입수 방법": "[Ratica-0.1.4-Windows-Setup.exe](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Windows-Setup.exe), 설치 파일에 코드 서명 없음",
          },
          {
            "옵션": "Mac(Apple Silicon)",
            "입수 방법": "[Ratica-0.1.4-macOS-AppleSilicon.dmg](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-macOS-AppleSilicon.dmg), 서명·공증됨",
          },
          {
            "옵션": "Linux(x64)",
            "입수 방법": "[Ratica-0.1.4-Linux-x64.tar.gz](https://github.com/kaanncavdar/ratica/releases/download/v0.1.4/Ratica-0.1.4-Linux-x64.tar.gz), 압축을 풀고 Ratica/Ratica 실행",
          },
          {
            "옵션": "가격",
            "입수 방법": "무료, 계정·구독·API 키 불필요",
          },
          {
            "옵션": "웹사이트",
            "입수 방법": "[ratica.kaancavdar.com](https://ratica.kaancavdar.com/)",
          },
          {
            "옵션": "개인정보 처리방침",
            "입수 방법": "개인정보 처리방침 페이지를 찾지 못함. README에 짧은 개인정보 항목이 있음",
          },
          {
            "옵션": "소스 코드",
            "입수 방법": "[github.com/kaanncavdar/ratica](https://github.com/kaanncavdar/ratica) (AGPL-3.0)",
          },
        ],
        note: "확인한 버전: 0.1.4, GitHub 릴리스 페이지에 따르면 2026년 10월 1일에 공개되었습니다. 2026년 10월 7일까지의 메인 브랜치 변경은 이 릴리스에 들어 있지 않습니다. 설치 파일에는 앱만 들어 있고, 번역 엔진과 모델은 첫 실행 때 내려받습니다.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**Ratica에는 약 6GB의 디스크 여유 공간이 필요하고, 쓸 만한 속도를 내려면 VRAM 6GB 이상의 NVIDIA 그래픽카드나 Apple Silicon Mac이 필요합니다.**",
        ],
        columns: ["항목", "자료의 설명"],
        rows: [
          {
            "항목": "운영체제",
            "자료의 설명": "Windows 10/11, Apple Silicon(M1 이상)의 macOS 12 이상, Linux x64",
          },
          {
            "항목": "NVIDIA 그래픽카드",
            "자료의 설명": "6GB 이상 권장(CUDA)",
          },
          {
            "항목": "Apple Silicon Mac",
            "자료의 설명": "지원(Metal)",
          },
          {
            "항목": "AMD 또는 Intel 그래픽카드",
            "자료의 설명": "작동해야 하지만(Vulkan) 아직 테스트 전",
          },
          {
            "항목": "그래픽카드 없음",
            "자료의 설명": "작동하지만 느림: 책 한 권에 몇 시간",
          },
          {
            "항목": "디스크 공간",
            "자료의 설명": "엔진과 모델용으로 약 6GB 여유",
          },
          {
            "항목": "속도",
            "자료의 설명": "6GB급 보급형 게이밍 그래픽카드에서 200쪽 책에 약 30~45분",
          },
          {
            "항목": "인터넷",
            "자료의 설명": "첫 실행 다운로드 때 한 번 필요",
          },
        ],
        note: "속도 수치는 프로젝트 자체의 것이며 PromptQuorum이 검증하지 않았습니다. 자료에는 RAM 요구 사항이 없습니다.",
      },
      features: {
        id: "key-features",
        title: "자료로 확인된 기능",
        content: ["**아래 내용은 모두 Ratica 사이트나 README에서 가져온 것이며, 어느 것도 테스트하지 않았습니다.**"],
        items: [
          "**레이아웃 유지.** 각 문단은 원본 페이지 위의 별도 상자에서 번역되고, 이미지, 표, 차트, 색상, 쪽 번호는 제자리에 남습니다. 번역문이 길면 글자를 줄이기 전에 옆의 빈 공간을 먼저 씁니다.",
          "**23개 언어.** 23개 언어 사이에서 어느 방향으로든 번역하며, 책의 언어는 자동으로 인식합니다.",
          "**코드, 수식, URL은 그대로.** 원문 그대로 남기므로 수식 안의 문장은 원래 언어로 남습니다.",
          "**일시 중지와 재개.** 진행 상황이 저장되고, 절전이나 앱 종료 뒤에도 번역을 이어 갈 수 있으며, 시작 전에 예상 시간이 표시됩니다.",
          "**EPUB 출력.** 휴대폰과 전자책 리더에 맞게 흐르는 EPUB가 번역된 PDF 옆에 만들어집니다.",
          "**명령줄.** `ratica translate book.pdf --to ko`로 터미널에서 번역할 수 있습니다. 고른 이름을 바꾸지 않는 옵션과, 레이아웃을 유지하지 않고 새 PDF를 조판하는 리플로 모드도 있습니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**README는 모든 처리가 내 컴퓨터에서 이루어지고, Ratica는 첫 실행 때 엔진과 모델을 내려받을 때만 온라인에 연결하며, 파일이나 텍스트를 업로드하지 않는다고 밝힙니다.** 아키텍처 문서는 모델 다운로드가 SHA-256으로 고정되고 이어받기가 가능하며, NVIDIA 기기는 약 370MB의 CUDA 런타임도 내려받는다고 덧붙입니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이는 제작자의 설명이지 감사 결과가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 점검하지 않았고, 개인정보 처리방침 페이지, 사업자 정보, 회사 이름도 찾지 못했습니다.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합",
        items: [
          "**텍스트가 있는 PDF 책을 가진 독자**(교재, 매뉴얼, 소설)로, 레이아웃을 유지한 채 다른 언어로 보고 싶은 사람.",
          "**VRAM 6GB 이상의 NVIDIA 카드나 Apple Silicon Mac을 가진 사람**으로, 책을 업로드하지 않고 번역하고 싶은 사람.",
          "**베타를 받아들일 수 있는 사람**으로, GitHub에 문제를 알릴 의향이 있는 사람.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "확인하지 못한 내용",
        items: [
          "**번역 품질.** 프로젝트가 직접 모델을 비교했지만 PromptQuorum은 어떤 페이지도 번역하지 않았으므로, 어느 언어 쌍에서도 품질은 확인되지 않았습니다.",
          "**속도.** 30~45분이라는 수치는 프로젝트의 것이며 한 종류의 그래픽카드에 해당합니다.",
          "**AMD, Intel, CPU 전용 사용.** README 스스로 AMD와 Intel 지원이 테스트되지 않았다고 밝힙니다.",
          "**네트워크와 개인정보 설명.** 소스 코드나 네트워크 트래픽과 대조하지 않았습니다.",
          "**제작자 정보.** 회사, 주소, 개인정보 처리방침 페이지를 찾지 못했습니다.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: ["앱", "플랫폼", "가격 / 라이선스", "주요 차이"],
        rows: [
          {
            "앱": "[PDFMathTranslate](/ko/power-local-llm/pdfmathtranslate-review)",
            "플랫폼": "Windows, Mac, Linux, 셀프 호스팅, 웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "과학 PDF의 수식과 레이아웃을 유지. 기본 번역 서비스는 클라우드이며 Ollama를 통한 로컬 모델도 가능",
          },
          {
            "앱": "[Translate Books with LLMs](/ko/power-local-llm/translate-books-with-llms-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "로컬 Ollama 모델이나 클라우드 모델로 EPUB, TXT, SRT 책을 번역하고 중단한 곳에서 재개",
          },
          {
            "앱": "[Argos Translate](/ko/power-local-llm/argos-translate-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Python과 명령줄용 오프라인 번역 라이브러리로, 언어 패키지를 내려받아 사용",
          },
        ],
        note: "고르기 전에 각 앱의 페이지에서 현재 가격, 라이선스, 플랫폼을 비교하세요. 어느 것도 Ratica와 직접 비교 테스트하지 않았습니다.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Ratica가 쓰는 디스크 공간을 어떻게 비우나요?",
            a: "창에 내려받은 엔진과 모델이 차지하는 공간이 표시되고 삭제 버튼이 있습니다. Windows 제거 프로그램은 이들도 지울지 묻고, macOS와 Linux에서는 README에 적힌 데이터 폴더를 삭제하면 됩니다. 번역된 책은 PDF 옆에 남습니다.",
          },
          {
            q: "터미널이나 소스 코드에서 실행할 수 있나요?",
            a: "네. README에 `ratica translate`, `ratica setup`, `ratica info`가 설명되어 있고, 소스 코드 내려받기는 start.bat, start.command, ./start.sh로 시작하며 먼저 uv를 설치합니다.",
          },
          {
            q: "번역문이 페이지에 맞지 않으면 어떻게 되나요?",
            a: "README에 따르면 읽을 수 있는 크기로 제자리에 들어가지 않는 텍스트는 원문을 유지하고, 여러 서식이 섞인 문단은 그 문단의 주된 서식을 따릅니다.",
          },
          {
            q: "Ratica는 누가 만들고, 문제는 어디에 알리나요?",
            a: "사이트에는 Kaan Çavdar가 제작자로 적혀 있습니다. 버그와 하드웨어 보고는 [GitHub 이슈 트래커](https://github.com/kaanncavdar/ratica/issues)로 보내면 되며, README는 특히 AMD, Intel, Apple 그래픽 하드웨어의 보고를 요청합니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Ratica는 로컬 Gemma 모델과 레이아웃을 유지하는 PDF 처리 과정을 Windows, macOS, Linux용 설치 파일로 묶은 신생 무료 앱이며, README도 자체 제한을 솔직하게 밝힙니다. 반면 베타이고, 스캔 PDF는 번역하지 않으며, 첫 실행에 약 5~6GB를 내려받고, 그래픽카드 없이는 몇 시간이 걸리며, PromptQuorum은 속도·품질·개인정보 주장을 하나도 테스트하지 않았습니다. 텍스트가 있는 PDF 책과 VRAM 6GB 이상의 NVIDIA 카드 또는 Apple Silicon Mac을 가진 독자에게 맞습니다. 스캔한 책이나 오래된 컴퓨터를 쓴다면 먼저 위의 대안을 살펴보세요.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Ratica 웹사이트](https://ratica.kaancavdar.com/) — 제품 설명, 요구 사항, 제한, 언어. 2026년 12월 25일 확인.",
          "[Ratica README](https://github.com/kaanncavdar/ratica) — 설치, 요구 사항, 개인정보, 알려진 제한, 라이선스. 2026년 12월 25일 확인.",
          "[아키텍처 문서](https://github.com/kaanncavdar/ratica/blob/main/docs/ARCHITECTURE.md) — 첫 실행 다운로드. 2026년 12월 25일 확인.",
          "[릴리스 v0.1.4](https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4) — 배포 파일과 설치 안내. 2026년 10월 1일 공개.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[PDFMathTranslate 리뷰](/ko/power-local-llm/pdfmathtranslate-review) — 수식과 레이아웃이 있는 과학 PDF.",
          "[Translate Books with LLMs 리뷰](/ko/power-local-llm/translate-books-with-llms-review) — 로컬 또는 클라우드 모델로 번역하는 EPUB, 텍스트, 자막 책.",
          "[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) — Python과 명령줄용 오프라인 번역 라이브러리.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.",
        ],
      },
    },
  },
}
