// Mika Review: on-device Android agent. Slug: mika-review. Sources read 2026-12-25, no hands-on testing: mikaphone.com/en, GitHub README, docs/modes, models, disclaimer, faq, setup-guide, releases.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://mikaphone.com",
    "nugget": {
      "angle": "Working in the background",
      "fact": "The README says Mika works on a hidden background screen, so you keep using your phone as usual.",
      "sourceUrl": "https://github.com/wangzan101/Mika",
      "readDate": "2027-01-01"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika Review: Android AI Agent Working in the Background",
    "seoTitle": "Mika Review: Android AI Agent Working in the Background",
    "intro": "Mika is a free, open-source AI agent for Android that operates apps and websites for you. This review draws on the maker’s own pages and releases.",
    "metaDescription": "Mika review: a free Android AI agent that runs tasks on a hidden background screen while you keep using your phone. Setup and local models.",
    "twitterDescription": "Mika review: a free Android agent that works through your apps in the background, with your own choice of model.",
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
    "leadAnswerBlock": "**Mika is a free Android agent that works through your apps on a hidden background screen, so you can keep using your phone.** It is Apache-2.0 licensed; version 0.1.74 was released on 29 December 2026. Autonomous mode is on by default, so switch it off if you want to confirm payments and calls.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Mika need a cloud model?",
        "answer": "No. Mika ships no model, but you can connect Ollama or LM Studio on your local network, or run llama.cpp on the phone itself, per the [models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md). Cloud providers work too.",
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
        "label": "How to Set Up Mika",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
          "Maintenance: version 0.1.74 was released on 29 December 2026, so no stale-project warning applies.",
          "Model: none included; presets cover many providers, plus Ollama, LM Studio and custom endpoints.",
          "Licence: Apache-2.0; the APK also contains PRoot under GPL-2.0-or-later.",
          "Status: the maker calls it an early public beta, tested mainly on one Android 14 phone."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the project’s repository, documentation and releases."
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
          "Alternatives: [PhoneClaw](/power-local-llm/phoneclaw-review) for iPhone, [Phone Harness](/power-local-llm/phone-harness-review) to drive a phone from a coding agent."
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
            "How to get it": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK"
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
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Mika",
        "content": [
          "**These steps follow the README and [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md).**"
        ],
        "numberedItems": [
          "Download the APK from GitHub Releases and install it.",
          "Open Settings, then Model, and add a provider or local server.",
          "For app control, run the Set up phone control wizard and pair Wireless debugging once.",
          "Run Settings, Phone control, Compatibility self-check.",
          "Turn Autonomous mode off under Settings, Phone control, if you want confirmations ([modes](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md))."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Local servers have presets, per the [models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md).**"
        ],
        "items": [
          "**Ollama:** enter the computer’s address on your Wi-Fi, for example `http://192.168.1.10:11434/v1`.",
          "**LM Studio:** choose Local models and change the prefilled address to your computer.",
          "**llama.cpp on the phone:** load a GGUF model in llama-server at `http://127.0.0.1:8080/v1` and match the context length.",
          "**Requirement:** the model and its chat template must support tool calls."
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
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Order food:** tell it to stop before checkout, as the README example does.",
          "**Research:** compare two phones in a table from web sources.",
          "**Paperwork:** combine receipt photos into one PDF.",
          "**Schedule:** run a daily check of GitHub issues."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Install blocked.** Per the FAQ, Play Protect or Samsung Auto Blocker can stop the APK.",
          "**Wireless debugging off after changing Wi-Fi.** Enable it once and allow the network.",
          "**Locked phone.** On Android 12 with a PIN or password, tasks cannot run while locked; pattern locks cannot be unlocked.",
          "**Payment and password screens.** Screenshots are blocked there, so take over by hand."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the maker there is no Mika server: what you say and what is on screen go only to the model provider you set up.** API keys are stored encrypted on the phone, and memories and conversations stay on the device, though Android backup can carry them to another phone.",
          "With a cloud provider, screen contents and screenshots reach that provider. A model on your own network keeps them there; the app warns when an unencrypted address is outside your LAN."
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
        ]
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
        "content": "Mika is a wide-ranging, actively updated open-source agent for Android users who accept an early beta. Switch Autonomous mode off, keep important accounts away from it and read the disclaimer first."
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
          "[Releases](https://github.com/wangzan101/Mika/releases)",
          "[Models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Release 0.1.74](https://github.com/wangzan101/Mika/releases/latest)"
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
      "headline": "Mika Review: Android AI Agent Working in the Background",
      "description": "Mika review: a free Android AI agent that runs tasks on a hidden background screen while you keep using your phone. Setup and local models.",
      "url": "https://www.promptquorum.com/power-local-llm/mika-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika Review: Android-KI-Agent, der im Hintergrund arbeitet",
    "seoTitle": "Mika Review: Android-KI-Agent, der im Hintergrund arbeitet",
    "intro": "Mika ist ein kostenloser Open-Source-KI-Agent für Android, der Apps und Websites für Sie bedient. Diese Rezension stützt sich auf die Seiten und Releases des Herstellers.",
    "metaDescription": "Mika-Review: ein kostenloser Android-KI-Agent, der Aufgaben auf einem verborgenen Hintergrundbildschirm erledigt, während Sie das Telefon nutzen.",
    "twitterDescription": "Mika: kostenloser Android-Agent, der Apps im Hintergrund bedient, mit einem Modell Ihrer Wahl.",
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
    "leadAnswerBlock": "**Mika ist ein kostenloser Android-Agent, der Ihre Apps auf einem verborgenen Hintergrundbildschirm bedient, sodass Sie das Telefon weiter nutzen können.** Er steht unter Apache 2.0; Version 0.1.74 erschien am 29. Dezember 2026. Der autonome Modus ist ab Werk an; schalten Sie ihn aus, wenn Sie Zahlungen und Anrufe bestätigen wollen.",
    "quickAnswerTop": {
      "de": {
        "question": "Braucht Mika ein Cloud-Modell?",
        "answer": "Nein. Mika bringt kein Modell mit, aber Sie können Ollama oder LM Studio im lokalen Netz anbinden oder laut [Modell-Anleitung](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md) llama.cpp auf dem Telefon selbst betreiben. Cloud-Anbieter gehen auch.",
        "bullets": [
          "Chat, Web und Dateien ab Android 10; Apps bedienen ab Android 12.",
          "Das Hauptmodell muss Tool Calling unterstützen.",
          "Laut Hersteller gibt es keinen Mika-Server; Daten gehen an den von Ihnen eingerichteten Modellanbieter.",
          "Der Hersteller warnt, dass das Bedienen fremder Apps deren Nutzungsbedingungen verletzen kann."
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
        "label": "Mika einrichten",
        "anchor": "setup"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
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
          "Pflege: Version 0.1.74 erschien am 29. Dezember 2026, daher gilt keine Veraltungswarnung.",
          "Modell: keines enthalten; Vorlagen für viele Anbieter sowie Ollama, LM Studio und eigene Endpunkte.",
          "Lizenz: Apache-2.0; das APK enthält außerdem PRoot unter GPL-2.0-or-later.",
          "Stand: Der Anbieter nennt es eine frühe öffentliche Beta, hauptsächlich auf einem Android-14-Telefon getestet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension beruht auf Repository, Dokumentation und Releases des Projekts."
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
          "Alternativen: [PhoneClaw](/de/power-local-llm/phoneclaw-review) für das iPhone, [Phone Harness](/de/power-local-llm/phone-harness-review), um ein Telefon von einem Coding-Agenten steuern zu lassen."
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
            "So bekommen Sie es": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK"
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
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Mika einrichten",
        "content": [
          "**Die Schritte folgen README und [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md).**"
        ],
        "numberedItems": [
          "APK aus den GitHub Releases laden und installieren.",
          "Unter Einstellungen, Modell einen Anbieter oder lokalen Server hinzufügen.",
          "Für die App-Steuerung den Assistenten Set up phone control ausführen und Wireless Debugging einmal koppeln.",
          "Unter Einstellungen, Phone control den Kompatibilitätstest starten.",
          "Dort den autonomen Modus ausschalten, wenn Sie Rückfragen wollen ([Modi](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md))."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Laut [Modell-Anleitung](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md) gibt es Voreinstellungen für lokale Server.**"
        ],
        "items": [
          "**Ollama:** die Adresse des Rechners im WLAN eintragen, etwa `http://192.168.1.10:11434/v1`.",
          "**LM Studio:** Local models wählen und die vorausgefüllte Adresse auf den Rechner ändern.",
          "**llama.cpp auf dem Telefon:** GGUF-Modell in llama-server unter `http://127.0.0.1:8080/v1` laden und die Kontextlänge angleichen.",
          "**Voraussetzung:** Modell und Chat-Template müssen Tool Calls unterstützen."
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
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Essen bestellen:** wie im README-Beispiel ausdrücklich vor der Bezahlung stoppen lassen.",
          "**Recherche:** zwei Telefone anhand von Webquellen in einer Tabelle vergleichen.",
          "**Belege:** Fotos von Quittungen zu einem PDF zusammenfügen.",
          "**Zeitplan:** täglich GitHub-Issues prüfen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Installation blockiert.** Laut FAQ können Play Protect oder Samsung Auto Blocker die APK stoppen.",
          "**Wireless Debugging nach WLAN-Wechsel aus.** Einmal aktivieren und das Netz erlauben.",
          "**Gesperrtes Telefon.** Unter Android 12 mit PIN oder Passwort laufen keine Aufgaben; Muster-Sperren lassen sich nicht entsperren.",
          "**Zahlungs- und Passwortbildschirme.** Dort sind Screenshots gesperrt; selbst übernehmen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Anbieter gibt es keinen Mika-Server: Was Sie sagen und was auf dem Bildschirm steht, geht nur an den eingerichteten Modellanbieter.** API-Schlüssel liegen verschlüsselt auf dem Telefon, Erinnerungen und Unterhaltungen bleiben auf dem Gerät, können aber per Android-Backup auf ein anderes Telefon gelangen.",
          "Bei einem Cloud-Anbieter erreichen Bildschirminhalte und Screenshots diesen Anbieter. Ein Modell im eigenen Netz behält sie dort; liegt eine unverschlüsselte Adresse außerhalb des LAN, warnt die App."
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
        ]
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
        "content": "Mika ist ein breit angelegter, aktiv gepflegter Open-Source-Agent für Android-Nutzer, die eine frühe Beta akzeptieren. Autonomen Modus ausschalten, wichtige Konten fernhalten und zuerst den Haftungshinweis lesen."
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
          "[Releases](https://github.com/wangzan101/Mika/releases)",
          "[Models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Release 0.1.74](https://github.com/wangzan101/Mika/releases/latest)"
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
      "headline": "Mika Review: Android-KI-Agent, der im Hintergrund arbeitet",
      "description": "Mika-Review: ein kostenloser Android-KI-Agent, der Aufgaben auf einem verborgenen Hintergrundbildschirm erledigt, während Sie das Telefon nutzen.",
      "url": "https://www.promptquorum.com/de/power-local-llm/mika-review",
      "inLanguage": "de",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika Review : agent IA Android en arrière-plan",
    "seoTitle": "Mika Review : agent IA Android en arrière-plan",
    "intro": "Mika est un agent IA gratuit et open source pour Android qui pilote des applications et des sites pour vous. Cet avis s'appuie sur les pages et versions publiées par l'éditeur.",
    "metaDescription": "Avis Mika : un agent IA Android gratuit qui exécute des tâches sur un écran caché pendant que vous utilisez le téléphone. Installation et modèles locaux.",
    "twitterDescription": "Mika : agent Android gratuit qui pilote vos applications en arrière-plan, avec le modèle de votre choix.",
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
    "leadAnswerBlock": "**Mika est un agent Android gratuit qui agit dans vos applications sur un écran caché en arrière-plan : vous continuez à utiliser le téléphone.** Il est sous licence Apache 2.0 ; la version 0.1.74 date du 29 décembre 2026. Le mode autonome est activé par défaut : désactivez-le pour confirmer paiements et appels.",
    "quickAnswerTop": {
      "fr": {
        "question": "Mika a-t-il besoin d'un modèle cloud ?",
        "answer": "Non. Aucun modèle n'est fourni, mais vous pouvez relier Ollama ou LM Studio sur votre réseau local, ou lancer llama.cpp sur le téléphone, selon le [guide des modèles](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md). Les services cloud fonctionnent aussi.",
        "bullets": [
          "Discussion, web et fichiers dès Android 10 ; pilotage des applications dès Android 12.",
          "Le modèle principal doit gérer l'appel d'outils.",
          "L'éditeur affirme qu'il n'existe pas de serveur Mika ; les données vont au fournisseur de modèle choisi.",
          "L'éditeur prévient que piloter d'autres applications peut enfreindre leurs conditions d'utilisation."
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
        "label": "Comment installer Mika",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d'utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
          "Maintenance : la version 0.1.74 date du 29 décembre 2026, aucun avertissement d'abandon ne s'applique.",
          "Modèle : aucun n’est inclus ; préréglages pour de nombreux fournisseurs, plus Ollama, LM Studio et points d’accès personnalisés.",
          "Licence : Apache-2.0 ; l’APK contient aussi PRoot sous GPL-2.0-or-later.",
          "Statut : l’éditeur parle d’une bêta publique précoce, testée surtout sur un téléphone sous Android 14."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en pratique : cet avis repose sur le dépôt, la documentation et les versions du projet."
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
          "Alternatives : [PhoneClaw](/fr/power-local-llm/phoneclaw-review) sur iPhone, [Phone Harness](/fr/power-local-llm/phone-harness-review) pour piloter un téléphone depuis un agent de code."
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
            "Comment l’obtenir": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK"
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
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Comment installer Mika",
        "content": [
          "**Ces étapes suivent le README et la [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md).**"
        ],
        "numberedItems": [
          "Téléchargez l'APK depuis les GitHub Releases et installez-le.",
          "Dans Réglages, Modèle, ajoutez un fournisseur ou un serveur local.",
          "Pour piloter les applications, lancez l'assistant Set up phone control et associez le débogage sans fil une fois.",
          "Dans Réglages, Phone control, lancez le test de compatibilité.",
          "Désactivez-y le mode autonome pour être consulté ([modes](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md))."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "content": [
          "**Des préréglages existent pour les serveurs locaux, selon le [guide des modèles](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md).**"
        ],
        "items": [
          "**Ollama :** saisissez l'adresse de l'ordinateur sur le Wi-Fi, par exemple `http://192.168.1.10:11434/v1`.",
          "**LM Studio :** choisissez Local models et remplacez l'adresse préremplie par celle de l'ordinateur.",
          "**llama.cpp sur le téléphone :** chargez un modèle GGUF dans llama-server sur `http://127.0.0.1:8080/v1` et alignez la longueur de contexte.",
          "**Condition :** le modèle et son gabarit de discussion doivent gérer les appels d'outils."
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d'utilisation",
        "items": [
          "**Commander un repas :** demandez-lui de s'arrêter avant le paiement, comme dans l'exemple du README.",
          "**Recherche :** comparer deux téléphones dans un tableau à partir du web.",
          "**Papiers :** réunir des photos de reçus dans un PDF.",
          "**Planification :** vérifier chaque jour des tickets GitHub."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Installation bloquée.** Selon la FAQ, Play Protect ou Samsung Auto Blocker peuvent arrêter l'APK.",
          "**Débogage sans fil coupé après changement de Wi-Fi.** Activez-le une fois et autorisez le réseau.",
          "**Téléphone verrouillé.** Sous Android 12 avec code ou mot de passe, les tâches ne tournent pas ; le schéma ne peut pas être déverrouillé.",
          "**Écrans de paiement et de mot de passe.** Les captures y sont bloquées : reprenez la main."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon l’éditeur, il n’y a pas de serveur Mika : ce que vous dites et ce qui est à l’écran ne part que vers le fournisseur de modèle configuré.** Les clés API sont chiffrées sur le téléphone, souvenirs et conversations restent sur l’appareil, mais la sauvegarde Android peut les transférer vers un autre téléphone.",
          "Avec un fournisseur cloud, le contenu d’écran et les captures lui parviennent. Un modèle sur votre réseau les garde chez vous ; l’application avertit si une adresse non chiffrée sort du réseau local."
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
        ]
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
        "content": "Mika est un agent open source complet et activement mis à jour, pour les utilisateurs Android qui acceptent une bêta précoce. Désactivez le mode autonome, tenez les comptes importants à l'écart et lisez d'abord l'avertissement."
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
          "[Versions publiées](https://github.com/wangzan101/Mika/releases)",
          "[Models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Release 0.1.74](https://github.com/wangzan101/Mika/releases/latest)"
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
      "headline": "Mika Review : agent IA Android en arrière-plan",
      "description": "Avis Mika : un agent IA Android gratuit qui exécute des tâches sur un écran caché pendant que vous utilisez le téléphone. Installation et modèles locaux.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/mika-review",
      "inLanguage": "fr",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika Review: agente de IA para Android en segundo plano",
    "seoTitle": "Mika Review: agente de IA para Android en segundo plano",
    "intro": "Mika es un agente de IA gratuito y de código abierto para Android que maneja apps y webs por ti. Esta reseña se basa en las páginas y versiones publicadas por el desarrollador.",
    "metaDescription": "Reseña de Mika: un agente de IA gratuito para Android que hace tareas en una pantalla oculta mientras usas el teléfono. Instalación y modelos locales.",
    "twitterDescription": "Mika: agente gratuito para Android que maneja tus apps en segundo plano, con el modelo que elijas.",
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
    "leadAnswerBlock": "**Mika es un agente gratuito para Android que trabaja en tus apps en una pantalla oculta, así puedes seguir usando el teléfono.** Tiene licencia Apache 2.0; la versión 0.1.74 salió el 29 de diciembre de 2026. El modo autónomo viene activado: desactívalo si quieres confirmar pagos y llamadas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Necesita Mika un modelo en la nube?",
        "answer": "No. No incluye ningún modelo, pero puedes conectar Ollama o LM Studio en tu red local, o ejecutar llama.cpp en el propio teléfono, según la [guía de modelos](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md). También admite proveedores en la nube.",
        "bullets": [
          "Chat, web y archivos desde Android 10; manejar apps requiere Android 12 o posterior.",
          "El modelo principal debe admitir llamadas a herramientas.",
          "El desarrollador dice que no hay servidor de Mika; los datos van al proveedor de modelo que configures.",
          "El desarrollador advierte que manejar otras apps así puede incumplir sus condiciones de uso."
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
        "label": "Cómo instalar Mika",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
          "Mantenimiento: la versión 0.1.74 salió el 29 de diciembre de 2026, así que no se aplica aviso de abandono.",
          "Modelo: no incluye ninguno; hay ajustes para muchos proveedores, además de Ollama, LM Studio y direcciones propias.",
          "Licencia: Apache-2.0; el APK también incluye PRoot bajo GPL-2.0-or-later.",
          "Estado: el creador lo llama beta pública temprana, probada sobre todo en un teléfono con Android 14."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado de forma práctica: esta reseña se basa en el repositorio, la documentación y las versiones del proyecto."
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
          "Alternativas: [PhoneClaw](/es/power-local-llm/phoneclaw-review) para iPhone, [Phone Harness](/es/power-local-llm/phone-harness-review) para manejar un teléfono desde un agente de programación."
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
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK"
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
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Mika",
        "content": [
          "**Los pasos siguen el README y las [preguntas frecuentes](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md).**"
        ],
        "numberedItems": [
          "Descarga el APK de GitHub Releases e instálalo.",
          "En Ajustes, Modelo, añade un proveedor o un servidor local.",
          "Para controlar apps, ejecuta el asistente Set up phone control y vincula la depuración inalámbrica una vez.",
          "En Ajustes, Phone control, ejecuta la autocomprobación de compatibilidad.",
          "Desactiva allí el modo autónomo si quieres confirmaciones ([modos](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md))."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "content": [
          "**Hay preajustes para servidores locales, según la [guía de modelos](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md).**"
        ],
        "items": [
          "**Ollama:** escribe la dirección del ordenador en tu Wi-Fi, por ejemplo `http://192.168.1.10:11434/v1`.",
          "**LM Studio:** elige Local models y cambia la dirección predefinida por la del ordenador.",
          "**llama.cpp en el teléfono:** carga un modelo GGUF en llama-server en `http://127.0.0.1:8080/v1` e iguala la longitud de contexto.",
          "**Requisito:** el modelo y su plantilla de chat deben admitir llamadas a herramientas."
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
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Pedir comida:** pídele que pare antes del pago, como en el ejemplo del README.",
          "**Investigación:** compara dos teléfonos en una tabla con fuentes web.",
          "**Papeleo:** une fotos de recibos en un PDF.",
          "**Programación:** revisa a diario incidencias de GitHub."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Instalación bloqueada.** Según las preguntas frecuentes, Play Protect o Samsung Auto Blocker pueden frenar el APK.",
          "**Depuración inalámbrica apagada al cambiar de Wi-Fi.** Actívala una vez y permite la red.",
          "**Teléfono bloqueado.** En Android 12 con PIN o contraseña no se ejecutan tareas; el patrón no se puede desbloquear.",
          "**Pantallas de pago y contraseña.** Las capturas están bloqueadas; toma el control."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el creador no hay servidor de Mika: lo que dices y lo que aparece en pantalla solo va al proveedor de modelo configurado.** Las claves se guardan cifradas en el teléfono, y recuerdos y conversaciones se quedan en el dispositivo, aunque la copia de Android puede llevarlos a otro teléfono.",
          "Con un proveedor en la nube, el contenido de pantalla y las capturas le llegan. Un modelo en tu red los mantiene ahí; la app avisa si una dirección sin cifrar está fuera de la red local."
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
        ]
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
        "content": "Mika es un agente de código abierto amplio y actualizado con frecuencia para usuarios de Android que aceptan una beta temprana. Desactiva el modo autónomo, aparta las cuentas importantes y lee antes el descargo."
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
          "[Versiones publicadas](https://github.com/wangzan101/Mika/releases)",
          "[Models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Release 0.1.74](https://github.com/wangzan101/Mika/releases/latest)"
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
      "headline": "Mika Review: agente de IA para Android en segundo plano",
      "description": "Reseña de Mika: un agente de IA gratuito para Android que hace tareas en una pantalla oculta mientras usas el teléfono. Instalación y modelos locales.",
      "url": "https://www.promptquorum.com/es/power-local-llm/mika-review",
      "inLanguage": "es",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika Review: agente de IA Android que age em segundo plano",
    "seoTitle": "Mika Review: agente de IA Android que age em segundo plano",
    "intro": "O Mika é um agente de IA gratuito e de código aberto para Android que opera apps e sites por você. Esta análise se baseia nas páginas e versões publicadas pelo desenvolvedor.",
    "metaDescription": "Análise do Mika: um agente de IA gratuito para Android que faz tarefas numa tela oculta enquanto você usa o celular. Instalação e modelos locais.",
    "twitterDescription": "Mika: agente gratuito para Android que opera seus apps em segundo plano, com o modelo que você escolher.",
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
    "leadAnswerBlock": "**O Mika é um agente gratuito para Android que trabalha nos seus apps numa tela oculta em segundo plano, então você continua usando o celular.** Tem licença Apache 2.0; a versão 0.1.74 saiu em 29 de dezembro de 2026. O modo autônomo vem ligado: desligue-o para confirmar pagamentos e ligações.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Mika precisa de um modelo na nuvem?",
        "answer": "Não. Ele não traz modelo, mas você pode conectar Ollama ou LM Studio na rede local, ou rodar llama.cpp no próprio celular, segundo o [guia de modelos](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md). Provedores na nuvem também funcionam.",
        "bullets": [
          "Chat, web e arquivos a partir do Android 10; operar apps exige Android 12 ou mais recente.",
          "O modelo principal precisa suportar chamadas de ferramentas.",
          "O desenvolvedor diz que não há servidor do Mika; os dados vão ao provedor de modelo configurado.",
          "O desenvolvedor avisa que operar outros apps assim pode violar os termos deles."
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
        "label": "Como instalar o Mika",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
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
          "Manutenção: a versão 0.1.74 saiu em 29 de dezembro de 2026, então não há aviso de abandono.",
          "Modelo: nenhum incluído; há predefinições para muitos provedores, além de Ollama, LM Studio e endereços próprios.",
          "Licença: Apache-2.0; o APK também traz o PRoot sob GPL-2.0-or-later.",
          "Situação: o desenvolvedor o chama de beta pública inicial, testada principalmente em um celular com Android 14."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste prático: esta análise se baseia no repositório, na documentação e nas versões do projeto."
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
          "Alternativas: [PhoneClaw](/pt/power-local-llm/phoneclaw-review) para iPhone, [Phone Harness](/pt/power-local-llm/phone-harness-review) para operar um celular por um agente de código."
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
            "Como obter": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK"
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
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Mika",
        "content": [
          "**Os passos seguem o README e o [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md).**"
        ],
        "numberedItems": [
          "Baixe o APK no GitHub Releases e instale.",
          "Em Configurações, Modelo, adicione um provedor ou servidor local.",
          "Para controlar apps, rode o assistente Set up phone control e emparelhe a depuração por Wi-Fi uma vez.",
          "Em Configurações, Phone control, rode o autoteste de compatibilidade.",
          "Ali, desligue o modo autônomo se quiser confirmações ([modos](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md))."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "content": [
          "**Há predefinições para servidores locais, segundo o [guia de modelos](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md).**"
        ],
        "items": [
          "**Ollama:** informe o endereço do computador no Wi-Fi, por exemplo `http://192.168.1.10:11434/v1`.",
          "**LM Studio:** escolha Local models e troque o endereço preenchido pelo do computador.",
          "**llama.cpp no celular:** carregue um modelo GGUF no llama-server em `http://127.0.0.1:8080/v1` e iguale o tamanho de contexto.",
          "**Requisito:** o modelo e o template de chat precisam suportar chamadas de ferramentas."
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Pedir comida:** peça para parar antes do pagamento, como no exemplo do README.",
          "**Pesquisa:** compare dois celulares em uma tabela com fontes da web.",
          "**Papelada:** junte fotos de recibos em um PDF.",
          "**Agendamento:** verifique diariamente issues do GitHub."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Instalação bloqueada.** Segundo o FAQ, Play Protect ou Samsung Auto Blocker podem barrar o APK.",
          "**Depuração por Wi-Fi desligada ao trocar de rede.** Ative uma vez e permita a rede.",
          "**Celular bloqueado.** No Android 12 com PIN ou senha, as tarefas não rodam; o padrão não pode ser desbloqueado.",
          "**Telas de pagamento e senha.** As capturas são bloqueadas; assuma o controle."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o desenvolvedor, não há servidor do Mika: o que você diz e o que está na tela só vai para o provedor de modelo configurado.** As chaves ficam criptografadas no celular, e memórias e conversas ficam no aparelho, mas o backup do Android pode levá-las para outro celular.",
          "Com um provedor na nuvem, o conteúdo da tela e as capturas chegam até ele. Um modelo na sua rede os mantém ali; o app avisa quando um endereço sem criptografia está fora da rede local."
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
        ]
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
        "content": "O Mika é um agente de código aberto abrangente e atualizado com frequência para usuários de Android que aceitam um beta inicial. Desligue o modo autônomo, deixe contas importantes fora e leia antes o aviso legal."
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
          "[Versões publicadas](https://github.com/wangzan101/Mika/releases)",
          "[Models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Release 0.1.74](https://github.com/wangzan101/Mika/releases/latest)"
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
      "headline": "Mika Review: agente de IA Android que age em segundo plano",
      "description": "Análise do Mika: um agente de IA gratuito para Android que faz tarefas numa tela oculta enquanto você usa o celular. Instalação e modelos locais.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/mika-review",
      "inLanguage": "pt-BR",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika レビュー：裏で動くAndroid向けAIエージェント",
    "seoTitle": "Mika レビュー：裏で動くAndroid向けAIエージェント",
    "intro": "Mikaはアプリやウェブサイトを代わりに操作する、無料オープンソースのAndroid向けAIエージェントです。本レビューは開発者の公開ページとリリースに基づきます。",
    "metaDescription": "Mikaのレビュー。スマホを使い続けながら、隠れた背景画面で作業を進める無料のAndroid向けAIエージェント。導入手順、ローカルモデル、必要条件。",
    "twitterDescription": "Mika：アプリを裏で操作する無料のAndroidエージェント。モデルは自由に選べます。",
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
    "leadAnswerBlock": "**Mikaは隠れた背景画面でアプリを操作する無料のAndroidエージェントで、その間もスマホを使い続けられます。** ライセンスはApache 2.0、0.1.74は2026年12月29日公開です。自律モードは初期状態でオンなので、支払いや通話を確認したい場合はオフにしてください。",
    "quickAnswerTop": {
      "ja": {
        "question": "Mikaにクラウドモデルは必要？",
        "answer": "いいえ。モデルは同梱されませんが、[モデルガイド](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)によれば同じネットワークのOllamaやLM Studioに接続するか、スマホ上でllama.cppを動かせます。クラウドも使えます。",
        "bullets": [
          "チャット、ウェブ、ファイルはAndroid 10以降。アプリ操作はAndroid 12以降。",
          "メインのモデルはツール呼び出し対応が必要です。",
          "開発者によればMikaのサーバーはなく、データは設定したモデル提供者に送られます。",
          "他のアプリをこう操作すると利用規約に反する場合があると開発者は注意しています。"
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
        "label": "Mikaの導入方法",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデルへの対応",
        "anchor": "local-models"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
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
          "保守状況：0.1.74は2026年12月29日公開のため、更新停止の警告は該当しません。",
          "モデル：同梱なし。多数のプロバイダーに加え、Ollama・LM Studio・独自の接続先を使えます。",
          "ライセンス：Apache-2.0。APKにはGPL-2.0-or-laterのPRootも含まれます。",
          "状況：開発者は初期の公開ベータ版とし、主にAndroid 14端末1台で確認しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機テストはしていません。本レビューはプロジェクトのリポジトリ、ドキュメント、リリースに基づきます。"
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
          "代替候補：iPhoneなら[PhoneClaw](/ja/power-local-llm/phoneclaw-review)、コーディングエージェントからスマホを操作するなら[Phone Harness](/ja/power-local-llm/phone-harness-review)。"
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
            "入手方法": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK"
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
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Mikaの導入方法",
        "content": [
          "**READMEと[FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md)に沿った手順です。**"
        ],
        "numberedItems": [
          "GitHub ReleasesからAPKを入手してインストールする。",
          "設定の「モデル」でプロバイダーかローカルサーバーを追加する。",
          "アプリ操作にはSet up phone controlのウィザードを実行し、ワイヤレスデバッグを一度ペアリングする。",
          "設定のPhone controlで互換性セルフチェックを実行する。",
          "確認を求めてほしい場合は同じ画面で自律モードをオフにする（[モード](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)）。"
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルへの対応",
        "content": [
          "**[モデルガイド](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)によれば、ローカルサーバー用のプリセットがあります。**"
        ],
        "items": [
          "**Ollama：** 同じWi-FiのPCのアドレスを入力。例：`http://192.168.1.10:11434/v1`。",
          "**LM Studio：** Local modelsを選び、初期入力のアドレスをPCのものに変える。",
          "**スマホ上のllama.cpp：** `http://127.0.0.1:8080/v1`のllama-serverにGGUFモデルを読み込み、コンテキスト長を合わせる。",
          "**条件：** モデルとチャットテンプレートがツール呼び出しに対応していること。"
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
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**料理の注文：** READMEの例のように、支払い前に止まるよう指示します。",
          "**調査：** ウェブ情報から2台のスマホを表で比較。",
          "**書類：** レシート写真を1つのPDFにまとめる。",
          "**定期実行：** GitHubのIssueを毎日確認。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**インストールがブロックされる。** FAQによればPlayプロテクトやSamsungのAuto BlockerがAPKを止めることがあります。",
          "**Wi-Fi変更後にワイヤレスデバッグが切れる。** 一度有効にしてネットワークを許可します。",
          "**ロック中の端末。** PINやパスワード設定のAndroid 12では実行できず、パターンロックは解除できません。",
          "**支払い・パスワード画面。** スクリーンショットが禁止されるため手動で引き継ぎます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者によるとMikaのサーバーはなく、発言や画面内容は設定したモデル提供元にだけ送られます。** APIキーは端末内で暗号化され、記憶や会話は端末に残りますが、Androidのバックアップで別の端末へ移ることがあります。",
          "クラウドのモデルを使うと、画面内容やスクリーンショットがその事業者に届きます。自分のネットワーク内のモデルなら外に出ません。暗号化されていないLAN外の接続先には警告が出ます。"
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
        ]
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
        "content": "Mikaは機能が幅広く更新も活発なオープンソースエージェントで、初期ベータを受け入れられるAndroidユーザー向けです。自律モードを切り、重要なアカウントは避け、先に免責事項を読みましょう。"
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
          "[リリース一覧](https://github.com/wangzan101/Mika/releases)",
          "[Models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Release 0.1.74](https://github.com/wangzan101/Mika/releases/latest)"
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
      "headline": "Mika レビュー：裏で動くAndroid向けAIエージェント",
      "description": "Mikaのレビュー。スマホを使い続けながら、隠れた背景画面で作業を進める無料のAndroid向けAIエージェント。導入手順、ローカルモデル、必要条件。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/mika-review",
      "inLanguage": "ja",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika 评测：在后台运行的 Android AI 智能体",
    "seoTitle": "Mika 评测：在后台运行的 Android AI 智能体",
    "intro": "Mika 是一款免费开源的 Android AI 智能体，可代你操作应用和网站。本评测依据开发者公开的页面和版本发布。",
    "metaDescription": "Mika 评测：一款免费的 Android AI 智能体，在隐藏的后台屏幕上执行任务，你可以照常使用手机。含安装步骤、本地模型和系统要求。",
    "twitterDescription": "Mika：免费的 Android 智能体，在后台操作应用，模型自选。",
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
    "leadAnswerBlock": "**Mika 是免费的 Android 智能体，在隐藏的后台屏幕上操作应用，你可以照常使用手机。** 采用 Apache 2.0 许可，0.1.74 版发布于 2026 年 12 月 29 日。自主模式默认开启，如需在付款和通话前确认，请将其关闭。",
    "quickAnswerTop": {
      "zh": {
        "question": "Mika 需要云端模型吗？",
        "answer": "不需要。它不自带模型，但据[模型指南](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)，可连接局域网中的 Ollama 或 LM Studio，或直接在手机上运行 llama.cpp，也支持云端服务商。",
        "bullets": [
          "聊天、网页和文件需 Android 10 起；操作应用需 Android 12 及以上。",
          "主模型必须支持工具调用。",
          "开发者称没有 Mika 服务器，数据只发给你设置的模型服务商。",
          "开发者提醒，以此方式操作其他应用可能违反其服务条款。"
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
        "label": "如何安装 Mika",
        "anchor": "setup"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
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
          "维护情况：0.1.74 版发布于 2026 年 12 月 29 日，无需停更提醒。",
          "模型：不内置；提供多家服务商预设，也支持 Ollama、LM Studio 和自定义接口。",
          "许可证：Apache-2.0；APK 中还包含 GPL-2.0-or-later 的 PRoot。",
          "阶段：开发者称其为早期公开测试版，主要在一台 Android 14 手机上测试过。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实机测试：本评测依据项目仓库、文档和版本发布。"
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
          "替代选择：iPhone 可看 [PhoneClaw](/zh/power-local-llm/phoneclaw-review)，让编程智能体操控手机可看 [Phone Harness](/zh/power-local-llm/phone-harness-review)。"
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
            "获取方式": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK"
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
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Mika",
        "content": [
          "**步骤依据 README 和[常见问题](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md)。**"
        ],
        "numberedItems": [
          "从 GitHub Releases 下载 APK 并安装。",
          "在设置的“模型”中添加服务商或本地服务器。",
          "要操作应用，运行 Set up phone control 向导并配对一次无线调试。",
          "在设置的 Phone control 中运行兼容性自检。",
          "如需确认提示，在此关闭自主模式（[模式说明](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md)）。"
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**据[模型指南](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)，本地服务器有预设。**"
        ],
        "items": [
          "**Ollama：** 填写同一 Wi-Fi 下电脑的地址，例如 `http://192.168.1.10:11434/v1`。",
          "**LM Studio：** 选择 Local models，把预填地址改为电脑地址。",
          "**手机上的 llama.cpp：** 在 `http://127.0.0.1:8080/v1` 的 llama-server 中加载 GGUF 模型，并使上下文长度一致。",
          "**要求：** 模型及其聊天模板需支持工具调用。"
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
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**点外卖：** 像 README 示例那样，要求它在结账前停下。",
          "**调研：** 根据网页资料把两款手机做成对比表。",
          "**文件：** 将收据照片合并为一个 PDF。",
          "**定时任务：** 每天检查 GitHub Issue。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**安装被拦截。** 常见问题称 Play 保护机制或三星 Auto Blocker 可能阻止 APK。",
          "**换 Wi-Fi 后无线调试关闭。** 手动开启一次并允许该网络。",
          "**锁屏状态。** 设有 PIN 或密码的 Android 12 无法在锁屏时执行任务；图案锁无法自动解锁。",
          "**支付和密码界面。** 此处禁止截屏，需手动接管。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发者称没有 Mika 服务器：你说的话和屏幕内容只发给你配置的模型服务商。** API 密钥在手机上加密保存，记忆和对话留在设备上，但 Android 备份可能把它们带到另一台手机。",
          "使用云端服务商时，屏幕内容和截图会传给对方。使用自己网络内的模型则不外传；若未加密地址在局域网之外，应用会给出提示。"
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
        ]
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
        "content": "Mika 功能广、更新活跃，适合能接受早期测试版的 Android 用户。请关闭自主模式，避免让它接触重要账户，并先阅读免责声明。"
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
          "[版本发布](https://github.com/wangzan101/Mika/releases)",
          "[Models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Release 0.1.74](https://github.com/wangzan101/Mika/releases/latest)"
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
      "headline": "Mika 评测：在后台运行的 Android AI 智能体",
      "description": "Mika 评测：一款免费的 Android AI 智能体，在隐藏的后台屏幕上执行任务，你可以照常使用手机。含安装步骤、本地模型和系统要求。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/mika-review",
      "inLanguage": "zh",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika مراجعة: وكيل ذكاء اصطناعي لأندرويد يعمل في الخلفية",
    "seoTitle": "Mika مراجعة: وكيل ذكاء اصطناعي لأندرويد يعمل في الخلفية",
    "intro": "Mika وكيل ذكاء اصطناعي مجاني مفتوح المصدر لأندرويد يشغّل التطبيقات والمواقع نيابةً عنك. تستند هذه المراجعة إلى صفحات المطوّر وإصداراته.",
    "metaDescription": "مراجعة Mika: وكيل مجاني لأندرويد ينفذ المهام على شاشة خلفية مخفية بينما تستخدم هاتفك. التثبيت والنماذج المحلية والمتطلبات.",
    "twitterDescription": "Mika: وكيل مجاني لأندرويد يشغّل تطبيقاتك في الخلفية بالنموذج الذي تختاره.",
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
    "leadAnswerBlock": "**Mika وكيل مجاني لأندرويد يعمل داخل تطبيقاتك على شاشة خلفية مخفية، فتواصل استخدام هاتفك.** رخصته Apache 2.0، وصدر الإصدار 0.1.74 في 29 ديسمبر 2026. الوضع المستقل مفعّل افتراضياً، فأوقفه إن أردت تأكيد المدفوعات والمكالمات.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحتاج Mika إلى نموذج سحابي؟",
        "answer": "لا. لا يأتي بنموذج، لكن يمكنك ربط Ollama أو LM Studio على شبكتك المحلية أو تشغيل llama.cpp على الهاتف نفسه وفق [دليل النماذج](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md). كما يعمل مع المزوّدين السحابيين.",
        "bullets": [
          "المحادثة والويب والملفات من أندرويد 10، وتشغيل التطبيقات من أندرويد 12.",
          "يجب أن يدعم النموذج الرئيسي استدعاء الأدوات.",
          "يقول المطوّر إنه لا يوجد خادم Mika، وتذهب البيانات إلى مزوّد النموذج الذي تضبطه.",
          "يحذّر المطوّر من أن تشغيل تطبيقات أخرى بهذه الطريقة قد يخالف شروطها."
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
        "label": "كيفية تثبيت Mika",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
          "الصيانة: صدر الإصدار 0.1.74 في 29 ديسمبر 2026، فلا ينطبق تحذير التوقف.",
          "النموذج: لا يتضمن أي نموذج؛ توجد إعدادات جاهزة لمزوّدين كثيرين إضافةً إلى Ollama وLM Studio ونقاط اتصال مخصصة.",
          "الترخيص: Apache-2.0، وتتضمن حزمة APK أيضاً PRoot برخصة GPL-2.0-or-later.",
          "الحالة: يصفه المطوّر بأنه نسخة تجريبية عامة مبكرة، اختُبرت أساساً على هاتف أندرويد 14 واحد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يُختبر عملياً: تستند هذه المراجعة إلى مستودع المشروع وتوثيقه وإصداراته."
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
          "البدائل: [PhoneClaw](/ar/power-local-llm/phoneclaw-review) على آيفون، و[Phone Harness](/ar/power-local-llm/phone-harness-review) للتحكم بالهاتف من وكيل برمجة."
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
            "طريقة الحصول عليه": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK"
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
        ]
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت Mika",
        "content": [
          "**تتبع الخطوات ملف README و[الأسئلة الشائعة](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md).**"
        ],
        "numberedItems": [
          "نزّل ملف APK من GitHub Releases وثبّته.",
          "من الإعدادات ثم النموذج أضف مزوّداً أو خادماً محلياً.",
          "للتحكم بالتطبيقات شغّل معالج Set up phone control واقرن تصحيح الأخطاء اللاسلكي مرة واحدة.",
          "من الإعدادات ثم Phone control شغّل فحص التوافق.",
          "أوقف الوضع المستقل من المكان نفسه إن أردت التأكيدات ([الأوضاع](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md))."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**توجد إعدادات جاهزة للخوادم المحلية وفق [دليل النماذج](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md).**"
        ],
        "items": [
          "**Ollama:** أدخل عنوان الحاسوب على شبكة Wi-Fi مثل `http://192.168.1.10:11434/v1`.",
          "**LM Studio:** اختر Local models وغيّر العنوان المعبأ إلى عنوان الحاسوب.",
          "**llama.cpp على الهاتف:** حمّل نموذج GGUF في llama-server على `http://127.0.0.1:8080/v1` ووحّد طول السياق.",
          "**الشرط:** أن يدعم النموذج وقالب المحادثة استدعاء الأدوات."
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
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**طلب طعام:** اطلب منه التوقف قبل الدفع كما في مثال README.",
          "**بحث:** قارن هاتفين في جدول من مصادر الويب.",
          "**أوراق:** اجمع صور الإيصالات في ملف PDF.",
          "**جدولة:** فحص يومي لمشكلات GitHub."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**حظر التثبيت.** وفق الأسئلة الشائعة قد يوقف Play Protect أو Samsung Auto Blocker الملف.",
          "**توقف التصحيح اللاسلكي بعد تغيير الشبكة.** فعّله مرة واسمح للشبكة.",
          "**الهاتف المقفل.** على أندرويد 12 برمز أو كلمة مرور لا تعمل المهام، ولا يمكن فتح قفل النمط.",
          "**شاشات الدفع وكلمة المرور.** لقطات الشاشة محظورة فيها، فتولَّ الأمر يدوياً."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المطوّر إنه لا يوجد خادم لـ Mika: ما تقوله وما يظهر على الشاشة يذهب فقط إلى المزوّد الذي ضبطته.** تُحفظ مفاتيح API مشفّرة على الهاتف، وتبقى الذكريات والمحادثات على الجهاز، لكن النسخ الاحتياطي في أندرويد قد ينقلها إلى هاتف آخر.",
          "مع مزوّد سحابي يصله محتوى الشاشة ولقطاتها. أما النموذج داخل شبكتك فيبقيها لديك، وينبهك التطبيق إذا كان العنوان غير المشفّر خارج الشبكة المحلية."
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
        ]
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
        "content": "Mika وكيل مفتوح المصدر واسع الإمكانات ونشط التحديث لمستخدمي أندرويد الذين يقبلون نسخة تجريبية مبكرة. أوقف الوضع المستقل وأبعد الحسابات المهمة واقرأ إخلاء المسؤولية أولاً."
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
          "[الإصدارات](https://github.com/wangzan101/Mika/releases)",
          "[Models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Release 0.1.74](https://github.com/wangzan101/Mika/releases/latest)"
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
      "headline": "Mika مراجعة: وكيل ذكاء اصطناعي لأندرويد يعمل في الخلفية",
      "description": "مراجعة Mika: وكيل مجاني لأندرويد ينفذ المهام على شاشة خلفية مخفية بينما تستخدم هاتفك. التثبيت والنماذج المحلية والمتطلبات.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/mika-review",
      "inLanguage": "ar",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Mika 리뷰: 백그라운드에서 일하는 안드로이드 AI 에이전트",
    "seoTitle": "Mika 리뷰: 백그라운드에서 일하는 안드로이드 AI 에이전트",
    "intro": "Mika는 앱과 웹사이트를 대신 조작하는 무료 오픈소스 안드로이드 AI 에이전트입니다. 이 리뷰는 개발자의 공개 페이지와 릴리스를 바탕으로 합니다.",
    "metaDescription": "Mika 리뷰: 휴대폰을 계속 쓰는 동안 숨은 배경 화면에서 작업하는 무료 안드로이드 AI 에이전트. 설치, 로컬 모델, 요구 사항.",
    "twitterDescription": "Mika: 앱을 백그라운드에서 조작하는 무료 안드로이드 에이전트. 모델은 직접 고릅니다.",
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
    "leadAnswerBlock": "**Mika는 숨은 배경 화면에서 앱을 조작하는 무료 안드로이드 에이전트라서, 그동안 휴대폰을 계속 쓸 수 있습니다.** Apache 2.0 라이선스이며 0.1.74는 2026년 12월 29일에 출시됐습니다. 자율 모드가 기본으로 켜져 있으니 결제와 통화를 확인하려면 끄세요.",
    "quickAnswerTop": {
      "ko": {
        "question": "Mika에 클라우드 모델이 필요한가요?",
        "answer": "아니요. 모델은 포함되지 않지만, [모델 안내서](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)에 따르면 같은 네트워크의 Ollama나 LM Studio에 연결하거나 휴대폰에서 llama.cpp를 돌릴 수 있습니다. 클라우드 제공업체도 쓸 수 있습니다.",
        "bullets": [
          "채팅, 웹, 파일은 안드로이드 10부터, 앱 조작은 12 이상이 필요합니다.",
          "주 모델은 도구 호출을 지원해야 합니다.",
          "개발자에 따르면 Mika 서버는 없고 데이터는 설정한 모델 제공업체로 갑니다.",
          "개발자는 이런 방식의 타 앱 조작이 이용 약관을 어길 수 있다고 알립니다."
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
        "label": "Mika 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사양",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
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
          "유지보수: 0.1.74가 2026년 12월 29일에 출시되어 업데이트 중단 경고는 해당하지 않습니다.",
          "모델: 포함되지 않으며 여러 제공업체 설정과 Ollama, LM Studio, 사용자 지정 엔드포인트를 지원합니다.",
          "라이선스: Apache-2.0이며 APK에는 GPL-2.0-or-later의 PRoot도 포함됩니다.",
          "상태: 개발자는 초기 공개 베타라고 밝히며 주로 Android 14 기기 한 대에서 시험했다고 합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 사용해 보고 쓴 글이 아닙니다. 프로젝트 저장소, 문서, 릴리스를 바탕으로 합니다."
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
          "대안: iPhone은 [PhoneClaw](/ko/power-local-llm/phoneclaw-review), 코딩 에이전트로 휴대폰을 조작하려면 [Phone Harness](/ko/power-local-llm/phone-harness-review)를 보십시오."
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
            "받는 방법": "[GitHub Releases](https://github.com/wangzan101/Mika/releases/latest), APK"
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
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Mika 설치 방법",
        "content": [
          "**README와 [FAQ](https://github.com/wangzan101/Mika/blob/main/docs/faq.en.md)를 따른 순서입니다.**"
        ],
        "numberedItems": [
          "GitHub Releases에서 APK를 받아 설치합니다.",
          "설정의 모델에서 제공업체나 로컬 서버를 추가합니다.",
          "앱 조작에는 Set up phone control 마법사를 실행해 무선 디버깅을 한 번 페어링합니다.",
          "설정의 Phone control에서 호환성 자가 점검을 실행합니다.",
          "확인 요청을 원하면 같은 곳에서 자율 모드를 끕니다([모드](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md))."
        ]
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
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**[모델 안내서](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)에 따르면 로컬 서버용 프리셋이 있습니다.**"
        ],
        "items": [
          "**Ollama:** 같은 Wi-Fi의 컴퓨터 주소를 입력합니다. 예: `http://192.168.1.10:11434/v1`.",
          "**LM Studio:** Local models를 고르고 미리 채워진 주소를 컴퓨터 주소로 바꿉니다.",
          "**휴대폰의 llama.cpp:** `http://127.0.0.1:8080/v1`의 llama-server에 GGUF 모델을 올리고 컨텍스트 길이를 맞춥니다.",
          "**조건:** 모델과 채팅 템플릿이 도구 호출을 지원해야 합니다."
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
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**음식 주문:** README 예시처럼 결제 전에 멈추라고 지시합니다.",
          "**조사:** 웹 자료로 휴대폰 두 대를 표로 비교.",
          "**서류:** 영수증 사진을 PDF 하나로 묶기.",
          "**예약 작업:** GitHub 이슈를 매일 확인."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**설치 차단.** FAQ에 따르면 Play 프로텍트나 삼성 Auto Blocker가 APK를 막을 수 있습니다.",
          "**Wi-Fi 변경 후 무선 디버깅 꺼짐.** 한 번 켜고 네트워크를 허용합니다.",
          "**잠긴 휴대폰.** PIN이나 비밀번호가 있는 안드로이드 12에서는 작업이 안 되고 패턴 잠금은 해제할 수 없습니다.",
          "**결제·비밀번호 화면.** 스크린샷이 차단되므로 직접 넘겨받습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발자에 따르면 Mika 서버는 없으며, 말한 내용과 화면 내용은 설정한 모델 제공업체에만 전송됩니다.** API 키는 휴대폰에 암호화되어 저장되고 메모리와 대화는 기기에 남지만, 안드로이드 백업을 통해 다른 휴대폰으로 옮겨질 수 있습니다.",
          "클라우드 제공업체를 쓰면 화면 내용과 스크린샷이 그쪽에 전달됩니다. 자체 네트워크의 모델은 내부에 머물며, 암호화되지 않은 주소가 LAN 밖이면 앱이 경고합니다."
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
        ]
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
        "content": "Mika는 기능이 폭넓고 업데이트가 활발한 오픈소스 에이전트로, 초기 베타를 감수할 안드로이드 사용자에게 맞습니다. 자율 모드를 끄고 중요한 계정은 멀리하며 면책 고지를 먼저 읽으세요."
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
          "[릴리스](https://github.com/wangzan101/Mika/releases)",
          "[Models guide](https://github.com/wangzan101/Mika/blob/main/docs/models.en.md)",
          "[Release 0.1.74](https://github.com/wangzan101/Mika/releases/latest)"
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
      "headline": "Mika 리뷰: 백그라운드에서 일하는 안드로이드 AI 에이전트",
      "description": "Mika 리뷰: 휴대폰을 계속 쓰는 동안 숨은 배경 화면에서 작업하는 무료 안드로이드 AI 에이전트. 설치, 로컬 모델, 요구 사항.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/mika-review",
      "inLanguage": "ko",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
  }
}
