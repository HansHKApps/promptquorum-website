// HyperFrames review (added 2026-12-25). Facts from hyperframes.studio, heygen.com/terms and github.com/heygen-com/hyperframes, read 2026-12-25.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://hyperframes.studio",
    "nugget": {
      "angle": "HTML-to-video on your own computer",
      "fact": "The README says the Apache 2.0 framework turns HTML into MP4 locally with no per-render fees or commercial-use thresholds.",
      "sourceUrl": "https://github.com/heygen-com/hyperframes#readme",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "HyperFrames Review: Open-Source HTML-to-Video Rendering",
    "seoTitle": "HyperFrames Review: Open-Source HTML-to-Video Rendering",
    "intro": "[HyperFrames](https://hyperframes.studio) is HeyGen’s video tool in two parts: an open-source framework that renders HTML to MP4 on your computer, and HyperFrames Studio, an editor app with a built-in agent and a free plan. The latest release is version 0.10.85 of 31 December 2026.",
    "metaDescription": "HyperFrames renders videos from HTML on your own computer with an Apache 2.0 framework and CLI, plus a Studio editor app for macOS, Windows and Linux.",
    "twitterDescription": "HyperFrames renders videos from HTML on your own computer with an Apache 2.0 framework and CLI, plus a Studio editor app for macOS, Windows and Linux.",
    "audience": "Developers and creators who want to make videos with a coding agent or an editor app and need to know what they may do with the result.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hyperframes review",
    "targetKeywords": [
      "hyperframes review",
      "hyperframes studio",
      "heygen hyperframes",
      "html to video",
      "hyperframes commercial use",
      "hyperframes download",
      "ai video editor"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**[HyperFrames](https://hyperframes.studio) renders videos from HTML on your own computer with an Apache 2.0 framework.** The Studio editor app runs on macOS, Windows and Linux.",
    "quickAnswerTop": {
      "en": {
        "question": "Is HyperFrames free for commercial videos?",
        "answer": "For local renders with the open-source framework, yes: the README says Apache 2.0, with no per-render fees or commercial-use thresholds. Studio app output is a separate case: HeyGen’s general Terms say free-plan output is non-commercial unless product-specific terms say otherwise, and we found no HyperFrames-specific exception.",
        "bullets": [
          "Framework and CLI: Apache 2.0, needs Node.js 22.19 or later and FFmpeg.",
          "Studio app: macOS 13+, Windows 10+ 64-bit, Linux x86_64.",
          "The Studio app uses a free HeyGen account and an internet connection.",
          "Pro is US$25 a month, Max US$59 a month."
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
        "label": "Before You Install HyperFrames",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is HyperFrames?",
        "anchor": "what-is-hyperframes"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "How to Set Up HyperFrames",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
            "text": "HyperFrames is HeyGen’s open-source HTML-to-video framework plus a Studio editor app with free and paid plans."
          },
          {
            "type": "plain-terms",
            "text": "You describe or code a video, see it on a timeline and export an MP4; the rights to that file depend on the route you take."
          }
        ],
        "items": [
          "Current release: version 0.10.85, 31 December 2026.",
          "The framework is Apache 2.0; HeyGen’s Terms do not apply to open-source components you use under their licences.",
          "Studio rights: on paid plans you keep ownership of your videos; free-plan output is for non-commercial use under HeyGen’s Terms unless product-specific terms differ.",
          "Publisher: HeyGen Technology Inc., Los Angeles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested HyperFrames. This review rests on the project’s own published pages."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install HyperFrames",
        "content": "**Read these points before you make a video you want to earn money with.**",
        "items": [
          "**Free-plan rights:** [HeyGen’s Terms](https://www.heygen.com/terms), section 3(c), say HeyGen retains ownership of output generated under a free plan and you may not use it in advertising, client work or other commercial services, except as product-specific terms state.",
          "**Training:** the same Terms let HeyGen use eligible free-plan content to train AI models, including licensing it to third parties, once the training provisions bind you and after consent where the law requires it. On paid plans you keep ownership and can opt out of training by email or in-product controls.",
          "**Online parts:** the app needs an internet connection to sign in, and its agents use online models.",
          "**Telemetry:** the CLI and Studio send usage data to PostHog in the United States. In the EU, EEA, UK and Switzerland it is off until you agree; elsewhere it is on after a first-run notice. `npx hyperframes telemetry disable` turns it off."
        ]
      },
      "overview": {
        "id": "what-is-hyperframes",
        "title": "What Is HyperFrames?",
        "content": [
          "**HyperFrames turns HTML, CSS, media and seekable animations into MP4 videos, with the same input giving the same output.** Coding agents such as Claude Code, Codex and Cursor can use it through skills.",
          "HyperFrames Studio puts an agent beside a live preview and timeline. It runs in a browser or as a desktop app, and the app can also run your own agent, for example Claude Code or OpenCode."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The command line route needs no account; the Studio app does.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[hyperframes.studio](https://hyperframes.studio)"
          },
          {
            "Option": "Studio app",
            "How to get it": "[Download](https://hyperframes.studio/download): `.dmg`, `.exe`, `.AppImage` or `.deb`"
          },
          {
            "Option": "Command line",
            "How to get it": "`npx hyperframes init my-video`, then `preview` and `render`"
          },
          {
            "Option": "Agent skills",
            "How to get it": "`npx skills add heygen-com/hyperframes`"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[heygen.com/privacy](https://www.heygen.com/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/heygen-com/hyperframes)"
          }
        ],
        "note": "Prices from the [pricing page](https://hyperframes.studio/pricing): Free US$0 with 5,000 one-time credits, Pro US$25 and Max US$59 a month."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**Features as the project describes them.**"
        ],
        "items": [
          "**Local rendering.** Exports as MP4, WebM or MOV on your computer; the app’s page says they are unlimited on every plan.",
          "**Captions.** Speech is transcribed on the device with Whisper or Parakeet and timed word by word.",
          "**Voiceover.** Without a HeyGen account the documentation says voice uses Kokoro on your computer.",
          "**Agents and MCP.** Skills for coding agents and a connector for chat assistants."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up HyperFrames",
        "numberedItems": [
          "Install Node.js 22.19 or later and FFmpeg.",
          "Give your coding agent the skills: `npx skills add heygen-com/hyperframes`, then pick Core Skills.",
          "Create a project with `npx hyperframes init my-video`.",
          "Check it with the `preview` command, then export with `render`.",
          "Prefer an app? Download HyperFrames Studio and sign in with a free HeyGen account."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "Studio app: macOS 13 or later on Apple silicon or Intel; Windows 10 or later, 64-bit; Linux x86_64 (no Arm build), according to the download page.",
          "Cutting objects out of pictures works only on Macs; for video it needs Apple silicon and macOS 14 or later."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "Captions: the project says speech is transcribed on your device with Whisper or Parakeet.",
          "Voice: without a HeyGen account the documentation says Kokoro generates speech on your computer.",
          "The agent that writes the video is a separate service and needs the internet."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Ask your agent: \"Using /hyperframes, create a 10-second product intro with a fade-in title, a background video and subtle music.\"",
          "Change the HTML file and watch the preview reload.",
          "In Claude.ai or ChatGPT, the HyperFrames connector builds and renders in your HeyGen account, not on your computer."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "\"FFmpeg not found\": local rendering needs FFmpeg installed (project troubleshooting page).",
          "\"No composition found\": the folder needs an `index.html`; `npx hyperframes init` creates one.",
          "Render differs from preview: fonts and Chrome versions can vary; the project suggests `--docker`.",
          "A video stops early: the composition lasts as long as the animation timeline, not the video file.",
          "User report: one open issue describes HyperFrames Studio on Windows failing to load after an export."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) says usage events never include file paths, prompts, composition content or video.** After you sign in, usage is linked to your account.",
          "Prompts and media you give the HyperFrames agent or other online models are processed by those services; HeyGen’s privacy policy covers its own."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the publisher’s statements."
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
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[OpenChatCut](/power-local-llm/openchatcut-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free open-source edition / paid Pro",
            "Key difference": "Editor built around an agent that edits by chat or MCP"
          },
          {
            "App": "[FableCut](/power-local-llm/fablecut-review)",
            "Platforms": "Browser with a local Node server",
            "Price / license": "Free / MIT",
            "Key difference": "Lightweight timeline that AI agents drive through one project file"
          },
          {
            "App": "[Short Video Factory](/power-local-llm/short-video-factory-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Turns a prompt and your clips into short videos rather than code-based scenes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is HyperFrames free?",
            "a": "The framework and local rendering are free. The Studio app has a free plan with limited credits for online models."
          },
          {
            "q": "Does HyperFrames work offline?",
            "a": "The Studio app does not work fully offline, according to its download page. Exports render on your computer."
          },
          {
            "q": "Do I own videos made with a paid plan?",
            "a": "HeyGen’s Terms say it does not claim to own content generated under a paid plan; it does take a broad licence to use it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "HyperFrames fits developers who want scripted, repeatable video rendering with the open-source CLI on their own computer. Do not use free-plan Studio output in paid or client work without checking the current terms or taking a paid plan. If you need an editor that runs without an account or online models, look elsewhere."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[hyperframes.studio](https://hyperframes.studio/download), [pricing](https://hyperframes.studio/pricing) — plans, prices and system requirements, read 25 December 2026",
          "[HeyGen Terms of Service](https://www.heygen.com/terms), [privacy policy](https://www.heygen.com/privacy) — output rights, training and publisher",
          "[GitHub README](https://github.com/heygen-com/hyperframes#readme) — framework, licence and features",
          "[Telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) — telemetry",
          "[Releases](https://github.com/heygen-com/hyperframes/releases) — version",
          "[GitHub: CLI troubleshooting](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/docs/troubleshooting.md)",
          "[GitHub: common mistakes](https://github.com/heygen-com/hyperframes/blob/main/packages/core/docs/common-mistakes.md)",
          "[GitHub: issue 8840](https://github.com/heygen-com/hyperframes/issues/8840)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenChatCut Review](/power-local-llm/openchatcut-review) — an agent-driven editor.",
          "[FableCut Review](/power-local-llm/fablecut-review) — a browser editor for AI agents.",
          "[Short Video Factory Review](/power-local-llm/short-video-factory-review) — automated short videos.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "HyperFrames Review: Open-Source HTML-to-Video Rendering",
      "description": "HyperFrames renders videos from HTML on your own computer with an Apache 2.0 framework and CLI, plus a Studio editor app for macOS, Windows and Linux.",
      "url": "https://www.promptquorum.com/power-local-llm/hyperframes-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "HyperFrames"
        },
        {
          "@type": "Thing",
          "name": "Video editor"
        },
        {
          "@type": "Thing",
          "name": "HTML to video"
        },
        {
          "@type": "Thing",
          "name": "Video rendering"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/hyperframes-review"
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
          "name": "HyperFrames Review",
          "item": "https://www.promptquorum.com/power-local-llm/hyperframes-review"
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
    "theme": "Image & Video Generation",
    "title": "HyperFrames Rezension: Open-Source-Videorendering aus HTML",
    "seoTitle": "HyperFrames Rezension: Open-Source-Videorendering aus HTML",
    "intro": "[HyperFrames](https://hyperframes.studio) ist HeyGens Videowerkzeug in zwei Teilen: ein quelloffenes Framework, das HTML auf Ihrem Rechner zu MP4 rendert, und HyperFrames Studio, eine Editor-App mit eingebautem Agenten und Gratis-Tarif. Die neueste Version ist 0.10.85 vom 31. Dezember 2026.",
    "metaDescription": "HyperFrames rendert Videos aus HTML auf Ihrem Rechner mit einem Apache-2.0-Framework und CLI, dazu eine Studio-App für macOS, Windows und Linux.",
    "twitterDescription": "HyperFrames rendert Videos aus HTML auf Ihrem Rechner mit einem Apache-2.0-Framework und CLI, dazu eine Studio-App für macOS, Windows und Linux.",
    "audience": "Entwickler und Creator, die Videos mit einem Coding-Agenten oder einer Editor-App erstellen und wissen müssen, was sie mit dem Ergebnis tun dürfen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hyperframes test",
    "targetKeywords": [
      "hyperframes test",
      "hyperframes studio",
      "heygen hyperframes",
      "html zu video",
      "hyperframes kommerzielle nutzung",
      "hyperframes download",
      "ki videoeditor"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**[HyperFrames](https://hyperframes.studio) rendert Videos aus HTML mit einem Apache-2.0-Framework auf Ihrem eigenen Rechner.** Die Studio-Editor-App läuft unter macOS, Windows und Linux.",
    "quickAnswerTop": {
      "de": {
        "question": "Ist HyperFrames für kommerzielle Videos kostenlos?",
        "answer": "Für lokales Rendern mit dem quelloffenen Framework ja: Die README nennt Apache 2.0 ohne Gebühren pro Render und ohne Schwellen für kommerzielle Nutzung. Für die Studio-App gilt das nicht automatisch: Nach HeyGens allgemeinen Bedingungen ist Ausgabe aus dem Gratis-Tarif nicht kommerziell nutzbar, sofern produktspezifische Bedingungen nichts anderes sagen; eine Ausnahme für HyperFrames fanden wir nicht.",
        "bullets": [
          "Framework und CLI: Apache 2.0, benötigt Node.js ab 22.19 und FFmpeg.",
          "Studio-App: macOS ab 13, Windows ab 10 (64 Bit), Linux x86_64.",
          "Die Studio-App nutzt ein kostenloses HeyGen-Konto und eine Internetverbindung.",
          "Pro kostet 25 US-Dollar, Max 59 US-Dollar im Monat."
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
        "label": "Vor der Installation von HyperFrames",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist HyperFrames?",
        "anchor": "what-is-hyperframes"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "HyperFrames einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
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
            "text": "HyperFrames ist HeyGens quelloffenes HTML-zu-Video-Framework plus eine Studio-Editor-App mit Gratis- und Bezahltarifen."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben oder programmieren ein Video, sehen es auf einer Zeitleiste und exportieren eine MP4; die Rechte an der Datei hängen vom gewählten Weg ab."
          }
        ],
        "items": [
          "Aktuelle Version: 0.10.85, 31. Dezember 2026.",
          "Das Framework steht unter Apache 2.0; HeyGens Bedingungen gelten nicht für quelloffene Komponenten, die Sie unter deren Lizenzen nutzen.",
          "Rechte im Studio: In Bezahltarifen behalten Sie das Eigentum an Ihren Videos; Ausgaben aus dem Gratis-Tarif sind laut HeyGens Bedingungen nicht-kommerziell nutzbar, sofern keine produktspezifische Bedingung abweicht.",
          "Anbieter: HeyGen Technology Inc., Los Angeles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat HyperFrames nicht selbst praktisch getestet. Diese Rezension stützt sich auf die veröffentlichten Seiten des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von HyperFrames",
        "content": "**Lesen Sie diese Punkte, bevor Sie ein Video erstellen, mit dem Sie Geld verdienen wollen.**",
        "items": [
          "**Rechte im Gratis-Tarif:** Nach Abschnitt 3(c) der [HeyGen-Bedingungen](https://www.heygen.com/terms) behält HeyGen das Eigentum an Ausgaben aus einem Gratis-Tarif; Werbung, Kundenaufträge und andere kommerzielle Nutzung sind ausgeschlossen, sofern produktspezifische Bedingungen nichts anderes sagen.",
          "**Training:** Dieselben Bedingungen erlauben HeyGen, dafür infrage kommende Inhalte aus Gratis-Tarifen zum Training von KI-Modellen zu nutzen und an Dritte zu lizenzieren, sobald die Trainingsklauseln für Sie gelten und, wo gesetzlich nötig, nach Ihrer Einwilligung. In Bezahltarifen behalten Sie das Eigentum und können dem Training per E-Mail oder in den Einstellungen widersprechen.",
          "**Online-Anteile:** Zur Anmeldung braucht die App Internet, und ihre Agenten nutzen Online-Modelle.",
          "**Telemetrie:** CLI und Studio senden Nutzungsdaten an PostHog in den USA. In der EU, im EWR, im Vereinigten Königreich und in der Schweiz ist sie bis zur Zustimmung aus, sonst nach einem Hinweis beim ersten Start an. `npx hyperframes telemetry disable` schaltet sie ab."
        ]
      },
      "overview": {
        "id": "what-is-hyperframes",
        "title": "Was ist HyperFrames?",
        "content": [
          "**HyperFrames macht aus HTML, CSS, Medien und suchbaren Animationen MP4-Videos; gleiche Eingabe ergibt gleiche Ausgabe.** Coding-Agenten wie Claude Code, Codex und Cursor nutzen es über Skills.",
          "HyperFrames Studio stellt einen Agenten neben Live-Vorschau und Zeitleiste. Es läuft im Browser oder als Desktop-App; die App kann auch Ihren eigenen Agenten starten, etwa Claude Code oder OpenCode."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Der Weg über die Kommandozeile braucht kein Konto, die Studio-App schon.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[hyperframes.studio](https://hyperframes.studio)"
          },
          {
            "Option": "Studio-App",
            "So erhalten Sie es": "[Download](https://hyperframes.studio/download): `.dmg`, `.exe`, `.AppImage` oder `.deb`"
          },
          {
            "Option": "Kommandozeile",
            "So erhalten Sie es": "`npx hyperframes init my-video`, dann `preview` und `render`"
          },
          {
            "Option": "Agenten-Skills",
            "So erhalten Sie es": "`npx skills add heygen-com/hyperframes`"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[heygen.com/privacy](https://www.heygen.com/privacy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/heygen-com/hyperframes)"
          }
        ],
        "note": "Preise laut [Preisseite](https://hyperframes.studio/pricing): Free 0 US-Dollar mit einmalig 5.000 Credits, Pro 25 und Max 59 US-Dollar im Monat. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Funktionen laut Projekt.**"
        ],
        "items": [
          "**Lokales Rendern.** Export als MP4, WebM oder MOV auf Ihrem Rechner; laut App-Seite in jedem Tarif unbegrenzt.",
          "**Untertitel.** Sprache wird mit Whisper oder Parakeet auf dem Gerät transkribiert und Wort für Wort getimt.",
          "**Voiceover.** Ohne HeyGen-Konto nutzt die Stimme laut Dokumentation Kokoro auf Ihrem Rechner.",
          "**Agenten und MCP.** Skills für Coding-Agenten und ein Konnektor für Chat-Assistenten."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "HyperFrames einrichten",
        "numberedItems": [
          "Installieren Sie Node.js 22.19 oder neuer und FFmpeg.",
          "Geben Sie Ihrem Coding-Agenten die Skills: `npx skills add heygen-com/hyperframes`, dann Core Skills wählen.",
          "Legen Sie mit `npx hyperframes init my-video` ein Projekt an.",
          "Prüfen Sie es mit `preview` und exportieren Sie mit `render`.",
          "Lieber eine App? HyperFrames Studio herunterladen und mit einem kostenlosen HeyGen-Konto anmelden."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "Studio-App: macOS 13 oder neuer (Apple Silicon oder Intel), Windows 10 oder neuer (64 Bit), Linux x86_64 (kein Arm-Build), laut Download-Seite.",
          "Objekte aus Bildern freistellen geht nur auf Macs; bei Videos braucht es Apple Silicon und macOS 14 oder neuer."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "Untertitel: Laut Projekt wird Sprache auf Ihrem Gerät mit Whisper oder Parakeet transkribiert.",
          "Stimme: Ohne HeyGen-Konto erzeugt laut Dokumentation Kokoro die Sprache auf Ihrem Rechner.",
          "Der Agent, der das Video schreibt, ist ein eigener Dienst und braucht Internet."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Bitten Sie Ihren Agenten: „Using /hyperframes, create a 10-second product intro with a fade-in title, a background video and subtle music.“",
          "Ändern Sie die HTML-Datei und sehen Sie, wie die Vorschau neu lädt.",
          "In Claude.ai oder ChatGPT baut und rendert der HyperFrames-Connector in Ihrem HeyGen-Konto, nicht auf Ihrem Rechner."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "„FFmpeg not found“: Für das lokale Rendern muss FFmpeg installiert sein (Fehlerhilfe des Projekts).",
          "„No composition found“: Der Ordner braucht eine `index.html`; `npx hyperframes init` legt sie an.",
          "Render weicht von der Vorschau ab: Schriften und Chrome-Version können abweichen; das Projekt rät zu `--docker`.",
          "Das Video endet zu früh: Die Komposition dauert so lange wie die Animations-Timeline, nicht wie die Videodatei.",
          "Nutzerbericht: Ein offenes Issue beschreibt, dass HyperFrames Studio unter Windows nach einem Export nicht mehr lädt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Telemetrie-Seite](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) enthalten die Nutzungsereignisse nie Dateipfade, Prompts, Kompositionsinhalte oder Videos.** Nach der Anmeldung wird die Nutzung mit Ihrem Konto verknüpft.",
          "Prompts und Medien, die Sie dem HyperFrames-Agenten oder anderen Online-Modellen geben, verarbeiten diese Dienste; HeyGens Datenschutzerklärung gilt für die eigenen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Herausgebers."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[OpenChatCut](/de/power-local-llm/openchatcut-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlose Open-Source-Ausgabe / Pro kostenpflichtig",
            "Hauptunterschied": "Editor rund um einen Agenten, der per Chat oder MCP schneidet"
          },
          {
            "App": "[FableCut](/de/power-local-llm/fablecut-review)",
            "Plattformen": "Browser mit lokalem Node-Server",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Schlanke Zeitleiste, die KI-Agenten über eine Projektdatei steuern"
          },
          {
            "App": "[Short Video Factory](/de/power-local-llm/short-video-factory-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Macht aus Prompt und eigenen Clips Kurzvideos statt codebasierter Szenen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist HyperFrames kostenlos?",
            "a": "Framework und lokales Rendern sind kostenlos. Die Studio-App hat einen Gratis-Tarif mit begrenzten Credits für Online-Modelle."
          },
          {
            "q": "Funktioniert HyperFrames offline?",
            "a": "Die Studio-App läuft laut Download-Seite nicht vollständig offline. Exporte werden auf Ihrem Rechner gerendert."
          },
          {
            "q": "Gehören mir Videos aus einem Bezahltarif?",
            "a": "Laut HeyGens Bedingungen beansprucht der Anbieter kein Eigentum an Inhalten aus Bezahltarifen, erhält aber eine weitreichende Nutzungslizenz."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "HyperFrames passt zu Entwicklern, die mit der quelloffenen CLI wiederholbar auf dem eigenen Rechner rendern wollen. Verwenden Sie Ausgaben aus dem Gratis-Tarif des Studios nicht in bezahlten oder Kundenprojekten, ohne die aktuellen Bedingungen zu prüfen oder einen Bezahltarif zu nehmen. Wer einen Editor ohne Konto und Online-Modelle braucht, sollte anderswo suchen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[hyperframes.studio](https://hyperframes.studio/download), [pricing](https://hyperframes.studio/pricing) — Tarife, Preise und Systemvoraussetzungen, gelesen am 25. Dezember 2026",
          "[HeyGen Terms of Service](https://www.heygen.com/terms), [privacy policy](https://www.heygen.com/privacy) — Rechte an Ausgaben, Training und Anbieter",
          "[GitHub README](https://github.com/heygen-com/hyperframes#readme) — Framework, Lizenz und Funktionen",
          "[Telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) — Telemetrie",
          "[Releases](https://github.com/heygen-com/hyperframes/releases) — Version",
          "[GitHub: CLI troubleshooting](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/docs/troubleshooting.md)",
          "[GitHub: common mistakes](https://github.com/heygen-com/hyperframes/blob/main/packages/core/docs/common-mistakes.md)",
          "[GitHub: issue 8840](https://github.com/heygen-com/hyperframes/issues/8840)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[OpenChatCut Review](/de/power-local-llm/openchatcut-review) — ein agentengesteuerter Editor.",
          "[FableCut Review](/de/power-local-llm/fablecut-review) — ein Browser-Editor für KI-Agenten.",
          "[Short Video Factory Review](/de/power-local-llm/short-video-factory-review) — automatisierte Kurzvideos.",
          "[Verzeichnis lokaler LLM-Software](/de/directory)"
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Avis sur HyperFrames : rendu vidéo open source à partir de HTML",
    "seoTitle": "Avis sur HyperFrames : vidéo open source à partir de HTML",
    "intro": "[HyperFrames](https://hyperframes.studio) est l’outil vidéo de HeyGen en deux parties : un framework open source qui transforme du HTML en MP4 sur votre ordinateur, et HyperFrames Studio, un éditeur avec agent intégré et offre gratuite. La dernière version est la 0.10.85 du 31 décembre 2026.",
    "metaDescription": "HyperFrames génère des vidéos à partir de HTML sur votre machine (framework et CLI Apache 2.0), plus une appli Studio pour macOS, Windows et Linux.",
    "twitterDescription": "HyperFrames génère des vidéos à partir de HTML sur votre machine (framework et CLI Apache 2.0), plus une appli Studio pour macOS, Windows et Linux.",
    "audience": "Développeurs et créateurs qui veulent produire des vidéos avec un agent de code ou un éditeur et savoir ce qu’ils peuvent faire du résultat.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis hyperframes",
    "targetKeywords": [
      "avis hyperframes",
      "hyperframes studio",
      "heygen hyperframes",
      "html vers vidéo",
      "hyperframes usage commercial",
      "télécharger hyperframes",
      "éditeur vidéo ia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**[HyperFrames](https://hyperframes.studio) génère des vidéos à partir de HTML sur votre propre ordinateur avec un framework Apache 2.0.** L’appli d’édition Studio fonctionne sous macOS, Windows et Linux.",
    "quickAnswerTop": {
      "fr": {
        "question": "HyperFrames est-il gratuit pour des vidéos commerciales ?",
        "answer": "Pour le rendu local avec le framework open source, oui : le README indique Apache 2.0, sans frais par rendu ni seuil d’usage commercial. L’application Studio est un cas distinct : selon les conditions générales de HeyGen, les contenus d’une offre gratuite sont non commerciaux sauf conditions propres au produit, et nous n’avons trouvé aucune exception pour HyperFrames.",
        "bullets": [
          "Framework et CLI : Apache 2.0, avec Node.js 22.19 ou plus et FFmpeg.",
          "Application Studio : macOS 13+, Windows 10+ 64 bits, Linux x86_64.",
          "L’appli Studio utilise un compte HeyGen gratuit et une connexion internet.",
          "Pro coûte 25 $ US par mois, Max 59 $ US."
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
        "label": "Avant d’installer HyperFrames",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que HyperFrames ?",
        "anchor": "what-is-hyperframes"
      },
      {
        "label": "Téléchargement et installation",
        "anchor": "get-it"
      },
      {
        "label": "Fonctionnalités",
        "anchor": "key-features"
      },
      {
        "label": "Installer et configurer HyperFrames",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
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
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "HyperFrames est le framework open source HTML vers vidéo de HeyGen, avec une application d’édition Studio gratuite ou payante."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez ou codez une vidéo, la voyez sur une timeline et exportez un MP4 ; les droits sur ce fichier dépendent de la voie choisie."
          }
        ],
        "items": [
          "Version actuelle : 0.10.85, 31 décembre 2026.",
          "Le framework est sous Apache 2.0 ; les conditions de HeyGen ne s’appliquent pas aux composants open source utilisés sous leurs licences.",
          "Droits dans Studio : avec une offre payante, vos vidéos restent votre propriété ; selon les conditions de HeyGen, les sorties de l’offre gratuite sont à usage non commercial, sauf conditions propres au produit.",
          "Éditeur : HeyGen Technology Inc., Los Angeles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé HyperFrames en pratique. Cet article s’appuie sur les pages publiées par le projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer HyperFrames",
        "content": "**Lisez ces points avant de créer une vidéo que vous comptez monétiser.**",
        "items": [
          "**Droits de l’offre gratuite :** selon la section 3(c) des [conditions de HeyGen](https://www.heygen.com/terms), HeyGen conserve la propriété des sorties d’une offre gratuite ; publicité, travail pour des clients et autres usages commerciaux sont exclus, sauf mention dans des conditions propres au produit.",
          "**Entraînement :** les mêmes conditions autorisent HeyGen à utiliser les contenus gratuits éligibles pour entraîner des modèles d’IA et à les concéder à des tiers, une fois ces clauses applicables à vous et après consentement lorsque la loi l’exige. Avec une offre payante, vous restez propriétaire et pouvez refuser l’entraînement par e-mail ou dans les réglages.",
          "**Partie en ligne :** l’application a besoin d’Internet pour la connexion, et ses agents utilisent des modèles en ligne.",
          "**Télémétrie :** la CLI et Studio envoient des données d’usage à PostHog aux États-Unis. Dans l’UE, l’EEE, au Royaume-Uni et en Suisse, elle reste désactivée jusqu’à votre accord ; ailleurs elle s’active après un avis au premier lancement. `npx hyperframes telemetry disable` la coupe."
        ]
      },
      "overview": {
        "id": "what-is-hyperframes",
        "title": "Qu’est-ce que HyperFrames ?",
        "content": [
          "**HyperFrames transforme HTML, CSS, médias et animations positionnables en vidéos MP4, avec un résultat identique pour une même entrée.** Des agents comme Claude Code, Codex et Cursor l’utilisent via des skills.",
          "HyperFrames Studio place un agent à côté d’un aperçu en direct et d’une timeline. Il fonctionne dans le navigateur ou en application de bureau, qui peut aussi lancer votre propre agent, par exemple Claude Code ou OpenCode."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement et installation",
        "content": [
          "**La ligne de commande ne demande aucun compte ; l’application Studio, si.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[hyperframes.studio](https://hyperframes.studio)"
          },
          {
            "Option": "Application Studio",
            "Comment l’obtenir": "[Télécharger](https://hyperframes.studio/download) : `.dmg`, `.exe`, `.AppImage` ou `.deb`"
          },
          {
            "Option": "Ligne de commande",
            "Comment l’obtenir": "`npx hyperframes init my-video`, puis `preview` et `render`"
          },
          {
            "Option": "Skills pour agents",
            "Comment l’obtenir": "`npx skills add heygen-com/hyperframes`"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[heygen.com/privacy](https://www.heygen.com/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/heygen-com/hyperframes)"
          }
        ],
        "note": "Tarifs de la [page dédiée](https://hyperframes.studio/pricing) : Free 0 $ US avec 5 000 crédits uniques, Pro 25 $ US et Max 59 $ US par mois. Prix en dollars US ; les prix en France peuvent varier."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctionnalités",
        "content": [
          "**Fonctions telles que le projet les décrit.**"
        ],
        "items": [
          "**Rendu local.** Export MP4, WebM ou MOV sur votre ordinateur, illimité dans toutes les offres selon la page de l’application.",
          "**Sous-titres.** La parole est transcrite sur l’appareil avec Whisper ou Parakeet et calée mot par mot.",
          "**Voix off.** Sans compte HeyGen, la documentation indique que la voix passe par Kokoro sur votre ordinateur.",
          "**Agents et MCP.** Des skills pour agents de code et un connecteur pour assistants conversationnels."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer HyperFrames",
        "numberedItems": [
          "Installez Node.js 22.19 ou plus récent et FFmpeg.",
          "Donnez les skills à votre agent de code : `npx skills add heygen-com/hyperframes`, puis choisissez Core Skills.",
          "Créez un projet avec `npx hyperframes init my-video`.",
          "Vérifiez avec `preview`, puis exportez avec `render`.",
          "Vous préférez une application ? Téléchargez HyperFrames Studio et connectez-vous avec un compte HeyGen gratuit."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "Application Studio : macOS 13 ou ultérieur (puce Apple ou Intel), Windows 10 ou ultérieur 64 bits, Linux x86_64 (pas de version Arm), selon la page de téléchargement.",
          "Le détourage d’objets dans les images ne fonctionne que sur Mac ; pour la vidéo, il faut une puce Apple et macOS 14 ou ultérieur."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "Sous-titres : selon le projet, la parole est transcrite sur votre appareil avec Whisper ou Parakeet.",
          "Voix : sans compte HeyGen, la documentation indique que Kokoro génère la voix sur votre ordinateur.",
          "L’agent qui écrit la vidéo est un service distinct et nécessite internet."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Demandez à votre agent : « Using /hyperframes, create a 10-second product intro with a fade-in title, a background video and subtle music. »",
          "Modifiez le fichier HTML et regardez l’aperçu se recharger.",
          "Dans Claude.ai ou ChatGPT, le connecteur HyperFrames construit et rend la vidéo dans votre compte HeyGen, pas sur votre ordinateur."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "« FFmpeg not found » : le rendu local exige FFmpeg (page de dépannage du projet).",
          "« No composition found » : le dossier doit contenir un `index.html` ; `npx hyperframes init` le crée.",
          "Le rendu diffère de l’aperçu : polices et version de Chrome peuvent varier ; le projet conseille `--docker`.",
          "La vidéo s’arrête trop tôt : la composition dure autant que la timeline d’animation, pas autant que le fichier vidéo.",
          "Signalement d’utilisateur : un ticket ouvert décrit HyperFrames Studio sous Windows ne se chargeant plus après un export."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [page télémétrie](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) indique que les événements n’incluent jamais chemins de fichiers, prompts, contenu des compositions ni vidéos.** Après connexion, l’usage est lié à votre compte.",
          "Les prompts et médias confiés à l’agent HyperFrames ou à d’autres modèles en ligne sont traités par ces services ; la politique de HeyGen couvre les siens."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[OpenChatCut](/fr/power-local-llm/openchatcut-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Édition open source gratuite / Pro payant",
            "Différence principale": "Éditeur construit autour d’un agent qui monte par chat ou MCP"
          },
          {
            "Application": "[FableCut](/fr/power-local-llm/fablecut-review)",
            "Plateformes": "Navigateur avec serveur Node local",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Timeline légère pilotée par des agents IA via un fichier de projet"
          },
          {
            "Application": "[Short Video Factory](/fr/power-local-llm/short-video-factory-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Transforme un prompt et vos clips en vidéos courtes plutôt qu’en scènes codées"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "HyperFrames est-il gratuit ?",
            "a": "Le framework et le rendu local sont gratuits. L’application Studio propose une offre gratuite avec des crédits limités pour les modèles en ligne."
          },
          {
            "q": "HyperFrames fonctionne-t-il hors ligne ?",
            "a": "Selon sa page de téléchargement, l’application ne fonctionne pas entièrement hors ligne. Les exports sont rendus sur votre ordinateur."
          },
          {
            "q": "Les vidéos d’une offre payante m’appartiennent-elles ?",
            "a": "Les conditions indiquent que HeyGen ne revendique pas la propriété du contenu d’une offre payante, mais obtient une large licence d’utilisation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "HyperFrames convient aux développeurs qui veulent un rendu reproductible avec la CLI open source sur leur machine. N’utilisez pas les sorties de l’offre Studio gratuite pour un travail payant ou client sans vérifier les conditions en vigueur ou prendre une offre payante. Si vous voulez un éditeur sans compte ni modèles en ligne, cherchez ailleurs."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[hyperframes.studio](https://hyperframes.studio/download), [pricing](https://hyperframes.studio/pricing) — offres, tarifs et configuration requise, lus le 25 décembre 2026",
          "[HeyGen Terms of Service](https://www.heygen.com/terms), [privacy policy](https://www.heygen.com/privacy) — droits sur les sorties, entraînement et éditeur",
          "[GitHub README](https://github.com/heygen-com/hyperframes#readme) — framework, licence et fonctions",
          "[Telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) — télémétrie",
          "[Releases](https://github.com/heygen-com/hyperframes/releases) — version",
          "[GitHub: CLI troubleshooting](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/docs/troubleshooting.md)",
          "[GitHub: common mistakes](https://github.com/heygen-com/hyperframes/blob/main/packages/core/docs/common-mistakes.md)",
          "[GitHub: issue 8840](https://github.com/heygen-com/hyperframes/issues/8840)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[OpenChatCut Review](/fr/power-local-llm/openchatcut-review) — un éditeur piloté par agent.",
          "[FableCut Review](/fr/power-local-llm/fablecut-review) — un éditeur navigateur pour agents IA.",
          "[Short Video Factory Review](/fr/power-local-llm/short-video-factory-review) — vidéos courtes automatisées.",
          "[Annuaire des logiciels LLM locaux](/fr/directory)"
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "HyperFrames: renderizado de vídeo open source desde HTML",
    "seoTitle": "HyperFrames: renderizado de vídeo open source desde HTML",
    "intro": "[HyperFrames](https://hyperframes.studio) es la herramienta de vídeo de HeyGen en dos partes: un framework de código abierto que convierte HTML en MP4 en tu ordenador y HyperFrames Studio, un editor con agente integrado y plan gratuito. La última versión es la 0.10.85, del 31 de diciembre de 2026.",
    "metaDescription": "HyperFrames genera vídeos desde HTML en tu equipo con un framework y una CLI Apache 2.0, además de una app Studio para macOS, Windows y Linux.",
    "twitterDescription": "HyperFrames genera vídeos desde HTML en tu equipo con un framework y una CLI Apache 2.0, además de una app Studio para macOS, Windows y Linux.",
    "audience": "Desarrolladores y creadores que quieren hacer vídeos con un agente de código o un editor y saber qué pueden hacer con el resultado.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hyperframes análisis",
    "targetKeywords": [
      "hyperframes análisis",
      "hyperframes studio",
      "heygen hyperframes",
      "html a vídeo",
      "hyperframes uso comercial",
      "descargar hyperframes",
      "editor de vídeo ia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**[HyperFrames](https://hyperframes.studio) genera vídeos a partir de HTML en tu propio ordenador con un framework Apache 2.0.** La app de edición Studio funciona en macOS, Windows y Linux.",
    "quickAnswerTop": {
      "es": {
        "question": "¿HyperFrames es gratis para vídeos comerciales?",
        "answer": "Para renderizar en local con el framework de código abierto, sí: el README indica Apache 2.0, sin tarifas por render ni umbrales de uso comercial. La app Studio es otro caso: según los términos generales de HeyGen, lo generado con el plan gratuito no es de uso comercial salvo que las condiciones del producto digan otra cosa, y no hallamos ninguna excepción para HyperFrames.",
        "bullets": [
          "Framework y CLI: Apache 2.0, requiere Node.js 22.19 o posterior y FFmpeg.",
          "App Studio: macOS 13+, Windows 10+ de 64 bits, Linux x86_64.",
          "La app Studio usa una cuenta gratuita de HeyGen y conexión a internet.",
          "Pro cuesta 25 US$ al mes y Max 59 US$."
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
        "label": "Antes de instalar HyperFrames",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es HyperFrames?",
        "anchor": "what-is-hyperframes"
      },
      {
        "label": "Descarga e instalación",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Cómo configurar HyperFrames",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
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
            "text": "HyperFrames es el framework de código abierto de HTML a vídeo de HeyGen, con una app editora Studio con planes gratuito y de pago."
          },
          {
            "type": "plain-terms",
            "text": "Describes o programas un vídeo, lo ves en una línea de tiempo y exportas un MP4; los derechos sobre ese archivo dependen de la vía elegida."
          }
        ],
        "items": [
          "Versión actual: 0.10.85, 31 de diciembre de 2026.",
          "El framework es Apache 2.0; los términos de HeyGen no se aplican a los componentes de código abierto usados bajo sus licencias.",
          "Derechos en Studio: en los planes de pago tus vídeos son tuyos; según los términos de HeyGen, lo generado con el plan gratuito es para uso no comercial, salvo términos específicos del producto.",
          "Editor: HeyGen Technology Inc., Los Ángeles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado HyperFrames en la práctica. Este análisis se basa en las páginas publicadas por el proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar HyperFrames",
        "content": "**Lee esto antes de crear un vídeo con el que quieras ganar dinero.**",
        "items": [
          "**Derechos del plan gratuito:** según el apartado 3(c) de los [términos de HeyGen](https://www.heygen.com/terms), HeyGen conserva la propiedad de las salidas de un plan gratuito; publicidad, trabajos para clientes y otros usos comerciales quedan excluidos, salvo lo que digan términos específicos del producto.",
          "**Entrenamiento:** los mismos términos permiten a HeyGen usar el contenido gratuito elegible para entrenar modelos de IA y licenciarlo a terceros, una vez que esas cláusulas te obliguen y tras tu consentimiento donde la ley lo exija. En planes de pago conservas la propiedad y puedes excluirte del entrenamiento por correo o en los ajustes.",
          "**Partes en línea:** la app necesita internet para iniciar sesión y sus agentes usan modelos en línea.",
          "**Telemetría:** la CLI y Studio envían datos de uso a PostHog en Estados Unidos. En la UE, el EEE, Reino Unido y Suiza está desactivada hasta que aceptes; en otros lugares se activa tras un aviso en el primer uso. `npx hyperframes telemetry disable` la apaga."
        ]
      },
      "overview": {
        "id": "what-is-hyperframes",
        "title": "¿Qué es HyperFrames?",
        "content": [
          "**HyperFrames convierte HTML, CSS, medios y animaciones navegables en vídeos MP4, con la misma salida para la misma entrada.** Agentes como Claude Code, Codex y Cursor lo usan mediante skills.",
          "HyperFrames Studio pone un agente junto a una vista previa en vivo y una línea de tiempo. Funciona en el navegador o como app de escritorio, que también puede ejecutar tu propio agente, por ejemplo Claude Code u OpenCode."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga e instalación",
        "content": [
          "**La línea de comandos no requiere cuenta; la app Studio sí.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[hyperframes.studio](https://hyperframes.studio)"
          },
          {
            "Opción": "App Studio",
            "Cómo obtenerlo": "[Descarga](https://hyperframes.studio/download): `.dmg`, `.exe`, `.AppImage` o `.deb`"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo obtenerlo": "`npx hyperframes init my-video`, luego `preview` y `render`"
          },
          {
            "Opción": "Skills para agentes",
            "Cómo obtenerlo": "`npx skills add heygen-com/hyperframes`"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[heygen.com/privacy](https://www.heygen.com/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/heygen-com/hyperframes)"
          }
        ],
        "note": "Precios según la [página de precios](https://hyperframes.studio/pricing): Free 0 US$ con 5.000 créditos únicos, Pro 25 US$ y Max 59 US$ al mes. Los precios en tu país pueden variar según impuestos locales."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Funciones según el proyecto.**"
        ],
        "items": [
          "**Render local.** Exporta MP4, WebM o MOV en tu ordenador; según la página de la app, sin límite en todos los planes.",
          "**Subtítulos.** El habla se transcribe en el dispositivo con Whisper o Parakeet y se sincroniza palabra a palabra.",
          "**Locución.** Sin cuenta de HeyGen, la documentación indica que la voz usa Kokoro en tu ordenador.",
          "**Agentes y MCP.** Skills para agentes de código y un conector para asistentes de chat."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar HyperFrames",
        "numberedItems": [
          "Instala Node.js 22.19 o posterior y FFmpeg.",
          "Da las skills a tu agente de código: `npx skills add heygen-com/hyperframes` y elige Core Skills.",
          "Crea un proyecto con `npx hyperframes init my-video`.",
          "Revísalo con `preview` y exporta con `render`.",
          "¿Prefieres una app? Descarga HyperFrames Studio e inicia sesión con una cuenta gratuita de HeyGen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "App Studio: macOS 13 o posterior (Apple silicon o Intel), Windows 10 o posterior de 64 bits, Linux x86_64 (sin versión Arm), según la página de descarga.",
          "Recortar objetos de imágenes solo funciona en Mac; en vídeo requiere Apple silicon y macOS 14 o posterior."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "Subtítulos: según el proyecto, la voz se transcribe en tu equipo con Whisper o Parakeet.",
          "Voz: sin cuenta de HeyGen, la documentación indica que Kokoro genera la voz en tu ordenador.",
          "El agente que escribe el vídeo es un servicio aparte y necesita internet."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Pide a tu agente: «Using /hyperframes, create a 10-second product intro with a fade-in title, a background video and subtle music.»",
          "Cambia el archivo HTML y mira cómo se recarga la vista previa.",
          "En Claude.ai o ChatGPT, el conector de HyperFrames crea y renderiza en tu cuenta de HeyGen, no en tu ordenador."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "«FFmpeg not found»: el renderizado local necesita FFmpeg instalado (página de solución de problemas del proyecto).",
          "«No composition found»: la carpeta necesita un `index.html`; `npx hyperframes init` lo crea.",
          "El render difiere de la vista previa: las fuentes y la versión de Chrome pueden variar; el proyecto sugiere `--docker`.",
          "El vídeo se corta antes: la composición dura lo que la línea de tiempo de la animación, no lo que el archivo de vídeo.",
          "Informe de un usuario: una incidencia abierta describe que HyperFrames Studio en Windows no carga después de exportar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [página de telemetría](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) dice que los eventos nunca incluyen rutas de archivo, prompts, contenido de las composiciones ni vídeo.** Tras iniciar sesión, el uso se vincula a tu cuenta.",
          "Los prompts y medios que das al agente de HyperFrames u otros modelos en línea los procesan esos servicios; la política de HeyGen cubre los suyos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del editor."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[OpenChatCut](/es/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Edición gratuita de código abierto / Pro de pago",
            "Diferencia principal": "Editor basado en un agente que monta por chat o MCP"
          },
          {
            "Aplicación": "[FableCut](/es/power-local-llm/fablecut-review)",
            "Plataformas": "Navegador con servidor Node local",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Línea de tiempo ligera que los agentes de IA controlan con un archivo de proyecto"
          },
          {
            "Aplicación": "[Short Video Factory](/es/power-local-llm/short-video-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Convierte un prompt y tus clips en vídeos cortos en lugar de escenas en código"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿HyperFrames es gratis?",
            "a": "El framework y el render local son gratis. La app Studio tiene un plan gratuito con créditos limitados para modelos en línea."
          },
          {
            "q": "¿Funciona HyperFrames sin conexión?",
            "a": "Según su página de descarga, la app no funciona del todo sin conexión. Las exportaciones se renderizan en tu ordenador."
          },
          {
            "q": "¿Son míos los vídeos de un plan de pago?",
            "a": "Según los términos, HeyGen no reclama la propiedad del contenido de un plan de pago, pero obtiene una amplia licencia de uso."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "HyperFrames encaja con desarrolladores que quieren un render repetible con la CLI de código abierto en su equipo. No uses salidas del plan gratuito de Studio en trabajos pagados o de clientes sin revisar los términos vigentes o contratar un plan de pago. Si necesitas un editor sin cuenta ni modelos en línea, busca otro."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[hyperframes.studio](https://hyperframes.studio/download), [pricing](https://hyperframes.studio/pricing) — planes, precios y requisitos, leídos el 25 de diciembre de 2026",
          "[HeyGen Terms of Service](https://www.heygen.com/terms), [privacy policy](https://www.heygen.com/privacy) — derechos sobre las salidas, entrenamiento y editor",
          "[GitHub README](https://github.com/heygen-com/hyperframes#readme) — framework, licencia y funciones",
          "[Telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) — telemetría",
          "[Releases](https://github.com/heygen-com/hyperframes/releases) — versión",
          "[GitHub: CLI troubleshooting](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/docs/troubleshooting.md)",
          "[GitHub: common mistakes](https://github.com/heygen-com/hyperframes/blob/main/packages/core/docs/common-mistakes.md)",
          "[GitHub: issue 8840](https://github.com/heygen-com/hyperframes/issues/8840)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[OpenChatCut Review](/es/power-local-llm/openchatcut-review) — un editor guiado por agente.",
          "[FableCut Review](/es/power-local-llm/fablecut-review) — un editor en navegador para agentes de IA.",
          "[Short Video Factory Review](/es/power-local-llm/short-video-factory-review) — vídeos cortos automatizados.",
          "[Directorio de software LLM local](/es/directory)"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "HyperFrames: renderização de vídeo open source com HTML",
    "seoTitle": "HyperFrames: renderização de vídeo open source com HTML",
    "intro": "O [HyperFrames](https://hyperframes.studio) é a ferramenta de vídeo da HeyGen em duas partes: um framework de código aberto que transforma HTML em MP4 no seu computador e o HyperFrames Studio, um editor com agente integrado e plano grátis. A versão mais recente é a 0.10.85, de 31 de dezembro de 2026.",
    "metaDescription": "HyperFrames gera vídeos a partir de HTML no seu computador com um framework e CLI Apache 2.0, além de um app Studio para macOS, Windows e Linux.",
    "twitterDescription": "HyperFrames gera vídeos a partir de HTML no seu computador com um framework e CLI Apache 2.0, além de um app Studio para macOS, Windows e Linux.",
    "audience": "Desenvolvedores e criadores que querem fazer vídeos com um agente de código ou um editor e saber o que podem fazer com o resultado.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hyperframes análise",
    "targetKeywords": [
      "hyperframes análise",
      "hyperframes studio",
      "heygen hyperframes",
      "html para vídeo",
      "hyperframes uso comercial",
      "baixar hyperframes",
      "editor de vídeo ia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**O [HyperFrames](https://hyperframes.studio) gera vídeos a partir de HTML no seu próprio computador com um framework Apache 2.0.** O app de edição Studio roda no macOS, Windows e Linux.",
    "quickAnswerTop": {
      "pt": {
        "question": "O HyperFrames é grátis para vídeos comerciais?",
        "answer": "Para renderizar localmente com o framework de código aberto, sim: o README informa Apache 2.0, sem taxa por render nem limite para uso comercial. O app Studio é um caso à parte: segundo os termos gerais da HeyGen, o que é gerado no plano gratuito não pode ter uso comercial, salvo se os termos do produto disserem o contrário, e não encontramos exceção para o HyperFrames.",
        "bullets": [
          "Framework e CLI: Apache 2.0, exige Node.js 22.19 ou superior e FFmpeg.",
          "App Studio: macOS 13+, Windows 10+ 64 bits, Linux x86_64.",
          "O app Studio usa uma conta HeyGen grátis e conexão com a internet.",
          "Pro custa US$ 25 por mês e Max US$ 59."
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
        "label": "Antes de instalar o HyperFrames",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o HyperFrames?",
        "anchor": "what-is-hyperframes"
      },
      {
        "label": "Download e instalação",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Como configurar o HyperFrames",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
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
        "label": "Leituras relacionadas",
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
            "text": "HyperFrames é o framework de código aberto de HTML para vídeo da HeyGen, com um app editor Studio em planos grátis e pagos."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve ou programa um vídeo, vê na linha do tempo e exporta um MP4; os direitos sobre o arquivo dependem do caminho escolhido."
          }
        ],
        "items": [
          "Versão atual: 0.10.85, 31 de dezembro de 2026.",
          "O framework é Apache 2.0; os termos da HeyGen não se aplicam aos componentes de código aberto usados sob suas licenças.",
          "Direitos no Studio: nos planos pagos os vídeos continuam seus; pelos termos da HeyGen, a saída do plano grátis é para uso não comercial, salvo termos específicos do produto.",
          "Fornecedor: HeyGen Technology Inc., Los Angeles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o HyperFrames na prática. Esta análise se baseia nas páginas publicadas pelo projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o HyperFrames",
        "content": "**Leia isto antes de criar um vídeo com o qual pretende ganhar dinheiro.**",
        "items": [
          "**Direitos do plano grátis:** pela seção 3(c) dos [termos da HeyGen](https://www.heygen.com/terms), a HeyGen mantém a propriedade das saídas de um plano grátis; publicidade, trabalho para clientes e outros usos comerciais ficam vetados, salvo o que disserem termos específicos do produto.",
          "**Treinamento:** os mesmos termos permitem que a HeyGen use conteúdo grátis elegível para treinar modelos de IA e o licencie a terceiros, depois que essas cláusulas passarem a valer para você e após consentimento quando a lei exigir. Nos planos pagos você mantém a propriedade e pode sair do treinamento por e-mail ou nas configurações.",
          "**Partes online:** o app precisa de internet para o login, e seus agentes usam modelos online.",
          "**Telemetria:** a CLI e o Studio enviam dados de uso ao PostHog nos Estados Unidos. Na UE, no EEE, no Reino Unido e na Suíça ela fica desligada até você aceitar; em outros lugares liga após um aviso no primeiro uso. `npx hyperframes telemetry disable` desativa."
        ]
      },
      "overview": {
        "id": "what-is-hyperframes",
        "title": "O que é o HyperFrames?",
        "content": [
          "**O HyperFrames transforma HTML, CSS, mídia e animações navegáveis em vídeos MP4, com a mesma saída para a mesma entrada.** Agentes como Claude Code, Codex e Cursor o usam por meio de skills.",
          "O HyperFrames Studio coloca um agente ao lado de uma prévia ao vivo e de uma linha do tempo. Roda no navegador ou como app de desktop, que também executa o seu próprio agente, como Claude Code ou OpenCode."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download e instalação",
        "content": [
          "**A linha de comando não pede conta; o app Studio pede.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[hyperframes.studio](https://hyperframes.studio)"
          },
          {
            "Opção": "App Studio",
            "Como obter": "[Download](https://hyperframes.studio/download): `.dmg`, `.exe`, `.AppImage` ou `.deb`"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "`npx hyperframes init my-video`, depois `preview` e `render`"
          },
          {
            "Opção": "Skills para agentes",
            "Como obter": "`npx skills add heygen-com/hyperframes`"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[heygen.com/privacy](https://www.heygen.com/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/heygen-com/hyperframes)"
          }
        ],
        "note": "Preços da [página de preços](https://hyperframes.studio/pricing): Free US$ 0 com 5.000 créditos únicos, Pro US$ 25 e Max US$ 59 por mês. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Recursos descritos pelo projeto.**"
        ],
        "items": [
          "**Renderização local.** Exporta MP4, WebM ou MOV no seu computador; segundo a página do app, sem limite em todos os planos.",
          "**Legendas.** A fala é transcrita no aparelho com Whisper ou Parakeet e sincronizada palavra por palavra.",
          "**Narração.** Sem conta HeyGen, a documentação diz que a voz usa o Kokoro no seu computador.",
          "**Agentes e MCP.** Skills para agentes de código e um conector para assistentes de chat."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o HyperFrames",
        "numberedItems": [
          "Instale o Node.js 22.19 ou mais recente e o FFmpeg.",
          "Dê as skills ao seu agente de código: `npx skills add heygen-com/hyperframes` e escolha Core Skills.",
          "Crie um projeto com `npx hyperframes init my-video`.",
          "Confira com `preview` e exporte com `render`.",
          "Prefere um app? Baixe o HyperFrames Studio e entre com uma conta gratuita da HeyGen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "App Studio: macOS 13 ou mais recente (Apple silicon ou Intel), Windows 10 ou mais recente de 64 bits, Linux x86_64 (sem versão Arm), segundo a página de download.",
          "Recortar objetos de imagens só funciona em Mac; em vídeo exige Apple silicon e macOS 14 ou mais recente."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "Legendas: segundo o projeto, a fala é transcrita no seu aparelho com Whisper ou Parakeet.",
          "Voz: sem conta da HeyGen, a documentação diz que o Kokoro gera a voz no seu computador.",
          "O agente que escreve o vídeo é um serviço à parte e precisa de internet."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Peça ao seu agente: “Using /hyperframes, create a 10-second product intro with a fade-in title, a background video and subtle music.”",
          "Altere o arquivo HTML e veja a prévia recarregar.",
          "No Claude.ai ou no ChatGPT, o conector do HyperFrames monta e renderiza na sua conta HeyGen, não no seu computador."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "“FFmpeg not found”: a renderização local precisa do FFmpeg instalado (página de solução de problemas do projeto).",
          "“No composition found”: a pasta precisa de um `index.html`; `npx hyperframes init` cria um.",
          "O render difere da prévia: fontes e versão do Chrome podem variar; o projeto sugere `--docker`.",
          "O vídeo termina cedo: a composição dura o mesmo que a linha do tempo da animação, não que o arquivo de vídeo.",
          "Relato de usuário: uma issue aberta descreve o HyperFrames Studio no Windows sem carregar depois de uma exportação."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [página de telemetria](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) diz que os eventos nunca incluem caminhos de arquivo, prompts, conteúdo das composições ou vídeo.** Após o login, o uso é vinculado à sua conta.",
          "Prompts e mídias enviados ao agente do HyperFrames ou a outros modelos online são processados por esses serviços; a política da HeyGen cobre os dela."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações da editora."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[OpenChatCut](/pt/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Edição grátis de código aberto / Pro pago",
            "Principal diferença": "Editor em torno de um agente que edita por chat ou MCP"
          },
          {
            "Aplicativo": "[FableCut](/pt/power-local-llm/fablecut-review)",
            "Plataformas": "Navegador com servidor Node local",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Linha do tempo leve que agentes de IA controlam por um arquivo de projeto"
          },
          {
            "Aplicativo": "[Short Video Factory](/pt/power-local-llm/short-video-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Transforma um prompt e seus clipes em vídeos curtos em vez de cenas em código"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O HyperFrames é grátis?",
            "a": "O framework e a renderização local são grátis. O app Studio tem um plano grátis com créditos limitados para modelos online."
          },
          {
            "q": "O HyperFrames funciona offline?",
            "a": "Segundo a página de download, o app não funciona totalmente offline. As exportações são renderizadas no seu computador."
          },
          {
            "q": "Os vídeos de um plano pago são meus?",
            "a": "Pelos termos, a HeyGen não reivindica a propriedade do conteúdo de um plano pago, mas recebe uma ampla licença de uso."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O HyperFrames serve a desenvolvedores que querem renderização repetível com a CLI de código aberto na própria máquina. Não use saídas do plano grátis do Studio em trabalho pago ou de clientes sem conferir os termos atuais ou assinar um plano pago. Se precisa de um editor sem conta nem modelos online, procure outro."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[hyperframes.studio](https://hyperframes.studio/download), [pricing](https://hyperframes.studio/pricing) — planos, preços e requisitos, lidos em 25 de dezembro de 2026",
          "[HeyGen Terms of Service](https://www.heygen.com/terms), [privacy policy](https://www.heygen.com/privacy) — direitos sobre as saídas, treinamento e fornecedor",
          "[GitHub README](https://github.com/heygen-com/hyperframes#readme) — framework, licença e recursos",
          "[Telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) — telemetria",
          "[Releases](https://github.com/heygen-com/hyperframes/releases) — versão",
          "[GitHub: CLI troubleshooting](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/docs/troubleshooting.md)",
          "[GitHub: common mistakes](https://github.com/heygen-com/hyperframes/blob/main/packages/core/docs/common-mistakes.md)",
          "[GitHub: issue 8840](https://github.com/heygen-com/hyperframes/issues/8840)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[OpenChatCut Review](/pt/power-local-llm/openchatcut-review) — um editor guiado por agente.",
          "[FableCut Review](/pt/power-local-llm/fablecut-review) — um editor no navegador para agentes de IA.",
          "[Short Video Factory Review](/pt/power-local-llm/short-video-factory-review) — vídeos curtos automatizados.",
          "[Diretório de software de LLM local](/pt/directory)"
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "HyperFrames：HTMLから動画を作るオープンソース",
    "seoTitle": "HyperFrames：HTMLから動画を作るオープンソース",
    "intro": "[HyperFrames](https://hyperframes.studio)はHeyGenの動画ツールで、HTMLを手元のPCでMP4に変換するオープンソースのフレームワークと、エージェント内蔵で無料プランもある編集アプリ「HyperFrames Studio」の2つからなります。最新版は2026年12月31日公開の0.10.85です。",
    "metaDescription": "HyperFramesは、Apache 2.0のフレームワークとCLIでHTMLから自分のPC上で動画を生成できるツールです。macOS、Windows、Linux向けのStudioアプリもあります。",
    "twitterDescription": "HyperFramesは、Apache 2.0のフレームワークとCLIでHTMLから自分のPC上で動画を生成できるツールです。macOS、Windows、Linux向けのStudioアプリもあります。",
    "audience": "コーディングエージェントや編集アプリで動画を作り、成果物の利用範囲を把握しておきたい開発者と制作者。",
    "readTime": "約7分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hyperframes レビュー",
    "targetKeywords": [
      "hyperframes レビュー",
      "hyperframes studio",
      "heygen hyperframes",
      "html 動画 変換",
      "hyperframes 商用利用",
      "hyperframes ダウンロード",
      "ai 動画編集"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**[HyperFrames](https://hyperframes.studio)はApache 2.0のフレームワークで、HTMLから手元のPCで動画を書き出せます。**編集アプリのStudioはmacOS、Windows、Linuxで動作します。",
    "quickAnswerTop": {
      "ja": {
        "question": "HyperFramesは商用動画でも無料ですか？",
        "answer": "オープンソースのフレームワークを使うローカルレンダリングは無料です。READMEはApache 2.0で、レンダーごとの料金も商用利用の上限もないとしています。Studioアプリは別で、HeyGenの一般規約では製品別の規約に定めがない限り無料プランの出力は非商用です。HyperFrames向けの例外は見つかりませんでした。",
        "bullets": [
          "フレームワークとCLI：Apache 2.0、Node.js 22.19以降とFFmpegが必要。",
          "Studioアプリ：macOS 13以降、64ビット版Windows 10以降、Linux x86_64。",
          "Studioアプリは無料のHeyGenアカウントとインターネット接続を使います。",
          "Proは月25米ドル、Maxは月59米ドル。"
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
        "label": "HyperFramesを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "HyperFramesとは",
        "anchor": "what-is-hyperframes"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "HyperFramesのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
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
        "label": "情報源",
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
            "text": "HyperFramesは、HeyGenのオープンソースのHTML動画化フレームワークと、無料・有料プランのある編集アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "動画を言葉かコードで作り、タイムラインで確認してMP4に書き出します。ファイルの権利はどの方法で作ったかで変わります。"
          }
        ],
        "items": [
          "最新版：0.10.85（2026年12月31日）。",
          "フレームワークはApache 2.0。オープンソース部分をそのライセンスで使う場合、HeyGenの規約は適用されません。",
          "Studioでの権利：有料プランでは動画の所有権はあなたにあります。HeyGenの規約上、無料プランの出力は非商用利用向けです（製品固有の規約がある場合を除く）。",
          "提供元：HeyGen Technology Inc.（ロサンゼルス）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはHyperFramesを実機で検証していません。本レビューはプロジェクトが公開している情報に基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "HyperFramesを導入する前に",
        "content": "**収益化する動画を作る前に、次の点を確認してください。**",
        "items": [
          "**無料プランの権利：**[HeyGenの利用規約](https://www.heygen.com/terms)第3条(c)では、無料プランで生成した出力の所有権はHeyGenに残り、製品固有の規約に定めがない限り、広告、受託制作、その他の商用利用はできません。",
          "**学習利用：**同じ規約により、対象となる無料プランのコンテンツは、学習条項が利用者に適用された後（法律上必要な場合は同意の後）、AIモデルの学習に使われ、第三者にもライセンスされることがあります。有料プランでは所有権は利用者にあり、メールまたは設定から学習利用を拒否できます。",
          "**オンライン部分：**サインインにはネット接続が必要で、エージェントはオンラインのモデルを使います。",
          "**テレメトリ：**CLIとStudioは利用データを米国のPostHogに送ります。EU、EEA、英国、スイスでは同意するまでオフ、その他の地域では初回の通知後にオンになります。`npx hyperframes telemetry disable`で停止できます。"
        ]
      },
      "overview": {
        "id": "what-is-hyperframes",
        "title": "HyperFramesとは",
        "content": [
          "**HyperFramesはHTML、CSS、メディア、シーク可能なアニメーションをMP4に変換し、同じ入力からは同じ出力が得られます。**Claude Code、Codex、Cursorなどのエージェントはスキル経由で利用します。",
          "HyperFrames Studioは、ライブプレビューとタイムラインの横にエージェントを置いた編集画面です。ブラウザ版とデスクトップ版があり、デスクトップ版はClaude CodeやOpenCodeなど自分のエージェントも動かせます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**コマンドラインはアカウント不要ですが、Studioアプリは必要です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[hyperframes.studio](https://hyperframes.studio)"
          },
          {
            "項目": "Studioアプリ",
            "入手方法": "[ダウンロード](https://hyperframes.studio/download)：`.dmg`、`.exe`、`.AppImage`、`.deb`"
          },
          {
            "項目": "コマンドライン",
            "入手方法": "`npx hyperframes init my-video`のあと`preview`と`render`"
          },
          {
            "項目": "エージェント用スキル",
            "入手方法": "`npx skills add heygen-com/hyperframes`"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[heygen.com/privacy](https://www.heygen.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/heygen-com/hyperframes)"
          }
        ],
        "note": "[料金ページ](https://hyperframes.studio/pricing)によると、Freeは0米ドル（初回のみ5,000クレジット）、Proは月25米ドル、Maxは月59米ドルです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下はプロジェクトが説明する機能です。**"
        ],
        "items": [
          "**ローカルレンダリング。**MP4、WebM、MOVを手元のPCで書き出します。アプリのページでは全プランで無制限とされています。",
          "**字幕。**WhisperかParakeetで端末上で文字起こしし、単語単位で時間を合わせます。",
          "**ナレーション。**HeyGenアカウントがない場合、音声は手元のKokoroを使うと文書にあります。",
          "**エージェントとMCP。**コーディングエージェント用スキルと、チャットアシスタント向けコネクタがあります。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "HyperFramesのセットアップ手順",
        "numberedItems": [
          "Node.js 22.19以降とFFmpegをインストールします。",
          "コーディングエージェントにスキルを追加します。`npx skills add heygen-com/hyperframes`を実行し、Core Skillsを選びます。",
          "`npx hyperframes init my-video`でプロジェクトを作成します。",
          "`preview`で確認し、`render`で書き出します。",
          "アプリで使う場合は、HyperFrames Studioをダウンロードし、無料のHeyGenアカウントでサインインします。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作要件",
        "items": [
          "Studioアプリの要件は、ダウンロードページによるとmacOS 13以降（Apple siliconまたはIntel）、64ビットのWindows 10以降、Linux x86_64（Arm版はなし）です。",
          "画像の被写体切り抜きはMacのみ対応で、動画ではApple siliconとmacOS 14以降が必要です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "字幕：プロジェクトによれば、音声はWhisperまたはParakeetで端末上で文字起こしされます。",
          "音声合成：HeyGenアカウントがない場合、ドキュメントによればKokoroがPC上で音声を生成します。",
          "動画を書くエージェントは別のサービスで、インターネット接続が必要です。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "エージェントに「Using /hyperframes, create a 10-second product intro with a fade-in title, a background video and subtle music.」と依頼します。",
          "HTMLファイルを編集すると、プレビューが再読み込みされます。",
          "Claude.aiやChatGPTでは、HyperFramesコネクタがPCではなくHeyGenアカウント側で作成・レンダリングします。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "「FFmpeg not found」：ローカルレンダリングにはFFmpegが必要です（プロジェクトのトラブルシューティング）。",
          "「No composition found」：フォルダーに`index.html`が必要です。`npx hyperframes init`で作成できます。",
          "プレビューと出力が違う：フォントやChromeのバージョン差が原因になり得ます。プロジェクトは`--docker`を勧めています。",
          "動画が途中で終わる：コンポジションの長さは動画ファイルではなくアニメーションのタイムラインで決まります。",
          "ユーザー報告：Windowsで書き出し後にHyperFrames Studioが読み込めなくなるという未解決のIssueがあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[テレメトリの説明](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx)では、送信内容にファイルパス、プロンプト、作品の中身、動画は含まれないとされています。**サインイン後は利用状況がアカウントに紐づきます。",
          "HyperFramesのエージェントや他のオンラインモデルに渡したプロンプトや素材は各サービスで処理され、HeyGen分は同社のプライバシーポリシーが適用されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは提供元の説明です。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応プラットフォーム",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[OpenChatCut](/ja/power-local-llm/openchatcut-review)",
            "対応プラットフォーム": "Windows、Mac、Linux",
            "価格・ライセンス": "無料のオープンソース版／有料Pro",
            "主な違い": "チャットやMCPで編集するエージェント中心のエディタ"
          },
          {
            "アプリ": "[FableCut](/ja/power-local-llm/fablecut-review)",
            "対応プラットフォーム": "ブラウザ＋ローカルNodeサーバー",
            "価格・ライセンス": "無料／MIT",
            "主な違い": "1つのプロジェクトファイルでAIエージェントが操作する軽量タイムライン"
          },
          {
            "アプリ": "[Short Video Factory](/ja/power-local-llm/short-video-factory-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格・ライセンス": "無料／AGPL-3.0",
            "主な違い": "コードによる場面作りではなく、指示と素材から短尺動画を自動生成"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "HyperFramesは無料ですか？",
            "a": "フレームワークとローカルレンダリングは無料です。Studioアプリには、オンラインモデル用クレジットに上限のある無料プランがあります。"
          },
          {
            "q": "HyperFramesはオフラインで使えますか？",
            "a": "ダウンロードページによると、アプリは完全なオフラインでは動きません。書き出しは手元のPCで行われます。"
          },
          {
            "q": "有料プランの動画は自分のものですか？",
            "a": "規約では、有料プランのコンテンツの所有権をHeyGenは主張しませんが、広い利用許諾を得るとされています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "オープンソースのCLIで、手元のPCから再現性のある書き出しをしたい開発者に向いています。Studio無料プランの出力は、最新の規約を確認するか有料プランにするまで、有償や受託の仕事には使わないでください。アカウントやオンラインモデルなしの編集ソフトが必要なら、他を検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[hyperframes.studio](https://hyperframes.studio/download), [pricing](https://hyperframes.studio/pricing) — プラン、価格、動作環境（2026年12月25日閲覧）",
          "[HeyGen Terms of Service](https://www.heygen.com/terms), [privacy policy](https://www.heygen.com/privacy) — 出力の権利、学習利用、提供元",
          "[GitHub README](https://github.com/heygen-com/hyperframes#readme) — フレームワーク、ライセンス、機能",
          "[Telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) — テレメトリ",
          "[Releases](https://github.com/heygen-com/hyperframes/releases) — バージョン",
          "[GitHub: CLI troubleshooting](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/docs/troubleshooting.md)",
          "[GitHub: common mistakes](https://github.com/heygen-com/hyperframes/blob/main/packages/core/docs/common-mistakes.md)",
          "[GitHub: issue 8840](https://github.com/heygen-com/hyperframes/issues/8840)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenChatCut Review](/ja/power-local-llm/openchatcut-review) — エージェントで操作するエディタ。",
          "[FableCut Review](/ja/power-local-llm/fablecut-review) — AIエージェント向けのブラウザエディタ。",
          "[Short Video Factory Review](/ja/power-local-llm/short-video-factory-review) — 短尺動画の自動生成。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "HyperFrames：用 HTML 本地渲染视频",
    "seoTitle": "HyperFrames：用 HTML 本地渲染视频",
    "intro": "[HyperFrames](https://hyperframes.studio) 是 HeyGen 的视频工具，分两部分：一个在本机把 HTML 渲染成 MP4 的开源框架，以及带内置智能体和免费套餐的编辑应用 HyperFrames Studio。最新版本为 2026 年 12 月 31 日发布的 0.10.85。",
    "metaDescription": "HyperFrames 是基于 Apache 2.0 的开源框架和命令行工具，可在你的电脑上把 HTML 渲染成视频，另有适用于 macOS、Windows 和 Linux 的 Studio 应用。",
    "twitterDescription": "HyperFrames 是基于 Apache 2.0 的开源框架和命令行工具，可在你的电脑上把 HTML 渲染成视频，另有适用于 macOS、Windows 和 Linux 的 Studio 应用。",
    "audience": "想用编程智能体或编辑应用制作视频，并需要清楚成品可以如何使用的开发者和创作者。",
    "readTime": "约 7 分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hyperframes 评测",
    "targetKeywords": [
      "hyperframes 评测",
      "hyperframes studio",
      "heygen hyperframes",
      "html 转视频",
      "hyperframes 商用",
      "hyperframes 下载",
      "ai 视频编辑"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**[HyperFrames](https://hyperframes.studio) 使用 Apache 2.0 框架，在你自己的电脑上把 HTML 渲染成视频。**Studio 编辑应用可在 macOS、Windows 和 Linux 上运行。",
    "quickAnswerTop": {
      "zh": {
        "question": "HyperFrames 做商用视频免费吗？",
        "answer": "用开源框架在本地渲染是免费的：README 称采用 Apache 2.0，没有按次渲染费，也没有商用门槛。Studio 应用情况不同：HeyGen 通用条款称免费套餐的生成内容仅限非商业用途，除非产品专属条款另有规定，我们没有找到 HyperFrames 的例外。",
        "bullets": [
          "框架与命令行：Apache 2.0，需要 Node.js 22.19 以上和 FFmpeg。",
          "Studio 应用：macOS 13 以上、64 位 Windows 10 以上、Linux x86_64。",
          "Studio 应用使用免费的 HeyGen 账户和网络连接。",
          "Pro 每月 25 美元，Max 每月 59 美元。"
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
        "label": "安装 HyperFrames 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "HyperFrames 是什么？",
        "anchor": "what-is-hyperframes"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "HyperFrames 安装与设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
        "label": "信息来源",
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
            "text": "HyperFrames 是 HeyGen 的开源 HTML 转视频框架，另有分免费和付费套餐的 Studio 编辑应用。"
          },
          {
            "type": "plain-terms",
            "text": "用文字描述或写代码制作视频，在时间线上查看并导出 MP4；文件的权利归属取决于你走哪条路径。"
          }
        ],
        "items": [
          "当前版本：0.10.85，2026 年 12 月 31 日。",
          "框架采用 Apache 2.0；按许可证使用开源组件时，HeyGen 条款不适用。",
          "Studio 权利：付费套餐下视频归你所有；按 HeyGen 条款，免费套餐的成品供非商业使用（产品专属条款另有规定的除外）。",
          "发行方：洛杉矶的 HeyGen Technology Inc.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 HyperFrames 做实机测试。本评测依据项目自己发布的页面。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 HyperFrames 之前",
        "content": "**如果想靠视频赚钱，动手前请先看这几点。**",
        "items": [
          "**免费套餐权利：**[HeyGen 条款](https://www.heygen.com/terms)第 3(c) 条规定，免费套餐生成内容的所有权归 HeyGen；除产品专属条款另有规定外，不得用于广告、客户项目或其他商业服务。",
          "**模型训练：**同一条款允许 HeyGen 将符合条件的免费套餐内容用于训练 AI 模型，并可授权给第三方；前提是相关训练条款已对你生效，法律要求同意时须先取得同意。付费套餐下内容归你所有，可通过邮件或产品内设置退出训练。",
          "**联网部分：**登录需要网络，内置及外接智能体使用在线模型。",
          "**遥测：**命令行和 Studio 会把使用数据发送到美国的 PostHog。在欧盟、欧洲经济区、英国和瑞士，同意前默认关闭；其他地区在首次提示后默认开启。运行 `npx hyperframes telemetry disable` 可关闭。"
        ]
      },
      "overview": {
        "id": "what-is-hyperframes",
        "title": "HyperFrames 是什么？",
        "content": [
          "**HyperFrames 把 HTML、CSS、媒体素材和可定位动画转换为 MP4，相同输入得到相同输出。**Claude Code、Codex、Cursor 等智能体可通过技能包使用它。",
          "HyperFrames Studio 在实时预览和时间线旁放置一个智能体，可在浏览器或桌面应用中使用；桌面版还能运行你自己的智能体，例如 Claude Code 或 OpenCode。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**命令行方式无需账户，Studio 应用需要。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[hyperframes.studio](https://hyperframes.studio)"
          },
          {
            "项目": "Studio 应用",
            "获取方式": "[下载](https://hyperframes.studio/download)：`.dmg`、`.exe`、`.AppImage` 或 `.deb`"
          },
          {
            "项目": "命令行",
            "获取方式": "`npx hyperframes init my-video`，再执行 `preview` 和 `render`"
          },
          {
            "项目": "智能体技能包",
            "获取方式": "`npx skills add heygen-com/hyperframes`"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[heygen.com/privacy](https://www.heygen.com/privacy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/heygen-com/hyperframes)"
          }
        ],
        "note": "[价格页](https://hyperframes.studio/pricing)显示：Free 为 0 美元，含一次性 5,000 积分；Pro 每月 25 美元，Max 每月 59 美元。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下功能来自项目说明。**"
        ],
        "items": [
          "**本地渲染。**在本机导出 MP4、WebM 或 MOV，应用页面称所有套餐不限次数。",
          "**字幕。**用 Whisper 或 Parakeet 在本机转写语音，并逐词对齐。",
          "**配音。**文档称，没有 HeyGen 账户时，语音由本机的 Kokoro 生成。",
          "**智能体与 MCP。**提供编程智能体技能包和面向聊天助手的连接器。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "HyperFrames 安装与设置步骤",
        "numberedItems": [
          "安装 Node.js 22.19 或更高版本以及 FFmpeg。",
          "给编程智能体安装技能：`npx skills add heygen-com/hyperframes`，选择 Core Skills。",
          "用 `npx hyperframes init my-video` 创建项目。",
          "用 `preview` 查看效果，再用 `render` 导出。",
          "想用应用？下载 HyperFrames Studio，并用免费的 HeyGen 账号登录。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "下载页称 Studio 应用需要：macOS 13 或更高版本（Apple silicon 或 Intel）、64 位 Windows 10 或更高版本、Linux x86_64（没有 Arm 版）。",
          "图片抠图只支持 Mac；视频抠图需要 Apple silicon 和 macOS 14 或更高版本。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "字幕：项目称语音在你的设备上用 Whisper 或 Parakeet 转写。",
          "配音：文档称没有 HeyGen 账号时，由 Kokoro 在本机生成语音。",
          "编写视频的智能体是另一项服务，需要联网。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "对智能体说：“Using /hyperframes, create a 10-second product intro with a fade-in title, a background video and subtle music.”",
          "修改 HTML 文件，预览会自动刷新。",
          "在 Claude.ai 或 ChatGPT 中，HyperFrames 连接器在你的 HeyGen 账号里构建和渲染，而不是在本机。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "“FFmpeg not found”：本地渲染需要安装 FFmpeg（项目故障排除页）。",
          "“No composition found”：文件夹里需要 `index.html`，可用 `npx hyperframes init` 生成。",
          "导出结果与预览不同：字体和 Chrome 版本可能有差异，项目建议使用 `--docker`。",
          "视频提前结束：合成时长取决于动画时间线，而不是视频文件。",
          "用户反馈：一个未关闭的 issue 描述 Windows 上的 HyperFrames Studio 在导出后无法加载。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**[遥测说明](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx)称，使用事件从不包含文件路径、提示词、作品内容或视频。**登录后，使用记录会与账户关联。",
          "你交给 HyperFrames 智能体或其他在线模型的提示词和素材由相应服务处理；HeyGen 部分适用其隐私政策。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为发布方的说法。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[OpenChatCut](/zh/power-local-llm/openchatcut-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可证": "开源版免费 / Pro 收费",
            "主要区别": "以智能体为核心，通过聊天或 MCP 剪辑"
          },
          {
            "应用": "[FableCut](/zh/power-local-llm/fablecut-review)",
            "平台": "浏览器加本地 Node 服务",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "轻量时间线，AI 智能体通过单一项目文件操作"
          },
          {
            "应用": "[Short Video Factory](/zh/power-local-llm/short-video-factory-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "根据提示词和素材生成短视频，而非用代码搭场景"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "HyperFrames 免费吗？",
            "a": "框架和本地渲染免费。Studio 应用有免费套餐，在线模型积分有限。"
          },
          {
            "q": "HyperFrames 能离线使用吗？",
            "a": "下载页称应用无法完全离线运行，但导出渲染在本机完成。"
          },
          {
            "q": "付费套餐做的视频归我吗？",
            "a": "条款称 HeyGen 不主张付费套餐内容的所有权，但会获得范围很广的使用许可。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "HyperFrames 适合想用开源命令行在本机做可重复渲染的开发者。在核对最新条款或升级付费套餐之前，不要把 Studio 免费套餐的成品用于收费或客户项目。如果你需要无需账户、不依赖在线模型的编辑器，请另选工具。"
      },
      "sources": {
        "id": "sources",
        "title": "信息来源",
        "items": [
          "[hyperframes.studio](https://hyperframes.studio/download), [pricing](https://hyperframes.studio/pricing) — 套餐、价格与系统要求，2026 年 12 月 25 日查阅",
          "[HeyGen Terms of Service](https://www.heygen.com/terms), [privacy policy](https://www.heygen.com/privacy) — 成品权利、训练条款与发行方",
          "[GitHub README](https://github.com/heygen-com/hyperframes#readme) — 框架、许可证与功能",
          "[Telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) — 遥测",
          "[Releases](https://github.com/heygen-com/hyperframes/releases) — 版本",
          "[GitHub: CLI troubleshooting](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/docs/troubleshooting.md)",
          "[GitHub: common mistakes](https://github.com/heygen-com/hyperframes/blob/main/packages/core/docs/common-mistakes.md)",
          "[GitHub: issue 8840](https://github.com/heygen-com/hyperframes/issues/8840)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[OpenChatCut Review](/zh/power-local-llm/openchatcut-review) — 智能体驱动的编辑器。",
          "[FableCut Review](/zh/power-local-llm/fablecut-review) — 面向 AI 智能体的浏览器编辑器。",
          "[Short Video Factory Review](/zh/power-local-llm/short-video-factory-review) — 自动生成短视频。",
          "[本地 LLM 软件目录](/zh/directory)"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "HyperFrames: عرض فيديو مفتوح المصدر انطلاقًا من HTML",
    "seoTitle": "HyperFrames: عرض فيديو مفتوح المصدر انطلاقًا من HTML",
    "intro": "[HyperFrames](https://hyperframes.studio) أداة فيديو من HeyGen تتكون من جزأين: إطار عمل مفتوح المصدر يحوّل HTML إلى MP4 على حاسوبك، وتطبيق التحرير HyperFrames Studio بوكيل مدمج وخطة مجانية. أحدث إصدار هو 0.10.85 بتاريخ 31 ديسمبر 2026.",
    "metaDescription": "يحوّل HyperFrames كود HTML إلى فيديو على جهازك عبر إطار عمل وأداة أوامر بترخيص Apache 2.0، إضافةً إلى تطبيق Studio لأنظمة macOS وWindows وLinux.",
    "twitterDescription": "يحوّل HyperFrames كود HTML إلى فيديو على جهازك عبر إطار عمل وأداة أوامر بترخيص Apache 2.0، إضافةً إلى تطبيق Studio لأنظمة macOS وWindows وLinux.",
    "audience": "المطورون وصنّاع المحتوى الذين يريدون إنتاج فيديو بوكيل برمجي أو تطبيق تحرير ومعرفة ما يحق لهم فعله بالنتيجة.",
    "readTime": "7 دقائق قراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة hyperframes",
    "targetKeywords": [
      "مراجعة hyperframes",
      "hyperframes studio",
      "heygen hyperframes",
      "تحويل html إلى فيديو",
      "استخدام hyperframes التجاري",
      "تنزيل hyperframes",
      "محرر فيديو بالذكاء الاصطناعي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**يحوّل [HyperFrames](https://hyperframes.studio) صفحات HTML إلى فيديو على حاسوبك بإطار عمل برخصة Apache 2.0.** يعمل تطبيق التحرير Studio على macOS وWindows وLinux.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل HyperFrames مجاني للفيديوهات التجارية؟",
        "answer": "نعم للتصدير المحلي بالإطار مفتوح المصدر: يذكر README ترخيص Apache 2.0 دون رسوم على كل تصدير ودون حدود للاستخدام التجاري. أما تطبيق Studio فحالة مختلفة: تنص شروط HeyGen العامة على أن مخرجات الخطة المجانية غير تجارية ما لم تنص شروط المنتج على غير ذلك، ولم نجد استثناءً خاصًا بـ HyperFrames.",
        "bullets": [
          "الإطار وسطر الأوامر: Apache 2.0، ويتطلبان Node.js 22.19 أو أحدث وFFmpeg.",
          "تطبيق Studio: نظام macOS 13 فأحدث، وWindows 10 فأحدث بنظام 64 بت، وLinux x86_64.",
          "يستخدم تطبيق Studio حساب HeyGen مجانيًا واتصالاً بالإنترنت.",
          "خطة Pro بـ 25 دولارًا أمريكيًا شهريًا وMax بـ 59 دولارًا."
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
        "label": "قبل تثبيت HyperFrames",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو HyperFrames؟",
        "anchor": "what-is-hyperframes"
      },
      {
        "label": "التنزيل والتثبيت",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "خطوات إعداد HyperFrames",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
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
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "HyperFrames إطار مفتوح المصدر من HeyGen لتحويل HTML إلى فيديو، مع تطبيق تحرير Studio بخطط مجانية ومدفوعة."
          },
          {
            "type": "plain-terms",
            "text": "تصف الفيديو أو تبرمجه، وتراه على خط زمني، ثم تصدّر ملف MP4؛ وحقوقك في الملف تتوقف على الطريق الذي سلكته."
          }
        ],
        "items": [
          "الإصدار الحالي: 0.10.85 بتاريخ 31 ديسمبر 2026.",
          "الإطار برخصة Apache 2.0، ولا تسري شروط HeyGen على المكونات المفتوحة المصدر المستخدمة وفق رخصها.",
          "الحقوق في Studio: في الخطط المدفوعة تبقى ملكية فيديوهاتك لك؛ ووفق شروط HeyGen مخرجات الخطة المجانية للاستخدام غير التجاري ما لم تنص شروط المنتج على غير ذلك.",
          "الناشر: HeyGen Technology Inc. في لوس أنجلوس."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum ‏HyperFrames اختبارًا عمليًا. تعتمد هذه المراجعة على الصفحات التي ينشرها المشروع."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت HyperFrames",
        "content": "**اقرأ هذه النقاط قبل إنتاج فيديو تنوي الربح منه.**",
        "items": [
          "**حقوق الخطة المجانية:** ينص البند 3(c) من [شروط HeyGen](https://www.heygen.com/terms) على احتفاظ الشركة بملكية مخرجات الخطة المجانية، ولا يجوز استخدامها في الإعلانات أو أعمال العملاء أو أي خدمة تجارية، إلا ما تنص عليه شروط خاصة بالمنتج.",
          "**التدريب:** تتيح الشروط نفسها لـ HeyGen استخدام المحتوى المجاني المؤهل لتدريب نماذج الذكاء الاصطناعي وترخيصه لأطراف ثالثة، بعد أن تصبح بنود التدريب ملزمة لك وبعد موافقتك حيث يشترط القانون. في الخطط المدفوعة تبقى الملكية لك ويمكنك رفض التدريب عبر البريد أو الإعدادات.",
          "**أجزاء متصلة بالإنترنت:** يحتاج التطبيق إلى الإنترنت لتسجيل الدخول، ويستخدم وكلاؤه نماذج سحابية.",
          "**القياس عن بُعد:** يرسل سطر الأوامر وStudio بيانات الاستخدام إلى PostHog في الولايات المتحدة. في الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية وبريطانيا وسويسرا يبقى متوقفًا حتى توافق، وفي غيرها يعمل بعد إشعار أول تشغيل. يمكن إيقافه بالأمر `npx hyperframes telemetry disable`."
        ]
      },
      "overview": {
        "id": "what-is-hyperframes",
        "title": "ما هو HyperFrames؟",
        "content": [
          "**يحوّل HyperFrames ملفات HTML وCSS والوسائط والرسوم المتحركة القابلة للتقديم إلى فيديو MP4، والمدخلات نفسها تعطي المخرجات نفسها.** وتستخدمه وكلاء مثل Claude Code وCodex وCursor عبر المهارات.",
          "يضع HyperFrames Studio وكيلًا بجانب معاينة مباشرة وخط زمني. يعمل في المتصفح أو كتطبيق سطح مكتب يمكنه أيضًا تشغيل وكيلك الخاص، مثل Claude Code أو OpenCode."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل والتثبيت",
        "content": [
          "**طريق سطر الأوامر لا يحتاج إلى حساب، أما تطبيق Studio فيحتاج.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[hyperframes.studio](https://hyperframes.studio)"
          },
          {
            "الخيار": "تطبيق Studio",
            "طريقة الحصول عليه": "[التنزيل](https://hyperframes.studio/download): `.dmg` أو `.exe` أو `.AppImage` أو `.deb`"
          },
          {
            "الخيار": "سطر الأوامر",
            "طريقة الحصول عليه": "`npx hyperframes init my-video` ثم `preview` و`render`"
          },
          {
            "الخيار": "مهارات الوكلاء",
            "طريقة الحصول عليه": "`npx skills add heygen-com/hyperframes`"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[heygen.com/privacy](https://www.heygen.com/privacy)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/heygen-com/hyperframes)"
          }
        ],
        "note": "وفق [صفحة الأسعار](https://hyperframes.studio/pricing): الخطة المجانية 0 دولار مع 5,000 رصيد لمرة واحدة، وPro بـ 25 وMax بـ 59 دولارًا أمريكيًا شهريًا."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**الميزات كما يصفها المشروع.**"
        ],
        "items": [
          "**تصيير محلي.** تصدير MP4 أو WebM أو MOV على حاسوبك، وتقول صفحة التطبيق إنه غير محدود في كل الخطط.",
          "**ترجمة نصية.** يُفرَّغ الكلام على الجهاز باستخدام Whisper أو Parakeet مع توقيت كل كلمة.",
          "**تعليق صوتي.** تقول الوثائق إن الصوت دون حساب HeyGen يستخدم Kokoro على حاسوبك.",
          "**الوكلاء وMCP.** مهارات لوكلاء البرمجة وموصل لمساعدي المحادثة."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد HyperFrames",
        "numberedItems": [
          "ثبّت Node.js 22.19 أو أحدث وFFmpeg.",
          "أضف المهارات إلى وكيل البرمجة: `npx skills add heygen-com/hyperframes` ثم اختر Core Skills.",
          "أنشئ مشروعًا بالأمر `npx hyperframes init my-video`.",
          "راجعه بالأمر `preview` ثم صدّره بالأمر `render`.",
          "تفضّل تطبيقًا؟ نزّل HyperFrames Studio وسجّل الدخول بحساب HeyGen مجاني."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "تطبيق Studio بحسب صفحة التنزيل: macOS 13 أو أحدث (Apple silicon أو Intel)، وWindows 10 أو أحدث بنظام 64 بت، وLinux x86_64 (لا توجد نسخة Arm).",
          "قص العناصر من الصور يعمل على أجهزة Mac فقط، وللفيديو يلزم Apple silicon وmacOS 14 أو أحدث."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "الترجمة النصية: بحسب المشروع يُفرَّغ الكلام على جهازك بواسطة Whisper أو Parakeet.",
          "التعليق الصوتي: بدون حساب HeyGen تقول الوثائق إن Kokoro يولّد الصوت على حاسوبك.",
          "الوكيل الذي يكتب الفيديو خدمة منفصلة ويحتاج إلى الإنترنت."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "اطلب من وكيلك: «Using /hyperframes, create a 10-second product intro with a fade-in title, a background video and subtle music.»",
          "عدّل ملف HTML وشاهد المعاينة تتحدث.",
          "في Claude.ai أو ChatGPT يبني موصل HyperFrames الفيديو ويصدّره داخل حسابك في HeyGen لا على حاسوبك."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "«FFmpeg not found»: التصدير المحلي يتطلب تثبيت FFmpeg (صفحة حل المشكلات في المشروع).",
          "«No composition found»: يجب أن يحتوي المجلد على `index.html`، وينشئه `npx hyperframes init`.",
          "اختلاف الناتج عن المعاينة: قد تختلف الخطوط وإصدار Chrome، ويقترح المشروع `--docker`.",
          "انتهاء الفيديو مبكرًا: مدة التركيبة تساوي مدة الخط الزمني للحركة لا مدة ملف الفيديو.",
          "بلاغ من مستخدم: مشكلة مفتوحة تصف تعذّر تحميل HyperFrames Studio على Windows بعد التصدير."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [صفحة القياس عن بُعد](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) إن الأحداث لا تتضمن أبدًا مسارات الملفات أو الأوامر النصية أو محتوى التركيبات أو الفيديو.** وبعد تسجيل الدخول يُربط الاستخدام بحسابك.",
          "ما ترسله من أوامر ووسائط إلى وكيل HyperFrames أو نماذج سحابية أخرى تعالجه تلك الخدمات، وتشمل سياسة HeyGen خدماتها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الناشر."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[OpenChatCut](/ar/power-local-llm/openchatcut-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "إصدار مفتوح المصدر مجاني / Pro مدفوع",
            "الفرق الرئيسي": "محرر قائم على وكيل يعدّل عبر المحادثة أو MCP"
          },
          {
            "التطبيق": "[FableCut](/ar/power-local-llm/fablecut-review)",
            "المنصات": "متصفح مع خادم Node محلي",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "خط زمني خفيف تديره وكلاء الذكاء الاصطناعي عبر ملف مشروع"
          },
          {
            "التطبيق": "[Short Video Factory](/ar/power-local-llm/short-video-factory-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "يحوّل أمرًا نصيًا ومقاطعك إلى فيديوهات قصيرة بدل المشاهد البرمجية"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل HyperFrames مجاني؟",
            "a": "الإطار والتصيير المحلي مجانيان. ولتطبيق Studio خطة مجانية برصيد محدود للنماذج السحابية."
          },
          {
            "q": "هل يعمل HyperFrames دون اتصال؟",
            "a": "وفق صفحة التنزيل لا يعمل التطبيق دون اتصال بالكامل، لكن التصدير يُصيَّر على حاسوبك."
          },
          {
            "q": "هل أملك فيديوهات الخطة المدفوعة؟",
            "a": "تقول الشروط إن HeyGen لا تدّعي ملكية محتوى الخطط المدفوعة، لكنها تحصل على ترخيص استخدام واسع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب HyperFrames المطورين الذين يريدون تصييرًا قابلًا للتكرار بسطر الأوامر المفتوح المصدر على أجهزتهم. لا تستخدم مخرجات خطة Studio المجانية في عمل مأجور أو لعميل قبل مراجعة الشروط الحالية أو الاشتراك في خطة مدفوعة. وإن كنت تحتاج محررًا دون حساب أو نماذج سحابية فابحث عن غيره."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[hyperframes.studio](https://hyperframes.studio/download), [pricing](https://hyperframes.studio/pricing) — الخطط والأسعار ومتطلبات النظام، قُرئت في 25 ديسمبر 2026",
          "[HeyGen Terms of Service](https://www.heygen.com/terms), [privacy policy](https://www.heygen.com/privacy) — حقوق المخرجات والتدريب والناشر",
          "[GitHub README](https://github.com/heygen-com/hyperframes#readme) — الإطار والرخصة والميزات",
          "[Telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) — القياس عن بُعد",
          "[Releases](https://github.com/heygen-com/hyperframes/releases) — الإصدار",
          "[GitHub: CLI troubleshooting](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/docs/troubleshooting.md)",
          "[GitHub: common mistakes](https://github.com/heygen-com/hyperframes/blob/main/packages/core/docs/common-mistakes.md)",
          "[GitHub: issue 8840](https://github.com/heygen-com/hyperframes/issues/8840)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[OpenChatCut Review](/ar/power-local-llm/openchatcut-review) — محرر يقوده وكيل.",
          "[FableCut Review](/ar/power-local-llm/fablecut-review) — محرر في المتصفح لوكلاء الذكاء الاصطناعي.",
          "[Short Video Factory Review](/ar/power-local-llm/short-video-factory-review) — فيديوهات قصيرة آلية.",
          "[دليل برامج النماذج اللغوية المحلية](/ar/directory)"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "HyperFrames: HTML로 영상을 만드는 오픈소스 렌더링",
    "seoTitle": "HyperFrames: HTML로 영상을 만드는 오픈소스 렌더링",
    "intro": "[HyperFrames](https://hyperframes.studio)는 HeyGen의 영상 도구로, HTML을 내 컴퓨터에서 MP4로 렌더링하는 오픈소스 프레임워크와 에이전트가 내장된 편집 앱 HyperFrames Studio(무료 요금제 있음)로 이뤄집니다. 최신 버전은 2026년 12월 31일에 나온 0.10.85입니다.",
    "metaDescription": "HyperFrames는 Apache 2.0 프레임워크와 CLI로 내 컴퓨터에서 HTML을 영상으로 렌더링합니다. macOS, Windows, Linux용 Studio 앱도 제공합니다.",
    "twitterDescription": "HyperFrames는 Apache 2.0 프레임워크와 CLI로 내 컴퓨터에서 HTML을 영상으로 렌더링합니다. macOS, Windows, Linux용 Studio 앱도 제공합니다.",
    "audience": "코딩 에이전트나 편집 앱으로 영상을 만들면서 결과물을 어디까지 쓸 수 있는지 알고 싶은 개발자와 창작자.",
    "readTime": "약 7분",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hyperframes 리뷰",
    "targetKeywords": [
      "hyperframes 리뷰",
      "hyperframes studio",
      "heygen hyperframes",
      "html 영상 변환",
      "hyperframes 상업적 이용",
      "hyperframes 다운로드",
      "ai 영상 편집기"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**[HyperFrames](https://hyperframes.studio)는 Apache 2.0 프레임워크로 내 컴퓨터에서 HTML을 영상으로 렌더링합니다.** Studio 편집 앱은 macOS, Windows, Linux에서 실행됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "상업용 영상에도 HyperFrames는 무료인가요?",
        "answer": "오픈소스 프레임워크로 로컬 렌더링하는 경우는 그렇습니다. README는 Apache 2.0이며 렌더당 요금이나 상업적 이용 기준이 없다고 밝힙니다. Studio 앱은 다릅니다. HeyGen 일반 약관은 제품별 약관에 다른 규정이 없으면 무료 요금제 결과물은 비상업용이라고 하며, HyperFrames 예외는 찾지 못했습니다.",
        "bullets": [
          "프레임워크와 CLI: Apache 2.0, Node.js 22.19 이상과 FFmpeg 필요.",
          "Studio 앱: macOS 13 이상, 64비트 Windows 10 이상, Linux x86_64.",
          "Studio 앱은 무료 HeyGen 계정과 인터넷 연결을 사용합니다.",
          "Pro는 월 US$25, Max는 월 US$59입니다."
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
        "label": "HyperFrames 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "HyperFrames란?",
        "anchor": "what-is-hyperframes"
      },
      {
        "label": "다운로드 및 설치",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "HyperFrames 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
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
            "text": "HyperFrames는 HeyGen의 오픈소스 HTML 영상 변환 프레임워크와 무료·유료 요금제가 있는 Studio 편집 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "영상을 말이나 코드로 만들고 타임라인에서 확인한 뒤 MP4로 내보냅니다. 파일의 권리는 어떤 방법을 썼는지에 따라 다릅니다."
          }
        ],
        "items": [
          "현재 버전: 0.10.85, 2026년 12월 31일.",
          "프레임워크는 Apache 2.0이며, 오픈소스 구성요소를 해당 라이선스로 쓰는 경우 HeyGen 약관은 적용되지 않습니다.",
          "Studio 권리: 유료 요금제에서는 영상 소유권이 사용자에게 있습니다. HeyGen 약관상 무료 요금제 결과물은 비상업적 이용용입니다(제품별 약관이 다른 경우 제외).",
          "배포사: 로스앤젤레스의 HeyGen Technology Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 HyperFrames를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트가 공개한 자료를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "HyperFrames 설치 전에",
        "content": "**수익을 낼 영상을 만들기 전에 다음을 확인하세요.**",
        "items": [
          "**무료 요금제 권리:** [HeyGen 약관](https://www.heygen.com/terms) 3(c)항에 따르면 무료 요금제 결과물의 소유권은 HeyGen에 남으며, 제품별 약관에 정함이 없는 한 광고, 고객 작업, 기타 상업 서비스에 쓸 수 없습니다.",
          "**학습 이용:** 같은 약관은 대상이 되는 무료 요금제 콘텐츠를 AI 모델 학습에 쓰고 제3자에게 라이선스할 수 있게 합니다. 학습 조항이 이용자에게 효력이 생긴 뒤, 법이 요구하면 동의를 받은 뒤에 적용됩니다. 유료 요금제에서는 소유권이 이용자에게 있고 이메일이나 설정에서 학습을 거부할 수 있습니다.",
          "**온라인 부분:** 로그인에 인터넷이 필요하고 에이전트는 온라인 모델을 사용합니다.",
          "**텔레메트리:** CLI와 Studio는 사용 데이터를 미국의 PostHog로 보냅니다. EU, EEA, 영국, 스위스에서는 동의 전까지 꺼져 있고, 그 밖의 지역에서는 첫 실행 안내 후 켜집니다. `npx hyperframes telemetry disable`로 끌 수 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-hyperframes",
        "title": "HyperFrames란?",
        "content": [
          "**HyperFrames는 HTML, CSS, 미디어, 탐색 가능한 애니메이션을 MP4 영상으로 바꾸며 같은 입력에는 같은 결과가 나옵니다.** Claude Code, Codex, Cursor 같은 에이전트는 스킬로 사용합니다.",
          "HyperFrames Studio는 실시간 미리보기와 타임라인 옆에 에이전트를 둡니다. 브라우저나 데스크톱 앱으로 쓰며, 앱에서는 Claude Code나 OpenCode 같은 자신의 에이전트도 실행할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드 및 설치",
        "content": [
          "**명령줄 방식은 계정이 필요 없지만 Studio 앱은 필요합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[hyperframes.studio](https://hyperframes.studio)"
          },
          {
            "항목": "Studio 앱",
            "받는 방법": "[다운로드](https://hyperframes.studio/download): `.dmg`, `.exe`, `.AppImage`, `.deb`"
          },
          {
            "항목": "명령줄",
            "받는 방법": "`npx hyperframes init my-video` 후 `preview`와 `render`"
          },
          {
            "항목": "에이전트 스킬",
            "받는 방법": "`npx skills add heygen-com/hyperframes`"
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[heygen.com/privacy](https://www.heygen.com/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/heygen-com/hyperframes)"
          }
        ],
        "note": "[요금 페이지](https://hyperframes.studio/pricing) 기준 Free는 US$0(1회 5,000 크레딧), Pro는 월 US$25, Max는 월 US$59입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**프로젝트가 설명하는 기능입니다.**"
        ],
        "items": [
          "**로컬 렌더링.** 내 컴퓨터에서 MP4, WebM, MOV로 내보냅니다. 앱 페이지는 모든 요금제에서 무제한이라고 설명합니다.",
          "**자막.** Whisper나 Parakeet으로 기기에서 받아쓰고 단어 단위로 시간을 맞춥니다.",
          "**내레이션.** HeyGen 계정이 없으면 음성은 내 컴퓨터의 Kokoro를 쓴다고 문서에 나옵니다.",
          "**에이전트와 MCP.** 코딩 에이전트용 스킬과 채팅 도우미용 커넥터가 있습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "HyperFrames 설정 방법",
        "numberedItems": [
          "Node.js 22.19 이상과 FFmpeg를 설치합니다.",
          "코딩 에이전트에 스킬을 추가합니다. `npx skills add heygen-com/hyperframes`를 실행하고 Core Skills를 고릅니다.",
          "`npx hyperframes init my-video`로 프로젝트를 만듭니다.",
          "`preview`로 확인한 뒤 `render`로 내보냅니다.",
          "앱이 편하다면 HyperFrames Studio를 내려받아 무료 HeyGen 계정으로 로그인합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "다운로드 페이지에 따르면 Studio 앱은 macOS 13 이상(Apple silicon 또는 Intel), 64비트 Windows 10 이상, Linux x86_64(Arm 빌드 없음)에서 실행됩니다.",
          "이미지에서 피사체를 오려내는 기능은 Mac에서만, 동영상은 Apple silicon과 macOS 14 이상에서 동작합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "자막: 프로젝트에 따르면 음성은 Whisper 또는 Parakeet로 기기에서 받아씁니다.",
          "음성: HeyGen 계정이 없으면 문서상 Kokoro가 컴퓨터에서 음성을 만듭니다.",
          "영상을 작성하는 에이전트는 별도 서비스이며 인터넷이 필요합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "에이전트에게 “Using /hyperframes, create a 10-second product intro with a fade-in title, a background video and subtle music.”라고 요청합니다.",
          "HTML 파일을 고치면 미리보기가 다시 로드됩니다.",
          "Claude.ai나 ChatGPT에서는 HyperFrames 커넥터가 내 컴퓨터가 아닌 HeyGen 계정에서 만들고 렌더링합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "“FFmpeg not found”: 로컬 렌더링에는 FFmpeg 설치가 필요합니다(프로젝트 문제 해결 문서).",
          "“No composition found”: 폴더에 `index.html`이 있어야 하며 `npx hyperframes init`이 만들어 줍니다.",
          "결과물이 미리보기와 다름: 글꼴과 Chrome 버전이 다를 수 있으며 프로젝트는 `--docker`를 권합니다.",
          "영상이 일찍 끝남: 컴포지션 길이는 동영상 파일이 아니라 애니메이션 타임라인을 따릅니다.",
          "사용자 보고: Windows에서 내보내기 후 HyperFrames Studio가 로드되지 않는다는 이슈가 열려 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[텔레메트리 안내](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx)는 사용 이벤트에 파일 경로, 프롬프트, 작품 내용, 영상이 포함되지 않는다고 밝힙니다.** 로그인하면 사용 기록이 계정과 연결됩니다.",
          "HyperFrames 에이전트나 다른 온라인 모델에 전달한 프롬프트와 소재는 해당 서비스가 처리하며, HeyGen 서비스에는 HeyGen 개인정보처리방침이 적용됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 게시자의 설명입니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[OpenChatCut](/ko/power-local-llm/openchatcut-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 오픈소스판 / 유료 Pro",
            "주요 차이": "채팅이나 MCP로 편집하는 에이전트 중심 편집기"
          },
          {
            "앱": "[FableCut](/ko/power-local-llm/fablecut-review)",
            "플랫폼": "브라우저와 로컬 Node 서버",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "AI 에이전트가 프로젝트 파일 하나로 다루는 가벼운 타임라인"
          },
          {
            "앱": "[Short Video Factory](/ko/power-local-llm/short-video-factory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "코드로 장면을 만드는 대신 프롬프트와 클립으로 짧은 영상을 생성"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "HyperFrames는 무료인가요?",
            "a": "프레임워크와 로컬 렌더링은 무료입니다. Studio 앱에는 온라인 모델 크레딧이 제한된 무료 요금제가 있습니다."
          },
          {
            "q": "HyperFrames는 오프라인에서 작동하나요?",
            "a": "다운로드 페이지에 따르면 앱은 완전한 오프라인으로는 작동하지 않습니다. 내보내기는 내 컴퓨터에서 렌더링됩니다."
          },
          {
            "q": "유료 요금제로 만든 영상은 제 것인가요?",
            "a": "약관에 따르면 HeyGen은 유료 요금제 콘텐츠의 소유권을 주장하지 않지만 폭넓은 이용 허락을 받습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "HyperFrames는 오픈소스 CLI로 자신의 컴퓨터에서 반복 가능한 렌더링을 원하는 개발자에게 맞습니다. 최신 약관을 확인하거나 유료 요금제를 쓰기 전에는 무료 Studio 결과물을 유료 작업이나 고객 작업에 쓰지 마세요. 계정이나 온라인 모델 없는 편집기가 필요하면 다른 도구를 찾으세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[hyperframes.studio](https://hyperframes.studio/download), [pricing](https://hyperframes.studio/pricing) — 요금제, 가격, 시스템 요구사항 (2026년 12월 25일 열람)",
          "[HeyGen Terms of Service](https://www.heygen.com/terms), [privacy policy](https://www.heygen.com/privacy) — 결과물 권리, 학습, 배포사",
          "[GitHub README](https://github.com/heygen-com/hyperframes#readme) — 프레임워크, 라이선스, 기능",
          "[Telemetry page](https://github.com/heygen-com/hyperframes/blob/main/docs/privacy.mdx) — 텔레메트리",
          "[Releases](https://github.com/heygen-com/hyperframes/releases) — 버전",
          "[GitHub: CLI troubleshooting](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/docs/troubleshooting.md)",
          "[GitHub: common mistakes](https://github.com/heygen-com/hyperframes/blob/main/packages/core/docs/common-mistakes.md)",
          "[GitHub: issue 8840](https://github.com/heygen-com/hyperframes/issues/8840)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenChatCut Review](/ko/power-local-llm/openchatcut-review) — 에이전트가 이끄는 편집기.",
          "[FableCut Review](/ko/power-local-llm/fablecut-review) — AI 에이전트용 브라우저 편집기.",
          "[Short Video Factory Review](/ko/power-local-llm/short-video-factory-review) — 자동 짧은 영상 생성.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
