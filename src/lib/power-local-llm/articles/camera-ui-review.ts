// camera.ui Review. Slug: camera-ui-review
// Sources (all read 2026-12-25, no hands-on testing): cameraui.com (home EN/DE, download, imprint, privacy, terms), docs.cameraui.com (requirements, install, recording, AI descriptions, detection),
// github.com/cameraui/camera.ui (README, releases, commits, LICENSE). Fact file: docs/name-search-facts/camera-ui.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://cameraui.com",
    nugget: {
      angle: "Free on-device detection",
      fact: "Per the maker, object, face and audio detection run on your own hardware at no charge, with CoreML, OpenVINO, ONNX, NCNN, Coral and Hailo backends.",
      sourceUrl: "https://cameraui.com",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "camera.ui Review: Free On-Device Detection for IP Cameras",
    seoTitle: "camera.ui Review: Free On-Device Detection for IP Cameras",
    intro: "[camera.ui](https://cameraui.com) is camera and NVR software from S8 Labs UG in Germany that runs on your own computer. The latest server release is 2.6.11 of 29 December 2026, and the repository was updated on 1 January 2027. This review rests on the maker’s site, documentation and repository, read on 1 January 2027.",
    metaDescription: "camera.ui finds people, vehicles and sounds in IP camera streams on your own hardware at no charge, with HomeKit included. Recording needs a plan.",
    twitterDescription: "camera.ui review: free detection on your own hardware, HomeKit and Home Assistant, and what recording costs.",
    audience: "Owners of IP cameras who want local recording and detection on their own computer.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "camera.ui review",
    targetKeywords: [
      "camera.ui review",
      "camera.ui",
      "camera.ui pricing",
      "camera.ui nvr",
      "camera.ui homekit",
      "camera.ui docker",
      "camera.ui alternative"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel N100",
      "Coral",
      "Hailo"
    ],
    leadAnswerBlock: "**[camera.ui](https://cameraui.com) detects objects, faces and sounds in your IP camera streams on your own hardware at no charge, according to its [pricing](https://cameraui.com).** Live view and HomeKit are free too. **Recording is free only during the preview; the [terms](https://cameraui.com/terms) say that when a trial or plan ends, your recordings stay on disk but cannot be played.**",
    quickAnswerTop: {
      en: {
        question: "Is camera.ui free?",
        answer: "Partly. Object, face and sound detection on your own hardware is free, as are live view and smart home features; recording and what builds on it belong to a paid plan.",
        bullets: [
          "Pro is listed at $39 a year.",
          "Plans are not on sale yet.",
          "Server and web interface are MIT.",
          "Mobile apps need an account."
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
        label: "Before You Install camera.ui",
        anchor: "before-you-install"
      },
      {
        label: "What Is camera.ui?",
        anchor: "what-is-camera-ui"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up camera.ui",
        anchor: "setup-guide"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local AI and Features",
        anchor: "key-features"
      },
      {
        label: "What You Can Do With It",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Security",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Competitors and Alternatives",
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
            text: "camera.ui is a self-hosted camera recorder for Mac, Windows, Linux and Docker with object, face and sound detection on your own hardware."
          },
          {
            type: "plain-terms",
            text: "It connects your IP cameras to one app so you can watch them, get alerts and, with a plan, record."
          }
        ],
        items: [
          "Server release 2.6.11, 29 December 2026.",
          "Free: live view, detection, zones, automations, HomeKit and Home Assistant.",
          "Pro: recording, playback, export, push, search and AI descriptions.",
          "Parts are MIT; the recorder and apps are proprietary."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on published material only. PromptQuorum has not run camera.ui, so detection accuracy and hardware load are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install camera.ui",
        content: "**Check what happens after the preview before you rely on it as your recorder.**",
        items: [
          "**Price:** the maker lists Pro at $39 a year with 4 camera slots, extra slots from $8 a year each; plans cannot be bought yet.",
          "**End of a plan:** recording and playback stop, and old clips stay on disk without being playable.",
          "**First login:** the Docker setup starts with `admin` / `admin`, so set your own password at once.",
          "**Hardware:** the [documented minimum](https://docs.cameraui.com/intro/requirements) is 4 modern CPU cores, 8 GB RAM and about 16 GB of SSD for the app."
        ]
      },
      overview: {
        id: "what-is-camera-ui",
        title: "What Is camera.ui?",
        content: [
          "**camera.ui connects cameras over RTSP, ONVIF, HTTP and other protocols.** Plugins cover brands such as Reolink, Eufy and Ring; the maker notes that cloud cameras connect through the vendor’s cloud and are not covered by its support.",
          "The site calls the product a preview that is still a work in progress, and the terms say it is not a certified alarm system."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Use the desktop app on Mac or Windows, or Docker on a Linux server.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[cameraui.com](https://cameraui.com)"
          },
          {
            Option: "Desktop",
            "How to get it": "[Download](https://cameraui.com/download): .dmg, .exe, AppImage, .deb"
          },
          {
            Option: "Server",
            "How to get it": "[Docker guide](https://docs.cameraui.com/install/docker), also Proxmox, Linux and Home Assistant"
          },
          {
            Option: "Phone",
            "How to get it": "[App Store](https://apps.apple.com/app/id6763879474) and [Google Play](https://play.google.com/store/apps/details?id=com.cameraui.app)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/cameraui/camera.ui)"
          }
        ],
        note: "The mobile apps only view a server you run elsewhere. An Apple TV app is in beta."
      },
      setup: {
        id: "setup-guide",
        title: "How to Set Up camera.ui",
        content: [
          "**The maker’s [quick start](https://docs.cameraui.com/intro/quick-start) goes in this order.**"
        ],
        numberedItems: [
          "Install the desktop app on Mac or Windows, or start the Docker compose file on Linux.",
          "Open the app, or `https://<server-ip>:3443` in a browser; the certificate is self-signed, so the browser warns once.",
          "Sign in with `admin` / `admin` from your own network and set your own username and password in the setup wizard.",
          "Add a camera: pick it under Discovered (ONVIF must be on in the camera) or enter its RTSP URL.",
          "Add a motion engine such as Rust Motion and an AI backend for your hardware, then turn both on for each camera.",
          "For recording or the phone apps, create an account at cloud.cameraui.com and register the server."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**A small Intel N100 mini PC or an Apple Silicon Mac is enough for a typical setup, per the [system requirements](https://docs.cameraui.com/intro/requirements).**"
        ],
        items: [
          "**Minimum:** 4 modern CPU cores, 8 GB RAM and about 16 GB of SSD for the app.",
          "**Recommended:** Apple Silicon (M1 or newer), Intel N100 or better, with 16 GB RAM.",
          "**Recordings:** a separate disk, sized to your cameras and how long you keep footage.",
          "**NVIDIA Docker image:** the [Docker guide](https://docs.cameraui.com/install/docker) asks for driver 580 or newer, with a CUDA 12 image for older drivers."
        ]
      },
      features: {
        id: "key-features",
        title: "Local AI and Features",
        content: [
          "**Detection runs on your own hardware through plugins. These are the maker’s descriptions.**"
        ],
        items: [
          "**Detection.** Motion, people, vehicles, animals, faces, licence plates and sounds, with five zone types.",
          "**Accelerators.** CoreML, OpenVINO, ONNX, NCNN, Coral and Hailo backends. Per the [backend docs](https://docs.cameraui.com/detection/ai-backends), Coral and Hailo are Linux only, Hailo does object detection only, and Coral needs another backend for recognizing faces.",
          "**AI descriptions (Pro).** Written by a model you pick: Ollama or another local server, or a cloud provider.",
          "**Smart home.** HomeKit including Secure Video, Home Assistant and MQTT.",
          "**Remote access.** No port forwarding needed; optional and off by default."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "What You Can Do With It",
        content: [
          "**Typical uses, as the maker describes them.**"
        ],
        items: [
          "**A wall of cameras:** layouts with up to 26 cameras, saved per device.",
          "**Cameras in Apple Home:** pair each camera, including HomeKit Secure Video.",
          "**Home Assistant:** run the server as an app in Home Assistant OS or add the integration.",
          "**Private event texts (Pro):** let Ollama or another local server describe events; with a cloud provider the snapshots go to that provider."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Security",
        content: [
          "**The [privacy policy](https://cameraui.com/privacy) says cameras, recordings and settings stay on your hardware and the software sends no telemetry.** It does contact npm, PyPI, GitHub, the maker’s download hosts and connection services. By default remote access uses a Cloudflare tunnel, and the policy says Cloudflare can technically access that traffic. A cloud AI provider you choose sees the pictures it describes."
        ],
        callouts: [
          {
            type: "note",
            text: "Recording people and reading faces or plates is regulated in many places, so check the rules where your cameras point. This is not legal advice."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting detection without plugins.** A camera needs a motion engine and, for objects, an AI backend assigned to it.",
          "**Zones that miss the spot.** The [troubleshooting page](https://docs.cameraui.com/troubleshooting/) says to check that zones cover the area and list the object type.",
          "**Testing only inside camera.ui.** If a camera will not connect, the docs suggest trying its RTSP URL in a player such as VLC.",
          "**A full disk with Strict retention.** Recording pauses until you free space."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Frigate](/power-local-llm/frigate-review)",
            Platforms: "Linux, Mac",
            "Price / license": "Free / MIT",
            "Key difference": "Recording and detection without a licence fee"
          },
          {
            App: "[Scrypted](/power-local-llm/scrypted-review)",
            Platforms: "Windows, Mac, Linux, Docker",
            "Price / license": "Free core, paid NVR",
            "Key difference": "Links cameras to HomeKit and Google Home"
          },
          {
            App: "[Viseron](/power-local-llm/viseron-review)",
            Platforms: "Docker (Linux)",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source recorder set up as components"
          },
          {
            App: "[Blue Iris](/power-local-llm/blue-iris-review)",
            Platforms: "Windows",
            "Price / license": "Paid / closed source",
            "Key difference": "Windows recording program"
          }
        ],
        note: "Short descriptions from our own reviews."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need an account?",
            a: "Not for the server, desktop or Apple TV app in your own network. Recording (also in the preview), the phone apps, push and remote access need one."
          },
          {
            q: "Can AI descriptions stay local?",
            a: "Yes, if you choose Ollama or another local model; they still require a recording plan."
          },
          {
            q: "Who is behind camera.ui?",
            a: "S8 Labs UG (haftungsbeschränkt) in Salzgitter, Germany, according to the imprint."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "camera.ui fits you if you want a local camera system with HomeKit or Home Assistant and accept a paid recorder later. If recording must stay free and open, look at Frigate or Viseron first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Terms of Service](https://cameraui.com/terms) — plans, licences and end of a plan, read 1 January 2027",
          "[Privacy policy](https://cameraui.com/privacy) — data flows and telemetry",
          "[Recording documentation](https://docs.cameraui.com/recording/) — preview and camera slots",
          "[System requirements](https://docs.cameraui.com/intro/requirements) — hardware minimum",
          "[Releases](https://github.com/cameraui/camera.ui/releases) — version 2.6.11",
          "[Quick start](https://docs.cameraui.com/intro/quick-start) — setup order",
          "[AI backends](https://docs.cameraui.com/detection/ai-backends) and [AI descriptions](https://docs.cameraui.com/detection/genai-descriptions)",
          "[Troubleshooting](https://docs.cameraui.com/troubleshooting/) — common problems"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Frigate](/power-local-llm/frigate-review) — a recorder with detection built in.",
          "[Scrypted](/power-local-llm/scrypted-review) — a camera platform for smart homes.",
          "[Viseron](/power-local-llm/viseron-review) — another self-hosted recorder.",
          "[Blue Iris](/power-local-llm/blue-iris-review) — the Windows option.",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "camera.ui Review: Free On-Device Detection for IP Cameras",
      description: "camera.ui finds people, vehicles and sounds in IP camera streams on your own hardware at no charge, with HomeKit included. Recording needs a plan.",
      url: "https://www.promptquorum.com/power-local-llm/camera-ui-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "camera.ui"
        },
        {
          "@type": "Thing",
          name: "Network video recorder"
        },
        {
          "@type": "Thing",
          name: "Object detection"
        },
        {
          "@type": "Thing",
          name: "Video surveillance"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/camera-ui-review"
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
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
          name: "camera.ui Review",
          item: "https://www.promptquorum.com/power-local-llm/camera-ui-review"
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
    theme: "Overview & Reference",
    title: "camera.ui Review: Gratis-Erkennung auf eigener Hardware",
    seoTitle: "camera.ui Review: Gratis-Erkennung auf eigener Hardware",
    intro: "[camera.ui](https://cameraui.com) ist Kamera- und NVR-Software der S8 Labs UG aus Deutschland, die auf Ihrem Rechner läuft. Die neueste Server-Version ist 2.6.11 vom 29. Dezember 2026, das Repository wurde am 1. Januar 2027 aktualisiert. Grundlage sind Website, Dokumentation und Repository, gelesen am 1. Januar 2027.",
    metaDescription: "camera.ui erkennt Personen, Fahrzeuge und Geräusche von IP-Kameras kostenlos auf eigener Hardware, HomeKit inklusive. Aufnehmen braucht einen Tarif.",
    twitterDescription: "camera.ui Review: kostenlose Erkennung auf eigener Hardware, HomeKit und Home Assistant, und was die Aufnahme kostet.",
    audience: "Besitzer von IP-Kameras, die lokal auf eigenem Rechner aufzeichnen und erkennen wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "camera.ui review",
    targetKeywords: [
      "camera.ui review",
      "camera.ui deutsch",
      "camera.ui preis",
      "camera.ui nvr",
      "camera.ui homekit",
      "camera.ui docker",
      "camera.ui alternative"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel N100",
      "Coral",
      "Hailo"
    ],
    leadAnswerBlock: "**[camera.ui](https://cameraui.com) erkennt laut [Preisübersicht](https://cameraui.com) Objekte, Gesichter und Geräusche Ihrer IP-Kameras kostenlos auf eigener Hardware.** Livebild und HomeKit sind ebenfalls frei. **Aufnehmen ist nur in der Vorschauphase frei; laut [Nutzungsbedingungen](https://cameraui.com/terms) bleiben Aufnahmen nach Ende einer Test- oder Tarifzeit auf der Platte, lassen sich aber nicht abspielen.**",
    quickAnswerTop: {
      de: {
        question: "Ist camera.ui kostenlos?",
        answer: "Teilweise. Die Erkennung von Objekten, Gesichtern und Geräuschen auf eigener Hardware ist kostenlos, ebenso Livebild und Smart Home; Aufnahme und alles darauf Aufbauende gehören zu einem Bezahltarif.",
        bullets: [
          "Pro kostet laut Seite 39 € im Jahr.",
          "Tarife sind noch nicht käuflich.",
          "Server und Weboberfläche stehen unter MIT.",
          "Handy-Apps brauchen ein Konto."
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
        label: "Vor der Installation von camera.ui",
        anchor: "before-you-install"
      },
      {
        label: "Was ist camera.ui?",
        anchor: "what-is-camera-ui"
      },
      {
        label: "Download und Bezug",
        anchor: "get-it"
      },
      {
        label: "camera.ui einrichten",
        anchor: "setup-guide"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Lokale KI und Funktionen",
        anchor: "key-features"
      },
      {
        label: "Was Sie damit machen können",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Sicherheit",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen und Konkurrenten",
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
            text: "camera.ui ist ein selbst gehosteter Kamerarekorder für Mac, Windows, Linux und Docker mit Objekt-, Gesichts- und Geräuscherkennung auf eigener Hardware."
          },
          {
            type: "plain-terms",
            text: "Er verbindet Ihre IP-Kameras in einer App, sodass Sie zusehen, Hinweise bekommen und mit Tarif aufnehmen können."
          }
        ],
        items: [
          "Server-Version 2.6.11 vom 29. Dezember 2026.",
          "Frei: Livebild, Erkennung, Zonen, Automationen, HomeKit und Home Assistant.",
          "Pro: Aufnahme, Wiedergabe, Export, Push, Suche und KI-Beschreibungen.",
          "Teile stehen unter MIT; Rekorder und Apps sind proprietär."
        ],
        callouts: [
          {
            type: "note",
            text: "Beruht nur auf veröffentlichten Unterlagen. PromptQuorum hat camera.ui nicht betrieben; Erkennungsgüte und Last sind nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von camera.ui",
        content: "**Prüfen Sie, was nach der Vorschauphase passiert, bevor Sie sich auf den Rekorder verlassen.**",
        items: [
          "**Preis:** Die deutsche Seite nennt Pro mit 39 € im Jahr und 4 Kameraplätzen, weitere ab 8 € je Jahr; kaufen kann man noch nicht.",
          "**Tarifende:** Aufnahme und Wiedergabe enden, alte Clips bleiben gespeichert, aber nicht abspielbar.",
          "**Erste Anmeldung:** Das Docker-Setup startet mit `admin` / `admin`; ändern Sie das Passwort sofort.",
          "**Hardware:** [Dokumentiertes Minimum](https://docs.cameraui.com/intro/requirements) sind 4 moderne CPU-Kerne, 8 GB RAM und etwa 16 GB SSD für die App."
        ]
      },
      overview: {
        id: "what-is-camera-ui",
        title: "Was ist camera.ui?",
        content: [
          "**camera.ui verbindet Kameras per RTSP, ONVIF, HTTP und weiteren Protokollen.** Plugins decken Marken wie Reolink, Eufy und Ring ab; Cloud-Kameras laufen laut Anbieter über die Hersteller-Cloud und sind vom Support ausgenommen.",
          "Die Seite bezeichnet das Produkt als Vorschau in Arbeit, und laut Bedingungen ist es keine zertifizierte Alarmanlage."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download und Bezug",
        content: [
          "**Unter Mac oder Windows die Desktop-App, auf einem Linux-Server Docker.**"
        ],
        columns: [
          "Option",
          "Bezugsweg"
        ],
        rows: [
          {
            Option: "Website",
            Bezugsweg: "[cameraui.com](https://cameraui.com)"
          },
          {
            Option: "Desktop",
            Bezugsweg: "[Download](https://cameraui.com/download): .dmg, .exe, AppImage, .deb"
          },
          {
            Option: "Server",
            Bezugsweg: "[Docker-Anleitung](https://docs.cameraui.com/install/docker), außerdem Proxmox, Linux und Home Assistant"
          },
          {
            Option: "Smartphone",
            Bezugsweg: "[App Store](https://apps.apple.com/app/id6763879474) und [Google Play](https://play.google.com/store/apps/details?id=com.cameraui.app)"
          },
          {
            Option: "Quellcode",
            Bezugsweg: "[GitHub](https://github.com/cameraui/camera.ui)"
          }
        ],
        note: "Die Handy-Apps zeigen nur einen Server, den Sie anderswo betreiben. Eine Apple-TV-App ist in der Beta."
      },
      setup: {
        id: "setup-guide",
        title: "camera.ui einrichten",
        content: [
          "**Der [Schnellstart](https://docs.cameraui.com/intro/quick-start) des Anbieters geht in dieser Reihenfolge vor.**"
        ],
        numberedItems: [
          "Installieren Sie unter Mac oder Windows die Desktop-App, unter Linux starten Sie die Docker-Compose-Datei.",
          "Öffnen Sie die App oder `https://<server-ip>:3443` im Browser; das Zertifikat ist selbstsigniert, der Browser warnt einmal.",
          "Melden Sie sich aus dem eigenen Netz mit `admin` / `admin` an und legen Sie im Assistenten eigene Zugangsdaten fest.",
          "Kamera hinzufügen: unter „Discovered“ auswählen (ONVIF muss in der Kamera aktiv sein) oder die RTSP-URL eingeben.",
          "Bewegungs-Engine wie Rust Motion und ein KI-Backend für Ihre Hardware installieren und je Kamera einschalten.",
          "Für Aufnahme oder Handy-Apps ein Konto auf cloud.cameraui.com anlegen und den Server registrieren."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Ein kleiner Mini-PC mit Intel N100 oder ein Mac mit Apple Silicon reicht laut [Systemanforderungen](https://docs.cameraui.com/intro/requirements) für ein typisches Setup.**"
        ],
        items: [
          "**Minimum:** 4 moderne CPU-Kerne, 8 GB RAM und etwa 16 GB SSD für die App.",
          "**Empfohlen:** Apple Silicon (ab M1), Intel N100 oder besser, mit 16 GB RAM.",
          "**Aufnahmen:** eine eigene Festplatte, passend zur Kamerazahl und Speicherdauer.",
          "**NVIDIA-Docker-Image:** Die [Docker-Anleitung](https://docs.cameraui.com/install/docker) verlangt Treiber 580 oder neuer; für ältere Treiber gibt es ein CUDA-12-Image."
        ]
      },
      features: {
        id: "key-features",
        title: "Lokale KI und Funktionen",
        content: [
          "**Die Erkennung läuft über Plugins auf Ihrer Hardware. Dies sind Herstellerangaben.**"
        ],
        items: [
          "**Erkennung.** Bewegung, Personen, Fahrzeuge, Tiere, Gesichter, Kennzeichen und Geräusche, mit fünf Zonentypen.",
          "**Beschleuniger.** CoreML, OpenVINO, ONNX, NCNN, Coral und Hailo. Laut [Backend-Dokumentation](https://docs.cameraui.com/detection/ai-backends) laufen Coral und Hailo nur unter Linux, Hailo erkennt nur Objekte, und Coral braucht für das Wiedererkennen von Gesichtern ein weiteres Backend.",
          "**KI-Beschreibungen (Pro).** Von einem Modell Ihrer Wahl: Ollama oder ein anderer lokaler Server, oder ein Cloud-Anbieter.",
          "**Smart Home.** HomeKit samt Secure Video, Home Assistant und MQTT.",
          "**Fernzugriff.** Ohne Portfreigabe; optional und standardmäßig aus."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Was Sie damit machen können",
        content: [
          "**Typische Einsätze, wie der Anbieter sie beschreibt.**"
        ],
        items: [
          "**Kamerawand:** Layouts mit bis zu 26 Kameras, je Gerät gespeichert.",
          "**Kameras in Apple Home:** jede Kamera einzeln koppeln, auch mit HomeKit Secure Video.",
          "**Home Assistant:** den Server als App in Home Assistant OS betreiben oder die Integration hinzufügen.",
          "**Private Ereignistexte (Pro):** Ollama oder ein anderer lokaler Server beschreibt Ereignisse; bei einem Cloud-Anbieter gehen die Bilder dorthin."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Sicherheit",
        content: [
          "**Laut [Datenschutzerklärung](https://cameraui.com/privacy) bleiben Kameras, Aufnahmen und Einstellungen auf Ihrer Hardware, und die Software sendet keine Telemetrie.** Sie kontaktiert aber npm, PyPI, GitHub, Download-Server des Anbieters und Verbindungsdienste. Der Fernzugriff nutzt standardmäßig einen Cloudflare-Tunnel; laut Erklärung kann Cloudflare diesen Verkehr technisch einsehen. Ein gewählter Cloud-KI-Anbieter sieht die beschriebenen Bilder."
        ],
        callouts: [
          {
            type: "note",
            text: "Das Aufzeichnen von Personen und das Erkennen von Gesichtern oder Kennzeichen ist vielerorts geregelt; prüfen Sie die Regeln für Ihren Kameraort. Keine Rechtsberatung."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Erkennung ohne Plugins erwarten.** Jede Kamera braucht eine Bewegungs-Engine und für Objekte ein zugewiesenes KI-Backend.",
          "**Zonen, die den Bereich verfehlen.** Laut [Fehlerbehebung](https://docs.cameraui.com/troubleshooting/) sollten Zonen die Stelle abdecken und den Objekttyp führen.",
          "**Nur in camera.ui testen.** Verbindet sich eine Kamera nicht, rät die Dokumentation, die RTSP-URL in einem Player wie VLC zu prüfen.",
          "**Volle Platte bei strikter Aufbewahrung.** Die Aufnahme pausiert, bis Platz frei ist."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativen und Konkurrenten",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Frigate](/de/power-local-llm/frigate-review)",
            Plattformen: "Linux, Mac",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Aufnahme und Erkennung ohne Lizenzgebühr"
          },
          {
            App: "[Scrypted](/de/power-local-llm/scrypted-review)",
            Plattformen: "Windows, Mac, Linux, Docker",
            "Preis / Lizenz": "Kern frei, NVR kostenpflichtig",
            "Wichtigster Unterschied": "Verbindet Kameras mit HomeKit und Google Home"
          },
          {
            App: "[Viseron](/de/power-local-llm/viseron-review)",
            Plattformen: "Docker (Linux)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Quelloffener Rekorder aus Komponenten"
          },
          {
            App: "[Blue Iris](/de/power-local-llm/blue-iris-review)",
            Plattformen: "Windows",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            "Wichtigster Unterschied": "Windows-Programm für Dauerbetrieb"
          }
        ],
        note: "Kurzbeschreibungen aus unseren Reviews."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Brauche ich ein Konto?",
            a: "Nicht für Server, Desktop- oder Apple-TV-App im eigenen Netz. Aufnahme (auch in der Vorschau), Handy-Apps, Push und Fernzugriff brauchen eines."
          },
          {
            q: "Können KI-Beschreibungen lokal bleiben?",
            a: "Ja, mit Ollama oder einem anderen lokalen Modell; sie setzen dennoch einen Aufnahmetarif voraus."
          },
          {
            q: "Wer steckt hinter camera.ui?",
            a: "Laut Impressum die S8 Labs UG (haftungsbeschränkt) in Salzgitter."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "camera.ui passt, wenn Sie ein lokales Kamerasystem mit HomeKit oder Home Assistant wollen und einen später kostenpflichtigen Rekorder akzeptieren. Soll die Aufnahme frei und offen bleiben, sehen Sie sich zuerst Frigate oder Viseron an."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Nutzungsbedingungen](https://cameraui.com/terms) — Tarife, Lizenzen und Tarifende, gelesen am 1. Januar 2027",
          "[Datenschutzerklärung](https://cameraui.com/privacy) — Datenflüsse und Telemetrie",
          "[Dokumentation zur Aufnahme](https://docs.cameraui.com/recording/) — Vorschauphase und Kameraplätze",
          "[Systemanforderungen](https://docs.cameraui.com/intro/requirements) — Mindesthardware",
          "[Releases](https://github.com/cameraui/camera.ui/releases) — Version 2.6.11",
          "[Schnellstart](https://docs.cameraui.com/intro/quick-start) — Reihenfolge der Einrichtung",
          "[KI-Backends](https://docs.cameraui.com/detection/ai-backends) und [KI-Beschreibungen](https://docs.cameraui.com/detection/genai-descriptions)",
          "[Fehlerbehebung](https://docs.cameraui.com/troubleshooting/) — häufige Probleme"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Frigate](/de/power-local-llm/frigate-review) — ein Rekorder mit eingebauter Erkennung.",
          "[Scrypted](/de/power-local-llm/scrypted-review) — eine Kameraplattform für Smart Homes.",
          "[Viseron](/de/power-local-llm/viseron-review) — ein weiterer selbst gehosteter Rekorder.",
          "[Blue Iris](/de/power-local-llm/blue-iris-review) — die Windows-Variante.",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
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
    theme: "Overview & Reference",
    title: "camera.ui Avis : détection locale gratuite pour caméras IP",
    seoTitle: "camera.ui Avis : détection locale gratuite pour caméras IP",
    intro: "[camera.ui](https://cameraui.com) est un logiciel de caméras et NVR de S8 Labs UG, en Allemagne, qui tourne sur votre ordinateur. La dernière version serveur est la 2.6.11 du 29 décembre 2026, et le dépôt a été mis à jour le 1er janvier 2027. Cet article repose sur le site, la documentation et le dépôt lus le 1er janvier 2027.",
    metaDescription: "camera.ui détecte gratuitement personnes, véhicules et sons de vos caméras IP sur votre matériel, HomeKit compris. L'enregistrement demande une offre.",
    twitterDescription: "Avis camera.ui : détection gratuite sur votre matériel, HomeKit et Home Assistant, et le coût de l'enregistrement.",
    audience: "Les propriétaires de caméras IP qui veulent enregistrer et détecter en local sur leur propre ordinateur.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "camera.ui review",
    targetKeywords: [
      "camera.ui avis",
      "camera.ui",
      "camera.ui prix",
      "camera.ui nvr",
      "camera.ui homekit",
      "camera.ui docker",
      "alternative camera.ui"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel N100",
      "Coral",
      "Hailo"
    ],
    leadAnswerBlock: "**[camera.ui](https://cameraui.com) détecte gratuitement objets, visages et sons de vos caméras IP sur votre propre matériel, selon sa [grille tarifaire](https://cameraui.com).** Le direct et HomeKit sont gratuits aussi. **L'enregistrement n'est gratuit que pendant l'aperçu ; selon les [conditions](https://cameraui.com/terms), à la fin d'un essai ou d'une offre, les enregistrements restent sur le disque mais ne peuvent plus être lus.**",
    quickAnswerTop: {
      fr: {
        question: "camera.ui est-il gratuit ?",
        answer: "En partie. La détection d'objets, de visages et de sons sur votre matériel est gratuite, tout comme le direct et la domotique ; l'enregistrement et ce qui en dépend relèvent d'une offre payante.",
        bullets: [
          "Pro est affiché à 39 € par an.",
          "Les offres ne sont pas encore en vente.",
          "Serveur et interface web sont sous MIT.",
          "Les applications mobiles exigent un compte."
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
        label: "Avant d’installer camera.ui",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que camera.ui ?",
        anchor: "what-is-camera-ui"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer camera.ui",
        anchor: "setup-guide"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "IA locale et fonctions",
        anchor: "key-features"
      },
      {
        label: "Ce que vous pouvez en faire",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et sécurité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Concurrents et alternatives",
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
            text: "camera.ui est un enregistreur de caméras auto-hébergé pour Mac, Windows, Linux et Docker avec détection d'objets, de visages et de sons sur votre matériel."
          },
          {
            type: "plain-terms",
            text: "Il relie vos caméras IP à une seule application pour les regarder, être alerté et, avec une offre, enregistrer."
          }
        ],
        items: [
          "Version serveur 2.6.11 du 29 décembre 2026.",
          "Gratuit : direct, détection, zones, automatisations, HomeKit et Home Assistant.",
          "Pro : enregistrement, lecture, export, notifications, recherche et descriptions IA.",
          "Une partie est sous MIT ; l’enregistreur et les applications sont propriétaires."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé uniquement sur des documents publiés. PromptQuorum n'a pas fait fonctionner camera.ui ; précision et charge ne sont pas évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer camera.ui",
        content: "**Vérifiez ce qui se passe après l'aperçu avant de compter sur lui comme enregistreur.**",
        items: [
          "**Prix :** la page allemande de l'éditeur affiche Pro à 39 € par an avec 4 caméras, puis dès 8 € par an et par caméra ; l'achat n'est pas encore possible.",
          "**Fin d'offre :** enregistrement et lecture s'arrêtent ; les anciens clips restent stockés mais illisibles.",
          "**Première connexion :** l'installation Docker démarre avec `admin` / `admin`, changez le mot de passe aussitôt.",
          "**Matériel :** le [minimum documenté](https://docs.cameraui.com/intro/requirements) est de 4 cœurs modernes, 8 Go de RAM et environ 16 Go de SSD pour l'application."
        ]
      },
      overview: {
        id: "what-is-camera-ui",
        title: "Qu’est-ce que camera.ui ?",
        content: [
          "**camera.ui se connecte par RTSP, ONVIF, HTTP et d'autres protocoles.** Des extensions couvrent Reolink, Eufy ou Ring ; les caméras cloud passent par le cloud du fabricant et ne sont pas couvertes par le support.",
          "Le site présente le produit comme un aperçu encore en cours, et les conditions précisent que ce n'est pas un système d'alarme certifié."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Sur Mac ou Windows, l'application de bureau ; sur un serveur Linux, Docker.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[cameraui.com](https://cameraui.com)"
          },
          {
            Option: "Bureau",
            "Comment l’obtenir": "[Téléchargement](https://cameraui.com/download) : .dmg, .exe, AppImage, .deb"
          },
          {
            Option: "Serveur",
            "Comment l’obtenir": "[Guide Docker](https://docs.cameraui.com/install/docker), aussi Proxmox, Linux et Home Assistant"
          },
          {
            Option: "Téléphone",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/app/id6763879474) et [Google Play](https://play.google.com/store/apps/details?id=com.cameraui.app)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/cameraui/camera.ui)"
          }
        ],
        note: "Les applications mobiles affichent seulement un serveur que vous exploitez ailleurs. Une application Apple TV est en bêta."
      },
      setup: {
        id: "setup-guide",
        title: "Installer camera.ui",
        content: [
          "**Le [démarrage rapide](https://docs.cameraui.com/intro/quick-start) de l'éditeur suit cet ordre.**"
        ],
        numberedItems: [
          "Installez l'application de bureau sur Mac ou Windows, ou lancez le fichier Docker Compose sous Linux.",
          "Ouvrez l'application, ou `https://<ip-serveur>:3443` dans un navigateur ; le certificat est auto-signé, le navigateur avertit une fois.",
          "Connectez-vous depuis votre réseau avec `admin` / `admin`, puis choisissez vos identifiants dans l'assistant.",
          "Ajoutez une caméra : sélectionnez-la sous « Discovered » (ONVIF doit être activé) ou saisissez son URL RTSP.",
          "Ajoutez un moteur de mouvement tel que Rust Motion et un backend IA adapté, puis activez-les pour chaque caméra.",
          "Pour l'enregistrement ou les applications mobiles, créez un compte sur cloud.cameraui.com et enregistrez le serveur."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Un mini PC Intel N100 ou un Mac Apple Silicon suffit pour une installation courante, selon la [configuration requise](https://docs.cameraui.com/intro/requirements).**"
        ],
        items: [
          "**Minimum :** 4 cœurs modernes, 8 GB de RAM et environ 16 GB de SSD pour l'application.",
          "**Conseillé :** Apple Silicon (M1 ou plus récent), Intel N100 ou mieux, avec 16 GB de RAM.",
          "**Enregistrements :** un disque séparé, dimensionné selon le nombre de caméras et la durée de conservation.",
          "**Image Docker NVIDIA :** le [guide Docker](https://docs.cameraui.com/install/docker) demande un pilote 580 ou plus récent, avec une image CUDA 12 pour les anciens."
        ]
      },
      features: {
        id: "key-features",
        title: "IA locale et fonctions",
        content: [
          "**La détection tourne sur votre matériel via des extensions. Ce sont les descriptions de l'éditeur.**"
        ],
        items: [
          "**Détection.** Mouvement, personnes, véhicules, animaux, visages, plaques et sons, avec cinq types de zones.",
          "**Accélérateurs.** CoreML, OpenVINO, ONNX, NCNN, Coral et Hailo. D'après la [documentation des backends](https://docs.cameraui.com/detection/ai-backends), Coral et Hailo sont réservés à Linux, Hailo ne détecte que des objets et Coral a besoin d'un autre backend pour reconnaître les visages.",
          "**Descriptions IA (Pro).** Rédigées par un modèle choisi : Ollama ou autre serveur local, ou un fournisseur cloud.",
          "**Domotique.** HomeKit avec Secure Video, Home Assistant et MQTT.",
          "**Accès distant.** Sans redirection de port ; facultatif et désactivé par défaut."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ce que vous pouvez en faire",
        content: [
          "**Usages typiques, tels que l'éditeur les décrit.**"
        ],
        items: [
          "**Mur de caméras :** des dispositions jusqu'à 26 caméras, enregistrées par appareil.",
          "**Caméras dans Apple Maison :** associez chaque caméra, HomeKit Secure Video compris.",
          "**Home Assistant :** exécutez le serveur comme application dans Home Assistant OS ou ajoutez l'intégration.",
          "**Textes d'événements privés (Pro) :** Ollama ou un autre serveur local décrit les événements ; avec un fournisseur cloud, les images lui sont envoyées."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et sécurité",
        content: [
          "**La [politique de confidentialité](https://cameraui.com/privacy) indique que caméras, enregistrements et réglages restent sur votre matériel et que le logiciel n'envoie aucune télémétrie.** Il contacte néanmoins npm, PyPI, GitHub, les serveurs de téléchargement de l'éditeur et des services de connexion. L'accès distant passe par défaut par un tunnel Cloudflare, et selon la politique Cloudflare peut techniquement voir ce trafic. Un fournisseur d'IA cloud choisi voit les images qu'il décrit."
        ],
        callouts: [
          {
            type: "note",
            text: "Filmer des personnes et lire visages ou plaques est encadré dans de nombreux pays ; vérifiez les règles là où pointent vos caméras. Ceci n'est pas un conseil juridique."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Attendre une détection sans extensions.** Chaque caméra a besoin d'un moteur de mouvement et, pour les objets, d'un backend IA.",
          "**Des zones qui ratent l'endroit.** Le [guide de dépannage](https://docs.cameraui.com/troubleshooting/) conseille de vérifier que les zones couvrent la surface et listent le type voulu.",
          "**Tester seulement dans camera.ui.** Si une caméra ne se connecte pas, la documentation suggère d'essayer son URL RTSP dans un lecteur comme VLC.",
          "**Disque plein en rétention stricte.** L'enregistrement se met en pause jusqu'à libération d'espace."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Frigate](/fr/power-local-llm/frigate-review)",
            Plateformes: "Linux, Mac",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Enregistrement et détection sans frais de licence"
          },
          {
            Application: "[Scrypted](/fr/power-local-llm/scrypted-review)",
            Plateformes: "Windows, Mac, Linux, Docker",
            "Prix / licence": "Cœur gratuit, NVR payant",
            "Différence principale": "Relie les caméras à HomeKit et Google Home"
          },
          {
            Application: "[Viseron](/fr/power-local-llm/viseron-review)",
            Plateformes: "Docker (Linux)",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Enregistreur open source à composants"
          },
          {
            Application: "[Blue Iris](/fr/power-local-llm/blue-iris-review)",
            Plateformes: "Windows",
            "Prix / licence": "Payant / propriétaire",
            "Différence principale": "Programme Windows permanent"
          }
        ],
        note: "Descriptions brèves tirées de nos articles."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il un compte ?",
            a: "Pas pour le serveur, l'application de bureau ou Apple TV sur votre réseau. L'enregistrement (même en aperçu), les mobiles, les notifications et l'accès distant en exigent un."
          },
          {
            q: "Les descriptions IA peuvent-elles rester locales ?",
            a: "Oui, avec Ollama ou un autre modèle local ; elles exigent tout de même une offre d'enregistrement."
          },
          {
            q: "Qui édite camera.ui ?",
            a: "S8 Labs UG (haftungsbeschränkt), à Salzgitter en Allemagne, selon les mentions légales."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "camera.ui convient si vous voulez un système de caméras local avec HomeKit ou Home Assistant et acceptez un enregistreur payant à terme. Si l'enregistrement doit rester gratuit et ouvert, regardez d'abord Frigate ou Viseron."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Conditions d’utilisation](https://cameraui.com/terms) — offres, licences et fin d’offre, lues le 1er janvier 2027",
          "[Politique de confidentialité](https://cameraui.com/privacy) — flux de données et télémétrie",
          "[Documentation d’enregistrement](https://docs.cameraui.com/recording/) — aperçu et emplacements de caméras",
          "[Configuration requise](https://docs.cameraui.com/intro/requirements) — matériel minimal",
          "[Versions](https://github.com/cameraui/camera.ui/releases) — version 2.6.11",
          "[Démarrage rapide](https://docs.cameraui.com/intro/quick-start) — ordre d'installation",
          "[Backends IA](https://docs.cameraui.com/detection/ai-backends) et [descriptions IA](https://docs.cameraui.com/detection/genai-descriptions)",
          "[Dépannage](https://docs.cameraui.com/troubleshooting/) — problèmes courants"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Frigate](/fr/power-local-llm/frigate-review) — un enregistreur avec détection intégrée.",
          "[Scrypted](/fr/power-local-llm/scrypted-review) — une plateforme de caméras pour la maison.",
          "[Viseron](/fr/power-local-llm/viseron-review) — un autre enregistreur auto-hébergé.",
          "[Blue Iris](/fr/power-local-llm/blue-iris-review) — l’option Windows.",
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
    theme: "Overview & Reference",
    title: "camera.ui Reseña: detección local gratis para cámaras IP",
    seoTitle: "camera.ui Reseña: detección local gratis para cámaras IP",
    intro: "[camera.ui](https://cameraui.com) es software de cámaras y NVR de S8 Labs UG, de Alemania, que funciona en tu equipo. La última versión del servidor es la 2.6.11, del 29 de diciembre de 2026, y el repositorio se actualizó el 1 de enero de 2027. Esta reseña se basa en la web, la documentación y el repositorio leídos el 1 de enero de 2027.",
    metaDescription: "camera.ui detecta gratis personas, vehículos y sonidos de tus cámaras IP en tu propio hardware, con HomeKit incluido. Para grabar hace falta un plan.",
    twitterDescription: "Reseña de camera.ui: detección gratis en tu hardware, HomeKit y Home Assistant, y lo que cuesta grabar.",
    audience: "Propietarios de cámaras IP que quieren grabar y detectar en local en su propio equipo.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "camera.ui review",
    targetKeywords: [
      "camera.ui opinión",
      "camera.ui",
      "camera.ui precio",
      "camera.ui nvr",
      "camera.ui homekit",
      "camera.ui docker",
      "alternativa camera.ui"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel N100",
      "Coral",
      "Hailo"
    ],
    leadAnswerBlock: "**[camera.ui](https://cameraui.com) detecta gratis objetos, caras y sonidos de tus cámaras IP en tu propio hardware, según sus [precios](https://cameraui.com).** La vista en directo y HomeKit también son gratis. **Grabar solo es gratis durante la vista previa; según las [condiciones](https://cameraui.com/terms), al terminar una prueba o un plan las grabaciones siguen en el disco pero no se pueden reproducir.**",
    quickAnswerTop: {
      es: {
        question: "¿camera.ui es gratis?",
        answer: "En parte. La detección de objetos, caras y sonidos en tu hardware es gratis, igual que la vista en directo y la domótica; la grabación y lo que depende de ella son de pago.",
        bullets: [
          "Pro figura a 39 € al año.",
          "Los planes aún no se venden.",
          "Servidor e interfaz web son MIT.",
          "Las apps móviles exigen cuenta."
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
        label: "Antes de instalar camera.ui",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es camera.ui?",
        anchor: "what-is-camera-ui"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar camera.ui",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "IA local y funciones",
        anchor: "key-features"
      },
      {
        label: "Qué puedes hacer con él",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y seguridad",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Competidores y alternativas",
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
            text: "camera.ui es un grabador de cámaras autoalojado para Mac, Windows, Linux y Docker con detección de objetos, caras y sonidos en tu hardware."
          },
          {
            type: "plain-terms",
            text: "Conecta tus cámaras IP en una sola app para verlas, recibir avisos y, con un plan, grabar."
          }
        ],
        items: [
          "Versión del servidor 2.6.11, del 29 de diciembre de 2026.",
          "Gratis: directo, detección, zonas, automatizaciones, HomeKit y Home Assistant.",
          "Pro: grabación, reproducción, exportación, avisos push, búsqueda y descripciones IA.",
          "Parte es MIT; el grabador y las apps son propietarios."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado solo en material publicado. PromptQuorum no ha usado camera.ui; la precisión y la carga no están evaluadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar camera.ui",
        content: "**Comprueba qué ocurre después de la vista previa antes de confiar en él como grabador.**",
        items: [
          "**Precio:** la página en alemán del fabricante muestra Pro a 39 € al año con 4 cámaras y más desde 8 € al año cada una; todavía no se puede comprar.",
          "**Fin del plan:** se detienen grabación y reproducción; los clips antiguos quedan guardados sin poder verse.",
          "**Primer acceso:** la instalación Docker arranca con `admin` / `admin`; cambia la contraseña enseguida.",
          "**Hardware:** el [mínimo documentado](https://docs.cameraui.com/intro/requirements) son 4 núcleos modernos, 8 GB de RAM y unos 16 GB de SSD para la app."
        ]
      },
      overview: {
        id: "what-is-camera-ui",
        title: "¿Qué es camera.ui?",
        content: [
          "**camera.ui conecta cámaras por RTSP, ONVIF, HTTP y otros protocolos.** Hay plugins para Reolink, Eufy o Ring; las cámaras en la nube pasan por la nube del fabricante y el soporte no las cubre.",
          "La web lo describe como una vista previa aún en desarrollo, y las condiciones dicen que no es un sistema de alarma certificado."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**En Mac o Windows usa la app de escritorio; en un servidor Linux, Docker.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[cameraui.com](https://cameraui.com)"
          },
          {
            "Opción": "Escritorio",
            "Cómo obtenerlo": "[Descarga](https://cameraui.com/download): .dmg, .exe, AppImage, .deb"
          },
          {
            "Opción": "Servidor",
            "Cómo obtenerlo": "[Guía de Docker](https://docs.cameraui.com/install/docker), también Proxmox, Linux y Home Assistant"
          },
          {
            "Opción": "Móvil",
            "Cómo obtenerlo": "[App Store](https://apps.apple.com/app/id6763879474) y [Google Play](https://play.google.com/store/apps/details?id=com.cameraui.app)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/cameraui/camera.ui)"
          }
        ],
        note: "Las apps móviles solo muestran un servidor que ejecutas en otro equipo. Hay una app para Apple TV en beta."
      },
      setup: {
        id: "setup-guide",
        title: "Cómo configurar camera.ui",
        content: [
          "**El [inicio rápido](https://docs.cameraui.com/intro/quick-start) del fabricante sigue este orden.**"
        ],
        numberedItems: [
          "Instala la aplicación de escritorio en Mac o Windows, o arranca el archivo Docker Compose en Linux.",
          "Abre la aplicación o `https://<ip-del-servidor>:3443` en el navegador; el certificado es autofirmado y el navegador avisa una vez.",
          "Entra desde tu red con `admin` / `admin` y define tu usuario y contraseña en el asistente.",
          "Añade una cámara: elígela en «Discovered» (ONVIF debe estar activado) o introduce su URL RTSP.",
          "Añade un motor de movimiento como Rust Motion y un backend de IA para tu hardware, y actívalos en cada cámara.",
          "Para grabar o usar las apps móviles, crea una cuenta en cloud.cameraui.com y registra el servidor."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Un mini PC Intel N100 o un Mac con Apple Silicon bastan para una instalación típica, según los [requisitos](https://docs.cameraui.com/intro/requirements).**"
        ],
        items: [
          "**Mínimo:** 4 núcleos modernos, 8 GB de RAM y unos 16 GB de SSD para la aplicación.",
          "**Recomendado:** Apple Silicon (M1 o posterior), Intel N100 o superior, con 16 GB de RAM.",
          "**Grabaciones:** un disco aparte, según el número de cámaras y los días que guardes.",
          "**Imagen Docker NVIDIA:** la [guía de Docker](https://docs.cameraui.com/install/docker) pide el controlador 580 o posterior, con una imagen CUDA 12 para los antiguos."
        ]
      },
      features: {
        id: "key-features",
        title: "IA local y funciones",
        content: [
          "**La detección se ejecuta en tu hardware mediante plugins. Son descripciones del fabricante.**"
        ],
        items: [
          "**Detección.** Movimiento, personas, vehículos, animales, caras, matrículas y sonidos, con cinco tipos de zona.",
          "**Aceleradores.** CoreML, OpenVINO, ONNX, NCNN, Coral y Hailo. Según la [documentación de backends](https://docs.cameraui.com/detection/ai-backends), Coral y Hailo solo funcionan en Linux, Hailo solo detecta objetos y Coral necesita otro backend para reconocer caras.",
          "**Descripciones IA (Pro).** Las escribe el modelo que elijas: Ollama u otro servidor local, o un proveedor en la nube.",
          "**Domótica.** HomeKit con Secure Video, Home Assistant y MQTT.",
          "**Acceso remoto.** Sin abrir puertos; opcional y desactivado por defecto."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Qué puedes hacer con él",
        content: [
          "**Usos habituales, tal como los describe el fabricante.**"
        ],
        items: [
          "**Mosaico de cámaras:** diseños de hasta 26 cámaras, guardados por dispositivo.",
          "**Cámaras en Apple Casa:** vincula cada cámara, incluido HomeKit Secure Video.",
          "**Home Assistant:** ejecuta el servidor como aplicación en Home Assistant OS o añade la integración.",
          "**Textos de eventos privados (Pro):** Ollama u otro servidor local describe los eventos; con un proveedor en la nube, las imágenes se envían a él."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y seguridad",
        content: [
          "**La [política de privacidad](https://cameraui.com/privacy) dice que cámaras, grabaciones y ajustes permanecen en tu hardware y que el software no envía telemetría.** Sí contacta con npm, PyPI, GitHub, los servidores de descarga del fabricante y servicios de conexión. El acceso remoto usa por defecto un túnel de Cloudflare, y según la política Cloudflare puede acceder técnicamente a ese tráfico. Un proveedor de IA en la nube que elijas ve las imágenes que describe."
        ],
        callouts: [
          {
            type: "note",
            text: "Grabar personas y leer caras o matrículas está regulado en muchos lugares; revisa las normas del sitio que enfocan tus cámaras. Esto no es asesoramiento legal."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Esperar detección sin plugins.** Cada cámara necesita un motor de movimiento y, para objetos, un backend de IA asignado.",
          "**Zonas que no cubren el punto.** La [guía de problemas](https://docs.cameraui.com/troubleshooting/) aconseja comprobar que las zonas cubren el área e incluyen el tipo de objeto.",
          "**Probar solo dentro de camera.ui.** Si una cámara no conecta, la documentación sugiere probar su URL RTSP en un reproductor como VLC.",
          "**Disco lleno con retención estricta.** La grabación se pausa hasta liberar espacio."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Frigate](/es/power-local-llm/frigate-review)",
            Plataformas: "Linux, Mac",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Grabación y detección sin cuota de licencia"
          },
          {
            App: "[Scrypted](/es/power-local-llm/scrypted-review)",
            Plataformas: "Windows, Mac, Linux, Docker",
            "Precio / licencia": "Núcleo gratis, NVR de pago",
            "Diferencia principal": "Conecta cámaras con HomeKit y Google Home"
          },
          {
            App: "[Viseron](/es/power-local-llm/viseron-review)",
            Plataformas: "Docker (Linux)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Grabador de código abierto por componentes"
          },
          {
            App: "[Blue Iris](/es/power-local-llm/blue-iris-review)",
            Plataformas: "Windows",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia principal": "Programa de grabación para Windows"
          }
        ],
        note: "Descripciones breves de nuestras reseñas."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito una cuenta?",
            a: "No para el servidor, la app de escritorio o Apple TV en tu red. La grabación (también en la vista previa), las apps móviles, los avisos y el acceso remoto sí la exigen."
          },
          {
            q: "¿Pueden quedar locales las descripciones IA?",
            a: "Sí, con Ollama u otro modelo local; aun así requieren un plan de grabación."
          },
          {
            q: "¿Quién está detrás de camera.ui?",
            a: "Según el aviso legal, S8 Labs UG (haftungsbeschränkt), en Salzgitter, Alemania."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "camera.ui te encaja si quieres un sistema de cámaras local con HomeKit o Home Assistant y aceptas un grabador de pago más adelante. Si la grabación debe seguir gratis y abierta, mira antes Frigate o Viseron."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Condiciones de servicio](https://cameraui.com/terms) — planes, licencias y fin del plan, leídas el 1 de enero de 2027",
          "[Política de privacidad](https://cameraui.com/privacy) — flujos de datos y telemetría",
          "[Documentación de grabación](https://docs.cameraui.com/recording/) — vista previa y plazas de cámara",
          "[Requisitos del sistema](https://docs.cameraui.com/intro/requirements) — hardware mínimo",
          "[Versiones](https://github.com/cameraui/camera.ui/releases) — versión 2.6.11",
          "[Inicio rápido](https://docs.cameraui.com/intro/quick-start) — orden de configuración",
          "[Backends de IA](https://docs.cameraui.com/detection/ai-backends) y [descripciones con IA](https://docs.cameraui.com/detection/genai-descriptions)",
          "[Solución de problemas](https://docs.cameraui.com/troubleshooting/) — fallos habituales"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Frigate](/es/power-local-llm/frigate-review) — un grabador con detección integrada.",
          "[Scrypted](/es/power-local-llm/scrypted-review) — una plataforma de cámaras para casas inteligentes.",
          "[Viseron](/es/power-local-llm/viseron-review) — otro grabador autoalojado.",
          "[Blue Iris](/es/power-local-llm/blue-iris-review) — la opción para Windows.",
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
    theme: "Overview & Reference",
    title: "camera.ui Análise: detecção local grátis para câmeras IP",
    seoTitle: "camera.ui Análise: detecção local grátis para câmeras IP",
    intro: "O [camera.ui](https://cameraui.com) é um software de câmeras e NVR da S8 Labs UG, da Alemanha, que roda no seu computador. A versão mais recente do servidor é a 2.6.11, de 29 de dezembro de 2026, e o repositório foi atualizado em 1º de janeiro de 2027. Esta análise se baseia no site, na documentação e no repositório lidos em 1º de janeiro de 2027.",
    metaDescription: "O camera.ui detecta de graça pessoas, veículos e sons das suas câmeras IP no seu próprio hardware, com HomeKit incluído. Para gravar é preciso plano.",
    twitterDescription: "Análise do camera.ui: detecção grátis no seu hardware, HomeKit e Home Assistant, e quanto custa gravar.",
    audience: "Donos de câmeras IP que querem gravar e detectar localmente no próprio computador.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "camera.ui review",
    targetKeywords: [
      "camera.ui review",
      "camera.ui",
      "camera.ui preço",
      "camera.ui nvr",
      "camera.ui homekit",
      "camera.ui docker",
      "alternativa camera.ui"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel N100",
      "Coral",
      "Hailo"
    ],
    leadAnswerBlock: "**O [camera.ui](https://cameraui.com) detecta de graça objetos, rostos e sons das suas câmeras IP no seu próprio hardware, segundo os [preços](https://cameraui.com).** Imagem ao vivo e HomeKit também são grátis. **Gravar só é grátis durante a prévia; segundo os [termos](https://cameraui.com/terms), ao fim de um teste ou plano as gravações continuam no disco, mas não podem ser reproduzidas.**",
    quickAnswerTop: {
      pt: {
        question: "O camera.ui é grátis?",
        answer: "Em parte. A detecção de objetos, rostos e sons no seu hardware é grátis, assim como a imagem ao vivo e a casa inteligente; a gravação e o que depende dela são pagos.",
        bullets: [
          "O Pro aparece por US$ 39 ao ano.",
          "Os planos ainda não estão à venda.",
          "Servidor e interface web são MIT.",
          "Os apps móveis exigem conta."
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
        label: "Antes de instalar o camera.ui",
        anchor: "before-you-install"
      },
      {
        label: "O que é o camera.ui?",
        anchor: "what-is-camera-ui"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o camera.ui",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "IA local e recursos",
        anchor: "key-features"
      },
      {
        label: "O que dá para fazer",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e segurança",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Concorrentes e alternativas",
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
        label: "Leia também",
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
            text: "O camera.ui é um gravador de câmeras auto-hospedado para Mac, Windows, Linux e Docker com detecção de objetos, rostos e sons no seu hardware."
          },
          {
            type: "plain-terms",
            text: "Ele junta suas câmeras IP em um único app para você assistir, receber avisos e, com um plano, gravar."
          }
        ],
        items: [
          "Versão do servidor 2.6.11, de 29 de dezembro de 2026.",
          "Grátis: ao vivo, detecção, zonas, automações, HomeKit e Home Assistant.",
          "Pro: gravação, reprodução, exportação, push, busca e descrições com IA.",
          "Parte é MIT; o gravador e os apps são proprietários."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado apenas em material publicado. O PromptQuorum não usou o camera.ui; precisão e carga não foram avaliadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o camera.ui",
        content: "**Veja o que acontece depois da prévia antes de depender dele como gravador.**",
        items: [
          "**Preço:** o fabricante lista o Pro por US$ 39 ao ano com 4 câmeras, e vagas extras a partir de US$ 8 ao ano; ainda não dá para comprar. Os preços no Brasil podem variar bastante devido a impostos de importação.",
          "**Fim do plano:** gravação e reprodução param; os vídeos antigos ficam salvos, mas não tocam.",
          "**Primeiro acesso:** a instalação Docker começa com `admin` / `admin`; troque a senha imediatamente.",
          "**Hardware:** o [mínimo documentado](https://docs.cameraui.com/intro/requirements) é 4 núcleos modernos, 8 GB de RAM e cerca de 16 GB de SSD para o app."
        ]
      },
      overview: {
        id: "what-is-camera-ui",
        title: "O que é o camera.ui?",
        content: [
          "**O camera.ui conecta câmeras por RTSP, ONVIF, HTTP e outros protocolos.** Há plugins para Reolink, Eufy e Ring; câmeras em nuvem passam pela nuvem do fabricante e não são cobertas pelo suporte.",
          "O site o apresenta como uma prévia ainda em desenvolvimento, e os termos dizem que não é um sistema de alarme certificado."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**No Mac ou Windows, use o app de desktop; num servidor Linux, o Docker.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[cameraui.com](https://cameraui.com)"
          },
          {
            "Opção": "Desktop",
            "Como obter": "[Download](https://cameraui.com/download): .dmg, .exe, AppImage, .deb"
          },
          {
            "Opção": "Servidor",
            "Como obter": "[Guia do Docker](https://docs.cameraui.com/install/docker), também Proxmox, Linux e Home Assistant"
          },
          {
            "Opção": "Celular",
            "Como obter": "[App Store](https://apps.apple.com/app/id6763879474) e [Google Play](https://play.google.com/store/apps/details?id=com.cameraui.app)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/cameraui/camera.ui)"
          }
        ],
        note: "Os apps móveis apenas mostram um servidor que você mantém em outro lugar. Há um app para Apple TV em beta."
      },
      setup: {
        id: "setup-guide",
        title: "Como configurar o camera.ui",
        content: [
          "**O [início rápido](https://docs.cameraui.com/intro/quick-start) do fabricante segue esta ordem.**"
        ],
        numberedItems: [
          "Instale o aplicativo de desktop no Mac ou Windows, ou inicie o arquivo Docker Compose no Linux.",
          "Abra o aplicativo ou `https://<ip-do-servidor>:3443` no navegador; o certificado é autoassinado e o navegador avisa uma vez.",
          "Entre pela sua rede com `admin` / `admin` e defina usuário e senha próprios no assistente.",
          "Adicione uma câmera: escolha em “Discovered” (o ONVIF precisa estar ativo) ou informe a URL RTSP.",
          "Adicione um motor de movimento, como o Rust Motion, e um backend de IA para o seu hardware, e ative-os em cada câmera.",
          "Para gravar ou usar os apps de celular, crie uma conta em cloud.cameraui.com e registre o servidor."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Um mini PC Intel N100 ou um Mac com Apple Silicon bastam para uma instalação típica, segundo os [requisitos](https://docs.cameraui.com/intro/requirements).**"
        ],
        items: [
          "**Mínimo:** 4 núcleos modernos, 8 GB de RAM e cerca de 16 GB de SSD para o aplicativo.",
          "**Recomendado:** Apple Silicon (M1 ou mais novo), Intel N100 ou melhor, com 16 GB de RAM.",
          "**Gravações:** um disco separado, conforme o número de câmeras e o tempo de retenção.",
          "**Imagem Docker NVIDIA:** o [guia do Docker](https://docs.cameraui.com/install/docker) pede driver 580 ou mais novo, com imagem CUDA 12 para drivers antigos."
        ]
      },
      features: {
        id: "key-features",
        title: "IA local e recursos",
        content: [
          "**A detecção roda no seu hardware por plugins. São descrições do fabricante.**"
        ],
        items: [
          "**Detecção.** Movimento, pessoas, veículos, animais, rostos, placas e sons, com cinco tipos de zona.",
          "**Aceleradores.** CoreML, OpenVINO, ONNX, NCNN, Coral e Hailo. Segundo a [documentação dos backends](https://docs.cameraui.com/detection/ai-backends), Coral e Hailo só funcionam no Linux, o Hailo detecta apenas objetos e o Coral precisa de outro backend para reconhecer rostos.",
          "**Descrições com IA (Pro).** Escritas pelo modelo escolhido: Ollama ou outro servidor local, ou um provedor em nuvem.",
          "**Casa inteligente.** HomeKit com Secure Video, Home Assistant e MQTT.",
          "**Acesso remoto.** Sem abrir portas; opcional e desligado por padrão."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "O que dá para fazer",
        content: [
          "**Usos comuns, como o fabricante descreve.**"
        ],
        items: [
          "**Mural de câmeras:** layouts com até 26 câmeras, salvos por aparelho.",
          "**Câmeras no app Casa da Apple:** pareie cada câmera, inclusive com HomeKit Secure Video.",
          "**Home Assistant:** rode o servidor como aplicativo no Home Assistant OS ou adicione a integração.",
          "**Textos de eventos privados (Pro):** o Ollama ou outro servidor local descreve os eventos; com um provedor em nuvem, as imagens vão para ele."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e segurança",
        content: [
          "**A [política de privacidade](https://cameraui.com/privacy) diz que câmeras, gravações e configurações ficam no seu hardware e que o software não envia telemetria.** Ele contata npm, PyPI, GitHub, servidores de download do fabricante e serviços de conexão. O acesso remoto usa por padrão um túnel da Cloudflare, e a política afirma que a Cloudflare pode tecnicamente acessar esse tráfego. Um provedor de IA em nuvem escolhido vê as imagens que descreve."
        ],
        callouts: [
          {
            type: "note",
            text: "Gravar pessoas e ler rostos ou placas é regulado em muitos lugares; verifique as regras do local das câmeras. Isto não é aconselhamento jurídico."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar detecção sem plugins.** Cada câmera precisa de um motor de movimento e, para objetos, de um backend de IA.",
          "**Zonas que não cobrem o ponto.** O [guia de problemas](https://docs.cameraui.com/troubleshooting/) recomenda conferir se as zonas cobrem a área e incluem o tipo de objeto.",
          "**Testar só dentro do camera.ui.** Se uma câmera não conecta, a documentação sugere testar a URL RTSP em um player como o VLC.",
          "**Disco cheio com retenção estrita.** A gravação pausa até liberar espaço."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Frigate](/pt/power-local-llm/frigate-review)",
            Plataformas: "Linux, Mac",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Gravação e detecção sem taxa de licença"
          },
          {
            App: "[Scrypted](/pt/power-local-llm/scrypted-review)",
            Plataformas: "Windows, Mac, Linux, Docker",
            "Preço / licença": "Núcleo grátis, NVR pago",
            "Principal diferença": "Liga câmeras ao HomeKit e ao Google Home"
          },
          {
            App: "[Viseron](/pt/power-local-llm/viseron-review)",
            Plataformas: "Docker (Linux)",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Gravador de código aberto em componentes"
          },
          {
            App: "[Blue Iris](/pt/power-local-llm/blue-iris-review)",
            Plataformas: "Windows",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Programa de gravação para Windows"
          }
        ],
        note: "Descrições curtas das nossas análises."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de conta?",
            a: "Não para o servidor, o app de desktop ou o da Apple TV na sua rede. Gravação (mesmo na prévia), apps de celular, push e acesso remoto exigem."
          },
          {
            q: "As descrições com IA podem ficar locais?",
            a: "Sim, com Ollama ou outro modelo local; ainda assim exigem plano de gravação."
          },
          {
            q: "Quem está por trás do camera.ui?",
            a: "Segundo o aviso legal, a S8 Labs UG (haftungsbeschränkt), de Salzgitter, Alemanha."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O camera.ui serve para quem quer um sistema de câmeras local com HomeKit ou Home Assistant e aceita um gravador pago no futuro. Se a gravação precisa continuar grátis e aberta, veja antes o Frigate ou o Viseron."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Termos de serviço](https://cameraui.com/terms) — planos, licenças e fim do plano, lidos em 1º de janeiro de 2027",
          "[Política de privacidade](https://cameraui.com/privacy) — fluxos de dados e telemetria",
          "[Documentação de gravação](https://docs.cameraui.com/recording/) — prévia e vagas de câmera",
          "[Requisitos do sistema](https://docs.cameraui.com/intro/requirements) — hardware mínimo",
          "[Versões](https://github.com/cameraui/camera.ui/releases) — versão 2.6.11",
          "[Início rápido](https://docs.cameraui.com/intro/quick-start) — ordem de configuração",
          "[Backends de IA](https://docs.cameraui.com/detection/ai-backends) e [descrições com IA](https://docs.cameraui.com/detection/genai-descriptions)",
          "[Solução de problemas](https://docs.cameraui.com/troubleshooting/) — falhas comuns"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Frigate](/pt/power-local-llm/frigate-review) — um gravador com detecção integrada.",
          "[Scrypted](/pt/power-local-llm/scrypted-review) — uma plataforma de câmeras para casas inteligentes.",
          "[Viseron](/pt/power-local-llm/viseron-review) — outro gravador auto-hospedado.",
          "[Blue Iris](/pt/power-local-llm/blue-iris-review) — a opção para Windows.",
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
    theme: "Overview & Reference",
    title: "camera.uiレビュー：IPカメラの無料ローカル検出",
    seoTitle: "camera.uiレビュー：IPカメラの無料ローカル検出",
    intro: "[camera.ui](https://cameraui.com)はドイツのS8 Labs UGによるカメラ・NVRソフトで、自分のPCで動きます。最新のサーバー版は2026年12月29日の2.6.11で、リポジトリは2027年1月1日に更新されています。本記事は2027年1月1日に読んだ公式サイト、ドキュメント、リポジトリに基づきます。",
    metaDescription: "camera.uiはIPカメラの人物・車・音の検出を自分の機器で無料実行し、HomeKitにも対応します。録画とその関連機能には有料プランが必要で、プレビュー期間中は無料で試せます。",
    twitterDescription: "camera.uiレビュー：自分の機器で無料の検出、HomeKitとHome Assistant、録画の料金を解説します。",
    audience: "IPカメラの録画と検出を自分のPCで行いたい人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "camera.ui レビュー",
    targetKeywords: [
      "camera.ui レビュー",
      "camera.ui 使い方",
      "camera.ui 料金",
      "camera.ui nvr",
      "camera.ui homekit",
      "camera.ui docker",
      "camera.ui 代替"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel N100",
      "Coral",
      "Hailo"
    ],
    leadAnswerBlock: "**[camera.ui](https://cameraui.com)は[料金表](https://cameraui.com)によると、IPカメラの物体・顔・音の検出を自分の機器で無料実行できます。** ライブ表示とHomeKit連携も無料です。**録画が無料なのはプレビュー期間だけです。[利用規約](https://cameraui.com/terms)によれば、試用やプランの終了後、録画はディスクに残っても再生できません。**",
    quickAnswerTop: {
      ja: {
        question: "camera.uiは無料ですか?",
        answer: "一部は無料です。自分の機器での物体・顔・音の検出、ライブ表示、スマートホーム機能は無料で、録画とその関連機能は有料プランに含まれます。",
        bullets: [
          "Proは年39ドルと掲載。",
          "プランはまだ販売前。",
          "サーバーとWeb画面はMIT。",
          "スマホアプリはアカウント必須。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "camera.uiを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "camera.uiとは？",
        anchor: "what-is-camera-ui"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "camera.uiの設定手順",
        anchor: "setup-guide"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルAIと機能",
        anchor: "key-features"
      },
      {
        label: "できること",
        anchor: "usage-examples"
      },
      {
        label: "データの流れと安全性",
        anchor: "privacy"
      },
      {
        label: "よくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替ソフト",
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
        label: "情報源",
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
            text: "camera.uiはMac、Windows、Linux、Docker向けの自己ホスト型カメラ録画ソフトで、物体・顔・音を手元の機器で検出します。"
          },
          {
            type: "plain-terms",
            text: "IPカメラを1つのアプリにまとめ、視聴や通知、プランがあれば録画ができます。"
          }
        ],
        items: [
          "サーバー版2.6.11(2026年12月29日)。",
          "無料:ライブ、検出、ゾーン、自動化、HomeKit、Home Assistant。",
          "Pro:録画、再生、書き出し、通知、検索、AI説明文。",
          "一部はMIT、録画機能とアプリは非公開ソース。"
        ],
        callouts: [
          {
            type: "note",
            text: "公開資料のみに基づきます。PromptQuorumはcamera.uiを動かしておらず、精度や負荷は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "camera.uiを導入する前に",
        content: "**録画機として頼る前に、プレビュー後の扱いを確認してください。**",
        items: [
          "**価格:** 開発元はProを年39ドル(カメラ4台分)、追加枠を1枠年8ドルからと掲載しています。まだ購入はできません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。",
          "**プラン終了:** 録画と再生が止まり、過去の映像は保存されたまま再生できなくなります。",
          "**初回ログイン:** Docker版は `admin` / `admin` で始まるため、すぐにパスワードを変えてください。",
          "**ハードウェア:** [公式の最低条件](https://docs.cameraui.com/intro/requirements)は4コア以上のCPU、RAM 8 GB、アプリ用SSD約16 GBです。"
        ]
      },
      overview: {
        id: "what-is-camera-ui",
        title: "camera.uiとは？",
        content: [
          "**camera.uiはRTSP、ONVIF、HTTPなどでカメラに接続します。** Reolink、Eufy、Ringなどはプラグインで対応します。クラウド型カメラはメーカーのクラウド経由で、サポート対象外です。",
          "公式サイトは開発中のプレビューと説明し、規約は認定された警報システムではないとしています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**MacやWindowsはデスクトップ版、LinuxサーバーはDockerを使います。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手先": "[cameraui.com](https://cameraui.com)"
          },
          {
            "項目": "デスクトップ",
            "入手先": "[ダウンロード](https://cameraui.com/download):.dmg、.exe、AppImage、.deb"
          },
          {
            "項目": "サーバー",
            "入手先": "[Dockerガイド](https://docs.cameraui.com/install/docker)。Proxmox、Linux、Home Assistantも対応"
          },
          {
            "項目": "スマホ",
            "入手先": "[App Store](https://apps.apple.com/app/id6763879474)と[Google Play](https://play.google.com/store/apps/details?id=com.cameraui.app)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub](https://github.com/cameraui/camera.ui)"
          }
        ],
        note: "スマホアプリは別の機器で動くサーバーを見るためのものです。Apple TVアプリはベータ版です。"
      },
      setup: {
        id: "setup-guide",
        title: "camera.uiの設定手順",
        content: [
          "**開発元の[クイックスタート](https://docs.cameraui.com/intro/quick-start)は次の順序です。**"
        ],
        numberedItems: [
          "MacやWindowsではデスクトップアプリを入れ、LinuxではDocker Composeファイルを起動します。",
          "アプリか、ブラウザーで`https://<サーバーIP>:3443`を開きます。証明書は自己署名のため、初回は警告が出ます。",
          "自宅ネットワーク内から`admin` / `admin`でログインし、設定ウィザードで自分のユーザー名とパスワードを決めます。",
          "カメラを追加します。「Discovered」から選ぶ(カメラ側でONVIFを有効化)か、RTSPのURLを入力します。",
          "Rust Motionなどの動体エンジンと機器に合うAIバックエンドを入れ、カメラごとに有効にします。",
          "録画やスマホアプリを使う場合はcloud.cameraui.comでアカウントを作り、サーバーを登録します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要なハードウェア",
        content: [
          "**[動作要件](https://docs.cameraui.com/intro/requirements)では、Intel N100のミニPCかApple SiliconのMacで一般的な構成をまかなえます。**"
        ],
        items: [
          "**最低:** 新しいCPU 4コア、RAM 8 GB、アプリ用SSD約16 GB。",
          "**推奨:** Apple Silicon(M1以降)かIntel N100以上、RAM 16 GB。",
          "**録画用:** カメラ台数と保存期間に合わせた専用ディスク。",
          "**NVIDIA用Dockerイメージ:** [Docker手順](https://docs.cameraui.com/install/docker)はドライバー580以降を求めます。古いドライバーにはCUDA 12版があります。"
        ]
      },
      features: {
        id: "key-features",
        title: "ローカルAIと機能",
        content: [
          "**検出は手元の機器のプラグインで行います。以下は開発元の説明です。**"
        ],
        items: [
          "**検出。** 動き、人、車、動物、顔、ナンバー、音に対応し、5種類のゾーンを設定。",
          "**アクセラレーター。** CoreML、OpenVINO、ONNX、NCNN、Coral、Hailo。[バックエンドの説明](https://docs.cameraui.com/detection/ai-backends)によると、CoralとHailoはLinux専用で、Hailoは物体検出のみ、Coralは顔の照合に別のバックエンドが必要です。",
          "**AI説明文(Pro)。** Ollamaなどのローカルサーバーやクラウドから選んだモデルが作成。",
          "**スマートホーム。** HomeKit(Secure Video含む)、Home Assistant、MQTT。",
          "**リモートアクセス。** ポート開放不要。任意で初期状態は無効。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "できること",
        content: [
          "**開発元が紹介する主な使い方です。**"
        ],
        items: [
          "**カメラの一覧画面:** 最大26台の配置を端末ごとに保存できます。",
          "**Appleの「ホーム」:** カメラを個別に登録し、HomeKit Secure Videoも使えます。",
          "**Home Assistant:** Home Assistant OSのアプリとしてサーバーを動かすか、統合を追加します。",
          "**手元で作るイベント説明(Pro):** Ollamaなどのローカルサーバーが説明文を作ります。クラウド事業者を使うと画像がそちらに送られます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れと安全性",
        content: [
          "**[プライバシーポリシー](https://cameraui.com/privacy)は、カメラ映像と録画と設定は自分の機器に残り、ソフトはテレメトリを送らないとしています。** ただしnpm、PyPI、GitHub、開発元の配布サーバー、接続サービスには通信します。リモートアクセスは既定でCloudflareのトンネルを使い、ポリシーはCloudflareが技術的に通信を見られるとしています。クラウドAIを選ぶと、その事業者が画像を見ます。"
        ],
        callouts: [
          {
            type: "note",
            text: "人物の録画や顔・ナンバーの読み取りは多くの地域で規制があります。設置場所のルールを確認してください。法的助言ではありません。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**プラグインなしで検出を期待する。** カメラごとに動体エンジンと、物体にはAIバックエンドの割り当てが必要です。",
          "**ゾーンが対象を外している。** [トラブルシューティング](https://docs.cameraui.com/troubleshooting/)は、ゾーンが範囲を覆い、対象の種類が登録されているか確認するよう案内しています。",
          "**camera.ui内だけで確認する。** 接続できない場合は、RTSPのURLをVLCなどで再生して確かめることが勧められています。",
          "**厳格な保存設定でディスクが満杯。** 空きができるまで録画が止まります。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ソフト",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応プラットフォーム",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Frigate](/ja/power-local-llm/frigate-review)",
            "対応プラットフォーム": "Linux, Mac",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "ライセンス料なしで録画と検出"
          },
          {
            "アプリ": "[Scrypted](/ja/power-local-llm/scrypted-review)",
            "対応プラットフォーム": "Windows, Mac, Linux, Docker",
            "価格・ライセンス": "本体無料、NVRは有料",
            "主な違い": "HomeKitやGoogle Homeにカメラを接続"
          },
          {
            "アプリ": "[Viseron](/ja/power-local-llm/viseron-review)",
            "対応プラットフォーム": "Docker (Linux)",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "部品を組み合わせるオープンソース録画"
          },
          {
            "アプリ": "[Blue Iris](/ja/power-local-llm/blue-iris-review)",
            "対応プラットフォーム": "Windows",
            "価格・ライセンス": "有料 / 非公開",
            "主な違い": "Windows向け録画ソフト"
          }
        ],
        note: "当サイトのレビューに基づく短い説明です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "アカウントは必要ですか?",
            a: "自分のネットワーク内のサーバー、デスクトップ版、Apple TVには不要です。録画(プレビュー期間も含む)、スマホアプリ、通知、リモートには必要です。"
          },
          {
            q: "AI説明文をローカルに保てますか?",
            a: "はい。Ollamaなどのローカルモデルを選べます。ただし録画プランが必要です。"
          },
          {
            q: "開発元はどこですか?",
            a: "インプリントによれば、ドイツのザルツギッターにあるS8 Labs UGです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "HomeKitやHome Assistantと使えるローカルのカメラ環境が欲しく、将来の有料録画を受け入れられる人に向きます。録画を無料かつ公開ソースにしたいなら、まずFrigateやViseronを検討してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[利用規約](https://cameraui.com/terms) — プラン、ライセンス、終了時の扱い。2027年1月1日閲覧",
          "[プライバシーポリシー](https://cameraui.com/privacy) — データの流れとテレメトリ",
          "[録画のドキュメント](https://docs.cameraui.com/recording/) — プレビューとカメラ枠",
          "[システム要件](https://docs.cameraui.com/intro/requirements) — 最低ハードウェア",
          "[リリース一覧](https://github.com/cameraui/camera.ui/releases) — 2.6.11版",
          "[クイックスタート](https://docs.cameraui.com/intro/quick-start) — 設定の順序",
          "[AIバックエンド](https://docs.cameraui.com/detection/ai-backends)と[AI説明文](https://docs.cameraui.com/detection/genai-descriptions)",
          "[トラブルシューティング](https://docs.cameraui.com/troubleshooting/) — よくある問題"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Frigate](/ja/power-local-llm/frigate-review) — 検出を内蔵した録画ソフト。",
          "[Scrypted](/ja/power-local-llm/scrypted-review) — スマートホーム向けのカメラ基盤。",
          "[Viseron](/ja/power-local-llm/viseron-review) — 別の自己ホスト型録画ソフト。",
          "[Blue Iris](/ja/power-local-llm/blue-iris-review) — Windows向けの選択肢。",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    theme: "Overview & Reference",
    title: "camera.ui 评测：IP 摄像头的免费本地检测",
    seoTitle: "camera.ui 评测：IP 摄像头的免费本地检测",
    intro: "[camera.ui](https://cameraui.com) 是德国 S8 Labs UG 的摄像头与 NVR 软件,运行在你自己的电脑上。最新服务器版本是 2026年12月29日的 2.6.11,代码仓库在 2027年1月1日有更新。本文依据 2027年1月1日阅读的官网、文档和仓库。",
    metaDescription: "camera.ui 在你自己的设备上免费检测 IP 摄像头画面中的人、车辆和声音,并支持 HomeKit。录像及其相关功能需要付费套餐,预览期内凭账户可免费使用录像。",
    twitterDescription: "camera.ui 评测:自有设备上的免费检测、HomeKit 与 Home Assistant,以及录像的费用。",
    audience: "想在自己电脑上完成摄像头录像和检测的 IP 摄像头用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "camera.ui 评测",
    targetKeywords: [
      "camera.ui 评测",
      "camera.ui 使用",
      "camera.ui 价格",
      "camera.ui nvr",
      "camera.ui homekit",
      "camera.ui docker",
      "camera.ui 替代"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel N100",
      "Coral",
      "Hailo"
    ],
    leadAnswerBlock: "**据其[价格页](https://cameraui.com),[camera.ui](https://cameraui.com) 可在你自己的设备上免费检测 IP 摄像头画面中的物体、人脸和声音。** 实时画面和 HomeKit 同样免费。**录像只在预览期免费;按[服务条款](https://cameraui.com/terms),试用或套餐结束后,录像仍在硬盘上,但无法播放。**",
    quickAnswerTop: {
      zh: {
        question: "camera.ui 免费吗?",
        answer: "部分免费。在自有设备上检测物体、人脸和声音是免费的,实时画面和智能家居功能也免费;录像及相关功能属于付费套餐。",
        bullets: [
          "Pro 标价每年 39 美元。",
          "套餐尚未开售。",
          "服务器和网页界面为 MIT。",
          "手机应用需要账号。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装 camera.ui 之前",
        anchor: "before-you-install"
      },
      {
        label: "camera.ui 是什么？",
        anchor: "what-is-camera-ui"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "camera.ui 设置步骤",
        anchor: "setup-guide"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地 AI 与功能",
        anchor: "key-features"
      },
      {
        label: "可以用它做什么",
        anchor: "usage-examples"
      },
      {
        label: "数据流向与安全",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "同类软件与替代方案",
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
            text: "camera.ui 是面向 Mac、Windows、Linux 和 Docker 的自托管摄像头录像软件,在自有硬件上检测物体、人脸和声音。"
          },
          {
            type: "plain-terms",
            text: "它把 IP 摄像头放进一个应用,可观看、接收提醒,开通套餐后还能录像。"
          }
        ],
        items: [
          "服务器版本 2.6.11,发布于 2026年12月29日。",
          "免费:实时画面、检测、区域、自动化、HomeKit 和 Home Assistant。",
          "Pro:录像、回放、导出、推送、搜索和 AI 描述。",
          "部分为 MIT,录像器和应用为专有软件。"
        ],
        callouts: [
          {
            type: "note",
            text: "仅基于公开资料。PromptQuorum 未运行过 camera.ui,因此未评估检测准确度和硬件负载。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 camera.ui 之前",
        content: "**把它当录像机使用前,先看清预览期结束后的情况。**",
        items: [
          "**价格:** 开发方标示 Pro 每年 39 美元含 4 个摄像头名额,额外名额每年每个 8 美元起;目前还不能购买。",
          "**套餐结束:** 录像和回放停止,旧视频保留在硬盘上但不能播放。",
          "**首次登录:** Docker 安装的初始账号是 `admin` / `admin`,请立即改密码。",
          "**硬件:** [官方最低要求](https://docs.cameraui.com/intro/requirements)为 4 个现代 CPU 核心、8 GB 内存和约 16 GB 应用 SSD。"
        ]
      },
      overview: {
        id: "what-is-camera-ui",
        title: "camera.ui 是什么？",
        content: [
          "**camera.ui 通过 RTSP、ONVIF、HTTP 等协议连接摄像头。** 插件支持 Reolink、Eufy、Ring 等品牌;云摄像头经厂商云端接入,不在官方支持范围内。",
          "官网称产品仍处于预览开发阶段,条款也说明它不是经过认证的报警系统。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Mac 或 Windows 用桌面应用,Linux 服务器用 Docker。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "官网",
            "获取方式": "[cameraui.com](https://cameraui.com)"
          },
          {
            "项目": "桌面端",
            "获取方式": "[下载页](https://cameraui.com/download):.dmg、.exe、AppImage、.deb"
          },
          {
            "项目": "服务器",
            "获取方式": "[Docker 指南](https://docs.cameraui.com/install/docker),也支持 Proxmox、Linux 和 Home Assistant"
          },
          {
            "项目": "手机",
            "获取方式": "[App Store](https://apps.apple.com/app/id6763879474) 和 [Google Play](https://play.google.com/store/apps/details?id=com.cameraui.app)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/cameraui/camera.ui)"
          }
        ],
        note: "手机应用只用于查看你在别处运行的服务器。Apple TV 应用处于测试阶段。"
      },
      setup: {
        id: "setup-guide",
        title: "camera.ui 设置步骤",
        content: [
          "**开发方的[快速开始](https://docs.cameraui.com/intro/quick-start)按以下顺序进行。**"
        ],
        numberedItems: [
          "在 Mac 或 Windows 上安装桌面应用,在 Linux 上启动 Docker Compose 文件。",
          "打开应用,或在浏览器访问 `https://<服务器IP>:3443`;证书为自签名,首次会有警告。",
          "在本地网络内用 `admin` / `admin` 登录,并在向导中设置自己的用户名和密码。",
          "添加摄像头:在“Discovered”中选择(摄像头需开启 ONVIF),或填写 RTSP 地址。",
          "安装运动检测引擎(如 Rust Motion)和适合硬件的 AI 后端,并为每个摄像头启用。",
          "要录像或使用手机应用,需在 cloud.cameraui.com 注册账户并登记服务器。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**据[系统要求](https://docs.cameraui.com/intro/requirements),一台 Intel N100 迷你主机或 Apple Silicon Mac 就能胜任常见配置。**"
        ],
        items: [
          "**最低:** 4 个现代 CPU 核心、8 GB 内存,应用约占 16 GB SSD。",
          "**推荐:** Apple Silicon(M1 及以后)或 Intel N100 以上,16 GB 内存。",
          "**录像盘:** 单独的硬盘,容量按摄像头数量和保存天数决定。",
          "**NVIDIA Docker 镜像:** [Docker 指南](https://docs.cameraui.com/install/docker)要求驱动 580 或更新,旧驱动可用 CUDA 12 镜像。"
        ]
      },
      features: {
        id: "key-features",
        title: "本地 AI 与功能",
        content: [
          "**检测通过插件在你的硬件上运行。以下是开发方说明。**"
        ],
        items: [
          "**检测。** 运动、人、车辆、动物、人脸、车牌和声音,提供五种区域类型。",
          "**加速。** CoreML、OpenVINO、ONNX、NCNN、Coral、Hailo。据[后端文档](https://docs.cameraui.com/detection/ai-backends),Coral 和 Hailo 仅支持 Linux,Hailo 只做物体检测,Coral 识别人脸身份还需要另一个后端。",
          "**AI 描述(Pro)。** 由你选择的模型生成:Ollama 等本地服务器或云服务商。",
          "**智能家居。** HomeKit(含 Secure Video)、Home Assistant、MQTT。",
          "**远程访问。** 无需端口转发,可选且默认关闭。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "可以用它做什么",
        content: [
          "**开发方介绍的常见用法。**"
        ],
        items: [
          "**多画面墙:** 最多 26 路摄像头的布局,按设备保存。",
          "**Apple 家庭:** 逐个配对摄像头,支持 HomeKit Secure Video。",
          "**Home Assistant:** 在 Home Assistant OS 中以应用方式运行服务器,或添加集成。",
          "**本地生成事件描述(Pro):** 由 Ollama 或其他本地服务器描述事件;若用云端服务商,画面会发送给它。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与安全",
        content: [
          "**[隐私政策](https://cameraui.com/privacy)称摄像头、录像和设置留在你的设备上,软件不发送遥测数据。** 但它会连接 npm、PyPI、GitHub、开发方下载服务器和连接服务。远程访问默认使用 Cloudflare 隧道,政策称 Cloudflare 在技术上可以访问这部分流量。选用云端 AI 时,该服务商会看到被描述的画面。"
        ],
        callouts: [
          {
            type: "note",
            text: "录制他人以及识别人脸、车牌在许多地方受法规约束,请确认摄像头所在地的规定。本文不构成法律意见。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**没装插件就等着检测。** 每个摄像头都需要运动引擎,检测物体还要指定 AI 后端。",
          "**区域没覆盖目标。** [故障排查页](https://docs.cameraui.com/troubleshooting/)建议确认区域覆盖了位置,并列出了目标类型。",
          "**只在 camera.ui 里排查。** 摄像头连不上时,文档建议用 VLC 等播放器测试 RTSP 地址。",
          "**严格保留策略下磁盘已满。** 录像会暂停,直到腾出空间。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类软件与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "支持平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Frigate](/zh/power-local-llm/frigate-review)",
            "支持平台": "Linux, Mac",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "录像与检测无授权费"
          },
          {
            "应用": "[Scrypted](/zh/power-local-llm/scrypted-review)",
            "支持平台": "Windows, Mac, Linux, Docker",
            "价格 / 许可证": "核心免费,NVR 付费",
            "主要区别": "把摄像头接入 HomeKit 和 Google Home"
          },
          {
            "应用": "[Viseron](/zh/power-local-llm/viseron-review)",
            "支持平台": "Docker (Linux)",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "按组件配置的开源录像器"
          },
          {
            "应用": "[Blue Iris](/zh/power-local-llm/blue-iris-review)",
            "支持平台": "Windows",
            "价格 / 许可证": "付费 / 闭源",
            "主要区别": "Windows 录像程序"
          }
        ],
        note: "简介来自本站评测。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "需要账号吗?",
            a: "在自己网络内使用服务器、桌面应用或 Apple TV 应用不需要;录像(预览期也一样)、手机应用、推送和远程访问需要。"
          },
          {
            q: "AI 描述能保持本地吗?",
            a: "可以,选择 Ollama 或其他本地模型;但仍需录像套餐。"
          },
          {
            q: "camera.ui 由谁开发?",
            a: "据网站法律声明,是德国萨尔茨吉特的 S8 Labs UG。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想要支持 HomeKit 或 Home Assistant 的本地摄像头系统,并能接受日后付费录像,camera.ui 合适。若录像必须保持免费且开源,请先看 Frigate 或 Viseron。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[服务条款](https://cameraui.com/terms) — 套餐、授权与到期处理,2027年1月1日阅读",
          "[隐私政策](https://cameraui.com/privacy) — 数据流向与遥测",
          "[录像文档](https://docs.cameraui.com/recording/) — 预览期与摄像头名额",
          "[系统要求](https://docs.cameraui.com/intro/requirements) — 最低硬件",
          "[版本发布页](https://github.com/cameraui/camera.ui/releases) — 2.6.11 版",
          "[快速开始](https://docs.cameraui.com/intro/quick-start) — 设置顺序",
          "[AI 后端](https://docs.cameraui.com/detection/ai-backends)与 [AI 描述](https://docs.cameraui.com/detection/genai-descriptions)",
          "[故障排查](https://docs.cameraui.com/troubleshooting/) — 常见问题"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Frigate](/zh/power-local-llm/frigate-review) — 内置检测的录像软件。",
          "[Scrypted](/zh/power-local-llm/scrypted-review) — 面向智能家居的摄像头平台。",
          "[Viseron](/zh/power-local-llm/viseron-review) — 另一款自托管录像软件。",
          "[Blue Iris](/zh/power-local-llm/blue-iris-review) — Windows 上的选择。",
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
    theme: "Overview & Reference",
    title: "مراجعة camera.ui: كشف محلي مجاني لكاميرات IP",
    seoTitle: "مراجعة camera.ui: كشف محلي مجاني لكاميرات IP",
    intro: "[camera.ui](https://cameraui.com) برنامج كاميرات وNVR من S8 Labs UG في ألمانيا يعمل على حاسوبك. أحدث إصدار للخادم هو 2.6.11 بتاريخ 29 ديسمبر 2026، وحُدّث المستودع في 1 يناير 2027. تستند المراجعة إلى موقع الشركة ووثائقها ومستودعها المقروءة في 1 يناير 2027.",
    metaDescription: "يكشف camera.ui الأشخاص والمركبات والأصوات في كاميرات IP على عتادك مجاناً مع دعم HomeKit، أما التسجيل وما يعتمد عليه فيحتاج إلى خطة مدفوعة.",
    twitterDescription: "مراجعة camera.ui: كشف مجاني على عتادك، وHomeKit وHome Assistant، وتكلفة التسجيل.",
    audience: "أصحاب كاميرات IP الذين يريدون التسجيل والكشف محلياً على حاسوبهم.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة camera.ui",
    targetKeywords: [
      "مراجعة camera.ui",
      "camera.ui",
      "سعر camera.ui",
      "camera.ui nvr",
      "camera.ui homekit",
      "camera.ui docker",
      "بديل camera.ui"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel N100",
      "Coral",
      "Hailo"
    ],
    leadAnswerBlock: "**يكشف [camera.ui](https://cameraui.com) الأجسام والوجوه والأصوات في كاميرات IP على عتادك مجاناً، وفق [صفحة الأسعار](https://cameraui.com).** العرض المباشر وHomeKit مجانيان أيضاً. **التسجيل مجاني في فترة المعاينة فقط؛ وتقول [الشروط](https://cameraui.com/terms) إنه عند انتهاء التجربة أو الخطة تبقى التسجيلات على القرص لكن لا يمكن تشغيلها.**",
    quickAnswerTop: {
      ar: {
        question: "هل camera.ui مجاني؟",
        answer: "جزئياً. كشف الأجسام والوجوه والأصوات على عتادك مجاني، وكذلك العرض المباشر والمنزل الذكي، أما التسجيل وما يعتمد عليه فضمن خطة مدفوعة.",
        bullets: [
          "خطة Pro معروضة بـ39$ سنوياً.",
          "الخطط لم تُطرح للبيع بعد.",
          "الخادم وواجهة الويب برخصة MIT.",
          "تطبيقات الهاتف تتطلب حساباً."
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
        label: "قبل تثبيت camera.ui",
        anchor: "before-you-install"
      },
      {
        label: "ما هو camera.ui؟",
        anchor: "what-is-camera-ui"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد camera.ui",
        anchor: "setup-guide"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "الذكاء الاصطناعي المحلي والميزات",
        anchor: "key-features"
      },
      {
        label: "ماذا يمكنك أن تفعل به",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والأمان",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "المنافسون والبدائل",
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
            text: "camera.ui مسجل كاميرات تستضيفه بنفسك على Mac وWindows وLinux وDocker مع كشف الأجسام والوجوه والأصوات على عتادك."
          },
          {
            type: "plain-terms",
            text: "يجمع كاميرات IP في تطبيق واحد لتشاهدها وتتلقى التنبيهات، ومع خطة تسجّل."
          }
        ],
        items: [
          "إصدار الخادم 2.6.11 بتاريخ 29 ديسمبر 2026.",
          "مجاناً: البث والكشف والمناطق والأتمتة وHomeKit وHome Assistant.",
          "Pro: التسجيل والتشغيل والتصدير والإشعارات والبحث ووصف الذكاء الاصطناعي.",
          "بعضه برخصة MIT، والمسجل والتطبيقات مغلقة المصدر."
        ],
        callouts: [
          {
            type: "note",
            text: "يعتمد على مواد منشورة فقط. لم يشغّل PromptQuorum برنامج camera.ui فلم تُقيَّم دقة الكشف ولا الحمل."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت camera.ui",
        content: "**تحقق مما يحدث بعد المعاينة قبل أن تعتمد عليه مسجلاً.**",
        items: [
          "**السعر:** تعرض الشركة Pro بـ39$ سنوياً مع 4 كاميرات، وأماكن إضافية من 8$ سنوياً؛ ولا يمكن الشراء بعد.",
          "**انتهاء الخطة:** يتوقف التسجيل والتشغيل وتبقى المقاطع القديمة محفوظة دون إمكانية مشاهدتها.",
          "**الدخول الأول:** إعداد Docker يبدأ بـ `admin` / `admin`، فغيّر كلمة المرور فوراً.",
          "**العتاد:** [الحد الأدنى الموثق](https://docs.cameraui.com/intro/requirements) أربعة أنوية حديثة و8 GB من الذاكرة ونحو 16 GB من SSD للتطبيق."
        ]
      },
      overview: {
        id: "what-is-camera-ui",
        title: "ما هو camera.ui؟",
        content: [
          "**يتصل camera.ui بالكاميرات عبر RTSP وONVIF وHTTP وغيرها.** تغطي الإضافات علامات مثل Reolink وEufy وRing؛ أما الكاميرات السحابية فتمر عبر سحابة الشركة المصنعة ولا يشملها الدعم.",
          "يصف الموقع المنتج بأنه معاينة قيد التطوير، وتقول الشروط إنه ليس نظام إنذار معتمداً."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**على Mac أو Windows استخدم تطبيق سطح المكتب، وعلى خادم Linux استخدم Docker.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[cameraui.com](https://cameraui.com)"
          },
          {
            "الخيار": "سطح المكتب",
            "طريقة الحصول عليه": "[التنزيل](https://cameraui.com/download): .dmg و.exe وAppImage و.deb"
          },
          {
            "الخيار": "الخادم",
            "طريقة الحصول عليه": "[دليل Docker](https://docs.cameraui.com/install/docker)، وكذلك Proxmox وLinux وHome Assistant"
          },
          {
            "الخيار": "الهاتف",
            "طريقة الحصول عليه": "[App Store](https://apps.apple.com/app/id6763879474) و[Google Play](https://play.google.com/store/apps/details?id=com.cameraui.app)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/cameraui/camera.ui)"
          }
        ],
        note: "تطبيقات الهاتف تعرض فقط خادماً تشغّله على جهاز آخر. وتطبيق Apple TV في مرحلة تجريبية."
      },
      setup: {
        id: "setup-guide",
        title: "كيفية إعداد camera.ui",
        content: [
          "**يسير [دليل البدء السريع](https://docs.cameraui.com/intro/quick-start) من الشركة بهذا الترتيب.**"
        ],
        numberedItems: [
          "ثبّت تطبيق سطح المكتب على Mac أو Windows، أو شغّل ملف Docker Compose على Linux.",
          "افتح التطبيق أو `https://<server-ip>:3443` في المتصفح؛ الشهادة موقعة ذاتياً فيظهر تحذير أول مرة.",
          "سجّل الدخول من شبكتك بـ `admin` / `admin` ثم حدّد اسم المستخدم وكلمة المرور في معالج الإعداد.",
          "أضف كاميرا: اختَرها من «Discovered» (يجب تفعيل ONVIF فيها) أو أدخل عنوان RTSP.",
          "أضف محرك حركة مثل Rust Motion ومحرك ذكاء اصطناعي مناسباً لعتادك، ثم فعّلهما لكل كاميرا.",
          "للتسجيل أو تطبيقات الهاتف أنشئ حساباً في cloud.cameraui.com وسجّل الخادم."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**وفق [متطلبات النظام](https://docs.cameraui.com/intro/requirements) يكفي حاسوب مصغر بمعالج Intel N100 أو Mac بمعالج Apple Silicon لإعداد معتاد.**"
        ],
        items: [
          "**الحد الأدنى:** 4 أنوية حديثة و8 GB من الذاكرة ونحو 16 GB من SSD للتطبيق.",
          "**الموصى به:** Apple Silicon (من M1) أو Intel N100 فأعلى مع 16 GB.",
          "**التسجيلات:** قرص منفصل بحجم يناسب عدد الكاميرات ومدة الحفظ.",
          "**صورة Docker لـNVIDIA:** يطلب [دليل Docker](https://docs.cameraui.com/install/docker) تعريفاً 580 أو أحدث، وتوجد صورة CUDA 12 للتعريفات الأقدم."
        ]
      },
      features: {
        id: "key-features",
        title: "الذكاء الاصطناعي المحلي والميزات",
        content: [
          "**يعمل الكشف على عتادك عبر إضافات. هذه أوصاف الشركة.**"
        ],
        items: [
          "**الكشف.** الحركة والأشخاص والمركبات والحيوانات والوجوه ولوحات السيارات والأصوات مع خمسة أنواع من المناطق.",
          "**المسرّعات.** CoreML وOpenVINO وONNX وNCNN وCoral وHailo. وفق [وثائق المحركات](https://docs.cameraui.com/detection/ai-backends) يعمل Coral وHailo على Linux فقط، ويقتصر Hailo على كشف الأجسام، ويحتاج Coral إلى محرك آخر للتعرف على الوجوه.",
          "**وصف بالذكاء الاصطناعي (Pro).** يكتبه نموذج تختاره: Ollama أو خادم محلي آخر أو مزود سحابي.",
          "**المنزل الذكي.** HomeKit بما فيه Secure Video وHome Assistant وMQTT.",
          "**الوصول عن بعد.** دون فتح منافذ، اختياري ومعطل افتراضياً."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "ماذا يمكنك أن تفعل به",
        content: [
          "**استخدامات معتادة كما تصفها الشركة.**"
        ],
        items: [
          "**جدار كاميرات:** تخطيطات تصل إلى 26 كاميرا تُحفظ لكل جهاز.",
          "**تطبيق Home من Apple:** اربط كل كاميرا على حدة، مع HomeKit Secure Video.",
          "**Home Assistant:** شغّل الخادم كتطبيق داخل Home Assistant OS أو أضف التكامل.",
          "**أوصاف أحداث محلية (Pro):** يصف Ollama أو خادم محلي آخر الأحداث؛ ومع مزود سحابي تُرسل الصور إليه."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والأمان",
        content: [
          "**تقول [سياسة الخصوصية](https://cameraui.com/privacy) إن الكاميرات والتسجيلات والإعدادات تبقى على عتادك وإن البرنامج لا يرسل قياسات استخدام.** لكنه يتصل بـnpm وPyPI وGitHub وخوادم تنزيل الشركة وخدمات الاتصال. يستخدم الوصول عن بعد افتراضياً نفق Cloudflare، وتقول السياسة إن Cloudflare يمكنها تقنياً الاطلاع على هذه الحركة. ومزود الذكاء الاصطناعي السحابي الذي تختاره يرى الصور التي يصفها."
        ],
        callouts: [
          {
            type: "note",
            text: "تسجيل الأشخاص وقراءة الوجوه أو اللوحات منظَّم قانوناً في أماكن كثيرة؛ راجع القواعد حيث توجه كاميراتك. هذا ليس استشارة قانونية."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقع الكشف دون إضافات.** تحتاج كل كاميرا إلى محرك حركة، وللأجسام إلى محرك ذكاء اصطناعي مخصص لها.",
          "**مناطق لا تغطي المكان.** توصي [صفحة حل المشكلات](https://docs.cameraui.com/troubleshooting/) بالتأكد من أن المناطق تغطي المساحة وتتضمن نوع الجسم.",
          "**الاكتفاء بالفحص داخل camera.ui.** إن لم تتصل الكاميرا تقترح الوثائق تجربة عنوان RTSP في مشغّل مثل VLC.",
          "**قرص ممتلئ مع الاحتفاظ الصارم.** يتوقف التسجيل مؤقتاً حتى تتوفر مساحة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Frigate](/ar/power-local-llm/frigate-review)",
            "المنصات": "Linux, Mac",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تسجيل وكشف دون رسوم ترخيص"
          },
          {
            "التطبيق": "[Scrypted](/ar/power-local-llm/scrypted-review)",
            "المنصات": "Windows, Mac, Linux, Docker",
            "السعر / الترخيص": "النواة مجانية وNVR مدفوع",
            "الفرق الأساسي": "يربط الكاميرات بـHomeKit وGoogle Home"
          },
          {
            "التطبيق": "[Viseron](/ar/power-local-llm/viseron-review)",
            "المنصات": "Docker (Linux)",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مسجل مفتوح المصدر من مكونات"
          },
          {
            "التطبيق": "[Blue Iris](/ar/power-local-llm/blue-iris-review)",
            "المنصات": "Windows",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الأساسي": "برنامج تسجيل على Windows"
          }
        ],
        note: "أوصاف موجزة من مراجعاتنا."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى حساب؟",
            a: "ليس للخادم أو تطبيق سطح المكتب أو Apple TV داخل شبكتك. أما التسجيل (حتى في المعاينة) وتطبيقات الهاتف والإشعارات والوصول عن بعد فتحتاج إليه."
          },
          {
            q: "هل يمكن إبقاء الوصف محلياً؟",
            a: "نعم، باختيار Ollama أو نموذج محلي آخر، لكنه يتطلب خطة تسجيل."
          },
          {
            q: "من يقف خلف camera.ui؟",
            a: "وفق البيان القانوني: S8 Labs UG في مدينة Salzgitter بألمانيا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسبك camera.ui إن أردت نظام كاميرات محلياً مع HomeKit أو Home Assistant وقبلت مسجلاً مدفوعاً لاحقاً. وإن وجب أن يبقى التسجيل مجانياً ومفتوحاً فانظر أولاً إلى Frigate أو Viseron."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[شروط الخدمة](https://cameraui.com/terms) — الخطط والتراخيص وانتهاء الخطة، قُرئت في 1 يناير 2027",
          "[سياسة الخصوصية](https://cameraui.com/privacy) — مسار البيانات وقياسات الاستخدام",
          "[وثائق التسجيل](https://docs.cameraui.com/recording/) — المعاينة وأماكن الكاميرات",
          "[متطلبات النظام](https://docs.cameraui.com/intro/requirements) — أدنى عتاد",
          "[الإصدارات](https://github.com/cameraui/camera.ui/releases) — الإصدار 2.6.11",
          "[البدء السريع](https://docs.cameraui.com/intro/quick-start) — ترتيب الإعداد",
          "[محركات الذكاء الاصطناعي](https://docs.cameraui.com/detection/ai-backends) و[الأوصاف بالذكاء الاصطناعي](https://docs.cameraui.com/detection/genai-descriptions)",
          "[حل المشكلات](https://docs.cameraui.com/troubleshooting/) — المشكلات الشائعة"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Frigate](/ar/power-local-llm/frigate-review) — مسجل بكشف مدمج.",
          "[Scrypted](/ar/power-local-llm/scrypted-review) — منصة كاميرات للمنازل الذكية.",
          "[Viseron](/ar/power-local-llm/viseron-review) — مسجل آخر تستضيفه بنفسك.",
          "[Blue Iris](/ar/power-local-llm/blue-iris-review) — خيار Windows.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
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
    theme: "Overview & Reference",
    title: "camera.ui 리뷰: IP 카메라용 무료 로컬 감지",
    seoTitle: "camera.ui 리뷰: IP 카메라용 무료 로컬 감지",
    intro: "[camera.ui](https://cameraui.com)는 독일 S8 Labs UG의 카메라·NVR 소프트웨어로 내 컴퓨터에서 동작합니다. 최신 서버 버전은 2026년 12월 29일의 2.6.11이며 저장소는 2027년 1월 1일에 업데이트되었습니다. 이 글은 2027년 1월 1일에 읽은 공식 사이트, 문서, 저장소를 바탕으로 합니다.",
    metaDescription: "camera.ui는 IP 카메라의 사람·차량·소리 감지를 내 장비에서 무료로 실행하고 HomeKit도 지원합니다. 녹화와 관련 기능은 유료 요금제가 필요하며 프리뷰 기간에는 무료입니다.",
    twitterDescription: "camera.ui 리뷰: 내 장비에서의 무료 감지, HomeKit과 Home Assistant, 녹화 비용을 정리합니다.",
    audience: "IP 카메라 녹화와 감지를 내 컴퓨터에서 처리하려는 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "camera.ui 리뷰",
    targetKeywords: [
      "camera.ui 리뷰",
      "camera.ui 사용법",
      "camera.ui 가격",
      "camera.ui nvr",
      "camera.ui homekit",
      "camera.ui docker",
      "camera.ui 대안"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel N100",
      "Coral",
      "Hailo"
    ],
    leadAnswerBlock: "**[camera.ui](https://cameraui.com)는 [요금 안내](https://cameraui.com)에 따르면 IP 카메라의 객체·얼굴·소리 감지를 내 장비에서 무료로 실행합니다.** 실시간 화면과 HomeKit도 무료입니다. **녹화는 프리뷰 기간에만 무료입니다. [이용 약관](https://cameraui.com/terms)에 따르면 체험이나 요금제가 끝나면 녹화본은 디스크에 남지만 재생할 수 없습니다.**",
    quickAnswerTop: {
      ko: {
        question: "camera.ui는 무료입니까?",
        answer: "일부만 무료입니다. 내 장비에서의 객체·얼굴·소리 감지, 실시간 화면, 스마트홈은 무료이고 녹화와 관련 기능은 유료 요금제에 속합니다.",
        bullets: [
          "Pro는 연 39달러로 표시.",
          "요금제는 아직 판매 전.",
          "서버와 웹 화면은 MIT.",
          "모바일 앱은 계정 필요."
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
        label: "camera.ui 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "camera.ui(이)란?",
        anchor: "what-is-camera-ui"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "camera.ui 설정 방법",
        anchor: "setup-guide"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 AI와 기능",
        anchor: "key-features"
      },
      {
        label: "할 수 있는 일",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 보안",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 제품과 대안",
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
        label: "관련 글",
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
            text: "camera.ui는 Mac, Windows, Linux, Docker용 자체 호스팅 카메라 녹화 소프트웨어로 객체·얼굴·소리를 내 장비에서 감지합니다."
          },
          {
            type: "plain-terms",
            text: "IP 카메라를 한 앱에 모아 보고 알림을 받으며 요금제가 있으면 녹화합니다."
          }
        ],
        items: [
          "서버 버전 2.6.11, 2026년 12월 29일.",
          "무료: 실시간 화면, 감지, 구역, 자동화, HomeKit, Home Assistant.",
          "Pro: 녹화, 재생, 내보내기, 푸시, 검색, AI 설명.",
          "일부는 MIT이고 녹화기와 앱은 비공개 소스."
        ],
        callouts: [
          {
            type: "note",
            text: "공개 자료만 바탕으로 합니다. PromptQuorum은 camera.ui를 실행하지 않아 감지 정확도와 부하는 평가하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "camera.ui 설치 전에",
        content: "**녹화 장비로 의지하기 전에 프리뷰 이후를 확인하십시오.**",
        items: [
          "**가격:** 개발사는 Pro를 카메라 4대 포함 연 39달러, 추가 슬롯은 개당 연 8달러부터로 표시합니다. 아직 구매할 수 없습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.",
          "**요금제 종료:** 녹화와 재생이 멈추고 기존 영상은 저장된 채 볼 수 없습니다.",
          "**첫 로그인:** Docker 설치는 `admin` / `admin`으로 시작하므로 바로 비밀번호를 바꾸십시오.",
          "**하드웨어:** [문서의 최소 사양](https://docs.cameraui.com/intro/requirements)은 최신 CPU 4코어, RAM 8 GB, 앱용 SSD 약 16 GB입니다."
        ]
      },
      overview: {
        id: "what-is-camera-ui",
        title: "camera.ui(이)란?",
        content: [
          "**camera.ui는 RTSP, ONVIF, HTTP 등으로 카메라에 연결합니다.** Reolink, Eufy, Ring 등은 플러그인으로 지원하며 클라우드 카메라는 제조사 클라우드를 거치고 지원 대상이 아닙니다.",
          "사이트는 아직 개발 중인 프리뷰라고 설명하며 약관은 인증된 경보 시스템이 아니라고 밝힙니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**Mac이나 Windows는 데스크톱 앱, Linux 서버는 Docker를 사용합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[cameraui.com](https://cameraui.com)"
          },
          {
            "항목": "데스크톱",
            "받는 방법": "[다운로드](https://cameraui.com/download): .dmg, .exe, AppImage, .deb"
          },
          {
            "항목": "서버",
            "받는 방법": "[Docker 가이드](https://docs.cameraui.com/install/docker), Proxmox·Linux·Home Assistant도 지원"
          },
          {
            "항목": "휴대폰",
            "받는 방법": "[App Store](https://apps.apple.com/app/id6763879474)와 [Google Play](https://play.google.com/store/apps/details?id=com.cameraui.app)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/cameraui/camera.ui)"
          }
        ],
        note: "모바일 앱은 다른 곳에서 실행하는 서버를 보는 용도입니다. Apple TV 앱은 베타입니다."
      },
      setup: {
        id: "setup-guide",
        title: "camera.ui 설정 방법",
        content: [
          "**개발사의 [빠른 시작](https://docs.cameraui.com/intro/quick-start)은 다음 순서입니다.**"
        ],
        numberedItems: [
          "Mac이나 Windows에서는 데스크톱 앱을 설치하고, Linux에서는 Docker Compose 파일을 실행합니다.",
          "앱을 열거나 브라우저에서 `https://<서버 IP>:3443`에 접속합니다. 자체 서명 인증서라 처음에는 경고가 뜹니다.",
          "같은 네트워크에서 `admin` / `admin`으로 로그인한 뒤 설정 마법사에서 사용자 이름과 비밀번호를 정합니다.",
          "카메라를 추가합니다. ‘Discovered’에서 고르거나(카메라에서 ONVIF를 켜야 함) RTSP 주소를 입력합니다.",
          "Rust Motion 같은 모션 엔진과 하드웨어에 맞는 AI 백엔드를 설치하고 카메라마다 켭니다.",
          "녹화나 휴대폰 앱을 쓰려면 cloud.cameraui.com에서 계정을 만들고 서버를 등록합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**[시스템 요구 사항](https://docs.cameraui.com/intro/requirements)에 따르면 Intel N100 미니 PC나 Apple Silicon Mac이면 일반적인 구성에 충분합니다.**"
        ],
        items: [
          "**최소:** 최신 CPU 4코어, RAM 8 GB, 앱용 SSD 약 16 GB.",
          "**권장:** Apple Silicon(M1 이상) 또는 Intel N100 이상, RAM 16 GB.",
          "**녹화용:** 카메라 수와 보관 기간에 맞춘 별도 디스크.",
          "**NVIDIA Docker 이미지:** [Docker 안내](https://docs.cameraui.com/install/docker)는 드라이버 580 이상을 요구하며, 이전 드라이버용 CUDA 12 이미지가 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "로컬 AI와 기능",
        content: [
          "**감지는 플러그인을 통해 내 하드웨어에서 실행됩니다. 아래는 개발사 설명입니다.**"
        ],
        items: [
          "**감지.** 움직임, 사람, 차량, 동물, 얼굴, 번호판, 소리와 다섯 가지 구역.",
          "**가속기.** CoreML, OpenVINO, ONNX, NCNN, Coral, Hailo. [백엔드 문서](https://docs.cameraui.com/detection/ai-backends)에 따르면 Coral과 Hailo는 Linux 전용이고, Hailo는 객체 감지만 하며, Coral은 얼굴 인식에 다른 백엔드가 필요합니다.",
          "**AI 설명(Pro).** Ollama 등 로컬 서버나 클라우드 사업자 중 고른 모델이 작성.",
          "**스마트홈.** Secure Video를 포함한 HomeKit, Home Assistant, MQTT.",
          "**원격 접속.** 포트 개방 불필요, 선택 사항이며 기본은 꺼짐."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "할 수 있는 일",
        content: [
          "**개발사가 소개하는 대표적인 사용법입니다.**"
        ],
        items: [
          "**카메라 월:** 최대 26대 배치를 기기별로 저장합니다.",
          "**Apple 홈:** 카메라를 하나씩 연결하며 HomeKit Secure Video도 지원합니다.",
          "**Home Assistant:** Home Assistant OS에서 앱으로 서버를 실행하거나 통합을 추가합니다.",
          "**로컬 이벤트 설명(Pro):** Ollama 등 로컬 서버가 이벤트를 설명합니다. 클라우드 사업자를 쓰면 이미지가 그쪽으로 전송됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 보안",
        content: [
          "**[개인정보 처리방침](https://cameraui.com/privacy)은 카메라, 녹화본, 설정이 내 장비에 남고 소프트웨어가 텔레메트리를 보내지 않는다고 밝힙니다.** 다만 npm, PyPI, GitHub, 개발사 다운로드 서버, 연결 서비스에는 접속합니다. 원격 접속은 기본적으로 Cloudflare 터널을 사용하며 방침은 Cloudflare가 기술적으로 이 트래픽에 접근할 수 있다고 설명합니다. 클라우드 AI를 고르면 해당 사업자가 이미지를 봅니다."
        ],
        callouts: [
          {
            type: "note",
            text: "사람 녹화와 얼굴·번호판 판독은 여러 지역에서 규제되니 카메라 설치 장소의 규정을 확인하십시오. 법률 자문이 아닙니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**플러그인 없이 감지를 기대하기.** 카메라마다 모션 엔진이 필요하고, 객체 감지에는 AI 백엔드를 지정해야 합니다.",
          "**영역이 대상을 벗어남.** [문제 해결 문서](https://docs.cameraui.com/troubleshooting/)는 영역이 해당 위치를 덮고 객체 유형이 등록되어 있는지 확인하라고 안내합니다.",
          "**camera.ui 안에서만 확인하기.** 카메라가 연결되지 않으면 문서는 VLC 같은 플레이어로 RTSP 주소를 시험해 보라고 권합니다.",
          "**엄격한 보관 설정에서 디스크가 가득 참.** 공간이 생길 때까지 녹화가 멈춥니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 제품과 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "지원 플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Frigate](/ko/power-local-llm/frigate-review)",
            "지원 플랫폼": "Linux, Mac",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "라이선스 비용 없이 녹화와 감지"
          },
          {
            "앱": "[Scrypted](/ko/power-local-llm/scrypted-review)",
            "지원 플랫폼": "Windows, Mac, Linux, Docker",
            "가격 / 라이선스": "코어 무료, NVR 유료",
            "주요 차이": "카메라를 HomeKit, Google Home에 연결"
          },
          {
            "앱": "[Viseron](/ko/power-local-llm/viseron-review)",
            "지원 플랫폼": "Docker (Linux)",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "구성 요소 방식의 오픈소스 녹화"
          },
          {
            "앱": "[Blue Iris](/ko/power-local-llm/blue-iris-review)",
            "지원 플랫폼": "Windows",
            "가격 / 라이선스": "유료 / 비공개",
            "주요 차이": "Windows 녹화 프로그램"
          }
        ],
        note: "당사 리뷰에 근거한 짧은 설명입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "계정이 필요합니까?",
            a: "내 네트워크의 서버, 데스크톱, Apple TV 앱에는 필요 없습니다. 녹화(프리뷰 기간 포함), 모바일 앱, 푸시, 원격 접속에는 필요합니다."
          },
          {
            q: "AI 설명을 로컬에 둘 수 있습니까?",
            a: "가능합니다. Ollama 등 로컬 모델을 고르면 되지만 녹화 요금제가 필요합니다."
          },
          {
            q: "누가 만듭니까?",
            a: "법적 고지에 따르면 독일 Salzgitter의 S8 Labs UG입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "HomeKit이나 Home Assistant와 함께 쓰는 로컬 카메라 시스템을 원하고 향후 유료 녹화를 받아들일 수 있다면 맞습니다. 녹화가 계속 무료이고 공개되어야 한다면 Frigate나 Viseron을 먼저 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[이용 약관](https://cameraui.com/terms) — 요금제, 라이선스, 종료 시 처리. 2027년 1월 1일 열람",
          "[개인정보 처리방침](https://cameraui.com/privacy) — 데이터 흐름과 텔레메트리",
          "[녹화 문서](https://docs.cameraui.com/recording/) — 프리뷰와 카메라 슬롯",
          "[시스템 요구 사항](https://docs.cameraui.com/intro/requirements) — 최소 하드웨어",
          "[릴리스 목록](https://github.com/cameraui/camera.ui/releases) — 2.6.11 버전",
          "[빠른 시작](https://docs.cameraui.com/intro/quick-start) — 설정 순서",
          "[AI 백엔드](https://docs.cameraui.com/detection/ai-backends)와 [AI 설명](https://docs.cameraui.com/detection/genai-descriptions)",
          "[문제 해결](https://docs.cameraui.com/troubleshooting/) — 자주 생기는 문제"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Frigate](/ko/power-local-llm/frigate-review) — 감지를 내장한 녹화 소프트웨어.",
          "[Scrypted](/ko/power-local-llm/scrypted-review) — 스마트홈용 카메라 플랫폼.",
          "[Viseron](/ko/power-local-llm/viseron-review) — 또 다른 자체 호스팅 녹화 소프트웨어.",
          "[Blue Iris](/ko/power-local-llm/blue-iris-review) — Windows용 선택지.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
