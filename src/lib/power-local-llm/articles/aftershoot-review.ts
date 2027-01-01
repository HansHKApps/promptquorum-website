// Aftershoot Review: AI Photo Culling, Editing and Retouching for Mac and Windows
// Slug: aftershoot-review
// Companion to: acdsee-photo-studio-ultimate-review, excire-foto-review, facet-review
// Sources (all read 2026-12-24, no hands-on testing): aftershoot.com home page (FAQ, plan prices, trial), /downloads/, /changelog/, /selects/, /edit/, /retouching/, /galleries/, /transparency-page/ (Data FAQ),
// /privacy-policy/ (states it is effective 10 January 2027 with desktop app 2.28.0; earlier version not read) and /terms-of-use/. The request came from the site owner, not from Aftershoot:
// no maker comment exists and there is no founder-review badge.
// Last upstream update 2026-12-21 (Desktop App v.2.26.0, changelog) = 3 days before 2026-12-24 => stale warning OFF. The download page lists macOS 2.27.0 without a date.
// Prices are USD plan prices billed by the maker (home page FAQ and /selects/); the pricing page (account.aftershoot.com/pricing) needs JavaScript and was not readable.
// Not verified and NOT claimed: network traffic, culling accuracy, edit and retouch quality, speed, the current pricing page, the privacy policy version that applies before app 2.28.0.
// No affiliate links. Platform roundups (intake step 4b): not applicable, desktop-only.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/aftershoot-review-hero-en.webp",
    "title": "Aftershoot Review: AI Culling on Your Own Computer",
    "seoTitle": "Aftershoot Review: AI Culling on Your Own Computer",
    "intro": "Aftershoot is a closed-source desktop app for Mac and Windows that uses AI to cull, edit and retouch photos for professional photographers. According to Aftershoot, its AI works on your own computer and needs no internet connection, while AI-profile training, the optional \"Help improve Aftershoot's AI\" upload and the Galleries product use Aftershoot's servers. It is sold as a subscription.",
    "metaDescription": "Aftershoot culls, edits and retouches a shoot on your own Mac or PC, per the maker. Setup, requirements, plans, privacy settings and alternatives.",
    "twitterDescription": "Aftershoot review: AI culling, editing and retouching on your own computer, per the maker, with a 30-day trial.",
    "audience": "Working photographers on Mac or Windows who want AI to cull, edit and retouch a shoot, and who need to know which of those steps Aftershoot says stay on their own computer and which send images to its servers.",
    "readTime": "8 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Aftershoot review",
    "targetKeywords": [
      "aftershoot review",
      "aftershoot ai culling",
      "aftershoot works offline",
      "ai photo culling software",
      "aftershoot privacy ai training",
      "aftershoot price"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aftershoot culls, edits and retouches a whole shoot on your own Mac or Windows PC, and according to the maker this needs no internet connection.** It is a closed-source subscription app with a 30-day trial that needs no credit card; AI-profile training, Galleries and an AI-improvement upload use Aftershoot’s servers.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes Aftershoot worth trying?",
        "answer": "Per Aftershoot, culling, editing and retouching run on your own computer, even offline, so a shoot does not have to be uploaded first. The privacy policy lists the exceptions: building or training an AI profile, publishing a gallery, sending images to support and the \"Help improve Aftershoot's AI\" upload when it is on.",
        "bullets": [
          "Closed source; plans from $10 a month billed annually, with a 30-day trial that needs no credit card, per Aftershoot.",
          "Mac (Intel and M-chip) and Windows only; Aftershoot says it is available on desktops only.",
          "On your computer, per Aftershoot: AI culling, AI editing with downloaded AI profiles and AI retouching.",
          "On Aftershoot's servers, per its privacy policy: AI-profile training, Galleries and, if switched on, the AI-improvement upload.",
          "Newest dated desktop release: version 2.26.0, 21 December 2026."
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
        "label": "What Is Aftershoot?",
        "anchor": "what-is-aftershoot"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Aftershoot",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Key Features",
        "anchor": "key-features"
      },
      {
        "label": "AI Features and Where They Run",
        "anchor": "ai-features"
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
            "text": "Aftershoot is a subscription, closed-source Mac and Windows app that, according to its maker, runs AI photo culling, editing and retouching on your own computer and uses its servers only for AI-profile training, Galleries and an optional AI-improvement upload."
          },
          {
            "type": "plain-terms",
            "text": "You install it on a Mac or Windows PC, import a shoot and let the AI pick, edit and retouch photos there; the maker says this needs no internet, but building a personal AI profile, publishing a client gallery or leaving the AI-improvement setting on sends images to Aftershoot."
          }
        ],
        "items": [
          "Maintenance: the newest dated desktop release (2.26.0) is from 21 December 2026, so no stale warning applies.",
          "Maker: Aftershoot Inc. of Lewes, Delaware, United States, according to its privacy policy; a group company in India develops and supports the service.",
          "Scope: photo culling, editing, retouching and client galleries for photographers; it is not a chat or language-model assistant.",
          "Platforms: Mac (Intel and M-chip) and Windows; Aftershoot says it is available on desktops only.",
          "Cloud: per the privacy policy, AI-profile training, Galleries and the \"Help improve Aftershoot's AI\" upload use Aftershoot's servers; that setting is off by default in the EEA and UK and on by default elsewhere."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Aftershoot. This review rests on the maker’s website, changelog, download page and privacy policy."
          }
        ]
      },
      "overview": {
        "id": "what-is-aftershoot",
        "title": "What Is Aftershoot?",
        "content": [
          "**Aftershoot is a desktop app that bundles four steps of a photographer's post-shoot workflow: culling, editing, retouching and, in a separate online product, client galleries.** According to Aftershoot, AI Culling groups duplicates and picks selections in an automated or an assisted mode, AI Editing learns a photographer's style from edited photos, a Lightroom preset or one of 30+ pre-built styles, and AI Retouching handles skin, stray hair, glasses glare and backgrounds across an album. Aftershoot lists exports to Lightroom Classic and Capture One, and a RAW editor for manual adjustments.",
          "The maker is Aftershoot Inc., Lewes, Delaware, United States, according to the privacy policy, which also names Aftershoot Private Limited in India as a group company that develops and supports the service. The website footer reads Aftershoot Pvt Ltd."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Aftershoot is an installer download for Mac and Windows; Aftershoot offers a 30-day trial with full access and no credit card, and then sells monthly or annual plans.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[aftershoot.com](https://aftershoot.com)"
          },
          {
            "Option": "Download",
            "How to get it": "[Download page](https://aftershoot.com/downloads/): 2.27.1 for Mac and Windows"
          },
          {
            "Option": "Mac",
            "How to get it": "Separate Intel and M-chip installers"
          },
          {
            "Option": "Windows",
            "How to get it": "Installer for Windows"
          },
          {
            "Option": "Trial",
            "How to get it": "30 days, full access, no credit card (per Aftershoot)"
          },
          {
            "Option": "Plans",
            "How to get it": "From $10/month (Culling), $45/month for all three"
          },
          {
            "Option": "Changelog",
            "How to get it": "[Aftershoot changelog](https://aftershoot.com/changelog/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Aftershoot privacy policy](https://aftershoot.com/privacy-policy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "None found: proprietary software"
          }
        ],
        "note": "The newest dated entry in the changelog is desktop app 2.26.0 of 21 December 2026; the download page offers 2.27.1 without a date. Prices come from the Aftershoot home page of 24 December 2026; confirm the current price at checkout."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Aftershoot",
        "content": [
          "**The order follows the maker’s pages.**"
        ],
        "numberedItems": [
          "Download the Intel, M-chip or Windows installer from [aftershoot.com/downloads](https://aftershoot.com/downloads/) and install it.",
          "Start the 30-day trial; the maker says no credit card is needed.",
          "Import your RAW or JPEG files.",
          "On the import screen, decide whether \"Help improve Aftershoot's AI\" should be on for this album.",
          "Run AI Automated or AI Assisted culling and check the picks yourself.",
          "Apply a pre-built style, a Lightroom preset or your own AI profile, then retouch.",
          "Export to Lightroom Classic or Capture One with ratings and labels."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Aftershoot lists a minimum of a 4-core CPU and 8 GB of RAM, macOS Catalina or higher on Mac and Windows 8 or higher on Windows.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Mac",
            "What the sources say": "4-core CPU, 8 GB RAM, macOS Catalina or higher"
          },
          {
            "Item": "Windows",
            "What the sources say": "4-core CPU, 8 GB RAM, Windows 8 or higher"
          },
          {
            "Item": "Graphics",
            "What the sources say": "Preview rendering and retouching may not work reliably on Intel integrated graphics or GPUs under 2 GB VRAM"
          },
          {
            "Item": "Devices",
            "What the sources say": "Up to two devices per seat, per the terms"
          },
          {
            "Item": "Mobile",
            "What the sources say": "Desktop only, per the download page"
          },
          {
            "Item": "Internet",
            "What the sources say": "Not needed for processing, per Aftershoot; account and plan checks not described"
          }
        ],
        "note": "These figures come from Aftershoot’s download page, home page and terms."
      },
      "features": {
        "id": "key-features",
        "title": "Key Features",
        "content": [
          "**These functions come from Aftershoot’s website and changelog.**"
        ],
        "items": [
          "**Culling.** AI Automated and AI Assisted culling, duplicate grouping, Survey Mode, a Spray Can rating tool, and Cull to Target, which returns a set number of photos, as added in the 21 September 2026 release.",
          "**Editing.** AI Profiles trained on your edited photos or an imported preset, 30+ pre-built styles and a RAW editor; the 21 December 2026 release adds Virtual Copies and a White Balance Picker.",
          "**Retouching.** Skin, hair, glasses glare, backdrop replacement and distraction removal across a batch; the 29 October 2026 release adds items such as Glass Glare, Dodge and Burn and Smart Object Removal (beta).",
          "**Tethering.** Shooting directly into the app with a supported camera over USB, per the 29 October 2026 changelog entry.",
          "**Galleries.** Online client galleries with proofing, face search and print sales, sold as a separate cloud product."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "AI Features and Where They Run",
        "content": [
          "**Aftershoot says its culling, editing and retouching work on your computer, and its privacy policy lists the cases in which images leave it.** The AI is image-based; no chat assistant or language model is described."
        ],
        "columns": [
          "AI feature",
          "Where it runs, per Aftershoot"
        ],
        "rows": [
          {
            "AI feature": "AI Culling",
            "Where it runs, per Aftershoot": "On your computer; \"No internet needed\""
          },
          {
            "AI feature": "AI Editing with AI Profiles",
            "Where it runs, per Aftershoot": "On your computer once profiles are downloaded"
          },
          {
            "AI feature": "AI Retouching",
            "Where it runs, per Aftershoot": "On your computer, even offline"
          },
          {
            "AI feature": "Building a personal AI profile",
            "Where it runs, per Aftershoot": "Images sent to Aftershoot, per the privacy policy"
          },
          {
            "AI feature": "Training AI profiles in the app",
            "Where it runs, per Aftershoot": "On Aftershoot's servers"
          },
          {
            "AI feature": "\"Help improve Aftershoot's AI\"",
            "Where it runs, per Aftershoot": "Uploads originals and edits when on for an album"
          },
          {
            "AI feature": "Galleries",
            "Where it runs, per Aftershoot": "Online; published galleries held by Aftershoot"
          },
          {
            "AI feature": "Aftershoot API",
            "Where it runs, per Aftershoot": "On Aftershoot's servers; separate product"
          }
        ],
        "note": "These are Aftershoot’s own statements from its website and privacy policy; it does not name the models."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Wedding cull.** Let AI Culling group duplicates, then use Cull to Target to keep a set number of photos.",
          "**A consistent house style.** Import your edited photos so Aftershoot can learn a personal AI profile (the images are sent to Aftershoot for this).",
          "**Venue clutter.** Smart Object Removal (beta) removes exit signs, fire extinguishers, fire alarms and thermostats across a batch."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Leaving the AI-improvement upload on by accident.** Outside the EEA and UK it is on unless you turn it off, per the privacy policy.",
          "**Retouching on a weak graphics chip.** Aftershoot says preview rendering and retouching may not work reliably on Intel integrated graphics or under 2 GB VRAM.",
          "**Expecting a phone app.** The download page says Aftershoot is available on desktops only.",
          "**Treating Galleries as local.** Published galleries are held online by Aftershoot."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Aftershoot's website says \"Your data is only yours. Images are processed locally on your Windows/Mac, and are never stored on our servers.\", while its privacy policy says \"Most of Aftershoot's work on your photographs happens on your own computer\" and lists when images leave it.** The Aftershoot editing page also says images are always stored and processed on your computer, never on Aftershoot's servers; the privacy policy is the more detailed statement, so read it before sending sensitive work.",
          "According to the privacy policy, \"Help improve Aftershoot's AI\" is off unless you turn it on in the European Economic Area and the United Kingdom, and on unless you turn it off elsewhere. Where it is on for an album, the images at their original resolution and the edits are used to train models that all customers use. Aftershoot says you can switch it off on the import screen, and its Data FAQ says the product still works fully. The Data FAQ adds that data is stored on Google Cloud until you ask for deletion, and that Aftershoot uses PostHog and Omni for product analytics.",
          "The privacy policy page read on 24 December 2026 states that it is effective from 10 January 2027 and is released with desktop app version 2.28.0; until you update, the earlier version of the policy applies to the app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s declarations. Photographers who work under client NDAs or photograph other people should check the opt-out and gallery settings themselves; this is not legal advice."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Working photographers on Mac or Windows** who shoot weddings, events or portraits and want culling, editing and retouching in one subscription app, as Aftershoot describes it.",
          "**Photographers with NDA or privacy concerns** who will keep the AI-improvement setting off, avoid Galleries and check the privacy policy against their client contracts.",
          "**Studios that use Lightroom Classic or Capture One** and want exports with ratings and labels, which Aftershoot says it preserves."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "content": [
          "These three reviewed photo tools are the nearest alternatives in the directory; none is a dedicated wedding-workflow culling and retouching app."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[ACDSee Photo Studio Ultimate](/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Platforms": "Windows",
            "Price / license": "Perpetual licence / closed source",
            "Key difference": "Photo manager and RAW editor with layers; core AI runs on the PC per its maker, generative tools use the cloud"
          },
          {
            "App": "[Excire Foto](/power-local-llm/excire-foto-review)",
            "Platforms": "Windows, Mac",
            "Price / license": "One-time purchase / closed source",
            "Key difference": "Photo manager whose AI search and culling run locally per its maker; no editor"
          },
          {
            "App": "[Facet](/power-local-llm/facet-review)",
            "Platforms": "Self-hosted (Docker or Python), browser",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source scoring and culling gallery with local face recognition; terminal setup"
          }
        ],
        "note": "Confirm each app's current price, license and platforms on its own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Aftershoot a local LLM?",
            "a": "No. The sources describe image AI for culling, editing and retouching, and they name no chat feature or language model."
          },
          {
            "q": "Does Aftershoot work without an internet connection?",
            "a": "According to Aftershoot, yes for processing: its home page says no internet is needed. Building a personal AI profile, Galleries and the AI-improvement upload send images to Aftershoot, and Aftershoot does not describe how account or plan checks work."
          },
          {
            "q": "Which parts use the cloud?",
            "a": "Per the privacy policy: building or updating a personal AI profile, server-side training of AI profiles, publishing galleries in Aftershoot Galleries, sending images to support and, if it is on, the \"Help improve Aftershoot's AI\" upload."
          },
          {
            "q": "What does it cost?",
            "a": "According to Aftershoot's home page, the end-to-end plan with AI Culling, Editing and Retouching starts at $45 a month billed annually; Culling starts at $10, Editing at $30 and Retouching at $20 a month, and pricing is flat rather than per image. Its culling page lists $15 a month for Culling on monthly billing."
          },
          {
            "q": "Can I try it first?",
            "a": "Yes, Aftershoot offers a 30-day trial with full access and no credit card, per its home page."
          },
          {
            "q": "Is it still maintained?",
            "a": "Yes, by the evidence read: the changelog lists desktop releases dated 25 August, 21 September, 29 October and 21 December 2026, and the download page lists a newer Mac version without a date."
          },
          {
            "q": "Does it work on a phone or tablet?",
            "a": "No. Aftershoot's download page says it is available on desktops only; Galleries are viewed online."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Aftershoot puts AI culling, editing and retouching into one subscription app for Mac and Windows, and per the maker this work happens on your own computer without an internet connection. It is closed source; AI-profile training, Galleries and the AI-improvement setting use Aftershoot’s servers, and per the privacy policy that setting is on by default outside the EEA and UK. It suits working photographers who accept a subscription and check the privacy settings."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Aftershoot home page](https://aftershoot.com) — product description, offline statement, plans and trial, checked 24 December 2026.",
          "[Aftershoot download page](https://aftershoot.com/downloads/) — versions, platforms and minimum requirements, checked 24 December 2026.",
          "[Aftershoot changelog](https://aftershoot.com/changelog/) — desktop releases of 25 August to 21 December 2026.",
          "[Aftershoot AI culling page](https://aftershoot.com/selects/) and [AI editing page](https://aftershoot.com/edit/) — feature and processing statements, checked 24 December 2026.",
          "[Aftershoot retouching page](https://aftershoot.com/retouching/) and [Galleries page](https://aftershoot.com/galleries/) — retouching processing statement and gallery storage, checked 24 December 2026.",
          "[Aftershoot privacy policy](https://aftershoot.com/privacy-policy/) — when images leave your computer, AI-improvement setting, maker entity, checked 24 December 2026.",
          "[Aftershoot Data FAQ](https://aftershoot.com/transparency-page/) — opt-out, storage location and analytics, checked 24 December 2026.",
          "[Aftershoot terms of use](https://aftershoot.com/terms-of-use/) — device limit per seat and governing law, checked 24 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ACDSee Photo Studio Ultimate Review](/power-local-llm/acdsee-photo-studio-ultimate-review) — a Windows photo manager and RAW editor with local and cloud AI.",
          "[Excire Foto Review](/power-local-llm/excire-foto-review) — a Windows and Mac photo manager with local AI search and culling.",
          "[Facet Review](/power-local-llm/facet-review) — an open-source photo scoring and culling gallery with local face recognition.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Aftershoot Review: AI Culling on Your Own Computer",
      "description": "Aftershoot culls, edits and retouches a shoot on your own Mac or PC, per the maker. Setup, requirements, plans, privacy settings and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/aftershoot-review",
      "inLanguage": "en",
      "datePublished": "2026-12-24",
      "dateModified": "2026-12-24",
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
        "audienceType": "Photographers evaluating AI culling, editing and retouching software"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Aftershoot"
        },
        {
          "@type": "Thing",
          "name": "AI photo culling"
        },
        {
          "@type": "Thing",
          "name": "Photo editing software"
        },
        {
          "@type": "Thing",
          "name": "Photo retouching"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/aftershoot-review"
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
          "name": "Aftershoot Review",
          "item": "https://www.promptquorum.com/power-local-llm/aftershoot-review"
        }
      ]
    },
    "originalSource": "https://aftershoot.com/",
    "nugget": {
      "angle": "AI culling, editing and retouching on your own computer",
      "fact": "Aftershoot’s home page says the app works offline on your computer and its privacy policy says most of the work on photographs happens on your own computer.",
      "sourceUrl": "https://aftershoot.com/",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/aftershoot-review-hero-de.webp",
    "title": "Aftershoot Review: KI-Auswahl auf dem eigenen Rechner",
    "seoTitle": "Aftershoot Review: KI-Auswahl auf dem eigenen Rechner",
    "intro": "Aftershoot ist eine proprietäre Desktop-App für Mac und Windows, die mit KI Fotos für Berufsfotografen auswählt, bearbeitet und retuschiert. Laut Aftershoot arbeitet die KI auf Ihrem eigenen Rechner ohne Internet, während KI-Profil-Training, der optionale Upload „Help improve Aftershoot's AI“ und das Produkt Galleries Server von Aftershoot nutzen. Bezahlt wird per Abo.",
    "metaDescription": "Aftershoot sortiert, bearbeitet und retuschiert Shootings laut Hersteller auf Ihrem Mac oder PC. Einrichtung, Anforderungen, Preise und Datenschutz.",
    "twitterDescription": "Aftershoot Review: KI-Auswahl, Bearbeitung und Retusche laut Hersteller auf dem eigenen Rechner, mit 30 Tagen Testzeit.",
    "audience": "Berufsfotografen unter Mac oder Windows, die mit KI ein Shooting auswählen, bearbeiten und retuschieren wollen und wissen müssen, welche dieser Schritte laut Aftershoot auf dem eigenen Computer bleiben und welche Bilder an die Server senden.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Aftershoot Rezension",
    "targetKeywords": [
      "aftershoot rezension",
      "aftershoot ki bildauswahl",
      "aftershoot offline nutzen",
      "ki software fotoauswahl",
      "aftershoot datenschutz ki training",
      "aftershoot preis"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aftershoot wählt, bearbeitet und retuschiert ein ganzes Shooting auf Ihrem eigenen Mac oder Windows-PC, laut Hersteller ganz ohne Internetverbindung.** Die App ist proprietär und im Abo erhältlich, mit 30 Tagen Testzeit ohne Kreditkarte; KI-Profil-Training, Galleries und ein Upload zur KI-Verbesserung nutzen Server von Aftershoot.",
    "quickAnswerTop": {
      "de": {
        "question": "Was spricht für Aftershoot?",
        "answer": "Laut Aftershoot laufen Auswahl, Bearbeitung und Retusche auf Ihrem eigenen Rechner, auch offline, sodass ein Shooting nicht erst hochgeladen werden muss. Die Datenschutzerklärung nennt die Ausnahmen: KI-Profil erstellen oder trainieren, Galerie veröffentlichen, Bilder an den Support senden und der Upload zur KI-Verbesserung, wenn er aktiv ist.",
        "bullets": [
          "Nicht quelloffen; laut Aftershoot Tarife ab 10 $ im Monat bei jährlicher Abrechnung und eine 30-Tage-Testphase ohne Kreditkarte.",
          "Nur Mac (Intel und M-Chip) und Windows; laut Aftershoot gibt es die App nur für Desktops.",
          "Auf Ihrem Computer, laut Aftershoot: KI-Auswahl, KI-Bearbeitung mit heruntergeladenen KI-Profilen und KI-Retusche.",
          "Auf den Servern von Aftershoot, laut Datenschutzerklärung: Training von KI-Profilen, Galleries und, falls aktiviert, der Upload zur KI-Verbesserung.",
          "Neuestes datiertes Desktop-Release: Version 2.26.0 vom 21. Dezember 2026."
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
        "label": "Was ist Aftershoot?",
        "anchor": "what-is-aftershoot"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Aftershoot einrichten",
        "anchor": "setup"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Wichtige Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "KI-Funktionen und wo sie laufen",
        "anchor": "ai-features"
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
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen und Konkurrenz",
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
            "text": "Aftershoot ist eine nicht quelloffene Abo-App für Mac und Windows, die laut Hersteller KI-Fotoauswahl, -Bearbeitung und -Retusche auf Ihrem eigenen Computer ausführt und die Server nur für das Training von KI-Profilen, Galleries und einen optionalen Upload zur KI-Verbesserung nutzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App auf einem Mac oder Windows-PC, importieren ein Shooting und lassen die KI dort Fotos auswählen, bearbeiten und retuschieren; laut Hersteller braucht das kein Internet, aber ein persönliches KI-Profil, eine veröffentlichte Kundengalerie oder die aktive Einstellung zur KI-Verbesserung senden Bilder an Aftershoot."
          }
        ],
        "items": [
          "Pflege: Das neueste datierte Desktop-Release (2.26.0) stammt vom 21. Dezember 2026; eine Veraltet-Warnung gilt daher nicht.",
          "Hersteller: Aftershoot Inc. in Lewes, Delaware, USA, laut Datenschutzerklärung; eine Konzerngesellschaft in Indien entwickelt und betreut den Dienst.",
          "Umfang: Fotoauswahl, Bearbeitung, Retusche und Kundengalerien für Fotografen; kein Chat- oder Sprachmodell-Assistent.",
          "Plattformen: Mac (Intel und M-Chip) und Windows; laut Aftershoot nur für Desktops.",
          "Cloud: Laut Datenschutzerklärung nutzen das Training von KI-Profilen, Galleries und der Upload „Help improve Aftershoot's AI“ die Server von Aftershoot; diese Einstellung ist im EWR und im Vereinigten Königreich standardmäßig aus, anderswo standardmäßig an."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Aftershoot nicht selbst getestet. Diese Rezension stützt sich auf Website, Changelog, Download-Seite und Datenschutzerklärung des Herstellers."
          }
        ]
      },
      "overview": {
        "id": "what-is-aftershoot",
        "title": "Was ist Aftershoot?",
        "content": [
          "**Aftershoot ist eine Desktop-App, die vier Schritte des Workflows nach dem Shooting bündelt: Auswahl, Bearbeitung, Retusche und, als eigenes Online-Produkt, Kundengalerien.** Laut Aftershoot gruppiert die KI-Auswahl Duplikate und trifft Vorauswahlen im automatischen oder im assistierten Modus, die KI-Bearbeitung lernt den Stil eines Fotografen aus bearbeiteten Fotos, einem Lightroom-Preset oder einem von über 30 vorgefertigten Stilen, und die KI-Retusche behandelt Haut, abstehende Haare, Brillenreflexe und Hintergründe über ein ganzes Album. Aftershoot nennt Exporte nach Lightroom Classic und Capture One sowie einen RAW-Editor für manuelle Anpassungen.",
          "Hersteller ist laut Datenschutzerklärung die Aftershoot Inc., Lewes, Delaware, USA; sie nennt außerdem die Aftershoot Private Limited in Indien als Konzerngesellschaft, die den Dienst entwickelt und betreut. Die Fußzeile der Website nennt Aftershoot Pvt Ltd."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Aftershoot ist ein Installer-Download für Mac und Windows; Aftershoot bietet eine 30-Tage-Testphase mit vollem Zugriff ohne Kreditkarte und verkauft danach Monats- oder Jahrestarife.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[aftershoot.com](https://aftershoot.com)"
          },
          {
            "Option": "Download",
            "So erhalten Sie es": "[Download-Seite](https://aftershoot.com/downloads/): 2.27.1 für Mac und Windows"
          },
          {
            "Option": "Mac",
            "So erhalten Sie es": "Getrennte Installer für Intel und M-Chip"
          },
          {
            "Option": "Windows",
            "So erhalten Sie es": "Installer für Windows"
          },
          {
            "Option": "Testphase",
            "So erhalten Sie es": "30 Tage, voller Zugriff, ohne Kreditkarte (laut Aftershoot)"
          },
          {
            "Option": "Tarife",
            "So erhalten Sie es": "Ab 10 $/Monat (Auswahl), 45 $/Monat für alle drei"
          },
          {
            "Option": "Changelog",
            "So erhalten Sie es": "[Aftershoot-Changelog](https://aftershoot.com/changelog/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[Datenschutzerklärung von Aftershoot](https://aftershoot.com/privacy-policy/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "Keiner gefunden: proprietäre Software"
          }
        ],
        "note": "Der neueste datierte Changelog-Eintrag ist Desktop-App 2.26.0 vom 21. Dezember 2026; die Download-Seite bietet 2.27.1 ohne Datum an. Die Preise stammen von der Aftershoot-Startseite vom 24. Dezember 2026; prüfen Sie den aktuellen Preis an der Kasse. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "setup": {
        "id": "setup",
        "title": "Aftershoot einrichten",
        "content": [
          "**Die Reihenfolge folgt den Seiten des Herstellers.**"
        ],
        "numberedItems": [
          "Installer für Intel, M-Chip oder Windows von [aftershoot.com/downloads](https://aftershoot.com/downloads/) laden und installieren.",
          "Die 30-tägige Testphase starten; laut Hersteller ohne Kreditkarte.",
          "RAW- oder JPEG-Dateien importieren.",
          "Im Importfenster festlegen, ob „Help improve Aftershoot's AI“ für dieses Album aktiv sein soll.",
          "KI-Auswahl (Automated oder Assisted) starten und die Vorschläge selbst prüfen.",
          "Fertigen Stil, Lightroom-Preset oder eigenes KI-Profil anwenden, dann retuschieren.",
          "Mit Bewertungen und Markierungen nach Lightroom Classic oder Capture One exportieren."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Aftershoot nennt als Minimum eine CPU mit 4 Kernen und 8 GB RAM, macOS Catalina oder höher auf dem Mac und Windows 8 oder höher unter Windows.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Mac",
            "Was die Quellen sagen": "4-Kern-CPU, 8 GB RAM, macOS Catalina oder höher"
          },
          {
            "Punkt": "Windows",
            "Was die Quellen sagen": "4-Kern-CPU, 8 GB RAM, Windows 8 oder höher"
          },
          {
            "Punkt": "Grafik",
            "Was die Quellen sagen": "Vorschau-Rendering und Retusche laufen auf Intel-Onboard-Grafik oder GPUs unter 2 GB VRAM möglicherweise nicht zuverlässig"
          },
          {
            "Punkt": "Geräte",
            "Was die Quellen sagen": "Laut Nutzungsbedingungen bis zu zwei Geräte pro Lizenzplatz"
          },
          {
            "Punkt": "Mobilgeräte",
            "Was die Quellen sagen": "Laut Download-Seite nur Desktop"
          },
          {
            "Punkt": "Internet",
            "Was die Quellen sagen": "Laut Aftershoot für die Verarbeitung nicht nötig; Konto- und Tarifprüfungen nicht beschrieben"
          }
        ],
        "note": "Diese Angaben stammen von der Download-Seite, der Startseite und den Nutzungsbedingungen von Aftershoot."
      },
      "features": {
        "id": "key-features",
        "title": "Wichtige Funktionen",
        "content": [
          "**Diese Funktionen stammen von der Website und dem Changelog von Aftershoot.**"
        ],
        "items": [
          "**Auswahl.** Automatische und assistierte KI-Auswahl, Duplikat-Gruppierung, Survey Mode, ein Bewertungswerkzeug namens Spray Can und Cull to Target, das eine festgelegte Anzahl Fotos liefert, laut Release vom 21. September 2026.",
          "**Bearbeitung.** KI-Profile, die auf Ihren bearbeiteten Fotos oder einem importierten Preset trainiert werden, über 30 vorgefertigte Stile und ein RAW-Editor; das Release vom 21. Dezember 2026 ergänzt Virtual Copies und einen Weißabgleich-Picker.",
          "**Retusche.** Haut, Haare, Brillenreflexe, Hintergrundtausch und Entfernen von Störendem über einen ganzen Stapel; das Release vom 29. Oktober 2026 ergänzt unter anderem Glass Glare, Dodge and Burn und Smart Object Removal (Beta).",
          "**Tethering.** Fotografieren direkt in die App mit einer unterstützten Kamera per USB, laut Changelog-Eintrag vom 29. Oktober 2026.",
          "**Galleries.** Online-Kundengalerien mit Bildfreigabe, Gesichtssuche und Printverkauf, als getrenntes Cloud-Produkt verkauft."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "KI-Funktionen und wo sie laufen",
        "content": [
          "**Laut Aftershoot arbeiten Auswahl, Bearbeitung und Retusche auf Ihrem Computer, und die Datenschutzerklärung nennt die Fälle, in denen Bilder ihn verlassen.** Die KI arbeitet bildbasiert; ein Chat-Assistent oder Sprachmodell wird nicht beschrieben."
        ],
        "columns": [
          "KI-Funktion",
          "Wo sie läuft, laut Aftershoot"
        ],
        "rows": [
          {
            "KI-Funktion": "KI-Auswahl",
            "Wo sie läuft, laut Aftershoot": "Auf Ihrem Computer; „No internet needed“"
          },
          {
            "KI-Funktion": "KI-Bearbeitung mit KI-Profilen",
            "Wo sie läuft, laut Aftershoot": "Auf Ihrem Computer, sobald Profile heruntergeladen sind"
          },
          {
            "KI-Funktion": "KI-Retusche",
            "Wo sie läuft, laut Aftershoot": "Auf Ihrem Computer, auch offline"
          },
          {
            "KI-Funktion": "Persönliches KI-Profil erstellen",
            "Wo sie läuft, laut Aftershoot": "Bilder gehen an Aftershoot, laut Datenschutzerklärung"
          },
          {
            "KI-Funktion": "KI-Profile in der App trainieren",
            "Wo sie läuft, laut Aftershoot": "Auf den Servern von Aftershoot"
          },
          {
            "KI-Funktion": "„Help improve Aftershoot's AI“",
            "Wo sie läuft, laut Aftershoot": "Lädt Originale und Bearbeitungen hoch, wenn für ein Album aktiv"
          },
          {
            "KI-Funktion": "Galleries",
            "Wo sie läuft, laut Aftershoot": "Online; veröffentlichte Galerien liegen bei Aftershoot"
          },
          {
            "KI-Funktion": "Aftershoot API",
            "Wo sie läuft, laut Aftershoot": "Auf den Servern von Aftershoot; eigenes Produkt"
          }
        ],
        "note": "Das sind die eigenen Angaben von Aftershoot aus Website und Datenschutzerklärung; die Modelle nennt der Hersteller nicht."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Hochzeit sortieren.** Duplikate von der KI gruppieren lassen und mit Cull to Target eine feste Anzahl behalten.",
          "**Einheitlicher eigener Stil.** Bearbeitete Fotos importieren, damit Aftershoot ein persönliches KI-Profil lernt (dafür werden die Bilder an Aftershoot gesendet).",
          "**Störende Objekte.** Smart Object Removal (Beta) entfernt Notausgangsschilder, Feuerlöscher, Brandmelder und Thermostate im Stapel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**KI-Verbesserung versehentlich aktiv lassen.** Außerhalb von EWR und Großbritannien ist sie laut Datenschutzerklärung an, bis Sie sie ausschalten.",
          "**Retusche auf schwacher Grafik.** Laut Aftershoot funktionieren Vorschau und Retusche auf Intel-Grafik oder unter 2 GB VRAM eventuell nicht zuverlässig.",
          "**Eine Handy-App erwarten.** Laut Download-Seite gibt es Aftershoot nur für Desktop-Rechner.",
          "**Galleries für lokal halten.** Veröffentlichte Galerien liegen online bei Aftershoot."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Website von Aftershoot sagt „Your data is only yours. Images are processed locally on your Windows/Mac, and are never stored on our servers.“, während die Datenschutzerklärung sagt „Most of Aftershoot's work on your photographs happens on your own computer“ und auflistet, wann Bilder ihn verlassen.** Die Bearbeitungsseite von Aftershoot sagt zudem, Bilder würden immer auf Ihrem Computer gespeichert und verarbeitet, nie auf den Servern von Aftershoot; die Datenschutzerklärung ist die genauere Aussage, lesen Sie sie daher, bevor Sie sensible Aufträge senden.",
          "Laut Datenschutzerklärung ist „Help improve Aftershoot's AI“ im Europäischen Wirtschaftsraum und im Vereinigten Königreich aus, bis Sie es einschalten, und anderswo an, bis Sie es ausschalten. Ist es für ein Album aktiv, werden die Bilder in Originalauflösung und die Bearbeitungen genutzt, um Modelle zu trainieren, die alle Kunden verwenden. Aftershoot sagt, Sie könnten es auf dem Importbildschirm ausschalten, und laut seinen Datenschutz-FAQ funktioniert das Produkt dann weiterhin voll. Die FAQ ergänzen, dass Daten bis zur Löschung auf Anfrage in der Google Cloud liegen und dass Aftershoot PostHog und Omni für Produktanalysen nutzt.",
          "Die am 24. Dezember 2026 gelesene Seite der Datenschutzerklärung nennt als Gültigkeitsbeginn den 10. Januar 2027 und erscheint mit der Desktop-App Version 2.28.0; bis zu Ihrem Update gilt für die App die frühere Fassung der Erklärung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers. Wer unter Kunden-NDAs arbeitet oder andere Personen fotografiert, sollte Opt-out und Galerie-Einstellungen selbst prüfen; das ist keine Rechtsberatung."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Berufsfotografen unter Mac oder Windows**, die Hochzeiten, Events oder Porträts fotografieren und Auswahl, Bearbeitung und Retusche in einer Abo-App haben möchten, wie Aftershoot sie beschreibt.",
          "**Fotografen mit NDA- oder Datenschutzbedenken**, die die Einstellung zur KI-Verbesserung ausgeschaltet lassen, Galleries meiden und die Datenschutzerklärung mit ihren Kundenverträgen abgleichen.",
          "**Studios mit Lightroom Classic oder Capture One**, die Exporte mit Bewertungen und Labels wünschen, die Aftershoot nach eigener Aussage beibehält."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen und Konkurrenz",
        "content": [
          "Diese drei rezensierten Foto-Tools sind die nächsten Alternativen im Verzeichnis; keines ist eine spezialisierte App für Auswahl und Retusche im Hochzeits-Workflow."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[ACDSee Photo Studio Ultimate](/de/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plattformen": "Windows",
            "Preis / Lizenz": "Dauerlizenz / nicht quelloffen",
            "Hauptunterschied": "Foto-Manager und RAW-Editor mit Ebenen; die zentrale KI läuft laut Hersteller auf dem PC, generative Tools nutzen die Cloud"
          },
          {
            "App": "[Excire Foto](/de/power-local-llm/excire-foto-review)",
            "Plattformen": "Windows, Mac",
            "Preis / Lizenz": "Einmalkauf / nicht quelloffen",
            "Hauptunterschied": "Foto-Manager, dessen KI-Suche und Bildauswahl laut Hersteller lokal laufen; kein Editor"
          },
          {
            "App": "[Facet](/de/power-local-llm/facet-review)",
            "Plattformen": "Selbst gehostet (Docker oder Python), Browser",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Quelloffene Galerie mit Bewertung und Bildauswahl und lokaler Gesichtserkennung; Einrichtung im Terminal"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Aftershoot ein lokales LLM?",
            "a": "Nein. Die Quellen beschreiben Bild-KI für Auswahl, Bearbeitung und Retusche und nennen weder eine Chat-Funktion noch ein Sprachmodell."
          },
          {
            "q": "Funktioniert Aftershoot ohne Internetverbindung?",
            "a": "Laut Aftershoot ja für die Verarbeitung: Die Startseite sagt, es sei kein Internet nötig. Ein persönliches KI-Profil, Galleries und der Upload zur KI-Verbesserung senden Bilder an Aftershoot, und Aftershoot beschreibt nicht, wie Konto- oder Tarifprüfungen ablaufen."
          },
          {
            "q": "Welche Teile nutzen die Cloud?",
            "a": "Laut Datenschutzerklärung: das Erstellen oder Aktualisieren eines persönlichen KI-Profils, das serverseitige Training von KI-Profilen, das Veröffentlichen von Galerien in Aftershoot Galleries, das Senden von Bildern an den Support und, falls aktiv, der Upload „Help improve Aftershoot's AI“."
          },
          {
            "q": "Was kostet es?",
            "a": "Laut Startseite von Aftershoot beginnt der Komplett-Tarif mit KI-Auswahl, -Bearbeitung und -Retusche bei 45 $ im Monat bei jährlicher Abrechnung; die Auswahl beginnt bei 10 $, die Bearbeitung bei 30 $ und die Retusche bei 20 $ im Monat, und die Preise gelten pauschal, nicht pro Bild. Die Seite zur KI-Auswahl nennt 15 $ im Monat für die Auswahl bei monatlicher Abrechnung. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          },
          {
            "q": "Kann ich es vorher ausprobieren?",
            "a": "Ja, Aftershoot bietet laut Startseite eine 30-Tage-Testphase mit vollem Zugriff und ohne Kreditkarte."
          },
          {
            "q": "Wird es noch gepflegt?",
            "a": "Ja, nach den gelesenen Belegen: Der Changelog nennt Desktop-Releases vom 25. August, 21. September, 29. Oktober und 21. Dezember 2026, und die Download-Seite nennt eine neuere Mac-Version ohne Datum."
          },
          {
            "q": "Läuft es auf Smartphone oder Tablet?",
            "a": "Nein. Laut Download-Seite von Aftershoot gibt es die App nur für Desktops; Galleries werden online angesehen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Aftershoot bündelt KI-Auswahl, Bearbeitung und Retusche in einer Abo-App für Mac und Windows, und laut Hersteller geschieht das auf Ihrem eigenen Rechner ohne Internet. Die App ist proprietär; KI-Profil-Training, Galleries und die KI-Verbesserung nutzen Server von Aftershoot, und laut Datenschutzerklärung ist diese Einstellung außerhalb von EWR und Großbritannien standardmäßig aktiv. Passend für Berufsfotografen, die ein Abo akzeptieren und die Einstellungen prüfen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Startseite von Aftershoot](https://aftershoot.com) — Produktbeschreibung, Offline-Aussage, Tarife und Testphase, geprüft am 24. Dezember 2026.",
          "[Download-Seite von Aftershoot](https://aftershoot.com/downloads/) — Versionen, Plattformen und Mindestanforderungen, geprüft am 24. Dezember 2026.",
          "[Changelog von Aftershoot](https://aftershoot.com/changelog/) — Desktop-Releases vom 25. August bis 21. Dezember 2026.",
          "[Seite zur KI-Auswahl von Aftershoot](https://aftershoot.com/selects/) und [Seite zur KI-Bearbeitung](https://aftershoot.com/edit/) — Aussagen zu Funktionen und Verarbeitung, geprüft am 24. Dezember 2026.",
          "[Retusche-Seite von Aftershoot](https://aftershoot.com/retouching/) und [Galleries-Seite](https://aftershoot.com/galleries/) — Aussage zur Verarbeitung der Retusche und Galerie-Speicher, geprüft am 24. Dezember 2026.",
          "[Datenschutzerklärung von Aftershoot](https://aftershoot.com/privacy-policy/) — wann Bilder Ihren Computer verlassen, Einstellung zur KI-Verbesserung, Herstellerentität, geprüft am 24. Dezember 2026.",
          "[Daten-FAQ von Aftershoot](https://aftershoot.com/transparency-page/) — Opt-out, Speicherort und Analysen, geprüft am 24. Dezember 2026.",
          "[Nutzungsbedingungen von Aftershoot](https://aftershoot.com/terms-of-use/) — Gerätelimit pro Lizenzplatz und anwendbares Recht, geprüft am 24. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[ACDSee-Photo-Studio-Ultimate-Rezension](/de/power-local-llm/acdsee-photo-studio-ultimate-review) — ein Foto-Manager und RAW-Editor für Windows mit lokaler und Cloud-KI.",
          "[Excire-Foto-Rezension](/de/power-local-llm/excire-foto-review) — ein Foto-Manager für Windows und Mac mit lokaler KI-Suche und Bildauswahl.",
          "[Facet-Rezension](/de/power-local-llm/facet-review) — eine quelloffene Galerie mit Bildbewertung und Bildauswahl und lokaler Gesichtserkennung.",
          "[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Image & Video Generation",
    "heroImage": "/images/aftershoot-review-hero-es.webp",
    "title": "Aftershoot Review: selección con IA en tu propio equipo",
    "seoTitle": "Aftershoot Review: selección con IA en tu propio equipo",
    "intro": "Aftershoot es una app de escritorio de código cerrado para Mac y Windows que usa IA para seleccionar, editar y retocar fotos de fotógrafos profesionales. Según Aftershoot, su IA trabaja en tu propio equipo sin internet, mientras que el entrenamiento de perfiles, la subida opcional «Help improve Aftershoot's AI» y el producto Galleries usan sus servidores. Se vende por suscripción.",
    "metaDescription": "Aftershoot selecciona, edita y retoca sesiones en tu Mac o PC, según el fabricante. Instalación, requisitos, planes, privacidad y alternativas.",
    "twitterDescription": "Aftershoot Review: selección, edición y retoque con IA en tu equipo, según el fabricante, con 30 días de prueba.",
    "audience": "Fotógrafos profesionales con Mac o Windows que quieren usar IA para seleccionar, editar y retocar una sesión y necesitan saber cuáles de esos pasos, según Aftershoot, se quedan en su ordenador y cuáles envían imágenes a sus servidores.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Aftershoot",
    "targetKeywords": [
      "reseña aftershoot",
      "aftershoot selección con ia",
      "aftershoot funciona sin conexión",
      "software de selección de fotos con ia",
      "aftershoot privacidad entrenamiento ia",
      "aftershoot precio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aftershoot selecciona, edita y retoca una sesión completa en tu propio Mac o PC con Windows, y según el fabricante no necesita internet.** Es una app de suscripción y código cerrado con 30 días de prueba sin tarjeta; el entrenamiento de perfiles de IA, Galleries y una subida para mejorar la IA usan los servidores de Aftershoot.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Aftershoot?",
        "answer": "Según Aftershoot, la selección, la edición y el retoque se ejecutan en tu equipo, incluso sin conexión, así que no hay que subir la sesión antes. La política de privacidad enumera las excepciones: crear o entrenar un perfil de IA, publicar una galería, enviar imágenes a soporte y la subida para mejorar la IA cuando está activada.",
        "bullets": [
          "Código cerrado; según Aftershoot, planes desde 10 $ al mes con facturación anual y una prueba de 30 días sin tarjeta de crédito.",
          "Solo Mac (Intel y chip M) y Windows; Aftershoot dice que solo está disponible para ordenadores de escritorio.",
          "En tu ordenador, según Aftershoot: selección con IA, edición con IA con perfiles de IA descargados y retoque con IA.",
          "En los servidores de Aftershoot, según su política de privacidad: entrenamiento de perfiles de IA, Galleries y, si se activa, la subida para mejorar la IA.",
          "Versión de escritorio más reciente con fecha: 2.26.0, del 21 de diciembre de 2026."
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
        "label": "¿Qué es Aftershoot?",
        "anchor": "what-is-aftershoot"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo empezar con Aftershoot",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Funciones principales",
        "anchor": "key-features"
      },
      {
        "label": "Funciones de IA y dónde se ejecutan",
        "anchor": "ai-features"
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
            "text": "Aftershoot es una app de suscripción y código cerrado para Mac y Windows que, según su fabricante, ejecuta la selección, la edición y el retoque de fotos con IA en tu propio ordenador y usa sus servidores solo para entrenar perfiles de IA, para Galleries y para una subida opcional destinada a mejorar la IA."
          },
          {
            "type": "plain-terms",
            "text": "La instalas en un Mac o un PC con Windows, importas una sesión y dejas que la IA seleccione, edite y retoque las fotos allí; el fabricante dice que no necesita internet, pero crear un perfil de IA personal, publicar una galería para clientes o dejar activado el ajuste de mejora de la IA envía imágenes a Aftershoot."
          }
        ],
        "items": [
          "Mantenimiento: la versión de escritorio más reciente con fecha (2.26.0) es del 21 de diciembre de 2026, así que no se aplica ningún aviso de proyecto abandonado.",
          "Fabricante: Aftershoot Inc., de Lewes, Delaware, Estados Unidos, según su política de privacidad; una empresa del grupo en India desarrolla y da soporte al servicio.",
          "Alcance: selección, edición, retoque y galerías para clientes dirigidos a fotógrafos; no es un asistente de chat ni de modelo de lenguaje.",
          "Plataformas: Mac (Intel y chip M) y Windows; Aftershoot dice que solo está disponible para ordenadores de escritorio.",
          "Nube: según la política de privacidad, el entrenamiento de perfiles de IA, Galleries y la subida «Help improve Aftershoot's AI» usan los servidores de Aftershoot; ese ajuste viene desactivado por defecto en el EEE y el Reino Unido y activado por defecto en el resto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Aftershoot en la práctica. Esta reseña se basa en la web, el registro de cambios, la página de descargas y la política de privacidad del fabricante."
          }
        ]
      },
      "overview": {
        "id": "what-is-aftershoot",
        "title": "¿Qué es Aftershoot?",
        "content": [
          "**Aftershoot es una app de escritorio que agrupa cuatro pasos del flujo de trabajo posterior a la sesión: selección, edición, retoque y, en un producto en línea aparte, galerías para clientes.** Según Aftershoot, la selección con IA agrupa duplicados y elige fotos en un modo automático o asistido, la edición con IA aprende el estilo de un fotógrafo a partir de fotos editadas, un preset de Lightroom o uno de más de 30 estilos predefinidos, y el retoque con IA trata la piel, los pelos sueltos, los reflejos de las gafas y los fondos en todo un álbum. Aftershoot menciona exportaciones a Lightroom Classic y Capture One, y un editor RAW para ajustes manuales.",
          "El fabricante es Aftershoot Inc., Lewes, Delaware, Estados Unidos, según la política de privacidad, que también nombra a Aftershoot Private Limited, en India, como empresa del grupo que desarrolla y da soporte al servicio. El pie de la web indica Aftershoot Pvt Ltd."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Aftershoot se descarga con instalador para Mac y Windows; Aftershoot ofrece una prueba de 30 días con acceso completo y sin tarjeta de crédito, y después vende planes mensuales o anuales.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[aftershoot.com](https://aftershoot.com)"
          },
          {
            "Opción": "Descarga",
            "Cómo conseguirlo": "[Página de descargas](https://aftershoot.com/downloads/): 2.27.1 para Mac y Windows"
          },
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "Instaladores separados para Intel y chip M"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Instalador para Windows"
          },
          {
            "Opción": "Prueba",
            "Cómo conseguirlo": "30 días, acceso completo, sin tarjeta (según Aftershoot)"
          },
          {
            "Opción": "Planes",
            "Cómo conseguirlo": "Desde 10 $/mes (selección), 45 $/mes los tres"
          },
          {
            "Opción": "Registro de cambios",
            "Cómo conseguirlo": "[Registro de cambios de Aftershoot](https://aftershoot.com/changelog/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[Política de privacidad de Aftershoot](https://aftershoot.com/privacy-policy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "No se encontró: software propietario"
          }
        ],
        "note": "La entrada fechada más reciente del registro de cambios es la app 2.26.0 del 21 de diciembre de 2026; la página de descargas ofrece la 2.27.1 sin fecha. Los precios proceden de la página principal de Aftershoot del 24 de diciembre de 2026; confirma el precio actual al pagar. Precios en dólares estadounidenses; en tu país pueden variar."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo empezar con Aftershoot",
        "content": [
          "**El orden sigue las páginas del fabricante.**"
        ],
        "numberedItems": [
          "Descarga el instalador para Intel, chip M o Windows en [aftershoot.com/downloads](https://aftershoot.com/downloads/) e instálalo.",
          "Inicia la prueba de 30 días; según el fabricante, sin tarjeta.",
          "Importa tus archivos RAW o JPEG.",
          "En la pantalla de importación, decide si «Help improve Aftershoot's AI» estará activado en ese álbum.",
          "Ejecuta la selección automática o asistida y revisa tú las elecciones.",
          "Aplica un estilo, un ajuste de Lightroom o tu perfil de IA y retoca.",
          "Exporta a Lightroom Classic o Capture One con valoraciones y etiquetas."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Aftershoot indica como mínimo una CPU de 4 núcleos y 8 GB de RAM, macOS Catalina o posterior en Mac y Windows 8 o posterior en Windows.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Mac",
            "Qué dicen las fuentes": "CPU de 4 núcleos, 8 GB de RAM, macOS Catalina o posterior"
          },
          {
            "Elemento": "Windows",
            "Qué dicen las fuentes": "CPU de 4 núcleos, 8 GB de RAM, Windows 8 o posterior"
          },
          {
            "Elemento": "Gráficos",
            "Qué dicen las fuentes": "El renderizado de vistas previas y el retoque pueden no funcionar de forma fiable con gráficos integrados de Intel o GPU con menos de 2 GB de VRAM"
          },
          {
            "Elemento": "Dispositivos",
            "Qué dicen las fuentes": "Hasta dos dispositivos por licencia, según los términos"
          },
          {
            "Elemento": "Móvil",
            "Qué dicen las fuentes": "Solo escritorio, según la página de descarga"
          },
          {
            "Elemento": "Internet",
            "Qué dicen las fuentes": "No hace falta para procesar, según Aftershoot; comprobaciones de cuenta y plan sin describir"
          }
        ],
        "note": "Estos datos proceden de la página de descargas, la página principal y las condiciones de Aftershoot."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones principales",
        "content": [
          "**Estas funciones proceden de la web y el registro de cambios de Aftershoot.**"
        ],
        "items": [
          "**Selección.** Selección con IA automática y asistida, agrupación de duplicados, Survey Mode, una herramienta de valoración llamada Spray Can y Cull to Target, que devuelve un número fijado de fotos, según la versión del 21 de septiembre de 2026.",
          "**Edición.** Perfiles de IA entrenados con tus fotos editadas o con un preset importado, más de 30 estilos predefinidos y un editor RAW; la versión del 21 de diciembre de 2026 añade Virtual Copies y un selector de balance de blancos.",
          "**Retoque.** Piel, pelo, reflejos de gafas, cambio de fondo y eliminación de distracciones en todo un lote; la versión del 29 de octubre de 2026 añade elementos como Glass Glare, Dodge and Burn y Smart Object Removal (beta).",
          "**Tethering.** Disparar directamente a la app con una cámara compatible por USB, según la entrada del registro de cambios del 29 de octubre de 2026.",
          "**Galleries.** Galerías en línea para clientes con revisión, búsqueda por rostros y venta de impresiones, que se vende como un producto aparte en la nube."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "Funciones de IA y dónde se ejecutan",
        "content": [
          "**Aftershoot dice que su selección, edición y retoque trabajan en tu ordenador, y su política de privacidad enumera los casos en que las imágenes salen de él.** La IA es de imágenes; no se describe ningún asistente de chat ni modelo de lenguaje."
        ],
        "columns": [
          "Función de IA",
          "Dónde se ejecuta, según Aftershoot"
        ],
        "rows": [
          {
            "Función de IA": "Selección con IA",
            "Dónde se ejecuta, según Aftershoot": "En tu ordenador; «No internet needed»"
          },
          {
            "Función de IA": "Edición con IA y perfiles de IA",
            "Dónde se ejecuta, según Aftershoot": "En tu ordenador una vez descargados los perfiles"
          },
          {
            "Función de IA": "Retoque con IA",
            "Dónde se ejecuta, según Aftershoot": "En tu ordenador, incluso sin conexión"
          },
          {
            "Función de IA": "Crear un perfil de IA personal",
            "Dónde se ejecuta, según Aftershoot": "Imágenes enviadas a Aftershoot, según la política de privacidad"
          },
          {
            "Función de IA": "Entrenar perfiles de IA en la app",
            "Dónde se ejecuta, según Aftershoot": "En los servidores de Aftershoot"
          },
          {
            "Función de IA": "«Help improve Aftershoot's AI»",
            "Dónde se ejecuta, según Aftershoot": "Sube originales y ediciones si está activo en un álbum"
          },
          {
            "Función de IA": "Galleries",
            "Dónde se ejecuta, según Aftershoot": "En línea; Aftershoot guarda las galerías publicadas"
          },
          {
            "Función de IA": "Aftershoot API",
            "Dónde se ejecuta, según Aftershoot": "En los servidores de Aftershoot; producto aparte"
          }
        ],
        "note": "Son declaraciones de Aftershoot en su web y política de privacidad; no nombra los modelos."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Selección de boda.** La IA agrupa duplicados y Cull to Target deja un número fijo de fotos.",
          "**Un estilo propio y constante.** Importa fotos editadas para crear un perfil de IA personal (para ello las imágenes se envían a Aftershoot).",
          "**Objetos del local.** Smart Object Removal (beta) quita señales de salida, extintores, alarmas y termostatos en lote."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Dejar activada sin querer la mejora de la IA.** Fuera del EEE y el Reino Unido está activada hasta que la apagas, según la política de privacidad.",
          "**Retocar con una gráfica débil.** Aftershoot dice que la vista previa y el retoque pueden fallar con gráficos Intel integrados o menos de 2 GB de VRAM.",
          "**Esperar una app móvil.** La página de descargas indica que solo existe para escritorio.",
          "**Creer que Galleries es local.** Las galerías publicadas las guarda Aftershoot en línea."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El sitio web de Aftershoot dice «Your data is only yours. Images are processed locally on your Windows/Mac, and are never stored on our servers.», mientras que su política de privacidad dice «Most of Aftershoot's work on your photographs happens on your own computer» y enumera cuándo salen las imágenes de él.** La página de edición de Aftershoot dice además que las imágenes siempre se guardan y procesan en tu ordenador, nunca en los servidores de Aftershoot; la política de privacidad es la declaración más detallada, así que léela antes de enviar trabajos sensibles.",
          "Según la política de privacidad, «Help improve Aftershoot's AI» está desactivado salvo que lo actives en el Espacio Económico Europeo y el Reino Unido, y activado salvo que lo desactives en el resto. Si está activo para un álbum, las imágenes en su resolución original y las ediciones se usan para entrenar modelos que utilizan todos los clientes. Aftershoot dice que puedes desactivarlo en la pantalla de importación, y sus preguntas frecuentes sobre datos indican que el producto sigue funcionando por completo. Esas preguntas añaden que los datos se almacenan en Google Cloud hasta que pidas su eliminación y que Aftershoot usa PostHog y Omni para analítica de producto.",
          "La página de la política de privacidad leída el 24 de diciembre de 2026 indica que entra en vigor el 10 de enero de 2027 y se publica con la versión 2.28.0 de la app de escritorio; hasta que actualices, a la app le sigue aplicando la versión anterior de la política."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante. Quien trabaje con acuerdos de confidencialidad o fotografíe a otras personas debería revisar la exclusión y los ajustes de galería; esto no es asesoramiento legal."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Fotógrafos profesionales con Mac o Windows** que hacen bodas, eventos o retratos y quieren selección, edición y retoque en una sola app de suscripción, tal como la describe Aftershoot.",
          "**Fotógrafos con dudas de NDA o privacidad** que mantendrán desactivado el ajuste de mejora de la IA, evitarán Galleries y contrastarán la política de privacidad con sus contratos de clientes.",
          "**Estudios que usan Lightroom Classic o Capture One** y quieren exportaciones con valoraciones y etiquetas, que Aftershoot dice conservar."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "content": [
          "Estas tres herramientas de fotos reseñadas son las alternativas más cercanas del directorio; ninguna es una app dedicada a la selección y el retoque para flujos de bodas."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[ACDSee Photo Studio Ultimate](/es/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plataformas": "Windows",
            "Precio / licencia": "Licencia perpetua / código cerrado",
            "Diferencia clave": "Gestor de fotos y editor RAW con capas; la IA principal se ejecuta en el PC según su fabricante, las herramientas generativas usan la nube"
          },
          {
            "App": "[Excire Foto](/es/power-local-llm/excire-foto-review)",
            "Plataformas": "Windows, Mac",
            "Precio / licencia": "Compra única / código cerrado",
            "Diferencia clave": "Gestor de fotos cuya búsqueda y selección con IA se ejecutan en local según su fabricante; sin editor"
          },
          {
            "App": "[Facet](/es/power-local-llm/facet-review)",
            "Plataformas": "Autoalojado (Docker o Python), navegador",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Galería de código abierto con puntuación y selección y reconocimiento facial local; configuración en terminal"
          }
        ],
        "note": "Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Aftershoot es un LLM local?",
            "a": "No. Las fuentes describen IA de imágenes para seleccionar, editar y retocar, y no nombran ninguna función de chat ni modelo de lenguaje."
          },
          {
            "q": "¿Aftershoot funciona sin conexión a internet?",
            "a": "Según Aftershoot, sí para el procesamiento: su página de inicio dice que no hace falta internet. Crear un perfil de IA personal, Galleries y la subida para mejorar la IA envían imágenes a Aftershoot, y Aftershoot no describe cómo funcionan las comprobaciones de cuenta o de plan."
          },
          {
            "q": "¿Qué partes usan la nube?",
            "a": "Según la política de privacidad: crear o actualizar un perfil de IA personal, el entrenamiento de perfiles de IA en el servidor, publicar galerías en Aftershoot Galleries, enviar imágenes al soporte y, si está activa, la subida «Help improve Aftershoot's AI»."
          },
          {
            "q": "¿Cuánto cuesta?",
            "a": "Según la página de inicio de Aftershoot, el plan completo con selección, edición y retoque con IA empieza en 45 $ al mes con facturación anual; la selección empieza en 10 $, la edición en 30 $ y el retoque en 20 $ al mes, y el precio es fijo, no por imagen. Su página de selección indica 15 $ al mes por la selección con facturación mensual. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "q": "¿Puedo probarlo antes?",
            "a": "Sí, Aftershoot ofrece una prueba de 30 días con acceso completo y sin tarjeta de crédito, según su página de inicio."
          },
          {
            "q": "¿Sigue manteniéndose?",
            "a": "Sí, según las pruebas leídas: el registro de cambios lista versiones de escritorio del 25 de agosto, 21 de septiembre, 29 de octubre y 21 de diciembre de 2026, y la página de descarga indica una versión más reciente para Mac sin fecha."
          },
          {
            "q": "¿Funciona en un móvil o una tableta?",
            "a": "No. La página de descarga de Aftershoot dice que solo está disponible para ordenadores de escritorio; Galleries se ven en línea."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Aftershoot reúne selección, edición y retoque con IA en una app de suscripción para Mac y Windows y, según el fabricante, ese trabajo se hace en tu equipo sin internet. Es de código cerrado; el entrenamiento de perfiles, Galleries y el ajuste de mejora de la IA usan sus servidores y, según la política de privacidad, ese ajuste viene activado fuera del EEE y el Reino Unido. Encaja con fotógrafos profesionales que acepten una suscripción y revisen la privacidad."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de inicio de Aftershoot](https://aftershoot.com) — descripción del producto, declaración sobre uso sin conexión, planes y prueba, consultada el 24 de diciembre de 2026.",
          "[Página de descarga de Aftershoot](https://aftershoot.com/downloads/) — versiones, plataformas y requisitos mínimos, consultada el 24 de diciembre de 2026.",
          "[Registro de cambios de Aftershoot](https://aftershoot.com/changelog/) — versiones de escritorio del 25 de agosto al 21 de diciembre de 2026.",
          "[Página de selección con IA de Aftershoot](https://aftershoot.com/selects/) y [página de edición con IA](https://aftershoot.com/edit/) — declaraciones sobre funciones y procesamiento, consultadas el 24 de diciembre de 2026.",
          "[Página de retoque de Aftershoot](https://aftershoot.com/retouching/) y [página de Galleries](https://aftershoot.com/galleries/) — declaración sobre el procesamiento del retoque y almacenamiento de galerías, consultadas el 24 de diciembre de 2026.",
          "[Política de privacidad de Aftershoot](https://aftershoot.com/privacy-policy/) — cuándo salen las imágenes de tu ordenador, ajuste de mejora de la IA, entidad fabricante, consultada el 24 de diciembre de 2026.",
          "[Preguntas frecuentes sobre datos de Aftershoot](https://aftershoot.com/transparency-page/) — exclusión voluntaria, lugar de almacenamiento y analítica, consultadas el 24 de diciembre de 2026.",
          "[Términos de uso de Aftershoot](https://aftershoot.com/terms-of-use/) — límite de dispositivos por licencia y ley aplicable, consultados el 24 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de ACDSee Photo Studio Ultimate](/es/power-local-llm/acdsee-photo-studio-ultimate-review) — un gestor de fotos y editor RAW para Windows con IA local y en la nube.",
          "[Reseña de Excire Foto](/es/power-local-llm/excire-foto-review) — un gestor de fotos para Windows y Mac con búsqueda y selección con IA locales.",
          "[Reseña de Facet](/es/power-local-llm/facet-review) — una galería de código abierto para puntuar y seleccionar fotos con reconocimiento facial local.",
          "[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Image & Video Generation",
    "heroImage": "/images/aftershoot-review-hero-fr.webp",
    "title": "Aftershoot Review : tri photo par IA sur votre ordinateur",
    "seoTitle": "Aftershoot Review : tri photo par IA sur votre ordinateur",
    "intro": "Aftershoot est une application de bureau propriétaire pour Mac et Windows qui trie, édite et retouche les photos des photographes professionnels avec l’IA. Selon Aftershoot, l’IA travaille sur votre ordinateur sans Internet, tandis que l’entraînement des profils, l’envoi facultatif « Help improve Aftershoot's AI » et le produit Galleries utilisent ses serveurs. Elle est vendue par abonnement.",
    "metaDescription": "Aftershoot trie, édite et retouche vos séances sur votre Mac ou PC, selon l’éditeur. Installation, configuration, tarifs, vie privée, alternatives.",
    "twitterDescription": "Aftershoot Review : tri, édition et retouche par IA sur votre ordinateur, selon l’éditeur, avec 30 jours d’essai.",
    "audience": "Photographes professionnels sur Mac ou Windows qui veulent trier, éditer et retoucher une séance avec l’IA et doivent savoir lesquelles de ces étapes, selon Aftershoot, restent sur leur ordinateur et lesquelles envoient des images à ses serveurs.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test d’Aftershoot",
    "targetKeywords": [
      "aftershoot avis",
      "aftershoot tri photo ia",
      "aftershoot fonctionne hors ligne",
      "logiciel de tri photo par ia",
      "aftershoot confidentialité entraînement ia",
      "aftershoot prix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aftershoot trie, édite et retouche une séance entière sur votre propre Mac ou PC Windows, et selon l’éditeur sans connexion Internet.** C’est une application propriétaire par abonnement avec 30 jours d’essai sans carte bancaire ; l’entraînement des profils IA, Galleries et un envoi destiné à améliorer l’IA passent par les serveurs d’Aftershoot.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Aftershoot ?",
        "answer": "Selon Aftershoot, le tri, l’édition et la retouche s’exécutent sur votre ordinateur, même hors ligne : la séance n’a pas à être envoyée au préalable. La politique de confidentialité liste les exceptions : créer ou entraîner un profil IA, publier une galerie, envoyer des images au support et l’envoi d’amélioration de l’IA s’il est activé.",
        "bullets": [
          "Code fermé ; selon Aftershoot, forfaits dès 10 $ par mois avec facturation annuelle et un essai de 30 jours sans carte bancaire.",
          "Mac (Intel et puce M) et Windows uniquement ; Aftershoot indique qu’elle n’existe que pour ordinateurs de bureau.",
          "Sur votre ordinateur, selon Aftershoot : tri par IA, édition par IA avec des profils d’IA téléchargés et retouche par IA.",
          "Sur les serveurs d’Aftershoot, selon sa politique de confidentialité : entraînement de profils d’IA, Galleries et, s’il est activé, l’envoi pour améliorer l’IA.",
          "Version de bureau datée la plus récente : 2.26.0, du 21 décembre 2026."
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
        "label": "Qu’est-ce qu’Aftershoot ?",
        "anchor": "what-is-aftershoot"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Aftershoot",
        "anchor": "setup"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions principales",
        "anchor": "key-features"
      },
      {
        "label": "Fonctions d’IA et où elles s’exécutent",
        "anchor": "ai-features"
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
        "label": "À qui il s’adresse",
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
            "text": "Aftershoot est une appli par abonnement à code fermé pour Mac et Windows qui, selon son éditeur, exécute le tri, l’édition et la retouche photo par IA sur votre propre ordinateur et n’utilise ses serveurs que pour l’entraînement de profils d’IA, Galleries et un envoi facultatif destiné à améliorer l’IA."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez sur un Mac ou un PC Windows, importez une séance et laissez l’IA trier, éditer et retoucher les photos sur place ; l’éditeur dit que cela ne demande pas internet, mais créer un profil d’IA personnel, publier une galerie client ou laisser activé le réglage d’amélioration de l’IA envoie des images à Aftershoot."
          }
        ],
        "items": [
          "Maintenance : la version de bureau datée la plus récente (2.26.0) date du 21 décembre 2026 ; aucun avertissement de projet délaissé ne s’applique donc.",
          "Éditeur : Aftershoot Inc. de Lewes, Delaware, États-Unis, selon sa politique de confidentialité ; une société du groupe en Inde développe et assure le service.",
          "Périmètre : tri, édition, retouche et galeries clients pour photographes ; ce n’est pas un assistant de chat ni de modèle de langage.",
          "Plateformes : Mac (Intel et puce M) et Windows ; Aftershoot indique qu’elle n’existe que pour ordinateurs de bureau.",
          "Cloud : selon la politique de confidentialité, l’entraînement de profils d’IA, Galleries et l’envoi « Help improve Aftershoot's AI » utilisent les serveurs d’Aftershoot ; ce réglage est désactivé par défaut dans l’EEE et au Royaume-Uni, activé par défaut ailleurs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Aftershoot en conditions réelles. Cet avis s’appuie sur le site, le journal des versions, la page de téléchargement et la politique de confidentialité de l’éditeur."
          }
        ]
      },
      "overview": {
        "id": "what-is-aftershoot",
        "title": "Qu’est-ce qu’Aftershoot ?",
        "content": [
          "**Aftershoot est une appli de bureau qui réunit quatre étapes du flux de travail après la séance : tri, édition, retouche et, dans un produit en ligne distinct, galeries clients.** Selon Aftershoot, le tri par IA regroupe les doublons et propose des sélections en mode automatique ou assisté, l’édition par IA apprend le style d’un photographe à partir de photos éditées, d’un preset Lightroom ou de l’un des plus de 30 styles prédéfinis, et la retouche par IA traite la peau, les cheveux rebelles, les reflets de lunettes et les arrière-plans sur tout un album. Aftershoot cite des exports vers Lightroom Classic et Capture One, ainsi qu’un éditeur RAW pour les réglages manuels.",
          "L’éditeur est Aftershoot Inc., Lewes, Delaware, États-Unis, selon la politique de confidentialité, qui nomme aussi Aftershoot Private Limited, en Inde, comme société du groupe qui développe et assure le service. Le pied de page du site indique Aftershoot Pvt Ltd."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Aftershoot se télécharge sous forme d’installateur pour Mac et Windows ; Aftershoot propose un essai de 30 jours avec accès complet et sans carte bancaire, puis vend des forfaits mensuels ou annuels.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[aftershoot.com](https://aftershoot.com)"
          },
          {
            "Option": "Téléchargement",
            "Comment l’obtenir": "[Page de téléchargement](https://aftershoot.com/downloads/) : 2.27.1 pour Mac et Windows"
          },
          {
            "Option": "Mac",
            "Comment l’obtenir": "Installateurs séparés pour Intel et puce M"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "Installateur pour Windows"
          },
          {
            "Option": "Essai",
            "Comment l’obtenir": "30 jours, accès complet, sans carte (selon Aftershoot)"
          },
          {
            "Option": "Forfaits",
            "Comment l’obtenir": "Dès 10 $/mois (tri), 45 $/mois pour les trois"
          },
          {
            "Option": "Journal des modifications",
            "Comment l’obtenir": "[Journal des modifications d’Aftershoot](https://aftershoot.com/changelog/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité d’Aftershoot](https://aftershoot.com/privacy-policy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "Aucun trouvé : logiciel propriétaire"
          }
        ],
        "note": "La dernière entrée datée du journal des versions est l’application 2.26.0 du 21 décembre 2026 ; la page de téléchargement propose la 2.27.1 sans date. Les prix viennent de la page d’accueil d’Aftershoot du 24 décembre 2026 ; vérifiez le prix au moment du paiement. Prix en dollars américains ; ils peuvent différer en France."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Aftershoot",
        "content": [
          "**L’ordre suit les pages de l’éditeur.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur Intel, puce M ou Windows sur [aftershoot.com/downloads](https://aftershoot.com/downloads/) et installez-le.",
          "Lancez l’essai de 30 jours ; selon l’éditeur, sans carte bancaire.",
          "Importez vos fichiers RAW ou JPEG.",
          "Sur l’écran d’import, décidez si « Help improve Aftershoot's AI » doit être activé pour cet album.",
          "Lancez le tri automatique ou assisté et contrôlez vous-même la sélection.",
          "Appliquez un style, un preset Lightroom ou votre profil IA, puis retouchez.",
          "Exportez vers Lightroom Classic ou Capture One avec notes et libellés."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**Aftershoot indique au minimum un processeur à 4 cœurs et 8 Go de RAM, macOS Catalina ou version ultérieure sur Mac et Windows 8 ou version ultérieure sous Windows.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Mac",
            "Ce que disent les sources": "Processeur 4 cœurs, 8 Go de RAM, macOS Catalina ou ultérieur"
          },
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Processeur 4 cœurs, 8 Go de RAM, Windows 8 ou ultérieur"
          },
          {
            "Élément": "Graphisme",
            "Ce que disent les sources": "Le rendu des aperçus et la retouche peuvent ne pas fonctionner de façon fiable avec un graphisme Intel intégré ou un GPU de moins de 2 Go de VRAM"
          },
          {
            "Élément": "Appareils",
            "Ce que disent les sources": "Jusqu’à deux appareils par licence, selon les conditions"
          },
          {
            "Élément": "Mobile",
            "Ce que disent les sources": "Bureau uniquement, selon la page de téléchargement"
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Inutile pour le traitement, selon Aftershoot ; vérifications du compte et du forfait non décrites"
          }
        ],
        "note": "Ces chiffres viennent de la page de téléchargement, de la page d’accueil et des conditions d’Aftershoot."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions principales",
        "content": [
          "**Ces fonctions viennent du site et du journal des versions d’Aftershoot.**"
        ],
        "items": [
          "**Tri.** Tri par IA automatique et assisté, regroupement des doublons, Survey Mode, un outil de notation appelé Spray Can et Cull to Target, qui renvoie un nombre de photos fixé, selon la version du 21 septembre 2026.",
          "**Édition.** Profils d’IA entraînés sur vos photos éditées ou sur un preset importé, plus de 30 styles prédéfinis et un éditeur RAW ; la version du 21 décembre 2026 ajoute Virtual Copies et une pipette de balance des blancs.",
          "**Retouche.** Peau, cheveux, reflets de lunettes, remplacement d’arrière-plan et suppression des éléments gênants sur tout un lot ; la version du 29 octobre 2026 ajoute notamment Glass Glare, Dodge and Burn et Smart Object Removal (bêta).",
          "**Tethering.** Prise de vue directement dans l’appli avec un appareil compatible en USB, selon l’entrée du journal des modifications du 29 octobre 2026.",
          "**Galleries.** Galeries clients en ligne avec validation, recherche par visage et vente de tirages, vendues comme produit cloud distinct."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "Fonctions d’IA et où elles s’exécutent",
        "content": [
          "**Aftershoot dit que son tri, son édition et sa retouche travaillent sur votre ordinateur, et sa politique de confidentialité énumère les cas où les images le quittent.** L’IA porte sur les images ; aucun assistant de chat ni modèle de langage n’est décrit."
        ],
        "columns": [
          "Fonction d’IA",
          "Où elle s’exécute, selon Aftershoot"
        ],
        "rows": [
          {
            "Fonction d’IA": "Tri par IA",
            "Où elle s’exécute, selon Aftershoot": "Sur votre ordinateur ; « No internet needed »"
          },
          {
            "Fonction d’IA": "Édition par IA avec profils d’IA",
            "Où elle s’exécute, selon Aftershoot": "Sur votre ordinateur une fois les profils téléchargés"
          },
          {
            "Fonction d’IA": "Retouche par IA",
            "Où elle s’exécute, selon Aftershoot": "Sur votre ordinateur, même hors ligne"
          },
          {
            "Fonction d’IA": "Créer un profil d’IA personnel",
            "Où elle s’exécute, selon Aftershoot": "Images envoyées à Aftershoot, selon la politique de confidentialité"
          },
          {
            "Fonction d’IA": "Entraîner des profils d’IA dans l’appli",
            "Où elle s’exécute, selon Aftershoot": "Sur les serveurs d’Aftershoot"
          },
          {
            "Fonction d’IA": "« Help improve Aftershoot's AI »",
            "Où elle s’exécute, selon Aftershoot": "Envoie originaux et modifications si activé pour un album"
          },
          {
            "Fonction d’IA": "Galleries",
            "Où elle s’exécute, selon Aftershoot": "En ligne ; galeries publiées conservées par Aftershoot"
          },
          {
            "Fonction d’IA": "Aftershoot API",
            "Où elle s’exécute, selon Aftershoot": "Sur les serveurs d’Aftershoot ; produit distinct"
          }
        ],
        "note": "Ce sont les déclarations d’Aftershoot sur son site et sa politique de confidentialité ; les modèles ne sont pas nommés."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Tri de mariage.** L’IA regroupe les doublons et Cull to Target conserve un nombre fixe de photos.",
          "**Un style personnel constant.** Importez des photos retouchées pour créer un profil IA (les images sont alors envoyées à Aftershoot).",
          "**Objets gênants du lieu.** Smart Object Removal (bêta) efface panneaux de sortie, extincteurs, alarmes et thermostats par lot."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Laisser l’amélioration de l’IA activée par mégarde.** Hors EEE et Royaume-Uni, elle l’est tant que vous ne la coupez pas, selon la politique de confidentialité.",
          "**Retoucher avec une puce graphique faible.** Aftershoot indique que l’aperçu et la retouche peuvent mal fonctionner avec les puces Intel intégrées ou moins de 2 Go de VRAM.",
          "**Attendre une appli mobile.** La page de téléchargement précise que seul le bureau est pris en charge.",
          "**Croire Galleries local.** Les galeries publiées sont hébergées par Aftershoot."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le site d’Aftershoot dit « Your data is only yours. Images are processed locally on your Windows/Mac, and are never stored on our servers. », tandis que sa politique de confidentialité dit « Most of Aftershoot's work on your photographs happens on your own computer » et énumère les cas où les images le quittent.** La page d’édition d’Aftershoot ajoute que les images sont toujours stockées et traitées sur votre ordinateur, jamais sur les serveurs d’Aftershoot ; la politique de confidentialité est la déclaration la plus détaillée, lisez-la donc avant d’envoyer des travaux sensibles.",
          "Selon la politique de confidentialité, « Help improve Aftershoot's AI » est désactivé tant que vous ne l’activez pas dans l’Espace économique européen et au Royaume-Uni, et activé tant que vous ne le désactivez pas ailleurs. Lorsqu’il est activé pour un album, les images en résolution d’origine et les modifications servent à entraîner des modèles que tous les clients utilisent. Aftershoot indique que vous pouvez le désactiver sur l’écran d’importation, et sa FAQ sur les données précise que le produit fonctionne alors toujours pleinement. Cette FAQ ajoute que les données sont stockées sur Google Cloud jusqu’à ce que vous demandiez leur suppression et qu’Aftershoot utilise PostHog et Omni pour l’analyse du produit.",
          "La page de la politique de confidentialité lue le 24 décembre 2026 indique qu’elle entre en vigueur le 10 janvier 2027 et qu’elle est publiée avec la version 2.28.0 de l’appli de bureau ; jusqu’à votre mise à jour, la version précédente de la politique s’applique à l’appli."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur. Si vous travaillez sous accord de confidentialité ou photographiez des tiers, vérifiez vous-même l’exclusion et les réglages de galerie ; ceci n’est pas un conseil juridique."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les photographes professionnels sur Mac ou Windows** qui font des mariages, des événements ou des portraits et veulent tri, édition et retouche dans une seule appli par abonnement, telle qu’Aftershoot la décrit.",
          "**Les photographes soucieux des NDA ou de la confidentialité** qui laisseront désactivé le réglage d’amélioration de l’IA, éviteront Galleries et compareront la politique de confidentialité à leurs contrats clients.",
          "**Les studios qui utilisent Lightroom Classic ou Capture One** et veulent des exports avec notes et étiquettes, qu’Aftershoot dit conserver."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "content": [
          "Ces trois outils photo testés sont les alternatives les plus proches de l’annuaire ; aucun n’est une appli dédiée au tri et à la retouche pour les flux de mariage."
        ],
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Appli": "[ACDSee Photo Studio Ultimate](/fr/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plateformes": "Windows",
            "Prix / licence": "Licence perpétuelle / code fermé",
            "Différence clé": "Gestionnaire de photos et éditeur RAW avec calques ; l’IA principale tourne sur le PC selon son éditeur, les outils génératifs passent par le cloud"
          },
          {
            "Appli": "[Excire Foto](/fr/power-local-llm/excire-foto-review)",
            "Plateformes": "Windows, Mac",
            "Prix / licence": "Achat unique / code fermé",
            "Différence clé": "Gestionnaire de photos dont la recherche et le tri par IA tournent en local selon son éditeur ; pas d’éditeur"
          },
          {
            "Appli": "[Facet](/fr/power-local-llm/facet-review)",
            "Plateformes": "Auto-hébergé (Docker ou Python), navigateur",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Galerie open source de notation et de tri avec reconnaissance faciale locale ; installation en terminal"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes actuels de chaque appli sur sa propre page."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Aftershoot est-il un LLM local ?",
            "a": "Non. Les sources décrivent une IA d’image pour le tri, l’édition et la retouche et ne nomment ni fonction de chat ni modèle de langage."
          },
          {
            "q": "Aftershoot fonctionne-t-il sans connexion internet ?",
            "a": "Selon Aftershoot, oui pour le traitement : sa page d’accueil dit qu’aucun internet n’est nécessaire. Un profil d’IA personnel, Galleries et l’envoi pour améliorer l’IA transmettent des images à Aftershoot, et Aftershoot ne décrit pas le fonctionnement des vérifications de compte ou de forfait."
          },
          {
            "q": "Quelles parties utilisent le cloud ?",
            "a": "Selon la politique de confidentialité : la création ou la mise à jour d’un profil d’IA personnel, l’entraînement de profils d’IA côté serveur, la publication de galeries dans Aftershoot Galleries, l’envoi d’images à l’assistance et, s’il est activé, l’envoi « Help improve Aftershoot's AI »."
          },
          {
            "q": "Combien ça coûte ?",
            "a": "Selon la page d’accueil d’Aftershoot, le forfait complet avec tri, édition et retouche par IA commence à 45 $ par mois avec facturation annuelle ; le tri commence à 10 $, l’édition à 30 $ et la retouche à 20 $ par mois, et le tarif est forfaitaire, non par image. Sa page de tri indique 15 $ par mois pour le tri en facturation mensuelle. Prix en dollars US ; les prix en France peuvent varier."
          },
          {
            "q": "Puis-je l’essayer d’abord ?",
            "a": "Oui, Aftershoot propose un essai de 30 jours avec accès complet et sans carte bancaire, selon sa page d’accueil."
          },
          {
            "q": "Est-il encore maintenu ?",
            "a": "Oui, d’après les éléments lus : le journal des modifications liste des versions de bureau du 25 août, du 21 septembre, du 29 octobre et du 21 décembre 2026, et la page de téléchargement indique une version Mac plus récente sans date."
          },
          {
            "q": "Fonctionne-t-il sur téléphone ou tablette ?",
            "a": "Non. La page de téléchargement d’Aftershoot indique qu’il n’existe que pour ordinateurs de bureau ; Galleries se consultent en ligne."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Aftershoot réunit tri, édition et retouche par IA dans une application par abonnement pour Mac et Windows et, selon l’éditeur, ce travail se fait sur votre ordinateur sans Internet. Elle est propriétaire ; l’entraînement des profils, Galleries et le réglage d’amélioration de l’IA passent par ses serveurs et, d’après la politique de confidentialité, ce réglage est activé par défaut hors de l’EEE et du Royaume-Uni. Elle convient aux photographes professionnels qui acceptent un abonnement et vérifient ces réglages."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page d’accueil d’Aftershoot](https://aftershoot.com) — description du produit, déclaration sur l’usage hors ligne, forfaits et essai, consultée le 24 décembre 2026.",
          "[Page de téléchargement d’Aftershoot](https://aftershoot.com/downloads/) — versions, plateformes et prérequis minimaux, consultée le 24 décembre 2026.",
          "[Journal des modifications d’Aftershoot](https://aftershoot.com/changelog/) — versions de bureau du 25 août au 21 décembre 2026.",
          "[Page de tri par IA d’Aftershoot](https://aftershoot.com/selects/) et [page d’édition par IA](https://aftershoot.com/edit/) — déclarations sur les fonctions et le traitement, consultées le 24 décembre 2026.",
          "[Page de retouche d’Aftershoot](https://aftershoot.com/retouching/) et [page Galleries](https://aftershoot.com/galleries/) — déclaration sur le traitement de la retouche et stockage des galeries, consultées le 24 décembre 2026.",
          "[Politique de confidentialité d’Aftershoot](https://aftershoot.com/privacy-policy/) — quand les images quittent votre ordinateur, réglage d’amélioration de l’IA, entité éditrice, consultée le 24 décembre 2026.",
          "[FAQ sur les données d’Aftershoot](https://aftershoot.com/transparency-page/) — refus de l’envoi, lieu de stockage et analyses, consultée le 24 décembre 2026.",
          "[Conditions d’utilisation d’Aftershoot](https://aftershoot.com/terms-of-use/) — limite d’appareils par licence et droit applicable, consultées le 24 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’ACDSee Photo Studio Ultimate](/fr/power-local-llm/acdsee-photo-studio-ultimate-review) — un gestionnaire de photos et éditeur RAW pour Windows avec IA locale et cloud.",
          "[Test d’Excire Foto](/fr/power-local-llm/excire-foto-review) — un gestionnaire de photos pour Windows et Mac avec recherche et tri par IA locaux.",
          "[Test de Facet](/fr/power-local-llm/facet-review) — une galerie open source de notation et de tri de photos avec reconnaissance faciale locale.",
          "[Annuaire des logiciels de LLM local](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Image & Video Generation",
    "heroImage": "/images/aftershoot-review-hero-ja.webp",
    "title": "Aftershootレビュー：自分のPCで動くAI写真セレクト",
    "seoTitle": "Aftershootレビュー：自分のPCで動くAI写真セレクト",
    "intro": "Aftershootは、プロの写真家向けにAIで写真を選別、編集、レタッチするMac・Windows用のクローズドソースアプリです。メーカーによると、AIはインターネットなしで自分のパソコン上で動きます。一方、AIプロファイル学習、任意の「Help improve Aftershoot's AI」アップロード、Galleriesは同社のサーバーを使います。料金は定額制です。",
    "metaDescription": "Aftershootはメーカーによると自分のMacやPCで写真のセレクト・編集・レタッチを実行。導入手順、必要環境、料金、プライバシー設定を解説。",
    "twitterDescription": "Aftershootレビュー：メーカーによるとセレクト・編集・レタッチを自分のPCで実行。30日間の無料試用あり。",
    "audience": "MacまたはWindowsでAIを使って撮影分のセレクト、編集、レタッチを行いたいプロの写真家で、Aftershootによればどの工程が自分のコンピューター上にとどまり、どの工程が画像をサーバーへ送るのかを知りたい方。",
    "readTime": "8分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Aftershootレビュー",
    "targetKeywords": [
      "aftershoot レビュー",
      "aftershoot aiセレクト",
      "aftershoot オフライン",
      "aiフォトカリングソフト",
      "aftershoot プライバシー ai学習",
      "aftershoot 料金"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aftershootは撮影データのセレクト、編集、レタッチを自分のMacやWindows PCで行えます。メーカーによればインターネット接続は不要です。** クローズドソースの定額制アプリで、クレジットカード不要の30日間試用があります。AIプロファイル学習、Galleries、AI改善用アップロードはAftershootのサーバーを使います。",
    "quickAnswerTop": {
      "ja": {
        "question": "Aftershootを使う利点は何ですか。",
        "answer": "メーカーによると、セレクト、編集、レタッチはオフラインでも自分のパソコンで実行され、撮影データを先にアップロードする必要がありません。例外はプライバシーポリシーに記載されています。AIプロファイルの作成・学習、ギャラリー公開、サポートへの画像送付、有効にした場合のAI改善用アップロードです。",
        "bullets": [
          "クローズドソース。Aftershootによると、年払いで月10ドルからのプランと、クレジットカード不要の30日間トライアルがあります。",
          "MacとWindowsのみ（MacはIntelとMチップ）。Aftershootはデスクトップ専用だとしています。",
          "Aftershootによると自分のコンピューター上で動作：AIセレクト、ダウンロード済みAIプロファイルによるAI編集、AIレタッチ。",
          "プライバシーポリシーによるとAftershootのサーバー上：AIプロファイルの学習、Galleries、オンの場合はAI改善用アップロード。",
          "日付付きの最新デスクトップリリース：バージョン2.26.0、2026年12月21日。"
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
        "label": "Aftershootとは",
        "anchor": "what-is-aftershoot"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Aftershootの導入手順",
        "anchor": "setup"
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
        "label": "AI機能と実行場所",
        "anchor": "ai-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるミス",
        "anchor": "common-mistakes"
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
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "Aftershootは、開発元によるとAIによる写真のセレクト、編集、レタッチをお使いのコンピューター上で実行し、AIプロファイルの学習、Galleries、任意のAI改善用アップロードにのみサーバーを使う、サブスクリプション制でクローズドソースのMac／Windowsアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "MacまたはWindows PCにインストールして撮影分を取り込み、AIにセレクト、編集、レタッチをさせます。開発元はこれにインターネットは不要だとしていますが、個人用AIプロファイルの作成、クライアント用ギャラリーの公開、AI改善設定をオンのままにすることは、画像をAftershootへ送ります。"
          }
        ],
        "items": [
          "メンテナンス：日付付きの最新デスクトップリリース（2.26.0）は2026年12月21日のもので、開発停滞の警告は該当しません。",
          "開発元：プライバシーポリシーによると、米国デラウェア州ルイスのAftershoot Inc.。インドのグループ会社がサービスを開発・サポートしています。",
          "対象範囲：写真家向けのセレクト、編集、レタッチ、クライアント用ギャラリー。チャットや言語モデルのアシスタントではありません。",
          "対応環境：Mac（IntelとMチップ）とWindows。Aftershootはデスクトップ専用としています。",
          "クラウド：プライバシーポリシーによると、AIプロファイルの学習、Galleries、「Help improve Aftershoot's AI」のアップロードはAftershootのサーバーを使います。この設定はEEAと英国では初期状態でオフ、それ以外では初期状態でオンです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはAftershootを実機で試していません。本レビューはメーカーのサイト、更新履歴、ダウンロードページ、プライバシーポリシーに基づきます。"
          }
        ]
      },
      "overview": {
        "id": "what-is-aftershoot",
        "title": "Aftershootとは",
        "content": [
          "**Aftershootは、撮影後のワークフローの4つの工程、つまりセレクト、編集、レタッチ、そして別のオンライン製品としてのクライアント用ギャラリーをまとめたデスクトップアプリです。** Aftershootによると、AIセレクトは重複をグループ化し、自動または支援モードで候補を選びます。AI編集は、編集済みの写真、Lightroomプリセット、または30種類以上のあらかじめ用意されたスタイルから写真家のスタイルを学習します。AIレタッチは、アルバム全体で肌、はみ出た髪、眼鏡の反射、背景を処理します。Aftershootは、Lightroom ClassicとCapture Oneへの書き出し、手動調整用のRAWエディターを挙げています。",
          "開発元は、プライバシーポリシーによると米国デラウェア州ルイスのAftershoot Inc.で、同ポリシーはサービスを開発・サポートするグループ会社としてインドのAftershoot Private Limitedも挙げています。ウェブサイトのフッターにはAftershoot Pvt Ltdと表示されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**AftershootはMacとWindows向けのインストーラー形式のダウンロードです。Aftershootは、フルアクセスでクレジットカード不要の30日間トライアルを提供し、その後は月払いまたは年払いのプランを販売しています。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "入手方法": "[aftershoot.com](https://aftershoot.com)"
          },
          {
            "項目": "ダウンロード",
            "入手方法": "[ダウンロードページ](https://aftershoot.com/downloads/)：MacとWindowsとも2.27.1"
          },
          {
            "項目": "Mac",
            "入手方法": "IntelとMチップで別々のインストーラー"
          },
          {
            "項目": "Windows",
            "入手方法": "Windows用インストーラー"
          },
          {
            "項目": "トライアル",
            "入手方法": "30日間、フルアクセス、カード不要（Aftershootによる）"
          },
          {
            "項目": "プラン",
            "入手方法": "月10ドルから（セレクト）、3機能で月45ドル"
          },
          {
            "項目": "変更履歴",
            "入手方法": "[Aftershootの変更履歴](https://aftershoot.com/changelog/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[Aftershootのプライバシーポリシー](https://aftershoot.com/privacy-policy/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "見つからず：プロプライエタリなソフトウェア"
          }
        ],
        "note": "更新履歴で日付がある最新版は2026年12月21日のデスクトップ版2.26.0で、ダウンロードページは日付のない2.27.1を配布しています。料金は2026年12月24日のAftershootトップページに基づきます。最新の金額は購入画面で確認してください。料金は米ドル表示で、日本では異なる場合があります。"
      },
      "setup": {
        "id": "setup",
        "title": "Aftershootの導入手順",
        "content": [
          "**メーカーのページに沿った順序です。**"
        ],
        "numberedItems": [
          "[aftershoot.com/downloads](https://aftershoot.com/downloads/)からIntel、Mチップ、Windowsのいずれかのインストーラーを入手して導入します。",
          "30日間の試用を始めます。メーカーによるとクレジットカードは不要です。",
          "RAWまたはJPEGファイルを読み込みます。",
          "読み込み画面で、そのアルバムの「Help improve Aftershoot's AI」を有効にするか決めます。",
          "自動またはアシストのAIセレクトを実行し、結果を自分で確認します。",
          "プリセットスタイル、Lightroomプリセット、自分のAIプロファイルを適用してレタッチします。",
          "レーティングとラベル付きでLightroom ClassicやCapture Oneに書き出します。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**Aftershootは最低要件として、4コアCPUと8 GBのRAM、MacではmacOS Catalina以降、WindowsではWindows 8以降を挙げています。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Mac",
            "情報源の記載": "4コアCPU、8 GB RAM、macOS Catalina以降"
          },
          {
            "項目": "Windows",
            "情報源の記載": "4コアCPU、8 GB RAM、Windows 8以降"
          },
          {
            "項目": "グラフィックス",
            "情報源の記載": "IntelのGPU内蔵グラフィックスや2 GB未満のVRAMのGPUでは、プレビュー描画とレタッチが安定して動かない場合がある"
          },
          {
            "項目": "デバイス",
            "情報源の記載": "利用規約によると1シートあたり最大2台"
          },
          {
            "項目": "モバイル",
            "情報源の記載": "ダウンロードページによるとデスクトップ専用"
          },
          {
            "項目": "インターネット",
            "情報源の記載": "Aftershootによると処理には不要。アカウントやプランの確認方法は記載なし"
          }
        ],
        "note": "これらの値はAftershootのダウンロードページ、トップページ、利用規約に基づきます。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下の機能はAftershootのサイトと更新履歴に基づきます。**"
        ],
        "items": [
          "**セレクト。** 自動と支援のAIセレクト、重複のグループ化、Survey Mode、Spray Canという評価ツール、指定した枚数の写真を返すCull to Target（2026年9月21日のリリースによる）。",
          "**編集。** 自分の編集済み写真や取り込んだプリセットで学習するAIプロファイル、30種類以上のあらかじめ用意されたスタイル、RAWエディター。2026年12月21日のリリースでVirtual Copiesとホワイトバランスピッカーが追加されました。",
          "**レタッチ。** 肌、髪、眼鏡の反射、背景の差し替え、邪魔なものの除去をバッチ全体に適用。2026年10月29日のリリースでGlass Glare、Dodge and Burn、Smart Object Removal（ベータ）などが追加されました。",
          "**テザー撮影。** 対応カメラをUSBで接続してアプリへ直接撮影（2026年10月29日の変更履歴による）。",
          "**Galleries。** 確認、顔検索、プリント販売を備えたオンラインのクライアント用ギャラリー。別のクラウド製品として販売されています。"
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "AI機能と実行場所",
        "content": [
          "**Aftershootは、セレクト、編集、レタッチはお使いのコンピューター上で動作するとしており、プライバシーポリシーは画像がコンピューターの外へ出るケースを挙げています。** AIは画像向けで、チャットアシスタントや言語モデルについての記載はありません。"
        ],
        "columns": [
          "AI機能",
          "Aftershootによる実行場所"
        ],
        "rows": [
          {
            "AI機能": "AIセレクト",
            "Aftershootによる実行場所": "お使いのコンピューター上。「No internet needed」"
          },
          {
            "AI機能": "AIプロファイルによるAI編集",
            "Aftershootによる実行場所": "プロファイルのダウンロード後はコンピューター上"
          },
          {
            "AI機能": "AIレタッチ",
            "Aftershootによる実行場所": "コンピューター上、オフラインでも可"
          },
          {
            "AI機能": "個人用AIプロファイルの作成",
            "Aftershootによる実行場所": "プライバシーポリシーによると画像をAftershootへ送信"
          },
          {
            "AI機能": "アプリ内でのAIプロファイル学習",
            "Aftershootによる実行場所": "Aftershootのサーバー上"
          },
          {
            "AI機能": "「Help improve Aftershoot's AI」",
            "Aftershootによる実行場所": "アルバムでオンの場合、原本と編集内容をアップロード"
          },
          {
            "AI機能": "Galleries",
            "Aftershootによる実行場所": "オンライン。公開ギャラリーはAftershootが保持"
          },
          {
            "AI機能": "Aftershoot API",
            "Aftershootによる実行場所": "Aftershootのサーバー上。別製品"
          }
        ],
        "note": "これはAftershootがサイトとプライバシーポリシーで述べている内容です。モデル名は公表されていません。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**婚礼写真の選別。** AIが類似カットをまとめ、Cull to Targetで残す枚数を指定できます。",
          "**自分の作風をそろえる。** 編集済みの写真を読み込んで個人用AIプロファイルを作ります（この場合、画像はAftershootに送信されます）。",
          "**会場の不要物。** Smart Object Removal（ベータ）で非常口表示、消火器、火災報知器、温度調節器を一括除去します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるミス",
        "items": [
          "**AI改善用アップロードの切り忘れ。** プライバシーポリシーによると、EEAと英国以外ではオフにするまで有効です。",
          "**非力なグラフィックスでのレタッチ。** Aftershootは、Intel内蔵グラフィックスやVRAM 2GB未満ではプレビューやレタッチが安定しない場合があるとしています。",
          "**スマホアプリを期待する。** ダウンロードページによると、対応はデスクトップのみです。",
          "**Galleriesをローカルと考える。** 公開したギャラリーはAftershootがオンラインで保管します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**Aftershootのウェブサイトは「Your data is only yours. Images are processed locally on your Windows/Mac, and are never stored on our servers.」と述べる一方、プライバシーポリシーは「Most of Aftershoot's work on your photographs happens on your own computer」と述べ、画像がコンピューターの外へ出るケースを挙げています。** Aftershootの編集ページも、画像は常にお使いのコンピューター上で保存・処理され、Aftershootのサーバーには置かれないと述べています。より詳しい記述はプライバシーポリシーなので、機密性の高い仕事の画像を送る前にお読みください。",
          "プライバシーポリシーによると、「Help improve Aftershoot's AI」は欧州経済領域と英国ではオンにしない限りオフ、それ以外ではオフにしない限りオンです。アルバムでオンの場合、元の解像度の画像と編集内容が、全ユーザーが使うモデルの学習に使われます。Aftershootは取り込み画面でオフにでき、データに関するFAQによればオフでも製品は完全に動作すると述べています。同FAQはさらに、削除を依頼するまでデータはGoogle Cloudに保存されること、製品分析にPostHogとOmniを使うことを加えています。",
          "2026年12月24日に読んだプライバシーポリシーのページには、2027年1月10日から有効で、デスクトップアプリのバージョン2.28.0とともに公開されると記載されています。アプリを更新するまでは、以前のバージョンのポリシーがアプリに適用されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはメーカーの説明です。守秘義務のある撮影や人物撮影では、オプトアウトとギャラリーの設定を自分で確認してください。法的助言ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**MacまたはWindowsのプロの写真家**。結婚式、イベント、ポートレートを撮影し、Aftershootの説明どおり、セレクト、編集、レタッチを1つのサブスクリプションアプリで行いたい方。",
          "**NDAやプライバシーが気になる写真家**。AI改善設定をオフのままにし、Galleriesを避けて、プライバシーポリシーをクライアントとの契約と照らし合わせる方。",
          "**Lightroom ClassicやCapture Oneを使うスタジオ**。評価とラベルが付いたまま書き出したい方。Aftershootはこれらを保持するとしています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "content": [
          "レビュー済みのこれら3つの写真ツールは、ディレクトリ内で最も近い代替です。結婚式向けワークフローに特化したセレクトとレタッチのアプリはありません。"
        ],
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[ACDSee Photo Studio Ultimate](/ja/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "対応環境": "Windows",
            "価格／ライセンス": "永続ライセンス／クローズドソース",
            "主な違い": "レイヤー付きの写真管理・RAW編集ソフト。開発元によると中核のAIはPC上で動作し、生成ツールはクラウドを使用"
          },
          {
            "アプリ": "[Excire Foto](/ja/power-local-llm/excire-foto-review)",
            "対応環境": "Windows、Mac",
            "価格／ライセンス": "買い切り／クローズドソース",
            "主な違い": "開発元によるとAI検索とセレクトがローカルで動作する写真管理ソフト。エディターなし"
          },
          {
            "アプリ": "[Facet](/ja/power-local-llm/facet-review)",
            "対応環境": "セルフホスト（DockerまたはPython）、ブラウザー",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ローカルの顔認識を備えたオープンソースのスコアリング・セレクト用ギャラリー。ターミナルで設定"
          }
        ],
        "note": "各アプリの最新の価格、ライセンス、対応環境は、それぞれの公式ページでご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Aftershootはローカルで動くLLMですか？",
            "a": "いいえ。情報源が説明しているのはセレクト、編集、レタッチ向けの画像AIで、チャット機能や言語モデルには触れていません。"
          },
          {
            "q": "Aftershootはインターネット接続なしで動きますか？",
            "a": "Aftershootによると、処理についてはその通りです。トップページにはインターネットは不要と書かれています。個人用AIプロファイルの作成、Galleries、AI改善用アップロードは画像をAftershootへ送ります。アカウントやプランの確認方法についての説明はありません。"
          },
          {
            "q": "どの部分がクラウドを使いますか？",
            "a": "プライバシーポリシーによると、個人用AIプロファイルの作成・更新、AIプロファイルのサーバー側での学習、Aftershoot Galleriesでのギャラリー公開、サポートへの画像送信、そしてオンの場合の「Help improve Aftershoot's AI」アップロードです。"
          },
          {
            "q": "料金はいくらですか？",
            "a": "Aftershootのトップページによると、AIセレクト、編集、レタッチをすべて含む総合プランは年払いで月45ドルから、セレクトは月10ドルから、編集は月30ドルから、レタッチは月20ドルからで、料金は画像ごとではなく定額です。セレクトのページには、月払いのセレクトは月15ドルと記載されています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            "q": "先に試せますか？",
            "a": "はい。Aftershootのトップページによると、フルアクセスでクレジットカード不要の30日間トライアルがあります。"
          },
          {
            "q": "まだメンテナンスされていますか？",
            "a": "読んだ限りではそうです。変更履歴には2026年8月25日、9月21日、10月29日、12月21日のデスクトップリリースが載っており、ダウンロードページには日付なしで、より新しいMac版が記載されています。"
          },
          {
            "q": "スマートフォンやタブレットで動きますか？",
            "a": "いいえ。Aftershootのダウンロードページによると、デスクトップ専用です。Galleriesはオンラインで閲覧します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "AftershootはAIによるセレクト、編集、レタッチを1つの定額制アプリ（Mac・Windows）にまとめています。メーカーによれば作業は自分のパソコンでネットなしに実行されます。クローズドソースで、AIプロファイル学習、Galleries、AI改善設定は同社のサーバーを使います。プライバシーポリシーによると、この設定はEEAと英国以外では初期状態でオンです。定額制を受け入れ、設定を確認できるプロの写真家に向いています。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Aftershootのトップページ](https://aftershoot.com) — 製品説明、オフラインに関する記述、プラン、トライアル。2026年12月24日確認。",
          "[Aftershootのダウンロードページ](https://aftershoot.com/downloads/) — バージョン、対応環境、最低要件。2026年12月24日確認。",
          "[Aftershootの変更履歴](https://aftershoot.com/changelog/) — 2026年8月25日から12月21日までのデスクトップリリース。",
          "[AftershootのAIセレクトのページ](https://aftershoot.com/selects/)と[AI編集のページ](https://aftershoot.com/edit/) — 機能と処理に関する記述。2026年12月24日確認。",
          "[Aftershootのレタッチのページ](https://aftershoot.com/retouching/)と[Galleriesのページ](https://aftershoot.com/galleries/) — レタッチの処理に関する記述とギャラリーのストレージ。2026年12月24日確認。",
          "[Aftershootのプライバシーポリシー](https://aftershoot.com/privacy-policy/) — 画像がコンピューターの外へ出る場合、AI改善設定、開発元の法人。2026年12月24日確認。",
          "[AftershootのデータFAQ](https://aftershoot.com/transparency-page/) — オプトアウト、保存場所、分析。2026年12月24日確認。",
          "[Aftershootの利用規約](https://aftershoot.com/terms-of-use/) — シートあたりのデバイス上限と準拠法。2026年12月24日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ACDSee Photo Studio Ultimateレビュー](/ja/power-local-llm/acdsee-photo-studio-ultimate-review) — ローカルAIとクラウドAIを備えたWindows向けの写真管理・RAW編集ソフト。",
          "[Excire Fotoレビュー](/ja/power-local-llm/excire-foto-review) — ローカルのAI検索とセレクトを備えたWindows・Mac向けの写真管理ソフト。",
          "[Facetレビュー](/ja/power-local-llm/facet-review) — ローカルの顔認識を備えた、オープンソースの写真スコアリング・セレクト用ギャラリー。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの完全なカタログ。"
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
    "theme": "Image & Video Generation",
    "heroImage": "/images/aftershoot-review-hero-pt.webp",
    "title": "Aftershoot Review: seleção com IA no seu computador",
    "seoTitle": "Aftershoot Review: seleção com IA no seu computador",
    "intro": "O Aftershoot é um app de desktop de código fechado para Mac e Windows que usa IA para selecionar, editar e retocar fotos de fotógrafos profissionais. Segundo a Aftershoot, a IA roda no seu computador sem internet, enquanto o treino de perfis, o envio opcional \"Help improve Aftershoot's AI\" e o produto Galleries usam os servidores dela. É vendido por assinatura.",
    "metaDescription": "O Aftershoot seleciona, edita e retoca ensaios no seu Mac ou PC, segundo o fabricante. Instalação, requisitos, planos, privacidade e alternativas.",
    "twitterDescription": "Aftershoot Review: seleção, edição e retoque com IA no seu computador, segundo o fabricante, com 30 dias de teste.",
    "audience": "Fotógrafos profissionais com Mac ou Windows que querem usar IA para selecionar, editar e retocar um ensaio e precisam saber quais dessas etapas, segundo o Aftershoot, ficam no próprio computador e quais enviam imagens aos servidores dele.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Aftershoot",
    "targetKeywords": [
      "aftershoot análise",
      "aftershoot seleção com ia",
      "aftershoot funciona offline",
      "software de seleção de fotos com ia",
      "aftershoot privacidade treinamento ia",
      "aftershoot preço"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Aftershoot seleciona, edita e retoca um ensaio inteiro no seu próprio Mac ou PC com Windows e, segundo o fabricante, sem precisar de internet.** É um app por assinatura de código fechado com 30 dias de teste sem cartão; o treino de perfis de IA, o Galleries e um envio para melhorar a IA usam os servidores da Aftershoot.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o Aftershoot?",
        "answer": "Segundo a Aftershoot, seleção, edição e retoque rodam no seu computador, mesmo offline, sem precisar enviar o ensaio antes. A política de privacidade lista as exceções: criar ou treinar um perfil de IA, publicar uma galeria, enviar imagens ao suporte e o envio para melhorar a IA quando estiver ativo.",
        "bullets": [
          "Código fechado; segundo o Aftershoot, planos a partir de US$ 10 por mês com cobrança anual e um teste de 30 dias sem cartão de crédito.",
          "Somente Mac (Intel e chip M) e Windows; o Aftershoot diz que está disponível apenas para desktops.",
          "No seu computador, segundo o Aftershoot: seleção com IA, edição com IA com perfis de IA baixados e retoque com IA.",
          "Nos servidores do Aftershoot, segundo a política de privacidade: treinamento de perfis de IA, Galleries e, se ativado, o envio para melhorar a IA.",
          "Versão de desktop mais recente com data: 2.26.0, de 21 de dezembro de 2026."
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
        "label": "O que é o Aftershoot?",
        "anchor": "what-is-aftershoot"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Como começar no Aftershoot",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Principais recursos",
        "anchor": "key-features"
      },
      {
        "label": "Recursos de IA e onde eles rodam",
        "anchor": "ai-features"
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
        "label": "Para quem serve",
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
        "label": "Veredicto",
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
            "text": "O Aftershoot é um app de assinatura e código fechado para Mac e Windows que, segundo o fabricante, executa a seleção, a edição e o retoque de fotos com IA no seu próprio computador e usa os servidores dele apenas para treinar perfis de IA, para o Galleries e para um envio opcional destinado a melhorar a IA."
          },
          {
            "type": "plain-terms",
            "text": "Você instala em um Mac ou PC com Windows, importa um ensaio e deixa a IA selecionar, editar e retocar as fotos ali; o fabricante diz que isso não precisa de internet, mas criar um perfil de IA pessoal, publicar uma galeria para clientes ou deixar ativada a configuração de melhoria da IA envia imagens ao Aftershoot."
          }
        ],
        "items": [
          "Manutenção: a versão de desktop mais recente com data (2.26.0) é de 21 de dezembro de 2026, então nenhum aviso de projeto parado se aplica.",
          "Fabricante: Aftershoot Inc., de Lewes, Delaware, Estados Unidos, segundo a política de privacidade; uma empresa do grupo na Índia desenvolve e dá suporte ao serviço.",
          "Escopo: seleção, edição, retoque e galerias para clientes voltados a fotógrafos; não é um assistente de chat nem de modelo de linguagem.",
          "Plataformas: Mac (Intel e chip M) e Windows; o Aftershoot diz que está disponível apenas para desktops.",
          "Nuvem: segundo a política de privacidade, o treinamento de perfis de IA, o Galleries e o envio «Help improve Aftershoot's AI» usam os servidores do Aftershoot; essa configuração vem desativada por padrão no EEE e no Reino Unido e ativada por padrão no restante."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Aftershoot na prática. Esta análise se baseia no site, no registro de mudanças, na página de download e na política de privacidade do fabricante."
          }
        ]
      },
      "overview": {
        "id": "what-is-aftershoot",
        "title": "O que é o Aftershoot?",
        "content": [
          "**O Aftershoot é um app de desktop que reúne quatro etapas do fluxo de trabalho pós-ensaio: seleção, edição, retoque e, em um produto online separado, galerias para clientes.** Segundo o Aftershoot, a seleção com IA agrupa duplicatas e escolhe fotos em um modo automático ou assistido, a edição com IA aprende o estilo de um fotógrafo a partir de fotos editadas, de um preset do Lightroom ou de um dos mais de 30 estilos prontos, e o retoque com IA trata pele, fios de cabelo soltos, reflexos de óculos e fundos em um álbum inteiro. O Aftershoot cita exportações para o Lightroom Classic e o Capture One, além de um editor RAW para ajustes manuais.",
          "O fabricante é a Aftershoot Inc., Lewes, Delaware, Estados Unidos, segundo a política de privacidade, que também cita a Aftershoot Private Limited, na Índia, como empresa do grupo que desenvolve e dá suporte ao serviço. O rodapé do site indica Aftershoot Pvt Ltd."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Aftershoot é baixado por instalador para Mac e Windows; o Aftershoot oferece um teste de 30 dias com acesso completo e sem cartão de crédito e depois vende planos mensais ou anuais.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[aftershoot.com](https://aftershoot.com)"
          },
          {
            "Opção": "Download",
            "Como obter": "[Página de download](https://aftershoot.com/downloads/): 2.27.1 para Mac e Windows"
          },
          {
            "Opção": "Mac",
            "Como obter": "Instaladores separados para Intel e chip M"
          },
          {
            "Opção": "Windows",
            "Como obter": "Instalador para Windows"
          },
          {
            "Opção": "Teste",
            "Como obter": "30 dias, acesso completo, sem cartão (segundo o Aftershoot)"
          },
          {
            "Opção": "Planos",
            "Como obter": "A partir de US$ 10/mês (seleção), US$ 45/mês os três"
          },
          {
            "Opção": "Registro de alterações",
            "Como obter": "[Registro de alterações do Aftershoot](https://aftershoot.com/changelog/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política de privacidade do Aftershoot](https://aftershoot.com/privacy-policy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "Nenhum encontrado: software proprietário"
          }
        ],
        "note": "A entrada datada mais recente do registro de mudanças é o app 2.26.0, de 21 de dezembro de 2026; a página de download oferece a 2.27.1 sem data. Os preços vêm da página inicial da Aftershoot de 24 de dezembro de 2026; confirme o preço atual no pagamento. Preços em dólares americanos; no Brasil podem ser diferentes."
      },
      "setup": {
        "id": "setup",
        "title": "Como começar no Aftershoot",
        "content": [
          "**A ordem segue as páginas do fabricante.**"
        ],
        "numberedItems": [
          "Baixe o instalador para Intel, chip M ou Windows em [aftershoot.com/downloads](https://aftershoot.com/downloads/) e instale.",
          "Inicie o teste de 30 dias; segundo o fabricante, sem cartão.",
          "Importe seus arquivos RAW ou JPEG.",
          "Na tela de importação, decida se \"Help improve Aftershoot's AI\" ficará ativo nesse álbum.",
          "Rode a seleção automática ou assistida e revise as escolhas.",
          "Aplique um estilo, um preset do Lightroom ou seu perfil de IA e retoque.",
          "Exporte para o Lightroom Classic ou Capture One com classificações e etiquetas."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O Aftershoot indica como mínimo uma CPU de 4 núcleos e 8 GB de RAM, macOS Catalina ou superior no Mac e Windows 8 ou superior no Windows.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Mac",
            "O que dizem as fontes": "CPU de 4 núcleos, 8 GB de RAM, macOS Catalina ou superior"
          },
          {
            "Item": "Windows",
            "O que dizem as fontes": "CPU de 4 núcleos, 8 GB de RAM, Windows 8 ou superior"
          },
          {
            "Item": "Gráficos",
            "O que dizem as fontes": "A renderização de pré-visualizações e o retoque podem não funcionar de forma confiável com gráficos integrados Intel ou GPUs com menos de 2 GB de VRAM"
          },
          {
            "Item": "Dispositivos",
            "O que dizem as fontes": "Até dois dispositivos por licença, segundo os termos"
          },
          {
            "Item": "Celular",
            "O que dizem as fontes": "Somente desktop, segundo a página de download"
          },
          {
            "Item": "Internet",
            "O que dizem as fontes": "Não é necessária para processar, segundo o Aftershoot; verificações de conta e plano não descritas"
          }
        ],
        "note": "Esses dados vêm da página de download, da página inicial e dos termos da Aftershoot."
      },
      "features": {
        "id": "key-features",
        "title": "Principais recursos",
        "content": [
          "**Estas funções vêm do site e do registro de mudanças da Aftershoot.**"
        ],
        "items": [
          "**Seleção.** Seleção com IA automática e assistida, agrupamento de duplicatas, Survey Mode, uma ferramenta de avaliação chamada Spray Can e o Cull to Target, que devolve um número definido de fotos, segundo a versão de 21 de setembro de 2026.",
          "**Edição.** Perfis de IA treinados com suas fotos editadas ou com um preset importado, mais de 30 estilos prontos e um editor RAW; a versão de 21 de dezembro de 2026 acrescenta Virtual Copies e um seletor de balanço de branco.",
          "**Retoque.** Pele, cabelo, reflexo de óculos, troca de fundo e remoção de distrações em um lote inteiro; a versão de 29 de outubro de 2026 acrescenta itens como Glass Glare, Dodge and Burn e Smart Object Removal (beta).",
          "**Tethering.** Fotografar direto no app com uma câmera compatível via USB, segundo a entrada do registro de alterações de 29 de outubro de 2026.",
          "**Galleries.** Galerias online para clientes com aprovação, busca por rosto e venda de impressões, vendidas como um produto de nuvem separado."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "Recursos de IA e onde eles rodam",
        "content": [
          "**O Aftershoot diz que a seleção, a edição e o retoque funcionam no seu computador, e a política de privacidade lista os casos em que as imagens saem dele.** A IA é de imagens; nenhum assistente de chat nem modelo de linguagem é descrito."
        ],
        "columns": [
          "Recurso de IA",
          "Onde roda, segundo o Aftershoot"
        ],
        "rows": [
          {
            "Recurso de IA": "Seleção com IA",
            "Onde roda, segundo o Aftershoot": "No seu computador; «No internet needed»"
          },
          {
            "Recurso de IA": "Edição com IA e perfis de IA",
            "Onde roda, segundo o Aftershoot": "No seu computador depois de baixados os perfis"
          },
          {
            "Recurso de IA": "Retoque com IA",
            "Onde roda, segundo o Aftershoot": "No seu computador, até offline"
          },
          {
            "Recurso de IA": "Criar um perfil de IA pessoal",
            "Onde roda, segundo o Aftershoot": "Imagens enviadas ao Aftershoot, segundo a política de privacidade"
          },
          {
            "Recurso de IA": "Treinar perfis de IA no app",
            "Onde roda, segundo o Aftershoot": "Nos servidores do Aftershoot"
          },
          {
            "Recurso de IA": "«Help improve Aftershoot's AI»",
            "Onde roda, segundo o Aftershoot": "Envia originais e edições se ativo em um álbum"
          },
          {
            "Recurso de IA": "Galleries",
            "Onde roda, segundo o Aftershoot": "Online; o Aftershoot guarda as galerias publicadas"
          },
          {
            "Recurso de IA": "Aftershoot API",
            "Onde roda, segundo o Aftershoot": "Nos servidores do Aftershoot; produto separado"
          }
        ],
        "note": "São declarações da própria Aftershoot no site e na política de privacidade; os modelos não são nomeados."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Seleção de casamento.** A IA agrupa duplicadas e o Cull to Target mantém um número definido de fotos.",
          "**Um estilo próprio e constante.** Importe fotos editadas para criar um perfil de IA pessoal (para isso as imagens são enviadas à Aftershoot).",
          "**Objetos do local.** O Smart Object Removal (beta) remove placas de saída, extintores, alarmes e termostatos em lote."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Deixar o envio de melhoria ativo sem querer.** Fora do EEE e do Reino Unido ele fica ligado até você desligar, segundo a política de privacidade.",
          "**Retocar com vídeo fraco.** A Aftershoot diz que prévia e retoque podem falhar em gráficos Intel integrados ou com menos de 2 GB de VRAM.",
          "**Esperar um app de celular.** A página de download informa que é só para desktop.",
          "**Achar que o Galleries é local.** As galerias publicadas ficam on-line na Aftershoot."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O site do Aftershoot diz «Your data is only yours. Images are processed locally on your Windows/Mac, and are never stored on our servers.», enquanto a política de privacidade diz «Most of Aftershoot's work on your photographs happens on your own computer» e lista quando as imagens saem dele.** A página de edição do Aftershoot também diz que as imagens são sempre armazenadas e processadas no seu computador, nunca nos servidores do Aftershoot; a política de privacidade é a declaração mais detalhada, então leia-a antes de enviar trabalhos sensíveis.",
          "Segundo a política de privacidade, «Help improve Aftershoot's AI» fica desativado, a menos que você o ative, no Espaço Econômico Europeu e no Reino Unido, e ativado, a menos que você o desative, no restante. Quando está ativo para um álbum, as imagens na resolução original e as edições são usadas para treinar modelos que todos os clientes usam. O Aftershoot diz que você pode desativá-lo na tela de importação, e as perguntas frequentes sobre dados dizem que o produto continua funcionando por completo. Essas perguntas acrescentam que os dados ficam no Google Cloud até você pedir a exclusão e que o Aftershoot usa PostHog e Omni para análise do produto.",
          "A página da política de privacidade lida em 24 de dezembro de 2026 informa que ela entra em vigor em 10 de janeiro de 2027 e é publicada com a versão 2.28.0 do app de desktop; até você atualizar, a versão anterior da política se aplica ao app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante. Quem trabalha sob acordo de confidencialidade ou fotografa terceiros deve conferir a opção de exclusão e as galerias; isto não é aconselhamento jurídico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Fotógrafos profissionais com Mac ou Windows** que fazem casamentos, eventos ou retratos e querem seleção, edição e retoque em um único app de assinatura, como o Aftershoot o descreve.",
          "**Fotógrafos preocupados com NDA ou privacidade** que vão manter desativada a configuração de melhoria da IA, evitar o Galleries e comparar a política de privacidade com seus contratos com clientes.",
          "**Estúdios que usam Lightroom Classic ou Capture One** e querem exportações com avaliações e rótulos, que o Aftershoot diz preservar."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "content": [
          "Estas três ferramentas de fotos analisadas são as alternativas mais próximas do diretório; nenhuma é um app dedicado a seleção e retoque para fluxos de casamento."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[ACDSee Photo Studio Ultimate](/pt/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plataformas": "Windows",
            "Preço / licença": "Licença perpétua / código fechado",
            "Diferença principal": "Gerenciador de fotos e editor RAW com camadas; a IA principal roda no PC segundo o fabricante, as ferramentas generativas usam a nuvem"
          },
          {
            "App": "[Excire Foto](/pt/power-local-llm/excire-foto-review)",
            "Plataformas": "Windows, Mac",
            "Preço / licença": "Compra única / código fechado",
            "Diferença principal": "Gerenciador de fotos cuja busca e seleção com IA rodam localmente segundo o fabricante; sem editor"
          },
          {
            "App": "[Facet](/pt/power-local-llm/facet-review)",
            "Plataformas": "Auto-hospedado (Docker ou Python), navegador",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Galeria de código aberto com pontuação e seleção e reconhecimento facial local; configuração no terminal"
          }
        ],
        "note": "Confirme o preço, a licença e as plataformas atuais de cada app na própria página dele."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Aftershoot é um LLM local?",
            "a": "Não. As fontes descrevem IA de imagens para seleção, edição e retoque e não citam nenhum recurso de chat nem modelo de linguagem."
          },
          {
            "q": "O Aftershoot funciona sem conexão com a internet?",
            "a": "Segundo o Aftershoot, sim para o processamento: a página inicial diz que não é preciso internet. Um perfil de IA pessoal, o Galleries e o envio para melhorar a IA mandam imagens ao Aftershoot, e o Aftershoot não descreve como funcionam as verificações de conta ou de plano."
          },
          {
            "q": "Quais partes usam a nuvem?",
            "a": "Segundo a política de privacidade: criar ou atualizar um perfil de IA pessoal, o treinamento de perfis de IA no servidor, publicar galerias no Aftershoot Galleries, enviar imagens ao suporte e, se estiver ativo, o envio «Help improve Aftershoot's AI»."
          },
          {
            "q": "Quanto custa?",
            "a": "Segundo a página inicial do Aftershoot, o plano completo com seleção, edição e retoque com IA começa em US$ 45 por mês com cobrança anual; a seleção começa em US$ 10, a edição em US$ 30 e o retoque em US$ 20 por mês, e o preço é fixo, não por imagem. A página de seleção indica US$ 15 por mês para a seleção na cobrança mensal. Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            "q": "Posso testar antes?",
            "a": "Sim, o Aftershoot oferece um teste de 30 dias com acesso completo e sem cartão de crédito, segundo a página inicial."
          },
          {
            "q": "Ele ainda é mantido?",
            "a": "Sim, pelas evidências lidas: o registro de alterações lista versões de desktop de 25 de agosto, 21 de setembro, 29 de outubro e 21 de dezembro de 2026, e a página de download indica uma versão de Mac mais nova sem data."
          },
          {
            "q": "Funciona em celular ou tablet?",
            "a": "Não. A página de download do Aftershoot diz que ele está disponível apenas para desktops; o Galleries é visto online."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Aftershoot reúne seleção, edição e retoque com IA em um app por assinatura para Mac e Windows e, segundo o fabricante, esse trabalho é feito no seu computador sem internet. É de código fechado; o treino de perfis, o Galleries e o ajuste de melhoria da IA usam os servidores da empresa e, segundo a política de privacidade, esse ajuste vem ativado fora do EEE e do Reino Unido. Serve para fotógrafos profissionais que aceitem assinatura e confiram a privacidade."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página inicial do Aftershoot](https://aftershoot.com) — descrição do produto, declaração sobre uso offline, planos e teste, consultada em 24 de dezembro de 2026.",
          "[Página de download do Aftershoot](https://aftershoot.com/downloads/) — versões, plataformas e requisitos mínimos, consultada em 24 de dezembro de 2026.",
          "[Registro de alterações do Aftershoot](https://aftershoot.com/changelog/) — versões de desktop de 25 de agosto a 21 de dezembro de 2026.",
          "[Página de seleção com IA do Aftershoot](https://aftershoot.com/selects/) e [página de edição com IA](https://aftershoot.com/edit/) — declarações sobre recursos e processamento, consultadas em 24 de dezembro de 2026.",
          "[Página de retoque do Aftershoot](https://aftershoot.com/retouching/) e [página do Galleries](https://aftershoot.com/galleries/) — declaração sobre o processamento do retoque e armazenamento de galerias, consultadas em 24 de dezembro de 2026.",
          "[Política de privacidade do Aftershoot](https://aftershoot.com/privacy-policy/) — quando as imagens saem do seu computador, configuração de melhoria da IA, entidade fabricante, consultada em 24 de dezembro de 2026.",
          "[Perguntas frequentes sobre dados do Aftershoot](https://aftershoot.com/transparency-page/) — exclusão voluntária, local de armazenamento e análises, consultadas em 24 de dezembro de 2026.",
          "[Termos de uso do Aftershoot](https://aftershoot.com/terms-of-use/) — limite de dispositivos por licença e lei aplicável, consultados em 24 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do ACDSee Photo Studio Ultimate](/pt/power-local-llm/acdsee-photo-studio-ultimate-review) — um gerenciador de fotos e editor RAW para Windows com IA local e na nuvem.",
          "[Análise do Excire Foto](/pt/power-local-llm/excire-foto-review) — um gerenciador de fotos para Windows e Mac com busca e seleção por IA locais.",
          "[Análise do Facet](/pt/power-local-llm/facet-review) — uma galeria de código aberto para pontuar e selecionar fotos com reconhecimento facial local.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Image & Video Generation",
    "heroImage": "/images/aftershoot-review-hero-ar.webp",
    "title": "مراجعة Aftershoot: اختيار الصور بالذكاء على حاسوبك",
    "seoTitle": "مراجعة Aftershoot: اختيار الصور بالذكاء على حاسوبك",
    "intro": "Aftershoot تطبيق سطح مكتب مغلق المصدر لأنظمة Mac وWindows يستخدم الذكاء الاصطناعي لاختيار الصور وتحريرها وتنقيحها للمصورين المحترفين. وفق الشركة يعمل الذكاء الاصطناعي على حاسوبك دون إنترنت، بينما يستخدم تدريب الملفات ورفع \"Help improve Aftershoot's AI\" الاختياري ومنتج Galleries خوادمها. ويباع باشتراك.",
    "metaDescription": "يختار Aftershoot الصور ويحررها وينقحها على Mac أو PC الخاص بك وفق الشركة. خطوات البدء والمتطلبات والأسعار وإعدادات الخصوصية والبدائل.",
    "twitterDescription": "مراجعة Aftershoot: اختيار وتحرير وتنقيح بالذكاء الاصطناعي على حاسوبك وفق الشركة، مع تجربة 30 يومًا.",
    "audience": "مصورون محترفون يستخدمون Mac أو Windows ويريدون الاستعانة بالذكاء الاصطناعي لاختيار جلسة تصوير وتحريرها وتنقيحها، ويحتاجون إلى معرفة أي هذه الخطوات تبقى على حاسوبهم بحسب Aftershoot وأيها يرسل الصور إلى خوادمه.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Aftershoot",
    "targetKeywords": [
      "مراجعة aftershoot",
      "aftershoot اختيار الصور بالذكاء الاصطناعي",
      "aftershoot يعمل بدون إنترنت",
      "برنامج اختيار الصور بالذكاء الاصطناعي",
      "aftershoot الخصوصية وتدريب الذكاء الاصطناعي",
      "سعر aftershoot"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يختار Aftershoot صور جلسة كاملة ويحررها وينقحها على جهاز Mac أو Windows الخاص بك، ووفق الشركة لا يحتاج ذلك إلى اتصال بالإنترنت.** وهو تطبيق مغلق المصدر باشتراك، مع تجربة 30 يومًا دون بطاقة ائتمان؛ أما تدريب ملفات الذكاء الاصطناعي وخدمة Galleries ورفع تحسين الذكاء فتستخدم خوادم Aftershoot.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرب Aftershoot؟",
        "answer": "وفق Aftershoot تجري عمليات الاختيار والتحرير والتنقيح على حاسوبك حتى دون اتصال، فلا حاجة إلى رفع الجلسة أولًا. وتذكر سياسة الخصوصية الاستثناءات: إنشاء ملف ذكاء اصطناعي أو تدريبه، ونشر معرض، وإرسال صور إلى الدعم، ورفع تحسين الذكاء عند تفعيله.",
        "bullets": [
          "مغلق المصدر؛ بحسب Aftershoot، خطط تبدأ من 10 دولارات شهريًا بفوترة سنوية وتجربة 30 يومًا دون بطاقة ائتمان.",
          "لأنظمة Mac (Intel ورقاقة M) وWindows فقط؛ تقول Aftershoot إنه متاح لأجهزة سطح المكتب فقط.",
          "على حاسوبك بحسب Aftershoot: الاختيار بالذكاء الاصطناعي، والتحرير بالذكاء الاصطناعي بملفات ذكاء اصطناعي منزَّلة، والتنقيح بالذكاء الاصطناعي.",
          "على خوادم Aftershoot بحسب سياسة الخصوصية: تدريب ملفات الذكاء الاصطناعي وGalleries، ورفع تحسين الذكاء الاصطناعي إذا فُعّل.",
          "أحدث إصدار مؤرخ لسطح المكتب: الإصدار 2.26.0 بتاريخ 21 ديسمبر 2026."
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
        "label": "ما هو Aftershoot؟",
        "anchor": "what-is-aftershoot"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات البدء مع Aftershoot",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات الرئيسية",
        "anchor": "key-features"
      },
      {
        "label": "ميزات الذكاء الاصطناعي وأين تعمل",
        "anchor": "ai-features"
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
            "text": "Aftershoot تطبيق باشتراك ومغلق المصدر لأنظمة Mac وWindows ينفّذ، بحسب مطوّره، اختيار الصور وتحريرها وتنقيحها بالذكاء الاصطناعي على حاسوبك، ولا يستخدم خوادمه إلا لتدريب ملفات الذكاء الاصطناعي ولـ Galleries ولرفع اختياري لتحسين الذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته على جهاز Mac أو حاسوب Windows وتستورد جلسة التصوير وتترك الذكاء الاصطناعي يختار الصور ويحررها وينقحها هناك؛ يقول المطوّر إن ذلك لا يحتاج إلى إنترنت، لكن إنشاء ملف ذكاء اصطناعي شخصي أو نشر معرض للعميل أو ترك إعداد تحسين الذكاء الاصطناعي مفعّلًا يرسل صورًا إلى Aftershoot."
          }
        ],
        "items": [
          "الصيانة: أحدث إصدار مؤرخ لسطح المكتب (2.26.0) بتاريخ 21 ديسمبر 2026، لذلك لا ينطبق تحذير المشروع المتوقف.",
          "المطوّر: Aftershoot Inc. في لويس بولاية ديلاوير الأمريكية بحسب سياسة الخصوصية؛ وتطوّر شركة تابعة للمجموعة في الهند الخدمة وتدعمها.",
          "النطاق: اختيار الصور وتحريرها وتنقيحها ومعارض العملاء للمصورين؛ وليس مساعد دردشة ولا نموذجًا لغويًا.",
          "المنصات: Mac (Intel ورقاقة M) وWindows؛ وتقول Aftershoot إنه متاح لأجهزة سطح المكتب فقط.",
          "السحابة: بحسب سياسة الخصوصية، يستخدم تدريب ملفات الذكاء الاصطناعي وGalleries ورفع «Help improve Aftershoot's AI» خوادم Aftershoot؛ وهذا الإعداد معطّل افتراضيًا في المنطقة الاقتصادية الأوروبية والمملكة المتحدة ومفعّل افتراضيًا في غيرها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Aftershoot عمليًا. تستند هذه المراجعة إلى موقع الشركة وسجل التغييرات وصفحة التنزيل وسياسة الخصوصية."
          }
        ]
      },
      "overview": {
        "id": "what-is-aftershoot",
        "title": "ما هو Aftershoot؟",
        "content": [
          "**Aftershoot تطبيق سطح مكتب يجمع أربع خطوات من سير عمل المصور بعد التصوير: الاختيار والتحرير والتنقيح، وفي منتج منفصل عبر الإنترنت معارض العملاء.** بحسب Aftershoot، يجمّع الاختيار بالذكاء الاصطناعي الصور المكررة ويختار الصور في وضع تلقائي أو مساعَد، ويتعلم التحرير بالذكاء الاصطناعي أسلوب المصور من صور محررة أو من إعداد مسبق في Lightroom أو من أكثر من 30 أسلوبًا جاهزًا، ويعالج التنقيح بالذكاء الاصطناعي البشرة والشعر المتطاير وانعكاس النظارات والخلفيات في ألبوم كامل. وتذكر Aftershoot التصدير إلى Lightroom Classic وCapture One ومحرر RAW للتعديلات اليدوية.",
          "المطوّر هو Aftershoot Inc. في لويس بولاية ديلاوير الأمريكية بحسب سياسة الخصوصية، التي تذكر أيضًا Aftershoot Private Limited في الهند شركة تابعة للمجموعة تطوّر الخدمة وتدعمها. ويذكر تذييل الموقع Aftershoot Pvt Ltd."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُنزَّل Aftershoot ببرنامج تثبيت لأنظمة Mac وWindows؛ وتقدم Aftershoot تجربة 30 يومًا بوصول كامل ودون بطاقة ائتمان، ثم تبيع خططًا شهرية أو سنوية.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[aftershoot.com](https://aftershoot.com)"
          },
          {
            "الخيار": "التنزيل",
            "كيف تحصل عليه": "[صفحة التنزيل](https://aftershoot.com/downloads/): الإصدار 2.27.1 لنظامي Mac وWindows"
          },
          {
            "الخيار": "Mac",
            "كيف تحصل عليه": "برنامجا تثبيت منفصلان لـ Intel ورقاقة M"
          },
          {
            "الخيار": "Windows",
            "كيف تحصل عليه": "برنامج تثبيت لنظام Windows"
          },
          {
            "الخيار": "التجربة",
            "كيف تحصل عليه": "30 يومًا بوصول كامل ودون بطاقة (بحسب Aftershoot)"
          },
          {
            "الخيار": "الخطط",
            "كيف تحصل عليه": "من 10 دولارات شهريًا (الاختيار)، و45 دولارًا للثلاثة"
          },
          {
            "الخيار": "سجل التغييرات",
            "كيف تحصل عليه": "[سجل تغييرات Aftershoot](https://aftershoot.com/changelog/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[سياسة خصوصية Aftershoot](https://aftershoot.com/privacy-policy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "لم نجدها: برنامج مملوك"
          }
        ],
        "note": "أحدث إدخال مؤرخ في سجل التغييرات هو تطبيق سطح المكتب 2.26.0 بتاريخ 21 ديسمبر 2026، وتقدم صفحة التنزيل الإصدار 2.27.1 دون تاريخ. الأسعار من الصفحة الرئيسية لـ Aftershoot بتاريخ 24 ديسمبر 2026؛ تأكد من السعر الحالي عند الدفع. الأسعار بالدولار الأمريكي."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات البدء مع Aftershoot",
        "content": [
          "**يتبع الترتيب صفحات الشركة.**"
        ],
        "numberedItems": [
          "نزّل مثبّت Intel أو شريحة M أو Windows من [aftershoot.com/downloads](https://aftershoot.com/downloads/) وثبّته.",
          "ابدأ التجربة لمدة 30 يومًا؛ تقول الشركة إنها لا تتطلب بطاقة ائتمان.",
          "استورد ملفات RAW أو JPEG.",
          "في شاشة الاستيراد قرر هل يُفعّل \"Help improve Aftershoot's AI\" لهذا الألبوم.",
          "شغّل الاختيار الآلي أو المساعد وراجع النتائج بنفسك.",
          "طبّق نمطًا جاهزًا أو إعداد Lightroom أو ملفك الشخصي ثم نقّح الصور.",
          "صدّر إلى Lightroom Classic أو Capture One مع التقييمات والتسميات."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تذكر Aftershoot حدًا أدنى هو معالج بأربع أنوية و8 GB من الذاكرة العشوائية، ونظام macOS Catalina أو أحدث على Mac، وWindows 8 أو أحدث على Windows.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Mac",
            "ما تقوله المصادر": "معالج بأربع أنوية و8 GB من الذاكرة، macOS Catalina أو أحدث"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "معالج بأربع أنوية و8 GB من الذاكرة، Windows 8 أو أحدث"
          },
          {
            "البند": "الرسوميات",
            "ما تقوله المصادر": "قد لا يعمل عرض المعاينات والتنقيح بثبات مع رسوميات Intel المدمجة أو وحدات GPU بأقل من 2 GB من VRAM"
          },
          {
            "البند": "الأجهزة",
            "ما تقوله المصادر": "حتى جهازين لكل مقعد بحسب الشروط"
          },
          {
            "البند": "الجوال",
            "ما تقوله المصادر": "لسطح المكتب فقط بحسب صفحة التنزيل"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "غير لازم للمعالجة بحسب Aftershoot؛ وفحوص الحساب والخطة غير موصوفة"
          }
        ],
        "note": "هذه الأرقام من صفحة التنزيل والصفحة الرئيسية وشروط Aftershoot."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات الرئيسية",
        "content": [
          "**هذه الوظائف مأخوذة من موقع Aftershoot وسجل التغييرات.**"
        ],
        "items": [
          "**الاختيار.** اختيار تلقائي ومساعَد بالذكاء الاصطناعي، وتجميع الصور المكررة، وSurvey Mode، وأداة تقييم تسمى Spray Can، وCull to Target الذي يعيد عددًا محددًا من الصور بحسب إصدار 21 سبتمبر 2026.",
          "**التحرير.** ملفات ذكاء اصطناعي تُدرَّب على صورك المحررة أو على إعداد مسبق مستورد، وأكثر من 30 أسلوبًا جاهزًا ومحرر RAW؛ ويضيف إصدار 21 ديسمبر 2026 Virtual Copies وأداة التقاط توازن اللون الأبيض.",
          "**التنقيح.** البشرة والشعر وانعكاس النظارات واستبدال الخلفية وإزالة المشتتات في دفعة كاملة؛ ويضيف إصدار 29 أكتوبر 2026 عناصر مثل Glass Glare وDodge and Burn وSmart Object Removal (تجريبي).",
          "**Tethering.** التصوير مباشرة إلى التطبيق بكاميرا مدعومة عبر USB بحسب مدخل سجل التغييرات في 29 أكتوبر 2026.",
          "**Galleries.** معارض عملاء عبر الإنترنت مع المراجعة والبحث بالوجوه وبيع المطبوعات، وتُباع منتجًا سحابيًا منفصلًا."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "ميزات الذكاء الاصطناعي وأين تعمل",
        "content": [
          "**تقول Aftershoot إن الاختيار والتحرير والتنقيح تعمل على حاسوبك، وتسرد سياسة الخصوصية الحالات التي تغادر فيها الصور الحاسوب.** الذكاء الاصطناعي هنا خاص بالصور؛ ولا يُوصف أي مساعد دردشة أو نموذج لغوي."
        ],
        "columns": [
          "ميزة الذكاء الاصطناعي",
          "أين تعمل بحسب Aftershoot"
        ],
        "rows": [
          {
            "ميزة الذكاء الاصطناعي": "الاختيار بالذكاء الاصطناعي",
            "أين تعمل بحسب Aftershoot": "على حاسوبك؛ «No internet needed»"
          },
          {
            "ميزة الذكاء الاصطناعي": "التحرير بملفات الذكاء الاصطناعي",
            "أين تعمل بحسب Aftershoot": "على حاسوبك بعد تنزيل الملفات"
          },
          {
            "ميزة الذكاء الاصطناعي": "التنقيح بالذكاء الاصطناعي",
            "أين تعمل بحسب Aftershoot": "على حاسوبك، حتى دون اتصال"
          },
          {
            "ميزة الذكاء الاصطناعي": "إنشاء ملف ذكاء اصطناعي شخصي",
            "أين تعمل بحسب Aftershoot": "تُرسل الصور إلى Aftershoot بحسب سياسة الخصوصية"
          },
          {
            "ميزة الذكاء الاصطناعي": "تدريب ملفات الذكاء الاصطناعي في التطبيق",
            "أين تعمل بحسب Aftershoot": "على خوادم Aftershoot"
          },
          {
            "ميزة الذكاء الاصطناعي": "«Help improve Aftershoot's AI»",
            "أين تعمل بحسب Aftershoot": "يرفع الأصول والتعديلات إذا فُعّل لألبوم"
          },
          {
            "ميزة الذكاء الاصطناعي": "Galleries",
            "أين تعمل بحسب Aftershoot": "عبر الإنترنت؛ تحتفظ Aftershoot بالمعارض المنشورة"
          },
          {
            "ميزة الذكاء الاصطناعي": "Aftershoot API",
            "أين تعمل بحسب Aftershoot": "على خوادم Aftershoot؛ منتج منفصل"
          }
        ],
        "note": "هذه أقوال Aftershoot في موقعها وسياسة الخصوصية، ولا تذكر أسماء النماذج."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**فرز صور زفاف.** يجمع الذكاء الاصطناعي المتشابه، ويُبقي Cull to Target عددًا محددًا.",
          "**أسلوب شخصي ثابت.** استورد صورًا محررة لإنشاء ملف شخصي (وعندها تُرسل الصور إلى Aftershoot).",
          "**عناصر المكان المزعجة.** تزيل Smart Object Removal (تجريبية) لافتات الخروج وطفايات الحريق وأجهزة الإنذار ومنظمات الحرارة دفعة واحدة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**ترك رفع تحسين الذكاء مفعّلًا دون قصد.** خارج المنطقة الاقتصادية الأوروبية والمملكة المتحدة يبقى مفعّلًا حتى توقفه، وفق سياسة الخصوصية.",
          "**التنقيح على رسوميات ضعيفة.** تقول Aftershoot إن المعاينة والتنقيح قد لا يعملان بثبات على رسوميات Intel المدمجة أو بأقل من 2 GB من VRAM.",
          "**انتظار تطبيق للهاتف.** تذكر صفحة التنزيل أنه متاح للحواسيب المكتبية فقط.",
          "**اعتبار Galleries محلية.** المعارض المنشورة تحتفظ بها Aftershoot على الإنترنت."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول موقع Aftershoot: «Your data is only yours. Images are processed locally on your Windows/Mac, and are never stored on our servers.»، بينما تقول سياسة الخصوصية: «Most of Aftershoot's work on your photographs happens on your own computer» وتسرد متى تغادر الصور الحاسوب.** وتقول صفحة التحرير لدى Aftershoot أيضًا إن الصور تُخزَّن وتُعالج دائمًا على حاسوبك ولا تصل إلى خوادم Aftershoot؛ وسياسة الخصوصية هي التصريح الأكثر تفصيلًا، فاقرأها قبل إرسال أعمال حساسة.",
          "بحسب سياسة الخصوصية، يكون «Help improve Aftershoot's AI» معطّلًا ما لم تفعّله في المنطقة الاقتصادية الأوروبية والمملكة المتحدة، ومفعّلًا ما لم تعطّله في غيرها. وعندما يكون مفعّلًا لألبوم، تُستخدم الصور بدقتها الأصلية والتعديلات لتدريب نماذج يستخدمها جميع العملاء. تقول Aftershoot إنه يمكنك تعطيله في شاشة الاستيراد، وتقول أسئلتها الشائعة عن البيانات إن المنتج يظل يعمل بالكامل. وتضيف هذه الأسئلة أن البيانات تُخزَّن في Google Cloud إلى أن تطلب حذفها، وأن Aftershoot تستخدم PostHog وOmni لتحليلات المنتج.",
          "تذكر صفحة سياسة الخصوصية التي قُرئت في 24 ديسمبر 2026 أنها سارية من 10 يناير 2027 وتصدر مع الإصدار 2.28.0 من تطبيق سطح المكتب؛ وإلى أن تحدّث التطبيق يسري عليه الإصدار السابق من السياسة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الشركة. على من يعمل تحت اتفاقيات سرية أو يصوّر أشخاصًا آخرين أن يراجع خيار إلغاء المشاركة وإعدادات المعارض بنفسه؛ وهذا ليس استشارة قانونية."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المصورون المحترفون على Mac أو Windows** الذين يصورون الأعراس أو الفعاليات أو البورتريه ويريدون الاختيار والتحرير والتنقيح في تطبيق واحد باشتراك، كما تصفه Aftershoot.",
          "**المصورون المهتمون باتفاقيات السرية أو الخصوصية** الذين سيُبقون إعداد تحسين الذكاء الاصطناعي معطّلًا ويتجنبون Galleries ويقارنون سياسة الخصوصية بعقود عملائهم.",
          "**الاستوديوهات التي تستخدم Lightroom Classic أو Capture One** وتريد تصديرًا مع التقييمات والعلامات التي تقول Aftershoot إنها تحتفظ بها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "content": [
          "هذه الأدوات الثلاث المراجَعة هي أقرب البدائل في الدليل؛ ولا تتخصص أي منها في الاختيار والتنقيح لسير عمل الأعراس."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[ACDSee Photo Studio Ultimate](/ar/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "المنصات": "Windows",
            "السعر / الترخيص": "ترخيص دائم / مغلق المصدر",
            "الفرق الرئيسي": "مدير صور ومحرر RAW بطبقات؛ يعمل الذكاء الاصطناعي الأساسي على الحاسوب بحسب المطوّر وتستخدم الأدوات التوليدية السحابة"
          },
          {
            "التطبيق": "[Excire Foto](/ar/power-local-llm/excire-foto-review)",
            "المنصات": "Windows وMac",
            "السعر / الترخيص": "شراء لمرة واحدة / مغلق المصدر",
            "الفرق الرئيسي": "مدير صور يعمل بحثه واختياره بالذكاء الاصطناعي محليًا بحسب المطوّر؛ بلا محرر"
          },
          {
            "التطبيق": "[Facet](/ar/power-local-llm/facet-review)",
            "المنصات": "استضافة ذاتية (Docker أو Python)، متصفح",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "معرض مفتوح المصدر للتقييم والاختيار مع تعرف محلي على الوجوه؛ إعداد عبر الطرفية"
          }
        ],
        "note": "تحقق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Aftershoot نموذج لغوي كبير محلي؟",
            "a": "لا. تصف المصادر ذكاءً اصطناعيًا للصور من أجل الاختيار والتحرير والتنقيح، ولا تذكر أي ميزة دردشة أو نموذجًا لغويًا."
          },
          {
            "q": "هل يعمل Aftershoot دون اتصال بالإنترنت؟",
            "a": "بحسب Aftershoot، نعم بالنسبة إلى المعالجة: تقول صفحتها الرئيسية إن الإنترنت غير لازم. أما الملف الشخصي للذكاء الاصطناعي وGalleries ورفع تحسين الذكاء الاصطناعي فترسل صورًا إلى Aftershoot، ولا تصف Aftershoot كيف تعمل فحوص الحساب أو الخطة."
          },
          {
            "q": "أي الأجزاء تستخدم السحابة؟",
            "a": "بحسب سياسة الخصوصية: إنشاء ملف ذكاء اصطناعي شخصي أو تحديثه، وتدريب ملفات الذكاء الاصطناعي على الخادم، ونشر المعارض في Aftershoot Galleries، وإرسال الصور إلى الدعم، ورفع «Help improve Aftershoot's AI» إذا كان مفعّلًا."
          },
          {
            "q": "كم يكلف؟",
            "a": "بحسب الصفحة الرئيسية لـ Aftershoot، تبدأ الخطة الشاملة التي تضم الاختيار والتحرير والتنقيح بالذكاء الاصطناعي من 45 دولارًا شهريًا بفوترة سنوية؛ ويبدأ الاختيار من 10 دولارات والتحرير من 30 والتنقيح من 20 دولارًا شهريًا، والتسعير ثابت لا بحسب الصورة. وتذكر صفحة الاختيار 15 دولارًا شهريًا للاختيار بالفوترة الشهرية. الأسعار بالدولار الأمريكي وقد تختلف الأسعار المحلية بحسب السوق والرسوم."
          },
          {
            "q": "هل يمكنني تجربته أولًا؟",
            "a": "نعم، تقدم Aftershoot تجربة 30 يومًا بوصول كامل ودون بطاقة ائتمان بحسب صفحتها الرئيسية."
          },
          {
            "q": "هل ما زال يُصان؟",
            "a": "نعم بحسب الأدلة المقروءة: يسرد سجل التغييرات إصدارات لسطح المكتب بتواريخ 25 أغسطس و21 سبتمبر و29 أكتوبر و21 ديسمبر 2026، وتذكر صفحة التنزيل إصدارًا أحدث لنظام Mac دون تاريخ."
          },
          {
            "q": "هل يعمل على الهاتف أو اللوح؟",
            "a": "لا. تقول صفحة التنزيل لدى Aftershoot إنه متاح لأجهزة سطح المكتب فقط؛ وتُعرض Galleries عبر الإنترنت."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يجمع Aftershoot الاختيار والتحرير والتنقيح بالذكاء الاصطناعي في تطبيق باشتراك لأنظمة Mac وWindows، ووفق الشركة يجري ذلك على حاسوبك دون إنترنت. وهو مغلق المصدر؛ ويستخدم تدريب الملفات وGalleries وإعداد تحسين الذكاء خوادم الشركة، وبحسب سياسة الخصوصية يكون هذا الإعداد مفعّلًا افتراضيًا خارج المنطقة الاقتصادية الأوروبية والمملكة المتحدة. يناسب المصورين المحترفين الذين يقبلون الاشتراك ويراجعون الإعدادات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الصفحة الرئيسية لـ Aftershoot](https://aftershoot.com) — وصف المنتج والتصريح عن العمل دون اتصال والخطط والتجربة، جرى التحقق منها في 24 ديسمبر 2026.",
          "[صفحة تنزيل Aftershoot](https://aftershoot.com/downloads/) — الإصدارات والمنصات والحد الأدنى من المتطلبات، جرى التحقق منها في 24 ديسمبر 2026.",
          "[سجل تغييرات Aftershoot](https://aftershoot.com/changelog/) — إصدارات سطح المكتب من 25 أغسطس إلى 21 ديسمبر 2026.",
          "[صفحة الاختيار بالذكاء الاصطناعي لدى Aftershoot](https://aftershoot.com/selects/) و[صفحة التحرير بالذكاء الاصطناعي](https://aftershoot.com/edit/) — تصريحات عن الميزات والمعالجة، جرى التحقق منها في 24 ديسمبر 2026.",
          "[صفحة التنقيح لدى Aftershoot](https://aftershoot.com/retouching/) و[صفحة Galleries](https://aftershoot.com/galleries/) — تصريح عن معالجة التنقيح وتخزين المعارض، جرى التحقق منها في 24 ديسمبر 2026.",
          "[سياسة خصوصية Aftershoot](https://aftershoot.com/privacy-policy/) — متى تغادر الصور حاسوبك، وإعداد تحسين الذكاء الاصطناعي، والجهة المطوّرة، جرى التحقق منها في 24 ديسمبر 2026.",
          "[الأسئلة الشائعة عن البيانات لدى Aftershoot](https://aftershoot.com/transparency-page/) — خيار الإلغاء ومكان التخزين والتحليلات، جرى التحقق منها في 24 ديسمبر 2026.",
          "[شروط استخدام Aftershoot](https://aftershoot.com/terms-of-use/) — حد الأجهزة لكل مقعد والقانون الحاكم، جرى التحقق منها في 24 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ACDSee Photo Studio Ultimate](/ar/power-local-llm/acdsee-photo-studio-ultimate-review) — مدير صور ومحرر RAW لنظام Windows بذكاء اصطناعي محلي وسحابي.",
          "[مراجعة Excire Foto](/ar/power-local-llm/excire-foto-review) — مدير صور لنظامي Windows وMac مع بحث واختيار بالذكاء الاصطناعي محليين.",
          "[مراجعة Facet](/ar/power-local-llm/facet-review) — معرض مفتوح المصدر لتقييم الصور واختيارها مع تعرف محلي على الوجوه.",
          "[دليل برمجيات النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Image & Video Generation",
    "heroImage": "/images/aftershoot-review-hero-zh.webp",
    "title": "Aftershoot 评测：在自己电脑上运行的 AI 选片",
    "seoTitle": "Aftershoot 评测：在自己电脑上运行的 AI 选片",
    "intro": "Aftershoot 是面向职业摄影师的 Mac 和 Windows 闭源桌面应用，用 AI 选片、调色和修图。厂商称 AI 在你自己的电脑上运行、无需联网，而 AI 档案训练、可选的 “Help improve Aftershoot's AI” 上传和 Galleries 产品使用其服务器。以订阅方式销售。",
    "metaDescription": "厂商称 Aftershoot 可在你自己的 Mac 或 PC 上完成选片、调色和修图。本文介绍安装步骤、配置要求、价格方案、隐私设置以及可比较的替代软件。",
    "twitterDescription": "Aftershoot 评测：厂商称选片、调色和修图在自己的电脑上完成，提供 30 天试用。",
    "audience": "使用 Mac 或 Windows、想用 AI 对一次拍摄进行筛选、编辑和修饰的职业摄影师，他们需要了解据 Aftershoot 称哪些步骤留在自己的电脑上，哪些会把图像发送到其服务器。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Aftershoot 评测",
    "targetKeywords": [
      "aftershoot 评测",
      "aftershoot ai 筛选照片",
      "aftershoot 离线使用",
      "ai 照片筛选软件",
      "aftershoot 隐私 ai 训练",
      "aftershoot 价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aftershoot 可在你自己的 Mac 或 Windows 电脑上完成整场拍摄的选片、调色和修图，厂商称无需联网。** 它是闭源订阅软件，提供无需信用卡的 30 天试用；AI 风格档案训练、Galleries 和用于改进 AI 的上传会使用 Aftershoot 的服务器。",
    "quickAnswerTop": {
      "zh": {
        "question": "Aftershoot 值得一试的理由是什么？",
        "answer": "厂商称选片、调色和修图在你自己的电脑上运行，离线也可以，无需先上传整场照片。隐私政策列出了例外情况：创建或训练 AI 档案、发布相册、向客服发送图片，以及开启时的 AI 改进上传。",
        "bullets": [
          "闭源；据 Aftershoot 称，套餐按年付费每月 10 美元起，并提供无需信用卡的 30 天试用。",
          "仅支持 Mac（Intel 和 M 芯片）与 Windows；Aftershoot 称仅提供桌面版。",
          "据 Aftershoot 称在你的电脑上运行：AI 筛选、使用已下载 AI 配置文件的 AI 编辑，以及 AI 修饰。",
          "据隐私政策在 Aftershoot 服务器上：AI 配置文件训练、Galleries，以及开启时的 AI 改进上传。",
          "带日期的最新桌面版本：2.26.0，2026 年 12 月 21 日。"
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
        "label": "Aftershoot 是什么？",
        "anchor": "what-is-aftershoot"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "Aftershoot 上手步骤",
        "anchor": "setup"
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
        "label": "AI 功能及运行位置",
        "anchor": "ai-features"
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
        "label": "适合哪些人",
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
            "text": "Aftershoot 是一款订阅制闭源 Mac 和 Windows 应用，据其开发商称，AI 照片筛选、编辑和修饰在你自己的电脑上运行，服务器仅用于 AI 配置文件训练、Galleries 以及可选的 AI 改进上传。"
          },
          {
            "type": "plain-terms",
            "text": "你把它安装在 Mac 或 Windows 电脑上，导入一次拍摄，让 AI 在本机筛选、编辑和修饰照片；开发商称这无需联网，但创建个人 AI 配置文件、发布客户图库，或让 AI 改进设置保持开启，都会把图像发送给 Aftershoot。"
          }
        ],
        "items": [
          "维护：带日期的最新桌面版本（2.26.0）发布于 2026 年 12 月 21 日，因此不适用停更警告。",
          "开发商：据隐私政策，为美国特拉华州刘易斯的 Aftershoot Inc.；印度的一家集团公司负责开发和支持该服务。",
          "范围：面向摄影师的筛选、编辑、修饰和客户图库；不是聊天或语言模型助手。",
          "平台：Mac（Intel 和 M 芯片）与 Windows；Aftershoot 称仅提供桌面版。",
          "云端：据隐私政策，AI 配置文件训练、Galleries 和“Help improve Aftershoot's AI”上传使用 Aftershoot 的服务器；该设置在欧洲经济区和英国默认关闭，在其他地区默认开启。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Aftershoot 进行实测。本评测依据厂商官网、更新日志、下载页和隐私政策。"
          }
        ]
      },
      "overview": {
        "id": "what-is-aftershoot",
        "title": "Aftershoot 是什么？",
        "content": [
          "**Aftershoot 是一款桌面应用，整合了摄影师拍摄后工作流的四个步骤：筛选、编辑、修饰，以及作为单独在线产品的客户图库。** 据 Aftershoot 称，AI 筛选会把重复照片分组，并以自动或辅助模式挑选照片；AI 编辑会从已编辑的照片、Lightroom 预设或 30 多种预置风格中学习摄影师的风格；AI 修饰会在整本相册中处理皮肤、飘发、眼镜反光和背景。Aftershoot 列出了导出到 Lightroom Classic 和 Capture One 的功能，以及用于手动调整的 RAW 编辑器。",
          "据隐私政策，开发商是美国特拉华州刘易斯的 Aftershoot Inc.，该政策还把印度的 Aftershoot Private Limited 列为开发和支持该服务的集团公司。网站页脚写的是 Aftershoot Pvt Ltd。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Aftershoot 以安装程序形式提供 Mac 和 Windows 下载；Aftershoot 提供无需信用卡、完整功能的 30 天试用，之后销售月付或年付套餐。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "网站",
            "获取方式": "[aftershoot.com](https://aftershoot.com)"
          },
          {
            "选项": "下载",
            "获取方式": "[下载页](https://aftershoot.com/downloads/)：Mac 和 Windows 均为 2.27.1"
          },
          {
            "选项": "Mac",
            "获取方式": "Intel 与 M 芯片各有独立安装程序"
          },
          {
            "选项": "Windows",
            "获取方式": "Windows 安装程序"
          },
          {
            "选项": "试用",
            "获取方式": "30 天，完整功能，无需信用卡（据 Aftershoot）"
          },
          {
            "选项": "套餐",
            "获取方式": "筛选每月 $10 起，三项全包每月 $45"
          },
          {
            "选项": "更新日志",
            "获取方式": "[Aftershoot 更新日志](https://aftershoot.com/changelog/)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[Aftershoot 隐私政策](https://aftershoot.com/privacy-policy/)"
          },
          {
            "选项": "源代码",
            "获取方式": "未找到：专有软件"
          }
        ],
        "note": "更新日志中最新的带日期版本是 2026 年 12 月 21 日的桌面版 2.26.0；下载页提供未标日期的 2.27.1。价格来自 2026 年 12 月 24 日的 Aftershoot 首页，请以结账时价格为准。"
      },
      "setup": {
        "id": "setup",
        "title": "Aftershoot 上手步骤",
        "content": [
          "**以下顺序依据厂商页面。**"
        ],
        "numberedItems": [
          "从 [aftershoot.com/downloads](https://aftershoot.com/downloads/) 下载 Intel、M 芯片或 Windows 安装包并安装。",
          "开始 30 天试用；厂商称无需信用卡。",
          "导入 RAW 或 JPEG 文件。",
          "在导入界面决定本相册是否开启 “Help improve Aftershoot's AI”。",
          "运行自动或辅助选片，并自行检查结果。",
          "套用内置风格、Lightroom 预设或个人 AI 档案，然后修图。",
          "带评级和标签导出到 Lightroom Classic 或 Capture One。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**Aftershoot 列出的最低要求是 4 核 CPU 和 8 GB 内存，Mac 需 macOS Catalina 或更高版本，Windows 需 Windows 8 或更高版本。**"
        ],
        "columns": [
          "项目",
          "来源所述"
        ],
        "rows": [
          {
            "项目": "Mac",
            "来源所述": "4 核 CPU、8 GB 内存、macOS Catalina 或更高"
          },
          {
            "项目": "Windows",
            "来源所述": "4 核 CPU、8 GB 内存、Windows 8 或更高"
          },
          {
            "项目": "显卡",
            "来源所述": "使用 Intel 集成显卡或显存低于 2 GB 的 GPU 时，预览渲染和修饰可能无法稳定运行"
          },
          {
            "项目": "设备",
            "来源所述": "据使用条款，每个席位最多两台设备"
          },
          {
            "项目": "移动端",
            "来源所述": "据下载页面，仅限桌面"
          },
          {
            "项目": "网络",
            "来源所述": "据 Aftershoot，处理无需联网；账户和套餐校验方式未说明"
          }
        ],
        "note": "以上数据来自 Aftershoot 的下载页、首页和使用条款。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下功能来自 Aftershoot 官网和更新日志。**"
        ],
        "items": [
          "**筛选。** 自动和辅助两种 AI 筛选、重复照片分组、Survey Mode、名为 Spray Can 的评分工具，以及能返回指定数量照片的 Cull to Target（据 2026 年 9 月 21 日版本）。",
          "**编辑。** 基于你已编辑的照片或导入预设训练的 AI 配置文件、30 多种预置风格和 RAW 编辑器；2026 年 12 月 21 日的版本新增了 Virtual Copies 和白平衡取色器。",
          "**修饰。** 对整批照片处理皮肤、头发、眼镜反光、背景替换和干扰物移除；2026 年 10 月 29 日的版本新增了 Glass Glare、Dodge and Burn 和 Smart Object Removal（测试版）等项目。",
          "**联机拍摄。** 通过 USB 连接受支持的相机，直接拍摄到应用中（据 2026 年 10 月 29 日的更新日志条目）。",
          "**Galleries。** 带有审片、人脸搜索和照片印刷销售的在线客户图库，作为单独的云端产品销售。"
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "AI 功能及运行位置",
        "content": [
          "**Aftershoot 称其筛选、编辑和修饰在你的电脑上运行，其隐私政策列出了图像离开电脑的情形。** 其 AI 面向图像；没有描述聊天助手或语言模型。"
        ],
        "columns": [
          "AI 功能",
          "据 Aftershoot，运行位置"
        ],
        "rows": [
          {
            "AI 功能": "AI 筛选",
            "据 Aftershoot，运行位置": "在你的电脑上；“No internet needed”"
          },
          {
            "AI 功能": "使用 AI 配置文件的 AI 编辑",
            "据 Aftershoot，运行位置": "配置文件下载后在你的电脑上"
          },
          {
            "AI 功能": "AI 修饰",
            "据 Aftershoot，运行位置": "在你的电脑上，离线也可"
          },
          {
            "AI 功能": "创建个人 AI 配置文件",
            "据 Aftershoot，运行位置": "据隐私政策，图像发送给 Aftershoot"
          },
          {
            "AI 功能": "在应用内训练 AI 配置文件",
            "据 Aftershoot，运行位置": "在 Aftershoot 的服务器上"
          },
          {
            "AI 功能": "“Help improve Aftershoot's AI”",
            "据 Aftershoot，运行位置": "相册开启时上传原图和编辑内容"
          },
          {
            "AI 功能": "Galleries",
            "据 Aftershoot，运行位置": "在线；已发布图库由 Aftershoot 保存"
          },
          {
            "AI 功能": "Aftershoot API",
            "据 Aftershoot，运行位置": "在 Aftershoot 的服务器上；独立产品"
          }
        ],
        "note": "以上是 Aftershoot 在官网和隐私政策中的说法；厂商未公布模型名称。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**婚礼选片。** AI 对相似照片分组，用 Cull to Target 保留指定数量。",
          "**统一个人风格。** 导入修好的照片生成个人 AI 档案（此时图片会发送给 Aftershoot）。",
          "**场地杂物。** Smart Object Removal（测试版）批量去除出口标识、灭火器、火警装置和温控器。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**无意中保持 AI 改进上传开启。** 隐私政策称在欧洲经济区和英国以外，不手动关闭即为开启。",
          "**用较弱显卡修图。** Aftershoot 称在 Intel 核显或显存低于 2 GB 时，预览和修图可能不稳定。",
          "**以为有手机版。** 下载页说明仅支持桌面电脑。",
          "**以为 Galleries 是本地功能。** 已发布的相册由 Aftershoot 在线保存。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**Aftershoot 的网站写道“Your data is only yours. Images are processed locally on your Windows/Mac, and are never stored on our servers.”，而隐私政策写道“Most of Aftershoot's work on your photographs happens on your own computer”，并列出图像何时会离开电脑。** Aftershoot 的编辑页面还说图像始终存储和处理在你的电脑上，从不在 Aftershoot 的服务器上；隐私政策是更详细的表述，因此在发送敏感工作之前请先阅读。",
          "据隐私政策，“Help improve Aftershoot's AI”在欧洲经济区和英国默认关闭，除非你开启；在其他地区默认开启，除非你关闭。某个相册开启后，原始分辨率的图像和编辑内容会被用来训练所有客户都会使用的模型。Aftershoot 称你可以在导入界面关闭它，其数据常见问题称关闭后产品仍可完整使用。该常见问题还补充说，数据存储在 Google Cloud 上，直到你要求删除，并且 Aftershoot 使用 PostHog 和 Omni 做产品分析。",
          "2026 年 12 月 24 日读到的隐私政策页面写明，它自 2027 年 1 月 10 日起生效，并随桌面应用 2.28.0 版本发布；在你更新之前，应用适用的是该政策的早期版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是厂商的声明。受客户保密协议约束或拍摄他人的摄影师，应自行检查退出选项和相册设置；本文不构成法律建议。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**使用 Mac 或 Windows 的职业摄影师**，拍摄婚礼、活动或人像，想在一个订阅应用里完成筛选、编辑和修饰，正如 Aftershoot 所描述的那样。",
          "**担心保密协议或隐私的摄影师**，会让 AI 改进设置保持关闭、避开 Galleries，并把隐私政策与客户合同对照。",
          "**使用 Lightroom Classic 或 Capture One 的工作室**，希望导出时保留评分和标签，Aftershoot 称会保留这些信息。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "content": [
          "这三款已评测的照片工具是目录中最接近的替代方案；它们都不是专门面向婚礼工作流的筛选和修饰应用。"
        ],
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[ACDSee Photo Studio Ultimate](/zh/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "平台": "Windows",
            "价格 / 许可证": "永久许可 / 闭源",
            "主要区别": "带图层的照片管理与 RAW 编辑软件；据其开发商称核心 AI 在电脑上运行，生成式工具使用云端"
          },
          {
            "应用": "[Excire Foto](/zh/power-local-llm/excire-foto-review)",
            "平台": "Windows、Mac",
            "价格 / 许可证": "一次性购买 / 闭源",
            "主要区别": "据其开发商称，AI 搜索和筛选在本地运行的照片管理软件；没有编辑器"
          },
          {
            "应用": "[Facet](/zh/power-local-llm/facet-review)",
            "平台": "自托管（Docker 或 Python）、浏览器",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "带本地人脸识别的开源评分与筛选图库；需在终端中配置"
          }
        ],
        "note": "请在各应用自己的页面上确认其当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Aftershoot 是本地大语言模型吗？",
            "a": "不是。来源描述的是用于筛选、编辑和修饰的图像 AI，没有提到任何聊天功能或语言模型。"
          },
          {
            "q": "Aftershoot 能在没有网络的情况下使用吗？",
            "a": "据 Aftershoot 称，处理方面可以：其首页说不需要联网。个人 AI 配置文件、Galleries 和 AI 改进上传会把图像发送给 Aftershoot，Aftershoot 也没有说明账户或套餐校验是如何进行的。"
          },
          {
            "q": "哪些部分会使用云端？",
            "a": "据隐私政策：创建或更新个人 AI 配置文件、服务器端训练 AI 配置文件、在 Aftershoot Galleries 中发布图库、向支持团队发送图像，以及开启时的“Help improve Aftershoot's AI”上传。"
          },
          {
            "q": "费用是多少？",
            "a": "据 Aftershoot 首页，包含 AI 筛选、编辑和修饰的完整套餐按年付费每月 45 美元起；筛选每月 10 美元起，编辑每月 30 美元起，修饰每月 20 美元起，按固定价格而非按张计费。其筛选页面列出按月付费时筛选为每月 15 美元。"
          },
          {
            "q": "可以先试用吗？",
            "a": "可以，据其首页，Aftershoot 提供无需信用卡、完整功能的 30 天试用。"
          },
          {
            "q": "它还在维护吗？",
            "a": "据所读证据，是的：更新日志列出了 2026 年 8 月 25 日、9 月 21 日、10 月 29 日和 12 月 21 日的桌面版本，下载页面还列出了一个更新的 Mac 版本，但无日期。"
          },
          {
            "q": "能在手机或平板上使用吗？",
            "a": "不能。Aftershoot 的下载页面称仅提供桌面版；Galleries 通过网页在线查看。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Aftershoot 把 AI 选片、调色和修图整合进一款面向 Mac 和 Windows 的订阅应用，厂商称这些工作在你自己的电脑上离线完成。它是闭源软件；AI 档案训练、Galleries 和 AI 改进设置会使用其服务器，隐私政策称在欧洲经济区和英国以外该设置默认开启。适合能接受订阅并会检查隐私设置的职业摄影师。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Aftershoot 首页](https://aftershoot.com) — 产品介绍、离线使用的说法、套餐和试用，2026 年 12 月 24 日核对。",
          "[Aftershoot 下载页面](https://aftershoot.com/downloads/) — 版本、平台和最低要求，2026 年 12 月 24 日核对。",
          "[Aftershoot 更新日志](https://aftershoot.com/changelog/) — 2026 年 8 月 25 日至 12 月 21 日的桌面版本。",
          "[Aftershoot AI 筛选页面](https://aftershoot.com/selects/)和 [AI 编辑页面](https://aftershoot.com/edit/) — 功能与处理方式的说法，2026 年 12 月 24 日核对。",
          "[Aftershoot 修饰页面](https://aftershoot.com/retouching/)和 [Galleries 页面](https://aftershoot.com/galleries/) — 修饰处理方式的说法和图库存储，2026 年 12 月 24 日核对。",
          "[Aftershoot 隐私政策](https://aftershoot.com/privacy-policy/) — 图像何时离开电脑、AI 改进设置、开发商实体，2026 年 12 月 24 日核对。",
          "[Aftershoot 数据常见问题](https://aftershoot.com/transparency-page/) — 退出选项、存储位置和分析，2026 年 12 月 24 日核对。",
          "[Aftershoot 使用条款](https://aftershoot.com/terms-of-use/) — 每个席位的设备上限和适用法律，2026 年 12 月 24 日核对。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ACDSee Photo Studio Ultimate 评测](/zh/power-local-llm/acdsee-photo-studio-ultimate-review) — 适用于 Windows、带本地与云端 AI 的照片管理和 RAW 编辑软件。",
          "[Excire Foto 评测](/zh/power-local-llm/excire-foto-review) — 适用于 Windows 和 Mac、带本地 AI 搜索与筛选的照片管理软件。",
          "[Facet 评测](/zh/power-local-llm/facet-review) — 带本地人脸识别的开源照片评分与筛选图库。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "theme": "Image & Video Generation",
    "heroImage": "/images/aftershoot-review-hero-ko.webp",
    "title": "Aftershoot 리뷰: 내 컴퓨터에서 하는 AI 사진 선별",
    "seoTitle": "Aftershoot 리뷰: 내 컴퓨터에서 하는 AI 사진 선별",
    "intro": "Aftershoot는 전문 사진가를 위해 AI로 사진을 선별, 편집, 보정하는 Mac·Windows용 비공개 소스 데스크톱 앱입니다. 제조사에 따르면 AI는 인터넷 없이 내 컴퓨터에서 작동하며, AI 프로필 학습, 선택 사항인 \"Help improve Aftershoot's AI\" 업로드, Galleries 제품은 회사 서버를 사용합니다. 구독으로 판매됩니다.",
    "metaDescription": "Aftershoot는 제조사에 따르면 내 Mac이나 PC에서 사진 선별, 편집, 보정을 처리합니다. 설치 순서, 필요 사양, 요금제, 개인정보 설정을 정리했습니다.",
    "twitterDescription": "Aftershoot 리뷰: 제조사에 따르면 선별·편집·보정을 내 컴퓨터에서 처리하며 30일 체험을 제공합니다.",
    "audience": "Mac 또는 Windows에서 AI로 촬영분을 선별·편집·보정하려는 전문 사진가로, Aftershoot에 따르면 어떤 단계가 자신의 컴퓨터에 남고 어떤 단계가 이미지를 서버로 보내는지 알아야 하는 분.",
    "readTime": "8분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Aftershoot 리뷰",
    "targetKeywords": [
      "aftershoot 리뷰",
      "aftershoot ai 사진 선별",
      "aftershoot 오프라인",
      "ai 사진 선별 소프트웨어",
      "aftershoot 개인정보 ai 학습",
      "aftershoot 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aftershoot는 촬영분 전체의 선별, 편집, 보정을 내 Mac이나 Windows PC에서 처리하며, 제조사에 따르면 인터넷 연결이 필요 없습니다.** 비공개 소스의 구독형 앱으로 신용카드 없는 30일 체험을 제공합니다. AI 프로필 학습, Galleries, AI 개선용 업로드는 Aftershoot 서버를 사용합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Aftershoot를 써 볼 이유는 무엇입니까?",
        "answer": "제조사에 따르면 선별, 편집, 보정이 오프라인에서도 내 컴퓨터에서 실행되어 촬영분을 먼저 올릴 필요가 없습니다. 예외는 개인정보 처리방침에 있습니다. AI 프로필 생성·학습, 갤러리 게시, 지원팀으로 이미지 전송, 켜져 있을 때의 AI 개선용 업로드입니다.",
        "bullets": [
          "비공개 소스. Aftershoot에 따르면 연간 결제 시 월 10달러부터인 요금제와 신용카드 없는 30일 체험이 있습니다.",
          "Mac(Intel 및 M 칩)과 Windows 전용입니다. Aftershoot는 데스크톱 전용이라고 밝힙니다.",
          "Aftershoot에 따르면 내 컴퓨터에서 동작: AI 선별, 내려받은 AI 프로파일을 쓰는 AI 편집, AI 보정.",
          "개인정보 처리방침에 따르면 Aftershoot 서버에서 동작: AI 프로파일 학습, Galleries, 켜져 있을 경우 AI 개선용 업로드.",
          "날짜가 있는 최신 데스크톱 릴리스: 버전 2.26.0, 2026년 12월 21일."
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
        "label": "Aftershoot란?",
        "anchor": "what-is-aftershoot"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "Aftershoot 시작 순서",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "AI 기능과 실행 위치",
        "anchor": "ai-features"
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
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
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
            "text": "Aftershoot는 개발사에 따르면 AI 사진 선별·편집·보정을 사용자의 컴퓨터에서 실행하고 서버는 AI 프로파일 학습, Galleries, 선택형 AI 개선 업로드에만 쓰는 구독형 비공개 소스 Mac·Windows 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "Mac이나 Windows PC에 설치해 촬영분을 가져오면 AI가 그곳에서 사진을 선별·편집·보정합니다. 개발사는 인터넷이 필요 없다고 하지만, 개인 AI 프로파일 생성, 고객 갤러리 게시, 켜져 있는 AI 개선 설정은 이미지를 Aftershoot로 보냅니다."
          }
        ],
        "items": [
          "유지 관리: 날짜가 있는 최신 데스크톱 릴리스(2.26.0)는 2026년 12월 21일이므로 개발 중단 경고는 해당되지 않습니다.",
          "개발사: 개인정보 처리방침에 따르면 미국 델라웨어주 루이스의 Aftershoot Inc.이며, 인도의 그룹 회사가 서비스를 개발하고 지원합니다.",
          "범위: 사진가를 위한 선별, 편집, 보정, 고객 갤러리이며 채팅이나 언어 모델 어시스턴트가 아닙니다.",
          "플랫폼: Mac(Intel 및 M 칩)과 Windows. Aftershoot는 데스크톱 전용이라고 밝힙니다.",
          "클라우드: 개인정보 처리방침에 따르면 AI 프로파일 학습, Galleries, \"Help improve Aftershoot's AI\" 업로드가 Aftershoot 서버를 사용하며, 이 설정은 EEA와 영국에서는 기본적으로 꺼져 있고 그 밖의 지역에서는 기본적으로 켜져 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Aftershoot를 직접 테스트하지 않았습니다. 이 리뷰는 제조사의 웹사이트, 변경 기록, 다운로드 페이지, 개인정보 처리방침을 바탕으로 합니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-aftershoot",
        "title": "Aftershoot란?",
        "content": [
          "**Aftershoot는 촬영 후 워크플로의 네 단계, 곧 선별, 편집, 보정, 그리고 별도의 온라인 제품으로서의 고객 갤러리를 묶은 데스크톱 앱입니다.** Aftershoot에 따르면 AI 선별은 중복 사진을 묶고 자동 또는 보조 모드로 후보를 고르며, AI 편집은 편집된 사진, Lightroom 프리셋, 또는 30개 이상의 기본 제공 스타일에서 사진가의 스타일을 학습하고, AI 보정은 앨범 전체에서 피부, 삐져나온 머리카락, 안경 반사, 배경을 처리합니다. Aftershoot는 Lightroom Classic과 Capture One으로의 내보내기, 수동 조정용 RAW 편집기를 제시합니다.",
          "개발사는 개인정보 처리방침에 따르면 미국 델라웨어주 루이스의 Aftershoot Inc.이며, 이 방침은 서비스를 개발하고 지원하는 그룹 회사로 인도의 Aftershoot Private Limited도 언급합니다. 웹사이트 하단에는 Aftershoot Pvt Ltd로 적혀 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**Aftershoot는 Mac과 Windows용 설치 프로그램으로 내려받습니다. Aftershoot는 신용카드 없이 모든 기능을 쓸 수 있는 30일 체험을 제공하고, 이후 월간 또는 연간 요금제를 판매합니다.**"
        ],
        "columns": [
          "옵션",
          "입수 방법"
        ],
        "rows": [
          {
            "옵션": "웹사이트",
            "입수 방법": "[aftershoot.com](https://aftershoot.com)"
          },
          {
            "옵션": "다운로드",
            "입수 방법": "[다운로드 페이지](https://aftershoot.com/downloads/): Mac과 Windows 모두 2.27.1"
          },
          {
            "옵션": "Mac",
            "입수 방법": "Intel용과 M 칩용 설치 프로그램이 따로 있음"
          },
          {
            "옵션": "Windows",
            "입수 방법": "Windows용 설치 프로그램"
          },
          {
            "옵션": "체험",
            "입수 방법": "30일, 전체 기능, 카드 불필요(Aftershoot에 따름)"
          },
          {
            "옵션": "요금제",
            "입수 방법": "선별 월 $10부터, 세 기능 모두 월 $45"
          },
          {
            "옵션": "변경 내역",
            "입수 방법": "[Aftershoot 변경 내역](https://aftershoot.com/changelog/)"
          },
          {
            "옵션": "개인정보 처리방침",
            "입수 방법": "[Aftershoot 개인정보 처리방침](https://aftershoot.com/privacy-policy/)"
          },
          {
            "옵션": "소스 코드",
            "입수 방법": "찾지 못함: 독점 소프트웨어"
          }
        ],
        "note": "변경 기록에서 날짜가 있는 최신 버전은 2026년 12월 21일의 데스크톱 앱 2.26.0이며, 다운로드 페이지는 날짜 없이 2.27.1을 제공합니다. 가격은 2026년 12월 24일 Aftershoot 홈페이지 기준이므로 결제 시 확인하십시오. 가격은 미국 달러 기준이며 국내에서는 다를 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Aftershoot 시작 순서",
        "content": [
          "**제조사 페이지를 따른 순서입니다.**"
        ],
        "numberedItems": [
          "[aftershoot.com/downloads](https://aftershoot.com/downloads/)에서 Intel, M칩 또는 Windows 설치 파일을 받아 설치합니다.",
          "30일 체험을 시작합니다. 제조사에 따르면 신용카드가 필요 없습니다.",
          "RAW 또는 JPEG 파일을 불러옵니다.",
          "가져오기 화면에서 이 앨범의 \"Help improve Aftershoot's AI\"를 켤지 결정합니다.",
          "자동 또는 보조 AI 선별을 실행하고 결과를 직접 확인합니다.",
          "기본 스타일, Lightroom 프리셋 또는 개인 AI 프로필을 적용한 뒤 보정합니다.",
          "별점과 라벨을 유지해 Lightroom Classic이나 Capture One으로 내보냅니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**Aftershoot는 최소 사양으로 4코어 CPU와 8 GB RAM, Mac은 macOS Catalina 이상, Windows는 Windows 8 이상을 제시합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Mac",
            "출처의 설명": "4코어 CPU, 8 GB RAM, macOS Catalina 이상"
          },
          {
            "항목": "Windows",
            "출처의 설명": "4코어 CPU, 8 GB RAM, Windows 8 이상"
          },
          {
            "항목": "그래픽",
            "출처의 설명": "Intel 내장 그래픽이나 VRAM 2 GB 미만 GPU에서는 미리보기 렌더링과 보정이 안정적으로 동작하지 않을 수 있음"
          },
          {
            "항목": "기기",
            "출처의 설명": "약관에 따르면 라이선스 1개당 최대 2대"
          },
          {
            "항목": "모바일",
            "출처의 설명": "다운로드 페이지에 따르면 데스크톱 전용"
          },
          {
            "항목": "인터넷",
            "출처의 설명": "Aftershoot에 따르면 처리에는 불필요. 계정·요금제 확인 방식은 설명 없음"
          }
        ],
        "note": "이 수치는 Aftershoot의 다운로드 페이지, 홈페이지, 이용 약관에서 가져왔습니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**아래 기능은 Aftershoot 웹사이트와 변경 기록에 근거합니다.**"
        ],
        "items": [
          "**선별.** 자동·보조 AI 선별, 중복 묶기, Survey Mode, Spray Can이라는 평가 도구, 지정한 수의 사진을 돌려주는 Cull to Target(2026년 9월 21일 릴리스에 따름).",
          "**편집.** 내가 편집한 사진이나 가져온 프리셋으로 학습하는 AI 프로파일, 30개 이상의 기본 스타일, RAW 편집기. 2026년 12월 21일 릴리스에서 Virtual Copies와 화이트 밸런스 피커가 추가되었습니다.",
          "**보정.** 피부, 머리카락, 안경 반사, 배경 교체, 방해 요소 제거를 한 묶음 전체에 적용. 2026년 10월 29일 릴리스에서 Glass Glare, Dodge and Burn, Smart Object Removal(베타) 등이 추가되었습니다.",
          "**테더링.** 지원되는 카메라를 USB로 연결해 앱으로 바로 촬영(2026년 10월 29일 변경 내역 항목에 따름).",
          "**Galleries.** 확인, 얼굴 검색, 인쇄물 판매를 갖춘 온라인 고객 갤러리로, 별도의 클라우드 제품으로 판매됩니다."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "AI 기능과 실행 위치",
        "content": [
          "**Aftershoot는 선별, 편집, 보정이 내 컴퓨터에서 동작한다고 하며, 개인정보 처리방침은 이미지가 컴퓨터를 벗어나는 경우를 나열합니다.** AI는 이미지용이며 채팅 어시스턴트나 언어 모델은 설명되어 있지 않습니다."
        ],
        "columns": [
          "AI 기능",
          "Aftershoot에 따른 실행 위치"
        ],
        "rows": [
          {
            "AI 기능": "AI 선별",
            "Aftershoot에 따른 실행 위치": "내 컴퓨터에서. \"No internet needed\""
          },
          {
            "AI 기능": "AI 프로파일을 쓰는 AI 편집",
            "Aftershoot에 따른 실행 위치": "프로파일을 내려받은 뒤 내 컴퓨터에서"
          },
          {
            "AI 기능": "AI 보정",
            "Aftershoot에 따른 실행 위치": "내 컴퓨터에서, 오프라인에서도"
          },
          {
            "AI 기능": "개인 AI 프로파일 생성",
            "Aftershoot에 따른 실행 위치": "개인정보 처리방침에 따르면 이미지를 Aftershoot로 전송"
          },
          {
            "AI 기능": "앱에서 AI 프로파일 학습",
            "Aftershoot에 따른 실행 위치": "Aftershoot 서버에서"
          },
          {
            "AI 기능": "\"Help improve Aftershoot's AI\"",
            "Aftershoot에 따른 실행 위치": "앨범에서 켜면 원본과 편집 내용을 업로드"
          },
          {
            "AI 기능": "Galleries",
            "Aftershoot에 따른 실행 위치": "온라인. 게시된 갤러리는 Aftershoot가 보관"
          },
          {
            "AI 기능": "Aftershoot API",
            "Aftershoot에 따른 실행 위치": "Aftershoot 서버에서. 별도 제품"
          }
        ],
        "note": "Aftershoot가 웹사이트와 개인정보 처리방침에서 밝힌 내용이며 모델 이름은 공개하지 않습니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**웨딩 촬영 선별.** AI가 비슷한 컷을 묶고 Cull to Target으로 남길 장수를 정합니다.",
          "**일관된 개인 스타일.** 편집한 사진을 불러와 개인 AI 프로필을 만듭니다(이때 이미지는 Aftershoot로 전송됩니다).",
          "**행사장 잡동사니.** Smart Object Removal(베타)로 비상구 표지, 소화기, 화재 경보기, 온도 조절기를 일괄 제거합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**AI 개선 업로드를 모르고 켜 두기.** 개인정보 처리방침에 따르면 EEA와 영국 외에서는 끄기 전까지 켜져 있습니다.",
          "**약한 그래픽에서 보정하기.** Aftershoot는 Intel 내장 그래픽이나 VRAM 2GB 미만에서는 미리보기와 보정이 불안정할 수 있다고 안내합니다.",
          "**스마트폰 앱 기대하기.** 다운로드 페이지에 따르면 데스크톱 전용입니다.",
          "**Galleries를 로컬로 오해하기.** 게시한 갤러리는 Aftershoot가 온라인에 보관합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**Aftershoot의 웹사이트는 \"Your data is only yours. Images are processed locally on your Windows/Mac, and are never stored on our servers.\"라고 말하는 한편, 개인정보 처리방침은 \"Most of Aftershoot's work on your photographs happens on your own computer\"라고 하면서 이미지가 컴퓨터를 벗어나는 경우를 나열합니다.** Aftershoot의 편집 페이지도 이미지가 항상 내 컴퓨터에서 저장·처리되며 Aftershoot 서버에는 두지 않는다고 말합니다. 더 자세한 설명은 개인정보 처리방침이므로 민감한 작업을 보내기 전에 읽어 보세요.",
          "개인정보 처리방침에 따르면 \"Help improve Aftershoot's AI\"는 유럽경제지역과 영국에서는 사용자가 켜지 않는 한 꺼져 있고, 그 밖의 지역에서는 끄지 않는 한 켜져 있습니다. 앨범에서 켜져 있으면 원본 해상도의 이미지와 편집 내용이 모든 고객이 쓰는 모델을 학습하는 데 사용됩니다. Aftershoot는 가져오기 화면에서 끌 수 있다고 하며, 데이터 FAQ에 따르면 꺼도 제품은 그대로 동작합니다. 이 FAQ는 또한 삭제를 요청할 때까지 데이터가 Google Cloud에 저장되며, 제품 분석에 PostHog와 Omni를 쓴다고 덧붙입니다.",
          "2026년 12월 24일에 읽은 개인정보 처리방침 페이지에는 2027년 1월 10일부터 시행되며 데스크톱 앱 버전 2.28.0과 함께 공개된다고 적혀 있습니다. 앱을 업데이트하기 전까지는 이전 버전의 방침이 앱에 적용됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "제조사의 설명입니다. 고객 비밀 유지 계약이 있거나 타인을 촬영하는 경우 거부 설정과 갤러리 설정을 직접 확인하십시오. 법률 자문이 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**Mac 또는 Windows를 쓰는 전문 사진가**로, 웨딩, 행사, 인물 촬영을 하면서 Aftershoot가 설명하는 대로 선별, 편집, 보정을 하나의 구독형 앱에서 하고 싶은 분.",
          "**NDA나 개인정보가 걱정되는 사진가**로, AI 개선 설정을 꺼 두고 Galleries를 피하며 개인정보 처리방침을 고객 계약과 대조할 분.",
          "**Lightroom Classic이나 Capture One을 쓰는 스튜디오**로, 별점과 라벨이 유지된 채 내보내기를 원하는 곳. Aftershoot는 이를 보존한다고 밝힙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "content": [
          "리뷰를 마친 이 세 가지 사진 도구가 디렉터리에서 가장 가까운 대안이며, 어느 것도 웨딩 워크플로에 특화된 선별·보정 앱은 아닙니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[ACDSee Photo Studio Ultimate](/ko/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "플랫폼": "Windows",
            "가격 / 라이선스": "영구 라이선스 / 비공개 소스",
            "주요 차이": "레이어를 갖춘 사진 관리·RAW 편집기. 개발사에 따르면 핵심 AI는 PC에서 동작하고 생성 도구는 클라우드 사용"
          },
          {
            "앱": "[Excire Foto](/ko/power-local-llm/excire-foto-review)",
            "플랫폼": "Windows, Mac",
            "가격 / 라이선스": "1회 구매 / 비공개 소스",
            "주요 차이": "개발사에 따르면 AI 검색과 선별이 로컬에서 동작하는 사진 관리 앱. 편집기 없음"
          },
          {
            "앱": "[Facet](/ko/power-local-llm/facet-review)",
            "플랫폼": "셀프 호스팅(Docker 또는 Python), 브라우저",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 얼굴 인식을 갖춘 오픈소스 점수화·선별 갤러리. 터미널 설정"
          }
        ],
        "note": "각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Aftershoot는 로컬 LLM인가요?",
            "a": "아니요. 출처는 선별, 편집, 보정을 위한 이미지 AI를 설명하며 채팅 기능이나 언어 모델은 언급하지 않습니다."
          },
          {
            "q": "Aftershoot는 인터넷 연결 없이 동작하나요?",
            "a": "Aftershoot에 따르면 처리에 관해서는 그렇습니다. 홈페이지에는 인터넷이 필요 없다고 적혀 있습니다. 개인 AI 프로파일, Galleries, AI 개선용 업로드는 이미지를 Aftershoot로 보내며, 계정이나 요금제 확인이 어떻게 이루어지는지는 설명되어 있지 않습니다."
          },
          {
            "q": "어느 부분이 클라우드를 사용하나요?",
            "a": "개인정보 처리방침에 따르면 개인 AI 프로파일 생성·갱신, 서버 측 AI 프로파일 학습, Aftershoot Galleries에서의 갤러리 게시, 지원팀에 이미지 전송, 그리고 켜져 있을 경우 \"Help improve Aftershoot's AI\" 업로드입니다."
          },
          {
            "q": "비용은 얼마인가요?",
            "a": "Aftershoot 홈페이지에 따르면 AI 선별, 편집, 보정을 모두 포함한 종합 요금제는 연간 결제 시 월 45달러부터이고, 선별은 월 10달러부터, 편집은 월 30달러부터, 보정은 월 20달러부터이며 이미지당이 아닌 정액제입니다. 선별 페이지에는 월간 결제 시 선별이 월 15달러로 적혀 있습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "q": "먼저 써 볼 수 있나요?",
            "a": "네, 홈페이지에 따르면 Aftershoot는 신용카드 없이 모든 기능을 쓸 수 있는 30일 체험을 제공합니다."
          },
          {
            "q": "아직 유지 관리되고 있나요?",
            "a": "읽은 근거로는 그렇습니다. 변경 내역에는 2026년 8월 25일, 9월 21일, 10월 29일, 12월 21일의 데스크톱 릴리스가 있고, 다운로드 페이지에는 날짜 없는 더 새로운 Mac 버전이 표시됩니다."
          },
          {
            "q": "휴대전화나 태블릿에서도 쓸 수 있나요?",
            "a": "아니요. Aftershoot의 다운로드 페이지는 데스크톱 전용이라고 밝히며, Galleries는 온라인에서 봅니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Aftershoot는 AI 선별, 편집, 보정을 Mac·Windows용 구독 앱 하나에 담았고, 제조사에 따르면 이 작업은 인터넷 없이 내 컴퓨터에서 이뤄집니다. 비공개 소스이며 AI 프로필 학습, Galleries, AI 개선 설정은 회사 서버를 사용합니다. 개인정보 처리방침에 따르면 이 설정은 EEA와 영국 외 지역에서 기본으로 켜져 있습니다. 구독을 받아들이고 설정을 확인할 전문 사진가에게 적합합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Aftershoot 홈페이지](https://aftershoot.com) — 제품 설명, 오프라인 관련 진술, 요금제와 체험, 2026년 12월 24일 확인.",
          "[Aftershoot 다운로드 페이지](https://aftershoot.com/downloads/) — 버전, 플랫폼, 최소 요구 사항, 2026년 12월 24일 확인.",
          "[Aftershoot 변경 내역](https://aftershoot.com/changelog/) — 2026년 8월 25일부터 12월 21일까지의 데스크톱 릴리스.",
          "[Aftershoot AI 선별 페이지](https://aftershoot.com/selects/)와 [AI 편집 페이지](https://aftershoot.com/edit/) — 기능과 처리에 관한 진술, 2026년 12월 24일 확인.",
          "[Aftershoot 보정 페이지](https://aftershoot.com/retouching/)와 [Galleries 페이지](https://aftershoot.com/galleries/) — 보정 처리에 관한 진술과 갤러리 저장 공간, 2026년 12월 24일 확인.",
          "[Aftershoot 개인정보 처리방침](https://aftershoot.com/privacy-policy/) — 이미지가 컴퓨터를 벗어나는 경우, AI 개선 설정, 개발사 법인, 2026년 12월 24일 확인.",
          "[Aftershoot 데이터 FAQ](https://aftershoot.com/transparency-page/) — 옵트아웃, 저장 위치, 분석, 2026년 12월 24일 확인.",
          "[Aftershoot 이용 약관](https://aftershoot.com/terms-of-use/) — 라이선스당 기기 수 제한과 준거법, 2026년 12월 24일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ACDSee Photo Studio Ultimate 리뷰](/ko/power-local-llm/acdsee-photo-studio-ultimate-review) — 로컬 AI와 클라우드 AI를 함께 쓰는 Windows용 사진 관리·RAW 편집기.",
          "[Excire Foto 리뷰](/ko/power-local-llm/excire-foto-review) — 로컬 AI 검색과 선별을 갖춘 Windows·Mac용 사진 관리 앱.",
          "[Facet 리뷰](/ko/power-local-llm/facet-review) — 로컬 얼굴 인식을 갖춘 오픈소스 사진 점수화·선별 갤러리.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그."
        ]
      }
    }
  }
}
