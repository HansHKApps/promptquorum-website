// OpenNVR Review. Slug: opennvr-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/open-nvr/open-nvr (README, docs/apps, DOCKER_QUICKSTART, WHAT_OPENNVR_SENDS, LICENSING, releases, commits).
// opennvr.org is linked only: its robots.txt bars automated Anthropic agents, so no fact here comes from it.
// Fact file: docs/name-search-facts/opennvr.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://github.com/open-nvr/open-nvr",
    nugget: {
      angle: "camera recorder with AI apps on your own hardware",
      fact: "OpenNVR records IP cameras on your own hardware and adds AI apps from a catalog, with the default detector running on a plain CPU.",
      sourceUrl: "https://github.com/open-nvr/open-nvr#readme",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "OpenNVR Review: AGPL Camera Recorder With AI Apps",
    seoTitle: "OpenNVR Review: AGPL Camera Recorder With AI Apps",
    intro: "[OpenNVR](https://opennvr.org) is a network video recorder for IP cameras with a catalog of add-on AI apps. Release 0.1.14 of 25 December 2026 made an Apache-2.0 detector the default and fixed seven security advisories, and the repository had commits on 1 January 2027. This review rests on the project’s GitHub repository, read on 1 January 2027.",
    metaDescription: "OpenNVR records IP cameras on your own hardware and adds AI apps from a catalog; the default detector runs on a CPU. Setup, licences and privacy.",
    twitterDescription: "OpenNVR records IP cameras on your own hardware and adds AI apps from a catalog; the default detector runs on a CPU. Setup, licences and privacy.",
    audience: "People who want to run their own camera recorder with add-on AI apps.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opennvr review",
    targetKeywords: [
      "opennvr review",
      "opennvr",
      "opennvr docker",
      "opennvr raspberry pi",
      "opennvr home assistant",
      "opennvr license",
      "opennvr alternative"
    ],
    current_models_mentioned: [
      "YOLOX-tiny",
      "granite4:micro"
    ],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "Intel",
      "Qualcomm"
    ],
    leadAnswerBlock: "**[OpenNVR](https://opennvr.org) records your IP cameras on your own hardware and adds AI apps from a catalog, with the default detector running on a plain CPU.** The core is open source under AGPL-3.0; some first-party apps in the catalog are [paid and closed](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md).",
    quickAnswerTop: {
      en: {
        question: "Is OpenNVR free?",
        answer: "The recorder core and the published examples are open source, free under AGPL-3.0. Some first-party apps need a licence after a trial. The strength of the project is that AI apps from its catalog run on the same box that records.",
        bullets: [
          "Core licence: AGPL-3.0.",
          "Installs with Docker.",
          "Default detector runs on CPU.",
          "Anonymous install count is on by default."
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
        label: "Before You Install OpenNVR",
        anchor: "before-you-install"
      },
      {
        label: "What Is OpenNVR?",
        anchor: "what-is-opennvr"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up OpenNVR",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Local AI and Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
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
            text: "OpenNVR is a self-hosted video recorder that records and streams IP cameras and runs AI detection apps on your own hardware."
          },
          {
            type: "plain-terms",
            text: "It is a camera recorder you can extend with small apps, for example to read plates or ask questions about your cameras."
          }
        ],
        items: [
          "Version 0.1.14, 25 December 2026.",
          "ONVIF and RTSP cameras, webcams and an Android phone as camera.",
          "AI apps through an adapter contract; local-only settings by default.",
          "Some first-party apps are licensed and closed source."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on published material; PromptQuorum has not hands-on tested OpenNVR."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install OpenNVR",
        content: "**Check which apps you need are open, and switch off the install count if you do not want it.**",
        items: [
          "**Paid apps:** the README names Attendly, Guard Scan Compliance, Stockwise, Storewise and the Remote sites plugin as software whose source is not published, licensed with trials.",
          "**Install count:** on by default for new installs; it sends a random ID, version and platform with the update check, and `INSTALL_COUNT=off` turns it off.",
          "**Memory:** the Docker guide recommends 8 GB RAM and says 4 GB will work.",
          "**Age:** the repository was created in 2026 and the version number is below 1.0, so expect changes."
        ]
      },
      overview: {
        id: "what-is-opennvr",
        title: "What Is OpenNVR?",
        content: [
          "**OpenNVR records and streams cameras, then passes video to AI through a common adapter contract.** The repository ships example apps for plates, faces, alerts and a camera agent you can talk to.",
          "The camera agent uses a local language model through Ollama by default, or another OpenAI-compatible endpoint."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Install with Docker and the project’s start script.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[opennvr.org](https://opennvr.org)"
          },
          {
            Option: "Install",
            "How to get it": "[README quick start](https://github.com/open-nvr/open-nvr#readme): clone, then `./start.sh` or `.\\start.ps1`"
          },
          {
            Option: "Home Assistant",
            "How to get it": "MQTT discovery, or [hass-opennvr](https://github.com/open-nvr/hass-opennvr) through HACS"
          },
          {
            Option: "Phone as camera",
            "How to get it": "[OpenNVR Cam](https://play.google.com/store/apps/details?id=org.opennvr.cam) on Google Play"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/open-nvr/open-nvr)"
          }
        ],
        note: "A setup wizard with a one-time token follows. The server uses a self-signed certificate at first."
      },
      setup: {
        id: "setup",
        title: "How to Set Up OpenNVR",
        content: [
          "**The order follows the README quick start; the first run takes 8 to 15 minutes, mostly downloading images.**"
        ],
        numberedItems: [
          "Install Docker; on Linux the installer offers to do it for you.",
          "Run `git clone https://github.com/open-nvr/open-nvr.git && cd open-nvr`, then `./start.sh` (Windows: `.\\start.ps1`).",
          "Answer the wizard; pressing Enter accepts the defaults.",
          "Open the printed address, accept the self-signed certificate and paste the one-time setup token.",
          "Add a camera; the README says detection overlays appear within about 30 seconds."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "**Software:** Docker Engine 24 or newer with Compose v2, or Docker Desktop, on x86-64 or ARM64.",
          "**Memory:** 8 GB RAM recommended; the Docker guide says 4 GB works but the first detector start is tight. In Docker Desktop give it at least 4 CPUs and 6 GB, or 8 GB with the bundled agent model.",
          "**Disk:** about 10 GB free for OpenNVR plus recordings; 1080p H.264 recorded around the clock is roughly 25 GB per camera per week."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Detector:** YOLOX-tiny (Apache-2.0) on the CPU by default.",
          "**Camera agent:** a local language model through Ollama, `granite4:micro` by default; the project suggests `qwen2.5:0.5b` on a box with little memory.",
          "**Other endpoints:** any OpenAI-compatible server can be the agent’s model; cloud routes stay blocked until an operator allows them."
        ]
      },
      features: {
        id: "key-features",
        title: "Local AI and Features",
        content: [
          "**These points are the project’s own descriptions.**"
        ],
        items: [
          "**Detection.** A YOLOX-tiny detector runs on CPU by default since 0.1.14.",
          "**Hardware.** Flavours for Intel and Qualcomm chips; an NVIDIA flavour is listed as next.",
          "**Small boards.** The README lists Raspberry Pi 4 or 5 with 4 GB for recording and basic detection.",
          "**Apps.** An app catalog, plus an Apache-2.0 SDK to write your own."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Ask your cameras.** Run `examples/camera-agent/quickstart.sh --chat` and ask, for example, whether a red truck came by the dock.",
          "**Add an app.** Open App Catalog in the sidebar, pick one, choose its cameras and approve what it asks for.",
          "**Home Assistant.** Cameras, zones and apps appear as devices through MQTT discovery."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Image pull fails on ARM or Apple Silicon.** The Docker guide says old adapter tags are amd64 only; use adapter tag 0.1.3 or later.",
          "**Core refuses to boot.** Starting Compose by hand with placeholder secrets stops it; run the secret generator first.",
          "**High CPU load.** The README says the cause is almost always video decoding: use the camera’s substream and check `DETECT_FPS`.",
          "**Upgrading without a backup.** Back up the database first; 0.1.14 changes some security behaviour, so read its release notes."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Security",
        content: [
          "**Two default settings, `DEPLOYMENT_MODE=offline` and `AI_SOVEREIGNTY=local_only`, block cloud routes and non-local models until an operator allows them, according to the README.** Separately, new installs report an anonymous [install count](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) unless you switch it off or run air-gapped."
        ],
        callouts: [
          {
            type: "note",
            text: "Face recognition, attendance tracking and plate reading are regulated in many places; check the law before using them on people. This is not legal advice."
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
            App: "[ClearCam](/power-local-llm/clearcam-review)",
            Platforms: "Mac, Linux, iOS, Android",
            "Price / license": "Freemium / GPL-3.0",
            "Key difference": "Camera AI app with paid remote viewing"
          }
        ],
        note: "Short descriptions from our own reviews."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need a cloud account?",
            a: "No. The README says no account, no API key and no cloud are needed to start."
          },
          {
            q: "Can I use my own AI model?",
            a: "Yes, the README describes an adapter contract for connecting other models."
          },
          {
            q: "What if a trial ends?",
            a: "It depends on the app; for Attendly the documentation says face recognition stops without a licence."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenNVR fits you if you want an open recorder that you can extend with AI apps and you are comfortable with a young project. If an app you need is one of the licensed ones, compare the terms before you plan around it."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/open-nvr/open-nvr#readme) — features, install and licence, read 25 December 2026",
          "[Stockwise documentation](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md) — licence and trial",
          "[What OpenNVR sends](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) — install count",
          "[Docker quickstart](https://github.com/open-nvr/open-nvr/blob/main/DOCKER_QUICKSTART.md) — requirements",
          "[Release 0.1.14](https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14) — current version"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Frigate](/power-local-llm/frigate-review) — a recorder built around detection.",
          "[ZoneMinder](/power-local-llm/zoneminder-review) — a long-standing Linux recorder.",
          "[ClearCam](/power-local-llm/clearcam-review) — camera detection for home use.",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "OpenNVR Review: AGPL Camera Recorder With AI Apps",
      description: "OpenNVR records IP cameras on your own hardware and adds AI apps from a catalog; the default detector runs on a CPU. Setup, licences and privacy.",
      url: "https://www.promptquorum.com/power-local-llm/opennvr-review",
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
          name: "OpenNVR"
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
        "@id": "https://www.promptquorum.com/power-local-llm/opennvr-review"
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
          name: "OpenNVR Review",
          item: "https://www.promptquorum.com/power-local-llm/opennvr-review"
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
    title: "OpenNVR Rezension: AGPL-Kamerarecorder mit KI-Apps",
    seoTitle: "OpenNVR Rezension: AGPL-Kamerarecorder mit KI-Apps",
    intro: "[OpenNVR](https://opennvr.org) ist ein Netzwerk-Videorekorder für IP-Kameras mit einem Katalog zusätzlicher KI-Apps. Version 0.1.14 vom 25. Dezember 2026 machte einen Detektor unter Apache-2.0 zum Standard und behob sieben Sicherheitsmeldungen; im Repository gab es am 1. Januar 2027 Commits. Grundlage ist das GitHub-Repository des Projekts, gelesen am 1. Januar 2027.",
    metaDescription: "OpenNVR zeichnet IP-Kameras auf eigener Hardware auf und ergänzt KI-Apps aus einem Katalog; der Standarddetektor läuft auf der CPU. Einrichtung, Lizenzen.",
    twitterDescription: "OpenNVR zeichnet IP-Kameras auf eigener Hardware auf und ergänzt KI-Apps aus einem Katalog; der Standarddetektor läuft auf der CPU. Einrichtung, Lizenzen.",
    audience: "Alle, die einen eigenen Kamerarekorder mit zusätzlichen KI-Apps betreiben wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opennvr review",
    targetKeywords: [
      "opennvr review",
      "opennvr deutsch",
      "opennvr docker",
      "opennvr raspberry pi",
      "opennvr home assistant",
      "opennvr lizenz",
      "opennvr alternative"
    ],
    current_models_mentioned: [
      "YOLOX-tiny",
      "granite4:micro"
    ],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "Intel",
      "Qualcomm"
    ],
    leadAnswerBlock: "**[OpenNVR](https://opennvr.org) zeichnet Ihre IP-Kameras auf eigener Hardware auf und ergänzt KI-Apps aus einem Katalog; der Standarddetektor läuft auf einer normalen CPU.** Der Kern ist unter AGPL-3.0 quelloffen; einige Apps des Projekts im Katalog sind [kostenpflichtig und geschlossen](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md).",
    quickAnswerTop: {
      de: {
        question: "Ist OpenNVR kostenlos?",
        answer: "Der Rekorderkern und die veröffentlichten Beispiele sind quelloffen und unter AGPL-3.0 kostenlos. Einige Apps des Projekts brauchen nach einem Test eine Lizenz. Die Stärke: KI-Apps aus dem Katalog laufen auf demselben Gerät, das aufzeichnet.",
        bullets: [
          "Lizenz des Kerns: AGPL-3.0.",
          "Installation mit Docker.",
          "Standarddetektor läuft auf der CPU.",
          "Anonyme Installationszählung ist voreingestellt aktiv."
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
        label: "Vor der Installation von OpenNVR",
        anchor: "before-you-install"
      },
      {
        label: "Was ist OpenNVR?",
        anchor: "what-is-opennvr"
      },
      {
        label: "Download und Bezug",
        anchor: "get-it"
      },
      {
        label: "OpenNVR einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Lokale KI und Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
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
            text: "OpenNVR ist ein selbst gehosteter Videorekorder, der IP-Kameras aufzeichnet, streamt und KI-Erkennungs-Apps auf eigener Hardware ausführt."
          },
          {
            type: "plain-terms",
            text: "Ein Kamerarekorder, den man mit kleinen Apps erweitert, etwa zum Lesen von Kennzeichen oder für Fragen an die Kameras."
          }
        ],
        items: [
          "Version 0.1.14 vom 25. Dezember 2026.",
          "ONVIF- und RTSP-Kameras, Webcams und ein Android-Handy als Kamera.",
          "KI-Apps über eine Adapter-Schnittstelle; voreingestellt nur lokal.",
          "Einige Apps des Projekts sind lizenzpflichtig und geschlossen."
        ],
        callouts: [
          {
            type: "note",
            text: "Beruht auf veröffentlichten Unterlagen; PromptQuorum hat OpenNVR nicht selbst ausprobiert."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von OpenNVR",
        content: "**Prüfen Sie, ob Ihre Wunsch-Apps offen sind, und schalten Sie die Installationszählung ab, wenn Sie sie nicht wollen.**",
        items: [
          "**Bezahl-Apps:** Die README nennt Attendly, Guard Scan Compliance, Stockwise, Storewise und das Plugin Remote sites als Software ohne veröffentlichten Quellcode, mit Testphasen.",
          "**Installationszählung:** Bei neuen Installationen aktiv; sie sendet mit der Update-Prüfung eine Zufalls-ID, Version und Plattform. `INSTALL_COUNT=off` schaltet sie ab.",
          "**Speicher:** Die Docker-Anleitung empfiehlt 8 GB RAM; 4 GB sollen reichen.",
          "**Reifegrad:** Das Repository entstand 2026, die Version liegt unter 1.0; rechnen Sie mit Änderungen."
        ]
      },
      overview: {
        id: "what-is-opennvr",
        title: "Was ist OpenNVR?",
        content: [
          "**OpenNVR zeichnet und streamt Kameras und gibt das Video über eine gemeinsame Adapter-Schnittstelle an KI weiter.** Das Repository enthält Beispiel-Apps für Kennzeichen, Gesichter, Alarme und einen Kamera-Agenten zum Befragen.",
          "Der Kamera-Agent nutzt standardmäßig ein lokales Sprachmodell über Ollama oder einen anderen OpenAI-kompatiblen Endpunkt."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download und Bezug",
        content: [
          "**Installiert wird mit Docker und dem Startskript des Projekts.**"
        ],
        columns: [
          "Option",
          "Bezugsweg"
        ],
        rows: [
          {
            Option: "Website",
            Bezugsweg: "[opennvr.org](https://opennvr.org)"
          },
          {
            Option: "Installation",
            Bezugsweg: "[Schnellstart in der README](https://github.com/open-nvr/open-nvr#readme): klonen, dann `./start.sh` oder `.\\start.ps1`"
          },
          {
            Option: "Home Assistant",
            Bezugsweg: "MQTT-Erkennung oder [hass-opennvr](https://github.com/open-nvr/hass-opennvr) über HACS"
          },
          {
            Option: "Handy als Kamera",
            Bezugsweg: "[OpenNVR Cam](https://play.google.com/store/apps/details?id=org.opennvr.cam) bei Google Play"
          },
          {
            Option: "Quellcode",
            Bezugsweg: "[GitHub](https://github.com/open-nvr/open-nvr)"
          }
        ],
        note: "Danach folgt ein Einrichtungsassistent mit Einmal-Token. Anfangs nutzt der Server ein selbstsigniertes Zertifikat."
      },
      setup: {
        id: "setup",
        title: "OpenNVR einrichten",
        content: [
          "**Die Reihenfolge folgt dem Schnellstart der README; der erste Start dauert 8 bis 15 Minuten, vor allem für den Download der Images.**"
        ],
        numberedItems: [
          "Installieren Sie Docker; unter Linux bietet das Skript das selbst an.",
          "Führen Sie `git clone https://github.com/open-nvr/open-nvr.git && cd open-nvr` aus, dann `./start.sh` (Windows: `.\\start.ps1`).",
          "Beantworten Sie den Assistenten; mit Enter übernehmen Sie die Vorgaben.",
          "Öffnen Sie die angezeigte Adresse, akzeptieren Sie das selbstsignierte Zertifikat und fügen Sie das einmalige Einrichtungs-Token ein.",
          "Fügen Sie eine Kamera hinzu; laut README erscheinen die Erkennungsrahmen nach etwa 30 Sekunden."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "**Software:** Docker Engine 24 oder neuer mit Compose v2 oder Docker Desktop, auf x86-64 oder ARM64.",
          "**Arbeitsspeicher:** 8 GB empfohlen; laut Docker-Anleitung gehen 4 GB, der erste Start des Detektors wird dann knapp. In Docker Desktop mindestens 4 CPUs und 6 GB zuweisen, mit dem mitgelieferten Agentenmodell 8 GB.",
          "**Speicherplatz:** etwa 10 GB frei für OpenNVR plus Aufnahmen; 1080p H.264 rund um die Uhr sind etwa 25 GB pro Kamera und Woche."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        items: [
          "**Detektor:** standardmäßig YOLOX-tiny (Apache-2.0) auf der CPU.",
          "**Kamera-Agent:** ein lokales Sprachmodell über Ollama, standardmäßig `granite4:micro`; für Geräte mit wenig Speicher nennt das Projekt `qwen2.5:0.5b`.",
          "**Andere Endpunkte:** auch ein OpenAI-kompatibler Server kann das Modell des Agenten stellen; Cloud-Wege bleiben gesperrt, bis ein Betreiber sie freigibt."
        ]
      },
      features: {
        id: "key-features",
        title: "Lokale KI und Funktionen",
        content: [
          "**Diese Punkte sind Angaben des Projekts.**"
        ],
        items: [
          "**Erkennung.** Seit 0.1.14 läuft standardmäßig ein YOLOX-tiny-Detektor auf der CPU.",
          "**Hardware.** Varianten für Intel- und Qualcomm-Chips; NVIDIA ist als nächstes gelistet.",
          "**Kleine Rechner.** Die README nennt Raspberry Pi 4 oder 5 mit 4 GB für Aufnahme und einfache Erkennung.",
          "**Apps.** Ein App-Katalog und ein Apache-2.0-SDK für eigene Apps."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Kameras befragen.** Starten Sie `examples/camera-agent/quickstart.sh --chat` und fragen Sie zum Beispiel, ob ein roter Lkw an der Rampe war.",
          "**App hinzufügen.** Öffnen Sie den App Catalog in der Seitenleiste, wählen Sie eine App, ihre Kameras und bestätigen Sie ihre Anforderungen.",
          "**Home Assistant.** Kameras, Zonen und Apps erscheinen per MQTT Discovery als Geräte."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Image-Download scheitert auf ARM oder Apple Silicon.** Laut Docker-Anleitung gibt es alte Adapter-Tags nur für amd64; verwenden Sie Adapter-Tag 0.1.3 oder neuer.",
          "**Der Kern startet nicht.** Wer Compose von Hand mit Platzhalter-Schlüsseln startet, wird blockiert; führen Sie zuerst den Schlüsselgenerator aus.",
          "**Hohe CPU-Last.** Laut README liegt es fast immer an der Videodekodierung: Nutzen Sie den Substream der Kamera und prüfen Sie `DETECT_FPS`.",
          "**Upgrade ohne Sicherung.** Sichern Sie zuerst die Datenbank; 0.1.14 ändert sicherheitsrelevantes Verhalten, lesen Sie die Release Notes."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Sicherheit",
        content: [
          "**Laut README blockieren zwei Voreinstellungen, `DEPLOYMENT_MODE=offline` und `AI_SOVEREIGNTY=local_only`, Cloud-Wege und nicht lokale Modelle, bis ein Betreiber sie freigibt.** Unabhängig davon melden neue Installationen eine anonyme [Installationszählung](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md), sofern man sie nicht abschaltet oder ohne Netz betreibt."
        ],
        callouts: [
          {
            type: "note",
            text: "Gesichtserkennung, Anwesenheitserfassung und Kennzeichenlesen sind vielerorts geregelt; prüfen Sie das Recht, bevor Sie Personen erfassen. Keine Rechtsberatung."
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
            App: "[ClearCam](/de/power-local-llm/clearcam-review)",
            Plattformen: "Mac, Linux, iOS, Android",
            "Preis / Lizenz": "Freemium / GPL-3.0",
            "Wichtigster Unterschied": "Kamera-KI mit kostenpflichtigem Fernzugriff"
          }
        ],
        note: "Kurzbeschreibungen aus unseren Rezensionen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Brauche ich ein Cloud-Konto?",
            a: "Nein. Laut README sind zum Start weder Konto noch API-Schlüssel noch Cloud nötig."
          },
          {
            q: "Kann ich ein eigenes KI-Modell nutzen?",
            a: "Ja, die README beschreibt eine Adapter-Schnittstelle für weitere Modelle."
          },
          {
            q: "Was passiert nach einem Test?",
            a: "Das hängt von der App ab; bei Attendly stoppt laut Dokumentation ohne Lizenz die Gesichtserkennung."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "OpenNVR passt, wenn Sie einen offenen, mit KI-Apps erweiterbaren Rekorder wollen und mit einem jungen Projekt leben können. Ist Ihre Wunsch-App lizenzpflichtig, prüfen Sie die Bedingungen vorab."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/open-nvr/open-nvr#readme) — Funktionen, Installation und Lizenz, gelesen am 25. Dezember 2026",
          "[Stockwise-Dokumentation](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md) — Lizenz und Test",
          "[Was OpenNVR sendet](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) — Installationszählung",
          "[Docker-Schnellstart](https://github.com/open-nvr/open-nvr/blob/main/DOCKER_QUICKSTART.md) — Anforderungen",
          "[Release 0.1.14](https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14) — aktuelle Version"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Frigate](/de/power-local-llm/frigate-review) — ein auf Erkennung ausgelegter Rekorder.",
          "[ZoneMinder](/de/power-local-llm/zoneminder-review) — ein lange etablierter Linux-Rekorder.",
          "[ClearCam](/de/power-local-llm/clearcam-review) — Kameraerkennung für zu Hause.",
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
    title: "Avis OpenNVR : enregistreur de caméras AGPL avec applis IA",
    seoTitle: "Avis OpenNVR : enregistreur de caméras AGPL avec applis IA",
    intro: "[OpenNVR](https://opennvr.org) est un enregistreur vidéo réseau pour caméras IP, avec un catalogue d’applications d’IA. La version 0.1.14 du 25 décembre 2026 a fait d’un détecteur sous Apache-2.0 le choix par défaut et corrigé sept avis de sécurité ; le dépôt a reçu des commits le 1er janvier 2027. Cet avis repose sur le dépôt GitHub du projet, lu le 1er janvier 2027.",
    metaDescription: "OpenNVR enregistre vos caméras IP sur votre matériel et ajoute des applis d’IA ; le détecteur par défaut tourne sur CPU. Installation et licences.",
    twitterDescription: "OpenNVR enregistre vos caméras IP sur votre matériel et ajoute des applis d’IA ; le détecteur par défaut tourne sur CPU. Installation et licences.",
    audience: "Ceux qui veulent faire tourner leur propre enregistreur de caméras avec des apps d'IA en plus.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opennvr review",
    targetKeywords: [
      "opennvr avis",
      "opennvr",
      "opennvr docker",
      "opennvr raspberry pi",
      "opennvr home assistant",
      "opennvr licence",
      "alternative opennvr"
    ],
    current_models_mentioned: [
      "YOLOX-tiny",
      "granite4:micro"
    ],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "Intel",
      "Qualcomm"
    ],
    leadAnswerBlock: "**[OpenNVR](https://opennvr.org) enregistre vos caméras IP sur votre propre matériel et ajoute des applications d’IA depuis un catalogue, avec un détecteur par défaut qui tourne sur un simple CPU.** Le cœur est open source sous AGPL-3.0 ; certaines applications maison du catalogue sont [payantes et fermées](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md).",
    quickAnswerTop: {
      fr: {
        question: "OpenNVR est-il gratuit ?",
        answer: "Le cœur de l’enregistreur et les exemples publiés sont open source et gratuits sous AGPL-3.0. Certaines applications maison exigent une licence après un essai. Son atout : les applications d’IA du catalogue tournent sur la machine qui enregistre.",
        bullets: [
          "Licence du cœur : AGPL-3.0.",
          "Installation avec Docker.",
          "Le détecteur par défaut tourne sur le processeur.",
          "Le comptage anonyme des installations est activé par défaut."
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
        label: "Avant d’installer OpenNVR",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que OpenNVR ?",
        anchor: "what-is-opennvr"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer OpenNVR",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "IA locale et fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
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
            text: "OpenNVR est un enregistreur auto-hébergé qui enregistre et diffuse des caméras IP et exécute des apps de détection sur votre matériel."
          },
          {
            type: "plain-terms",
            text: "Un enregistreur de caméras que l'on étend avec de petites apps, pour lire des plaques ou interroger ses caméras."
          }
        ],
        items: [
          "Version 0.1.14 du 25 décembre 2026.",
          "Caméras ONVIF et RTSP, webcams et téléphone Android comme caméra.",
          "Apps d'IA via une interface d'adaptateur ; réglages locaux par défaut.",
          "Certaines applications du projet sont sous licence et fermées."
        ],
        callouts: [
          {
            type: "note",
            text: "Basé sur des documents publiés ; PromptQuorum n’a pas essayé OpenNVR."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer OpenNVR",
        content: "**Vérifiez que les apps voulues sont ouvertes, et coupez le comptage des installations si vous n'en voulez pas.**",
        items: [
          "**Apps payantes :** le README cite Attendly, Guard Scan Compliance, Stockwise, Storewise et le greffon Remote sites comme logiciels sans code source publié, avec des essais.",
          "**Comptage :** activé pour les nouvelles installations ; il envoie avec la recherche de mise à jour un identifiant aléatoire, la version et la plateforme. `INSTALL_COUNT=off` le coupe.",
          "**Mémoire :** le guide Docker recommande 8 Go de RAM et indique que 4 Go fonctionnent.",
          "**Maturité :** le dépôt date de 2026 et la version est inférieure à 1.0 ; attendez-vous à des changements."
        ]
      },
      overview: {
        id: "what-is-opennvr",
        title: "Qu’est-ce que OpenNVR ?",
        content: [
          "**OpenNVR enregistre et diffuse les caméras, puis transmet la vidéo à l'IA par une interface d'adaptateur commune.** Le dépôt contient des exemples pour les plaques, les visages, les alertes et un agent à interroger.",
          "Cet agent utilise par défaut un modèle de langage local via Ollama, ou un autre point compatible OpenAI."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**L'installation passe par Docker et le script de démarrage du projet.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[opennvr.org](https://opennvr.org)"
          },
          {
            Option: "Installation",
            "Comment l’obtenir": "[Démarrage rapide du README](https://github.com/open-nvr/open-nvr#readme) : cloner, puis `./start.sh` ou `.\\start.ps1`"
          },
          {
            Option: "Home Assistant",
            "Comment l’obtenir": "Découverte MQTT ou [hass-opennvr](https://github.com/open-nvr/hass-opennvr) via HACS"
          },
          {
            Option: "Téléphone caméra",
            "Comment l’obtenir": "[OpenNVR Cam](https://play.google.com/store/apps/details?id=org.opennvr.cam) sur Google Play"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/open-nvr/open-nvr)"
          }
        ],
        note: "Un assistant avec jeton à usage unique suit. Le serveur utilise d'abord un certificat auto-signé."
      },
      setup: {
        id: "setup",
        title: "Installer OpenNVR",
        content: [
          "**L’ordre suit le démarrage rapide du README ; le premier lancement prend 8 à 15 minutes, surtout pour télécharger les images.**"
        ],
        numberedItems: [
          "Installez Docker ; sous Linux, le script propose de le faire.",
          "Exécutez `git clone https://github.com/open-nvr/open-nvr.git && cd open-nvr`, puis `./start.sh` (Windows : `.\\start.ps1`).",
          "Répondez à l’assistant ; Entrée accepte les valeurs par défaut.",
          "Ouvrez l’adresse affichée, acceptez le certificat autosigné et collez le jeton d’installation à usage unique.",
          "Ajoutez une caméra ; selon le README, les cadres de détection apparaissent en 30 secondes environ."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        items: [
          "**Logiciel :** Docker Engine 24 ou plus récent avec Compose v2, ou Docker Desktop, sur x86-64 ou ARM64.",
          "**Mémoire :** 8 Go recommandés ; selon le guide Docker, 4 Go suffisent mais le premier démarrage du détecteur est juste. Dans Docker Desktop, attribuez au moins 4 CPU et 6 Go, ou 8 Go avec le modèle d’agent fourni.",
          "**Disque :** environ 10 Go libres pour OpenNVR, plus les enregistrements ; du 1080p H.264 en continu représente environ 25 Go par caméra et par semaine."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        items: [
          "**Détecteur :** YOLOX-tiny (Apache-2.0) sur CPU par défaut.",
          "**Agent caméra :** un modèle de langage local via Ollama, `granite4:micro` par défaut ; le projet suggère `qwen2.5:0.5b` si la mémoire est limitée.",
          "**Autres points d’accès :** un serveur compatible OpenAI peut fournir le modèle de l’agent ; les routes cloud restent bloquées tant qu’un opérateur ne les autorise pas."
        ]
      },
      features: {
        id: "key-features",
        title: "IA locale et fonctions",
        content: [
          "**Ces points sont les descriptions du projet.**"
        ],
        items: [
          "**Détection.** Depuis la 0.1.14, un détecteur YOLOX-tiny tourne par défaut sur le processeur.",
          "**Matériel.** Variantes pour puces Intel et Qualcomm ; NVIDIA est annoncé comme suite.",
          "**Petites cartes.** Le README cite Raspberry Pi 4 ou 5 avec 4 Go pour enregistrer et détecter simplement.",
          "**Apps.** Un catalogue et un SDK Apache-2.0 pour créer les vôtres."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Interroger les caméras.** Lancez `examples/camera-agent/quickstart.sh --chat` et demandez par exemple si un camion rouge est passé au quai.",
          "**Ajouter une application.** Ouvrez App Catalog dans la barre latérale, choisissez-en une, ses caméras, puis validez ses demandes.",
          "**Home Assistant.** Caméras, zones et applications apparaissent comme appareils via MQTT Discovery."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Le téléchargement échoue sur ARM ou Apple Silicon.** Selon le guide Docker, les anciens tags d’adaptateurs sont uniquement amd64 ; utilisez le tag 0.1.3 ou plus récent.",
          "**Le cœur refuse de démarrer.** Lancer Compose à la main avec des secrets d’exemple le bloque ; générez d’abord les secrets.",
          "**Forte charge CPU.** Selon le README, la cause est presque toujours le décodage vidéo : utilisez le flux secondaire de la caméra et vérifiez `DETECT_FPS`.",
          "**Mise à jour sans sauvegarde.** Sauvegardez d’abord la base ; la 0.1.14 modifie des comportements de sécurité, lisez les notes de version."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et sécurité",
        content: [
          "**Selon le README, deux réglages par défaut, `DEPLOYMENT_MODE=offline` et `AI_SOVEREIGNTY=local_only`, bloquent le cloud et les modèles non locaux tant qu'un exploitant ne les autorise pas.** Par ailleurs, les nouvelles installations envoient un [comptage anonyme](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md), sauf désactivation ou fonctionnement isolé du réseau."
        ],
        callouts: [
          {
            type: "note",
            text: "La reconnaissance faciale, le suivi des présences et la lecture de plaques sont réglementés dans de nombreux pays ; vérifiez la loi avant de les appliquer à des personnes. Ceci n’est pas un conseil juridique."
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
            Application: "[ClearCam](/fr/power-local-llm/clearcam-review)",
            Plateformes: "Mac, Linux, iOS, Android",
            "Prix / licence": "Freemium / GPL-3.0",
            "Différence principale": "IA pour caméras avec accès distant payant"
          }
        ],
        note: "Courtes descriptions tirées de nos propres avis."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il un compte cloud ?",
            a: "Non. Selon le README, ni compte, ni clé API, ni cloud pour démarrer."
          },
          {
            q: "Puis-je utiliser mon modèle d’IA ?",
            a: "Oui, le README décrit une interface d'adaptateur pour d'autres modèles."
          },
          {
            q: "Que se passe-t-il après un essai ?",
            a: "Cela dépend de l'application ; pour Attendly, la documentation indique que la reconnaissance faciale s'arrête sans licence."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenNVR convient si vous voulez un enregistreur ouvert, extensible par des apps d'IA, et acceptez un projet jeune. Si l'app visée est sous licence, lisez ses conditions avant de compter dessus."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/open-nvr/open-nvr#readme) — fonctions, installation et licence, lu le 25 décembre 2026",
          "[Documentation Stockwise](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md) — licence et essai",
          "[Ce qu’envoie OpenNVR](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) — comptage des installations",
          "[Démarrage Docker](https://github.com/open-nvr/open-nvr/blob/main/DOCKER_QUICKSTART.md) — prérequis",
          "[Version 0.1.14](https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14) — version actuelle"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Frigate](/fr/power-local-llm/frigate-review) — un enregistreur conçu autour de la détection.",
          "[ZoneMinder](/fr/power-local-llm/zoneminder-review) — un enregistreur Linux établi.",
          "[ClearCam](/fr/power-local-llm/clearcam-review) — la détection sur caméra à domicile.",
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
    title: "Reseña de OpenNVR: grabador AGPL con apps de IA",
    seoTitle: "Reseña de OpenNVR: grabador AGPL con apps de IA",
    intro: "[OpenNVR](https://opennvr.org) es un grabador de vídeo en red para cámaras IP con un catálogo de apps de IA. La versión 0.1.14 del 25 de diciembre de 2026 puso por defecto un detector con licencia Apache-2.0 y corrigió siete avisos de seguridad; el repositorio tuvo commits el 1 de enero de 2027. Esta reseña se basa en el repositorio de GitHub del proyecto, leído el 1 de enero de 2027.",
    metaDescription: "OpenNVR graba tus cámaras IP en tu propio hardware y añade apps de IA de un catálogo; el detector por defecto funciona en CPU. Instalación y licencias.",
    twitterDescription: "OpenNVR graba tus cámaras IP en tu propio hardware y añade apps de IA de un catálogo; el detector por defecto funciona en CPU. Instalación y licencias.",
    audience: "Quienes quieren ejecutar su propio grabador de cámaras con apps de IA añadidas.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opennvr review",
    targetKeywords: [
      "opennvr opinión",
      "opennvr",
      "opennvr docker",
      "opennvr raspberry pi",
      "opennvr home assistant",
      "opennvr licencia",
      "alternativa opennvr"
    ],
    current_models_mentioned: [
      "YOLOX-tiny",
      "granite4:micro"
    ],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "Intel",
      "Qualcomm"
    ],
    leadAnswerBlock: "**[OpenNVR](https://opennvr.org) graba tus cámaras IP en tu propio hardware y añade apps de IA de un catálogo, con un detector por defecto que funciona en una CPU normal.** El núcleo es código abierto bajo AGPL-3.0; algunas apps propias del catálogo son [de pago y cerradas](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md).",
    quickAnswerTop: {
      es: {
        question: "¿OpenNVR es gratis?",
        answer: "El núcleo del grabador y los ejemplos publicados son código abierto y gratuitos bajo AGPL-3.0. Algunas apps propias requieren licencia tras una prueba. Su punto fuerte: las apps de IA del catálogo funcionan en el mismo equipo que graba.",
        bullets: [
          "Licencia del núcleo: AGPL-3.0.",
          "Se instala con Docker.",
          "El detector por defecto usa la CPU.",
          "El recuento anónimo de instalaciones viene activado."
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
        label: "Antes de instalar OpenNVR",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es OpenNVR?",
        anchor: "what-is-opennvr"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar OpenNVR",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "IA local y funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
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
            text: "OpenNVR es un grabador autoalojado que graba y emite cámaras IP y ejecuta apps de detección en tu propio hardware."
          },
          {
            type: "plain-terms",
            text: "Un grabador de cámaras que se amplía con pequeñas apps, por ejemplo para leer matrículas o preguntar a tus cámaras."
          }
        ],
        items: [
          "Versión 0.1.14, del 25 de diciembre de 2026.",
          "Cámaras ONVIF y RTSP, webcams y un móvil Android como cámara.",
          "Apps de IA mediante una interfaz de adaptadores; ajustes locales por defecto.",
          "Algunas aplicaciones propias tienen licencia y código cerrado."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en material publicado; PromptQuorum no ha probado OpenNVR."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar OpenNVR",
        content: "**Comprueba que las apps que quieres sean abiertas y desactiva el recuento de instalaciones si no lo quieres.**",
        items: [
          "**Apps de pago:** el README cita Attendly, Guard Scan Compliance, Stockwise, Storewise y el complemento Remote sites como software sin código publicado, con pruebas.",
          "**Recuento:** activado en instalaciones nuevas; envía con la búsqueda de actualizaciones un ID aleatorio, versión y plataforma. `INSTALL_COUNT=off` lo desactiva.",
          "**Memoria:** la guía de Docker recomienda 8 GB de RAM y dice que 4 GB funcionan.",
          "**Madurez:** el repositorio es de 2026 y la versión es inferior a 1.0; espera cambios."
        ]
      },
      overview: {
        id: "what-is-opennvr",
        title: "¿Qué es OpenNVR?",
        content: [
          "**OpenNVR graba y emite las cámaras y entrega el vídeo a la IA por una interfaz común de adaptadores.** El repositorio incluye ejemplos para matrículas, caras, alertas y un agente al que preguntar.",
          "Ese agente usa por defecto un modelo de lenguaje local mediante Ollama, u otro punto compatible con OpenAI."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Se instala con Docker y el script de arranque del proyecto.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[opennvr.org](https://opennvr.org)"
          },
          {
            "Opción": "Instalación",
            "Cómo obtenerlo": "[Inicio rápido del README](https://github.com/open-nvr/open-nvr#readme): clonar y ejecutar `./start.sh` o `.\\start.ps1`"
          },
          {
            "Opción": "Home Assistant",
            "Cómo obtenerlo": "Descubrimiento MQTT o [hass-opennvr](https://github.com/open-nvr/hass-opennvr) con HACS"
          },
          {
            "Opción": "Móvil como cámara",
            "Cómo obtenerlo": "[OpenNVR Cam](https://play.google.com/store/apps/details?id=org.opennvr.cam) en Google Play"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/open-nvr/open-nvr)"
          }
        ],
        note: "Después viene un asistente con un token de un solo uso. El servidor empieza con un certificado autofirmado."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar OpenNVR",
        content: [
          "**El orden sigue el inicio rápido del README; el primer arranque tarda de 8 a 15 minutos, sobre todo descargando imágenes.**"
        ],
        numberedItems: [
          "Instala Docker; en Linux el instalador se ofrece a hacerlo.",
          "Ejecuta `git clone https://github.com/open-nvr/open-nvr.git && cd open-nvr` y después `./start.sh` (Windows: `.\\start.ps1`).",
          "Responde al asistente; Intro acepta los valores por defecto.",
          "Abre la dirección mostrada, acepta el certificado autofirmado y pega el token de configuración de un solo uso.",
          "Añade una cámara; según el README, los recuadros de detección aparecen en unos 30 segundos."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Software:** Docker Engine 24 o posterior con Compose v2, o Docker Desktop, en x86-64 o ARM64.",
          "**Memoria:** 8 GB recomendados; la guía de Docker dice que 4 GB funcionan, pero el primer arranque del detector va justo. En Docker Desktop asigna al menos 4 CPU y 6 GB, u 8 GB con el modelo incluido del agente.",
          "**Disco:** unos 10 GB libres para OpenNVR más las grabaciones; 1080p H.264 las 24 horas son unos 25 GB por cámara y semana."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        items: [
          "**Detector:** YOLOX-tiny (Apache-2.0) en CPU por defecto.",
          "**Agente de cámaras:** un modelo de lenguaje local mediante Ollama, `granite4:micro` por defecto; el proyecto sugiere `qwen2.5:0.5b` en equipos con poca memoria.",
          "**Otros endpoints:** un servidor compatible con OpenAI puede servir el modelo del agente; las rutas a la nube siguen bloqueadas hasta que un operador las permita."
        ]
      },
      features: {
        id: "key-features",
        title: "IA local y funciones",
        content: [
          "**Estos puntos son descripciones del proyecto.**"
        ],
        items: [
          "**Detección.** Desde la 0.1.14, un detector YOLOX-tiny corre por defecto en la CPU.",
          "**Hardware.** Variantes para chips Intel y Qualcomm; NVIDIA figura como próxima.",
          "**Placas pequeñas.** El README cita Raspberry Pi 4 o 5 con 4 GB para grabar y detectar lo básico.",
          "**Apps.** Un catálogo y un SDK Apache-2.0 para crear las tuyas."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Pregunta a tus cámaras.** Ejecuta `examples/camera-agent/quickstart.sh --chat` y pregunta, por ejemplo, si pasó un camión rojo por el muelle.",
          "**Añade una app.** Abre App Catalog en la barra lateral, elige una y sus cámaras y aprueba lo que pide.",
          "**Home Assistant.** Las cámaras, zonas y apps aparecen como dispositivos mediante MQTT Discovery."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**La descarga de imágenes falla en ARM o Apple Silicon.** Según la guía de Docker, las etiquetas antiguas de adaptadores son solo amd64; usa la etiqueta 0.1.3 o posterior.",
          "**El núcleo no arranca.** Lanzar Compose a mano con secretos de ejemplo lo bloquea; genera antes los secretos.",
          "**Mucho uso de CPU.** Según el README, la causa casi siempre es la decodificación de vídeo: usa el flujo secundario de la cámara y revisa `DETECT_FPS`.",
          "**Actualizar sin copia.** Haz primero una copia de la base de datos; la 0.1.14 cambia comportamientos de seguridad, lee sus notas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y seguridad",
        content: [
          "**Según el README, dos ajustes por defecto, `DEPLOYMENT_MODE=offline` y `AI_SOVEREIGNTY=local_only`, bloquean la nube y los modelos no locales hasta que un operador los permita.** Aparte, las instalaciones nuevas envían un [recuento anónimo](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md), salvo que lo desactives o trabajes aislado de la red."
        ],
        callouts: [
          {
            type: "note",
            text: "El reconocimiento facial, el control de asistencia y la lectura de matrículas están regulados en muchos lugares; revisa la ley antes de usarlos con personas. Esto no es asesoramiento legal."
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
            App: "[ClearCam](/es/power-local-llm/clearcam-review)",
            Plataformas: "Mac, Linux, iOS, Android",
            "Precio / licencia": "Freemium / GPL-3.0",
            "Diferencia principal": "IA de cámaras con acceso remoto de pago"
          }
        ],
        note: "Descripciones breves de nuestras propias reseñas."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito una cuenta en la nube?",
            a: "No. Según el README no hacen falta cuenta, clave de API ni nube para empezar."
          },
          {
            q: "¿Puedo usar mi propio modelo de IA?",
            a: "Sí, el README describe una interfaz de adaptadores para otros modelos."
          },
          {
            q: "¿Qué pasa al acabar una prueba?",
            a: "Depende de la app; en Attendly la documentación dice que sin licencia se detiene el reconocimiento facial."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "OpenNVR te encaja si quieres un grabador abierto y ampliable con apps de IA y aceptas un proyecto joven. Si la app que necesitas tiene licencia, lee sus condiciones antes de contar con ella."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/open-nvr/open-nvr#readme) — funciones, instalación y licencia, leído el 25 de diciembre de 2026",
          "[Documentación de Stockwise](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md) — licencia y prueba",
          "[Qué envía OpenNVR](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) — recuento de instalaciones",
          "[Inicio con Docker](https://github.com/open-nvr/open-nvr/blob/main/DOCKER_QUICKSTART.md) — requisitos",
          "[Versión 0.1.14](https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14) — versión actual"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Frigate](/es/power-local-llm/frigate-review) — un grabador pensado para la detección.",
          "[ZoneMinder](/es/power-local-llm/zoneminder-review) — un grabador Linux veterano.",
          "[ClearCam](/es/power-local-llm/clearcam-review) — detección en cámaras para casa.",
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
    title: "Análise do OpenNVR: gravador AGPL com apps de IA",
    seoTitle: "Análise do OpenNVR: gravador AGPL com apps de IA",
    intro: "[OpenNVR](https://opennvr.org) é um gravador de vídeo em rede para câmeras IP com um catálogo de apps de IA. A versão 0.1.14, de 25 de dezembro de 2026, tornou padrão um detector sob Apache-2.0 e corrigiu sete avisos de segurança; o repositório teve commits em 1º de janeiro de 2027. Esta análise se baseia no repositório do projeto no GitHub, lido em 1º de janeiro de 2027.",
    metaDescription: "O OpenNVR grava câmeras IP no seu próprio hardware e adiciona apps de IA de um catálogo; o detector padrão roda na CPU. Instalação e licenças.",
    twitterDescription: "O OpenNVR grava câmeras IP no seu próprio hardware e adiciona apps de IA de um catálogo; o detector padrão roda na CPU. Instalação e licenças.",
    audience: "Quem quer rodar o próprio gravador de câmeras com apps de IA adicionais.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opennvr review",
    targetKeywords: [
      "opennvr review",
      "opennvr",
      "opennvr docker",
      "opennvr raspberry pi",
      "opennvr home assistant",
      "opennvr licença",
      "alternativa opennvr"
    ],
    current_models_mentioned: [
      "YOLOX-tiny",
      "granite4:micro"
    ],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "Intel",
      "Qualcomm"
    ],
    leadAnswerBlock: "**O [OpenNVR](https://opennvr.org) grava suas câmeras IP no seu próprio hardware e adiciona apps de IA de um catálogo, com um detector padrão que roda em uma CPU comum.** O núcleo é código aberto sob AGPL-3.0; alguns apps próprios do catálogo são [pagos e fechados](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md).",
    quickAnswerTop: {
      pt: {
        question: "O OpenNVR é grátis?",
        answer: "O núcleo do gravador e os exemplos publicados são de código aberto e gratuitos sob AGPL-3.0. Alguns apps próprios exigem licença após um teste. O ponto forte: os apps de IA do catálogo rodam na mesma máquina que grava.",
        bullets: [
          "Licença do núcleo: AGPL-3.0.",
          "Instalação com Docker.",
          "O detector padrão usa a CPU.",
          "A contagem anônima de instalações vem ligada."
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
        label: "Antes de instalar o OpenNVR",
        anchor: "before-you-install"
      },
      {
        label: "O que é o OpenNVR?",
        anchor: "what-is-opennvr"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o OpenNVR",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "IA local e recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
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
            text: "O OpenNVR é um gravador auto-hospedado que grava e transmite câmeras IP e roda apps de detecção no seu hardware."
          },
          {
            type: "plain-terms",
            text: "Um gravador de câmeras que se amplia com pequenos apps, para ler placas ou fazer perguntas às câmeras, por exemplo."
          }
        ],
        items: [
          "Versão 0.1.14, de 25 de dezembro de 2026.",
          "Câmeras ONVIF e RTSP, webcams e um celular Android como câmera.",
          "Apps de IA por uma interface de adaptadores; configurações locais por padrão.",
          "Alguns apps próprios têm licença e código fechado."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado em material publicado; o PromptQuorum não testou o OpenNVR."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o OpenNVR",
        content: "**Veja se os apps que você quer são abertos e desligue a contagem de instalações se não quiser enviá-la.**",
        items: [
          "**Apps pagos:** o README cita Attendly, Guard Scan Compliance, Stockwise, Storewise e o plugin Remote sites como software sem código publicado, com testes.",
          "**Contagem:** ligada em instalações novas; envia junto da busca por atualização um ID aleatório, versão e plataforma. `INSTALL_COUNT=off` desliga.",
          "**Memória:** o guia do Docker recomenda 8 GB de RAM e diz que 4 GB funcionam.",
          "**Maturidade:** o repositório é de 2026 e a versão está abaixo de 1.0; espere mudanças."
        ]
      },
      overview: {
        id: "what-is-opennvr",
        title: "O que é o OpenNVR?",
        content: [
          "**O OpenNVR grava e transmite as câmeras e entrega o vídeo à IA por uma interface comum de adaptadores.** O repositório traz exemplos para placas, rostos, alertas e um agente para perguntas.",
          "Esse agente usa por padrão um modelo de linguagem local via Ollama, ou outro ponto compatível com OpenAI."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**A instalação é feita com Docker e o script de início do projeto.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[opennvr.org](https://opennvr.org)"
          },
          {
            "Opção": "Instalação",
            "Como obter": "[Início rápido no README](https://github.com/open-nvr/open-nvr#readme): clonar e rodar `./start.sh` ou `.\\start.ps1`"
          },
          {
            "Opção": "Home Assistant",
            "Como obter": "Descoberta via MQTT ou [hass-opennvr](https://github.com/open-nvr/hass-opennvr) pelo HACS"
          },
          {
            "Opção": "Celular como câmera",
            "Como obter": "[OpenNVR Cam](https://play.google.com/store/apps/details?id=org.opennvr.cam) no Google Play"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/open-nvr/open-nvr)"
          }
        ],
        note: "Depois vem um assistente com token de uso único. O servidor começa com certificado autoassinado."
      },
      setup: {
        id: "setup",
        title: "Como instalar o OpenNVR",
        content: [
          "**A ordem segue o início rápido do README; a primeira execução leva de 8 a 15 minutos, principalmente baixando imagens.**"
        ],
        numberedItems: [
          "Instale o Docker; no Linux o instalador se oferece para fazer isso.",
          "Execute `git clone https://github.com/open-nvr/open-nvr.git && cd open-nvr` e depois `./start.sh` (Windows: `.\\start.ps1`).",
          "Responda ao assistente; Enter aceita os padrões.",
          "Abra o endereço mostrado, aceite o certificado autoassinado e cole o token de configuração de uso único.",
          "Adicione uma câmera; segundo o README, as marcações de detecção aparecem em cerca de 30 segundos."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Software:** Docker Engine 24 ou mais novo com Compose v2, ou Docker Desktop, em x86-64 ou ARM64.",
          "**Memória:** 8 GB recomendados; o guia de Docker diz que 4 GB funcionam, mas a primeira partida do detector fica apertada. No Docker Desktop, reserve pelo menos 4 CPUs e 6 GB, ou 8 GB com o modelo de agente incluído.",
          "**Disco:** cerca de 10 GB livres para o OpenNVR mais as gravações; 1080p H.264 24 horas por dia dá cerca de 25 GB por câmera por semana."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        items: [
          "**Detector:** YOLOX-tiny (Apache-2.0) na CPU por padrão.",
          "**Agente de câmeras:** um modelo de linguagem local via Ollama, `granite4:micro` por padrão; o projeto sugere `qwen2.5:0.5b` em máquinas com pouca memória.",
          "**Outros endpoints:** um servidor compatível com OpenAI pode fornecer o modelo do agente; as rotas de nuvem ficam bloqueadas até um operador liberar."
        ]
      },
      features: {
        id: "key-features",
        title: "IA local e recursos",
        content: [
          "**Estes pontos são descrições do projeto.**"
        ],
        items: [
          "**Detecção.** Desde a 0.1.14, um detector YOLOX-tiny roda por padrão na CPU.",
          "**Hardware.** Variantes para chips Intel e Qualcomm; NVIDIA aparece como próxima.",
          "**Placas pequenas.** O README cita Raspberry Pi 4 ou 5 com 4 GB para gravar e detectar o básico.",
          "**Apps.** Um catálogo e um SDK Apache-2.0 para criar os seus."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Pergunte às câmeras.** Rode `examples/camera-agent/quickstart.sh --chat` e pergunte, por exemplo, se um caminhão vermelho passou pela doca.",
          "**Adicione um app.** Abra o App Catalog na barra lateral, escolha um e suas câmeras e aprove o que ele pede.",
          "**Home Assistant.** Câmeras, zonas e apps aparecem como dispositivos via MQTT Discovery."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**O download das imagens falha em ARM ou Apple Silicon.** Segundo o guia de Docker, tags antigas de adaptadores são só amd64; use a tag 0.1.3 ou mais nova.",
          "**O núcleo não inicia.** Subir o Compose à mão com segredos de exemplo o bloqueia; gere os segredos antes.",
          "**Muito uso de CPU.** Segundo o README, a causa é quase sempre a decodificação de vídeo: use o substream da câmera e confira `DETECT_FPS`.",
          "**Atualizar sem backup.** Faça antes um backup do banco; a 0.1.14 muda comportamentos de segurança, leia as notas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e segurança",
        content: [
          "**Segundo o README, duas configurações padrão, `DEPLOYMENT_MODE=offline` e `AI_SOVEREIGNTY=local_only`, bloqueiam a nuvem e modelos não locais até que um operador libere.** À parte, instalações novas enviam uma [contagem anônima](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md), a menos que você desligue ou opere sem rede."
        ],
        callouts: [
          {
            type: "note",
            text: "Reconhecimento facial, controle de presença e leitura de placas são regulados em muitos lugares; verifique a lei antes de usá-los em pessoas. Isto não é aconselhamento jurídico."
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
            App: "[ClearCam](/pt/power-local-llm/clearcam-review)",
            Plataformas: "Mac, Linux, iOS, Android",
            "Preço / licença": "Freemium / GPL-3.0",
            "Principal diferença": "IA de câmeras com acesso remoto pago"
          }
        ],
        note: "Descrições curtas das nossas próprias análises."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de conta na nuvem?",
            a: "Não. Segundo o README, não é preciso conta, chave de API nem nuvem para começar."
          },
          {
            q: "Posso usar meu modelo de IA?",
            a: "Sim, o README descreve uma interface de adaptadores para outros modelos."
          },
          {
            q: "O que acontece após o teste?",
            a: "Depende do app; no Attendly, a documentação diz que sem licença o reconhecimento facial para."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O OpenNVR serve para quem quer um gravador aberto e ampliável com apps de IA e aceita um projeto jovem. Se o app desejado for licenciado, leia as condições antes de contar com ele."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/open-nvr/open-nvr#readme) — recursos, instalação e licença, lido em 25 de dezembro de 2026",
          "[Documentação do Stockwise](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md) — licença e teste",
          "[O que o OpenNVR envia](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) — contagem de instalações",
          "[Início com Docker](https://github.com/open-nvr/open-nvr/blob/main/DOCKER_QUICKSTART.md) — requisitos",
          "[Versão 0.1.14](https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14) — versão atual"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Frigate](/pt/power-local-llm/frigate-review) — um gravador focado em detecção.",
          "[ZoneMinder](/pt/power-local-llm/zoneminder-review) — um gravador Linux tradicional.",
          "[ClearCam](/pt/power-local-llm/clearcam-review) — detecção em câmeras para casa.",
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
    title: "OpenNVRレビュー：AIアプリ付きのAGPLカメラレコーダー",
    seoTitle: "OpenNVRレビュー：AIアプリ付きのAGPLカメラレコーダー",
    intro: "[OpenNVR](https://opennvr.org)は、追加できるAIアプリのカタログを備えたIPカメラ向けネットワーク録画ソフトです。2026年12月25日の0.1.14では、Apache-2.0の検出器が標準になり、7件のセキュリティ勧告が修正されました。リポジトリには2027年1月1日にもコミットがあります。本レビューは2027年1月1日に読んだGitHubリポジトリに基づきます。",
    metaDescription: "OpenNVRはIPカメラを手元の機器で録画し、カタログのAIアプリを追加できます。標準の検出器はCPUで動作します。導入手順、ライセンス、プライバシーを解説します。",
    twitterDescription: "OpenNVRはIPカメラを手元の機器で録画し、カタログのAIアプリを追加できます。標準の検出器はCPUで動作します。導入手順、ライセンス、プライバシーを解説します。",
    audience: "AIアプリを追加できる録画環境を自分で運用したい人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opennvr レビュー",
    targetKeywords: [
      "opennvr レビュー",
      "opennvr 使い方",
      "opennvr docker",
      "opennvr ラズパイ",
      "opennvr home assistant",
      "opennvr ライセンス",
      "opennvr 代替"
    ],
    current_models_mentioned: [
      "YOLOX-tiny",
      "granite4:micro"
    ],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "Intel",
      "Qualcomm"
    ],
    leadAnswerBlock: "**[OpenNVR](https://opennvr.org)はIPカメラを手元の機器で録画し、カタログからAIアプリを追加できます。標準の検出器は普通のCPUで動きます。** 本体はAGPL-3.0のオープンソースで、カタログの一部の公式アプリは[有料でソース非公開](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md)です。",
    quickAnswerTop: {
      ja: {
        question: "OpenNVRは無料ですか?",
        answer: "録画本体と公開サンプルはオープンソースで、AGPL-3.0のもと無料です。一部の公式アプリは試用後にライセンスが必要です。強みは、カタログのAIアプリが録画と同じ機器で動くことです。",
        bullets: [
          "本体のライセンス:AGPL-3.0。",
          "Dockerで導入。",
          "標準の検出はCPUで動作。",
          "匿名の導入数カウントは初期状態で有効。"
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
        label: "OpenNVRを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "OpenNVRとは？",
        anchor: "what-is-opennvr"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "OpenNVRの導入手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "ローカルAIと機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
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
            text: "OpenNVRはIPカメラの録画と配信を行い、手元の機器でAI検出アプリを動かせる自己ホスト型の録画ソフトです。"
          },
          {
            type: "plain-terms",
            text: "ナンバー読み取りやカメラへの質問などを、小さなアプリで足せる録画機です。"
          }
        ],
        items: [
          "0.1.14版(2026年12月25日)。",
          "ONVIF/RTSPカメラ、Webカメラ、Android端末のカメラに対応。",
          "アダプター方式でAIアプリを接続。初期設定はローカル限定。",
          "一部の公式アプリはライセンス制で非公開。"
        ],
        callouts: [
          {
            type: "note",
            text: "公開資料に基づきます。PromptQuorumはOpenNVRの実機検証をしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenNVRを導入する前に",
        content: "**使いたいアプリが公開版かを確認し、不要なら導入数カウントを切りましょう。**",
        items: [
          "**有料アプリ:** READMEはAttendly、Guard Scan Compliance、Stockwise、Storewise、Remote sitesプラグインをソース非公開で試用つきのライセンス品としています。",
          "**導入数カウント:** 新規導入では有効で、更新確認と一緒にランダムID、版、プラットフォームを送ります。`INSTALL_COUNT=off`で無効にできます。",
          "**メモリ:** Dockerガイドは8 GBを推奨し、4 GBでも動くとしています。",
          "**成熟度:** リポジトリは2026年に作られ、版は1.0未満です。仕様変更を見込んでください。"
        ]
      },
      overview: {
        id: "what-is-opennvr",
        title: "OpenNVRとは？",
        content: [
          "**OpenNVRはカメラを録画・配信し、共通のアダプター方式でAIに映像を渡します。** ナンバー、顔、通知、話しかけるカメラエージェントなどのサンプルがあります。",
          "このエージェントは既定でOllama経由のローカル言語モデルを使い、他のOpenAI互換の接続先も選べます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Dockerとプロジェクトの起動スクリプトで導入します。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手先": "[opennvr.org](https://opennvr.org)"
          },
          {
            "項目": "導入",
            "入手先": "[READMEのクイックスタート](https://github.com/open-nvr/open-nvr#readme):クローン後に `./start.sh` か `.\\start.ps1`"
          },
          {
            "項目": "Home Assistant",
            "入手先": "MQTT自動検出、またはHACSの[hass-opennvr](https://github.com/open-nvr/hass-opennvr)"
          },
          {
            "項目": "スマホをカメラに",
            "入手先": "Google Playの[OpenNVR Cam](https://play.google.com/store/apps/details?id=org.opennvr.cam)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub](https://github.com/open-nvr/open-nvr)"
          }
        ],
        note: "続いてワンタイムトークンの設定ウィザードが出ます。最初は自己署名証明書です。"
      },
      setup: {
        id: "setup",
        title: "OpenNVRの導入手順",
        content: [
          "**順序はREADMEのクイックスタートに沿っています。初回は8〜15分かかり、大部分はイメージのダウンロードです。**"
        ],
        numberedItems: [
          "Dockerを入れます。Linuxではインストーラーが導入を提案します。",
          "`git clone https://github.com/open-nvr/open-nvr.git && cd open-nvr` を実行し、続けて `./start.sh`（Windowsは `.\\start.ps1`）を実行します。",
          "ウィザードに答えます。Enterで既定値のまま進めます。",
          "表示されたアドレスを開き、自己署名証明書を承認して、一度きりのセットアップトークンを貼り付けます。",
          "カメラを追加します。READMEによると約30秒で検出枠が表示されます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "**ソフトウェア:** Docker Engine 24以降とCompose v2、またはDocker Desktop。x86-64かARM64。",
          "**メモリ:** 8 GB推奨。Dockerガイドでは4 GBでも動きますが、検出器の初回起動は余裕がありません。Docker Desktopでは4 CPUと6 GB以上、同梱のエージェント用モデルを使うなら8 GBを割り当てます。",
          "**ディスク:** OpenNVR用に約10 GBと録画分。1080p H.264を24時間録画すると、カメラ1台あたり週約25 GBです。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "**検出器:** 標準はCPUで動くYOLOX-tiny（Apache-2.0）。",
          "**カメラエージェント:** Ollama経由のローカル言語モデルで、標準は `granite4:micro`。メモリが少ない機器には `qwen2.5:0.5b` が案内されています。",
          "**その他の接続先:** OpenAI互換サーバーもエージェントのモデルにできます。クラウドへの経路は運用者が許可するまで遮断されます。"
        ]
      },
      features: {
        id: "key-features",
        title: "ローカルAIと機能",
        content: [
          "**以下はプロジェクトによる説明です。**"
        ],
        items: [
          "**検出。** 0.1.14からYOLOX-tinyが既定でCPU上で動きます。",
          "**ハードウェア。** IntelとQualcomm向けの版があり、NVIDIAは次の予定です。",
          "**小型機。** READMEは録画と基本検出にRaspberry Pi 4/5(4 GB)を挙げています。",
          "**アプリ。** カタログと、自作用のApache-2.0 SDK。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**カメラに質問する。** `examples/camera-agent/quickstart.sh --chat` を実行し、たとえば搬入口に赤いトラックが来たかを尋ねます。",
          "**アプリを追加する。** サイドバーのApp Catalogでアプリと対象カメラを選び、要求内容を承認します。",
          "**Home Assistant。** カメラ、ゾーン、アプリがMQTT Discoveryでデバイスとして現れます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**ARMやApple Siliconでイメージ取得が失敗する。** Dockerガイドによると古いアダプタータグはamd64専用です。0.1.3以降を使います。",
          "**本体が起動しない。** 仮のシークレットのままComposeを手動実行すると停止します。先にシークレットを生成します。",
          "**CPU負荷が高い。** READMEによると原因はほぼ映像のデコードです。カメラのサブストリームを使い、`DETECT_FPS` を確認します。",
          "**バックアップなしの更新。** 先にデータベースを保存します。0.1.14はセキュリティ関連の挙動を変えるので、リリースノートを読んでください。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れと安全性",
        content: [
          "**READMEによれば、初期設定の `DEPLOYMENT_MODE=offline` と `AI_SOVEREIGNTY=local_only` は、運用者が許可するまでクラウド経路と非ローカルモデルを遮断します。** これとは別に、新規導入は匿名の[導入数](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md)を送ります。無効化するか、ネットワーク分離で運用すれば送られません。"
        ],
        callouts: [
          {
            type: "note",
            text: "顔認識、出欠管理、ナンバー読み取りは多くの地域で規制があります。人に使う前に法令を確認してください。法的助言ではありません。"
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
            "アプリ": "[ClearCam](/ja/power-local-llm/clearcam-review)",
            "対応プラットフォーム": "Mac, Linux, iOS, Android",
            "価格・ライセンス": "フリーミアム / GPL-3.0",
            "主な違い": "遠隔視聴が有料のカメラAI"
          }
        ],
        note: "当サイトのレビューに基づく短い説明です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "クラウドアカウントは必要ですか?",
            a: "不要です。READMEは開始にアカウントもAPIキーもクラウドも要らないとしています。"
          },
          {
            q: "自分のAIモデルを使えますか?",
            a: "はい。READMEは他のモデルをつなぐアダプター方式を説明しています。"
          },
          {
            q: "試用が終わるとどうなりますか?",
            a: "アプリによります。Attendlyはライセンスがないと顔認識が止まると説明されています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "AIアプリで拡張できる公開された録画ソフトが欲しく、若いプロジェクトを受け入れられる人に向きます。必要なアプリがライセンス制なら、先に条件を確認してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[README](https://github.com/open-nvr/open-nvr#readme) — 機能、導入、ライセンス。2026年12月25日閲覧",
          "[Stockwiseの説明](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md) — ライセンスと試用",
          "[OpenNVRが送る情報](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) — 導入数カウント",
          "[Dockerクイックスタート](https://github.com/open-nvr/open-nvr/blob/main/DOCKER_QUICKSTART.md) — 要件",
          "[リリース0.1.14](https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14) — 現行版"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Frigate](/ja/power-local-llm/frigate-review) — 検出を中心にした録画ソフト。",
          "[ZoneMinder](/ja/power-local-llm/zoneminder-review) — 歴史のあるLinux向け録画ソフト。",
          "[ClearCam](/ja/power-local-llm/clearcam-review) — 家庭向けのカメラ検出。",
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
    title: "OpenNVR 评测：带 AI 应用的 AGPL 摄像头录像机",
    seoTitle: "OpenNVR 评测：带 AI 应用的 AGPL 摄像头录像机",
    intro: "[OpenNVR](https://opennvr.org)是面向 IP 摄像头的网络录像软件，带有可添加的 AI 应用目录。2026 年 12 月 25 日的 0.1.14 版把 Apache-2.0 许可的检测器设为默认，并修复了 7 项安全通告；仓库在 2027 年 1 月 1 日仍有提交。本评测依据 2027 年 1 月 1 日阅读的项目 GitHub 仓库。",
    metaDescription: "OpenNVR 在你自己的硬件上录制 IP 摄像头，并从目录中添加 AI 应用；默认检测器在 CPU 上运行。本页介绍安装、许可证与隐私设置。",
    twitterDescription: "OpenNVR 在你自己的硬件上录制 IP 摄像头，并从目录中添加 AI 应用；默认检测器在 CPU 上运行。本页介绍安装、许可证与隐私设置。",
    audience: "想自己运行可扩展 AI 应用的摄像头录像系统的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opennvr 评测",
    targetKeywords: [
      "opennvr 评测",
      "opennvr 使用",
      "opennvr docker",
      "opennvr 树莓派",
      "opennvr home assistant",
      "opennvr 许可证",
      "opennvr 替代"
    ],
    current_models_mentioned: [
      "YOLOX-tiny",
      "granite4:micro"
    ],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "Intel",
      "Qualcomm"
    ],
    leadAnswerBlock: "**[OpenNVR](https://opennvr.org)在你自己的硬件上录制 IP 摄像头，并从目录中添加 AI 应用，默认检测器用普通 CPU 即可运行。** 核心以 AGPL-3.0 开源；目录中的部分官方应用是[付费且不开源](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md)的。",
    quickAnswerTop: {
      zh: {
        question: "OpenNVR 免费吗?",
        answer: "录像核心和公开示例是开源的，按 AGPL-3.0 免费。部分官方应用试用期后需要许可证。它的优势在于：目录里的 AI 应用就运行在负责录像的同一台机器上。",
        bullets: [
          "核心许可证:AGPL-3.0。",
          "用 Docker 安装。",
          "默认检测器在 CPU 上运行。",
          "匿名安装计数默认开启。"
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
        label: "安装 OpenNVR 之前",
        anchor: "before-you-install"
      },
      {
        label: "OpenNVR 是什么？",
        anchor: "what-is-opennvr"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 OpenNVR",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "本地 AI 与功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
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
            text: "OpenNVR 是自托管录像软件,为 IP 摄像头录像和推流,并在自有硬件上运行 AI 检测应用。"
          },
          {
            type: "plain-terms",
            text: "一台可以用小应用扩展的录像机,例如识别车牌或向摄像头提问。"
          }
        ],
        items: [
          "0.1.14 版,2026年12月25日。",
          "支持 ONVIF 和 RTSP 摄像头、网络摄像头以及用作摄像头的 Android 手机。",
          "通过适配器接口接入 AI 应用,默认仅限本地。",
          "部分官方应用需授权且闭源。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据已公开资料；PromptQuorum 未对 OpenNVR 做实机试用。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 OpenNVR 之前",
        content: "**先确认要用的应用是否开源;不想发送安装计数就关闭它。**",
        items: [
          "**付费应用:** README 列出 Attendly、Guard Scan Compliance、Stockwise、Storewise 和 Remote sites 插件,源代码未公开,需授权并提供试用。",
          "**安装计数:** 新安装默认开启,随更新检查发送随机 ID、版本和平台;设置 `INSTALL_COUNT=off` 即可关闭。",
          "**内存:** Docker 指南建议 8 GB,称 4 GB 也能运行。",
          "**成熟度:** 仓库创建于 2026 年,版本号低于 1.0,应预期有变化。"
        ]
      },
      overview: {
        id: "what-is-opennvr",
        title: "OpenNVR 是什么？",
        content: [
          "**OpenNVR 录制并推流摄像头画面,再通过统一的适配器接口交给 AI。** 仓库附带车牌、人脸、提醒和可对话的摄像头助手等示例。",
          "该助手默认经 Ollama 使用本地语言模型,也可换成其他 OpenAI 兼容端点。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**用 Docker 和项目自带的启动脚本安装。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "官网",
            "获取方式": "[opennvr.org](https://opennvr.org)"
          },
          {
            "项目": "安装",
            "获取方式": "[README 快速开始](https://github.com/open-nvr/open-nvr#readme):克隆后运行 `./start.sh` 或 `.\\start.ps1`"
          },
          {
            "项目": "Home Assistant",
            "获取方式": "MQTT 自动发现,或经 HACS 安装 [hass-opennvr](https://github.com/open-nvr/hass-opennvr)"
          },
          {
            "项目": "手机作摄像头",
            "获取方式": "Google Play 上的 [OpenNVR Cam](https://play.google.com/store/apps/details?id=org.opennvr.cam)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/open-nvr/open-nvr)"
          }
        ],
        note: "随后是使用一次性令牌的设置向导。服务器起初使用自签名证书。"
      },
      setup: {
        id: "setup",
        title: "如何安装 OpenNVR",
        content: [
          "**步骤按照 README 的快速开始排列；首次运行需 8 到 15 分钟，主要是下载镜像。**"
        ],
        numberedItems: [
          "安装 Docker；在 Linux 上安装脚本会主动提出帮你安装。",
          "运行 `git clone https://github.com/open-nvr/open-nvr.git && cd open-nvr`，然后运行 `./start.sh`（Windows：`.\\start.ps1`）。",
          "回答向导提问；按回车即接受默认值。",
          "打开显示的地址，接受自签名证书，粘贴一次性设置令牌。",
          "添加摄像头；README 称约 30 秒内会出现检测框。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "**软件：** Docker Engine 24 及以上并带 Compose v2，或 Docker Desktop；x86-64 或 ARM64。",
          "**内存：** 建议 8 GB；Docker 指南称 4 GB 可用，但检测器首次启动较吃紧。在 Docker Desktop 中至少分配 4 个 CPU 和 6 GB，使用自带的智能体模型时分配 8 GB。",
          "**磁盘：** OpenNVR 需约 10 GB 空闲空间，另加录像；1080p H.264 全天录制每台摄像头每周约 25 GB。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**检测器：** 默认在 CPU 上运行 YOLOX-tiny（Apache-2.0）。",
          "**摄像头智能体：** 通过 Ollama 使用本地语言模型，默认 `granite4:micro`；内存较小的机器，项目建议 `qwen2.5:0.5b`。",
          "**其他接口：** 任何兼容 OpenAI 的服务器都可作为智能体模型；云端路径在运营者允许前保持封锁。"
        ]
      },
      features: {
        id: "key-features",
        title: "本地 AI 与功能",
        content: [
          "**以下内容是项目方的说明。**"
        ],
        items: [
          "**检测。** 自 0.1.14 起默认由 CPU 运行 YOLOX-tiny。",
          "**硬件。** 提供 Intel 和 Qualcomm 版本,NVIDIA 版本列为下一步。",
          "**小型设备。** README 称 4 GB 的 Raspberry Pi 4 或 5 可做录像和基本检测。",
          "**应用。** 应用目录,以及用于自行开发的 Apache-2.0 SDK。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**向摄像头提问。** 运行 `examples/camera-agent/quickstart.sh --chat`，例如询问是否有红色卡车到过装卸口。",
          "**添加应用。** 在侧边栏打开 App Catalog，选择应用和摄像头，并批准它声明的权限。",
          "**Home Assistant。** 摄像头、区域和应用通过 MQTT Discovery 显示为设备。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**在 ARM 或 Apple Silicon 上拉取镜像失败。** Docker 指南称旧的适配器标签只有 amd64 版本；请使用 0.1.3 或更高的标签。",
          "**核心拒绝启动。** 用占位密钥手动运行 Compose 会被阻止；先运行密钥生成脚本。",
          "**CPU 占用高。** README 称原因几乎总是视频解码：使用摄像头子码流并检查 `DETECT_FPS`。",
          "**不备份就升级。** 先备份数据库；0.1.14 改变了部分安全行为，请阅读发布说明。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与安全",
        content: [
          "**据 README,默认设置 `DEPLOYMENT_MODE=offline` 和 `AI_SOVEREIGNTY=local_only` 会阻止云端路由和非本地模型,直到运维者放行。** 另外,新安装会发送匿名[安装计数](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md),关闭该项或在隔离网络中运行则不发送。"
        ],
        callouts: [
          {
            type: "note",
            text: "人脸识别、考勤记录和车牌识别在许多地区受到监管；用于人员之前请先查阅法律。本文不构成法律意见。"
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
            "应用": "[ClearCam](/zh/power-local-llm/clearcam-review)",
            "支持平台": "Mac, Linux, iOS, Android",
            "价格 / 许可证": "免费增值 / GPL-3.0",
            "主要区别": "远程查看需付费的摄像头 AI"
          }
        ],
        note: "简介来自本站的评测。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "需要云账号吗?",
            a: "不需要。README 称启动时不需要账号、API 密钥或云服务。"
          },
          {
            q: "能用自己的 AI 模型吗?",
            a: "可以,README 说明了接入其他模型的适配器接口。"
          },
          {
            q: "试用结束后会怎样?",
            a: "视应用而定;文档称 Attendly 没有授权时停止人脸识别。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想要开源、可用 AI 应用扩展的录像软件,并能接受项目尚年轻,OpenNVR 合适。若所需应用属于授权应用,请先核对条款。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[README](https://github.com/open-nvr/open-nvr#readme) — 功能、安装与许可证,2026年12月25日阅读",
          "[Stockwise 文档](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md) — 授权与试用",
          "[OpenNVR 发送的内容](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) — 安装计数",
          "[Docker 快速开始](https://github.com/open-nvr/open-nvr/blob/main/DOCKER_QUICKSTART.md) — 系统要求",
          "[0.1.14 版本页](https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14) — 当前版本"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Frigate](/zh/power-local-llm/frigate-review) — 以检测为核心的录像软件。",
          "[ZoneMinder](/zh/power-local-llm/zoneminder-review) — 历史较长的 Linux 录像软件。",
          "[ClearCam](/zh/power-local-llm/clearcam-review) — 家用摄像头检测。",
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
    title: "مراجعة OpenNVR: مسجّل كاميرات AGPL مع تطبيقات ذكاء",
    seoTitle: "مراجعة OpenNVR: مسجّل كاميرات AGPL مع تطبيقات ذكاء",
    intro: "[OpenNVR](https://opennvr.org) مسجّل فيديو شبكي لكاميرات IP مع كتالوج لتطبيقات الذكاء الاصطناعي. جعل الإصدار 0.1.14 بتاريخ 25 ديسمبر 2026 كاشفًا برخصة Apache-2.0 هو الافتراضي وأصلح سبعة تنبيهات أمنية، وشهد المستودع تعديلات في 1 يناير 2027. تستند هذه المراجعة إلى مستودع المشروع على GitHub كما قُرئ في 1 يناير 2027.",
    metaDescription: "يسجّل OpenNVR كاميرات IP على عتادك ويضيف تطبيقات ذكاء اصطناعي من كتالوج، ويعمل الكاشف الافتراضي على المعالج. الإعداد والتراخيص والخصوصية.",
    twitterDescription: "يسجّل OpenNVR كاميرات IP على عتادك ويضيف تطبيقات ذكاء اصطناعي من كتالوج، ويعمل الكاشف الافتراضي على المعالج. الإعداد والتراخيص والخصوصية.",
    audience: "من يريد تشغيل مسجل كاميرات خاص مع تطبيقات ذكاء اصطناعي إضافية.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة opennvr",
    targetKeywords: [
      "مراجعة opennvr",
      "opennvr",
      "opennvr docker",
      "opennvr raspberry pi",
      "opennvr home assistant",
      "ترخيص opennvr",
      "بديل opennvr"
    ],
    current_models_mentioned: [
      "YOLOX-tiny",
      "granite4:micro"
    ],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "Intel",
      "Qualcomm"
    ],
    leadAnswerBlock: "**يسجّل [OpenNVR](https://opennvr.org) كاميرات IP على عتادك الخاص ويضيف تطبيقات ذكاء اصطناعي من كتالوج، ويعمل الكاشف الافتراضي على معالج عادي.** النواة مفتوحة المصدر برخصة AGPL-3.0، وبعض التطبيقات الرسمية في الكتالوج [مدفوعة ومغلقة المصدر](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md).",
    quickAnswerTop: {
      ar: {
        question: "هل OpenNVR مجاني؟",
        answer: "نواة المسجّل والأمثلة المنشورة مفتوحة المصدر ومجانية برخصة AGPL-3.0، وتحتاج بعض التطبيقات الرسمية إلى ترخيص بعد فترة تجربة. قوته أن تطبيقات الذكاء في الكتالوج تعمل على الجهاز نفسه الذي يسجّل.",
        bullets: [
          "رخصة النواة: AGPL-3.0.",
          "التثبيت عبر Docker.",
          "الكاشف الافتراضي يعمل على المعالج.",
          "إحصاء التثبيت المجهول مفعّل افتراضياً."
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
        label: "قبل تثبيت OpenNVR",
        anchor: "before-you-install"
      },
      {
        label: "ما هو OpenNVR؟",
        anchor: "what-is-opennvr"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد OpenNVR",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الذكاء الاصطناعي المحلي والميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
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
            text: "OpenNVR مسجل تستضيفه بنفسك يسجل كاميرات IP ويبثها ويشغّل تطبيقات كشف على عتادك."
          },
          {
            type: "plain-terms",
            text: "مسجل كاميرات يمكن توسيعه بتطبيقات صغيرة، مثل قراءة اللوحات أو سؤال الكاميرات."
          }
        ],
        items: [
          "الإصدار 0.1.14 بتاريخ 25 ديسمبر 2026.",
          "كاميرات ONVIF وRTSP وكاميرات الويب وهاتف Android ككاميرا.",
          "تطبيقات ذكاء اصطناعي عبر واجهة محوّلات، وإعدادات محلية افتراضياً.",
          "بعض التطبيقات الرسمية مرخّصة ومغلقة المصدر."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى مواد منشورة؛ لم تختبر PromptQuorum برنامج OpenNVR عمليًا."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت OpenNVR",
        content: "**تأكد أن التطبيقات التي تريدها مفتوحة، وأوقف إحصاء التثبيت إن لم ترغب فيه.**",
        items: [
          "**تطبيقات مدفوعة:** يذكر README أن Attendly وGuard Scan Compliance وStockwise، Storewise وإضافة Remote sites برمجيات غير منشورة المصدر ومرخّصة مع تجارب.",
          "**إحصاء التثبيت:** مفعّل في التثبيتات الجديدة، ويرسل مع فحص التحديث معرّفاً عشوائياً والإصدار والمنصة. يوقفه `INSTALL_COUNT=off`.",
          "**الذاكرة:** يوصي دليل Docker بـ8 GB ويقول إن 4 GB تكفي.",
          "**النضج:** أُنشئ المستودع في 2026 والإصدار دون 1.0، فتوقّع تغييرات."
        ]
      },
      overview: {
        id: "what-is-opennvr",
        title: "ما هو OpenNVR؟",
        content: [
          "**يسجّل OpenNVR الكاميرات ويبثها ثم يمرر الفيديو إلى الذكاء الاصطناعي عبر واجهة محوّلات موحدة.** يتضمن المستودع أمثلة للوحات والوجوه والتنبيهات ووكيلاً للكاميرات يمكن سؤاله.",
          "يستخدم الوكيل افتراضياً نموذجاً لغوياً محلياً عبر Ollama، أو نقطة أخرى متوافقة مع OpenAI."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**التثبيت عبر Docker وسكربت البدء الخاص بالمشروع.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[opennvr.org](https://opennvr.org)"
          },
          {
            "الخيار": "التثبيت",
            "طريقة الحصول عليه": "[البدء السريع في README](https://github.com/open-nvr/open-nvr#readme): انسخ المستودع ثم شغّل `./start.sh` أو `.\\start.ps1`"
          },
          {
            "الخيار": "Home Assistant",
            "طريقة الحصول عليه": "اكتشاف MQTT أو [hass-opennvr](https://github.com/open-nvr/hass-opennvr) عبر HACS"
          },
          {
            "الخيار": "الهاتف ككاميرا",
            "طريقة الحصول عليه": "[OpenNVR Cam](https://play.google.com/store/apps/details?id=org.opennvr.cam) على Google Play"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/open-nvr/open-nvr)"
          }
        ],
        note: "يتبع ذلك معالج إعداد برمز لمرة واحدة، ويبدأ الخادم بشهادة موقعة ذاتياً."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد OpenNVR",
        content: [
          "**الترتيب يتبع دليل البدء السريع في README؛ ويستغرق التشغيل الأول من 8 إلى 15 دقيقة، معظمها لتنزيل الصور.**"
        ],
        numberedItems: [
          "ثبّت Docker؛ وعلى Linux يعرض المثبّت تثبيته.",
          "نفّذ `git clone https://github.com/open-nvr/open-nvr.git && cd open-nvr` ثم `./start.sh` (على Windows: `.\\start.ps1`).",
          "أجب عن أسئلة المعالج؛ زر Enter يقبل القيم الافتراضية.",
          "افتح العنوان المعروض، واقبل الشهادة الموقعة ذاتيًا، والصق رمز الإعداد لمرة واحدة.",
          "أضف كاميرا؛ وبحسب README تظهر أطر الكشف خلال نحو 30 ثانية."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "**البرمجيات:** ‏Docker Engine 24 أو أحدث مع Compose v2، أو Docker Desktop، على x86-64 أو ARM64.",
          "**الذاكرة:** يوصى بـ 8 GB؛ ويذكر دليل Docker أن 4 GB تكفي لكن أول تشغيل للكاشف يكون ضيقًا. في Docker Desktop خصّص 4 أنوية و6 GB على الأقل، أو 8 GB مع نموذج الوكيل المرفق.",
          "**القرص:** نحو 10 GB فارغة لـ OpenNVR إضافة إلى التسجيلات؛ تسجيل 1080p H.264 على مدار الساعة يعادل نحو 25 GB لكل كاميرا أسبوعيًا."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**الكاشف:** ‏YOLOX-tiny (برخصة Apache-2.0) على المعالج افتراضيًا.",
          "**وكيل الكاميرا:** نموذج لغوي محلي عبر Ollama، والافتراضي `granite4:micro`؛ ويقترح المشروع `qwen2.5:0.5b` للأجهزة قليلة الذاكرة.",
          "**نقاط أخرى:** يمكن لأي خادم متوافق مع OpenAI أن يكون نموذج الوكيل، وتبقى مسارات السحابة محجوبة حتى يسمح بها المشغّل."
        ]
      },
      features: {
        id: "key-features",
        title: "الذكاء الاصطناعي المحلي والميزات",
        content: [
          "**هذه النقاط هي وصف المشروع نفسه.**"
        ],
        items: [
          "**الكشف.** منذ 0.1.14 يعمل كاشف YOLOX-tiny على المعالج افتراضياً.",
          "**العتاد.** نسخ لشرائح Intel وQualcomm، ونسخة NVIDIA مدرجة كخطوة تالية.",
          "**الأجهزة الصغيرة.** يذكر README أن Raspberry Pi 4 أو 5 بذاكرة 4 GB يكفي للتسجيل والكشف الأساسي.",
          "**التطبيقات.** متجر تطبيقات وSDK برخصة Apache-2.0 لصنع تطبيقاتك."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**اسأل كاميراتك.** شغّل `examples/camera-agent/quickstart.sh --chat` واسأل مثلًا هل مرّت شاحنة حمراء بالرصيف.",
          "**أضف تطبيقًا.** افتح App Catalog في الشريط الجانبي، واختر تطبيقًا وكاميراته ووافق على ما يطلبه.",
          "**Home Assistant.** تظهر الكاميرات والمناطق والتطبيقات كأجهزة عبر MQTT Discovery."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**فشل سحب الصور على ARM أو Apple Silicon.** بحسب دليل Docker، وسوم المهايئات القديمة مخصصة لـ amd64 فقط؛ استخدم الوسم 0.1.3 أو أحدث.",
          "**النواة ترفض الإقلاع.** تشغيل Compose يدويًا بأسرار مؤقتة يوقفها؛ ولّد الأسرار أولًا.",
          "**حمل مرتفع على المعالج.** بحسب README السبب في الغالب فك ترميز الفيديو: استخدم البث الفرعي للكاميرا وتحقق من `DETECT_FPS`.",
          "**الترقية دون نسخة احتياطية.** انسخ قاعدة البيانات أولًا؛ الإصدار 0.1.14 يغيّر سلوكًا أمنيًا، فاقرأ ملاحظاته."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والأمان",
        content: [
          "**وفق README، يمنع الإعدادان الافتراضيان `DEPLOYMENT_MODE=offline` و`AI_SOVEREIGNTY=local_only` المسارات السحابية والنماذج غير المحلية حتى يسمح بها المشغّل.** وبشكل منفصل ترسل التثبيتات الجديدة [إحصاء تثبيت](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) مجهولاً، ما لم توقفه أو تشغّل النظام معزولاً عن الشبكة."
        ],
        callouts: [
          {
            type: "note",
            text: "التعرف على الوجوه وتتبع الحضور وقراءة اللوحات أمور منظّمة قانونًا في أماكن كثيرة؛ راجع القانون قبل استخدامها على الأشخاص. هذا ليس استشارة قانونية."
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
            "التطبيق": "[ClearCam](/ar/power-local-llm/clearcam-review)",
            "المنصات": "Mac, Linux, iOS, Android",
            "السعر / الترخيص": "Freemium / GPL-3.0",
            "الفرق الأساسي": "ذكاء كاميرات بعرض عن بعد مدفوع"
          }
        ],
        note: "أوصاف موجزة من مراجعاتنا."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى حساب سحابي؟",
            a: "لا. يقول README إنه لا حاجة إلى حساب أو مفتاح API أو سحابة للبدء."
          },
          {
            q: "هل يمكنني استخدام نموذجي الخاص؟",
            a: "نعم، يصف README واجهة محوّلات لربط نماذج أخرى."
          },
          {
            q: "ماذا يحدث عند انتهاء التجربة؟",
            a: "يعتمد على التطبيق؛ تقول وثائق Attendly إن التعرف على الوجوه يتوقف دون ترخيص."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسبك OpenNVR إن أردت مسجلاً مفتوحاً قابلاً للتوسعة بتطبيقات ذكاء اصطناعي وقبلت مشروعاً حديثاً. وإن كان التطبيق الذي تحتاجه مرخّصاً فراجع شروطه أولاً."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/open-nvr/open-nvr#readme) — الميزات والتثبيت والترخيص، قُرئ في 25 ديسمبر 2026",
          "[وثائق Stockwise](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md) — الترخيص والتجربة",
          "[ما يرسله OpenNVR](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) — إحصاء التثبيت",
          "[البدء مع Docker](https://github.com/open-nvr/open-nvr/blob/main/DOCKER_QUICKSTART.md) — المتطلبات",
          "[الإصدار 0.1.14](https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14) — الإصدار الحالي"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Frigate](/ar/power-local-llm/frigate-review) — مسجل مبني حول الكشف.",
          "[ZoneMinder](/ar/power-local-llm/zoneminder-review) — مسجل Linux معروف.",
          "[ClearCam](/ar/power-local-llm/clearcam-review) — كشف الكاميرات للمنزل.",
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
    title: "OpenNVR 리뷰: AI 앱을 갖춘 AGPL 카메라 레코더",
    seoTitle: "OpenNVR 리뷰: AI 앱을 갖춘 AGPL 카메라 레코더",
    intro: "[OpenNVR](https://opennvr.org)은 AI 앱 카탈로그를 갖춘 IP 카메라용 네트워크 영상 녹화 소프트웨어입니다. 2026년 12월 25일의 0.1.14는 Apache-2.0 라이선스 검출기를 기본값으로 바꾸고 보안 권고 7건을 수정했으며, 저장소에는 2027년 1월 1일에도 커밋이 있습니다. 이 리뷰는 2027년 1월 1일에 확인한 프로젝트의 GitHub 저장소를 바탕으로 합니다.",
    metaDescription: "OpenNVR은 IP 카메라를 내 하드웨어에서 녹화하고 카탈로그의 AI 앱을 더합니다. 기본 검출기는 CPU에서 동작합니다. 설치, 라이선스, 개인정보를 정리했습니다.",
    twitterDescription: "OpenNVR은 IP 카메라를 내 하드웨어에서 녹화하고 카탈로그의 AI 앱을 더합니다. 기본 검출기는 CPU에서 동작합니다. 설치, 라이선스, 개인정보를 정리했습니다.",
    audience: "AI 앱을 더할 수 있는 카메라 녹화 환경을 직접 운영하려는 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opennvr 리뷰",
    targetKeywords: [
      "opennvr 리뷰",
      "opennvr 사용법",
      "opennvr docker",
      "opennvr 라즈베리파이",
      "opennvr home assistant",
      "opennvr 라이선스",
      "opennvr 대안"
    ],
    current_models_mentioned: [
      "YOLOX-tiny",
      "granite4:micro"
    ],
    current_hardware_mentioned: [
      "Raspberry Pi",
      "Intel",
      "Qualcomm"
    ],
    leadAnswerBlock: "**[OpenNVR](https://opennvr.org)은 IP 카메라를 내 하드웨어에서 녹화하고 카탈로그의 AI 앱을 추가할 수 있으며, 기본 검출기는 일반 CPU에서 동작합니다.** 핵심 코드는 AGPL-3.0 오픈소스이고, 카탈로그의 일부 자체 앱은 [유료이며 소스가 비공개](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md)입니다.",
    quickAnswerTop: {
      ko: {
        question: "OpenNVR는 무료입니까?",
        answer: "녹화 핵심과 공개 예제는 AGPL-3.0에 따라 무료 오픈소스입니다. 일부 자체 앱은 체험 후 라이선스가 필요합니다. 강점은 카탈로그의 AI 앱이 녹화하는 바로 그 장비에서 동작한다는 점입니다.",
        bullets: [
          "코어 라이선스: AGPL-3.0.",
          "Docker로 설치.",
          "기본 감지기는 CPU에서 동작.",
          "익명 설치 집계가 기본으로 켜짐."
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
        label: "OpenNVR 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "OpenNVR(이)란?",
        anchor: "what-is-opennvr"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "OpenNVR 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "로컬 AI와 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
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
            text: "OpenNVR는 IP 카메라를 녹화·송출하고 내 장비에서 AI 감지 앱을 실행하는 자체 호스팅 녹화 소프트웨어입니다."
          },
          {
            type: "plain-terms",
            text: "번호판 판독이나 카메라에 질문하기 같은 기능을 작은 앱으로 더하는 녹화기입니다."
          }
        ],
        items: [
          "0.1.14 버전, 2026년 12월 25일.",
          "ONVIF·RTSP 카메라, 웹캠, Android 휴대폰 카메라 지원.",
          "어댑터 방식으로 AI 앱 연결, 기본은 로컬 전용.",
          "일부 공식 앱은 라이선스제이며 비공개."
        ],
        callouts: [
          {
            type: "note",
            text: "공개 자료를 바탕으로 하며, PromptQuorum은 OpenNVR을 직접 사용해 보지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenNVR 설치 전에",
        content: "**원하는 앱이 공개판인지 확인하고 설치 집계를 원하지 않으면 끄십시오.**",
        items: [
          "**유료 앱:** README는 Attendly, Guard Scan Compliance, Stockwise, Storewise, Remote sites 플러그인을 소스 비공개의 체험판 라이선스 제품으로 소개합니다.",
          "**설치 집계:** 새 설치에서 켜져 있으며 업데이트 확인과 함께 무작위 ID, 버전, 플랫폼을 보냅니다. `INSTALL_COUNT=off`로 끕니다.",
          "**메모리:** Docker 안내서는 8 GB를 권장하며 4 GB도 동작한다고 합니다.",
          "**성숙도:** 저장소는 2026년에 만들어졌고 버전이 1.0 미만이므로 변화를 예상하십시오."
        ]
      },
      overview: {
        id: "what-is-opennvr",
        title: "OpenNVR(이)란?",
        content: [
          "**OpenNVR는 카메라를 녹화·송출하고 공통 어댑터 방식으로 AI에 영상을 넘깁니다.** 번호판, 얼굴, 알림, 대화형 카메라 에이전트 예제가 있습니다.",
          "이 에이전트는 기본적으로 Ollama를 통한 로컬 언어 모델을 쓰며 다른 OpenAI 호환 주소도 가능합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**Docker와 프로젝트의 시작 스크립트로 설치합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[opennvr.org](https://opennvr.org)"
          },
          {
            "항목": "설치",
            "받는 방법": "[README 빠른 시작](https://github.com/open-nvr/open-nvr#readme): 복제 후 `./start.sh` 또는 `.\\start.ps1`"
          },
          {
            "항목": "Home Assistant",
            "받는 방법": "MQTT 자동 검색 또는 HACS의 [hass-opennvr](https://github.com/open-nvr/hass-opennvr)"
          },
          {
            "항목": "휴대폰 카메라",
            "받는 방법": "Google Play의 [OpenNVR Cam](https://play.google.com/store/apps/details?id=org.opennvr.cam)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/open-nvr/open-nvr)"
          }
        ],
        note: "이후 일회용 토큰을 쓰는 설정 마법사가 열립니다. 처음에는 자체 서명 인증서를 씁니다."
      },
      setup: {
        id: "setup",
        title: "OpenNVR 설치 방법",
        content: [
          "**순서는 README의 빠른 시작을 따릅니다. 첫 실행은 8~15분이 걸리며 대부분 이미지 다운로드입니다.**"
        ],
        numberedItems: [
          "Docker를 설치합니다. Linux에서는 설치 스크립트가 설치를 제안합니다.",
          "`git clone https://github.com/open-nvr/open-nvr.git && cd open-nvr` 를 실행한 뒤 `./start.sh`(Windows: `.\\start.ps1`)를 실행합니다.",
          "마법사에 답합니다. Enter를 누르면 기본값을 사용합니다.",
          "표시된 주소를 열고 자체 서명 인증서를 승인한 뒤 일회용 설정 토큰을 붙여 넣습니다.",
          "카메라를 추가합니다. README에 따르면 약 30초 안에 검출 표시가 나타납니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "**소프트웨어:** Compose v2를 포함한 Docker Engine 24 이상 또는 Docker Desktop, x86-64 또는 ARM64.",
          "**메모리:** 8 GB 권장. Docker 가이드에 따르면 4 GB도 동작하지만 검출기 첫 시작이 빠듯합니다. Docker Desktop에는 4 CPU와 6 GB 이상, 내장 에이전트 모델을 쓰면 8 GB를 할당하십시오.",
          "**디스크:** OpenNVR에 약 10 GB와 녹화 공간. 1080p H.264를 24시간 녹화하면 카메라 한 대당 주당 약 25 GB입니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**검출기:** 기본값은 CPU에서 동작하는 YOLOX-tiny(Apache-2.0)입니다.",
          "**카메라 에이전트:** Ollama를 통한 로컬 언어 모델이며 기본값은 `granite4:micro`입니다. 메모리가 적은 장비에는 `qwen2.5:0.5b`를 권합니다.",
          "**다른 엔드포인트:** OpenAI 호환 서버도 에이전트 모델로 쓸 수 있고, 클라우드 경로는 운영자가 허용하기 전까지 차단됩니다."
        ]
      },
      features: {
        id: "key-features",
        title: "로컬 AI와 기능",
        content: [
          "**아래 항목은 프로젝트의 설명입니다.**"
        ],
        items: [
          "**감지.** 0.1.14부터 YOLOX-tiny가 기본으로 CPU에서 동작합니다.",
          "**하드웨어.** Intel·Qualcomm용 구성이 있고 NVIDIA는 다음 예정입니다.",
          "**소형 보드.** README는 4 GB의 Raspberry Pi 4·5에서 녹화와 기본 감지를 안내합니다.",
          "**앱.** 앱 카탈로그와 직접 만드는 Apache-2.0 SDK."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**카메라에 묻기.** `examples/camera-agent/quickstart.sh --chat`을 실행하고, 예를 들어 하역장에 빨간 트럭이 왔는지 묻습니다.",
          "**앱 추가.** 사이드바의 App Catalog에서 앱과 카메라를 고르고 요청 권한을 승인합니다.",
          "**Home Assistant.** 카메라, 구역, 앱이 MQTT Discovery로 기기로 나타납니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**ARM이나 Apple Silicon에서 이미지 받기가 실패함.** Docker 가이드에 따르면 오래된 어댑터 태그는 amd64 전용입니다. 0.1.3 이상을 사용하십시오.",
          "**핵심 서비스가 시작되지 않음.** 임시 시크릿으로 Compose를 직접 실행하면 차단됩니다. 먼저 시크릿을 생성하십시오.",
          "**CPU 사용률이 높음.** README에 따르면 원인은 거의 항상 영상 디코딩입니다. 카메라의 서브스트림을 쓰고 `DETECT_FPS`를 확인하십시오.",
          "**백업 없이 업그레이드.** 먼저 데이터베이스를 백업하십시오. 0.1.14는 보안 관련 동작을 바꾸므로 릴리스 노트를 읽으십시오."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 보안",
        content: [
          "**README에 따르면 기본 설정 `DEPLOYMENT_MODE=offline`과 `AI_SOVEREIGNTY=local_only`는 운영자가 허용하기 전까지 클라우드 경로와 비로컬 모델을 막습니다.** 이와 별개로 새 설치는 익명 [설치 집계](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md)를 보내며, 끄거나 망 분리로 운영하면 보내지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "얼굴 인식, 출결 관리, 번호판 인식은 여러 지역에서 규제를 받습니다. 사람에게 적용하기 전에 법령을 확인하십시오. 법률 자문이 아닙니다."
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
            "앱": "[ClearCam](/ko/power-local-llm/clearcam-review)",
            "지원 플랫폼": "Mac, Linux, iOS, Android",
            "가격 / 라이선스": "부분 유료 / GPL-3.0",
            "주요 차이": "원격 보기가 유료인 카메라 AI"
          }
        ],
        note: "자체 리뷰에서 가져온 간단한 설명입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "클라우드 계정이 필요합니까?",
            a: "필요 없습니다. README는 시작에 계정, API 키, 클라우드가 필요 없다고 밝힙니다."
          },
          {
            q: "내 AI 모델을 쓸 수 있습니까?",
            a: "가능합니다. README에 다른 모델을 연결하는 어댑터 방식이 설명되어 있습니다."
          },
          {
            q: "체험이 끝나면 어떻게 됩니까?",
            a: "앱마다 다릅니다. Attendly 문서는 라이선스가 없으면 얼굴 인식이 멈춘다고 합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "AI 앱으로 확장할 수 있는 공개 녹화 소프트웨어를 원하고 젊은 프로젝트를 감수할 수 있다면 맞습니다. 필요한 앱이 라이선스제라면 조건을 먼저 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/open-nvr/open-nvr#readme) — 기능, 설치, 라이선스. 2026년 12월 25일 열람",
          "[Stockwise 문서](https://github.com/open-nvr/open-nvr/blob/main/docs/apps/stockwise.md) — 라이선스와 체험",
          "[OpenNVR가 보내는 정보](https://github.com/open-nvr/open-nvr/blob/main/docs/WHAT_OPENNVR_SENDS.md) — 설치 집계",
          "[Docker 빠른 시작](https://github.com/open-nvr/open-nvr/blob/main/DOCKER_QUICKSTART.md) — 요구 사항",
          "[0.1.14 릴리스](https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14) — 현재 버전"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Frigate](/ko/power-local-llm/frigate-review) — 감지를 중심에 둔 녹화 소프트웨어.",
          "[ZoneMinder](/ko/power-local-llm/zoneminder-review) — 오래된 Linux 녹화 소프트웨어.",
          "[ClearCam](/ko/power-local-llm/clearcam-review) — 가정용 카메라 감지.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
