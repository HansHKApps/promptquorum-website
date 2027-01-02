// Voik Review: voice agent for the Mac that works with local Ollama models
// Slug: voik-review
// Sources read 2027-01-01: voik.app (home, windows, press, privacy, terms), github.com/tenlyra-ai/voik releases, docs.ollama.com/context-length, maker email.
// Closed source. Not hands-on tested, no network capture. Fact file: docs/name-search-facts/voik.md. Maker comment added 2027-01-01 (Ilya Ryabov). Founder-reviewed 2027-01-01.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://voik.app",
    "nugget": {
      "angle": "runs on the user's own Ollama model and asks Ollama for more context than its low-memory default",
      "fact": "voik.app says Voik works with Ollama or a compatible local program and asks Ollama for up to 32k tokens of context.",
      "sourceUrl": "https://voik.app/",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Overview & Reference",
    "title": "Voik Review: Mac Voice Agent That Runs on Your Own Ollama Model",
    "seoTitle": "Voik Review: Mac Voice Agent for Your Own Ollama Model",
    "intro": "Voik is a voice assistant that works in the apps on your Mac: you say what you want and it opens, clicks and types. It runs with an included Claude plan, with your own cloud key, or with a local model through Ollama or a compatible program. It is closed-source software for macOS 14 or later on Apple silicon, with a Windows beta. This review covers the model setup, the data flow, the price and the limits.",
    "metaDescription": "Voik opens apps, clicks and types by voice on a Mac, with a local Ollama model or your own cloud key. Price, data flow, safety checks and limits.",
    "twitterDescription": "Voik review: a closed-source Mac voice agent that works with local Ollama models. Sources checked, not hands-on tested.",
    "audience": "Mac users on Apple silicon who want to operate apps by voice, possibly with a local model, and who need to know what leaves the computer and what it costs.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voik review",
    "targetKeywords": [
      "voik review",
      "voik mac voice agent",
      "voik ollama",
      "voik price",
      "voik privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Voik is a closed-source voice agent for macOS 14 or later on Apple silicon that opens apps, clicks and types when you ask, and it can use a local model through Ollama.** According to the maker, with a local model the request and screen content stay on your computer; with a cloud key or a Voik plan they go to an AI provider. After 7 free days the own-AI option costs $9 a month. This review rests on the maker's website, policies and release page, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Voik run on a local model?",
        "answer": "Yes, according to its website: through Ollama or another compatible program on your computer, with a model that can call tools. Voik says it asks Ollama for up to 32k tokens of context and that small local models still make mistakes.",
        "bullets": [
          "Closed source; Mac build signed and notarized according to the maker.",
          "$9 a month with your own AI after 7 free days; plans with AI included from $29.",
          "Latest Mac version read: 0.3.1, published on 1 January 2027."
        ],
        "updatedDate": "2027-01-01"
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
        "label": "Get Voik",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-voik"
      },
      {
        "label": "Models and Context",
        "anchor": "models-and-context"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {"label": "From the Maker", "anchor": "from-the-maker"},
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
            "text": "Voik is a closed-source Mac voice agent that operates apps for you, with a Voik plan, your own cloud key or a local Ollama model."
          },
          {
            "type": "plain-terms",
            "text": "You say something like “open my mail and find the December invoice”. Voik reads the window, carries out the steps and checks the result; it is built to ask before it sends, deletes or publishes."
          }
        ],
        "items": [
          "Voice agent for macOS 14 or later on Apple silicon; a Windows beta exists; closed source.",
          "Local models work through Ollama or a compatible program and must support tool calls.",
          "With your own AI: 7 days free without a card, then $9 a month, plus what your provider charges.",
          "It is early software: the maker says it can make mistakes and can miss a risky button."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Voik",
        "content": "**Check your memory and model, the price after the free days and your country.** According to the maker:",
        "items": [
          "Below 24 GiB of graphics memory, [Ollama’s documentation](https://docs.ollama.com/context-length) says it gives a model 4k tokens of context by default, and it advises at least 64,000 for agents. Voik says it asks for up to 32k itself; more context needs more memory.",
          "In the maker’s practice tests a 4B model handled simple steps but still made mistakes, the founder told us; do not expect small models to be reliable.",
          "The $9 plan is paid on top of any cloud provider’s charges.",
          "Voik is not offered in a list of countries that includes China (with Hong Kong and Macao), Russia, Belarus and Iran, even with a local model; check the [website](https://voik.app)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Voik",
        "content": [
          "**Download the Mac app from the maker’s website.** The file comes from the project’s GitHub release page. The Windows beta is unsigned, so Windows shows a warning. The founder describes Voik as a voice agent for the Mac."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://voik.app)"
          },
          {
            "Item": "Mac download",
            "Link": "[Mac download](https://voik.app/download/mac)"
          },
          {
            "Item": "Windows beta",
            "Link": "[Windows beta](https://voik.app/windows/)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/tenlyra-ai/voik/releases)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://voik.app/privacy/)"
          }
        ],
        "note": "No open-source licence is offered; the press kit says the source code is closed."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Voik"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Voik": "0.3.1 (Mac); 0.3.1 beta (Windows)"
          },
          {
            "Attribute": "Last update",
            "Voik": "1 January 2027"
          },
          {
            "Attribute": "Licence",
            "Voik": "Proprietary (closed source)"
          },
          {
            "Attribute": "Platforms",
            "Voik": "macOS 14 or later on Apple silicon; Windows 10/11 beta"
          },
          {
            "Attribute": "Price",
            "Voik": "$9/month with own AI after 7 free days; $29, $49 or $99 with AI included"
          },
          {
            "Attribute": "Maker",
            "Voik": "Ilya Ryabov (founder); seller registered in Astana, Kazakhstan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voik",
        "title": "What Voik Does",
        "content": [
          "**Voik turns a spoken request into clicks and typing in the apps you already use.** The maker says it reads the text description macOS gives to screen readers, takes a screenshot only when that is not enough, and checks the window after each action. It needs permissions including Microphone, Speech Recognition and Accessibility.",
          "It can also run up to three background jobs and keep project notes as plain text files on the Mac. Nothing runs while the computer is off or asleep."
        ]
      },
      "details": {
        "id": "models-and-context",
        "title": "Models and Context",
        "content": [
          "**You pick where the AI runs: a Voik plan, your own key or your own computer.**",
          "PromptQuorum did not install Voik or run a model with it."
        ],
        "columns": [
          "Mode",
          "What the maker says"
        ],
        "rows": [
          {
            "Mode": "Voik plan",
            "What the maker says": "Claude; speech through ElevenLabs; requests pass the maker’s server"
          },
          {
            "Mode": "Own cloud key",
            "What the maker says": "Claude, GPT, Gemini, Grok, Mistral, Meta Muse or OpenRouter; sent straight to the provider"
          },
          {
            "Mode": "Local model",
            "What the maker says": "Ollama or a compatible program; tool calls required; up to 32k tokens requested"
          },
          {
            "Mode": "Speech with own AI",
            "What the maker says": "Recognised by macOS on the Mac if your language is available offline; or by an optional free download"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the privacy policy, the maker’s server does not save the content of requests, your screen or your voice.** It stores your email, devices, plan, payment status and usage."
        ],
        "items": [
          "On a Voik plan, the request, parts of the screen and matching notes go through the maker’s server to Anthropic, and speech goes to ElevenLabs.",
          "According to the maker, the Mac app also offers a free voice and free listening as optional downloads. Once downloaded, and with ElevenLabs switched off, speech is handled on the Mac in the languages they know; the voice needs macOS 15, and Windows does not have either yet.",
          "With your own cloud key they go straight to that provider; with a local model they stay on your computer, while the server only checks your subscription.",
          "If macOS cannot recognise your language offline, you can switch on Apple’s online recognition, which sends the sound to Apple; it is off until you agree.",
          "The maker says Voik asks before sending, deleting or publishing and does not press payment buttons it recognises, but can miss one, such as an icon without a label.",
          "While the microphone is on, anything said near it may become a task.",
          "The software is closed source, so these statements cannot be checked in code. PromptQuorum did not inspect network traffic."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voik vs. Alternatives",
        "content": [
          "These voice and computer-use agents are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Voik",
            "Pick it when": "You want voice control of Mac apps with your own Ollama model or cloud key",
            "Price": "$9/month after 7 days; proprietary"
          },
          {
            "Tool": "[localdive](/power-local-llm/localdive-review)",
            "Pick it when": "You want a free open-source voice agent on Ollama models",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[Vegaflow](/power-local-llm/vegaflow-review)",
            "Pick it when": "You want a built-in on-device model on macOS 26",
            "Price": "No price stated; proprietary"
          }
        ]
      },
      "fromTheMaker": {"id": "from-the-maker", "title": "From the Maker", "content": ["Ilya Ryabov, founder of Voik, sent this comment to PromptQuorum. It is the maker's own account, not PromptQuorum's independent assessment, and PromptQuorum has not tested Voik.", "“I used OpenAI's Skydive on a Pro plan, and in about two days of work my limits were gone. That is expensive for something you want to use all day.”", "“So we made Voik: an agent you can keep working with, and one that lets you connect the AI you choose, whether that is your own key for Claude, GPT, Gemini or others, or a local model on your own computer. How much you can use it then depends on your own key or your own computer, not on our plan.”", "“Next come the phone apps: give your Mac a task from the phone, watch the steps and answer its questions. They are in testing now and not released.”"], "note": "— Ilya Ryabov, founder of Voik"},
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Voik free?",
            "a": "Only for 7 days with your own AI, without a card. After that it is $9 a month; plans with AI included cost $29, $49 or $99 a month."
          },
          {
            "q": "Which languages does Voik understand?",
            "a": "The app is available in ten languages, among them English, German, French, Spanish, Portuguese, Chinese, Japanese and Korean. With your own AI, speech is recognised by macOS if the language is available offline. According to the maker, the Mac app also offers an optional free listening download for 12 languages."
          },
          {
            "q": "Do I need a lot of memory for a local model?",
            "a": "It depends on the model and its context. Ollama defaults to 4k tokens below 24 GiB of graphics memory, and Voik says it asks for up to 32k, which needs more memory than 4k."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Voik suits Apple silicon Mac users who want to operate apps by voice and want to choose the model, including a local one.",
          "The reservations: it is very new (its first release is dated 31 December 2026), closed source, paid after 7 days, can make mistakes according to its maker, is not offered everywhere and was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Voik website](https://voik.app): features, prices, questions and countries.",
          "[Press kit](https://voik.app/press/): versions, requirements and known limits.",
          "[Privacy policy](https://voik.app/privacy/) and [terms](https://voik.app/terms/): data flow and seller.",
          "[Windows page](https://voik.app/windows/): beta status and limits.",
          "[GitHub releases](https://github.com/tenlyra-ai/voik/releases): version dates.",
          "[Ollama context length](https://docs.ollama.com/context-length): default context by graphics memory."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Vegaflow review](/power-local-llm/vegaflow-review): a Mac voice agent with a built-in model.",
          "[Local AI computer-use agents for Mac](/power-local-llm/best-local-computer-use-agents-for-mac): picks compared.",
          "[Local AI App Directory](/directory): more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Voik Review: Mac Voice Agent That Runs on Your Own Ollama Model",
      "description": "Voik opens apps, clicks and types by voice on a Mac, with a local Ollama model or your own cloud key. Price, data flow, safety checks and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/voik-review",
      "inLanguage": "en",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voik"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/voik-review"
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
          "name": "Voik",
          "item": "https://www.promptquorum.com/power-local-llm/voik-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Overview & Reference",
    "title": "Voik Review: Mac-Sprachagent für Ihr eigenes Ollama-Modell",
    "seoTitle": "Voik Review: Mac-Sprachagent mit eigenem Ollama-Modell",
    "intro": "Voik ist ein Sprachassistent, der in den Apps auf Ihrem Mac arbeitet: Sie sagen, was Sie möchten, und er öffnet, klickt und tippt. Er läuft mit einem enthaltenen Claude-Tarif, mit eigenem Cloud-Schlüssel oder mit einem lokalen Modell über Ollama oder ein kompatibles Programm. Es ist proprietäre Software für macOS 14 oder neuer auf Apple Silicon, dazu eine Windows-Beta. Diese Übersicht behandelt Modellwahl, Datenfluss, Preis und Grenzen.",
    "metaDescription": "Voik öffnet auf dem Mac per Sprache Apps, klickt und tippt, mit lokalem Ollama-Modell oder eigenem Cloud-Schlüssel. Preis, Datenfluss und Grenzen.",
    "twitterDescription": "Voik im Check: proprietärer Mac-Sprachagent, der mit lokalen Ollama-Modellen arbeitet. Quellen geprüft, nicht selbst getestet.",
    "audience": "Mac-Nutzer mit Apple Silicon, die Apps per Sprache bedienen möchten, vielleicht mit lokalem Modell, und wissen müssen, was den Rechner verlässt und was es kostet.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voik review",
    "targetKeywords": [
      "voik review",
      "voik mac voice agent",
      "voik ollama",
      "voik price",
      "voik privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Voik ist ein proprietärer Sprachagent für macOS 14 oder neuer auf Apple Silicon, der auf Zuruf Apps öffnet, klickt und tippt und ein lokales Modell über Ollama nutzen kann.** Laut Anbieter bleiben mit lokalem Modell Anfrage und Bildschirminhalt auf Ihrem Rechner; mit Cloud-Schlüssel oder Voik-Tarif gehen sie an einen KI-Anbieter. Nach 7 Gratistagen kostet die Variante mit eigener KI 9 $ im Monat. Grundlage sind Website, Richtlinien und Release-Seite des Anbieters, kein eigener Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Voik mit einem lokalen Modell?",
        "answer": "Laut Website ja: über Ollama oder ein kompatibles Programm auf Ihrem Rechner, mit einem Modell, das Werkzeuge aufrufen kann. Voik fordert nach eigenen Angaben bei Ollama bis zu 32k Token Kontext an; kleine lokale Modelle machen weiterhin Fehler.",
        "bullets": [
          "Closed Source; der Mac-Build ist laut Anbieter signiert und notarisiert.",
          "Mit eigener KI nach 7 Gratistagen 9 $ im Monat; Tarife mit KI ab 29 $.",
          "Neueste gelesene Mac-Version: 0.3.1, veröffentlicht am 1. Januar 2027."
        ],
        "updatedDate": "2027-01-01"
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
        "label": "Voik herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Voik tut",
        "anchor": "what-is-voik"
      },
      {
        "label": "Modelle und Kontext",
        "anchor": "models-and-context"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {"label": "Vom Entwickler", "anchor": "from-the-maker"},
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voik ist ein proprietärer Mac-Sprachagent, der Apps für Sie bedient, mit Voik-Tarif, eigenem Cloud-Schlüssel oder lokalem Ollama-Modell."
          },
          {
            "type": "plain-terms",
            "text": "Sie sagen zum Beispiel „Öffne meine Mails und suche die Dezember-Rechnung“. Voik liest das Fenster, führt die Schritte aus und prüft das Ergebnis; vor dem Senden, Löschen oder Veröffentlichen soll es nachfragen."
          }
        ],
        "items": [
          "Sprachagent für macOS 14 oder neuer auf Apple Silicon; Windows-Beta vorhanden; Closed Source.",
          "Lokale Modelle laufen über Ollama oder ein kompatibles Programm und müssen Werkzeugaufrufe beherrschen.",
          "Mit eigener KI: 7 Tage gratis ohne Karte, danach 9 $ im Monat, zuzüglich der Kosten Ihres Anbieters.",
          "Frühe Software: Laut Anbieter kann sie Fehler machen und eine riskante Schaltfläche übersehen."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Voik",
        "content": "**Prüfen Sie Speicher und Modell, den Preis nach den Gratistagen und Ihr Land.** Nach Angaben des Anbieters:",
        "items": [
          "Unter 24 GiB Grafikspeicher gibt Ollama einem Modell laut [Ollama-Dokumentation](https://docs.ollama.com/context-length) standardmäßig 4k Token Kontext und empfiehlt für Agenten mindestens 64.000. Voik fordert nach eigenen Angaben selbst bis zu 32k an; mehr Kontext braucht mehr Speicher.",
          "In den Übungstests des Anbieters bewältigte ein 4B-Modell einfache Schritte, machte aber Fehler, wie uns der Gründer schrieb; rechnen Sie bei kleinen Modellen nicht mit Zuverlässigkeit.",
          "Der 9-$-Tarif kommt zu den Kosten eines Cloud-Anbieters hinzu.",
          "Voik wird in einigen Ländern nicht angeboten, darunter China (mit Hongkong und Macau), Russland, Belarus und Iran, auch nicht mit lokalem Modell; siehe [Website](https://voik.app)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Voik herunterladen",
        "content": [
          "**Laden Sie die Mac-App von der Website des Anbieters.** Die Datei stammt von der GitHub-Release-Seite des Projekts. Die Windows-Beta ist nicht signiert, Windows zeigt daher eine Warnung. Der Gründer beschreibt Voik als Sprachagenten für den Mac."
        ],
        "columns": [
          "Punkt",
          "Link"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Link": "[Website](https://voik.app)"
          },
          {
            "Punkt": "Mac-Download",
            "Link": "[Mac-Download](https://voik.app/download/mac)"
          },
          {
            "Punkt": "Windows-Beta",
            "Link": "[Windows-Beta](https://voik.app/windows/)"
          },
          {
            "Punkt": "Releases",
            "Link": "[Releases](https://github.com/tenlyra-ai/voik/releases)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://voik.app/privacy/)"
          }
        ],
        "note": "Eine Open-Source-Lizenz gibt es nicht; laut Pressekit ist der Quellcode geschlossen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Voik"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Voik": "0.3.1 (Mac); 0.3.1 Beta (Windows)"
          },
          {
            "Merkmal": "Letztes Update",
            "Voik": "1. Januar 2027"
          },
          {
            "Merkmal": "Lizenz",
            "Voik": "Proprietär (Closed Source)"
          },
          {
            "Merkmal": "Plattformen",
            "Voik": "macOS 14 oder neuer auf Apple Silicon; Windows 10/11 als Beta"
          },
          {
            "Merkmal": "Preis",
            "Voik": "9 $/Monat mit eigener KI nach 7 Gratistagen; 29, 49 oder 99 $ mit KI"
          },
          {
            "Merkmal": "Anbieter",
            "Voik": "Ilya Ryabov (Gründer); Verkäufer in Astana, Kasachstan, registriert"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voik",
        "title": "Was Voik tut",
        "content": [
          "**Voik macht aus einer gesprochenen Anfrage Klicks und Eingaben in Ihren Apps.** Laut Anbieter liest es die Textbeschreibung, die macOS Screenreadern bereitstellt, macht nur bei Bedarf einen Screenshot und prüft nach jeder Aktion das Fenster. Es braucht unter anderem Rechte für Mikrofon, Spracherkennung und Bedienungshilfen.",
          "Es kann außerdem bis zu drei Aufgaben im Hintergrund ausführen und Projektnotizen als Textdateien auf dem Mac speichern. Bei ausgeschaltetem oder schlafendem Rechner läuft nichts."
        ]
      },
      "details": {
        "id": "models-and-context",
        "title": "Modelle und Kontext",
        "content": [
          "**Sie wählen, wo die KI läuft: Voik-Tarif, eigener Schlüssel oder eigener Rechner.**",
          "PromptQuorum hat Voik weder installiert noch ein Modell damit betrieben."
        ],
        "columns": [
          "Modus",
          "Angaben des Anbieters"
        ],
        "rows": [
          {
            "Modus": "Voik-Tarif",
            "Angaben des Anbieters": "Claude; Sprache über ElevenLabs; Anfragen laufen über den Server des Anbieters"
          },
          {
            "Modus": "Eigener Cloud-Schlüssel",
            "Angaben des Anbieters": "Claude, GPT, Gemini, Grok, Mistral, Meta Muse oder OpenRouter; direkt an den Anbieter"
          },
          {
            "Modus": "Lokales Modell",
            "Angaben des Anbieters": "Ollama oder kompatibles Programm; Werkzeugaufrufe nötig; bis zu 32k Token angefordert"
          },
          {
            "Modus": "Sprache mit eigener KI",
            "Angaben des Anbieters": "Von macOS auf dem Mac erkannt, wenn Ihre Sprache offline verfügbar ist; oder durch einen optionalen kostenlosen Download"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung speichert der Server des Anbieters weder Inhalte von Anfragen noch Bildschirm oder Stimme.** Gespeichert werden E-Mail, Geräte, Tarif, Zahlungsstatus und Nutzung."
        ],
        "items": [
          "Im Voik-Tarif gehen Anfrage, Teile des Bildschirms und passende Notizen über den Server des Anbieters an Anthropic, die Sprache an ElevenLabs.",
          "Laut Hersteller bietet die Mac-App außerdem eine kostenlose Stimme und eine kostenlose Spracherkennung als optionale Downloads. Sind sie geladen und ist ElevenLabs ausgeschaltet, wird Sprache in den unterstützten Sprachen auf dem Mac verarbeitet; die Stimme braucht macOS 15, und unter Windows gibt es beides noch nicht.",
          "Mit eigenem Cloud-Schlüssel gehen sie direkt an diesen Anbieter; mit lokalem Modell bleiben sie auf Ihrem Rechner, der Server prüft nur das Abo.",
          "Kann macOS Ihre Sprache offline nicht erkennen, können Sie Apples Online-Erkennung aktivieren, die den Ton an Apple sendet; ohne Zustimmung ist sie aus.",
          "Laut Anbieter fragt Voik vor dem Senden, Löschen oder Veröffentlichen nach und drückt erkannte Bezahlschaltflächen nicht, kann aber eine übersehen, etwa ein Symbol ohne Beschriftung.",
          "Bei eingeschaltetem Mikrofon kann alles in der Nähe Gesagte zur Aufgabe werden.",
          "Die Software ist Closed Source, die Angaben lassen sich im Code nicht prüfen. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voik im Vergleich zu Alternativen",
        "content": [
          "Diese Sprach- und Computersteuerungs-Agenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Voik",
            "Passt, wenn": "Sie Mac-Apps per Sprache mit eigenem Ollama-Modell oder Cloud-Schlüssel steuern wollen",
            "Preis": "9 $/Monat nach 7 Tagen; proprietär"
          },
          {
            "Tool": "[localdive](/de/power-local-llm/localdive-review)",
            "Passt, wenn": "Sie einen kostenlosen Open-Source-Sprachagenten auf Ollama-Modellen wollen",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[Vegaflow](/de/power-local-llm/vegaflow-review)",
            "Passt, wenn": "Sie ein eingebautes Modell auf dem Gerät unter macOS 26 wollen",
            "Preis": "Kein Preis genannt; proprietär"
          }
        ]
      },
      "fromTheMaker": {"id": "from-the-maker", "title": "Vom Entwickler", "content": ["Ilya Ryabov, Gründer von Voik, hat PromptQuorum diesen Kommentar geschickt. Es ist die eigene Darstellung des Herstellers, keine unabhängige Einschätzung von PromptQuorum, und PromptQuorum hat Voik nicht getestet.", "“Ich habe Skydive von OpenAI mit einem Pro-Tarif genutzt, und nach etwa zwei Tagen Arbeit war mein Kontingent aufgebraucht. Das ist teuer für etwas, das man den ganzen Tag nutzen will.”", "“Deshalb haben wir Voik gebaut: einen Agenten, mit dem man weiterarbeiten kann und an den man die KI seiner Wahl anschließt, sei es mit dem eigenen Schlüssel für Claude, GPT, Gemini oder andere, sei es mit einem lokalen Modell auf dem eigenen Computer. Wie viel man ihn nutzen kann, hängt dann vom eigenen Schlüssel oder vom eigenen Computer ab, nicht von unserem Tarif.”", "“Als Nächstes kommen die Smartphone-Apps: dem Mac vom Telefon aus eine Aufgabe geben, die Schritte verfolgen und seine Fragen beantworten. Sie werden derzeit getestet und sind noch nicht veröffentlicht.”"], "note": "— Ilya Ryabov, Gründer von Voik"},
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Voik kostenlos?",
            "a": "Nur 7 Tage mit eigener KI, ohne Karte. Danach 9 $ im Monat; Tarife mit KI kosten 29, 49 oder 99 $ im Monat."
          },
          {
            "q": "Welche Sprachen versteht Voik?",
            "a": "Die App gibt es in zehn Sprachen, darunter Deutsch, Englisch, Französisch, Spanisch, Portugiesisch, Chinesisch, Japanisch und Koreanisch. Mit eigener KI erkennt macOS die Sprache, wenn sie offline verfügbar ist. Laut Hersteller bietet die Mac-App zudem eine optionale, kostenlose Spracherkennung zum Herunterladen für 12 Sprachen."
          },
          {
            "q": "Brauche ich viel Speicher für ein lokales Modell?",
            "a": "Das hängt von Modell und Kontext ab. Ollama nutzt unter 24 GiB Grafikspeicher standardmäßig 4k Token; Voik fordert nach eigenen Angaben bis zu 32k an, was mehr Speicher braucht als 4k."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Voik passt zu Nutzern eines Macs mit Apple Silicon, die Apps per Sprache bedienen und das Modell selbst wählen möchten, auch ein lokales.",
          "Die Vorbehalte: Es ist sehr neu (erste Version vom 31. Dezember 2026), Closed Source, nach 7 Tagen kostenpflichtig, kann laut Anbieter Fehler machen, wird nicht überall angeboten und wurde nicht selbst getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Voik-Website](https://voik.app): Funktionen, Preise, Fragen und Länder.",
          "[Pressekit](https://voik.app/press/): Versionen, Anforderungen und bekannte Grenzen.",
          "[Datenschutzerklärung](https://voik.app/privacy/) und [Nutzungsbedingungen](https://voik.app/terms/): Datenfluss und Verkäufer.",
          "[Windows-Seite](https://voik.app/windows/): Beta-Stand und Grenzen.",
          "[GitHub-Releases](https://github.com/tenlyra-ai/voik/releases): Versionsdaten.",
          "[Ollama zur Kontextlänge](https://docs.ollama.com/context-length): Standardkontext nach Grafikspeicher."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Vegaflow Review](/de/power-local-llm/vegaflow-review): Mac-Sprachagent mit eingebautem Modell.",
          "[Lokale KI-Agenten zur Computersteuerung am Mac](/de/power-local-llm/best-local-computer-use-agents-for-mac): Auswahl im Vergleich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory): weitere lokale KI-Tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Voik Review: Mac-Sprachagent für Ihr eigenes Ollama-Modell",
      "description": "Voik öffnet auf dem Mac per Sprache Apps, klickt und tippt, mit lokalem Ollama-Modell oder eigenem Cloud-Schlüssel. Preis, Datenfluss und Grenzen.",
      "url": "https://www.promptquorum.com/de/power-local-llm/voik-review",
      "inLanguage": "de",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voik"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/de/power-local-llm/voik-review"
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
          "name": "Voik",
          "item": "https://www.promptquorum.com/de/power-local-llm/voik-review"
        }
      ]
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Overview & Reference",
    "title": "Reseña de Voik: agente de voz para Mac con tu propio modelo de Ollama",
    "seoTitle": "Voik: agente de voz para Mac con tu modelo Ollama",
    "intro": "Voik es un asistente de voz que trabaja en las apps de tu Mac: dices lo que quieres y él abre, hace clic y escribe. Funciona con un plan que incluye Claude, con tu propia clave en la nube o con un modelo local mediante Ollama o un programa compatible. Es software de código cerrado para macOS 14 o posterior en Apple silicon, con una beta para Windows. Esta reseña trata los modelos, el flujo de datos, el precio y los límites.",
    "metaDescription": "Voik abre apps, hace clic y escribe por voz en Mac, con un modelo local en Ollama o tu clave en la nube. Precio, flujo de datos y límites.",
    "twitterDescription": "Reseña de Voik: agente de voz de código cerrado para Mac que funciona con modelos locales de Ollama. Fuentes revisadas, sin prueba propia.",
    "audience": "Usuarios de Mac con Apple silicon que quieren manejar apps por voz, quizá con un modelo local, y saber qué sale del equipo y cuánto cuesta.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voik review",
    "targetKeywords": [
      "voik review",
      "voik mac voice agent",
      "voik ollama",
      "voik price",
      "voik privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Voik es un agente de voz de código cerrado para macOS 14 o posterior en Apple silicon que abre apps, hace clic y escribe cuando se lo pides, y puede usar un modelo local con Ollama.** Según el fabricante, con un modelo local, la petición y el contenido de la pantalla se quedan en tu equipo; con una clave en la nube o un plan de Voik van a un proveedor de IA. Tras 7 días gratis, la opción con tu propia IA cuesta 9 $ al mes. Esta reseña se basa en la web, las políticas y la página de versiones del fabricante, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Voik usar un modelo local?",
        "answer": "Sí, según su web: con Ollama u otro programa compatible en tu equipo y un modelo que pueda llamar herramientas. Voik dice que pide a Ollama hasta 32k tokens de contexto y que los modelos locales pequeños siguen cometiendo errores.",
        "bullets": [
          "Código cerrado; según el fabricante, la versión para Mac está firmada y notarizada.",
          "9 $ al mes con tu propia IA tras 7 días gratis; planes con IA desde 29 $.",
          "Última versión para Mac consultada: 0.3.1, publicada el 1 de enero de 2027."
        ],
        "updatedDate": "2027-01-01"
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
        "label": "Descargar Voik",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-voik"
      },
      {
        "label": "Modelos y contexto",
        "anchor": "models-and-context"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {"label": "Del creador", "anchor": "from-the-maker"},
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voik es un agente de voz de código cerrado para Mac que maneja apps por ti, con un plan de Voik, tu clave en la nube o un modelo local de Ollama."
          },
          {
            "type": "plain-terms",
            "text": "Dices algo como «abre mi correo y busca la factura de diciembre». Voik lee la ventana, ejecuta los pasos y comprueba el resultado; está diseñado para preguntar antes de enviar, borrar o publicar."
          }
        ],
        "items": [
          "Agente de voz para macOS 14 o posterior en Apple silicon; existe una beta para Windows; código cerrado.",
          "Los modelos locales funcionan con Ollama o un programa compatible y deben admitir llamadas a herramientas.",
          "Con tu propia IA: 7 días gratis sin tarjeta y luego 9 $ al mes, más lo que cobre tu proveedor.",
          "Es software temprano: el fabricante dice que puede equivocarse y pasar por alto un botón arriesgado."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Voik",
        "content": "**Revisa tu memoria y tu modelo, el precio tras los días gratis y tu país.** Según el fabricante:",
        "items": [
          "Con menos de 24 GiB de memoria gráfica, la [documentación de Ollama](https://docs.ollama.com/context-length) indica que da a un modelo 4k tokens de contexto por defecto y recomienda al menos 64.000 para agentes. Voik dice que pide hasta 32k; más contexto requiere más memoria.",
          "En las pruebas de práctica del fabricante, un modelo 4B resolvió pasos sencillos pero siguió fallando, según nos contó el fundador; no esperes fiabilidad de modelos pequeños.",
          "El plan de 9 $ se suma a lo que cobre un proveedor en la nube.",
          "Voik no se ofrece en varios países, entre ellos China (con Hong Kong y Macao), Rusia, Bielorrusia e Irán, ni siquiera con modelo local; consulta la [web](https://voik.app)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Voik",
        "content": [
          "**Descarga la app para Mac desde la web del fabricante.** El archivo procede de la página de versiones del proyecto en GitHub. La beta para Windows no está firmada y Windows muestra un aviso. El fundador describe Voik como un agente de voz para Mac."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://voik.app)"
          },
          {
            "Elemento": "Descarga para Mac",
            "Enlace": "[Descarga para Mac](https://voik.app/download/mac)"
          },
          {
            "Elemento": "Beta para Windows",
            "Enlace": "[Beta para Windows](https://voik.app/windows/)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/tenlyra-ai/voik/releases)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://voik.app/privacy/)"
          }
        ],
        "note": "No hay licencia de código abierto; el dosier de prensa dice que el código es cerrado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "Voik"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "Voik": "0.3.1 (Mac); 0.3.1 beta (Windows)"
          },
          {
            "Característica": "Última actualización",
            "Voik": "1 de enero de 2027"
          },
          {
            "Característica": "Licencia",
            "Voik": "Propietaria (código cerrado)"
          },
          {
            "Característica": "Plataformas",
            "Voik": "macOS 14 o posterior en Apple silicon; beta para Windows 10/11"
          },
          {
            "Característica": "Precio",
            "Voik": "9 $/mes con tu IA tras 7 días gratis; 29, 49 o 99 $ con IA incluida"
          },
          {
            "Característica": "Fabricante",
            "Voik": "Ilya Ryabov (fundador); vendedor registrado en Astaná, Kazajistán"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voik",
        "title": "Qué hace Voik",
        "content": [
          "**Voik convierte una petición hablada en clics y texto en las apps que ya usas.** Según el fabricante, lee la descripción de texto que macOS ofrece a los lectores de pantalla, solo hace una captura si no basta y revisa la ventana tras cada acción. Necesita permisos como micrófono, reconocimiento de voz y accesibilidad.",
          "También puede ejecutar hasta tres tareas en segundo plano y guardar notas de proyecto como archivos de texto en el Mac. Con el equipo apagado o en reposo no se ejecuta nada."
        ]
      },
      "details": {
        "id": "models-and-context",
        "title": "Modelos y contexto",
        "content": [
          "**Tú eliges dónde se ejecuta la IA: un plan de Voik, tu clave o tu equipo.**",
          "PromptQuorum no instaló Voik ni ejecutó ningún modelo con él."
        ],
        "columns": [
          "Modo",
          "Lo que dice el fabricante"
        ],
        "rows": [
          {
            "Modo": "Plan de Voik",
            "Lo que dice el fabricante": "Claude; voz mediante ElevenLabs; las peticiones pasan por su servidor"
          },
          {
            "Modo": "Tu clave en la nube",
            "Lo que dice el fabricante": "Claude, GPT, Gemini, Grok, Mistral, Meta Muse u OpenRouter; van directas al proveedor"
          },
          {
            "Modo": "Modelo local",
            "Lo que dice el fabricante": "Ollama o programa compatible; requiere llamadas a herramientas; pide hasta 32k tokens"
          },
          {
            "Modo": "Voz con tu IA",
            "Lo que dice el fabricante": "La reconoce macOS en el Mac si tu idioma está disponible sin conexión; o mediante una descarga gratuita opcional"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la política de privacidad, el servidor del fabricante no guarda el contenido de las peticiones, tu pantalla ni tu voz.** Guarda tu correo, dispositivos, plan, estado de pago y uso."
        ],
        "items": [
          "Con un plan de Voik, la petición, partes de la pantalla y notas relacionadas pasan por su servidor a Anthropic, y la voz va a ElevenLabs.",
          "Según el fabricante, la app para Mac también ofrece una voz gratuita y un reconocimiento de voz gratuito como descargas opcionales. Una vez descargados y con ElevenLabs desactivado, la voz se procesa en el Mac en los idiomas que admiten; la voz necesita macOS 15 y en Windows todavía no están.",
          "Con tu clave en la nube van directamente a ese proveedor; con un modelo local se quedan en tu equipo y el servidor solo comprueba la suscripción.",
          "Si macOS no reconoce tu idioma sin conexión, puedes activar el reconocimiento en línea de Apple, que envía el sonido a Apple; está desactivado hasta que aceptes.",
          "El fabricante dice que Voik pregunta antes de enviar, borrar o publicar y no pulsa botones de pago que reconoce, pero puede pasar uno por alto, como un icono sin etiqueta.",
          "Con el micrófono activo, cualquier cosa dicha cerca puede convertirse en tarea.",
          "El software es de código cerrado, así que estas afirmaciones no pueden comprobarse en el código. PromptQuorum no inspeccionó el tráfico de red."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voik frente a las alternativas",
        "content": [
          "Estos agentes de voz y de control del equipo también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Voik",
            "Elígela si": "Quieres controlar apps del Mac por voz con tu modelo de Ollama o tu clave",
            "Precio": "9 $/mes tras 7 días; propietaria"
          },
          {
            "Herramienta": "[localdive](/es/power-local-llm/localdive-review)",
            "Elígela si": "Quieres un agente de voz gratuito y de código abierto con modelos de Ollama",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[Vegaflow](/es/power-local-llm/vegaflow-review)",
            "Elígela si": "Quieres un modelo integrado en el dispositivo en macOS 26",
            "Precio": "Sin precio publicado; propietaria"
          }
        ]
      },
      "fromTheMaker": {"id": "from-the-maker", "title": "Del creador", "content": ["Ilya Ryabov, fundador de Voik, envió este comentario a PromptQuorum. Es el relato del propio fabricante, no una valoración independiente de PromptQuorum, y PromptQuorum no ha probado Voik.", "“Usé Skydive de OpenAI con un plan Pro y, en unos dos días de trabajo, se me habían agotado los límites. Es caro para algo que quieres usar todo el día.”", "“Por eso hicimos Voik: un agente con el que puedes seguir trabajando y que te permite conectar la IA que elijas, ya sea con tu propia clave de Claude, GPT, Gemini u otras, o con un modelo local en tu propio ordenador. Así, cuánto puedes usarlo depende de tu clave o de tu ordenador, no de nuestro plan.”", "“Lo siguiente son las apps para el teléfono: encargar una tarea a tu Mac desde el móvil, ver los pasos y responder a sus preguntas. Están ahora en pruebas y no se han publicado.”"], "note": "— Ilya Ryabov, fundador de Voik"},
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Voik?",
            "a": "Solo 7 días con tu propia IA, sin tarjeta. Después cuesta 9 $ al mes; los planes con IA cuestan 29, 49 o 99 $ al mes."
          },
          {
            "q": "¿Qué idiomas entiende Voik?",
            "a": "La app está en diez idiomas, entre ellos español, inglés, alemán, francés, portugués, chino, japonés y coreano. Con tu propia IA, macOS reconoce la voz si el idioma está disponible sin conexión. Según el fabricante, la app para Mac ofrece además una descarga gratuita y opcional de reconocimiento de voz para 12 idiomas."
          },
          {
            "q": "¿Necesito mucha memoria para un modelo local?",
            "a": "Depende del modelo y del contexto. Ollama usa 4k tokens por defecto con menos de 24 GiB de memoria gráfica, y Voik dice que pide hasta 32k, lo que exige más memoria que 4k."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Voik encaja con usuarios de Mac con Apple silicon que quieren manejar apps por voz y elegir el modelo, incluido uno local.",
          "Las reservas: es muy nuevo (su primera versión es del 31 de diciembre de 2026), de código cerrado, de pago tras 7 días, puede equivocarse según su fabricante, no se ofrece en todas partes y no lo hemos probado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Voik](https://voik.app): funciones, precios, preguntas y países.",
          "[Dosier de prensa](https://voik.app/press/): versiones, requisitos y límites conocidos.",
          "[Política de privacidad](https://voik.app/privacy/) y [términos](https://voik.app/terms/): datos y vendedor.",
          "[Página de Windows](https://voik.app/windows/): estado de la beta y límites.",
          "[Versiones en GitHub](https://github.com/tenlyra-ai/voik/releases): fechas.",
          "[Longitud de contexto en Ollama](https://docs.ollama.com/context-length): valor por defecto según la memoria gráfica."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Vegaflow](/es/power-local-llm/vegaflow-review): agente de voz para Mac con modelo integrado.",
          "[Agentes de IA local para controlar el Mac](/es/power-local-llm/best-local-computer-use-agents-for-mac): selección comparada.",
          "[Directorio de apps de IA local](/es/directory): más herramientas."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Reseña de Voik: agente de voz para Mac con tu propio modelo de Ollama",
      "description": "Voik abre apps, hace clic y escribe por voz en Mac, con un modelo local en Ollama o tu clave en la nube. Precio, flujo de datos y límites.",
      "url": "https://www.promptquorum.com/es/power-local-llm/voik-review",
      "inLanguage": "es",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voik"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/es/power-local-llm/voik-review"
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
          "name": "Voik",
          "item": "https://www.promptquorum.com/es/power-local-llm/voik-review"
        }
      ]
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Overview & Reference",
    "title": "Avis sur Voik : un agent vocal Mac avec votre propre modèle Ollama",
    "seoTitle": "Voik : agent vocal Mac pour votre modèle Ollama",
    "intro": "Voik est un assistant vocal qui agit dans les applications de votre Mac : vous dites ce que vous voulez et il ouvre, clique et tape. Il fonctionne avec un forfait incluant Claude, avec votre propre clé cloud ou avec un modèle local via Ollama ou un programme compatible. C’est un logiciel propriétaire pour macOS 14 ou plus récent sur Apple silicon, avec une bêta Windows. Cet avis traite des modèles, des données, du prix et des limites.",
    "metaDescription": "Voik ouvre des applis, clique et tape à la voix sur Mac, avec un modèle Ollama local ou votre clé cloud. Prix, circulation des données et limites.",
    "twitterDescription": "Avis sur Voik : agent vocal propriétaire pour Mac compatible avec les modèles Ollama locaux. Sources vérifiées, non testé par nous.",
    "audience": "Les utilisateurs de Mac Apple silicon qui veulent piloter des applications à la voix, peut-être avec un modèle local, et savoir ce qui quitte l’ordinateur et combien cela coûte.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voik review",
    "targetKeywords": [
      "voik review",
      "voik mac voice agent",
      "voik ollama",
      "voik price",
      "voik privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Voik est un agent vocal propriétaire pour macOS 14 ou plus récent sur Apple silicon qui ouvre des applications, clique et tape à votre demande, et peut utiliser un modèle local via Ollama.** Selon l’éditeur, avec un modèle local, la demande et le contenu de l’écran restent sur votre ordinateur ; avec une clé cloud ou un forfait Voik, ils partent chez un fournisseur d’IA. Après 7 jours gratuits, l’option avec votre propre IA coûte 9 $ par mois. Cet avis repose sur le site, les politiques et la page des versions de l’éditeur, sans essai de notre part.",
    "quickAnswerTop": {
      "fr": {
        "question": "Voik peut-il utiliser un modèle local ?",
        "answer": "Oui, selon son site : via Ollama ou un autre programme compatible sur votre ordinateur, avec un modèle capable d’appeler des outils. Voik dit demander à Ollama jusqu’à 32k jetons de contexte et que les petits modèles locaux font encore des erreurs.",
        "bullets": [
          "Code fermé ; version Mac signée et notariée selon l’éditeur.",
          "9 $ par mois avec votre IA après 7 jours gratuits ; forfaits avec IA dès 29 $.",
          "Dernière version Mac consultée : 0.3.1, publiée le 1er janvier 2027."
        ],
        "updatedDate": "2027-01-01"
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
        "label": "Télécharger Voik",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-voik"
      },
      {
        "label": "Modèles et contexte",
        "anchor": "models-and-context"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {"label": "Le mot de l’éditeur", "anchor": "from-the-maker"},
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
        "label": "À lire aussi",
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
            "text": "Voik est un agent vocal Mac propriétaire qui pilote vos applications, avec un forfait Voik, votre clé cloud ou un modèle Ollama local."
          },
          {
            "type": "plain-terms",
            "text": "Vous dites par exemple « ouvre mes e-mails et trouve la facture de décembre ». Voik lit la fenêtre, exécute les étapes et vérifie le résultat ; il est conçu pour demander avant d’envoyer, supprimer ou publier."
          }
        ],
        "items": [
          "Agent vocal pour macOS 14 ou plus récent sur Apple silicon ; une bêta Windows existe ; code fermé.",
          "Les modèles locaux passent par Ollama ou un programme compatible et doivent gérer les appels d’outils.",
          "Avec votre IA : 7 jours gratuits sans carte, puis 9 $ par mois, plus les frais de votre fournisseur.",
          "Logiciel récent : l’éditeur dit qu’il peut se tromper et manquer un bouton risqué."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Voik",
        "content": "**Vérifiez votre mémoire et votre modèle, le prix après les jours gratuits et votre pays.** Selon l’éditeur :",
        "items": [
          "Sous 24 Gio de mémoire graphique, la [documentation d’Ollama](https://docs.ollama.com/context-length) indique qu’il donne par défaut 4k jetons de contexte à un modèle et conseille au moins 64 000 pour les agents. Voik dit demander lui-même jusqu’à 32k ; plus de contexte exige plus de mémoire.",
          "Lors des essais d’entraînement de l’éditeur, un modèle 4B a réussi des étapes simples mais s’est encore trompé, nous a écrit le fondateur ; n’attendez pas de fiabilité des petits modèles.",
          "Le forfait à 9 $ s’ajoute aux frais d’un fournisseur cloud.",
          "Voik n’est pas proposé dans plusieurs pays, dont la Chine (avec Hong Kong et Macao), la Russie, la Biélorussie et l’Iran, même avec un modèle local ; voir le [site](https://voik.app)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger Voik",
        "content": [
          "**Téléchargez l’application Mac depuis le site de l’éditeur.** Le fichier provient de la page des versions du projet sur GitHub. La bêta Windows n’est pas signée et Windows affiche un avertissement. Le fondateur présente Voik comme un agent vocal pour Mac."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://voik.app)"
          },
          {
            "Élément": "Téléchargement Mac",
            "Lien": "[Téléchargement Mac](https://voik.app/download/mac)"
          },
          {
            "Élément": "Bêta Windows",
            "Lien": "[Bêta Windows](https://voik.app/windows/)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/tenlyra-ai/voik/releases)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://voik.app/privacy/)"
          }
        ],
        "note": "Aucune licence open source ; le dossier de presse indique que le code est fermé."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Caractéristique",
          "Voik"
        ],
        "rows": [
          {
            "Caractéristique": "Version",
            "Voik": "0.3.1 (Mac) ; 0.3.1 bêta (Windows)"
          },
          {
            "Caractéristique": "Dernière mise à jour",
            "Voik": "1er janvier 2027"
          },
          {
            "Caractéristique": "Licence",
            "Voik": "Propriétaire (code fermé)"
          },
          {
            "Caractéristique": "Plateformes",
            "Voik": "macOS 14 ou plus récent sur Apple silicon ; bêta Windows 10/11"
          },
          {
            "Caractéristique": "Prix",
            "Voik": "9 $/mois avec votre IA après 7 jours gratuits ; 29, 49 ou 99 $ avec IA"
          },
          {
            "Caractéristique": "Éditeur",
            "Voik": "Ilya Ryabov (fondateur) ; vendeur enregistré à Astana, Kazakhstan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voik",
        "title": "Ce que fait Voik",
        "content": [
          "**Voik transforme une demande orale en clics et en saisie dans vos applications.** Selon l’éditeur, il lit la description textuelle que macOS fournit aux lecteurs d’écran, ne prend une capture que si elle ne suffit pas et vérifie la fenêtre après chaque action. Il demande notamment les accès micro, reconnaissance vocale et accessibilité.",
          "Il peut aussi exécuter jusqu’à trois tâches en arrière-plan et conserver des notes de projet en fichiers texte sur le Mac. Rien ne tourne quand l’ordinateur est éteint ou en veille."
        ]
      },
      "details": {
        "id": "models-and-context",
        "title": "Modèles et contexte",
        "content": [
          "**Vous choisissez où tourne l’IA : forfait Voik, votre clé ou votre ordinateur.**",
          "PromptQuorum n’a ni installé Voik ni exécuté de modèle avec lui."
        ],
        "columns": [
          "Mode",
          "Ce que dit l’éditeur"
        ],
        "rows": [
          {
            "Mode": "Forfait Voik",
            "Ce que dit l’éditeur": "Claude ; voix via ElevenLabs ; les demandes passent par son serveur"
          },
          {
            "Mode": "Votre clé cloud",
            "Ce que dit l’éditeur": "Claude, GPT, Gemini, Grok, Mistral, Meta Muse ou OpenRouter ; envoi direct au fournisseur"
          },
          {
            "Mode": "Modèle local",
            "Ce que dit l’éditeur": "Ollama ou programme compatible ; appels d’outils requis ; jusqu’à 32k jetons demandés"
          },
          {
            "Mode": "Voix avec votre IA",
            "Ce que dit l’éditeur": "Reconnue par macOS sur le Mac si votre langue est disponible hors ligne ; ou par un téléchargement gratuit facultatif"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la politique de confidentialité, le serveur de l’éditeur n’enregistre ni le contenu des demandes, ni votre écran, ni votre voix.** Il conserve e-mail, appareils, forfait, état du paiement et consommation."
        ],
        "items": [
          "Avec un forfait Voik, la demande, des parties de l’écran et des notes liées transitent par son serveur vers Anthropic, et la voix vers ElevenLabs.",
          "Selon l’éditeur, l’application Mac propose aussi une voix gratuite et une reconnaissance vocale gratuite en téléchargement facultatif. Une fois téléchargées et ElevenLabs désactivé, la parole est traitée sur le Mac dans les langues prises en charge ; la voix nécessite macOS 15 et Windows ne les propose pas encore.",
          "Avec votre clé cloud, elles vont directement à ce fournisseur ; avec un modèle local, elles restent sur votre ordinateur et le serveur ne vérifie que l’abonnement.",
          "Si macOS ne reconnaît pas votre langue hors ligne, vous pouvez activer la reconnaissance en ligne d’Apple, qui lui envoie le son ; elle reste désactivée sans votre accord.",
          "L’éditeur dit que Voik demande avant d’envoyer, supprimer ou publier et n’appuie pas sur les boutons de paiement reconnus, mais peut en manquer un, par exemple une icône sans libellé.",
          "Micro allumé, tout ce qui se dit à proximité peut devenir une tâche.",
          "Le code étant fermé, ces affirmations ne sont pas vérifiables. PromptQuorum n’a pas inspecté le trafic réseau."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voik face aux alternatives",
        "content": [
          "Ces agents vocaux et de pilotage figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Voik",
            "À choisir si": "Vous voulez piloter vos applis Mac à la voix avec votre modèle Ollama ou votre clé",
            "Prix": "9 $/mois après 7 jours ; propriétaire"
          },
          {
            "Outil": "[localdive](/fr/power-local-llm/localdive-review)",
            "À choisir si": "Vous voulez un agent vocal gratuit et open source sur des modèles Ollama",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[Vegaflow](/fr/power-local-llm/vegaflow-review)",
            "À choisir si": "Vous voulez un modèle intégré sur l’appareil sous macOS 26",
            "Prix": "Aucun prix indiqué ; propriétaire"
          }
        ]
      },
      "fromTheMaker": {"id": "from-the-maker", "title": "Le mot de l’éditeur", "content": ["Ilya Ryabov, fondateur de Voik, a envoyé ce commentaire à PromptQuorum. C’est le récit de l’éditeur lui-même, et non une évaluation indépendante de PromptQuorum ; PromptQuorum n’a pas testé Voik.", "“J’ai utilisé Skydive d’OpenAI avec un forfait Pro et, en environ deux jours de travail, mes limites étaient épuisées. C’est cher pour un outil que l’on veut utiliser toute la journée.”", "“Nous avons donc créé Voik : un agent avec lequel on peut continuer à travailler et auquel on connecte l’IA de son choix, avec sa propre clé pour Claude, GPT, Gemini ou d’autres, ou avec un modèle local sur son propre ordinateur. La quantité d’utilisation dépend alors de votre clé ou de votre ordinateur, pas de notre forfait.”", "“Viennent ensuite les applications pour téléphone : confier une tâche à son Mac depuis le téléphone, suivre les étapes et répondre à ses questions. Elles sont actuellement en test et ne sont pas encore publiées.”"], "note": "— Ilya Ryabov, fondateur de Voik"},
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Voik est-il gratuit ?",
            "a": "Seulement 7 jours avec votre propre IA, sans carte. Ensuite 9 $ par mois ; les forfaits avec IA coûtent 29, 49 ou 99 $ par mois."
          },
          {
            "q": "Quelles langues Voik comprend-il ?",
            "a": "L’application existe en dix langues, dont le français, l’anglais, l’allemand, l’espagnol, le portugais, le chinois, le japonais et le coréen. Avec votre IA, macOS reconnaît la parole si la langue est disponible hors ligne. Selon l’éditeur, l’application Mac propose aussi en option une reconnaissance vocale gratuite à télécharger, pour 12 langues."
          },
          {
            "q": "Faut-il beaucoup de mémoire pour un modèle local ?",
            "a": "Cela dépend du modèle et du contexte. Sous 24 Gio de mémoire graphique, Ollama utilise 4k jetons par défaut ; Voik dit en demander jusqu’à 32k, ce qui exige plus de mémoire que 4k."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Voik convient aux utilisateurs de Mac Apple silicon qui veulent piloter leurs applications à la voix et choisir le modèle, y compris local.",
          "Les réserves : il est très récent (première version datée du 31 décembre 2026), à code fermé, payant après 7 jours, peut se tromper selon son éditeur, n’est pas proposé partout et n’a pas été testé par nous."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Voik](https://voik.app) : fonctions, prix, questions et pays.",
          "[Dossier de presse](https://voik.app/press/) : versions, configuration et limites connues.",
          "[Confidentialité](https://voik.app/privacy/) et [conditions](https://voik.app/terms/) : données et vendeur.",
          "[Page Windows](https://voik.app/windows/) : état et limites de la bêta.",
          "[Versions GitHub](https://github.com/tenlyra-ai/voik/releases) : dates.",
          "[Longueur de contexte Ollama](https://docs.ollama.com/context-length) : valeur par défaut selon la mémoire graphique."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Vegaflow](/fr/power-local-llm/vegaflow-review) : agent vocal Mac à modèle intégré.",
          "[Agents IA locaux pour piloter un Mac](/fr/power-local-llm/best-local-computer-use-agents-for-mac) : sélection comparée.",
          "[Annuaire des applications d’IA locale](/fr/directory) : d’autres outils."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Avis sur Voik : un agent vocal Mac avec votre propre modèle Ollama",
      "description": "Voik ouvre des applis, clique et tape à la voix sur Mac, avec un modèle Ollama local ou votre clé cloud. Prix, circulation des données et limites.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/voik-review",
      "inLanguage": "fr",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voik"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/fr/power-local-llm/voik-review"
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
          "name": "Voik",
          "item": "https://www.promptquorum.com/fr/power-local-llm/voik-review"
        }
      ]
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Overview & Reference",
    "title": "Voikレビュー：自分のOllamaモデルで使えるMac音声エージェント",
    "seoTitle": "Voikレビュー：Ollamaで使えるMac音声エージェント",
    "intro": "VoikはMacのアプリを操作する音声アシスタントです。してほしいことを話すと、アプリを開き、クリックし、入力します。Claude込みのプラン、自分のクラウドキー、またはOllamaなどの互換プログラムで動くローカルモデルで利用できます。Apple silicon上のmacOS 14以降向けのクローズドソースソフトで、Windowsはベータ版です。本記事ではモデル、データの流れ、料金、制限を説明します。",
    "metaDescription": "Voikは音声でMacのアプリを開き、クリックと入力を行うエージェント。ローカルのOllamaモデルか自分のクラウドキーで使えます。料金、データの流れ、注意点を解説。",
    "twitterDescription": "Voikレビュー：ローカルのOllamaモデルに対応するクローズドソースのMac音声エージェント。出典を確認、実機テストはしていません。",
    "audience": "音声でアプリを操作したいApple silicon搭載Macのユーザー。ローカルモデルを使う場合や、何が外部に送られるか、費用を知りたい方向けです。",
    "readTime": "約5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voik review",
    "targetKeywords": [
      "voik review",
      "voik mac voice agent",
      "voik ollama",
      "voik price",
      "voik privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Voikは、Apple siliconのmacOS 14以降向けのクローズドソース音声エージェントで、話しかけるとアプリを開き、クリックと入力を行います。Ollama経由のローカルモデルも使えます。**開発元によると、ローカルモデルなら依頼内容と画面の情報はパソコン内にとどまり、クラウドキーやVoikのプランではAI事業者に送られます。7日間の無料期間後、自分のAIを使うプランは月9ドルです。本記事は開発元のサイト、規約、リリースページに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Voikはローカルモデルで動きますか？",
        "answer": "公式サイトによると、はい。パソコン上のOllamaなどの互換プログラムで、ツール呼び出しに対応するモデルを使います。VoikはOllamaに最大32kトークンのコンテキストを要求するとしており、小さなローカルモデルは依然として誤ることがあります。",
        "bullets": [
          "クローズドソース。開発元によるとMac版は署名と公証済みです。",
          "自分のAIを使う場合、7日間無料、以後月9ドル。AI込みプランは29ドルから。",
          "確認した最新のMac版は0.3.1（2027年1月1日公開）。"
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "要点",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "ダウンロード",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-voik"
      },
      {
        "label": "モデルとコンテキスト",
        "anchor": "models-and-context"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {"label": "開発元から", "anchor": "from-the-maker"},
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voikは、Voikのプラン、自分のクラウドキー、またはローカルのOllamaモデルで、代わりにアプリを操作するクローズドソースのMac音声エージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "たとえば「メールを開いて12月の請求書を探して」と話すと、Voikが画面を読み取り、手順を実行して結果を確認します。送信、削除、公開の前には確認する設計です。"
          }
        ],
        "items": [
          "Apple siliconのmacOS 14以降向け音声エージェント。Windows版はベータ。クローズドソースです。",
          "ローカルモデルはOllamaなどの互換プログラムで動き、ツール呼び出しへの対応が必要です。",
          "自分のAIを使う場合はカード不要で7日間無料、以後月9ドル。別途AI事業者の料金がかかります。",
          "初期段階のソフトで、開発元は誤操作や危険なボタンの見落としがあり得るとしています。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Voikをインストールする前に",
        "content": "**メモリとモデル、無料期間後の料金、お住まいの国を確認してください。**開発元の情報によると：",
        "items": [
          "[Ollamaのドキュメント](https://docs.ollama.com/context-length)によると、グラフィックメモリが24GiB未満の場合、標準のコンテキストは4kトークンで、エージェントには64,000以上が推奨されています。Voikは自ら最大32kを要求するとしていますが、コンテキストを増やすほどメモリが必要です。",
          "創業者によると、開発元の練習テストでは4Bモデルは簡単な手順はこなしたものの誤りもありました。小型モデルに高い信頼性は期待しないでください。",
          "月9ドルは、クラウドAI事業者の料金とは別にかかります。",
          "中国（香港・マカオ含む）、ロシア、ベラルーシ、イランなど一部の国では、ローカルモデルでも提供されません。[公式サイト](https://voik.app)をご確認ください。日本の利用者は、日本語の音声認識がMacでオフライン利用できるかも確認してください。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Voikをダウンロード",
        "content": [
          "**Mac版は開発元のサイトからダウンロードします。**ファイルはプロジェクトのGitHubリリースページから配布されます。Windowsベータ版は未署名のため、警告が表示されます。創業者はVoikをMac向けの音声エージェントと説明しています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://voik.app)"
          },
          {
            "項目": "Mac版ダウンロード",
            "リンク": "[Mac版ダウンロード](https://voik.app/download/mac)"
          },
          {
            "項目": "Windowsベータ",
            "リンク": "[Windowsベータ](https://voik.app/windows/)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/tenlyra-ai/voik/releases)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://voik.app/privacy/)"
          }
        ],
        "note": "オープンソースライセンスはなく、プレスキットにはソースコードは非公開とあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Voik"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Voik": "0.3.1（Mac）、0.3.1ベータ（Windows）"
          },
          {
            "項目": "最終更新",
            "Voik": "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            "Voik": "プロプライエタリ（非公開）"
          },
          {
            "項目": "対応環境",
            "Voik": "Apple siliconのmacOS 14以降、Windows 10/11はベータ"
          },
          {
            "項目": "料金",
            "Voik": "自分のAIは7日間無料後に月9ドル、AI込みは29・49・99ドル"
          },
          {
            "項目": "開発元",
            "Voik": "Ilya Ryabov（創業者）、販売者はカザフスタンのアスタナで登録"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voik",
        "title": "Voikでできること",
        "content": [
          "**Voikは話した依頼を、普段のアプリでのクリックと入力に変えます。**開発元によると、macOSがスクリーンリーダー向けに提供するテキスト情報を読み、足りないときだけスクリーンショットを撮り、操作のたびに画面を確認します。マイク、音声認識、アクセシビリティなどの権限が必要です。",
          "最大3件の作業をバックグラウンドで実行し、プロジェクトのメモをMac内のテキストファイルに保存することもできます。電源オフやスリープ中は何も動きません。"
        ]
      },
      "details": {
        "id": "models-and-context",
        "title": "モデルとコンテキスト",
        "content": [
          "**AIをどこで動かすかは選べます。Voikのプラン、自分のキー、自分のパソコンの3通りです。**",
          "PromptQuorumはVoikをインストールしておらず、モデルも動かしていません。"
        ],
        "columns": [
          "方式",
          "開発元の説明"
        ],
        "rows": [
          {
            "方式": "Voikプラン",
            "開発元の説明": "Claude。音声はElevenLabs。依頼は開発元のサーバーを経由"
          },
          {
            "方式": "自分のクラウドキー",
            "開発元の説明": "Claude、GPT、Gemini、Grok、Mistral、Meta Muse、OpenRouter。事業者へ直接送信"
          },
          {
            "方式": "ローカルモデル",
            "開発元の説明": "Ollamaなどの互換プログラム。ツール呼び出しが必要。最大32kトークンを要求"
          },
          {
            "方式": "自分のAIでの音声",
            "開発元の説明": "言語がオフライン対応ならmacOSがMac上で認識。任意の無料ダウンロード機能でも可能"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プライバシーポリシーによると、開発元のサーバーは依頼内容、画面、音声を保存しません。**保存されるのはメールアドレス、端末、プラン、支払い状況、利用量です。"
        ],
        "items": [
          "Voikのプランでは、依頼、画面の一部、関連メモがサーバー経由でAnthropicに、音声はElevenLabsに送られます。",
          "開発元によると、Mac版では無料の音声と無料の聞き取り機能も任意でダウンロードできます。ダウンロード後にElevenLabsをオフにすると、対応言語の音声はMac上で処理されます。音声にはmacOS 15が必要で、Windowsにはまだどちらもありません。",
          "自分のクラウドキーではその事業者に直接送られ、ローカルモデルではパソコン内にとどまります。サーバーは契約の確認のみです。",
          "macOSがオフラインで認識できない言語では、Appleのオンライン認識を有効にできます。音声がAppleに送られ、同意するまで無効です。",
          "開発元は、送信・削除・公開の前に確認し、認識した支払いボタンは押さないとしていますが、ラベルのないアイコンなどは見落とす可能性があります。",
          "マイクがオンの間は、周囲の発言がタスクになることがあります。",
          "クローズドソースのため、これらの説明はコードで検証できません。PromptQuorumは通信内容を調べていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voikと代替ツール",
        "content": [
          "次の音声・画面操作エージェントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Voik",
            "向いている場合": "自分のOllamaモデルやキーでMacのアプリを音声操作したい",
            "料金": "7日後は月9ドル、非公開"
          },
          {
            "ツール": "[localdive](/ja/power-local-llm/localdive-review)",
            "向いている場合": "Ollamaモデルで動く無料のオープンソース音声エージェントがほしい",
            "料金": "無料、Apache-2.0"
          },
          {
            "ツール": "[Vegaflow](/ja/power-local-llm/vegaflow-review)",
            "向いている場合": "macOS 26で内蔵のオンデバイスモデルを使いたい",
            "料金": "料金の記載なし、非公開"
          }
        ]
      },
      "fromTheMaker": {"id": "from-the-maker", "title": "開発元から", "content": ["Voikの創業者Ilya Ryabov氏がPromptQuorumに寄せたコメントです。これは開発元自身の説明であり、PromptQuorumの独自評価ではありません。PromptQuorumはVoikをテストしていません。", "「OpenAIのSkydiveをProプランで使っていたところ、作業を始めて約2日で利用上限に達してしまいました。一日中使いたいものとしては高すぎます。」", "「そこで私たちはVoikを作りました。使い続けられるエージェントであり、好きなAIを接続できます。Claude、GPT、Geminiなどの自分のキーでも、自分のコンピューター上のローカルモデルでもかまいません。どれだけ使えるかは、私たちのプランではなく、自分のキーや自分のコンピューターによって決まります。」", "「次はスマートフォンアプリです。スマートフォンからMacにタスクを任せ、手順を見守り、質問に答えられます。現在テスト中で、まだ公開されていません。」"], "note": "— Voik創業者 Ilya Ryabov氏"},
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Voikは無料ですか？",
            "a": "自分のAIを使う場合の7日間だけです（カード不要）。以後は月9ドル、AI込みプランは月29・49・99ドルです。"
          },
          {
            "q": "Voikは日本語に対応していますか？",
            "a": "アプリは日本語を含む10言語に対応しています。自分のAIを使う場合、日本語がMacでオフライン利用できればmacOSが音声を認識します。利用できない場合はAppleのオンライン認識かElevenLabsキーが必要です。開発元によると、Mac版には任意でダウンロードできる無料の聞き取り機能（12言語対応）もあります。"
          },
          {
            "q": "ローカルモデルには大容量メモリが必要ですか？",
            "a": "モデルとコンテキストによります。グラフィックメモリ24GiB未満のOllamaは標準で4kトークンです。Voikは最大32kを要求するとしており、4kより多くのメモリが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Voikは、音声でアプリを操作し、ローカルモデルを含めてモデルを自分で選びたいApple silicon搭載Macのユーザーに向いています。",
          "留意点：非常に新しく（最初のリリースは2026年12月31日付）、非公開ソースで、7日後は有料、開発元自身が誤りの可能性を認め、提供されない国があり、当サイトでは実機テストをしていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Voik公式サイト](https://voik.app)：機能、料金、質問、対象国。",
          "[プレスキット](https://voik.app/press/)：バージョン、要件、既知の制限。",
          "[プライバシーポリシー](https://voik.app/privacy/)と[利用規約](https://voik.app/terms/)：データと販売者。",
          "[Windowsページ](https://voik.app/windows/)：ベータの状況と制限。",
          "[GitHubリリース](https://github.com/tenlyra-ai/voik/releases)：日付。",
          "[Ollamaのコンテキスト長](https://docs.ollama.com/context-length)：メモリ別の標準値。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Vegaflowレビュー](/ja/power-local-llm/vegaflow-review)：内蔵モデルのMac音声エージェント。",
          "[MacのローカルAI画面操作エージェント](/ja/power-local-llm/best-local-computer-use-agents-for-mac)：厳選比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory)：その他のツール。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Voikレビュー：自分のOllamaモデルで使えるMac音声エージェント",
      "description": "Voikは音声でMacのアプリを開き、クリックと入力を行うエージェント。ローカルのOllamaモデルか自分のクラウドキーで使えます。料金、データの流れ、注意点を解説。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/voik-review",
      "inLanguage": "ja",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voik"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ja/power-local-llm/voik-review"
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
          "name": "Voik",
          "item": "https://www.promptquorum.com/ja/power-local-llm/voik-review"
        }
      ]
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Overview & Reference",
    "title": "Review do Voik: agente de voz para Mac com seu modelo no Ollama",
    "seoTitle": "Voik: agente de voz para Mac com seu modelo Ollama",
    "intro": "O Voik é um assistente de voz que trabalha nos apps do seu Mac: você diz o que quer e ele abre, clica e digita. Funciona com um plano que inclui o Claude, com sua própria chave na nuvem ou com um modelo local pelo Ollama ou programa compatível. É um software de código fechado para macOS 14 ou superior em Apple silicon, com uma versão beta para Windows. Esta análise trata dos modelos, do fluxo de dados, do preço e dos limites.",
    "metaDescription": "O Voik abre apps, clica e digita por voz no Mac, com um modelo local no Ollama ou sua chave na nuvem. Preço, fluxo de dados e limites.",
    "twitterDescription": "Review do Voik: agente de voz de código fechado para Mac que funciona com modelos locais do Ollama. Fontes conferidas, sem teste próprio.",
    "audience": "Usuários de Mac com Apple silicon que querem controlar apps por voz, talvez com um modelo local, e saber o que sai do computador e quanto custa.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voik review",
    "targetKeywords": [
      "voik review",
      "voik mac voice agent",
      "voik ollama",
      "voik price",
      "voik privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Voik é um agente de voz de código fechado para macOS 14 ou superior em Apple silicon que abre apps, clica e digita quando você pede, e pode usar um modelo local pelo Ollama.** Segundo o fabricante, com um modelo local, o pedido e o conteúdo da tela ficam no seu computador; com uma chave na nuvem ou um plano do Voik, vão para um provedor de IA. Depois de 7 dias grátis, a opção com sua própria IA custa US$ 9 por mês. A análise se baseia no site, nas políticas e na página de versões do fabricante, sem teste próprio.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Voik funciona com um modelo local?",
        "answer": "Sim, segundo o site: pelo Ollama ou outro programa compatível no seu computador, com um modelo capaz de chamar ferramentas. O Voik diz que pede ao Ollama até 32k tokens de contexto e que modelos locais pequenos ainda erram.",
        "bullets": [
          "Código fechado; segundo o fabricante, a versão para Mac é assinada e notarizada.",
          "US$ 9 por mês com sua IA após 7 dias grátis; planos com IA a partir de US$ 29.",
          "Última versão para Mac consultada: 0.3.1, publicada em 1º de janeiro de 2027."
        ],
        "updatedDate": "2027-01-01"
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
        "label": "Baixar o Voik",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-voik"
      },
      {
        "label": "Modelos e contexto",
        "anchor": "models-and-context"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {"label": "Do criador", "anchor": "from-the-maker"},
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Voik é um agente de voz de código fechado para Mac que opera apps por você, com plano do Voik, sua chave na nuvem ou um modelo local do Ollama."
          },
          {
            "type": "plain-terms",
            "text": "Você diz algo como “abra meu e-mail e encontre a fatura de dezembro”. O Voik lê a janela, executa os passos e confere o resultado; ele foi feito para perguntar antes de enviar, apagar ou publicar."
          }
        ],
        "items": [
          "Agente de voz para macOS 14 ou superior em Apple silicon; há uma beta para Windows; código fechado.",
          "Modelos locais funcionam pelo Ollama ou programa compatível e precisam aceitar chamadas de ferramentas.",
          "Com sua IA: 7 dias grátis sem cartão e depois US$ 9 por mês, além do que seu provedor cobrar.",
          "É um software inicial: o fabricante diz que pode errar e deixar passar um botão arriscado."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Voik",
        "content": "**Confira memória e modelo, o preço após os dias grátis e seu país.** Segundo o fabricante:",
        "items": [
          "Com menos de 24 GiB de memória gráfica, a [documentação do Ollama](https://docs.ollama.com/context-length) diz que ele dá por padrão 4k tokens de contexto a um modelo e recomenda pelo menos 64.000 para agentes. O Voik diz que pede até 32k; mais contexto exige mais memória.",
          "Nos testes práticos do fabricante, um modelo 4B deu conta de passos simples, mas ainda errou, segundo o fundador nos contou; não espere confiabilidade de modelos pequenos.",
          "O plano de US$ 9 é somado ao que um provedor na nuvem cobrar.",
          "O Voik não é oferecido em vários países, entre eles China (com Hong Kong e Macau), Rússia, Belarus e Irã, nem com modelo local; veja o [site](https://voik.app)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Voik",
        "content": [
          "**Baixe o app para Mac no site do fabricante.** O arquivo vem da página de versões do projeto no GitHub. A beta para Windows não é assinada e o Windows exibe um aviso. O fundador descreve o Voik como um agente de voz para Mac."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://voik.app)"
          },
          {
            "Item": "Download para Mac",
            "Link": "[Download para Mac](https://voik.app/download/mac)"
          },
          {
            "Item": "Beta para Windows",
            "Link": "[Beta para Windows](https://voik.app/windows/)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/tenlyra-ai/voik/releases)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://voik.app/privacy/)"
          }
        ],
        "note": "Não há licença de código aberto; o kit de imprensa diz que o código é fechado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Característica",
          "Voik"
        ],
        "rows": [
          {
            "Característica": "Versão",
            "Voik": "0.3.1 (Mac); 0.3.1 beta (Windows)"
          },
          {
            "Característica": "Última atualização",
            "Voik": "1º de janeiro de 2027"
          },
          {
            "Característica": "Licença",
            "Voik": "Proprietária (código fechado)"
          },
          {
            "Característica": "Plataformas",
            "Voik": "macOS 14 ou superior em Apple silicon; beta para Windows 10/11"
          },
          {
            "Característica": "Preço",
            "Voik": "US$ 9/mês com sua IA após 7 dias grátis; US$ 29, 49 ou 99 com IA"
          },
          {
            "Característica": "Fabricante",
            "Voik": "Ilya Ryabov (fundador); vendedor registrado em Astana, Cazaquistão"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voik",
        "title": "O que o Voik faz",
        "content": [
          "**O Voik transforma um pedido falado em cliques e digitação nos apps que você já usa.** Segundo o fabricante, ele lê a descrição em texto que o macOS fornece a leitores de tela, só faz captura quando ela não basta e confere a janela após cada ação. Precisa de permissões como microfone, reconhecimento de fala e acessibilidade.",
          "Também pode executar até três tarefas em segundo plano e guardar notas de projeto como arquivos de texto no Mac. Nada roda com o computador desligado ou em repouso."
        ]
      },
      "details": {
        "id": "models-and-context",
        "title": "Modelos e contexto",
        "content": [
          "**Você escolhe onde a IA roda: plano do Voik, sua chave ou seu computador.**",
          "A PromptQuorum não instalou o Voik nem executou um modelo com ele."
        ],
        "columns": [
          "Modo",
          "O que o fabricante diz"
        ],
        "rows": [
          {
            "Modo": "Plano do Voik",
            "O que o fabricante diz": "Claude; voz pela ElevenLabs; pedidos passam pelo servidor dele"
          },
          {
            "Modo": "Sua chave na nuvem",
            "O que o fabricante diz": "Claude, GPT, Gemini, Grok, Mistral, Meta Muse ou OpenRouter; vão direto ao provedor"
          },
          {
            "Modo": "Modelo local",
            "O que o fabricante diz": "Ollama ou programa compatível; exige chamadas de ferramentas; pede até 32k tokens"
          },
          {
            "Modo": "Voz com sua IA",
            "O que o fabricante diz": "Reconhecida pelo macOS no Mac se o seu idioma estiver disponível offline; ou por um download gratuito opcional"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, o servidor do fabricante não salva o conteúdo dos pedidos, sua tela nem sua voz.** Ele guarda e-mail, dispositivos, plano, situação do pagamento e uso."
        ],
        "items": [
          "No plano do Voik, o pedido, partes da tela e notas relacionadas passam pelo servidor dele até a Anthropic, e a voz vai para a ElevenLabs.",
          "Segundo o fabricante, o app para Mac também oferece uma voz gratuita e um reconhecimento de fala gratuito como downloads opcionais. Depois de baixados e com o ElevenLabs desligado, a fala é processada no Mac nos idiomas suportados; a voz exige macOS 15, e o Windows ainda não tem nenhum dos dois.",
          "Com sua chave na nuvem, vão direto ao provedor; com modelo local, ficam no seu computador e o servidor só confere a assinatura.",
          "Se o macOS não reconhecer seu idioma offline, você pode ativar o reconhecimento online da Apple, que envia o som à Apple; fica desligado até você aceitar.",
          "O fabricante diz que o Voik pergunta antes de enviar, apagar ou publicar e não aperta botões de pagamento que reconhece, mas pode deixar passar um, como um ícone sem rótulo.",
          "Com o microfone ligado, qualquer coisa dita por perto pode virar tarefa.",
          "O software é de código fechado, então essas afirmações não podem ser conferidas no código. A PromptQuorum não inspecionou o tráfego de rede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voik vs. alternativas",
        "content": [
          "Estes agentes de voz e de controle do computador também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Voik",
            "Escolha se": "Você quer controlar apps do Mac por voz com seu modelo do Ollama ou sua chave",
            "Preço": "US$ 9/mês após 7 dias; proprietário"
          },
          {
            "Ferramenta": "[localdive](/pt/power-local-llm/localdive-review)",
            "Escolha se": "Você quer um agente de voz grátis e de código aberto com modelos do Ollama",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[Vegaflow](/pt/power-local-llm/vegaflow-review)",
            "Escolha se": "Você quer um modelo embutido no aparelho no macOS 26",
            "Preço": "Sem preço informado; proprietário"
          }
        ]
      },
      "fromTheMaker": {"id": "from-the-maker", "title": "Do criador", "content": ["Ilya Ryabov, fundador do Voik, enviou este comentário à PromptQuorum. É o relato do próprio fabricante, não uma avaliação independente da PromptQuorum, e a PromptQuorum não testou o Voik.", "“Usei o Skydive da OpenAI em um plano Pro e, em cerca de dois dias de trabalho, meus limites tinham acabado. Isso é caro para algo que você quer usar o dia inteiro.”", "“Então criamos o Voik: um agente com o qual dá para continuar trabalhando e que permite conectar a IA que você escolher, seja com sua própria chave do Claude, GPT, Gemini ou outras, seja com um modelo local no seu próprio computador. Assim, quanto você pode usá-lo depende da sua chave ou do seu computador, não do nosso plano.”", "“Em seguida vêm os apps para celular: dar uma tarefa ao Mac pelo telefone, acompanhar os passos e responder às perguntas dele. Eles estão em testes e ainda não foram lançados.”"], "note": "— Ilya Ryabov, fundador do Voik"},
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Voik é grátis?",
            "a": "Só por 7 dias com sua própria IA, sem cartão. Depois são US$ 9 por mês; planos com IA custam US$ 29, 49 ou 99 por mês."
          },
          {
            "q": "Quais idiomas o Voik entende?",
            "a": "O app está em dez idiomas, entre eles português, inglês, alemão, francês, espanhol, chinês, japonês e coreano. Com sua IA, o macOS reconhece a fala se o idioma estiver disponível offline. Segundo o fabricante, o app para Mac também oferece um download gratuito e opcional de reconhecimento de fala para 12 idiomas."
          },
          {
            "q": "Preciso de muita memória para um modelo local?",
            "a": "Depende do modelo e do contexto. Abaixo de 24 GiB de memória gráfica, o Ollama usa 4k tokens por padrão; o Voik diz que pede até 32k, o que exige mais memória que 4k."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Voik serve a usuários de Mac com Apple silicon que querem operar apps por voz e escolher o modelo, inclusive um local.",
          "As ressalvas: é muito novo (a primeira versão é de 31 de dezembro de 2026), de código fechado, pago após 7 dias, pode errar segundo o fabricante, não é oferecido em todo lugar e não foi testado por nós."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Voik](https://voik.app): recursos, preços, perguntas e países.",
          "[Kit de imprensa](https://voik.app/press/): versões, requisitos e limites conhecidos.",
          "[Privacidade](https://voik.app/privacy/) e [termos](https://voik.app/terms/): dados e vendedor.",
          "[Página do Windows](https://voik.app/windows/): situação e limites da beta.",
          "[Versões no GitHub](https://github.com/tenlyra-ai/voik/releases): datas.",
          "[Tamanho de contexto no Ollama](https://docs.ollama.com/context-length): padrão conforme a memória gráfica."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Review do Vegaflow](/pt/power-local-llm/vegaflow-review): agente de voz para Mac com modelo embutido.",
          "[Agentes de IA local para controlar o Mac](/pt/power-local-llm/best-local-computer-use-agents-for-mac): seleção comparada.",
          "[Diretório de apps de IA local](/pt/directory): mais ferramentas."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Review do Voik: agente de voz para Mac com seu modelo no Ollama",
      "description": "O Voik abre apps, clica e digita por voz no Mac, com um modelo local no Ollama ou sua chave na nuvem. Preço, fluxo de dados e limites.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/voik-review",
      "inLanguage": "pt-BR",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voik"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/pt/power-local-llm/voik-review"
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
          "name": "Voik",
          "item": "https://www.promptquorum.com/pt/power-local-llm/voik-review"
        }
      ]
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Overview & Reference",
    "title": "مراجعة Voik: وكيل صوتي لنظام Mac يعمل بنموذج Ollama الخاص بك",
    "seoTitle": "مراجعة Voik: وكيل صوتي لنظام Mac مع نماذج Ollama",
    "intro": "Voik مساعد صوتي يعمل داخل تطبيقات Mac: تقول ما تريد فيفتح وينقر ويكتب. يعمل بخطة تتضمن Claude، أو بمفتاحك السحابي، أو بنموذج محلي عبر Ollama أو برنامج متوافق. وهو برنامج مغلق المصدر لنظام macOS 14 أو أحدث على Apple silicon، مع نسخة تجريبية لنظام Windows. تتناول هذه المراجعة النماذج ومسار البيانات والسعر والحدود.",
    "metaDescription": "يفتح Voik التطبيقات وينقر ويكتب بأمر صوتي على Mac، بنموذج Ollama محلي أو بمفتاحك السحابي. السعر ومسار البيانات والحدود.",
    "twitterDescription": "مراجعة Voik: وكيل صوتي مغلق المصدر لنظام Mac يعمل مع نماذج Ollama المحلية. تحققنا من المصادر ولم نختبره بأنفسنا.",
    "audience": "مستخدمو Mac بمعالجات Apple silicon الذين يريدون تشغيل التطبيقات بالصوت، ربما بنموذج محلي، ومعرفة ما يغادر الجهاز وتكلفته.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voik review",
    "targetKeywords": [
      "voik review",
      "voik mac voice agent",
      "voik ollama",
      "voik price",
      "voik privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Voik وكيل صوتي مغلق المصدر لنظام macOS 14 أو أحدث على Apple silicon، يفتح التطبيقات وينقر ويكتب عند طلبك، ويمكنه استخدام نموذج محلي عبر Ollama.** وبحسب المطوّر، مع النموذج المحلي يبقى الطلب ومحتوى الشاشة على جهازك؛ ومع مفتاح سحابي أو خطة Voik يُرسلان إلى مزود ذكاء اصطناعي. بعد 7 أيام مجانية يكلف خيار استخدام ذكائك الخاص 9 دولارات شهرياً. تستند المراجعة إلى موقع المطوّر وسياساته وصفحة الإصدارات، دون اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Voik بنموذج محلي؟",
        "answer": "نعم بحسب موقعه: عبر Ollama أو برنامج متوافق على جهازك، مع نموذج يستطيع استدعاء الأدوات. يقول Voik إنه يطلب من Ollama سياقاً يصل إلى 32 ألف رمز، وإن النماذج المحلية الصغيرة ما زالت تخطئ.",
        "bullets": [
          "مغلق المصدر؛ ويقول المطوّر إن نسخة Mac موقّعة وموثّقة.",
          "9 دولارات شهرياً مع ذكائك الخاص بعد 7 أيام مجانية؛ والخطط المتضمنة للذكاء الاصطناعي من 29 دولاراً.",
          "أحدث إصدار Mac اطلعنا عليه: 0.3.1، صدر في 1 يناير 2027."
        ],
        "updatedDate": "2027-01-01"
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
        "label": "تنزيل Voik",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-voik"
      },
      {
        "label": "النماذج والسياق",
        "anchor": "models-and-context"
      },
      {
        "label": "الخصوصية والحدود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {"label": "من المطوّر", "anchor": "from-the-maker"},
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voik وكيل صوتي مغلق المصدر لنظام Mac يشغّل التطبيقات نيابة عنك، بخطة Voik أو بمفتاحك السحابي أو بنموذج Ollama محلي."
          },
          {
            "type": "plain-terms",
            "text": "تقول مثلاً «افتح بريدي وابحث عن فاتورة ديسمبر». يقرأ Voik النافذة وينفذ الخطوات ويتحقق من النتيجة، وهو مصمم ليسأل قبل الإرسال أو الحذف أو النشر."
          }
        ],
        "items": [
          "وكيل صوتي لنظام macOS 14 أو أحدث على Apple silicon؛ توجد نسخة تجريبية لنظام Windows؛ مغلق المصدر.",
          "تعمل النماذج المحلية عبر Ollama أو برنامج متوافق ويجب أن تدعم استدعاء الأدوات.",
          "مع ذكائك الخاص: 7 أيام مجانية دون بطاقة ثم 9 دولارات شهرياً، إضافة إلى رسوم المزود.",
          "برنامج في مرحلة مبكرة: يقول المطوّر إنه قد يخطئ وقد يفوته زر خطِر."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Voik",
        "content": "**تحقق من الذاكرة والنموذج، والسعر بعد الأيام المجانية، وبلدك.** بحسب المطوّر:",
        "items": [
          "تفيد [وثائق Ollama](https://docs.ollama.com/context-length) بأنه عند ذاكرة رسومية أقل من 24 غيبيبايت يمنح النموذج 4 آلاف رمز سياق افتراضياً، وينصح للوكلاء بما لا يقل عن 64,000. ويقول Voik إنه يطلب حتى 32 ألفاً؛ والسياق الأكبر يحتاج ذاكرة أكبر.",
          "أخبرنا المؤسس أن نموذجاً بحجم 4B أنجز خطوات بسيطة في اختباراتهم التدريبية لكنه ظل يخطئ؛ لا تتوقع موثوقية من النماذج الصغيرة.",
          "رسوم 9 دولارات تُضاف إلى ما يتقاضاه المزود السحابي.",
          "لا يُقدَّم Voik في عدة دول منها الصين (مع هونغ كونغ وماكاو) وروسيا وبيلاروسيا وإيران وسوريا واليمن، حتى مع نموذج محلي؛ راجع [الموقع](https://voik.app)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "تنزيل Voik",
        "content": [
          "**نزّل تطبيق Mac من موقع المطوّر.** يأتي الملف من صفحة إصدارات المشروع على GitHub. النسخة التجريبية لنظام Windows غير موقّعة لذا يظهر تحذير. ويصف المؤسس Voik بأنه وكيل صوتي لنظام Mac."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[الموقع](https://voik.app)"
          },
          {
            "البند": "تنزيل Mac",
            "الرابط": "[تنزيل Mac](https://voik.app/download/mac)"
          },
          {
            "البند": "نسخة Windows التجريبية",
            "الرابط": "[نسخة Windows التجريبية](https://voik.app/windows/)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/tenlyra-ai/voik/releases)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://voik.app/privacy/)"
          }
        ],
        "note": "لا توجد رخصة مفتوحة المصدر؛ ويذكر الملف الصحفي أن الشيفرة مغلقة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "Voik"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Voik": "0.3.1 (Mac)؛ 0.3.1 تجريبي (Windows)"
          },
          {
            "الخاصية": "آخر تحديث",
            "Voik": "1 يناير 2027"
          },
          {
            "الخاصية": "الرخصة",
            "Voik": "احتكارية (مغلقة المصدر)"
          },
          {
            "الخاصية": "المنصات",
            "Voik": "macOS 14 أو أحدث على Apple silicon؛ Windows 10/11 تجريبي"
          },
          {
            "الخاصية": "السعر",
            "Voik": "9 دولارات شهرياً مع ذكائك بعد 7 أيام؛ 29 أو 49 أو 99 مع الذكاء"
          },
          {
            "الخاصية": "المطوّر",
            "Voik": "Ilya Ryabov (المؤسس)؛ البائع مسجل في أستانا، كازاخستان"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voik",
        "title": "ماذا يفعل Voik",
        "content": [
          "**يحوّل Voik الطلب المنطوق إلى نقرات وكتابة داخل تطبيقاتك.** يقول المطوّر إنه يقرأ الوصف النصي الذي يوفره macOS لقارئات الشاشة، ولا يلتقط صورة للشاشة إلا عند الحاجة، ويتحقق من النافذة بعد كل إجراء. يحتاج أذونات منها الميكروفون والتعرف على الكلام وتسهيلات الاستخدام.",
          "ويمكنه تشغيل حتى ثلاث مهام في الخلفية وحفظ ملاحظات المشاريع في ملفات نصية على Mac. لا يعمل شيء والجهاز مطفأ أو نائم."
        ]
      },
      "details": {
        "id": "models-and-context",
        "title": "النماذج والسياق",
        "content": [
          "**أنت تختار أين يعمل الذكاء الاصطناعي: خطة Voik أو مفتاحك أو جهازك.**",
          "لم تثبّت PromptQuorum برنامج Voik ولم تشغّل معه أي نموذج."
        ],
        "columns": [
          "الوضع",
          "ما يقوله المطوّر"
        ],
        "rows": [
          {
            "الوضع": "خطة Voik",
            "ما يقوله المطوّر": "Claude؛ الصوت عبر ElevenLabs؛ تمر الطلبات بخادم المطوّر"
          },
          {
            "الوضع": "مفتاحك السحابي",
            "ما يقوله المطوّر": "Claude أو GPT أو Gemini أو Grok أو Mistral أو Meta Muse أو OpenRouter؛ مباشرة إلى المزود"
          },
          {
            "الوضع": "نموذج محلي",
            "ما يقوله المطوّر": "Ollama أو برنامج متوافق؛ يلزم استدعاء الأدوات؛ يطلب حتى 32 ألف رمز"
          },
          {
            "الوضع": "الصوت مع ذكائك",
            "ما يقوله المطوّر": "يتعرف عليه macOS على الجهاز إذا كانت لغتك متاحة دون اتصال؛ أو عبر تنزيل مجاني اختياري"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب سياسة الخصوصية، لا يحفظ خادم المطوّر محتوى الطلبات ولا شاشتك ولا صوتك.** ويحفظ البريد والأجهزة والخطة وحالة الدفع والاستهلاك."
        ],
        "items": [
          "في خطة Voik يمر الطلب وأجزاء من الشاشة والملاحظات ذات الصلة عبر خادمه إلى Anthropic، ويذهب الصوت إلى ElevenLabs.",
          "بحسب المطوّر، يقدّم تطبيق Mac أيضاً صوتاً مجانياً وخاصية مجانية للتعرف على الكلام كتنزيلين اختياريين. وبعد تنزيلهما مع إيقاف ElevenLabs يُعالَج الكلام على جهاز Mac باللغات التي يدعمانها؛ ويحتاج الصوت إلى macOS 15، ولا يتوفر أي منهما على Windows بعد.",
          "مع مفتاحك السحابي تذهب مباشرة إلى المزود؛ ومع النموذج المحلي تبقى على جهازك ويتحقق الخادم من الاشتراك فقط.",
          "إذا لم يتعرف macOS على لغتك دون اتصال، يمكنك تفعيل خدمة Apple عبر الإنترنت التي ترسل الصوت إلى Apple؛ وهي معطلة حتى توافق.",
          "يقول المطوّر إن Voik يسأل قبل الإرسال أو الحذف أو النشر ولا يضغط أزرار الدفع التي يتعرف عليها، لكنه قد يفوته زر، مثل أيقونة بلا تسمية.",
          "ما دام الميكروفون مفعلاً فقد يتحول أي كلام قريب إلى مهمة.",
          "البرنامج مغلق المصدر فلا يمكن التحقق من هذه الأقوال في الشيفرة. لم تفحص PromptQuorum حركة الشبكة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voik مقابل البدائل",
        "content": [
          "هذه الوكلاء الصوتية ووكلاء التحكم بالحاسوب موجودة أيضاً في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Voik",
            "اخترها إذا": "أردت التحكم بتطبيقات Mac صوتياً بنموذج Ollama أو مفتاحك",
            "السعر": "9 دولارات شهرياً بعد 7 أيام؛ احتكاري"
          },
          {
            "الأداة": "[localdive](/ar/power-local-llm/localdive-review)",
            "اخترها إذا": "أردت وكيلاً صوتياً مجانياً مفتوح المصدر على نماذج Ollama",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Vegaflow](/ar/power-local-llm/vegaflow-review)",
            "اخترها إذا": "أردت نموذجاً مدمجاً على الجهاز في macOS 26",
            "السعر": "لا سعر معلن؛ احتكاري"
          }
        ]
      },
      "fromTheMaker": {"id": "from-the-maker", "title": "من المطوّر", "content": ["أرسل Ilya Ryabov، مؤسس Voik، هذا التعليق إلى PromptQuorum. وهو رواية المطوّر نفسه، وليس تقييماً مستقلاً من PromptQuorum، كما أن PromptQuorum لم تختبر Voik.", "“استخدمت Skydive من OpenAI على خطة Pro، وخلال نحو يومين من العمل نفدت حدود استخدامي. هذا مكلف لشيء تريد استخدامه طوال اليوم.”", "“لذلك صنعنا Voik: وكيلاً يمكنك مواصلة العمل معه، ويتيح لك ربط الذكاء الاصطناعي الذي تختاره، سواء بمفتاحك الخاص لـ Claude أو GPT أو Gemini أو غيرها، أو بنموذج محلي على حاسوبك. وعندها يعتمد مقدار استخدامك له على مفتاحك أو حاسوبك، لا على خطتنا.”", "“والخطوة التالية تطبيقات الهاتف: أن تكلّف جهاز Mac بمهمة من الهاتف، وتتابع الخطوات وتجيب عن أسئلته. وهي قيد الاختبار الآن ولم تُطرح بعد.”"], "note": "— Ilya Ryabov، مؤسس Voik"},
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Voik مجاني؟",
            "a": "لمدة 7 أيام فقط مع ذكائك الخاص ودون بطاقة. بعدها 9 دولارات شهرياً؛ والخطط المتضمنة للذكاء 29 أو 49 أو 99 دولاراً شهرياً."
          },
          {
            "q": "ما اللغات التي يفهمها Voik؟",
            "a": "التطبيق متاح بعشر لغات منها الإنجليزية والألمانية والفرنسية والإسبانية والبرتغالية والصينية واليابانية والكورية، وليست العربية من بينها بحسب قائمة المطوّر. وبحسب المطوّر، يقدّم تطبيق Mac أيضاً تنزيلاً مجانياً اختيارياً للتعرف على الكلام بـ 12 لغة."
          },
          {
            "q": "هل يحتاج النموذج المحلي إلى ذاكرة كبيرة؟",
            "a": "يعتمد على النموذج والسياق. يستخدم Ollama 4 آلاف رمز افتراضياً تحت 24 غيبيبايت من الذاكرة الرسومية، ويقول Voik إنه يطلب حتى 32 ألفاً، وذلك يحتاج ذاكرة أكبر."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Voik مستخدمي Mac بمعالجات Apple silicon الذين يريدون تشغيل التطبيقات بالصوت واختيار النموذج، بما فيه المحلي.",
          "التحفظات: حديث جداً (أول إصدار مؤرخ 31 ديسمبر 2026)، ومغلق المصدر، ومدفوع بعد 7 أيام، وقد يخطئ بحسب مطوّره، ولا يُقدَّم في كل مكان، ولم نختبره عملياً."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Voik](https://voik.app): المزايا والأسعار والأسئلة والدول.",
          "[الملف الصحفي](https://voik.app/press/): الإصدارات والمتطلبات والحدود المعروفة.",
          "[سياسة الخصوصية](https://voik.app/privacy/) و[الشروط](https://voik.app/terms/): البيانات والبائع.",
          "[صفحة Windows](https://voik.app/windows/): حالة النسخة التجريبية.",
          "[إصدارات GitHub](https://github.com/tenlyra-ai/voik/releases): التواريخ.",
          "[طول السياق في Ollama](https://docs.ollama.com/context-length): القيمة الافتراضية حسب الذاكرة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Vegaflow](/ar/power-local-llm/vegaflow-review): وكيل صوتي لنظام Mac بنموذج مدمج.",
          "[وكلاء الذكاء الاصطناعي المحلي للتحكم بـ Mac](/ar/power-local-llm/best-local-computer-use-agents-for-mac): مقارنة مختارة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "مراجعة Voik: وكيل صوتي لنظام Mac يعمل بنموذج Ollama الخاص بك",
      "description": "يفتح Voik التطبيقات وينقر ويكتب بأمر صوتي على Mac، بنموذج Ollama محلي أو بمفتاحك السحابي. السعر ومسار البيانات والحدود.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/voik-review",
      "inLanguage": "ar",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voik"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ar/power-local-llm/voik-review"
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
          "name": "Voik",
          "item": "https://www.promptquorum.com/ar/power-local-llm/voik-review"
        }
      ]
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Overview & Reference",
    "title": "Voik 评测：可用你自己的 Ollama 模型的 Mac 语音智能体",
    "seoTitle": "Voik 评测：可接 Ollama 模型的 Mac 语音智能体",
    "intro": "Voik 是一款在 Mac 应用中干活的语音助手：你说出需求，它就打开、点击和输入。它可以使用包含 Claude 的套餐、你自己的云端密钥，或通过 Ollama 等兼容程序运行的本地模型。它是闭源软件，适用于 Apple 芯片上的 macOS 14 或更新版本，另有 Windows 测试版。本文介绍模型、数据流向、价格与限制。",
    "metaDescription": "Voik 在 Mac 上用语音打开应用、点击和输入，可接本地 Ollama 模型或自己的云端密钥。本文说明价格、数据流向、安全确认和限制。",
    "twitterDescription": "Voik 评测：支持本地 Ollama 模型的闭源 Mac 语音智能体。已核对来源，未实机测试。",
    "audience": "希望用语音操作应用、可能使用本地模型，并想知道哪些数据会离开电脑、费用多少的 Apple 芯片 Mac 用户。",
    "readTime": "阅读约 5 分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voik review",
    "targetKeywords": [
      "voik review",
      "voik mac voice agent",
      "voik ollama",
      "voik price",
      "voik privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Voik 是一款闭源语音智能体，适用于 Apple 芯片上的 macOS 14 或更新版本，能按你的要求打开应用、点击和输入，也可通过 Ollama 使用本地模型。**据开发者称，使用本地模型时，请求和屏幕内容留在你的电脑上；使用云端密钥或 Voik 套餐时，会发送给 AI 服务商。免费 7 天后，自带 AI 的方案每月 9 美元。本文依据开发者网站、政策和发布页面，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Voik 能用本地模型吗？",
        "answer": "据官网介绍可以：通过电脑上的 Ollama 或其他兼容程序，且模型须支持工具调用。Voik 称会向 Ollama 请求最多 32k 上下文，小型本地模型仍会出错。",
        "bullets": [
          "闭源；据开发者称 Mac 版已签名并公证。",
          "自带 AI：免费 7 天后每月 9 美元；含 AI 套餐 29 美元起。",
          "查阅到的最新 Mac 版本：0.3.1，2027年1月1日发布。"
        ],
        "updatedDate": "2027-01-01"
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
        "label": "下载 Voik",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-voik"
      },
      {
        "label": "模型与上下文",
        "anchor": "models-and-context"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
        "anchor": "vs-alternatives"
      },
      {"label": "开发者的话", "anchor": "from-the-maker"},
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voik 是一款闭源的 Mac 语音智能体，可使用 Voik 套餐、自己的云端密钥或本地 Ollama 模型替你操作应用。"
          },
          {
            "type": "plain-terms",
            "text": "比如你说“打开邮件，找到 12 月的发票”，Voik 会读取窗口、执行步骤并检查结果；按设计，它在发送、删除或发布前会先询问。"
          }
        ],
        "items": [
          "适用于 Apple 芯片上 macOS 14 或更新版本的语音智能体；有 Windows 测试版；闭源。",
          "本地模型通过 Ollama 或兼容程序运行，且须支持工具调用。",
          "自带 AI：免费 7 天无需银行卡，之后每月 9 美元，另付服务商费用。",
          "软件尚处早期：开发者称它可能出错，也可能漏掉有风险的按钮。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Voik 之前",
        "content": "**请先确认内存与模型、免费期后的价格以及你所在的地区。**据开发者称：",
        "items": [
          "据 [Ollama 文档](https://docs.ollama.com/context-length)，显存低于 24 GiB 时默认只给模型 4k 上下文，而智能体建议至少 64,000。Voik 称会自行请求最多 32k；上下文越大，占用内存越多。",
          "创始人告诉我们，在其练习测试中，4B 模型能完成简单步骤但仍会出错；不要指望小模型可靠。",
          "9 美元套餐费与云端服务商费用分开计算。",
          "Voik 不在部分国家和地区提供，包括中国大陆、香港、澳门、俄罗斯、白俄罗斯和伊朗，使用本地模型也同样受限；详见[官网](https://voik.app)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "下载 Voik",
        "content": [
          "**请从开发者官网下载 Mac 版。**文件来自项目的 GitHub 发布页。Windows 测试版未签名，系统会弹出警告。创始人将 Voik 描述为面向 Mac 的语音智能体。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://voik.app)"
          },
          {
            "项目": "Mac 下载",
            "链接": "[Mac 下载](https://voik.app/download/mac)"
          },
          {
            "项目": "Windows 测试版",
            "链接": "[Windows 测试版](https://voik.app/windows/)"
          },
          {
            "项目": "版本发布",
            "链接": "[版本发布](https://github.com/tenlyra-ai/voik/releases)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://voik.app/privacy/)"
          }
        ],
        "note": "不提供开源许可证；新闻资料包写明源代码不公开。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Voik"
        ],
        "rows": [
          {
            "属性": "版本",
            "Voik": "0.3.1（Mac）；0.3.1 测试版（Windows）"
          },
          {
            "属性": "最近更新",
            "Voik": "2027年1月1日"
          },
          {
            "属性": "许可证",
            "Voik": "专有（闭源）"
          },
          {
            "属性": "平台",
            "Voik": "Apple 芯片上的 macOS 14+；Windows 10/11 测试版"
          },
          {
            "属性": "价格",
            "Voik": "自带 AI 免费 7 天后每月 9 美元；含 AI 为 29、49 或 99 美元"
          },
          {
            "属性": "开发者",
            "Voik": "Ilya Ryabov（创始人）；销售主体注册于哈萨克斯坦阿斯塔纳"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voik",
        "title": "Voik 能做什么",
        "content": [
          "**Voik 把口头请求变成你常用应用中的点击和输入。**据开发者称，它读取 macOS 提供给屏幕阅读器的文字描述，仅在不够时截图，并在每步操作后检查窗口。需要麦克风、语音识别和辅助功能等权限。",
          "它还能在后台运行最多三个任务，并把项目笔记以纯文本文件保存在 Mac 上。电脑关机或睡眠时不会运行任何任务。"
        ]
      },
      "details": {
        "id": "models-and-context",
        "title": "模型与上下文",
        "content": [
          "**AI 在哪里运行由你选择：Voik 套餐、自己的密钥或自己的电脑。**",
          "PromptQuorum 未安装 Voik，也未用它运行任何模型。"
        ],
        "columns": [
          "模式",
          "开发者说明"
        ],
        "rows": [
          {
            "模式": "Voik 套餐",
            "开发者说明": "Claude；语音经 ElevenLabs；请求经开发者服务器"
          },
          {
            "模式": "自己的云端密钥",
            "开发者说明": "Claude、GPT、Gemini、Grok、Mistral、Meta Muse 或 OpenRouter；直连服务商"
          },
          {
            "模式": "本地模型",
            "开发者说明": "Ollama 或兼容程序；须支持工具调用；最多请求 32k"
          },
          {
            "模式": "自带 AI 时的语音",
            "开发者说明": "若语言支持离线，由 macOS 在本机识别；或使用可选的免费下载组件"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据隐私政策，开发者服务器不保存请求内容、屏幕或语音。**它保存邮箱、设备、套餐、付款状态和用量。"
        ],
        "items": [
          "使用 Voik 套餐时，请求、部分屏幕内容和相关笔记经其服务器发给 Anthropic，语音发给 ElevenLabs。",
          "据开发者称，Mac 版还提供可选下载的免费语音和免费语音识别。下载后并关闭 ElevenLabs，所支持语言的语音在 Mac 本机处理；语音功能需要 macOS 15，Windows 版目前两者都没有。",
          "使用自己的云端密钥时直接发给该服务商；使用本地模型时留在本机，服务器只核对订阅。",
          "若 macOS 无法离线识别你的语言，可开启 Apple 在线识别，声音会发送给 Apple；未经同意默认关闭。",
          "开发者称 Voik 在发送、删除或发布前会询问，且不会点击识别出的付款按钮，但可能漏掉，例如没有标签的图标。",
          "麦克风开启时，附近说的话可能被当成任务。",
          "软件闭源，上述说明无法从代码核实。PromptQuorum 未检查网络流量。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voik 与替代方案",
        "content": [
          "目录中还收录了以下语音和电脑操作智能体。"
        ],
        "columns": [
          "工具",
          "适合情形",
          "价格"
        ],
        "rows": [
          {
            "工具": "Voik",
            "适合情形": "想用自己的 Ollama 模型或密钥语音控制 Mac 应用",
            "价格": "7 天后每月 9 美元；专有"
          },
          {
            "工具": "[localdive](/zh/power-local-llm/localdive-review)",
            "适合情形": "想要基于 Ollama 模型的免费开源语音智能体",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Vegaflow](/zh/power-local-llm/vegaflow-review)",
            "适合情形": "想在 macOS 26 上使用内置设备端模型",
            "价格": "未标明价格；专有"
          }
        ]
      },
      "fromTheMaker": {"id": "from-the-maker", "title": "开发者的话", "content": ["Voik 创始人 Ilya Ryabov 向 PromptQuorum 发来了这段评论。这是开发者本人的说法，并非 PromptQuorum 的独立评价，PromptQuorum 也未测试过 Voik。", "“我用 Pro 套餐使用 OpenAI 的 Skydive，工作大约两天，额度就用完了。对于一个想整天使用的工具来说，这太贵了。”", "“所以我们做了 Voik：一个可以让你持续工作的智能体，并且可以接入你选择的 AI，无论是用你自己的 Claude、GPT、Gemini 等密钥，还是用你自己电脑上的本地模型。这样一来，能用多少取决于你自己的密钥或电脑，而不是我们的套餐。”", "“接下来是手机应用：用手机给 Mac 布置任务，查看执行步骤并回答它的问题。这些应用目前正在测试，尚未发布。”"], "note": "— Voik 创始人 Ilya Ryabov"},
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Voik 免费吗？",
            "a": "仅自带 AI 时免费 7 天，无需银行卡。之后每月 9 美元；含 AI 套餐每月 29、49 或 99 美元。"
          },
          {
            "q": "Voik 支持哪些语言？",
            "a": "应用提供十种语言，包括中文、英语、德语、法语、西班牙语、葡萄牙语、日语和韩语。自带 AI 时，语言支持离线才由 macOS 识别。据开发者称，Mac 版还提供可选的免费语音识别下载，支持 12 种语言。"
          },
          {
            "q": "本地模型需要很大内存吗？",
            "a": "取决于模型和上下文。显存低于 24 GiB 时 Ollama 默认 4k；Voik 称最多请求 32k，这比 4k 占用更多内存。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Voik 适合想用语音操作应用、并自行选择模型（包括本地模型）的 Apple 芯片 Mac 用户。",
          "需要注意：它非常新（首个版本日期为 2026年12月31日）、闭源、7 天后收费、开发者称可能出错、部分地区不提供，且本站未实机测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Voik 官网](https://voik.app)：功能、价格、问答和地区。",
          "[新闻资料包](https://voik.app/press/)：版本、要求和已知限制。",
          "[隐私政策](https://voik.app/privacy/)与[条款](https://voik.app/terms/)：数据与销售方。",
          "[Windows 页面](https://voik.app/windows/)：测试版状态与限制。",
          "[GitHub 发布页](https://github.com/tenlyra-ai/voik/releases)：版本日期。",
          "[Ollama 上下文长度](https://docs.ollama.com/context-length)：按显存的默认值。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Vegaflow 评测](/zh/power-local-llm/vegaflow-review)：内置模型的 Mac 语音智能体。",
          "[Mac 本地 AI 电脑操作智能体](/zh/power-local-llm/best-local-computer-use-agents-for-mac)：精选对比。",
          "[本地 AI 应用目录](/zh/directory)：更多工具。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Voik 评测：可用你自己的 Ollama 模型的 Mac 语音智能体",
      "description": "Voik 在 Mac 上用语音打开应用、点击和输入，可接本地 Ollama 模型或自己的云端密钥。本文说明价格、数据流向、安全确认和限制。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/voik-review",
      "inLanguage": "zh",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voik"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/zh/power-local-llm/voik-review"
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
          "name": "Voik",
          "item": "https://www.promptquorum.com/zh/power-local-llm/voik-review"
        }
      ]
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Overview & Reference",
    "title": "Voik 리뷰: 내 Ollama 모델로 쓰는 Mac 음성 에이전트",
    "seoTitle": "Voik 리뷰: Ollama 모델로 쓰는 Mac 음성 에이전트",
    "intro": "Voik는 Mac의 앱에서 작업하는 음성 비서입니다. 원하는 일을 말하면 앱을 열고 클릭하고 입력합니다. Claude가 포함된 요금제, 본인의 클라우드 키, 또는 Ollama 같은 호환 프로그램의 로컬 모델로 작동합니다. Apple silicon의 macOS 14 이상용 비공개 소스 소프트웨어이며 Windows는 베타입니다. 이 글은 모델, 데이터 흐름, 가격, 한계를 다룹니다.",
    "metaDescription": "Voik는 Mac에서 음성으로 앱을 열고 클릭하고 입력합니다. 로컬 Ollama 모델이나 본인의 클라우드 키를 사용할 수 있습니다. 가격, 데이터 흐름, 한계를 정리했습니다.",
    "twitterDescription": "Voik 리뷰: 로컬 Ollama 모델을 지원하는 비공개 소스 Mac 음성 에이전트. 출처를 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "음성으로 앱을 조작하고 싶고, 로컬 모델 사용 여부와 외부로 나가는 데이터, 비용을 알고 싶은 Apple silicon Mac 사용자.",
    "readTime": "5분 분량",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voik review",
    "targetKeywords": [
      "voik review",
      "voik mac voice agent",
      "voik ollama",
      "voik price",
      "voik privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Voik는 Apple silicon의 macOS 14 이상에서 작동하는 비공개 소스 음성 에이전트로, 요청하면 앱을 열고 클릭하고 입력하며 Ollama를 통한 로컬 모델도 사용할 수 있습니다.** 제작사에 따르면 로컬 모델을 쓰면 요청과 화면 내용이 컴퓨터에 남고, 클라우드 키나 Voik 요금제를 쓰면 AI 제공업체로 전송됩니다. 7일 무료 이후 본인 AI 방식은 월 9달러입니다. 이 리뷰는 제작사 웹사이트, 정책, 릴리스 페이지를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Voik는 로컬 모델로 작동합니까?",
        "answer": "웹사이트에 따르면 그렇습니다. 컴퓨터의 Ollama 또는 호환 프로그램을 통해, 도구 호출이 가능한 모델로 작동합니다. Voik는 Ollama에 최대 32k 토큰의 컨텍스트를 요청한다고 밝혔으며, 작은 로컬 모델은 여전히 실수합니다.",
        "bullets": [
          "비공개 소스이며, 제작사에 따르면 Mac 빌드는 서명 및 공증되었습니다.",
          "본인 AI 사용 시 7일 무료 후 월 9달러, AI 포함 요금제는 29달러부터입니다.",
          "확인한 최신 Mac 버전: 2027년 1월 1일 공개된 0.3.1."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Voik 다운로드",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-voik"
      },
      {
        "label": "모델과 컨텍스트",
        "anchor": "models-and-context"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {"label": "제작사의 말", "anchor": "from-the-maker"},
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voik는 Voik 요금제, 본인의 클라우드 키 또는 로컬 Ollama 모델로 앱을 대신 조작하는 비공개 소스 Mac 음성 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "예를 들어 ‘메일을 열어 12월 청구서를 찾아 줘’라고 말하면 Voik가 창을 읽고 단계를 실행한 뒤 결과를 확인합니다. 전송, 삭제, 게시 전에는 묻도록 설계되었습니다."
          }
        ],
        "items": [
          "Apple silicon의 macOS 14 이상용 음성 에이전트이며 Windows는 베타, 비공개 소스입니다.",
          "로컬 모델은 Ollama 또는 호환 프로그램에서 실행되며 도구 호출을 지원해야 합니다.",
          "본인 AI 사용 시 카드 없이 7일 무료, 이후 월 9달러에 제공업체 요금이 추가됩니다.",
          "초기 소프트웨어로, 제작사는 실수하거나 위험한 버튼을 놓칠 수 있다고 밝힙니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Voik 설치 전 확인 사항",
        "content": "**메모리와 모델, 무료 기간 이후 가격, 거주 국가를 확인하십시오.** 제작사에 따르면 다음과 같습니다.",
        "items": [
          "[Ollama 문서](https://docs.ollama.com/context-length)에 따르면 그래픽 메모리가 24GiB 미만이면 기본 컨텍스트는 4k 토큰이며, 에이전트에는 64,000 이상을 권장합니다. Voik는 최대 32k를 직접 요청한다고 밝혔으며, 컨텍스트가 클수록 메모리가 더 필요합니다.",
          "창업자에 따르면 연습 테스트에서 4B 모델은 간단한 단계는 처리했지만 여전히 실수했습니다. 소형 모델의 신뢰성을 기대하지 마십시오.",
          "월 9달러는 클라우드 제공업체 요금과 별도입니다.",
          "중국(홍콩·마카오 포함), 러시아, 벨라루스, 이란 등 일부 국가에서는 로컬 모델이라도 제공되지 않습니다. [웹사이트](https://voik.app)를 확인하십시오. 한국 사용자는 Mac에서 한국어 오프라인 음성 인식이 가능한지도 확인하십시오."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Voik 다운로드",
        "content": [
          "**제작사 웹사이트에서 Mac 앱을 내려받으십시오.** 파일은 프로젝트의 GitHub 릴리스 페이지에서 제공됩니다. Windows 베타는 서명되지 않아 경고가 표시됩니다. 창업자는 Voik를 Mac용 음성 에이전트라고 설명합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://voik.app)"
          },
          {
            "항목": "Mac 다운로드",
            "링크": "[Mac 다운로드](https://voik.app/download/mac)"
          },
          {
            "항목": "Windows 베타",
            "링크": "[Windows 베타](https://voik.app/windows/)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/tenlyra-ai/voik/releases)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://voik.app/privacy/)"
          }
        ],
        "note": "오픈 소스 라이선스는 없으며, 보도 자료에는 소스 코드가 비공개라고 적혀 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Voik"
        ],
        "rows": [
          {
            "속성": "버전",
            "Voik": "0.3.1(Mac), 0.3.1 베타(Windows)"
          },
          {
            "속성": "최근 업데이트",
            "Voik": "2027년 1월 1일"
          },
          {
            "속성": "라이선스",
            "Voik": "독점(비공개 소스)"
          },
          {
            "속성": "플랫폼",
            "Voik": "Apple silicon의 macOS 14 이상, Windows 10/11 베타"
          },
          {
            "속성": "가격",
            "Voik": "본인 AI 7일 무료 후 월 9달러, AI 포함 29·49·99달러"
          },
          {
            "속성": "제작자",
            "Voik": "Ilya Ryabov(창업자), 판매자는 카자흐스탄 아스타나에 등록"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voik",
        "title": "Voik의 기능",
        "content": [
          "**Voik는 말로 한 요청을 평소 쓰는 앱에서의 클릭과 입력으로 바꿉니다.** 제작사에 따르면 macOS가 화면 읽기 프로그램에 제공하는 텍스트 설명을 읽고, 부족할 때만 스크린샷을 찍으며, 작업마다 창을 확인합니다. 마이크, 음성 인식, 손쉬운 사용 등의 권한이 필요합니다.",
          "백그라운드 작업을 최대 세 개 실행하고 프로젝트 메모를 Mac의 텍스트 파일로 저장할 수도 있습니다. 컴퓨터가 꺼져 있거나 잠자기 상태이면 아무것도 실행되지 않습니다."
        ]
      },
      "details": {
        "id": "models-and-context",
        "title": "모델과 컨텍스트",
        "content": [
          "**AI가 실행되는 위치는 Voik 요금제, 본인 키, 본인 컴퓨터 중에서 선택합니다.**",
          "PromptQuorum은 Voik를 설치하거나 모델을 실행하지 않았습니다."
        ],
        "columns": [
          "방식",
          "제작사 설명"
        ],
        "rows": [
          {
            "방식": "Voik 요금제",
            "제작사 설명": "Claude, 음성은 ElevenLabs, 요청은 제작사 서버 경유"
          },
          {
            "방식": "본인 클라우드 키",
            "제작사 설명": "Claude, GPT, Gemini, Grok, Mistral, Meta Muse, OpenRouter, 제공업체로 직접 전송"
          },
          {
            "방식": "로컬 모델",
            "제작사 설명": "Ollama 또는 호환 프로그램, 도구 호출 필요, 최대 32k 토큰 요청"
          },
          {
            "방식": "본인 AI의 음성",
            "제작사 설명": "언어가 오프라인으로 지원되면 macOS가 Mac에서 인식; 또는 선택형 무료 다운로드로 인식"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침에 따르면 제작사 서버는 요청 내용, 화면, 음성을 저장하지 않습니다.** 이메일, 기기, 요금제, 결제 상태, 사용량은 저장합니다."
        ],
        "items": [
          "Voik 요금제에서는 요청, 화면 일부, 관련 메모가 제작사 서버를 거쳐 Anthropic으로, 음성은 ElevenLabs로 전송됩니다.",
          "제작사에 따르면 Mac 앱은 무료 음성과 무료 음성 인식도 선택 다운로드로 제공합니다. 다운로드한 뒤 ElevenLabs를 끄면 지원 언어의 음성은 Mac에서 처리됩니다. 음성에는 macOS 15가 필요하며 Windows에는 아직 둘 다 없습니다.",
          "본인 클라우드 키를 쓰면 해당 업체로 직접 전송되고, 로컬 모델이면 컴퓨터에 남으며 서버는 구독만 확인합니다.",
          "macOS가 오프라인에서 언어를 인식하지 못하면 Apple 온라인 인식을 켤 수 있으며, 음성이 Apple로 전송됩니다. 동의 전에는 꺼져 있습니다.",
          "제작사는 전송, 삭제, 게시 전에 확인하고 인식한 결제 버튼은 누르지 않는다고 밝히지만, 라벨 없는 아이콘처럼 놓칠 수 있습니다.",
          "마이크가 켜져 있으면 근처에서 한 말이 작업이 될 수 있습니다.",
          "비공개 소스이므로 이 설명은 코드로 확인할 수 없습니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voik와 대안 비교",
        "content": [
          "다음 음성 및 컴퓨터 조작 에이전트도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "적합한 경우",
          "가격"
        ],
        "rows": [
          {
            "도구": "Voik",
            "적합한 경우": "본인의 Ollama 모델이나 키로 Mac 앱을 음성 제어하려는 경우",
            "가격": "7일 후 월 9달러, 독점"
          },
          {
            "도구": "[localdive](/ko/power-local-llm/localdive-review)",
            "적합한 경우": "Ollama 모델 기반의 무료 오픈 소스 음성 에이전트를 원하는 경우",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[Vegaflow](/ko/power-local-llm/vegaflow-review)",
            "적합한 경우": "macOS 26에서 내장 온디바이스 모델을 원하는 경우",
            "가격": "가격 미표기, 독점"
          }
        ]
      },
      "fromTheMaker": {"id": "from-the-maker", "title": "제작사의 말", "content": ["Voik 창업자 Ilya Ryabov가 PromptQuorum에 보낸 의견입니다. 이는 제작사 자신의 설명이며 PromptQuorum의 독립적인 평가가 아니고, PromptQuorum은 Voik를 테스트하지 않았습니다.", "“저는 Pro 요금제로 OpenAI의 Skydive를 썼는데, 작업한 지 이틀 정도 만에 사용 한도가 모두 소진되었습니다. 하루 종일 쓰고 싶은 도구치고는 비쌉니다.”", "“그래서 Voik를 만들었습니다. 계속 함께 일할 수 있고, Claude, GPT, Gemini 등의 본인 키든 본인 컴퓨터의 로컬 모델이든 원하는 AI를 연결할 수 있는 에이전트입니다. 그러면 얼마나 쓸 수 있는지는 저희 요금제가 아니라 본인의 키나 컴퓨터에 달려 있습니다.”", "“다음은 휴대전화 앱입니다. 휴대전화에서 Mac에 작업을 맡기고, 진행 단계를 지켜보고, 질문에 답할 수 있습니다. 현재 테스트 중이며 아직 출시되지 않았습니다.”"], "note": "— Voik 창업자 Ilya Ryabov"},
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Voik는 무료입니까?",
            "a": "본인 AI를 쓰는 경우 카드 없이 7일만 무료입니다. 이후 월 9달러이며, AI 포함 요금제는 월 29·49·99달러입니다."
          },
          {
            "q": "Voik는 한국어를 지원합니까?",
            "a": "앱은 한국어를 포함한 10개 언어를 지원합니다. 본인 AI를 쓸 때는 Mac에서 한국어를 오프라인으로 사용할 수 있으면 macOS가 음성을 인식하고, 그렇지 않으면 Apple 온라인 인식이나 ElevenLabs 키가 필요합니다. 제작사에 따르면 Mac 앱은 12개 언어를 지원하는 무료 음성 인식 다운로드도 선택 사항으로 제공합니다."
          },
          {
            "q": "로컬 모델에는 메모리가 많이 필요합니까?",
            "a": "모델과 컨텍스트에 따라 다릅니다. 그래픽 메모리 24GiB 미만에서 Ollama의 기본값은 4k 토큰이며, Voik는 최대 32k를 요청한다고 밝혀 4k보다 메모리가 더 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Voik는 음성으로 앱을 조작하고 로컬 모델을 포함해 모델을 직접 고르려는 Apple silicon Mac 사용자에게 맞습니다.",
          "유의점: 매우 새롭고(첫 릴리스 날짜 2026년 12월 31일), 비공개 소스이며, 7일 후 유료이고, 제작사도 실수 가능성을 인정하며, 제공되지 않는 지역이 있고, 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Voik 웹사이트](https://voik.app): 기능, 가격, 질문, 국가.",
          "[보도 자료](https://voik.app/press/): 버전, 요구 사항, 알려진 한계.",
          "[개인정보 처리방침](https://voik.app/privacy/)과 [약관](https://voik.app/terms/): 데이터와 판매자.",
          "[Windows 페이지](https://voik.app/windows/): 베타 상태와 한계.",
          "[GitHub 릴리스](https://github.com/tenlyra-ai/voik/releases): 버전 날짜.",
          "[Ollama 컨텍스트 길이](https://docs.ollama.com/context-length): 그래픽 메모리별 기본값."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Vegaflow 리뷰](/ko/power-local-llm/vegaflow-review): 내장 모델을 쓰는 Mac 음성 에이전트.",
          "[Mac용 로컬 AI 컴퓨터 조작 에이전트](/ko/power-local-llm/best-local-computer-use-agents-for-mac): 선별 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory): 더 많은 도구."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Voik 리뷰: 내 Ollama 모델로 쓰는 Mac 음성 에이전트",
      "description": "Voik는 Mac에서 음성으로 앱을 열고 클릭하고 입력합니다. 로컬 Ollama 모델이나 본인의 클라우드 키를 사용할 수 있습니다. 가격, 데이터 흐름, 한계를 정리했습니다.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/voik-review",
      "inLanguage": "ko",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voik"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ko/power-local-llm/voik-review"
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
          "name": "Voik",
          "item": "https://www.promptquorum.com/ko/power-local-llm/voik-review"
        }
      ]
    }
  },
}
