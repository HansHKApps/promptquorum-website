// SD.Next Review: open-source web interface for local image and video generation
// Slug: sdnext-review
// Sources (read 2027-01-02, no hands-on testing): project website and docs, GitHub repository, LICENSE.txt, CHANGELOG, launcher releases.
// Licence: LICENSE.txt is Apache-2.0; the README License section still says MIT (read 2027-01-02).
// Fact file: docs/name-search-facts/sdnext.md
import { authorPerson } from '@/lib/author'
import { starsFor } from '@/lib/power-local-llm/app-facts'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://vladmandic.github.io/sdnext/",
    "nugget": {
      "angle": "a Vulkan backend widens the range of GPUs it can run on",
      "fact": "The 30 December 2026 update adds a Vulkan compute backend next to CUDA, ROCm, Intel XPU, OpenVINO, ZLUDA, Apple MPS and CPU.",
      "sourceUrl": "https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Image & Video Generation",
    "heroImage": "/images/sdnext-review-hero-en.webp",
    "title": "SD.Next Review: Image and Video Generation on Many GPUs",
    "seoTitle": "SD.Next Review: Image and Video AI for Many GPUs",
    "intro": "SD.Next is an open-source web interface for generating and editing images and video with diffusion models, on your own computer. The latest update is dated December 30, 2026. This review rests on the [project site](https://vladmandic.github.io/sdnext/) and the [repository](https://github.com/vladmandic/sdnext); PromptQuorum has not installed or run the software.",
    "metaDescription": "SD.Next is a free web interface for local image and video generation, with CUDA, ROCm, Intel, Apple and, since December 2026, Vulkan backends.",
    "twitterDescription": "SD.Next is a free web interface for local image and video generation, with CUDA, ROCm, Intel, Apple and, since December 2026, Vulkan backends.",
    "audience": "People who want to generate images or video on their own hardware, including AMD and Intel graphics cards.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SD.Next Review",
    "targetKeywords": [
      "sd.next",
      "sdnext review",
      "sd next install",
      "sd.next vulkan",
      "open source image generation web ui"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SD.Next runs image and video diffusion models on NVIDIA, AMD, Intel and Apple hardware, and added a Vulkan backend on December 30, 2026.** The licence file in the repository is Apache-2.0.",
    "quickAnswerTop": {
      "en": {
        "question": "Which local image generator works with more than NVIDIA cards?",
        "answer": "SD.Next lists CUDA, ROCm, Intel XPU, OpenVINO, ZLUDA, Apple MPS, Vulkan and CPU-only operation.",
        "bullets": [
          "A Windows launcher installs Git, Python and the app for you.",
          "Linux and macOS users clone the repository and run a script.",
          "It covers inpainting, ControlNet, LoRA and video generation."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install SD.Next",
        "anchor": "before-you-install"
      },
      {
        "label": "What SD.Next Does",
        "anchor": "what-is-sdnext"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
      },
      {
        "label": "Privacy and Network Use",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Competitors and Alternatives",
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
            "text": "SD.Next is a free, open-source web interface for creating and editing images and video with local diffusion models."
          },
          {
            "type": "plain-terms",
            "text": "You open a page in your browser, and your own graphics card makes the pictures."
          }
        ],
        "items": [
          "Maintained on GitHub by the user vladmandic.",
          "Latest tagged update: December 30, 2026.",
          "Free; LICENSE.txt is Apache-2.0.",
          starsFor('en')('sdnext') + " GitHub stars."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s pages, read on January 2, 2027. PromptQuorum has not installed, run or tested SD.Next."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install SD.Next",
        "content": "**Check the disk space, the memory needs and the upgrade note before you start.**",
        "items": [
          "The documentation names no minimum VRAM; what fits depends on the model you load.",
          "The launcher needs 6 GB or more of free disk, before any models.",
          "The changelog of December 18, 2026 advises a clean install because of changed GitHub references."
        ],
        "note": "Read on January 2, 2027; PromptQuorum has not installed or tested SD.Next."
      },
      "overview": {
        "id": "what-is-sdnext",
        "title": "What SD.Next Does",
        "content": [
          "**Generation and editing cover text-to-image, image-to-image, inpainting, outpainting and video.**",
          "Guidance tools include LoRA, ControlNet and IP-Adapters, and memory offloading and quantization help smaller cards, according to the project."
        ],
        "items": [
          "**Post-processing:** captioning, tagging, upscaling, interpolation and colorization.",
          "**Chat interface:** added in December 2026 for conversational workflows.",
          "**Automation:** a REST API with Python and JavaScript command-line examples.",
          "**Docker:** recipes for CUDA, ROCm, Intel IPEX and OpenVINO."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Windows has an All-in-One launcher; other systems install from the repository.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows launcher",
            "How to get it": "EXE or ZIP, launcher v0.3.1, Windows 10 or 11"
          },
          {
            "Option": "Windows manual",
            "How to get it": "Git and Python, then webui.bat"
          },
          {
            "Option": "Linux and macOS",
            "How to get it": "Clone the repository, then run ./webui.sh"
          },
          {
            "Option": "Source",
            "How to get it": "[Repository](https://github.com/vladmandic/sdnext)"
          },
          {
            "Option": "Website",
            "How to get it": "[vladmandic.github.io/sdnext](https://vladmandic.github.io/sdnext/)"
          }
        ],
        "note": "The interface then opens at localhost:7860."
      },
      "price": {
        "id": "price",
        "title": "Price and Licence",
        "content": [
          "**The software is free to use.**"
        ],
        "items": [
          "The repository licence file is Apache-2.0.",
          "Models and other third-party assets have their own licences.",
          "The project page names no paid tier."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**Generation runs on your machine, and we found no privacy statement on the project pages.**"
        ],
        "items": [
          "The installer and updater fetch dependencies from the internet.",
          "Models are downloaded from online sources, including Hugging Face.",
          "Check the licence of each model before you publish its output."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Owners of AMD, Intel or Apple hardware who want one interface for many back ends.**",
          "**Users who want image and video work with an API.**",
          "**Not for people who want a single signed installer on macOS or Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "content": [
          "**Other image generation interfaces in the directory.**"
        ],
        "columns": [
          "App",
          "Platforms",
          "Main job"
        ],
        "rows": [
          {
            "App": "[ComfyUI](/power-local-llm/comfyui-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Node-based workflows"
          },
          {
            "App": "[Forge](/power-local-llm/stable-diffusion-forge-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "A form-style Stable Diffusion interface"
          },
          {
            "App": "[InvokeAI](/power-local-llm/invokeai-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "A canvas-centred creative studio"
          },
          {
            "App": "SD.Next",
            "Platforms": "Windows, Linux, macOS",
            "Main job": "Many back ends, images and video"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SD.Next free?",
            "a": "Yes. It is free, and the licence file in the repository is Apache-2.0."
          },
          {
            "q": "Can it run without an NVIDIA card?",
            "a": "The project lists AMD, Intel, Apple Silicon, Vulkan and CPU-only options; speed depends on your hardware."
          },
          {
            "q": "Does SD.Next ship with models?",
            "a": "It can download models from a reference list and also detects models you add."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SD.Next is a strong candidate if your hardware is not NVIDIA or you want images and video in one place. Expect a developer-style setup outside Windows, and read the model licences. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[SD.Next project site](https://vladmandic.github.io/sdnext/), read January 2, 2027.",
          "[GitHub repository](https://github.com/vladmandic/sdnext), read January 2, 2027.",
          "[LICENSE.txt](https://github.com/vladmandic/sdnext/blob/master/LICENSE.txt), read January 2, 2027.",
          "[Changelog](https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md), read January 2, 2027.",
          "[Installation guide](https://vladmandic.github.io/sdnext-docs/Installation/), read January 2, 2027.",
          "[Launcher guide](https://vladmandic.github.io/sdnext-docs/Launcher/), read January 2, 2027.",
          "[Launcher releases](https://github.com/vladmandic/sdnext-launcher/releases), read January 2, 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ComfyUI Review](/power-local-llm/comfyui-review)",
          "[Forge Review](/power-local-llm/stable-diffusion-forge-review)",
          "[Best local image generation apps](/power-local-llm/best-local-image-generation-apps)",
          "[Local AI app directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "SD.Next Review: Image and Video Generation on Many GPUs",
      "description": "SD.Next is a free web interface for local image and video generation, with CUDA, ROCm, Intel, Apple and, since December 2026, Vulkan backends.",
      "url": "https://www.promptquorum.com/power-local-llm/sdnext-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "SD.Next"
        },
        {
          "@type": "Thing",
          "name": "Image generation"
        },
        {
          "@type": "Thing",
          "name": "Video generation"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sdnext-review"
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
          "name": "SD.Next Review",
          "item": "https://www.promptquorum.com/power-local-llm/sdnext-review"
        }
      ]
    }
  },
  de: {
    "originalSource": "https://vladmandic.github.io/sdnext/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Image & Video Generation",
    "heroImage": "/images/sdnext-review-hero-de.webp",
    "title": "SD.Next: Bild- und Videogenerierung auf vielen Grafikkarten",
    "seoTitle": "SD.Next: Bild- und Video-KI für viele Grafikkarten",
    "intro": "SD.Next ist eine quelloffene Weboberfläche, mit der Sie auf dem eigenen Rechner mit Diffusionsmodellen Bilder und Videos erzeugen und bearbeiten. Das jüngste Update trägt das Datum 30. Dezember 2026. Grundlage sind die [Projektseite](https://vladmandic.github.io/sdnext/) und das [Repository](https://github.com/vladmandic/sdnext); PromptQuorum hat die Software weder installiert noch ausgeführt.",
    "metaDescription": "SD.Next ist eine kostenlose Weboberfläche für lokale Bild- und Videogenerierung: CUDA, ROCm, Intel, Apple und seit Dezember 2026 auch Vulkan.",
    "twitterDescription": "SD.Next ist eine kostenlose Weboberfläche für lokale Bild- und Videogenerierung: CUDA, ROCm, Intel, Apple und seit Dezember 2026 auch Vulkan.",
    "audience": "Alle, die Bilder oder Videos auf eigener Hardware erzeugen wollen, auch mit Grafikkarten von AMD oder Intel.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SD.Next im Test-Überblick",
    "targetKeywords": [
      "sd.next",
      "sdnext review",
      "sd next install",
      "sd.next vulkan",
      "open source image generation web ui"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SD.Next führt Diffusionsmodelle für Bilder und Videos auf Hardware von NVIDIA, AMD, Intel und Apple aus und bietet seit dem 30. Dezember 2026 auch ein Vulkan-Backend.** Die Lizenzdatei im Repository ist Apache-2.0.",
    "quickAnswerTop": {
      "de": {
        "question": "Welcher lokale Bildgenerator läuft nicht nur mit NVIDIA-Karten?",
        "answer": "SD.Next nennt CUDA, ROCm, Intel XPU, OpenVINO, ZLUDA, Apple MPS, Vulkan und reinen CPU-Betrieb.",
        "bullets": [
          "Ein Windows-Launcher richtet Git, Python und die App ein.",
          "Unter Linux und macOS klonen Sie das Repository und starten ein Skript.",
          "Dazu gehören Inpainting, ControlNet, LoRA und Videoerzeugung."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von SD.Next",
        "anchor": "before-you-install"
      },
      {
        "label": "Was SD.Next macht",
        "anchor": "what-is-sdnext"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Datenschutz und Netzwerkzugriffe",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen im Vergleich",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "label": "Weiterlesen",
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
            "text": "SD.Next ist eine kostenlose, quelloffene Weboberfläche zum Erzeugen und Bearbeiten von Bildern und Videos mit lokalen Diffusionsmodellen."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen eine Seite im Browser, und Ihre Grafikkarte erzeugt die Bilder."
          }
        ],
        "items": [
          "Auf GitHub vom Nutzer vladmandic gepflegt.",
          "Letztes getaggtes Update: 30. Dezember 2026.",
          "Kostenlos; LICENSE.txt ist Apache-2.0.",
          starsFor('de')('sdnext') + " GitHub-Sterne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 2. Januar 2027. PromptQuorum hat SD.Next weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von SD.Next",
        "content": "**Prüfen Sie vorab Speicherplatz, Speicherbedarf und den Upgrade-Hinweis.**",
        "items": [
          "Die Dokumentation nennt keinen Mindest-VRAM; was passt, hängt vom geladenen Modell ab.",
          "Der Launcher braucht mindestens 6 GB freien Speicher, noch ohne Modelle.",
          "Der Changelog vom 18. Dezember 2026 rät wegen geänderter GitHub-Referenzen zu einer Neuinstallation."
        ],
        "note": "Gelesen am 2. Januar 2027; PromptQuorum hat SD.Next nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-sdnext",
        "title": "Was SD.Next macht",
        "content": [
          "**Erzeugen und Bearbeiten umfassen Text-zu-Bild, Bild-zu-Bild, Inpainting, Outpainting und Video.**",
          "Zur Steuerung dienen laut Projekt LoRA, ControlNet und IP-Adapter; Auslagerung und Quantisierung helfen kleineren Karten."
        ],
        "items": [
          "**Nachbearbeitung:** Bildbeschreibung, Tagging, Hochskalieren, Interpolation und Kolorierung.",
          "**Chat-Oberfläche:** seit Dezember 2026 für dialogbasierte Abläufe.",
          "**Automatisierung:** eine REST-API mit Kommandozeilen-Beispielen in Python und JavaScript.",
          "**Docker:** Rezepte für CUDA, ROCm, Intel IPEX und OpenVINO."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Für Windows gibt es einen All-in-One-Launcher, sonst installieren Sie aus dem Repository.**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Variante": "Windows-Launcher",
            "So bekommen Sie sie": "EXE oder ZIP, Launcher v0.3.1, Windows 10 oder 11"
          },
          {
            "Variante": "Windows manuell",
            "So bekommen Sie sie": "Git und Python, dann webui.bat"
          },
          {
            "Variante": "Linux und macOS",
            "So bekommen Sie sie": "Repository klonen, dann ./webui.sh"
          },
          {
            "Variante": "Quellcode",
            "So bekommen Sie sie": "[Repository](https://github.com/vladmandic/sdnext)"
          },
          {
            "Variante": "Website",
            "So bekommen Sie sie": "[vladmandic.github.io/sdnext](https://vladmandic.github.io/sdnext/)"
          }
        ],
        "note": "Die Oberfläche öffnet sich danach unter localhost:7860."
      },
      "price": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": [
          "**Die Software ist kostenlos.**"
        ],
        "items": [
          "Die Lizenzdatei des Repositorys ist Apache-2.0.",
          "Modelle und andere Fremdinhalte haben eigene Lizenzen.",
          "Die Projektseite nennt keine Bezahlstufe."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Die Generierung läuft auf Ihrem Rechner; eine Datenschutzerklärung haben wir auf den Projektseiten nicht gefunden.**"
        ],
        "items": [
          "Installer und Updater laden Abhängigkeiten aus dem Internet.",
          "Modelle kommen aus Online-Quellen, darunter Hugging Face.",
          "Prüfen Sie die Lizenz jedes Modells, bevor Sie Ergebnisse veröffentlichen."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Besitzer von AMD-, Intel- oder Apple-Hardware, die eine Oberfläche für viele Backends wollen.**",
          "**Wer Bilder und Videos mit API-Anbindung erstellen will.**",
          "**Nicht für alle, die unter macOS oder Linux einen signierten Installer erwarten.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "content": [
          "**Weitere Oberflächen zur Bildgenerierung im Verzeichnis.**"
        ],
        "columns": [
          "App",
          "Plattformen",
          "Hauptaufgabe"
        ],
        "rows": [
          {
            "App": "[ComfyUI](/de/power-local-llm/comfyui-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Knotenbasierte Workflows"
          },
          {
            "App": "[Forge](/de/power-local-llm/stable-diffusion-forge-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Formularbasierte Stable-Diffusion-Oberfläche"
          },
          {
            "App": "[InvokeAI](/de/power-local-llm/invokeai-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Kreativstudio rund um eine Leinwand"
          },
          {
            "App": "SD.Next",
            "Plattformen": "Windows, Linux, macOS",
            "Hauptaufgabe": "Viele Backends, Bilder und Videos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist SD.Next kostenlos?",
            "a": "Ja. Die Lizenzdatei im Repository ist Apache-2.0."
          },
          {
            "q": "Läuft SD.Next ohne NVIDIA-Karte?",
            "a": "Das Projekt nennt AMD, Intel, Apple Silicon, Vulkan und reinen CPU-Betrieb; die Geschwindigkeit hängt von der Hardware ab."
          },
          {
            "q": "Sind Modelle enthalten?",
            "a": "SD.Next kann Modelle aus einer Referenzliste laden und erkennt selbst hinzugefügte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "SD.Next ist eine gute Wahl, wenn Ihre Hardware nicht von NVIDIA stammt oder Sie Bild und Video an einem Ort wollen. Außerhalb von Windows ist die Einrichtung eher etwas für Technikaffine; lesen Sie die Modelllizenzen. PromptQuorum hat die Software nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Projektseite von SD.Next](https://vladmandic.github.io/sdnext/), gelesen am 2. Januar 2027.",
          "[GitHub-Repository](https://github.com/vladmandic/sdnext), gelesen am 2. Januar 2027.",
          "[LICENSE.txt](https://github.com/vladmandic/sdnext/blob/master/LICENSE.txt), gelesen am 2. Januar 2027.",
          "[Changelog](https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md), gelesen am 2. Januar 2027.",
          "[Installationsanleitung](https://vladmandic.github.io/sdnext-docs/Installation/), gelesen am 2. Januar 2027.",
          "[Launcher-Anleitung](https://vladmandic.github.io/sdnext-docs/Launcher/), gelesen am 2. Januar 2027.",
          "[Launcher-Releases](https://github.com/vladmandic/sdnext-launcher/releases), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[ComfyUI im Test-Überblick](/de/power-local-llm/comfyui-review)",
          "[Forge im Test-Überblick](/de/power-local-llm/stable-diffusion-forge-review)",
          "[Die besten lokalen Apps zur Bildgenerierung](/de/power-local-llm/best-local-image-generation-apps)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "originalSource": "https://vladmandic.github.io/sdnext/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Image & Video Generation",
    "heroImage": "/images/sdnext-review-hero-fr.webp",
    "title": "SD.Next : images et vidéos sur de nombreuses cartes",
    "seoTitle": "SD.Next : IA image et vidéo pour de nombreux GPU",
    "intro": "SD.Next est une interface web open source pour générer et retoucher des images et des vidéos avec des modèles de diffusion, sur votre propre ordinateur. La dernière mise à jour date du 30 décembre 2026. Cette présentation s’appuie sur le [site du projet](https://vladmandic.github.io/sdnext/) et le [dépôt](https://github.com/vladmandic/sdnext) ; PromptQuorum n’a ni installé ni lancé le logiciel.",
    "metaDescription": "SD.Next est une interface web gratuite pour générer images et vidéos en local avec CUDA, ROCm, Intel, Apple et, depuis décembre 2026, Vulkan.",
    "twitterDescription": "SD.Next est une interface web gratuite pour générer images et vidéos en local avec CUDA, ROCm, Intel, Apple et, depuis décembre 2026, Vulkan.",
    "audience": "Les personnes qui veulent produire images ou vidéos sur leur matériel, y compris avec des cartes AMD ou Intel.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de SD.Next",
    "targetKeywords": [
      "sd.next",
      "sdnext review",
      "sd next install",
      "sd.next vulkan",
      "open source image generation web ui"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SD.Next exécute des modèles de diffusion d’images et de vidéos sur du matériel NVIDIA, AMD, Intel et Apple, et propose un backend Vulkan depuis le 30 décembre 2026.** Le fichier de licence du dépôt est Apache-2.0.",
    "quickAnswerTop": {
      "fr": {
        "question": "Quel générateur d’images local ne se limite pas aux cartes NVIDIA ?",
        "answer": "SD.Next cite CUDA, ROCm, Intel XPU, OpenVINO, ZLUDA, Apple MPS, Vulkan et le mode CPU seul.",
        "bullets": [
          "Un lanceur Windows installe Git, Python et l’application.",
          "Sous Linux et macOS, on clone le dépôt et on lance un script.",
          "Inpainting, ControlNet, LoRA et génération vidéo sont inclus."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer SD.Next",
        "anchor": "before-you-install"
      },
      {
        "label": "Ce que fait SD.Next",
        "anchor": "what-is-sdnext"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
      },
      {
        "label": "Confidentialité et réseau",
        "anchor": "privacy"
      },
      {
        "label": "À qui cela convient",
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
            "text": "SD.Next est une interface web gratuite et open source pour créer et retoucher des images et des vidéos avec des modèles de diffusion locaux."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez une page dans le navigateur et votre carte graphique produit les images."
          }
        ],
        "items": [
          "Maintenu sur GitHub par l’utilisateur vladmandic.",
          "Dernière mise à jour étiquetée : 30 décembre 2026.",
          "Gratuit ; LICENSE.txt est en Apache-2.0.",
          starsFor('fr')('sdnext') + " étoiles GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur les pages de l’éditeur, consultées le 2 janvier 2027. PromptQuorum n’a ni installé, ni lancé, ni testé SD.Next."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer SD.Next",
        "content": "**Avant de commencer, vérifiez l’espace disque, la mémoire nécessaire et la consigne de mise à niveau.**",
        "items": [
          "La documentation n’indique aucune VRAM minimale : tout dépend du modèle chargé.",
          "Le lanceur demande au moins 6 Go libres, hors modèles.",
          "Le journal des changements du 18 décembre 2026 conseille une installation neuve à cause de références GitHub modifiées."
        ],
        "note": "Consulté le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé SD.Next."
      },
      "overview": {
        "id": "what-is-sdnext",
        "title": "Ce que fait SD.Next",
        "content": [
          "**La génération et la retouche couvrent texte vers image, image vers image, inpainting, outpainting et vidéo.**",
          "Selon le projet, LoRA, ControlNet et IP-Adapters guident le résultat, et le déchargement mémoire et la quantification aident les petites cartes."
        ],
        "items": [
          "**Post-traitement :** légendes, étiquetage, agrandissement, interpolation et colorisation.",
          "**Interface de discussion :** ajoutée en décembre 2026 pour un travail conversationnel.",
          "**Automatisation :** une API REST avec des exemples en ligne de commande Python et JavaScript.",
          "**Docker :** recettes pour CUDA, ROCm, Intel IPEX et OpenVINO."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Windows dispose d’un lanceur tout-en-un ; ailleurs, on installe depuis le dépôt.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Lanceur Windows",
            "Comment l’obtenir": "EXE ou ZIP, lanceur v0.3.1, Windows 10 ou 11"
          },
          {
            "Option": "Windows manuel",
            "Comment l’obtenir": "Git et Python, puis webui.bat"
          },
          {
            "Option": "Linux et macOS",
            "Comment l’obtenir": "Cloner le dépôt, puis ./webui.sh"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[Dépôt](https://github.com/vladmandic/sdnext)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[vladmandic.github.io/sdnext](https://vladmandic.github.io/sdnext/)"
          }
        ],
        "note": "L’interface s’ouvre ensuite sur localhost:7860."
      },
      "price": {
        "id": "price",
        "title": "Prix et licence",
        "content": [
          "**Le logiciel est gratuit.**"
        ],
        "items": [
          "Le fichier de licence du dépôt est Apache-2.0.",
          "Les modèles et contenus tiers ont leurs propres licences.",
          "La page du projet ne cite aucune offre payante."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": [
          "**La génération s’exécute sur votre machine ; nous n’avons trouvé aucune politique de confidentialité sur les pages du projet.**"
        ],
        "items": [
          "L’installateur et la mise à jour téléchargent des dépendances sur Internet.",
          "Les modèles viennent de sources en ligne, dont Hugging Face.",
          "Vérifiez la licence de chaque modèle avant de publier ses résultats."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Les possesseurs de matériel AMD, Intel ou Apple qui veulent une interface pour plusieurs backends.**",
          "**Les utilisateurs qui veulent images et vidéos avec une API.**",
          "**Pas pour qui attend un installateur signé sous macOS ou Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "content": [
          "**D’autres interfaces de génération d’images de l’annuaire.**"
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Rôle principal"
        ],
        "rows": [
          {
            "Application": "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Flux de travail par nœuds"
          },
          {
            "Application": "[Forge](/fr/power-local-llm/stable-diffusion-forge-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Interface Stable Diffusion à formulaires"
          },
          {
            "Application": "[InvokeAI](/fr/power-local-llm/invokeai-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Studio créatif autour d’un canevas"
          },
          {
            "Application": "SD.Next",
            "Plateformes": "Windows, Linux, macOS",
            "Rôle principal": "Plusieurs backends, images et vidéos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SD.Next est-il gratuit ?",
            "a": "Oui. Le fichier de licence du dépôt est Apache-2.0."
          },
          {
            "q": "Fonctionne-t-il sans carte NVIDIA ?",
            "a": "Le projet cite AMD, Intel, Apple Silicon, Vulkan et le CPU seul ; la vitesse dépend du matériel."
          },
          {
            "q": "Des modèles sont-ils fournis ?",
            "a": "SD.Next peut télécharger des modèles depuis une liste de référence et détecte ceux que vous ajoutez."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SD.Next mérite l’essai si votre matériel n’est pas NVIDIA ou si vous voulez images et vidéos au même endroit. Hors Windows, l’installation reste technique ; lisez les licences des modèles. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site du projet SD.Next](https://vladmandic.github.io/sdnext/), consulté le 2 janvier 2027.",
          "[Dépôt GitHub](https://github.com/vladmandic/sdnext), consulté le 2 janvier 2027.",
          "[LICENSE.txt](https://github.com/vladmandic/sdnext/blob/master/LICENSE.txt), consulté le 2 janvier 2027.",
          "[Journal des changements](https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md), consulté le 2 janvier 2027.",
          "[Guide d’installation](https://vladmandic.github.io/sdnext-docs/Installation/), consulté le 2 janvier 2027.",
          "[Guide du lanceur](https://vladmandic.github.io/sdnext-docs/Launcher/), consulté le 2 janvier 2027.",
          "[Versions du lanceur](https://github.com/vladmandic/sdnext-launcher/releases), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de ComfyUI](/fr/power-local-llm/comfyui-review)",
          "[Présentation de Forge](/fr/power-local-llm/stable-diffusion-forge-review)",
          "[Les meilleures applications locales de génération d’images](/fr/power-local-llm/best-local-image-generation-apps)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "originalSource": "https://vladmandic.github.io/sdnext/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Image & Video Generation",
    "heroImage": "/images/sdnext-review-hero-es.webp",
    "title": "SD.Next: imagen y vídeo en muchas tarjetas gráficas",
    "seoTitle": "SD.Next: IA de imagen y vídeo para muchas GPU en local",
    "intro": "SD.Next es una interfaz web de código abierto para generar y editar imágenes y vídeo con modelos de difusión en tu propio ordenador. La última actualización es del 30 de diciembre de 2026. Esta reseña se basa en el [sitio del proyecto](https://vladmandic.github.io/sdnext/) y en el [repositorio](https://github.com/vladmandic/sdnext); PromptQuorum no ha instalado ni ejecutado el software.",
    "metaDescription": "SD.Next es una interfaz web gratuita para generar imágenes y vídeo en local con CUDA, ROCm, Intel, Apple y, desde diciembre de 2026, Vulkan.",
    "twitterDescription": "SD.Next es una interfaz web gratuita para generar imágenes y vídeo en local con CUDA, ROCm, Intel, Apple y, desde diciembre de 2026, Vulkan.",
    "audience": "Quien quiera crear imágenes o vídeo con su propio equipo, también con tarjetas AMD o Intel.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de SD.Next",
    "targetKeywords": [
      "sd.next",
      "sdnext review",
      "sd next install",
      "sd.next vulkan",
      "open source image generation web ui"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SD.Next ejecuta modelos de difusión de imagen y vídeo en hardware NVIDIA, AMD, Intel y Apple, y desde el 30 de diciembre de 2026 incluye un backend Vulkan.** El archivo de licencia del repositorio es Apache-2.0.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué generador local de imágenes funciona más allá de las tarjetas NVIDIA?",
        "answer": "SD.Next enumera CUDA, ROCm, Intel XPU, OpenVINO, ZLUDA, Apple MPS, Vulkan y uso solo con CPU.",
        "bullets": [
          "Un lanzador para Windows instala Git, Python y la app.",
          "En Linux y macOS clonas el repositorio y ejecutas un script.",
          "Incluye inpainting, ControlNet, LoRA y generación de vídeo."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar SD.Next",
        "anchor": "before-you-install"
      },
      {
        "label": "Qué hace SD.Next",
        "anchor": "what-is-sdnext"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
      },
      {
        "label": "Privacidad y uso de la red",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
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
            "text": "SD.Next es una interfaz web gratuita y de código abierto para crear y editar imágenes y vídeo con modelos de difusión locales."
          },
          {
            "type": "plain-terms",
            "text": "Abres una página en el navegador y tu tarjeta gráfica genera las imágenes."
          }
        ],
        "items": [
          "Lo mantiene en GitHub el usuario vladmandic.",
          "Última actualización etiquetada: 30 de diciembre de 2026.",
          "Gratis; LICENSE.txt es Apache-2.0.",
          starsFor('es')('sdnext') + " estrellas en GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas del desarrollador, consultadas el 2 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado SD.Next."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar SD.Next",
        "content": "**Antes de empezar, revisa el espacio en disco, la memoria necesaria y el aviso de actualización.**",
        "items": [
          "La documentación no fija una VRAM mínima; depende del modelo que cargues.",
          "El lanzador pide 6 GB libres o más, sin contar los modelos.",
          "El registro de cambios del 18 de diciembre de 2026 aconseja una instalación limpia por cambios en las referencias de GitHub."
        ],
        "note": "Consultado el 2 de enero de 2027; PromptQuorum no ha instalado ni probado SD.Next."
      },
      "overview": {
        "id": "what-is-sdnext",
        "title": "Qué hace SD.Next",
        "content": [
          "**La generación y edición abarcan texto a imagen, imagen a imagen, inpainting, outpainting y vídeo.**",
          "Según el proyecto, LoRA, ControlNet e IP-Adapters guían el resultado, y la descarga de memoria y la cuantización ayudan a tarjetas pequeñas."
        ],
        "items": [
          "**Posprocesado:** descripciones, etiquetado, ampliación, interpolación y coloreado.",
          "**Interfaz de chat:** añadida en diciembre de 2026 para flujos conversacionales.",
          "**Automatización:** una API REST con ejemplos de línea de comandos en Python y JavaScript.",
          "**Docker:** recetas para CUDA, ROCm, Intel IPEX y OpenVINO."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**En Windows hay un lanzador todo en uno; en otros sistemas se instala desde el repositorio.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "Lanzador Windows",
            "Cómo obtenerla": "EXE o ZIP, lanzador v0.3.1, Windows 10 u 11"
          },
          {
            "Opción": "Windows manual",
            "Cómo obtenerla": "Git y Python, después webui.bat"
          },
          {
            "Opción": "Linux y macOS",
            "Cómo obtenerla": "Clonar el repositorio y ejecutar ./webui.sh"
          },
          {
            "Opción": "Código",
            "Cómo obtenerla": "[Repositorio](https://github.com/vladmandic/sdnext)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[vladmandic.github.io/sdnext](https://vladmandic.github.io/sdnext/)"
          }
        ],
        "note": "La interfaz se abre en localhost:7860."
      },
      "price": {
        "id": "price",
        "title": "Precio y licencia",
        "content": [
          "**El software es gratuito.**"
        ],
        "items": [
          "El archivo de licencia del repositorio es Apache-2.0.",
          "Los modelos y recursos de terceros tienen sus propias licencias.",
          "La página del proyecto no cita ningún plan de pago."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**La generación se ejecuta en tu equipo; no encontramos ninguna política de privacidad en las páginas del proyecto.**"
        ],
        "items": [
          "El instalador y el actualizador descargan dependencias de internet.",
          "Los modelos vienen de fuentes en línea, entre ellas Hugging Face.",
          "Revisa la licencia de cada modelo antes de publicar lo que genere."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien tenga hardware AMD, Intel o Apple y quiera una interfaz para varios backends.**",
          "**Quien quiera imagen y vídeo con una API.**",
          "**No para quien espere un instalador firmado en macOS o Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Otras interfaces de generación de imágenes del directorio.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Función principal"
        ],
        "rows": [
          {
            "App": "[ComfyUI](/es/power-local-llm/comfyui-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Flujos de trabajo con nodos"
          },
          {
            "App": "[Forge](/es/power-local-llm/stable-diffusion-forge-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Interfaz de Stable Diffusion con formularios"
          },
          {
            "App": "[InvokeAI](/es/power-local-llm/invokeai-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Estudio creativo centrado en un lienzo"
          },
          {
            "App": "SD.Next",
            "Plataformas": "Windows, Linux, macOS",
            "Función principal": "Muchos backends, imagen y vídeo"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SD.Next es gratis?",
            "a": "Sí. El archivo de licencia del repositorio es Apache-2.0."
          },
          {
            "q": "¿Funciona sin tarjeta NVIDIA?",
            "a": "El proyecto enumera AMD, Intel, Apple Silicon, Vulkan y solo CPU; la velocidad depende del hardware."
          },
          {
            "q": "¿Incluye modelos?",
            "a": "Puede descargar modelos de una lista de referencia y detecta los que añadas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "SD.Next es una buena opción si tu hardware no es NVIDIA o quieres imagen y vídeo en un solo lugar. Fuera de Windows la instalación es técnica, y conviene leer las licencias de los modelos. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio del proyecto SD.Next](https://vladmandic.github.io/sdnext/), consultado el 2 de enero de 2027.",
          "[Repositorio en GitHub](https://github.com/vladmandic/sdnext), consultado el 2 de enero de 2027.",
          "[LICENSE.txt](https://github.com/vladmandic/sdnext/blob/master/LICENSE.txt), consultado el 2 de enero de 2027.",
          "[Registro de cambios](https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md), consultado el 2 de enero de 2027.",
          "[Guía de instalación](https://vladmandic.github.io/sdnext-docs/Installation/), consultado el 2 de enero de 2027.",
          "[Guía del lanzador](https://vladmandic.github.io/sdnext-docs/Launcher/), consultado el 2 de enero de 2027.",
          "[Versiones del lanzador](https://github.com/vladmandic/sdnext-launcher/releases), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de ComfyUI](/es/power-local-llm/comfyui-review)",
          "[Reseña de Forge](/es/power-local-llm/stable-diffusion-forge-review)",
          "[Las mejores apps locales para generar imágenes](/es/power-local-llm/best-local-image-generation-apps)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "originalSource": "https://vladmandic.github.io/sdnext/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Image & Video Generation",
    "heroImage": "/images/sdnext-review-hero-pt.webp",
    "title": "SD.Next: imagem e vídeo em muitas placas de vídeo",
    "seoTitle": "SD.Next: IA local de imagem e vídeo para várias GPUs",
    "intro": "O SD.Next é uma interface web de código aberto para gerar e editar imagens e vídeo com modelos de difusão no seu próprio computador. A atualização mais recente é de 30 de dezembro de 2026. Esta análise se baseia no [site do projeto](https://vladmandic.github.io/sdnext/) e no [repositório](https://github.com/vladmandic/sdnext); o PromptQuorum não instalou nem executou o software.",
    "metaDescription": "O SD.Next é uma interface web gratuita feita para gerar imagens e vídeo no seu PC com CUDA, ROCm, Intel, Apple e, desde dezembro de 2026, Vulkan.",
    "twitterDescription": "O SD.Next é uma interface web gratuita feita para gerar imagens e vídeo no seu PC com CUDA, ROCm, Intel, Apple e, desde dezembro de 2026, Vulkan.",
    "audience": "Quem quer criar imagens ou vídeo no próprio hardware, inclusive com placas AMD ou Intel.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do SD.Next",
    "targetKeywords": [
      "sd.next",
      "sdnext review",
      "sd next install",
      "sd.next vulkan",
      "open source image generation web ui"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O SD.Next executa modelos de difusão de imagem e vídeo em hardware NVIDIA, AMD, Intel e Apple, e desde 30 de dezembro de 2026 traz um backend Vulkan.** O arquivo de licença do repositório é Apache-2.0.",
    "quickAnswerTop": {
      "pt": {
        "question": "Qual gerador local de imagens funciona além das placas NVIDIA?",
        "answer": "O SD.Next lista CUDA, ROCm, Intel XPU, OpenVINO, ZLUDA, Apple MPS, Vulkan e uso só com CPU.",
        "bullets": [
          "Um launcher para Windows instala Git, Python e o app.",
          "No Linux e no macOS você clona o repositório e roda um script.",
          "Inclui inpainting, ControlNet, LoRA e geração de vídeo."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o SD.Next",
        "anchor": "before-you-install"
      },
      {
        "label": "O que o SD.Next faz",
        "anchor": "what-is-sdnext"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
      },
      {
        "label": "Privacidade e uso da rede",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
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
        "label": "Leia também",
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
            "text": "O SD.Next é uma interface web gratuita e de código aberto para criar e editar imagens e vídeo com modelos de difusão locais."
          },
          {
            "type": "plain-terms",
            "text": "Você abre uma página no navegador e a sua placa de vídeo gera as imagens."
          }
        ],
        "items": [
          "Mantido no GitHub pelo usuário vladmandic.",
          "Última atualização marcada: 30 de dezembro de 2026.",
          "Gratuito; o LICENSE.txt é Apache-2.0.",
          starsFor('pt')('sdnext') + " estrelas no GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas do desenvolvedor, lidas em 2 de janeiro de 2027. O PromptQuorum não instalou, executou nem testou o SD.Next."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o SD.Next",
        "content": "**Antes de começar, verifique o espaço em disco, a memória necessária e o aviso de atualização.**",
        "items": [
          "A documentação não informa VRAM mínima; depende do modelo carregado.",
          "O launcher pede 6 GB livres ou mais, sem contar os modelos.",
          "O changelog de 18 de dezembro de 2026 recomenda instalação limpa por causa de referências do GitHub que mudaram."
        ],
        "note": "Lido em 2 de janeiro de 2027; o PromptQuorum não instalou nem testou o SD.Next."
      },
      "overview": {
        "id": "what-is-sdnext",
        "title": "O que o SD.Next faz",
        "content": [
          "**A geração e a edição incluem texto para imagem, imagem para imagem, inpainting, outpainting e vídeo.**",
          "Segundo o projeto, LoRA, ControlNet e IP-Adapters guiam o resultado, e o offload de memória e a quantização ajudam placas menores."
        ],
        "items": [
          "**Pós-processamento:** legendas, marcação, ampliação, interpolação e colorização.",
          "**Interface de chat:** adicionada em dezembro de 2026 para fluxos conversacionais.",
          "**Automação:** uma API REST com exemplos de linha de comando em Python e JavaScript.",
          "**Docker:** receitas para CUDA, ROCm, Intel IPEX e OpenVINO."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**No Windows há um launcher tudo em um; nos demais sistemas a instalação é pelo repositório.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Launcher Windows",
            "Como obter": "EXE ou ZIP, launcher v0.3.1, Windows 10 ou 11"
          },
          {
            "Opção": "Windows manual",
            "Como obter": "Git e Python, depois webui.bat"
          },
          {
            "Opção": "Linux e macOS",
            "Como obter": "Clonar o repositório e rodar ./webui.sh"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Repositório](https://github.com/vladmandic/sdnext)"
          },
          {
            "Opção": "Site",
            "Como obter": "[vladmandic.github.io/sdnext](https://vladmandic.github.io/sdnext/)"
          }
        ],
        "note": "A interface abre em localhost:7860."
      },
      "price": {
        "id": "price",
        "title": "Preço e licença",
        "content": [
          "**O software é gratuito.**"
        ],
        "items": [
          "O arquivo de licença do repositório é Apache-2.0.",
          "Modelos e outros materiais de terceiros têm licenças próprias.",
          "A página do projeto não cita plano pago."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**A geração roda na sua máquina; não encontramos política de privacidade nas páginas do projeto.**"
        ],
        "items": [
          "O instalador e o atualizador baixam dependências da internet.",
          "Os modelos vêm de fontes online, como o Hugging Face.",
          "Confira a licença de cada modelo antes de publicar o que ele gerar."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem tem hardware AMD, Intel ou Apple e quer uma interface para vários backends.**",
          "**Quem quer imagem e vídeo com API.**",
          "**Não serve para quem espera um instalador assinado no macOS ou Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Outras interfaces de geração de imagens do diretório.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Função principal"
        ],
        "rows": [
          {
            "App": "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Fluxos de trabalho em nós"
          },
          {
            "App": "[Forge](/pt/power-local-llm/stable-diffusion-forge-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Interface de Stable Diffusion com formulários"
          },
          {
            "App": "[InvokeAI](/pt/power-local-llm/invokeai-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Estúdio criativo baseado em tela"
          },
          {
            "App": "SD.Next",
            "Plataformas": "Windows, Linux, macOS",
            "Função principal": "Vários backends, imagem e vídeo"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SD.Next é gratuito?",
            "a": "Sim. O arquivo de licença do repositório é Apache-2.0."
          },
          {
            "q": "Funciona sem placa NVIDIA?",
            "a": "O projeto lista AMD, Intel, Apple Silicon, Vulkan e só CPU; a velocidade depende do hardware."
          },
          {
            "q": "Vem com modelos?",
            "a": "Ele pode baixar modelos de uma lista de referência e detecta os que você adicionar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O SD.Next vale a pena se o seu hardware não é NVIDIA ou se você quer imagem e vídeo no mesmo lugar. Fora do Windows a instalação é técnica, e vale ler as licenças dos modelos. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do projeto SD.Next](https://vladmandic.github.io/sdnext/), lido em 2 de janeiro de 2027.",
          "[Repositório no GitHub](https://github.com/vladmandic/sdnext), lido em 2 de janeiro de 2027.",
          "[LICENSE.txt](https://github.com/vladmandic/sdnext/blob/master/LICENSE.txt), lido em 2 de janeiro de 2027.",
          "[Changelog](https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md), lido em 2 de janeiro de 2027.",
          "[Guia de instalação](https://vladmandic.github.io/sdnext-docs/Installation/), lido em 2 de janeiro de 2027.",
          "[Guia do launcher](https://vladmandic.github.io/sdnext-docs/Launcher/), lido em 2 de janeiro de 2027.",
          "[Versões do launcher](https://github.com/vladmandic/sdnext-launcher/releases), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do ComfyUI](/pt/power-local-llm/comfyui-review)",
          "[Análise do Forge](/pt/power-local-llm/stable-diffusion-forge-review)",
          "[Os melhores apps locais de geração de imagens](/pt/power-local-llm/best-local-image-generation-apps)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "originalSource": "https://vladmandic.github.io/sdnext/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Image & Video Generation",
    "heroImage": "/images/sdnext-review-hero-ja.webp",
    "title": "SD.Nextレビュー：多くのGPUで画像と動画を生成",
    "seoTitle": "SD.Next：多くのGPUで使える画像・動画生成",
    "intro": "SD.Nextは、拡散モデルで画像と動画を自分のPC上で生成・編集するオープンソースのWebインターフェースです。最新の更新は2026年12月30日です。本記事は[公式サイト](https://vladmandic.github.io/sdnext/)と[リポジトリ](https://github.com/vladmandic/sdnext)に基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "SD.Nextはローカルで画像と動画を生成する無料のWeb UIです。CUDA、ROCm、Intel、Appleに加え、2026年12月からVulkanにも対応しました。",
    "twitterDescription": "SD.Nextはローカルで画像と動画を生成する無料のWeb UIです。CUDA、ROCm、Intel、Appleに加え、2026年12月からVulkanにも対応しました。",
    "audience": "AMDやIntelのグラフィックボードも含め、手元の機材で画像や動画を作りたい人向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SD.Next レビュー",
    "targetKeywords": [
      "sd.next",
      "sdnext review",
      "sd next install",
      "sd.next vulkan",
      "open source image generation web ui"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SD.NextはNVIDIA、AMD、Intel、Appleの機材で画像・動画の拡散モデルを動かし、2026年12月30日の更新でVulkanバックエンドが加わりました。** リポジトリのライセンスファイルはApache-2.0です。",
    "quickAnswerTop": {
      "ja": {
        "question": "NVIDIA以外でも使えるローカル画像生成ツールは？",
        "answer": "SD.NextはCUDA、ROCm、Intel XPU、OpenVINO、ZLUDA、Apple MPS、Vulkan、CPUのみの動作を挙げています。",
        "bullets": [
          "WindowsのランチャーがGit、Python、本体をまとめて用意します。",
          "LinuxとmacOSはリポジトリを取得してスクリプトを実行します。",
          "インペイント、ControlNet、LoRA、動画生成に対応します。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "SD.Nextを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "SD.Nextでできること",
        "anchor": "what-is-sdnext"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "料金とライセンス",
        "anchor": "price"
      },
      {
        "label": "プライバシーと通信",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "ほかの選択肢",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
        "anchor": "verdict"
      },
      {
        "label": "参照元",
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
            "text": "SD.Nextはローカルの拡散モデルで画像と動画を作成・編集する、無料でオープンソースのWebインターフェースです。"
          },
          {
            "type": "plain-terms",
            "text": "ブラウザでページを開くと、手元のグラフィックボードが画像を作ります。"
          }
        ],
        "items": [
          "GitHubでvladmandic氏が保守しています。",
          "最新のタグ付き更新は2026年12月30日です。",
          "無料。LICENSE.txtはApache-2.0です。",
          "GitHubスターは" + starsFor('ja')('sdnext') + "です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は開発元の公開ページ（2027年1月2日確認）に基づきます。PromptQuorumはSD.Nextをインストールも実行も検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SD.Nextを入れる前に",
        "content": "**始める前に、空き容量、必要なメモリ、アップグレードの注意を確認してください。**",
        "items": [
          "ドキュメントに最低VRAMの記載はなく、読み込むモデルによります。",
          "ランチャーにはモデルを除いて6GB以上の空きが必要です。",
          "2026年12月18日の変更履歴は、GitHub側の参照変更を理由にクリーンインストールを勧めています。"
        ],
        "note": "2027年1月2日確認。PromptQuorumはSD.Nextをインストール・検証していません。"
      },
      "overview": {
        "id": "what-is-sdnext",
        "title": "SD.Nextでできること",
        "content": [
          "**テキストからの生成、画像からの生成、インペイント、アウトペイント、動画に対応します。**",
          "プロジェクトによると、LoRA、ControlNet、IP-Adapterで出力を調整でき、オフロードと量子化が小容量GPUを助けます。"
        ],
        "items": [
          "**後処理:** キャプション付け、タグ付け、高解像度化、補間、カラー化。",
          "**チャット画面:** 2026年12月に会話形式の操作が追加されました。",
          "**自動化:** REST APIと、PythonおよびJavaScriptのCLI例があります。",
          "**Docker:** CUDA、ROCm、Intel IPEX、OpenVINO向けの構成があります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Windowsには一括ランチャーがあり、他のOSはリポジトリから導入します。**"
        ],
        "columns": [
          "入手先",
          "方法"
        ],
        "rows": [
          {
            "入手先": "Windowsランチャー",
            "方法": "EXEまたはZIP、v0.3.1、Windows 10/11"
          },
          {
            "入手先": "Windows手動",
            "方法": "GitとPythonを用意しwebui.batを実行"
          },
          {
            "入手先": "Linux・macOS",
            "方法": "リポジトリを取得し./webui.shを実行"
          },
          {
            "入手先": "ソース",
            "方法": "[リポジトリ](https://github.com/vladmandic/sdnext)"
          },
          {
            "入手先": "公式サイト",
            "方法": "[vladmandic.github.io/sdnext](https://vladmandic.github.io/sdnext/)"
          }
        ],
        "note": "起動後はlocalhost:7860で開きます。"
      },
      "price": {
        "id": "price",
        "title": "料金とライセンス",
        "content": [
          "**ソフトウェアは無料です。**"
        ],
        "items": [
          "リポジトリのライセンスファイルはApache-2.0です。",
          "モデルなど第三者の素材は各自のライセンスに従います。",
          "公式ページに有料プランの記載はありません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**生成は手元のマシンで行われます。プロジェクトのページにプライバシーに関する記載は見つかりませんでした。**"
        ],
        "items": [
          "インストーラーと更新機能は依存ファイルをインターネットから取得します。",
          "モデルはHugging Faceなどのオンラインから取得します。",
          "生成物を公開する前に各モデルのライセンスを確認してください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**AMD、Intel、Appleの機材で、多くのバックエンドを一つの画面で使いたい人。**",
          "**画像と動画の生成をAPIで扱いたい人。**",
          "**macOSやLinuxで署名済みインストーラーを求める人には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "ほかの選択肢",
        "content": [
          "**一覧にある他の画像生成インターフェースです。**"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "主な用途"
        ],
        "rows": [
          {
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "ノードで組むワークフロー"
          },
          {
            "アプリ": "[Forge](/ja/power-local-llm/stable-diffusion-forge-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "フォーム型のStable Diffusion画面"
          },
          {
            "アプリ": "[InvokeAI](/ja/power-local-llm/invokeai-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "キャンバス中心の制作環境"
          },
          {
            "アプリ": "SD.Next",
            "対応OS": "Windows, Linux, macOS",
            "主な用途": "多くのバックエンドで画像と動画"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "SD.Nextは無料ですか。",
            "a": "はい。リポジトリのライセンスファイルはApache-2.0です。"
          },
          {
            "q": "NVIDIAのカードがなくても動きますか。",
            "a": "AMD、Intel、Apple Silicon、Vulkan、CPUのみが挙げられています。速度は機材次第です。"
          },
          {
            "q": "モデルは付属しますか。",
            "a": "参照リストからのダウンロードに対応し、自分で追加したモデルも認識します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "NVIDIA以外の機材を使う人や、画像と動画を一か所で扱いたい人に向いています。Windows以外の導入は技術的で、モデルのライセンス確認も必要です。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "参照元",
        "items": [
          "[SD.Next公式サイト](https://vladmandic.github.io/sdnext/), 2027年1月2日確認.",
          "[GitHubリポジトリ](https://github.com/vladmandic/sdnext), 2027年1月2日確認.",
          "[LICENSE.txt](https://github.com/vladmandic/sdnext/blob/master/LICENSE.txt), 2027年1月2日確認.",
          "[変更履歴](https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md), 2027年1月2日確認.",
          "[インストールガイド](https://vladmandic.github.io/sdnext-docs/Installation/), 2027年1月2日確認.",
          "[ランチャーガイド](https://vladmandic.github.io/sdnext-docs/Launcher/), 2027年1月2日確認.",
          "[ランチャーのリリース](https://github.com/vladmandic/sdnext-launcher/releases), 2027年1月2日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ComfyUI レビュー](/ja/power-local-llm/comfyui-review)",
          "[Forge レビュー](/ja/power-local-llm/stable-diffusion-forge-review)",
          "[ローカル画像生成アプリのおすすめ](/ja/power-local-llm/best-local-image-generation-apps)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "originalSource": "https://vladmandic.github.io/sdnext/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Image & Video Generation",
    "heroImage": "/images/sdnext-review-hero-zh.webp",
    "title": "SD.Next 评测：多种显卡上的图像与视频生成",
    "seoTitle": "SD.Next：支持多种显卡的本地图像与视频生成工具",
    "intro": "SD.Next 是开源网页界面，用扩散模型在自己的电脑上生成和编辑图像与视频。最近一次更新日期为2026年12月30日。本文依据[项目网站](https://vladmandic.github.io/sdnext/)和[代码仓库](https://github.com/vladmandic/sdnext)；PromptQuorum 未安装或运行该软件。",
    "metaDescription": "SD.Next 是免费的本地图像与视频生成网页界面，支持 CUDA、ROCm、Intel、Apple，2026 年 12 月起还支持 Vulkan。阅读本文了解安装与许可。",
    "twitterDescription": "SD.Next 是免费的本地图像与视频生成网页界面，支持 CUDA、ROCm、Intel、Apple，2026 年 12 月起还支持 Vulkan。阅读本文了解安装与许可。",
    "audience": "想用自有硬件（包括 AMD 和 Intel 显卡）生成图像或视频的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SD.Next 评测介绍",
    "targetKeywords": [
      "sd.next",
      "sdnext review",
      "sd next install",
      "sd.next vulkan",
      "open source image generation web ui"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SD.Next 可在 NVIDIA、AMD、Intel 和 Apple 硬件上运行图像与视频扩散模型，并在2026年12月30日的更新中加入 Vulkan 后端。** 仓库中的许可文件为 Apache-2.0。",
    "quickAnswerTop": {
      "zh": {
        "question": "哪款本地图像生成工具不只支持 NVIDIA 显卡？",
        "answer": "SD.Next 列出了 CUDA、ROCm、Intel XPU、OpenVINO、ZLUDA、Apple MPS、Vulkan 和纯 CPU 运行。",
        "bullets": [
          "Windows 启动器会装好 Git、Python 和程序。",
          "Linux 与 macOS 需克隆仓库后运行脚本。",
          "支持局部重绘、ControlNet、LoRA 和视频生成。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 SD.Next 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "SD.Next 能做什么",
        "anchor": "what-is-sdnext"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "价格与许可",
        "anchor": "price"
      },
      {
        "label": "隐私与联网",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类替代",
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
        "label": "延伸阅读",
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
            "text": "SD.Next 是免费开源的网页界面，用本地扩散模型创作和编辑图像与视频。"
          },
          {
            "type": "plain-terms",
            "text": "在浏览器里打开页面，由你的显卡生成画面。"
          }
        ],
        "items": [
          "由 GitHub 用户 vladmandic 维护。",
          "最新打标签的更新：2026年12月30日。",
          "免费；LICENSE.txt 为 Apache-2.0。",
          "GitHub 星标 " + starsFor('zh')('sdnext') + "。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据开发者的公开页面撰写（2027年1月2日查阅）。PromptQuorum 未安装、运行或测试 SD.Next。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 SD.Next 之前",
        "content": "**开始前请确认磁盘空间、显存需求和升级提示。**",
        "items": [
          "文档未给出最低显存，取决于所加载的模型。",
          "启动器至少需要 6 GB 可用空间，不含模型。",
          "2026年12月18日的更新日志因 GitHub 引用变化建议全新安装。"
        ],
        "note": "2027年1月2日查阅；PromptQuorum 未安装或测试 SD.Next。"
      },
      "overview": {
        "id": "what-is-sdnext",
        "title": "SD.Next 能做什么",
        "content": [
          "**支持文生图、图生图、局部重绘、扩图和视频生成。**",
          "据项目介绍，LoRA、ControlNet、IP-Adapter 可引导结果，显存卸载和量化有助于小显存显卡。"
        ],
        "items": [
          "**后处理：** 图片描述、打标签、放大、插帧和上色。",
          "**聊天界面：** 2026 年 12 月加入，可用对话方式操作。",
          "**自动化：** 提供 REST API 以及 Python、JavaScript 命令行示例。",
          "**Docker：** 提供 CUDA、ROCm、Intel IPEX 和 OpenVINO 配置。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Windows 有一体化启动器，其他系统从仓库安装。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "Windows 启动器",
            "获取途径": "EXE 或 ZIP，启动器 v0.3.1，Windows 10/11"
          },
          {
            "方式": "Windows 手动",
            "获取途径": "安装 Git 和 Python 后运行 webui.bat"
          },
          {
            "方式": "Linux 和 macOS",
            "获取途径": "克隆仓库后运行 ./webui.sh"
          },
          {
            "方式": "源码",
            "获取途径": "[代码仓库](https://github.com/vladmandic/sdnext)"
          },
          {
            "方式": "官方网站",
            "获取途径": "[vladmandic.github.io/sdnext](https://vladmandic.github.io/sdnext/)"
          }
        ],
        "note": "启动后在 localhost:7860 打开。"
      },
      "price": {
        "id": "price",
        "title": "价格与许可",
        "content": [
          "**软件免费使用。**"
        ],
        "items": [
          "仓库的许可文件为 Apache-2.0。",
          "模型等第三方资源各有自己的许可。",
          "项目页面未提到付费方案。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网",
        "content": [
          "**生成在本机进行；我们在项目页面上没有找到隐私声明。**"
        ],
        "items": [
          "安装和更新程序会从网上获取依赖。",
          "模型从 Hugging Face 等在线来源下载。",
          "发布生成内容前请检查各模型的许可。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**使用 AMD、Intel 或 Apple 硬件、想用一个界面切换多种后端的人。**",
          "**需要图像、视频功能并配合 API 的用户。**",
          "**不适合希望在 macOS 或 Linux 上使用带签名安装包的人。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类替代",
        "content": [
          "**目录中的其他图像生成界面。**"
        ],
        "columns": [
          "应用",
          "平台",
          "主要用途"
        ],
        "rows": [
          {
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "节点式工作流"
          },
          {
            "应用": "[Forge](/zh/power-local-llm/stable-diffusion-forge-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "表单式 Stable Diffusion 界面"
          },
          {
            "应用": "[InvokeAI](/zh/power-local-llm/invokeai-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "以画布为中心的创作环境"
          },
          {
            "应用": "SD.Next",
            "平台": "Windows, Linux, macOS",
            "主要用途": "多种后端，图像与视频"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SD.Next 免费吗？",
            "a": "是的。仓库的许可文件为 Apache-2.0。"
          },
          {
            "q": "没有 NVIDIA 显卡能用吗？",
            "a": "项目列出了 AMD、Intel、Apple Silicon、Vulkan 和纯 CPU；速度取决于硬件。"
          },
          {
            "q": "自带模型吗？",
            "a": "可从参考列表下载模型，也能识别你自行添加的模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你的硬件不是 NVIDIA，或想把图像和视频放在一处处理，SD.Next 值得考虑。Windows 以外的安装偏技术，请查看模型许可。PromptQuorum 未做测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[SD.Next 项目网站](https://vladmandic.github.io/sdnext/), 2027年1月2日查阅.",
          "[GitHub 仓库](https://github.com/vladmandic/sdnext), 2027年1月2日查阅.",
          "[LICENSE.txt](https://github.com/vladmandic/sdnext/blob/master/LICENSE.txt), 2027年1月2日查阅.",
          "[更新日志](https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md), 2027年1月2日查阅.",
          "[安装指南](https://vladmandic.github.io/sdnext-docs/Installation/), 2027年1月2日查阅.",
          "[启动器指南](https://vladmandic.github.io/sdnext-docs/Launcher/), 2027年1月2日查阅.",
          "[启动器发布页](https://github.com/vladmandic/sdnext-launcher/releases), 2027年1月2日查阅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[ComfyUI 评测介绍](/zh/power-local-llm/comfyui-review)",
          "[Forge 评测介绍](/zh/power-local-llm/stable-diffusion-forge-review)",
          "[最佳本地图像生成应用](/zh/power-local-llm/best-local-image-generation-apps)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "originalSource": "https://vladmandic.github.io/sdnext/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Image & Video Generation",
    "heroImage": "/images/sdnext-review-hero-ar.webp",
    "title": "مراجعة SD.Next: توليد الصور والفيديو على بطاقات رسوم متعددة",
    "seoTitle": "SD.Next: توليد الصور والفيديو على بطاقات رسوم متعددة",
    "intro": "SD.Next واجهة ويب مفتوحة المصدر لتوليد الصور ومقاطع الفيديو وتعديلها بنماذج الانتشار على حاسوبك. يعود آخر تحديث إلى 30 ديسمبر 2026. تستند هذه المراجعة إلى [موقع المشروع](https://vladmandic.github.io/sdnext/) و[المستودع](https://github.com/vladmandic/sdnext)؛ لم يثبّت PromptQuorum البرنامج ولم يشغّله.",
    "metaDescription": "SD.Next واجهة ويب مجانية لتوليد الصور والفيديو محلياً مع CUDA وROCm وIntel وApple، ومنذ ديسمبر 2026 مع Vulkan أيضاً.",
    "twitterDescription": "SD.Next واجهة ويب مجانية لتوليد الصور والفيديو محلياً مع CUDA وROCm وIntel وApple، ومنذ ديسمبر 2026 مع Vulkan أيضاً.",
    "audience": "من يريد توليد صور أو فيديو على عتاده الخاص، ومنه بطاقات AMD وIntel.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة SD.Next",
    "targetKeywords": [
      "sd.next",
      "sdnext review",
      "sd next install",
      "sd.next vulkan",
      "open source image generation web ui"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يشغّل SD.Next نماذج الانتشار للصور والفيديو على عتاد NVIDIA وAMD وIntel وApple، وأُضيفت إليه واجهة Vulkan في تحديث 30 ديسمبر 2026.** ملف الترخيص في المستودع هو Apache-2.0.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما أداة توليد الصور المحلية التي لا تقتصر على بطاقات NVIDIA؟",
        "answer": "يذكر SD.Next دعم CUDA وROCm وIntel XPU وOpenVINO وZLUDA وApple MPS وVulkan والتشغيل بالمعالج فقط.",
        "bullets": [
          "يثبّت مشغّل ويندوز أدوات Git وPython والتطبيق.",
          "في لينكس وماك تنسخ المستودع ثم تشغّل سكربتاً.",
          "يشمل inpainting وControlNet وLoRA وتوليد الفيديو."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت SD.Next",
        "anchor": "before-you-install"
      },
      {
        "label": "ماذا يفعل SD.Next",
        "anchor": "what-is-sdnext"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
      },
      {
        "label": "الخصوصية والاتصال بالشبكة",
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
        "label": "مقالات ذات صلة",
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
            "text": "SD.Next واجهة ويب مجانية مفتوحة المصدر لإنشاء الصور والفيديو وتعديلها بنماذج انتشار محلية."
          },
          {
            "type": "plain-terms",
            "text": "تفتح صفحة في المتصفح فتولّد بطاقة الرسوميات لديك الصور."
          }
        ],
        "items": [
          "يتولى صيانته على GitHub المستخدم vladmandic.",
          "آخر تحديث موسوم: 30 ديسمبر 2026.",
          "مجاني، وملف LICENSE.txt هو Apache-2.0.",
          "نجوم GitHub: " + starsFor('ar')('sdnext') + "."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المطوّر التي قُرئت في 2 يناير 2027. لم يثبّت PromptQuorum تطبيق SD.Next ولم يشغّله ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت SD.Next",
        "content": "**قبل البدء، تحقّق من مساحة القرص ومتطلبات الذاكرة وملاحظة الترقية.**",
        "items": [
          "لا تذكر الوثائق حداً أدنى لذاكرة الفيديو؛ فذلك يتوقف على النموذج المحمّل.",
          "يحتاج المشغّل إلى 6 غيغابايت حرة على الأقل دون النماذج.",
          "ينصح سجل التغييرات بتاريخ 18 ديسمبر 2026 بتثبيت جديد بسبب تغيّر مراجع GitHub."
        ],
        "note": "قُرئ في 2 يناير 2027؛ لم يثبّت PromptQuorum تطبيق SD.Next ولم يختبره."
      },
      "overview": {
        "id": "what-is-sdnext",
        "title": "ماذا يفعل SD.Next",
        "content": [
          "**يشمل التوليد والتعديل: من النص إلى صورة، ومن صورة إلى صورة، والترميم، والتوسيع، والفيديو.**",
          "وفق المشروع، توجّه LoRA وControlNet وIP-Adapters النتيجة، ويساعد تفريغ الذاكرة والتكميم البطاقات الأصغر."
        ],
        "items": [
          "**المعالجة اللاحقة:** الوصف والوسم والتكبير والاستيفاء والتلوين.",
          "**واجهة محادثة:** أُضيفت في ديسمبر 2026 للعمل الحواري.",
          "**الأتمتة:** واجهة REST مع أمثلة سطر أوامر بلغتي Python وJavaScript.",
          "**Docker:** وصفات لـ CUDA وROCm وIntel IPEX وOpenVINO."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**يتوفر لويندوز مشغّل متكامل، وفي الأنظمة الأخرى يُثبَّت من المستودع.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "مشغّل ويندوز",
            "طريقة الحصول عليه": "EXE أو ZIP، الإصدار v0.3.1، ويندوز 10 أو 11"
          },
          {
            "الخيار": "ويندوز يدوياً",
            "طريقة الحصول عليه": "Git وPython ثم webui.bat"
          },
          {
            "الخيار": "لينكس وماك",
            "طريقة الحصول عليه": "انسخ المستودع ثم شغّل ./webui.sh"
          },
          {
            "الخيار": "المصدر",
            "طريقة الحصول عليه": "[المستودع](https://github.com/vladmandic/sdnext)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[vladmandic.github.io/sdnext](https://vladmandic.github.io/sdnext/)"
          }
        ],
        "note": "تفتح الواجهة بعدها على localhost:7860."
      },
      "price": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": [
          "**البرنامج مجاني الاستخدام.**"
        ],
        "items": [
          "ملف ترخيص المستودع هو Apache-2.0.",
          "للنماذج وغيرها من مواد الأطراف الأخرى تراخيصها الخاصة.",
          "لا تذكر صفحة المشروع أي خطة مدفوعة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والاتصال بالشبكة",
        "content": [
          "**يجري التوليد على جهازك، ولم نجد بياناً للخصوصية في صفحات المشروع.**"
        ],
        "items": [
          "يجلب المثبّت وأداة التحديث المكتبات من الإنترنت.",
          "تُنزَّل النماذج من مصادر على الشبكة منها Hugging Face.",
          "راجع ترخيص كل نموذج قبل نشر نتاجه."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**أصحاب عتاد AMD أو Intel أو Apple الراغبون بواجهة واحدة لعدة محركات.**",
          "**من يريد الصور والفيديو مع واجهة برمجية.**",
          "**لا يناسب من ينتظر مثبّتاً موقّعاً على ماك أو لينكس.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "content": [
          "**واجهات أخرى لتوليد الصور في الدليل.**"
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "المهمة الرئيسية"
        ],
        "rows": [
          {
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "سير عمل قائم على العقد"
          },
          {
            "التطبيق": "[Forge](/ar/power-local-llm/stable-diffusion-forge-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "واجهة Stable Diffusion بنماذج إدخال"
          },
          {
            "التطبيق": "[InvokeAI](/ar/power-local-llm/invokeai-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "استوديو إبداعي يتمحور حول لوحة"
          },
          {
            "التطبيق": "SD.Next",
            "المنصات": "Windows, Linux, macOS",
            "المهمة الرئيسية": "محركات متعددة، صور وفيديو"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SD.Next مجاني؟",
            "a": "نعم. ملف الترخيص في المستودع هو Apache-2.0."
          },
          {
            "q": "هل يعمل دون بطاقة NVIDIA؟",
            "a": "يذكر المشروع AMD وIntel وApple Silicon وVulkan والمعالج فقط؛ والسرعة تتوقف على العتاد."
          },
          {
            "q": "هل يأتي مع نماذج؟",
            "a": "يستطيع تنزيل نماذج من قائمة مرجعية ويتعرف على ما تضيفه بنفسك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "SD.Next خيار جيد إن لم يكن عتادك من NVIDIA أو أردت الصور والفيديو في مكان واحد. التثبيت خارج ويندوز تقني، وينبغي قراءة تراخيص النماذج. لم يختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع مشروع SD.Next](https://vladmandic.github.io/sdnext/), قُرئ في 2 يناير 2027.",
          "[مستودع GitHub](https://github.com/vladmandic/sdnext), قُرئ في 2 يناير 2027.",
          "[ملف LICENSE.txt](https://github.com/vladmandic/sdnext/blob/master/LICENSE.txt), قُرئ في 2 يناير 2027.",
          "[سجل التغييرات](https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md), قُرئ في 2 يناير 2027.",
          "[دليل التثبيت](https://vladmandic.github.io/sdnext-docs/Installation/), قُرئ في 2 يناير 2027.",
          "[دليل المشغّل](https://vladmandic.github.io/sdnext-docs/Launcher/), قُرئ في 2 يناير 2027.",
          "[إصدارات المشغّل](https://github.com/vladmandic/sdnext-launcher/releases), قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review)",
          "[مراجعة Forge](/ar/power-local-llm/stable-diffusion-forge-review)",
          "[أفضل تطبيقات توليد الصور محلياً](/ar/power-local-llm/best-local-image-generation-apps)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "originalSource": "https://vladmandic.github.io/sdnext/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Image & Video Generation",
    "heroImage": "/images/sdnext-review-hero-ko.webp",
    "title": "SD.Next 리뷰: 다양한 GPU에서 이미지·영상 생성",
    "seoTitle": "SD.Next 리뷰: 여러 GPU용 이미지·영상 생성",
    "intro": "SD.Next는 확산 모델로 이미지와 영상을 자신의 컴퓨터에서 생성하고 편집하는 오픈소스 웹 인터페이스입니다. 최신 업데이트 날짜는 2026년 12월 30일입니다. 이 글은 [프로젝트 사이트](https://vladmandic.github.io/sdnext/)와 [저장소](https://github.com/vladmandic/sdnext)를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.",
    "metaDescription": "SD.Next는 로컬 이미지·영상 생성을 위한 무료 웹 UI로, CUDA, ROCm, Intel, Apple에 이어 2026년 12월부터 Vulkan 백엔드도 지원합니다.",
    "twitterDescription": "SD.Next는 로컬 이미지·영상 생성을 위한 무료 웹 UI로, CUDA, ROCm, Intel, Apple에 이어 2026년 12월부터 Vulkan 백엔드도 지원합니다.",
    "audience": "AMD나 Intel 그래픽 카드를 포함해 자신의 장비로 이미지나 영상을 만들려는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SD.Next 리뷰",
    "targetKeywords": [
      "sd.next",
      "sdnext review",
      "sd next install",
      "sd.next vulkan",
      "open source image generation web ui"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SD.Next는 NVIDIA, AMD, Intel, Apple 장비에서 이미지·영상 확산 모델을 실행하며, 2026년 12월 30일 업데이트에서 Vulkan 백엔드를 추가했습니다.** 저장소의 라이선스 파일은 Apache-2.0입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "NVIDIA 카드가 아니어도 쓸 수 있는 로컬 이미지 생성 도구는?",
        "answer": "SD.Next는 CUDA, ROCm, Intel XPU, OpenVINO, ZLUDA, Apple MPS, Vulkan, CPU 전용 실행을 안내합니다.",
        "bullets": [
          "Windows 런처가 Git, Python, 앱을 설치해 줍니다.",
          "Linux와 macOS는 저장소를 복제한 뒤 스크립트를 실행합니다.",
          "인페인팅, ControlNet, LoRA, 영상 생성을 지원합니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "SD.Next 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "SD.Next의 기능",
        "anchor": "what-is-sdnext"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
      },
      {
        "label": "개인정보와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "대안 비교",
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
            "text": "SD.Next는 로컬 확산 모델로 이미지와 영상을 만들고 편집하는 무료 오픈소스 웹 인터페이스입니다."
          },
          {
            "type": "plain-terms",
            "text": "브라우저에서 페이지를 열면 내 그래픽 카드가 그림을 만듭니다."
          }
        ],
        "items": [
          "GitHub 사용자 vladmandic이 관리합니다.",
          "최근 태그 업데이트: 2026년 12월 30일.",
          "무료이며 LICENSE.txt는 Apache-2.0입니다.",
          "GitHub 스타 " + starsFor('ko')('sdnext') + "개."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2027년 1월 2일에 확인한 개발사 공개 페이지를 바탕으로 합니다. PromptQuorum은 SD.Next을(를) 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SD.Next 설치 전 확인 사항",
        "content": "**시작 전에 디스크 공간, 메모리 요구량, 업그레이드 안내를 확인하세요.**",
        "items": [
          "문서에는 최소 VRAM이 없으며, 불러오는 모델에 따라 달라집니다.",
          "런처에는 모델을 제외하고 6GB 이상의 여유 공간이 필요합니다.",
          "2026년 12월 18일 변경 기록은 GitHub 참조 변경 때문에 새로 설치할 것을 권합니다."
        ],
        "note": "2027년 1월 2일 확인. PromptQuorum은 SD.Next을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-sdnext",
        "title": "SD.Next의 기능",
        "content": [
          "**텍스트→이미지, 이미지→이미지, 인페인팅, 아웃페인팅, 영상 생성을 지원합니다.**",
          "프로젝트에 따르면 LoRA, ControlNet, IP-Adapter로 결과를 조절하고, 메모리 오프로딩과 양자화가 작은 카드에 도움이 됩니다."
        ],
        "items": [
          "**후처리:** 캡션, 태깅, 업스케일, 보간, 채색.",
          "**채팅 화면:** 2026년 12월에 대화형 작업 방식이 추가되었습니다.",
          "**자동화:** REST API와 Python·JavaScript 명령줄 예제.",
          "**Docker:** CUDA, ROCm, Intel IPEX, OpenVINO용 구성."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Windows에는 올인원 런처가 있고, 다른 시스템은 저장소에서 설치합니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "Windows 런처",
            "받는 곳": "EXE 또는 ZIP, 런처 v0.3.1, Windows 10/11"
          },
          {
            "방법": "Windows 수동",
            "받는 곳": "Git과 Python 준비 후 webui.bat"
          },
          {
            "방법": "Linux·macOS",
            "받는 곳": "저장소 복제 후 ./webui.sh 실행"
          },
          {
            "방법": "소스",
            "받는 곳": "[저장소](https://github.com/vladmandic/sdnext)"
          },
          {
            "방법": "공식 웹사이트",
            "받는 곳": "[vladmandic.github.io/sdnext](https://vladmandic.github.io/sdnext/)"
          }
        ],
        "note": "실행 후 localhost:7860에서 열립니다."
      },
      "price": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": [
          "**소프트웨어는 무료입니다.**"
        ],
        "items": [
          "저장소의 라이선스 파일은 Apache-2.0입니다.",
          "모델 등 제3자 자료에는 각자의 라이선스가 있습니다.",
          "프로젝트 페이지에는 유료 요금제가 없습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**생성은 내 컴퓨터에서 이루어지며, 프로젝트 페이지에서 개인정보 관련 안내는 찾지 못했습니다.**"
        ],
        "items": [
          "설치·업데이트 프로그램은 인터넷에서 의존성을 받아옵니다.",
          "모델은 Hugging Face 등 온라인에서 내려받습니다.",
          "결과물을 공개하기 전에 각 모델의 라이선스를 확인하세요."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**AMD, Intel, Apple 장비에서 여러 백엔드를 한 화면으로 쓰려는 사용자.**",
          "**이미지·영상 작업을 API와 함께 쓰려는 사용자.**",
          "**macOS나 Linux에서 서명된 설치 파일을 원하는 사용자에게는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안 비교",
        "content": [
          "**디렉터리에 있는 다른 이미지 생성 인터페이스입니다.**"
        ],
        "columns": [
          "앱",
          "플랫폼",
          "주요 용도"
        ],
        "rows": [
          {
            "앱": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "노드 기반 워크플로"
          },
          {
            "앱": "[Forge](/ko/power-local-llm/stable-diffusion-forge-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "양식형 Stable Diffusion 화면"
          },
          {
            "앱": "[InvokeAI](/ko/power-local-llm/invokeai-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "캔버스 중심 창작 도구"
          },
          {
            "앱": "SD.Next",
            "플랫폼": "Windows, Linux, macOS",
            "주요 용도": "여러 백엔드, 이미지와 영상"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SD.Next는 무료인가요?",
            "a": "네. 저장소의 라이선스 파일은 Apache-2.0입니다."
          },
          {
            "q": "NVIDIA 카드 없이도 되나요?",
            "a": "AMD, Intel, Apple Silicon, Vulkan, CPU 전용을 안내하며 속도는 장비에 따라 다릅니다."
          },
          {
            "q": "모델이 포함되어 있나요?",
            "a": "참조 목록에서 모델을 내려받을 수 있고 직접 추가한 모델도 인식합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "NVIDIA 장비가 아니거나 이미지와 영상을 한곳에서 다루려면 SD.Next를 살펴볼 만합니다. Windows 외 설치는 다소 기술적이며 모델 라이선스를 확인해야 합니다. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[SD.Next 프로젝트 사이트](https://vladmandic.github.io/sdnext/), 2027년 1월 2일 확인.",
          "[GitHub 저장소](https://github.com/vladmandic/sdnext), 2027년 1월 2일 확인.",
          "[LICENSE.txt](https://github.com/vladmandic/sdnext/blob/master/LICENSE.txt), 2027년 1월 2일 확인.",
          "[변경 기록](https://github.com/vladmandic/sdnext/blob/master/CHANGELOG.md), 2027년 1월 2일 확인.",
          "[설치 안내](https://vladmandic.github.io/sdnext-docs/Installation/), 2027년 1월 2일 확인.",
          "[런처 안내](https://vladmandic.github.io/sdnext-docs/Launcher/), 2027년 1월 2일 확인.",
          "[런처 릴리스](https://github.com/vladmandic/sdnext-launcher/releases), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review)",
          "[Forge 리뷰](/ko/power-local-llm/stable-diffusion-forge-review)",
          "[최고의 로컬 이미지 생성 앱](/ko/power-local-llm/best-local-image-generation-apps)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
