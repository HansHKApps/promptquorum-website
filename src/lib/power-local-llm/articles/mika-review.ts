// Mika Review: on-device Android agent. Slug: mika-review. Sources read 2026-12-25, no hands-on testing: mikaphone.com/en, GitHub README, docs/modes, models, disclaimer, faq, setup-guide, releases.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://mikaphone.com",
    "nugget": {
      "angle": "acts without asking by default",
      "fact": "Autonomous mode is on by default: Mika does not ask first, including the confirm before paying, placing calls and uninstalling apps.",
      "sourceUrl": "https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md",
      "readDate": "2026-12-25"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika Android Agent: It Acts Without Asking by Default",
    "seoTitle": "Mika Android Agent: It Acts Without Asking by Default",
    "intro": "Mika is a free, open-source AI agent for Android that operates apps and websites for you. PromptQuorum has not installed or tested it; this review uses the maker's own pages.",
    "metaDescription": "Mika is a free Android AI agent that runs on your phone. Autonomous mode is on by default, so check the permission settings, model options and risks.",
    "twitterDescription": "Mika runs an AI agent on your Android phone. By default it acts without asking. What to change before you let it pay or call.",
    "audience": "Android users who want to know what Mika can do on their phone, which model it needs and what to switch off first.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mika review",
    "targetKeywords": [
      "Mika review",
      "Mika Android agent",
      "Mika AI phone assistant",
      "Android AI agent local model",
      "Mika APK"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Mika (version 0.1.73, released 24 December 2026) is a free, Apache-2.0 licensed Android app that runs an AI agent on the phone and operates other apps for you.** **Autonomous mode is switched on by default, so change that setting before you let it near money.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Mika need a cloud model?",
        "answer": "No. The agent runs on the phone, but Mika ships no model: you connect a provider, or point it at Ollama or LM Studio on a computer in your local network.",
        "bullets": [
          "Chat, web and files work from Android 10; operating apps needs Android 12 or later.",
          "The main model must support tool calling.",
          "The maker says there is no Mika server; data goes to the model provider you set up.",
          "Operating other apps this way may break their terms of service, the maker warns."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Mika?",
        "anchor": "what-is-mika"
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
            "text": "Mika is an Android app that takes one instruction and then taps through other apps, a browser and files on your behalf."
          },
          {
            "type": "plain-terms",
            "text": "Think of it as a helper that uses your phone for you on a hidden second screen. You choose which AI model does the thinking."
          }
        ],
        "items": [
          "Maintenance: version 0.1.73 was published on 24 December 2026, so no stale-project warning applies.",
          "Model: none included; presets cover many providers, plus Ollama, LM Studio and custom endpoints.",
          "Licence: Apache-2.0; the APK also contains PRoot under GPL-2.0-or-later.",
          "Status: the maker calls it an early public beta, tested mainly on one Android 14 phone."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sources read on 25 December 2026; PromptQuorum has not installed or tested Mika."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Mika",
        "content": "**Turn Autonomous mode off under Settings › Phone control if you want Mika to ask before it pays, calls or wipes an app.**",
        "items": [
          "Default behaviour: per the [modes page](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md), Autonomous mode skips the confirmation before paying, placing calls and uninstalling or clearing apps. Sending SMS and posting messages are not confirmed in either mode.",
          "Account risk: the [disclaimer](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md) says automating third-party apps may break their terms and lead to restrictions or bans.",
          "Install friction: the APK is sideloaded, and the [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md) says Google Play Protect or Samsung Auto Blocker can block it because of the permissions it asks for.",
          "Alternatives: [PhoneClaw](/power-local-llm/phoneclaw-review) for iPhone, [Phone Harness](/power-local-llm/phone-harness-review) to drive a phone from a coding agent.",
          "What this page adds: the default permissions, the local-model route and the limits in one place."
        ]
      },
      "overview": {
        "id": "what-is-mika",
        "title": "What Is Mika?",
        "content": [
          "**Mika takes a spoken or typed task and works on a separate background screen, so you can keep using your phone.** The project lists app control, a built-in browser, a Linux sandbox for Python, Node and shell, image and video generation through providers, answering and placing calls, scheduled tasks and memory.",
          "Phone control uses Android wireless debugging, paired once, with a small helper. No root is required. Other AI tools can hand it tasks over MCP or a command line tool."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Mika is distributed as an APK from GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Download",
            "How to get it": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK (about 166 MB for arm64)"
          },
          {
            "Option": "Price",
            "How to get it": "Free; model providers bill their own usage"
          },
          {
            "Option": "Website",
            "How to get it": "[mikaphone.com](https://mikaphone.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "No separate page found; see the [disclaimer and data notes](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/wangzan101/Mika](https://github.com/wangzan101/Mika)"
          }
        ],
        "note": "On 25 December 2026 the website download button still pointed to version 0.1.67; the Releases page had 0.1.73."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**What you need depends on whether Mika should control apps or only chat.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Chat, web, files",
            "What the sources say": "Android 10 or later"
          },
          {
            "Item": "Controlling apps",
            "What the sources say": "Android 12 or later, 14+ recommended"
          },
          {
            "Item": "Linux sandbox",
            "What the sources say": "arm64 devices"
          },
          {
            "Item": "Model",
            "What the sources say": "Provider or local server, with tool calling"
          },
          {
            "Item": "Local models",
            "What the sources say": "Ollama or LM Studio on your network"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "items": [
          "**Model choice.** API key, sign-in with a ChatGPT, xAI or OpenRouter account, or a custom OpenAI-compatible, Anthropic or Gemini endpoint.",
          "**Ask mode.** With Autonomous mode off, spending steps, calls and irreversible resets are confirmed first.",
          "**Offline voice.** An optional voice pack turns speech into text on the phone without a network.",
          "**Extensions.** MCP servers, plugins and a Feishu bot.",
          "**Replay.** The app shows the steps it took and token use per day."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the maker there is no Mika server: what you say and what is on screen go only to the model provider you set up.** API keys are stored encrypted on the phone, and memories and conversations stay on the device, though Android backup can carry them to another phone.",
          "With a cloud provider, screen contents and screenshots reach that provider. A model on your own network keeps them there; the app warns when an unencrypted address is outside your LAN."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements. PromptQuorum has not inspected the app's network traffic."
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
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[PhoneClaw](/power-local-llm/phoneclaw-review)",
            "Platforms": "iOS",
            "License": "Apache-2.0",
            "Key difference": "Runs models on the iPhone; iOS only"
          },
          {
            "App": "[Phone Harness](/power-local-llm/phone-harness-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "Lets a coding agent operate a phone"
          },
          {
            "App": "[SeekerClaw](/power-local-llm/seekerclaw-review)",
            "Platforms": "Android",
            "License": "MIT",
            "Key difference": "Agent on the phone; model in cloud or on your server"
          }
        ],
        "note": "None of these was tested against Mika; check each project page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Mika work without an API key?",
            "a": "Yes, according to the FAQ you can sign in with a ChatGPT, xAI or OpenRouter account. Usage then counts against that account."
          },
          {
            "q": "Do I need a computer to set it up?",
            "a": "No. Pairing happens on the phone. A computer is only needed on phones that have no Wireless debugging option."
          },
          {
            "q": "Is the app in English?",
            "a": "Yes. The FAQ lists English, Chinese and other interface languages; the built-in app knowledge is written in Chinese."
          },
          {
            "q": "Can it enter my payment password?",
            "a": "The maker says Mika asks you to take over for passwords, logins and verification codes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Mika is a wide-ranging, actively updated open-source agent for Android users who accept an early beta. Its defaults are generous: switch Autonomous mode off, keep important accounts away from it and read the disclaimer first. PromptQuorum has not tested how reliably it completes tasks."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Mika website](https://mikaphone.com/en/)",
          "[Mika repository and README](https://github.com/wangzan101/Mika)",
          "[Autonomous and Ask modes](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)",
          "[Models and sign-in](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Disclaimer, data and privacy](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)",
          "[Releases](https://github.com/wangzan101/Mika/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PhoneClaw Review](/power-local-llm/phoneclaw-review) — an on-device agent for iPhone.",
          "[Phone Harness Review](/power-local-llm/phone-harness-review) — phone control for coding agents.",
          "[SeekerClaw Review](/power-local-llm/seekerclaw-review) — another agent that runs on an Android phone.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Mika Android Agent: It Acts Without Asking by Default",
      "description": "Mika is a free Android AI agent that runs on your phone. Autonomous mode is on by default, so check the permission settings, model options and risks.",
      "url": "https://www.promptquorum.com/power-local-llm/mika-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mika"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mika-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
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
          "name": "Mika",
          "item": "https://www.promptquorum.com/power-local-llm/mika-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika für Android: Handelt ab Werk ohne Rückfrage",
    "seoTitle": "Mika für Android: Handelt ab Werk ohne Rückfrage",
    "intro": "Mika ist ein kostenloser, quelloffener KI-Agent für Android, der Apps und Websites für Sie bedient. PromptQuorum hat ihn nicht installiert oder getestet; dieses Review stützt sich auf die Angaben des Anbieters.",
    "metaDescription": "Mika ist ein kostenloser KI-Agent für Android, der auf dem Telefon läuft. Ab Werk fragt er nicht nach: Einstellungen, Modelle und Risiken im Überblick.",
    "twitterDescription": "Mika ist ein KI-Agent auf Ihrem Android-Telefon und handelt ab Werk ohne Rückfrage. Das sollten Sie vorher umstellen.",
    "audience": "Android-Nutzer, die wissen möchten, was Mika auf dem Telefon tut, welches Modell nötig ist und was man zuerst abschalten sollte.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mika Review Android",
    "targetKeywords": [
      "Mika Review Android",
      "Mika KI Agent",
      "Mika Android App",
      "lokale KI Android Agent",
      "Mika APK"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Mika (Version 0.1.73, veröffentlicht am 24. Dezember 2026) ist eine kostenlose Android-App unter Apache-2.0, die einen KI-Agenten auf dem Telefon ausführt und andere Apps für Sie bedient.** **Der autonome Modus ist ab Werk aktiv; stellen Sie ihn um, bevor es um Geld geht.**",
    "quickAnswerTop": {
      "de": {
        "question": "Braucht Mika ein Cloud-Modell?",
        "answer": "Nein. Der Agent läuft auf dem Telefon, bringt aber kein Modell mit: Sie verbinden einen Anbieter oder verweisen auf Ollama beziehungsweise LM Studio auf einem Rechner im lokalen Netz.",
        "bullets": [
          "Chat, Web und Dateien ab Android 10; für die App-Steuerung ist Android 12 oder neuer nötig.",
          "Das Hauptmodell muss Tool Calling unterstützen.",
          "Laut Anbieter gibt es keinen Mika-Server; Daten gehen an den von Ihnen eingerichteten Modellanbieter.",
          "Der Anbieter warnt, dass diese Art der App-Steuerung gegen deren Nutzungsbedingungen verstoßen kann."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Mika?",
        "anchor": "what-is-mika"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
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
        "label": "Alternativen im Vergleich",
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
            "text": "Mika ist eine Android-App, die eine Anweisung entgegennimmt und dann in Ihrem Namen Apps, Browser und Dateien bedient."
          },
          {
            "type": "plain-terms",
            "text": "Ein Helfer, der Ihr Telefon auf einem verborgenen zweiten Bildschirm für Sie benutzt. Welches KI-Modell denkt, bestimmen Sie."
          }
        ],
        "items": [
          "Pflege: Version 0.1.73 erschien am 24. Dezember 2026, daher gilt keine Warnung vor einem stillstehenden Projekt.",
          "Modell: keines enthalten; Vorlagen für viele Anbieter sowie Ollama, LM Studio und eigene Endpunkte.",
          "Lizenz: Apache-2.0; das APK enthält außerdem PRoot unter GPL-2.0-or-later.",
          "Stand: Der Anbieter nennt es eine frühe öffentliche Beta, hauptsächlich auf einem Android-14-Telefon getestet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Quellen gelesen am 25. Dezember 2026; PromptQuorum hat Mika weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Mika installieren",
        "content": "**Schalten Sie den autonomen Modus unter Einstellungen › Telefonsteuerung ab, wenn Mika vor Zahlungen, Anrufen oder dem Löschen von Apps fragen soll.**",
        "items": [
          "Voreinstellung: Laut [Seite zu den Modi](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md) entfällt im autonomen Modus die Bestätigung vor Zahlungen, Anrufen und dem Deinstallieren oder Leeren von Apps. SMS und Nachrichten werden in keinem Modus bestätigt.",
          "Kontorisiko: Der [Haftungsausschluss](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md) sagt, dass das Automatisieren fremder Apps deren Bedingungen verletzen und zu Sperren führen kann.",
          "Installationshürde: Das APK wird manuell installiert; laut [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md) können Google Play Protect oder Samsung Auto Blocker es wegen der Berechtigungen blockieren.",
          "Alternativen: [PhoneClaw](/de/power-local-llm/phoneclaw-review) für das iPhone, [Phone Harness](/de/power-local-llm/phone-harness-review), um ein Telefon von einem Coding-Agenten steuern zu lassen.",
          "Was diese Seite ergänzt: Voreinstellungen, der Weg zum lokalen Modell und die Grenzen an einer Stelle."
        ]
      },
      "overview": {
        "id": "what-is-mika",
        "title": "Was ist Mika?",
        "content": [
          "**Mika nimmt eine gesprochene oder getippte Aufgabe an und arbeitet auf einem separaten Hintergrundbildschirm, während Sie das Telefon weiter nutzen.** Das Projekt nennt App-Steuerung, einen eingebauten Browser, eine Linux-Sandbox für Python, Node und Shell, Bild- und Videoerzeugung über Anbieter, Anrufe annehmen und führen, geplante Aufgaben und ein Gedächtnis.",
          "Die Telefonsteuerung nutzt das einmalig gekoppelte kabellose Debugging von Android und einen kleinen Helfer. Root ist nicht nötig. Andere KI-Werkzeuge können per MCP oder Kommandozeile Aufgaben übergeben."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Mika wird als APK über GitHub Releases verteilt.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Download",
            "So bekommen Sie es": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK (etwa 166 MB für arm64)"
          },
          {
            "Option": "Preis",
            "So bekommen Sie es": "Kostenlos; Modellanbieter rechnen ihre Nutzung selbst ab"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[mikaphone.com](https://mikaphone.com)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "Keine eigene Seite gefunden; siehe [Haftungsausschluss und Datenhinweise](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/wangzan101/Mika](https://github.com/wangzan101/Mika)"
          }
        ],
        "note": "Am 25. Dezember 2026 verwies der Download-Knopf der Website noch auf Version 0.1.67; unter Releases lag 0.1.73."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Voraussetzungen",
        "content": [
          "**Die Anforderungen hängen davon ab, ob Mika Apps steuern oder nur chatten soll.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Chat, Web, Dateien",
            "Was die Quellen sagen": "Android 10 oder neuer"
          },
          {
            "Punkt": "App-Steuerung",
            "Was die Quellen sagen": "Android 12 oder neuer, ab 14 empfohlen"
          },
          {
            "Punkt": "Linux-Sandbox",
            "Was die Quellen sagen": "arm64-Geräte"
          },
          {
            "Punkt": "Modell",
            "Was die Quellen sagen": "Anbieter oder lokaler Server mit Tool Calling"
          },
          {
            "Punkt": "Lokale Modelle",
            "Was die Quellen sagen": "Ollama oder LM Studio in Ihrem Netz"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "items": [
          "**Modellwahl.** API-Schlüssel, Anmeldung mit ChatGPT-, xAI- oder OpenRouter-Konto oder ein eigener Endpunkt (OpenAI-kompatibel, Anthropic oder Gemini).",
          "**Rückfragemodus.** Ohne autonomen Modus werden Ausgaben, Anrufe und unumkehrbare Löschungen vorher bestätigt.",
          "**Offline-Sprache.** Ein optionales Sprachpaket wandelt Sprache ohne Netz auf dem Telefon in Text um.",
          "**Erweiterungen.** MCP-Server, Plugins und ein Feishu-Bot.",
          "**Nachvollziehen.** Die App zeigt die ausgeführten Schritte und den Tokenverbrauch pro Tag."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Anbieter gibt es keinen Mika-Server: Was Sie sagen und was auf dem Bildschirm steht, geht nur an den eingerichteten Modellanbieter.** API-Schlüssel liegen verschlüsselt auf dem Telefon, Erinnerungen und Unterhaltungen bleiben auf dem Gerät, können aber per Android-Backup auf ein anderes Telefon gelangen.",
          "Bei einem Cloud-Anbieter erreichen Bildschirminhalte und Screenshots diesen Anbieter. Ein Modell im eigenen Netz behält sie dort; liegt eine unverschlüsselte Adresse außerhalb des LAN, warnt die App."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[PhoneClaw](/de/power-local-llm/phoneclaw-review)",
            "Plattformen": "iOS",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Führt Modelle auf dem iPhone aus; nur iOS"
          },
          {
            "App": "[Phone Harness](/de/power-local-llm/phone-harness-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Lässt einen Coding-Agenten ein Telefon bedienen"
          },
          {
            "App": "[SeekerClaw](/de/power-local-llm/seekerclaw-review)",
            "Plattformen": "Android",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Agent auf dem Telefon; Modell in der Cloud oder auf eigenem Server"
          }
        ],
        "note": "Keine dieser Lösungen wurde gegen Mika getestet; prüfen Sie vor der Wahl die jeweilige Projektseite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Funktioniert Mika ohne API-Schlüssel?",
            "a": "Ja, laut FAQ können Sie sich mit einem ChatGPT-, xAI- oder OpenRouter-Konto anmelden. Die Nutzung zählt dann für dieses Konto."
          },
          {
            "q": "Brauche ich zur Einrichtung einen Computer?",
            "a": "Nein. Die Kopplung erfolgt auf dem Telefon. Ein Computer ist nur bei Geräten ohne kabelloses Debugging nötig."
          },
          {
            "q": "Ist die App auf Deutsch?",
            "a": "Die im README genannten Oberflächensprachen enthalten Deutsch nicht; Englisch ist verfügbar, und mit dem Modell können Sie in Ihrer Sprache schreiben."
          },
          {
            "q": "Gibt Mika mein Zahlungspasswort ein?",
            "a": "Laut Anbieter bittet Mika Sie, bei Passwörtern, Anmeldungen und Bestätigungscodes selbst zu übernehmen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Mika ist ein breit angelegter, aktiv gepflegter Open-Source-Agent für Android-Nutzer, die eine frühe Beta akzeptieren. Die Voreinstellungen sind großzügig: Schalten Sie den autonomen Modus ab, halten Sie wichtige Konten fern und lesen Sie zuerst den Haftungsausschluss. Wie zuverlässig er Aufgaben erledigt, hat PromptQuorum nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Mika-Website](https://mikaphone.com/en/)",
          "[Mika-Repository und README](https://github.com/wangzan101/Mika)",
          "[Autonomer Modus und Rückfragemodus](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)",
          "[Modelle und Anmeldung](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Haftungsausschluss, Daten und Datenschutz](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)",
          "[Releases](https://github.com/wangzan101/Mika/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[PhoneClaw Review](/de/power-local-llm/phoneclaw-review) — ein Agent auf dem iPhone mit Modellen auf dem Gerät.",
          "[Phone Harness Review](/de/power-local-llm/phone-harness-review) — Telefonsteuerung für Coding-Agenten.",
          "[SeekerClaw Review](/de/power-local-llm/seekerclaw-review) — ein weiterer Agent auf dem Android-Telefon.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog für lokale KI-Werkzeuge."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Mika für Android: Handelt ab Werk ohne Rückfrage",
      "description": "Mika ist ein kostenloser KI-Agent für Android, der auf dem Telefon läuft. Ab Werk fragt er nicht nach: Einstellungen, Modelle und Risiken im Überblick.",
      "url": "https://www.promptquorum.com/de/power-local-llm/mika-review",
      "inLanguage": "de",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mika"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/de/power-local-llm/mika-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Startseite",
          "item": "https://www.promptquorum.com/de"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/de/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mika",
          "item": "https://www.promptquorum.com/de/power-local-llm/mika-review"
        }
      ]
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Agent Mika sur Android : il agit sans demander par défaut",
    "seoTitle": "Agent Mika sur Android : il agit sans demander par défaut",
    "intro": "Mika est un agent IA gratuit et open source pour Android qui manipule applications et sites à votre place. PromptQuorum ne l’a ni installé ni testé ; cet avis repose sur les pages de l’éditeur.",
    "metaDescription": "Mika est un agent IA gratuit pour Android qui tourne sur le téléphone. Par défaut il agit sans demander : réglages, modèles et risques à connaître.",
    "twitterDescription": "Mika est un agent IA sur votre téléphone Android et agit par défaut sans demander. Voici quoi modifier d’abord.",
    "audience": "Utilisateurs d’Android qui veulent savoir ce que fait Mika, quel modèle il lui faut et quel réglage désactiver en premier.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mika avis",
    "targetKeywords": [
      "Mika avis",
      "agent IA Android",
      "Mika application Android",
      "IA locale Android agent",
      "Mika APK"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Mika (version 0.1.73, publiée le 24 décembre 2026) est une application Android gratuite sous licence Apache-2.0 qui exécute un agent IA sur le téléphone et pilote d’autres applications.** **Le mode autonome est activé par défaut : changez ce réglage avant tout ce qui touche à l’argent.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Mika a-t-il besoin d’un modèle dans le cloud ?",
        "answer": "Non. L’agent tourne sur le téléphone mais ne fournit aucun modèle : vous connectez un fournisseur, ou visez Ollama ou LM Studio sur un ordinateur de votre réseau local.",
        "bullets": [
          "Chat, web et fichiers dès Android 10 ; le pilotage d’applications exige Android 12 ou plus.",
          "Le modèle principal doit gérer l’appel d’outils.",
          "Selon l’éditeur, il n’existe pas de serveur Mika ; les données vont au fournisseur que vous configurez.",
          "L’éditeur avertit que piloter d’autres applications ainsi peut enfreindre leurs conditions d’utilisation."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Mika ?",
        "anchor": "what-is-mika"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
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
        "label": "Alternatives à comparer",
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
            "text": "Mika est une application Android qui reçoit une consigne puis manipule applications, navigateur et fichiers à votre place."
          },
          {
            "type": "plain-terms",
            "text": "Un assistant qui utilise votre téléphone pour vous sur un second écran caché. C’est vous qui choisissez le modèle IA."
          }
        ],
        "items": [
          "Maintenance : la version 0.1.73 date du 24 décembre 2026, aucune alerte de projet à l’abandon ne s’applique.",
          "Modèle : aucun n’est inclus ; préréglages pour de nombreux fournisseurs, plus Ollama, LM Studio et points d’accès personnalisés.",
          "Licence : Apache-2.0 ; l’APK contient aussi PRoot sous GPL-2.0-or-later.",
          "Statut : l’éditeur parle d’une bêta publique précoce, testée surtout sur un téléphone sous Android 14."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sources consultées le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Mika."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Mika",
        "content": "**Désactivez le mode autonome dans Réglages › Contrôle du téléphone si Mika doit demander avant de payer, d’appeler ou d’effacer une application.**",
        "items": [
          "Comportement par défaut : selon la [page des modes](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md), le mode autonome supprime la confirmation avant un paiement, un appel ou la désinstallation et l’effacement d’applications. Les SMS et messages ne sont confirmés dans aucun mode.",
          "Risque pour vos comptes : selon l’[avertissement légal](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md), automatiser des applications tierces peut violer leurs conditions et entraîner des restrictions ou des bannissements.",
          "Installation : l’APK s’installe hors boutique, et la [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md) indique que Google Play Protect ou Samsung Auto Blocker peuvent le bloquer à cause des autorisations demandées.",
          "Alternatives : [PhoneClaw](/fr/power-local-llm/phoneclaw-review) sur iPhone, [Phone Harness](/fr/power-local-llm/phone-harness-review) pour piloter un téléphone depuis un agent de code.",
          "Ce que cette page apporte : les réglages par défaut, la voie du modèle local et les limites au même endroit."
        ]
      },
      "overview": {
        "id": "what-is-mika",
        "title": "Qu’est-ce que Mika ?",
        "content": [
          "**Mika prend une tâche dictée ou écrite et travaille sur un écran d’arrière-plan distinct, pendant que vous utilisez le téléphone.** Le projet cite le pilotage d’applications, un navigateur intégré, un bac à sable Linux pour Python, Node et shell, la création d’images et de vidéos via des fournisseurs, les appels, les tâches planifiées et une mémoire.",
          "Le pilotage s’appuie sur le débogage sans fil d’Android, appairé une fois, et un petit service auxiliaire. Aucun root requis. D’autres outils IA peuvent lui confier des tâches via MCP ou en ligne de commande."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Mika est distribué en APK via GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Téléchargement",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK (environ 166 Mo en arm64)"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit ; les fournisseurs de modèles facturent leur usage"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[mikaphone.com](https://mikaphone.com)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Pas de page dédiée trouvée ; voir [avertissement et données](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/wangzan101/Mika](https://github.com/wangzan101/Mika)"
          }
        ],
        "note": "Le 25 décembre 2026, le bouton de téléchargement du site pointait encore vers la version 0.1.67 ; la page Releases proposait la 0.1.73."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**La configuration dépend de l’usage : piloter des applications ou seulement discuter.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Chat, web, fichiers",
            "Ce que disent les sources": "Android 10 ou plus"
          },
          {
            "Élément": "Pilotage d’applications",
            "Ce que disent les sources": "Android 12 ou plus, 14+ conseillé"
          },
          {
            "Élément": "Bac à sable Linux",
            "Ce que disent les sources": "appareils arm64"
          },
          {
            "Élément": "Modèle",
            "Ce que disent les sources": "Fournisseur ou serveur local avec appel d’outils"
          },
          {
            "Élément": "Modèles locaux",
            "Ce que disent les sources": "Ollama ou LM Studio sur votre réseau"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "items": [
          "**Choix du modèle.** Clé API, connexion avec un compte ChatGPT, xAI ou OpenRouter, ou point d’accès compatible OpenAI, Anthropic ou Gemini.",
          "**Mode avec confirmation.** Sans mode autonome, dépenses, appels et effacements irréversibles sont confirmés avant.",
          "**Voix hors ligne.** Un pack vocal facultatif transcrit la parole sur le téléphone, sans réseau.",
          "**Extensions.** Serveurs MCP, plugins et un bot Feishu.",
          "**Relecture.** L’application montre les étapes effectuées et la consommation de tokens par jour."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon l’éditeur, il n’y a pas de serveur Mika : ce que vous dites et ce qui est à l’écran ne part que vers le fournisseur de modèle configuré.** Les clés API sont chiffrées sur le téléphone, souvenirs et conversations restent sur l’appareil, mais la sauvegarde Android peut les transférer vers un autre téléphone.",
          "Avec un fournisseur cloud, le contenu d’écran et les captures lui parviennent. Un modèle sur votre réseau les garde chez vous ; l’application avertit si une adresse non chiffrée sort du réseau local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit des déclarations de l’éditeur. PromptQuorum n’a pas inspecté le trafic réseau de l’application."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives à comparer",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[PhoneClaw](/fr/power-local-llm/phoneclaw-review)",
            "Plateformes": "iOS",
            "Licence": "Apache-2.0",
            "Différence principale": "Exécute les modèles sur l’iPhone ; iOS seulement"
          },
          {
            "Application": "[Phone Harness](/fr/power-local-llm/phone-harness-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Un agent de code pilote un téléphone"
          },
          {
            "Application": "[SeekerClaw](/fr/power-local-llm/seekerclaw-review)",
            "Plateformes": "Android",
            "Licence": "MIT",
            "Différence principale": "Agent sur le téléphone ; modèle cloud ou serveur perso"
          }
        ],
        "note": "Aucune de ces solutions n’a été comparée en test à Mika ; consultez chaque page de projet avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Mika fonctionne-t-il sans clé API ?",
            "a": "Oui, selon la FAQ on peut se connecter avec un compte ChatGPT, xAI ou OpenRouter. L’usage est alors décompté de ce compte."
          },
          {
            "q": "Faut-il un ordinateur pour l’installer ?",
            "a": "Non. L’appairage se fait sur le téléphone. Un ordinateur n’est nécessaire que si le téléphone n’a pas l’option de débogage sans fil."
          },
          {
            "q": "L’application est-elle en français ?",
            "a": "La liste des langues d’interface du README ne mentionne pas le français ; l’anglais est disponible et vous pouvez parler au modèle dans votre langue."
          },
          {
            "q": "Mika saisit-il mon mot de passe de paiement ?",
            "a": "Selon l’éditeur, Mika vous demande de reprendre la main pour les mots de passe, connexions et codes de vérification."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Mika est un agent open source ambitieux et activement mis à jour, pour les utilisateurs d’Android qui acceptent une bêta précoce. Ses réglages par défaut sont permissifs : désactivez le mode autonome, tenez vos comptes importants à l’écart et lisez d’abord l’avertissement. PromptQuorum n’a pas testé sa fiabilité."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Mika](https://mikaphone.com/en/)",
          "[Dépôt et README de Mika](https://github.com/wangzan101/Mika)",
          "[Modes autonome et avec confirmation](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)",
          "[Modèles et connexion](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Avertissement, données et confidentialité](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)",
          "[Versions publiées](https://github.com/wangzan101/Mika/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis PhoneClaw](/fr/power-local-llm/phoneclaw-review) — un agent sur l’appareil pour iPhone.",
          "[Avis Phone Harness](/fr/power-local-llm/phone-harness-review) — le pilotage de téléphone pour agents de code.",
          "[Avis SeekerClaw](/fr/power-local-llm/seekerclaw-review) — un autre agent sur téléphone Android.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Agent Mika sur Android : il agit sans demander par défaut",
      "description": "Mika est un agent IA gratuit pour Android qui tourne sur le téléphone. Par défaut il agit sans demander : réglages, modèles et risques à connaître.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/mika-review",
      "inLanguage": "fr",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mika"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/fr/power-local-llm/mika-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Accueil",
          "item": "https://www.promptquorum.com/fr"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/fr/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mika",
          "item": "https://www.promptquorum.com/fr/power-local-llm/mika-review"
        }
      ]
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika en Android: por defecto actúa sin preguntarte",
    "seoTitle": "Mika en Android: por defecto actúa sin preguntarte",
    "intro": "Mika es un agente de IA gratuito y de código abierto para Android que maneja apps y webs por ti. PromptQuorum no lo ha instalado ni probado; este análisis se basa en las páginas del creador.",
    "metaDescription": "Mika es un agente de IA gratuito para Android que se ejecuta en el teléfono. Por defecto actúa sin preguntar: revisa ajustes, modelos y riesgos.",
    "twitterDescription": "Mika es un agente de IA en tu Android y por defecto actúa sin preguntar. Esto es lo que conviene cambiar antes.",
    "audience": "Usuarios de Android que quieren saber qué hace Mika, qué modelo necesita y qué ajuste desactivar primero.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mika análisis",
    "targetKeywords": [
      "Mika análisis",
      "agente de IA Android",
      "Mika app Android",
      "IA local Android agente",
      "Mika APK"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Mika (versión 0.1.73, publicada el 24 de diciembre de 2026) es una app de Android gratuita con licencia Apache-2.0 que ejecuta un agente de IA en el teléfono y maneja otras apps.** **El modo autónomo viene activado: cambia ese ajuste antes de dejarle tocar dinero.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Necesita Mika un modelo en la nube?",
        "answer": "No. El agente corre en el teléfono, pero no incluye modelo: conectas un proveedor o lo apuntas a Ollama o LM Studio en un equipo de tu red local.",
        "bullets": [
          "Chat, web y archivos desde Android 10; para manejar apps hace falta Android 12 o posterior.",
          "El modelo principal debe admitir llamadas a herramientas.",
          "Según el creador no hay servidor de Mika; los datos van al proveedor que configures.",
          "El creador advierte que manejar otras apps así puede incumplir sus condiciones de uso."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Mika?",
        "anchor": "what-is-mika"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
        "label": "Alternativas",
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
            "text": "Mika es una app de Android que recibe una orden y luego maneja apps, navegador y archivos en tu nombre."
          },
          {
            "type": "plain-terms",
            "text": "Un ayudante que usa tu teléfono por ti en una segunda pantalla oculta. Tú eliges el modelo de IA que piensa."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.1.73 es del 24 de diciembre de 2026, así que no aplica ningún aviso de proyecto abandonado.",
          "Modelo: no incluye ninguno; hay ajustes para muchos proveedores, además de Ollama, LM Studio y direcciones propias.",
          "Licencia: Apache-2.0; el APK también incluye PRoot bajo GPL-2.0-or-later.",
          "Estado: el creador lo llama beta pública temprana, probada sobre todo en un teléfono con Android 14."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fuentes consultadas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Mika."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Mika",
        "content": "**Desactiva el modo autónomo en Ajustes › Control del teléfono si quieres que Mika pregunte antes de pagar, llamar o borrar una app.**",
        "items": [
          "Comportamiento por defecto: según la [página de modos](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md), el modo autónomo omite la confirmación antes de pagar, llamar y desinstalar o vaciar apps. Los SMS y mensajes no se confirman en ningún modo.",
          "Riesgo para tus cuentas: el [aviso legal](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md) dice que automatizar apps de terceros puede incumplir sus condiciones y provocar restricciones o bloqueos.",
          "Instalación: el APK se instala fuera de la tienda y las [preguntas frecuentes](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md) indican que Google Play Protect o Samsung Auto Blocker pueden bloquearlo por los permisos que pide.",
          "Alternativas: [PhoneClaw](/es/power-local-llm/phoneclaw-review) para iPhone, [Phone Harness](/es/power-local-llm/phone-harness-review) para manejar un teléfono desde un agente de programación.",
          "Lo que añade esta página: los ajustes por defecto, la vía del modelo local y los límites en un solo lugar."
        ]
      },
      "overview": {
        "id": "what-is-mika",
        "title": "¿Qué es Mika?",
        "content": [
          "**Mika recibe una tarea por voz o texto y trabaja en una pantalla de fondo aparte, mientras sigues usando el teléfono.** El proyecto menciona manejo de apps, navegador integrado, un entorno Linux aislado para Python, Node y shell, creación de imágenes y vídeos con proveedores, llamadas, tareas programadas y memoria.",
          "El control usa la depuración inalámbrica de Android, vinculada una sola vez, con un pequeño asistente. No requiere root. Otras herramientas de IA pueden encargarle tareas por MCP o línea de comandos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Mika se distribuye como APK en GitHub Releases.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK (unos 166 MB en arm64)"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; los proveedores de modelos cobran su uso"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[mikaphone.com](https://mikaphone.com)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No se encontró página propia; ver [aviso y datos](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/wangzan101/Mika](https://github.com/wangzan101/Mika)"
          }
        ],
        "note": "El 25 de diciembre de 2026 el botón de descarga de la web seguía apuntando a la versión 0.1.67; en Releases estaba la 0.1.73."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Los requisitos dependen de si Mika debe manejar apps o solo conversar.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Chat, web, archivos",
            "Qué dicen las fuentes": "Android 10 o posterior"
          },
          {
            "Aspecto": "Manejo de apps",
            "Qué dicen las fuentes": "Android 12 o posterior, se recomienda 14+"
          },
          {
            "Aspecto": "Entorno Linux",
            "Qué dicen las fuentes": "dispositivos arm64"
          },
          {
            "Aspecto": "Modelo",
            "Qué dicen las fuentes": "Proveedor o servidor local con herramientas"
          },
          {
            "Aspecto": "Modelos locales",
            "Qué dicen las fuentes": "Ollama o LM Studio en tu red"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "items": [
          "**Elección de modelo.** Clave API, inicio de sesión con cuenta de ChatGPT, xAI u OpenRouter, o dirección compatible con OpenAI, Anthropic o Gemini.",
          "**Modo con confirmación.** Sin modo autónomo, gastos, llamadas y borrados irreversibles se confirman antes.",
          "**Voz sin conexión.** Un paquete de voz opcional convierte el habla en texto en el teléfono, sin red.",
          "**Extensiones.** Servidores MCP, complementos y un bot de Feishu.",
          "**Repaso.** La app muestra los pasos realizados y los tokens usados por día."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el creador no hay servidor de Mika: lo que dices y lo que aparece en pantalla solo va al proveedor de modelo configurado.** Las claves se guardan cifradas en el teléfono, y recuerdos y conversaciones se quedan en el dispositivo, aunque la copia de Android puede llevarlos a otro teléfono.",
          "Con un proveedor en la nube, el contenido de pantalla y las capturas le llegan. Un modelo en tu red los mantiene ahí; la app avisa si una dirección sin cifrar está fuera de la red local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del creador. PromptQuorum no ha inspeccionado el tráfico de red de la app."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[PhoneClaw](/es/power-local-llm/phoneclaw-review)",
            "Plataformas": "iOS",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Ejecuta modelos en el iPhone; solo iOS"
          },
          {
            "App": "[Phone Harness](/es/power-local-llm/phone-harness-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia principal": "Un agente de programación maneja un teléfono"
          },
          {
            "App": "[SeekerClaw](/es/power-local-llm/seekerclaw-review)",
            "Plataformas": "Android",
            "Licencia": "MIT",
            "Diferencia principal": "Agente en el teléfono; modelo en nube o tu servidor"
          }
        ],
        "note": "Ninguna de estas opciones se probó frente a Mika; revisa cada proyecto antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Mika sin clave API?",
            "a": "Sí, según las preguntas frecuentes se puede iniciar sesión con una cuenta de ChatGPT, xAI u OpenRouter. El uso cuenta contra esa cuenta."
          },
          {
            "q": "¿Hace falta un ordenador para configurarlo?",
            "a": "No. La vinculación se hace en el teléfono. Solo se necesita un ordenador si el teléfono no tiene depuración inalámbrica."
          },
          {
            "q": "¿La app está en español?",
            "a": "Sí. El README incluye el español entre los idiomas de la interfaz; el conocimiento integrado sobre apps está en chino."
          },
          {
            "q": "¿Escribe mi contraseña de pago?",
            "a": "Según el creador, Mika te pide tomar el control para contraseñas, inicios de sesión y códigos de verificación."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Mika es un agente de código abierto amplio y con actualizaciones activas, para usuarios de Android que acepten una beta temprana. Sus ajustes iniciales son permisivos: desactiva el modo autónomo, mantén lejos las cuentas importantes y lee antes el aviso legal. PromptQuorum no ha probado su fiabilidad."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Mika](https://mikaphone.com/en/)",
          "[Repositorio y README de Mika](https://github.com/wangzan101/Mika)",
          "[Modos autónomo y con confirmación](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)",
          "[Modelos e inicio de sesión](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Aviso, datos y privacidad](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)",
          "[Versiones publicadas](https://github.com/wangzan101/Mika/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de PhoneClaw](/es/power-local-llm/phoneclaw-review) — un agente en el dispositivo para iPhone.",
          "[Análisis de Phone Harness](/es/power-local-llm/phone-harness-review) — control de teléfonos para agentes de programación.",
          "[Análisis de SeekerClaw](/es/power-local-llm/seekerclaw-review) — otro agente en un teléfono Android.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Mika en Android: por defecto actúa sin preguntarte",
      "description": "Mika es un agente de IA gratuito para Android que se ejecuta en el teléfono. Por defecto actúa sin preguntar: revisa ajustes, modelos y riesgos.",
      "url": "https://www.promptquorum.com/es/power-local-llm/mika-review",
      "inLanguage": "es",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mika"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/es/power-local-llm/mika-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Inicio",
          "item": "https://www.promptquorum.com/es"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/es/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mika",
          "item": "https://www.promptquorum.com/es/power-local-llm/mika-review"
        }
      ]
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika no Android: age sem perguntar por padrão de fábrica",
    "seoTitle": "Mika no Android: age sem perguntar por padrão de fábrica",
    "intro": "O Mika é um agente de IA gratuito e de código aberto para Android que opera apps e sites para você. O PromptQuorum não o instalou nem testou; esta análise usa as páginas do próprio desenvolvedor.",
    "metaDescription": "Mika é um agente de IA gratuito para Android que roda no celular. Por padrão ele age sem perguntar: veja ajustes, modelos e riscos antes de usar.",
    "twitterDescription": "O Mika é um agente de IA no seu Android e por padrão age sem perguntar. Veja o que mudar antes.",
    "audience": "Usuários de Android que querem saber o que o Mika faz no celular, qual modelo precisa e qual ajuste desligar primeiro.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mika análise",
    "targetKeywords": [
      "Mika análise",
      "agente de IA Android",
      "Mika app Android",
      "IA local Android agente",
      "Mika APK"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**O Mika (versão 0.1.73, publicada em 24 de dezembro de 2026) é um app Android gratuito sob Apache-2.0 que executa um agente de IA no celular e opera outros apps.** **O modo autônomo vem ligado: mude esse ajuste antes de deixá-lo mexer com dinheiro.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Mika precisa de um modelo na nuvem?",
        "answer": "Não. O agente roda no celular, mas não traz modelo: você conecta um provedor ou aponta para o Ollama ou LM Studio em um computador da sua rede local.",
        "bullets": [
          "Chat, web e arquivos a partir do Android 10; operar apps exige Android 12 ou mais recente.",
          "O modelo principal precisa suportar chamada de ferramentas.",
          "Segundo o desenvolvedor, não há servidor do Mika; os dados vão para o provedor que você configurar.",
          "O desenvolvedor avisa que operar outros apps assim pode violar os termos de uso deles."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Mika?",
        "anchor": "what-is-mika"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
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
        "label": "Leia também",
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
            "text": "O Mika é um app Android que recebe um pedido e depois opera apps, navegador e arquivos em seu nome."
          },
          {
            "type": "plain-terms",
            "text": "Um ajudante que usa o seu celular por você em uma segunda tela escondida. Você escolhe o modelo de IA."
          }
        ],
        "items": [
          "Manutenção: a versão 0.1.73 é de 24 de dezembro de 2026, então não há aviso de projeto parado.",
          "Modelo: nenhum incluído; há predefinições para muitos provedores, além de Ollama, LM Studio e endereços próprios.",
          "Licença: Apache-2.0; o APK também traz o PRoot sob GPL-2.0-or-later.",
          "Situação: o desenvolvedor o chama de beta pública inicial, testada principalmente em um celular com Android 14."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fontes lidas em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Mika."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Mika",
        "content": "**Desligue o modo autônomo em Configurações › Controle do telefone se quiser que o Mika pergunte antes de pagar, ligar ou apagar um app.**",
        "items": [
          "Comportamento padrão: segundo a [página de modos](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md), o modo autônomo dispensa a confirmação antes de pagar, ligar e desinstalar ou limpar apps. SMS e mensagens não são confirmados em nenhum modo.",
          "Risco para suas contas: o [aviso legal](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md) diz que automatizar apps de terceiros pode violar os termos deles e gerar restrições ou banimentos.",
          "Instalação: o APK é instalado fora da loja, e o [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md) informa que o Google Play Protect ou o Samsung Auto Blocker podem bloqueá-lo por causa das permissões.",
          "Alternativas: [PhoneClaw](/pt/power-local-llm/phoneclaw-review) para iPhone, [Phone Harness](/pt/power-local-llm/phone-harness-review) para operar um celular por um agente de código.",
          "O que esta página acrescenta: os padrões de fábrica, o caminho do modelo local e os limites em um só lugar."
        ]
      },
      "overview": {
        "id": "what-is-mika",
        "title": "O que é o Mika?",
        "content": [
          "**O Mika recebe uma tarefa por voz ou texto e trabalha em uma tela separada em segundo plano, enquanto você usa o celular.** O projeto cita operação de apps, navegador embutido, um ambiente Linux isolado para Python, Node e shell, geração de imagens e vídeos via provedores, chamadas, tarefas agendadas e memória.",
          "O controle usa a depuração sem fio do Android, pareada uma vez, com um pequeno auxiliar. Não exige root. Outras ferramentas de IA podem passar tarefas por MCP ou linha de comando."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**O Mika é distribuído como APK no GitHub Releases.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Download",
            "Como obter": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK (cerca de 166 MB em arm64)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito; os provedores de modelos cobram o uso"
          },
          {
            "Opção": "Site",
            "Como obter": "[mikaphone.com](https://mikaphone.com)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma página própria encontrada; veja o [aviso e dados](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/wangzan101/Mika](https://github.com/wangzan101/Mika)"
          }
        ],
        "note": "Em 25 de dezembro de 2026 o botão de download do site ainda apontava para a versão 0.1.67; no Releases estava a 0.1.73."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Os requisitos dependem de o Mika operar apps ou apenas conversar.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Chat, web, arquivos",
            "O que dizem as fontes": "Android 10 ou mais recente"
          },
          {
            "Item": "Operação de apps",
            "O que dizem as fontes": "Android 12 ou mais, 14+ recomendado"
          },
          {
            "Item": "Ambiente Linux",
            "O que dizem as fontes": "aparelhos arm64"
          },
          {
            "Item": "Modelo",
            "O que dizem as fontes": "Provedor ou servidor local com ferramentas"
          },
          {
            "Item": "Modelos locais",
            "O que dizem as fontes": "Ollama ou LM Studio na sua rede"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "items": [
          "**Escolha do modelo.** Chave de API, login com conta ChatGPT, xAI ou OpenRouter, ou endereço compatível com OpenAI, Anthropic ou Gemini.",
          "**Modo com confirmação.** Sem o modo autônomo, gastos, chamadas e limpezas irreversíveis são confirmados antes.",
          "**Voz offline.** Um pacote de voz opcional transforma fala em texto no celular, sem rede.",
          "**Extensões.** Servidores MCP, plugins e um bot do Feishu.",
          "**Revisão.** O app mostra os passos executados e os tokens usados por dia."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o desenvolvedor, não há servidor do Mika: o que você diz e o que está na tela só vai para o provedor de modelo configurado.** As chaves ficam criptografadas no celular, e memórias e conversas ficam no aparelho, mas o backup do Android pode levá-las para outro celular.",
          "Com um provedor na nuvem, o conteúdo da tela e as capturas chegam até ele. Um modelo na sua rede os mantém ali; o app avisa quando um endereço sem criptografia está fora da rede local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. O PromptQuorum não inspecionou o tráfego de rede do app."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[PhoneClaw](/pt/power-local-llm/phoneclaw-review)",
            "Plataformas": "iOS",
            "Licença": "Apache-2.0",
            "Principal diferença": "Roda modelos no iPhone; só iOS"
          },
          {
            "App": "[Phone Harness](/pt/power-local-llm/phone-harness-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Um agente de código opera um celular"
          },
          {
            "App": "[SeekerClaw](/pt/power-local-llm/seekerclaw-review)",
            "Plataformas": "Android",
            "Licença": "MIT",
            "Principal diferença": "Agente no celular; modelo na nuvem ou no seu servidor"
          }
        ],
        "note": "Nenhuma dessas opções foi testada contra o Mika; confira cada projeto antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Mika funciona sem chave de API?",
            "a": "Sim, segundo o FAQ dá para entrar com uma conta ChatGPT, xAI ou OpenRouter. O uso conta nessa conta."
          },
          {
            "q": "Preciso de computador para configurar?",
            "a": "Não. O pareamento é feito no celular. Um computador só é preciso se o aparelho não tiver depuração sem fio."
          },
          {
            "q": "O app é em português?",
            "a": "Sim. O README inclui o português entre os idiomas da interface; o conhecimento embutido sobre apps está em chinês."
          },
          {
            "q": "Ele digita minha senha de pagamento?",
            "a": "Segundo o desenvolvedor, o Mika pede que você assuma em senhas, logins e códigos de verificação."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Mika é um agente de código aberto abrangente e atualizado com frequência, para usuários de Android que aceitem uma beta inicial. Os padrões são permissivos: desligue o modo autônomo, mantenha contas importantes longe e leia antes o aviso legal. O PromptQuorum não testou sua confiabilidade."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Mika](https://mikaphone.com/en/)",
          "[Repositório e README do Mika](https://github.com/wangzan101/Mika)",
          "[Modos autônomo e com confirmação](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)",
          "[Modelos e login](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Aviso, dados e privacidade](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)",
          "[Versões publicadas](https://github.com/wangzan101/Mika/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do PhoneClaw](/pt/power-local-llm/phoneclaw-review) — um agente no aparelho para iPhone.",
          "[Análise do Phone Harness](/pt/power-local-llm/phone-harness-review) — controle de celular para agentes de código.",
          "[Análise do SeekerClaw](/pt/power-local-llm/seekerclaw-review) — outro agente em um celular Android.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Mika no Android: age sem perguntar por padrão de fábrica",
      "description": "Mika é um agente de IA gratuito para Android que roda no celular. Por padrão ele age sem perguntar: veja ajustes, modelos e riscos antes de usar.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/mika-review",
      "inLanguage": "pt-BR",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mika"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/pt/power-local-llm/mika-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Início",
          "item": "https://www.promptquorum.com/pt"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/pt/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mika",
          "item": "https://www.promptquorum.com/pt/power-local-llm/mika-review"
        }
      ]
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika：初期設定では確認せず実行するAndroidエージェント",
    "seoTitle": "Mika：初期設定では確認せず実行するAndroidエージェント",
    "intro": "Mikaはアプリやウェブサイトを代わりに操作する、無料でオープンソースのAndroid向けAIエージェントです。PromptQuorumはインストールもテストもしておらず、開発者の公開情報に基づいています。",
    "metaDescription": "MikaはAndroid端末上で動く無料のAIエージェントです。初期設定では確認せずに操作します。使う前に見直す設定、対応モデル、注意点を整理しました。",
    "twitterDescription": "MikaはAndroid上のAIエージェントで、初期設定では確認せずに実行します。先に変える設定を紹介します。",
    "audience": "Mikaがスマホで何をするのか、どのモデルが必要で、最初にどの設定を切るべきかを知りたいAndroidユーザー。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mika レビュー",
    "targetKeywords": [
      "Mika レビュー",
      "Android AIエージェント",
      "Mika アプリ",
      "ローカルAI Android エージェント",
      "Mika APK"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Mika（バージョン0.1.73、2026年12月24日公開）はApache-2.0ライセンスの無料Androidアプリで、端末上でAIエージェントを動かし、ほかのアプリを操作します。** **自律モードは初期状態でオンです。お金が絡む操作の前に設定を変えてください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "クラウドのモデルは必須ですか？",
        "answer": "いいえ。エージェントは端末で動きますがモデルは同梱されません。プロバイダーを接続するか、同じネットワーク内のパソコンのOllamaやLM Studioを指定します。",
        "bullets": [
          "チャット・ウェブ・ファイル操作はAndroid 10以降、アプリ操作はAndroid 12以降が必要です。",
          "メインのモデルはツール呼び出しに対応している必要があります。",
          "開発者によるとMikaのサーバーはなく、データは設定したモデル提供元に送られます。",
          "開発者は、この方法での操作が各アプリの利用規約に反する場合があると注意しています。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Mikaとは",
        "anchor": "what-is-mika"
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
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合ツールとの比較",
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
            "text": "Mikaは指示を受けると、アプリ・ブラウザー・ファイルを代わりに操作するAndroidアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "隠れた第2画面であなたのスマホを代わりに使う助手のようなものです。どのAIモデルに考えさせるかは自分で選びます。"
          }
        ],
        "items": [
          "更新状況：バージョン0.1.73は2026年12月24日公開で、更新停止の警告は不要です。",
          "モデル：同梱なし。多数のプロバイダーに加え、Ollama・LM Studio・独自の接続先を使えます。",
          "ライセンス：Apache-2.0。APKにはGPL-2.0-or-laterのPRootも含まれます。",
          "状況：開発者は初期の公開ベータ版とし、主にAndroid 14端末1台で確認しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "出典は2026年12月25日に確認しました。PromptQuorumはMikaをインストール・テストしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Mikaをインストールする前に",
        "content": "**支払い・発信・アプリ消去の前に確認させたい場合は、設定の「スマホ操作」で自律モードをオフにしてください。**",
        "items": [
          "初期動作：[モードの説明](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)によると、自律モードでは支払い・発信・アプリの削除やデータ消去の前に確認しません。SMSやメッセージ送信はどちらのモードでも確認されません。",
          "アカウントのリスク：[免責事項](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)は、他社アプリの自動操作が規約に反し、機能制限やアカウント停止を招く可能性を示しています。",
          "インストール：APKは直接導入します。[FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md)によると、権限の関係でGoogle Play ProtectやSamsungのAuto Blockerに止められることがあります。",
          "代替候補：iPhoneなら[PhoneClaw](/ja/power-local-llm/phoneclaw-review)、コーディングエージェントからスマホを操作するなら[Phone Harness](/ja/power-local-llm/phone-harness-review)。",
          "このページで分かること：初期設定、ローカルモデルの使い方、制限をまとめています。"
        ]
      },
      "overview": {
        "id": "what-is-mika",
        "title": "Mikaとは",
        "content": [
          "**Mikaは音声や文字で受けた作業を別の裏画面で進めるため、その間もスマホを使えます。** アプリ操作、内蔵ブラウザー、Python・Node・シェル用のLinuxサンドボックス、プロバイダー経由の画像・動画生成、電話の応答と発信、定期タスク、記憶機能が挙げられています。",
          "端末操作には、一度だけペアリングするAndroidのワイヤレスデバッグと小さな補助プログラムを使います。root化は不要で、他のAIツールからMCPやコマンドラインで依頼できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**MikaはGitHub ReleasesからAPKとして配布されています。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "ダウンロード",
            "入手方法": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest)のAPK（arm64版は約166 MB）"
          },
          {
            "項目": "料金",
            "入手方法": "無料。モデルの利用料は各プロバイダーが請求します"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[mikaphone.com](https://mikaphone.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "専用ページは見つかりません。[免責とデータの説明](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)を参照"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/wangzan101/Mika](https://github.com/wangzan101/Mika)"
          }
        ],
        "note": "2026年12月25日時点で、公式サイトのダウンロードボタンは0.1.67のままで、Releasesには0.1.73がありました。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**アプリ操作を使うか、チャットだけかで要件が変わります。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "チャット・ウェブ・ファイル",
            "出典の記載": "Android 10以降"
          },
          {
            "項目": "アプリ操作",
            "出典の記載": "Android 12以降（14以降推奨）"
          },
          {
            "項目": "Linuxサンドボックス",
            "出典の記載": "arm64端末"
          },
          {
            "項目": "モデル",
            "出典の記載": "ツール呼び出し対応の提供元かサーバー"
          },
          {
            "項目": "ローカルモデル",
            "出典の記載": "ネットワーク内のOllamaやLM Studio"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "items": [
          "**モデル選択。** APIキー、ChatGPT・xAI・OpenRouterアカウントでのログイン、OpenAI互換・Anthropic・Geminiの接続先が使えます。",
          "**確認モード。** 自律モードを切ると、支払い・発信・取り消せない消去の前に確認します。",
          "**オフライン音声。** 任意の音声パックで、通信なしに端末内で音声を文字にできます。",
          "**拡張。** MCPサーバー、プラグイン、Feishuボットに対応します。",
          "**操作の確認。** 実行した手順と1日ごとのトークン使用量を表示します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者によるとMikaのサーバーはなく、発言や画面内容は設定したモデル提供元にだけ送られます。** APIキーは端末内で暗号化され、記憶や会話は端末に残りますが、Androidのバックアップで別の端末へ移ることがあります。",
          "クラウドのモデルを使うと、画面内容やスクリーンショットがその事業者に届きます。自分のネットワーク内のモデルなら外に出ません。暗号化されていないLAN外の接続先には警告が出ます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上は開発者の説明です。PromptQuorumはアプリの通信内容を確認していません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合ツールとの比較",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[PhoneClaw](/ja/power-local-llm/phoneclaw-review)",
            "対応環境": "iOS",
            "ライセンス": "Apache-2.0",
            "主な違い": "iPhone上でモデルを実行。iOSのみ"
          },
          {
            "アプリ": "[Phone Harness](/ja/power-local-llm/phone-harness-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "コーディングエージェントがスマホを操作"
          },
          {
            "アプリ": "[SeekerClaw](/ja/power-local-llm/seekerclaw-review)",
            "対応環境": "Android",
            "ライセンス": "MIT",
            "主な違い": "端末上のエージェント。モデルはクラウドか自前サーバー"
          }
        ],
        "note": "いずれもMikaと比較テストはしていません。選ぶ前に各プロジェクトを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "APIキーなしでも使えますか？",
            "a": "FAQによると、ChatGPT・xAI・OpenRouterのアカウントでログインできます。利用分はそのアカウントに計上されます。"
          },
          {
            "q": "設定にパソコンは必要ですか？",
            "a": "いいえ。ペアリングは端末で行います。ワイヤレスデバッグがない機種のみパソコンが必要です。"
          },
          {
            "q": "日本語に対応していますか？",
            "a": "READMEの表示言語には日本語が含まれ、日本語版READMEもあります。内蔵のアプリ知識は中国語で書かれています。"
          },
          {
            "q": "支払いパスワードも入力しますか？",
            "a": "開発者によると、パスワード・ログイン・認証コードはユーザーに操作を引き継ぎます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Mikaは初期ベータを受け入れられるAndroidユーザー向けの、機能が広く更新も活発なオープンソースのエージェントです。初期設定は積極的なので、自律モードを切り、重要なアカウントは使わず、先に免責事項を読んでください。作業の成功率はPromptQuorumでは確認していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Mika公式サイト](https://mikaphone.com/en/)",
          "[MikaのリポジトリとREADME](https://github.com/wangzan101/Mika)",
          "[自律モードと確認モード](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)",
          "[モデルとログイン](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[免責・データ・プライバシー](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)",
          "[リリース一覧](https://github.com/wangzan101/Mika/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PhoneClawレビュー](/ja/power-local-llm/phoneclaw-review) — iPhone上で動くエージェント。",
          "[Phone Harnessレビュー](/ja/power-local-llm/phone-harness-review) — コーディングエージェント向けの端末操作。",
          "[SeekerClawレビュー](/ja/power-local-llm/seekerclaw-review) — Android端末で動く別のエージェント。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Mika：初期設定では確認せず実行するAndroidエージェント",
      "description": "MikaはAndroid端末上で動く無料のAIエージェントです。初期設定では確認せずに操作します。使う前に見直す設定、対応モデル、注意点を整理しました。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/mika-review",
      "inLanguage": "ja",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mika"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ja/power-local-llm/mika-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "ホーム",
          "item": "https://www.promptquorum.com/ja"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ja/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mika",
          "item": "https://www.promptquorum.com/ja/power-local-llm/mika-review"
        }
      ]
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika 安卓 AI 智能体评测：默认不询问就直接操作",
    "seoTitle": "Mika 安卓 AI 智能体评测：默认不询问就直接操作",
    "intro": "Mika 是免费开源的安卓 AI 智能体，可代你操作应用和网页。PromptQuorum 未安装或测试过它，本文依据开发者公开资料。",
    "metaDescription": "Mika 是运行在手机上的免费安卓 AI 智能体。它默认开启自主模式，付款、拨号前不再确认。本文整理使用前应检查的权限设置、可选模型和主要风险。",
    "twitterDescription": "Mika 是安卓手机上的 AI 智能体，默认不询问就执行。使用前建议先改这项设置。",
    "audience": "想了解 Mika 能在手机上做什么、需要什么模型、应先关闭哪项设置的安卓用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mika 评测",
    "targetKeywords": [
      "Mika 评测",
      "安卓 AI 智能体",
      "Mika 应用",
      "本地 AI 安卓智能体",
      "Mika APK"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Mika（版本 0.1.73，2026年12月24日发布）是采用 Apache-2.0 许可证的免费安卓应用，在手机上运行 AI 智能体并操作其他应用。** **自主模式默认开启，涉及金钱前请先修改设置。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Mika 必须用云端模型吗？",
        "answer": "不必。智能体在手机上运行，但不附带模型：你可以连接服务商，或指向局域网内电脑上的 Ollama、LM Studio。",
        "bullets": [
          "聊天、网页和文件功能需 Android 10 以上；操作应用需 Android 12 以上。",
          "主模型必须支持工具调用。",
          "开发者称没有 Mika 服务器，数据只发给你配置的模型服务商。",
          "开发者提醒，这样操作第三方应用可能违反其服务条款。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "Mika 是什么",
        "anchor": "what-is-mika"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类工具对比",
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
        "label": "延伸阅读",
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
            "text": "Mika 是一款接到一句指令后，代你点击应用、浏览器和文件的安卓应用。"
          },
          {
            "type": "plain-terms",
            "text": "它像一个在隐藏的第二屏幕上替你用手机的助手。用哪个 AI 模型由你决定。"
          }
        ],
        "items": [
          "维护情况：0.1.73 于 2026年12月24日发布，不适用停更警告。",
          "模型：不内置；提供多家服务商预设，也支持 Ollama、LM Studio 和自定义接口。",
          "许可证：Apache-2.0；APK 中还包含 GPL-2.0-or-later 的 PRoot。",
          "阶段：开发者称其为早期公开测试版，主要在一台 Android 14 手机上测试过。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "来源查阅日期为2026年12月25日；PromptQuorum 未安装或测试过 Mika。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Mika 之前",
        "content": "**如果希望付款、拨号或清除应用前先询问你，请在“设置 › 手机操作”中关闭自主模式。**",
        "items": [
          "默认行为：据[模式说明](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)，自主模式下付款、拨打电话、卸载或清除应用数据前都不再确认。发短信和发消息在两种模式下都不确认。",
          "账号风险：[免责声明](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)指出，自动化操作第三方应用可能违反其条款，导致功能受限或封号。",
          "安装门槛：APK 需自行安装，[常见问题](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md)称 Google Play Protect 或三星 Auto Blocker 可能因权限要求拦截。",
          "替代选择：iPhone 可看 [PhoneClaw](/zh/power-local-llm/phoneclaw-review)，让编程智能体操控手机可看 [Phone Harness](/zh/power-local-llm/phone-harness-review)。",
          "本页补充：默认设置、本地模型接法和限制汇总。"
        ]
      },
      "overview": {
        "id": "what-is-mika",
        "title": "Mika 是什么",
        "content": [
          "**Mika 接收语音或文字任务后，在独立的后台屏幕上执行，你可以继续用手机。** 项目列出的能力包括操作应用、内置浏览器、可运行 Python、Node 和 Shell 的 Linux 沙箱、经服务商生成图片与视频、接打电话、定时任务和记忆。",
          "手机操作借助配对一次的 Android 无线调试和一个小型辅助程序，无需 root。其他 AI 工具可通过 MCP 或命令行给它派任务。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Mika 以 APK 形式通过 GitHub Releases 发布。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "下载",
            "获取方式": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest) 的 APK（arm64 约 166 MB）"
          },
          {
            "项目": "价格",
            "获取方式": "免费；模型调用由服务商收费"
          },
          {
            "项目": "官方网站",
            "获取方式": "[mikaphone.com](https://mikaphone.com)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "未找到单独页面；见[免责与数据说明](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/wangzan101/Mika](https://github.com/wangzan101/Mika)"
          }
        ],
        "note": "2026年12月25日时，官网下载按钮仍指向 0.1.67 版，Releases 页面已有 0.1.73。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**要求取决于你只聊天，还是让它操作应用。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "聊天、网页、文件",
            "来源说明": "Android 10 及以上"
          },
          {
            "项目": "操作应用",
            "来源说明": "Android 12 及以上，建议 14+"
          },
          {
            "项目": "Linux 沙箱",
            "来源说明": "arm64 设备"
          },
          {
            "项目": "模型",
            "来源说明": "支持工具调用的服务商或本地服务"
          },
          {
            "项目": "本地模型",
            "来源说明": "局域网内的 Ollama 或 LM Studio"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "items": [
          "**模型选择。** 可用 API 密钥、ChatGPT/xAI/OpenRouter 账号登录，或 OpenAI 兼容、Anthropic、Gemini 接口。",
          "**询问模式。** 关闭自主模式后，付款、拨号和不可撤销的清除会先确认。",
          "**离线语音。** 可选语音包在手机上离线把语音转成文字。",
          "**扩展。** 支持 MCP 服务器、插件和飞书机器人。",
          "**回放。** 可查看执行过的步骤和每日 token 用量。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发者称没有 Mika 服务器：你说的话和屏幕内容只发给你配置的模型服务商。** API 密钥在手机上加密保存，记忆和对话留在设备上，但 Android 备份可能把它们带到另一台手机。",
          "使用云端服务商时，屏幕内容和截图会传给对方。使用自己网络内的模型则不外传；若未加密地址在局域网之外，应用会给出提示。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说法。PromptQuorum 未检查该应用的网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具对比",
        "columns": [
          "应用",
          "支持平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[PhoneClaw](/zh/power-local-llm/phoneclaw-review)",
            "支持平台": "iOS",
            "许可证": "Apache-2.0",
            "主要区别": "在 iPhone 上运行模型；仅限 iOS"
          },
          {
            "应用": "[Phone Harness](/zh/power-local-llm/phone-harness-review)",
            "支持平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "让编程智能体操控手机"
          },
          {
            "应用": "[SeekerClaw](/zh/power-local-llm/seekerclaw-review)",
            "支持平台": "Android",
            "许可证": "MIT",
            "主要区别": "智能体在手机上；模型在云端或自建服务器"
          }
        ],
        "note": "以上工具均未与 Mika 做过对比测试，选择前请查看各项目页面。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "没有 API 密钥能用吗？",
            "a": "常见问题称可用 ChatGPT、xAI 或 OpenRouter 账号登录，用量计入该账号。"
          },
          {
            "q": "设置需要电脑吗？",
            "a": "不需要，配对在手机上完成。只有没有无线调试功能的手机才需要电脑。"
          },
          {
            "q": "界面支持中文吗？",
            "a": "支持。README 有中文版本，界面语言包含简体和繁体中文，内置应用知识也用中文编写。"
          },
          {
            "q": "它会输入我的支付密码吗？",
            "a": "开发者称密码、登录和验证码环节会请你接手。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Mika 是功能广、更新勤的开源安卓智能体，适合能接受早期测试版的用户。默认设置很放手：请关闭自主模式，别让它碰重要账号，并先读免责声明。PromptQuorum 未测试其任务完成的可靠性。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Mika 官网](https://mikaphone.com/en/)",
          "[Mika 仓库与 README](https://github.com/wangzan101/Mika)",
          "[自主模式与询问模式](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)",
          "[模型与登录](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[免责、数据与隐私](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)",
          "[版本发布](https://github.com/wangzan101/Mika/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[PhoneClaw 评测](/zh/power-local-llm/phoneclaw-review) — iPhone 上的端侧智能体。",
          "[Phone Harness 评测](/zh/power-local-llm/phone-harness-review) — 面向编程智能体的手机控制。",
          "[SeekerClaw 评测](/zh/power-local-llm/seekerclaw-review) — 另一款运行在安卓手机上的智能体。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Mika 安卓 AI 智能体评测：默认不询问就直接操作",
      "description": "Mika 是运行在手机上的免费安卓 AI 智能体。它默认开启自主模式，付款、拨号前不再确认。本文整理使用前应检查的权限设置、可选模型和主要风险。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/mika-review",
      "inLanguage": "zh",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mika"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/zh/power-local-llm/mika-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "首页",
          "item": "https://www.promptquorum.com/zh"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/zh/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mika",
          "item": "https://www.promptquorum.com/zh/power-local-llm/mika-review"
        }
      ]
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "وكيل Mika لأندرويد: ينفّذ الأوامر دون سؤال افتراضياً",
    "seoTitle": "وكيل Mika لأندرويد: ينفّذ الأوامر دون سؤال افتراضياً",
    "intro": "Mika وكيل ذكاء اصطناعي مجاني ومفتوح المصدر لأندرويد يشغّل التطبيقات والمواقع نيابةً عنك. لم تثبّته PromptQuorum ولم تختبره؛ تعتمد هذه المراجعة على صفحات المطوّر.",
    "metaDescription": "Mika وكيل ذكاء اصطناعي مجاني يعمل على هاتف أندرويد وينفّذ دون سؤال افتراضياً. راجع الإعدادات والنماذج والمخاطر قبل استخدامه.",
    "twitterDescription": "Mika وكيل ذكاء اصطناعي على هاتف أندرويد ينفّذ دون سؤال افتراضياً. غيّر هذا الإعداد أولاً.",
    "audience": "مستخدمو أندرويد الذين يريدون معرفة ما يفعله Mika على الهاتف، وأي نموذج يحتاج، وما ينبغي إيقافه أولاً.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Mika",
    "targetKeywords": [
      "مراجعة Mika",
      "وكيل ذكاء اصطناعي أندرويد",
      "تطبيق Mika",
      "ذكاء اصطناعي محلي أندرويد",
      "Mika APK"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Mika (الإصدار 0.1.73، صدر في 24 ديسمبر 2026) تطبيق أندرويد مجاني بترخيص Apache-2.0 يشغّل وكيلاً ذكياً على الهاتف ويتحكم بتطبيقات أخرى.** **الوضع المستقل مفعّل افتراضياً، فغيّره قبل أي عملية تتعلق بالمال.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحتاج Mika إلى نموذج سحابي؟",
        "answer": "لا. يعمل الوكيل على الهاتف لكنه لا يتضمن نموذجاً: تربطه بمزوّد، أو توجّهه إلى Ollama أو LM Studio على حاسوب في شبكتك المحلية.",
        "bullets": [
          "الدردشة والويب والملفات من أندرويد 10، والتحكم بالتطبيقات يتطلب أندرويد 12 أو أحدث.",
          "يجب أن يدعم النموذج الرئيسي استدعاء الأدوات.",
          "يقول المطوّر إنه لا يوجد خادم لـ Mika، وتذهب البيانات إلى المزوّد الذي تضبطه.",
          "يحذّر المطوّر من أن التحكم بالتطبيقات بهذه الطريقة قد يخالف شروط استخدامها."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Mika؟",
        "anchor": "what-is-mika"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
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
        "label": "مقالات ذات صلة",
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
            "text": "Mika تطبيق أندرويد يتلقى تعليمة واحدة ثم يتعامل مع التطبيقات والمتصفح والملفات نيابةً عنك."
          },
          {
            "type": "plain-terms",
            "text": "إنه مساعد يستخدم هاتفك بدلاً منك على شاشة ثانية مخفية، وأنت من يختار النموذج."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.1.73 في 24 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "النموذج: لا يتضمن أي نموذج؛ توجد إعدادات جاهزة لمزوّدين كثيرين إضافةً إلى Ollama وLM Studio ونقاط اتصال مخصصة.",
          "الترخيص: Apache-2.0، وتتضمن حزمة APK أيضاً PRoot برخصة GPL-2.0-or-later.",
          "الحالة: يصفه المطوّر بأنه نسخة تجريبية عامة مبكرة، اختُبرت أساساً على هاتف أندرويد 14 واحد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Mika ولم تختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Mika",
        "content": "**أوقف الوضع المستقل من الإعدادات ‹ التحكم بالهاتف إذا أردت أن يسألك Mika قبل الدفع أو الاتصال أو مسح تطبيق.**",
        "items": [
          "السلوك الافتراضي: وفق [صفحة الأوضاع](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)، يتجاوز الوضع المستقل التأكيد قبل الدفع والاتصال وإلغاء تثبيت التطبيقات أو مسحها. ولا تُؤكَّد الرسائل النصية في أي وضع.",
          "خطر على حساباتك: يذكر [إخلاء المسؤولية](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md) أن أتمتة تطبيقات الغير قد تخالف شروطها وتؤدي إلى تقييد الحساب أو حظره.",
          "صعوبة التثبيت: تُثبَّت حزمة APK يدوياً، وتفيد [الأسئلة الشائعة](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md) بأن Google Play Protect أو Samsung Auto Blocker قد يمنعانها بسبب الأذونات.",
          "البدائل: [PhoneClaw](/ar/power-local-llm/phoneclaw-review) على آيفون، و[Phone Harness](/ar/power-local-llm/phone-harness-review) للتحكم بالهاتف من وكيل برمجة.",
          "ما تضيفه هذه الصفحة: الإعدادات الافتراضية وطريقة النموذج المحلي والقيود في مكان واحد."
        ]
      },
      "overview": {
        "id": "what-is-mika",
        "title": "ما هو Mika؟",
        "content": [
          "**يتلقى Mika المهمة صوتاً أو كتابةً ويعمل على شاشة خلفية منفصلة بينما تستخدم هاتفك.** يذكر المشروع التحكم بالتطبيقات، ومتصفحاً مدمجاً، وبيئة Linux معزولة لـ Python وNode وshell، وتوليد الصور والفيديو عبر المزوّدين، والرد على المكالمات وإجراءها، والمهام المجدولة والذاكرة.",
          "يعتمد التحكم على تصحيح الأخطاء اللاسلكي في أندرويد بعد إقرانه مرة واحدة مع مساعد صغير، دون حاجة إلى root. ويمكن لأدوات ذكاء اصطناعي أخرى تكليفه عبر MCP أو سطر الأوامر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**يُوزَّع Mika كملف APK عبر GitHub Releases.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "التنزيل",
            "طريقة الحصول عليه": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest)، ملف APK (نحو 166 ميغابايت لـ arm64)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني؛ ويحاسبك مزوّدو النماذج على استخدامهم"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[mikaphone.com](https://mikaphone.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "لم نجد صفحة مستقلة؛ راجع [إخلاء المسؤولية وملاحظات البيانات](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/wangzan101/Mika](https://github.com/wangzan101/Mika)"
          }
        ],
        "note": "في 25 ديسمبر 2026 كان زر التنزيل في الموقع لا يزال يشير إلى 0.1.67، بينما توفّر 0.1.73 في صفحة الإصدارات."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تختلف المتطلبات بحسب استخدامك له للتحكم بالتطبيقات أو للدردشة فقط.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "الدردشة والويب والملفات",
            "ما تقوله المصادر": "أندرويد 10 أو أحدث"
          },
          {
            "البند": "التحكم بالتطبيقات",
            "ما تقوله المصادر": "أندرويد 12 أو أحدث، ويُفضَّل 14+"
          },
          {
            "البند": "بيئة Linux المعزولة",
            "ما تقوله المصادر": "أجهزة arm64"
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "مزوّد أو خادم محلي يدعم الأدوات"
          },
          {
            "البند": "النماذج المحلية",
            "ما تقوله المصادر": "Ollama أو LM Studio في شبكتك"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "items": [
          "**اختيار النموذج.** مفتاح API أو تسجيل الدخول بحساب ChatGPT أو xAI أو OpenRouter، أو نقطة اتصال متوافقة مع OpenAI أو Anthropic أو Gemini.",
          "**وضع السؤال.** عند إيقاف الوضع المستقل تُؤكَّد المدفوعات والمكالمات وعمليات المسح النهائية مسبقاً.",
          "**صوت دون اتصال.** حزمة صوتية اختيارية تحوّل الكلام إلى نص على الهاتف دون شبكة.",
          "**الإضافات.** خوادم MCP وملحقات وبوت Feishu.",
          "**مراجعة الخطوات.** يعرض التطبيق ما نفّذه واستهلاك الرموز يومياً."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المطوّر إنه لا يوجد خادم لـ Mika: ما تقوله وما يظهر على الشاشة يذهب فقط إلى المزوّد الذي ضبطته.** تُحفظ مفاتيح API مشفّرة على الهاتف، وتبقى الذكريات والمحادثات على الجهاز، لكن النسخ الاحتياطي في أندرويد قد ينقلها إلى هاتف آخر.",
          "مع مزوّد سحابي يصله محتوى الشاشة ولقطاتها. أما النموذج داخل شبكتك فيبقيها لديك، وينبهك التطبيق إذا كان العنوان غير المشفّر خارج الشبكة المحلية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر، ولم تفحص PromptQuorum حركة بيانات التطبيق."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[PhoneClaw](/ar/power-local-llm/phoneclaw-review)",
            "المنصات": "iOS",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "يشغّل النماذج على آيفون؛ iOS فقط"
          },
          {
            "التطبيق": "[Phone Harness](/ar/power-local-llm/phone-harness-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "يتيح لوكيل برمجة التحكم بالهاتف"
          },
          {
            "التطبيق": "[SeekerClaw](/ar/power-local-llm/seekerclaw-review)",
            "المنصات": "Android",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "وكيل على الهاتف؛ النموذج سحابي أو على خادمك"
          }
        ],
        "note": "لم تُقارَن هذه الأدوات بـ Mika بالاختبار؛ راجع صفحة كل مشروع قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Mika دون مفتاح API؟",
            "a": "نعم، وفق الأسئلة الشائعة يمكنك تسجيل الدخول بحساب ChatGPT أو xAI أو OpenRouter، ويُحتسب الاستخدام على ذلك الحساب."
          },
          {
            "q": "هل أحتاج إلى حاسوب للإعداد؟",
            "a": "لا، يتم الإقران على الهاتف. الحاسوب مطلوب فقط للهواتف التي لا توفّر تصحيح الأخطاء اللاسلكي."
          },
          {
            "q": "هل يدعم العربية؟",
            "a": "نعم، تذكر الأسئلة الشائعة في README العربية ضمن لغات الواجهة، بينما المعرفة المدمجة بالتطبيقات مكتوبة بالصينية."
          },
          {
            "q": "هل يكتب كلمة مرور الدفع؟",
            "a": "يقول المطوّر إن Mika يطلب منك تولي كلمات المرور وتسجيل الدخول ورموز التحقق."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Mika وكيل مفتوح المصدر واسع الإمكانات ويُحدَّث باستمرار، لمن يقبل نسخة تجريبية مبكرة على أندرويد. إعداداته الأولية متساهلة: أوقف الوضع المستقل، وأبعد حساباتك المهمة، واقرأ إخلاء المسؤولية أولاً. لم تختبر PromptQuorum مدى موثوقيته."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Mika](https://mikaphone.com/en/)",
          "[مستودع Mika وملف README](https://github.com/wangzan101/Mika)",
          "[الوضع المستقل ووضع السؤال](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)",
          "[النماذج وتسجيل الدخول](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[إخلاء المسؤولية والبيانات والخصوصية](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)",
          "[الإصدارات](https://github.com/wangzan101/Mika/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة PhoneClaw](/ar/power-local-llm/phoneclaw-review) — وكيل على الجهاز لآيفون.",
          "[مراجعة Phone Harness](/ar/power-local-llm/phone-harness-review) — تحكم بالهاتف لوكلاء البرمجة.",
          "[مراجعة SeekerClaw](/ar/power-local-llm/seekerclaw-review) — وكيل آخر يعمل على هاتف أندرويد.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "وكيل Mika لأندرويد: ينفّذ الأوامر دون سؤال افتراضياً",
      "description": "Mika وكيل ذكاء اصطناعي مجاني يعمل على هاتف أندرويد وينفّذ دون سؤال افتراضياً. راجع الإعدادات والنماذج والمخاطر قبل استخدامه.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/mika-review",
      "inLanguage": "ar",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mika"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ar/power-local-llm/mika-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "الرئيسية",
          "item": "https://www.promptquorum.com/ar"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ar/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mika",
          "item": "https://www.promptquorum.com/ar/power-local-llm/mika-review"
        }
      ]
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika 안드로이드 에이전트: 기본값은 묻지 않고 실행",
    "seoTitle": "Mika 안드로이드 에이전트: 기본값은 묻지 않고 실행",
    "intro": "Mika는 앱과 웹사이트를 대신 조작하는 무료 오픈소스 안드로이드 AI 에이전트입니다. PromptQuorum은 설치하거나 테스트하지 않았으며 개발자의 공개 자료를 바탕으로 합니다.",
    "metaDescription": "Mika는 휴대폰에서 실행되는 무료 안드로이드 AI 에이전트입니다. 기본값은 확인 없이 실행하므로 사용 전 설정, 모델 선택, 위험 요소를 정리했습니다.",
    "twitterDescription": "Mika는 안드로이드의 AI 에이전트로 기본 설정에서는 묻지 않고 실행합니다. 먼저 바꿀 설정을 소개합니다.",
    "audience": "Mika가 휴대폰에서 무엇을 하고 어떤 모델이 필요하며 무엇부터 꺼야 하는지 알고 싶은 안드로이드 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mika 리뷰",
    "targetKeywords": [
      "Mika 리뷰",
      "안드로이드 AI 에이전트",
      "Mika 앱",
      "로컬 AI 안드로이드 에이전트",
      "Mika APK"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Mika(버전 0.1.73, 2026년 12월 24일 출시)는 Apache-2.0 라이선스의 무료 안드로이드 앱으로, 휴대폰에서 AI 에이전트를 실행해 다른 앱을 조작합니다.** **자율 모드가 기본으로 켜져 있으므로 돈이 걸린 작업 전에 설정을 바꾸십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "클라우드 모델이 꼭 필요합니까?",
        "answer": "아닙니다. 에이전트는 휴대폰에서 실행되지만 모델은 포함되지 않습니다. 제공업체를 연결하거나 같은 네트워크의 컴퓨터에 있는 Ollama 또는 LM Studio를 지정합니다.",
        "bullets": [
          "채팅, 웹, 파일은 Android 10부터, 앱 조작은 Android 12 이상이 필요합니다.",
          "주 모델은 도구 호출을 지원해야 합니다.",
          "개발자에 따르면 Mika 서버는 없으며 데이터는 설정한 모델 제공업체로만 전송됩니다.",
          "개발자는 이런 방식의 앱 조작이 해당 앱의 이용 약관에 어긋날 수 있다고 경고합니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "핵심 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Mika란 무엇입니까",
        "anchor": "what-is-mika"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사양",
        "anchor": "requirements"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "대안 비교",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
            "text": "Mika는 지시 하나를 받아 앱, 브라우저, 파일을 대신 조작하는 안드로이드 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "숨겨진 두 번째 화면에서 휴대폰을 대신 써 주는 도우미라고 보면 됩니다. 어떤 AI 모델을 쓸지는 직접 고릅니다."
          }
        ],
        "items": [
          "유지 관리: 0.1.73은 2026년 12월 24일에 출시되어 업데이트 중단 경고가 적용되지 않습니다.",
          "모델: 포함되지 않으며 여러 제공업체 설정과 Ollama, LM Studio, 사용자 지정 엔드포인트를 지원합니다.",
          "라이선스: Apache-2.0이며 APK에는 GPL-2.0-or-later의 PRoot도 포함됩니다.",
          "상태: 개발자는 초기 공개 베타라고 밝히며 주로 Android 14 기기 한 대에서 시험했다고 합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "출처는 2026년 12월 25일에 확인했습니다. PromptQuorum은 Mika를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Mika 설치 전에 확인할 점",
        "content": "**결제, 전화, 앱 삭제 전에 확인받고 싶다면 설정 › 휴대폰 제어에서 자율 모드를 끄십시오.**",
        "items": [
          "기본 동작: [모드 설명](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)에 따르면 자율 모드는 결제, 전화 걸기, 앱 삭제나 초기화 전에 확인하지 않습니다. 문자와 메시지 전송은 어느 모드에서도 확인하지 않습니다.",
          "계정 위험: [면책 조항](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)은 타사 앱 자동화가 약관 위반과 기능 제한, 계정 정지로 이어질 수 있다고 밝힙니다.",
          "설치 문턱: APK를 직접 설치해야 하며 [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md)에 따르면 권한 때문에 Google Play Protect나 삼성 Auto Blocker가 막을 수 있습니다.",
          "대안: iPhone은 [PhoneClaw](/ko/power-local-llm/phoneclaw-review), 코딩 에이전트로 휴대폰을 조작하려면 [Phone Harness](/ko/power-local-llm/phone-harness-review)를 보십시오.",
          "이 페이지가 더하는 것: 기본 설정, 로컬 모델 연결법, 제한 사항을 한곳에 정리했습니다."
        ]
      },
      "overview": {
        "id": "what-is-mika",
        "title": "Mika란 무엇입니까",
        "content": [
          "**Mika는 음성이나 글로 받은 작업을 별도의 백그라운드 화면에서 처리하므로 그동안 휴대폰을 계속 쓸 수 있습니다.** 앱 조작, 내장 브라우저, Python·Node·shell용 Linux 샌드박스, 제공업체를 통한 이미지·영상 생성, 전화 받기와 걸기, 예약 작업, 메모리가 소개되어 있습니다.",
          "휴대폰 제어는 한 번 페어링하는 안드로이드 무선 디버깅과 작은 보조 프로그램을 사용하며 루팅은 필요 없습니다. 다른 AI 도구가 MCP나 명령줄로 작업을 맡길 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Mika는 GitHub Releases에서 APK로 배포됩니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "받는 방법": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest)의 APK(arm64 약 166 MB)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료이며 모델 사용료는 제공업체가 청구합니다"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[mikaphone.com](https://mikaphone.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "별도 페이지는 확인되지 않았습니다. [면책 및 데이터 안내](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)를 참고하십시오"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/wangzan101/Mika](https://github.com/wangzan101/Mika)"
          }
        ],
        "note": "2026년 12월 25일 기준 웹사이트 다운로드 버튼은 여전히 0.1.67을 가리켰고 Releases에는 0.1.73이 있었습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사양",
        "content": [
          "**앱을 조작하게 할지, 채팅만 할지에 따라 요구 사양이 다릅니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "채팅·웹·파일",
            "출처의 설명": "Android 10 이상"
          },
          {
            "항목": "앱 조작",
            "출처의 설명": "Android 12 이상, 14 이상 권장"
          },
          {
            "항목": "Linux 샌드박스",
            "출처의 설명": "arm64 기기"
          },
          {
            "항목": "모델",
            "출처의 설명": "도구 호출을 지원하는 제공업체나 서버"
          },
          {
            "항목": "로컬 모델",
            "출처의 설명": "네트워크 내 Ollama 또는 LM Studio"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "items": [
          "**모델 선택.** API 키, ChatGPT·xAI·OpenRouter 계정 로그인, OpenAI 호환·Anthropic·Gemini 엔드포인트를 지원합니다.",
          "**확인 모드.** 자율 모드를 끄면 지출, 전화, 되돌릴 수 없는 초기화 전에 확인합니다.",
          "**오프라인 음성.** 선택형 음성 팩이 네트워크 없이 휴대폰에서 음성을 글로 바꿉니다.",
          "**확장.** MCP 서버, 플러그인, Feishu 봇을 지원합니다.",
          "**단계 확인.** 실행한 단계와 하루 토큰 사용량을 볼 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발자에 따르면 Mika 서버는 없으며, 말한 내용과 화면 내용은 설정한 모델 제공업체에만 전송됩니다.** API 키는 휴대폰에 암호화되어 저장되고 메모리와 대화는 기기에 남지만, 안드로이드 백업을 통해 다른 휴대폰으로 옮겨질 수 있습니다.",
          "클라우드 제공업체를 쓰면 화면 내용과 스크린샷이 그쪽에 전달됩니다. 자체 네트워크의 모델은 내부에 머물며, 암호화되지 않은 주소가 LAN 밖이면 앱이 경고합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 설명입니다. PromptQuorum은 앱의 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 비교",
        "columns": [
          "앱",
          "지원 환경",
          "라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[PhoneClaw](/ko/power-local-llm/phoneclaw-review)",
            "지원 환경": "iOS",
            "라이선스": "Apache-2.0",
            "핵심 차이": "iPhone에서 모델 실행, iOS 전용"
          },
          {
            "앱": "[Phone Harness](/ko/power-local-llm/phone-harness-review)",
            "지원 환경": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "핵심 차이": "코딩 에이전트가 휴대폰을 조작"
          },
          {
            "앱": "[SeekerClaw](/ko/power-local-llm/seekerclaw-review)",
            "지원 환경": "Android",
            "라이선스": "MIT",
            "핵심 차이": "휴대폰 속 에이전트, 모델은 클라우드나 자체 서버"
          }
        ],
        "note": "어느 것도 Mika와 비교 테스트하지 않았습니다. 고르기 전에 각 프로젝트를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "API 키 없이도 사용할 수 있습니까?",
            "a": "FAQ에 따르면 ChatGPT, xAI 또는 OpenRouter 계정으로 로그인할 수 있으며 사용량은 그 계정에 반영됩니다."
          },
          {
            "q": "설정에 컴퓨터가 필요합니까?",
            "a": "아닙니다. 페어링은 휴대폰에서 합니다. 무선 디버깅이 없는 기기만 컴퓨터가 필요합니다."
          },
          {
            "q": "한국어를 지원합니까?",
            "a": "README의 인터페이스 언어에 한국어가 포함되고 한국어 README도 있습니다. 내장된 앱 지식은 중국어로 작성되어 있습니다."
          },
          {
            "q": "결제 비밀번호도 입력합니까?",
            "a": "개발자에 따르면 비밀번호, 로그인, 인증 코드는 사용자에게 넘깁니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Mika는 초기 베타를 감수할 수 있는 안드로이드 사용자를 위한, 기능이 넓고 업데이트가 활발한 오픈소스 에이전트입니다. 기본값이 과감하므로 자율 모드를 끄고 중요한 계정은 멀리하며 면책 조항부터 읽으십시오. 작업 성공률은 PromptQuorum이 확인하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Mika 웹사이트](https://mikaphone.com/en/)",
          "[Mika 저장소와 README](https://github.com/wangzan101/Mika)",
          "[자율 모드와 확인 모드](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)",
          "[모델과 로그인](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[면책, 데이터, 개인정보](https://github.com/wangzan101/Mika/blob/main/docs/disclaimer.en.md)",
          "[릴리스](https://github.com/wangzan101/Mika/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PhoneClaw 리뷰](/ko/power-local-llm/phoneclaw-review) — iPhone에서 실행되는 에이전트.",
          "[Phone Harness 리뷰](/ko/power-local-llm/phone-harness-review) — 코딩 에이전트용 휴대폰 제어.",
          "[SeekerClaw 리뷰](/ko/power-local-llm/seekerclaw-review) — 안드로이드 휴대폰에서 실행되는 다른 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Mika 안드로이드 에이전트: 기본값은 묻지 않고 실행",
      "description": "Mika는 휴대폰에서 실행되는 무료 안드로이드 AI 에이전트입니다. 기본값은 확인 없이 실행하므로 사용 전 설정, 모델 선택, 위험 요소를 정리했습니다.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/mika-review",
      "inLanguage": "ko",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mika"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ko/power-local-llm/mika-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "홈",
          "item": "https://www.promptquorum.com/ko"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ko/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mika",
          "item": "https://www.promptquorum.com/ko/power-local-llm/mika-review"
        }
      ]
    }
  },
}
