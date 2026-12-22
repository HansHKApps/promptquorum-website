// LocalSR Review: free open-source AI image and video upscaler that runs offline on your computer
// Slug: localsr-review
// Facts read 2026-12-22 from localsr.com (home, download, models, privacy, terms and licence, release notes, help, mobile page) and github.com/HerRei/local-upscale (README, LICENSE statement, GitHub API, releases v0.7.4-beta to v0.6.3-beta and mobile-v1.1.0, commits), App Store lookup (LocalSR: AI Image Upscaler). Not hands-on tested.
// Stale-project warning is OFF (desktop release v0.7.4-beta on 2026-12-11, newest commit on main 2026-12-13). HQ flag CH: the privacy page names "Hermes Reisner, Basel, Switzerland" as the responsible party. Star count not typed (tile only). Not an LLM chat app: image upscaling networks, so no platform roundup.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-en.webp",
    "title": "LocalSR Review: Free Open-Source AI Image and Video Upscaler That Runs Offline on Your Computer",
    "seoTitle": "LocalSR Review: Free Offline AI Image and Video Upscaler",
    "intro": "LocalSR is a free desktop app that enlarges photos and video 2x, 3x or 4x and cleans up noise, blur and compression damage with neural-network models that run on your own computer. According to its website it makes no uploads, needs no account and shows no ads; the desktop app is open source under AGPL-3.0 and is still labelled beta. There is also a small phone app for iPhone and Android. This review covers the licence, the models, the hardware, the network connections the maker documents and the limits.",
    "metaDescription": "LocalSR is a free AGPL-3.0 AI upscaler for photos and video on Mac, Windows and Linux, plus iPhone and Android apps. Models run offline; downloads, privacy and limits checked.",
    "twitterDescription": "LocalSR review: free open-source AI image and video upscaler for Mac, Windows and Linux that runs offline, with phone apps. Sources checked, not hands-on tested.",
    "audience": "Photographers and anyone with small or damaged photos and video who want AI upscaling on their own computer, and who need the licence, hardware, download and privacy facts first.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localsr review",
    "targetKeywords": [
      "localsr review",
      "localsr ai upscaler",
      "offline ai image upscaler open source",
      "local video upscaler mac windows linux",
      "free ai photo upscaler no upload"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalSR is a free, open-source (AGPL-3.0) desktop app for macOS, Linux and Windows that upscales and restores photos and video with AI models running on your own computer, plus a small phone app for iPhone and Android.** According to its website your photos and videos are never uploaded and no account is needed; the desktop app downloads a model only when you choose it, and after that works offline. It is labelled beta (v0.7.4-beta), is made by one person, Hermes Reisner, and some of its models carry their own licences. This review rests on the website, the repository and the release notes, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does LocalSR upload my photos?",
        "answer": "No, according to its privacy page: LocalSR never uploads your photos or videos, and the phone app makes no network requests. The desktop app makes the connections the page lists in a table, mainly an update check, an optional anonymous usage count, and downloads of the app, engines and models that you choose.",
        "bullets": [
          "Free and open source under AGPL-3.0 from version 0.7.0; versions up to 0.6.4 and the phone app are under MIT.",
          "Desktop: macOS 14+ on Apple silicon, Windows 10 or 11 and Linux on 64-bit Intel or AMD; phone: iPhone (iOS 27 or later) and Android 10 or later.",
          "Latest desktop release read: v0.7.4-beta, published on 11 December 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get LocalSR",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-localsr"
      },
      {
        "label": "Editions and AI",
        "anchor": "models-and-engines"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LocalSR is a free open-source desktop app that upscales and restores photos and video with AI models that run offline on your own computer."
          },
          {
            "type": "plain-terms",
            "text": "You pick a photo or video, choose Quick or Best, and LocalSR enlarges and cleans it with a neural-network model on your own processor or graphics card. The models are downloaded once, when you choose them, and are not chatbots."
          }
        ],
        "items": [
          "Free AGPL-3.0 desktop app for macOS, Windows and Linux, plus iPhone and Android apps; the desktop app is beta and made by one person.",
          "Upscales photos and video 2x, 3x or 4x, cleans noise, blur and JPEG artifacts, adds colour and restores old photos, using models that run on your own hardware.",
          "No account and no upload according to the maker; the desktop app has documented, switchable connections for updates, a daily anonymous count and model downloads.",
          "Upscaling reconstructs detail, so faces, text and fine patterns can look sharp and still differ from the real scene."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get LocalSR",
        "content": [
          "**Download one installer for your system and let LocalSR pick the engine for your graphics card after setup.** The download page offers a .dmg for Apple silicon Macs (macOS 14 or later, also through a Homebrew cask), an .exe for Windows 10 or 11 and an AppImage or .deb for 64-bit Linux; the maker says the Windows installers are not code-signed, so SmartScreen warns before the first start. On Windows and Linux the app starts on the processor and offers a faster NVIDIA, AMD or Intel engine as a second download."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[localsr.com](https://localsr.com)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://localsr.com/download/)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://localsr.com/terms/)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://localsr.com/guide/)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/HerRei/local-upscale)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/HerRei/local-upscale/releases)"
          }
        ],
        "note": "From version 0.7.0 the desktop app is licensed under the GNU Affero General Public License v3.0 with additional terms for GPU runtimes; versions up to 0.6.4, the phone app and the Photoshop and Lightroom plugins stay under MIT. Models are not part of LocalSR and keep their authors' licences."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "LocalSR"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "LocalSR": "v0.7.4-beta"
          },
          {
            "Attribute": "Released",
            "LocalSR": "11 December 2026"
          },
          {
            "Attribute": "Last updated",
            "LocalSR": "Latest desktop release 13 December 2026"
          },
          {
            "Attribute": "Licence",
            "LocalSR": "AGPL-3.0 (desktop, from 0.7.0)"
          },
          {
            "Attribute": "Platform",
            "LocalSR": "macOS, Windows, Linux, iPhone, Android"
          },
          {
            "Attribute": "Price",
            "LocalSR": "Free"
          },
          {
            "Attribute": "Maker",
            "LocalSR": "Hermes Reisner"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localsr",
        "title": "What LocalSR Does",
        "content": [
          "**LocalSR enlarges photos and artwork by 2x, 3x or 4x, or to an exact size, and cleans up damage first if you tick it.** According to the website and README it can remove noise, blur and JPEG artifacts, add colour to black-and-white photos and video, fill in dust, scratches or a painted-over object, compare the result with a slider, and enhance video frame by frame while keeping the source timing, rotation and audio.",
          "It also lists an Edit mode that changes a photo from a text prompt, a job queue, and a Lightroom Classic and Photoshop plugin. The phone apps upscale photos 4x on the phone itself with built-in models."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Models and Engines",
        "content": [
          "**LocalSR runs 41 specialised neural networks, none of them a chatbot; only Edit takes a prompt, according to the models page.** The desktop app bundles no model: each one downloads when you choose it, from the source the app names, is pinned by SHA-256 and then runs offline. On a Mac it uses the Neural Engine and the Apple GPU, and Windows and Linux add CPU, CUDA, DirectML or ROCm engines that the app offers after setup.",
          "PromptQuorum did not install LocalSR or run any model with it. It is not a language-model app: it is listed here as local AI software for images and video."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Desktop platforms",
            "What the project says": "macOS 14+ (Apple silicon), Windows 10 or 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Item": "Engines",
            "What the project says": "Mac: Neural Engine, MPS and CPU; Windows: CPU, DirectML, CUDA; Linux: CPU, CUDA, ROCm"
          },
          {
            "Item": "NVIDIA CUDA",
            "What the project says": "RTX 20 series or newer and driver 580 or newer"
          },
          {
            "Item": "Install size",
            "What the project says": "About 1.2 GB once installed on a Mac, according to the download page"
          },
          {
            "Item": "Phone apps",
            "What the project says": "iPhone (iOS 27 or later) and Android 10 or later, with built-in models"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Your photos and videos are not uploaded according to the maker, and the desktop app's own connections are listed in a table on its privacy page.** They are an update check at start-up (can be switched off), an anonymous daily count of app version, platform and release channel (can be switched off), downloads of updates, engines and models you choose, and crash reports that are only stored on your computer unless you open a GitHub issue yourself."
        ],
        "items": [
          "The privacy page says the phone app makes no network requests, and the maker says the Android app does not hold the internet permission; PromptQuorum did not check the apps or their traffic.",
          "Models and detectors download from the sources the app names: their authors, GitHub, Hugging Face, Amazon S3 or, for the face detector, Google; each of those servers records an ordinary download request.",
          "The maker's update feed is hosted on GitHub Pages, and the anonymous count goes to a Mac mini the maker runs; the page says it keeps only daily totals and no IP address or hash for the count.",
          "Windows installers are not code-signed, so Windows warns about an unknown publisher; the maker suggests comparing the checksum before the first start.",
          "The responsible party named on the privacy page is Hermes Reisner in Basel, Switzerland; LocalSR is described as a free, non-commercial project made by one person.",
          "Edit mode can change pictures of real people; the terms ask users not to deceive people with edited pictures of real people, and one edit model, FLUX.3 Image Klein, has a licence that allows commercial use of its results only below a revenue threshold."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalSR vs. Alternatives",
        "content": [
          "These image upscalers are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "LocalSR",
            "Pick it when": "You want a free app that picks an AI upscaling model for you, with phone apps too",
            "Price": "Free; AGPL-3.0 (desktop)"
          },
          {
            "Tool": "[chaiNNer](/power-local-llm/chainner-review)",
            "Pick it when": "You want a node-based editor that chains upscaling and other steps into pipelines",
            "Price": "Free; GPL-3.0"
          },
          {
            "Tool": "[Real-ESRGAN](/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Pick it when": "You want an open-source upscaling model you run yourself",
            "Price": "Free; BSD-3-Clause"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is LocalSR free?",
            "a": "Yes, according to the website: there is no account and nothing to pay, and the phone apps have no in-app purchases. The desktop app is open source under AGPL-3.0, and the maker calls it a free, non-commercial project."
          },
          {
            "q": "Does LocalSR need a graphics card?",
            "a": "No, according to the documentation: the standard download starts on the processor, and a Mac uses its Neural Engine and Apple GPU. A supported graphics card is used once the matching engine is installed, which is faster; large images and long videos can still take hours."
          },
          {
            "q": "Can I use LocalSR results commercially?",
            "a": "The terms say the licences of the models LocalSR downloads allow commercial use of your processed photos and videos, with attribution for some models and a revenue limit for one edit model, and that you still need the right to use the images you open. Check each model's licence in the app; this is not legal advice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LocalSR suits people with small, noisy or old photos and video who want AI upscaling on their own computer instead of a cloud service, and who accept a beta app made by one person.",
          "The reservations: the desktop app is labelled beta, the Windows installers are not code-signed, upscaling can invent detail in faces, text and fine patterns, video can flicker, large jobs can take hours, some models carry their own licences, and it was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LocalSR website](https://localsr.com/) — product overview, models and mobile app.",
          "[Download and system requirements](https://localsr.com/download/) — installers, platforms and graphics engines.",
          "[Terms and licence](https://localsr.com/terms/) — AGPL-3.0 licence, model licences and terms of use.",
          "[Privacy page](https://localsr.com/privacy/) — documented network connections and responsible party.",
          "[GitHub repository and README](https://github.com/HerRei/local-upscale) — source, licence statement and limits.",
          "[GitHub releases](https://github.com/HerRei/local-upscale/releases) — version v0.7.4-beta and its release date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[chaiNNer review](/power-local-llm/chainner-review) — a node-based image tool with AI upscaling.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-de.webp",
    "title": "LocalSR im Test: Kostenloser Open-Source-KI-Upscaler für Bilder und Videos, der offline auf Ihrem Computer läuft",
    "seoTitle": "LocalSR im Test: Kostenloser Offline-KI-Upscaler für Bild und Video",
    "intro": "LocalSR ist eine kostenlose Desktop-App, die Fotos und Videos um das Zwei-, Drei- oder Vierfache vergrößert und Rauschen, Unschärfe und Kompressionsschäden mit neuronalen Modellen bereinigt, die auf Ihrem eigenen Computer laufen. Laut Website lädt sie nichts hoch, braucht kein Konto und zeigt keine Werbung; die Desktop-App ist Open Source unter AGPL-3.0 und noch als Beta gekennzeichnet. Dazu gibt es eine kleine Handy-App für iPhone und Android. Der Test behandelt Lizenz, Modelle, Hardware, die vom Entwickler dokumentierten Netzwerkverbindungen und die Grenzen.",
    "metaDescription": "LocalSR ist ein kostenloser AGPL-3.0-KI-Upscaler für Fotos und Videos unter Mac, Windows und Linux, dazu Apps für iPhone und Android. Modelle laufen offline; Downloads, Datenschutz und Grenzen geprüft.",
    "twitterDescription": "LocalSR im Test: kostenloser Open-Source-KI-Upscaler für Bild und Video unter Mac, Windows und Linux, läuft offline, mit Handy-Apps. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Fotografen und alle mit kleinen oder beschädigten Fotos und Videos, die KI-Hochskalierung auf dem eigenen Computer wollen und zuerst Lizenz, Hardware, Downloads und Datenschutz kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localsr review",
    "targetKeywords": [
      "localsr test",
      "localsr ki upscaler",
      "offline ki bild upscaler open source",
      "lokaler video upscaler mac windows linux",
      "kostenloser ki foto upscaler ohne upload"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalSR ist eine kostenlose Open-Source-Desktop-App (AGPL-3.0) für macOS, Linux und Windows, die Fotos und Videos mit KI-Modellen auf Ihrem eigenen Computer hochskaliert und restauriert, dazu eine kleine Handy-App für iPhone und Android.** Laut Website werden Ihre Fotos und Videos nie hochgeladen, und ein Konto ist nicht nötig; die Desktop-App lädt ein Modell erst, wenn Sie es auswählen, und arbeitet danach offline. Sie ist als Beta gekennzeichnet (v0.7.4-beta), stammt von einer Person, Hermes Reisner, und einige Modelle haben eigene Lizenzen. Der Test beruht auf Website, Repository und Versionshinweisen, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Lädt LocalSR meine Fotos hoch?",
        "answer": "Nein, laut Datenschutzseite: LocalSR lädt Ihre Fotos und Videos nie hoch, und die Handy-App stellt keine Netzwerkanfragen. Die Desktop-App baut die Verbindungen auf, die die Seite in einer Tabelle auflistet, vor allem eine Update-Prüfung, eine optionale anonyme Nutzungszählung und Downloads von App, Engines und Modellen, die Sie auswählen.",
        "bullets": [
          "Kostenlos und Open Source unter AGPL-3.0 ab Version 0.7.0; Versionen bis 0.6.4 und die Handy-App stehen unter MIT.",
          "Desktop: macOS 14+ auf Apple Silicon, Windows 10 oder 11 und Linux auf 64-Bit-Intel oder -AMD; Handy: iPhone (iOS 27 oder neuer) und Android 10 oder neuer.",
          "Zuletzt gelesene Desktop-Version: v0.7.4-beta vom 11. Dezember 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "LocalSR holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-localsr"
      },
      {
        "label": "Editionen und KI",
        "anchor": "models-and-engines"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LocalSR ist eine kostenlose Open-Source-Desktop-App, die Fotos und Videos mit KI-Modellen hochskaliert und restauriert, die offline auf Ihrem eigenen Computer laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen ein Foto oder Video, entscheiden sich für Schnell oder Beste Qualität, und LocalSR vergrößert und bereinigt es mit einem neuronalen Modell auf Ihrem Prozessor oder Ihrer Grafikkarte. Die Modelle werden einmal geladen, wenn Sie sie auswählen, und sind keine Chatbots."
          }
        ],
        "items": [
          "Kostenlose AGPL-3.0-Desktop-App für macOS, Windows und Linux, dazu Apps für iPhone und Android; die Desktop-App ist Beta und stammt von einer Person.",
          "Skaliert Fotos und Videos um das Zwei-, Drei- oder Vierfache hoch, bereinigt Rauschen, Unschärfe und JPEG-Artefakte, ergänzt Farbe und restauriert alte Fotos, mit Modellen auf Ihrer eigenen Hardware.",
          "Laut Entwickler kein Konto und kein Upload; die Desktop-App hat dokumentierte, abschaltbare Verbindungen für Updates, eine anonyme Tageszählung und Modell-Downloads.",
          "Hochskalierung rekonstruiert Details, sodass Gesichter, Text und feine Muster scharf wirken und doch von der echten Szene abweichen können."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LocalSR bekommen",
        "content": [
          "**Laden Sie einen Installer für Ihr System und lassen Sie LocalSR nach der Einrichtung die Engine für Ihre Grafikkarte wählen.** Die Download-Seite bietet eine .dmg für Macs mit Apple Silicon (macOS 14 oder neuer, auch per Homebrew Cask), eine .exe für Windows 10 oder 11 und ein AppImage oder .deb für 64-Bit-Linux; laut Entwickler sind die Windows-Installer nicht code-signiert, sodass SmartScreen vor dem ersten Start warnt. Unter Windows und Linux startet die App auf dem Prozessor und bietet eine schnellere NVIDIA-, AMD- oder Intel-Engine als zweiten Download an."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[localsr.com](https://localsr.com)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download](https://localsr.com/download/)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://localsr.com/terms/)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://localsr.com/guide/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/HerRei/local-upscale)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/HerRei/local-upscale/releases)"
          }
        ],
        "note": "Ab Version 0.7.0 steht die Desktop-App unter der GNU Affero General Public License v3.0 mit Zusatzbedingungen für GPU-Laufzeiten; Versionen bis 0.6.4, die Handy-App und die Photoshop- und Lightroom-Plugins bleiben unter MIT. Modelle gehören nicht zu LocalSR und behalten die Lizenzen ihrer Autoren."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "LocalSR"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "LocalSR": "v0.7.4-beta"
          },
          {
            "Merkmal": "Veröffentlicht",
            "LocalSR": "11. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "LocalSR": "Letzte Desktop-Version 13. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "LocalSR": "AGPL-3.0 (Desktop, ab 0.7.0)"
          },
          {
            "Merkmal": "Plattform",
            "LocalSR": "macOS, Windows, Linux, iPhone, Android"
          },
          {
            "Merkmal": "Preis",
            "LocalSR": "Kostenlos"
          },
          {
            "Merkmal": "Entwickler",
            "LocalSR": "Hermes Reisner"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localsr",
        "title": "Was LocalSR macht",
        "content": [
          "**LocalSR vergrößert Fotos und Grafiken um das Zwei-, Drei- oder Vierfache oder auf eine genaue Größe und bereinigt vorher Schäden, wenn Sie das ankreuzen.** Laut Website und README kann es Rauschen, Unschärfe und JPEG-Artefakte entfernen, Schwarzweißfotos und Videos einfärben, Staub, Kratzer oder ein übermaltes Objekt auffüllen, das Ergebnis per Schieberegler mit dem Original vergleichen und Videos Bild für Bild verbessern, wobei Zeitablauf, Drehung und Ton der Quelle erhalten bleiben.",
          "Außerdem nennt es einen Edit-Modus, der ein Foto per Textanweisung verändert, eine Warteschlange für Aufträge sowie ein Lightroom-Classic- und Photoshop-Plugin. Die Handy-Apps skalieren Fotos mit eingebauten Modellen um das Vierfache auf dem Handy selbst."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Modelle und Engines",
        "content": [
          "**LocalSR führt 41 spezialisierte neuronale Netze aus, keines davon ein Chatbot; laut Modellseite nimmt nur Edit eine Eingabeaufforderung an.** Die Desktop-App bringt kein Modell mit: Jedes wird geladen, wenn Sie es auswählen, aus der Quelle, die die App nennt, ist per SHA-256 festgelegt und läuft danach offline. Auf einem Mac nutzt sie die Neural Engine und die Apple-GPU, unter Windows und Linux kommen CPU-, CUDA-, DirectML- oder ROCm-Engines hinzu, die die App nach der Einrichtung anbietet.",
          "PromptQuorum hat LocalSR nicht installiert und kein Modell damit ausgeführt. Es ist keine Sprachmodell-App: Es ist hier als lokale KI-Software für Bilder und Videos aufgeführt."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "Desktop-Plattformen",
            "Laut Projekt": "macOS 14+ (Apple Silicon), Windows 10 oder 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Punkt": "Engines",
            "Laut Projekt": "Mac: Neural Engine, MPS und CPU; Windows: CPU, DirectML, CUDA; Linux: CPU, CUDA, ROCm"
          },
          {
            "Punkt": "NVIDIA CUDA",
            "Laut Projekt": "RTX 20 oder neuer und Treiber 580 oder neuer"
          },
          {
            "Punkt": "Installationsgröße",
            "Laut Projekt": "Laut Download-Seite etwa 1,2 GB nach der Installation auf einem Mac"
          },
          {
            "Punkt": "Handy-Apps",
            "Laut Projekt": "iPhone (iOS 27 oder neuer) und Android 10 oder neuer, mit eingebauten Modellen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Ihre Fotos und Videos werden laut Entwickler nicht hochgeladen, und die eigenen Verbindungen der Desktop-App stehen in einer Tabelle auf der Datenschutzseite.** Es sind eine Update-Prüfung beim Start (abschaltbar), eine anonyme Tageszählung von App-Version, Plattform und Release-Kanal (abschaltbar), Downloads von Updates, Engines und Modellen, die Sie auswählen, und Absturzberichte, die nur auf Ihrem Computer gespeichert werden, sofern Sie nicht selbst ein GitHub-Issue öffnen."
        ],
        "items": [
          "Die Datenschutzseite sagt, die Handy-App stelle keine Netzwerkanfragen, und laut Entwickler besitzt die Android-App keine Internetberechtigung; PromptQuorum hat die Apps und ihren Datenverkehr nicht geprüft.",
          "Modelle und Detektoren werden von den Quellen geladen, die die App nennt: ihre Autoren, GitHub, Hugging Face, Amazon S3 oder, beim Gesichtsdetektor, Google; jeder dieser Server protokolliert eine gewöhnliche Download-Anfrage.",
          "Der Update-Feed des Entwicklers liegt auf GitHub Pages, und die anonyme Zählung geht an einen Mac mini, den der Entwickler betreibt; laut Seite werden nur Tagessummen und weder IP-Adresse noch Hash der Zählung gespeichert.",
          "Die Windows-Installer sind nicht code-signiert, daher warnt Windows vor einem unbekannten Herausgeber; der Entwickler empfiehlt, vor dem ersten Start die Prüfsumme zu vergleichen.",
          "Als Verantwortlicher nennt die Datenschutzseite Hermes Reisner in Basel, Schweiz; LocalSR wird als kostenloses, nicht kommerzielles Projekt einer einzelnen Person beschrieben.",
          "Der Edit-Modus kann Bilder realer Personen verändern; die Bedingungen bitten, niemanden mit bearbeiteten Bildern realer Personen zu täuschen, und ein Edit-Modell, FLUX.3 Image Klein, hat eine Lizenz, die die kommerzielle Nutzung seiner Ergebnisse nur unterhalb einer Umsatzgrenze erlaubt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalSR im Vergleich",
        "content": [
          "Diese Bild-Upscaler stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "LocalSR",
            "Wählen, wenn": "Sie wollen eine kostenlose App, die ein KI-Upscaling-Modell für Sie auswählt, auch mit Handy-Apps",
            "Preis": "Kostenlos; AGPL-3.0 (Desktop)"
          },
          {
            "Tool": "[chaiNNer](/de/power-local-llm/chainner-review)",
            "Wählen, wenn": "Sie wollen einen knotenbasierten Editor, der Hochskalierung und andere Schritte zu Pipelines verkettet",
            "Preis": "Kostenlos; GPL-3.0"
          },
          {
            "Tool": "[Real-ESRGAN](/de/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Wählen, wenn": "Sie wollen ein Open-Source-Hochskalierungsmodell, das Sie selbst ausführen",
            "Preis": "Kostenlos; BSD-3-Clause"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist LocalSR kostenlos?",
            "a": "Ja, laut Website: Es gibt kein Konto und nichts zu bezahlen, und die Handy-Apps haben keine In-App-Käufe. Die Desktop-App ist Open Source unter AGPL-3.0, und der Entwickler nennt sie ein kostenloses, nicht kommerzielles Projekt."
          },
          {
            "q": "Braucht LocalSR eine Grafikkarte?",
            "a": "Nein, laut Dokumentation: Der Standard-Download startet auf dem Prozessor, und ein Mac nutzt seine Neural Engine und Apple-GPU. Eine unterstützte Grafikkarte wird genutzt, sobald die passende Engine installiert ist, was schneller ist; große Bilder und lange Videos können trotzdem Stunden dauern."
          },
          {
            "q": "Darf ich LocalSR-Ergebnisse kommerziell nutzen?",
            "a": "Die Bedingungen sagen, die Lizenzen der von LocalSR geladenen Modelle erlauben die kommerzielle Nutzung Ihrer bearbeiteten Fotos und Videos, bei einigen Modellen mit Namensnennung und bei einem Edit-Modell mit Umsatzgrenze, und dass Sie weiterhin das Recht an den geöffneten Bildern brauchen. Prüfen Sie die Lizenz jedes Modells in der App; dies ist keine Rechtsberatung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "LocalSR eignet sich für Menschen mit kleinen, verrauschten oder alten Fotos und Videos, die KI-Hochskalierung auf dem eigenen Computer statt in einem Cloud-Dienst wollen und eine Beta-App einer einzelnen Person akzeptieren.",
          "Die Vorbehalte: Die Desktop-App ist als Beta gekennzeichnet, die Windows-Installer sind nicht code-signiert, Hochskalierung kann bei Gesichtern, Text und feinen Mustern Details erfinden, Videos können flackern, große Aufträge können Stunden dauern, einige Modelle haben eigene Lizenzen, und es wurde nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[LocalSR-Website](https://localsr.com/) — Produktüberblick, Modelle und Handy-App.",
          "[Download und Systemanforderungen](https://localsr.com/download/) — Installer, Plattformen und Grafik-Engines.",
          "[Bedingungen und Lizenz](https://localsr.com/terms/) — AGPL-3.0-Lizenz, Modelllizenzen und Nutzungsbedingungen.",
          "[Datenschutzseite](https://localsr.com/privacy/) — dokumentierte Netzwerkverbindungen und Verantwortlicher.",
          "[GitHub-Repository und README](https://github.com/HerRei/local-upscale) — Quellcode, Lizenzangabe und Grenzen.",
          "[GitHub-Releases](https://github.com/HerRei/local-upscale/releases) — Version v0.7.4-beta und ihr Veröffentlichungsdatum."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[chaiNNer-Test](/de/power-local-llm/chainner-review) — ein knotenbasiertes Bildwerkzeug mit KI-Hochskalierung.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-es.webp",
    "title": "Reseña de LocalSR: escalador de imágenes y vídeo con IA gratuito y de código abierto que funciona sin conexión en tu ordenador",
    "seoTitle": "Reseña de LocalSR: escalador de imagen y vídeo con IA sin conexión",
    "intro": "LocalSR es una app de escritorio gratuita que amplía fotos y vídeo 2x, 3x o 4x y limpia ruido, desenfoque y daños de compresión con modelos de redes neuronales que se ejecutan en tu propio ordenador. Según su web no sube nada, no necesita cuenta y no muestra anuncios; la app de escritorio es de código abierto bajo AGPL-3.0 y sigue marcada como beta. También hay una pequeña app para iPhone y Android. Esta reseña cubre la licencia, los modelos, el hardware, las conexiones de red que documenta el autor y los límites.",
    "metaDescription": "LocalSR es un escalador con IA gratuito AGPL-3.0 para fotos y vídeo en Mac, Windows y Linux, y apps para iPhone y Android. Los modelos funcionan sin conexión; descargas, privacidad y límites revisados.",
    "twitterDescription": "Reseña de LocalSR: escalador de imagen y vídeo con IA gratuito y de código abierto para Mac, Windows y Linux, sin conexión, con apps móviles. Fuentes revisadas, sin prueba práctica.",
    "audience": "Fotógrafos y cualquiera con fotos y vídeo pequeños o dañados que quiera escalado con IA en su propio ordenador y necesite primero los datos de licencia, hardware, descargas y privacidad.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localsr review",
    "targetKeywords": [
      "reseña localsr",
      "localsr escalador ia",
      "escalador de imágenes ia sin conexión código abierto",
      "escalador de vídeo local mac windows linux",
      "escalador de fotos ia gratis sin subir"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalSR es una app de escritorio gratuita y de código abierto (AGPL-3.0) para macOS, Linux y Windows que escala y restaura fotos y vídeo con modelos de IA que se ejecutan en tu propio ordenador, además de una pequeña app para iPhone y Android.** Según su web tus fotos y vídeos nunca se suben y no hace falta cuenta; la app de escritorio descarga un modelo solo cuando lo eliges y después funciona sin conexión. Está marcada como beta (v0.7.4-beta), la hace una sola persona, Hermes Reisner, y algunos modelos tienen sus propias licencias. Esta reseña se basa en la web, el repositorio y las notas de versión, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿LocalSR sube mis fotos?",
        "answer": "No, según su página de privacidad: LocalSR nunca sube tus fotos ni vídeos, y la app móvil no hace solicitudes de red. La app de escritorio hace las conexiones que la página enumera en una tabla, sobre todo una comprobación de actualizaciones, un recuento anónimo de uso opcional y descargas de la app, de motores y de modelos que eliges.",
        "bullets": [
          "Gratis y de código abierto bajo AGPL-3.0 desde la versión 0.7.0; las versiones hasta la 0.6.4 y la app móvil están bajo MIT.",
          "Escritorio: macOS 14+ en Apple silicon, Windows 10 u 11 y Linux en Intel o AMD de 64 bits; móvil: iPhone (iOS 27 o posterior) y Android 10 o posterior.",
          "Última versión de escritorio leída: v0.7.4-beta, publicada el 11 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener LocalSR",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-localsr"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "models-and-engines"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LocalSR es una app de escritorio gratuita y de código abierto que escala y restaura fotos y vídeo con modelos de IA que funcionan sin conexión en tu propio ordenador."
          },
          {
            "type": "plain-terms",
            "text": "Eliges una foto o un vídeo, escoges Rápido o Mejor, y LocalSR lo amplía y limpia con un modelo de red neuronal en tu procesador o tarjeta gráfica. Los modelos se descargan una vez, cuando los eliges, y no son chatbots."
          }
        ],
        "items": [
          "App de escritorio gratuita AGPL-3.0 para macOS, Windows y Linux, y apps para iPhone y Android; la de escritorio es beta y la hace una sola persona.",
          "Escala fotos y vídeo 2x, 3x o 4x, limpia ruido, desenfoque y artefactos JPEG, añade color y restaura fotos antiguas, con modelos que funcionan en tu propio hardware.",
          "Sin cuenta ni subida según el autor; la app de escritorio tiene conexiones documentadas y desactivables para actualizaciones, un recuento anónimo diario y descargas de modelos.",
          "El escalado reconstruye detalle, así que rostros, texto y patrones finos pueden verse nítidos y aun así diferir de la escena real."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir LocalSR",
        "content": [
          "**Descarga un instalador para tu sistema y deja que LocalSR elija el motor para tu tarjeta gráfica tras la configuración.** La página de descarga ofrece un .dmg para Mac con Apple silicon (macOS 14 o posterior, también con un cask de Homebrew), un .exe para Windows 10 u 11 y un AppImage o .deb para Linux de 64 bits; el autor dice que los instaladores de Windows no están firmados, por lo que SmartScreen avisa antes del primer inicio. En Windows y Linux la app arranca en el procesador y ofrece un motor NVIDIA, AMD o Intel más rápido como segunda descarga."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[localsr.com](https://localsr.com)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga](https://localsr.com/download/)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://localsr.com/terms/)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://localsr.com/guide/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/HerRei/local-upscale)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/HerRei/local-upscale/releases)"
          }
        ],
        "note": "Desde la versión 0.7.0 la app de escritorio tiene licencia GNU Affero General Public License v3.0 con términos adicionales para los entornos de ejecución de GPU; las versiones hasta la 0.6.4, la app móvil y los complementos de Photoshop y Lightroom siguen bajo MIT. Los modelos no forman parte de LocalSR y conservan las licencias de sus autores."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "LocalSR"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "LocalSR": "v0.7.4-beta"
          },
          {
            "Atributo": "Publicada",
            "LocalSR": "11 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "LocalSR": "Última versión de escritorio 13 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "LocalSR": "AGPL-3.0 (escritorio, desde 0.7.0)"
          },
          {
            "Atributo": "Plataforma",
            "LocalSR": "macOS, Windows, Linux, iPhone, Android"
          },
          {
            "Atributo": "Precio",
            "LocalSR": "Gratis"
          },
          {
            "Atributo": "Autor",
            "LocalSR": "Hermes Reisner"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localsr",
        "title": "Qué hace LocalSR",
        "content": [
          "**LocalSR amplía fotos e ilustraciones 2x, 3x o 4x, o a un tamaño exacto, y limpia antes los daños si lo marcas.** Según la web y el README puede quitar ruido, desenfoque y artefactos JPEG, colorear fotos y vídeo en blanco y negro, rellenar polvo, arañazos o un objeto pintado encima, comparar el resultado con un deslizador y mejorar vídeo fotograma a fotograma conservando el tiempo, la rotación y el audio de origen.",
          "También lista un modo Edit que cambia una foto a partir de una instrucción de texto, una cola de trabajos y un complemento para Lightroom Classic y Photoshop. Las apps móviles escalan fotos 4x en el propio teléfono con modelos integrados."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Modelos y motores",
        "content": [
          "**LocalSR ejecuta 41 redes neuronales especializadas, ninguna un chatbot; según la página de modelos, solo Edit admite una instrucción.** La app de escritorio no incluye ningún modelo: cada uno se descarga cuando lo eliges, desde la fuente que indica la app, queda fijado con SHA-256 y luego funciona sin conexión. En un Mac usa el Neural Engine y la GPU de Apple, y en Windows y Linux se añaden motores CPU, CUDA, DirectML o ROCm que la app ofrece tras la configuración.",
          "PromptQuorum no instaló LocalSR ni ejecutó ningún modelo con él. No es una app de modelos de lenguaje: figura aquí como software de IA local para imágenes y vídeo."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Plataformas de escritorio",
            "Qué dice el proyecto": "macOS 14+ (Apple silicon), Windows 10 u 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Elemento": "Motores",
            "Qué dice el proyecto": "Mac: Neural Engine, MPS y CPU; Windows: CPU, DirectML, CUDA; Linux: CPU, CUDA, ROCm"
          },
          {
            "Elemento": "NVIDIA CUDA",
            "Qué dice el proyecto": "RTX serie 20 o posterior y controlador 580 o posterior"
          },
          {
            "Elemento": "Tamaño instalado",
            "Qué dice el proyecto": "Unos 1,2 GB una vez instalada en un Mac, según la página de descarga"
          },
          {
            "Elemento": "Apps móviles",
            "Qué dice el proyecto": "iPhone (iOS 27 o posterior) y Android 10 o posterior, con modelos integrados"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Tus fotos y vídeos no se suben según el autor, y las conexiones propias de la app de escritorio figuran en una tabla de su página de privacidad.** Son una comprobación de actualizaciones al arrancar (se puede desactivar), un recuento diario anónimo de versión de la app, plataforma y canal de versión (se puede desactivar), descargas de actualizaciones, motores y modelos que eliges, e informes de fallos que solo se guardan en tu ordenador salvo que abras tú mismo una incidencia en GitHub."
        ],
        "items": [
          "La página de privacidad dice que la app móvil no hace solicitudes de red, y el autor dice que la app de Android no tiene el permiso de internet; PromptQuorum no comprobó las apps ni su tráfico.",
          "Los modelos y detectores se descargan de las fuentes que indica la app: sus autores, GitHub, Hugging Face, Amazon S3 o, para el detector de rostros, Google; cada uno de esos servidores registra una solicitud de descarga normal.",
          "El canal de actualizaciones del autor está en GitHub Pages, y el recuento anónimo va a un Mac mini que gestiona el autor; la página dice que solo guarda totales diarios y ni la dirección IP ni un hash del recuento.",
          "Los instaladores de Windows no están firmados, así que Windows avisa de un editor desconocido; el autor sugiere comparar la suma de comprobación antes del primer inicio.",
          "La página de privacidad nombra como responsable a Hermes Reisner, en Basilea, Suiza; LocalSR se describe como un proyecto gratuito y no comercial de una sola persona.",
          "El modo Edit puede cambiar imágenes de personas reales; los términos piden no engañar a nadie con imágenes editadas de personas reales, y un modelo de edición, FLUX.3 Image Klein, tiene una licencia que permite el uso comercial de sus resultados solo por debajo de un umbral de ingresos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalSR frente a las alternativas",
        "content": [
          "Estos escaladores de imagen también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "LocalSR",
            "Elígela cuando": "Quieres una app gratuita que elija por ti un modelo de escalado con IA, con apps móviles",
            "Precio": "Gratis; AGPL-3.0 (escritorio)"
          },
          {
            "Herramienta": "[chaiNNer](/es/power-local-llm/chainner-review)",
            "Elígela cuando": "Quieres un editor por nodos que encadene el escalado y otros pasos en flujos",
            "Precio": "Gratis; GPL-3.0"
          },
          {
            "Herramienta": "[Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Elígela cuando": "Quieres un modelo de escalado de código abierto que ejecutes tú mismo",
            "Precio": "Gratis; BSD-3-Clause"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿LocalSR es gratis?",
            "a": "Sí, según la web: no hay cuenta ni nada que pagar, y las apps móviles no tienen compras integradas. La app de escritorio es de código abierto bajo AGPL-3.0, y el autor la llama un proyecto gratuito y no comercial."
          },
          {
            "q": "¿LocalSR necesita tarjeta gráfica?",
            "a": "No, según la documentación: la descarga estándar arranca en el procesador, y un Mac usa su Neural Engine y su GPU de Apple. Una tarjeta gráfica compatible se usa una vez instalado el motor correspondiente, lo que es más rápido; las imágenes grandes y los vídeos largos aún pueden tardar horas."
          },
          {
            "q": "¿Puedo usar comercialmente los resultados de LocalSR?",
            "a": "Los términos dicen que las licencias de los modelos que LocalSR descarga permiten el uso comercial de tus fotos y vídeos procesados, con atribución en algunos modelos y un límite de ingresos en un modelo de edición, y que sigues necesitando el derecho a usar las imágenes que abres. Revisa la licencia de cada modelo en la app; esto no es asesoramiento legal."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "LocalSR encaja con quienes tienen fotos y vídeo pequeños, ruidosos o antiguos, quieren escalado con IA en su propio ordenador en lugar de un servicio en la nube y aceptan una app beta de una sola persona.",
          "Las reservas: la app de escritorio está marcada como beta, los instaladores de Windows no están firmados, el escalado puede inventar detalle en rostros, texto y patrones finos, el vídeo puede parpadear, los trabajos grandes pueden tardar horas, algunos modelos tienen sus propias licencias y no se probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de LocalSR](https://localsr.com/) — resumen del producto, modelos y app móvil.",
          "[Descarga y requisitos del sistema](https://localsr.com/download/) — instaladores, plataformas y motores gráficos.",
          "[Términos y licencia](https://localsr.com/terms/) — licencia AGPL-3.0, licencias de modelos y términos de uso.",
          "[Página de privacidad](https://localsr.com/privacy/) — conexiones de red documentadas y responsable.",
          "[Repositorio de GitHub y README](https://github.com/HerRei/local-upscale) — código fuente, declaración de licencia y límites.",
          "[Versiones de GitHub](https://github.com/HerRei/local-upscale/releases) — versión v0.7.4-beta y su fecha de publicación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de chaiNNer](/es/power-local-llm/chainner-review) — una herramienta de imagen por nodos con escalado con IA.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-fr.webp",
    "title": "Test de LocalSR : upscaler d’images et de vidéos par IA gratuit et open source qui fonctionne hors ligne sur votre ordinateur",
    "seoTitle": "Test de LocalSR : upscaler IA d’images et vidéos hors ligne",
    "intro": "LocalSR est une appli de bureau gratuite qui agrandit photos et vidéos de 2x, 3x ou 4x et nettoie bruit, flou et dégâts de compression avec des modèles de réseaux de neurones exécutés sur votre propre ordinateur. Selon son site, elle n’envoie rien, n’exige aucun compte et n’affiche aucune publicité ; l’appli de bureau est open source sous AGPL-3.0 et reste signalée comme bêta. Il existe aussi une petite appli pour iPhone et Android. Ce test couvre la licence, les modèles, le matériel, les connexions réseau documentées par l’auteur et les limites.",
    "metaDescription": "LocalSR est un upscaler IA gratuit AGPL-3.0 pour photos et vidéos sur Mac, Windows et Linux, avec des applis iPhone et Android. Modèles hors ligne ; téléchargements, confidentialité et limites vérifiés.",
    "twitterDescription": "Test de LocalSR : upscaler IA d’images et vidéos gratuit et open source pour Mac, Windows et Linux, hors ligne, avec applis mobiles. Sources vérifiées, non testé en pratique.",
    "audience": "Photographes et toute personne ayant de petites photos ou vidéos abîmées qui veut un upscaling par IA sur son propre ordinateur et a d’abord besoin des faits sur la licence, le matériel, les téléchargements et la confidentialité.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localsr review",
    "targetKeywords": [
      "test localsr",
      "localsr upscaler ia",
      "upscaler d’images ia hors ligne open source",
      "upscaler vidéo local mac windows linux",
      "upscaler photo ia gratuit sans envoi"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalSR est une appli de bureau gratuite et open source (AGPL-3.0) pour macOS, Linux et Windows qui agrandit et restaure photos et vidéos avec des modèles d’IA exécutés sur votre propre ordinateur, plus une petite appli pour iPhone et Android.** Selon son site, vos photos et vidéos ne sont jamais envoyées et aucun compte n’est nécessaire ; l’appli de bureau ne télécharge un modèle que lorsque vous le choisissez, puis fonctionne hors ligne. Elle est signalée comme bêta (v0.7.4-beta), est réalisée par une seule personne, Hermes Reisner, et certains modèles ont leurs propres licences. Ce test repose sur le site, le dépôt et les notes de version, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "LocalSR envoie-t-il mes photos ?",
        "answer": "Non, selon sa page de confidentialité : LocalSR n’envoie jamais vos photos ni vos vidéos, et l’appli mobile ne fait aucune requête réseau. L’appli de bureau établit les connexions que la page liste dans un tableau, surtout une vérification des mises à jour, un comptage anonyme d’usage facultatif et des téléchargements de l’appli, de moteurs et de modèles que vous choisissez.",
        "bullets": [
          "Gratuit et open source sous AGPL-3.0 depuis la version 0.7.0 ; les versions jusqu’à 0.6.4 et l’appli mobile sont sous MIT.",
          "Bureau : macOS 14+ sur Apple silicon, Windows 10 ou 11 et Linux sur Intel ou AMD 64 bits ; mobile : iPhone (iOS 27 ou plus) et Android 10 ou plus.",
          "Dernière version de bureau lue : v0.7.4-beta, publiée le 11 décembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir LocalSR",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-localsr"
      },
      {
        "label": "Éditions et IA",
        "anchor": "models-and-engines"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LocalSR est une appli de bureau gratuite et open source qui agrandit et restaure photos et vidéos avec des modèles d’IA qui fonctionnent hors ligne sur votre propre ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez une photo ou une vidéo, puis Rapide ou Meilleur, et LocalSR l’agrandit et la nettoie avec un modèle de réseau de neurones sur votre processeur ou votre carte graphique. Les modèles se téléchargent une fois, quand vous les choisissez, et ne sont pas des chatbots."
          }
        ],
        "items": [
          "Appli de bureau gratuite AGPL-3.0 pour macOS, Windows et Linux, plus applis iPhone et Android ; celle de bureau est en bêta et réalisée par une seule personne.",
          "Agrandit photos et vidéos de 2x, 3x ou 4x, nettoie bruit, flou et artefacts JPEG, ajoute de la couleur et restaure de vieilles photos, avec des modèles qui tournent sur votre propre matériel.",
          "Ni compte ni envoi selon l’auteur ; l’appli de bureau a des connexions documentées et désactivables pour les mises à jour, un comptage anonyme quotidien et les téléchargements de modèles.",
          "L’upscaling reconstruit du détail : visages, texte et motifs fins peuvent paraître nets et pourtant différer de la scène réelle."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir LocalSR",
        "content": [
          "**Téléchargez un installateur pour votre système et laissez LocalSR choisir le moteur de votre carte graphique après la configuration.** La page de téléchargement propose un .dmg pour les Mac Apple silicon (macOS 14 ou plus, aussi via un cask Homebrew), un .exe pour Windows 10 ou 11 et un AppImage ou .deb pour Linux 64 bits ; l’auteur indique que les installateurs Windows ne sont pas signés, si bien que SmartScreen avertit avant le premier lancement. Sous Windows et Linux, l’appli démarre sur le processeur et propose un moteur NVIDIA, AMD ou Intel plus rapide en second téléchargement."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[localsr.com](https://localsr.com)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement](https://localsr.com/download/)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://localsr.com/terms/)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://localsr.com/guide/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/HerRei/local-upscale)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/HerRei/local-upscale/releases)"
          }
        ],
        "note": "Depuis la version 0.7.0, l’appli de bureau est sous licence GNU Affero General Public License v3.0 avec des conditions supplémentaires pour les environnements d’exécution GPU ; les versions jusqu’à 0.6.4, l’appli mobile et les modules Photoshop et Lightroom restent sous MIT. Les modèles ne font pas partie de LocalSR et gardent les licences de leurs auteurs."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "LocalSR"
        ],
        "rows": [
          {
            "Critère": "Version",
            "LocalSR": "v0.7.4-beta"
          },
          {
            "Critère": "Publiée le",
            "LocalSR": "11 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "LocalSR": "Dernière version de bureau 13 décembre 2026"
          },
          {
            "Critère": "Licence",
            "LocalSR": "AGPL-3.0 (bureau, depuis 0.7.0)"
          },
          {
            "Critère": "Plateforme",
            "LocalSR": "macOS, Windows, Linux, iPhone, Android"
          },
          {
            "Critère": "Prix",
            "LocalSR": "Gratuit"
          },
          {
            "Critère": "Auteur",
            "LocalSR": "Hermes Reisner"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localsr",
        "title": "Ce que fait LocalSR",
        "content": [
          "**LocalSR agrandit photos et illustrations de 2x, 3x ou 4x, ou à une taille exacte, et nettoie d’abord les dégâts si vous le cochez.** Selon le site et le README, il peut retirer bruit, flou et artefacts JPEG, coloriser photos et vidéos en noir et blanc, combler poussières, rayures ou un objet recouvert, comparer le résultat avec un curseur et améliorer la vidéo image par image en conservant le minutage, la rotation et l’audio d’origine.",
          "Il cite aussi un mode Edit qui modifie une photo à partir d’une consigne texte, une file de travaux et un module pour Lightroom Classic et Photoshop. Les applis mobiles agrandissent les photos 4x sur le téléphone avec des modèles intégrés."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Modèles et moteurs",
        "content": [
          "**LocalSR exécute 41 réseaux de neurones spécialisés, dont aucun n’est un chatbot ; selon la page des modèles, seul Edit accepte une consigne.** L’appli de bureau n’embarque aucun modèle : chacun se télécharge quand vous le choisissez, depuis la source indiquée par l’appli, est figé par SHA-256 puis fonctionne hors ligne. Sur Mac, elle utilise le Neural Engine et le GPU Apple, et sous Windows et Linux s’ajoutent des moteurs CPU, CUDA, DirectML ou ROCm que l’appli propose après la configuration.",
          "PromptQuorum n’a pas installé LocalSR ni exécuté de modèle avec lui. Ce n’est pas une appli de modèles de langage : elle figure ici comme logiciel d’IA locale pour images et vidéos."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Plateformes de bureau",
            "Selon le projet": "macOS 14+ (Apple silicon), Windows 10 ou 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Élément": "Moteurs",
            "Selon le projet": "Mac : Neural Engine, MPS et CPU ; Windows : CPU, DirectML, CUDA ; Linux : CPU, CUDA, ROCm"
          },
          {
            "Élément": "NVIDIA CUDA",
            "Selon le projet": "RTX série 20 ou plus récent et pilote 580 ou plus récent"
          },
          {
            "Élément": "Taille installée",
            "Selon le projet": "Environ 1,2 Go une fois installée sur un Mac, selon la page de téléchargement"
          },
          {
            "Élément": "Applis mobiles",
            "Selon le projet": "iPhone (iOS 27 ou plus) et Android 10 ou plus, avec modèles intégrés"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Vos photos et vidéos ne sont pas envoyées selon l’auteur, et les connexions propres à l’appli de bureau sont listées dans un tableau de sa page de confidentialité.** Ce sont une vérification des mises à jour au démarrage (désactivable), un comptage quotidien anonyme de la version, de la plateforme et du canal de version (désactivable), des téléchargements de mises à jour, de moteurs et de modèles que vous choisissez, et des rapports de plantage qui ne restent que sur votre ordinateur sauf si vous ouvrez vous-même un ticket GitHub."
        ],
        "items": [
          "La page de confidentialité indique que l’appli mobile ne fait aucune requête réseau, et l’auteur indique que l’appli Android n’a pas la permission internet ; PromptQuorum n’a pas vérifié les applis ni leur trafic.",
          "Les modèles et détecteurs se téléchargent depuis les sources que l’appli indique : leurs auteurs, GitHub, Hugging Face, Amazon S3 ou, pour le détecteur de visages, Google ; chacun de ces serveurs enregistre une requête de téléchargement ordinaire.",
          "Le flux de mises à jour de l’auteur est hébergé sur GitHub Pages, et le comptage anonyme va vers un Mac mini que l’auteur exploite ; la page dit qu’il ne garde que des totaux quotidiens, ni adresse IP ni hachage du comptage.",
          "Les installateurs Windows ne sont pas signés, donc Windows avertit d’un éditeur inconnu ; l’auteur suggère de comparer la somme de contrôle avant le premier lancement.",
          "La page de confidentialité désigne comme responsable Hermes Reisner, à Bâle, en Suisse ; LocalSR est décrit comme un projet gratuit et non commercial d’une seule personne.",
          "Le mode Edit peut modifier des images de personnes réelles ; les conditions demandent de ne tromper personne avec des images modifiées de personnes réelles, et un modèle d’édition, FLUX.3 Image Klein, a une licence qui n’autorise l’usage commercial de ses résultats qu’en dessous d’un seuil de chiffre d’affaires."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalSR face aux alternatives",
        "content": [
          "Ces upscalers d’images figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "LocalSR",
            "À choisir si": "Vous voulez une appli gratuite qui choisit un modèle d’upscaling IA pour vous, avec des applis mobiles",
            "Prix": "Gratuit ; AGPL-3.0 (bureau)"
          },
          {
            "Outil": "[chaiNNer](/fr/power-local-llm/chainner-review)",
            "À choisir si": "Vous voulez un éditeur à nœuds qui enchaîne l’upscaling et d’autres étapes en pipelines",
            "Prix": "Gratuit ; GPL-3.0"
          },
          {
            "Outil": "[Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "À choisir si": "Vous voulez un modèle d’upscaling open source que vous exécutez vous-même",
            "Prix": "Gratuit ; BSD-3-Clause"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LocalSR est-il gratuit ?",
            "a": "Oui, selon le site : il n’y a ni compte ni rien à payer, et les applis mobiles n’ont pas d’achats intégrés. L’appli de bureau est open source sous AGPL-3.0, et l’auteur la présente comme un projet gratuit et non commercial."
          },
          {
            "q": "LocalSR a-t-il besoin d’une carte graphique ?",
            "a": "Non, selon la documentation : le téléchargement standard démarre sur le processeur, et un Mac utilise son Neural Engine et son GPU Apple. Une carte graphique prise en charge est utilisée une fois le moteur correspondant installé, ce qui est plus rapide ; les grandes images et les longues vidéos peuvent tout de même prendre des heures."
          },
          {
            "q": "Puis-je utiliser commercialement les résultats de LocalSR ?",
            "a": "Les conditions indiquent que les licences des modèles que LocalSR télécharge permettent l’usage commercial de vos photos et vidéos traitées, avec attribution pour certains modèles et un plafond de chiffre d’affaires pour un modèle d’édition, et que vous devez toujours avoir le droit d’utiliser les images que vous ouvrez. Vérifiez la licence de chaque modèle dans l’appli ; ceci n’est pas un conseil juridique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LocalSR convient à ceux qui ont de petites photos et vidéos, bruitées ou anciennes, veulent un upscaling par IA sur leur propre ordinateur plutôt qu’un service cloud et acceptent une appli bêta d’une seule personne.",
          "Les réserves : l’appli de bureau est signalée comme bêta, les installateurs Windows ne sont pas signés, l’upscaling peut inventer du détail sur les visages, le texte et les motifs fins, la vidéo peut scintiller, les gros travaux peuvent prendre des heures, certains modèles ont leurs propres licences, et il n’a pas été testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de LocalSR](https://localsr.com/) — présentation du produit, modèles et appli mobile.",
          "[Téléchargement et configuration requise](https://localsr.com/download/) — installateurs, plateformes et moteurs graphiques.",
          "[Conditions et licence](https://localsr.com/terms/) — licence AGPL-3.0, licences des modèles et conditions d’utilisation.",
          "[Page de confidentialité](https://localsr.com/privacy/) — connexions réseau documentées et responsable.",
          "[Dépôt GitHub et README](https://github.com/HerRei/local-upscale) — code source, mention de licence et limites.",
          "[Versions GitHub](https://github.com/HerRei/local-upscale/releases) — version v0.7.4-beta et sa date de publication."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de chaiNNer](/fr/power-local-llm/chainner-review) — un outil d’image à nœuds avec upscaling par IA.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-ja.webp",
    "title": "LocalSRレビュー：パソコン上でオフライン動作する無料のオープンソースAI画像・動画アップスケーラー",
    "seoTitle": "LocalSRレビュー：無料のオフラインAI画像・動画アップスケーラー",
    "intro": "LocalSRは、自分のパソコン上で動くニューラルネットワークのモデルで、写真や動画を2倍、3倍、4倍に拡大し、ノイズ、ぼけ、圧縮劣化を整える無料のデスクトップアプリです。公式サイトによると、アップロードはせず、アカウントも不要で、広告も表示しません。デスクトップ版はAGPL-3.0のオープンソースで、現在もベータ版と表記されています。iPhoneとAndroid向けの小さなアプリもあります。このレビューでは、ライセンス、モデル、ハードウェア、作者が文書化しているネットワーク接続、制約を扱います。",
    "metaDescription": "LocalSRは、Mac、Windows、Linux向けの無料AGPL-3.0のAIアップスケーラーで、写真と動画に対応し、iPhoneとAndroidアプリもあります。モデルはオフライン動作。ダウンロード、プライバシー、制約を確認しました。",
    "twitterDescription": "LocalSRレビュー：Mac、Windows、Linux向けの無料オープンソースAI画像・動画アップスケーラー。オフラインで動作しスマホアプリもあります。情報源を確認済みで、実機テストは行っていません。",
    "audience": "小さな写真や傷んだ写真・動画を自分のパソコンでAIアップスケールしたい写真家などで、まずライセンス、ハードウェア、ダウンロード、プライバシーの事実を知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localsr review",
    "targetKeywords": [
      "localsr レビュー",
      "localsr aiアップスケーラー",
      "オフライン ai 画像 アップスケーラー オープンソース",
      "ローカル 動画 アップスケーラー mac windows linux",
      "無料 ai 写真 アップスケール アップロード不要"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalSRは、macOS、Linux、Windows向けの無料のオープンソース（AGPL-3.0）デスクトップアプリで、自分のパソコン上で動くAIモデルを使って写真と動画をアップスケールし、復元します。iPhoneとAndroid向けの小さなアプリもあります。** 公式サイトによると、写真や動画はアップロードされず、アカウントも不要です。デスクトップ版は、選んだときにだけモデルをダウンロードし、その後はオフラインで動作します。ベータ版（v0.7.4-beta）と表記され、作者はHermes Reisner氏1人で、一部のモデルには独自のライセンスがあります。このレビューはサイト、リポジトリ、リリースノートに基づき、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "LocalSRは写真をアップロードしますか？",
        "answer": "いいえ。プライバシーのページによると、LocalSRは写真や動画を一切アップロードせず、スマホアプリはネットワークリクエストを行いません。デスクトップ版は、ページが表にまとめている接続を行います。主なものは、更新の確認、任意の匿名の利用カウント、アプリ、エンジン、選んだモデルのダウンロードです。",
        "bullets": [
          "バージョン0.7.0以降はAGPL-3.0の無料オープンソースで、0.6.4までのバージョンとスマホアプリはMITです。",
          "デスクトップ：Apple siliconのmacOS 14以降、Windows 10または11、64ビットIntelまたはAMDのLinux。スマホ：iPhone（iOS 27以降）とAndroid 10以降。",
          "確認した最新のデスクトップ版：v0.7.4-beta（2026年12月11日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "LocalSRの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-localsr"
      },
      {
        "label": "エディションとAI",
        "anchor": "models-and-engines"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LocalSRは、自分のパソコン上でオフライン動作するAIモデルで写真と動画をアップスケールし復元する、無料のオープンソースのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "写真や動画を選び、QuickかBestを選ぶと、LocalSRがお使いのプロセッサーやグラフィックスカード上のニューラルネットワークモデルで拡大し、整えます。モデルは選んだときに1回だけダウンロードされ、チャットボットではありません。"
          }
        ],
        "items": [
          "macOS、Windows、Linux向けの無料AGPL-3.0デスクトップアプリで、iPhoneとAndroidのアプリもあります。デスクトップ版はベータで、作者は1人です。",
          "写真と動画を2倍、3倍、4倍に拡大し、ノイズ、ぼけ、JPEGのノイズを整え、色付けや古い写真の復元もでき、モデルは自分のハードウェアで動きます。",
          "作者によるとアカウントもアップロードもありません。デスクトップ版には、更新、1日1回の匿名カウント、モデルのダウンロードのための、文書化され切り替えできる接続があります。",
          "アップスケールはディテールを再構成するため、顔、文字、細かい模様はシャープに見えても実際の場面と異なることがあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LocalSRを入手する",
        "content": [
          "**お使いのシステム用のインストーラーを1つダウンロードし、セットアップ後にLocalSRにグラフィックスカード用のエンジンを選ばせます。** ダウンロードページには、Apple silicon搭載Mac向けの.dmg（macOS 14以降、Homebrew caskも可）、Windows 10または11向けの.exe、64ビットLinux向けのAppImageまたは.debがあります。作者によるとWindowsのインストーラーはコード署名されていないため、初回起動前にSmartScreenが警告します。WindowsとLinuxではプロセッサーで起動し、より高速なNVIDIA、AMD、Intel用エンジンを2回目のダウンロードとして提案します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[localsr.com](https://localsr.com)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://localsr.com/download/)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://localsr.com/terms/)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://localsr.com/guide/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/HerRei/local-upscale)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/HerRei/local-upscale/releases)"
          }
        ],
        "note": "バージョン0.7.0以降、デスクトップ版はGPUランタイム向けの追加条件付きのGNU Affero General Public License v3.0でライセンスされています。0.6.4までのバージョン、スマホアプリ、PhotoshopとLightroomのプラグインはMITのままです。モデルはLocalSRの一部ではなく、作者のライセンスが適用されます。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "LocalSR"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "LocalSR": "v0.7.4-beta"
          },
          {
            "項目": "公開日",
            "LocalSR": "2026年12月11日"
          },
          {
            "項目": "最終更新",
            "LocalSR": "デスクトップ版の最新リリース 2026年12月13日"
          },
          {
            "項目": "ライセンス",
            "LocalSR": "AGPL-3.0（デスクトップ版、0.7.0以降）"
          },
          {
            "項目": "プラットフォーム",
            "LocalSR": "macOS、Windows、Linux、iPhone、Android"
          },
          {
            "項目": "価格",
            "LocalSR": "無料"
          },
          {
            "項目": "作者",
            "LocalSR": "Hermes Reisner"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localsr",
        "title": "LocalSRでできること",
        "content": [
          "**LocalSRは、写真やイラストを2倍、3倍、4倍、または正確なサイズに拡大し、チェックを入れると先に劣化を整えます。** 公式サイトとREADMEによると、ノイズ、ぼけ、JPEGのノイズの除去、白黒の写真や動画への色付け、ほこり、傷、塗りつぶした物体の補完、スライダーでの結果とオリジナルの比較、元のタイミング、回転、音声を保ったフレームごとの動画の高画質化ができます。",
          "ほかに、テキストの指示で写真を変更するEditモード、ジョブのキュー、Lightroom ClassicとPhotoshopのプラグインも挙げられています。スマホアプリは、内蔵モデルでスマホ上で写真を4倍にアップスケールします。"
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "モデルとエンジン",
        "content": [
          "**LocalSRは41種類の特化したニューラルネットワークを動かし、いずれもチャットボットではありません。モデルのページによると、プロンプトを受け付けるのはEditだけです。** デスクトップ版にモデルは同梱されておらず、選んだときにアプリが示す入手元からダウンロードし、SHA-256で固定され、その後はオフラインで動作します。MacではNeural EngineとApple GPUを使い、WindowsとLinuxではセットアップ後にアプリが提案するCPU、CUDA、DirectML、ROCmのエンジンが加わります。",
          "PromptQuorumはLocalSRをインストールせず、それでモデルを実行してもいません。言語モデルのアプリではなく、画像と動画向けのローカルAIソフトウェアとして掲載しています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "デスクトップ対応",
            "プロジェクトの説明": "macOS 14以降（Apple silicon）、Windows 10または11（x86-64）、Linux（x86-64、glibc 2.35以降）"
          },
          {
            "項目": "エンジン",
            "プロジェクトの説明": "Mac：Neural Engine、MPS、CPU。Windows：CPU、DirectML、CUDA。Linux：CPU、CUDA、ROCm"
          },
          {
            "項目": "NVIDIA CUDA",
            "プロジェクトの説明": "RTX 20シリーズ以降、ドライバー580以降"
          },
          {
            "項目": "インストール容量",
            "プロジェクトの説明": "ダウンロードページによると、Macにインストール後で約1.2 GB"
          },
          {
            "項目": "スマホアプリ",
            "プロジェクトの説明": "iPhone（iOS 27以降）とAndroid 10以降、モデル内蔵"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**作者によると写真や動画はアップロードされず、デスクトップ版自体の接続はプライバシーのページの表に載っています。** 起動時の更新確認（オフにできます）、アプリのバージョン、プラットフォーム、リリースチャンネルの1日1回の匿名カウント（オフにできます）、選んだ更新、エンジン、モデルのダウンロード、そして自分でGitHubのIssueを開かない限りパソコン内にだけ保存されるクラッシュレポートです。"
        ],
        "items": [
          "プライバシーのページはスマホアプリがネットワークリクエストを行わないとし、作者はAndroidアプリがインターネット権限を持たないとしています。PromptQuorumはアプリもその通信も確認していません。",
          "モデルと検出器は、アプリが示す入手元（作者、GitHub、Hugging Face、Amazon S3、顔検出器についてはGoogle）からダウンロードされ、それぞれのサーバーが通常のダウンロードリクエストを記録します。",
          "作者の更新フィードはGitHub Pagesにあり、匿名カウントは作者が運用するMac miniに送られます。ページによると、保持するのは日ごとの合計だけで、カウントのIPアドレスやハッシュは保持しません。",
          "Windowsのインストーラーはコード署名されていないため、Windowsが発行元不明と警告します。作者は初回起動前にチェックサムを照合するよう勧めています。",
          "プライバシーのページが責任者として挙げているのはスイス・バーゼルのHermes Reisner氏で、LocalSRは1人による無料の非営利プロジェクトと説明されています。",
          "Editモードは実在の人物の画像も変更できます。利用条件は編集した実在の人物の画像で人をだまさないよう求めており、編集モデルの1つFLUX.3 Image Kleinのライセンスは、結果の商用利用を一定の収益規模未満に限っています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalSRと代替ツールの比較",
        "content": [
          "次の画像アップスケーラーもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "LocalSR",
            "こんなときに": "AIアップスケールモデルを選んでくれる無料アプリが欲しい。スマホアプリもあるとよい",
            "価格": "無料、AGPL-3.0（デスクトップ版）"
          },
          {
            "ツール": "[chaiNNer](/ja/power-local-llm/chainner-review)",
            "こんなときに": "アップスケールなどの工程をつないでパイプラインにするノードベースのエディターが欲しい",
            "価格": "無料、GPL-3.0"
          },
          {
            "ツール": "[Real-ESRGAN](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "こんなときに": "自分で動かすオープンソースのアップスケールモデルが欲しい",
            "価格": "無料、BSD-3-Clause"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LocalSRは無料ですか？",
            "a": "はい。サイトによると、アカウントも支払いも不要で、スマホアプリにアプリ内課金はありません。デスクトップ版はAGPL-3.0のオープンソースで、作者は無料の非営利プロジェクトと説明しています。"
          },
          {
            "q": "LocalSRにはグラフィックスカードが必要ですか？",
            "a": "いいえ。ドキュメントによると、標準のダウンロードはプロセッサーで起動し、MacはNeural EngineとApple GPUを使います。対応するグラフィックスカードは該当エンジンをインストールすると使われ、より高速になります。大きな画像や長い動画は、それでも数時間かかることがあります。"
          },
          {
            "q": "LocalSRの結果を商用利用できますか？",
            "a": "利用条件によると、LocalSRがダウンロードするモデルのライセンスは処理後の写真と動画の商用利用を認めており、一部のモデルは帰属表示が必要で、編集モデルの1つには収益の上限があります。また、開いた画像を使う権利は引き続き必要です。各モデルのライセンスはアプリで確認してください。これは法的助言ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "LocalSRは、小さい、ノイズの多い、古い写真や動画を、クラウドサービスではなく自分のパソコンでAIアップスケールしたく、1人の作者によるベータ版アプリを受け入れられる方に向いています。",
          "留意点：デスクトップ版はベータ表記であること、Windowsのインストーラーはコード署名されていないこと、アップスケールは顔、文字、細かい模様でディテールを作り出すことがあること、動画はちらつくことがあること、大きな処理は数時間かかることがあること、一部のモデルには独自のライセンスがあること、そして実機テストを行っていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[LocalSRのサイト](https://localsr.com/) — 製品概要、モデル、スマホアプリ。",
          "[ダウンロードとシステム要件](https://localsr.com/download/) — インストーラー、対応プラットフォーム、グラフィックスエンジン。",
          "[利用条件とライセンス](https://localsr.com/terms/) — AGPL-3.0ライセンス、モデルのライセンス、利用条件。",
          "[プライバシーのページ](https://localsr.com/privacy/) — 文書化されたネットワーク接続と責任者。",
          "[GitHubリポジトリとREADME](https://github.com/HerRei/local-upscale) — ソース、ライセンス表記、制約。",
          "[GitHubのリリース](https://github.com/HerRei/local-upscale/releases) — バージョンv0.7.4-betaとその公開日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[chaiNNerレビュー](/ja/power-local-llm/chainner-review) — AIアップスケールを備えたノードベースの画像ツール。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-zh.webp",
    "title": "LocalSR 评测：在您电脑上离线运行的免费开源 AI 图像与视频放大工具",
    "seoTitle": "LocalSR 评测：免费离线 AI 图像与视频放大工具",
    "intro": "LocalSR 是一款免费桌面应用，用运行在您自己电脑上的神经网络模型把照片和视频放大 2 倍、3 倍或 4 倍，并清理噪点、模糊和压缩损伤。据其官网，它不上传任何内容，无需账号，也不显示广告；桌面版基于 AGPL-3.0 开源，目前仍标注为测试版。另有适用于 iPhone 和 Android 的小型手机应用。本评测涵盖许可、模型、硬件、作者记录的网络连接和局限。",
    "metaDescription": "LocalSR 是免费的 AGPL-3.0 AI 放大工具，适用于 Mac、Windows 和 Linux 上的照片和视频，另有 iPhone 和 Android 应用。模型离线运行；已核查下载、隐私和局限。",
    "twitterDescription": "LocalSR 评测：适用于 Mac、Windows 和 Linux 的免费开源 AI 图像与视频放大工具，离线运行，并有手机应用。已核查来源，未实际上手测试。",
    "audience": "有小尺寸或受损照片和视频、希望在自己电脑上用 AI 放大的摄影师等人群，需要先了解许可、硬件、下载和隐私事实。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localsr review",
    "targetKeywords": [
      "localsr 评测",
      "localsr ai 放大工具",
      "离线 ai 图像放大 开源",
      "本地视频放大 mac windows linux",
      "免费 ai 照片放大 无需上传"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalSR 是适用于 macOS、Linux 和 Windows 的免费开源（AGPL-3.0）桌面应用，用运行在您自己电脑上的 AI 模型放大并修复照片和视频，另有适用于 iPhone 和 Android 的小型应用。** 据其官网，您的照片和视频不会被上传，也无需账号；桌面版只在您选择时才下载模型，之后即可离线工作。它标注为测试版（v0.7.4-beta），由一个人 Hermes Reisner 开发，部分模型带有各自的许可。本评测基于官网、代码仓库和发布说明，而非实际上手测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "LocalSR 会上传我的照片吗？",
        "answer": "不会，据其隐私页面：LocalSR 从不上传您的照片或视频，手机应用不发出网络请求。桌面版会建立该页面以表格列出的连接，主要是检查更新、可选的匿名使用计数，以及您选择的应用、引擎和模型的下载。",
        "bullets": [
          "自 0.7.0 版起免费并基于 AGPL-3.0 开源；0.6.4 及更早版本和手机应用采用 MIT。",
          "桌面：Apple 芯片上的 macOS 14+、Windows 10 或 11，以及 64 位 Intel 或 AMD 上的 Linux；手机：iPhone（iOS 27 或更高）和 Android 10 或更高。",
          "已读取的最新桌面版本：v0.7.4-beta，发布于2026年12月11日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 LocalSR",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-localsr"
      },
      {
        "label": "版本与 AI",
        "anchor": "models-and-engines"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LocalSR 是一款免费的开源桌面应用，用在您自己电脑上离线运行的 AI 模型放大并修复照片和视频。"
          },
          {
            "type": "plain-terms",
            "text": "您选择一张照片或一段视频，选 Quick 或 Best，LocalSR 就用您处理器或显卡上的神经网络模型把它放大并清理。模型只在您选择时下载一次，它们不是聊天机器人。"
          }
        ],
        "items": [
          "适用于 macOS、Windows 和 Linux 的免费 AGPL-3.0 桌面应用，另有 iPhone 和 Android 应用；桌面版为测试版，由一个人开发。",
          "把照片和视频放大 2 倍、3 倍或 4 倍，清理噪点、模糊和 JPEG 伪影，上色并修复老照片，模型运行在您自己的硬件上。",
          "据作者称无需账号、不上传；桌面版有文档说明且可开关的连接，用于更新、每日匿名计数和模型下载。",
          "放大会重建细节，因此人脸、文字和细密图案可能看起来清晰，却与真实场景不同。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 LocalSR",
        "content": [
          "**下载适合您系统的一个安装程序，设置完成后让 LocalSR 为您的显卡选择引擎。** 下载页提供适用于 Apple 芯片 Mac 的 .dmg（macOS 14 或更高，也可用 Homebrew cask）、适用于 Windows 10 或 11 的 .exe，以及适用于 64 位 Linux 的 AppImage 或 .deb；作者称 Windows 安装程序未经代码签名，因此首次启动前 SmartScreen 会发出警告。在 Windows 和 Linux 上应用先在处理器上启动，并把更快的 NVIDIA、AMD 或 Intel 引擎作为第二次下载提供。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[localsr.com](https://localsr.com)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://localsr.com/download/)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://localsr.com/terms/)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://localsr.com/guide/)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/HerRei/local-upscale)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/HerRei/local-upscale/releases)"
          }
        ],
        "note": "自 0.7.0 版起，桌面版采用附带 GPU 运行库额外条款的 GNU Affero General Public License v3.0 许可；0.6.4 及更早版本、手机应用以及 Photoshop 和 Lightroom 插件仍为 MIT。模型不属于 LocalSR，保留其作者的许可。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "LocalSR"
        ],
        "rows": [
          {
            "项目": "版本",
            "LocalSR": "v0.7.4-beta"
          },
          {
            "项目": "发布日期",
            "LocalSR": "2026年12月11日"
          },
          {
            "项目": "最近更新",
            "LocalSR": "桌面版最新版本 2026年12月13日"
          },
          {
            "项目": "许可证",
            "LocalSR": "AGPL-3.0（桌面版，自 0.7.0）"
          },
          {
            "项目": "平台",
            "LocalSR": "macOS、Windows、Linux、iPhone、Android"
          },
          {
            "项目": "价格",
            "LocalSR": "免费"
          },
          {
            "项目": "作者",
            "LocalSR": "Hermes Reisner"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localsr",
        "title": "LocalSR 的功能",
        "content": [
          "**LocalSR 把照片和插画放大 2 倍、3 倍或 4 倍，或放大到精确尺寸，勾选后会先清理损伤。** 据官网和 README，它可以去除噪点、模糊和 JPEG 伪影，给黑白照片和视频上色，填补灰尘、划痕或被涂掉的物体，用滑块对比结果与原图，并逐帧增强视频，同时保留原有的时间、旋转和音频。",
          "它还列出了按文字指令修改照片的 Edit 模式、任务队列，以及 Lightroom Classic 和 Photoshop 插件。手机应用用内置模型在手机上把照片放大 4 倍。"
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "模型与引擎",
        "content": [
          "**LocalSR 运行 41 个专用神经网络，没有一个是聊天机器人；据模型页面，只有 Edit 接受提示词。** 桌面版不内置模型：每个模型在您选择时从应用指明的来源下载，以 SHA-256 固定，之后离线运行。在 Mac 上它使用 Neural Engine 和 Apple GPU，在 Windows 和 Linux 上则另有应用在设置后提供的 CPU、CUDA、DirectML 或 ROCm 引擎。",
          "PromptQuorum 没有安装 LocalSR，也没有用它运行任何模型。它不是语言模型应用：在此作为面向图像和视频的本地 AI 软件列出。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "桌面平台",
            "项目的说法": "macOS 14+（Apple 芯片）、Windows 10 或 11（x86-64）、Linux（x86-64，glibc 2.35+）"
          },
          {
            "项目": "引擎",
            "项目的说法": "Mac：Neural Engine、MPS 和 CPU；Windows：CPU、DirectML、CUDA；Linux：CPU、CUDA、ROCm"
          },
          {
            "项目": "NVIDIA CUDA",
            "项目的说法": "RTX 20 系列或更新，驱动 580 或更新"
          },
          {
            "项目": "安装大小",
            "项目的说法": "据下载页，在 Mac 上安装后约 1.2 GB"
          },
          {
            "项目": "手机应用",
            "项目的说法": "iPhone（iOS 27 或更高）和 Android 10 或更高，内置模型"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据作者称您的照片和视频不会被上传，桌面版自身的连接列在其隐私页面的表格中。** 它们是启动时检查更新（可关闭）、应用版本、平台和发布渠道的每日匿名计数（可关闭）、您选择的更新、引擎和模型的下载，以及崩溃报告——除非您自己提交 GitHub issue，否则只保存在您的电脑上。"
        ],
        "items": [
          "隐私页面称手机应用不发出网络请求，作者称 Android 应用不持有互联网权限；PromptQuorum 没有检查这些应用或其流量。",
          "模型和检测器从应用指明的来源下载：其作者、GitHub、Hugging Face、Amazon S3，人脸检测器则来自 Google；这些服务器各自记录普通的下载请求。",
          "作者的更新源托管在 GitHub Pages，匿名计数发往作者运营的一台 Mac mini；页面称只保留每日合计，不保留该计数的 IP 地址或哈希。",
          "Windows 安装程序未经代码签名，所以 Windows 会警告发布者未知；作者建议首次启动前先比对校验和。",
          "隐私页面列出的责任方是瑞士巴塞尔的 Hermes Reisner；LocalSR 被描述为一个人做的免费非商业项目。",
          "Edit 模式可以修改真实人物的图像；使用条款要求不要用编辑过的真实人物图像欺骗他人，一个编辑模型 FLUX.3 Image Klein 的许可仅允许在低于一定收入门槛时商用其结果。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalSR 与替代方案对比",
        "content": [
          "以下图像放大工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "LocalSR",
            "适合选它的情况": "您想要一款替您选择 AI 放大模型的免费应用，并带手机应用",
            "价格": "免费；AGPL-3.0（桌面版）"
          },
          {
            "工具": "[chaiNNer](/zh/power-local-llm/chainner-review)",
            "适合选它的情况": "您想要一款把放大和其他步骤串成流程的节点式编辑器",
            "价格": "免费；GPL-3.0"
          },
          {
            "工具": "[Real-ESRGAN](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "适合选它的情况": "您想要一个自己运行的开源放大模型",
            "价格": "免费；BSD-3-Clause"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LocalSR 免费吗？",
            "a": "免费，据官网：没有账号，也无需付费，手机应用没有应用内购买。桌面版基于 AGPL-3.0 开源，作者称其为免费的非商业项目。"
          },
          {
            "q": "LocalSR 需要显卡吗？",
            "a": "不需要，据文档：标准下载先在处理器上启动，Mac 使用其 Neural Engine 和 Apple GPU。安装对应引擎后会使用受支持的显卡，速度更快；大图和长视频仍可能需要数小时。"
          },
          {
            "q": "LocalSR 的结果可以商用吗？",
            "a": "使用条款称，LocalSR 下载的模型的许可允许您对处理后的照片和视频商用，部分模型需署名，一个编辑模型有收入上限，并且您仍需拥有所打开图像的使用权。请在应用中查看每个模型的许可；这不构成法律建议。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "LocalSR 适合有小尺寸、噪点多或老旧照片和视频，想在自己电脑上而非云服务里做 AI 放大，并能接受一个人开发的测试版应用的用户。",
          "保留意见：桌面版标注为测试版，Windows 安装程序未经代码签名，放大可能在人脸、文字和细密图案上编造细节，视频可能闪烁，大任务可能耗时数小时，部分模型带有各自的许可，并且未经实际上手测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[LocalSR 官网](https://localsr.com/) — 产品概览、模型和手机应用。",
          "[下载与系统要求](https://localsr.com/download/) — 安装程序、平台和图形引擎。",
          "[条款与许可](https://localsr.com/terms/) — AGPL-3.0 许可、模型许可和使用条款。",
          "[隐私页面](https://localsr.com/privacy/) — 文档说明的网络连接和责任方。",
          "[GitHub 仓库与 README](https://github.com/HerRei/local-upscale) — 源代码、许可声明和局限。",
          "[GitHub 发布页](https://github.com/HerRei/local-upscale/releases) — 版本 v0.7.4-beta 及其发布日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[chaiNNer 评测](/zh/power-local-llm/chainner-review) — 一款带 AI 放大的节点式图像工具。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-pt.webp",
    "title": "Análise do LocalSR: ampliador de imagens e vídeo com IA gratuito e de código aberto que roda offline no seu computador",
    "seoTitle": "Análise do LocalSR: ampliador de imagem e vídeo com IA offline",
    "intro": "O LocalSR é um app de desktop gratuito que amplia fotos e vídeo em 2x, 3x ou 4x e limpa ruído, desfoque e danos de compressão com modelos de redes neurais que rodam no seu próprio computador. Segundo o site, ele não envia nada, não exige conta e não mostra anúncios; o app de desktop é de código aberto sob AGPL-3.0 e ainda é marcado como beta. Há também um pequeno app para iPhone e Android. Esta análise cobre a licença, os modelos, o hardware, as conexões de rede que o autor documenta e os limites.",
    "metaDescription": "O LocalSR é um ampliador com IA gratuito AGPL-3.0 para fotos e vídeo em Mac, Windows e Linux, com apps para iPhone e Android. Modelos offline; downloads, privacidade e limites verificados.",
    "twitterDescription": "Análise do LocalSR: ampliador de imagem e vídeo com IA gratuito e de código aberto para Mac, Windows e Linux, offline, com apps de celular. Fontes verificadas, sem teste prático.",
    "audience": "Fotógrafos e qualquer pessoa com fotos e vídeos pequenos ou danificados que queira ampliação com IA no próprio computador e precise primeiro dos fatos de licença, hardware, downloads e privacidade.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localsr review",
    "targetKeywords": [
      "análise localsr",
      "localsr ampliador ia",
      "ampliador de imagens ia offline código aberto",
      "ampliador de vídeo local mac windows linux",
      "ampliador de fotos ia grátis sem upload"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O LocalSR é um app de desktop gratuito e de código aberto (AGPL-3.0) para macOS, Linux e Windows que amplia e restaura fotos e vídeo com modelos de IA que rodam no seu próprio computador, além de um pequeno app para iPhone e Android.** Segundo o site, suas fotos e vídeos nunca são enviados e não é preciso conta; o app de desktop só baixa um modelo quando você o escolhe e depois funciona offline. Ele é marcado como beta (v0.7.4-beta), é feito por uma só pessoa, Hermes Reisner, e alguns modelos têm licenças próprias. Esta análise se baseia no site, no repositório e nas notas de versão, não em um teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O LocalSR envia minhas fotos?",
        "answer": "Não, segundo a página de privacidade: o LocalSR nunca envia suas fotos ou vídeos, e o app de celular não faz solicitações de rede. O app de desktop faz as conexões que a página lista em uma tabela, principalmente uma verificação de atualizações, uma contagem anônima de uso opcional e downloads do app, de motores e de modelos que você escolhe.",
        "bullets": [
          "Grátis e de código aberto sob AGPL-3.0 desde a versão 0.7.0; as versões até a 0.6.4 e o app de celular estão sob MIT.",
          "Desktop: macOS 14+ em Apple silicon, Windows 10 ou 11 e Linux em Intel ou AMD de 64 bits; celular: iPhone (iOS 27 ou posterior) e Android 10 ou posterior.",
          "Última versão de desktop lida: v0.7.4-beta, publicada em 11 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o LocalSR",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-localsr"
      },
      {
        "label": "Edições e IA",
        "anchor": "models-and-engines"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O LocalSR é um app de desktop gratuito e de código aberto que amplia e restaura fotos e vídeo com modelos de IA que rodam offline no seu próprio computador."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe uma foto ou um vídeo, seleciona Quick ou Best, e o LocalSR amplia e limpa com um modelo de rede neural no seu processador ou placa de vídeo. Os modelos são baixados uma vez, quando você os escolhe, e não são chatbots."
          }
        ],
        "items": [
          "App de desktop gratuito AGPL-3.0 para macOS, Windows e Linux, além de apps para iPhone e Android; o de desktop é beta e feito por uma só pessoa.",
          "Amplia fotos e vídeo em 2x, 3x ou 4x, limpa ruído, desfoque e artefatos JPEG, adiciona cor e restaura fotos antigas, com modelos que rodam no seu próprio hardware.",
          "Sem conta nem upload segundo o autor; o app de desktop tem conexões documentadas e desativáveis para atualizações, uma contagem anônima diária e downloads de modelos.",
          "A ampliação reconstrói detalhes, então rostos, texto e padrões finos podem parecer nítidos e ainda assim diferir da cena real."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o LocalSR",
        "content": [
          "**Baixe um instalador para o seu sistema e deixe o LocalSR escolher o motor da sua placa de vídeo depois da configuração.** A página de download oferece um .dmg para Macs com Apple silicon (macOS 14 ou posterior, também por um cask do Homebrew), um .exe para Windows 10 ou 11 e um AppImage ou .deb para Linux de 64 bits; o autor diz que os instaladores do Windows não têm assinatura de código, então o SmartScreen avisa antes da primeira execução. No Windows e no Linux o app começa no processador e oferece um motor NVIDIA, AMD ou Intel mais rápido como segundo download."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[localsr.com](https://localsr.com)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://localsr.com/download/)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://localsr.com/terms/)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://localsr.com/guide/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/HerRei/local-upscale)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/HerRei/local-upscale/releases)"
          }
        ],
        "note": "Desde a versão 0.7.0 o app de desktop é licenciado sob a GNU Affero General Public License v3.0 com termos adicionais para os runtimes de GPU; as versões até a 0.6.4, o app de celular e os plugins do Photoshop e do Lightroom continuam sob MIT. Os modelos não fazem parte do LocalSR e mantêm as licenças de seus autores."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "LocalSR"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "LocalSR": "v0.7.4-beta"
          },
          {
            "Atributo": "Publicada em",
            "LocalSR": "11 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "LocalSR": "Última versão de desktop 13 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "LocalSR": "AGPL-3.0 (desktop, desde 0.7.0)"
          },
          {
            "Atributo": "Plataforma",
            "LocalSR": "macOS, Windows, Linux, iPhone, Android"
          },
          {
            "Atributo": "Preço",
            "LocalSR": "Grátis"
          },
          {
            "Atributo": "Autor",
            "LocalSR": "Hermes Reisner"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localsr",
        "title": "O que o LocalSR faz",
        "content": [
          "**O LocalSR amplia fotos e ilustrações em 2x, 3x ou 4x, ou para um tamanho exato, e limpa os danos antes se você marcar.** Segundo o site e o README, ele pode remover ruído, desfoque e artefatos JPEG, colorir fotos e vídeo em preto e branco, preencher poeira, arranhões ou um objeto pintado por cima, comparar o resultado com um controle deslizante e melhorar vídeo quadro a quadro mantendo o tempo, a rotação e o áudio de origem.",
          "Ele também lista um modo Edit que altera uma foto a partir de um comando de texto, uma fila de tarefas e um plugin para Lightroom Classic e Photoshop. Os apps de celular ampliam fotos 4x no próprio telefone com modelos embutidos."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Modelos e motores",
        "content": [
          "**O LocalSR executa 41 redes neurais especializadas, nenhuma delas um chatbot; segundo a página de modelos, só o Edit aceita um comando.** O app de desktop não inclui nenhum modelo: cada um é baixado quando você o escolhe, da fonte que o app indica, é fixado por SHA-256 e depois roda offline. Em um Mac ele usa o Neural Engine e a GPU da Apple, e no Windows e no Linux entram motores de CPU, CUDA, DirectML ou ROCm que o app oferece após a configuração.",
          "A PromptQuorum não instalou o LocalSR nem executou nenhum modelo com ele. Não é um app de modelos de linguagem: está listado aqui como software de IA local para imagens e vídeo."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Plataformas de desktop",
            "O que o projeto diz": "macOS 14+ (Apple silicon), Windows 10 ou 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Item": "Motores",
            "O que o projeto diz": "Mac: Neural Engine, MPS e CPU; Windows: CPU, DirectML, CUDA; Linux: CPU, CUDA, ROCm"
          },
          {
            "Item": "NVIDIA CUDA",
            "O que o projeto diz": "RTX série 20 ou mais recente e driver 580 ou mais recente"
          },
          {
            "Item": "Tamanho instalado",
            "O que o projeto diz": "Cerca de 1,2 GB depois de instalado em um Mac, segundo a página de download"
          },
          {
            "Item": "Apps de celular",
            "O que o projeto diz": "iPhone (iOS 27 ou posterior) e Android 10 ou posterior, com modelos embutidos"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Suas fotos e vídeos não são enviados segundo o autor, e as conexões próprias do app de desktop estão em uma tabela na página de privacidade.** São uma verificação de atualizações ao iniciar (pode ser desligada), uma contagem diária anônima de versão do app, plataforma e canal de lançamento (pode ser desligada), downloads de atualizações, motores e modelos que você escolhe e relatórios de falha que ficam só no seu computador, a menos que você mesmo abra uma issue no GitHub."
        ],
        "items": [
          "A página de privacidade diz que o app de celular não faz solicitações de rede, e o autor diz que o app Android não tem a permissão de internet; a PromptQuorum não verificou os apps nem o tráfego deles.",
          "Modelos e detectores são baixados das fontes que o app indica: seus autores, GitHub, Hugging Face, Amazon S3 ou, no detector de rostos, o Google; cada um desses servidores registra uma solicitação de download comum.",
          "O feed de atualizações do autor fica no GitHub Pages, e a contagem anônima vai para um Mac mini operado pelo autor; a página diz que ele guarda só totais diários e nem endereço IP nem hash da contagem.",
          "Os instaladores do Windows não têm assinatura de código, então o Windows avisa sobre um editor desconhecido; o autor sugere comparar a soma de verificação antes da primeira execução.",
          "A página de privacidade nomeia como responsável Hermes Reisner, em Basileia, Suíça; o LocalSR é descrito como um projeto gratuito e não comercial de uma só pessoa.",
          "O modo Edit pode alterar imagens de pessoas reais; os termos pedem que ninguém seja enganado com imagens editadas de pessoas reais, e um modelo de edição, o FLUX.3 Image Klein, tem uma licença que permite o uso comercial de seus resultados só abaixo de um limite de receita."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalSR e as alternativas",
        "content": [
          "Estes ampliadores de imagem também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "LocalSR",
            "Escolha quando": "Você quer um app gratuito que escolha um modelo de ampliação com IA por você, com apps de celular",
            "Preço": "Grátis; AGPL-3.0 (desktop)"
          },
          {
            "Ferramenta": "[chaiNNer](/pt/power-local-llm/chainner-review)",
            "Escolha quando": "Você quer um editor por nós que encadeie ampliação e outras etapas em fluxos",
            "Preço": "Grátis; GPL-3.0"
          },
          {
            "Ferramenta": "[Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Escolha quando": "Você quer um modelo de ampliação de código aberto que execute por conta própria",
            "Preço": "Grátis; BSD-3-Clause"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LocalSR é grátis?",
            "a": "Sim, segundo o site: não há conta nem nada a pagar, e os apps de celular não têm compras no app. O app de desktop é de código aberto sob AGPL-3.0, e o autor o chama de projeto gratuito e não comercial."
          },
          {
            "q": "O LocalSR precisa de placa de vídeo?",
            "a": "Não, segundo a documentação: o download padrão começa no processador, e um Mac usa seu Neural Engine e a GPU da Apple. Uma placa de vídeo compatível é usada depois que o motor correspondente é instalado, o que é mais rápido; imagens grandes e vídeos longos ainda podem levar horas."
          },
          {
            "q": "Posso usar comercialmente os resultados do LocalSR?",
            "a": "Os termos dizem que as licenças dos modelos que o LocalSR baixa permitem o uso comercial das suas fotos e vídeos processados, com atribuição em alguns modelos e um limite de receita em um modelo de edição, e que você ainda precisa ter o direito de usar as imagens que abre. Confira a licença de cada modelo no app; isto não é aconselhamento jurídico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O LocalSR combina com quem tem fotos e vídeos pequenos, ruidosos ou antigos, quer ampliação com IA no próprio computador em vez de um serviço na nuvem e aceita um app beta de uma só pessoa.",
          "As ressalvas: o app de desktop é marcado como beta, os instaladores do Windows não têm assinatura de código, a ampliação pode inventar detalhes em rostos, texto e padrões finos, o vídeo pode cintilar, trabalhos grandes podem levar horas, alguns modelos têm licenças próprias e ele não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do LocalSR](https://localsr.com/) — visão geral do produto, modelos e app de celular.",
          "[Download e requisitos do sistema](https://localsr.com/download/) — instaladores, plataformas e motores gráficos.",
          "[Termos e licença](https://localsr.com/terms/) — licença AGPL-3.0, licenças dos modelos e termos de uso.",
          "[Página de privacidade](https://localsr.com/privacy/) — conexões de rede documentadas e responsável.",
          "[Repositório do GitHub e README](https://github.com/HerRei/local-upscale) — código-fonte, declaração de licença e limites.",
          "[Versões do GitHub](https://github.com/HerRei/local-upscale/releases) — versão v0.7.4-beta e sua data de publicação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do chaiNNer](/pt/power-local-llm/chainner-review) — uma ferramenta de imagem por nós com ampliação por IA.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-ar.webp",
    "title": "مراجعة LocalSR: مكبّر صور وفيديو بالذكاء الاصطناعي مجاني ومفتوح المصدر يعمل دون إنترنت على حاسوبك",
    "seoTitle": "مراجعة LocalSR: مكبّر صور وفيديو بالذكاء الاصطناعي دون إنترنت",
    "intro": "LocalSR تطبيق سطح مكتب مجاني يكبّر الصور والفيديو مرتين أو ثلاث مرات أو أربع مرات وينظّف الضوضاء والضبابية وأضرار الضغط بنماذج شبكات عصبية تعمل على حاسوبك أنت. بحسب موقعه لا يرفع شيئًا ولا يحتاج إلى حساب ولا يعرض إعلانات؛ ونسخة سطح المكتب مفتوحة المصدر بترخيص AGPL-3.0 وما زالت موسومة تجريبية. وهناك أيضًا تطبيق هاتف صغير لأجهزة iPhone وAndroid. تغطي هذه المراجعة الترخيص والنماذج والعتاد واتصالات الشبكة التي يوثّقها المطوّر والحدود.",
    "metaDescription": "LocalSR مكبّر مجاني بالذكاء الاصطناعي بترخيص AGPL-3.0 للصور والفيديو على Mac وWindows وLinux مع تطبيقي iPhone وAndroid. النماذج تعمل دون إنترنت؛ تم فحص التنزيلات والخصوصية والحدود.",
    "twitterDescription": "مراجعة LocalSR: مكبّر صور وفيديو بالذكاء الاصطناعي مجاني ومفتوح المصدر لأنظمة Mac وWindows وLinux يعمل دون إنترنت مع تطبيقات للهاتف. المصادر مفحوصة دون تجربة عملية.",
    "audience": "المصورون وكل من لديه صور وفيديو صغيرة أو تالفة ويريد تكبيرًا بالذكاء الاصطناعي على حاسوبه، ويحتاج أولًا إلى حقائق الترخيص والعتاد والتنزيلات والخصوصية.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localsr review",
    "targetKeywords": [
      "مراجعة localsr",
      "localsr مكبّر بالذكاء الاصطناعي",
      "مكبّر صور بالذكاء الاصطناعي دون إنترنت مفتوح المصدر",
      "مكبّر فيديو محلي mac windows linux",
      "مكبّر صور مجاني بالذكاء الاصطناعي دون رفع"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalSR تطبيق سطح مكتب مجاني ومفتوح المصدر (AGPL-3.0) لأنظمة macOS وLinux وWindows يكبّر الصور والفيديو ويرمّمها بنماذج ذكاء اصطناعي تعمل على حاسوبك أنت، إضافة إلى تطبيق هاتف صغير لـ iPhone وAndroid.** بحسب موقعه لا تُرفع صورك ومقاطعك أبدًا ولا حاجة إلى حساب؛ وتنزّل نسخة سطح المكتب النموذج فقط حين تختاره ثم تعمل دون إنترنت. وهو موسوم تجريبيًا (v0.7.4-beta) ويصنعه شخص واحد هو Hermes Reisner، وبعض نماذجه لها تراخيصها الخاصة. تستند هذه المراجعة إلى الموقع والمستودع وملاحظات الإصدار لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرفع LocalSR صوري؟",
        "answer": "لا، بحسب صفحة الخصوصية: لا يرفع LocalSR صورك أو مقاطعك أبدًا، ولا يرسل تطبيق الهاتف أي طلبات شبكة. أما نسخة سطح المكتب فتجري الاتصالات التي تسردها الصفحة في جدول، وأهمها التحقق من التحديثات وعدّاد استخدام مجهول اختياري وتنزيلات التطبيق والمحركات والنماذج التي تختارها.",
        "bullets": [
          "مجاني ومفتوح المصدر بترخيص AGPL-3.0 منذ الإصدار 0.7.0؛ والإصدارات حتى 0.6.4 وتطبيق الهاتف بترخيص MIT.",
          "سطح المكتب: macOS 14 فأحدث على معالجات Apple وWindows 10 أو 11 وLinux على Intel أو AMD بنظام 64 بت؛ الهاتف: iPhone (iOS 27 فأحدث) وAndroid 10 فأحدث.",
          "آخر إصدار لسطح المكتب تمت قراءته: v0.7.4-beta، نُشر في 11 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على LocalSR",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-localsr"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "models-and-engines"
      },
      {
        "label": "الخصوصية والحدود",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LocalSR تطبيق سطح مكتب مجاني ومفتوح المصدر يكبّر الصور والفيديو ويرمّمها بنماذج ذكاء اصطناعي تعمل دون إنترنت على حاسوبك."
          },
          {
            "type": "plain-terms",
            "text": "تختار صورة أو فيديو ثم Quick أو Best، فيكبّرها LocalSR وينظّفها بنموذج شبكة عصبية على معالجك أو بطاقتك الرسومية. تُنزَّل النماذج مرة واحدة حين تختارها وهي ليست روبوتات دردشة."
          }
        ],
        "items": [
          "تطبيق سطح مكتب مجاني بترخيص AGPL-3.0 لأنظمة macOS وWindows وLinux، إضافة إلى تطبيقي iPhone وAndroid؛ ونسخة سطح المكتب تجريبية ويصنعها شخص واحد.",
          "يكبّر الصور والفيديو مرتين أو ثلاثًا أو أربعًا، وينظّف الضوضاء والضبابية وعيوب JPEG، ويضيف الألوان ويرمّم الصور القديمة، بنماذج تعمل على عتادك أنت.",
          "بلا حساب ولا رفع بحسب المطوّر؛ ولنسخة سطح المكتب اتصالات موثّقة ويمكن تبديلها للتحديثات وعدّاد يومي مجهول وتنزيلات النماذج.",
          "التكبير يعيد بناء التفاصيل، فقد تبدو الوجوه والنصوص والأنماط الدقيقة حادة ومع ذلك تختلف عن المشهد الحقيقي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على LocalSR",
        "content": [
          "**نزّل مثبّتًا واحدًا لنظامك ودع LocalSR يختار المحرك المناسب لبطاقتك الرسومية بعد الإعداد.** تعرض صفحة التنزيل ملف .dmg لأجهزة Mac بمعالج Apple (macOS 14 فأحدث، وأيضًا عبر Homebrew cask) وملف .exe لنظام Windows 10 أو 11 وملف AppImage أو .deb لنظام Linux بـ 64 بت؛ ويقول المطوّر إن مثبّتات Windows غير موقّعة برمجيًا فيحذّر SmartScreen قبل أول تشغيل. وعلى Windows وLinux يبدأ التطبيق على المعالج ويعرض محرك NVIDIA أو AMD أو Intel أسرع كتنزيل ثانٍ."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[localsr.com](https://localsr.com)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[التنزيل](https://localsr.com/download/)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://localsr.com/terms/)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://localsr.com/guide/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/HerRei/local-upscale)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/HerRei/local-upscale/releases)"
          }
        ],
        "note": "منذ الإصدار 0.7.0 تُرخَّص نسخة سطح المكتب بموجب GNU Affero General Public License v3.0 مع شروط إضافية لبيئات تشغيل GPU؛ أما الإصدارات حتى 0.6.4 وتطبيق الهاتف وإضافتا Photoshop وLightroom فتبقى بترخيص MIT. النماذج ليست جزءًا من LocalSR وتحتفظ بتراخيص مؤلفيها."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "LocalSR"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "LocalSR": "v0.7.4-beta"
          },
          {
            "البند": "تاريخ النشر",
            "LocalSR": "11 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "LocalSR": "آخر إصدار لسطح المكتب 13 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "LocalSR": "AGPL-3.0 (سطح المكتب، منذ 0.7.0)"
          },
          {
            "البند": "المنصة",
            "LocalSR": "macOS وWindows وLinux وiPhone وAndroid"
          },
          {
            "البند": "السعر",
            "LocalSR": "مجاني"
          },
          {
            "البند": "المطوّر",
            "LocalSR": "Hermes Reisner"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localsr",
        "title": "ماذا يفعل LocalSR",
        "content": [
          "**يكبّر LocalSR الصور والرسوم مرتين أو ثلاثًا أو أربعًا أو إلى حجم دقيق، وينظّف الأضرار أولًا إن حدّدت ذلك.** بحسب الموقع وREADME يمكنه إزالة الضوضاء والضبابية وعيوب JPEG، وتلوين الصور والفيديو بالأبيض والأسود، وملء الغبار والخدوش أو شيء مطلي عليه، ومقارنة النتيجة بالأصل بمؤشر منزلق، وتحسين الفيديو إطارًا بإطار مع الاحتفاظ بتوقيت المصدر ودورانه وصوته.",
          "ويذكر أيضًا وضع Edit الذي يغيّر الصورة بتعليمة نصية، وقائمة انتظار للمهام، وإضافة لـ Lightroom Classic وPhotoshop. وتكبّر تطبيقات الهاتف الصور أربع مرات على الهاتف نفسه بنماذج مدمجة."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "النماذج والمحركات",
        "content": [
          "**يشغّل LocalSR ‏41 شبكة عصبية متخصصة، ولا واحدة منها روبوت دردشة؛ وبحسب صفحة النماذج وحده Edit يقبل تعليمة نصية.** لا تضم نسخة سطح المكتب أي نموذج: يُنزَّل كل نموذج حين تختاره من المصدر الذي يحدده التطبيق، ويُثبَّت بـ SHA-256 ثم يعمل دون إنترنت. وعلى Mac يستخدم Neural Engine ومعالج Apple الرسومي، وعلى Windows وLinux تُضاف محركات CPU وCUDA وDirectML وROCm التي يعرضها التطبيق بعد الإعداد.",
          "لم تثبّت PromptQuorum تطبيق LocalSR ولم تشغّل أي نموذج به. وهو ليس تطبيق نماذج لغوية: أُدرج هنا كبرنامج ذكاء اصطناعي محلي للصور والفيديو."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "منصات سطح المكتب",
            "ما يقوله المشروع": "macOS 14+ (معالج Apple) وWindows 10 أو 11 (x86-64) وLinux (x86-64، glibc 2.35+)"
          },
          {
            "البند": "المحركات",
            "ما يقوله المشروع": "Mac: Neural Engine وMPS وCPU؛ Windows: CPU وDirectML وCUDA؛ Linux: CPU وCUDA وROCm"
          },
          {
            "البند": "NVIDIA CUDA",
            "ما يقوله المشروع": "سلسلة RTX 20 فأحدث ومشغّل 580 فأحدث"
          },
          {
            "البند": "حجم التثبيت",
            "ما يقوله المشروع": "نحو 1.2 جيجابايت بعد التثبيت على Mac بحسب صفحة التنزيل"
          },
          {
            "البند": "تطبيقات الهاتف",
            "ما يقوله المشروع": "iPhone (iOS 27 فأحدث) وAndroid 10 فأحدث بنماذج مدمجة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**لا تُرفع صورك ومقاطعك بحسب المطوّر، واتصالات نسخة سطح المكتب نفسها مسرودة في جدول بصفحة الخصوصية.** وهي التحقق من التحديثات عند البدء (يمكن إيقافه)، وعدّاد يومي مجهول لإصدار التطبيق والمنصة وقناة الإصدار (يمكن إيقافه)، وتنزيلات التحديثات والمحركات والنماذج التي تختارها، وتقارير الأعطال التي تبقى على حاسوبك فقط ما لم تفتح أنت مسألة في GitHub."
        ],
        "items": [
          "تقول صفحة الخصوصية إن تطبيق الهاتف لا يرسل طلبات شبكة، ويقول المطوّر إن تطبيق Android لا يحمل إذن الإنترنت؛ ولم تفحص PromptQuorum التطبيقين ولا حركة بياناتهما.",
          "تُنزَّل النماذج وأجهزة الكشف من المصادر التي يسميها التطبيق: مؤلفوها وGitHub وHugging Face وAmazon S3 أو Google بالنسبة لكاشف الوجوه؛ ويسجّل كل خادم منها طلب تنزيل عاديًا.",
          "تُستضاف تغذية التحديثات لدى المطوّر على GitHub Pages، ويذهب العدّاد المجهول إلى جهاز Mac mini يشغّله المطوّر؛ وتقول الصفحة إنه يحتفظ بإجماليات يومية فقط دون عنوان IP أو تجزئة للعدّ.",
          "مثبّتات Windows غير موقّعة برمجيًا فيحذّر Windows من ناشر مجهول؛ ويقترح المطوّر مقارنة المجموع الاختباري قبل أول تشغيل.",
          "تسمّي صفحة الخصوصية المسؤول: Hermes Reisner في بازل بسويسرا؛ ويوصف LocalSR بأنه مشروع مجاني غير تجاري لشخص واحد.",
          "قد يغيّر وضع Edit صور أشخاص حقيقيين؛ وتطلب الشروط ألا يُخدع أحد بصور معدّلة لأشخاص حقيقيين، ولدى أحد نماذج التحرير FLUX.3 Image Klein ترخيص يسمح بالاستخدام التجاري لنتائجه تحت حد معيّن من الإيرادات فقط."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalSR مقابل البدائل",
        "content": [
          "مكبّرات الصور هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "LocalSR",
            "اختَرها عندما": "تريد تطبيقًا مجانيًا يختار لك نموذج تكبير بالذكاء الاصطناعي مع تطبيقات للهاتف",
            "السعر": "مجاني؛ AGPL-3.0 (سطح المكتب)"
          },
          {
            "الأداة": "[chaiNNer](/ar/power-local-llm/chainner-review)",
            "اختَرها عندما": "تريد محررًا قائمًا على العُقد يربط التكبير وخطوات أخرى في مسارات",
            "السعر": "مجاني؛ GPL-3.0"
          },
          {
            "الأداة": "[Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "اختَرها عندما": "تريد نموذج تكبير مفتوح المصدر تشغّله بنفسك",
            "السعر": "مجاني؛ BSD-3-Clause"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل LocalSR مجاني؟",
            "a": "نعم، بحسب الموقع: لا حساب ولا شيء يُدفع، ولا مشتريات داخل تطبيقات الهاتف. ونسخة سطح المكتب مفتوحة المصدر بترخيص AGPL-3.0، ويصفها المطوّر بأنها مشروع مجاني غير تجاري."
          },
          {
            "q": "هل يحتاج LocalSR إلى بطاقة رسومية؟",
            "a": "لا، بحسب الوثائق: يبدأ التنزيل القياسي على المعالج، ويستخدم Mac محرك Neural Engine ومعالج Apple الرسومي. وتُستخدم بطاقة رسومية مدعومة بعد تثبيت المحرك المطابق وهذا أسرع؛ ومع ذلك قد تستغرق الصور الكبيرة والفيديو الطويل ساعات."
          },
          {
            "q": "هل يمكنني استخدام نتائج LocalSR تجاريًا؟",
            "a": "تقول الشروط إن تراخيص النماذج التي ينزّلها LocalSR تسمح بالاستخدام التجاري لصورك ومقاطعك المعالَجة، مع نسب بعضها إلى مؤلفيها وحدّ للإيرادات في أحد نماذج التحرير، وإنك ما زلت بحاجة إلى حق استخدام الصور التي تفتحها. راجع ترخيص كل نموذج في التطبيق؛ وهذه ليست استشارة قانونية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب LocalSR من لديهم صور وفيديو صغيرة أو مليئة بالضوضاء أو قديمة ويريدون تكبيرًا بالذكاء الاصطناعي على حاسوبهم بدل خدمة سحابية، ويقبلون تطبيقًا تجريبيًا من صنع شخص واحد.",
          "التحفظات: نسخة سطح المكتب موسومة تجريبية، ومثبّتات Windows غير موقّعة برمجيًا، وقد يختلق التكبير تفاصيل في الوجوه والنصوص والأنماط الدقيقة، وقد يومض الفيديو، وقد تستغرق المهام الكبيرة ساعات، وبعض النماذج لها تراخيصها الخاصة، ولم يُجرَّب عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع LocalSR](https://localsr.com/) — نظرة عامة على المنتج والنماذج وتطبيق الهاتف.",
          "[التنزيل ومتطلبات النظام](https://localsr.com/download/) — المثبّتات والمنصات ومحركات الرسوميات.",
          "[الشروط والترخيص](https://localsr.com/terms/) — ترخيص AGPL-3.0 وتراخيص النماذج وشروط الاستخدام.",
          "[صفحة الخصوصية](https://localsr.com/privacy/) — اتصالات الشبكة الموثّقة والمسؤول.",
          "[مستودع GitHub وREADME](https://github.com/HerRei/local-upscale) — المصدر وبيان الترخيص والحدود.",
          "[إصدارات GitHub](https://github.com/HerRei/local-upscale/releases) — الإصدار v0.7.4-beta وتاريخ نشره."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة chaiNNer](/ar/power-local-llm/chainner-review) — أداة صور قائمة على العُقد مع تكبير بالذكاء الاصطناعي.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-ko.webp",
    "title": "LocalSR 리뷰: 내 컴퓨터에서 오프라인으로 실행되는 무료 오픈소스 AI 이미지·동영상 업스케일러",
    "seoTitle": "LocalSR 리뷰: 무료 오프라인 AI 이미지·동영상 업스케일러",
    "intro": "LocalSR은 내 컴퓨터에서 실행되는 신경망 모델로 사진과 동영상을 2배, 3배, 4배로 확대하고 노이즈, 흐림, 압축 손상을 정리하는 무료 데스크톱 앱입니다. 웹사이트에 따르면 업로드하지 않고, 계정이 필요 없으며, 광고도 없습니다. 데스크톱 앱은 AGPL-3.0 오픈소스이며 아직 베타로 표시되어 있습니다. iPhone과 Android용 작은 앱도 있습니다. 이 리뷰는 라이선스, 모델, 하드웨어, 개발자가 문서로 밝힌 네트워크 연결, 한계를 다룹니다.",
    "metaDescription": "LocalSR은 Mac, Windows, Linux에서 사진과 동영상을 다루는 무료 AGPL-3.0 AI 업스케일러이며 iPhone·Android 앱도 있습니다. 모델은 오프라인 실행. 다운로드, 개인정보, 한계를 확인했습니다.",
    "twitterDescription": "LocalSR 리뷰: Mac, Windows, Linux용 무료 오픈소스 AI 이미지·동영상 업스케일러로 오프라인 실행, 휴대폰 앱도 있습니다. 출처 확인 완료, 직접 테스트하지 않았습니다.",
    "audience": "작거나 손상된 사진과 동영상을 내 컴퓨터에서 AI로 키우고 싶은 사진가 등으로, 먼저 라이선스, 하드웨어, 다운로드, 개인정보에 관한 사실을 알아야 하는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localsr review",
    "targetKeywords": [
      "localsr 리뷰",
      "localsr ai 업스케일러",
      "오프라인 ai 이미지 업스케일러 오픈소스",
      "로컬 동영상 업스케일러 mac windows linux",
      "무료 ai 사진 업스케일 업로드 없음"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalSR은 macOS, Linux, Windows용 무료 오픈소스(AGPL-3.0) 데스크톱 앱으로, 내 컴퓨터에서 실행되는 AI 모델로 사진과 동영상을 업스케일하고 복원하며, iPhone과 Android용 작은 앱도 있습니다.** 웹사이트에 따르면 사진과 동영상은 업로드되지 않고 계정도 필요 없습니다. 데스크톱 앱은 사용자가 고를 때만 모델을 내려받고 그 뒤에는 오프라인으로 작동합니다. 베타(v0.7.4-beta)로 표시되어 있고, 만든 사람은 Hermes Reisner 한 명이며, 일부 모델에는 자체 라이선스가 있습니다. 이 리뷰는 웹사이트, 저장소, 릴리스 노트에 근거하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "LocalSR은 내 사진을 업로드하나요?",
        "answer": "아니요. 개인정보 페이지에 따르면 LocalSR은 사진이나 동영상을 절대 업로드하지 않으며, 휴대폰 앱은 네트워크 요청을 하지 않습니다. 데스크톱 앱은 페이지가 표로 정리한 연결을 하는데, 주로 업데이트 확인, 선택 사항인 익명 사용 집계, 사용자가 고른 앱, 엔진, 모델의 다운로드입니다.",
        "bullets": [
          "버전 0.7.0부터 AGPL-3.0 무료 오픈소스이며, 0.6.4까지의 버전과 휴대폰 앱은 MIT입니다.",
          "데스크톱: Apple 실리콘의 macOS 14 이상, Windows 10 또는 11, 64비트 Intel 또는 AMD의 Linux. 휴대폰: iPhone(iOS 27 이상)과 Android 10 이상.",
          "확인한 최신 데스크톱 버전: v0.7.4-beta, 2026년 12월 11일 공개."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "LocalSR 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-localsr"
      },
      {
        "label": "에디션과 AI",
        "anchor": "models-and-engines"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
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
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LocalSR은 내 컴퓨터에서 오프라인으로 실행되는 AI 모델로 사진과 동영상을 업스케일하고 복원하는 무료 오픈소스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "사진이나 동영상을 고르고 Quick 또는 Best를 선택하면, LocalSR이 내 프로세서나 그래픽 카드에서 신경망 모델로 확대하고 정리합니다. 모델은 고를 때 한 번 내려받으며 챗봇이 아닙니다."
          }
        ],
        "items": [
          "macOS, Windows, Linux용 무료 AGPL-3.0 데스크톱 앱이며 iPhone·Android 앱도 있습니다. 데스크톱 앱은 베타이고 만든 사람은 한 명입니다.",
          "사진과 동영상을 2배, 3배, 4배로 확대하고, 노이즈, 흐림, JPEG 열화를 정리하며, 색을 입히고 오래된 사진을 복원합니다. 모델은 내 하드웨어에서 실행됩니다.",
          "개발자에 따르면 계정도 업로드도 없습니다. 데스크톱 앱에는 업데이트, 하루 한 번 익명 집계, 모델 다운로드를 위한 문서화되고 켜고 끌 수 있는 연결이 있습니다.",
          "업스케일은 디테일을 재구성하므로 얼굴, 글자, 미세한 무늬는 선명해 보여도 실제 장면과 다를 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LocalSR 받기",
        "content": [
          "**내 시스템에 맞는 설치 파일 하나를 내려받고, 설정이 끝나면 LocalSR이 그래픽 카드에 맞는 엔진을 고르게 하세요.** 다운로드 페이지에는 Apple 실리콘 Mac용 .dmg(macOS 14 이상, Homebrew cask도 가능), Windows 10 또는 11용 .exe, 64비트 Linux용 AppImage 또는 .deb가 있습니다. 개발자에 따르면 Windows 설치 파일에는 코드 서명이 없어 처음 실행하기 전에 SmartScreen이 경고합니다. Windows와 Linux에서는 앱이 프로세서에서 시작하고, 더 빠른 NVIDIA, AMD, Intel 엔진을 두 번째 다운로드로 제안합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[localsr.com](https://localsr.com)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://localsr.com/download/)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://localsr.com/terms/)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://localsr.com/guide/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/HerRei/local-upscale)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/HerRei/local-upscale/releases)"
          }
        ],
        "note": "버전 0.7.0부터 데스크톱 앱은 GPU 런타임에 대한 추가 조건이 붙은 GNU Affero General Public License v3.0으로 라이선스됩니다. 0.6.4까지의 버전, 휴대폰 앱, Photoshop·Lightroom 플러그인은 MIT로 남습니다. 모델은 LocalSR에 포함되지 않으며 각 저작자의 라이선스를 따릅니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "LocalSR"
        ],
        "rows": [
          {
            "항목": "버전",
            "LocalSR": "v0.7.4-beta"
          },
          {
            "항목": "공개일",
            "LocalSR": "2026년 12월 11일"
          },
          {
            "항목": "최근 업데이트",
            "LocalSR": "데스크톱 최신 릴리스 2026년 12월 13일"
          },
          {
            "항목": "라이선스",
            "LocalSR": "AGPL-3.0(데스크톱, 0.7.0부터)"
          },
          {
            "항목": "플랫폼",
            "LocalSR": "macOS, Windows, Linux, iPhone, Android"
          },
          {
            "항목": "가격",
            "LocalSR": "무료"
          },
          {
            "항목": "개발자",
            "LocalSR": "Hermes Reisner"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localsr",
        "title": "LocalSR이 하는 일",
        "content": [
          "**LocalSR은 사진과 그림을 2배, 3배, 4배 또는 정확한 크기로 확대하며, 체크하면 먼저 손상을 정리합니다.** 웹사이트와 README에 따르면 노이즈, 흐림, JPEG 열화를 제거하고, 흑백 사진과 동영상에 색을 입히고, 먼지, 흠집, 덧칠한 물체를 메우고, 슬라이더로 결과와 원본을 비교하며, 원본의 타이밍, 회전, 오디오를 유지한 채 동영상을 프레임 단위로 개선할 수 있습니다.",
          "그 밖에 텍스트 지시로 사진을 바꾸는 Edit 모드, 작업 대기열, Lightroom Classic과 Photoshop 플러그인도 안내되어 있습니다. 휴대폰 앱은 내장 모델로 휴대폰에서 직접 사진을 4배 업스케일합니다."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "모델과 엔진",
        "content": [
          "**LocalSR은 41개의 특화된 신경망을 실행하며 그중 챗봇은 없습니다. 모델 페이지에 따르면 프롬프트를 받는 것은 Edit뿐입니다.** 데스크톱 앱에는 모델이 들어 있지 않으며, 각 모델은 고를 때 앱이 안내하는 출처에서 내려받고 SHA-256으로 고정된 뒤 오프라인으로 실행됩니다. Mac에서는 Neural Engine과 Apple GPU를 사용하고, Windows와 Linux에서는 설정 후 앱이 제안하는 CPU, CUDA, DirectML, ROCm 엔진이 더해집니다.",
          "PromptQuorum은 LocalSR을 설치하지 않았고 그것으로 모델을 실행하지도 않았습니다. 언어 모델 앱이 아니며, 이미지와 동영상용 로컬 AI 소프트웨어로 여기에 실었습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "데스크톱 플랫폼",
            "프로젝트의 설명": "macOS 14 이상(Apple 실리콘), Windows 10 또는 11(x86-64), Linux(x86-64, glibc 2.35 이상)"
          },
          {
            "항목": "엔진",
            "프로젝트의 설명": "Mac: Neural Engine, MPS, CPU. Windows: CPU, DirectML, CUDA. Linux: CPU, CUDA, ROCm"
          },
          {
            "항목": "NVIDIA CUDA",
            "프로젝트의 설명": "RTX 20 시리즈 이상, 드라이버 580 이상"
          },
          {
            "항목": "설치 용량",
            "프로젝트의 설명": "다운로드 페이지에 따르면 Mac에 설치한 뒤 약 1.2 GB"
          },
          {
            "항목": "휴대폰 앱",
            "프로젝트의 설명": "iPhone(iOS 27 이상)과 Android 10 이상, 모델 내장"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발자에 따르면 사진과 동영상은 업로드되지 않으며, 데스크톱 앱 자체의 연결은 개인정보 페이지의 표에 나와 있습니다.** 시작 시 업데이트 확인(끌 수 있음), 앱 버전·플랫폼·릴리스 채널의 하루 한 번 익명 집계(끌 수 있음), 사용자가 고른 업데이트·엔진·모델의 다운로드, 그리고 사용자가 직접 GitHub 이슈를 열지 않는 한 내 컴퓨터에만 저장되는 충돌 보고서입니다."
        ],
        "items": [
          "개인정보 페이지는 휴대폰 앱이 네트워크 요청을 하지 않는다고 하고, 개발자는 Android 앱에 인터넷 권한이 없다고 밝힙니다. PromptQuorum은 앱이나 그 트래픽을 확인하지 않았습니다.",
          "모델과 감지기는 앱이 안내하는 출처(저작자, GitHub, Hugging Face, Amazon S3, 얼굴 감지기는 Google)에서 내려받으며, 각 서버는 일반적인 다운로드 요청을 기록합니다.",
          "개발자의 업데이트 피드는 GitHub Pages에 있고, 익명 집계는 개발자가 운영하는 Mac mini로 갑니다. 페이지에 따르면 일별 합계만 보관하고 집계의 IP 주소나 해시는 보관하지 않습니다.",
          "Windows 설치 파일은 코드 서명이 없어 Windows가 알 수 없는 게시자라고 경고합니다. 개발자는 처음 실행하기 전에 체크섬을 비교하라고 권합니다.",
          "개인정보 페이지가 책임자로 밝힌 사람은 스위스 바젤의 Hermes Reisner이며, LocalSR은 한 사람이 만든 무료 비영리 프로젝트로 설명됩니다.",
          "Edit 모드는 실제 인물의 이미지를 바꿀 수 있습니다. 이용 약관은 편집한 실제 인물 이미지로 사람을 속이지 말라고 요청하며, 편집 모델 중 하나인 FLUX.3 Image Klein의 라이선스는 결과물의 상업적 사용을 일정 매출 미만으로 제한합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalSR과 대안 비교",
        "content": [
          "다음 이미지 업스케일러도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "LocalSR",
            "이럴 때 선택": "AI 업스케일 모델을 대신 골라 주는 무료 앱을 원하고 휴대폰 앱도 필요할 때",
            "가격": "무료, AGPL-3.0(데스크톱)"
          },
          {
            "도구": "[chaiNNer](/ko/power-local-llm/chainner-review)",
            "이럴 때 선택": "업스케일과 다른 단계를 이어 파이프라인으로 만드는 노드 기반 편집기를 원할 때",
            "가격": "무료, GPL-3.0"
          },
          {
            "도구": "[Real-ESRGAN](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "이럴 때 선택": "직접 실행하는 오픈소스 업스케일 모델을 원할 때",
            "가격": "무료, BSD-3-Clause"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LocalSR은 무료인가요?",
            "a": "네, 웹사이트에 따르면 계정도 결제도 없고 휴대폰 앱에 인앱 결제가 없습니다. 데스크톱 앱은 AGPL-3.0 오픈소스이며, 개발자는 무료 비영리 프로젝트라고 설명합니다."
          },
          {
            "q": "LocalSR에 그래픽 카드가 필요한가요?",
            "a": "아니요, 문서에 따르면 표준 다운로드는 프로세서에서 시작하고, Mac은 Neural Engine과 Apple GPU를 사용합니다. 지원되는 그래픽 카드는 해당 엔진을 설치하면 쓰이며 더 빠릅니다. 큰 이미지와 긴 동영상은 그래도 몇 시간 걸릴 수 있습니다."
          },
          {
            "q": "LocalSR 결과물을 상업적으로 써도 되나요?",
            "a": "약관에 따르면 LocalSR이 내려받는 모델의 라이선스는 처리한 사진과 동영상의 상업적 사용을 허용하며, 일부 모델은 출처 표시가 필요하고 편집 모델 하나에는 매출 상한이 있습니다. 또한 열어 본 이미지를 쓸 권리는 여전히 있어야 합니다. 각 모델의 라이선스는 앱에서 확인하세요. 이는 법률 자문이 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "LocalSR은 작거나 노이즈가 많거나 오래된 사진과 동영상을 클라우드 서비스가 아닌 내 컴퓨터에서 AI로 업스케일하고 싶고, 한 사람이 만든 베타 앱을 받아들일 수 있는 사용자에게 어울립니다.",
          "유의할 점: 데스크톱 앱은 베타로 표시되어 있고, Windows 설치 파일은 코드 서명이 없으며, 업스케일은 얼굴, 글자, 미세한 무늬에서 디테일을 만들어 낼 수 있고, 동영상은 깜빡일 수 있으며, 큰 작업은 몇 시간 걸릴 수 있고, 일부 모델에는 자체 라이선스가 있으며, 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LocalSR 웹사이트](https://localsr.com/) — 제품 개요, 모델, 휴대폰 앱.",
          "[다운로드와 시스템 요구 사항](https://localsr.com/download/) — 설치 파일, 플랫폼, 그래픽 엔진.",
          "[약관과 라이선스](https://localsr.com/terms/) — AGPL-3.0 라이선스, 모델 라이선스, 이용 약관.",
          "[개인정보 페이지](https://localsr.com/privacy/) — 문서화된 네트워크 연결과 책임자.",
          "[GitHub 저장소와 README](https://github.com/HerRei/local-upscale) — 소스, 라이선스 표기, 한계.",
          "[GitHub 릴리스](https://github.com/HerRei/local-upscale/releases) — 버전 v0.7.4-beta와 공개일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[chaiNNer 리뷰](/ko/power-local-llm/chainner-review) — AI 업스케일을 갖춘 노드 기반 이미지 도구.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
