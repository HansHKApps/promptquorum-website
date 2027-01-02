// Geti Review (geti). Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/geti.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://docs.geti.intel.com",
    "nugget": {
      "angle": "label, train and run a vision model in one local app",
      "fact": "Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware.",
      "sourceUrl": "https://github.com/open-edge-platform/geti",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/geti-review-hero-en.webp",
    "title": "Geti Review: Train Computer Vision Models on Your Own PC",
    "seoTitle": "Geti Review: Train Computer Vision Models on Your Own PC",
    "intro": "Geti is an open-source platform from Intel for building computer vision models, from annotation to live inference. The latest application release is [3.4.0](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), dated 29 December 2026, and the code was last updated on 31 December 2026. This review rests on the [repository](https://github.com/open-edge-platform/geti) and the [installation guide](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), read on 2 January 2027; PromptQuorum has not installed or tested the app.",
    "metaDescription": "Geti review: Intel’s open-source app to label images, train detection and segmentation models and run them on your own PC or server. Setup and limits.",
    "twitterDescription": "Geti: label, train and run computer vision models on your own hardware.",
    "audience": "Developers and engineering teams who build image recognition models.",
    "readTime": "5 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Geti Review",
    "targetKeywords": [
      "Geti review",
      "Intel Geti",
      "Geti computer vision",
      "Geti install",
      "train object detection model locally",
      "OpenVINO training",
      "Geti Windows app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel XPU",
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**Geti puts labeling, training and live inference for image models in one local application.** **It runs as a Windows app or a Linux Docker container.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Geti train vision models without a cloud service?",
        "answer": "Yes, according to the maker: training and inference run on your own Intel or NVIDIA hardware, or on the CPU.",
        "bullets": [
          "Windows installer in CPU, Intel and NVIDIA builds.",
          "Detection, classification and instance segmentation.",
          "Models export in OpenVINO format.",
          "A Python library covers code-first workflows."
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
        "label": "Before You Install Geti",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Geti?",
        "anchor": "what-is-geti"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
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
            "text": "Geti is a local application for labeling images, training a model on them and running it on a video stream."
          },
          {
            "type": "plain-terms",
            "text": "You show it example pictures, mark what matters and get a model that finds it."
          }
        ],
        "items": [
          "Maker: Intel, with the training engine published as the getitune library.",
          "Start: the maker says 10 to 20 images are enough to begin.",
          "Hardware: 8 CPU threads, 16 GB RAM and 40 GB of free disk.",
          "Price: no charge; source code under Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, release list and installation guide. Nothing was installed or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Geti",
        "content": "**Check access control and licences before you deploy it.**",
        "items": [
          "No login: the [installation guide](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) says there is no built-in authentication and the server listens on all network interfaces by default; restrict it with a firewall or proxy.",
          "Licences: the Windows package uses the Intel Simplified Software License, not Apache 2.0.",
          "Models: Ultralytics YOLO models carry the AGPL-3.0 licence.",
          "Offline sites: pretrained weights are downloaded automatically, so an air-gapped setup needs them placed by hand.",
          "Older NVIDIA cards below compute capability 7.5 need a manual patch."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-geti",
        "title": "What Is Geti?",
        "content": [
          "**Geti is the application, getitune is its training engine.** The web interface needs no code, while the library offers the same training from Python.",
          "The maker optimises for Intel CPUs, GPUs and NPUs and also supports NVIDIA CUDA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Pick the build that matches your hardware.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Details": "MSIX installer: CPU, Intel XPU or NVIDIA CUDA"
          },
          {
            "Item": "Linux / WSL2",
            "Details": "Docker image or install script, Ubuntu 24 or newer"
          },
          {
            "Item": "Python",
            "Details": "`uv pip install getitune`"
          },
          {
            "Item": "Downloads",
            "Details": "[install guide](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)"
          },
          {
            "Item": "Website",
            "Details": "[docs.geti.intel.com](https://docs.geti.intel.com)"
          },
          {
            "Item": "Source code",
            "Details": "[open-edge-platform/geti](https://github.com/open-edge-platform/geti)"
          }
        ],
        "note": "The Docker web interface opens on `https://localhost:7860` with a self-signed certificate."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the maker’s description; none has been tested here.**",
        "items": [
          "**Smart annotations:** boxes and polygons assisted by models such as Segment Anything.",
          "**Model catalog:** RF-DETR, YOLOX, D-FINE, Mask R-CNN and other architectures.",
          "**Pipelines:** USB or IP cameras and video files in; folder, MQTT or webhook out.",
          "**Datasets:** import and export in COCO, Pascal VOC and YOLO formats.",
          "**Versioning:** models stay linked to the dataset revision and training settings."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Training and inference happen on the machine that hosts Geti.** The main outside transfers documented are the downloads of software packages and pretrained weights.",
          "The documentation read for this review contains no statement about usage telemetry."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not inspected network traffic or audited the code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Label Studio](/power-local-llm/label-studio-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free Community Edition, paid tiers",
            "Key difference": "Labeling platform for many data types"
          },
          {
            "App": "[X-AnyLabeling](/power-local-llm/x-anylabeling-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free, GPL-3.0",
            "Key difference": "Desktop tool for AI-assisted labeling"
          },
          {
            "App": "[Labelme](/power-local-llm/labelme-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "GPL-3.0, paid app option",
            "Key difference": "Simple image annotation tool"
          }
        ],
        "note": "Choose Geti when training belongs in the same tool. These apps were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Geti free?",
            "a": "The source is free under Apache 2.0, and no paid plan appears in the repository."
          },
          {
            "q": "Do I need a GPU?",
            "a": "No, CPU builds exist; the maker recommends a GPU for larger models."
          },
          {
            "q": "Which tasks does the app handle?",
            "a": "Classification, object detection and instance segmentation; the library covers more."
          },
          {
            "q": "Is Geti a chatbot or LLM tool?",
            "a": "No, it builds image recognition models and uses no language model."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Geti suits teams that want one place to label images, train a model and run it on their own hardware. Put it behind a login of your own before anyone else can reach it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/open-edge-platform/geti), read 2 January 2027.",
          "[Release page](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), read 2 January 2027.",
          "[Installation guide](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), read 2 January 2027.",
          "[Documentation](https://docs.geti.intel.com), read 2 January 2027.",
          "[Licence](https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Label Studio Review](/power-local-llm/label-studio-review)",
          "[X-AnyLabeling Review](/power-local-llm/x-anylabeling-review)",
          "[Labelme Review](/power-local-llm/labelme-review)",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Geti Review: Train Computer Vision Models on Your Own PC",
      "description": "Geti review: Intel’s open-source app to label images, train detection and segmentation models and run them on your own PC or server. Setup and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/geti-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers and engineering teams who build image recognition models."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Geti"
        },
        {
          "@type": "Thing",
          "name": "Computer vision"
        },
        {
          "@type": "Thing",
          "name": "Data annotation"
        },
        {
          "@type": "Thing",
          "name": "Model training"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/geti-review"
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
          "name": "Geti Review",
          "item": "https://www.promptquorum.com/power-local-llm/geti-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://docs.geti.intel.com",
    "nugget": {
      "angle": "label, train and run a vision model in one local app",
      "fact": "Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware.",
      "sourceUrl": "https://github.com/open-edge-platform/geti",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/geti-review-hero-de.webp",
    "title": "Geti Test: Bilderkennungsmodelle auf dem eigenen PC trainieren",
    "seoTitle": "Geti: Bilderkennung auf dem eigenen PC trainieren",
    "intro": "Geti ist eine Open-Source-Plattform von Intel für Bilderkennungsmodelle, von der Annotation bis zur Live-Inferenz. Die neueste Anwendungsversion ist [3.4.0](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0) vom 29. Dezember 2026, der Code wurde zuletzt am 31. Dezember 2026 geändert. Grundlage sind das [Repository](https://github.com/open-edge-platform/geti) und die [Installationsanleitung](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Geti im Überblick: Open-Source-App von Intel zum Labeln von Bildern, Trainieren von Erkennungsmodellen und Ausführen auf eigener Hardware. Mit Grenzen.",
    "twitterDescription": "Geti: Bilderkennungsmodelle auf eigener Hardware labeln, trainieren und ausführen.",
    "audience": "Entwickler und Technikteams, die Bilderkennungsmodelle bauen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Geti im Test-Überblick",
    "targetKeywords": [
      "Geti Test",
      "Intel Geti",
      "Geti installieren",
      "Bilderkennung lokal trainieren",
      "Objekterkennung Training",
      "OpenVINO Training"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel XPU",
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**Geti vereint Labeln, Training und Live-Inferenz für Bildmodelle in einer lokalen Anwendung.** **Sie läuft als Windows-App oder als Docker-Container unter Linux.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Geti Bildmodelle ohne Cloud-Dienst trainieren?",
        "answer": "Ja, laut Hersteller: Training und Inferenz laufen auf eigener Intel- oder NVIDIA-Hardware oder auf der CPU.",
        "bullets": [
          "Windows-Installer für CPU, Intel und NVIDIA.",
          "Erkennung, Klassifikation und Instanzsegmentierung.",
          "Modellexport im OpenVINO-Format.",
          "Eine Python-Bibliothek für Arbeit mit Code."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Geti",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Geti?",
        "anchor": "what-is-geti"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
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
        "label": "Wettbewerber und Alternativen",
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
            "text": "Geti ist eine lokale Anwendung, um Bilder zu labeln, darauf ein Modell zu trainieren und es auf einen Videostrom anzuwenden."
          },
          {
            "type": "plain-terms",
            "text": "Sie zeigen Beispielbilder, markieren das Wichtige und erhalten ein Modell, das es findet."
          }
        ],
        "items": [
          "Hersteller: Intel, die Trainings-Engine gibt es als Bibliothek getitune.",
          "Einstieg: Laut Hersteller reichen 10 bis 20 Bilder für den Anfang.",
          "Hardware: 8 CPU-Threads, 16 GB RAM und 40 GB freier Speicher.",
          "Preis: kostenlos; Quellcode unter Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage: Repository, Release-Liste und Installationsanleitung. Nichts wurde installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Geti",
        "content": "**Prüfen Sie vor dem Einsatz Zugriffsschutz und Lizenzen.**",
        "items": [
          "Kein Login: Laut [Installationsanleitung](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) gibt es keine eingebaute Anmeldung, und der Server lauscht standardmäßig auf allen Netzwerkschnittstellen; schützen Sie ihn per Firewall oder Proxy.",
          "Lizenzen: Das Windows-Paket steht unter der Intel Simplified Software License, nicht unter Apache 2.0.",
          "Modelle: Ultralytics-YOLO-Modelle stehen unter AGPL-3.0.",
          "Ohne Internet: Vortrainierte Gewichte werden automatisch geladen, abgeschottete Systeme müssen sie von Hand ablegen.",
          "Ältere NVIDIA-Karten unter Compute Capability 7.5 brauchen einen manuellen Patch."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-geti",
        "title": "Was ist Geti?",
        "content": [
          "**Geti ist die Anwendung, getitune ihre Trainings-Engine.** Die Weboberfläche kommt ohne Code aus, die Bibliothek bietet dasselbe Training in Python.",
          "Der Hersteller optimiert für Intel-CPUs, -GPUs und -NPUs und unterstützt auch NVIDIA CUDA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Wählen Sie den Build passend zur Hardware.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Details": "MSIX-Installer: CPU, Intel XPU oder NVIDIA CUDA"
          },
          {
            "Punkt": "Linux / WSL2",
            "Details": "Docker-Image oder Installationsskript, Ubuntu 24+"
          },
          {
            "Punkt": "Python",
            "Details": "`uv pip install getitune`"
          },
          {
            "Punkt": "Downloads",
            "Details": "[Installationsanleitung](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)"
          },
          {
            "Punkt": "Website",
            "Details": "[docs.geti.intel.com](https://docs.geti.intel.com)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[open-edge-platform/geti](https://github.com/open-edge-platform/geti)"
          }
        ],
        "note": "Die Docker-Weboberfläche öffnet unter `https://localhost:7860` mit selbstsigniertem Zertifikat."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Herstellerbeschreibung; keine wurde hier getestet.**",
        "items": [
          "**Intelligente Annotation:** Rahmen und Polygone mit Hilfe von Modellen wie Segment Anything.",
          "**Modellkatalog:** RF-DETR, YOLOX, D-FINE, Mask R-CNN und weitere Architekturen.",
          "**Pipelines:** USB- oder IP-Kameras und Videodateien als Quelle; Ordner, MQTT oder Webhook als Ziel.",
          "**Datensätze:** Import und Export in COCO, Pascal VOC und YOLO.",
          "**Versionierung:** Modelle bleiben mit Datensatzstand und Trainingseinstellungen verknüpft."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Training und Inferenz finden auf dem Rechner statt, auf dem Geti läuft.** Dokumentierte Übertragungen nach außen sind vor allem die Downloads von Softwarepaketen und vortrainierten Gewichten.",
          "Die für diesen Beitrag gelesene Dokumentation enthält keine Aussage zu Nutzungstelemetrie."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzwerkverkehr noch den Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Label Studio](/de/power-local-llm/label-studio-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Community Edition frei, Bezahlstufen",
            "Hauptunterschied": "Labeling-Plattform für viele Datenarten"
          },
          {
            "App": "[X-AnyLabeling](/de/power-local-llm/x-anylabeling-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos, GPL-3.0",
            "Hauptunterschied": "Desktop-Tool mit KI-gestütztem Labeln"
          },
          {
            "App": "[Labelme](/de/power-local-llm/labelme-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "GPL-3.0, Bezahl-App möglich",
            "Hauptunterschied": "Einfaches Annotationswerkzeug"
          }
        ],
        "note": "Geti passt, wenn das Training im selben Werkzeug liegen soll. Die Apps wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Geti kostenlos?",
            "a": "Der Quellcode ist unter Apache 2.0 frei, im Repository ist kein Bezahlplan genannt."
          },
          {
            "q": "Brauche ich eine GPU?",
            "a": "Nein, es gibt CPU-Builds; für größere Modelle empfiehlt der Hersteller eine GPU."
          },
          {
            "q": "Welche Aufgaben deckt die App ab?",
            "a": "Klassifikation, Objekterkennung und Instanzsegmentierung; die Bibliothek kann mehr."
          },
          {
            "q": "Ist Geti ein Chatbot oder LLM-Tool?",
            "a": "Nein, es baut Bilderkennungsmodelle und nutzt kein Sprachmodell."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Geti eignet sich für Teams, die Bilder labeln, ein Modell trainieren und es an einem Ort auf eigener Hardware betreiben wollen. Setzen Sie eine eigene Anmeldung davor, bevor andere es erreichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/open-edge-platform/geti), gelesen am 2. Januar 2027.",
          "[Release-Seite](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), gelesen am 2. Januar 2027.",
          "[Installationsanleitung](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), gelesen am 2. Januar 2027.",
          "[Dokumentation](https://docs.geti.intel.com), gelesen am 2. Januar 2027.",
          "[Lizenz](https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Label Studio im Test-Überblick](/de/power-local-llm/label-studio-review)",
          "[X-AnyLabeling im Test-Überblick](/de/power-local-llm/x-anylabeling-review)",
          "[Labelme im Test-Überblick](/de/power-local-llm/labelme-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://docs.geti.intel.com",
    "nugget": {
      "angle": "label, train and run a vision model in one local app",
      "fact": "Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware.",
      "sourceUrl": "https://github.com/open-edge-platform/geti",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/geti-review-hero-fr.webp",
    "title": "Geti : entraîner des modèles de vision sur votre propre PC",
    "seoTitle": "Geti : entraîner la vision par ordinateur sur PC",
    "intro": "Geti est une plateforme open source d’Intel pour créer des modèles de vision par ordinateur, de l’annotation à l’inférence en direct. La dernière version de l’application est la [3.4.0](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0) du 29 décembre 2026, et le code a été mis à jour le 31 décembre 2026. Cette présentation s’appuie sur le [dépôt](https://github.com/open-edge-platform/geti) et le [guide d’installation](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), consultés le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "Geti : l’application libre d’Intel pour annoter des images, entraîner des modèles de détection et les exécuter sur votre matériel. Installation et limites.",
    "twitterDescription": "Geti : annoter, entraîner et exécuter des modèles de vision sur votre matériel.",
    "audience": "Développeurs et équipes techniques qui créent des modèles de reconnaissance d’images.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de Geti",
    "targetKeywords": [
      "Geti avis",
      "Intel Geti",
      "installer Geti",
      "entraîner détection d’objets en local",
      "OpenVINO entraînement",
      "vision par ordinateur locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel XPU",
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**Geti réunit annotation, entraînement et inférence en direct dans une application locale.** **Elle fonctionne comme application Windows ou conteneur Docker sous Linux.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Geti peut-il entraîner des modèles de vision sans service cloud ?",
        "answer": "Oui, selon l’éditeur : entraînement et inférence se font sur votre matériel Intel ou NVIDIA, ou sur le processeur.",
        "bullets": [
          "Installateur Windows en versions CPU, Intel et NVIDIA.",
          "Détection, classification et segmentation d’instances.",
          "Export des modèles au format OpenVINO.",
          "Une bibliothèque Python pour travailler par code."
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
        "label": "Avant d’installer Geti",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Geti ?",
        "anchor": "what-is-geti"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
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
            "text": "Geti est une application locale pour annoter des images, y entraîner un modèle et l’appliquer à un flux vidéo."
          },
          {
            "type": "plain-terms",
            "text": "Vous montrez des images d’exemple, marquez ce qui compte et obtenez un modèle qui le repère."
          }
        ],
        "items": [
          "Éditeur : Intel, le moteur d’entraînement est publié sous le nom getitune.",
          "Démarrage : selon l’éditeur, 10 à 20 images suffisent pour commencer.",
          "Matériel : 8 threads CPU, 16 Go de RAM et 40 Go d’espace libre.",
          "Prix : gratuit ; code source sous Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, la liste des versions et le guide d’installation. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Geti",
        "content": "**Vérifiez le contrôle d’accès et les licences avant de déployer.**",
        "items": [
          "Pas de connexion : le [guide d’installation](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) indique qu’aucune authentification n’est intégrée et que le serveur écoute par défaut sur toutes les interfaces réseau ; protégez-le par un pare-feu ou un proxy.",
          "Licences : le paquet Windows relève de l’Intel Simplified Software License, pas d’Apache 2.0.",
          "Modèles : les modèles YOLO d’Ultralytics sont sous AGPL-3.0.",
          "Sans Internet : les poids pré-entraînés se téléchargent automatiquement ; un site isolé doit les placer à la main.",
          "Les anciennes cartes NVIDIA sous la compute capability 7.5 exigent un correctif manuel."
        ],
        "note": "Consulté le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-geti",
        "title": "Qu’est-ce que Geti ?",
        "content": [
          "**Geti est l’application, getitune son moteur d’entraînement.** L’interface web ne demande aucun code, la bibliothèque propose le même entraînement en Python.",
          "L’éditeur optimise pour les CPU, GPU et NPU Intel et prend aussi en charge NVIDIA CUDA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": "**Choisissez la version adaptée à votre matériel.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Détails": "Installateur MSIX : CPU, Intel XPU ou NVIDIA CUDA"
          },
          {
            "Élément": "Linux / WSL2",
            "Détails": "Image Docker ou script, Ubuntu 24 ou plus"
          },
          {
            "Élément": "Python",
            "Détails": "`uv pip install getitune`"
          },
          {
            "Élément": "Téléchargements",
            "Détails": "[guide d’installation](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)"
          },
          {
            "Élément": "Site",
            "Détails": "[docs.geti.intel.com](https://docs.geti.intel.com)"
          },
          {
            "Élément": "Code source",
            "Détails": "[open-edge-platform/geti](https://github.com/open-edge-platform/geti)"
          }
        ],
        "note": "L’interface Docker s’ouvre sur `https://localhost:7860` avec un certificat auto-signé."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la description de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Annotation assistée :** cadres et polygones avec des modèles comme Segment Anything.",
          "**Catalogue de modèles :** RF-DETR, YOLOX, D-FINE, Mask R-CNN et d’autres architectures.",
          "**Pipelines :** caméras USB ou IP et fichiers vidéo en entrée ; dossier, MQTT ou webhook en sortie.",
          "**Jeux de données :** import et export aux formats COCO, Pascal VOC et YOLO.",
          "**Versions :** chaque modèle reste lié à la révision des données et aux réglages."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L’entraînement et l’inférence ont lieu sur la machine qui héberge Geti.** Les transferts externes documentés sont surtout les téléchargements de paquets logiciels et de poids pré-entraînés.",
          "La documentation consultée ne dit rien d’une télémétrie d’usage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Label Studio](/fr/power-local-llm/label-studio-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Édition Community gratuite, offres payantes",
            "Différence principale": "Plateforme d’annotation multi-données"
          },
          {
            "Application": "[X-AnyLabeling](/fr/power-local-llm/x-anylabeling-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit, GPL-3.0",
            "Différence principale": "Outil de bureau à annotation assistée"
          },
          {
            "Application": "[Labelme](/fr/power-local-llm/labelme-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "GPL-3.0, appli payante en option",
            "Différence principale": "Outil d’annotation d’images simple"
          }
        ],
        "note": "Geti convient si l’entraînement doit être dans le même outil. Ces applications n’ont pas été comparées par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Geti est-il gratuit ?",
            "a": "Le code est libre sous Apache 2.0 et le dépôt ne mentionne aucune offre payante."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Non, il existe des versions CPU ; l’éditeur recommande un GPU pour les grands modèles."
          },
          {
            "q": "Quelles tâches l’application gère-t-elle ?",
            "a": "Classification, détection d’objets et segmentation d’instances ; la bibliothèque va plus loin."
          },
          {
            "q": "Geti est-il un chatbot ou un outil LLM ?",
            "a": "Non, il crée des modèles de reconnaissance d’images et n’utilise aucun modèle de langage."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Geti convient aux équipes qui veulent annoter, entraîner et exploiter un modèle au même endroit sur leur matériel. Placez votre propre authentification devant avant de l’ouvrir à d’autres."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/open-edge-platform/geti), consulté le 2 janvier 2027.",
          "[Page de version](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), consulté le 2 janvier 2027.",
          "[Guide d’installation](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), consulté le 2 janvier 2027.",
          "[Documentation](https://docs.geti.intel.com), consulté le 2 janvier 2027.",
          "[Licence](https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de Label Studio](/fr/power-local-llm/label-studio-review)",
          "[Présentation de X-AnyLabeling](/fr/power-local-llm/x-anylabeling-review)",
          "[Présentation de Labelme](/fr/power-local-llm/labelme-review)",
          "[Répertoire des logiciels d’IA locale](/fr/directory): le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://docs.geti.intel.com",
    "nugget": {
      "angle": "label, train and run a vision model in one local app",
      "fact": "Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware.",
      "sourceUrl": "https://github.com/open-edge-platform/geti",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/geti-review-hero-es.webp",
    "title": "Geti: entrena modelos de visión artificial en tu propio PC",
    "seoTitle": "Geti: entrena visión artificial en tu propio equipo",
    "intro": "Geti es una plataforma de código abierto de Intel para crear modelos de visión artificial, desde la anotación hasta la inferencia en vivo. La última versión de la aplicación es la [3.4.0](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), del 29 de diciembre de 2026, y el código se actualizó por última vez el 31 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/open-edge-platform/geti) y la [guía de instalación](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), consultados el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la app.",
    "metaDescription": "Geti: la app de código abierto de Intel para etiquetar imágenes, entrenar modelos de detección y ejecutarlos en tu equipo. Instalación y límites.",
    "twitterDescription": "Geti: etiqueta, entrena y ejecuta modelos de visión en tu propio hardware.",
    "audience": "Desarrolladores y equipos técnicos que crean modelos de reconocimiento de imágenes.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de Geti",
    "targetKeywords": [
      "Geti análisis",
      "Intel Geti",
      "instalar Geti",
      "entrenar detección de objetos en local",
      "OpenVINO entrenamiento",
      "visión artificial local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel XPU",
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**Geti reúne etiquetado, entrenamiento e inferencia en vivo de modelos de imagen en una app local.** **Funciona como app de Windows o contenedor Docker en Linux.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Geti entrenar modelos de visión sin servicios en la nube?",
        "answer": "Sí, según el fabricante: el entrenamiento y la inferencia se hacen en tu hardware Intel o NVIDIA, o en la CPU.",
        "bullets": [
          "Instalador de Windows para CPU, Intel y NVIDIA.",
          "Detección, clasificación y segmentación de instancias.",
          "Exportación de modelos en formato OpenVINO.",
          "Una biblioteca de Python para trabajar con código."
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
        "label": "Antes de instalar Geti",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Geti?",
        "anchor": "what-is-geti"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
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
            "text": "Geti es una app local para etiquetar imágenes, entrenar un modelo con ellas y aplicarlo a un flujo de vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Muestras imágenes de ejemplo, marcas lo importante y obtienes un modelo que lo encuentra."
          }
        ],
        "items": [
          "Fabricante: Intel; el motor de entrenamiento se publica como la biblioteca getitune.",
          "Comienzo: según el fabricante bastan de 10 a 20 imágenes.",
          "Hardware: 8 hilos de CPU, 16 GB de RAM y 40 GB libres.",
          "Precio: gratis; código fuente con licencia Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, las versiones y la guía de instalación. No se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Geti",
        "content": "**Revisa el control de acceso y las licencias antes de desplegarlo.**",
        "items": [
          "Sin inicio de sesión: la [guía de instalación](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) indica que no hay autenticación integrada y que el servidor escucha por defecto en todas las interfaces de red; protégelo con un cortafuegos o un proxy.",
          "Licencias: el paquete de Windows usa la Intel Simplified Software License, no Apache 2.0.",
          "Modelos: los modelos YOLO de Ultralytics tienen licencia AGPL-3.0.",
          "Sin internet: los pesos preentrenados se descargan solos; en redes aisladas hay que colocarlos a mano.",
          "Las tarjetas NVIDIA antiguas con compute capability inferior a 7.5 necesitan un parche manual."
        ],
        "note": "Consultado el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-geti",
        "title": "¿Qué es Geti?",
        "content": [
          "**Geti es la aplicación y getitune su motor de entrenamiento.** La interfaz web no requiere código y la biblioteca ofrece el mismo entrenamiento desde Python.",
          "El fabricante optimiza para CPU, GPU y NPU de Intel y también admite NVIDIA CUDA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": "**Elige la versión que corresponde a tu hardware.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Detalles": "Instalador MSIX: CPU, Intel XPU o NVIDIA CUDA"
          },
          {
            "Elemento": "Linux / WSL2",
            "Detalles": "Imagen Docker o script, Ubuntu 24 o superior"
          },
          {
            "Elemento": "Python",
            "Detalles": "`uv pip install getitune`"
          },
          {
            "Elemento": "Descargas",
            "Detalles": "[guía de instalación](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)"
          },
          {
            "Elemento": "Web",
            "Detalles": "[docs.geti.intel.com](https://docs.geti.intel.com)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[open-edge-platform/geti](https://github.com/open-edge-platform/geti)"
          }
        ],
        "note": "La interfaz web de Docker se abre en `https://localhost:7860` con un certificado autofirmado."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la descripción del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Anotación asistida:** cajas y polígonos con modelos como Segment Anything.",
          "**Catálogo de modelos:** RF-DETR, YOLOX, D-FINE, Mask R-CNN y otras arquitecturas.",
          "**Flujos:** cámaras USB o IP y archivos de vídeo como entrada; carpeta, MQTT o webhook como salida.",
          "**Conjuntos de datos:** importación y exportación en COCO, Pascal VOC y YOLO.",
          "**Versiones:** cada modelo queda ligado a la revisión de datos y a los ajustes de entrenamiento."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El entrenamiento y la inferencia ocurren en el equipo que aloja Geti.** Las transferencias externas documentadas son sobre todo las descargas de paquetes y de pesos preentrenados.",
          "La documentación consultada no dice nada sobre telemetría de uso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Label Studio](/es/power-local-llm/label-studio-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Edición Community gratis, planes de pago",
            "Diferencia principal": "Plataforma de etiquetado para muchos datos"
          },
          {
            "App": "[X-AnyLabeling](/es/power-local-llm/x-anylabeling-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis, GPL-3.0",
            "Diferencia principal": "Herramienta de escritorio con etiquetado asistido"
          },
          {
            "App": "[Labelme](/es/power-local-llm/labelme-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "GPL-3.0, app de pago opcional",
            "Diferencia principal": "Anotador de imágenes sencillo"
          }
        ],
        "note": "Elige Geti si el entrenamiento debe estar en la misma herramienta. No se han probado estas apps entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Geti?",
            "a": "El código es libre con Apache 2.0 y el repositorio no anuncia ningún plan de pago."
          },
          {
            "q": "¿Necesito una GPU?",
            "a": "No, hay versiones para CPU; el fabricante recomienda GPU para modelos grandes."
          },
          {
            "q": "¿Qué tareas cubre la app?",
            "a": "Clasificación, detección de objetos y segmentación de instancias; la biblioteca abarca más."
          },
          {
            "q": "¿Es Geti un chatbot o una herramienta LLM?",
            "a": "No, crea modelos de reconocimiento de imágenes y no usa ningún modelo de lenguaje."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Geti encaja con equipos que quieren etiquetar, entrenar y ejecutar un modelo en un solo sitio y en su propio hardware. Añade tu propia autenticación antes de que otros puedan acceder."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/open-edge-platform/geti), consultado el 2 de enero de 2027.",
          "[Página de la versión](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), consultado el 2 de enero de 2027.",
          "[Guía de instalación](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), consultado el 2 de enero de 2027.",
          "[Documentación](https://docs.geti.intel.com), consultado el 2 de enero de 2027.",
          "[Licencia](https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Label Studio](/es/power-local-llm/label-studio-review)",
          "[Análisis de X-AnyLabeling](/es/power-local-llm/x-anylabeling-review)",
          "[Análisis de Labelme](/es/power-local-llm/labelme-review)",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://docs.geti.intel.com",
    "nugget": {
      "angle": "label, train and run a vision model in one local app",
      "fact": "Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware.",
      "sourceUrl": "https://github.com/open-edge-platform/geti",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/geti-review-hero-pt.webp",
    "title": "Geti: treine modelos de visão computacional no seu próprio PC",
    "seoTitle": "Geti: treine visão computacional no seu próprio PC",
    "intro": "O Geti é uma plataforma de código aberto da Intel para criar modelos de visão computacional, da anotação à inferência ao vivo. A versão mais recente do aplicativo é a [3.4.0](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), de 29 de dezembro de 2026, e o código foi atualizado pela última vez em 31 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/open-edge-platform/geti) e no [guia de instalação](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), consultados em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou o app.",
    "metaDescription": "Geti: o app de código aberto da Intel para rotular imagens, treinar modelos de detecção e executá-los no seu computador. Instalação e limites.",
    "twitterDescription": "Geti: rotule, treine e execute modelos de visão no seu próprio hardware.",
    "audience": "Desenvolvedores e equipes técnicas que criam modelos de reconhecimento de imagens.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Geti",
    "targetKeywords": [
      "Geti análise",
      "Intel Geti",
      "instalar Geti",
      "treinar detecção de objetos local",
      "OpenVINO treinamento",
      "visão computacional local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel XPU",
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**O Geti reúne rotulagem, treinamento e inferência ao vivo de modelos de imagem em um app local.** **Roda como app do Windows ou contêiner Docker no Linux.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Geti treina modelos de visão sem serviços na nuvem?",
        "answer": "Sim, segundo o fabricante: treinamento e inferência rodam no seu hardware Intel ou NVIDIA, ou na CPU.",
        "bullets": [
          "Instalador para Windows em versões CPU, Intel e NVIDIA.",
          "Detecção, classificação e segmentação de instâncias.",
          "Exportação de modelos no formato OpenVINO.",
          "Uma biblioteca Python para quem prefere código."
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
        "label": "Antes de instalar o Geti",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Geti?",
        "anchor": "what-is-geti"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Funções",
        "anchor": "key-features"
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
            "text": "O Geti é um app local para rotular imagens, treinar um modelo com elas e aplicá-lo a um fluxo de vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Você mostra imagens de exemplo, marca o que importa e recebe um modelo que encontra isso."
          }
        ],
        "items": [
          "Fabricante: Intel; o motor de treinamento é publicado como a biblioteca getitune.",
          "Começo: segundo o fabricante, 10 a 20 imagens bastam.",
          "Hardware: 8 threads de CPU, 16 GB de RAM e 40 GB livres.",
          "Preço: gratuito; código-fonte sob Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, nas versões e no guia de instalação. Nada foi instalado ou medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Geti",
        "content": "**Verifique o controle de acesso e as licenças antes de implantar.**",
        "items": [
          "Sem login: o [guia de instalação](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) informa que não há autenticação integrada e que o servidor escuta por padrão em todas as interfaces de rede; proteja-o com firewall ou proxy.",
          "Licenças: o pacote para Windows usa a Intel Simplified Software License, não a Apache 2.0.",
          "Modelos: os modelos YOLO da Ultralytics têm licença AGPL-3.0.",
          "Sem internet: os pesos pré-treinados são baixados automaticamente; em redes isoladas é preciso copiá-los à mão.",
          "Placas NVIDIA antigas com compute capability abaixo de 7.5 exigem um patch manual."
        ],
        "note": "Consultado em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-geti",
        "title": "O que é o Geti?",
        "content": [
          "**O Geti é o aplicativo e o getitune é o motor de treinamento.** A interface web dispensa código e a biblioteca oferece o mesmo treinamento em Python.",
          "O fabricante otimiza para CPUs, GPUs e NPUs Intel e também suporta NVIDIA CUDA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**Escolha a versão adequada ao seu hardware.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Detalhes": "Instalador MSIX: CPU, Intel XPU ou NVIDIA CUDA"
          },
          {
            "Item": "Linux / WSL2",
            "Detalhes": "Imagem Docker ou script, Ubuntu 24 ou superior"
          },
          {
            "Item": "Python",
            "Detalhes": "`uv pip install getitune`"
          },
          {
            "Item": "Downloads",
            "Detalhes": "[guia de instalação](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)"
          },
          {
            "Item": "Site",
            "Detalhes": "[docs.geti.intel.com](https://docs.geti.intel.com)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[open-edge-platform/geti](https://github.com/open-edge-platform/geti)"
          }
        ],
        "note": "A interface web no Docker abre em `https://localhost:7860` com certificado autoassinado."
      },
      "features": {
        "id": "key-features",
        "title": "Funções",
        "content": "**Estas funções vêm da descrição do fabricante; nenhuma foi testada aqui.**",
        "items": [
          "**Anotação assistida:** caixas e polígonos com modelos como o Segment Anything.",
          "**Catálogo de modelos:** RF-DETR, YOLOX, D-FINE, Mask R-CNN e outras arquiteturas.",
          "**Pipelines:** câmeras USB ou IP e arquivos de vídeo como entrada; pasta, MQTT ou webhook como saída.",
          "**Conjuntos de dados:** importação e exportação em COCO, Pascal VOC e YOLO.",
          "**Versões:** cada modelo fica ligado à revisão dos dados e aos ajustes de treinamento."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Treinamento e inferência acontecem na máquina que hospeda o Geti.** As transferências externas documentadas são principalmente os downloads de pacotes e de pesos pré-treinados.",
          "A documentação consultada não traz informação sobre telemetria de uso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Label Studio](/pt/power-local-llm/label-studio-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Community Edition grátis, planos pagos",
            "Principal diferença": "Plataforma de rotulagem para vários dados"
          },
          {
            "App": "[X-AnyLabeling](/pt/power-local-llm/x-anylabeling-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis, GPL-3.0",
            "Principal diferença": "Ferramenta desktop com rotulagem assistida"
          },
          {
            "App": "[Labelme](/pt/power-local-llm/labelme-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "GPL-3.0, app pago opcional",
            "Principal diferença": "Anotador de imagens simples"
          }
        ],
        "note": "Prefira o Geti se o treinamento deve ficar na mesma ferramenta. Estes apps não foram testados entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Geti é gratuito?",
            "a": "O código é livre sob Apache 2.0 e o repositório não anuncia plano pago."
          },
          {
            "q": "Preciso de GPU?",
            "a": "Não, há versões para CPU; o fabricante recomenda GPU para modelos maiores."
          },
          {
            "q": "Que tarefas o app cobre?",
            "a": "Classificação, detecção de objetos e segmentação de instâncias; a biblioteca vai além."
          },
          {
            "q": "O Geti é um chatbot ou ferramenta de LLM?",
            "a": "Não, ele cria modelos de reconhecimento de imagens e não usa modelo de linguagem."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Geti serve a equipes que querem rotular, treinar e executar um modelo em um só lugar, no próprio hardware. Coloque sua própria autenticação antes de liberar o acesso a outras pessoas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/open-edge-platform/geti), consultado em 2 de janeiro de 2027.",
          "[Página da versão](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), consultado em 2 de janeiro de 2027.",
          "[Guia de instalação](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), consultado em 2 de janeiro de 2027.",
          "[Documentação](https://docs.geti.intel.com), consultado em 2 de janeiro de 2027.",
          "[Licença](https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Label Studio](/pt/power-local-llm/label-studio-review)",
          "[Análise do X-AnyLabeling](/pt/power-local-llm/x-anylabeling-review)",
          "[Análise do Labelme](/pt/power-local-llm/labelme-review)",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://docs.geti.intel.com",
    "nugget": {
      "angle": "label, train and run a vision model in one local app",
      "fact": "Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware.",
      "sourceUrl": "https://github.com/open-edge-platform/geti",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/geti-review-hero-ja.webp",
    "title": "Getiレビュー：画像認識モデルを自分のPCで学習できる",
    "seoTitle": "Getiレビュー：画像認識モデルを自分のPCで学習",
    "intro": "Getiは、アノテーションからリアルタイム推論までを扱う、Intelのオープンソース画像認識プラットフォームです。アプリの最新版は2026年12月29日公開の[3.4.0](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0)で、コードの最終更新は2026年12月31日です。本記事は2027年1月2日に確認した[リポジトリ](https://github.com/open-edge-platform/geti)と[インストールガイド](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Getiは画像のラベル付け、検出・分割モデルの学習、実行を自分のPCやサーバーで行うIntel製オープンソースアプリ。導入方法と注意点を解説します。",
    "twitterDescription": "Geti：画像認識モデルを自分の機材でラベル付け・学習・実行。",
    "audience": "画像認識モデルを作る開発者と技術チーム。",
    "readTime": "約5分で読めます",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Getiレビュー",
    "targetKeywords": [
      "Geti レビュー",
      "Intel Geti",
      "Geti インストール",
      "物体検出 ローカル学習",
      "OpenVINO 学習",
      "画像認識 ローカル"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel XPU",
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**Getiは画像モデルのラベル付け、学習、ライブ推論を1つのローカルアプリにまとめます。** **WindowsアプリかLinuxのDockerコンテナとして動きます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Getiはクラウドなしで画像モデルを学習できますか",
        "answer": "開発元によれば可能です。学習も推論も手元のIntelかNVIDIAの機材、またはCPUで行います。",
        "bullets": [
          "WindowsインストーラーはCPU、Intel、NVIDIA向け。",
          "物体検出、画像分類、インスタンス分割に対応。",
          "モデルはOpenVINO形式で書き出せます。",
          "コードで扱うPythonライブラリもあります。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Getiを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Getiとは",
        "anchor": "what-is-geti"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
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
            "text": "Getiは画像にラベルを付け、モデルを学習し、映像ストリームに適用するローカルアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "例の画像を見せて重要な部分に印を付けると、それを見つけるモデルができます。"
          }
        ],
        "items": [
          "開発元：Intel。学習エンジンはgetituneライブラリとして公開。",
          "開始：開発元は10～20枚の画像から始められるとしています。",
          "必要環境：CPU8スレッド、RAM16GB、空き容量40GB。",
          "価格：無料。ソースコードはApache 2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、リリース一覧、インストールガイドに基づきます。インストールや計測はしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Getiを導入する前に",
        "content": "**公開する前にアクセス制御とライセンスを確認してください。**",
        "items": [
          "ログインなし：[インストールガイド](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)によると認証機能はなく、サーバーは既定で全ネットワークインターフェースで待ち受けます。ファイアウォールやプロキシで制限してください。",
          "ライセンス：Windows版パッケージはApache 2.0ではなくIntel Simplified Software Licenseです。",
          "モデル：UltralyticsのYOLOモデルはAGPL-3.0です。",
          "オフライン：事前学習済みの重みは自動でダウンロードされるため、閉域環境では手動配置が必要です。",
          "compute capability 7.5未満の古いNVIDIA GPUには手動パッチが必要です。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-geti",
        "title": "Getiとは",
        "content": [
          "**Getiがアプリ本体、getituneが学習エンジンです。** Web画面はコード不要で、ライブラリを使えばPythonから同じ学習ができます。",
          "開発元はIntelのCPU、GPU、NPU向けに最適化しており、NVIDIA CUDAにも対応します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**手元のハードウェアに合う版を選びます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "内容": "MSIX：CPU、Intel XPU、NVIDIA CUDA版"
          },
          {
            "項目": "Linux / WSL2",
            "内容": "Dockerイメージか導入スクリプト、Ubuntu 24以降"
          },
          {
            "項目": "Python",
            "内容": "`uv pip install getitune`"
          },
          {
            "項目": "ダウンロード",
            "内容": "[インストールガイド](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)"
          },
          {
            "項目": "公式サイト",
            "内容": "[docs.geti.intel.com](https://docs.geti.intel.com)"
          },
          {
            "項目": "ソースコード",
            "内容": "[open-edge-platform/geti](https://github.com/open-edge-platform/geti)"
          }
        ],
        "note": "Docker版のWeb画面は自己署名証明書で`https://localhost:7860`に開きます。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下は開発元の説明に基づく機能で、本記事では動作を確認していません。**",
        "items": [
          "**スマートアノテーション：** Segment Anythingなどのモデルが矩形や多角形を補助。",
          "**モデルカタログ：** RF-DETR、YOLOX、D-FINE、Mask R-CNNなど。",
          "**パイプライン：** USB・IPカメラや動画を入力し、フォルダー、MQTT、webhookへ出力。",
          "**データセット：** COCO、Pascal VOC、YOLO形式の読み込みと書き出し。",
          "**バージョン管理：** モデルはデータの版と学習設定に紐づきます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**学習と推論はGetiを動かすマシン上で行われます。** 資料にある外部との通信は、主にソフトウェアパッケージと学習済み重みのダウンロードです。",
          "確認した資料には利用状況テレメトリーに関する記述はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容の調査やコード監査をしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Label Studio](/ja/power-local-llm/label-studio-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格／ライセンス": "無料のCommunity版と有料版",
            "主な違い": "多様なデータ向けのラベル付け基盤"
          },
          {
            "アプリ": "[X-AnyLabeling](/ja/power-local-llm/x-anylabeling-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格／ライセンス": "無料、GPL-3.0",
            "主な違い": "AI補助付きのデスクトップ用ラベルツール"
          },
          {
            "アプリ": "[Labelme](/ja/power-local-llm/labelme-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格／ライセンス": "GPL-3.0、有料アプリあり",
            "主な違い": "シンプルな画像アノテーションツール"
          }
        ],
        "note": "学習まで同じ道具で行うならGetiが向きます。各アプリの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Getiは無料ですか",
            "a": "ソースコードはApache 2.0で無料です。リポジトリに有料プランの記載はありません。"
          },
          {
            "q": "GPUは必須ですか",
            "a": "いいえ、CPU版があります。大きなモデルにはGPUが推奨されています。"
          },
          {
            "q": "アプリで扱える作業は何ですか",
            "a": "画像分類、物体検出、インスタンス分割です。ライブラリではさらに多くに対応します。"
          },
          {
            "q": "GetiはチャットボットやLLMのツールですか",
            "a": "いいえ。画像認識モデルを作るもので、言語モデルは使いません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Getiは、画像のラベル付けから学習、実行までを自前の機材でまとめたいチーム向けです。他の人がアクセスできるようにする前に、認証を自分で追加してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/open-edge-platform/geti), 2027年1月2日閲覧。",
          "[リリースページ](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), 2027年1月2日閲覧。",
          "[インストールガイド](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), 2027年1月2日閲覧。",
          "[ドキュメント](https://docs.geti.intel.com), 2027年1月2日閲覧。",
          "[ライセンス](https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt), 2027年1月2日閲覧。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Label Studioレビュー](/ja/power-local-llm/label-studio-review)",
          "[X-AnyLabelingレビュー](/ja/power-local-llm/x-anylabeling-review)",
          "[Labelmeレビュー](/ja/power-local-llm/labelme-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory): 全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://docs.geti.intel.com",
    "nugget": {
      "angle": "label, train and run a vision model in one local app",
      "fact": "Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware.",
      "sourceUrl": "https://github.com/open-edge-platform/geti",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/geti-review-hero-zh.webp",
    "title": "Geti 评测：在自己的电脑上训练计算机视觉模型",
    "seoTitle": "Geti 评测：在自己的电脑上训练计算机视觉模型",
    "intro": "Geti 是 Intel 推出的开源计算机视觉平台，涵盖从标注到实时推理的流程。应用最新版本为 2026年12月29日发布的 [3.4.0](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0)，代码最后更新于 2026年12月31日。本文依据 2027年1月2日查阅的[代码仓库](https://github.com/open-edge-platform/geti)和[安装指南](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)；PromptQuorum 未安装或测试该应用。",
    "metaDescription": "Geti 是 Intel 的开源应用，可在自己的电脑或服务器上标注图像、训练检测与分割模型并运行。本文介绍安装方式、硬件要求、许可证差异和访问控制方面的限制。",
    "twitterDescription": "Geti：在自有硬件上标注、训练并运行视觉模型。",
    "audience": "构建图像识别模型的开发者和工程团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Geti 评测",
    "targetKeywords": [
      "Geti 评测",
      "Intel Geti",
      "Geti 安装",
      "本地训练目标检测",
      "OpenVINO 训练",
      "本地计算机视觉"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel XPU",
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**Geti 把图像模型的标注、训练和实时推理放在一个本地应用里。** **它以 Windows 应用或 Linux Docker 容器运行。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Geti 能在不用云服务的情况下训练视觉模型吗",
        "answer": "据开发方介绍可以：训练和推理在您自己的 Intel 或 NVIDIA 硬件上，或在 CPU 上完成。",
        "bullets": [
          "Windows 安装包分 CPU、Intel 和 NVIDIA 版本。",
          "支持检测、分类和实例分割。",
          "模型可导出为 OpenVINO 格式。",
          "另有面向代码流程的 Python 库。"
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
        "label": "安装 Geti 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Geti 是什么",
        "anchor": "what-is-geti"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "竞品与替代方案",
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
            "text": "Geti 是一款本地应用，用于标注图像、训练模型并应用到视频流。"
          },
          {
            "type": "plain-terms",
            "text": "给它看示例图片并标出重点，就能得到一个会识别这些内容的模型。"
          }
        ],
        "items": [
          "开发方：Intel，训练引擎以 getitune 库发布。",
          "起步：开发方称 10 到 20 张图即可开始。",
          "硬件：8 线程 CPU、16 GB 内存和 40 GB 可用磁盘。",
          "价格：免费；源代码采用 Apache 2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库、版本列表和安装指南。未做安装或测量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Geti 之前",
        "content": "**部署前请检查访问控制和许可证。**",
        "items": [
          "无登录功能：[安装指南](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)称没有内置身份验证，服务器默认监听所有网络接口；请用防火墙或代理加以限制。",
          "许可证：Windows 安装包采用 Intel Simplified Software License，而非 Apache 2.0。",
          "模型：Ultralytics YOLO 模型采用 AGPL-3.0。",
          "离线环境：预训练权重会自动下载，隔离网络需手动放置。",
          "compute capability 低于 7.5 的旧款 NVIDIA 显卡需要手动打补丁。"
        ],
        "note": "查阅日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-geti",
        "title": "Geti 是什么",
        "content": [
          "**Geti 是应用，getitune 是它的训练引擎。** 网页界面无需写代码，库则支持用 Python 完成同样的训练。",
          "开发方针对 Intel CPU、GPU 和 NPU 优化，同时支持 NVIDIA CUDA。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**按硬件选择对应版本。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Windows",
            "说明": "MSIX 安装包：CPU、Intel XPU 或 NVIDIA CUDA"
          },
          {
            "项目": "Linux / WSL2",
            "说明": "Docker 镜像或安装脚本，Ubuntu 24 及以上"
          },
          {
            "项目": "Python",
            "说明": "`uv pip install getitune`"
          },
          {
            "项目": "下载",
            "说明": "[安装指南](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)"
          },
          {
            "项目": "官网",
            "说明": "[docs.geti.intel.com](https://docs.geti.intel.com)"
          },
          {
            "项目": "源代码",
            "说明": "[open-edge-platform/geti](https://github.com/open-edge-platform/geti)"
          }
        ],
        "note": "Docker 网页界面以自签名证书在 `https://localhost:7860` 打开。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自开发方描述，本文未做测试。**",
        "items": [
          "**智能标注：** 借助 Segment Anything 等模型生成框和多边形。",
          "**模型目录：** RF-DETR、YOLOX、D-FINE、Mask R-CNN 等架构。",
          "**流水线：** 输入支持 USB 或 IP 摄像头与视频文件，输出到文件夹、MQTT 或 webhook。",
          "**数据集：** 支持 COCO、Pascal VOC 和 YOLO 格式导入导出。",
          "**版本管理：** 模型与数据集版本和训练参数保持关联。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**训练和推理都在运行 Geti 的机器上进行。** 文档中提到的对外传输主要是下载软件包和预训练权重。",
          "本文查阅的文档未提及使用情况遥测。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Label Studio](/zh/power-local-llm/label-studio-review)",
            "平台": "Windows、Mac、Linux",
            "价格/许可证": "社区版免费，另有付费版",
            "主要区别": "面向多种数据的标注平台"
          },
          {
            "应用": "[X-AnyLabeling](/zh/power-local-llm/x-anylabeling-review)",
            "平台": "Windows、Mac、Linux",
            "价格/许可证": "免费，GPL-3.0",
            "主要区别": "带 AI 辅助的桌面标注工具"
          },
          {
            "应用": "[Labelme](/zh/power-local-llm/labelme-review)",
            "平台": "Windows、Mac、Linux",
            "价格/许可证": "GPL-3.0，另有付费应用",
            "主要区别": "简洁的图像标注工具"
          }
        ],
        "note": "若希望训练也在同一工具内完成，可选 Geti。这些应用未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Geti 免费吗",
            "a": "源代码以 Apache 2.0 免费提供，仓库中没有付费方案。"
          },
          {
            "q": "必须有 GPU 吗",
            "a": "不必，有 CPU 版本；较大的模型建议使用 GPU。"
          },
          {
            "q": "应用支持哪些任务",
            "a": "图像分类、目标检测和实例分割；库支持更多。"
          },
          {
            "q": "Geti 是聊天机器人或大模型工具吗",
            "a": "不是，它用于构建图像识别模型，不使用语言模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Geti 适合希望在自有硬件上集中完成标注、训练和运行的团队。让他人访问之前，请先自行加上身份验证。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/open-edge-platform/geti), 2027年1月2日查阅。",
          "[版本发布页](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), 2027年1月2日查阅。",
          "[安装指南](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), 2027年1月2日查阅。",
          "[文档](https://docs.geti.intel.com), 2027年1月2日查阅。",
          "[许可证](https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt), 2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Label Studio 评测](/zh/power-local-llm/label-studio-review)",
          "[X-AnyLabeling 评测](/zh/power-local-llm/x-anylabeling-review)",
          "[Labelme 评测](/zh/power-local-llm/labelme-review)",
          "[本地AI软件目录](/zh/directory): 完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://docs.geti.intel.com",
    "nugget": {
      "angle": "label, train and run a vision model in one local app",
      "fact": "Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware.",
      "sourceUrl": "https://github.com/open-edge-platform/geti",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/geti-review-hero-ar.webp",
    "title": "مراجعة Geti: درّب نماذج الرؤية الحاسوبية على جهازك",
    "seoTitle": "Geti: تدريب نماذج الرؤية الحاسوبية على جهازك الخاص",
    "intro": "Geti منصة مفتوحة المصدر من Intel لبناء نماذج الرؤية الحاسوبية، من الوسم إلى الاستدلال المباشر. أحدث إصدار للتطبيق هو [3.4.0](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0) بتاريخ 29 ديسمبر 2026، وآخر تحديث للشيفرة في 31 ديسمبر 2026. تستند هذه المراجعة إلى [المستودع](https://github.com/open-edge-platform/geti) و[دليل التثبيت](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) المطّلع عليهما في 2 يناير 2027، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "Geti تطبيق مفتوح المصدر من Intel لوسم الصور وتدريب نماذج الكشف وتشغيلها على جهازك أو خادمك، مع طريقة التثبيت والحدود التي يجب معرفتها.",
    "twitterDescription": "Geti: وسم نماذج الرؤية وتدريبها وتشغيلها على عتادك.",
    "audience": "المطوّرون والفرق الهندسية التي تبني نماذج التعرّف على الصور.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Geti",
    "targetKeywords": [
      "مراجعة Geti",
      "Intel Geti",
      "تثبيت Geti",
      "تدريب كشف الأجسام محلياً",
      "OpenVINO",
      "رؤية حاسوبية محلية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel XPU",
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**يجمع Geti وسم الصور والتدريب والاستدلال المباشر في تطبيق محلي واحد.** **ويعمل كتطبيق Windows أو كحاوية Docker على Linux.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يدرّب Geti نماذج الرؤية دون خدمة سحابية؟",
        "answer": "نعم وفق الشركة: يجري التدريب والاستدلال على عتاد Intel أو NVIDIA لديك أو على المعالج.",
        "bullets": [
          "مثبّت Windows بنسخ للمعالج وIntel وNVIDIA.",
          "الكشف والتصنيف وتقسيم الأجسام.",
          "تصدير النماذج بصيغة OpenVINO.",
          "مكتبة Python لمن يفضّل البرمجة."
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
        "label": "قبل تثبيت Geti",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Geti؟",
        "anchor": "what-is-geti"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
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
            "text": "Geti تطبيق محلي لوسم الصور وتدريب نموذج عليها وتشغيله على بث فيديو."
          },
          {
            "type": "plain-terms",
            "text": "تعرض عليه صوراً مثالاً وتحدد المهم فتحصل على نموذج يكتشفه."
          }
        ],
        "items": [
          "الشركة: Intel، ومحرّك التدريب منشور كمكتبة getitune.",
          "البداية: تقول الشركة إن 10 إلى 20 صورة تكفي.",
          "العتاد: 8 خيوط معالجة و16 جيجابايت ذاكرة و40 جيجابايت مساحة حرة.",
          "السعر: مجاني، والشيفرة برخصة Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى المستودع وقائمة الإصدارات ودليل التثبيت. لم يُثبَّت أو يُقَس شيء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Geti",
        "content": "**تحقّق من التحكم في الوصول والتراخيص قبل النشر.**",
        "items": [
          "لا تسجيل دخول: يذكر [دليل التثبيت](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) أنه لا توجد مصادقة مدمجة وأن الخادم يستمع افتراضياً على جميع واجهات الشبكة، فقيّده بجدار ناري أو وسيط.",
          "التراخيص: حزمة Windows برخصة Intel Simplified Software License لا Apache 2.0.",
          "النماذج: نماذج YOLO من Ultralytics برخصة AGPL-3.0.",
          "دون إنترنت: تُنزَّل الأوزان المدرَّبة مسبقاً تلقائياً، وتحتاج الشبكات المعزولة إلى وضعها يدوياً.",
          "بطاقات NVIDIA القديمة دون compute capability 7.5 تحتاج إلى تصحيح يدوي."
        ],
        "note": "اطُّلع عليها في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-geti",
        "title": "ما هو Geti؟",
        "content": [
          "**Geti هو التطبيق وgetitune محرّك تدريبه.** واجهة الويب لا تحتاج إلى برمجة، والمكتبة تتيح التدريب نفسه من Python.",
          "تحسّن الشركة الأداء لمعالجات Intel ووحدات GPU وNPU وتدعم NVIDIA CUDA أيضاً."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**اختر النسخة المناسبة لعتادك.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Windows",
            "التفاصيل": "مثبّت MSIX: ‏CPU أو Intel XPU أو NVIDIA CUDA"
          },
          {
            "البند": "Linux / WSL2",
            "التفاصيل": "صورة Docker أو سكربت، Ubuntu 24 فأحدث"
          },
          {
            "البند": "Python",
            "التفاصيل": "`uv pip install getitune`"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[دليل التثبيت](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[docs.geti.intel.com](https://docs.geti.intel.com)"
          },
          {
            "البند": "الشيفرة",
            "التفاصيل": "[open-edge-platform/geti](https://github.com/open-edge-platform/geti)"
          }
        ],
        "note": "تفتح واجهة Docker على `https://localhost:7860` بشهادة موقّعة ذاتياً."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف من وصف الشركة ولم يُختبر أي منها هنا.**",
        "items": [
          "**وسم ذكي:** صناديق ومضلعات بمساعدة نماذج مثل Segment Anything.",
          "**فهرس النماذج:** RF-DETR وYOLOX وD-FINE وMask R-CNN وغيرها.",
          "**خطوط المعالجة:** كاميرات USB أو IP وملفات فيديو كمدخل، ومجلد أو MQTT أو webhook كمخرج.",
          "**مجموعات البيانات:** استيراد وتصدير بصيغ COCO وPascal VOC وYOLO.",
          "**الإصدارات:** يبقى كل نموذج مرتبطاً بنسخة البيانات وإعدادات التدريب."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**يجري التدريب والاستدلال على الجهاز الذي يستضيف Geti.** وأبرز عمليات النقل الخارجية الموثّقة تنزيل الحزم البرمجية والأوزان المدرَّبة مسبقاً.",
          "لا تتضمّن الوثائق المطّلع عليها أي ذكر لقياس الاستخدام عن بُعد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة ولم تدقّق الشيفرة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Label Studio](/ar/power-local-llm/label-studio-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "إصدار مجتمعي مجاني وخطط مدفوعة",
            "الفرق الأساسي": "منصة وسم لأنواع بيانات كثيرة"
          },
          {
            "التطبيق": "[X-AnyLabeling](/ar/power-local-llm/x-anylabeling-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني، GPL-3.0",
            "الفرق الأساسي": "أداة سطح مكتب للوسم بمساعدة الذكاء الاصطناعي"
          },
          {
            "التطبيق": "[Labelme](/ar/power-local-llm/labelme-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "GPL-3.0 وتطبيق مدفوع اختياري",
            "الفرق الأساسي": "أداة بسيطة لوسم الصور"
          }
        ],
        "note": "اختر Geti إذا أردت التدريب في الأداة نفسها. لم تُختبر هذه التطبيقات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Geti مجاني؟",
            "a": "الشيفرة مجانية برخصة Apache 2.0 ولا تظهر خطة مدفوعة في المستودع."
          },
          {
            "q": "هل أحتاج إلى GPU؟",
            "a": "لا، توجد نسخ للمعالج، وتوصي الشركة بوحدة GPU للنماذج الكبيرة."
          },
          {
            "q": "ما المهام التي يغطيها التطبيق؟",
            "a": "تصنيف الصور وكشف الأجسام وتقسيمها، وتغطي المكتبة مهام أكثر."
          },
          {
            "q": "هل Geti روبوت محادثة أو أداة نماذج لغوية؟",
            "a": "لا، بل يبني نماذج للتعرّف على الصور ولا يستخدم نموذجاً لغوياً."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Geti الفرق التي تريد وسم الصور وتدريب النموذج وتشغيله في مكان واحد على عتادها. أضف مصادقة خاصة بك قبل إتاحته للآخرين."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/open-edge-platform/geti), اطُّلع عليه في 2 يناير 2027.",
          "[صفحة الإصدار](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), اطُّلع عليه في 2 يناير 2027.",
          "[دليل التثبيت](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق](https://docs.geti.intel.com), اطُّلع عليه في 2 يناير 2027.",
          "[الترخيص](https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt), اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Label Studio](/ar/power-local-llm/label-studio-review)",
          "[مراجعة X-AnyLabeling](/ar/power-local-llm/x-anylabeling-review)",
          "[مراجعة Labelme](/ar/power-local-llm/labelme-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://docs.geti.intel.com",
    "nugget": {
      "angle": "label, train and run a vision model in one local app",
      "fact": "Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware.",
      "sourceUrl": "https://github.com/open-edge-platform/geti",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/geti-review-hero-ko.webp",
    "title": "Geti 리뷰: 내 PC에서 컴퓨터 비전 모델 학습하기",
    "seoTitle": "Geti 리뷰: 내 PC에서 컴퓨터 비전 모델 학습하기",
    "intro": "Geti는 라벨링부터 실시간 추론까지 다루는 Intel의 오픈 소스 컴퓨터 비전 플랫폼입니다. 최신 앱 버전은 2026년 12월 29일의 [3.4.0](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0)이며 코드는 2026년 12월 31일에 마지막으로 갱신되었습니다. 이 글은 2027년 1월 2일에 확인한 [저장소](https://github.com/open-edge-platform/geti)와 [설치 안내](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Geti는 내 PC나 서버에서 이미지를 라벨링하고 검출·분할 모델을 학습해 실행하는 Intel의 오픈 소스 앱입니다. 설치 방법과 주의점을 정리했습니다.",
    "twitterDescription": "Geti: 내 장비에서 비전 모델을 라벨링, 학습, 실행.",
    "audience": "이미지 인식 모델을 만드는 개발자와 엔지니어링 팀.",
    "readTime": "읽는 시간 5분",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Geti 리뷰",
    "targetKeywords": [
      "Geti 리뷰",
      "Intel Geti",
      "Geti 설치",
      "객체 검출 로컬 학습",
      "OpenVINO 학습",
      "로컬 컴퓨터 비전"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel XPU",
      "NVIDIA CUDA"
    ],
    "leadAnswerBlock": "**Geti는 이미지 모델의 라벨링, 학습, 실시간 추론을 하나의 로컬 앱에 담았습니다.** **Windows 앱이나 Linux Docker 컨테이너로 실행됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Geti는 클라우드 없이 비전 모델을 학습할 수 있나요",
        "answer": "개발사에 따르면 가능합니다. 학습과 추론이 내 Intel 또는 NVIDIA 장비나 CPU에서 실행됩니다.",
        "bullets": [
          "CPU, Intel, NVIDIA용 Windows 설치 파일.",
          "객체 검출, 분류, 인스턴스 분할.",
          "OpenVINO 형식으로 모델 내보내기.",
          "코드 작업용 Python 라이브러리 제공."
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
        "label": "Geti 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Geti란",
        "anchor": "what-is-geti"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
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
            "text": "Geti는 이미지에 라벨을 달고 모델을 학습해 영상 스트림에 적용하는 로컬 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "예시 사진을 보여주고 중요한 부분을 표시하면 그것을 찾는 모델이 만들어집니다."
          }
        ],
        "items": [
          "개발사: Intel. 학습 엔진은 getitune 라이브러리로 공개.",
          "시작: 개발사는 이미지 10~20장으로 시작할 수 있다고 합니다.",
          "사양: CPU 8스레드, RAM 16GB, 여유 디스크 40GB.",
          "가격: 무료. 소스 코드는 Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, 릴리스 목록, 설치 안내를 바탕으로 했습니다. 설치나 측정은 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Geti 설치 전 확인",
        "content": "**배포 전에 접근 통제와 라이선스를 확인하세요.**",
        "items": [
          "로그인 없음: [설치 안내](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)에 따르면 내장 인증이 없고 서버는 기본적으로 모든 네트워크 인터페이스에서 대기합니다. 방화벽이나 프록시로 제한하세요.",
          "라이선스: Windows 패키지는 Apache 2.0이 아닌 Intel Simplified Software License입니다.",
          "모델: Ultralytics YOLO 모델은 AGPL-3.0입니다.",
          "오프라인: 사전 학습 가중치는 자동으로 내려받으므로 폐쇄망에서는 직접 넣어야 합니다.",
          "compute capability 7.5 미만의 구형 NVIDIA 카드는 수동 패치가 필요합니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-geti",
        "title": "Geti란",
        "content": [
          "**Geti는 앱이고 getitune은 그 학습 엔진입니다.** 웹 화면은 코드가 필요 없고 라이브러리는 Python에서 같은 학습을 제공합니다.",
          "개발사는 Intel CPU, GPU, NPU에 맞춰 최적화하며 NVIDIA CUDA도 지원합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**장비에 맞는 버전을 고르세요.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "내용": "MSIX 설치 파일: CPU, Intel XPU, NVIDIA CUDA"
          },
          {
            "항목": "Linux / WSL2",
            "내용": "Docker 이미지 또는 설치 스크립트, Ubuntu 24 이상"
          },
          {
            "항목": "Python",
            "내용": "`uv pip install getitune`"
          },
          {
            "항목": "다운로드",
            "내용": "[설치 안내](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)"
          },
          {
            "항목": "웹사이트",
            "내용": "[docs.geti.intel.com](https://docs.geti.intel.com)"
          },
          {
            "항목": "소스 코드",
            "내용": "[open-edge-platform/geti](https://github.com/open-edge-platform/geti)"
          }
        ],
        "note": "Docker 웹 화면은 자체 서명 인증서로 `https://localhost:7860`에서 열립니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**다음 기능은 개발사 설명에 따른 것이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**스마트 라벨링:** Segment Anything 같은 모델이 박스와 다각형 작업을 돕습니다.",
          "**모델 목록:** RF-DETR, YOLOX, D-FINE, Mask R-CNN 등.",
          "**파이프라인:** USB·IP 카메라와 영상 파일을 입력하고 폴더, MQTT, webhook으로 출력.",
          "**데이터셋:** COCO, Pascal VOC, YOLO 형식 가져오기와 내보내기.",
          "**버전 관리:** 모델이 데이터셋 버전과 학습 설정에 연결됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**학습과 추론은 Geti를 실행하는 컴퓨터에서 이루어집니다.** 문서에 나오는 외부 전송은 주로 소프트웨어 패키지와 사전 학습 가중치 다운로드입니다.",
          "확인한 문서에는 사용 통계 전송에 관한 설명이 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Label Studio](/ko/power-local-llm/label-studio-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 Community 판, 유료 요금제",
            "주요 차이": "여러 데이터용 라벨링 플랫폼"
          },
          {
            "앱": "[X-AnyLabeling](/ko/power-local-llm/x-anylabeling-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료, GPL-3.0",
            "주요 차이": "AI 보조 데스크톱 라벨링 도구"
          },
          {
            "앱": "[Labelme](/ko/power-local-llm/labelme-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "GPL-3.0, 유료 앱 선택",
            "주요 차이": "간단한 이미지 라벨링 도구"
          }
        ],
        "note": "학습까지 한 도구에서 하려면 Geti가 맞습니다. 앱끼리 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Geti는 무료인가요",
            "a": "소스 코드는 Apache 2.0으로 무료이며 저장소에 유료 요금제는 없습니다."
          },
          {
            "q": "GPU가 필요한가요",
            "a": "아니요, CPU 버전이 있으며 큰 모델에는 GPU가 권장됩니다."
          },
          {
            "q": "앱이 다루는 작업은 무엇인가요",
            "a": "분류, 객체 검출, 인스턴스 분할입니다. 라이브러리는 더 많은 작업을 지원합니다."
          },
          {
            "q": "Geti는 챗봇이나 LLM 도구인가요",
            "a": "아닙니다. 이미지 인식 모델을 만드는 도구이며 언어 모델을 쓰지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Geti는 라벨링, 학습, 실행을 내 장비 한곳에서 하려는 팀에 맞습니다. 다른 사람이 접속하기 전에 인증 장치를 직접 추가하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/open-edge-platform/geti), 2027년 1월 2일 확인.",
          "[릴리스 페이지](https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0), 2027년 1월 2일 확인.",
          "[설치 안내](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md), 2027년 1월 2일 확인.",
          "[문서](https://docs.geti.intel.com), 2027년 1월 2일 확인.",
          "[라이선스](https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Label Studio 리뷰](/ko/power-local-llm/label-studio-review)",
          "[X-AnyLabeling 리뷰](/ko/power-local-llm/x-anylabeling-review)",
          "[Labelme 리뷰](/ko/power-local-llm/labelme-review)",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
