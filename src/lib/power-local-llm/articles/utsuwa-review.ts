// Utsuwa Review: open-source AI companion with a 3D VRM avatar, voice and memory (browser, Windows, macOS, Linux; hybrid)
// Slug: utsuwa-review
// Companion to: airi-review, open-llm-vtuber-review, sillytavern-review (companion and roleplay tools in the directory)
// Facts verified 2026-12-24 against utsuwa.ai (home, download, privacy policy and terms of use, both effective 2026-07-03), docs.utsuwa.ai (index), github.com/JuiceBoxxGames/utsuwa
// (README, LICENSE AGPL-3.0, SECURITY.md, GitHub API: not archived, last push 2026-12-21) and GitHub release v0.24.0 (2026-12-18).
// Maker: Juice Boxx Games LLC, "a limited liability company formed in Ohio, USA" (privacy policy and terms; governing law Ohio) -> HQ flag US, source = terms page.
// Statements about price, privacy, locality and age limit are the maker's and are attributed to it in every locale. Not hands-on tested, no network capture. No maker outreach.
// Stale-project warning is OFF (last update 2026-12-21). Platform roundups (step 4b): N/A, no iOS or Android app is listed.
// ja uses the maker's Japanese site, app and docs links (verified html lang="ja" 2026-12-24); ko notes that the interface has no Korean (README: English, Japanese, Russian).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/utsuwa-review-hero-en.webp",
    "title": "Utsuwa Review: A 3D AI Companion That Can Run Offline",
    "seoTitle": "Utsuwa AI Review: 3D Companion That Can Run Offline",
    "intro": "Utsuwa is an open-source AI companion app that, according to its maker Juice Boxx Games LLC, gives a language model a 3D VRM avatar, a spoken voice and a memory. It runs in a browser or as a beta desktop app for macOS, Windows and Linux. This review covers what the maker documents, where your data goes depending on the providers you connect, and what stays unverified.",
    "metaDescription": "Utsuwa review: free AGPL-3.0 3D AI companion that can run offline with Ollama or LM Studio, per its maker. Setup steps, RAM guidance and privacy.",
    "twitterDescription": "Utsuwa review: open-source AI companion with a 3D VRM avatar, voice and memory. Cloud or on-device providers, per the maker.",
    "audience": "Hobbyists who want an open-source AI companion with a 3D avatar and voice, who are comfortable choosing and configuring their own model providers, and who are adults aged 18 or over, as the maker’s terms require.",
    "readTime": "7 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Utsuwa review",
    "targetKeywords": [
      "utsuwa review",
      "utsuwa ai companion",
      "open source ai companion",
      "vrm ai companion",
      "ai companion ollama",
      "utsuwa download"
    ],
    "current_models_mentioned": [],
    "leadAnswerBlock": "**Utsuwa is a 3D AI companion that, according to its maker, can run fully offline, with a model in Ollama or LM Studio, local speech and local transcription.** It is free and open source (AGPL-3.0), in a browser or as a beta desktop app for macOS, Windows and Linux. With cloud providers, your chats go to them.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Utsuwa worth trying as an open-source AI companion with a 3D avatar?",
        "answer": "Yes, for a trial: per the maker it can run fully offline with on-device providers. It is worth a trial if you want a customizable companion with an avatar and a voice and are happy to bring your own model provider. The maker labels the software beta and the desktop builds unsigned, and the privacy picture depends on the providers you connect.",
        "bullets": [
          "Start in the browser at app.utsuwa.ai, or install the desktop beta from GitHub Releases; the maker says the desktop builds are unsigned, so your operating system will warn you on first launch.",
          "Privacy depends on your setup: per the maker, desktop requests go straight to the provider you choose, and a setup with an on-device model, speech and transcription keeps everything on your device.",
          "The maker states the app is for adults aged 18 and over and describes optional dating-sim style relationship mechanics."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Utsuwa",
        "anchor": "get-it"
      },
      {
        "label": "Set Up Utsuwa With a Local Model",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Utsuwa Is",
        "anchor": "what-is-utsuwa"
      },
      {
        "label": "Providers and Voice",
        "anchor": "providers"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Price and Licence",
        "anchor": "pricing"
      },
      {
        "label": "Privacy and Open Questions",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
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
            "text": "Utsuwa is an open-source AI companion that, according to its maker, gives a language model a 3D VRM avatar, a spoken voice and persistent memory, in a browser or as a beta desktop app."
          },
          {
            "type": "plain-terms",
            "text": "You open Utsuwa in a browser or install the desktop beta, connect a model provider of your choice, and talk to an animated character that, per the maker, remembers you. Whether the model runs on your device or in the cloud depends on the provider you connect."
          }
        ],
        "items": [
          "Price and licence: free and open source, according to the maker; the repository is under AGPL-3.0.",
          "Where the AI runs, per the maker: you bring the providers. Cloud options include OpenAI, Anthropic, Google, xAI and DeepSeek; on-device options include Ollama, LM Studio, a Whisper server and local text-to-speech, and the README describes a fully offline setup.",
          "Platforms: a browser version at app.utsuwa.ai plus desktop builds for macOS, Windows and Linux; the maker labels the desktop app beta and unsigned.",
          "Features per the README: VRM avatars, voice input and output, lip sync, a relationship system with dating-sim style stages, semantic memory, photo mode, MCP tools and a desktop overlay.",
          "Maker: Juice Boxx Games LLC, which its privacy policy and terms describe as a limited liability company formed in Ohio, USA. Per its terms the app is for adults aged 18 and over.",
          "Activity: version 0.24.0 was published on 18 December 2026 and the last change on GitHub is dated 21 December 2026, so no stale-project warning applies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Voice input, speech output and photos can send audio, text or images to the cloud providers you connect, and the app is built around personal, sometimes romantic conversations. Check consent and workplace rules before recording other people, and remember that your chosen provider may process what you say. This is general information, not legal advice."
          },
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Utsuwa. This review rests on the project’s repository, documentation, website and legal pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Utsuwa",
        "content": [
          "**Utsuwa can be opened in a browser or installed as a desktop app from GitHub Releases; the maker labels the desktop app beta.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[utsuwa.ai](https://www.utsuwa.ai)"
          },
          {
            "Item": "Browser version",
            "Link": "[app.utsuwa.ai](https://app.utsuwa.ai)"
          },
          {
            "Item": "Desktop downloads (GitHub releases)",
            "Link": "[Utsuwa releases](https://github.com/JuiceBoxxGames/utsuwa/releases/latest)"
          },
          {
            "Item": "Source code",
            "Link": "[JuiceBoxxGames/utsuwa](https://github.com/JuiceBoxxGames/utsuwa)"
          },
          {
            "Item": "Documentation",
            "Link": "[docs.utsuwa.ai](https://docs.utsuwa.ai)"
          }
        ],
        "note": "The download page lists a universal .dmg for macOS (Apple silicon and Intel), an x64 .exe installer for Windows 10 and 11, and .AppImage, .deb and .rpm packages for Linux. The README says the beta builds are unsigned, so your operating system will warn you on first launch; its install notes explain how to proceed. Check the source of any installer before you run it."
      },
      "setup": {
        "id": "setup",
        "title": "Set Up Utsuwa With a Local Model",
        "content": [
          "**These steps follow the project’s local LLM guide.**"
        ],
        "numberedItems": [
          {
            "title": "Choose app or browser",
            "whyItMatters": "Install the desktop beta from GitHub Releases, or open app.utsuwa.ai."
          },
          {
            "title": "Run a model",
            "whyItMatters": "Start Ollama with `ollama serve` and `ollama pull llama3.2`, or start the server in LM Studio."
          },
          {
            "title": "Allow the web app",
            "whyItMatters": "In the browser version, start Ollama with `OLLAMA_ORIGINS=https://app.utsuwa.ai`. The current desktop app needs no origin setting."
          },
          {
            "title": "Select the model",
            "whyItMatters": "In Settings, open LLM Model, enable Chat, pick Ollama or LM Studio and choose a model."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware Requirements",
        "content": [
          "**The maker’s guide lists RAM figures for suggested models.**"
        ],
        "items": [
          "Llama 3.2 3B (about 2 GB) and Phi-3 3.8B: 8 GB of RAM.",
          "Llama 3.1 8B and Mistral 7B: 16 GB of RAM.",
          "Local speech and transcription servers need resources of their own."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Utsuwa"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Utsuwa": "0.24.0 (18 December 2026)"
          },
          {
            "Attribute": "Latest change",
            "Utsuwa": "21 December 2026 (GitHub)"
          },
          {
            "Attribute": "Licence",
            "Utsuwa": "AGPL-3.0"
          },
          {
            "Attribute": "Price",
            "Utsuwa": "Free, per the maker"
          },
          {
            "Attribute": "Platforms",
            "Utsuwa": "Browser, macOS, Windows 10/11, Linux"
          },
          {
            "Attribute": "Where the AI runs",
            "Utsuwa": "Your chosen providers, per the maker"
          },
          {
            "Attribute": "Works offline",
            "Utsuwa": "With on-device providers, per the maker"
          },
          {
            "Attribute": "Avatar",
            "Utsuwa": "3D VRM models; Live2D listed as planned"
          },
          {
            "Attribute": "MCP tools",
            "Utsuwa": "Yes, per the README"
          },
          {
            "Attribute": "Status",
            "Utsuwa": "Beta, per the README"
          },
          {
            "Attribute": "Audience",
            "Utsuwa": "Adults aged 18+, per the terms"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-utsuwa",
        "title": "What Utsuwa Is",
        "content": [
          "**Utsuwa is an AI companion app: a language model with a 3D VRM avatar, a voice and a memory that persists between chats.** The README says the name means “vessel” in Japanese, a container for AI to inhabit visually. The terms of use describe it as software that renders an animated character and connects it to AI models, built for companionship, creativity and fun.",
          "The README lists the features: VRM avatars with an orbit camera, speech bubbles that follow the avatar’s head, lip sync driven by the speech audio, mood expressions, touch reactions, a photo mode with poses and filters, an AR mode on WebXR-capable devices, custom animations and reminders the companion can set for itself. Showing the companion pictures works with vision-capable models.",
          "On top of the chat sits what the README calls a companion system: relationship tracking along several axes (affection, trust, intimacy, comfort and respect), eight relationship stages from Stranger to Soulmate, a mood that changes over time and visual-novel style events. The README calls these dating-sim inspired mechanics optional.",
          "Memory: according to the README, facts are indexed with vector embeddings so the companion can find memories by meaning, and the embeddings run on your device through Transformers.js without API calls. The privacy policy adds that the embedding model is downloaded once from Hugging Face, and the README says conversations and memories are stored on your device in IndexedDB.",
          "The desktop beta adds a transparent overlay that keeps the companion on top of other windows, global hotkeys including push-to-talk, several companion profiles with separate chats and memories, and local backups. The interface comes in English, Japanese and Russian, per the README.",
          "GitHub shows the repository was created in January 2026, with releases from version 0.2.0 on 27 January 2026 to version 0.24.0 on 18 December 2026. The README warns that the app is in beta and asks users to save their data often, because early versions may not keep older save files compatible."
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Providers and Voice",
        "content": [
          "**Utsuwa ships no model of its own: per its terms you connect a provider with your own API key or run a model on your own hardware, and the maker lists both cloud and on-device options.**"
        ],
        "items": [
          "Chat: OpenAI, Anthropic, Google Gemini, xAI and DeepSeek in the cloud; Ollama and LM Studio on your machine; and any OpenAI-compatible endpoint such as OpenRouter, Together or vLLM. An API key is optional for keyless local servers, per the README.",
          "Speech output: ElevenLabs, OpenAI, Fish Audio and Lokutor as cloud services; voices from OpenAI-compatible servers such as Kokoro-FastAPI; and OmniVoice, which the README describes as a text-to-speech model that runs on your own GPU or CPU.",
          "Voice input: a Whisper server (Speaches, faster-whisper-server or whisper.cpp), Groq or OpenAI Whisper, or the browser’s Web Speech API.",
          "Pictures: vision-capable models, cloud or on-device, can look at photos you attach, and a separate vision model can describe images for a text-only chat model.",
          "Tools: MCP servers over HTTP or stdio, for example Home Assistant or web search through SearXNG; the security notes say the app asks before each tool call by default.",
          "Hardware: the maker gives RAM guidance for suggested local models; see Hardware Requirements."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "content": [
          "**The README describes these uses.**"
        ],
        "items": [
          "Talk to the avatar by text or push-to-talk and hear spoken replies.",
          "Attach a photo for a vision-capable model to look at.",
          "Connect an MCP server, such as Home Assistant or SearXNG web search."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**From the project’s troubleshooting and local LLM guides.**"
        ],
        "items": [
          "Empty model list in the browser version: Ollama refuses the origin; set OLLAMA_ORIGINS and restart it.",
          "Still empty, mostly on Windows: try http://127.0.0.1:11434 instead of localhost.",
          "Mic button silent in the desktop app: it needs a local speech-to-text server or a Groq or OpenAI key.",
          "Not exporting save files: the app is beta and early versions may not stay compatible."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Price and Licence",
        "content": [
          "**Utsuwa is free and open source, according to the maker, and its code is under the GNU AGPL-3.0.**",
          "The home page says “Free and open source for macOS, Windows, Linux and the web”, and the repository’s LICENSE file is the GNU Affero General Public License version 3. The pages PromptQuorum read mention no paid plan or subscription for the app itself. Costs can still arise from the providers you connect: cloud model, speech and transcription services bill under their own terms, and an on-device setup needs hardware that can run the models.",
          "AGPL-3.0 is a copyleft licence, so read the LICENSE file before building on the code or running a modified version as a service. The terms of use say the software is provided “as is” and limit the maker’s liability, and they say avatar models and other assets you import stay yours under the licences they came with."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Open Questions",
        "content": [
          "**The maker says Utsuwa has no accounts, no analytics and no ads, and that conversations, memories, settings and API keys are stored on your device.** According to its privacy policy (effective 3 July 2026), what happens to a message afterwards depends on the provider you chose. What to weigh:"
        ],
        "items": [
          "Desktop app: per the privacy policy, messages go from your device directly to your provider and do not pass through the maker’s servers.",
          "Browser version: per the privacy policy, requests to cloud providers may be relayed through the maker’s servers; it says it does not store messages or API keys and does not write conversation content to its logs. The security notes add a limit of 240 requests a minute per IP address on the hosted version.",
          "On-device providers: with Ollama, LM Studio or a local Whisper server, the policy says conversations never leave your machine or local network.",
          "Voice: per the policy, microphone audio goes directly to the speech provider you configure, and the maker says it does not receive or store it.",
          "Third parties named in the policy: your AI providers, Cloudflare for hosting, GitHub for source, releases and update checks, and Hugging Face for the one-time download of the embedding model.",
          "Backups: per the policy, desktop local backups are encrypted with a key kept on the same computer, and deleting a companion does not delete its backups.",
          "Age and content: the terms require users to be at least 18 and say Utsuwa is not a person or a professional; its output is not medical, mental-health, legal or financial advice and can be inaccurate or fictional."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Utsuwa vs. Alternatives",
        "content": [
          "These companion and roleplay tools from the directory are the natural comparison. Utsuwa centres on a 3D VRM avatar with voice and a relationship system; the others differ in focus."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price model and licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Utsuwa",
            "Platforms": "Browser, Windows, macOS, Linux",
            "Price model and licence": "Free per the maker, AGPL-3.0",
            "Key difference": "3D VRM avatar, relationship system"
          },
          {
            "App": "[AIRI](/power-local-llm/airi-review)",
            "Platforms": "Browser, Windows, macOS, Linux",
            "Price model and licence": "Freemium per the maker, MIT",
            "Key difference": "Voice chat, Live2D and VRM, game links"
          },
          {
            "App": "[Open-LLM-VTuber](/power-local-llm/open-llm-vtuber-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price model and licence": "Free per the maker, MIT",
            "Key difference": "Voice chat with a Live2D avatar"
          },
          {
            "App": "[SillyTavern](/local-llms/sillytavern-review)",
            "Platforms": "Browser, Windows, macOS, Linux",
            "Price model and licence": "Free per the maker, AGPL-3.0",
            "Key difference": "Character-chat frontend with lorebooks"
          }
        ],
        "note": "Features and prices change; check each project before deciding."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Who makes Utsuwa?",
            "a": "Juice Boxx Games LLC, which the privacy policy and terms describe as a limited liability company formed in Ohio, USA. The terms set Ohio law and Ohio courts. The code lives in the JuiceBoxxGames/utsuwa repository on GitHub, whose homepage field points to utsuwa.ai."
          },
          {
            "q": "Does Utsuwa run on my own device?",
            "a": "The app itself runs in your browser or on your desktop. According to the maker, the AI models come from providers you connect: cloud services such as OpenAI or Anthropic, or on-device options such as Ollama and LM Studio, and the README describes a fully offline setup with an on-device model, speech and transcription."
          },
          {
            "q": "Is Utsuwa free?",
            "a": "According to the maker, yes: the home page says it is free and open source, and the code is under AGPL-3.0. The pages PromptQuorum read mention no paid plan, but the model, speech and transcription providers you connect may charge under their own terms."
          },
          {
            "q": "Which platforms does Utsuwa support?",
            "a": "A browser version at app.utsuwa.ai and desktop builds for macOS, Windows 10 and 11, and Linux, per the download page. The maker labels the desktop app beta and unsigned. No iPhone or Android app is listed."
          },
          {
            "q": "Is there an official Utsuwa cryptocurrency?",
            "a": "No. The README and the terms of use say Utsuwa has no cryptocurrency, token, NFT or blockchain project, and that anyone claiming otherwise is not affiliated with the project."
          },
          {
            "q": "Does Utsuwa send my chats anywhere?",
            "a": "Per the privacy policy, desktop messages go directly to the provider you choose, browser-version requests to cloud providers may pass through the maker’s servers without being stored, and with on-device providers conversations stay on your machine or local network."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Utsuwa looks like a reasonable open-source companion to trial if you want a 3D VRM avatar with voice and memory, you are an adult, and you are happy to connect your own model providers, cloud or on-device, in the browser or the desktop beta.",
          "The reservations: the maker calls the software beta and the desktop builds unsigned, and the privacy picture depends on the providers you connect. If you need a mobile app or Live2D avatars today, compare the alternatives above."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Utsuwa website](https://www.utsuwa.ai) — product description, platforms, price and licence statement.",
          "[Download page](https://www.utsuwa.ai/download) — desktop builds and version.",
          "[Privacy policy](https://www.utsuwa.ai/privacy) — data flow, voice, backups, third parties, entity, effective 3 July 2026.",
          "[Terms of use](https://www.utsuwa.ai/terms) — age limit, disclaimers, governing law, effective 3 July 2026.",
          "[Utsuwa documentation](https://docs.utsuwa.ai) — guides for on-device chat, speech and transcription setups.",
          "[Utsuwa on GitHub](https://github.com/JuiceBoxxGames/utsuwa) — source, README, roadmap, AGPL-3.0 LICENSE and security notes.",
          "[Release v0.24.0](https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0) — release files and notes of 18 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AIRI Review](/power-local-llm/airi-review) — an open-source companion with voice chat and Live2D or VRM characters.",
          "[Open-LLM-VTuber Review](/power-local-llm/open-llm-vtuber-review) — a self-hosted voice chat companion with a Live2D avatar.",
          "[SillyTavern Review](/local-llms/sillytavern-review) — a character-chat frontend with lorebooks.",
          "[The Complete Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "can run fully offline",
      "fact": "The README says the whole stack can run offline with a local LLM (Ollama or LM Studio), local TTS and local Whisper speech-to-text.",
      "sourceUrl": "https://github.com/JuiceBoxxGames/utsuwa",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://www.utsuwa.ai/"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/utsuwa-review-hero-de.webp",
    "title": "Utsuwa AI Review: 3D-Companion, der auch offline läuft",
    "seoTitle": "Utsuwa AI Review: 3D-Companion, der auch offline läuft",
    "intro": "Utsuwa ist eine quelloffene KI-Begleiter-App, die laut ihrem Entwickler Juice Boxx Games LLC einem Sprachmodell einen 3D-VRM-Avatar, eine gesprochene Stimme und ein Gedächtnis gibt. Sie läuft im Browser oder als Desktop-Beta für macOS, Windows und Linux. Diese Rezension zeigt, was der Entwickler dokumentiert, wohin Ihre Daten je nach angebundenem Anbieter gehen und was ungeprüft bleibt.",
    "metaDescription": "Utsuwa Review: freier 3D-KI-Companion (AGPL-3.0), laut Entwickler offline mit Ollama oder LM Studio. Einrichtung, RAM-Richtwerte, Datenschutz.",
    "twitterDescription": "Utsuwa Rezension: quelloffener KI-Begleiter mit 3D-VRM-Avatar, Stimme und Gedächtnis. Cloud- oder On-Device-Anbieter, laut Entwickler.",
    "audience": "Hobbyanwender, die einen quelloffenen KI-Begleiter mit 3D-Avatar und Stimme suchen, ihre Modellanbieter gern selbst auswählen und einrichten und volljährig sind, wie es die Nutzungsbedingungen des Entwicklers verlangen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Utsuwa review",
    "targetKeywords": [
      "utsuwa rezension",
      "utsuwa ki begleiter",
      "open source ki begleiter",
      "vrm ki begleiter",
      "ki begleiter ollama",
      "utsuwa download"
    ],
    "current_models_mentioned": [],
    "leadAnswerBlock": "**Utsuwa ist ein 3D-KI-Companion, der laut dem Entwickler vollständig offline laufen kann: mit einem Modell in Ollama oder LM Studio, lokaler Sprachausgabe und lokaler Transkription.** Er ist kostenlos und quelloffen (AGPL-3.0), im Browser oder als Beta-Desktop-App für macOS, Windows und Linux. Mit Cloud-Anbietern gehen Ihre Chats an diese.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Utsuwa als quelloffener KI-Begleiter mit 3D-Avatar?",
        "answer": "Ja, für einen Versuch: Laut Entwickler läuft er mit lokalen Anbietern vollständig offline. Ein Test lohnt sich, wenn Sie einen anpassbaren Begleiter mit Avatar und Stimme möchten und Ihren eigenen Modellanbieter mitbringen. Der Entwickler bezeichnet die Software als Beta und die Desktop-Builds als unsigniert, und der Datenschutz hängt von den angebundenen Anbietern ab.",
        "bullets": [
          "Starten Sie im Browser unter app.utsuwa.ai oder installieren Sie die Desktop-Beta von GitHub Releases; laut Entwickler sind die Desktop-Builds unsigniert, daher warnt Ihr Betriebssystem beim ersten Start.",
          "Der Datenschutz hängt von Ihrer Einrichtung ab: Laut Entwickler gehen Anfragen der Desktop-App direkt an den gewählten Anbieter, und mit einem Modell, Sprachausgabe und Transkription auf dem Gerät bleibt alles auf Ihrem Gerät.",
          "Der Entwickler nennt die App ausdrücklich für Erwachsene ab 18 Jahren und beschreibt optionale Beziehungsmechaniken im Stil von Dating-Simulationen."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Utsuwa herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Utsuwa mit lokalem Modell einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Utsuwa ist",
        "anchor": "what-is-utsuwa"
      },
      {
        "label": "Anbieter und Stimme",
        "anchor": "providers"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "pricing"
      },
      {
        "label": "Datenschutz und offene Fragen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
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
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Utsuwa ist ein quelloffener KI-Begleiter, der laut Entwickler einem Sprachmodell einen 3D-VRM-Avatar, eine gesprochene Stimme und ein dauerhaftes Gedächtnis gibt, im Browser oder als Desktop-Beta."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen Utsuwa im Browser oder installieren die Desktop-Beta, binden einen Modellanbieter Ihrer Wahl an und sprechen mit einer animierten Figur, die sich laut Entwickler an Sie erinnert. Ob das Modell auf Ihrem Gerät oder in der Cloud läuft, hängt vom angebundenen Anbieter ab."
          }
        ],
        "items": [
          "Preis und Lizenz: laut Entwickler kostenlos und quelloffen; das Repository steht unter AGPL-3.0.",
          "Wo die KI läuft, laut Entwickler: Sie bringen die Anbieter mit. Cloud-Optionen sind unter anderem OpenAI, Anthropic, Google, xAI und DeepSeek; Optionen auf dem Gerät sind unter anderem Ollama, LM Studio, ein Whisper-Server und lokale Sprachausgabe, und das README beschreibt eine vollständig offline laufende Einrichtung.",
          "Plattformen: eine Browser-Version unter app.utsuwa.ai sowie Desktop-Builds für macOS, Windows und Linux; der Entwickler bezeichnet die Desktop-App als Beta und unsigniert.",
          "Funktionen laut README: VRM-Avatare, Spracheingabe und -ausgabe, Lippensynchronisation, ein Beziehungssystem mit Stufen im Stil von Dating-Simulationen, semantisches Gedächtnis, Fotomodus, MCP-Werkzeuge und ein Desktop-Overlay.",
          "Entwickler: Juice Boxx Games LLC, laut Datenschutzerklärung und Nutzungsbedingungen eine in Ohio, USA, gegründete Gesellschaft mit beschränkter Haftung (LLC). Laut den Bedingungen ist die App für Erwachsene ab 18 Jahren.",
          "Aktivität: Version 0.24.0 erschien am 18. Dezember 2026, und die letzte Änderung auf GitHub stammt vom 21. Dezember 2026; eine Warnung vor einem veralteten Projekt gilt daher nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Spracheingabe, Sprachausgabe und Fotos können Audio, Text oder Bilder an die angebundenen Cloud-Anbieter senden, und die App ist auf persönliche, teils romantische Gespräche ausgelegt. Klären Sie Einwilligung und Regeln am Arbeitsplatz, bevor Sie andere Personen aufnehmen, und bedenken Sie, dass Ihr gewählter Anbieter verarbeiten kann, was Sie sagen. Dies sind allgemeine Informationen, keine Rechtsberatung."
          },
          {
            "type": "note",
            "text": "PromptQuorum hat Utsuwa nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation, Website und Rechtstexte des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Utsuwa herunterladen",
        "content": [
          "**Utsuwa lässt sich im Browser öffnen oder als Desktop-App von GitHub Releases installieren; der Entwickler bezeichnet die Desktop-App als Beta.**"
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[utsuwa.ai](https://www.utsuwa.ai)"
          },
          {
            "Eintrag": "Browser-Version",
            "Link": "[app.utsuwa.ai](https://app.utsuwa.ai)"
          },
          {
            "Eintrag": "Desktop-Downloads (GitHub Releases)",
            "Link": "[Utsuwa-Releases](https://github.com/JuiceBoxxGames/utsuwa/releases/latest)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[JuiceBoxxGames/utsuwa](https://github.com/JuiceBoxxGames/utsuwa)"
          },
          {
            "Eintrag": "Dokumentation",
            "Link": "[docs.utsuwa.ai](https://docs.utsuwa.ai)"
          }
        ],
        "note": "Die Download-Seite nennt ein universelles .dmg für macOS (Apple Silicon und Intel), ein x64-.exe-Installationsprogramm für Windows 10 und 11 sowie .AppImage-, .deb- und .rpm-Pakete für Linux. Laut README sind die Beta-Builds unsigniert, daher warnt Ihr Betriebssystem beim ersten Start; die Installationshinweise dort erklären das weitere Vorgehen. Prüfen Sie die Quelle jedes Installationsprogramms, bevor Sie es ausführen."
      },
      "setup": {
        "id": "setup",
        "title": "Utsuwa mit lokalem Modell einrichten",
        "content": [
          "**Die Schritte folgen der Anleitung des Projekts für lokale LLMs.**"
        ],
        "numberedItems": [
          {
            "title": "App oder Browser wählen",
            "whyItMatters": "Die Desktop-Beta aus den GitHub-Releases installieren oder app.utsuwa.ai öffnen."
          },
          {
            "title": "Modell starten",
            "whyItMatters": "Ollama mit `ollama serve` starten und `ollama pull llama3.2` ausführen, oder den Server in LM Studio starten."
          },
          {
            "title": "Web-App freigeben",
            "whyItMatters": "In der Browser-Version Ollama mit `OLLAMA_ORIGINS=https://app.utsuwa.ai` starten. Die aktuelle Desktop-App braucht keine Origin-Einstellung."
          },
          {
            "title": "Modell auswählen",
            "whyItMatters": "In den Einstellungen LLM Model öffnen, Chat aktivieren, Ollama oder LM Studio wählen und ein Modell auswählen."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Die Anleitung des Entwicklers nennt RAM-Werte für vorgeschlagene Modelle.**"
        ],
        "items": [
          "Llama 3.2 3B (etwa 2 GB) und Phi-3 3.8B: 8 GB RAM.",
          "Llama 3.1 8B und Mistral 7B: 16 GB RAM.",
          "Lokale Sprach- und Transkriptionsserver brauchen zusätzliche Ressourcen."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Utsuwa"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Utsuwa": "0.24.0 (18. Dezember 2026)"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Utsuwa": "21. Dezember 2026 (letzte Änderung auf GitHub)"
          },
          {
            "Merkmal": "Lizenz",
            "Utsuwa": "AGPL-3.0"
          },
          {
            "Merkmal": "Preis",
            "Utsuwa": "Kostenlos, laut Entwickler"
          },
          {
            "Merkmal": "Plattformen",
            "Utsuwa": "Browser, macOS, Windows 10/11, Linux"
          },
          {
            "Merkmal": "Wo die KI läuft",
            "Utsuwa": "Bei Ihren Anbietern, laut Entwickler"
          },
          {
            "Merkmal": "Offline nutzbar",
            "Utsuwa": "Mit Anbietern auf dem Gerät, laut Entwickler"
          },
          {
            "Merkmal": "Avatar",
            "Utsuwa": "3D-VRM-Modelle; Live2D als geplant geführt"
          },
          {
            "Merkmal": "MCP-Werkzeuge",
            "Utsuwa": "Ja, laut README"
          },
          {
            "Merkmal": "Status",
            "Utsuwa": "Beta, laut README"
          },
          {
            "Merkmal": "Zielgruppe",
            "Utsuwa": "Erwachsene ab 18, laut Bedingungen"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-utsuwa",
        "title": "Was Utsuwa ist",
        "content": [
          "**Utsuwa ist eine KI-Begleiter-App: ein Sprachmodell mit 3D-VRM-Avatar, Stimme und einem Gedächtnis, das zwischen den Chats erhalten bleibt.** Laut README bedeutet der Name auf Japanisch „Gefäß“, ein Behälter, in dem eine KI sichtbar Gestalt annimmt. Die Nutzungsbedingungen beschreiben Utsuwa als Software, die eine animierte Figur darstellt und mit KI-Modellen verbindet, gedacht für Gesellschaft, Kreativität und Spaß.",
          "Das README führt die Funktionen auf: VRM-Avatare mit Orbit-Kamera, Sprechblasen, die dem Kopf des Avatars folgen, Lippensynchronisation anhand der Sprachausgabe, Stimmungsausdrücke, Berührungsreaktionen, einen Fotomodus mit Posen und Filtern, einen AR-Modus auf WebXR-fähigen Geräten, eigene Animationen und Erinnerungen, die der Begleiter sich selbst setzen kann. Bilder zu zeigen funktioniert mit Modellen, die Bilder verstehen.",
          "Über dem Chat liegt, was das README ein Companion-System nennt: Beziehungsverfolgung entlang mehrerer Achsen (Zuneigung, Vertrauen, Intimität, Geborgenheit und Respekt), acht Beziehungsstufen von „Fremde(r)“ bis „Seelenverwandte(r)“, eine Stimmung, die sich mit der Zeit ändert, und Ereignisse im Stil von Visual Novels. Das README nennt diese von Dating-Simulationen inspirierten Mechaniken optional.",
          "Gedächtnis: Laut README werden Fakten mit Vektor-Einbettungen indexiert, sodass der Begleiter Erinnerungen nach Bedeutung findet, und die Einbettungen laufen über Transformers.js auf Ihrem Gerät ohne API-Aufrufe. Die Datenschutzerklärung ergänzt, dass das Einbettungsmodell einmalig von Hugging Face geladen wird, und laut README liegen Gespräche und Erinnerungen in IndexedDB auf Ihrem Gerät.",
          "Die Desktop-Beta ergänzt ein transparentes Overlay, das den Begleiter über anderen Fenstern hält, globale Tastenkürzel einschließlich Push-to-talk, mehrere Begleiter-Profile mit getrennten Chats und Erinnerungen sowie lokale Backups. Die Oberfläche gibt es laut README auf Englisch, Japanisch und Russisch.",
          "GitHub zeigt, dass das Repository im Januar 2026 angelegt wurde, mit Veröffentlichungen von Version 0.2.0 am 27. Januar 2026 bis Version 0.24.0 am 18. Dezember 2026. Das README warnt, dass die App in der Beta ist, und bittet, Daten oft zu sichern, weil frühe Versionen ältere Speicherstände eventuell nicht übernehmen."
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Anbieter und Stimme",
        "content": [
          "**Utsuwa bringt kein eigenes Modell mit: Laut Nutzungsbedingungen binden Sie einen Anbieter mit eigenem API-Schlüssel an oder betreiben ein Modell auf eigener Hardware, und der Entwickler nennt sowohl Cloud- als auch On-Device-Optionen.**"
        ],
        "items": [
          "Chat: OpenAI, Anthropic, Google Gemini, xAI und DeepSeek in der Cloud; Ollama und LM Studio auf Ihrem Rechner; dazu jeder OpenAI-kompatible Endpunkt wie OpenRouter, Together oder vLLM. Für schlüssellose lokale Server ist der API-Schlüssel laut README optional.",
          "Sprachausgabe: ElevenLabs, OpenAI, Fish Audio und Lokutor als Cloud-Dienste; Stimmen von OpenAI-kompatiblen Servern wie Kokoro-FastAPI; und OmniVoice, das laut README ein Text-to-Speech-Modell ist, das auf Ihrer eigenen GPU oder CPU läuft.",
          "Spracheingabe: ein Whisper-Server (Speaches, faster-whisper-server oder whisper.cpp), Groq oder OpenAI Whisper oder die Web Speech API des Browsers.",
          "Bilder: Modelle, die Bilder verstehen, in der Cloud oder auf dem Gerät, können angehängte Fotos ansehen, und ein separates Bildmodell kann Bilder für ein reines Textmodell beschreiben.",
          "Werkzeuge: MCP-Server über HTTP oder stdio, zum Beispiel Home Assistant oder Websuche über SearXNG; laut Sicherheitshinweisen fragt die App standardmäßig vor jedem Werkzeugaufruf nach.",
          "Hardware: Der Entwickler nennt RAM-Richtwerte für vorgeschlagene lokale Modelle; siehe Hardware-Anforderungen."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Das README beschreibt diese Nutzungen.**"
        ],
        "items": [
          "Per Text oder Push-to-talk mit dem Avatar sprechen und gesprochene Antworten hören.",
          "Ein Foto anhängen, das sich ein bildfähiges Modell ansieht.",
          "Einen MCP-Server anbinden, etwa Home Assistant oder die Websuche über SearXNG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Aus den Anleitungen zur Fehlersuche und zu lokalen LLMs.**"
        ],
        "items": [
          "Leere Modellliste in der Browser-Version: Ollama lehnt die Origin ab; OLLAMA_ORIGINS setzen und neu starten.",
          "Liste bleibt leer, meist unter Windows: http://127.0.0.1:11434 statt localhost versuchen.",
          "Mikrofontaste in der Desktop-App ohne Wirkung: Nötig ist ein lokaler Spracherkennungsserver oder ein Groq- bzw. OpenAI-Schlüssel.",
          "Spielstände nicht exportieren: Die App ist Beta, frühe Versionen bleiben nicht unbedingt kompatibel."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preis und Lizenz",
        "content": [
          "**Utsuwa ist laut Entwickler kostenlos und quelloffen, und der Code steht unter der GNU AGPL-3.0.**",
          "Die Startseite sagt „Free and open source for macOS, Windows, Linux and the web“, und die LICENSE-Datei des Repositorys ist die GNU Affero General Public License Version 3. Die von PromptQuorum gelesenen Seiten nennen keinen Bezahltarif und kein Abonnement für die App selbst. Kosten können trotzdem durch die angebundenen Anbieter entstehen: Cloud-Modelle sowie Sprach- und Transkriptionsdienste rechnen nach eigenen Bedingungen ab, und eine Einrichtung auf dem Gerät braucht Hardware, die die Modelle ausführen kann.",
          "Die AGPL-3.0 ist eine Copyleft-Lizenz; lesen Sie daher die LICENSE-Datei, bevor Sie auf dem Code aufbauen oder eine veränderte Version als Dienst betreiben. Die Nutzungsbedingungen besagen, dass die Software „as is“ bereitgestellt wird und die Haftung des Entwicklers begrenzt ist, und dass importierte Avatar-Modelle und andere Dateien Ihnen unter ihren jeweiligen Lizenzen verbleiben."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und offene Fragen",
        "content": [
          "**Der Entwickler sagt, Utsuwa habe keine Konten, keine Analyse und keine Werbung, und Gespräche, Erinnerungen, Einstellungen und API-Schlüssel lägen auf Ihrem Gerät.** Laut Datenschutzerklärung (gültig ab 3. Juli 2026) hängt es vom gewählten Anbieter ab, was danach mit einer Nachricht geschieht. Was Sie abwägen sollten:"
        ],
        "items": [
          "Desktop-App: Laut Datenschutzerklärung gehen Nachrichten von Ihrem Gerät direkt an Ihren Anbieter und laufen nicht über die Server des Entwicklers.",
          "Browser-Version: Laut Datenschutzerklärung können Anfragen an Cloud-Anbieter über die Server des Entwicklers weitergeleitet werden; er sagt, er speichere weder Nachrichten noch API-Schlüssel und schreibe keine Gesprächsinhalte in seine Protokolle. Die Sicherheitshinweise nennen zusätzlich ein Limit von 240 Anfragen pro Minute und IP-Adresse bei der gehosteten Version.",
          "Anbieter auf dem Gerät: Mit Ollama, LM Studio oder einem Whisper-Server auf Ihrem Rechner verlassen Gespräche laut Erklärung nie Ihren Rechner oder Ihr lokales Netzwerk.",
          "Stimme: Laut Erklärung geht Mikrofon-Audio direkt an den von Ihnen eingerichteten Sprachanbieter, und der Entwickler sagt, er empfange oder speichere es nicht.",
          "In der Erklärung genannte Dritte: Ihre KI-Anbieter, Cloudflare fürs Hosting, GitHub für Quellcode, Releases und Update-Prüfungen sowie Hugging Face für den einmaligen Download des Einbettungsmodells.",
          "Backups: Laut Erklärung sind lokale Desktop-Backups mit einem Schlüssel auf demselben Computer verschlüsselt, und das Löschen eines Begleiters löscht seine Backups nicht.",
          "Alter und Inhalte: Die Bedingungen verlangen ein Mindestalter von 18 Jahren und sagen, Utsuwa sei weder eine Person noch ein Profi; seine Ausgaben seien keine medizinische, psychologische, rechtliche oder finanzielle Beratung und könnten ungenau oder erfunden sein."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Utsuwa im Vergleich zu Alternativen",
        "content": [
          "Diese Begleiter- und Rollenspiel-Tools aus dem Verzeichnis sind der natürliche Vergleich. Utsuwa konzentriert sich auf einen 3D-VRM-Avatar mit Stimme und ein Beziehungssystem; die anderen setzen andere Schwerpunkte."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preismodell und Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "Utsuwa",
            "Plattformen": "Browser, Windows, macOS, Linux",
            "Preismodell und Lizenz": "Kostenlos laut Entwickler, AGPL-3.0",
            "Hauptunterschied": "3D-VRM-Avatar, Beziehungssystem"
          },
          {
            "App": "[AIRI](/de/power-local-llm/airi-review)",
            "Plattformen": "Browser, Windows, macOS, Linux",
            "Preismodell und Lizenz": "Freemium laut Entwickler, MIT",
            "Hauptunterschied": "Sprachchat, Live2D und VRM, Spiele"
          },
          {
            "App": "[Open-LLM-VTuber](/de/power-local-llm/open-llm-vtuber-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preismodell und Lizenz": "Kostenlos laut Entwickler, MIT",
            "Hauptunterschied": "Sprachchat mit Live2D-Avatar"
          },
          {
            "App": "[SillyTavern](/de/local-llms/sillytavern-review)",
            "Plattformen": "Browser, Windows, macOS, Linux",
            "Preismodell und Lizenz": "Kostenlos laut Entwickler, AGPL-3.0",
            "Hauptunterschied": "Charakter-Chat mit Lorebooks"
          }
        ],
        "note": "Funktionen und Preise ändern sich; prüfen Sie jedes Projekt, bevor Sie sich entscheiden."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Wer steckt hinter Utsuwa?",
            "a": "Juice Boxx Games LLC, laut Datenschutzerklärung und Nutzungsbedingungen eine in Ohio, USA, gegründete Gesellschaft mit beschränkter Haftung. Die Bedingungen setzen das Recht von Ohio und Gerichte in Ohio fest. Der Code liegt im Repository JuiceBoxxGames/utsuwa auf GitHub, dessen Homepage-Feld auf utsuwa.ai verweist."
          },
          {
            "q": "Läuft Utsuwa auf meinem eigenen Gerät?",
            "a": "Die App selbst läuft in Ihrem Browser oder auf Ihrem Desktop. Laut Entwickler kommen die KI-Modelle von Anbietern, die Sie anbinden: Cloud-Dienste wie OpenAI oder Anthropic oder Optionen auf dem Gerät wie Ollama und LM Studio, und das README beschreibt eine vollständig offline laufende Einrichtung mit Modell, Sprachausgabe und Transkription auf dem Gerät."
          },
          {
            "q": "Ist Utsuwa kostenlos?",
            "a": "Laut Entwickler ja: Die Startseite nennt es kostenlos und quelloffen, und der Code steht unter AGPL-3.0. Die von PromptQuorum gelesenen Seiten nennen keinen Bezahltarif, aber die angebundenen Modell-, Sprach- und Transkriptionsanbieter können nach eigenen Bedingungen Geld verlangen."
          },
          {
            "q": "Welche Plattformen unterstützt Utsuwa?",
            "a": "Laut Download-Seite eine Browser-Version unter app.utsuwa.ai und Desktop-Builds für macOS, Windows 10 und 11 sowie Linux. Der Entwickler bezeichnet die Desktop-App als Beta und unsigniert. Eine App für iPhone oder Android wird nicht genannt."
          },
          {
            "q": "Gibt es eine offizielle Utsuwa-Kryptowährung?",
            "a": "Nein. README und Nutzungsbedingungen sagen, Utsuwa habe kein Kryptowährungs-, Token-, NFT- oder Blockchain-Projekt, und wer etwas anderes behaupte, gehöre nicht zum Projekt."
          },
          {
            "q": "Sendet Utsuwa meine Chats irgendwohin?",
            "a": "Laut Datenschutzerklärung gehen Nachrichten der Desktop-App direkt an den gewählten Anbieter, Anfragen der Browser-Version an Cloud-Anbieter können ohne Speicherung über die Server des Entwicklers laufen, und mit Anbietern auf dem Gerät bleiben Gespräche auf Ihrem Rechner oder im lokalen Netzwerk."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Utsuwa wirkt wie ein vernünftiger quelloffener Begleiter für einen Test, wenn Sie einen 3D-VRM-Avatar mit Stimme und Gedächtnis möchten, volljährig sind und gern Ihre eigenen Modellanbieter anbinden, in der Cloud oder auf dem Gerät, im Browser oder in der Desktop-Beta.",
          "Die Vorbehalte: Der Entwickler nennt die Software Beta und die Desktop-Builds unsigniert, und der Datenschutz hängt von den angebundenen Anbietern ab. Wenn Sie heute eine Mobil-App oder Live2D-Avatare brauchen, vergleichen Sie die Alternativen oben."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Utsuwa-Website](https://www.utsuwa.ai) — Produktbeschreibung, Plattformen, Aussage zu Preis und Lizenz.",
          "[Download-Seite](https://www.utsuwa.ai/download) — Desktop-Builds und Version.",
          "[Datenschutzerklärung](https://www.utsuwa.ai/privacy) — Datenfluss, Stimme, Backups, Dritte, Betreiber, gültig ab 3. Juli 2026.",
          "[Nutzungsbedingungen](https://www.utsuwa.ai/terms) — Mindestalter, Haftungsausschlüsse, anwendbares Recht, gültig ab 3. Juli 2026.",
          "[Utsuwa-Dokumentation](https://docs.utsuwa.ai) — Anleitungen für Einrichtungen mit Chat, Sprachausgabe und Transkription auf dem Gerät.",
          "[Utsuwa auf GitHub](https://github.com/JuiceBoxxGames/utsuwa) — Quellcode, README, Roadmap, AGPL-3.0-LICENSE und Sicherheitshinweise.",
          "[Release v0.24.0](https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0) — Release-Dateien und Hinweise vom 18. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AIRI Rezension](/de/power-local-llm/airi-review) — ein quelloffener Begleiter mit Sprachchat und Live2D- oder VRM-Figuren.",
          "[Open-LLM-VTuber Rezension](/de/power-local-llm/open-llm-vtuber-review) — ein selbst gehosteter Sprachchat-Begleiter mit Live2D-Avatar.",
          "[SillyTavern Rezension](/de/local-llms/sillytavern-review) — ein Charakter-Chat-Frontend mit Lorebooks.",
          "[Das komplette Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/utsuwa-review-hero-fr.webp",
    "title": "Utsuwa Review : compagnon IA 3D utilisable hors ligne",
    "seoTitle": "Utsuwa AI Review : compagnon 3D utilisable hors ligne",
    "intro": "Utsuwa est une application de compagnon IA open source qui, selon son éditeur Juice Boxx Games LLC, donne à un modèle de langage un avatar VRM 3D, une voix parlée et une mémoire. Elle fonctionne dans un navigateur ou en version bêta de bureau pour macOS, Windows et Linux. Ce test présente ce que l’éditeur documente, où vont vos données selon les fournisseurs que vous connectez et ce qui reste non vérifié.",
    "metaDescription": "Utsuwa Review : compagnon IA 3D gratuit (AGPL-3.0), hors ligne possible avec Ollama ou LM Studio selon l’éditeur. Installation, mémoire, données.",
    "twitterDescription": "Utsuwa Review : compagnon IA open source avec avatar VRM 3D, voix et mémoire. Fournisseurs cloud ou sur l’appareil, selon l’éditeur.",
    "audience": "Amateurs qui veulent un compagnon IA open source avec avatar 3D et voix, qui choisissent et configurent volontiers leurs fournisseurs de modèles, et qui sont majeurs, comme l’exigent les conditions d’utilisation de l’éditeur.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Utsuwa review",
    "targetKeywords": [
      "test utsuwa",
      "utsuwa compagnon ia",
      "compagnon ia open source",
      "compagnon ia vrm",
      "compagnon ia ollama",
      "utsuwa télécharger"
    ],
    "current_models_mentioned": [],
    "leadAnswerBlock": "**Utsuwa est un compagnon IA en 3D qui, selon son éditeur, peut fonctionner entièrement hors ligne, avec un modèle dans Ollama ou LM Studio, une voix et une transcription locales.** Gratuit et open source (AGPL-3.0), il s’utilise dans le navigateur ou en application de bureau bêta pour macOS, Windows et Linux. Avec un fournisseur cloud, vos échanges lui sont envoyés.",
    "quickAnswerTop": {
      "fr": {
        "question": "Utsuwa vaut-il l’essai comme compagnon IA open source avec avatar 3D ?",
        "answer": "Oui, pour un essai : selon l’éditeur, il peut fonctionner hors ligne avec des fournisseurs locaux. Il vaut l’essai si vous voulez un compagnon personnalisable avec avatar et voix et si vous apportez votre propre fournisseur de modèle. L’éditeur qualifie le logiciel de bêta et les versions de bureau de non signées, et la confidentialité dépend des fournisseurs que vous connectez.",
        "bullets": [
          "Commencez dans le navigateur sur app.utsuwa.ai ou installez la bêta de bureau depuis GitHub Releases ; selon l’éditeur, les versions de bureau ne sont pas signées, donc votre système d’exploitation vous avertira au premier lancement.",
          "La confidentialité dépend de votre configuration : selon l’éditeur, les requêtes de l’application de bureau vont directement au fournisseur choisi, et avec un modèle, une voix et une transcription sur l’appareil, tout reste sur votre appareil.",
          "L’éditeur indique que l’application s’adresse aux adultes de 18 ans et plus et décrit des mécanismes de relation facultatifs, dans l’esprit des jeux de rencontre."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Utsuwa",
        "anchor": "get-it"
      },
      {
        "label": "Configurer Utsuwa avec un modèle local",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’est Utsuwa",
        "anchor": "what-is-utsuwa"
      },
      {
        "label": "Fournisseurs et voix",
        "anchor": "providers"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Prix et licence",
        "anchor": "pricing"
      },
      {
        "label": "Confidentialité et questions ouvertes",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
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
        "label": "Pour aller plus loin",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Utsuwa est un compagnon IA open source qui, selon son éditeur, donne à un modèle de langage un avatar VRM 3D, une voix parlée et une mémoire persistante, dans un navigateur ou en version bêta de bureau."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez Utsuwa dans un navigateur ou installez la bêta de bureau, connectez un fournisseur de modèle de votre choix et parlez à un personnage animé qui, selon l’éditeur, se souvient de vous. Que le modèle tourne sur votre appareil ou dans le cloud dépend du fournisseur connecté."
          }
        ],
        "items": [
          "Prix et licence : gratuit et open source, selon l’éditeur ; le dépôt est sous AGPL-3.0.",
          "Où tourne l’IA, selon l’éditeur : vous apportez les fournisseurs. Côté cloud : OpenAI, Anthropic, Google, xAI et DeepSeek, entre autres ; sur l’appareil : Ollama, LM Studio, un serveur Whisper et une synthèse vocale locale, et le README décrit une configuration entièrement hors ligne.",
          "Plateformes : une version navigateur sur app.utsuwa.ai et des versions de bureau pour macOS, Windows et Linux ; l’éditeur qualifie l’application de bureau de bêta non signée.",
          "Fonctions selon le README : avatars VRM, entrée et sortie vocales, synchronisation labiale, système de relation en étapes inspirées des jeux de rencontre, mémoire sémantique, mode photo, outils MCP et surcouche de bureau.",
          "Éditeur : Juice Boxx Games LLC, que sa politique de confidentialité et ses conditions d’utilisation décrivent comme une société à responsabilité limitée constituée dans l’Ohio, aux États-Unis. Selon ses conditions, l’application est réservée aux adultes de 18 ans et plus.",
          "Activité : la version 0.24.0 est parue le 18 décembre 2026 et la dernière modification sur GitHub date du 21 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique donc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "L’entrée vocale, la sortie vocale et les photos peuvent envoyer de l’audio, du texte ou des images aux fournisseurs cloud que vous connectez, et l’application est conçue pour des conversations personnelles, parfois sentimentales. Vérifiez le consentement et les règles de votre lieu de travail avant d’enregistrer d’autres personnes, et gardez à l’esprit que votre fournisseur peut traiter ce que vous dites. Ces informations sont générales et ne constituent pas un avis juridique."
          },
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Utsuwa en conditions réelles. Cet avis s’appuie sur le dépôt, la documentation, le site et les pages légales du projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Utsuwa",
        "content": [
          "**Utsuwa s’ouvre dans un navigateur ou s’installe comme application de bureau depuis GitHub Releases ; l’éditeur qualifie l’application de bureau de bêta.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[utsuwa.ai](https://www.utsuwa.ai)"
          },
          {
            "Élément": "Version navigateur",
            "Lien": "[app.utsuwa.ai](https://app.utsuwa.ai)"
          },
          {
            "Élément": "Téléchargements de bureau (GitHub Releases)",
            "Lien": "[Versions d’Utsuwa](https://github.com/JuiceBoxxGames/utsuwa/releases/latest)"
          },
          {
            "Élément": "Code source",
            "Lien": "[JuiceBoxxGames/utsuwa](https://github.com/JuiceBoxxGames/utsuwa)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[docs.utsuwa.ai](https://docs.utsuwa.ai)"
          }
        ],
        "note": "La page de téléchargement indique un .dmg universel pour macOS (Apple silicon et Intel), un installateur .exe x64 pour Windows 10 et 11, et des paquets .AppImage, .deb et .rpm pour Linux. Selon le README, les versions bêta ne sont pas signées, donc votre système d’exploitation vous avertira au premier lancement ; ses notes d’installation expliquent comment continuer. Vérifiez la source de tout installateur avant de l’exécuter."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer Utsuwa avec un modèle local",
        "content": [
          "**Ces étapes suivent le guide des LLM locaux du projet.**"
        ],
        "numberedItems": [
          {
            "title": "Choisir application ou navigateur",
            "whyItMatters": "Installez la bêta de bureau depuis les releases GitHub, ou ouvrez app.utsuwa.ai."
          },
          {
            "title": "Lancer un modèle",
            "whyItMatters": "Démarrez Ollama avec `ollama serve` puis `ollama pull llama3.2`, ou démarrez le serveur de LM Studio."
          },
          {
            "title": "Autoriser la version web",
            "whyItMatters": "Dans le navigateur, lancez Ollama avec `OLLAMA_ORIGINS=https://app.utsuwa.ai`. L’application de bureau actuelle n’a besoin d’aucun réglage d’origine."
          },
          {
            "title": "Sélectionner le modèle",
            "whyItMatters": "Dans les réglages, ouvrez LLM Model, activez Chat, choisissez Ollama ou LM Studio puis un modèle."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Configuration matérielle",
        "content": [
          "**Le guide de l’éditeur donne des chiffres de mémoire pour les modèles proposés.**"
        ],
        "items": [
          "Llama 3.2 3B (environ 2 Go) et Phi-3 3.8B : 8 Go de RAM.",
          "Llama 3.1 8B et Mistral 7B : 16 Go de RAM.",
          "Les serveurs locaux de voix et de transcription demandent leurs propres ressources."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Utsuwa"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Utsuwa": "0.24.0 (18 décembre 2026)"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Utsuwa": "21 décembre 2026 (dernière modification GitHub)"
          },
          {
            "Attribut": "Licence",
            "Utsuwa": "AGPL-3.0"
          },
          {
            "Attribut": "Prix",
            "Utsuwa": "Gratuit, selon l’éditeur"
          },
          {
            "Attribut": "Plateformes",
            "Utsuwa": "Navigateur, macOS, Windows 10/11, Linux"
          },
          {
            "Attribut": "Où tourne l’IA",
            "Utsuwa": "Chez vos fournisseurs, selon l’éditeur"
          },
          {
            "Attribut": "Hors ligne",
            "Utsuwa": "Avec des fournisseurs sur l’appareil, selon l’éditeur"
          },
          {
            "Attribut": "Avatar",
            "Utsuwa": "Modèles VRM 3D ; Live2D annoncé"
          },
          {
            "Attribut": "Outils MCP",
            "Utsuwa": "Oui, selon le README"
          },
          {
            "Attribut": "Statut",
            "Utsuwa": "Bêta, selon le README"
          },
          {
            "Attribut": "Public",
            "Utsuwa": "Adultes 18+, selon les conditions"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-utsuwa",
        "title": "Ce qu’est Utsuwa",
        "content": [
          "**Utsuwa est une application de compagnon IA : un modèle de langage doté d’un avatar VRM 3D, d’une voix et d’une mémoire qui persiste d’une conversation à l’autre.** Le README explique que le nom signifie « récipient » en japonais, un contenant dans lequel une IA prend forme visuellement. Les conditions d’utilisation décrivent un logiciel qui affiche un personnage animé et le relie à des modèles d’IA, conçu pour la compagnie, la créativité et le plaisir.",
          "Le README énumère les fonctions : avatars VRM avec caméra orbitale, bulles de dialogue qui suivent la tête de l’avatar, synchronisation labiale pilotée par l’audio de la voix, expressions d’humeur, réactions au toucher, un mode photo avec poses et filtres, un mode AR sur les appareils compatibles WebXR, des animations personnalisées et des rappels que le compagnon peut se programmer. Montrer des images au compagnon fonctionne avec des modèles capables de les analyser.",
          "Au-dessus du chat se trouve ce que le README appelle un système de compagnon : suivi de la relation sur plusieurs axes (affection, confiance, intimité, aisance et respect), huit étapes de relation de « Inconnu » à « Âme sœur », une humeur qui évolue avec le temps et des événements dans le style des romans visuels. Le README présente ces mécanismes inspirés des jeux de rencontre comme facultatifs.",
          "Mémoire : selon le README, les faits sont indexés par des vecteurs d’intégration pour que le compagnon retrouve des souvenirs par le sens, et ces vecteurs sont calculés sur votre appareil avec Transformers.js, sans appel d’API. La politique de confidentialité ajoute que le modèle d’intégration est téléchargé une fois depuis Hugging Face, et le README indique que conversations et souvenirs sont stockés sur votre appareil dans IndexedDB.",
          "La bêta de bureau ajoute une surcouche transparente qui garde le compagnon au-dessus des autres fenêtres, des raccourcis globaux dont le push-to-talk, plusieurs profils de compagnon avec conversations et souvenirs séparés, et des sauvegardes locales. L’interface existe en anglais, japonais et russe, selon le README.",
          "GitHub montre que le dépôt a été créé en janvier 2026, avec des versions de la 0.2.0 le 27 janvier 2026 à la 0.24.0 le 18 décembre 2026. Le README avertit que l’application est en bêta et demande de sauvegarder souvent ses données, car les premières versions peuvent ne pas rester compatibles avec d’anciennes sauvegardes."
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Fournisseurs et voix",
        "content": [
          "**Utsuwa n’embarque aucun modèle : selon ses conditions, vous connectez un fournisseur avec votre propre clé d’API ou faites tourner un modèle sur votre matériel, et l’éditeur cite des options cloud comme sur l’appareil.**"
        ],
        "items": [
          "Chat : OpenAI, Anthropic, Google Gemini, xAI et DeepSeek dans le cloud ; Ollama et LM Studio sur votre machine ; et tout point d’accès compatible OpenAI, comme OpenRouter, Together ou vLLM. Une clé d’API est facultative pour les serveurs locaux sans clé, selon le README.",
          "Sortie vocale : ElevenLabs, OpenAI, Fish Audio et Lokutor comme services cloud ; voix de serveurs compatibles OpenAI comme Kokoro-FastAPI ; et OmniVoice, que le README décrit comme un modèle de synthèse vocale qui tourne sur votre propre GPU ou CPU.",
          "Entrée vocale : un serveur Whisper (Speaches, faster-whisper-server ou whisper.cpp), Groq ou OpenAI Whisper, ou l’API Web Speech du navigateur.",
          "Images : des modèles capables de voir, dans le cloud ou sur l’appareil, peuvent regarder les photos jointes, et un modèle de vision distinct peut décrire les images pour un modèle de chat texte seul.",
          "Outils : serveurs MCP en HTTP ou stdio, par exemple Home Assistant ou la recherche web via SearXNG ; selon les notes de sécurité, l’application demande confirmation avant chaque appel d’outil par défaut.",
          "Matériel : l’éditeur donne des repères de mémoire pour les modèles locaux proposés ; voir Configuration matérielle."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "content": [
          "**Le README décrit ces usages.**"
        ],
        "items": [
          "Parler à l’avatar par texte ou en push-to-talk et entendre les réponses.",
          "Joindre une photo qu’un modèle avec vision peut regarder.",
          "Connecter un serveur MCP, par exemple Home Assistant ou la recherche web SearXNG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**D’après les guides de dépannage et des LLM locaux.**"
        ],
        "items": [
          "Liste de modèles vide dans le navigateur : Ollama refuse l’origine ; définissez OLLAMA_ORIGINS et redémarrez.",
          "Toujours vide, surtout sous Windows : essayez http://127.0.0.1:11434 au lieu de localhost.",
          "Bouton micro sans effet sur le bureau : il faut un serveur local de reconnaissance vocale ou une clé Groq ou OpenAI.",
          "Ne pas exporter ses sauvegardes : l’application est en bêta et la compatibilité n’est pas garantie."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix et licence",
        "content": [
          "**Utsuwa est gratuit et open source, selon l’éditeur, et son code est sous GNU AGPL-3.0.**",
          "La page d’accueil indique « Free and open source for macOS, Windows, Linux and the web », et le fichier LICENSE du dépôt est la GNU Affero General Public License version 3. Les pages lues par PromptQuorum ne mentionnent ni formule payante ni abonnement pour l’application elle-même. Des coûts peuvent tout de même venir des fournisseurs connectés : les services de modèles cloud, de voix et de transcription facturent selon leurs propres conditions, et une configuration sur l’appareil exige un matériel capable d’exécuter les modèles.",
          "L’AGPL-3.0 est une licence copyleft ; lisez donc le fichier LICENSE avant de vous appuyer sur le code ou d’exploiter une version modifiée comme service. Les conditions d’utilisation précisent que le logiciel est fourni « tel quel », limitent la responsabilité de l’éditeur et indiquent que les modèles d’avatar et autres ressources que vous importez restent à vous sous leurs licences d’origine."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et questions ouvertes",
        "content": [
          "**L’éditeur affirme qu’Utsuwa n’a ni comptes, ni analyse d’audience, ni publicité, et que conversations, souvenirs, réglages et clés d’API sont stockés sur votre appareil.** Selon sa politique de confidentialité (en vigueur depuis le 3 juillet 2026), le sort d’un message ensuite dépend du fournisseur choisi. À prendre en compte :"
        ],
        "items": [
          "Application de bureau : selon la politique de confidentialité, les messages vont de votre appareil directement à votre fournisseur, sans passer par les serveurs de l’éditeur.",
          "Version navigateur : selon la politique de confidentialité, les requêtes vers les fournisseurs cloud peuvent transiter par les serveurs de l’éditeur ; il dit ne stocker ni messages ni clés d’API et n’écrire aucun contenu de conversation dans ses journaux. Les notes de sécurité ajoutent une limite de 240 requêtes par minute et par adresse IP sur la version hébergée.",
          "Fournisseurs sur l’appareil : avec Ollama, LM Studio ou un serveur Whisper sur votre machine, la politique indique que les conversations ne quittent jamais votre machine ni votre réseau local.",
          "Voix : selon la politique, l’audio du micro va directement au fournisseur vocal que vous configurez, et l’éditeur dit ne ni le recevoir ni le stocker.",
          "Tiers cités dans la politique : vos fournisseurs d’IA, Cloudflare pour l’hébergement, GitHub pour le code, les versions et les vérifications de mise à jour, et Hugging Face pour le téléchargement unique du modèle d’intégration.",
          "Sauvegardes : selon la politique, les sauvegardes locales de l’application de bureau sont chiffrées avec une clé conservée sur le même ordinateur, et supprimer un compagnon ne supprime pas ses sauvegardes.",
          "Âge et contenu : les conditions exigent d’avoir au moins 18 ans et précisent qu’Utsuwa n’est ni une personne ni un professionnel ; ses réponses ne sont pas un conseil médical, psychologique, juridique ou financier et peuvent être inexactes ou fictives."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Utsuwa face aux alternatives",
        "content": [
          "Ces outils de compagnon et de jeu de rôle de l’annuaire sont la comparaison naturelle. Utsuwa mise sur un avatar VRM 3D avec voix et un système de relation ; les autres ont d’autres priorités."
        ],
        "columns": [
          "Appli",
          "Plateformes",
          "Modèle de prix et licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Appli": "Utsuwa",
            "Plateformes": "Navigateur, Windows, macOS, Linux",
            "Modèle de prix et licence": "Gratuit selon l’éditeur, AGPL-3.0",
            "Différence clé": "Avatar VRM 3D, système de relation"
          },
          {
            "Appli": "[AIRI](/fr/power-local-llm/airi-review)",
            "Plateformes": "Navigateur, Windows, macOS, Linux",
            "Modèle de prix et licence": "Freemium selon l’éditeur, MIT",
            "Différence clé": "Chat vocal, Live2D et VRM, jeux"
          },
          {
            "Appli": "[Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Modèle de prix et licence": "Gratuit selon l’éditeur, MIT",
            "Différence clé": "Chat vocal avec avatar Live2D"
          },
          {
            "Appli": "[SillyTavern](/fr/local-llms/sillytavern-review)",
            "Plateformes": "Navigateur, Windows, macOS, Linux",
            "Modèle de prix et licence": "Gratuit selon l’éditeur, AGPL-3.0",
            "Différence clé": "Chat de personnages avec lorebooks"
          }
        ],
        "note": "Les fonctions et les prix changent ; vérifiez chaque projet avant de décider."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Qui est derrière Utsuwa ?",
            "a": "Juice Boxx Games LLC, que la politique de confidentialité et les conditions d’utilisation décrivent comme une société à responsabilité limitée constituée dans l’Ohio, aux États-Unis. Les conditions retiennent le droit et les tribunaux de l’Ohio. Le code se trouve dans le dépôt JuiceBoxxGames/utsuwa sur GitHub, dont le champ de page d’accueil renvoie à utsuwa.ai."
          },
          {
            "q": "Utsuwa tourne-t-il sur mon propre appareil ?",
            "a": "L’application elle-même tourne dans votre navigateur ou sur votre bureau. Selon l’éditeur, les modèles d’IA viennent des fournisseurs que vous connectez : des services cloud comme OpenAI ou Anthropic, ou des options sur l’appareil comme Ollama et LM Studio, et le README décrit une configuration entièrement hors ligne avec modèle, voix et transcription sur l’appareil."
          },
          {
            "q": "Utsuwa est-il gratuit ?",
            "a": "Selon l’éditeur, oui : la page d’accueil le dit gratuit et open source, et le code est sous AGPL-3.0. Les pages lues par PromptQuorum ne mentionnent aucune formule payante, mais les fournisseurs de modèles, de voix et de transcription que vous connectez peuvent facturer selon leurs conditions."
          },
          {
            "q": "Quelles plateformes Utsuwa prend-il en charge ?",
            "a": "Selon la page de téléchargement, une version navigateur sur app.utsuwa.ai et des versions de bureau pour macOS, Windows 10 et 11, et Linux. L’éditeur qualifie l’application de bureau de bêta non signée. Aucune application iPhone ou Android n’est indiquée."
          },
          {
            "q": "Existe-t-il une cryptomonnaie officielle Utsuwa ?",
            "a": "Non. Le README et les conditions d’utilisation indiquent qu’Utsuwa n’a aucun projet de cryptomonnaie, de jeton, de NFT ou de blockchain, et que quiconque prétend le contraire n’est pas affilié au projet."
          },
          {
            "q": "Utsuwa envoie-t-il mes conversations quelque part ?",
            "a": "Selon la politique de confidentialité, les messages de l’application de bureau vont directement au fournisseur choisi, les requêtes de la version navigateur vers les fournisseurs cloud peuvent transiter sans être stockées par les serveurs de l’éditeur, et avec des fournisseurs sur l’appareil les conversations restent sur votre machine ou votre réseau local."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Utsuwa semble un compagnon open source raisonnable à essayer si vous voulez un avatar VRM 3D avec voix et mémoire, si vous êtes majeur et si vous connectez volontiers vos propres fournisseurs de modèles, dans le cloud ou sur l’appareil, dans le navigateur ou la bêta de bureau.",
          "Les réserves : l’éditeur qualifie le logiciel de bêta et les versions de bureau de non signées, et la confidentialité dépend des fournisseurs connectés. S’il vous faut une application mobile ou des avatars Live2D, comparez les alternatives ci-dessus."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Utsuwa](https://www.utsuwa.ai) — description du produit, plateformes, déclaration sur le prix et la licence.",
          "[Page de téléchargement](https://www.utsuwa.ai/download) — versions de bureau et numéro de version.",
          "[Politique de confidentialité](https://www.utsuwa.ai/privacy) — flux de données, voix, sauvegardes, tiers, exploitant, en vigueur depuis le 3 juillet 2026.",
          "[Conditions d’utilisation](https://www.utsuwa.ai/terms) — limite d’âge, exclusions de garantie, droit applicable, en vigueur depuis le 3 juillet 2026.",
          "[Documentation d’Utsuwa](https://docs.utsuwa.ai) — guides pour les configurations de chat, de voix et de transcription sur l’appareil.",
          "[Utsuwa sur GitHub](https://github.com/JuiceBoxxGames/utsuwa) — code source, README, feuille de route, LICENSE AGPL-3.0 et notes de sécurité.",
          "[Version v0.24.0](https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0) — fichiers et notes de la version du 18 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Test d’AIRI](/fr/power-local-llm/airi-review) — un compagnon open source avec chat vocal et personnages Live2D ou VRM.",
          "[Test d’Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review) — un compagnon de chat vocal auto-hébergé avec avatar Live2D.",
          "[Test de SillyTavern](/fr/local-llms/sillytavern-review) — une interface de chat de personnages avec lorebooks.",
          "[L’annuaire complet des logiciels de LLM locaux](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/utsuwa-review-hero-ja.webp",
    "title": "Utsuwaレビュー：オフラインでも動かせる3D AIコンパニオン",
    "seoTitle": "Utsuwa AIレビュー：オフライン対応の3Dコンパニオン",
    "intro": "Utsuwaは、開発元のJuice Boxx Games LLCによると、言語モデルに3D VRMアバター、話し声、記憶を与えるオープンソースのAIコンパニオンアプリです。ブラウザ、またはmacOS・Windows・Linux向けのデスクトップ版（ベータ）で動作します。このレビューでは、開発元が公開している内容、接続するプロバイダーによってデータがどこへ送られるか、未確認の点をまとめます。",
    "metaDescription": "Utsuwaレビュー：無料（AGPL-3.0）の3D AIコンパニオン。開発元によるとOllamaやLM Studioでオフライン動作も可能。設定、RAM目安、プライバシー。",
    "twitterDescription": "Utsuwaレビュー：3D VRMアバター、音声、記憶を備えたオープンソースのAIコンパニオン。開発元によるとクラウドまたは端末上のプロバイダーを利用可能。",
    "audience": "3Dアバターと音声を備えたオープンソースのAIコンパニオンを探していて、モデルプロバイダーを自分で選んで設定でき、開発元の利用規約が求める18歳以上の方。",
    "readTime": "7分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Utsuwa review",
    "targetKeywords": [
      "Utsuwa レビュー",
      "Utsuwa AIコンパニオン",
      "オープンソース AIコンパニオン",
      "VRM AIコンパニオン",
      "AIコンパニオン Ollama",
      "Utsuwa ダウンロード"
    ],
    "current_models_mentioned": [],
    "leadAnswerBlock": "**開発元によると、3D AIコンパニオンのUtsuwaは、OllamaやLM Studioのモデル、ローカルの音声合成と文字起こしを使って完全にオフラインで動かせます。**無料のオープンソース（AGPL-3.0）で、ブラウザ版とmacOS・Windows・Linux向けのベータ版デスクトップアプリがあります。クラウドの提供元を使うと会話はそこへ送られます。",
    "quickAnswerTop": {
      "ja": {
        "question": "3DアバターつきのオープンソースAIコンパニオンとして、Utsuwaは試す価値がありますか？",
        "answer": "はい、試す価値があります。開発元によるとローカルの提供元を使えばオフラインで動きます。アバターと音声を備えたカスタマイズ可能なコンパニオンがほしく、自分でモデルプロバイダーを用意できるなら、試す価値があります。開発元はソフトウェアをベータ、デスクトップ版を未署名としており、プライバシーは接続するプロバイダーしだいです。",
        "bullets": [
          "まずapp.utsuwa.aiのブラウザ版で試すか、GitHub Releasesからデスクトップ版（ベータ）をインストールします。開発元によるとデスクトップ版は未署名のため、初回起動時にOSが警告を表示します。",
          "プライバシーは構成しだいです。開発元によると、デスクトップ版のリクエストは選んだプロバイダーへ直接送られ、モデル・音声・文字起こしをすべて端末上で動かす構成なら、データは端末の外に出ません。",
          "開発元は、このアプリは18歳以上の成人向けと述べており、恋愛シミュレーション風の関係性メカニズム（任意）を説明しています。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Utsuwaの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ローカルモデルでの設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "Utsuwaとは",
        "anchor": "what-is-utsuwa"
      },
      {
        "label": "プロバイダーと音声",
        "anchor": "providers"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "価格とライセンス",
        "anchor": "pricing"
      },
      {
        "label": "プライバシーと未解決の点",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Utsuwaは、開発元によると、言語モデルに3D VRMアバター、話し声、永続的な記憶を与えるオープンソースのAIコンパニオンで、ブラウザまたはデスクトップ版（ベータ）で使えます。"
          },
          {
            "type": "plain-terms",
            "text": "ブラウザでUtsuwaを開くか、デスクトップ版（ベータ）をインストールし、好きなモデルプロバイダーを接続して、アニメーションするキャラクターと会話します。開発元によると、キャラクターはあなたのことを覚えています。モデルが端末上で動くかクラウドで動くかは、接続するプロバイダーしだいです。"
          }
        ],
        "items": [
          "価格とライセンス：開発元によると無料のオープンソースで、リポジトリはAGPL-3.0です。",
          "AIの動作場所（開発元による）：プロバイダーは自分で用意します。クラウドはOpenAI、Anthropic、Google、xAI、DeepSeekなど、端末上はOllama、LM Studio、Whisperサーバー、ローカル音声合成などで、READMEは完全オフライン構成も説明しています。",
          "プラットフォーム：app.utsuwa.aiのブラウザ版と、macOS・Windows・Linux向けのデスクトップ版。開発元はデスクトップ版をベータ・未署名としています。",
          "READMEによる機能：VRMアバター、音声の入力と出力、リップシンク、恋愛シミュレーション風の段階をもつ関係システム、意味ベースの記憶、フォトモード、MCPツール、デスクトップのオーバーレイ。",
          "開発元：Juice Boxx Games LLC。プライバシーポリシーと利用規約は、米国オハイオ州で設立された有限責任会社と説明しています。規約によると、アプリは18歳以上の成人向けです。",
          "更新状況：バージョン0.24.0は2026年12月18日に公開され、GitHubの最終更新は2026年12月21日のため、放置プロジェクトの警告は該当しません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "音声入力、音声出力、写真は、接続したクラウドのプロバイダーに音声・テキスト・画像を送る場合があります。また、このアプリは個人的で、ときに恋愛的な会話を想定しています。他の人の声を録音する前に、同意や職場のルールを確認し、話した内容が選んだプロバイダーに処理される可能性があることに留意してください。これは一般的な情報であり、法的助言ではありません。"
          },
          {
            "type": "note",
            "text": "PromptQuorumはUtsuwaを実機で試していません。本レビューはプロジェクトのリポジトリ、ドキュメント、公式サイト、規約類に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Utsuwaの入手方法",
        "content": [
          "**Utsuwaはブラウザで開くか、GitHub Releasesからデスクトップアプリとしてインストールできます。開発元はデスクトップ版をベータとしています。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト（日本語）",
            "リンク": "[utsuwa.ai](https://www.utsuwa.ai/ja)"
          },
          {
            "項目": "ブラウザ版（日本語）",
            "リンク": "[app.utsuwa.ai](https://app.utsuwa.ai/ja)"
          },
          {
            "項目": "デスクトップ版のダウンロード（GitHub Releases）",
            "リンク": "[Utsuwaのリリース](https://github.com/JuiceBoxxGames/utsuwa/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[JuiceBoxxGames/utsuwa](https://github.com/JuiceBoxxGames/utsuwa)"
          },
          {
            "項目": "ドキュメント（日本語）",
            "リンク": "[docs.utsuwa.ai](https://docs.utsuwa.ai/ja)"
          }
        ],
        "note": "ダウンロードページには、macOS向けのユニバーサル.dmg（Apple siliconとIntel）、Windows 10/11向けのx64 .exeインストーラー、Linux向けの.AppImage・.deb・.rpmが載っています。READMEによるとベータ版は未署名のため、初回起動時にOSが警告を表示します。続行方法はREADMEのインストール手順にあります。実行前に、インストーラーの入手元を必ず確認してください。公式サイト、ブラウザ版、ドキュメントには日本語版があり、アプリの表示言語は英語・日本語・ロシア語から選べます。"
      },
      "setup": {
        "id": "setup",
        "title": "ローカルモデルでの設定手順",
        "content": [
          "**手順はプロジェクトのローカルLLMガイドに沿っています。**"
        ],
        "numberedItems": [
          {
            "title": "アプリかブラウザを選ぶ",
            "whyItMatters": "GitHubのReleasesからデスクトップのベータ版を入れるか、app.utsuwa.aiを開きます。"
          },
          {
            "title": "モデルを起動する",
            "whyItMatters": "`ollama serve`でOllamaを起動して`ollama pull llama3.2`を実行するか、LM Studioでサーバーを開始します。"
          },
          {
            "title": "ブラウザ版を許可する",
            "whyItMatters": "ブラウザ版では`OLLAMA_ORIGINS=https://app.utsuwa.ai`を指定してOllamaを起動します。現行のデスクトップアプリは設定不要です。"
          },
          {
            "title": "モデルを選ぶ",
            "whyItMatters": "設定でLLM Modelを開き、Chatを有効にしてOllamaかLM Studioとモデルを選びます。"
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "必要なハードウェア",
        "content": [
          "**開発元のガイドは推奨モデルごとのRAMを示しています。**"
        ],
        "items": [
          "Llama 3.2 3B（約2GB）とPhi-3 3.8B：RAM 8GB。",
          "Llama 3.1 8BとMistral 7B：RAM 16GB。",
          "ローカルの音声合成や文字起こしサーバーには別途リソースが必要です。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "Utsuwa"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Utsuwa": "0.24.0（2026年12月18日）"
          },
          {
            "項目": "最終更新",
            "Utsuwa": "2026年12月21日（GitHubの最終変更）"
          },
          {
            "項目": "ライセンス",
            "Utsuwa": "AGPL-3.0"
          },
          {
            "項目": "価格",
            "Utsuwa": "無料（開発元による）"
          },
          {
            "項目": "対応環境",
            "Utsuwa": "ブラウザ、macOS、Windows 10/11、Linux"
          },
          {
            "項目": "AIの動作場所",
            "Utsuwa": "接続するプロバイダー（開発元による）"
          },
          {
            "項目": "オフライン利用",
            "Utsuwa": "端末上のプロバイダーなら可（開発元による）"
          },
          {
            "項目": "アバター",
            "Utsuwa": "3D VRM。Live2Dは計画中と記載"
          },
          {
            "項目": "MCPツール",
            "Utsuwa": "対応（READMEによる）"
          },
          {
            "項目": "状態",
            "Utsuwa": "ベータ（READMEによる）"
          },
          {
            "項目": "対象",
            "Utsuwa": "18歳以上（規約による）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-utsuwa",
        "title": "Utsuwaとは",
        "content": [
          "**Utsuwaは、3D VRMアバター、音声、チャットをまたいで残る記憶を言語モデルに与えるAIコンパニオンアプリです。** READMEによると、名前は日本語の「器」にちなみ、AIが視覚的に宿る入れ物という意味です。利用規約は、アニメーションするキャラクターを表示してAIモデルにつなぐソフトウェアで、交流、創作、楽しみのためのものだと説明しています。",
          "READMEの機能一覧には、軌道カメラ付きのVRMアバター、アバターの頭に追従する吹き出し、音声に合わせたリップシンク、気分の表情、タッチへの反応、ポーズとフィルターを備えたフォトモード、WebXR対応端末でのARモード、独自アニメーション、コンパニオン自身が設定できるリマインダーが挙がっています。画像を見せる機能は、画像に対応したモデルで使えます。",
          "チャットの上に、READMEがコンパニオンシステムと呼ぶ仕組みがあります。愛情、信頼、親密さ、安心感、尊敬という複数の軸で関係を追跡し、「Stranger」から「Soulmate」までの8段階、時間とともに変わる気分、ビジュアルノベル風のイベントを備えます。READMEは、こうした恋愛シミュレーションにヒントを得た仕組みを任意のものとしています。",
          "記憶：READMEによると、事実はベクトル埋め込みで索引化され、意味で記憶を検索できます。埋め込みはTransformers.jsで端末上で計算され、APIは呼び出しません。プライバシーポリシーによると、埋め込みモデルはHugging Faceから一度だけダウンロードされ、READMEは会話と記憶が端末のIndexedDBに保存されると述べています。",
          "デスクトップ版（ベータ）では、ほかのウィンドウの前面にコンパニオンを表示する透明なオーバーレイ、プッシュトゥトークを含むグローバルホットキー、チャットと記憶を分けて持てる複数のコンパニオンプロファイル、ローカルバックアップが加わります。READMEによると、表示言語は英語、日本語、ロシア語です。",
          "GitHubでは、リポジトリが2026年1月に作成され、2026年1月27日のバージョン0.2.0から2026年12月18日のバージョン0.24.0までリリースされています。READMEはベータ版であることを警告し、初期のバージョンでは古いセーブデータとの互換性が保たれない場合があるため、こまめに保存するよう求めています。"
        ]
      },
      "providers": {
        "id": "providers",
        "title": "プロバイダーと音声",
        "content": [
          "**Utsuwaは独自のモデルを同梱しません。利用規約によると、自分のAPIキーでプロバイダーに接続するか、自分のハードウェアでモデルを動かします。開発元はクラウドと端末上の両方の選択肢を挙げています。**"
        ],
        "items": [
          "チャット：クラウドのOpenAI、Anthropic、Google Gemini、xAI、DeepSeek、自分のマシン上のOllamaとLM Studio、そしてOpenRouter、Together、vLLMなどOpenAI互換のエンドポイント。READMEによると、キー不要のローカルサーバーではAPIキーは任意です。",
          "音声出力：クラウドサービスのElevenLabs、OpenAI、Fish Audio、Lokutor、Kokoro-FastAPIなどOpenAI互換サーバーの音声、そしてREADMEが自分のGPUまたはCPUで動く音声合成モデルと説明するOmniVoice。",
          "音声入力：Whisperサーバー（Speaches、faster-whisper-server、whisper.cpp）、GroqまたはOpenAIのWhisper、ブラウザのWeb Speech API。",
          "画像：画像に対応したモデル（クラウドまたは端末上）は添付した写真を見られ、別の画像モデルがテキスト専用のチャットモデル向けに画像を説明することもできます。",
          "ツール：HTTPまたはstdioのMCPサーバー（例：Home Assistant、SearXNG経由のウェブ検索）。セキュリティ注記によると、アプリは既定でツール呼び出しのたびに確認します。",
          "ハードウェア：開発元は推奨ローカルモデルのRAM目安を示しています。「必要なハードウェア」を参照してください。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "content": [
          "**READMEが説明する使い方です。**"
        ],
        "items": [
          "テキストやプッシュトゥトークでアバターと話し、音声で返事を聞く。",
          "画像を添付して、画像対応モデルに見てもらう。",
          "Home AssistantやSearXNGのウェブ検索などのMCPサーバーを接続する。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**トラブルシューティングとローカルLLMのガイドより。**"
        ],
        "items": [
          "ブラウザ版でモデル一覧が空：Ollamaがオリジンを拒否しています。OLLAMA_ORIGINSを設定して再起動します。",
          "それでも空（主にWindows）：localhostの代わりに http://127.0.0.1:11434 を試します。",
          "デスクトップ版でマイクが使えない：ローカルの音声認識サーバーか、Groq・OpenAIのキーが必要です。",
          "セーブデータを書き出さない：ベータ版のため、初期の版は互換性が保たれないことがあります。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "価格とライセンス",
        "content": [
          "**Utsuwaは、開発元によると無料のオープンソースで、コードはGNU AGPL-3.0です。**",
          "トップページには「Free and open source for macOS, Windows, Linux and the web」とあり、リポジトリのLICENSEファイルはGNU Affero General Public License バージョン3です。PromptQuorumが読んだページには、アプリ本体の有料プランやサブスクリプションの記載はありません。ただし、接続するプロバイダーに費用がかかる場合があります。クラウドのモデル、音声、文字起こしサービスはそれぞれの規約で課金し、端末上で動かす構成にはモデルを実行できるハードウェアが必要です。",
          "AGPL-3.0はコピーレフト型のライセンスです。コードを土台にする場合や、改変版をサービスとして運用する場合は、LICENSEファイルを読んでください。利用規約は、ソフトウェアが「現状のまま」提供され、開発元の責任が制限されること、取り込んだアバターモデルなどの素材は元のライセンスのもとで利用者のものであり続けることを述べています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと未解決の点",
        "content": [
          "**開発元は、Utsuwaにはアカウントも分析もなく、広告もなく、会話、記憶、設定、APIキーは端末に保存されると述べています。** プライバシーポリシー（2026年7月3日施行）によると、メッセージがその後どう扱われるかは、選んだプロバイダーしだいです。検討すべき点："
        ],
        "items": [
          "デスクトップ版：プライバシーポリシーによると、メッセージは端末から選んだプロバイダーへ直接送られ、開発元のサーバーは経由しません。",
          "ブラウザ版：プライバシーポリシーによると、クラウドのプロバイダーへのリクエストは開発元のサーバーを中継する場合があります。開発元は、メッセージやAPIキーを保存せず、会話内容をログに書き込まないと述べています。セキュリティ注記には、ホスト版でIPアドレスごとに毎分240リクエストの上限があるとあります。",
          "端末上のプロバイダー：OllamaやLM Studio、自分のマシン上のWhisperサーバーを使う場合、ポリシーは会話がマシンやローカルネットワークの外に出ることはないとしています。",
          "音声：ポリシーによると、マイク音声は設定した音声プロバイダーへ直接送られ、開発元は受信も保存もしないと述べています。",
          "ポリシーに挙がる第三者：利用するAIプロバイダー、ホスティングのCloudflare、ソースコード・リリース・更新確認のGitHub、埋め込みモデルを一度だけ配信するHugging Face。",
          "バックアップ：ポリシーによると、デスクトップ版のローカルバックアップは同じコンピューターに置かれた鍵で暗号化され、コンパニオンを削除してもそのバックアップは削除されません。",
          "年齢とコンテンツ：規約は18歳以上を求め、Utsuwaは人でも専門家でもなく、その出力は医療・メンタルヘルス・法律・金融の助言ではなく、不正確または架空の内容を含む場合があると述べています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Utsuwaと代替ツールの比較",
        "content": [
          "ディレクトリ内のコンパニオン／ロールプレイ系ツールが自然な比較対象です。Utsuwaは音声つきの3D VRMアバターと関係システムを軸にしており、ほかのツールは重点が異なります。"
        ],
        "columns": [
          "アプリ",
          "対応環境",
          "価格モデルとライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Utsuwa",
            "対応環境": "ブラウザ、Windows、macOS、Linux",
            "価格モデルとライセンス": "開発元によると無料、AGPL-3.0",
            "主な違い": "3D VRMアバター、関係システム"
          },
          {
            "アプリ": "[AIRI](/ja/power-local-llm/airi-review)",
            "対応環境": "ブラウザ、Windows、macOS、Linux",
            "価格モデルとライセンス": "開発元によるとフリーミアム、MIT",
            "主な違い": "音声チャット、Live2D/VRM、ゲーム連携"
          },
          {
            "アプリ": "[Open-LLM-VTuber](/ja/power-local-llm/open-llm-vtuber-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格モデルとライセンス": "開発元によると無料、MIT",
            "主な違い": "Live2Dアバターの音声チャット"
          },
          {
            "アプリ": "[SillyTavern](/ja/local-llms/sillytavern-review)",
            "対応環境": "ブラウザ、Windows、macOS、Linux",
            "価格モデルとライセンス": "開発元によると無料、AGPL-3.0",
            "主な違い": "ロアブック付きキャラクターチャット"
          }
        ],
        "note": "機能や価格は変わります。決める前に各プロジェクトを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Utsuwaを作っているのは誰ですか？",
            "a": "Juice Boxx Games LLCです。プライバシーポリシーと利用規約は、米国オハイオ州で設立された有限責任会社と説明しており、規約はオハイオ州法とオハイオ州の裁判所を定めています。コードはGitHubのJuiceBoxxGames/utsuwaリポジトリにあり、そのホームページ欄はutsuwa.aiを指しています。"
          },
          {
            "q": "Utsuwaは自分の端末で動きますか？",
            "a": "アプリ本体はブラウザまたはデスクトップで動きます。開発元によると、AIモデルは接続するプロバイダーから提供されます。OpenAIやAnthropicなどのクラウドサービス、またはOllamaやLM Studioなどの端末上の選択肢で、READMEはモデル・音声・文字起こしをすべて端末上で動かす完全オフライン構成も説明しています。"
          },
          {
            "q": "Utsuwaは無料ですか？",
            "a": "開発元によると、はい。トップページは無料のオープンソースとしており、コードはAGPL-3.0です。PromptQuorumが読んだページに有料プランの記載はありませんが、接続するモデル・音声・文字起こしのプロバイダーは、それぞれの規約で課金する場合があります。"
          },
          {
            "q": "Utsuwaはどのプラットフォームに対応していますか？",
            "a": "ダウンロードページによると、app.utsuwa.aiのブラウザ版と、macOS、Windows 10/11、Linux向けのデスクトップ版です。開発元はデスクトップ版をベータ・未署名としています。iPhoneやAndroid向けのアプリは記載されていません。"
          },
          {
            "q": "Utsuwaの公式な暗号資産はありますか？",
            "a": "ありません。READMEと利用規約は、Utsuwaに暗号資産、トークン、NFT、ブロックチェーンのプロジェクトはなく、異なる主張をする者はプロジェクトと無関係だと述べています。"
          },
          {
            "q": "Utsuwaはチャットをどこかに送りますか？",
            "a": "プライバシーポリシーによると、デスクトップ版のメッセージは選んだプロバイダーへ直接送られ、ブラウザ版からクラウドのプロバイダーへのリクエストは保存されずに開発元のサーバーを経由する場合があり、端末上のプロバイダーなら会話はマシンまたはローカルネットワーク内にとどまります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "音声と記憶を備えた3D VRMアバターがほしく、成人で、クラウドでも端末上でも自分でモデルプロバイダーを接続することに抵抗がないなら、Utsuwaはブラウザ版やデスクトップ版（ベータ）で試してみる価値のあるオープンソースのコンパニオンに見えます。",
          "留意点は、開発元がソフトウェアをベータ、デスクトップ版を未署名としていること、プライバシーが接続する提供元しだいであることです。スマホアプリやLive2Dアバターが必要なら上の代替を比べてください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Utsuwa公式サイト](https://www.utsuwa.ai/ja) — 製品説明、対応環境、価格とライセンスの記載。",
          "[ダウンロードページ](https://www.utsuwa.ai/download) — デスクトップ版とバージョン。",
          "[プライバシーポリシー](https://www.utsuwa.ai/privacy) — データの流れ、音声、バックアップ、第三者、運営主体。2026年7月3日施行。",
          "[利用規約](https://www.utsuwa.ai/terms) — 年齢制限、免責、準拠法。2026年7月3日施行。",
          "[Utsuwaドキュメント](https://docs.utsuwa.ai/ja) — 端末上のチャット・音声・文字起こし構成のガイド。",
          "[GitHubのUtsuwa](https://github.com/JuiceBoxxGames/utsuwa) — ソースコード、README、ロードマップ、AGPL-3.0のLICENSE、セキュリティ注記。",
          "[リリースv0.24.0](https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0) — 2026年12月18日のリリースファイルとノート。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AIRIレビュー](/ja/power-local-llm/airi-review) — 音声チャットとLive2D／VRMキャラクターを備えたオープンソースのコンパニオン。",
          "[Open-LLM-VTuberレビュー](/ja/power-local-llm/open-llm-vtuber-review) — Live2Dアバターつきのセルフホスト型音声チャットコンパニオン。",
          "[SillyTavernレビュー](/ja/local-llms/sillytavern-review) — ロアブック付きのキャラクターチャット用フロントエンド。",
          "[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/utsuwa-review-hero-zh.webp",
    "title": "Utsuwa 评测：可离线运行的 3D AI 伴侣",
    "seoTitle": "Utsuwa AI 评测：可离线运行的 3D 伴侣",
    "intro": "Utsuwa 是一款开源 AI 伴侣应用，据其开发者 Juice Boxx Games LLC 介绍，它为语言模型配上 3D VRM 形象、语音和记忆，可在浏览器中使用，也有适用于 macOS、Windows 和 Linux 的桌面测试版。本评测整理开发者公布的内容、数据会因你接入的服务商而流向何处，以及哪些仍未核实。",
    "metaDescription": "Utsuwa 评测：免费开源（AGPL-3.0）的 3D AI 伴侣，开发者称可用 Ollama 或 LM Studio 离线运行。附设置步骤、内存参考和隐私说明。",
    "twitterDescription": "Utsuwa 评测：带 3D VRM 形象、语音和记忆的开源 AI 伴侣。据开发者介绍可接入云端或设备端服务商。",
    "audience": "想要带 3D 形象和语音的开源 AI 伴侣、愿意自行选择并配置模型服务商，且年满 18 岁（开发者的使用条款要求）的爱好者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Utsuwa review",
    "targetKeywords": [
      "Utsuwa 评测",
      "Utsuwa AI 伴侣",
      "开源 AI 伴侣",
      "VRM AI 伴侣",
      "AI 伴侣 Ollama",
      "Utsuwa 下载"
    ],
    "current_models_mentioned": [],
    "leadAnswerBlock": "**开发者称，3D AI 伴侣 Utsuwa 可以完全离线运行：在 Ollama 或 LM Studio 中运行模型，配合本地语音合成和本地转写。**它免费开源（AGPL-3.0），可在浏览器中使用，也有 macOS、Windows 和 Linux 的测试版桌面应用。使用云端服务商时，对话会发送给它们。",
    "quickAnswerTop": {
      "zh": {
        "question": "Utsuwa 作为带 3D 形象的开源 AI 伴侣值得一试吗？",
        "answer": "可以一试：开发者称配合本地服务可离线运行。如果你想要可自定义、带形象和语音的伴侣，并且愿意自备模型服务商，值得一试。开发者将该软件标为测试版，桌面版未签名，隐私情况取决于你接入的服务商。",
        "bullets": [
          "可先在浏览器打开 app.utsuwa.ai，或从 GitHub Releases 安装桌面测试版；据开发者介绍，桌面版未签名，首次启动时系统会给出警告。",
          "隐私取决于你的配置：据开发者介绍，桌面版的请求直接发往你选择的服务商；若模型、语音和转写都在设备上运行，数据全程留在你的设备上。",
          "开发者表示该应用面向年满 18 岁的成年人，并介绍了可选的、类似恋爱模拟游戏的关系机制。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Utsuwa",
        "anchor": "get-it"
      },
      {
        "label": "用本地模型设置 Utsuwa",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Utsuwa 是什么",
        "anchor": "what-is-utsuwa"
      },
      {
        "label": "服务商与语音",
        "anchor": "providers"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "价格与许可证",
        "anchor": "pricing"
      },
      {
        "label": "隐私与未解问题",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Utsuwa 是一款开源 AI 伴侣，据开发者介绍，它为语言模型配上 3D VRM 形象、语音和持久记忆，可在浏览器或桌面测试版中使用。"
          },
          {
            "type": "plain-terms",
            "text": "你在浏览器中打开 Utsuwa，或安装桌面测试版，接入自己选择的模型服务商，然后与一个会动的角色对话；据开发者介绍，它会记住你。模型运行在你的设备上还是云端，取决于你接入的服务商。"
          }
        ],
        "items": [
          "价格与许可证：据开发者介绍免费且开源；代码仓库采用 AGPL-3.0。",
          "AI 在哪里运行（据开发者介绍）：服务商由你自备。云端选项包括 OpenAI、Anthropic、Google、xAI 和 DeepSeek 等；设备端选项包括 Ollama、LM Studio、Whisper 服务器和本地语音合成，README 还描述了完全离线的配置。",
          "平台：app.utsuwa.ai 上的浏览器版，以及适用于 macOS、Windows 和 Linux 的桌面版；开发者将桌面版标为测试版且未签名。",
          "README 列出的功能：VRM 形象、语音输入与输出、口型同步、带恋爱模拟游戏式阶段的关系系统、语义记忆、拍照模式、MCP 工具和桌面悬浮层。",
          "开发者：Juice Boxx Games LLC，其隐私政策和使用条款称其为在美国俄亥俄州成立的有限责任公司。据条款，该应用面向年满 18 岁的成年人。",
          "活跃度：0.24.0 版本发布于 2026 年 12 月 18 日，GitHub 上最近一次改动是 2026 年 12 月 21 日，因此不适用“项目已停更”警告。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "语音输入、语音输出和照片可能把音频、文字或图像发送给你接入的云端服务商，而且该应用面向个人化、有时带浪漫色彩的对话。录制他人声音之前，请先确认对方同意以及工作场所的规定，并记住你选择的服务商可能会处理你所说的内容。以上为一般信息，不构成法律建议。"
          },
          {
            "type": "note",
            "text": "PromptQuorum 未对 Utsuwa 进行实测。本评测依据该项目的代码仓库、文档、官网和法律页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Utsuwa",
        "content": [
          "**Utsuwa 可以在浏览器中打开，也可以从 GitHub Releases 安装桌面版；开发者将桌面版标为测试版。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[utsuwa.ai](https://www.utsuwa.ai)"
          },
          {
            "项目": "浏览器版",
            "链接": "[app.utsuwa.ai](https://app.utsuwa.ai)"
          },
          {
            "项目": "桌面版下载（GitHub Releases）",
            "链接": "[Utsuwa 发行版](https://github.com/JuiceBoxxGames/utsuwa/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[JuiceBoxxGames/utsuwa](https://github.com/JuiceBoxxGames/utsuwa)"
          },
          {
            "项目": "文档",
            "链接": "[docs.utsuwa.ai](https://docs.utsuwa.ai)"
          }
        ],
        "note": "下载页列出了 macOS 的通用 .dmg（Apple 芯片和 Intel）、Windows 10 和 11 的 x64 .exe 安装程序，以及 Linux 的 .AppImage、.deb 和 .rpm 包。据 README，测试版未签名，首次启动时系统会给出警告；其安装说明介绍了如何继续。运行任何安装程序之前，请先核对其来源。"
      },
      "setup": {
        "id": "setup",
        "title": "用本地模型设置 Utsuwa",
        "content": [
          "**以下步骤依据项目的本地大模型指南。**"
        ],
        "numberedItems": [
          {
            "title": "选择应用或浏览器",
            "whyItMatters": "从 GitHub Releases 安装桌面测试版，或打开 app.utsuwa.ai。"
          },
          {
            "title": "运行模型",
            "whyItMatters": "用 `ollama serve` 启动 Ollama 并执行 `ollama pull llama3.2`，或在 LM Studio 中启动服务器。"
          },
          {
            "title": "放行网页版",
            "whyItMatters": "使用网页版时，用 `OLLAMA_ORIGINS=https://app.utsuwa.ai` 启动 Ollama。当前桌面应用无需设置来源。"
          },
          {
            "title": "选择模型",
            "whyItMatters": "在设置中打开 LLM Model，启用 Chat，选择 Ollama 或 LM Studio 和模型。"
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件要求",
        "content": [
          "**开发者指南给出了推荐模型的内存数字。**"
        ],
        "items": [
          "Llama 3.2 3B（约 2GB）和 Phi-3 3.8B：8GB 内存。",
          "Llama 3.1 8B 和 Mistral 7B：16GB 内存。",
          "本地语音合成和转写服务器另需资源。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Utsuwa"
        ],
        "rows": [
          {
            "属性": "版本",
            "Utsuwa": "0.24.0（2026 年 12 月 18 日）"
          },
          {
            "属性": "最近更新",
            "Utsuwa": "2026 年 12 月 21 日（GitHub 最近改动）"
          },
          {
            "属性": "许可证",
            "Utsuwa": "AGPL-3.0"
          },
          {
            "属性": "价格",
            "Utsuwa": "免费（据开发者介绍）"
          },
          {
            "属性": "平台",
            "Utsuwa": "浏览器、macOS、Windows 10/11、Linux"
          },
          {
            "属性": "AI 运行位置",
            "Utsuwa": "你接入的服务商（据开发者介绍）"
          },
          {
            "属性": "可离线使用",
            "Utsuwa": "使用设备端服务商时可以（据开发者介绍）"
          },
          {
            "属性": "形象",
            "Utsuwa": "3D VRM 模型；Live2D 列为计划中"
          },
          {
            "属性": "MCP 工具",
            "Utsuwa": "支持（据 README）"
          },
          {
            "属性": "状态",
            "Utsuwa": "测试版（据 README）"
          },
          {
            "属性": "适用人群",
            "Utsuwa": "18 岁以上（据条款）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-utsuwa",
        "title": "Utsuwa 是什么",
        "content": [
          "**Utsuwa 是一款 AI 伴侣应用：给语言模型配上 3D VRM 形象、语音，以及在多次聊天之间保留的记忆。** README 称，名字在日语中意为“器皿”，即让 AI 在视觉上栖身的容器。使用条款将其描述为一款显示动画角色并将其连接到 AI 模型的软件，用于陪伴、创作和娱乐。",
          "README 列出的功能包括：带轨道相机的 VRM 形象、跟随形象头部的对话气泡、由语音音频驱动的口型同步、情绪表情、触摸反应、带姿势和滤镜的拍照模式、支持 WebXR 设备上的 AR 模式、自定义动画，以及伴侣可为自己设置的提醒。向伴侣展示图片需要能识别图像的模型。",
          "聊天之上是 README 所说的伴侣系统：沿多条轴线（喜爱、信任、亲密、舒适和尊重）追踪关系，从“Stranger”到“Soulmate”共八个关系阶段，会随时间变化的情绪，以及视觉小说式的事件。README 称这些受恋爱模拟游戏启发的机制是可选的。",
          "记忆：据 README，事实会用向量嵌入建立索引，使伴侣能按含义找回记忆；嵌入通过 Transformers.js 在你的设备上计算，不调用 API。隐私政策补充说，嵌入模型会从 Hugging Face 一次性下载；README 称对话和记忆保存在你设备的 IndexedDB 中。",
          "桌面测试版增加了让伴侣悬浮在其他窗口之上的透明悬浮层、包括按键说话在内的全局快捷键、聊天和记忆相互独立的多个伴侣档案，以及本地备份。据 README，界面提供英语、日语和俄语。",
          "GitHub 显示，仓库创建于 2026 年 1 月，从 2026 年 1 月 27 日的 0.2.0 版到 2026 年 12 月 18 日的 0.24.0 版持续发布。README 提醒应用处于测试阶段，并建议经常保存数据，因为早期版本可能无法兼容旧存档。"
        ]
      },
      "providers": {
        "id": "providers",
        "title": "服务商与语音",
        "content": [
          "**Utsuwa 不自带模型：据其条款，你用自己的 API 密钥接入服务商，或在自己的硬件上运行模型；开发者列出了云端和设备端两类选项。**"
        ],
        "items": [
          "聊天：云端的 OpenAI、Anthropic、Google Gemini、xAI 和 DeepSeek；你自己机器上的 Ollama 和 LM Studio；以及 OpenRouter、Together、vLLM 等任何兼容 OpenAI 的端点。据 README，无需密钥的本地服务器可不填 API 密钥。",
          "语音输出：云服务 ElevenLabs、OpenAI、Fish Audio 和 Lokutor；Kokoro-FastAPI 等兼容 OpenAI 的服务器提供的声音；以及 OmniVoice，README 称它是在你自己的 GPU 或 CPU 上运行的语音合成模型。",
          "语音输入：Whisper 服务器（Speaches、faster-whisper-server 或 whisper.cpp）、Groq 或 OpenAI 的 Whisper，或浏览器的 Web Speech API。",
          "图片：能识别图像的模型（云端或设备端）可以查看你附上的照片，另有独立的视觉模型可为纯文本聊天模型描述图像。",
          "工具：通过 HTTP 或 stdio 连接的 MCP 服务器，例如 Home Assistant 或经由 SearXNG 的网页搜索；据安全说明，应用默认在每次调用工具前询问。",
          "硬件：开发者给出了推荐本地模型的内存参考，见“硬件要求”。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "content": [
          "**README 介绍了这些用法。**"
        ],
        "items": [
          "用文字或按键说话与虚拟形象交谈，并听语音回复。",
          "附上照片，让支持视觉的模型查看。",
          "接入 MCP 服务器，例如 Home Assistant 或 SearXNG 网页搜索。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**来自故障排查和本地大模型指南。**"
        ],
        "items": [
          "网页版模型列表为空：Ollama 拒绝了来源；设置 OLLAMA_ORIGINS 后重启。",
          "仍为空（多见于 Windows）：把 localhost 换成 http://127.0.0.1:11434。",
          "桌面版麦克风按钮无反应：需要本地语音识别服务器，或 Groq、OpenAI 密钥。",
          "不导出存档：应用处于测试阶段，早期版本的存档未必兼容。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "价格与许可证",
        "content": [
          "**据开发者介绍，Utsuwa 免费且开源，代码采用 GNU AGPL-3.0。**",
          "首页写道“Free and open source for macOS, Windows, Linux and the web”，仓库的 LICENSE 文件是 GNU Affero General Public License 第 3 版。PromptQuorum 阅读的页面中没有提到应用本身的付费方案或订阅。不过，你接入的服务商可能产生费用：云端模型、语音和转写服务按各自条款计费，而设备端配置需要能运行这些模型的硬件。",
          "AGPL-3.0 是一种 copyleft 许可证，因此在基于该代码开发，或把修改版作为服务运行之前，请先阅读 LICENSE 文件。使用条款称软件按“现状”提供，并限制了开发者的责任，同时说明你导入的形象模型和其他素材仍属于你，适用其原有许可证。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与未解问题",
        "content": [
          "**开发者称，Utsuwa 没有账号、没有数据分析、没有广告，对话、记忆、设置和 API 密钥都保存在你的设备上。** 据其隐私政策（2026 年 7 月 3 日生效），消息之后如何处理取决于你选择的服务商。需要权衡的几点："
        ],
        "items": [
          "桌面版：据隐私政策，消息从你的设备直接发往你的服务商，不经过开发者的服务器。",
          "浏览器版：据隐私政策，发往云端服务商的请求可能经开发者的服务器中转；开发者称不存储消息或 API 密钥，也不把对话内容写入日志。安全说明另提到，托管版对每个 IP 地址限制为每分钟 240 次请求。",
          "设备端服务商：使用 Ollama、LM Studio 或你机器上的 Whisper 服务器时，政策称对话不会离开你的机器或本地网络。",
          "语音：据政策，麦克风音频直接发往你配置的语音服务商，开发者称自己不接收也不存储。",
          "政策中提到的第三方：你的 AI 服务商、负责托管的 Cloudflare、提供源代码、发行版和更新检查的 GitHub，以及一次性提供嵌入模型的 Hugging Face。",
          "备份：据政策，桌面版的本地备份用保存在同一台电脑上的密钥加密，删除伴侣并不会删除其备份。",
          "年龄与内容：条款要求年满 18 岁，并称 Utsuwa 不是真人也不是专业人士；其输出不是医疗、心理健康、法律或财务建议，可能不准确或纯属虚构。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Utsuwa 与替代方案对比",
        "content": [
          "目录中的这些伴侣和角色扮演工具是自然的比较对象。Utsuwa 以带语音的 3D VRM 形象和关系系统为中心，其他工具各有侧重。"
        ],
        "columns": [
          "应用",
          "平台",
          "价格模式与许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Utsuwa",
            "平台": "浏览器、Windows、macOS、Linux",
            "价格模式与许可证": "据开发者介绍免费，AGPL-3.0",
            "主要区别": "3D VRM 形象，关系系统"
          },
          {
            "应用": "[AIRI](/zh/power-local-llm/airi-review)",
            "平台": "浏览器、Windows、macOS、Linux",
            "价格模式与许可证": "据开发者介绍免费增值，MIT",
            "主要区别": "语音聊天，Live2D 和 VRM，游戏联动"
          },
          {
            "应用": "[Open-LLM-VTuber](/zh/power-local-llm/open-llm-vtuber-review)",
            "平台": "Windows、macOS、Linux",
            "价格模式与许可证": "据开发者介绍免费，MIT",
            "主要区别": "带 Live2D 形象的语音聊天"
          },
          {
            "应用": "[SillyTavern](/zh/local-llms/sillytavern-review)",
            "平台": "浏览器、Windows、macOS、Linux",
            "价格模式与许可证": "据开发者介绍免费，AGPL-3.0",
            "主要区别": "带世界书的角色聊天前端"
          }
        ],
        "note": "功能和价格会变化；决定之前请逐一核对各项目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Utsuwa 是谁开发的？",
            "a": "开发者是 Juice Boxx Games LLC，其隐私政策和使用条款称其为在美国俄亥俄州成立的有限责任公司，条款规定适用俄亥俄州法律并由俄亥俄州法院管辖。代码在 GitHub 的 JuiceBoxxGames/utsuwa 仓库中，其主页字段指向 utsuwa.ai。"
          },
          {
            "q": "Utsuwa 会在我自己的设备上运行吗？",
            "a": "应用本身在你的浏览器或桌面上运行。据开发者介绍，AI 模型来自你接入的服务商：OpenAI、Anthropic 等云服务，或 Ollama、LM Studio 等设备端选项；README 还描述了模型、语音和转写全部在设备上运行的完全离线配置。"
          },
          {
            "q": "Utsuwa 免费吗？",
            "a": "据开发者介绍，是的：首页称其免费且开源，代码采用 AGPL-3.0。PromptQuorum 阅读的页面没有提到付费方案，但你接入的模型、语音和转写服务商可能按各自条款收费。"
          },
          {
            "q": "Utsuwa 支持哪些平台？",
            "a": "据下载页，有 app.utsuwa.ai 上的浏览器版，以及适用于 macOS、Windows 10 和 11、Linux 的桌面版。开发者将桌面版标为测试版且未签名。未列出 iPhone 或 Android 应用。"
          },
          {
            "q": "Utsuwa 有官方加密货币吗？",
            "a": "没有。README 和使用条款称 Utsuwa 没有任何加密货币、代币、NFT 或区块链项目，声称有的人与该项目无关。"
          },
          {
            "q": "Utsuwa 会把我的聊天内容发到别处吗？",
            "a": "据隐私政策，桌面版的消息直接发往你选择的服务商；浏览器版发往云端服务商的请求可能经开发者的服务器中转但不存储；使用设备端服务商时，对话留在你的机器或本地网络内。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想要带语音和记忆的 3D VRM 形象，已成年，并且愿意自行接入云端或设备端的模型服务商，那么 Utsuwa 看起来是一个值得在浏览器或桌面测试版中试用的开源伴侣。",
          "保留意见：开发者称软件为测试版、桌面版未签名；隐私取决于你接入的服务商。如果现在需要手机应用或 Live2D 形象，请比较上面的替代品。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Utsuwa 官网](https://www.utsuwa.ai) — 产品介绍、平台、价格与许可证说明。",
          "[下载页](https://www.utsuwa.ai/download) — 桌面版与版本号。",
          "[隐私政策](https://www.utsuwa.ai/privacy) — 数据流向、语音、备份、第三方、运营主体，2026 年 7 月 3 日生效。",
          "[使用条款](https://www.utsuwa.ai/terms) — 年龄限制、免责声明、适用法律，2026 年 7 月 3 日生效。",
          "[Utsuwa 文档](https://docs.utsuwa.ai) — 设备端聊天、语音和转写配置指南。",
          "[GitHub 上的 Utsuwa](https://github.com/JuiceBoxxGames/utsuwa) — 源代码、README、路线图、AGPL-3.0 许可证文件和安全说明。",
          "[v0.24.0 发行版](https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0) — 2026 年 12 月 18 日的发行文件与说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AIRI 评测](/zh/power-local-llm/airi-review) — 带语音聊天和 Live2D 或 VRM 角色的开源伴侣。",
          "[Open-LLM-VTuber 评测](/zh/power-local-llm/open-llm-vtuber-review) — 带 Live2D 形象的自托管语音聊天伴侣。",
          "[SillyTavern 评测](/zh/local-llms/sillytavern-review) — 带世界书的角色聊天前端。",
          "[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/utsuwa-review-hero-es.webp",
    "title": "Utsuwa Review: compañero IA en 3D que puede ir sin conexión",
    "seoTitle": "Utsuwa AI Review: compañero 3D que funciona offline",
    "intro": "Utsuwa es una aplicación de compañero de IA de código abierto que, según su desarrollador Juice Boxx Games LLC, da a un modelo de lenguaje un avatar VRM 3D, una voz hablada y una memoria. Funciona en un navegador o como versión beta de escritorio para macOS, Windows y Linux. Esta reseña recoge lo que documenta el desarrollador, adónde van tus datos según los proveedores que conectes y qué queda sin verificar.",
    "metaDescription": "Utsuwa Review: compañero IA 3D gratuito (AGPL-3.0) que según su creador funciona offline con Ollama o LM Studio. Instalación, RAM y privacidad.",
    "twitterDescription": "Reseña de Utsuwa: compañero de IA de código abierto con avatar VRM 3D, voz y memoria. Proveedores en la nube o en el dispositivo, según el desarrollador.",
    "audience": "Aficionados que quieren un compañero de IA de código abierto con avatar 3D y voz, que eligen y configuran con gusto sus propios proveedores de modelos y que son mayores de edad, como exigen las condiciones de uso del desarrollador.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Utsuwa review",
    "targetKeywords": [
      "reseña utsuwa",
      "utsuwa compañero ia",
      "compañero ia código abierto",
      "compañero ia vrm",
      "compañero ia ollama",
      "descargar utsuwa"
    ],
    "current_models_mentioned": [],
    "leadAnswerBlock": "**Utsuwa es un compañero de IA en 3D que, según su desarrollador, puede funcionar totalmente sin conexión, con un modelo en Ollama o LM Studio, voz y transcripción locales.** Es gratuito y de código abierto (AGPL-3.0), en el navegador o como app de escritorio en beta para macOS, Windows y Linux. Con proveedores en la nube, tus chats van a ellos.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena probar Utsuwa como compañero de IA de código abierto con avatar 3D?",
        "answer": "Sí, para probarlo: según el desarrollador, puede funcionar sin conexión con proveedores locales. Merece una prueba si quieres un compañero personalizable con avatar y voz y traes tu propio proveedor de modelos. El desarrollador califica el software de beta y las compilaciones de escritorio de sin firmar, y la privacidad depende de los proveedores que conectes.",
        "bullets": [
          "Empieza en el navegador en app.utsuwa.ai o instala la beta de escritorio desde GitHub Releases; según el desarrollador, las compilaciones de escritorio no están firmadas, así que tu sistema operativo mostrará una advertencia en el primer arranque.",
          "La privacidad depende de tu configuración: según el desarrollador, las solicitudes de la app de escritorio van directas al proveedor que elijas, y con un modelo, voz y transcripción en el dispositivo todo permanece en él.",
          "El desarrollador indica que la app es para adultos de 18 años o más y describe mecánicas de relación opcionales al estilo de los juegos de citas."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Cómo obtener Utsuwa",
        "anchor": "get-it"
      },
      {
        "label": "Configurar Utsuwa con un modelo local",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es Utsuwa",
        "anchor": "what-is-utsuwa"
      },
      {
        "label": "Proveedores y voz",
        "anchor": "providers"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Precio y licencia",
        "anchor": "pricing"
      },
      {
        "label": "Privacidad y preguntas abiertas",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Utsuwa es un compañero de IA de código abierto que, según su desarrollador, da a un modelo de lenguaje un avatar VRM 3D, una voz hablada y una memoria persistente, en un navegador o como versión beta de escritorio."
          },
          {
            "type": "plain-terms",
            "text": "Abres Utsuwa en un navegador o instalas la beta de escritorio, conectas el proveedor de modelos que prefieras y hablas con un personaje animado que, según el desarrollador, te recuerda. Que el modelo se ejecute en tu dispositivo o en la nube depende del proveedor que conectes."
          }
        ],
        "items": [
          "Precio y licencia: gratuito y de código abierto, según el desarrollador; el repositorio está bajo AGPL-3.0.",
          "Dónde se ejecuta la IA, según el desarrollador: tú aportas los proveedores. En la nube hay, entre otros, OpenAI, Anthropic, Google, xAI y DeepSeek; en el dispositivo, entre otros, Ollama, LM Studio, un servidor Whisper y síntesis de voz local, y el README describe una configuración totalmente sin conexión.",
          "Plataformas: una versión de navegador en app.utsuwa.ai y compilaciones de escritorio para macOS, Windows y Linux; el desarrollador califica la app de escritorio de beta y sin firmar.",
          "Funciones según el README: avatares VRM, entrada y salida de voz, sincronización labial, un sistema de relación con etapas al estilo de los juegos de citas, memoria semántica, modo foto, herramientas MCP y una superposición de escritorio.",
          "Desarrollador: Juice Boxx Games LLC, que su política de privacidad y sus condiciones describen como una sociedad de responsabilidad limitada constituida en Ohio, EE. UU. Según sus condiciones, la app es para adultos de 18 años o más.",
          "Actividad: la versión 0.24.0 se publicó el 18 de diciembre de 2026 y el último cambio en GitHub es del 21 de diciembre de 2026, por lo que no corresponde una advertencia de proyecto abandonado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La entrada de voz, la salida de voz y las fotos pueden enviar audio, texto o imágenes a los proveedores en la nube que conectes, y la app está pensada para conversaciones personales, a veces románticas. Comprueba el consentimiento y las normas de tu lugar de trabajo antes de grabar a otras personas, y recuerda que tu proveedor puede procesar lo que dices. Es información general, no asesoramiento jurídico."
          },
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Utsuwa en la práctica. Esta reseña se basa en el repositorio, la documentación, la web y las páginas legales del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Utsuwa",
        "content": [
          "**Utsuwa se puede abrir en un navegador o instalar como app de escritorio desde GitHub Releases; el desarrollador califica la app de escritorio de beta.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[utsuwa.ai](https://www.utsuwa.ai)"
          },
          {
            "Elemento": "Versión de navegador",
            "Enlace": "[app.utsuwa.ai](https://app.utsuwa.ai)"
          },
          {
            "Elemento": "Descargas de escritorio (GitHub Releases)",
            "Enlace": "[Versiones de Utsuwa](https://github.com/JuiceBoxxGames/utsuwa/releases/latest)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[JuiceBoxxGames/utsuwa](https://github.com/JuiceBoxxGames/utsuwa)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[docs.utsuwa.ai](https://docs.utsuwa.ai)"
          }
        ],
        "note": "La página de descargas indica un .dmg universal para macOS (Apple silicon e Intel), un instalador .exe x64 para Windows 10 y 11, y paquetes .AppImage, .deb y .rpm para Linux. Según el README, las compilaciones beta no están firmadas, así que tu sistema operativo mostrará una advertencia en el primer arranque; sus notas de instalación explican cómo continuar. Comprueba el origen de cualquier instalador antes de ejecutarlo."
      },
      "setup": {
        "id": "setup",
        "title": "Configurar Utsuwa con un modelo local",
        "content": [
          "**Los pasos siguen la guía de LLM locales del proyecto.**"
        ],
        "numberedItems": [
          {
            "title": "Elige app o navegador",
            "whyItMatters": "Instala la beta de escritorio desde las releases de GitHub o abre app.utsuwa.ai."
          },
          {
            "title": "Arranca un modelo",
            "whyItMatters": "Inicia Ollama con `ollama serve` y `ollama pull llama3.2`, o inicia el servidor en LM Studio."
          },
          {
            "title": "Autoriza la versión web",
            "whyItMatters": "En el navegador, arranca Ollama con `OLLAMA_ORIGINS=https://app.utsuwa.ai`. La app de escritorio actual no necesita ajustar el origen."
          },
          {
            "title": "Selecciona el modelo",
            "whyItMatters": "En los ajustes abre LLM Model, activa Chat, elige Ollama o LM Studio y un modelo."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**La guía del desarrollador da cifras de RAM para los modelos sugeridos.**"
        ],
        "items": [
          "Llama 3.2 3B (unos 2 GB) y Phi-3 3.8B: 8 GB de RAM.",
          "Llama 3.1 8B y Mistral 7B: 16 GB de RAM.",
          "Los servidores locales de voz y transcripción necesitan recursos propios."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Utsuwa"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Utsuwa": "0.24.0 (18 de diciembre de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "Utsuwa": "21 de diciembre de 2026 (último cambio en GitHub)"
          },
          {
            "Atributo": "Licencia",
            "Utsuwa": "AGPL-3.0"
          },
          {
            "Atributo": "Precio",
            "Utsuwa": "Gratuito, según el desarrollador"
          },
          {
            "Atributo": "Plataformas",
            "Utsuwa": "Navegador, macOS, Windows 10/11, Linux"
          },
          {
            "Atributo": "Dónde se ejecuta la IA",
            "Utsuwa": "En tus proveedores, según el desarrollador"
          },
          {
            "Atributo": "Funciona sin conexión",
            "Utsuwa": "Con proveedores en el dispositivo, según el desarrollador"
          },
          {
            "Atributo": "Avatar",
            "Utsuwa": "Modelos VRM 3D; Live2D como planificado"
          },
          {
            "Atributo": "Herramientas MCP",
            "Utsuwa": "Sí, según el README"
          },
          {
            "Atributo": "Estado",
            "Utsuwa": "Beta, según el README"
          },
          {
            "Atributo": "Público",
            "Utsuwa": "Adultos de 18+, según las condiciones"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-utsuwa",
        "title": "Qué es Utsuwa",
        "content": [
          "**Utsuwa es una app de compañero de IA: un modelo de lenguaje con un avatar VRM 3D, una voz y una memoria que persiste entre chats.** El README dice que el nombre significa «recipiente» en japonés, un contenedor donde la IA toma forma visual. Las condiciones de uso la describen como un software que muestra un personaje animado y lo conecta con modelos de IA, pensado para la compañía, la creatividad y la diversión.",
          "El README enumera las funciones: avatares VRM con cámara orbital, globos de diálogo que siguen la cabeza del avatar, sincronización labial guiada por el audio de la voz, expresiones de ánimo, reacciones al tacto, un modo foto con poses y filtros, un modo AR en dispositivos compatibles con WebXR, animaciones propias y recordatorios que el compañero puede programarse a sí mismo. Mostrarle imágenes al compañero funciona con modelos capaces de verlas.",
          "Sobre el chat está lo que el README llama un sistema de compañero: seguimiento de la relación en varios ejes (afecto, confianza, intimidad, comodidad y respeto), ocho etapas de relación de «Desconocido» a «Alma gemela», un estado de ánimo que cambia con el tiempo y eventos al estilo de las novelas visuales. El README presenta estas mecánicas inspiradas en los juegos de citas como opcionales.",
          "Memoria: según el README, los hechos se indexan con vectores de incrustación para que el compañero encuentre recuerdos por significado, y esas incrustaciones se calculan en tu dispositivo con Transformers.js, sin llamadas a una API. La política de privacidad añade que el modelo de incrustación se descarga una vez desde Hugging Face, y el README dice que las conversaciones y los recuerdos se guardan en tu dispositivo en IndexedDB.",
          "La beta de escritorio añade una superposición transparente que mantiene al compañero sobre otras ventanas, atajos globales como pulsar para hablar, varios perfiles de compañero con chats y recuerdos separados, y copias de seguridad locales. La interfaz está en inglés, japonés y ruso, según el README.",
          "GitHub muestra que el repositorio se creó en enero de 2026, con versiones desde la 0.2.0 el 27 de enero de 2026 hasta la 0.24.0 el 18 de diciembre de 2026. El README advierte de que la app está en beta y pide guardar los datos a menudo, porque las primeras versiones pueden no mantener la compatibilidad con guardados antiguos."
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Proveedores y voz",
        "content": [
          "**Utsuwa no incluye ningún modelo propio: según sus condiciones, conectas un proveedor con tu propia clave de API o ejecutas un modelo en tu hardware, y el desarrollador menciona opciones tanto en la nube como en el dispositivo.**"
        ],
        "items": [
          "Chat: OpenAI, Anthropic, Google Gemini, xAI y DeepSeek en la nube; Ollama y LM Studio en tu equipo; y cualquier punto de acceso compatible con OpenAI, como OpenRouter, Together o vLLM. La clave de API es opcional para servidores locales sin clave, según el README.",
          "Salida de voz: ElevenLabs, OpenAI, Fish Audio y Lokutor como servicios en la nube; voces de servidores compatibles con OpenAI como Kokoro-FastAPI; y OmniVoice, que el README describe como un modelo de síntesis de voz que se ejecuta en tu propia GPU o CPU.",
          "Entrada de voz: un servidor Whisper (Speaches, faster-whisper-server o whisper.cpp), Groq u OpenAI Whisper, o la API Web Speech del navegador.",
          "Imágenes: los modelos capaces de ver, en la nube o en el dispositivo, pueden mirar las fotos que adjuntes, y un modelo de visión aparte puede describir imágenes para un modelo de chat solo de texto.",
          "Herramientas: servidores MCP por HTTP o stdio, por ejemplo Home Assistant o la búsqueda web mediante SearXNG; según las notas de seguridad, la app pide confirmación antes de cada llamada a una herramienta por defecto.",
          "Hardware: el desarrollador da cifras orientativas de RAM para los modelos locales sugeridos; consulta Requisitos de hardware."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "content": [
          "**El README describe estos usos.**"
        ],
        "items": [
          "Hablar con el avatar por texto o pulsando para hablar y oír las respuestas.",
          "Adjuntar una foto para que la vea un modelo con visión.",
          "Conectar un servidor MCP, como Home Assistant o la búsqueda web con SearXNG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**De las guías de solución de problemas y de LLM locales.**"
        ],
        "items": [
          "Lista de modelos vacía en el navegador: Ollama rechaza el origen; define OLLAMA_ORIGINS y reinícialo.",
          "Sigue vacía, sobre todo en Windows: prueba http://127.0.0.1:11434 en lugar de localhost.",
          "El micrófono no responde en escritorio: hace falta un servidor local de voz a texto o una clave de Groq u OpenAI.",
          "No exportar las partidas: la app está en beta y las versiones tempranas pueden no ser compatibles."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio y licencia",
        "content": [
          "**Utsuwa es gratuito y de código abierto, según el desarrollador, y su código está bajo la GNU AGPL-3.0.**",
          "La página de inicio dice «Free and open source for macOS, Windows, Linux and the web», y el archivo LICENSE del repositorio es la GNU Affero General Public License versión 3. Las páginas que leyó PromptQuorum no mencionan ningún plan de pago ni suscripción para la app en sí. Aun así, pueden surgir costes de los proveedores que conectes: los servicios de modelos, voz y transcripción en la nube facturan según sus propias condiciones, y una configuración en el dispositivo necesita hardware capaz de ejecutar los modelos.",
          "La AGPL-3.0 es una licencia copyleft, así que lee el archivo LICENSE antes de basarte en el código o de ofrecer una versión modificada como servicio. Las condiciones de uso dicen que el software se ofrece «tal cual», limitan la responsabilidad del desarrollador e indican que los modelos de avatar y otros recursos que importes siguen siendo tuyos bajo las licencias con que llegaron."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y preguntas abiertas",
        "content": [
          "**El desarrollador dice que Utsuwa no tiene cuentas, ni analítica, ni anuncios, y que las conversaciones, los recuerdos, los ajustes y las claves de API se guardan en tu dispositivo.** Según su política de privacidad (vigente desde el 3 de julio de 2026), lo que ocurre después con un mensaje depende del proveedor que elijas. Qué conviene sopesar:"
        ],
        "items": [
          "App de escritorio: según la política de privacidad, los mensajes van de tu dispositivo directamente a tu proveedor y no pasan por los servidores del desarrollador.",
          "Versión de navegador: según la política de privacidad, las solicitudes a proveedores en la nube pueden retransmitirse por los servidores del desarrollador; dice que no guarda mensajes ni claves de API y que no escribe el contenido de las conversaciones en sus registros. Las notas de seguridad añaden un límite de 240 solicitudes por minuto y dirección IP en la versión alojada.",
          "Proveedores en el dispositivo: con Ollama, LM Studio o un servidor Whisper en tu equipo, la política dice que las conversaciones nunca salen de tu equipo ni de tu red local.",
          "Voz: según la política, el audio del micrófono va directo al proveedor de voz que configures, y el desarrollador dice que no lo recibe ni lo guarda.",
          "Terceros citados en la política: tus proveedores de IA, Cloudflare para el alojamiento, GitHub para el código, las versiones y las comprobaciones de actualización, y Hugging Face para la descarga única del modelo de incrustación.",
          "Copias de seguridad: según la política, las copias locales de la app de escritorio se cifran con una clave guardada en el mismo ordenador, y eliminar un compañero no elimina sus copias.",
          "Edad y contenido: las condiciones exigen tener al menos 18 años y dicen que Utsuwa no es una persona ni un profesional; sus respuestas no son asesoramiento médico, de salud mental, jurídico ni financiero y pueden ser inexactas o ficticias."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Utsuwa frente a las alternativas",
        "content": [
          "Estas herramientas de compañía y de rol del directorio son la comparación natural. Utsuwa se centra en un avatar VRM 3D con voz y un sistema de relación; las demás ponen el acento en otras cosas."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de precio y licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "Utsuwa",
            "Plataformas": "Navegador, Windows, macOS, Linux",
            "Modelo de precio y licencia": "Gratis según el desarrollador, AGPL-3.0",
            "Diferencia clave": "Avatar VRM 3D, sistema de relación"
          },
          {
            "App": "[AIRI](/es/power-local-llm/airi-review)",
            "Plataformas": "Navegador, Windows, macOS, Linux",
            "Modelo de precio y licencia": "Freemium según el desarrollador, MIT",
            "Diferencia clave": "Chat de voz, Live2D y VRM, juegos"
          },
          {
            "App": "[Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Modelo de precio y licencia": "Gratis según el desarrollador, MIT",
            "Diferencia clave": "Chat de voz con avatar Live2D"
          },
          {
            "App": "[SillyTavern](/es/local-llms/sillytavern-review)",
            "Plataformas": "Navegador, Windows, macOS, Linux",
            "Modelo de precio y licencia": "Gratis según el desarrollador, AGPL-3.0",
            "Diferencia clave": "Chat de personajes con lorebooks"
          }
        ],
        "note": "Las funciones y los precios cambian; revisa cada proyecto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Quién está detrás de Utsuwa?",
            "a": "Juice Boxx Games LLC, que la política de privacidad y las condiciones de uso describen como una sociedad de responsabilidad limitada constituida en Ohio, EE. UU. Las condiciones fijan la ley y los tribunales de Ohio. El código está en el repositorio JuiceBoxxGames/utsuwa de GitHub, cuyo campo de página de inicio apunta a utsuwa.ai."
          },
          {
            "q": "¿Utsuwa se ejecuta en mi propio dispositivo?",
            "a": "La app en sí se ejecuta en tu navegador o en tu escritorio. Según el desarrollador, los modelos de IA proceden de los proveedores que conectes: servicios en la nube como OpenAI o Anthropic, u opciones en el dispositivo como Ollama y LM Studio, y el README describe una configuración totalmente sin conexión con modelo, voz y transcripción en el dispositivo."
          },
          {
            "q": "¿Utsuwa es gratis?",
            "a": "Según el desarrollador, sí: la página de inicio lo presenta como gratuito y de código abierto, y el código está bajo AGPL-3.0. Las páginas que leyó PromptQuorum no mencionan ningún plan de pago, pero los proveedores de modelos, voz y transcripción que conectes pueden cobrar según sus propias condiciones."
          },
          {
            "q": "¿Qué plataformas admite Utsuwa?",
            "a": "Según la página de descargas, una versión de navegador en app.utsuwa.ai y compilaciones de escritorio para macOS, Windows 10 y 11, y Linux. El desarrollador califica la app de escritorio de beta y sin firmar. No se indica ninguna app para iPhone ni Android."
          },
          {
            "q": "¿Existe una criptomoneda oficial de Utsuwa?",
            "a": "No. El README y las condiciones de uso dicen que Utsuwa no tiene ningún proyecto de criptomoneda, token, NFT ni blockchain, y que quien afirme lo contrario no está vinculado al proyecto."
          },
          {
            "q": "¿Utsuwa envía mis chats a algún sitio?",
            "a": "Según la política de privacidad, los mensajes de la app de escritorio van directos al proveedor que elijas, las solicitudes de la versión de navegador a proveedores en la nube pueden pasar sin guardarse por los servidores del desarrollador, y con proveedores en el dispositivo las conversaciones se quedan en tu equipo o en tu red local."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Utsuwa parece un compañero de código abierto razonable para probar si quieres un avatar VRM 3D con voz y memoria, eres adulto y te resulta cómodo conectar tus propios proveedores de modelos, en la nube o en el dispositivo, en el navegador o en la beta de escritorio.",
          "Las reservas: el desarrollador califica el software de beta y las compilaciones de escritorio de sin firmar, y la privacidad depende de los proveedores que conectes. Si hoy necesitas app móvil o avatares Live2D, compara las alternativas de arriba."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Utsuwa](https://www.utsuwa.ai) — descripción del producto, plataformas, declaración sobre precio y licencia.",
          "[Página de descargas](https://www.utsuwa.ai/download) — compilaciones de escritorio y versión.",
          "[Política de privacidad](https://www.utsuwa.ai/privacy) — flujo de datos, voz, copias de seguridad, terceros, entidad, vigente desde el 3 de julio de 2026.",
          "[Condiciones de uso](https://www.utsuwa.ai/terms) — edad mínima, exenciones de responsabilidad, ley aplicable, vigentes desde el 3 de julio de 2026.",
          "[Documentación de Utsuwa](https://docs.utsuwa.ai) — guías para configuraciones de chat, voz y transcripción en el dispositivo.",
          "[Utsuwa en GitHub](https://github.com/JuiceBoxxGames/utsuwa) — código fuente, README, hoja de ruta, LICENSE AGPL-3.0 y notas de seguridad.",
          "[Versión v0.24.0](https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0) — archivos y notas de la versión del 18 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de AIRI](/es/power-local-llm/airi-review) — un compañero de código abierto con chat de voz y personajes Live2D o VRM.",
          "[Reseña de Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review) — un compañero de chat de voz autoalojado con avatar Live2D.",
          "[Reseña de SillyTavern](/es/local-llms/sillytavern-review) — una interfaz de chat de personajes con lorebooks.",
          "[El directorio completo de software de LLM locales](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/utsuwa-review-hero-pt.webp",
    "title": "Utsuwa Review: companheiro de IA 3D que pode rodar offline",
    "seoTitle": "Utsuwa AI Review: companheiro 3D que roda offline",
    "intro": "O Utsuwa é um aplicativo de companheiro de IA de código aberto que, segundo seu desenvolvedor Juice Boxx Games LLC, dá a um modelo de linguagem um avatar VRM 3D, uma voz falada e uma memória. Ele roda no navegador ou como versão beta para desktop em macOS, Windows e Linux. Esta análise mostra o que o desenvolvedor documenta, para onde vão seus dados conforme os provedores que você conecta e o que continua sem verificação.",
    "metaDescription": "Utsuwa Review: companheiro de IA 3D grátis (AGPL-3.0), offline com Ollama ou LM Studio segundo o criador. Instalação, memória RAM e privacidade.",
    "twitterDescription": "Análise do Utsuwa: companheiro de IA de código aberto com avatar VRM 3D, voz e memória. Provedores na nuvem ou no dispositivo, segundo o desenvolvedor.",
    "audience": "Entusiastas que querem um companheiro de IA de código aberto com avatar 3D e voz, que escolhem e configuram com prazer seus próprios provedores de modelos e que são maiores de idade, como exigem os termos de uso do desenvolvedor.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Utsuwa review",
    "targetKeywords": [
      "análise utsuwa",
      "utsuwa companheiro ia",
      "companheiro ia código aberto",
      "companheiro ia vrm",
      "companheiro ia ollama",
      "baixar utsuwa"
    ],
    "current_models_mentioned": [],
    "leadAnswerBlock": "**O Utsuwa é um companheiro de IA em 3D que, segundo o desenvolvedor, pode rodar totalmente offline, com um modelo no Ollama ou LM Studio, voz e transcrição locais.** É gratuito e de código aberto (AGPL-3.0), no navegador ou como app de desktop em beta para macOS, Windows e Linux. Com provedores em nuvem, suas conversas vão para eles.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena testar o Utsuwa como companheiro de IA de código aberto com avatar 3D?",
        "answer": "Sim, para testar: segundo o desenvolvedor, ele roda offline com provedores locais. Vale um teste se você quer um companheiro personalizável com avatar e voz e traz seu próprio provedor de modelos. O desenvolvedor classifica o software como beta e as versões para desktop como não assinadas, e a privacidade depende dos provedores que você conecta.",
        "bullets": [
          "Comece no navegador em app.utsuwa.ai ou instale a beta para desktop pelo GitHub Releases; segundo o desenvolvedor, as versões para desktop não são assinadas, então seu sistema operacional vai avisar na primeira execução.",
          "A privacidade depende da sua configuração: segundo o desenvolvedor, as requisições do app para desktop vão direto ao provedor escolhido, e com modelo, voz e transcrição no dispositivo tudo fica no seu dispositivo.",
          "O desenvolvedor afirma que o app é para adultos com 18 anos ou mais e descreve mecânicas de relacionamento opcionais, no estilo de jogos de namoro."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Como obter o Utsuwa",
        "anchor": "get-it"
      },
      {
        "label": "Configurar o Utsuwa com um modelo local",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Resumo em tabela",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é o Utsuwa",
        "anchor": "what-is-utsuwa"
      },
      {
        "label": "Provedores e voz",
        "anchor": "providers"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Preço e licença",
        "anchor": "pricing"
      },
      {
        "label": "Privacidade e perguntas em aberto",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Utsuwa é um companheiro de IA de código aberto que, segundo seu desenvolvedor, dá a um modelo de linguagem um avatar VRM 3D, uma voz falada e uma memória persistente, no navegador ou como versão beta para desktop."
          },
          {
            "type": "plain-terms",
            "text": "Você abre o Utsuwa no navegador ou instala a beta para desktop, conecta o provedor de modelos que preferir e conversa com um personagem animado que, segundo o desenvolvedor, se lembra de você. Se o modelo roda no seu dispositivo ou na nuvem depende do provedor conectado."
          }
        ],
        "items": [
          "Preço e licença: gratuito e de código aberto, segundo o desenvolvedor; o repositório usa AGPL-3.0.",
          "Onde a IA roda, segundo o desenvolvedor: você traz os provedores. Na nuvem há, entre outros, OpenAI, Anthropic, Google, xAI e DeepSeek; no dispositivo há, entre outros, Ollama, LM Studio, um servidor Whisper e síntese de voz local, e o README descreve uma configuração totalmente offline.",
          "Plataformas: uma versão para navegador em app.utsuwa.ai e versões para desktop em macOS, Windows e Linux; o desenvolvedor classifica o app para desktop como beta e não assinado.",
          "Recursos segundo o README: avatares VRM, entrada e saída de voz, sincronização labial, um sistema de relacionamento com etapas no estilo de jogos de namoro, memória semântica, modo foto, ferramentas MCP e uma sobreposição na área de trabalho.",
          "Desenvolvedor: Juice Boxx Games LLC, que sua política de privacidade e seus termos descrevem como uma sociedade de responsabilidade limitada constituída em Ohio, EUA. Segundo os termos, o app é para adultos com 18 anos ou mais.",
          "Atividade: a versão 0.24.0 saiu em 18 de dezembro de 2026 e a última alteração no GitHub é de 21 de dezembro de 2026, portanto não se aplica aviso de projeto abandonado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Entrada de voz, saída de voz e fotos podem enviar áudio, texto ou imagens aos provedores na nuvem que você conectar, e o app foi feito para conversas pessoais, às vezes românticas. Verifique consentimento e regras do local de trabalho antes de gravar outras pessoas e lembre-se de que seu provedor pode processar o que você diz. Isto é informação geral, não aconselhamento jurídico."
          },
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Utsuwa na prática. Esta análise se baseia no repositório, na documentação, no site e nas páginas legais do projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Utsuwa",
        "content": [
          "**O Utsuwa pode ser aberto no navegador ou instalado como app para desktop pelo GitHub Releases; o desenvolvedor classifica o app para desktop como beta.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[utsuwa.ai](https://www.utsuwa.ai)"
          },
          {
            "Item": "Versão para navegador",
            "Link": "[app.utsuwa.ai](https://app.utsuwa.ai)"
          },
          {
            "Item": "Downloads para desktop (GitHub Releases)",
            "Link": "[Versões do Utsuwa](https://github.com/JuiceBoxxGames/utsuwa/releases/latest)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[JuiceBoxxGames/utsuwa](https://github.com/JuiceBoxxGames/utsuwa)"
          },
          {
            "Item": "Documentação",
            "Link": "[docs.utsuwa.ai](https://docs.utsuwa.ai)"
          }
        ],
        "note": "A página de download lista um .dmg universal para macOS (Apple silicon e Intel), um instalador .exe x64 para Windows 10 e 11 e pacotes .AppImage, .deb e .rpm para Linux. Segundo o README, as versões beta não são assinadas, então seu sistema operacional vai avisar na primeira execução; as notas de instalação dele explicam como prosseguir. Confira a origem de qualquer instalador antes de executá-lo."
      },
      "setup": {
        "id": "setup",
        "title": "Configurar o Utsuwa com um modelo local",
        "content": [
          "**Os passos seguem o guia de LLMs locais do projeto.**"
        ],
        "numberedItems": [
          {
            "title": "Escolha app ou navegador",
            "whyItMatters": "Instale a beta de desktop pelas releases do GitHub ou abra app.utsuwa.ai."
          },
          {
            "title": "Rode um modelo",
            "whyItMatters": "Inicie o Ollama com `ollama serve` e `ollama pull llama3.2`, ou inicie o servidor no LM Studio."
          },
          {
            "title": "Libere a versão web",
            "whyItMatters": "No navegador, inicie o Ollama com `OLLAMA_ORIGINS=https://app.utsuwa.ai`. O app de desktop atual não precisa desse ajuste."
          },
          {
            "title": "Selecione o modelo",
            "whyItMatters": "Nas configurações, abra LLM Model, ative o Chat, escolha Ollama ou LM Studio e um modelo."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**O guia do desenvolvedor informa RAM para os modelos sugeridos.**"
        ],
        "items": [
          "Llama 3.2 3B (cerca de 2 GB) e Phi-3 3.8B: 8 GB de RAM.",
          "Llama 3.1 8B e Mistral 7B: 16 GB de RAM.",
          "Servidores locais de voz e transcrição precisam de recursos próprios."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Resumo em tabela",
        "columns": [
          "Atributo",
          "Utsuwa"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Utsuwa": "0.24.0 (18 de dezembro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "Utsuwa": "21 de dezembro de 2026 (última alteração no GitHub)"
          },
          {
            "Atributo": "Licença",
            "Utsuwa": "AGPL-3.0"
          },
          {
            "Atributo": "Preço",
            "Utsuwa": "Gratuito, segundo o desenvolvedor"
          },
          {
            "Atributo": "Plataformas",
            "Utsuwa": "Navegador, macOS, Windows 10/11, Linux"
          },
          {
            "Atributo": "Onde a IA roda",
            "Utsuwa": "Nos seus provedores, segundo o desenvolvedor"
          },
          {
            "Atributo": "Funciona offline",
            "Utsuwa": "Com provedores no dispositivo, segundo o desenvolvedor"
          },
          {
            "Atributo": "Avatar",
            "Utsuwa": "Modelos VRM 3D; Live2D como planejado"
          },
          {
            "Atributo": "Ferramentas MCP",
            "Utsuwa": "Sim, segundo o README"
          },
          {
            "Atributo": "Estado",
            "Utsuwa": "Beta, segundo o README"
          },
          {
            "Atributo": "Público",
            "Utsuwa": "Adultos 18+, segundo os termos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-utsuwa",
        "title": "O que é o Utsuwa",
        "content": [
          "**O Utsuwa é um app de companheiro de IA: um modelo de linguagem com avatar VRM 3D, uma voz e uma memória que persiste entre os chats.** O README diz que o nome significa “vaso” ou “recipiente” em japonês, um recipiente onde a IA ganha forma visual. Os termos de uso o descrevem como um software que exibe um personagem animado e o conecta a modelos de IA, feito para companhia, criatividade e diversão.",
          "O README lista os recursos: avatares VRM com câmera orbital, balões de fala que seguem a cabeça do avatar, sincronização labial guiada pelo áudio da fala, expressões de humor, reações ao toque, um modo foto com poses e filtros, um modo AR em dispositivos compatíveis com WebXR, animações próprias e lembretes que o companheiro pode criar para si mesmo. Mostrar imagens ao companheiro funciona com modelos capazes de vê-las.",
          "Sobre o chat fica o que o README chama de sistema de companheiro: acompanhamento do relacionamento em vários eixos (afeto, confiança, intimidade, conforto e respeito), oito etapas de relacionamento, de “Desconhecido” a “Alma gêmea”, um humor que muda com o tempo e eventos no estilo de visual novels. O README apresenta essas mecânicas inspiradas em jogos de namoro como opcionais.",
          "Memória: segundo o README, os fatos são indexados com vetores de incorporação para que o companheiro encontre lembranças pelo significado, e essas incorporações rodam no seu dispositivo com Transformers.js, sem chamadas de API. A política de privacidade acrescenta que o modelo de incorporação é baixado uma vez do Hugging Face, e o README diz que conversas e lembranças ficam no seu dispositivo, em IndexedDB.",
          "A beta para desktop acrescenta uma sobreposição transparente que mantém o companheiro acima das outras janelas, atalhos globais como push-to-talk, vários perfis de companheiro com chats e lembranças separados e backups locais. A interface existe em inglês, japonês e russo, segundo o README.",
          "O GitHub mostra que o repositório foi criado em janeiro de 2026, com versões da 0.2.0, em 27 de janeiro de 2026, até a 0.24.0, em 18 de dezembro de 2026. O README avisa que o app está em beta e pede que os dados sejam salvos com frequência, porque as primeiras versões podem não manter compatibilidade com salvamentos antigos."
        ]
      },
      "providers": {
        "id": "providers",
        "title": "Provedores e voz",
        "content": [
          "**O Utsuwa não traz modelo próprio: segundo seus termos, você conecta um provedor com sua própria chave de API ou roda um modelo no seu hardware, e o desenvolvedor cita opções tanto na nuvem quanto no dispositivo.**"
        ],
        "items": [
          "Chat: OpenAI, Anthropic, Google Gemini, xAI e DeepSeek na nuvem; Ollama e LM Studio na sua máquina; e qualquer endpoint compatível com OpenAI, como OpenRouter, Together ou vLLM. A chave de API é opcional para servidores locais sem chave, segundo o README.",
          "Saída de voz: ElevenLabs, OpenAI, Fish Audio e Lokutor como serviços na nuvem; vozes de servidores compatíveis com OpenAI, como o Kokoro-FastAPI; e OmniVoice, que o README descreve como um modelo de síntese de voz que roda na sua própria GPU ou CPU.",
          "Entrada de voz: um servidor Whisper (Speaches, faster-whisper-server ou whisper.cpp), Groq ou OpenAI Whisper, ou a API Web Speech do navegador.",
          "Imagens: modelos capazes de ver, na nuvem ou no dispositivo, podem olhar as fotos que você anexar, e um modelo de visão separado pode descrever imagens para um modelo de chat só de texto.",
          "Ferramentas: servidores MCP por HTTP ou stdio, por exemplo Home Assistant ou busca na web via SearXNG; segundo as notas de segurança, o app pergunta antes de cada chamada de ferramenta por padrão.",
          "Hardware: o desenvolvedor dá referências de RAM para os modelos locais sugeridos; veja Requisitos de hardware."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "content": [
          "**O README descreve estes usos.**"
        ],
        "items": [
          "Conversar com o avatar por texto ou push-to-talk e ouvir as respostas.",
          "Anexar uma foto para um modelo com visão analisar.",
          "Conectar um servidor MCP, como Home Assistant ou a busca web via SearXNG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Dos guias de solução de problemas e de LLMs locais.**"
        ],
        "items": [
          "Lista de modelos vazia no navegador: o Ollama recusa a origem; defina OLLAMA_ORIGINS e reinicie.",
          "Continua vazia, sobretudo no Windows: tente http://127.0.0.1:11434 em vez de localhost.",
          "Botão do microfone sem ação no desktop: é preciso um servidor local de voz para texto ou uma chave Groq ou OpenAI.",
          "Não exportar os saves: o app é beta e versões iniciais podem não ser compatíveis."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço e licença",
        "content": [
          "**O Utsuwa é gratuito e de código aberto, segundo o desenvolvedor, e seu código usa a GNU AGPL-3.0.**",
          "A página inicial diz “Free and open source for macOS, Windows, Linux and the web”, e o arquivo LICENSE do repositório é a GNU Affero General Public License versão 3. As páginas lidas pela PromptQuorum não mencionam plano pago nem assinatura para o app em si. Ainda assim, podem surgir custos dos provedores que você conectar: serviços de modelos, voz e transcrição na nuvem cobram conforme seus próprios termos, e uma configuração no dispositivo exige hardware capaz de rodar os modelos.",
          "A AGPL-3.0 é uma licença copyleft; por isso, leia o arquivo LICENSE antes de construir sobre o código ou de operar uma versão modificada como serviço. Os termos de uso dizem que o software é fornecido “no estado em que se encontra”, limitam a responsabilidade do desenvolvedor e afirmam que modelos de avatar e outros arquivos que você importar continuam sendo seus, sob as licenças com que vieram."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e perguntas em aberto",
        "content": [
          "**O desenvolvedor diz que o Utsuwa não tem contas, análise de uso nem anúncios, e que conversas, lembranças, configurações e chaves de API ficam no seu dispositivo.** Segundo sua política de privacidade (em vigor desde 3 de julho de 2026), o que acontece com uma mensagem depois depende do provedor escolhido. O que ponderar:"
        ],
        "items": [
          "App para desktop: segundo a política de privacidade, as mensagens vão do seu dispositivo direto ao seu provedor e não passam pelos servidores do desenvolvedor.",
          "Versão para navegador: segundo a política de privacidade, as requisições a provedores na nuvem podem ser repassadas pelos servidores do desenvolvedor; ele diz que não armazena mensagens nem chaves de API e não grava o conteúdo das conversas em seus registros. As notas de segurança acrescentam um limite de 240 requisições por minuto por endereço IP na versão hospedada.",
          "Provedores no dispositivo: com Ollama, LM Studio ou um servidor Whisper na sua máquina, a política diz que as conversas nunca saem da sua máquina nem da sua rede local.",
          "Voz: segundo a política, o áudio do microfone vai direto ao provedor de voz que você configurar, e o desenvolvedor diz que não o recebe nem o armazena.",
          "Terceiros citados na política: seus provedores de IA, a Cloudflare para hospedagem, o GitHub para código, versões e verificação de atualizações, e o Hugging Face para o download único do modelo de incorporação.",
          "Backups: segundo a política, os backups locais do app para desktop são criptografados com uma chave guardada no mesmo computador, e excluir um companheiro não exclui seus backups.",
          "Idade e conteúdo: os termos exigem ter pelo menos 18 anos e dizem que o Utsuwa não é uma pessoa nem um profissional; suas respostas não são aconselhamento médico, de saúde mental, jurídico ou financeiro e podem ser imprecisas ou fictícias."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Utsuwa x alternativas",
        "content": [
          "Estas ferramentas de companhia e roleplay do diretório são a comparação natural. O Utsuwa se concentra em um avatar VRM 3D com voz e um sistema de relacionamento; as outras têm outro foco."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de preço e licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "Utsuwa",
            "Plataformas": "Navegador, Windows, macOS, Linux",
            "Modelo de preço e licença": "Grátis segundo o desenvolvedor, AGPL-3.0",
            "Diferença principal": "Avatar VRM 3D, sistema de relacionamento"
          },
          {
            "App": "[AIRI](/pt/power-local-llm/airi-review)",
            "Plataformas": "Navegador, Windows, macOS, Linux",
            "Modelo de preço e licença": "Freemium segundo o desenvolvedor, MIT",
            "Diferença principal": "Chat de voz, Live2D e VRM, jogos"
          },
          {
            "App": "[Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Modelo de preço e licença": "Grátis segundo o desenvolvedor, MIT",
            "Diferença principal": "Chat de voz com avatar Live2D"
          },
          {
            "App": "[SillyTavern](/pt/local-llms/sillytavern-review)",
            "Plataformas": "Navegador, Windows, macOS, Linux",
            "Modelo de preço e licença": "Grátis segundo o desenvolvedor, AGPL-3.0",
            "Diferença principal": "Chat de personagens com lorebooks"
          }
        ],
        "note": "Recursos e preços mudam; confira cada projeto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quem faz o Utsuwa?",
            "a": "A Juice Boxx Games LLC, que a política de privacidade e os termos de uso descrevem como uma sociedade de responsabilidade limitada constituída em Ohio, EUA. Os termos fixam a lei e os tribunais de Ohio. O código está no repositório JuiceBoxxGames/utsuwa no GitHub, cujo campo de página inicial aponta para utsuwa.ai."
          },
          {
            "q": "O Utsuwa roda no meu próprio dispositivo?",
            "a": "O app em si roda no seu navegador ou no seu desktop. Segundo o desenvolvedor, os modelos de IA vêm dos provedores que você conectar: serviços na nuvem como OpenAI ou Anthropic, ou opções no dispositivo como Ollama e LM Studio, e o README descreve uma configuração totalmente offline com modelo, voz e transcrição no dispositivo."
          },
          {
            "q": "O Utsuwa é grátis?",
            "a": "Segundo o desenvolvedor, sim: a página inicial o apresenta como gratuito e de código aberto, e o código usa AGPL-3.0. As páginas lidas pela PromptQuorum não mencionam plano pago, mas os provedores de modelos, voz e transcrição que você conectar podem cobrar conforme seus próprios termos."
          },
          {
            "q": "Quais plataformas o Utsuwa suporta?",
            "a": "Segundo a página de download, uma versão para navegador em app.utsuwa.ai e versões para desktop em macOS, Windows 10 e 11 e Linux. O desenvolvedor classifica o app para desktop como beta e não assinado. Nenhum app para iPhone ou Android é listado."
          },
          {
            "q": "Existe uma criptomoeda oficial do Utsuwa?",
            "a": "Não. O README e os termos de uso dizem que o Utsuwa não tem projeto de criptomoeda, token, NFT ou blockchain, e que quem afirmar o contrário não tem ligação com o projeto."
          },
          {
            "q": "O Utsuwa envia meus chats para algum lugar?",
            "a": "Segundo a política de privacidade, as mensagens do app para desktop vão direto ao provedor escolhido, as requisições da versão para navegador a provedores na nuvem podem passar sem armazenamento pelos servidores do desenvolvedor, e com provedores no dispositivo as conversas ficam na sua máquina ou na sua rede local."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Utsuwa parece um companheiro de código aberto razoável para testar se você quer um avatar VRM 3D com voz e memória, é adulto e gosta de conectar seus próprios provedores de modelos, na nuvem ou no dispositivo, no navegador ou na beta para desktop.",
          "As ressalvas: o desenvolvedor chama o software de beta e as versões para desktop de não assinadas, e a privacidade depende dos provedores conectados. Se precisa hoje de app móvel ou avatares Live2D, compare as alternativas acima."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Utsuwa](https://www.utsuwa.ai) — descrição do produto, plataformas, declaração sobre preço e licença.",
          "[Página de download](https://www.utsuwa.ai/download) — versões para desktop e número da versão.",
          "[Política de privacidade](https://www.utsuwa.ai/privacy) — fluxo de dados, voz, backups, terceiros, entidade, em vigor desde 3 de julho de 2026.",
          "[Termos de uso](https://www.utsuwa.ai/terms) — idade mínima, isenções de responsabilidade, lei aplicável, em vigor desde 3 de julho de 2026.",
          "[Documentação do Utsuwa](https://docs.utsuwa.ai) — guias para configurações de chat, voz e transcrição no dispositivo.",
          "[Utsuwa no GitHub](https://github.com/JuiceBoxxGames/utsuwa) — código-fonte, README, roteiro, LICENSE AGPL-3.0 e notas de segurança.",
          "[Versão v0.24.0](https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0) — arquivos e notas da versão de 18 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do AIRI](/pt/power-local-llm/airi-review) — um companheiro de código aberto com chat de voz e personagens Live2D ou VRM.",
          "[Análise do Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review) — um companheiro de chat de voz auto-hospedado com avatar Live2D.",
          "[Análise do SillyTavern](/pt/local-llms/sillytavern-review) — uma interface de chat de personagens com lorebooks.",
          "[O diretório completo de software de LLMs locais](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/utsuwa-review-hero-ar.webp",
    "title": "مراجعة Utsuwa: رفيق ذكاء اصطناعي ثلاثي الأبعاد يعمل دون إنترنت",
    "seoTitle": "مراجعة Utsuwa AI: رفيق ثلاثي الأبعاد يعمل دون إنترنت",
    "intro": "Utsuwa تطبيق رفيق ذكاء اصطناعي مفتوح المصدر يمنح نموذجًا لغويًا، بحسب مطوّره Juice Boxx Games LLC، صورة رمزية VRM ثلاثية الأبعاد وصوتًا منطوقًا وذاكرة. يعمل في المتصفح أو كنسخة تجريبية لسطح المكتب على macOS وWindows وLinux. تعرض هذه المراجعة ما يوثّقه المطوّر، وإلى أين تذهب بياناتك بحسب المزوّدين الذين تربطهم، وما يبقى غير متحقَّق منه.",
    "metaDescription": "مراجعة Utsuwa: رفيق ثلاثي الأبعاد مجاني (AGPL-3.0) يعمل دون إنترنت مع Ollama أو LM Studio بحسب المطوّر. الإعداد والذاكرة والخصوصية.",
    "twitterDescription": "مراجعة Utsuwa: رفيق ذكاء اصطناعي مفتوح المصدر بصورة VRM ثلاثية الأبعاد وصوت وذاكرة. مزوّدون سحابيون أو على الجهاز بحسب المطوّر.",
    "audience": "الهواة الذين يريدون رفيق ذكاء اصطناعي مفتوح المصدر بصورة ثلاثية الأبعاد وصوت، ويرتاحون إلى اختيار مزوّدي النماذج وإعدادهم بأنفسهم، وممن بلغوا 18 عامًا فأكثر كما تشترط شروط المطوّر.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Utsuwa review",
    "targetKeywords": [
      "مراجعة utsuwa",
      "utsuwa رفيق ذكاء اصطناعي",
      "رفيق ذكاء اصطناعي مفتوح المصدر",
      "رفيق ذكاء اصطناعي vrm",
      "رفيق ذكاء اصطناعي ollama",
      "تحميل utsuwa"
    ],
    "current_models_mentioned": [],
    "leadAnswerBlock": "**يقول المطوّر إن Utsuwa، وهو رفيق ذكاء اصطناعي ثلاثي الأبعاد، يمكنه العمل دون إنترنت تمامًا بنموذج في Ollama أو LM Studio مع نطق وتفريغ نصي محليين.** وهو مجاني ومفتوح المصدر (AGPL-3.0)، في المتصفح أو تطبيق سطح مكتب تجريبي لـ macOS وWindows وLinux. ومع المزوّدين السحابيين تُرسل محادثاتك إليهم.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Utsuwa التجربة كرفيق ذكاء اصطناعي مفتوح المصدر بصورة ثلاثية الأبعاد؟",
        "answer": "نعم للتجربة: يقول المطوّر إنه يعمل دون إنترنت مع المزوّدين المحليين. يستحق التجربة إذا أردت رفيقًا قابلًا للتخصيص بصورة وصوت وكنت مستعدًا لجلب مزوّد النماذج الخاص بك. يصف المطوّر البرنامج بأنه تجريبي ونسخ سطح المكتب بأنها غير موقّعة، وتتوقف الخصوصية على المزوّدين الذين تربطهم.",
        "bullets": [
          "ابدأ في المتصفح عبر app.utsuwa.ai أو ثبّت النسخة التجريبية لسطح المكتب من GitHub Releases؛ يقول المطوّر إن نسخ سطح المكتب غير موقّعة، لذا سيحذّرك نظام التشغيل عند أول تشغيل.",
          "تتوقف الخصوصية على إعدادك: بحسب المطوّر، تذهب طلبات تطبيق سطح المكتب مباشرة إلى المزوّد الذي تختاره، وعند تشغيل النموذج والصوت والتفريغ النصي على جهازك يبقى كل شيء على جهازك.",
          "يذكر المطوّر أن التطبيق للبالغين ممن بلغوا 18 عامًا فأكثر، ويصف آليات علاقة اختيارية على غرار ألعاب المواعدة."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Utsuwa",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Utsuwa بنموذج محلي",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو Utsuwa",
        "anchor": "what-is-utsuwa"
      },
      {
        "label": "المزوّدون والصوت",
        "anchor": "providers"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "pricing"
      },
      {
        "label": "الخصوصية وأسئلة مفتوحة",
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
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Utsuwa رفيق ذكاء اصطناعي مفتوح المصدر يمنح نموذجًا لغويًا، بحسب مطوّره، صورة رمزية VRM ثلاثية الأبعاد وصوتًا منطوقًا وذاكرة دائمة، في المتصفح أو كنسخة تجريبية لسطح المكتب."
          },
          {
            "type": "plain-terms",
            "text": "تفتح Utsuwa في المتصفح أو تثبّت النسخة التجريبية لسطح المكتب، وتربط مزوّد نماذج من اختيارك، ثم تتحدث إلى شخصية متحركة تتذكرك بحسب المطوّر. وتتوقف قدرة النموذج على العمل على جهازك أو في السحابة على المزوّد الذي تربطه."
          }
        ],
        "items": [
          "السعر والترخيص: مجاني ومفتوح المصدر بحسب المطوّر؛ والمستودع بترخيص AGPL-3.0.",
          "أين يعمل الذكاء الاصطناعي بحسب المطوّر: تجلب المزوّدين بنفسك. من الخيارات السحابية OpenAI وAnthropic وGoogle وxAI وDeepSeek؛ ومن الخيارات على الجهاز Ollama وLM Studio وخادم Whisper وتحويل النص إلى كلام محلي، ويصف README إعدادًا يعمل دون اتصال بالكامل.",
          "المنصات: نسخة متصفح على app.utsuwa.ai ونسخ لسطح المكتب على macOS وWindows وLinux؛ ويصف المطوّر تطبيق سطح المكتب بأنه تجريبي وغير موقّع.",
          "الميزات بحسب README: صور رمزية VRM، إدخال الصوت وإخراجه، مزامنة الشفاه، نظام علاقة بمراحل على غرار ألعاب المواعدة، ذاكرة دلالية، وضع التصوير، أدوات MCP، وطبقة عرض على سطح المكتب.",
          "المطوّر: Juice Boxx Games LLC، التي تصفها سياسة الخصوصية والشروط بأنها شركة ذات مسؤولية محدودة تأسست في ولاية أوهايو بالولايات المتحدة. وبحسب الشروط، التطبيق للبالغين ممن بلغوا 18 عامًا فأكثر.",
          "النشاط: صدر الإصدار 0.24.0 في 18 ديسمبر 2026، وآخر تغيير على GitHub بتاريخ 21 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قد يرسل إدخال الصوت وإخراجه والصور مقاطع صوتية أو نصوصًا أو صورًا إلى المزوّدين السحابيين الذين تربطهم، والتطبيق مصمم لمحادثات شخصية وأحيانًا عاطفية. تحقق من الموافقة وقواعد مكان العمل قبل تسجيل أشخاص آخرين، وتذكّر أن مزوّدك قد يعالج ما تقوله. هذه معلومات عامة وليست استشارة قانونية."
          },
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Utsuwa عمليًا. تستند هذه المراجعة إلى مستودع المشروع وتوثيقه وموقعه وصفحاته القانونية."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Utsuwa",
        "content": [
          "**يمكن فتح Utsuwa في المتصفح أو تثبيته كتطبيق لسطح المكتب من GitHub Releases؛ ويصف المطوّر تطبيق سطح المكتب بأنه تجريبي.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[utsuwa.ai](https://www.utsuwa.ai)"
          },
          {
            "البند": "نسخة المتصفح",
            "الرابط": "[app.utsuwa.ai](https://app.utsuwa.ai)"
          },
          {
            "البند": "تنزيلات سطح المكتب (GitHub Releases)",
            "الرابط": "[إصدارات Utsuwa](https://github.com/JuiceBoxxGames/utsuwa/releases/latest)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[JuiceBoxxGames/utsuwa](https://github.com/JuiceBoxxGames/utsuwa)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[docs.utsuwa.ai](https://docs.utsuwa.ai)"
          }
        ],
        "note": "تذكر صفحة التنزيل ملف DMG شاملًا لنظام macOS (Apple silicon وIntel)، ومثبّت EXE بمعمارية x64 لنظامي Windows 10 و11، وحزم AppImage وDEB وRPM لنظام Linux. ووفق README فإن النسخ التجريبية غير موقّعة، لذا سيحذّرك نظام التشغيل عند أول تشغيل؛ وتشرح ملاحظات التثبيت فيه كيفية المتابعة. تحقق من مصدر أي مثبّت قبل تشغيله."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Utsuwa بنموذج محلي",
        "content": [
          "**تتبع الخطوات دليل المشروع للنماذج المحلية.**"
        ],
        "numberedItems": [
          {
            "title": "اختر التطبيق أو المتصفح",
            "whyItMatters": "ثبّت النسخة التجريبية لسطح المكتب من إصدارات GitHub أو افتح app.utsuwa.ai."
          },
          {
            "title": "شغّل نموذجًا",
            "whyItMatters": "شغّل Ollama بالأمر `ollama serve` ثم `ollama pull llama3.2`، أو شغّل الخادم في LM Studio."
          },
          {
            "title": "اسمح لنسخة الويب",
            "whyItMatters": "في نسخة المتصفح شغّل Ollama مع `OLLAMA_ORIGINS=https://app.utsuwa.ai`. ولا يحتاج تطبيق سطح المكتب الحالي إلى هذا الإعداد."
          },
          {
            "title": "اختر النموذج",
            "whyItMatters": "من الإعدادات افتح LLM Model وفعّل Chat واختر Ollama أو LM Studio ثم النموذج."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "متطلبات العتاد",
        "content": [
          "**يذكر دليل المطوّر أرقام الذاكرة للنماذج المقترحة.**"
        ],
        "items": [
          "Llama 3.2 3B (نحو 2 غيغابايت) وPhi-3 3.8B: ذاكرة 8 غيغابايت.",
          "Llama 3.1 8B وMistral 7B: ذاكرة 16 غيغابايت.",
          "تحتاج خوادم النطق والتفريغ المحلية إلى موارد خاصة بها."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Utsuwa"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Utsuwa": "0.24.0 (18 ديسمبر 2026)"
          },
          {
            "الخاصية": "آخر تحديث",
            "Utsuwa": "21 ديسمبر 2026 (آخر تغيير على GitHub)"
          },
          {
            "الخاصية": "الترخيص",
            "Utsuwa": "AGPL-3.0"
          },
          {
            "الخاصية": "السعر",
            "Utsuwa": "مجاني بحسب المطوّر"
          },
          {
            "الخاصية": "المنصات",
            "Utsuwa": "المتصفح وmacOS وWindows 10/11 وLinux"
          },
          {
            "الخاصية": "أين يعمل الذكاء الاصطناعي",
            "Utsuwa": "لدى مزوّديك بحسب المطوّر"
          },
          {
            "الخاصية": "يعمل دون اتصال",
            "Utsuwa": "مع مزوّدين على الجهاز بحسب المطوّر"
          },
          {
            "الخاصية": "الصورة الرمزية",
            "Utsuwa": "نماذج VRM ثلاثية الأبعاد؛ وLive2D مخطط له"
          },
          {
            "الخاصية": "أدوات MCP",
            "Utsuwa": "نعم بحسب README"
          },
          {
            "الخاصية": "الحالة",
            "Utsuwa": "تجريبي بحسب README"
          },
          {
            "الخاصية": "الفئة المستهدفة",
            "Utsuwa": "البالغون 18+ بحسب الشروط"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-utsuwa",
        "title": "ما هو Utsuwa",
        "content": [
          "**Utsuwa تطبيق رفيق ذكاء اصطناعي: نموذج لغوي بصورة رمزية VRM ثلاثية الأبعاد وصوت وذاكرة تبقى بين المحادثات.** يقول README إن الاسم يعني «وعاء» باليابانية، أي حاوية يسكنها الذكاء الاصطناعي بصريًا. وتصفه شروط الاستخدام بأنه برنامج يعرض شخصية متحركة ويربطها بنماذج ذكاء اصطناعي، ومصمم للصحبة والإبداع والمتعة.",
          "يسرد README الميزات: صور رمزية VRM بكاميرا مدارية، وفقاعات كلام تتبع رأس الصورة، ومزامنة شفاه مبنية على صوت الكلام، وتعابير مزاجية، وردود فعل على اللمس، ووضع تصوير بأوضاع ومرشحات، ووضع واقع معزّز على الأجهزة التي تدعم WebXR، وحركات مخصصة، وتذكيرات يمكن للرفيق ضبطها لنفسه. ويعمل عرض الصور على الرفيق مع النماذج القادرة على فهم الصور.",
          "فوق المحادثة يوجد ما يسميه README نظام الرفيق: تتبّع العلاقة على عدة محاور (المودة والثقة والحميمية والراحة والاحترام)، وثماني مراحل للعلاقة من «Stranger» إلى «Soulmate»، ومزاج يتغير مع الوقت، وأحداث على غرار الروايات المرئية. ويصف README هذه الآليات المستوحاة من ألعاب المواعدة بأنها اختيارية.",
          "الذاكرة: بحسب README تُفهرس الوقائع بتضمينات متجهية ليجد الرفيق الذكريات بالمعنى، وتُحسب هذه التضمينات على جهازك عبر Transformers.js دون استدعاءات API. وتضيف سياسة الخصوصية أن نموذج التضمين يُنزَّل مرة واحدة من Hugging Face، ويقول README إن المحادثات والذكريات تُخزَّن على جهازك في IndexedDB.",
          "تضيف النسخة التجريبية لسطح المكتب طبقة شفافة تُبقي الرفيق فوق النوافذ الأخرى، واختصارات عامة تشمل الضغط للتحدث، وعدة ملفات للرفيق بمحادثات وذكريات منفصلة، ونسخًا احتياطية محلية. وتتوفر الواجهة بالإنجليزية واليابانية والروسية بحسب README.",
          "يُظهر GitHub أن المستودع أُنشئ في يناير 2026، مع إصدارات من 0.2.0 في 27 يناير 2026 إلى 0.24.0 في 18 ديسمبر 2026. ويحذّر README من أن التطبيق في مرحلة تجريبية ويطلب حفظ البيانات كثيرًا، لأن النسخ المبكرة قد لا تحافظ على توافق ملفات الحفظ القديمة."
        ]
      },
      "providers": {
        "id": "providers",
        "title": "المزوّدون والصوت",
        "content": [
          "**لا يأتي Utsuwa بنموذج خاص به: بحسب شروطه تربط مزوّدًا بمفتاح API الخاص بك أو تشغّل نموذجًا على عتادك، ويذكر المطوّر خيارات سحابية وأخرى على الجهاز.**"
        ],
        "items": [
          "المحادثة: OpenAI وAnthropic وGoogle Gemini وxAI وDeepSeek في السحابة؛ وOllama وLM Studio على جهازك؛ وأي نقطة اتصال متوافقة مع OpenAI مثل OpenRouter أو Together أو vLLM. ومفتاح API اختياري للخوادم المحلية التي لا تتطلب مفتاحًا بحسب README.",
          "إخراج الصوت: ElevenLabs وOpenAI وFish Audio وLokutor كخدمات سحابية؛ وأصوات من خوادم متوافقة مع OpenAI مثل Kokoro-FastAPI؛ وOmniVoice الذي يصفه README بأنه نموذج تحويل نص إلى كلام يعمل على وحدة GPU أو CPU الخاصة بك.",
          "إدخال الصوت: خادم Whisper (Speaches أو faster-whisper-server أو whisper.cpp)، أو Groq أو OpenAI Whisper، أو واجهة Web Speech API في المتصفح.",
          "الصور: النماذج القادرة على فهم الصور، سحابية أو على الجهاز، تستطيع النظر إلى الصور التي ترفقها، ويمكن لنموذج رؤية منفصل وصف الصور لنموذج محادثة نصي فقط.",
          "الأدوات: خوادم MCP عبر HTTP أو stdio، مثل Home Assistant أو البحث على الويب عبر SearXNG؛ وبحسب ملاحظات الأمان يسأل التطبيق قبل كل استدعاء أداة افتراضيًا.",
          "العتاد: يذكر المطوّر أرقامًا إرشادية للذاكرة للنماذج المحلية المقترحة؛ انظر متطلبات العتاد."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة استخدام",
        "content": [
          "**يصف ملف README هذه الاستخدامات.**"
        ],
        "items": [
          "التحدث مع الصورة الرمزية كتابةً أو بزر التحدث وسماع الردود.",
          "إرفاق صورة ليطّلع عليها نموذج يدعم الرؤية.",
          "ربط خادم MCP مثل Home Assistant أو البحث في الويب عبر SearXNG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**من دليلي استكشاف الأخطاء والنماذج المحلية.**"
        ],
        "items": [
          "قائمة نماذج فارغة في المتصفح: يرفض Ollama المصدر؛ اضبط OLLAMA_ORIGINS وأعد تشغيله.",
          "ما زالت فارغة، غالبًا على Windows: جرّب http://127.0.0.1:11434 بدل localhost.",
          "زر الميكروفون لا يعمل على سطح المكتب: يلزم خادم محلي للتعرّف على الكلام أو مفتاح Groq أو OpenAI.",
          "عدم تصدير ملفات الحفظ: التطبيق تجريبي وقد لا تتوافق الإصدارات المبكرة."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر والترخيص",
        "content": [
          "**Utsuwa مجاني ومفتوح المصدر بحسب المطوّر، وشيفرته بترخيص GNU AGPL-3.0.**",
          "تقول الصفحة الرئيسية «Free and open source for macOS, Windows, Linux and the web»، وملف LICENSE في المستودع هو رخصة GNU Affero General Public License الإصدار 3. ولا تذكر الصفحات التي قرأتها PromptQuorum خطة مدفوعة أو اشتراكًا للتطبيق نفسه. ومع ذلك قد تنشأ تكاليف من المزوّدين الذين تربطهم: فخدمات النماذج السحابية والصوت والتفريغ النصي تحاسب وفق شروطها، والإعداد على الجهاز يحتاج إلى عتاد قادر على تشغيل النماذج.",
          "AGPL-3.0 ترخيص copyleft، لذا اقرأ ملف LICENSE قبل البناء على الشيفرة أو تشغيل نسخة معدّلة كخدمة. وتنص شروط الاستخدام على أن البرنامج يُقدَّم «كما هو» وتحدّ من مسؤولية المطوّر، وعلى أن نماذج الصور الرمزية وغيرها من الملفات التي تستوردها تبقى لك بموجب التراخيص التي جاءت بها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية وأسئلة مفتوحة",
        "content": [
          "**يقول المطوّر إن Utsuwa بلا حسابات ولا تحليلات ولا إعلانات، وإن المحادثات والذكريات والإعدادات ومفاتيح API تُخزَّن على جهازك.** وبحسب سياسة الخصوصية (سارية من 3 يوليو 2026) فإن ما يحدث للرسالة بعد ذلك يتوقف على المزوّد الذي تختاره. ما ينبغي وزنه:"
        ],
        "items": [
          "تطبيق سطح المكتب: بحسب سياسة الخصوصية تذهب الرسائل من جهازك مباشرة إلى مزوّدك ولا تمر عبر خوادم المطوّر.",
          "نسخة المتصفح: بحسب سياسة الخصوصية قد تُمرَّر الطلبات إلى المزوّدين السحابيين عبر خوادم المطوّر؛ ويقول إنه لا يخزّن الرسائل ولا مفاتيح API ولا يكتب محتوى المحادثات في سجلاته. وتضيف ملاحظات الأمان حدًا قدره 240 طلبًا في الدقيقة لكل عنوان IP في النسخة المستضافة.",
          "مزوّدون على الجهاز: مع Ollama أو LM Studio أو خادم Whisper على جهازك تقول السياسة إن المحادثات لا تغادر جهازك أو شبكتك المحلية أبدًا.",
          "الصوت: بحسب السياسة يذهب صوت الميكروفون مباشرة إلى مزوّد الصوت الذي تضبطه، ويقول المطوّر إنه لا يستقبله ولا يخزّنه.",
          "أطراف ثالثة مذكورة في السياسة: مزوّدو الذكاء الاصطناعي لديك، وCloudflare للاستضافة، وGitHub للشيفرة والإصدارات وفحص التحديثات، وHugging Face للتنزيل لمرة واحدة لنموذج التضمين.",
          "النسخ الاحتياطية: بحسب السياسة تُشفَّر النسخ الاحتياطية المحلية لسطح المكتب بمفتاح محفوظ على الحاسوب نفسه، وحذف رفيق لا يحذف نسخه الاحتياطية.",
          "العمر والمحتوى: تشترط الشروط بلوغ 18 عامًا وتقول إن Utsuwa ليس شخصًا ولا مختصًا؛ فمخرجاته ليست نصيحة طبية أو نفسية أو قانونية أو مالية وقد تكون غير دقيقة أو خيالية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Utsuwa مقابل البدائل",
        "content": [
          "هذه أدوات الرفقة ولعب الأدوار من الدليل هي المقارنة الطبيعية. يركّز Utsuwa على صورة رمزية VRM ثلاثية الأبعاد بصوت ونظام علاقة، بينما تختلف الأدوات الأخرى في تركيزها."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "نموذج السعر والترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "Utsuwa",
            "المنصات": "المتصفح وWindows وmacOS وLinux",
            "نموذج السعر والترخيص": "مجاني بحسب المطوّر، AGPL-3.0",
            "الفرق الرئيسي": "صورة VRM ثلاثية الأبعاد ونظام علاقة"
          },
          {
            "التطبيق": "[AIRI](/ar/power-local-llm/airi-review)",
            "المنصات": "المتصفح وWindows وmacOS وLinux",
            "نموذج السعر والترخيص": "مجاني جزئيًا بحسب المطوّر، MIT",
            "الفرق الرئيسي": "محادثة صوتية وLive2D وVRM وألعاب"
          },
          {
            "التطبيق": "[Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review)",
            "المنصات": "Windows وmacOS وLinux",
            "نموذج السعر والترخيص": "مجاني بحسب المطوّر، MIT",
            "الفرق الرئيسي": "محادثة صوتية بصورة Live2D"
          },
          {
            "التطبيق": "[SillyTavern](/ar/local-llms/sillytavern-review)",
            "المنصات": "المتصفح وWindows وmacOS وLinux",
            "نموذج السعر والترخيص": "مجاني بحسب المطوّر، AGPL-3.0",
            "الفرق الرئيسي": "واجهة محادثة شخصيات مع lorebooks"
          }
        ],
        "note": "تتغير الميزات والأسعار؛ تحقق من كل مشروع قبل أن تقرر."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "من يصنع Utsuwa؟",
            "a": "شركة Juice Boxx Games LLC، التي تصفها سياسة الخصوصية وشروط الاستخدام بأنها شركة ذات مسؤولية محدودة تأسست في ولاية أوهايو بالولايات المتحدة. وتحدد الشروط قانون أوهايو ومحاكمها. والشيفرة في مستودع JuiceBoxxGames/utsuwa على GitHub، وحقل الصفحة الرئيسية فيه يشير إلى utsuwa.ai."
          },
          {
            "q": "هل يعمل Utsuwa على جهازي؟",
            "a": "يعمل التطبيق نفسه في متصفحك أو على سطح مكتبك. وبحسب المطوّر تأتي نماذج الذكاء الاصطناعي من المزوّدين الذين تربطهم: خدمات سحابية مثل OpenAI أو Anthropic، أو خيارات على الجهاز مثل Ollama وLM Studio، ويصف README إعدادًا يعمل دون اتصال بالكامل بنموذج وصوت وتفريغ نصي على الجهاز."
          },
          {
            "q": "هل Utsuwa مجاني؟",
            "a": "بحسب المطوّر نعم: تقول الصفحة الرئيسية إنه مجاني ومفتوح المصدر، والشيفرة بترخيص AGPL-3.0. ولا تذكر الصفحات التي قرأتها PromptQuorum خطة مدفوعة، لكن مزوّدي النماذج والصوت والتفريغ النصي الذين تربطهم قد يتقاضون رسومًا وفق شروطهم."
          },
          {
            "q": "ما المنصات التي يدعمها Utsuwa؟",
            "a": "بحسب صفحة التنزيل: نسخة متصفح على app.utsuwa.ai ونسخ لسطح المكتب على macOS وWindows 10 و11 وLinux. ويصف المطوّر تطبيق سطح المكتب بأنه تجريبي وغير موقّع. ولا يُذكر تطبيق لـ iPhone أو Android."
          },
          {
            "q": "هل توجد عملة مشفّرة رسمية لـ Utsuwa؟",
            "a": "لا. يقول README وشروط الاستخدام إن Utsuwa ليس له مشروع عملة مشفّرة أو رمز أو NFT أو بلوكتشين، وإن من يدّعي غير ذلك لا علاقة له بالمشروع."
          },
          {
            "q": "هل يرسل Utsuwa محادثاتي إلى أي مكان؟",
            "a": "بحسب سياسة الخصوصية تذهب رسائل تطبيق سطح المكتب مباشرة إلى المزوّد الذي تختاره، وقد تمر طلبات نسخة المتصفح إلى المزوّدين السحابيين عبر خوادم المطوّر دون تخزين، ومع مزوّدين على الجهاز تبقى المحادثات على جهازك أو شبكتك المحلية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يبدو Utsuwa رفيقًا مفتوح المصدر معقولًا للتجربة إذا أردت صورة رمزية VRM ثلاثية الأبعاد بصوت وذاكرة، وكنت بالغًا، ولا تمانع ربط مزوّدي النماذج بنفسك، سحابيين أو على الجهاز، في المتصفح أو في النسخة التجريبية لسطح المكتب.",
          "التحفظات: يصف المطوّر البرنامج بأنه تجريبي ونسخ سطح المكتب بأنها غير موقّعة، وتتوقف الخصوصية على المزوّدين الذين تربطهم. وإن احتجت اليوم إلى تطبيق جوال أو صور Live2D فقارن البدائل أعلاه."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Utsuwa](https://www.utsuwa.ai) — وصف المنتج والمنصات وبيان السعر والترخيص.",
          "[صفحة التنزيل](https://www.utsuwa.ai/download) — نسخ سطح المكتب والإصدار.",
          "[سياسة الخصوصية](https://www.utsuwa.ai/privacy) — تدفق البيانات والصوت والنسخ الاحتياطية والأطراف الثالثة والجهة المشغّلة، سارية من 3 يوليو 2026.",
          "[شروط الاستخدام](https://www.utsuwa.ai/terms) — الحد الأدنى للعمر وإخلاء المسؤولية والقانون الواجب التطبيق، سارية من 3 يوليو 2026.",
          "[توثيق Utsuwa](https://docs.utsuwa.ai) — أدلة إعداد المحادثة والصوت والتفريغ النصي على الجهاز.",
          "[Utsuwa على GitHub](https://github.com/JuiceBoxxGames/utsuwa) — الشيفرة المصدرية وREADME وخارطة الطريق وملف LICENSE بترخيص AGPL-3.0 وملاحظات الأمان.",
          "[الإصدار v0.24.0](https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0) — ملفات الإصدار وملاحظاته بتاريخ 18 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة AIRI](/ar/power-local-llm/airi-review) — رفيق مفتوح المصدر بمحادثة صوتية وشخصيات Live2D أو VRM.",
          "[مراجعة Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review) — رفيق محادثة صوتية مستضاف ذاتيًا بصورة Live2D.",
          "[مراجعة SillyTavern](/ar/local-llms/sillytavern-review) — واجهة محادثة شخصيات مع lorebooks.",
          "[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/utsuwa-review-hero-ko.webp",
    "title": "Utsuwa 리뷰: 오프라인으로도 돌아가는 3D AI 컴패니언",
    "seoTitle": "Utsuwa AI 리뷰: 오프라인 가능한 3D 컴패니언",
    "intro": "Utsuwa는 개발사 Juice Boxx Games LLC에 따르면 언어 모델에 3D VRM 아바타, 음성, 기억을 더해 주는 오픈소스 AI 컴패니언 앱입니다. 브라우저에서 쓰거나 macOS, Windows, Linux용 데스크톱 베타로 설치할 수 있습니다. 이 리뷰는 개발사가 공개한 내용, 연결하는 제공자에 따라 데이터가 어디로 가는지, 그리고 확인되지 않은 부분을 정리합니다.",
    "metaDescription": "Utsuwa 리뷰: 무료 오픈소스(AGPL-3.0) 3D AI 컴패니언. 개발사에 따르면 Ollama·LM Studio로 오프라인 실행. 설정, RAM 기준, 개인정보.",
    "twitterDescription": "Utsuwa 리뷰: 3D VRM 아바타, 음성, 기억을 갖춘 오픈소스 AI 컴패니언. 개발사에 따르면 클라우드 또는 기기 내 제공자를 연결할 수 있습니다.",
    "audience": "3D 아바타와 음성을 갖춘 오픈소스 AI 컴패니언을 찾고, 모델 제공자를 직접 고르고 설정할 수 있으며, 개발사 이용 약관이 요구하는 만 18세 이상인 취미 사용자.",
    "readTime": "7분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Utsuwa review",
    "targetKeywords": [
      "Utsuwa 리뷰",
      "Utsuwa AI 컴패니언",
      "오픈소스 AI 컴패니언",
      "VRM AI 컴패니언",
      "AI 컴패니언 Ollama",
      "Utsuwa 다운로드"
    ],
    "current_models_mentioned": [],
    "leadAnswerBlock": "**개발사에 따르면 3D AI 컴패니언 Utsuwa는 Ollama나 LM Studio의 모델, 로컬 음성 합성과 전사로 완전히 오프라인 실행할 수 있습니다.** 무료 오픈소스(AGPL-3.0)이며 브라우저 또는 macOS·Windows·Linux용 베타 데스크톱 앱으로 씁니다. 클라우드 제공자를 쓰면 대화가 그쪽으로 전송됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "3D 아바타를 갖춘 오픈소스 AI 컴패니언으로서 Utsuwa를 써 볼 만합니까?",
        "answer": "네, 써 볼 만합니다. 개발사에 따르면 로컬 제공자로 오프라인 실행이 가능합니다. 아바타와 음성을 갖춘 맞춤형 컴패니언을 원하고 직접 모델 제공자를 준비할 수 있다면 써 볼 만합니다. 개발사는 소프트웨어를 베타, 데스크톱 빌드를 서명되지 않은 것으로 표기하며, 개인정보 보호는 연결하는 제공자에 따라 달라집니다.",
        "bullets": [
          "app.utsuwa.ai의 브라우저 버전으로 시작하거나 GitHub Releases에서 데스크톱 베타를 설치하십시오. 개발사에 따르면 데스크톱 빌드는 서명되지 않아 처음 실행할 때 운영체제가 경고를 표시합니다.",
          "개인정보 보호는 구성에 달려 있습니다. 개발사에 따르면 데스크톱 앱의 요청은 선택한 제공자로 직접 전송되며, 모델·음성·전사를 모두 기기에서 실행하면 모든 데이터가 기기에 머뭅니다.",
          "개발사는 이 앱이 만 18세 이상 성인을 위한 것이라고 밝히며, 연애 시뮬레이션 스타일의 선택형 관계 메커니즘을 설명합니다."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Utsuwa 받기",
        "anchor": "get-it"
      },
      {
        "label": "로컬 모델로 Utsuwa 설정하기",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Utsuwa란",
        "anchor": "what-is-utsuwa"
      },
      {
        "label": "제공자와 음성",
        "anchor": "providers"
      },
      {
        "label": "사용 예",
        "anchor": "usage"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "pricing"
      },
      {
        "label": "개인정보와 남은 질문",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Utsuwa는 개발사에 따르면 언어 모델에 3D VRM 아바타, 음성, 지속되는 기억을 더해 주는 오픈소스 AI 컴패니언으로, 브라우저 또는 데스크톱 베타로 사용합니다."
          },
          {
            "type": "plain-terms",
            "text": "브라우저에서 Utsuwa를 열거나 데스크톱 베타를 설치하고, 원하는 모델 제공자를 연결해 움직이는 캐릭터와 대화합니다. 개발사에 따르면 캐릭터는 사용자를 기억합니다. 모델이 기기에서 실행되는지 클라우드에서 실행되는지는 연결하는 제공자에 달려 있습니다."
          }
        ],
        "items": [
          "가격과 라이선스: 개발사에 따르면 무료 오픈소스이며, 저장소는 AGPL-3.0입니다.",
          "AI가 실행되는 곳(개발사에 따름): 제공자는 직접 준비합니다. 클라우드로는 OpenAI, Anthropic, Google, xAI, DeepSeek 등이 있고, 기기에서는 Ollama, LM Studio, Whisper 서버, 로컬 음성 합성 등이 있으며, README는 완전한 오프라인 구성도 설명합니다.",
          "플랫폼: app.utsuwa.ai의 브라우저 버전과 macOS, Windows, Linux용 데스크톱 빌드. 개발사는 데스크톱 앱을 베타이며 서명되지 않은 것으로 표기합니다.",
          "README가 밝히는 기능: VRM 아바타, 음성 입력과 출력, 립싱크, 연애 시뮬레이션 스타일의 단계가 있는 관계 시스템, 의미 기반 기억, 포토 모드, MCP 도구, 데스크톱 오버레이.",
          "개발사: Juice Boxx Games LLC. 개인정보 처리방침과 이용 약관은 미국 오하이오주에서 설립된 유한책임회사라고 설명합니다. 약관에 따르면 이 앱은 만 18세 이상 성인을 위한 것입니다.",
          "활동: 버전 0.24.0은 2026년 12월 18일에 공개되었고 GitHub의 마지막 변경은 2026년 12월 21일이므로 방치된 프로젝트 경고는 해당하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "음성 입력, 음성 출력, 사진은 연결한 클라우드 제공자에게 오디오, 텍스트 또는 이미지를 보낼 수 있으며, 이 앱은 개인적이고 때로는 연애적인 대화를 전제로 만들어졌습니다. 다른 사람의 목소리를 녹음하기 전에 동의와 직장 규정을 확인하고, 선택한 제공자가 사용자가 말한 내용을 처리할 수 있음을 유의하십시오. 이는 일반 정보이며 법률 자문이 아닙니다."
          },
          {
            "type": "note",
            "text": "PromptQuorum은 Utsuwa를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 문서, 웹사이트, 약관 페이지를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Utsuwa 받기",
        "content": [
          "**Utsuwa는 브라우저에서 열거나 GitHub Releases에서 데스크톱 앱으로 설치할 수 있으며, 개발사는 데스크톱 앱을 베타로 표기합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[utsuwa.ai](https://www.utsuwa.ai)"
          },
          {
            "항목": "브라우저 버전",
            "링크": "[app.utsuwa.ai](https://app.utsuwa.ai)"
          },
          {
            "항목": "데스크톱 다운로드(GitHub Releases)",
            "링크": "[Utsuwa 릴리스](https://github.com/JuiceBoxxGames/utsuwa/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[JuiceBoxxGames/utsuwa](https://github.com/JuiceBoxxGames/utsuwa)"
          },
          {
            "항목": "문서",
            "링크": "[docs.utsuwa.ai](https://docs.utsuwa.ai)"
          }
        ],
        "note": "다운로드 페이지에는 macOS용 유니버설 .dmg(Apple 실리콘과 Intel), Windows 10·11용 x64 .exe 설치 프로그램, Linux용 .AppImage, .deb, .rpm 패키지가 나와 있습니다. README에 따르면 베타 빌드는 서명되지 않아 처음 실행할 때 운영체제가 경고를 표시하며, 진행 방법은 README의 설치 안내에 있습니다. 실행하기 전에 설치 프로그램의 출처를 확인하십시오. 앱 인터페이스는 영어, 일본어, 러시아어로 제공되며 한국어는 README의 언어 목록에 없습니다."
      },
      "setup": {
        "id": "setup",
        "title": "로컬 모델로 Utsuwa 설정하기",
        "content": [
          "**프로젝트의 로컬 LLM 가이드를 따른 단계입니다.**"
        ],
        "numberedItems": [
          {
            "title": "앱 또는 브라우저 선택",
            "whyItMatters": "GitHub Releases에서 데스크톱 베타를 설치하거나 app.utsuwa.ai를 엽니다."
          },
          {
            "title": "모델 실행",
            "whyItMatters": "`ollama serve`로 Ollama를 켜고 `ollama pull llama3.2`를 실행하거나, LM Studio에서 서버를 시작합니다."
          },
          {
            "title": "웹 버전 허용",
            "whyItMatters": "브라우저 버전은 `OLLAMA_ORIGINS=https://app.utsuwa.ai`로 Ollama를 실행합니다. 현재 데스크톱 앱은 설정이 필요 없습니다."
          },
          {
            "title": "모델 선택",
            "whyItMatters": "설정에서 LLM Model을 열고 Chat을 켠 뒤 Ollama 또는 LM Studio와 모델을 고릅니다."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어 요구 사항",
        "content": [
          "**개발사 가이드는 추천 모델의 RAM 수치를 제시합니다.**"
        ],
        "items": [
          "Llama 3.2 3B(약 2GB)와 Phi-3 3.8B: RAM 8GB.",
          "Llama 3.1 8B와 Mistral 7B: RAM 16GB.",
          "로컬 음성 합성·전사 서버는 별도 자원이 필요합니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Utsuwa"
        ],
        "rows": [
          {
            "항목": "버전",
            "Utsuwa": "0.24.0(2026년 12월 18일)"
          },
          {
            "항목": "최근 업데이트",
            "Utsuwa": "2026년 12월 21일(GitHub 마지막 변경)"
          },
          {
            "항목": "라이선스",
            "Utsuwa": "AGPL-3.0"
          },
          {
            "항목": "가격",
            "Utsuwa": "무료(개발사에 따름)"
          },
          {
            "항목": "플랫폼",
            "Utsuwa": "브라우저, macOS, Windows 10/11, Linux"
          },
          {
            "항목": "AI 실행 위치",
            "Utsuwa": "연결한 제공자(개발사에 따름)"
          },
          {
            "항목": "오프라인 사용",
            "Utsuwa": "기기 내 제공자 사용 시 가능(개발사에 따름)"
          },
          {
            "항목": "아바타",
            "Utsuwa": "3D VRM 모델, Live2D는 계획 중"
          },
          {
            "항목": "MCP 도구",
            "Utsuwa": "지원(README에 따름)"
          },
          {
            "항목": "상태",
            "Utsuwa": "베타(README에 따름)"
          },
          {
            "항목": "대상",
            "Utsuwa": "만 18세 이상(약관에 따름)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-utsuwa",
        "title": "Utsuwa란",
        "content": [
          "**Utsuwa는 언어 모델에 3D VRM 아바타, 음성, 대화 사이에도 남는 기억을 더해 주는 AI 컴패니언 앱입니다.** README에 따르면 이름은 일본어로 “그릇”을 뜻하며, AI가 시각적으로 깃드는 용기라는 의미입니다. 이용 약관은 움직이는 캐릭터를 표시하고 AI 모델에 연결하는 소프트웨어로, 교감, 창작, 즐거움을 위해 만들어졌다고 설명합니다.",
          "README의 기능 목록에는 궤도 카메라가 있는 VRM 아바타, 아바타의 머리를 따라다니는 말풍선, 음성 오디오에 맞춘 립싱크, 기분 표정, 터치 반응, 포즈와 필터가 있는 포토 모드, WebXR 지원 기기의 AR 모드, 사용자 지정 애니메이션, 컴패니언이 스스로 설정하는 알림이 있습니다. 이미지를 보여 주는 기능은 이미지를 이해하는 모델에서 작동합니다.",
          "채팅 위에는 README가 컴패니언 시스템이라고 부르는 구조가 있습니다. 애정, 신뢰, 친밀감, 편안함, 존중이라는 여러 축으로 관계를 추적하고, “Stranger”에서 “Soulmate”까지 여덟 단계, 시간에 따라 변하는 기분, 비주얼 노벨 스타일의 이벤트를 갖춥니다. README는 연애 시뮬레이션에서 착안한 이 메커니즘을 선택 사항이라고 설명합니다.",
          "기억: README에 따르면 사실은 벡터 임베딩으로 색인되어 컴패니언이 의미로 기억을 찾으며, 임베딩은 Transformers.js로 사용자의 기기에서 계산되어 API 호출이 없습니다. 개인정보 처리방침은 임베딩 모델을 Hugging Face에서 한 번 내려받는다고 덧붙이며, README는 대화와 기억이 기기의 IndexedDB에 저장된다고 밝힙니다.",
          "데스크톱 베타에는 컴패니언을 다른 창 위에 띄우는 투명 오버레이, 푸시투토크를 포함한 전역 단축키, 대화와 기억이 분리된 여러 컴패니언 프로필, 로컬 백업이 추가됩니다. README에 따르면 인터페이스 언어는 영어, 일본어, 러시아어입니다.",
          "GitHub에 따르면 저장소는 2026년 1월에 만들어졌고, 2026년 1월 27일의 버전 0.2.0부터 2026년 12월 18일의 버전 0.24.0까지 릴리스되었습니다. README는 앱이 베타임을 경고하며, 초기 버전은 이전 저장 파일과 호환되지 않을 수 있으니 데이터를 자주 저장하라고 안내합니다."
        ]
      },
      "providers": {
        "id": "providers",
        "title": "제공자와 음성",
        "content": [
          "**Utsuwa는 자체 모델을 포함하지 않습니다. 약관에 따르면 자신의 API 키로 제공자를 연결하거나 자신의 하드웨어에서 모델을 실행하며, 개발사는 클라우드와 기기 내 선택지를 모두 제시합니다.**"
        ],
        "items": [
          "채팅: 클라우드의 OpenAI, Anthropic, Google Gemini, xAI, DeepSeek, 자신의 컴퓨터에서 실행하는 Ollama와 LM Studio, 그리고 OpenRouter, Together, vLLM 같은 OpenAI 호환 엔드포인트. README에 따르면 키가 필요 없는 로컬 서버에서는 API 키가 선택 사항입니다.",
          "음성 출력: 클라우드 서비스인 ElevenLabs, OpenAI, Fish Audio, Lokutor, Kokoro-FastAPI 같은 OpenAI 호환 서버의 음성, 그리고 README가 사용자의 GPU 또는 CPU에서 실행되는 음성 합성 모델로 설명하는 OmniVoice.",
          "음성 입력: Whisper 서버(Speaches, faster-whisper-server, whisper.cpp), Groq 또는 OpenAI Whisper, 브라우저의 Web Speech API.",
          "이미지: 이미지를 이해하는 모델(클라우드 또는 기기 내)은 첨부한 사진을 볼 수 있으며, 별도의 비전 모델이 텍스트 전용 채팅 모델을 위해 이미지를 설명할 수도 있습니다.",
          "도구: HTTP 또는 stdio 방식의 MCP 서버(예: Home Assistant, SearXNG를 통한 웹 검색). 보안 안내에 따르면 앱은 기본적으로 도구를 호출할 때마다 확인을 요청합니다.",
          "하드웨어: 개발사는 추천 로컬 모델의 RAM 기준을 제시합니다. ‘하드웨어 요구 사항’을 보세요."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예",
        "content": [
          "**README가 설명하는 용도입니다.**"
        ],
        "items": [
          "텍스트나 푸시투토크로 아바타와 대화하고 음성 답변을 듣습니다.",
          "사진을 첨부해 비전 지원 모델이 보게 합니다.",
          "Home Assistant나 SearXNG 웹 검색 같은 MCP 서버를 연결합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": [
          "**문제 해결 및 로컬 LLM 가이드에서 가져왔습니다.**"
        ],
        "items": [
          "브라우저 버전의 모델 목록이 비어 있음: Ollama가 출처를 거부합니다. OLLAMA_ORIGINS를 설정하고 다시 시작하세요.",
          "계속 비어 있음(주로 Windows): localhost 대신 http://127.0.0.1:11434 를 써 보세요.",
          "데스크톱에서 마이크 버튼 무반응: 로컬 음성 인식 서버나 Groq·OpenAI 키가 필요합니다.",
          "저장 파일을 내보내지 않음: 베타이므로 초기 버전은 호환되지 않을 수 있습니다."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "가격과 라이선스",
        "content": [
          "**Utsuwa는 개발사에 따르면 무료 오픈소스이며, 코드는 GNU AGPL-3.0입니다.**",
          "홈페이지에는 “Free and open source for macOS, Windows, Linux and the web”라고 적혀 있고, 저장소의 LICENSE 파일은 GNU Affero General Public License 버전 3입니다. PromptQuorum이 읽은 페이지에는 앱 자체의 유료 요금제나 구독에 대한 언급이 없습니다. 다만 연결하는 제공자에서 비용이 발생할 수 있습니다. 클라우드 모델, 음성, 전사 서비스는 각자의 약관에 따라 과금하며, 기기 내 구성에는 모델을 실행할 수 있는 하드웨어가 필요합니다.",
          "AGPL-3.0은 카피레프트 라이선스이므로, 코드를 기반으로 개발하거나 수정본을 서비스로 운영하기 전에 LICENSE 파일을 읽으십시오. 이용 약관은 소프트웨어가 “있는 그대로” 제공되며 개발사의 책임이 제한된다고 밝히고, 가져온 아바타 모델과 기타 자산은 원래 라이선스에 따라 사용자의 것으로 남는다고 설명합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 남은 질문",
        "content": [
          "**개발사는 Utsuwa에 계정, 분석, 광고가 없으며 대화, 기억, 설정, API 키가 사용자의 기기에 저장된다고 밝힙니다.** 개인정보 처리방침(2026년 7월 3일 시행)에 따르면 메시지가 이후 어떻게 처리되는지는 선택한 제공자에 달려 있습니다. 따져 볼 점은 다음과 같습니다."
        ],
        "items": [
          "데스크톱 앱: 개인정보 처리방침에 따르면 메시지는 사용자의 기기에서 제공자로 직접 전송되며 개발사 서버를 거치지 않습니다.",
          "브라우저 버전: 개인정보 처리방침에 따르면 클라우드 제공자로 가는 요청은 개발사 서버를 거쳐 중계될 수 있으며, 개발사는 메시지나 API 키를 저장하지 않고 대화 내용을 로그에 기록하지 않는다고 밝힙니다. 보안 안내에는 호스팅 버전에서 IP 주소당 분당 240건의 요청 제한이 있다고 적혀 있습니다.",
          "기기 내 제공자: Ollama, LM Studio 또는 사용자의 컴퓨터에서 실행하는 Whisper 서버를 쓰면 대화가 사용자의 컴퓨터나 로컬 네트워크를 벗어나지 않는다고 방침이 밝힙니다.",
          "음성: 방침에 따르면 마이크 오디오는 설정한 음성 제공자로 직접 전송되며, 개발사는 이를 수신하거나 저장하지 않는다고 밝힙니다.",
          "방침에 언급된 제3자: 사용자의 AI 제공자, 호스팅을 맡는 Cloudflare, 소스·릴리스·업데이트 확인을 담당하는 GitHub, 임베딩 모델을 한 번 내려받게 하는 Hugging Face.",
          "백업: 방침에 따르면 데스크톱의 로컬 백업은 같은 컴퓨터에 보관된 키로 암호화되며, 컴패니언을 삭제해도 그 백업은 삭제되지 않습니다.",
          "연령과 콘텐츠: 약관은 만 18세 이상을 요구하며 Utsuwa는 사람도 전문가도 아니라고 밝힙니다. 출력은 의료, 정신 건강, 법률, 금융 조언이 아니며 부정확하거나 허구일 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Utsuwa와 대안 비교",
        "content": [
          "디렉터리의 컴패니언·롤플레이 도구가 자연스러운 비교 대상입니다. Utsuwa는 음성이 있는 3D VRM 아바타와 관계 시스템에 초점을 두고, 다른 도구는 초점이 다릅니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격 모델과 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "Utsuwa",
            "플랫폼": "브라우저, Windows, macOS, Linux",
            "가격 모델과 라이선스": "개발사에 따르면 무료, AGPL-3.0",
            "주요 차이": "3D VRM 아바타, 관계 시스템"
          },
          {
            "앱": "[AIRI](/ko/power-local-llm/airi-review)",
            "플랫폼": "브라우저, Windows, macOS, Linux",
            "가격 모델과 라이선스": "개발사에 따르면 프리미엄, MIT",
            "주요 차이": "음성 채팅, Live2D·VRM, 게임 연동"
          },
          {
            "앱": "[Open-LLM-VTuber](/ko/power-local-llm/open-llm-vtuber-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 모델과 라이선스": "개발사에 따르면 무료, MIT",
            "주요 차이": "Live2D 아바타 음성 채팅"
          },
          {
            "앱": "[SillyTavern](/ko/local-llms/sillytavern-review)",
            "플랫폼": "브라우저, Windows, macOS, Linux",
            "가격 모델과 라이선스": "개발사에 따르면 무료, AGPL-3.0",
            "주요 차이": "로어북이 있는 캐릭터 채팅"
          }
        ],
        "note": "기능과 가격은 바뀝니다. 결정하기 전에 각 프로젝트를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Utsuwa는 누가 만듭니까?",
            "a": "Juice Boxx Games LLC입니다. 개인정보 처리방침과 이용 약관은 미국 오하이오주에서 설립된 유한책임회사라고 설명하며, 약관은 오하이오주 법과 오하이오주 법원을 정합니다. 코드는 GitHub의 JuiceBoxxGames/utsuwa 저장소에 있으며, 홈페이지 항목은 utsuwa.ai를 가리킵니다."
          },
          {
            "q": "Utsuwa는 제 기기에서 실행됩니까?",
            "a": "앱 자체는 브라우저나 데스크톱에서 실행됩니다. 개발사에 따르면 AI 모델은 사용자가 연결하는 제공자에게서 오며, OpenAI나 Anthropic 같은 클라우드 서비스 또는 Ollama, LM Studio 같은 기기 내 선택지가 있습니다. README는 모델, 음성, 전사를 모두 기기에서 실행하는 완전한 오프라인 구성도 설명합니다."
          },
          {
            "q": "Utsuwa는 무료입니까?",
            "a": "개발사에 따르면 그렇습니다. 홈페이지는 무료 오픈소스라고 밝히며 코드는 AGPL-3.0입니다. PromptQuorum이 읽은 페이지에는 유료 요금제가 없지만, 연결하는 모델·음성·전사 제공자는 각자의 약관에 따라 요금을 청구할 수 있습니다."
          },
          {
            "q": "Utsuwa는 어떤 플랫폼을 지원합니까?",
            "a": "다운로드 페이지에 따르면 app.utsuwa.ai의 브라우저 버전과 macOS, Windows 10·11, Linux용 데스크톱 빌드입니다. 개발사는 데스크톱 앱을 베타이며 서명되지 않은 것으로 표기합니다. iPhone이나 Android 앱은 나와 있지 않습니다."
          },
          {
            "q": "Utsuwa 공식 암호화폐가 있습니까?",
            "a": "없습니다. README와 이용 약관은 Utsuwa에 암호화폐, 토큰, NFT, 블록체인 프로젝트가 없으며 달리 주장하는 사람은 프로젝트와 무관하다고 밝힙니다."
          },
          {
            "q": "Utsuwa는 제 대화를 어딘가로 보냅니까?",
            "a": "개인정보 처리방침에 따르면 데스크톱 앱의 메시지는 선택한 제공자로 직접 가고, 브라우저 버전에서 클라우드 제공자로 가는 요청은 저장 없이 개발사 서버를 거칠 수 있으며, 기기 내 제공자를 쓰면 대화가 컴퓨터나 로컬 네트워크에 머뭅니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "음성과 기억을 갖춘 3D VRM 아바타를 원하고, 성인이며, 클라우드든 기기 내든 직접 모델 제공자를 연결하는 데 부담이 없다면 Utsuwa는 브라우저나 데스크톱 베타에서 써 볼 만한 오픈소스 컴패니언으로 보입니다.",
          "유보할 점: 개발사는 소프트웨어를 베타, 데스크톱 빌드를 서명되지 않은 것으로 표기하며, 개인정보 보호는 연결하는 제공자에 달려 있습니다. 지금 모바일 앱이나 Live2D 아바타가 필요하면 위 대안을 비교하세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Utsuwa 웹사이트](https://www.utsuwa.ai) — 제품 설명, 플랫폼, 가격과 라이선스 관련 설명.",
          "[다운로드 페이지](https://www.utsuwa.ai/download) — 데스크톱 빌드와 버전.",
          "[개인정보 처리방침](https://www.utsuwa.ai/privacy) — 데이터 흐름, 음성, 백업, 제3자, 운영 주체. 2026년 7월 3일 시행.",
          "[이용 약관](https://www.utsuwa.ai/terms) — 연령 제한, 면책, 준거법. 2026년 7월 3일 시행.",
          "[Utsuwa 문서](https://docs.utsuwa.ai) — 기기 내 채팅·음성·전사 구성 가이드.",
          "[GitHub의 Utsuwa](https://github.com/JuiceBoxxGames/utsuwa) — 소스 코드, README, 로드맵, AGPL-3.0 LICENSE, 보안 안내.",
          "[릴리스 v0.24.0](https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0) — 2026년 12월 18일 릴리스 파일과 노트."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AIRI 리뷰](/ko/power-local-llm/airi-review) — 음성 채팅과 Live2D·VRM 캐릭터를 갖춘 오픈소스 컴패니언.",
          "[Open-LLM-VTuber 리뷰](/ko/power-local-llm/open-llm-vtuber-review) — Live2D 아바타가 있는 자체 호스팅 음성 채팅 컴패니언.",
          "[SillyTavern 리뷰](/ko/local-llms/sillytavern-review) — 로어북이 있는 캐릭터 채팅 프런트엔드.",
          "[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
