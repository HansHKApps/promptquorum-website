// Asiden Review: Windows 11 AI Desktop Companion With Local and Optional Cloud AI
// Slug: asiden-review
// Companion to: backyard-ai-review-local-roleplay, risuai-review, castmates-review, sillytavern-vs-agnai-vs-risuai-roleplay
// Sources: asiden.ai (home page with download block and changelog, /pricing/, /system-requirements/, /how-it-works/, /privacy/, /terms/, /safety/),
// the installer's HTTP response headers at downloads.asiden.ai (size 4,089,671,512 bytes, Last-Modified 2026-10-18) and the Steam store page
// (store.steampowered.com/app/5130370, "Coming soon") — read 2026-10-24. The Itch.io listing sat behind a Cloudflare challenge and was not read.
// No hands-on use. Owner request, not a maker comment: no founder block, no founderReviewedDate.
// Last upstream update 2026-10-18 (v0.32.2) => no stale warning. Locality: hybrid (local by default, optional managed cloud via the maker's proxy).
// Version note: the changelog renders "v0.32.2" directly followed by "18 October 2026"; plain-text extraction reads "v0.32.218". It is v0.32.2 + day 18.
// Prices are USD only on the maker's site (no per-storefront prices exist), so all locales keep USD.
// Generated from per-locale data following docs/geo-translation.md (geo-translation: APPLIED).
//
// Updated 2026-12-07 (owner request: add the Steam edition). Steam edition is live since 2026-11-15 ($9.99 US store, Early Access). Re-read asiden.ai (home,
// /pricing/ 2026-11-30, /system-requirements/ 2026-11-18, /privacy/ 2026-12-03, /terms/ v2.12), the Steam store page, the DLC page and the Steam EULA v2.9.
// Version 0.34.12 (3 December 2026; the changelog prints version and day run together). Spark counts corrected to 4,000 (Plus) and 9,600 (Premium) per paid
// month per the pricing page; plan prices ($15 / $30) unchanged. The Steam link carries ?l=<lang> in the 8 non-EN locales (Steam UI is localized, product text
// is English only); asiden.ai has no localized pages (checked /de/ ... /ko/, all 404). Itch.io, the safety page and the installer headers were not re-checked.
// Non-EN edits applied per docs/geo-translation.md rules (de/es/fr/pt decimal comma, USD kept because the maker prices in USD; Steam shows $9.99 on the US store).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-07",
    "next_refresh_due": "2027-04-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/asiden-review-hero-en.webp",
    "title": "Asiden Review: Windows 11 AI Desktop Companion With Local and Optional Cloud AI",
    "seoTitle": "Asiden Review: Windows 11 AI Companion, Local or Cloud",
    "intro": "Asiden is an early-access AI desktop companion for Windows 11 from Asiden Labs Ltd, which its site describes as a solo developer. According to the maker, chat, memory, voice and screen vision run locally on an NVIDIA GPU, with optional paid cloud AI. This review reflects asiden.ai, its pricing, privacy and safety pages and its changelog, as checked on 7 December 2026.",
    "metaDescription": "Asiden review: Windows 11 AI desktop companion with 3D and Live2D characters, local chat and memory, and optional cloud AI. What is unverified.",
    "twitterDescription": "Asiden review: a closed-source Windows 11 AI companion for NVIDIA GPUs. What runs locally, what the optional cloud plans send off the PC, what it costs and what is unverified.",
    "audience": "Windows 11 users with an NVIDIA GPU who want to know what Asiden costs, what stays on the PC, what the cloud plans add and which claims the sources support.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Asiden review",
    "targetKeywords": [
      "asiden review",
      "asiden ai companion",
      "ai desktop companion windows 11",
      "local ai companion nvidia gpu",
      "ai companion with screen vision",
      "live2d ai companion windows",
      "asiden vs backyard ai"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Windows 11 PC"
    ],
    "leadAnswerBlock": "**Asiden is a closed-source, early-access Windows 11 companion app with 3D and Live2D characters that, according to its maker, keeps chat and memory on your PC by default.** **Local mode needs an NVIDIA GPU with 8 GB of VRAM, and the optional cloud features send data off the PC.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Asiden keep my conversations on my PC?",
        "answer": "According to the maker, yes in local mode: conversations, memories and on-screen context stay on the PC, and a cloud route is used only if you switch one on. Nothing was tested here.",
        "bullets": [
          "Windows 11 64-bit only, as a signed installer from [asiden.ai](https://asiden.ai) or as the Steam edition (Early Access since 15 November 2026); no Mac, Linux, phone or Windows 10 version.",
          "Local mode needs an NVIDIA GPU, 16 GB of RAM and a 4-19 GB model download on first run.",
          "The app is a one-off purchase; Plus and Premium cloud plans are optional monthly subscriptions."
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
        "label": "What Is Asiden?",
        "anchor": "what-is-asiden"
      },
      {
        "label": "Where Your Chats Run",
        "anchor": "where-it-runs"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Pricing",
        "anchor": "pricing"
      },
      {
        "label": "Features Listed by the Developer",
        "anchor": "key-features"
      },
      {
        "label": "Privacy Policy and Data Flow",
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
            "text": "Asiden is a closed-source Windows 11 desktop companion that shows a 3D or Live2D character, remembers what you tell it and can look at your screen when you allow it."
          },
          {
            "type": "plain-terms",
            "text": "You buy a licence key, install a large signed Windows program, and it downloads one local language model sized for your graphics card. After setup, chat, memory, speech and screen vision can work offline; paid cloud plans add hosted models."
          }
        ],
        "items": [
          "Maker: Asiden Labs Ltd, a company registered in England and Wales, described on its own site as a solo developer; the product is early-access software.",
          "Pace: the changelog runs from version 0.24.0 on 7 September 2026 to version 0.34.12 on 3 December 2026.",
          "Characters: four signature companions (Mei, Lily, Jae and Sasha), ten further personality presets and a custom personality wizard; Lily and Sasha also have Live2D looks.",
          "Steam: per its store page, the Steam edition has been in Early Access since 15 November 2026 at $9.99 in the US store; it covers the local app, and cloud features use prepaid Sparks bought through Steam Wallet. The website and Itch.io editions are separate purchases."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on asiden.ai and its linked legal pages and on the Steam store page (including the Steam end-user licence agreement), checked on 7 December 2026. It involved no hands-on use, network inspection or benchmarking, and the Steam build was not installed."
          }
        ]
      },
      "overview": {
        "id": "what-is-asiden",
        "title": "What Is Asiden?",
        "content": [
          "**Asiden is a desktop companion for Windows 11: a named character that sits on your desktop, talks by text or voice, builds memories over time and can look at your screen when you choose.** The site presents four signature companions, Mei, Lily, Jae and Sasha, each with a short personality sketch, plus ten further personality presets and a wizard for writing your own.",
          "The maker is Asiden Labs Ltd (company number 17312549, registered in England and Wales). The app is for adults aged 18 or over; the safety page says it uses age self-certification, not age verification, and the terms prohibit explicit sexual content."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Where Your Chats Run",
        "content": [
          "**By default Asiden runs on your PC: the maker says local chat, memory, speech and screen vision keep your conversations and on-screen context on the machine, and cloud models are optional.**"
        ],
        "items": [
          "**Local model.** On first run the app measures your GPU and recommends one Gemma model for both chat and screen vision. The download is roughly 4-19 GB, and activation and that download need an internet connection.",
          "**Offline.** After activation and setup the maker says local chat, memories, voice and vision keep working without a connection; updates, downloads and web searches still need one.",
          "**Local voice and video.** Version 0.31.0 (9 October 2026) added Pocket, 23 male and female voices that run locally; version 0.26.0 added local video analysis with a compatible Gemma model.",
          "**Cloud, optional.** Plus and Premium add hosted chat, voice, vision and video, paid in Sparks; the privacy section below covers what those requests send."
        ],
        "note": "The site says performance depends on your PC and workload, and a large local model and a demanding game compete for the same graphics card. This review did not test speed, VRAM use or the effect on games."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "columns": [
          "Platform",
          "Where to get it"
        ],
        "rows": [
          {
            "Platform": "Windows 11 (64-bit)",
            "Where to get it": "[Signed installer](https://asiden.ai/#download), 4.18 GB; paid licence key needed"
          },
          {
            "Platform": "Steam",
            "Where to get it": "[Store page](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/) (Early Access since 15 November 2026; $9.99 in the US store)"
          },
          {
            "Platform": "Itch.io",
            "Where to get it": "[Itch.io page](https://daf1.itch.io/asiden) (linked from the site; not opened here)"
          },
          {
            "Platform": "Other systems",
            "Where to get it": "No Windows 10, Mac, Linux or phone version (per the site)"
          },
          {
            "Platform": "Minimum PC",
            "Where to get it": "16 GB RAM, NVIDIA GPU with 8 GB VRAM, 25 GB free"
          },
          {
            "Platform": "Recommended PC",
            "Where to get it": "32 GB RAM, NVIDIA GPU with 16 GB VRAM, 40 GB free"
          },
          {
            "Platform": "Website",
            "Where to get it": "[asiden.ai](https://asiden.ai)"
          },
          {
            "Platform": "Privacy policy",
            "Where to get it": "[Privacy Notice](https://asiden.ai/privacy/) (updated 3 December 2026)"
          }
        ],
        "note": "Version reviewed: 0.34.12, released on 3 December 2026, the newest changelog entry, so no stale warning applies. Setup needs an internet connection; the published GPU requirement is NVIDIA, and the site says the app checks your hardware on first run. Steam edition: per its page, the base app includes the smaller Gemma 4 E2B model, and an optional free Enhanced Model Pack (Gemma 4 E4B) adds about 6.1 GB of model files downloaded through Steam."
      },
      "pricing": {
        "id": "pricing",
        "title": "Pricing",
        "content": [
          "**The app costs $10 once during early access: a purchase, not a subscription or trial, with unlimited local conversations afterwards.** The site calls this the early-access price and says it may change, while what you have already bought stays bought.",
          "Plus ($15 per month, 4,000 Sparks per paid month) and Premium ($30 per month, 9,600 Sparks) are optional and add managed cloud chat, voice, vision and video. Sparks pay for those cloud features; local use does not spend them. Paid cloud plans are capped at 100 subscribers during early access, and the site lists prices in US dollars only.",
          "The Steam edition costs $9.99 in the US store and covers the local app. Its cloud features use prepaid Sparks bought through Steam Wallet, with no subscription, automatic renewal or automatic top-up, according to the Steam page; the Steam page lists a separate Early Access allowance of 30,000 characters per month for ElevenLabs cloud voices. The maker’s website terms (version 2.12) say website cloud plans cannot be connected to the Steam edition, while the Steam-hosted end-user licence agreement (version 2.9) says an existing eligible plan can be, so check before buying. An Itch.io purchase already covers the local app."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Listed by the Developer",
        "content": [
          "**Everything below comes from asiden.ai and its changelog; none of it was tested.**"
        ],
        "items": [
          "**Characters.** 3D models, Live2D looks for Lily and Sasha (version 0.32.0, 17 October 2026) and imported VRM models; appearance, personality and memories are separate settings.",
          "**Memory.** Distilled memories saved on your drive that you can inspect, correct, add to and reset per companion; the site warns that recall is not guaranteed to be correct.",
          "**Screen awareness.** Optional: snip a region or switch on ongoing vision in Settings. The site mentions game recognition and downloadable game wiki packs, with coverage varying by game.",
          "**Proactive chat.** Proactive Chattiness runs from Reserved to Non-stop, and Pause stops the companion listening, watching and replying.",
          "**Voice.** Push-to-talk or hands-free microphone input; cloud studio voices are limited to 30,000 characters per account each calendar month, and local voices remain available."
        ],
        "note": "The installed build is the final authority on what works."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy Policy and Data Flow",
        "content": [
          "**The privacy notice (last updated 3 December 2026) says Asiden is local by default: local chat, memory and screen context stay on your PC, and information leaves it only when you choose a networked feature such as activation, purchase, cloud chat, cloud voice or cloud vision.**",
          "Managed cloud requests go through the maker's proxy, hosted on Microsoft Azure in the UK, to Venice AI or OpenRouter and a downstream model provider; cloud speech goes to ElevenLabs. The notice says the proxy is designed not to save prompt or reply content and that conversation content is not used to train the maker's own models, but also that this is not end-to-end encryption and that providers apply their own retention. A cloud request can include relevant saved memories and, if you enabled it, a selected screenshot. Local screen vision is off until you enable it, and cloud vision is off by default. The Steam edition differs in one respect: according to the privacy notice (updated 3 December 2026), it connects its Spark wallet at launch, including when local chat is selected, using your Steam ID, proof that you own the app, a short-lived authentication ticket and an installation identifier, which the maker’s service verifies with Steam. For Spark purchases, Steam receives your connection’s IP address for purchase checks. The Steam page says no separate Asiden account is needed for local use."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Asiden is closed source, so none of this can be checked in code, and PromptQuorum has not inspected network traffic. Companion chats can be personal: read what a cloud request can contain in the notice before switching cloud features on."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Windows 11 gamers and desktop users with an NVIDIA GPU of 8 GB VRAM or more** who want a character that comments on what they play or work on.",
          "**People who want local-first chat and memory** without a per-message fee and accept early-access software.",
          "**Users with weaker hardware who are comfortable with cloud AI** and would use Plus or Premium instead of the local model."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Hands-on behavior.** Answer quality, voice quality, speed, VRAM use, offline operation and the effect on games were not tested.",
          "**Privacy in practice.** The statements come from the maker's notice and site; no network traffic was inspected and no independent audit was found.",
          "**AMD and Intel graphics.** The published requirement is an NVIDIA GPU; the site says only that the app measures your hardware on first run.",
          "**Itch.io listing.** It is linked from the site, but the page sat behind a bot check and was not read.",
          "**Steam edition.** The store page and the Steam licence agreement were read, but the Steam build was not installed; the prices of Spark packs, the Steam build number and Steam news posts were not found on the pages read, and the Steam page lists English only while the website mentions 12 app languages.",
          "**Source and signing.** The app is closed source with no public repository; the installer is described as signed with a published checksum, but neither was verified here.",
          "**Safety features.** The safety page describes on-device crisis checks and a fixed response; how well they work was not tested, and the app is not a therapist or an emergency service."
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
            "App": "[Backyard AI (shut down)](/power-local-llm/backyard-ai-review-local-roleplay)",
            "Platforms": "Windows, macOS",
            "Price / license": "Freemium / Closed source",
            "Key difference": "Local character chat and roleplay desktop client"
          },
          {
            "App": "[RisuAI](/power-local-llm/risuai-review)",
            "Platforms": "Web, Windows, macOS, Linux",
            "Price / license": "Free / GPL 3.0",
            "Key difference": "Open-source roleplay chat frontend"
          },
          {
            "App": "[Castmates](/power-local-llm/castmates-review)",
            "Platforms": "iOS",
            "Price / license": "Freemium / Closed source",
            "Key difference": "Offline character chat on the iPhone"
          }
        ],
        "note": "Competitor details change often; confirm each app's current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use Asiden without a subscription?",
            "a": "Yes. The subscriptions only unlock managed cloud features, and the maker says cancelling leaves the app, local mode and your memories on your PC. Relevant memories may already have been included in past cloud requests."
          },
          {
            "q": "Is Asiden on Steam?",
            "a": "Yes. The Steam edition has been in Early Access since 15 November 2026 at $9.99 in the US store. According to its store page, it covers the local app, uses prepaid Sparks bought through Steam Wallet for optional cloud features, and needs no separate Asiden account for local use. The Steam page lists Asiden Labs LTD as the developer and Windows 11 as the only platform."
          },
          {
            "q": "Is Asiden suitable for children?",
            "a": "No. The maker says it is for adults aged 18 or over and relies on self-certification, not age verification."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Asiden is a young, frequently updated Windows 11 companion whose pitch is local chat and memory for a one-off price, with paid cloud AI as an option. Its limits are early-access status, a solo developer, closed source, an NVIDIA-only local mode, a very large download, and privacy and safety statements that come from the maker. It suits NVIDIA-equipped Windows users who want to try a persistent companion; anyone who needs open source or other platforms should compare [RisuAI](/power-local-llm/risuai-review) or [Backyard AI (shut down)](/power-local-llm/backyard-ai-review-local-roleplay)."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Asiden website](https://asiden.ai) — product description, download block, requirements and changelog, checked 7 December 2026.",
          "[Asiden pricing](https://asiden.ai/pricing/) — app price, Plus and Premium plans, Sparks and early-access limits; updated 30 November 2026.",
          "[Asiden system requirements](https://asiden.ai/system-requirements/) — minimum and recommended PC and the first-run download; updated 18 November 2026.",
          "[Asiden Privacy Notice](https://asiden.ai/privacy/) — local and cloud data flow, providers and retention; last updated 3 December 2026.",
          "[Asiden Safety and Crisis Protocol](https://asiden.ai/safety/) — adult-only use and crisis handling; version 1.0, 1 August 2026.",
          "[Asiden Terms of Use](https://asiden.ai/terms/) — licence terms, version 2.12, 8 November 2026.",
          "[Asiden on Steam](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/) — store page for the Early Access edition, checked 7 December 2026.",
          "[Asiden Steam end-user licence agreement](https://store.steampowered.com/eula/5130370_eula_0) — licence terms for the Steam edition, version 2.9, 5 September 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Backyard AI Review (shut down)](/power-local-llm/backyard-ai-review-local-roleplay) — service shut down; the review explains what happened.",
          "[RisuAI Review](/power-local-llm/risuai-review) — an open-source roleplay chat frontend.",
          "[Castmates Review](/power-local-llm/castmates-review) — an offline AI character chat app for the iPhone.",
          "[SillyTavern vs Agnai vs RisuAI](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — a comparison of local roleplay frontends."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Asiden Review: Windows 11 AI Desktop Companion With Local and Optional Cloud AI",
      "description": "Asiden review: a closed-source Windows 11 AI companion for NVIDIA GPUs. What runs locally, what the optional cloud plans send off the PC, what it costs and what is unverified.",
      "url": "https://www.promptquorum.com/power-local-llm/asiden-review",
      "inLanguage": "en",
      "datePublished": "2026-10-24",
      "dateModified": "2026-12-07",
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
        "audienceType": "Windows 11 users evaluating a local AI desktop companion"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Asiden"
        },
        {
          "@type": "Thing",
          "name": "AI companion"
        },
        {
          "@type": "Thing",
          "name": "Windows 11"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/asiden-review"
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
          "name": "Asiden Review",
          "item": "https://www.promptquorum.com/power-local-llm/asiden-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-07",
    "next_refresh_due": "2027-04-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/asiden-review-hero-de.webp",
    "title": "Asiden-Rezension: KI-Desktop-Begleiter für Windows 11 mit lokaler und optionaler Cloud-KI",
    "seoTitle": "Asiden-Rezension: KI-Begleiter für Windows 11, lokal",
    "intro": "Asiden ist ein KI-Desktop-Begleiter für Windows 11 im Early Access von Asiden Labs Ltd, das sich auf seiner Website als Einzelentwickler beschreibt. Laut Hersteller laufen Chat, Gedächtnis, Stimme und Bildschirmverständnis lokal auf einer NVIDIA-GPU, optional mit kostenpflichtiger Cloud-KI. Diese Rezension gibt asiden.ai, die Seiten zu Preisen, Datenschutz und Sicherheit sowie das Änderungsprotokoll wieder, wie am 7. Dezember 2026 geprüft.",
    "metaDescription": "Asiden-Rezension: KI-Desktop-Begleiter für Windows 11 mit 3D- und Live2D-Figuren, lokalem Chat und Gedächtnis, optional Cloud-KI. Was ungeprüft bleibt.",
    "twitterDescription": "Asiden-Rezension: ein nicht quelloffener KI-Begleiter für Windows 11 mit NVIDIA-GPU. Was lokal läuft, was die optionalen Cloud-Tarife vom PC senden, was er kostet und was ungeprüft ist.",
    "audience": "Windows-11-Nutzer mit NVIDIA-GPU, die wissen möchten, was Asiden kostet, was auf dem PC bleibt, was die Cloud-Tarife hinzufügen und welche Angaben die Quellen stützen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Asiden Rezension",
    "targetKeywords": [
      "asiden test",
      "asiden ki begleiter",
      "ki desktop begleiter windows 11",
      "lokaler ki begleiter nvidia gpu",
      "ki begleiter mit bildschirmerkennung",
      "live2d ki begleiter windows",
      "asiden vs backyard ai"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Windows 11 PC"
    ],
    "leadAnswerBlock": "**Asiden ist eine nicht quelloffene Windows-11-Begleiter-App im Early Access mit 3D- und Live2D-Figuren, die laut Hersteller Chat und Gedächtnis standardmäßig auf Ihrem PC hält.** **Der lokale Modus braucht eine NVIDIA-GPU mit 8 GB VRAM, und die optionalen Cloud-Funktionen senden Daten vom PC weg.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Gespräche bei Asiden auf meinem PC?",
        "answer": "Laut Hersteller ja, im lokalen Modus: Gespräche, Erinnerungen und Bildschirmkontext bleiben auf dem PC, und eine Cloud-Route wird nur genutzt, wenn Sie sie einschalten. Hier wurde nichts getestet.",
        "bullets": [
          "Nur Windows 11 (64 Bit), als signierter Installer von [asiden.ai](https://asiden.ai) oder als Steam-Edition (Early Access seit dem 15. November 2026); keine Version für Mac, Linux, Smartphone oder Windows 10.",
          "Der lokale Modus braucht eine NVIDIA-GPU, 16 GB RAM und beim ersten Start einen Modell-Download von 4-19 GB.",
          "Die App ist ein Einmalkauf; die Cloud-Tarife Plus und Premium sind optionale Monatsabos."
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
        "label": "Was ist Asiden?",
        "anchor": "what-is-asiden"
      },
      {
        "label": "Wo Ihre Chats laufen",
        "anchor": "where-it-runs"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Preise",
        "anchor": "pricing"
      },
      {
        "label": "Vom Entwickler genannte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenschutzerklärung und Datenfluss",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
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
            "text": "Asiden ist ein nicht quelloffener Desktop-Begleiter für Windows 11, der eine 3D- oder Live2D-Figur zeigt, sich merkt, was Sie ihm erzählen, und auf Wunsch Ihren Bildschirm ansehen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie kaufen einen Lizenzschlüssel, installieren ein großes signiertes Windows-Programm, und es lädt ein lokales Sprachmodell passend zu Ihrer Grafikkarte herunter. Nach der Einrichtung können Chat, Gedächtnis, Sprache und Bildschirmverständnis offline laufen; kostenpflichtige Cloud-Tarife ergänzen gehostete Modelle."
          }
        ],
        "items": [
          "Hersteller: Asiden Labs Ltd, eine in England und Wales eingetragene Gesellschaft, auf der eigenen Website als Einzelentwickler beschrieben; das Produkt ist Early-Access-Software.",
          "Tempo: Das Änderungsprotokoll reicht von Version 0.24.0 am 7. September 2026 bis Version 0.34.12 am 3. Dezember 2026.",
          "Figuren: vier Haupt-Begleiter (Mei, Lily, Jae und Sasha), zehn weitere Persönlichkeitsvorlagen und ein Assistent für eigene Persönlichkeiten; Lily und Sasha gibt es auch als Live2D-Varianten.",
          "Steam: Laut Store-Seite ist die Steam-Edition seit dem 15. November 2026 im Early Access, für 9,99 $ im US-Store; sie deckt die lokale App ab, und Cloud-Funktionen nutzen vorausbezahlte Sparks, die über das Steam-Guthaben gekauft werden. Die Editionen von der Website und von Itch.io sind separate Käufe."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf asiden.ai und den verlinkten Rechtstexten sowie auf der Steam-Store-Seite (einschließlich der Steam-Endnutzerlizenzvereinbarung), geprüft am 7. Dezember 2026. Es gab keine praktische Nutzung, keine Netzwerkprüfung und keine Benchmarks; die Steam-Version wurde nicht installiert."
          }
        ]
      },
      "overview": {
        "id": "what-is-asiden",
        "title": "Was ist Asiden?",
        "content": [
          "**Asiden ist ein Desktop-Begleiter für Windows 11: eine benannte Figur, die auf Ihrem Desktop sitzt, per Text oder Stimme spricht, mit der Zeit Erinnerungen aufbaut und auf Wunsch Ihren Bildschirm ansehen kann.** Die Website stellt vier Haupt-Begleiter vor, Mei, Lily, Jae und Sasha, jeweils mit einer kurzen Persönlichkeitsskizze, dazu zehn weitere Persönlichkeitsvorlagen und einen Assistenten, mit dem Sie eine eigene schreiben.",
          "Hersteller ist Asiden Labs Ltd (Handelsregisternummer 17312549, eingetragen in England und Wales). Die App richtet sich an Erwachsene ab 18 Jahren; laut Sicherheitsseite gibt es eine Selbstauskunft zum Alter statt einer Altersprüfung, und die Nutzungsbedingungen untersagen explizite sexuelle Inhalte."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Wo Ihre Chats laufen",
        "content": [
          "**Standardmäßig läuft Asiden auf Ihrem PC: Laut Hersteller halten lokaler Chat, Gedächtnis, Sprache und Bildschirmverständnis Ihre Gespräche und den Bildschirmkontext auf dem Rechner, Cloud-Modelle sind optional.**"
        ],
        "items": [
          "**Lokales Modell.** Beim ersten Start misst die App Ihre GPU und empfiehlt ein Gemma-Modell für Chat und Bildschirmverständnis zugleich. Der Download umfasst etwa 4-19 GB, und für Aktivierung und Download ist eine Internetverbindung nötig.",
          "**Offline.** Nach Aktivierung und Einrichtung funktionieren laut Hersteller lokaler Chat, Erinnerungen, Stimme und Bildverständnis ohne Verbindung; Updates, Downloads und Websuchen brauchen weiterhin eine.",
          "**Lokale Stimme und Video.** Version 0.31.0 (9. Oktober 2026) brachte Pocket, 23 männliche und weibliche Stimmen, die lokal laufen; Version 0.26.0 brachte lokale Videoanalyse mit einem kompatiblen Gemma-Modell.",
          "**Cloud, optional.** Plus und Premium ergänzen gehosteten Chat, Stimme, Bildverständnis und Video, bezahlt mit Sparks; was diese Anfragen senden, steht im Abschnitt zum Datenschutz weiter unten."
        ],
        "note": "Laut Website hängt die Leistung von Ihrem PC und Ihrer Auslastung ab, und ein großes lokales Modell und ein anspruchsvolles Spiel teilen sich dieselbe Grafikkarte. Diese Rezension hat weder Geschwindigkeit noch VRAM-Verbrauch oder die Auswirkung auf Spiele getestet."
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "columns": [
          "Plattform",
          "Bezugsquelle"
        ],
        "rows": [
          {
            "Plattform": "Windows 11 (64 Bit)",
            "Bezugsquelle": "[Signierter Installer](https://asiden.ai/#download), 4,18 GB; kostenpflichtiger Lizenzschlüssel nötig"
          },
          {
            "Plattform": "Steam",
            "Bezugsquelle": "[Store-Seite](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=german) (Early Access seit dem 15. November 2026; 9,99 $ im US-Store)"
          },
          {
            "Plattform": "Itch.io",
            "Bezugsquelle": "[Itch.io-Seite](https://daf1.itch.io/asiden) (von der Website verlinkt; hier nicht geöffnet)"
          },
          {
            "Plattform": "Andere Systeme",
            "Bezugsquelle": "Keine Version für Windows 10, Mac, Linux oder Smartphone (laut Website)"
          },
          {
            "Plattform": "Mindest-PC",
            "Bezugsquelle": "16 GB RAM, NVIDIA-GPU mit 8 GB VRAM, 25 GB frei"
          },
          {
            "Plattform": "Empfohlener PC",
            "Bezugsquelle": "32 GB RAM, NVIDIA-GPU mit 16 GB VRAM, 40 GB frei"
          },
          {
            "Plattform": "Website",
            "Bezugsquelle": "[asiden.ai](https://asiden.ai)"
          },
          {
            "Plattform": "Datenschutzerklärung",
            "Bezugsquelle": "[Datenschutzhinweis](https://asiden.ai/privacy/) (Stand 3. Dezember 2026)"
          }
        ],
        "note": "Geprüfte Version: 0.34.12, veröffentlicht am 3. Dezember 2026, der neueste Eintrag im Änderungsprotokoll; es gilt also keine Warnung wegen fehlender Pflege. Die Einrichtung braucht eine Internetverbindung; die veröffentlichte GPU-Anforderung ist NVIDIA, und laut Website prüft die App beim ersten Start Ihre Hardware. Steam-Edition: Laut Steam-Seite enthält die Basis-App das kleinere Modell Gemma 4 E2B; ein optionaler, kostenloser Enhanced Model Pack (Gemma 4 E4B) lädt rund 6,1 GB zusätzliche Modelldateien über Steam herunter."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preise",
        "content": [
          "**Die App kostet im Early Access einmalig 10 $: ein Kauf, kein Abo und keine Testversion, danach mit unbegrenzten lokalen Gesprächen.** Die Website nennt das den Early-Access-Preis und weist darauf hin, dass er sich ändern kann, während bereits Gekauftes gekauft bleibt.",
          "Plus (15 $ pro Monat, 4.000 Sparks pro bezahltem Monat) und Premium (30 $ pro Monat, 9.600 Sparks) sind optional und ergänzen verwalteten Cloud-Chat, Stimme, Bildverständnis und Video. Sparks bezahlen diese Cloud-Funktionen; die lokale Nutzung verbraucht keine. Bezahlte Cloud-Tarife sind im Early Access auf 100 Abonnenten begrenzt, und die Website nennt Preise nur in US-Dollar.",
          "Die Steam-Edition kostet im US-Store 9,99 $ und deckt die lokale App ab. Ihre Cloud-Funktionen nutzen vorausbezahlte Sparks, die über das Steam-Guthaben gekauft werden, laut Steam-Seite ohne Abo, automatische Verlängerung oder automatisches Aufladen; die Steam-Seite nennt für ElevenLabs-Cloudstimmen ein separates Early-Access-Kontingent von 30.000 Zeichen pro Monat. Die Nutzungsbedingungen auf der Website des Herstellers (Version 2.12) besagen, dass sich Cloud-Tarife der Website nicht mit der Steam-Edition verbinden lassen, während die auf Steam gehostete Endnutzerlizenzvereinbarung (Version 2.9) sagt, dass ein bestehender berechtigter Tarif verbunden werden kann; prüfen Sie das daher vor dem Kauf. Ein Kauf auf Itch.io deckt die lokale App bereits ab."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Vom Entwickler genannte Funktionen",
        "content": [
          "**Alles Folgende stammt von asiden.ai und aus dem Änderungsprotokoll; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Figuren.** 3D-Modelle, Live2D-Varianten von Lily und Sasha (Version 0.32.0, 17. Oktober 2026) und importierte VRM-Modelle; Aussehen, Persönlichkeit und Erinnerungen sind getrennte Einstellungen.",
          "**Gedächtnis.** Verdichtete Erinnerungen auf Ihrer Festplatte, die Sie pro Begleiter einsehen, korrigieren, ergänzen und zurücksetzen können; die Website warnt, dass korrektes Erinnern nicht garantiert ist.",
          "**Bildschirmverständnis.** Optional: Bereich ausschneiden oder dauerhafte Bilderkennung in den Einstellungen einschalten. Die Website nennt Spielerkennung und ladbare Spiele-Wiki-Pakete, mit je nach Spiel unterschiedlicher Abdeckung.",
          "**Proaktiver Chat.** Die Gesprächigkeit reicht von „Reserviert“ bis „Nonstop“, und „Pause“ hält den Begleiter vom Zuhören, Zusehen und Antworten ab.",
          "**Stimme.** Mikrofoneingabe per Push-to-talk oder freihändig; Cloud-Studiostimmen sind auf 30.000 Zeichen pro Konto und Kalendermonat begrenzt, lokale Stimmen bleiben verfügbar."
        ],
        "note": "Maßgeblich dafür, was funktioniert, ist die installierte Version."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutzerklärung und Datenfluss",
        "content": [
          "**Laut Datenschutzhinweis (zuletzt aktualisiert am 3. Dezember 2026) arbeitet Asiden standardmäßig lokal: Lokaler Chat, Gedächtnis und Bildschirmkontext bleiben auf Ihrem PC, und Informationen verlassen ihn nur, wenn Sie eine Netzwerkfunktion wie Aktivierung, Kauf, Cloud-Chat, Cloud-Stimme oder Cloud-Bildverständnis wählen.**",
          "Verwaltete Cloud-Anfragen laufen über den Proxy des Herstellers, gehostet bei Microsoft Azure im Vereinigten Königreich, zu Venice AI oder OpenRouter und einem nachgelagerten Modellanbieter; Cloud-Sprache geht an ElevenLabs. Laut Hinweis ist der Proxy so gebaut, dass er Prompt- und Antwortinhalte nicht speichert, und Gesprächsinhalte werden nicht zum Training der eigenen Modelle des Herstellers genutzt; zugleich heißt es, dass dies keine Ende-zu-Ende-Verschlüsselung ist und die Anbieter eigene Aufbewahrungsregeln anwenden. Eine Cloud-Anfrage kann relevante gespeicherte Erinnerungen und, falls aktiviert, einen ausgewählten Screenshot enthalten. Lokales Bildverständnis ist aus, bis Sie es einschalten, und Cloud-Bildverständnis ist standardmäßig aus. Die Steam-Edition unterscheidet sich in einem Punkt: Laut Datenschutzhinweis (Stand 3. Dezember 2026) verbindet sie ihr Sparks-Guthaben beim Start automatisch, auch wenn der lokale Chat gewählt ist; dabei werden Ihre Steam-ID, der Nachweis, dass Sie die App besitzen, ein kurzlebiges Authentifizierungs-Ticket und eine Installationskennung genutzt, die der Dienst des Herstellers bei Steam prüft. Bei Käufen von Sparks erhält Steam die IP-Adresse Ihrer Verbindung zur Kaufprüfung. Laut Steam-Seite ist für die lokale Nutzung kein eigenes Asiden-Konto nötig."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Asiden ist nicht quelloffen, daher lässt sich nichts davon im Code prüfen, und PromptQuorum hat den Netzwerkverkehr nicht untersucht. Gespräche mit einem Begleiter können persönlich sein: Lesen Sie im Hinweis nach, was eine Cloud-Anfrage enthalten kann, bevor Sie Cloud-Funktionen einschalten."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Windows-11-Spieler und Desktop-Nutzer mit NVIDIA-GPU ab 8 GB VRAM**, die eine Figur möchten, die kommentiert, was sie spielen oder arbeiten.",
          "**Menschen, die Chat und Gedächtnis zuerst lokal wollen**, ohne Gebühr pro Nachricht, und Early-Access-Software akzeptieren.",
          "**Nutzer mit schwächerer Hardware, die mit Cloud-KI einverstanden sind** und Plus oder Premium statt des lokalen Modells nutzen würden."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Praktisches Verhalten.** Antwortqualität, Stimmqualität, Geschwindigkeit, VRAM-Verbrauch, Offline-Betrieb und die Auswirkung auf Spiele wurden nicht getestet.",
          "**Datenschutz in der Praxis.** Die Angaben stammen aus dem Hinweis und der Website des Herstellers; es wurde kein Netzwerkverkehr untersucht, und ein unabhängiges Audit wurde nicht gefunden.",
          "**AMD- und Intel-Grafik.** Veröffentlicht ist eine NVIDIA-GPU als Anforderung; die Website sagt nur, dass die App beim ersten Start Ihre Hardware misst.",
          "**Itch.io-Eintrag.** Er ist von der Website verlinkt, lag aber hinter einer Bot-Prüfung und wurde nicht gelesen.",
          "**Steam-Edition.** Die Store-Seite und die Steam-Lizenzvereinbarung wurden gelesen, die Steam-Version aber nicht installiert; Preise der Sparks-Pakete, die Steam-Build-Nummer und Steam-Neuigkeiten fanden sich auf den gelesenen Seiten nicht, und die Steam-Seite nennt nur Englisch, während die Website 12 App-Sprachen erwähnt.",
          "**Quellcode und Signatur.** Die App ist nicht quelloffen und hat kein öffentliches Repository; der Installer wird als signiert mit veröffentlichter Prüfsumme beschrieben, beides wurde hier nicht überprüft.",
          "**Sicherheitsfunktionen.** Die Sicherheitsseite beschreibt Krisenprüfungen auf dem Gerät und eine feste Antwort; wie gut sie funktionieren, wurde nicht getestet, und die App ist weder Therapeut noch Notdienst."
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
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Backyard AI (eingestellt)](/de/power-local-llm/backyard-ai-review-local-roleplay)",
            "Plattformen": "Windows, macOS",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Wesentlicher Unterschied": "Lokaler Desktop-Client für Charakter-Chat und Rollenspiel"
          },
          {
            "App": "[RisuAI](/de/power-local-llm/risuai-review)",
            "Plattformen": "Web, Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / GPL 3.0",
            "Wesentlicher Unterschied": "Quelloffene Chat-Oberfläche für Rollenspiel"
          },
          {
            "App": "[Castmates](/de/power-local-llm/castmates-review)",
            "Plattformen": "iOS",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Wesentlicher Unterschied": "Offline-Charakterchat auf dem iPhone"
          }
        ],
        "note": "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App im jeweiligen Eintrag."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann ich Asiden ohne Abo nutzen?",
            "a": "Ja. Die Abos schalten nur verwaltete Cloud-Funktionen frei, und laut Hersteller bleiben nach einer Kündigung die App, der lokale Modus und Ihre Erinnerungen auf Ihrem PC. Relevante Erinnerungen können bereits in frühere Cloud-Anfragen eingeflossen sein."
          },
          {
            "q": "Gibt es Asiden auf Steam?",
            "a": "Ja. Die Steam-Edition ist seit dem 15. November 2026 im Early Access, für 9,99 $ im US-Store. Laut Store-Seite deckt sie die lokale App ab, nutzt für optionale Cloud-Funktionen vorausbezahlte Sparks aus dem Steam-Guthaben und braucht für die lokale Nutzung kein eigenes Asiden-Konto. Die Steam-Seite nennt Asiden Labs LTD als Entwickler und Windows 11 als einzige Plattform."
          },
          {
            "q": "Ist Asiden für Kinder geeignet?",
            "a": "Nein. Laut Hersteller ist die App für Erwachsene ab 18 Jahren gedacht und verlässt sich auf eine Selbstauskunft statt auf eine Altersprüfung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Asiden ist ein junger, häufig aktualisierter Windows-11-Begleiter, dessen Versprechen lokaler Chat und Gedächtnis zum Einmalpreis sind, mit kostenpflichtiger Cloud-KI als Option. Grenzen sind der Early-Access-Status, ein Einzelentwickler, nicht quelloffener Code, ein nur auf NVIDIA verfügbarer lokaler Modus, ein sehr großer Download sowie Datenschutz- und Sicherheitsangaben, die vom Hersteller stammen. Die App eignet sich für Windows-Nutzer mit NVIDIA-Hardware, die einen dauerhaften Begleiter ausprobieren möchten; wer Open Source oder andere Plattformen braucht, sollte [RisuAI](/de/power-local-llm/risuai-review) oder [Backyard AI (eingestellt)](/de/power-local-llm/backyard-ai-review-local-roleplay) vergleichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Asiden-Website](https://asiden.ai) — Produktbeschreibung, Download-Bereich, Anforderungen und Änderungsprotokoll, geprüft am 7. Dezember 2026.",
          "[Asiden-Preise](https://asiden.ai/pricing/) — App-Preis, Tarife Plus und Premium, Sparks und Early-Access-Grenzen; Stand 30. November 2026.",
          "[Systemanforderungen von Asiden](https://asiden.ai/system-requirements/) — Mindest- und empfohlener PC sowie der Download beim ersten Start; Stand 18. November 2026.",
          "[Datenschutzhinweis von Asiden](https://asiden.ai/privacy/) — lokaler und Cloud-Datenfluss, Anbieter und Aufbewahrung; zuletzt aktualisiert am 3. Dezember 2026.",
          "[Sicherheits- und Krisenprotokoll von Asiden](https://asiden.ai/safety/) — Nutzung nur durch Erwachsene und Umgang mit Krisen; Version 1.0, 1. August 2026.",
          "[Nutzungsbedingungen von Asiden](https://asiden.ai/terms/) — Lizenzbedingungen, Version 2.12, 8. November 2026.",
          "[Asiden auf Steam](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=german) — Store-Seite der Early-Access-Edition, geprüft am 7. Dezember 2026.",
          "[Steam-Endnutzerlizenzvereinbarung für Asiden](https://store.steampowered.com/eula/5130370_eula_0) — Lizenzbedingungen der Steam-Edition, Version 2.9, 5. September 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Backyard-AI-Rezension (eingestellt)](/de/power-local-llm/backyard-ai-review-local-roleplay) — Dienst eingestellt; die Rezension erklärt, was passiert ist.",
          "[RisuAI-Rezension](/de/power-local-llm/risuai-review) — eine quelloffene Chat-Oberfläche für Rollenspiel.",
          "[Castmates-Rezension](/de/power-local-llm/castmates-review) — eine Offline-KI-Chat-App mit Charakteren für das iPhone.",
          "[SillyTavern vs Agnai vs RisuAI](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — ein Vergleich lokaler Rollenspiel-Oberflächen."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-07",
    "next_refresh_due": "2027-04-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/asiden-review-hero-es.webp",
    "title": "Reseña de Asiden: compañero de escritorio con IA para Windows 11, local y con IA en la nube opcional",
    "seoTitle": "Reseña de Asiden: compañero IA de Windows 11, local",
    "intro": "Asiden es un compañero de escritorio con IA en acceso anticipado para Windows 11, de Asiden Labs Ltd, que su sitio describe como un desarrollador en solitario. Según el creador, el chat, la memoria, la voz y la visión de pantalla funcionan en local con una GPU NVIDIA, con IA en la nube de pago opcional. Esta reseña refleja asiden.ai, sus páginas de precios, privacidad y seguridad y su registro de cambios, tal como se comprobó el 7 de diciembre de 2026.",
    "metaDescription": "Reseña de Asiden: compañero de escritorio con IA para Windows 11, con personajes 3D y Live2D, chat y memoria locales e IA en la nube opcional.",
    "twitterDescription": "Reseña de Asiden: un compañero con IA para Windows 11 de código cerrado y GPU NVIDIA. Qué funciona en local, qué envían fuera del PC los planes en la nube, cuánto cuesta y qué no se verificó.",
    "audience": "Usuarios de Windows 11 con GPU NVIDIA que quieren saber cuánto cuesta Asiden, qué se queda en el PC, qué añaden los planes en la nube y qué afirmaciones respaldan las fuentes.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de Asiden",
    "targetKeywords": [
      "reseña asiden",
      "asiden compañero ia",
      "compañero de escritorio ia windows 11",
      "compañero ia local gpu nvidia",
      "compañero ia con visión de pantalla",
      "compañero ia live2d windows",
      "asiden vs backyard ai"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Windows 11 PC"
    ],
    "leadAnswerBlock": "**Asiden es una app de compañero para Windows 11, de código cerrado y en acceso anticipado, con personajes 3D y Live2D que, según su creador, mantiene el chat y la memoria en tu PC de forma predeterminada.** **El modo local necesita una GPU NVIDIA con 8 GB de VRAM, y las funciones opcionales en la nube envían datos fuera del PC.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Asiden mantiene mis conversaciones en mi PC?",
        "answer": "Según el creador, sí en modo local: las conversaciones, los recuerdos y el contexto de pantalla se quedan en el PC, y solo se usa una ruta en la nube si la activas. Aquí no se probó nada.",
        "bullets": [
          "Solo Windows 11 de 64 bits, con un instalador firmado de [asiden.ai](https://asiden.ai) o como edición de Steam (acceso anticipado desde el 15 de noviembre de 2026); no hay versión para Mac, Linux, móvil ni Windows 10.",
          "El modo local necesita una GPU NVIDIA, 16 GB de RAM y la descarga de un modelo de 4-19 GB en el primer inicio.",
          "La app se compra una sola vez; los planes en la nube Plus y Premium son suscripciones mensuales opcionales."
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
        "label": "¿Qué es Asiden?",
        "anchor": "what-is-asiden"
      },
      {
        "label": "Dónde se ejecutan tus chats",
        "anchor": "where-it-runs"
      },
      {
        "label": "Cómo obtenerla",
        "anchor": "get-it"
      },
      {
        "label": "Precios",
        "anchor": "pricing"
      },
      {
        "label": "Funciones indicadas por el desarrollador",
        "anchor": "key-features"
      },
      {
        "label": "Política de privacidad y flujo de datos",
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
            "text": "Asiden es un compañero de escritorio para Windows 11 de código cerrado que muestra un personaje 3D o Live2D, recuerda lo que le cuentas y puede mirar tu pantalla cuando lo permites."
          },
          {
            "type": "plain-terms",
            "text": "Compras una clave de licencia, instalas un programa grande y firmado para Windows, y descarga un modelo de lenguaje local adecuado para tu tarjeta gráfica. Tras la configuración, el chat, la memoria, la voz y la visión de pantalla pueden funcionar sin conexión; los planes de pago en la nube añaden modelos alojados."
          }
        ],
        "items": [
          "Creador: Asiden Labs Ltd, una empresa registrada en Inglaterra y Gales que su propio sitio describe como desarrollador en solitario; el producto es software en acceso anticipado.",
          "Ritmo: el registro de cambios va de la versión 0.24.0 del 7 de septiembre de 2026 a la versión 0.34.12 del 3 de diciembre de 2026.",
          "Personajes: cuatro compañeros principales (Mei, Lily, Jae y Sasha), diez perfiles de personalidad más y un asistente de personalidad propia; Lily y Sasha tienen también versión Live2D.",
          "Steam: según su página de tienda, la edición de Steam está en acceso anticipado desde el 15 de noviembre de 2026, a 9,99 $ en la tienda de EE. UU.; cubre la app local, y las funciones en la nube usan Sparks prepago comprados con la cartera de Steam. Las ediciones del sitio web y de Itch.io son compras aparte."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en asiden.ai y sus páginas legales enlazadas, y en la página de tienda de Steam (incluido el acuerdo de licencia de usuario final de Steam), consultadas el 7 de diciembre de 2026. No implicó uso práctico, inspección de red ni pruebas de rendimiento, y la versión de Steam no se instaló."
          }
        ]
      },
      "overview": {
        "id": "what-is-asiden",
        "title": "¿Qué es Asiden?",
        "content": [
          "**Asiden es un compañero de escritorio para Windows 11: un personaje con nombre que se queda en tu escritorio, habla por texto o por voz, crea recuerdos con el tiempo y puede mirar tu pantalla cuando tú lo decides.** El sitio presenta cuatro compañeros principales, Mei, Lily, Jae y Sasha, cada uno con una breve descripción de su personalidad, además de diez perfiles más y un asistente para escribir el tuyo.",
          "El creador es Asiden Labs Ltd (número de empresa 17312549, registrada en Inglaterra y Gales). La app es para adultos de 18 años o más; la página de seguridad dice que usa autodeclaración de edad, no verificación, y las condiciones prohíben el contenido sexual explícito."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Dónde se ejecutan tus chats",
        "content": [
          "**De forma predeterminada Asiden funciona en tu PC: el creador afirma que el chat, la memoria, la voz y la visión de pantalla locales mantienen tus conversaciones y el contexto de pantalla en el equipo, y que los modelos en la nube son opcionales.**"
        ],
        "items": [
          "**Modelo local.** En el primer inicio la app mide tu GPU y recomienda un modelo Gemma para el chat y la visión de pantalla. La descarga ronda los 4-19 GB, y tanto la activación como esa descarga necesitan conexión a internet.",
          "**Sin conexión.** Tras la activación y la configuración, el creador dice que el chat, los recuerdos, la voz y la visión locales siguen funcionando sin conexión; las actualizaciones, las descargas y las búsquedas web siguen necesitándola.",
          "**Voz y vídeo locales.** La versión 0.31.0 (9 de octubre de 2026) añadió Pocket, 23 voces masculinas y femeninas que se ejecutan en local; la versión 0.26.0 añadió análisis de vídeo local con un modelo Gemma compatible.",
          "**Nube, opcional.** Plus y Premium añaden chat, voz, visión y vídeo alojados, que se pagan con Sparks; lo que envían esas solicitudes se explica en la sección de privacidad más abajo."
        ],
        "note": "Según el sitio, el rendimiento depende de tu PC y de tu carga de trabajo, y un modelo local grande y un juego exigente compiten por la misma tarjeta gráfica. Esta reseña no midió la velocidad, el uso de VRAM ni el efecto en los juegos."
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerla",
        "columns": [
          "Plataforma",
          "Dónde obtenerla"
        ],
        "rows": [
          {
            "Plataforma": "Windows 11 (64 bits)",
            "Dónde obtenerla": "[Instalador firmado](https://asiden.ai/#download), 4,18 GB; requiere clave de licencia de pago"
          },
          {
            "Plataforma": "Steam",
            "Dónde obtenerla": "[Página de tienda](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=spanish) (acceso anticipado desde el 15 de noviembre de 2026; 9,99 $ en la tienda de EE. UU.)"
          },
          {
            "Plataforma": "Itch.io",
            "Dónde obtenerla": "[Página de Itch.io](https://daf1.itch.io/asiden) (enlazada desde el sitio; no abierta aquí)"
          },
          {
            "Plataforma": "Otros sistemas",
            "Dónde obtenerla": "Sin versión para Windows 10, Mac, Linux ni móvil (según el sitio)"
          },
          {
            "Plataforma": "PC mínimo",
            "Dónde obtenerla": "16 GB de RAM, GPU NVIDIA con 8 GB de VRAM, 25 GB libres"
          },
          {
            "Plataforma": "PC recomendado",
            "Dónde obtenerla": "32 GB de RAM, GPU NVIDIA con 16 GB de VRAM, 40 GB libres"
          },
          {
            "Plataforma": "Sitio web",
            "Dónde obtenerla": "[asiden.ai](https://asiden.ai)"
          },
          {
            "Plataforma": "Política de privacidad",
            "Dónde obtenerla": "[Aviso de privacidad](https://asiden.ai/privacy/) (actualizado el 3 de diciembre de 2026)"
          }
        ],
        "note": "Versión revisada: 0.34.12, publicada el 3 de diciembre de 2026, la entrada más reciente del registro de cambios, así que no se aplica ninguna advertencia de abandono. La configuración necesita conexión a internet; el requisito de GPU publicado es NVIDIA, y el sitio dice que la app comprueba tu hardware en el primer inicio. Edición de Steam: según su página, la app base incluye el modelo más pequeño Gemma 4 E2B, y un paquete opcional gratuito, el Enhanced Model Pack (Gemma 4 E4B), añade unos 6,1 GB de archivos de modelo descargados a través de Steam."
      },
      "pricing": {
        "id": "pricing",
        "title": "Precios",
        "content": [
          "**La app cuesta 10 $ una sola vez durante el acceso anticipado: una compra, no una suscripción ni una prueba, con conversaciones locales ilimitadas después.** El sitio lo llama precio de acceso anticipado y dice que puede cambiar, mientras que lo que ya compraste sigue siendo tuyo.",
          "Plus (15 $ al mes, 4000 Sparks por mes pagado) y Premium (30 $ al mes, 9600 Sparks) son opcionales y añaden chat, voz, visión y vídeo gestionados en la nube. Los Sparks pagan esas funciones en la nube; el uso local no los gasta. Los planes de pago en la nube están limitados a 100 suscriptores durante el acceso anticipado, y el sitio indica los precios solo en dólares estadounidenses.",
          "La edición de Steam cuesta 9,99 $ en la tienda de EE. UU. y cubre la app local. Sus funciones en la nube usan Sparks prepago comprados con la cartera de Steam, según la página de Steam, sin suscripción, renovación automática ni recarga automática; la página de Steam indica, para las voces en la nube de ElevenLabs, una cuota aparte de acceso anticipado de 30 000 caracteres al mes. Los términos del sitio web del fabricante (versión 2.12) dicen que los planes en la nube del sitio no se pueden conectar a la edición de Steam, mientras que el acuerdo de licencia alojado en Steam (versión 2.9) dice que un plan existente que cumpla los requisitos sí se puede conectar; compruébalo antes de comprar. Una compra en Itch.io ya cubre la app local."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones indicadas por el desarrollador",
        "content": [
          "**Todo lo siguiente procede de asiden.ai y de su registro de cambios; nada se probó.**"
        ],
        "items": [
          "**Personajes.** Modelos 3D, versiones Live2D de Lily y Sasha (versión 0.32.0, 17 de octubre de 2026) y modelos VRM importados; el aspecto, la personalidad y los recuerdos son ajustes independientes.",
          "**Memoria.** Recuerdos resumidos guardados en tu disco, que puedes revisar, corregir, ampliar y restablecer por compañero; el sitio avisa de que no se garantiza que el recuerdo sea correcto.",
          "**Visión de pantalla.** Opcional: recorta una zona o activa la visión continua en Ajustes. El sitio menciona el reconocimiento de juegos y paquetes descargables de wikis de juegos, con una cobertura que varía según el juego.",
          "**Chat proactivo.** La locuacidad va de «Reservado» a «Sin parar», y «Pausa» impide que el compañero escuche, mire y responda.",
          "**Voz.** Entrada de micrófono con pulsar para hablar o manos libres; las voces de estudio en la nube se limitan a 30 000 caracteres por cuenta y mes natural, y las voces locales siguen disponibles."
        ],
        "note": "La versión instalada es la que decide qué funciona."
      },
      "privacy": {
        "id": "privacy",
        "title": "Política de privacidad y flujo de datos",
        "content": [
          "**El aviso de privacidad (actualizado por última vez el 3 de diciembre de 2026) dice que Asiden es local de forma predeterminada: el chat, la memoria y el contexto de pantalla locales se quedan en tu PC, y la información solo sale de él cuando eliges una función de red como la activación, la compra, el chat en la nube, la voz en la nube o la visión en la nube.**",
          "Las solicitudes gestionadas en la nube pasan por el proxy del creador, alojado en Microsoft Azure en el Reino Unido, hacia Venice AI u OpenRouter y un proveedor de modelos posterior; la voz en la nube va a ElevenLabs. Según el aviso, el proxy está diseñado para no guardar el contenido de los prompts ni de las respuestas y el contenido de las conversaciones no se usa para entrenar los modelos propios del creador, pero también dice que no es cifrado de extremo a extremo y que los proveedores aplican su propia retención. Una solicitud en la nube puede incluir recuerdos guardados relevantes y, si lo activaste, una captura de pantalla seleccionada. La visión de pantalla local está desactivada hasta que la actives, y la visión en la nube está desactivada de forma predeterminada. La edición de Steam difiere en un punto: según el aviso de privacidad (actualizado el 3 de diciembre de 2026), conecta su cartera de Sparks al iniciarse, incluso cuando se elige el chat local, usando tu ID de Steam, la comprobación de que posees la app, un ticket de autenticación de corta duración y un identificador de instalación, que el servicio del fabricante verifica con Steam. En las compras de Sparks, Steam recibe la dirección IP de tu conexión para comprobar la compra. Según la página de Steam, no hace falta una cuenta de Asiden aparte para el uso local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Asiden es de código cerrado, así que nada de esto se puede comprobar en el código, y PromptQuorum no inspeccionó el tráfico de red. Las conversaciones con un compañero pueden ser personales: lee en el aviso qué puede contener una solicitud en la nube antes de activar las funciones en la nube."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Jugadores y usuarios de escritorio con Windows 11 y una GPU NVIDIA de 8 GB de VRAM o más** que quieren un personaje que comente lo que juegan o en lo que trabajan.",
          "**Personas que quieren un chat y una memoria locales primero**, sin cuota por mensaje, y aceptan software en acceso anticipado.",
          "**Usuarios con hardware más modesto que aceptan la IA en la nube** y usarían Plus o Premium en lugar del modelo local."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Comportamiento en la práctica.** No se probaron la calidad de las respuestas ni de la voz, la velocidad, el uso de VRAM, el funcionamiento sin conexión ni el efecto en los juegos.",
          "**Privacidad en la práctica.** Las afirmaciones proceden del aviso y del sitio del creador; no se inspeccionó el tráfico de red y no se encontró ninguna auditoría independiente.",
          "**Gráficos AMD e Intel.** El requisito publicado es una GPU NVIDIA; el sitio solo dice que la app mide tu hardware en el primer inicio.",
          "**Ficha de Itch.io.** Está enlazada desde el sitio, pero la página estaba tras una verificación anti-bots y no se leyó.",
          "**Edición de Steam.** Se leyeron la página de tienda y el acuerdo de licencia de Steam, pero no se instaló la versión de Steam; en las páginas leídas no aparecían los precios de los paquetes de Sparks, el número de compilación de Steam ni las noticias de Steam, y la página de Steam solo indica inglés, mientras que el sitio web menciona 12 idiomas de la app.",
          "**Código fuente y firma.** La app es de código cerrado y sin repositorio público; el instalador se describe como firmado y con suma de comprobación publicada, pero no se verificó ninguna de las dos cosas.",
          "**Funciones de seguridad.** La página de seguridad describe comprobaciones de crisis en el dispositivo y una respuesta fija; no se probó su eficacia, y la app no es un terapeuta ni un servicio de emergencias."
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
            "App": "[Backyard AI (cerrado)](/es/power-local-llm/backyard-ai-review-local-roleplay)",
            "Plataformas": "Windows, macOS",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "Cliente de escritorio local para chat de personajes y rol"
          },
          {
            "App": "[RisuAI](/es/power-local-llm/risuai-review)",
            "Plataformas": "Web, Windows, macOS, Linux",
            "Precio / licencia": "Gratis / GPL 3.0",
            "Diferencia clave": "Interfaz de chat de rol de código abierto"
          },
          {
            "App": "[Castmates](/es/power-local-llm/castmates-review)",
            "Plataformas": "iOS",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "Chat de personajes sin conexión en iPhone"
          }
        ],
        "note": "Los datos de los competidores cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar Asiden sin suscripción?",
            "a": "Sí. Las suscripciones solo desbloquean funciones gestionadas en la nube, y según el creador, cancelar deja en tu PC la app, el modo local y tus recuerdos. Es posible que recuerdos relevantes ya se hayan incluido en solicitudes anteriores a la nube."
          },
          {
            "q": "¿Está Asiden en Steam?",
            "a": "Sí. La edición de Steam está en acceso anticipado desde el 15 de noviembre de 2026, a 9,99 $ en la tienda de EE. UU. Según su página de tienda, cubre la app local, usa Sparks prepago comprados con la cartera de Steam para las funciones opcionales en la nube y no requiere una cuenta de Asiden aparte para el uso local. La página de Steam indica a Asiden Labs LTD como desarrollador y Windows 11 como única plataforma."
          },
          {
            "q": "¿Es Asiden adecuado para niños?",
            "a": "No. Según el creador, la app es para adultos de 18 años o más y se basa en la autodeclaración, no en la verificación de edad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Asiden es un compañero joven y actualizado con frecuencia para Windows 11, cuya propuesta es chat y memoria locales por un pago único, con IA en la nube de pago como opción. Sus límites son el acceso anticipado, un desarrollador en solitario, el código cerrado, un modo local solo con NVIDIA, una descarga muy grande y unas afirmaciones de privacidad y seguridad que proceden del creador. Encaja con usuarios de Windows con hardware NVIDIA que quieran probar un compañero persistente; quien necesite código abierto u otras plataformas debería comparar [RisuAI](/es/power-local-llm/risuai-review) o [Backyard AI (cerrado)](/es/power-local-llm/backyard-ai-review-local-roleplay)."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Asiden](https://asiden.ai) — descripción del producto, zona de descarga, requisitos y registro de cambios, consultados el 7 de diciembre de 2026.",
          "[Precios de Asiden](https://asiden.ai/pricing/) — precio de la app, planes Plus y Premium, Sparks y límites del acceso anticipado; actualizado el 30 de noviembre de 2026.",
          "[Requisitos del sistema de Asiden](https://asiden.ai/system-requirements/) — PC mínimo y recomendado y descarga del primer inicio; actualizado el 18 de noviembre de 2026.",
          "[Aviso de privacidad de Asiden](https://asiden.ai/privacy/) — flujo de datos local y en la nube, proveedores y retención; actualizado por última vez el 3 de diciembre de 2026.",
          "[Protocolo de seguridad y crisis de Asiden](https://asiden.ai/safety/) — uso solo para adultos y gestión de crisis; versión 1.0, 1 de agosto de 2026.",
          "[Condiciones de uso de Asiden](https://asiden.ai/terms/) — condiciones de licencia, versión 2.12, 8 de noviembre de 2026.",
          "[Asiden en Steam](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=spanish) — página de tienda de la edición en acceso anticipado, consultada el 7 de diciembre de 2026.",
          "[Acuerdo de licencia de usuario final de Asiden en Steam](https://store.steampowered.com/eula/5130370_eula_0) — condiciones de licencia de la edición de Steam, versión 2.9, 5 de septiembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Backyard AI (cerrado)](/es/power-local-llm/backyard-ai-review-local-roleplay) — servicio cerrado; el análisis explica lo que pasó.",
          "[Reseña de RisuAI](/es/power-local-llm/risuai-review) — una interfaz de chat de rol de código abierto.",
          "[Reseña de Castmates](/es/power-local-llm/castmates-review) — una app de chat de personajes con IA sin conexión para iPhone.",
          "[SillyTavern vs Agnai vs RisuAI](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — una comparación de interfaces locales de rol."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-07",
    "next_refresh_due": "2027-04-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/asiden-review-hero-fr.webp",
    "title": "Avis sur Asiden : compagnon IA de bureau pour Windows 11, en local avec IA cloud en option",
    "seoTitle": "Avis Asiden : compagnon IA Windows 11, local ou cloud",
    "intro": "Asiden est un compagnon IA de bureau en accès anticipé pour Windows 11, édité par Asiden Labs Ltd, que son site décrit comme un développeur indépendant. Selon l’éditeur, le chat, la mémoire, la voix et la vision d’écran fonctionnent en local sur une GPU NVIDIA, avec une IA cloud payante en option. Cet avis reflète asiden.ai, ses pages sur les tarifs, la confidentialité et la sécurité, ainsi que son journal des modifications, tels que vérifiés le 7 décembre 2026.",
    "metaDescription": "Avis sur Asiden : compagnon IA de bureau pour Windows 11, personnages 3D et Live2D, chat et mémoire en local, IA cloud en option. Ce qui reste non vérifié.",
    "twitterDescription": "Avis sur Asiden : un compagnon IA Windows 11 à code fermé pour GPU NVIDIA. Ce qui tourne en local, ce que les offres cloud envoient hors du PC, son prix et ce qui n’est pas vérifié.",
    "audience": "Utilisateurs de Windows 11 avec une GPU NVIDIA qui veulent savoir combien coûte Asiden, ce qui reste sur le PC, ce qu’ajoutent les offres cloud et quelles affirmations les sources étayent.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis Asiden",
    "targetKeywords": [
      "avis asiden",
      "asiden compagnon ia",
      "compagnon ia de bureau windows 11",
      "compagnon ia local gpu nvidia",
      "compagnon ia avec vision d’écran",
      "compagnon ia live2d windows",
      "asiden vs backyard ai"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Windows 11 PC"
    ],
    "leadAnswerBlock": "**Asiden est une application de compagnon pour Windows 11, à code fermé et en accès anticipé, avec des personnages 3D et Live2D qui, selon son éditeur, garde par défaut le chat et la mémoire sur votre PC.** **Le mode local exige une GPU NVIDIA avec 8 Go de VRAM, et les fonctions cloud optionnelles envoient des données hors du PC.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Asiden garde-t-il mes conversations sur mon PC ?",
        "answer": "Selon l’éditeur, oui en mode local : les conversations, les souvenirs et le contexte d’écran restent sur le PC, et une voie cloud n’est utilisée que si vous l’activez. Rien n’a été testé ici.",
        "bullets": [
          "Windows 11 (64 bits) uniquement, avec un installateur signé depuis [asiden.ai](https://asiden.ai) ou en édition Steam (accès anticipé depuis le 15 novembre 2026) ; pas de version pour Mac, Linux, téléphone ni Windows 10.",
          "Le mode local exige une GPU NVIDIA, 16 Go de RAM et un téléchargement de modèle de 4 à 19 Go au premier lancement.",
          "L’application s’achète une seule fois ; les offres cloud Plus et Premium sont des abonnements mensuels facultatifs."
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
        "label": "Qu’est-ce que Asiden ?",
        "anchor": "what-is-asiden"
      },
      {
        "label": "Où tournent vos chats",
        "anchor": "where-it-runs"
      },
      {
        "label": "Où la télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Tarifs",
        "anchor": "pricing"
      },
      {
        "label": "Fonctions indiquées par le développeur",
        "anchor": "key-features"
      },
      {
        "label": "Politique de confidentialité et flux de données",
        "anchor": "privacy"
      },
      {
        "label": "À qui elle convient",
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
        "label": "Lectures complémentaires",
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
            "text": "Asiden est un compagnon de bureau pour Windows 11, à code fermé, qui affiche un personnage 3D ou Live2D, retient ce que vous lui dites et peut regarder votre écran quand vous l’autorisez."
          },
          {
            "type": "plain-terms",
            "text": "Vous achetez une clé de licence, installez un gros programme Windows signé, et il télécharge un modèle de langage local adapté à votre carte graphique. Une fois configuré, le chat, la mémoire, la voix et la vision d’écran peuvent fonctionner hors ligne ; les offres cloud payantes ajoutent des modèles hébergés."
          }
        ],
        "items": [
          "Éditeur : Asiden Labs Ltd, société immatriculée en Angleterre et au pays de Galles, décrite sur son propre site comme un développeur indépendant ; le produit est un logiciel en accès anticipé.",
          "Rythme : le journal des modifications va de la version 0.24.0 du 7 septembre 2026 à la version 0.34.12 du 3 décembre 2026.",
          "Personnages : quatre compagnons principaux (Mei, Lily, Jae et Sasha), dix autres profils de personnalité et un assistant de personnalité sur mesure ; Lily et Sasha existent aussi en version Live2D.",
          "Steam : selon sa page boutique, l’édition Steam est en accès anticipé depuis le 15 novembre 2026, à 9,99 $ sur la boutique américaine ; elle couvre l’application locale, et les fonctions cloud utilisent des Sparks prépayés achetés avec le portefeuille Steam. Les éditions du site et d’Itch.io sont des achats distincts."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur asiden.ai et ses pages juridiques liées, ainsi que sur la page boutique Steam (y compris le contrat de licence utilisateur final de Steam), consultés le 7 décembre 2026. Il n’a impliqué ni utilisation pratique, ni inspection du réseau, ni benchmarks, et la version Steam n’a pas été installée."
          }
        ]
      },
      "overview": {
        "id": "what-is-asiden",
        "title": "Qu’est-ce que Asiden ?",
        "content": [
          "**Asiden est un compagnon de bureau pour Windows 11 : un personnage nommé qui s’installe sur votre bureau, parle par texte ou par voix, construit des souvenirs au fil du temps et peut regarder votre écran quand vous le décidez.** Le site présente quatre compagnons principaux, Mei, Lily, Jae et Sasha, chacun avec un court portrait de personnalité, ainsi que dix autres profils et un assistant pour écrire le vôtre.",
          "L’éditeur est Asiden Labs Ltd (numéro de société 17312549, immatriculée en Angleterre et au pays de Galles). L’application s’adresse aux adultes de 18 ans ou plus ; la page de sécurité indique une auto-déclaration de l’âge et non une vérification, et les conditions d’utilisation interdisent les contenus sexuels explicites."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Où tournent vos chats",
        "content": [
          "**Par défaut, Asiden tourne sur votre PC : l’éditeur affirme que le chat, la mémoire, la voix et la vision d’écran locaux gardent vos conversations et le contexte d’écran sur la machine, et que les modèles cloud sont facultatifs.**"
        ],
        "items": [
          "**Modèle local.** Au premier lancement, l’application mesure votre GPU et recommande un modèle Gemma pour le chat et la vision d’écran. Le téléchargement représente environ 4 à 19 Go, et l’activation comme ce téléchargement exigent une connexion Internet.",
          "**Hors ligne.** Après l’activation et la configuration, l’éditeur indique que le chat, les souvenirs, la voix et la vision locaux continuent de fonctionner sans connexion ; les mises à jour, les téléchargements et les recherches web en exigent toujours une.",
          "**Voix et vidéo locales.** La version 0.31.0 (9 octobre 2026) a ajouté Pocket, 23 voix masculines et féminines qui tournent en local ; la version 0.26.0 a ajouté l’analyse vidéo locale avec un modèle Gemma compatible.",
          "**Cloud, en option.** Plus et Premium ajoutent chat, voix, vision et vidéo hébergés, payés en Sparks ; ce que ces requêtes envoient est détaillé dans la section confidentialité ci-dessous."
        ],
        "note": "Selon le site, les performances dépendent de votre PC et de votre usage, et un gros modèle local et un jeu exigeant se partagent la même carte graphique. Ce test n’a mesuré ni la vitesse, ni l’usage de la VRAM, ni l’effet sur les jeux."
      },
      "getIt": {
        "id": "get-it",
        "title": "Où la télécharger",
        "columns": [
          "Plateforme",
          "Où la trouver"
        ],
        "rows": [
          {
            "Plateforme": "Windows 11 (64 bits)",
            "Où la trouver": "[Installateur signé](https://asiden.ai/#download), 4,18 Go ; clé de licence payante requise"
          },
          {
            "Plateforme": "Steam",
            "Où la trouver": "[Page boutique](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=french) (accès anticipé depuis le 15 novembre 2026 ; 9,99 $ sur la boutique américaine)"
          },
          {
            "Plateforme": "Itch.io",
            "Où la trouver": "[Page Itch.io](https://daf1.itch.io/asiden) (liée depuis le site ; non ouverte ici)"
          },
          {
            "Plateforme": "Autres systèmes",
            "Où la trouver": "Pas de version Windows 10, Mac, Linux ou mobile (selon le site)"
          },
          {
            "Plateforme": "PC minimal",
            "Où la trouver": "16 Go de RAM, GPU NVIDIA 8 Go de VRAM, 25 Go libres"
          },
          {
            "Plateforme": "PC recommandé",
            "Où la trouver": "32 Go de RAM, GPU NVIDIA 16 Go de VRAM, 40 Go libres"
          },
          {
            "Plateforme": "Site web",
            "Où la trouver": "[asiden.ai](https://asiden.ai)"
          },
          {
            "Plateforme": "Politique de confidentialité",
            "Où la trouver": "[Avis de confidentialité](https://asiden.ai/privacy/) (mis à jour le 3 décembre 2026)"
          }
        ],
        "note": "Version testée : 0.34.12, publiée le 3 décembre 2026, l’entrée la plus récente du journal des modifications ; aucun avertissement d’abandon ne s’applique donc. La configuration nécessite une connexion Internet ; la configuration GPU publiée est NVIDIA, et selon le site l’application vérifie votre matériel au premier lancement. Édition Steam : d’après sa page, l’application de base inclut le modèle plus petit Gemma 4 E2B, et un pack optionnel gratuit, l’Enhanced Model Pack (Gemma 4 E4B), ajoute environ 6,1 Go de fichiers de modèle téléchargés via Steam."
      },
      "pricing": {
        "id": "pricing",
        "title": "Tarifs",
        "content": [
          "**L’application coûte 10 $ en une seule fois pendant l’accès anticipé : un achat, ni abonnement ni essai, avec ensuite des conversations locales illimitées.** Le site parle de prix d’accès anticipé qui peut changer, tandis que ce que vous avez déjà acheté reste acquis.",
          "Plus (15 $ par mois, 4 000 Sparks par mois payé) et Premium (30 $ par mois, 9 600 Sparks) sont facultatifs et ajoutent chat, voix, vision et vidéo cloud gérés. Les Sparks paient ces fonctions cloud ; l’usage local n’en consomme pas. Les offres cloud payantes sont limitées à 100 abonnés pendant l’accès anticipé, et le site indique les prix uniquement en dollars américains.",
          "L’édition Steam coûte 9,99 $ sur la boutique américaine et couvre l’application locale. Ses fonctions cloud utilisent des Sparks prépayés achetés avec le portefeuille Steam, selon la page Steam, sans abonnement, renouvellement automatique ni rechargement automatique ; la page Steam indique pour les voix cloud ElevenLabs un quota distinct d’accès anticipé de 30 000 caractères par mois. Les conditions du site de l’éditeur (version 2.12) indiquent que les offres cloud du site ne peuvent pas être reliées à l’édition Steam, alors que le contrat de licence hébergé sur Steam (version 2.9) dit qu’une offre existante éligible peut l’être ; vérifiez donc avant d’acheter. Un achat sur Itch.io couvre déjà l’application locale."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions indiquées par le développeur",
        "content": [
          "**Tout ce qui suit provient d’asiden.ai et de son journal des modifications ; rien n’a été testé.**"
        ],
        "items": [
          "**Personnages.** Modèles 3D, versions Live2D de Lily et Sasha (version 0.32.0, 17 octobre 2026) et modèles VRM importés ; l’apparence, la personnalité et les souvenirs sont des réglages distincts.",
          "**Mémoire.** Souvenirs condensés enregistrés sur votre disque, que vous pouvez consulter, corriger, compléter et réinitialiser par compagnon ; le site prévient que le rappel n’est pas garanti exact.",
          "**Vision d’écran.** Facultative : découpez une zone ou activez la vision continue dans les réglages. Le site mentionne la reconnaissance de jeux et des paquets de wiki de jeux téléchargeables, la couverture variant selon le jeu.",
          "**Chat proactif.** La loquacité va de « Réservé » à « Sans arrêt », et « Pause » empêche le compagnon d’écouter, de regarder et de répondre.",
          "**Voix.** Entrée micro en appuyer-pour-parler ou mains libres ; les voix studio cloud sont limitées à 30 000 caractères par compte et par mois civil, et les voix locales restent disponibles."
        ],
        "note": "La version installée fait foi pour ce qui fonctionne."
      },
      "privacy": {
        "id": "privacy",
        "title": "Politique de confidentialité et flux de données",
        "content": [
          "**L’avis de confidentialité (mis à jour le 3 décembre 2026) indique qu’Asiden est local par défaut : le chat, la mémoire et le contexte d’écran locaux restent sur votre PC, et les informations ne le quittent que si vous choisissez une fonction réseau comme l’activation, l’achat, le chat cloud, la voix cloud ou la vision cloud.**",
          "Les requêtes cloud gérées passent par le proxy de l’éditeur, hébergé sur Microsoft Azure au Royaume-Uni, vers Venice AI ou OpenRouter puis un fournisseur de modèle en aval ; la voix cloud est envoyée à ElevenLabs. Selon l’avis, le proxy est conçu pour ne pas enregistrer le contenu des prompts ni des réponses et le contenu des conversations n’est pas utilisé pour entraîner les propres modèles de l’éditeur, mais il précise aussi qu’il ne s’agit pas d’un chiffrement de bout en bout et que les fournisseurs appliquent leur propre conservation. Une requête cloud peut contenir des souvenirs enregistrés pertinents et, si vous l’avez activé, une capture d’écran sélectionnée. La vision d’écran locale est désactivée tant que vous ne l’activez pas, et la vision cloud est désactivée par défaut. L’édition Steam diffère sur un point : selon l’avis de confidentialité (mis à jour le 3 décembre 2026), elle connecte automatiquement son portefeuille de Sparks au lancement, y compris lorsque le chat local est choisi, à l’aide de votre identifiant Steam, de la vérification que vous possédez l’application, d’un ticket d’authentification de courte durée et d’un identifiant d’installation, que le service de l’éditeur vérifie auprès de Steam. Lors des achats de Sparks, Steam reçoit l’adresse IP de votre connexion pour contrôler l’achat. Selon la page Steam, aucun compte Asiden distinct n’est nécessaire pour l’usage local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Asiden est à code fermé : rien de tout cela ne peut être vérifié dans le code, et PromptQuorum n’a pas inspecté le trafic réseau. Les conversations avec un compagnon peuvent être personnelles : lisez dans l’avis ce qu’une requête cloud peut contenir avant d’activer les fonctions cloud."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui elle convient",
        "items": [
          "**Les joueurs et utilisateurs de bureau sous Windows 11 avec une GPU NVIDIA d’au moins 8 Go de VRAM** qui veulent un personnage commentant ce qu’ils jouent ou font.",
          "**Ceux qui veulent un chat et une mémoire d’abord locaux**, sans frais par message, et acceptent un logiciel en accès anticipé.",
          "**Les utilisateurs au matériel plus modeste qui acceptent l’IA cloud** et utiliseraient Plus ou Premium plutôt que le modèle local."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Comportement en pratique.** La qualité des réponses et de la voix, la vitesse, l’usage de la VRAM, le fonctionnement hors ligne et l’effet sur les jeux n’ont pas été testés.",
          "**Confidentialité en pratique.** Les affirmations viennent de l’avis et du site de l’éditeur ; aucun trafic réseau n’a été inspecté et aucun audit indépendant n’a été trouvé.",
          "**Graphismes AMD et Intel.** La configuration publiée exige une GPU NVIDIA ; le site dit seulement que l’application mesure votre matériel au premier lancement.",
          "**Fiche Itch.io.** Elle est liée depuis le site, mais la page était derrière un contrôle anti-robot et n’a pas été lue.",
          "**Édition Steam.** La page boutique et le contrat de licence Steam ont été lus, mais la version Steam n’a pas été installée ; les prix des packs de Sparks, le numéro de build Steam et les actualités Steam ne figuraient pas sur les pages lues, et la page Steam n’indique que l’anglais, alors que le site évoque 12 langues d’application.",
          "**Code source et signature.** L’application est à code fermé, sans dépôt public ; l’installateur est décrit comme signé avec une somme de contrôle publiée, mais ni l’un ni l’autre n’a été vérifié ici.",
          "**Fonctions de sécurité.** La page de sécurité décrit des contrôles de crise sur l’appareil et une réponse fixe ; leur efficacité n’a pas été testée, et l’application n’est ni un thérapeute ni un service d’urgence."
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
            "Application": "[Backyard AI (fermé)](/fr/power-local-llm/backyard-ai-review-local-roleplay)",
            "Plateformes": "Windows, macOS",
            "Prix / licence": "Freemium / code fermé",
            "Différence clé": "Client de bureau local de chat de personnages et de jeu de rôle"
          },
          {
            "Application": "[RisuAI](/fr/power-local-llm/risuai-review)",
            "Plateformes": "Web, Windows, macOS, Linux",
            "Prix / licence": "Gratuit / GPL 3.0",
            "Différence clé": "Interface de chat de jeu de rôle open source"
          },
          {
            "Application": "[Castmates](/fr/power-local-llm/castmates-review)",
            "Plateformes": "iOS",
            "Prix / licence": "Freemium / code fermé",
            "Différence clé": "Chat de personnages hors ligne sur iPhone"
          }
        ],
        "note": "Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque appli."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser Asiden sans abonnement ?",
            "a": "Oui. Les abonnements ne débloquent que les fonctions cloud gérées, et selon l’éditeur, résilier laisse sur votre PC l’application, le mode local et vos souvenirs. Des souvenirs pertinents ont pu être inclus dans des requêtes cloud passées."
          },
          {
            "q": "Asiden est-il sur Steam ?",
            "a": "Oui. L’édition Steam est en accès anticipé depuis le 15 novembre 2026, à 9,99 $ sur la boutique américaine. Selon sa page boutique, elle couvre l’application locale, utilise des Sparks prépayés achetés avec le portefeuille Steam pour les fonctions cloud facultatives et ne demande aucun compte Asiden distinct pour l’usage local. La page Steam indique Asiden Labs LTD comme développeur et Windows 11 comme seule plateforme."
          },
          {
            "q": "Asiden convient-il aux enfants ?",
            "a": "Non. Selon l’éditeur, l’application s’adresse aux adultes de 18 ans ou plus et s’appuie sur une auto-déclaration, non sur une vérification de l’âge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Asiden est un compagnon Windows 11 récent et mis à jour fréquemment, dont l’argument est un chat et une mémoire locaux à prix unique, avec une IA cloud payante en option. Ses limites : l’accès anticipé, un développeur indépendant, le code fermé, un mode local réservé à NVIDIA, un téléchargement très volumineux, et des affirmations sur la confidentialité et la sécurité qui viennent de l’éditeur. Il convient aux utilisateurs Windows équipés NVIDIA qui veulent essayer un compagnon durable ; ceux qui ont besoin d’open source ou d’autres plateformes devraient comparer [RisuAI](/fr/power-local-llm/risuai-review) ou [Backyard AI (fermé)](/fr/power-local-llm/backyard-ai-review-local-roleplay)."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Asiden](https://asiden.ai) — description du produit, zone de téléchargement, configuration requise et journal des modifications, consultés le 7 décembre 2026.",
          "[Tarifs d’Asiden](https://asiden.ai/pricing/) — prix de l’application, offres Plus et Premium, Sparks et limites de l’accès anticipé ; mis à jour le 30 novembre 2026.",
          "[Configuration requise d’Asiden](https://asiden.ai/system-requirements/) — PC minimal et recommandé et téléchargement du premier lancement ; mis à jour le 18 novembre 2026.",
          "[Avis de confidentialité d’Asiden](https://asiden.ai/privacy/) — flux de données local et cloud, fournisseurs et conservation ; mis à jour le 3 décembre 2026.",
          "[Protocole de sécurité et de crise d’Asiden](https://asiden.ai/safety/) — usage réservé aux adultes et gestion des crises ; version 1.0, 1er août 2026.",
          "[Conditions d’utilisation d’Asiden](https://asiden.ai/terms/) — conditions de licence, version 2.12, 8 novembre 2026.",
          "[Asiden sur Steam](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=french) — page boutique de l’édition en accès anticipé, consultée le 7 décembre 2026.",
          "[Contrat de licence utilisateur final d’Asiden sur Steam](https://store.steampowered.com/eula/5130370_eula_0) — conditions de licence de l’édition Steam, version 2.9, 5 septembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures complémentaires",
        "items": [
          "[Avis sur Backyard AI (fermé)](/fr/power-local-llm/backyard-ai-review-local-roleplay) — service fermé ; le test explique ce qui s’est passé.",
          "[Avis sur RisuAI](/fr/power-local-llm/risuai-review) — une interface de chat de jeu de rôle open source.",
          "[Test de Castmates](/fr/power-local-llm/castmates-review) — une application de chat de personnages IA hors ligne pour iPhone.",
          "[SillyTavern vs Agnai vs RisuAI](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — une comparaison d’interfaces locales de jeu de rôle."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-07",
    "next_refresh_due": "2027-04-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/asiden-review-hero-ja.webp",
    "title": "Asidenレビュー:ローカル動作とクラウドAI(任意)を備えたWindows 11向けAIデスクトップコンパニオン",
    "seoTitle": "Asidenレビュー:Windows 11向けAIコンパニオン",
    "intro": "Asidenは、Asiden Labs Ltdが提供するWindows 11向けのアーリーアクセスのAIデスクトップコンパニオンです。同社は自社サイトで個人開発者であると説明しています。開発元によると、チャット、記憶、音声、画面認識はNVIDIA GPU上でローカルに動作し、有料のクラウドAIは任意です。本レビューは、2026年12月7日に確認したasiden.ai、料金・プライバシー・安全性のページ、変更履歴に基づきます。",
    "metaDescription": "Asidenレビュー:3DとLive2Dのキャラクター、ローカルのチャットと記憶、任意のクラウドAIを備えたWindows 11向けAIコンパニオン。開発元の主張と未検証の点を整理します。",
    "twitterDescription": "Asidenレビュー:NVIDIA GPU向けのクローズドソースなWindows 11 AIコンパニオン。ローカルで動く範囲、クラウドプランがPC外へ送る内容、料金、未検証の点を解説します。",
    "audience": "NVIDIA GPUを搭載したWindows 11ユーザーで、Asidenの料金、PC内に残るデータ、クラウドプランの追加内容、各情報源が裏付ける主張を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Asidenレビュー",
    "targetKeywords": [
      "asiden レビュー",
      "asiden aiコンパニオン",
      "aiデスクトップコンパニオン windows 11",
      "ローカル aiコンパニオン nvidia gpu",
      "画面認識 aiコンパニオン",
      "live2d aiコンパニオン windows",
      "asiden vs backyard ai"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Windows 11 PC"
    ],
    "leadAnswerBlock": "**Asidenは、3DとLive2Dのキャラクターを備えたクローズドソースのアーリーアクセス版Windows 11コンパニオンアプリで、開発元によると、チャットと記憶は既定でPC内に保たれます。** **ローカルモードにはVRAM 8 GBのNVIDIA GPUが必要で、任意のクラウド機能はデータをPCの外へ送ります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "AsidenはPC内に会話を保持しますか?",
        "answer": "開発元によると、ローカルモードでは保持されます。会話、記憶、画面のコンテキストはPC内にとどまり、クラウド経由は自分で有効にした場合にのみ使われます。ここでは何も検証していません。",
        "bullets": [
          "Windows 11(64ビット)のみ。[asiden.ai](https://asiden.ai)の署名付きインストーラー、またはSteam版(2026年11月15日からアーリーアクセス)で入手できます。Mac、Linux、スマートフォン、Windows 10向けはありません。",
          "ローカルモードにはNVIDIA GPU、16 GBのRAM、初回起動時の4〜19 GBのモデルダウンロードが必要です。",
          "アプリは買い切りで、クラウドプランのPlusとPremiumは任意の月額課金です。"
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
        "label": "Asidenとは?",
        "anchor": "what-is-asiden"
      },
      {
        "label": "チャットが動く場所",
        "anchor": "where-it-runs"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "料金",
        "anchor": "pricing"
      },
      {
        "label": "開発者が挙げている機能",
        "anchor": "key-features"
      },
      {
        "label": "プライバシーポリシーとデータの流れ",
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
        "label": "競合と代替アプリ",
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
            "text": "Asidenは、3DまたはLive2Dのキャラクターを表示し、話した内容を覚え、許可すれば画面も見られる、クローズドソースのWindows 11向けデスクトップコンパニオンです。"
          },
          {
            "type": "plain-terms",
            "text": "ライセンスキーを購入し、大きな署名付きWindowsプログラムをインストールすると、グラフィックスカードに合ったローカル言語モデルが1つダウンロードされます。セットアップ後は、チャット、記憶、音声、画面認識がオフラインで動作でき、有料のクラウドプランではホスト型モデルが加わります。"
          }
        ],
        "items": [
          "開発元:イングランド・ウェールズ登録のAsiden Labs Ltd。自社サイトでは個人開発者と説明されており、製品はアーリーアクセスのソフトウェアです。",
          "更新ペース:変更履歴は、2026年9月7日のバージョン0.24.0から2026年12月3日のバージョン0.34.12まで載っています。",
          "キャラクター:主役の4人(Mei、Lily、Jae、Sasha)、10種類の追加性格プリセット、オリジナルの性格を作成するウィザード。LilyとSashaにはLive2D版もあります。",
          "Steam:ストアページによると、Steam版は2026年11月15日にアーリーアクセスを開始し、米国ストアで9.99ドルです。ローカルアプリを含み、クラウド機能はSteamウォレットで購入するプリペイド式Sparksを使います。公式サイト版とItch.io版は別々の購入です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは、2026年12月7日に確認したasiden.ai(リンク先の法的ページを含む)とSteamストアページ(Steamのエンドユーザーライセンス契約を含む)に基づきます。実機での試用、通信の検査、ベンチマークは行っておらず、Steam版はインストールしていません。"
          }
        ]
      },
      "overview": {
        "id": "what-is-asiden",
        "title": "Asidenとは?",
        "content": [
          "**Asidenは、Windows 11向けのデスクトップコンパニオンです。名前のあるキャラクターがデスクトップに常駐し、テキストや音声で話し、時間とともに記憶を蓄え、ユーザーが選んだときに画面を見ることができます。** サイトでは主役の4人(Mei、Lily、Jae、Sasha)を、それぞれ短い性格紹介とともに紹介しており、ほかに10種類の性格プリセットと、独自の性格を作るウィザードがあります。",
          "開発元はAsiden Labs Ltd(会社番号17312549、イングランド・ウェールズ登録)です。アプリは18歳以上の成人向けで、安全性ページによると年齢確認ではなく自己申告方式であり、利用規約では露骨な性的内容が禁止されています。"
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "チャットが動く場所",
        "content": [
          "**既定ではAsidenはPC上で動作します。開発元によると、ローカルのチャット、記憶、音声、画面認識は会話や画面のコンテキストをPC内に保ち、クラウドモデルは任意です。**"
        ],
        "items": [
          "**ローカルモデル。** 初回起動時にアプリがGPUを測定し、チャットと画面認識の両方に使うGemmaモデルを1つ推奨します。ダウンロードは約4〜19 GBで、アクティベーションとこのダウンロードにはインターネット接続が必要です。",
          "**オフライン。** アクティベーションとセットアップの後は、ローカルのチャット、記憶、音声、画面認識が接続なしで動作し続けると開発元は述べています。アップデート、ダウンロード、Web検索には引き続き接続が必要です。",
          "**ローカル音声と動画。** バージョン0.31.0(2026年10月9日)でPocketが追加されました。ローカルで動く男女23種類の音声です。バージョン0.26.0では、対応するGemmaモデルによるローカルの動画解析が加わりました。",
          "**クラウド(任意)。** PlusとPremiumでホスト型のチャット、音声、画面認識、動画が加わり、料金はSparksで支払います。これらのリクエストが送る内容は、後述のプライバシーの項で扱います。"
        ],
        "note": "サイトによると、性能はPCと使い方に左右され、大きなローカルモデルと負荷の高いゲームは同じグラフィックスカードを取り合います。本レビューでは、速度、VRAM使用量、ゲームへの影響を検証していません。"
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "columns": [
          "プラットフォーム",
          "入手先"
        ],
        "rows": [
          {
            "プラットフォーム": "Windows 11(64ビット)",
            "入手先": "[署名付きインストーラー](https://asiden.ai/#download)、4.18 GB。有料ライセンスキーが必要"
          },
          {
            "プラットフォーム": "Steam",
            "入手先": "[ストアページ](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=japanese)(2026年11月15日からアーリーアクセス、米国ストアで9.99ドル)"
          },
          {
            "プラットフォーム": "Itch.io",
            "入手先": "[Itch.ioページ](https://daf1.itch.io/asiden)(サイトからリンク。今回は未確認)"
          },
          {
            "プラットフォーム": "その他のOS",
            "入手先": "Windows 10、Mac、Linux、スマートフォン版はなし(サイトによる)"
          },
          {
            "プラットフォーム": "最小構成",
            "入手先": "RAM 16 GB、VRAM 8 GBのNVIDIA GPU、空き25 GB"
          },
          {
            "プラットフォーム": "推奨構成",
            "入手先": "RAM 32 GB、VRAM 16 GBのNVIDIA GPU、空き40 GB"
          },
          {
            "プラットフォーム": "公式サイト",
            "入手先": "[asiden.ai](https://asiden.ai)"
          },
          {
            "プラットフォーム": "プライバシーポリシー",
            "入手先": "[プライバシー通知](https://asiden.ai/privacy/)(2026年12月3日更新)"
          }
        ],
        "note": "確認したバージョン:0.34.12(2026年12月3日リリース)。変更履歴の最新エントリのため、更新停止の警告は該当しません。セットアップにはインターネット接続が必要です。公開されているGPU要件はNVIDIAで、サイトによると初回起動時にハードウェアを確認します。Steam版:Steamページによると、基本アプリには小型のGemma 4 E2Bモデルが含まれ、任意の無料Enhanced Model Pack(Gemma 4 E4B)でSteam経由に約6.1 GBのモデルファイルが追加されます。"
      },
      "pricing": {
        "id": "pricing",
        "title": "料金",
        "content": [
          "**アプリはアーリーアクセス期間中、10ドルの買い切りです。サブスクリプションでも試用版でもなく、購入後はローカルの会話を無制限に使えます。** サイトはこれをアーリーアクセス価格と呼び、変更されることがあるとしつつ、すでに購入したものはそのまま使えるとしています。",
          "Plus(月額15ドル、課金月ごとに4,000 Sparks)とPremium(月額30ドル、9,600 Sparks)は任意で、マネージドのクラウドチャット、音声、画面認識、動画が加わります。Sparksはこれらのクラウド機能の支払いに使われ、ローカル利用では消費されません。有料クラウドプランはアーリーアクセス中、契約者100人に制限されており、サイトの価格表示は米ドルのみです。",
          "Steam版は米国ストアで9.99ドルで、ローカルアプリを含みます。クラウド機能はSteamウォレットで購入するプリペイド式Sparksを使い、Steamページによると、サブスクリプション、自動更新、自動チャージはありません。Steamページには、ElevenLabsのクラウド音声について月30,000文字のアーリーアクセス用の別枠が記載されています。メーカー公式サイトの利用規約(バージョン2.12)は、サイトのクラウドプランをSteam版に接続できないとしていますが、Steamで公開されているエンドユーザーライセンス契約(バージョン2.9)は、対象となる既存プランを接続できるとしています。購入前にご確認ください。Itch.ioでの購入はローカルアプリをすでにカバーしています。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "開発者が挙げている機能",
        "content": [
          "**以下はすべてasiden.aiと変更履歴に基づく内容で、検証はしていません。**"
        ],
        "items": [
          "**キャラクター。** 3Dモデル、LilyとSashaのLive2D版(バージョン0.32.0、2026年10月17日)、インポートしたVRMモデル。外見、性格、記憶は別々の設定です。",
          "**記憶。** 要約された記憶がドライブに保存され、コンパニオンごとに確認、修正、追加、リセットができます。サイトは、正しく思い出せるとは限らないと注意しています。",
          "**画面認識。** 任意です。範囲を切り取るか、設定で継続的な画面認識をオンにします。サイトにはゲーム認識とダウンロード可能なゲームWikiパックの記載があり、対応範囲はゲームによって異なります。",
          "**自発的な会話。** おしゃべりの頻度は「控えめ」から「ノンストップ」まであり、「一時停止」でコンパニオンの聞く・見る・返信するを止められます。",
          "**音声。** プッシュトゥトークまたはハンズフリーのマイク入力に対応します。クラウドのスタジオ音声はアカウントごとに暦月で30,000文字までに制限され、ローカル音声は引き続き使えます。"
        ],
        "note": "実際に何が動くかは、インストールしたビルドが最終的な基準です。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーポリシーとデータの流れ",
        "content": [
          "**プライバシー通知(2026年12月3日更新)によると、Asidenは既定でローカル動作です。ローカルのチャット、記憶、画面のコンテキストはPC内にとどまり、アクティベーション、購入、クラウドチャット、クラウド音声、クラウド画面認識など、ネットワークを使う機能を選んだ場合にのみ情報がPCの外へ出ます。**",
          "マネージドのクラウドリクエストは、英国のMicrosoft Azure上にある開発元のプロキシを経由し、Venice AIまたはOpenRouter、さらに下流のモデル提供元へ送られます。クラウド音声はElevenLabsへ送られます。通知によると、プロキシはプロンプトや返信の内容を保存しない設計で、会話内容は開発元自身のモデルの学習には使われませんが、エンドツーエンド暗号化ではなく、提供元が独自の保持ルールを適用するとも書かれています。クラウドリクエストには、関連する保存済みの記憶と、有効にした場合は選択したスクリーンショットが含まれることがあります。ローカルの画面認識は有効にするまでオフで、クラウドの画面認識は既定でオフです。Steam版には1つ違いがあります。プライバシー通知(2026年12月3日更新)によると、ローカルチャットを選んでいる場合も含め、起動時にSparksウォレットを自動接続します。その際、Steam ID、アプリ所有の確認、短時間有効の認証チケット、インストール識別子が使われ、メーカーのサービスがSteamで検証します。Sparksの購入では、購入確認のためSteamが接続元のIPアドレスを受け取ります。Steamページによると、ローカル利用に別のAsidenアカウントは不要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Asidenはクローズドソースのため、これらの点はコードで確認できず、PromptQuorumも通信を検査していません。コンパニオンとの会話は個人的な内容になることがあります。クラウド機能をオンにする前に、クラウドリクエストに含まれうる内容を通知で確認してください。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**VRAM 8 GB以上のNVIDIA GPUを搭載したWindows 11のゲーマーやデスクトップユーザー**で、プレイや作業に反応してくれるキャラクターがほしい方。",
          "**まずローカルのチャットと記憶を求める方**で、メッセージごとの課金がなく、アーリーアクセス版のソフトでも構わない方。",
          "**ハードウェアが非力でクラウドAIに抵抗がない方**で、ローカルモデルの代わりにPlusやPremiumを使う方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**実際の動作。** 回答や音声の品質、速度、VRAM使用量、オフライン動作、ゲームへの影響は検証していません。",
          "**実際のプライバシー。** 記述は開発元の通知とサイトに基づきます。通信は検査しておらず、独立した監査も見つかりませんでした。",
          "**AMDとIntelのグラフィックス。** 公開されている要件はNVIDIA GPUで、サイトは初回起動時にハードウェアを測定するとだけ述べています。",
          "**Itch.ioの掲載ページ。** サイトからリンクされていますが、ボット確認の背後にあり、内容は確認できませんでした。",
          "**Steam版。** ストアページとSteamのライセンス契約は読みましたが、Steam版はインストールしていません。Sparksパックの価格、Steamのビルド番号、Steamのニュースは確認したページに見当たらず、Steamページは英語のみの表記で、公式サイトは12のアプリ言語に触れています。",
          "**ソースコードと署名。** アプリはクローズドソースで公開リポジトリはありません。インストーラーは署名付きでチェックサムも公開とされていますが、どちらも今回は確認していません。",
          "**安全機能。** 安全性ページには、端末上の危機検知と定型の応答が記載されています。その効果は検証しておらず、アプリはセラピストでも緊急サービスでもありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "プラットフォーム",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Backyard AI (サービス終了)](/ja/power-local-llm/backyard-ai-review-local-roleplay)",
            "プラットフォーム": "Windows、macOS",
            "価格 / ライセンス": "無料プランあり / クローズドソース",
            "主な違い": "キャラクターチャットとロールプレイ向けのローカルデスクトップクライアント"
          },
          {
            "アプリ": "[RisuAI](/ja/power-local-llm/risuai-review)",
            "プラットフォーム": "Web、Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / GPL 3.0",
            "主な違い": "オープンソースのロールプレイ用チャットフロントエンド"
          },
          {
            "アプリ": "[Castmates](/ja/power-local-llm/castmates-review)",
            "プラットフォーム": "iOS",
            "価格 / ライセンス": "無料プランあり / クローズドソース",
            "主な違い": "iPhoneで使えるオフラインのキャラクターチャット"
          }
        ],
        "note": "競合アプリの情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリの掲載ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "サブスクリプションなしでAsidenを使えますか?",
            "a": "はい。サブスクリプションはマネージドのクラウド機能を解放するだけで、解約してもアプリ、ローカルモード、記憶はPCに残ると開発元は述べています。関連する記憶が過去のクラウドリクエストに含まれていた可能性はあります。"
          },
          {
            "q": "AsidenはSteamで入手できますか?",
            "a": "はい。Steam版は2026年11月15日にアーリーアクセスを開始し、米国ストアで9.99ドルです。ストアページによると、ローカルアプリを含み、任意のクラウド機能にはSteamウォレットで購入するプリペイド式Sparksを使い、ローカル利用に別のAsidenアカウントは不要です。Steamページは、開発元をAsiden Labs LTD、対応プラットフォームをWindows 11のみと表示しています。"
          },
          {
            "q": "Asidenは子どもに向いていますか?",
            "a": "いいえ。開発元は18歳以上の成人向けとしており、年齢確認ではなく自己申告に頼っています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Asidenは、買い切り価格でのローカルチャットと記憶を売りにし、有料クラウドAIを選択肢とする、更新の多い新しいWindows 11コンパニオンです。限界は、アーリーアクセスであること、個人開発者、クローズドソース、NVIDIA限定のローカルモード、非常に大きなダウンロード、そして開発元自身によるプライバシーと安全性の説明です。NVIDIA搭載のWindowsユーザーで常駐型コンパニオンを試したい方に向きます。オープンソースや他のプラットフォームが必要な方は、[RisuAI](/ja/power-local-llm/risuai-review)や[Backyard AI (サービス終了)](/ja/power-local-llm/backyard-ai-review-local-roleplay)も比較してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Asiden公式サイト](https://asiden.ai) — 製品説明、ダウンロード欄、要件、変更履歴。2026年12月7日確認。",
          "[Asidenの料金](https://asiden.ai/pricing/) — アプリ価格、PlusとPremium、Sparks、アーリーアクセスの制限。2026年11月30日更新。",
          "[Asidenのシステム要件](https://asiden.ai/system-requirements/) — 最小・推奨PCと初回起動時のダウンロード。2026年11月18日更新。",
          "[Asidenのプライバシー通知](https://asiden.ai/privacy/) — ローカルとクラウドのデータの流れ、提供元、保持。2026年12月3日更新。",
          "[Asidenの安全性・危機対応プロトコル](https://asiden.ai/safety/) — 成人限定の利用と危機への対応。バージョン1.0、2026年8月1日。",
          "[Asidenの利用規約](https://asiden.ai/terms/) — ライセンス条件、バージョン2.12、2026年11月8日。",
          "[SteamのAsiden](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=japanese) — アーリーアクセス版のストアページ。2026年12月7日確認。",
          "[SteamのAsidenエンドユーザーライセンス契約](https://store.steampowered.com/eula/5130370_eula_0) — Steam版のライセンス条件、バージョン2.9、2026年9月5日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Backyard AIレビュー (サービス終了)](/ja/power-local-llm/backyard-ai-review-local-roleplay) — サービスは終了しました。レビューで経緯を説明しています.",
          "[RisuAIレビュー](/ja/power-local-llm/risuai-review) — オープンソースのロールプレイ用チャットフロントエンド。",
          "[Castmatesレビュー](/ja/power-local-llm/castmates-review) — iPhone向けのオフラインAIキャラクターチャットアプリ。",
          "[SillyTavern vs Agnai vs RisuAI](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — ローカルのロールプレイ用フロントエンドの比較。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-07",
    "next_refresh_due": "2027-04-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/asiden-review-hero-pt.webp",
    "title": "Análise do Asiden: companheiro de desktop com IA para Windows 11, local e com IA na nuvem opcional",
    "seoTitle": "Análise do Asiden: companheiro de IA no Windows 11",
    "intro": "O Asiden é um companheiro de desktop com IA em acesso antecipado para Windows 11, da Asiden Labs Ltd, que o site descreve como um desenvolvedor solo. Segundo o criador, chat, memória, voz e visão de tela rodam localmente em uma GPU NVIDIA, com IA na nuvem paga opcional. Esta análise reflete o asiden.ai, suas páginas de preços, privacidade e segurança e o registro de alterações, conforme verificado em 7 de dezembro de 2026.",
    "metaDescription": "Análise do Asiden: companheiro de desktop com IA para Windows 11, com personagens 3D e Live2D, chat e memória locais e IA na nuvem opcional.",
    "twitterDescription": "Análise do Asiden: um companheiro de IA para Windows 11 com código fechado e GPU NVIDIA. O que roda localmente, o que os planos na nuvem enviam para fora do PC, quanto custa e o que não foi verificado.",
    "audience": "Usuários de Windows 11 com GPU NVIDIA que querem saber quanto o Asiden custa, o que fica no PC, o que os planos na nuvem acrescentam e quais afirmações as fontes sustentam.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Asiden",
    "targetKeywords": [
      "análise asiden",
      "asiden companheiro ia",
      "companheiro de desktop ia windows 11",
      "companheiro ia local gpu nvidia",
      "companheiro ia com visão de tela",
      "companheiro ia live2d windows",
      "asiden vs backyard ai"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Windows 11 PC"
    ],
    "leadAnswerBlock": "**O Asiden é um app companheiro para Windows 11, de código fechado e em acesso antecipado, com personagens 3D e Live2D que, segundo o criador, mantém chat e memória no seu PC por padrão.** **O modo local exige uma GPU NVIDIA com 8 GB de VRAM, e os recursos opcionais na nuvem enviam dados para fora do PC.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Asiden mantém minhas conversas no meu PC?",
        "answer": "Segundo o criador, sim, no modo local: conversas, memórias e contexto de tela ficam no PC, e uma rota na nuvem só é usada se você ativá-la. Nada foi testado aqui.",
        "bullets": [
          "Somente Windows 11 de 64 bits, com instalador assinado do [asiden.ai](https://asiden.ai) ou como edição da Steam (acesso antecipado desde 15 de novembro de 2026); não há versão para Mac, Linux, celular nem Windows 10.",
          "O modo local exige uma GPU NVIDIA, 16 GB de RAM e o download de um modelo de 4-19 GB na primeira execução.",
          "O app é uma compra única; os planos na nuvem Plus e Premium são assinaturas mensais opcionais."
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
        "label": "O que é o Asiden?",
        "anchor": "what-is-asiden"
      },
      {
        "label": "Onde seus chats rodam",
        "anchor": "where-it-runs"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Preços",
        "anchor": "pricing"
      },
      {
        "label": "Recursos indicados pelo desenvolvedor",
        "anchor": "key-features"
      },
      {
        "label": "Política de privacidade e fluxo de dados",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é indicado",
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
            "text": "O Asiden é um companheiro de desktop para Windows 11 de código fechado que mostra um personagem 3D ou Live2D, lembra o que você conta e pode olhar a sua tela quando você permite."
          },
          {
            "type": "plain-terms",
            "text": "Você compra uma chave de licença, instala um programa grande e assinado para Windows, e ele baixa um modelo de linguagem local adequado à sua placa de vídeo. Depois da configuração, chat, memória, voz e visão de tela podem funcionar offline; os planos pagos na nuvem acrescentam modelos hospedados."
          }
        ],
        "items": [
          "Criador: Asiden Labs Ltd, empresa registrada na Inglaterra e no País de Gales, descrita no próprio site como desenvolvedor solo; o produto é um software em acesso antecipado.",
          "Ritmo: o registro de alterações vai da versão 0.24.0, de 7 de setembro de 2026, à versão 0.34.12, de 3 de dezembro de 2026.",
          "Personagens: quatro companheiros principais (Mei, Lily, Jae e Sasha), dez outros perfis de personalidade e um assistente de personalidade própria; Lily e Sasha também têm visual Live2D.",
          "Steam: segundo a página da loja, a edição da Steam está em acesso antecipado desde 15 de novembro de 2026, por US$ 9,99 na loja dos EUA; ela cobre o app local, e os recursos na nuvem usam Sparks pré-pagos comprados com a Carteira Steam. As edições do site e do Itch.io são compras separadas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no asiden.ai e em suas páginas legais vinculadas, e na página da loja Steam (incluindo o contrato de licença de usuário final da Steam), consultados em 7 de dezembro de 2026. Não houve uso prático, inspeção de rede nem benchmarks, e a versão da Steam não foi instalada."
          }
        ]
      },
      "overview": {
        "id": "what-is-asiden",
        "title": "O que é o Asiden?",
        "content": [
          "**O Asiden é um companheiro de desktop para Windows 11: um personagem com nome que fica na sua área de trabalho, conversa por texto ou voz, constrói memórias ao longo do tempo e pode olhar a sua tela quando você escolhe.** O site apresenta quatro companheiros principais, Mei, Lily, Jae e Sasha, cada um com uma breve descrição de personalidade, além de dez outros perfis e um assistente para escrever o seu.",
          "O criador é a Asiden Labs Ltd (número de empresa 17312549, registrada na Inglaterra e no País de Gales). O app é para adultos com 18 anos ou mais; a página de segurança diz que usa autodeclaração de idade, não verificação, e os termos proíbem conteúdo sexual explícito."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Onde seus chats rodam",
        "content": [
          "**Por padrão o Asiden roda no seu PC: o criador diz que chat, memória, voz e visão de tela locais mantêm suas conversas e o contexto de tela na máquina, e que os modelos na nuvem são opcionais.**"
        ],
        "items": [
          "**Modelo local.** Na primeira execução o app mede a sua GPU e recomenda um modelo Gemma para chat e visão de tela. O download é de cerca de 4-19 GB, e tanto a ativação quanto esse download exigem conexão com a internet.",
          "**Offline.** Depois da ativação e da configuração, o criador diz que chat, memórias, voz e visão locais continuam funcionando sem conexão; atualizações, downloads e buscas na web ainda exigem uma.",
          "**Voz e vídeo locais.** A versão 0.31.0 (9 de outubro de 2026) acrescentou o Pocket, 23 vozes masculinas e femininas que rodam localmente; a versão 0.26.0 acrescentou análise de vídeo local com um modelo Gemma compatível.",
          "**Nuvem, opcional.** Plus e Premium acrescentam chat, voz, visão e vídeo hospedados, pagos em Sparks; o que essas solicitações enviam está na seção de privacidade abaixo."
        ],
        "note": "Segundo o site, o desempenho depende do seu PC e da carga de trabalho, e um modelo local grande e um jogo exigente disputam a mesma placa de vídeo. Esta análise não mediu velocidade, uso de VRAM nem o efeito nos jogos."
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "columns": [
          "Plataforma",
          "Onde obter"
        ],
        "rows": [
          {
            "Plataforma": "Windows 11 (64 bits)",
            "Onde obter": "[Instalador assinado](https://asiden.ai/#download), 4,18 GB; exige chave de licença paga"
          },
          {
            "Plataforma": "Steam",
            "Onde obter": "[Página da loja](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=brazilian) (acesso antecipado desde 15 de novembro de 2026; US$ 9,99 na loja dos EUA)"
          },
          {
            "Plataforma": "Itch.io",
            "Onde obter": "[Página do Itch.io](https://daf1.itch.io/asiden) (vinculada no site; não aberta aqui)"
          },
          {
            "Plataforma": "Outros sistemas",
            "Onde obter": "Sem versão para Windows 10, Mac, Linux ou celular (segundo o site)"
          },
          {
            "Plataforma": "PC mínimo",
            "Onde obter": "16 GB de RAM, GPU NVIDIA com 8 GB de VRAM, 25 GB livres"
          },
          {
            "Plataforma": "PC recomendado",
            "Onde obter": "32 GB de RAM, GPU NVIDIA com 16 GB de VRAM, 40 GB livres"
          },
          {
            "Plataforma": "Site",
            "Onde obter": "[asiden.ai](https://asiden.ai)"
          },
          {
            "Plataforma": "Política de privacidade",
            "Onde obter": "[Aviso de privacidade](https://asiden.ai/privacy/) (atualizado em 3 de dezembro de 2026)"
          }
        ],
        "note": "Versão analisada: 0.34.12, lançada em 3 de dezembro de 2026, a entrada mais recente do registro de alterações; portanto, nenhum aviso de abandono se aplica. A configuração exige conexão com a internet; o requisito de GPU publicado é NVIDIA, e o site diz que o app verifica seu hardware na primeira execução. Edição da Steam: segundo a página, o app base inclui o modelo menor Gemma 4 E2B, e um pacote opcional gratuito, o Enhanced Model Pack (Gemma 4 E4B), acrescenta cerca de 6,1 GB de arquivos de modelo baixados pela Steam."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preços",
        "content": [
          "**O app custa US$ 10 uma única vez durante o acesso antecipado: uma compra, não uma assinatura nem um teste, com conversas locais ilimitadas depois.** O site chama isso de preço de acesso antecipado e diz que ele pode mudar, enquanto o que você já comprou continua seu.",
          "Plus (US$ 15 por mês, 4.000 Sparks por mês pago) e Premium (US$ 30 por mês, 9.600 Sparks) são opcionais e acrescentam chat, voz, visão e vídeo gerenciados na nuvem. Os Sparks pagam esses recursos na nuvem; o uso local não os gasta. Os planos pagos na nuvem são limitados a 100 assinantes durante o acesso antecipado, e o site lista preços apenas em dólares americanos.",
          "A edição da Steam custa US$ 9,99 na loja dos EUA e cobre o app local. Os recursos na nuvem usam Sparks pré-pagos comprados com a Carteira Steam, segundo a página da Steam, sem assinatura, renovação automática nem recarga automática; a página da Steam indica, para as vozes na nuvem da ElevenLabs, uma cota separada de acesso antecipado de 30.000 caracteres por mês. Os termos no site do fabricante (versão 2.12) dizem que os planos de nuvem do site não podem ser conectados à edição da Steam, enquanto o contrato de licença hospedado na Steam (versão 2.9) diz que um plano existente elegível pode ser conectado; confira antes de comprar. Uma compra no Itch.io já cobre o app local."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos indicados pelo desenvolvedor",
        "content": [
          "**Tudo a seguir vem do asiden.ai e do registro de alterações; nada foi testado.**"
        ],
        "items": [
          "**Personagens.** Modelos 3D, visuais Live2D de Lily e Sasha (versão 0.32.0, 17 de outubro de 2026) e modelos VRM importados; aparência, personalidade e memórias são configurações separadas.",
          "**Memória.** Memórias resumidas salvas no seu disco, que você pode ver, corrigir, ampliar e redefinir por companheiro; o site avisa que não há garantia de que a lembrança esteja correta.",
          "**Percepção de tela.** Opcional: recorte uma região ou ative a visão contínua nas configurações. O site menciona reconhecimento de jogos e pacotes de wiki de jogos para baixar, com cobertura que varia conforme o jogo.",
          "**Conversa proativa.** A tagarelice vai de «Reservado» a «Sem parar», e «Pausar» impede o companheiro de ouvir, observar e responder.",
          "**Voz.** Entrada de microfone com aperte para falar ou mãos livres; as vozes de estúdio na nuvem são limitadas a 30.000 caracteres por conta a cada mês civil, e as vozes locais continuam disponíveis."
        ],
        "note": "A versão instalada é que decide o que funciona."
      },
      "privacy": {
        "id": "privacy",
        "title": "Política de privacidade e fluxo de dados",
        "content": [
          "**O aviso de privacidade (atualizado pela última vez em 3 de dezembro de 2026) diz que o Asiden é local por padrão: chat, memória e contexto de tela locais ficam no seu PC, e as informações só saem dele quando você escolhe um recurso de rede, como ativação, compra, chat na nuvem, voz na nuvem ou visão na nuvem.**",
          "As solicitações gerenciadas na nuvem passam pelo proxy do criador, hospedado no Microsoft Azure no Reino Unido, até a Venice AI ou o OpenRouter e um provedor de modelos a jusante; a voz na nuvem vai para a ElevenLabs. Segundo o aviso, o proxy foi projetado para não guardar o conteúdo de prompts e respostas e o conteúdo das conversas não é usado para treinar os modelos do próprio criador, mas o aviso também diz que isso não é criptografia de ponta a ponta e que os provedores aplicam a própria retenção. Uma solicitação na nuvem pode incluir memórias salvas relevantes e, se você ativou, uma captura de tela selecionada. A visão de tela local fica desligada até você ativá-la, e a visão na nuvem fica desligada por padrão. A edição da Steam difere em um ponto: segundo o aviso de privacidade (atualizado em 3 de dezembro de 2026), ela conecta a carteira de Sparks ao iniciar, inclusive quando o chat local está selecionado, usando seu ID da Steam, a comprovação de que você possui o app, um tíquete de autenticação de curta duração e um identificador de instalação, que o serviço do fabricante verifica com a Steam. Nas compras de Sparks, a Steam recebe o endereço IP da sua conexão para verificar a compra. Segundo a página da Steam, não é preciso uma conta Asiden separada para o uso local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O Asiden é de código fechado, então nada disso pode ser verificado no código, e a PromptQuorum não inspecionou o tráfego de rede. Conversas com um companheiro podem ser pessoais: leia no aviso o que uma solicitação na nuvem pode conter antes de ativar os recursos na nuvem."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é indicado",
        "items": [
          "**Jogadores e usuários de desktop com Windows 11 e GPU NVIDIA de 8 GB de VRAM ou mais** que querem um personagem que comente o que jogam ou fazem.",
          "**Pessoas que querem chat e memória priorizando o local**, sem cobrança por mensagem, e aceitam software em acesso antecipado.",
          "**Usuários com hardware mais modesto que aceitam IA na nuvem** e usariam Plus ou Premium no lugar do modelo local."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Comportamento na prática.** Qualidade das respostas e da voz, velocidade, uso de VRAM, funcionamento offline e efeito nos jogos não foram testados.",
          "**Privacidade na prática.** As afirmações vêm do aviso e do site do criador; nenhum tráfego de rede foi inspecionado e nenhuma auditoria independente foi encontrada.",
          "**Placas AMD e Intel.** O requisito publicado é uma GPU NVIDIA; o site diz apenas que o app mede o seu hardware na primeira execução.",
          "**Página do Itch.io.** Ela é vinculada no site, mas estava atrás de uma verificação anti-bots e não foi lida.",
          "**Edição da Steam.** A página da loja e o contrato de licença da Steam foram lidos, mas a versão da Steam não foi instalada; os preços dos pacotes de Sparks, o número da build da Steam e as notícias da Steam não constavam nas páginas lidas, e a página da Steam indica apenas inglês, enquanto o site menciona 12 idiomas do app.",
          "**Código-fonte e assinatura.** O app é de código fechado, sem repositório público; o instalador é descrito como assinado e com soma de verificação publicada, mas nenhum dos dois foi verificado aqui.",
          "**Recursos de segurança.** A página de segurança descreve verificações de crise no dispositivo e uma resposta fixa; sua eficácia não foi testada, e o app não é um terapeuta nem um serviço de emergência."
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
            "App": "[Backyard AI (encerrado)](/pt/power-local-llm/backyard-ai-review-local-roleplay)",
            "Plataformas": "Windows, macOS",
            "Preço / licença": "Freemium / Código fechado",
            "Diferença principal": "Cliente de desktop local para chat de personagens e roleplay"
          },
          {
            "App": "[RisuAI](/pt/power-local-llm/risuai-review)",
            "Plataformas": "Web, Windows, macOS, Linux",
            "Preço / licença": "Grátis / GPL 3.0",
            "Diferença principal": "Interface de chat de roleplay de código aberto"
          },
          {
            "App": "[Castmates](/pt/power-local-llm/castmates-review)",
            "Plataformas": "iOS",
            "Preço / licença": "Freemium / Código fechado",
            "Diferença principal": "Chat de personagens offline no iPhone"
          }
        ],
        "note": "Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar o Asiden sem assinatura?",
            "a": "Sim. As assinaturas só liberam recursos gerenciados na nuvem, e segundo o criador, cancelar mantém no seu PC o app, o modo local e as suas memórias. Memórias relevantes podem já ter sido incluídas em solicitações anteriores na nuvem."
          },
          {
            "q": "O Asiden está na Steam?",
            "a": "Sim. A edição da Steam está em acesso antecipado desde 15 de novembro de 2026, por US$ 9,99 na loja dos EUA. Segundo a página da loja, ela cobre o app local, usa Sparks pré-pagos comprados com a Carteira Steam para os recursos opcionais na nuvem e não exige conta Asiden separada para o uso local. A página da Steam indica a Asiden Labs LTD como desenvolvedora e o Windows 11 como única plataforma."
          },
          {
            "q": "O Asiden é adequado para crianças?",
            "a": "Não. Segundo o criador, o app é para adultos com 18 anos ou mais e se baseia em autodeclaração, não em verificação de idade."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Asiden é um companheiro jovem e atualizado com frequência para Windows 11, cuja proposta é chat e memória locais por um preço único, com IA paga na nuvem como opção. Seus limites são o acesso antecipado, um desenvolvedor solo, o código fechado, um modo local só com NVIDIA, um download muito grande e afirmações de privacidade e segurança que vêm do próprio criador. Serve a usuários de Windows com hardware NVIDIA que queiram testar um companheiro persistente; quem precisa de código aberto ou de outras plataformas deve comparar o [RisuAI](/pt/power-local-llm/risuai-review) ou o [Backyard AI (encerrado)](/pt/power-local-llm/backyard-ai-review-local-roleplay)."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Asiden](https://asiden.ai) — descrição do produto, área de download, requisitos e registro de alterações, consultados em 7 de dezembro de 2026.",
          "[Preços do Asiden](https://asiden.ai/pricing/) — preço do app, planos Plus e Premium, Sparks e limites do acesso antecipado; atualizado em 30 de novembro de 2026.",
          "[Requisitos de sistema do Asiden](https://asiden.ai/system-requirements/) — PC mínimo e recomendado e o download da primeira execução; atualizado em 18 de novembro de 2026.",
          "[Aviso de privacidade do Asiden](https://asiden.ai/privacy/) — fluxo de dados local e na nuvem, provedores e retenção; atualizado pela última vez em 3 de dezembro de 2026.",
          "[Protocolo de segurança e crise do Asiden](https://asiden.ai/safety/) — uso apenas por adultos e tratamento de crises; versão 1.0, 1º de agosto de 2026.",
          "[Termos de uso do Asiden](https://asiden.ai/terms/) — termos de licença, versão 2.12, 8 de novembro de 2026.",
          "[Asiden na Steam](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=brazilian) — página da loja da edição em acesso antecipado, consultada em 7 de dezembro de 2026.",
          "[Contrato de licença de usuário final do Asiden na Steam](https://store.steampowered.com/eula/5130370_eula_0) — termos de licença da edição da Steam, versão 2.9, 5 de setembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Backyard AI (encerrado)](/pt/power-local-llm/backyard-ai-review-local-roleplay) — serviço encerrado; a análise explica o que aconteceu.",
          "[Análise do RisuAI](/pt/power-local-llm/risuai-review) — uma interface de chat de roleplay de código aberto.",
          "[Análise do Castmates](/pt/power-local-llm/castmates-review) — um app de chat de personagens com IA offline para iPhone.",
          "[SillyTavern vs Agnai vs RisuAI](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — uma comparação de interfaces locais de roleplay."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-07",
    "next_refresh_due": "2027-04-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/asiden-review-hero-ar.webp",
    "title": "مراجعة Asiden: رفيق ذكاء اصطناعي لسطح مكتب Windows 11 بتشغيل محلي وذكاء سحابي اختياري",
    "seoTitle": "مراجعة Asiden: رفيق ذكاء اصطناعي لـ Windows 11 محلي",
    "intro": "Asiden رفيق ذكاء اصطناعي لسطح مكتب Windows 11 في مرحلة الوصول المبكر من شركة Asiden Labs Ltd، ويصفها موقعها بأنها مطوّر منفرد. بحسب الجهة المطوّرة، تعمل المحادثة والذاكرة والصوت ورؤية الشاشة محلياً على بطاقة رسوميات NVIDIA، مع ذكاء اصطناعي سحابي مدفوع اختياري. تعكس هذه المراجعة موقع asiden.ai وصفحات الأسعار والخصوصية والسلامة وسجل التغييرات، كما فُحصت في 7 ديسمبر 2026.",
    "metaDescription": "مراجعة Asiden: رفيق ذكاء اصطناعي لسطح مكتب Windows 11 بشخصيات 3D وLive2D ومحادثة وذاكرة محليتين وذكاء سحابي اختياري. وما لم يُتحقق منه.",
    "twitterDescription": "مراجعة Asiden: رفيق ذكاء اصطناعي مغلق المصدر لـ Windows 11 وبطاقات NVIDIA. ما يعمل محلياً وما ترسله الخطط السحابية خارج الحاسوب وتكلفته وما لم يُتحقق منه.",
    "audience": "مستخدمو Windows 11 الذين يملكون بطاقة NVIDIA ويريدون معرفة تكلفة Asiden وما يبقى على الحاسوب وما تضيفه الخطط السحابية وأي الادعاءات تدعمها المصادر.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Asiden",
    "targetKeywords": [
      "مراجعة asiden",
      "asiden رفيق ذكاء اصطناعي",
      "رفيق ذكاء اصطناعي لسطح المكتب windows 11",
      "رفيق ذكاء اصطناعي محلي بطاقة nvidia",
      "رفيق ذكاء اصطناعي برؤية الشاشة",
      "رفيق ذكاء اصطناعي live2d windows",
      "asiden مقابل backyard ai"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Windows 11 PC"
    ],
    "leadAnswerBlock": "**Asiden تطبيق رفيق لـ Windows 11 مغلق المصدر في مرحلة الوصول المبكر، بشخصيات 3D وLive2D، ويُبقي المحادثة والذاكرة على حاسوبك افتراضياً بحسب الجهة المطوّرة.** **يحتاج الوضع المحلي إلى بطاقة NVIDIA بذاكرة VRAM قدرها 8 GB، وتُرسل الميزات السحابية الاختيارية بيانات خارج الحاسوب.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Asiden محادثاتي على حاسوبي؟",
        "answer": "بحسب الجهة المطوّرة، نعم في الوضع المحلي: تبقى المحادثات والذكريات وسياق الشاشة على الحاسوب، ولا يُستخدم مسار سحابي إلا إذا فعّلته. لم يُختبر شيء هنا.",
        "bullets": [
          "نظام Windows 11 بإصدار 64 بت فقط، عبر مثبّت موقّع من [asiden.ai](https://asiden.ai) أو عبر نسخة Steam (وصول مبكر منذ 15 نوفمبر 2026)؛ ولا توجد نسخة لأنظمة Mac أو Linux أو الهاتف أو Windows 10.",
          "يحتاج الوضع المحلي إلى بطاقة NVIDIA وذاكرة RAM بسعة 16 GB وتنزيل نموذج بحجم 4-19 GB عند التشغيل الأول.",
          "التطبيق يُشترى مرة واحدة، أما الخطتان السحابيتان Plus وPremium فاشتراكان شهريان اختياريان."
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
        "label": "ما هو Asiden؟",
        "anchor": "what-is-asiden"
      },
      {
        "label": "أين تعمل محادثاتك",
        "anchor": "where-it-runs"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "الأسعار",
        "anchor": "pricing"
      },
      {
        "label": "الميزات التي يذكرها المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "سياسة الخصوصية وتدفق البيانات",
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
            "text": "Asiden رفيق مغلق المصدر لسطح مكتب Windows 11 يعرض شخصية 3D أو Live2D، ويتذكر ما تخبره به، ويستطيع النظر إلى شاشتك عندما تسمح له."
          },
          {
            "type": "plain-terms",
            "text": "تشتري مفتاح ترخيص وتثبّت برنامج Windows كبيراً وموقّعاً، فينزّل نموذج لغة محلياً واحداً يناسب بطاقتك الرسومية. بعد الإعداد يمكن أن تعمل المحادثة والذاكرة والصوت ورؤية الشاشة دون اتصال، وتضيف الخطط السحابية المدفوعة نماذج مستضافة."
          }
        ],
        "items": [
          "الجهة المطوّرة: Asiden Labs Ltd، شركة مسجّلة في إنجلترا وويلز، ويصفها موقعها بأنها مطوّر منفرد؛ والمنتج برنامج في مرحلة الوصول المبكر.",
          "وتيرة التحديث: يمتد سجل التغييرات من الإصدار 0.24.0 في 7 سبتمبر 2026 إلى الإصدار 0.34.12 في 3 ديسمبر 2026.",
          "الشخصيات: أربعة رفقاء رئيسيين (Mei وLily وJae وSasha)، وعشرة قوالب شخصية إضافية، ومعالج لشخصية مخصصة؛ ولـ Lily وSasha مظهر Live2D أيضاً.",
          "Steam: بحسب صفحة المتجر، نسخة Steam في مرحلة الوصول المبكر منذ 15 نوفمبر 2026 بسعر 9.99 دولاراً في المتجر الأمريكي؛ وهي تشمل التطبيق المحلي، وتستخدم الميزات السحابية وحدات Sparks مسبقة الدفع تُشترى عبر محفظة Steam. أما نسختا الموقع وItch.io فهما عمليتا شراء منفصلتان."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى asiden.ai وصفحاته القانونية المرتبطة وصفحة متجر Steam (بما فيها اتفاقية ترخيص المستخدم النهائي في Steam)، كما فُحصت في 7 ديسمبر 2026. ولم تتضمن استخداماً عملياً ولا فحصاً للشبكة ولا اختبارات أداء، ولم تُثبَّت نسخة Steam."
          }
        ]
      },
      "overview": {
        "id": "what-is-asiden",
        "title": "ما هو Asiden؟",
        "content": [
          "**Asiden رفيق لسطح مكتب Windows 11: شخصية لها اسم تقيم على سطح مكتبك، وتتحدث بالنص أو الصوت، وتكوّن ذكريات مع الوقت، ويمكنها النظر إلى شاشتك عندما تختار ذلك.** يعرض الموقع أربعة رفقاء رئيسيين هم Mei وLily وJae وSasha، لكل منهم وصف موجز لشخصيته، إضافة إلى عشرة قوالب شخصية ومعالج لكتابة شخصيتك الخاصة.",
          "الجهة المطوّرة هي Asiden Labs Ltd (رقم الشركة 17312549، مسجّلة في إنجلترا وويلز). التطبيق للبالغين الذين تبلغ أعمارهم 18 عاماً أو أكثر؛ وتقول صفحة السلامة إنه يعتمد الإقرار الذاتي بالعمر لا التحقق منه، وتحظر الشروط المحتوى الجنسي الصريح."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "أين تعمل محادثاتك",
        "content": [
          "**يعمل Asiden افتراضياً على حاسوبك: تقول الجهة المطوّرة إن المحادثة والذاكرة والصوت ورؤية الشاشة المحلية تُبقي محادثاتك وسياق الشاشة على الجهاز، والنماذج السحابية اختيارية.**"
        ],
        "items": [
          "**النموذج المحلي.** عند التشغيل الأول يقيس التطبيق بطاقتك الرسومية ويوصي بنموذج Gemma واحد للمحادثة ورؤية الشاشة معاً. حجم التنزيل نحو 4-19 GB، ويحتاج التفعيل وهذا التنزيل إلى اتصال بالإنترنت.",
          "**دون اتصال.** بعد التفعيل والإعداد تقول الجهة المطوّرة إن المحادثة والذكريات والصوت والرؤية المحلية تواصل العمل دون اتصال؛ أما التحديثات والتنزيلات وعمليات البحث على الويب فما زالت تحتاج إلى اتصال.",
          "**الصوت والفيديو محلياً.** أضاف الإصدار 0.31.0 (9 أكتوبر 2026) خدمة Pocket، وهي 23 صوتاً ذكورياً وأنثوياً تعمل محلياً؛ وأضاف الإصدار 0.26.0 تحليل الفيديو محلياً بنموذج Gemma متوافق.",
          "**السحابة، اختيارية.** تضيف Plus وPremium محادثة وصوتاً ورؤية وفيديو مستضافة تُدفع بوحدات Sparks؛ وما ترسله هذه الطلبات مذكور في قسم الخصوصية أدناه."
        ],
        "note": "يقول الموقع إن الأداء يعتمد على حاسوبك وعبء العمل، وإن نموذجاً محلياً كبيراً ولعبة مرهقة يتنافسان على البطاقة الرسومية نفسها. لم تختبر هذه المراجعة السرعة ولا استهلاك VRAM ولا الأثر على الألعاب."
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "columns": [
          "المنصة",
          "مكان الحصول عليه"
        ],
        "rows": [
          {
            "المنصة": "Windows 11 (64 بت)",
            "مكان الحصول عليه": "[مثبّت موقّع](https://asiden.ai/#download)، 4.18 GB؛ يلزم مفتاح ترخيص مدفوع"
          },
          {
            "المنصة": "Steam",
            "مكان الحصول عليه": "[صفحة المتجر](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=arabic) (وصول مبكر منذ 15 نوفمبر 2026؛ 9.99 دولاراً في المتجر الأمريكي)"
          },
          {
            "المنصة": "Itch.io",
            "مكان الحصول عليه": "[صفحة Itch.io](https://daf1.itch.io/asiden) (مرتبطة من الموقع؛ لم تُفتح هنا)"
          },
          {
            "المنصة": "أنظمة أخرى",
            "مكان الحصول عليه": "لا نسخة لـ Windows 10 أو Mac أو Linux أو الهاتف (بحسب الموقع)"
          },
          {
            "المنصة": "الحد الأدنى",
            "مكان الحصول عليه": "RAM 16 GB وبطاقة NVIDIA بذاكرة VRAM 8 GB ومساحة حرة 25 GB"
          },
          {
            "المنصة": "الموصى به",
            "مكان الحصول عليه": "RAM 32 GB وبطاقة NVIDIA بذاكرة VRAM 16 GB ومساحة حرة 40 GB"
          },
          {
            "المنصة": "الموقع",
            "مكان الحصول عليه": "[asiden.ai](https://asiden.ai)"
          },
          {
            "المنصة": "سياسة الخصوصية",
            "مكان الحصول عليه": "[إشعار الخصوصية](https://asiden.ai/privacy/) (محدّث في 3 ديسمبر 2026)"
          }
        ],
        "note": "الإصدار المراجَع: 0.34.12 الذي صدر في 3 ديسمبر 2026، وهو أحدث إدخال في سجل التغييرات، لذا لا ينطبق تحذير التوقف عن الصيانة. يحتاج الإعداد إلى اتصال بالإنترنت؛ ومتطلب بطاقة الرسوميات المنشور هو NVIDIA، ويقول الموقع إن التطبيق يفحص عتادك عند أول تشغيل. نسخة Steam: بحسب صفحتها يتضمن التطبيق الأساسي النموذج الأصغر Gemma 4 E2B، وتتوفر حزمة اختيارية مجانية هي Enhanced Model Pack (Gemma 4 E4B) تضيف نحو 6.1 GB من ملفات النموذج تُنزَّل عبر Steam."
      },
      "pricing": {
        "id": "pricing",
        "title": "الأسعار",
        "content": [
          "**يكلّف التطبيق 10 دولارات مرة واحدة خلال الوصول المبكر: شراء لا اشتراك ولا نسخة تجريبية، مع محادثات محلية غير محدودة بعد ذلك.** يسمّي الموقع هذا سعر الوصول المبكر ويقول إنه قد يتغير، مع بقاء ما اشتريته ملكاً لك.",
          "خطتا Plus (15 دولاراً شهرياً، و4,000 وحدة Sparks لكل شهر مدفوع) وPremium (30 دولاراً شهرياً، و9,600 وحدة Sparks) اختياريتان وتضيفان محادثة وصوتاً ورؤية وفيديو سحابية مُدارة. تدفع وحدات Sparks مقابل هذه الميزات السحابية، ولا يستهلكها الاستخدام المحلي. الخطط السحابية المدفوعة محدودة بـ 100 مشترك خلال الوصول المبكر، ويعرض الموقع الأسعار بالدولار الأمريكي فقط.",
          "تبلغ تكلفة نسخة Steam 9.99 دولاراً في المتجر الأمريكي، وتشمل التطبيق المحلي. وتستخدم ميزاتها السحابية وحدات Sparks مسبقة الدفع تُشترى عبر محفظة Steam، وبحسب صفحة Steam دون اشتراك أو تجديد تلقائي أو شحن تلقائي؛ وتذكر صفحة Steam حصة وصول مبكر منفصلة قدرها 30,000 حرف شهرياً لأصوات ElevenLabs السحابية. وتقول شروط موقع الصانع (الإصدار 2.12) إن خطط الموقع السحابية لا يمكن ربطها بنسخة Steam، بينما تقول اتفاقية الترخيص المستضافة على Steam (الإصدار 2.9) إن الخطة القائمة المؤهلة يمكن ربطها؛ لذا تحقق قبل الشراء. ويغطي الشراء من Itch.io التطبيق المحلي أصلاً."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي يذكرها المطوّر",
        "content": [
          "**كل ما يلي مصدره asiden.ai وسجل تغييراته، ولم يُختبر شيء منه.**"
        ],
        "items": [
          "**الشخصيات.** نماذج 3D ومظهر Live2D لـ Lily وSasha (الإصدار 0.32.0، 17 أكتوبر 2026) ونماذج VRM المستوردة؛ والمظهر والشخصية والذكريات إعدادات منفصلة.",
          "**الذاكرة.** ذكريات ملخّصة تُحفظ على قرصك ويمكنك الاطلاع عليها وتصحيحها وإضافة المزيد إليها وإعادة ضبطها لكل رفيق؛ وينبّه الموقع إلى أن صحة التذكّر غير مضمونة.",
          "**إدراك الشاشة.** اختياري: اقتطع منطقة أو فعّل الرؤية المستمرة من الإعدادات. يذكر الموقع التعرف على الألعاب وحزم ويكي ألعاب قابلة للتنزيل، وتختلف التغطية بحسب اللعبة.",
          "**المحادثة المبادِرة.** تتراوح الثرثرة من «متحفظ» إلى «بلا توقف»، ويمنع «إيقاف مؤقت» الرفيق من الاستماع والمشاهدة والرد.",
          "**الصوت.** إدخال بالميكروفون بالضغط للتحدث أو دون استخدام اليدين؛ وتقتصر أصوات الاستوديو السحابية على 30,000 حرف لكل حساب في الشهر التقويمي، وتبقى الأصوات المحلية متاحة."
        ],
        "note": "النسخة المثبّتة هي المرجع النهائي لما يعمل فعلاً."
      },
      "privacy": {
        "id": "privacy",
        "title": "سياسة الخصوصية وتدفق البيانات",
        "content": [
          "**يقول إشعار الخصوصية (آخر تحديث في 3 ديسمبر 2026) إن Asiden محلي افتراضياً: تبقى المحادثة والذاكرة وسياق الشاشة المحلية على حاسوبك، ولا تغادره المعلومات إلا عندما تختار ميزة تستخدم الشبكة مثل التفعيل أو الشراء أو المحادثة السحابية أو الصوت السحابي أو الرؤية السحابية.**",
          "تمر الطلبات السحابية المُدارة عبر وكيل الجهة المطوّرة المستضاف على Microsoft Azure في المملكة المتحدة إلى Venice AI أو OpenRouter ثم إلى مزوّد النموذج اللاحق؛ ويذهب الصوت السحابي إلى ElevenLabs. يقول الإشعار إن الوكيل مصمَّم لعدم حفظ محتوى الأوامر والردود وإن محتوى المحادثات لا يُستخدم لتدريب نماذج الجهة المطوّرة نفسها، لكنه يقول أيضاً إن هذا ليس تشفيراً من طرف إلى طرف وإن المزوّدين يطبقون سياسات الاحتفاظ الخاصة بهم. قد يتضمن الطلب السحابي ذكريات محفوظة ذات صلة، ولقطة شاشة مختارة إذا فعّلت ذلك. رؤية الشاشة المحلية متوقفة حتى تفعّلها، والرؤية السحابية متوقفة افتراضياً. تختلف نسخة Steam في نقطة واحدة: بحسب إشعار الخصوصية (المحدّث في 3 ديسمبر 2026)، تربط محفظة Sparks تلقائياً عند التشغيل، حتى عند اختيار المحادثة المحلية، باستخدام معرّف Steam الخاص بك والتحقق من امتلاكك التطبيق وتذكرة مصادقة قصيرة الأجل ومعرّف التثبيت، وتتحقق خدمة الصانع منها لدى Steam. وعند شراء وحدات Sparks تتلقى Steam عنوان IP لاتصالك للتحقق من الشراء. وبحسب صفحة Steam، لا يلزم حساب Asiden منفصل للاستخدام المحلي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Asiden مغلق المصدر، لذا لا يمكن التحقق من أي من هذا في الشيفرة، ولم تفحص PromptQuorum حركة الشبكة. قد تكون المحادثات مع الرفيق شخصية: اقرأ في الإشعار ما قد يحتويه الطلب السحابي قبل تفعيل الميزات السحابية."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**لاعبو Windows 11 ومستخدمو سطح المكتب الذين يملكون بطاقة NVIDIA بذاكرة VRAM لا تقل عن 8 GB** ويريدون شخصية تعلّق على ما يلعبونه أو يعملون عليه.",
          "**من يريدون محادثة وذاكرة محليتين أولاً** دون رسوم لكل رسالة ويقبلون برنامجاً في مرحلة الوصول المبكر.",
          "**أصحاب العتاد الأضعف المرتاحون للذكاء الاصطناعي السحابي** ممن سيستخدمون Plus أو Premium بدل النموذج المحلي."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السلوك عملياً.** لم تُختبر جودة الإجابات والصوت ولا السرعة واستهلاك VRAM ولا العمل دون اتصال ولا الأثر على الألعاب.",
          "**الخصوصية عملياً.** تأتي العبارات من إشعار الجهة المطوّرة وموقعها؛ لم تُفحص حركة الشبكة ولم يُعثر على تدقيق مستقل.",
          "**بطاقات AMD وIntel.** المتطلب المنشور هو بطاقة NVIDIA؛ ويقول الموقع فقط إن التطبيق يقيس عتادك عند التشغيل الأول.",
          "**صفحة Itch.io.** هي مرتبطة من الموقع لكنها كانت خلف فحص للروبوتات فلم تُقرأ.",
          "**نسخة Steam.** قُرئت صفحة المتجر واتفاقية ترخيص Steam، لكن لم تُثبَّت نسخة Steam؛ ولم تظهر في الصفحات المقروءة أسعار حزم Sparks ولا رقم إصدار Steam ولا أخبار Steam، وتذكر صفحة Steam الإنجليزية فقط بينما يذكر الموقع 12 لغة للتطبيق.",
          "**الشيفرة المصدرية والتوقيع.** التطبيق مغلق المصدر ولا مستودع عاماً له؛ ويُوصف المثبّت بأنه موقّع بمجموع تحقق منشور، لكن لم يُتحقق من أي منهما هنا.",
          "**ميزات السلامة.** تصف صفحة السلامة فحوص الأزمات على الجهاز واستجابة ثابتة؛ ولم تُختبر فعاليتها، والتطبيق ليس معالجاً نفسياً ولا خدمة طوارئ."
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
            "التطبيق": "[Backyard AI (متوقف)](/ar/power-local-llm/backyard-ai-review-local-roleplay)",
            "المنصات": "Windows وmacOS",
            "السعر / الترخيص": "مجاني جزئياً / مغلق المصدر",
            "الفرق الرئيسي": "عميل سطح مكتب محلي لمحادثة الشخصيات ولعب الأدوار"
          },
          {
            "التطبيق": "[RisuAI](/ar/power-local-llm/risuai-review)",
            "المنصات": "ويب وWindows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / GPL 3.0",
            "الفرق الرئيسي": "واجهة محادثة مفتوحة المصدر للعب الأدوار"
          },
          {
            "التطبيق": "[Castmates](/ar/power-local-llm/castmates-review)",
            "المنصات": "iOS",
            "السعر / الترخيص": "مجاني جزئياً / مغلق المصدر",
            "الفرق الرئيسي": "محادثة شخصيات دون إنترنت على iPhone"
          }
        ],
        "note": "تتغير تفاصيل المنافسين كثيراً؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكنني استخدام Asiden دون اشتراك؟",
            "a": "نعم. الاشتراكات تفتح الميزات السحابية المُدارة فقط، وتقول الجهة المطوّرة إن إلغاءها يُبقي التطبيق والوضع المحلي وذكرياتك على حاسوبك. وقد تكون ذكريات ذات صلة قد أُدرجت في طلبات سحابية سابقة."
          },
          {
            "q": "هل Asiden على Steam؟",
            "a": "نعم. نسخة Steam في مرحلة الوصول المبكر منذ 15 نوفمبر 2026 بسعر 9.99 دولاراً في المتجر الأمريكي. وبحسب صفحة المتجر تشمل التطبيق المحلي، وتستخدم وحدات Sparks مسبقة الدفع تُشترى عبر محفظة Steam للميزات السحابية الاختيارية، ولا تتطلب حساب Asiden منفصلاً للاستخدام المحلي. وتذكر صفحة Steam أن المطوّر هو Asiden Labs LTD وأن المنصة الوحيدة هي Windows 11."
          },
          {
            "q": "هل Asiden مناسب للأطفال؟",
            "a": "لا. تقول الجهة المطوّرة إنه للبالغين الذين تبلغ أعمارهم 18 عاماً أو أكثر ويعتمد على الإقرار الذاتي لا على التحقق من العمر."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Asiden رفيق شاب لـ Windows 11 يُحدَّث كثيراً، وعرضه محادثة وذاكرة محليتان بسعر لمرة واحدة مع ذكاء اصطناعي سحابي مدفوع كخيار. حدوده هي الوصول المبكر ومطوّر منفرد والشيفرة المغلقة ووضع محلي لا يعمل إلا على NVIDIA وتنزيل كبير جداً وعبارات الخصوصية والسلامة التي مصدرها الجهة المطوّرة. يناسب مستخدمي Windows الذين يملكون عتاد NVIDIA ويريدون تجربة رفيق دائم؛ ومن يحتاج إلى مصدر مفتوح أو منصات أخرى فعليه مقارنة [RisuAI](/ar/power-local-llm/risuai-review) أو [Backyard AI (متوقف)](/ar/power-local-llm/backyard-ai-review-local-roleplay)."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Asiden](https://asiden.ai) — وصف المنتج وقسم التنزيل والمتطلبات وسجل التغييرات، فُحصت في 7 ديسمبر 2026.",
          "[أسعار Asiden](https://asiden.ai/pricing/) — سعر التطبيق وخطتا Plus وPremium ووحدات Sparks وحدود الوصول المبكر؛ محدّثة في 30 نوفمبر 2026.",
          "[متطلبات نظام Asiden](https://asiden.ai/system-requirements/) — الحاسوب الأدنى والموصى به وتنزيل التشغيل الأول؛ محدّثة في 18 نوفمبر 2026.",
          "[إشعار خصوصية Asiden](https://asiden.ai/privacy/) — تدفق البيانات محلياً وسحابياً والمزوّدون والاحتفاظ؛ آخر تحديث في 3 ديسمبر 2026.",
          "[بروتوكول السلامة والأزمات في Asiden](https://asiden.ai/safety/) — الاستخدام للبالغين فقط والتعامل مع الأزمات؛ الإصدار 1.0، 1 أغسطس 2026.",
          "[شروط استخدام Asiden](https://asiden.ai/terms/) — شروط الترخيص، الإصدار 2.12، 8 نوفمبر 2026.",
          "[Asiden على Steam](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=arabic) — صفحة متجر نسخة الوصول المبكر، فُحصت في 7 ديسمبر 2026.",
          "[اتفاقية ترخيص المستخدم النهائي لـ Asiden على Steam](https://store.steampowered.com/eula/5130370_eula_0) — شروط ترخيص نسخة Steam، الإصدار 2.9، 5 سبتمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Backyard AI (متوقف)](/ar/power-local-llm/backyard-ai-review-local-roleplay) — توقفت الخدمة؛ وتشرح المراجعة ما حدث.",
          "[مراجعة RisuAI](/ar/power-local-llm/risuai-review) — واجهة محادثة مفتوحة المصدر للعب الأدوار.",
          "[مراجعة Castmates](/ar/power-local-llm/castmates-review) — تطبيق محادثة شخصيات بالذكاء الاصطناعي دون إنترنت لـ iPhone.",
          "[SillyTavern vs Agnai vs RisuAI](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — مقارنة بين واجهات لعب الأدوار المحلية."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-07",
    "next_refresh_due": "2027-04-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/asiden-review-hero-zh.webp",
    "title": "Asiden 评测：支持本地运行、可选云端 AI 的 Windows 11 AI 桌面伴侣",
    "seoTitle": "Asiden 评测：Windows 11 AI 桌面伴侣",
    "intro": "Asiden 是 Asiden Labs Ltd 推出的 Windows 11 AI 桌面伴侣，目前处于抢先体验阶段，其官网称自己是独立开发者。据开发方称，聊天、记忆、语音和屏幕视觉可在 NVIDIA 显卡上本地运行，付费云端 AI 为可选项。本评测基于 2026 年 12 月 7 日查看的 asiden.ai、定价、隐私和安全页面以及更新日志。",
    "metaDescription": "Asiden 评测：支持 3D 与 Live2D 角色、本地聊天和记忆、可选云端 AI 的 Windows 11 AI 桌面伴侣。开发方怎么说，哪些内容未经核实。",
    "twitterDescription": "Asiden 评测：面向 NVIDIA 显卡的闭源 Windows 11 AI 伴侣。哪些功能在本地运行、云端套餐会把什么发送出 PC、价格如何，以及哪些内容未核实。",
    "audience": "使用 NVIDIA 显卡的 Windows 11 用户，想了解 Asiden 的价格、哪些数据留在 PC 上、云端套餐增加了什么，以及各来源能证实哪些说法。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Asiden 评测",
    "targetKeywords": [
      "asiden 评测",
      "asiden ai 伴侣",
      "windows 11 ai 桌面伴侣",
      "本地 ai 伴侣 nvidia 显卡",
      "带屏幕视觉的 ai 伴侣",
      "live2d ai 伴侣 windows",
      "asiden vs backyard ai"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Windows 11 PC"
    ],
    "leadAnswerBlock": "**Asiden 是一款闭源、处于抢先体验阶段的 Windows 11 伴侣应用，带有 3D 和 Live2D 角色，据开发方称，聊天和记忆默认保留在你的 PC 上。** **本地模式需要显存 8 GB 的 NVIDIA 显卡，可选的云端功能会把数据发送出 PC。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Asiden 会把我的对话保留在 PC 上吗？",
        "answer": "据开发方称，本地模式下会：对话、记忆和屏幕上下文都留在 PC 上，只有你主动开启时才会使用云端路径。本评测没有测试这一点。",
        "bullets": [
          "仅支持 64 位 Windows 11，可通过 [asiden.ai](https://asiden.ai) 的签名安装程序获取，也可使用 Steam 版（自 2026 年 11 月 15 日起抢先体验）；没有 Mac、Linux、手机或 Windows 10 版本。",
          "本地模式需要 NVIDIA 显卡、16 GB 内存，并在首次运行时下载 4-19 GB 的模型。",
          "应用为一次性买断；云端套餐 Plus 和 Premium 是可选的月度订阅。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "Asiden 是什么？",
        "anchor": "what-is-asiden"
      },
      {
        "label": "你的聊天在哪里运行",
        "anchor": "where-it-runs"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "价格",
        "anchor": "pricing"
      },
      {
        "label": "开发者列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "隐私政策与数据流向",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人使用",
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
            "text": "Asiden 是一款闭源的 Windows 11 桌面伴侣，会显示 3D 或 Live2D 角色，记住你告诉它的内容，并在你允许时查看你的屏幕。"
          },
          {
            "type": "plain-terms",
            "text": "你购买许可证密钥，安装一个体积很大的已签名 Windows 程序，它会下载一个与你显卡匹配的本地语言模型。设置完成后，聊天、记忆、语音和屏幕视觉可以离线运行；付费云端套餐则增加托管模型。"
          }
        ],
        "items": [
          "开发方：Asiden Labs Ltd，在英格兰和威尔士注册的公司，官网称其为独立开发者；产品属于抢先体验软件。",
          "更新节奏：更新日志从 2026 年 9 月 7 日的 0.24.0 版本一直列到 2026 年 12 月 3 日的 0.34.12 版本。",
          "角色：四位主打伴侣（Mei、Lily、Jae 和 Sasha）、另外十种性格预设，以及自定义性格向导；Lily 和 Sasha 还有 Live2D 外观。",
          "Steam：据商店页面，Steam 版自 2026 年 11 月 15 日起开放抢先体验，美国商店售价 9.99 美元；它包含本地应用，云端功能使用通过 Steam 钱包购买的预付 Sparks。官网版和 Itch.io 版是各自独立的购买。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 2026 年 12 月 7 日查看的 asiden.ai 及其链接的法律页面，以及 Steam 商店页面（包括 Steam 最终用户许可协议）。没有进行实际使用、网络抓包或基准测试，也没有安装 Steam 版。"
          }
        ]
      },
      "overview": {
        "id": "what-is-asiden",
        "title": "Asiden 是什么？",
        "content": [
          "**Asiden 是面向 Windows 11 的桌面伴侣：一个有名字的角色常驻你的桌面，可通过文字或语音交谈，随时间积累记忆，并在你选择时查看你的屏幕。** 官网介绍了四位主打伴侣 Mei、Lily、Jae 和 Sasha，各有简短的性格描述，另有十种性格预设和一个用于编写自定义性格的向导。",
          "开发方是 Asiden Labs Ltd（公司编号 17312549，在英格兰和威尔士注册）。该应用面向 18 岁及以上的成年人；安全页面称其采用年龄自我声明而非年龄核验，使用条款禁止露骨的性内容。"
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "你的聊天在哪里运行",
        "content": [
          "**默认情况下 Asiden 在你的 PC 上运行：开发方称，本地聊天、记忆、语音和屏幕视觉会把你的对话和屏幕上下文留在本机，云端模型为可选项。**"
        ],
        "items": [
          "**本地模型。** 首次运行时，应用会检测你的显卡，并推荐一个同时用于聊天和屏幕视觉的 Gemma 模型。下载约 4-19 GB，激活和下载都需要联网。",
          "**离线使用。** 开发方称，激活和设置完成后，本地聊天、记忆、语音和视觉无需联网即可继续使用；更新、下载和网页搜索仍需联网。",
          "**本地语音与视频。** 0.31.0 版本（2026 年 10 月 9 日）新增 Pocket，共 23 种在本地运行的男声和女声；0.26.0 版本新增了使用兼容的 Gemma 模型进行的本地视频分析。",
          "**云端（可选）。** Plus 和 Premium 增加托管的聊天、语音、视觉和视频，以 Sparks 计费；这些请求会发送哪些内容，见下文隐私部分。"
        ],
        "note": "官网称性能取决于你的 PC 和使用负载，大型本地模型与高负载游戏会争用同一块显卡。本评测没有测试速度、显存占用或对游戏的影响。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "columns": [
          "平台",
          "获取方式"
        ],
        "rows": [
          {
            "平台": "Windows 11（64 位）",
            "获取方式": "[已签名安装程序](https://asiden.ai/#download)，4.18 GB；需要付费许可证密钥"
          },
          {
            "平台": "Steam",
            "获取方式": "[商店页面](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=schinese)（自 2026 年 11 月 15 日起抢先体验；美国商店 9.99 美元）"
          },
          {
            "平台": "Itch.io",
            "获取方式": "[Itch.io 页面](https://daf1.itch.io/asiden)（官网有链接；本次未打开）"
          },
          {
            "平台": "其他系统",
            "获取方式": "没有 Windows 10、Mac、Linux 或手机版本（据官网）"
          },
          {
            "平台": "最低配置",
            "获取方式": "16 GB 内存，8 GB 显存的 NVIDIA 显卡，25 GB 可用空间"
          },
          {
            "平台": "推荐配置",
            "获取方式": "32 GB 内存，16 GB 显存的 NVIDIA 显卡，40 GB 可用空间"
          },
          {
            "平台": "官网",
            "获取方式": "[asiden.ai](https://asiden.ai)"
          },
          {
            "平台": "隐私政策",
            "获取方式": "[隐私声明](https://asiden.ai/privacy/)（2026 年 12 月 3 日更新）"
          }
        ],
        "note": "评测版本：0.34.12，发布于 2026 年 12 月 3 日，是更新日志中最新的一条，因此不适用“已停止维护”警告。设置过程需要联网；公布的显卡要求为 NVIDIA，官网称应用会在首次运行时检测你的硬件。Steam 版：据 Steam 页面，基础应用包含较小的 Gemma 4 E2B 模型，另有可选的免费 Enhanced Model Pack（Gemma 4 E4B），通过 Steam 额外下载约 6.1 GB 的模型文件。"
      },
      "pricing": {
        "id": "pricing",
        "title": "价格",
        "content": [
          "**应用在抢先体验期间一次性收费 10 美元：这是买断，不是订阅或试用，此后本地对话不限量。** 官网称这是抢先体验价格，可能调整，但已购买的内容仍然有效。",
          "Plus（每月 15 美元，每个付费月 4,000 Sparks）和 Premium（每月 30 美元，9,600 Sparks）为可选项，增加托管的云端聊天、语音、视觉和视频。Sparks 用于支付这些云端功能，本地使用不消耗。抢先体验期间，付费云端套餐限 100 名订阅者，官网仅以美元标价。",
          "Steam 版在美国商店售价 9.99 美元，包含本地应用。其云端功能使用通过 Steam 钱包购买的预付 Sparks，据 Steam 页面，没有订阅、自动续订或自动充值；Steam 页面为 ElevenLabs 云端语音列出了每月 30,000 个字符的单独抢先体验额度。厂商官网条款（2.12 版）称官网的云端套餐无法连接到 Steam 版，而 Steam 上托管的最终用户许可协议（2.9 版）称符合条件的现有套餐可以连接，因此购买前请先确认。在 Itch.io 购买已涵盖本地应用。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "开发者列出的功能",
        "content": [
          "**以下内容均来自 asiden.ai 及其更新日志，均未经测试。**"
        ],
        "items": [
          "**角色。** 3D 模型、Lily 和 Sasha 的 Live2D 外观（0.32.0 版本，2026 年 10 月 17 日）以及导入的 VRM 模型；外观、性格和记忆是相互独立的设置。",
          "**记忆。** 提炼后的记忆保存在你的硬盘上，可按伴侣查看、修正、补充和重置；官网提醒，不保证每次都能正确回忆。",
          "**屏幕感知。** 可选：框选一个区域，或在设置中开启持续视觉。官网提到游戏识别和可下载的游戏 Wiki 包，覆盖范围因游戏而异。",
          "**主动聊天。** 话多程度从“保守”到“不间断”，“暂停”可让伴侣停止聆听、观察和回复。",
          "**语音。** 支持按键说话或免提麦克风输入；云端录音室语音每个账户每个自然月限 30,000 个字符，本地语音仍可使用。"
        ],
        "note": "实际可用的功能以安装的版本为准。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私政策与数据流向",
        "content": [
          "**隐私声明（最后更新于 2026 年 12 月 3 日）称 Asiden 默认在本地运行：本地聊天、记忆和屏幕上下文留在你的 PC 上，只有当你选择需要联网的功能（如激活、购买、云端聊天、云端语音或云端视觉）时，信息才会离开 PC。**",
          "托管的云端请求会经由开发方部署在英国 Microsoft Azure 上的代理，发送到 Venice AI 或 OpenRouter 以及下游模型提供方；云端语音发送到 ElevenLabs。声明称，该代理的设计不保存提示词或回复内容，对话内容也不会用于训练开发方自己的模型，但同时说明这不是端到端加密，且各提供方适用各自的数据保留规则。云端请求可能包含相关的已保存记忆，以及（若你启用）所选的屏幕截图。本地屏幕视觉在你启用前处于关闭状态，云端视觉默认关闭。Steam 版有一点不同：据隐私声明（2026 年 12 月 3 日更新），即使选择本地聊天，它也会在启动时自动连接 Sparks 钱包，使用你的 Steam ID、应用拥有权验证、短期有效的身份验证票据和安装标识符，厂商的服务会向 Steam 验证这些信息。购买 Sparks 时，Steam 会收到你的连接 IP 地址以核实购买。据 Steam 页面，本地使用无需单独的 Asiden 账户。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Asiden 是闭源软件，因此以上内容都无法在代码中核实，PromptQuorum 也没有检查网络流量。与伴侣的对话可能很私人：在开启云端功能之前，请先在声明中阅读云端请求可能包含的内容。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人使用",
        "items": [
          "**拥有 8 GB 及以上显存 NVIDIA 显卡的 Windows 11 玩家和桌面用户**，想要一个会对自己玩的游戏或手头工作发表评论的角色。",
          "**想要以本地为先的聊天和记忆的人**，不想按消息付费，并能接受抢先体验阶段的软件。",
          "**硬件较弱但能接受云端 AI 的用户**，会用 Plus 或 Premium 代替本地模型。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**实际表现。** 回答质量、语音质量、速度、显存占用、离线运行以及对游戏的影响均未测试。",
          "**隐私的实际情况。** 相关说法来自开发方的声明和官网；没有检查网络流量，也没有找到独立审计。",
          "**AMD 和 Intel 显卡。** 公布的要求是 NVIDIA 显卡；官网只说应用会在首次运行时检测你的硬件。",
          "**Itch.io 页面。** 官网有链接，但该页面处于机器人验证之后，未能读取。",
          "**Steam 版。** 已阅读商店页面和 Steam 许可协议，但没有安装 Steam 版；在所读页面上没有找到 Sparks 包的价格、Steam 构建号和 Steam 新闻，且 Steam 页面只列出英语，而官网提到 12 种应用语言。",
          "**源代码与签名。** 应用闭源，没有公开仓库；安装程序据称已签名并公布了校验值，但这两点此处均未验证。",
          "**安全功能。** 安全页面描述了设备端的危机检测和固定回应；其效果未经测试，该应用不是治疗师，也不是紧急服务。"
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
            "应用": "[Backyard AI (已停服)](/zh/power-local-llm/backyard-ai-review-local-roleplay)",
            "平台": "Windows、macOS",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "用于角色聊天和角色扮演的本地桌面客户端"
          },
          {
            "应用": "[RisuAI](/zh/power-local-llm/risuai-review)",
            "平台": "Web、Windows、macOS、Linux",
            "价格 / 许可证": "免费 / GPL 3.0",
            "主要区别": "开源的角色扮演聊天前端"
          },
          {
            "应用": "[Castmates](/zh/power-local-llm/castmates-review)",
            "平台": "iOS",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "iPhone 上的离线角色聊天"
          }
        ],
        "note": "竞品信息变化很快；请在各应用自己的页面上确认当前的价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不订阅也能使用 Asiden 吗？",
            "a": "可以。订阅只解锁托管的云端功能，开发方称取消订阅后，应用、本地模式和你的记忆仍保留在 PC 上。相关记忆可能已包含在过去的云端请求中。"
          },
          {
            "q": "Asiden 上架 Steam 了吗？",
            "a": "是的。Steam 版自 2026 年 11 月 15 日起开放抢先体验，美国商店售价 9.99 美元。据商店页面，它包含本地应用，可选的云端功能使用通过 Steam 钱包购买的预付 Sparks，本地使用无需单独的 Asiden 账户。Steam 页面将开发商列为 Asiden Labs LTD，平台仅有 Windows 11。"
          },
          {
            "q": "Asiden 适合儿童使用吗？",
            "a": "不适合。开发方称它面向 18 岁及以上的成年人，并依靠自我声明而非年龄核验。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Asiden 是一款较新、更新频繁的 Windows 11 伴侣应用，卖点是一次性买断的本地聊天和记忆，并以付费云端 AI 作为选项。它的局限包括：抢先体验阶段、独立开发者、闭源、仅限 NVIDIA 的本地模式、体积很大的下载，以及来自开发方自己的隐私和安全说法。它适合想尝试常驻伴侣的 NVIDIA 显卡 Windows 用户；需要开源或其他平台的用户，可对比 [RisuAI](/zh/power-local-llm/risuai-review) 或 [Backyard AI (已停服)](/zh/power-local-llm/backyard-ai-review-local-roleplay)。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Asiden 官网](https://asiden.ai) — 产品介绍、下载区、系统要求和更新日志，2026 年 12 月 7 日查看。",
          "[Asiden 定价](https://asiden.ai/pricing/) — 应用价格、Plus 与 Premium 套餐、Sparks 及抢先体验限制；2026 年 11 月 30 日更新。",
          "[Asiden 系统要求](https://asiden.ai/system-requirements/) — 最低与推荐配置及首次运行的下载；2026 年 11 月 18 日更新。",
          "[Asiden 隐私声明](https://asiden.ai/privacy/) — 本地与云端数据流向、提供方和数据保留；最后更新于 2026 年 12 月 3 日。",
          "[Asiden 安全与危机协议](https://asiden.ai/safety/) — 仅限成年人使用及危机处理；1.0 版，2026 年 8 月 1 日。",
          "[Asiden 使用条款](https://asiden.ai/terms/) — 许可条款，2.12 版，2026 年 11 月 8 日。",
          "[Steam 上的 Asiden](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=schinese) — 抢先体验版商店页面，2026 年 12 月 7 日查看。",
          "[Steam 上的 Asiden 最终用户许可协议](https://store.steampowered.com/eula/5130370_eula_0) — Steam 版许可条款，2.9 版，2026 年 9 月 5 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Backyard AI评测 (已停服)](/zh/power-local-llm/backyard-ai-review-local-roleplay) — 服务已终止；评测说明了事情经过.",
          "[RisuAI评测](/zh/power-local-llm/risuai-review) — 开源的角色扮演聊天前端。",
          "[Castmates 评测](/zh/power-local-llm/castmates-review) — 适用于 iPhone 的离线 AI 角色聊天应用。",
          "[SillyTavern vs Agnai vs RisuAI](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 本地角色扮演前端的对比。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-07",
    "next_refresh_due": "2027-04-24",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/asiden-review-hero-ko.webp",
    "title": "Asiden 리뷰: 로컬 실행과 선택형 클라우드 AI를 갖춘 Windows 11 AI 데스크톱 컴패니언",
    "seoTitle": "Asiden 리뷰: Windows 11 AI 컴패니언",
    "intro": "Asiden은 Asiden Labs Ltd가 선보인 Windows 11용 얼리 액세스 AI 데스크톱 컴패니언이며, 해당 사이트는 1인 개발자라고 소개합니다. 제작사에 따르면 채팅, 기억, 음성, 화면 인식은 NVIDIA GPU에서 로컬로 실행되고, 유료 클라우드 AI는 선택 사항입니다. 이 리뷰는 2026년 12월 7일에 확인한 asiden.ai, 가격·개인정보·안전 페이지, 변경 내역을 바탕으로 합니다.",
    "metaDescription": "Asiden 리뷰: 3D·Live2D 캐릭터, 로컬 채팅과 기억, 선택형 클라우드 AI를 갖춘 Windows 11 AI 데스크톱 컴패니언. 제작사의 주장과 확인하지 못한 사항을 정리했습니다.",
    "twitterDescription": "Asiden 리뷰: NVIDIA GPU용 클로즈드 소스 Windows 11 AI 컴패니언. 로컬로 실행되는 범위, 클라우드 요금제가 PC 밖으로 보내는 내용, 가격, 미확인 사항을 다룹니다.",
    "audience": "NVIDIA GPU를 쓰는 Windows 11 사용자 중 Asiden의 가격, PC에 남는 데이터, 클라우드 요금제가 더하는 기능, 출처가 뒷받침하는 주장을 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Asiden 리뷰",
    "targetKeywords": [
      "asiden 리뷰",
      "asiden ai 컴패니언",
      "windows 11 ai 데스크톱 컴패니언",
      "로컬 ai 컴패니언 nvidia gpu",
      "화면 인식 ai 컴패니언",
      "live2d ai 컴패니언 windows",
      "asiden vs backyard ai"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Windows 11 PC"
    ],
    "leadAnswerBlock": "**Asiden은 3D·Live2D 캐릭터를 갖춘 클로즈드 소스 얼리 액세스 Windows 11 컴패니언 앱으로, 제작사에 따르면 채팅과 기억을 기본적으로 PC에 보관합니다.** **로컬 모드에는 VRAM 8 GB의 NVIDIA GPU가 필요하며, 선택형 클라우드 기능은 데이터를 PC 밖으로 보냅니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Asiden은 대화를 내 PC에 보관하나요?",
        "answer": "제작사에 따르면 로컬 모드에서는 그렇습니다. 대화, 기억, 화면 맥락이 PC에 남고, 클라우드 경로는 직접 켰을 때만 사용됩니다. 여기서는 아무것도 테스트하지 않았습니다.",
        "bullets": [
          "Windows 11(64비트)만 지원하며, [asiden.ai](https://asiden.ai)의 서명된 설치 파일 또는 Steam 버전(2026년 11월 15일부터 얼리 액세스)으로 받을 수 있습니다. Mac, Linux, 스마트폰, Windows 10용 버전은 없습니다.",
          "로컬 모드에는 NVIDIA GPU, 16 GB RAM, 첫 실행 시 4-19 GB 모델 내려받기가 필요합니다.",
          "앱은 1회 구매이고, 클라우드 요금제 Plus와 Premium은 선택형 월 구독입니다."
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
        "label": "Asiden란 무엇인가?",
        "anchor": "what-is-asiden"
      },
      {
        "label": "채팅이 실행되는 위치",
        "anchor": "where-it-runs"
      },
      {
        "label": "어디서 받나요?",
        "anchor": "get-it"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "개발자가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "개인정보 처리방침과 데이터 흐름",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 앱과 대안",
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
        "label": "관련 읽을거리",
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
            "text": "Asiden은 3D 또는 Live2D 캐릭터를 보여 주고, 사용자가 말한 내용을 기억하며, 허용하면 화면도 볼 수 있는 클로즈드 소스 Windows 11 데스크톱 컴패니언입니다."
          },
          {
            "type": "plain-terms",
            "text": "라이선스 키를 구매하고 서명된 대용량 Windows 프로그램을 설치하면, 그래픽 카드에 맞는 로컬 언어 모델 하나를 내려받습니다. 설정 후에는 채팅, 기억, 음성, 화면 인식이 오프라인에서 동작할 수 있고, 유료 클라우드 요금제는 호스팅 모델을 추가합니다."
          }
        ],
        "items": [
          "제작사: 잉글랜드·웨일스에 등록된 Asiden Labs Ltd이며, 자사 사이트에서 1인 개발자로 소개됩니다. 제품은 얼리 액세스 소프트웨어입니다.",
          "업데이트 속도: 변경 내역은 2026년 9월 7일의 0.24.0 버전부터 2026년 12월 3일의 0.34.12 버전까지 이어집니다.",
          "캐릭터: 대표 컴패니언 4명(Mei, Lily, Jae, Sasha), 추가 성격 프리셋 10개, 맞춤 성격 마법사가 있으며 Lily와 Sasha는 Live2D 모습도 있습니다.",
          "Steam: 스토어 페이지에 따르면 Steam 버전은 2026년 11월 15일부터 얼리 액세스이며 미국 스토어 가격은 9.99달러입니다. 로컬 앱을 포함하고, 클라우드 기능은 Steam 지갑으로 구매하는 선불 Sparks를 사용합니다. 웹사이트 버전과 Itch.io 버전은 별도 구매입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 7일에 확인한 asiden.ai와 연결된 법적 고지 페이지, Steam 스토어 페이지(Steam 최종 사용자 사용권 계약 포함)를 바탕으로 합니다. 직접 사용, 네트워크 점검, 벤치마크는 하지 않았으며 Steam 버전은 설치하지 않았습니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-asiden",
        "title": "Asiden란 무엇인가?",
        "content": [
          "**Asiden은 Windows 11용 데스크톱 컴패니언입니다. 이름이 있는 캐릭터가 바탕화면에 머물며 텍스트나 음성으로 대화하고, 시간이 지나면서 기억을 쌓고, 사용자가 선택하면 화면을 볼 수 있습니다.** 사이트는 대표 컴패니언 4명 Mei, Lily, Jae, Sasha를 각각 짧은 성격 소개와 함께 보여 주며, 추가 성격 프리셋 10개와 직접 성격을 만드는 마법사도 제공합니다.",
          "제작사는 Asiden Labs Ltd(회사 번호 17312549, 잉글랜드·웨일스 등록)입니다. 앱은 만 18세 이상 성인용이며, 안전 페이지에 따르면 연령 확인이 아닌 자기 신고 방식이고 이용 약관은 노골적인 성적 콘텐츠를 금지합니다."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "채팅이 실행되는 위치",
        "content": [
          "**기본적으로 Asiden은 PC에서 실행됩니다. 제작사에 따르면 로컬 채팅, 기억, 음성, 화면 인식은 대화와 화면 맥락을 기기에 보관하며, 클라우드 모델은 선택 사항입니다.**"
        ],
        "items": [
          "**로컬 모델.** 첫 실행 시 앱이 GPU를 측정하고 채팅과 화면 인식에 함께 쓸 Gemma 모델 하나를 추천합니다. 내려받기 용량은 약 4-19 GB이며, 활성화와 이 내려받기에는 인터넷 연결이 필요합니다.",
          "**오프라인.** 제작사는 활성화와 설정 후 로컬 채팅, 기억, 음성, 화면 인식이 연결 없이도 계속 동작한다고 밝힙니다. 업데이트, 내려받기, 웹 검색에는 여전히 연결이 필요합니다.",
          "**로컬 음성과 영상.** 0.31.0 버전(2026년 10월 9일)에서 로컬로 실행되는 남녀 음성 23개의 Pocket이 추가되었고, 0.26.0 버전에서는 호환되는 Gemma 모델로 하는 로컬 영상 분석이 추가되었습니다.",
          "**클라우드(선택).** Plus와 Premium은 호스팅 채팅, 음성, 화면 인식, 영상을 추가하며 Sparks로 결제합니다. 이 요청이 보내는 내용은 아래 개인정보 항목에서 다룹니다."
        ],
        "note": "사이트에 따르면 성능은 PC와 작업 부하에 달려 있으며, 큰 로컬 모델과 부담이 큰 게임은 같은 그래픽 카드를 두고 경쟁합니다. 이 리뷰는 속도, VRAM 사용량, 게임에 미치는 영향을 테스트하지 않았습니다."
      },
      "getIt": {
        "id": "get-it",
        "title": "어디서 받나요?",
        "columns": [
          "플랫폼",
          "받는 곳"
        ],
        "rows": [
          {
            "플랫폼": "Windows 11(64비트)",
            "받는 곳": "[서명된 설치 파일](https://asiden.ai/#download), 4.18 GB, 유료 라이선스 키 필요"
          },
          {
            "플랫폼": "Steam",
            "받는 곳": "[스토어 페이지](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=koreana)(2026년 11월 15일부터 얼리 액세스, 미국 스토어 9.99달러)"
          },
          {
            "플랫폼": "Itch.io",
            "받는 곳": "[Itch.io 페이지](https://daf1.itch.io/asiden)(사이트에서 연결, 이번에는 열지 않음)"
          },
          {
            "플랫폼": "기타 시스템",
            "받는 곳": "Windows 10, Mac, Linux, 스마트폰 버전 없음(사이트 기준)"
          },
          {
            "플랫폼": "최소 사양",
            "받는 곳": "RAM 16 GB, VRAM 8 GB의 NVIDIA GPU, 여유 공간 25 GB"
          },
          {
            "플랫폼": "권장 사양",
            "받는 곳": "RAM 32 GB, VRAM 16 GB의 NVIDIA GPU, 여유 공간 40 GB"
          },
          {
            "플랫폼": "웹사이트",
            "받는 곳": "[asiden.ai](https://asiden.ai)"
          },
          {
            "플랫폼": "개인정보 처리방침",
            "받는 곳": "[개인정보 고지](https://asiden.ai/privacy/)(2026년 12월 3일 갱신)"
          }
        ],
        "note": "확인한 버전: 0.34.12(2026년 12월 3일 출시). 변경 내역의 최신 항목이므로 유지보수 중단 경고는 해당되지 않습니다. 설정에는 인터넷 연결이 필요하고, 공개된 GPU 요건은 NVIDIA이며, 사이트에 따르면 앱이 첫 실행 시 하드웨어를 확인합니다. Steam 버전: Steam 페이지에 따르면 기본 앱에는 더 작은 Gemma 4 E2B 모델이 포함되고, 선택 사항인 무료 Enhanced Model Pack(Gemma 4 E4B)이 Steam을 통해 약 6.1 GB의 모델 파일을 추가로 내려받게 합니다."
      },
      "pricing": {
        "id": "pricing",
        "title": "가격",
        "content": [
          "**앱은 얼리 액세스 기간 동안 10달러를 한 번 내는 방식입니다. 구독이나 체험판이 아닌 구매이며, 이후 로컬 대화는 무제한입니다.** 사이트는 이를 얼리 액세스 가격이라 부르며 변경될 수 있다고 밝히되, 이미 구매한 것은 그대로 유지된다고 설명합니다.",
          "Plus(월 15달러, 유료 월당 4,000 Sparks)와 Premium(월 30달러, 9,600 Sparks)은 선택 사항이며 관리형 클라우드 채팅, 음성, 화면 인식, 영상을 추가합니다. Sparks는 이런 클라우드 기능에 쓰이고 로컬 사용에는 소모되지 않습니다. 유료 클라우드 요금제는 얼리 액세스 동안 구독자 100명으로 제한되며, 사이트는 가격을 미국 달러로만 표시합니다.",
          "Steam 버전은 미국 스토어에서 9.99달러이며 로컬 앱을 포함합니다. 클라우드 기능은 Steam 지갑으로 구매하는 선불 Sparks를 사용하고, Steam 페이지에 따르면 구독, 자동 갱신, 자동 충전은 없습니다. Steam 페이지는 ElevenLabs 클라우드 음성에 대해 월 30,000자의 별도 얼리 액세스 한도를 표시합니다. 제작사 웹사이트 약관(버전 2.12)은 웹사이트의 클라우드 요금제를 Steam 버전에 연결할 수 없다고 하지만, Steam에 게시된 최종 사용자 사용권 계약(버전 2.9)은 자격이 되는 기존 요금제를 연결할 수 있다고 하므로 구매 전에 확인하십시오. Itch.io 구매는 이미 로컬 앱을 포함합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "개발자가 밝힌 기능",
        "content": [
          "**아래 내용은 모두 asiden.ai와 변경 내역을 바탕으로 한 것이며, 테스트하지 않았습니다.**"
        ],
        "items": [
          "**캐릭터.** 3D 모델, Lily와 Sasha의 Live2D 모습(0.32.0 버전, 2026년 10월 17일), 가져온 VRM 모델이 있으며 외모, 성격, 기억은 별도 설정입니다.",
          "**기억.** 요약된 기억이 드라이브에 저장되며 컴패니언별로 확인, 수정, 추가, 초기화할 수 있습니다. 사이트는 기억을 정확히 떠올린다고 보장하지 않는다고 경고합니다.",
          "**화면 인식.** 선택 사항입니다. 영역을 잘라 내거나 설정에서 지속적인 화면 인식을 켭니다. 사이트에는 게임 인식과 내려받을 수 있는 게임 위키 팩이 언급되며, 지원 범위는 게임마다 다릅니다.",
          "**먼저 말 걸기.** 수다스러운 정도는 \"과묵\"부터 \"쉬지 않음\"까지이며, \"일시정지\"는 컴패니언이 듣고, 보고, 답하는 것을 멈춥니다.",
          "**음성.** 푸시투토크 또는 핸즈프리 마이크 입력을 지원합니다. 클라우드 스튜디오 음성은 계정당 달력 기준 한 달에 30,000자로 제한되며, 로컬 음성은 계속 사용할 수 있습니다."
        ],
        "note": "실제로 무엇이 동작하는지는 설치한 빌드가 최종 기준입니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 처리방침과 데이터 흐름",
        "content": [
          "**개인정보 고지(2026년 12월 3일 최종 갱신)에 따르면 Asiden은 기본적으로 로컬입니다. 로컬 채팅, 기억, 화면 맥락은 PC에 남고, 활성화, 구매, 클라우드 채팅, 클라우드 음성, 클라우드 화면 인식처럼 네트워크를 쓰는 기능을 선택할 때만 정보가 PC를 떠납니다.**",
          "관리형 클라우드 요청은 영국 Microsoft Azure에 호스팅된 제작사 프록시를 거쳐 Venice AI 또는 OpenRouter와 하위 모델 제공업체로 전달되며, 클라우드 음성은 ElevenLabs로 보내집니다. 고지에 따르면 프록시는 프롬프트와 응답 내용을 저장하지 않도록 설계되어 있고 대화 내용은 제작사 자체 모델 학습에 쓰이지 않지만, 종단 간 암호화가 아니며 제공업체가 자체 보관 규칙을 적용한다고도 적혀 있습니다. 클라우드 요청에는 관련 저장 기억과, 켠 경우 선택한 스크린샷이 포함될 수 있습니다. 로컬 화면 인식은 켜기 전까지 꺼져 있고, 클라우드 화면 인식은 기본적으로 꺼져 있습니다. Steam 버전은 한 가지가 다릅니다. 개인정보 처리방침(2026년 12월 3일 업데이트)에 따르면 로컬 채팅을 선택한 경우에도 실행 시 Sparks 지갑을 자동으로 연결하며, 이때 Steam ID, 앱 소유 확인, 단기 인증 티켓, 설치 식별자를 사용하고 제작사의 서비스가 이를 Steam에서 검증합니다. Sparks를 구매할 때는 구매 확인을 위해 Steam이 접속 IP 주소를 받습니다. Steam 페이지에 따르면 로컬 사용에 별도의 Asiden 계정은 필요하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Asiden은 클로즈드 소스이므로 이 내용은 코드로 확인할 수 없고, PromptQuorum도 네트워크 트래픽을 점검하지 않았습니다. 컴패니언과의 대화는 개인적인 내용일 수 있으니, 클라우드 기능을 켜기 전에 클라우드 요청에 무엇이 담길 수 있는지 고지에서 확인하시기 바랍니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**VRAM 8 GB 이상의 NVIDIA GPU를 쓰는 Windows 11 게이머와 데스크톱 사용자**로, 자신이 하는 게임이나 작업에 반응해 주는 캐릭터를 원하는 분.",
          "**로컬 우선의 채팅과 기억을 원하는 분**으로, 메시지당 요금이 없고 얼리 액세스 소프트웨어를 받아들일 수 있는 분.",
          "**사양이 낮아도 클라우드 AI가 괜찮은 사용자**로, 로컬 모델 대신 Plus나 Premium을 쓰려는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**실제 동작.** 답변과 음성 품질, 속도, VRAM 사용량, 오프라인 동작, 게임에 미치는 영향은 테스트하지 않았습니다.",
          "**실제 개인정보 처리.** 설명은 제작사의 고지와 사이트에서 가져왔으며, 네트워크 트래픽은 점검하지 않았고 독립적인 감사도 찾지 못했습니다.",
          "**AMD·Intel 그래픽.** 공개된 요건은 NVIDIA GPU이며, 사이트는 첫 실행 시 앱이 하드웨어를 측정한다고만 밝힙니다.",
          "**Itch.io 페이지.** 사이트에서 연결되어 있지만 봇 확인 뒤에 있어 읽지 못했습니다.",
          "**Steam 버전.** 스토어 페이지와 Steam 사용권 계약은 읽었지만 Steam 버전은 설치하지 않았습니다. Sparks 패키지 가격, Steam 빌드 번호, Steam 소식은 읽은 페이지에서 찾지 못했으며, Steam 페이지는 영어만 표시하는 반면 웹사이트는 12개 앱 언어를 언급합니다.",
          "**소스 코드와 서명.** 앱은 클로즈드 소스이며 공개 저장소가 없습니다. 설치 파일은 서명되어 있고 체크섬이 공개된다고 설명되지만 둘 다 여기서는 확인하지 않았습니다.",
          "**안전 기능.** 안전 페이지에는 기기 내 위기 감지와 정해진 응답이 설명되어 있습니다. 효과는 테스트하지 않았으며, 앱은 치료사나 응급 서비스가 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Backyard AI (서비스 종료)](/ko/power-local-llm/backyard-ai-review-local-roleplay)",
            "플랫폼": "Windows, macOS",
            "가격 / 라이선스": "부분 무료 / 클로즈드 소스",
            "핵심 차이": "캐릭터 채팅과 롤플레이용 로컬 데스크톱 클라이언트"
          },
          {
            "앱": "[RisuAI](/ko/power-local-llm/risuai-review)",
            "플랫폼": "웹, Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / GPL 3.0",
            "핵심 차이": "오픈소스 롤플레이 채팅 프런트엔드"
          },
          {
            "앱": "[Castmates](/ko/power-local-llm/castmates-review)",
            "플랫폼": "iOS",
            "가격 / 라이선스": "부분 무료 / 클로즈드 소스",
            "핵심 차이": "iPhone에서 쓰는 오프라인 캐릭터 채팅"
          }
        ],
        "note": "경쟁 앱의 정보는 자주 바뀝니다. 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 소개 페이지에서 확인하시기 바랍니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "구독 없이 Asiden을 쓸 수 있나요?",
            "a": "네. 구독은 관리형 클라우드 기능만 열어 주며, 제작사는 해지해도 앱, 로컬 모드, 기억이 PC에 남는다고 밝힙니다. 관련 기억이 과거 클라우드 요청에 포함되었을 수는 있습니다."
          },
          {
            "q": "Asiden은 Steam에 있나요?",
            "a": "네. Steam 버전은 2026년 11월 15일부터 얼리 액세스이며 미국 스토어 가격은 9.99달러입니다. 스토어 페이지에 따르면 로컬 앱을 포함하고, 선택형 클라우드 기능에는 Steam 지갑으로 구매하는 선불 Sparks를 사용하며, 로컬 사용에는 별도의 Asiden 계정이 필요 없습니다. Steam 페이지는 개발사를 Asiden Labs LTD, 플랫폼을 Windows 11 하나로 표시합니다."
          },
          {
            "q": "Asiden은 어린이에게 적합한가요?",
            "a": "아닙니다. 제작사는 만 18세 이상 성인용이라고 밝히며 연령 확인이 아닌 자기 신고에 의존합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Asiden은 1회 구매 가격의 로컬 채팅과 기억을 내세우고 유료 클라우드 AI를 선택지로 둔, 업데이트가 잦은 신생 Windows 11 컴패니언입니다. 한계는 얼리 액세스, 1인 개발자, 클로즈드 소스, NVIDIA 전용 로컬 모드, 매우 큰 내려받기 용량, 그리고 제작사에서 나온 개인정보·안전 설명입니다. 상주형 컴패니언을 써 보고 싶은 NVIDIA 탑재 Windows 사용자에게 맞고, 오픈소스나 다른 플랫폼이 필요하다면 [RisuAI](/ko/power-local-llm/risuai-review)나 [Backyard AI (서비스 종료)](/ko/power-local-llm/backyard-ai-review-local-roleplay)를 비교해 보시기 바랍니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Asiden 웹사이트](https://asiden.ai) — 제품 설명, 다운로드 영역, 요건, 변경 내역. 2026년 12월 7일 확인.",
          "[Asiden 가격](https://asiden.ai/pricing/) — 앱 가격, Plus·Premium 요금제, Sparks, 얼리 액세스 제한. 2026년 11월 30일 갱신.",
          "[Asiden 시스템 요건](https://asiden.ai/system-requirements/) — 최소·권장 PC와 첫 실행 시 내려받기. 2026년 11월 18일 갱신.",
          "[Asiden 개인정보 고지](https://asiden.ai/privacy/) — 로컬·클라우드 데이터 흐름, 제공업체, 보관. 2026년 12월 3일 최종 갱신.",
          "[Asiden 안전 및 위기 대응 프로토콜](https://asiden.ai/safety/) — 성인 전용 이용과 위기 대응. 1.0 버전, 2026년 8월 1일.",
          "[Asiden 이용 약관](https://asiden.ai/terms/) — 라이선스 조건, 2.12 버전, 2026년 11월 8일.",
          "[Steam의 Asiden](https://store.steampowered.com/app/5130370/Desktop_Companion_Asiden/?l=koreana) — 얼리 액세스 버전의 스토어 페이지. 2026년 12월 7일 확인.",
          "[Steam의 Asiden 최종 사용자 사용권 계약](https://store.steampowered.com/eula/5130370_eula_0) — Steam 버전 사용권 조건, 버전 2.9, 2026년 9월 5일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 읽을거리",
        "items": [
          "[Backyard AI 리뷰 (서비스 종료)](/ko/power-local-llm/backyard-ai-review-local-roleplay) — 서비스가 종료되었습니다. 리뷰에서 경위를 설명합니다.",
          "[RisuAI 리뷰](/ko/power-local-llm/risuai-review) — 오픈소스 롤플레이 채팅 프런트엔드.",
          "[Castmates 리뷰](/ko/power-local-llm/castmates-review) — iPhone용 오프라인 AI 캐릭터 채팅 앱.",
          "[SillyTavern vs Agnai vs RisuAI](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 로컬 롤플레이 프런트엔드 비교."
        ]
      }
    }
  },
}
