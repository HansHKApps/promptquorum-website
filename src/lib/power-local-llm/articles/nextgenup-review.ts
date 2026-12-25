// NextGenUp Review: free MIT upscaler and media toolbox that runs on the device
// Slug: nextgenup-review
// Sources (all read 2026-12-25, no hands-on testing): matily.org/nextgenup, Android privacy policy, Google Play listing,
// github.com/riponcm/nextgenUp (README, release v1.3.0, nextgenup-server.spec, app.py, ai_engine.py). No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://matily.org/nextgenup/",
    "nugget": {
      "angle": "face restoration model is not in the desktop installer",
      "fact": "The website describes GFPGAN face restoration as bundled, but the build file leaves the roughly 340 MB GFPGAN model out of the desktop installer; you add the file to the models folder yourself.",
      "sourceUrl": "https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "NextGenUp Review: Free Local AI Upscaler and Media Tools",
    "seoTitle": "NextGenUp Face Restore: The Model You Must Add Yourself",
    "intro": "NextGenUp is a free, MIT-licensed upscaler and media toolbox from matily.org for Windows, macOS, Linux and Android, which the maker says processes files on your own device. Latest release: version 1.3.0 on 31 October 2026. This review reports the official website, repository and store listing; PromptQuorum has not installed or tested NextGenUp.",
    "metaDescription": "NextGenUp is a free MIT upscaler for desktop and Android, but its desktop installer leaves out the face restoration model. Check that before installing.",
    "twitterDescription": "NextGenUp is a free MIT upscaler for desktop and Android, but its desktop installer leaves out the face restoration model. Check that before installing.",
    "audience": "People who want to upscale or clean up photos, video and audio on their own computer or phone and want to know the limits first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup review",
      "free ai upscaler open source",
      "nextgenup face restoration",
      "local video upscaler 4k",
      "topaz alternative free"
    ],
    "leadAnswerBlock": "**NextGenUp is a free local AI upscaler whose desktop installer does not include the face restoration model.** The website calls GFPGAN bundled, but the build file says you add the roughly 340 MB model yourself.",
    "quickAnswerTop": {
      "en": {
        "question": "Does NextGenUp restore faces straight after installation?",
        "answer": "Not in the desktop app. The build file leaves out the GFPGAN model of about 340 MB, and the README says to place GFPGANv1.4.onnx in the models folder of the app data.",
        "bullets": [
          "Free under MIT, with no account.",
          "Image upscaling up to 8K and video up to 4K, per the maker.",
          "Some models download once on first use.",
          "No iPhone or iPad app yet."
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
        "label": "Before You Install NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is NextGenUp?",
        "anchor": "what-is-nextgenup"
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
            "text": "NextGenUp is a free, open-source app that upscales and cleans photos, video and audio on your own device, according to its maker."
          },
          {
            "type": "plain-terms",
            "text": "You drop in a file, choose a tool such as upscaling or vocal removal, and the app writes a new file without sending yours to a server."
          }
        ],
        "items": [
          "Version 1.3.0, released 31 October 2026.",
          "Licence: MIT; bundled FFmpeg keeps its own GPL licence.",
          "Desktop installers for Windows, macOS and Linux, plus an Android app on Google Play.",
          "The release notes say the Windows and Mac installers are code-signed, and the Mac apps notarized.",
          "The face restoration model is a manual add-on on desktop."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Everything here comes from the NextGenUp website, repository and store listing, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked the app."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install NextGenUp",
        "content": "**Face restoration on desktop needs a model file that the installer does not contain.**",
        "items": [
          "Faces: the [build file](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) states that the GFPGAN model is deliberately not bundled, although the website says it is.",
          "Speed: the website says GPU acceleration is used when available, but the server-side AI tools in the source read here request only the CPU. Browser modes can use WebGPU.",
          "Downloads: tools such as background removal (about 224 MB) and the eraser (about 208 MB) fetch their model on first use.",
          "Network use: the self-hosted web mode listens on all network interfaces by default, and we found no password or login option in its code.",
          "Alternatives: [Upscayl](/power-local-llm/upscayl-review), [LocalSR](/power-local-llm/localsr-review) or [chaiNNer](/power-local-llm/chainner-review), all free and open source."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested NextGenUp."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "What Is NextGenUp?",
        "content": [
          "**NextGenUp is one app that bundles image and video upscaling with restoration and audio tools.** It offers background removal, denoise and deblur, an object eraser, old photo colorizing, vocal and noise removal, mastering and a tag editor.",
          "The maker is Ripon Chandra Malo, who publishes it under matily.org. The policy read here names no country."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download NextGenUp from the [official page](https://matily.org/nextgenup/) or the releases page on GitHub; it is free.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Details": "[Setup EXE or MSI](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 or 11, 64-bit"
          },
          {
            "Option": "macOS",
            "Details": "[DMG for Apple silicon or Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Linux",
            "Details": "[AppImage or Fedora rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Android",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Option": "Website",
            "Details": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android); no separate desktop policy was found"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub repository](https://github.com/riponcm/nextgenUp)"
          }
        ],
        "note": "The website also lists a .deb package, but the version 1.3.0 release assets include an AppImage and a Fedora rpm and no .deb."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "content": [
          "**No minimum RAM or graphics memory is published.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "What the sources say": "Windows 10 or 11 (64-bit), macOS (Apple silicon or Intel) or Linux"
          },
          {
            "Item": "Graphics card",
            "What the sources say": "Not required; the maker says it runs on the CPU"
          },
          {
            "Item": "Downloads",
            "What the sources say": "Optional models from about 8 MB to 224 MB; GFPGAN about 340 MB, added by hand"
          },
          {
            "Item": "Upload limit",
            "What the sources say": "2 GB per file"
          },
          {
            "Item": "Self-hosted web app",
            "What the sources say": "Python 3.10 to 3.13 and FFmpeg"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These features are described by the maker; none has been tested here.**"
        ],
        "items": [
          "**Image upscaling** in four modes (Quick, Quality, Enhance, Ultra) up to 8K.",
          "**Video upscaling** to 4K, either FFmpeg-based or frame by frame with Real-ESRGAN.",
          "**Cleanup tools:** background removal, denoise, deblur, object eraser and old photo restore.",
          "**Audio tools:** vocal remover, noise remover, mastering and tag editor.",
          "**Batch processing** for folders of images and several videos.",
          "**Saving:** finished results are copied to Documents/NextGenUp by default."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The maker says files are processed locally, with no telemetry or analytics on the desktop.** The [Android privacy policy](https://matily.org/nextgenup/privacy-policy-android), last updated 11 November 2026, says the app collects no data.",
          "Network traffic that the sources describe: model downloads from GitHub or Hugging Face, and the desktop update check on launch. Files left in the app data folder are removed after 24 hours."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements. PromptQuorum has not inspected the app's network traffic or audited the code."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed and output quality.** No independent benchmark was found, and PromptQuorum ran none.",
          "**Face restoration setup.** We did not check where to obtain the model file or whether the step works.",
          "**Offline behaviour.** Not tested after the first model download.",
          "**Legal operator.** No company address or impressum was found."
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
            "App": "[Upscayl](/power-local-llm/upscayl-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Focused image upscaler for the desktop; no video or audio tools listed here"
          },
          {
            "App": "[LocalSR](/power-local-llm/localsr-review)",
            "Platforms": "Mac, Windows, Linux, iOS, Android (beta)",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Upscaler that also covers iOS and, in beta, Android"
          },
          {
            "App": "[chaiNNer](/power-local-llm/chainner-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Node-based image processing for building your own pipelines"
          }
        ],
        "note": "Check each project's page for current details; none of these was compared with NextGenUp in a test."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is NextGenUp free?",
            "a": "Yes, the maker publishes it under the MIT licence with no subscription, account or watermark."
          },
          {
            "q": "Does NextGenUp need a GPU?",
            "a": "No. The maker says it runs on the CPU. No speed figures are published."
          },
          {
            "q": "Is there an iPhone app?",
            "a": "Not yet. The README says iPhone and iPad are coming soon; Android is on Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "NextGenUp packs many image, video and audio tools into one free MIT app, with signed desktop installers. The main catch is that face restoration needs a manual model file despite the bundled wording on the website, and speed on the CPU is unmeasured. It suits people who want one offline toolbox and can add a file by hand; anyone who only upscales images may prefer a narrower tool."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — product claims and platform list, read 25 December 2026.",
          "[README](https://github.com/riponcm/nextgenUp) — features, models and requirements, read 25 December 2026.",
          "[Release v1.3.0](https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0) — release notes, signing and assets, 31 October 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — the statement that GFPGAN is not bundled.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — the default network address of the web mode.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — what the Android app does with data.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — Android distribution."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Upscayl Review](/power-local-llm/upscayl-review) — free desktop AI upscaling",
          "[LocalSR Review](/power-local-llm/localsr-review) — free upscaler for desktop and phone",
          "[chaiNNer Review](/power-local-llm/chainner-review) — node-based image processing",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "NextGenUp Review: Free Local AI Upscaler and Media Tools",
      "description": "NextGenUp is a free MIT upscaler for desktop and Android, but its desktop installer leaves out the face restoration model. Check that before installing.",
      "url": "https://www.promptquorum.com/power-local-llm/nextgenup-review",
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
          "name": "NextGenUp",
          "operatingSystem": "macOS, Windows, Linux, Android",
          "softwareVersion": "1.3.0",
          "url": "https://matily.org/nextgenup/",
          "applicationCategory": "MultimediaApplication"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nextgenup-review"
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
          "name": "NextGenUp Review: Free Local AI Upscaler and Media Tools",
          "item": "https://www.promptquorum.com/power-local-llm/nextgenup-review"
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
    "theme": "Image & Video Generation",
    "title": "NextGenUp im Test: Kostenloser Upscaler mit lokaler KI",
    "seoTitle": "NextGenUp Gesichter: Das Modell müssen Sie selbst ergänzen",
    "intro": "NextGenUp ist ein kostenloser Upscaler und Medienwerkzeugkasten unter MIT-Lizenz von matily.org für Windows, macOS, Linux und Android, der laut Entwickler Dateien auf dem eigenen Gerät verarbeitet. Neueste Version: 1.3.0 vom 31. Oktober 2026. Dieser Test gibt Website, Repository und Store-Eintrag wieder; PromptQuorum hat NextGenUp nicht installiert oder getestet.",
    "metaDescription": "NextGenUp ist ein kostenloser MIT-Upscaler für Desktop und Android, doch dem Desktop-Installer fehlt das Modell zur Gesichtsrestaurierung. Prüfen.",
    "twitterDescription": "NextGenUp ist ein kostenloser MIT-Upscaler für Desktop und Android, doch dem Desktop-Installer fehlt das Modell zur Gesichtsrestaurierung. Prüfen.",
    "audience": "Alle, die Fotos, Videos und Ton auf dem eigenen Rechner oder Handy verbessern und vorher die Grenzen kennen möchten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup test",
      "kostenloser ki upscaler open source",
      "nextgenup gesichtsrestaurierung",
      "lokaler video upscaler 4k",
      "topaz alternative kostenlos"
    ],
    "leadAnswerBlock": "**NextGenUp ist ein kostenloser lokaler KI-Upscaler, dessen Desktop-Installer das Modell zur Gesichtsrestaurierung nicht enthält.** Die Website nennt GFPGAN mitgeliefert, laut Build-Datei fügen Sie das rund 340 MB große Modell selbst hinzu.",
    "quickAnswerTop": {
      "de": {
        "question": "Stellt NextGenUp direkt nach der Installation Gesichter wieder her?",
        "answer": "Nicht in der Desktop-App. Die Build-Datei lässt das GFPGAN-Modell von rund 340 MB weg, und laut README gehört GFPGANv1.4.onnx in den Ordner models in den App-Daten.",
        "bullets": [
          "Kostenlos unter MIT, ohne Konto.",
          "Bilder laut Entwickler bis 8K, Videos bis 4K.",
          "Einige Modelle werden beim ersten Gebrauch einmal geladen.",
          "Noch keine App für iPhone oder iPad."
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
        "label": "Bevor Sie NextGenUp installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist NextGenUp?",
        "anchor": "what-is-nextgenup"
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
            "text": "NextGenUp ist eine kostenlose Open-Source-App, die laut Entwickler Fotos, Videos und Ton auf dem eigenen Gerät hochskaliert und bereinigt."
          },
          {
            "type": "plain-terms",
            "text": "Sie legen eine Datei ab, wählen ein Werkzeug wie Hochskalieren oder Gesang entfernen, und die App erzeugt eine neue Datei, ohne Ihre auf einen Server zu senden."
          }
        ],
        "items": [
          "Version 1.3.0, veröffentlicht am 31. Oktober 2026.",
          "Lizenz: MIT; das mitgelieferte FFmpeg behält seine GPL-Lizenz.",
          "Desktop-Installer für Windows, macOS und Linux sowie eine Android-App bei Google Play.",
          "Laut Release-Notizen sind die Installer für Windows und Mac code-signiert und die Mac-Apps notarisiert.",
          "Das Modell zur Gesichtsrestaurierung muss am Desktop von Hand ergänzt werden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Alle Angaben stammen von Website, Repository und Store-Eintrag, gelesen am 25. Dezember 2026. PromptQuorum hat die App nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie NextGenUp installieren",
        "content": "**Die Gesichtsrestaurierung am Desktop braucht eine Modelldatei, die im Installer fehlt.**",
        "items": [
          "Gesichter: Laut [Build-Datei](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) wird das GFPGAN-Modell bewusst nicht mitgeliefert, obwohl die Website es so darstellt.",
          "Tempo: Laut Website wird die GPU genutzt, wenn vorhanden, doch die serverseitigen KI-Werkzeuge im gelesenen Quellcode fordern nur die CPU an. Die Browser-Modi können WebGPU verwenden.",
          "Downloads: Werkzeuge wie Hintergrundentfernung (rund 224 MB) und Radierer (rund 208 MB) laden ihr Modell beim ersten Gebrauch.",
          "Netzwerk: Der selbst gehostete Web-Modus lauscht standardmäßig auf allen Netzwerkschnittstellen, und im Code fanden wir keine Passwort- oder Login-Option.",
          "Alternativen: [Upscayl](/de/power-local-llm/upscayl-review), [LocalSR](/de/power-local-llm/localsr-review) oder [chaiNNer](/de/power-local-llm/chainner-review), alle kostenlos und Open Source."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat NextGenUp nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "Was ist NextGenUp?",
        "content": [
          "**NextGenUp ist eine App, die Bild- und Video-Upscaling mit Restaurierungs- und Audiowerkzeugen bündelt.** Dazu gehören Hintergrundentfernung, Entrauschen und Entschärfen, ein Objektradierer, das Kolorieren alter Fotos, Gesangs- und Rauschentfernung, Mastering und ein Tag-Editor.",
          "Entwickler ist Ripon Chandra Malo, der die App unter matily.org veröffentlicht. Die gelesene Richtlinie nennt kein Land."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie NextGenUp von der [offiziellen Seite](https://matily.org/nextgenup/) oder der Releases-Seite auf GitHub; die App ist kostenlos.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Details": "[Setup-EXE oder MSI](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 oder 11, 64-Bit"
          },
          {
            "Option": "macOS",
            "Details": "[DMG für Apple Silicon oder Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Linux",
            "Details": "[AppImage oder Fedora-rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Android",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Option": "Website",
            "Details": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Option": "Datenschutz",
            "Details": "[Datenschutzrichtlinie für Android](https://matily.org/nextgenup/privacy-policy-android); eine eigene für den Desktop fanden wir nicht"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub-Repository](https://github.com/riponcm/nextgenUp)"
          }
        ],
        "note": "Die Website nennt auch ein .deb-Paket, doch die Dateien zur Version 1.3.0 enthalten AppImage und Fedora-rpm, aber kein .deb."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "content": [
          "**Ein Mindestwert für RAM oder Grafikspeicher ist nicht veröffentlicht.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Desktop",
            "Laut Quellen": "Windows 10 oder 11 (64-Bit), macOS (Apple Silicon oder Intel) oder Linux"
          },
          {
            "Punkt": "Grafikkarte",
            "Laut Quellen": "Nicht nötig; laut Entwickler läuft die App auf der CPU"
          },
          {
            "Punkt": "Downloads",
            "Laut Quellen": "Optionale Modelle von rund 8 MB bis 224 MB; GFPGAN rund 340 MB, von Hand ergänzt"
          },
          {
            "Punkt": "Upload-Grenze",
            "Laut Quellen": "2 GB pro Datei"
          },
          {
            "Punkt": "Selbst gehostete Web-App",
            "Laut Quellen": "Python 3.10 bis 3.13 und FFmpeg"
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
          "**Bild-Upscaling** in vier Modi (Quick, Quality, Enhance, Ultra) bis 8K.",
          "**Video-Upscaling** auf 4K, entweder über FFmpeg oder Bild für Bild mit Real-ESRGAN.",
          "**Bereinigung:** Hintergrundentfernung, Entrauschen, Entschärfen, Objektradierer und Restaurierung alter Fotos.",
          "**Audio:** Gesangsentfernung, Rauschentfernung, Mastering und Tag-Editor.",
          "**Stapelverarbeitung** für Bildordner und mehrere Videos.",
          "**Speichern:** Fertige Ergebnisse landen standardmäßig in Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Entwickler werden Dateien lokal verarbeitet, am Desktop ohne Telemetrie oder Analyse.** Die [Android-Datenschutzrichtlinie](https://matily.org/nextgenup/privacy-policy-android), Stand 11. November 2026, gibt an, dass die App keine Daten erhebt.",
          "Beschriebener Netzwerkverkehr: Modell-Downloads von GitHub oder Hugging Face und die Update-Prüfung der Desktop-App beim Start. Im App-Datenordner verbliebene Dateien werden nach 24 Stunden entfernt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Entwicklers. PromptQuorum hat weder den Netzwerkverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tempo und Ergebnisqualität.** Ein unabhängiger Benchmark wurde nicht gefunden, PromptQuorum hat keinen durchgeführt.",
          "**Einrichtung der Gesichtsrestaurierung.** Wir haben nicht geprüft, woher die Modelldatei kommt oder ob der Schritt funktioniert.",
          "**Offline-Verhalten.** Nach dem ersten Modell-Download nicht getestet.",
          "**Rechtlicher Betreiber.** Weder Firmenanschrift noch Impressum gefunden."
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
            "App": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Auf Bilder ausgerichteter Desktop-Upscaler; Video- oder Audiowerkzeuge sind hier nicht genannt"
          },
          {
            "App": "[LocalSR](/de/power-local-llm/localsr-review)",
            "Plattformen": "Mac, Windows, Linux, iOS, Android (beta)",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Upscaler auch für iOS und als Beta für Android"
          },
          {
            "App": "[chaiNNer](/de/power-local-llm/chainner-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Knotenbasierte Bildverarbeitung für eigene Abläufe"
          }
        ],
        "note": "Prüfen Sie die Projektseiten auf aktuelle Angaben; keines wurde im Test mit NextGenUp verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist NextGenUp kostenlos?",
            "a": "Ja, der Entwickler veröffentlicht die App unter MIT-Lizenz ohne Abo, Konto oder Wasserzeichen."
          },
          {
            "q": "Braucht NextGenUp eine GPU?",
            "a": "Nein. Laut Entwickler läuft sie auf der CPU. Tempoangaben sind nicht veröffentlicht."
          },
          {
            "q": "Gibt es eine iPhone-App?",
            "a": "Noch nicht. Laut README folgen iPhone und iPad; die Android-App gibt es bei Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "NextGenUp bündelt viele Bild-, Video- und Audiowerkzeuge in einer kostenlosen MIT-App mit signierten Desktop-Installern. Der wichtigste Haken: Die Gesichtsrestaurierung braucht trotz der Website-Formulierung eine von Hand ergänzte Modelldatei, und das CPU-Tempo ist nicht gemessen. Geeignet für alle, die einen Offline-Werkzeugkasten wollen und eine Datei selbst einfügen können; wer nur Bilder vergrößert, greift eher zu einem schlankeren Werkzeug."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — Produktangaben und Plattformen, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/riponcm/nextgenUp) — Funktionen, Modelle und Voraussetzungen, gelesen am 25. Dezember 2026.",
          "[Release v1.3.0](https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0) — Release-Notizen, Signierung und Dateien, 31. Oktober 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — Aussage, dass GFPGAN nicht mitgeliefert wird.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — Standard-Netzwerkadresse des Web-Modus.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — Umgang der Android-App mit Daten.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — Android-Vertrieb."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Upscayl im Test](/de/power-local-llm/upscayl-review) — kostenloses KI-Upscaling für den Desktop",
          "[LocalSR im Test](/de/power-local-llm/localsr-review) — kostenloser Upscaler für Desktop und Handy",
          "[chaiNNer im Test](/de/power-local-llm/chainner-review) — knotenbasierte Bildverarbeitung",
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
    "theme": "Image & Video Generation",
    "title": "Test de NextGenUp : agrandisseur gratuit à IA locale",
    "seoTitle": "NextGenUp et les visages : un modèle à ajouter soi-même",
    "intro": "NextGenUp est un outil gratuit sous licence MIT, publié sur matily.org, pour agrandir et traiter des médias sous Windows, macOS, Linux et Android ; selon l’auteur, les fichiers sont traités sur l’appareil. Dernière version : 1.3.0 du 31 octobre 2026. Ce test reprend le site officiel, le dépôt et la fiche de la boutique ; PromptQuorum n’a ni installé ni testé NextGenUp.",
    "metaDescription": "NextGenUp est un outil d’agrandissement gratuit sous licence MIT, mais l’installateur de bureau n’inclut pas le modèle de restauration des visages.",
    "twitterDescription": "NextGenUp est un outil d’agrandissement gratuit sous licence MIT, mais l’installateur de bureau n’inclut pas le modèle de restauration des visages.",
    "audience": "Les personnes qui veulent agrandir ou nettoyer photos, vidéos et sons sur leur ordinateur ou leur téléphone et en connaître d’abord les limites.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "avis nextgenup",
      "agrandisseur ia gratuit open source",
      "nextgenup restauration visage",
      "agrandir vidéo 4k en local",
      "alternative gratuite à topaz"
    ],
    "leadAnswerBlock": "**NextGenUp est un agrandisseur gratuit à IA locale dont l’installateur de bureau ne contient pas le modèle de restauration des visages.** Le site dit GFPGAN intégré, mais le fichier de build indique que vous ajoutez vous-même ce modèle d’environ 340 Mo.",
    "quickAnswerTop": {
      "fr": {
        "question": "NextGenUp restaure-t-il les visages dès l’installation ?",
        "answer": "Pas dans l’application de bureau. Le fichier de build exclut le modèle GFPGAN d’environ 340 Mo, et le README demande de placer GFPGANv1.4.onnx dans le dossier models des données de l’application.",
        "bullets": [
          "Gratuit sous licence MIT, sans compte.",
          "Images jusqu’à 8K et vidéo jusqu’à 4K, selon l’auteur.",
          "Certains modèles se téléchargent au premier usage.",
          "Pas encore d’application iPhone ou iPad."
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
        "label": "Avant d’installer NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que NextGenUp ?",
        "anchor": "what-is-nextgenup"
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
            "text": "NextGenUp est une application libre et gratuite qui, selon son auteur, agrandit et nettoie photos, vidéos et sons sur votre appareil."
          },
          {
            "type": "plain-terms",
            "text": "Vous déposez un fichier, choisissez un outil comme l’agrandissement ou le retrait des voix, et l’application écrit un nouveau fichier sans envoyer le vôtre à un serveur."
          }
        ],
        "items": [
          "Version 1.3.0, publiée le 31 octobre 2026.",
          "Licence : MIT ; FFmpeg, fourni avec, garde sa licence GPL.",
          "Installateurs pour Windows, macOS et Linux, et application Android sur Google Play.",
          "Selon les notes de version, les installateurs Windows et Mac sont signés et les applications Mac notariées.",
          "Le modèle de restauration des visages s’ajoute à la main sur ordinateur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tout provient du site, du dépôt et de la fiche de la boutique, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré l’application."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer NextGenUp",
        "content": "**La restauration des visages sur ordinateur exige un fichier de modèle absent de l’installateur.**",
        "items": [
          "Visages : le [fichier de build](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) précise que le modèle GFPGAN n’est volontairement pas inclus, alors que le site le présente comme intégré.",
          "Vitesse : le site dit que le GPU est utilisé s’il existe, mais les outils d’IA côté serveur, dans le code lu ici, ne demandent que le processeur. Les modes navigateur peuvent utiliser WebGPU.",
          "Téléchargements : des outils comme la suppression d’arrière-plan (environ 224 Mo) et la gomme (environ 208 Mo) récupèrent leur modèle au premier usage.",
          "Réseau : le mode web auto-hébergé écoute par défaut sur toutes les interfaces réseau, et nous n’avons trouvé dans le code aucune option de mot de passe ou de connexion.",
          "Alternatives : [Upscayl](/fr/power-local-llm/upscayl-review), [LocalSR](/fr/power-local-llm/localsr-review) ou [chaiNNer](/fr/power-local-llm/chainner-review), tous gratuits et libres."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé NextGenUp."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "Qu’est-ce que NextGenUp ?",
        "content": [
          "**NextGenUp réunit dans une application l’agrandissement d’images et de vidéos avec des outils de restauration et d’audio.** On y trouve la suppression d’arrière-plan, le débruitage et la correction du flou, une gomme d’objets, la colorisation de vieilles photos, le retrait des voix et du bruit, le mastering et un éditeur de tags.",
          "L’auteur est Ripon Chandra Malo, qui publie sous matily.org. La politique lue ne cite aucun pays."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez NextGenUp depuis la [page officielle](https://matily.org/nextgenup/) ou la page des versions sur GitHub ; c’est gratuit.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Détails": "[Installateur EXE ou MSI](https://github.com/riponcm/nextgenUp/releases/latest) ; Windows 10 ou 11, 64 bits"
          },
          {
            "Option": "macOS",
            "Détails": "[DMG pour Apple Silicon ou Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Linux",
            "Détails": "[AppImage ou rpm Fedora](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Android",
            "Détails": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Option": "Site web",
            "Détails": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[Politique de confidentialité Android](https://matily.org/nextgenup/privacy-policy-android) ; aucune politique propre au bureau trouvée"
          },
          {
            "Option": "Code source",
            "Détails": "[Dépôt GitHub](https://github.com/riponcm/nextgenUp)"
          }
        ],
        "note": "Le site cite aussi un paquet .deb, mais les fichiers de la version 1.3.0 comprennent un AppImage et un rpm Fedora, sans .deb."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "content": [
          "**Aucune quantité minimale de RAM ou de mémoire graphique n’est publiée.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Ordinateur",
            "Selon les sources": "Windows 10 ou 11 (64 bits), macOS (Apple Silicon ou Intel) ou Linux"
          },
          {
            "Élément": "Carte graphique",
            "Selon les sources": "Non requise ; selon l’auteur, l’application fonctionne sur le processeur"
          },
          {
            "Élément": "Téléchargements",
            "Selon les sources": "Modèles optionnels d’environ 8 à 224 Mo ; GFPGAN environ 340 Mo, ajouté à la main"
          },
          {
            "Élément": "Limite d’envoi",
            "Selon les sources": "2 Go par fichier"
          },
          {
            "Élément": "Application web auto-hébergée",
            "Selon les sources": "Python 3.10 à 3.13 et FFmpeg"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions sont décrites par l’auteur ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Agrandissement d’images** en quatre modes (Quick, Quality, Enhance, Ultra) jusqu’à 8K.",
          "**Agrandissement vidéo** en 4K, via FFmpeg ou image par image avec Real-ESRGAN.",
          "**Nettoyage :** suppression d’arrière-plan, débruitage, correction du flou, gomme d’objets et restauration de vieilles photos.",
          "**Audio :** retrait des voix, réduction du bruit, mastering et éditeur de tags.",
          "**Traitement par lots** de dossiers d’images et de plusieurs vidéos.",
          "**Enregistrement :** les résultats sont copiés par défaut dans Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon l’auteur, les fichiers sont traités en local, sans télémétrie ni analyse sur ordinateur.** La [politique Android](https://matily.org/nextgenup/privacy-policy-android), mise à jour le 11 novembre 2026, indique que l’application ne collecte aucune donnée.",
          "Trafic réseau décrit par les sources : téléchargement des modèles depuis GitHub ou Hugging Face et recherche de mise à jour au lancement. Les fichiers restés dans les données de l’application sont supprimés après 24 heures."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit des déclarations de l’auteur. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse et qualité.** Aucun test indépendant trouvé, et PromptQuorum n’en a fait aucun.",
          "**Mise en place de la restauration des visages.** Nous n’avons pas vérifié où obtenir le fichier ni si l’étape fonctionne.",
          "**Fonctionnement hors ligne.** Non testé après le premier téléchargement.",
          "**Responsable légal.** Ni adresse d’entreprise ni mentions légales trouvées."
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
            "Application": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Agrandisseur d’images pour ordinateur ; aucun outil vidéo ou audio mentionné ici"
          },
          {
            "Application": "[LocalSR](/fr/power-local-llm/localsr-review)",
            "Plateformes": "Mac, Windows, Linux, iOS, Android (beta)",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Agrandisseur couvrant aussi iOS et, en bêta, Android"
          },
          {
            "Application": "[chaiNNer](/fr/power-local-llm/chainner-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Traitement d’images par nœuds pour créer ses propres chaînes"
          }
        ],
        "note": "Consultez la page de chaque projet pour les informations à jour ; aucun n’a été comparé à NextGenUp par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "NextGenUp est-il gratuit ?",
            "a": "Oui, l’auteur le publie sous licence MIT, sans abonnement, compte ni filigrane."
          },
          {
            "q": "NextGenUp exige-t-il un GPU ?",
            "a": "Non. Selon l’auteur, il fonctionne sur le processeur. Aucun chiffre de vitesse n’est publié."
          },
          {
            "q": "Existe-t-il une application iPhone ?",
            "a": "Pas encore. Le README annonce iPhone et iPad ; la version Android est sur Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "NextGenUp réunit beaucoup d’outils image, vidéo et audio dans une application MIT gratuite, avec des installateurs signés. Le principal écueil : la restauration des visages demande un fichier de modèle ajouté à la main malgré la mention « intégré » du site, et la vitesse sur processeur n’est pas mesurée. Elle convient à qui veut une boîte à outils hors ligne et sait ajouter un fichier ; pour agrandir seulement des images, un outil plus ciblé peut suffire."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — affirmations et plateformes, lues le 25 décembre 2026.",
          "[README](https://github.com/riponcm/nextgenUp) — fonctions, modèles et configuration, lus le 25 décembre 2026.",
          "[Release v1.3.0](https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0) — notes de version, signature et fichiers, 31 octobre 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — la mention que GFPGAN n’est pas inclus.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — l’adresse réseau par défaut du mode web.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — l’usage des données par l’application Android.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — distribution Android."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test d’Upscayl](/fr/power-local-llm/upscayl-review) — agrandissement IA gratuit sur ordinateur",
          "[Test de LocalSR](/fr/power-local-llm/localsr-review) — agrandisseur gratuit pour ordinateur et téléphone",
          "[Test de chaiNNer](/fr/power-local-llm/chainner-review) — traitement d’images par nœuds",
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
    "theme": "Image & Video Generation",
    "title": "Análisis de NextGenUp: ampliador gratuito con IA local",
    "seoTitle": "NextGenUp y las caras: el modelo que debes añadir tú",
    "intro": "NextGenUp es un ampliador y conjunto de herramientas multimedia gratuito con licencia MIT, de matily.org, para Windows, macOS, Linux y Android; según su autor, procesa los archivos en el propio dispositivo. Última versión: 1.3.0 del 31 de octubre de 2026. Este análisis recoge la web oficial, el repositorio y la ficha de la tienda; PromptQuorum no ha instalado ni probado NextGenUp.",
    "metaDescription": "NextGenUp es un ampliador gratuito con licencia MIT para escritorio y Android, pero el instalador de escritorio no trae el modelo para restaurar caras.",
    "twitterDescription": "NextGenUp es un ampliador gratuito con licencia MIT para escritorio y Android, pero el instalador de escritorio no trae el modelo para restaurar caras.",
    "audience": "Personas que quieren ampliar o limpiar fotos, vídeo y audio en su ordenador o móvil y conocer antes los límites.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup opiniones",
      "ampliador de imágenes ia gratis open source",
      "nextgenup restaurar caras",
      "ampliar vídeo a 4k en local",
      "alternativa gratis a topaz"
    ],
    "leadAnswerBlock": "**NextGenUp es un ampliador gratuito con IA local cuyo instalador de escritorio no incluye el modelo para restaurar caras.** La web dice que GFPGAN viene incluido, pero el archivo de compilación indica que añades tú el modelo de unos 340 MB.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Restaura NextGenUp las caras nada más instalarlo?",
        "answer": "No en la aplicación de escritorio. El archivo de compilación deja fuera el modelo GFPGAN de unos 340 MB, y el README pide colocar GFPGANv1.4.onnx en la carpeta models de los datos de la aplicación.",
        "bullets": [
          "Gratis con licencia MIT, sin cuenta.",
          "Imágenes hasta 8K y vídeo hasta 4K, según el autor.",
          "Algunos modelos se descargan al primer uso.",
          "Aún no hay app para iPhone ni iPad."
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
        "label": "Antes de instalar NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es NextGenUp?",
        "anchor": "what-is-nextgenup"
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
            "text": "NextGenUp es una aplicación gratuita y de código abierto que, según su autor, amplía y limpia fotos, vídeo y audio en tu propio dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Arrastras un archivo, eliges una herramienta como ampliar o quitar voces, y la app crea un archivo nuevo sin enviar el tuyo a un servidor."
          }
        ],
        "items": [
          "Versión 1.3.0, publicada el 31 de octubre de 2026.",
          "Licencia: MIT; el FFmpeg incluido conserva su licencia GPL.",
          "Instaladores para Windows, macOS y Linux, y app para Android en Google Play.",
          "Según las notas de la versión, los instaladores de Windows y Mac están firmados y las apps de Mac notarizadas.",
          "El modelo para restaurar caras se añade a mano en el ordenador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Todo procede de la web, el repositorio y la ficha de la tienda, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido la aplicación."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar NextGenUp",
        "content": "**Restaurar caras en el ordenador requiere un archivo de modelo que el instalador no incluye.**",
        "items": [
          "Caras: el [archivo de compilación](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) indica que el modelo GFPGAN no se incluye a propósito, aunque la web lo presenta como incluido.",
          "Velocidad: la web dice que usa la GPU si la hay, pero las herramientas de IA del servidor en el código leído solo solicitan la CPU. Los modos del navegador pueden usar WebGPU.",
          "Descargas: herramientas como quitar el fondo (unos 224 MB) y el borrador (unos 208 MB) descargan su modelo al primer uso.",
          "Red: el modo web autoalojado escucha por defecto en todas las interfaces de red, y no encontramos en su código ninguna opción de contraseña o inicio de sesión.",
          "Alternativas: [Upscayl](/es/power-local-llm/upscayl-review), [LocalSR](/es/power-local-llm/localsr-review) o [chaiNNer](/es/power-local-llm/chainner-review), todos gratuitos y de código abierto."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado NextGenUp."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "¿Qué es NextGenUp?",
        "content": [
          "**NextGenUp reúne en una sola app el aumento de resolución de imágenes y vídeo con herramientas de restauración y audio.** Incluye quitar fondos, reducir ruido y desenfoque, un borrador de objetos, colorear fotos antiguas, quitar voces y ruido, masterización y un editor de etiquetas.",
          "El autor es Ripon Chandra Malo, que publica bajo matily.org. La política leída no menciona ningún país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga NextGenUp desde la [página oficial](https://matily.org/nextgenup/) o la página de versiones en GitHub; es gratis.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Detalles": "[Instalador EXE o MSI](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 u 11 de 64 bits"
          },
          {
            "Opción": "macOS",
            "Detalles": "[DMG para Apple Silicon o Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Opción": "Linux",
            "Detalles": "[AppImage o rpm de Fedora](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Opción": "Android",
            "Detalles": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Opción": "Web",
            "Detalles": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[Política de privacidad de Android](https://matily.org/nextgenup/privacy-policy-android); no se encontró una propia de escritorio"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[Repositorio de GitHub](https://github.com/riponcm/nextgenUp)"
          }
        ],
        "note": "La web también menciona un paquete .deb, pero los archivos de la versión 1.3.0 incluyen un AppImage y un rpm de Fedora, sin .deb."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**No se publica un mínimo de RAM ni de memoria gráfica.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Ordenador",
            "Lo que dicen las fuentes": "Windows 10 u 11 (64 bits), macOS (Apple Silicon o Intel) o Linux"
          },
          {
            "Elemento": "Tarjeta gráfica",
            "Lo que dicen las fuentes": "No es obligatoria; según el autor funciona con la CPU"
          },
          {
            "Elemento": "Descargas",
            "Lo que dicen las fuentes": "Modelos opcionales de unos 8 a 224 MB; GFPGAN unos 340 MB, añadido a mano"
          },
          {
            "Elemento": "Límite de subida",
            "Lo que dicen las fuentes": "2 GB por archivo"
          },
          {
            "Elemento": "App web autoalojada",
            "Lo que dicen las fuentes": "Python 3.10 a 3.13 y FFmpeg"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**El autor describe estas funciones; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Ampliación de imágenes** en cuatro modos (Quick, Quality, Enhance, Ultra) hasta 8K.",
          "**Ampliación de vídeo** a 4K, con FFmpeg o fotograma a fotograma con Real-ESRGAN.",
          "**Limpieza:** quitar fondos, reducir ruido y desenfoque, borrar objetos y restaurar fotos antiguas.",
          "**Audio:** quitar voces, quitar ruido, masterización y editor de etiquetas.",
          "**Procesamiento por lotes** de carpetas de imágenes y varios vídeos.",
          "**Guardado:** los resultados se copian por defecto en Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el autor, los archivos se procesan en local, sin telemetría ni analítica en el ordenador.** La [política de Android](https://matily.org/nextgenup/privacy-policy-android), actualizada el 11 de noviembre de 2026, indica que la app no recoge datos.",
          "Tráfico de red que describen las fuentes: descarga de modelos desde GitHub o Hugging Face y comprobación de actualizaciones al arrancar. Los archivos que quedan en los datos de la app se eliminan a las 24 horas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad y calidad.** No se halló ninguna prueba independiente y PromptQuorum no hizo ninguna.",
          "**Preparación de la restauración de caras.** No comprobamos dónde obtener el archivo ni si el paso funciona.",
          "**Uso sin conexión.** No probado tras la primera descarga.",
          "**Responsable legal.** No se encontró dirección de empresa ni aviso legal."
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
            "App": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Ampliador de imágenes para escritorio; aquí no constan herramientas de vídeo o audio"
          },
          {
            "App": "[LocalSR](/es/power-local-llm/localsr-review)",
            "Plataformas": "Mac, Windows, Linux, iOS, Android (beta)",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Ampliador que también cubre iOS y, en beta, Android"
          },
          {
            "App": "[chaiNNer](/es/power-local-llm/chainner-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Procesado de imágenes por nodos para crear tus propios flujos"
          }
        ],
        "note": "Consulta la página de cada proyecto para datos actuales; ninguno se comparó con NextGenUp en una prueba."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis NextGenUp?",
            "a": "Sí, el autor lo publica con licencia MIT, sin suscripción, cuenta ni marca de agua."
          },
          {
            "q": "¿Necesita NextGenUp una GPU?",
            "a": "No. Según el autor funciona con la CPU. No publica cifras de velocidad."
          },
          {
            "q": "¿Hay app para iPhone?",
            "a": "Todavía no. El README anuncia iPhone y iPad; la de Android está en Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "NextGenUp reúne muchas herramientas de imagen, vídeo y audio en una app MIT gratuita con instaladores firmados. El principal inconveniente es que restaurar caras exige añadir a mano un archivo de modelo pese a que la web lo da por incluido, y la velocidad con CPU no está medida. Encaja con quien quiere un conjunto sin conexión y puede añadir un archivo; si solo amplías imágenes, una herramienta más concreta puede bastar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — afirmaciones y plataformas, leídas el 25 de diciembre de 2026.",
          "[README](https://github.com/riponcm/nextgenUp) — funciones, modelos y requisitos, leídos el 25 de diciembre de 2026.",
          "[Release v1.3.0](https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0) — notas de la versión, firma y archivos, 31 de octubre de 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — la indicación de que GFPGAN no se incluye.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — la dirección de red predeterminada del modo web.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — qué hace la app de Android con los datos.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — distribución para Android."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Upscayl](/es/power-local-llm/upscayl-review) — ampliación gratuita con IA en el escritorio",
          "[Análisis de LocalSR](/es/power-local-llm/localsr-review) — ampliador gratuito para ordenador y móvil",
          "[Análisis de chaiNNer](/es/power-local-llm/chainner-review) — procesado de imágenes por nodos",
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
    "theme": "Image & Video Generation",
    "title": "Análise do NextGenUp: ampliador grátis com IA local",
    "seoTitle": "NextGenUp e rostos: o modelo que você precisa adicionar",
    "intro": "O NextGenUp é um ampliador e conjunto de ferramentas de mídia gratuito, com licença MIT, do matily.org, para Windows, macOS, Linux e Android; segundo o autor, os arquivos são processados no próprio aparelho. Versão mais recente: 1.3.0, de 31 de outubro de 2026. Esta análise reúne o site oficial, o repositório e a página da loja; o PromptQuorum não instalou nem testou o NextGenUp.",
    "metaDescription": "O NextGenUp é um ampliador grátis com licença MIT para desktop e Android, mas o instalador de desktop não traz o modelo de restauração de rostos.",
    "twitterDescription": "O NextGenUp é um ampliador grátis com licença MIT para desktop e Android, mas o instalador de desktop não traz o modelo de restauração de rostos.",
    "audience": "Quem quer ampliar ou limpar fotos, vídeos e áudio no próprio computador ou celular e conhecer antes os limites.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup análise",
      "ampliador de imagem ia grátis open source",
      "nextgenup restaurar rosto",
      "aumentar vídeo para 4k local",
      "alternativa grátis ao topaz"
    ],
    "leadAnswerBlock": "**O NextGenUp é um ampliador grátis com IA local cujo instalador de desktop não inclui o modelo de restauração de rostos.** O site diz que o GFPGAN vem incluído, mas o arquivo de compilação indica que você adiciona o modelo de cerca de 340 MB.",
    "quickAnswerTop": {
      "pt": {
        "question": "O NextGenUp restaura rostos logo após a instalação?",
        "answer": "Não no aplicativo de desktop. O arquivo de compilação deixa de fora o modelo GFPGAN de cerca de 340 MB, e o README pede para colocar GFPGANv1.4.onnx na pasta models dos dados do aplicativo.",
        "bullets": [
          "Grátis sob licença MIT, sem conta.",
          "Imagens até 8K e vídeo até 4K, segundo o autor.",
          "Alguns modelos são baixados no primeiro uso.",
          "Ainda não há app para iPhone ou iPad."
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
        "label": "Antes de instalar o NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o NextGenUp?",
        "anchor": "what-is-nextgenup"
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
            "text": "O NextGenUp é um aplicativo gratuito e de código aberto que, segundo o autor, amplia e limpa fotos, vídeos e áudio no seu aparelho."
          },
          {
            "type": "plain-terms",
            "text": "Você solta um arquivo, escolhe uma ferramenta como ampliar ou remover vocais, e o app grava um novo arquivo sem enviar o seu a um servidor."
          }
        ],
        "items": [
          "Versão 1.3.0, lançada em 31 de outubro de 2026.",
          "Licença: MIT; o FFmpeg incluído mantém sua licença GPL.",
          "Instaladores para Windows, macOS e Linux, além de app para Android no Google Play.",
          "Segundo as notas da versão, os instaladores de Windows e Mac são assinados e os apps de Mac notarizados.",
          "O modelo de restauração de rostos é adicionado à mão no computador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tudo vem do site, do repositório e da página da loja, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o aplicativo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o NextGenUp",
        "content": "**Restaurar rostos no computador exige um arquivo de modelo que o instalador não traz.**",
        "items": [
          "Rostos: o [arquivo de compilação](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) informa que o modelo GFPGAN não é incluído de propósito, embora o site o apresente como incluído.",
          "Velocidade: o site diz que usa a GPU quando há uma, mas as ferramentas de IA do servidor no código lido pedem apenas a CPU. Os modos de navegador podem usar WebGPU.",
          "Downloads: ferramentas como remoção de fundo (cerca de 224 MB) e borracha (cerca de 208 MB) baixam o modelo no primeiro uso.",
          "Rede: o modo web auto-hospedado escuta por padrão em todas as interfaces de rede, e não encontramos no código opção de senha ou login.",
          "Alternativas: [Upscayl](/pt/power-local-llm/upscayl-review), [LocalSR](/pt/power-local-llm/localsr-review) ou [chaiNNer](/pt/power-local-llm/chainner-review), todos grátis e de código aberto."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o NextGenUp."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "O que é o NextGenUp?",
        "content": [
          "**O NextGenUp junta em um só app a ampliação de imagens e vídeos com ferramentas de restauração e áudio.** Há remoção de fundo, redução de ruído e desfoque, borracha de objetos, colorização de fotos antigas, remoção de vocais e ruído, masterização e editor de tags.",
          "O autor é Ripon Chandra Malo, que publica sob matily.org. A política lida não cita nenhum país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o NextGenUp na [página oficial](https://matily.org/nextgenup/) ou na página de versões no GitHub; é grátis.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Detalhes": "[Instalador EXE ou MSI](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 ou 11, 64 bits"
          },
          {
            "Opção": "macOS",
            "Detalhes": "[DMG para Apple Silicon ou Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Opção": "Linux",
            "Detalhes": "[AppImage ou rpm do Fedora](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Opção": "Android",
            "Detalhes": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Opção": "Site",
            "Detalhes": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[Política de privacidade do Android](https://matily.org/nextgenup/privacy-policy-android); nenhuma política própria de desktop foi encontrada"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[Repositório no GitHub](https://github.com/riponcm/nextgenUp)"
          }
        ],
        "note": "O site também cita um pacote .deb, mas os arquivos da versão 1.3.0 trazem um AppImage e um rpm do Fedora, sem .deb."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**Não há mínimo publicado de RAM nem de memória de vídeo.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Computador",
            "O que dizem as fontes": "Windows 10 ou 11 (64 bits), macOS (Apple Silicon ou Intel) ou Linux"
          },
          {
            "Item": "Placa de vídeo",
            "O que dizem as fontes": "Não é obrigatória; segundo o autor, roda na CPU"
          },
          {
            "Item": "Downloads",
            "O que dizem as fontes": "Modelos opcionais de cerca de 8 a 224 MB; GFPGAN com cerca de 340 MB, adicionado à mão"
          },
          {
            "Item": "Limite de envio",
            "O que dizem as fontes": "2 GB por arquivo"
          },
          {
            "Item": "App web auto-hospedado",
            "O que dizem as fontes": "Python 3.10 a 3.13 e FFmpeg"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**O autor descreve estes recursos; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Ampliação de imagens** em quatro modos (Quick, Quality, Enhance, Ultra) até 8K.",
          "**Ampliação de vídeo** para 4K, com FFmpeg ou quadro a quadro com Real-ESRGAN.",
          "**Limpeza:** remoção de fundo, redução de ruído e desfoque, borracha de objetos e restauração de fotos antigas.",
          "**Áudio:** remoção de vocais, remoção de ruído, masterização e editor de tags.",
          "**Processamento em lote** de pastas de imagens e vários vídeos.",
          "**Salvamento:** os resultados são copiados por padrão para Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o autor, os arquivos são processados localmente, sem telemetria nem análise no computador.** A [política do Android](https://matily.org/nextgenup/privacy-policy-android), atualizada em 11 de novembro de 2026, diz que o app não coleta dados.",
          "Tráfego de rede descrito pelas fontes: download de modelos do GitHub ou Hugging Face e verificação de atualização ao abrir. Arquivos que ficam nos dados do app são removidos após 24 horas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor. O PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade e qualidade.** Não encontramos teste independente e o PromptQuorum não fez nenhum.",
          "**Preparação da restauração de rostos.** Não verificamos onde obter o arquivo nem se o passo funciona.",
          "**Uso offline.** Não testado após o primeiro download.",
          "**Responsável legal.** Não foi encontrado endereço de empresa nem aviso legal."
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
            "App": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Ampliador de imagens para desktop; aqui não constam ferramentas de vídeo ou áudio"
          },
          {
            "App": "[LocalSR](/pt/power-local-llm/localsr-review)",
            "Plataformas": "Mac, Windows, Linux, iOS, Android (beta)",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Ampliador que também atende iOS e, em beta, Android"
          },
          {
            "App": "[chaiNNer](/pt/power-local-llm/chainner-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Processamento de imagens em nós para montar fluxos próprios"
          }
        ],
        "note": "Confira a página de cada projeto para dados atuais; nenhum foi comparado ao NextGenUp em teste."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O NextGenUp é grátis?",
            "a": "Sim, o autor o publica sob licença MIT, sem assinatura, conta ou marca d’água."
          },
          {
            "q": "O NextGenUp precisa de GPU?",
            "a": "Não. Segundo o autor, roda na CPU. Não há números de velocidade publicados."
          },
          {
            "q": "Existe app para iPhone?",
            "a": "Ainda não. O README anuncia iPhone e iPad; o de Android está no Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O NextGenUp reúne muitas ferramentas de imagem, vídeo e áudio em um app MIT gratuito com instaladores assinados. O principal porém é que restaurar rostos exige adicionar à mão um arquivo de modelo, apesar de o site dizer que vem incluído, e a velocidade na CPU não foi medida. Serve a quem quer um conjunto offline e consegue adicionar um arquivo; para só ampliar imagens, uma ferramenta mais focada pode bastar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — afirmações e plataformas, lidas em 25 de dezembro de 2026.",
          "[README](https://github.com/riponcm/nextgenUp) — recursos, modelos e requisitos, lidos em 25 de dezembro de 2026.",
          "[Release v1.3.0](https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0) — notas da versão, assinatura e arquivos, 31 de outubro de 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — a informação de que o GFPGAN não é incluído.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — o endereço de rede padrão do modo web.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — o que o app Android faz com os dados.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — distribuição para Android."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Upscayl](/pt/power-local-llm/upscayl-review) — ampliação grátis com IA no desktop",
          "[Análise do LocalSR](/pt/power-local-llm/localsr-review) — ampliador grátis para computador e celular",
          "[Análise do chaiNNer](/pt/power-local-llm/chainner-review) — processamento de imagens em nós",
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
    "theme": "Image & Video Generation",
    "title": "NextGenUpレビュー：無料のローカルAI拡大ツール",
    "seoTitle": "NextGenUpの顔復元はモデルを自分で追加する必要あり",
    "intro": "NextGenUpはmatily.orgが公開する、MITライセンスの無料の拡大・メディア処理ツールです。Windows、macOS、Linux、Androidに対応し、開発者はファイルを端末内で処理すると説明しています。最新版は2026年10月31日の1.3.0です。本稿は公式サイト、リポジトリ、ストア掲載情報をまとめたもので、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "NextGenUpはMITライセンスの無料拡大ツールですが、デスクトップ版のインストーラーには顔復元モデルが含まれていません。導入前に確認してください。",
    "twitterDescription": "NextGenUpはMITライセンスの無料拡大ツールですが、デスクトップ版のインストーラーには顔復元モデルが含まれていません。導入前に確認してください。",
    "audience": "写真・動画・音声を自分のパソコンやスマートフォンで処理したく、先に制約を知りたい人向け。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup レビュー",
      "無料 AI アップスケーラー オープンソース",
      "nextgenup 顔復元",
      "ローカル 動画 4K アップスケール",
      "Topaz 代替 無料"
    ],
    "leadAnswerBlock": "**NextGenUpは無料のローカルAI拡大ツールですが、デスクトップ版のインストーラーには顔復元モデルが含まれていません。** サイトはGFPGANを同梱と説明していますが、ビルド用ファイルでは約340MBのモデルを利用者が追加する形です。",
    "quickAnswerTop": {
      "ja": {
        "question": "NextGenUpはインストール直後から顔を復元できますか。",
        "answer": "デスクトップ版ではできません。ビルド用ファイルは約340MBのGFPGANモデルを除いており、READMEはGFPGANv1.4.onnxをアプリデータのmodelsフォルダーに置くよう案内しています。",
        "bullets": [
          "MITライセンスで無料、アカウント不要。",
          "開発者によると画像は8K、動画は4Kまで。",
          "一部のモデルは初回利用時にダウンロード。",
          "iPhone・iPad版はまだありません。"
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
        "label": "NextGenUpをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "NextGenUpとは",
        "anchor": "what-is-nextgenup"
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
            "text": "NextGenUpは、開発者によると写真・動画・音声を端末内で拡大・調整できる無料のオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ファイルを入れて拡大やボーカル除去などの機能を選ぶと、ファイルをサーバーに送らずに新しいファイルが作られます。"
          }
        ],
        "items": [
          "バージョン1.3.0、2026年10月31日公開。",
          "ライセンスはMIT。同梱のFFmpegはGPLのまま。",
          "Windows、macOS、Linux用インストーラーとGoogle PlayのAndroidアプリ。",
          "リリースノートによるとWindowsとMacの配布物は署名済みで、Mac版は公証済み。",
          "デスクトップ版の顔復元モデルは手動で追加します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "内容はすべて2026年12月25日に確認した公式サイト、リポジトリ、ストア掲載情報によります。PromptQuorumは導入、実行、測定をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "NextGenUpをインストールする前に",
        "content": "**デスクトップ版で顔を復元するには、インストーラーにないモデルファイルが必要です。**",
        "items": [
          "顔：[ビルド用ファイル](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec)にはGFPGANモデルを意図的に同梱しないと書かれていますが、サイトは同梱と説明しています。",
          "速度：サイトはGPUがあれば使うとしていますが、確認したソースのサーバー側AI機能はCPUのみを指定しています。ブラウザー版はWebGPUを使えます。",
          "ダウンロード：背景除去（約224MB）や消しゴム（約208MB）などは初回利用時にモデルを取得します。",
          "ネットワーク：自前で動かすWeb版は既定ですべてのネットワークインターフェースで待ち受け、コードにはパスワードやログインの設定が見当たりませんでした。",
          "代替：[Upscayl](/ja/power-local-llm/upscayl-review)、[LocalSR](/ja/power-local-llm/localsr-review)、[chaiNNer](/ja/power-local-llm/chainner-review)はいずれも無料のオープンソースです。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはNextGenUpを導入もテストもしていません。"
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "NextGenUpとは",
        "content": [
          "**NextGenUpは画像と動画の拡大に、復元と音声の機能をまとめたアプリです。** 背景除去、ノイズとぼけの除去、不要物の消去、古い写真の着色、ボーカルと雑音の除去、マスタリング、タグ編集を備えます。",
          "開発者はRipon Chandra Maloで、matily.orgとして公開しています。確認したポリシーに国の記載はありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**NextGenUpは[公式ページ](https://matily.org/nextgenup/)かGitHubのリリースページから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "内容": "[EXEまたはMSIインストーラー](https://github.com/riponcm/nextgenUp/releases/latest)。Windows 10または11の64ビット"
          },
          {
            "項目": "macOS",
            "内容": "[Apple SiliconまたはIntel用DMG](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "項目": "Linux",
            "内容": "[AppImageまたはFedora用rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "項目": "Android",
            "内容": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "項目": "公式サイト",
            "内容": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[Android版プライバシーポリシー](https://matily.org/nextgenup/privacy-policy-android)。デスクトップ専用のものは見当たりません"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/riponcm/nextgenUp)"
          }
        ],
        "note": "サイトには.debもありますが、1.3.0のリリースにあるのはAppImageとFedora用rpmで、.debはありません。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "content": [
          "**必要なRAMやVRAMの下限は公開されていません。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "デスクトップ",
            "情報源の記載": "Windows 10/11（64ビット）、macOS（Apple SiliconまたはIntel）、Linux"
          },
          {
            "項目": "グラフィックボード",
            "情報源の記載": "必須ではありません。開発者によるとCPUで動作"
          },
          {
            "項目": "ダウンロード",
            "情報源の記載": "任意モデルは約8MBから224MB。GFPGANは約340MBで手動追加"
          },
          {
            "項目": "アップロード上限",
            "情報源の記載": "1ファイル2GB"
          },
          {
            "項目": "自前運用のWeb版",
            "情報源の記載": "Python 3.10～3.13とFFmpeg"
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
          "**画像の拡大：**4モード（Quick、Quality、Enhance、Ultra）で最大8K。",
          "**動画の拡大：**FFmpeg、またはReal-ESRGANによるフレーム単位の処理で4Kへ。",
          "**修復：**背景除去、ノイズ・ぼけの除去、不要物の消去、古い写真の復元。",
          "**音声：**ボーカル除去、雑音除去、マスタリング、タグ編集。",
          "**一括処理：**画像フォルダーや複数の動画に対応。",
          "**保存：**結果は既定でDocuments/NextGenUpにコピーされます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者によるとファイルはローカルで処理され、デスクトップ版にテレメトリや解析はありません。** 2026年11月11日更新の[Android版ポリシー](https://matily.org/nextgenup/privacy-policy-android)はデータを収集しないとしています。",
          "情報源にある通信は、GitHubかHugging Faceからのモデル取得と、デスクトップ版の起動時の更新確認です。アプリデータに残ったファイルは24時間後に削除されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発者の説明です。PromptQuorumは通信の確認もコードの監査もしていません。"
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "確認できなかったこと",
        "items": [
          "**速度と画質。**独立した測定は見つからず、当サイトも行っていません。",
          "**顔復元の準備。**モデルの入手先や手順が動くかは確認していません。",
          "**オフライン動作。**初回ダウンロード後は未テストです。",
          "**運営者情報。**会社の住所や特定商取引等の表示は見当たりません。"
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
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料／AGPL-3.0",
            "主な違い": "画像拡大に絞ったデスクトップ向け。動画や音声の機能は本稿では確認していません"
          },
          {
            "アプリ": "[LocalSR](/ja/power-local-llm/localsr-review)",
            "対応環境": "Mac, Windows, Linux, iOS, Android (beta)",
            "価格・ライセンス": "無料／AGPL-3.0",
            "主な違い": "iOSと、ベータ版のAndroidにも対応する拡大ツール"
          },
          {
            "アプリ": "[chaiNNer](/ja/power-local-llm/chainner-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料／GPL-3.0",
            "主な違い": "ノードで処理の流れを組む画像処理ツール"
          }
        ],
        "note": "最新情報は各プロジェクトのページで確認してください。NextGenUpとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "NextGenUpは無料ですか。",
            "a": "はい。MITライセンスで、定期購入、アカウント、透かしはありません。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "不要です。開発者によるとCPUで動作します。速度の数値は公開されていません。"
          },
          {
            "q": "iPhoneアプリはありますか。",
            "a": "まだありません。READMEはiPhoneとiPadを予定としています。Android版はGoogle Playにあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "NextGenUpは画像・動画・音声の多くの機能を、署名済みインストーラー付きの無料MITアプリにまとめています。最大の注意点は、サイトの同梱という説明に反して顔復元には手動でモデルを追加する必要があること、そしてCPUでの速度が未測定なことです。オフラインの道具一式がほしくてファイル追加ができる人に向き、画像拡大だけなら専用ツールで足りる場合があります。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — 製品の説明と対応環境。2026年12月25日確認。",
          "[README](https://github.com/riponcm/nextgenUp) — 機能、モデル、要件。2026年12月25日確認。",
          "[Release v1.3.0](https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0) — リリースノート、署名、配布物。2026年10月31日。",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — GFPGANを同梱しないという記述。",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — Web版の既定の待ち受けアドレス。",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — Androidアプリのデータの扱い。",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — Android版の配布。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Upscaylレビュー](/ja/power-local-llm/upscayl-review) — 無料のデスクトップ向けAI拡大",
          "[LocalSRレビュー](/ja/power-local-llm/localsr-review) — パソコンとスマホ向けの無料拡大ツール",
          "[chaiNNerレビュー](/ja/power-local-llm/chainner-review) — ノード式の画像処理",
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
    "theme": "Image & Video Generation",
    "title": "NextGenUp 评测：免费的本地 AI 放大与媒体工具",
    "seoTitle": "NextGenUp 人脸修复：模型需要你自己添加到电脑",
    "intro": "NextGenUp 是 matily.org 发布的免费放大与媒体工具箱，采用 MIT 许可，支持 Windows、macOS、Linux 和 Android；作者称文件在本机处理。最新版本为 2026 年 10 月 31 日发布的 1.3.0。本评测依据官网、代码仓库和应用商店页面；PromptQuorum 未安装或测试过 NextGenUp。",
    "metaDescription": "NextGenUp 是 MIT 许可的免费放大工具，支持电脑和安卓，但桌面版安装包不含人脸修复模型。安装前请先确认这一点，并了解下载与网络设置。",
    "twitterDescription": "NextGenUp 是 MIT 许可的免费放大工具，支持电脑和安卓，但桌面版安装包不含人脸修复模型。安装前请先确认这一点，并了解下载与网络设置。",
    "audience": "想在自己的电脑或手机上放大、清理照片、视频和音频，并希望先了解限制的人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup 评测",
      "免费开源 AI 图片放大",
      "nextgenup 人脸修复",
      "本地视频放大 4K",
      "Topaz 免费替代"
    ],
    "leadAnswerBlock": "**NextGenUp 是免费的本地 AI 放大工具，但桌面版安装包不含人脸修复模型。** 官网称 GFPGAN 已内置，而构建文件显示，约 340 MB 的模型需要用户自行添加。",
    "quickAnswerTop": {
      "zh": {
        "question": "NextGenUp 装好就能修复人脸吗？",
        "answer": "桌面版不能。构建文件没有打包约 340 MB 的 GFPGAN 模型，README 要求把 GFPGANv1.4.onnx 放进应用数据目录的 models 文件夹。",
        "bullets": [
          "MIT 许可，免费，无需账号。",
          "作者称图片最高 8K，视频最高 4K。",
          "部分模型在首次使用时下载。",
          "暂无 iPhone 和 iPad 版。"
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
        "label": "安装 NextGenUp 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "NextGenUp 是什么？",
        "anchor": "what-is-nextgenup"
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
            "text": "NextGenUp 是一款免费开源应用，作者称可在本机放大和清理照片、视频与音频。"
          },
          {
            "type": "plain-terms",
            "text": "拖入文件，选择放大或去人声等工具，应用会生成新文件，而不会把你的文件发送到服务器。"
          }
        ],
        "items": [
          "版本 1.3.0，2026 年 10 月 31 日发布。",
          "许可证：MIT；附带的 FFmpeg 仍为 GPL。",
          "提供 Windows、macOS、Linux 安装包和 Google Play 上的安卓版。",
          "发布说明称 Windows 和 Mac 安装包已签名，Mac 版已公证。",
          "桌面版人脸修复模型需手动添加。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上内容来自官网、代码仓库和商店页面，读取日期为 2026 年 12 月 25 日。PromptQuorum 未安装、运行或测量该应用。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 NextGenUp 之前",
        "content": "**桌面版要修复人脸，需要一个安装包中没有的模型文件。**",
        "items": [
          "人脸：[构建文件](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec)写明 GFPGAN 模型是有意不打包的，而官网称其已内置。",
          "速度：官网称有 GPU 时会使用，但所读源码中的服务端 AI 工具只指定 CPU。浏览器模式可使用 WebGPU。",
          "下载：抠图（约 224 MB）和消除工具（约 208 MB）等会在首次使用时下载模型。",
          "网络：自托管网页模式默认监听所有网络接口，代码中未发现密码或登录选项。",
          "替代：[Upscayl](/zh/power-local-llm/upscayl-review)、[LocalSR](/zh/power-local-llm/localsr-review) 或 [chaiNNer](/zh/power-local-llm/chainner-review)，均为免费开源软件。"
        ],
        "note": "读取于 2026 年 12 月 25 日；PromptQuorum 未安装或测试 NextGenUp。"
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "NextGenUp 是什么？",
        "content": [
          "**NextGenUp 把图片和视频放大与修复、音频工具合在一个应用里。** 功能包括抠图、降噪与去模糊、物体消除、老照片上色、去人声和去噪、母带处理以及标签编辑。",
          "作者为 Ripon Chandra Malo，以 matily.org 名义发布。所读政策未提及任何国家。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可从[官方页面](https://matily.org/nextgenup/)或 GitHub 发布页下载 NextGenUp，完全免费。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "Windows",
            "详情": "[EXE 或 MSI 安装包](https://github.com/riponcm/nextgenUp/releases/latest)；Windows 10 或 11 64 位"
          },
          {
            "项目": "macOS",
            "详情": "[Apple 芯片或 Intel 的 DMG](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "项目": "Linux",
            "详情": "[AppImage 或 Fedora rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "项目": "Android",
            "详情": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "项目": "官网",
            "详情": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "项目": "隐私政策",
            "详情": "[安卓版隐私政策](https://matily.org/nextgenup/privacy-policy-android)；未找到单独的桌面版政策"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub 仓库](https://github.com/riponcm/nextgenUp)"
          }
        ],
        "note": "官网还提到 .deb 包，但 1.3.0 的发布文件只有 AppImage 和 Fedora rpm，没有 .deb。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "content": [
          "**未公布最低内存或显存要求。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "电脑系统",
            "来源说明": "Windows 10/11（64 位）、macOS（Apple 芯片或 Intel）或 Linux"
          },
          {
            "项目": "显卡",
            "来源说明": "非必需；作者称可用 CPU 运行"
          },
          {
            "项目": "下载",
            "来源说明": "可选模型约 8 MB 到 224 MB；GFPGAN 约 340 MB，需手动添加"
          },
          {
            "项目": "上传上限",
            "来源说明": "单个文件 2 GB"
          },
          {
            "项目": "自托管网页版",
            "来源说明": "Python 3.10 至 3.13 和 FFmpeg"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**以下功能为作者描述，本站均未测试。**"
        ],
        "items": [
          "**图片放大：**四种模式（Quick、Quality、Enhance、Ultra），最高 8K。",
          "**视频放大：**到 4K，可用 FFmpeg，或用 Real-ESRGAN 逐帧处理。",
          "**清理：**抠图、降噪、去模糊、物体消除和老照片修复。",
          "**音频：**去人声、去噪声、母带处理和标签编辑。",
          "**批量处理：**支持图片文件夹和多个视频。",
          "**保存：**结果默认复制到 Documents/NextGenUp。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**作者称文件在本地处理，桌面版没有遥测或分析。** 2026 年 11 月 11 日更新的[安卓版政策](https://matily.org/nextgenup/privacy-policy-android)称应用不收集数据。",
          "资料描述的联网行为：从 GitHub 或 Hugging Face 下载模型，以及桌面版启动时检查更新。应用数据目录中遗留的文件会在 24 小时后清理。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是作者的说法。PromptQuorum 未检查应用的网络流量，也未审计代码。"
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "我们无法核实的内容",
        "items": [
          "**速度与效果。**未找到独立评测，本站也未做过。",
          "**人脸修复的设置。**未核实模型从何处获取、该步骤是否可行。",
          "**离线表现。**首次下载后的情况未测试。",
          "**运营主体。**未找到公司地址或法律声明。"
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
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "专注图片放大的桌面工具；本文未列出视频或音频功能"
          },
          {
            "应用": "[LocalSR](/zh/power-local-llm/localsr-review)",
            "平台": "Mac, Windows, Linux, iOS, Android (beta)",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "同时支持 iOS 和安卓（测试版）的放大工具"
          },
          {
            "应用": "[chaiNNer](/zh/power-local-llm/chainner-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／GPL-3.0",
            "主要区别": "节点式图像处理，可自行搭建流程"
          }
        ],
        "note": "最新信息请查看各项目页面；本站未将它们与 NextGenUp 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "NextGenUp 免费吗？",
            "a": "免费。作者以 MIT 许可发布，无订阅、账号或水印。"
          },
          {
            "q": "NextGenUp 需要 GPU 吗？",
            "a": "不需要。作者称可用 CPU 运行，但未公布速度数据。"
          },
          {
            "q": "有 iPhone 版吗？",
            "a": "暂无。README 称 iPhone 和 iPad 版即将推出；安卓版在 Google Play 上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "NextGenUp 把众多图片、视频和音频功能集中到一款免费的 MIT 应用中，并提供签名安装包。主要问题是：尽管官网称模型已内置，人脸修复仍需手动添加模型文件，CPU 速度也未经测量。它适合想要离线工具箱、能自行添加文件的人；只需放大图片的人，功能更单一的工具可能就够了。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — 产品说明与支持平台，读取于 2026 年 12 月 25 日。",
          "[README](https://github.com/riponcm/nextgenUp) — 功能、模型与要求，读取于 2026 年 12 月 25 日。",
          "[Release v1.3.0](https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0) — 发布说明、签名与文件，2026 年 10 月 31 日。",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — GFPGAN 未打包的说明。",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — 网页模式的默认监听地址。",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — 安卓应用如何处理数据。",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — 安卓版发布渠道。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Upscayl 评测](/zh/power-local-llm/upscayl-review) — 免费的桌面 AI 放大",
          "[LocalSR 评测](/zh/power-local-llm/localsr-review) — 适用于电脑和手机的免费放大工具",
          "[chaiNNer 评测](/zh/power-local-llm/chainner-review) — 节点式图像处理",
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
    "theme": "Image & Video Generation",
    "title": "مراجعة NextGenUp: أداة تكبير مجانية بذكاء اصطناعي محلي",
    "seoTitle": "NextGenUp وترميم الوجوه: نموذج عليك إضافته بنفسك",
    "intro": "NextGenUp أداة مجانية لتكبير الوسائط ومعالجتها برخصة MIT من matily.org لأنظمة Windows وmacOS وLinux وAndroid، ويقول المطوّر إنها تعالج الملفات على جهازك. أحدث إصدار: 1.3.0 بتاريخ 31 أكتوبر 2026. تنقل هذه المراجعة ما في الموقع الرسمي والمستودع وصفحة المتجر؛ لم يثبّت PromptQuorum الأداة ولم يختبرها.",
    "metaDescription": "NextGenUp أداة تكبير مجانية برخصة MIT، لكن مثبّت سطح المكتب لا يتضمن نموذج ترميم الوجوه. تحقق من ذلك قبل التثبيت.",
    "twitterDescription": "NextGenUp أداة تكبير مجانية برخصة MIT، لكن مثبّت سطح المكتب لا يتضمن نموذج ترميم الوجوه. تحقق من ذلك قبل التثبيت.",
    "audience": "من يريد تكبير الصور والفيديو والصوت أو تنظيفها على حاسوبه أو هاتفه ويريد معرفة القيود أولاً.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "مراجعة nextgenup",
      "مكبر صور بالذكاء الاصطناعي مجاني مفتوح المصدر",
      "ترميم الوجوه nextgenup",
      "تكبير الفيديو إلى 4K محلياً",
      "بديل مجاني لـ Topaz"
    ],
    "leadAnswerBlock": "**NextGenUp أداة تكبير مجانية بذكاء اصطناعي محلي لا يتضمن مثبّتها على سطح المكتب نموذج ترميم الوجوه.** يقول الموقع إن GFPGAN مضمّن، بينما يوضّح ملف البناء أنك تضيف النموذج البالغ نحو 340 ميغابايت بنفسك.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرمّم NextGenUp الوجوه فور التثبيت؟",
        "answer": "ليس في تطبيق سطح المكتب. يستثني ملف البناء نموذج GFPGAN البالغ نحو 340 ميغابايت، ويطلب ملف README وضع GFPGANv1.4.onnx في مجلد models ضمن بيانات التطبيق.",
        "bullets": [
          "مجاني برخصة MIT ودون حساب.",
          "الصور حتى 8K والفيديو حتى 4K بحسب المطوّر.",
          "تُنزَّل بعض النماذج عند أول استخدام.",
          "لا يوجد تطبيق iPhone أو iPad بعد."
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
        "label": "قبل تثبيت NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو NextGenUp؟",
        "anchor": "what-is-nextgenup"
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
            "text": "NextGenUp تطبيق مجاني مفتوح المصدر يقول مطوّره إنه يكبّر الصور والفيديو والصوت وينظفها على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "تسحب ملفاً وتختار أداة مثل التكبير أو إزالة الغناء، فينتج التطبيق ملفاً جديداً دون إرسال ملفك إلى خادم."
          }
        ],
        "items": [
          "الإصدار 1.3.0 صدر في 31 أكتوبر 2026.",
          "الرخصة: MIT، ويحتفظ FFmpeg المرفق برخصة GPL.",
          "مثبّتات لـ Windows وmacOS وLinux وتطبيق Android على Google Play.",
          "تقول ملاحظات الإصدار إن مثبّتي Windows وMac موقّعان وتطبيقات Mac موثّقة لدى Apple.",
          "نموذج ترميم الوجوه يُضاف يدوياً على الحاسوب."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "كل ما هنا مأخوذ من الموقع والمستودع وصفحة المتجر بتاريخ 25 ديسمبر 2026. لم يثبّت PromptQuorum التطبيق ولم يشغّله ولم يقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت NextGenUp",
        "content": "**ترميم الوجوه على الحاسوب يحتاج ملف نموذج غير موجود في المثبّت.**",
        "items": [
          "الوجوه: ينص [ملف البناء](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) على أن نموذج GFPGAN غير مضمّن عمداً، مع أن الموقع يقدّمه مضمّناً.",
          "السرعة: يقول الموقع إن المعالج الرسومي يُستخدم عند توفره، لكن أدوات الذكاء الاصطناعي في الخادم ضمن الشيفرة المقروءة تطلب المعالج المركزي فقط. أوضاع المتصفح يمكنها استخدام WebGPU.",
          "التنزيلات: أدوات مثل إزالة الخلفية (نحو 224 ميغابايت) والممحاة (نحو 208 ميغابايت) تنزّل نموذجها عند أول استخدام.",
          "الشبكة: وضع الويب المستضاف ذاتياً يستمع افتراضياً على كل واجهات الشبكة، ولم نجد في شيفرته خيار كلمة مرور أو تسجيل دخول.",
          "البدائل: [Upscayl](/ar/power-local-llm/upscayl-review) أو [LocalSR](/ar/power-local-llm/localsr-review) أو [chaiNNer](/ar/power-local-llm/chainner-review)، وكلها مجانية ومفتوحة المصدر."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum الأداة ولم يختبرها."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "ما هو NextGenUp؟",
        "content": [
          "**يجمع NextGenUp في تطبيق واحد تكبير الصور والفيديو مع أدوات الترميم والصوت.** يشمل إزالة الخلفية والضجيج والضبابية، وممحاة للأشياء، وتلوين الصور القديمة، وإزالة الغناء والضوضاء، والماسترينغ ومحرر الوسوم.",
          "المطوّر Ripon Chandra Malo وينشر التطبيق باسم matily.org. لا تذكر السياسة المقروءة أي بلد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل NextGenUp من [الصفحة الرسمية](https://matily.org/nextgenup/) أو من صفحة الإصدارات على GitHub؛ وهو مجاني.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "التفاصيل": "[مثبّت EXE أو MSI](https://github.com/riponcm/nextgenUp/releases/latest)؛ Windows 10 أو 11 بإصدار 64 بت"
          },
          {
            "الخيار": "macOS",
            "التفاصيل": "[ملف DMG لمعالجات Apple Silicon أو Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "الخيار": "Linux",
            "التفاصيل": "[AppImage أو حزمة rpm لـ Fedora](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "الخيار": "Android",
            "التفاصيل": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[سياسة خصوصية Android](https://matily.org/nextgenup/privacy-policy-android)؛ لم نجد سياسة مستقلة لسطح المكتب"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[مستودع GitHub](https://github.com/riponcm/nextgenUp)"
          }
        ],
        "note": "يذكر الموقع أيضاً حزمة .deb، لكن ملفات الإصدار 1.3.0 تتضمن AppImage وحزمة rpm دون .deb."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**لم يُنشر حد أدنى للذاكرة أو لذاكرة الرسوميات.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "الحاسوب",
            "ما تقوله المصادر": "Windows 10 أو 11 (64 بت) أو macOS (Apple Silicon أو Intel) أو Linux"
          },
          {
            "البند": "بطاقة الرسوميات",
            "ما تقوله المصادر": "غير مطلوبة؛ يقول المطوّر إنه يعمل على المعالج المركزي"
          },
          {
            "البند": "التنزيلات",
            "ما تقوله المصادر": "نماذج اختيارية من نحو 8 إلى 224 ميغابايت؛ وGFPGAN نحو 340 ميغابايت يُضاف يدوياً"
          },
          {
            "البند": "حد الرفع",
            "ما تقوله المصادر": "2 غيغابايت للملف"
          },
          {
            "البند": "تطبيق الويب المستضاف ذاتياً",
            "ما تقوله المصادر": "Python 3.10 إلى 3.13 وFFmpeg"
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
          "**تكبير الصور** بأربعة أوضاع (Quick وQuality وEnhance وUltra) حتى 8K.",
          "**تكبير الفيديو** إلى 4K عبر FFmpeg أو إطاراً بإطار باستخدام Real-ESRGAN.",
          "**التنظيف:** إزالة الخلفية والضجيج والضبابية، ومحو الأشياء، وترميم الصور القديمة.",
          "**الصوت:** إزالة الغناء والضوضاء والماسترينغ ومحرر الوسوم.",
          "**المعالجة الدفعية** لمجلدات الصور وعدة مقاطع.",
          "**الحفظ:** تُنسخ النتائج افتراضياً إلى Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المطوّر إن الملفات تُعالج محلياً دون قياس عن بُعد أو تحليلات على الحاسوب.** وتنص [سياسة Android](https://matily.org/nextgenup/privacy-policy-android) المحدّثة في 11 نوفمبر 2026 على أن التطبيق لا يجمع بيانات.",
          "الاتصالات التي تصفها المصادر: تنزيل النماذج من GitHub أو Hugging Face والتحقق من التحديثات عند التشغيل على الحاسوب. تُحذف الملفات المتبقية في بيانات التطبيق بعد 24 ساعة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم يفحص PromptQuorum حركة الشبكة ولم يدقق الشيفرة."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة وجودة النتائج.** لم نجد اختباراً مستقلاً ولم يجرِ PromptQuorum اختباراً.",
          "**إعداد ترميم الوجوه.** لم نتحقق من مصدر ملف النموذج ولا من نجاح الخطوة.",
          "**العمل دون اتصال.** لم يُختبر بعد التنزيل الأول.",
          "**الجهة المشغّلة قانونياً.** لم نجد عنوان شركة أو بياناً قانونياً."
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
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "أداة لتكبير الصور على الحاسوب؛ لم تُذكر هنا أدوات فيديو أو صوت"
          },
          {
            "التطبيق": "[LocalSR](/ar/power-local-llm/localsr-review)",
            "المنصات": "Mac, Windows, Linux, iOS, Android (beta)",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "أداة تكبير تدعم أيضاً iOS وAndroid (نسخة تجريبية)"
          },
          {
            "التطبيق": "[chaiNNer](/ar/power-local-llm/chainner-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "معالجة صور بالعقد لبناء مسارات خاصة"
          }
        ],
        "note": "راجع صفحة كل مشروع للمعلومات الحالية؛ لم نقارن أياً منها بـ NextGenUp باختبار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل NextGenUp مجاني؟",
            "a": "نعم، ينشره المطوّر برخصة MIT دون اشتراك أو حساب أو علامة مائية."
          },
          {
            "q": "هل يحتاج NextGenUp إلى معالج رسومي؟",
            "a": "لا. يقول المطوّر إنه يعمل على المعالج المركزي، ولا توجد أرقام منشورة للسرعة."
          },
          {
            "q": "هل يوجد تطبيق iPhone؟",
            "a": "ليس بعد. يذكر README أن iPhone وiPad قادمان، ونسخة Android متاحة على Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يجمع NextGenUp أدوات كثيرة للصور والفيديو والصوت في تطبيق مجاني برخصة MIT ومثبّتات موقّعة. أبرز ما يجب الانتباه إليه أن ترميم الوجوه يتطلب إضافة ملف النموذج يدوياً رغم وصف الموقع له بأنه مضمّن، وأن السرعة على المعالج المركزي غير مقيسة. يناسب من يريد مجموعة أدوات دون اتصال ويستطيع إضافة ملف؛ أما من يريد تكبير الصور فقط فقد تكفيه أداة أضيق."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — وصف المنتج والمنصات، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/riponcm/nextgenUp) — الميزات والنماذج والمتطلبات، قُرئت في 25 ديسمبر 2026.",
          "[Release v1.3.0](https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0) — ملاحظات الإصدار والتوقيع والملفات، 31 أكتوبر 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — النص على أن GFPGAN غير مضمّن.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — عنوان الشبكة الافتراضي لوضع الويب.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — تعامل تطبيق Android مع البيانات.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — توزيع نسخة Android."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Upscayl](/ar/power-local-llm/upscayl-review) — تكبير مجاني بالذكاء الاصطناعي على الحاسوب",
          "[مراجعة LocalSR](/ar/power-local-llm/localsr-review) — أداة تكبير مجانية للحاسوب والهاتف",
          "[مراجعة chaiNNer](/ar/power-local-llm/chainner-review) — معالجة صور بالعقد",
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
    "theme": "Image & Video Generation",
    "title": "NextGenUp 리뷰: 무료 로컬 AI 업스케일 도구",
    "seoTitle": "NextGenUp 얼굴 복원은 모델을 직접 넣어야 합니다",
    "intro": "NextGenUp은 matily.org가 공개한 MIT 라이선스의 무료 업스케일 및 미디어 도구로, Windows, macOS, Linux, Android를 지원합니다. 개발자는 파일을 기기에서 처리한다고 밝힙니다. 최신 버전은 2026년 10월 31일의 1.3.0입니다. 이 리뷰는 공식 사이트, 저장소, 스토어 정보를 정리한 것이며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "NextGenUp은 MIT 라이선스의 무료 업스케일러지만 데스크톱 설치 파일에는 얼굴 복원 모델이 빠져 있습니다. 설치하기 전에 이 점을 꼭 확인하세요.",
    "twitterDescription": "NextGenUp은 MIT 라이선스의 무료 업스케일러지만 데스크톱 설치 파일에는 얼굴 복원 모델이 빠져 있습니다. 설치하기 전에 이 점을 꼭 확인하세요.",
    "audience": "사진, 영상, 음원을 자신의 컴퓨터나 휴대폰에서 키우고 정리하되 먼저 한계를 알고 싶은 사람.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup 리뷰",
      "무료 오픈소스 AI 업스케일러",
      "nextgenup 얼굴 복원",
      "로컬 영상 4K 업스케일",
      "Topaz 무료 대안"
    ],
    "leadAnswerBlock": "**NextGenUp은 무료 로컬 AI 업스케일러지만 데스크톱 설치 파일에는 얼굴 복원 모델이 들어 있지 않습니다.** 사이트는 GFPGAN이 포함된다고 설명하지만, 빌드 파일에 따르면 약 340MB 모델을 직접 추가해야 합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "NextGenUp은 설치 직후 얼굴을 복원하나요?",
        "answer": "데스크톱 앱은 아닙니다. 빌드 파일은 약 340MB의 GFPGAN 모델을 제외하며, README는 GFPGANv1.4.onnx를 앱 데이터의 models 폴더에 넣으라고 안내합니다.",
        "bullets": [
          "MIT 라이선스로 무료, 계정 불필요.",
          "개발자에 따르면 이미지 8K, 영상 4K까지.",
          "일부 모델은 처음 쓸 때 내려받습니다.",
          "iPhone·iPad 앱은 아직 없습니다."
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
        "label": "NextGenUp 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "NextGenUp란?",
        "anchor": "what-is-nextgenup"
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
            "text": "NextGenUp은 개발자에 따르면 사진, 영상, 음원을 기기에서 키우고 정리하는 무료 오픈소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "파일을 넣고 업스케일이나 보컬 제거 같은 도구를 고르면, 파일을 서버로 보내지 않고 새 파일을 만듭니다."
          }
        ],
        "items": [
          "버전 1.3.0, 2026년 10월 31일 공개.",
          "라이선스는 MIT이며 함께 제공되는 FFmpeg는 GPL입니다.",
          "Windows, macOS, Linux 설치 파일과 Google Play의 Android 앱.",
          "릴리스 노트에 따르면 Windows와 Mac 설치 파일은 서명되었고 Mac 앱은 공증되었습니다.",
          "데스크톱의 얼굴 복원 모델은 수동으로 추가합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "모든 내용은 2026년 12월 25일에 읽은 공식 사이트, 저장소, 스토어 정보입니다. PromptQuorum은 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "NextGenUp 설치 전에",
        "content": "**데스크톱에서 얼굴을 복원하려면 설치 파일에 없는 모델 파일이 필요합니다.**",
        "items": [
          "얼굴: [빌드 파일](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec)은 GFPGAN 모델을 의도적으로 포함하지 않는다고 적고 있지만, 사이트는 포함된다고 설명합니다.",
          "속도: 사이트는 GPU가 있으면 사용한다고 하지만, 확인한 소스의 서버 측 AI 도구는 CPU만 요청합니다. 브라우저 모드는 WebGPU를 쓸 수 있습니다.",
          "내려받기: 배경 제거(약 224MB)와 지우개(약 208MB) 같은 도구는 처음 쓸 때 모델을 받습니다.",
          "네트워크: 직접 호스팅하는 웹 모드는 기본적으로 모든 네트워크 인터페이스에서 수신하며, 코드에서 비밀번호나 로그인 옵션을 찾지 못했습니다.",
          "대안: [Upscayl](/ko/power-local-llm/upscayl-review), [LocalSR](/ko/power-local-llm/localsr-review), [chaiNNer](/ko/power-local-llm/chainner-review)는 모두 무료 오픈소스입니다."
        ],
        "note": "2026년 12월 25일에 확인. PromptQuorum은 NextGenUp을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "NextGenUp란?",
        "content": [
          "**NextGenUp은 이미지·영상 업스케일에 복원과 오디오 도구를 한 앱에 담았습니다.** 배경 제거, 노이즈와 흐림 제거, 객체 지우개, 옛 사진 채색, 보컬·소음 제거, 마스터링, 태그 편집을 제공합니다.",
          "개발자는 Ripon Chandra Malo이며 matily.org 이름으로 배포합니다. 확인한 정책에는 국가가 적혀 있지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**NextGenUp은 [공식 페이지](https://matily.org/nextgenup/)나 GitHub 릴리스 페이지에서 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "내용": "[EXE 또는 MSI 설치 파일](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 또는 11 64비트"
          },
          {
            "항목": "macOS",
            "내용": "[Apple Silicon 또는 Intel용 DMG](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "항목": "Linux",
            "내용": "[AppImage 또는 Fedora rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "항목": "Android",
            "내용": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "항목": "웹사이트",
            "내용": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "항목": "개인정보",
            "내용": "[Android 개인정보 처리방침](https://matily.org/nextgenup/privacy-policy-android); 데스크톱 전용 방침은 찾지 못함"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/riponcm/nextgenUp)"
          }
        ],
        "note": "사이트는 .deb 패키지도 언급하지만 1.3.0 릴리스 파일에는 AppImage와 Fedora rpm만 있고 .deb는 없습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "content": [
          "**최소 RAM이나 그래픽 메모리는 공개되어 있지 않습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "데스크톱",
            "출처의 설명": "Windows 10/11(64비트), macOS(Apple Silicon 또는 Intel), Linux"
          },
          {
            "항목": "그래픽 카드",
            "출처의 설명": "필수 아님; 개발자에 따르면 CPU로 실행"
          },
          {
            "항목": "내려받기",
            "출처의 설명": "선택 모델 약 8MB~224MB; GFPGAN 약 340MB는 수동 추가"
          },
          {
            "항목": "업로드 한도",
            "출처의 설명": "파일당 2GB"
          },
          {
            "항목": "직접 호스팅 웹 앱",
            "출처의 설명": "Python 3.10~3.13과 FFmpeg"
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
          "**이미지 업스케일:** 네 가지 모드(Quick, Quality, Enhance, Ultra)로 최대 8K.",
          "**영상 업스케일:** FFmpeg 또는 Real-ESRGAN 프레임 단위 처리로 4K까지.",
          "**정리:** 배경 제거, 노이즈·흐림 제거, 객체 지우개, 옛 사진 복원.",
          "**오디오:** 보컬 제거, 소음 제거, 마스터링, 태그 편집.",
          "**일괄 처리:** 이미지 폴더와 여러 영상.",
          "**저장:** 결과는 기본으로 Documents/NextGenUp에 복사됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발자에 따르면 파일은 로컬에서 처리되며 데스크톱에는 원격 측정이나 분석이 없습니다.** 2026년 11월 11일 갱신된 [Android 방침](https://matily.org/nextgenup/privacy-policy-android)은 앱이 데이터를 수집하지 않는다고 밝힙니다.",
          "출처가 설명하는 통신은 GitHub나 Hugging Face에서의 모델 내려받기와 데스크톱 시작 시 업데이트 확인입니다. 앱 데이터에 남은 파일은 24시간 뒤 정리됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 설명입니다. PromptQuorum은 네트워크 트래픽을 점검하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "확인하지 못한 점",
        "items": [
          "**속도와 결과 품질.** 독립적인 벤치마크를 찾지 못했고 PromptQuorum도 실시하지 않았습니다.",
          "**얼굴 복원 설정.** 모델 파일의 입수처나 이 단계의 동작은 확인하지 않았습니다.",
          "**오프라인 동작.** 첫 내려받기 이후는 테스트하지 않았습니다.",
          "**법적 운영 주체.** 회사 주소나 법적 고지를 찾지 못했습니다."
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
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "데스크톱용 이미지 업스케일 도구; 여기서는 영상·오디오 도구가 확인되지 않음"
          },
          {
            "앱": "[LocalSR](/ko/power-local-llm/localsr-review)",
            "플랫폼": "Mac, Windows, Linux, iOS, Android (beta)",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "iOS와 베타 단계의 Android까지 지원하는 업스케일러"
          },
          {
            "앱": "[chaiNNer](/ko/power-local-llm/chainner-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "노드 방식으로 처리 흐름을 만드는 이미지 도구"
          }
        ],
        "note": "최신 정보는 각 프로젝트 페이지에서 확인하세요. NextGenUp과 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "NextGenUp은 무료인가요?",
            "a": "네. MIT 라이선스로 배포되며 구독, 계정, 워터마크가 없습니다."
          },
          {
            "q": "GPU가 필요한가요?",
            "a": "아니요. 개발자에 따르면 CPU로 실행되며, 속도 수치는 공개되어 있지 않습니다."
          },
          {
            "q": "iPhone 앱이 있나요?",
            "a": "아직 없습니다. README는 iPhone과 iPad를 예정이라고 적고 있으며 Android 앱은 Google Play에 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "NextGenUp은 많은 이미지·영상·오디오 도구를 서명된 설치 파일을 갖춘 무료 MIT 앱에 담았습니다. 가장 큰 주의점은 사이트의 설명과 달리 얼굴 복원에는 모델 파일을 직접 넣어야 하며, CPU 속도는 측정되지 않았다는 점입니다. 오프라인 도구 모음이 필요하고 파일을 추가할 수 있는 사람에게 맞으며, 이미지 확대만 한다면 더 단순한 도구로 충분할 수 있습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — 제품 설명과 지원 플랫폼, 2026년 12월 25일 확인.",
          "[README](https://github.com/riponcm/nextgenUp) — 기능, 모델, 요구 사항, 2026년 12월 25일 확인.",
          "[Release v1.3.0](https://github.com/riponcm/nextgenUp/releases/tag/v1.3.0) — 릴리스 노트, 서명, 파일, 2026년 10월 31일.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — GFPGAN이 포함되지 않는다는 설명.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — 웹 모드의 기본 수신 주소.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — Android 앱의 데이터 처리.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — Android 배포."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Upscayl 리뷰](/ko/power-local-llm/upscayl-review) — 무료 데스크톱 AI 업스케일",
          "[LocalSR 리뷰](/ko/power-local-llm/localsr-review) — PC와 휴대폰용 무료 업스케일러",
          "[chaiNNer 리뷰](/ko/power-local-llm/chainner-review) — 노드 방식 이미지 처리",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  },
}
