// LLM Vision Review: Camera Analysis for Home Assistant With Vision LLMs
// Slug: llm-vision-review
// Companion to: home-assistant-assist-review, ollama-review
// Sources: llmvision.org (home page and /glimpse), github.com/valentinfrlch/ha-llmvision (README, licence, manifest, commits, release v1.7.2 of
// 2026-09-03) and its PRIVACY.md (effective 2026-02-15), plus the documentation, Glimpse-v1 model card, Ollama library, pre-release v1.7.3-beta.1 and Frigate docs, all re-checked 2026-12-18 — no hands-on testing. The integration has no price of its own;
// cloud-provider pricing is not quoted. Translations produced under docs/geo-translation.md (geo-translation: APPLIED).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/llm-vision-review-hero-en.webp",
    "title": "LLM Vision Review: Camera Analysis for Home Assistant With Vision LLMs",
    "seoTitle": "LLM Vision Home Assistant Review: Camera Analysis",
    "intro": "LLM Vision is a free Home Assistant integration that sends camera images, video clips and Frigate events to a multimodal language model and returns a text description that notifications, automations and an event timeline can use. It does no AI work itself: you connect a provider, either Ollama, Open WebUI or LocalAI on your own hardware or a cloud service. The maker is Valentin Fröhlich. This review is based on the [website](https://llmvision.org), the [documentation](https://llm-vision.gitbook.io/getting-started), the [GitHub repository](https://github.com/valentinfrlch/ha-llmvision) with its releases and privacy file, and the Glimpse-v1 model pages; PromptQuorum has not tested the integration hands-on.",
    "metaDescription": "LLM Vision review: a free Home Assistant integration that describes camera images, video and Frigate events with a vision LLM, local or cloud. Apache-2.0.",
    "twitterDescription": "LLM Vision review: Home Assistant camera analysis with a vision LLM you choose, from Ollama on your own hardware to cloud APIs. What the sources confirm and what they leave open.",
    "audience": "Home Assistant owners with cameras or Frigate who want to know what LLM Vision does, which AI providers it needs, where the images go and which claims the sources leave open.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LLM Vision review",
    "targetKeywords": [
      "llm vision review",
      "llm vision home assistant",
      "home assistant camera ai",
      "home assistant ollama vision",
      "frigate llm integration",
      "local vision llm security camera",
      "llmvision hacs",
      "llm camera app",
      "llmvision"
    ],
    "current_models_mentioned": [
      "Glimpse-v1",
      "gemma3:12b"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LLM Vision (version 1.7.2) is a free, Apache-2.0 Home Assistant integration that has a vision-capable language model describe camera images, videos, live streams and Frigate events.** It ships without a model: you connect a local or cloud AI provider.",
    "quickAnswerTop": {
      "en": {
        "question": "Do camera images stay on my network with LLM Vision?",
        "answer": "Only if you pick a local provider. The integration sends frames to whichever provider you configure: with Ollama, Open WebUI or LocalAI on your own hardware they stay with you, with a cloud provider they go to that company's servers. The privacy file says the integration itself has no telemetry. Exceptions: a cloud fallback provider, or a local server that forwards to a cloud model, still sends frames out.",
        "bullets": [
          "Four actions cover the inputs: Images, Videos, Streams and Data, which updates a Home Assistant entity from an image.",
          "A built-in downscaler lowers image resolution to cut token use and cost.",
          "Results can appear on the dashboard through a Timeline Card and a Preview Card."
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
        "label": "What Is LLM Vision?",
        "anchor": "what-is-llm-vision"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Get Started",
        "anchor": "getting-started"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Notifications and Automations",
        "anchor": "notifications-and-automations"
      },
      {
        "label": "Recommended Local Models",
        "anchor": "local-models"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "LLM Vision is a Home Assistant integration that lets a vision LLM describe camera images, video and Frigate events, with the model supplied by a local or cloud provider you choose."
          },
          {
            "type": "plain-terms",
            "text": "Your camera or Frigate hands a picture to an AI model that you set up separately, and the answer comes back as text that Home Assistant can show, store or act on."
          }
        ],
        "items": [
          "Maintenance: version 1.7.2 (3 September 2026) is the latest stable release; the pre-release 1.7.3-beta.1 followed on 6 November 2026 and its branch received commits up to 12 November 2026, so no stale-project warning applies.",
          "Cost: the integration is free; cloud providers bill under their own terms (some have free tiers).",
          "AI: no model is bundled, you connect a provider of your choice.",
          "Privacy: the privacy file states that the integration contains no telemetry; where frames go depends on your provider, see Data Flow and Privacy.",
          "Maker: an individual developer, Valentin Fröhlich, who says the project is not endorsed by or associated with any of the listed providers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on llmvision.org, the documentation, the GitHub repository, its privacy file and the Glimpse-v1 model pages. PromptQuorum has not installed, run or benchmarked the integration, so speed, detection accuracy and description quality are not assessed."
          }
        ]
      },
      "overview": {
        "id": "what-is-llm-vision",
        "title": "What Is LLM Vision?",
        "content": [
          "**LLM Vision is a custom integration for Home Assistant that passes images from cameras, image entities, video files and Frigate events to a multimodal language model.** The site calls it \"Visual Intelligence for your Home\", and the GitHub repository was created on 14 May 2024.",
          "It is an add-on for an existing smart-home setup, not a standalone app: you need a running Home Assistant, the HACS community store and an AI provider. The maker is Valentin Fröhlich, credited in the site's copyright line; the repository lists a second code owner on GitHub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**LLM Vision installs from HACS inside Home Assistant; there is no separate download, store app or installer.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Install",
            "How to get it": "[LLM Vision on GitHub](https://github.com/valentinfrlch/ha-llmvision), added through HACS"
          },
          {
            "Option": "Setup",
            "How to get it": "Add it under Devices & services, set up the /media folder for snapshots, then add an AI provider entry"
          },
          {
            "Option": "Local providers",
            "How to get it": "Ollama, Open WebUI or LocalAI on your own hardware"
          },
          {
            "Option": "Cloud providers",
            "How to get it": "OpenAI, Anthropic, Google, OpenRouter, AWS, Groq or Azure AI, billed under each provider's own terms (some have free tiers)"
          },
          {
            "Option": "Price",
            "How to get it": "The integration is free; donations via Buy Me a Coffee are optional"
          },
          {
            "Option": "Documentation",
            "How to get it": "[Getting started guide](https://llm-vision.gitbook.io/getting-started)"
          },
          {
            "Option": "Website",
            "How to get it": "[llmvision.org](https://llmvision.org)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[PRIVACY.md on GitHub](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md)"
          },
          {
            "Option": "Source code",
            "How to get it": "[Apache-2.0 licence on GitHub](https://github.com/valentinfrlch/ha-llmvision)"
          }
        ],
        "note": "Version reviewed: 1.7.2 (3 September 2026, GitHub). The integration manifest in the repository still says 1.7.1 and the website says v1.7.0, so both lag the release. For the integration itself, the manifest and HACS file state no minimum Home Assistant version; the Event Summary blueprint requires 2024.10.0 or later. Also, Home Assistant Container users may need to mount the /media folder. A pre-release, [1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1), was published on 6 November 2026; it is not the stable version."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "How to Get Started",
        "content": [
          "**The steps follow the maker's README; PromptQuorum has not run them.**"
        ],
        "numberedItems": [
          {
            "title": "Install the integration",
            "whyItMatters": "Install LLM Vision from HACS and restart Home Assistant."
          },
          {
            "title": "Add it to Home Assistant",
            "whyItMatters": "Search for LLM Vision under Devices & services and submit with the default settings."
          },
          {
            "title": "Prepare the media folder",
            "whyItMatters": "Snapshots are stored in /media; Home Assistant Container users may need to mount it."
          },
          {
            "title": "Add an AI provider",
            "whyItMatters": "Return to the integration page and add an entry for your provider, for example Ollama on your own server or a cloud API key."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the maker's site or repository; none has been independently tested.**"
        ],
        "items": [
          "**Four actions.** Images analyses cameras, image entities or files; Videos extracts frames from a video file or Frigate event; Streams captures frames from camera entities; Data analyses an image and updates a number, text, select or boolean helper. Groq does not support Videos or Streams.",
          "**Notifications.** Camera feeds and Frigate events are analysed in near real time, and results can feed notifications and automations.",
          "**Timeline and memory.** Events are stored only if \"remember\" is on; with \"important\" they are classified and kept only if judged important, and appear as calendar entities. Asking about them through Assist needs a conversation integration.",
          "**Image pipeline.** The site says it picks relevant frames and optimises them for inference, and a downscaler reduces resolution and token use.",
          "**Glimpse-v1.** The maker's own 4-billion-parameter open vision-language model for summarising home-security events, in beta, on [Hugging Face and the Ollama Library](https://llmvision.org/glimpse/).",
          "**Languages.** English, German, Dutch, French, Spanish, Portuguese, Italian, Polish and Swedish, with more added over time."
        ],
        "note": "Detection accuracy, latency and the quality of descriptions were not tested."
      },
      "automations": {
        "id": "notifications-and-automations",
        "title": "Notifications and Automations From Camera Events",
        "content": [
          "**The maker ships an official Event Summary blueprint that turns camera or motion-sensor changes into a phone notification with a summary.** A blueprint is a ready-made Home Assistant automation that you configure instead of writing."
        ],
        "items": [
          "**Defaults.** The documented defaults are a 10-minute cooldown, a 5-second recording, 3 analysed frames and a frame width of 1,280 pixels.",
          "**Notification flow.** A basic notification arrives first and is updated when the summary is ready. The documentation shows a live camera preview on iOS only; Android shows a snapshot.",
          "**Frigate.** With Frigate, the official Frigate integration for Home Assistant must be installed as well.",
          "**Updates.** Re-import the blueprint after LLM Vision updates and keep integration, Timeline Card and blueprint on matching versions.",
          "**Cost control.** With a paid cloud provider, the cooldown limits how often the automation runs and therefore how often you are billed.",
          "**Critical actions.** The documentation warns not to use LLM Vision to unlock doors automatically or for similarly critical actions."
        ]
      },
      "models": {
        "id": "local-models",
        "title": "Local Models the Maker Recommends",
        "content": [
          "**For a local setup the documentation says LLM Vision works best with the maker's own Glimpse-v1 through Ollama.** These are the maker's recommendations; PromptQuorum has not compared any of them."
        ],
        "items": [
          "**Glimpse-v1.** About 4 billion parameters, built on Google's Gemma 3 and released under the [Gemma Terms of Use](https://ai.google.dev/gemma/terms) according to its [model card](https://huggingface.co/llmvision/glimpse-v1). The maker reports 1.9 times the accuracy of the base model on its home-security task.",
          "**Download size.** The [Ollama library](https://ollama.com/llmvision/glimpse-v1) lists a 5.0 GB version (Q8_0, which the maker strongly recommends if the hardware can take it) and a 3.3 GB Q4_K_M version with a stated medium quality loss.",
          "**Known limits.** Glimpse-v1 is built to summarise a single camera image with its own prompt, not to chat, and supports English only. The maker lists hallucinations when LLM Vision's memory is on (advice: disable memory) and cars sometimes judged stationary, which gives \"no activity\".",
          "**Not for identification.** The model card says it is not designed for person identification, biometric recognition, surveillance of identifiable people or safety-critical decisions without human review.",
          "**General models.** The documentation also recommends gemma3:12b for self-hosting, stating that it fits within 12 GB of VRAM, and names gemma3 and qwen2.5vl as recommended Ollama models.",
          "**Ollama on another machine.** If Home Assistant and Ollama run on different machines, the documentation has you set OLLAMA_HOST to 0.0.0.0, which makes Ollama reachable from the network; do this only on a network you trust."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The integration sends images only to the provider you configure, so where they end up depends entirely on that choice.** With Ollama, Open WebUI or LocalAI on your own hardware the analysis stays with you; with OpenAI, Anthropic, Google, OpenRouter, AWS, Groq or Azure AI the frames travel to that company's servers and fall under its terms.",
          "The privacy file (effective 15 February 2026) says the Home Assistant integration contains no telemetry: the maker receives no usage data, cannot see which providers you configure and has no access to your Home Assistant data. The maker requires no account, and only the website uses Google Analytics. The site adds that analysed events never leave your Home Assistant instance, while the integration manifest classifies it as cloud polling.",
          "Two settings can widen where data goes. The optional fallback provider retries a failed request with a second provider, so a cloud fallback can receive frames even when your main provider is local. Asking Assist about remembered events needs a conversation integration: the documentation reports testing with OpenAI Conversation and says Google and Anthropic ones should work, all cloud services that would receive event titles and summaries. Check Open WebUI too: if it is connected to a cloud model, frames sent to it travel on to that service. With Memory (beta) switched on, your stored reference images, which may show people, are sent to the provider with each request that uses it; recognising people can fall under stricter biometric-data rules."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's declarations, not audit results, and PromptQuorum has not inspected network traffic. The site's statement about events refers to stored events, not to the calls made to a provider."
          },
          {
            "type": "note",
            "text": "Cameras record people. Recording and analysing images of visitors, neighbours, staff or public space can be restricted by data-protection and privacy law: check the rules where you live, aim cameras accordingly and inform people where required. This is not legal advice."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Home Assistant users with cameras** who want a text description of a doorbell or driveway event in the notification.",
          "**Frigate users** who want events summarised and searchable in a timeline.",
          "**Ollama, Open WebUI or LocalAI operators** who want frames analysed on their own hardware."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Performance.** Detection accuracy, latency, hardware needs and the cost per query are untested, and the site names no hardware requirement.",
          "**Fully local operation.** The documentation describes Ollama, Open WebUI and LocalAI as self-hosted providers, but its guide to asking Assist about events names OpenAI, Google and Anthropic conversation integrations, so an end-to-end local setup is not documented there.",
          "**Home Assistant version.** The integration manifest and HACS file state none; the Event Summary blueprint requires 2024.10.0 or later.",
          "**Glimpse-v1 hardware needs.** The maker states download sizes but no RAM or VRAM requirement, and the Gemma terms carry use restrictions you should read."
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
            "App": "[Home Assistant Assist](/power-local-llm/home-assistant-assist-review)",
            "Platforms": "Linux, web, iPhone, Android",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Built-in voice assistant; LLM agents through Ollama or OpenAI"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Local model runner that LLM Vision can use as a provider"
          },
          {
            "App": "[Frigate](/smart-home/frigate-nvr-home-assistant-setup)",
            "Platforms": "Linux (Docker)",
            "Price / license": "Free / MIT",
            "Key difference": "Network video recorder with its own generative AI review summaries and object descriptions"
          }
        ],
        "note": "Confirm each app's current price, license and platforms on its own page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use a provider that is not on the list?",
            "a": "The site says providers with an OpenAI-compatible API endpoint can also be used, possibly with additional setup."
          },
          {
            "q": "Is there a paid version or subscription?",
            "a": "None is listed; the site shows only an optional Buy Me a Coffee donation link, and the integration itself is free."
          },
          {
            "q": "Where do I get help or report a bug?",
            "a": "The site links GitHub Discussions, a Discord server and a Home Assistant community thread, and lists [hello@llmvision.org](mailto:hello@llmvision.org) for contact. Its \"Report a bug\" link points to the separate dashboard-card repository, not to the main one. For the integration itself, the README points to the [main repository's issues](https://github.com/valentinfrlch/ha-llmvision/issues)."
          },
          {
            "q": "Is LLM Vision a camera app for my phone?",
            "a": "No. It is an integration that runs inside Home Assistant and uses cameras Home Assistant can already show. Results reach a phone as notifications through the Home Assistant app."
          },
          {
            "q": "Which local model should I use with LLM Vision?",
            "a": "The documentation says it works best with the maker's Glimpse-v1 through Ollama and also recommends gemma3:12b for self-hosting within 12 GB of VRAM. Glimpse-v1 supports English only. PromptQuorum has not compared the models."
          },
          {
            "q": "Can LLM Vision unlock doors or work as a security system?",
            "a": "The documentation says not to use it to unlock doors automatically or for similarly critical actions, and the Glimpse-v1 model card says not to use it as the only signal for emergency response. Vision models can describe things that are not there."
          },
          {
            "q": "Can I ask Home Assistant what happened at the front door?",
            "a": "Yes, if events are stored in the Timeline, a conversation integration is connected to Assist and you add the short script from the documentation that returns the events. The documented examples are cloud integrations."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LLM Vision turns Home Assistant camera images, video and Frigate events into text through a vision model you choose, it is free under Apache-2.0, and a 1.7.3 beta branch received commits on 12 November 2026. Against that, it brings no model of its own, cloud providers receive your frames, the integration itself states no minimum Home Assistant version (the blueprint requires 2024.10.0) or hardware requirement, the maker's own Glimpse-v1 works in English only, and accuracy and speed are untested. It suits Home Assistant owners who can run Ollama, Open WebUI or LocalAI themselves; anyone sending frames to a cloud provider should read that provider's terms first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LLM Vision website](https://llmvision.org) — features, providers, privacy and install notes.",
          "[Glimpse-v1 page](https://llmvision.org/glimpse/) — model description and availability.",
          "[LLM Vision on GitHub](https://github.com/valentinfrlch/ha-llmvision) — README, licence, manifest and commits.",
          "[GitHub release v1.7.2](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.2) — release of 3 September 2026.",
          "[Privacy policy](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md) — telemetry and data handling, effective 15 February 2026.",
          "[LLM Vision documentation](https://llm-vision.gitbook.io/getting-started) — blueprint, providers, settings and model recommendations.",
          "[Glimpse-v1 model card](https://huggingface.co/llmvision/glimpse-v1) — licence, intended use and limitations.",
          "[Glimpse-v1 in the Ollama library](https://ollama.com/llmvision/glimpse-v1) — download sizes and known limitations.",
          "[GitHub pre-release v1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1) — pre-release of 6 November 2026.",
          "[Frigate documentation: review summaries](https://docs.frigate.video/configuration/genai/genai_review/) and [Frigate on GitHub](https://github.com/blakeblackshear/frigate) — built-in generative AI and MIT licence.",
          "[Event Summary blueprint (v1.7.2)](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/blueprints/event_summary.yaml) — minimum Home Assistant version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Home Assistant Assist Review](/power-local-llm/home-assistant-assist-review) — the voice assistant built into Home Assistant, with Ollama and OpenAI agents.",
          "[Ollama Review](/power-local-llm/ollama-review) — the local model runner LLM Vision can use as a provider.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
          "[Frigate NVR Setup](/smart-home/frigate-nvr-home-assistant-setup) — detectors, zones and the Home Assistant connection for the recorder behind Frigate events.",
          "[Local AI Security Cameras](/smart-home/local-ai-security-camera) — keeping camera analysis on your own network with Frigate.",
          "[Connect Ollama to Home Assistant](/smart-home/home-assistant-ollama-integration) — the Ollama server LLM Vision can use as a local provider."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LLM Vision Review: Camera Analysis for Home Assistant With Vision LLMs",
      "description": "LLM Vision review: a free Home Assistant integration that describes camera images, video and Frigate events with a vision LLM from Ollama, Open WebUI, LocalAI or a cloud provider. Install, privacy and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/llm-vision-review",
      "inLanguage": "en",
      "datePublished": "2026-11-01",
      "dateModified": "2026-12-18",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Home Assistant owners evaluating camera analysis with vision language models"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Vision"
        },
        {
          "@type": "Thing",
          "name": "Home Assistant"
        },
        {
          "@type": "Thing",
          "name": "Vision language models"
        },
        {
          "@type": "Thing",
          "name": "Frigate"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/llm-vision-review"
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
          "name": "LLM Vision Review",
          "item": "https://www.promptquorum.com/power-local-llm/llm-vision-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/llm-vision-review-hero-de.webp",
    "title": "LLM-Vision-Rezension: Kameraanalyse für Home Assistant mit Vision-LLMs",
    "seoTitle": "LLM Vision Home Assistant: Rezension zur Kameraanalyse",
    "intro": "LLM Vision ist eine kostenlose Home-Assistant-Integration, die Kamerabilder, Videoclips und Frigate-Ereignisse an ein multimodales Sprachmodell schickt und eine Textbeschreibung zurückgibt, die Benachrichtigungen, Automatisierungen und eine Ereigniszeitleiste nutzen können. Die Integration leistet selbst keine KI-Arbeit: Sie verbinden einen Anbieter, entweder Ollama, Open WebUI oder LocalAI auf eigener Hardware oder einen Cloud-Dienst. Der Entwickler ist Valentin Fröhlich. Diese Rezension stützt sich auf die [Website](https://llmvision.org), die [Dokumentation](https://llm-vision.gitbook.io/getting-started), das [GitHub-Repository](https://github.com/valentinfrlch/ha-llmvision) mit Releases und Datenschutzdatei sowie die Modellseiten zu Glimpse-v1; PromptQuorum hat die Integration nicht selbst getestet.",
    "metaDescription": "LLM-Vision-Rezension: kostenlose Home-Assistant-Integration, die Kamerabilder und Frigate-Ereignisse mit einem Vision-LLM beschreibt, lokal oder per Cloud.",
    "twitterDescription": "LLM-Vision-Rezension: Kameraanalyse für Home Assistant mit einem Vision-LLM Ihrer Wahl, von Ollama auf eigener Hardware bis zu Cloud-APIs. Was die Quellen bestätigen und was offen bleibt.",
    "audience": "Home-Assistant-Nutzer mit Kameras oder Frigate, die wissen wollen, was LLM Vision leistet, welche KI-Anbieter nötig sind, wohin die Bilder gehen und welche Aussagen die Quellen offenlassen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LLM Vision Rezension",
    "targetKeywords": [
      "llm vision rezension",
      "llm vision home assistant",
      "home assistant kamera ki",
      "home assistant ollama vision",
      "frigate llm integration",
      "lokales vision llm überwachungskamera",
      "llmvision hacs",
      "llm camera app",
      "llmvision"
    ],
    "current_models_mentioned": [
      "Glimpse-v1",
      "gemma3:12b"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LLM Vision (Version 1.7.2) ist eine kostenlose Home-Assistant-Integration unter Apache-2.0, mit der ein bildfähiges Sprachmodell Kamerabilder, Videos, Live-Streams und Frigate-Ereignisse beschreibt.** Ein Modell liegt nicht bei: Sie verbinden einen lokalen oder Cloud-KI-Anbieter.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben Kamerabilder mit LLM Vision in meinem Netzwerk?",
        "answer": "Nur wenn Sie einen lokalen Anbieter wählen. Die Integration schickt Einzelbilder an den Anbieter, den Sie einrichten: Bei Ollama, Open WebUI oder LocalAI auf eigener Hardware bleiben sie bei Ihnen, bei einem Cloud-Anbieter gehen sie an dessen Server. Laut Datenschutzdatei enthält die Integration selbst keine Telemetrie. Ausnahmen: Ein Cloud-Fallback-Anbieter oder ein lokaler Server, der an ein Cloud-Modell weiterleitet, schickt Einzelbilder trotzdem nach außen.",
        "bullets": [
          "Vier Aktionen decken die Eingaben ab: Images, Videos, Streams und Data, das aus einem Bild eine Home-Assistant-Entität aktualisiert.",
          "Ein eingebauter Downscaler verringert die Bildauflösung, um Token-Verbrauch und Kosten zu senken.",
          "Ergebnisse können über eine Timeline Card und eine Preview Card im Dashboard erscheinen."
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
        "label": "Was ist LLM Vision?",
        "anchor": "what-is-llm-vision"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "So starten Sie",
        "anchor": "getting-started"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Benachrichtigungen und Automatisierungen",
        "anchor": "notifications-and-automations"
      },
      {
        "label": "Empfohlene lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "LLM Vision ist eine Home-Assistant-Integration, mit der ein Vision-LLM Kamerabilder, Videos und Frigate-Ereignisse beschreibt; das Modell stellt ein lokaler oder Cloud-Anbieter Ihrer Wahl."
          },
          {
            "type": "plain-terms",
            "text": "Ihre Kamera oder Frigate übergibt ein Bild an ein KI-Modell, das Sie getrennt einrichten, und die Antwort kommt als Text zurück, den Home Assistant anzeigen, speichern oder für Aktionen nutzen kann."
          }
        ],
        "items": [
          "Pflege: Version 1.7.2 (3. September 2026) ist das neueste stabile Release; am 6. November 2026 folgte die Vorabversion 1.7.3-beta.1, deren Branch bis zum 12. November 2026 Commits erhielt, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Kosten: Die Integration ist kostenlos; Cloud-Anbieter rechnen nach eigenen Bedingungen ab (teils mit Gratiskontingent).",
          "KI: Es ist kein Modell enthalten, Sie verbinden einen Anbieter Ihrer Wahl.",
          "Datenschutz: Die Datenschutzdatei erklärt, dass die Integration keine Telemetrie enthält; wohin die Bilder gehen, hängt von Ihrem Anbieter ab, siehe Datenfluss und Datenschutz.",
          "Entwickler: eine Einzelperson, Valentin Fröhlich, nach eigener Aussage ohne Billigung durch oder Verbindung zu den genannten Anbietern."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf llmvision.org, die Dokumentation, das GitHub-Repository, seine Datenschutzdatei und die Modellseiten zu Glimpse-v1. PromptQuorum hat die Integration weder installiert noch ausgeführt oder gemessen; Geschwindigkeit, Erkennungsgenauigkeit und Qualität der Beschreibungen werden daher nicht bewertet."
          }
        ]
      },
      "overview": {
        "id": "what-is-llm-vision",
        "title": "Was ist LLM Vision?",
        "content": [
          "**LLM Vision ist eine benutzerdefinierte Integration für Home Assistant, die Bilder von Kameras, Bild-Entitäten, Videodateien und Frigate-Ereignisse an ein multimodales Sprachmodell weitergibt.** Die Website nennt sie „Visual Intelligence for your Home“, das GitHub-Repository wurde am 14. Mai 2024 angelegt.",
          "Sie ist eine Erweiterung für ein bestehendes Smart-Home und keine eigenständige App: Sie brauchen ein laufendes Home Assistant, den Community-Store HACS und einen KI-Anbieter. Der Entwickler ist Valentin Fröhlich, genannt in der Copyright-Zeile der Website; das Repository führt einen weiteren Code-Owner auf GitHub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**LLM Vision wird über HACS in Home Assistant installiert; es gibt keinen separaten Download, keine Store-App und kein Installationsprogramm.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Installation",
            "So erhalten Sie es": "[LLM Vision auf GitHub](https://github.com/valentinfrlch/ha-llmvision), über HACS hinzugefügt"
          },
          {
            "Option": "Einrichtung",
            "So erhalten Sie es": "Unter Geräte & Dienste hinzufügen, Ordner /media für Schnappschüsse einrichten, KI-Anbieter ergänzen"
          },
          {
            "Option": "Lokale Anbieter",
            "So erhalten Sie es": "Ollama, Open WebUI oder LocalAI auf eigener Hardware"
          },
          {
            "Option": "Cloud-Anbieter",
            "So erhalten Sie es": "OpenAI, Anthropic, Google, OpenRouter, AWS, Groq oder Azure AI, Abrechnung nach den Bedingungen des Anbieters (teils mit Gratiskontingent)"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Die Integration ist kostenlos; Spenden über Buy Me a Coffee sind freiwillig"
          },
          {
            "Option": "Dokumentation",
            "So erhalten Sie es": "[Einstiegsanleitung](https://llm-vision.gitbook.io/getting-started)"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[llmvision.org](https://llmvision.org)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[PRIVACY.md auf GitHub](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[Apache-2.0-Lizenz auf GitHub](https://github.com/valentinfrlch/ha-llmvision)"
          }
        ],
        "note": "Geprüfte Version: 1.7.2 (3. September 2026, GitHub). Das Integrations-Manifest im Repository nennt noch 1.7.1 und die Website v1.7.0, beide hinken dem Release also hinterher. Für die Integration selbst nennen Manifest und HACS-Datei keine Mindestversion von Home Assistant, der Blueprint Event Summary verlangt 2024.10.0 oder neuer; Nutzer von Home Assistant Container müssen den Ordner /media womöglich einbinden. Am 6. November 2026 erschien die Vorabversion [1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1); sie ist nicht die stabile Version."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "So starten Sie",
        "content": [
          "**Die Schritte folgen der README des Entwicklers; PromptQuorum hat sie nicht ausgeführt.**"
        ],
        "numberedItems": [
          {
            "title": "Integration installieren",
            "whyItMatters": "Installieren Sie LLM Vision über HACS und starten Sie Home Assistant neu."
          },
          {
            "title": "In Home Assistant hinzufügen",
            "whyItMatters": "Suchen Sie unter Geräte & Dienste nach LLM Vision und bestätigen Sie mit den Standardeinstellungen."
          },
          {
            "title": "Medienordner vorbereiten",
            "whyItMatters": "Schnappschüsse liegen in /media; Nutzer von Home Assistant Container müssen ihn womöglich einbinden."
          },
          {
            "title": "KI-Anbieter hinzufügen",
            "whyItMatters": "Kehren Sie zur Integrationsseite zurück und ergänzen Sie einen Eintrag für Ihren Anbieter, etwa Ollama auf dem eigenen Server oder einen Cloud-API-Schlüssel."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten stammt von der Website oder dem Repository des Entwicklers; keiner wurde unabhängig getestet.**"
        ],
        "items": [
          "**Vier Aktionen.** Images analysiert Kameras, Bild-Entitäten oder Dateien; Videos entnimmt Einzelbilder aus einer Videodatei oder einem Frigate-Ereignis; Streams erfasst Einzelbilder von Kamera-Entitäten; Data analysiert ein Bild und aktualisiert einen Zahlen-, Text-, Auswahl- oder Boolean-Helfer. Groq unterstützt Videos und Streams nicht.",
          "**Benachrichtigungen.** Kamerabilder und Frigate-Ereignisse werden nahezu in Echtzeit analysiert, die Ergebnisse können Benachrichtigungen und Automatisierungen speisen.",
          "**Zeitleiste und Gedächtnis.** Ereignisse werden nur gespeichert, wenn „remember“ aktiv ist; mit „important“ werden sie klassifiziert und nur behalten, wenn sie als wichtig gelten, und erscheinen als Kalender-Entitäten. Um über Assist danach zu fragen, braucht es eine Konversations-Integration.",
          "**Bild-Pipeline.** Laut Website wählt sie relevante Einzelbilder aus und optimiert sie für die Inferenz; ein Downscaler senkt Auflösung und Token-Verbrauch.",
          "**Glimpse-v1.** Das eigene offene Vision-Sprachmodell des Entwicklers mit 4 Milliarden Parametern zur Zusammenfassung von Sicherheitsereignissen im Haus, in der Beta, auf [Hugging Face und in der Ollama Library](https://llmvision.org/glimpse/).",
          "**Sprachen.** Englisch, Deutsch, Niederländisch, Französisch, Spanisch, Portugiesisch, Italienisch, Polnisch und Schwedisch, weitere folgen nach und nach."
        ],
        "note": "Erkennungsgenauigkeit, Latenz und Qualität der Beschreibungen wurden nicht getestet."
      },
      "automations": {
        "id": "notifications-and-automations",
        "title": "Benachrichtigungen und Automatisierungen aus Kameraereignissen",
        "content": [
          "**Der Entwickler liefert einen offiziellen Blueprint namens Event Summary, der Änderungen an Kamera oder Bewegungssensor in eine Handy-Benachrichtigung mit Zusammenfassung umwandelt.** Ein Blueprint ist eine fertige Home-Assistant-Automatisierung, die Sie konfigurieren statt selbst schreiben."
        ],
        "items": [
          "**Standardwerte.** Dokumentiert sind eine Wartezeit (Cooldown) von 10 Minuten, 5 Sekunden Aufnahme, 3 ausgewertete Einzelbilder und eine Bildbreite von 1.280 Pixeln.",
          "**Ablauf der Benachrichtigung.** Zuerst kommt eine einfache Benachrichtigung, die aktualisiert wird, sobald die Zusammenfassung vorliegt. Eine Live-Vorschau der Kamera zeigt die Dokumentation nur für iOS; Android zeigt einen Schnappschuss.",
          "**Frigate.** Mit Frigate muss zusätzlich die offizielle Frigate-Integration für Home Assistant installiert sein.",
          "**Updates.** Importieren Sie den Blueprint nach Updates von LLM Vision erneut und halten Sie Integration, Timeline Card und Blueprint auf passenden Versionen.",
          "**Kostenkontrolle.** Bei einem kostenpflichtigen Cloud-Anbieter begrenzt der Cooldown, wie oft die Automatisierung läuft und damit wie oft abgerechnet wird.",
          "**Kritische Aktionen.** Die Dokumentation warnt davor, mit LLM Vision Türen automatisch zu entriegeln oder ähnlich kritische Aktionen auszulösen."
        ]
      },
      "models": {
        "id": "local-models",
        "title": "Vom Entwickler empfohlene lokale Modelle",
        "content": [
          "**Für eine lokale Einrichtung arbeitet LLM Vision laut Dokumentation am besten mit dem eigenen Modell Glimpse-v1 über Ollama.** Das sind Empfehlungen des Entwicklers; PromptQuorum hat keines der Modelle verglichen."
        ],
        "items": [
          "**Glimpse-v1.** Rund 4 Milliarden Parameter, auf Googles Gemma 3 aufgebaut und laut [Modellkarte](https://huggingface.co/llmvision/glimpse-v1) unter den [Gemma Terms of Use](https://ai.google.dev/gemma/terms) veröffentlicht. Der Entwickler gibt für seine Aufgabe der Haussicherheit die 1,9-fache Genauigkeit des Basismodells an.",
          "**Downloadgröße.** Die [Ollama Library](https://ollama.com/llmvision/glimpse-v1) führt eine 5,0-GB-Version (Q8_0, die der Entwickler nachdrücklich empfiehlt, wenn die Hardware reicht) und eine 3,3-GB-Version in Q4_K_M mit laut Angabe mittlerem Qualitätsverlust.",
          "**Bekannte Grenzen.** Glimpse-v1 fasst ein einzelnes Kamerabild mit eigenem Prompt zusammen, ist kein Chatmodell und versteht nur Englisch. Der Entwickler nennt Halluzinationen bei aktivem Gedächtnis von LLM Vision (Rat: Gedächtnis deaktivieren) und Autos, die manchmal als stehend gewertet werden, was „no activity“ ergibt.",
          "**Nicht zur Identifizierung.** Laut Modellkarte ist es nicht für Personenidentifikation, biometrische Erkennung, die Überwachung identifizierbarer Personen oder sicherheitskritische Entscheidungen ohne menschliche Prüfung ausgelegt.",
          "**Allgemeine Modelle.** Die Dokumentation empfiehlt für den Eigenbetrieb außerdem gemma3:12b, das laut Angabe in 12 GB VRAM passt, und nennt gemma3 und qwen2.5vl als empfohlene Ollama-Modelle.",
          "**Ollama auf einem anderen Rechner.** Laufen Home Assistant und Ollama auf verschiedenen Rechnern, soll laut Dokumentation OLLAMA_HOST auf 0.0.0.0 gesetzt werden. Dadurch ist Ollama im Netzwerk erreichbar; tun Sie das nur in einem Netzwerk, dem Sie vertrauen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Integration schickt Bilder nur an den Anbieter, den Sie einrichten; wohin sie gelangen, hängt allein von dieser Wahl ab.** Bei Ollama, Open WebUI oder LocalAI auf eigener Hardware bleibt die Analyse bei Ihnen; bei OpenAI, Anthropic, Google, OpenRouter, AWS, Groq oder Azure AI gehen die Einzelbilder an die Server dieses Unternehmens und unterliegen dessen Bedingungen.",
          "Die Datenschutzdatei (gültig ab 15. Februar 2026) besagt, dass die Home-Assistant-Integration keine Telemetrie enthält: Der Entwickler erhält keine Nutzungsdaten, sieht nicht, welche Anbieter Sie einrichten, und hat keinen Zugriff auf Ihre Home-Assistant-Daten. Beim Entwickler ist kein Konto nötig, und nur die Website nutzt Google Analytics. Die Website ergänzt, dass analysierte Ereignisse Ihre Home-Assistant-Instanz nie verlassen, während das Integrations-Manifest sie als Cloud Polling einstuft.",
          "Zwei Einstellungen können den Kreis der Datenempfänger erweitern. Der optionale Fallback-Anbieter wiederholt eine fehlgeschlagene Anfrage bei einem zweiten Anbieter, sodass ein Cloud-Fallback auch dann Einzelbilder erhalten kann, wenn Ihr Hauptanbieter lokal ist. Um Assist nach gespeicherten Ereignissen zu fragen, braucht es eine Konversations-Integration: Laut Dokumentation wurde mit OpenAI Conversation getestet, Integrationen von Google und Anthropic sollten ebenfalls funktionieren; alle sind Cloud-Dienste, die Ereignistitel und Zusammenfassungen erhalten würden. Prüfen Sie auch Open WebUI selbst: Ist es mit einem Cloud-Modell verbunden, gehen die dorthin gesendeten Einzelbilder an diesen Dienst weiter. Ist das Gedächtnis (Beta) aktiv, gehen Ihre gespeicherten Referenzbilder, die Personen zeigen können, bei jeder Anfrage, die es nutzt, an den Anbieter; das Wiedererkennen von Personen kann strengeren Regeln für biometrische Daten unterliegen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Erklärungen des Entwicklers, keine Prüfergebnisse, und PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Aussage der Website zu Ereignissen bezieht sich auf gespeicherte Ereignisse, nicht auf die Aufrufe an einen Anbieter."
          },
          {
            "type": "note",
            "text": "Kameras erfassen Menschen. Das Aufzeichnen und Auswerten von Bildern von Besuchern, Nachbarn, Beschäftigten oder öffentlichem Raum kann durch Datenschutz- und Persönlichkeitsrecht eingeschränkt sein: Prüfen Sie die Regeln an Ihrem Wohnort, richten Sie Kameras entsprechend aus und informieren Sie Betroffene, wo dies vorgeschrieben ist. Dies ist keine Rechtsberatung."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Home-Assistant-Nutzer mit Kameras**, die in der Benachrichtigung eine Textbeschreibung eines Klingel- oder Einfahrtsereignisses wünschen.",
          "**Frigate-Nutzer**, die Ereignisse zusammengefasst und in einer Zeitleiste durchsuchbar haben möchten.",
          "**Betreiber von Ollama, Open WebUI oder LocalAI**, die Einzelbilder auf eigener Hardware analysieren lassen wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Leistung.** Erkennungsgenauigkeit, Latenz, Hardwarebedarf und Kosten pro Anfrage sind ungetestet, und die Website nennt keine Hardwareanforderung.",
          "**Rein lokaler Betrieb.** Die Dokumentation beschreibt Ollama, Open WebUI und LocalAI als selbst betriebene Anbieter, ihre Anleitung zum Befragen von Assist nennt aber Konversations-Integrationen von OpenAI, Google und Anthropic; eine durchgängig lokale Einrichtung ist dort also nicht dokumentiert.",
          "**Home-Assistant-Version.** Manifest und HACS-Datei der Integration nennen keine; der Blueprint Event Summary verlangt 2024.10.0 oder neuer.",
          "**Hardwarebedarf von Glimpse-v1.** Der Entwickler nennt Downloadgrößen, aber keine RAM- oder VRAM-Anforderung, und die Gemma-Bedingungen enthalten Nutzungsbeschränkungen, die Sie lesen sollten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)",
            "Plattformen": "Linux, Web, iPhone, Android",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Hauptunterschied": "Eingebauter Sprachassistent; LLM-Agenten über Ollama oder OpenAI"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Lokaler Modell-Runner, den LLM Vision als Anbieter nutzen kann"
          },
          {
            "App": "[Frigate](/de/smart-home/frigate-nvr-home-assistant-setup)",
            "Plattformen": "Linux (Docker)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Netzwerk-Videorekorder mit eigenen KI-generierten Ereignisübersichten und Objektbeschreibungen"
          }
        ],
        "note": "Prüfen Sie vor der Entscheidung Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann ich einen Anbieter nutzen, der nicht auf der Liste steht?",
            "a": "Laut Website lassen sich auch Anbieter mit OpenAI-kompatiblem API-Endpunkt verwenden, womöglich mit zusätzlichem Einrichtungsaufwand."
          },
          {
            "q": "Gibt es eine kostenpflichtige Version oder ein Abo?",
            "a": "Keines ist aufgeführt; die Website zeigt nur einen freiwilligen Buy-Me-a-Coffee-Spendenlink, und die Integration selbst ist kostenlos."
          },
          {
            "q": "Wo bekomme ich Hilfe oder melde einen Fehler?",
            "a": "Die Website verlinkt GitHub Discussions, einen Discord-Server und einen Beitrag in der Home-Assistant-Community und nennt [hello@llmvision.org](mailto:hello@llmvision.org) als Kontakt. Der Link „Report a bug“ führt zum separaten Repository der Dashboard-Karte, nicht zum Haupt-Repository. Für die Integration selbst verweist die README auf die [Issues des Haupt-Repositorys](https://github.com/valentinfrlch/ha-llmvision/issues)."
          },
          {
            "q": "Ist LLM Vision eine Kamera-App für mein Handy?",
            "a": "Nein. Es ist eine Integration, die in Home Assistant läuft und Kameras nutzt, die Home Assistant bereits anzeigen kann. Ergebnisse erreichen das Handy als Benachrichtigungen über die Home-Assistant-App."
          },
          {
            "q": "Welches lokale Modell sollte ich mit LLM Vision verwenden?",
            "a": "Laut Dokumentation arbeitet es am besten mit Glimpse-v1 über Ollama; für den Eigenbetrieb wird außerdem gemma3:12b innerhalb von 12 GB VRAM empfohlen. Glimpse-v1 versteht nur Englisch. PromptQuorum hat die Modelle nicht verglichen."
          },
          {
            "q": "Kann LLM Vision Türen entriegeln oder als Sicherheitssystem dienen?",
            "a": "Die Dokumentation rät davon ab, damit Türen automatisch zu entriegeln oder ähnlich kritische Aktionen auszulösen, und laut Modellkarte soll Glimpse-v1 nicht das einzige Signal für Notfallreaktionen sein. Vision-Modelle können Dinge beschreiben, die nicht da sind."
          },
          {
            "q": "Kann ich Home Assistant fragen, was an der Haustür passiert ist?",
            "a": "Ja, wenn Ereignisse in der Zeitleiste gespeichert werden, eine Konversations-Integration mit Assist verbunden ist und Sie das kurze Skript aus der Dokumentation ergänzen, das die Ereignisse zurückgibt. Die dokumentierten Beispiele sind Cloud-Integrationen."
          },
          {
            "q": "Kann LLM Vision Ereignisse auf Deutsch beschreiben?",
            "a": "Einstellbar ist es, getestet haben wir es nicht. In Version 1.7.2 gibt es eine deutsche Oberfläche für die Einrichtung und „German“ als Timeline-Sprache. System-Prompt, Titel-Prompt und der Prompt im Blueprint sind ab Werk englisch und lassen sich ändern; schreiben Sie dort dazu, dass das Modell auf Deutsch antworten soll. Wie gut das gelingt, hängt vom Modell ab, und Glimpse-v1 versteht nur Englisch. Die erste Sofortmeldung des Blueprints („… has detected activity.“) ist fest auf Englisch hinterlegt."
          },
          {
            "q": "Warum kommen Meldungen, obwohl nichts passiert ist („No activity observed“)?",
            "a": "Der Standard-Prompt des Blueprints weist das Modell an, genau diesen Satz zu antworten, wenn es keine Bewegung erkennt. Gegensteuern können Sie im Blueprint mit „Condition to Notify“ (eigene Bedingung für Benachrichtigungen) und mit dem Cooldown. Die experimentelle Option „Important“ lässt die KI Ereignisse einstufen und meldet als unwichtig eingestufte nicht; kritische Ereignisse übergehen dann „Nicht stören“, und die KI kann sich irren."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LLM Vision macht aus Kamerabildern, Videos und Frigate-Ereignissen in Home Assistant Text mithilfe eines Vision-Modells Ihrer Wahl, ist unter Apache-2.0 kostenlos, und ein Beta-Branch zu 1.7.3 erhielt am 12. November 2026 Commits. Dagegen bringt es kein eigenes Modell mit, Cloud-Anbieter erhalten Ihre Einzelbilder, für die Integration selbst sind weder eine Mindestversion von Home Assistant (der Blueprint verlangt 2024.10.0) noch Hardwareanforderungen angegeben, das eigene Glimpse-v1 versteht nur Englisch, und Genauigkeit und Geschwindigkeit sind ungetestet. Es eignet sich für Home-Assistant-Besitzer, die Ollama, Open WebUI oder LocalAI selbst betreiben können; wer Einzelbilder an einen Cloud-Anbieter schickt, sollte zuvor dessen Bedingungen lesen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von LLM Vision](https://llmvision.org) — Funktionen, Anbieter, Datenschutz und Installationshinweise.",
          "[Seite zu Glimpse-v1](https://llmvision.org/glimpse/) — Modellbeschreibung und Verfügbarkeit.",
          "[LLM Vision auf GitHub](https://github.com/valentinfrlch/ha-llmvision) — README, Lizenz, Manifest und Commits.",
          "[GitHub-Release v1.7.2](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.2) — Release vom 3. September 2026.",
          "[Datenschutzerklärung](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md) — Telemetrie und Datenverarbeitung, gültig ab 15. Februar 2026.",
          "[Dokumentation zu LLM Vision](https://llm-vision.gitbook.io/getting-started) — Blueprint, Anbieter, Einstellungen und Modellempfehlungen.",
          "[Modellkarte Glimpse-v1](https://huggingface.co/llmvision/glimpse-v1) — Lizenz, Einsatzzweck und Grenzen.",
          "[Glimpse-v1 in der Ollama Library](https://ollama.com/llmvision/glimpse-v1) — Downloadgrößen und bekannte Grenzen.",
          "[GitHub-Vorabversion v1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1) — Vorabversion vom 6. November 2026.",
          "[Frigate-Dokumentation: Review Summaries](https://docs.frigate.video/configuration/genai/genai_review/) und [Frigate auf GitHub](https://github.com/blakeblackshear/frigate) — integrierte generative KI und MIT-Lizenz.",
          "[Blueprint Event Summary (v1.7.2)](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/blueprints/event_summary.yaml) — Standard-Prompts, Benachrichtigungsoptionen, Home-Assistant-Mindestversion.",
          "[Konfigurationscode (v1.7.2)](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/custom_components/llmvision/config_flow.py) — System-Prompts und Timeline-Sprachen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Home Assistant Assist Rezension](/de/power-local-llm/home-assistant-assist-review) — der in Home Assistant eingebaute Sprachassistent mit Ollama- und OpenAI-Agenten.",
          "[Ollama Rezension](/de/power-local-llm/ollama-review) — der lokale Modell-Runner, den LLM Vision als Anbieter nutzen kann.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.",
          "[Frigate NVR einrichten](/de/smart-home/frigate-nvr-home-assistant-setup) — Detektoren, Zonen und Anbindung an Home Assistant für den Rekorder hinter Frigate-Ereignissen.",
          "[Lokale KI-Überwachungskameras](/de/smart-home/local-ai-security-camera) — Kameraanalyse mit Frigate im eigenen Netzwerk halten.",
          "[Ollama mit Home Assistant verbinden](/de/smart-home/home-assistant-ollama-integration) — der Ollama-Server, den LLM Vision als lokalen Anbieter nutzen kann."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/llm-vision-review-hero-es.webp",
    "title": "Reseña de LLM Vision: análisis de cámaras para Home Assistant con LLM de visión",
    "seoTitle": "Reseña de LLM Vision para Home Assistant: cámaras",
    "intro": "LLM Vision es una integración gratuita de Home Assistant que envía imágenes de cámara, clips de vídeo y eventos de Frigate a un modelo de lenguaje multimodal y devuelve una descripción en texto que pueden usar las notificaciones, las automatizaciones y una línea de tiempo de eventos. No hace ningún trabajo de IA por sí misma: conectas un proveedor, ya sea Ollama, Open WebUI o LocalAI en tu propio hardware, o un servicio en la nube. El desarrollador es Valentin Fröhlich. Esta reseña se basa en el [sitio web](https://llmvision.org), la [documentación](https://llm-vision.gitbook.io/getting-started), el [repositorio de GitHub](https://github.com/valentinfrlch/ha-llmvision) con sus versiones y su archivo de privacidad, y las páginas del modelo Glimpse-v1; PromptQuorum no ha probado la integración en la práctica.",
    "metaDescription": "Reseña de LLM Vision: integración gratuita de Home Assistant que describe imágenes de cámara y eventos de Frigate con un LLM de visión, local o en la nube.",
    "twitterDescription": "Reseña de LLM Vision: análisis de cámaras en Home Assistant con el LLM de visión que elijas, desde Ollama en tu hardware hasta API en la nube. Qué confirman las fuentes y qué dejan abierto.",
    "audience": "Usuarios de Home Assistant con cámaras o Frigate que quieren saber qué hace LLM Vision, qué proveedores de IA necesita, adónde van las imágenes y qué afirmaciones dejan abiertas las fuentes.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña LLM Vision",
    "targetKeywords": [
      "reseña llm vision",
      "llm vision home assistant",
      "home assistant cámara ia",
      "home assistant ollama visión",
      "integración frigate llm",
      "llm de visión local cámara de seguridad",
      "llmvision hacs",
      "llm camera app",
      "llmvision"
    ],
    "current_models_mentioned": [
      "Glimpse-v1",
      "gemma3:12b"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LLM Vision (versión 1.7.2) es una integración gratuita de Home Assistant, con licencia Apache-2.0, que hace que un modelo de lenguaje con visión describa imágenes de cámara, vídeos, transmisiones en directo y eventos de Frigate.** No incluye modelo: conectas un proveedor de IA local o en la nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Las imágenes de cámara se quedan en mi red con LLM Vision?",
        "answer": "Solo si eliges un proveedor local. La integración envía fotogramas al proveedor que configures: con Ollama, Open WebUI o LocalAI en tu propio hardware se quedan contigo; con un proveedor en la nube van a los servidores de esa empresa. Según el archivo de privacidad, la integración en sí no tiene telemetría. Excepciones: un proveedor de respaldo en la nube, o un servidor local que reenvía a un modelo en la nube, sí envía fotogramas fuera.",
        "bullets": [
          "Cuatro acciones cubren las entradas: Images, Videos, Streams y Data, que actualiza una entidad de Home Assistant a partir de una imagen.",
          "Un reductor de resolución integrado baja el tamaño de la imagen para reducir el consumo de tokens y el coste.",
          "Los resultados pueden aparecer en el panel mediante una Timeline Card y una Preview Card."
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
        "label": "¿Qué es LLM Vision?",
        "anchor": "what-is-llm-vision"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo empezar",
        "anchor": "getting-started"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Notificaciones y automatizaciones",
        "anchor": "notifications-and-automations"
      },
      {
        "label": "Modelos locales recomendados",
        "anchor": "local-models"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "LLM Vision es una integración de Home Assistant que permite a un LLM de visión describir imágenes de cámara, vídeo y eventos de Frigate, con el modelo aportado por un proveedor local o en la nube que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Tu cámara o Frigate entrega una imagen a un modelo de IA que configuras por separado, y la respuesta vuelve como texto que Home Assistant puede mostrar, guardar o usar para actuar."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.7.2 (3 de septiembre de 2026) es la última estable; la versión preliminar 1.7.3-beta.1 llegó el 6 de noviembre de 2026 y su rama recibió commits hasta el 12 de noviembre de 2026, así que no corresponde ningún aviso de proyecto abandonado.",
          "Coste: la integración es gratuita; los proveedores en la nube facturan según sus condiciones (algunos tienen nivel gratuito).",
          "IA: no incluye ningún modelo, conectas el proveedor que prefieras.",
          "Privacidad: el archivo de privacidad indica que la integración no contiene telemetría; adónde van las imágenes depende de tu proveedor, consulta Flujo de datos y privacidad.",
          "Desarrollador: una persona a título individual, Valentin Fröhlich, que afirma que el proyecto no está respaldado por ninguno de los proveedores citados ni asociado a ellos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en llmvision.org, la documentación, el repositorio de GitHub, su archivo de privacidad y las páginas del modelo Glimpse-v1. PromptQuorum no ha instalado, ejecutado ni medido la integración, así que no se evalúan la velocidad, la precisión de detección ni la calidad de las descripciones."
          }
        ]
      },
      "overview": {
        "id": "what-is-llm-vision",
        "title": "¿Qué es LLM Vision?",
        "content": [
          "**LLM Vision es una integración personalizada de Home Assistant que pasa a un modelo de lenguaje multimodal imágenes de cámaras, entidades de imagen, archivos de vídeo y eventos de Frigate.** El sitio la presenta como «Visual Intelligence for your Home» y el repositorio de GitHub se creó el 14 de mayo de 2024.",
          "Es un complemento para una instalación domótica existente, no una aplicación independiente: necesitas un Home Assistant en funcionamiento, la tienda comunitaria HACS y un proveedor de IA. El desarrollador es Valentin Fröhlich, citado en la línea de copyright del sitio; el repositorio indica un segundo responsable del código en GitHub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**LLM Vision se instala desde HACS dentro de Home Assistant; no hay descarga aparte, aplicación de tienda ni instalador.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Instalación",
            "Cómo conseguirlo": "[LLM Vision en GitHub](https://github.com/valentinfrlch/ha-llmvision), añadido con HACS"
          },
          {
            "Opción": "Configuración",
            "Cómo conseguirlo": "Añadir en Dispositivos y servicios, preparar la carpeta /media para capturas y añadir un proveedor de IA"
          },
          {
            "Opción": "Proveedores locales",
            "Cómo conseguirlo": "Ollama, Open WebUI o LocalAI en tu propio hardware"
          },
          {
            "Opción": "Proveedores en la nube",
            "Cómo conseguirlo": "OpenAI, Anthropic, Google, OpenRouter, AWS, Groq o Azure AI, facturados según las condiciones de cada proveedor (algunos tienen nivel gratuito)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "La integración es gratuita; las donaciones con Buy Me a Coffee son opcionales"
          },
          {
            "Opción": "Documentación",
            "Cómo conseguirlo": "[Guía de inicio](https://llm-vision.gitbook.io/getting-started)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[llmvision.org](https://llmvision.org)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[PRIVACY.md en GitHub](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[Licencia Apache-2.0 en GitHub](https://github.com/valentinfrlch/ha-llmvision)"
          }
        ],
        "note": "Versión revisada: 1.7.2 (3 de septiembre de 2026, GitHub). El manifiesto de la integración en el repositorio sigue indicando 1.7.1 y el sitio web v1.7.0, así que ambos van por detrás de la versión publicada. Para la integración en sí, ni el manifiesto ni el archivo de HACS indican una versión mínima de Home Assistant; el blueprint Event Summary requiere 2024.10.0 o posterior. Además, quienes usan Home Assistant Container quizá tengan que montar la carpeta /media. El 6 de noviembre de 2026 se publicó la versión preliminar [1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1); no es la versión estable."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Cómo empezar",
        "content": [
          "**Los pasos siguen el README del desarrollador; PromptQuorum no los ha ejecutado.**"
        ],
        "numberedItems": [
          {
            "title": "Instalar la integración",
            "whyItMatters": "Instala LLM Vision desde HACS y reinicia Home Assistant."
          },
          {
            "title": "Añadirla a Home Assistant",
            "whyItMatters": "Busca LLM Vision en Dispositivos y servicios y confirma con los ajustes predeterminados."
          },
          {
            "title": "Preparar la carpeta multimedia",
            "whyItMatters": "Las capturas se guardan en /media; quienes usan Home Assistant Container quizá tengan que montarla."
          },
          {
            "title": "Añadir un proveedor de IA",
            "whyItMatters": "Vuelve a la página de la integración y añade una entrada para tu proveedor, por ejemplo Ollama en tu propio servidor o una clave de API en la nube."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada elemento procede del sitio o del repositorio del desarrollador; ninguno se ha probado de forma independiente.**"
        ],
        "items": [
          "**Cuatro acciones.** Images analiza cámaras, entidades de imagen o archivos; Videos extrae fotogramas de un archivo de vídeo o de un evento de Frigate; Streams captura fotogramas de entidades de cámara; Data analiza una imagen y actualiza un ayudante numérico, de texto, de selección o booleano. Groq no admite Videos ni Streams.",
          "**Notificaciones.** Las transmisiones de cámara y los eventos de Frigate se analizan casi en tiempo real, y los resultados pueden alimentar notificaciones y automatizaciones.",
          "**Línea de tiempo y memoria.** Los eventos solo se guardan si «remember» está activado; con «important» se clasifican y solo se conservan si se consideran importantes, y aparecen como entidades de calendario. Preguntar por ellos a través de Assist requiere una integración de conversación.",
          "**Canalización de imágenes.** Según el sitio, elige los fotogramas relevantes y los optimiza para la inferencia, y un reductor de resolución disminuye el tamaño y el consumo de tokens.",
          "**Glimpse-v1.** El modelo abierto de visión y lenguaje del desarrollador, de 4000 millones de parámetros, para resumir eventos de seguridad del hogar, en beta, en [Hugging Face y la biblioteca de Ollama](https://llmvision.org/glimpse/).",
          "**Idiomas.** Inglés, alemán, neerlandés, francés, español, portugués, italiano, polaco y sueco, con más idiomas añadidos con el tiempo."
        ],
        "note": "No se probaron la precisión de detección, la latencia ni la calidad de las descripciones."
      },
      "automations": {
        "id": "notifications-and-automations",
        "title": "Notificaciones y automatizaciones a partir de eventos de cámara",
        "content": [
          "**El desarrollador ofrece un blueprint oficial, Event Summary, que convierte los cambios de una cámara o de un sensor de movimiento en una notificación en el móvil con un resumen.** Un blueprint es una automatización de Home Assistant ya preparada que configuras en lugar de escribirla."
        ],
        "items": [
          "**Valores predeterminados.** La documentación indica un tiempo de espera de 10 minutos, una grabación de 5 segundos, 3 fotogramas analizados y un ancho de fotograma de 1280 píxeles.",
          "**Flujo de la notificación.** Primero llega una notificación básica que se actualiza cuando el resumen está listo. La documentación solo muestra vista previa en directo en iOS; Android muestra una captura.",
          "**Frigate.** Con Frigate también debe estar instalada la integración oficial de Frigate para Home Assistant.",
          "**Actualizaciones.** Vuelve a importar el blueprint tras las actualizaciones de LLM Vision y mantén la integración, la Timeline Card y el blueprint en versiones que coincidan.",
          "**Control del coste.** Con un proveedor en la nube de pago, el tiempo de espera limita la frecuencia con la que se ejecuta la automatización y, por tanto, con la que se te cobra.",
          "**Acciones críticas.** La documentación advierte que no uses LLM Vision para desbloquear puertas automáticamente ni para acciones igual de críticas."
        ]
      },
      "models": {
        "id": "local-models",
        "title": "Modelos locales que recomienda el desarrollador",
        "content": [
          "**Para una configuración local, la documentación dice que LLM Vision funciona mejor con el modelo propio Glimpse-v1 a través de Ollama.** Son recomendaciones del desarrollador; PromptQuorum no ha comparado ninguno."
        ],
        "items": [
          "**Glimpse-v1.** Unos 4000 millones de parámetros, creado sobre Gemma 3 de Google y publicado bajo los [Gemma Terms of Use](https://ai.google.dev/gemma/terms) según su [ficha de modelo](https://huggingface.co/llmvision/glimpse-v1). El desarrollador declara 1,9 veces la precisión del modelo base en su tarea de seguridad del hogar.",
          "**Tamaño de descarga.** La [biblioteca de Ollama](https://ollama.com/llmvision/glimpse-v1) ofrece una versión de 5.0 GB (Q8_0, que el desarrollador recomienda encarecidamente si el hardware lo permite) y otra Q4_K_M de 3.3 GB, con una pérdida de calidad que describe como media.",
          "**Límites conocidos.** Glimpse-v1 resume una sola imagen de cámara con su propio prompt, no es un modelo de chat y solo admite inglés. El desarrollador señala alucinaciones cuando la memoria de LLM Vision está activada (consejo: desactivarla) y coches que a veces se consideran parados, lo que da «no activity».",
          "**No sirve para identificar.** La ficha del modelo indica que no está diseñado para identificar personas, reconocimiento biométrico, vigilancia de personas identificables ni decisiones críticas para la seguridad sin revisión humana.",
          "**Modelos generales.** La documentación también recomienda gemma3:12b para autoalojamiento, indicando que cabe en 12 GB de VRAM, y cita gemma3 y qwen2.5vl como modelos de Ollama recomendados.",
          "**Ollama en otro equipo.** Si Home Assistant y Ollama se ejecutan en equipos distintos, la documentación indica definir OLLAMA_HOST como 0.0.0.0, lo que hace que Ollama sea accesible desde la red; hazlo solo en una red de confianza."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La integración envía las imágenes solo al proveedor que configures, así que su destino depende por completo de esa elección.** Con Ollama, Open WebUI o LocalAI en tu propio hardware, el análisis se queda contigo; con OpenAI, Anthropic, Google, OpenRouter, AWS, Groq o Azure AI, los fotogramas viajan a los servidores de esa empresa y quedan sujetos a sus condiciones.",
          "El archivo de privacidad (vigente desde el 15 de febrero de 2026) dice que la integración de Home Assistant no contiene telemetría: el desarrollador no recibe datos de uso, no ve qué proveedores configuras y no tiene acceso a tus datos de Home Assistant. El desarrollador no exige cuenta, y solo el sitio web usa Google Analytics. El sitio añade que los eventos analizados nunca salen de tu instancia de Home Assistant, mientras que el manifiesto de la integración la clasifica como cloud polling.",
          "Dos ajustes pueden ampliar adónde van los datos. El proveedor de respaldo, opcional, reintenta una petición fallida con un segundo proveedor, así que un respaldo en la nube puede recibir fotogramas aunque tu proveedor principal sea local. Preguntar a Assist por los eventos guardados requiere una integración de conversación: la documentación indica que se probó con OpenAI Conversation y que las de Google y Anthropic deberían funcionar; todas son servicios en la nube que recibirían los títulos y resúmenes de los eventos. Revisa también Open WebUI: si está conectado a un modelo en la nube, los fotogramas que recibe se reenvían a ese servicio. Con la memoria (beta) activada, tus imágenes de referencia guardadas, que pueden mostrar personas, se envían al proveedor en cada petición que la usa; reconocer personas puede estar sujeto a normas más estrictas sobre datos biométricos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador, no resultados de una auditoría, y PromptQuorum no ha inspeccionado el tráfico de red. La afirmación del sitio sobre los eventos se refiere a los eventos almacenados, no a las llamadas a un proveedor."
          },
          {
            "type": "note",
            "text": "Las cámaras graban a personas. Grabar y analizar imágenes de visitantes, vecinos, empleados o espacios públicos puede estar limitado por la normativa de protección de datos y privacidad: consulta las reglas de tu país, orienta las cámaras en consecuencia e informa a las personas cuando sea obligatorio. Esto no es asesoramiento legal."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Home Assistant con cámaras** que quieren una descripción en texto de un evento del timbre o del acceso en la notificación.",
          "**Usuarios de Frigate** que quieren eventos resumidos y consultables en una línea de tiempo.",
          "**Quienes operan Ollama, Open WebUI o LocalAI** y quieren analizar los fotogramas en su propio hardware."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Rendimiento.** La precisión de detección, la latencia, los requisitos de hardware y el coste por consulta no se han probado, y el sitio no indica ningún requisito de hardware.",
          "**Funcionamiento totalmente local.** La documentación describe Ollama, Open WebUI y LocalAI como proveedores autoalojados, pero su guía para preguntar a Assist cita integraciones de conversación de OpenAI, Google y Anthropic, así que allí no se documenta una configuración local de extremo a extremo.",
          "**Versión de Home Assistant.** El manifiesto y el archivo de HACS de la integración no indican ninguna; el blueprint Event Summary requiere 2024.10.0 o posterior.",
          "**Requisitos de hardware de Glimpse-v1.** El desarrollador indica tamaños de descarga pero ningún requisito de RAM o VRAM, y las condiciones de Gemma incluyen restricciones de uso que conviene leer."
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
            "App": "[Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review)",
            "Plataformas": "Linux, web, iPhone, Android",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Asistente de voz integrado; agentes LLM con Ollama u OpenAI"
          },
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Ejecutor local de modelos que LLM Vision puede usar como proveedor"
          },
          {
            "App": "[Frigate](/es/smart-home/frigate-nvr-home-assistant-setup)",
            "Plataformas": "Linux (Docker)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Grabador de vídeo en red con sus propios resúmenes de eventos y descripciones de objetos con IA generativa"
          }
        ],
        "note": "Comprueba el precio, la licencia y las plataformas actuales de cada app en su propia página antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar un proveedor que no está en la lista?",
            "a": "Según el sitio, también pueden usarse proveedores con un punto de acceso de API compatible con OpenAI, quizá con una configuración adicional."
          },
          {
            "q": "¿Hay una versión de pago o una suscripción?",
            "a": "No figura ninguna; el sitio solo muestra un enlace de donación opcional de Buy Me a Coffee, y la integración en sí es gratuita."
          },
          {
            "q": "¿Dónde obtengo ayuda o informo de un error?",
            "a": "El sitio enlaza GitHub Discussions, un servidor de Discord y un hilo de la comunidad de Home Assistant, e indica [hello@llmvision.org](mailto:hello@llmvision.org) como contacto. Su enlace «Report a bug» apunta al repositorio aparte de la tarjeta del panel, no al principal. Para la integración, el README remite a las [incidencias del repositorio principal](https://github.com/valentinfrlch/ha-llmvision/issues)."
          },
          {
            "q": "¿LLM Vision es una app de cámara para mi móvil?",
            "a": "No. Es una integración que funciona dentro de Home Assistant y usa las cámaras que Home Assistant ya puede mostrar. Los resultados llegan al móvil como notificaciones a través de la app de Home Assistant."
          },
          {
            "q": "¿Qué modelo local conviene usar con LLM Vision?",
            "a": "Según la documentación, funciona mejor con Glimpse-v1 a través de Ollama; también recomienda gemma3:12b para autoalojamiento en 12 GB de VRAM. Glimpse-v1 solo admite inglés. PromptQuorum no ha comparado los modelos."
          },
          {
            "q": "¿Puede LLM Vision desbloquear puertas o servir como sistema de seguridad?",
            "a": "La documentación desaconseja usarlo para desbloquear puertas automáticamente o para acciones igual de críticas, y la ficha de Glimpse-v1 indica que no debe ser la única señal para una respuesta de emergencia. Los modelos de visión pueden describir cosas que no están."
          },
          {
            "q": "¿Puedo preguntar a Home Assistant qué pasó en la puerta de casa?",
            "a": "Sí, si los eventos se guardan en la línea de tiempo, hay una integración de conversación conectada a Assist y añades el breve script de la documentación que devuelve los eventos. Los ejemplos documentados son integraciones en la nube."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LLM Vision convierte en texto las imágenes de cámara, los vídeos y los eventos de Frigate de Home Assistant mediante un modelo de visión que tú eliges, es gratuito bajo Apache-2.0 y una rama beta de la 1.7.3 recibió commits el 12 de noviembre de 2026. En contra, no trae un modelo propio, los proveedores en la nube reciben tus fotogramas, para la integración en sí no se indica ni una versión mínima de Home Assistant (el blueprint requiere la 2024.10.0) ni un requisito de hardware, el modelo propio Glimpse-v1 solo funciona en inglés, y la precisión y la velocidad no se han probado. Encaja con propietarios de Home Assistant que puedan ejecutar Ollama, Open WebUI o LocalAI por su cuenta; quien envíe fotogramas a un proveedor en la nube debería leer antes las condiciones de ese proveedor."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de LLM Vision](https://llmvision.org) — funciones, proveedores, privacidad y notas de instalación.",
          "[Página de Glimpse-v1](https://llmvision.org/glimpse/) — descripción del modelo y disponibilidad.",
          "[LLM Vision en GitHub](https://github.com/valentinfrlch/ha-llmvision) — README, licencia, manifiesto y commits.",
          "[Versión v1.7.2 en GitHub](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.2) — versión del 3 de septiembre de 2026.",
          "[Política de privacidad](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md) — telemetría y tratamiento de datos, vigente desde el 15 de febrero de 2026.",
          "[Documentación de LLM Vision](https://llm-vision.gitbook.io/getting-started) — blueprint, proveedores, ajustes y modelos recomendados.",
          "[Ficha del modelo Glimpse-v1](https://huggingface.co/llmvision/glimpse-v1) — licencia, uso previsto y limitaciones.",
          "[Glimpse-v1 en la biblioteca de Ollama](https://ollama.com/llmvision/glimpse-v1) — tamaños de descarga y limitaciones conocidas.",
          "[Versión preliminar v1.7.3-beta.1 en GitHub](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1) — versión preliminar del 6 de noviembre de 2026.",
          "[Documentación de Frigate: review summaries](https://docs.frigate.video/configuration/genai/genai_review/) y [Frigate en GitHub](https://github.com/blakeblackshear/frigate) — IA generativa integrada y licencia MIT.",
          "[Blueprint Event Summary (v1.7.2)](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/blueprints/event_summary.yaml) — versión mínima de Home Assistant."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) — el asistente de voz integrado en Home Assistant, con agentes de Ollama y OpenAI.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el ejecutor local de modelos que LLM Vision puede usar como proveedor.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.",
          "[Configurar Frigate NVR](/es/smart-home/frigate-nvr-home-assistant-setup) — detectores, zonas y conexión con Home Assistant para el grabador que genera los eventos de Frigate.",
          "[Cámaras de seguridad con IA local](/es/smart-home/local-ai-security-camera) — mantener el análisis de las cámaras en tu red con Frigate.",
          "[Conectar Ollama a Home Assistant](/es/smart-home/home-assistant-ollama-integration) — el servidor de Ollama que LLM Vision puede usar como proveedor local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/llm-vision-review-hero-fr.webp",
    "title": "Test de LLM Vision : analyse des caméras pour Home Assistant avec des LLM de vision",
    "seoTitle": "LLM Vision pour Home Assistant : analyse des caméras",
    "intro": "LLM Vision est une intégration gratuite pour Home Assistant qui envoie des images de caméra, des clips vidéo et des événements Frigate à un modèle de langage multimodal et renvoie une description textuelle que les notifications, les automatisations et une chronologie d’événements peuvent exploiter. Elle ne fait elle-même aucun travail d’IA : vous connectez un fournisseur, soit Ollama, Open WebUI ou LocalAI sur votre propre matériel, soit un service cloud. Le développeur est Valentin Fröhlich. Ce test s’appuie sur le [site web](https://llmvision.org), la [documentation](https://llm-vision.gitbook.io/getting-started), le [dépôt GitHub](https://github.com/valentinfrlch/ha-llmvision) avec ses versions et son fichier de confidentialité, ainsi que les pages du modèle Glimpse-v1 ; PromptQuorum n’a pas testé l’intégration en conditions réelles.",
    "metaDescription": "Test de LLM Vision : intégration gratuite pour Home Assistant qui décrit images de caméra et événements Frigate avec un LLM de vision, en local ou cloud.",
    "twitterDescription": "Test de LLM Vision : analyse des caméras pour Home Assistant avec un LLM de vision de votre choix, d’Ollama sur votre matériel aux API cloud. Ce que confirment les sources et ce qui reste ouvert.",
    "audience": "Utilisateurs de Home Assistant dotés de caméras ou de Frigate qui veulent savoir ce que fait LLM Vision, quels fournisseurs d’IA il exige, où partent les images et quelles affirmations les sources laissent ouvertes.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test LLM Vision",
    "targetKeywords": [
      "test llm vision",
      "llm vision home assistant",
      "home assistant caméra ia",
      "home assistant ollama vision",
      "intégration frigate llm",
      "llm de vision local caméra de surveillance",
      "llmvision hacs",
      "llm camera app",
      "llmvision"
    ],
    "current_models_mentioned": [
      "Glimpse-v1",
      "gemma3:12b"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LLM Vision (version 1.7.2) est une intégration Home Assistant gratuite, sous licence Apache-2.0, qui fait décrire images de caméra, vidéos, flux en direct et événements Frigate par un modèle de langage doté de vision.** Elle est livrée sans modèle : vous connectez un fournisseur d’IA local ou cloud.",
    "quickAnswerTop": {
      "fr": {
        "question": "Les images de caméra restent-elles sur mon réseau avec LLM Vision ?",
        "answer": "Seulement si vous choisissez un fournisseur local. L’intégration envoie des images au fournisseur que vous configurez : avec Ollama, Open WebUI ou LocalAI sur votre propre matériel, elles restent chez vous ; avec un fournisseur cloud, elles partent vers les serveurs de cette société. Selon le fichier de confidentialité, l’intégration elle-même n’a aucune télémétrie. Exceptions : un fournisseur de repli cloud, ou un serveur local qui relaie vers un modèle cloud, envoie tout de même des images à l’extérieur.",
        "bullets": [
          "Quatre actions couvrent les entrées : Images, Videos, Streams et Data, qui met à jour une entité Home Assistant à partir d’une image.",
          "Un réducteur de résolution intégré diminue la taille des images pour limiter la consommation de jetons et le coût.",
          "Les résultats peuvent s’afficher sur le tableau de bord via une Timeline Card et une Preview Card."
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
        "label": "Qu’est-ce que LLM Vision ?",
        "anchor": "what-is-llm-vision"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Pour démarrer",
        "anchor": "getting-started"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Notifications et automatisations",
        "anchor": "notifications-and-automations"
      },
      {
        "label": "Modèles locaux recommandés",
        "anchor": "local-models"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse-t-il",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
        "label": "Lectures associées",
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
            "text": "LLM Vision est une intégration Home Assistant qui permet à un LLM de vision de décrire images de caméra, vidéos et événements Frigate, le modèle étant fourni par un fournisseur local ou cloud de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Votre caméra ou Frigate transmet une image à un modèle d’IA que vous installez séparément, et la réponse revient sous forme de texte que Home Assistant peut afficher, enregistrer ou utiliser pour agir."
          }
        ],
        "items": [
          "Maintenance : la version 1.7.2 (3 septembre 2026) est la dernière version stable ; la préversion 1.7.3-beta.1 a suivi le 6 novembre 2026 et sa branche a reçu des commits jusqu’au 12 novembre 2026 ; aucun avertissement de projet abandonné ne s’applique.",
          "Coût : l’intégration est gratuite ; les fournisseurs cloud facturent selon leurs conditions (certains ont une offre gratuite).",
          "IA : aucun modèle n’est fourni, vous connectez le fournisseur de votre choix.",
          "Confidentialité : le fichier de confidentialité indique que l’intégration ne contient aucune télémétrie ; la destination des images dépend de votre fournisseur, voir Flux de données et confidentialité.",
          "Développeur : un développeur individuel, Valentin Fröhlich, qui précise que le projet n’est ni approuvé par les fournisseurs cités ni associé à eux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce test s’appuie sur llmvision.org, la documentation, le dépôt GitHub, son fichier de confidentialité et les pages du modèle Glimpse-v1. PromptQuorum n’a ni installé, ni exécuté, ni mesuré l’intégration ; la vitesse, la précision de détection et la qualité des descriptions ne sont donc pas évaluées."
          }
        ]
      },
      "overview": {
        "id": "what-is-llm-vision",
        "title": "Qu’est-ce que LLM Vision ?",
        "content": [
          "**LLM Vision est une intégration personnalisée pour Home Assistant qui transmet à un modèle de langage multimodal les images de caméras, d’entités image, de fichiers vidéo et d’événements Frigate.** Le site la présente comme « Visual Intelligence for your Home » et le dépôt GitHub a été créé le 14 mai 2024.",
          "C’est un complément pour une installation domotique existante, pas une application autonome : il faut un Home Assistant en fonctionnement, la boutique communautaire HACS et un fournisseur d’IA. Le développeur est Valentin Fröhlich, cité dans la mention de copyright du site ; le dépôt indique un second propriétaire du code sur GitHub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**LLM Vision s’installe depuis HACS dans Home Assistant ; il n’existe ni téléchargement séparé, ni application de boutique, ni installateur.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installation",
            "Comment l’obtenir": "[LLM Vision sur GitHub](https://github.com/valentinfrlch/ha-llmvision), ajouté via HACS"
          },
          {
            "Option": "Configuration",
            "Comment l’obtenir": "Ajouter sous Appareils et services, préparer /media pour les instantanés, puis ajouter un fournisseur d’IA"
          },
          {
            "Option": "Fournisseurs locaux",
            "Comment l’obtenir": "Ollama, Open WebUI ou LocalAI sur votre propre matériel"
          },
          {
            "Option": "Fournisseurs cloud",
            "Comment l’obtenir": "OpenAI, Anthropic, Google, OpenRouter, AWS, Groq ou Azure AI, facturés selon les conditions de chaque fournisseur (certains ont une offre gratuite)"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "L’intégration est gratuite ; les dons via Buy Me a Coffee sont facultatifs"
          },
          {
            "Option": "Documentation",
            "Comment l’obtenir": "[Guide de démarrage](https://llm-vision.gitbook.io/getting-started)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[llmvision.org](https://llmvision.org)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[PRIVACY.md sur GitHub](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[Licence Apache-2.0 sur GitHub](https://github.com/valentinfrlch/ha-llmvision)"
          }
        ],
        "note": "Version testée : 1.7.2 (3 septembre 2026, GitHub). Le manifeste de l’intégration dans le dépôt indique encore 1.7.1 et le site v1.7.0 : tous deux sont en retard sur la version publiée. Pour l’intégration elle-même, ni le manifeste ni le fichier HACS n’indiquent de version minimale de Home Assistant ; le blueprint Event Summary exige la 2024.10.0 ou une version ultérieure. Par ailleurs, les utilisateurs de Home Assistant Container devront peut-être monter le dossier /media. Une préversion, [1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1), a été publiée le 6 novembre 2026 ; ce n’est pas la version stable."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Pour démarrer",
        "content": [
          "**Les étapes suivent le README du développeur ; PromptQuorum ne les a pas exécutées.**"
        ],
        "numberedItems": [
          {
            "title": "Installer l’intégration",
            "whyItMatters": "Installez LLM Vision depuis HACS et redémarrez Home Assistant."
          },
          {
            "title": "L’ajouter à Home Assistant",
            "whyItMatters": "Recherchez LLM Vision sous Appareils et services et validez avec les paramètres par défaut."
          },
          {
            "title": "Préparer le dossier média",
            "whyItMatters": "Les instantanés sont stockés dans /media ; les utilisateurs de Home Assistant Container devront peut-être le monter."
          },
          {
            "title": "Ajouter un fournisseur d’IA",
            "whyItMatters": "Revenez à la page de l’intégration et ajoutez une entrée pour votre fournisseur, par exemple Ollama sur votre propre serveur ou une clé d’API cloud."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque élément ci-dessous provient du site ou du dépôt du développeur ; aucun n’a été testé de façon indépendante.**"
        ],
        "items": [
          "**Quatre actions.** Images analyse des caméras, des entités image ou des fichiers ; Videos extrait des images d’un fichier vidéo ou d’un événement Frigate ; Streams capture des images depuis des entités caméra ; Data analyse une image et met à jour une aide de type nombre, texte, sélection ou booléen. Groq ne prend pas en charge Videos ni Streams.",
          "**Notifications.** Les flux de caméra et les événements Frigate sont analysés quasiment en temps réel, et les résultats peuvent alimenter notifications et automatisations.",
          "**Chronologie et mémoire.** Les événements ne sont enregistrés que si « remember » est activé ; avec « important », ils sont classés et conservés seulement s’ils sont jugés importants, puis apparaissent comme entités de calendrier. Les interroger via Assist nécessite une intégration de conversation.",
          "**Pipeline d’images.** Selon le site, il choisit les images pertinentes et les optimise pour l’inférence, et un réducteur de résolution diminue la taille et la consommation de jetons.",
          "**Glimpse-v1.** Le modèle de vision et de langage ouvert du développeur, de 4 milliards de paramètres, pour résumer les événements de sécurité à domicile, en bêta, sur [Hugging Face et la bibliothèque Ollama](https://llmvision.org/glimpse/).",
          "**Langues.** Anglais, allemand, néerlandais, français, espagnol, portugais, italien, polonais et suédois, d’autres s’ajoutant au fil du temps."
        ],
        "note": "La précision de détection, la latence et la qualité des descriptions n’ont pas été testées."
      },
      "automations": {
        "id": "notifications-and-automations",
        "title": "Notifications et automatisations à partir des événements caméra",
        "content": [
          "**Le développeur fournit un blueprint officiel, Event Summary, qui transforme un changement d’état d’une caméra ou d’un détecteur de mouvement en notification sur téléphone avec un résumé.** Un blueprint est une automatisation Home Assistant prête à l’emploi, que vous configurez au lieu de l’écrire."
        ],
        "items": [
          "**Valeurs par défaut.** La documentation indique un délai de répit de 10 minutes, un enregistrement de 5 secondes, 3 images analysées et une largeur d’image de 1 280 pixels.",
          "**Déroulement de la notification.** Une notification simple arrive d’abord, puis elle est mise à jour quand le résumé est prêt. La documentation ne montre un aperçu en direct que sur iOS ; Android affiche un instantané.",
          "**Frigate.** Avec Frigate, l’intégration officielle Frigate pour Home Assistant doit aussi être installée.",
          "**Mises à jour.** Réimportez le blueprint après les mises à jour de LLM Vision et gardez l’intégration, la Timeline Card et le blueprint sur des versions concordantes.",
          "**Maîtrise des coûts.** Avec un fournisseur cloud payant, le délai de répit limite la fréquence d’exécution de l’automatisation, donc celle de la facturation.",
          "**Actions critiques.** La documentation met en garde : n’utilisez pas LLM Vision pour déverrouiller automatiquement des portes ni pour des actions aussi critiques."
        ]
      },
      "models": {
        "id": "local-models",
        "title": "Les modèles locaux recommandés par le développeur",
        "content": [
          "**Pour une installation locale, la documentation indique que LLM Vision fonctionne au mieux avec le modèle maison Glimpse-v1 via Ollama.** Ce sont les recommandations du développeur ; PromptQuorum n’a comparé aucun de ces modèles."
        ],
        "items": [
          "**Glimpse-v1.** Environ 4 milliards de paramètres, construit sur Gemma 3 de Google et publié sous les [Gemma Terms of Use](https://ai.google.dev/gemma/terms) selon sa [fiche modèle](https://huggingface.co/llmvision/glimpse-v1). Le développeur annonce une précision 1,9 fois supérieure à celle du modèle de base sur sa tâche de sécurité à domicile.",
          "**Taille du téléchargement.** La [bibliothèque Ollama](https://ollama.com/llmvision/glimpse-v1) propose une version de 5.0 GB (Q8_0, vivement recommandée par le développeur si le matériel suit) et une version Q4_K_M de 3.3 GB, avec une perte de qualité qualifiée de moyenne.",
          "**Limites connues.** Glimpse-v1 résume une seule image de caméra avec son propre prompt, ce n’est pas un modèle de discussion et il ne comprend que l’anglais. Le développeur signale des hallucinations quand la mémoire de LLM Vision est activée (conseil : la désactiver) et des voitures parfois jugées à l’arrêt, ce qui donne « no activity ».",
          "**Pas d’identification.** La fiche modèle précise qu’il n’est pas conçu pour l’identification de personnes, la reconnaissance biométrique, la surveillance de personnes identifiables ni les décisions critiques pour la sécurité sans contrôle humain.",
          "**Modèles généralistes.** La documentation recommande aussi gemma3:12b en auto-hébergement, en indiquant qu’il tient dans 12 GB de VRAM, et cite gemma3 et qwen2.5vl parmi les modèles Ollama recommandés.",
          "**Ollama sur une autre machine.** Si Home Assistant et Ollama tournent sur des machines différentes, la documentation fait définir OLLAMA_HOST sur 0.0.0.0, ce qui rend Ollama accessible depuis le réseau ; ne le faites que sur un réseau de confiance."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L’intégration n’envoie les images qu’au fournisseur que vous configurez ; leur destination dépend donc entièrement de ce choix.** Avec Ollama, Open WebUI ou LocalAI sur votre propre matériel, l’analyse reste chez vous ; avec OpenAI, Anthropic, Google, OpenRouter, AWS, Groq ou Azure AI, les images partent vers les serveurs de cette société et relèvent de ses conditions.",
          "Le fichier de confidentialité (en vigueur depuis le 15 février 2026) indique que l’intégration Home Assistant ne contient aucune télémétrie : le développeur ne reçoit aucune donnée d’usage, ne voit pas quels fournisseurs vous configurez et n’a pas accès à vos données Home Assistant. Le développeur n’exige aucun compte, et seul le site utilise Google Analytics. Le site ajoute que les événements analysés ne quittent jamais votre instance Home Assistant, alors que le manifeste de l’intégration la classe en cloud polling.",
          "Deux réglages peuvent élargir la destination des données. Le fournisseur de repli, facultatif, relance une requête échouée auprès d’un second fournisseur : un repli cloud peut donc recevoir des images même si votre fournisseur principal est local. Interroger Assist sur les événements enregistrés nécessite une intégration de conversation : la documentation indique des essais avec OpenAI Conversation et précise que celles de Google et d’Anthropic devraient fonctionner ; ce sont tous des services cloud, qui recevraient les titres et résumés des événements. Vérifiez aussi Open WebUI : s’il est relié à un modèle cloud, les images qui lui sont envoyées sont transmises à ce service. Avec la mémoire (bêta) activée, vos images de référence enregistrées, qui peuvent montrer des personnes, sont envoyées au fournisseur à chaque requête qui l’utilise ; la reconnaissance de personnes peut relever de règles plus strictes sur les données biométriques."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit de déclarations du développeur, pas de résultats d’audit, et PromptQuorum n’a pas inspecté le trafic réseau. L’affirmation du site sur les événements concerne les événements enregistrés, pas les appels adressés à un fournisseur."
          },
          {
            "type": "note",
            "text": "Les caméras filment des personnes. L’enregistrement et l’analyse d’images de visiteurs, de voisins, de salariés ou de l’espace public peuvent être limités par le droit à la protection des données et à la vie privée : vérifiez les règles applicables chez vous, orientez les caméras en conséquence et informez les personnes lorsque c’est exigé. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Les utilisateurs de Home Assistant dotés de caméras** qui veulent une description textuelle d’un événement de sonnette ou d’allée dans la notification.",
          "**Les utilisateurs de Frigate** qui souhaitent des événements résumés et consultables dans une chronologie.",
          "**Les exploitants d’Ollama, d’Open WebUI ou de LocalAI** qui veulent analyser les images sur leur propre matériel."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Performances.** La précision de détection, la latence, les besoins matériels et le coût par requête ne sont pas testés, et le site n’indique aucune exigence matérielle.",
          "**Fonctionnement entièrement local.** La documentation présente Ollama, Open WebUI et LocalAI comme fournisseurs auto-hébergés, mais son guide pour interroger Assist cite des intégrations de conversation d’OpenAI, de Google et d’Anthropic : une installation locale de bout en bout n’y est donc pas documentée.",
          "**Version de Home Assistant.** Le manifeste et le fichier HACS de l’intégration n’en indiquent aucune ; le blueprint Event Summary exige la 2024.10.0 ou une version ultérieure.",
          "**Besoins matériels de Glimpse-v1.** Le développeur indique les tailles de téléchargement mais aucune exigence de RAM ou de VRAM, et les conditions Gemma comportent des restrictions d’usage à lire."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)",
            "Plateformes": "Linux, web, iPhone, Android",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Assistant vocal intégré ; agents LLM via Ollama ou OpenAI"
          },
          {
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Exécuteur de modèles local que LLM Vision peut utiliser comme fournisseur"
          },
          {
            "Application": "[Frigate](/fr/smart-home/frigate-nvr-home-assistant-setup)",
            "Plateformes": "Linux (Docker)",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Enregistreur vidéo réseau avec ses propres résumés d’événements et descriptions d’objets par IA générative"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre page avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser un fournisseur absent de la liste ?",
            "a": "Selon le site, les fournisseurs dotés d’un point d’accès API compatible OpenAI peuvent aussi être utilisés, parfois avec une configuration supplémentaire."
          },
          {
            "q": "Existe-t-il une version payante ou un abonnement ?",
            "a": "Aucun n’est indiqué ; le site ne montre qu’un lien de don facultatif Buy Me a Coffee, et l’intégration elle-même est gratuite."
          },
          {
            "q": "Où obtenir de l’aide ou signaler un bogue ?",
            "a": "Le site renvoie vers GitHub Discussions, un serveur Discord et un fil de la communauté Home Assistant, et indique [hello@llmvision.org](mailto:hello@llmvision.org) comme contact. Son lien « Report a bug » mène au dépôt distinct de la carte de tableau de bord, pas au dépôt principal. Pour l’intégration elle-même, le README renvoie aux [tickets du dépôt principal](https://github.com/valentinfrlch/ha-llmvision/issues)."
          },
          {
            "q": "LLM Vision est-il une application caméra pour mon téléphone ?",
            "a": "Non. C’est une intégration qui fonctionne dans Home Assistant et utilise les caméras que Home Assistant sait déjà afficher. Les résultats arrivent sur le téléphone sous forme de notifications via l’application Home Assistant."
          },
          {
            "q": "Quel modèle local utiliser avec LLM Vision ?",
            "a": "Selon la documentation, il fonctionne au mieux avec Glimpse-v1 via Ollama ; elle recommande aussi gemma3:12b en auto-hébergement dans 12 GB de VRAM. Glimpse-v1 ne comprend que l’anglais. PromptQuorum n’a pas comparé ces modèles."
          },
          {
            "q": "LLM Vision peut-il déverrouiller des portes ou servir de système de sécurité ?",
            "a": "La documentation déconseille de l’utiliser pour déverrouiller automatiquement des portes ou pour des actions aussi critiques, et la fiche de Glimpse-v1 déconseille d’en faire le seul signal pour une intervention d’urgence. Les modèles de vision peuvent décrire des choses qui n’existent pas."
          },
          {
            "q": "Puis-je demander à Home Assistant ce qui s’est passé à la porte d’entrée ?",
            "a": "Oui, si les événements sont enregistrés dans la chronologie, si une intégration de conversation est reliée à Assist et si vous ajoutez le court script de la documentation qui renvoie les événements. Les exemples documentés sont des intégrations cloud."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LLM Vision transforme les images de caméra, les vidéos et les événements Frigate de Home Assistant en texte grâce à un modèle de vision de votre choix, il est gratuit sous Apache-2.0 et une branche bêta de la 1.7.3 a reçu des commits le 12 novembre 2026. En contrepartie, il n’apporte aucun modèle propre, les fournisseurs cloud reçoivent vos images, pour l’intégration elle-même, ni version minimale de Home Assistant (le blueprint exige la 2024.10.0) ni exigence matérielle ne sont indiquées, le modèle maison Glimpse-v1 ne comprend que l’anglais, et la précision comme la vitesse ne sont pas testées. Il convient aux propriétaires de Home Assistant capables d’exploiter eux-mêmes Ollama, Open WebUI ou LocalAI ; qui envoie des images à un fournisseur cloud doit d’abord lire les conditions de celui-ci."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site web de LLM Vision](https://llmvision.org) — fonctions, fournisseurs, confidentialité et notes d’installation.",
          "[Page de Glimpse-v1](https://llmvision.org/glimpse/) — description du modèle et disponibilité.",
          "[LLM Vision sur GitHub](https://github.com/valentinfrlch/ha-llmvision) — README, licence, manifeste et commits.",
          "[Version GitHub v1.7.2](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.2) — version du 3 septembre 2026.",
          "[Politique de confidentialité](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md) — télémétrie et traitement des données, en vigueur depuis le 15 février 2026.",
          "[Documentation de LLM Vision](https://llm-vision.gitbook.io/getting-started) — blueprint, fournisseurs, réglages et modèles recommandés.",
          "[Fiche modèle de Glimpse-v1](https://huggingface.co/llmvision/glimpse-v1) — licence, usage prévu et limites.",
          "[Glimpse-v1 dans la bibliothèque Ollama](https://ollama.com/llmvision/glimpse-v1) — tailles de téléchargement et limites connues.",
          "[Préversion GitHub v1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1) — préversion du 6 novembre 2026.",
          "[Documentation Frigate : review summaries](https://docs.frigate.video/configuration/genai/genai_review/) et [Frigate sur GitHub](https://github.com/blakeblackshear/frigate) — IA générative intégrée et licence MIT.",
          "[Blueprint Event Summary (v1.7.2)](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/blueprints/event_summary.yaml) — version minimale de Home Assistant."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) — l’assistant vocal intégré à Home Assistant, avec agents Ollama et OpenAI.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — l’exécuteur de modèles local que LLM Vision peut utiliser comme fournisseur.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.",
          "[Installer Frigate NVR](/fr/smart-home/frigate-nvr-home-assistant-setup) — détecteurs, zones et liaison avec Home Assistant pour l’enregistreur à l’origine des événements Frigate.",
          "[Caméras de surveillance avec IA locale](/fr/smart-home/local-ai-security-camera) — garder l’analyse des caméras sur votre réseau avec Frigate.",
          "[Connecter Ollama à Home Assistant](/fr/smart-home/home-assistant-ollama-integration) — le serveur Ollama que LLM Vision peut utiliser comme fournisseur local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/llm-vision-review-hero-ja.webp",
    "title": "LLM Visionレビュー：ビジョンLLMでHome Assistantのカメラを解析",
    "seoTitle": "LLM Vision Home Assistant解析レビュー",
    "intro": "LLM Visionは、カメラ画像・動画クリップ・Frigateイベントをマルチモーダル言語モデルに送り、通知・オートメーション・イベントタイムラインで使えるテキスト説明を返す、無料のHome Assistant連携です。AIの処理は自分では行わず、Ollama、Open WebUI、LocalAIを自分のハードウェアで動かすか、クラウドサービスを接続して利用します。開発者はValentin Fröhlich氏です。このレビューは、[公式サイト](https://llmvision.org)、[ドキュメント](https://llm-vision.gitbook.io/getting-started)、リリースとプライバシーファイルを含む[GitHubリポジトリ](https://github.com/valentinfrlch/ha-llmvision)、Glimpse-v1モデルのページに基づきます。PromptQuorumは実機での動作テストを行っていません。",
    "metaDescription": "LLM Visionレビュー：カメラ画像・動画・Frigateイベントをビジョン対応LLMで説明する無料のHome Assistant連携。ローカルもクラウドも可、Apache-2.0。",
    "twitterDescription": "LLM Visionレビュー：自分のハードウェア上のOllamaからクラウドAPIまで、好みのビジョンLLMでHome Assistantのカメラを解析。出典で確認できたことと未確認の点。",
    "audience": "カメラやFrigateを使うHome Assistantユーザーで、LLM Visionの機能、必要なAIプロバイダー、画像の送信先、出典が確認していない点を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LLM Visionレビュー",
    "targetKeywords": [
      "llm vision レビュー",
      "llm vision home assistant",
      "home assistant カメラ ai",
      "home assistant ollama ビジョン",
      "frigate llm 連携",
      "ローカル ビジョン llm 防犯カメラ",
      "llmvision hacs",
      "llm camera app",
      "llmvision"
    ],
    "current_models_mentioned": [
      "Glimpse-v1",
      "gemma3:12b"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LLM Vision（バージョン1.7.2）は、画像対応の言語モデルにカメラ画像・動画・ライブストリーム・Frigateイベントを説明させる、Apache-2.0ライセンスの無料Home Assistant連携です。** モデルは付属せず、ローカルかクラウドのAIプロバイダーを接続します。",
    "quickAnswerTop": {
      "ja": {
        "question": "LLM Visionを使うと、カメラ画像は自宅ネットワーク内にとどまりますか？",
        "answer": "ローカルのプロバイダーを選んだ場合のみです。連携は設定したプロバイダーにフレームを送ります。自分のハードウェア上のOllama、Open WebUI、LocalAIなら手元にとどまり、クラウドプロバイダーならその会社のサーバーに送られます。プライバシーファイルによると、連携自体にテレメトリはありません。例外：クラウドのフォールバックプロバイダーや、クラウドモデルに転送するローカルサーバーを使うと、フレームは外部に送られます。",
        "bullets": [
          "入力は4つのアクションで扱います：Images、Videos、Streams、そして画像からHome Assistantのエンティティを更新するData。",
          "内蔵のダウンスケーラーが画像の解像度を下げ、トークン消費とコストを抑えます。",
          "結果はTimeline CardとPreview Cardでダッシュボードに表示できます。"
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
        "label": "LLM Visionとは",
        "anchor": "what-is-llm-vision"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "使い始めるには",
        "anchor": "getting-started"
      },
      {
        "label": "出典で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "通知とオートメーション",
        "anchor": "notifications-and-automations"
      },
      {
        "label": "推奨ローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替",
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
            "text": "LLM Visionは、ビジョンLLMにカメラ画像・動画・Frigateイベントを説明させるHome Assistant連携で、モデルは選んだローカルまたはクラウドのプロバイダーが提供します。"
          },
          {
            "type": "plain-terms",
            "text": "カメラやFrigateが画像を別途用意したAIモデルに渡し、返ってきたテキストをHome Assistantが表示・保存・自動化に利用します。"
          }
        ],
        "items": [
          "メンテナンス：バージョン1.7.2（2026年9月3日）が最新の安定版です。2026年11月6日にプレリリース版1.7.3-beta.1が公開され、そのブランチには2026年11月12日までコミットがあるため、放置プロジェクトの警告は該当しません。",
          "費用：連携は無料で、クラウドの料金は各社の条件によります（無料枠がある場合もあります）。",
          "AI：モデルは付属せず、好みのプロバイダーを接続します。",
          "プライバシー：プライバシーファイルは連携にテレメトリがないと述べています。画像の送信先はプロバイダー次第です（「データの流れとプライバシー」参照）。",
          "開発者：個人開発者のValentin Fröhlich氏で、掲載されたプロバイダーから推奨も提携も受けていないと明記しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、llmvision.org、ドキュメント、GitHubリポジトリ、プライバシーファイル、Glimpse-v1モデルのページに基づきます。PromptQuorumは連携をインストール・実行・計測していないため、速度、検出精度、説明の質は評価していません。"
          }
        ]
      },
      "overview": {
        "id": "what-is-llm-vision",
        "title": "LLM Visionとは",
        "content": [
          "**LLM Visionは、カメラ、画像エンティティ、動画ファイル、Frigateイベントの画像をマルチモーダル言語モデルに渡す、Home Assistant用のカスタム連携です。** サイトは「Visual Intelligence for your Home」と紹介しており、GitHubリポジトリは2024年5月14日に作成されました。",
          "既存のスマートホーム環境への追加機能であり、単独のアプリではありません。動作中のHome Assistant、コミュニティストアのHACS、AIプロバイダーが必要です。開発者はサイトの著作権表示にあるValentin Fröhlich氏で、リポジトリにはGitHub上のもう1人のコード所有者が記載されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**LLM VisionはHome Assistant内のHACSからインストールします。別途のダウンロード、ストアアプリ、インストーラーはありません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "インストール",
            "入手方法": "[GitHubのLLM Vision](https://github.com/valentinfrlch/ha-llmvision)をHACS経由で追加"
          },
          {
            "項目": "セットアップ",
            "入手方法": "デバイスとサービスで追加し、スナップショット用の/mediaフォルダーを用意して、AIプロバイダーを追加"
          },
          {
            "項目": "ローカルのプロバイダー",
            "入手方法": "自分のハードウェア上のOllama、Open WebUI、LocalAI"
          },
          {
            "項目": "クラウドのプロバイダー",
            "入手方法": "OpenAI、Anthropic、Google、OpenRouter、AWS、Groq、Azure AI（料金は各社の条件による。無料枠がある場合もあり）"
          },
          {
            "項目": "価格",
            "入手方法": "連携は無料。Buy Me a Coffeeでの寄付は任意"
          },
          {
            "項目": "ドキュメント",
            "入手方法": "[はじめにガイド](https://llm-vision.gitbook.io/getting-started)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[llmvision.org](https://llmvision.org)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[GitHubのPRIVACY.md](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHubのApache-2.0ライセンス](https://github.com/valentinfrlch/ha-llmvision)"
          }
        ],
        "note": "確認したバージョン：1.7.2（2026年9月3日、GitHub）。リポジトリ内の連携マニフェストはまだ1.7.1、サイトはv1.7.0と記載しており、どちらもリリースより遅れています。連携本体のマニフェストとHACS設定にはHome Assistantの最小バージョンの記載がありません（ブループリントEvent Summaryは2024.10.0以降が必要です）。また、Home Assistant Containerでは/mediaフォルダーのマウントが必要な場合があります。2026年11月6日にはプレリリース版[1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1)が公開されましたが、安定版ではありません。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "使い始めるには",
        "content": [
          "**手順は開発者のREADMEに基づくもので、PromptQuorumは実行していません。**"
        ],
        "numberedItems": [
          {
            "title": "連携をインストール",
            "whyItMatters": "HACSからLLM Visionをインストールし、Home Assistantを再起動します。"
          },
          {
            "title": "Home Assistantに追加",
            "whyItMatters": "デバイスとサービスでLLM Visionを検索し、デフォルト設定のまま送信します。"
          },
          {
            "title": "メディアフォルダーを用意",
            "whyItMatters": "スナップショットは/mediaに保存されます。Home Assistant Containerではマウントが必要な場合があります。"
          },
          {
            "title": "AIプロバイダーを追加",
            "whyItMatters": "連携のページに戻り、自分のサーバー上のOllamaやクラウドのAPIキーなど、プロバイダーのエントリーを追加します。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "出典で確認できた機能",
        "content": [
          "**以下はすべて開発者のサイトまたはリポジトリに基づく内容で、独自のテストは行っていません。**"
        ],
        "items": [
          "**4つのアクション。** Imagesはカメラ、画像エンティティ、ファイルを解析し、Videosは動画ファイルやFrigateイベントからフレームを抽出し、Streamsはカメラエンティティからフレームを取得し、Dataは画像を解析して数値・テキスト・選択・真偽値のヘルパーを更新します。GroqはVideosとStreamsに対応していません。",
          "**通知。** カメラ映像とFrigateイベントをほぼリアルタイムで解析し、結果を通知やオートメーションに利用できます。",
          "**タイムラインとメモリー。** イベントは「remember」がオンのときだけ保存されます。「important」を使うと分類され、重要と判断されたものだけが残り、カレンダーエンティティとして表示されます。Assist経由でイベントについて尋ねるには、会話連携が必要です。",
          "**画像パイプライン。** サイトによれば、関連するフレームを選んで推論向けに最適化し、ダウンスケーラーが解像度とトークン消費を減らします。",
          "**Glimpse-v1。** 開発者が公開する、家庭の防犯イベントを要約するための40億パラメーターのオープンなビジョン言語モデル（ベータ版）で、[Hugging FaceとOllamaライブラリ](https://llmvision.org/glimpse/)で入手できます。",
          "**言語。** 英語、ドイツ語、オランダ語、フランス語、スペイン語、ポルトガル語、イタリア語、ポーランド語、スウェーデン語に対応し、今後も追加されます。"
        ],
        "note": "検出精度、遅延、説明の質はテストしていません。"
      },
      "automations": {
        "id": "notifications-and-automations",
        "title": "カメライベントからの通知とオートメーション",
        "content": [
          "**開発者は公式ブループリント「Event Summary」を提供しています。カメラやモーションセンサーの変化を、要約付きのスマートフォン通知にするものです。** ブループリントは、自分で書く代わりに設定して使う、用意済みのHome Assistantオートメーションです。"
        ],
        "items": [
          "**初期値。** ドキュメントの初期値は、クールダウン10分、録画5秒、解析フレーム3枚、フレーム幅1,280ピクセルです。",
          "**通知の流れ。** まず簡単な通知が届き、要約ができると更新されます。カメラのライブプレビューはドキュメントではiOSのみで、Androidはスナップショットを表示します。",
          "**Frigate。** Frigateを使う場合は、Home Assistant向けの公式Frigate連携もインストールする必要があります。",
          "**更新。** LLM Visionの更新後はブループリントを再インポートし、連携、Timeline Card、ブループリントのバージョンをそろえてください。",
          "**費用の管理。** 有料のクラウドプロバイダーを使う場合、クールダウンがオートメーションの実行頻度、つまり課金の頻度を抑えます。",
          "**重要な操作。** ドキュメントは、LLM Visionでドアを自動解錠するなど、同様に重要な操作には使わないよう警告しています。"
        ]
      },
      "models": {
        "id": "local-models",
        "title": "開発者が推奨するローカルモデル",
        "content": [
          "**ローカル構成では、LLM VisionはOllama経由の開発者自身のGlimpse-v1と最もよく動くとドキュメントは述べています。** これは開発者の推奨であり、PromptQuorumはどのモデルも比較していません。"
        ],
        "items": [
          "**Glimpse-v1。** 約40億パラメーターで、GoogleのGemma 3をベースにし、[モデルカード](https://huggingface.co/llmvision/glimpse-v1)によると[Gemma Terms of Use](https://ai.google.dev/gemma/terms)のもとで公開されています。開発者は、家庭の防犯というタスクでベースモデルの1.9倍の精度だと報告しています。",
          "**ダウンロードサイズ。** [Ollamaライブラリ](https://ollama.com/llmvision/glimpse-v1)には5.0 GB版（Q8_0。ハードウェアが対応できるなら開発者が強く推奨）と、中程度の品質低下があるとされる3.3 GBのQ4_K_M版があります。",
          "**既知の制限。** Glimpse-v1は専用プロンプトで1枚のカメラ画像を要約するモデルで、チャットモデルではなく、英語のみ対応です。開発者は、LLM Visionのメモリーがオンだと幻覚が起きること（対策：メモリーを無効化）と、車が停車中と判断されて「no activity」になる場合があることを挙げています。",
          "**本人識別には使えません。** モデルカードは、人物の識別、生体認証、特定できる人の監視、人の確認を伴わない安全に関わる判断を想定していないと述べています。",
          "**汎用モデル。** ドキュメントはセルフホスト向けにgemma3:12bも推奨し、12 GBのVRAMに収まると述べています。Ollamaの推奨モデルとしてgemma3とqwen2.5vlも挙げています。",
          "**別のマシンのOllama。** Home AssistantとOllamaを別々のマシンで動かす場合、ドキュメントはOLLAMA_HOSTを0.0.0.0に設定させます。これによりOllamaはネットワークから到達可能になるため、信頼できるネットワークでのみ行ってください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**連携は設定したプロバイダーにのみ画像を送るため、画像の行き先はその選択で決まります。** 自分のハードウェア上のOllama、Open WebUI、LocalAIなら解析は手元で完結し、OpenAI、Anthropic、Google、OpenRouter、AWS、Groq、Azure AIではフレームがその会社のサーバーに送られ、その会社の規約が適用されます。",
          "プライバシーファイル（2026年2月15日施行）は、Home Assistant連携にテレメトリがなく、開発者は利用データを受け取らず、設定したプロバイダーも見えず、Home Assistantのデータにもアクセスできないと述べています。開発者側のアカウントは不要で、Google Analyticsを使うのはサイトだけです。サイトは、解析したイベントがHome Assistantのインスタンスの外に出ることはないとも述べていますが、連携のマニフェストはcloud pollingに分類しています。",
          "データの送信先が広がる設定が2つあります。任意のフォールバックプロバイダーは、失敗したリクエストを別のプロバイダーで再試行するため、主なプロバイダーがローカルでも、クラウドのフォールバックにはフレームが送られる可能性があります。保存されたイベントをAssistに尋ねるには会話連携が必要です。ドキュメントはOpenAI Conversationで動作確認したとし、GoogleとAnthropicの連携も動くはずだと述べています。いずれもクラウドサービスであり、イベントのタイトルと要約を受け取ることになります。Open WebUI自体も確認してください。クラウドモデルに接続している場合、送ったフレームはそのサービスに転送されます。メモリー（ベータ）をオンにすると、人物が写ることもある保存済みの参照画像が、それを使うリクエストのたびにプロバイダーへ送られます。人物の認識には、生体データに関するより厳しい規定が適用される場合があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発者による申告であり、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。サイトのイベントに関する記述は保存されたイベントを指し、プロバイダーへの呼び出しを指すものではありません。"
          },
          {
            "type": "note",
            "text": "カメラには人が映ります。来訪者、近隣住民、従業員、公共の場所の映像を録画・解析することは、個人情報保護やプライバシーに関する法令で制限される場合があります。お住まいの地域のルールを確認し、カメラの向きを調整して、必要な場合は本人に知らせてください。これは法的助言ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**カメラを使うHome Assistantユーザー**：玄関チャイムや車寄せのイベントを、通知でテキスト説明として受け取りたい方。",
          "**Frigateユーザー**：イベントを要約し、タイムラインで検索したい方。",
          "**Ollama、Open WebUI、LocalAIの運用者**：フレームを自分のハードウェアで解析したい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**性能。** 検出精度、遅延、必要なハードウェア、クエリあたりの費用は未検証で、サイトにもハードウェア要件の記載はありません。",
          "**完全ローカル動作。** ドキュメントはOllama、Open WebUI、LocalAIをセルフホストのプロバイダーとして説明していますが、Assistに尋ねる手順で挙げているのはOpenAI、Google、Anthropicの会話連携であり、エンドツーエンドのローカル構成はそこに記載されていません。",
          "**Home Assistantのバージョン。** 連携本体には最小バージョンの記載がありませんが、ブループリントEvent Summaryは2024.10.0以降を必要とします。",
          "**Glimpse-v1の必要ハードウェア。** 開発者はダウンロードサイズを示していますが、RAMやVRAMの要件は示していません。Gemmaの規約には利用制限があるため、確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)",
            "対応環境": "Linux、Web、iPhone、Android",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "内蔵の音声アシスタント。OllamaやOpenAI経由のLLMエージェント"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "LLM Visionがプロバイダーとして使えるローカルのモデル実行環境"
          },
          {
            "アプリ": "[Frigate](/ja/smart-home/frigate-nvr-home-assistant-setup)",
            "対応環境": "Linux（Docker）",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "独自の生成AIによるレビュー要約と物体の説明機能を持つネットワークビデオレコーダー"
          }
        ],
        "note": "選ぶ前に、各アプリの最新の価格・ライセンス・対応環境を各ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "一覧にないプロバイダーも使えますか？",
            "a": "サイトによれば、OpenAI互換のAPIエンドポイントを持つプロバイダーも利用でき、追加の設定が必要な場合があります。"
          },
          {
            "q": "有料版やサブスクリプションはありますか？",
            "a": "記載はありません。サイトにあるのは任意のBuy Me a Coffee寄付リンクだけで、連携自体は無料です。"
          },
          {
            "q": "サポートやバグ報告はどこで？",
            "a": "サイトにはGitHub Discussions、Discordサーバー、Home Assistantコミュニティのスレッドへのリンクがあり、連絡先として[hello@llmvision.org](mailto:hello@llmvision.org)が載っています。「Report a bug」のリンクはメインではなく、別のダッシュボードカード用リポジトリを指しています。連携本体については、READMEは[メインリポジトリのIssues](https://github.com/valentinfrlch/ha-llmvision/issues)を案内しています。"
          },
          {
            "q": "LLM Visionはスマートフォン用のカメラアプリですか？",
            "a": "いいえ。Home Assistant内で動く連携で、Home Assistantがすでに表示できるカメラを使います。結果はHome Assistantアプリの通知としてスマートフォンに届きます。"
          },
          {
            "q": "LLM Visionではどのローカルモデルを使うべきですか？",
            "a": "ドキュメントによると、Ollama経由のGlimpse-v1と最もよく動き、12 GBのVRAM内のセルフホスト向けにgemma3:12bも推奨しています。Glimpse-v1は英語のみ対応です。PromptQuorumはモデルを比較していません。"
          },
          {
            "q": "LLM Visionでドアの解錠やセキュリティシステムはできますか？",
            "a": "ドキュメントは、ドアの自動解錠など同様に重要な操作には使わないよう求めており、Glimpse-v1のモデルカードは緊急対応の唯一の判断材料にしないよう述べています。ビジョンモデルは存在しないものを説明することがあります。"
          },
          {
            "q": "玄関で何があったかHome Assistantに尋ねられますか？",
            "a": "はい。イベントをタイムラインに保存し、会話連携をAssistに接続し、イベントを返す短いスクリプトをドキュメントから追加すれば可能です。ドキュメントの例はクラウド連携です。"
          },
          {
            "q": "LLM Visionの通知や要約は日本語にできますか？",
            "a": "プロンプトは書き換えられますが、PromptQuorumは日本語出力を試していません。バージョン1.7.2では設定画面に日本語の翻訳がある一方、タイムライン言語（イベントのアイコン付けに使う言語）の選択肢に日本語はありません。システムプロンプト、タイトルプロンプト、ブループリントのプロンプトは初期状態が英語なので、日本語で答えるよう指示を書き足してください。結果はモデル次第で、Glimpse-v1は英語のみです。ブループリントが最初に送る通知文「… has detected activity.」は英語で固定されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "LLM Visionは、Home Assistantのカメラ画像・動画・Frigateイベントを、選んだビジョンモデルでテキストに変換する無料のApache-2.0連携で、1.7.3のベータ版ブランチには2026年11月12日にコミットがありました。一方で、独自のモデルは付属せず、クラウドプロバイダーにはフレームが送られ、連携本体にはHome Assistantの最小バージョン（ブループリントは2024.10.0以降）やハードウェア要件の記載はなく、開発者のGlimpse-v1は英語のみで、精度と速度は未検証です。Ollama、Open WebUI、LocalAIを自分で動かせるHome Assistantユーザーに向いており、クラウドプロバイダーにフレームを送る場合は、先にそのプロバイダーの規約を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[LLM Visionの公式サイト](https://llmvision.org) — 機能、プロバイダー、プライバシー、インストールの案内。",
          "[Glimpse-v1のページ](https://llmvision.org/glimpse/) — モデルの説明と提供状況。",
          "[GitHubのLLM Vision](https://github.com/valentinfrlch/ha-llmvision) — README、ライセンス、マニフェスト、コミット。",
          "[GitHubリリースv1.7.2](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.2) — 2026年9月3日のリリース。",
          "[プライバシーポリシー](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md) — テレメトリとデータの扱い。2026年2月15日施行。",
          "[LLM Visionのドキュメント](https://llm-vision.gitbook.io/getting-started) — ブループリント、プロバイダー、設定、推奨モデル。",
          "[Glimpse-v1のモデルカード](https://huggingface.co/llmvision/glimpse-v1) — ライセンス、想定用途、制限事項。",
          "[OllamaライブラリのGlimpse-v1](https://ollama.com/llmvision/glimpse-v1) — ダウンロードサイズと既知の制限。",
          "[GitHubプレリリースv1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1) — 2026年11月6日のプレリリース。",
          "[Frigateドキュメント：review summaries](https://docs.frigate.video/configuration/genai/genai_review/)と[GitHubのFrigate](https://github.com/blakeblackshear/frigate) — 内蔵の生成AIとMITライセンス。",
          "[ブループリントEvent Summary（v1.7.2）](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/blueprints/event_summary.yaml) — 初期プロンプト、通知文、Home Assistantの最小バージョン。",
          "[設定画面のコード（v1.7.2）](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/custom_components/llmvision/config_flow.py) — システムプロンプトとタイムライン言語。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Home Assistant Assistレビュー](/ja/power-local-llm/home-assistant-assist-review) — OllamaやOpenAIのエージェントを使える、Home Assistant内蔵の音声アシスタント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — LLM Visionがプロバイダーとして使えるローカルのモデル実行環境。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。",
          "[Frigate NVRのセットアップ](/ja/smart-home/frigate-nvr-home-assistant-setup) — Frigateイベントを生む録画システムの検出器、ゾーン、Home Assistant連携。",
          "[ローカルAI防犯カメラ](/ja/smart-home/local-ai-security-camera) — Frigateでカメラ解析を自分のネットワーク内に保つ方法。",
          "[OllamaをHome Assistantに接続](/ja/smart-home/home-assistant-ollama-integration) — LLM Visionがローカルのプロバイダーとして使えるOllamaサーバー。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/llm-vision-review-hero-pt.webp",
    "title": "Análise do LLM Vision: análise de câmeras no Home Assistant com LLMs de visão",
    "seoTitle": "LLM Vision no Home Assistant: análise das câmeras",
    "intro": "O LLM Vision é uma integração gratuita do Home Assistant que envia imagens de câmera, clipes de vídeo e eventos do Frigate para um modelo de linguagem multimodal e devolve uma descrição em texto que notificações, automações e uma linha do tempo de eventos podem usar. Ele não faz nenhum trabalho de IA por conta própria: você conecta um provedor, que pode ser Ollama, Open WebUI ou LocalAI no seu próprio hardware, ou um serviço na nuvem. O desenvolvedor é Valentin Fröhlich. Esta análise se baseia no [site](https://llmvision.org), na [documentação](https://llm-vision.gitbook.io/getting-started), no [repositório do GitHub](https://github.com/valentinfrlch/ha-llmvision) com suas versões e seu arquivo de privacidade, e nas páginas do modelo Glimpse-v1; a PromptQuorum não testou a integração na prática.",
    "metaDescription": "Análise do LLM Vision: integração gratuita do Home Assistant que descreve imagens de câmera e eventos do Frigate com um LLM de visão, local ou na nuvem.",
    "twitterDescription": "Análise do LLM Vision: análise de câmeras no Home Assistant com o LLM de visão que você escolher, do Ollama no seu hardware a APIs na nuvem. O que as fontes confirmam e o que deixam em aberto.",
    "audience": "Usuários do Home Assistant com câmeras ou Frigate que querem saber o que o LLM Vision faz, quais provedores de IA ele exige, para onde vão as imagens e quais afirmações as fontes deixam em aberto.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise LLM Vision",
    "targetKeywords": [
      "análise llm vision",
      "llm vision home assistant",
      "home assistant câmera ia",
      "home assistant ollama visão",
      "integração frigate llm",
      "llm de visão local câmera de segurança",
      "llmvision hacs",
      "llm camera app",
      "llmvision"
    ],
    "current_models_mentioned": [
      "Glimpse-v1",
      "gemma3:12b"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O LLM Vision (versão 1.7.2) é uma integração gratuita do Home Assistant, com licença Apache-2.0, que faz um modelo de linguagem com visão descrever imagens de câmera, vídeos, transmissões ao vivo e eventos do Frigate.** Ele vem sem modelo: você conecta um provedor de IA local ou na nuvem.",
    "quickAnswerTop": {
      "pt": {
        "question": "As imagens das câmeras ficam na minha rede com o LLM Vision?",
        "answer": "Somente se você escolher um provedor local. A integração envia quadros ao provedor que você configurar: com Ollama, Open WebUI ou LocalAI no seu próprio hardware, eles ficam com você; com um provedor na nuvem, vão para os servidores dessa empresa. Segundo o arquivo de privacidade, a integração em si não tem telemetria. Exceções: um provedor de fallback na nuvem, ou um servidor local que repassa a um modelo na nuvem, ainda envia quadros para fora.",
        "bullets": [
          "Quatro ações cobrem as entradas: Images, Videos, Streams e Data, que atualiza uma entidade do Home Assistant a partir de uma imagem.",
          "Um redutor de resolução embutido diminui o tamanho da imagem para reduzir o uso de tokens e o custo.",
          "Os resultados podem aparecer no painel por meio de um Timeline Card e de um Preview Card."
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
        "label": "O que é o LLM Vision?",
        "anchor": "what-is-llm-vision"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Como começar",
        "anchor": "getting-started"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Notificações e automações",
        "anchor": "notifications-and-automations"
      },
      {
        "label": "Modelos locais recomendados",
        "anchor": "local-models"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "O LLM Vision é uma integração do Home Assistant que permite a um LLM de visão descrever imagens de câmera, vídeo e eventos do Frigate, com o modelo fornecido por um provedor local ou na nuvem à sua escolha."
          },
          {
            "type": "plain-terms",
            "text": "Sua câmera ou o Frigate entrega uma imagem a um modelo de IA que você configura separadamente, e a resposta volta como texto que o Home Assistant pode mostrar, guardar ou usar para agir."
          }
        ],
        "items": [
          "Manutenção: a versão 1.7.2 (3 de setembro de 2026) é a versão estável mais recente; a pré-versão 1.7.3-beta.1 saiu em 6 de novembro de 2026 e o branch dela recebeu commits até 12 de novembro de 2026; nenhum aviso de projeto abandonado se aplica.",
          "Custo: a integração é gratuita; provedores na nuvem cobram conforme os próprios termos (alguns têm nível gratuito).",
          "IA: nenhum modelo vem incluído, você conecta o provedor de sua escolha.",
          "Privacidade: o arquivo de privacidade afirma que a integração não contém telemetria; para onde as imagens vão depende do seu provedor, veja Fluxo de dados e privacidade.",
          "Desenvolvedor: uma pessoa física, Valentin Fröhlich, que diz que o projeto não é endossado por nenhum dos provedores listados nem associado a eles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia em llmvision.org, na documentação, no repositório do GitHub, no arquivo de privacidade e nas páginas do modelo Glimpse-v1. A PromptQuorum não instalou, executou nem mediu a integração, portanto velocidade, precisão de detecção e qualidade das descrições não são avaliadas."
          }
        ]
      },
      "overview": {
        "id": "what-is-llm-vision",
        "title": "O que é o LLM Vision?",
        "content": [
          "**O LLM Vision é uma integração personalizada do Home Assistant que repassa a um modelo de linguagem multimodal imagens de câmeras, entidades de imagem, arquivos de vídeo e eventos do Frigate.** O site o chama de “Visual Intelligence for your Home” e o repositório no GitHub foi criado em 14 de maio de 2024.",
          "É um complemento para uma casa inteligente já existente, não um aplicativo independente: você precisa de um Home Assistant em funcionamento, da loja comunitária HACS e de um provedor de IA. O desenvolvedor é Valentin Fröhlich, citado na linha de copyright do site; o repositório lista um segundo responsável pelo código no GitHub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O LLM Vision é instalado pelo HACS dentro do Home Assistant; não há download separado, app de loja nem instalador.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalação",
            "Como obter": "[LLM Vision no GitHub](https://github.com/valentinfrlch/ha-llmvision), adicionado pelo HACS"
          },
          {
            "Opção": "Configuração",
            "Como obter": "Adicionar em Dispositivos e serviços, preparar a pasta /media para snapshots e adicionar um provedor de IA"
          },
          {
            "Opção": "Provedores locais",
            "Como obter": "Ollama, Open WebUI ou LocalAI no seu próprio hardware"
          },
          {
            "Opção": "Provedores na nuvem",
            "Como obter": "OpenAI, Anthropic, Google, OpenRouter, AWS, Groq ou Azure AI, cobrados conforme os termos de cada provedor (alguns têm nível gratuito)"
          },
          {
            "Opção": "Preço",
            "Como obter": "A integração é gratuita; doações pelo Buy Me a Coffee são opcionais"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[Guia de primeiros passos](https://llm-vision.gitbook.io/getting-started)"
          },
          {
            "Opção": "Site",
            "Como obter": "[llmvision.org](https://llmvision.org)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[PRIVACY.md no GitHub](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Licença Apache-2.0 no GitHub](https://github.com/valentinfrlch/ha-llmvision)"
          }
        ],
        "note": "Versão analisada: 1.7.2 (3 de setembro de 2026, GitHub). O manifesto da integração no repositório ainda indica 1.7.1 e o site indica v1.7.0, então ambos estão atrasados em relação ao lançamento. Para a integração em si, nem o manifesto nem o arquivo do HACS informam uma versão mínima do Home Assistant; o blueprint Event Summary exige a 2024.10.0 ou posterior. Além disso, quem usa o Home Assistant Container talvez precise montar a pasta /media. Uma pré-versão, a [1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1), foi publicada em 6 de novembro de 2026; ela não é a versão estável."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Como começar",
        "content": [
          "**Os passos seguem o README do desenvolvedor; a PromptQuorum não os executou.**"
        ],
        "numberedItems": [
          {
            "title": "Instalar a integração",
            "whyItMatters": "Instale o LLM Vision pelo HACS e reinicie o Home Assistant."
          },
          {
            "title": "Adicionar ao Home Assistant",
            "whyItMatters": "Procure LLM Vision em Dispositivos e serviços e confirme com as configurações padrão."
          },
          {
            "title": "Preparar a pasta de mídia",
            "whyItMatters": "Os snapshots ficam em /media; quem usa o Home Assistant Container talvez precise montá-la."
          },
          {
            "title": "Adicionar um provedor de IA",
            "whyItMatters": "Volte à página da integração e adicione uma entrada para o seu provedor, por exemplo Ollama no seu próprio servidor ou uma chave de API na nuvem."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo vem do site ou do repositório do desenvolvedor; nenhum foi testado de forma independente.**"
        ],
        "items": [
          "**Quatro ações.** Images analisa câmeras, entidades de imagem ou arquivos; Videos extrai quadros de um arquivo de vídeo ou de um evento do Frigate; Streams captura quadros de entidades de câmera; Data analisa uma imagem e atualiza um auxiliar numérico, de texto, de seleção ou booleano. O Groq não suporta Videos nem Streams.",
          "**Notificações.** Transmissões de câmera e eventos do Frigate são analisados quase em tempo real, e os resultados podem alimentar notificações e automações.",
          "**Linha do tempo e memória.** Os eventos só são guardados se “remember” estiver ativado; com “important”, eles são classificados e mantidos apenas se forem considerados importantes, e aparecem como entidades de calendário. Perguntar sobre eles pelo Assist exige uma integração de conversação.",
          "**Pipeline de imagens.** Segundo o site, ele escolhe os quadros relevantes e os otimiza para a inferência, e um redutor de resolução diminui o tamanho e o uso de tokens.",
          "**Glimpse-v1.** O modelo aberto de visão e linguagem do próprio desenvolvedor, com 4 bilhões de parâmetros, para resumir eventos de segurança residencial, em beta, no [Hugging Face e na biblioteca do Ollama](https://llmvision.org/glimpse/).",
          "**Idiomas.** Inglês, alemão, holandês, francês, espanhol, português, italiano, polonês e sueco, com mais idiomas sendo adicionados ao longo do tempo."
        ],
        "note": "Precisão de detecção, latência e qualidade das descrições não foram testadas."
      },
      "automations": {
        "id": "notifications-and-automations",
        "title": "Notificações e automações a partir de eventos das câmeras",
        "content": [
          "**O desenvolvedor oferece um blueprint oficial, o Event Summary, que transforma mudanças de uma câmera ou de um sensor de movimento em uma notificação no celular com um resumo.** Um blueprint é uma automação pronta do Home Assistant que você configura em vez de escrever."
        ],
        "items": [
          "**Padrões.** A documentação informa um intervalo de espera (cooldown) de 10 minutos, gravação de 5 segundos, 3 quadros analisados e largura de quadro de 1.280 pixels.",
          "**Fluxo da notificação.** Primeiro chega uma notificação básica, atualizada quando o resumo fica pronto. A documentação mostra prévia ao vivo da câmera só no iOS; o Android exibe um snapshot.",
          "**Frigate.** Com o Frigate, a integração oficial do Frigate para o Home Assistant também precisa estar instalada.",
          "**Atualizações.** Reimporte o blueprint após atualizações do LLM Vision e mantenha a integração, o Timeline Card e o blueprint em versões compatíveis.",
          "**Controle de custo.** Com um provedor pago na nuvem, o intervalo de espera limita a frequência com que a automação roda e, portanto, com que você é cobrado.",
          "**Ações críticas.** A documentação avisa para não usar o LLM Vision para destrancar portas automaticamente nem para ações igualmente críticas."
        ]
      },
      "models": {
        "id": "local-models",
        "title": "Modelos locais recomendados pelo desenvolvedor",
        "content": [
          "**Para uma configuração local, a documentação diz que o LLM Vision funciona melhor com o modelo próprio Glimpse-v1 pelo Ollama.** São recomendações do desenvolvedor; a PromptQuorum não comparou nenhum deles."
        ],
        "items": [
          "**Glimpse-v1.** Cerca de 4 bilhões de parâmetros, construído sobre o Gemma 3 do Google e lançado sob os [Gemma Terms of Use](https://ai.google.dev/gemma/terms), segundo o [cartão do modelo](https://huggingface.co/llmvision/glimpse-v1). O desenvolvedor informa 1,9 vez a precisão do modelo base na tarefa de segurança residencial.",
          "**Tamanho do download.** A [biblioteca do Ollama](https://ollama.com/llmvision/glimpse-v1) lista uma versão de 5.0 GB (Q8_0, que o desenvolvedor recomenda fortemente se o hardware aguentar) e uma versão Q4_K_M de 3.3 GB, com perda de qualidade descrita como média.",
          "**Limites conhecidos.** O Glimpse-v1 resume uma única imagem de câmera com um prompt próprio, não é um modelo de chat e só aceita inglês. O desenvolvedor cita alucinações quando a memória do LLM Vision está ativada (conselho: desativar) e carros às vezes avaliados como parados, o que resulta em “no activity”.",
          "**Não serve para identificação.** O cartão do modelo diz que ele não foi projetado para identificação de pessoas, reconhecimento biométrico, vigilância de pessoas identificáveis nem decisões críticas de segurança sem revisão humana.",
          "**Modelos gerais.** A documentação também recomenda o gemma3:12b para auto-hospedagem, informando que ele cabe em 12 GB de VRAM, e cita gemma3 e qwen2.5vl como modelos recomendados do Ollama.",
          "**Ollama em outra máquina.** Se o Home Assistant e o Ollama rodam em máquinas diferentes, a documentação manda definir OLLAMA_HOST como 0.0.0.0, o que torna o Ollama acessível pela rede; faça isso só em uma rede de confiança."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A integração envia imagens somente ao provedor que você configurar, então o destino delas depende inteiramente dessa escolha.** Com Ollama, Open WebUI ou LocalAI no seu próprio hardware, a análise fica com você; com OpenAI, Anthropic, Google, OpenRouter, AWS, Groq ou Azure AI, os quadros viajam para os servidores dessa empresa e ficam sujeitos aos termos dela.",
          "O arquivo de privacidade (em vigor desde 15 de fevereiro de 2026) diz que a integração do Home Assistant não contém telemetria: o desenvolvedor não recebe dados de uso, não vê quais provedores você configura e não tem acesso aos seus dados do Home Assistant. O desenvolvedor não exige conta, e somente o site usa o Google Analytics. O site acrescenta que os eventos analisados nunca saem da sua instância do Home Assistant, enquanto o manifesto da integração a classifica como cloud polling.",
          "Duas configurações podem ampliar o destino dos dados. O provedor de fallback, opcional, repete uma solicitação que falhou em um segundo provedor, então um fallback na nuvem pode receber quadros mesmo que o seu provedor principal seja local. Perguntar ao Assist sobre eventos guardados exige uma integração de conversação: a documentação informa testes com o OpenAI Conversation e diz que as do Google e da Anthropic devem funcionar; todas são serviços na nuvem, que receberiam os títulos e resumos dos eventos. Verifique também o Open WebUI: se ele estiver conectado a um modelo na nuvem, os quadros enviados a ele seguem para esse serviço. Com a memória (beta) ativada, suas imagens de referência salvas, que podem mostrar pessoas, são enviadas ao provedor em cada solicitação que a usa; reconhecer pessoas pode estar sujeito a regras mais rígidas sobre dados biométricos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor, não resultados de auditoria, e a PromptQuorum não inspecionou o tráfego de rede. A afirmação do site sobre eventos se refere aos eventos armazenados, não às chamadas feitas a um provedor."
          },
          {
            "type": "note",
            "text": "Câmeras registram pessoas. Gravar e analisar imagens de visitantes, vizinhos, funcionários ou do espaço público pode ser restringido pela legislação de proteção de dados e privacidade: verifique as regras do lugar onde você mora, posicione as câmeras de acordo e informe as pessoas quando for exigido. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários do Home Assistant com câmeras** que querem uma descrição em texto de um evento da campainha ou da garagem na notificação.",
          "**Usuários do Frigate** que querem eventos resumidos e pesquisáveis em uma linha do tempo.",
          "**Quem opera Ollama, Open WebUI ou LocalAI** e quer analisar quadros no próprio hardware."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Desempenho.** Precisão de detecção, latência, necessidades de hardware e custo por consulta não foram testados, e o site não informa nenhum requisito de hardware.",
          "**Operação totalmente local.** A documentação descreve Ollama, Open WebUI e LocalAI como provedores auto-hospedados, mas o guia para perguntar ao Assist cita integrações de conversação da OpenAI, do Google e da Anthropic, então uma configuração local de ponta a ponta não está documentada ali.",
          "**Versão do Home Assistant.** O manifesto e o arquivo do HACS da integração não informam nenhuma; o blueprint Event Summary exige a 2024.10.0 ou posterior.",
          "**Requisitos de hardware do Glimpse-v1.** O desenvolvedor informa tamanhos de download, mas nenhum requisito de RAM ou VRAM, e os termos do Gemma trazem restrições de uso que vale a pena ler."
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
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)",
            "Plataformas": "Linux, web, iPhone, Android",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Assistente de voz integrado; agentes LLM via Ollama ou OpenAI"
          },
          {
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Executor local de modelos que o LLM Vision pode usar como provedor"
          },
          {
            "App": "[Frigate](/pt/smart-home/frigate-nvr-home-assistant-setup)",
            "Plataformas": "Linux (Docker)",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Gravador de vídeo em rede com resumos de eventos e descrições de objetos próprios por IA generativa"
          }
        ],
        "note": "Confirme o preço, a licença e as plataformas atuais de cada app na própria página antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar um provedor que não está na lista?",
            "a": "Segundo o site, provedores com um endpoint de API compatível com a OpenAI também podem ser usados, possivelmente com configuração adicional."
          },
          {
            "q": "Existe versão paga ou assinatura?",
            "a": "Nenhuma é listada; o site mostra apenas um link opcional de doação do Buy Me a Coffee, e a integração em si é gratuita."
          },
          {
            "q": "Onde consigo ajuda ou relato um bug?",
            "a": "O site tem links para o GitHub Discussions, um servidor do Discord e um tópico da comunidade do Home Assistant, e indica [hello@llmvision.org](mailto:hello@llmvision.org) como contato. O link “Report a bug” aponta para o repositório separado do cartão do painel, não para o principal. Para a integração em si, o README indica as [issues do repositório principal](https://github.com/valentinfrlch/ha-llmvision/issues)."
          },
          {
            "q": "O LLM Vision é um app de câmera para o meu celular?",
            "a": "Não. É uma integração que roda dentro do Home Assistant e usa as câmeras que o Home Assistant já consegue exibir. Os resultados chegam ao celular como notificações pelo app do Home Assistant."
          },
          {
            "q": "Qual modelo local devo usar com o LLM Vision?",
            "a": "Segundo a documentação, ele funciona melhor com o Glimpse-v1 pelo Ollama; ela também recomenda o gemma3:12b para auto-hospedagem em 12 GB de VRAM. O Glimpse-v1 só aceita inglês. A PromptQuorum não comparou os modelos."
          },
          {
            "q": "O LLM Vision pode destrancar portas ou funcionar como sistema de segurança?",
            "a": "A documentação recomenda não usá-lo para destrancar portas automaticamente nem para ações igualmente críticas, e o cartão do Glimpse-v1 diz para não usá-lo como único sinal para resposta a emergências. Modelos de visão podem descrever coisas que não existem."
          },
          {
            "q": "Posso perguntar ao Home Assistant o que aconteceu na porta da frente?",
            "a": "Sim, se os eventos forem guardados na linha do tempo, houver uma integração de conversação conectada ao Assist e você adicionar o pequeno script da documentação que devolve os eventos. Os exemplos documentados são integrações na nuvem."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O LLM Vision transforma imagens de câmera, vídeos e eventos do Frigate no Home Assistant em texto por meio de um modelo de visão que você escolhe, é gratuito sob Apache-2.0 e um branch beta da 1.7.3 recebeu commits em 12 de novembro de 2026. Em contrapartida, não traz modelo próprio, provedores na nuvem recebem seus quadros, para a integração em si não há versão mínima do Home Assistant (o blueprint exige a 2024.10.0) nem requisito de hardware informados, o modelo próprio Glimpse-v1 só funciona em inglês, e precisão e velocidade não foram testadas. Serve para donos de Home Assistant que consigam rodar Ollama, Open WebUI ou LocalAI por conta própria; quem envia quadros a um provedor na nuvem deve ler antes os termos desse provedor."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do LLM Vision](https://llmvision.org) — recursos, provedores, privacidade e notas de instalação.",
          "[Página do Glimpse-v1](https://llmvision.org/glimpse/) — descrição do modelo e disponibilidade.",
          "[LLM Vision no GitHub](https://github.com/valentinfrlch/ha-llmvision) — README, licença, manifesto e commits.",
          "[Versão v1.7.2 no GitHub](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.2) — versão de 3 de setembro de 2026.",
          "[Política de privacidade](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md) — telemetria e tratamento de dados, em vigor desde 15 de fevereiro de 2026.",
          "[Documentação do LLM Vision](https://llm-vision.gitbook.io/getting-started) — blueprint, provedores, configurações e modelos recomendados.",
          "[Cartão do modelo Glimpse-v1](https://huggingface.co/llmvision/glimpse-v1) — licença, uso previsto e limitações.",
          "[Glimpse-v1 na biblioteca do Ollama](https://ollama.com/llmvision/glimpse-v1) — tamanhos de download e limitações conhecidas.",
          "[Pré-versão v1.7.3-beta.1 no GitHub](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1) — pré-versão de 6 de novembro de 2026.",
          "[Documentação do Frigate: review summaries](https://docs.frigate.video/configuration/genai/genai_review/) e [Frigate no GitHub](https://github.com/blakeblackshear/frigate) — IA generativa integrada e licença MIT.",
          "[Blueprint Event Summary (v1.7.2)](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/blueprints/event_summary.yaml) — versão mínima do Home Assistant."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) — o assistente de voz integrado ao Home Assistant, com agentes Ollama e OpenAI.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o executor local de modelos que o LLM Vision pode usar como provedor.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
          "[Configurar o Frigate NVR](/pt/smart-home/frigate-nvr-home-assistant-setup) — detectores, zonas e conexão com o Home Assistant para o gravador por trás dos eventos do Frigate.",
          "[Câmeras de segurança com IA local](/pt/smart-home/local-ai-security-camera) — manter a análise das câmeras na sua rede com o Frigate.",
          "[Conectar o Ollama ao Home Assistant](/pt/smart-home/home-assistant-ollama-integration) — o servidor Ollama que o LLM Vision pode usar como provedor local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/llm-vision-review-hero-ar.webp",
    "title": "مراجعة LLM Vision: تحليل الكاميرات في Home Assistant بنماذج لغوية بصرية",
    "seoTitle": "LLM Vision مع Home Assistant: مراجعة الكاميرات",
    "intro": "LLM Vision تكامل مجاني مع Home Assistant يرسل صور الكاميرات ومقاطع الفيديو وأحداث Frigate إلى نموذج لغوي متعدد الوسائط ويعيد وصفًا نصيًا يمكن للإشعارات والأتمتة والجدول الزمني للأحداث الاستفادة منه. لا ينفذ التكامل أي عمل للذكاء الاصطناعي بنفسه: تربط به مزوّدًا، إما Ollama أو Open WebUI أو LocalAI على جهازك، أو خدمة سحابية. المطوّر هو Valentin Fröhlich. تستند هذه المراجعة إلى [الموقع](https://llmvision.org) و[التوثيق](https://llm-vision.gitbook.io/getting-started) و[مستودع GitHub](https://github.com/valentinfrlch/ha-llmvision) بإصداراته وملف الخصوصية، وإلى صفحات نموذج Glimpse-v1؛ ولم تختبر PromptQuorum التكامل عمليًا.",
    "metaDescription": "مراجعة LLM Vision: تكامل مجاني مع Home Assistant يصف صور الكاميرات والفيديو وأحداث Frigate بنموذج لغوي بصري محلي أو سحابي. ترخيص Apache-2.0.",
    "twitterDescription": "مراجعة LLM Vision: تحليل كاميرات Home Assistant بنموذج لغوي بصري تختاره، من Ollama على جهازك إلى واجهات السحابة. ما تؤكده المصادر وما تتركه مفتوحًا.",
    "audience": "مستخدمو Home Assistant الذين لديهم كاميرات أو Frigate ويريدون معرفة ما يفعله LLM Vision، وما مزوّدات الذكاء الاصطناعي التي يحتاجها، وإلى أين تذهب الصور، وأي ادعاءات تتركها المصادر مفتوحة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة LLM Vision",
    "targetKeywords": [
      "مراجعة llm vision",
      "llm vision home assistant",
      "ذكاء اصطناعي كاميرا home assistant",
      "home assistant ollama رؤية",
      "تكامل frigate مع llm",
      "نموذج لغوي بصري محلي لكاميرا المراقبة",
      "llmvision hacs",
      "llm camera app",
      "llmvision"
    ],
    "current_models_mentioned": [
      "Glimpse-v1",
      "gemma3:12b"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LLM Vision (الإصدار 1.7.2) تكامل مجاني مع Home Assistant بترخيص Apache-2.0، يجعل نموذجًا لغويًا يدعم الرؤية يصف صور الكاميرات ومقاطع الفيديو والبث المباشر وأحداث Frigate.** يأتي بلا نموذج: تربط به مزوّد ذكاء اصطناعي محليًا أو سحابيًا.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تبقى صور الكاميرات في شبكتي مع LLM Vision؟",
        "answer": "فقط إذا اخترت مزوّدًا محليًا. يرسل التكامل الإطارات إلى المزوّد الذي تضبطه: مع Ollama أو Open WebUI أو LocalAI على جهازك تبقى لديك، ومع مزوّد سحابي تذهب إلى خوادم تلك الشركة. وبحسب ملف الخصوصية، لا يحتوي التكامل نفسه على أي قياس عن بُعد. استثناءات: مزوّد احتياطي سحابي، أو خادم محلي يمرّر الطلبات إلى نموذج سحابي، يرسل الإطارات إلى الخارج رغم ذلك.",
        "bullets": [
          "أربعة إجراءات تغطي المدخلات: Images وVideos وStreams وData، الذي يحدّث كيانًا في Home Assistant انطلاقًا من صورة.",
          "مصغّر دقة مدمج يخفض دقة الصورة لتقليل استهلاك الرموز (tokens) والتكلفة.",
          "يمكن أن تظهر النتائج في لوحة التحكم عبر Timeline Card وPreview Card."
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
        "label": "ما هو LLM Vision؟",
        "anchor": "what-is-llm-vision"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيف تبدأ",
        "anchor": "getting-started"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "الإشعارات والأتمتة",
        "anchor": "notifications-and-automations"
      },
      {
        "label": "النماذج المحلية الموصى بها",
        "anchor": "local-models"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "LLM Vision تكامل مع Home Assistant يتيح لنموذج لغوي بصري وصف صور الكاميرات والفيديو وأحداث Frigate، ويوفّر النموذجَ مزوّدٌ محلي أو سحابي من اختيارك."
          },
          {
            "type": "plain-terms",
            "text": "تسلّم الكاميرا أو Frigate صورة إلى نموذج ذكاء اصطناعي تضبطه بشكل منفصل، وتعود الإجابة نصًا يمكن لـ Home Assistant عرضه أو حفظه أو التصرف بناءً عليه."
          }
        ],
        "items": [
          "الصيانة: الإصدار 1.7.2 (3 سبتمبر 2026) هو أحدث إصدار مستقر؛ وصدر الإصدار التمهيدي 1.7.3-beta.1 في 6 نوفمبر 2026 وتلقى فرعه تعديلات حتى 12 نوفمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "التكلفة: التكامل مجاني؛ ويحاسب المزوّدون السحابيون وفق شروطهم (ولدى بعضهم فئة مجانية).",
          "الذكاء الاصطناعي: لا يُرفق أي نموذج، وتربط المزوّد الذي تختاره.",
          "الخصوصية: يذكر ملف الخصوصية أن التكامل لا يحتوي على قياس عن بُعد؛ ووجهة الإطارات تعتمد على مزوّدك، راجع تدفق البيانات والخصوصية.",
          "المطوّر: شخص مستقل هو Valentin Fröhlich، ويقول إن المشروع غير معتمد من أي من المزوّدين المذكورين ولا مرتبط بهم."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى llmvision.org والتوثيق ومستودع GitHub وملف الخصوصية وصفحات نموذج Glimpse-v1. لم تثبّت PromptQuorum التكامل ولم تشغّله ولم تقِس أداءه، لذلك لا يُقيَّم هنا السرعة ولا دقة الكشف ولا جودة الأوصاف."
          }
        ]
      },
      "overview": {
        "id": "what-is-llm-vision",
        "title": "ما هو LLM Vision؟",
        "content": [
          "**LLM Vision تكامل مخصص مع Home Assistant يمرّر إلى نموذج لغوي متعدد الوسائط صور الكاميرات وكيانات الصور وملفات الفيديو وأحداث Frigate.** يصفه الموقع بعبارة \"Visual Intelligence for your Home\"، وأُنشئ مستودع GitHub في 14 مايو 2024.",
          "هو إضافة لمنزل ذكي قائم وليس تطبيقًا مستقلًا: تحتاج إلى Home Assistant يعمل، ومتجر المجتمع HACS، ومزوّد للذكاء الاصطناعي. المطوّر هو Valentin Fröhlich المذكور في سطر حقوق النشر في الموقع؛ ويذكر المستودع مالكًا ثانيًا للشيفرة على GitHub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُثبَّت LLM Vision من HACS داخل Home Assistant؛ لا يوجد تنزيل منفصل ولا تطبيق في متجر ولا مثبّت.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "التثبيت",
            "كيف تحصل عليه": "[LLM Vision على GitHub](https://github.com/valentinfrlch/ha-llmvision)، يُضاف عبر HACS"
          },
          {
            "الخيار": "الإعداد",
            "كيف تحصل عليه": "أضفه ضمن الأجهزة والخدمات، وهيّئ المجلد /media للقطات، ثم أضف مزوّدًا للذكاء الاصطناعي"
          },
          {
            "الخيار": "المزوّدون المحليون",
            "كيف تحصل عليه": "Ollama أو Open WebUI أو LocalAI على جهازك"
          },
          {
            "الخيار": "المزوّدون السحابيون",
            "كيف تحصل عليه": "OpenAI أو Anthropic أو Google أو OpenRouter أو AWS أو Groq أو Azure AI، وتتم المحاسبة وفق شروط كل مزوّد (ولدى بعضهم فئة مجانية)"
          },
          {
            "الخيار": "السعر",
            "كيف تحصل عليه": "التكامل مجاني؛ والتبرع عبر Buy Me a Coffee اختياري"
          },
          {
            "الخيار": "التوثيق",
            "كيف تحصل عليه": "[دليل البدء](https://llm-vision.gitbook.io/getting-started)"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[llmvision.org](https://llmvision.org)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[PRIVACY.md على GitHub](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[ترخيص Apache-2.0 على GitHub](https://github.com/valentinfrlch/ha-llmvision)"
          }
        ],
        "note": "الإصدار المراجَع: 1.7.2 (3 سبتمبر 2026، GitHub). لا يزال ملف manifest للتكامل في المستودع يذكر 1.7.1، ويذكر الموقع v1.7.0، فكلاهما متأخر عن الإصدار المنشور. لا يذكر ملف manifest ولا ملف HACS للتكامل نفسه حدًّا أدنى لإصدار Home Assistant، أما المخطط الجاهز (blueprint) Event Summary فيتطلب الإصدار 2024.10.0 أو أحدث. كما يحتاج مستخدمو Home Assistant Container إلى ربط المجلد /media. ونُشر في 6 نوفمبر 2026 إصدار تمهيدي هو [1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1)، وهو ليس الإصدار المستقر."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "كيف تبدأ",
        "content": [
          "**تتبع الخطوات ملف README الخاص بالمطوّر؛ ولم تنفذها PromptQuorum.**"
        ],
        "numberedItems": [
          {
            "title": "ثبّت التكامل",
            "whyItMatters": "ثبّت LLM Vision من HACS ثم أعد تشغيل Home Assistant."
          },
          {
            "title": "أضفه إلى Home Assistant",
            "whyItMatters": "ابحث عن LLM Vision ضمن الأجهزة والخدمات ثم أكّد بالإعدادات الافتراضية."
          },
          {
            "title": "هيّئ مجلد الوسائط",
            "whyItMatters": "تُخزَّن اللقطات في /media؛ وقد يحتاج مستخدمو Home Assistant Container إلى ربطه."
          },
          {
            "title": "أضف مزوّد ذكاء اصطناعي",
            "whyItMatters": "ارجع إلى صفحة التكامل وأضف إدخالًا لمزوّدك، مثل Ollama على خادمك أو مفتاح API سحابي."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مأخوذ من موقع المطوّر أو مستودعه؛ ولم يُختبر أي منها بشكل مستقل.**"
        ],
        "items": [
          "**أربعة إجراءات.** يحلل Images الكاميرات أو كيانات الصور أو الملفات؛ ويستخرج Videos إطارات من ملف فيديو أو حدث Frigate؛ ويلتقط Streams إطارات من كيانات الكاميرا؛ ويحلل Data صورة ويحدّث مساعدًا رقميًا أو نصيًا أو للاختيار أو منطقيًا. لا يدعم Groq الإجراءين Videos وStreams.",
          "**الإشعارات.** تُحلَّل بثوث الكاميرات وأحداث Frigate في زمن شبه فعلي، ويمكن للنتائج تغذية الإشعارات والأتمتة.",
          "**الجدول الزمني والذاكرة.** لا تُخزَّن الأحداث إلا إذا كان خيار \"remember\" مفعّلًا؛ ومع \"important\" تُصنَّف ولا تُحفظ إلا ما يُعدّ مهمًا، وتظهر ككيانات تقويم. ويتطلب السؤال عنها عبر Assist تكامل محادثة.",
          "**مسار معالجة الصور.** بحسب الموقع، يختار الإطارات ذات الصلة ويحسّنها للاستدلال، ويخفض مصغّر الدقة الحجم واستهلاك الرموز.",
          "**Glimpse-v1.** نموذج الرؤية واللغة المفتوح الخاص بالمطوّر بحجم 4 مليارات معامل لتلخيص أحداث أمان المنزل، في المرحلة التجريبية، على [Hugging Face ومكتبة Ollama](https://llmvision.org/glimpse/).",
          "**اللغات.** الإنجليزية والألمانية والهولندية والفرنسية والإسبانية والبرتغالية والإيطالية والبولندية والسويدية، مع إضافة المزيد بمرور الوقت."
        ],
        "note": "لم تُختبر دقة الكشف ولا زمن الاستجابة ولا جودة الأوصاف."
      },
      "automations": {
        "id": "notifications-and-automations",
        "title": "الإشعارات والأتمتة انطلاقًا من أحداث الكاميرا",
        "content": [
          "**يقدّم المطوّر مخططًا رسميًا (blueprint) باسم Event Summary يحوّل تغيّرات الكاميرا أو مستشعر الحركة إلى إشعار على الهاتف مع ملخص.** المخطط أتمتة جاهزة في Home Assistant تضبطها بدل أن تكتبها."
        ],
        "items": [
          "**القيم الافتراضية.** يذكر التوثيق فترة تهدئة (cooldown) قدرها 10 دقائق، وتسجيلًا مدته 5 ثوانٍ، و3 إطارات محلَّلة، وعرض إطار 1,280 بكسل.",
          "**مسار الإشعار.** يصل أولًا إشعار بسيط ثم يُحدَّث عند جاهزية الملخص. ولا يعرض التوثيق معاينة مباشرة للكاميرا إلا على iOS؛ أما Android فيعرض لقطة.",
          "**Frigate.** عند استخدام Frigate يجب تثبيت تكامل Frigate الرسمي لـ Home Assistant أيضًا.",
          "**التحديثات.** أعد استيراد المخطط بعد تحديثات LLM Vision، وأبقِ التكامل وTimeline Card والمخطط على إصدارات متوافقة.",
          "**ضبط التكلفة.** مع مزوّد سحابي مدفوع، تحدّ فترة التهدئة من تكرار تشغيل الأتمتة وبالتالي من تكرار محاسبتك.",
          "**الإجراءات الحساسة.** يحذّر التوثيق من استخدام LLM Vision لفتح أقفال الأبواب تلقائيًا أو لإجراءات حساسة مماثلة."
        ]
      },
      "models": {
        "id": "local-models",
        "title": "النماذج المحلية التي يوصي بها المطوّر",
        "content": [
          "**يقول التوثيق إن LLM Vision يعمل، في الإعداد المحلي، على أفضل وجه مع نموذج المطوّر Glimpse-v1 عبر Ollama.** هذه توصيات المطوّر؛ ولم تقارن PromptQuorum أيًّا منها."
        ],
        "items": [
          "**Glimpse-v1.** نحو 4 مليارات معامل، مبني على Gemma 3 من Google ومنشور وفق [Gemma Terms of Use](https://ai.google.dev/gemma/terms) بحسب [بطاقة النموذج](https://huggingface.co/llmvision/glimpse-v1). ويذكر المطوّر دقة تبلغ 1.9 ضعف دقة النموذج الأساسي في مهمة أمن المنزل.",
          "**حجم التنزيل.** تعرض [مكتبة Ollama](https://ollama.com/llmvision/glimpse-v1) إصدارًا بحجم 5.0 GB (Q8_0، ويوصي به المطوّر بشدة إن كان العتاد يسمح) وإصدار Q4_K_M بحجم 3.3 GB مع فقدان متوسط في الجودة بحسب الوصف.",
          "**القيود المعروفة.** يلخّص Glimpse-v1 صورة كاميرا واحدة بموجّه خاص به، وليس نموذج محادثة، ولا يدعم سوى الإنجليزية. ويذكر المطوّر حدوث هلوسة عند تفعيل ذاكرة LLM Vision (النصيحة: عطّل الذاكرة)، وأن السيارات تُعدّ أحيانًا متوقفة فتكون النتيجة \"no activity\".",
          "**ليس للتعرّف على الهوية.** تقول بطاقة النموذج إنه غير مصمم لتحديد هوية الأشخاص أو التعرّف البيومتري أو مراقبة أشخاص يمكن تحديدهم أو القرارات الحرجة للسلامة دون مراجعة بشرية.",
          "**نماذج عامة.** يوصي التوثيق أيضًا بـ gemma3:12b للاستضافة الذاتية، ويذكر أنه يتسع في 12 GB من ذاكرة VRAM، ويسمّي gemma3 وqwen2.5vl ضمن نماذج Ollama الموصى بها.",
          "**Ollama على جهاز آخر.** إذا كان Home Assistant وOllama على جهازين مختلفين، يطلب التوثيق ضبط OLLAMA_HOST على 0.0.0.0، ما يجعل Ollama متاحًا عبر الشبكة؛ فلا تفعل ذلك إلا على شبكة تثق بها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يرسل التكامل الصور فقط إلى المزوّد الذي تضبطه، لذلك تعتمد وجهتها بالكامل على هذا الاختيار.** مع Ollama أو Open WebUI أو LocalAI على جهازك يبقى التحليل لديك؛ ومع OpenAI أو Anthropic أو Google أو OpenRouter أو AWS أو Groq أو Azure AI تنتقل الإطارات إلى خوادم تلك الشركة وتخضع لشروطها.",
          "يقول ملف الخصوصية (ساري من 15 فبراير 2026) إن تكامل Home Assistant لا يحتوي على قياس عن بُعد: لا يتلقى المطوّر بيانات استخدام، ولا يرى المزوّدين الذين تضبطهم، ولا يملك وصولًا إلى بيانات Home Assistant لديك. لا يشترط المطوّر حسابًا، ولا يستخدم Google Analytics سوى الموقع. ويضيف الموقع أن الأحداث المحلَّلة لا تغادر نسخة Home Assistant لديك أبدًا، بينما يصنّف ملف manifest للتكامل نوعه بأنه cloud polling.",
          "هناك إعدادان قد يوسّعان وجهة البيانات. يعيد المزوّد الاحتياطي الاختياري محاولة الطلب الفاشل لدى مزوّد ثانٍ، لذا قد يتلقى مزوّد احتياطي سحابي إطارات حتى لو كان مزوّدك الرئيسي محليًا. ويتطلب سؤال Assist عن الأحداث المحفوظة تكامل محادثة: يذكر التوثيق أنه اختُبر مع OpenAI Conversation وأن تكاملَي Google وAnthropic ينبغي أن يعملا؛ وكلها خدمات سحابية ستتلقى عناوين الأحداث وملخصاتها. وتحقّق من Open WebUI نفسه أيضًا: إذا كان متصلًا بنموذج سحابي، فإن الإطارات المرسلة إليه تنتقل إلى تلك الخدمة. عند تفعيل الذاكرة (تجريبية)، تُرسل صورك المرجعية المحفوظة، التي قد تُظهر أشخاصًا، إلى المزوّد مع كل طلب يستخدمها؛ وقد يخضع التعرّف على الأشخاص لقواعد أشد تخص البيانات البيومترية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات من المطوّر وليست نتائج تدقيق، ولم تفحص PromptQuorum حركة الشبكة. وعبارة الموقع عن الأحداث تخص الأحداث المخزَّنة، لا الاستدعاءات الموجَّهة إلى مزوّد."
          },
          {
            "type": "note",
            "text": "الكاميرات تصوّر الناس. قد تقيّد قوانين حماية البيانات والخصوصية تسجيل وتحليل صور الزوار أو الجيران أو الموظفين أو الأماكن العامة: تحقق من القواعد في مكان إقامتك، ووجّه الكاميرات وفقًا لذلك، وأبلغ الأشخاص حيث يُشترط ذلك. هذه ليست نصيحة قانونية."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Home Assistant الذين لديهم كاميرات** ويريدون وصفًا نصيًا لحدث جرس الباب أو المدخل في الإشعار.",
          "**مستخدمو Frigate** الذين يريدون أحداثًا ملخَّصة وقابلة للبحث في جدول زمني.",
          "**مشغّلو Ollama أو Open WebUI أو LocalAI** الذين يريدون تحليل الإطارات على أجهزتهم."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الأداء.** لم تُختبر دقة الكشف ولا زمن الاستجابة ولا متطلبات العتاد ولا تكلفة الاستعلام، ولا يذكر الموقع أي متطلب للعتاد.",
          "**التشغيل المحلي بالكامل.** يصف التوثيق Ollama وOpen WebUI وLocalAI كمزوّدين يُستضافون ذاتيًا، لكن دليله لسؤال Assist يسمّي تكاملات محادثة من OpenAI وGoogle وAnthropic، لذا لا يوثّق هناك إعداد محلي من البداية إلى النهاية.",
          "**إصدار Home Assistant.** لا يذكر ملف manifest ولا ملف HACS للتكامل حدًّا أدنى، أما المخطط الجاهز Event Summary فيتطلب الإصدار 2024.10.0 أو أحدث.",
          "**متطلبات عتاد Glimpse-v1.** يذكر المطوّر أحجام التنزيل دون أي متطلب لذاكرة RAM أو VRAM، وتتضمن شروط Gemma قيود استخدام ينبغي قراءتها."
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
            "التطبيق": "[Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)",
            "المنصات": "Linux وويب وiPhone وAndroid",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "مساعد صوتي مدمج؛ وكلاء LLM عبر Ollama أو OpenAI"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مشغّل نماذج محلي يمكن لـ LLM Vision استخدامه كمزوّد"
          },
          {
            "التطبيق": "[Frigate](/ar/smart-home/frigate-nvr-home-assistant-setup)",
            "المنصات": "Linux (Docker)",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مسجّل فيديو شبكي بملخصات أحداث ووصف للأجسام بالذكاء الاصطناعي التوليدي خاص به"
          }
        ],
        "note": "تحقق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكنني استخدام مزوّد غير مدرج في القائمة؟",
            "a": "يذكر الموقع أنه يمكن أيضًا استخدام المزوّدين الذين لديهم نقطة نهاية API متوافقة مع OpenAI، وقد يتطلب ذلك إعدادًا إضافيًا."
          },
          {
            "q": "هل توجد نسخة مدفوعة أو اشتراك؟",
            "a": "لا يُذكر أي منهما؛ فالموقع يعرض فقط رابط تبرع اختياريًا عبر Buy Me a Coffee، والتكامل نفسه مجاني."
          },
          {
            "q": "أين أجد المساعدة أو أبلّغ عن خطأ؟",
            "a": "يربط الموقع بـ GitHub Discussions وخادم Discord وموضوع في مجتمع Home Assistant، ويذكر [hello@llmvision.org](mailto:hello@llmvision.org) للتواصل. أما رابط \"Report a bug\" فيشير إلى مستودع بطاقة لوحة التحكم المنفصل وليس إلى المستودع الرئيسي. أما للتكامل نفسه فيحيل ملف README إلى [مشكلات المستودع الرئيسي](https://github.com/valentinfrlch/ha-llmvision/issues)."
          },
          {
            "q": "هل LLM Vision تطبيق كاميرا لهاتفي؟",
            "a": "لا. إنه تكامل يعمل داخل Home Assistant ويستخدم الكاميرات التي يستطيع Home Assistant عرضها أصلًا. وتصل النتائج إلى الهاتف كإشعارات عبر تطبيق Home Assistant."
          },
          {
            "q": "أي نموذج محلي أستخدم مع LLM Vision؟",
            "a": "يقول التوثيق إنه يعمل على أفضل وجه مع Glimpse-v1 عبر Ollama، ويوصي أيضًا بـ gemma3:12b للاستضافة الذاتية ضمن 12 GB من ذاكرة VRAM. ولا يدعم Glimpse-v1 سوى الإنجليزية. ولم تقارن PromptQuorum بين النماذج."
          },
          {
            "q": "هل يستطيع LLM Vision فتح أقفال الأبواب أو العمل كنظام أمان؟",
            "a": "يقول التوثيق ألا يُستخدم لفتح أقفال الأبواب تلقائيًا أو لإجراءات حساسة مماثلة، وتقول بطاقة Glimpse-v1 ألا يكون الإشارة الوحيدة للاستجابة للطوارئ. وقد تصف النماذج البصرية أشياء غير موجودة."
          },
          {
            "q": "هل يمكنني أن أسأل Home Assistant عمّا حدث عند الباب الأمامي؟",
            "a": "نعم، إذا كانت الأحداث محفوظة في الجدول الزمني، وكان تكامل محادثة مربوطًا بـ Assist، وأضفت النص البرمجي القصير من التوثيق الذي يعيد الأحداث. والأمثلة الموثّقة تكاملات سحابية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يحوّل LLM Vision صور كاميرات Home Assistant ومقاطع الفيديو وأحداث Frigate إلى نص عبر نموذج بصري تختاره، وهو مجاني بترخيص Apache-2.0، وقد تلقى فرع تجريبي للإصدار 1.7.3 تعديلات في 12 نوفمبر 2026. في المقابل، لا يأتي بنموذج خاص، وتتلقى المزوّدات السحابية إطاراتك، ولم يُذكر للتكامل نفسه حد أدنى لإصدار Home Assistant (المخطط الجاهز يتطلب 2024.10.0) ولا متطلب للعتاد، ونموذج المطوّر Glimpse-v1 يعمل بالإنجليزية فقط، والدقة والسرعة لم تُختبرا. يناسب مالكي Home Assistant القادرين على تشغيل Ollama أو Open WebUI أو LocalAI بأنفسهم؛ ومن يرسل الإطارات إلى مزوّد سحابي ينبغي أن يقرأ شروط ذلك المزوّد أولًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع LLM Vision](https://llmvision.org) — الميزات والمزوّدون والخصوصية وملاحظات التثبيت.",
          "[صفحة Glimpse-v1](https://llmvision.org/glimpse/) — وصف النموذج وتوفره.",
          "[LLM Vision على GitHub](https://github.com/valentinfrlch/ha-llmvision) — README والترخيص وملف manifest وسجل التعديلات.",
          "[إصدار GitHub v1.7.2](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.2) — إصدار 3 سبتمبر 2026.",
          "[سياسة الخصوصية](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md) — القياس عن بُعد ومعالجة البيانات، سارية من 15 فبراير 2026.",
          "[توثيق LLM Vision](https://llm-vision.gitbook.io/getting-started) — المخطط والمزوّدون والإعدادات والنماذج الموصى بها.",
          "[بطاقة نموذج Glimpse-v1](https://huggingface.co/llmvision/glimpse-v1) — الترخيص والاستخدام المقصود والقيود.",
          "[Glimpse-v1 في مكتبة Ollama](https://ollama.com/llmvision/glimpse-v1) — أحجام التنزيل والقيود المعروفة.",
          "[إصدار GitHub التمهيدي v1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1) — إصدار تمهيدي بتاريخ 6 نوفمبر 2026.",
          "[توثيق Frigate: review summaries](https://docs.frigate.video/configuration/genai/genai_review/) و[Frigate على GitHub](https://github.com/blakeblackshear/frigate) — الذكاء الاصطناعي التوليدي المدمج وترخيص MIT.",
          "[المخطط الجاهز Event Summary (v1.7.2)](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/blueprints/event_summary.yaml) — الحد الأدنى لإصدار Home Assistant."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) — المساعد الصوتي المدمج في Home Assistant مع وكلاء Ollama وOpenAI.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — مشغّل النماذج المحلي الذي يمكن لـ LLM Vision استخدامه كمزوّد.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.",
          "[إعداد Frigate NVR](/ar/smart-home/frigate-nvr-home-assistant-setup) — الكواشف والمناطق والربط مع Home Assistant للمسجّل الذي تصدر عنه أحداث Frigate.",
          "[كاميرات أمان بذكاء اصطناعي محلي](/ar/smart-home/local-ai-security-camera) — إبقاء تحليل الكاميرات داخل شبكتك باستخدام Frigate.",
          "[ربط Ollama مع Home Assistant](/ar/smart-home/home-assistant-ollama-integration) — خادم Ollama الذي يمكن لـ LLM Vision استخدامه كمزوّد محلي."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/llm-vision-review-hero-zh.webp",
    "title": "LLM Vision 评测：用视觉 LLM 分析 Home Assistant 摄像头",
    "seoTitle": "LLM Vision评测：Home Assistant摄像头",
    "intro": "LLM Vision 是一款免费的 Home Assistant 集成，它把摄像头图像、视频片段和 Frigate 事件发送给多模态语言模型，并返回文字描述，供通知、自动化和事件时间线使用。它本身不做任何 AI 运算：你需要接入一个提供方，既可以是自己硬件上的 Ollama、Open WebUI 或 LocalAI，也可以是云服务。开发者是 Valentin Fröhlich。本评测基于其[官网](https://llmvision.org)、[文档](https://llm-vision.gitbook.io/getting-started)、含发布版本和隐私文件的 [GitHub 仓库](https://github.com/valentinfrlch/ha-llmvision)以及 Glimpse-v1 模型页面；PromptQuorum 没有实际测试该集成。",
    "metaDescription": "LLM Vision 评测：免费的 Home Assistant 集成，用视觉 LLM 描述摄像头图像、视频和 Frigate 事件，可本地或云端运行，Apache-2.0 许可。",
    "twitterDescription": "LLM Vision 评测：用你选择的视觉 LLM 分析 Home Assistant 摄像头，从自有硬件上的 Ollama 到云端 API。资料证实了什么，又留下了哪些疑问。",
    "audience": "拥有摄像头或 Frigate 的 Home Assistant 用户，想了解 LLM Vision 能做什么、需要哪些 AI 提供方、图像会发往哪里，以及哪些说法资料没有证实。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LLM Vision 评测",
    "targetKeywords": [
      "llm vision 评测",
      "llm vision home assistant",
      "home assistant 摄像头 ai",
      "home assistant ollama 视觉",
      "frigate llm 集成",
      "本地视觉 llm 监控摄像头",
      "llmvision hacs",
      "llm camera app",
      "llmvision"
    ],
    "current_models_mentioned": [
      "Glimpse-v1",
      "gemma3:12b"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LLM Vision（1.7.2 版）是一款采用 Apache-2.0 许可的免费 Home Assistant 集成，让具备视觉能力的语言模型描述摄像头图像、视频、实时流和 Frigate 事件。** 它不自带模型：你需要接入本地或云端的 AI 提供方。",
    "quickAnswerTop": {
      "zh": {
        "question": "使用 LLM Vision 时，摄像头图像会留在我的网络里吗？",
        "answer": "只有选择本地提供方才会。该集成把画面帧发送给你配置的提供方：使用自己硬件上的 Ollama、Open WebUI 或 LocalAI 时留在你手里，使用云端提供方时则发往该公司的服务器。隐私文件称，集成本身没有遥测。例外：云端备用提供方，或会转发到云端模型的本地服务器，仍会把画面帧发到外部。",
        "bullets": [
          "四个操作覆盖各类输入：Images、Videos、Streams，以及根据图像更新 Home Assistant 实体的 Data。",
          "内置的降采样器会降低图像分辨率，以减少 token 消耗和费用。",
          "结果可通过 Timeline Card 和 Preview Card 显示在仪表板上。"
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
        "label": "LLM Vision 是什么？",
        "anchor": "what-is-llm-vision"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何开始",
        "anchor": "getting-started"
      },
      {
        "label": "资料证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "通知与自动化",
        "anchor": "notifications-and-automations"
      },
      {
        "label": "推荐的本地模型",
        "anchor": "local-models"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
        "label": "资料来源",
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
            "text": "LLM Vision 是一款 Home Assistant 集成，让视觉 LLM 描述摄像头图像、视频和 Frigate 事件，模型由你选择的本地或云端提供方提供。"
          },
          {
            "type": "plain-terms",
            "text": "摄像头或 Frigate 把图像交给你另行配置的 AI 模型，答案以文字形式返回，Home Assistant 可以显示、保存或据此执行动作。"
          }
        ],
        "items": [
          "维护：1.7.2 版（2026 年 9 月 3 日）是最新稳定版；2026 年 11 月 6 日发布了预发布版 1.7.3-beta.1，其分支的提交持续到 2026 年 11 月 12 日，因此不触发“项目停更”警告。",
          "费用：集成免费；云端提供方按各自条款计费（部分提供免费额度）。",
          "AI：不附带任何模型，需自行接入提供方。",
          "隐私：隐私文件称集成不含遥测；画面帧的去向取决于你的提供方，见“数据流向与隐私”。",
          "开发者：个人开发者 Valentin Fröhlich，声明该项目未获所列提供方认可，也与它们没有关联。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 llmvision.org、文档、GitHub 仓库、隐私文件和 Glimpse-v1 模型页面。PromptQuorum 没有安装、运行或测量该集成，因此速度、检测准确度和描述质量均未评估。"
          }
        ]
      },
      "overview": {
        "id": "what-is-llm-vision",
        "title": "LLM Vision 是什么？",
        "content": [
          "**LLM Vision 是 Home Assistant 的自定义集成，把摄像头、图像实体、视频文件和 Frigate 事件中的图像交给多模态语言模型处理。** 官网称其为“Visual Intelligence for your Home”，GitHub 仓库创建于 2024 年 5 月 14 日。",
          "它是现有智能家居的附加组件，而不是独立应用：你需要一个运行中的 Home Assistant、社区商店 HACS 和一个 AI 提供方。开发者是官网版权行中署名的 Valentin Fröhlich；仓库还列出 GitHub 上的另一位代码所有者。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**LLM Vision 通过 Home Assistant 内的 HACS 安装；没有单独的下载包、商店应用或安装程序。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "安装",
            "获取方式": "[GitHub 上的 LLM Vision](https://github.com/valentinfrlch/ha-llmvision)，通过 HACS 添加"
          },
          {
            "选项": "设置",
            "获取方式": "在“设备与服务”中添加，准备好存放快照的 /media 文件夹，再添加 AI 提供方"
          },
          {
            "选项": "本地提供方",
            "获取方式": "自有硬件上的 Ollama、Open WebUI 或 LocalAI"
          },
          {
            "选项": "云端提供方",
            "获取方式": "OpenAI、Anthropic、Google、OpenRouter、AWS、Groq 或 Azure AI，按各提供方条款计费（部分提供免费额度）"
          },
          {
            "选项": "价格",
            "获取方式": "集成免费；可通过 Buy Me a Coffee 自愿捐赠"
          },
          {
            "选项": "文档",
            "获取方式": "[入门指南](https://llm-vision.gitbook.io/getting-started)"
          },
          {
            "选项": "官网",
            "获取方式": "[llmvision.org](https://llmvision.org)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[GitHub 上的 PRIVACY.md](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md)"
          },
          {
            "选项": "源代码",
            "获取方式": "[GitHub 上的 Apache-2.0 许可](https://github.com/valentinfrlch/ha-llmvision)"
          }
        ],
        "note": "核查的版本：1.7.2（2026 年 9 月 3 日，GitHub）。仓库中的集成清单仍写 1.7.1，官网写 v1.7.0，二者都落后于正式发布。集成本身的清单文件和 HACS 文件没有给出 Home Assistant 的最低版本，但 Event Summary 蓝图要求 2024.10.0 或更高版本。使用 Home Assistant Container 的用户可能需要挂载 /media 文件夹。2026 年 11 月 6 日发布了预发布版 [1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1)，它不是稳定版。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "如何开始",
        "content": [
          "**以下步骤依据开发者的 README，PromptQuorum 没有实际执行。**"
        ],
        "numberedItems": [
          {
            "title": "安装集成",
            "whyItMatters": "通过 HACS 安装 LLM Vision，然后重启 Home Assistant。"
          },
          {
            "title": "添加到 Home Assistant",
            "whyItMatters": "在“设备与服务”中搜索 LLM Vision，并使用默认设置提交。"
          },
          {
            "title": "准备媒体文件夹",
            "whyItMatters": "快照存放在 /media；使用 Home Assistant Container 的用户可能需要挂载它。"
          },
          {
            "title": "添加 AI 提供方",
            "whyItMatters": "回到集成页面，为你的提供方添加条目，例如自己服务器上的 Ollama 或云端 API 密钥。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料证实的功能",
        "content": [
          "**以下每一项都来自开发者的官网或仓库，均未经独立测试。**"
        ],
        "items": [
          "**四个操作。** Images 分析摄像头、图像实体或文件；Videos 从视频文件或 Frigate 事件中提取帧；Streams 从摄像头实体抓取帧；Data 分析图像并更新数字、文本、选择或布尔辅助实体。Groq 不支持 Videos 和 Streams。",
          "**通知。** 摄像头画面和 Frigate 事件近乎实时地被分析，结果可用于通知和自动化。",
          "**时间线与记忆。** 只有开启“remember”才会保存事件；开启“important”后，事件会被分类，只保留被判定为重要的，并显示为日历实体。通过 Assist 查询这些事件需要对话集成。",
          "**图像管线。** 官网称它会挑选相关帧并为推理优化，降采样器则降低分辨率和 token 消耗。",
          "**Glimpse-v1。** 开发者自己的 40 亿参数开放权重视觉语言模型，用于总结家庭安防事件，处于测试阶段，可在 [Hugging Face 和 Ollama 库](https://llmvision.org/glimpse/)获取。",
          "**语言。** 英语、德语、荷兰语、法语、西班牙语、葡萄牙语、意大利语、波兰语和瑞典语，后续还会增加。"
        ],
        "note": "检测准确度、延迟和描述质量均未测试。"
      },
      "automations": {
        "id": "notifications-and-automations",
        "title": "基于摄像头事件的通知与自动化",
        "content": [
          "**开发者提供官方蓝图 Event Summary，可把摄像头或运动传感器的变化变成带摘要的手机通知。** 蓝图是现成的 Home Assistant 自动化，只需配置，无需自己编写。"
        ],
        "items": [
          "**默认值。** 文档给出的默认值是：冷却时间 10 分钟、录制 5 秒、分析 3 帧、画面宽度 1,280 像素。",
          "**通知流程。** 先收到一条基础通知，摘要生成后再更新。文档中只有 iOS 显示摄像头实时预览；Android 显示快照。",
          "**Frigate。** 使用 Frigate 时，还必须安装 Home Assistant 的官方 Frigate 集成。",
          "**更新。** LLM Vision 更新后请重新导入蓝图，并让集成、Timeline Card 和蓝图保持匹配的版本。",
          "**费用控制。** 使用付费云端提供方时，冷却时间限制自动化的运行频率，也就限制了计费频率。",
          "**关键操作。** 文档警告不要用 LLM Vision 自动开锁，或执行类似的关键操作。"
        ]
      },
      "models": {
        "id": "local-models",
        "title": "开发者推荐的本地模型",
        "content": [
          "**文档称，在本地配置下，LLM Vision 配合通过 Ollama 运行的自家模型 Glimpse-v1 效果最好。** 这些是开发者的推荐，PromptQuorum 没有比较过其中任何一个。"
        ],
        "items": [
          "**Glimpse-v1。** 约 40 亿参数，基于 Google 的 Gemma 3，根据其[模型卡](https://huggingface.co/llmvision/glimpse-v1)以 [Gemma Terms of Use](https://ai.google.dev/gemma/terms) 发布。开发者报告称，在家庭安防任务上其准确度是基础模型的 1.9 倍。",
          "**下载大小。** [Ollama 库](https://ollama.com/llmvision/glimpse-v1)列出 5.0 GB 版本（Q8_0，硬件条件允许时开发者强烈推荐）和 3.3 GB 的 Q4_K_M 版本，后者标明有中等程度的质量损失。",
          "**已知限制。** Glimpse-v1 用专用提示词总结单张摄像头图像，不是聊天模型，且只支持英语。开发者指出：开启 LLM Vision 的记忆功能时会产生幻觉（建议关闭记忆），汽车有时被判定为静止，从而输出“no activity”。",
          "**不可用于识别身份。** 模型卡称它并非为人物识别、生物特征识别、监视可识别身份的人或未经人工复核的安全攸关决策而设计。",
          "**通用模型。** 文档还推荐自托管使用 gemma3:12b，称其可装入 12 GB 显存，并把 gemma3 和 qwen2.5vl 列为推荐的 Ollama 模型。",
          "**另一台机器上的 Ollama。** 如果 Home Assistant 和 Ollama 运行在不同机器上，文档要求把 OLLAMA_HOST 设为 0.0.0.0，这会让 Ollama 可从网络访问；请只在可信网络中这样做。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**集成只会把图像发送给你配置的提供方，所以图像去向完全取决于这一选择。** 使用自有硬件上的 Ollama、Open WebUI 或 LocalAI 时，分析留在你手里；使用 OpenAI、Anthropic、Google、OpenRouter、AWS、Groq 或 Azure AI 时，画面帧会发往该公司的服务器，并适用其条款。",
          "隐私文件（2026 年 2 月 15 日生效）称，Home Assistant 集成不含遥测：开发者不会收到使用数据，看不到你配置了哪些提供方，也无法访问你的 Home Assistant 数据。开发者不要求注册账户，只有官网使用 Google Analytics。官网补充说，已分析的事件不会离开你的 Home Assistant 实例，而集成清单将其归类为 cloud polling。",
          "有两项设置会扩大数据的去向。可选的备用提供方会在请求失败时改用第二个提供方重试，因此即使主提供方是本地的，云端备用方也可能收到画面帧。向 Assist 询问已保存的事件需要对话集成：文档称已用 OpenAI Conversation 测试，并表示 Google 和 Anthropic 的集成应该也能用；它们都是云服务，会收到事件标题和摘要。也请检查 Open WebUI 本身：如果它连接了云端模型，发给它的画面帧会继续传到该服务。开启记忆功能（测试版）后，你保存的参考图像（可能包含人物）会随每个使用该功能的请求发送给提供方；识别人物可能适用更严格的生物识别数据规定。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发者的声明，不是审计结果，PromptQuorum 也没有检查网络流量。官网关于事件的说法指的是已保存的事件，而不是对提供方的调用。"
          },
          {
            "type": "note",
            "text": "摄像头会拍到人。对访客、邻居、员工或公共区域进行录像和分析，可能受数据保护和隐私法律限制：请查阅你所在地的规定，相应调整摄像头朝向，并在法律要求时告知相关人员。本文不构成法律建议。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**有摄像头的 Home Assistant 用户**：希望在通知里看到门铃或车道事件的文字描述。",
          "**Frigate 用户**：希望事件被总结，并能在时间线中检索。",
          "**运行 Ollama、Open WebUI 或 LocalAI 的用户**：希望在自己的硬件上分析画面帧。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**性能。** 检测准确度、延迟、硬件需求和每次查询的费用均未测试，官网也没有给出硬件要求。",
          "**完全本地运行。** 文档把 Ollama、Open WebUI 和 LocalAI 作为自托管提供方介绍，但向 Assist 提问的指南列出的是 OpenAI、Google 和 Anthropic 的对话集成，因此其中没有端到端的本地配置说明。",
          "**Home Assistant 版本。** 集成的清单文件和 HACS 文件没有给出；Event Summary 蓝图要求 2024.10.0 或更高版本。",
          "**Glimpse-v1 的硬件需求。** 开发者给出了下载大小，但没有 RAM 或显存要求；Gemma 条款包含使用限制，建议阅读。"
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
            "应用": "[Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)",
            "平台": "Linux、网页、iPhone、Android",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "内置语音助手；通过 Ollama 或 OpenAI 使用 LLM 代理"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "本地模型运行器，LLM Vision 可将其用作提供方"
          },
          {
            "应用": "[Frigate](/zh/smart-home/frigate-nvr-home-assistant-setup)",
            "平台": "Linux（Docker）",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "网络视频录像机，自带生成式 AI 事件总结和物体描述功能"
          }
        ],
        "note": "选择之前，请到各应用自己的页面确认当前的价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以使用列表之外的提供方吗？",
            "a": "官网称，带有 OpenAI 兼容 API 端点的提供方也可以使用，可能需要额外配置。"
          },
          {
            "q": "有付费版或订阅吗？",
            "a": "没有列出；官网只有一个自愿的 Buy Me a Coffee 捐赠链接，集成本身免费。"
          },
          {
            "q": "在哪里获得帮助或报告 bug？",
            "a": "官网链接了 GitHub Discussions、Discord 服务器和 Home Assistant 社区帖子，并列出 [hello@llmvision.org](mailto:hello@llmvision.org) 作为联系方式。“Report a bug”链接指向独立的仪表板卡片仓库，而不是主仓库。集成本身的问题，README 指向[主仓库的 Issues](https://github.com/valentinfrlch/ha-llmvision/issues)。"
          },
          {
            "q": "LLM Vision 是手机上的摄像头应用吗？",
            "a": "不是。它是运行在 Home Assistant 里的集成，使用 Home Assistant 已经能显示的摄像头。结果通过 Home Assistant 应用以通知形式发到手机。"
          },
          {
            "q": "LLM Vision 应该用哪个本地模型？",
            "a": "文档称它配合通过 Ollama 运行的 Glimpse-v1 效果最好，并推荐自托管时在 12 GB 显存内使用 gemma3:12b。Glimpse-v1 只支持英语。PromptQuorum 没有比较过这些模型。"
          },
          {
            "q": "LLM Vision 能开锁或充当安防系统吗？",
            "a": "文档建议不要用它自动开锁或执行类似的关键操作，Glimpse-v1 模型卡也说不要把它作为应急响应的唯一信号。视觉模型可能描述出并不存在的东西。"
          },
          {
            "q": "我能问 Home Assistant 门口发生了什么吗？",
            "a": "可以，前提是事件保存在时间线中、对话集成已连接到 Assist，并添加文档中用于返回事件的简短脚本。文档给出的示例是云端集成。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "LLM Vision 通过你选择的视觉模型，把 Home Assistant 的摄像头图像、视频和 Frigate 事件转成文字，采用 Apache-2.0 许可免费使用，1.7.3 测试版分支在 2026 年 11 月 12 日有提交。但它不自带模型，云端提供方会收到你的画面帧，集成本身没有给出 Home Assistant 最低版本（蓝图要求 2024.10.0）或硬件要求，开发者自家的 Glimpse-v1 只支持英语，准确度和速度也未经测试。它适合能自己运行 Ollama、Open WebUI 或 LocalAI 的 Home Assistant 用户；如果要把画面帧发给云端提供方，请先阅读该提供方的条款。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[LLM Vision 官网](https://llmvision.org) — 功能、提供方、隐私和安装说明，核查日期 2026 年 12 月 18 日。",
          "[Glimpse-v1 页面](https://llmvision.org/glimpse/) — 模型说明和可用性，核查日期 2026 年 12 月 18 日。",
          "[GitHub 上的 LLM Vision](https://github.com/valentinfrlch/ha-llmvision) — README、许可证、清单和提交记录，核查日期 2026 年 12 月 18 日。",
          "[GitHub 发布 v1.7.2](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.2) — 2026 年 9 月 3 日的发布，核查日期 2026 年 12 月 18 日。",
          "[隐私政策](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md) — 遥测和数据处理，2026 年 2 月 15 日生效，核查日期 2026 年 12 月 18 日。",
          "[LLM Vision 文档](https://llm-vision.gitbook.io/getting-started) — 蓝图、提供方、设置和推荐模型，核查日期 2026 年 12 月 18 日。",
          "[Glimpse-v1 模型卡](https://huggingface.co/llmvision/glimpse-v1) — 许可证、预期用途和限制，核查日期 2026 年 12 月 18 日。",
          "[Ollama 库中的 Glimpse-v1](https://ollama.com/llmvision/glimpse-v1) — 下载大小和已知限制，核查日期 2026 年 12 月 18 日。",
          "[GitHub 预发布版 v1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1) — 2026 年 11 月 6 日的预发布，核查日期 2026 年 12 月 18 日。",
          "[Frigate 社区中文文档：核查总结](https://docs.frigate-cn.video/configuration/genai/genai_review) 和 [GitHub 上的 Frigate](https://github.com/blakeblackshear/frigate) — 内置生成式 AI 与 MIT 许可，核查日期 2026 年 12 月 18 日。",
          "[Event Summary 蓝图（v1.7.2）](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/blueprints/event_summary.yaml) — Home Assistant 最低版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Home Assistant Assist 评测](/zh/power-local-llm/home-assistant-assist-review) — Home Assistant 内置的语音助手，支持 Ollama 和 OpenAI 代理。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — LLM Vision 可用作提供方的本地模型运行器。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。",
          "[Frigate NVR 设置](/zh/smart-home/frigate-nvr-home-assistant-setup) — 产生 Frigate 事件的录像机的检测器、区域和 Home Assistant 连接。",
          "[本地 AI 安防摄像头](/zh/smart-home/local-ai-security-camera) — 用 Frigate 让摄像头分析留在自己的网络里。",
          "[将 Ollama 接入 Home Assistant](/zh/smart-home/home-assistant-ollama-integration) — LLM Vision 可用作本地提供方的 Ollama 服务器。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/llm-vision-review-hero-ko.webp",
    "title": "LLM Vision 리뷰: 비전 LLM으로 Home Assistant 카메라 분석",
    "seoTitle": "LLM Vision 리뷰: Home Assistant 카메라 분석",
    "intro": "LLM Vision은 카메라 이미지, 영상 클립, Frigate 이벤트를 멀티모달 언어 모델에 보내고, 알림·자동화·이벤트 타임라인에서 쓸 수 있는 텍스트 설명을 돌려주는 무료 Home Assistant 통합입니다. AI 작업은 직접 하지 않으며, 자신의 하드웨어에서 돌리는 Ollama, Open WebUI, LocalAI 또는 클라우드 서비스 중 하나를 제공업체로 연결해야 합니다. 개발자는 Valentin Fröhlich입니다. 이 리뷰는 [공식 웹사이트](https://llmvision.org), [문서](https://llm-vision.gitbook.io/getting-started), 릴리스와 개인정보 파일이 있는 [GitHub 저장소](https://github.com/valentinfrlch/ha-llmvision), Glimpse-v1 모델 페이지를 바탕으로 하며, PromptQuorum은 직접 사용해 테스트하지 않았습니다.",
    "metaDescription": "LLM Vision 리뷰: 카메라 이미지·영상·Frigate 이벤트를 비전 LLM으로 설명하는 무료 Home Assistant 통합. 로컬·클라우드 모두 가능, Apache-2.0.",
    "twitterDescription": "LLM Vision 리뷰: 내 하드웨어의 Ollama부터 클라우드 API까지, 원하는 비전 LLM으로 Home Assistant 카메라를 분석합니다. 출처가 확인한 내용과 남겨 둔 부분.",
    "audience": "카메라나 Frigate를 쓰는 Home Assistant 사용자 중 LLM Vision이 하는 일, 필요한 AI 제공업체, 이미지가 가는 곳, 출처가 확인하지 못한 주장을 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LLM Vision 리뷰",
    "targetKeywords": [
      "llm vision 리뷰",
      "llm vision home assistant",
      "home assistant 카메라 ai",
      "home assistant ollama 비전",
      "frigate llm 통합",
      "로컬 비전 llm 보안 카메라",
      "llmvision hacs",
      "llm camera app",
      "llmvision"
    ],
    "current_models_mentioned": [
      "Glimpse-v1",
      "gemma3:12b"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LLM Vision(버전 1.7.2)은 이미지를 이해하는 언어 모델이 카메라 이미지, 영상, 라이브 스트림, Frigate 이벤트를 설명하게 하는 Apache-2.0 라이선스의 무료 Home Assistant 통합입니다.** 모델은 포함되어 있지 않으며, 로컬 또는 클라우드 AI 제공업체를 연결합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "LLM Vision을 쓰면 카메라 이미지가 내 네트워크 안에 머무나요?",
        "answer": "로컬 제공업체를 선택한 경우에만 그렇습니다. 통합은 설정한 제공업체로 프레임을 보냅니다. 내 하드웨어의 Ollama, Open WebUI, LocalAI라면 내부에 머물고, 클라우드 제공업체라면 해당 회사의 서버로 전송됩니다. 개인정보 파일에 따르면 통합 자체에는 텔레메트리가 없습니다. 예외: 클라우드 대체 제공업체나 클라우드 모델로 전달하는 로컬 서버를 쓰면 프레임이 외부로 전송됩니다.",
        "bullets": [
          "입력은 네 가지 액션으로 처리합니다: Images, Videos, Streams, 그리고 이미지로 Home Assistant 엔티티를 갱신하는 Data.",
          "내장 다운스케일러가 이미지 해상도를 낮춰 토큰 사용량과 비용을 줄입니다.",
          "결과는 Timeline Card와 Preview Card로 대시보드에 표시할 수 있습니다."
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
        "label": "LLM Vision이란?",
        "anchor": "what-is-llm-vision"
      },
      {
        "label": "구하는 방법",
        "anchor": "get-it"
      },
      {
        "label": "시작하는 방법",
        "anchor": "getting-started"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "알림과 자동화",
        "anchor": "notifications-and-automations"
      },
      {
        "label": "권장 로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 제품과 대안",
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
            "text": "LLM Vision은 비전 LLM이 카메라 이미지, 영상, Frigate 이벤트를 설명하게 하는 Home Assistant 통합으로, 모델은 사용자가 고른 로컬 또는 클라우드 제공업체가 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "카메라나 Frigate가 따로 설정한 AI 모델에 이미지를 넘기면, 답이 텍스트로 돌아와 Home Assistant가 표시·저장하거나 동작에 활용할 수 있습니다."
          }
        ],
        "items": [
          "유지보수: 버전 1.7.2(2026년 9월 3일)가 최신 안정 버전입니다. 2026년 11월 6일에 사전 릴리스 1.7.3-beta.1이 나왔고 해당 브랜치에는 2026년 11월 12일까지 커밋이 있었으므로 방치 프로젝트 경고는 해당되지 않습니다.",
          "비용: 통합은 무료이며, 클라우드 제공업체는 각자의 약관에 따라 과금합니다(일부는 무료 등급 제공).",
          "AI: 모델은 포함되지 않으며 원하는 제공업체를 연결합니다.",
          "개인정보: 개인정보 파일은 통합에 텔레메트리가 없다고 밝힙니다. 프레임이 가는 곳은 제공업체에 따라 달라집니다(데이터 흐름과 개인정보 참조).",
          "개발자: 개인 개발자 Valentin Fröhlich로, 나열된 제공업체의 보증을 받거나 연관되어 있지 않다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 llmvision.org, 문서, GitHub 저장소, 개인정보 파일, Glimpse-v1 모델 페이지를 바탕으로 합니다. PromptQuorum은 통합을 설치·실행·측정하지 않았으므로 속도, 탐지 정확도, 설명 품질은 평가하지 않았습니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-llm-vision",
        "title": "LLM Vision이란?",
        "content": [
          "**LLM Vision은 카메라, 이미지 엔티티, 영상 파일, Frigate 이벤트의 이미지를 멀티모달 언어 모델에 전달하는 Home Assistant용 커스텀 통합입니다.** 사이트는 이를 \"Visual Intelligence for your Home\"이라고 소개하며, GitHub 저장소는 2024년 5월 14일에 만들어졌습니다.",
          "독립 실행형 앱이 아니라 기존 스마트홈에 추가하는 구성 요소입니다. 작동 중인 Home Assistant, 커뮤니티 스토어 HACS, AI 제공업체가 필요합니다. 개발자는 사이트의 저작권 표기에 나온 Valentin Fröhlich이며, 저장소에는 GitHub의 다른 코드 소유자 한 명도 올라 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "구하는 방법",
        "content": [
          "**LLM Vision은 Home Assistant 안의 HACS로 설치합니다. 별도 다운로드, 스토어 앱, 설치 프로그램은 없습니다.**"
        ],
        "columns": [
          "항목",
          "구하는 방법"
        ],
        "rows": [
          {
            "항목": "설치",
            "구하는 방법": "[GitHub의 LLM Vision](https://github.com/valentinfrlch/ha-llmvision)을 HACS로 추가"
          },
          {
            "항목": "설정",
            "구하는 방법": "기기 및 서비스에서 추가하고, 스냅샷용 /media 폴더를 준비한 다음 AI 제공업체 추가"
          },
          {
            "항목": "로컬 제공업체",
            "구하는 방법": "내 하드웨어의 Ollama, Open WebUI, LocalAI"
          },
          {
            "항목": "클라우드 제공업체",
            "구하는 방법": "OpenAI, Anthropic, Google, OpenRouter, AWS, Groq, Azure AI(각 제공업체 약관에 따라 과금, 일부는 무료 등급 제공)"
          },
          {
            "항목": "가격",
            "구하는 방법": "통합은 무료이며 Buy Me a Coffee 후원은 선택 사항"
          },
          {
            "항목": "문서",
            "구하는 방법": "[시작 가이드](https://llm-vision.gitbook.io/getting-started)"
          },
          {
            "항목": "웹사이트",
            "구하는 방법": "[llmvision.org](https://llmvision.org)"
          },
          {
            "항목": "개인정보 처리방침",
            "구하는 방법": "[GitHub의 PRIVACY.md](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md)"
          },
          {
            "항목": "소스 코드",
            "구하는 방법": "[GitHub의 Apache-2.0 라이선스](https://github.com/valentinfrlch/ha-llmvision)"
          }
        ],
        "note": "확인한 버전: 1.7.2(2026년 9월 3일, GitHub). 저장소의 통합 매니페스트는 아직 1.7.1, 웹사이트는 v1.7.0으로 표기해 둘 다 릴리스보다 뒤처져 있습니다. 통합 자체의 매니페스트와 HACS 파일에는 Home Assistant 최소 버전이 없고(Event Summary 블루프린트는 2024.10.0 이상 필요), Home Assistant Container 사용자는 /media 폴더를 마운트해야 할 수 있습니다. 2026년 11월 6일에는 사전 릴리스 [1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1)이 게시되었으며, 안정 버전은 아닙니다."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하는 방법",
        "content": [
          "**아래 단계는 개발자의 README를 따른 것이며 PromptQuorum이 직접 실행하지는 않았습니다.**"
        ],
        "numberedItems": [
          {
            "title": "통합 설치",
            "whyItMatters": "HACS에서 LLM Vision을 설치하고 Home Assistant를 재시작합니다."
          },
          {
            "title": "Home Assistant에 추가",
            "whyItMatters": "기기 및 서비스에서 LLM Vision을 검색하고 기본 설정으로 제출합니다."
          },
          {
            "title": "미디어 폴더 준비",
            "whyItMatters": "스냅샷은 /media에 저장됩니다. Home Assistant Container 사용자는 마운트해야 할 수 있습니다."
          },
          {
            "title": "AI 제공업체 추가",
            "whyItMatters": "통합 페이지로 돌아가 자신의 서버에 있는 Ollama나 클라우드 API 키 같은 제공업체 항목을 추가합니다."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 개발자의 사이트나 저장소에 근거하며 독립적으로 테스트하지 않았습니다.**"
        ],
        "items": [
          "**네 가지 액션.** Images는 카메라, 이미지 엔티티, 파일을 분석하고, Videos는 영상 파일이나 Frigate 이벤트에서 프레임을 추출하며, Streams는 카메라 엔티티에서 프레임을 캡처하고, Data는 이미지를 분석해 숫자·텍스트·선택·불리언 헬퍼를 갱신합니다. Groq는 Videos와 Streams를 지원하지 않습니다.",
          "**알림.** 카메라 영상과 Frigate 이벤트를 거의 실시간으로 분석하며, 결과를 알림과 자동화에 쓸 수 있습니다.",
          "**타임라인과 메모리.** \"remember\"를 켠 경우에만 이벤트가 저장됩니다. \"important\"를 켜면 이벤트가 분류되어 중요하다고 판단된 것만 보관되고 캘린더 엔티티로 표시됩니다. Assist로 이벤트를 물어보려면 대화 통합이 필요합니다.",
          "**이미지 파이프라인.** 사이트에 따르면 관련 프레임을 골라 추론에 맞게 최적화하며, 다운스케일러가 해상도와 토큰 사용량을 줄입니다.",
          "**Glimpse-v1.** 가정 보안 이벤트를 요약하는 개발자의 40억 매개변수 오픈 비전-언어 모델(베타)로, [Hugging Face와 Ollama 라이브러리](https://llmvision.org/glimpse/)에서 받을 수 있습니다.",
          "**언어.** 영어, 독일어, 네덜란드어, 프랑스어, 스페인어, 포르투갈어, 이탈리아어, 폴란드어, 스웨덴어를 지원하며 계속 추가됩니다."
        ],
        "note": "탐지 정확도, 지연 시간, 설명 품질은 테스트하지 않았습니다."
      },
      "automations": {
        "id": "notifications-and-automations",
        "title": "카메라 이벤트로 만드는 알림과 자동화",
        "content": [
          "**개발자는 카메라나 동작 센서의 변화를 요약이 담긴 휴대전화 알림으로 바꾸는 공식 블루프린트 Event Summary를 제공합니다.** 블루프린트는 직접 작성하는 대신 설정해서 쓰는 완성된 Home Assistant 자동화입니다."
        ],
        "items": [
          "**기본값.** 문서의 기본값은 대기 시간(cooldown) 10분, 녹화 5초, 분석 프레임 3개, 프레임 너비 1,280픽셀입니다.",
          "**알림 흐름.** 먼저 기본 알림이 오고 요약이 준비되면 갱신됩니다. 문서상 카메라 라이브 미리보기는 iOS에서만 제공되며 Android는 스냅샷을 보여 줍니다.",
          "**Frigate.** Frigate를 쓰려면 Home Assistant용 공식 Frigate 통합도 설치해야 합니다.",
          "**업데이트.** LLM Vision을 업데이트한 뒤에는 블루프린트를 다시 가져오고, 통합, Timeline Card, 블루프린트의 버전을 맞춰 두십시오.",
          "**비용 관리.** 유료 클라우드 제공업체를 쓰면 대기 시간이 자동화 실행 빈도, 즉 과금 빈도를 제한합니다.",
          "**중요한 동작.** 문서는 LLM Vision으로 문의 잠금을 자동으로 해제하거나 이와 비슷하게 중요한 동작에 사용하지 말라고 경고합니다."
        ]
      },
      "models": {
        "id": "local-models",
        "title": "개발자가 권장하는 로컬 모델",
        "content": [
          "**문서에 따르면 로컬 구성에서 LLM Vision은 Ollama로 실행하는 개발자의 Glimpse-v1과 가장 잘 작동합니다.** 이는 개발자의 권장 사항이며 PromptQuorum은 어떤 모델도 비교하지 않았습니다."
        ],
        "items": [
          "**Glimpse-v1.** 약 40억 매개변수로 Google의 Gemma 3를 기반으로 하며, [모델 카드](https://huggingface.co/llmvision/glimpse-v1)에 따르면 [Gemma Terms of Use](https://ai.google.dev/gemma/terms)에 따라 공개되었습니다. 개발자는 가정 보안 작업에서 기본 모델의 1.9배 정확도를 보고합니다.",
          "**다운로드 크기.** [Ollama 라이브러리](https://ollama.com/llmvision/glimpse-v1)에는 5.0 GB 버전(Q8_0, 하드웨어가 감당하면 개발자가 강력히 권장)과 중간 수준의 품질 손실이 있다고 적힌 3.3 GB Q4_K_M 버전이 있습니다.",
          "**알려진 한계.** Glimpse-v1은 전용 프롬프트로 카메라 이미지 한 장을 요약하는 모델이며 채팅 모델이 아니고 영어만 지원합니다. 개발자는 LLM Vision의 메모리를 켜면 환각이 생기고(권장: 메모리 끄기), 자동차가 정지 상태로 판단되어 \"no activity\"가 나올 수 있다고 밝힙니다.",
          "**신원 식별용이 아닙니다.** 모델 카드는 사람 식별, 생체 인식, 식별 가능한 사람의 감시, 사람의 검토 없이 내리는 안전에 중대한 판단을 위해 설계되지 않았다고 밝힙니다.",
          "**범용 모델.** 문서는 자체 호스팅용으로 gemma3:12b도 권장하며 12 GB VRAM에 들어간다고 말하고, 권장 Ollama 모델로 gemma3와 qwen2.5vl을 듭니다.",
          "**다른 기기의 Ollama.** Home Assistant와 Ollama가 서로 다른 기기에서 실행되면 문서는 OLLAMA_HOST를 0.0.0.0으로 설정하라고 합니다. 이렇게 하면 네트워크에서 Ollama에 접속할 수 있으므로 신뢰하는 네트워크에서만 하십시오."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**통합은 설정한 제공업체로만 이미지를 보내므로, 이미지가 가는 곳은 전적으로 그 선택에 달려 있습니다.** 내 하드웨어의 Ollama, Open WebUI, LocalAI라면 분석이 내부에 머물고, OpenAI, Anthropic, Google, OpenRouter, AWS, Groq, Azure AI라면 프레임이 해당 회사의 서버로 전송되어 그 회사의 약관이 적용됩니다.",
          "개인정보 파일(2026년 2월 15일 시행)은 Home Assistant 통합에 텔레메트리가 없다고 밝힙니다. 개발자는 사용 데이터를 받지 않고, 어떤 제공업체를 설정했는지 볼 수 없으며, Home Assistant 데이터에 접근할 수 없습니다. 개발자 측 계정은 필요 없고 웹사이트만 Google Analytics를 사용합니다. 사이트는 분석된 이벤트가 Home Assistant 인스턴스를 벗어나지 않는다고 덧붙이지만, 통합 매니페스트는 이를 cloud polling으로 분류합니다.",
          "데이터가 가는 곳을 넓힐 수 있는 설정이 두 가지 있습니다. 선택 사항인 대체(fallback) 제공업체는 실패한 요청을 두 번째 제공업체로 다시 시도하므로, 주 제공업체가 로컬이어도 클라우드 대체 제공업체가 프레임을 받을 수 있습니다. 저장된 이벤트를 Assist에 물으려면 대화 통합이 필요합니다. 문서는 OpenAI Conversation으로 테스트했다고 밝히며 Google과 Anthropic 통합도 작동할 것이라고 말합니다. 모두 이벤트 제목과 요약을 받게 되는 클라우드 서비스입니다. Open WebUI 자체도 확인하세요. 클라우드 모델에 연결되어 있으면 여기로 보낸 프레임은 해당 서비스로 전달됩니다. 메모리(베타)를 켜면 저장해 둔 참조 이미지(사람이 담길 수 있음)가 이를 사용하는 요청마다 제공업체로 전송됩니다. 사람 인식에는 더 엄격한 생체정보 규정이 적용될 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 주장이지 감사 결과가 아니며, PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 이벤트에 관한 사이트의 설명은 저장된 이벤트를 가리키며 제공업체로의 호출을 가리키지 않습니다."
          },
          {
            "type": "note",
            "text": "카메라에는 사람이 찍힙니다. 방문자, 이웃, 직원 또는 공공장소의 영상을 녹화하고 분석하는 것은 개인정보 보호 및 사생활 관련 법령에 따라 제한될 수 있습니다. 거주 지역의 규정을 확인하고, 그에 맞게 카메라 방향을 조정하며, 필요한 경우 당사자에게 알리십시오. 이 내용은 법률 자문이 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**카메라가 있는 Home Assistant 사용자**: 초인종이나 진입로 이벤트를 알림에서 텍스트 설명으로 받고 싶은 분.",
          "**Frigate 사용자**: 이벤트를 요약하고 타임라인에서 검색하고 싶은 분.",
          "**Ollama, Open WebUI, LocalAI 운영자**: 프레임을 자신의 하드웨어에서 분석하고 싶은 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**성능.** 탐지 정확도, 지연 시간, 하드웨어 요구 사항, 쿼리당 비용은 테스트하지 않았으며 사이트에도 하드웨어 요구 사항이 없습니다.",
          "**완전한 로컬 운영.** 문서는 Ollama, Open WebUI, LocalAI를 자체 호스팅 제공업체로 설명하지만, Assist에 질문하는 안내에서는 OpenAI, Google, Anthropic의 대화 통합을 들고 있어 처음부터 끝까지 로컬로 구성하는 방법은 거기에 없습니다.",
          "**Home Assistant 버전.** 통합 자체에는 최소 버전이 명시되어 있지 않지만, Event Summary 블루프린트는 2024.10.0 이상이 필요합니다.",
          "**Glimpse-v1의 하드웨어 요구 사항.** 개발자는 다운로드 크기는 밝히지만 RAM이나 VRAM 요구 사항은 제시하지 않으며, Gemma 약관에는 읽어 봐야 할 사용 제한이 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이점"
        ],
        "rows": [
          {
            "앱": "[Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)",
            "플랫폼": "Linux, 웹, iPhone, Android",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이점": "내장 음성 비서, Ollama 또는 OpenAI로 LLM 에이전트 사용"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이점": "LLM Vision이 제공업체로 쓸 수 있는 로컬 모델 실행기"
          },
          {
            "앱": "[Frigate](/ko/smart-home/frigate-nvr-home-assistant-setup)",
            "플랫폼": "Linux(Docker)",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이점": "자체 생성형 AI 이벤트 요약과 객체 설명 기능을 갖춘 네트워크 비디오 녹화기"
          }
        ],
        "note": "선택하기 전에 각 앱의 최신 가격, 라이선스, 플랫폼을 해당 앱의 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "목록에 없는 제공업체도 쓸 수 있나요?",
            "a": "사이트에 따르면 OpenAI 호환 API 엔드포인트를 가진 제공업체도 사용할 수 있으며, 추가 설정이 필요할 수 있습니다."
          },
          {
            "q": "유료 버전이나 구독이 있나요?",
            "a": "표기된 것이 없습니다. 사이트에는 선택 사항인 Buy Me a Coffee 후원 링크만 있고, 통합 자체는 무료입니다."
          },
          {
            "q": "도움을 받거나 버그를 신고하려면 어디로 가나요?",
            "a": "사이트는 GitHub Discussions, Discord 서버, Home Assistant 커뮤니티 글로 연결하며 연락처로 [hello@llmvision.org](mailto:hello@llmvision.org)를 안내합니다. \"Report a bug\" 링크는 메인 저장소가 아니라 별도의 대시보드 카드 저장소를 가리킵니다. 통합 자체의 버그는 README가 [메인 저장소의 Issues](https://github.com/valentinfrlch/ha-llmvision/issues)로 안내합니다."
          },
          {
            "q": "LLM Vision은 휴대전화용 카메라 앱인가요?",
            "a": "아닙니다. Home Assistant 안에서 실행되는 통합이며 Home Assistant가 이미 표시할 수 있는 카메라를 사용합니다. 결과는 Home Assistant 앱의 알림으로 휴대전화에 전달됩니다."
          },
          {
            "q": "LLM Vision에는 어떤 로컬 모델을 써야 하나요?",
            "a": "문서에 따르면 Ollama로 실행하는 Glimpse-v1과 가장 잘 작동하며, 12 GB VRAM 안에서 자체 호스팅할 때는 gemma3:12b도 권장합니다. Glimpse-v1은 영어만 지원합니다. PromptQuorum은 모델을 비교하지 않았습니다."
          },
          {
            "q": "LLM Vision으로 문 잠금을 해제하거나 보안 시스템으로 쓸 수 있나요?",
            "a": "문서는 문의 잠금을 자동으로 해제하거나 이와 비슷하게 중요한 동작에 쓰지 말라고 하며, Glimpse-v1 모델 카드는 긴급 대응의 유일한 신호로 쓰지 말라고 합니다. 비전 모델은 없는 것을 설명할 수 있습니다."
          },
          {
            "q": "현관에서 무슨 일이 있었는지 Home Assistant에 물을 수 있나요?",
            "a": "네. 이벤트가 타임라인에 저장되고, 대화 통합이 Assist에 연결되어 있으며, 이벤트를 돌려주는 짧은 스크립트를 문서에서 추가하면 됩니다. 문서의 예시는 클라우드 통합입니다."
          },
          {
            "q": "LLM Vision의 알림과 요약을 한국어로 받을 수 있나요?",
            "a": "프롬프트는 고칠 수 있지만 PromptQuorum은 한국어 출력을 시험하지 않았습니다. 1.7.2 버전에는 설정 화면의 한국어 번역 파일이 없고, 타임라인 언어(이벤트 아이콘을 정하는 데 쓰는 언어) 선택지에도 한국어가 없습니다. 시스템 프롬프트, 제목 프롬프트, 블루프린트의 프롬프트는 기본값이 영어이므로 한국어로 답하라는 지시를 직접 넣으세요. 결과는 모델에 따라 다르며 Glimpse-v1은 영어만 지원합니다. 블루프린트가 처음 보내는 알림 문구 \"… has detected activity.\"는 영어로 고정되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "LLM Vision은 선택한 비전 모델로 Home Assistant의 카메라 이미지, 영상, Frigate 이벤트를 텍스트로 바꿔 주고, Apache-2.0 라이선스로 무료이며, 1.7.3 베타 브랜치에는 2026년 11월 12일에 커밋이 있었습니다. 반면 자체 모델이 없고, 클라우드 제공업체는 프레임을 받으며, 통합 자체의 Home Assistant 최소 버전(블루프린트는 2024.10.0 이상)이나 하드웨어 요구 사항이 명시되어 있지 않고, 개발자의 Glimpse-v1은 영어만 지원하며, 정확도와 속도는 테스트되지 않았습니다. Ollama, Open WebUI, LocalAI를 직접 운영할 수 있는 Home Assistant 사용자에게 적합하며, 클라우드 제공업체로 프레임을 보내려면 먼저 해당 업체의 약관을 읽어 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LLM Vision 웹사이트](https://llmvision.org) — 기능, 제공업체, 개인정보, 설치 안내.",
          "[Glimpse-v1 페이지](https://llmvision.org/glimpse/) — 모델 설명과 제공 여부.",
          "[GitHub의 LLM Vision](https://github.com/valentinfrlch/ha-llmvision) — README, 라이선스, 매니페스트, 커밋.",
          "[GitHub 릴리스 v1.7.2](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.2) — 2026년 9월 3일 릴리스.",
          "[개인정보 처리방침](https://github.com/valentinfrlch/ha-llmvision/blob/main/PRIVACY.md) — 텔레메트리와 데이터 처리. 2026년 2월 15일 시행.",
          "[LLM Vision 문서](https://llm-vision.gitbook.io/getting-started) — 블루프린트, 제공업체, 설정, 권장 모델.",
          "[Glimpse-v1 모델 카드](https://huggingface.co/llmvision/glimpse-v1) — 라이선스, 용도, 한계.",
          "[Ollama 라이브러리의 Glimpse-v1](https://ollama.com/llmvision/glimpse-v1) — 다운로드 크기와 알려진 한계.",
          "[GitHub 사전 릴리스 v1.7.3-beta.1](https://github.com/valentinfrlch/ha-llmvision/releases/tag/v1.7.3-beta.1) — 2026년 11월 6일 사전 릴리스.",
          "[Frigate 문서: review summaries](https://docs.frigate.video/configuration/genai/genai_review/)와 [GitHub의 Frigate](https://github.com/blakeblackshear/frigate) — 내장 생성형 AI와 MIT 라이선스.",
          "[Event Summary 블루프린트(v1.7.2)](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/blueprints/event_summary.yaml) — 기본 프롬프트, 알림 문구, Home Assistant 최소 버전.",
          "[설정 코드(v1.7.2)](https://github.com/valentinfrlch/ha-llmvision/blob/v1.7.2/custom_components/llmvision/config_flow.py) — 시스템 프롬프트와 타임라인 언어."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Home Assistant Assist 리뷰](/ko/power-local-llm/home-assistant-assist-review) — Ollama와 OpenAI 에이전트를 쓸 수 있는 Home Assistant 내장 음성 비서.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — LLM Vision이 제공업체로 쓸 수 있는 로컬 모델 실행기.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.",
          "[Frigate NVR 설정](/ko/smart-home/frigate-nvr-home-assistant-setup) — Frigate 이벤트를 만드는 녹화기의 감지기, 구역, Home Assistant 연결.",
          "[로컬 AI 보안 카메라](/ko/smart-home/local-ai-security-camera) — Frigate로 카메라 분석을 내 네트워크 안에 두는 방법.",
          "[Home Assistant에 Ollama 연결](/ko/smart-home/home-assistant-ollama-integration) — LLM Vision이 로컬 제공업체로 쓸 수 있는 Ollama 서버."
        ]
      }
    }
  },
}
