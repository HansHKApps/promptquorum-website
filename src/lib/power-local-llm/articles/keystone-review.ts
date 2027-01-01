// Keystone Review. Slug: keystone-review
// Sources (all read 2026-12-25, no hands-on testing): keystone.armstr.ng (home FAQ, docs: install, macOS, hardware sizing, event descriptions, languages, find-anything, architecture and security), github.com/seeARMS/keystone (README, release v0.1.15, commits).
// Fact file: docs/name-search-facts/keystone.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://keystone.armstr.ng",
    nugget: {
      angle: "a free virtual UniFi AI Key with plain-English event search on your own network",
      fact: "Keystone lets UniFi Protect use a computer on your network as a virtual AI Key, so you can search events in plain English and get detections on third-party cameras.",
      sourceUrl: "https://keystone.armstr.ng/docs/features/languages/",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Smart Home & Security",
    title: "Keystone Review: Free Virtual AI Key for UniFi Protect",
    seoTitle: "Keystone Review: Free Virtual AI Key for UniFi Protect",
    intro: "[Keystone](https://keystone.armstr.ng) is free software that UniFi Protect adopts as a virtual AI Key, and optionally an AI Port, so search and detections run on a computer you already own. The latest release is 0.1.15 of 16 December 2026, and the repository had commits on 31 December 2026.",
    metaDescription: "Keystone is a free virtual UniFi AI Key: search UniFi Protect events in plain English and get detections on third-party cameras, all on your own network.",
    twitterDescription: "Keystone is a free virtual UniFi AI Key: search UniFi Protect events in plain English and get detections on third-party cameras, all on your own network.",
    audience: "UniFi Protect owners who want plain-English search and detections without buying Ubiquiti AI hardware and can run a small host on the camera network.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Keystone review",
    targetKeywords: [
      "keystone review",
      "keystone unifi protect",
      "virtual ai key unifi",
      "unifi ai port free",
      "keystone armstr.ng",
      "unifi protect local ai",
      "keystone github"
    ],
    current_models_mentioned: [
      "qwen3.5:9b",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[Keystone](https://keystone.armstr.ng) lets UniFi Protect use a computer on your network as a virtual AI Key, so you can search events in plain English and get detections on third-party cameras.**  **Search and detections run on your own network.**",
    quickAnswerTop: {
      en: {
        question: "What does Keystone add to UniFi Protect?",
        answer: "Plain-English and photo search in Protect's own search bar, running locally on the CPU. Event descriptions are extra and need a vision model: Ollama on a computer with a GPU, a built-in OpenVINO model on an Intel machine, or a hosted API.",
        bullets: [
          "Free, Apache-2.0 open source.",
          "Needs UniFi Protect 7.3 or later.",
          "Search is English by default.",
          "A hosted API sends frames to that provider."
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
        label: "Before You Install Keystone",
        anchor: "before-you-install"
      },
      {
        label: "What Is Keystone?",
        anchor: "what-is-keystone"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Keystone",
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
        label: "What It Does",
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
        label: "Data Flow and Licensing",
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
            text: "Keystone is a free, open-source program that stands in for Ubiquiti's AI Key and AI Port: Protect adopts it as a virtual device and sends it search and detection work."
          },
          {
            type: "plain-terms",
            text: "You install it on a computer on the camera network, adopt it in Protect and switch on the features you want."
          }
        ],
        items: [
          "Release 0.1.15, 16 December 2026; commits on 31 December 2026.",
          "Works with UniFi cameras and, through the virtual AI Port, third-party ONVIF cameras.",
          "Unofficial: the README says it is not affiliated with Ubiquiti.",
          "Face, plate and speech features are off by default."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review is based on the maker's published site and repository. Face, plate and speech recognition are regulated in some places; check your local rules first."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Keystone",
        content: "**Check your Protect version, where the vision model will run and which language you search in.**",
        items: [
          "**Protect version:** UniFi Protect 7.3 or later; the README lists tests on 7.3.74, 7.4.112 and 7.4.114.",
          "**Vision model:** descriptions need one. Run it with Ollama on a GPU machine, use the built-in OpenVINO model on x86-64, or use a hosted API, which sends frames to that provider.",
          "**Search language:** English by default; the [docs](https://keystone.armstr.ng/docs/features/languages/) list Dutch, French, German and Russian as offline options and no others.",
          "**Host:** a fixed IP address on the same network as the Protect console, about 4 GB of RAM and about 8 GB with every feature on. On a Mac use Homebrew, not Docker.",
          "**Unofficial:** it presents itself to Protect as Ubiquiti's AI Key at protocol level, and the README says it is not endorsed by Ubiquiti.",
          "**Face model licence:** the default face weights are licensed for non-commercial research only."
        ]
      },
      overview: {
        id: "what-is-keystone",
        title: "What Is Keystone?",
        content: [
          "**Keystone takes the place of Ubiquiti's AI Key and AI Port with software.** Protect adopts it in the UniFi Devices list and hands it the same search and detection jobs, which run with open models on your computer. The README describes search by text or photo, event descriptions, face and plate recognition, speech transcripts and smart detections on third-party cameras.",
          "The maker is Colin Armstrong, listed as seeARMS on [GitHub](https://github.com/seeARMS/keystone). We found no company name, privacy policy or imprint page on the site."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Several install routes exist; all need setup on a host on the Protect network, then adoption in Protect.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[keystone.armstr.ng](https://keystone.armstr.ng)"
          },
          {
            Option: "Docker, Linux, NAS",
            "How to get it": "[Install guides](https://keystone.armstr.ng/docs/install/): Docker Compose with a setup script"
          },
          {
            Option: "Proxmox, Debian, Ubuntu",
            "How to get it": "[Install guides](https://keystone.armstr.ng/docs/install/): container or native systemd install"
          },
          {
            Option: "macOS 15 or later",
            "How to get it": "[Homebrew guide](https://keystone.armstr.ng/docs/install/macos/): tap, setup and daemon commands"
          },
          {
            Option: "Home Assistant, Unraid",
            "How to get it": "[Home Assistant OS app and Unraid Community Apps](https://keystone.armstr.ng/docs/install/)"
          }
        ],
        note: "A terminal is needed on most routes. The release page lists no downloadable files, so installs go through the guides."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Keystone",
        content: [
          "**The order follows the Docker Compose guide for a Linux host; other platforms have their own guides.**"
        ],
        numberedItems: [
          "Check that UniFi Protect is 7.3 or later and give the host a fixed IP address on Protect's network.",
          "Download docker-compose.yml and setup-compose.py with the commands in the [README](https://github.com/seeARMS/keystone), then run `python3 setup-compose.py`.",
          "Enter your Protect console's IP address and, for descriptions, your Ollama or AI server address; press Enter to skip.",
          "Run `docker compose up -d`; the first start downloads the models.",
          "In UniFi Protect, open UniFi Devices and adopt the AI Key; if Protect asks, the first login is ubnt / ubnt, and Protect rotates it on adoption.",
          "Turn on Basic Understanding (7.3: Basic Object Recognition) under Settings → Intelligence, and Smart Detections for each camera."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**The figures come from the maker's sizing documentation.**"
        ],
        items: [
          "**Search and third-party detections:** run on the CPU in about 4 GB of RAM; lighter settings about 2 GB.",
          "**Every feature on:** plan for about 8 GB of RAM.",
          "**Local descriptions:** a GPU with 6–12 GB of VRAM or an Apple Silicon Mac; the docs estimate 2–5 seconds per description.",
          "**NVIDIA:** CUDA acceleration needs a CUDA 13.0-compatible driver.",
          "**Google Coral:** not supported."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        columns: [
          "Task",
          "Option",
          "Where it runs"
        ],
        rows: [
          {
            Task: "Search",
            Option: "CLIP ViT-L/14 (default)",
            "Where it runs": "Your computer, CPU"
          },
          {
            Task: "Descriptions",
            Option: "Ollama: qwen3.5:9b (default) or qwen3.5:4b",
            "Where it runs": "Your Ollama host"
          },
          {
            Task: "Descriptions",
            Option: "LM Studio, llama.cpp, vLLM or oMLX (OpenAI-compatible)",
            "Where it runs": "A server you run"
          },
          {
            Task: "Descriptions",
            Option: "Built-in Qwen3-VL via OpenVINO (x86-64)",
            "Where it runs": "Inside Keystone"
          },
          {
            Task: "Speech transcripts",
            Option: "Whisper (off by default)",
            "Where it runs": "Your computer"
          }
        ],
        note: "Hosted OpenAI, Anthropic or Gemini APIs are optional; event frames then go to that provider."
      },
      features: {
        id: "key-features",
        title: "What It Does",
        content: [
          "**These are the maker's descriptions of each function.**"
        ],
        items: [
          "**Find Anything.** Search Protect events by text or reference photo with a local CLIP model, on by default.",
          "**Event descriptions.** One sentence per event from a vision model, mapped to Protect's built-in tags.",
          "**Third-party cameras.** The virtual AI Port adds detections for up to 10 HD ONVIF cameras.",
          "**Faces, plates, speech.** Off by default; faces feed Protect's own Faces list.",
          "**Dashboard and alerts.** A local status page, plus webhooks and MQTT for Home Assistant or ntfy."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Search by text.** Type “red Tesla today” in Protect's search bar.",
          "**Search by photo.** Upload a reference photo to find similar events.",
          "**Notify your home setup.** Send descriptions to Home Assistant or ntfy through webhooks or MQTT.",
          "**Name household members.** With face recognition switched on, captions can use their names."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**These come from the maker's install and troubleshooting docs.**"
        ],
        items: [
          "**Blocked database port.** If Find Anything returns nothing, Protect may not reach PostgreSQL on TCP 5432; UniFi Intrusion Prevention can block it.",
          "**Protect 7.4 toggle.** Basic Understanding can look On while AI Summary is off; switch it off and on, then apply.",
          "**Starting before setup.** If Compose starts first, Docker creates config.yaml as a folder.",
          "**Docker Desktop or OrbStack.** Their NAT breaks discovery; use Homebrew on a Mac or a bridged Linux VM.",
          "**Opening the dashboard to the network.** It has no login; set `web.bind_host: 0.0.0.0` only on a trusted LAN."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Licensing",
        content: [
          "**The README says Keystone runs on your own network with no cloud subscription.** Models download on first use and are checked against pinned hashes. If you pick a hosted vision provider such as OpenAI or Anthropic, event frames go to that provider and its rules apply. The site has no privacy policy page of its own."
        ],
        callouts: [
          {
            type: "note",
            text: "Face, plate and speech recognition are regulated in some places, for example by biometric privacy laws, the GDPR and recording-consent laws; the maker says to review your local rules. The default face weights are for non-commercial research only. This is not legal advice."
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
            "Key difference": "Separate NVR with its own recordings and app"
          },
          {
            App: "[LLM Vision](/power-local-llm/llm-vision-review)",
            Platforms: "Self-hosted",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Home Assistant integration that sends images to a vision model"
          },
          {
            App: "[Scrypted](/power-local-llm/scrypted-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / mixed",
            "Key difference": "Camera bridge; Keystone's docs name it for Nest cameras"
          }
        ],
        note: "Short descriptions from our own reviews."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need Ubiquiti's AI Key or AI Port?",
            a: "No. The maker says Keystone takes their place; Protect adopts it as a virtual AI Key and optionally a virtual AI Port."
          },
          {
            q: "Can I search in Japanese or Korean?",
            a: "The docs list English plus Dutch, French, German and Russian only, so use English queries for other languages."
          },
          {
            q: "Does it record video?",
            a: "No. The FAQ says it is not an NVR and records nothing; Protect keeps recording."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Keystone suits UniFi Protect owners who want AI search without Ubiquiti hardware and can set up a host and, for descriptions, a vision model. If you search in a language other than English, Dutch, French, German or Russian, expect to type English queries."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Website and FAQ](https://keystone.armstr.ng) — product page, read 25 December 2026",
          "[README](https://github.com/seeARMS/keystone/blob/main/README.md) — features, install, licence, disclaimers",
          "[Release 0.1.15](https://github.com/seeARMS/keystone/releases/tag/v0.1.15) — version and date",
          "[Event descriptions docs](https://keystone.armstr.ng/docs/features/event-descriptions/) — vision model needs and providers",
          "[Search languages docs](https://keystone.armstr.ng/docs/features/languages/) — supported search languages",
          "[Architecture and security docs](https://keystone.armstr.ng/docs/reference/architecture-and-security/) — protocol behaviour"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Frigate](/power-local-llm/frigate-review) — separate NVR with optional local descriptions.",
          "[LLM Vision](/power-local-llm/llm-vision-review) — Home Assistant integration for camera analysis.",
          "[Scrypted](/power-local-llm/scrypted-review) — camera bridge for HomeKit and ONVIF.",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Keystone Review: Free Virtual AI Key for UniFi Protect",
      description: "Keystone is a free virtual UniFi AI Key: search UniFi Protect events in plain English and get detections on third-party cameras, all on your own network.",
      url: "https://www.promptquorum.com/power-local-llm/keystone-review",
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
          name: "Keystone"
        },
        {
          "@type": "Thing",
          name: "UniFi Protect"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        },
        {
          "@type": "Thing",
          name: "Security cameras"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/keystone-review"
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
          name: "Keystone Review",
          item: "https://www.promptquorum.com/power-local-llm/keystone-review"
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
    theme: "Local AI Smart Home & Security",
    title: "Keystone Rezension: Gratis-AI-Key für UniFi Protect",
    seoTitle: "Keystone Rezension: Gratis-AI-Key für UniFi Protect",
    intro: "[Keystone](https://keystone.armstr.ng) ist kostenlose Software, die UniFi Protect als virtuellen AI Key und optional als AI Port übernimmt, sodass Suche und Erkennung auf einem Rechner laufen, den Sie schon besitzen. Die neueste Version ist 0.1.15 vom 16. Dezember 2026, und im Repository gab es am 31. Dezember 2026 neue Commits.",
    metaDescription: "Keystone ist ein kostenloser virtueller UniFi AI Key: UniFi-Protect-Ereignisse in Alltagssprache suchen, Erkennungen für Fremdkameras, im eigenen Netz.",
    twitterDescription: "Keystone ist ein kostenloser virtueller UniFi AI Key: UniFi-Protect-Ereignisse in Alltagssprache suchen, Erkennungen für Fremdkameras, im eigenen Netz.",
    audience: "UniFi-Protect-Besitzer, die Suche in Alltagssprache und Erkennung ohne Ubiquiti-KI-Hardware wollen und einen kleinen Host im Kameranetz betreiben können.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Keystone Überblick",
    targetKeywords: [
      "keystone",
      "keystone unifi protect",
      "virtueller ai key unifi",
      "unifi ai port kostenlos",
      "unifi protect lokale ki",
      "keystone github"
    ],
    current_models_mentioned: [
      "qwen3.5:9b",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[Keystone](https://keystone.armstr.ng) lässt UniFi Protect einen Rechner in Ihrem Netz als virtuellen AI Key nutzen, sodass Sie Ereignisse in Alltagssprache durchsuchen und Fremdkameras mit Erkennung ausstatten können.**  **Suche und Erkennung laufen in Ihrem eigenen Netzwerk.**",
    quickAnswerTop: {
      de: {
        question: "Was bringt Keystone zu UniFi Protect?",
        answer: "Suche in normaler englischer Sprache und per Foto direkt in der Suchleiste von Protect, lokal auf der CPU. Ereignisbeschreibungen kommen zusätzlich und brauchen ein Vision-Modell: Ollama auf einem Rechner mit GPU, ein eingebautes OpenVINO-Modell auf einem Intel-Rechner oder eine gehostete API.",
        bullets: [
          "Kostenlos, Open Source unter Apache-2.0.",
          "Ab UniFi Protect 7.3.",
          "Die Suche ist standardmäßig englisch.",
          "Eine gehostete API erhält die Einzelbilder."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Keystone",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Keystone?",
        anchor: "what-is-keystone"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Keystone ein",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Was die App kann",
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
        label: "Datenfluss und Lizenz",
        anchor: "privacy"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
            text: "Keystone ist ein kostenloses, quelloffenes Programm, das den AI Key und den AI Port von Ubiquiti ersetzt: Protect übernimmt es als virtuelles Gerät und schickt ihm Such- und Erkennungsaufgaben."
          },
          {
            type: "plain-terms",
            text: "Sie installieren es auf einem Rechner im Kameranetz, nehmen es in Protect auf und schalten die gewünschten Funktionen ein."
          }
        ],
        items: [
          "Version 0.1.15, 16. Dezember 2026; Commits am 31. Dezember 2026.",
          "Funktioniert mit UniFi-Kameras und über den virtuellen AI Port mit ONVIF-Fremdkameras.",
          "Inoffiziell: Laut README besteht keine Verbindung zu Ubiquiti.",
          "Gesichts-, Kennzeichen- und Spracherkennung sind standardmäßig aus."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension beruht auf der Website und dem Repository des Entwicklers. Gesichts-, Kennzeichen- und Spracherkennung sind örtlich reguliert; prüfen Sie zuerst die Regeln vor Ort."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Keystone",
        content: "**Prüfen Sie Ihre Protect-Version, wo das Vision-Modell laufen soll und in welcher Sprache Sie suchen.**",
        items: [
          "**Protect-Version:** UniFi Protect 7.3 oder neuer; das README nennt Tests mit 7.3.74, 7.4.112 und 7.4.114.",
          "**Vision-Modell:** Beschreibungen brauchen eines. Betreiben Sie es mit Ollama auf einem GPU-Rechner, nutzen Sie das eingebaute OpenVINO-Modell auf x86-64 oder eine gehostete API, die Einzelbilder an den Anbieter schickt.",
          "**Suchsprache:** standardmäßig Englisch; die [Dokumentation](https://keystone.armstr.ng/docs/features/languages/) nennt Niederländisch, Französisch, Deutsch und Russisch als Offline-Optionen, andere nicht.",
          "**Host:** eine feste IP-Adresse im selben Netz wie die Protect-Konsole, etwa 4 GB RAM, mit allen Funktionen etwa 8 GB. Auf dem Mac nutzen Sie Homebrew, nicht Docker.",
          "**Inoffiziell:** Es meldet sich auf Protokollebene bei Protect als AI Key von Ubiquiti an; laut README wird es von Ubiquiti nicht unterstützt.",
          "**Lizenz der Gesichtsmodelle:** Die Standardgewichte für Gesichter sind nur für nichtkommerzielle Forschung lizenziert."
        ]
      },
      overview: {
        id: "what-is-keystone",
        title: "Was ist Keystone?",
        content: [
          "**Keystone ersetzt den AI Key und den AI Port von Ubiquiti durch Software.** Protect nimmt es in der Liste der UniFi-Geräte auf und gibt ihm dieselben Such- und Erkennungsaufgaben, die mit offenen Modellen auf Ihrem Rechner laufen. Das README beschreibt Suche per Text oder Foto, Ereignisbeschreibungen, Gesichts- und Kennzeichenerkennung, Sprachtranskripte und Erkennung bei Fremdkameras.",
          "Entwickler ist Colin Armstrong, auf [GitHub](https://github.com/seeARMS/keystone) als seeARMS geführt. Einen Firmennamen, eine Datenschutzerklärung oder ein Impressum haben wir auf der Website nicht gefunden."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Es gibt mehrere Installationswege; alle brauchen eine Einrichtung auf einem Host im Protect-Netz und danach die Aufnahme in Protect.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Website",
            "So bekommen Sie es": "[keystone.armstr.ng](https://keystone.armstr.ng)"
          },
          {
            Option: "Docker, Linux, NAS",
            "So bekommen Sie es": "[Installationsanleitungen](https://keystone.armstr.ng/docs/install/): Docker Compose mit Setup-Skript"
          },
          {
            Option: "Proxmox, Debian, Ubuntu",
            "So bekommen Sie es": "[Installationsanleitungen](https://keystone.armstr.ng/docs/install/): Container oder native systemd-Installation"
          },
          {
            Option: "macOS 15 oder neuer",
            "So bekommen Sie es": "[Homebrew-Anleitung](https://keystone.armstr.ng/docs/install/macos/): Tap, Setup und Daemon-Befehle"
          },
          {
            Option: "Home Assistant, Unraid",
            "So bekommen Sie es": "[Home-Assistant-OS-App und Unraid Community Apps](https://keystone.armstr.ng/docs/install/)"
          }
        ],
        note: "Bei den meisten Wegen ist ein Terminal nötig. Die Release-Seite bietet keine Download-Dateien, die Installation läuft über die Anleitungen."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Keystone ein",
        content: [
          "**Die Reihenfolge folgt der Docker-Compose-Anleitung für einen Linux-Host; andere Plattformen haben eigene Anleitungen.**"
        ],
        numberedItems: [
          "Prüfen Sie, dass UniFi Protect mindestens 7.3 ist, und geben Sie dem Host eine feste IP-Adresse im Netz von Protect.",
          "Laden Sie docker-compose.yml und setup-compose.py mit den Befehlen aus der [README](https://github.com/seeARMS/keystone) und führen Sie `python3 setup-compose.py` aus.",
          "Geben Sie die IP-Adresse Ihrer Protect-Konsole und für Beschreibungen die Adresse Ihres Ollama- oder KI-Servers ein; mit Enter überspringen Sie das.",
          "Starten Sie mit `docker compose up -d`; beim ersten Start werden die Modelle geladen.",
          "Öffnen Sie in UniFi Protect die UniFi Devices und übernehmen Sie den AI Key; falls Protect danach fragt, lautet die erste Anmeldung ubnt / ubnt, und Protect ändert sie bei der Übernahme.",
          "Aktivieren Sie unter Settings → Intelligence die Option Basic Understanding (7.3: Basic Object Recognition) und für jede Kamera Smart Detections."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Die Werte stammen aus der Dimensionierungs-Dokumentation des Entwicklers.**"
        ],
        items: [
          "**Suche und Erkennung bei Fremdkameras:** laufen auf der CPU mit etwa 4 GB RAM; mit sparsamen Einstellungen etwa 2 GB.",
          "**Alle Funktionen an:** planen Sie etwa 8 GB RAM ein.",
          "**Lokale Beschreibungen:** eine GPU mit 6–12 GB VRAM oder ein Mac mit Apple Silicon; die Dokumentation schätzt 2–5 Sekunden pro Beschreibung.",
          "**NVIDIA:** Für CUDA-Beschleunigung ist ein CUDA-13.0-fähiger Treiber nötig.",
          "**Google Coral:** wird nicht unterstützt."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        columns: [
          "Aufgabe",
          "Option",
          "Wo es läuft"
        ],
        rows: [
          {
            Aufgabe: "Suche",
            Option: "CLIP ViT-L/14 (Standard)",
            "Wo es läuft": "Ihr Rechner, CPU"
          },
          {
            Aufgabe: "Beschreibungen",
            Option: "Ollama: qwen3.5:9b (Standard) oder qwen3.5:4b",
            "Wo es läuft": "Ihr Ollama-Host"
          },
          {
            Aufgabe: "Beschreibungen",
            Option: "LM Studio, llama.cpp, vLLM oder oMLX (OpenAI-kompatibel)",
            "Wo es läuft": "Ein Server, den Sie betreiben"
          },
          {
            Aufgabe: "Beschreibungen",
            Option: "Integriertes Qwen3-VL über OpenVINO (x86-64)",
            "Wo es läuft": "In Keystone"
          },
          {
            Aufgabe: "Sprachtranskripte",
            Option: "Whisper (standardmäßig aus)",
            "Wo es läuft": "Ihr Rechner"
          }
        ],
        note: "Gehostete APIs von OpenAI, Anthropic oder Gemini sind optional; die Einzelbilder gehen dann an diesen Anbieter."
      },
      features: {
        id: "key-features",
        title: "Was die App kann",
        content: [
          "**So beschreibt der Entwickler die einzelnen Funktionen.**"
        ],
        items: [
          "**Find Anything.** Protect-Ereignisse per Text oder Referenzfoto mit einem lokalen CLIP-Modell durchsuchen, standardmäßig an.",
          "**Ereignisbeschreibungen.** Ein Satz pro Ereignis von einem Vision-Modell, abgebildet auf die eingebauten Tags von Protect.",
          "**Fremdkameras.** Der virtuelle AI Port ergänzt Erkennung für bis zu 10 HD-ONVIF-Kameras.",
          "**Gesichter, Kennzeichen, Sprache.** Standardmäßig aus; Gesichter fließen in die Gesichterliste von Protect.",
          "**Dashboard und Meldungen.** Eine lokale Statusseite sowie Webhooks und MQTT für Home Assistant oder ntfy."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Textsuche.** Geben Sie „red Tesla today“ in die Suchleiste von Protect ein.",
          "**Fotosuche.** Laden Sie ein Referenzfoto hoch, um ähnliche Ereignisse zu finden.",
          "**Smart Home benachrichtigen.** Senden Sie Beschreibungen per Webhook oder MQTT an Home Assistant oder ntfy.",
          "**Haushaltsmitglieder benennen.** Bei aktivierter Gesichtserkennung können Beschreibungen ihre Namen verwenden."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Diese Punkte stammen aus der Installations- und Fehlerbehebungs-Dokumentation des Entwicklers.**"
        ],
        items: [
          "**Blockierter Datenbank-Port.** Liefert Find Anything nichts, erreicht Protect PostgreSQL auf TCP 5432 womöglich nicht; UniFi Intrusion Prevention kann das blockieren.",
          "**Schalter in Protect 7.4.** Basic Understanding kann „On“ zeigen, obwohl AI Summary aus ist; aus- und wieder einschalten, dann übernehmen.",
          "**Start vor dem Setup.** Startet Compose zuerst, legt Docker config.yaml als Ordner an.",
          "**Docker Desktop oder OrbStack.** Deren NAT stört die Erkennung; nutzen Sie auf dem Mac Homebrew oder eine Linux-VM im Bridge-Modus.",
          "**Dashboard im Netz öffnen.** Es hat keine Anmeldung; setzen Sie `web.bind_host: 0.0.0.0` nur in einem vertrauenswürdigen LAN."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Lizenz",
        content: [
          "**Laut README läuft Keystone in Ihrem eigenen Netz ohne Cloud-Abo.** Modelle werden bei der ersten Nutzung geladen und gegen feste Prüfsummen geprüft. Wählen Sie einen gehosteten Vision-Anbieter wie OpenAI oder Anthropic, gehen Einzelbilder an diesen Anbieter, und seine Regeln gelten. Eine eigene Datenschutzerklärung hat die Website nicht."
        ],
        callouts: [
          {
            type: "note",
            text: "Gesichts-, Kennzeichen- und Spracherkennung sind örtlich reguliert, etwa durch Gesetze zu biometrischen Daten, die DSGVO und Aufnahmeeinwilligungen; der Entwickler rät, die Regeln vor Ort zu prüfen. Die Standardgewichte für Gesichter gelten nur für nichtkommerzielle Forschung. Keine Rechtsberatung."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Wettbewerber und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[Frigate](/de/power-local-llm/frigate-review)",
            Plattformen: "Linux, Mac",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Eigener NVR mit eigenen Aufnahmen und App"
          },
          {
            App: "[LLM Vision](/de/power-local-llm/llm-vision-review)",
            Plattformen: "Selbst gehostet",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wesentlicher Unterschied": "Home-Assistant-Integration, die Bilder an ein Vision-Modell schickt"
          },
          {
            App: "[Scrypted](/de/power-local-llm/scrypted-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / gemischt",
            "Wesentlicher Unterschied": "Kamera-Brücke; die Keystone-Doku nennt sie für Nest-Kameras"
          }
        ],
        note: "Kurzbeschreibungen aus unseren eigenen Berichten."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Brauche ich den AI Key oder AI Port von Ubiquiti?",
            a: "Nein. Laut Entwickler ersetzt Keystone beide; Protect nimmt es als virtuellen AI Key und optional als virtuellen AI Port auf."
          },
          {
            q: "Kann ich auf Deutsch suchen?",
            a: "Ja, offline, wenn Sie die deutsche Suchsprache mit Wörterbuch-Übersetzung in der Konfiguration einschalten; standardmäßig ist die Suche englisch."
          },
          {
            q: "Nimmt es Video auf?",
            a: "Nein. Laut FAQ ist es kein NVR und zeichnet nichts auf; die Aufnahme bleibt bei Protect."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Keystone passt für UniFi-Protect-Besitzer, die KI-Suche ohne Ubiquiti-Hardware wollen und einen Host sowie für Beschreibungen ein Vision-Modell einrichten können. Wer in einer anderen Sprache als Englisch, Niederländisch, Französisch, Deutsch oder Russisch sucht, tippt englische Anfragen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website und FAQ](https://keystone.armstr.ng) — Produktseite, gelesen am 25. Dezember 2026",
          "[README](https://github.com/seeARMS/keystone/blob/main/README.md) — Funktionen, Installation, Lizenz, Hinweise",
          "[Version 0.1.15](https://github.com/seeARMS/keystone/releases/tag/v0.1.15) — Version und Datum",
          "[Doku zu Ereignisbeschreibungen](https://keystone.armstr.ng/docs/features/event-descriptions/) — Bedarf an Vision-Modellen und Anbieter",
          "[Doku zu Suchsprachen](https://keystone.armstr.ng/docs/features/languages/) — unterstützte Suchsprachen",
          "[Doku zu Architektur und Sicherheit](https://keystone.armstr.ng/docs/reference/architecture-and-security/) — Protokollverhalten"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Frigate](/de/power-local-llm/frigate-review) — eigener NVR mit optionalen lokalen Beschreibungen.",
          "[LLM Vision](/de/power-local-llm/llm-vision-review) — Home-Assistant-Integration für Kameraanalyse.",
          "[Scrypted](/de/power-local-llm/scrypted-review) — Kamera-Brücke für HomeKit und ONVIF.",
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
    theme: "Local AI Smart Home & Security",
    title: "Avis Keystone : AI Key virtuel gratuit pour UniFi Protect",
    seoTitle: "Avis Keystone : AI Key virtuel gratuit pour UniFi Protect",
    intro: "[Keystone](https://keystone.armstr.ng) est un logiciel gratuit que UniFi Protect adopte comme AI Key virtuel, et en option comme AI Port : la recherche et la détection tournent alors sur un ordinateur que vous possédez déjà. La dernière version est la 0.1.15 du 16 décembre 2026, et le dépôt a reçu des commits le 31 décembre 2026.",
    metaDescription: "Keystone est une AI Key UniFi virtuelle et gratuite : cherchez les événements Protect en langage naturel, avec détections sur caméras tierces, en local.",
    twitterDescription: "Keystone est une AI Key UniFi virtuelle et gratuite : cherchez les événements Protect en langage naturel, avec détections sur caméras tierces, en local.",
    audience: "Propriétaires d’UniFi Protect qui veulent une recherche en langage courant et des détections sans matériel d’IA Ubiquiti et peuvent faire tourner un petit hôte sur le réseau des caméras.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Keystone aperçu",
    targetKeywords: [
      "keystone",
      "keystone unifi protect",
      "ai key virtuel unifi",
      "unifi ai port gratuit",
      "unifi protect ia locale",
      "keystone github"
    ],
    current_models_mentioned: [
      "qwen3.5:9b",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[Keystone](https://keystone.armstr.ng) permet à UniFi Protect d’utiliser un ordinateur de votre réseau comme AI Key virtuel : vous cherchez les événements en langage courant et ajoutez des détections aux caméras tierces.**  **La recherche et les détections s’exécutent sur votre propre réseau.**",
    quickAnswerTop: {
      fr: {
        question: "Qu’apporte Keystone à UniFi Protect ?",
        answer: "Une recherche en anglais courant et par photo dans la barre de recherche de Protect, exécutée en local sur le processeur. Les descriptions d’événements s’ajoutent et exigent un modèle de vision : Ollama sur un ordinateur avec GPU, un modèle OpenVINO intégré sur une machine Intel ou une API hébergée.",
        bullets: [
          "Gratuit, open source sous Apache-2.0.",
          "Exige UniFi Protect 7.3 ou plus.",
          "La recherche est en anglais par défaut.",
          "Une API hébergée reçoit les images."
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
        label: "Avant d’installer Keystone",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Keystone ?",
        anchor: "what-is-keystone"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Comment installer Keystone",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Ce que fait l’appli",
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
        label: "Flux de données et licence",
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
            text: "Keystone est un programme gratuit et open source qui remplace l’AI Key et l’AI Port d’Ubiquiti : Protect l’adopte comme appareil virtuel et lui confie la recherche et les détections."
          },
          {
            type: "plain-terms",
            text: "Vous l’installez sur un ordinateur du réseau des caméras, l’adoptez dans Protect et activez les fonctions voulues."
          }
        ],
        items: [
          "Version 0.1.15 du 16 décembre 2026 ; commits le 31 décembre 2026.",
          "Fonctionne avec les caméras UniFi et, via l’AI Port virtuel, avec des caméras ONVIF tierces.",
          "Non officiel : le README dit n’avoir aucun lien avec Ubiquiti.",
          "Visages, plaques et parole sont désactivés par défaut."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet article repose sur le site et le dépôt publiés par le développeur. La reconnaissance des visages, des plaques et de la parole est réglementée dans certains pays ; vérifiez d’abord les règles locales."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Keystone",
        content: "**Vérifiez votre version de Protect, où tournera le modèle de vision et dans quelle langue vous cherchez.**",
        items: [
          "**Version de Protect :** UniFi Protect 7.3 ou plus ; le README cite des tests sur 7.3.74, 7.4.112 et 7.4.114.",
          "**Modèle de vision :** les descriptions en exigent un. Lancez-le avec Ollama sur une machine à GPU, utilisez le modèle OpenVINO intégré sur x86-64, ou une API hébergée, qui envoie des images au fournisseur.",
          "**Langue de recherche :** anglais par défaut ; la [documentation](https://keystone.armstr.ng/docs/features/languages/) cite néerlandais, français, allemand et russe hors ligne, et aucune autre.",
          "**Hôte :** une adresse IP fixe sur le même réseau que la console Protect, environ 4 Go de RAM, environ 8 Go avec toutes les fonctions. Sur Mac, utilisez Homebrew, pas Docker.",
          "**Non officiel :** il se présente à Protect comme l’AI Key d’Ubiquiti au niveau du protocole, et le README dit qu’Ubiquiti ne l’approuve pas.",
          "**Licence des modèles de visages :** les poids de visages par défaut ne sont autorisés que pour la recherche non commerciale."
        ]
      },
      overview: {
        id: "what-is-keystone",
        title: "Qu’est-ce que Keystone ?",
        content: [
          "**Keystone remplace par un logiciel l’AI Key et l’AI Port d’Ubiquiti.** Protect l’adopte dans la liste des appareils UniFi et lui confie les mêmes tâches de recherche et de détection, exécutées avec des modèles ouverts sur votre ordinateur. Le README décrit la recherche par texte ou photo, les descriptions d’événements, la reconnaissance des visages et des plaques, les transcriptions de la parole et les détections sur caméras tierces.",
          "Le développeur est Colin Armstrong, listé sous seeARMS sur [GitHub](https://github.com/seeARMS/keystone). Nous n’avons trouvé sur le site ni nom d’entreprise, ni politique de confidentialité, ni mentions légales."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Plusieurs méthodes d’installation existent ; toutes demandent une configuration sur un hôte du réseau Protect, puis l’adoption dans Protect.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[keystone.armstr.ng](https://keystone.armstr.ng)"
          },
          {
            Option: "Docker, Linux, NAS",
            "Comment l’obtenir": "[Guides d’installation](https://keystone.armstr.ng/docs/install/) : Docker Compose avec un script de configuration"
          },
          {
            Option: "Proxmox, Debian, Ubuntu",
            "Comment l’obtenir": "[Guides d’installation](https://keystone.armstr.ng/docs/install/) : conteneur ou installation native systemd"
          },
          {
            Option: "macOS 15 ou plus",
            "Comment l’obtenir": "[Guide Homebrew](https://keystone.armstr.ng/docs/install/macos/) : tap, configuration et commandes de démon"
          },
          {
            Option: "Home Assistant, Unraid",
            "Comment l’obtenir": "[Appli Home Assistant OS et Unraid Community Apps](https://keystone.armstr.ng/docs/install/)"
          }
        ],
        note: "Un terminal est nécessaire pour la plupart des méthodes. La page de version ne propose aucun fichier à télécharger : l’installation passe par les guides."
      },
      setup: {
        id: "setup",
        title: "Comment installer Keystone",
        content: [
          "**L’ordre suit le guide Docker Compose pour un hôte Linux ; les autres plateformes ont leur propre guide.**"
        ],
        numberedItems: [
          "Vérifiez que UniFi Protect est en 7.3 ou plus récent et donnez à l’hôte une adresse IP fixe sur le réseau de Protect.",
          "Téléchargez docker-compose.yml et setup-compose.py avec les commandes du [README](https://github.com/seeARMS/keystone), puis lancez `python3 setup-compose.py`.",
          "Saisissez l’adresse IP de votre console Protect et, pour les descriptions, l’adresse de votre serveur Ollama ou IA ; appuyez sur Entrée pour passer.",
          "Lancez `docker compose up -d` ; le premier démarrage télécharge les modèles.",
          "Dans UniFi Protect, ouvrez UniFi Devices et adoptez l’AI Key ; si Protect le demande, le premier identifiant est ubnt / ubnt, et Protect le renouvelle à l’adoption.",
          "Activez Basic Understanding (7.3 : Basic Object Recognition) dans Settings → Intelligence, ainsi que Smart Detections pour chaque caméra."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        content: [
          "**Les chiffres viennent de la documentation de dimensionnement du développeur.**"
        ],
        items: [
          "**Recherche et détection sur caméras tierces :** sur le processeur avec environ 4 Go de RAM ; environ 2 Go avec des réglages allégés.",
          "**Toutes les fonctions activées :** prévoyez environ 8 Go de RAM.",
          "**Descriptions locales :** un GPU avec 6 à 12 Go de VRAM ou un Mac Apple Silicon ; la documentation estime 2 à 5 secondes par description.",
          "**NVIDIA :** l’accélération CUDA exige un pilote compatible CUDA 13.0.",
          "**Google Coral :** non pris en charge."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        columns: [
          "Tâche",
          "Option",
          "Où elle s’exécute"
        ],
        rows: [
          {
            "Tâche": "Recherche",
            Option: "CLIP ViT-L/14 (par défaut)",
            "Où elle s’exécute": "Votre ordinateur, processeur"
          },
          {
            "Tâche": "Descriptions",
            Option: "Ollama : qwen3.5:9b (par défaut) ou qwen3.5:4b",
            "Où elle s’exécute": "Votre hôte Ollama"
          },
          {
            "Tâche": "Descriptions",
            Option: "LM Studio, llama.cpp, vLLM ou oMLX (compatible OpenAI)",
            "Où elle s’exécute": "Un serveur que vous gérez"
          },
          {
            "Tâche": "Descriptions",
            Option: "Qwen3-VL intégré via OpenVINO (x86-64)",
            "Où elle s’exécute": "Dans Keystone"
          },
          {
            "Tâche": "Transcriptions vocales",
            Option: "Whisper (désactivé par défaut)",
            "Où elle s’exécute": "Votre ordinateur"
          }
        ],
        note: "Les API hébergées d’OpenAI, Anthropic ou Gemini sont facultatives ; les images des événements partent alors chez ce fournisseur."
      },
      features: {
        id: "key-features",
        title: "Ce que fait l’appli",
        content: [
          "**Voici comment le développeur décrit chaque fonction.**"
        ],
        items: [
          "**Find Anything.** Recherche des événements Protect par texte ou photo de référence avec un modèle CLIP local, activée par défaut.",
          "**Descriptions d’événements.** Une phrase par événement fournie par un modèle de vision, rattachée aux étiquettes intégrées de Protect.",
          "**Caméras tierces.** L’AI Port virtuel ajoute des détections pour jusqu’à 10 caméras ONVIF HD.",
          "**Visages, plaques, parole.** Désactivés par défaut ; les visages alimentent la liste Visages de Protect.",
          "**Tableau de bord et alertes.** Une page d’état locale, plus webhooks et MQTT pour Home Assistant ou ntfy."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Recherche par texte.** Saisissez « red Tesla today » dans la barre de recherche de Protect.",
          "**Recherche par photo.** Envoyez une photo de référence pour retrouver des événements similaires.",
          "**Notifier la maison connectée.** Envoyez les descriptions à Home Assistant ou ntfy par webhook ou MQTT.",
          "**Nommer les membres du foyer.** Avec la reconnaissance faciale activée, les légendes peuvent employer leurs noms."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**Ces points viennent de la documentation d’installation et de dépannage du développeur.**"
        ],
        items: [
          "**Port de base de données bloqué.** Si Find Anything ne renvoie rien, Protect n’atteint peut-être pas PostgreSQL sur TCP 5432 ; la prévention d’intrusion UniFi peut le bloquer.",
          "**Interrupteur de Protect 7.4.** Basic Understanding peut afficher « On » alors qu’AI Summary est désactivé ; éteignez puis rallumez, puis appliquez.",
          "**Démarrer avant la configuration.** Si Compose démarre en premier, Docker crée config.yaml comme un dossier.",
          "**Docker Desktop ou OrbStack.** Leur NAT casse la découverte ; utilisez Homebrew sur Mac ou une VM Linux en pont.",
          "**Ouvrir le tableau de bord au réseau.** Il n’a pas de connexion ; ne réglez `web.bind_host: 0.0.0.0` que sur un réseau local de confiance."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et licence",
        content: [
          "**Selon le README, Keystone tourne sur votre propre réseau, sans abonnement cloud.** Les modèles se téléchargent à la première utilisation et sont vérifiés par des empreintes fixées. Si vous choisissez un fournisseur de vision hébergé comme OpenAI ou Anthropic, les images d’événements partent chez lui et ses règles s’appliquent. Le site n’a pas de politique de confidentialité propre."
        ],
        callouts: [
          {
            type: "note",
            text: "La reconnaissance des visages, des plaques et de la parole est encadrée selon les lieux, par exemple par des lois sur les données biométriques, le RGPD et le consentement à l’enregistrement ; le développeur conseille de vérifier les règles locales. Les poids de visages par défaut sont réservés à la recherche non commerciale. Ce n’est pas un avis juridique."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Appli: "[Frigate](/fr/power-local-llm/frigate-review)",
            Plateformes: "Linux, Mac",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "NVR distinct avec ses propres enregistrements et son appli"
          },
          {
            Appli: "[LLM Vision](/fr/power-local-llm/llm-vision-review)",
            Plateformes: "Auto-hébergé",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Intégration Home Assistant qui envoie des images à un modèle de vision"
          },
          {
            Appli: "[Scrypted](/fr/power-local-llm/scrypted-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / mixte",
            "Différence principale": "Pont de caméras ; la doc de Keystone le cite pour Nest"
          }
        ],
        note: "Descriptions courtes tirées de nos propres articles."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Ai-je besoin de l’AI Key ou de l’AI Port d’Ubiquiti ?",
            a: "Non. Selon le développeur, Keystone les remplace ; Protect l’adopte comme AI Key virtuel et, en option, AI Port virtuel."
          },
          {
            q: "Puis-je chercher en français ?",
            a: "Oui, hors ligne, si vous activez la langue de recherche française avec la traduction par dictionnaire dans la configuration ; par défaut la recherche est en anglais."
          },
          {
            q: "Enregistre-t-il la vidéo ?",
            a: "Non. Selon la FAQ, ce n’est pas un NVR et il n’enregistre rien ; l’enregistrement reste dans Protect."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Keystone convient aux propriétaires d’UniFi Protect qui veulent une recherche par IA sans matériel Ubiquiti et savent configurer un hôte et, pour les descriptions, un modèle de vision. Si vous cherchez dans une langue autre que l’anglais, le néerlandais, le français, l’allemand ou le russe, saisissez des requêtes en anglais."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site web et FAQ](https://keystone.armstr.ng) — page produit, lue le 25 décembre 2026",
          "[README](https://github.com/seeARMS/keystone/blob/main/README.md) — fonctions, installation, licence, mentions",
          "[Version 0.1.15](https://github.com/seeARMS/keystone/releases/tag/v0.1.15) — version et date",
          "[Doc sur les descriptions d’événements](https://keystone.armstr.ng/docs/features/event-descriptions/) — besoins en modèle de vision et fournisseurs",
          "[Doc sur les langues de recherche](https://keystone.armstr.ng/docs/features/languages/) — langues de recherche prises en charge",
          "[Doc sur l’architecture et la sécurité](https://keystone.armstr.ng/docs/reference/architecture-and-security/) — comportement du protocole"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Frigate](/fr/power-local-llm/frigate-review) — NVR distinct avec descriptions locales en option.",
          "[LLM Vision](/fr/power-local-llm/llm-vision-review) — intégration Home Assistant pour l’analyse des caméras.",
          "[Scrypted](/fr/power-local-llm/scrypted-review) — pont de caméras pour HomeKit et ONVIF.",
          "[Répertoire des logiciels d’IA locale](/fr/directory)"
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
    theme: "Local AI Smart Home & Security",
    title: "Reseña de Keystone: AI Key virtual gratis para UniFi",
    seoTitle: "Reseña de Keystone: AI Key virtual gratis para UniFi",
    intro: "[Keystone](https://keystone.armstr.ng) es un software gratuito que UniFi Protect adopta como AI Key virtual y, opcionalmente, como AI Port, de modo que la búsqueda y las detecciones se ejecutan en un ordenador que ya tienes. La última versión es la 0.1.15 del 16 de diciembre de 2026, y el repositorio recibió cambios el 31 de diciembre de 2026.",
    metaDescription: "Keystone es una AI Key de UniFi virtual y gratuita: busca eventos de Protect en lenguaje natural y obtén detecciones en cámaras de terceros, en tu red.",
    twitterDescription: "Keystone es una AI Key de UniFi virtual y gratuita: busca eventos de Protect en lenguaje natural y obtén detecciones en cámaras de terceros, en tu red.",
    audience: "Propietarios de UniFi Protect que quieren búsqueda en lenguaje natural y detecciones sin comprar hardware de IA de Ubiquiti y pueden mantener un pequeño host en la red de las cámaras.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Keystone reseña",
    targetKeywords: [
      "keystone",
      "keystone unifi protect",
      "ai key virtual unifi",
      "unifi ai port gratis",
      "unifi protect ia local",
      "keystone github"
    ],
    current_models_mentioned: [
      "qwen3.5:9b",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[Keystone](https://keystone.armstr.ng) deja que UniFi Protect use un equipo de tu red como AI Key virtual, para buscar eventos en lenguaje natural y añadir detecciones a cámaras de terceros.**  **La búsqueda y las detecciones se ejecutan en tu propia red.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué aporta Keystone a UniFi Protect?",
        answer: "Búsqueda en inglés corriente y por foto en la propia barra de búsqueda de Protect, ejecutada en local en la CPU. Las descripciones de eventos son un extra y necesitan un modelo de visión: Ollama en un equipo con GPU, un modelo OpenVINO integrado en un equipo Intel o una API alojada.",
        bullets: [
          "Gratis, código abierto Apache-2.0.",
          "Requiere UniFi Protect 7.3 o superior.",
          "La búsqueda es en inglés por defecto.",
          "Una API alojada recibe los fotogramas."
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
        label: "Antes de instalar Keystone",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Keystone?",
        anchor: "what-is-keystone"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Keystone",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Qué hace",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y licencia",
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
            text: "Keystone es un programa gratuito y de código abierto que sustituye al AI Key y al AI Port de Ubiquiti: Protect lo adopta como dispositivo virtual y le envía las tareas de búsqueda y detección."
          },
          {
            type: "plain-terms",
            text: "Lo instalas en un equipo de la red de las cámaras, lo adoptas en Protect y activas las funciones que quieras."
          }
        ],
        items: [
          "Versión 0.1.15, 16 de diciembre de 2026; cambios el 31 de diciembre de 2026.",
          "Funciona con cámaras UniFi y, mediante el AI Port virtual, con cámaras ONVIF de terceros.",
          "No oficial: el README dice que no tiene relación con Ubiquiti.",
          "Caras, matrículas y voz vienen desactivadas por defecto."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba práctica: esta reseña se basa en el sitio y el repositorio publicados por el desarrollador. El reconocimiento de caras, matrículas y voz está regulado en algunos lugares; consulta antes la normativa local."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Keystone",
        content: "**Comprueba tu versión de Protect, dónde correrá el modelo de visión y en qué idioma buscas.**",
        items: [
          "**Versión de Protect:** UniFi Protect 7.3 o superior; el README cita pruebas con 7.3.74, 7.4.112 y 7.4.114.",
          "**Modelo de visión:** las descripciones necesitan uno. Ejecútalo con Ollama en un equipo con GPU, usa el modelo OpenVINO integrado en x86-64 o una API alojada, que envía fotogramas al proveedor.",
          "**Idioma de búsqueda:** inglés por defecto; la [documentación](https://keystone.armstr.ng/docs/features/languages/) cita neerlandés, francés, alemán y ruso sin conexión, y ningún otro.",
          "**Host:** una IP fija en la misma red que la consola de Protect, unos 4 GB de RAM y unos 8 GB con todas las funciones. En Mac usa Homebrew, no Docker.",
          "**No oficial:** se presenta ante Protect como el AI Key de Ubiquiti a nivel de protocolo, y el README dice que Ubiquiti no lo respalda.",
          "**Licencia de los modelos de caras:** los pesos de caras por defecto solo están licenciados para investigación no comercial."
        ]
      },
      overview: {
        id: "what-is-keystone",
        title: "¿Qué es Keystone?",
        content: [
          "**Keystone sustituye con software al AI Key y al AI Port de Ubiquiti.** Protect lo adopta en la lista de dispositivos UniFi y le pasa los mismos trabajos de búsqueda y detección, que se ejecutan con modelos abiertos en tu equipo. El README describe búsqueda por texto o foto, descripciones de eventos, reconocimiento de caras y matrículas, transcripciones de voz y detecciones en cámaras de terceros.",
          "El desarrollador es Colin Armstrong, listado como seeARMS en [GitHub](https://github.com/seeARMS/keystone). En el sitio no encontramos nombre de empresa, política de privacidad ni aviso legal."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Hay varias vías de instalación; todas requieren configurar un host en la red de Protect y luego adoptarlo en Protect.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[keystone.armstr.ng](https://keystone.armstr.ng)"
          },
          {
            "Opción": "Docker, Linux, NAS",
            "Cómo conseguirlo": "[Guías de instalación](https://keystone.armstr.ng/docs/install/): Docker Compose con un script de configuración"
          },
          {
            "Opción": "Proxmox, Debian, Ubuntu",
            "Cómo conseguirlo": "[Guías de instalación](https://keystone.armstr.ng/docs/install/): contenedor o instalación nativa con systemd"
          },
          {
            "Opción": "macOS 15 o superior",
            "Cómo conseguirlo": "[Guía de Homebrew](https://keystone.armstr.ng/docs/install/macos/): tap, configuración y comandos de demonio"
          },
          {
            "Opción": "Home Assistant, Unraid",
            "Cómo conseguirlo": "[App de Home Assistant OS y Unraid Community Apps](https://keystone.armstr.ng/docs/install/)"
          }
        ],
        note: "En la mayoría de las vías hace falta una terminal. La página de versiones no ofrece archivos descargables: la instalación va por las guías."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Keystone",
        content: [
          "**El orden sigue la guía de Docker Compose para un host Linux; las demás plataformas tienen su propia guía.**"
        ],
        numberedItems: [
          "Comprueba que UniFi Protect sea 7.3 o posterior y asigna al host una IP fija en la red de Protect.",
          "Descarga docker-compose.yml y setup-compose.py con los comandos del [README](https://github.com/seeARMS/keystone) y ejecuta `python3 setup-compose.py`.",
          "Introduce la IP de tu consola Protect y, para las descripciones, la dirección de tu servidor Ollama o de IA; pulsa Enter para omitirlo.",
          "Ejecuta `docker compose up -d`; el primer arranque descarga los modelos.",
          "En UniFi Protect, abre UniFi Devices y adopta el AI Key; si Protect lo pide, el primer acceso es ubnt / ubnt y Protect lo cambia al adoptar.",
          "Activa Basic Understanding (7.3: Basic Object Recognition) en Settings → Intelligence y Smart Detections en cada cámara."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Las cifras proceden de la documentación de dimensionamiento del desarrollador.**"
        ],
        items: [
          "**Búsqueda y detecciones de cámaras de terceros:** en la CPU con unos 4 GB de RAM; unos 2 GB con ajustes ligeros.",
          "**Con todas las funciones:** prevé unos 8 GB de RAM.",
          "**Descripciones locales:** una GPU con 6–12 GB de VRAM o un Mac con Apple Silicon; la documentación estima 2–5 segundos por descripción.",
          "**NVIDIA:** la aceleración CUDA exige un controlador compatible con CUDA 13.0.",
          "**Google Coral:** no es compatible."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        columns: [
          "Tarea",
          "Opción",
          "Dónde se ejecuta"
        ],
        rows: [
          {
            Tarea: "Búsqueda",
            "Opción": "CLIP ViT-L/14 (por defecto)",
            "Dónde se ejecuta": "Tu equipo, CPU"
          },
          {
            Tarea: "Descripciones",
            "Opción": "Ollama: qwen3.5:9b (por defecto) o qwen3.5:4b",
            "Dónde se ejecuta": "Tu host Ollama"
          },
          {
            Tarea: "Descripciones",
            "Opción": "LM Studio, llama.cpp, vLLM u oMLX (compatible con OpenAI)",
            "Dónde se ejecuta": "Un servidor propio"
          },
          {
            Tarea: "Descripciones",
            "Opción": "Qwen3-VL integrado mediante OpenVINO (x86-64)",
            "Dónde se ejecuta": "Dentro de Keystone"
          },
          {
            Tarea: "Transcripciones de voz",
            "Opción": "Whisper (desactivado por defecto)",
            "Dónde se ejecuta": "Tu equipo"
          }
        ],
        note: "Las API alojadas de OpenAI, Anthropic o Gemini son opcionales; en ese caso los fotogramas van a ese proveedor."
      },
      features: {
        id: "key-features",
        title: "Qué hace",
        content: [
          "**Así describe el desarrollador cada función.**"
        ],
        items: [
          "**Find Anything.** Busca eventos de Protect por texto o foto de referencia con un modelo CLIP local, activada por defecto.",
          "**Descripciones de eventos.** Una frase por evento de un modelo de visión, asignada a las etiquetas integradas de Protect.",
          "**Cámaras de terceros.** El AI Port virtual añade detecciones para hasta 10 cámaras ONVIF HD.",
          "**Caras, matrículas, voz.** Desactivadas por defecto; las caras alimentan la lista de Caras de Protect.",
          "**Panel y avisos.** Una página de estado local, más webhooks y MQTT para Home Assistant o ntfy."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Buscar por texto.** Escribe «red Tesla today» en la barra de búsqueda de Protect.",
          "**Buscar por foto.** Sube una foto de referencia para encontrar eventos parecidos.",
          "**Avisar a tu casa conectada.** Envía las descripciones a Home Assistant o ntfy por webhook o MQTT.",
          "**Nombrar a los de casa.** Con el reconocimiento facial activado, los textos pueden usar sus nombres."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**Proceden de la documentación de instalación y resolución de problemas del desarrollador.**"
        ],
        items: [
          "**Puerto de base de datos bloqueado.** Si Find Anything no devuelve nada, quizá Protect no llega a PostgreSQL en TCP 5432; la prevención de intrusiones de UniFi puede bloquearlo.",
          "**Interruptor de Protect 7.4.** Basic Understanding puede verse activado con AI Summary apagado; desactívalo, actívalo y aplica.",
          "**Arrancar antes de configurar.** Si Compose arranca primero, Docker crea config.yaml como carpeta.",
          "**Docker Desktop u OrbStack.** Su NAT rompe el descubrimiento; usa Homebrew en Mac o una VM Linux en modo puente.",
          "**Abrir el panel a la red.** No tiene inicio de sesión; pon `web.bind_host: 0.0.0.0` solo en una red local de confianza."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y licencia",
        content: [
          "**Según el README, Keystone funciona en tu propia red sin suscripción en la nube.** Los modelos se descargan en el primer uso y se comprueban con hashes fijados. Si eliges un proveedor de visión alojado como OpenAI o Anthropic, los fotogramas de los eventos van a ese proveedor y se aplican sus reglas. El sitio no tiene una política de privacidad propia."
        ],
        callouts: [
          {
            type: "note",
            text: "El reconocimiento de caras, matrículas y voz está regulado en algunos lugares, por ejemplo por leyes de datos biométricos, el RGPD y las normas de consentimiento para grabar; el desarrollador aconseja revisar las normas locales. Los pesos de caras por defecto son solo para investigación no comercial. Esto no es asesoramiento legal."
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
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Frigate](/es/power-local-llm/frigate-review)",
            Plataformas: "Linux, Mac",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "NVR aparte con sus propias grabaciones y app"
          },
          {
            App: "[LLM Vision](/es/power-local-llm/llm-vision-review)",
            Plataformas: "Autoalojado",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Integración de Home Assistant que envía imágenes a un modelo de visión"
          },
          {
            App: "[Scrypted](/es/power-local-llm/scrypted-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / mixta",
            "Diferencia clave": "Puente de cámaras; la doc de Keystone lo cita para Nest"
          }
        ],
        note: "Descripciones breves tomadas de nuestras propias reseñas."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito el AI Key o el AI Port de Ubiquiti?",
            a: "No. Según el desarrollador, Keystone los sustituye; Protect lo adopta como AI Key virtual y, de forma opcional, AI Port virtual."
          },
          {
            q: "¿Puedo buscar en español?",
            a: "La documentación lista inglés más neerlandés, francés, alemán y ruso, y no español; escribe las consultas en inglés."
          },
          {
            q: "¿Graba vídeo?",
            a: "No. Según las preguntas frecuentes no es un NVR y no graba nada; la grabación sigue en Protect."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Keystone encaja si tienes UniFi Protect, quieres búsqueda con IA sin hardware de Ubiquiti y puedes montar un host y, para las descripciones, un modelo de visión. Si buscas en un idioma distinto del inglés, neerlandés, francés, alemán o ruso, escribe las consultas en inglés."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web y preguntas frecuentes](https://keystone.armstr.ng) — página del producto, leída el 25 de diciembre de 2026",
          "[README](https://github.com/seeARMS/keystone/blob/main/README.md) — funciones, instalación, licencia, avisos",
          "[Versión 0.1.15](https://github.com/seeARMS/keystone/releases/tag/v0.1.15) — versión y fecha",
          "[Doc de descripciones de eventos](https://keystone.armstr.ng/docs/features/event-descriptions/) — necesidades de modelo de visión y proveedores",
          "[Doc de idiomas de búsqueda](https://keystone.armstr.ng/docs/features/languages/) — idiomas de búsqueda admitidos",
          "[Doc de arquitectura y seguridad](https://keystone.armstr.ng/docs/reference/architecture-and-security/) — comportamiento del protocolo"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Frigate](/es/power-local-llm/frigate-review) — NVR aparte con descripciones locales opcionales.",
          "[LLM Vision](/es/power-local-llm/llm-vision-review) — integración de Home Assistant para analizar cámaras.",
          "[Scrypted](/es/power-local-llm/scrypted-review) — puente de cámaras para HomeKit y ONVIF.",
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
    theme: "Local AI Smart Home & Security",
    title: "Análise do Keystone: AI Key virtual grátis para UniFi",
    seoTitle: "Análise do Keystone: AI Key virtual grátis para UniFi",
    intro: "[Keystone](https://keystone.armstr.ng) é um software gratuito que o UniFi Protect adota como AI Key virtual e, opcionalmente, como AI Port, para que a busca e as detecções rodem em um computador que você já tem. A versão mais recente é a 0.1.15, de 16 de dezembro de 2026, e o repositório recebeu commits em 31 de dezembro de 2026.",
    metaDescription: "Keystone é uma AI Key UniFi virtual e gratuita: busque eventos do Protect em linguagem natural e tenha detecções em câmeras de terceiros, na sua rede.",
    twitterDescription: "Keystone é uma AI Key UniFi virtual e gratuita: busque eventos do Protect em linguagem natural e tenha detecções em câmeras de terceiros, na sua rede.",
    audience: "Donos de UniFi Protect que querem busca em linguagem natural e detecções sem comprar hardware de IA da Ubiquiti e podem manter um pequeno host na rede das câmeras.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Keystone resenha",
    targetKeywords: [
      "keystone",
      "keystone unifi protect",
      "ai key virtual unifi",
      "unifi ai port grátis",
      "unifi protect ia local",
      "keystone github"
    ],
    current_models_mentioned: [
      "qwen3.5:9b",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O [Keystone](https://keystone.armstr.ng) deixa o UniFi Protect usar um computador da sua rede como AI Key virtual, para buscar eventos em linguagem natural e adicionar detecções a câmeras de terceiros.**  **A busca e as detecções rodam na sua própria rede.**",
    quickAnswerTop: {
      pt: {
        question: "O que o Keystone acrescenta ao UniFi Protect?",
        answer: "Busca em inglês simples e por foto na própria barra de busca do Protect, rodando localmente na CPU. As descrições de eventos são um extra e exigem um modelo de visão: Ollama em um computador com GPU, um modelo OpenVINO integrado em uma máquina Intel ou uma API hospedada.",
        bullets: [
          "Grátis, código aberto Apache-2.0.",
          "Exige UniFi Protect 7.3 ou superior.",
          "A busca é em inglês por padrão.",
          "Uma API hospedada recebe os quadros."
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
        label: "Antes de instalar o Keystone",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Keystone?",
        anchor: "what-is-keystone"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Keystone",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "O que ele faz",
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
        label: "Fluxo de dados e licença",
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
        label: "Leituras relacionadas",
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
            text: "O Keystone é um programa gratuito e de código aberto que substitui o AI Key e o AI Port da Ubiquiti: o Protect o adota como dispositivo virtual e envia a ele as tarefas de busca e detecção."
          },
          {
            type: "plain-terms",
            text: "Você o instala em um computador da rede das câmeras, o adota no Protect e liga os recursos que quiser."
          }
        ],
        items: [
          "Versão 0.1.15, 16 de dezembro de 2026; commits em 31 de dezembro de 2026.",
          "Funciona com câmeras UniFi e, pelo AI Port virtual, com câmeras ONVIF de terceiros.",
          "Não oficial: o README diz que não tem ligação com a Ubiquiti.",
          "Rostos, placas e fala vêm desligados por padrão."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática: esta análise se baseia no site e no repositório publicados pelo desenvolvedor. O reconhecimento de rostos, placas e fala é regulamentado em alguns lugares; consulte antes as regras locais."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Keystone",
        content: "**Confira sua versão do Protect, onde o modelo de visão vai rodar e em que idioma você busca.**",
        items: [
          "**Versão do Protect:** UniFi Protect 7.3 ou superior; o README cita testes com 7.3.74, 7.4.112 e 7.4.114.",
          "**Modelo de visão:** as descrições precisam de um. Rode-o com Ollama em uma máquina com GPU, use o modelo OpenVINO integrado em x86-64 ou uma API hospedada, que envia quadros ao provedor.",
          "**Idioma de busca:** inglês por padrão; a [documentação](https://keystone.armstr.ng/docs/features/languages/) cita holandês, francês, alemão e russo off-line, e nenhum outro.",
          "**Host:** um IP fixo na mesma rede do console do Protect, cerca de 4 GB de RAM e cerca de 8 GB com todos os recursos. No Mac use o Homebrew, não o Docker.",
          "**Não oficial:** ele se apresenta ao Protect como o AI Key da Ubiquiti no nível do protocolo, e o README diz que a Ubiquiti não o endossa.",
          "**Licença dos modelos de rostos:** os pesos de rostos padrão são licenciados só para pesquisa não comercial."
        ]
      },
      overview: {
        id: "what-is-keystone",
        title: "O que é o Keystone?",
        content: [
          "**O Keystone substitui por software o AI Key e o AI Port da Ubiquiti.** O Protect o adota na lista de dispositivos UniFi e passa a ele os mesmos trabalhos de busca e detecção, executados com modelos abertos no seu computador. O README descreve busca por texto ou foto, descrições de eventos, reconhecimento de rostos e placas, transcrições de fala e detecções em câmeras de terceiros.",
          "O desenvolvedor é Colin Armstrong, listado como seeARMS no [GitHub](https://github.com/seeARMS/keystone). No site não encontramos nome de empresa, política de privacidade nem aviso legal."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Há várias vias de instalação; todas exigem configurar um host na rede do Protect e depois adotá-lo no Protect.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[keystone.armstr.ng](https://keystone.armstr.ng)"
          },
          {
            "Opção": "Docker, Linux, NAS",
            "Como obter": "[Guias de instalação](https://keystone.armstr.ng/docs/install/): Docker Compose com script de configuração"
          },
          {
            "Opção": "Proxmox, Debian, Ubuntu",
            "Como obter": "[Guias de instalação](https://keystone.armstr.ng/docs/install/): contêiner ou instalação nativa com systemd"
          },
          {
            "Opção": "macOS 15 ou superior",
            "Como obter": "[Guia do Homebrew](https://keystone.armstr.ng/docs/install/macos/): tap, configuração e comandos de daemon"
          },
          {
            "Opção": "Home Assistant, Unraid",
            "Como obter": "[App do Home Assistant OS e Unraid Community Apps](https://keystone.armstr.ng/docs/install/)"
          }
        ],
        note: "Na maioria das vias é preciso um terminal. A página de versões não oferece arquivos para baixar: a instalação segue os guias."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Keystone",
        content: [
          "**A ordem segue o guia de Docker Compose para um host Linux; as outras plataformas têm guias próprios.**"
        ],
        numberedItems: [
          "Verifique se o UniFi Protect é 7.3 ou mais novo e dê ao host um IP fixo na rede do Protect.",
          "Baixe docker-compose.yml e setup-compose.py com os comandos do [README](https://github.com/seeARMS/keystone) e execute `python3 setup-compose.py`.",
          "Informe o IP do seu console Protect e, para as descrições, o endereço do seu servidor Ollama ou de IA; pressione Enter para pular.",
          "Execute `docker compose up -d`; a primeira inicialização baixa os modelos.",
          "No UniFi Protect, abra UniFi Devices e adote o AI Key; se o Protect pedir, o primeiro login é ubnt / ubnt, e o Protect o troca na adoção.",
          "Ative Basic Understanding (7.3: Basic Object Recognition) em Settings → Intelligence e Smart Detections em cada câmera."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Os números vêm da documentação de dimensionamento do desenvolvedor.**"
        ],
        items: [
          "**Busca e detecções de câmeras de terceiros:** rodam na CPU com cerca de 4 GB de RAM; cerca de 2 GB com ajustes leves.",
          "**Com todos os recursos:** planeje cerca de 8 GB de RAM.",
          "**Descrições locais:** uma GPU com 6–12 GB de VRAM ou um Mac com Apple Silicon; a documentação estima 2–5 segundos por descrição.",
          "**NVIDIA:** a aceleração CUDA exige um driver compatível com CUDA 13.0.",
          "**Google Coral:** sem suporte."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        columns: [
          "Tarefa",
          "Opção",
          "Onde roda"
        ],
        rows: [
          {
            Tarefa: "Busca",
            "Opção": "CLIP ViT-L/14 (padrão)",
            "Onde roda": "Seu computador, CPU"
          },
          {
            Tarefa: "Descrições",
            "Opção": "Ollama: qwen3.5:9b (padrão) ou qwen3.5:4b",
            "Onde roda": "Seu host Ollama"
          },
          {
            Tarefa: "Descrições",
            "Opção": "LM Studio, llama.cpp, vLLM ou oMLX (compatível com OpenAI)",
            "Onde roda": "Um servidor seu"
          },
          {
            Tarefa: "Descrições",
            "Opção": "Qwen3-VL integrado via OpenVINO (x86-64)",
            "Onde roda": "Dentro do Keystone"
          },
          {
            Tarefa: "Transcrições de fala",
            "Opção": "Whisper (desligado por padrão)",
            "Onde roda": "Seu computador"
          }
        ],
        note: "As APIs hospedadas da OpenAI, Anthropic ou Gemini são opcionais; nesse caso os quadros vão para esse provedor."
      },
      features: {
        id: "key-features",
        title: "O que ele faz",
        content: [
          "**É assim que o desenvolvedor descreve cada função.**"
        ],
        items: [
          "**Find Anything.** Busca eventos do Protect por texto ou foto de referência com um modelo CLIP local, ligada por padrão.",
          "**Descrições de eventos.** Uma frase por evento de um modelo de visão, associada às etiquetas integradas do Protect.",
          "**Câmeras de terceiros.** O AI Port virtual adiciona detecções para até 10 câmeras ONVIF HD.",
          "**Rostos, placas, fala.** Desligados por padrão; os rostos alimentam a lista de Rostos do Protect.",
          "**Painel e alertas.** Uma página de status local, mais webhooks e MQTT para Home Assistant ou ntfy."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Buscar por texto.** Digite “red Tesla today” na barra de busca do Protect.",
          "**Buscar por foto.** Envie uma foto de referência para achar eventos parecidos.",
          "**Avisar a casa conectada.** Envie as descrições ao Home Assistant ou ntfy por webhook ou MQTT.",
          "**Nomear moradores.** Com o reconhecimento facial ligado, as legendas podem usar os nomes deles."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Vêm da documentação de instalação e solução de problemas do desenvolvedor.**"
        ],
        items: [
          "**Porta do banco bloqueada.** Se o Find Anything não retornar nada, o Protect talvez não alcance o PostgreSQL na TCP 5432; a prevenção de intrusão da UniFi pode bloquear.",
          "**Chave do Protect 7.4.** Basic Understanding pode aparecer ligado com o AI Summary desligado; desligue, ligue e aplique.",
          "**Iniciar antes da configuração.** Se o Compose subir primeiro, o Docker cria config.yaml como pasta.",
          "**Docker Desktop ou OrbStack.** O NAT deles quebra a descoberta; use Homebrew no Mac ou uma VM Linux em modo bridge.",
          "**Abrir o painel para a rede.** Ele não tem login; use `web.bind_host: 0.0.0.0` só em uma rede local confiável."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e licença",
        content: [
          "**Segundo o README, o Keystone roda na sua própria rede, sem assinatura na nuvem.** Os modelos são baixados no primeiro uso e conferidos por hashes fixados. Se você escolher um provedor de visão hospedado como OpenAI ou Anthropic, os quadros dos eventos vão para esse provedor e as regras dele valem. O site não tem política de privacidade própria."
        ],
        callouts: [
          {
            type: "note",
            text: "O reconhecimento de rostos, placas e fala é regulado em alguns lugares, por exemplo por leis de dados biométricos, pela LGPD e GDPR e por regras de consentimento para gravação; o desenvolvedor recomenda conferir as regras locais. Os pesos de rostos padrão são só para pesquisa não comercial. Isto não é aconselhamento jurídico."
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
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Frigate](/pt/power-local-llm/frigate-review)",
            Plataformas: "Linux, Mac",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "NVR à parte, com gravações e app próprios"
          },
          {
            App: "[LLM Vision](/pt/power-local-llm/llm-vision-review)",
            Plataformas: "Auto-hospedado",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Integração do Home Assistant que envia imagens a um modelo de visão"
          },
          {
            App: "[Scrypted](/pt/power-local-llm/scrypted-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / mista",
            "Diferença principal": "Ponte de câmeras; a doc do Keystone o cita para Nest"
          }
        ],
        note: "Descrições curtas tiradas das nossas próprias análises."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso do AI Key ou do AI Port da Ubiquiti?",
            a: "Não. Segundo o desenvolvedor, o Keystone os substitui; o Protect o adota como AI Key virtual e, opcionalmente, AI Port virtual."
          },
          {
            q: "Posso buscar em português?",
            a: "A documentação lista inglês mais holandês, francês, alemão e russo, e não português; escreva as consultas em inglês."
          },
          {
            q: "Ele grava vídeo?",
            a: "Não. Segundo o FAQ, não é um NVR e não grava nada; a gravação continua no Protect."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Keystone serve a quem tem UniFi Protect, quer busca com IA sem hardware da Ubiquiti e consegue montar um host e, para as descrições, um modelo de visão. Se você busca em um idioma além de inglês, holandês, francês, alemão ou russo, digite as consultas em inglês."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site e FAQ](https://keystone.armstr.ng) — página do produto, lida em 25 de dezembro de 2026",
          "[README](https://github.com/seeARMS/keystone/blob/main/README.md) — recursos, instalação, licença, avisos",
          "[Versão 0.1.15](https://github.com/seeARMS/keystone/releases/tag/v0.1.15) — versão e data",
          "[Doc de descrições de eventos](https://keystone.armstr.ng/docs/features/event-descriptions/) — necessidades de modelo de visão e provedores",
          "[Doc de idiomas de busca](https://keystone.armstr.ng/docs/features/languages/) — idiomas de busca aceitos",
          "[Doc de arquitetura e segurança](https://keystone.armstr.ng/docs/reference/architecture-and-security/) — comportamento do protocolo"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Frigate](/pt/power-local-llm/frigate-review) — NVR à parte com descrições locais opcionais.",
          "[LLM Vision](/pt/power-local-llm/llm-vision-review) — integração do Home Assistant para analisar câmeras.",
          "[Scrypted](/pt/power-local-llm/scrypted-review) — ponte de câmeras para HomeKit e ONVIF.",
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
    theme: "Local AI Smart Home & Security",
    title: "Keystoneレビュー：UniFi用の無料仮想AI Key",
    seoTitle: "Keystoneレビュー：UniFi用の無料仮想AI Key",
    intro: "[Keystone](https://keystone.armstr.ng)は、UniFi Protectが仮想AI Key（任意で仮想AI Port）として認識する無料ソフトで、検索や検出を手持ちのPCで実行します。最新リリースは2026年12月16日の0.1.15で、リポジトリには2026年12月31日にもコミットがあります。",
    metaDescription: "Keystoneは無料の仮想UniFi AI Keyです。UniFi Protectのイベントを自然な言葉で検索でき、他社製カメラでも検出ができます。処理は自分のネットワーク内で行われます。",
    twitterDescription: "Keystoneは無料の仮想UniFi AI Keyです。UniFi Protectのイベントを自然な言葉で検索でき、他社製カメラでも検出ができます。処理は自分のネットワーク内で行われます。",
    audience: "Ubiquiti製AIハードを買わずに自然な言葉での検索と検出を使いたく、カメラネットワーク上で小さなホストを動かせるUniFi Protectユーザー。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Keystone 概要",
    targetKeywords: [
      "keystone",
      "keystone unifi protect",
      "仮想 ai key unifi",
      "unifi ai port 無料",
      "unifi protect ローカルai",
      "keystone github"
    ],
    current_models_mentioned: [
      "qwen3.5:9b",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[Keystone](https://keystone.armstr.ng)を使うと、UniFi Protectがネットワーク内のPCを仮想AI Keyとして使い、イベントを自然な言葉で検索したり、他社カメラに検出機能を加えたりできます。**  **検索と検出は自分のネットワーク内で動作します。**",
    quickAnswerTop: {
      ja: {
        question: "KeystoneはUniFi Protectに何を追加しますか？",
        answer: "Protectの検索バーで、平易な英語や写真による検索ができ、処理はローカルのCPUで行われます。イベントの説明文は追加機能で、ビジョンモデルが必要です。GPU搭載PCのOllama、Intel機の内蔵OpenVINOモデル、またはホスト型APIのいずれかです。",
        bullets: [
          "無料、Apache-2.0のオープンソース。",
          "UniFi Protect 7.3以降が必要。",
          "検索は標準で英語。",
          "ホスト型APIにはフレームが送られる。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡潔な回答",
        anchor: "quick-answer"
      },
      {
        label: "Keystoneをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Keystoneとは",
        anchor: "what-is-keystone"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Keystoneのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデルの対応",
        anchor: "local-models"
      },
      {
        label: "できること",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとライセンス",
        anchor: "privacy"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "まとめ",
        anchor: "verdict"
      },
      {
        label: "出典",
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
            text: "Keystoneは、UbiquitiのAI KeyとAI Portの代わりを務める無料のオープンソースソフトで、Protectが仮想デバイスとして認識し、検索と検出の処理を任せます。"
          },
          {
            type: "plain-terms",
            text: "カメラネットワーク上のPCに入れ、Protectで認識させ、使いたい機能をオンにします。"
          }
        ],
        items: [
          "リリース0.1.15（2026年12月16日）。2026年12月31日にもコミットあり。",
          "UniFiカメラに加え、仮想AI Port経由でONVIF対応の他社カメラにも使える。",
          "非公式：READMEはUbiquitiとの提携がないと明記。",
          "顔・ナンバー・音声の機能は標準でオフ。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストはしていません。本稿は開発者が公開するサイトとリポジトリに基づきます。顔・ナンバー・音声の認識は地域によって規制があるため、先に現地のルールを確認してください。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Keystoneをインストールする前に",
        content: "**Protectのバージョン、ビジョンモデルの動かし場所、検索に使う言語を先に確認してください。**",
        items: [
          "**Protectのバージョン：** UniFi Protect 7.3以降。READMEは7.3.74、7.4.112、7.4.114での動作確認を記載しています。",
          "**ビジョンモデル：** 説明文には必須です。GPU搭載機でOllamaを動かす、x86-64の内蔵OpenVINOモデルを使う、またはホスト型APIを使います。APIの場合、フレームがその提供元に送られます。",
          "**検索言語：** 標準は英語です。[ドキュメント](https://keystone.armstr.ng/docs/features/languages/)がオフラインで挙げるのはオランダ語、フランス語、ドイツ語、ロシア語のみで、日本語は含まれません。",
          "**ホスト：** Protectコンソールと同じネットワークの固定IPアドレス、RAMは約4GB、全機能オンで約8GB。MacではDockerではなくHomebrewを使います。",
          "**非公式：** プロトコルのレベルでUbiquitiのAI KeyとしてProtectに名乗り、READMEはUbiquitiの承認を受けていないと述べています。",
          "**顔モデルのライセンス：** 標準の顔モデルの重みは、非商用の研究目的に限って許諾されています。"
        ]
      },
      overview: {
        id: "what-is-keystone",
        title: "Keystoneとは",
        content: [
          "**KeystoneはUbiquitiのAI KeyとAI Portをソフトウェアで置き換えます。** ProtectはUniFiデバイス一覧でこれを認識し、同じ検索・検出の処理を渡します。処理は自分のPC上でオープンなモデルが行います。READMEには、文章や写真での検索、イベントの説明文、顔とナンバーの認識、音声の文字起こし、他社カメラの検出が挙げられています。",
          "開発者はColin Armstrongで、[GitHub](https://github.com/seeARMS/keystone)ではseeARMSと表記されています。サイトに会社名、プライバシーポリシー、運営者情報のページは見つかりませんでした。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**導入方法はいくつかありますが、どれもProtectと同じネットワーク上のホストを設定し、その後Protectで認識させる手順です。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "ウェブサイト",
            "入手先": "[keystone.armstr.ng](https://keystone.armstr.ng)"
          },
          {
            "方法": "Docker、Linux、NAS",
            "入手先": "[導入ガイド](https://keystone.armstr.ng/docs/install/)：セットアップスクリプト付きのDocker Compose"
          },
          {
            "方法": "Proxmox、Debian、Ubuntu",
            "入手先": "[導入ガイド](https://keystone.armstr.ng/docs/install/)：コンテナ、またはsystemdでのネイティブ導入"
          },
          {
            "方法": "macOS 15以降",
            "入手先": "[Homebrewガイド](https://keystone.armstr.ng/docs/install/macos/)：tap、セットアップ、デーモンの各コマンド"
          },
          {
            "方法": "Home Assistant、Unraid",
            "入手先": "[Home Assistant OSアプリとUnraid Community Apps](https://keystone.armstr.ng/docs/install/)"
          }
        ],
        note: "ほとんどの方法でターミナルが必要です。リリースページにダウンロード用ファイルはなく、導入はガイドに沿って行います。"
      },
      setup: {
        id: "setup",
        title: "Keystoneのセットアップ手順",
        content: [
          "**手順はLinuxホスト向けのDocker Composeガイドに沿っています。他の環境には別のガイドがあります。**"
        ],
        numberedItems: [
          "UniFi Protectが7.3以降であることを確認し、ホストにProtectと同じネットワーク上の固定IPを割り当てます。",
          "[README](https://github.com/seeARMS/keystone)のコマンドでdocker-compose.ymlとsetup-compose.pyを取得し、`python3 setup-compose.py`を実行します。",
          "ProtectコンソールのIPと、説明文を使う場合はOllamaなどのAIサーバーのアドレスを入力します。Enterで省略できます。",
          "`docker compose up -d`で起動します。初回はモデルがダウンロードされます。",
          "UniFi ProtectのUniFi DevicesでAI Keyを採用します。ログインを求められた場合の初期値はubnt / ubntで、採用時にProtectが変更します。",
          "Settings → IntelligenceでBasic Understanding（7.3ではBasic Object Recognition）を有効にし、カメラごとにSmart Detectionsをオンにします。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**数値は開発者のサイジング資料によるものです。**"
        ],
        items: [
          "**検索と他社カメラの検出:** 約4GBのRAMでCPU動作します。軽量設定では約2GBです。",
          "**全機能を有効にする場合:** 約8GBのRAMを見込んでください。",
          "**ローカルの説明文:** VRAM 6〜12GBのGPU、またはApple Silicon搭載Mac。資料では1件あたり2〜5秒と見積もられています。",
          "**NVIDIA:** CUDAによる高速化にはCUDA 13.0対応ドライバーが必要です。",
          "**Google Coral:** 非対応です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        columns: [
          "用途",
          "選択肢",
          "実行場所"
        ],
        rows: [
          {
            "用途": "検索",
            "選択肢": "CLIP ViT-L/14（標準）",
            "実行場所": "手元のPCのCPU"
          },
          {
            "用途": "説明文",
            "選択肢": "Ollama: qwen3.5:9b（標準）またはqwen3.5:4b",
            "実行場所": "Ollamaを動かすPC"
          },
          {
            "用途": "説明文",
            "選択肢": "LM Studio、llama.cpp、vLLM、oMLX（OpenAI互換）",
            "実行場所": "自分で運用するサーバー"
          },
          {
            "用途": "説明文",
            "選択肢": "OpenVINOの内蔵Qwen3-VL（x86-64）",
            "実行場所": "Keystone内"
          },
          {
            "用途": "音声の書き起こし",
            "選択肢": "Whisper（標準はオフ）",
            "実行場所": "手元のPC"
          }
        ],
        note: "OpenAI、Anthropic、GeminiのホストAPIも任意で使えますが、その場合はイベントの画像がその事業者に送られます。"
      },
      features: {
        id: "key-features",
        title: "できること",
        content: [
          "**各機能についての開発者の説明です。**"
        ],
        items: [
          "**Find Anything。** ローカルのCLIPモデルで、文章や参考写真からProtectのイベントを検索。標準でオン。",
          "**イベントの説明文。** ビジョンモデルがイベントごとに1文を作り、Protect内蔵のタグに対応づけます。",
          "**他社カメラ。** 仮想AI Portで、最大10台のHD ONVIFカメラに検出を追加。",
          "**顔・ナンバー・音声。** 標準ではオフ。顔はProtect自身の顔一覧に反映されます。",
          "**ダッシュボードと通知。** ローカルのステータスページと、Home AssistantやntfyへのWebhook・MQTT。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**テキストで検索。** Protectの検索バーに「red Tesla today」と入力します。",
          "**写真で検索。** 参考写真をアップロードして似たイベントを探します。",
          "**家庭内の通知。** webhookやMQTTで説明文をHome Assistantやntfyに送ります。",
          "**家族の名前を表示。** 顔認識を有効にすると、説明文に名前を使えます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**開発者のインストール資料とトラブルシューティング資料に基づきます。**"
        ],
        items: [
          "**データベースポートの遮断。** Find Anythingが何も返さない場合、ProtectがTCP 5432のPostgreSQLに届いていない可能性があります。UniFiの侵入防止機能が遮断することがあります。",
          "**Protect 7.4の切り替え。** Basic Understandingがオンに見えてもAI Summaryがオフのことがあります。一度オフにしてオンに戻し、適用します。",
          "**セットアップ前の起動。** 先にComposeを起動すると、Dockerがconfig.yamlをフォルダーとして作ります。",
          "**Docker DesktopやOrbStack。** NATのため検出がうまくいきません。MacではHomebrew、それ以外はブリッジ接続のLinux VMを使います。",
          "**ダッシュボードのネットワーク公開。** ログインがないため、`web.bind_host: 0.0.0.0`は信頼できるLANでのみ設定してください。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとライセンス",
        content: [
          "**READMEによると、Keystoneは自分のネットワーク内で動き、クラウドの契約は不要です。** モデルは初回利用時にダウンロードされ、固定されたハッシュで検証されます。OpenAIやAnthropicなどのホスト型ビジョン提供元を選ぶと、イベントのフレームがそこへ送られ、その規約が適用されます。サイトに独自のプライバシーポリシーのページはありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "顔・ナンバー・音声の認識は、生体情報の保護法、GDPR、録音の同意に関する法律など、地域によって規制されています。開発者は現地のルールの確認を勧めています。標準の顔モデルの重みは非商用の研究目的限定です。法的助言ではありません。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Frigate](/ja/power-local-llm/frigate-review)",
            "対応OS": "Linux、Mac",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "独自の録画とアプリを持つ別のNVR"
          },
          {
            "アプリ": "[LLM Vision](/ja/power-local-llm/llm-vision-review)",
            "対応OS": "セルフホスト",
            "価格 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "画像をビジョンモデルに送るHome Assistant連携"
          },
          {
            "アプリ": "[Scrypted](/ja/power-local-llm/scrypted-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格 / ライセンス": "フリーミアム / 混在",
            "主な違い": "カメラのブリッジ。KeystoneのドキュメントはNest用に挙げる"
          }
        ],
        note: "各ツールの説明は当サイトの個別レビューからの要約です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "UbiquitiのAI KeyやAI Portは必要ですか？",
            a: "いいえ。開発者によると、Keystoneがその代わりを務め、Protectは仮想AI Key（任意で仮想AI Port）として認識します。"
          },
          {
            q: "日本語で検索できますか？",
            a: "ドキュメントに挙がるのは英語とオランダ語・フランス語・ドイツ語・ロシア語だけです。日本語の検索は記載がなく、英語で入力します。"
          },
          {
            q: "映像は録画しますか？",
            a: "いいえ。FAQによるとNVRではなく何も録画せず、録画はProtectが担います。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "UniFi Protectを使っていて、Ubiquiti製ハードなしでAI検索を使いたく、ホストと、説明文用のビジョンモデルを用意できる人に向いています。英語・オランダ語・フランス語・ドイツ語・ロシア語以外で検索したい場合は、英語で入力することになります。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[ウェブサイトとFAQ](https://keystone.armstr.ng) — 製品ページ、2026年12月25日に確認",
          "[README](https://github.com/seeARMS/keystone/blob/main/README.md) — 機能、導入、ライセンス、注意書き",
          "[バージョン0.1.15](https://github.com/seeARMS/keystone/releases/tag/v0.1.15) — バージョンと日付",
          "[イベント説明文のドキュメント](https://keystone.armstr.ng/docs/features/event-descriptions/) — ビジョンモデルの必要条件と提供元",
          "[検索言語のドキュメント](https://keystone.armstr.ng/docs/features/languages/) — 対応する検索言語",
          "[アーキテクチャとセキュリティのドキュメント](https://keystone.armstr.ng/docs/reference/architecture-and-security/) — プロトコルの挙動"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Frigate](/ja/power-local-llm/frigate-review) — ローカル説明文が任意で使える別のNVR。",
          "[LLM Vision](/ja/power-local-llm/llm-vision-review) — カメラ解析用のHome Assistant連携。",
          "[Scrypted](/ja/power-local-llm/scrypted-review) — HomeKitとONVIF向けのカメラブリッジ。",
          "[ローカルAIソフトウェアディレクトリ](/ja/directory)"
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
    theme: "Local AI Smart Home & Security",
    title: "Keystone 评测：免费的虚拟 UniFi AI Key",
    seoTitle: "Keystone 评测：免费的虚拟 UniFi AI Key",
    intro: "[Keystone](https://keystone.armstr.ng) 是一款免费软件，UniFi Protect 会把它当作虚拟 AI Key（可选再加虚拟 AI Port）接入，让搜索和检测在你已有的电脑上运行。最新版本是 2026年12月16日发布的 0.1.15，代码仓库在 2026年12月31日仍有提交。",
    metaDescription: "Keystone 是免费的虚拟 UniFi AI Key：用自然语言搜索 UniFi Protect 事件，并为第三方摄像头提供检测，全部在你自己的网络内运行。",
    twitterDescription: "Keystone 是免费的虚拟 UniFi AI Key：用自然语言搜索 UniFi Protect 事件，并为第三方摄像头提供检测，全部在你自己的网络内运行。",
    audience: "想在不购买 Ubiquiti AI 硬件的情况下使用自然语言搜索和检测，并能在摄像头网络中运行一台小型主机的 UniFi Protect 用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Keystone 评测",
    targetKeywords: [
      "keystone 评测",
      "keystone unifi protect",
      "虚拟 ai key unifi",
      "unifi ai port 免费",
      "unifi protect 本地 ai",
      "keystone github"
    ],
    current_models_mentioned: [
      "qwen3.5:9b",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[Keystone](https://keystone.armstr.ng)让 UniFi Protect 把你网络里的一台电脑当作虚拟 AI Key，你可以用自然语言搜索事件，并给第三方摄像头增加检测功能。**  **搜索和检测都在你自己的网络内运行。**",
    quickAnswerTop: {
      zh: {
        question: "Keystone 能给 UniFi Protect 增加什么？",
        answer: "在 Protect 自带的搜索栏中用简单英语或照片搜索，在本地 CPU 上运行。事件描述是附加功能，需要视觉模型：带 GPU 电脑上的 Ollama、Intel 设备上的内置 OpenVINO 模型，或托管 API。",
        bullets: [
          "免费，Apache-2.0 开源。",
          "需要 UniFi Protect 7.3 或更高版本。",
          "搜索默认使用英文。",
          "托管 API 会收到画面帧。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Keystone 之前",
        anchor: "before-you-install"
      },
      {
        label: "Keystone 是什么？",
        anchor: "what-is-keystone"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 Keystone",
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
        label: "主要功能",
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
        label: "数据去向与许可",
        anchor: "privacy"
      },
      {
        label: "同类工具与替代方案",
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
            text: "Keystone 是一款免费开源程序，用来代替 Ubiquiti 的 AI Key 和 AI Port：Protect 把它当作虚拟设备，并把搜索和检测任务交给它。"
          },
          {
            type: "plain-terms",
            text: "你把它装在摄像头网络中的一台电脑上，在 Protect 中接入，再打开需要的功能。"
          }
        ],
        items: [
          "0.1.15 版（2026年12月16日）；2026年12月31日仍有提交。",
          "适用于 UniFi 摄像头，并可通过虚拟 AI Port 支持 ONVIF 第三方摄像头。",
          "非官方：README 称与 Ubiquiti 没有关联。",
          "人脸、车牌和语音功能默认关闭。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实际测试：本文依据开发者公开的网站和代码仓库。人脸、车牌和语音识别在部分地区受到监管，请先查看当地规定。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Keystone 之前",
        content: "**请先确认 Protect 版本、视觉模型在哪里运行，以及你用什么语言搜索。**",
        items: [
          "**Protect 版本：** UniFi Protect 7.3 或更高；README 列出的测试版本是 7.3.74、7.4.112 和 7.4.114。",
          "**视觉模型：** 事件描述必须有。可在带 GPU 的机器上用 Ollama 运行，在 x86-64 上用内置 OpenVINO 模型，或使用托管 API，后者会把画面帧发给该提供商。",
          "**搜索语言：** 默认英文；[文档](https://keystone.armstr.ng/docs/features/languages/)列出的离线选项只有荷兰语、法语、德语和俄语，没有中文。",
          "**主机：** 与 Protect 控制台同一网络的固定 IP，约 4 GB 内存，全部功能开启时约 8 GB。Mac 上请用 Homebrew，不要用 Docker。",
          "**非官方：** 它在协议层面向 Protect 表明自己是 Ubiquiti 的 AI Key，README 称未获 Ubiquiti 认可。",
          "**人脸模型许可：** 默认人脸权重仅许可用于非商业研究。"
        ]
      },
      overview: {
        id: "what-is-keystone",
        title: "Keystone 是什么？",
        content: [
          "**Keystone 用软件取代 Ubiquiti 的 AI Key 和 AI Port。** Protect 在 UniFi 设备列表中接入它，并把同样的搜索和检测任务交给它，由你电脑上的开放模型完成。README 介绍了文字或照片搜索、事件描述、人脸和车牌识别、语音转写以及第三方摄像头检测。",
          "开发者是 Colin Armstrong，在 [GitHub](https://github.com/seeARMS/keystone) 上的名称是 seeARMS。我们在网站上没有找到公司名称、隐私政策或法律声明页面。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**有多种安装方式；都需要在 Protect 所在网络的主机上配置，然后在 Protect 中接入。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "官网",
            "获取途径": "[keystone.armstr.ng](https://keystone.armstr.ng)"
          },
          {
            "方式": "Docker、Linux、NAS",
            "获取途径": "[安装指南](https://keystone.armstr.ng/docs/install/)：带配置脚本的 Docker Compose"
          },
          {
            "方式": "Proxmox、Debian、Ubuntu",
            "获取途径": "[安装指南](https://keystone.armstr.ng/docs/install/)：容器或 systemd 原生安装"
          },
          {
            "方式": "macOS 15 或更高",
            "获取途径": "[Homebrew 指南](https://keystone.armstr.ng/docs/install/macos/)：tap、设置和守护进程命令"
          },
          {
            "方式": "Home Assistant、Unraid",
            "获取途径": "[Home Assistant OS 应用与 Unraid Community Apps](https://keystone.armstr.ng/docs/install/)"
          }
        ],
        note: "多数方式需要终端。发布页没有可下载的文件，安装需按指南进行。"
      },
      setup: {
        id: "setup",
        title: "如何设置 Keystone",
        content: [
          "**步骤按照 Linux 主机的 Docker Compose 指南；其他平台有各自的指南。**"
        ],
        numberedItems: [
          "确认 UniFi Protect 为 7.3 或更高版本，并在 Protect 所在网络上给主机设置固定 IP。",
          "用 [README](https://github.com/seeARMS/keystone) 中的命令下载 docker-compose.yml 和 setup-compose.py，然后运行 `python3 setup-compose.py`。",
          "输入 Protect 主机的 IP；如需事件描述，再输入 Ollama 或 AI 服务器地址，直接回车可跳过。",
          "运行 `docker compose up -d`；首次启动会下载模型。",
          "在 UniFi Protect 中打开 UniFi Devices 并接入 AI Key；若要求登录，初始账号为 ubnt / ubnt，接入时 Protect 会自动更换。",
          "在 Settings → Intelligence 中开启 Basic Understanding（7.3 版为 Basic Object Recognition），并为每个摄像头开启 Smart Detections。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**数据来自开发者的硬件配置文档。**"
        ],
        items: [
          "**搜索和第三方摄像头检测：**约 4 GB 内存即可在 CPU 上运行；精简设置约 2 GB。",
          "**全部功能开启：**按约 8 GB 内存规划。",
          "**本地事件描述：**需要 6–12 GB 显存的 GPU 或 Apple Silicon Mac；文档估计每条描述 2–5 秒。",
          "**NVIDIA：**CUDA 加速需要兼容 CUDA 13.0 的驱动。",
          "**Google Coral：**不支持。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        columns: [
          "任务",
          "选项",
          "运行位置"
        ],
        rows: [
          {
            "任务": "搜索",
            "选项": "CLIP ViT-L/14（默认）",
            "运行位置": "你的电脑（CPU）"
          },
          {
            "任务": "事件描述",
            "选项": "Ollama：qwen3.5:9b（默认）或 qwen3.5:4b",
            "运行位置": "你的 Ollama 主机"
          },
          {
            "任务": "事件描述",
            "选项": "LM Studio、llama.cpp、vLLM 或 oMLX（OpenAI 兼容）",
            "运行位置": "你自己运行的服务器"
          },
          {
            "任务": "事件描述",
            "选项": "通过 OpenVINO 内置的 Qwen3-VL（x86-64）",
            "运行位置": "Keystone 内部"
          },
          {
            "任务": "语音转写",
            "选项": "Whisper（默认关闭）",
            "运行位置": "你的电脑"
          }
        ],
        note: "也可选用 OpenAI、Anthropic 或 Gemini 的托管 API，此时事件画面会发送给该服务商。"
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下是开发者对各项功能的说明。**"
        ],
        items: [
          "**Find Anything。** 用本地 CLIP 模型按文字或参考照片搜索 Protect 事件，默认开启。",
          "**事件描述。** 视觉模型为每个事件写一句话，并映射到 Protect 内置标签。",
          "**第三方摄像头。** 虚拟 AI Port 可为最多 10 台高清 ONVIF 摄像头增加检测。",
          "**人脸、车牌、语音。** 默认关闭；人脸会进入 Protect 自己的人脸列表。",
          "**仪表盘与提醒。** 本地状态页，以及面向 Home Assistant 或 ntfy 的 Webhook 和 MQTT。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**文字搜索。**在 Protect 搜索栏输入“red Tesla today”。",
          "**照片搜索。**上传参考照片，查找相似事件。",
          "**联动智能家居。**通过 webhook 或 MQTT 把描述发送到 Home Assistant 或 ntfy。",
          "**显示家人姓名。**开启人脸识别后，描述文字可以使用他们的名字。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**以下内容来自开发者的安装和故障排查文档。**"
        ],
        items: [
          "**数据库端口被拦截。**如果 Find Anything 没有结果，可能是 Protect 无法通过 TCP 5432 访问 PostgreSQL；UniFi 入侵防御可能会拦截。",
          "**Protect 7.4 开关。**Basic Understanding 可能显示开启而 AI Summary 实际关闭；关闭后重新开启并应用。",
          "**未配置就启动。**如果先启动 Compose，Docker 会把 config.yaml 建成文件夹。",
          "**Docker Desktop 或 OrbStack。**其 NAT 会破坏设备发现；Mac 上用 Homebrew，或使用桥接的 Linux 虚拟机。",
          "**把仪表板开放到网络。**它没有登录验证，只应在可信局域网中设置 `web.bind_host: 0.0.0.0`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据去向与许可",
        content: [
          "**据 README，Keystone 运行在你自己的网络中，无需云订阅。** 模型在首次使用时下载，并用固定哈希校验。如果你选择 OpenAI 或 Anthropic 等托管视觉服务商，事件画面帧会发给该服务商，适用其规则。网站没有自己的隐私政策页面。"
        ],
        callouts: [
          {
            type: "note",
            text: "人脸、车牌和语音识别在一些地方受到监管，例如生物识别隐私法、GDPR 和录音同意法；开发者建议先查看当地规定。默认人脸权重仅限非商业研究。本文不构成法律意见。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类工具与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Frigate](/zh/power-local-llm/frigate-review)",
            "平台": "Linux、Mac",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "独立的 NVR，有自己的录像和应用"
          },
          {
            "应用": "[LLM Vision](/zh/power-local-llm/llm-vision-review)",
            "平台": "自托管",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "把图像发给视觉模型的 Home Assistant 集成"
          },
          {
            "应用": "[Scrypted](/zh/power-local-llm/scrypted-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费增值 / 混合",
            "主要区别": "摄像头桥接；Keystone 文档用它接入 Nest"
          }
        ],
        note: "各工具的简介摘自本站的单独评测文章。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "需要 Ubiquiti 的 AI Key 或 AI Port 吗？",
            a: "不需要。据开发者说，Keystone 取代二者；Protect 把它当作虚拟 AI Key，可选虚拟 AI Port。"
          },
          {
            q: "可以用中文搜索吗？",
            a: "文档只列出英文以及荷兰语、法语、德语和俄语，没有中文；请用英文输入查询。"
          },
          {
            q: "它会录制视频吗？",
            a: "不会。据常见问题，它不是 NVR，什么都不录；录像仍由 Protect 负责。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你有 UniFi Protect，想在不买 Ubiquiti 硬件的情况下获得 AI 搜索，并能搭好主机，以及为事件描述配好视觉模型，Keystone 值得一试。若你用英文、荷兰语、法语、德语、俄语以外的语言搜索，需要改用英文输入。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[官网与常见问题](https://keystone.armstr.ng) — 产品页，2026 年 12 月 25 日阅读",
          "[README](https://github.com/seeARMS/keystone/blob/main/README.md) — 功能、安装、许可、声明",
          "[0.1.15 版本](https://github.com/seeARMS/keystone/releases/tag/v0.1.15) — 版本与日期",
          "[事件描述文档](https://keystone.armstr.ng/docs/features/event-descriptions/) — 视觉模型需求与服务商",
          "[搜索语言文档](https://keystone.armstr.ng/docs/features/languages/) — 支持的搜索语言",
          "[架构与安全文档](https://keystone.armstr.ng/docs/reference/architecture-and-security/) — 协议行为"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Frigate](/zh/power-local-llm/frigate-review) — 可选本地描述的独立 NVR。",
          "[LLM Vision](/zh/power-local-llm/llm-vision-review) — 用于摄像头分析的 Home Assistant 集成。",
          "[Scrypted](/zh/power-local-llm/scrypted-review) — 面向 HomeKit 和 ONVIF 的摄像头桥接。",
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
    theme: "Local AI Smart Home & Security",
    title: "مراجعة Keystone: مفتاح AI افتراضي مجاني لـ Protect",
    seoTitle: "مراجعة Keystone: مفتاح AI افتراضي مجاني لـ Protect",
    intro: "[Keystone](https://keystone.armstr.ng) برنامج مجاني يتبنّاه UniFi Protect بوصفه AI Key افتراضياً، واختيارياً AI Port، فيعمل البحث والكشف على حاسوب تملكه بالفعل. أحدث إصدار هو 0.1.15 بتاريخ 16 ديسمبر 2026، وشهد المستودع تغييرات في 31 ديسمبر 2026.",
    metaDescription: "Keystone مفتاح AI افتراضي ومجاني لـ UniFi: ابحث في أحداث UniFi Protect بلغة طبيعية واحصل على اكتشافات على كاميرات الجهات الأخرى، كل ذلك داخل شبكتك.",
    twitterDescription: "Keystone مفتاح AI افتراضي ومجاني لـ UniFi: ابحث في أحداث UniFi Protect بلغة طبيعية واحصل على اكتشافات على كاميرات الجهات الأخرى، كل ذلك داخل شبكتك.",
    audience: "ملاك UniFi Protect الذين يريدون بحثاً بلغة طبيعية وكشفاً دون شراء عتاد ذكاء اصطناعي من Ubiquiti، ويستطيعون تشغيل مضيف صغير في شبكة الكاميرات.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Keystone",
    targetKeywords: [
      "مراجعة keystone",
      "keystone unifi protect",
      "ai key افتراضي unifi",
      "unifi ai port مجاني",
      "unifi protect ذكاء اصطناعي محلي",
      "keystone github"
    ],
    current_models_mentioned: [
      "qwen3.5:9b",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يتيح [Keystone](https://keystone.armstr.ng) لـ UniFi Protect استخدام حاسوب في شبكتك بوصفه AI Key افتراضياً، فتبحث عن الأحداث بلغة طبيعية وتضيف الكشف إلى كاميرات الأطراف الثالثة.**  **يعمل البحث والاكتشاف داخل شبكتك الخاصة.**",
    quickAnswerTop: {
      ar: {
        question: "ماذا يضيف Keystone إلى UniFi Protect؟",
        answer: "بحث بلغة إنجليزية عادية وبالصورة من شريط البحث في Protect نفسه، ويعمل محلياً على المعالج. أما وصف الأحداث فإضافة تحتاج إلى نموذج رؤية: Ollama على حاسوب بمعالج رسومات، أو نموذج OpenVINO مدمج على جهاز Intel، أو واجهة برمجية مستضافة.",
        bullets: [
          "مجاني ومفتوح المصدر بترخيص Apache-2.0.",
          "يتطلب UniFi Protect 7.3 أو أحدث.",
          "البحث بالإنجليزية افتراضياً.",
          "الواجهة المستضافة تتلقى الإطارات."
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
        label: "قبل تثبيت Keystone",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Keystone؟",
        anchor: "what-is-keystone"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Keystone",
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
        label: "ماذا يفعل",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والترخيص",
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
            text: "Keystone برنامج مجاني ومفتوح المصدر يحل محل AI Key وAI Port من Ubiquiti: يتبنّاه Protect جهازاً افتراضياً ويسند إليه مهام البحث والكشف."
          },
          {
            type: "plain-terms",
            text: "تثبّته على حاسوب في شبكة الكاميرات، وتضيفه في Protect، ثم تفعّل الميزات التي تريدها."
          }
        ],
        items: [
          "الإصدار 0.1.15 بتاريخ 16 ديسمبر 2026؛ تغييرات في 31 ديسمبر 2026.",
          "يعمل مع كاميرات UniFi، ومع كاميرات ONVIF الخارجية عبر AI Port الافتراضي.",
          "غير رسمي: يقول README إنه لا ارتباط له بـ Ubiquiti.",
          "ميزات الوجوه واللوحات والكلام معطّلة افتراضياً."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عملياً: تستند هذه المراجعة إلى موقع المطوّر ومستودعه المنشورين. التعرّف على الوجوه واللوحات والكلام منظَّم في بعض الأماكن؛ راجع القواعد المحلية أولاً."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Keystone",
        content: "**تحقق من إصدار Protect ومكان تشغيل نموذج الرؤية واللغة التي تبحث بها.**",
        items: [
          "**إصدار Protect:** UniFi Protect 7.3 أو أحدث؛ ويذكر README اختبارات على 7.3.74 و7.4.112 و7.4.114.",
          "**نموذج الرؤية:** يحتاجه الوصف. شغّله بـ Ollama على جهاز بمعالج رسومات، أو استخدم نموذج OpenVINO المدمج على x86-64، أو واجهة مستضافة ترسل الإطارات إلى المزوّد.",
          "**لغة البحث:** الإنجليزية افتراضياً؛ وتذكر [الوثائق](https://keystone.armstr.ng/docs/features/languages/) الهولندية والفرنسية والألمانية والروسية خياراتٍ دون اتصال، دون العربية.",
          "**المضيف:** عنوان IP ثابت في شبكة وحدة تحكم Protect نفسها، ونحو 4 غيغابايت من الذاكرة، ونحو 8 مع تفعيل كل الميزات. على ماك استخدم Homebrew لا Docker.",
          "**غير رسمي:** يقدّم نفسه لـ Protect على مستوى البروتوكول بوصفه AI Key من Ubiquiti، ويقول README إن Ubiquiti لا تزكّيه.",
          "**ترخيص نماذج الوجوه:** أوزان الوجوه الافتراضية مرخّصة للبحث غير التجاري فقط."
        ]
      },
      overview: {
        id: "what-is-keystone",
        title: "ما هو Keystone؟",
        content: [
          "**يحل Keystone محل AI Key وAI Port من Ubiquiti ببرنامج.** يتبنّاه Protect في قائمة أجهزة UniFi ويسند إليه المهام نفسها من بحث وكشف، وتُنفَّذ بنماذج مفتوحة على حاسوبك. يصف README البحث بالنص أو بالصورة، ووصف الأحداث، والتعرّف على الوجوه واللوحات، ونسخ الكلام، والكشف في كاميرات الأطراف الثالثة.",
          "المطوّر هو Colin Armstrong ويظهر باسم seeARMS على [GitHub](https://github.com/seeARMS/keystone). لم نجد على الموقع اسم شركة ولا سياسة خصوصية ولا صفحة بيانات قانونية."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**تتوفر عدة طرق للتثبيت؛ وكلها تتطلب إعداد مضيف في شبكة Protect ثم إضافته في Protect.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[keystone.armstr.ng](https://keystone.armstr.ng)"
          },
          {
            "الخيار": "Docker وLinux وNAS",
            "طريقة الحصول": "[أدلة التثبيت](https://keystone.armstr.ng/docs/install/): Docker Compose مع سكربت إعداد"
          },
          {
            "الخيار": "Proxmox وDebian وUbuntu",
            "طريقة الحصول": "[أدلة التثبيت](https://keystone.armstr.ng/docs/install/): حاوية أو تثبيت أصلي عبر systemd"
          },
          {
            "الخيار": "macOS 15 أو أحدث",
            "طريقة الحصول": "[دليل Homebrew](https://keystone.armstr.ng/docs/install/macos/): أوامر tap والإعداد والخدمة"
          },
          {
            "الخيار": "Home Assistant وUnraid",
            "طريقة الحصول": "[تطبيق Home Assistant OS وUnraid Community Apps](https://keystone.armstr.ng/docs/install/)"
          }
        ],
        note: "تحتاج معظم الطرق إلى طرفية. ولا تعرض صفحة الإصدار ملفات للتنزيل، فيتم التثبيت عبر الأدلة."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Keystone",
        content: [
          "**يتبع الترتيب دليل Docker Compose لمضيف Linux؛ وللمنصات الأخرى أدلتها الخاصة.**"
        ],
        numberedItems: [
          "تأكد من أن UniFi Protect بالإصدار 7.3 أو أحدث، وامنح المضيف عنوان IP ثابتاً على شبكة Protect.",
          "نزّل docker-compose.yml وsetup-compose.py بالأوامر الواردة في [README](https://github.com/seeARMS/keystone)، ثم شغّل `python3 setup-compose.py`.",
          "أدخل عنوان IP لوحدة Protect، ولوصف الأحداث عنوان خادم Ollama أو خادم الذكاء الاصطناعي؛ واضغط Enter للتخطي.",
          "شغّل `docker compose up -d`؛ ويُنزّل التشغيل الأول النماذج.",
          "في UniFi Protect افتح UniFi Devices وتبنَّ AI Key؛ وإن طلب Protect تسجيل الدخول فالبيانات الأولى ubnt / ubnt، ويغيّرها Protect عند التبنّي.",
          "فعّل Basic Understanding (في 7.3: Basic Object Recognition) من Settings → Intelligence، وفعّل Smart Detections لكل كاميرا."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**الأرقام مأخوذة من وثائق تحديد المواصفات التي نشرها المطوّر.**"
        ],
        items: [
          "**البحث وكشف كاميرات الأطراف الثالثة:** يعملان على المعالج بذاكرة نحو 4 GB؛ ونحو 2 GB بالإعدادات الخفيفة.",
          "**عند تفعيل كل الميزات:** خطّط لنحو 8 GB من الذاكرة.",
          "**الوصف المحلي:** معالج رسومات بذاكرة 6–12 GB أو حاسوب Mac بمعالج Apple Silicon؛ وتقدّر الوثائق 2–5 ثوانٍ لكل وصف.",
          "**NVIDIA:** يحتاج تسريع CUDA إلى تعريف متوافق مع CUDA 13.0.",
          "**Google Coral:** غير مدعوم."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        columns: [
          "المهمة",
          "الخيار",
          "مكان التشغيل"
        ],
        rows: [
          {
            "المهمة": "البحث",
            "الخيار": "CLIP ViT-L/14 (الافتراضي)",
            "مكان التشغيل": "حاسوبك، على المعالج"
          },
          {
            "المهمة": "وصف الأحداث",
            "الخيار": "Ollama: ‏qwen3.5:9b (الافتراضي) أو qwen3.5:4b",
            "مكان التشغيل": "مضيف Ollama لديك"
          },
          {
            "المهمة": "وصف الأحداث",
            "الخيار": "LM Studio أو llama.cpp أو vLLM أو oMLX (متوافقة مع OpenAI)",
            "مكان التشغيل": "خادم تديره أنت"
          },
          {
            "المهمة": "وصف الأحداث",
            "الخيار": "Qwen3-VL مدمج عبر OpenVINO ‏(x86-64)",
            "مكان التشغيل": "داخل Keystone"
          },
          {
            "المهمة": "تفريغ الكلام",
            "الخيار": "Whisper (معطّل افتراضياً)",
            "مكان التشغيل": "حاسوبك"
          }
        ],
        note: "واجهات OpenAI أو Anthropic أو Gemini المستضافة اختيارية؛ وعندها تُرسل صور الأحداث إلى ذلك المزوّد."
      },
      features: {
        id: "key-features",
        title: "ماذا يفعل",
        content: [
          "**هكذا يصف المطوّر كل وظيفة.**"
        ],
        items: [
          "**Find Anything.** بحث في أحداث Protect بالنص أو بصورة مرجعية عبر نموذج CLIP محلي، ومفعّل افتراضياً.",
          "**وصف الأحداث.** جملة لكل حدث من نموذج رؤية، تُربط بوسوم Protect المدمجة.",
          "**كاميرات الأطراف الثالثة.** يضيف AI Port الافتراضي كشفاً لما يصل إلى 10 كاميرات ONVIF عالية الدقة.",
          "**الوجوه واللوحات والكلام.** معطّلة افتراضياً؛ وتغذّي الوجوه قائمة الوجوه في Protect.",
          "**لوحة المعلومات والتنبيهات.** صفحة حالة محلية، مع webhooks وMQTT لـ Home Assistant أو ntfy."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**البحث بالنص.** اكتب “red Tesla today” في شريط بحث Protect.",
          "**البحث بالصورة.** ارفع صورة مرجعية للعثور على أحداث مشابهة.",
          "**تنبيه المنزل الذكي.** أرسل الأوصاف إلى Home Assistant أو ntfy عبر webhook أو MQTT.",
          "**تسمية أفراد المنزل.** عند تفعيل التعرّف على الوجوه يمكن للأوصاف استخدام أسمائهم."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**هذه النقاط من وثائق التثبيت وحل المشكلات التي نشرها المطوّر.**"
        ],
        items: [
          "**منفذ قاعدة البيانات محجوب.** إن لم يُرجع Find Anything شيئاً فقد لا يصل Protect إلى PostgreSQL على TCP 5432؛ وقد يحجبه منع التسلل في UniFi.",
          "**مفتاح Protect 7.4.** قد يظهر Basic Understanding مفعّلاً بينما AI Summary معطّل؛ أطفئه ثم شغّله وطبّق التغيير.",
          "**التشغيل قبل الإعداد.** إذا بدأ Compose أولاً ينشئ Docker الملف config.yaml على هيئة مجلد.",
          "**Docker Desktop أو OrbStack.** يعطّل NAT فيهما الاكتشاف؛ استخدم Homebrew على Mac أو جهاز Linux افتراضياً بوضع الجسر.",
          "**فتح لوحة المعلومات للشبكة.** ليس لها تسجيل دخول؛ اضبط `web.bind_host: 0.0.0.0` على شبكة محلية موثوقة فقط."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والترخيص",
        content: [
          "**يقول README إن Keystone يعمل داخل شبكتك دون اشتراك سحابي.** تُنزَّل النماذج عند أول استخدام وتُتحقق ببصمات مثبّتة. وإذا اخترت مزوّد رؤية مستضافاً مثل OpenAI أو Anthropic فإن إطارات الأحداث تذهب إليه وتسري قواعده. وليس للموقع سياسة خصوصية خاصة به."
        ],
        callouts: [
          {
            type: "note",
            text: "التعرّف على الوجوه واللوحات والكلام منظَّم في بعض الأماكن، مثل قوانين البيانات الحيوية واللائحة العامة لحماية البيانات وقواعد الموافقة على التسجيل؛ وينصح المطوّر بمراجعة القواعد المحلية. أوزان الوجوه الافتراضية للبحث غير التجاري فقط. وهذا ليس استشارة قانونية."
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
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Frigate](/ar/power-local-llm/frigate-review)",
            "المنصات": "Linux وMac",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "NVR مستقل بتسجيلاته وتطبيقه"
          },
          {
            "التطبيق": "[LLM Vision](/ar/power-local-llm/llm-vision-review)",
            "المنصات": "استضافة ذاتية",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "تكامل مع Home Assistant يرسل الصور إلى نموذج رؤية"
          },
          {
            "التطبيق": "[Scrypted](/ar/power-local-llm/scrypted-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئياً / مختلط",
            "الفرق الرئيسي": "جسر للكاميرات؛ تذكره وثائق Keystone لكاميرات Nest"
          }
        ],
        note: "أوصاف مختصرة من مراجعاتنا الخاصة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى AI Key أو AI Port من Ubiquiti؟",
            a: "لا. بحسب المطوّر يحل Keystone محلهما؛ ويتبنّاه Protect بوصفه AI Key افتراضياً واختيارياً AI Port افتراضياً."
          },
          {
            q: "هل أستطيع البحث بالعربية؟",
            a: "تذكر الوثائق الإنجليزية مع الهولندية والفرنسية والألمانية والروسية فقط، دون العربية؛ اكتب الاستعلامات بالإنجليزية."
          },
          {
            q: "هل يسجّل الفيديو؟",
            a: "لا. يقول قسم الأسئلة الشائعة إنه ليس NVR ولا يسجّل شيئاً؛ فالتسجيل يبقى في Protect."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Keystone ملاك UniFi Protect الذين يريدون بحثاً بالذكاء الاصطناعي دون عتاد Ubiquiti ويستطيعون إعداد مضيف ونموذج رؤية لوصف الأحداث. وإن كنت تبحث بلغة غير الإنجليزية والهولندية والفرنسية والألمانية والروسية فاكتب استعلاماتك بالإنجليزية."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الموقع والأسئلة الشائعة](https://keystone.armstr.ng) — صفحة المنتج، قُرئت في 25 ديسمبر 2026",
          "[README](https://github.com/seeARMS/keystone/blob/main/README.md) — الميزات والتثبيت والترخيص والتنبيهات",
          "[الإصدار 0.1.15](https://github.com/seeARMS/keystone/releases/tag/v0.1.15) — الإصدار والتاريخ",
          "[وثائق وصف الأحداث](https://keystone.armstr.ng/docs/features/event-descriptions/) — متطلبات نموذج الرؤية والمزوّدون",
          "[وثائق لغات البحث](https://keystone.armstr.ng/docs/features/languages/) — لغات البحث المدعومة",
          "[وثائق البنية والأمان](https://keystone.armstr.ng/docs/reference/architecture-and-security/) — سلوك البروتوكول"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Frigate](/ar/power-local-llm/frigate-review) — NVR مستقل مع أوصاف محلية اختيارية.",
          "[LLM Vision](/ar/power-local-llm/llm-vision-review) — تكامل Home Assistant لتحليل الكاميرات.",
          "[Scrypted](/ar/power-local-llm/scrypted-review) — جسر كاميرات لـ HomeKit وONVIF.",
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
    theme: "Local AI Smart Home & Security",
    title: "Keystone 리뷰: UniFi Protect용 무료 AI Key",
    seoTitle: "Keystone 리뷰: UniFi Protect용 무료 AI Key",
    intro: "[Keystone](https://keystone.armstr.ng)는 UniFi Protect가 가상 AI Key(선택적으로 AI Port)로 채택하는 무료 소프트웨어로, 검색과 감지가 이미 가진 컴퓨터에서 실행됩니다. 최신 릴리스는 2026년 12월 16일의 0.1.15이며, 저장소에는 2026년 12월 31일에도 커밋이 있습니다.",
    metaDescription: "Keystone은 무료 가상 UniFi AI Key입니다. UniFi Protect 이벤트를 일상 언어로 검색하고 타사 카메라에서도 감지를 받으며, 모두 내 네트워크에서 실행됩니다.",
    twitterDescription: "Keystone은 무료 가상 UniFi AI Key입니다. UniFi Protect 이벤트를 일상 언어로 검색하고 타사 카메라에서도 감지를 받으며, 모두 내 네트워크에서 실행됩니다.",
    audience: "Ubiquiti의 AI 하드웨어를 사지 않고 자연어 검색과 감지를 쓰고 싶고, 카메라 네트워크에 작은 호스트를 둘 수 있는 UniFi Protect 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Keystone 리뷰",
    targetKeywords: [
      "keystone 리뷰",
      "keystone unifi protect",
      "가상 ai key unifi",
      "unifi ai port 무료",
      "unifi protect 로컬 ai",
      "keystone github"
    ],
    current_models_mentioned: [
      "qwen3.5:9b",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[Keystone](https://keystone.armstr.ng)을 쓰면 UniFi Protect가 내 네트워크의 PC를 가상 AI Key로 사용해 이벤트를 자연어로 검색하고, 타사 카메라에도 감지 기능을 더할 수 있습니다.**  **검색과 감지는 내 네트워크 안에서 실행됩니다.**",
    quickAnswerTop: {
      ko: {
        question: "Keystone는 UniFi Protect에 무엇을 더해 주나요?",
        answer: "Protect의 검색창에서 쉬운 영어 문장이나 사진으로 검색할 수 있으며, 로컬 CPU에서 실행됩니다. 이벤트 설명은 추가 기능으로 비전 모델이 필요합니다. GPU가 있는 컴퓨터의 Ollama, Intel 기기의 내장 OpenVINO 모델, 또는 호스팅 API입니다.",
        bullets: [
          "무료, Apache-2.0 오픈소스.",
          "UniFi Protect 7.3 이상 필요.",
          "검색은 기본적으로 영어.",
          "호스팅 API에는 프레임이 전송됨."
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
        label: "Keystone 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "Keystone이란?",
        anchor: "what-is-keystone"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "Keystone 설정 방법",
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
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 라이선스",
        anchor: "privacy"
      },
      {
        label: "경쟁 도구와 대안",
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
            text: "Keystone은 Ubiquiti의 AI Key와 AI Port를 대신하는 무료 오픈소스 프로그램으로, Protect가 가상 장치로 인식해 검색과 감지 작업을 맡깁니다."
          },
          {
            type: "plain-terms",
            text: "카메라 네트워크의 PC에 설치하고 Protect에서 연결한 뒤, 원하는 기능을 켭니다."
          }
        ],
        items: [
          "0.1.15 릴리스(2026년 12월 16일), 2026년 12월 31일 커밋.",
          "UniFi 카메라와, 가상 AI Port를 통한 ONVIF 타사 카메라에서 사용 가능.",
          "비공식: README는 Ubiquiti와 제휴 관계가 없다고 밝힘.",
          "얼굴·번호판·음성 기능은 기본적으로 꺼져 있음."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. 이 리뷰는 개발자가 공개한 사이트와 저장소를 바탕으로 합니다. 얼굴·번호판·음성 인식은 일부 지역에서 규제되므로 현지 규정을 먼저 확인하세요."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Keystone 설치 전에 확인할 것",
        content: "**Protect 버전, 비전 모델을 돌릴 위치, 검색에 쓸 언어를 먼저 확인하세요.**",
        items: [
          "**Protect 버전:** UniFi Protect 7.3 이상. README는 7.3.74, 7.4.112, 7.4.114에서의 테스트를 적었습니다.",
          "**비전 모델:** 설명문에는 필수입니다. GPU 기기에서 Ollama로 돌리거나, x86-64의 내장 OpenVINO 모델을 쓰거나, 프레임을 제공업체로 보내는 호스팅 API를 씁니다.",
          "**검색 언어:** 기본은 영어입니다. [문서](https://keystone.armstr.ng/docs/features/languages/)가 오프라인으로 꼽는 언어는 네덜란드어, 프랑스어, 독일어, 러시아어뿐이며 한국어는 없습니다.",
          "**호스트:** Protect 콘솔과 같은 네트워크의 고정 IP, RAM 약 4GB, 모든 기능을 켜면 약 8GB. Mac에서는 Docker 대신 Homebrew를 사용합니다.",
          "**비공식:** 프로토콜 수준에서 Protect에 Ubiquiti의 AI Key로 자신을 소개하며, README는 Ubiquiti의 보증을 받지 않았다고 밝힙니다.",
          "**얼굴 모델 라이선스:** 기본 얼굴 모델 가중치는 비상업적 연구 용도로만 허용됩니다."
        ]
      },
      overview: {
        id: "what-is-keystone",
        title: "Keystone이란?",
        content: [
          "**Keystone은 Ubiquiti의 AI Key와 AI Port를 소프트웨어로 대신합니다.** Protect가 UniFi 장치 목록에서 이를 연결하고 같은 검색·감지 작업을 맡기면, 내 PC에서 열린 모델로 처리합니다. README에는 글이나 사진으로 하는 검색, 이벤트 설명문, 얼굴·번호판 인식, 음성 받아쓰기, 타사 카메라 감지가 소개되어 있습니다.",
          "개발자는 Colin Armstrong이며 [GitHub](https://github.com/seeARMS/keystone)에서는 seeARMS로 표기됩니다. 사이트에서 회사 이름, 개인정보 처리방침, 사업자 정보 페이지는 찾지 못했습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**설치 방법은 여러 가지이며, 모두 Protect 네트워크의 호스트를 설정한 뒤 Protect에서 연결하는 순서입니다.**"
        ],
        columns: [
          "방법",
          "받는 곳"
        ],
        rows: [
          {
            "방법": "웹사이트",
            "받는 곳": "[keystone.armstr.ng](https://keystone.armstr.ng)"
          },
          {
            "방법": "Docker, Linux, NAS",
            "받는 곳": "[설치 가이드](https://keystone.armstr.ng/docs/install/): 설정 스크립트를 쓰는 Docker Compose"
          },
          {
            "방법": "Proxmox, Debian, Ubuntu",
            "받는 곳": "[설치 가이드](https://keystone.armstr.ng/docs/install/): 컨테이너 또는 systemd 기반 네이티브 설치"
          },
          {
            "방법": "macOS 15 이상",
            "받는 곳": "[Homebrew 가이드](https://keystone.armstr.ng/docs/install/macos/): tap, 설정, 데몬 명령"
          },
          {
            "방법": "Home Assistant, Unraid",
            "받는 곳": "[Home Assistant OS 앱과 Unraid Community Apps](https://keystone.armstr.ng/docs/install/)"
          }
        ],
        note: "대부분의 방법에 터미널이 필요합니다. 릴리스 페이지에는 내려받을 파일이 없고, 가이드를 따라 설치합니다."
      },
      setup: {
        id: "setup",
        title: "Keystone 설정 방법",
        content: [
          "**순서는 Linux 호스트용 Docker Compose 가이드를 따릅니다. 다른 플랫폼은 별도 가이드가 있습니다.**"
        ],
        numberedItems: [
          "UniFi Protect가 7.3 이상인지 확인하고, Protect와 같은 네트워크에서 호스트에 고정 IP를 지정합니다.",
          "[README](https://github.com/seeARMS/keystone)의 명령으로 docker-compose.yml과 setup-compose.py를 받은 뒤 `python3 setup-compose.py`를 실행합니다.",
          "Protect 콘솔의 IP와, 설명 기능을 쓰려면 Ollama 또는 AI 서버 주소를 입력합니다. Enter를 누르면 건너뜁니다.",
          "`docker compose up -d`를 실행합니다. 첫 시작 때 모델을 내려받습니다.",
          "UniFi Protect의 UniFi Devices에서 AI Key를 채택합니다. 로그인을 요구하면 초기값은 ubnt / ubnt이며 채택 시 Protect가 변경합니다.",
          "Settings → Intelligence에서 Basic Understanding(7.3은 Basic Object Recognition)을 켜고 카메라마다 Smart Detections를 켭니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**수치는 개발자의 사양 안내 문서에서 가져왔습니다.**"
        ],
        items: [
          "**검색과 타사 카메라 감지:** 약 4GB RAM으로 CPU에서 실행되며, 가벼운 설정에서는 약 2GB입니다.",
          "**모든 기능을 켜는 경우:** 약 8GB RAM을 잡으세요.",
          "**로컬 설명:** VRAM 6~12GB GPU 또는 Apple Silicon Mac이 필요하며, 문서는 설명당 2~5초로 추산합니다.",
          "**NVIDIA:** CUDA 가속에는 CUDA 13.0 호환 드라이버가 필요합니다.",
          "**Google Coral:** 지원하지 않습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        columns: [
          "작업",
          "선택지",
          "실행 위치"
        ],
        rows: [
          {
            "작업": "검색",
            "선택지": "CLIP ViT-L/14(기본값)",
            "실행 위치": "내 컴퓨터의 CPU"
          },
          {
            "작업": "설명",
            "선택지": "Ollama: qwen3.5:9b(기본값) 또는 qwen3.5:4b",
            "실행 위치": "내 Ollama 호스트"
          },
          {
            "작업": "설명",
            "선택지": "LM Studio, llama.cpp, vLLM, oMLX(OpenAI 호환)",
            "실행 위치": "직접 운영하는 서버"
          },
          {
            "작업": "설명",
            "선택지": "OpenVINO 내장 Qwen3-VL(x86-64)",
            "실행 위치": "Keystone 내부"
          },
          {
            "작업": "음성 전사",
            "선택지": "Whisper(기본 꺼짐)",
            "실행 위치": "내 컴퓨터"
          }
        ],
        note: "OpenAI, Anthropic, Gemini 호스팅 API도 선택할 수 있으며, 이 경우 이벤트 화면이 해당 업체로 전송됩니다."
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**개발자가 설명하는 각 기능입니다.**"
        ],
        items: [
          "**Find Anything.** 로컬 CLIP 모델로 글이나 참고 사진으로 Protect 이벤트를 검색. 기본으로 켜져 있음.",
          "**이벤트 설명문.** 비전 모델이 이벤트마다 한 문장을 만들고 Protect 내장 태그에 대응시킵니다.",
          "**타사 카메라.** 가상 AI Port로 최대 10대의 HD ONVIF 카메라에 감지 추가.",
          "**얼굴·번호판·음성.** 기본으로 꺼져 있음. 얼굴은 Protect 자체 얼굴 목록에 반영됩니다.",
          "**대시보드와 알림.** 로컬 상태 페이지와 Home Assistant나 ntfy용 웹훅·MQTT."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**텍스트 검색.** Protect 검색창에 “red Tesla today”를 입력합니다.",
          "**사진 검색.** 참고 사진을 올려 비슷한 이벤트를 찾습니다.",
          "**스마트 홈 알림.** webhook이나 MQTT로 설명을 Home Assistant나 ntfy에 보냅니다.",
          "**가족 이름 표시.** 얼굴 인식을 켜면 설명에 이름을 넣을 수 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**개발자의 설치 및 문제 해결 문서에서 가져온 내용입니다.**"
        ],
        items: [
          "**데이터베이스 포트 차단.** Find Anything에 결과가 없으면 Protect가 TCP 5432의 PostgreSQL에 접속하지 못할 수 있습니다. UniFi 침입 방지가 차단하기도 합니다.",
          "**Protect 7.4 스위치.** Basic Understanding이 켜져 보여도 AI Summary는 꺼져 있을 수 있습니다. 껐다가 켠 뒤 적용하세요.",
          "**설정 전에 시작.** Compose를 먼저 시작하면 Docker가 config.yaml을 폴더로 만듭니다.",
          "**Docker Desktop 또는 OrbStack.** NAT 때문에 장치 검색이 실패합니다. Mac에서는 Homebrew를, 그 외에는 브리지 연결 Linux VM을 쓰세요.",
          "**대시보드를 네트워크에 공개.** 로그인이 없으므로 `web.bind_host: 0.0.0.0`은 신뢰할 수 있는 LAN에서만 설정하세요."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 라이선스",
        content: [
          "**README에 따르면 Keystone은 내 네트워크 안에서 동작하며 클라우드 구독이 필요 없습니다.** 모델은 처음 사용할 때 내려받고 고정된 해시로 검증합니다. OpenAI나 Anthropic 같은 호스팅 비전 제공업체를 고르면 이벤트 프레임이 그쪽으로 전송되고 그쪽 규정이 적용됩니다. 사이트에는 자체 개인정보 처리방침 페이지가 없습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "얼굴·번호판·음성 인식은 생체정보 보호법, GDPR, 녹음 동의법 등 지역에 따라 규제됩니다. 개발자는 현지 규정을 확인하라고 안내합니다. 기본 얼굴 모델 가중치는 비상업적 연구 용도로만 허용됩니다. 법률 자문이 아닙니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Frigate](/ko/power-local-llm/frigate-review)",
            "플랫폼": "Linux, Mac",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "자체 녹화와 앱을 가진 별도 NVR"
          },
          {
            "앱": "[LLM Vision](/ko/power-local-llm/llm-vision-review)",
            "플랫폼": "셀프호스팅",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "이미지를 비전 모델로 보내는 Home Assistant 통합"
          },
          {
            "앱": "[Scrypted](/ko/power-local-llm/scrypted-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "프리미엄 / 혼합",
            "핵심 차이": "카메라 브리지. Keystone 문서는 Nest용으로 언급"
          }
        ],
        note: "각 도구 설명은 당사 개별 리뷰를 요약한 것입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Ubiquiti의 AI Key나 AI Port가 필요한가요?",
            a: "아니요. 개발자에 따르면 Keystone이 둘을 대신하며, Protect가 가상 AI Key(선택적으로 가상 AI Port)로 인식합니다."
          },
          {
            q: "한국어로 검색할 수 있나요?",
            a: "문서에는 영어와 네덜란드어·프랑스어·독일어·러시아어만 나옵니다. 한국어는 언급이 없으니 영어로 입력하세요."
          },
          {
            q: "영상을 녹화하나요?",
            a: "아니요. FAQ에 따르면 NVR이 아니며 아무것도 녹화하지 않습니다. 녹화는 Protect가 맡습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "UniFi Protect를 쓰면서 Ubiquiti 하드웨어 없이 AI 검색을 원하고, 호스트와 설명문용 비전 모델을 마련할 수 있는 사람에게 맞습니다. 영어·네덜란드어·프랑스어·독일어·러시아어 외의 언어로 검색하려면 영어로 입력해야 합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[웹사이트와 FAQ](https://keystone.armstr.ng) — 제품 페이지, 2026년 12월 25일 확인",
          "[README](https://github.com/seeARMS/keystone/blob/main/README.md) — 기능, 설치, 라이선스, 고지",
          "[0.1.15 릴리스](https://github.com/seeARMS/keystone/releases/tag/v0.1.15) — 버전과 날짜",
          "[이벤트 설명문 문서](https://keystone.armstr.ng/docs/features/event-descriptions/) — 비전 모델 요건과 제공업체",
          "[검색 언어 문서](https://keystone.armstr.ng/docs/features/languages/) — 지원하는 검색 언어",
          "[아키텍처와 보안 문서](https://keystone.armstr.ng/docs/reference/architecture-and-security/) — 프로토콜 동작"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Frigate](/ko/power-local-llm/frigate-review) — 로컬 설명문을 선택할 수 있는 별도 NVR.",
          "[LLM Vision](/ko/power-local-llm/llm-vision-review) — 카메라 분석용 Home Assistant 통합.",
          "[Scrypted](/ko/power-local-llm/scrypted-review) — HomeKit과 ONVIF용 카메라 브리지.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
