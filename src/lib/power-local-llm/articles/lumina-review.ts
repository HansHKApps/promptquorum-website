// Lumina review: desktop manga translator
// Slug: lumina-review. Sources read 2026-12-25; PromptQuorum has not installed or tested the app.
// Fact file: docs/name-search-facts/lumina.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
en: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Productivity & Knowledge Tools",
  "originalSource": "https://lumina.navierr.dev",
  "nugget": {
    "angle": "translation starts set to Gemini",
    "fact": "The version 0.8.0 source sets Gemini as the default translation provider; local translation needs the Custom provider and a local OpenAI-compatible server.",
    "sourceUrl": "https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts",
    "readDate": "2026-12-25"
  },
  "title": "Lumina Manga Translator: Translation Starts Set to Gemini",
  "seoTitle": "Lumina Manga Translator: Translation Starts Set to Gemini",
  "intro": "Lumina is a free, MIT-licensed desktop app for translating manga, manhwa and manhua on Windows and Linux. This page shows what stays on your computer, what does not, and which build to pick. It is based on the official site, the repository and the version 0.8.0 source read on 25 December 2026; PromptQuorum has not installed or tested the app.",
  "metaDescription": "Lumina translates manga with local detection and cleanup, but its translation provider is set to Gemini by default. No macOS build; models separate.",
  "twitterDescription": "Lumina: free open-source manga translator. What runs locally, what goes to a provider and which build to pick. Not tested by us.",
  "audience": "People who translate comic pages and want to know which steps run locally and which send data to a provider.",
  "readTime": "5 min read",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Lumina manga translator",
  "targetKeywords": [
    "lumina manga translator",
    "lumina translator",
    "lumina manhwa translator",
    "open source manga translator",
    "lumina tl",
    "manga translation app windows linux"
  ],
  "current_models_mentioned": [
    "rtdetr",
    "manga_ocr",
    "FLUX.2 Klein 4B"
  ],
  "current_hardware_mentioned": [
    "NVIDIA",
    "AMD",
    "Intel"
  ],
  "leadAnswerBlock": "**Lumina is a free, open-source desktop app that detects, reads, cleans and typesets comic pages on your own computer.** **Translation is the exception: it needs a provider you set up, and the default setting is Google Gemini.**",
  "quickAnswerTop": {
    "en": {
      "question": "Can Lumina translate without the cloud?",
      "answer": "Yes, if you choose the Custom provider and point it at an OpenAI-compatible server on your computer, such as Ollama, LM Studio or vLLM.",
      "bullets": [
        "Windows and Linux builds; no macOS build yet.",
        "Free under the MIT License.",
        "A GPU is optional; CPU inference works."
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "Quick Answer",
      "anchor": "quick-answer"
    },
    {
      "label": "Before You Install",
      "anchor": "before-you-install"
    },
    {
      "label": "What Lumina Does",
      "anchor": "overview"
    },
    {
      "label": "Get It",
      "anchor": "get-it"
    },
    {
      "label": "Requirements",
      "anchor": "requirements"
    },
    {
      "label": "Features",
      "anchor": "key-features"
    },
    {
      "label": "Data Flow and Privacy",
      "anchor": "privacy"
    },
    {
      "label": "Who It Fits",
      "anchor": "who-should-use"
    },
    {
      "label": "Alternatives",
      "anchor": "vs-alternatives"
    },
    {
      "label": "Frequently Asked Questions",
      "anchor": "faq"
    },
    {
      "label": "Verdict",
      "anchor": "verdict"
    },
    {
      "label": "Sources",
      "anchor": "sources"
    },
    {
      "label": "Related Reading",
      "anchor": "related-reading"
    }
  ],
  "sections": {
    "tldr": {
      "id": "tldr",
      "title": "TL;DR",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "Lumina is a desktop editor that runs a comic translation workflow from text detection to typesetting and keeps every step editable."
        },
        {
          "type": "plain-terms",
          "text": "You load pages, the app finds and reads the text, you pick a translator, it removes the original lettering and sets the new text, and you fix what it got wrong."
        }
      ],
      "items": [
        "Current release: version 0.8.0, published 22 December 2026; the repository had code changes on 24 December.",
        "Exports: PNG, JPG, WebP, PDF, ZIP, CBZ, PSD and its own .lmi project.",
        "The maker says the next focus is bugs and typesetting comfort.",
        "One account has made most commits."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Based on the official site, repository and version 0.8.0 source. PromptQuorum has not installed or tested Lumina."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Before You Install",
      "content": "**Decide where translation runs before you open a page you care about.**",
      "items": [
        "Not said up front: the [version 0.8.0 source](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) starts with Gemini as the translation provider. A key is required, and the text goes to Google once you run translation with it. Change it under Settings, Translation; see the [provider guide](https://lumina.navierr.dev/docs/guides/translation/providers).",
        "Known limits: models are not bundled and must be downloaded in the app, there is no published timeline for macOS, and the docs say a manual pass is expected to polish results.",
        "Licences: model files have their own terms. The [model guide](https://lumina.navierr.dev/docs/guides/models/choosing-models) says rfdetr_seg is restricted to academic, non-commercial research by its training data. Also check that you may translate and share the pages.",
        "Be careful: cloud Generative Fill sends the selected image area and prompt to Cloudflare, per the [privacy policy](https://lumina.navierr.dev/privacy/). Version 0.8.0 also adds a Discord Activity setting, off unless you switch it on, which the policy does not mention.",
        "Alternatives: [TranslateBooksWithLLMs](/power-local-llm/translate-books-with-llms-review) for books and subtitles, [GameStringer](/power-local-llm/gamestringer-review) for games, [Linguist](/power-local-llm/linguister-review) for web pages.",
        "What this page adds: the data paths, the default provider and the build choice in one place."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "What Lumina Does",
      "content": [
        "**Each stage can run alone or as one pipeline, and you can correct the result between stages.**",
        "Detection, OCR and inpainting use local ONNX models. The translator is configured separately. You can fix detections, revise text, adjust cleanup masks and format lettering."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Get It",
      "content": [
        "**Pick by graphics card: DirectML covers AMD, Intel or NVIDIA on Windows; CUDA is for NVIDIA.**"
      ],
      "columns": [
        "Item",
        "Link"
      ],
      "rows": [
        {
          "Item": "Windows, DirectML",
          "Link": "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
        },
        {
          "Item": "Windows, CUDA",
          "Link": "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
        },
        {
          "Item": "Linux, CPU",
          "Link": "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Item": "Linux, NVIDIA CUDA",
          "Link": "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Item": "Website",
          "Link": "[lumina.navierr.dev](https://lumina.navierr.dev)"
        },
        {
          "Item": "Source code",
          "Link": "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
        },
        {
          "Item": "Privacy policy",
          "Link": "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
        }
      ],
      "note": "Version 0.8.0 (22 December 2026). CUDA packages download and check the needed runtime on first launch."
    },
    "requirements": {
      "id": "requirements",
      "title": "Requirements",
      "itemHeadings": true,
      "content": [
        "**The maker states no minimum RAM for the basic workflow.**"
      ],
      "columns": [
        "Item",
        "What the docs state"
      ],
      "rows": [
        {
          "Item": "System",
          "What the docs state": "64-bit Windows (10 or newer recommended) or 64-bit Linux (x86_64, Wayland or X11)"
        },
        {
          "Item": "GPU",
          "What the docs state": "Optional; CPU-only machines work more slowly"
        },
        {
          "Item": "Disk",
          "What the docs state": "Room for the app and models; some models exceed 1 GB"
        },
        {
          "Item": "Internet",
          "What the docs state": "For model downloads and cloud translation"
        },
        {
          "Item": "Local Generative Fill",
          "What the docs state": "About 5 GB download, at least 4 GB VRAM and 8 GB RAM"
        }
      ],
      "note": "OCR choice matters: manga_ocr is Japanese only, baberu covers Japanese, Chinese and English, and ppocrv6 supports 50+ languages in horizontal lines, per the [model guide](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
    },
    "features": {
      "id": "key-features",
      "title": "Features",
      "content": [
        "**From the README and release notes; none was tested by us.**"
      ],
      "items": [
        "**Selection and cleanup.** Select regions, paint masks, inpaint and use a Clone Stamp.",
        "**Lettering.** Rich text controls and a Font Market to browse and install fonts.",
        "**Comic archives.** Import ZIP, CBZ and RAR; export pages as ZIP or CBZ.",
        "**Generative Fill.** Local FLUX.2 Klein or Cloudflare Workers AI."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Data Flow and Privacy",
      "content": [
        "**The privacy policy says there are no accounts, no cloud sync and no telemetry.** It also says translation text and context go to the provider you select, and keys stay in a local secrets vault.",
        "The app queries the GitHub Releases API to check for updates. PromptQuorum has not inspected the app or its network traffic."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Who It Fits",
      "items": [
        "**Hobby translators** who want to edit results rather than accept a one-click output.",
        "**Windows or Linux users** with patience for model downloads.",
        "**Not a fit** for Mac users or anyone who wants translation built in."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternatives",
      "itemHeadings": true,
      "columns": [
        "App",
        "Platforms",
        "Price / license",
        "Key difference"
      ],
      "rows": [
        {
          "App": "[TranslateBooksWithLLMs](/power-local-llm/translate-books-with-llms-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Free / AGPL-3.0",
          "Key difference": "Translates EPUB, TXT and SRT, not comic images"
        },
        {
          "App": "[GameStringer](/power-local-llm/gamestringer-review)",
          "Platforms": "Windows, Mac, Linux",
          "Price / license": "Free / source-available",
          "Key difference": "Translates video games"
        },
        {
          "App": "[Linguist](/power-local-llm/linguister-review)",
          "Platforms": "Chrome, Firefox",
          "Price / license": "Free / open source",
          "Key difference": "Translates web pages and subtitles"
        }
      ],
      "note": "None was tested against Lumina."
    },
    "faq": {
      "id": "faq",
      "title": "Frequently Asked Questions",
      "faqs": [
        {
          "q": "Does Lumina include a translation model?",
          "a": "No. Its local models cover detection, OCR, inpainting and optional fill; translation uses the provider you configure."
        },
        {
          "q": "Which providers can I choose?",
          "a": "Gemini, OpenRouter, Grok and a Custom OpenAI-compatible service, per the provider guide."
        },
        {
          "q": "What is the default target language?",
          "a": "English. You can pick another language or enter a custom code."
        },
        {
          "q": "Are my API keys saved in project files?",
          "a": "The docs say keys are kept in a local secrets vault and are not stored in .lmi files."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "Lumina suits people who want an editable, open-source comic translation workflow on Windows or Linux and are willing to set up a provider and download models. For private work, switch translation to a local server first and expect to correct the output by hand."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[Lumina site](https://lumina.navierr.dev), read 25 December 2026.",
        "[Privacy policy](https://lumina.navierr.dev/privacy/), read 25 December 2026.",
        "[Translation provider guide](https://lumina.navierr.dev/docs/guides/translation/providers), read 25 December 2026.",
        "[Repository and release notes](https://github.com/lumina-tl/lumina), read 25 December 2026.",
        "[Version 0.8.0 translation settings source](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), read 25 December 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Related Reading",
      "items": [
        "[TranslateBooksWithLLMs Review](/power-local-llm/translate-books-with-llms-review)",
        "[GameStringer Review](/power-local-llm/gamestringer-review)",
        "[Linguist Review](/power-local-llm/linguister-review)",
        "[Local AI Software Directory](/directory)"
      ]
    }
  },
  "schema": {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Lumina Manga Translator: Translation Starts Set to Gemini",
    "description": "Lumina translates manga with local detection and cleanup, but its translation provider is set to Gemini by default. No macOS build; models separate.",
    "url": "https://www.promptquorum.com/power-local-llm/lumina-review",
    "inLanguage": "en",
    "datePublished": "2026-12-25",
    "dateModified": "2026-12-25",
    "author": authorPerson(),
    "publisher": {
      "@type": "Organization",
      "name": "PromptQuorum",
      "url": "https://www.promptquorum.com"
    },
    "educationalLevel": "Beginner",
    "proficiencyLevel": "Beginner",
    "about": [
      {
        "@type": "SoftwareApplication",
        "name": "Lumina",
        "operatingSystem": "Windows, Linux",
        "softwareVersion": "0.8.0",
        "url": "https://lumina.navierr.dev",
        "license": "MIT"
      }
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.promptquorum.com/power-local-llm/lumina-review"
    }
  },
  "breadcrumbSchema": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.promptquorum.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Power Local LLM",
        "item": "https://www.promptquorum.com/power-local-llm"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Lumina Manga Translator: Translation Starts Set to Gemini",
        "item": "https://www.promptquorum.com/power-local-llm/lumina-review"
      }
    ]
  }
},
de: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Productivity & Knowledge Tools",
  "title": "Lumina Manga-Übersetzer: Voreingestellt ist Gemini",
  "seoTitle": "Lumina Manga-Übersetzer: Voreingestellt ist Gemini",
  "intro": "Lumina ist eine kostenlose Desktop-App unter MIT-Lizenz, die Manga, Manhwa und Manhua unter Windows und Linux übersetzt. Diese Seite zeigt, was auf Ihrem Rechner bleibt, was nicht und welcher Build passt. Grundlage sind die offizielle Website, das Repository und der Quellcode von Version 0.8.0, gelesen am 25. Dezember 2026; PromptQuorum hat die App nicht installiert oder getestet.",
  "metaDescription": "Lumina erkennt und säubert Manga lokal, die Übersetzung ist aber auf Gemini voreingestellt. Kein macOS-Build; die Modelle werden extra geladen.",
  "twitterDescription": "Lumina: kostenloser Open-Source-Manga-Übersetzer. Was lokal läuft, was an Anbieter geht. Von uns nicht getestet.",
  "audience": "Menschen, die Comicseiten übersetzen und wissen wollen, welche Schritte lokal laufen und welche Daten an Anbieter gehen.",
  "readTime": "5 Min. Lesezeit",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Lumina Manga-Übersetzer",
  "targetKeywords": [
    "lumina manga übersetzer",
    "lumina translator",
    "manhwa übersetzen app",
    "open source manga übersetzer",
    "lumina tl",
    "manga übersetzen windows linux"
  ],
  "current_models_mentioned": [
    "rtdetr",
    "manga_ocr",
    "FLUX.2 Klein 4B"
  ],
  "current_hardware_mentioned": [
    "NVIDIA",
    "AMD",
    "Intel"
  ],
  "leadAnswerBlock": "**Lumina ist eine kostenlose Open-Source-Desktop-App, die Comicseiten auf Ihrem Rechner erkennt, liest, säubert und neu lettert.** **Die Ausnahme ist die Übersetzung: Sie braucht einen Anbieter, und voreingestellt ist Google Gemini.**",
  "quickAnswerTop": {
    "de": {
      "question": "Kann Lumina ohne Cloud übersetzen?",
      "answer": "Ja, wenn Sie den Anbieter Custom wählen und auf einen OpenAI-kompatiblen Server auf Ihrem Rechner zeigen, etwa Ollama, LM Studio oder vLLM.",
      "bullets": [
        "Builds für Windows und Linux, noch keiner für macOS.",
        "Kostenlos unter der MIT-Lizenz.",
        "Eine Grafikkarte ist optional, die CPU reicht."
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "Kurze Antwort",
      "anchor": "quick-answer"
    },
    {
      "label": "Vor der Installation",
      "anchor": "before-you-install"
    },
    {
      "label": "Was Lumina macht",
      "anchor": "overview"
    },
    {
      "label": "Herunterladen",
      "anchor": "get-it"
    },
    {
      "label": "Voraussetzungen",
      "anchor": "requirements"
    },
    {
      "label": "Funktionen",
      "anchor": "key-features"
    },
    {
      "label": "Datenfluss und Datenschutz",
      "anchor": "privacy"
    },
    {
      "label": "Für wen es passt",
      "anchor": "who-should-use"
    },
    {
      "label": "Alternativen",
      "anchor": "vs-alternatives"
    },
    {
      "label": "Häufige Fragen",
      "anchor": "faq"
    },
    {
      "label": "Fazit",
      "anchor": "verdict"
    },
    {
      "label": "Quellen",
      "anchor": "sources"
    },
    {
      "label": "Weiterführende Artikel",
      "anchor": "related-reading"
    }
  ],
  "sections": {
    "tldr": {
      "id": "tldr",
      "title": "Zusammenfassung",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "Lumina ist ein Desktop-Editor, der einen Übersetzungsablauf für Comics von der Texterkennung bis zum Lettering ausführt und jeden Schritt bearbeitbar hält."
        },
        {
          "type": "plain-terms",
          "text": "Sie laden Seiten, die App findet und liest den Text, Sie wählen einen Übersetzer, sie entfernt die alte Schrift und setzt die neue, und Sie korrigieren Fehler."
        }
      ],
      "items": [
        "Aktuelle Version: 0.8.0, veröffentlicht am 22. Dezember 2026; im Repository gab es am 24. Dezember Codeänderungen.",
        "Export: PNG, JPG, WebP, PDF, ZIP, CBZ, PSD und das eigene .lmi-Projekt.",
        "Laut Entwickler liegt der Schwerpunkt als Nächstes auf Fehlern und Komfort beim Lettering.",
        "Die meisten Commits stammen von einem Konto."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Basiert auf Website, Repository und Quellcode von 0.8.0. PromptQuorum hat Lumina nicht installiert oder getestet."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Vor der Installation",
      "content": "**Entscheiden Sie, wo übersetzt wird, bevor Sie eine wichtige Seite öffnen.**",
      "items": [
        "Nicht vorneweg gesagt: Der [Quellcode von 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) startet mit Gemini als Übersetzungsanbieter. Ein Schlüssel ist nötig, und der Text geht an Google, sobald Sie damit übersetzen. Ändern Sie das unter Settings, Translation; siehe [Anbieter-Anleitung](https://lumina.navierr.dev/docs/guides/translation/providers).",
        "Bekannte Grenzen: Modelle sind nicht enthalten und werden in der App geladen, für macOS gibt es keinen veröffentlichten Zeitplan, und laut Dokumentation ist eine manuelle Nacharbeit erwartet.",
        "Lizenzen: Modelldateien haben eigene Bedingungen. Laut [Modell-Anleitung](https://lumina.navierr.dev/docs/guides/models/choosing-models) ist rfdetr_seg wegen der Trainingsdaten auf akademische, nicht kommerzielle Forschung beschränkt. Prüfen Sie auch, ob Sie die Seiten übersetzen und teilen dürfen.",
        "Vorsicht: Laut [Datenschutzerklärung](https://lumina.navierr.dev/privacy/) sendet das Cloud-Generative-Fill den gewählten Bildbereich und den Prompt an Cloudflare. Version 0.8.0 ergänzt außerdem eine Discord-Activity-Einstellung, aus, solange Sie sie nicht einschalten, die die Erklärung nicht erwähnt.",
        "Alternativen: [TranslateBooksWithLLMs](/de/power-local-llm/translate-books-with-llms-review) für Bücher und Untertitel, [GameStringer](/de/power-local-llm/gamestringer-review) für Spiele, [Linguist](/de/power-local-llm/linguister-review) für Webseiten.",
        "Was diese Seite ergänzt: Datenwege, Voreinstellung und Build-Wahl an einer Stelle."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Was Lumina macht",
      "content": [
        "**Jede Stufe läuft einzeln oder als Ablauf, und Sie korrigieren dazwischen.**",
        "Erkennung, OCR und Inpainting nutzen lokale ONNX-Modelle. Der Übersetzer wird getrennt eingerichtet. Sie können Erkennungen korrigieren, Text überarbeiten, Masken anpassen und die Schrift formatieren."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Herunterladen",
      "content": [
        "**Wählen Sie nach Grafikkarte: DirectML deckt unter Windows AMD, Intel oder NVIDIA ab; CUDA ist für NVIDIA.**"
      ],
      "columns": [
        "Eintrag",
        "Link"
      ],
      "rows": [
        {
          "Eintrag": "Windows, DirectML",
          "Link": "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
        },
        {
          "Eintrag": "Windows, CUDA",
          "Link": "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
        },
        {
          "Eintrag": "Linux, CPU",
          "Link": "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Eintrag": "Linux, NVIDIA CUDA",
          "Link": "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Eintrag": "Website",
          "Link": "[lumina.navierr.dev](https://lumina.navierr.dev)"
        },
        {
          "Eintrag": "Quellcode",
          "Link": "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
        },
        {
          "Eintrag": "Datenschutzerklärung",
          "Link": "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
        }
      ],
      "note": "Version 0.8.0 (22. Dezember 2026). CUDA-Pakete laden und prüfen die nötige Laufzeit beim ersten Start."
    },
    "requirements": {
      "id": "requirements",
      "title": "Voraussetzungen",
      "itemHeadings": true,
      "content": [
        "**Für den Grundablauf nennt der Entwickler keinen Mindest-RAM.**"
      ],
      "columns": [
        "Punkt",
        "Angabe der Dokumentation"
      ],
      "rows": [
        {
          "Punkt": "System",
          "Angabe der Dokumentation": "64-Bit-Windows (10 oder neuer empfohlen) oder 64-Bit-Linux (x86_64, Wayland oder X11)"
        },
        {
          "Punkt": "Grafikkarte",
          "Angabe der Dokumentation": "Optional; reine CPU-Rechner arbeiten langsamer"
        },
        {
          "Punkt": "Speicherplatz",
          "Angabe der Dokumentation": "Für App und Modelle; manche Modelle über 1 GB"
        },
        {
          "Punkt": "Internet",
          "Angabe der Dokumentation": "Für Modelldownloads und Cloud-Übersetzung"
        },
        {
          "Punkt": "Lokales Generative Fill",
          "Angabe der Dokumentation": "Rund 5 GB Download, mind. 4 GB VRAM und 8 GB RAM"
        }
      ],
      "note": "Die OCR-Wahl zählt: manga_ocr kann nur Japanisch, baberu Japanisch, Chinesisch und Englisch, ppocrv6 über 50 Sprachen in waagerechten Zeilen, laut [Modell-Anleitung](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
    },
    "features": {
      "id": "key-features",
      "title": "Funktionen",
      "content": [
        "**Aus README und Versionshinweisen; wir haben keine getestet.**"
      ],
      "items": [
        "**Auswahl und Säuberung.** Bereiche wählen, Masken malen, inpainten, Klonstempel nutzen.",
        "**Lettering.** Textformatierung und ein Font Market zum Installieren von Schriften.",
        "**Comic-Archive.** ZIP, CBZ und RAR importieren; Seiten als ZIP oder CBZ exportieren.",
        "**Generative Fill.** Lokal mit FLUX.2 Klein oder über Cloudflare Workers AI."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Datenfluss und Datenschutz",
      "content": [
        "**Laut Datenschutzerklärung gibt es keine Konten, keine Cloud-Synchronisierung und keine Telemetrie.** Übersetzungstext und Kontext gehen an den gewählten Anbieter, Schlüssel bleiben in einem lokalen Tresor.",
        "Für Updates fragt die App die GitHub-Releases-API ab. PromptQuorum hat die App und ihren Datenverkehr nicht untersucht."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Für wen es passt",
      "items": [
        "**Hobby-Übersetzer**, die Ergebnisse bearbeiten statt nur einmal klicken wollen.",
        "**Windows- oder Linux-Nutzer** mit Geduld für Modelldownloads.",
        "**Nicht geeignet** für Mac-Nutzer oder wer eine eingebaute Übersetzung will."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternativen",
      "itemHeadings": true,
      "columns": [
        "App",
        "Plattformen",
        "Preis / Lizenz",
        "Hauptunterschied"
      ],
      "rows": [
        {
          "App": "[TranslateBooksWithLLMs](/de/power-local-llm/translate-books-with-llms-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Kostenlos / AGPL-3.0",
          "Hauptunterschied": "Übersetzt EPUB, TXT und SRT, keine Comicbilder"
        },
        {
          "App": "[GameStringer](/de/power-local-llm/gamestringer-review)",
          "Plattformen": "Windows, Mac, Linux",
          "Preis / Lizenz": "Kostenlos / source-available",
          "Hauptunterschied": "Übersetzt Videospiele"
        },
        {
          "App": "[Linguist](/de/power-local-llm/linguister-review)",
          "Plattformen": "Chrome, Firefox",
          "Preis / Lizenz": "Kostenlos / Open Source",
          "Hauptunterschied": "Übersetzt Webseiten und Untertitel"
        }
      ],
      "note": "Keine davon wurde gegen Lumina getestet."
    },
    "faq": {
      "id": "faq",
      "title": "Häufige Fragen",
      "faqs": [
        {
          "q": "Enthält Lumina ein Übersetzungsmodell?",
          "a": "Nein. Die lokalen Modelle decken Erkennung, OCR, Inpainting und optionales Füllen ab; übersetzt wird über den eingerichteten Anbieter."
        },
        {
          "q": "Welche Anbieter gibt es?",
          "a": "Laut Anleitung Gemini, OpenRouter, Grok und ein eigener OpenAI-kompatibler Dienst."
        },
        {
          "q": "Welche Zielsprache ist voreingestellt?",
          "a": "Englisch. Sie können eine andere Sprache wählen oder einen eigenen Code eingeben."
        },
        {
          "q": "Stehen API-Schlüssel in Projektdateien?",
          "a": "Laut Dokumentation liegen Schlüssel in einem lokalen Tresor und nicht in .lmi-Dateien."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Fazit",
      "content": "Lumina passt zu allen, die unter Windows oder Linux einen bearbeitbaren Open-Source-Ablauf für Comics wollen und Anbieter und Modelle selbst einrichten. Für vertrauliche Arbeit stellen Sie die Übersetzung zuerst auf einen lokalen Server um und rechnen Sie mit Handkorrekturen."
    },
    "sources": {
      "id": "sources",
      "title": "Quellen",
      "items": [
        "[Lumina-Website](https://lumina.navierr.dev), gelesen am 25. Dezember 2026.",
        "[Datenschutzerklärung](https://lumina.navierr.dev/privacy/), gelesen am 25. Dezember 2026.",
        "[Anbieter-Anleitung](https://lumina.navierr.dev/docs/guides/translation/providers), gelesen am 25. Dezember 2026.",
        "[Repository und Versionshinweise](https://github.com/lumina-tl/lumina), gelesen am 25. Dezember 2026.",
        "[Quellcode der Übersetzungseinstellungen 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), gelesen am 25. Dezember 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Weiterführende Artikel",
      "items": [
        "[TranslateBooksWithLLMs-Rezension](/de/power-local-llm/translate-books-with-llms-review)",
        "[GameStringer-Rezension](/de/power-local-llm/gamestringer-review)",
        "[Linguist-Rezension](/de/power-local-llm/linguister-review)",
        "[Verzeichnis lokaler KI-Software](/de/directory)"
      ]
    }
  }
},
fr: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Productivity & Knowledge Tools",
  "title": "Traducteur de mangas Lumina : réglé sur Gemini par défaut",
  "seoTitle": "Traducteur de mangas Lumina : réglé sur Gemini par défaut",
  "intro": "Lumina est une application de bureau gratuite sous licence MIT qui traduit mangas, manhwa et manhua sous Windows et Linux. Cette page montre ce qui reste sur votre ordinateur, ce qui n'y reste pas et quelle version choisir. Elle s'appuie sur le site officiel, le dépôt et le code source 0.8.0 consultés le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé l'application.",
  "metaDescription": "Lumina détecte et nettoie les mangas en local, mais la traduction est réglée sur Gemini par défaut. Pas de version macOS ; les modèles sont à part.",
  "twitterDescription": "Lumina : traducteur de mangas libre et gratuit. Ce qui reste local, ce qui part chez un fournisseur. Non testé par nous.",
  "audience": "Les personnes qui traduisent des planches et veulent savoir quelles étapes restent locales et lesquelles envoient des données.",
  "readTime": "5 min de lecture",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "traducteur de mangas Lumina",
  "targetKeywords": [
    "lumina traducteur manga",
    "lumina translator",
    "traduire manhwa application",
    "traducteur manga open source",
    "lumina tl",
    "traduire manga windows linux"
  ],
  "current_models_mentioned": [
    "rtdetr",
    "manga_ocr",
    "FLUX.2 Klein 4B"
  ],
  "current_hardware_mentioned": [
    "NVIDIA",
    "AMD",
    "Intel"
  ],
  "leadAnswerBlock": "**Lumina est une application de bureau libre et gratuite qui détecte, lit, nettoie et relettre les planches sur votre ordinateur.** **La traduction fait exception : elle exige un fournisseur, et le réglage par défaut est Google Gemini.**",
  "quickAnswerTop": {
    "fr": {
      "question": "Lumina peut-elle traduire sans le cloud ?",
      "answer": "Oui, en choisissant le fournisseur Custom et en le pointant vers un serveur compatible OpenAI sur votre ordinateur, comme Ollama, LM Studio ou vLLM.",
      "bullets": [
        "Versions Windows et Linux ; pas encore de version macOS.",
        "Gratuite sous licence MIT.",
        "Carte graphique facultative ; le CPU suffit."
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "Réponse rapide",
      "anchor": "quick-answer"
    },
    {
      "label": "Avant d'installer",
      "anchor": "before-you-install"
    },
    {
      "label": "Ce que fait Lumina",
      "anchor": "overview"
    },
    {
      "label": "Téléchargement",
      "anchor": "get-it"
    },
    {
      "label": "Configuration requise",
      "anchor": "requirements"
    },
    {
      "label": "Fonctions",
      "anchor": "key-features"
    },
    {
      "label": "Flux de données et confidentialité",
      "anchor": "privacy"
    },
    {
      "label": "Pour qui",
      "anchor": "who-should-use"
    },
    {
      "label": "Alternatives",
      "anchor": "vs-alternatives"
    },
    {
      "label": "Questions fréquentes",
      "anchor": "faq"
    },
    {
      "label": "Verdict",
      "anchor": "verdict"
    },
    {
      "label": "Sources",
      "anchor": "sources"
    },
    {
      "label": "À lire aussi",
      "anchor": "related-reading"
    }
  ],
  "sections": {
    "tldr": {
      "id": "tldr",
      "title": "Points clés",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "Lumina est un éditeur de bureau qui enchaîne la traduction de bandes dessinées, de la détection au lettrage, en gardant chaque étape modifiable."
        },
        {
          "type": "plain-terms",
          "text": "Vous chargez des planches, l'application trouve et lit le texte, vous choisissez un traducteur, elle efface l'ancien lettrage et pose le nouveau, puis vous corrigez."
        }
      ],
      "items": [
        "Version actuelle : 0.8.0, publiée le 22 décembre 2026 ; le dépôt a reçu des modifications de code le 24 décembre.",
        "Exports : PNG, JPG, WebP, PDF, ZIP, CBZ, PSD et son projet .lmi.",
        "Le développeur annonce se concentrer ensuite sur les bogues et le confort du lettrage.",
        "Un seul compte est l'auteur de la plupart des commits."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "D'après le site, le dépôt et le code 0.8.0. PromptQuorum n'a ni installé ni testé Lumina."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Avant d'installer",
      "content": "**Décidez où se fera la traduction avant d'ouvrir une planche qui compte.**",
      "items": [
        "Non dit d'emblée : le [code source 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) démarre avec Gemini comme fournisseur de traduction. Une clé est requise et le texte part chez Google dès que vous traduisez avec. Changez-le dans Settings, Translation ; voir le [guide des fournisseurs](https://lumina.navierr.dev/docs/guides/translation/providers).",
        "Limites connues : les modèles ne sont pas inclus et se téléchargent dans l'application, aucun calendrier macOS n'est publié et la documentation annonce qu'une retouche manuelle est attendue.",
        "Licences : les fichiers de modèles ont leurs propres conditions. Le [guide des modèles](https://lumina.navierr.dev/docs/guides/models/choosing-models) indique que rfdetr_seg est limité à la recherche académique non commerciale à cause de ses données d'entraînement. Vérifiez aussi que vous pouvez traduire et partager les planches.",
        "Prudence : selon la [politique de confidentialité](https://lumina.navierr.dev/privacy/), le Generative Fill en cloud envoie la zone d'image et le prompt à Cloudflare. La version 0.8.0 ajoute aussi un réglage Discord Activity, désactivé tant que vous ne l'activez pas, que la politique ne mentionne pas.",
        "Alternatives : [TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review) pour les livres et sous-titres, [GameStringer](/fr/power-local-llm/gamestringer-review) pour les jeux, [Linguist](/fr/power-local-llm/linguister-review) pour les pages web.",
        "Ce que cette page ajoute : les flux de données, le réglage par défaut et le choix de version au même endroit."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Ce que fait Lumina",
      "content": [
        "**Chaque étape fonctionne seule ou en chaîne, et vous corrigez entre les étapes.**",
        "La détection, l'OCR et l'inpainting utilisent des modèles ONNX locaux. Le traducteur se configure à part. Vous pouvez corriger les détections, réviser le texte, ajuster les masques et formater le lettrage."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Téléchargement",
      "content": [
        "**Choisissez selon la carte graphique : DirectML couvre AMD, Intel ou NVIDIA sous Windows ; CUDA vise NVIDIA.**"
      ],
      "columns": [
        "Élément",
        "Lien"
      ],
      "rows": [
        {
          "Élément": "Windows, DirectML",
          "Lien": "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
        },
        {
          "Élément": "Windows, CUDA",
          "Lien": "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
        },
        {
          "Élément": "Linux, CPU",
          "Lien": "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Élément": "Linux, NVIDIA CUDA",
          "Lien": "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Élément": "Site web",
          "Lien": "[lumina.navierr.dev](https://lumina.navierr.dev)"
        },
        {
          "Élément": "Code source",
          "Lien": "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
        },
        {
          "Élément": "Politique de confidentialité",
          "Lien": "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
        }
      ],
      "note": "Version 0.8.0 (22 décembre 2026). Les paquets CUDA téléchargent et vérifient le moteur requis au premier lancement."
    },
    "requirements": {
      "id": "requirements",
      "title": "Configuration requise",
      "itemHeadings": true,
      "content": [
        "**Le développeur n'indique aucune RAM minimale pour l'usage de base.**"
      ],
      "columns": [
        "Point",
        "Ce qu’indique la documentation"
      ],
      "rows": [
        {
          "Point": "Système",
          "Ce qu’indique la documentation": "Windows 64 bits (10 ou plus conseillé) ou Linux 64 bits (x86_64, Wayland ou X11)"
        },
        {
          "Point": "Carte graphique",
          "Ce qu’indique la documentation": "Facultative ; sur CPU seul, plus lent"
        },
        {
          "Point": "Disque",
          "Ce qu’indique la documentation": "De la place pour l'application et les modèles, certains de plus de 1 Go"
        },
        {
          "Point": "Internet",
          "Ce qu’indique la documentation": "Pour les modèles et la traduction cloud"
        },
        {
          "Point": "Generative Fill local",
          "Ce qu’indique la documentation": "Environ 5 Go, au moins 4 Go de VRAM et 8 Go de RAM"
        }
      ],
      "note": "Le choix de l'OCR compte : manga_ocr ne lit que le japonais, baberu le japonais, le chinois et l'anglais, ppocrv6 plus de 50 langues en lignes horizontales, selon le [guide des modèles](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
    },
    "features": {
      "id": "key-features",
      "title": "Fonctions",
      "content": [
        "**Tirées du README et des notes de version ; aucune n'a été testée par nous.**"
      ],
      "items": [
        "**Sélection et nettoyage.** Zones, masques peints, inpainting et tampon de duplication.",
        "**Lettrage.** Texte enrichi et un Font Market pour installer des polices.",
        "**Archives.** Import ZIP, CBZ et RAR ; export des pages en ZIP ou CBZ.",
        "**Generative Fill.** FLUX.2 Klein en local ou Cloudflare Workers AI."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flux de données et confidentialité",
      "content": [
        "**La politique indique : ni comptes, ni synchronisation cloud, ni télémétrie.** Le texte et le contexte à traduire vont au fournisseur choisi, et les clés restent dans un coffre local.",
        "L'application interroge l'API GitHub Releases pour les mises à jour. PromptQuorum n'a inspecté ni l'application ni son trafic."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Pour qui",
      "items": [
        "**Traducteurs amateurs** qui veulent retoucher plutôt qu’accepter un résultat en un clic.",
        "**Utilisateurs Windows ou Linux** patients avec les téléchargements de modèles.",
        "**Peu adapté** aux utilisateurs de Mac ou à qui veut une traduction intégrée."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternatives",
      "itemHeadings": true,
      "columns": [
        "Application",
        "Plateformes",
        "Prix / licence",
        "Différence principale"
      ],
      "rows": [
        {
          "Application": "[TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Gratuit / AGPL-3.0",
          "Différence principale": "Traduit EPUB, TXT et SRT, pas les images"
        },
        {
          "Application": "[GameStringer](/fr/power-local-llm/gamestringer-review)",
          "Plateformes": "Windows, Mac, Linux",
          "Prix / licence": "Gratuit / source disponible",
          "Différence principale": "Traduit les jeux vidéo"
        },
        {
          "Application": "[Linguist](/fr/power-local-llm/linguister-review)",
          "Plateformes": "Chrome, Firefox",
          "Prix / licence": "Gratuit / open source",
          "Différence principale": "Traduit pages web et sous-titres"
        }
      ],
      "note": "Aucune n'a été comparée en test avec Lumina."
    },
    "faq": {
      "id": "faq",
      "title": "Questions fréquentes",
      "faqs": [
        {
          "q": "Lumina inclut-elle un modèle de traduction ?",
          "a": "Non. Ses modèles locaux gèrent détection, OCR, inpainting et remplissage en option ; la traduction passe par le fournisseur configuré."
        },
        {
          "q": "Quels fournisseurs sont proposés ?",
          "a": "Selon le guide : Gemini, OpenRouter, Grok et un service personnalisé compatible OpenAI."
        },
        {
          "q": "Quelle est la langue cible par défaut ?",
          "a": "L'anglais. Vous pouvez en choisir une autre ou saisir un code."
        },
        {
          "q": "Les clés API sont-elles dans les projets ?",
          "a": "La documentation dit que les clés restent dans un coffre local et non dans les fichiers .lmi."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "Lumina convient à qui veut un flux libre et modifiable pour traduire des bandes dessinées sous Windows ou Linux et accepte de configurer un fournisseur et de télécharger des modèles. Pour un travail confidentiel, passez d'abord à un serveur local et prévoyez des corrections à la main."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[Site de Lumina](https://lumina.navierr.dev), consulté le 25 décembre 2026.",
        "[Politique de confidentialité](https://lumina.navierr.dev/privacy/), consulté le 25 décembre 2026.",
        "[Guide des fournisseurs](https://lumina.navierr.dev/docs/guides/translation/providers), consulté le 25 décembre 2026.",
        "[Dépôt et notes de version](https://github.com/lumina-tl/lumina), consulté le 25 décembre 2026.",
        "[Code des réglages de traduction 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), consulté le 25 décembre 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "À lire aussi",
      "items": [
        "[Avis sur TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review)",
        "[Avis sur GameStringer](/fr/power-local-llm/gamestringer-review)",
        "[Avis sur Linguist](/fr/power-local-llm/linguister-review)",
        "[Annuaire des logiciels d’IA locale](/fr/directory)"
      ]
    }
  }
},
es: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Productivity & Knowledge Tools",
  "title": "Lumina, traductor de manga: Gemini viene por defecto",
  "seoTitle": "Lumina, traductor de manga: Gemini viene por defecto",
  "intro": "Lumina es una app de escritorio gratuita con licencia MIT que traduce manga, manhwa y manhua en Windows y Linux. Esta página muestra qué se queda en tu equipo, qué no y qué versión elegir. Se basa en el sitio oficial, el repositorio y el código 0.8.0 leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado la app.",
  "metaDescription": "Lumina detecta y limpia manga en local, pero la traducción viene configurada con Gemini. No hay versión para macOS y los modelos van aparte.",
  "twitterDescription": "Lumina: traductor de manga gratuito y de código abierto. Qué corre en local y qué va a un proveedor. No lo hemos probado.",
  "audience": "Quienes traducen páginas de cómic y quieren saber qué pasos corren en local y cuáles envían datos a un proveedor.",
  "readTime": "5 min de lectura",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Lumina traductor de manga",
  "targetKeywords": [
    "lumina traductor manga",
    "lumina translator",
    "traducir manhwa app",
    "traductor de manga codigo abierto",
    "lumina tl",
    "traducir manga windows linux"
  ],
  "current_models_mentioned": [
    "rtdetr",
    "manga_ocr",
    "FLUX.2 Klein 4B"
  ],
  "current_hardware_mentioned": [
    "NVIDIA",
    "AMD",
    "Intel"
  ],
  "leadAnswerBlock": "**Lumina es una app de escritorio gratuita y de código abierto que detecta, lee, limpia y rotula páginas de cómic en tu equipo.** **La excepción es la traducción: requiere un proveedor, y el ajuste por defecto es Google Gemini.**",
  "quickAnswerTop": {
    "es": {
      "question": "¿Puede Lumina traducir sin la nube?",
      "answer": "Sí, si eliges el proveedor Custom y apuntas a un servidor compatible con OpenAI en tu equipo, como Ollama, LM Studio o vLLM.",
      "bullets": [
        "Versiones para Windows y Linux; todavía no para macOS.",
        "Gratuita con licencia MIT.",
        "La tarjeta gráfica es opcional; funciona con CPU."
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "Respuesta rápida",
      "anchor": "quick-answer"
    },
    {
      "label": "Antes de instalar",
      "anchor": "before-you-install"
    },
    {
      "label": "Qué hace Lumina",
      "anchor": "overview"
    },
    {
      "label": "Descarga",
      "anchor": "get-it"
    },
    {
      "label": "Requisitos",
      "anchor": "requirements"
    },
    {
      "label": "Funciones",
      "anchor": "key-features"
    },
    {
      "label": "Flujo de datos y privacidad",
      "anchor": "privacy"
    },
    {
      "label": "Para quién encaja",
      "anchor": "who-should-use"
    },
    {
      "label": "Alternativas",
      "anchor": "vs-alternatives"
    },
    {
      "label": "Preguntas frecuentes",
      "anchor": "faq"
    },
    {
      "label": "Veredicto",
      "anchor": "verdict"
    },
    {
      "label": "Fuentes",
      "anchor": "sources"
    },
    {
      "label": "Lecturas relacionadas",
      "anchor": "related-reading"
    }
  ],
  "sections": {
    "tldr": {
      "id": "tldr",
      "title": "Puntos clave",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "Lumina es un editor de escritorio que encadena la traducción de cómics, de la detección al rotulado, y deja editar cada paso."
        },
        {
          "type": "plain-terms",
          "text": "Cargas páginas, la app encuentra y lee el texto, eliges un traductor, borra el rótulo original, coloca el nuevo y tú corriges lo que falle."
        }
      ],
      "items": [
        "Versión actual: 0.8.0, publicada el 22 de diciembre de 2026; el repositorio tuvo cambios de código el 24 de diciembre.",
        "Exporta a PNG, JPG, WebP, PDF, ZIP, CBZ, PSD y su proyecto .lmi.",
        "El desarrollador dice que ahora se centrará en errores y comodidad al rotular.",
        "Una sola cuenta ha hecho la mayoría de los commits."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Basado en el sitio, el repositorio y el código 0.8.0. PromptQuorum no ha instalado ni probado Lumina."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar",
      "content": "**Decide dónde se traducirá antes de abrir una página que te importe.**",
      "items": [
        "No se dice de entrada: el [código 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) arranca con Gemini como proveedor de traducción. Hace falta una clave y el texto va a Google cuando traduces con ella. Cámbialo en Settings, Translation; consulta la [guía de proveedores](https://lumina.navierr.dev/docs/guides/translation/providers).",
        "Límites conocidos: los modelos no vienen incluidos y se descargan en la app, no hay calendario publicado para macOS y la documentación indica que se espera un repaso manual.",
        "Licencias: los archivos de modelo tienen sus propias condiciones. La [guía de modelos](https://lumina.navierr.dev/docs/guides/models/choosing-models) dice que rfdetr_seg se limita a investigación académica no comercial por sus datos de entrenamiento. Comprueba además que puedes traducir y compartir las páginas.",
        "Precaución: según la [política de privacidad](https://lumina.navierr.dev/privacy/), el Generative Fill en la nube envía la zona de imagen y el prompt a Cloudflare. La versión 0.8.0 añade además un ajuste Discord Activity, apagado si no lo activas, que la política no menciona.",
        "Alternativas: [TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review) para libros y subtítulos, [GameStringer](/es/power-local-llm/gamestringer-review) para juegos, [Linguist](/es/power-local-llm/linguister-review) para páginas web.",
        "Lo que añade esta página: los flujos de datos, el ajuste por defecto y la elección de versión en un solo lugar."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Qué hace Lumina",
      "content": [
        "**Cada etapa funciona sola o en cadena, y puedes corregir entre etapas.**",
        "La detección, el OCR y el inpainting usan modelos ONNX locales. El traductor se configura aparte. Puedes corregir detecciones, revisar texto, ajustar máscaras y dar formato a la rotulación."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Descarga",
      "content": [
        "**Elige según la tarjeta: DirectML cubre AMD, Intel o NVIDIA en Windows; CUDA es para NVIDIA.**"
      ],
      "columns": [
        "Elemento",
        "Enlace"
      ],
      "rows": [
        {
          "Elemento": "Windows, DirectML",
          "Enlace": "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
        },
        {
          "Elemento": "Windows, CUDA",
          "Enlace": "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
        },
        {
          "Elemento": "Linux, CPU",
          "Enlace": "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Elemento": "Linux, NVIDIA CUDA",
          "Enlace": "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Elemento": "Sitio web",
          "Enlace": "[lumina.navierr.dev](https://lumina.navierr.dev)"
        },
        {
          "Elemento": "Código fuente",
          "Enlace": "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
        },
        {
          "Elemento": "Política de privacidad",
          "Enlace": "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
        }
      ],
      "note": "Versión 0.8.0 (22 de diciembre de 2026). Los paquetes CUDA descargan y verifican el entorno necesario en el primer arranque."
    },
    "requirements": {
      "id": "requirements",
      "title": "Requisitos",
      "itemHeadings": true,
      "content": [
        "**El desarrollador no indica RAM mínima para el uso básico.**"
      ],
      "columns": [
        "Aspecto",
        "Lo que dice la documentación"
      ],
      "rows": [
        {
          "Aspecto": "Sistema",
          "Lo que dice la documentación": "Windows de 64 bits (10 o posterior) o Linux de 64 bits (x86_64, Wayland o X11)"
        },
        {
          "Aspecto": "Tarjeta gráfica",
          "Lo que dice la documentación": "Opcional; solo con CPU va más lento"
        },
        {
          "Aspecto": "Disco",
          "Lo que dice la documentación": "Espacio para la app y los modelos; algunos pasan de 1 GB"
        },
        {
          "Aspecto": "Internet",
          "Lo que dice la documentación": "Para descargar modelos y traducir en la nube"
        },
        {
          "Aspecto": "Generative Fill local",
          "Lo que dice la documentación": "Unos 5 GB, al menos 4 GB de VRAM y 8 GB de RAM"
        }
      ],
      "note": "La elección de OCR importa: manga_ocr solo lee japonés, baberu japonés, chino e inglés, y ppocrv6 más de 50 idiomas en líneas horizontales, según la [guía de modelos](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
    },
    "features": {
      "id": "key-features",
      "title": "Funciones",
      "content": [
        "**Según el README y las notas de versión; no hemos probado ninguna.**"
      ],
      "items": [
        "**Selección y limpieza.** Zonas, máscaras pintadas, inpainting y tampón de clonar.",
        "**Rotulado.** Texto enriquecido y un Font Market para instalar fuentes.",
        "**Archivos de cómic.** Importa ZIP, CBZ y RAR; exporta páginas en ZIP o CBZ.",
        "**Generative Fill.** FLUX.2 Klein en local o Cloudflare Workers AI."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flujo de datos y privacidad",
      "content": [
        "**La política dice que no hay cuentas, sincronización en la nube ni telemetría.** El texto y el contexto a traducir van al proveedor elegido y las claves quedan en un almacén local.",
        "La app consulta la API de GitHub Releases para buscar actualizaciones. PromptQuorum no ha inspeccionado la app ni su tráfico."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Para quién encaja",
      "items": [
        "**Traductores aficionados** que quieren editar en vez de aceptar el resultado de un clic.",
        "**Usuarios de Windows o Linux** con paciencia para descargar modelos.",
        "**No encaja** para usuarios de Mac o quien quiera traducción integrada."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternativas",
      "itemHeadings": true,
      "columns": [
        "App",
        "Plataformas",
        "Precio / licencia",
        "Diferencia principal"
      ],
      "rows": [
        {
          "App": "[TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Gratis / AGPL-3.0",
          "Diferencia principal": "Traduce EPUB, TXT y SRT, no imágenes"
        },
        {
          "App": "[GameStringer](/es/power-local-llm/gamestringer-review)",
          "Plataformas": "Windows, Mac, Linux",
          "Precio / licencia": "Gratis / código disponible",
          "Diferencia principal": "Traduce videojuegos"
        },
        {
          "App": "[Linguist](/es/power-local-llm/linguister-review)",
          "Plataformas": "Chrome, Firefox",
          "Precio / licencia": "Gratis / código abierto",
          "Diferencia principal": "Traduce páginas web y subtítulos"
        }
      ],
      "note": "Ninguna se ha probado frente a Lumina."
    },
    "faq": {
      "id": "faq",
      "title": "Preguntas frecuentes",
      "faqs": [
        {
          "q": "¿Incluye Lumina un modelo de traducción?",
          "a": "No. Sus modelos locales cubren detección, OCR, inpainting y relleno opcional; la traducción usa el proveedor que configures."
        },
        {
          "q": "¿Qué proveedores puedo elegir?",
          "a": "Según la guía: Gemini, OpenRouter, Grok y un servicio propio compatible con OpenAI."
        },
        {
          "q": "¿Cuál es el idioma de destino por defecto?",
          "a": "Inglés. Puedes elegir otro o escribir un código."
        },
        {
          "q": "¿Las claves API se guardan en los proyectos?",
          "a": "La documentación dice que las claves van en un almacén local y no en los archivos .lmi."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredicto",
      "content": "Lumina encaja si quieres un flujo editable y de código abierto para traducir cómics en Windows o Linux y no te importa configurar un proveedor y descargar modelos. Para trabajo privado, cambia primero a un servidor local y cuenta con corregir a mano."
    },
    "sources": {
      "id": "sources",
      "title": "Fuentes",
      "items": [
        "[Sitio de Lumina](https://lumina.navierr.dev), leído el 25 de diciembre de 2026.",
        "[Política de privacidad](https://lumina.navierr.dev/privacy/), leído el 25 de diciembre de 2026.",
        "[Guía de proveedores](https://lumina.navierr.dev/docs/guides/translation/providers), leído el 25 de diciembre de 2026.",
        "[Repositorio y notas de versión](https://github.com/lumina-tl/lumina), leído el 25 de diciembre de 2026.",
        "[Código de ajustes de traducción 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), leído el 25 de diciembre de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Lecturas relacionadas",
      "items": [
        "[Análisis de TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review)",
        "[Análisis de GameStringer](/es/power-local-llm/gamestringer-review)",
        "[Análisis de Linguist](/es/power-local-llm/linguister-review)",
        "[Directorio de software de IA local](/es/directory)"
      ]
    }
  }
},
pt: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Productivity & Knowledge Tools",
  "title": "Lumina, tradutor de mangá: Gemini vem como padrão",
  "seoTitle": "Lumina, tradutor de mangá: Gemini vem como padrão",
  "intro": "O Lumina é um app de desktop gratuito, sob licença MIT, que traduz mangá, manhwa e manhua no Windows e no Linux. Esta página mostra o que fica no seu computador, o que não fica e qual versão escolher. Ela se baseia no site oficial, no repositório e no código 0.8.0 lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.",
  "metaDescription": "O Lumina detecta e limpa mangá localmente, mas a tradução vem configurada com Gemini. Não há versão para macOS; os modelos são baixados à parte.",
  "twitterDescription": "Lumina: tradutor de mangá gratuito e de código aberto. O que roda local e o que vai a um provedor. Não testado por nós.",
  "audience": "Quem traduz páginas de quadrinhos e quer saber quais etapas rodam no computador e quais enviam dados a um provedor.",
  "readTime": "5 min de leitura",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Lumina tradutor de mangá",
  "targetKeywords": [
    "lumina tradutor de mangá",
    "lumina translator",
    "traduzir manhwa app",
    "tradutor de mangá open source",
    "lumina tl",
    "traduzir mangá windows linux"
  ],
  "current_models_mentioned": [
    "rtdetr",
    "manga_ocr",
    "FLUX.2 Klein 4B"
  ],
  "current_hardware_mentioned": [
    "NVIDIA",
    "AMD",
    "Intel"
  ],
  "leadAnswerBlock": "**O Lumina é um app de desktop gratuito e de código aberto que detecta, lê, limpa e letreira páginas no seu computador.** **A exceção é a tradução: ela exige um provedor, e o padrão é o Google Gemini.**",
  "quickAnswerTop": {
    "pt": {
      "question": "O Lumina consegue traduzir sem a nuvem?",
      "answer": "Sim, se você escolher o provedor Custom e apontar para um servidor compatível com OpenAI no seu computador, como Ollama, LM Studio ou vLLM.",
      "bullets": [
        "Versões para Windows e Linux; ainda não para macOS.",
        "Gratuito sob a licença MIT.",
        "Placa de vídeo é opcional; a CPU dá conta."
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "Resposta rápida",
      "anchor": "quick-answer"
    },
    {
      "label": "Antes de instalar",
      "anchor": "before-you-install"
    },
    {
      "label": "O que o Lumina faz",
      "anchor": "overview"
    },
    {
      "label": "Como baixar",
      "anchor": "get-it"
    },
    {
      "label": "Requisitos",
      "anchor": "requirements"
    },
    {
      "label": "Recursos",
      "anchor": "key-features"
    },
    {
      "label": "Fluxo de dados e privacidade",
      "anchor": "privacy"
    },
    {
      "label": "Para quem serve",
      "anchor": "who-should-use"
    },
    {
      "label": "Alternativas",
      "anchor": "vs-alternatives"
    },
    {
      "label": "Perguntas frequentes",
      "anchor": "faq"
    },
    {
      "label": "Veredito",
      "anchor": "verdict"
    },
    {
      "label": "Fontes",
      "anchor": "sources"
    },
    {
      "label": "Leituras relacionadas",
      "anchor": "related-reading"
    }
  ],
  "sections": {
    "tldr": {
      "id": "tldr",
      "title": "Pontos principais",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "O Lumina é um editor de desktop que encadeia a tradução de quadrinhos, da detecção ao letreiramento, e deixa cada etapa editável."
        },
        {
          "type": "plain-terms",
          "text": "Você carrega as páginas, o app acha e lê o texto, você escolhe um tradutor, ele apaga o letreiro original, coloca o novo e você corrige."
        }
      ],
      "items": [
        "Versão atual: 0.8.0, publicada em 22 de dezembro de 2026; o repositório teve mudanças de código em 24 de dezembro.",
        "Exporta PNG, JPG, WebP, PDF, ZIP, CBZ, PSD e o projeto próprio .lmi.",
        "O desenvolvedor diz que o próximo foco são bugs e conforto no letreiramento.",
        "Uma única conta fez a maioria dos commits."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Baseado no site, no repositório e no código 0.8.0. A PromptQuorum não instalou nem testou o Lumina."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar",
      "content": "**Decida onde a tradução vai rodar antes de abrir uma página importante.**",
      "items": [
        "Não é dito de cara: o [código 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) começa com o Gemini como provedor de tradução. É preciso uma chave, e o texto vai para o Google quando você traduz com ela. Mude em Settings, Translation; veja o [guia de provedores](https://lumina.navierr.dev/docs/guides/translation/providers).",
        "Limites conhecidos: os modelos não vêm incluídos e são baixados no app, não há cronograma publicado para macOS e a documentação diz que se espera uma revisão manual.",
        "Licenças: os arquivos de modelo têm termos próprios. O [guia de modelos](https://lumina.navierr.dev/docs/guides/models/choosing-models) diz que o rfdetr_seg é restrito a pesquisa acadêmica não comercial por causa dos dados de treino. Confira também se você pode traduzir e compartilhar as páginas.",
        "Cuidado: segundo a [política de privacidade](https://lumina.navierr.dev/privacy/), o Generative Fill na nuvem envia a área da imagem e o prompt à Cloudflare. A versão 0.8.0 ainda traz um ajuste Discord Activity, desligado até você ativar, que a política não menciona.",
        "Alternativas: [TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review) para livros e legendas, [GameStringer](/pt/power-local-llm/gamestringer-review) para jogos, [Linguist](/pt/power-local-llm/linguister-review) para páginas web.",
        "O que esta página acrescenta: os fluxos de dados, o padrão e a escolha da versão em um só lugar."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "O que o Lumina faz",
      "content": [
        "**Cada etapa roda sozinha ou em sequência, e você corrige entre elas.**",
        "Detecção, OCR e inpainting usam modelos ONNX locais. O tradutor é configurado à parte. Você pode corrigir detecções, revisar o texto, ajustar máscaras e formatar o letreiramento."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Como baixar",
      "content": [
        "**Escolha pela placa: DirectML cobre AMD, Intel ou NVIDIA no Windows; CUDA é para NVIDIA.**"
      ],
      "columns": [
        "Item",
        "Link"
      ],
      "rows": [
        {
          "Item": "Windows, DirectML",
          "Link": "[Lumina-Setup-DML-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-DML-0.8.0.exe)"
        },
        {
          "Item": "Windows, CUDA",
          "Link": "[Lumina-Setup-CUDA-0.8.0.exe](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-Setup-CUDA-0.8.0.exe)"
        },
        {
          "Item": "Linux, CPU",
          "Link": "[Lumina-CPU-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CPU-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Item": "Linux, NVIDIA CUDA",
          "Link": "[Lumina-CUDA-0.8.0-linux-x86_64.AppImage](https://github.com/lumina-tl/lumina/releases/download/v0.8.0/Lumina-CUDA-0.8.0-linux-x86_64.AppImage)"
        },
        {
          "Item": "Site",
          "Link": "[lumina.navierr.dev](https://lumina.navierr.dev)"
        },
        {
          "Item": "Código-fonte",
          "Link": "[lumina-tl/lumina](https://github.com/lumina-tl/lumina)"
        },
        {
          "Item": "Política de privacidade",
          "Link": "[lumina.navierr.dev/privacy](https://lumina.navierr.dev/privacy/)"
        }
      ],
      "note": "Versão 0.8.0 (22 de dezembro de 2026). Os pacotes CUDA baixam e verificam o ambiente necessário na primeira execução."
    },
    "requirements": {
      "id": "requirements",
      "title": "Requisitos",
      "itemHeadings": true,
      "content": [
        "**O desenvolvedor não informa RAM mínima para o uso básico.**"
      ],
      "columns": [
        "Item",
        "O que a documentação informa"
      ],
      "rows": [
        {
          "Item": "Sistema",
          "O que a documentação informa": "Windows 64 bits (10 ou mais novo) ou Linux 64 bits (x86_64, Wayland ou X11)"
        },
        {
          "Item": "Placa de vídeo",
          "O que a documentação informa": "Opcional; só com CPU fica mais lento"
        },
        {
          "Item": "Disco",
          "O que a documentação informa": "Espaço para o app e os modelos; alguns passam de 1 GB"
        },
        {
          "Item": "Internet",
          "O que a documentação informa": "Para baixar modelos e traduzir na nuvem"
        },
        {
          "Item": "Generative Fill local",
          "O que a documentação informa": "Cerca de 5 GB, no mínimo 4 GB de VRAM e 8 GB de RAM"
        }
      ],
      "note": "A escolha do OCR importa: manga_ocr lê só japonês, baberu japonês, chinês e inglês, e ppocrv6 mais de 50 idiomas em linhas horizontais, segundo o [guia de modelos](https://lumina.navierr.dev/docs/guides/models/choosing-models)."
    },
    "features": {
      "id": "key-features",
      "title": "Recursos",
      "content": [
        "**Vêm do README e das notas de versão; não testamos nenhum.**"
      ],
      "items": [
        "**Seleção e limpeza.** Áreas, máscaras pintadas, inpainting e carimbo de clonagem.",
        "**Letreiramento.** Texto formatado e um Font Market para instalar fontes.",
        "**Arquivos de HQ.** Importa ZIP, CBZ e RAR; exporta páginas em ZIP ou CBZ.",
        "**Generative Fill.** FLUX.2 Klein local ou Cloudflare Workers AI."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Fluxo de dados e privacidade",
      "content": [
        "**A política diz que não há contas, sincronização na nuvem nem telemetria.** O texto e o contexto a traduzir vão ao provedor escolhido, e as chaves ficam em um cofre local.",
        "O app consulta a API do GitHub Releases para atualizações. A PromptQuorum não inspecionou o app nem o tráfego."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Para quem serve",
      "items": [
        "**Tradutores amadores** que querem editar em vez de aceitar o resultado de um clique.",
        "**Quem usa Windows ou Linux** e tem paciência para baixar modelos.",
        "**Não serve** para quem usa Mac ou quer tradução embutida."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternativas",
      "itemHeadings": true,
      "columns": [
        "App",
        "Plataformas",
        "Preço / licença",
        "Principal diferença"
      ],
      "rows": [
        {
          "App": "[TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Grátis / AGPL-3.0",
          "Principal diferença": "Traduz EPUB, TXT e SRT, não imagens"
        },
        {
          "App": "[GameStringer](/pt/power-local-llm/gamestringer-review)",
          "Plataformas": "Windows, Mac, Linux",
          "Preço / licença": "Grátis / código disponível",
          "Principal diferença": "Traduz videogames"
        },
        {
          "App": "[Linguist](/pt/power-local-llm/linguister-review)",
          "Plataformas": "Chrome, Firefox",
          "Preço / licença": "Grátis / código aberto",
          "Principal diferença": "Traduz páginas web e legendas"
        }
      ],
      "note": "Nenhum foi testado contra o Lumina."
    },
    "faq": {
      "id": "faq",
      "title": "Perguntas frequentes",
      "faqs": [
        {
          "q": "O Lumina traz um modelo de tradução?",
          "a": "Não. Os modelos locais cobrem detecção, OCR, inpainting e preenchimento opcional; a tradução usa o provedor configurado."
        },
        {
          "q": "Quais provedores posso escolher?",
          "a": "Segundo o guia: Gemini, OpenRouter, Grok e um serviço próprio compatível com OpenAI."
        },
        {
          "q": "Qual é o idioma de destino padrão?",
          "a": "Inglês. Você pode escolher outro ou digitar um código."
        },
        {
          "q": "As chaves de API ficam nos projetos?",
          "a": "A documentação diz que ficam em um cofre local e não nos arquivos .lmi."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredito",
      "content": "O Lumina serve para quem quer um fluxo editável e de código aberto para traduzir quadrinhos no Windows ou Linux e topa configurar um provedor e baixar modelos. Para trabalho privado, mude antes para um servidor local e conte com correções à mão."
    },
    "sources": {
      "id": "sources",
      "title": "Fontes",
      "items": [
        "[Site do Lumina](https://lumina.navierr.dev), lido em 25 de dezembro de 2026.",
        "[Política de privacidade](https://lumina.navierr.dev/privacy/), lido em 25 de dezembro de 2026.",
        "[Guia de provedores](https://lumina.navierr.dev/docs/guides/translation/providers), lido em 25 de dezembro de 2026.",
        "[Repositório e notas de versão](https://github.com/lumina-tl/lumina), lido em 25 de dezembro de 2026.",
        "[Código dos ajustes de tradução 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), lido em 25 de dezembro de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Leituras relacionadas",
      "items": [
        "[Análise do TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review)",
        "[Análise do GameStringer](/pt/power-local-llm/gamestringer-review)",
        "[Análise do Linguist](/pt/power-local-llm/linguister-review)",
        "[Diretório de software de IA local](/pt/directory)"
      ]
    }
  }
},
ja: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Productivity & Knowledge Tools",
  "title": "漫画翻訳Lumina：翻訳の初期設定はGemini",
  "seoTitle": "漫画翻訳Lumina：翻訳の初期設定はGemini",
  "intro": "Luminaは、漫画・韓国漫画・中国漫画をWindowsとLinuxで翻訳する、MITライセンスの無料デスクトップアプリです。このページでは、何がPC内に残り、何が外部に送られるか、どのビルドを選ぶかをまとめます。2026年12月25日に公式サイト、リポジトリ、0.8.0のソースを読んで作成しました。PromptQuorumはインストールもテストもしていません。",
  "metaDescription": "Luminaは漫画の文字検出と消去をPC内で行いますが、翻訳の初期設定はGoogleのGeminiです。macOS版はなく、モデルは別途ダウンロードします。ローカル翻訳に変える方法も紹介します。",
  "twitterDescription": "Lumina：無料のオープンソース漫画翻訳アプリ。ローカルで動く処理と外部送信を整理（当サイト未検証）。",
  "audience": "漫画ページを翻訳したく、どの処理がPC内で動き、どれが外部にデータを送るか知りたい人。",
  "readTime": "5分で読める",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Lumina 漫画翻訳",
  "targetKeywords": [
    "lumina 漫画翻訳",
    "lumina translator",
    "韓国漫画 翻訳 アプリ",
    "オープンソース 漫画翻訳",
    "lumina tl",
    "漫画翻訳 windows linux"
  ],
  "current_models_mentioned": [
    "rtdetr",
    "manga_ocr",
    "FLUX.2 Klein 4B"
  ],
  "current_hardware_mentioned": [
    "NVIDIA",
    "AMD",
    "Intel"
  ],
  "leadAnswerBlock": "**Luminaは、漫画ページの検出・読み取り・文字消し・写植をPC内で行う無料のオープンソースデスクトップアプリです。** **例外は翻訳で、プロバイダーの設定が必要です。初期値はGoogle Geminiです。**",
  "quickAnswerTop": {
    "ja": {
      "question": "Luminaはクラウドなしで翻訳できますか？",
      "answer": "はい。プロバイダーでCustomを選び、OllamaやLM Studio、vLLMなどPC上のOpenAI互換サーバーを指定すれば可能です。",
      "bullets": [
        "WindowsとLinux向けです。macOS版はまだありません。",
        "MITライセンスで無料です。",
        "GPUは任意で、CPUでも動きます。"
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "すぐわかる答え",
      "anchor": "quick-answer"
    },
    {
      "label": "インストール前に",
      "anchor": "before-you-install"
    },
    {
      "label": "Luminaの機能の流れ",
      "anchor": "overview"
    },
    {
      "label": "入手方法",
      "anchor": "get-it"
    },
    {
      "label": "動作条件",
      "anchor": "requirements"
    },
    {
      "label": "主な機能",
      "anchor": "key-features"
    },
    {
      "label": "データの流れとプライバシー",
      "anchor": "privacy"
    },
    {
      "label": "向いている人",
      "anchor": "who-should-use"
    },
    {
      "label": "代わりの選択肢",
      "anchor": "vs-alternatives"
    },
    {
      "label": "よくある質問",
      "anchor": "faq"
    },
    {
      "label": "結論",
      "anchor": "verdict"
    },
    {
      "label": "出典",
      "anchor": "sources"
    },
    {
      "label": "関連記事",
      "anchor": "related-reading"
    }
  ],
  "sections": {
    "tldr": {
      "id": "tldr",
      "title": "重要ポイント",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "Luminaは、文字検出から写植まで漫画翻訳の流れを実行し、各段階を編集できるデスクトップエディターです。"
        },
        {
          "type": "plain-terms",
          "text": "ページを読み込むと文字を探して読み取り、翻訳先を選ぶと元の文字を消して新しい文字を配置し、誤りは手直しします。"
        }
      ],
      "items": [
        "現在の版は2026年12月22日公開の0.8.0で、12月24日にもコードの変更があります。",
        "書き出し形式はPNG、JPG、WebP、PDF、ZIP、CBZ、PSDと独自の.lmiです。",
        "開発者は今後、不具合と写植のしやすさに注力するとしています。",
        "コミットの大半は1つのアカウントによるものです。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "公式サイト、リポジトリ、0.8.0のソースに基づきます。PromptQuorumはLuminaをインストール・テストしていません。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "インストール前に",
      "content": "**大事なページを開く前に、どこで翻訳するかを決めてください。**",
      "items": [
        "最初に目立たない点：[0.8.0のソース](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)では翻訳プロバイダーの初期値がGeminiです。APIキーが必要で、そのキーで翻訳を実行すると本文がGoogleに送られます。Settings、Translationで変更できます（[プロバイダーの手順](https://lumina.navierr.dev/docs/guides/translation/providers)）。",
        "既知の制限：モデルは同梱されずアプリ内で取得します。macOS版の予定は公表されておらず、ドキュメントは手作業の仕上げが前提としています。",
        "ライセンス：モデルには個別の条件があります。[モデルの手順](https://lumina.navierr.dev/docs/guides/models/choosing-models)によると、rfdetr_segは学習データの都合で学術・非商用研究に限られます。ページを翻訳・共有してよいかも確認してください。",
        "注意：[プライバシーポリシー](https://lumina.navierr.dev/privacy/)によると、クラウドのGenerative Fillは選択した画像範囲とプロンプトをCloudflareに送ります。0.8.0ではDiscord Activityの設定も追加され、有効にしない限りオフですが、ポリシーには記載がありません。",
        "代わりの選択肢：本や字幕は[TranslateBooksWithLLMs](/ja/power-local-llm/translate-books-with-llms-review)、ゲームは[GameStringer](/ja/power-local-llm/gamestringer-review)、Webページは[Linguist](/ja/power-local-llm/linguister-review)。",
        "このページの追加情報：データの流れ、初期設定、ビルド選びを1か所にまとめています。"
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Luminaの機能の流れ",
      "content": [
        "**各段階は個別にも一括でも実行でき、段階の間で修正できます。**",
        "検出、OCR、インペイントはローカルのONNXモデルを使います。翻訳は別に設定します。検出の修正、本文の校正、マスクの調整、写植の書式設定ができます。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "入手方法",
      "content": [
        "**グラフィックカードで選びます。WindowsのDirectMLはAMD・Intel・NVIDIA対応、CUDAはNVIDIA向けです。**"
      ],
      "columns": [
        "項目",
        "リンク"
      ],
      "rows": [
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
      "note": "バージョン0.8.0（2026年12月22日）。CUDA版は初回起動時に必要なランタイムを取得して検証します。"
    },
    "requirements": {
      "id": "requirements",
      "title": "動作条件",
      "itemHeadings": true,
      "content": [
        "**基本の作業について、最小RAMは示されていません。**"
      ],
      "columns": [
        "項目",
        "ドキュメントの記載"
      ],
      "rows": [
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
      "note": "OCRの選択が重要です。[モデルの手順](https://lumina.navierr.dev/docs/guides/models/choosing-models)によると、manga_ocrは日本語専用、baberuは日・中・英、ppocrv6は50以上の言語の横書きに対応します。回転した日本語の文字にはmanga_ocrかbaberuが勧められています。"
    },
    "features": {
      "id": "key-features",
      "title": "主な機能",
      "content": [
        "**READMEとリリースノートの内容で、当サイトは未検証です。**"
      ],
      "items": [
        "**選択と消去。** 範囲選択、マスク塗り、インペイント、コピースタンプ。",
        "**写植。** リッチテキスト編集と、フォントを追加できるFont Market。",
        "**漫画アーカイブ。** ZIP・CBZ・RARを読み込み、ZIPかCBZで書き出せます。",
        "**Generative Fill。** ローカルのFLUX.2 KleinかCloudflare Workers AI。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "データの流れとプライバシー",
      "content": [
        "**ポリシーはアカウント、クラウド同期、テレメトリはないとしています。** 翻訳する本文と文脈は選んだプロバイダーに送られ、キーはローカルの保管庫に置かれます。",
        "更新確認のためGitHub Releases APIを参照します。PromptQuorumはアプリや通信を調査していません。"
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "向いている人",
      "items": [
        "**趣味で翻訳し**、ワンクリックの結果より手直しを重視する人。",
        "**WindowsかLinuxで**モデルの取得をいとわない人。",
        "**不向き：** Macの利用者や、翻訳内蔵を求める人。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "代わりの選択肢",
      "itemHeadings": true,
      "columns": [
        "アプリ",
        "対応OS",
        "価格 / ライセンス",
        "主な違い"
      ],
      "rows": [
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
      ],
      "note": "いずれもLuminaと比較テストはしていません。"
    },
    "faq": {
      "id": "faq",
      "title": "よくある質問",
      "faqs": [
        {
          "q": "翻訳モデルは入っていますか？",
          "a": "いいえ。ローカルモデルは検出・OCR・インペイント・任意の生成用で、翻訳は設定したプロバイダーが行います。"
        },
        {
          "q": "どのプロバイダーを選べますか？",
          "a": "手順書ではGemini、OpenRouter、Grok、OpenAI互換のCustomです。"
        },
        {
          "q": "翻訳先の初期言語は？",
          "a": "英語です。日本語に変えるには、設定で言語を選ぶかコードを入力してください。"
        },
        {
          "q": "APIキーは作業ファイルに保存されますか？",
          "a": "ドキュメントによるとローカルの保管庫に置かれ、.lmiには含まれません。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "結論",
      "content": "Luminaは、WindowsかLinuxで編集できるオープンソースの漫画翻訳ツールを求め、プロバイダーの設定とモデルの取得を受け入れられる人向けです。非公開の作業では先にローカルサーバーへ切り替え、手直しを前提にしてください。"
    },
    "sources": {
      "id": "sources",
      "title": "出典",
      "items": [
        "[Lumina公式サイト](https://lumina.navierr.dev)（2026年12月25日閲覧）",
        "[プライバシーポリシー](https://lumina.navierr.dev/privacy/)（2026年12月25日閲覧）",
        "[翻訳プロバイダーの手順](https://lumina.navierr.dev/docs/guides/translation/providers)（2026年12月25日閲覧）",
        "[リポジトリとリリースノート](https://github.com/lumina-tl/lumina)（2026年12月25日閲覧）",
        "[0.8.0の翻訳設定のソース](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)（2026年12月25日閲覧）"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "関連記事",
      "items": [
        "[TranslateBooksWithLLMsレビュー](/ja/power-local-llm/translate-books-with-llms-review)",
        "[GameStringerレビュー](/ja/power-local-llm/gamestringer-review)",
        "[Linguistレビュー](/ja/power-local-llm/linguister-review)",
        "[ローカルAIソフト一覧](/ja/directory)"
      ]
    }
  }
},
zh: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Productivity & Knowledge Tools",
  "title": "漫画翻译工具 Lumina：默认翻译服务是 Gemini",
  "seoTitle": "漫画翻译工具 Lumina：默认翻译服务是 Gemini",
  "intro": "Lumina 是一款 MIT 许可的免费桌面应用，可在 Windows 和 Linux 上翻译日漫、韩漫和国漫。本页说明哪些内容留在电脑里、哪些会发出去，以及该选哪个版本。内容依据 2026 年 12 月 25 日读取的官网、代码仓库和 0.8.0 源代码；PromptQuorum 未安装或测试该应用。",
  "metaDescription": "Lumina 在本地检测和清除漫画文字，但翻译服务默认设为 Google 的 Gemini。没有 macOS 版本，模型需另行下载。本页说明如何改用本地服务器翻译。",
  "twitterDescription": "Lumina：免费开源的漫画翻译工具。整理本地处理与外发数据，本站未测试。",
  "audience": "想翻译漫画页面、并想知道哪些步骤在本地运行、哪些会向服务商发送数据的人。",
  "readTime": "阅读约5分钟",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Lumina 漫画翻译",
  "targetKeywords": [
    "lumina 漫画翻译",
    "lumina translator",
    "韩漫翻译软件",
    "开源漫画翻译工具",
    "lumina tl",
    "漫画翻译 windows linux"
  ],
  "current_models_mentioned": [
    "rtdetr",
    "manga_ocr",
    "FLUX.2 Klein 4B"
  ],
  "current_hardware_mentioned": [
    "NVIDIA",
    "AMD",
    "Intel"
  ],
  "leadAnswerBlock": "**Lumina 是免费开源的桌面应用，在本机完成漫画页面的检测、识别、去字和嵌字。** **例外是翻译：需要配置服务商，默认是 Google Gemini。**",
  "quickAnswerTop": {
    "zh": {
      "question": "Lumina 能不用云端翻译吗？",
      "answer": "可以。选择 Custom 服务商，并指向本机的 OpenAI 兼容服务器，例如 Ollama、LM Studio 或 vLLM。",
      "bullets": [
        "提供 Windows 和 Linux 版本，暂无 macOS 版本。",
        "MIT 许可，免费使用。",
        "显卡可选，CPU 也能运行。"
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "快速回答",
      "anchor": "quick-answer"
    },
    {
      "label": "安装之前",
      "anchor": "before-you-install"
    },
    {
      "label": "Lumina 的工作流程",
      "anchor": "overview"
    },
    {
      "label": "下载",
      "anchor": "get-it"
    },
    {
      "label": "运行要求",
      "anchor": "requirements"
    },
    {
      "label": "主要功能",
      "anchor": "key-features"
    },
    {
      "label": "数据流向与隐私",
      "anchor": "privacy"
    },
    {
      "label": "适合谁",
      "anchor": "who-should-use"
    },
    {
      "label": "替代方案",
      "anchor": "vs-alternatives"
    },
    {
      "label": "常见问题",
      "anchor": "faq"
    },
    {
      "label": "结论",
      "anchor": "verdict"
    },
    {
      "label": "来源",
      "anchor": "sources"
    },
    {
      "label": "相关阅读",
      "anchor": "related-reading"
    }
  ],
  "sections": {
    "tldr": {
      "id": "tldr",
      "title": "核心要点",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "Lumina 是一款桌面编辑器，把漫画翻译从文字检测到嵌字串成流程，且每一步都可修改。"
        },
        {
          "type": "plain-terms",
          "text": "导入页面后，应用找出并读取文字，你选择翻译服务，它清除原文、排入译文，你再修正错误。"
        }
      ],
      "items": [
        "当前版本 0.8.0，发布于 2026 年 12 月 22 日；12 月 24 日仓库仍有代码改动。",
        "可导出 PNG、JPG、WebP、PDF、ZIP、CBZ、PSD 和自有的 .lmi 项目文件。",
        "开发者表示接下来专注修复问题和改善嵌字体验。",
        "绝大多数提交来自同一个账号。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "依据官网、仓库和 0.8.0 源代码。PromptQuorum 未安装或测试 Lumina。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "安装之前",
      "content": "**打开重要页面之前，先决定翻译在哪里进行。**",
      "items": [
        "首页没有突出说明的点：[0.8.0 源代码](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)中翻译服务默认是 Gemini。需要 API 密钥，用该密钥翻译时文本会发送给 Google。可在 Settings 的 Translation 中更改，见[服务商指南](https://lumina.navierr.dev/docs/guides/translation/providers)。",
        "已知限制：模型不随应用附带，需在应用内下载；macOS 版本没有公布时间表；文档指出结果需要人工润色。",
        "许可：模型文件有各自的条款。[模型指南](https://lumina.navierr.dev/docs/guides/models/choosing-models)称 rfdetr_seg 因训练数据限制，仅限学术、非商业研究。也请确认你有权翻译和分享这些页面。",
        "需要留意：按[隐私政策](https://lumina.navierr.dev/privacy/)，云端 Generative Fill 会把所选图像区域和提示词发给 Cloudflare。0.8.0 还新增了 Discord Activity 设置，不开启即关闭，政策中未提及。",
        "替代选择：书籍和字幕用 [TranslateBooksWithLLMs](/zh/power-local-llm/translate-books-with-llms-review)，游戏用 [GameStringer](/zh/power-local-llm/gamestringer-review)，网页用 [Linguist](/zh/power-local-llm/linguister-review)。",
        "本页补充：把数据流向、默认设置和版本选择放在一处。"
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Lumina 的工作流程",
      "content": [
        "**各步骤可单独或整体运行，步骤之间可以手动修正。**",
        "检测、OCR 和修补使用本地 ONNX 模型。翻译服务单独配置。可以修正检测框、修改译文、调整清除蒙版和设置字体样式。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "下载",
      "content": [
        "**按显卡选择：Windows 的 DirectML 版支持 AMD、Intel 或 NVIDIA；CUDA 版面向 NVIDIA。**"
      ],
      "columns": [
        "项目",
        "链接"
      ],
      "rows": [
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
      "note": "版本 0.8.0（2026 年 12 月 22 日）。CUDA 版首次启动时会下载并校验所需运行库。"
    },
    "requirements": {
      "id": "requirements",
      "title": "运行要求",
      "itemHeadings": true,
      "content": [
        "**开发者未给出基础流程的最低内存要求。**"
      ],
      "columns": [
        "项目",
        "文档说明"
      ],
      "rows": [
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
      "note": "OCR 的选择很重要：按[模型指南](https://lumina.navierr.dev/docs/guides/models/choosing-models)，manga_ocr 只识别日文，baberu 支持日、中、英，ppocrv6 支持 50 多种语言的横排文字。"
    },
    "features": {
      "id": "key-features",
      "title": "主要功能",
      "content": [
        "**来自 README 和版本说明，本站均未测试。**"
      ],
      "items": [
        "**选区与清除。** 选择区域、涂抹蒙版、修补和仿制图章。",
        "**嵌字。** 富文本控制，以及可安装字体的 Font Market。",
        "**漫画压缩包。** 导入 ZIP、CBZ、RAR，可导出为 ZIP 或 CBZ。",
        "**Generative Fill。** 本地 FLUX.2 Klein 或 Cloudflare Workers AI。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "数据流向与隐私",
      "content": [
        "**隐私政策称没有账号、云同步和遥测。** 待翻译的文本和上下文发给你选择的服务商，密钥存放在本地密钥库。",
        "应用通过 GitHub Releases 接口检查更新。PromptQuorum 未检查应用或其流量。"
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "适合谁",
      "items": [
        "**业余翻译者**，愿意动手修改而不满足于一键结果。",
        "**Windows 或 Linux 用户**，不介意下载模型。",
        "**不适合** Mac 用户，或想要内置翻译的人。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "替代方案",
      "itemHeadings": true,
      "columns": [
        "应用",
        "平台",
        "价格 / 许可",
        "主要区别"
      ],
      "rows": [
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
      ],
      "note": "以上均未与 Lumina 做过对比测试。"
    },
    "faq": {
      "id": "faq",
      "title": "常见问题",
      "faqs": [
        {
          "q": "Lumina 自带翻译模型吗？",
          "a": "没有。本地模型负责检测、OCR、修补和可选的生成填充，翻译由你配置的服务完成。"
        },
        {
          "q": "可以选哪些服务？",
          "a": "指南列出 Gemini、OpenRouter、Grok 以及 OpenAI 兼容的自定义服务。"
        },
        {
          "q": "默认目标语言是什么？",
          "a": "英语。翻成中文需在设置中选择语言或输入语言代码。"
        },
        {
          "q": "API 密钥会存进项目文件吗？",
          "a": "文档称密钥存放在本地密钥库，不写入 .lmi 文件。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "结论",
      "content": "如果你想在 Windows 或 Linux 上用可修改的开源流程翻译漫画，并愿意配置服务商、下载模型，Lumina 值得考虑。处理私密内容时先切换到本地服务器，并准备手工校对。"
    },
    "sources": {
      "id": "sources",
      "title": "来源",
      "items": [
        "[Lumina 官网](https://lumina.navierr.dev)，2026 年 12 月 25 日读取。",
        "[隐私政策](https://lumina.navierr.dev/privacy/)，2026 年 12 月 25 日读取。",
        "[翻译服务指南](https://lumina.navierr.dev/docs/guides/translation/providers)，2026 年 12 月 25 日读取。",
        "[代码仓库与版本说明](https://github.com/lumina-tl/lumina)，2026 年 12 月 25 日读取。",
        "[0.8.0 翻译设置源代码](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)，2026 年 12 月 25 日读取。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "相关阅读",
      "items": [
        "[TranslateBooksWithLLMs 评测](/zh/power-local-llm/translate-books-with-llms-review)",
        "[GameStringer 评测](/zh/power-local-llm/gamestringer-review)",
        "[Linguist 评测](/zh/power-local-llm/linguister-review)",
        "[本地 AI 软件目录](/zh/directory)"
      ]
    }
  }
},
ar: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Productivity & Knowledge Tools",
  "title": "مترجم المانغا Lumina: الإعداد الافتراضي للترجمة Gemini",
  "seoTitle": "مترجم المانغا Lumina: الإعداد الافتراضي للترجمة Gemini",
  "intro": "Lumina تطبيق مكتبي مجاني بترخيص MIT يترجم المانغا والمانهوا على Windows وLinux. توضح هذه الصفحة ما يبقى على حاسوبك وما يُرسَل خارجه وأي نسخة تختار. تستند إلى الموقع الرسمي والمستودع وشيفرة الإصدار 0.8.0 كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
  "metaDescription": "يكتشف Lumina نص المانغا وينظفه محليًا، لكن مزوّد الترجمة مضبوط على Gemini افتراضيًا. لا توجد نسخة macOS، والنماذج تُنزَّل منفصلة.",
  "twitterDescription": "Lumina: مترجم مانغا مجاني مفتوح المصدر. ما يعمل محليًا وما يُرسل إلى المزوّد. لم نختبره.",
  "audience": "من يترجم صفحات القصص المصورة ويريد معرفة الخطوات المحلية وتلك التي ترسل بيانات إلى مزوّد.",
  "readTime": "5 دقائق للقراءة",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "مترجم المانغا Lumina",
  "targetKeywords": [
    "lumina مترجم مانغا",
    "lumina translator",
    "ترجمة المانهوا تطبيق",
    "مترجم مانغا مفتوح المصدر",
    "lumina tl",
    "ترجمة المانغا windows linux"
  ],
  "current_models_mentioned": [
    "rtdetr",
    "manga_ocr",
    "FLUX.2 Klein 4B"
  ],
  "current_hardware_mentioned": [
    "NVIDIA",
    "AMD",
    "Intel"
  ],
  "leadAnswerBlock": "**Lumina تطبيق مكتبي مجاني مفتوح المصدر يكتشف نص الصفحات ويقرؤه وينظفه ويعيد صفّه على حاسوبك.** **الاستثناء هو الترجمة: تحتاج إلى مزوّد، والإعداد الافتراضي هو Google Gemini.**",
  "quickAnswerTop": {
    "ar": {
      "question": "هل يترجم Lumina دون السحابة؟",
      "answer": "نعم، إذا اخترت المزوّد Custom ووجّهته إلى خادم متوافق مع OpenAI على حاسوبك مثل Ollama أو LM Studio أو vLLM.",
      "bullets": [
        "نسخ لنظامي Windows وLinux؛ لا توجد نسخة macOS بعد.",
        "مجاني بترخيص MIT.",
        "بطاقة الرسوم اختيارية ويعمل على المعالج."
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "إجابة سريعة",
      "anchor": "quick-answer"
    },
    {
      "label": "قبل التثبيت",
      "anchor": "before-you-install"
    },
    {
      "label": "ماذا يفعل Lumina",
      "anchor": "overview"
    },
    {
      "label": "التنزيل",
      "anchor": "get-it"
    },
    {
      "label": "المتطلبات",
      "anchor": "requirements"
    },
    {
      "label": "المزايا",
      "anchor": "key-features"
    },
    {
      "label": "تدفق البيانات والخصوصية",
      "anchor": "privacy"
    },
    {
      "label": "لمن يناسب",
      "anchor": "who-should-use"
    },
    {
      "label": "البدائل",
      "anchor": "vs-alternatives"
    },
    {
      "label": "الأسئلة الشائعة",
      "anchor": "faq"
    },
    {
      "label": "الخلاصة",
      "anchor": "verdict"
    },
    {
      "label": "المصادر",
      "anchor": "sources"
    },
    {
      "label": "قراءات ذات صلة",
      "anchor": "related-reading"
    }
  ],
  "sections": {
    "tldr": {
      "id": "tldr",
      "title": "النقاط الرئيسية",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "Lumina محرر مكتبي ينفّذ ترجمة القصص المصورة من كشف النص حتى صفّ الحروف، مع إمكانية تعديل كل خطوة."
        },
        {
          "type": "plain-terms",
          "text": "تحمّل الصفحات فيعثر التطبيق على النص ويقرؤه، ثم تختار المترجم فيمحو الكتابة الأصلية ويضع الجديدة وتصحح الأخطاء."
        }
      ],
      "items": [
        "الإصدار الحالي 0.8.0 المنشور في 22 ديسمبر 2026؛ وشهد المستودع تغييرات برمجية في 24 ديسمبر.",
        "التصدير بصيغ PNG وJPG وWebP وPDF وZIP وCBZ وPSD وملف المشروع .lmi.",
        "يقول المطوّر إن تركيزه القادم على الأخطاء وراحة صفّ الحروف.",
        "معظم الإيداعات من حساب واحد."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "يستند إلى الموقع والمستودع وشيفرة 0.8.0. لم تثبّت PromptQuorum تطبيق Lumina ولم تختبره."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "قبل التثبيت",
      "content": "**قرّر أين تتم الترجمة قبل أن تفتح صفحة تهمك.**",
      "items": [
        "ما لا يُذكر في البداية: تبدأ [شيفرة الإصدار 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts) بـ Gemini مزوّدًا للترجمة. يلزم مفتاح، ويُرسل النص إلى Google عند الترجمة به. غيّره من Settings ثم Translation؛ راجع [دليل المزوّدين](https://lumina.navierr.dev/docs/guides/translation/providers).",
        "قيود معروفة: النماذج غير مضمّنة وتُنزَّل داخل التطبيق، ولا يوجد جدول منشور لنسخة macOS، وتقول الوثائق إن المراجعة اليدوية متوقعة.",
        "التراخيص: لملفات النماذج شروطها. يقول [دليل النماذج](https://lumina.navierr.dev/docs/guides/models/choosing-models) إن rfdetr_seg مقيّد بالبحث الأكاديمي غير التجاري بسبب بيانات تدريبه. تحقق كذلك من حقك في ترجمة الصفحات ومشاركتها.",
        "انتبه: وفق [سياسة الخصوصية](https://lumina.navierr.dev/privacy/) يرسل Generative Fill السحابي منطقة الصورة والتعليمة إلى Cloudflare. ويضيف الإصدار 0.8.0 إعداد Discord Activity، وهو معطّل ما لم تفعّله، ولا تذكره السياسة.",
        "بدائل: [TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review) للكتب والترجمات المرئية، و[GameStringer](/ar/power-local-llm/gamestringer-review) للألعاب، و[Linguist](/ar/power-local-llm/linguister-review) لصفحات الويب.",
        "ما تضيفه هذه الصفحة: مسارات البيانات والإعداد الافتراضي واختيار النسخة في مكان واحد."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "ماذا يفعل Lumina",
      "content": [
        "**تعمل كل مرحلة وحدها أو ضمن سلسلة، ويمكنك التصحيح بينها.**",
        "يستخدم الكشف وOCR وإعادة الملء نماذج ONNX محلية. ويُضبط المترجم على حدة. يمكنك تصحيح الكشف ومراجعة النص وضبط الأقنعة وتنسيق الحروف."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "التنزيل",
      "content": [
        "**اختر حسب بطاقة الرسوم: DirectML على Windows يشمل AMD وIntel وNVIDIA، وCUDA لبطاقات NVIDIA.**"
      ],
      "columns": [
        "البند",
        "الرابط"
      ],
      "rows": [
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
      "note": "الإصدار 0.8.0 (22 ديسمبر 2026). تنزّل حزم CUDA بيئة التشغيل المطلوبة وتتحقق منها عند أول تشغيل."
    },
    "requirements": {
      "id": "requirements",
      "title": "المتطلبات",
      "itemHeadings": true,
      "content": [
        "**لا يذكر المطوّر حدًا أدنى للذاكرة للعمل الأساسي.**"
      ],
      "columns": [
        "البند",
        "ما تذكره الوثائق"
      ],
      "rows": [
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
      "note": "اختيار OCR مهم: وفق [دليل النماذج](https://lumina.navierr.dev/docs/guides/models/choosing-models) يقرأ manga_ocr اليابانية فقط، ويغطي baberu اليابانية والصينية والإنجليزية، ويدعم ppocrv6 أكثر من 50 لغة في الأسطر الأفقية."
    },
    "features": {
      "id": "key-features",
      "title": "المزايا",
      "content": [
        "**من README وملاحظات الإصدار؛ ولم نختبر أيًّا منها.**"
      ],
      "items": [
        "**التحديد والتنظيف.** تحديد المناطق ورسم الأقنعة وإعادة الملء وأداة الاستنساخ.",
        "**صفّ الحروف.** تنسيق نص غني وسوق خطوط Font Market لتثبيت الخطوط.",
        "**أرشيفات القصص.** استيراد ZIP وCBZ وRAR وتصدير الصفحات ZIP أو CBZ.",
        "**Generative Fill.** محليًا بـ FLUX.2 Klein أو عبر Cloudflare Workers AI."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "تدفق البيانات والخصوصية",
      "content": [
        "**تقول السياسة إنه لا حسابات ولا مزامنة سحابية ولا قياس عن بُعد.** يذهب النص وسياقه إلى المزوّد الذي تختاره وتبقى المفاتيح في خزنة محلية.",
        "يستعلم التطبيق من واجهة GitHub Releases عن التحديثات. لم تفحص PromptQuorum التطبيق ولا حركة بياناته."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "لمن يناسب",
      "items": [
        "**المترجمون الهواة** الذين يفضّلون التعديل على نتيجة بنقرة واحدة.",
        "**مستخدمو Windows أو Linux** الصبورون على تنزيل النماذج.",
        "**لا يناسب** مستخدمي Mac أو من يريد ترجمة مدمجة."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "البدائل",
      "itemHeadings": true,
      "columns": [
        "التطبيق",
        "المنصات",
        "السعر / الترخيص",
        "الفرق الأساسي"
      ],
      "rows": [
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
      ],
      "note": "لم يُختبر أي منها مقابل Lumina."
    },
    "faq": {
      "id": "faq",
      "title": "الأسئلة الشائعة",
      "faqs": [
        {
          "q": "هل يتضمن Lumina نموذج ترجمة؟",
          "a": "لا. تغطي نماذجه المحلية الكشف وOCR وإعادة الملء والملء الاختياري، وتتم الترجمة عبر المزوّد المضبوط."
        },
        {
          "q": "أي المزوّدين يمكنني اختيارهم؟",
          "a": "وفق الدليل: Gemini وOpenRouter وGrok وخدمة مخصصة متوافقة مع OpenAI."
        },
        {
          "q": "ما لغة الهدف الافتراضية؟",
          "a": "الإنجليزية. للترجمة إلى العربية اختر اللغة في الإعدادات أو أدخل رمزها."
        },
        {
          "q": "هل تُحفظ مفاتيح API في المشاريع؟",
          "a": "تقول الوثائق إنها في خزنة محلية ولا تُخزَّن في ملفات .lmi."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "الخلاصة",
      "content": "يناسب Lumina من يريد مسار ترجمة قصص مصورة مفتوح المصدر وقابلًا للتعديل على Windows أو Linux ويقبل ضبط مزوّد وتنزيل النماذج. للأعمال الخاصة انقل الترجمة أولًا إلى خادم محلي وتوقّع تصحيحًا يدويًا."
    },
    "sources": {
      "id": "sources",
      "title": "المصادر",
      "items": [
        "[موقع Lumina](https://lumina.navierr.dev)، قُرئ في 25 ديسمبر 2026.",
        "[سياسة الخصوصية](https://lumina.navierr.dev/privacy/)، قُرئ في 25 ديسمبر 2026.",
        "[دليل مزوّدي الترجمة](https://lumina.navierr.dev/docs/guides/translation/providers)، قُرئ في 25 ديسمبر 2026.",
        "[المستودع وملاحظات الإصدار](https://github.com/lumina-tl/lumina)، قُرئ في 25 ديسمبر 2026.",
        "[شيفرة إعدادات الترجمة 0.8.0](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)، قُرئ في 25 ديسمبر 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "قراءات ذات صلة",
      "items": [
        "[مراجعة TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review)",
        "[مراجعة GameStringer](/ar/power-local-llm/gamestringer-review)",
        "[مراجعة Linguist](/ar/power-local-llm/linguister-review)",
        "[دليل برامج الذكاء المحلي](/ar/directory)"
      ]
    }
  }
},
ko: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Productivity & Knowledge Tools",
  "title": "만화 번역 앱 Lumina: 번역 기본값은 Gemini",
  "seoTitle": "만화 번역 앱 Lumina: 번역 기본값은 Gemini",
  "intro": "Lumina는 Windows와 Linux에서 만화를 번역하는 MIT 라이선스의 무료 데스크톱 앱입니다. 이 페이지는 무엇이 PC에 남고 무엇이 외부로 가는지, 어떤 빌드를 고를지 정리합니다. 2026년 12월 25일에 읽은 공식 사이트, 저장소, 0.8.0 소스를 바탕으로 했으며 PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.",
  "metaDescription": "Lumina는 만화의 글자 감지와 지우기를 PC에서 처리하지만 번역 제공업체 기본값은 Google Gemini입니다. macOS 빌드는 없고 모델은 따로 내려받습니다.",
  "twitterDescription": "Lumina: 무료 오픈소스 만화 번역 앱. 로컬 처리와 외부 전송을 정리했으며 직접 테스트하지 않았습니다.",
  "audience": "만화 페이지를 번역하려 하며 어떤 단계가 로컬에서 돌고 무엇이 제공업체로 전송되는지 알고 싶은 사용자.",
  "readTime": "5분 읽기",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Lumina 만화 번역",
  "targetKeywords": [
    "lumina 만화 번역",
    "lumina translator",
    "웹툰 번역 앱",
    "오픈소스 만화 번역기",
    "lumina tl",
    "만화 번역 windows linux"
  ],
  "current_models_mentioned": [
    "rtdetr",
    "manga_ocr",
    "FLUX.2 Klein 4B"
  ],
  "current_hardware_mentioned": [
    "NVIDIA",
    "AMD",
    "Intel"
  ],
  "leadAnswerBlock": "**Lumina는 만화 페이지의 감지, 인식, 글자 지우기, 식자를 내 PC에서 처리하는 무료 오픈소스 데스크톱 앱입니다.** **번역은 예외입니다. 제공업체 설정이 필요하며 기본값은 Google Gemini입니다.**",
  "quickAnswerTop": {
    "ko": {
      "question": "Lumina는 클라우드 없이 번역할 수 있습니까?",
      "answer": "예. 제공업체로 Custom을 고르고 Ollama, LM Studio, vLLM 같은 PC의 OpenAI 호환 서버를 지정하면 됩니다.",
      "bullets": [
        "Windows와 Linux용이며 macOS 빌드는 아직 없습니다.",
        "MIT 라이선스로 무료입니다.",
        "GPU는 선택 사항이며 CPU로도 동작합니다."
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "빠른 답변",
      "anchor": "quick-answer"
    },
    {
      "label": "설치 전 확인",
      "anchor": "before-you-install"
    },
    {
      "label": "Lumina의 작업 흐름",
      "anchor": "overview"
    },
    {
      "label": "받기",
      "anchor": "get-it"
    },
    {
      "label": "요구 사양",
      "anchor": "requirements"
    },
    {
      "label": "주요 기능",
      "anchor": "key-features"
    },
    {
      "label": "데이터 흐름과 개인정보",
      "anchor": "privacy"
    },
    {
      "label": "적합한 사용자",
      "anchor": "who-should-use"
    },
    {
      "label": "대안",
      "anchor": "vs-alternatives"
    },
    {
      "label": "자주 묻는 질문",
      "anchor": "faq"
    },
    {
      "label": "결론",
      "anchor": "verdict"
    },
    {
      "label": "출처",
      "anchor": "sources"
    },
    {
      "label": "함께 읽기",
      "anchor": "related-reading"
    }
  ],
  "sections": {
    "tldr": {
      "id": "tldr",
      "title": "핵심 내용",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "Lumina는 글자 감지부터 식자까지 만화 번역 과정을 실행하고 각 단계를 수정할 수 있는 데스크톱 편집기입니다."
        },
        {
          "type": "plain-terms",
          "text": "페이지를 불러오면 글자를 찾아 읽고, 번역기를 고르면 원문을 지우고 새 글자를 배치하며, 틀린 부분은 직접 고칩니다."
        }
      ],
      "items": [
        "현재 버전은 2026년 12월 22일 공개된 0.8.0이며, 12월 24일에도 코드 변경이 있었습니다.",
        "PNG, JPG, WebP, PDF, ZIP, CBZ, PSD와 자체 .lmi 프로젝트로 저장합니다.",
        "개발자는 다음에 버그와 식자 편의성에 집중하겠다고 밝혔습니다.",
        "커밋 대부분은 한 계정이 작성했습니다."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "공식 사이트, 저장소, 0.8.0 소스를 바탕으로 합니다. PromptQuorum은 Lumina를 설치하거나 테스트하지 않았습니다."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "설치 전 확인",
      "content": "**중요한 페이지를 열기 전에 번역을 어디서 할지 정하십시오.**",
      "items": [
        "처음에 드러나지 않는 점: [0.8.0 소스](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts)에서 번역 제공업체 기본값은 Gemini입니다. API 키가 필요하며 그 키로 번역하면 텍스트가 Google로 전송됩니다. Settings의 Translation에서 바꿀 수 있습니다([제공업체 안내](https://lumina.navierr.dev/docs/guides/translation/providers)).",
        "알려진 한계: 모델은 포함되지 않아 앱에서 내려받아야 하고, macOS 출시 일정은 공개되지 않았으며, 문서는 수작업 손질을 전제로 합니다.",
        "라이선스: 모델 파일에는 별도 조건이 있습니다. [모델 안내](https://lumina.navierr.dev/docs/guides/models/choosing-models)에 따르면 rfdetr_seg는 학습 데이터 때문에 학술·비상업 연구로 제한됩니다. 페이지를 번역하고 공유할 권리가 있는지도 확인하십시오.",
        "주의: [개인정보처리방침](https://lumina.navierr.dev/privacy/)에 따르면 클라우드 Generative Fill은 선택한 이미지 영역과 프롬프트를 Cloudflare로 보냅니다. 0.8.0은 Discord Activity 설정도 추가했으며 켜지 않으면 꺼져 있지만 방침에는 언급이 없습니다.",
        "대안: 책과 자막은 [TranslateBooksWithLLMs](/ko/power-local-llm/translate-books-with-llms-review), 게임은 [GameStringer](/ko/power-local-llm/gamestringer-review), 웹 페이지는 [Linguist](/ko/power-local-llm/linguister-review).",
        "이 페이지가 더하는 것: 데이터 흐름, 기본값, 빌드 선택을 한곳에 정리했습니다."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Lumina의 작업 흐름",
      "content": [
        "**각 단계를 따로 또는 한 번에 실행하고, 단계 사이에서 고칠 수 있습니다.**",
        "감지, OCR, 인페인팅은 로컬 ONNX 모델을 씁니다. 번역기는 따로 설정합니다. 감지 영역 수정, 번역문 교정, 마스크 조정, 글자 서식 지정이 가능합니다."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "받기",
      "content": [
        "**그래픽 카드로 고릅니다. Windows의 DirectML은 AMD, Intel, NVIDIA를 지원하고 CUDA는 NVIDIA용입니다.**"
      ],
      "columns": [
        "항목",
        "링크"
      ],
      "rows": [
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
      "note": "버전 0.8.0(2026년 12월 22일). CUDA 패키지는 첫 실행 때 필요한 런타임을 내려받아 확인합니다."
    },
    "requirements": {
      "id": "requirements",
      "title": "요구 사양",
      "itemHeadings": true,
      "content": [
        "**기본 작업의 최소 RAM은 명시되어 있지 않습니다.**"
      ],
      "columns": [
        "항목",
        "문서 내용"
      ],
      "rows": [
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
      "note": "OCR 선택이 중요합니다. [모델 안내](https://lumina.navierr.dev/docs/guides/models/choosing-models)에 따르면 manga_ocr은 일본어 전용, baberu는 일·중·영, ppocrv6은 50개 이상 언어의 가로줄을 지원합니다. 안내에 한국어는 이름으로 명시되어 있지 않습니다."
    },
    "features": {
      "id": "key-features",
      "title": "주요 기능",
      "content": [
        "**README와 릴리스 노트의 내용이며 직접 확인하지 않았습니다.**"
      ],
      "items": [
        "**선택과 지우기.** 영역 선택, 마스크 칠하기, 인페인팅, 복제 도장.",
        "**식자.** 서식 있는 텍스트와 글꼴을 설치하는 Font Market.",
        "**만화 압축 파일.** ZIP, CBZ, RAR를 가져오고 ZIP이나 CBZ로 내보냅니다.",
        "**Generative Fill.** 로컬 FLUX.2 Klein 또는 Cloudflare Workers AI."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "데이터 흐름과 개인정보",
      "content": [
        "**방침에 따르면 계정, 클라우드 동기화, 텔레메트리가 없습니다.** 번역할 텍스트와 문맥은 선택한 제공업체로 가고 키는 로컬 보관함에 남습니다.",
        "업데이트 확인을 위해 GitHub Releases API를 조회합니다. PromptQuorum은 앱이나 통신을 검사하지 않았습니다."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "적합한 사용자",
      "items": [
        "**취미 번역가** 중 원클릭 결과보다 직접 손질을 원하는 사람.",
        "**Windows나 Linux 사용자** 중 모델 다운로드를 감수할 수 있는 사람.",
        "**부적합:** Mac 사용자나 번역 내장을 원하는 사람."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "대안",
      "itemHeadings": true,
      "columns": [
        "앱",
        "플랫폼",
        "가격 / 라이선스",
        "주요 차이"
      ],
      "rows": [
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
      ],
      "note": "어느 것도 Lumina와 비교 테스트하지 않았습니다."
    },
    "faq": {
      "id": "faq",
      "title": "자주 묻는 질문",
      "faqs": [
        {
          "q": "번역 모델이 들어 있습니까?",
          "a": "아닙니다. 로컬 모델은 감지, OCR, 인페인팅, 선택 채우기를 담당하고 번역은 설정한 제공업체가 합니다."
        },
        {
          "q": "어떤 제공업체를 고를 수 있습니까?",
          "a": "안내에는 Gemini, OpenRouter, Grok, OpenAI 호환 Custom 서비스가 있습니다."
        },
        {
          "q": "기본 대상 언어는 무엇입니까?",
          "a": "영어입니다. 한국어로 바꾸려면 설정에서 언어를 고르거나 코드를 입력하십시오."
        },
        {
          "q": "API 키가 프로젝트 파일에 저장됩니까?",
          "a": "문서에 따르면 로컬 보관함에 저장되며 .lmi에는 들어가지 않습니다."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "결론",
      "content": "Lumina는 Windows나 Linux에서 수정 가능한 오픈소스 만화 번역 흐름을 원하고 제공업체 설정과 모델 다운로드를 감수할 사람에게 맞습니다. 비공개 작업은 먼저 로컬 서버로 바꾸고 직접 교정할 것을 예상하십시오."
    },
    "sources": {
      "id": "sources",
      "title": "출처",
      "items": [
        "[Lumina 사이트](https://lumina.navierr.dev), 2026년 12월 25일 확인.",
        "[개인정보처리방침](https://lumina.navierr.dev/privacy/), 2026년 12월 25일 확인.",
        "[번역 제공업체 안내](https://lumina.navierr.dev/docs/guides/translation/providers), 2026년 12월 25일 확인.",
        "[저장소와 릴리스 노트](https://github.com/lumina-tl/lumina), 2026년 12월 25일 확인.",
        "[0.8.0 번역 설정 소스](https://github.com/lumina-tl/lumina/blob/v0.8.0/src/renderer/lib/pipeline/translate.ts), 2026년 12월 25일 확인."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "함께 읽기",
      "items": [
        "[TranslateBooksWithLLMs 리뷰](/ko/power-local-llm/translate-books-with-llms-review)",
        "[GameStringer 리뷰](/ko/power-local-llm/gamestringer-review)",
        "[Linguist 리뷰](/ko/power-local-llm/linguister-review)",
        "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
      ]
    }
  }
},
}
