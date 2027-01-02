// Observer AI Review. Slug: observer-ai-review
// Sources (all read 2026-12-25, no hands-on testing): observer-ai.com (home, privacy, terms, install.sh), app.observer-ai.com bundle,
// github.com/Roy3838/Observer (README, releases, commits), Apple App Store lookup id6758222050. Fact file: docs/name-search-facts/observer-ai.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://observer-ai.com",
    nugget: {
      angle: "a local decision model watches the screen and wakes a coding agent over MCP",
      fact: "A small local decision model can watch the screen and wake a coding agent over MCP when the answer changes.",
      sourceUrl: "https://github.com/Roy3838/Observer",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Observer AI Review: Local Agents That Watch Your Screen",
    seoTitle: "Observer AI Review: Local Agents That Watch Your Screen",
    intro: "[Observer AI](https://observer-ai.com) is an open-source (AGPL-3.0) framework for small agents that watch what happens on a screen, camera or microphone. The latest release is version 3.4.2 of 18 December 2026, and the main branch had a commit on 23 December 2026.",
    metaDescription: "Observer AI is open source: small agents watch your screen, camera or microphone with a local model and can wake a coding agent over MCP. Setup and limits.",
    twitterDescription: "Observer AI is open source: small agents watch your screen, camera or microphone with a local model and can wake a coding agent over MCP. Setup and limits.",
    audience: "People who want a computer to watch a screen or camera and tell them when something changes.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "observer ai review",
    targetKeywords: [
      "observer ai review",
      "observer ai",
      "observer ai local",
      "observer ai pricing",
      "observer ai privacy",
      "screen monitoring agent",
      "observer ai alternative"
    ],
    current_models_mentioned: [
      "OneJev",
      "Qwen3.5"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**[Observer AI](https://observer-ai.com) runs small agents that watch your screen, camera or microphone and react, using a model on your own computer or a hosted one.** A small local decision model can watch the screen and wake a coding agent over MCP when the answer changes.",
    quickAnswerTop: {
      en: {
        question: "Is Observer AI free and local?",
        answer: "The open-source app can run local models at no charge. Hosted models and some alert channels run through Observer’s servers and have limits.",
        bullets: [
          "Desktop installers include llama.cpp.",
          "Email alerts need a signed-in account.",
          "Hosted paid tiers exist.",
          "Licence: AGPL-3.0."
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
        label: "Before You Install Observer AI",
        anchor: "before-you-install"
      },
      {
        label: "What Is Observer AI?",
        anchor: "what-is-observer-ai"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set It Up",
        anchor: "setup"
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
        label: "How to Use It",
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
            text: "Observer AI is an open-source app whose agents watch a screen, camera or microphone and send an alert or run code when something changes."
          },
          {
            type: "plain-terms",
            text: "You tell it what to look for, such as a finished render, and it keeps checking so you do not have to."
          }
        ],
        items: [
          "Version 3.4.2, 18 December 2026; desktop, iOS and Android builds.",
          "Local models through the bundled llama.cpp or your own OpenAI-compatible server.",
          "Alerts by email, Telegram, Discord, Pushover, SMS, WhatsApp or call; SMS, WhatsApp and calls may need a paid plan.",
          "Paid hosted tiers add cloud credits and higher limits."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not tested Observer AI hands-on; this review is based on published sources."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Observer AI",
        content: "**Decide first whether your screen data may leave your computer and how you want to be alerted.**",
        items: [
          "**Phone alerts:** the [Terms](https://observer-ai.com/terms) (October 2026) give the free tier 5 SMS, WhatsApp messages and calls each per day within a shared $0.50 monthly budget, but the app’s [pricing table](https://github.com/Roy3838/Observer/blob/main/app/src/components/PricingTable.tsx) (changed 1 December 2026) shows them only on Pro and Max. Check in the app before relying on them.",
          "**Account:** email alerts go to the address of your Observer account, so they need sign-in; a local setup without sign-in also exists.",
          "**Cloud models:** if you pick one, prompts and screenshots go to outside AI providers, and cached data is kept up to 24 hours.",
          "**Linux:** the [install script](https://observer-ai.com/install.sh) sets glibc 2.39 as the minimum for its Linux builds."
        ]
      },
      overview: {
        id: "what-is-observer-ai",
        title: "What Is Observer AI?",
        content: [
          "**Each agent runs a loop: a sensor, a model, then code.** A sensor is for example a screenshot or a camera frame; the code decides whether to notify you, store a note or start a clip.",
          "The project describes a way for coding agents to use it over MCP: the agent asks Observer to wait, and a small local decision model wakes it when the answer changes."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download a desktop build, install a phone app or try the web app.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[observer-ai.com](https://observer-ai.com)"
          },
          {
            Option: "Desktop",
            "How to get it": "[Latest release](https://github.com/Roy3838/Observer/releases/latest): macOS, Windows, Linux installers"
          },
          {
            Option: "Phone",
            "How to get it": "[App Store](https://apps.apple.com/us/app/observer-ai/id6758222050) and [Google Play](https://play.google.com/store/apps/details?id=com.observer.ai)"
          },
          {
            Option: "Browser",
            "How to get it": "[Web app](https://app.observer-ai.com), model downloads into the browser"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/Roy3838/Observer)"
          }
        ],
        note: "The README also offers a one-line terminal installer. It calls self-hosting with Docker or Jupyter deprecated."
      },
      setup: {
        id: "setup",
        title: "Set It Up",
        content: [
          "**Install, then choose where the model runs.** The steps follow the README."
        ],
        numberedItems: [
          "Use a desktop installer, or run `curl -fsSL https://observer-ai.com/install.sh | sh` (Windows: `irm https://observer-ai.com/install.ps1 | iex`).",
          "Use the bundled llama.cpp, or enter your Ollama, llama.cpp or vLLM address as a custom model server.",
          "For coding agents, run `claude mcp add observer -- observe mcp`, or connect to `http://127.0.0.1:3838/mcp` with the token from App Settings → MCP."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        items: [
          "Linux builds need glibc 2.39 or newer, for example Ubuntu 24.04, Debian 13 or Fedora 40.",
          "The local decision model OneJev is about 1.3 GB.",
          "Locking apps on a phone needs the mobile app on iOS 16 or newer, or Android."
        ]
      },
      features: {
        id: "key-features",
        title: "Local AI and Features",
        content: [
          "**These are the project’s own descriptions.**"
        ],
        items: [
          "**Sensors.** Screen, camera, clipboard, memory and audio transcribed with Whisper.",
          "**Models.** A local decision model named OneJev (about 1.3 GB), a small Qwen3.5 model, or any GGUF with vision support.",
          "**Own server.** Ollama, llama.cpp or vLLM through a custom model server address.",
          "**Video.** Agents can start, mark and stop clips.",
          "**Phone lock.** The mobile app can block other apps for a set time."
        ]
      },
      usage: {
        id: "usage",
        title: "How to Use It",
        items: [
          "Ask to be told when a render or download on screen has finished.",
          "Let a coding agent wait on Observer and wake when the answer changes; the local model checks the screen region about every 10 seconds.",
          "Start, mark and stop video clips from an agent."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "An email alert to another address fails: `sendEmail` goes to the signed-in account’s address.",
          "SMS, WhatsApp or call alerts stay silent: the number has to be whitelisted first, per the README.",
          "No account at hand: `sound()` alerts work without one."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Security",
        content: [
          "**For no data on Observer’s servers, the [privacy policy](https://observer-ai.com/privacy) describes compiling the app yourself, running a local model server and using Discord webhooks.** For hosted inference it names Meta, Cloudflare Workers AI, Anthropic, Fireworks.ai and OpenRouter as providers. The Terms also name Google AI Studio. It also states that Datadog product analytics record how the app is used, with on-screen text and inputs masked in session recordings."
        ],
        callouts: [
          {
            type: "note",
            text: "The terms forbid monitoring people without consent; recording screens or rooms is regulated in many places. This is not legal advice."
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
            App: "[Screenpipe](/power-local-llm/screenpipe-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / commercial source licence",
            "Key difference": "Records screen and audio for later search"
          },
          {
            App: "[OpenClaw](/power-local-llm/openclaw-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Agent framework that acts on tasks you give it"
          },
          {
            App: "[n8n](/power-local-llm/n8n-review)",
            Platforms: "Web, Linux, Mac, Windows",
            "Price / license": "Freemium / fair-code",
            "Key difference": "Workflow builder rather than a screen watcher"
          }
        ],
        note: "Short descriptions from our directory records."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "How can I keep data off Observer’s servers?",
            a: "The privacy policy names three steps: compile the app from source, use a local model server and send alerts through Discord webhooks. The alerts themselves still go to Discord."
          },
          {
            q: "Can it work with a coding agent?",
            a: "Yes. The README documents an MCP server for clients such as Claude Code, OpenCode and Codex."
          },
          {
            q: "What does the paid tier cost?",
            a: "The web app’s published code lists Observer Pro at $20 a month after a 7-day trial; check the current price before buying."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Observer AI fits you if you want a watcher that can run a model on your own computer and you are comfortable reading its privacy terms. If you rely on phone calls or SMS, check which plan includes them first. If you want a searchable record of your screen instead, look at Screenpipe."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Terms of Service](https://observer-ai.com/terms) — limits and tiers, read 25 December 2026",
          "[Privacy policy](https://observer-ai.com/privacy) — data flows and providers",
          "[GitHub README](https://github.com/Roy3838/Observer#readme) — features and install routes",
          "[Releases](https://github.com/Roy3838/Observer/releases) — version 3.4.2 and installers"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Screenpipe](/power-local-llm/screenpipe-review) — screen recording with local search.",
          "[OpenClaw](/power-local-llm/openclaw-review) — an agent framework.",
          "[n8n](/power-local-llm/n8n-review) — workflow automation.",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Observer AI Review: Local Agents That Watch Your Screen",
      description: "Observer AI is open source: small agents watch your screen, camera or microphone with a local model and can wake a coding agent over MCP. Setup and limits.",
      url: "https://www.promptquorum.com/power-local-llm/observer-ai-review",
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
          name: "Observer AI"
        },
        {
          "@type": "Thing",
          name: "Screen monitoring agent"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        },
        {
          "@type": "Thing",
          name: "llama.cpp"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/observer-ai-review"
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
          name: "Observer AI Review",
          item: "https://www.promptquorum.com/power-local-llm/observer-ai-review"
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
    theme: "Local AI Agents & Tool Use",
    title: "Observer AI Review: Lokale Agenten für Ihren Bildschirm",
    seoTitle: "Observer AI Review: Lokale Agenten für Ihren Bildschirm",
    intro: "[Observer AI](https://observer-ai.com) ist ein quelloffenes (AGPL-3.0) Gerüst für kleine Agenten, die Bildschirm, Kamera oder Mikrofon beobachten. Das neueste Release ist Version 3.4.2 vom 18. Dezember 2026, und im Hauptzweig gab es am 23. Dezember 2026 einen Commit.",
    metaDescription: "Observer AI: quelloffene Agenten beobachten Bildschirm, Kamera oder Mikrofon mit lokalem Modell und wecken per MCP einen Coding-Agenten. Einrichtung.",
    twitterDescription: "Observer AI: quelloffene Agenten beobachten Bildschirm, Kamera oder Mikrofon mit lokalem Modell und wecken per MCP einen Coding-Agenten. Einrichtung.",
    audience: "Alle, die einen Bildschirm oder eine Kamera vom Rechner beobachten und sich bei Änderungen benachrichtigen lassen wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "observer ai review",
    targetKeywords: [
      "observer ai review",
      "observer ai deutsch",
      "observer ai lokal",
      "observer ai kosten",
      "observer ai datenschutz",
      "bildschirmüberwachung agent",
      "observer ai alternative"
    ],
    current_models_mentioned: [
      "OneJev",
      "Qwen3.5"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**[Observer AI](https://observer-ai.com) betreibt kleine Agenten, die Bildschirm, Kamera oder Mikrofon beobachten und reagieren, mit einem Modell auf Ihrem Rechner oder einem gehosteten.** Ein kleines lokales Entscheidungsmodell kann den Bildschirm beobachten und per MCP einen Coding-Agenten wecken, sobald sich die Antwort ändert.",
    quickAnswerTop: {
      de: {
        question: "Ist Observer AI kostenlos und lokal?",
        answer: "Die quelloffene App kann lokale Modelle kostenlos ausführen. Gehostete Modelle und manche Alarmkanäle laufen über Server von Observer und sind begrenzt.",
        bullets: [
          "Desktop-Installer enthalten llama.cpp.",
          "E-Mail-Alarme brauchen ein angemeldetes Konto.",
          "Es gibt kostenpflichtige Tarife.",
          "Lizenz: AGPL-3.0."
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
        label: "Vor der Installation von Observer AI",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Observer AI?",
        anchor: "what-is-observer-ai"
      },
      {
        label: "Download und Bezug",
        anchor: "get-it"
      },
      {
        label: "Einrichtung",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware"
      },
      {
        label: "Lokale KI und Funktionen",
        anchor: "key-features"
      },
      {
        label: "So nutzen Sie es",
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
            text: "Observer AI ist eine quelloffene App, deren Agenten Bildschirm, Kamera oder Mikrofon beobachten und bei Änderungen alarmieren oder Code ausführen."
          },
          {
            type: "plain-terms",
            text: "Sie sagen der App, worauf sie achten soll, etwa ein fertiges Rendering, und sie prüft weiter, damit Sie es nicht tun müssen."
          }
        ],
        items: [
          "Version 3.4.2 vom 18. Dezember 2026; Desktop, iOS und Android.",
          "Lokale Modelle über das mitgelieferte llama.cpp oder einen eigenen OpenAI-kompatiblen Server.",
          "Alarme per E-Mail, Telegram, Discord, Pushover, SMS, WhatsApp oder Anruf; SMS, WhatsApp und Anrufe setzen womöglich einen Bezahltarif voraus.",
          "Bezahltarife bringen Cloud-Guthaben und höhere Grenzen."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Observer AI nicht selbst getestet; diese Rezension beruht auf veröffentlichten Quellen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Observer AI",
        content: "**Klären Sie zuerst, ob Bildschirmdaten Ihren Rechner verlassen dürfen und wie Sie alarmiert werden wollen.**",
        items: [
          "**Telefonalarme:** Die [Nutzungsbedingungen](https://observer-ai.com/terms) (Oktober 2026) geben der Gratisstufe je 5 SMS, WhatsApp-Nachrichten und Anrufe pro Tag bei gemeinsamem Monatsbudget von 0,50 US-Dollar, die [Preistabelle der App](https://github.com/Roy3838/Observer/blob/main/app/src/components/PricingTable.tsx) (geändert am 1. Dezember 2026) zeigt sie aber nur bei Pro und Max. Prüfen Sie das in der App, bevor Sie sich darauf verlassen.",
          "**Konto:** E-Mail-Alarme gehen an die Adresse Ihres Observer-Kontos und brauchen eine Anmeldung; eine lokale Einrichtung ohne Anmeldung gibt es auch.",
          "**Cloud-Modelle:** Wählen Sie eines, gehen Prompts und Screenshots an externe KI-Anbieter; zwischengespeicherte Daten bleiben bis zu 24 Stunden.",
          "**Linux:** Das [Installationsskript](https://observer-ai.com/install.sh) setzt glibc 2.39 als Mindestversion für die Linux-Builds."
        ]
      },
      overview: {
        id: "what-is-observer-ai",
        title: "Was ist Observer AI?",
        content: [
          "**Jeder Agent läuft in einer Schleife: Sensor, Modell, dann Code.** Ein Sensor ist etwa ein Screenshot oder Kamerabild; der Code entscheidet, ob benachrichtigt, notiert oder ein Clip gestartet wird.",
          "Das Projekt beschreibt auch die Nutzung durch Coding-Agenten über MCP: Der Agent bittet Observer zu warten, und ein kleines lokales Entscheidungsmodell weckt ihn, sobald sich die Antwort ändert."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download und Bezug",
        content: [
          "**Laden Sie einen Desktop-Build, installieren Sie eine Handy-App oder testen Sie die Web-App im Browser.**"
        ],
        columns: [
          "Option",
          "Bezugsweg"
        ],
        rows: [
          {
            Option: "Website",
            Bezugsweg: "[observer-ai.com](https://observer-ai.com)"
          },
          {
            Option: "Desktop",
            Bezugsweg: "[Neuestes Release](https://github.com/Roy3838/Observer/releases/latest): Installer für macOS, Windows, Linux"
          },
          {
            Option: "Smartphone",
            Bezugsweg: "[App Store](https://apps.apple.com/us/app/observer-ai/id6758222050) und [Google Play](https://play.google.com/store/apps/details?id=com.observer.ai)"
          },
          {
            Option: "Browser",
            Bezugsweg: "[Web-App](https://app.observer-ai.com), das Modell wird in den Browser geladen"
          },
          {
            Option: "Quellcode",
            Bezugsweg: "[GitHub](https://github.com/Roy3838/Observer)"
          }
        ],
        note: "Die README bietet auch einen einzeiligen Installer im Terminal. Das Selbsthosten mit Docker oder Jupyter nennt sie veraltet."
      },
      setup: {
        id: "setup",
        title: "Einrichtung",
        content: [
          "**Installieren und dann festlegen, wo das Modell läuft.** Die Schritte folgen dem README."
        ],
        numberedItems: [
          "Desktop-Installer nutzen oder `curl -fsSL https://observer-ai.com/install.sh | sh` ausführen (Windows: `irm https://observer-ai.com/install.ps1 | iex`).",
          "Das mitgelieferte llama.cpp nutzen oder die Adresse Ihres Ollama-, llama.cpp- oder vLLM-Servers als eigenen Modellserver eintragen.",
          "Für Coding-Agenten `claude mcp add observer -- observe mcp` ausführen oder mit dem Token aus App Settings → MCP auf `http://127.0.0.1:3838/mcp` verbinden."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        items: [
          "Linux-Builds brauchen glibc 2.39 oder neuer, etwa Ubuntu 24.04, Debian 13 oder Fedora 40.",
          "Das lokale Entscheidungsmodell OneJev ist rund 1,3 GB groß.",
          "App-Sperre am Telefon braucht die mobile App unter iOS 16 oder neuer oder Android."
        ]
      },
      features: {
        id: "key-features",
        title: "Lokale KI und Funktionen",
        content: [
          "**Dies sind Angaben des Projekts.**"
        ],
        items: [
          "**Sensoren.** Bildschirm, Kamera, Zwischenablage, Speicher und mit Whisper transkribiertes Audio.",
          "**Modelle.** Ein lokales Entscheidungsmodell namens OneJev (etwa 1,3 GB), ein kleines Qwen3.5 oder jedes GGUF mit Bildverständnis.",
          "**Eigener Server.** Ollama, llama.cpp oder vLLM über eine eigene Serveradresse.",
          "**Video.** Agenten können Clips starten, markieren und beenden.",
          "**Handysperre.** Die Mobil-App kann andere Apps für eine Zeit blockieren."
        ]
      },
      usage: {
        id: "usage",
        title: "So nutzen Sie es",
        items: [
          "Sich melden lassen, wenn ein Rendering oder Download auf dem Bildschirm fertig ist.",
          "Einen Coding-Agenten auf Observer warten lassen; das lokale Modell prüft den Bildschirmausschnitt etwa alle 10 Sekunden.",
          "Videoclips per Agent starten, markieren und beenden."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "Eine E-Mail an eine andere Adresse klappt nicht: `sendEmail` geht an die Adresse des angemeldeten Kontos.",
          "SMS-, WhatsApp- oder Anrufalarme bleiben aus: Laut README muss die Nummer zuerst freigeschaltet werden.",
          "Kein Konto zur Hand: `sound()`-Alarme funktionieren ohne."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Sicherheit",
        content: [
          "**Damit nichts auf Observer-Servern landet, beschreibt die [Datenschutzerklärung](https://observer-ai.com/privacy): App selbst kompilieren, lokalen Modellserver nutzen und per Discord-Webhook alarmieren.** Für gehostete Inferenz nennt sie Meta, Cloudflare Workers AI, Anthropic, Fireworks.ai und OpenRouter. Die Nutzungsbedingungen nennen zusätzlich Google AI Studio. Außerdem erfasst laut Erklärung Datadog die Nutzung der App; in Sitzungsaufzeichnungen sind Text und Eingaben maskiert."
        ],
        callouts: [
          {
            type: "note",
            text: "Die Bedingungen untersagen die Überwachung von Personen ohne Einwilligung; das Aufzeichnen von Bildschirmen oder Räumen ist vielerorts geregelt. Keine Rechtsberatung."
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
            App: "[Screenpipe](/de/power-local-llm/screenpipe-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / kommerzielle Quelllizenz",
            "Wichtigster Unterschied": "Zeichnet Bildschirm und Ton zur späteren Suche auf"
          },
          {
            App: "[OpenClaw](/de/power-local-llm/openclaw-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Agenten-Framework für Aufgaben, die Sie ihm geben"
          },
          {
            App: "[n8n](/de/power-local-llm/n8n-review)",
            Plattformen: "Web, Linux, Mac, Windows",
            "Preis / Lizenz": "Freemium / Fair-Code",
            "Wichtigster Unterschied": "Workflow-Baukasten statt Bildschirmwächter"
          }
        ],
        note: "Kurzbeschreibungen aus unserem Verzeichnis. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Wie halte ich Daten von den Observer-Servern fern?",
            a: "Die Datenschutzerklärung nennt drei Schritte: App aus dem Quellcode kompilieren, lokalen Modellserver nutzen und Alarme per Discord-Webhook senden. Die Alarme selbst gehen weiterhin an Discord."
          },
          {
            q: "Arbeitet die App mit Coding-Agenten?",
            a: "Ja. Die README dokumentiert einen MCP-Server für Clients wie Claude Code, OpenCode und Codex."
          },
          {
            q: "Was kostet der Bezahltarif?",
            a: "Der veröffentlichte Code der Web-App nennt Observer Pro mit 20 $ im Monat nach 7 Testtagen; prüfen Sie den aktuellen Preis vor dem Kauf. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Observer AI passt, wenn Sie einen Wächter suchen, dessen Modell auf Ihrem Rechner laufen kann, und die Datenschutzregeln lesen. Wenn Sie auf Anrufe oder SMS angewiesen sind, prüfen Sie zuerst, welcher Tarif sie enthält. Wer ein durchsuchbares Protokoll des Bildschirms will, sieht sich Screenpipe an."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Nutzungsbedingungen](https://observer-ai.com/terms) — Grenzen und Tarife, gelesen am 25. Dezember 2026",
          "[Datenschutzerklärung](https://observer-ai.com/privacy) — Datenflüsse und Anbieter",
          "[GitHub-README](https://github.com/Roy3838/Observer#readme) — Funktionen und Installationswege",
          "[Releases](https://github.com/Roy3838/Observer/releases) — Version 3.4.2 und Installer"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Screenpipe](/de/power-local-llm/screenpipe-review) — Bildschirmaufzeichnung mit lokaler Suche.",
          "[OpenClaw](/de/power-local-llm/openclaw-review) — ein Agenten-Framework.",
          "[n8n](/de/power-local-llm/n8n-review) — Workflow-Automatisierung.",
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
    theme: "Local AI Agents & Tool Use",
    title: "Avis sur Observer AI : des agents surveillent l’écran",
    seoTitle: "Avis sur Observer AI : des agents surveillent l’écran",
    intro: "[Observer AI](https://observer-ai.com) est un cadre open source (AGPL-3.0) pour de petits agents qui observent un écran, une caméra ou un micro. La dernière version est la 3.4.2 du 18 décembre 2026, et la branche principale a reçu un commit le 23 décembre 2026.",
    metaDescription: "Observer AI, open source : des agents surveillent écran, caméra ou micro avec un modèle local et réveillent un agent de code via MCP. Installation.",
    twitterDescription: "Observer AI, open source : des agents surveillent écran, caméra ou micro avec un modèle local et réveillent un agent de code via MCP. Installation.",
    audience: "Les personnes qui veulent qu'un ordinateur surveille un écran ou une caméra et les prévienne d'un changement.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "observer ai review",
    targetKeywords: [
      "observer ai avis",
      "observer ai",
      "observer ai local",
      "observer ai prix",
      "observer ai confidentialité",
      "agent surveillance écran",
      "alternative observer ai"
    ],
    current_models_mentioned: [
      "OneJev",
      "Qwen3.5"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**[Observer AI](https://observer-ai.com) exécute de petits agents qui observent votre écran, caméra ou micro et réagissent, avec un modèle sur votre ordinateur ou hébergé.** Un petit modèle de décision local peut surveiller l’écran et réveiller un agent de code via MCP quand la réponse change.",
    quickAnswerTop: {
      fr: {
        question: "Observer AI est-il gratuit et local ?",
        answer: "L'application open source peut exécuter des modèles locaux sans frais. Les modèles hébergés et certains canaux d'alerte passent par les serveurs d'Observer et sont limités.",
        bullets: [
          "Les installateurs de bureau incluent llama.cpp.",
          "Les alertes e-mail exigent un compte connecté.",
          "Des offres payantes existent.",
          "Licence : AGPL-3.0."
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
        label: "Avant d’installer Observer AI",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Observer AI ?",
        anchor: "what-is-observer-ai"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration",
        anchor: "setup"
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
        label: "Comment l’utiliser",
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
            text: "Observer AI est une application open source dont les agents observent un écran, une caméra ou un micro et alertent ou exécutent du code lors d'un changement."
          },
          {
            type: "plain-terms",
            text: "Vous indiquez ce qu'il faut guetter, par exemple la fin d'un rendu, et elle vérifie à votre place."
          }
        ],
        items: [
          "Version 3.4.2 du 18 décembre 2026 ; bureau, iOS et Android.",
          "Modèles locaux via llama.cpp intégré ou votre propre serveur compatible OpenAI.",
          "Alertes par e-mail, Telegram, Discord, Pushover, SMS, WhatsApp ou appel ; les SMS, WhatsApp et appels peuvent exiger une offre payante.",
          "Les offres payantes ajoutent des crédits cloud et des limites plus hautes."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Observer AI en pratique ; cet article repose sur des sources publiées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Observer AI",
        content: "**Décidez d'abord si les données d'écran peuvent quitter votre ordinateur et comment vous voulez être prévenu.**",
        items: [
          "**Alertes téléphoniques :** les [conditions](https://observer-ai.com/terms) (octobre 2026) accordent à l’offre gratuite 5 SMS, messages WhatsApp et appels par jour avec un budget mensuel commun de 0,50 $, mais le [tableau des tarifs de l’appli](https://github.com/Roy3838/Observer/blob/main/app/src/components/PricingTable.tsx) (modifié le 1er décembre 2026) ne les montre que pour Pro et Max. Vérifiez dans l’appli avant de compter dessus.",
          "**Compte :** les alertes e-mail partent vers l’adresse de votre compte Observer et exigent une connexion ; une configuration locale sans connexion existe aussi.",
          "**Modèles cloud :** si vous en choisissez un, requêtes et captures vont à des fournisseurs d’IA externes, et les données mises en cache restent jusqu’à 24 heures.",
          "**Linux :** le [script d’installation](https://observer-ai.com/install.sh) fixe glibc 2.39 comme minimum pour les versions Linux."
        ]
      },
      overview: {
        id: "what-is-observer-ai",
        title: "Qu’est-ce que Observer AI ?",
        content: [
          "**Chaque agent suit une boucle : capteur, modèle, puis code.** Un capteur est par exemple une capture d'écran ou une image de caméra ; le code décide d'alerter, de noter ou de démarrer un clip.",
          "Le projet décrit aussi l'usage par des agents de code via MCP : l'agent demande à Observer d'attendre, et un petit modèle de décision local le réveille quand la réponse change."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Téléchargez une version de bureau, installez l'application mobile ou essayez la version web.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[observer-ai.com](https://observer-ai.com)"
          },
          {
            Option: "Bureau",
            "Comment l’obtenir": "[Dernière version](https://github.com/Roy3838/Observer/releases/latest) : installateurs macOS, Windows, Linux"
          },
          {
            Option: "Téléphone",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/us/app/observer-ai/id6758222050) et [Google Play](https://play.google.com/store/apps/details?id=com.observer.ai)"
          },
          {
            Option: "Navigateur",
            "Comment l’obtenir": "[Application web](https://app.observer-ai.com), le modèle se télécharge dans le navigateur"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Roy3838/Observer)"
          }
        ],
        note: "Le README propose aussi un installateur en une ligne dans le terminal. Il qualifie d'obsolète l'auto-hébergement avec Docker ou Jupyter."
      },
      setup: {
        id: "setup",
        title: "Configuration",
        content: [
          "**Installez, puis choisissez où tourne le modèle.** Les étapes suivent le README."
        ],
        numberedItems: [
          "Utilisez un installateur de bureau ou lancez `curl -fsSL https://observer-ai.com/install.sh | sh` (Windows : `irm https://observer-ai.com/install.ps1 | iex`).",
          "Utilisez le llama.cpp fourni ou saisissez l’adresse de votre serveur Ollama, llama.cpp ou vLLM comme serveur de modèles personnalisé.",
          "Pour les agents de code, lancez `claude mcp add observer -- observe mcp` ou connectez-vous à `http://127.0.0.1:3838/mcp` avec le jeton de App Settings → MCP."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle requise",
        items: [
          "Les versions Linux demandent glibc 2.39 ou plus récent, par exemple Ubuntu 24.04, Debian 13 ou Fedora 40.",
          "Le modèle de décision local OneJev pèse environ 1,3 Go.",
          "Le verrouillage d’applis sur téléphone demande l’appli mobile sous iOS 16 ou plus, ou Android."
        ]
      },
      features: {
        id: "key-features",
        title: "IA locale et fonctions",
        content: [
          "**Ce sont les descriptions du projet.**"
        ],
        items: [
          "**Capteurs.** Écran, caméra, presse-papiers, mémoire et audio transcrit avec Whisper.",
          "**Modèles.** Un modèle de décision local nommé OneJev (environ 1,3 Go), un petit Qwen3.5 ou tout GGUF avec vision.",
          "**Serveur personnel.** Ollama, llama.cpp ou vLLM via une adresse de serveur personnalisée.",
          "**Vidéo.** Les agents peuvent lancer, marquer et arrêter des clips.",
          "**Verrouillage.** L’application mobile peut bloquer les autres applications pendant un temps."
        ]
      },
      usage: {
        id: "usage",
        title: "Comment l’utiliser",
        items: [
          "Être prévenu quand un rendu ou un téléchargement à l’écran est terminé.",
          "Faire attendre un agent de code sur Observer ; le modèle local vérifie la zone d’écran environ toutes les 10 secondes.",
          "Démarrer, marquer et arrêter des clips vidéo depuis un agent."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "Un e-mail vers une autre adresse échoue : `sendEmail` part vers l’adresse du compte connecté.",
          "Les alertes SMS, WhatsApp ou appel restent muettes : selon le README, le numéro doit d’abord être autorisé.",
          "Sans compte : les alertes `sound()` fonctionnent quand même."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et sécurité",
        content: [
          "**Pour que rien n'arrive sur les serveurs d'Observer, la [politique de confidentialité](https://observer-ai.com/privacy) décrit ceci : compiler soi-même l'application, utiliser un serveur de modèles local et des webhooks Discord.** Pour l'inférence hébergée, elle cite Meta, Cloudflare Workers AI, Anthropic, Fireworks.ai et OpenRouter. Les conditions citent aussi Google AI Studio. Elle indique aussi que Datadog mesure l'usage de l'application, avec texte et saisies masqués dans les enregistrements de session."
        ],
        callouts: [
          {
            type: "note",
            text: "Les conditions interdisent de surveiller des personnes sans consentement ; filmer un écran ou une pièce est encadré dans de nombreux pays. Ceci n'est pas un conseil juridique."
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
            Application: "[Screenpipe](/fr/power-local-llm/screenpipe-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / licence source commerciale",
            "Différence principale": "Enregistre écran et son pour les retrouver"
          },
          {
            Application: "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Cadre d’agents qui exécute vos tâches"
          },
          {
            Application: "[n8n](/fr/power-local-llm/n8n-review)",
            Plateformes: "Web, Linux, Mac, Windows",
            "Prix / licence": "Freemium / fair-code",
            "Différence principale": "Outil de workflows plutôt que veille d’écran"
          }
        ],
        note: "Descriptions brèves tirées de notre annuaire. Prix en dollars US ; les prix en France peuvent varier."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Comment éviter les serveurs d’Observer ?",
            a: "La politique cite trois étapes : compiler l'application depuis le code source, utiliser un serveur de modèles local et envoyer les alertes par webhook Discord. Les alertes, elles, vont toujours à Discord."
          },
          {
            q: "Fonctionne-t-il avec un agent de code ?",
            a: "Oui. Le README documente un serveur MCP pour des clients tels que Claude Code, OpenCode et Codex."
          },
          {
            q: "Combien coûte l’offre payante ?",
            a: "Le code publié de l’application web indique Observer Pro à 20 $ par mois après 7 jours d’essai ; vérifiez le prix actuel avant d’acheter. Prix en dollars US ; les prix en France peuvent varier."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Observer AI convient si vous voulez un guetteur dont le modèle peut tourner sur votre ordinateur et que vous lisez ses règles de confidentialité. Si vous comptez sur les appels ou les SMS, vérifiez d’abord quelle offre les inclut. Pour un historique d'écran consultable, regardez Screenpipe."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Conditions d’utilisation](https://observer-ai.com/terms) — limites et offres, lues le 25 décembre 2026",
          "[Politique de confidentialité](https://observer-ai.com/privacy) — flux de données et fournisseurs",
          "[README GitHub](https://github.com/Roy3838/Observer#readme) — fonctions et installation",
          "[Versions](https://github.com/Roy3838/Observer/releases) — version 3.4.2 et installateurs"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Screenpipe](/fr/power-local-llm/screenpipe-review) — enregistrement d'écran avec recherche locale.",
          "[OpenClaw](/fr/power-local-llm/openclaw-review) — un cadre d’agents.",
          "[n8n](/fr/power-local-llm/n8n-review) — automatisation de workflows.",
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
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de Observer AI: agentes que miran tu pantalla",
    seoTitle: "Reseña de Observer AI: agentes que miran tu pantalla",
    intro: "[Observer AI](https://observer-ai.com) es un marco de código abierto (AGPL-3.0) para pequeños agentes que observan una pantalla, cámara o micrófono. La última versión es la 3.4.2 del 18 de diciembre de 2026, y la rama principal recibió un commit el 23 de diciembre de 2026.",
    metaDescription: "Observer AI, de código abierto: agentes que vigilan pantalla, cámara o micrófono con un modelo local y despiertan a un agente de código por MCP.",
    twitterDescription: "Observer AI, de código abierto: agentes que vigilan pantalla, cámara o micrófono con un modelo local y despiertan a un agente de código por MCP.",
    audience: "Quien quiera que un equipo vigile una pantalla o una cámara y le avise cuando algo cambie.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "observer ai review",
    targetKeywords: [
      "observer ai opinión",
      "observer ai",
      "observer ai local",
      "observer ai precio",
      "observer ai privacidad",
      "agente vigilancia pantalla",
      "alternativa observer ai"
    ],
    current_models_mentioned: [
      "OneJev",
      "Qwen3.5"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**[Observer AI](https://observer-ai.com) ejecuta pequeños agentes que observan tu pantalla, cámara o micrófono y reaccionan, con un modelo en tu equipo o alojado.** Un pequeño modelo de decisión local puede vigilar la pantalla y despertar por MCP a un agente de código cuando cambia la respuesta.",
    quickAnswerTop: {
      es: {
        question: "¿Observer AI es gratis y local?",
        answer: "La app de código abierto puede ejecutar modelos locales sin coste. Los modelos alojados y algunos canales de aviso pasan por los servidores de Observer y tienen límites.",
        bullets: [
          "Los instaladores de escritorio incluyen llama.cpp.",
          "Las alertas por correo exigen iniciar sesión.",
          "Hay planes de pago.",
          "Licencia: AGPL-3.0."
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
        label: "Antes de instalar Observer AI",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Observer AI?",
        anchor: "what-is-observer-ai"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Configuración",
        anchor: "setup"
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
        label: "Cómo se usa",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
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
            text: "Observer AI es una app de código abierto cuyos agentes observan pantalla, cámara o micrófono y avisan o ejecutan código cuando algo cambia."
          },
          {
            type: "plain-terms",
            text: "Le dices qué buscar, por ejemplo un render terminado, y sigue comprobando para que no tengas que hacerlo."
          }
        ],
        items: [
          "Versión 3.4.2, del 18 de diciembre de 2026; escritorio, iOS y Android.",
          "Modelos locales con el llama.cpp incluido o tu propio servidor compatible con OpenAI.",
          "Alertas por correo, Telegram, Discord, Pushover, SMS, WhatsApp o llamada; SMS, WhatsApp y llamadas pueden exigir un plan de pago.",
          "Los planes de pago añaden créditos en la nube y límites más altos."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Observer AI en la práctica; esta reseña se basa en fuentes publicadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Observer AI",
        content: "**Decide primero si los datos de tu pantalla pueden salir del equipo y cómo quieres recibir los avisos.**",
        items: [
          "**Alertas telefónicas:** los [términos](https://observer-ai.com/terms) (octubre de 2026) dan al plan gratuito 5 SMS, mensajes de WhatsApp y llamadas al día con un presupuesto mensual común de 0,50 USD, pero la [tabla de precios de la app](https://github.com/Roy3838/Observer/blob/main/app/src/components/PricingTable.tsx) (modificada el 1 de diciembre de 2026) solo los muestra en Pro y Max. Compruébalo en la app antes de confiar en ellos.",
          "**Cuenta:** las alertas por correo van a la dirección de tu cuenta de Observer y exigen sesión; también hay una configuración local sin sesión.",
          "**Modelos en la nube:** si eliges uno, los prompts y capturas van a proveedores de IA externos y los datos en caché se guardan hasta 24 horas.",
          "**Linux:** el [script de instalación](https://observer-ai.com/install.sh) fija glibc 2.39 como mínimo para sus versiones de Linux."
        ]
      },
      overview: {
        id: "what-is-observer-ai",
        title: "¿Qué es Observer AI?",
        content: [
          "**Cada agente sigue un bucle: sensor, modelo y código.** Un sensor es, por ejemplo, una captura de pantalla o un fotograma; el código decide si avisar, anotar o grabar un clip.",
          "El proyecto describe además su uso por agentes de programación mediante MCP: el agente pide a Observer que espere y un pequeño modelo de decisión local lo despierta cuando cambia la respuesta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Descarga una versión de escritorio, instala la app móvil o prueba la versión web.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[observer-ai.com](https://observer-ai.com)"
          },
          {
            "Opción": "Escritorio",
            "Cómo obtenerlo": "[Última versión](https://github.com/Roy3838/Observer/releases/latest): instaladores para macOS, Windows y Linux"
          },
          {
            "Opción": "Móvil",
            "Cómo obtenerlo": "[App Store](https://apps.apple.com/us/app/observer-ai/id6758222050) y [Google Play](https://play.google.com/store/apps/details?id=com.observer.ai)"
          },
          {
            "Opción": "Navegador",
            "Cómo obtenerlo": "[App web](https://app.observer-ai.com), el modelo se descarga en el navegador"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/Roy3838/Observer)"
          }
        ],
        note: "El README ofrece además un instalador de una línea en la terminal. Llama obsoleto al autoalojamiento con Docker o Jupyter."
      },
      setup: {
        id: "setup",
        title: "Configuración",
        content: [
          "**Instala y luego elige dónde se ejecuta el modelo.** Los pasos siguen el README."
        ],
        numberedItems: [
          "Usa un instalador de escritorio o ejecuta `curl -fsSL https://observer-ai.com/install.sh | sh` (Windows: `irm https://observer-ai.com/install.ps1 | iex`).",
          "Usa el llama.cpp incluido o indica la dirección de tu Ollama, llama.cpp o vLLM como servidor de modelos propio.",
          "Para agentes de código, ejecuta `claude mcp add observer -- observe mcp` o conecta a `http://127.0.0.1:3838/mcp` con el token de App Settings → MCP."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "Las versiones Linux requieren glibc 2.39 o posterior, como Ubuntu 24.04, Debian 13 o Fedora 40.",
          "El modelo de decisión local OneJev ocupa unos 1,3 GB.",
          "Bloquear apps en el móvil requiere la app móvil con iOS 16 o posterior, o Android."
        ]
      },
      features: {
        id: "key-features",
        title: "IA local y funciones",
        content: [
          "**Son descripciones del propio proyecto.**"
        ],
        items: [
          "**Sensores.** Pantalla, cámara, portapapeles, memoria y audio transcrito con Whisper.",
          "**Modelos.** Un modelo de decisión local llamado OneJev (unos 1,3 GB), un Qwen3.5 pequeño o cualquier GGUF con visión.",
          "**Servidor propio.** Ollama, llama.cpp o vLLM mediante una dirección de servidor personalizada.",
          "**Vídeo.** Los agentes pueden iniciar, marcar y detener clips.",
          "**Bloqueo.** La app móvil puede bloquear otras apps durante un tiempo."
        ]
      },
      usage: {
        id: "usage",
        title: "Cómo se usa",
        items: [
          "Pide que te avise cuando termine un render o una descarga en pantalla.",
          "Haz que un agente de código espere a Observer; el modelo local revisa la zona de pantalla cada 10 segundos aproximadamente.",
          "Inicia, marca y detén clips de vídeo desde un agente."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "Un correo a otra dirección falla: `sendEmail` va a la dirección de la cuenta conectada.",
          "Las alertas por SMS, WhatsApp o llamada no llegan: según el README, antes hay que autorizar el número.",
          "Sin cuenta: las alertas `sound()` funcionan igualmente."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y seguridad",
        content: [
          "**Para que nada llegue a los servidores de Observer, la [política de privacidad](https://observer-ai.com/privacy) describe compilar tú mismo la app, usar un servidor de modelos local y avisar con webhooks de Discord.** Para la inferencia alojada cita a Meta, Cloudflare Workers AI, Anthropic, Fireworks.ai y OpenRouter. Los términos mencionan además Google AI Studio. También señala que Datadog mide el uso de la app, con texto y entradas ocultos en las grabaciones de sesión."
        ],
        callouts: [
          {
            type: "note",
            text: "Las condiciones prohíben vigilar a personas sin consentimiento; grabar pantallas o estancias está regulado en muchos lugares. Esto no es asesoramiento legal."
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
            App: "[Screenpipe](/es/power-local-llm/screenpipe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / licencia de código comercial",
            "Diferencia principal": "Graba pantalla y audio para buscarlos después"
          },
          {
            App: "[OpenClaw](/es/power-local-llm/openclaw-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Marco de agentes que ejecuta tus tareas"
          },
          {
            App: "[n8n](/es/power-local-llm/n8n-review)",
            Plataformas: "Web, Linux, Mac, Windows",
            "Precio / licencia": "Freemium / fair-code",
            "Diferencia principal": "Creador de flujos, no un vigilante de pantalla"
          }
        ],
        note: "Descripciones breves de nuestro directorio. Los precios en tu país pueden variar según impuestos locales."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Cómo evito que mis datos lleguen a Observer?",
            a: "La política indica tres pasos: compilar la app desde el código fuente, usar un servidor de modelos local y enviar los avisos por webhook de Discord. Los avisos sí llegan a Discord."
          },
          {
            q: "¿Funciona con un agente de programación?",
            a: "Sí. El README documenta un servidor MCP para clientes como Claude Code, OpenCode y Codex."
          },
          {
            q: "¿Cuánto cuesta el plan de pago?",
            a: "El código publicado de la app web muestra Observer Pro a 20 $ al mes tras 7 días de prueba; revisa el precio actual antes de comprar. Los precios en tu país pueden variar según impuestos locales."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Observer AI te encaja si quieres un vigilante cuyo modelo pueda funcionar en tu equipo y lees sus condiciones de privacidad. Si dependes de llamadas o SMS, comprueba primero qué plan los incluye. Si buscas un historial de pantalla consultable, mira Screenpipe."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Condiciones de servicio](https://observer-ai.com/terms) — límites y planes, leídas el 25 de diciembre de 2026",
          "[Política de privacidad](https://observer-ai.com/privacy) — flujos de datos y proveedores",
          "[README de GitHub](https://github.com/Roy3838/Observer#readme) — funciones e instalación",
          "[Versiones](https://github.com/Roy3838/Observer/releases) — versión 3.4.2 e instaladores"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Screenpipe](/es/power-local-llm/screenpipe-review) — grabación de pantalla con búsqueda local.",
          "[OpenClaw](/es/power-local-llm/openclaw-review) — un marco de agentes.",
          "[n8n](/es/power-local-llm/n8n-review) — automatización de flujos.",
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
    theme: "Local AI Agents & Tool Use",
    title: "Análise do Observer AI: agentes locais que observam a tela",
    seoTitle: "Análise do Observer AI: agentes locais que observam a tela",
    intro: "O [Observer AI](https://observer-ai.com) é uma estrutura de código aberto (AGPL-3.0) para pequenos agentes que observam tela, câmera ou microfone. A versão mais recente é a 3.4.2, de 18 de dezembro de 2026, e o ramo principal recebeu um commit em 23 de dezembro de 2026.",
    metaDescription: "Observer AI, código aberto: agentes observam tela, câmera ou microfone com um modelo local e acordam um agente de código via MCP. Instalação.",
    twitterDescription: "Observer AI, código aberto: agentes observam tela, câmera ou microfone com um modelo local e acordam um agente de código via MCP. Instalação.",
    audience: "Quem quer que o computador vigie uma tela ou câmera e avise quando algo mudar.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "observer ai review",
    targetKeywords: [
      "observer ai review",
      "observer ai",
      "observer ai local",
      "observer ai preço",
      "observer ai privacidade",
      "agente monitora tela",
      "alternativa observer ai"
    ],
    current_models_mentioned: [
      "OneJev",
      "Qwen3.5"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**O [Observer AI](https://observer-ai.com) roda pequenos agentes que observam sua tela, câmera ou microfone e reagem, com um modelo no seu computador ou hospedado.** Um pequeno modelo de decisão local pode observar a tela e acordar um agente de código via MCP quando a resposta muda.",
    quickAnswerTop: {
      pt: {
        question: "O Observer AI é grátis e local?",
        answer: "O app de código aberto pode rodar modelos locais sem custo. Modelos hospedados e alguns canais de alerta passam pelos servidores do Observer e têm limites.",
        bullets: [
          "Os instaladores de desktop incluem o llama.cpp.",
          "Alertas por e-mail exigem login.",
          "Há planos pagos.",
          "Licença: AGPL-3.0."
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
        label: "Antes de instalar o Observer AI",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Observer AI?",
        anchor: "what-is-observer-ai"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Configuração",
        anchor: "setup"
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
        label: "Como usar",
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
            text: "O Observer AI é um app de código aberto cujos agentes observam tela, câmera ou microfone e avisam ou executam código quando algo muda."
          },
          {
            type: "plain-terms",
            text: "Você diz o que procurar, como uma renderização concluída, e ele continua verificando por você."
          }
        ],
        items: [
          "Versão 3.4.2, de 18 de dezembro de 2026; desktop, iOS e Android.",
          "Modelos locais pelo llama.cpp incluído ou por um servidor seu compatível com OpenAI.",
          "Alertas por e-mail, Telegram, Discord, Pushover, SMS, WhatsApp ou ligação; SMS, WhatsApp e ligações podem exigir um plano pago.",
          "Planos pagos acrescentam créditos na nuvem e limites maiores."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Observer AI na prática; esta análise se baseia em fontes publicadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Observer AI",
        content: "**Decida antes se os dados da tela podem sair do computador e como você quer ser avisado.**",
        items: [
          "**Alertas por telefone:** os [termos](https://observer-ai.com/terms) (outubro de 2026) dão ao plano grátis 5 SMS, mensagens de WhatsApp e ligações por dia com um orçamento mensal comum de US$ 0,50, mas a [tabela de preços do app](https://github.com/Roy3838/Observer/blob/main/app/src/components/PricingTable.tsx) (alterada em 1º de dezembro de 2026) só os mostra no Pro e no Max. Confira no app antes de contar com eles.",
          "**Conta:** alertas por e-mail vão para o endereço da sua conta Observer e exigem login; há também uma configuração local sem login.",
          "**Modelos na nuvem:** se você escolher um, prompts e capturas vão para provedores de IA externos e os dados em cache ficam até 24 horas.",
          "**Linux:** o [script de instalação](https://observer-ai.com/install.sh) define glibc 2.39 como mínimo para as versões Linux."
        ]
      },
      overview: {
        id: "what-is-observer-ai",
        title: "O que é o Observer AI?",
        content: [
          "**Cada agente segue um ciclo: sensor, modelo e código.** Um sensor é, por exemplo, uma captura de tela ou quadro de câmera; o código decide avisar, anotar ou gravar um clipe.",
          "O projeto também descreve o uso por agentes de programação via MCP: o agente pede ao Observer que espere, e um pequeno modelo de decisão local o acorda quando a resposta muda."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Baixe uma versão de desktop, instale o app móvel ou experimente a versão web.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[observer-ai.com](https://observer-ai.com)"
          },
          {
            "Opção": "Desktop",
            "Como obter": "[Versão mais recente](https://github.com/Roy3838/Observer/releases/latest): instaladores para macOS, Windows e Linux"
          },
          {
            "Opção": "Celular",
            "Como obter": "[App Store](https://apps.apple.com/us/app/observer-ai/id6758222050) e [Google Play](https://play.google.com/store/apps/details?id=com.observer.ai)"
          },
          {
            "Opção": "Navegador",
            "Como obter": "[App web](https://app.observer-ai.com), o modelo é baixado no navegador"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Roy3838/Observer)"
          }
        ],
        note: "O README também oferece um instalador de uma linha no terminal. Ele chama de obsoleta a hospedagem própria com Docker ou Jupyter."
      },
      setup: {
        id: "setup",
        title: "Configuração",
        content: [
          "**Instale e depois escolha onde o modelo roda.** Os passos seguem o README."
        ],
        numberedItems: [
          "Use um instalador de desktop ou execute `curl -fsSL https://observer-ai.com/install.sh | sh` (Windows: `irm https://observer-ai.com/install.ps1 | iex`).",
          "Use o llama.cpp incluído ou informe o endereço do seu Ollama, llama.cpp ou vLLM como servidor de modelos próprio.",
          "Para agentes de código, execute `claude mcp add observer -- observe mcp` ou conecte em `http://127.0.0.1:3838/mcp` com o token de App Settings → MCP."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "Os builds Linux exigem glibc 2.39 ou mais recente, como Ubuntu 24.04, Debian 13 ou Fedora 40.",
          "O modelo de decisão local OneJev tem cerca de 1,3 GB.",
          "Bloquear apps no celular exige o app móvel no iOS 16 ou superior, ou Android."
        ]
      },
      features: {
        id: "key-features",
        title: "IA local e recursos",
        content: [
          "**São descrições do próprio projeto.**"
        ],
        items: [
          "**Sensores.** Tela, câmera, área de transferência, memória e áudio transcrito com Whisper.",
          "**Modelos.** Um modelo de decisão local chamado OneJev (cerca de 1,3 GB), um Qwen3.5 pequeno ou qualquer GGUF com visão.",
          "**Servidor próprio.** Ollama, llama.cpp ou vLLM por um endereço de servidor personalizado.",
          "**Vídeo.** Agentes podem iniciar, marcar e parar clipes.",
          "**Bloqueio.** O app móvel pode bloquear outros apps por um tempo."
        ]
      },
      usage: {
        id: "usage",
        title: "Como usar",
        items: [
          "Peça para ser avisado quando um render ou download na tela terminar.",
          "Faça um agente de código esperar o Observer; o modelo local verifica a área da tela a cada cerca de 10 segundos.",
          "Inicie, marque e pare clipes de vídeo por um agente."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "Um e-mail para outro endereço falha: `sendEmail` vai para o endereço da conta conectada.",
          "Alertas por SMS, WhatsApp ou ligação não chegam: segundo o README, o número precisa ser liberado antes.",
          "Sem conta: os alertas `sound()` funcionam mesmo assim."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e segurança",
        content: [
          "**Para que nada chegue aos servidores do Observer, a [política de privacidade](https://observer-ai.com/privacy) descreve compilar o app por conta própria, usar um servidor de modelos local e webhooks do Discord.** Para inferência hospedada, ela cita Meta, Cloudflare Workers AI, Anthropic, Fireworks.ai e OpenRouter. Os termos citam também o Google AI Studio. Também informa que o Datadog mede o uso do app, com texto e entradas mascarados nas gravações de sessão."
        ],
        callouts: [
          {
            type: "note",
            text: "Os termos proíbem monitorar pessoas sem consentimento; gravar telas ou ambientes é regulado em muitos lugares. Isto não é aconselhamento jurídico."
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
            App: "[Screenpipe](/pt/power-local-llm/screenpipe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / licença comercial de código",
            "Principal diferença": "Grava tela e áudio para buscar depois"
          },
          {
            App: "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Estrutura de agentes que executa suas tarefas"
          },
          {
            App: "[n8n](/pt/power-local-llm/n8n-review)",
            Plataformas: "Web, Linux, Mac, Windows",
            "Preço / licença": "Freemium / fair-code",
            "Principal diferença": "Construtor de fluxos, não um vigia de tela"
          }
        ],
        note: "Descrições curtas do nosso diretório. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Como evitar que dados cheguem ao Observer?",
            a: "A política cita três passos: compilar o app a partir do código-fonte, usar um servidor de modelos local e enviar alertas por webhook do Discord. Os alertas em si vão para o Discord."
          },
          {
            q: "Funciona com um agente de programação?",
            a: "Sim. O README documenta um servidor MCP para clientes como Claude Code, OpenCode e Codex."
          },
          {
            q: "Quanto custa o plano pago?",
            a: "O código publicado do app web lista o Observer Pro a US$ 20 por mês após 7 dias de teste; confira o preço atual antes de comprar. Os preços no Brasil podem variar bastante devido a impostos de importação."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Observer AI serve para quem quer um vigia cujo modelo pode rodar no próprio computador e lê as regras de privacidade. Se você depende de ligações ou SMS, confira primeiro qual plano os inclui. Para um histórico de tela pesquisável, veja o Screenpipe."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Termos de serviço](https://observer-ai.com/terms) — limites e planos, lidos em 25 de dezembro de 2026",
          "[Política de privacidade](https://observer-ai.com/privacy) — fluxos de dados e provedores",
          "[README no GitHub](https://github.com/Roy3838/Observer#readme) — recursos e instalação",
          "[Versões](https://github.com/Roy3838/Observer/releases) — versão 3.4.2 e instaladores"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Screenpipe](/pt/power-local-llm/screenpipe-review) — gravação de tela com busca local.",
          "[OpenClaw](/pt/power-local-llm/openclaw-review) — uma estrutura de agentes.",
          "[n8n](/pt/power-local-llm/n8n-review) — automação de fluxos.",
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
    theme: "Local AI Agents & Tool Use",
    title: "Observer AIレビュー：画面を見張るローカルエージェント",
    seoTitle: "Observer AIレビュー：画面を見張るローカルエージェント",
    intro: "[Observer AI](https://observer-ai.com)は画面・カメラ・マイクを見張る小型エージェント向けのオープンソース(AGPL-3.0)の仕組みです。最新版は2026年12月18日の3.4.2で、mainブランチには2026年12月23日にコミットがありました。",
    metaDescription: "Observer AIはオープンソース。小さなエージェントがローカルモデルで画面・カメラ・マイクを監視し、MCP経由でコーディングエージェントを起こします。",
    twitterDescription: "Observer AIはオープンソース。小さなエージェントがローカルモデルで画面・カメラ・マイクを監視し、MCP経由でコーディングエージェントを起こします。",
    audience: "画面やカメラをPCに見張らせ、変化があれば知らせてほしい人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "observer ai レビュー",
    targetKeywords: [
      "observer ai レビュー",
      "observer ai 使い方",
      "observer ai ローカル",
      "observer ai 料金",
      "observer ai プライバシー",
      "画面監視 エージェント",
      "observer ai 代替"
    ],
    current_models_mentioned: [
      "OneJev",
      "Qwen3.5"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**[Observer AI](https://observer-ai.com)は画面・カメラ・マイクを見張って反応する小さなエージェントを動かすアプリで、モデルは手元のPCでもホスト型でも使えます。**小さなローカル判定モデルが画面を監視し、答えが変わるとMCP経由でコーディングエージェントを起こせます。",
    quickAnswerTop: {
      ja: {
        question: "Observer AIは無料でローカル動作しますか?",
        answer: "オープンソースのアプリはローカルモデルを無料で動かせます。ホスト型モデルと一部の通知はObserverのサーバーを経由し、上限があります。",
        bullets: [
          "デスクトップ版はllama.cppを同梱。",
          "メール通知にはログインが必要。",
          "有料プランもあります。",
          "ライセンス:AGPL-3.0。"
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
        label: "Observer AIを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "Observer AIとは？",
        anchor: "what-is-observer-ai"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "セットアップ",
        anchor: "setup"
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
        label: "使い方",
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
            text: "Observer AIは、エージェントが画面やカメラやマイクを見て、変化があれば通知やコード実行を行うオープンソースアプリです。"
          },
          {
            type: "plain-terms",
            text: "「レンダリングが終わったら」のように条件を伝えると、代わりに確認し続けます。"
          }
        ],
        items: [
          "2026年12月18日の3.4.2版。デスクトップ、iOS、Androidに対応。",
          "同梱のllama.cppか、自前のOpenAI互換サーバーでローカルモデルを使用。",
          "通知はメール、Telegram、Discord、Pushover、SMS、WhatsApp、通話。SMS、WhatsApp、通話は有料プランが必要な場合があります。",
          "有料プランはクラウド利用枠と上限を拡大。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはObserver AIを実機で検証していません。このレビューは公開情報に基づいています。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Observer AIを導入する前に",
        content: "**画面データが端末の外に出てよいか、どの方法で通知したいかを先に決めましょう。**",
        items: [
          "**電話系の通知：** [利用規約](https://observer-ai.com/terms)（2026年10月版）では、無料プランはSMS、WhatsApp、通話が各1日5件で月0.50ドルの枠を共有します。一方、アプリの[料金表](https://github.com/Roy3838/Observer/blob/main/app/src/components/PricingTable.tsx)（2026年12月1日変更）ではProとMaxのみの表示です。頼る前にアプリで確認してください。",
          "**アカウント:** メール通知はObserverアカウントの宛先に届くためログインが必要です。ログインなしのローカル構成もあります。",
          "**クラウドモデル:** 選ぶとプロンプトと画面画像が外部のAI事業者に送られ、キャッシュは最長24時間保持されます。",
          "**Linux:** [インストールスクリプト](https://observer-ai.com/install.sh)はLinux版の最低条件をglibc 2.39としています。"
        ]
      },
      overview: {
        id: "what-is-observer-ai",
        title: "Observer AIとは？",
        content: [
          "**各エージェントはセンサー、モデル、コードの順に繰り返します。** センサーは画面の静止画やカメラ画像などで、通知・記録・録画の開始はコードが決めます。",
          "MCP経由でコーディングエージェントから使う方法も案内されています。エージェントがObserverに待機を依頼し、小さなローカル判定モデルが答えの変化を知らせます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**デスクトップ版を入手するか、スマホアプリを入れるか、Web版を試します。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手先": "[observer-ai.com](https://observer-ai.com)"
          },
          {
            "項目": "デスクトップ",
            "入手先": "[最新リリース](https://github.com/Roy3838/Observer/releases/latest):macOS、Windows、Linux用インストーラー"
          },
          {
            "項目": "スマホ",
            "入手先": "[App Store](https://apps.apple.com/us/app/observer-ai/id6758222050)と[Google Play](https://play.google.com/store/apps/details?id=com.observer.ai)"
          },
          {
            "項目": "ブラウザ",
            "入手先": "[Web版](https://app.observer-ai.com)、モデルはブラウザに読み込みます"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub](https://github.com/Roy3838/Observer)"
          }
        ],
        note: "READMEには端末で実行する1行インストーラーもあります。DockerやJupyterでの自己ホストは非推奨とされています。"
      },
      setup: {
        id: "setup",
        title: "セットアップ",
        content: [
          "**インストールしてから、モデルを動かす場所を選びます。** 手順はREADMEに沿っています。"
        ],
        numberedItems: [
          "デスクトップ版のインストーラーを使うか、`curl -fsSL https://observer-ai.com/install.sh | sh`（Windowsは `irm https://observer-ai.com/install.ps1 | iex`）を実行します。",
          "同梱のllama.cppを使うか、Ollama・llama.cpp・vLLMのアドレスを独自モデルサーバーとして設定します。",
          "コーディングエージェントには `claude mcp add observer -- observe mcp` を実行するか、App Settings → MCPのトークンで `http://127.0.0.1:3838/mcp` に接続します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "必要なハードウェア",
        items: [
          "Linux版にはglibc 2.39以降が必要です（Ubuntu 24.04、Debian 13、Fedora 40など）。",
          "ローカル判定モデルOneJevは約1.3 GBです。",
          "スマホのアプリロックには、iOS 16以降またはAndroidのモバイルアプリが必要です。"
        ]
      },
      features: {
        id: "key-features",
        title: "ローカルAIと機能",
        content: [
          "**以下はプロジェクトの説明です。**"
        ],
        items: [
          "**センサー。** 画面、カメラ、クリップボード、メモリ、Whisperで文字起こしした音声。",
          "**モデル。** ローカル判定モデルOneJev(約1.3 GB)、小型のQwen3.5、または画像対応のGGUF。",
          "**自前サーバー。** Ollama、llama.cpp、vLLMを独自のサーバーアドレスで接続。",
          "**動画。** エージェントはクリップの開始・印付け・停止ができます。",
          "**端末ロック。** モバイル版は一定時間ほかのアプリを止められます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方",
        items: [
          "画面上のレンダリングやダウンロードの完了を知らせてもらいます。",
          "コーディングエージェントをObserverで待機させます。ローカルモデルは約10秒ごとに画面の範囲を確認します。",
          "エージェントから動画クリップの開始、マーク、停止を行います。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "別アドレスへのメール通知は届きません。`sendEmail` はサインイン中のアカウントのアドレスに送られます。",
          "SMS、WhatsApp、通話の通知が来ない：READMEによると先に番号の登録（ホワイトリスト）が必要です。",
          "アカウントがなくても `sound()` の通知は使えます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れと安全性",
        content: [
          "**Observerのサーバーにデータを送らない方法として、[プライバシーポリシー](https://observer-ai.com/privacy)はアプリを自分でビルドし、ローカルのモデルサーバーとDiscordのWebhookを使うことを挙げています。** ホスト型推論の提供元はMeta、Cloudflare Workers AI、Anthropic、Fireworks.ai、OpenRouterです。利用規約にはGoogle AI Studioも挙げられています。アプリの利用状況はDatadogで分析し、セッション記録の文字と入力は伏せるとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "規約は同意のない監視を禁じています。画面や室内の記録は多くの地域で規制があります。法的助言ではありません。"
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
            "アプリ": "[Screenpipe](/ja/power-local-llm/screenpipe-review)",
            "対応プラットフォーム": "Mac, Windows, Linux",
            "価格・ライセンス": "フリーミアム / 商用ソースライセンス",
            "主な違い": "画面と音声を記録して後で検索"
          },
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応プラットフォーム": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "指示した作業を実行するエージェント基盤"
          },
          {
            "アプリ": "[n8n](/ja/power-local-llm/n8n-review)",
            "対応プラットフォーム": "Web, Linux, Mac, Windows",
            "価格・ライセンス": "フリーミアム / fair-code",
            "主な違い": "画面の見張りではなくワークフロー作成"
          }
        ],
        note: "当サイトのディレクトリに基づく短い説明です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Observerのサーバーにデータを送らないには?",
            a: "ポリシーは、ソースからビルドする、ローカルのモデルサーバーを使う、DiscordのWebhookで通知する、の3点を挙げています。通知内容はDiscordには送られます。"
          },
          {
            q: "コーディングエージェントと使えますか?",
            a: "はい。READMEはClaude Code、OpenCode、CodexなどのMCPサーバー設定を載せています。"
          },
          {
            q: "有料プランの価格は?",
            a: "Web版の公開コードにはObserver Proが7日の試用後に月20ドルとあります。購入前に現行価格を確認してください。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "モデルを手元のPCで動かせる見張り役が欲しく、プライバシー条件を読む人に向きます。通話やSMSに頼る場合は、まずどのプランに含まれるかを確認してください。画面の履歴を検索したいならScreenpipeを検討してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[利用規約](https://observer-ai.com/terms) — 上限とプラン、2026年12月25日閲覧",
          "[プライバシーポリシー](https://observer-ai.com/privacy) — データの流れと事業者",
          "[GitHub README](https://github.com/Roy3838/Observer#readme) — 機能と導入方法",
          "[リリース一覧](https://github.com/Roy3838/Observer/releases) — 3.4.2版とインストーラー"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Screenpipe](/ja/power-local-llm/screenpipe-review) — ローカル検索できる画面録画。",
          "[OpenClaw](/ja/power-local-llm/openclaw-review) — エージェント基盤。",
          "[n8n](/ja/power-local-llm/n8n-review) — ワークフロー自動化。",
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
    theme: "Local AI Agents & Tool Use",
    title: "Observer AI 评测：在本地盯着屏幕的小型智能体",
    seoTitle: "Observer AI 评测：在本地盯着屏幕的小型智能体",
    intro: "[Observer AI](https://observer-ai.com) 是开源(AGPL-3.0)的小型智能体框架,用来观察屏幕、摄像头或麦克风。最新版本是 2026 年 12 月 18 日的 3.4.2，主分支在 2026 年 12 月 23 日有一次提交。",
    metaDescription: "Observer AI 是开源项目：小型智能体用本地模型监看屏幕、摄像头或麦克风，并可通过 MCP 唤醒编程智能体。含安装步骤、配置方法与使用限制。",
    twitterDescription: "Observer AI 是开源项目：小型智能体用本地模型监看屏幕、摄像头或麦克风，并可通过 MCP 唤醒编程智能体。含安装步骤、配置方法与使用限制。",
    audience: "希望电脑盯着屏幕或摄像头,有变化时通知自己的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "observer ai 评测",
    targetKeywords: [
      "observer ai 评测",
      "observer ai 使用",
      "observer ai 本地",
      "observer ai 价格",
      "observer ai 隐私",
      "屏幕监控 智能体",
      "observer ai 替代"
    ],
    current_models_mentioned: [
      "OneJev",
      "Qwen3.5"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**[Observer AI](https://observer-ai.com) 运行小型智能体,观察屏幕、摄像头或麦克风并作出反应,模型可在本机运行或使用托管服务。**一个小型本地判断模型可以盯着屏幕，在结果变化时通过 MCP 唤醒编程智能体。",
    quickAnswerTop: {
      zh: {
        question: "Observer AI 免费且本地运行吗?",
        answer: "开源应用可以免费运行本地模型。托管模型和部分提醒渠道经由 Observer 服务器,并有限额。",
        bullets: [
          "桌面安装包内置 llama.cpp。",
          "邮件提醒需要登录账号。",
          "另有付费档。",
          "许可证:AGPL-3.0。"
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
        label: "安装 Observer AI 之前",
        anchor: "before-you-install"
      },
      {
        label: "Observer AI 是什么？",
        anchor: "what-is-observer-ai"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "设置步骤",
        anchor: "setup"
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
            text: "Observer AI 是开源应用,其智能体观察屏幕、摄像头或麦克风,发现变化时发提醒或运行代码。"
          },
          {
            type: "plain-terms",
            text: "告诉它要等什么,例如渲染完成,它就替你持续查看。"
          }
        ],
        items: [
          "3.4.2 版,发布于 2026年12月18日;支持桌面、iOS 和 Android。",
          "可用内置 llama.cpp 或自己的 OpenAI 兼容服务器运行本地模型。",
          "提醒方式包括邮件、Telegram、Discord、Pushover、短信、WhatsApp 和电话；其中短信、WhatsApp 和电话可能需要付费套餐。",
          "付费档增加云端额度并提高上限。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 Observer AI，本评测基于公开资料。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Observer AI 之前",
        content: "**先决定屏幕数据能否离开电脑,以及希望用什么方式收到提醒。**",
        items: [
          "**电话类提醒：** [服务条款](https://observer-ai.com/terms)（2026 年 10 月版）称免费档的短信、WhatsApp 和通话每天各 5 次、共用每月 0.50 美元额度，但应用内[价目表](https://github.com/Roy3838/Observer/blob/main/app/src/components/PricingTable.tsx)（2026 年 12 月 1 日改动）显示仅 Pro 和 Max 提供。依赖前请在应用内确认。",
          "**账号:** 邮件提醒发到 Observer 账号邮箱,需要登录;也可以选择无需登录的本地配置。",
          "**云端模型:** 选用后提示词和截图会发给外部 AI 服务商,缓存数据最长保留 24 小时。",
          "**Linux:** [安装脚本](https://observer-ai.com/install.sh)把 glibc 2.39 定为 Linux 版本的最低要求。"
        ]
      },
      overview: {
        id: "what-is-observer-ai",
        title: "Observer AI 是什么？",
        content: [
          "**每个智能体按传感器、模型、代码的顺序循环。** 传感器可以是截图或摄像头画面,是否通知、记录或录制片段由代码决定。",
          "项目还说明编程智能体可通过 MCP 调用:让 Observer 代为等待,小型本地判断模型在答案变化时唤醒它。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**下载桌面版、安装手机应用,或在浏览器中试用网页版。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "官网",
            "获取方式": "[observer-ai.com](https://observer-ai.com)"
          },
          {
            "项目": "桌面端",
            "获取方式": "[最新版本](https://github.com/Roy3838/Observer/releases/latest):macOS、Windows、Linux 安装包"
          },
          {
            "项目": "手机",
            "获取方式": "[App Store](https://apps.apple.com/us/app/observer-ai/id6758222050) 和 [Google Play](https://play.google.com/store/apps/details?id=com.observer.ai)"
          },
          {
            "项目": "浏览器",
            "获取方式": "[网页版](https://app.observer-ai.com),模型下载到浏览器"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/Roy3838/Observer)"
          }
        ],
        note: "README 还提供终端一行安装命令,并将 Docker 或 Jupyter 自托管标为已弃用。"
      },
      setup: {
        id: "setup",
        title: "设置步骤",
        content: [
          "**先安装，再选择模型在哪里运行。** 步骤依据 README。"
        ],
        numberedItems: [
          "使用桌面安装包，或运行 `curl -fsSL https://observer-ai.com/install.sh | sh`（Windows：`irm https://observer-ai.com/install.ps1 | iex`）。",
          "使用内置 llama.cpp，或把 Ollama、llama.cpp、vLLM 地址填为自定义模型服务器。",
          "接入编程智能体时运行 `claude mcp add observer -- observe mcp`，或用 App Settings → MCP 的令牌连接 `http://127.0.0.1:3838/mcp`。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        items: [
          "Linux 版需要 glibc 2.39 或更高，例如 Ubuntu 24.04、Debian 13 或 Fedora 40。",
          "本地判断模型 OneJev 约 1.3 GB。",
          "手机应用锁需要 iOS 16 及以上或 Android 版移动应用。"
        ]
      },
      features: {
        id: "key-features",
        title: "本地 AI 与功能",
        content: [
          "**以下为项目自述。**"
        ],
        items: [
          "**传感器。** 屏幕、摄像头、剪贴板、记忆,以及用 Whisper 转写的音频。",
          "**模型。** 名为 OneJev 的本地判断模型(约 1.3 GB)、小型 Qwen3.5,或任意支持视觉的 GGUF。",
          "**自有服务器。** 通过自定义服务器地址接入 Ollama、llama.cpp 或 vLLM。",
          "**视频。** 智能体可以开始、标记和停止片段。",
          "**手机锁定。** 移动端可在一段时间内拦截其他应用。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "让它在屏幕上的渲染或下载完成时通知你。",
          "让编程智能体在 Observer 上等待；本地模型约每 10 秒检查一次屏幕区域。",
          "由智能体开始、标记和停止视频片段。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "发给其他邮箱的提醒发不出：`sendEmail` 只发到已登录账户的地址。",
          "短信、WhatsApp 或电话提醒没反应：README 称号码需先加入白名单。",
          "没有账户时，`sound()` 提醒仍可使用。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与安全",
        content: [
          "**要让数据不进入 Observer 服务器,[隐私政策](https://observer-ai.com/privacy)给出的做法是:自行编译应用、使用本地模型服务器,并用 Discord Webhook 提醒。** 托管推理列出的服务商为 Meta、Cloudflare Workers AI、Anthropic、Fireworks.ai 和 OpenRouter。服务条款还列出了 Google AI Studio。政策还说明用 Datadog 分析应用使用情况,会话录制中的文字和输入会被遮盖。"
        ],
        callouts: [
          {
            type: "note",
            text: "条款禁止未经同意监控他人;录制屏幕或房间在许多地方受法规约束。本文不构成法律意见。"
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
            "应用": "[Screenpipe](/zh/power-local-llm/screenpipe-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费增值 / 商业源码许可",
            "主要区别": "记录屏幕和声音供日后搜索"
          },
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "执行你交给它任务的智能体框架"
          },
          {
            "应用": "[n8n](/zh/power-local-llm/n8n-review)",
            "支持平台": "Web, Linux, Mac, Windows",
            "价格 / 许可证": "免费增值 / fair-code",
            "主要区别": "工作流搭建工具,而非屏幕监视"
          }
        ],
        note: "简介来自本站目录。价格为美元。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "怎样让数据不进入 Observer 服务器?",
            a: "政策列出三步:从源代码编译应用、使用本地模型服务器、通过 Discord Webhook 发送提醒。提醒内容本身仍会发送到 Discord。"
          },
          {
            q: "能配合编程智能体吗?",
            a: "可以。README 给出了面向 Claude Code、OpenCode、Codex 等的 MCP 服务器配置。"
          },
          {
            q: "付费档多少钱?",
            a: "网页版公开代码列出 Observer Pro 在 7 天试用后每月 20 美元;购买前请核对当前价格。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想要一个模型能在本机运行的监视助手,并愿意阅读隐私条款,Observer AI 合适。若依赖电话或短信提醒，请先确认哪个套餐包含它们。想要可搜索的屏幕记录,可看 Screenpipe。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[服务条款](https://observer-ai.com/terms) — 限额与档位,2026年12月25日阅读",
          "[隐私政策](https://observer-ai.com/privacy) — 数据流向与服务商",
          "[GitHub README](https://github.com/Roy3838/Observer#readme) — 功能与安装方式",
          "[版本发布页](https://github.com/Roy3838/Observer/releases) — 3.4.2 版与安装包"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Screenpipe](/zh/power-local-llm/screenpipe-review) — 可本地搜索的屏幕录制。",
          "[OpenClaw](/zh/power-local-llm/openclaw-review) — 智能体框架。",
          "[n8n](/zh/power-local-llm/n8n-review) — 工作流自动化。",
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
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة Observer AI: وكلاء محليون يراقبون شاشتك",
    seoTitle: "مراجعة Observer AI: وكلاء محليون يراقبون شاشتك",
    intro: "[Observer AI](https://observer-ai.com) إطار مفتوح المصدر (AGPL-3.0) لوكلاء صغيرة تراقب الشاشة أو الكاميرا أو الميكروفون. أحدث إصدار هو 3.4.2 بتاريخ 18 ديسمبر 2026، وشهد الفرع الرئيسي إيداعًا في 23 ديسمبر 2026.",
    metaDescription: "Observer AI مفتوح المصدر: وكلاء صغار يراقبون الشاشة أو الكاميرا أو الميكروفون بنموذج محلي ويوقظون وكيل برمجة عبر MCP. الإعداد والحدود.",
    twitterDescription: "Observer AI مفتوح المصدر: وكلاء صغار يراقبون الشاشة أو الكاميرا أو الميكروفون بنموذج محلي ويوقظون وكيل برمجة عبر MCP. الإعداد والحدود.",
    audience: "لمن يريد أن يراقب الحاسوب شاشة أو كاميرا وينبّهه عند حدوث تغيير.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة observer ai",
    targetKeywords: [
      "مراجعة observer ai",
      "observer ai محلي",
      "سعر observer ai",
      "خصوصية observer ai",
      "وكيل مراقبة الشاشة",
      "بديل observer ai",
      "تنبيهات observer ai"
    ],
    current_models_mentioned: [
      "OneJev",
      "Qwen3.5"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**يشغّل [Observer AI](https://observer-ai.com) وكلاء صغيرة تراقب الشاشة أو الكاميرا أو الميكروفون وتستجيب، بنموذج على جهازك أو مستضاف.** يمكن لنموذج قرار محلي صغير أن يراقب الشاشة ويوقظ وكيل برمجة عبر MCP عند تغيّر الإجابة.",
    quickAnswerTop: {
      ar: {
        question: "هل Observer AI مجاني ومحلي؟",
        answer: "يمكن للتطبيق مفتوح المصدر تشغيل النماذج المحلية بلا مقابل. أما النماذج المستضافة وبعض قنوات التنبيه فتمر عبر خوادم Observer ولها حدود.",
        bullets: [
          "مثبّتات سطح المكتب تتضمن llama.cpp.",
          "تنبيهات البريد تتطلب تسجيل الدخول.",
          "توجد خطط مدفوعة.",
          "الترخيص: AGPL-3.0."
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
        label: "قبل تثبيت Observer AI",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Observer AI؟",
        anchor: "what-is-observer-ai"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "الإعداد",
        anchor: "setup"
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
        label: "طريقة الاستخدام",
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
            text: "Observer AI تطبيق مفتوح المصدر تراقب وكلاؤه الشاشة أو الكاميرا أو الميكروفون وتنبّه أو تنفّذ شيفرة عند التغيّر."
          },
          {
            type: "plain-terms",
            text: "تخبره بما تنتظره، مثل انتهاء التصيير، فيواصل الفحص بدلاً عنك."
          }
        ],
        items: [
          "الإصدار 3.4.2 بتاريخ 18 ديسمبر 2026؛ سطح المكتب وiOS وAndroid.",
          "نماذج محلية عبر llama.cpp المرفق أو خادم خاص متوافق مع OpenAI.",
          "تنبيهات بالبريد أو Telegram أو Discord أو Pushover أو SMS أو WhatsApp أو مكالمة؛ وقد تتطلب رسائل SMS وWhatsApp والمكالمات خطة مدفوعة.",
          "تضيف الخطط المدفوعة أرصدة سحابية وحدوداً أعلى."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق Observer AI عمليًا؛ وتستند هذه المراجعة إلى مصادر منشورة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Observer AI",
        content: "**قرّر أولاً هل يجوز أن تغادر بيانات الشاشة جهازك، وكيف تريد أن يصلك التنبيه.**",
        items: [
          "**تنبيهات الهاتف:** تمنح [الشروط](https://observer-ai.com/terms) (أكتوبر 2026) الفئة المجانية 5 رسائل SMS ورسائل WhatsApp ومكالمات يوميًا لكلٍّ منها بميزانية شهرية مشتركة 0.50 دولار، لكن [جدول الأسعار في التطبيق](https://github.com/Roy3838/Observer/blob/main/app/src/components/PricingTable.tsx) (عُدّل في 1 ديسمبر 2026) يعرضها في Pro وMax فقط. تحقق في التطبيق قبل الاعتماد عليها.",
          "**الحساب:** تنبيهات البريد تصل إلى عنوان حسابك في Observer وتتطلب تسجيل الدخول، وتوجد أيضاً تهيئة محلية دونه.",
          "**النماذج السحابية:** عند اختيارها تذهب الأوامر ولقطات الشاشة إلى مزودي ذكاء اصطناعي خارجيين، وتبقى البيانات المؤقتة حتى 24 ساعة.",
          "**Linux:** يحدد [سكربت التثبيت](https://observer-ai.com/install.sh) الإصدار glibc 2.39 حداً أدنى لنسخ Linux."
        ]
      },
      overview: {
        id: "what-is-observer-ai",
        title: "ما هو Observer AI؟",
        content: [
          "**كل وكيل يعمل في حلقة: مستشعر ثم نموذج ثم شيفرة.** المستشعر لقطة شاشة أو إطار كاميرا مثلاً، والشيفرة تقرر التنبيه أو التدوين أو تسجيل مقطع.",
          "يصف المشروع أيضاً استخدامه من وكلاء البرمجة عبر MCP: يطلب الوكيل من Observer الانتظار، فيوقظه نموذج قرار محلي صغير عندما تتغير الإجابة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**نزّل نسخة سطح المكتب أو ثبّت تطبيق الهاتف أو جرّب نسخة الويب.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[observer-ai.com](https://observer-ai.com)"
          },
          {
            "الخيار": "سطح المكتب",
            "طريقة الحصول عليه": "[أحدث إصدار](https://github.com/Roy3838/Observer/releases/latest): مثبّتات macOS وWindows وLinux"
          },
          {
            "الخيار": "الهاتف",
            "طريقة الحصول عليه": "[App Store](https://apps.apple.com/us/app/observer-ai/id6758222050) و[Google Play](https://play.google.com/store/apps/details?id=com.observer.ai)"
          },
          {
            "الخيار": "المتصفح",
            "طريقة الحصول عليه": "[تطبيق الويب](https://app.observer-ai.com) ويُنزَّل النموذج داخل المتصفح"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/Roy3838/Observer)"
          }
        ],
        note: "يقدم ملف README أيضاً مثبّتاً بسطر واحد في الطرفية، ويصف الاستضافة الذاتية عبر Docker أو Jupyter بأنها متقادمة."
      },
      setup: {
        id: "setup",
        title: "الإعداد",
        content: [
          "**ثبّت أولًا ثم اختر مكان تشغيل النموذج.** تتبع الخطوات ملف README."
        ],
        numberedItems: [
          "استخدم مثبّت سطح المكتب أو شغّل `curl -fsSL https://observer-ai.com/install.sh | sh` (على Windows: `irm https://observer-ai.com/install.ps1 | iex`).",
          "استخدم llama.cpp المرفق أو أدخل عنوان Ollama أو llama.cpp أو vLLM كخادم نماذج مخصص.",
          "لوكلاء البرمجة شغّل `claude mcp add observer -- observe mcp` أو اتصل بـ `http://127.0.0.1:3838/mcp` بالرمز من App Settings → MCP."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        items: [
          "تتطلب إصدارات Linux مكتبة glibc 2.39 أو أحدث، مثل Ubuntu 24.04 أو Debian 13 أو Fedora 40.",
          "يبلغ حجم نموذج القرار المحلي OneJev نحو 1.3 GB.",
          "قفل التطبيقات على الهاتف يحتاج إلى تطبيق الجوال على iOS 16 أو أحدث، أو Android."
        ]
      },
      features: {
        id: "key-features",
        title: "الذكاء الاصطناعي المحلي والميزات",
        content: [
          "**هذه أوصاف المشروع نفسه.**"
        ],
        items: [
          "**المستشعرات.** الشاشة والكاميرا والحافظة والذاكرة والصوت المفرَّغ بواسطة Whisper.",
          "**النماذج.** نموذج قرار محلي اسمه OneJev (نحو 1.3 GB) أو Qwen3.5 صغير أو أي GGUF يدعم الرؤية.",
          "**خادمك الخاص.** Ollama أو llama.cpp أو vLLM عبر عنوان خادم مخصص.",
          "**الفيديو.** يمكن للوكلاء بدء المقاطع ووسمها وإيقافها.",
          "**قفل الهاتف.** يستطيع تطبيق الهاتف حجب التطبيقات الأخرى لفترة."
        ]
      },
      usage: {
        id: "usage",
        title: "طريقة الاستخدام",
        items: [
          "اطلب إشعارك عند انتهاء عملية رندر أو تنزيل على الشاشة.",
          "دع وكيل برمجة ينتظر Observer؛ ويفحص النموذج المحلي منطقة الشاشة كل 10 ثوانٍ تقريبًا.",
          "ابدأ مقاطع الفيديو وعلّمها وأوقفها من الوكيل."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "لا يصل البريد إلى عنوان آخر: يُرسل `sendEmail` إلى عنوان الحساب المسجَّل.",
          "لا تصل تنبيهات SMS أو WhatsApp أو المكالمات: يجب أولًا إدراج الرقم في القائمة المسموحة وفق README.",
          "من دون حساب تعمل تنبيهات `sound()`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والأمان",
        content: [
          "**كي لا يصل شيء إلى خوادم Observer تصف [سياسة الخصوصية](https://observer-ai.com/privacy) هذه الطريقة: ترجمة التطبيق بنفسك، واستخدام خادم نماذج محلي، وWebhooks في Discord.** وللاستدلال المستضاف تسمي Meta وCloudflare Workers AI وAnthropic وFireworks.ai وOpenRouter. وتذكر الشروط أيضًا Google AI Studio. وتذكر أن Datadog يحلل استخدام التطبيق، مع إخفاء النص والمدخلات في تسجيلات الجلسات."
        ],
        callouts: [
          {
            type: "note",
            text: "تمنع الشروط مراقبة الأشخاص دون موافقة، وتسجيل الشاشات أو الغرف منظَّم قانوناً في أماكن كثيرة. هذا ليس استشارة قانونية."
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
            "التطبيق": "[Screenpipe](/ar/power-local-llm/screenpipe-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "Freemium / ترخيص مصدر تجاري",
            "الفرق الأساسي": "يسجل الشاشة والصوت للبحث لاحقاً"
          },
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "إطار وكلاء ينفذ المهام التي تعطيها له"
          },
          {
            "التطبيق": "[n8n](/ar/power-local-llm/n8n-review)",
            "المنصات": "Web, Linux, Mac, Windows",
            "السعر / الترخيص": "Freemium / fair-code",
            "الفرق الأساسي": "أداة لبناء سير العمل لا مراقب شاشة"
          }
        ],
        note: "أوصاف موجزة من دليلنا. الأسعار بالدولار الأمريكي."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "كيف أمنع وصول بياناتي إلى خوادم Observer؟",
            a: "تذكر السياسة ثلاث خطوات: ترجمة التطبيق من الشيفرة المصدرية، واستخدام خادم نماذج محلي، وإرسال التنبيهات عبر Webhooks في Discord. وتظل التنبيهات نفسها تصل إلى Discord."
          },
          {
            q: "هل يعمل مع وكيل برمجة؟",
            a: "نعم. يوثق README خادم MCP لعملاء مثل Claude Code وOpenCode وCodex."
          },
          {
            q: "كم سعر الخطة المدفوعة؟",
            a: "تعرض شيفرة تطبيق الويب المنشورة Observer Pro بسعر 20$ شهرياً بعد تجربة 7 أيام؛ تحقق من السعر الحالي قبل الشراء."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسبك Observer AI إن أردت مراقباً يمكن لنموذجه العمل على حاسوبك وكنت مستعداً لقراءة شروط الخصوصية. إذا كنت تعتمد على المكالمات أو SMS فتحقق أولًا من الخطة التي تشملها. ولمن يريد سجلاً للشاشة قابلاً للبحث، ينظر في Screenpipe."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[شروط الخدمة](https://observer-ai.com/terms) — الحدود والخطط، قُرئت في 25 ديسمبر 2026",
          "[سياسة الخصوصية](https://observer-ai.com/privacy) — مسار البيانات والمزودون",
          "[ملف README على GitHub](https://github.com/Roy3838/Observer#readme) — الميزات والتثبيت",
          "[الإصدارات](https://github.com/Roy3838/Observer/releases) — الإصدار 3.4.2 والمثبّتات"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Screenpipe](/ar/power-local-llm/screenpipe-review) — تسجيل الشاشة مع بحث محلي.",
          "[OpenClaw](/ar/power-local-llm/openclaw-review) — إطار للوكلاء.",
          "[n8n](/ar/power-local-llm/n8n-review) — أتمتة سير العمل.",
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
    theme: "Local AI Agents & Tool Use",
    title: "Observer AI 리뷰: 화면을 지켜보는 로컬 에이전트",
    seoTitle: "Observer AI 리뷰: 화면을 지켜보는 로컬 에이전트",
    intro: "[Observer AI](https://observer-ai.com)는 화면, 카메라, 마이크를 지켜보는 작은 에이전트를 위한 오픈소스(AGPL-3.0) 도구입니다. 최신 릴리스는 2026년 12월 18일의 3.4.2이며, 메인 브랜치에는 2026년 12월 23일 커밋이 있었습니다.",
    metaDescription: "Observer AI는 오픈소스로, 작은 에이전트가 로컬 모델로 화면·카메라·마이크를 지켜보고 MCP로 코딩 에이전트를 깨웁니다.",
    twitterDescription: "Observer AI는 오픈소스로, 작은 에이전트가 로컬 모델로 화면·카메라·마이크를 지켜보고 MCP로 코딩 에이전트를 깨웁니다.",
    audience: "컴퓨터가 화면이나 카메라를 지켜보다가 변화가 생기면 알려 주기를 원하는 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "observer ai 리뷰",
    targetKeywords: [
      "observer ai 리뷰",
      "observer ai 사용법",
      "observer ai 로컬",
      "observer ai 가격",
      "observer ai 개인정보",
      "화면 모니터링 에이전트",
      "observer ai 대안"
    ],
    current_models_mentioned: [
      "OneJev",
      "Qwen3.5"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**[Observer AI](https://observer-ai.com)는 화면, 카메라, 마이크를 지켜보고 반응하는 작은 에이전트를 실행하며, 모델은 내 컴퓨터나 호스팅 서비스를 쓸 수 있습니다.** 작은 로컬 판단 모델이 화면을 지켜보다가 답이 바뀌면 MCP로 코딩 에이전트를 깨울 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "Observer AI는 무료이고 로컬에서 동작합니까?",
        answer: "오픈소스 앱은 로컬 모델을 무료로 실행할 수 있습니다. 호스팅 모델과 일부 알림 채널은 Observer 서버를 거치며 한도가 있습니다.",
        bullets: [
          "데스크톱 설치본에는 llama.cpp가 포함됩니다.",
          "이메일 알림은 로그인이 필요합니다.",
          "유료 요금제가 있습니다.",
          "라이선스: AGPL-3.0."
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
        label: "Observer AI 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Observer AI(이)란?",
        anchor: "what-is-observer-ai"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "설정 방법",
        anchor: "setup"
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
        label: "사용 예",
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
            text: "Observer AI는 에이전트가 화면, 카메라, 마이크를 지켜보다 변화가 있으면 알리거나 코드를 실행하는 오픈소스 앱입니다."
          },
          {
            type: "plain-terms",
            text: "렌더링 완료처럼 기다릴 조건을 알려 주면 대신 계속 확인합니다."
          }
        ],
        items: [
          "2026년 12월 18일의 3.4.2 버전, 데스크톱·iOS·Android 지원.",
          "포함된 llama.cpp 또는 직접 운영하는 OpenAI 호환 서버로 로컬 모델 사용.",
          "이메일, Telegram, Discord, Pushover, SMS, WhatsApp, 통화 알림. SMS, WhatsApp, 통화는 유료 요금제가 필요할 수 있습니다.",
          "유료 요금제는 클라우드 크레딧과 한도를 늘립니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Observer AI을(를) 직접 테스트하지 않았으며, 이 리뷰는 공개된 자료를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Observer AI 설치 전에",
        content: "**화면 데이터가 컴퓨터 밖으로 나가도 되는지, 어떤 방식으로 알림을 받을지 먼저 정하십시오.**",
        items: [
          "**전화 알림:** [이용약관](https://observer-ai.com/terms)(2026년 10월)은 무료 등급에 SMS, WhatsApp, 통화를 각각 하루 5건, 월 0.50달러 공동 예산으로 제공한다고 하지만, 앱의 [요금표](https://github.com/Roy3838/Observer/blob/main/app/src/components/PricingTable.tsx)(2026년 12월 1일 변경)에는 Pro와 Max에만 표시됩니다. 의존하기 전에 앱에서 확인하세요.",
          "**계정:** 이메일 알림은 Observer 계정 주소로 가므로 로그인이 필요합니다. 로그인 없는 로컬 설정도 있습니다.",
          "**클라우드 모델:** 선택하면 프롬프트와 화면 캡처가 외부 AI 사업자에게 전달되고 캐시는 최대 24시간 보관됩니다.",
          "**Linux:** [설치 스크립트](https://observer-ai.com/install.sh)는 Linux 빌드의 최소 요건을 glibc 2.39로 정합니다."
        ]
      },
      overview: {
        id: "what-is-observer-ai",
        title: "Observer AI(이)란?",
        content: [
          "**각 에이전트는 센서, 모델, 코드 순으로 반복합니다.** 센서는 화면 캡처나 카메라 프레임 등이며, 알림·기록·녹화 여부는 코드가 정합니다.",
          "코딩 에이전트가 MCP로 사용하는 방법도 안내합니다. 에이전트가 Observer에 대기를 맡기면 작은 로컬 판단 모델이 답이 바뀔 때 깨워 줍니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**데스크톱 빌드를 받거나 모바일 앱을 설치하거나 웹 앱을 사용해 보십시오.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[observer-ai.com](https://observer-ai.com)"
          },
          {
            "항목": "데스크톱",
            "받는 방법": "[최신 릴리스](https://github.com/Roy3838/Observer/releases/latest): macOS, Windows, Linux 설치 파일"
          },
          {
            "항목": "휴대폰",
            "받는 방법": "[App Store](https://apps.apple.com/us/app/observer-ai/id6758222050)와 [Google Play](https://play.google.com/store/apps/details?id=com.observer.ai)"
          },
          {
            "항목": "브라우저",
            "받는 방법": "[웹 앱](https://app.observer-ai.com), 모델을 브라우저로 내려받습니다"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/Roy3838/Observer)"
          }
        ],
        note: "README는 터미널 한 줄 설치 명령도 제공합니다. Docker나 Jupyter 자체 호스팅은 더 이상 권장하지 않는다고 적혀 있습니다."
      },
      setup: {
        id: "setup",
        title: "설정 방법",
        content: [
          "**설치한 뒤 모델을 어디서 실행할지 고릅니다.** 단계는 README를 따릅니다."
        ],
        numberedItems: [
          "데스크톱 설치 파일을 쓰거나 `curl -fsSL https://observer-ai.com/install.sh | sh`(Windows는 `irm https://observer-ai.com/install.ps1 | iex`)를 실행합니다.",
          "내장 llama.cpp를 쓰거나 Ollama, llama.cpp, vLLM 주소를 사용자 지정 모델 서버로 입력합니다.",
          "코딩 에이전트에는 `claude mcp add observer -- observe mcp`를 실행하거나 App Settings → MCP의 토큰으로 `http://127.0.0.1:3838/mcp`에 연결합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        items: [
          "Linux 빌드는 Ubuntu 24.04, Debian 13, Fedora 40 등 glibc 2.39 이상이 필요합니다.",
          "로컬 판단 모델 OneJev는 약 1.3 GB입니다.",
          "휴대전화 앱 잠금은 iOS 16 이상 또는 Android 모바일 앱이 필요합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "로컬 AI와 기능",
        content: [
          "**다음은 프로젝트의 설명입니다.**"
        ],
        items: [
          "**센서.** 화면, 카메라, 클립보드, 메모리, Whisper로 전사한 오디오.",
          "**모델.** OneJev라는 로컬 판단 모델(약 1.3 GB), 작은 Qwen3.5, 또는 비전 지원 GGUF.",
          "**자체 서버.** 사용자 지정 서버 주소로 Ollama, llama.cpp, vLLM 연결.",
          "**영상.** 에이전트가 클립을 시작, 표시, 중지할 수 있습니다.",
          "**휴대폰 잠금.** 모바일 앱은 일정 시간 다른 앱을 막을 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "화면의 렌더링이나 다운로드가 끝나면 알려 달라고 설정합니다.",
          "코딩 에이전트를 Observer에서 대기시키면 로컬 모델이 약 10초마다 화면 영역을 확인합니다.",
          "에이전트로 영상 클립을 시작, 표시, 중지합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "다른 주소로 보내는 메일은 실패합니다. `sendEmail`은 로그인한 계정 주소로 갑니다.",
          "SMS, WhatsApp, 통화 알림이 오지 않으면 README에 따라 먼저 번호를 허용 목록에 등록해야 합니다.",
          "계정이 없어도 `sound()` 알림은 동작합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 보안",
        content: [
          "**Observer 서버에 데이터가 가지 않게 하려면 [개인정보 처리방침](https://observer-ai.com/privacy)은 앱을 직접 컴파일하고 로컬 모델 서버와 Discord 웹훅을 쓰는 방법을 제시합니다.** 호스팅 추론 사업자로 Meta, Cloudflare Workers AI, Anthropic, Fireworks.ai, OpenRouter를 명시합니다. 이용약관에는 Google AI Studio도 명시되어 있습니다. 앱 사용 분석에 Datadog을 쓰며 세션 녹화의 글자와 입력은 가린다고 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "약관은 동의 없는 감시를 금지하며, 화면이나 실내 녹화는 여러 지역에서 규제됩니다. 법률 자문이 아닙니다."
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
            "앱": "[Screenpipe](/ko/power-local-llm/screenpipe-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / 상용 소스 라이선스",
            "주요 차이": "화면과 음성을 기록해 나중에 검색"
          },
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "맡긴 작업을 수행하는 에이전트 도구"
          },
          {
            "앱": "[n8n](/ko/power-local-llm/n8n-review)",
            "지원 플랫폼": "Web, Linux, Mac, Windows",
            "가격 / 라이선스": "부분 유료 / fair-code",
            "주요 차이": "화면 감시가 아닌 워크플로 제작"
          }
        ],
        note: "당사 디렉터리에 근거한 짧은 설명입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Observer 서버에 데이터를 보내지 않으려면?",
            a: "방침은 세 단계를 제시합니다. 소스 코드로 앱을 컴파일하고, 로컬 모델 서버를 쓰고, Discord 웹훅으로 알림을 보냅니다. 알림 내용은 Discord로는 전송됩니다."
          },
          {
            q: "코딩 에이전트와 함께 쓸 수 있습니까?",
            a: "가능합니다. README에 Claude Code, OpenCode, Codex용 MCP 서버 설정이 있습니다."
          },
          {
            q: "유료 요금제는 얼마입니까?",
            a: "웹 앱의 공개 코드에는 Observer Pro가 7일 체험 후 월 20달러로 표시됩니다. 구매 전에 현재 가격을 확인하십시오. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "모델을 내 컴퓨터에서 돌릴 수 있는 감시 도구를 원하고 개인정보 조건을 읽을 분께 맞습니다. 통화나 SMS에 의존한다면 어느 요금제에 포함되는지 먼저 확인하세요. 검색 가능한 화면 기록을 원하면 Screenpipe를 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[이용 약관](https://observer-ai.com/terms) — 한도와 요금제, 2026년 12월 25일 열람",
          "[개인정보 처리방침](https://observer-ai.com/privacy) — 데이터 흐름과 사업자",
          "[GitHub README](https://github.com/Roy3838/Observer#readme) — 기능과 설치 방법",
          "[릴리스 목록](https://github.com/Roy3838/Observer/releases) — 3.4.2 버전과 설치 파일"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Screenpipe](/ko/power-local-llm/screenpipe-review) — 로컬 검색이 되는 화면 녹화.",
          "[OpenClaw](/ko/power-local-llm/openclaw-review) — 에이전트 도구.",
          "[n8n](/ko/power-local-llm/n8n-review) — 워크플로 자동화.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
