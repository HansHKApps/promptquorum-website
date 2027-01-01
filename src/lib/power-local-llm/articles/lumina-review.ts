// Lumina review: desktop manga translator
// Slug: lumina-review. Sources read 2026-12-25; PromptQuorum has not installed or tested the app.
// Fact file: docs/name-search-facts/lumina.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    originalSource: "https://lumina.navierr.dev",
    nugget: {
      angle: "every step of the comic translation stays editable",
      fact: "Lumina is a free, MIT-licensed desktop app that runs detection, OCR and inpainting on local ONNX models and keeps every step of the translation editable.",
      sourceUrl: "https://github.com/lumina-tl/lumina",
      readDate: "2027-01-01"
    },
    title: "Lumina Manga Translator Review: Every Step Stays Editable",
    seoTitle: "Lumina Manga Translator Review: Every Step Stays Editable",
    intro: "[Lumina](https://lumina.navierr.dev) is a free, MIT-licensed desktop app for translating manga, manhwa and manhua on Windows and Linux. This review shows what runs on your computer, what goes to a provider and which build to pick, from the official site, the repository and the version 0.8.0 source, read on 1 January 2027.",
    metaDescription: "Lumina is a free, open-source manga translator that detects, reads and cleans pages on your PC and keeps each step editable. Windows and Linux.",
    twitterDescription: "Lumina is a free, open-source manga translator that detects, reads and cleans pages on your PC and keeps each step editable. Windows and Linux.",
    audience: "People who translate comic pages and want to know which steps run locally and which send data to a provider.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Lumina manga translator",
    targetKeywords: [
      "lumina manga translator",
      "lumina translator",
      "lumina manhwa translator",
      "open source manga translator",
      "lumina tl",
      "manga translation app windows linux"
    ],
    current_models_mentioned: [
      "rtdetr",
      "manga_ocr",
      "FLUX.2 Klein 4B"
    ],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    leadAnswerBlock: "**Lumina is a free, open-source manga translator that keeps every step editable and runs text detection, OCR and cleanup on your own computer.** **Translation needs a provider you set up, and the default setting is Google Gemini.**",
    quickAnswerTop: {
      en: {
        question: "Can Lumina translate without the cloud?",
        answer: "Yes, if you choose the Custom provider and point it at an OpenAI-compatible server on your computer, such as Ollama, LM Studio or vLLM.",
        bullets: [
          "Windows and Linux builds; no macOS build yet.",
          "Free under the MIT License.",
          "A GPU is optional; CPU inference works."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Lumina Does",
        anchor: "overview"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Lumina",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who It Fits",
        anchor: "who-should-use"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Lumina is a desktop editor that runs a comic translation workflow from text detection to typesetting and keeps every step editable."
          },
          {
            type: "plain-terms",
            text: "You load pages, the app finds and reads the text, you pick a translator, it removes the original lettering and sets the new text, and you fix what it got wrong."
          }
        ],
        items: [
          "Current release: version 0.8.0, published 22 December 2026; the latest upstream commit is dated 1 January 2027.",
          "Exports: PNG, JPG, WebP, PDF, ZIP, CBZ, PSD and its own .lmi project.",
          "The maker says the next focus is bugs and typesetting comfort.",
          "One account has made most commits."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the official site, repository and version 0.8.0 source. PromptQuorum has not installed or tested Lumina."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        content: "**Decide where translation runs before you open a page you care about.**",
        items: [
          "Not said up front: the [version 0.8.0 source](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) starts with Gemini as the translation provider. A key is required, and the text goes to Google once you run translation with it. Change it under Settings, Translation; see the [provider guide](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Known limits: models are not bundled and must be downloaded in the app, there is no published timeline for macOS, and the docs say a manual pass is expected to polish results.",
          "Licences: model files have their own terms. The [model guide](https://lumina.navierr.dev/docs/guides/models/choosing-models) says rfdetr_seg is restricted to academic, non-commercial research by its training data. Also check that you may translate and share the pages.",
          "Be careful: cloud Generative Fill sends the selected image area and prompt to Cloudflare, per the [privacy policy](https://lumina.navierr.dev/privacy/). Version 0.8.0 also adds a Discord Activity setting, off unless you switch it on, which the policy does not mention.",
          "Alternatives: [TranslateBooksWithLLMs](/power-local-llm/translate-books-with-llms-review) for books and subtitles, [GameStringer](/power-local-llm/gamestringer-review) for games, [Linguist](/power-local-llm/linguister-review) for web pages."
        ]
      },
      overview: {
        id: "overview",
        title: "What Lumina Does",
        content: [
          "**Each stage can run alone or as one pipeline, and you can correct the result between stages.**",
          "Detection, OCR and inpainting use local ONNX models. The translator is configured separately. You can fix detections, revise text, adjust cleanup masks and format lettering."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Pick by graphics card: DirectML covers AMD, Intel or NVIDIA on Windows; CUDA is for NVIDIA.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Windows, DirectML",
            Link: "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
          },
          {
            Item: "Windows, CUDA",
            Link: "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
          },
          {
            Item: "Linux, CPU",
            Link: "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
          },
          {
            Item: "Linux, NVIDIA CUDA",
            Link: "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
          },
          {
            Item: "Website",
            Link: "[lumina.navierr.dev](https://lumina.navierr.dev)"
          },
          {
            Item: "Source code",
            Link: "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
          },
          {
            Item: "Privacy policy",
            Link: "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
          }
        ],
        note: "Version 0.8.0 (22 December 2026). CUDA packages download and check the needed runtime on first launch."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Lumina",
        content: [
          "**The order follows the [getting-started guide](https://lumina.navierr.dev/docs/guides/getting-started).**"
        ],
        numberedItems: [
          "Download the DirectML, CUDA or Linux build from the [v0.8.0 release](https://github.com/lumina-tl/lumina/releases/tag/v0.8.0) and install or launch it.",
          "Open Settings, Models and download the detection, OCR and inpainting models you need.",
          "Open Settings, Translation, choose a provider and target language, and save.",
          "Import page images or open a saved `.lmi` project.",
          "Run detection, then OCR, then translation.",
          "Fix detections, text and masks, then export or save the project."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        itemHeadings: true,
        content: [
          "**The maker states no minimum RAM for the basic workflow.**"
        ],
        columns: [
          "Item",
          "What the docs state"
        ],
        rows: [
          {
            Item: "System",
            "What the docs state": "64-bit Windows (10 or newer recommended) or 64-bit Linux (x86_64, Wayland or X11)"
          },
          {
            Item: "GPU",
            "What the docs state": "Optional; CPU-only machines work more slowly"
          },
          {
            Item: "Disk",
            "What the docs state": "Room for the app and models; some models exceed 1 GB"
          },
          {
            Item: "Internet",
            "What the docs state": "For model downloads and cloud translation"
          },
          {
            Item: "Local Generative Fill",
            "What the docs state": "About 5 GB download, at least 4 GB VRAM and 8 GB RAM"
          }
        ],
        note: "OCR choice matters: manga_ocr is Japanese only, baberu covers Japanese, Chinese and English, and ppocrv6 supports 50+ languages in horizontal lines, per the [model guide](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Detection, OCR and inpainting run on local ONNX models,** which you download inside the app.",
          "For translation on your own machine, choose Custom and enter the address of Ollama, LM Studio or vLLM, per the [provider guide](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Whether text stays on your computer depends on where that server runs and how it is set up."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The README and release notes list these functions.**"
        ],
        items: [
          "**Selection and cleanup.** Select regions, paint masks, inpaint and use a Clone Stamp.",
          "**Lettering.** Rich text controls and a Font Market to browse and install fonts.",
          "**Comic archives.** Import ZIP, CBZ and RAR; export pages as ZIP or CBZ.",
          "**Generative Fill.** Local FLUX.2 Klein or Cloudflare Workers AI."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**A Japanese chapter.** Use manga_ocr, which is built for Japanese manga lettering.",
          "**Mixed languages.** Try baberu for Japanese, Chinese and English bubbles.",
          "**Keep the screentones.** Pick lama_manga for cleanup on line art.",
          "**Hand the file to a letterer.** Export a PSD with editable text."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The privacy policy says there are no accounts, no cloud sync and no telemetry.** It also says translation text and context go to the provider you select, and keys stay in a local secrets vault.",
          "The app queries the GitHub Releases API to check for updates."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who It Fits",
        items: [
          "**Hobby translators** who want to edit results rather than accept a one-click output.",
          "**Windows or Linux users** with patience for model downloads.",
          "**Not a fit** for Mac users or anyone who wants translation built in."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting offline translation with default settings.** Gemini is preselected; switch to Custom for a local server.",
          "**Translating before OCR.** The guide says to run OCR first.",
          "**Using manga_ocr for other languages.** It reads Japanese only.",
          "**Assuming every model is free for any use.** Check each model’s licence; rfdetr_seg is limited to academic, non-commercial research."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[TranslateBooksWithLLMs](/power-local-llm/translate-books-with-llms-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Translates EPUB, TXT and SRT, not comic images"
          },
          {
            App: "[GameStringer](/power-local-llm/gamestringer-review)",
            Platforms: "Windows, Mac, Linux",
            "Price / license": "Free / source-available",
            "Key difference": "Translates video games"
          },
          {
            App: "[Linguist](/power-local-llm/linguister-review)",
            Platforms: "Chrome, Firefox",
            "Price / license": "Free / open source",
            "Key difference": "Translates web pages and subtitles"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Lumina include a translation model?",
            a: "No. Its local models cover detection, OCR, inpainting and optional fill; translation uses the provider you configure."
          },
          {
            q: "Which providers can I choose?",
            a: "Gemini, OpenRouter, Grok and a Custom OpenAI-compatible service, per the provider guide."
          },
          {
            q: "What is the default target language?",
            a: "English. You can pick another language or enter a custom code."
          },
          {
            q: "Are my API keys saved in project files?",
            a: "The docs say keys are kept in a local secrets vault and are not stored in .lmi files."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Lumina suits people who want an editable, open-source comic translation workflow on Windows or Linux and are willing to set up a provider and download models. For private work, switch translation to a local server first and expect to correct the output by hand."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Lumina site](https://lumina.navierr.dev), read 25 December 2026.",
          "[Privacy policy](https://lumina.navierr.dev/privacy/), read 25 December 2026.",
          "[Translation provider guide](https://lumina.navierr.dev/docs/guides/translation/providers), read 25 December 2026.",
          "[Repository and release notes](https://github.com/lumina-tl/lumina), read 25 December 2026.",
          "[Version 0.8.0 translation settings source](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), read 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[TranslateBooksWithLLMs Review](/power-local-llm/translate-books-with-llms-review)",
          "[GameStringer Review](/power-local-llm/gamestringer-review)",
          "[Linguist Review](/power-local-llm/linguister-review)",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Lumina Manga Translator Review: Every Step Stays Editable",
      description: "Lumina is a free, open-source manga translator that detects, reads and cleans pages on your PC and keeps each step editable. Windows and Linux.",
      url: "https://www.promptquorum.com/power-local-llm/lumina-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Lumina",
          operatingSystem: "Windows, Linux",
          softwareVersion: "0.8.0",
          url: "https://lumina.navierr.dev",
          license: "MIT"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lumina-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Lumina Manga Translator: Translation Starts Set to Gemini",
          item: "https://www.promptquorum.com/power-local-llm/lumina-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Lumina im Check: Manga-Übersetzer mit editierbaren Schritten",
    seoTitle: "Lumina im Check: Manga-Übersetzer mit editierbaren Schritten",
    intro: "[Lumina](https://lumina.navierr.dev) ist eine kostenlose Desktop-App unter MIT-Lizenz, die Manga, Manhwa und Manhua unter Windows und Linux übersetzt. Diese Rezension zeigt, was auf Ihrem Rechner läuft, was an einen Anbieter geht und welchen Build Sie wählen, anhand der offiziellen Website, des Repositorys und des Quellcodes von Version 0.8.0, gelesen am 1. Januar 2027.",
    metaDescription: "Lumina ist ein kostenloser Open-Source-Manga-Übersetzer, der Seiten auf Ihrem PC erkennt, liest und säubert. Jeder Schritt bleibt bearbeitbar.",
    twitterDescription: "Lumina ist ein kostenloser Open-Source-Manga-Übersetzer, der Seiten auf Ihrem PC erkennt, liest und säubert. Jeder Schritt bleibt bearbeitbar.",
    audience: "Menschen, die Comicseiten übersetzen und wissen wollen, welche Schritte lokal laufen und welche Daten an Anbieter gehen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Lumina Manga-Übersetzer",
    targetKeywords: [
      "lumina manga übersetzer",
      "lumina translator",
      "manhwa übersetzen app",
      "open source manga übersetzer",
      "lumina tl",
      "manga übersetzen windows linux"
    ],
    current_models_mentioned: [
      "rtdetr",
      "manga_ocr",
      "FLUX.2 Klein 4B"
    ],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    leadAnswerBlock: "**Lumina ist ein kostenloser Open-Source-Manga-Übersetzer, bei dem jeder Schritt bearbeitbar bleibt und Texterkennung, OCR und Säuberung auf Ihrem Rechner laufen.** **Die Übersetzung braucht einen Anbieter, und voreingestellt ist Google Gemini.**",
    quickAnswerTop: {
      de: {
        question: "Kann Lumina ohne Cloud übersetzen?",
        answer: "Ja, wenn Sie den Anbieter Custom wählen und auf einen OpenAI-kompatiblen Server auf Ihrem Rechner zeigen, etwa Ollama, LM Studio oder vLLM.",
        bullets: [
          "Builds für Windows und Linux, noch keiner für macOS.",
          "Kostenlos unter der MIT-Lizenz.",
          "Eine Grafikkarte ist optional, die CPU reicht."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was Lumina macht",
        anchor: "overview"
      },
      {
        label: "Herunterladen",
        anchor: "get-it"
      },
      {
        label: "Lumina einrichten",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen es passt",
        anchor: "who-should-use"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Lumina ist ein Desktop-Editor, der einen Übersetzungsablauf für Comics von der Texterkennung bis zum Lettering ausführt und jeden Schritt bearbeitbar hält."
          },
          {
            type: "plain-terms",
            text: "Sie laden Seiten, die App findet und liest den Text, Sie wählen einen Übersetzer, sie entfernt die alte Schrift und setzt die neue, und Sie korrigieren Fehler."
          }
        ],
        items: [
          "Aktuelle Version: 0.8.0, veröffentlicht am 22. Dezember 2026; der letzte Commit stammt vom 1. Januar 2027.",
          "Export: PNG, JPG, WebP, PDF, ZIP, CBZ, PSD und das eigene .lmi-Projekt.",
          "Laut Entwickler liegt der Schwerpunkt als Nächstes auf Fehlern und Komfort beim Lettering.",
          "Die meisten Commits stammen von einem Konto."
        ],
        callouts: [
          {
            type: "note",
            text: "Basiert auf Website, Repository und Quellcode von 0.8.0. PromptQuorum hat Lumina nicht installiert oder getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        content: "**Entscheiden Sie, wo übersetzt wird, bevor Sie eine wichtige Seite öffnen.**",
        items: [
          "Nicht vorneweg gesagt: Der [Quellcode von 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) startet mit Gemini als Übersetzungsanbieter. Ein Schlüssel ist nötig, und der Text geht an Google, sobald Sie damit übersetzen. Ändern Sie das unter Settings, Translation; siehe [Anbieter-Anleitung](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Bekannte Grenzen: Modelle sind nicht enthalten und werden in der App geladen, für macOS gibt es keinen veröffentlichten Zeitplan, und laut Dokumentation ist eine manuelle Nacharbeit erwartet.",
          "Lizenzen: Modelldateien haben eigene Bedingungen. Laut [Modell-Anleitung](https://lumina.navierr.dev/docs/guides/models/choosing-models) ist rfdetr_seg wegen der Trainingsdaten auf akademische, nicht kommerzielle Forschung beschränkt. Prüfen Sie auch, ob Sie die Seiten übersetzen und teilen dürfen.",
          "Vorsicht: Laut [Datenschutzerklärung](https://lumina.navierr.dev/privacy/) sendet das Cloud-Generative-Fill den gewählten Bildbereich und den Prompt an Cloudflare. Version 0.8.0 ergänzt außerdem eine Discord-Activity-Einstellung, aus, solange Sie sie nicht einschalten, die die Erklärung nicht erwähnt.",
          "Alternativen: [TranslateBooksWithLLMs](/de/power-local-llm/translate-books-with-llms-review) für Bücher und Untertitel, [GameStringer](/de/power-local-llm/gamestringer-review) für Spiele, [Linguist](/de/power-local-llm/linguister-review) für Webseiten."
        ]
      },
      overview: {
        id: "overview",
        title: "Was Lumina macht",
        content: [
          "**Jede Stufe läuft einzeln oder als Ablauf, und Sie korrigieren dazwischen.**",
          "Erkennung, OCR und Inpainting nutzen lokale ONNX-Modelle. Der Übersetzer wird getrennt eingerichtet. Sie können Erkennungen korrigieren, Text überarbeiten, Masken anpassen und die Schrift formatieren."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Herunterladen",
        content: [
          "**Wählen Sie nach Grafikkarte: DirectML deckt unter Windows AMD, Intel oder NVIDIA ab; CUDA ist für NVIDIA.**"
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Windows, DirectML",
            Link: "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
          },
          {
            Eintrag: "Windows, CUDA",
            Link: "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
          },
          {
            Eintrag: "Linux, CPU",
            Link: "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
          },
          {
            Eintrag: "Linux, NVIDIA CUDA",
            Link: "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
          },
          {
            Eintrag: "Website",
            Link: "[lumina.navierr.dev](https://lumina.navierr.dev)"
          },
          {
            Eintrag: "Quellcode",
            Link: "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
          },
          {
            Eintrag: "Datenschutzerklärung",
            Link: "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
          }
        ],
        note: "Version 0.8.0 (22. Dezember 2026). CUDA-Pakete laden und prüfen die nötige Laufzeit beim ersten Start."
      },
      setup: {
        id: "setup",
        title: "Lumina einrichten",
        content: [
          "**Die Reihenfolge folgt der [Einstiegsanleitung](https://lumina.navierr.dev/docs/guides/getting-started).**"
        ],
        numberedItems: [
          "DirectML-, CUDA- oder Linux-Build aus dem [Release v0.8.0](https://github.com/lumina-tl/lumina/releases/tag/v0.8.0) laden und installieren bzw. starten.",
          "Unter Settings, Models die benötigten Modelle für Erkennung, OCR und Inpainting herunterladen.",
          "Unter Settings, Translation Anbieter und Zielsprache wählen und speichern.",
          "Seitenbilder importieren oder ein gespeichertes `.lmi`-Projekt öffnen.",
          "Erkennung, dann OCR, dann Übersetzung ausführen.",
          "Erkennungen, Text und Masken korrigieren, dann exportieren oder speichern."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen",
        itemHeadings: true,
        content: [
          "**Für den Grundablauf nennt der Entwickler keinen Mindest-RAM.**"
        ],
        columns: [
          "Punkt",
          "Angabe der Dokumentation"
        ],
        rows: [
          {
            Punkt: "System",
            "Angabe der Dokumentation": "64-Bit-Windows (10 oder neuer empfohlen) oder 64-Bit-Linux (x86_64, Wayland oder X11)"
          },
          {
            Punkt: "Grafikkarte",
            "Angabe der Dokumentation": "Optional; reine CPU-Rechner arbeiten langsamer"
          },
          {
            Punkt: "Speicherplatz",
            "Angabe der Dokumentation": "Für App und Modelle; manche Modelle über 1 GB"
          },
          {
            Punkt: "Internet",
            "Angabe der Dokumentation": "Für Modelldownloads und Cloud-Übersetzung"
          },
          {
            Punkt: "Lokales Generative Fill",
            "Angabe der Dokumentation": "Rund 5 GB Download, mind. 4 GB VRAM und 8 GB RAM"
          }
        ],
        note: "Die OCR-Wahl zählt: manga_ocr kann nur Japanisch, baberu Japanisch, Chinesisch und Englisch, ppocrv6 über 50 Sprachen in waagerechten Zeilen, laut [Modell-Anleitung](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        items: [
          "**Erkennung, OCR und Inpainting laufen mit lokalen ONNX-Modellen,** die Sie in der App herunterladen.",
          "Für die Übersetzung auf dem eigenen Rechner Custom wählen und die Adresse von Ollama, LM Studio oder vLLM eintragen, laut [Anbieteranleitung](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Ob der Text auf dem Rechner bleibt, hängt davon ab, wo der Server läuft und wie er eingerichtet ist."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**README und Release-Notizen nennen diese Funktionen.**"
        ],
        items: [
          "**Auswahl und Säuberung.** Bereiche wählen, Masken malen, inpainten, Klonstempel nutzen.",
          "**Lettering.** Textformatierung und ein Font Market zum Installieren von Schriften.",
          "**Comic-Archive.** ZIP, CBZ und RAR importieren; Seiten als ZIP oder CBZ exportieren.",
          "**Generative Fill.** Lokal mit FLUX.2 Klein oder über Cloudflare Workers AI."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Japanisches Kapitel.** manga_ocr nutzen, das für japanisches Manga-Lettering gebaut ist.",
          "**Gemischte Sprachen.** baberu für japanische, chinesische und englische Sprechblasen probieren.",
          "**Rasterfolien erhalten.** Für Strichzeichnungen lama_manga wählen.",
          "**An den Letterer weitergeben.** Als PSD mit bearbeitbarem Text exportieren."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung gibt es keine Konten, keine Cloud-Synchronisierung und keine Telemetrie.** Übersetzungstext und Kontext gehen an den gewählten Anbieter, Schlüssel bleiben in einem lokalen Tresor.",
          "Für Updates fragt die App die GitHub-Releases-API ab."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt",
        items: [
          "**Hobby-Übersetzer**, die Ergebnisse bearbeiten statt nur einmal klicken wollen.",
          "**Windows- oder Linux-Nutzer** mit Geduld für Modelldownloads.",
          "**Nicht geeignet** für Mac-Nutzer oder wer eine eingebaute Übersetzung will."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Mit Voreinstellungen Offline-Übersetzung erwarten.** Gemini ist vorausgewählt; für einen lokalen Server auf Custom wechseln.",
          "**Vor der OCR übersetzen.** Laut Anleitung zuerst OCR ausführen.",
          "**manga_ocr für andere Sprachen nutzen.** Es liest nur Japanisch.",
          "**Jedes Modell für jeden Zweck als frei ansehen.** Lizenz je Modell prüfen; rfdetr_seg ist auf nicht kommerzielle akademische Forschung beschränkt."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[TranslateBooksWithLLMs](/de/power-local-llm/translate-books-with-llms-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            Hauptunterschied: "Übersetzt EPUB, TXT und SRT, keine Comicbilder"
          },
          {
            App: "[GameStringer](/de/power-local-llm/gamestringer-review)",
            Plattformen: "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / source-available",
            Hauptunterschied: "Übersetzt Videospiele"
          },
          {
            App: "[Linguist](/de/power-local-llm/linguister-review)",
            Plattformen: "Chrome, Firefox",
            "Preis / Lizenz": "Kostenlos / Open Source",
            Hauptunterschied: "Übersetzt Webseiten und Untertitel"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Enthält Lumina ein Übersetzungsmodell?",
            a: "Nein. Die lokalen Modelle decken Erkennung, OCR, Inpainting und optionales Füllen ab; übersetzt wird über den eingerichteten Anbieter."
          },
          {
            q: "Welche Anbieter gibt es?",
            a: "Laut Anleitung Gemini, OpenRouter, Grok und ein eigener OpenAI-kompatibler Dienst."
          },
          {
            q: "Welche Zielsprache ist voreingestellt?",
            a: "Englisch. Sie können eine andere Sprache wählen oder einen eigenen Code eingeben."
          },
          {
            q: "Stehen API-Schlüssel in Projektdateien?",
            a: "Laut Dokumentation liegen Schlüssel in einem lokalen Tresor und nicht in .lmi-Dateien."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Lumina passt zu allen, die unter Windows oder Linux einen bearbeitbaren Open-Source-Ablauf für Comics wollen und Anbieter und Modelle selbst einrichten. Für vertrauliche Arbeit stellen Sie die Übersetzung zuerst auf einen lokalen Server um und rechnen Sie mit Handkorrekturen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Lumina-Website](https://lumina.navierr.dev), gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://lumina.navierr.dev/privacy/), gelesen am 25. Dezember 2026.",
          "[Anbieter-Anleitung](https://lumina.navierr.dev/docs/guides/translation/providers), gelesen am 25. Dezember 2026.",
          "[Repository und Versionshinweise](https://github.com/lumina-tl/lumina), gelesen am 25. Dezember 2026.",
          "[Quellcode der Übersetzungseinstellungen 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), gelesen am 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[TranslateBooksWithLLMs-Rezension](/de/power-local-llm/translate-books-with-llms-review)",
          "[GameStringer-Rezension](/de/power-local-llm/gamestringer-review)",
          "[Linguist-Rezension](/de/power-local-llm/linguister-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory)"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Avis Lumina : traducteur de mangas, chaque étape éditable",
    seoTitle: "Avis Lumina : traducteur de mangas, chaque étape éditable",
    intro: "[Lumina](https://lumina.navierr.dev) est une application de bureau gratuite sous licence MIT pour traduire mangas, manhwas et manhuas sous Windows et Linux. Cet avis montre ce qui tourne sur votre ordinateur, ce qui part chez un fournisseur et quelle version choisir, d’après le site officiel, le dépôt et le code source 0.8.0, consultés le 1er janvier 2027.",
    metaDescription: "Lumina est un traducteur de mangas gratuit et open source qui détecte, lit et nettoie les pages sur votre PC, chaque étape restant modifiable.",
    twitterDescription: "Lumina est un traducteur de mangas gratuit et open source qui détecte, lit et nettoie les pages sur votre PC, chaque étape restant modifiable.",
    audience: "Les personnes qui traduisent des planches et veulent savoir quelles étapes restent locales et lesquelles envoient des données.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "traducteur de mangas Lumina",
    targetKeywords: [
      "lumina traducteur manga",
      "lumina translator",
      "traduire manhwa application",
      "traducteur manga open source",
      "lumina tl",
      "traduire manga windows linux"
    ],
    current_models_mentioned: [
      "rtdetr",
      "manga_ocr",
      "FLUX.2 Klein 4B"
    ],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    leadAnswerBlock: "**Lumina est un traducteur de mangas gratuit et open source où chaque étape reste modifiable, avec détection, OCR et nettoyage sur votre ordinateur.** **La traduction demande un fournisseur à configurer, et le réglage par défaut est Google Gemini.**",
    quickAnswerTop: {
      fr: {
        question: "Lumina peut-elle traduire sans le cloud ?",
        answer: "Oui, en choisissant le fournisseur Custom et en le pointant vers un serveur compatible OpenAI sur votre ordinateur, comme Ollama, LM Studio ou vLLM.",
        bullets: [
          "Versions Windows et Linux ; pas encore de version macOS.",
          "Gratuite sous licence MIT.",
          "Carte graphique facultative ; le CPU suffit."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d'installer",
        anchor: "before-you-install"
      },
      {
        label: "Ce que fait Lumina",
        anchor: "overview"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Lumina",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Lumina est un éditeur de bureau qui enchaîne la traduction de bandes dessinées, de la détection au lettrage, en gardant chaque étape modifiable."
          },
          {
            type: "plain-terms",
            text: "Vous chargez des planches, l'application trouve et lit le texte, vous choisissez un traducteur, elle efface l'ancien lettrage et pose le nouveau, puis vous corrigez."
          }
        ],
        items: [
          "Version actuelle : 0.8.0, publiée le 22 décembre 2026 ; le dernier commit date du 1er janvier 2027.",
          "Exports : PNG, JPG, WebP, PDF, ZIP, CBZ, PSD et son projet .lmi.",
          "Le développeur annonce se concentrer ensuite sur les bogues et le confort du lettrage.",
          "Un seul compte est l'auteur de la plupart des commits."
        ],
        callouts: [
          {
            type: "note",
            text: "D'après le site, le dépôt et le code 0.8.0. PromptQuorum n'a ni installé ni testé Lumina."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer",
        content: "**Décidez où se fera la traduction avant d'ouvrir une planche qui compte.**",
        items: [
          "Non dit d'emblée : le [code source 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) démarre avec Gemini comme fournisseur de traduction. Une clé est requise et le texte part chez Google dès que vous traduisez avec. Changez-le dans Settings, Translation ; voir le [guide des fournisseurs](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Limites connues : les modèles ne sont pas inclus et se téléchargent dans l'application, aucun calendrier macOS n'est publié et la documentation annonce qu'une retouche manuelle est attendue.",
          "Licences : les fichiers de modèles ont leurs propres conditions. Le [guide des modèles](https://lumina.navierr.dev/docs/guides/models/choosing-models) indique que rfdetr_seg est limité à la recherche académique non commerciale à cause de ses données d'entraînement. Vérifiez aussi que vous pouvez traduire et partager les planches.",
          "Prudence : selon la [politique de confidentialité](https://lumina.navierr.dev/privacy/), le Generative Fill en cloud envoie la zone d'image et le prompt à Cloudflare. La version 0.8.0 ajoute aussi un réglage Discord Activity, désactivé tant que vous ne l'activez pas, que la politique ne mentionne pas.",
          "Alternatives : [TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review) pour les livres et sous-titres, [GameStringer](/fr/power-local-llm/gamestringer-review) pour les jeux, [Linguist](/fr/power-local-llm/linguister-review) pour les pages web."
        ]
      },
      overview: {
        id: "overview",
        title: "Ce que fait Lumina",
        content: [
          "**Chaque étape fonctionne seule ou en chaîne, et vous corrigez entre les étapes.**",
          "La détection, l'OCR et l'inpainting utilisent des modèles ONNX locaux. Le traducteur se configure à part. Vous pouvez corriger les détections, réviser le texte, ajuster les masques et formater le lettrage."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**Choisissez selon la carte graphique : DirectML couvre AMD, Intel ou NVIDIA sous Windows ; CUDA vise NVIDIA.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Windows, DirectML",
            Lien: "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
          },
          {
            "Élément": "Windows, CUDA",
            Lien: "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
          },
          {
            "Élément": "Linux, CPU",
            Lien: "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "Élément": "Linux, NVIDIA CUDA",
            Lien: "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "Élément": "Site web",
            Lien: "[lumina.navierr.dev](https://lumina.navierr.dev)"
          },
          {
            "Élément": "Code source",
            Lien: "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
          }
        ],
        note: "Version 0.8.0 (22 décembre 2026). Les paquets CUDA téléchargent et vérifient le moteur requis au premier lancement."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Lumina",
        content: [
          "**L’ordre suit le [guide de démarrage](https://lumina.navierr.dev/docs/guides/getting-started).**"
        ],
        numberedItems: [
          "Téléchargez la version DirectML, CUDA ou Linux depuis la [version v0.8.0](https://github.com/lumina-tl/lumina/releases/tag/v0.8.0), puis installez-la ou lancez-la.",
          "Dans Settings, Models, téléchargez les modèles de détection, d’OCR et d’inpainting nécessaires.",
          "Dans Settings, Translation, choisissez un fournisseur et la langue cible, puis enregistrez.",
          "Importez des images de pages ou ouvrez un projet `.lmi`.",
          "Lancez la détection, puis l’OCR, puis la traduction.",
          "Corrigez détections, texte et masques, puis exportez ou enregistrez."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        itemHeadings: true,
        content: [
          "**Le développeur n'indique aucune RAM minimale pour l'usage de base.**"
        ],
        columns: [
          "Point",
          "Ce qu’indique la documentation"
        ],
        rows: [
          {
            Point: "Système",
            "Ce qu’indique la documentation": "Windows 64 bits (10 ou plus conseillé) ou Linux 64 bits (x86_64, Wayland ou X11)"
          },
          {
            Point: "Carte graphique",
            "Ce qu’indique la documentation": "Facultative ; sur CPU seul, plus lent"
          },
          {
            Point: "Disque",
            "Ce qu’indique la documentation": "De la place pour l'application et les modèles, certains de plus de 1 Go"
          },
          {
            Point: "Internet",
            "Ce qu’indique la documentation": "Pour les modèles et la traduction cloud"
          },
          {
            Point: "Generative Fill local",
            "Ce qu’indique la documentation": "Environ 5 Go, au moins 4 Go de VRAM et 8 Go de RAM"
          }
        ],
        note: "Le choix de l'OCR compte : manga_ocr ne lit que le japonais, baberu le japonais, le chinois et l'anglais, ppocrv6 plus de 50 langues en lignes horizontales, selon le [guide des modèles](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        items: [
          "**La détection, l’OCR et l’inpainting utilisent des modèles ONNX locaux,** à télécharger dans l’application.",
          "Pour traduire sur votre machine, choisissez Custom et saisissez l’adresse d’Ollama, LM Studio ou vLLM, selon le [guide des fournisseurs](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Que le texte reste chez vous dépend de l’endroit où tourne ce serveur et de sa configuration."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Le README et les notes de version citent ces fonctions.**"
        ],
        items: [
          "**Sélection et nettoyage.** Zones, masques peints, inpainting et tampon de duplication.",
          "**Lettrage.** Texte enrichi et un Font Market pour installer des polices.",
          "**Archives.** Import ZIP, CBZ et RAR ; export des pages en ZIP ou CBZ.",
          "**Generative Fill.** FLUX.2 Klein en local ou Cloudflare Workers AI."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Un chapitre en japonais.** Utilisez manga_ocr, conçu pour le lettrage des mangas japonais.",
          "**Langues mêlées.** Essayez baberu pour des bulles en japonais, chinois et anglais.",
          "**Préserver les trames.** Choisissez lama_manga pour nettoyer le dessin au trait.",
          "**Passer le relais au lettreur.** Exportez un PSD au texte modifiable."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La politique indique : ni comptes, ni synchronisation cloud, ni télémétrie.** Le texte et le contexte à traduire vont au fournisseur choisi, et les clés restent dans un coffre local.",
          "L'application interroge l'API GitHub Releases pour les mises à jour."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Traducteurs amateurs** qui veulent retoucher plutôt qu’accepter un résultat en un clic.",
          "**Utilisateurs Windows ou Linux** patients avec les téléchargements de modèles.",
          "**Peu adapté** aux utilisateurs de Mac ou à qui veut une traduction intégrée."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Attendre une traduction hors ligne avec les réglages d’origine.** Gemini est présélectionné ; passez sur Custom pour un serveur local.",
          "**Traduire avant l’OCR.** Le guide demande de lancer l’OCR d’abord.",
          "**Utiliser manga_ocr pour d’autres langues.** Il ne lit que le japonais.",
          "**Croire chaque modèle libre pour tout usage.** Vérifiez la licence de chacun ; rfdetr_seg est réservé à la recherche universitaire non commerciale."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Traduit EPUB, TXT et SRT, pas les images"
          },
          {
            Application: "[GameStringer](/fr/power-local-llm/gamestringer-review)",
            Plateformes: "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / source disponible",
            "Différence principale": "Traduit les jeux vidéo"
          },
          {
            Application: "[Linguist](/fr/power-local-llm/linguister-review)",
            Plateformes: "Chrome, Firefox",
            "Prix / licence": "Gratuit / open source",
            "Différence principale": "Traduit pages web et sous-titres"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Lumina inclut-elle un modèle de traduction ?",
            a: "Non. Ses modèles locaux gèrent détection, OCR, inpainting et remplissage en option ; la traduction passe par le fournisseur configuré."
          },
          {
            q: "Quels fournisseurs sont proposés ?",
            a: "Selon le guide : Gemini, OpenRouter, Grok et un service personnalisé compatible OpenAI."
          },
          {
            q: "Quelle est la langue cible par défaut ?",
            a: "L'anglais. Vous pouvez en choisir une autre ou saisir un code."
          },
          {
            q: "Les clés API sont-elles dans les projets ?",
            a: "La documentation dit que les clés restent dans un coffre local et non dans les fichiers .lmi."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Lumina convient à qui veut un flux libre et modifiable pour traduire des bandes dessinées sous Windows ou Linux et accepte de configurer un fournisseur et de télécharger des modèles. Pour un travail confidentiel, passez d'abord à un serveur local et prévoyez des corrections à la main."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Lumina](https://lumina.navierr.dev), consulté le 25 décembre 2026.",
          "[Politique de confidentialité](https://lumina.navierr.dev/privacy/), consulté le 25 décembre 2026.",
          "[Guide des fournisseurs](https://lumina.navierr.dev/docs/guides/translation/providers), consulté le 25 décembre 2026.",
          "[Dépôt et notes de version](https://github.com/lumina-tl/lumina), consulté le 25 décembre 2026.",
          "[Code des réglages de traduction 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), consulté le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review)",
          "[Avis sur GameStringer](/fr/power-local-llm/gamestringer-review)",
          "[Avis sur Linguist](/fr/power-local-llm/linguister-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Reseña de Lumina: traductor de manga editable paso a paso",
    seoTitle: "Reseña de Lumina: traductor de manga editable paso a paso",
    intro: "[Lumina](https://lumina.navierr.dev) es una app de escritorio gratuita con licencia MIT para traducir manga, manhwa y manhua en Windows y Linux. Esta reseña muestra qué se ejecuta en tu equipo, qué va a un proveedor y qué versión elegir, según el sitio oficial, el repositorio y el código de la versión 0.8.0, leídos el 1 de enero de 2027.",
    metaDescription: "Lumina es un traductor de manga gratuito y de código abierto que detecta, lee y limpia páginas en tu PC y deja editar cada paso. Windows y Linux.",
    twitterDescription: "Lumina es un traductor de manga gratuito y de código abierto que detecta, lee y limpia páginas en tu PC y deja editar cada paso. Windows y Linux.",
    audience: "Quienes traducen páginas de cómic y quieren saber qué pasos corren en local y cuáles envían datos a un proveedor.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Lumina traductor de manga",
    targetKeywords: [
      "lumina traductor manga",
      "lumina translator",
      "traducir manhwa app",
      "traductor de manga codigo abierto",
      "lumina tl",
      "traducir manga windows linux"
    ],
    current_models_mentioned: [
      "rtdetr",
      "manga_ocr",
      "FLUX.2 Klein 4B"
    ],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    leadAnswerBlock: "**Lumina es un traductor de manga gratuito y de código abierto que deja editar cada paso y ejecuta detección, OCR y limpieza en tu propio ordenador.** **La traducción necesita un proveedor que configures, y el valor por defecto es Google Gemini.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede Lumina traducir sin la nube?",
        answer: "Sí, si eliges el proveedor Custom y apuntas a un servidor compatible con OpenAI en tu equipo, como Ollama, LM Studio o vLLM.",
        bullets: [
          "Versiones para Windows y Linux; todavía no para macOS.",
          "Gratuita con licencia MIT.",
          "La tarjeta gráfica es opcional; funciona con CPU."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "Qué hace Lumina",
        anchor: "overview"
      },
      {
        label: "Descarga",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Lumina",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién encaja",
        anchor: "who-should-use"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Lumina es un editor de escritorio que encadena la traducción de cómics, de la detección al rotulado, y deja editar cada paso."
          },
          {
            type: "plain-terms",
            text: "Cargas páginas, la app encuentra y lee el texto, eliges un traductor, borra el rótulo original, coloca el nuevo y tú corriges lo que falle."
          }
        ],
        items: [
          "Versión actual: 0.8.0, publicada el 22 de diciembre de 2026; el último commit es del 1 de enero de 2027.",
          "Exporta a PNG, JPG, WebP, PDF, ZIP, CBZ, PSD y su proyecto .lmi.",
          "El desarrollador dice que ahora se centrará en errores y comodidad al rotular.",
          "Una sola cuenta ha hecho la mayoría de los commits."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el sitio, el repositorio y el código 0.8.0. PromptQuorum no ha instalado ni probado Lumina."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        content: "**Decide dónde se traducirá antes de abrir una página que te importe.**",
        items: [
          "No se dice de entrada: el [código 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) arranca con Gemini como proveedor de traducción. Hace falta una clave y el texto va a Google cuando traduces con ella. Cámbialo en Settings, Translation; consulta la [guía de proveedores](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Límites conocidos: los modelos no vienen incluidos y se descargan en la app, no hay calendario publicado para macOS y la documentación indica que se espera un repaso manual.",
          "Licencias: los archivos de modelo tienen sus propias condiciones. La [guía de modelos](https://lumina.navierr.dev/docs/guides/models/choosing-models) dice que rfdetr_seg se limita a investigación académica no comercial por sus datos de entrenamiento. Comprueba además que puedes traducir y compartir las páginas.",
          "Precaución: según la [política de privacidad](https://lumina.navierr.dev/privacy/), el Generative Fill en la nube envía la zona de imagen y el prompt a Cloudflare. La versión 0.8.0 añade además un ajuste Discord Activity, apagado si no lo activas, que la política no menciona.",
          "Alternativas: [TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review) para libros y subtítulos, [GameStringer](/es/power-local-llm/gamestringer-review) para juegos, [Linguist](/es/power-local-llm/linguister-review) para páginas web."
        ]
      },
      overview: {
        id: "overview",
        title: "Qué hace Lumina",
        content: [
          "**Cada etapa funciona sola o en cadena, y puedes corregir entre etapas.**",
          "La detección, el OCR y el inpainting usan modelos ONNX locales. El traductor se configura aparte. Puedes corregir detecciones, revisar texto, ajustar máscaras y dar formato a la rotulación."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descarga",
        content: [
          "**Elige según la tarjeta: DirectML cubre AMD, Intel o NVIDIA en Windows; CUDA es para NVIDIA.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Windows, DirectML",
            Enlace: "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
          },
          {
            Elemento: "Windows, CUDA",
            Enlace: "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
          },
          {
            Elemento: "Linux, CPU",
            Enlace: "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
          },
          {
            Elemento: "Linux, NVIDIA CUDA",
            Enlace: "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
          },
          {
            Elemento: "Sitio web",
            Enlace: "[lumina.navierr.dev](https://lumina.navierr.dev)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
          }
        ],
        note: "Versión 0.8.0 (22 de diciembre de 2026). Los paquetes CUDA descargan y verifican el entorno necesario en el primer arranque."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Lumina",
        content: [
          "**El orden sigue la [guía de inicio](https://lumina.navierr.dev/docs/guides/getting-started).**"
        ],
        numberedItems: [
          "Descarga la versión DirectML, CUDA o Linux de la [publicación v0.8.0](https://github.com/lumina-tl/lumina/releases/tag/v0.8.0) e instálala o ábrela.",
          "En Settings, Models descarga los modelos de detección, OCR e inpainting que necesites.",
          "En Settings, Translation elige proveedor e idioma de destino y guarda.",
          "Importa imágenes de páginas o abre un proyecto `.lmi`.",
          "Ejecuta la detección, luego el OCR y después la traducción.",
          "Corrige detecciones, texto y máscaras y exporta o guarda."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**El desarrollador no indica RAM mínima para el uso básico.**"
        ],
        columns: [
          "Aspecto",
          "Lo que dice la documentación"
        ],
        rows: [
          {
            Aspecto: "Sistema",
            "Lo que dice la documentación": "Windows de 64 bits (10 o posterior) o Linux de 64 bits (x86_64, Wayland o X11)"
          },
          {
            Aspecto: "Tarjeta gráfica",
            "Lo que dice la documentación": "Opcional; solo con CPU va más lento"
          },
          {
            Aspecto: "Disco",
            "Lo que dice la documentación": "Espacio para la app y los modelos; algunos pasan de 1 GB"
          },
          {
            Aspecto: "Internet",
            "Lo que dice la documentación": "Para descargar modelos y traducir en la nube"
          },
          {
            Aspecto: "Generative Fill local",
            "Lo que dice la documentación": "Unos 5 GB, al menos 4 GB de VRAM y 8 GB de RAM"
          }
        ],
        note: "La elección de OCR importa: manga_ocr solo lee japonés, baberu japonés, chino e inglés, y ppocrv6 más de 50 idiomas en líneas horizontales, según la [guía de modelos](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        items: [
          "**La detección, el OCR y el inpainting usan modelos ONNX locales,** que se descargan desde la app.",
          "Para traducir en tu equipo, elige Custom e introduce la dirección de Ollama, LM Studio o vLLM, según la [guía de proveedores](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Que el texto no salga de tu equipo depende de dónde se ejecute ese servidor y cómo esté configurado."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**El README y las notas de versión enumeran estas funciones.**"
        ],
        items: [
          "**Selección y limpieza.** Zonas, máscaras pintadas, inpainting y tampón de clonar.",
          "**Rotulado.** Texto enriquecido y un Font Market para instalar fuentes.",
          "**Archivos de cómic.** Importa ZIP, CBZ y RAR; exporta páginas en ZIP o CBZ.",
          "**Generative Fill.** FLUX.2 Klein en local o Cloudflare Workers AI."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Un capítulo en japonés.** Usa manga_ocr, pensado para la rotulación del manga japonés.",
          "**Idiomas mezclados.** Prueba baberu para bocadillos en japonés, chino e inglés.",
          "**Conservar las tramas.** Elige lama_manga para limpiar dibujo de línea.",
          "**Pasar el trabajo al rotulista.** Exporta un PSD con texto editable."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La política dice que no hay cuentas, sincronización en la nube ni telemetría.** El texto y el contexto a traducir van al proveedor elegido y las claves quedan en un almacén local.",
          "La app consulta la API de GitHub Releases para buscar actualizaciones."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién encaja",
        items: [
          "**Traductores aficionados** que quieren editar en vez de aceptar el resultado de un clic.",
          "**Usuarios de Windows o Linux** con paciencia para descargar modelos.",
          "**No encaja** para usuarios de Mac o quien quiera traducción integrada."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Esperar traducción sin conexión con los ajustes iniciales.** Gemini viene preseleccionado; cambia a Custom para un servidor local.",
          "**Traducir antes del OCR.** La guía pide ejecutar primero el OCR.",
          "**Usar manga_ocr para otros idiomas.** Solo lee japonés.",
          "**Dar por libre cada modelo para cualquier uso.** Revisa la licencia de cada uno; rfdetr_seg se limita a investigación académica no comercial."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Traduce EPUB, TXT y SRT, no imágenes"
          },
          {
            App: "[GameStringer](/es/power-local-llm/gamestringer-review)",
            Plataformas: "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / código disponible",
            "Diferencia principal": "Traduce videojuegos"
          },
          {
            App: "[Linguist](/es/power-local-llm/linguister-review)",
            Plataformas: "Chrome, Firefox",
            "Precio / licencia": "Gratis / código abierto",
            "Diferencia principal": "Traduce páginas web y subtítulos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Incluye Lumina un modelo de traducción?",
            a: "No. Sus modelos locales cubren detección, OCR, inpainting y relleno opcional; la traducción usa el proveedor que configures."
          },
          {
            q: "¿Qué proveedores puedo elegir?",
            a: "Según la guía: Gemini, OpenRouter, Grok y un servicio propio compatible con OpenAI."
          },
          {
            q: "¿Cuál es el idioma de destino por defecto?",
            a: "Inglés. Puedes elegir otro o escribir un código."
          },
          {
            q: "¿Las claves API se guardan en los proyectos?",
            a: "La documentación dice que las claves van en un almacén local y no en los archivos .lmi."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Lumina encaja si quieres un flujo editable y de código abierto para traducir cómics en Windows o Linux y no te importa configurar un proveedor y descargar modelos. Para trabajo privado, cambia primero a un servidor local y cuenta con corregir a mano."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Lumina](https://lumina.navierr.dev), leído el 25 de diciembre de 2026.",
          "[Política de privacidad](https://lumina.navierr.dev/privacy/), leído el 25 de diciembre de 2026.",
          "[Guía de proveedores](https://lumina.navierr.dev/docs/guides/translation/providers), leído el 25 de diciembre de 2026.",
          "[Repositorio y notas de versión](https://github.com/lumina-tl/lumina), leído el 25 de diciembre de 2026.",
          "[Código de ajustes de traducción 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), leído el 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review)",
          "[Análisis de GameStringer](/es/power-local-llm/gamestringer-review)",
          "[Análisis de Linguist](/es/power-local-llm/linguister-review)",
          "[Directorio de software de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Análise do Lumina: tradutor de mangá com etapas editáveis",
    seoTitle: "Análise do Lumina: tradutor de mangá com etapas editáveis",
    intro: "[Lumina](https://lumina.navierr.dev) é um app de desktop gratuito sob licença MIT para traduzir mangá, manhwa e manhua no Windows e no Linux. Esta análise mostra o que roda no seu computador, o que vai para um provedor e qual versão escolher, a partir do site oficial, do repositório e do código da versão 0.8.0, lidos em 1º de janeiro de 2027.",
    metaDescription: "O Lumina é um tradutor de mangá gratuito e de código aberto que detecta, lê e limpa páginas no seu PC e deixa editar cada etapa. Windows e Linux.",
    twitterDescription: "O Lumina é um tradutor de mangá gratuito e de código aberto que detecta, lê e limpa páginas no seu PC e deixa editar cada etapa. Windows e Linux.",
    audience: "Quem traduz páginas de quadrinhos e quer saber quais etapas rodam no computador e quais enviam dados a um provedor.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Lumina tradutor de mangá",
    targetKeywords: [
      "lumina tradutor de mangá",
      "lumina translator",
      "traduzir manhwa app",
      "tradutor de mangá open source",
      "lumina tl",
      "traduzir mangá windows linux"
    ],
    current_models_mentioned: [
      "rtdetr",
      "manga_ocr",
      "FLUX.2 Klein 4B"
    ],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    leadAnswerBlock: "**O Lumina é um tradutor de mangá gratuito e de código aberto que deixa editar cada etapa e roda detecção, OCR e limpeza no seu computador.** **A tradução precisa de um provedor configurado por você, e o padrão é o Google Gemini.**",
    quickAnswerTop: {
      pt: {
        question: "O Lumina consegue traduzir sem a nuvem?",
        answer: "Sim, se você escolher o provedor Custom e apontar para um servidor compatível com OpenAI no seu computador, como Ollama, LM Studio ou vLLM.",
        bullets: [
          "Versões para Windows e Linux; ainda não para macOS.",
          "Gratuito sob a licença MIT.",
          "Placa de vídeo é opcional; a CPU dá conta."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que o Lumina faz",
        anchor: "overview"
      },
      {
        label: "Como baixar",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Lumina",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Lumina é um editor de desktop que encadeia a tradução de quadrinhos, da detecção ao letreiramento, e deixa cada etapa editável."
          },
          {
            type: "plain-terms",
            text: "Você carrega as páginas, o app acha e lê o texto, você escolhe um tradutor, ele apaga o letreiro original, coloca o novo e você corrige."
          }
        ],
        items: [
          "Versão atual: 0.8.0, publicada em 22 de dezembro de 2026; o último commit é de 1º de janeiro de 2027.",
          "Exporta PNG, JPG, WebP, PDF, ZIP, CBZ, PSD e o projeto próprio .lmi.",
          "O desenvolvedor diz que o próximo foco são bugs e conforto no letreiramento.",
          "Uma única conta fez a maioria dos commits."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no site, no repositório e no código 0.8.0. A PromptQuorum não instalou nem testou o Lumina."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        content: "**Decida onde a tradução vai rodar antes de abrir uma página importante.**",
        items: [
          "Não é dito de cara: o [código 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) começa com o Gemini como provedor de tradução. É preciso uma chave, e o texto vai para o Google quando você traduz com ela. Mude em Settings, Translation; veja o [guia de provedores](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Limites conhecidos: os modelos não vêm incluídos e são baixados no app, não há cronograma publicado para macOS e a documentação diz que se espera uma revisão manual.",
          "Licenças: os arquivos de modelo têm termos próprios. O [guia de modelos](https://lumina.navierr.dev/docs/guides/models/choosing-models) diz que o rfdetr_seg é restrito a pesquisa acadêmica não comercial por causa dos dados de treino. Confira também se você pode traduzir e compartilhar as páginas.",
          "Cuidado: segundo a [política de privacidade](https://lumina.navierr.dev/privacy/), o Generative Fill na nuvem envia a área da imagem e o prompt à Cloudflare. A versão 0.8.0 ainda traz um ajuste Discord Activity, desligado até você ativar, que a política não menciona.",
          "Alternativas: [TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review) para livros e legendas, [GameStringer](/pt/power-local-llm/gamestringer-review) para jogos, [Linguist](/pt/power-local-llm/linguister-review) para páginas web."
        ]
      },
      overview: {
        id: "overview",
        title: "O que o Lumina faz",
        content: [
          "**Cada etapa roda sozinha ou em sequência, e você corrige entre elas.**",
          "Detecção, OCR e inpainting usam modelos ONNX locais. O tradutor é configurado à parte. Você pode corrigir detecções, revisar o texto, ajustar máscaras e formatar o letreiramento."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como baixar",
        content: [
          "**Escolha pela placa: DirectML cobre AMD, Intel ou NVIDIA no Windows; CUDA é para NVIDIA.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Windows, DirectML",
            Link: "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
          },
          {
            Item: "Windows, CUDA",
            Link: "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
          },
          {
            Item: "Linux, CPU",
            Link: "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
          },
          {
            Item: "Linux, NVIDIA CUDA",
            Link: "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
          },
          {
            Item: "Site",
            Link: "[lumina.navierr.dev](https://lumina.navierr.dev)"
          },
          {
            Item: "Código-fonte",
            Link: "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
          },
          {
            Item: "Política de privacidade",
            Link: "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
          }
        ],
        note: "Versão 0.8.0 (22 de dezembro de 2026). Os pacotes CUDA baixam e verificam o ambiente necessário na primeira execução."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Lumina",
        content: [
          "**A ordem segue o [guia de primeiros passos](https://lumina.navierr.dev/docs/guides/getting-started).**"
        ],
        numberedItems: [
          "Baixe a versão DirectML, CUDA ou Linux do [lançamento v0.8.0](https://github.com/lumina-tl/lumina/releases/tag/v0.8.0) e instale ou abra.",
          "Em Settings, Models baixe os modelos de detecção, OCR e inpainting necessários.",
          "Em Settings, Translation escolha o provedor e o idioma de destino e salve.",
          "Importe imagens de páginas ou abra um projeto `.lmi`.",
          "Rode a detecção, depois o OCR e então a tradução.",
          "Corrija detecções, texto e máscaras e exporte ou salve."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**O desenvolvedor não informa RAM mínima para o uso básico.**"
        ],
        columns: [
          "Item",
          "O que a documentação informa"
        ],
        rows: [
          {
            Item: "Sistema",
            "O que a documentação informa": "Windows 64 bits (10 ou mais novo) ou Linux 64 bits (x86_64, Wayland ou X11)"
          },
          {
            Item: "Placa de vídeo",
            "O que a documentação informa": "Opcional; só com CPU fica mais lento"
          },
          {
            Item: "Disco",
            "O que a documentação informa": "Espaço para o app e os modelos; alguns passam de 1 GB"
          },
          {
            Item: "Internet",
            "O que a documentação informa": "Para baixar modelos e traduzir na nuvem"
          },
          {
            Item: "Generative Fill local",
            "O que a documentação informa": "Cerca de 5 GB, no mínimo 4 GB de VRAM e 8 GB de RAM"
          }
        ],
        note: "A escolha do OCR importa: manga_ocr lê só japonês, baberu japonês, chinês e inglês, e ppocrv6 mais de 50 idiomas em linhas horizontais, segundo o [guia de modelos](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        items: [
          "**Detecção, OCR e inpainting usam modelos ONNX locais,** baixados dentro do app.",
          "Para traduzir na sua máquina, escolha Custom e informe o endereço do Ollama, LM Studio ou vLLM, segundo o [guia de provedores](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "Se o texto fica no seu computador depende de onde esse servidor roda e de como está configurado."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**O README e as notas de versão listam estas funções.**"
        ],
        items: [
          "**Seleção e limpeza.** Áreas, máscaras pintadas, inpainting e carimbo de clonagem.",
          "**Letreiramento.** Texto formatado e um Font Market para instalar fontes.",
          "**Arquivos de HQ.** Importa ZIP, CBZ e RAR; exporta páginas em ZIP ou CBZ.",
          "**Generative Fill.** FLUX.2 Klein local ou Cloudflare Workers AI."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Um capítulo em japonês.** Use o manga_ocr, feito para o letreiramento de mangá japonês.",
          "**Idiomas misturados.** Experimente o baberu para balões em japonês, chinês e inglês.",
          "**Preservar as retículas.** Escolha o lama_manga para limpar arte de linha.",
          "**Passar para o letrista.** Exporte um PSD com texto editável."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A política diz que não há contas, sincronização na nuvem nem telemetria.** O texto e o contexto a traduzir vão ao provedor escolhido, e as chaves ficam em um cofre local.",
          "O app consulta a API do GitHub Releases para atualizações."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Tradutores amadores** que querem editar em vez de aceitar o resultado de um clique.",
          "**Quem usa Windows ou Linux** e tem paciência para baixar modelos.",
          "**Não serve** para quem usa Mac ou quer tradução embutida."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar tradução offline com os ajustes padrão.** O Gemini vem selecionado; mude para Custom para um servidor local.",
          "**Traduzir antes do OCR.** O guia manda rodar o OCR primeiro.",
          "**Usar o manga_ocr em outros idiomas.** Ele lê só japonês.",
          "**Achar todo modelo livre para qualquer uso.** Confira a licença de cada um; o rfdetr_seg é restrito a pesquisa acadêmica não comercial."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Traduz EPUB, TXT e SRT, não imagens"
          },
          {
            App: "[GameStringer](/pt/power-local-llm/gamestringer-review)",
            Plataformas: "Windows, Mac, Linux",
            "Preço / licença": "Grátis / código disponível",
            "Principal diferença": "Traduz videogames"
          },
          {
            App: "[Linguist](/pt/power-local-llm/linguister-review)",
            Plataformas: "Chrome, Firefox",
            "Preço / licença": "Grátis / código aberto",
            "Principal diferença": "Traduz páginas web e legendas"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Lumina traz um modelo de tradução?",
            a: "Não. Os modelos locais cobrem detecção, OCR, inpainting e preenchimento opcional; a tradução usa o provedor configurado."
          },
          {
            q: "Quais provedores posso escolher?",
            a: "Segundo o guia: Gemini, OpenRouter, Grok e um serviço próprio compatível com OpenAI."
          },
          {
            q: "Qual é o idioma de destino padrão?",
            a: "Inglês. Você pode escolher outro ou digitar um código."
          },
          {
            q: "As chaves de API ficam nos projetos?",
            a: "A documentação diz que ficam em um cofre local e não nos arquivos .lmi."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Lumina serve para quem quer um fluxo editável e de código aberto para traduzir quadrinhos no Windows ou Linux e topa configurar um provedor e baixar modelos. Para trabalho privado, mude antes para um servidor local e conte com correções à mão."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Lumina](https://lumina.navierr.dev), lido em 25 de dezembro de 2026.",
          "[Política de privacidade](https://lumina.navierr.dev/privacy/), lido em 25 de dezembro de 2026.",
          "[Guia de provedores](https://lumina.navierr.dev/docs/guides/translation/providers), lido em 25 de dezembro de 2026.",
          "[Repositório e notas de versão](https://github.com/lumina-tl/lumina), lido em 25 de dezembro de 2026.",
          "[Código dos ajustes de tradução 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), lido em 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review)",
          "[Análise do GameStringer](/pt/power-local-llm/gamestringer-review)",
          "[Análise do Linguist](/pt/power-local-llm/linguister-review)",
          "[Diretório de software de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "漫画翻訳Luminaレビュー：全工程を手直しできる",
    seoTitle: "漫画翻訳Luminaレビュー：全工程を手直しできる",
    intro: "[Lumina](https://lumina.navierr.dev)は、漫画、マンファ、マンホアをWindowsとLinuxで翻訳する、MITライセンスの無料デスクトップアプリです。本レビューは2027年1月1日に確認した公式サイト、リポジトリ、バージョン0.8.0のソースコードをもとに、PC内で動く処理、提供元に送る情報、選ぶビルドを示します。",
    metaDescription: "Luminaは無料のオープンソース漫画翻訳アプリです。文字検出、OCR、消し込みをPC上で行い、各工程を編集できます。Windows・Linux対応。",
    twitterDescription: "Luminaは無料のオープンソース漫画翻訳アプリです。文字検出、OCR、消し込みをPC上で行い、各工程を編集できます。Windows・Linux対応。",
    audience: "漫画ページを翻訳したく、どの処理がPC内で動き、どれが外部にデータを送るか知りたい人。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Lumina 漫画翻訳",
    targetKeywords: [
      "lumina 漫画翻訳",
      "lumina translator",
      "韓国漫画 翻訳 アプリ",
      "オープンソース 漫画翻訳",
      "lumina tl",
      "漫画翻訳 windows linux"
    ],
    current_models_mentioned: [
      "rtdetr",
      "manga_ocr",
      "FLUX.2 Klein 4B"
    ],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    leadAnswerBlock: "**Luminaは全工程を手直しでき、文字検出、OCR、消し込みを自分のPCで行う、無料のオープンソース漫画翻訳アプリです。** **翻訳には提供元の設定が必要で、初期設定はGoogle Geminiです。**",
    quickAnswerTop: {
      ja: {
        question: "Luminaはクラウドなしで翻訳できますか？",
        answer: "はい。プロバイダーでCustomを選び、OllamaやLM Studio、vLLMなどPC上のOpenAI互換サーバーを指定すれば可能です。",
        bullets: [
          "WindowsとLinux向けです。macOS版はまだありません。",
          "MITライセンスで無料です。",
          "GPUは任意で、CPUでも動きます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる答え",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "Luminaの機能の流れ",
        anchor: "overview"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Luminaの始め方",
        anchor: "setup"
      },
      {
        label: "動作条件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "代わりの選択肢",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Luminaは、文字検出から写植まで漫画翻訳の流れを実行し、各段階を編集できるデスクトップエディターです。"
          },
          {
            type: "plain-terms",
            text: "ページを読み込むと文字を探して読み取り、翻訳先を選ぶと元の文字を消して新しい文字を配置し、誤りは手直しします。"
          }
        ],
        items: [
          "現行版は0.8.0（2026年12月22日公開）で、最新のコミットは2027年1月1日です。",
          "書き出し形式はPNG、JPG、WebP、PDF、ZIP、CBZ、PSDと独自の.lmiです。",
          "開発者は今後、不具合と写植のしやすさに注力するとしています。",
          "コミットの大半は1つのアカウントによるものです。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式サイト、リポジトリ、0.8.0のソースに基づきます。PromptQuorumはLuminaをインストール・テストしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に",
        content: "**大事なページを開く前に、どこで翻訳するかを決めてください。**",
        items: [
          "最初に目立たない点：[0.8.0のソース](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)では翻訳プロバイダーの初期値がGeminiです。APIキーが必要で、そのキーで翻訳を実行すると本文がGoogleに送られます。Settings、Translationで変更できます（[プロバイダーの手順](https://lumina.navierr.dev/docs/guides/translation/providers)）。",
          "既知の制限：モデルは同梱されずアプリ内で取得します。macOS版の予定は公表されておらず、ドキュメントは手作業の仕上げが前提としています。",
          "ライセンス：モデルには個別の条件があります。[モデルの手順](https://lumina.navierr.dev/docs/guides/models/choosing-models)によると、rfdetr_segは学習データの都合で学術・非商用研究に限られます。ページを翻訳・共有してよいかも確認してください。",
          "注意：[プライバシーポリシー](https://lumina.navierr.dev/privacy/)によると、クラウドのGenerative Fillは選択した画像範囲とプロンプトをCloudflareに送ります。0.8.0ではDiscord Activityの設定も追加され、有効にしない限りオフですが、ポリシーには記載がありません。",
          "代わりの選択肢：本や字幕は[TranslateBooksWithLLMs](/ja/power-local-llm/translate-books-with-llms-review)、ゲームは[GameStringer](/ja/power-local-llm/gamestringer-review)、Webページは[Linguist](/ja/power-local-llm/linguister-review)。"
        ]
      },
      overview: {
        id: "overview",
        title: "Luminaの機能の流れ",
        content: [
          "**各段階は個別にも一括でも実行でき、段階の間で修正できます。**",
          "検出、OCR、インペイントはローカルのONNXモデルを使います。翻訳は別に設定します。検出の修正、本文の校正、マスクの調整、写植の書式設定ができます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**グラフィックカードで選びます。WindowsのDirectMLはAMD・Intel・NVIDIA対応、CUDAはNVIDIA向けです。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "Windows（DirectML）",
            "リンク": "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
          },
          {
            "項目": "Windows（CUDA）",
            "リンク": "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
          },
          {
            "項目": "Linux（CPU）",
            "リンク": "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "項目": "Linux（NVIDIA CUDA）",
            "リンク": "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "項目": "公式サイト",
            "リンク": "[lumina.navierr.dev](https://lumina.navierr.dev)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
          }
        ],
        note: "バージョン0.8.0（2026年12月22日）。CUDA版は初回起動時に必要なランタイムを取得して検証します。"
      },
      setup: {
        id: "setup",
        title: "Luminaの始め方",
        content: [
          "**手順は[スタートガイド](https://lumina.navierr.dev/docs/guides/getting-started)に沿っています。**"
        ],
        numberedItems: [
          "[v0.8.0のリリース](https://github.com/lumina-tl/lumina/releases/tag/v0.8.0)からDirectML版、CUDA版、Linux版のいずれかを入手して導入または起動します。",
          "Settings、Modelsで必要な検出、OCR、インペイントのモデルをダウンロードします。",
          "Settings、Translationで提供元と翻訳先言語を選んで保存します。",
          "ページ画像を読み込むか、保存した`.lmi`プロジェクトを開きます。",
          "検出、OCR、翻訳の順に実行します。",
          "検出結果、文章、マスクを直し、書き出すか保存します。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作条件",
        itemHeadings: true,
        content: [
          "**基本の作業について、最小RAMは示されていません。**"
        ],
        columns: [
          "項目",
          "ドキュメントの記載"
        ],
        rows: [
          {
            "項目": "OS",
            "ドキュメントの記載": "64ビットWindows（10以降推奨）または64ビットLinux（x86_64、Wayland/X11）"
          },
          {
            "項目": "GPU",
            "ドキュメントの記載": "任意。CPUのみは遅くなります"
          },
          {
            "項目": "ディスク",
            "ドキュメントの記載": "アプリとモデル分。1GB超のモデルもあります"
          },
          {
            "項目": "ネット接続",
            "ドキュメントの記載": "モデル取得とクラウド翻訳に使用"
          },
          {
            "項目": "ローカルGenerative Fill",
            "ドキュメントの記載": "約5GBの取得、VRAM 4GB以上とRAM 8GB以上"
          }
        ],
        note: "OCRの選択が重要です。[モデルの手順](https://lumina.navierr.dev/docs/guides/models/choosing-models)によると、manga_ocrは日本語専用、baberuは日・中・英、ppocrv6は50以上の言語の横書きに対応します。回転した日本語の文字にはmanga_ocrかbaberuが勧められています。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "**検出、OCR、インペイントはローカルのONNXモデルで動き、**アプリ内でダウンロードします。",
          "翻訳を自分のPCで行うには、[提供元ガイド](https://lumina.navierr.dev/docs/guides/translation/providers)に従いCustomを選び、Ollama、LM Studio、vLLMのアドレスを入力します。",
          "文章がPC内にとどまるかは、そのサーバーの場所と設定次第です。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**READMEとリリースノートには次の機能が挙げられています。**"
        ],
        items: [
          "**選択と消去。** 範囲選択、マスク塗り、インペイント、コピースタンプ。",
          "**写植。** リッチテキスト編集と、フォントを追加できるFont Market。",
          "**漫画アーカイブ。** ZIP・CBZ・RARを読み込み、ZIPかCBZで書き出せます。",
          "**Generative Fill。** ローカルのFLUX.2 KleinかCloudflare Workers AI。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**日本語の話。** 日本の漫画の書き文字向けのmanga_ocrを使います。",
          "**複数言語。** 日本語、中国語、英語の吹き出しにはbaberuを試します。",
          "**トーンを残す。** 線画の消し込みにはlama_mangaを選びます。",
          "**写植担当に渡す。** 文字を編集できるPSDで書き出します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**ポリシーはアカウント、クラウド同期、テレメトリはないとしています。** 翻訳する本文と文脈は選んだプロバイダーに送られ、キーはローカルの保管庫に置かれます。",
          "更新確認のためGitHub Releases APIを参照します。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**趣味で翻訳し**、ワンクリックの結果より手直しを重視する人。",
          "**WindowsかLinuxで**モデルの取得をいとわない人。",
          "**不向き：** Macの利用者や、翻訳内蔵を求める人。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**初期設定のままオフライン翻訳を期待する。** Geminiが選ばれています。ローカルサーバーならCustomに切り替えます。",
          "**OCRの前に翻訳する。** ガイドは先にOCRを実行するよう指示しています。",
          "**manga_ocrを他言語に使う。** 日本語専用です。",
          "**どのモデルも自由に使えると考える。** モデルごとにライセンスを確認してください。rfdetr_segは学術・非商用研究に限られます。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "代わりの選択肢",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[TranslateBooksWithLLMs](/ja/power-local-llm/translate-books-with-llms-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / AGPL-3.0",
            "主な違い": "EPUB・TXT・SRTの翻訳。漫画画像ではない"
          },
          {
            "アプリ": "[GameStringer](/ja/power-local-llm/gamestringer-review)",
            "対応OS": "Windows、Mac、Linux",
            "価格 / ライセンス": "無料 / ソース公開型",
            "主な違い": "ゲームの翻訳"
          },
          {
            "アプリ": "[Linguist](/ja/power-local-llm/linguister-review)",
            "対応OS": "Chrome、Firefox",
            "価格 / ライセンス": "無料 / オープンソース",
            "主な違い": "Webページと字幕の翻訳"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "翻訳モデルは入っていますか？",
            a: "いいえ。ローカルモデルは検出・OCR・インペイント・任意の生成用で、翻訳は設定したプロバイダーが行います。"
          },
          {
            q: "どのプロバイダーを選べますか？",
            a: "手順書ではGemini、OpenRouter、Grok、OpenAI互換のCustomです。"
          },
          {
            q: "翻訳先の初期言語は？",
            a: "英語です。日本語に変えるには、設定で言語を選ぶかコードを入力してください。"
          },
          {
            q: "APIキーは作業ファイルに保存されますか？",
            a: "ドキュメントによるとローカルの保管庫に置かれ、.lmiには含まれません。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Luminaは、WindowsかLinuxで編集できるオープンソースの漫画翻訳ツールを求め、プロバイダーの設定とモデルの取得を受け入れられる人向けです。非公開の作業では先にローカルサーバーへ切り替え、手直しを前提にしてください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Lumina公式サイト](https://lumina.navierr.dev)（2026年12月25日閲覧）",
          "[プライバシーポリシー](https://lumina.navierr.dev/privacy/)（2026年12月25日閲覧）",
          "[翻訳プロバイダーの手順](https://lumina.navierr.dev/docs/guides/translation/providers)（2026年12月25日閲覧）",
          "[リポジトリとリリースノート](https://github.com/lumina-tl/lumina)（2026年12月25日閲覧）",
          "[0.8.0の翻訳設定のソース](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)（2026年12月25日閲覧）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[TranslateBooksWithLLMsレビュー](/ja/power-local-llm/translate-books-with-llms-review)",
          "[GameStringerレビュー](/ja/power-local-llm/gamestringer-review)",
          "[Linguistレビュー](/ja/power-local-llm/linguister-review)",
          "[ローカルAIソフト一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "漫画翻译工具 Lumina 评测：每一步都可修改",
    seoTitle: "漫画翻译工具 Lumina 评测：每一步都可修改",
    intro: "[Lumina](https://lumina.navierr.dev) 是一款采用 MIT 许可证的免费桌面应用，可在 Windows 和 Linux 上翻译日漫、韩漫和国漫。本评测依据 2027 年 1 月 1 日查阅的官网、代码仓库和 0.8.0 源代码，说明哪些步骤在本机运行、哪些内容发给服务商，以及该选哪个版本。",
    metaDescription: "Lumina 是免费开源的漫画翻译工具，在本机完成文字检测、OCR 和去字，每一步都可编辑。支持 Windows 和 Linux。",
    twitterDescription: "Lumina 是免费开源的漫画翻译工具，在本机完成文字检测、OCR 和去字，每一步都可编辑。支持 Windows 和 Linux。",
    audience: "想翻译漫画页面、并想知道哪些步骤在本地运行、哪些会向服务商发送数据的人。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Lumina 漫画翻译",
    targetKeywords: [
      "lumina 漫画翻译",
      "lumina translator",
      "韩漫翻译软件",
      "开源漫画翻译工具",
      "lumina tl",
      "漫画翻译 windows linux"
    ],
    current_models_mentioned: [
      "rtdetr",
      "manga_ocr",
      "FLUX.2 Klein 4B"
    ],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    leadAnswerBlock: "**Lumina 是免费开源的漫画翻译工具，每一步都可修改，文字检测、OCR 和去字都在您自己的电脑上完成。** **翻译需要自行配置服务商，默认设置是 Google Gemini。**",
    quickAnswerTop: {
      zh: {
        question: "Lumina 能不用云端翻译吗？",
        answer: "可以。选择 Custom 服务商，并指向本机的 OpenAI 兼容服务器，例如 Ollama、LM Studio 或 vLLM。",
        bullets: [
          "提供 Windows 和 Linux 版本，暂无 macOS 版本。",
          "MIT 许可，免费使用。",
          "显卡可选，CPU 也能运行。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装之前",
        anchor: "before-you-install"
      },
      {
        label: "Lumina 的工作流程",
        anchor: "overview"
      },
      {
        label: "下载",
        anchor: "get-it"
      },
      {
        label: "如何配置 Lumina",
        anchor: "setup"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Lumina 是一款桌面编辑器，把漫画翻译从文字检测到嵌字串成流程，且每一步都可修改。"
          },
          {
            type: "plain-terms",
            text: "导入页面后，应用找出并读取文字，你选择翻译服务，它清除原文、排入译文，你再修正错误。"
          }
        ],
        items: [
          "当前版本 0.8.0（2026 年 12 月 22 日发布）；最近一次提交为 2027 年 1 月 1 日。",
          "可导出 PNG、JPG、WebP、PDF、ZIP、CBZ、PSD 和自有的 .lmi 项目文件。",
          "开发者表示接下来专注修复问题和改善嵌字体验。",
          "绝大多数提交来自同一个账号。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据官网、仓库和 0.8.0 源代码。PromptQuorum 未安装或测试 Lumina。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装之前",
        content: "**打开重要页面之前，先决定翻译在哪里进行。**",
        items: [
          "首页没有突出说明的点：[0.8.0 源代码](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)中翻译服务默认是 Gemini。需要 API 密钥，用该密钥翻译时文本会发送给 Google。可在 Settings 的 Translation 中更改，见[服务商指南](https://lumina.navierr.dev/docs/guides/translation/providers)。",
          "已知限制：模型不随应用附带，需在应用内下载；macOS 版本没有公布时间表；文档指出结果需要人工润色。",
          "许可：模型文件有各自的条款。[模型指南](https://lumina.navierr.dev/docs/guides/models/choosing-models)称 rfdetr_seg 因训练数据限制，仅限学术、非商业研究。也请确认你有权翻译和分享这些页面。",
          "需要留意：按[隐私政策](https://lumina.navierr.dev/privacy/)，云端 Generative Fill 会把所选图像区域和提示词发给 Cloudflare。0.8.0 还新增了 Discord Activity 设置，不开启即关闭，政策中未提及。",
          "替代选择：书籍和字幕用 [TranslateBooksWithLLMs](/zh/power-local-llm/translate-books-with-llms-review)，游戏用 [GameStringer](/zh/power-local-llm/gamestringer-review)，网页用 [Linguist](/zh/power-local-llm/linguister-review)。"
        ]
      },
      overview: {
        id: "overview",
        title: "Lumina 的工作流程",
        content: [
          "**各步骤可单独或整体运行，步骤之间可以手动修正。**",
          "检测、OCR 和修补使用本地 ONNX 模型。翻译服务单独配置。可以修正检测框、修改译文、调整清除蒙版和设置字体样式。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "下载",
        content: [
          "**按显卡选择：Windows 的 DirectML 版支持 AMD、Intel 或 NVIDIA；CUDA 版面向 NVIDIA。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "Windows（DirectML）",
            "链接": "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
          },
          {
            "项目": "Windows（CUDA）",
            "链接": "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
          },
          {
            "项目": "Linux（CPU）",
            "链接": "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "项目": "Linux（NVIDIA CUDA）",
            "链接": "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "项目": "官网",
            "链接": "[lumina.navierr.dev](https://lumina.navierr.dev)"
          },
          {
            "项目": "源代码",
            "链接": "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
          },
          {
            "项目": "隐私政策",
            "链接": "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
          }
        ],
        note: "版本 0.8.0（2026 年 12 月 22 日）。CUDA 版首次启动时会下载并校验所需运行库。"
      },
      setup: {
        id: "setup",
        title: "如何配置 Lumina",
        content: [
          "**步骤依照[入门指南](https://lumina.navierr.dev/docs/guides/getting-started)。**"
        ],
        numberedItems: [
          "从 [v0.8.0 发布页](https://github.com/lumina-tl/lumina/releases/tag/v0.8.0)下载 DirectML、CUDA 或 Linux 版本并安装或启动。",
          "在 Settings、Models 中下载所需的检测、OCR 和修复模型。",
          "在 Settings、Translation 中选择服务商和目标语言并保存。",
          "导入页面图片或打开已保存的 `.lmi` 项目。",
          "依次运行检测、OCR、翻译。",
          "修正检测框、文字和蒙版，然后导出或保存。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "运行要求",
        itemHeadings: true,
        content: [
          "**开发者未给出基础流程的最低内存要求。**"
        ],
        columns: [
          "项目",
          "文档说明"
        ],
        rows: [
          {
            "项目": "系统",
            "文档说明": "64 位 Windows（建议 10 及以上）或 64 位 Linux（x86_64，Wayland/X11）"
          },
          {
            "项目": "显卡",
            "文档说明": "可选；仅用 CPU 会更慢"
          },
          {
            "项目": "磁盘",
            "文档说明": "应用和模型所需空间，部分模型超过 1 GB"
          },
          {
            "项目": "网络",
            "文档说明": "用于下载模型和云端翻译"
          },
          {
            "项目": "本地 Generative Fill",
            "文档说明": "下载约 5 GB，至少 4 GB 显存和 8 GB 内存"
          }
        ],
        note: "OCR 的选择很重要：按[模型指南](https://lumina.navierr.dev/docs/guides/models/choosing-models)，manga_ocr 只识别日文，baberu 支持日、中、英，ppocrv6 支持 50 多种语言的横排文字。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**检测、OCR 和修复使用本地 ONNX 模型，**在应用内下载。",
          "如需在本机翻译，按[服务商指南](https://lumina.navierr.dev/docs/guides/translation/providers)选择 Custom，填入 Ollama、LM Studio 或 vLLM 的地址。",
          "文字是否留在本机，取决于该服务运行在哪里以及如何配置。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**README 和发布说明列出了以下功能。**"
        ],
        items: [
          "**选区与清除。** 选择区域、涂抹蒙版、修补和仿制图章。",
          "**嵌字。** 富文本控制，以及可安装字体的 Font Market。",
          "**漫画压缩包。** 导入 ZIP、CBZ、RAR，可导出为 ZIP 或 CBZ。",
          "**Generative Fill。** 本地 FLUX.2 Klein 或 Cloudflare Workers AI。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**日语章节。** 使用专为日漫字体设计的 manga_ocr。",
          "**多语言混排。** 日、中、英对话框可试 baberu。",
          "**保留网点。** 线稿去字选择 lama_manga。",
          "**交给嵌字者。** 导出文字可编辑的 PSD。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**隐私政策称没有账号、云同步和遥测。** 待翻译的文本和上下文发给你选择的服务商，密钥存放在本地密钥库。",
          "应用通过 GitHub Releases 接口检查更新。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**业余翻译者**，愿意动手修改而不满足于一键结果。",
          "**Windows 或 Linux 用户**，不介意下载模型。",
          "**不适合** Mac 用户，或想要内置翻译的人。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为默认设置即可离线翻译。** 默认选中 Gemini；使用本地服务请改为 Custom。",
          "**未做 OCR 就翻译。** 指南要求先运行 OCR。",
          "**用 manga_ocr 识别其他语言。** 它只支持日语。",
          "**以为每个模型都可任意使用。** 请逐一查看许可证；rfdetr_seg 仅限学术、非商业研究。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[TranslateBooksWithLLMs](/zh/power-local-llm/translate-books-with-llms-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "翻译 EPUB、TXT、SRT，不处理漫画图片"
          },
          {
            "应用": "[GameStringer](/zh/power-local-llm/gamestringer-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费 / 源码可得",
            "主要区别": "翻译电子游戏"
          },
          {
            "应用": "[Linguist](/zh/power-local-llm/linguister-review)",
            "平台": "Chrome、Firefox",
            "价格 / 许可": "免费 / 开源",
            "主要区别": "翻译网页和字幕"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Lumina 自带翻译模型吗？",
            a: "没有。本地模型负责检测、OCR、修补和可选的生成填充，翻译由你配置的服务完成。"
          },
          {
            q: "可以选哪些服务？",
            a: "指南列出 Gemini、OpenRouter、Grok 以及 OpenAI 兼容的自定义服务。"
          },
          {
            q: "默认目标语言是什么？",
            a: "英语。翻成中文需在设置中选择语言或输入语言代码。"
          },
          {
            q: "API 密钥会存进项目文件吗？",
            a: "文档称密钥存放在本地密钥库，不写入 .lmi 文件。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想在 Windows 或 Linux 上用可修改的开源流程翻译漫画，并愿意配置服务商、下载模型，Lumina 值得考虑。处理私密内容时先切换到本地服务器，并准备手工校对。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Lumina 官网](https://lumina.navierr.dev)，2026 年 12 月 25 日读取。",
          "[隐私政策](https://lumina.navierr.dev/privacy/)，2026 年 12 月 25 日读取。",
          "[翻译服务指南](https://lumina.navierr.dev/docs/guides/translation/providers)，2026 年 12 月 25 日读取。",
          "[代码仓库与版本说明](https://github.com/lumina-tl/lumina)，2026 年 12 月 25 日读取。",
          "[0.8.0 翻译设置源代码](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)，2026 年 12 月 25 日读取。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[TranslateBooksWithLLMs 评测](/zh/power-local-llm/translate-books-with-llms-review)",
          "[GameStringer 评测](/zh/power-local-llm/gamestringer-review)",
          "[Linguist 评测](/zh/power-local-llm/linguister-review)",
          "[本地 AI 软件目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Lumina: مترجم مانغا قابل للتعديل خطوة بخطوة",
    seoTitle: "مراجعة Lumina: مترجم مانغا قابل للتعديل خطوة بخطوة",
    intro: "[Lumina](https://lumina.navierr.dev) تطبيق مكتبي مجاني برخصة MIT لترجمة المانغا والمانهوا على Windows وLinux. تبيّن هذه المراجعة ما يعمل على حاسوبك وما يُرسل إلى مزوّد وأي نسخة تختار، اعتماداً على الموقع الرسمي والمستودع وشيفرة الإصدار 0.8.0، وقد قُرئت في 1 يناير 2027.",
    metaDescription: "Lumina مترجم مانغا مجاني ومفتوح المصدر يكتشف النص ويقرأه وينظف الصفحات على حاسوبك، وتبقى كل خطوة قابلة للتعديل.",
    twitterDescription: "Lumina مترجم مانغا مجاني ومفتوح المصدر يكتشف النص ويقرأه وينظف الصفحات على حاسوبك، وتبقى كل خطوة قابلة للتعديل.",
    audience: "من يترجم صفحات القصص المصورة ويريد معرفة الخطوات المحلية وتلك التي ترسل بيانات إلى مزوّد.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مترجم المانغا Lumina",
    targetKeywords: [
      "lumina مترجم مانغا",
      "lumina translator",
      "ترجمة المانهوا تطبيق",
      "مترجم مانغا مفتوح المصدر",
      "lumina tl",
      "ترجمة المانغا windows linux"
    ],
    current_models_mentioned: [
      "rtdetr",
      "manga_ocr",
      "FLUX.2 Klein 4B"
    ],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    leadAnswerBlock: "**Lumina مترجم مانغا مجاني ومفتوح المصدر تبقى فيه كل خطوة قابلة للتعديل، ويعمل اكتشاف النص وOCR والتنظيف على حاسوبك.** **أما الترجمة فتحتاج مزوّداً تضبطه، والإعداد الافتراضي هو Google Gemini.**",
    quickAnswerTop: {
      ar: {
        question: "هل يترجم Lumina دون السحابة؟",
        answer: "نعم، إذا اخترت المزوّد Custom ووجّهته إلى خادم متوافق مع OpenAI على حاسوبك مثل Ollama أو LM Studio أو vLLM.",
        bullets: [
          "نسخ لنظامي Windows وLinux؛ لا توجد نسخة macOS بعد.",
          "مجاني بترخيص MIT.",
          "بطاقة الرسوم اختيارية ويعمل على المعالج."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ماذا يفعل Lumina",
        anchor: "overview"
      },
      {
        label: "التنزيل",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Lumina",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "المزايا",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Lumina محرر مكتبي ينفّذ ترجمة القصص المصورة من كشف النص حتى صفّ الحروف، مع إمكانية تعديل كل خطوة."
          },
          {
            type: "plain-terms",
            text: "تحمّل الصفحات فيعثر التطبيق على النص ويقرؤه، ثم تختار المترجم فيمحو الكتابة الأصلية ويضع الجديدة وتصحح الأخطاء."
          }
        ],
        items: [
          "الإصدار الحالي 0.8.0 بتاريخ 22 ديسمبر 2026، وآخر تعديل في المشروع بتاريخ 1 يناير 2027.",
          "التصدير بصيغ PNG وJPG وWebP وPDF وZIP وCBZ وPSD وملف المشروع .lmi.",
          "يقول المطوّر إن تركيزه القادم على الأخطاء وراحة صفّ الحروف.",
          "معظم الإيداعات من حساب واحد."
        ],
        callouts: [
          {
            type: "note",
            text: "يستند إلى الموقع والمستودع وشيفرة 0.8.0. لم تثبّت PromptQuorum تطبيق Lumina ولم تختبره."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        content: "**قرّر أين تتم الترجمة قبل أن تفتح صفحة تهمك.**",
        items: [
          "ما لا يُذكر في البداية: تبدأ [شيفرة الإصدار 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) بـ Gemini مزوّدًا للترجمة. يلزم مفتاح، ويُرسل النص إلى Google عند الترجمة به. غيّره من Settings ثم Translation؛ راجع [دليل المزوّدين](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "قيود معروفة: النماذج غير مضمّنة وتُنزَّل داخل التطبيق، ولا يوجد جدول منشور لنسخة macOS، وتقول الوثائق إن المراجعة اليدوية متوقعة.",
          "التراخيص: لملفات النماذج شروطها. يقول [دليل النماذج](https://lumina.navierr.dev/docs/guides/models/choosing-models) إن rfdetr_seg مقيّد بالبحث الأكاديمي غير التجاري بسبب بيانات تدريبه. تحقق كذلك من حقك في ترجمة الصفحات ومشاركتها.",
          "انتبه: وفق [سياسة الخصوصية](https://lumina.navierr.dev/privacy/) يرسل Generative Fill السحابي منطقة الصورة والتعليمة إلى Cloudflare. ويضيف الإصدار 0.8.0 إعداد Discord Activity، وهو معطّل ما لم تفعّله، ولا تذكره السياسة.",
          "بدائل: [TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review) للكتب والترجمات المرئية، و[GameStringer](/ar/power-local-llm/gamestringer-review) للألعاب، و[Linguist](/ar/power-local-llm/linguister-review) لصفحات الويب."
        ]
      },
      overview: {
        id: "overview",
        title: "ماذا يفعل Lumina",
        content: [
          "**تعمل كل مرحلة وحدها أو ضمن سلسلة، ويمكنك التصحيح بينها.**",
          "يستخدم الكشف وOCR وإعادة الملء نماذج ONNX محلية. ويُضبط المترجم على حدة. يمكنك تصحيح الكشف ومراجعة النص وضبط الأقنعة وتنسيق الحروف."
        ]
      },
      getIt: {
        id: "get-it",
        title: "التنزيل",
        content: [
          "**اختر حسب بطاقة الرسوم: DirectML على Windows يشمل AMD وIntel وNVIDIA، وCUDA لبطاقات NVIDIA.**"
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "Windows مع DirectML",
            "الرابط": "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
          },
          {
            "البند": "Windows مع CUDA",
            "الرابط": "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
          },
          {
            "البند": "Linux على المعالج",
            "الرابط": "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "البند": "Linux مع NVIDIA CUDA",
            "الرابط": "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "البند": "الموقع الرسمي",
            "الرابط": "[lumina.navierr.dev](https://lumina.navierr.dev)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
          }
        ],
        note: "الإصدار 0.8.0 (22 ديسمبر 2026). تنزّل حزم CUDA بيئة التشغيل المطلوبة وتتحقق منها عند أول تشغيل."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Lumina",
        content: [
          "**الترتيب يتبع [دليل البدء](https://lumina.navierr.dev/docs/guides/getting-started).**"
        ],
        numberedItems: [
          "نزّل نسخة DirectML أو CUDA أو Linux من [إصدار v0.8.0](https://github.com/lumina-tl/lumina/releases/tag/v0.8.0) وثبّتها أو شغّلها.",
          "من Settings ثم Models نزّل نماذج الاكتشاف وOCR والإصلاح التي تحتاجها.",
          "من Settings ثم Translation اختر المزوّد ولغة الهدف واحفظ.",
          "استورد صور الصفحات أو افتح مشروع `.lmi` محفوظاً.",
          "شغّل الاكتشاف ثم OCR ثم الترجمة.",
          "صحّح الاكتشافات والنص والأقنعة ثم صدّر أو احفظ."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        itemHeadings: true,
        content: [
          "**لا يذكر المطوّر حدًا أدنى للذاكرة للعمل الأساسي.**"
        ],
        columns: [
          "البند",
          "ما تذكره الوثائق"
        ],
        rows: [
          {
            "البند": "النظام",
            "ما تذكره الوثائق": "Windows بمعمارية 64 بت (10 أو أحدث) أو Linux بمعمارية 64 بت (Wayland أو X11)"
          },
          {
            "البند": "بطاقة الرسوم",
            "ما تذكره الوثائق": "اختيارية؛ والعمل على المعالج أبطأ"
          },
          {
            "البند": "القرص",
            "ما تذكره الوثائق": "مساحة للتطبيق والنماذج، وبعضها يتجاوز 1 GB"
          },
          {
            "البند": "الإنترنت",
            "ما تذكره الوثائق": "لتنزيل النماذج والترجمة السحابية"
          },
          {
            "البند": "Generative Fill محلي",
            "ما تذكره الوثائق": "نحو 5 GB، و4 GB على الأقل من VRAM و8 GB من RAM"
          }
        ],
        note: "اختيار OCR مهم: وفق [دليل النماذج](https://lumina.navierr.dev/docs/guides/models/choosing-models) يقرأ manga_ocr اليابانية فقط، ويغطي baberu اليابانية والصينية والإنجليزية، ويدعم ppocrv6 أكثر من 50 لغة في الأسطر الأفقية."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**يعمل الاكتشاف وOCR والإصلاح بنماذج ONNX محلية** تنزّلها من داخل التطبيق.",
          "للترجمة على حاسوبك اختر Custom وأدخل عنوان Ollama أو LM Studio أو vLLM وفق [دليل المزوّدين](https://lumina.navierr.dev/docs/guides/translation/providers).",
          "بقاء النص على حاسوبك يعتمد على مكان تشغيل ذلك الخادم وطريقة إعداده."
        ]
      },
      features: {
        id: "key-features",
        title: "المزايا",
        content: [
          "**يذكر README وملاحظات الإصدار هذه الوظائف.**"
        ],
        items: [
          "**التحديد والتنظيف.** تحديد المناطق ورسم الأقنعة وإعادة الملء وأداة الاستنساخ.",
          "**صفّ الحروف.** تنسيق نص غني وسوق خطوط Font Market لتثبيت الخطوط.",
          "**أرشيفات القصص.** استيراد ZIP وCBZ وRAR وتصدير الصفحات ZIP أو CBZ.",
          "**Generative Fill.** محليًا بـ FLUX.2 Klein أو عبر Cloudflare Workers AI."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**فصل ياباني.** استخدم manga_ocr المصمم لخطوط المانغا اليابانية.",
          "**لغات مختلطة.** جرّب baberu للفقاعات اليابانية والصينية والإنجليزية.",
          "**الحفاظ على الظلال النقطية.** اختر lama_manga لتنظيف الرسم الخطي.",
          "**التسليم لمنسّق الحروف.** صدّر ملف PSD بنص قابل للتعديل."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول السياسة إنه لا حسابات ولا مزامنة سحابية ولا قياس عن بُعد.** يذهب النص وسياقه إلى المزوّد الذي تختاره وتبقى المفاتيح في خزنة محلية.",
          "يستعلم التطبيق من واجهة GitHub Releases عن التحديثات."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المترجمون الهواة** الذين يفضّلون التعديل على نتيجة بنقرة واحدة.",
          "**مستخدمو Windows أو Linux** الصبورون على تنزيل النماذج.",
          "**لا يناسب** مستخدمي Mac أو من يريد ترجمة مدمجة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقع ترجمة دون اتصال بالإعدادات الافتراضية.** Gemini محدد مسبقاً؛ انتقل إلى Custom لخادم محلي.",
          "**الترجمة قبل OCR.** يطلب الدليل تشغيل OCR أولاً.",
          "**استخدام manga_ocr للغات أخرى.** يقرأ اليابانية فقط.",
          "**اعتبار كل نموذج حراً لأي استخدام.** راجع رخصة كل نموذج؛ فـ rfdetr_seg مقصور على البحث الأكاديمي غير التجاري."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "البدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "يترجم EPUB وTXT وSRT لا صور القصص"
          },
          {
            "التطبيق": "[GameStringer](/ar/power-local-llm/gamestringer-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / مصدر متاح",
            "الفرق الأساسي": "يترجم ألعاب الفيديو"
          },
          {
            "التطبيق": "[Linguist](/ar/power-local-llm/linguister-review)",
            "المنصات": "Chrome وFirefox",
            "السعر / الترخيص": "مجاني / مفتوح المصدر",
            "الفرق الأساسي": "يترجم صفحات الويب والترجمات المرئية"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يتضمن Lumina نموذج ترجمة؟",
            a: "لا. تغطي نماذجه المحلية الكشف وOCR وإعادة الملء والملء الاختياري، وتتم الترجمة عبر المزوّد المضبوط."
          },
          {
            q: "أي المزوّدين يمكنني اختيارهم؟",
            a: "وفق الدليل: Gemini وOpenRouter وGrok وخدمة مخصصة متوافقة مع OpenAI."
          },
          {
            q: "ما لغة الهدف الافتراضية؟",
            a: "الإنجليزية. للترجمة إلى العربية اختر اللغة في الإعدادات أو أدخل رمزها."
          },
          {
            q: "هل تُحفظ مفاتيح API في المشاريع؟",
            a: "تقول الوثائق إنها في خزنة محلية ولا تُخزَّن في ملفات .lmi."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Lumina من يريد مسار ترجمة قصص مصورة مفتوح المصدر وقابلًا للتعديل على Windows أو Linux ويقبل ضبط مزوّد وتنزيل النماذج. للأعمال الخاصة انقل الترجمة أولًا إلى خادم محلي وتوقّع تصحيحًا يدويًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Lumina](https://lumina.navierr.dev)، قُرئ في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://lumina.navierr.dev/privacy/)، قُرئ في 25 ديسمبر 2026.",
          "[دليل مزوّدي الترجمة](https://lumina.navierr.dev/docs/guides/translation/providers)، قُرئ في 25 ديسمبر 2026.",
          "[المستودع وملاحظات الإصدار](https://github.com/lumina-tl/lumina)، قُرئ في 25 ديسمبر 2026.",
          "[شيفرة إعدادات الترجمة 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)، قُرئ في 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review)",
          "[مراجعة GameStringer](/ar/power-local-llm/gamestringer-review)",
          "[مراجعة Linguist](/ar/power-local-llm/linguister-review)",
          "[دليل برامج الذكاء المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "만화 번역 앱 Lumina 리뷰: 모든 단계를 수정 가능",
    seoTitle: "만화 번역 앱 Lumina 리뷰: 모든 단계를 수정 가능",
    intro: "[Lumina](https://lumina.navierr.dev)는 Windows와 Linux에서 일본 만화, 한국 웹툰, 중국 만화를 번역하는 MIT 라이선스의 무료 데스크톱 앱입니다. 이 리뷰는 2027년 1월 1일에 확인한 공식 사이트, 저장소, 0.8.0 소스를 바탕으로 PC에서 실행되는 작업, 제공업체로 보내는 내용, 선택할 빌드를 설명합니다.",
    metaDescription: "Lumina는 무료 오픈소스 만화 번역 앱입니다. 글자 검출, OCR, 지우기를 PC에서 처리하고 각 단계를 수정할 수 있습니다.",
    twitterDescription: "Lumina는 무료 오픈소스 만화 번역 앱입니다. 글자 검출, OCR, 지우기를 PC에서 처리하고 각 단계를 수정할 수 있습니다.",
    audience: "만화 페이지를 번역하려 하며 어떤 단계가 로컬에서 돌고 무엇이 제공업체로 전송되는지 알고 싶은 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Lumina 만화 번역",
    targetKeywords: [
      "lumina 만화 번역",
      "lumina translator",
      "웹툰 번역 앱",
      "오픈소스 만화 번역기",
      "lumina tl",
      "만화 번역 windows linux"
    ],
    current_models_mentioned: [
      "rtdetr",
      "manga_ocr",
      "FLUX.2 Klein 4B"
    ],
    current_hardware_mentioned: [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    leadAnswerBlock: "**Lumina는 모든 단계를 직접 수정할 수 있고 글자 검출, OCR, 지우기를 내 컴퓨터에서 처리하는 무료 오픈소스 만화 번역 앱입니다.** **번역에는 직접 설정한 제공업체가 필요하며 기본값은 Google Gemini입니다.**",
    quickAnswerTop: {
      ko: {
        question: "Lumina는 클라우드 없이 번역할 수 있습니까?",
        answer: "예. 제공업체로 Custom을 고르고 Ollama, LM Studio, vLLM 같은 PC의 OpenAI 호환 서버를 지정하면 됩니다.",
        bullets: [
          "Windows와 Linux용이며 macOS 빌드는 아직 없습니다.",
          "MIT 라이선스로 무료입니다.",
          "GPU는 선택 사항이며 CPU로도 동작합니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Lumina의 작업 흐름",
        anchor: "overview"
      },
      {
        label: "받기",
        anchor: "get-it"
      },
      {
        label: "Lumina 설정 방법",
        anchor: "setup"
      },
      {
        label: "요구 사양",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Lumina는 글자 감지부터 식자까지 만화 번역 과정을 실행하고 각 단계를 수정할 수 있는 데스크톱 편집기입니다."
          },
          {
            type: "plain-terms",
            text: "페이지를 불러오면 글자를 찾아 읽고, 번역기를 고르면 원문을 지우고 새 글자를 배치하며, 틀린 부분은 직접 고칩니다."
          }
        ],
        items: [
          "현재 버전은 0.8.0(2026년 12월 22일 출시)이며, 최근 커밋은 2027년 1월 1일입니다.",
          "PNG, JPG, WebP, PDF, ZIP, CBZ, PSD와 자체 .lmi 프로젝트로 저장합니다.",
          "개발자는 다음에 버그와 식자 편의성에 집중하겠다고 밝혔습니다.",
          "커밋 대부분은 한 계정이 작성했습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "공식 사이트, 저장소, 0.8.0 소스를 바탕으로 합니다. PromptQuorum은 Lumina를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        content: "**중요한 페이지를 열기 전에 번역을 어디서 할지 정하십시오.**",
        items: [
          "처음에 드러나지 않는 점: [0.8.0 소스](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)에서 번역 제공업체 기본값은 Gemini입니다. API 키가 필요하며 그 키로 번역하면 텍스트가 Google로 전송됩니다. Settings의 Translation에서 바꿀 수 있습니다([제공업체 안내](https://lumina.navierr.dev/docs/guides/translation/providers)).",
          "알려진 한계: 모델은 포함되지 않아 앱에서 내려받아야 하고, macOS 출시 일정은 공개되지 않았으며, 문서는 수작업 손질을 전제로 합니다.",
          "라이선스: 모델 파일에는 별도 조건이 있습니다. [모델 안내](https://lumina.navierr.dev/docs/guides/models/choosing-models)에 따르면 rfdetr_seg는 학습 데이터 때문에 학술·비상업 연구로 제한됩니다. 페이지를 번역하고 공유할 권리가 있는지도 확인하십시오.",
          "주의: [개인정보처리방침](https://lumina.navierr.dev/privacy/)에 따르면 클라우드 Generative Fill은 선택한 이미지 영역과 프롬프트를 Cloudflare로 보냅니다. 0.8.0은 Discord Activity 설정도 추가했으며 켜지 않으면 꺼져 있지만 방침에는 언급이 없습니다.",
          "대안: 책과 자막은 [TranslateBooksWithLLMs](/ko/power-local-llm/translate-books-with-llms-review), 게임은 [GameStringer](/ko/power-local-llm/gamestringer-review), 웹 페이지는 [Linguist](/ko/power-local-llm/linguister-review)."
        ]
      },
      overview: {
        id: "overview",
        title: "Lumina의 작업 흐름",
        content: [
          "**각 단계를 따로 또는 한 번에 실행하고, 단계 사이에서 고칠 수 있습니다.**",
          "감지, OCR, 인페인팅은 로컬 ONNX 모델을 씁니다. 번역기는 따로 설정합니다. 감지 영역 수정, 번역문 교정, 마스크 조정, 글자 서식 지정이 가능합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받기",
        content: [
          "**그래픽 카드로 고릅니다. Windows의 DirectML은 AMD, Intel, NVIDIA를 지원하고 CUDA는 NVIDIA용입니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "Windows(DirectML)",
            "링크": "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
          },
          {
            "항목": "Windows(CUDA)",
            "링크": "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
          },
          {
            "항목": "Linux(CPU)",
            "링크": "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "항목": "Linux(NVIDIA CUDA)",
            "링크": "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
          },
          {
            "항목": "공식 사이트",
            "링크": "[lumina.navierr.dev](https://lumina.navierr.dev)"
          },
          {
            "항목": "소스 코드",
            "링크": "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
          },
          {
            "항목": "개인정보처리방침",
            "링크": "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
          }
        ],
        note: "버전 0.8.0(2026년 12월 22일). CUDA 패키지는 첫 실행 때 필요한 런타임을 내려받아 확인합니다."
      },
      setup: {
        id: "setup",
        title: "Lumina 설정 방법",
        content: [
          "**순서는 [시작 안내](https://lumina.navierr.dev/docs/guides/getting-started)를 따릅니다.**"
        ],
        numberedItems: [
          "[v0.8.0 릴리스](https://github.com/lumina-tl/lumina/releases/tag/v0.8.0)에서 DirectML, CUDA 또는 Linux 빌드를 받아 설치하거나 실행합니다.",
          "Settings, Models에서 필요한 검출, OCR, 인페인팅 모델을 내려받습니다.",
          "Settings, Translation에서 제공업체와 대상 언어를 선택해 저장합니다.",
          "페이지 이미지를 가져오거나 저장한 `.lmi` 프로젝트를 엽니다.",
          "검출, OCR, 번역 순으로 실행합니다.",
          "검출 결과, 글, 마스크를 고친 뒤 내보내거나 저장합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사양",
        itemHeadings: true,
        content: [
          "**기본 작업의 최소 RAM은 명시되어 있지 않습니다.**"
        ],
        columns: [
          "항목",
          "문서 내용"
        ],
        rows: [
          {
            "항목": "운영체제",
            "문서 내용": "64비트 Windows(10 이상 권장) 또는 64비트 Linux(x86_64, Wayland/X11)"
          },
          {
            "항목": "GPU",
            "문서 내용": "선택 사항이며 CPU만 쓰면 느림"
          },
          {
            "항목": "디스크",
            "문서 내용": "앱과 모델 공간, 일부 모델은 1GB 초과"
          },
          {
            "항목": "인터넷",
            "문서 내용": "모델 다운로드와 클라우드 번역에 필요"
          },
          {
            "항목": "로컬 Generative Fill",
            "문서 내용": "약 5GB 다운로드, VRAM 4GB 이상과 RAM 8GB 이상"
          }
        ],
        note: "OCR 선택이 중요합니다. [모델 안내](https://lumina.navierr.dev/docs/guides/models/choosing-models)에 따르면 manga_ocr은 일본어 전용, baberu는 일·중·영, ppocrv6은 50개 이상 언어의 가로줄을 지원합니다. 안내에 한국어는 이름으로 명시되어 있지 않습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**검출, OCR, 인페인팅은 로컬 ONNX 모델로 동작하며** 앱에서 내려받습니다.",
          "내 PC에서 번역하려면 [제공업체 안내](https://lumina.navierr.dev/docs/guides/translation/providers)에 따라 Custom을 선택하고 Ollama, LM Studio, vLLM 주소를 입력합니다.",
          "글이 PC에 남는지는 그 서버가 어디서 실행되고 어떻게 설정되었는지에 달려 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**README와 릴리스 노트에 나온 기능입니다.**"
        ],
        items: [
          "**선택과 지우기.** 영역 선택, 마스크 칠하기, 인페인팅, 복제 도장.",
          "**식자.** 서식 있는 텍스트와 글꼴을 설치하는 Font Market.",
          "**만화 압축 파일.** ZIP, CBZ, RAR를 가져오고 ZIP이나 CBZ로 내보냅니다.",
          "**Generative Fill.** 로컬 FLUX.2 Klein 또는 Cloudflare Workers AI."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**일본어 원고.** 일본 만화 글씨에 맞춘 manga_ocr를 사용합니다.",
          "**여러 언어.** 일본어, 중국어, 영어 말풍선에는 baberu를 시도합니다.",
          "**스크린톤 보존.** 선화 지우기에는 lama_manga를 선택합니다.",
          "**식자 담당에게 전달.** 글자를 편집할 수 있는 PSD로 내보냅니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**방침에 따르면 계정, 클라우드 동기화, 텔레메트리가 없습니다.** 번역할 텍스트와 문맥은 선택한 제공업체로 가고 키는 로컬 보관함에 남습니다.",
          "업데이트 확인을 위해 GitHub Releases API를 조회합니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**취미 번역가** 중 원클릭 결과보다 직접 손질을 원하는 사람.",
          "**Windows나 Linux 사용자** 중 모델 다운로드를 감수할 수 있는 사람.",
          "**부적합:** Mac 사용자나 번역 내장을 원하는 사람."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**기본 설정으로 오프라인 번역을 기대.** Gemini가 선택되어 있습니다. 로컬 서버를 쓰려면 Custom으로 바꾸십시오.",
          "**OCR 전에 번역.** 안내는 OCR을 먼저 실행하라고 합니다.",
          "**manga_ocr를 다른 언어에 사용.** 일본어 전용입니다.",
          "**모든 모델을 어떤 용도로든 쓸 수 있다고 생각.** 모델별 라이선스를 확인하십시오. rfdetr_seg는 학술·비상업 연구로 제한됩니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[TranslateBooksWithLLMs](/ko/power-local-llm/translate-books-with-llms-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "EPUB, TXT, SRT 번역이며 만화 이미지는 아님"
          },
          {
            "앱": "[GameStringer](/ko/power-local-llm/gamestringer-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / 소스 공개형",
            "주요 차이": "비디오 게임 번역"
          },
          {
            "앱": "[Linguist](/ko/power-local-llm/linguister-review)",
            "플랫폼": "Chrome, Firefox",
            "가격 / 라이선스": "무료 / 오픈소스",
            "주요 차이": "웹 페이지와 자막 번역"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "번역 모델이 들어 있습니까?",
            a: "아닙니다. 로컬 모델은 감지, OCR, 인페인팅, 선택 채우기를 담당하고 번역은 설정한 제공업체가 합니다."
          },
          {
            q: "어떤 제공업체를 고를 수 있습니까?",
            a: "안내에는 Gemini, OpenRouter, Grok, OpenAI 호환 Custom 서비스가 있습니다."
          },
          {
            q: "기본 대상 언어는 무엇입니까?",
            a: "영어입니다. 한국어로 바꾸려면 설정에서 언어를 고르거나 코드를 입력하십시오."
          },
          {
            q: "API 키가 프로젝트 파일에 저장됩니까?",
            a: "문서에 따르면 로컬 보관함에 저장되며 .lmi에는 들어가지 않습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Lumina는 Windows나 Linux에서 수정 가능한 오픈소스 만화 번역 흐름을 원하고 제공업체 설정과 모델 다운로드를 감수할 사람에게 맞습니다. 비공개 작업은 먼저 로컬 서버로 바꾸고 직접 교정할 것을 예상하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Lumina 사이트](https://lumina.navierr.dev), 2026년 12월 25일 확인.",
          "[개인정보처리방침](https://lumina.navierr.dev/privacy/), 2026년 12월 25일 확인.",
          "[번역 제공업체 안내](https://lumina.navierr.dev/docs/guides/translation/providers), 2026년 12월 25일 확인.",
          "[저장소와 릴리스 노트](https://github.com/lumina-tl/lumina), 2026년 12월 25일 확인.",
          "[0.8.0 번역 설정 소스](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), 2026년 12월 25일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[TranslateBooksWithLLMs 리뷰](/ko/power-local-llm/translate-books-with-llms-review)",
          "[GameStringer 리뷰](/ko/power-local-llm/gamestringer-review)",
          "[Linguist 리뷰](/ko/power-local-llm/linguister-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
