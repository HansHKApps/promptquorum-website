// Diction Review: iPhone voice keyboard with an open-source self-hosted speech server (diction.one, github.com/DictionLabs/Diction)
// Slug: diction-review
// Companion to: futo-voice-input-review, voicetypr-review, faster-whisper-review
// Sources (read 2026-12-25, no hands-on testing): diction.one/self-hosted, /privacy (last updated November 2026), /terms (last updated October 2026), GitHub README, docs (speech-models, pairing, remote-access, openai-api, live-text), LICENSE (MIT), releases, GitHub API, App Store lookup (version 17.0, 2026-12-15). HQ GB from the privacy policy.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://diction.one/self-hosted",
    "nugget": {
      "angle": "voice typing on your own server without a GPU",
      "fact": "The self-hosted speech server needs no graphics card and runs on a Raspberry Pi 4 or 5, per the README.",
      "sourceUrl": "https://github.com/DictionLabs/Diction",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Diction Review: Voice Typing on Your Own Server, No GPU",
    "seoTitle": "Diction Review: Voice Typing on Your Own Server, No GPU",
    "intro": "Diction is an iPhone voice keyboard from Diction Labs, the trading name of an individual based in the United Kingdom, with an open-source server that you can run yourself in Docker. The keyboard can transcribe on the iPhone, on your own server or in the paid Diction Cloud. This review rests on the [official self-hosting page](https://diction.one/self-hosted), the [GitHub repository](https://github.com/DictionLabs/Diction), the privacy policy and the App Store listing, read on 25 December 2026.",
    "metaDescription": "Diction review: iPhone voice keyboard with a free MIT speech server that runs on a CPU, even a Raspberry Pi, per the maker. Setup, models, privacy.",
    "twitterDescription": "Diction review: dictate on your iPhone through a speech server you run on a CPU. Setup steps, local models and what can still go to the cloud.",
    "audience": "iPhone owners who want to know what stays on their own server when they self-host Diction, what the server needs and which settings to change first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Diction review",
    "targetKeywords": [
      "diction review",
      "diction iphone keyboard",
      "diction self-hosted",
      "diction gateway docker",
      "parakeet whisper server iphone",
      "voice keyboard iphone open source server"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Raspberry Pi",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Diction is a free iPhone voice keyboard that can send your speech to a server you run yourself, with no graphics card: a Raspberry Pi 4 or 5 is enough, according to the maker.** Text for its Writing Tools goes to Diction Cloud when your server has no AI model and you switch them on, per the privacy policy.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Diction keep everything on your own server?",
        "answer": "Not necessarily: in My server mode the audio goes to the server you enter, per the privacy policy, and that server is free, MIT-licensed and runs on a CPU. Text for the Writing Tools goes to Diction Cloud if your server has no AI model and you switch them on; connect your own AI model if the text should stay there too.",
        "bullets": [
          "Needs an iPhone on iOS 17 or newer and a Docker host with about 3 GB of free memory.",
          "The default speech model covers 25 European languages on a CPU; Whisper covers 99.",
          "The server also answers OpenAI-style transcription requests from your own scripts."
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
        "label": "Before You Install Diction",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Diction?",
        "anchor": "what-is-diction"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Diction",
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
        "label": "Features and Local Models",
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "Diction is a keyboard for the iPhone that you can talk to, and its maker publishes the speech server so that you can run it on your own hardware."
          },
          {
            "type": "plain-terms",
            "text": "You start a Docker container at home, scan a QR code with the app, and your voice goes to that machine instead of a cloud service, according to the maker."
          }
        ],
        "items": [
          "Release: gateway v18.1 and App Store version 18.1 both date from 31 December 2026.",
          "Licence: the server is MIT-licensed; the iPhone app comes only through the App Store, and no source repository for it was found.",
          "Modes: on the iPhone, on your server, or in Diction Cloud, a paid subscription with a free trial per the App Store listing.",
          "Models: Parakeet by default, Whisper models for 99 languages.",
          "Maker: Diction Labs, the trading name of an individual based in the United Kingdom, per the privacy policy."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official pages, the repository and the App Store listing, read on 25 December 2026. PromptQuorum has not installed or tested Diction, so accuracy and speed are not judged here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Diction",
        "content": "**Five things to settle before you install: where the text goes, open server access, an iPhone-only keyboard, Docker as a requirement and a restricted add-on model.**",
        "items": [
          "Text: the [privacy policy](https://diction.one/privacy) says the text for Writing Tools goes to Diction Cloud, and on to its AI provider Groq, Inc., when your server has no AI model and you switch Writing Tools on. The policy adds that Groq may keep it for up to 30 days to investigate abuse or reliability problems.",
          "Access: the [pairing guide](https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md) says the default accepts requests without a key, and that on a host reachable from the internet you should set `DICTION_GATEWAY_AUTH: required`, because the QR code in the log is a working key.",
          "Platform: the keyboard is for the iPhone on iOS 17 or newer, and no Android version was found on the pages read. The server runs wherever Docker runs.",
          "Setup: the [README](https://github.com/DictionLabs/Diction) asks for a Docker host with about 3 GB of free memory and 3 GB of disk space; the steps end with a test call using `curl`.",
          "Raccoon: the optional cleanup model is free for personal, non-commercial use only, per the README.",
          "Alternatives: [FUTO Voice Input](/power-local-llm/futo-voice-input-review) if you use Android; [VoiceTypr](/power-local-llm/voicetypr-review) for desktop dictation."
        ]
      },
      "overview": {
        "id": "what-is-diction",
        "title": "What Is Diction?",
        "content": [
          "**Diction is an iPhone keyboard with a microphone button: you tap it, speak, and the text appears in the app you are typing in.** Under the button sits a full keyboard with autocorrect, word suggestions and swipe typing, per the App Store listing. The speech can be transcribed on the phone, on a server you run (called My server or Self-Hosted in the app) or in Diction Cloud.",
          "The repository holds only the server part, the Diction gateway. It sits between the keyboard and a speech model such as Parakeet or Whisper, and it can pass text to an AI model you choose, for example through Ollama or any OpenAI-compatible service, to tidy dictation, polish typed text and chat about it. It also implements the OpenAI audio transcription API, so your own scripts can use it."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install the free keyboard from the App Store, then start the MIT-licensed server with Docker if you want to self-host.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "iPhone",
            "Details": "[Diction on the App Store](https://apps.apple.com/app/id6759807364), free to download, iOS 17 or newer; version 18.1 dated 31 December 2026"
          },
          {
            "Option": "Server",
            "Details": "[Docker setup](https://github.com/DictionLabs/Diction#set-up-your-own-server) on a home server, NUC, Raspberry Pi 4 or 5 or small VPS; no graphics card needed, per the README"
          },
          {
            "Option": "Price",
            "Details": "App and self-hosted server free, per the README; Diction Cloud is a paid subscription with a free trial, per the App Store listing"
          },
          {
            "Option": "Website",
            "Details": "[diction.one](https://diction.one) and the [self-hosting page](https://diction.one/self-hosted)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[diction.one/privacy](https://diction.one/privacy)"
          },
          {
            "Option": "Terms of use",
            "Details": "[diction.one/terms](https://diction.one/terms)"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction), MIT (server only)"
          }
        ],
        "note": "The latest gateway release is v18.1, published on 31 December 2026. The iPhone app is not part of the repository."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Diction",
        "content": [
          "**The steps follow the project README.**"
        ],
        "numberedItems": [
          "Find your server's local address: `hostname -I` on Linux, `ipconfig getifaddr en0` on a Mac.",
          "Save the README's compose file as `docker-compose.yml` and enter your address as `PUBLIC_URL`.",
          "Run `docker compose up -d`, wait half a minute and check with `docker compose ps`.",
          "Send a short recording to `/v1/audio/transcriptions` with `curl`; you should get the words back.",
          "In the app open Mode, choose Self-Hosted and tap Scan to Pair. `docker exec diction-gateway gateway auth` shows the QR code again."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**A CPU-only machine with Docker is enough for the default model.**"
        ],
        "items": [
          "**Server:** about 3 GB of free memory and 3 GB of disk space, per the README; x86-64 or ARM, including a Raspberry Pi 4 or 5.",
          "**Memory in use:** Parakeet takes up to about 2.5 GB while it transcribes, per the troubleshooting guide.",
          "**Phone:** iPhone with iOS 17 or newer. A graphics card is optional, for Whisper on NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**You choose the speech model; the AI model for text editing is optional and also yours to pick.**"
        ],
        "items": [
          "**Parakeet (default):** 25 European languages on a CPU, about 2.5 GB of memory.",
          "**Whisper small, medium, large-v3-turbo:** 99 languages, about 850 MB to 2.3 GB of memory, per the speech-models guide.",
          "**Raccoon:** a 444 MB cleanup model by Diction Labs for 16 languages on a CPU; free for personal, non-commercial use only.",
          "**Ollama or an OpenAI-compatible service:** for Polish, AI chat and voice editing."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features and Local Models",
        "content": [
          "The list below comes from the repository documentation and the App Store listing."
        ],
        "items": [
          "**Speech models.** Parakeet runs on any CPU and knows 25 European languages; Whisper models (small, medium, large-v3-turbo) cover 99 languages on a CPU or an NVIDIA GPU, per the [speech-models guide](https://github.com/DictionLabs/Diction/blob/main/docs/speech-models.md).",
          "**AI cleanup.** An optional AI model, for example through Ollama, removes filler words and fixes punctuation; the small Raccoon model does this on a CPU in 16 languages, according to the README.",
          "**Polish and AI chat.** One tap in the keyboard fixes typed text, and a chat can rewrite or translate selected text; the README says both are free on your own server.",
          "**Live text.** An optional setting shows words while you speak; it is off by default and needs a recent gateway and app.",
          "**Away from home.** The docs describe Tailscale, a Cloudflare tunnel and ngrok; a public tunnel makes the gateway reachable by anyone, so they advise required pairing.",
          "**OpenAI-style API.** `POST /v1/audio/transcriptions` takes the same calls as OpenAI's transcription endpoint, per the [API guide](https://github.com/DictionLabs/Diction/blob/main/docs/openai-api.md)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Dictate in any app.** Switch to the Diction keyboard, tap the mic and talk.",
          "**Transcribe from scripts.** Post an audio file to `/v1/audio/transcriptions` on your server.",
          "**Use it away from home.** Install Tailscale on server and iPhone and enter the Tailscale IP, as the docs recommend."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**502 errors.** `DEFAULT_MODEL` names a model whose service is not running.",
          "**Typo in the model name.** The gateway falls back to the default model without an error; check the `X-Diction-Route-Model` header.",
          "**Gateway unreachable.** The phone must be on the same network or on Tailscale; test `/health` from another machine.",
          "**Open server on the internet.** Set `DICTION_GATEWAY_AUTH: required` and use Tailscale or HTTPS so the audio is encrypted."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "iPhone owners who want dictation without a vendor cloud and already run Docker at home.",
          "Home-lab users who want a transcription endpoint for their own scripts, n8n or Flowise.",
          "Anyone who wants the server open to inspection even though the iPhone app’s source was not found."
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
            "App": "[FUTO Voice Input](/power-local-llm/futo-voice-input-review)",
            "Platforms": "Android",
            "Price / license": "Free to use, optional paid licence; source-available",
            "Key difference": "Voice input for Android phones, with processing on the device according to its maker"
          },
          {
            "App": "[VoiceTypr](/power-local-llm/voicetypr-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "One-time price; AGPL-3.0",
            "Key difference": "Desktop dictation app with local Whisper and Parakeet models by default"
          },
          {
            "App": "[faster-whisper](/power-local-llm/faster-whisper-review)",
            "Platforms": "Mac, Windows, Linux (library)",
            "Price / license": "Free; MIT",
            "Key difference": "A Whisper engine for developers; no keyboard and no phone app"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use Diction without any server?",
            "a": "The App Store listing describes an on-device mode that runs on the iPhone without internet. The privacy policy says the voice stays on the phone in that mode."
          },
          {
            "q": "Can I reach my server away from home?",
            "a": "The remote-access guide names Tailscale, a Cloudflare tunnel and ngrok and recommends Tailscale. A public tunnel makes the gateway reachable by anyone, so the guide says to turn on required pairing."
          },
          {
            "q": "Why does the keyboard ask for Full Access?",
            "a": "The privacy policy says iOS asks for it because the keyboard needs the network to send your voice in My server or Diction Cloud mode and to share settings with the app. It says what you type on the keys is not sent anywhere."
          },
          {
            "q": "How do I update the server?",
            "a": "The README gives `docker compose pull && docker compose up -d` and says paired phones stay paired."
          },
          {
            "q": "Who is behind Diction?",
            "a": "Diction Labs, the trading name of an individual based in the United Kingdom, according to the privacy policy. The terms say the laws of England and Wales govern."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Diction is a young, free way to point an iPhone keyboard at a speech server you run, with an MIT-licensed server, a CPU-only default and clear setup steps. The catch is that self-hosting covers the audio: text for the Writing Tools can still go to Diction Cloud and its AI provider unless your server has an AI model, the default pairing mode accepts requests without a key, and the iPhone app’s source was not found. It suits iPhone owners who already run Docker, will set pairing to required and connect their own AI model; anyone who needs everything on their own hardware should check each setting before relying on it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Diction self-hosting page](https://diction.one/self-hosted) — setup overview, read 25 December 2026",
          "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction) — README, docs, licence and releases, read 25 December 2026",
          "[Privacy policy](https://diction.one/privacy) — modes, data flow and operator, last updated November 2026",
          "[Terms of use](https://diction.one/terms) — governing law, last updated October 2026",
          "[Diction on the App Store](https://apps.apple.com/app/id6759807364) — version 18.1, description and price"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[FUTO Voice Input](/power-local-llm/futo-voice-input-review) — voice input for Android phones, processed on the device according to its maker.",
          "[VoiceTypr](/power-local-llm/voicetypr-review) — dictation for Mac and Windows with local models.",
          "[faster-whisper](/power-local-llm/faster-whisper-review) — a Whisper engine for developers.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Diction Review: Voice Typing on Your Own Server, No GPU",
      "description": "Diction review: iPhone voice keyboard with a free MIT speech server that runs on a CPU, even a Raspberry Pi, per the maker. Setup, models, privacy.",
      "url": "https://www.promptquorum.com/power-local-llm/diction-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "iPhone owners evaluating a self-hosted voice keyboard"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Diction"
        },
        {
          "@type": "Thing",
          "name": "Voice keyboard"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/diction-review"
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
          "name": "Diction Review",
          "item": "https://www.promptquorum.com/power-local-llm/diction-review"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Diction Review: Diktieren über eigenen Server, ohne GPU",
    "seoTitle": "Diction Review: Diktieren über eigenen Server, ohne GPU",
    "intro": "Diction ist eine Sprachtastatur für das iPhone von Diction Labs, dem Handelsnamen einer Einzelperson mit Sitz im Vereinigten Königreich, mit einem quelloffenen Server, den Sie selbst in Docker betreiben können. Die Tastatur kann auf dem iPhone, auf Ihrem eigenen Server oder in der kostenpflichtigen Diction Cloud transkribieren. Grundlage sind die [offizielle Self-Hosting-Seite](https://diction.one/self-hosted), das [GitHub-Repository](https://github.com/DictionLabs/Diction), die Datenschutzerklärung und der App-Store-Eintrag, gelesen am 25. Dezember 2026.",
    "metaDescription": "Diction Review: iPhone-Sprachtastatur mit freiem MIT-Sprachserver, der laut Hersteller per CPU läuft, auch auf dem Raspberry Pi. Setup und Datenschutz.",
    "twitterDescription": "Diction Review: Auf dem iPhone diktieren über einen eigenen Sprachserver ohne GPU. Einrichtung, lokale Modelle und was in die Cloud gehen kann.",
    "audience": "iPhone-Nutzer, die wissen wollen, was beim Self-Hosting von Diction auf dem eigenen Server bleibt, was der Server braucht und welche Einstellungen zuerst zu ändern sind.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Diction Review",
    "targetKeywords": [
      "diction review",
      "diction iphone tastatur",
      "diction self-hosted",
      "diction gateway docker",
      "parakeet whisper server iphone",
      "sprachtastatur iphone open source"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Raspberry Pi",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Diction ist eine kostenlose iPhone-Sprachtastatur, die Ihre Sprache an einen selbst betriebenen Server schicken kann, ohne Grafikkarte: Laut Hersteller genügt ein Raspberry Pi 4 oder 5.** Der Text für die Writing Tools geht laut Datenschutzerklärung an die Diction Cloud, wenn Ihr Server kein KI-Modell hat und Sie sie einschalten.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt bei Diction alles auf dem eigenen Server?",
        "answer": "Nicht unbedingt: Im Modus Eigener Server geht das Audio laut Datenschutzerklärung an die eingegebene Adresse, und der Server ist kostenlos, steht unter MIT-Lizenz und läuft auf der CPU. Der Text für die Writing Tools geht an die Diction Cloud, wenn Ihr Server kein KI-Modell hat und Sie sie einschalten; binden Sie ein eigenes KI-Modell an, damit auch der Text dort bleibt.",
        "bullets": [
          "Voraussetzung: iPhone mit iOS 17 oder neuer und ein Docker-Host mit etwa 3 GB freiem Arbeitsspeicher.",
          "Das Standard-Sprachmodell deckt 25 europäische Sprachen auf der CPU ab, Whisper 99.",
          "Der Server beantwortet auch Transkriptionsanfragen im OpenAI-Stil aus eigenen Skripten."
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
        "label": "Bevor Sie Diction installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Diction?",
        "anchor": "what-is-diction"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Diction einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen und lokale Modelle",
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
        "label": "Für wen es geeignet ist",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen und Konkurrenten",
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
            "text": "Diction ist eine Tastatur fürs iPhone, der Sie etwas diktieren können; der Hersteller veröffentlicht den Sprachserver, damit Sie ihn auf eigener Hardware betreiben."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten zu Hause einen Docker-Container, scannen einen QR-Code mit der App, und Ihre Stimme geht laut Hersteller an diesen Rechner statt an einen Cloud-Dienst."
          }
        ],
        "items": [
          "Version: Gateway v18.1 und App-Store-Version 18.1 stammen beide vom 31. Dezember 2026.",
          "Lizenz: Der Server steht unter der MIT-Lizenz; die iPhone-App gibt es nur über den App Store, ein Quellcode-Repository dafür wurde nicht gefunden.",
          "Modi: auf dem iPhone, auf Ihrem Server oder in der Diction Cloud, einem kostenpflichtigen Abo mit kostenloser Testphase laut App-Store-Eintrag.",
          "Modelle: standardmäßig Parakeet, Whisper-Modelle für 99 Sprachen.",
          "Anbieter: Diction Labs, der Handelsname einer Einzelperson mit Sitz im Vereinigten Königreich, laut Datenschutzerklärung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Stand der offiziellen Seiten, des Repositorys und des App-Store-Eintrags am 25. Dezember 2026. PromptQuorum hat Diction weder installiert noch getestet; Genauigkeit und Tempo werden hier nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Diction installieren",
        "content": "**Fünf Punkte vor der Installation: wohin der Text geht, offener Serverzugang, eine reine iPhone-Tastatur, Docker als Voraussetzung und ein eingeschränktes Zusatzmodell.**",
        "items": [
          "Text: Laut [Datenschutzerklärung](https://diction.one/privacy) geht der Text für die Writing Tools an die Diction Cloud und weiter an deren KI-Anbieter Groq, Inc., wenn Ihr Server kein KI-Modell hat und Sie Writing Tools einschalten. Groq kann ihn laut Richtlinie bis zu 30 Tage aufbewahren, um Missbrauch oder Zuverlässigkeitsprobleme zu untersuchen.",
          "Zugang: Laut [Kopplungsanleitung](https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md) nimmt die Voreinstellung Anfragen ohne Schlüssel an; auf einem aus dem Internet erreichbaren Host sollten Sie `DICTION_GATEWAY_AUTH: required` setzen, weil der QR-Code im Log ein gültiger Schlüssel ist.",
          "Plattform: Die Tastatur ist für das iPhone mit iOS 17 oder neuer; eine Android-Version wurde auf den gelesenen Seiten nicht gefunden. Der Server läuft überall, wo Docker läuft.",
          "Einrichtung: Die [README](https://github.com/DictionLabs/Diction) verlangt einen Docker-Host mit etwa 3 GB freiem Arbeitsspeicher und 3 GB Speicherplatz; die Schritte enden mit einem Testaufruf per `curl`.",
          "Raccoon: Das optionale Aufbereitungsmodell ist laut README nur für persönliche, nicht kommerzielle Nutzung kostenlos.",
          "Alternativen: [FUTO Voice Input](/de/power-local-llm/futo-voice-input-review) unter Android; [VoiceTypr](/de/power-local-llm/voicetypr-review) für Diktat am Desktop."
        ]
      },
      "overview": {
        "id": "what-is-diction",
        "title": "Was ist Diction?",
        "content": [
          "**Diction ist eine iPhone-Tastatur mit Mikrofon-Taste: Sie tippen darauf, sprechen, und der Text erscheint in der App, in der Sie schreiben.** Unter der Taste liegt laut App-Store-Eintrag eine vollständige Tastatur mit Autokorrektur, Wortvorschlägen und Wischeingabe. Die Sprache kann auf dem Telefon, auf einem selbst betriebenen Server (in der App „My server“ oder „Self-Hosted“) oder in der Diction Cloud transkribiert werden.",
          "Das Repository enthält nur den Serverteil, das Diction-Gateway. Es sitzt zwischen Tastatur und einem Sprachmodell wie Parakeet oder Whisper und kann Text an ein KI-Modell Ihrer Wahl weitergeben, etwa über Ollama oder einen OpenAI-kompatiblen Dienst, um Diktate zu glätten, getippten Text zu verbessern und darüber zu chatten. Zudem setzt es die OpenAI-Schnittstelle für Audiotranskription um, sodass auch eigene Skripte es nutzen können."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie die kostenlose Tastatur aus dem App Store und starten Sie bei Bedarf den MIT-lizenzierten Server mit Docker.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "iPhone",
            "Details": "[Diction im App Store](https://apps.apple.com/app/id6759807364) („Diction KI-Sprachtastatur“, gratis), iOS 17 oder neuer; Version 18.1 vom 31. Dezember 2026"
          },
          {
            "Option": "Server",
            "Details": "[Docker-Einrichtung](https://github.com/DictionLabs/Diction#set-up-your-own-server) auf Heimserver, NUC, Raspberry Pi 4 oder 5 oder kleinem VPS; laut README keine Grafikkarte nötig"
          },
          {
            "Option": "Preis",
            "Details": "App und selbst betriebener Server laut README kostenlos; die Diction Cloud ist ein kostenpflichtiges Abo mit kostenloser Testphase laut App-Store-Eintrag"
          },
          {
            "Option": "Website",
            "Details": "[diction.one](https://diction.one) und die [Self-Hosting-Seite](https://diction.one/self-hosted)"
          },
          {
            "Option": "Datenschutz",
            "Details": "[diction.one/privacy](https://diction.one/privacy)"
          },
          {
            "Option": "Nutzungsbedingungen",
            "Details": "[diction.one/terms](https://diction.one/terms)"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction), MIT (nur der Server)"
          }
        ],
        "note": "Das neueste Gateway-Release ist v18.1 vom 31. Dezember 2026. Die iPhone-App gehört nicht zum Repository."
      },
      "setup": {
        "id": "setup",
        "title": "Diction einrichten",
        "content": [
          "**Die Schritte folgen der README des Projekts.**"
        ],
        "numberedItems": [
          "Ermitteln Sie die lokale Adresse des Servers: `hostname -I` unter Linux, `ipconfig getifaddr en0` am Mac.",
          "Speichern Sie die Compose-Datei aus der README als `docker-compose.yml` und tragen Sie Ihre Adresse als `PUBLIC_URL` ein.",
          "Starten Sie mit `docker compose up -d`, warten Sie eine halbe Minute und prüfen Sie mit `docker compose ps`.",
          "Senden Sie eine kurze Aufnahme per `curl` an `/v1/audio/transcriptions`; Ihre Worte sollten zurückkommen.",
          "Öffnen Sie in der App Mode, wählen Sie Self-Hosted und tippen Sie auf Scan to Pair. `docker exec diction-gateway gateway auth` zeigt den QR-Code erneut."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Für das Standardmodell genügt ein Rechner mit Docker ohne Grafikkarte.**"
        ],
        "items": [
          "**Server:** etwa 3 GB freier Arbeitsspeicher und 3 GB Speicherplatz laut README; x86-64 oder ARM, auch Raspberry Pi 4 oder 5.",
          "**Speicherbedarf:** Parakeet belegt beim Transkribieren laut Fehlerbehebungs-Anleitung bis etwa 2,5 GB.",
          "**Telefon:** iPhone ab iOS 17. Eine Grafikkarte ist optional, für Whisper auf NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "content": [
          "**Sie wählen das Sprachmodell; das KI-Modell zur Textbearbeitung ist optional und ebenfalls Ihre Wahl.**"
        ],
        "items": [
          "**Parakeet (Standard):** 25 europäische Sprachen auf der CPU, etwa 2,5 GB Arbeitsspeicher.",
          "**Whisper small, medium, large-v3-turbo:** 99 Sprachen, etwa 850 MB bis 2,3 GB Arbeitsspeicher laut Modell-Anleitung.",
          "**Raccoon:** ein 444 MB großes Aufräummodell von Diction Labs für 16 Sprachen auf der CPU; nur für private, nicht kommerzielle Nutzung kostenlos.",
          "**Ollama oder ein OpenAI-kompatibler Dienst:** für Polish, KI-Chat und Bearbeiten per Sprache."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und lokale Modelle",
        "content": [
          "Die folgende Liste stammt aus der Repository-Dokumentation und dem App-Store-Eintrag."
        ],
        "items": [
          "**Sprachmodelle.** Parakeet läuft auf jeder CPU und kennt 25 europäische Sprachen; Whisper-Modelle (small, medium, large-v3-turbo) decken 99 Sprachen auf CPU oder NVIDIA-GPU ab, laut [Anleitung zu den Sprachmodellen](https://github.com/DictionLabs/Diction/blob/main/docs/speech-models.md).",
          "**KI-Aufbereitung.** Ein optionales KI-Modell, etwa über Ollama, entfernt Füllwörter und korrigiert die Zeichensetzung; das kleine Modell Raccoon erledigt das laut README auf der CPU in 16 Sprachen.",
          "**Polish und KI-Chat.** Ein Tipp in der Tastatur korrigiert getippten Text, ein Chat kann markierten Text umformulieren oder übersetzen; laut README ist beides auf Ihrem eigenen Server kostenlos.",
          "**Live-Text.** Eine optionale Einstellung zeigt Wörter schon während des Sprechens; sie ist standardmäßig aus und braucht ein aktuelles Gateway und eine aktuelle App.",
          "**Unterwegs.** Die Dokumentation nennt Tailscale, einen Cloudflare-Tunnel und ngrok; ein öffentlicher Tunnel macht das Gateway für jeden erreichbar, daher wird erforderliche Kopplung empfohlen.",
          "**API im OpenAI-Stil.** `POST /v1/audio/transcriptions` nimmt dieselben Aufrufe an wie der Transkriptionsendpunkt von OpenAI, laut [API-Anleitung](https://github.com/DictionLabs/Diction/blob/main/docs/openai-api.md)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**In jeder App diktieren.** Zur Diction-Tastatur wechseln, Mikrofon antippen, sprechen.",
          "**Aus Skripten transkribieren.** Eine Audiodatei an `/v1/audio/transcriptions` Ihres Servers senden.",
          "**Unterwegs nutzen.** Tailscale auf Server und iPhone installieren und die Tailscale-IP eintragen, wie die Dokumentation empfiehlt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**502-Fehler.** `DEFAULT_MODEL` nennt ein Modell, dessen Dienst nicht läuft.",
          "**Tippfehler im Modellnamen.** Das Gateway nutzt dann ohne Fehlermeldung das Standardmodell; prüfen Sie den Header `X-Diction-Route-Model`.",
          "**Gateway nicht erreichbar.** Das Telefon muss im selben Netz oder in Tailscale sein; testen Sie `/health` von einem anderen Rechner.",
          "**Offener Server im Internet.** Setzen Sie `DICTION_GATEWAY_AUTH: required` und nutzen Sie Tailscale oder HTTPS, damit das Audio verschlüsselt ist."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es geeignet ist",
        "items": [
          "iPhone-Nutzer, die ohne Anbieter-Cloud diktieren möchten und zu Hause schon Docker betreiben.",
          "Home-Lab-Nutzer, die einen Transkriptions-Endpunkt für eigene Skripte, n8n oder Flowise suchen.",
          "Wer den Server einsehen können will, obwohl der Quellcode der iPhone-App nicht gefunden wurde."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen und Konkurrenten",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[FUTO Voice Input](/de/power-local-llm/futo-voice-input-review)",
            "Plattformen": "Android",
            "Preis / Lizenz": "Kostenlos nutzbar, optionale Bezahllizenz; Source-available",
            "Wichtigster Unterschied": "Spracheingabe für Android-Handys, laut Hersteller mit Verarbeitung auf dem Gerät"
          },
          {
            "App": "[VoiceTypr](/de/power-local-llm/voicetypr-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Einmalpreis; AGPL-3.0",
            "Wichtigster Unterschied": "Diktier-App für den Desktop, standardmäßig mit lokalen Whisper- und Parakeet-Modellen"
          },
          {
            "App": "[faster-whisper](/de/power-local-llm/faster-whisper-review)",
            "Plattformen": "Mac, Windows, Linux (Bibliothek)",
            "Preis / Lizenz": "Kostenlos; MIT",
            "Wichtigster Unterschied": "Eine Whisper-Engine für Entwickler; weder Tastatur noch Handy-App"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann ich Diction ganz ohne Server nutzen?",
            "a": "Der App-Store-Eintrag beschreibt einen Modus auf dem Gerät, der ohne Internet auf dem iPhone läuft. Laut Datenschutzerklärung bleibt die Stimme in diesem Modus auf dem Telefon."
          },
          {
            "q": "Kann ich meinen Server unterwegs erreichen?",
            "a": "Die Anleitung zum Fernzugriff nennt Tailscale, einen Cloudflare-Tunnel und ngrok und empfiehlt Tailscale. Ein öffentlicher Tunnel macht das Gateway für jeden erreichbar, daher empfiehlt die Anleitung, erforderliche Kopplung einzuschalten."
          },
          {
            "q": "Warum verlangt die Tastatur Vollzugriff?",
            "a": "Laut Datenschutzerklärung fragt iOS danach, weil die Tastatur das Netzwerk braucht, um Ihre Stimme im Modus „My server“ oder Diction Cloud zu senden und Einstellungen mit der App zu teilen. Was Sie auf den Tasten tippen, werde nirgendwohin gesendet."
          },
          {
            "q": "Wie aktualisiere ich den Server?",
            "a": "Die README nennt `docker compose pull && docker compose up -d` und sagt, dass gekoppelte Telefone gekoppelt bleiben."
          },
          {
            "q": "Wer steht hinter Diction?",
            "a": "Diction Labs, der Handelsname einer Einzelperson mit Sitz im Vereinigten Königreich, laut Datenschutzerklärung. Laut Nutzungsbedingungen gilt das Recht von England und Wales."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Diction ist ein junger, kostenloser Weg, eine iPhone-Tastatur auf einen selbst betriebenen Sprachserver zu richten, mit MIT-lizenziertem Server, einer reinen CPU-Voreinstellung und klaren Einrichtungsschritten. Der Haken: Self-Hosting betrifft das Audio. Text für die Writing Tools kann weiterhin an die Diction Cloud und ihren KI-Anbieter gehen, sofern Ihr Server kein KI-Modell hat; die Standardkopplung nimmt Anfragen ohne Schlüssel an, und der Quellcode der iPhone-App wurde nicht gefunden. Es passt zu iPhone-Nutzern, die schon Docker betreiben, die Kopplung auf „required“ stellen und ein eigenes KI-Modell anbinden; wer alles auf eigener Hardware braucht, sollte jede Einstellung prüfen, bevor er sich darauf verlässt."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Diction Self-Hosting-Seite](https://diction.one/self-hosted) — Überblick zur Einrichtung, gelesen am 25. Dezember 2026",
          "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction) — README, Dokumentation, Lizenz und Releases, gelesen am 25. Dezember 2026",
          "[Datenschutzerklärung](https://diction.one/privacy) — Modi, Datenfluss und Betreiber, Stand November 2026",
          "[Nutzungsbedingungen](https://diction.one/terms) — anwendbares Recht, Stand Oktober 2026",
          "[Diction im App Store](https://apps.apple.com/app/id6759807364) — Version 18.1, Beschreibung und Preis"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[FUTO Voice Input](/de/power-local-llm/futo-voice-input-review) — Spracheingabe für Android-Handys, laut Hersteller auf dem Gerät verarbeitet.",
          "[VoiceTypr](/de/power-local-llm/voicetypr-review) — Diktat für Mac und Windows mit lokalen Modellen.",
          "[faster-whisper](/de/power-local-llm/faster-whisper-review) — eine Whisper-Engine für Entwickler.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Diction Review: dicta con tu propio servidor, sin GPU",
    "seoTitle": "Diction Review: dicta con tu propio servidor, sin GPU",
    "intro": "Diction es un teclado de voz para iPhone de Diction Labs, nombre comercial de una persona física con sede en el Reino Unido, con un servidor de código abierto que puedes ejecutar tú mismo en Docker. El teclado puede transcribir en el iPhone, en tu propio servidor o en la Diction Cloud de pago. Esta reseña se basa en la [página oficial de autoalojamiento](https://diction.one/self-hosted), el [repositorio de GitHub](https://github.com/DictionLabs/Diction), la política de privacidad y la ficha de la App Store, leídos el 25 de diciembre de 2026.",
    "metaDescription": "Diction Review: teclado de voz para iPhone con servidor MIT gratuito que funciona con CPU, incluso en Raspberry Pi según su creador. Instalación.",
    "twitterDescription": "Diction Review: dicta en el iPhone con tu propio servidor de voz sin GPU. Instalación, modelos locales y qué puede ir a la nube.",
    "audience": "Usuarios de iPhone que quieren saber qué se queda en su propio servidor al autoalojar Diction, qué necesita el servidor y qué ajustes cambiar primero.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Diction",
    "targetKeywords": [
      "diction review",
      "diction teclado iphone",
      "diction autoalojado",
      "diction gateway docker",
      "servidor parakeet whisper iphone",
      "teclado de voz iphone código abierto"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Raspberry Pi",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Diction es un teclado de voz gratuito para iPhone que puede enviar tu voz a un servidor que tú gestionas, sin tarjeta gráfica: según su creador, basta una Raspberry Pi 4 o 5.** El texto de Writing Tools va a Diction Cloud si tu servidor no tiene modelo de IA y las activas, según la política de privacidad.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Diction mantiene todo en tu propio servidor?",
        "answer": "No necesariamente: en el modo de servidor propio el audio va a la dirección que indiques, según la política de privacidad, y el servidor es gratuito, con licencia MIT y funciona con CPU. El texto de Writing Tools va a Diction Cloud si tu servidor no tiene modelo de IA y las activas; conecta tu propio modelo de IA para que el texto también se quede allí.",
        "bullets": [
          "Requiere un iPhone con iOS 17 o posterior y un host Docker con unos 3 GB de memoria libre.",
          "El modelo de voz por defecto cubre 25 idiomas europeos en CPU; Whisper cubre 99.",
          "El servidor también responde a solicitudes de transcripción al estilo OpenAI desde tus propios scripts."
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
        "label": "Antes de instalar Diction",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Diction?",
        "anchor": "what-is-diction"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Diction",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones y modelos locales",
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
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "Diction es un teclado para iPhone al que puedes dictar, y su creador publica el servidor de voz para que lo ejecutes en tu propio hardware."
          },
          {
            "type": "plain-terms",
            "text": "Inicias un contenedor Docker en casa, escaneas un código QR con la app y tu voz va a esa máquina en lugar de a un servicio en la nube, según el creador."
          }
        ],
        "items": [
          "Versión: el gateway v18.1 y la versión 18.1 de la App Store son del 31 de diciembre de 2026.",
          "Licencia: el servidor tiene licencia MIT; la app de iPhone solo se distribuye por la App Store y no se encontró un repositorio de su código.",
          "Modos: en el iPhone, en tu servidor o en Diction Cloud, una suscripción de pago con prueba gratuita según la ficha de la App Store.",
          "Modelos: Parakeet por defecto y modelos Whisper para 99 idiomas.",
          "Creador: Diction Labs, nombre comercial de una persona física con sede en el Reino Unido, según la política de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en las páginas oficiales, el repositorio y la ficha de la App Store, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Diction, así que aquí no se juzgan la precisión ni la velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Diction",
        "content": "**Cinco puntos que conviene aclarar antes de instalar: adónde va el texto, el acceso abierto al servidor, un teclado solo para iPhone, Docker como requisito y un modelo adicional con restricciones.**",
        "items": [
          "Texto: según la [política de privacidad](https://diction.one/privacy), el texto de las Writing Tools va a Diction Cloud y de ahí a su proveedor de IA, Groq, Inc., cuando tu servidor no tiene un modelo de IA y activas Writing Tools. Groq puede conservarlo hasta 30 días para investigar abusos o problemas de fiabilidad.",
          "Acceso: según la [guía de emparejamiento](https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md), la configuración por defecto acepta solicitudes sin clave y, en un host accesible desde internet, debes poner `DICTION_GATEWAY_AUTH: required`, porque el código QR del registro es una clave válida.",
          "Plataforma: el teclado es para iPhone con iOS 17 o posterior y no se encontró una versión para Android en las páginas leídas. El servidor funciona donde funcione Docker.",
          "Instalación: el [README](https://github.com/DictionLabs/Diction) pide un host Docker con unos 3 GB de memoria libre y 3 GB de disco; los pasos terminan con una llamada de prueba con `curl`.",
          "Raccoon: el modelo opcional de limpieza solo es gratuito para uso personal y no comercial, según el README.",
          "Alternativas: [FUTO Voice Input](/es/power-local-llm/futo-voice-input-review) si usas Android; [VoiceTypr](/es/power-local-llm/voicetypr-review) para dictar en el escritorio."
        ]
      },
      "overview": {
        "id": "what-is-diction",
        "title": "¿Qué es Diction?",
        "content": [
          "**Diction es un teclado de iPhone con un botón de micrófono: lo tocas, hablas y el texto aparece en la app en la que escribes.** Bajo el botón hay un teclado completo con autocorrección, sugerencias de palabras y escritura deslizante, según la ficha de la App Store. La voz se puede transcribir en el teléfono, en un servidor que ejecutas tú (llamado My server o Self-Hosted en la app) o en Diction Cloud.",
          "El repositorio contiene solo la parte del servidor, el gateway de Diction. Se sitúa entre el teclado y un modelo de voz como Parakeet o Whisper y puede pasar el texto a un modelo de IA que elijas, por ejemplo mediante Ollama o cualquier servicio compatible con OpenAI, para limpiar el dictado, pulir el texto escrito y chatear sobre él. También implementa la API de transcripción de audio de OpenAI, de modo que tus propios scripts pueden usarlo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instala el teclado gratuito desde la App Store y, si quieres autoalojarlo, inicia con Docker el servidor con licencia MIT.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "iPhone",
            "Detalles": "[Diction en la App Store](https://apps.apple.com/app/id6759807364), descarga gratuita, iOS 17 o posterior; versión 18.1 del 31 de diciembre de 2026"
          },
          {
            "Opción": "Servidor",
            "Detalles": "[Instalación con Docker](https://github.com/DictionLabs/Diction#set-up-your-own-server) en un servidor doméstico, un NUC, una Raspberry Pi 4 o 5 o un VPS pequeño; según el README no hace falta tarjeta gráfica"
          },
          {
            "Opción": "Precio",
            "Detalles": "App y servidor autoalojado gratuitos según el README; Diction Cloud es una suscripción de pago con prueba gratuita según la ficha de la App Store"
          },
          {
            "Opción": "Web",
            "Detalles": "[diction.one](https://diction.one) y la [página de autoalojamiento](https://diction.one/self-hosted)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[diction.one/privacy](https://diction.one/privacy)"
          },
          {
            "Opción": "Términos de uso",
            "Detalles": "[diction.one/terms](https://diction.one/terms)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction), MIT (solo el servidor)"
          }
        ],
        "note": "La última versión del gateway es la v18.1, publicada el 31 de diciembre de 2026. La app de iPhone no forma parte del repositorio."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Diction",
        "content": [
          "**Los pasos siguen el README del proyecto.**"
        ],
        "numberedItems": [
          "Averigua la dirección local del servidor: `hostname -I` en Linux, `ipconfig getifaddr en0` en Mac.",
          "Guarda el archivo Compose del README como `docker-compose.yml` y escribe tu dirección en `PUBLIC_URL`.",
          "Ejecuta `docker compose up -d`, espera medio minuto y comprueba con `docker compose ps`.",
          "Envía una grabación corta con `curl` a `/v1/audio/transcriptions`; deben volver tus palabras.",
          "En la app abre Mode, elige Self-Hosted y toca Scan to Pair. `docker exec diction-gateway gateway auth` vuelve a mostrar el código QR."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Para el modelo predeterminado basta un equipo con Docker sin tarjeta gráfica.**"
        ],
        "items": [
          "**Servidor:** unos 3 GB de memoria libre y 3 GB de disco según el README; x86-64 o ARM, incluida Raspberry Pi 4 o 5.",
          "**Memoria en uso:** Parakeet ocupa hasta unos 2,5 GB al transcribir, según la guía de problemas.",
          "**Teléfono:** iPhone con iOS 17 o posterior. La tarjeta gráfica es opcional, para Whisper en NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Tú eliges el modelo de voz; el modelo de IA para editar texto es opcional y también a tu elección.**"
        ],
        "items": [
          "**Parakeet (predeterminado):** 25 idiomas europeos con CPU, unos 2,5 GB de memoria.",
          "**Whisper small, medium, large-v3-turbo:** 99 idiomas, entre unos 850 MB y 2,3 GB de memoria según la guía de modelos.",
          "**Raccoon:** modelo de limpieza de 444 MB de Diction Labs para 16 idiomas con CPU; gratis solo para uso personal no comercial.",
          "**Ollama o un servicio compatible con OpenAI:** para Polish, chat de IA y edición por voz."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y modelos locales",
        "content": [
          "La lista siguiente procede de la documentación del repositorio y de la ficha de la App Store."
        ],
        "items": [
          "**Modelos de voz.** Parakeet funciona en cualquier CPU y conoce 25 idiomas europeos; los modelos Whisper (small, medium, large-v3-turbo) cubren 99 idiomas en CPU o GPU NVIDIA, según la [guía de modelos de voz](https://github.com/DictionLabs/Diction/blob/main/docs/speech-models.md).",
          "**Limpieza con IA.** Un modelo de IA opcional, por ejemplo mediante Ollama, quita muletillas y corrige la puntuación; el pequeño modelo Raccoon lo hace en CPU en 16 idiomas, según el README.",
          "**Polish y chat con IA.** Un toque en el teclado corrige el texto escrito y un chat puede reescribir o traducir el texto seleccionado; el README dice que ambos son gratuitos en tu propio servidor.",
          "**Texto en vivo.** Un ajuste opcional muestra las palabras mientras hablas; está desactivado por defecto y requiere un gateway y una app recientes.",
          "**Fuera de casa.** La documentación describe Tailscale, un túnel de Cloudflare y ngrok; un túnel público deja el gateway accesible para cualquiera, por eso aconseja el emparejamiento obligatorio.",
          "**API al estilo OpenAI.** `POST /v1/audio/transcriptions` acepta las mismas llamadas que el endpoint de transcripción de OpenAI, según la [guía de la API](https://github.com/DictionLabs/Diction/blob/main/docs/openai-api.md)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Dictar en cualquier app.** Cambia al teclado Diction, toca el micrófono y habla.",
          "**Transcribir desde scripts.** Envía un archivo de audio a `/v1/audio/transcriptions` de tu servidor.",
          "**Usarlo fuera de casa.** Instala Tailscale en el servidor y el iPhone e introduce la IP de Tailscale, como recomienda la documentación."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Errores 502.** `DEFAULT_MODEL` nombra un modelo cuyo servicio no está en marcha.",
          "**Errata en el nombre del modelo.** El gateway usa el modelo predeterminado sin avisar; revisa la cabecera `X-Diction-Route-Model`.",
          "**Gateway inaccesible.** El teléfono debe estar en la misma red o en Tailscale; prueba `/health` desde otro equipo.",
          "**Servidor abierto en internet.** Pon `DICTION_GATEWAY_AUTH: required` y usa Tailscale o HTTPS para cifrar el audio."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "Usuarios de iPhone que quieren dictar sin la nube de un proveedor y ya ejecutan Docker en casa.",
          "Aficionados al home lab que quieren un endpoint de transcripción para sus scripts, n8n o Flowise.",
          "Quienes quieren poder inspeccionar el servidor aunque no se haya encontrado el código de la app de iPhone."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[FUTO Voice Input](/es/power-local-llm/futo-voice-input-review)",
            "Plataformas": "Android",
            "Precio / licencia": "Gratis, licencia de pago opcional; código disponible",
            "Diferencia clave": "Entrada de voz para teléfonos Android, con procesamiento en el dispositivo según su creador"
          },
          {
            "App": "[VoiceTypr](/es/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Pago único; AGPL-3.0",
            "Diferencia clave": "App de dictado de escritorio con modelos Whisper y Parakeet locales por defecto"
          },
          {
            "App": "[faster-whisper](/es/power-local-llm/faster-whisper-review)",
            "Plataformas": "Mac, Windows, Linux (biblioteca)",
            "Precio / licencia": "Gratis; MIT",
            "Diferencia clave": "Un motor Whisper para desarrolladores; sin teclado ni app móvil"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar Diction sin ningún servidor?",
            "a": "La ficha de la App Store describe un modo en el dispositivo que funciona en el iPhone sin internet. La política de privacidad dice que en ese modo la voz se queda en el teléfono."
          },
          {
            "q": "¿Puedo acceder a mi servidor fuera de casa?",
            "a": "La guía de acceso remoto menciona Tailscale, un túnel de Cloudflare y ngrok, y recomienda Tailscale. Un túnel público deja el gateway accesible para cualquiera, por eso la guía indica activar el emparejamiento obligatorio."
          },
          {
            "q": "¿Por qué el teclado pide acceso completo?",
            "a": "Según la política de privacidad, iOS lo pide porque el teclado necesita la red para enviar tu voz en el modo My server o Diction Cloud y compartir ajustes con la app. Dice que lo que escribes en las teclas no se envía a ningún sitio."
          },
          {
            "q": "¿Cómo actualizo el servidor?",
            "a": "El README da `docker compose pull && docker compose up -d` y dice que los teléfonos emparejados siguen emparejados."
          },
          {
            "q": "¿Quién está detrás de Diction?",
            "a": "Diction Labs, nombre comercial de una persona física con sede en el Reino Unido, según la política de privacidad. Las condiciones dicen que rigen las leyes de Inglaterra y Gales."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Diction es una forma joven y gratuita de apuntar un teclado de iPhone a un servidor de voz que ejecutas tú, con servidor MIT, un modo por defecto solo con CPU y pasos de instalación claros. La pega es que el autoalojamiento cubre el audio: el texto de las Writing Tools aún puede ir a Diction Cloud y a su proveedor de IA salvo que tu servidor tenga un modelo de IA, el emparejamiento por defecto acepta solicitudes sin clave y no se encontró el código de la app de iPhone. Encaja con quienes ya ejecutan Docker, ponen el emparejamiento en required y conectan su propio modelo de IA; quien necesite todo en su propio hardware debería revisar cada ajuste antes de fiarse."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de autoalojamiento de Diction](https://diction.one/self-hosted) — resumen de la instalación, leída el 25 de diciembre de 2026",
          "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction) — README, documentación, licencia y versiones, leídos el 25 de diciembre de 2026",
          "[Política de privacidad](https://diction.one/privacy) — modos, flujo de datos y responsable, actualizada en noviembre de 2026",
          "[Condiciones de uso](https://diction.one/terms) — ley aplicable, actualizadas en octubre de 2026",
          "[Diction en la App Store](https://apps.apple.com/app/id6759807364) — versión 18.1, descripción y precio"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[FUTO Voice Input](/es/power-local-llm/futo-voice-input-review) — entrada de voz para teléfonos Android, procesada en el dispositivo según su creador.",
          "[VoiceTypr](/es/power-local-llm/voicetypr-review) — dictado para Mac y Windows con modelos locales.",
          "[faster-whisper](/es/power-local-llm/faster-whisper-review) — un motor Whisper para desarrolladores.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Diction Review : dictez via votre serveur, sans GPU",
    "seoTitle": "Diction Review : dictez via votre serveur, sans GPU",
    "intro": "Diction est un clavier vocal pour iPhone de Diction Labs, nom commercial d’un particulier établi au Royaume-Uni, avec un serveur open source que vous pouvez faire tourner vous-même dans Docker. Le clavier peut transcrire sur l’iPhone, sur votre propre serveur ou dans la Diction Cloud payante. Cet avis s’appuie sur la [page officielle d’auto-hébergement](https://diction.one/self-hosted), le [dépôt GitHub](https://github.com/DictionLabs/Diction), la politique de confidentialité et la fiche App Store, lus le 25 décembre 2026.",
    "metaDescription": "Diction Review : clavier vocal iPhone avec serveur vocal MIT gratuit qui tourne sur processeur, même un Raspberry Pi selon l’éditeur. Installation.",
    "twitterDescription": "Diction Review : dictez sur iPhone via votre propre serveur vocal sans GPU. Installation, modèles locaux et ce qui peut partir vers le cloud.",
    "audience": "Les utilisateurs d’iPhone qui veulent savoir ce qui reste sur leur serveur en auto-hébergeant Diction, ce que le serveur exige et quels réglages changer d’abord.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Diction review",
    "targetKeywords": [
      "diction review",
      "diction clavier iphone",
      "diction auto-hébergé",
      "diction gateway docker",
      "serveur parakeet whisper iphone",
      "clavier vocal iphone open source"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Raspberry Pi",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Diction est un clavier vocal iPhone gratuit qui peut envoyer votre voix à un serveur que vous hébergez, sans carte graphique : un Raspberry Pi 4 ou 5 suffit, selon l’éditeur.** Le texte des Writing Tools part vers Diction Cloud si votre serveur n’a pas de modèle d’IA et que vous les activez, d’après la politique de confidentialité.",
    "quickAnswerTop": {
      "fr": {
        "question": "Diction garde-t-il tout sur votre propre serveur ?",
        "answer": "Pas forcément : en mode serveur personnel, l’audio va à l’adresse saisie selon la politique de confidentialité, et le serveur est gratuit, sous licence MIT et tourne sur processeur. Le texte des Writing Tools part vers Diction Cloud si votre serveur n’a pas de modèle d’IA et que vous les activez ; branchez votre propre modèle d’IA pour que le texte y reste aussi.",
        "bullets": [
          "Il faut un iPhone sous iOS 17 ou plus récent et un hôte Docker avec environ 3 Go de mémoire libre.",
          "Le modèle vocal par défaut couvre 25 langues européennes sur CPU ; Whisper en couvre 99.",
          "Le serveur répond aussi aux requêtes de transcription de type OpenAI depuis vos propres scripts."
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
        "label": "Avant d’installer Diction",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Diction ?",
        "anchor": "what-is-diction"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Diction",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions et modèles locaux",
        "anchor": "key-features"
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
        "label": "Pour qui",
        "anchor": "who-should-use"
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
            "text": "Diction est un clavier pour iPhone auquel vous pouvez dicter, et son éditeur publie le serveur vocal pour que vous le fassiez tourner sur votre matériel."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un conteneur Docker chez vous, scannez un code QR avec l’application, et votre voix va à cette machine plutôt qu’à un service cloud, selon l’éditeur."
          }
        ],
        "items": [
          "Version : le gateway v18.1 et la version 18.1 de l’App Store datent du 31 décembre 2026.",
          "Licence : le serveur est sous licence MIT ; l’application iPhone ne passe que par l’App Store et aucun dépôt de son code n’a été trouvé.",
          "Modes : sur l’iPhone, sur votre serveur ou dans Diction Cloud, un abonnement payant avec essai gratuit d’après la fiche App Store.",
          "Modèles : Parakeet par défaut, modèles Whisper pour 99 langues.",
          "Éditeur : Diction Labs, nom commercial d’un particulier établi au Royaume-Uni, selon la politique de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après les pages officielles, le dépôt et la fiche App Store, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Diction ; la précision et la vitesse ne sont donc pas jugées ici."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Diction",
        "content": "**Cinq points à régler avant d’installer : où va le texte, l’accès ouvert au serveur, un clavier réservé à l’iPhone, Docker comme prérequis et un modèle complémentaire restreint.**",
        "items": [
          "Texte : selon la [politique de confidentialité](https://diction.one/privacy), le texte des Writing Tools va à Diction Cloud puis à son fournisseur d’IA, Groq, Inc., lorsque votre serveur n’a pas de modèle d’IA et que vous activez Writing Tools. Groq peut le conserver jusqu’à 30 jours pour enquêter sur des abus ou des problèmes de fiabilité.",
          "Accès : selon le [guide d’appairage](https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md), le réglage par défaut accepte les requêtes sans clé ; sur un hôte joignable depuis internet, il faut définir `DICTION_GATEWAY_AUTH: required`, car le code QR du journal est une clé valide.",
          "Plateforme : le clavier est destiné à l’iPhone sous iOS 17 ou plus récent ; aucune version Android n’a été trouvée sur les pages lues. Le serveur fonctionne partout où Docker fonctionne.",
          "Installation : le [README](https://github.com/DictionLabs/Diction) demande un hôte Docker avec environ 3 Go de mémoire libre et 3 Go d’espace disque ; les étapes se terminent par un appel de test avec `curl`.",
          "Raccoon : le modèle de nettoyage optionnel n’est gratuit que pour un usage personnel non commercial, d’après le README.",
          "Alternatives : [FUTO Voice Input](/fr/power-local-llm/futo-voice-input-review) sous Android ; [VoiceTypr](/fr/power-local-llm/voicetypr-review) pour la dictée sur ordinateur."
        ]
      },
      "overview": {
        "id": "what-is-diction",
        "title": "Qu’est-ce que Diction ?",
        "content": [
          "**Diction est un clavier d’iPhone doté d’un bouton micro : vous le touchez, vous parlez, et le texte apparaît dans l’application où vous écrivez.** Sous le bouton se trouve un clavier complet avec correction automatique, suggestions de mots et saisie par glissement, d’après la fiche App Store. La voix peut être transcrite sur le téléphone, sur un serveur que vous gérez (appelé My server ou Self-Hosted dans l’application) ou dans Diction Cloud.",
          "Le dépôt ne contient que la partie serveur, le gateway Diction. Il se place entre le clavier et un modèle vocal comme Parakeet ou Whisper, et peut transmettre le texte à un modèle d’IA de votre choix, par exemple via Ollama ou un service compatible OpenAI, pour nettoyer la dictée, améliorer le texte saisi et en discuter. Il implémente aussi l’API de transcription audio d’OpenAI, ce qui permet à vos propres scripts de l’utiliser."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Installez le clavier gratuit depuis l’App Store, puis lancez le serveur sous licence MIT avec Docker si vous voulez l’auto-héberger.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "iPhone",
            "Détails": "[Diction sur l’App Store](https://apps.apple.com/app/id6759807364), téléchargement gratuit, iOS 17 ou plus récent ; version 18.1 du 31 décembre 2026"
          },
          {
            "Option": "Serveur",
            "Détails": "[Installation Docker](https://github.com/DictionLabs/Diction#set-up-your-own-server) sur un serveur domestique, un NUC, un Raspberry Pi 4 ou 5 ou un petit VPS ; pas de carte graphique nécessaire d’après le README"
          },
          {
            "Option": "Prix",
            "Détails": "Application et serveur auto-hébergé gratuits d’après le README ; Diction Cloud est un abonnement payant avec essai gratuit d’après la fiche App Store"
          },
          {
            "Option": "Site web",
            "Détails": "[diction.one](https://diction.one) et la [page d’auto-hébergement](https://diction.one/self-hosted)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[diction.one/privacy](https://diction.one/privacy)"
          },
          {
            "Option": "Conditions d’utilisation",
            "Détails": "[diction.one/terms](https://diction.one/terms)"
          },
          {
            "Option": "Code source",
            "Détails": "[GitHub : DictionLabs/Diction](https://github.com/DictionLabs/Diction), MIT (serveur uniquement)"
          }
        ],
        "note": "La dernière version du gateway est la v18.1, publiée le 31 décembre 2026. L’application iPhone ne fait pas partie du dépôt."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Diction",
        "content": [
          "**Les étapes suivent le README du projet.**"
        ],
        "numberedItems": [
          "Trouvez l’adresse locale du serveur : `hostname -I` sous Linux, `ipconfig getifaddr en0` sur Mac.",
          "Enregistrez le fichier Compose du README sous `docker-compose.yml` et indiquez votre adresse dans `PUBLIC_URL`.",
          "Lancez `docker compose up -d`, patientez trente secondes et vérifiez avec `docker compose ps`.",
          "Envoyez un court enregistrement avec `curl` à `/v1/audio/transcriptions` ; vos mots doivent revenir.",
          "Dans l’app, ouvrez Mode, choisissez Self-Hosted puis Scan to Pair. `docker exec diction-gateway gateway auth` réaffiche le QR code."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Une machine avec Docker, sans carte graphique, suffit pour le modèle par défaut.**"
        ],
        "items": [
          "**Serveur :** environ 3 Go de mémoire libre et 3 Go de disque selon le README ; x86-64 ou ARM, Raspberry Pi 4 ou 5 inclus.",
          "**Mémoire utilisée :** Parakeet prend jusqu’à environ 2,5 Go pendant la transcription, selon le guide de dépannage.",
          "**Téléphone :** iPhone sous iOS 17 ou plus. La carte graphique est facultative, pour Whisper sur NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Vous choisissez le modèle vocal ; le modèle d’IA pour retoucher le texte est facultatif et libre.**"
        ],
        "items": [
          "**Parakeet (par défaut) :** 25 langues européennes sur processeur, environ 2,5 Go de mémoire.",
          "**Whisper small, medium, large-v3-turbo :** 99 langues, environ 850 Mo à 2,3 Go de mémoire selon le guide des modèles.",
          "**Raccoon :** modèle de nettoyage de 444 Mo de Diction Labs, 16 langues sur processeur ; gratuit pour un usage personnel non commercial seulement.",
          "**Ollama ou un service compatible OpenAI :** pour Polish, le chat IA et l’édition vocale."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et modèles locaux",
        "content": [
          "La liste ci-dessous vient de la documentation du dépôt et de la fiche App Store."
        ],
        "items": [
          "**Modèles vocaux.** Parakeet fonctionne sur n’importe quel CPU et connaît 25 langues européennes ; les modèles Whisper (small, medium, large-v3-turbo) couvrent 99 langues sur CPU ou GPU NVIDIA, selon le [guide des modèles vocaux](https://github.com/DictionLabs/Diction/blob/main/docs/speech-models.md).",
          "**Nettoyage par IA.** Un modèle d’IA optionnel, par exemple via Ollama, supprime les tics de langage et corrige la ponctuation ; le petit modèle Raccoon le fait sur CPU en 16 langues, d’après le README.",
          "**Polish et chat IA.** Une touche dans le clavier corrige le texte saisi et un chat peut réécrire ou traduire le texte sélectionné ; le README indique que les deux sont gratuits sur votre propre serveur.",
          "**Texte en direct.** Un réglage optionnel affiche les mots pendant que vous parlez ; il est désactivé par défaut et demande un gateway et une application récents.",
          "**Hors de chez vous.** La documentation décrit Tailscale, un tunnel Cloudflare et ngrok ; un tunnel public rend le gateway accessible à tous, d’où le conseil d’exiger l’appairage.",
          "**API de type OpenAI.** `POST /v1/audio/transcriptions` accepte les mêmes appels que le point d’accès de transcription d’OpenAI, d’après le [guide de l’API](https://github.com/DictionLabs/Diction/blob/main/docs/openai-api.md)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Dicter dans n’importe quelle app.** Passez au clavier Diction, touchez le micro et parlez.",
          "**Transcrire depuis vos scripts.** Envoyez un fichier audio à `/v1/audio/transcriptions` sur votre serveur.",
          "**Hors de chez vous.** Installez Tailscale sur le serveur et l’iPhone et saisissez l’IP Tailscale, comme le conseille la documentation."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Erreurs 502.** `DEFAULT_MODEL` désigne un modèle dont le service ne tourne pas.",
          "**Faute dans le nom du modèle.** La passerelle utilise le modèle par défaut sans erreur ; vérifiez l’en-tête `X-Diction-Route-Model`.",
          "**Passerelle injoignable.** Le téléphone doit être sur le même réseau ou sur Tailscale ; testez `/health` depuis une autre machine.",
          "**Serveur ouvert sur internet.** Réglez `DICTION_GATEWAY_AUTH: required` et passez par Tailscale ou HTTPS pour chiffrer l’audio."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "Les utilisateurs d’iPhone qui veulent dicter sans cloud d’éditeur et font déjà tourner Docker chez eux.",
          "Les adeptes du home lab qui veulent un point d’accès de transcription pour leurs scripts, n8n ou Flowise.",
          "Ceux qui veulent pouvoir inspecter le serveur même si le code de l’application iPhone est introuvable."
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
            "Application": "[FUTO Voice Input](/fr/power-local-llm/futo-voice-input-review)",
            "Plateformes": "Android",
            "Prix / licence": "Gratuit, licence payante optionnelle ; code source disponible",
            "Différence principale": "Saisie vocale pour téléphones Android, traitée sur l’appareil selon son éditeur"
          },
          {
            "Application": "[VoiceTypr](/fr/power-local-llm/voicetypr-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Prix unique ; AGPL-3.0",
            "Différence principale": "Application de dictée de bureau avec modèles Whisper et Parakeet locaux par défaut"
          },
          {
            "Application": "[faster-whisper](/fr/power-local-llm/faster-whisper-review)",
            "Plateformes": "Mac, Windows, Linux (bibliothèque)",
            "Prix / licence": "Gratuit ; MIT",
            "Différence principale": "Un moteur Whisper pour développeurs ; ni clavier ni application mobile"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser Diction sans aucun serveur ?",
            "a": "La fiche App Store décrit un mode sur l’appareil qui fonctionne sur l’iPhone sans internet. Selon la politique de confidentialité, la voix reste sur le téléphone dans ce mode."
          },
          {
            "q": "Puis-je joindre mon serveur hors de chez moi ?",
            "a": "Le guide d’accès à distance cite Tailscale, un tunnel Cloudflare et ngrok et recommande Tailscale. Un tunnel public rend le gateway accessible à tous, c’est pourquoi le guide conseille d’activer l’appairage obligatoire."
          },
          {
            "q": "Pourquoi le clavier demande-t-il l’accès complet ?",
            "a": "D’après la politique de confidentialité, iOS le demande parce que le clavier a besoin du réseau pour envoyer votre voix en mode My server ou Diction Cloud et partager les réglages avec l’application. Elle dit que ce que vous tapez sur les touches n’est envoyé nulle part."
          },
          {
            "q": "Comment mettre à jour le serveur ?",
            "a": "Le README donne `docker compose pull && docker compose up -d` et précise que les téléphones appairés le restent."
          },
          {
            "q": "Qui est derrière Diction ?",
            "a": "Diction Labs, nom commercial d’un particulier établi au Royaume-Uni, selon la politique de confidentialité. Les conditions indiquent que le droit d’Angleterre et du pays de Galles s’applique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Diction est un moyen récent et gratuit de pointer un clavier d’iPhone vers un serveur vocal que vous gérez, avec un serveur sous licence MIT, un réglage par défaut sur CPU seul et des étapes claires. Le hic : l’auto-hébergement couvre l’audio. Le texte des Writing Tools peut encore partir vers Diction Cloud et son fournisseur d’IA si votre serveur n’a pas de modèle d’IA, l’appairage par défaut accepte les requêtes sans clé et le code de l’application iPhone est introuvable. Il convient aux utilisateurs d’iPhone qui font déjà tourner Docker, passent l’appairage en required et branchent leur propre modèle d’IA ; qui veut tout garder sur son matériel doit vérifier chaque réglage avant de s’y fier."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page d’auto-hébergement de Diction](https://diction.one/self-hosted) — aperçu de l’installation, lue le 25 décembre 2026",
          "[GitHub : DictionLabs/Diction](https://github.com/DictionLabs/Diction) — README, documentation, licence et versions, lus le 25 décembre 2026",
          "[Politique de confidentialité](https://diction.one/privacy) — modes, flux de données et responsable, mise à jour en novembre 2026",
          "[Conditions d’utilisation](https://diction.one/terms) — droit applicable, mises à jour en octobre 2026",
          "[Diction sur l’App Store](https://apps.apple.com/app/id6759807364) — version 18.1, description et prix"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[FUTO Voice Input](/fr/power-local-llm/futo-voice-input-review) — saisie vocale pour téléphones Android, traitée sur l’appareil selon son éditeur.",
          "[VoiceTypr](/fr/power-local-llm/voicetypr-review) — dictée pour Mac et Windows avec des modèles locaux.",
          "[faster-whisper](/fr/power-local-llm/faster-whisper-review) — un moteur Whisper pour développeurs.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Diction レビュー:GPUなしの自前サーバーで音声入力",
    "seoTitle": "Diction レビュー:GPUなしの自前サーバーで音声入力",
    "intro": "Dictionは、英国在住の個人の屋号であるDiction Labsが提供するiPhone向け音声キーボードで、Dockerで自分で動かせるオープンソースのサーバーがあります。文字起こしはiPhone上、自分のサーバー、有料のDiction Cloudのいずれかで行えます。このレビューは、[公式のセルフホスティングページ](https://diction.one/self-hosted)、[GitHubリポジトリ](https://github.com/DictionLabs/Diction)、プライバシーポリシー、App Storeの掲載内容(いずれも2026年12月25日に確認)に基づいています。",
    "metaDescription": "Diction レビュー:CPUで動く無料のMIT音声サーバーを持つiPhone音声キーボード。開発元によればRaspberry Piでも動作。導入手順と注意点。",
    "twitterDescription": "Diction レビュー:GPU不要の自前サーバーでiPhone音声入力。導入手順、ローカルモデル、クラウドに送られるもの。",
    "audience": "Dictionをセルフホストしたとき何が自分のサーバーに残るのか、サーバーに何が必要か、最初に変えるべき設定は何かを知りたいiPhoneユーザー。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Dictionレビュー",
    "targetKeywords": [
      "diction レビュー",
      "diction iphone キーボード",
      "diction セルフホスト",
      "diction gateway docker",
      "parakeet whisper サーバー iphone",
      "iphone 音声キーボード オープンソース"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Raspberry Pi",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Dictionは、自分で運用するサーバーに音声を送れる無料のiPhone音声キーボードです。グラフィックボードは不要で、開発元によればRaspberry Pi 4か5で足ります。**プライバシーポリシーによると、サーバーにAIモデルがない状態でWriting Toolsを有効にすると、そのテキストはDiction Cloudに送られます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Dictionはすべてを自分のサーバーに留めますか?",
        "answer": "必ずしもそうではありません。プライバシーポリシーによると、自前サーバーモードでは音声は入力したアドレスに送られます。サーバーは無料のMITライセンスでCPUで動きます。ただし、サーバーにAIモデルがない状態でWriting Toolsを有効にすると、そのテキストはDiction Cloudに送られます。テキストも手元に置くには自分のAIモデルを接続してください。",
        "bullets": [
          "iOS 17以降のiPhoneと、空きメモリ約3 GBのDockerホストが必要です。",
          "標準の音声モデルはCPUで25のヨーロッパ言語に対応し、Whisperは99言語に対応します。",
          "サーバーは自作スクリプトからのOpenAI形式の文字起こしリクエストにも応答します。"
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
        "label": "Dictionをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Dictionとは",
        "anchor": "what-is-diction"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Dictionの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "機能とローカルモデル",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
            "text": "Dictionは話しかけて入力できるiPhone用キーボードで、開発元が音声サーバーを公開しているため、自分のハードウェアで動かせます。"
          },
          {
            "type": "plain-terms",
            "text": "開発元によると、自宅でDockerコンテナを起動し、アプリでQRコードを読み取ると、音声はクラウドサービスではなくそのマシンに送られます。"
          }
        ],
        "items": [
          "更新状況:ゲートウェイv18.1とApp Storeのバージョン18.1はいずれも2026年12月31日付です。",
          "ライセンス:サーバーはMITライセンスです。iPhoneアプリはApp Storeでのみ配布され、そのソースリポジトリは見つかりませんでした。",
          "モード:iPhone上、自分のサーバー、またはDiction Cloud(App Storeの掲載によると無料トライアル付きの有料サブスクリプション)。",
          "モデル:標準はParakeet、99言語向けにWhisperモデルも使えます。",
          "提供元:Diction Labs。プライバシーポリシーによると英国在住の個人の屋号です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式ページ、リポジトリ、App Storeの掲載内容(2026年12月25日確認)に基づく内容です。PromptQuorumはDictionをインストールも試用もしていないため、精度や速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Dictionをインストールする前に",
        "content": "**インストール前に確認したい5点:テキストの送信先、開かれたサーバーアクセス、iPhone専用キーボード、Dockerが前提であること、利用制限のある追加モデル。**",
        "items": [
          "テキスト:[プライバシーポリシー](https://diction.one/privacy)によると、サーバーにAIモデルがなくWriting Toolsをオンにすると、そのテキストはDiction Cloudを経て、AI提供元のGroq, Inc.に送られます。Groqは不正利用や信頼性の問題を調べるため、最大30日間保持することがあります。",
          "アクセス:[ペアリングのガイド](https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md)によると、既定ではキーなしのリクエストも受け付けます。インターネットから届くホストでは、ログのQRコードがそのまま有効なキーになるため、`DICTION_GATEWAY_AUTH: required`を設定するよう案内されています。",
          "プラットフォーム:キーボードはiOS 17以降のiPhone向けで、確認したページにAndroid版は見当たりませんでした。サーバーはDockerが動く場所ならどこでも動きます。",
          "セットアップ:[README](https://github.com/DictionLabs/Diction)は、空きメモリ約3 GB、ディスク3 GBのDockerホストを求めています。手順の最後は`curl`でのテスト呼び出しです。",
          "Raccoon:任意のテキスト整形モデルは、READMEによると個人の非商用利用に限り無料です。",
          "代替:Androidなら[FUTO Voice Input](/ja/power-local-llm/futo-voice-input-review)、デスクトップの音声入力なら[VoiceTypr](/ja/power-local-llm/voicetypr-review)。"
        ]
      },
      "overview": {
        "id": "what-is-diction",
        "title": "Dictionとは",
        "content": [
          "**DictionはマイクボタンのあるiPhone用キーボードです。ボタンをタップして話すと、入力中のアプリにテキストが表示されます。** App Storeの掲載によると、ボタンの下には自動修正、単語候補、スワイプ入力を備えたフルキーボードがあります。音声の文字起こしは、端末上、自分で動かすサーバー(アプリ内ではMy serverまたはSelf-Hosted)、Diction Cloudのいずれかで行えます。",
          "リポジトリにあるのはサーバー部分であるDictionゲートウェイだけです。キーボードとParakeetやWhisperなどの音声モデルの間に入り、Ollamaや OpenAI互換サービスなど、選んだAIモデルにテキストを渡して、音声入力の整形、入力済みテキストの修正、チャットを行えます。OpenAIの音声文字起こしAPIにも対応しているため、自作スクリプトからも使えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**無料のキーボードをApp Storeから入れ、セルフホストしたい場合はMITライセンスのサーバーをDockerで起動します。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "iPhone",
            "内容": "[App StoreのDiction](https://apps.apple.com/jp/app/id6759807364)(日本のストアでは「Diction AI音声キーボード」、無料)。iOS 17以降、バージョン18.1(2026年12月31日付)"
          },
          {
            "項目": "サーバー",
            "内容": "[Dockerでのセットアップ](https://github.com/DictionLabs/Diction#set-up-your-own-server)。自宅サーバー、NUC、Raspberry Pi 4/5、小型VPSで動作し、READMEによるとグラフィックカードは不要"
          },
          {
            "項目": "価格",
            "内容": "READMEによるとアプリとセルフホストのサーバーは無料。Diction CloudはApp Storeの掲載によると無料トライアル付きの有料サブスクリプション"
          },
          {
            "項目": "公式サイト",
            "内容": "[diction.one](https://diction.one)と[セルフホスティングのページ](https://diction.one/self-hosted)"
          },
          {
            "項目": "プライバシー",
            "内容": "[diction.one/privacy](https://diction.one/privacy)"
          },
          {
            "項目": "利用規約",
            "内容": "[diction.one/terms](https://diction.one/terms)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction)、MIT(サーバーのみ)"
          }
        ],
        "note": "最新のゲートウェイはv18.1(2026年12月31日公開)です。iPhoneアプリはリポジトリに含まれていません。"
      },
      "setup": {
        "id": "setup",
        "title": "Dictionの導入手順",
        "content": [
          "**手順はプロジェクトのREADMEに沿っています。**"
        ],
        "numberedItems": [
          "サーバーのローカルアドレスを調べます。Linuxは`hostname -I`、Macは`ipconfig getifaddr en0`です。",
          "READMEのComposeファイルを`docker-compose.yml`として保存し、`PUBLIC_URL`にアドレスを入れます。",
          "`docker compose up -d`を実行し、30秒ほど待って`docker compose ps`で確認します。",
          "`curl`で短い録音を`/v1/audio/transcriptions`に送り、言葉が返ることを確かめます。",
          "アプリでModeを開き、Self-Hostedを選んでScan to Pairをタップします。QRコードは`docker exec diction-gateway gateway auth`で再表示できます。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**既定モデルはGPUなしのDockerマシンで動きます。**"
        ],
        "items": [
          "**サーバー:**READMEによると空きメモリ約3 GB、ディスク3 GB。x86-64またはARMで、Raspberry Pi 4/5も可。",
          "**使用メモリ:**トラブルシューティングによると、Parakeetは文字起こし中に最大約2.5 GBを使います。",
          "**端末:**iOS 17以降のiPhone。GPUはNVIDIAでWhisperを使う場合の任意です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**音声モデルは選べます。文章編集用のAIモデルは任意で、これも自分で選びます。**"
        ],
        "items": [
          "**Parakeet(既定):**欧州25言語、CPUで動作、メモリ約2.5 GB。",
          "**Whisper small・medium・large-v3-turbo:**99言語、モデルガイドによるとメモリ約850 MB〜2.3 GB。",
          "**Raccoon:**Diction Labsの444 MBの整文モデルで16言語、CPUで動作。無料なのは個人の非商用利用のみです。",
          "**OllamaまたはOpenAI互換サービス:**Polish、AIチャット、音声による編集に使います。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "機能とローカルモデル",
        "content": [
          "以下の一覧はリポジトリの文書とApp Storeの掲載情報に基づきます。"
        ],
        "items": [
          "**音声モデル。** ParakeetはCPUで動き25のヨーロッパ言語に対応します。Whisperモデル(small、medium、large-v3-turbo)はCPUまたはNVIDIA GPUで99言語に対応します([音声モデルのガイド](https://github.com/DictionLabs/Diction/blob/main/docs/speech-models.md)より)。",
          "**AIによる整形。** Ollamaなどを介した任意のAIモデルが、フィラーの除去と句読点の修正を行います。小型のRaccoonモデルはREADMEによるとCPUで16言語に対応します。",
          "**PolishとAIチャット。** キーボードのワンタップで入力済みテキストを修正でき、チャットで選択したテキストの書き換えや翻訳もできます。READMEによると、どちらも自分のサーバーでは無料です。",
          "**ライブテキスト。** 話している間に文字を表示する任意の設定で、既定ではオフです。新しいゲートウェイとアプリが必要です。",
          "**外出先から。** ドキュメントにはTailscale、Cloudflareトンネル、ngrokが挙げられています。公開トンネルはゲートウェイを誰からでも届く状態にするため、必須ペアリングが勧められています。",
          "**OpenAI形式のAPI。** `POST /v1/audio/transcriptions`は、OpenAIの文字起こしエンドポイントと同じ呼び出しを受け付けます([APIガイド](https://github.com/DictionLabs/Diction/blob/main/docs/openai-api.md)より)。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**どのアプリでも音声入力。**Dictionキーボードに切り替え、マイクを押して話します。",
          "**スクリプトから文字起こし。**音声ファイルをサーバーの`/v1/audio/transcriptions`に送ります。",
          "**外出先で使う。**ドキュメントの推奨どおり、サーバーとiPhoneにTailscaleを入れてTailscaleのIPを指定します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**502エラー。**`DEFAULT_MODEL`が、起動していないサービスのモデルを指しています。",
          "**モデル名の打ち間違い。**エラーなしで既定モデルが使われます。`X-Diction-Route-Model`ヘッダーで確認します。",
          "**ゲートウェイに接続できない。**端末を同じネットワークかTailscaleに入れ、別の機器から`/health`を試します。",
          "**インターネットに公開したまま。**`DICTION_GATEWAY_AUTH: required`を設定し、TailscaleかHTTPSで音声を暗号化します。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "ベンダーのクラウドを介さずに音声入力したく、自宅ですでにDockerを動かしているiPhoneユーザー。",
          "自作スクリプト、n8n、Flowise向けの文字起こしエンドポイントがほしいホームラボ利用者。",
          "iPhoneアプリのソースは見つからなかったものの、サーバー側は中身を確認できる状態にしたい人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[FUTO Voice Input](/ja/power-local-llm/futo-voice-input-review)",
            "対応環境": "Android",
            "価格 / ライセンス": "無料(任意の有料ライセンスあり)、ソース公開ライセンス",
            "主な違い": "Android向け音声入力。開発元によると処理は端末上で行われる"
          },
          {
            "アプリ": "[VoiceTypr](/ja/power-local-llm/voicetypr-review)",
            "対応環境": "Mac、Windows",
            "価格 / ライセンス": "買い切り、AGPL-3.0",
            "主な違い": "既定でローカルのWhisper/Parakeetモデルを使うデスクトップ音声入力アプリ"
          },
          {
            "アプリ": "[faster-whisper](/ja/power-local-llm/faster-whisper-review)",
            "対応環境": "Mac、Windows、Linux(ライブラリ)",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "開発者向けのWhisperエンジン。キーボードもスマホアプリもなし"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "サーバーなしでDictionを使えますか?",
            "a": "App Storeの掲載には、インターネットなしでiPhone上で動く端末上モードがあると書かれています。プライバシーポリシーによると、このモードでは音声は端末から出ません。"
          },
          {
            "q": "外出先から自分のサーバーに接続できますか?",
            "a": "リモートアクセスのガイドはTailscale、Cloudflareトンネル、ngrokを挙げ、Tailscaleを勧めています。公開トンネルはゲートウェイを誰からでも届く状態にするため、必須ペアリングをオンにするよう案内されています。"
          },
          {
            "q": "なぜキーボードはフルアクセスを求めますか?",
            "a": "プライバシーポリシーによると、My serverやDiction Cloudモードで音声を送り、アプリと設定を共有するためにキーボードがネットワークを必要とするので、iOSが許可を求めます。キーで入力した内容はどこにも送られないと記載されています。"
          },
          {
            "q": "サーバーはどう更新しますか?",
            "a": "READMEは`docker compose pull && docker compose up -d`を挙げ、ペアリング済みの端末はそのままだと説明しています。"
          },
          {
            "q": "Dictionの提供元は?",
            "a": "プライバシーポリシーによると、Diction Labsは英国在住の個人の屋号です。利用規約はイングランド・ウェールズの法律が適用されると述べています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Dictionは、自分で動かす音声サーバーにiPhoneキーボードを向ける、新しい無料の手段です。MITライセンスのサーバー、CPUだけで動く既定設定、分かりやすい手順があります。ただしセルフホストが覆うのは音声です。サーバーにAIモデルがなければWriting Tools用のテキストはDiction CloudとそのAI提供元へ送られうること、既定のペアリングはキーなしのリクエストも受け付けること、iPhoneアプリのソースが見つからなかったことに注意が必要です。すでにDockerを動かし、ペアリングをrequiredにして自分のAIモデルを接続できるiPhoneユーザー向けです。すべてを自分のハードウェアで完結させたい人は、各設定を確認してから使ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Dictionのセルフホスティングページ](https://diction.one/self-hosted) — セットアップ概要、2026年12月25日確認",
          "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction) — README、ドキュメント、ライセンス、リリース、2026年12月25日確認",
          "[プライバシーポリシー](https://diction.one/privacy) — モード、データの流れ、運営者、2026年11月更新",
          "[利用規約](https://diction.one/terms) — 準拠法、2026年10月更新",
          "[App StoreのDiction](https://apps.apple.com/jp/app/id6759807364) — バージョン18.1、説明、価格"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[FUTO Voice Input](/ja/power-local-llm/futo-voice-input-review) — Android向け音声入力。開発元によると端末上で処理。",
          "[VoiceTypr](/ja/power-local-llm/voicetypr-review) — ローカルモデルを使うMac/Windows向け音声入力。",
          "[faster-whisper](/ja/power-local-llm/faster-whisper-review) — 開発者向けのWhisperエンジン。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Diction Review: dite pelo seu próprio servidor, sem GPU",
    "seoTitle": "Diction Review: dite pelo seu próprio servidor, sem GPU",
    "intro": "O Diction é um teclado de voz para iPhone da Diction Labs, nome comercial de uma pessoa física com sede no Reino Unido, com um servidor de código aberto que você mesmo pode rodar no Docker. O teclado pode transcrever no iPhone, no seu próprio servidor ou na Diction Cloud paga. Esta análise se baseia na [página oficial de auto-hospedagem](https://diction.one/self-hosted), no [repositório do GitHub](https://github.com/DictionLabs/Diction), na política de privacidade e na página da App Store, lidos em 25 de dezembro de 2026.",
    "metaDescription": "Diction Review: teclado de voz para iPhone com servidor MIT gratuito que roda em CPU, até em Raspberry Pi segundo o criador. Instalação.",
    "twitterDescription": "Diction Review: dite no iPhone pelo seu próprio servidor de voz sem GPU. Instalação, modelos locais e o que pode ir para a nuvem.",
    "audience": "Usuários de iPhone que querem saber o que fica no próprio servidor ao auto-hospedar o Diction, o que o servidor exige e quais ajustes mudar primeiro.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Diction review",
    "targetKeywords": [
      "diction review",
      "diction teclado iphone",
      "diction auto-hospedado",
      "diction gateway docker",
      "servidor parakeet whisper iphone",
      "teclado de voz iphone código aberto"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Raspberry Pi",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**O Diction é um teclado de voz gratuito para iPhone que pode enviar sua fala a um servidor que você mesmo roda, sem placa de vídeo: segundo o criador, um Raspberry Pi 4 ou 5 basta.** O texto das Writing Tools vai para o Diction Cloud se o seu servidor não tiver modelo de IA e você as ativar, conforme a política de privacidade.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Diction mantém tudo no seu próprio servidor?",
        "answer": "Não necessariamente: no modo de servidor próprio, o áudio vai para o endereço informado, segundo a política de privacidade, e o servidor é gratuito, tem licença MIT e roda em CPU. O texto das Writing Tools vai para o Diction Cloud se o seu servidor não tiver modelo de IA e você as ativar; conecte seu próprio modelo de IA para que o texto também fique lá.",
        "bullets": [
          "Exige um iPhone com iOS 17 ou mais recente e um host Docker com cerca de 3 GB de memória livre.",
          "O modelo de voz padrão cobre 25 idiomas europeus na CPU; o Whisper cobre 99.",
          "O servidor também responde a pedidos de transcrição no estilo OpenAI vindos dos seus próprios scripts."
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
        "label": "Antes de instalar o Diction",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Diction?",
        "anchor": "what-is-diction"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Diction",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos e modelos locais",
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
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O Diction é um teclado para iPhone em que você pode ditar, e o criador publica o servidor de voz para que você o rode no seu próprio hardware."
          },
          {
            "type": "plain-terms",
            "text": "Você inicia um contêiner Docker em casa, escaneia um QR code com o app e sua voz vai para essa máquina em vez de um serviço na nuvem, segundo o criador."
          }
        ],
        "items": [
          "Versão: o gateway v18.1 e a versão 18.1 da App Store são de 31 de dezembro de 2026.",
          "Licença: o servidor tem licença MIT; o app de iPhone só vem pela App Store e não foi encontrado repositório do seu código.",
          "Modos: no iPhone, no seu servidor ou na Diction Cloud, uma assinatura paga com teste gratuito segundo a página da App Store.",
          "Modelos: Parakeet por padrão e modelos Whisper para 99 idiomas.",
          "Criador: Diction Labs, nome comercial de uma pessoa física com sede no Reino Unido, segundo a política de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado nas páginas oficiais, no repositório e na página da App Store, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Diction, então precisão e velocidade não são avaliadas aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Diction",
        "content": "**Cinco pontos a resolver antes de instalar: para onde vai o texto, o acesso aberto ao servidor, um teclado só para iPhone, o Docker como requisito e um modelo adicional com restrições.**",
        "items": [
          "Texto: segundo a [política de privacidade](https://diction.one/privacy), o texto das Writing Tools vai para a Diction Cloud e dali para o provedor de IA, a Groq, Inc., quando o seu servidor não tem modelo de IA e você ativa as Writing Tools. A Groq pode guardá-lo por até 30 dias para investigar abusos ou problemas de confiabilidade.",
          "Acesso: segundo o [guia de pareamento](https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md), o padrão aceita pedidos sem chave e, num host acessível pela internet, você deve definir `DICTION_GATEWAY_AUTH: required`, porque o QR code no registro é uma chave válida.",
          "Plataforma: o teclado é para iPhone com iOS 17 ou mais recente, e não foi encontrada versão para Android nas páginas lidas. O servidor roda onde o Docker rodar.",
          "Instalação: o [README](https://github.com/DictionLabs/Diction) pede um host Docker com cerca de 3 GB de memória livre e 3 GB de disco; os passos terminam com uma chamada de teste com `curl`.",
          "Raccoon: o modelo opcional de limpeza só é gratuito para uso pessoal e não comercial, segundo o README.",
          "Alternativas: [FUTO Voice Input](/pt/power-local-llm/futo-voice-input-review) no Android; [VoiceTypr](/pt/power-local-llm/voicetypr-review) para ditado no computador."
        ]
      },
      "overview": {
        "id": "what-is-diction",
        "title": "O que é o Diction?",
        "content": [
          "**O Diction é um teclado de iPhone com um botão de microfone: você toca, fala e o texto aparece no app em que está digitando.** Sob o botão há um teclado completo com autocorreção, sugestões de palavras e digitação por deslize, segundo a página da App Store. A voz pode ser transcrita no telefone, num servidor que você roda (chamado My server ou Self-Hosted no app) ou na Diction Cloud.",
          "O repositório contém só a parte do servidor, o gateway do Diction. Ele fica entre o teclado e um modelo de voz como Parakeet ou Whisper e pode passar o texto a um modelo de IA que você escolher, por exemplo via Ollama ou qualquer serviço compatível com OpenAI, para limpar o ditado, melhorar o texto digitado e conversar sobre ele. Também implementa a API de transcrição de áudio da OpenAI, então seus próprios scripts podem usá-lo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale o teclado gratuito pela App Store e, se quiser auto-hospedar, inicie o servidor com licença MIT usando o Docker.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "iPhone",
            "Detalhes": "[Diction na App Store](https://apps.apple.com/br/app/id6759807364) (“Diction Teclado de Voz IA” na loja brasileira, grátis), iOS 17 ou mais recente; versão 18.1 de 31 de dezembro de 2026"
          },
          {
            "Opção": "Servidor",
            "Detalhes": "[Instalação com Docker](https://github.com/DictionLabs/Diction#set-up-your-own-server) num servidor doméstico, NUC, Raspberry Pi 4 ou 5 ou VPS pequeno; segundo o README não precisa de placa de vídeo"
          },
          {
            "Opção": "Preço",
            "Detalhes": "App e servidor auto-hospedado gratuitos segundo o README; a Diction Cloud é uma assinatura paga com teste gratuito segundo a página da App Store"
          },
          {
            "Opção": "Site",
            "Detalhes": "[diction.one](https://diction.one) e a [página de auto-hospedagem](https://diction.one/self-hosted)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[diction.one/privacy](https://diction.one/privacy)"
          },
          {
            "Opção": "Termos de uso",
            "Detalhes": "[diction.one/terms](https://diction.one/terms)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction), MIT (só o servidor)"
          }
        ],
        "note": "A última versão do gateway é a v18.1, publicada em 31 de dezembro de 2026. O app de iPhone não faz parte do repositório."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Diction",
        "content": [
          "**Os passos seguem o README do projeto.**"
        ],
        "numberedItems": [
          "Descubra o endereço local do servidor: `hostname -I` no Linux, `ipconfig getifaddr en0` no Mac.",
          "Salve o arquivo Compose do README como `docker-compose.yml` e informe seu endereço em `PUBLIC_URL`.",
          "Rode `docker compose up -d`, espere meio minuto e confira com `docker compose ps`.",
          "Envie uma gravação curta com `curl` para `/v1/audio/transcriptions`; suas palavras devem voltar.",
          "No app, abra Mode, escolha Self-Hosted e toque em Scan to Pair. `docker exec diction-gateway gateway auth` mostra o QR code de novo."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Para o modelo padrão basta uma máquina com Docker sem placa de vídeo.**"
        ],
        "items": [
          "**Servidor:** cerca de 3 GB de memória livre e 3 GB de disco, segundo o README; x86-64 ou ARM, inclusive Raspberry Pi 4 ou 5.",
          "**Memória em uso:** o Parakeet usa até cerca de 2,5 GB ao transcrever, segundo o guia de problemas.",
          "**Telefone:** iPhone com iOS 17 ou mais recente. A placa de vídeo é opcional, para Whisper em NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Você escolhe o modelo de voz; o modelo de IA para editar texto é opcional e também à sua escolha.**"
        ],
        "items": [
          "**Parakeet (padrão):** 25 línguas europeias em CPU, cerca de 2,5 GB de memória.",
          "**Whisper small, medium, large-v3-turbo:** 99 línguas, de cerca de 850 MB a 2,3 GB de memória, segundo o guia de modelos.",
          "**Raccoon:** modelo de limpeza de 444 MB da Diction Labs para 16 línguas em CPU; gratuito só para uso pessoal não comercial.",
          "**Ollama ou serviço compatível com OpenAI:** para Polish, chat de IA e edição por voz."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e modelos locais",
        "content": [
          "A lista abaixo vem da documentação do repositório e da página na App Store."
        ],
        "items": [
          "**Modelos de voz.** O Parakeet roda em qualquer CPU e conhece 25 idiomas europeus; os modelos Whisper (small, medium, large-v3-turbo) cobrem 99 idiomas em CPU ou GPU NVIDIA, segundo o [guia de modelos de voz](https://github.com/DictionLabs/Diction/blob/main/docs/speech-models.md).",
          "**Limpeza com IA.** Um modelo de IA opcional, por exemplo via Ollama, remove vícios de fala e corrige a pontuação; o pequeno modelo Raccoon faz isso na CPU em 16 idiomas, segundo o README.",
          "**Polish e chat com IA.** Um toque no teclado corrige o texto digitado e um chat pode reescrever ou traduzir o texto selecionado; o README diz que ambos são gratuitos no seu próprio servidor.",
          "**Texto ao vivo.** Um ajuste opcional mostra as palavras enquanto você fala; vem desligado por padrão e exige um gateway e um app recentes.",
          "**Fora de casa.** A documentação descreve Tailscale, um túnel da Cloudflare e o ngrok; um túnel público deixa o gateway acessível a qualquer pessoa, por isso recomenda o pareamento obrigatório.",
          "**API no estilo OpenAI.** `POST /v1/audio/transcriptions` aceita as mesmas chamadas do endpoint de transcrição da OpenAI, segundo o [guia da API](https://github.com/DictionLabs/Diction/blob/main/docs/openai-api.md)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ditar em qualquer app.** Mude para o teclado Diction, toque no microfone e fale.",
          "**Transcrever por scripts.** Envie um arquivo de áudio para `/v1/audio/transcriptions` do seu servidor.",
          "**Usar fora de casa.** Instale o Tailscale no servidor e no iPhone e informe o IP do Tailscale, como recomenda a documentação."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Erros 502.** `DEFAULT_MODEL` indica um modelo cujo serviço não está rodando.",
          "**Erro de digitação no nome do modelo.** O gateway usa o modelo padrão sem avisar; confira o cabeçalho `X-Diction-Route-Model`.",
          "**Gateway inacessível.** O telefone precisa estar na mesma rede ou no Tailscale; teste `/health` de outra máquina.",
          "**Servidor aberto na internet.** Defina `DICTION_GATEWAY_AUTH: required` e use Tailscale ou HTTPS para criptografar o áudio."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "Usuários de iPhone que querem ditar sem a nuvem de um fornecedor e já rodam Docker em casa.",
          "Entusiastas de home lab que querem um endpoint de transcrição para seus scripts, n8n ou Flowise.",
          "Quem quer poder inspecionar o servidor mesmo sem ter encontrado o código do app de iPhone."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[FUTO Voice Input](/pt/power-local-llm/futo-voice-input-review)",
            "Plataformas": "Android",
            "Preço / licença": "Grátis, licença paga opcional; código disponível",
            "Principal diferença": "Entrada de voz para celulares Android, com processamento no dispositivo segundo o criador"
          },
          {
            "App": "[VoiceTypr](/pt/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pagamento único; AGPL-3.0",
            "Principal diferença": "App de ditado para desktop com modelos Whisper e Parakeet locais por padrão"
          },
          {
            "App": "[faster-whisper](/pt/power-local-llm/faster-whisper-review)",
            "Plataformas": "Mac, Windows, Linux (biblioteca)",
            "Preço / licença": "Grátis; MIT",
            "Principal diferença": "Um motor Whisper para desenvolvedores; sem teclado nem app de celular"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar o Diction sem nenhum servidor?",
            "a": "A página da App Store descreve um modo no dispositivo que roda no iPhone sem internet. A política de privacidade diz que, nesse modo, a voz fica no telefone."
          },
          {
            "q": "Posso acessar meu servidor fora de casa?",
            "a": "O guia de acesso remoto cita Tailscale, um túnel da Cloudflare e o ngrok e recomenda o Tailscale. Um túnel público deixa o gateway acessível a qualquer pessoa, por isso o guia manda ativar o pareamento obrigatório."
          },
          {
            "q": "Por que o teclado pede acesso total?",
            "a": "Segundo a política de privacidade, o iOS pede porque o teclado precisa da rede para enviar sua voz nos modos My server ou Diction Cloud e compartilhar ajustes com o app. Ela diz que o que você digita nas teclas não é enviado a lugar nenhum."
          },
          {
            "q": "Como atualizo o servidor?",
            "a": "O README traz `docker compose pull && docker compose up -d` e diz que os telefones pareados continuam pareados."
          },
          {
            "q": "Quem está por trás do Diction?",
            "a": "A Diction Labs, nome comercial de uma pessoa física com sede no Reino Unido, segundo a política de privacidade. Os termos dizem que valem as leis da Inglaterra e do País de Gales."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Diction é um jeito novo e gratuito de apontar um teclado de iPhone para um servidor de voz que você roda, com servidor MIT, um padrão só com CPU e passos de instalação claros. O porém é que a auto-hospedagem cobre o áudio: o texto das Writing Tools ainda pode ir para a Diction Cloud e seu provedor de IA, a menos que o seu servidor tenha um modelo de IA, o pareamento padrão aceita pedidos sem chave e o código do app de iPhone não foi encontrado. Serve para quem já roda Docker, coloca o pareamento em required e conecta o próprio modelo de IA; quem precisa de tudo no próprio hardware deve conferir cada ajuste antes de confiar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página de auto-hospedagem do Diction](https://diction.one/self-hosted) — visão geral da instalação, lida em 25 de dezembro de 2026",
          "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction) — README, documentação, licença e versões, lidos em 25 de dezembro de 2026",
          "[Política de privacidade](https://diction.one/privacy) — modos, fluxo de dados e responsável, atualizada em novembro de 2026",
          "[Termos de uso](https://diction.one/terms) — lei aplicável, atualizados em outubro de 2026",
          "[Diction na App Store](https://apps.apple.com/br/app/id6759807364) — versão 18.1, descrição e preço"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[FUTO Voice Input](/pt/power-local-llm/futo-voice-input-review) — entrada de voz para celulares Android, processada no dispositivo segundo o criador.",
          "[VoiceTypr](/pt/power-local-llm/voicetypr-review) — ditado para Mac e Windows com modelos locais.",
          "[faster-whisper](/pt/power-local-llm/faster-whisper-review) — um motor Whisper para desenvolvedores.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Diction: إملاء عبر خادمك الخاص دون بطاقة رسوميات",
    "seoTitle": "مراجعة Diction: إملاء عبر خادمك الخاص دون بطاقة رسوميات",
    "intro": "Diction لوحة مفاتيح صوتية لهاتف iPhone من Diction Labs، وهو الاسم التجاري لفرد مقيم في المملكة المتحدة، ومعها خادم مفتوح المصدر يمكنك تشغيله بنفسك عبر Docker. يمكن للوحة المفاتيح التفريغ على الـ iPhone أو على خادمك أو في Diction Cloud المدفوعة. تستند هذه المراجعة إلى [صفحة الاستضافة الذاتية الرسمية](https://diction.one/self-hosted) و[مستودع GitHub](https://github.com/DictionLabs/Diction) وسياسة الخصوصية وصفحة App Store، وقد قُرئت في 25 ديسمبر 2026.",
    "metaDescription": "مراجعة Diction: لوحة مفاتيح صوتية لـ iPhone مع خادم MIT مجاني يعمل على المعالج، حتى على Raspberry Pi بحسب المطوّر. خطوات الإعداد والخصوصية.",
    "twitterDescription": "مراجعة Diction: أملِ على iPhone عبر خادم صوت تشغّله بنفسك دون بطاقة رسوميات. الإعداد والنماذج المحلية وما قد يذهب إلى السحابة.",
    "audience": "مستخدمو iPhone الذين يريدون معرفة ما يبقى على خادمهم عند الاستضافة الذاتية لـ Diction وما يحتاجه الخادم وأي الإعدادات يُغيَّر أولًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Diction",
    "targetKeywords": [
      "مراجعة diction",
      "لوحة مفاتيح diction iphone",
      "diction استضافة ذاتية",
      "diction gateway docker",
      "خادم parakeet whisper iphone",
      "لوحة مفاتيح صوتية iphone مفتوحة المصدر"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Raspberry Pi",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Diction لوحة مفاتيح صوتية مجانية لـ iPhone يمكنها إرسال صوتك إلى خادم تشغّله بنفسك دون بطاقة رسوميات: يكفي Raspberry Pi 4 أو 5 بحسب المطوّر.** ووفق سياسة الخصوصية، يذهب نص Writing Tools إلى Diction Cloud إذا لم يكن على خادمك نموذج ذكاء اصطناعي وقمت بتفعيلها.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Diction كل شيء على خادمك الخاص؟",
        "answer": "ليس بالضرورة: في وضع الخادم الخاص يذهب الصوت إلى العنوان الذي تُدخله بحسب سياسة الخصوصية، والخادم مجاني برخصة MIT ويعمل على المعالج. لكن نص Writing Tools يذهب إلى Diction Cloud إذا لم يكن على خادمك نموذج ذكاء اصطناعي وقمت بتفعيلها؛ ولإبقاء النص هناك أيضًا صِل نموذج ذكاء اصطناعي خاصًا بك.",
        "bullets": [
          "يتطلب iPhone بنظام iOS 17 أو أحدث ومضيف Docker بذاكرة حرة نحو 3 GB.",
          "نموذج الصوت الافتراضي يغطي 25 لغة أوروبية على المعالج، وWhisper يغطي 99.",
          "يردّ الخادم أيضًا على طلبات التفريغ بأسلوب OpenAI من سكربتاتك الخاصة."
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
        "label": "قبل تثبيت Diction",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Diction؟",
        "anchor": "what-is-diction"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "طريقة إعداد Diction",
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
        "label": "الميزات والنماذج المحلية",
        "anchor": "key-features"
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
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "label": "الحكم",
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
            "text": "Diction لوحة مفاتيح لـ iPhone يمكنك الإملاء عليها، وتنشر الجهة المطوّرة خادم الصوت لتشغّله على عتادك."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل حاوية Docker في منزلك وتمسح رمز QR بالتطبيق، فيذهب صوتك إلى ذلك الجهاز بدل خدمة سحابية، بحسب الجهة المطوّرة."
          }
        ],
        "items": [
          "الإصدار: البوابة v18.1 وإصدار App Store رقم 18.1 كلاهما بتاريخ 31 ديسمبر 2026.",
          "الترخيص: الخادم بترخيص MIT؛ وتطبيق iPhone يأتي عبر App Store فقط ولم يُعثر على مستودع لشيفرته.",
          "الأوضاع: على iPhone أو على خادمك أو في Diction Cloud، وهي اشتراك مدفوع مع تجربة مجانية بحسب صفحة App Store.",
          "النماذج: Parakeet افتراضيًا ونماذج Whisper لـ 99 لغة.",
          "الجهة المطوّرة: Diction Labs، الاسم التجاري لفرد مقيم في المملكة المتحدة، بحسب سياسة الخصوصية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الصفحات الرسمية والمستودع وصفحة App Store، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Diction ولم تختبره، لذا لا تُقيَّم الدقة والسرعة هنا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Diction",
        "content": "**خمس نقاط تُحسم قبل التثبيت: وجهة النص، والوصول المفتوح إلى الخادم، ولوحة مفاتيح خاصة بـ iPhone، واشتراط Docker، ونموذج إضافي مقيّد.**",
        "items": [
          "النص: بحسب [سياسة الخصوصية](https://diction.one/privacy) يذهب نص Writing Tools إلى Diction Cloud ثم إلى مزوّد الذكاء الاصطناعي Groq, Inc. عندما لا يكون على خادمك نموذج ذكاء اصطناعي وتفعّل Writing Tools. وقد تحتفظ Groq به حتى 30 يومًا للتحقيق في إساءة الاستخدام أو مشكلات الموثوقية.",
          "الوصول: بحسب [دليل الاقتران](https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md) يقبل الإعداد الافتراضي طلبات بلا مفتاح، وعلى مضيف يمكن بلوغه من الإنترنت ينبغي ضبط `DICTION_GATEWAY_AUTH: required` لأن رمز QR في السجل مفتاح صالح.",
          "المنصة: لوحة المفاتيح لـ iPhone بنظام iOS 17 أو أحدث، ولم يُعثر على إصدار لأندرويد في الصفحات المقروءة. ويعمل الخادم أينما يعمل Docker.",
          "الإعداد: يطلب [README](https://github.com/DictionLabs/Diction) مضيف Docker بذاكرة حرة نحو 3 GB ومساحة قرص 3 GB، وتنتهي الخطوات باستدعاء اختباري بـ `curl`.",
          "Raccoon: نموذج التنظيف الاختياري مجاني للاستخدام الشخصي غير التجاري فقط بحسب README.",
          "البدائل: [FUTO Voice Input](/ar/power-local-llm/futo-voice-input-review) على أندرويد؛ و[VoiceTypr](/ar/power-local-llm/voicetypr-review) للإملاء على سطح المكتب."
        ]
      },
      "overview": {
        "id": "what-is-diction",
        "title": "ما هو Diction؟",
        "content": [
          "**Diction لوحة مفاتيح لـ iPhone بزر ميكروفون: تضغط عليه وتتكلم فيظهر النص في التطبيق الذي تكتب فيه.** تحت الزر لوحة مفاتيح كاملة بتصحيح تلقائي واقتراحات كلمات وكتابة بالسحب بحسب صفحة App Store. ويمكن تفريغ الكلام على الهاتف أو على خادم تشغّله بنفسك (يسمى My server أو Self-Hosted في التطبيق) أو في Diction Cloud.",
          "يحتوي المستودع على جزء الخادم فقط، أي بوابة Diction. تقع بين لوحة المفاتيح ونموذج صوتي مثل Parakeet أو Whisper، ويمكنها تمرير النص إلى نموذج ذكاء اصطناعي تختاره، مثل Ollama أو أي خدمة متوافقة مع OpenAI، لتنظيف الإملاء وتحسين النص المكتوب والدردشة حوله. كما تنفّذ واجهة OpenAI لتفريغ الصوت، فيمكن لسكربتاتك استخدامها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّت لوحة المفاتيح المجانية من App Store، ثم شغّل الخادم بترخيص MIT عبر Docker إن أردت الاستضافة الذاتية.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "iPhone",
            "التفاصيل": "[Diction على App Store](https://apps.apple.com/app/id6759807364)، تنزيل مجاني، iOS 17 أو أحدث؛ الإصدار 18.1 بتاريخ 31 ديسمبر 2026"
          },
          {
            "الخيار": "الخادم",
            "التفاصيل": "[إعداد Docker](https://github.com/DictionLabs/Diction#set-up-your-own-server) على خادم منزلي أو NUC أو Raspberry Pi 4 أو 5 أو VPS صغير؛ لا حاجة لبطاقة رسومات بحسب README"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "التطبيق والخادم المستضاف ذاتيًا مجانيان بحسب README؛ وDiction Cloud اشتراك مدفوع مع تجربة مجانية بحسب صفحة App Store"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[diction.one](https://diction.one) و[صفحة الاستضافة الذاتية](https://diction.one/self-hosted)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[diction.one/privacy](https://diction.one/privacy)"
          },
          {
            "الخيار": "شروط الاستخدام",
            "التفاصيل": "[diction.one/terms](https://diction.one/terms)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction)، MIT (الخادم فقط)"
          }
        ],
        "note": "أحدث إصدار للبوابة هو v18.1 المنشور في 31 ديسمبر 2026. تطبيق iPhone ليس جزءًا من المستودع."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Diction",
        "content": [
          "**الخطوات بحسب ملف README للمشروع.**"
        ],
        "numberedItems": [
          "اعرف العنوان المحلي للخادم: `hostname -I` على Linux أو `ipconfig getifaddr en0` على Mac.",
          "احفظ ملف Compose من README باسم `docker-compose.yml` وضع عنوانك في `PUBLIC_URL`.",
          "شغّل `docker compose up -d` وانتظر نصف دقيقة ثم تحقق بالأمر `docker compose ps`.",
          "أرسل تسجيلًا قصيرًا بالأمر `curl` إلى `/v1/audio/transcriptions`؛ يجب أن تعود كلماتك.",
          "في التطبيق افتح Mode واختر Self-Hosted ثم Scan to Pair. يعيد الأمر `docker exec diction-gateway gateway auth` عرض رمز QR."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**يكفي للنموذج الافتراضي جهاز فيه Docker دون بطاقة رسوميات.**"
        ],
        "items": [
          "**الخادم:** نحو 3 GB ذاكرة حرة و3 GB مساحة قرص بحسب README؛ x86-64 أو ARM بما فيه Raspberry Pi 4 أو 5.",
          "**الذاكرة المستخدمة:** يستهلك Parakeet حتى نحو 2.5 GB أثناء التفريغ بحسب دليل استكشاف الأخطاء.",
          "**الهاتف:** iPhone بنظام iOS 17 أو أحدث. البطاقة الرسومية اختيارية لتشغيل Whisper على NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**أنت تختار نموذج الصوت؛ ونموذج تحرير النص اختياري ومن اختيارك أيضًا.**"
        ],
        "items": [
          "**Parakeet (الافتراضي):** 25 لغة أوروبية على المعالج، نحو 2.5 GB ذاكرة.",
          "**Whisper small وmedium وlarge-v3-turbo:** 99 لغة، بين نحو 850 MB و2.3 GB ذاكرة بحسب دليل النماذج.",
          "**Raccoon:** نموذج تنقيح حجمه 444 MB من Diction Labs لـ16 لغة على المعالج؛ مجاني للاستخدام الشخصي غير التجاري فقط.",
          "**Ollama أو خدمة متوافقة مع OpenAI:** لميزات Polish والدردشة والتحرير بالصوت."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات والنماذج المحلية",
        "content": [
          "القائمة أدناه من وثائق المستودع وصفحة App Store."
        ],
        "items": [
          "**نماذج الصوت.** يعمل Parakeet على أي معالج ويعرف 25 لغة أوروبية؛ وتغطي نماذج Whisper (small وmedium وlarge-v3-turbo) 99 لغة على المعالج أو بطاقة NVIDIA، بحسب [دليل نماذج الصوت](https://github.com/DictionLabs/Diction/blob/main/docs/speech-models.md).",
          "**التنظيف بالذكاء الاصطناعي.** نموذج ذكاء اصطناعي اختياري، مثل Ollama، يزيل كلمات الحشو ويصحح علامات الترقيم؛ ونموذج Raccoon الصغير يفعل ذلك على المعالج بـ 16 لغة بحسب README.",
          "**Polish ودردشة الذكاء الاصطناعي.** لمسة واحدة في لوحة المفاتيح تصحح النص المكتوب، ويمكن لدردشة إعادة صياغة النص المحدد أو ترجمته؛ ويقول README إن الاثنين مجانيان على خادمك.",
          "**النص المباشر.** إعداد اختياري يعرض الكلمات أثناء الكلام؛ وهو متوقف افتراضيًا ويحتاج بوابة وتطبيقًا حديثين.",
          "**خارج المنزل.** تذكر الوثائق Tailscale ونفق Cloudflare وngrok؛ والنفق العام يجعل البوابة متاحة لأي شخص، لذا يُنصح بالاقتران الإلزامي.",
          "**واجهة بأسلوب OpenAI.** تقبل `POST /v1/audio/transcriptions` الاستدعاءات نفسها التي تقبلها نقطة التفريغ في OpenAI، بحسب [دليل الواجهة](https://github.com/DictionLabs/Diction/blob/main/docs/openai-api.md)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**الإملاء في أي تطبيق.** انتقل إلى لوحة مفاتيح Diction واضغط الميكروفون وتحدّث.",
          "**التفريغ من النصوص البرمجية.** أرسل ملفًا صوتيًا إلى `/v1/audio/transcriptions` على خادمك.",
          "**خارج المنزل.** ثبّت Tailscale على الخادم وiPhone وأدخل عنوان Tailscale كما توصي الوثائق."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**أخطاء 502.** يشير `DEFAULT_MODEL` إلى نموذج لا تعمل خدمته.",
          "**خطأ في اسم النموذج.** تستخدم البوابة النموذج الافتراضي دون تنبيه؛ تحقق من ترويسة `X-Diction-Route-Model`.",
          "**تعذّر الوصول إلى البوابة.** يجب أن يكون الهاتف على الشبكة نفسها أو على Tailscale؛ اختبر `/health` من جهاز آخر.",
          "**خادم مكشوف على الإنترنت.** اضبط `DICTION_GATEWAY_AUTH: required` واستخدم Tailscale أو HTTPS لتشفير الصوت."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "مستخدمو iPhone الذين يريدون الإملاء دون سحابة مزوّد ويشغّلون Docker في منازلهم أصلًا.",
          "هواة المختبر المنزلي الذين يريدون نقطة تفريغ لسكربتاتهم أو n8n أو Flowise.",
          "من يريد خادمًا مفتوحًا للفحص رغم أن شيفرة تطبيق iPhone لم يُعثر عليها."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[FUTO Voice Input](/ar/power-local-llm/futo-voice-input-review)",
            "المنصات": "Android",
            "السعر / الترخيص": "مجاني مع ترخيص مدفوع اختياري؛ شيفرة متاحة",
            "الفرق الأساسي": "إدخال صوتي لهواتف أندرويد، بمعالجة على الجهاز بحسب الجهة المطوّرة"
          },
          {
            "التطبيق": "[VoiceTypr](/ar/power-local-llm/voicetypr-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "سعر لمرة واحدة؛ AGPL-3.0",
            "الفرق الأساسي": "تطبيق إملاء لسطح المكتب بنماذج Whisper وParakeet محلية افتراضيًا"
          },
          {
            "التطبيق": "[faster-whisper](/ar/power-local-llm/faster-whisper-review)",
            "المنصات": "Mac وWindows وLinux (مكتبة)",
            "السعر / الترخيص": "مجاني؛ MIT",
            "الفرق الأساسي": "محرك Whisper للمطورين؛ لا لوحة مفاتيح ولا تطبيق هاتف"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكنني استخدام Diction دون أي خادم؟",
            "a": "تصف صفحة App Store وضعًا على الجهاز يعمل على iPhone دون إنترنت. وتقول سياسة الخصوصية إن الصوت يبقى على الهاتف في هذا الوضع."
          },
          {
            "q": "هل يمكنني بلوغ خادمي خارج المنزل؟",
            "a": "يذكر دليل الوصول عن بُعد Tailscale ونفق Cloudflare وngrok ويوصي بـ Tailscale. والنفق العام يجعل البوابة متاحة لأي شخص، لذا يطلب الدليل تفعيل الاقتران الإلزامي."
          },
          {
            "q": "لماذا تطلب لوحة المفاتيح الوصول الكامل؟",
            "a": "بحسب سياسة الخصوصية يطلبه iOS لأن لوحة المفاتيح تحتاج الشبكة لإرسال صوتك في وضعي My server وDiction Cloud ولمشاركة الإعدادات مع التطبيق. وتقول إن ما تكتبه على المفاتيح لا يُرسَل إلى أي جهة."
          },
          {
            "q": "كيف أحدّث الخادم؟",
            "a": "يورد README الأمر `docker compose pull && docker compose up -d` ويقول إن الهواتف المقترنة تبقى مقترنة."
          },
          {
            "q": "من يقف وراء Diction؟",
            "a": "Diction Labs، الاسم التجاري لفرد مقيم في المملكة المتحدة، بحسب سياسة الخصوصية. وتنص الشروط على سريان قوانين إنجلترا وويلز."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "Diction طريقة جديدة ومجانية لتوجيه لوحة مفاتيح iPhone إلى خادم صوت تشغّله بنفسك، بخادم MIT وإعداد افتراضي يعمل على المعالج فقط وخطوات واضحة. المأخذ أن الاستضافة الذاتية تشمل الصوت: فنص Writing Tools قد يذهب إلى Diction Cloud ومزوّد الذكاء الاصطناعي ما لم يكن على خادمك نموذج ذكاء اصطناعي، والاقتران الافتراضي يقبل طلبات بلا مفتاح، ولم يُعثر على شيفرة تطبيق iPhone. يناسب من يشغّل Docker أصلًا ويضبط الاقتران على required ويربط نموذجه الخاص؛ ومن يحتاج أن يبقى كل شيء على عتاده فعليه مراجعة كل إعداد قبل الاعتماد عليه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة الاستضافة الذاتية لـ Diction](https://diction.one/self-hosted) — نظرة عامة على الإعداد، قُرئت في 25 ديسمبر 2026",
          "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction) — README والوثائق والترخيص والإصدارات، قُرئت في 25 ديسمبر 2026",
          "[سياسة الخصوصية](https://diction.one/privacy) — الأوضاع وتدفق البيانات والجهة المسؤولة، آخر تحديث نوفمبر 2026",
          "[شروط الاستخدام](https://diction.one/terms) — القانون الواجب التطبيق، آخر تحديث أكتوبر 2026",
          "[Diction على App Store](https://apps.apple.com/app/id6759807364) — الإصدار 18.1 والوصف والسعر"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[FUTO Voice Input](/ar/power-local-llm/futo-voice-input-review) — إدخال صوتي لهواتف أندرويد، يُعالَج على الجهاز بحسب الجهة المطوّرة.",
          "[VoiceTypr](/ar/power-local-llm/voicetypr-review) — إملاء لـ Mac وWindows بنماذج محلية.",
          "[faster-whisper](/ar/power-local-llm/faster-whisper-review) — محرك Whisper للمطورين.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Diction 评测：无需显卡，用自己的服务器语音输入",
    "seoTitle": "Diction 评测：无需显卡，用自己的服务器语音输入",
    "intro": "Diction 是 Diction Labs 推出的 iPhone 语音键盘，Diction Labs 是一名常驻英国的个人的商号，并配有可自行用 Docker 运行的开源服务器。键盘可在 iPhone 上、你自己的服务器上或付费的 Diction Cloud 中转写。本评测依据[官方自托管页面](https://diction.one/self-hosted)、[GitHub 仓库](https://github.com/DictionLabs/Diction)、隐私政策和 App Store 页面（均于 2026 年 12 月 25 日阅读）。",
    "metaDescription": "Diction 评测：iPhone 语音键盘，配免费 MIT 语音服务器，用 CPU 即可运行，开发者称树莓派也行。含安装步骤与隐私要点。",
    "twitterDescription": "Diction 评测：用自建、无需显卡的语音服务器在 iPhone 上听写。安装步骤、本地模型以及哪些内容会进云端。",
    "audience": "想了解自托管 Diction 时哪些内容留在自己服务器上、服务器需要什么、应先改哪些设置的 iPhone 用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Diction 评测",
    "targetKeywords": [
      "diction 评测",
      "diction iphone 键盘",
      "diction 自托管",
      "diction gateway docker",
      "parakeet whisper 服务器 iphone",
      "iphone 语音键盘 开源"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Raspberry Pi",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Diction 是一款免费的 iPhone 语音键盘，可以把语音发到你自己运行的服务器上，无需显卡：开发者称树莓派 4 或 5 就够用。**根据隐私政策，如果你的服务器没有 AI 模型而你开启了 Writing Tools，其处理的文字会发往 Diction Cloud。",
    "quickAnswerTop": {
      "zh": {
        "question": "Diction 会把一切都留在你自己的服务器上吗？",
        "answer": "不一定：隐私政策称，自有服务器模式下音频发往你填写的地址，服务器免费、MIT 许可、用 CPU 即可运行。但如果你的服务器没有 AI 模型而你开启了 Writing Tools，其文字会发往 Diction Cloud；若希望文字也留在本地，请接入自己的 AI 模型。",
        "bullets": [
          "需要 iOS 17 或更新的 iPhone，以及约有 3 GB 可用内存的 Docker 主机。",
          "默认语音模型在 CPU 上覆盖 25 种欧洲语言，Whisper 覆盖 99 种。",
          "服务器也能响应你自己脚本发来的 OpenAI 风格转写请求。"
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
        "label": "安装 Diction 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Diction 是什么？",
        "anchor": "what-is-diction"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Diction",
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
        "label": "功能与本地模型",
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
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "竞品与替代方案",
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
            "text": "Diction 是一款可以对着说话的 iPhone 键盘，开发者公开了语音服务器，让你能在自己的硬件上运行。"
          },
          {
            "type": "plain-terms",
            "text": "据开发者介绍，你在家里启动一个 Docker 容器，用应用扫描二维码，语音就会发往那台机器而不是云服务。"
          }
        ],
        "items": [
          "更新：网关 v18.1 与 App Store 18.1 版本均为 2026 年 12 月 31 日。",
          "许可：服务器采用 MIT 许可；iPhone 应用只通过 App Store 分发，未找到其源码仓库。",
          "模式：在 iPhone 上、在你的服务器上，或使用 Diction Cloud（据 App Store 页面为带免费试用的付费订阅）。",
          "模型：默认 Parakeet，另有支持 99 种语言的 Whisper 模型。",
          "开发者：Diction Labs，据隐私政策是一名常驻英国的个人的商号。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官方页面、仓库和 App Store 页面（2026 年 12 月 25 日阅读）。PromptQuorum 未安装也未测试 Diction，因此此处不评判准确度和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Diction 之前",
        "content": "**安装前要弄清五点：文字的去向、对外开放的服务器访问、仅限 iPhone 的键盘、必须使用 Docker，以及受限的附加模型。**",
        "items": [
          "文字：据[隐私政策](https://diction.one/privacy)，当服务器没有 AI 模型且你开启 Writing Tools 时，文字会发往 Diction Cloud，再交给其 AI 提供商 Groq, Inc.。Groq 为调查滥用或可靠性问题，最多可保留 30 天。",
          "访问：据[配对指南](https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md)，默认设置接受不带密钥的请求；在可从互联网访问的主机上应设置 `DICTION_GATEWAY_AUTH: required`，因为日志里的二维码就是有效密钥。",
          "平台：键盘面向 iOS 17 或更新的 iPhone，所读页面中未找到 Android 版本。服务器可在任何能运行 Docker 的地方运行。",
          "安装：[README](https://github.com/DictionLabs/Diction) 要求 Docker 主机约有 3 GB 可用内存和 3 GB 磁盘空间；步骤以一次 `curl` 测试调用结束。",
          "Raccoon：据 README，可选的文本整理模型仅限个人非商业用途免费。",
          "替代方案：Android 用户可看 [FUTO Voice Input](/zh/power-local-llm/futo-voice-input-review)；桌面听写可看 [VoiceTypr](/zh/power-local-llm/voicetypr-review)。"
        ]
      },
      "overview": {
        "id": "what-is-diction",
        "title": "Diction 是什么？",
        "content": [
          "**Diction 是带麦克风按钮的 iPhone 键盘：点按、说话，文字就出现在你正在输入的应用里。** 据 App Store 页面，按钮下方是带自动更正、词语建议和滑动输入的完整键盘。语音可以在手机上、在你自己运行的服务器上（应用里叫 My server 或 Self-Hosted）或在 Diction Cloud 中转写。",
          "仓库只包含服务器部分，即 Diction 网关。它位于键盘与 Parakeet 或 Whisper 等语音模型之间，还能把文字交给你选择的 AI 模型（例如通过 Ollama 或任何兼容 OpenAI 的服务），用来整理听写、润色已输入文字并围绕它聊天。它也实现了 OpenAI 的音频转写接口，所以你自己的脚本同样可以使用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 App Store 安装免费键盘；如果要自托管，再用 Docker 启动 MIT 许可的服务器。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "iPhone",
            "详情": "[App Store 上的 Diction](https://apps.apple.com/app/id6759807364)，免费下载，需 iOS 17 或更新；18.1 版，2026 年 12 月 31 日"
          },
          {
            "项目": "服务器",
            "详情": "[Docker 部署](https://github.com/DictionLabs/Diction#set-up-your-own-server)，可用于家用服务器、NUC、Raspberry Pi 4 或 5 或小型 VPS；据 README 无需显卡"
          },
          {
            "项目": "价格",
            "详情": "据 README，应用和自托管服务器免费；Diction Cloud 据 App Store 页面是带免费试用的付费订阅"
          },
          {
            "项目": "官网",
            "详情": "[diction.one](https://diction.one) 和[自托管页面](https://diction.one/self-hosted)"
          },
          {
            "项目": "隐私政策",
            "详情": "[diction.one/privacy](https://diction.one/privacy)"
          },
          {
            "项目": "使用条款",
            "详情": "[diction.one/terms](https://diction.one/terms)"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction)，MIT（仅服务器）"
          }
        ],
        "note": "最新网关版本是 2026 年 12 月 31 日发布的 v18.1。iPhone 应用不在该仓库中。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Diction",
        "content": [
          "**步骤依据项目 README。**"
        ],
        "numberedItems": [
          "查出服务器的局域网地址：Linux 用 `hostname -I`，Mac 用 `ipconfig getifaddr en0`。",
          "把 README 中的 Compose 文件保存为 `docker-compose.yml`，在 `PUBLIC_URL` 填入该地址。",
          "运行 `docker compose up -d`，等半分钟后用 `docker compose ps` 检查。",
          "用 `curl` 向 `/v1/audio/transcriptions` 发送一段短录音，应返回你说的话。",
          "在应用中打开 Mode，选择 Self-Hosted，点 Scan to Pair。`docker exec diction-gateway gateway auth` 可重新显示二维码。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**默认模型只需一台装有 Docker 的无显卡机器。**"
        ],
        "items": [
          "**服务器：**README 称需约 3 GB 可用内存和 3 GB 磁盘；x86-64 或 ARM，包括树莓派 4/5。",
          "**运行内存：**故障排查文档称 Parakeet 转写时最多占用约 2.5 GB。",
          "**手机：**iOS 17 或更新的 iPhone。显卡可选，用于在 NVIDIA 上跑 Whisper。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**语音模型由你选择；用于改写文字的 AI 模型可选，同样由你决定。**"
        ],
        "items": [
          "**Parakeet（默认）：**25 种欧洲语言，CPU 运行，约 2.5 GB 内存。",
          "**Whisper small、medium、large-v3-turbo：**99 种语言，模型指南称内存约 850 MB 至 2.3 GB。",
          "**Raccoon：**Diction Labs 的 444 MB 整理模型，支持 16 种语言，CPU 运行；仅个人非商业用途免费。",
          "**Ollama 或兼容 OpenAI 的服务：**用于 Polish、AI 对话和语音编辑。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "功能与本地模型",
        "content": [
          "以下清单来自仓库文档和 App Store 页面。"
        ],
        "items": [
          "**语音模型。** Parakeet 可在任何 CPU 上运行，支持 25 种欧洲语言；Whisper 模型（small、medium、large-v3-turbo）可在 CPU 或 NVIDIA GPU 上覆盖 99 种语言，见[语音模型指南](https://github.com/DictionLabs/Diction/blob/main/docs/speech-models.md)。",
          "**AI 整理。** 可选的 AI 模型（例如通过 Ollama）去掉口头禅并修正标点；据 README，小型 Raccoon 模型可在 CPU 上以 16 种语言完成这项工作。",
          "**Polish 与 AI 聊天。** 在键盘里点一下就能修正已输入的文字，聊天可改写或翻译选中的文字；据 README，两者在你自己的服务器上都免费。",
          "**实时文字。** 可选设置，说话时即显示文字；默认关闭，需要较新的网关和应用。",
          "**离开家时。** 文档介绍了 Tailscale、Cloudflare 隧道和 ngrok；公开隧道会让任何人都能访问网关，因此建议开启强制配对。",
          "**OpenAI 风格接口。** `POST /v1/audio/transcriptions` 接受与 OpenAI 转写端点相同的调用，见 [API 指南](https://github.com/DictionLabs/Diction/blob/main/docs/openai-api.md)。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**在任意应用中听写。**切换到 Diction 键盘，点麦克风说话。",
          "**用脚本转写。**把音频文件发到服务器的 `/v1/audio/transcriptions`。",
          "**在外使用。**按文档建议，在服务器和 iPhone 上安装 Tailscale，并填写 Tailscale IP。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**502 错误。**`DEFAULT_MODEL` 指向了未运行服务的模型。",
          "**模型名拼错。**网关会不报错地改用默认模型；请查看 `X-Diction-Route-Model` 响应头。",
          "**网关无法访问。**手机须在同一网络或 Tailscale 中；从另一台机器测试 `/health`。",
          "**服务器直接暴露在互联网。**设置 `DICTION_GATEWAY_AUTH: required`，并用 Tailscale 或 HTTPS 加密音频。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "想不经厂商云端就能听写、且家里已在运行 Docker 的 iPhone 用户。",
          "想为自己的脚本、n8n 或 Flowise 准备转写端点的家庭实验室用户。",
          "希望服务器可供检查、即使没找到 iPhone 应用源码的人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[FUTO Voice Input](/zh/power-local-llm/futo-voice-input-review)",
            "平台": "Android",
            "价格 / 许可证": "免费，可选付费许可；源码可见",
            "主要区别": "面向 Android 手机的语音输入，据开发者在设备上处理"
          },
          {
            "应用": "[VoiceTypr](/zh/power-local-llm/voicetypr-review)",
            "平台": "Mac、Windows",
            "价格 / 许可证": "一次性付费；AGPL-3.0",
            "主要区别": "默认使用本地 Whisper 和 Parakeet 模型的桌面听写应用"
          },
          {
            "应用": "[faster-whisper](/zh/power-local-llm/faster-whisper-review)",
            "平台": "Mac、Windows、Linux（库）",
            "价格 / 许可证": "免费；MIT",
            "主要区别": "面向开发者的 Whisper 引擎；没有键盘，也没有手机应用"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不用任何服务器也能用 Diction 吗？",
            "a": "App Store 页面介绍了一种在 iPhone 上无需联网运行的设备端模式。据隐私政策，该模式下语音不会离开手机。"
          },
          {
            "q": "离开家后能连到我的服务器吗？",
            "a": "远程访问指南提到 Tailscale、Cloudflare 隧道和 ngrok，并推荐 Tailscale。公开隧道会让任何人都能访问网关，因此指南建议开启强制配对。"
          },
          {
            "q": "键盘为什么要求完全访问？",
            "a": "据隐私政策，iOS 会要求这一权限，因为键盘需要网络才能在 My server 或 Diction Cloud 模式下发送语音，并与应用共享设置。政策称你在按键上输入的内容不会发往任何地方。"
          },
          {
            "q": "怎么更新服务器？",
            "a": "README 给出 `docker compose pull && docker compose up -d`，并说已配对的手机仍保持配对。"
          },
          {
            "q": "Diction 背后是谁？",
            "a": "据隐私政策，是 Diction Labs，一名常驻英国的个人的商号。条款称适用英格兰和威尔士法律。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Diction 是一种较新的免费方式，可让 iPhone 键盘连接你自己运行的语音服务器，服务器采用 MIT 许可，默认仅用 CPU，安装步骤清晰。不足在于自托管只涵盖音频：如果服务器没有 AI 模型，Writing Tools 的文字仍可能发往 Diction Cloud 及其 AI 提供商；默认配对模式接受不带密钥的请求；iPhone 应用的源码也未找到。适合已经在运行 Docker、会把配对设为 required 并接入自己 AI 模型的 iPhone 用户；需要一切都留在自己硬件上的人，应先逐项检查设置再依赖它。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Diction 自托管页面](https://diction.one/self-hosted) — 部署概览，2026 年 12 月 25 日阅读",
          "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction) — README、文档、许可和发布，2026 年 12 月 25 日阅读",
          "[隐私政策](https://diction.one/privacy) — 模式、数据流向和运营方，2026 年 11 月更新",
          "[使用条款](https://diction.one/terms) — 适用法律，2026 年 10 月更新",
          "[App Store 上的 Diction](https://apps.apple.com/app/id6759807364) — 18.1 版、说明和价格"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[FUTO Voice Input](/zh/power-local-llm/futo-voice-input-review) — 面向 Android 手机的语音输入，据开发者在设备上处理。",
          "[VoiceTypr](/zh/power-local-llm/voicetypr-review) — 面向 Mac 和 Windows、使用本地模型的听写应用。",
          "[faster-whisper](/zh/power-local-llm/faster-whisper-review) — 面向开发者的 Whisper 引擎。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Diction 리뷰: GPU 없는 자체 서버로 음성 입력",
    "seoTitle": "Diction 리뷰: GPU 없는 자체 서버로 음성 입력",
    "intro": "Diction은 영국에 거주하는 개인의 상호인 Diction Labs가 만든 iPhone 음성 키보드로, Docker로 직접 운영할 수 있는 오픈소스 서버가 함께 제공됩니다. 키보드는 iPhone 안에서, 직접 운영하는 서버에서, 또는 유료 Diction Cloud에서 받아쓰기를 변환할 수 있습니다. 이 리뷰는 [공식 셀프 호스팅 페이지](https://diction.one/self-hosted), [GitHub 저장소](https://github.com/DictionLabs/Diction), 개인정보 처리방침, App Store 페이지(모두 2026년 12월 25일 확인)를 바탕으로 합니다.",
    "metaDescription": "Diction 리뷰: CPU로 돌아가는 무료 MIT 음성 서버를 갖춘 iPhone 음성 키보드. 개발자에 따르면 Raspberry Pi로도 충분. 설치와 개인정보.",
    "twitterDescription": "Diction 리뷰: GPU 없는 자체 음성 서버로 iPhone 받아쓰기. 설치 단계, 로컬 모델, 클라우드로 갈 수 있는 항목.",
    "audience": "Diction을 셀프 호스팅할 때 무엇이 내 서버에 남는지, 서버에 무엇이 필요한지, 어떤 설정을 먼저 바꿔야 하는지 알고 싶은 iPhone 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Diction 리뷰",
    "targetKeywords": [
      "diction 리뷰",
      "diction iphone 키보드",
      "diction 셀프 호스팅",
      "diction gateway docker",
      "parakeet whisper 서버 iphone",
      "iphone 음성 키보드 오픈소스"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Raspberry Pi",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Diction은 직접 운영하는 서버로 음성을 보낼 수 있는 무료 iPhone 음성 키보드이며 그래픽 카드가 필요 없습니다. 개발자에 따르면 Raspberry Pi 4 또는 5면 충분합니다.** 개인정보 처리방침에 따르면 서버에 AI 모델이 없는 상태에서 Writing Tools를 켜면 해당 텍스트는 Diction Cloud로 전송됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Diction은 모든 것을 내 서버에 남기나요?",
        "answer": "반드시 그렇지는 않습니다. 개인정보 처리방침에 따르면 자체 서버 모드에서 음성은 입력한 주소로 전송되며, 서버는 무료 MIT 라이선스이고 CPU로 동작합니다. 다만 서버에 AI 모델이 없는 상태에서 Writing Tools를 켜면 해당 텍스트는 Diction Cloud로 전송됩니다. 텍스트도 거기에 두려면 자체 AI 모델을 연결하세요.",
        "bullets": [
          "iOS 17 이상의 iPhone과 여유 메모리 약 3 GB의 Docker 호스트가 필요합니다.",
          "기본 음성 모델은 CPU에서 유럽 언어 25개를, Whisper는 99개 언어를 지원합니다.",
          "서버는 직접 만든 스크립트에서 오는 OpenAI 방식의 받아쓰기 요청에도 응답합니다."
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
        "label": "Diction 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Diction이란?",
        "anchor": "what-is-diction"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "Diction 설치 방법",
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
        "label": "기능과 로컬 모델",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "누구에게 적합한가",
        "anchor": "who-should-use"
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
            "text": "Diction은 말로 입력할 수 있는 iPhone 키보드이며, 개발사가 음성 서버를 공개해 직접 운영하는 하드웨어에서 돌릴 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "개발사에 따르면 집에서 Docker 컨테이너를 시작하고 앱으로 QR 코드를 스캔하면, 음성이 클라우드 서비스가 아니라 그 기기로 전달됩니다."
          }
        ],
        "items": [
          "업데이트: 게이트웨이 v18.1과 App Store 18.1 버전 모두 2026년 12월 31일자입니다.",
          "라이선스: 서버는 MIT 라이선스이며, iPhone 앱은 App Store로만 배포되고 소스 저장소는 찾지 못했습니다.",
          "모드: iPhone 안, 내 서버, 또는 Diction Cloud(App Store 페이지에 따르면 무료 체험이 있는 유료 구독).",
          "모델: 기본은 Parakeet이며 99개 언어용 Whisper 모델도 사용할 수 있습니다.",
          "개발사: Diction Labs, 개인정보 처리방침에 따르면 영국에 거주하는 개인의 상호입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 페이지, 저장소, App Store 페이지(2026년 12월 25일 확인)를 바탕으로 합니다. PromptQuorum은 Diction을 설치하거나 테스트하지 않았으므로 정확도와 속도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Diction 설치 전에 확인할 것",
        "content": "**설치 전에 정리할 다섯 가지: 텍스트의 행선지, 열려 있는 서버 접근, iPhone 전용 키보드, 필수 요건인 Docker, 제한이 있는 추가 모델.**",
        "items": [
          "텍스트: [개인정보 처리방침](https://diction.one/privacy)에 따르면 서버에 AI 모델이 없고 Writing Tools를 켜면 텍스트는 Diction Cloud를 거쳐 AI 제공업체인 Groq, Inc.로 갑니다. Groq는 남용이나 안정성 문제를 조사하기 위해 최대 30일까지 보관할 수 있습니다.",
          "접근: [페어링 가이드](https://github.com/DictionLabs/Diction/blob/main/docs/pairing.md)에 따르면 기본값은 키 없는 요청도 받아들이며, 인터넷에서 접근 가능한 호스트에서는 로그의 QR 코드가 곧 유효한 키이므로 `DICTION_GATEWAY_AUTH: required`로 설정하라고 안내합니다.",
          "플랫폼: 키보드는 iOS 17 이상의 iPhone용이며, 확인한 페이지에서 Android 버전은 찾지 못했습니다. 서버는 Docker가 돌아가는 곳이면 어디서든 실행됩니다.",
          "설치: [README](https://github.com/DictionLabs/Diction)는 여유 메모리 약 3 GB, 디스크 3 GB의 Docker 호스트를 요구하며, 단계는 `curl` 테스트 호출로 끝납니다.",
          "Raccoon: 선택형 텍스트 정리 모델은 README에 따르면 개인적·비상업적 용도에서만 무료입니다.",
          "대안: Android라면 [FUTO Voice Input](/ko/power-local-llm/futo-voice-input-review), 데스크톱 받아쓰기라면 [VoiceTypr](/ko/power-local-llm/voicetypr-review)."
        ]
      },
      "overview": {
        "id": "what-is-diction",
        "title": "Diction이란?",
        "content": [
          "**Diction은 마이크 버튼이 있는 iPhone 키보드입니다. 버튼을 누르고 말하면 입력 중인 앱에 텍스트가 나타납니다.** App Store 페이지에 따르면 버튼 아래에는 자동 수정, 단어 제안, 스와이프 입력을 갖춘 전체 키보드가 있습니다. 음성은 폰에서, 직접 운영하는 서버(앱에서는 My server 또는 Self-Hosted)에서, 또는 Diction Cloud에서 변환할 수 있습니다.",
          "저장소에는 서버 부분인 Diction 게이트웨이만 들어 있습니다. 키보드와 Parakeet, Whisper 같은 음성 모델 사이에 위치하며, Ollama나 OpenAI 호환 서비스 등 선택한 AI 모델에 텍스트를 넘겨 받아쓰기를 다듬고, 입력한 텍스트를 고치고, 그에 대해 대화할 수 있습니다. OpenAI의 오디오 받아쓰기 API도 구현하고 있어 직접 만든 스크립트에서도 사용할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**무료 키보드는 App Store에서 설치하고, 셀프 호스팅하려면 MIT 라이선스 서버를 Docker로 시작합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "iPhone",
            "내용": "[App Store의 Diction](https://apps.apple.com/kr/app/id6759807364)(한국 스토어 이름은 “Diction AI 음성 키보드”, 무료), iOS 17 이상, 18.1 버전(2026년 12월 31일)"
          },
          {
            "항목": "서버",
            "내용": "[Docker 설정](https://github.com/DictionLabs/Diction#set-up-your-own-server): 가정용 서버, NUC, Raspberry Pi 4 또는 5, 소형 VPS에서 실행되며 README에 따르면 그래픽 카드는 필요 없음"
          },
          {
            "항목": "가격",
            "내용": "README에 따르면 앱과 셀프 호스팅 서버는 무료이며, Diction Cloud는 App Store 페이지에 따르면 무료 체험이 있는 유료 구독"
          },
          {
            "항목": "웹사이트",
            "내용": "[diction.one](https://diction.one) 및 [셀프 호스팅 페이지](https://diction.one/self-hosted)"
          },
          {
            "항목": "개인정보",
            "내용": "[diction.one/privacy](https://diction.one/privacy)"
          },
          {
            "항목": "이용 약관",
            "내용": "[diction.one/terms](https://diction.one/terms)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction), MIT(서버만)"
          }
        ],
        "note": "최신 게이트웨이 릴리스는 2026년 12월 31일에 공개된 v18.1입니다. iPhone 앱은 저장소에 포함되어 있지 않습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Diction 설치 방법",
        "content": [
          "**단계는 프로젝트 README를 따릅니다.**"
        ],
        "numberedItems": [
          "서버의 로컬 주소를 확인합니다. Linux는 `hostname -I`, Mac은 `ipconfig getifaddr en0`입니다.",
          "README의 Compose 파일을 `docker-compose.yml`로 저장하고 `PUBLIC_URL`에 주소를 입력합니다.",
          "`docker compose up -d`를 실행하고 30초 뒤 `docker compose ps`로 확인합니다.",
          "`curl`로 짧은 녹음을 `/v1/audio/transcriptions`에 보내 말한 내용이 돌아오는지 확인합니다.",
          "앱에서 Mode를 열고 Self-Hosted를 선택한 뒤 Scan to Pair를 누릅니다. `docker exec diction-gateway gateway auth`로 QR 코드를 다시 볼 수 있습니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**기본 모델은 그래픽 카드 없는 Docker 컴퓨터로 충분합니다.**"
        ],
        "items": [
          "**서버:** README에 따르면 여유 메모리 약 3 GB, 디스크 3 GB. x86-64 또는 ARM이며 Raspberry Pi 4/5 포함.",
          "**사용 메모리:** 문제 해결 문서에 따르면 Parakeet은 전사 중 최대 약 2.5 GB를 씁니다.",
          "**휴대폰:** iOS 17 이상 iPhone. GPU는 NVIDIA에서 Whisper를 쓸 때의 선택 사항입니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**음성 모델은 직접 고릅니다. 텍스트 편집용 AI 모델은 선택 사항이며 역시 직접 고릅니다.**"
        ],
        "items": [
          "**Parakeet(기본):** 유럽 25개 언어, CPU 동작, 메모리 약 2.5 GB.",
          "**Whisper small, medium, large-v3-turbo:** 99개 언어, 모델 가이드에 따르면 메모리 약 850 MB~2.3 GB.",
          "**Raccoon:** Diction Labs의 444 MB 정리 모델로 16개 언어를 CPU에서 처리하며, 개인 비상업적 용도만 무료입니다.",
          "**Ollama 또는 OpenAI 호환 서비스:** Polish, AI 채팅, 음성 편집용."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "기능과 로컬 모델",
        "content": [
          "아래 목록은 저장소 문서와 App Store 설명을 바탕으로 합니다."
        ],
        "items": [
          "**음성 모델.** Parakeet는 모든 CPU에서 실행되며 유럽 언어 25개를 지원합니다. Whisper 모델(small, medium, large-v3-turbo)은 CPU 또는 NVIDIA GPU에서 99개 언어를 지원합니다([음성 모델 가이드](https://github.com/DictionLabs/Diction/blob/main/docs/speech-models.md) 기준).",
          "**AI 정리.** Ollama 등을 통한 선택형 AI 모델이 군더더기 말을 없애고 문장부호를 고칩니다. README에 따르면 작은 Raccoon 모델은 CPU에서 16개 언어로 이를 수행합니다.",
          "**Polish와 AI 채팅.** 키보드에서 한 번 눌러 입력한 텍스트를 고치고, 채팅으로 선택한 텍스트를 다시 쓰거나 번역할 수 있습니다. README에 따르면 둘 다 내 서버에서는 무료입니다.",
          "**실시간 텍스트.** 말하는 동안 단어를 보여 주는 선택 설정으로, 기본값은 꺼짐이며 최신 게이트웨이와 앱이 필요합니다.",
          "**집 밖에서.** 문서는 Tailscale, Cloudflare 터널, ngrok을 설명합니다. 공개 터널은 게이트웨이를 누구나 접근할 수 있게 하므로 필수 페어링을 권장합니다.",
          "**OpenAI 방식 API.** `POST /v1/audio/transcriptions`는 OpenAI의 받아쓰기 엔드포인트와 같은 호출을 받습니다([API 가이드](https://github.com/DictionLabs/Diction/blob/main/docs/openai-api.md) 기준)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**어느 앱에서나 받아쓰기.** Diction 키보드로 전환하고 마이크를 눌러 말합니다.",
          "**스크립트로 전사.** 오디오 파일을 서버의 `/v1/audio/transcriptions`로 보냅니다.",
          "**외부에서 사용.** 문서 권장대로 서버와 iPhone에 Tailscale을 설치하고 Tailscale IP를 입력합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**502 오류.** `DEFAULT_MODEL`이 실행 중이지 않은 서비스의 모델을 가리킵니다.",
          "**모델 이름 오타.** 오류 없이 기본 모델이 사용됩니다. `X-Diction-Route-Model` 헤더를 확인하세요.",
          "**게이트웨이에 연결 안 됨.** 휴대폰이 같은 네트워크나 Tailscale에 있어야 합니다. 다른 컴퓨터에서 `/health`를 시험하세요.",
          "**인터넷에 열린 서버.** `DICTION_GATEWAY_AUTH: required`를 설정하고 Tailscale이나 HTTPS로 음성을 암호화하세요."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 적합한가",
        "items": [
          "공급업체 클라우드 없이 받아쓰기를 하고 싶고 집에서 이미 Docker를 운영하는 iPhone 사용자.",
          "직접 만든 스크립트, n8n, Flowise용 받아쓰기 엔드포인트가 필요한 홈랩 사용자.",
          "iPhone 앱의 소스는 찾지 못했더라도 서버는 직접 들여다볼 수 있기를 원하는 사람."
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
            "앱": "[FUTO Voice Input](/ko/power-local-llm/futo-voice-input-review)",
            "플랫폼": "Android",
            "가격 / 라이선스": "무료, 선택형 유료 라이선스, 소스 공개",
            "주요 차이": "Android 폰용 음성 입력, 개발사에 따르면 기기 안에서 처리"
          },
          {
            "앱": "[VoiceTypr](/ko/power-local-llm/voicetypr-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "1회 결제, AGPL-3.0",
            "주요 차이": "기본적으로 로컬 Whisper와 Parakeet 모델을 쓰는 데스크톱 받아쓰기 앱"
          },
          {
            "앱": "[faster-whisper](/ko/power-local-llm/faster-whisper-review)",
            "플랫폼": "Mac, Windows, Linux(라이브러리)",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "개발자용 Whisper 엔진. 키보드도 폰 앱도 없음"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "서버 없이도 Diction을 쓸 수 있나요?",
            "a": "App Store 페이지는 인터넷 없이 iPhone에서 실행되는 온디바이스 모드를 설명합니다. 개인정보 처리방침에 따르면 이 모드에서 음성은 폰을 떠나지 않습니다."
          },
          {
            "q": "집 밖에서 내 서버에 접속할 수 있나요?",
            "a": "원격 접속 가이드는 Tailscale, Cloudflare 터널, ngrok을 들고 Tailscale을 권장합니다. 공개 터널은 게이트웨이를 누구나 접근할 수 있게 하므로 가이드는 필수 페어링을 켜라고 안내합니다."
          },
          {
            "q": "키보드는 왜 전체 접근을 요구하나요?",
            "a": "개인정보 처리방침에 따르면 키보드가 My server 또는 Diction Cloud 모드에서 음성을 보내고 앱과 설정을 공유하기 위해 네트워크가 필요하므로 iOS가 요구합니다. 키로 입력한 내용은 어디로도 전송되지 않는다고 설명합니다."
          },
          {
            "q": "서버는 어떻게 업데이트하나요?",
            "a": "README는 `docker compose pull && docker compose up -d`를 안내하며, 페어링된 폰은 그대로 유지된다고 설명합니다."
          },
          {
            "q": "Diction 뒤에는 누가 있나요?",
            "a": "개인정보 처리방침에 따르면 영국에 거주하는 개인의 상호인 Diction Labs입니다. 이용 약관은 잉글랜드와 웨일스 법이 적용된다고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Diction은 직접 운영하는 음성 서버에 iPhone 키보드를 연결하는 새롭고 무료인 방법으로, MIT 라이선스 서버, CPU만으로 동작하는 기본값, 명확한 설치 단계를 갖추고 있습니다. 다만 셀프 호스팅이 덮는 것은 음성입니다. 서버에 AI 모델이 없으면 Writing Tools용 텍스트는 Diction Cloud와 AI 제공업체로 갈 수 있고, 기본 페어링 모드는 키 없는 요청을 받으며, iPhone 앱의 소스는 찾지 못했습니다. 이미 Docker를 운영하고 페어링을 required로 설정하며 자체 AI 모델을 연결할 iPhone 사용자에게 맞습니다. 모든 것을 자기 하드웨어에 두어야 한다면 각 설정을 확인한 뒤에 의존하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Diction 셀프 호스팅 페이지](https://diction.one/self-hosted) — 설치 개요, 2026년 12월 25일 확인",
          "[GitHub: DictionLabs/Diction](https://github.com/DictionLabs/Diction) — README, 문서, 라이선스, 릴리스, 2026년 12월 25일 확인",
          "[개인정보 처리방침](https://diction.one/privacy) — 모드, 데이터 흐름, 운영 주체, 2026년 11월 갱신",
          "[이용 약관](https://diction.one/terms) — 준거법, 2026년 10월 갱신",
          "[App Store의 Diction](https://apps.apple.com/kr/app/id6759807364) — 18.1 버전, 설명, 가격"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[FUTO Voice Input](/ko/power-local-llm/futo-voice-input-review) — Android 폰용 음성 입력, 개발사에 따르면 기기 안에서 처리.",
          "[VoiceTypr](/ko/power-local-llm/voicetypr-review) — 로컬 모델을 쓰는 Mac·Windows용 받아쓰기.",
          "[faster-whisper](/ko/power-local-llm/faster-whisper-review) — 개발자용 Whisper 엔진.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
