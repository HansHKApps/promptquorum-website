// lightNVR Review. Slug: lightnvr-review
// Sources (all read 2026-12-25, no hands-on testing): lightnvr.com (home, pricing, legal), github.com/opensensor/lightNVR (README, docker-compose.yml, docs, releases, commits).
// Fact file: docs/name-search-facts/lightnvr.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://github.com/opensensor/lightNVR",
    nugget: {
      angle: "a camera recorder for 256 MB boards",
      fact: "The README says lightNVR runs on anything from a 256 MB embedded board to a server.",
      sourceUrl: "https://github.com/opensensor/lightNVR#readme",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "lightNVR Review: A Camera Recorder for 256 MB Boards",
    seoTitle: "lightNVR Review: A Camera Recorder for 256 MB Boards",
    intro: "[lightNVR](https://lightnvr.com) is recorder software from OpenSensor Engineering for RTSP and ONVIF cameras. The latest release is 0.52.0 of 25 December 2026, and the repository had commits on 30 December 2026. This review rests on the project's website and repository, read on 1 January 2027.",
    metaDescription: "lightNVR records IP cameras to your own disk and runs on Linux boards from 256 MB RAM, per its README. Docker setup, detection engines, first login.",
    twitterDescription: "lightNVR review: a small open-source camera recorder that, per the project, runs from a 256 MB board to a server.",
    audience: "Owners of IP cameras who want a light recorder on a small Linux computer.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lightnvr review",
    targetKeywords: [
      "lightnvr review",
      "lightnvr",
      "lightnvr docker",
      "lightnvr raspberry pi",
      "lightnvr object detection",
      "lightnvr home assistant",
      "lightnvr alternative"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "ARM",
      "x86"
    ],
    leadAnswerBlock: "**[lightNVR](https://lightnvr.com) is built to be small: the project says it runs on anything from a 256 MB embedded board to a server, recording your IP cameras to your own disk with no cloud account.** Object detection is added with a model or a detector service, and the docs advise 1 GB of RAM or more for it.",
    quickAnswerTop: {
      en: {
        question: "Does lightNVR detect objects out of the box?",
        answer: "Not with the default Compose file alone: you add a model for the built-in SOD engine or a detector service such as light-object-detect or DOODS2. Recording itself stays small, with 256 MB of RAM called workable for a few streams without detection.",
        bullets: [
          "Licence: GPL-3.0.",
          "Detection: plan 1 GB RAM or more.",
          "H.264 and H.265 cameras over RTSP or ONVIF.",
          "No cloud account needed to self-host."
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
        label: "Before You Install lightNVR",
        anchor: "before-you-install"
      },
      {
        label: "What Is lightNVR?",
        anchor: "what-is-lightnvr"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Getting Started With lightNVR",
        anchor: "getting-started"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Local AI and Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Security",
        anchor: "privacy"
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
            text: "lightNVR is a self-hosted recorder for IP cameras with continuous, scheduled and event recording, detection zones and a web interface."
          },
          {
            type: "plain-terms",
            text: "It saves your camera video on your own machine and lets you watch and search it in a browser."
          }
        ],
        items: [
          "Version 0.52.0, 25 December 2026; GPL-3.0.",
          "Records to MP4 with retention and optional S3 or NFS archive.",
          "Detection through a built-in SOD engine or an external detector.",
          "Home Assistant add-on and MQTT support."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not run lightNVR; this review is based on published material, so stability, load and detection accuracy are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install lightNVR",
        content: "**Plan detection and the first login before you connect cameras.**",
        items: [
          "**Detection:** the default Compose file has no detector; set one up if you want alerts on people or cars.",
          "**Login:** the default is `admin` / `admin` and the web server listens on all interfaces, so change it before the port is reachable.",
          "**Ports:** the default Compose file publishes 8080 (web), 8554 (RTSP) and 8555 (WebRTC); keep them on a trusted network.",
          "**System:** the project points Debian 13, Raspberry Pi OS and Ubuntu users to the container; the published packages target Debian sid.",
          "**Hosted service:** lightnvr.com also sells managed cloud hosting, listing its Starter plan at a $25 a month run rate with a 14-day trial."
        ]
      },
      overview: {
        id: "what-is-lightnvr",
        title: "What Is lightNVR?",
        content: [
          "**You add cameras over RTSP or ONVIF, choose when to record and watch live over WebRTC or HLS.** Recording can be continuous, scheduled, triggered by motion or by detection, with a buffer before the event.",
          "It also reads licence plates, keeps user roles with two-factor login and offers a REST API."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Docker Compose is the quickest documented route.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[lightnvr.com](https://lightnvr.com)"
          },
          {
            Option: "Docker",
            "How to get it": "[Compose file](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml), then `docker compose up -d`, port 8080"
          },
          {
            Option: "Home Assistant",
            "How to get it": "[Add-on repository](https://github.com/opensensor/lightnvr-hassio-addons)"
          },
          {
            Option: "Packages and source",
            "How to get it": "[Releases](https://github.com/opensensor/lightNVR/releases) with Debian sid packages"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/opensensor/lightNVR)"
          }
        ],
        note: "Images are published for amd64, arm64 and armv7. Building from source is also documented."
      },
      setup: {
        id: "getting-started",
        title: "Getting Started With lightNVR",
        content: "**Docker Compose takes three steps to a running web interface, then you secure it and add a camera.**",
        numberedItems: [
          "Create a folder and download the Compose file: `curl -LO https://raw.githubusercontent.com/opensensor/lightNVR/main/docker-compose.yml`.",
          "Start it with `docker compose up -d` and open `http://<host>:8080`.",
          "Log in and replace the default `admin` / `admin` password, or set `password` in `lightnvr.ini` before the first start.",
          "Add a camera by ONVIF discovery or an RTSP URL and confirm that it records.",
          "Set a retention policy, then add detection zones and an engine if you want alerts."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**The minimum is Linux on ARM, x86 or MIPS (kernel 4.4 or later) with 256 MB of RAM.**",
        columns: [
          "Setup",
          "Memory, per the docs"
        ],
        rows: [
          {
            Setup: "Container with no streams",
            "Memory, per the docs": "About 75 MB"
          },
          {
            Setup: "A few streams, recording only",
            "Memory, per the docs": "256 MB is workable"
          },
          {
            Setup: "Object detection",
            "Memory, per the docs": "1 GB or more"
          },
          {
            Setup: "Many streams with detection",
            "Memory, per the docs": "2 GB and up"
          }
        ],
        note: "These are the project's own figures; a 64-bit system is recommended."
      },
      features: {
        id: "key-features",
        title: "Local AI and Features",
        content: [
          "**According to the project, detection runs on your own hardware or on a detector service you choose.**"
        ],
        items: [
          "**Recording.** MP4 files with retention rules and archive to S3 or NFS.",
          "**Live view.** WebRTC or HLS through go2rtc.",
          "**Detection.** Polygon zones with per-zone classes and confidence limits.",
          "**Engines.** Built-in SOD for small devices, or light-object-detect and DOODS2 as services.",
          "**Integration.** MQTT and Home Assistant discovery."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**The README describes these everyday jobs.**",
        items: [
          "Review footage on a timeline, up to 16 cameras against one clock in the Investigation view.",
          "Search licence plate reads.",
          "Send events to Home Assistant through MQTT discovery.",
          "Export single clips or several cameras together."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**The project's install and troubleshooting docs point to these.**",
        items: [
          "Mounting a volume over `/var/lib/lightnvr` instead of `/var/lib/lightnvr/data`, which leaves a blank page.",
          "Leaving `external_ip` unset under `[go2rtc]` when WebRTC does not connect.",
          "Editing `password` in `lightnvr.ini` after the admin account exists: it has no effect.",
          "Running detection out of swap on a small board."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Security",
        content: [
          "**Self-hosting needs no cloud account, and recordings stay where you store them.** Crash reporting through Sentry is off by default in [the build options](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md). The separate cloud service is run by OpenSensor Engineering LLC, and lightnvr.com lists New York, United States, as its region."
        ],
        callouts: [
          {
            type: "note",
            text: "Camera recording and licence plate reading are regulated in many places, so check the rules that apply to you. This is not legal advice."
          }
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
            "Key difference": "Recorder with detection as a central feature"
          },
          {
            App: "[ZoneMinder](/power-local-llm/zoneminder-review)",
            Platforms: "Linux",
            "Price / license": "Free / GPL-2.0",
            "Key difference": "Long-standing Linux recorder"
          },
          {
            App: "[Viseron](/power-local-llm/viseron-review)",
            Platforms: "Docker (Linux)",
            "Price / license": "Free / MIT",
            "Key difference": "Recorder set up as components"
          }
        ],
        note: "Short descriptions from our own reviews."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Will it run on a small board?",
            a: "The README names Linux on ARM, x86 and MIPS with 256 MB RAM as minimum, and 1 GB or more with detection."
          },
          {
            q: "Is it free?",
            a: "The self-hosted software is GPL-3.0; the project also offers commercial licensing and a paid cloud service."
          },
          {
            q: "Does it work with Home Assistant?",
            a: "Yes, according to the README, through an add-on and MQTT discovery."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "lightNVR fits you if you want a lean recorder on modest hardware and are willing to set up detection yourself. If object detection is the main reason for your system, compare it with Frigate first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/opensensor/lightNVR#readme): features, install and requirements, read 1 January 2027.",
          "[Compose file](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml): default services and ports.",
          "[Installation](https://github.com/opensensor/lightNVR/blob/main/docs/INSTALLATION.md) and [troubleshooting](https://github.com/opensensor/lightNVR/blob/main/docs/TROUBLESHOOTING.md) docs.",
          "[Detection engines](https://github.com/opensensor/lightNVR/blob/main/docs/DETECTION_ENGINES.md) and [build options](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md).",
          "[lightnvr.com](https://lightnvr.com): cloud plans and region, read 1 January 2027.",
          "[Releases](https://github.com/opensensor/lightNVR/releases): version 0.52.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Frigate](/power-local-llm/frigate-review) — a recorder built around detection.",
          "[ZoneMinder](/power-local-llm/zoneminder-review) — a long-standing Linux recorder.",
          "[Viseron](/power-local-llm/viseron-review) — another self-hosted recorder.",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "lightNVR Review: A Camera Recorder for 256 MB Boards",
      description: "lightNVR records IP cameras to your own disk and runs on Linux boards from 256 MB RAM, per its README. Docker setup, detection engines, first login.",
      url: "https://www.promptquorum.com/power-local-llm/lightnvr-review",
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
          name: "lightNVR"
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
        "@id": "https://www.promptquorum.com/power-local-llm/lightnvr-review"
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
          name: "lightNVR Review",
          item: "https://www.promptquorum.com/power-local-llm/lightnvr-review"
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
    title: "lightNVR Review: Kamerarekorder für 256-MB-Boards",
    seoTitle: "lightNVR Review: Kamerarekorder für 256-MB-Boards",
    intro: "[lightNVR](https://lightnvr.com) ist Rekordersoftware von OpenSensor Engineering für RTSP- und ONVIF-Kameras. Die neueste Version ist 0.52.0 vom 25. Dezember 2026, das Repository hatte Commits am 30. Dezember 2026. Diese Rezension stützt sich auf Website und Repository, gelesen am 1. Januar 2027.",
    metaDescription: "lightNVR zeichnet IP-Kameras auf Ihre eigene Platte auf und läuft laut README auf Linux-Boards ab 256 MB RAM. Docker-Setup, Erkennung, erster Login.",
    twitterDescription: "lightNVR Review: ein kleiner Open-Source-Kamerarekorder, der laut Projekt vom 256-MB-Board bis zum Server läuft.",
    audience: "Besitzer von IP-Kameras, die einen schlanken Rekorder auf einem kleinen Linux-Rechner wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lightnvr review",
    targetKeywords: [
      "lightnvr review",
      "lightnvr deutsch",
      "lightnvr docker",
      "lightnvr raspberry pi",
      "lightnvr objekterkennung",
      "lightnvr home assistant",
      "lightnvr alternative"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "ARM",
      "x86"
    ],
    leadAnswerBlock: "**[lightNVR](https://lightnvr.com) ist auf Sparsamkeit gebaut: Laut Projekt läuft es vom 256-MB-Board bis zum Server und zeichnet Ihre IP-Kameras ohne Cloud-Konto auf eigene Datenträger auf.** Die Objekterkennung kommt über ein Modell oder einen Detektordienst hinzu; die Doku empfiehlt dafür 1 GB RAM oder mehr.",
    quickAnswerTop: {
      de: {
        question: "Erkennt lightNVR Objekte ohne weitere Einrichtung?",
        answer: "Nicht mit der Standard-Compose-Datei allein: Sie ergänzen ein Modell für die eingebaute SOD-Engine oder einen Detektordienst wie light-object-detect oder DOODS2. Die Aufnahme selbst bleibt sparsam: 256 MB RAM gelten für wenige Streams ohne Erkennung als ausreichend.",
        bullets: [
          "Lizenz: GPL-3.0.",
          "Erkennung: 1 GB RAM oder mehr einplanen.",
          "H.264- und H.265-Kameras über RTSP oder ONVIF.",
          "Selbsthosting braucht kein Cloud-Konto."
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
        label: "Vor der Installation von lightNVR",
        anchor: "before-you-install"
      },
      {
        label: "Was ist lightNVR?",
        anchor: "what-is-lightnvr"
      },
      {
        label: "Download und Bezug",
        anchor: "get-it"
      },
      {
        label: "Erste Schritte mit lightNVR",
        anchor: "getting-started"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware"
      },
      {
        label: "Lokale KI und Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Sicherheit",
        anchor: "privacy"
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
            text: "lightNVR ist ein selbst gehosteter Rekorder für IP-Kameras mit Dauer-, Zeitplan- und Ereignisaufnahme, Erkennungszonen und Weboberfläche."
          },
          {
            type: "plain-terms",
            text: "Er speichert das Kamerabild auf Ihrem Rechner und lässt Sie es im Browser ansehen und durchsuchen."
          }
        ],
        items: [
          "Version 0.52.0 vom 25. Dezember 2026; GPL-3.0.",
          "Aufnahme als MP4 mit Aufbewahrungsregeln und Archiv auf S3 oder NFS.",
          "Erkennung über die eingebaute SOD-Engine oder einen externen Dienst.",
          "Home-Assistant-Add-on und MQTT."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat lightNVR nicht ausgeführt; diese Rezension beruht auf veröffentlichtem Material, Stabilität, Last und Erkennungsgenauigkeit sind daher nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von lightNVR",
        content: "**Planen Sie Erkennung und erste Anmeldung, bevor Sie Kameras anschließen.**",
        items: [
          "**Erkennung:** Die Standard-Compose-Datei enthält keinen Detektor; für Hinweise zu Personen oder Autos richten Sie einen ein.",
          "**Anmeldung:** Voreingestellt ist `admin` / `admin`, und der Webserver hört auf allen Schnittstellen; ändern Sie das, bevor der Port erreichbar ist.",
          "**Ports:** Die Standard-Compose-Datei veröffentlicht 8080 (Web), 8554 (RTSP) und 8555 (WebRTC); halten Sie diese in einem vertrauenswürdigen Netz.",
          "**System:** Für Debian 13, Raspberry Pi OS und Ubuntu verweist das Projekt auf den Container; die Pakete zielen auf Debian sid.",
          "**Gehosteter Dienst:** lightnvr.com verkauft auch Cloud-Hosting und nennt für den Starter-Tarif eine Rate von 25 $ im Monat mit 14 Testtagen. Preise in US-Dollar; die Preise in Deutschland können abweichen."
        ]
      },
      overview: {
        id: "what-is-lightnvr",
        title: "Was ist lightNVR?",
        content: [
          "**Sie fügen Kameras per RTSP oder ONVIF hinzu, wählen die Aufnahmezeiten und sehen live über WebRTC oder HLS.** Aufgenommen wird dauerhaft, nach Zeitplan, bei Bewegung oder Erkennung, mit Puffer vor dem Ereignis.",
          "Außerdem liest die Software Kennzeichen, kennt Benutzerrollen mit Zwei-Faktor-Anmeldung und bietet eine REST-API."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download und Bezug",
        content: [
          "**Docker Compose ist der schnellste dokumentierte Weg.**"
        ],
        columns: [
          "Option",
          "Bezugsweg"
        ],
        rows: [
          {
            Option: "Website",
            Bezugsweg: "[lightnvr.com](https://lightnvr.com)"
          },
          {
            Option: "Docker",
            Bezugsweg: "[Compose-Datei](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml), dann `docker compose up -d`, Port 8080"
          },
          {
            Option: "Home Assistant",
            Bezugsweg: "[Add-on-Repository](https://github.com/opensensor/lightnvr-hassio-addons)"
          },
          {
            Option: "Pakete",
            Bezugsweg: "[Releases](https://github.com/opensensor/lightNVR/releases) mit Paketen für Debian sid"
          },
          {
            Option: "Quellcode",
            Bezugsweg: "[GitHub](https://github.com/opensensor/lightNVR)"
          }
        ],
        note: "Images gibt es für amd64, arm64 und armv7. Auch der Bau aus dem Quellcode ist dokumentiert."
      },
      setup: {
        id: "getting-started",
        title: "Erste Schritte mit lightNVR",
        content: "**Mit Docker Compose ist die Weboberfläche schnell erreichbar; danach sichern Sie sie ab und fügen eine Kamera hinzu.**",
        numberedItems: [
          "Ordner anlegen und Compose-Datei laden: `curl -LO https://raw.githubusercontent.com/opensensor/lightNVR/main/docker-compose.yml`.",
          "Mit `docker compose up -d` starten und `http://<host>:8080` öffnen.",
          "Anmelden und das Standardpasswort `admin` / `admin` ersetzen oder vor dem ersten Start `password` in `lightnvr.ini` setzen.",
          "Kamera per ONVIF-Suche oder RTSP-URL hinzufügen und die Aufnahme prüfen.",
          "Aufbewahrungsregel setzen, dann bei Bedarf Erkennungszonen und eine Engine ergänzen."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen",
        content: "**Mindestens nötig: Linux auf ARM, x86 oder MIPS (Kernel 4.4 oder neuer) mit 256 MB RAM.**",
        columns: [
          "Aufbau",
          "Speicher laut Doku"
        ],
        rows: [
          {
            Aufbau: "Container ohne Streams",
            "Speicher laut Doku": "Etwa 75 MB"
          },
          {
            Aufbau: "Wenige Streams, nur Aufnahme",
            "Speicher laut Doku": "256 MB reichen"
          },
          {
            Aufbau: "Objekterkennung",
            "Speicher laut Doku": "1 GB oder mehr"
          },
          {
            Aufbau: "Viele Streams mit Erkennung",
            "Speicher laut Doku": "2 GB und mehr"
          }
        ],
        note: "Das sind Zahlen des Projekts; empfohlen wird ein 64-Bit-System."
      },
      features: {
        id: "key-features",
        title: "Lokale KI und Funktionen",
        content: [
          "**Laut Projekt läuft die Erkennung auf Ihrer Hardware oder auf einem Detektordienst Ihrer Wahl.**"
        ],
        items: [
          "**Aufnahme.** MP4-Dateien mit Aufbewahrungsregeln und Archiv auf S3 oder NFS.",
          "**Livebild.** WebRTC oder HLS über go2rtc.",
          "**Erkennung.** Polygonzonen mit Klassen und Schwellen je Zone.",
          "**Engines.** Eingebautes SOD für kleine Geräte oder light-object-detect und DOODS2 als Dienste.",
          "**Integration.** MQTT und Home-Assistant-Erkennung."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Diese Alltagsaufgaben beschreibt die README.**",
        items: [
          "Aufnahmen auf einer Zeitleiste sichten, in der Ansicht „Investigation“ bis zu 16 Kameras an einer gemeinsamen Uhr.",
          "Erfasste Kennzeichen durchsuchen.",
          "Ereignisse per MQTT-Erkennung an Home Assistant senden.",
          "Einzelne Clips oder mehrere Kameras zusammen exportieren."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Darauf weisen Installations- und Fehlerdoku des Projekts hin.**",
        items: [
          "Ein Volume über `/var/lib/lightnvr` statt `/var/lib/lightnvr/data` einhängen: Die Seite bleibt leer.",
          "`external_ip` unter `[go2rtc]` nicht setzen, wenn WebRTC nicht verbindet.",
          "`password` in `lightnvr.ini` ändern, nachdem das Adminkonto existiert: Das wirkt nicht.",
          "Erkennung auf einem kleinen Board aus dem Swap betreiben."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Sicherheit",
        content: [
          "**Selbsthosten braucht kein Cloud-Konto, und Aufnahmen bleiben dort, wo Sie sie speichern.** Die Absturzmeldung über Sentry ist in den [Build-Optionen](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md) standardmäßig aus. Den separaten Cloud-Dienst betreibt die OpenSensor Engineering LLC; lightnvr.com nennt New York, USA, als Region."
        ],
        callouts: [
          {
            type: "note",
            text: "Kameraaufnahmen und das Lesen von Kennzeichen sind vielerorts geregelt; prüfen Sie die für Sie geltenden Regeln. Keine Rechtsberatung."
          }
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
            "Wichtigster Unterschied": "Rekorder mit Erkennung als Kernfunktion"
          },
          {
            App: "[ZoneMinder](/de/power-local-llm/zoneminder-review)",
            Plattformen: "Linux",
            "Preis / Lizenz": "Kostenlos / GPL-2.0",
            "Wichtigster Unterschied": "Lange etablierter Linux-Rekorder"
          },
          {
            App: "[Viseron](/de/power-local-llm/viseron-review)",
            Plattformen: "Docker (Linux)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Rekorder aus Komponenten"
          }
        ],
        note: "Kurzbeschreibungen aus unseren eigenen Rezensionen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Läuft es auf einem kleinen Board?",
            a: "Die README nennt Linux auf ARM, x86 und MIPS mit mindestens 256 MB RAM, mit Erkennung 1 GB oder mehr."
          },
          {
            q: "Ist es kostenlos?",
            a: "Die selbst gehostete Software steht unter GPL-3.0; daneben gibt es kommerzielle Lizenzen und einen bezahlten Cloud-Dienst."
          },
          {
            q: "Funktioniert es mit Home Assistant?",
            a: "Ja, laut README über ein Add-on und MQTT-Erkennung."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "lightNVR passt, wenn Sie einen schlanken Rekorder auf bescheidener Hardware wollen und die Erkennung selbst einrichten. Ist Objekterkennung der Hauptzweck, vergleichen Sie zuerst mit Frigate."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/opensensor/lightNVR#readme): Funktionen, Installation und Anforderungen, gelesen am 1. Januar 2027.",
          "[Compose-Datei](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml): Standarddienste und Ports.",
          "Doku zu [Installation](https://github.com/opensensor/lightNVR/blob/main/docs/INSTALLATION.md) und [Fehlersuche](https://github.com/opensensor/lightNVR/blob/main/docs/TROUBLESHOOTING.md).",
          "[Erkennungs-Engines](https://github.com/opensensor/lightNVR/blob/main/docs/DETECTION_ENGINES.md) und [Build-Optionen](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md).",
          "[lightnvr.com](https://lightnvr.com): Cloud-Tarife und Region, gelesen am 1. Januar 2027.",
          "[Releases](https://github.com/opensensor/lightNVR/releases): Version 0.52.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Frigate](/de/power-local-llm/frigate-review) — ein auf Erkennung ausgelegter Rekorder.",
          "[ZoneMinder](/de/power-local-llm/zoneminder-review) — ein lange etablierter Linux-Rekorder.",
          "[Viseron](/de/power-local-llm/viseron-review) — ein weiterer selbst gehosteter Rekorder.",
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
    title: "Avis lightNVR : enregistreur pour cartes de 256 Mo",
    seoTitle: "Avis lightNVR : enregistreur pour cartes de 256 Mo",
    intro: "[lightNVR](https://lightnvr.com) est un enregistreur d'OpenSensor Engineering pour caméras RTSP et ONVIF. La dernière version est la 0.52.0 du 25 décembre 2026, et le dépôt comptait des commits le 30 décembre 2026. Cet avis s'appuie sur le site et le dépôt, lus le 1 janvier 2027.",
    metaDescription: "lightNVR enregistre vos caméras IP sur votre disque et tourne sur des cartes Linux dès 256 Mo de RAM, selon son README. Docker, détection, connexion.",
    twitterDescription: "Avis lightNVR : un petit enregistreur open source qui, selon le projet, va d'une carte de 256 Mo à un serveur.",
    audience: "Les propriétaires de caméras IP qui veulent un enregistreur léger sur un petit ordinateur Linux.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lightnvr review",
    targetKeywords: [
      "lightnvr avis",
      "lightnvr",
      "lightnvr docker",
      "lightnvr raspberry pi",
      "lightnvr détection d’objets",
      "lightnvr home assistant",
      "alternative lightnvr"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "ARM",
      "x86"
    ],
    leadAnswerBlock: "**[lightNVR](https://lightnvr.com) est conçu pour rester petit : selon le projet, il tourne d'une carte embarquée de 256 Mo à un serveur et enregistre vos caméras IP sur votre disque, sans compte cloud.** La détection d'objets s'ajoute avec un modèle ou un service détecteur ; la documentation conseille 1 Go de RAM ou plus.",
    quickAnswerTop: {
      fr: {
        question: "lightNVR détecte-t-il les objets sans réglage supplémentaire ?",
        answer: "Pas avec le seul fichier Compose par défaut : ajoutez un modèle pour le moteur SOD intégré ou un service comme light-object-detect ou DOODS2. L'enregistrement reste léger : 256 Mo de RAM suffisent pour quelques flux sans détection.",
        bullets: [
          "Licence : GPL-3.0.",
          "Détection : prévoyez 1 Go de RAM ou plus.",
          "Caméras H.264 et H.265 en RTSP ou ONVIF.",
          "Aucun compte cloud pour l'auto-hébergement."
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
        label: "Avant d’installer lightNVR",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que lightNVR ?",
        anchor: "what-is-lightnvr"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Bien démarrer avec lightNVR",
        anchor: "getting-started"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware"
      },
      {
        label: "IA locale et fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d'usage",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et sécurité",
        anchor: "privacy"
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
            text: "lightNVR est un enregistreur auto-hébergé pour caméras IP avec enregistrement continu, programmé ou sur événement, zones de détection et interface web."
          },
          {
            type: "plain-terms",
            text: "Il enregistre vos caméras sur votre machine et permet de regarder et chercher dans un navigateur."
          }
        ],
        items: [
          "Version 0.52.0 du 25 décembre 2026 ; GPL-3.0.",
          "Enregistrement MP4 avec rétention et archive S3 ou NFS facultative.",
          "Détection par le moteur SOD intégré ou un détecteur externe.",
          "Module Home Assistant et MQTT."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas exécuté lightNVR ; cet avis repose sur des documents publiés, la stabilité, la charge et la précision de détection ne sont donc pas évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer lightNVR",
        content: "**Préparez la détection et la première connexion avant de brancher des caméras.**",
        items: [
          "**Détection :** le fichier Compose par défaut ne contient pas de détecteur ; ajoutez-en un pour être alerté sur les personnes ou voitures.",
          "**Connexion :** l'identifiant par défaut est `admin` / `admin` et le serveur web écoute sur toutes les interfaces ; changez-le avant d'exposer le port.",
          "**Ports :** le fichier Compose publie 8080 (web), 8554 (RTSP) et 8555 (WebRTC) ; gardez-les sur un réseau de confiance.",
          "**Système :** pour Debian 13, Raspberry Pi OS et Ubuntu, le projet renvoie au conteneur ; les paquets publiés visent Debian sid.",
          "**Service hébergé :** lightnvr.com vend aussi un hébergement cloud et affiche son offre Starter à un rythme de 25 $ par mois avec 14 jours d'essai. Prix en dollars US ; les prix en France peuvent varier."
        ]
      },
      overview: {
        id: "what-is-lightnvr",
        title: "Qu’est-ce que lightNVR ?",
        content: [
          "**Vous ajoutez les caméras en RTSP ou ONVIF, choisissez quand enregistrer et regardez en direct en WebRTC ou HLS.** L'enregistrement peut être continu, programmé, sur mouvement ou sur détection, avec une mémoire avant l'événement.",
          "Le logiciel lit aussi les plaques, gère des rôles avec double authentification et offre une API REST."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Docker Compose est la voie documentée la plus rapide.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[lightnvr.com](https://lightnvr.com)"
          },
          {
            Option: "Docker",
            "Comment l’obtenir": "[Fichier Compose](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml), puis `docker compose up -d`, port 8080"
          },
          {
            Option: "Home Assistant",
            "Comment l’obtenir": "[Dépôt du module](https://github.com/opensensor/lightnvr-hassio-addons)"
          },
          {
            Option: "Paquets",
            "Comment l’obtenir": "[Versions](https://github.com/opensensor/lightNVR/releases) avec paquets Debian sid"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/opensensor/lightNVR)"
          }
        ],
        note: "Des images existent pour amd64, arm64 et armv7. La compilation depuis les sources est aussi documentée."
      },
      setup: {
        id: "getting-started",
        title: "Bien démarrer avec lightNVR",
        content: "**Avec Docker Compose, l'interface web est vite accessible ; sécurisez-la puis ajoutez une caméra.**",
        numberedItems: [
          "Créez un dossier et téléchargez le fichier Compose : `curl -LO https://raw.githubusercontent.com/opensensor/lightNVR/main/docker-compose.yml`.",
          "Lancez `docker compose up -d` et ouvrez `http://<host>:8080`.",
          "Connectez-vous et remplacez le mot de passe `admin` / `admin`, ou définissez `password` dans `lightnvr.ini` avant le premier démarrage.",
          "Ajoutez une caméra par découverte ONVIF ou URL RTSP et vérifiez qu'elle enregistre.",
          "Définissez la rétention, puis des zones et un moteur de détection si vous voulez des alertes."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle requise",
        content: "**Le minimum : Linux sur ARM, x86 ou MIPS (noyau 4.4 ou plus récent) avec 256 Mo de RAM.**",
        columns: [
          "Configuration",
          "Mémoire selon la doc"
        ],
        rows: [
          {
            Configuration: "Conteneur sans flux",
            "Mémoire selon la doc": "Environ 75 Mo"
          },
          {
            Configuration: "Quelques flux, sans détection",
            "Mémoire selon la doc": "256 Mo conviennent"
          },
          {
            Configuration: "Détection d'objets",
            "Mémoire selon la doc": "1 Go ou plus"
          },
          {
            Configuration: "Nombreux flux avec détection",
            "Mémoire selon la doc": "2 Go et plus"
          }
        ],
        note: "Ce sont les chiffres du projet ; un système 64 bits est recommandé."
      },
      features: {
        id: "key-features",
        title: "IA locale et fonctions",
        content: [
          "**Selon le projet, la détection s'exécute sur votre matériel ou sur le service détecteur de votre choix.**"
        ],
        items: [
          "**Enregistrement.** Fichiers MP4, règles de rétention et archive S3 ou NFS.",
          "**Direct.** WebRTC ou HLS via go2rtc.",
          "**Détection.** Zones polygonales avec classes et seuils par zone.",
          "**Moteurs.** SOD intégré pour petits appareils, ou light-object-detect et DOODS2 en services.",
          "**Intégration.** MQTT et découverte Home Assistant."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'usage",
        content: "**Le README décrit ces tâches courantes.**",
        items: [
          "Revoir les images sur une frise, jusqu'à 16 caméras sur une même horloge dans la vue Investigation.",
          "Rechercher des lectures de plaques.",
          "Envoyer les événements à Home Assistant via MQTT.",
          "Exporter des extraits ou plusieurs caméras ensemble."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Les guides d'installation et de dépannage les signalent.**",
        items: [
          "Monter un volume sur `/var/lib/lightnvr` au lieu de `/var/lib/lightnvr/data` : la page reste blanche.",
          "Ne pas définir `external_ip` sous `[go2rtc]` quand WebRTC ne se connecte pas.",
          "Modifier `password` dans `lightnvr.ini` alors que le compte admin existe : sans effet.",
          "Faire tourner la détection sur le swap d'une petite carte."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et sécurité",
        content: [
          "**L'auto-hébergement n'exige aucun compte cloud et les enregistrements restent où vous les stockez.** L'envoi de rapports d'erreur via Sentry est désactivé par défaut dans les [options de compilation](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md). Le service cloud distinct est exploité par OpenSensor Engineering LLC, et lightnvr.com indique New York, États-Unis, comme région."
        ],
        callouts: [
          {
            type: "note",
            text: "La vidéosurveillance et la lecture de plaques sont réglementées dans de nombreux pays ; vérifiez les règles applicables. Ceci n'est pas un conseil juridique."
          }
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
            "Différence principale": "Enregistreur centré sur la détection"
          },
          {
            Application: "[ZoneMinder](/fr/power-local-llm/zoneminder-review)",
            Plateformes: "Linux",
            "Prix / licence": "Gratuit / GPL-2.0",
            "Différence principale": "Enregistreur Linux ancien et établi"
          },
          {
            Application: "[Viseron](/fr/power-local-llm/viseron-review)",
            Plateformes: "Docker (Linux)",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Enregistreur à composants"
          }
        ],
        note: "Descriptions brèves tirées de nos propres avis."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Tourne-t-il sur une petite carte ?",
            a: "Le README cite Linux sur ARM, x86 et MIPS avec 256 Mo de RAM au minimum, et 1 Go ou plus avec la détection."
          },
          {
            q: "Est-il gratuit ?",
            a: "Le logiciel auto-hébergé est sous GPL-3.0 ; des licences commerciales et un service cloud payant existent aussi."
          },
          {
            q: "Fonctionne-t-il avec Home Assistant ?",
            a: "Oui, selon le README, par un module et la découverte MQTT."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "lightNVR convient si vous voulez un enregistreur sobre sur un matériel modeste et acceptez de configurer la détection. Si la détection d'objets est l'essentiel, comparez d'abord avec Frigate."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/opensensor/lightNVR#readme) : fonctions, installation et prérequis, lu le 1 janvier 2027.",
          "[Fichier Compose](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml) : services et ports par défaut.",
          "Guides d'[installation](https://github.com/opensensor/lightNVR/blob/main/docs/INSTALLATION.md) et de [dépannage](https://github.com/opensensor/lightNVR/blob/main/docs/TROUBLESHOOTING.md).",
          "[Moteurs de détection](https://github.com/opensensor/lightNVR/blob/main/docs/DETECTION_ENGINES.md) et [options de compilation](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md).",
          "[lightnvr.com](https://lightnvr.com) : offres cloud et région, lu le 1 janvier 2027.",
          "[Versions](https://github.com/opensensor/lightNVR/releases) : version 0.52.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Frigate](/fr/power-local-llm/frigate-review) — un enregistreur conçu autour de la détection.",
          "[ZoneMinder](/fr/power-local-llm/zoneminder-review) — un enregistreur Linux établi.",
          "[Viseron](/fr/power-local-llm/viseron-review) — un autre enregistreur auto-hébergé.",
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
    title: "Reseña de lightNVR: grabador para placas de 256 MB",
    seoTitle: "Reseña de lightNVR: grabador para placas de 256 MB",
    intro: "[lightNVR](https://lightnvr.com) es un grabador de OpenSensor Engineering para cámaras RTSP y ONVIF. La última versión es la 0.52.0, del 25 de diciembre de 2026, y el repositorio tenía commits el 30 de diciembre de 2026. Esta reseña se basa en la web y el repositorio, leídos el 1 de enero de 2027.",
    metaDescription: "lightNVR graba cámaras IP en tu propio disco y corre en placas Linux desde 256 MB de RAM, según su README. Docker, detección y primer acceso.",
    twitterDescription: "Reseña de lightNVR: un grabador de cámaras pequeño y abierto que, según el proyecto, va de una placa de 256 MB a un servidor.",
    audience: "Propietarios de cámaras IP que quieren un grabador ligero en un pequeño equipo Linux.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lightnvr review",
    targetKeywords: [
      "lightnvr opinión",
      "lightnvr",
      "lightnvr docker",
      "lightnvr raspberry pi",
      "lightnvr detección de objetos",
      "lightnvr home assistant",
      "alternativa lightnvr"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "ARM",
      "x86"
    ],
    leadAnswerBlock: "**[lightNVR](https://lightnvr.com) está hecho para ser pequeño: según el proyecto, funciona desde una placa de 256 MB hasta un servidor y graba tus cámaras IP en tu propio disco sin cuenta en la nube.** La detección de objetos se añade con un modelo o un servicio detector, y la documentación aconseja 1 GB de RAM o más.",
    quickAnswerTop: {
      es: {
        question: "¿lightNVR detecta objetos sin más configuración?",
        answer: "No con el archivo Compose por defecto por sí solo: añades un modelo para el motor SOD integrado o un servicio como light-object-detect o DOODS2. La grabación sí es ligera: 256 MB de RAM se consideran suficientes para pocos flujos sin detección.",
        bullets: [
          "Licencia: GPL-3.0.",
          "Detección: prevé 1 GB de RAM o más.",
          "Cámaras H.264 y H.265 por RTSP u ONVIF.",
          "El autoalojamiento no requiere cuenta en la nube."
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
        label: "Antes de instalar lightNVR",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es lightNVR?",
        anchor: "what-is-lightnvr"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Primeros pasos con lightNVR",
        anchor: "getting-started"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "IA local y funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y seguridad",
        anchor: "privacy"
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
            text: "lightNVR es un grabador autoalojado para cámaras IP con grabación continua, programada o por eventos, zonas de detección e interfaz web."
          },
          {
            type: "plain-terms",
            text: "Guarda el vídeo de las cámaras en tu equipo y permite verlo y buscarlo en el navegador."
          }
        ],
        items: [
          "Versión 0.52.0, del 25 de diciembre de 2026; GPL-3.0.",
          "Graba en MP4 con retención y archivo opcional en S3 o NFS.",
          "Detección con el motor SOD integrado o un detector externo.",
          "Complemento para Home Assistant y MQTT."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha ejecutado lightNVR; la reseña se basa en material publicado, así que no evalúa estabilidad, carga ni precisión de detección."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar lightNVR",
        content: "**Planifica la detección y el primer acceso antes de conectar cámaras.**",
        items: [
          "**Detección:** el Compose por defecto no incluye detector; añade uno si quieres avisos de personas o coches.",
          "**Acceso:** por defecto es `admin` / `admin` y el servidor web escucha en todas las interfaces; cámbialo antes de que el puerto sea accesible.",
          "**Puertos:** el archivo Compose publica 8080 (web), 8554 (RTSP) y 8555 (WebRTC); mantenlos en una red de confianza.",
          "**Sistema:** para Debian 13, Raspberry Pi OS y Ubuntu el proyecto remite al contenedor; los paquetes publicados son para Debian sid.",
          "**Servicio alojado:** lightnvr.com también vende alojamiento en la nube y muestra el plan Starter a un ritmo de 25 $ al mes con 14 días de prueba. Los precios en tu país pueden variar según impuestos locales."
        ]
      },
      overview: {
        id: "what-is-lightnvr",
        title: "¿Qué es lightNVR?",
        content: [
          "**Añades cámaras por RTSP u ONVIF, eliges cuándo grabar y ves en directo por WebRTC o HLS.** La grabación puede ser continua, programada, por movimiento o por detección, con memoria previa al evento.",
          "También lee matrículas, gestiona roles con doble factor y ofrece una API REST."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Docker Compose es la vía documentada más rápida.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[lightnvr.com](https://lightnvr.com)"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "[Archivo Compose](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml) y `docker compose up -d`, puerto 8080"
          },
          {
            "Opción": "Home Assistant",
            "Cómo obtenerlo": "[Repositorio del complemento](https://github.com/opensensor/lightnvr-hassio-addons)"
          },
          {
            "Opción": "Paquetes",
            "Cómo obtenerlo": "[Versiones](https://github.com/opensensor/lightNVR/releases) con paquetes para Debian sid"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/opensensor/lightNVR)"
          }
        ],
        note: "Hay imágenes para amd64, arm64 y armv7. También se documenta la compilación desde el código."
      },
      setup: {
        id: "getting-started",
        title: "Primeros pasos con lightNVR",
        content: "**Con Docker Compose llegas pronto a la interfaz web; después protégela y añade una cámara.**",
        numberedItems: [
          "Crea una carpeta y descarga el archivo Compose: `curl -LO https://raw.githubusercontent.com/opensensor/lightNVR/main/docker-compose.yml`.",
          "Arráncalo con `docker compose up -d` y abre `http://<host>:8080`.",
          "Inicia sesión y cambia la contraseña por defecto `admin` / `admin`, o define `password` en `lightnvr.ini` antes del primer arranque.",
          "Añade una cámara por descubrimiento ONVIF o URL RTSP y comprueba que graba.",
          "Define la retención y, si quieres avisos, añade zonas y un motor de detección."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**El mínimo es Linux en ARM, x86 o MIPS (kernel 4.4 o posterior) con 256 MB de RAM.**",
        columns: [
          "Configuración",
          "Memoria, según la doc."
        ],
        rows: [
          {
            "Configuración": "Contenedor sin flujos",
            "Memoria, según la doc.": "Unos 75 MB"
          },
          {
            "Configuración": "Pocos flujos, solo grabación",
            "Memoria, según la doc.": "256 MB bastan"
          },
          {
            "Configuración": "Detección de objetos",
            "Memoria, según la doc.": "1 GB o más"
          },
          {
            "Configuración": "Muchos flujos con detección",
            "Memoria, según la doc.": "2 GB o más"
          }
        ],
        note: "Son cifras del propio proyecto; se recomienda un sistema de 64 bits."
      },
      features: {
        id: "key-features",
        title: "IA local y funciones",
        content: [
          "**Según el proyecto, la detección se ejecuta en tu hardware o en el servicio detector que elijas.**"
        ],
        items: [
          "**Grabación.** Archivos MP4 con reglas de retención y archivo en S3 o NFS.",
          "**Directo.** WebRTC o HLS mediante go2rtc.",
          "**Detección.** Zonas poligonales con clases y umbrales por zona.",
          "**Motores.** SOD integrado para equipos pequeños, o light-object-detect y DOODS2 como servicios.",
          "**Integración.** MQTT y descubrimiento en Home Assistant."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**El README describe estas tareas habituales.**",
        items: [
          "Revisar grabaciones en una línea de tiempo, hasta 16 cámaras con un mismo reloj en la vista Investigation.",
          "Buscar lecturas de matrículas.",
          "Enviar eventos a Home Assistant mediante MQTT.",
          "Exportar clips sueltos o varias cámaras a la vez."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: "**Los señalan los documentos de instalación y solución de problemas.**",
        items: [
          "Montar un volumen sobre `/var/lib/lightnvr` en vez de `/var/lib/lightnvr/data`: la página queda en blanco.",
          "No definir `external_ip` en `[go2rtc]` cuando WebRTC no conecta.",
          "Editar `password` en `lightnvr.ini` cuando la cuenta admin ya existe: no tiene efecto.",
          "Ejecutar la detección desde swap en una placa pequeña."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y seguridad",
        content: [
          "**El autoalojamiento no requiere cuenta en la nube y las grabaciones se quedan donde las guardes.** El envío de fallos mediante Sentry está desactivado por defecto en las [opciones de compilación](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md). El servicio en la nube es de OpenSensor Engineering LLC, y lightnvr.com indica Nueva York, Estados Unidos, como región."
        ],
        callouts: [
          {
            type: "note",
            text: "La grabación con cámaras y la lectura de matrículas están reguladas en muchos lugares; revisa las normas que te afecten. Esto no es asesoramiento legal."
          }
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
            "Diferencia principal": "Grabador centrado en la detección"
          },
          {
            App: "[ZoneMinder](/es/power-local-llm/zoneminder-review)",
            Plataformas: "Linux",
            "Precio / licencia": "Gratis / GPL-2.0",
            "Diferencia principal": "Grabador Linux veterano"
          },
          {
            App: "[Viseron](/es/power-local-llm/viseron-review)",
            Plataformas: "Docker (Linux)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Grabador por componentes"
          }
        ],
        note: "Descripciones breves tomadas de nuestras reseñas."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona en una placa pequeña?",
            a: "El README cita Linux en ARM, x86 y MIPS con 256 MB de RAM como mínimo, y 1 GB o más con detección."
          },
          {
            q: "¿Es gratis?",
            a: "El software autoalojado es GPL-3.0; también hay licencias comerciales y un servicio en la nube de pago."
          },
          {
            q: "¿Funciona con Home Assistant?",
            a: "Sí, según el README, con un complemento y descubrimiento por MQTT."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "lightNVR te encaja si quieres un grabador ligero en hardware modesto y configuras tú la detección. Si la detección de objetos es lo principal, compáralo antes con Frigate."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/opensensor/lightNVR#readme): funciones, instalación y requisitos, leído el 1 de enero de 2027.",
          "[Archivo Compose](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml): servicios y puertos por defecto.",
          "Documentación de [instalación](https://github.com/opensensor/lightNVR/blob/main/docs/INSTALLATION.md) y [solución de problemas](https://github.com/opensensor/lightNVR/blob/main/docs/TROUBLESHOOTING.md).",
          "[Motores de detección](https://github.com/opensensor/lightNVR/blob/main/docs/DETECTION_ENGINES.md) y [opciones de compilación](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md).",
          "[lightnvr.com](https://lightnvr.com): planes y región, leído el 1 de enero de 2027.",
          "[Versiones](https://github.com/opensensor/lightNVR/releases): versión 0.52.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Frigate](/es/power-local-llm/frigate-review) — un grabador pensado para la detección.",
          "[ZoneMinder](/es/power-local-llm/zoneminder-review) — un grabador Linux veterano.",
          "[Viseron](/es/power-local-llm/viseron-review) — otro grabador autoalojado.",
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
    title: "Análise do lightNVR: gravador para placas de 256 MB",
    seoTitle: "Análise do lightNVR: gravador para placas de 256 MB",
    intro: "O [lightNVR](https://lightnvr.com) é um gravador da OpenSensor Engineering para câmeras RTSP e ONVIF. A versão mais recente é a 0.52.0, de 25 de dezembro de 2026, e o repositório tinha commits em 30 de dezembro de 2026. Esta análise se baseia no site e no repositório, lidos em 1º de janeiro de 2027.",
    metaDescription: "O lightNVR grava câmeras IP no seu próprio disco e roda em placas Linux a partir de 256 MB de RAM, segundo o README. Docker, detecção e login.",
    twitterDescription: "Análise do lightNVR: um gravador de câmeras pequeno e aberto que, segundo o projeto, vai de uma placa de 256 MB a um servidor.",
    audience: "Donos de câmeras IP que querem um gravador leve em um pequeno computador Linux.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lightnvr review",
    targetKeywords: [
      "lightnvr review",
      "lightnvr",
      "lightnvr docker",
      "lightnvr raspberry pi",
      "lightnvr detecção de objetos",
      "lightnvr home assistant",
      "alternativa lightnvr"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "ARM",
      "x86"
    ],
    leadAnswerBlock: "**O [lightNVR](https://lightnvr.com) foi feito para ser pequeno: segundo o projeto, roda de uma placa de 256 MB a um servidor e grava suas câmeras IP no seu próprio disco, sem conta na nuvem.** A detecção de objetos é adicionada com um modelo ou serviço detector, e a documentação recomenda 1 GB de RAM ou mais.",
    quickAnswerTop: {
      pt: {
        question: "O lightNVR detecta objetos sem configuração extra?",
        answer: "Não com o arquivo Compose padrão sozinho: você adiciona um modelo para o motor SOD embutido ou um serviço como light-object-detect ou DOODS2. A gravação continua leve: 256 MB de RAM são considerados suficientes para poucos fluxos sem detecção.",
        bullets: [
          "Licença: GPL-3.0.",
          "Detecção: reserve 1 GB de RAM ou mais.",
          "Câmeras H.264 e H.265 via RTSP ou ONVIF.",
          "A auto-hospedagem não exige conta na nuvem."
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
        label: "Antes de instalar o lightNVR",
        anchor: "before-you-install"
      },
      {
        label: "O que é o lightNVR?",
        anchor: "what-is-lightnvr"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Primeiros passos com o lightNVR",
        anchor: "getting-started"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "IA local e recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e segurança",
        anchor: "privacy"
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
            text: "O lightNVR é um gravador auto-hospedado para câmeras IP com gravação contínua, agendada ou por evento, zonas de detecção e interface web."
          },
          {
            type: "plain-terms",
            text: "Ele salva o vídeo das câmeras na sua máquina e permite ver e procurar pelo navegador."
          }
        ],
        items: [
          "Versão 0.52.0, de 25 de dezembro de 2026; GPL-3.0.",
          "Grava em MP4 com retenção e arquivo opcional em S3 ou NFS.",
          "Detecção pelo mecanismo SOD embutido ou por detector externo.",
          "Complemento para Home Assistant e MQTT."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não executou o lightNVR; a análise se baseia em material publicado, portanto não avalia estabilidade, carga nem precisão de detecção."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o lightNVR",
        content: "**Planeje a detecção e o primeiro acesso antes de ligar as câmeras.**",
        items: [
          "**Detecção:** o Compose padrão não traz detector; adicione um se quiser avisos sobre pessoas ou carros.",
          "**Acesso:** o padrão é `admin` / `admin` e o servidor web escuta em todas as interfaces; troque antes que a porta fique acessível.",
          "**Portas:** o arquivo Compose padrão publica 8080 (web), 8554 (RTSP) e 8555 (WebRTC); mantenha-as em uma rede confiável.",
          "**Sistema:** para Debian 13, Raspberry Pi OS e Ubuntu o projeto indica o contêiner; os pacotes publicados são para Debian sid.",
          "**Serviço hospedado:** o lightnvr.com também vende hospedagem em nuvem e lista o plano Starter a um ritmo de US$ 25 por mês com 14 dias de teste. Os preços no Brasil podem variar bastante devido a impostos de importação."
        ]
      },
      overview: {
        id: "what-is-lightnvr",
        title: "O que é o lightNVR?",
        content: [
          "**Você adiciona câmeras por RTSP ou ONVIF, escolhe quando gravar e assiste ao vivo por WebRTC ou HLS.** A gravação pode ser contínua, agendada, por movimento ou por detecção, com buffer antes do evento.",
          "Ele também lê placas, tem perfis com autenticação em dois fatores e oferece API REST."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Docker Compose é o caminho documentado mais rápido.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[lightnvr.com](https://lightnvr.com)"
          },
          {
            "Opção": "Docker",
            "Como obter": "[Arquivo Compose](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml) e `docker compose up -d`, porta 8080"
          },
          {
            "Opção": "Home Assistant",
            "Como obter": "[Repositório do complemento](https://github.com/opensensor/lightnvr-hassio-addons)"
          },
          {
            "Opção": "Pacotes",
            "Como obter": "[Versões](https://github.com/opensensor/lightNVR/releases) com pacotes para Debian sid"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/opensensor/lightNVR)"
          }
        ],
        note: "Há imagens para amd64, arm64 e armv7. A compilação a partir do código também é documentada."
      },
      setup: {
        id: "getting-started",
        title: "Primeiros passos com o lightNVR",
        content: "**Com Docker Compose a interface web fica pronta rápido; depois proteja-a e adicione uma câmera.**",
        numberedItems: [
          "Crie uma pasta e baixe o arquivo Compose: `curl -LO https://raw.githubusercontent.com/opensensor/lightNVR/main/docker-compose.yml`.",
          "Inicie com `docker compose up -d` e abra `http://<host>:8080`.",
          "Entre e troque a senha padrão `admin` / `admin`, ou defina `password` em `lightnvr.ini` antes da primeira inicialização.",
          "Adicione uma câmera por descoberta ONVIF ou URL RTSP e confirme a gravação.",
          "Defina a retenção e, se quiser alertas, adicione zonas e um motor de detecção."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**O mínimo é Linux em ARM, x86 ou MIPS (kernel 4.4 ou posterior) com 256 MB de RAM.**",
        columns: [
          "Configuração",
          "Memória, segundo a doc."
        ],
        rows: [
          {
            "Configuração": "Contêiner sem fluxos",
            "Memória, segundo a doc.": "Cerca de 75 MB"
          },
          {
            "Configuração": "Poucos fluxos, só gravação",
            "Memória, segundo a doc.": "256 MB dão conta"
          },
          {
            "Configuração": "Detecção de objetos",
            "Memória, segundo a doc.": "1 GB ou mais"
          },
          {
            "Configuração": "Muitos fluxos com detecção",
            "Memória, segundo a doc.": "2 GB ou mais"
          }
        ],
        note: "São números do próprio projeto; recomenda-se um sistema de 64 bits."
      },
      features: {
        id: "key-features",
        title: "IA local e recursos",
        content: [
          "**Segundo o projeto, a detecção roda no seu hardware ou no serviço detector que você escolher.**"
        ],
        items: [
          "**Gravação.** Arquivos MP4 com regras de retenção e arquivo em S3 ou NFS.",
          "**Ao vivo.** WebRTC ou HLS via go2rtc.",
          "**Detecção.** Zonas poligonais com classes e limites por zona.",
          "**Mecanismos.** SOD embutido para aparelhos pequenos, ou light-object-detect e DOODS2 como serviços.",
          "**Integração.** MQTT e descoberta no Home Assistant."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**O README descreve estas tarefas do dia a dia.**",
        items: [
          "Rever imagens em uma linha do tempo, com até 16 câmeras no mesmo relógio na visão Investigation.",
          "Pesquisar leituras de placas.",
          "Enviar eventos ao Home Assistant via MQTT.",
          "Exportar clipes avulsos ou várias câmeras juntas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Os guias de instalação e solução de problemas apontam estes.**",
        items: [
          "Montar um volume sobre `/var/lib/lightnvr` em vez de `/var/lib/lightnvr/data`: a página fica em branco.",
          "Não definir `external_ip` em `[go2rtc]` quando o WebRTC não conecta.",
          "Editar `password` em `lightnvr.ini` depois que a conta admin existe: não tem efeito.",
          "Rodar detecção a partir de swap em uma placa pequena."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e segurança",
        content: [
          "**A auto-hospedagem não exige conta na nuvem, e as gravações ficam onde você as armazena.** O envio de falhas via Sentry vem desativado nas [opções de compilação](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md). O serviço de nuvem separado é da OpenSensor Engineering LLC, e o lightnvr.com indica Nova York, Estados Unidos, como região."
        ],
        callouts: [
          {
            type: "note",
            text: "Gravação por câmeras e leitura de placas são regulamentadas em muitos lugares; verifique as regras que se aplicam a você. Isto não é aconselhamento jurídico."
          }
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
            "Principal diferença": "Gravador centrado em detecção"
          },
          {
            App: "[ZoneMinder](/pt/power-local-llm/zoneminder-review)",
            Plataformas: "Linux",
            "Preço / licença": "Grátis / GPL-2.0",
            "Principal diferença": "Gravador Linux tradicional"
          },
          {
            App: "[Viseron](/pt/power-local-llm/viseron-review)",
            Plataformas: "Docker (Linux)",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Gravador em componentes"
          }
        ],
        note: "Descrições curtas das nossas próprias análises."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Roda em uma placa pequena?",
            a: "O README cita Linux em ARM, x86 e MIPS com mínimo de 256 MB de RAM, e 1 GB ou mais com detecção."
          },
          {
            q: "É grátis?",
            a: "O software auto-hospedado é GPL-3.0; há também licenças comerciais e um serviço em nuvem pago."
          },
          {
            q: "Funciona com o Home Assistant?",
            a: "Sim, segundo o README, por complemento e descoberta via MQTT."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O lightNVR serve para quem quer um gravador enxuto em hardware modesto e configura a detecção por conta própria. Se detectar objetos for o principal, compare antes com o Frigate."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/opensensor/lightNVR#readme): recursos, instalação e requisitos, lido em 1º de janeiro de 2027.",
          "[Arquivo Compose](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml): serviços e portas padrão.",
          "Guias de [instalação](https://github.com/opensensor/lightNVR/blob/main/docs/INSTALLATION.md) e [solução de problemas](https://github.com/opensensor/lightNVR/blob/main/docs/TROUBLESHOOTING.md).",
          "[Motores de detecção](https://github.com/opensensor/lightNVR/blob/main/docs/DETECTION_ENGINES.md) e [opções de compilação](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md).",
          "[lightnvr.com](https://lightnvr.com): planos e região, lido em 1º de janeiro de 2027.",
          "[Versões](https://github.com/opensensor/lightNVR/releases): versão 0.52.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Frigate](/pt/power-local-llm/frigate-review) — um gravador focado em detecção.",
          "[ZoneMinder](/pt/power-local-llm/zoneminder-review) — um gravador Linux tradicional.",
          "[Viseron](/pt/power-local-llm/viseron-review) — outro gravador auto-hospedado.",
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
    title: "lightNVRレビュー：256MBから動くカメラ録画ソフト",
    seoTitle: "lightNVRレビュー：256MBから動くカメラ録画ソフト",
    intro: "[lightNVR](https://lightnvr.com)は、OpenSensor EngineeringによるRTSPおよびONVIFカメラ向けの録画ソフトです。最新版は2026年12月25日公開の0.52.0で、リポジトリには2026年12月30日にもコミットがありました。本レビューは2027年1月1日に確認した公式サイトとリポジトリに基づきます。",
    metaDescription: "lightNVRはIPカメラの映像を自分のディスクに録画します。READMEによると256MBのRAMを持つLinuxボードから動作。Docker導入、検出、初回ログインを解説。",
    twitterDescription: "lightNVRレビュー：プロジェクトによると256MBのボードからサーバーまで動く、小型のオープンソース録画ソフト。",
    audience: "小型のLinux機で軽い録画環境を作りたいIPカメラ利用者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lightnvr レビュー",
    targetKeywords: [
      "lightnvr レビュー",
      "lightnvr 使い方",
      "lightnvr docker",
      "lightnvr ラズパイ",
      "lightnvr 物体検出",
      "lightnvr home assistant",
      "lightnvr 代替"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "ARM",
      "x86"
    ],
    leadAnswerBlock: "**[lightNVR](https://lightnvr.com)は小ささを重視しています。プロジェクトによると、256MBの組み込みボードからサーバーまで動作し、クラウドアカウントなしでIPカメラの映像を自分のディスクに録画します。** 物体検出はモデルか検出サービスで追加し、ドキュメントは1GB以上のRAMを勧めています。",
    quickAnswerTop: {
      ja: {
        question: "lightNVRは追加設定なしで物体を検出しますか？",
        answer: "標準のComposeファイルだけでは検出しません。内蔵SODエンジン用のモデルか、light-object-detectやDOODS2などの検出サービスを追加します。録画自体は軽く、検出なしで少数のストリームなら256MBのRAMで実用とされています。",
        bullets: [
          "ライセンス：GPL-3.0。",
          "検出にはRAM 1GB以上を見込みます。",
          "RTSPまたはONVIFのH.264/H.265カメラに対応。",
          "自前運用にクラウドアカウントは不要です。"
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
        label: "lightNVRを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "lightNVRとは？",
        anchor: "what-is-lightnvr"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "lightNVRの始め方",
        anchor: "getting-started"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "ローカルAIと機能",
        anchor: "key-features"
      },
      {
        label: "活用例",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れと安全性",
        anchor: "privacy"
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
            text: "lightNVRは常時・スケジュール・イベント録画、検出ゾーン、Web画面を備えた自己ホスト型のIPカメラ録画ソフトです。"
          },
          {
            type: "plain-terms",
            text: "カメラ映像を手元の機器に保存し、ブラウザで見たり探したりできます。"
          }
        ],
        items: [
          "0.52.0版(2026年12月25日)、GPL-3.0。",
          "保存期間の設定とS3/NFSへの保管に対応するMP4録画。",
          "内蔵SODエンジンか外部の検出器で物体検出。",
          "Home AssistantアドオンとMQTTに対応。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはlightNVRを実行していません。公開資料に基づくため、安定性、負荷、検出精度は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "lightNVRを導入する前に",
        content: "**カメラをつなぐ前に、検出の構成と初回ログインを決めておきましょう。**",
        items: [
          "**検出:** 標準のComposeには検出器がありません。人や車の通知が必要なら追加してください。",
          "**ログイン:** 初期値は `admin` / `admin` で、Webサーバーは全インターフェースで待ち受けます。ポートを公開する前に変更してください。",
          "**ポート：**標準のComposeファイルは8080（Web）、8554（RTSP）、8555（WebRTC）を公開します。信頼できるネットワーク内に置いてください。",
          "**対応OS:** Debian 13、Raspberry Pi OS、Ubuntuはコンテナの利用が案内されており、配布パッケージはDebian sid向けです。",
          "**ホスト型サービス:** lightnvr.comはクラウドホスティングも販売し、Starterプランを月25ドルの料率(14日間試用)と掲載しています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
        ]
      },
      overview: {
        id: "what-is-lightnvr",
        title: "lightNVRとは？",
        content: [
          "**RTSPかONVIFでカメラを登録し、録画条件を決めて、WebRTCかHLSでライブ視聴します。** 常時、スケジュール、動体、検出をきっかけに録画でき、イベント前の映像も残せます。",
          "ナンバー読み取り、二要素認証つきのユーザー権限、REST APIもあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**文書化されている最短の方法はDocker Composeです。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手先": "[lightnvr.com](https://lightnvr.com)"
          },
          {
            "項目": "Docker",
            "入手先": "[Composeファイル](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml)と `docker compose up -d`、ポート8080"
          },
          {
            "項目": "Home Assistant",
            "入手先": "[アドオンのリポジトリ](https://github.com/opensensor/lightnvr-hassio-addons)"
          },
          {
            "項目": "パッケージ",
            "入手先": "[リリース](https://github.com/opensensor/lightNVR/releases)にDebian sid向けパッケージ"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub](https://github.com/opensensor/lightNVR)"
          }
        ],
        note: "amd64、arm64、armv7のイメージがあります。ソースからのビルドも案内されています。"
      },
      setup: {
        id: "getting-started",
        title: "lightNVRの始め方",
        content: "**Docker ComposeでWeb画面を立ち上げ、保護してからカメラを追加します。**",
        numberedItems: [
          "フォルダーを作り、Composeファイルを取得します：`curl -LO https://raw.githubusercontent.com/opensensor/lightNVR/main/docker-compose.yml`。",
          "`docker compose up -d`で起動し、`http://<host>:8080`を開きます。",
          "ログインして初期値の`admin` / `admin`を変更するか、初回起動前に`lightnvr.ini`の`password`を設定します。",
          "ONVIF検出かRTSP URLでカメラを追加し、録画されることを確認します。",
          "保存期間を設定し、通知が必要なら検出ゾーンとエンジンを追加します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "必要なハードウェア",
        content: "**最低条件はARM、x86、MIPS上のLinux（カーネル4.4以降）と256MBのRAMです。**",
        columns: [
          "構成",
          "ドキュメントのメモリ目安"
        ],
        rows: [
          {
            "構成": "ストリームなしのコンテナー",
            "ドキュメントのメモリ目安": "約75MB"
          },
          {
            "構成": "少数ストリームで録画のみ",
            "ドキュメントのメモリ目安": "256MBで実用可"
          },
          {
            "構成": "物体検出あり",
            "ドキュメントのメモリ目安": "1GB以上"
          },
          {
            "構成": "多数ストリームで検出",
            "ドキュメントのメモリ目安": "2GB以上"
          }
        ],
        note: "プロジェクト自身の数値です。64ビット環境が推奨されています。"
      },
      features: {
        id: "key-features",
        title: "ローカルAIと機能",
        content: [
          "**プロジェクトによると、検出は自分のハードウェアか、選んだ検出サービスで実行されます。**"
        ],
        items: [
          "**録画。** MP4保存、保存ルール、S3/NFSへの保管。",
          "**ライブ。** go2rtcによるWebRTCまたはHLS。",
          "**検出。** ゾーンごとにクラスとしきい値を指定できる多角形ゾーン。",
          "**エンジン。** 小型機向けの内蔵SOD、またはlight-object-detectやDOODS2を別サービスで利用。",
          "**連携。** MQTTとHome Assistantの自動検出。"
        ]
      },
      usage: {
        id: "usage",
        title: "活用例",
        content: "**READMEには次の日常的な使い方が挙げられています。**",
        items: [
          "タイムラインで映像を確認。Investigation画面では最大16台を同じ時計で見られます。",
          "読み取ったナンバープレートを検索。",
          "MQTT検出でHome Assistantにイベントを送信。",
          "クリップ単体や複数カメラをまとめて書き出し。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        content: "**インストールとトラブル対応の文書で指摘されている点です。**",
        items: [
          "`/var/lib/lightnvr/data`ではなく`/var/lib/lightnvr`にボリュームを重ねると、画面が真っ白になります。",
          "WebRTCが接続できないのに`[go2rtc]`の`external_ip`を設定しない。",
          "管理者アカウント作成後に`lightnvr.ini`の`password`を編集しても反映されません。",
          "小型ボードでスワップに頼って検出を動かす。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れと安全性",
        content: [
          "**自前運用にクラウドアカウントは不要で、録画は保存先に残ります。** Sentryによるクラッシュ報告は[ビルドオプション](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md)で初期状態はオフです。別サービスのクラウドはOpenSensor Engineering LLCが運営し、lightnvr.comはリージョンを米国ニューヨークとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "カメラ撮影やナンバープレート読み取りは多くの地域で規制されています。適用されるルールを確認してください。法的助言ではありません。"
          }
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
            "主な違い": "検出を中心にした録画ソフト"
          },
          {
            "アプリ": "[ZoneMinder](/ja/power-local-llm/zoneminder-review)",
            "対応プラットフォーム": "Linux",
            "価格・ライセンス": "無料 / GPL-2.0",
            "主な違い": "歴史のあるLinux向け録画ソフト"
          },
          {
            "アプリ": "[Viseron](/ja/power-local-llm/viseron-review)",
            "対応プラットフォーム": "Docker (Linux)",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "部品を組み合わせる録画ソフト"
          }
        ],
        note: "当サイトの各レビューにもとづく短い説明です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "小型ボードで動きますか?",
            a: "READMEはARM、x86、MIPSのLinuxで最低256 MB、検出を使う場合は1 GB以上としています。"
          },
          {
            q: "無料ですか?",
            a: "自己ホスト版はGPL-3.0です。商用ライセンスと有料のクラウドサービスもあります。"
          },
          {
            q: "Home Assistantと連携できますか?",
            a: "READMEによれば、アドオンとMQTTの自動検出で連携できます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "控えめな機器で軽い録画環境を作り、検出は自分で設定できる人に向きます。物体検出が主目的なら、まずFrigateと比べてください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[README](https://github.com/opensensor/lightNVR#readme)：機能、導入、要件（2027年1月1日確認）。",
          "[Composeファイル](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml)：標準サービスとポート。",
          "[インストール](https://github.com/opensensor/lightNVR/blob/main/docs/INSTALLATION.md)と[トラブル対応](https://github.com/opensensor/lightNVR/blob/main/docs/TROUBLESHOOTING.md)の文書。",
          "[検出エンジン](https://github.com/opensensor/lightNVR/blob/main/docs/DETECTION_ENGINES.md)と[ビルドオプション](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md)。",
          "[lightnvr.com](https://lightnvr.com)：クラウドの料金とリージョン（2027年1月1日確認）。",
          "[リリース](https://github.com/opensensor/lightNVR/releases)：バージョン0.52.0。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Frigate](/ja/power-local-llm/frigate-review) — 検出を中心にした録画ソフト。",
          "[ZoneMinder](/ja/power-local-llm/zoneminder-review) — 歴史のあるLinux向け録画ソフト。",
          "[Viseron](/ja/power-local-llm/viseron-review) — 別の自己ホスト型録画ソフト。",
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
    title: "lightNVR评测解读：256MB开发板即可录像",
    seoTitle: "lightNVR评测解读：256MB开发板即可录像",
    intro: "[lightNVR](https://lightnvr.com) 是 OpenSensor Engineering 面向 RTSP 和 ONVIF 摄像头的录像软件。最新版本为 2026年12月25日发布的 0.52.0，仓库在 2026年12月30日仍有提交。本文依据 2027年1月1日查阅的官网和代码仓库撰写。",
    metaDescription: "lightNVR 把网络摄像头录像存到自己的硬盘。README 称内存 256MB 起的 Linux 开发板即可运行。本文介绍 Docker 部署、检测引擎与首次登录。",
    twitterDescription: "lightNVR 解读：一款小巧的开源录像软件，项目称从 256MB 开发板到服务器都能运行。",
    audience: "想在小型 Linux 设备上搭建轻量录像环境的 IP 摄像头用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lightnvr 评测",
    targetKeywords: [
      "lightnvr 评测",
      "lightnvr 使用",
      "lightnvr docker",
      "lightnvr 树莓派",
      "lightnvr 物体检测",
      "lightnvr home assistant",
      "lightnvr 替代"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "ARM",
      "x86"
    ],
    leadAnswerBlock: "**[lightNVR](https://lightnvr.com) 以小巧为目标：项目称它从 256MB 的嵌入式开发板到服务器都能运行，无需云账号即可把网络摄像头录像存到自己的硬盘。** 物体检测需另加模型或检测服务，文档建议为此配备 1GB 以上内存。",
    quickAnswerTop: {
      zh: {
        question: "lightNVR 开箱就能检测物体吗？",
        answer: "仅用默认 Compose 文件不行：需要为内置 SOD 引擎添加模型，或接入 light-object-detect、DOODS2 等检测服务。录像本身很轻量，不做检测的少量视频流用 256MB 内存即可。",
        bullets: [
          "许可证：GPL-3.0。",
          "做检测请预留 1GB 以上内存。",
          "支持 RTSP 或 ONVIF 的 H.264、H.265 摄像头。",
          "自托管无需云账号。"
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
        label: "安装 lightNVR 之前",
        anchor: "before-you-install"
      },
      {
        label: "lightNVR 是什么？",
        anchor: "what-is-lightnvr"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "lightNVR 上手步骤",
        anchor: "getting-started"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "本地 AI 与功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与安全",
        anchor: "privacy"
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
            text: "lightNVR 是自托管的 IP 摄像头录像软件,提供连续、定时和事件录像、检测区域和网页界面。"
          },
          {
            type: "plain-terms",
            text: "它把摄像头画面保存在你的设备上,可在浏览器中观看和查找。"
          }
        ],
        items: [
          "0.52.0 版,2026年12月25日;GPL-3.0。",
          "以 MP4 录像,支持保留规则和可选的 S3/NFS 归档。",
          "通过内置 SOD 引擎或外部检测器进行检测。",
          "提供 Home Assistant 插件和 MQTT。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未运行过 lightNVR；本文基于公开资料，因此未评估稳定性、负载和检测准确度。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 lightNVR 之前",
        content: "**接摄像头之前,先规划好检测方式和首次登录。**",
        items: [
          "**检测:** 默认 Compose 文件不含检测器,需要人员或车辆提醒时要自行添加。",
          "**登录:** 默认账号为 `admin` / `admin`,且网页服务监听所有接口;端口可访问前请改掉。",
          "**端口：**默认 Compose 文件对外发布 8080（网页）、8554（RTSP）和 8555（WebRTC），请只在可信网络中开放。",
          "**系统:** Debian 13、Raspberry Pi OS 和 Ubuntu 用户被引导使用容器;发布的软件包面向 Debian sid。",
          "**托管服务:** lightnvr.com 也销售云托管,标示 Starter 套餐按每月 25 美元计,有 14 天试用。"
        ]
      },
      overview: {
        id: "what-is-lightnvr",
        title: "lightNVR 是什么？",
        content: [
          "**通过 RTSP 或 ONVIF 添加摄像头,选择录像时机,用 WebRTC 或 HLS 观看实时画面。** 可连续、定时、按移动或按检测录像,并保留事件前的片段。",
          "它还能识别车牌,支持带双因素认证的用户角色,并提供 REST API。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**文档中最快的方式是 Docker Compose。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "官网",
            "获取方式": "[lightnvr.com](https://lightnvr.com)"
          },
          {
            "项目": "Docker",
            "获取方式": "[Compose 文件](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml),执行 `docker compose up -d`,端口 8080"
          },
          {
            "项目": "Home Assistant",
            "获取方式": "[插件仓库](https://github.com/opensensor/lightnvr-hassio-addons)"
          },
          {
            "项目": "软件包",
            "获取方式": "[发布页](https://github.com/opensensor/lightNVR/releases)提供 Debian sid 软件包"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/opensensor/lightNVR)"
          }
        ],
        note: "镜像支持 amd64、arm64 和 armv7,也有源码编译说明。"
      },
      setup: {
        id: "getting-started",
        title: "lightNVR 上手步骤",
        content: "**用 Docker Compose 很快就能打开网页界面，随后做好防护并添加摄像头。**",
        numberedItems: [
          "新建文件夹并下载 Compose 文件：`curl -LO https://raw.githubusercontent.com/opensensor/lightNVR/main/docker-compose.yml`。",
          "运行 `docker compose up -d`，打开 `http://<host>:8080`。",
          "登录后替换默认的 `admin` / `admin`，或在首次启动前于 `lightnvr.ini` 中设置 `password`。",
          "通过 ONVIF 发现或 RTSP 地址添加摄像头，并确认已在录像。",
          "设置保留策略；如需提醒，再添加检测区域和引擎。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**最低要求：ARM、x86 或 MIPS 上的 Linux（内核 4.4 及以上）和 256MB 内存。**",
        columns: [
          "使用场景",
          "文档给出的内存"
        ],
        rows: [
          {
            "使用场景": "无视频流的容器",
            "文档给出的内存": "约 75MB"
          },
          {
            "使用场景": "少量视频流，仅录像",
            "文档给出的内存": "256MB 可用"
          },
          {
            "使用场景": "物体检测",
            "文档给出的内存": "1GB 以上"
          },
          {
            "使用场景": "多路视频流并检测",
            "文档给出的内存": "2GB 以上"
          }
        ],
        note: "以上为项目自己给出的数字，建议使用 64 位系统。"
      },
      features: {
        id: "key-features",
        title: "本地 AI 与功能",
        content: [
          "**据项目介绍，检测在你自己的硬件上或你选择的检测服务上运行。**"
        ],
        items: [
          "**录像。** MP4 文件、保留规则,可归档到 S3 或 NFS。",
          "**实时画面。** 经 go2rtc 提供 WebRTC 或 HLS。",
          "**检测。** 多边形区域,每个区域单独设类别和阈值。",
          "**引擎。** 适合小设备的内置 SOD,或以服务运行的 light-object-detect、DOODS2。",
          "**集成。** MQTT 与 Home Assistant 自动发现。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**README 列出了以下常见用途。**",
        items: [
          "在时间轴上回看录像，Investigation 视图可让最多 16 路摄像头对齐同一时钟。",
          "搜索识别到的车牌。",
          "通过 MQTT 发现把事件发送给 Home Assistant。",
          "导出单段片段或多路摄像头画面。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**安装与故障排除文档指出了这些问题。**",
        items: [
          "把卷挂载到 `/var/lib/lightnvr` 而不是 `/var/lib/lightnvr/data`，页面会空白。",
          "WebRTC 无法连接时未设置 `[go2rtc]` 下的 `external_ip`。",
          "管理员账户已存在后修改 `lightnvr.ini` 中的 `password`，不会生效。",
          "在小型开发板上靠交换分区运行检测。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与安全",
        content: [
          "**自托管无需云账号，录像保存在你指定的位置。** [编译选项](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md)中，Sentry 崩溃上报默认关闭。独立的云服务由 OpenSensor Engineering LLC 运营，lightnvr.com 列出的区域为美国纽约。"
        ],
        callouts: [
          {
            type: "note",
            text: "摄像头录像和车牌识别在许多地区受监管，请核对适用的规定。本文不构成法律建议。"
          }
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
            "主要区别": "以检测为核心的录像软件"
          },
          {
            "应用": "[ZoneMinder](/zh/power-local-llm/zoneminder-review)",
            "支持平台": "Linux",
            "价格 / 许可证": "免费 / GPL-2.0",
            "主要区别": "历史较长的 Linux 录像软件"
          },
          {
            "应用": "[Viseron](/zh/power-local-llm/viseron-review)",
            "支持平台": "Docker (Linux)",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "按组件配置的录像软件"
          }
        ],
        note: "简短描述来自本站各自的评测解读。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "小型开发板能运行吗?",
            a: "README 称支持 ARM、x86、MIPS 上的 Linux,内存最低 256 MB,启用检测建议 1 GB 以上。"
          },
          {
            q: "是免费的吗?",
            a: "自托管软件为 GPL-3.0;另有商业授权和付费云服务。"
          },
          {
            q: "能和 Home Assistant 配合吗?",
            a: "可以。据 README,通过插件和 MQTT 自动发现接入。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想在普通硬件上运行轻量录像软件,并愿意自己配置检测,lightNVR 合适。若主要目的是物体检测,请先对比 Frigate。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[README](https://github.com/opensensor/lightNVR#readme)：功能、安装与要求，查阅于 2027年1月1日。",
          "[Compose 文件](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml)：默认服务与端口。",
          "[安装](https://github.com/opensensor/lightNVR/blob/main/docs/INSTALLATION.md)和[故障排除](https://github.com/opensensor/lightNVR/blob/main/docs/TROUBLESHOOTING.md)文档。",
          "[检测引擎](https://github.com/opensensor/lightNVR/blob/main/docs/DETECTION_ENGINES.md)与[编译选项](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md)。",
          "[lightnvr.com](https://lightnvr.com)：云套餐与区域，查阅于 2027年1月1日。",
          "[版本发布](https://github.com/opensensor/lightNVR/releases)：0.52.0。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Frigate](/zh/power-local-llm/frigate-review) — 以检测为核心的录像软件。",
          "[ZoneMinder](/zh/power-local-llm/zoneminder-review) — 历史较长的 Linux 录像软件。",
          "[Viseron](/zh/power-local-llm/viseron-review) — 另一款自托管录像软件。",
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
    title: "مراجعة lightNVR: مسجل كاميرات بذاكرة 256 MB",
    seoTitle: "مراجعة lightNVR: مسجل كاميرات بذاكرة 256 MB",
    intro: "[lightNVR](https://lightnvr.com) برنامج تسجيل من OpenSensor Engineering لكاميرات RTSP وONVIF. أحدث إصدار هو 0.52.0 بتاريخ 25 ديسمبر 2026، وشهد المستودع تعديلات في 30 ديسمبر 2026. تستند هذه المراجعة إلى الموقع والمستودع، وقد قُرئا في 1 يناير 2027.",
    metaDescription: "يسجل lightNVR كاميرات IP على قرصك ويعمل على لوحات Linux بذاكرة تبدأ من 256 MB بحسب README. إعداد Docker ومحركات الكشف وأول تسجيل دخول.",
    twitterDescription: "مراجعة lightNVR: مسجل كاميرات صغير مفتوح المصدر يعمل بحسب المشروع من لوحة 256 MB إلى خادم.",
    audience: "أصحاب كاميرات IP الذين يريدون مسجلاً خفيفاً على حاسوب Linux صغير.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة lightnvr",
    targetKeywords: [
      "مراجعة lightnvr",
      "lightnvr",
      "lightnvr docker",
      "lightnvr raspberry pi",
      "lightnvr كشف الأجسام",
      "lightnvr home assistant",
      "بديل lightnvr"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "ARM",
      "x86"
    ],
    leadAnswerBlock: "**صُمم [lightNVR](https://lightnvr.com) ليكون صغيرًا: يقول المشروع إنه يعمل من لوحة مدمجة بذاكرة 256 MB إلى خادم، ويسجل كاميرات IP على قرصك دون حساب سحابي.** يُضاف كشف الأجسام بنموذج أو خدمة كشف، وتنصح الوثائق بذاكرة 1 GB أو أكثر له.",
    quickAnswerTop: {
      ar: {
        question: "هل يكشف lightNVR الأجسام دون إعداد إضافي؟",
        answer: "ليس بملف Compose الافتراضي وحده: تضيف نموذجًا لمحرك SOD المدمج أو خدمة كشف مثل light-object-detect أو DOODS2. أما التسجيل نفسه فخفيف، إذ تُعد 256 MB كافية لعدد قليل من البثوث دون كشف.",
        bullets: [
          "الترخيص: GPL-3.0.",
          "للكشف خطط لذاكرة 1 GB أو أكثر.",
          "كاميرات H.264 وH.265 عبر RTSP أو ONVIF.",
          "لا يلزم حساب سحابي للاستضافة الذاتية."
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
        label: "قبل تثبيت lightNVR",
        anchor: "before-you-install"
      },
      {
        label: "ما هو lightNVR؟",
        anchor: "what-is-lightnvr"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "البدء مع lightNVR",
        anchor: "getting-started"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "الذكاء الاصطناعي المحلي والميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والأمان",
        anchor: "privacy"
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
            text: "lightNVR مسجل تستضيفه بنفسك لكاميرات IP مع تسجيل مستمر أو مجدول أو عند الأحداث، ومناطق كشف وواجهة ويب."
          },
          {
            type: "plain-terms",
            text: "يحفظ فيديو الكاميرات على جهازك ويتيح مشاهدته والبحث فيه من المتصفح."
          }
        ],
        items: [
          "الإصدار 0.52.0 بتاريخ 25 ديسمبر 2026؛ GPL-3.0.",
          "تسجيل MP4 مع قواعد احتفاظ وأرشفة اختيارية إلى S3 أو NFS.",
          "الكشف بمحرك SOD المدمج أو بكاشف خارجي.",
          "إضافة Home Assistant ودعم MQTT."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يشغّل PromptQuorum برنامج lightNVR؛ تستند المراجعة إلى مواد منشورة، لذا لا تقيّم الثبات ولا الحمل ولا دقة الكشف."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت lightNVR",
        content: "**خطط للكشف ولأول تسجيل دخول قبل توصيل الكاميرات.**",
        items: [
          "**الكشف:** ملف Compose الافتراضي لا يتضمن كاشفاً؛ أضف واحداً إن أردت تنبيهات عن الأشخاص أو السيارات.",
          "**الدخول:** الافتراضي `admin` / `admin` وخادم الويب يستمع على كل الواجهات؛ غيّره قبل أن يصبح المنفذ متاحاً.",
          "**المنافذ:** ينشر ملف Compose الافتراضي المنافذ 8080 (الويب) و8554 (RTSP) و8555 (WebRTC)؛ أبقها في شبكة موثوقة.",
          "**النظام:** يوجه المشروع مستخدمي Debian 13 وRaspberry Pi OS وUbuntu إلى الحاوية؛ أما الحزم المنشورة فلإصدار Debian sid.",
          "**خدمة مستضافة:** يبيع lightnvr.com أيضاً استضافة سحابية ويعرض خطة Starter بمعدل 25$ شهرياً مع تجربة 14 يوماً."
        ]
      },
      overview: {
        id: "what-is-lightnvr",
        title: "ما هو lightNVR؟",
        content: [
          "**تضيف الكاميرات عبر RTSP أو ONVIF وتحدد وقت التسجيل وتشاهد مباشرة عبر WebRTC أو HLS.** التسجيل مستمر أو مجدول أو عند الحركة أو الكشف، مع حفظ لحظات قبل الحدث.",
          "كما يقرأ لوحات السيارات ويدعم أدواراً للمستخدمين مع تحقق بخطوتين وواجهة REST."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**Docker Compose هو أسرع طريقة موثقة.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[lightnvr.com](https://lightnvr.com)"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول عليه": "[ملف Compose](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml) ثم `docker compose up -d` على المنفذ 8080"
          },
          {
            "الخيار": "Home Assistant",
            "طريقة الحصول عليه": "[مستودع الإضافة](https://github.com/opensensor/lightnvr-hassio-addons)"
          },
          {
            "الخيار": "الحزم",
            "طريقة الحصول عليه": "[الإصدارات](https://github.com/opensensor/lightNVR/releases) مع حزم Debian sid"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/opensensor/lightNVR)"
          }
        ],
        note: "الصور منشورة لمعماريات amd64 وarm64 وarmv7، والبناء من المصدر موثق أيضاً."
      },
      setup: {
        id: "getting-started",
        title: "البدء مع lightNVR",
        content: "**مع Docker Compose تظهر واجهة الويب سريعًا، ثم أمّنها وأضف كاميرا.**",
        numberedItems: [
          "أنشئ مجلدًا ونزّل ملف Compose: `curl -LO https://raw.githubusercontent.com/opensensor/lightNVR/main/docker-compose.yml`.",
          "شغّله بالأمر `docker compose up -d` وافتح `http://<host>:8080`.",
          "سجّل الدخول وغيّر كلمة المرور الافتراضية `admin` / `admin`، أو اضبط `password` في `lightnvr.ini` قبل أول تشغيل.",
          "أضف كاميرا باكتشاف ONVIF أو عنوان RTSP وتأكد من التسجيل.",
          "حدد سياسة الاحتفاظ، ثم أضف مناطق كشف ومحركًا إن أردت التنبيهات."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**الحد الأدنى: Linux على ARM أو x86 أو MIPS (نواة 4.4 أو أحدث) مع ذاكرة 256 MB.**",
        columns: [
          "الإعداد",
          "الذاكرة بحسب الوثائق"
        ],
        rows: [
          {
            "الإعداد": "حاوية دون بثوث",
            "الذاكرة بحسب الوثائق": "نحو 75 MB"
          },
          {
            "الإعداد": "بثوث قليلة، تسجيل فقط",
            "الذاكرة بحسب الوثائق": "256 MB كافية"
          },
          {
            "الإعداد": "كشف الأجسام",
            "الذاكرة بحسب الوثائق": "1 GB أو أكثر"
          },
          {
            "الإعداد": "بثوث كثيرة مع الكشف",
            "الذاكرة بحسب الوثائق": "2 GB فأكثر"
          }
        ],
        note: "هذه أرقام المشروع نفسه، ويُنصح بنظام 64 بت."
      },
      features: {
        id: "key-features",
        title: "الذكاء الاصطناعي المحلي والميزات",
        content: [
          "**بحسب المشروع، يجري الكشف على عتادك أو على خدمة الكشف التي تختارها.**"
        ],
        items: [
          "**التسجيل.** ملفات MP4 مع قواعد احتفاظ وأرشفة إلى S3 أو NFS.",
          "**البث المباشر.** WebRTC أو HLS عبر go2rtc.",
          "**الكشف.** مناطق مضلعة بفئات وعتبات لكل منطقة.",
          "**المحركات.** SOD مدمج للأجهزة الصغيرة، أو light-object-detect وDOODS2 كخدمات.",
          "**التكامل.** MQTT واكتشاف Home Assistant."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة الاستخدام",
        content: "**يصف ملف README هذه المهام اليومية.**",
        items: [
          "مراجعة التسجيلات على خط زمني، وحتى 16 كاميرا على ساعة واحدة في عرض Investigation.",
          "البحث في قراءات لوحات السيارات.",
          "إرسال الأحداث إلى Home Assistant عبر اكتشاف MQTT.",
          "تصدير مقاطع منفردة أو عدة كاميرات معًا."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**تشير إليها وثائق التثبيت وحل المشكلات.**",
        items: [
          "تركيب وحدة تخزين فوق `/var/lib/lightnvr` بدل `/var/lib/lightnvr/data` يترك الصفحة فارغة.",
          "عدم ضبط `external_ip` ضمن `[go2rtc]` عندما لا يتصل WebRTC.",
          "تعديل `password` في `lightnvr.ini` بعد إنشاء حساب المسؤول لا يؤثر.",
          "تشغيل الكشف من ملف التبديل على لوحة صغيرة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والأمان",
        content: [
          "**لا تتطلب الاستضافة الذاتية حسابًا سحابيًا، وتبقى التسجيلات حيث تخزنها.** إرسال تقارير الأعطال عبر Sentry معطل افتراضيًا في [خيارات البناء](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md). وتشغّل OpenSensor Engineering LLC الخدمة السحابية المنفصلة، ويذكر lightnvr.com أن منطقتها نيويورك بالولايات المتحدة."
        ],
        callouts: [
          {
            type: "note",
            text: "تخضع التسجيلات بالكاميرات وقراءة لوحات السيارات للتنظيم في أماكن كثيرة، فتحقق من القواعد المطبقة عليك. هذا ليس استشارة قانونية."
          }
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
            "الفرق الأساسي": "مسجل يتمحور حول الكشف"
          },
          {
            "التطبيق": "[ZoneMinder](/ar/power-local-llm/zoneminder-review)",
            "المنصات": "Linux",
            "السعر / الترخيص": "مجاني / GPL-2.0",
            "الفرق الأساسي": "مسجل Linux قديم ومعروف"
          },
          {
            "التطبيق": "[Viseron](/ar/power-local-llm/viseron-review)",
            "المنصات": "Docker (Linux)",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مسجل من مكونات"
          }
        ],
        note: "أوصاف موجزة من مراجعاتنا."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل على لوحة صغيرة؟",
            a: "يذكر README نظام Linux على ARM وx86 وMIPS بحد أدنى 256 MB، و1 GB أو أكثر مع الكشف."
          },
          {
            q: "هل هو مجاني؟",
            a: "البرنامج المستضاف ذاتياً برخصة GPL-3.0، وتوجد أيضاً تراخيص تجارية وخدمة سحابية مدفوعة."
          },
          {
            q: "هل يعمل مع Home Assistant؟",
            a: "نعم وفق README، عبر إضافة واكتشاف MQTT."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسبك lightNVR إن أردت مسجلاً خفيفاً على عتاد متواضع وكنت مستعداً لإعداد الكشف بنفسك. وإن كان كشف الأجسام هو الهدف الرئيسي فقارنه أولاً بـFrigate."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/opensensor/lightNVR#readme): المزايا والتثبيت والمتطلبات، قُرئ في 1 يناير 2027.",
          "[ملف Compose](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml): الخدمات والمنافذ الافتراضية.",
          "وثائق [التثبيت](https://github.com/opensensor/lightNVR/blob/main/docs/INSTALLATION.md) و[حل المشكلات](https://github.com/opensensor/lightNVR/blob/main/docs/TROUBLESHOOTING.md).",
          "[محركات الكشف](https://github.com/opensensor/lightNVR/blob/main/docs/DETECTION_ENGINES.md) و[خيارات البناء](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md).",
          "[lightnvr.com](https://lightnvr.com): الخطط السحابية والمنطقة، قُرئ في 1 يناير 2027.",
          "[الإصدارات](https://github.com/opensensor/lightNVR/releases): الإصدار 0.52.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Frigate](/ar/power-local-llm/frigate-review) — مسجل مبني حول الكشف.",
          "[ZoneMinder](/ar/power-local-llm/zoneminder-review) — مسجل Linux معروف.",
          "[Viseron](/ar/power-local-llm/viseron-review) — مسجل آخر تستضيفه بنفسك.",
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
    title: "lightNVR 리뷰: 256 MB 보드용 카메라 녹화기",
    seoTitle: "lightNVR 리뷰: 256 MB 보드용 카메라 녹화기",
    intro: "[lightNVR](https://lightnvr.com)는 OpenSensor Engineering이 만든 RTSP·ONVIF 카메라용 녹화 소프트웨어입니다. 최신 버전은 2026년 12월 25일의 0.52.0이며, 저장소에는 2026년 12월 30일에도 커밋이 있었습니다. 이 리뷰는 2027년 1월 1일에 확인한 웹사이트와 저장소를 바탕으로 합니다.",
    metaDescription: "lightNVR는 IP 카메라 영상을 내 디스크에 녹화합니다. README에 따르면 RAM 256 MB Linux 보드부터 작동합니다. Docker 설치, 감지, 첫 로그인 안내.",
    twitterDescription: "lightNVR 리뷰: 프로젝트에 따르면 256 MB 보드부터 서버까지 작동하는 작은 오픈 소스 녹화 소프트웨어.",
    audience: "작은 Linux 컴퓨터에 가벼운 녹화 환경을 만들려는 IP 카메라 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lightnvr 리뷰",
    targetKeywords: [
      "lightnvr 리뷰",
      "lightnvr 사용법",
      "lightnvr docker",
      "lightnvr 라즈베리파이",
      "lightnvr 객체 감지",
      "lightnvr home assistant",
      "lightnvr 대안"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "ARM",
      "x86"
    ],
    leadAnswerBlock: "**[lightNVR](https://lightnvr.com)는 작게 만든 것이 강점입니다. 프로젝트에 따르면 256 MB 임베디드 보드부터 서버까지 작동하며, 클라우드 계정 없이 IP 카메라 영상을 내 디스크에 녹화합니다.** 객체 감지는 모델이나 감지 서비스로 추가하며, 문서는 1 GB 이상의 RAM을 권합니다.",
    quickAnswerTop: {
      ko: {
        question: "lightNVR는 추가 설정 없이 객체를 감지합니까?",
        answer: "기본 Compose 파일만으로는 감지하지 않습니다. 내장 SOD 엔진용 모델이나 light-object-detect, DOODS2 같은 감지 서비스를 추가해야 합니다. 녹화 자체는 가벼워, 감지 없이 스트림이 몇 개라면 256 MB RAM으로도 가능하다고 합니다.",
        bullets: [
          "라이선스: GPL-3.0.",
          "감지에는 RAM 1 GB 이상을 준비하십시오.",
          "RTSP 또는 ONVIF의 H.264·H.265 카메라를 지원합니다.",
          "자체 호스팅에 클라우드 계정이 필요 없습니다."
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
        label: "lightNVR 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "lightNVR(이)란?",
        anchor: "what-is-lightnvr"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "lightNVR 시작하기",
        anchor: "getting-started"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 AI와 기능",
        anchor: "key-features"
      },
      {
        label: "활용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 보안",
        anchor: "privacy"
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
            text: "lightNVR는 상시·예약·이벤트 녹화, 감지 구역, 웹 화면을 갖춘 자체 호스팅 IP 카메라 녹화 소프트웨어입니다."
          },
          {
            type: "plain-terms",
            text: "카메라 영상을 내 장비에 저장하고 브라우저에서 보고 찾을 수 있게 합니다."
          }
        ],
        items: [
          "0.52.0 버전, 2026년 12월 25일; GPL-3.0.",
          "보관 규칙과 선택적 S3·NFS 보관을 갖춘 MP4 녹화.",
          "내장 SOD 엔진 또는 외부 감지기 사용.",
          "Home Assistant 애드온과 MQTT."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 lightNVR를 실행하지 않았습니다. 공개 자료에 기반하므로 안정성, 부하, 감지 정확도는 평가하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "lightNVR 설치 전에",
        content: "**카메라를 연결하기 전에 감지 방식과 첫 로그인을 정하십시오.**",
        items: [
          "**감지:** 기본 Compose 파일에는 감지기가 없습니다. 사람이나 차량 알림이 필요하면 추가하십시오.",
          "**로그인:** 기본값은 `admin` / `admin`이고 웹 서버는 모든 인터페이스에서 수신합니다. 포트가 노출되기 전에 바꾸십시오.",
          "**포트:** 기본 Compose 파일은 8080(웹), 8554(RTSP), 8555(WebRTC)를 공개합니다. 신뢰할 수 있는 네트워크에 두십시오.",
          "**시스템:** Debian 13, Raspberry Pi OS, Ubuntu 사용자는 컨테이너를 안내받으며 배포 패키지는 Debian sid용입니다.",
          "**호스팅 서비스:** lightnvr.com은 클라우드 호스팅도 판매하며 Starter 요금제를 월 25달러 요율, 14일 체험으로 표시합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
        ]
      },
      overview: {
        id: "what-is-lightnvr",
        title: "lightNVR(이)란?",
        content: [
          "**RTSP나 ONVIF로 카메라를 추가하고 녹화 시점을 정한 뒤 WebRTC나 HLS로 실시간 시청합니다.** 상시, 예약, 움직임, 감지 기준으로 녹화하며 이벤트 직전 영상도 남깁니다.",
          "번호판 판독, 2단계 인증을 포함한 사용자 권한, REST API도 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**문서에 나온 가장 빠른 방법은 Docker Compose입니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[lightnvr.com](https://lightnvr.com)"
          },
          {
            "항목": "Docker",
            "받는 방법": "[Compose 파일](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml) 후 `docker compose up -d`, 포트 8080"
          },
          {
            "항목": "Home Assistant",
            "받는 방법": "[애드온 저장소](https://github.com/opensensor/lightnvr-hassio-addons)"
          },
          {
            "항목": "패키지",
            "받는 방법": "[릴리스](https://github.com/opensensor/lightNVR/releases)의 Debian sid 패키지"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/opensensor/lightNVR)"
          }
        ],
        note: "amd64, arm64, armv7 이미지가 제공되며 소스 빌드 방법도 문서에 있습니다."
      },
      setup: {
        id: "getting-started",
        title: "lightNVR 시작하기",
        content: "**Docker Compose로 웹 화면을 빠르게 띄운 뒤, 보호하고 카메라를 추가합니다.**",
        numberedItems: [
          "폴더를 만들고 Compose 파일을 내려받습니다: `curl -LO https://raw.githubusercontent.com/opensensor/lightNVR/main/docker-compose.yml`.",
          "`docker compose up -d`로 시작하고 `http://<host>:8080`을 엽니다.",
          "로그인해 기본값 `admin` / `admin`을 바꾸거나, 첫 실행 전에 `lightnvr.ini`의 `password`를 설정합니다.",
          "ONVIF 검색이나 RTSP 주소로 카메라를 추가하고 녹화를 확인합니다.",
          "보관 정책을 정하고, 알림이 필요하면 감지 영역과 엔진을 추가합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**최소 사양은 ARM, x86, MIPS의 Linux(커널 4.4 이상)와 RAM 256 MB입니다.**",
        columns: [
          "구성",
          "문서의 메모리 안내"
        ],
        rows: [
          {
            "구성": "스트림 없는 컨테이너",
            "문서의 메모리 안내": "약 75 MB"
          },
          {
            "구성": "스트림 몇 개, 녹화만",
            "문서의 메모리 안내": "256 MB로 가능"
          },
          {
            "구성": "객체 감지",
            "문서의 메모리 안내": "1 GB 이상"
          },
          {
            "구성": "다수 스트림 감지",
            "문서의 메모리 안내": "2 GB 이상"
          }
        ],
        note: "프로젝트가 제시한 수치이며, 64비트 시스템을 권장합니다."
      },
      features: {
        id: "key-features",
        title: "로컬 AI와 기능",
        content: [
          "**프로젝트에 따르면 감지는 사용자의 하드웨어나 선택한 감지 서비스에서 실행됩니다.**"
        ],
        items: [
          "**녹화.** MP4 파일, 보관 규칙, S3·NFS 보관.",
          "**실시간 화면.** go2rtc를 통한 WebRTC 또는 HLS.",
          "**감지.** 구역별 클래스와 임계값을 지정하는 다각형 구역.",
          "**엔진.** 소형 장치용 내장 SOD 또는 서비스로 실행하는 light-object-detect, DOODS2.",
          "**연동.** MQTT와 Home Assistant 자동 검색."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예",
        content: "**README는 다음 같은 일상 용도를 설명합니다.**",
        items: [
          "타임라인에서 영상을 확인하고, Investigation 화면에서 최대 16대를 같은 시계로 봅니다.",
          "판독한 번호판을 검색합니다.",
          "MQTT 검색으로 Home Assistant에 이벤트를 보냅니다.",
          "클립 하나 또는 여러 카메라를 함께 내보냅니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: "**설치 및 문제 해결 문서가 짚는 내용입니다.**",
        items: [
          "`/var/lib/lightnvr/data`가 아닌 `/var/lib/lightnvr`에 볼륨을 마운트하면 화면이 비게 됩니다.",
          "WebRTC가 연결되지 않는데 `[go2rtc]`의 `external_ip`를 설정하지 않는 것.",
          "관리자 계정이 생긴 뒤 `lightnvr.ini`의 `password`를 고쳐도 적용되지 않습니다.",
          "작은 보드에서 스왑에 의존해 감지를 실행하는 것."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 보안",
        content: [
          "**자체 호스팅에는 클라우드 계정이 필요 없고, 녹화는 저장한 곳에 남습니다.** Sentry를 통한 충돌 보고는 [빌드 옵션](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md)에서 기본적으로 꺼져 있습니다. 별도의 클라우드 서비스는 OpenSensor Engineering LLC가 운영하며, lightnvr.com은 지역을 미국 뉴욕으로 안내합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "카메라 녹화와 번호판 판독은 여러 지역에서 규제됩니다. 적용되는 규정을 확인하십시오. 법률 자문이 아닙니다."
          }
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
            "주요 차이": "감지 중심의 녹화 소프트웨어"
          },
          {
            "앱": "[ZoneMinder](/ko/power-local-llm/zoneminder-review)",
            "지원 플랫폼": "Linux",
            "가격 / 라이선스": "무료 / GPL-2.0",
            "주요 차이": "오래된 Linux 녹화 소프트웨어"
          },
          {
            "앱": "[Viseron](/ko/power-local-llm/viseron-review)",
            "지원 플랫폼": "Docker (Linux)",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "구성 요소 방식 녹화 소프트웨어"
          }
        ],
        note: "각 리뷰에서 가져온 짧은 설명입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "작은 보드에서도 동작합니까?",
            a: "README는 ARM, x86, MIPS의 Linux에서 최소 256 MB, 감지를 쓰면 1 GB 이상을 안내합니다."
          },
          {
            q: "무료입니까?",
            a: "자체 호스팅 소프트웨어는 GPL-3.0이며 상용 라이선스와 유료 클라우드 서비스도 있습니다."
          },
          {
            q: "Home Assistant와 연동됩니까?",
            a: "README에 따르면 애드온과 MQTT 자동 검색으로 연동됩니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "보통 사양의 장비에서 가벼운 녹화 환경을 원하고 감지를 직접 설정할 수 있다면 맞습니다. 객체 감지가 주목적이라면 먼저 Frigate와 비교하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/opensensor/lightNVR#readme): 기능, 설치, 요구 사항(2027년 1월 1일 확인).",
          "[Compose 파일](https://github.com/opensensor/lightNVR/blob/main/docker-compose.yml): 기본 서비스와 포트.",
          "[설치](https://github.com/opensensor/lightNVR/blob/main/docs/INSTALLATION.md) 및 [문제 해결](https://github.com/opensensor/lightNVR/blob/main/docs/TROUBLESHOOTING.md) 문서.",
          "[감지 엔진](https://github.com/opensensor/lightNVR/blob/main/docs/DETECTION_ENGINES.md)과 [빌드 옵션](https://github.com/opensensor/lightNVR/blob/main/docs/BUILD.md).",
          "[lightnvr.com](https://lightnvr.com): 클라우드 요금과 지역(2027년 1월 1일 확인).",
          "[릴리스](https://github.com/opensensor/lightNVR/releases): 버전 0.52.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Frigate](/ko/power-local-llm/frigate-review) — 감지를 중심에 둔 녹화 소프트웨어.",
          "[ZoneMinder](/ko/power-local-llm/zoneminder-review) — 오래된 Linux 녹화 소프트웨어.",
          "[Viseron](/ko/power-local-llm/viseron-review) — 또 다른 자체 호스팅 녹화 소프트웨어.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
