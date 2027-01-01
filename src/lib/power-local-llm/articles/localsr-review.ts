// LocalSR Review: free open-source AI image and video upscaler that runs offline on your computer
// Slug: localsr-review
// Facts read 2026-12-22 from localsr.com (home, download, models, privacy, terms and licence, release notes, help, mobile page) and github.com/HerRei/local-upscale (README, LICENSE statement, GitHub API, releases v0.7.4-beta to v0.6.3-beta and mobile-v1.1.0, commits), App Store lookup (LocalSR: AI Image Upscaler). Re-read 2027-01-01 (releases up to v0.8.3-beta, README, download, guide, privacy, known limitations). v0.8.4-beta release notes and assets read 2027-01-01. Not hands-on tested.
// Stale-project warning is OFF (desktop release v0.8.4-beta on 2027-01-01, read on the GitHub releases page the same day). HQ flag CH: the privacy page names "Hermes Reisner, Basel, Switzerland" as the responsible party. Star count not typed (tile only). Not an LLM chat app: image upscaling networks, so no platform roundup.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-en.webp",
    "title": "LocalSR Review: Free Open-Source AI Image and Video Upscaler That Runs Offline on Your Computer",
    "seoTitle": "LocalSR Review: Free Offline AI Image and Video Upscaler",
    "intro": "LocalSR is a free desktop app that enlarges photos and video 2x, 3x or 4x and cleans up noise, blur and compression damage with neural-network models that run on your own computer. According to its website it never uploads your photos or videos, needs no account and shows no ads; the desktop app is open source under AGPL-3.0 and is still labelled beta. There is also a small phone app for iPhone and Android. This review covers the licence, the models, the hardware, the network connections the maker documents and the limits.",
    "metaDescription": "LocalSR Review: a free AGPL-3.0 upscaler for photos and video that runs its models on your own computer. Setup, hardware, privacy and alternatives.",
    "twitterDescription": "LocalSR review: free open-source AI image and video upscaler for Mac, Windows and Linux that runs offline on your own computer, with phone apps.",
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
    "leadAnswerBlock": "**LocalSR upscales and restores your photos and video on your own computer, free: no account, no upload, and models that keep working offline once downloaded.** It is an open-source (AGPL-3.0) desktop app for macOS, Windows and Linux by Hermes Reisner, with a small phone app for iPhone and Android. The current release, v0.8.4-beta, is labelled beta, and some models carry their own licences.",
    "quickAnswerTop": {
      "en": {
        "question": "Does LocalSR upload my photos?",
        "answer": "No, according to its privacy page: LocalSR never uploads your photos or videos, and the phone app makes no network requests. The desktop app makes the connections the page lists in a table, mainly an update check, an optional anonymous usage count, and downloads of the app, engines and models that you choose.",
        "bullets": [
          "Free and open source under AGPL-3.0 from version 0.7.0; versions up to 0.6.4 and the phone app are under MIT.",
          "Desktop: macOS 14+ (Apple silicon; Intel Macs get a processor-only Labs build), Windows 10 or 11 and 64-bit x86 Linux; phone: iPhone (iOS 27 or later) and Android 10 or later.",
          "Latest desktop release: v0.8.4-beta, published on 1 January 2027."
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
        "label": "How to Set Up LocalSR",
        "anchor": "setup"
      },
      {
        "label": "Editions and AI",
        "anchor": "models-and-engines"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested LocalSR. This review rests on the website, the repository and the release notes."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get LocalSR",
        "content": [
          "**Download one installer for your system and let LocalSR offer the engine for your graphics card after setup.** The [download page](https://localsr.com/download/) offers a .dmg for Apple silicon Macs (also through Homebrew), a Labs .dmg for Intel Macs, an .exe for Windows 10 or 11 and an AppImage or .deb for 64-bit Linux; the Windows installers are not code-signed, so SmartScreen warns before the first start."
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
            "LocalSR": "v0.8.4-beta"
          },
          {
            "Attribute": "Released",
            "LocalSR": "1 January 2027"
          },
          {
            "Attribute": "Last updated",
            "LocalSR": "Latest desktop release 1 January 2027"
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
      "setup": {
        "id": "setup",
        "title": "How to Set Up LocalSR",
        "content": [
          "**The order follows the project’s guide.**"
        ],
        "numberedItems": [
          "Download the file for your system from the [download page](https://localsr.com/download/).",
          "Mac: open the DMG and drag LocalSR to Applications. Windows: run the installer and choose More info, then Run anyway, if SmartScreen warns. Linux: make the AppImage executable, or install the .deb.",
          "In the short first-run setup, switch the update check, anonymous count and crash reports on or off.",
          "On Windows or Linux, accept the graphics engine offered for your card.",
          "Drop a photo onto the preview, keep Upscale & restore and Quick, and press start; the model downloads on first use.",
          "Compare with the slider, then open the saved file, on your Desktop unless you chose another folder."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Models and Engines",
        "content": [
          "**LocalSR offers 55 specialised neural networks, each for one job, according to its website.** The desktop app bundles no model: each one downloads when you choose it, showing size, licence and source first, and then runs offline. On a Mac it uses the Neural Engine and the Apple GPU; Windows and Linux add engines the app offers after setup.",
          "It is not a language-model app: it is listed here as local AI software for images and video."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Desktop platforms",
            "What the project says": "macOS 14+ (Apple silicon; Intel as Labs build), Windows 10 or 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Item": "Engines",
            "What the project says": "Mac: Neural Engine, MPS and CPU; Windows: CPU, DirectML, CUDA; Linux: CPU, CUDA, ROCm; Intel: DirectML or OpenVINO"
          },
          {
            "Item": "NVIDIA CUDA",
            "What the project says": "GTX 16 or RTX 20 series or newer, driver 580+"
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
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Old family photo:** paint over dust and scratches, then upscale with the Best preset.",
          "**Small web image:** pick the Web image (JPEG) workflow to clean compression damage and enlarge.",
          "**Video clip:** tick the fixes you want and let it run frame by frame with source timing and audio kept."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Trusting every detail.** Faces, text and fine patterns can look sharp and still be wrong, most at 4× ([known limitations](https://github.com/HerRei/local-upscale/blob/main/KNOWN_LIMITATIONS.md)); keep your originals.",
          "**Source image too large.** A photo or video frame can have at most about 179 megapixels, and a 4× result has 16 times as many pixels.",
          "**Phone videos fail on Linux.** H.264, HEVC and AAC need an FFmpeg you install yourself.",
          "**Cancelling a first run with ROCm.** Some models compile GPU kernels for several minutes the first time."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Your photos and videos are not uploaded according to the maker, and the desktop app's own connections are listed in a table on its privacy page.** They are an update check at start-up (can be switched off), an anonymous daily count of app version, platform and release channel (can be switched off), downloads of updates, engines and models you choose, and crash reports that are only stored on your computer unless you open a GitHub issue yourself. From 0.8.0 there is also an optional public benchmark leaderboard, contacted only after you click to load it or choose to share a result."
        ],
        "items": [
          "The privacy page says the phone app makes no network requests, and the maker says the Android app does not hold the internet permission.",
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
          "Keep in mind: the desktop app is labelled beta, the Windows installers are not code-signed, upscaling can invent detail, video can flicker and take hours, and some models carry their own licences."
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
          "[GitHub releases](https://github.com/HerRei/local-upscale/releases) — version v0.8.4-beta and its release date."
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
    },
    "originalSource": "https://localsr.com",
    "nugget": {
      "angle": "free offline AI image and video upscaler",
      "fact": "The README says there is no account, images and videos are never uploaded, and once models are downloaded LocalSR works offline.",
      "sourceUrl": "https://github.com/HerRei/local-upscale#what-leaves-your-computer",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-de.webp",
    "title": "LocalSR Review: Kostenloser Open-Source-KI-Upscaler für Bilder und Videos, der offline auf Ihrem Computer läuft",
    "seoTitle": "LocalSR Review: Gratis KI-Upscaler für Bild und Video",
    "intro": "LocalSR ist eine kostenlose Desktop-App, die Fotos und Videos um das Zwei-, Drei- oder Vierfache vergrößert und Rauschen, Unschärfe und Kompressionsschäden mit neuronalen Modellen bereinigt, die auf Ihrem eigenen Computer laufen. Laut Website lädt sie weder Fotos noch Videos hoch, braucht kein Konto und zeigt keine Werbung; die Desktop-App ist Open Source unter AGPL-3.0 und noch als Beta gekennzeichnet. Dazu gibt es eine kleine Handy-App für iPhone und Android. Diese Einschätzung behandelt Lizenz, Modelle, Hardware, die vom Entwickler dokumentierten Netzwerkverbindungen und die Grenzen.",
    "metaDescription": "LocalSR Review: kostenloser AGPL-3.0-Upscaler für Fotos und Videos, dessen Modelle auf dem eigenen Rechner laufen. Setup, Hardware, Datenschutz.",
    "twitterDescription": "LocalSR Review: kostenloser Open-Source-KI-Upscaler für Bild und Video auf Mac, Windows und Linux, offline auf dem eigenen Rechner, mit Handy-Apps.",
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
    "leadAnswerBlock": "**LocalSR vergrößert und restauriert Fotos und Videos kostenlos auf Ihrem eigenen Rechner: ohne Konto, ohne Upload, und heruntergeladene Modelle arbeiten offline weiter.** Es ist eine quelloffene Desktop-App (AGPL-3.0) für macOS, Windows und Linux von Hermes Reisner, mit einer kleinen Handy-App für iPhone und Android. Die aktuelle Version v0.8.4-beta ist als Beta gekennzeichnet, und manche Modelle haben eigene Lizenzen.",
    "quickAnswerTop": {
      "de": {
        "question": "Lädt LocalSR meine Fotos hoch?",
        "answer": "Nein, laut Datenschutzseite: LocalSR lädt Ihre Fotos und Videos nie hoch, und die Handy-App stellt keine Netzwerkanfragen. Die Desktop-App baut die Verbindungen auf, die die Seite in einer Tabelle auflistet, vor allem eine Update-Prüfung, eine optionale anonyme Nutzungszählung und Downloads von App, Engines und Modellen, die Sie auswählen.",
        "bullets": [
          "Kostenlos und Open Source unter AGPL-3.0 ab Version 0.7.0; Versionen bis 0.6.4 und die Handy-App stehen unter MIT.",
          "Desktop: macOS 14+ (Apple Silicon; Intel-Macs erhalten einen reinen Prozessor-Build aus den Labs), Windows 10 oder 11 und 64-Bit-x86-Linux; Handy: iPhone (iOS 27 oder neuer) und Android 10 oder neuer.",
          "Neueste Desktop-Version: v0.8.4-beta, veröffentlicht am 1. Januar 2027."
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
        "label": "LocalSR einrichten",
        "anchor": "setup"
      },
      {
        "label": "Editionen und KI",
        "anchor": "models-and-engines"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat LocalSR nicht selbst getestet. Diese Einschätzung beruht auf Website, Repository und Release-Notes."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LocalSR bekommen",
        "content": [
          "**Laden Sie einen Installer für Ihr System und lassen Sie sich nach dem Setup die passende Grafik-Engine anbieten.** Die [Download-Seite](https://localsr.com/download/) bietet eine .dmg für Apple-Silicon-Macs (auch über Homebrew), eine Labs-.dmg für Intel-Macs, eine .exe für Windows 10 oder 11 und ein AppImage oder .deb für 64-Bit-Linux; die Windows-Installer sind nicht codesigniert, SmartScreen warnt daher vor dem ersten Start."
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
            "LocalSR": "v0.8.4-beta"
          },
          {
            "Merkmal": "Veröffentlicht",
            "LocalSR": "1. Januar 2027"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "LocalSR": "Letzte Desktop-Version 1. Januar 2027"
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
      "setup": {
        "id": "setup",
        "title": "LocalSR einrichten",
        "content": [
          "**Die Reihenfolge folgt der Anleitung des Projekts.**"
        ],
        "numberedItems": [
          "Laden Sie die Datei für Ihr System von der [Download-Seite](https://localsr.com/download/).",
          "Mac: DMG öffnen und LocalSR in Programme ziehen. Windows: Installer starten und bei SmartScreen-Warnung „Weitere Informationen“, dann „Trotzdem ausführen“ wählen. Linux: AppImage ausführbar machen oder das .deb installieren.",
          "Schalten Sie im kurzen Ersteinrichtungs-Dialog Update-Prüfung, anonyme Zählung und Absturzberichte ein oder aus.",
          "Nehmen Sie unter Windows oder Linux die angebotene Grafik-Engine an.",
          "Ziehen Sie ein Foto auf die Vorschau, lassen Sie „Upscale & restore“ und „Quick“ und starten Sie; das Modell lädt beim ersten Mal.",
          "Vergleichen Sie mit dem Schieberegler und öffnen Sie die gespeicherte Datei, standardmäßig auf dem Schreibtisch."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Modelle und Engines",
        "content": [
          "**LocalSR bietet laut Website 55 spezialisierte neuronale Netze, jedes für eine Aufgabe.** Die Desktop-App enthält kein Modell: Jedes wird bei Auswahl geladen, mit vorheriger Anzeige von Größe, Lizenz und Quelle, und läuft dann offline. Auf dem Mac nutzt sie Neural Engine und Apple-GPU; unter Windows und Linux bietet die App nach dem Setup weitere Engines an.",
          "Es ist keine Sprachmodell-App: Sie steht hier als lokale KI-Software für Bild und Video."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "Desktop-Plattformen",
            "Laut Projekt": "macOS 14+ (Apple Silicon; Intel als Labs-Build), Windows 10 oder 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Punkt": "Engines",
            "Laut Projekt": "Mac: Neural Engine, MPS und CPU; Windows: CPU, DirectML, CUDA; Linux: CPU, CUDA, ROCm; Intel: DirectML oder OpenVINO"
          },
          {
            "Punkt": "NVIDIA CUDA",
            "Laut Projekt": "GTX 16 oder RTX 20 und neuer, Treiber 580+"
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
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Altes Familienfoto:** Staub und Kratzer übermalen, dann mit der Stufe „Best“ vergrößern.",
          "**Kleines Webbild:** Workflow „Web image (JPEG)“ wählen, um Kompressionsschäden zu entfernen und zu vergrößern.",
          "**Videoclip:** Gewünschte Korrekturen anhaken; Bild für Bild verarbeitet, Timing und Ton bleiben erhalten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Jedem Detail vertrauen.** Gesichter, Text und feine Muster können scharf und dennoch falsch sein, vor allem bei 4× ([bekannte Grenzen](https://github.com/HerRei/local-upscale/blob/main/KNOWN_LIMITATIONS.md)); Originale behalten.",
          "**Zu große Ausgangsdatei.** Ein Foto oder Einzelbild darf höchstens rund 179 Megapixel haben, ein 4×-Ergebnis hat 16-mal so viele Pixel.",
          "**Handyvideos scheitern unter Linux.** H.264, HEVC und AAC brauchen ein selbst installiertes FFmpeg.",
          "**Ersten ROCm-Lauf abbrechen.** Manche Modelle kompilieren beim ersten Mal mehrere Minuten lang GPU-Kernel."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Ihre Fotos und Videos werden laut Entwickler nicht hochgeladen, und die eigenen Verbindungen der Desktop-App stehen in einer Tabelle auf der Datenschutzseite.** Es sind eine Update-Prüfung beim Start (abschaltbar), eine anonyme Tageszählung von App-Version, Plattform und Release-Kanal (abschaltbar), Downloads von Updates, Engines und Modellen, die Sie auswählen, und Absturzberichte, die nur auf Ihrem Computer gespeichert werden, sofern Sie nicht selbst ein GitHub-Issue öffnen. Ab 0.8.0 gibt es zusätzlich eine optionale öffentliche Benchmark-Bestenliste, die erst nach Ihrem Klick zum Laden oder Teilen kontaktiert wird."
        ],
        "items": [
          "Die Datenschutzseite sagt, die Handy-App stelle keine Netzwerkanfragen, und laut Entwickler besitzt die Android-App keine Internetberechtigung.",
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
          "Beachten: Die Desktop-App ist als Beta gekennzeichnet, die Windows-Installer sind nicht codesigniert, Upscaling kann Details erfinden, Video kann flackern und Stunden dauern, und manche Modelle haben eigene Lizenzen."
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
          "[GitHub-Releases](https://github.com/HerRei/local-upscale/releases) — Version v0.8.4-beta und Datum."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[chaiNNer Review](/de/power-local-llm/chainner-review) — ein knotenbasiertes Bildwerkzeug mit KI-Hochskalierung.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-es.webp",
    "title": "LocalSR Review: escalador de imágenes y vídeo con IA gratuito y de código abierto que funciona sin conexión en tu ordenador",
    "seoTitle": "LocalSR Review: escalador de foto y vídeo sin conexión",
    "intro": "LocalSR es una app de escritorio gratuita que amplía fotos y vídeo 2x, 3x o 4x y limpia ruido, desenfoque y daños de compresión con modelos de redes neuronales que se ejecutan en tu propio ordenador. Según su web no sube tus fotos ni vídeos, no necesita cuenta y no muestra anuncios; la app de escritorio es de código abierto bajo AGPL-3.0 y sigue marcada como beta. También hay una pequeña app para iPhone y Android. Esta reseña cubre la licencia, los modelos, el hardware, las conexiones de red que documenta el autor y los límites.",
    "metaDescription": "LocalSR Review: escalador AGPL-3.0 gratis de fotos y vídeo, con modelos que se ejecutan en tu ordenador. Instalación, hardware, privacidad y alternativas.",
    "twitterDescription": "LocalSR Review: escalador de imagen y vídeo con IA, gratis y de código abierto para Mac, Windows y Linux, sin conexión en tu equipo y con apps móviles.",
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
    "leadAnswerBlock": "**LocalSR amplía y restaura tus fotos y vídeos gratis en tu propio ordenador: sin cuenta, sin subidas, y los modelos ya descargados siguen funcionando sin conexión.** Es una aplicación de escritorio de código abierto (AGPL-3.0) para macOS, Windows y Linux, creada por Hermes Reisner, con una pequeña app para iPhone y Android. La versión actual, v0.8.4-beta, figura como beta y algunos modelos tienen licencias propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿LocalSR sube mis fotos?",
        "answer": "No, según su página de privacidad: LocalSR nunca sube tus fotos ni vídeos, y la app móvil no hace solicitudes de red. La app de escritorio hace las conexiones que la página enumera en una tabla, sobre todo una comprobación de actualizaciones, un recuento anónimo de uso opcional y descargas de la app, de motores y de modelos que eliges.",
        "bullets": [
          "Gratis y de código abierto bajo AGPL-3.0 desde la versión 0.7.0; las versiones hasta la 0.6.4 y la app móvil están bajo MIT.",
          "Escritorio: macOS 14+ (Apple silicon; los Mac Intel reciben una versión Labs solo de procesador), Windows 10 u 11 y Linux x86 de 64 bits; móvil: iPhone (iOS 27 o posterior) y Android 10 o posterior.",
          "Última versión de escritorio: v0.8.4-beta, publicada el 1 de enero de 2027."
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
        "label": "Cómo instalar LocalSR",
        "anchor": "setup"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "models-and-engines"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores habituales",
        "anchor": "common-mistakes"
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
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado LocalSR de forma práctica. Esta reseña se basa en la web, el repositorio y las notas de versión."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir LocalSR",
        "content": [
          "**Descarga un instalador para tu sistema y LocalSR te ofrecerá después el motor adecuado para tu gráfica.** La [página de descargas](https://localsr.com/download/) ofrece un .dmg para Mac con Apple silicon (también por Homebrew), un .dmg Labs para Mac Intel, un .exe para Windows 10 u 11 y un AppImage o .deb para Linux de 64 bits; los instaladores de Windows no están firmados, así que SmartScreen avisa antes del primer inicio."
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
            "LocalSR": "v0.8.4-beta"
          },
          {
            "Atributo": "Publicada",
            "LocalSR": "1 de enero de 2027"
          },
          {
            "Atributo": "Última actualización",
            "LocalSR": "Última versión de escritorio 1 de enero de 2027"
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
      "setup": {
        "id": "setup",
        "title": "Cómo instalar LocalSR",
        "content": [
          "**El orden sigue la guía del proyecto.**"
        ],
        "numberedItems": [
          "Descarga el archivo de tu sistema en la [página de descargas](https://localsr.com/download/).",
          "Mac: abre el DMG y arrastra LocalSR a Aplicaciones. Windows: ejecuta el instalador y, si SmartScreen avisa, elige «Más información» y «Ejecutar de todas formas». Linux: haz ejecutable el AppImage o instala el .deb.",
          "En la breve configuración inicial, activa o no la búsqueda de actualizaciones, el recuento anónimo y los informes de fallos.",
          "En Windows o Linux, acepta el motor gráfico que se ofrece para tu tarjeta.",
          "Arrastra una foto a la vista previa, deja «Upscale & restore» y «Quick» e inicia; el modelo se descarga la primera vez.",
          "Compara con el control deslizante y abre el archivo guardado, en el Escritorio si no elegiste otra carpeta."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Modelos y motores",
        "content": [
          "**Según su web, LocalSR ofrece 55 redes neuronales especializadas, cada una para una tarea.** La aplicación de escritorio no incluye ningún modelo: cada uno se descarga cuando lo eliges, mostrando antes tamaño, licencia y origen, y luego funciona sin conexión. En Mac usa el Neural Engine y la GPU de Apple; en Windows y Linux ofrece otros motores tras la instalación.",
          "No es una aplicación de modelos de lenguaje: figura aquí como software de IA local para imagen y vídeo."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Plataformas de escritorio",
            "Qué dice el proyecto": "macOS 14+ (Apple silicon; Intel como versión Labs), Windows 10 u 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Elemento": "Motores",
            "Qué dice el proyecto": "Mac: Neural Engine, MPS y CPU; Windows: CPU, DirectML, CUDA; Linux: CPU, CUDA, ROCm; Intel: DirectML u OpenVINO"
          },
          {
            "Elemento": "NVIDIA CUDA",
            "Qué dice el proyecto": "GTX 16 o RTX 20 o posterior, controlador 580+"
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
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Foto familiar antigua:** pinta sobre el polvo y los arañazos y amplía con «Best».",
          "**Imagen web pequeña:** elige el flujo «Web image (JPEG)» para limpiar la compresión y ampliar.",
          "**Clip de vídeo:** marca las correcciones; procesa fotograma a fotograma conservando ritmo y audio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Fiarse de cada detalle.** Caras, texto y patrones finos pueden verse nítidos y ser erróneos, sobre todo a 4× ([límites conocidos](https://github.com/HerRei/local-upscale/blob/main/KNOWN_LIMITATIONS.md)); conserva los originales.",
          "**Archivo de origen demasiado grande.** Una foto o fotograma admite como máximo unos 179 megapíxeles, y un resultado 4× tiene 16 veces más píxeles.",
          "**Vídeos del móvil que fallan en Linux.** H.264, HEVC y AAC necesitan un FFmpeg instalado por ti.",
          "**Cancelar la primera ejecución con ROCm.** Algunos modelos compilan kernels de GPU durante varios minutos la primera vez."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Tus fotos y vídeos no se suben según el autor, y las conexiones propias de la app de escritorio figuran en una tabla de su página de privacidad.** Son una comprobación de actualizaciones al arrancar (se puede desactivar), un recuento diario anónimo de versión de la app, plataforma y canal de versión (se puede desactivar), descargas de actualizaciones, motores y modelos que eliges, e informes de fallos que solo se guardan en tu ordenador salvo que abras tú mismo una incidencia en GitHub. Desde la 0.8.0 hay además una clasificación pública de benchmarks opcional, que solo se contacta cuando pulsas para cargarla o compartir un resultado."
        ],
        "items": [
          "La página de privacidad dice que la app móvil no hace solicitudes de red, y el autor dice que la app de Android no tiene el permiso de internet.",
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
          "Ten en cuenta: la app figura como beta, los instaladores de Windows no están firmados, el escalado puede inventar detalle, el vídeo puede parpadear y tardar horas, y algunos modelos tienen licencias propias."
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
          "[Versiones en GitHub](https://github.com/HerRei/local-upscale/releases) — versión v0.8.4-beta y fecha."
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-fr.webp",
    "title": "LocalSR Review : upscaler d’images et de vidéos par IA gratuit et open source qui fonctionne hors ligne sur votre ordinateur",
    "seoTitle": "LocalSR Review : upscaler IA d’images et vidéos hors ligne",
    "intro": "LocalSR est une appli de bureau gratuite qui agrandit photos et vidéos de 2x, 3x ou 4x et nettoie bruit, flou et dégâts de compression avec des modèles de réseaux de neurones exécutés sur votre propre ordinateur. Selon son site, elle n’envoie ni vos photos ni vos vidéos, n’exige aucun compte et n’affiche aucune publicité ; l’appli de bureau est open source sous AGPL-3.0 et reste signalée comme bêta. Il existe aussi une petite appli pour iPhone et Android. Cet avis couvre la licence, les modèles, le matériel, les connexions réseau documentées par l’auteur et les limites.",
    "metaDescription": "LocalSR Review : upscaler AGPL-3.0 gratuit pour photos et vidéos, avec des modèles exécutés sur votre ordinateur. Installation, matériel, confidentialité.",
    "twitterDescription": "LocalSR Review : upscaler IA open source et gratuit pour images et vidéos sur Mac, Windows et Linux, hors ligne sur votre machine, avec apps mobiles.",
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
    "leadAnswerBlock": "**LocalSR agrandit et restaure vos photos et vidéos gratuitement sur votre propre ordinateur : sans compte, sans envoi, et les modèles téléchargés fonctionnent ensuite hors ligne.** C’est une application de bureau open source (AGPL-3.0) pour macOS, Windows et Linux, créée par Hermes Reisner, avec une petite application mobile pour iPhone et Android. La version actuelle, v0.8.4-beta, est marquée bêta et certains modèles ont leurs propres licences.",
    "quickAnswerTop": {
      "fr": {
        "question": "LocalSR envoie-t-il mes photos ?",
        "answer": "Non, selon sa page de confidentialité : LocalSR n’envoie jamais vos photos ni vos vidéos, et l’appli mobile ne fait aucune requête réseau. L’appli de bureau établit les connexions que la page liste dans un tableau, surtout une vérification des mises à jour, un comptage anonyme d’usage facultatif et des téléchargements de l’appli, de moteurs et de modèles que vous choisissez.",
        "bullets": [
          "Gratuit et open source sous AGPL-3.0 depuis la version 0.7.0 ; les versions jusqu’à 0.6.4 et l’appli mobile sont sous MIT.",
          "Bureau : macOS 14+ (Apple silicon ; les Mac Intel reçoivent une version Labs sur processeur seul), Windows 10 ou 11 et Linux x86 64 bits ; mobile : iPhone (iOS 27 ou plus) et Android 10 ou plus.",
          "Dernière version de bureau : v0.8.4-beta, publiée le 1er janvier 2027."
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
        "label": "Installer LocalSR",
        "anchor": "setup"
      },
      {
        "label": "Éditions et IA",
        "anchor": "models-and-engines"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé LocalSR en conditions réelles. Cet avis repose sur le site, le dépôt et les notes de version."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir LocalSR",
        "content": [
          "**Téléchargez un installateur pour votre système et LocalSR propose ensuite le moteur adapté à votre carte graphique.** La [page de téléchargement](https://localsr.com/download/) offre un .dmg pour Mac Apple silicon (aussi via Homebrew), un .dmg Labs pour Mac Intel, un .exe pour Windows 10 ou 11 et un AppImage ou .deb pour Linux 64 bits ; les installateurs Windows ne sont pas signés, SmartScreen avertit donc au premier lancement."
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
            "LocalSR": "v0.8.4-beta"
          },
          {
            "Critère": "Publiée le",
            "LocalSR": "1er janvier 2027"
          },
          {
            "Critère": "Dernière mise à jour",
            "LocalSR": "Dernière version de bureau 1er janvier 2027"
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
      "setup": {
        "id": "setup",
        "title": "Installer LocalSR",
        "content": [
          "**L’ordre suit le guide du projet.**"
        ],
        "numberedItems": [
          "Téléchargez le fichier de votre système sur la [page de téléchargement](https://localsr.com/download/).",
          "Mac : ouvrez le DMG et glissez LocalSR dans Applications. Windows : lancez l’installateur et, si SmartScreen avertit, choisissez « Informations complémentaires » puis « Exécuter quand même ». Linux : rendez l’AppImage exécutable ou installez le .deb.",
          "Dans la courte configuration initiale, activez ou non la recherche de mises à jour, le comptage anonyme et les rapports de plantage.",
          "Sous Windows ou Linux, acceptez le moteur graphique proposé pour votre carte.",
          "Déposez une photo sur l’aperçu, gardez « Upscale & restore » et « Quick », puis lancez ; le modèle se télécharge au premier usage.",
          "Comparez avec le curseur, puis ouvrez le fichier enregistré, sur le Bureau par défaut."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Modèles et moteurs",
        "content": [
          "**Selon son site, LocalSR propose 55 réseaux de neurones spécialisés, chacun pour une tâche.** L’application de bureau n’embarque aucun modèle : chacun se télécharge quand vous le choisissez, avec taille, licence et source affichées d’abord, puis fonctionne hors ligne. Sur Mac, elle utilise le Neural Engine et le GPU Apple ; sous Windows et Linux, elle propose d’autres moteurs après l’installation.",
          "Ce n’est pas une application de modèle de langage : elle figure ici comme logiciel d’IA locale pour l’image et la vidéo."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Plateformes de bureau",
            "Selon le projet": "macOS 14+ (Apple silicon ; Intel en version Labs), Windows 10 ou 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Élément": "Moteurs",
            "Selon le projet": "Mac : Neural Engine, MPS et CPU ; Windows : CPU, DirectML, CUDA ; Linux : CPU, CUDA, ROCm ; Intel : DirectML ou OpenVINO"
          },
          {
            "Élément": "NVIDIA CUDA",
            "Selon le projet": "GTX 16 ou RTX 20 ou plus, pilote 580+"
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Vieille photo de famille :** peignez sur les poussières et rayures, puis agrandissez en qualité « Best ».",
          "**Petite image web :** choisissez le workflow « Web image (JPEG) » pour nettoyer la compression et agrandir.",
          "**Clip vidéo :** cochez les corrections voulues ; traitement image par image, synchronisation et son conservés."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Croire chaque détail.** Visages, texte et motifs fins peuvent être nets mais faux, surtout en 4× ([limites connues](https://github.com/HerRei/local-upscale/blob/main/KNOWN_LIMITATIONS.md)) ; gardez les originaux.",
          "**Fichier source trop grand.** Une photo ou une image vidéo ne dépasse pas environ 179 mégapixels, et un résultat 4× compte 16 fois plus de pixels.",
          "**Vidéos de téléphone en échec sous Linux.** H.264, HEVC et AAC exigent un FFmpeg installé par vous.",
          "**Annuler un premier lancement ROCm.** Certains modèles compilent des noyaux GPU pendant plusieurs minutes la première fois."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Vos photos et vidéos ne sont pas envoyées selon l’auteur, et les connexions propres à l’appli de bureau sont listées dans un tableau de sa page de confidentialité.** Ce sont une vérification des mises à jour au démarrage (désactivable), un comptage quotidien anonyme de la version, de la plateforme et du canal de version (désactivable), des téléchargements de mises à jour, de moteurs et de modèles que vous choisissez, et des rapports de plantage qui ne restent que sur votre ordinateur sauf si vous ouvrez vous-même un ticket GitHub. Depuis la 0.8.0, un classement public de benchmarks, facultatif, n’est contacté qu’après votre clic pour le charger ou partager un résultat."
        ],
        "items": [
          "La page de confidentialité indique que l’appli mobile ne fait aucune requête réseau, et l’auteur indique que l’appli Android n’a pas la permission internet.",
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
          "À garder en tête : l’application est marquée bêta, les installateurs Windows ne sont pas signés, l’agrandissement peut inventer des détails, la vidéo peut scintiller et durer des heures, et certains modèles ont leurs propres licences."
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
          "[Versions GitHub](https://github.com/HerRei/local-upscale/releases) — version v0.8.4-beta et date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[chaiNNer Review](/fr/power-local-llm/chainner-review) — un outil d’image à nœuds avec upscaling par IA.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-ja.webp",
    "title": "LocalSRレビュー：パソコン上でオフライン動作する無料のオープンソースAI画像・動画アップスケーラー",
    "seoTitle": "LocalSRレビュー：オフラインで使える無料AI拡大ソフト",
    "intro": "LocalSRは、自分のパソコン上で動くニューラルネットワークのモデルで、写真や動画を2倍、3倍、4倍に拡大し、ノイズ、ぼけ、圧縮劣化を整える無料のデスクトップアプリです。公式サイトによると、写真や動画はアップロードせず、アカウントも不要で、広告も表示しません。デスクトップ版はAGPL-3.0のオープンソースで、現在もベータ版と表記されています。iPhoneとAndroid向けの小さなアプリもあります。このレビューでは、ライセンス、モデル、ハードウェア、作者が文書化しているネットワーク接続、制約を扱います。",
    "metaDescription": "LocalSRレビュー：写真と動画を自分のPCで拡大・修復できる無料のAGPL-3.0アップスケーラー。導入手順、必要な環境、プライバシー、代替ソフトを解説。",
    "twitterDescription": "LocalSRレビュー：Mac、Windows、Linuxで自分のPC上でオフライン動作する無料のオープンソースAI画像・動画アップスケーラー。スマホアプリもあります。",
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
    "leadAnswerBlock": "**LocalSRは、写真や動画を自分のPCで無料で拡大・修復します。アカウント不要でアップロードもなく、ダウンロード済みのモデルはオフラインで使い続けられます。** Hermes Reisner氏によるmacOS、Windows、Linux向けのオープンソース（AGPL-3.0）デスクトップアプリで、iPhoneとAndroid向けの小さなアプリもあります。現行版v0.8.4-betaはベータ表記で、一部のモデルには独自ライセンスがあります。",
    "quickAnswerTop": {
      "ja": {
        "question": "LocalSRは写真をアップロードしますか？",
        "answer": "いいえ。プライバシーのページによると、LocalSRは写真や動画を一切アップロードせず、スマホアプリはネットワークリクエストを行いません。デスクトップ版は、ページが表にまとめている接続を行います。主なものは、更新の確認、任意の匿名の利用カウント、アプリ、エンジン、選んだモデルのダウンロードです。",
        "bullets": [
          "バージョン0.7.0以降はAGPL-3.0の無料オープンソースで、0.6.4までのバージョンとスマホアプリはMITです。",
          "デスクトップ：macOS 14以降（Apple silicon。Intel MacはCPUのみのLabs版）、Windows 10または11、64ビットx86のLinux。スマホ：iPhone（iOS 27以降）とAndroid 10以降。",
          "最新のデスクトップ版：v0.8.4-beta（2027年1月1日公開）。"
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
        "label": "LocalSRの導入手順",
        "anchor": "setup"
      },
      {
        "label": "エディションとAI",
        "anchor": "models-and-engines"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはLocalSRを実機で検証していません。本レビューは公式サイト、リポジトリ、リリースノートに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LocalSRを入手する",
        "content": [
          "**お使いのOS向けのインストーラーを1つ入れると、セットアップ後にグラフィックカードに合うエンジンが提示されます。** [ダウンロードページ](https://localsr.com/download/)にはApple silicon Mac用の.dmg（Homebrewも可）、Intel Mac用のLabs版.dmg、Windows 10/11用の.exe、64ビットLinux用のAppImageと.debがあります。Windows版は未署名のため、初回起動前にSmartScreenが警告します。"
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
            "LocalSR": "v0.8.4-beta"
          },
          {
            "項目": "公開日",
            "LocalSR": "2027年1月1日"
          },
          {
            "項目": "最終更新",
            "LocalSR": "デスクトップ版の最新リリース 2027年1月1日"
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
      "setup": {
        "id": "setup",
        "title": "LocalSRの導入手順",
        "content": [
          "**順序はプロジェクトのガイドに沿っています。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://localsr.com/download/)からお使いのOS向けファイルを入手します。",
          "MacはDMGを開いてApplicationsへドラッグ。Windowsはインストーラーを実行し、SmartScreenが出たら「詳細情報」→「実行」。LinuxはAppImageに実行権限を付けるか.debを入れます。",
          "初回の短い設定で、更新確認、匿名カウント、クラッシュレポートのオン・オフを選びます。",
          "WindowsやLinuxでは、提示されるグラフィックエンジンを受け入れます。",
          "写真をプレビューにドロップし、「Upscale & restore」と「Quick」のまま開始します。モデルは初回に取得されます。",
          "スライダーで比較し、保存先（指定がなければデスクトップ）のファイルを開きます。"
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "モデルとエンジン",
        "content": [
          "**公式サイトによると、LocalSRは目的ごとの専用ニューラルネットを55種類備えています。** デスクトップ版にモデルは同梱されません。選んだときに、サイズ、ライセンス、入手元を表示したうえでダウンロードされ、その後はオフラインで動きます。MacではNeural EngineとApple GPUを使い、WindowsとLinuxではセットアップ後に追加エンジンが提示されます。",
          "言語モデルのアプリではありません。画像と動画向けのローカルAIソフトとして掲載しています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "デスクトップ対応",
            "プロジェクトの説明": "macOS 14以降（Apple silicon、IntelはLabs版）、Windows 10/11（x86-64）、Linux（x86-64、glibc 2.35以降）"
          },
          {
            "項目": "エンジン",
            "プロジェクトの説明": "Mac：Neural Engine、MPS、CPU。Windows：CPU、DirectML、CUDA。Linux：CPU、CUDA、ROCm。Intel：DirectMLかOpenVINO"
          },
          {
            "項目": "NVIDIA CUDA",
            "プロジェクトの説明": "GTX 16またはRTX 20以降、ドライバー580以降"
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
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**古い家族写真：**ほこりや傷を塗りつぶしてから「Best」で拡大します。",
          "**小さなウェブ画像：**「Web image (JPEG)」ワークフローで圧縮の劣化を除いて拡大します。",
          "**短い動画：**補正項目を選ぶと、元のタイミングと音声を保ったまま1コマずつ処理します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**細部をすべて信じる。** 顔、文字、細かい模様は鮮明でも誤りのことがあります（特に4倍。[既知の制限](https://github.com/HerRei/local-upscale/blob/main/KNOWN_LIMITATIONS.md)）。元データは残してください。",
          "**元画像が大きすぎる。** 写真や1フレームは約179メガピクセルまでで、4倍の出力は画素数が16倍になります。",
          "**Linuxでスマホ動画が開けない。** H.264、HEVC、AACには自分で入れるFFmpegが必要です。",
          "**ROCmの初回実行を中断する。** 一部のモデルは初回に数分かけてGPUカーネルをコンパイルします。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**作者によると写真や動画はアップロードされず、デスクトップ版自体の接続はプライバシーのページの表に載っています。** 起動時の更新確認（オフにできます）、アプリのバージョン、プラットフォーム、リリースチャンネルの1日1回の匿名カウント（オフにできます）、選んだ更新、エンジン、モデルのダウンロード、そして自分でGitHubのIssueを開かない限りパソコン内にだけ保存されるクラッシュレポートです。 0.8.0からは任意の公開ベンチマーク順位表もあり、読み込みや結果共有を自分で選んだ場合にのみ接続します。"
        ],
        "items": [
          "プライバシーのページはスマホアプリがネットワークリクエストを行わないとし、作者はAndroidアプリがインターネット権限を持たないとしています。",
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
          "留意点：デスクトップ版はベータ表記で、Windowsインストーラーは未署名です。拡大で細部が作られることがあり、動画はちらつきや数時間の処理が起こり得ます。モデルごとにライセンスも異なります。"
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
          "[GitHubリリース](https://github.com/HerRei/local-upscale/releases) — バージョンv0.8.4-betaと公開日。"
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-zh.webp",
    "title": "LocalSR 评测：在您电脑上离线运行的免费开源 AI 图像与视频放大工具",
    "seoTitle": "LocalSR 评测：免费离线 AI 图像与视频放大工具",
    "intro": "LocalSR 是一款免费桌面应用，用运行在您自己电脑上的神经网络模型把照片和视频放大 2 倍、3 倍或 4 倍，并清理噪点、模糊和压缩损伤。据其官网，它不上传您的照片或视频，无需账号，也不显示广告；桌面版基于 AGPL-3.0 开源，目前仍标注为测试版。另有适用于 iPhone 和 Android 的小型手机应用。本评测涵盖许可、模型、硬件、作者记录的网络连接和局限。",
    "metaDescription": "LocalSR 评测：免费 AGPL-3.0 照片与视频放大工具，模型在你自己的电脑上运行。安装步骤、硬件要求、隐私与替代软件一文看懂。",
    "twitterDescription": "LocalSR 评测：适用于 Mac、Windows、Linux 的免费开源 AI 图像与视频放大工具，在本机离线运行，另有手机应用。",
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
    "leadAnswerBlock": "**LocalSR 免费在你自己的电脑上放大和修复照片与视频：无需账号、不上传，下载好的模型可离线继续使用。** 它是 Hermes Reisner 开发的开源（AGPL-3.0）桌面应用，支持 macOS、Windows 和 Linux，另有 iPhone 与 Android 小应用。当前版本 v0.8.4-beta 标注为测试版，部分模型有各自的许可证。",
    "quickAnswerTop": {
      "zh": {
        "question": "LocalSR 会上传我的照片吗？",
        "answer": "不会，据其隐私页面：LocalSR 从不上传您的照片或视频，手机应用不发出网络请求。桌面版会建立该页面以表格列出的连接，主要是检查更新、可选的匿名使用计数，以及您选择的应用、引擎和模型的下载。",
        "bullets": [
          "自 0.7.0 版起免费并基于 AGPL-3.0 开源；0.6.4 及更早版本和手机应用采用 MIT。",
          "桌面：macOS 14+（Apple 芯片；Intel Mac 为仅 CPU 的 Labs 版本）、Windows 10 或 11、64 位 x86 Linux；手机：iPhone（iOS 27 或更高）和 Android 10 或更高。",
          "最新桌面版本：v0.8.4-beta，发布于2027年1月1日。"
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
        "label": "如何安装 LocalSR",
        "anchor": "setup"
      },
      {
        "label": "版本与 AI",
        "anchor": "models-and-engines"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 LocalSR 做实机测试。本评测依据官网、代码仓库和发布说明。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 LocalSR",
        "content": [
          "**下载适合你系统的安装包，安装后 LocalSR 会推荐适合显卡的引擎。** [下载页](https://localsr.com/download/)提供 Apple 芯片 Mac 的 .dmg（也可用 Homebrew）、Intel Mac 的 Labs 版 .dmg、Windows 10/11 的 .exe，以及 64 位 Linux 的 AppImage 或 .deb；Windows 安装程序未做代码签名，首次启动前 SmartScreen 会提示。"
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
            "LocalSR": "v0.8.4-beta"
          },
          {
            "项目": "发布日期",
            "LocalSR": "2027年1月1日"
          },
          {
            "项目": "最近更新",
            "LocalSR": "桌面版最新版本 2027年1月1日"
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
      "setup": {
        "id": "setup",
        "title": "如何安装 LocalSR",
        "content": [
          "**步骤顺序依据项目指南。**"
        ],
        "numberedItems": [
          "从[下载页](https://localsr.com/download/)下载适合系统的文件。",
          "Mac：打开 DMG，把 LocalSR 拖到“应用程序”。Windows：运行安装程序，若 SmartScreen 提示，点“更多信息”再点“仍要运行”。Linux：给 AppImage 加执行权限，或安装 .deb。",
          "在简短的首次设置中选择是否开启更新检查、匿名计数和崩溃报告。",
          "在 Windows 或 Linux 上接受为你的显卡推荐的引擎。",
          "把照片拖到预览区，保持“Upscale & restore”和“Quick”并开始；首次会下载模型。",
          "用滑块对比，再打开保存的文件（未另选时在桌面）。"
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "模型与引擎",
        "content": [
          "**据官网介绍，LocalSR 提供 55 个各司一职的专用神经网络。** 桌面应用不内置模型：选用时才下载，并先显示大小、许可证和来源，之后可离线运行。Mac 上使用 Neural Engine 和 Apple GPU；Windows 和 Linux 在安装后由应用推荐其他引擎。",
          "它不是语言模型应用：此处将其列为图像与视频的本地 AI 软件。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "桌面平台",
            "项目的说法": "macOS 14+（Apple 芯片；Intel 为 Labs 版）、Windows 10/11（x86-64）、Linux（x86-64，glibc 2.35+）"
          },
          {
            "项目": "引擎",
            "项目的说法": "Mac：Neural Engine、MPS、CPU；Windows：CPU、DirectML、CUDA；Linux：CPU、CUDA、ROCm；Intel：DirectML 或 OpenVINO"
          },
          {
            "项目": "NVIDIA CUDA",
            "项目的说法": "GTX 16 或 RTX 20 系列及更新，驱动 580+"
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
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**老家庭照片：**涂抹灰尘和划痕后用“Best”放大。",
          "**网页小图：**选“Web image (JPEG)”流程清理压缩痕迹并放大。",
          "**视频片段：**勾选需要的修复项，逐帧处理并保留原时序和声音。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**相信所有细节。**人脸、文字和细纹可能看着清晰却是错的，4 倍时尤其如此（[已知限制](https://github.com/HerRei/local-upscale/blob/main/KNOWN_LIMITATIONS.md)）；请保留原件。",
          "**源文件过大。**单张照片或视频帧最多约 1.79 亿像素，4 倍结果的像素数是原来的 16 倍。",
          "**Linux 上手机视频打不开。**H.264、HEVC 和 AAC 需要自行安装 FFmpeg。",
          "**中断 ROCm 首次运行。**部分模型首次需花几分钟编译 GPU 内核。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据作者称您的照片和视频不会被上传，桌面版自身的连接列在其隐私页面的表格中。** 它们是启动时检查更新（可关闭）、应用版本、平台和发布渠道的每日匿名计数（可关闭）、您选择的更新、引擎和模型的下载，以及崩溃报告——除非您自己提交 GitHub issue，否则只保存在您的电脑上。 0.8.0 起还有可选的公开基准排行榜，只有当你点击加载或选择分享结果时才会连接。"
        ],
        "items": [
          "隐私页面称手机应用不发出网络请求，作者称 Android 应用不持有互联网权限。",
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
          "请注意：桌面版标注为测试版，Windows 安装程序未签名，放大可能虚构细节，视频可能闪烁且耗时数小时，部分模型有各自许可证。"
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
          "[GitHub 发布页](https://github.com/HerRei/local-upscale/releases)——版本 v0.8.4-beta 及发布日期。"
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-pt.webp",
    "title": "LocalSR Review: ampliador de imagens e vídeo com IA gratuito e de código aberto que roda offline no seu computador",
    "seoTitle": "LocalSR Review: ampliador de imagem e vídeo com IA offline",
    "intro": "O LocalSR é um app de desktop gratuito que amplia fotos e vídeo em 2x, 3x ou 4x e limpa ruído, desfoque e danos de compressão com modelos de redes neurais que rodam no seu próprio computador. Segundo o site, ele não envia suas fotos nem vídeos, não exige conta e não mostra anúncios; o app de desktop é de código aberto sob AGPL-3.0 e ainda é marcado como beta. Há também um pequeno app para iPhone e Android. Esta análise cobre a licença, os modelos, o hardware, as conexões de rede que o autor documenta e os limites.",
    "metaDescription": "LocalSR Review: ampliador AGPL-3.0 grátis de fotos e vídeo, com modelos que rodam no seu computador. Instalação, hardware, privacidade e alternativas.",
    "twitterDescription": "LocalSR Review: ampliador de imagem e vídeo com IA, grátis e de código aberto para Mac, Windows e Linux, offline no seu computador, com apps de celular.",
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
    "leadAnswerBlock": "**O LocalSR amplia e restaura suas fotos e vídeos de graça no seu próprio computador: sem conta, sem envio, e os modelos baixados continuam funcionando offline.** É um aplicativo de desktop de código aberto (AGPL-3.0) para macOS, Windows e Linux, feito por Hermes Reisner, com um pequeno app para iPhone e Android. A versão atual, v0.8.4-beta, é marcada como beta e alguns modelos têm licenças próprias.",
    "quickAnswerTop": {
      "pt": {
        "question": "O LocalSR envia minhas fotos?",
        "answer": "Não, segundo a página de privacidade: o LocalSR nunca envia suas fotos ou vídeos, e o app de celular não faz solicitações de rede. O app de desktop faz as conexões que a página lista em uma tabela, principalmente uma verificação de atualizações, uma contagem anônima de uso opcional e downloads do app, de motores e de modelos que você escolhe.",
        "bullets": [
          "Grátis e de código aberto sob AGPL-3.0 desde a versão 0.7.0; as versões até a 0.6.4 e o app de celular estão sob MIT.",
          "Desktop: macOS 14+ (Apple silicon; Macs Intel recebem uma versão Labs só em processador), Windows 10 ou 11 e Linux x86 de 64 bits; celular: iPhone (iOS 27 ou posterior) e Android 10 ou posterior.",
          "Versão de desktop mais recente: v0.8.4-beta, publicada em 1 de janeiro de 2027."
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
        "label": "Como instalar o LocalSR",
        "anchor": "setup"
      },
      {
        "label": "Edições e IA",
        "anchor": "models-and-engines"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o LocalSR na prática. Esta análise se baseia no site, no repositório e nas notas de versão."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o LocalSR",
        "content": [
          "**Baixe um instalador para o seu sistema e o LocalSR oferece depois o motor adequado à sua placa.** A [página de download](https://localsr.com/download/) traz um .dmg para Macs com Apple silicon (também via Homebrew), um .dmg Labs para Macs Intel, um .exe para Windows 10 ou 11 e um AppImage ou .deb para Linux de 64 bits; os instaladores do Windows não são assinados, então o SmartScreen avisa antes da primeira abertura."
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
            "LocalSR": "v0.8.4-beta"
          },
          {
            "Atributo": "Publicada em",
            "LocalSR": "1 de janeiro de 2027"
          },
          {
            "Atributo": "Última atualização",
            "LocalSR": "Versão de desktop mais recente 1 de janeiro de 2027"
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
      "setup": {
        "id": "setup",
        "title": "Como instalar o LocalSR",
        "content": [
          "**A ordem segue o guia do projeto.**"
        ],
        "numberedItems": [
          "Baixe o arquivo do seu sistema na [página de download](https://localsr.com/download/).",
          "Mac: abra o DMG e arraste o LocalSR para Aplicativos. Windows: rode o instalador e, se o SmartScreen avisar, escolha “Mais informações” e “Executar assim mesmo”. Linux: torne o AppImage executável ou instale o .deb.",
          "Na configuração inicial, ligue ou desligue a busca de atualizações, a contagem anônima e os relatórios de falha.",
          "No Windows ou Linux, aceite o motor gráfico oferecido para sua placa.",
          "Arraste uma foto para a prévia, mantenha “Upscale & restore” e “Quick” e inicie; o modelo é baixado no primeiro uso.",
          "Compare com o controle deslizante e abra o arquivo salvo, na Área de Trabalho se você não escolheu outra pasta."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "Modelos e motores",
        "content": [
          "**Segundo o site, o LocalSR oferece 55 redes neurais especializadas, cada uma para uma tarefa.** O app de desktop não traz nenhum modelo: cada um é baixado quando você o escolhe, mostrando antes tamanho, licença e origem, e depois roda offline. No Mac usa o Neural Engine e a GPU da Apple; no Windows e no Linux oferece outros motores após a instalação.",
          "Não é um app de modelos de linguagem: está aqui como software de IA local para imagem e vídeo."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Plataformas de desktop",
            "O que o projeto diz": "macOS 14+ (Apple silicon; Intel em versão Labs), Windows 10 ou 11 (x86-64), Linux (x86-64, glibc 2.35+)"
          },
          {
            "Item": "Motores",
            "O que o projeto diz": "Mac: Neural Engine, MPS e CPU; Windows: CPU, DirectML, CUDA; Linux: CPU, CUDA, ROCm; Intel: DirectML ou OpenVINO"
          },
          {
            "Item": "NVIDIA CUDA",
            "O que o projeto diz": "GTX 16 ou RTX 20 ou mais recente, driver 580+"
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Foto antiga de família:** pinte sobre poeira e riscos e amplie no modo “Best”.",
          "**Imagem pequena da web:** escolha o fluxo “Web image (JPEG)” para limpar a compressão e ampliar.",
          "**Clipe de vídeo:** marque as correções; o processamento é quadro a quadro, mantendo tempo e áudio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Confiar em todo detalhe.** Rostos, texto e padrões finos podem parecer nítidos e estar errados, principalmente em 4× ([limites conhecidos](https://github.com/HerRei/local-upscale/blob/main/KNOWN_LIMITATIONS.md)); guarde os originais.",
          "**Arquivo de origem grande demais.** Uma foto ou quadro pode ter no máximo cerca de 179 megapixels, e um resultado 4× tem 16 vezes mais pixels.",
          "**Vídeos do celular falham no Linux.** H.264, HEVC e AAC exigem um FFmpeg instalado por você.",
          "**Cancelar a primeira execução com ROCm.** Alguns modelos compilam kernels de GPU por vários minutos na primeira vez."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Suas fotos e vídeos não são enviados segundo o autor, e as conexões próprias do app de desktop estão em uma tabela na página de privacidade.** São uma verificação de atualizações ao iniciar (pode ser desligada), uma contagem diária anônima de versão do app, plataforma e canal de lançamento (pode ser desligada), downloads de atualizações, motores e modelos que você escolhe e relatórios de falha que ficam só no seu computador, a menos que você mesmo abra uma issue no GitHub. A partir da 0.8.0 há também um ranking público de benchmarks opcional, contatado só quando você clica para carregá-lo ou compartilhar um resultado."
        ],
        "items": [
          "A página de privacidade diz que o app de celular não faz solicitações de rede, e o autor diz que o app Android não tem a permissão de internet.",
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
          "Tenha em mente: o app é marcado como beta, os instaladores do Windows não são assinados, a ampliação pode inventar detalhes, o vídeo pode cintilar e levar horas, e alguns modelos têm licenças próprias."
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
          "[Versões no GitHub](https://github.com/HerRei/local-upscale/releases) — versão v0.8.4-beta e data."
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-ar.webp",
    "title": "مراجعة LocalSR: مكبّر صور وفيديو بالذكاء الاصطناعي مجاني ومفتوح المصدر يعمل دون إنترنت على حاسوبك",
    "seoTitle": "مراجعة LocalSR: مكبّر صور وفيديو يعمل دون إنترنت",
    "intro": "LocalSR تطبيق سطح مكتب مجاني يكبّر الصور والفيديو مرتين أو ثلاث مرات أو أربع مرات وينظّف الضوضاء والضبابية وأضرار الضغط بنماذج شبكات عصبية تعمل على حاسوبك أنت. بحسب موقعه لا يرفع صورك أو مقاطعك ولا يحتاج إلى حساب ولا يعرض إعلانات؛ ونسخة سطح المكتب مفتوحة المصدر بترخيص AGPL-3.0 وما زالت موسومة تجريبية. وهناك أيضًا تطبيق هاتف صغير لأجهزة iPhone وAndroid. تغطي هذه المراجعة الترخيص والنماذج والعتاد واتصالات الشبكة التي يوثّقها المطوّر والحدود.",
    "metaDescription": "مراجعة LocalSR: أداة تكبير مجانية برخصة AGPL-3.0 للصور والفيديو تعمل نماذجها على حاسوبك. التثبيت والعتاد والخصوصية والبدائل.",
    "twitterDescription": "مراجعة LocalSR: مكبّر صور وفيديو مجاني ومفتوح المصدر لـ Mac وWindows وLinux يعمل دون إنترنت على حاسوبك، مع تطبيقين للهاتف.",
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
    "leadAnswerBlock": "**يكبّر LocalSR صورك ومقاطعك ويرممها مجانًا على حاسوبك: دون حساب ولا رفع للملفات، وتواصل النماذج المنزّلة عملها دون إنترنت.** وهو تطبيق مكتبي مفتوح المصدر (AGPL-3.0) لأنظمة macOS وWindows وLinux من Hermes Reisner، مع تطبيق صغير لـ iPhone وAndroid. الإصدار الحالي v0.8.4-beta مصنّف تجريبيًا، ولبعض النماذج تراخيص خاصة.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرفع LocalSR صوري؟",
        "answer": "لا، بحسب صفحة الخصوصية: لا يرفع LocalSR صورك أو مقاطعك أبدًا، ولا يرسل تطبيق الهاتف أي طلبات شبكة. أما نسخة سطح المكتب فتجري الاتصالات التي تسردها الصفحة في جدول، وأهمها التحقق من التحديثات وعدّاد استخدام مجهول اختياري وتنزيلات التطبيق والمحركات والنماذج التي تختارها.",
        "bullets": [
          "مجاني ومفتوح المصدر بترخيص AGPL-3.0 منذ الإصدار 0.7.0؛ والإصدارات حتى 0.6.4 وتطبيق الهاتف بترخيص MIT.",
          "سطح المكتب: macOS 14 فأحدث (معالجات Apple؛ ولأجهزة ماك بإنتل نسخة Labs على المعالج فقط)، وWindows 10 أو 11، وLinux x86 بنظام 64 بت؛ الهاتف: iPhone (iOS 27 فأحدث) وAndroid 10 فأحدث.",
          "أحدث إصدار لسطح المكتب: v0.8.4-beta، نُشر في 1 يناير 2027."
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
        "label": "طريقة تثبيت LocalSR",
        "anchor": "setup"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "models-and-engines"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum تطبيق LocalSR عمليًا. تستند هذه المراجعة إلى الموقع والمستودع وملاحظات الإصدار."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على LocalSR",
        "content": [
          "**نزّل مثبّتًا واحدًا لنظامك ثم يقترح LocalSR المحرك المناسب لبطاقة الرسوميات بعد الإعداد.** تقدّم [صفحة التنزيل](https://localsr.com/download/) ملف .dmg لأجهزة ماك بمعالجات Apple (وأيضًا عبر Homebrew)، وملف .dmg من Labs لأجهزة إنتل، وملف .exe لويندوز 10 أو 11، وAppImage أو .deb للينكس 64 بت؛ ومثبّتات ويندوز غير موقّعة فيحذّر SmartScreen قبل أول تشغيل."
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
            "LocalSR": "v0.8.4-beta"
          },
          {
            "البند": "تاريخ النشر",
            "LocalSR": "1 يناير 2027"
          },
          {
            "البند": "آخر تحديث",
            "LocalSR": "أحدث إصدار لسطح المكتب 1 يناير 2027"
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
      "setup": {
        "id": "setup",
        "title": "طريقة تثبيت LocalSR",
        "content": [
          "**الترتيب وفق دليل المشروع.**"
        ],
        "numberedItems": [
          "نزّل ملف نظامك من [صفحة التنزيل](https://localsr.com/download/).",
          "ماك: افتح DMG واسحب LocalSR إلى التطبيقات. ويندوز: شغّل المثبّت، وعند تحذير SmartScreen اختر More info ثم Run anyway. لينكس: اجعل AppImage قابلًا للتنفيذ أو ثبّت .deb.",
          "في الإعداد الأول القصير فعّل أو عطّل فحص التحديثات والعدّ المجهول وتقارير الأعطال.",
          "في ويندوز أو لينكس وافق على محرك الرسوميات المقترح لبطاقتك.",
          "أسقط صورة على المعاينة وأبقِ Upscale & restore وQuick وابدأ؛ يُنزَّل النموذج أول مرة.",
          "قارن بالمنزلق ثم افتح الملف المحفوظ، على سطح المكتب إن لم تختر مجلدًا آخر."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "النماذج والمحركات",
        "content": [
          "**يقدّم LocalSR بحسب موقعه 55 شبكة عصبية متخصصة، لكلٍّ منها مهمة.** لا يضم تطبيق سطح المكتب أي نموذج: يُنزَّل كل نموذج عند اختياره بعد عرض حجمه ورخصته ومصدره، ثم يعمل دون إنترنت. على ماك يستخدم Neural Engine ومعالج الرسوميات من Apple، وعلى ويندوز ولينكس يقترح التطبيق محركات أخرى بعد الإعداد.",
          "ليس تطبيق نماذج لغوية: أُدرج هنا كبرنامج ذكاء اصطناعي محلي للصور والفيديو."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "منصات سطح المكتب",
            "ما يقوله المشروع": "macOS 14 فأحدث (Apple silicon؛ إنتل بنسخة Labs)، Windows 10 أو 11 (x86-64)، Linux (x86-64، glibc 2.35+)"
          },
          {
            "البند": "المحركات",
            "ما يقوله المشروع": "ماك: Neural Engine وMPS وCPU؛ ويندوز: CPU وDirectML وCUDA؛ لينكس: CPU وCUDA وROCm؛ إنتل: DirectML أو OpenVINO"
          },
          {
            "البند": "NVIDIA CUDA",
            "ما يقوله المشروع": "GTX 16 أو RTX 20 فأحدث، مشغّل 580+"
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
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**صورة عائلية قديمة:** لوّن فوق الغبار والخدوش ثم كبّر بوضع Best.",
          "**صورة ويب صغيرة:** اختر مسار Web image (JPEG) لإزالة تلف الضغط والتكبير.",
          "**مقطع فيديو:** حدّد الإصلاحات المطلوبة فيُعالَج إطارًا إطارًا مع الحفاظ على التوقيت والصوت."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**الثقة بكل التفاصيل.** قد تبدو الوجوه والنصوص والنقوش الدقيقة حادة وهي خاطئة، خصوصًا عند 4× ([القيود المعروفة](https://github.com/HerRei/local-upscale/blob/main/KNOWN_LIMITATIONS.md))؛ احتفظ بالأصول.",
          "**ملف مصدر كبير جدًا.** أقصى حجم للصورة أو الإطار نحو 179 ميغابكسل، ونتيجة 4× تضم 16 ضعف البكسلات.",
          "**فشل فيديوهات الهاتف على لينكس.** تحتاج H.264 وHEVC وAAC إلى FFmpeg تثبّته بنفسك.",
          "**إلغاء أول تشغيل مع ROCm.** بعض النماذج تُصرّف نوى معالج الرسوميات دقائق عدة في المرة الأولى."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**لا تُرفع صورك ومقاطعك بحسب المطوّر، واتصالات نسخة سطح المكتب نفسها مسرودة في جدول بصفحة الخصوصية.** وهي التحقق من التحديثات عند البدء (يمكن إيقافه)، وعدّاد يومي مجهول لإصدار التطبيق والمنصة وقناة الإصدار (يمكن إيقافه)، وتنزيلات التحديثات والمحركات والنماذج التي تختارها، وتقارير الأعطال التي تبقى على حاسوبك فقط ما لم تفتح أنت مسألة في GitHub. ومنذ 0.8.0 توجد أيضًا لوحة قياس أداء عامة اختيارية، لا يتصل بها التطبيق إلا إذا نقرت لتحميلها أو اخترت مشاركة نتيجة."
        ],
        "items": [
          "تقول صفحة الخصوصية إن تطبيق الهاتف لا يرسل طلبات شبكة، ويقول المطوّر إن تطبيق Android لا يحمل إذن الإنترنت.",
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
          "ضع في اعتبارك: تطبيق سطح المكتب مصنّف تجريبيًا، ومثبّتات ويندوز غير موقّعة، وقد يختلق التكبير تفاصيل، وقد يومض الفيديو ويستغرق ساعات، ولبعض النماذج تراخيص خاصة."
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
          "[إصدارات GitHub](https://github.com/HerRei/local-upscale/releases) — الإصدار v0.8.4-beta وتاريخه."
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/localsr-review-hero-ko.webp",
    "title": "LocalSR 리뷰: 내 컴퓨터에서 오프라인으로 실행되는 무료 오픈소스 AI 이미지·동영상 업스케일러",
    "seoTitle": "LocalSR 리뷰: 무료 오프라인 AI 이미지·동영상 업스케일러",
    "intro": "LocalSR은 내 컴퓨터에서 실행되는 신경망 모델로 사진과 동영상을 2배, 3배, 4배로 확대하고 노이즈, 흐림, 압축 손상을 정리하는 무료 데스크톱 앱입니다. 웹사이트에 따르면 사진이나 동영상을 업로드하지 않고, 계정이 필요 없으며, 광고도 없습니다. 데스크톱 앱은 AGPL-3.0 오픈소스이며 아직 베타로 표시되어 있습니다. iPhone과 Android용 작은 앱도 있습니다. 이 리뷰는 라이선스, 모델, 하드웨어, 개발자가 문서로 밝힌 네트워크 연결, 한계를 다룹니다.",
    "metaDescription": "LocalSR 리뷰: 내 컴퓨터에서 모델이 실행되는 무료 AGPL-3.0 사진·동영상 업스케일러. 설치 순서, 하드웨어, 개인정보, 대안까지 정리했습니다.",
    "twitterDescription": "LocalSR 리뷰: Mac, Windows, Linux용 무료 오픈소스 AI 이미지·동영상 업스케일러. 내 컴퓨터에서 오프라인으로 실행되며 휴대폰 앱도 있습니다.",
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
    "leadAnswerBlock": "**LocalSR은 사진과 동영상을 내 컴퓨터에서 무료로 확대·복원합니다. 계정이 필요 없고 업로드도 없으며, 내려받은 모델은 오프라인에서도 계속 작동합니다.** Hermes Reisner가 만든 macOS, Windows, Linux용 오픈소스(AGPL-3.0) 데스크톱 앱이며 iPhone과 Android용 작은 앱도 있습니다. 현재 버전 v0.8.4-beta는 베타로 표시되며 일부 모델에는 자체 라이선스가 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "LocalSR은 내 사진을 업로드하나요?",
        "answer": "아니요. 개인정보 페이지에 따르면 LocalSR은 사진이나 동영상을 절대 업로드하지 않으며, 휴대폰 앱은 네트워크 요청을 하지 않습니다. 데스크톱 앱은 페이지가 표로 정리한 연결을 하는데, 주로 업데이트 확인, 선택 사항인 익명 사용 집계, 사용자가 고른 앱, 엔진, 모델의 다운로드입니다.",
        "bullets": [
          "버전 0.7.0부터 AGPL-3.0 무료 오픈소스이며, 0.6.4까지의 버전과 휴대폰 앱은 MIT입니다.",
          "데스크톱: macOS 14 이상(Apple 실리콘, Intel Mac은 CPU 전용 Labs 빌드), Windows 10 또는 11, 64비트 x86 Linux. 휴대폰: iPhone(iOS 27 이상)과 Android 10 이상.",
          "최신 데스크톱 버전: v0.8.4-beta, 2027년 1월 1일 공개."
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
        "label": "LocalSR 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "에디션과 AI",
        "anchor": "models-and-engines"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 LocalSR을 직접 테스트하지 않았습니다. 이 리뷰는 웹사이트, 저장소, 릴리스 노트를 근거로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LocalSR 받기",
        "content": [
          "**시스템에 맞는 설치 파일 하나를 받으면 설치 후 그래픽 카드에 맞는 엔진을 제안합니다.** [다운로드 페이지](https://localsr.com/download/)에는 Apple 실리콘 Mac용 .dmg(Homebrew도 가능), Intel Mac용 Labs .dmg, Windows 10/11용 .exe, 64비트 Linux용 AppImage 또는 .deb가 있습니다. Windows 설치 파일은 코드 서명이 없어 첫 실행 전에 SmartScreen이 경고합니다."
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
            "LocalSR": "v0.8.4-beta"
          },
          {
            "항목": "공개일",
            "LocalSR": "2027년 1월 1일"
          },
          {
            "항목": "최근 업데이트",
            "LocalSR": "데스크톱 최신 릴리스 2027년 1월 1일"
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
      "setup": {
        "id": "setup",
        "title": "LocalSR 설치 방법",
        "content": [
          "**순서는 프로젝트 가이드를 따릅니다.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://localsr.com/download/)에서 시스템에 맞는 파일을 받습니다.",
          "Mac: DMG를 열어 응용 프로그램으로 끌어다 놓습니다. Windows: 설치 파일을 실행하고 SmartScreen이 뜨면 추가 정보, 실행을 선택합니다. Linux: AppImage에 실행 권한을 주거나 .deb를 설치합니다.",
          "짧은 첫 설정에서 업데이트 확인, 익명 집계, 충돌 보고를 켜거나 끕니다.",
          "Windows나 Linux에서는 제안되는 그래픽 엔진을 수락합니다.",
          "사진을 미리보기에 놓고 Upscale & restore와 Quick을 유지한 채 시작합니다. 모델은 처음에 내려받습니다.",
          "슬라이더로 비교한 뒤 저장된 파일(별도 지정이 없으면 바탕 화면)을 엽니다."
        ]
      },
      "details": {
        "id": "models-and-engines",
        "title": "모델과 엔진",
        "content": [
          "**웹사이트에 따르면 LocalSR은 작업별 전용 신경망 55개를 제공합니다.** 데스크톱 앱에는 모델이 포함되지 않습니다. 선택하면 크기, 라이선스, 출처를 먼저 보여 준 뒤 내려받고 이후 오프라인으로 실행됩니다. Mac에서는 Neural Engine과 Apple GPU를 사용하며 Windows와 Linux에서는 설치 후 추가 엔진을 제안합니다.",
          "언어 모델 앱이 아니라 이미지·동영상용 로컬 AI 소프트웨어로 소개합니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "데스크톱 플랫폼",
            "프로젝트의 설명": "macOS 14 이상(Apple 실리콘, Intel은 Labs 빌드), Windows 10/11(x86-64), Linux(x86-64, glibc 2.35+)"
          },
          {
            "항목": "엔진",
            "프로젝트의 설명": "Mac: Neural Engine, MPS, CPU; Windows: CPU, DirectML, CUDA; Linux: CPU, CUDA, ROCm; Intel: DirectML 또는 OpenVINO"
          },
          {
            "항목": "NVIDIA CUDA",
            "프로젝트의 설명": "GTX 16 또는 RTX 20 이상, 드라이버 580 이상"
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
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**오래된 가족사진:** 먼지와 흠집을 칠해 지운 뒤 Best로 확대합니다.",
          "**작은 웹 이미지:** Web image (JPEG) 워크플로로 압축 손상을 정리하고 확대합니다.",
          "**짧은 동영상:** 원하는 보정을 선택하면 원래 타이밍과 음성을 유지하며 프레임별로 처리합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**모든 디테일을 믿는 것.** 얼굴, 글자, 미세한 무늬는 선명해 보여도 틀릴 수 있으며 특히 4배에서 그렇습니다([알려진 한계](https://github.com/HerRei/local-upscale/blob/main/KNOWN_LIMITATIONS.md)). 원본을 보관하세요.",
          "**원본이 너무 큰 경우.** 사진이나 프레임은 최대 약 1억 7,900만 화소이며, 4배 결과는 화소 수가 16배입니다.",
          "**Linux에서 휴대폰 동영상 실패.** H.264, HEVC, AAC는 직접 설치한 FFmpeg가 필요합니다.",
          "**ROCm 첫 실행 취소.** 일부 모델은 처음에 몇 분 동안 GPU 커널을 컴파일합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발자에 따르면 사진과 동영상은 업로드되지 않으며, 데스크톱 앱 자체의 연결은 개인정보 페이지의 표에 나와 있습니다.** 시작 시 업데이트 확인(끌 수 있음), 앱 버전·플랫폼·릴리스 채널의 하루 한 번 익명 집계(끌 수 있음), 사용자가 고른 업데이트·엔진·모델의 다운로드, 그리고 사용자가 직접 GitHub 이슈를 열지 않는 한 내 컴퓨터에만 저장되는 충돌 보고서입니다. 0.8.0부터는 선택형 공개 벤치마크 순위표도 있으며, 직접 불러오거나 결과를 공유할 때만 접속합니다."
        ],
        "items": [
          "개인정보 페이지는 휴대폰 앱이 네트워크 요청을 하지 않는다고 하고, 개발자는 Android 앱에 인터넷 권한이 없다고 밝힙니다.",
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
          "유의할 점: 데스크톱 앱은 베타로 표시되고 Windows 설치 파일은 서명이 없으며, 확대가 디테일을 만들어낼 수 있고 동영상은 깜빡이거나 몇 시간이 걸릴 수 있으며 일부 모델은 자체 라이선스가 있습니다."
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
          "[GitHub 릴리스](https://github.com/HerRei/local-upscale/releases) — 버전 v0.8.4-beta와 공개일."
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
  }
}
