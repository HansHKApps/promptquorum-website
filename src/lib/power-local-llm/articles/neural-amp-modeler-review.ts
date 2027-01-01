// Neural Amp Modeler Review: free neural guitar amp and pedal modeling plugin
// Slug: neural-amp-modeler-review
// Sources (all read 2026-12-25, no hands-on testing): neuralampmodeler.com (home, gateway, users, A2 and Gateway v1.1 posts),
// github.com/sdatkinson/NeuralAmpModelerPlugin (README, release v0.8.2), github.com/sdatkinson/neural-amp-modeler. No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://www.neuralampmodeler.com",
    "nugget": {
      "angle": "model your own amp for free",
      "fact": "The NAM trainer builds a model of your own amp or pedal from a reamped test file, locally with a graphical trainer; the project is free and open source.",
      "sourceUrl": "https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler Review: Model Your Own Amp for Free",
    "seoTitle": "Neural Amp Modeler Review: Free Gateway Amp Plugin",
    "intro": "Neural Amp Modeler (NAM) is free, open-source software that uses neural networks to model guitar amps and pedals, played through a plugin on your computer. Latest releases: Gateway 1.1.2 on 11 December 2026, based on the plugin version 0.8.2 of 10 December 2026.",
    "metaDescription": "Neural Amp Modeler is worth a try: free, open-source amp modeling. Train a model of your own amp or pedal and play it in the Gateway plugin.",
    "twitterDescription": "Neural Amp Modeler is worth a try: free, open-source amp modeling. Train a model of your own amp or pedal and play it in the Gateway plugin.",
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
    "leadAnswerBlock": "**Neural Amp Modeler lets you make a free AI model of your own amp or pedal: reamp one test file and its local trainer does the rest.** To just play tones, load community models in Gateway, the developer’s free plugin for Windows and macOS.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Neural Amp Modeler worth it?",
        "answer": "Yes if you want amp tones without paying: the software is free and open source, and you can train models of your own gear at home. Gateway plays all open-source NAM file types, including the newer A2 design, which the developer says uses less CPU.",
        "bullets": [
          "Free, with optional donations.",
          "Windows 10 (64-bit) or later and macOS 10.15 or later.",
          "Plays trained models of amps, pedals and cabinets.",
          "Local graphical trainer for your own gear."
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
        "label": "How to Set Up Neural Amp Modeler",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
        ]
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
      "setup": {
        "id": "setup",
        "title": "How to Set Up Neural Amp Modeler",
        "content": [
          "**Playing takes a few minutes; training your own model needs Python on your computer.**"
        ],
        "numberedItems": [
          "Download the Gateway installer for Windows or macOS from the [Gateway page](https://www.neuralampmodeler.com/gateway) and install it.",
          "Open the standalone app, or load the VST3 or AudioUnit plugin in your DAW.",
          "Connect your guitar through an audio interface.",
          "Load a model file (.nam) and, if you use one, a cabinet file in the cab slot.",
          "To train your own: install Miniconda, run `pip install neural-amp-modeler`, then type `nam`."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Task",
          "Where it runs"
        ],
        "rows": [
          {
            "Task": "Playing a .nam model",
            "Where it runs": "In the plugin or app on your computer"
          },
          {
            "Task": "Training with the graphical trainer (`nam`)",
            "Where it runs": "On your computer; NVIDIA GPU or Apple Silicon can speed it up"
          },
          {
            "Task": "Training in Google Colab",
            "Where it runs": "On Google’s servers, with your uploaded audio"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Practice rig:** standalone app, one amp model, one cabinet file.",
          "**Recording:** plugin in your DAW on the dry guitar track, so you can swap the amp model later.",
          "**Capture your amp:** download the test file in the trainer, reamp it, render it, click Train."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Gateway supports all open-source NAM file types, including the newest A2 design, per the developer.**"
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Wrong format for training.** The trainer tutorial asks for 48 kHz, 24-bit, and a render of the same length as the input file.",
          "**Crash before the window opens on Windows.** The README says to set the app or DAW to use the dedicated graphics card.",
          "**Complex routing in the standalone.** The README says the plugin inside a DAW is the more reliable choice.",
          "**Looking for an official Linux build.** The README points to a third-party LV2 plugin."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Models run inside the plugin on your computer, so your guitar signal is processed locally.** The sources read here contain no privacy policy and no statement about network use.",
          "Training on Google Colab uploads your recordings to Google's service; the local trainer keeps the work on your machine."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Neural Amp Modeler vs AIDA-X and Guitarix",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[AIDA-X](https://github.com/AidaDSP/AIDA-X)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Open-source amp model player with a built-in cabinet loader; CLAP, LV2, VST2, VST3 and standalone. Its builds are unsigned, per the README."
          },
          {
            "App": "[Guitarix](https://guitarix.org)",
            "Platforms": "Linux",
            "Price / license": "Free",
            "Key difference": "Free virtual guitar amplifier for Linux with built-in effect modules, running on JACK."
          }
        ],
        "note": "Pick NAM to capture your own gear, AIDA-X for a player with Linux builds, Guitarix for a full Linux amp and effects rack."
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
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — training options, read 25 December 2026.",
          "[NAM trainer: GUI tutorial](https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html) — read 1 January 2027.",
          "[AIDA-X repository](https://github.com/AidaDSP/AIDA-X) — read 1 January 2027.",
          "[Guitarix](https://guitarix.org) — read 1 January 2027."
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
      "headline": "Neural Amp Modeler Review: Model Your Own Amp for Free",
      "description": "Neural Amp Modeler is worth a try: free, open-source amp modeling. Train a model of your own amp or pedal and play it in the Gateway plugin.",
      "url": "https://www.promptquorum.com/power-local-llm/neural-amp-modeler-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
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
          "name": "Neural Amp Modeler Review: Model Your Own Amp for Free",
          "item": "https://www.promptquorum.com/power-local-llm/neural-amp-modeler-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler Review: Eigenen Amp gratis modellieren",
    "seoTitle": "Neural Amp Modeler Review: Gratis-Amp-Plugin Gateway",
    "intro": "Neural Amp Modeler (NAM) ist kostenlose Open-Source-Software, die Gitarrenverstärker und Pedale mit neuronalen Netzen nachbildet und als Plugin am Rechner spielt. Neueste Versionen: Gateway 1.1.2 vom 11. Dezember 2026 auf Basis von Plugin 0.8.2 vom 10. Dezember 2026.",
    "metaDescription": "Neural Amp Modeler lohnt sich: kostenlose Open-Source-Ampsimulation. Trainieren Sie ein Modell Ihres Verstärkers und spielen Sie es in Gateway.",
    "twitterDescription": "Neural Amp Modeler lohnt sich: kostenlose Open-Source-Ampsimulation. Trainieren Sie ein Modell Ihres Verstärkers und spielen Sie es in Gateway.",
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
    "leadAnswerBlock": "**Mit Neural Amp Modeler erstellen Sie kostenlos ein KI-Modell Ihres eigenen Verstärkers oder Pedals: eine Testdatei reampen, den Rest erledigt der lokale Trainer.** Wer nur spielen will, lädt Community-Modelle in Gateway, das kostenlose Plugin des Entwicklers für Windows und macOS.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Neural Amp Modeler?",
        "answer": "Ja, wenn Sie Amp-Sounds ohne Kosten wollen: Die Software ist kostenlos und quelloffen, und Sie können Modelle Ihrer eigenen Geräte zu Hause trainieren. Gateway spielt alle offenen NAM-Dateitypen, auch die neuere A2-Bauart, die laut Entwickler weniger CPU braucht.",
        "bullets": [
          "Kostenlos, Spenden freiwillig.",
          "Windows 10 (64-Bit) oder neuer und macOS 10.15 oder neuer.",
          "Spielt trainierte Modelle von Verstärkern, Pedalen und Boxen.",
          "Lokaler Trainer mit Oberfläche für eigenes Equipment."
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
        "label": "Neural Amp Modeler einrichten",
        "anchor": "setup"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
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
        ]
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
      "setup": {
        "id": "setup",
        "title": "Neural Amp Modeler einrichten",
        "content": [
          "**Spielen geht in wenigen Minuten; für eigene Modelle brauchen Sie Python auf dem Rechner.**"
        ],
        "numberedItems": [
          "Den Gateway-Installer für Windows oder macOS von der [Gateway-Seite](https://www.neuralampmodeler.com/gateway) laden und installieren.",
          "Die eigenständige App öffnen oder das VST3- bzw. AudioUnit-Plugin in der DAW laden.",
          "Die Gitarre über ein Audio-Interface anschließen.",
          "Eine Modelldatei (.nam) laden und bei Bedarf eine Boxendatei in den Cab-Slot.",
          "Zum Trainieren: Miniconda installieren, `pip install neural-amp-modeler` ausführen und `nam` eingeben."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Aufgabe",
          "Wo sie läuft"
        ],
        "rows": [
          {
            "Aufgabe": "Ein .nam-Modell spielen",
            "Wo sie läuft": "Im Plugin oder in der App auf Ihrem Rechner"
          },
          {
            "Aufgabe": "Training mit dem grafischen Trainer (`nam`)",
            "Wo sie läuft": "Auf Ihrem Rechner; NVIDIA-GPU oder Apple Silicon können beschleunigen"
          },
          {
            "Aufgabe": "Training in Google Colab",
            "Wo sie läuft": "Auf Googles Servern, mit Ihren hochgeladenen Aufnahmen"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Üben:** eigenständige App, ein Amp-Modell, eine Boxendatei.",
          "**Aufnehmen:** Plugin in der DAW auf der trockenen Gitarrenspur, so lässt sich das Modell später tauschen.",
          "**Eigenen Amp erfassen:** Testdatei im Trainer laden, reampen, rendern, auf Train klicken."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Laut Entwickler unterstützt Gateway alle offenen NAM-Dateitypen, auch die neueste A2-Bauart.**"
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Falsches Format beim Training.** Die Anleitung verlangt 48 kHz, 24 Bit und einen Render in der Länge der Eingangsdatei.",
          "**Absturz unter Windows vor dem Fenster.** Laut README App oder DAW auf die eigene Grafikkarte einstellen.",
          "**Komplexes Routing in der Standalone-App.** Laut README ist das Plugin in einer DAW zuverlässiger.",
          "**Offizielle Linux-Version gesucht.** Das README verweist auf ein LV2-Plugin eines Drittanbieters."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Modelle laufen im Plugin auf Ihrem Rechner, das Gitarrensignal wird also lokal verarbeitet.** Die gelesenen Quellen enthalten weder eine Datenschutzerklärung noch Angaben zur Netzwerknutzung.",
          "Beim Training in Google Colab laden Sie Ihre Aufnahmen zu Googles Dienst hoch; der lokale Trainer bleibt auf Ihrem Rechner."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Neural Amp Modeler vs. AIDA-X und Guitarix",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[AIDA-X](https://github.com/AidaDSP/AIDA-X)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Quelloffener Player für Amp-Modelle mit Boxenlader; CLAP, LV2, VST2, VST3 und Standalone. Die Builds sind laut README nicht signiert."
          },
          {
            "App": "[Guitarix](https://guitarix.org)",
            "Plattformen": "Linux",
            "Preis / Lizenz": "Kostenlos",
            "Wichtigster Unterschied": "Kostenloser virtueller Gitarrenverstärker für Linux mit eingebauten Effektmodulen auf JACK-Basis."
          }
        ],
        "note": "NAM, um eigenes Equipment zu erfassen; AIDA-X als Player mit Linux-Builds; Guitarix als komplettes Amp- und Effektrack unter Linux."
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
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — Trainingsmöglichkeiten, gelesen am 25. Dezember 2026.",
          "[NAM trainer: GUI tutorial](https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html) — gelesen am 1. Januar 2027.",
          "[AIDA-X repository](https://github.com/AidaDSP/AIDA-X) — gelesen am 1. Januar 2027.",
          "[Guitarix](https://guitarix.org) — gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[iZotope Ozone Review](/de/power-local-llm/izotope-ozone-review) — Mastering mit maschinellem Lernen",
          "[sonible smart:EQ Review](/de/power-local-llm/sonible-smarteq-review) — adaptives EQ-Plugin",
          "[Ultimate Vocal Remover Review](/de/power-local-llm/ultimate-vocal-remover-review) — kostenlose lokale Stem-Trennung",
          "[Verzeichnis lokaler KI-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick"
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler Review : modélisez votre ampli gratuit",
    "seoTitle": "Neural Amp Modeler Review : plugin ampli Gateway gratuit",
    "intro": "Neural Amp Modeler (NAM) est un logiciel libre et gratuit qui simule des amplis et pédales de guitare avec des réseaux de neurones, via un plugin sur votre ordinateur. Dernières versions : Gateway 1.1.2 du 11 décembre 2026, basé sur le plugin 0.8.2 du 10 décembre 2026.",
    "metaDescription": "Neural Amp Modeler vaut le détour : modélisation d’ampli gratuite et libre. Entraînez un modèle de votre ampli et jouez-le dans Gateway.",
    "twitterDescription": "Neural Amp Modeler vaut le détour : modélisation d’ampli gratuite et libre. Entraînez un modèle de votre ampli et jouez-le dans Gateway.",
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
    "leadAnswerBlock": "**Neural Amp Modeler permet de créer gratuitement un modèle IA de votre propre ampli ou pédale : réampez un fichier de test, l’entraîneur local fait le reste.** Pour jouer seulement, chargez des modèles de la communauté dans Gateway, le plugin gratuit du développeur pour Windows et macOS.",
    "quickAnswerTop": {
      "fr": {
        "question": "Neural Amp Modeler vaut-il le coup ?",
        "answer": "Oui si vous voulez des sons d’ampli sans payer : le logiciel est gratuit et libre, et vous pouvez entraîner chez vous des modèles de votre matériel. Gateway lit tous les types de fichiers NAM libres, y compris l’architecture A2, moins gourmande en CPU selon le développeur.",
        "bullets": [
          "Gratuit, dons facultatifs.",
          "Windows 10 (64 bits) ou plus récent et macOS 10.15 ou plus récent.",
          "Lit des modèles entraînés d’amplis, de pédales et de baffles.",
          "Entraîneur local avec interface pour votre matériel."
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
        "label": "Installer Neural Amp Modeler",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
        ]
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
      "setup": {
        "id": "setup",
        "title": "Installer Neural Amp Modeler",
        "content": [
          "**Jouer prend quelques minutes ; entraîner votre modèle demande Python sur l’ordinateur.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur Gateway pour Windows ou macOS sur la [page Gateway](https://www.neuralampmodeler.com/gateway) et installez-le.",
          "Ouvrez l’application autonome ou chargez le plugin VST3 ou AudioUnit dans votre DAW.",
          "Branchez la guitare via une interface audio.",
          "Chargez un fichier de modèle (.nam) et, au besoin, un fichier de baffle dans l’emplacement cab.",
          "Pour entraîner : installez Miniconda, lancez `pip install neural-amp-modeler`, puis tapez `nam`."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Tâche",
          "Où elle s’exécute"
        ],
        "rows": [
          {
            "Tâche": "Jouer un modèle .nam",
            "Où elle s’exécute": "Dans le plugin ou l’application sur votre ordinateur"
          },
          {
            "Tâche": "Entraînement avec l’interface (`nam`)",
            "Où elle s’exécute": "Sur votre ordinateur ; un GPU NVIDIA ou Apple Silicon peut l’accélérer"
          },
          {
            "Tâche": "Entraînement dans Google Colab",
            "Où elle s’exécute": "Sur les serveurs de Google, avec votre audio envoyé"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Répétition :** application autonome, un modèle d’ampli, un fichier de baffle.",
          "**Enregistrement :** plugin dans la DAW sur la piste guitare sèche, pour changer de modèle plus tard.",
          "**Capturer votre ampli :** téléchargez le fichier de test dans l’entraîneur, réampez, exportez, cliquez sur Train."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Selon le développeur, Gateway prend en charge tous les types de fichiers NAM libres, dont la nouvelle architecture A2.**"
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Mauvais format à l’entraînement.** Le tutoriel demande 48 kHz, 24 bits et un rendu de même longueur que le fichier d’entrée.",
          "**Plantage avant la fenêtre sous Windows.** Le README conseille d’affecter la carte graphique dédiée à l’application ou à la DAW.",
          "**Routage complexe en autonome.** Le README juge le plugin dans une DAW plus fiable.",
          "**Chercher une version Linux officielle.** Le README renvoie à un plugin LV2 tiers."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les modèles s’exécutent dans le plugin sur votre ordinateur, le signal de guitare est donc traité en local.** Les sources lues ne contiennent ni politique de confidentialité ni indication sur l’usage du réseau.",
          "Un entraînement sur Google Colab envoie vos enregistrements au service de Google ; l’entraîneur local garde le travail sur votre machine."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Neural Amp Modeler face à AIDA-X et Guitarix",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[AIDA-X](https://github.com/AidaDSP/AIDA-X)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Lecteur de modèles d’ampli libre avec chargeur de baffle ; CLAP, LV2, VST2, VST3 et autonome. Les builds ne sont pas signés, selon le README."
          },
          {
            "Application": "[Guitarix](https://guitarix.org)",
            "Plateformes": "Linux",
            "Prix / licence": "Gratuit",
            "Différence principale": "Ampli guitare virtuel gratuit pour Linux avec modules d’effets intégrés, sur JACK."
          }
        ],
        "note": "NAM pour capturer votre matériel, AIDA-X pour un lecteur avec builds Linux, Guitarix pour un rack complet sous Linux."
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
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — options d’entraînement, lues le 25 décembre 2026.",
          "[NAM trainer: GUI tutorial](https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html) — consulté le 1er janvier 2027.",
          "[AIDA-X repository](https://github.com/AidaDSP/AIDA-X) — consulté le 1er janvier 2027.",
          "[Guitarix](https://guitarix.org) — consulté le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur iZotope Ozone](/fr/power-local-llm/izotope-ozone-review) — mastering avec apprentissage automatique",
          "[Avis sur sonible smart:EQ](/fr/power-local-llm/sonible-smarteq-review) — égaliseur adaptatif",
          "[Avis sur Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — séparation de pistes locale et gratuite",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — tout le catalogue des outils d’IA locale"
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler Review: modela tu propio ampli gratis",
    "seoTitle": "Neural Amp Modeler Review: plugin de ampli Gateway gratis",
    "intro": "Neural Amp Modeler (NAM) es software gratuito de código abierto que modela amplificadores y pedales de guitarra con redes neuronales, mediante un plugin en tu ordenador. Últimas versiones: Gateway 1.1.2 del 11 de diciembre de 2026, basado en el plugin 0.8.2 del 10 de diciembre de 2026.",
    "metaDescription": "Neural Amp Modeler merece la pena: modelado de amplificadores gratis y abierto. Entrena un modelo de tu ampli y tócalo en el plugin Gateway.",
    "twitterDescription": "Neural Amp Modeler merece la pena: modelado de amplificadores gratis y abierto. Entrena un modelo de tu ampli y tócalo en el plugin Gateway.",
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
    "leadAnswerBlock": "**Neural Amp Modeler te permite crear gratis un modelo de IA de tu propio amplificador o pedal: reamplificas un archivo de prueba y el entrenador local hace el resto.** Si solo quieres tocar, carga modelos de la comunidad en Gateway, el plugin gratuito del desarrollador para Windows y macOS.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena Neural Amp Modeler?",
        "answer": "Sí, si quieres sonidos de amplificador sin pagar: el software es gratuito y de código abierto, y puedes entrenar en casa modelos de tu equipo. Gateway reproduce todos los tipos de archivo NAM abiertos, incluido el diseño A2, que según el desarrollador gasta menos CPU.",
        "bullets": [
          "Gratis, con donaciones opcionales.",
          "Windows 10 (64 bits) o posterior y macOS 10.15 o posterior.",
          "Reproduce modelos entrenados de amplificadores, pedales y pantallas.",
          "Entrenador local con interfaz para tu equipo."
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
        "label": "Cómo instalar y configurar Neural Amp Modeler",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
        ]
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
      "setup": {
        "id": "setup",
        "title": "Cómo instalar y configurar Neural Amp Modeler",
        "content": [
          "**Tocar lleva unos minutos; para entrenar tu propio modelo necesitas Python en el equipo.**"
        ],
        "numberedItems": [
          "Descarga el instalador de Gateway para Windows o macOS desde la [página de Gateway](https://www.neuralampmodeler.com/gateway) e instálalo.",
          "Abre la aplicación independiente o carga el plugin VST3 o AudioUnit en tu DAW.",
          "Conecta la guitarra mediante una interfaz de audio.",
          "Carga un archivo de modelo (.nam) y, si quieres, un archivo de pantalla en la ranura cab.",
          "Para entrenar: instala Miniconda, ejecuta `pip install neural-amp-modeler` y escribe `nam`."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Tarea",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Tarea": "Tocar un modelo .nam",
            "Dónde se ejecuta": "En el plugin o la aplicación de tu equipo"
          },
          {
            "Tarea": "Entrenamiento con la interfaz (`nam`)",
            "Dónde se ejecuta": "En tu equipo; una GPU NVIDIA o Apple Silicon pueden acelerarlo"
          },
          {
            "Tarea": "Entrenamiento en Google Colab",
            "Dónde se ejecuta": "En los servidores de Google, con tu audio subido"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Ensayo:** aplicación independiente, un modelo de ampli y un archivo de pantalla.",
          "**Grabación:** plugin en la DAW sobre la pista de guitarra sin procesar, para cambiar de modelo después.",
          "**Capturar tu ampli:** descarga el archivo de prueba en el entrenador, reamplifícalo, expórtalo y pulsa Train."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Según el desarrollador, Gateway admite todos los tipos de archivo NAM abiertos, incluido el diseño A2 más reciente.**"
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Formato equivocado al entrenar.** El tutorial pide 48 kHz, 24 bits y un render de la misma duración que el archivo de entrada.",
          "**Cierre en Windows antes de abrir la ventana.** El README indica asignar la tarjeta gráfica dedicada a la aplicación o la DAW.",
          "**Rutas complejas en la versión independiente.** Según el README, el plugin dentro de una DAW es más fiable.",
          "**Buscar una versión oficial para Linux.** El README remite a un plugin LV2 de terceros."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Los modelos se ejecutan en el plugin en tu ordenador, así que la señal de guitarra se procesa en local.** Las fuentes leídas no contienen política de privacidad ni declaración sobre el uso de red.",
          "Entrenar en Google Colab sube tus grabaciones al servicio de Google; el entrenador local mantiene el trabajo en tu equipo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Neural Amp Modeler frente a AIDA-X y Guitarix",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[AIDA-X](https://github.com/AidaDSP/AIDA-X)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Reproductor de modelos de ampli de código abierto con cargador de pantalla; CLAP, LV2, VST2, VST3 e independiente. Según el README, sus builds no están firmados."
          },
          {
            "App": "[Guitarix](https://guitarix.org)",
            "Plataformas": "Linux",
            "Precio / licencia": "Gratis",
            "Diferencia clave": "Amplificador virtual de guitarra gratuito para Linux con módulos de efectos, sobre JACK."
          }
        ],
        "note": "NAM para capturar tu equipo, AIDA-X como reproductor con builds para Linux, Guitarix como rack completo en Linux."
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
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — opciones de entrenamiento, leídas el 25 de diciembre de 2026.",
          "[NAM trainer: GUI tutorial](https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html) — consultado el 1 de enero de 2027.",
          "[AIDA-X repository](https://github.com/AidaDSP/AIDA-X) — consultado el 1 de enero de 2027.",
          "[Guitarix](https://guitarix.org) — consultado el 1 de enero de 2027."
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler Review: modele seu amplificador de graça",
    "seoTitle": "Neural Amp Modeler Review: plugin de amp Gateway grátis",
    "intro": "O Neural Amp Modeler (NAM) é um software gratuito de código aberto que modela amplificadores e pedais de guitarra com redes neurais, por meio de um plugin no computador. Versões mais recentes: Gateway 1.1.2, de 11 de dezembro de 2026, baseado no plugin 0.8.2, de 10 de dezembro de 2026.",
    "metaDescription": "Neural Amp Modeler vale a pena: modelagem de amplificador grátis e de código aberto. Treine um modelo do seu amp e toque no plugin Gateway.",
    "twitterDescription": "Neural Amp Modeler vale a pena: modelagem de amplificador grátis e de código aberto. Treine um modelo do seu amp e toque no plugin Gateway.",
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
    "leadAnswerBlock": "**Com o Neural Amp Modeler você cria de graça um modelo de IA do seu próprio amplificador ou pedal: faça o reamp de um arquivo de teste e o treinador local faz o resto.** Se quiser só tocar, carregue modelos da comunidade no Gateway, o plugin gratuito do desenvolvedor para Windows e macOS.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena usar o Neural Amp Modeler?",
        "answer": "Sim, se você quer timbres de amplificador sem pagar: o software é gratuito e de código aberto, e dá para treinar em casa modelos do seu equipamento. O Gateway toca todos os tipos de arquivo NAM abertos, inclusive o formato A2, que segundo o desenvolvedor usa menos CPU.",
        "bullets": [
          "Grátis, com doações opcionais.",
          "Windows 10 (64 bits) ou mais recente e macOS 10.15 ou mais recente.",
          "Toca modelos treinados de amplificadores, pedais e caixas.",
          "Treinador local com interface para o seu equipamento."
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
        "label": "Como configurar o Neural Amp Modeler",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
        ]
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
      "setup": {
        "id": "setup",
        "title": "Como configurar o Neural Amp Modeler",
        "content": [
          "**Tocar leva poucos minutos; para treinar seu modelo é preciso Python no computador.**"
        ],
        "numberedItems": [
          "Baixe o instalador do Gateway para Windows ou macOS na [página do Gateway](https://www.neuralampmodeler.com/gateway) e instale.",
          "Abra o aplicativo independente ou carregue o plugin VST3 ou AudioUnit na sua DAW.",
          "Ligue a guitarra por uma interface de áudio.",
          "Carregue um arquivo de modelo (.nam) e, se quiser, um arquivo de caixa no slot cab.",
          "Para treinar: instale o Miniconda, rode `pip install neural-amp-modeler` e digite `nam`."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Tarefa",
          "Onde roda"
        ],
        "rows": [
          {
            "Tarefa": "Tocar um modelo .nam",
            "Onde roda": "No plugin ou aplicativo do seu computador"
          },
          {
            "Tarefa": "Treino com a interface (`nam`)",
            "Onde roda": "No seu computador; GPU NVIDIA ou Apple Silicon podem acelerar"
          },
          {
            "Tarefa": "Treino no Google Colab",
            "Onde roda": "Nos servidores do Google, com o seu áudio enviado"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Estudo:** aplicativo independente, um modelo de amp e um arquivo de caixa.",
          "**Gravação:** plugin na DAW na pista da guitarra limpa, para trocar o modelo depois.",
          "**Capturar seu amp:** baixe o arquivo de teste no treinador, faça o reamp, exporte e clique em Train."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Segundo o desenvolvedor, o Gateway aceita todos os tipos de arquivo NAM abertos, inclusive o formato A2 mais novo.**"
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Formato errado no treino.** O tutorial pede 48 kHz, 24 bits e um render com o mesmo tamanho do arquivo de entrada.",
          "**Travamento no Windows antes da janela.** O README manda usar a placa de vídeo dedicada no aplicativo ou na DAW.",
          "**Roteamento complexo no aplicativo independente.** Segundo o README, o plugin numa DAW é mais confiável.",
          "**Procurar uma versão oficial para Linux.** O README indica um plugin LV2 de terceiros."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Os modelos rodam no plugin no seu computador, então o sinal da guitarra é processado localmente.** As fontes lidas não têm política de privacidade nem declaração sobre uso de rede.",
          "Treinar no Google Colab envia suas gravações ao serviço do Google; o treinador local mantém o trabalho na sua máquina."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Neural Amp Modeler vs AIDA-X e Guitarix",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[AIDA-X](https://github.com/AidaDSP/AIDA-X)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Player de modelos de amp de código aberto com carregador de caixa; CLAP, LV2, VST2, VST3 e independente. Segundo o README, os builds não são assinados."
          },
          {
            "App": "[Guitarix](https://guitarix.org)",
            "Plataformas": "Linux",
            "Preço / licença": "Grátis",
            "Principal diferença": "Amplificador virtual de guitarra gratuito para Linux com módulos de efeitos, sobre JACK."
          }
        ],
        "note": "NAM para capturar seu equipamento, AIDA-X como player com builds para Linux, Guitarix como rack completo no Linux."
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
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — opções de treino, lidas em 25 de dezembro de 2026.",
          "[NAM trainer: GUI tutorial](https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html) — lido em 1º de janeiro de 2027.",
          "[AIDA-X repository](https://github.com/AidaDSP/AIDA-X) — lido em 1º de janeiro de 2027.",
          "[Guitarix](https://guitarix.org) — lido em 1º de janeiro de 2027."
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
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modelerレビュー：自分の音を無料で",
    "seoTitle": "Neural Amp Modelerレビュー：無料プラグイン",
    "intro": "Neural Amp Modeler（NAM）は、ニューラルネットワークでギターアンプやペダルを再現する無料のオープンソースソフトで、PC上のプラグインで演奏します。最新版は2026年12月11日のGateway 1.1.2で、12月10日のプラグイン0.8.2がベースです。",
    "metaDescription": "Neural Amp Modelerは試す価値あり。無料のオープンソースで、自分のアンプやペダルのモデルを学習し、Gatewayプラグインで演奏できます。",
    "twitterDescription": "Neural Amp Modelerは試す価値あり。無料のオープンソースで、自分のアンプやペダルのモデルを学習し、Gatewayプラグインで演奏できます。",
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
    "leadAnswerBlock": "**Neural Amp Modelerなら、テスト音源を1本リアンプするだけで、自分のアンプやペダルのAIモデルをローカル学習ツールで無料で作れます。** 演奏だけなら、開発者の無料プラグインGateway（Windows・macOS）にコミュニティのモデルを読み込みます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Neural Amp Modelerは使う価値がありますか。",
        "answer": "お金をかけずにアンプの音が欲しいなら、あります。無料のオープンソースで、手持ちの機材のモデルを自宅で学習できます。Gatewayは公開されているNAMの全ファイル形式に対応し、開発者によるとCPU負荷の低いA2方式も再生できます。",
        "bullets": [
          "無料。寄付は任意。",
          "Windows 10（64ビット）以降とmacOS 10.15以降。",
          "学習済みのアンプ・ペダル・キャビのモデルを再生。",
          "自分の機材向けのローカルGUI学習ツール。"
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
        "label": "Neural Amp Modelerの導入手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
        ]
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
      "setup": {
        "id": "setup",
        "title": "Neural Amp Modelerの導入手順",
        "content": [
          "**演奏は数分で始められます。自分のモデルの学習にはPythonが必要です。**"
        ],
        "numberedItems": [
          "[Gatewayのページ](https://www.neuralampmodeler.com/gateway)からWindowsかmacOS用のインストーラーを入手して導入します。",
          "単体アプリを開くか、DAWでVST3またはAudioUnitプラグインを読み込みます。",
          "オーディオインターフェース経由でギターをつなぎます。",
          "モデルファイル（.nam）を読み込み、必要ならキャビ枠にキャビのファイルを入れます。",
          "学習する場合はMinicondaを入れ、`pip install neural-amp-modeler`を実行して`nam`と入力します。"
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "作業",
          "実行場所"
        ],
        "rows": [
          {
            "作業": ".namモデルの演奏",
            "実行場所": "PC上のプラグインまたはアプリ"
          },
          {
            "作業": "GUI学習ツール（`nam`）での学習",
            "実行場所": "PC上。NVIDIA GPUやApple Siliconで高速化できます"
          },
          {
            "作業": "Google Colabでの学習",
            "実行場所": "Googleのサーバー上。音声をアップロードします"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**練習：**単体アプリにアンプモデルとキャビのファイルを1つずつ。",
          "**録音：**DAWで素のギタートラックに挿せば、後からモデルを差し替えられます。",
          "**自分のアンプを取り込む：**学習ツールからテスト音源を入手し、リアンプして書き出し、Trainを押します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**開発者によると、Gatewayは最新のA2方式を含むオープンソースNAMの全ファイル形式に対応します。**"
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**学習用の形式違い。**手順書は48 kHz・24ビット、入力ファイルと同じ長さの書き出しを求めています。",
          "**Windowsで画面が出る前に落ちる。**READMEはアプリやDAWに専用グラフィックボードを使わせる方法を案内しています。",
          "**単体アプリでの複雑な配線。**READMEはDAW内のプラグインの方が安定するとしています。",
          "**公式のLinux版を探す。**READMEは第三者のLV2プラグインを案内しています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**モデルはPC上のプラグイン内で動くため、ギター信号はローカルで処理されます。** 確認した情報源にはプライバシーポリシーも通信に関する記述もありません。",
          "Google Colabで学習すると録音がGoogleのサービスにアップロードされます。ローカルの学習ツールなら自分のPC内で完結します。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Neural Amp ModelerとAIDA-X・Guitarixの比較",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[AIDA-X](https://github.com/AidaDSP/AIDA-X)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / GPL-3.0",
            "主な違い": "キャビ読み込み付きのオープンソースのアンプモデルプレーヤー。CLAP、LV2、VST2、VST3、単体版。READMEによるとビルドは未署名です。"
          },
          {
            "アプリ": "[Guitarix](https://guitarix.org)",
            "対応環境": "Linux",
            "価格・ライセンス": "無料",
            "主な違い": "JACK上で動くLinux向けの無料仮想ギターアンプ。エフェクトモジュール内蔵。"
          }
        ],
        "note": "自分の機材を取り込むならNAM、Linux版もあるプレーヤーならAIDA-X、Linuxでアンプと効果器を一式そろえるならGuitarixです。"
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
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — 学習の方法。2026年12月25日確認。",
          "[NAM trainer: GUI tutorial](https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html) — 2027年1月1日確認。",
          "[AIDA-X repository](https://github.com/AidaDSP/AIDA-X) — 2027年1月1日確認。",
          "[Guitarix](https://guitarix.org) — 2027年1月1日確認。"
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler 评测：免费建模自己的音箱",
    "seoTitle": "Neural Amp Modeler 评测：免费插件",
    "intro": "Neural Amp Modeler（NAM）是免费开源软件，用神经网络模拟吉他音箱和单块效果器，通过电脑上的插件演奏。最新版本为 2026 年 12 月 11 日的 Gateway 1.1.2，基于 12 月 10 日的插件 0.8.2。",
    "metaDescription": "Neural Amp Modeler 值得一试：免费开源的音箱建模。为自己的音箱或效果器训练模型，并在 Gateway 插件中演奏。",
    "twitterDescription": "Neural Amp Modeler 值得一试：免费开源的音箱建模。为自己的音箱或效果器训练模型，并在 Gateway 插件中演奏。",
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
    "leadAnswerBlock": "**Neural Amp Modeler 让你免费为自己的音箱或效果器制作 AI 模型：把一段测试音频做 reamp，本地训练器完成其余工作。** 只想弹奏的话，在开发者的免费插件 Gateway（Windows 和 macOS）中载入社区模型即可。",
    "quickAnswerTop": {
      "zh": {
        "question": "Neural Amp Modeler 值得用吗？",
        "answer": "如果你想免费获得音箱音色，值得：软件免费开源，可以在家为自己的设备训练模型。Gateway 支持所有开源 NAM 文件类型，包括据开发者称 CPU 占用更低的 A2 架构。",
        "bullets": [
          "免费，可自愿捐赠。",
          "Windows 10（64 位）或更高版本，macOS 10.15 或更高版本。",
          "播放训练好的音箱、效果器和箱体模型。",
          "带图形界面的本地训练器。"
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
        "label": "如何设置 Neural Amp Modeler",
        "anchor": "setup"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
        ]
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
      "setup": {
        "id": "setup",
        "title": "如何设置 Neural Amp Modeler",
        "content": [
          "**弹奏几分钟即可开始；训练自己的模型需要电脑上有 Python。**"
        ],
        "numberedItems": [
          "从 [Gateway 页面](https://www.neuralampmodeler.com/gateway)下载 Windows 或 macOS 安装程序并安装。",
          "打开独立应用，或在 DAW 中加载 VST3 或 AudioUnit 插件。",
          "通过音频接口连接吉他。",
          "载入模型文件（.nam），需要时在 cab 插槽载入箱体文件。",
          "训练模型：安装 Miniconda，运行 `pip install neural-amp-modeler`，然后输入 `nam`。"
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "任务",
          "运行位置"
        ],
        "rows": [
          {
            "任务": "播放 .nam 模型",
            "运行位置": "电脑上的插件或应用"
          },
          {
            "任务": "用图形训练器（`nam`）训练",
            "运行位置": "你的电脑；NVIDIA GPU 或 Apple Silicon 可加速"
          },
          {
            "任务": "在 Google Colab 训练",
            "运行位置": "Google 服务器，需上传音频"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**练琴：**独立应用，加一个音箱模型和一个箱体文件。",
          "**录音：**在 DAW 的干声吉他轨上挂插件，之后可随时换模型。",
          "**采集自己的音箱：**在训练器中下载测试文件，reamp 并导出，点击 Train。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**据开发者称，Gateway 支持所有开源 NAM 文件类型，包括最新的 A2 架构。**"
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**训练音频格式不对。**教程要求 48 kHz、24 位，导出长度与输入文件一致。",
          "**Windows 上窗口出现前崩溃。**README 建议让应用或 DAW 使用独立显卡。",
          "**在独立版里做复杂路由。**README 称在 DAW 中使用插件更可靠。",
          "**寻找官方 Linux 版。**README 指向第三方 LV2 插件。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**模型在电脑上的插件内运行，因此吉他信号在本地处理。** 所读资料中没有隐私政策，也没有关于联网的说明。",
          "在 Google Colab 上训练会把录音上传到 Google 的服务；本地训练器则在自己的电脑上完成。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Neural Amp Modeler 对比 AIDA-X 与 Guitarix",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[AIDA-X](https://github.com/AidaDSP/AIDA-X)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / GPL-3.0",
            "主要区别": "开源音箱模型播放器，带箱体载入；支持 CLAP、LV2、VST2、VST3 和独立版。README 称其安装包未签名。"
          },
          {
            "应用": "[Guitarix](https://guitarix.org)",
            "平台": "Linux",
            "价格／许可证": "免费",
            "主要区别": "基于 JACK 的免费 Linux 虚拟吉他音箱，内置效果模块。"
          }
        ],
        "note": "想采集自己的设备选 NAM，想要带 Linux 版本的播放器选 AIDA-X，想要完整的 Linux 音箱与效果机架选 Guitarix。"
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
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — 训练方式，读取于 2026 年 12 月 25 日。",
          "[NAM trainer: GUI tutorial](https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html) — 2027年1月1日查阅。",
          "[AIDA-X repository](https://github.com/AidaDSP/AIDA-X) — 2027年1月1日查阅。",
          "[Guitarix](https://guitarix.org) — 2027年1月1日查阅。"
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Neural Amp Modeler: حاكِ مضخمك مجاناً",
    "seoTitle": "مراجعة Neural Amp Modeler: إضافة Gateway المجانية",
    "intro": "Neural Amp Modeler ‏(NAM) برنامج مجاني مفتوح المصدر يحاكي مضخمات الغيتار ودواساته بالشبكات العصبية عبر إضافة على حاسوبك. أحدث الإصدارات: Gateway 1.1.2 بتاريخ 11 ديسمبر 2026، وهو مبني على الإضافة 0.8.2 بتاريخ 10 ديسمبر 2026.",
    "metaDescription": "Neural Amp Modeler يستحق التجربة: محاكاة مضخمات مجانية ومفتوحة المصدر. درّب نموذجاً لمضخمك أو دواستك واعزفه في إضافة Gateway.",
    "twitterDescription": "Neural Amp Modeler يستحق التجربة: محاكاة مضخمات مجانية ومفتوحة المصدر. درّب نموذجاً لمضخمك أو دواستك واعزفه في إضافة Gateway.",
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
    "leadAnswerBlock": "**يتيح لك Neural Amp Modeler صنع نموذج ذكاء اصطناعي مجاني لمضخمك أو دواستك: أعد تمرير ملف اختبار واحد عبر الجهاز ويتولى المدرّب المحلي الباقي.** وللعزف فقط حمّل نماذج المجتمع في Gateway، إضافة المطوّر المجانية لنظامي Windows وmacOS.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Neural Amp Modeler الاستخدام؟",
        "answer": "نعم إن أردت أصوات المضخمات دون دفع: البرنامج مجاني ومفتوح المصدر، ويمكنك تدريب نماذج لأجهزتك في البيت. يشغّل Gateway كل أنواع ملفات NAM المفتوحة، ومنها بنية A2 التي تستهلك المعالج أقل بحسب المطوّر.",
        "bullets": [
          "مجاني، والتبرع اختياري.",
          "Windows 10 (64 بت) أو أحدث وmacOS 10.15 أو أحدث.",
          "يشغّل نماذج مدرّبة للمضخمات والدواسات والصناديق.",
          "مدرّب محلي بواجهة رسومية لأجهزتك."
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
        "label": "إعداد Neural Amp Modeler",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "ميزات أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
        ]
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
      "setup": {
        "id": "setup",
        "title": "إعداد Neural Amp Modeler",
        "content": [
          "**العزف يبدأ خلال دقائق، أما تدريب نموذجك فيحتاج إلى Python على حاسوبك.**"
        ],
        "numberedItems": [
          "نزّل مثبّت Gateway لنظام Windows أو macOS من [صفحة Gateway](https://www.neuralampmodeler.com/gateway) وثبّته.",
          "افتح التطبيق المستقل أو حمّل إضافة VST3 أو AudioUnit في محطة العمل الصوتية.",
          "صِل الغيتار عبر واجهة صوتية.",
          "حمّل ملف نموذج (.nam)، ومعه عند الحاجة ملف صندوق في خانة cab.",
          "للتدريب: ثبّت Miniconda ثم نفّذ `pip install neural-amp-modeler` واكتب `nam`."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "المهمة",
          "مكان التنفيذ"
        ],
        "rows": [
          {
            "المهمة": "عزف نموذج .nam",
            "مكان التنفيذ": "في الإضافة أو التطبيق على حاسوبك"
          },
          {
            "المهمة": "التدريب بالمدرّب الرسومي (`nam`)",
            "مكان التنفيذ": "على حاسوبك، وقد يسرّعه معالج NVIDIA الرسومي أو Apple Silicon"
          },
          {
            "المهمة": "التدريب في Google Colab",
            "مكان التنفيذ": "على خوادم Google بعد رفع تسجيلك"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**التمرين:** التطبيق المستقل مع نموذج مضخم وملف صندوق.",
          "**التسجيل:** الإضافة على مسار الغيتار الخام في محطة العمل، فتستطيع تبديل النموذج لاحقاً.",
          "**التقاط مضخمك:** نزّل ملف الاختبار من المدرّب، مرّره عبر المضخم، صدّره واضغط Train."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات أكدتها المصادر",
        "content": [
          "**بحسب المطوّر، يدعم Gateway كل أنواع ملفات NAM المفتوحة، ومنها بنية A2 الأحدث.**"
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**صيغة خاطئة عند التدريب.** يطلب الدليل 48 kHz و24 بت وملفاً ناتجاً بطول ملف الإدخال.",
          "**تعطل قبل ظهور النافذة على Windows.** ينصح README بتوجيه التطبيق أو محطة العمل إلى بطاقة الرسوميات المستقلة.",
          "**توجيه معقد في التطبيق المستقل.** بحسب README الإضافة داخل محطة العمل أوثق.",
          "**البحث عن نسخة Linux رسمية.** يشير README إلى إضافة LV2 من طرف ثالث."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تعمل النماذج داخل الإضافة على حاسوبك، فتُعالَج إشارة الغيتار محلياً.** لا تتضمن المصادر المقروءة سياسة خصوصية ولا بياناً عن استخدام الشبكة.",
          "التدريب على Google Colab يرفع تسجيلاتك إلى خدمة Google، أما أداة التدريب المحلية فتبقي العمل على جهازك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Neural Amp Modeler مقابل AIDA-X وGuitarix",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[AIDA-X](https://github.com/AidaDSP/AIDA-X)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "مشغّل مفتوح المصدر لنماذج المضخمات مع محمّل صناديق، بصيغ CLAP وLV2 وVST2 وVST3 وتطبيق مستقل. بحسب README حزمه غير موقّعة."
          },
          {
            "التطبيق": "[Guitarix](https://guitarix.org)",
            "المنصات": "Linux",
            "السعر / الترخيص": "مجاني",
            "الفرق الأساسي": "مضخم غيتار افتراضي مجاني لنظام Linux بوحدات مؤثرات مدمجة، يعمل فوق JACK."
          }
        ],
        "note": "اختر NAM لالتقاط أجهزتك، وAIDA-X مشغّلاً يتوفر لنظام Linux، وGuitarix رفّاً كاملاً للمضخمات والمؤثرات على Linux."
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
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — خيارات التدريب، قُرئت في 25 ديسمبر 2026.",
          "[NAM trainer: GUI tutorial](https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html) — قُرئ في 1 يناير 2027.",
          "[AIDA-X repository](https://github.com/AidaDSP/AIDA-X) — قُرئ في 1 يناير 2027.",
          "[Guitarix](https://guitarix.org) — قُرئ في 1 يناير 2027."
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Neural Amp Modeler 리뷰: 내 앰프 무료 모델링",
    "seoTitle": "Neural Amp Modeler 리뷰: 무료 앰프 플러그인",
    "intro": "Neural Amp Modeler(NAM)는 신경망으로 기타 앰프와 페달을 모델링하는 무료 오픈소스 소프트웨어로, 컴퓨터의 플러그인으로 연주합니다. 최신 버전은 2026년 12월 11일의 Gateway 1.1.2이며 12월 10일의 플러그인 0.8.2를 기반으로 합니다.",
    "metaDescription": "Neural Amp Modeler는 써 볼 만합니다. 무료 오픈소스이며, 내 앰프나 페달의 모델을 학습해 Gateway 플러그인으로 연주할 수 있습니다.",
    "twitterDescription": "Neural Amp Modeler는 써 볼 만합니다. 무료 오픈소스이며, 내 앰프나 페달의 모델을 학습해 Gateway 플러그인으로 연주할 수 있습니다.",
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
    "leadAnswerBlock": "**Neural Amp Modeler를 쓰면 테스트 파일 하나를 리앰핑해 내 앰프나 페달의 AI 모델을 로컬 트레이너로 무료로 만들 수 있습니다.** 연주만 하려면 개발자의 무료 플러그인 Gateway(Windows, macOS)에 커뮤니티 모델을 불러오면 됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Neural Amp Modeler는 쓸 만합니까?",
        "answer": "비용 없이 앰프 톤을 원한다면 그렇습니다. 무료 오픈소스이며 집에서 내 장비의 모델을 학습할 수 있습니다. Gateway는 공개된 NAM 파일 형식을 모두 재생하며, 개발자에 따르면 CPU를 덜 쓰는 A2 구조도 지원합니다.",
        "bullets": [
          "무료이며 기부는 선택입니다.",
          "Windows 10(64비트) 이상, macOS 10.15 이상.",
          "학습된 앰프, 페달, 캐비닛 모델을 재생합니다.",
          "내 장비를 위한 로컬 GUI 트레이너가 있습니다."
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
        "label": "Neural Amp Modeler 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
        ]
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
      "setup": {
        "id": "setup",
        "title": "Neural Amp Modeler 설정 방법",
        "content": [
          "**연주는 몇 분이면 시작할 수 있고, 직접 학습하려면 Python이 필요합니다.**"
        ],
        "numberedItems": [
          "[Gateway 페이지](https://www.neuralampmodeler.com/gateway)에서 Windows 또는 macOS 설치 파일을 받아 설치합니다.",
          "단독 앱을 열거나 DAW에서 VST3 또는 AudioUnit 플러그인을 불러옵니다.",
          "오디오 인터페이스로 기타를 연결합니다.",
          "모델 파일(.nam)을 불러오고 필요하면 cab 슬롯에 캐비닛 파일을 넣습니다.",
          "학습하려면 Miniconda를 설치하고 `pip install neural-amp-modeler`를 실행한 뒤 `nam`을 입력합니다."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "작업",
          "실행 위치"
        ],
        "rows": [
          {
            "작업": ".nam 모델 연주",
            "실행 위치": "내 컴퓨터의 플러그인 또는 앱"
          },
          {
            "작업": "GUI 트레이너(`nam`) 학습",
            "실행 위치": "내 컴퓨터. NVIDIA GPU나 Apple Silicon으로 빨라질 수 있습니다"
          },
          {
            "작업": "Google Colab 학습",
            "실행 위치": "Google 서버. 녹음을 업로드합니다"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**연습:** 단독 앱에 앰프 모델 하나와 캐비닛 파일 하나.",
          "**녹음:** DAW의 원음 기타 트랙에 걸어 두면 나중에 모델을 바꿀 수 있습니다.",
          "**내 앰프 캡처:** 트레이너에서 테스트 파일을 받아 리앰핑하고 내보낸 뒤 Train을 누릅니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**개발자에 따르면 Gateway는 최신 A2 구조를 포함한 모든 오픈소스 NAM 파일 형식을 지원합니다.**"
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
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**학습용 형식 오류.** 안내서는 48 kHz, 24비트, 입력 파일과 같은 길이의 렌더를 요구합니다.",
          "**Windows에서 창이 뜨기 전 종료.** README는 앱이나 DAW가 외장 그래픽 카드를 쓰도록 설정하라고 합니다.",
          "**단독 앱의 복잡한 라우팅.** README에 따르면 DAW 안의 플러그인이 더 안정적입니다.",
          "**공식 Linux 버전 찾기.** README는 서드파티 LV2 플러그인을 안내합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**모델은 컴퓨터의 플러그인 안에서 실행되므로 기타 신호는 로컬에서 처리됩니다.** 확인한 자료에는 개인정보 처리방침이나 네트워크 사용에 대한 설명이 없습니다.",
          "Google Colab에서 학습하면 녹음이 Google 서비스에 업로드되며, 로컬 학습기는 작업이 내 컴퓨터에 남습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Neural Amp Modeler와 AIDA-X, Guitarix 비교",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[AIDA-X](https://github.com/AidaDSP/AIDA-X)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "캐비닛 로더가 있는 오픈소스 앰프 모델 플레이어. CLAP, LV2, VST2, VST3, 단독 앱. README에 따르면 빌드는 서명되지 않았습니다."
          },
          {
            "앱": "[Guitarix](https://guitarix.org)",
            "플랫폼": "Linux",
            "가격 / 라이선스": "무료",
            "주요 차이": "JACK 기반의 무료 Linux 가상 기타 앰프로 이펙트 모듈이 내장되어 있습니다."
          }
        ],
        "note": "내 장비를 캡처하려면 NAM, Linux 빌드가 있는 플레이어는 AIDA-X, Linux용 앰프와 이펙트 랙 전체는 Guitarix가 맞습니다."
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
          "[Trainer repository](https://github.com/sdatkinson/neural-amp-modeler) — 학습 방법, 2026년 12월 25일 확인.",
          "[NAM trainer: GUI tutorial](https://neural-amp-modeler.readthedocs.io/en/latest/tutorials/gui.html) — 2027년 1월 1일 확인.",
          "[AIDA-X repository](https://github.com/AidaDSP/AIDA-X) — 2027년 1월 1일 확인.",
          "[Guitarix](https://guitarix.org) — 2027년 1월 1일 확인."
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
  }
}
