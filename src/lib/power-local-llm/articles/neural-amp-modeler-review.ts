// Neural Amp Modeler Review: free neural guitar amp and pedal modeling plugin
// Slug: neural-amp-modeler-review
// Sources (all read 2026-12-25, no hands-on testing): neuralampmodeler.com (home, gateway, users, A2 and Gateway v1.1 posts),
// github.com/sdatkinson/NeuralAmpModelerPlugin (README, release v0.8.2), github.com/sdatkinson/neural-amp-modeler. No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://www.neuralampmodeler.com",
    "nugget": {
      "angle": "two separate installers for the same engine",
      "fact": "The website offers Gateway, a fork of the plugin whose installers are hosted on Google Drive, while the open-source plugin publishes its own installers on GitHub.",
      "sourceUrl": "https://github.com/sdatkinson/NeuralAmpModelerPlugin#pre-built-installers",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler Review: Free Local AI Amp Plugin",
    "seoTitle": "Neural Amp Modeler: Gateway or the Open-Source Plugin?",
    "intro": "Neural Amp Modeler (NAM) is free, open-source software that uses neural networks to model guitar amps and pedals, played through a plugin on your computer. Latest releases: Gateway 1.1.2 on 11 December 2026, based on the plugin version 0.8.2 of 10 December 2026. This review reports the official website and repositories; PromptQuorum has not installed or tested NAM.",
    "metaDescription": "Neural Amp Modeler is a free guitar amp modeling plugin with two installers: Gateway from the website and the open-source build on GitHub. Compare them.",
    "twitterDescription": "Neural Amp Modeler is a free guitar amp modeling plugin with two installers: Gateway from the website and the open-source build on GitHub. Compare them.",
    "audience": "Guitarists and bassists who want free amp and pedal modeling on their computer and need to know which download to take.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "neural amp modeler",
    "targetKeywords": [
      "neural amp modeler",
      "neural amp modeler review",
      "nam gateway plugin",
      "free guitar amp sim plugin",
      "nam vst3 download",
      "neural amp modeler trainer"
    ],
    "leadAnswerBlock": "**Neural Amp Modeler is a free local AI amp modeling plugin that comes as two different downloads.** The website offers Gateway, a fork made by the same developer, and GitHub carries the open-source plugin.",
    "quickAnswerTop": {
      "en": {
        "question": "Which Neural Amp Modeler download should you take?",
        "answer": "Gateway is the installer the developer points to on the website, hosted on Google Drive. The open-source plugin has its own macOS and Windows files on GitHub. We found no public source repository for Gateway.",
        "bullets": [
          "Free, with optional donations.",
          "Windows 10 (64-bit) or later and macOS 10.15 or later.",
          "Plays trained models of amps and pedals.",
          "You can train your own models."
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
        "label": "Before You Install Neural Amp Modeler",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Neural Amp Modeler?",
        "anchor": "what-is-neural-amp-modeler"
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
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "not-verified"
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
            "text": "Neural Amp Modeler is free software that uses neural networks to recreate the sound of guitar amps and pedals in a plugin on your computer."
          },
          {
            "type": "plain-terms",
            "text": "You load a model of an amp into the plugin, plug in your guitar through an audio interface and hear the modeled tone."
          }
        ],
        "items": [
          "Plugin version 0.8.2 (10 December 2026); Gateway 1.1.2 (11 December 2026).",
          "The plugin code is MIT-licensed.",
          "Plugin formats in the repository: VST3 and AudioUnit, plus a standalone app.",
          "Gateway takes a mono guitar input and can load stereo cab models.",
          "Linux is covered by a separate third-party LV2 plugin."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Everything here comes from the NAM website and repositories, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked the software."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Neural Amp Modeler",
        "content": "**There are two installers, and they are not the same product.**",
        "items": [
          "Gateway: the [download page](https://www.neuralampmodeler.com/gateway) links the Windows and macOS files on Google Drive; the plugin [README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) calls Gateway a fork of the repository.",
          "Open-source plugin: its [release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) carries a macOS DMG and a Windows ZIP.",
          "Source: we found no public source repository for Gateway.",
          "Known issue: the README says a crash before the window opens can happen on Windows with a dedicated graphics card while integrated graphics is used.",
          "Privacy: no privacy policy was found on the website."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested NAM."
      },
      "overview": {
        "id": "what-is-neural-amp-modeler",
        "title": "What Is Neural Amp Modeler?",
        "content": [
          "**NAM is a set of open-source tools: a trainer, a core library and a plugin that plays the models.** A model is a neural network that reproduces how one amp, pedal or cabinet sounds.",
          "It is developed by Steven Atkinson; the website footer names Atkinson Advanced Modeling. The newest model design, called A2, was released on 2 June 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download Gateway from [neuralampmodeler.com](https://www.neuralampmodeler.com/gateway) or the open-source plugin from GitHub; both are free.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Gateway",
            "Details": "[Windows and macOS installers](https://www.neuralampmodeler.com/gateway)"
          },
          {
            "Option": "Open-source plugin",
            "Details": "[macOS DMG and Windows ZIP](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)"
          },
          {
            "Option": "Linux",
            "Details": "[Third-party LV2 plugin](https://github.com/mikeoliphant/neural-amp-modeler-lv2)"
          },
          {
            "Option": "Trainer",
            "Details": "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler)"
          },
          {
            "Option": "Website",
            "Details": "[neuralampmodeler.com](https://www.neuralampmodeler.com)"
          },
          {
            "Option": "Privacy policy",
            "Details": "None found on the website"
          }
        ],
        "note": "Gateway 1.1.2 fixes a CPU performance regression in A2 models, according to the announcement."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "content": [
          "**The plugin needs Windows 10 (64-bit) or macOS 10.15 or later; no RAM figure is published.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Operating system",
            "What the sources say": "Windows 10 (64-bit) or later, macOS 10.15 or later"
          },
          {
            "Item": "Host",
            "What the sources say": "A DAW that loads VST3 or AudioUnit, or the standalone app"
          },
          {
            "Item": "Audio hardware",
            "What the sources say": "An audio interface for the guitar signal is the usual setup"
          },
          {
            "Item": "Graphics card",
            "What the sources say": "Not required to play models"
          },
          {
            "Item": "Training",
            "What the sources say": "NVIDIA GPU optional; Apple Silicon or a Google Colab notebook also work"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These features are described by the developer; none has been tested here.**"
        ],
        "items": [
          "**Amp and pedal models** played in real time through the plugin.",
          "**Model library:** community models can be found on third-party sites such as TONE3000.",
          "**Cabinet slot:** Gateway loads a .wav impulse response or a .nam file.",
          "**Sequential models** that chain, for example, an amp and a cabinet.",
          "**Training tools:** a local graphical trainer and a Google Colab notebook.",
          "**A2 models**, the newer design with lower CPU use, per the developer."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Models run inside the plugin on your computer, so your guitar signal is processed locally.** The sources read here contain no privacy policy and no statement about network use.",
          "Training on Google Colab uploads your recordings to Google's service; the local trainer keeps the work on your machine."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not inspected the software's network traffic or audited the code."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "What We Could Not Verify",
        "items": [
          "**Sound accuracy and latency.** No independent benchmark was read, and PromptQuorum ran none.",
          "**Gateway formats and source.** The download page read here does not list plugin formats, and no Gateway repository was found.",
          "**Installer signing.** Not stated in the sources.",
          "**Legal operator.** No impressum or terms were found."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[iZotope Ozone](/power-local-llm/izotope-ozone-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Paid / closed source",
            "Key difference": "Mastering plugin suite; it does not model guitar amps"
          },
          {
            "App": "[sonible smart:EQ](/power-local-llm/sonible-smarteq-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Paid / closed source",
            "Key difference": "Adaptive equalizer plugin; it does not model guitar amps"
          },
          {
            "App": "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Vocal and stem separation; it does not model guitar amps"
          }
        ],
        "note": "None of these is an amp modeler; they are other local audio tools in our directory, listed for context."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Neural Amp Modeler free?",
            "a": "Yes. The plugin code is MIT-licensed and Gateway is offered free of charge, with donations accepted."
          },
          {
            "q": "Does it run on Linux?",
            "a": "Not with the official plugin. The README points to a separate third-party LV2 plugin."
          },
          {
            "q": "Do I need a GPU?",
            "a": "Not to play models. According to the trainer documentation, a GPU is only an option for faster training."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Neural Amp Modeler gives guitarists a free way to play and train neural amp models, with active development in late 2026. The friction is choosing a download: Gateway from the website on Google Drive, or the open-source plugin from GitHub. It suits players who already use an audio interface and a DAW; anyone who needs published source for the exact installer should take the GitHub build."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[NAM website](https://www.neuralampmodeler.com) — product description, read 25 December 2026.",
          "[Gateway download page](https://www.neuralampmodeler.com/gateway) — Windows and macOS installer links, read 25 December 2026.",
          "[Gateway v1.1 announcement](https://www.neuralampmodeler.com/post/gateway-v1-1-is-released) — version 1.1.2 and changes, updated 11 December 2026.",
          "[Plugin README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) — platforms, formats and rough edges, read 25 December 2026.",
          "[Plugin release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) — release files, 10 December 2026.",
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — training options, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[iZotope Ozone Review](/power-local-llm/izotope-ozone-review) — mastering with machine learning",
          "[sonible smart:EQ Review](/power-local-llm/sonible-smarteq-review) — adaptive EQ plugin",
          "[Ultimate Vocal Remover Review](/power-local-llm/ultimate-vocal-remover-review) — free local stem separation",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Neural Amp Modeler Review: Free Local AI Amp Plugin",
      "description": "Neural Amp Modeler is a free guitar amp modeling plugin with two installers: Gateway from the website and the open-source build on GitHub. Compare them.",
      "url": "https://www.promptquorum.com/power-local-llm/neural-amp-modeler-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Neural Amp Modeler",
          "operatingSystem": "Windows, macOS",
          "softwareVersion": "0.8.2",
          "url": "https://www.neuralampmodeler.com",
          "applicationCategory": "MultimediaApplication"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/neural-amp-modeler-review"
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
          "name": "Neural Amp Modeler Review: Free Local AI Amp Plugin",
          "item": "https://www.promptquorum.com/power-local-llm/neural-amp-modeler-review"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler im Test: Verstärker mit lokaler KI",
    "seoTitle": "Neural Amp Modeler: Gateway oder das Open-Source-Plugin?",
    "intro": "Neural Amp Modeler (NAM) ist kostenlose Open-Source-Software, die Gitarrenverstärker und Pedale mit neuronalen Netzen nachbildet und als Plugin am Rechner spielt. Neueste Versionen: Gateway 1.1.2 vom 11. Dezember 2026 auf Basis von Plugin 0.8.2 vom 10. Dezember 2026. Dieser Test gibt Website und Repositorys wieder; PromptQuorum hat NAM nicht installiert oder getestet.",
    "metaDescription": "Neural Amp Modeler ist ein kostenloses Gitarrenverstärker-Plugin mit zwei Installern: Gateway von der Website und die Open-Source-Version auf GitHub.",
    "twitterDescription": "Neural Amp Modeler ist ein kostenloses Gitarrenverstärker-Plugin mit zwei Installern: Gateway von der Website und die Open-Source-Version auf GitHub.",
    "audience": "Gitarristinnen und Bassisten, die Verstärker und Pedale kostenlos am Rechner nachbilden und wissen wollen, welchen Download sie nehmen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "neural amp modeler",
    "targetKeywords": [
      "neural amp modeler",
      "neural amp modeler test",
      "nam gateway plugin",
      "kostenloses gitarrenverstärker plugin",
      "nam vst3 download",
      "neural amp modeler trainer"
    ],
    "leadAnswerBlock": "**Neural Amp Modeler ist ein kostenloses Verstärker-Plugin mit lokaler KI, das als zwei verschiedene Downloads erscheint.** Die Website bietet Gateway an, einen Fork desselben Entwicklers, GitHub das Open-Source-Plugin.",
    "quickAnswerTop": {
      "de": {
        "question": "Welchen Download von Neural Amp Modeler sollte man nehmen?",
        "answer": "Gateway ist der Installer, auf den der Entwickler auf der Website verweist, gehostet bei Google Drive. Das Open-Source-Plugin hat eigene Dateien für macOS und Windows auf GitHub. Ein öffentliches Quellcode-Repository für Gateway fanden wir nicht.",
        "bullets": [
          "Kostenlos, Spenden freiwillig.",
          "Windows 10 (64-Bit) oder neuer und macOS 10.15 oder neuer.",
          "Spielt trainierte Modelle von Verstärkern und Pedalen.",
          "Eigene Modelle lassen sich trainieren."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Neural Amp Modeler installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Neural Amp Modeler?",
        "anchor": "what-is-neural-amp-modeler"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "not-verified"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "Neural Amp Modeler ist kostenlose Software, die den Klang von Gitarrenverstärkern und Pedalen mit neuronalen Netzen in einem Plugin am Rechner nachbildet."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden ein Verstärkermodell in das Plugin, schließen die Gitarre über ein Audio-Interface an und hören den nachgebildeten Klang."
          }
        ],
        "items": [
          "Plugin-Version 0.8.2 (10. Dezember 2026); Gateway 1.1.2 (11. Dezember 2026).",
          "Der Plugin-Code steht unter MIT-Lizenz.",
          "Plugin-Formate im Repository: VST3 und AudioUnit, dazu eine eigenständige App.",
          "Gateway nimmt ein Mono-Gitarrensignal an und lädt auch Stereo-Cab-Modelle.",
          "Für Linux gibt es ein separates LV2-Plugin eines Drittanbieters."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Alle Angaben stammen von Website und Repositorys, gelesen am 25. Dezember 2026. PromptQuorum hat die Software nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Neural Amp Modeler installieren",
        "content": "**Es gibt zwei Installer, und sie sind nicht dasselbe Produkt.**",
        "items": [
          "Gateway: Die [Download-Seite](https://www.neuralampmodeler.com/gateway) verlinkt die Dateien für Windows und macOS bei Google Drive; das [README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) des Plugins nennt Gateway einen Fork des Repositorys.",
          "Open-Source-Plugin: Das [Release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) enthält ein DMG für macOS und ein ZIP für Windows.",
          "Quellcode: Ein öffentliches Repository für Gateway fanden wir nicht.",
          "Bekanntes Problem: Laut README kann unter Windows ein Absturz vor dem Öffnen des Fensters auftreten, wenn eine eigene Grafikkarte vorhanden ist und die integrierte Grafik genutzt wird.",
          "Datenschutz: Auf der Website fanden wir keine Datenschutzerklärung."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat NAM nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-neural-amp-modeler",
        "title": "Was ist Neural Amp Modeler?",
        "content": [
          "**NAM ist eine Reihe von Open-Source-Werkzeugen: Trainer, Kernbibliothek und ein Plugin, das die Modelle abspielt.** Ein Modell ist ein neuronales Netz, das den Klang eines Verstärkers, Pedals oder Lautsprechers nachbildet.",
          "Entwickelt wird NAM von Steven Atkinson; die Fußzeile der Website nennt Atkinson Advanced Modeling. Die neueste Modellbauart A2 erschien am 2. Juni 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie Gateway von [neuralampmodeler.com](https://www.neuralampmodeler.com/gateway) oder das Open-Source-Plugin von GitHub; beides ist kostenlos.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Gateway",
            "Details": "[Installer für Windows und macOS](https://www.neuralampmodeler.com/gateway)"
          },
          {
            "Option": "Open-Source-Plugin",
            "Details": "[DMG für macOS und ZIP für Windows](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)"
          },
          {
            "Option": "Linux",
            "Details": "[LV2-Plugin eines Drittanbieters](https://github.com/mikeoliphant/neural-amp-modeler-lv2)"
          },
          {
            "Option": "Trainer",
            "Details": "[Trainer-Repository](https://github.com/sdatkinson/neural-amp-modeler)"
          },
          {
            "Option": "Website",
            "Details": "[neuralampmodeler.com](https://www.neuralampmodeler.com)"
          },
          {
            "Option": "Datenschutz",
            "Details": "Keine Erklärung auf der Website gefunden"
          }
        ],
        "note": "Gateway 1.1.2 behebt laut Ankündigung eine CPU-Verschlechterung bei A2-Modellen."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "content": [
          "**Das Plugin braucht Windows 10 (64-Bit) oder macOS 10.15 oder neuer; eine RAM-Angabe ist nicht veröffentlicht.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Betriebssystem",
            "Laut Quellen": "Windows 10 (64-Bit) oder neuer, macOS 10.15 oder neuer"
          },
          {
            "Punkt": "Host",
            "Laut Quellen": "Eine DAW, die VST3 oder AudioUnit lädt, oder die eigenständige App"
          },
          {
            "Punkt": "Audiohardware",
            "Laut Quellen": "Üblich ist ein Audio-Interface für das Gitarrensignal"
          },
          {
            "Punkt": "Grafikkarte",
            "Laut Quellen": "Zum Abspielen nicht nötig"
          },
          {
            "Punkt": "Training",
            "Laut Quellen": "NVIDIA-GPU optional; Apple Silicon oder ein Google-Colab-Notebook gehen auch"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Diese Funktionen beschreibt der Entwickler; keine wurde hier getestet.**"
        ],
        "items": [
          "**Verstärker- und Pedalmodelle**, in Echtzeit im Plugin gespielt.",
          "**Modellsammlung:** Community-Modelle gibt es auf Drittseiten wie TONE3000.",
          "**Cab-Slot:** Gateway lädt eine .wav-Impulsantwort oder eine .nam-Datei.",
          "**Sequenzielle Modelle**, die etwa Verstärker und Box verketten.",
          "**Trainingswerkzeuge:** ein lokaler Trainer mit Oberfläche und ein Google-Colab-Notebook.",
          "**A2-Modelle**, die neuere Bauart mit laut Entwickler geringerer CPU-Last."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Modelle laufen im Plugin auf Ihrem Rechner, das Gitarrensignal wird also lokal verarbeitet.** Die gelesenen Quellen enthalten weder eine Datenschutzerklärung noch Angaben zur Netzwerknutzung.",
          "Beim Training in Google Colab laden Sie Ihre Aufnahmen zu Googles Dienst hoch; der lokale Trainer bleibt auf Ihrem Rechner."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzwerkverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Klangtreue und Latenz.** Ein unabhängiger Benchmark wurde nicht gelesen, PromptQuorum hat keinen durchgeführt.",
          "**Formate und Quellcode von Gateway.** Die gelesene Download-Seite nennt keine Plugin-Formate, und ein Gateway-Repository fanden wir nicht.",
          "**Signierung der Installer.** In den Quellen nicht angegeben.",
          "**Rechtlicher Betreiber.** Weder Impressum noch Nutzungsbedingungen gefunden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[iZotope Ozone](/de/power-local-llm/izotope-ozone-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            "Wichtigster Unterschied": "Mastering-Plugin-Suite; sie bildet keine Gitarrenverstärker nach"
          },
          {
            "App": "[sonible smart:EQ](/de/power-local-llm/sonible-smarteq-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            "Wichtigster Unterschied": "Adaptives Equalizer-Plugin; es bildet keine Gitarrenverstärker nach"
          },
          {
            "App": "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Gesangs- und Stem-Trennung; keine Verstärkernachbildung"
          }
        ],
        "note": "Keines davon ist ein Amp-Modeler; es sind andere lokale Audiowerkzeuge aus unserem Verzeichnis zur Einordnung."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Neural Amp Modeler kostenlos?",
            "a": "Ja. Der Plugin-Code steht unter MIT, und Gateway wird kostenlos angeboten; Spenden sind möglich."
          },
          {
            "q": "Läuft es unter Linux?",
            "a": "Nicht mit dem offiziellen Plugin. Das README verweist auf ein separates LV2-Plugin eines Drittanbieters."
          },
          {
            "q": "Brauche ich eine GPU?",
            "a": "Zum Abspielen nicht. Laut Trainer-Dokumentation beschleunigt eine GPU nur optional das Training."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Neural Amp Modeler gibt Gitarristen eine kostenlose Möglichkeit, neuronale Verstärkermodelle zu spielen und zu trainieren, und wurde Ende 2026 aktiv weiterentwickelt. Die Hürde ist die Wahl des Downloads: Gateway von der Website bei Google Drive oder das Open-Source-Plugin von GitHub. Geeignet für alle mit Audio-Interface und DAW; wer zum Installer veröffentlichten Quellcode will, nimmt die GitHub-Version."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[NAM website](https://www.neuralampmodeler.com) — Produktbeschreibung, gelesen am 25. Dezember 2026.",
          "[Gateway download page](https://www.neuralampmodeler.com/gateway) — Installer-Links für Windows und macOS, gelesen am 25. Dezember 2026.",
          "[Gateway v1.1 announcement](https://www.neuralampmodeler.com/post/gateway-v1-1-is-released) — Version 1.1.2 und Änderungen, Stand 11. Dezember 2026.",
          "[Plugin README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) — Plattformen, Formate und Schwachstellen, gelesen am 25. Dezember 2026.",
          "[Plugin release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) — Release-Dateien, 10. Dezember 2026.",
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — Trainingsmöglichkeiten, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[iZotope Ozone im Test](/de/power-local-llm/izotope-ozone-review) — Mastering mit maschinellem Lernen",
          "[sonible smart:EQ im Test](/de/power-local-llm/sonible-smarteq-review) — adaptives EQ-Plugin",
          "[Ultimate Vocal Remover im Test](/de/power-local-llm/ultimate-vocal-remover-review) — kostenlose lokale Stem-Trennung",
          "[Verzeichnis lokaler KI-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Test de Neural Amp Modeler : ampli guitare à IA locale",
    "seoTitle": "Neural Amp Modeler : Gateway ou le plugin libre ?",
    "intro": "Neural Amp Modeler (NAM) est un logiciel libre et gratuit qui simule des amplis et pédales de guitare avec des réseaux de neurones, via un plugin sur votre ordinateur. Dernières versions : Gateway 1.1.2 du 11 décembre 2026, basé sur le plugin 0.8.2 du 10 décembre 2026. Ce test reprend le site et les dépôts officiels ; PromptQuorum n’a ni installé ni testé NAM.",
    "metaDescription": "Neural Amp Modeler est un plugin gratuit d’ampli guitare à deux installateurs : Gateway depuis le site et la version libre sur GitHub. Comparez.",
    "twitterDescription": "Neural Amp Modeler est un plugin gratuit d’ampli guitare à deux installateurs : Gateway depuis le site et la version libre sur GitHub. Comparez.",
    "audience": "Guitaristes et bassistes qui veulent simuler amplis et pédales gratuitement sur ordinateur et savoir quel téléchargement choisir.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "neural amp modeler",
    "targetKeywords": [
      "neural amp modeler",
      "avis neural amp modeler",
      "plugin nam gateway",
      "plugin ampli guitare gratuit",
      "télécharger nam vst3",
      "neural amp modeler trainer"
    ],
    "leadAnswerBlock": "**Neural Amp Modeler est un plugin gratuit d’ampli à IA locale proposé en deux téléchargements différents.** Le site propose Gateway, un fork du même développeur, et GitHub le plugin libre.",
    "quickAnswerTop": {
      "fr": {
        "question": "Quel téléchargement de Neural Amp Modeler choisir ?",
        "answer": "Gateway est l’installateur vers lequel le développeur renvoie sur le site, hébergé sur Google Drive. Le plugin libre a ses propres fichiers macOS et Windows sur GitHub. Nous n’avons trouvé aucun dépôt source public pour Gateway.",
        "bullets": [
          "Gratuit, dons facultatifs.",
          "Windows 10 (64 bits) ou plus récent et macOS 10.15 ou plus récent.",
          "Lit des modèles entraînés d’amplis et de pédales.",
          "On peut entraîner ses propres modèles."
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
        "label": "Avant d’installer Neural Amp Modeler",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Neural Amp Modeler ?",
        "anchor": "what-is-neural-amp-modeler"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "not-verified"
      },
      {
        "label": "Concurrents et alternatives",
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
            "text": "Neural Amp Modeler est un logiciel gratuit qui reproduit le son d’amplis et de pédales de guitare avec des réseaux de neurones dans un plugin sur votre ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous chargez un modèle d’ampli dans le plugin, branchez votre guitare via une interface audio et entendez le son modélisé."
          }
        ],
        "items": [
          "Plugin 0.8.2 (10 décembre 2026) ; Gateway 1.1.2 (11 décembre 2026).",
          "Le code du plugin est sous licence MIT.",
          "Formats du dépôt : VST3 et AudioUnit, plus une application autonome.",
          "Gateway prend une entrée guitare mono et peut charger des baffles stéréo.",
          "Pour Linux, il existe un plugin LV2 tiers distinct."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tout provient du site et des dépôts, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré le logiciel."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Neural Amp Modeler",
        "content": "**Il existe deux installateurs, et ce ne sont pas les mêmes produits.**",
        "items": [
          "Gateway : la [page de téléchargement](https://www.neuralampmodeler.com/gateway) renvoie vers les fichiers Windows et macOS sur Google Drive ; le [README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) du plugin présente Gateway comme un fork du dépôt.",
          "Plugin libre : sa [version v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) contient un DMG macOS et un ZIP Windows.",
          "Source : nous n’avons trouvé aucun dépôt public pour Gateway.",
          "Problème connu : selon le README, un plantage avant l’ouverture de la fenêtre peut survenir sous Windows avec une carte graphique dédiée quand la puce intégrée est utilisée.",
          "Confidentialité : aucune politique de confidentialité trouvée sur le site."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé NAM."
      },
      "overview": {
        "id": "what-is-neural-amp-modeler",
        "title": "Qu’est-ce que Neural Amp Modeler ?",
        "content": [
          "**NAM est un ensemble d’outils libres : un entraîneur, une bibliothèque centrale et un plugin qui joue les modèles.** Un modèle est un réseau de neurones qui reproduit le son d’un ampli, d’une pédale ou d’un baffle.",
          "Il est développé par Steven Atkinson ; le pied de page du site mentionne Atkinson Advanced Modeling. La dernière architecture de modèle, A2, est sortie le 2 juin 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez Gateway sur [neuralampmodeler.com](https://www.neuralampmodeler.com/gateway) ou le plugin libre sur GitHub ; les deux sont gratuits.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Gateway",
            "Détails": "[Installateurs Windows et macOS](https://www.neuralampmodeler.com/gateway)"
          },
          {
            "Option": "Plugin libre",
            "Détails": "[DMG macOS et ZIP Windows](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)"
          },
          {
            "Option": "Linux",
            "Détails": "[Plugin LV2 tiers](https://github.com/mikeoliphant/neural-amp-modeler-lv2)"
          },
          {
            "Option": "Entraîneur",
            "Détails": "[Dépôt de l’entraîneur](https://github.com/sdatkinson/neural-amp-modeler)"
          },
          {
            "Option": "Site web",
            "Détails": "[neuralampmodeler.com](https://www.neuralampmodeler.com)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "Aucune politique trouvée sur le site"
          }
        ],
        "note": "Selon l’annonce, Gateway 1.1.2 corrige une régression de performance processeur des modèles A2."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "content": [
          "**Le plugin exige Windows 10 (64 bits) ou macOS 10.15 ou plus récent ; aucune RAM minimale n’est publiée.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Système",
            "Selon les sources": "Windows 10 (64 bits) ou plus récent, macOS 10.15 ou plus récent"
          },
          {
            "Élément": "Hôte",
            "Selon les sources": "Une STAN qui charge VST3 ou AudioUnit, ou l’application autonome"
          },
          {
            "Élément": "Matériel audio",
            "Selon les sources": "Une interface audio pour la guitare est la configuration habituelle"
          },
          {
            "Élément": "Carte graphique",
            "Selon les sources": "Non requise pour jouer des modèles"
          },
          {
            "Élément": "Entraînement",
            "Selon les sources": "GPU NVIDIA facultatif ; Apple Silicon ou un notebook Google Colab conviennent aussi"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions sont décrites par le développeur ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Modèles d’amplis et de pédales** joués en temps réel dans le plugin.",
          "**Bibliothèque de modèles :** des modèles de la communauté existent sur des sites tiers comme TONE3000.",
          "**Emplacement baffle :** Gateway charge une réponse impulsionnelle .wav ou un fichier .nam.",
          "**Modèles séquentiels** qui chaînent par exemple ampli et baffle.",
          "**Outils d’entraînement :** un entraîneur local graphique et un notebook Google Colab.",
          "**Modèles A2**, l’architecture récente moins gourmande en processeur selon le développeur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les modèles s’exécutent dans le plugin sur votre ordinateur, le signal de guitare est donc traité en local.** Les sources lues ne contiennent ni politique de confidentialité ni indication sur l’usage du réseau.",
          "Un entraînement sur Google Colab envoie vos enregistrements au service de Google ; l’entraîneur local garde le travail sur votre machine."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Fidélité sonore et latence.** Aucun test indépendant lu, et PromptQuorum n’en a fait aucun.",
          "**Formats et source de Gateway.** La page de téléchargement lue ne liste pas de formats, et aucun dépôt Gateway n’a été trouvé.",
          "**Signature des installateurs.** Non indiquée dans les sources.",
          "**Responsable légal.** Ni mentions légales ni conditions trouvées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[iZotope Ozone](/fr/power-local-llm/izotope-ozone-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant / code fermé",
            "Différence principale": "Suite de mastering ; elle ne simule pas d’amplis guitare"
          },
          {
            "Application": "[sonible smart:EQ](/fr/power-local-llm/sonible-smarteq-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant / code fermé",
            "Différence principale": "Égaliseur adaptatif ; il ne simule pas d’amplis guitare"
          },
          {
            "Application": "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Séparation de voix et de pistes ; pas de simulation d’ampli"
          }
        ],
        "note": "Aucun n’est un simulateur d’ampli ; ce sont d’autres outils audio locaux de notre annuaire, cités pour le contexte."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Neural Amp Modeler est-il gratuit ?",
            "a": "Oui. Le code du plugin est sous licence MIT et Gateway est offert gratuitement, avec dons possibles."
          },
          {
            "q": "Fonctionne-t-il sous Linux ?",
            "a": "Pas avec le plugin officiel. Le README renvoie vers un plugin LV2 tiers."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Pas pour jouer les modèles. Selon la documentation de l’entraîneur, un GPU n’est qu’une option pour accélérer l’entraînement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Neural Amp Modeler offre aux guitaristes un moyen gratuit de jouer et d’entraîner des modèles d’ampli neuronaux, avec un développement actif fin 2026. La friction est le choix du téléchargement : Gateway depuis le site sur Google Drive, ou le plugin libre sur GitHub. Il convient à qui utilise déjà une interface audio et une STAN ; pour un installateur au code publié, mieux vaut la version GitHub."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[NAM website](https://www.neuralampmodeler.com) — description du produit, lue le 25 décembre 2026.",
          "[Gateway download page](https://www.neuralampmodeler.com/gateway) — liens des installateurs Windows et macOS, lus le 25 décembre 2026.",
          "[Gateway v1.1 announcement](https://www.neuralampmodeler.com/post/gateway-v1-1-is-released) — version 1.1.2 et changements, mise à jour le 11 décembre 2026.",
          "[Plugin README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) — plateformes, formats et limites, lus le 25 décembre 2026.",
          "[Plugin release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) — fichiers de la version, 10 décembre 2026.",
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — options d’entraînement, lues le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test d’iZotope Ozone](/fr/power-local-llm/izotope-ozone-review) — mastering avec apprentissage automatique",
          "[Test de sonible smart:EQ](/fr/power-local-llm/sonible-smarteq-review) — égaliseur adaptatif",
          "[Test d’Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — séparation de pistes locale et gratuite",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — tout le catalogue des outils d’IA locale"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Análisis de Neural Amp Modeler: amplificador con IA local",
    "seoTitle": "Neural Amp Modeler: ¿Gateway o el plugin abierto?",
    "intro": "Neural Amp Modeler (NAM) es software gratuito de código abierto que modela amplificadores y pedales de guitarra con redes neuronales, mediante un plugin en tu ordenador. Últimas versiones: Gateway 1.1.2 del 11 de diciembre de 2026, basado en el plugin 0.8.2 del 10 de diciembre de 2026. Este análisis recoge la web y los repositorios oficiales; PromptQuorum no ha instalado ni probado NAM.",
    "metaDescription": "Neural Amp Modeler es un plugin gratuito de amplificador de guitarra con dos instaladores: Gateway desde la web y la versión abierta en GitHub.",
    "twitterDescription": "Neural Amp Modeler es un plugin gratuito de amplificador de guitarra con dos instaladores: Gateway desde la web y la versión abierta en GitHub.",
    "audience": "Guitarristas y bajistas que quieren simular amplificadores y pedales gratis en su ordenador y saber qué descarga elegir.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "neural amp modeler",
    "targetKeywords": [
      "neural amp modeler",
      "neural amp modeler opiniones",
      "plugin nam gateway",
      "plugin de amplificador de guitarra gratis",
      "descargar nam vst3",
      "neural amp modeler trainer"
    ],
    "leadAnswerBlock": "**Neural Amp Modeler es un plugin gratuito de amplificador con IA local que se ofrece en dos descargas distintas.** La web ofrece Gateway, una bifurcación del mismo desarrollador, y GitHub el plugin abierto.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué descarga de Neural Amp Modeler conviene?",
        "answer": "Gateway es el instalador al que remite el desarrollador en la web, alojado en Google Drive. El plugin abierto tiene sus propios archivos de macOS y Windows en GitHub. No encontramos un repositorio público de Gateway.",
        "bullets": [
          "Gratis, con donaciones opcionales.",
          "Windows 10 (64 bits) o posterior y macOS 10.15 o posterior.",
          "Reproduce modelos entrenados de amplificadores y pedales.",
          "Puedes entrenar tus propios modelos."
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
        "label": "Antes de instalar Neural Amp Modeler",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Neural Amp Modeler?",
        "anchor": "what-is-neural-amp-modeler"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "not-verified"
      },
      {
        "label": "Competidores y alternativas",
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
            "text": "Neural Amp Modeler es software gratuito que recrea con redes neuronales el sonido de amplificadores y pedales de guitarra en un plugin en tu ordenador."
          },
          {
            "type": "plain-terms",
            "text": "Cargas un modelo de amplificador en el plugin, conectas la guitarra por una interfaz de audio y oyes el tono modelado."
          }
        ],
        "items": [
          "Plugin 0.8.2 (10 de diciembre de 2026); Gateway 1.1.2 (11 de diciembre de 2026).",
          "El código del plugin tiene licencia MIT.",
          "Formatos del repositorio: VST3 y AudioUnit, además de una app independiente.",
          "Gateway recibe una entrada de guitarra mono y puede cargar cajas estéreo.",
          "Para Linux hay un plugin LV2 aparte de un tercero."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Todo procede de la web y los repositorios, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido el software."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Neural Amp Modeler",
        "content": "**Hay dos instaladores y no son el mismo producto.**",
        "items": [
          "Gateway: la [página de descarga](https://www.neuralampmodeler.com/gateway) enlaza los archivos de Windows y macOS en Google Drive; el [README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) del plugin llama a Gateway una bifurcación del repositorio.",
          "Plugin abierto: su [versión v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) incluye un DMG para macOS y un ZIP para Windows.",
          "Código: no encontramos un repositorio público de Gateway.",
          "Problema conocido: según el README, en Windows puede fallar antes de abrir la ventana si hay tarjeta gráfica dedicada y se usan los gráficos integrados.",
          "Privacidad: no se encontró política de privacidad en la web."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado NAM."
      },
      "overview": {
        "id": "what-is-neural-amp-modeler",
        "title": "¿Qué es Neural Amp Modeler?",
        "content": [
          "**NAM es un conjunto de herramientas abiertas: un entrenador, una biblioteca central y un plugin que reproduce los modelos.** Un modelo es una red neuronal que imita cómo suena un amplificador, un pedal o una pantalla.",
          "Lo desarrolla Steven Atkinson; el pie de la web nombra a Atkinson Advanced Modeling. El diseño de modelo más reciente, A2, salió el 2 de junio de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga Gateway desde [neuralampmodeler.com](https://www.neuralampmodeler.com/gateway) o el plugin abierto desde GitHub; ambos son gratuitos.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Gateway",
            "Detalles": "[Instaladores de Windows y macOS](https://www.neuralampmodeler.com/gateway)"
          },
          {
            "Opción": "Plugin abierto",
            "Detalles": "[DMG de macOS y ZIP de Windows](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)"
          },
          {
            "Opción": "Linux",
            "Detalles": "[Plugin LV2 de un tercero](https://github.com/mikeoliphant/neural-amp-modeler-lv2)"
          },
          {
            "Opción": "Entrenador",
            "Detalles": "[Repositorio del entrenador](https://github.com/sdatkinson/neural-amp-modeler)"
          },
          {
            "Opción": "Web",
            "Detalles": "[neuralampmodeler.com](https://www.neuralampmodeler.com)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "No se encontró política en la web"
          }
        ],
        "note": "Según el anuncio, Gateway 1.1.2 corrige una regresión de rendimiento de CPU en los modelos A2."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**El plugin necesita Windows 10 (64 bits) o macOS 10.15 o posterior; no se publica un mínimo de RAM.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Sistema",
            "Lo que dicen las fuentes": "Windows 10 (64 bits) o posterior, macOS 10.15 o posterior"
          },
          {
            "Elemento": "Anfitrión",
            "Lo que dicen las fuentes": "Un DAW que cargue VST3 o AudioUnit, o la app independiente"
          },
          {
            "Elemento": "Audio",
            "Lo que dicen las fuentes": "Lo habitual es una interfaz de audio para la guitarra"
          },
          {
            "Elemento": "Tarjeta gráfica",
            "Lo que dicen las fuentes": "No necesaria para reproducir modelos"
          },
          {
            "Elemento": "Entrenamiento",
            "Lo que dicen las fuentes": "GPU NVIDIA opcional; también Apple Silicon o un cuaderno de Google Colab"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**El desarrollador describe estas funciones; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Modelos de amplificadores y pedales** en tiempo real en el plugin.",
          "**Biblioteca de modelos:** hay modelos de la comunidad en sitios de terceros como TONE3000.",
          "**Ranura de caja:** Gateway carga una respuesta a impulso .wav o un archivo .nam.",
          "**Modelos secuenciales** que encadenan, por ejemplo, amplificador y caja.",
          "**Herramientas de entrenamiento:** un entrenador local con interfaz y un cuaderno de Colab.",
          "**Modelos A2**, el diseño nuevo con menor uso de CPU según el desarrollador."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Los modelos se ejecutan en el plugin en tu ordenador, así que la señal de guitarra se procesa en local.** Las fuentes leídas no contienen política de privacidad ni declaración sobre el uso de red.",
          "Entrenar en Google Colab sube tus grabaciones al servicio de Google; el entrenador local mantiene el trabajo en tu equipo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Fidelidad y latencia.** No se leyó ninguna prueba independiente y PromptQuorum no hizo ninguna.",
          "**Formatos y código de Gateway.** La página de descarga leída no indica formatos y no hallamos repositorio de Gateway.",
          "**Firma de los instaladores.** No consta en las fuentes.",
          "**Responsable legal.** No se encontró aviso legal ni condiciones."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[iZotope Ozone](/es/power-local-llm/izotope-ozone-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia clave": "Suite de masterización; no modela amplificadores de guitarra"
          },
          {
            "App": "[sonible smart:EQ](/es/power-local-llm/sonible-smarteq-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia clave": "Ecualizador adaptativo; no modela amplificadores de guitarra"
          },
          {
            "App": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Separación de voces y pistas; no modela amplificadores"
          }
        ],
        "note": "Ninguno es un simulador de amplificador; son otras herramientas de audio local de nuestro directorio, como contexto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Neural Amp Modeler?",
            "a": "Sí. El código del plugin tiene licencia MIT y Gateway se ofrece sin coste, con donaciones."
          },
          {
            "q": "¿Funciona en Linux?",
            "a": "No con el plugin oficial. El README remite a un plugin LV2 de un tercero."
          },
          {
            "q": "¿Necesito una GPU?",
            "a": "No para reproducir modelos. Según la documentación del entrenador, la GPU solo es opcional para entrenar más rápido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Neural Amp Modeler ofrece a guitarristas una forma gratuita de tocar y entrenar modelos neuronales de amplificador, con desarrollo activo a finales de 2026. La fricción está en elegir la descarga: Gateway desde la web en Google Drive o el plugin abierto en GitHub. Encaja con quien ya usa interfaz de audio y DAW; si quieres el código publicado del instalador, usa la versión de GitHub."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[NAM website](https://www.neuralampmodeler.com) — descripción del producto, leída el 25 de diciembre de 2026.",
          "[Gateway download page](https://www.neuralampmodeler.com/gateway) — enlaces de instaladores de Windows y macOS, leídos el 25 de diciembre de 2026.",
          "[Gateway v1.1 announcement](https://www.neuralampmodeler.com/post/gateway-v1-1-is-released) — versión 1.1.2 y cambios, actualizada el 11 de diciembre de 2026.",
          "[Plugin README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) — plataformas, formatos y limitaciones, leídos el 25 de diciembre de 2026.",
          "[Plugin release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) — archivos de la versión, 10 de diciembre de 2026.",
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — opciones de entrenamiento, leídas el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de iZotope Ozone](/es/power-local-llm/izotope-ozone-review) — masterización con aprendizaje automático",
          "[Análisis de sonible smart:EQ](/es/power-local-llm/sonible-smarteq-review) — ecualizador adaptativo",
          "[Análisis de Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) — separación de pistas local y gratuita",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Análise do Neural Amp Modeler: amplificador com IA local",
    "seoTitle": "Neural Amp Modeler: Gateway ou o plugin de código aberto?",
    "intro": "O Neural Amp Modeler (NAM) é um software gratuito de código aberto que modela amplificadores e pedais de guitarra com redes neurais, por meio de um plugin no computador. Versões mais recentes: Gateway 1.1.2, de 11 de dezembro de 2026, baseado no plugin 0.8.2, de 10 de dezembro de 2026. Esta análise reúne o site e os repositórios oficiais; o PromptQuorum não instalou nem testou o NAM.",
    "metaDescription": "O Neural Amp Modeler é um plugin grátis de amplificador de guitarra com dois instaladores: o Gateway no site e a versão aberta no GitHub. Compare.",
    "twitterDescription": "O Neural Amp Modeler é um plugin grátis de amplificador de guitarra com dois instaladores: o Gateway no site e a versão aberta no GitHub. Compare.",
    "audience": "Guitarristas e baixistas que querem simular amplificadores e pedais de graça no computador e saber qual download pegar.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "neural amp modeler",
    "targetKeywords": [
      "neural amp modeler",
      "neural amp modeler análise",
      "plugin nam gateway",
      "plugin de amplificador de guitarra grátis",
      "baixar nam vst3",
      "neural amp modeler trainer"
    ],
    "leadAnswerBlock": "**O Neural Amp Modeler é um plugin grátis de amplificador com IA local que vem em dois downloads diferentes.** O site oferece o Gateway, um fork do mesmo desenvolvedor, e o GitHub traz o plugin aberto.",
    "quickAnswerTop": {
      "pt": {
        "question": "Qual download do Neural Amp Modeler escolher?",
        "answer": "O Gateway é o instalador indicado pelo desenvolvedor no site, hospedado no Google Drive. O plugin aberto tem seus próprios arquivos para macOS e Windows no GitHub. Não encontramos repositório público do Gateway.",
        "bullets": [
          "Grátis, com doações opcionais.",
          "Windows 10 (64 bits) ou mais novo e macOS 10.15 ou mais novo.",
          "Toca modelos treinados de amplificadores e pedais.",
          "Dá para treinar seus próprios modelos."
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
        "label": "Antes de instalar o Neural Amp Modeler",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Neural Amp Modeler?",
        "anchor": "what-is-neural-amp-modeler"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "not-verified"
      },
      {
        "label": "Concorrentes e alternativas",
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
        "label": "Leitura relacionada",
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
            "text": "O Neural Amp Modeler é um software gratuito que recria com redes neurais o som de amplificadores e pedais de guitarra em um plugin no computador."
          },
          {
            "type": "plain-terms",
            "text": "Você carrega um modelo de amplificador no plugin, liga a guitarra por uma interface de áudio e ouve o timbre modelado."
          }
        ],
        "items": [
          "Plugin 0.8.2 (10 de dezembro de 2026); Gateway 1.1.2 (11 de dezembro de 2026).",
          "O código do plugin tem licença MIT.",
          "Formatos no repositório: VST3 e AudioUnit, além de um app independente.",
          "O Gateway recebe guitarra em mono e carrega caixas estéreo.",
          "Para Linux há um plugin LV2 separado, de terceiros."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tudo vem do site e dos repositórios, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o software."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Neural Amp Modeler",
        "content": "**Há dois instaladores, e eles não são o mesmo produto.**",
        "items": [
          "Gateway: a [página de download](https://www.neuralampmodeler.com/gateway) aponta para os arquivos de Windows e macOS no Google Drive; o [README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) do plugin chama o Gateway de fork do repositório.",
          "Plugin aberto: a [versão v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) traz um DMG para macOS e um ZIP para Windows.",
          "Código: não encontramos repositório público do Gateway.",
          "Problema conhecido: segundo o README, no Windows pode haver falha antes de abrir a janela quando há placa de vídeo dedicada e os gráficos integrados estão em uso.",
          "Privacidade: não encontramos política de privacidade no site."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o NAM."
      },
      "overview": {
        "id": "what-is-neural-amp-modeler",
        "title": "O que é o Neural Amp Modeler?",
        "content": [
          "**O NAM é um conjunto de ferramentas abertas: um treinador, uma biblioteca central e um plugin que toca os modelos.** Um modelo é uma rede neural que imita o som de um amplificador, pedal ou caixa.",
          "É desenvolvido por Steven Atkinson; o rodapé do site cita Atkinson Advanced Modeling. O projeto de modelo mais novo, A2, saiu em 2 de junho de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o Gateway em [neuralampmodeler.com](https://www.neuralampmodeler.com/gateway) ou o plugin aberto no GitHub; ambos são grátis.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Gateway",
            "Detalhes": "[Instaladores para Windows e macOS](https://www.neuralampmodeler.com/gateway)"
          },
          {
            "Opção": "Plugin aberto",
            "Detalhes": "[DMG para macOS e ZIP para Windows](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)"
          },
          {
            "Opção": "Linux",
            "Detalhes": "[Plugin LV2 de terceiros](https://github.com/mikeoliphant/neural-amp-modeler-lv2)"
          },
          {
            "Opção": "Treinador",
            "Detalhes": "[Repositório do treinador](https://github.com/sdatkinson/neural-amp-modeler)"
          },
          {
            "Opção": "Site",
            "Detalhes": "[neuralampmodeler.com](https://www.neuralampmodeler.com)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "Nenhuma política encontrada no site"
          }
        ],
        "note": "Segundo o anúncio, o Gateway 1.1.2 corrige uma queda de desempenho de CPU em modelos A2."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**O plugin exige Windows 10 (64 bits) ou macOS 10.15 ou mais novo; não há mínimo de RAM publicado.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Sistema",
            "O que dizem as fontes": "Windows 10 (64 bits) ou mais novo, macOS 10.15 ou mais novo"
          },
          {
            "Item": "Hospedeiro",
            "O que dizem as fontes": "Uma DAW que carregue VST3 ou AudioUnit, ou o app independente"
          },
          {
            "Item": "Áudio",
            "O que dizem as fontes": "O comum é uma interface de áudio para a guitarra"
          },
          {
            "Item": "Placa de vídeo",
            "O que dizem as fontes": "Não é necessária para tocar modelos"
          },
          {
            "Item": "Treino",
            "O que dizem as fontes": "GPU NVIDIA opcional; Apple Silicon ou um notebook do Google Colab também servem"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**O desenvolvedor descreve estes recursos; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Modelos de amplificadores e pedais** em tempo real no plugin.",
          "**Biblioteca de modelos:** há modelos da comunidade em sites de terceiros como o TONE3000.",
          "**Slot de caixa:** o Gateway carrega uma resposta ao impulso .wav ou um arquivo .nam.",
          "**Modelos sequenciais** que encadeiam, por exemplo, amplificador e caixa.",
          "**Ferramentas de treino:** um treinador local com interface e um notebook do Colab.",
          "**Modelos A2**, o projeto mais novo, com menor uso de CPU segundo o desenvolvedor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Os modelos rodam no plugin no seu computador, então o sinal da guitarra é processado localmente.** As fontes lidas não têm política de privacidade nem declaração sobre uso de rede.",
          "Treinar no Google Colab envia suas gravações ao serviço do Google; o treinador local mantém o trabalho na sua máquina."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Fidelidade e latência.** Nenhum teste independente foi lido, e o PromptQuorum não fez nenhum.",
          "**Formatos e código do Gateway.** A página de download lida não lista formatos, e não achamos repositório do Gateway.",
          "**Assinatura dos instaladores.** Não informada nas fontes.",
          "**Responsável legal.** Não encontramos aviso legal nem termos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[iZotope Ozone](/pt/power-local-llm/izotope-ozone-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Suíte de masterização; não modela amplificadores de guitarra"
          },
          {
            "App": "[sonible smart:EQ](/pt/power-local-llm/sonible-smarteq-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Equalizador adaptativo; não modela amplificadores de guitarra"
          },
          {
            "App": "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Separação de voz e faixas; não modela amplificadores"
          }
        ],
        "note": "Nenhum deles é um simulador de amplificador; são outras ferramentas de áudio local do nosso diretório, para contexto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Neural Amp Modeler é grátis?",
            "a": "Sim. O código do plugin é MIT e o Gateway é oferecido de graça, com doações."
          },
          {
            "q": "Funciona no Linux?",
            "a": "Não com o plugin oficial. O README indica um plugin LV2 de terceiros."
          },
          {
            "q": "Preciso de GPU?",
            "a": "Não para tocar modelos. Segundo a documentação do treinador, a GPU é só uma opção para treinar mais rápido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Neural Amp Modeler dá a guitarristas um jeito gratuito de tocar e treinar modelos neurais de amplificador, com desenvolvimento ativo no fim de 2026. O atrito está em escolher o download: o Gateway no site, via Google Drive, ou o plugin aberto no GitHub. Serve a quem já usa interface de áudio e DAW; quem quer o código publicado do instalador deve pegar a versão do GitHub."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[NAM website](https://www.neuralampmodeler.com) — descrição do produto, lida em 25 de dezembro de 2026.",
          "[Gateway download page](https://www.neuralampmodeler.com/gateway) — links dos instaladores de Windows e macOS, lidos em 25 de dezembro de 2026.",
          "[Gateway v1.1 announcement](https://www.neuralampmodeler.com/post/gateway-v1-1-is-released) — versão 1.1.2 e mudanças, atualizada em 11 de dezembro de 2026.",
          "[Plugin README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) — plataformas, formatos e arestas, lidos em 25 de dezembro de 2026.",
          "[Plugin release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) — arquivos da versão, 10 de dezembro de 2026.",
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — opções de treino, lidas em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do iZotope Ozone](/pt/power-local-llm/izotope-ozone-review) — masterização com aprendizado de máquina",
          "[Análise do sonible smart:EQ](/pt/power-local-llm/sonible-smarteq-review) — equalizador adaptativo",
          "[Análise do Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) — separação de faixas local e grátis",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modelerレビュー：ローカルAIアンプ",
    "seoTitle": "NAMはGatewayとオープン版のどちらを選ぶ？",
    "intro": "Neural Amp Modeler（NAM）は、ニューラルネットワークでギターアンプやペダルを再現する無料のオープンソースソフトで、PC上のプラグインで演奏します。最新版は2026年12月11日のGateway 1.1.2で、12月10日のプラグイン0.8.2がベースです。本稿は公式サイトとリポジトリをまとめたもので、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Neural Amp Modelerは無料のギターアンプ再現プラグインで、公式サイトのGatewayとGitHubのオープンソース版という2つのインストーラーがあります。違いを確認。",
    "twitterDescription": "Neural Amp Modelerは無料のギターアンプ再現プラグインで、公式サイトのGatewayとGitHubのオープンソース版という2つのインストーラーがあります。違いを確認。",
    "audience": "無料でアンプやエフェクターをPC上で再現したく、どれをダウンロードすべきか知りたいギタリストとベーシスト。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "neural amp modeler",
    "targetKeywords": [
      "neural amp modeler",
      "neural amp modeler レビュー",
      "nam gateway プラグイン",
      "無料 ギターアンプ シミュレーター",
      "nam vst3 ダウンロード",
      "neural amp modeler trainer"
    ],
    "leadAnswerBlock": "**Neural Amp Modelerは無料のローカルAIアンプ再現プラグインで、2種類のダウンロードがあります。** 公式サイトは同じ開発者のフォーク版Gatewayを、GitHubはオープンソース版を配布しています。",
    "quickAnswerTop": {
      "ja": {
        "question": "Neural Amp Modelerはどれをダウンロードすべきですか。",
        "answer": "開発者がサイトで案内しているのはGoogle Driveに置かれたGatewayです。オープンソース版はGitHubにmacOSとWindows用の配布物があります。Gatewayの公開ソースは見当たりませんでした。",
        "bullets": [
          "無料。寄付は任意。",
          "Windows 10（64ビット）以降とmacOS 10.15以降。",
          "学習済みのアンプやペダルのモデルを再生。",
          "自分のモデルも学習可能。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Neural Amp Modelerをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Neural Amp Modelerとは",
        "anchor": "what-is-neural-amp-modeler"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "not-verified"
      },
      {
        "label": "競合と代替手段",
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
            "text": "Neural Amp Modelerは、ニューラルネットワークでギターアンプやペダルの音をPCのプラグインで再現する無料ソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "プラグインにアンプのモデルを読み込み、オーディオインターフェース経由でギターをつなぐと再現した音が出ます。"
          }
        ],
        "items": [
          "プラグイン0.8.2（2026年12月10日）、Gateway 1.1.2（同12月11日）。",
          "プラグインのコードはMITライセンス。",
          "リポジトリの形式はVST3とAudioUnit、単体アプリもあります。",
          "Gatewayはモノラル入力で、ステレオのキャビネットモデルも読み込めます。",
          "Linuxは第三者による別のLV2プラグインがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "内容は2026年12月25日に確認した公式サイトとリポジトリによります。PromptQuorumは導入、実行、測定をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Neural Amp Modelerをインストールする前に",
        "content": "**インストーラーは2つあり、同じ製品ではありません。**",
        "items": [
          "Gateway：[ダウンロードページ](https://www.neuralampmodeler.com/gateway)はGoogle Drive上のWindows・macOS用ファイルへリンクします。プラグインの[README](https://github.com/sdatkinson/NeuralAmpModelerPlugin)はGatewayをリポジトリのフォークとしています。",
          "オープンソース版：[リリースv0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)にはmacOS用DMGとWindows用ZIPがあります。",
          "ソース：Gatewayの公開リポジトリは見当たりませんでした。",
          "既知の問題：READMEによると、専用グラフィックボードがあるWindowsで内蔵グラフィックを使うと、画面が出る前に落ちる場合があります。",
          "プライバシー：サイトにプライバシーポリシーは見当たりません。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはNAMを導入もテストもしていません。"
      },
      "overview": {
        "id": "what-is-neural-amp-modeler",
        "title": "Neural Amp Modelerとは",
        "content": [
          "**NAMは学習ツール、基本ライブラリ、モデルを再生するプラグインからなるオープンソース群です。** モデルは、特定のアンプ、ペダル、キャビネットの鳴り方を再現するニューラルネットワークです。",
          "開発者はSteven Atkinsonで、サイト下部にはAtkinson Advanced Modelingとあります。最新のモデル方式A2は2026年6月2日に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Gatewayは[neuralampmodeler.com](https://www.neuralampmodeler.com/gateway)、オープンソース版はGitHubから、どちらも無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Gateway",
            "内容": "[WindowsとmacOSのインストーラー](https://www.neuralampmodeler.com/gateway)"
          },
          {
            "項目": "オープンソース版",
            "内容": "[macOS用DMGとWindows用ZIP](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)"
          },
          {
            "項目": "Linux",
            "内容": "[第三者のLV2プラグイン](https://github.com/mikeoliphant/neural-amp-modeler-lv2)"
          },
          {
            "項目": "学習ツール",
            "内容": "[学習ツールのリポジトリ](https://github.com/sdatkinson/neural-amp-modeler)"
          },
          {
            "項目": "公式サイト",
            "内容": "[neuralampmodeler.com](https://www.neuralampmodeler.com)"
          },
          {
            "項目": "プライバシー",
            "内容": "サイトにポリシーは見当たりません"
          }
        ],
        "note": "告知によると、Gateway 1.1.2はA2モデルのCPU性能の低下を修正しています。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "content": [
          "**プラグインはWindows 10（64ビット）かmacOS 10.15以降が必要です。必要RAMは公開されていません。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "OS",
            "情報源の記載": "Windows 10（64ビット）以降、macOS 10.15以降"
          },
          {
            "項目": "ホスト",
            "情報源の記載": "VST3かAudioUnit対応のDAW、または単体アプリ"
          },
          {
            "項目": "オーディオ機器",
            "情報源の記載": "ギター入力にはオーディオインターフェースが一般的"
          },
          {
            "項目": "グラフィックボード",
            "情報源の記載": "再生には不要"
          },
          {
            "項目": "学習",
            "情報源の記載": "NVIDIA GPUは任意。Apple SiliconやGoogle Colabでも可能"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下は開発者の説明で、当サイトでは未テストです。**"
        ],
        "items": [
          "**アンプとペダルのモデル**をプラグインでリアルタイム再生。",
          "**モデル入手：**TONE3000など第三者サイトにコミュニティのモデルがあります。",
          "**キャビ枠：**Gatewayは.wavのインパルス応答か.namファイルを読み込みます。",
          "**直列モデル：**アンプとキャビなどを連結。",
          "**学習ツール：**ローカルのGUI学習ツールとGoogle Colabノート。",
          "**A2モデル：**開発者によるとCPU負荷の低い新方式。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**モデルはPC上のプラグイン内で動くため、ギター信号はローカルで処理されます。** 確認した情報源にはプライバシーポリシーも通信に関する記述もありません。",
          "Google Colabで学習すると録音がGoogleのサービスにアップロードされます。ローカルの学習ツールなら自分のPC内で完結します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信の確認もコードの監査もしていません。"
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "確認できなかったこと",
        "items": [
          "**再現度と遅延。**独立した測定は確認しておらず、当サイトも行っていません。",
          "**Gatewayの形式とソース。**確認したダウンロードページに形式の記載はなく、リポジトリもありません。",
          "**インストーラーの署名。**情報源に記載がありません。",
          "**運営者情報。**特定商取引表示や利用規約は見当たりません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替手段",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[iZotope Ozone](/ja/power-local-llm/izotope-ozone-review)",
            "対応環境": "Mac, Windows",
            "価格・ライセンス": "有料／非公開ソース",
            "主な違い": "マスタリング用プラグイン集。ギターアンプは再現しません"
          },
          {
            "アプリ": "[sonible smart:EQ](/ja/power-local-llm/sonible-smarteq-review)",
            "対応環境": "Mac, Windows",
            "価格・ライセンス": "有料／非公開ソース",
            "主な違い": "適応型イコライザー。ギターアンプは再現しません"
          },
          {
            "アプリ": "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料／MIT",
            "主な違い": "ボーカルとステムの分離。アンプ再現はしません"
          }
        ],
        "note": "いずれもアンプ再現ソフトではありません。参考として当サイトの一覧にある別のローカル音声ツールを挙げています。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Neural Amp Modelerは無料ですか。",
            "a": "はい。プラグインのコードはMITで、Gatewayも無料です。寄付を受け付けています。"
          },
          {
            "q": "Linuxで使えますか。",
            "a": "公式プラグインでは使えません。READMEは第三者のLV2プラグインを案内しています。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "再生には不要です。学習ツールの説明では、GPUは学習を速くする任意の手段です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Neural Amp Modelerは、ニューラルアンプモデルの演奏と学習を無料で始められ、2026年末も開発が活発です。迷いどころはダウンロード先で、Google DriveのGatewayかGitHubのオープンソース版かを選びます。オーディオインターフェースとDAWを使っている人に向き、インストーラーのソースも確認したい人はGitHub版が適しています。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[NAM website](https://www.neuralampmodeler.com) — 製品説明。2026年12月25日確認。",
          "[Gateway download page](https://www.neuralampmodeler.com/gateway) — WindowsとmacOSのインストーラーのリンク。2026年12月25日確認。",
          "[Gateway v1.1 announcement](https://www.neuralampmodeler.com/post/gateway-v1-1-is-released) — バージョン1.1.2と変更点。2026年12月11日更新。",
          "[Plugin README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) — 対応環境、形式、注意点。2026年12月25日確認。",
          "[Plugin release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) — 配布ファイル。2026年12月10日。",
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — 学習の方法。2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[iZotope Ozoneレビュー](/ja/power-local-llm/izotope-ozone-review) — 機械学習を使うマスタリング",
          "[sonible smart:EQレビュー](/ja/power-local-llm/sonible-smarteq-review) — 適応型EQプラグイン",
          "[Ultimate Vocal Removerレビュー](/ja/power-local-llm/ultimate-vocal-remover-review) — 無料のローカル音源分離",
          "[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの総覧"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler 评测：免费的本地 AI 音箱模拟",
    "seoTitle": "Neural Amp Modeler：Gateway 还是开源版",
    "intro": "Neural Amp Modeler（NAM）是免费开源软件，用神经网络模拟吉他音箱和单块效果器，通过电脑上的插件演奏。最新版本为 2026 年 12 月 11 日的 Gateway 1.1.2，基于 12 月 10 日的插件 0.8.2。本评测依据官网和代码仓库；PromptQuorum 未安装或测试过 NAM。",
    "metaDescription": "Neural Amp Modeler 是免费的吉他音箱模拟插件，有两个安装包：官网的 Gateway 与 GitHub 上的开源版本。下载前请先了解两者的区别和系统要求。",
    "twitterDescription": "Neural Amp Modeler 是免费的吉他音箱模拟插件，有两个安装包：官网的 Gateway 与 GitHub 上的开源版本。下载前请先了解两者的区别和系统要求。",
    "audience": "想在电脑上免费模拟音箱和效果器，并希望知道该下载哪一个版本的吉他手和贝斯手。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "neural amp modeler",
    "targetKeywords": [
      "neural amp modeler",
      "neural amp modeler 评测",
      "nam gateway 插件",
      "免费吉他音箱模拟插件",
      "nam vst3 下载",
      "neural amp modeler 训练"
    ],
    "leadAnswerBlock": "**Neural Amp Modeler 是免费的本地 AI 音箱模拟插件，有两种不同的下载版本。** 官网提供同一开发者的分支版 Gateway，GitHub 提供开源插件。",
    "quickAnswerTop": {
      "zh": {
        "question": "Neural Amp Modeler 该下载哪个版本？",
        "answer": "开发者在官网指向的是存放在 Google Drive 上的 Gateway。开源插件在 GitHub 上有自己的 macOS 和 Windows 文件。我们未找到 Gateway 的公开源码仓库。",
        "bullets": [
          "免费，捐赠自愿。",
          "支持 Windows 10（64 位）及以上和 macOS 10.15 及以上。",
          "播放已训练的音箱和效果器模型。",
          "可以训练自己的模型。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Neural Amp Modeler 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Neural Amp Modeler 是什么？",
        "anchor": "what-is-neural-amp-modeler"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "not-verified"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "Neural Amp Modeler 是免费软件，用神经网络在电脑插件中还原吉他音箱和效果器的声音。"
          },
          {
            "type": "plain-terms",
            "text": "在插件中载入音箱模型，通过音频接口接上吉他，即可听到模拟出的音色。"
          }
        ],
        "items": [
          "插件 0.8.2（2026 年 12 月 10 日）；Gateway 1.1.2（12 月 11 日）。",
          "插件代码为 MIT 许可。",
          "仓库中的格式为 VST3 和 AudioUnit，另有独立应用。",
          "Gateway 接收单声道吉他输入，可载入立体声箱体模型。",
          "Linux 由另一个第三方 LV2 插件支持。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上内容来自官网和代码仓库，读取日期为 2026 年 12 月 25 日。PromptQuorum 未安装、运行或测量该软件。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Neural Amp Modeler 之前",
        "content": "**有两个安装包，它们并不是同一产品。**",
        "items": [
          "Gateway：[下载页面](https://www.neuralampmodeler.com/gateway)链接到 Google Drive 上的 Windows 和 macOS 文件；插件的 [README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) 称 Gateway 是该仓库的分支。",
          "开源插件：其[发布版 v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) 提供 macOS 的 DMG 和 Windows 的 ZIP。",
          "源码：未找到 Gateway 的公开仓库。",
          "已知问题：README 称，在装有独立显卡但使用集成显卡的 Windows 上，可能在窗口出现前崩溃。",
          "隐私：官网未找到隐私政策。"
        ],
        "note": "读取于 2026 年 12 月 25 日；PromptQuorum 未安装或测试 NAM。"
      },
      "overview": {
        "id": "what-is-neural-amp-modeler",
        "title": "Neural Amp Modeler 是什么？",
        "content": [
          "**NAM 是一套开源工具：训练器、核心库和播放模型的插件。** 模型是一种神经网络，用来还原某个音箱、效果器或箱体的声音。",
          "开发者为 Steven Atkinson，官网页脚标注 Atkinson Advanced Modeling。最新的模型结构 A2 于 2026 年 6 月 2 日发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Gateway 可从 [neuralampmodeler.com](https://www.neuralampmodeler.com/gateway) 下载，开源插件可从 GitHub 下载，两者均免费。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "Gateway",
            "详情": "[Windows 和 macOS 安装包](https://www.neuralampmodeler.com/gateway)"
          },
          {
            "项目": "开源插件",
            "详情": "[macOS 的 DMG 和 Windows 的 ZIP](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)"
          },
          {
            "项目": "Linux",
            "详情": "[第三方 LV2 插件](https://github.com/mikeoliphant/neural-amp-modeler-lv2)"
          },
          {
            "项目": "训练器",
            "详情": "[训练器仓库](https://github.com/sdatkinson/neural-amp-modeler)"
          },
          {
            "项目": "官网",
            "详情": "[neuralampmodeler.com](https://www.neuralampmodeler.com)"
          },
          {
            "项目": "隐私政策",
            "详情": "官网未找到"
          }
        ],
        "note": "公告称 Gateway 1.1.2 修复了 A2 模型的 CPU 性能回退。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "content": [
          "**插件需要 Windows 10（64 位）或 macOS 10.15 及以上；未公布内存要求。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "操作系统",
            "来源说明": "Windows 10（64 位）及以上，macOS 10.15 及以上"
          },
          {
            "项目": "宿主",
            "来源说明": "支持 VST3 或 AudioUnit 的 DAW，或独立应用"
          },
          {
            "项目": "音频硬件",
            "来源说明": "通常用音频接口接入吉他信号"
          },
          {
            "项目": "显卡",
            "来源说明": "播放模型不需要"
          },
          {
            "项目": "训练",
            "来源说明": "NVIDIA GPU 可选；Apple 芯片或 Google Colab 也可"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**以下功能为开发者描述，本站均未测试。**"
        ],
        "items": [
          "**音箱和效果器模型：**在插件中实时演奏。",
          "**模型来源：**社区模型可在 TONE3000 等第三方网站找到。",
          "**箱体插槽：**Gateway 可载入 .wav 脉冲响应或 .nam 文件。",
          "**串联模型：**例如把音箱和箱体串在一起。",
          "**训练工具：**本地图形训练器和 Google Colab 笔记本。",
          "**A2 模型：**开发者称 CPU 占用更低的新结构。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**模型在电脑上的插件内运行，因此吉他信号在本地处理。** 所读资料中没有隐私政策，也没有关于联网的说明。",
          "在 Google Colab 上训练会把录音上传到 Google 的服务；本地训练器则在自己的电脑上完成。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "我们无法核实的内容",
        "items": [
          "**还原度与延迟。**未阅读到独立评测，本站也未做过。",
          "**Gateway 的格式与源码。**所读下载页未列出插件格式，也未找到 Gateway 仓库。",
          "**安装包签名。**资料未说明。",
          "**运营主体。**未找到法律声明或使用条款。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类产品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[iZotope Ozone](/zh/power-local-llm/izotope-ozone-review)",
            "平台": "Mac, Windows",
            "价格／许可证": "付费／闭源",
            "主要区别": "母带处理插件套装；不模拟吉他音箱"
          },
          {
            "应用": "[sonible smart:EQ](/zh/power-local-llm/sonible-smarteq-review)",
            "平台": "Mac, Windows",
            "价格／许可证": "付费／闭源",
            "主要区别": "自适应均衡器插件；不模拟吉他音箱"
          },
          {
            "应用": "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "人声与分轨分离；不模拟音箱"
          }
        ],
        "note": "它们都不是音箱模拟器，只是本站目录中的其他本地音频工具，仅供参考。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Neural Amp Modeler 免费吗？",
            "a": "免费。插件代码为 MIT 许可，Gateway 免费提供，接受捐赠。"
          },
          {
            "q": "能在 Linux 上用吗？",
            "a": "官方插件不支持。README 指向一个第三方 LV2 插件。"
          },
          {
            "q": "需要 GPU 吗？",
            "a": "播放模型不需要。训练器文档称 GPU 只是加快训练的可选项。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Neural Amp Modeler 让吉他手免费演奏和训练神经网络音箱模型，2026 年底仍在活跃开发。麻烦在于选择下载来源：官网经 Google Drive 提供的 Gateway，或 GitHub 上的开源插件。适合已在使用音频接口和 DAW 的乐手；需要安装包对应公开源码的人，应选 GitHub 版本。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[NAM website](https://www.neuralampmodeler.com) — 产品介绍，读取于 2026 年 12 月 25 日。",
          "[Gateway download page](https://www.neuralampmodeler.com/gateway) — Windows 和 macOS 安装包链接，读取于 2026 年 12 月 25 日。",
          "[Gateway v1.1 announcement](https://www.neuralampmodeler.com/post/gateway-v1-1-is-released) — 版本 1.1.2 及改动，2026 年 12 月 11 日更新。",
          "[Plugin README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) — 平台、格式与已知问题，读取于 2026 年 12 月 25 日。",
          "[Plugin release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) — 发布文件，2026 年 12 月 10 日。",
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — 训练方式，读取于 2026 年 12 月 25 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[iZotope Ozone 评测](/zh/power-local-llm/izotope-ozone-review) — 运用机器学习的母带处理",
          "[sonible smart:EQ 评测](/zh/power-local-llm/sonible-smarteq-review) — 自适应均衡插件",
          "[Ultimate Vocal Remover 评测](/zh/power-local-llm/ultimate-vocal-remover-review) — 免费的本地分轨工具",
          "[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Neural Amp Modeler: مضخم بذكاء اصطناعي محلي",
    "seoTitle": "Neural Amp Modeler: ‏Gateway أم الإضافة مفتوحة المصدر؟",
    "intro": "Neural Amp Modeler ‏(NAM) برنامج مجاني مفتوح المصدر يحاكي مضخمات الغيتار ودواساته بالشبكات العصبية عبر إضافة على حاسوبك. أحدث الإصدارات: Gateway 1.1.2 بتاريخ 11 ديسمبر 2026، وهو مبني على الإضافة 0.8.2 بتاريخ 10 ديسمبر 2026. تنقل هذه المراجعة ما في الموقع والمستودعات الرسمية؛ لم يثبّت PromptQuorum البرنامج ولم يختبره.",
    "metaDescription": "Neural Amp Modeler إضافة مجانية لمحاكاة مضخمات الغيتار بمثبّتين: Gateway من الموقع ونسخة مفتوحة المصدر على GitHub. قارن بينهما.",
    "twitterDescription": "Neural Amp Modeler إضافة مجانية لمحاكاة مضخمات الغيتار بمثبّتين: Gateway من الموقع ونسخة مفتوحة المصدر على GitHub. قارن بينهما.",
    "audience": "عازفو الغيتار والباص الذين يريدون محاكاة المضخمات والدواسات مجاناً على الحاسوب ومعرفة أي تنزيل يختارون.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "neural amp modeler",
    "targetKeywords": [
      "neural amp modeler",
      "مراجعة neural amp modeler",
      "إضافة nam gateway",
      "إضافة مضخم غيتار مجانية",
      "تنزيل nam vst3",
      "neural amp modeler trainer"
    ],
    "leadAnswerBlock": "**Neural Amp Modeler إضافة مجانية لمحاكاة المضخمات بذكاء اصطناعي محلي تأتي بتنزيلين مختلفين.** يقدّم الموقع Gateway، وهي تفريعة من المطوّر نفسه، ويحمل GitHub الإضافة مفتوحة المصدر.",
    "quickAnswerTop": {
      "ar": {
        "question": "أي تنزيل من Neural Amp Modeler تختار؟",
        "answer": "Gateway هو المثبّت الذي يشير إليه المطوّر في الموقع وتستضيفه Google Drive. للإضافة المفتوحة ملفاتها الخاصة لـ macOS وWindows على GitHub. لم نجد مستودع شيفرة عاماً لـ Gateway.",
        "bullets": [
          "مجاني، والتبرع اختياري.",
          "Windows 10 (64 بت) أو أحدث وmacOS 10.15 أو أحدث.",
          "يشغّل نماذج مدرّبة للمضخمات والدواسات.",
          "يمكنك تدريب نماذجك."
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
        "label": "قبل تثبيت Neural Amp Modeler",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Neural Amp Modeler؟",
        "anchor": "what-is-neural-amp-modeler"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "ميزات أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "not-verified"
      },
      {
        "label": "المنافسون والبدائل",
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
            "text": "Neural Amp Modeler برنامج مجاني يعيد بالشبكات العصبية صوت مضخمات الغيتار ودواساته في إضافة على حاسوبك."
          },
          {
            "type": "plain-terms",
            "text": "تحمّل نموذج مضخم في الإضافة وتوصل الغيتار عبر واجهة صوتية فتسمع النغمة المحاكاة."
          }
        ],
        "items": [
          "الإضافة 0.8.2 (10 ديسمبر 2026) وGateway 1.1.2 (11 ديسمبر 2026).",
          "شيفرة الإضافة برخصة MIT.",
          "صيغ المستودع: VST3 وAudioUnit مع تطبيق مستقل.",
          "يأخذ Gateway دخل غيتار أحادياً ويحمّل نماذج صناديق ستيريو.",
          "لنظام Linux إضافة LV2 منفصلة من طرف ثالث."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "كل ما هنا من الموقع والمستودعات بتاريخ 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يشغّله ولم يقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Neural Amp Modeler",
        "content": "**هناك مثبّتان، وليسا المنتج نفسه.**",
        "items": [
          "Gateway: تربط [صفحة التنزيل](https://www.neuralampmodeler.com/gateway) بملفات Windows وmacOS على Google Drive، ويصف ملف [README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) للإضافة Gateway بأنها تفريعة من المستودع.",
          "الإضافة المفتوحة: يحوي [الإصدار v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) ملف DMG لـ macOS وملف ZIP لـ Windows.",
          "الشيفرة: لم نجد مستودعاً عاماً لـ Gateway.",
          "مشكلة معروفة: يذكر README أن تعطلاً قبل ظهور النافذة قد يحدث على Windows مع بطاقة رسوميات مستقلة حين تُستخدم الرسوميات المدمجة.",
          "الخصوصية: لم نجد سياسة خصوصية في الموقع."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum البرنامج ولم يختبره."
      },
      "overview": {
        "id": "what-is-neural-amp-modeler",
        "title": "ما هو Neural Amp Modeler؟",
        "content": [
          "**NAM مجموعة أدوات مفتوحة المصدر: أداة تدريب ومكتبة أساسية وإضافة تشغّل النماذج.** النموذج شبكة عصبية تحاكي صوت مضخم أو دواسة أو صندوق سماعات بعينه.",
          "يطوّره Steven Atkinson، ويذكر تذييل الموقع Atkinson Advanced Modeling. صدر أحدث تصميم للنماذج، A2، في 2 يونيو 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل Gateway من [neuralampmodeler.com](https://www.neuralampmodeler.com/gateway) أو الإضافة المفتوحة من GitHub، وكلاهما مجاني.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "Gateway",
            "التفاصيل": "[مثبّتات Windows وmacOS](https://www.neuralampmodeler.com/gateway)"
          },
          {
            "الخيار": "الإضافة المفتوحة",
            "التفاصيل": "[ملف DMG لـ macOS وZIP لـ Windows](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)"
          },
          {
            "الخيار": "Linux",
            "التفاصيل": "[إضافة LV2 من طرف ثالث](https://github.com/mikeoliphant/neural-amp-modeler-lv2)"
          },
          {
            "الخيار": "أداة التدريب",
            "التفاصيل": "[مستودع أداة التدريب](https://github.com/sdatkinson/neural-amp-modeler)"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[neuralampmodeler.com](https://www.neuralampmodeler.com)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "لم نجد سياسة في الموقع"
          }
        ],
        "note": "بحسب الإعلان، يصلح Gateway 1.1.2 تراجعاً في أداء المعالج في نماذج A2."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**تحتاج الإضافة إلى Windows 10 (64 بت) أو macOS 10.15 أو أحدث، ولم يُنشر حد للذاكرة.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Windows 10 (64 بت) أو أحدث، macOS 10.15 أو أحدث"
          },
          {
            "البند": "البرنامج المضيف",
            "ما تقوله المصادر": "محطة صوتية تدعم VST3 أو AudioUnit، أو التطبيق المستقل"
          },
          {
            "البند": "العتاد الصوتي",
            "ما تقوله المصادر": "الإعداد المعتاد واجهة صوتية لإشارة الغيتار"
          },
          {
            "البند": "بطاقة الرسوميات",
            "ما تقوله المصادر": "غير مطلوبة لتشغيل النماذج"
          },
          {
            "البند": "التدريب",
            "ما تقوله المصادر": "معالج NVIDIA اختياري، ويمكن أيضاً Apple Silicon أو دفتر Google Colab"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات أكدتها المصادر",
        "content": [
          "**هذه الميزات بحسب وصف المطوّر، ولم تُختبر هنا.**"
        ],
        "items": [
          "**نماذج المضخمات والدواسات** تعمل آنياً داخل الإضافة.",
          "**مكتبة النماذج:** نماذج المجتمع في مواقع خارجية مثل TONE3000.",
          "**خانة الصندوق:** يحمّل Gateway استجابة نبضية .wav أو ملف .nam.",
          "**نماذج متسلسلة** تربط مثلاً المضخم بالصندوق.",
          "**أدوات التدريب:** أداة محلية بواجهة رسومية ودفتر Colab.",
          "**نماذج A2**، التصميم الأحدث الأقل استهلاكاً للمعالج بحسب المطوّر."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تعمل النماذج داخل الإضافة على حاسوبك، فتُعالَج إشارة الغيتار محلياً.** لا تتضمن المصادر المقروءة سياسة خصوصية ولا بياناً عن استخدام الشبكة.",
          "التدريب على Google Colab يرفع تسجيلاتك إلى خدمة Google، أما أداة التدريب المحلية فتبقي العمل على جهازك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يفحص PromptQuorum حركة الشبكة ولم يدقق الشيفرة."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**دقة الصوت والتأخير.** لم نقرأ اختباراً مستقلاً ولم يجرِ PromptQuorum اختباراً.",
          "**صيغ Gateway وشيفرته.** لا تذكر صفحة التنزيل الصيغ، ولم نجد مستودعاً لـ Gateway.",
          "**توقيع المثبّتات.** غير مذكور في المصادر.",
          "**الجهة المشغّلة قانونياً.** لم نجد بياناً قانونياً أو شروط استخدام."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[iZotope Ozone](/ar/power-local-llm/izotope-ozone-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الأساسي": "حزمة إضافات للماسترينغ؛ لا تحاكي مضخمات الغيتار"
          },
          {
            "التطبيق": "[sonible smart:EQ](/ar/power-local-llm/sonible-smarteq-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الأساسي": "معادل صوت تكيفي؛ لا يحاكي مضخمات الغيتار"
          },
          {
            "التطبيق": "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "فصل الغناء والمسارات؛ لا يحاكي المضخمات"
          }
        ],
        "note": "ليس أي منها محاكي مضخمات؛ إنها أدوات صوت محلية أخرى في دليلنا ذُكرت للسياق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Neural Amp Modeler مجاني؟",
            "a": "نعم. شيفرة الإضافة برخصة MIT ويُقدَّم Gateway دون مقابل، مع قبول التبرعات."
          },
          {
            "q": "هل يعمل على Linux؟",
            "a": "ليس بالإضافة الرسمية. يشير README إلى إضافة LV2 من طرف ثالث."
          },
          {
            "q": "هل أحتاج إلى معالج رسومي؟",
            "a": "ليس لتشغيل النماذج. بحسب توثيق أداة التدريب، المعالج الرسومي خيار لتسريع التدريب فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يمنح Neural Amp Modeler عازفي الغيتار طريقة مجانية لعزف نماذج المضخمات العصبية وتدريبها، وكان تطويره نشطاً في أواخر 2026. العقبة هي اختيار التنزيل: Gateway من الموقع عبر Google Drive أو الإضافة المفتوحة من GitHub. يناسب من يستخدم واجهة صوتية ومحطة عمل صوتية، ومن يريد شيفرة منشورة للمثبّت فليأخذ نسخة GitHub."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[NAM website](https://www.neuralampmodeler.com) — وصف المنتج، قُرئ في 25 ديسمبر 2026.",
          "[Gateway download page](https://www.neuralampmodeler.com/gateway) — روابط مثبّتات Windows وmacOS، قُرئت في 25 ديسمبر 2026.",
          "[Gateway v1.1 announcement](https://www.neuralampmodeler.com/post/gateway-v1-1-is-released) — الإصدار 1.1.2 والتغييرات، حُدّث في 11 ديسمبر 2026.",
          "[Plugin README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) — المنصات والصيغ والعيوب، قُرئت في 25 ديسمبر 2026.",
          "[Plugin release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) — ملفات الإصدار، 10 ديسمبر 2026.",
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — خيارات التدريب، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة iZotope Ozone](/ar/power-local-llm/izotope-ozone-review) — ماسترينغ بتعلم الآلة",
          "[مراجعة sonible smart:EQ](/ar/power-local-llm/sonible-smarteq-review) — معادل صوت تكيفي",
          "[مراجعة Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) — فصل مسارات محلي ومجاني",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler 리뷰: 로컬 AI 앰프 플러그인",
    "seoTitle": "Neural Amp Modeler: Gateway와 오픈소스 중 선택",
    "intro": "Neural Amp Modeler(NAM)는 신경망으로 기타 앰프와 페달을 모델링하는 무료 오픈소스 소프트웨어로, 컴퓨터의 플러그인으로 연주합니다. 최신 버전은 2026년 12월 11일의 Gateway 1.1.2이며 12월 10일의 플러그인 0.8.2를 기반으로 합니다. 이 리뷰는 공식 사이트와 저장소를 정리한 것이며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Neural Amp Modeler는 무료 기타 앰프 모델링 플러그인으로, 공식 사이트의 Gateway와 GitHub의 오픈소스 버전 두 설치 파일이 있습니다. 차이를 확인하세요.",
    "twitterDescription": "Neural Amp Modeler는 무료 기타 앰프 모델링 플러그인으로, 공식 사이트의 Gateway와 GitHub의 오픈소스 버전 두 설치 파일이 있습니다. 차이를 확인하세요.",
    "audience": "컴퓨터에서 앰프와 페달을 무료로 재현하고 어떤 파일을 받아야 할지 알고 싶은 기타·베이스 연주자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "neural amp modeler",
    "targetKeywords": [
      "neural amp modeler",
      "neural amp modeler 리뷰",
      "nam gateway 플러그인",
      "무료 기타 앰프 시뮬레이터",
      "nam vst3 다운로드",
      "neural amp modeler trainer"
    ],
    "leadAnswerBlock": "**Neural Amp Modeler는 두 가지 다운로드로 제공되는 무료 로컬 AI 앰프 모델링 플러그인입니다.** 사이트는 같은 개발자의 포크인 Gateway를, GitHub는 오픈소스 플러그인을 제공합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Neural Amp Modeler는 어떤 것을 받아야 하나요?",
        "answer": "개발자가 사이트에서 안내하는 것은 Google Drive에 올려 둔 Gateway입니다. 오픈소스 플러그인은 GitHub에 macOS와 Windows 파일이 따로 있습니다. Gateway의 공개 소스 저장소는 찾지 못했습니다.",
        "bullets": [
          "무료이며 기부는 선택입니다.",
          "Windows 10(64비트) 이상, macOS 10.15 이상.",
          "학습된 앰프·페달 모델을 재생합니다.",
          "직접 모델을 학습할 수 있습니다."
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
        "label": "Neural Amp Modeler 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Neural Amp Modeler란?",
        "anchor": "what-is-neural-amp-modeler"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 점",
        "anchor": "not-verified"
      },
      {
        "label": "경쟁 도구와 대안",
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
        "label": "관련 글",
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
            "text": "Neural Amp Modeler는 신경망으로 기타 앰프와 페달의 소리를 컴퓨터 플러그인에서 재현하는 무료 소프트웨어입니다."
          },
          {
            "type": "plain-terms",
            "text": "플러그인에 앰프 모델을 불러오고 오디오 인터페이스로 기타를 연결하면 모델링된 음색이 들립니다."
          }
        ],
        "items": [
          "플러그인 0.8.2(2026년 12월 10일), Gateway 1.1.2(12월 11일).",
          "플러그인 코드는 MIT 라이선스입니다.",
          "저장소의 형식은 VST3와 AudioUnit이며 단독 실행 앱도 있습니다.",
          "Gateway는 모노 기타 입력을 받고 스테레오 캐비닛 모델을 불러옵니다.",
          "Linux는 별도의 서드파티 LV2 플러그인이 담당합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "모든 내용은 2026년 12월 25일에 읽은 공식 사이트와 저장소에 근거합니다. PromptQuorum은 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Neural Amp Modeler 설치 전에",
        "content": "**설치 파일은 두 가지이며 같은 제품이 아닙니다.**",
        "items": [
          "Gateway: [다운로드 페이지](https://www.neuralampmodeler.com/gateway)는 Google Drive의 Windows·macOS 파일로 연결하며, 플러그인 [README](https://github.com/sdatkinson/NeuralAmpModelerPlugin)는 Gateway를 저장소의 포크라고 설명합니다.",
          "오픈소스 플러그인: [릴리스 v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)에는 macOS용 DMG와 Windows용 ZIP이 있습니다.",
          "소스: Gateway의 공개 저장소는 찾지 못했습니다.",
          "알려진 문제: README에 따르면 전용 그래픽 카드가 있는 Windows에서 내장 그래픽을 쓰면 창이 뜨기 전에 종료될 수 있습니다.",
          "개인정보: 사이트에서 개인정보 처리방침을 찾지 못했습니다."
        ],
        "note": "2026년 12월 25일에 확인. PromptQuorum은 NAM을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-neural-amp-modeler",
        "title": "Neural Amp Modeler란?",
        "content": [
          "**NAM은 학습 도구, 핵심 라이브러리, 모델을 재생하는 플러그인으로 이루어진 오픈소스 도구 모음입니다.** 모델은 특정 앰프, 페달, 캐비닛의 소리를 재현하는 신경망입니다.",
          "개발자는 Steven Atkinson이며 사이트 하단에 Atkinson Advanced Modeling이 표기되어 있습니다. 최신 모델 구조 A2는 2026년 6월 2일에 공개되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Gateway는 [neuralampmodeler.com](https://www.neuralampmodeler.com/gateway)에서, 오픈소스 플러그인은 GitHub에서 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Gateway",
            "내용": "[Windows·macOS 설치 파일](https://www.neuralampmodeler.com/gateway)"
          },
          {
            "항목": "오픈소스 플러그인",
            "내용": "[macOS DMG와 Windows ZIP](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2)"
          },
          {
            "항목": "Linux",
            "내용": "[서드파티 LV2 플러그인](https://github.com/mikeoliphant/neural-amp-modeler-lv2)"
          },
          {
            "항목": "학습 도구",
            "내용": "[학습 도구 저장소](https://github.com/sdatkinson/neural-amp-modeler)"
          },
          {
            "항목": "웹사이트",
            "내용": "[neuralampmodeler.com](https://www.neuralampmodeler.com)"
          },
          {
            "항목": "개인정보",
            "내용": "사이트에서 방침을 찾지 못함"
          }
        ],
        "note": "공지에 따르면 Gateway 1.1.2는 A2 모델의 CPU 성능 저하를 고쳤습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "content": [
          "**플러그인은 Windows 10(64비트) 또는 macOS 10.15 이상이 필요하며 RAM 수치는 공개되어 있지 않습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "운영체제",
            "출처의 설명": "Windows 10(64비트) 이상, macOS 10.15 이상"
          },
          {
            "항목": "호스트",
            "출처의 설명": "VST3 또는 AudioUnit을 지원하는 DAW, 또는 단독 앱"
          },
          {
            "항목": "오디오 장비",
            "출처의 설명": "기타 신호에는 보통 오디오 인터페이스를 사용"
          },
          {
            "항목": "그래픽 카드",
            "출처의 설명": "모델 재생에는 불필요"
          },
          {
            "항목": "학습",
            "출처의 설명": "NVIDIA GPU는 선택; Apple Silicon이나 Google Colab도 가능"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 기능은 개발자의 설명이며 여기서 테스트하지 않았습니다.**"
        ],
        "items": [
          "**앰프·페달 모델**을 플러그인에서 실시간 연주.",
          "**모델 라이브러리:** TONE3000 같은 외부 사이트에 커뮤니티 모델이 있습니다.",
          "**캐비닛 슬롯:** Gateway는 .wav 임펄스 응답이나 .nam 파일을 불러옵니다.",
          "**순차 모델:** 앰프와 캐비닛 등을 연결.",
          "**학습 도구:** 로컬 그래픽 학습기와 Google Colab 노트북.",
          "**A2 모델:** 개발자에 따르면 CPU 사용이 적은 새 구조."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**모델은 컴퓨터의 플러그인 안에서 실행되므로 기타 신호는 로컬에서 처리됩니다.** 확인한 자료에는 개인정보 처리방침이나 네트워크 사용에 대한 설명이 없습니다.",
          "Google Colab에서 학습하면 녹음이 Google 서비스에 업로드되며, 로컬 학습기는 작업이 내 컴퓨터에 남습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 점검하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "확인하지 못한 점",
        "items": [
          "**재현 정확도와 지연.** 독립적인 벤치마크를 읽지 못했고 PromptQuorum도 실시하지 않았습니다.",
          "**Gateway의 형식과 소스.** 확인한 다운로드 페이지에는 형식이 없고 저장소도 찾지 못했습니다.",
          "**설치 파일 서명.** 자료에 언급이 없습니다.",
          "**법적 운영 주체.** 법적 고지나 이용 약관을 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[iZotope Ozone](/ko/power-local-llm/izotope-ozone-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "주요 차이": "마스터링 플러그인 모음; 기타 앰프는 모델링하지 않음"
          },
          {
            "앱": "[sonible smart:EQ](/ko/power-local-llm/sonible-smarteq-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "주요 차이": "적응형 이퀄라이저; 기타 앰프는 모델링하지 않음"
          },
          {
            "앱": "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "보컬·스템 분리; 앰프 모델링은 없음"
          }
        ],
        "note": "모두 앰프 모델러가 아니며, 참고용으로 디렉터리에 있는 다른 로컬 오디오 도구를 적었습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Neural Amp Modeler는 무료인가요?",
            "a": "네. 플러그인 코드는 MIT이며 Gateway도 무료로 제공되고 기부를 받습니다."
          },
          {
            "q": "Linux에서 작동하나요?",
            "a": "공식 플러그인은 아닙니다. README는 서드파티 LV2 플러그인을 안내합니다."
          },
          {
            "q": "GPU가 필요한가요?",
            "a": "모델 재생에는 필요 없습니다. 학습 도구 문서에 따르면 GPU는 학습을 빠르게 하는 선택 사항입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Neural Amp Modeler는 신경망 앰프 모델을 무료로 연주하고 학습할 수 있게 하며 2026년 말에도 활발히 개발되었습니다. 번거로운 점은 다운로드 선택으로, Google Drive의 Gateway와 GitHub의 오픈소스 플러그인 중 골라야 합니다. 오디오 인터페이스와 DAW를 쓰는 연주자에게 맞으며, 설치 파일의 공개 소스가 필요하면 GitHub 버전을 받으세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[NAM website](https://www.neuralampmodeler.com) — 제품 설명, 2026년 12월 25일 확인.",
          "[Gateway download page](https://www.neuralampmodeler.com/gateway) — Windows·macOS 설치 파일 링크, 2026년 12월 25일 확인.",
          "[Gateway v1.1 announcement](https://www.neuralampmodeler.com/post/gateway-v1-1-is-released) — 버전 1.1.2와 변경 사항, 2026년 12월 11일 갱신.",
          "[Plugin README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) — 플랫폼, 형식, 한계, 2026년 12월 25일 확인.",
          "[Plugin release v0.8.2](https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2) — 릴리스 파일, 2026년 12월 10일.",
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — 학습 방법, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[iZotope Ozone 리뷰](/ko/power-local-llm/izotope-ozone-review) — 머신러닝 기반 마스터링",
          "[sonible smart:EQ 리뷰](/ko/power-local-llm/sonible-smarteq-review) — 적응형 EQ 플러그인",
          "[Ultimate Vocal Remover 리뷰](/ko/power-local-llm/ultimate-vocal-remover-review) — 무료 로컬 음원 분리",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  },
}
