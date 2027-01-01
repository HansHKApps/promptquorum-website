// Photomator Review: photo editor for Mac, iPhone, iPad and Apple Vision Pro with machine-learning tools (Core ML and Apple silicon per the maker)
// Slug: photomator-review
// Facts read 2026-12-24 from pixelmator.com/photomator, support.pixelmator.com (AI editing tools, general questions, App Store and purchases, manage your subscription), the App Store listings (US, DE, FR, ES, JP, BR, KR; version 3.4.15, 2026-08-27)
// and apple.com/legal/privacy. Not hands-on tested; no maker contact; no founder-review badge.
// Stale-project warning is ON: newest version 3.4.15 is dated 2026-08-27, 119 days before 2026-12-24 (more than 90 days).
// Prices (standard tier, App Store, 2026-12-24): US $7.99 / $29.99 / $119.99; DE/FR/ES EUR 8.99 / 34.99 / 119.99; JP JPY 1,200 / 4,500 / 20,000; BR BRL 39.90 / 149.90 / 799.90; KR KRW 11,000 / 44,000 / 199,000; zh and ar keep USD.
// Not verified and NOT claimed: where each ML tool is processed, offline use, the models, quality and speed, network traffic.

import { authorPerson } from '@/lib/author'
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
    "title": "Photomator Review: Auto Enhance Trained on 20M Pro Photos",
    "seoTitle": "Photomator Review: Auto Enhance Trained on 20M Pro Photos",
    "intro": "Photomator is a photo editor for Mac, iPhone, iPad and Apple Vision Pro. According to the maker, its machine-learning tools (Auto Enhance, Super Resolution, Denoise, Smart Deband, selections, ML Crop and Match Colors) build on technologies such as Core ML and Apple silicon. It is closed source and sold through the App Store as a subscription or a one-time licence. This review reflects the maker's pages and the App Store listing as checked on 24 December 2026; the newest listed version, 3.4.15, is dated 27 August 2026.",
    "metaDescription": "Photomator review: one-tap Auto Enhance trained on 20 million pro photos, per the maker, plus Super Resolution and batch editing on Mac, iPhone and iPad.",
    "twitterDescription": "Photomator review: one-tap Auto Enhance trained on 20 million pro photos, per the maker, with adjustments you can fine-tune. Setup, plans, prices and alternatives.",
    "audience": "Mac, iPhone and iPad photographers who want to know what Photomator's ML tools are built on according to the maker, what the plans cost and which questions the maker's pages leave open.",
    "readTime": "7 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Photomator review",
    "targetKeywords": [
      "photomator review",
      "photomator super resolution",
      "photomator machine learning",
      "photomator lifetime price",
      "photomator subscription or lifetime",
      "photo editor core ml apple silicon"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photomator gives you a one-tap starting edit from a machine-learning model that, per the maker’s App Store listing, was trained on 20 million professional photos, and you can fine-tune every adjustment it makes.** It runs on Mac, iPhone, iPad and Apple Vision Pro, and one licence covers them all. The newest version, 3.4.15, is dated 27 August 2026, more than 90 days ago, so a maintenance warning applies.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes Photomator worth trying?",
        "answer": "Auto Enhance improves light and colour in one tap, then shows each change in its own adjustment so you can keep, tune or switch it off. According to the maker, the algorithm learned from 20 million pro photos.",
        "bullets": [
          "One licence unlocks Photomator on Mac, iPhone, iPad and Apple Vision Pro, according to the maker.",
          "Super Resolution, Denoise, Smart Deband and AI masking are in the same app.",
          "Batch workflows apply edits to many photos at once.",
          "Closed source; subscription or one-time lifetime licence, per the App Store listing.",
          "Newest version 3.4.15, dated 27 August 2026: maintenance warning on."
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
        "label": "What Is Photomator?",
        "anchor": "what-is-photomator"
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
        "label": "How to Set Up Photomator",
        "anchor": "how-to-set-up"
      },
      {
        "label": "ML Tools and What the Maker Says",
        "anchor": "ml-tools"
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
            "text": "Photomator is a paid, closed-source photo editor for Apple devices whose machine-learning tools, according to the maker, build on Core ML and Apple silicon, and whose newest version is dated 27 August 2026."
          },
          {
            "type": "plain-terms",
            "text": "You download it from the App Store, buy a subscription or a one-time licence inside the app, and edit photos with tools such as automatic enhancement, noise removal, upscaling and subject selection; the maker does not say in its own words where each of those tools is processed."
          }
        ],
        "items": [
          "Maintenance: the newest App Store version, 3.4.15, is dated 27 August 2026, 119 days before this review, so the maintenance warning is on.",
          "Maker: the footer of the Photomator page names Apple Inc., Cupertino, California, as corporate address and carries a copyright line for Apple Inc.",
          "Scope: photo editing and photo management with ML-assisted tools; it is not a chat or language-model assistant.",
          "Platforms: Mac, iPhone, iPad and Apple Vision Pro; the maker lists no Windows or Android version.",
          "Open question: the maker names the technologies the app uses, but not per tool whether processing happens on the device."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Maintenance warning: no update since 27 August 2026 (version 3.4.15 in the App Store version history). The app may be unmaintained; check the App Store listing for a newer version before relying on it."
          },
          {
            "type": "note",
            "text": "This review is based on the Photomator page, the maker's support pages and the App Store listings, checked on 24 December 2026. PromptQuorum has not installed or tested Photomator, so editing quality, speed and real network behaviour are not assessed."
          }
        ]
      },
      "overview": {
        "id": "what-is-photomator",
        "title": "What Is Photomator?",
        "content": [
          "**Photomator is a photo editor and photo browser for Mac, iPhone, iPad and Apple Vision Pro, published under the Pixelmator name.** The maker's page lists color adjustments, RAW editing, photo management, batch editing, cropping and a Repair tool for removing objects. The App Store listing adds support for more than 750 RAW formats and edit syncing through iCloud Drive.",
          "The maker describes these ML tools: Auto Enhance (a machine-learning algorithm trained on 20 million pro photos, per the App Store listing), Super Resolution, Denoise, Smart Deband, subject, sky and background selection, ML Crop, Match Colors, and machine-learning-powered Auto buttons for White Balance and Hue & Saturation. Pixelmator Pro is a separate product and is not covered here."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Photomator is downloaded from the App Store; the maker's buy page redirects there, and purchases happen inside the app.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[pixelmator.com/photomator](https://www.pixelmator.com/photomator/)"
          },
          {
            "Option": "App Store",
            "How to get it": "[Photomator – Photo Editor](https://apps.apple.com/us/app/photomator-photo-editor/id1444636541): listed as free to download, in-app purchases"
          },
          {
            "Option": "Monthly",
            "How to get it": "$7.99 per month (US App Store)"
          },
          {
            "Option": "Yearly",
            "How to get it": "$29.99 per year (US App Store)"
          },
          {
            "Option": "Lifetime",
            "How to get it": "$119.99 one-time (US App Store)"
          },
          {
            "Option": "Platforms",
            "How to get it": "Mac, iPhone, iPad, Apple Vision Pro"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Apple privacy policy](https://www.apple.com/legal/privacy/en-ww/), linked from the Photomator page"
          },
          {
            "Option": "Source code",
            "How to get it": "None: proprietary software"
          }
        ],
        "note": "Version reviewed: 3.4.15, dated 27 August 2026. Prices are the standard tier shown in the US App Store listing on 24 December 2026; the listing also shows other price points, and prices vary by country. The maker's [subscription support page](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) mentions a 7-day free trial. According to the maker, one licence unlocks Photomator on Mac, iPhone, iPad and Apple Vision Pro, and the subscription and the lifetime licence offer identical features."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The maker lists macOS 13 (Ventura) or later, iOS and iPadOS 17 or later, and visionOS 1.0 or later.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Mac",
            "What the sources say": "macOS 13.0 or later (App Store); macOS Ventura or later (support FAQ)"
          },
          {
            "Item": "iPhone",
            "What the sources say": "iOS 17.0 or later"
          },
          {
            "Item": "iPad",
            "What the sources say": "iPadOS 17.0 or later"
          },
          {
            "Item": "Apple Vision",
            "What the sources say": "visionOS 1.0 or later"
          },
          {
            "Item": "Download size",
            "What the sources say": "825.2 MB (App Store, version 3.4.15)"
          },
          {
            "Item": "Other systems",
            "What the sources say": "No Windows, Android or Linux version is listed"
          }
        ],
        "note": "These figures come from the App Store listing and the maker's support FAQ."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "How to Set Up Photomator",
        "content": [
          "**Photomator comes from the App Store; these steps follow the maker’s user guide.**"
        ],
        "numberedItems": [
          "Download Photomator from the App Store on your Mac, iPhone, iPad or Apple Vision Pro.",
          "Subscribe or buy the lifetime licence inside the app; on a second device, choose Restore Purchase instead.",
          "Open Photomator and allow access to your Photos library, either to selected photos or to all of them.",
          "Pick a photo in the Photos or Files browser, including folders on iCloud Drive, external drives or SD cards.",
          "Tap Auto Enhance, then use the compare button to see the before and after.",
          "Fine-tune single adjustments and tap Done; edits are saved and stay editable."
        ]
      },
      "aiFeatures": {
        "id": "ml-tools",
        "itemHeadings": true,
        "title": "ML Tools and What the Maker Says",
        "content": [
          "**The maker says Photomator uses machine learning and builds on technologies including Core ML and Apple silicon; it does not say per tool where the processing happens.** The tools are image-based; no chat assistant or language model is described."
        ],
        "columns": [
          "ML tool",
          "What the maker says"
        ],
        "rows": [
          {
            "ML tool": "Auto Enhance",
            "What the maker says": "ML algorithm trained on 20 million pro photos (App Store)"
          },
          {
            "ML tool": "Super Resolution",
            "What the maker says": "Increases photo resolution using AI"
          },
          {
            "ML tool": "Denoise",
            "What the maker says": "Removes camera noise and compression artifacts"
          },
          {
            "ML tool": "Smart Deband",
            "What the maker says": "Removes color banding, increases color depth"
          },
          {
            "ML tool": "AI masking",
            "What the maker says": "Selects subject, sky or background with a tap"
          },
          {
            "ML tool": "ML Crop",
            "What the maker says": "Suggests a crop; works with aspect ratio presets"
          },
          {
            "ML tool": "Match Colors",
            "What the maker says": "Copies the look of one photo to another"
          },
          {
            "ML tool": "Auto White Balance",
            "What the maker says": "Machine-learning-powered, per the Photomator page"
          },
          {
            "ML tool": "Repair",
            "What the maker says": "Removes imperfections or whole objects; listed with the ML features"
          }
        ],
        "note": "These are the maker's descriptions from its page and the App Store listing. Core ML is Apple's framework for running machine-learning models inside apps; the maker names it as a technology but does not say per tool whether work happens on the device, nor which models are used."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**A fast first edit.** Apply Auto Enhance, then turn off the ML result on any single adjustment you prefer to set yourself.",
          "**Bigger prints from small photos.** Super Resolution is in the More menu; on iPhone and iPad it upscales 1.5x, 2x or 3x, chosen automatically.",
          "**A whole shoot at once.** Select many photos and run a batch workflow, then save or export the results.",
          "**RAW from your camera.** The maker lists support for over 750 RAW formats, including Apple ProRAW."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Buying twice.** One licence covers your Apple devices; on a new one use Restore Purchase.",
          "**Photos missing from the browser.** If you allowed access to selected photos only, widen it to all photos.",
          "**Expecting Super Resolution to enlarge big files.** Per the user guide, on iPhone and iPad already large photos get artifact and noise cleanup instead of upscaling.",
          "**Stacking presets before correcting colour.** The maker’s FAQ advises correcting with ML Enhance first, then grading, using adjustment layers."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The App Store privacy label for Photomator lists \"Data Not Linked to You\": purchases and diagnostics (crash and performance data) are the only categories shown.** The listing links Apple's privacy policy, and the Photomator page links the same policy.",
          "Other data flows in the sources: the listing says Photomator supports iCloud Drive for syncing edits across Mac, iPhone and iPad, and the support FAQ says photos stored in the file system are only synced across devices if their folder is synced. The Apple privacy policy linked from the page does not mention Photomator and does not say how photos are processed."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are declarations by the maker and the App Store, not audit results. The maker’s pages do not say whether any tool sends image data to a server or whether the app works offline."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Mac, iPhone and iPad photographers** who want one editor with RAW support, batch editing and ML-assisted tools across Apple devices under one licence, per the maker.",
          "**Buyers who prefer a one-time licence** and accept the lifetime price of $119.99 on the US App Store; the maker says the subscription and the lifetime licence offer identical features.",
          "**Apple Photos users:** according to the maker, edits made in the photo browser sync with the Photos library, and edits can sync through iCloud Drive."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "content": [
          "These three reviewed photo tools are the nearest alternatives in the directory; they differ in platforms and in what they do."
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
            "Key difference": "Windows manager and RAW editor; four generative tools use ACDSee's cloud, per ACDSee"
          },
          {
            "App": "[Excire Foto](/power-local-llm/excire-foto-review)",
            "Platforms": "Windows, Mac",
            "Price / license": "One-time purchase / closed source",
            "Key difference": "Photo manager with AI search and culling, per its maker; no editor"
          },
          {
            "App": "[Mylio Photos](/power-local-llm/mylio-photos-review)",
            "Platforms": "Mac, Windows, iPhone, iPad, Android",
            "Price / license": "Paid plans / closed source",
            "Key difference": "Photo library with SmartTags, face and text recognition, per Mylio"
          }
        ],
        "note": "Confirm each app's current price, license and platforms on its own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Photomator a local LLM?",
            "a": "No. The pages read describe image tools for enhancing, denoising, upscaling, selecting and cropping photos, and name no chat feature or language model."
          },
          {
            "q": "Do Photomator's ML tools run on my device?",
            "a": "The maker says the app builds on technologies such as Core ML and Apple silicon and names no cloud-based AI feature, but it does not say per tool where the processing happens or whether the app works offline. Ask the maker before relying on this for sensitive images."
          },
          {
            "q": "What does Photomator cost?",
            "a": "On the US App Store on 24 December 2026 the standard prices were $7.99 per month, $29.99 per year or $119.99 once; the listing also shows other price points, and prices vary by country. The maker's support page says the subscription and the lifetime licence offer identical features."
          },
          {
            "q": "Does it run on Windows or Android?",
            "a": "No. The maker lists Mac, iPhone, iPad and Apple Vision Pro only."
          },
          {
            "q": "Can I try it first?",
            "a": "The maker's subscription support page mentions a 7-day free trial."
          },
          {
            "q": "Is it still maintained?",
            "a": "The newest App Store version, 3.4.15, is dated 27 August 2026, more than 90 days before this review, so the maintenance warning is on. The version history also lists 3.4.14 (9 April 2026) and 3.4.13 (28 January 2026)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Pick Photomator if you want a quick start to your edits across Mac, iPhone and iPad under one licence: Auto Enhance, which the maker says learned from 20 million pro photos, leaves every adjustment open to you, and RAW editing, photo management and batch workflows are in the same app. It is closed source and limited to Apple platforms, and the newest version is dated 27 August 2026, so check the App Store for updates before you buy. Anyone who needs open source or a non-Apple platform should look at the alternatives below."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Photomator page](https://www.pixelmator.com/photomator/) — features, ML tools, technologies, one licence, corporate address, checked 24 December 2026.",
          "[Photomator App Store listing](https://apps.apple.com/us/app/photomator-photo-editor/id1444636541) — price points, version 3.4.15 and version history, compatibility, privacy label, checked 24 December 2026.",
          "[Photomator support: AI editing tools](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools) — list of ML tools, checked 24 December 2026.",
          "[Photomator support: general questions](https://support.pixelmator.com/faq-photomator/general/general-questions) — system requirements and iCloud sync, checked 24 December 2026.",
          "[Photomator support: App Store and purchases](https://support.pixelmator.com/faq-photomator/general/app-store-and-purchases) — subscription, lifetime licence, one licence for all devices, checked 24 December 2026.",
          "[Photomator support: manage your subscription](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) — payment options and 7-day trial, checked 24 December 2026.",
          "[Apple privacy policy](https://www.apple.com/legal/privacy/en-ww/) — the privacy policy linked from the Photomator page, checked 24 December 2026.",
          "[User guide: open or import a photo](https://support.pixelmator.com/photomator-user-guide/get-started/open-a-photo) — checked 1 January 2027.",
          "[User guide: Auto Enhance](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/ml-enhance) — checked 1 January 2027.",
          "[User guide: Super Resolution](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/super-resolution) — checked 1 January 2027.",
          "[User guide: batch edit photos](https://support.pixelmator.com/photomator-user-guide/batch-editing/batch-edit-photos) — checked 1 January 2027.",
          "[FAQ: ML features and filters](https://support.pixelmator.com/faq-photomator/advanced-workflows/using-ml-features-and-filters-effectively-in-photomator) — checked 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ACDSee Photo Studio Ultimate Review](/power-local-llm/acdsee-photo-studio-ultimate-review) — a Windows photo manager and RAW editor with local and cloud AI.",
          "[Excire Foto Review](/power-local-llm/excire-foto-review) — a Windows and Mac photo manager with AI search and culling.",
          "[Mylio Photos Review](/power-local-llm/mylio-photos-review) — a photo library for desktop and mobile with face and text recognition.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Photomator Review: Auto Enhance Trained on 20M Pro Photos",
      "description": "Photomator review: one-tap Auto Enhance trained on 20 million pro photos, per the maker, plus Super Resolution and batch editing on Mac, iPhone and iPad.",
      "url": "https://www.promptquorum.com/power-local-llm/photomator-review",
      "inLanguage": "en",
      "datePublished": "2026-12-24",
      "dateModified": "2026-12-24",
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
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Mac, iPhone and iPad photographers evaluating a photo editor with machine-learning tools"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Photomator"
        },
        {
          "@type": "Thing",
          "name": "Photo editing software"
        },
        {
          "@type": "Thing",
          "name": "RAW photo editing"
        },
        {
          "@type": "Thing",
          "name": "Core ML"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/photomator-review"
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
          "name": "Photomator Review",
          "item": "https://www.promptquorum.com/power-local-llm/photomator-review"
        }
      ]
    },
    "originalSource": "https://www.pixelmator.com/photomator/",
    "nugget": {
      "angle": "one-tap Auto Enhance trained on professional photos, every change adjustable",
      "fact": "The App Store listing says Auto Enhance uses a machine learning algorithm trained on 20 million pro photos; the user guide says every change it makes can be fine-tuned.",
      "sourceUrl": "https://apps.apple.com/us/app/photomator-photo-editor/id1444636541",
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
    "title": "Photomator Review: Auto-Optimierung mit 20 Mio. Profifotos",
    "seoTitle": "Photomator Review: Auto-Optimierung mit 20 Mio. Profifotos",
    "intro": "Photomator ist ein Fotoeditor für Mac, iPhone, iPad und Apple Vision Pro. Laut Hersteller beruhen die Werkzeuge mit maschinellem Lernen (Auto Enhance, Super Resolution, Denoise, Smart Deband, Auswahlen, ML Crop und Match Colors) auf Technologien wie Core ML und Apple Silicon. Das Programm ist nicht quelloffen und wird über den App Store als Abonnement oder als einmalige Lizenz verkauft. Diese Rezension gibt die Seiten des Herstellers und den App-Store-Eintrag mit Stand vom 24. Dezember 2026 wieder; die neueste aufgeführte Version 3.4.15 stammt vom 27. August 2026.",
    "metaDescription": "Photomator Review: Auto-Optimierung per Tipp, laut Hersteller mit 20 Mio. Profifotos trainiert, plus Super Resolution und Stapelbearbeitung für Apple.",
    "twitterDescription": "Photomator Review: Auto-Optimierung per Tipp, laut Hersteller mit 20 Millionen Profifotos trainiert, jede Anpassung bleibt änderbar. Einrichtung, Preise, Alternativen.",
    "audience": "Fotografinnen und Fotografen mit Mac, iPhone und iPad, die wissen möchten, worauf die ML-Werkzeuge von Photomator laut Hersteller beruhen, was die Tarife kosten und welche Fragen die Seiten des Herstellers offenlassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Photomator Rezension",
    "targetKeywords": [
      "photomator rezension",
      "photomator super resolution",
      "photomator maschinelles lernen",
      "photomator lifetime preis",
      "photomator abo oder lifetime",
      "fotoeditor core ml apple silicon"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photomator liefert per Tipp eine erste Bearbeitung aus einem ML-Modell, das laut App-Store-Eintrag mit 20 Millionen Profifotos trainiert wurde, und jede Anpassung lässt sich nachregeln.** Die App läuft auf Mac, iPhone, iPad und Apple Vision Pro, eine Lizenz gilt für alle. Die neueste Version 3.4.15 stammt vom 27. August 2026, liegt also mehr als 90 Tage zurück, daher gilt eine Wartungswarnung.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich ein Blick auf Photomator?",
        "answer": "Auto Enhance verbessert Licht und Farbe mit einem Tipp und zeigt jede Änderung in der jeweiligen Anpassung, sodass Sie sie behalten, nachregeln oder abschalten können. Laut Hersteller hat der Algorithmus an 20 Millionen Profifotos gelernt.",
        "bullets": [
          "Laut Hersteller schaltet eine Lizenz Photomator auf Mac, iPhone, iPad und Apple Vision Pro frei.",
          "Super Resolution, Denoise, Smart Deband und KI-Masken stecken in derselben App.",
          "Stapel-Workflows bearbeiten viele Fotos auf einmal.",
          "Nicht quelloffen; Abonnement oder einmalige Lifetime-Lizenz, laut App-Store-Eintrag.",
          "Neueste Version 3.4.15 vom 27. August 2026: Wartungswarnung aktiv."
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
        "label": "Was ist Photomator?",
        "anchor": "what-is-photomator"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Photomator einrichten",
        "anchor": "how-to-set-up"
      },
      {
        "label": "ML-Werkzeuge und Aussagen des Herstellers",
        "anchor": "ml-tools"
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
        "label": "Konkurrenz und Alternativen",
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
            "text": "Photomator ist ein kostenpflichtiger, nicht quelloffener Fotoeditor für Apple-Geräte, dessen Werkzeuge mit maschinellem Lernen laut Hersteller auf Core ML und Apple Silicon beruhen und dessen neueste Version vom 27. August 2026 stammt."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden die App im App Store herunter, kaufen in der App ein Abonnement oder eine einmalige Lizenz und bearbeiten Fotos mit Werkzeugen wie automatischer Optimierung, Rauschentfernung, Hochskalierung und Motivauswahl; wo diese Werkzeuge jeweils rechnen, sagt der Hersteller nicht mit eigenen Worten."
          }
        ],
        "items": [
          "Wartung: Die neueste App-Store-Version 3.4.15 stammt vom 27. August 2026, 119 Tage vor dieser Rezension, daher ist die Wartungswarnung aktiv.",
          "Hersteller: Der Fuß der Photomator-Seite nennt Apple Inc., Cupertino, Kalifornien, als Firmenadresse und enthält einen Copyright-Vermerk für Apple Inc.",
          "Umfang: Fotobearbeitung und Fotoverwaltung mit ML-gestützten Werkzeugen; kein Chat- oder Sprachmodell-Assistent.",
          "Plattformen: Mac, iPhone, iPad und Apple Vision Pro; der Hersteller nennt keine Windows- oder Android-Version.",
          "Offene Frage: Der Hersteller nennt die verwendeten Technologien, aber nicht je Werkzeug, ob die Verarbeitung auf dem Gerät stattfindet."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Wartungswarnung: kein Update seit dem 27. August 2026 (Version 3.4.15 im Versionsverlauf des App Store). Die App wird möglicherweise nicht mehr gepflegt; prüfen Sie den App-Store-Eintrag auf eine neuere Version, bevor Sie sich darauf verlassen."
          },
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Photomator-Seite, die Support-Seiten des Herstellers und die App-Store-Einträge, geprüft am 24. Dezember 2026. PromptQuorum hat Photomator weder installiert noch getestet; Bearbeitungsqualität, Geschwindigkeit und tatsächliches Netzwerkverhalten sind nicht bewertet."
          }
        ]
      },
      "overview": {
        "id": "what-is-photomator",
        "title": "Was ist Photomator?",
        "content": [
          "**Photomator ist ein Fotoeditor und Foto-Browser für Mac, iPhone, iPad und Apple Vision Pro, der unter dem Namen Pixelmator veröffentlicht wird.** Die Seite des Herstellers nennt Farbanpassungen, RAW-Bearbeitung, Fotoverwaltung, Stapelbearbeitung, Zuschneiden und ein Reparatur-Werkzeug zum Entfernen von Objekten. Der App-Store-Eintrag ergänzt Unterstützung für mehr als 750 RAW-Formate und die Synchronisierung von Bearbeitungen über iCloud Drive.",
          "Der Hersteller beschreibt diese ML-Werkzeuge: Auto Enhance (ein Algorithmus mit maschinellem Lernen, laut App-Store-Eintrag mit 20 Millionen Profifotos trainiert), Super Resolution, Denoise, Smart Deband, Auswahl von Motiv, Himmel und Hintergrund, ML Crop, Match Colors sowie per maschinellem Lernen gestützte Auto-Schaltflächen für Weißabgleich und Farbton und Sättigung. Pixelmator Pro ist ein eigenes Produkt und wird hier nicht behandelt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Photomator wird aus dem App Store geladen; die Kaufseite des Herstellers leitet dorthin weiter, und der Kauf erfolgt in der App.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[pixelmator.com/photomator](https://www.pixelmator.com/photomator/)"
          },
          {
            "Option": "App Store",
            "So erhalten Sie es": "[Photomator – Photo Editor](https://apps.apple.com/de/app/photomator-photo-editor/id1444636541): laut Eintrag kostenlos ladbar, In-App-Käufe"
          },
          {
            "Option": "Monatlich",
            "So erhalten Sie es": "8,99 € pro Monat (deutscher App Store)"
          },
          {
            "Option": "Jährlich",
            "So erhalten Sie es": "34,99 € pro Jahr (deutscher App Store)"
          },
          {
            "Option": "Lifetime",
            "So erhalten Sie es": "119,99 € einmalig (deutscher App Store)"
          },
          {
            "Option": "Plattformen",
            "So erhalten Sie es": "Mac, iPhone, iPad, Apple Vision Pro"
          },
          {
            "Option": "Datenschutz",
            "So erhalten Sie es": "[Datenschutzerklärung von Apple](https://www.apple.com/legal/privacy/en-ww/), von der Photomator-Seite verlinkt"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "Keiner: proprietäre Software"
          }
        ],
        "note": "Geprüfte Version: 3.4.15 vom 27. August 2026. Die Preise sind die Standardstufe im App-Store-Eintrag für Deutschland vom 24. Dezember 2026; der Eintrag zeigt weitere Preisstufen, und die Preise unterscheiden sich je nach Land. Die [Support-Seite zum Abonnement](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) des Herstellers erwähnt eine 7-tägige Testphase. Laut Hersteller schaltet eine Lizenz Photomator auf Mac, iPhone, iPad und Apple Vision Pro frei, und Abonnement und Lifetime-Lizenz bieten identische Funktionen."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Der Hersteller nennt macOS 13 (Ventura) oder neuer, iOS und iPadOS 17 oder neuer sowie visionOS 1.0 oder neuer.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Mac",
            "Was die Quellen sagen": "macOS 13.0 oder neuer (App Store); macOS Ventura oder neuer (Support-FAQ)"
          },
          {
            "Punkt": "iPhone",
            "Was die Quellen sagen": "iOS 17.0 oder neuer"
          },
          {
            "Punkt": "iPad",
            "Was die Quellen sagen": "iPadOS 17.0 oder neuer"
          },
          {
            "Punkt": "Apple Vision",
            "Was die Quellen sagen": "visionOS 1.0 oder neuer"
          },
          {
            "Punkt": "Downloadgröße",
            "Was die Quellen sagen": "825,2 MB (App Store, Version 3.4.15)"
          },
          {
            "Punkt": "Andere Systeme",
            "Was die Quellen sagen": "Keine Windows-, Android- oder Linux-Version aufgeführt"
          }
        ],
        "note": "Diese Angaben stammen aus dem App-Store-Eintrag und der Support-FAQ des Herstellers."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Photomator einrichten",
        "content": [
          "**Photomator kommt aus dem App Store; die Schritte folgen dem Benutzerhandbuch des Herstellers.**"
        ],
        "numberedItems": [
          "Laden Sie Photomator im App Store auf Mac, iPhone, iPad oder Apple Vision Pro.",
          "Schließen Sie in der App ein Abo ab oder kaufen Sie die Lifetime-Lizenz; auf einem zweiten Gerät wählen Sie stattdessen „Restore Purchase“.",
          "Öffnen Sie Photomator und erlauben Sie den Zugriff auf Ihre Fotomediathek, für ausgewählte oder alle Fotos.",
          "Wählen Sie ein Foto im Fotos- oder Dateibrowser, auch aus iCloud Drive, von externen Laufwerken oder SD-Karten.",
          "Tippen Sie auf Auto Enhance und vergleichen Sie Vorher und Nachher mit der Vergleichstaste.",
          "Regeln Sie einzelne Anpassungen nach und tippen Sie auf „Fertig“; die Bearbeitung wird gespeichert und bleibt änderbar."
        ]
      },
      "aiFeatures": {
        "id": "ml-tools",
        "itemHeadings": true,
        "title": "ML-Werkzeuge und Aussagen des Herstellers",
        "content": [
          "**Laut Hersteller nutzt Photomator maschinelles Lernen und beruht auf Technologien wie Core ML und Apple Silicon; je Werkzeug sagt er nicht, wo die Verarbeitung stattfindet.** Die Werkzeuge arbeiten mit Bildern; ein Chat-Assistent oder Sprachmodell wird nicht beschrieben."
        ],
        "columns": [
          "ML-Werkzeug",
          "Aussage des Herstellers"
        ],
        "rows": [
          {
            "ML-Werkzeug": "Auto Enhance",
            "Aussage des Herstellers": "ML-Algorithmus, mit 20 Mio. Profifotos trainiert (App Store)"
          },
          {
            "ML-Werkzeug": "Super Resolution",
            "Aussage des Herstellers": "Erhöht die Auflösung von Fotos mit KI"
          },
          {
            "ML-Werkzeug": "Denoise",
            "Aussage des Herstellers": "Entfernt Kamerarauschen und Kompressionsartefakte"
          },
          {
            "ML-Werkzeug": "Smart Deband",
            "Aussage des Herstellers": "Entfernt Farbbanding, erhöht die Farbtiefe"
          },
          {
            "ML-Werkzeug": "KI-Masken",
            "Aussage des Herstellers": "Wählt Motiv, Himmel oder Hintergrund per Tipp aus"
          },
          {
            "ML-Werkzeug": "ML Crop",
            "Aussage des Herstellers": "Schlägt einen Ausschnitt vor; passt zu Seitenverhältnis-Vorgaben"
          },
          {
            "ML-Werkzeug": "Match Colors",
            "Aussage des Herstellers": "Überträgt den Look eines Fotos auf ein anderes"
          },
          {
            "ML-Werkzeug": "Auto-Weißabgleich",
            "Aussage des Herstellers": "Per maschinellem Lernen, laut Photomator-Seite"
          },
          {
            "ML-Werkzeug": "Reparatur",
            "Aussage des Herstellers": "Entfernt Makel oder ganze Objekte; bei den ML-Funktionen aufgeführt"
          }
        ],
        "note": "Das sind die Beschreibungen des Herstellers von seiner Seite und aus dem App-Store-Eintrag. Core ML ist Apples Framework zum Ausführen von Modellen für maschinelles Lernen in Apps; der Hersteller nennt es als Technologie, sagt aber nicht je Werkzeug, ob die Arbeit auf dem Gerät stattfindet, und nennt keine Modelle."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Schnelle erste Bearbeitung.** Auto Enhance anwenden, dann bei einzelnen Anpassungen den ML-Wert abschalten und selbst einstellen.",
          "**Größere Abzüge aus kleinen Fotos.** Super Resolution liegt im Menü „Mehr“; auf iPhone und iPad wird automatisch 1,5-, 2- oder 3-fach hochskaliert.",
          "**Eine ganze Serie auf einmal.** Viele Fotos auswählen, einen Stapel-Workflow ausführen, dann speichern oder exportieren.",
          "**RAW direkt aus der Kamera.** Laut Hersteller werden über 750 RAW-Formate unterstützt, darunter Apple ProRAW."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Doppelt kaufen.** Eine Lizenz gilt für Ihre Apple-Geräte; auf einem neuen Gerät „Restore Purchase“ nutzen.",
          "**Fotos fehlen im Browser.** Wenn Sie nur ausgewählte Fotos freigegeben haben, erweitern Sie den Zugriff auf alle.",
          "**Super Resolution bei großen Dateien erwarten.** Laut Handbuch werden auf iPhone und iPad ohnehin große Fotos nicht hochskaliert, sondern von Artefakten und Rauschen bereinigt.",
          "**Presets vor der Farbkorrektur stapeln.** Die Hersteller-FAQ rät, zuerst mit ML Enhance zu korrigieren und dann mit Anpassungsebenen zu graden."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Das Datenschutzlabel im App Store führt für Photomator „Nicht mit Ihnen verknüpfte Daten“ auf: Käufe und Diagnosedaten (Absturz- und Leistungsdaten) sind die einzigen genannten Kategorien.** Der Eintrag verlinkt die Datenschutzerklärung von Apple, und die Photomator-Seite verlinkt dieselbe Erklärung.",
          "Weitere Datenflüsse laut den Quellen: Der Eintrag nennt iCloud Drive zum Synchronisieren von Bearbeitungen zwischen Mac, iPhone und iPad, und die Support-FAQ sagt, dass Fotos im Dateisystem nur dann geräteübergreifend synchronisiert werden, wenn ihr Ordner synchronisiert wird. Die von der Seite verlinkte Datenschutzerklärung von Apple erwähnt Photomator nicht und sagt nicht, wie Fotos verarbeitet werden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers und des App Store, keine Prüfergebnisse. Die Seiten des Herstellers sagen nicht, ob ein Werkzeug Bilddaten an einen Server sendet oder ob die App offline funktioniert."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Fotografinnen und Fotografen mit Mac, iPhone und iPad**, die laut Hersteller einen Editor mit RAW-Unterstützung, Stapelbearbeitung und ML-gestützten Werkzeugen auf allen Apple-Geräten mit einer Lizenz wollen.",
          "**Käufer, die eine einmalige Lizenz bevorzugen** und den Lifetime-Preis von 119,99 € im deutschen App Store akzeptieren; laut Hersteller bieten Abonnement und Lifetime-Lizenz identische Funktionen.",
          "**Nutzer der Fotos-App von Apple:** Laut Hersteller werden im Foto-Browser vorgenommene Bearbeitungen mit der Fotos-Mediathek synchronisiert, und Bearbeitungen lassen sich über iCloud Drive abgleichen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "content": [
          "Diese drei rezensierten Foto-Werkzeuge sind die nächsten Alternativen im Verzeichnis; sie unterscheiden sich in Plattformen und Funktionsumfang."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[ACDSee Photo Studio Ultimate](/de/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plattformen": "Windows",
            "Preis / Lizenz": "Dauerlizenz / nicht quelloffen",
            "Wichtigster Unterschied": "Windows-Manager und RAW-Editor; vier generative Werkzeuge nutzen laut ACDSee dessen Cloud"
          },
          {
            "App": "[Excire Foto](/de/power-local-llm/excire-foto-review)",
            "Plattformen": "Windows, Mac",
            "Preis / Lizenz": "Einmalkauf / nicht quelloffen",
            "Wichtigster Unterschied": "Foto-Manager mit KI-Suche und Bildauswahl laut Hersteller; kein Editor"
          },
          {
            "App": "[Mylio Photos](/de/power-local-llm/mylio-photos-review)",
            "Plattformen": "Mac, Windows, iPhone, iPad, Android",
            "Preis / Lizenz": "Bezahltarife / nicht quelloffen",
            "Wichtigster Unterschied": "Fotobibliothek mit SmartTags, Gesichts- und Texterkennung laut Mylio"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Photomator ein lokales LLM?",
            "a": "Nein. Die gelesenen Seiten beschreiben Bildwerkzeuge zum Optimieren, Entrauschen, Hochskalieren, Auswählen und Zuschneiden von Fotos und nennen keine Chat-Funktion und kein Sprachmodell."
          },
          {
            "q": "Laufen die ML-Werkzeuge von Photomator auf meinem Gerät?",
            "a": "Laut Hersteller beruht die App auf Technologien wie Core ML und Apple Silicon, und er nennt keine KI-Funktion in der Cloud; er sagt aber nicht je Werkzeug, wo die Verarbeitung stattfindet oder ob die App offline funktioniert. Fragen Sie den Hersteller, bevor Sie sich bei sensiblen Bildern darauf verlassen."
          },
          {
            "q": "Was kostet Photomator?",
            "a": "Im deutschen App Store waren am 24. Dezember 2026 die Standardpreise 8,99 € pro Monat, 34,99 € pro Jahr oder einmalig 119,99 €; der Eintrag zeigt weitere Preisstufen, und die Preise unterscheiden sich je nach Land. Die Support-Seite des Herstellers sagt, Abonnement und Lifetime-Lizenz bieten identische Funktionen."
          },
          {
            "q": "Läuft es unter Windows oder Android?",
            "a": "Nein. Der Hersteller nennt nur Mac, iPhone, iPad und Apple Vision Pro."
          },
          {
            "q": "Kann ich es vorher testen?",
            "a": "Die Support-Seite des Herstellers zum Abonnement erwähnt eine 7-tägige Testphase; was sie umfasst, steht nicht auf den gelesenen Seiten."
          },
          {
            "q": "Wird es noch gepflegt?",
            "a": "Die neueste App-Store-Version 3.4.15 stammt vom 27. August 2026, liegt also mehr als 90 Tage vor dieser Rezension, daher ist die Wartungswarnung aktiv. Der Versionsverlauf nennt außerdem 3.4.14 (9. April 2026) und 3.4.13 (28. Januar 2026)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Photomator passt, wenn Sie Ihre Bearbeitungen auf Mac, iPhone und iPad mit einer Lizenz schnell starten wollen: Auto Enhance, laut Hersteller an 20 Millionen Profifotos trainiert, lässt jede Anpassung offen, und RAW-Bearbeitung, Fotoverwaltung und Stapel-Workflows stecken in derselben App. Das Programm ist nicht quelloffen und auf Apple-Plattformen beschränkt, und die neueste Version stammt vom 27. August 2026; prüfen Sie vor dem Kauf im App Store auf Updates. Wer Open Source oder eine Nicht-Apple-Plattform braucht, sieht sich die Alternativen unten an."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Photomator-Seite](https://www.pixelmator.com/photomator/) — Funktionen, ML-Werkzeuge, Technologien, eine Lizenz, Firmenadresse, geprüft am 24. Dezember 2026.",
          "[Photomator im App Store](https://apps.apple.com/de/app/photomator-photo-editor/id1444636541) — Preisstufen, Version 3.4.15 und Versionsverlauf, Kompatibilität, Datenschutzlabel, geprüft am 24. Dezember 2026.",
          "[Photomator-Support: KI-Bearbeitungswerkzeuge](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools) — Liste der ML-Werkzeuge, geprüft am 24. Dezember 2026.",
          "[Photomator-Support: Allgemeine Fragen](https://support.pixelmator.com/faq-photomator/general/general-questions) — Systemanforderungen und iCloud-Synchronisierung, geprüft am 24. Dezember 2026.",
          "[Photomator-Support: App Store und Käufe](https://support.pixelmator.com/faq-photomator/general/app-store-and-purchases) — Abonnement, Lifetime-Lizenz, eine Lizenz für alle Geräte, geprüft am 24. Dezember 2026.",
          "[Photomator-Support: Abonnement verwalten](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) — Zahlungsoptionen und 7-Tage-Testphase, geprüft am 24. Dezember 2026.",
          "[Datenschutzerklärung von Apple](https://www.apple.com/legal/privacy/en-ww/) — die von der Photomator-Seite verlinkte Datenschutzerklärung, geprüft am 24. Dezember 2026.",
          "[Handbuch: Foto öffnen oder importieren](https://support.pixelmator.com/photomator-user-guide/get-started/open-a-photo) — geprüft am 1. Januar 2027.",
          "[Handbuch: Auto Enhance](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/ml-enhance) — geprüft am 1. Januar 2027.",
          "[Handbuch: Super Resolution](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/super-resolution) — geprüft am 1. Januar 2027.",
          "[Handbuch: Fotos im Stapel bearbeiten](https://support.pixelmator.com/photomator-user-guide/batch-editing/batch-edit-photos) — geprüft am 1. Januar 2027.",
          "[FAQ: ML-Funktionen und Filter](https://support.pixelmator.com/faq-photomator/advanced-workflows/using-ml-features-and-filters-effectively-in-photomator) — geprüft am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[ACDSee-Photo-Studio-Ultimate-Rezension](/de/power-local-llm/acdsee-photo-studio-ultimate-review) — ein Foto-Manager und RAW-Editor für Windows mit lokaler und Cloud-KI.",
          "[Excire-Foto-Rezension](/de/power-local-llm/excire-foto-review) — ein Foto-Manager für Windows und Mac mit KI-Suche und Bildauswahl.",
          "[Mylio-Photos-Rezension](/de/power-local-llm/mylio-photos-review) — eine Fotobibliothek für Desktop und Mobilgeräte mit Gesichts- und Texterkennung.",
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
    "title": "Photomator Review: Auto Enhance con 20 M de fotos pro",
    "seoTitle": "Photomator Review: Auto Enhance con 20 M de fotos pro",
    "intro": "Photomator es un editor de fotos para Mac, iPhone, iPad y Apple Vision Pro. Según el fabricante, sus herramientas de aprendizaje automático (Auto Enhance, Super Resolution, Denoise, Smart Deband, selecciones, ML Crop y Match Colors) se basan en tecnologías como Core ML y Apple silicon. Es de código cerrado y se vende en la App Store como suscripción o como licencia de pago único. Este análisis refleja las páginas del fabricante y la ficha de la App Store consultadas el 24 de diciembre de 2026; la versión más reciente indicada, la 3.4.15, es del 27 de agosto de 2026.",
    "metaDescription": "Photomator Review: Auto Enhance de un toque, entrenado con 20 millones de fotos profesionales según el fabricante, Super Resolution y edición por lotes.",
    "twitterDescription": "Photomator Review: Auto Enhance de un toque, entrenado con 20 millones de fotos pro según el fabricante, con ajustes que puedes retocar. Instalación, precios y alternativas.",
    "audience": "Fotógrafos con Mac, iPhone e iPad que quieren saber en qué se basan las herramientas de ML de Photomator según el fabricante, cuánto cuestan los planes y qué preguntas dejan abiertas las páginas del fabricante.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de Photomator",
    "targetKeywords": [
      "análisis photomator",
      "photomator super resolution",
      "photomator aprendizaje automático",
      "photomator precio licencia de por vida",
      "photomator suscripción o licencia",
      "editor de fotos core ml apple silicon"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photomator te da con un toque una primera edición a partir de un modelo de aprendizaje automático entrenado, según la ficha de la App Store, con 20 millones de fotos profesionales, y puedes retocar cada ajuste.** Funciona en Mac, iPhone, iPad y Apple Vision Pro con una sola licencia. La versión más reciente, la 3.4.15, es del 27 de agosto de 2026, hace más de 90 días, así que se aplica un aviso de mantenimiento.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena probar Photomator?",
        "answer": "Auto Enhance mejora la luz y el color con un toque y muestra cada cambio en su ajuste, para que lo conserves, lo retoques o lo desactives. Según el fabricante, el algoritmo aprendió de 20 millones de fotos profesionales.",
        "bullets": [
          "Según el fabricante, una licencia desbloquea Photomator en Mac, iPhone, iPad y Apple Vision Pro.",
          "Super Resolution, Denoise, Smart Deband y máscaras con IA están en la misma app.",
          "Los flujos por lotes editan muchas fotos a la vez.",
          "Código cerrado; suscripción o licencia de por vida de pago único, según la ficha de la App Store.",
          "Última versión 3.4.15, del 27 de agosto de 2026: aviso de mantenimiento activado."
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
        "label": "¿Qué es Photomator?",
        "anchor": "what-is-photomator"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Cómo instalar Photomator",
        "anchor": "how-to-set-up"
      },
      {
        "label": "Herramientas de ML y lo que dice el fabricante",
        "anchor": "ml-tools"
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
            "text": "Photomator es un editor de fotos de pago y código cerrado para dispositivos Apple cuyas herramientas de aprendizaje automático se basan, según el fabricante, en Core ML y Apple silicon, y cuya versión más reciente es del 27 de agosto de 2026."
          },
          {
            "type": "plain-terms",
            "text": "Lo descargas de la App Store, compras una suscripción o una licencia de pago único dentro de la app y editas fotos con herramientas como la mejora automática, la eliminación de ruido, el escalado y la selección de sujetos; el fabricante no dice con sus propias palabras dónde se procesa cada una."
          }
        ],
        "items": [
          "Mantenimiento: la versión más reciente de la App Store, la 3.4.15, es del 27 de agosto de 2026, 119 días antes de este análisis, así que el aviso de mantenimiento está activado.",
          "Fabricante: el pie de la página de Photomator indica Apple Inc., Cupertino, California, como dirección corporativa e incluye un aviso de copyright de Apple Inc.",
          "Alcance: edición y gestión de fotos con herramientas asistidas por ML; no es un asistente de chat ni de modelos de lenguaje.",
          "Plataformas: Mac, iPhone, iPad y Apple Vision Pro; el fabricante no indica versión para Windows ni Android.",
          "Duda abierta: el fabricante nombra las tecnologías que usa la app, pero no dice por herramienta si el procesamiento se hace en el dispositivo."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Aviso de mantenimiento: ninguna actualización desde el 27 de agosto de 2026 (versión 3.4.15 en el historial de versiones de la App Store). Puede que la app ya no se mantenga; comprueba en la ficha de la App Store si hay una versión más reciente antes de depender de ella."
          },
          {
            "type": "note",
            "text": "Este análisis se basa en la página de Photomator, las páginas de soporte del fabricante y las fichas de la App Store, consultadas el 24 de diciembre de 2026. PromptQuorum no ha instalado ni probado Photomator, así que no se evalúan la calidad de edición, la velocidad ni el comportamiento real de red."
          }
        ]
      },
      "overview": {
        "id": "what-is-photomator",
        "title": "¿Qué es Photomator?",
        "content": [
          "**Photomator es un editor y explorador de fotos para Mac, iPhone, iPad y Apple Vision Pro, publicado con el nombre Pixelmator.** La página del fabricante enumera ajustes de color, edición RAW, gestión de fotos, edición por lotes, recorte y una herramienta Repair para eliminar objetos. La ficha de la App Store añade compatibilidad con más de 750 formatos RAW y sincronización de ediciones mediante iCloud Drive.",
          "El fabricante describe estas herramientas de ML: Auto Enhance (un algoritmo de aprendizaje automático entrenado con 20 millones de fotos profesionales, según la ficha de la App Store), Super Resolution, Denoise, Smart Deband, selección de sujeto, cielo y fondo, ML Crop, Match Colors y botones Auto impulsados por aprendizaje automático para el balance de blancos y el tono y la saturación. Pixelmator Pro es un producto distinto y no se trata aquí."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Photomator se descarga de la App Store; la página de compra del fabricante redirige allí y las compras se hacen dentro de la app.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[pixelmator.com/photomator](https://www.pixelmator.com/photomator/)"
          },
          {
            "Opción": "App Store",
            "Cómo conseguirlo": "[Photomator – Photo Editor](https://apps.apple.com/es/app/photomator-photo-editor/id1444636541): según la ficha, descarga gratuita y compras dentro de la app"
          },
          {
            "Opción": "Mensual",
            "Cómo conseguirlo": "8,99 € al mes (App Store de España)"
          },
          {
            "Opción": "Anual",
            "Cómo conseguirlo": "34,99 € al año (App Store de España)"
          },
          {
            "Opción": "De por vida",
            "Cómo conseguirlo": "119,99 € de pago único (App Store de España)"
          },
          {
            "Opción": "Plataformas",
            "Cómo conseguirlo": "Mac, iPhone, iPad, Apple Vision Pro"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[Política de privacidad de Apple](https://www.apple.com/legal/privacy/en-ww/), enlazada desde la página de Photomator"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "Ninguno: software propietario"
          }
        ],
        "note": "Versión analizada: 3.4.15, del 27 de agosto de 2026. Los precios son el nivel estándar de la ficha de la App Store de España del 24 de diciembre de 2026; la ficha muestra otros niveles de precio y los precios varían según el país. La [página de soporte sobre la suscripción](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) del fabricante menciona una prueba gratuita de 7 días. Según el fabricante, una licencia desbloquea Photomator en Mac, iPhone, iPad y Apple Vision Pro, y la suscripción y la licencia de por vida ofrecen funciones idénticas."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El fabricante indica macOS 13 (Ventura) o posterior, iOS y iPadOS 17 o posterior, y visionOS 1.0 o posterior.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Mac",
            "Qué dicen las fuentes": "macOS 13.0 o posterior (App Store); macOS Ventura o posterior (FAQ de soporte)"
          },
          {
            "Elemento": "iPhone",
            "Qué dicen las fuentes": "iOS 17.0 o posterior"
          },
          {
            "Elemento": "iPad",
            "Qué dicen las fuentes": "iPadOS 17.0 o posterior"
          },
          {
            "Elemento": "Apple Vision",
            "Qué dicen las fuentes": "visionOS 1.0 o posterior"
          },
          {
            "Elemento": "Tamaño de descarga",
            "Qué dicen las fuentes": "825.2 MB (App Store, versión 3.4.15)"
          },
          {
            "Elemento": "Otros sistemas",
            "Qué dicen las fuentes": "No figura versión para Windows, Android ni Linux"
          }
        ],
        "note": "Estas cifras proceden de la ficha de la App Store y de la FAQ de soporte del fabricante."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Cómo instalar Photomator",
        "content": [
          "**Photomator se obtiene en la App Store; estos pasos siguen la guía del fabricante.**"
        ],
        "numberedItems": [
          "Descarga Photomator desde la App Store en tu Mac, iPhone, iPad o Apple Vision Pro.",
          "Suscríbete o compra la licencia de por vida dentro de la app; en un segundo dispositivo, elige «Restore Purchase».",
          "Abre Photomator y permite el acceso a tu fototeca, a fotos seleccionadas o a todas.",
          "Elige una foto en el navegador de Fotos o Archivos, también en iCloud Drive, discos externos o tarjetas SD.",
          "Toca Auto Enhance y compara el antes y el después con el botón de comparación.",
          "Retoca los ajustes que quieras y toca Listo; las ediciones se guardan y siguen siendo editables."
        ]
      },
      "aiFeatures": {
        "id": "ml-tools",
        "itemHeadings": true,
        "title": "Herramientas de ML y lo que dice el fabricante",
        "content": [
          "**El fabricante dice que Photomator usa aprendizaje automático y se basa en tecnologías como Core ML y Apple silicon; no dice por herramienta dónde se realiza el procesamiento.** Las herramientas trabajan con imágenes; no se describe ningún asistente de chat ni modelo de lenguaje."
        ],
        "columns": [
          "Herramienta de ML",
          "Lo que dice el fabricante"
        ],
        "rows": [
          {
            "Herramienta de ML": "Auto Enhance",
            "Lo que dice el fabricante": "Algoritmo de ML entrenado con 20 millones de fotos profesionales (App Store)"
          },
          {
            "Herramienta de ML": "Super Resolution",
            "Lo que dice el fabricante": "Aumenta la resolución de las fotos con IA"
          },
          {
            "Herramienta de ML": "Denoise",
            "Lo que dice el fabricante": "Elimina el ruido de cámara y los artefactos de compresión"
          },
          {
            "Herramienta de ML": "Smart Deband",
            "Lo que dice el fabricante": "Elimina el banding de color y aumenta la profundidad de color"
          },
          {
            "Herramienta de ML": "Máscaras con IA",
            "Lo que dice el fabricante": "Selecciona sujeto, cielo o fondo con un toque"
          },
          {
            "Herramienta de ML": "ML Crop",
            "Lo que dice el fabricante": "Sugiere un recorte; funciona con ajustes de proporción"
          },
          {
            "Herramienta de ML": "Match Colors",
            "Lo que dice el fabricante": "Copia el aspecto de una foto en otra"
          },
          {
            "Herramienta de ML": "Balance de blancos auto",
            "Lo que dice el fabricante": "Impulsado por aprendizaje automático, según la página de Photomator"
          },
          {
            "Herramienta de ML": "Repair",
            "Lo que dice el fabricante": "Elimina imperfecciones u objetos; aparece entre las funciones de ML"
          }
        ],
        "note": "Son las descripciones del fabricante en su página y en la ficha de la App Store. Core ML es el framework de Apple para ejecutar modelos de aprendizaje automático dentro de las apps; el fabricante lo cita como tecnología, pero no dice por herramienta si el trabajo se hace en el dispositivo ni qué modelos usa."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Una primera edición rápida.** Aplica Auto Enhance y desactiva el valor ML de un ajuste para fijarlo tú.",
          "**Copias más grandes de fotos pequeñas.** Super Resolution está en el menú Más; en iPhone y iPad amplía 1,5x, 2x o 3x de forma automática.",
          "**Una sesión entera de golpe.** Selecciona muchas fotos, ejecuta un flujo por lotes y guarda o exporta.",
          "**RAW de tu cámara.** El fabricante indica compatibilidad con más de 750 formatos RAW, incluido Apple ProRAW."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Comprar dos veces.** Una licencia cubre tus dispositivos Apple; en uno nuevo usa «Restore Purchase».",
          "**Faltan fotos en el navegador.** Si solo diste acceso a fotos seleccionadas, amplíalo a todas.",
          "**Esperar que amplíe archivos grandes.** Según la guía, en iPhone y iPad las fotos ya grandes se limpian de artefactos y ruido en lugar de ampliarse.",
          "**Aplicar presets antes de corregir el color.** La FAQ del fabricante aconseja corregir primero con ML Enhance y luego estilizar con capas de ajuste."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La etiqueta de privacidad de la App Store para Photomator indica «Datos no vinculados a ti»: las compras y los diagnósticos (datos de fallos y de rendimiento) son las únicas categorías que se muestran.** La ficha enlaza la política de privacidad de Apple y la página de Photomator enlaza la misma política.",
          "Otros flujos de datos en las fuentes: la ficha dice que Photomator admite iCloud Drive para sincronizar ediciones entre Mac, iPhone e iPad, y la FAQ de soporte dice que las fotos guardadas en el sistema de archivos solo se sincronizan entre dispositivos si se sincroniza su carpeta. La política de privacidad de Apple enlazada desde la página no menciona Photomator y no dice cómo se procesan las fotos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante y de la App Store, no resultados de una auditoría. Las páginas del fabricante no dicen si alguna herramienta envía datos de imagen a un servidor ni si la app funciona sin conexión."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Fotógrafos con Mac, iPhone e iPad** que, según el fabricante, quieren un editor con compatibilidad RAW, edición por lotes y herramientas asistidas por ML en todos sus dispositivos Apple con una sola licencia.",
          "**Compradores que prefieren una licencia de pago único** y aceptan el precio de por vida de 119,99 € en la App Store de España; el fabricante dice que la suscripción y la licencia de por vida ofrecen funciones idénticas.",
          "**Usuarios de Fotos de Apple:** según el fabricante, las ediciones hechas en el explorador de fotos se sincronizan con la fototeca de Fotos y pueden sincronizarse mediante iCloud Drive."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "content": [
          "Estas tres herramientas de fotos analizadas son las alternativas más cercanas del directorio; difieren en plataformas y en lo que hacen."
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
            "Diferencia clave": "Gestor y editor RAW para Windows; cuatro herramientas generativas usan la nube de ACDSee, según ACDSee"
          },
          {
            "App": "[Excire Foto](/es/power-local-llm/excire-foto-review)",
            "Plataformas": "Windows, Mac",
            "Precio / licencia": "Pago único / código cerrado",
            "Diferencia clave": "Gestor de fotos con búsqueda y selección con IA, según su fabricante; sin editor"
          },
          {
            "App": "[Mylio Photos](/es/power-local-llm/mylio-photos-review)",
            "Plataformas": "Mac, Windows, iPhone, iPad, Android",
            "Precio / licencia": "Planes de pago / código cerrado",
            "Diferencia clave": "Biblioteca de fotos con SmartTags y reconocimiento de caras y texto, según Mylio"
          }
        ],
        "note": "Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es Photomator un LLM local?",
            "a": "No. Las páginas consultadas describen herramientas de imagen para mejorar, quitar ruido, escalar, seleccionar y recortar fotos, y no mencionan ninguna función de chat ni modelo de lenguaje."
          },
          {
            "q": "¿Las herramientas de ML de Photomator se ejecutan en mi dispositivo?",
            "a": "El fabricante dice que la app se basa en tecnologías como Core ML y Apple silicon y no menciona ninguna función de IA en la nube, pero no dice por herramienta dónde se realiza el procesamiento ni si la app funciona sin conexión. Pregunta al fabricante antes de confiar en ello con imágenes sensibles."
          },
          {
            "q": "¿Cuánto cuesta Photomator?",
            "a": "En la App Store de España, el 24 de diciembre de 2026, los precios estándar eran 8,99 € al mes, 34,99 € al año o 119,99 € una sola vez; la ficha muestra otros niveles de precio y los precios varían según el país. La página de soporte del fabricante dice que la suscripción y la licencia de por vida ofrecen funciones idénticas."
          },
          {
            "q": "¿Funciona en Windows o Android?",
            "a": "No. El fabricante indica solo Mac, iPhone, iPad y Apple Vision Pro."
          },
          {
            "q": "¿Puedo probarlo antes?",
            "a": "La página de soporte del fabricante sobre la suscripción menciona una prueba gratuita de 7 días; las páginas consultadas no detallan qué incluye."
          },
          {
            "q": "¿Sigue recibiendo mantenimiento?",
            "a": "La versión más reciente de la App Store, la 3.4.15, es del 27 de agosto de 2026, más de 90 días antes de este análisis, así que el aviso de mantenimiento está activado. El historial de versiones también enumera la 3.4.14 (9 de abril de 2026) y la 3.4.13 (28 de enero de 2026)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Photomator encaja si quieres arrancar rápido tus ediciones en Mac, iPhone e iPad con una sola licencia: Auto Enhance, entrenado según el fabricante con 20 millones de fotos profesionales, deja cada ajuste abierto, y la edición RAW, la gestión de fotos y los flujos por lotes están en la misma app. Es de código cerrado y se limita a plataformas Apple, y la versión más reciente es del 27 de agosto de 2026: comprueba las actualizaciones en la App Store antes de comprar. Quien necesite código abierto o una plataforma que no sea de Apple puede ver las alternativas de abajo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de Photomator](https://www.pixelmator.com/photomator/) — funciones, herramientas de ML, tecnologías, una licencia, dirección corporativa, consultada el 24 de diciembre de 2026.",
          "[Ficha de Photomator en la App Store](https://apps.apple.com/es/app/photomator-photo-editor/id1444636541) — niveles de precio, versión 3.4.15 e historial de versiones, compatibilidad, etiqueta de privacidad, consultada el 24 de diciembre de 2026.",
          "[Soporte de Photomator: herramientas de edición con IA](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools) — lista de herramientas de ML, consultada el 24 de diciembre de 2026.",
          "[Soporte de Photomator: preguntas generales](https://support.pixelmator.com/faq-photomator/general/general-questions) — requisitos del sistema y sincronización con iCloud, consultada el 24 de diciembre de 2026.",
          "[Soporte de Photomator: App Store y compras](https://support.pixelmator.com/faq-photomator/general/app-store-and-purchases) — suscripción, licencia de por vida, una licencia para todos los dispositivos, consultada el 24 de diciembre de 2026.",
          "[Soporte de Photomator: gestionar la suscripción](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) — opciones de pago y prueba de 7 días, consultada el 24 de diciembre de 2026.",
          "[Política de privacidad de Apple](https://www.apple.com/legal/privacy/en-ww/) — la política de privacidad enlazada desde la página de Photomator, consultada el 24 de diciembre de 2026.",
          "[Guía: abrir o importar una foto](https://support.pixelmator.com/photomator-user-guide/get-started/open-a-photo) — consultado el 1 de enero de 2027.",
          "[Guía: Auto Enhance](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/ml-enhance) — consultado el 1 de enero de 2027.",
          "[Guía: Super Resolution](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/super-resolution) — consultado el 1 de enero de 2027.",
          "[Guía: edición por lotes](https://support.pixelmator.com/photomator-user-guide/batch-editing/batch-edit-photos) — consultado el 1 de enero de 2027.",
          "[FAQ: funciones ML y filtros](https://support.pixelmator.com/faq-photomator/advanced-workflows/using-ml-features-and-filters-effectively-in-photomator) — consultado el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de ACDSee Photo Studio Ultimate](/es/power-local-llm/acdsee-photo-studio-ultimate-review) — gestor de fotos y editor RAW para Windows con IA local y en la nube.",
          "[Análisis de Excire Foto](/es/power-local-llm/excire-foto-review) — gestor de fotos para Windows y Mac con búsqueda y selección con IA.",
          "[Análisis de Mylio Photos](/es/power-local-llm/mylio-photos-review) — biblioteca de fotos para escritorio y móvil con reconocimiento de caras y texto.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Photomator Review : Auto Enhance, 20 M de photos pro",
    "seoTitle": "Photomator Review : Auto Enhance, 20 M de photos pro",
    "intro": "Photomator est un éditeur photo pour Mac, iPhone, iPad et Apple Vision Pro. Selon l’éditeur, ses outils de machine learning (Auto Enhance, Super Resolution, Denoise, Smart Deband, sélections, ML Crop et Match Colors) reposent sur des technologies comme Core ML et Apple silicon. Il est à code fermé et vendu via l’App Store, en abonnement ou en licence unique. Cette review reflète les pages de l’éditeur et la fiche de l’App Store consultées le 24 décembre 2026 ; la version la plus récente indiquée, la 3.4.15, date du 27 août 2026.",
    "metaDescription": "Photomator Review : retouche Auto Enhance en un geste, formée sur 20 millions de photos pro selon l’éditeur, Super Resolution et retouche par lots.",
    "twitterDescription": "Photomator Review : Auto Enhance en un geste, formé sur 20 millions de photos pro selon l’éditeur, avec des réglages modifiables. Installation, prix, alternatives.",
    "audience": "Photographes sur Mac, iPhone et iPad qui veulent savoir sur quoi reposent les outils de ML de Photomator selon l’éditeur, combien coûtent les formules et quelles questions les pages de l’éditeur laissent ouvertes.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test de Photomator",
    "targetKeywords": [
      "test photomator",
      "photomator super resolution",
      "photomator machine learning",
      "photomator prix licence à vie",
      "photomator abonnement ou licence",
      "éditeur photo core ml apple silicon"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photomator propose en un geste une première retouche issue d’un modèle de machine learning formé, selon la fiche App Store, sur 20 millions de photos professionnelles, et chaque réglage reste modifiable.** L’app fonctionne sur Mac, iPhone, iPad et Apple Vision Pro, avec une seule licence pour tous. La version la plus récente, la 3.4.15, date du 27 août 2026, soit plus de 90 jours, donc une alerte de maintenance s’applique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Qu’est-ce qui donne envie d’essayer Photomator ?",
        "answer": "Auto Enhance améliore la lumière et les couleurs en un geste, puis affiche chaque changement dans son réglage : vous le gardez, l’ajustez ou le désactivez. Selon l’éditeur, l’algorithme a appris sur 20 millions de photos professionnelles.",
        "bullets": [
          "Selon l’éditeur, une licence débloque Photomator sur Mac, iPhone, iPad et Apple Vision Pro.",
          "Super Resolution, Denoise, Smart Deband et masques IA sont dans la même app.",
          "Les flux par lots traitent de nombreuses photos à la fois.",
          "Code fermé ; abonnement ou licence à vie en paiement unique, selon la fiche App Store.",
          "Version la plus récente 3.4.15, du 27 août 2026 : alerte de maintenance activée."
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
        "label": "Qu’est-ce que Photomator ?",
        "anchor": "what-is-photomator"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Installer Photomator",
        "anchor": "how-to-set-up"
      },
      {
        "label": "Outils de ML et propos de l’éditeur",
        "anchor": "ml-tools"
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
            "text": "Photomator est un éditeur photo payant et à code fermé pour appareils Apple dont les outils de machine learning reposent, selon l’éditeur, sur Core ML et Apple silicon, et dont la version la plus récente date du 27 août 2026."
          },
          {
            "type": "plain-terms",
            "text": "Vous le téléchargez sur l’App Store, achetez un abonnement ou une licence unique dans l’app et retouchez vos photos avec des outils comme l’amélioration automatique, la réduction du bruit, l’agrandissement et la sélection du sujet ; l’éditeur ne dit pas avec ses propres mots où chacun de ces outils est exécuté."
          }
        ],
        "items": [
          "Maintenance : la version la plus récente de l’App Store, la 3.4.15, date du 27 août 2026, soit 119 jours avant cette review, donc l’alerte de maintenance est activée.",
          "Éditeur : le pied de page de la page Photomator indique Apple Inc., Cupertino, Californie, comme adresse de l’entreprise et porte une mention de copyright d’Apple Inc.",
          "Périmètre : retouche et gestion de photos avec des outils assistés par ML ; ce n’est pas un assistant de chat ni de modèle de langage.",
          "Plateformes : Mac, iPhone, iPad et Apple Vision Pro ; l’éditeur n’indique aucune version Windows ou Android.",
          "Question ouverte : l’éditeur nomme les technologies utilisées, mais pas, outil par outil, si le traitement se fait sur l’appareil."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Alerte de maintenance : aucune mise à jour depuis le 27 août 2026 (version 3.4.15 dans l’historique des versions de l’App Store). L’app n’est peut-être plus maintenue ; vérifiez la fiche de l’App Store pour une version plus récente avant de vous y fier."
          },
          {
            "type": "note",
            "text": "Cette review s’appuie sur la page Photomator, les pages d’assistance de l’éditeur et les fiches de l’App Store, consultées le 24 décembre 2026. PromptQuorum n’a ni installé ni testé Photomator : la qualité de retouche, la vitesse et le comportement réseau réel ne sont pas évalués."
          }
        ]
      },
      "overview": {
        "id": "what-is-photomator",
        "title": "Qu’est-ce que Photomator ?",
        "content": [
          "**Photomator est un éditeur et navigateur de photos pour Mac, iPhone, iPad et Apple Vision Pro, publié sous le nom Pixelmator.** La page de l’éditeur cite des réglages de couleur, la retouche RAW, la gestion de photos, le traitement par lots, le recadrage et un outil Repair pour supprimer des objets. La fiche de l’App Store ajoute la prise en charge de plus de 750 formats RAW et la synchronisation des modifications via iCloud Drive.",
          "L’éditeur décrit ces outils de ML : Auto Enhance (un algorithme de machine learning entraîné sur 20 millions de photos professionnelles, selon la fiche App Store), Super Resolution, Denoise, Smart Deband, sélection du sujet, du ciel et de l’arrière-plan, ML Crop, Match Colors, ainsi que des boutons Auto reposant sur le machine learning pour la balance des blancs et la teinte et saturation. Pixelmator Pro est un produit distinct, non traité ici."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Photomator se télécharge sur l’App Store ; la page d’achat de l’éditeur y redirige et les achats se font dans l’app.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[pixelmator.com/photomator](https://www.pixelmator.com/photomator/)"
          },
          {
            "Option": "App Store",
            "Comment l’obtenir": "[Photomator – Photo Editor](https://apps.apple.com/fr/app/photomator-photo-editor/id1444636541) : selon la fiche, téléchargement gratuit et achats intégrés"
          },
          {
            "Option": "Mensuel",
            "Comment l’obtenir": "8,99 € par mois (App Store France)"
          },
          {
            "Option": "Annuel",
            "Comment l’obtenir": "34,99 € par an (App Store France)"
          },
          {
            "Option": "À vie",
            "Comment l’obtenir": "119,99 € en paiement unique (App Store France)"
          },
          {
            "Option": "Plateformes",
            "Comment l’obtenir": "Mac, iPhone, iPad, Apple Vision Pro"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité d’Apple](https://www.apple.com/legal/privacy/en-ww/), liée depuis la page Photomator"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "Aucun : logiciel propriétaire"
          }
        ],
        "note": "Version testée : 3.4.15, datée du 27 août 2026. Les prix sont le palier standard de la fiche App Store France du 24 décembre 2026 ; la fiche montre d’autres paliers et les prix varient selon le pays. La [page d’assistance sur l’abonnement](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) de l’éditeur mentionne un essai gratuit de 7 jours. Selon l’éditeur, une licence débloque Photomator sur Mac, iPhone, iPad et Apple Vision Pro, et l’abonnement et la licence à vie offrent des fonctions identiques."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**L’éditeur indique macOS 13 (Ventura) ou ultérieur, iOS et iPadOS 17 ou ultérieur, et visionOS 1.0 ou ultérieur.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Mac",
            "Ce que disent les sources": "macOS 13.0 ou ultérieur (App Store) ; macOS Ventura ou ultérieur (FAQ d’assistance)"
          },
          {
            "Élément": "iPhone",
            "Ce que disent les sources": "iOS 17.0 ou ultérieur"
          },
          {
            "Élément": "iPad",
            "Ce que disent les sources": "iPadOS 17.0 ou ultérieur"
          },
          {
            "Élément": "Apple Vision",
            "Ce que disent les sources": "visionOS 1.0 ou ultérieur"
          },
          {
            "Élément": "Taille du téléchargement",
            "Ce que disent les sources": "825.2 MB (App Store, version 3.4.15)"
          },
          {
            "Élément": "Autres systèmes",
            "Ce que disent les sources": "Aucune version Windows, Android ou Linux indiquée"
          }
        ],
        "note": "Ces chiffres proviennent de la fiche de l’App Store et de la FAQ d’assistance de l’éditeur."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Installer Photomator",
        "content": [
          "**Photomator s’obtient sur l’App Store ; ces étapes suivent le guide de l’éditeur.**"
        ],
        "numberedItems": [
          "Téléchargez Photomator sur l’App Store de votre Mac, iPhone, iPad ou Apple Vision Pro.",
          "Abonnez-vous ou achetez la licence à vie dans l’app ; sur un second appareil, choisissez « Restore Purchase ».",
          "Ouvrez Photomator et autorisez l’accès à votre photothèque, pour une sélection ou toutes les photos.",
          "Choisissez une photo dans le navigateur Photos ou Fichiers, y compris sur iCloud Drive, disque externe ou carte SD.",
          "Touchez Auto Enhance, puis comparez avant et après avec le bouton de comparaison.",
          "Ajustez les réglages voulus puis validez avec le bouton de fin ; les retouches sont enregistrées et restent modifiables."
        ]
      },
      "aiFeatures": {
        "id": "ml-tools",
        "itemHeadings": true,
        "title": "Outils de ML et propos de l’éditeur",
        "content": [
          "**L’éditeur indique que Photomator utilise le machine learning et repose sur des technologies comme Core ML et Apple silicon ; il ne dit pas, outil par outil, où le traitement a lieu.** Les outils travaillent sur des images ; aucun assistant de chat ni modèle de langage n’est décrit."
        ],
        "columns": [
          "Outil de ML",
          "Ce que dit l’éditeur"
        ],
        "rows": [
          {
            "Outil de ML": "Auto Enhance",
            "Ce que dit l’éditeur": "Algorithme de ML entraîné sur 20 millions de photos pro (App Store)"
          },
          {
            "Outil de ML": "Super Resolution",
            "Ce que dit l’éditeur": "Augmente la résolution des photos grâce à l’IA"
          },
          {
            "Outil de ML": "Denoise",
            "Ce que dit l’éditeur": "Supprime le bruit de l’appareil et les artefacts de compression"
          },
          {
            "Outil de ML": "Smart Deband",
            "Ce que dit l’éditeur": "Supprime le banding des couleurs, augmente la profondeur de couleur"
          },
          {
            "Outil de ML": "Masques IA",
            "Ce que dit l’éditeur": "Sélectionne le sujet, le ciel ou l’arrière-plan d’une touche"
          },
          {
            "Outil de ML": "ML Crop",
            "Ce que dit l’éditeur": "Suggère un recadrage ; compatible avec les ratios prédéfinis"
          },
          {
            "Outil de ML": "Match Colors",
            "Ce que dit l’éditeur": "Copie le rendu d’une photo sur une autre"
          },
          {
            "Outil de ML": "Balance des blancs auto",
            "Ce que dit l’éditeur": "Reposant sur le machine learning, selon la page Photomator"
          },
          {
            "Outil de ML": "Repair",
            "Ce que dit l’éditeur": "Supprime défauts ou objets entiers ; cité parmi les fonctions ML"
          }
        ],
        "note": "Ce sont les descriptions de l’éditeur sur sa page et dans la fiche de l’App Store. Core ML est le framework d’Apple pour exécuter des modèles de machine learning dans les apps ; l’éditeur le cite comme technologie, mais ne dit pas, outil par outil, si le travail se fait sur l’appareil ni quels modèles sont utilisés."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Une première retouche rapide.** Appliquez Auto Enhance, puis désactivez la valeur ML d’un réglage pour le régler vous-même.",
          "**Des tirages plus grands à partir de petites photos.** Super Resolution se trouve dans le menu Plus ; sur iPhone et iPad, l’agrandissement 1,5x, 2x ou 3x est choisi automatiquement.",
          "**Toute une séance d’un coup.** Sélectionnez de nombreuses photos, lancez un flux par lots, puis enregistrez ou exportez.",
          "**Le RAW de votre appareil.** L’éditeur indique plus de 750 formats RAW pris en charge, dont Apple ProRAW."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Acheter deux fois.** Une licence couvre vos appareils Apple ; sur un nouveau, utilisez « Restore Purchase ».",
          "**Des photos absentes du navigateur.** Si vous n’avez autorisé qu’une sélection, élargissez l’accès à toutes les photos.",
          "**Attendre un agrandissement de gros fichiers.** Selon le guide, sur iPhone et iPad les photos déjà grandes sont nettoyées des artefacts et du bruit au lieu d’être agrandies.",
          "**Empiler des préréglages avant de corriger les couleurs.** La FAQ conseille de corriger d’abord avec ML Enhance, puis d’étalonner avec des calques de réglage."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L’étiquette de confidentialité de l’App Store pour Photomator indique « Données non liées à vous » : les achats et les diagnostics (données de plantage et de performance) sont les seules catégories affichées.** La fiche lie la politique de confidentialité d’Apple, et la page Photomator lie la même politique.",
          "Autres flux de données dans les sources : la fiche indique que Photomator prend en charge iCloud Drive pour synchroniser les modifications entre Mac, iPhone et iPad, et la FAQ d’assistance précise que les photos stockées dans le système de fichiers ne sont synchronisées entre appareils que si leur dossier l’est. La politique de confidentialité d’Apple liée depuis la page ne mentionne pas Photomator et ne dit pas comment les photos sont traitées."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur et de l’App Store, pas des résultats d’audit. Les pages de l’éditeur ne disent pas si un outil envoie des données d’image à un serveur, ni si l’app fonctionne hors ligne."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Photographes sur Mac, iPhone et iPad** qui veulent, selon l’éditeur, un éditeur avec prise en charge du RAW, traitement par lots et outils assistés par ML sur tous leurs appareils Apple avec une seule licence.",
          "**Acheteurs qui préfèrent une licence unique** et acceptent le prix à vie de 119,99 € sur l’App Store France ; l’éditeur indique que l’abonnement et la licence à vie offrent des fonctions identiques.",
          "**Utilisateurs de Photos d’Apple :** selon l’éditeur, les modifications faites dans le navigateur de photos sont synchronisées avec la photothèque Photos et peuvent l’être via iCloud Drive."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "content": [
          "Ces trois outils photo testés sont les alternatives les plus proches de l’annuaire ; ils diffèrent par les plateformes et par ce qu’ils font."
        ],
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[ACDSee Photo Studio Ultimate](/fr/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plateformes": "Windows",
            "Prix / licence": "Licence perpétuelle / code fermé",
            "Différence clé": "Gestionnaire et éditeur RAW Windows ; quatre outils génératifs passent par le cloud d’ACDSee, selon ACDSee"
          },
          {
            "App": "[Excire Foto](/fr/power-local-llm/excire-foto-review)",
            "Plateformes": "Windows, Mac",
            "Prix / licence": "Achat unique / code fermé",
            "Différence clé": "Gestionnaire de photos avec recherche et tri par IA, selon son éditeur ; pas d’éditeur"
          },
          {
            "App": "[Mylio Photos](/fr/power-local-llm/mylio-photos-review)",
            "Plateformes": "Mac, Windows, iPhone, iPad, Android",
            "Prix / licence": "Offres payantes / code fermé",
            "Différence clé": "Photothèque avec SmartTags, reconnaissance des visages et du texte, selon Mylio"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes actuels de chaque app sur sa propre page."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Photomator est-il un LLM local ?",
            "a": "Non. Les pages consultées décrivent des outils d’image pour améliorer, débruiter, agrandir, sélectionner et recadrer des photos, et ne citent ni fonction de chat ni modèle de langage."
          },
          {
            "q": "Les outils de ML de Photomator s’exécutent-ils sur mon appareil ?",
            "a": "L’éditeur indique que l’app repose sur des technologies comme Core ML et Apple silicon et ne cite aucune fonction d’IA dans le cloud, mais il ne dit pas, outil par outil, où le traitement a lieu ni si l’app fonctionne hors ligne. Demandez à l’éditeur avant de vous y fier pour des images sensibles."
          },
          {
            "q": "Combien coûte Photomator ?",
            "a": "Sur l’App Store France, le 24 décembre 2026, les prix standard étaient de 8,99 € par mois, 34,99 € par an ou 119,99 € une seule fois ; la fiche montre d’autres paliers et les prix varient selon le pays. La page d’assistance de l’éditeur indique que l’abonnement et la licence à vie offrent des fonctions identiques."
          },
          {
            "q": "Fonctionne-t-il sous Windows ou Android ?",
            "a": "Non. L’éditeur n’indique que Mac, iPhone, iPad et Apple Vision Pro."
          },
          {
            "q": "Puis-je l’essayer d’abord ?",
            "a": "La page d’assistance de l’éditeur sur l’abonnement mentionne un essai gratuit de 7 jours ; les pages consultées ne précisent pas ce qu’il inclut."
          },
          {
            "q": "Est-il toujours maintenu ?",
            "a": "La version la plus récente de l’App Store, la 3.4.15, date du 27 août 2026, soit plus de 90 jours avant cette review, donc l’alerte de maintenance est activée. L’historique des versions cite aussi la 3.4.14 (9 avril 2026) et la 3.4.13 (28 janvier 2026)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Photomator convient si vous voulez démarrer vite vos retouches sur Mac, iPhone et iPad avec une seule licence : Auto Enhance, formé selon l’éditeur sur 20 millions de photos professionnelles, laisse chaque réglage ouvert, et la retouche RAW, la gestion de photos et les flux par lots sont dans la même app. Il est à code fermé et limité aux plateformes Apple, et la version la plus récente date du 27 août 2026 : vérifiez les mises à jour sur l’App Store avant d’acheter. Qui a besoin d’open source ou d’une plateforme non Apple consultera les alternatives ci-dessous."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page Photomator](https://www.pixelmator.com/photomator/) — fonctions, outils de ML, technologies, une licence, adresse de l’entreprise, consultée le 24 décembre 2026.",
          "[Fiche Photomator sur l’App Store](https://apps.apple.com/fr/app/photomator-photo-editor/id1444636541) — paliers de prix, version 3.4.15 et historique, compatibilité, étiquette de confidentialité, consultée le 24 décembre 2026.",
          "[Assistance Photomator : outils d’édition IA](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools) — liste des outils de ML, consultée le 24 décembre 2026.",
          "[Assistance Photomator : questions générales](https://support.pixelmator.com/faq-photomator/general/general-questions) — configuration requise et synchronisation iCloud, consultée le 24 décembre 2026.",
          "[Assistance Photomator : App Store et achats](https://support.pixelmator.com/faq-photomator/general/app-store-and-purchases) — abonnement, licence à vie, une licence pour tous les appareils, consultée le 24 décembre 2026.",
          "[Assistance Photomator : gérer l’abonnement](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) — options de paiement et essai de 7 jours, consultée le 24 décembre 2026.",
          "[Politique de confidentialité d’Apple](https://www.apple.com/legal/privacy/en-ww/) — la politique liée depuis la page Photomator, consultée le 24 décembre 2026.",
          "[Guide : ouvrir ou importer une photo](https://support.pixelmator.com/photomator-user-guide/get-started/open-a-photo) — consulté le 1er janvier 2027.",
          "[Guide : Auto Enhance](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/ml-enhance) — consulté le 1er janvier 2027.",
          "[Guide : Super Resolution](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/super-resolution) — consulté le 1er janvier 2027.",
          "[Guide : retouche par lots](https://support.pixelmator.com/photomator-user-guide/batch-editing/batch-edit-photos) — consulté le 1er janvier 2027.",
          "[FAQ : fonctions ML et filtres](https://support.pixelmator.com/faq-photomator/advanced-workflows/using-ml-features-and-filters-effectively-in-photomator) — consulté le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[ACDSee Photo Studio Ultimate Review](/fr/power-local-llm/acdsee-photo-studio-ultimate-review) — gestionnaire de photos et éditeur RAW pour Windows avec IA locale et cloud.",
          "[Excire Foto Review](/fr/power-local-llm/excire-foto-review) — gestionnaire de photos pour Windows et Mac avec recherche et tri par IA.",
          "[Mylio Photos Review](/fr/power-local-llm/mylio-photos-review) — photothèque pour ordinateur et mobile avec reconnaissance des visages et du texte.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Photomatorレビュー：プロ写真2000万枚学習の自動補正",
    "seoTitle": "Photomatorレビュー：プロ写真2000万枚学習の自動補正",
    "intro": "Photomatorは、Mac、iPhone、iPad、Apple Vision Pro向けの写真編集アプリです。メーカーによると、機械学習ツール（Auto Enhance、Super Resolution、Denoise、Smart Deband、選択ツール、ML Crop、Match Colors）はCore MLやApple siliconなどの技術を基盤としています。ソースコードは非公開で、App Storeでサブスクリプションまたは買い切りライセンスとして販売されています。このレビューは2026年12月24日に確認したメーカーのページとApp Storeの掲載内容に基づいており、掲載されている最新バージョン3.4.15は2026年8月27日付です。",
    "metaDescription": "Photomatorレビュー：メーカーによると2000万枚のプロ写真で学習したワンタップ自動補正に加え、超解像と一括編集をMac・iPhone・iPadで使えます。",
    "twitterDescription": "Photomatorレビュー：2000万枚のプロ写真で学習したというワンタップ自動補正。各調整は後から微調整できます。導入手順、料金、代替アプリを紹介。",
    "audience": "メーカーの説明でPhotomatorのMLツールが何を基盤としているか、プランの価格、メーカーのページで不明な点を知りたいMac・iPhone・iPadユーザーの写真愛好家。",
    "readTime": "7分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Photomatorレビュー",
    "targetKeywords": [
      "photomator レビュー",
      "photomator super resolution",
      "photomator 機械学習",
      "photomator 買い切り 価格",
      "photomator サブスクか買い切りか",
      "写真編集 core ml apple silicon"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photomatorは、App Storeの掲載内容によると2000万枚のプロ写真で学習した機械学習モデルがワンタップで下地の補正を作り、各調整はすべて後から微調整できます。** Mac、iPhone、iPad、Apple Vision Proに対応し、1つのライセンスで全デバイスを使えます。最新バージョン3.4.15は2026年8月27日付で90日以上前のため、メンテナンス警告が出ています。",
    "quickAnswerTop": {
      "ja": {
        "question": "Photomatorを試す価値はどこにありますか。",
        "answer": "Auto Enhanceはワンタップで光と色を整え、変更内容が各調整項目に表示されるので、そのまま残す、微調整する、オフにするを選べます。メーカーによると、このアルゴリズムは2000万枚のプロ写真から学習しています。",
        "bullets": [
          "メーカーによると、1つのライセンスでMac、iPhone、iPad、Apple Vision Pro上のPhotomatorが使えます。",
          "Super Resolution、Denoise、Smart Deband、AIマスクも同じアプリにあります。",
          "一括ワークフローで多数の写真をまとめて編集できます。",
          "クローズドソース。サブスクリプションか買い切りライセンス（App Storeの掲載内容による）。",
          "最新バージョン3.4.15は2026年8月27日付：メンテナンス警告あり。"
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
        "label": "Photomatorとは",
        "anchor": "what-is-photomator"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作条件",
        "anchor": "requirements"
      },
      {
        "label": "Photomatorの導入手順",
        "anchor": "how-to-set-up"
      },
      {
        "label": "MLツールとメーカーの説明",
        "anchor": "ml-tools"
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
        "label": "向いている人",
        "anchor": "who-should-use"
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
            "text": "Photomatorは、有料でクローズドソースのApple向け写真編集アプリで、機械学習ツールはメーカーによるとCore MLとApple siliconを基盤とし、最新バージョンは2026年8月27日付です。"
          },
          {
            "type": "plain-terms",
            "text": "App Storeからダウンロードし、アプリ内でサブスクリプションまたは買い切りライセンスを購入して、自動補正、ノイズ除去、拡大、被写体選択などのツールで写真を編集します。各ツールがどこで処理されるかは、メーカー自身の言葉では説明されていません。"
          }
        ],
        "items": [
          "メンテナンス：App Storeの最新バージョン3.4.15は2026年8月27日付で、このレビューの119日前のため、メンテナンス警告を表示しています。",
          "メーカー：Photomatorのページのフッターには、会社所在地としてApple Inc.（米国カリフォルニア州クパチーノ）が記載され、Apple Inc.の著作権表示があります。",
          "対象範囲：MLを活用したツールによる写真編集と写真管理。チャットや言語モデルのアシスタントではありません。",
          "対応プラットフォーム：Mac、iPhone、iPad、Apple Vision Pro。メーカーはWindows版やAndroid版を挙げていません。",
          "未確認事項：メーカーは使用技術を挙げていますが、ツールごとにデバイス上で処理されるかは述べていません。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "メンテナンス警告：2026年8月27日以降、更新がありません（App Storeのバージョン履歴の3.4.15）。メンテナンスされていない可能性があります。利用前にApp Storeの掲載ページで新しいバージョンがないか確認してください。"
          },
          {
            "type": "note",
            "text": "このレビューは、2026年12月24日に確認したPhotomatorのページ、メーカーのサポートページ、App Storeの掲載内容に基づいています。PromptQuorumはPhotomatorをインストールも試用もしていないため、編集品質、速度、実際のネットワーク動作は評価していません。"
          }
        ]
      },
      "overview": {
        "id": "what-is-photomator",
        "title": "Photomatorとは",
        "content": [
          "**Photomatorは、Mac、iPhone、iPad、Apple Vision Pro向けの写真編集・写真ブラウザアプリで、Pixelmatorの名称で公開されています。**メーカーのページには、色調整、RAW編集、写真管理、バッチ編集、切り抜き、オブジェクトを消すRepairツールが挙げられています。App Storeの掲載内容には、750種類以上のRAW形式への対応と、iCloud Driveによる編集内容の同期も記載されています。",
          "メーカーが説明するMLツールは次のとおりです。Auto Enhance（App Storeの説明では、2,000万枚のプロ写真で学習した機械学習アルゴリズム）、Super Resolution、Denoise、Smart Deband、被写体・空・背景の選択、ML Crop、Match Colors、ホワイトバランスと色相・彩度の機械学習ベースのAutoボタン。Pixelmator Proは別製品のため、ここでは扱いません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**PhotomatorはApp Storeからダウンロードします。メーカーの購入ページはApp Storeにリダイレクトされ、購入はアプリ内で行います。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[pixelmator.com/photomator](https://www.pixelmator.com/photomator/)"
          },
          {
            "項目": "App Store",
            "入手方法": "[Photomator – Photo Editor](https://apps.apple.com/jp/app/photomator-photo-editor/id1444636541)：掲載上は無料ダウンロード、アプリ内課金"
          },
          {
            "項目": "月額",
            "入手方法": "月額1,200円（日本のApp Store）"
          },
          {
            "項目": "年額",
            "入手方法": "年額4,500円（日本のApp Store）"
          },
          {
            "項目": "ライフタイム",
            "入手方法": "20,000円・買い切り（日本のApp Store）"
          },
          {
            "項目": "対応機器",
            "入手方法": "Mac、iPhone、iPad、Apple Vision Pro"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[Appleのプライバシーポリシー](https://www.apple.com/legal/privacy/en-ww/)（Photomatorのページからリンク）"
          },
          {
            "項目": "ソースコード",
            "入手方法": "なし：プロプライエタリソフトウェア"
          }
        ],
        "note": "確認したバージョン：3.4.15（2026年8月27日付）。価格は2026年12月24日時点の日本のApp Storeの掲載内容にある標準プランで、掲載には他の価格帯も表示されており、価格は国によって異なります。メーカーの[サブスクリプションに関するサポートページ](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription)には7日間の無料トライアルへの言及があります。メーカーによると、1つのライセンスでMac、iPhone、iPad、Apple Vision Pro上のPhotomatorが使え、サブスクリプションとライフタイムライセンスの機能は同一です。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作条件",
        "content": [
          "**メーカーはmacOS 13（Ventura）以降、iOS・iPadOS 17以降、visionOS 1.0以降を挙げています。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "Mac",
            "出典の記載": "macOS 13.0以降（App Store）、macOS Ventura以降（サポートFAQ）"
          },
          {
            "項目": "iPhone",
            "出典の記載": "iOS 17.0以降"
          },
          {
            "項目": "iPad",
            "出典の記載": "iPadOS 17.0以降"
          },
          {
            "項目": "Apple Vision",
            "出典の記載": "visionOS 1.0以降"
          },
          {
            "項目": "ダウンロードサイズ",
            "出典の記載": "825.2 MB（App Store、バージョン3.4.15）"
          },
          {
            "項目": "その他のOS",
            "出典の記載": "Windows版、Android版、Linux版の記載なし"
          }
        ],
        "note": "これらの数値はApp Storeの掲載内容とメーカーのサポートFAQによるものです。"
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Photomatorの導入手順",
        "content": [
          "**PhotomatorはApp Storeから入手します。手順はメーカーのユーザーガイドに沿っています。**"
        ],
        "numberedItems": [
          "Mac、iPhone、iPad、Apple Vision ProのApp StoreからPhotomatorをダウンロードします。",
          "アプリ内でサブスクリプションに登録するか、ライフタイムライセンスを購入します。2台目では「Restore Purchase」を選びます。",
          "Photomatorを開き、写真ライブラリへのアクセスを許可します（選択した写真のみ、またはすべて）。",
          "写真ブラウザかファイルブラウザで写真を選びます。iCloud Drive、外付けドライブ、SDカードも使えます。",
          "Auto Enhanceをタップし、比較ボタンで補正前後を確認します。",
          "必要な項目を微調整して「完了」をタップします。編集は保存され、後から変更できます。"
        ]
      },
      "aiFeatures": {
        "id": "ml-tools",
        "itemHeadings": true,
        "title": "MLツールとメーカーの説明",
        "content": [
          "**メーカーは、Photomatorが機械学習を使い、Core MLやApple siliconなどの技術を基盤としていると説明していますが、ツールごとにどこで処理されるかは述べていません。**ツールはいずれも画像を扱うもので、チャットアシスタントや言語モデルの記載はありません。"
        ],
        "columns": [
          "MLツール",
          "メーカーの説明"
        ],
        "rows": [
          {
            "MLツール": "Auto Enhance",
            "メーカーの説明": "2,000万枚のプロ写真で学習したMLアルゴリズム（App Store）"
          },
          {
            "MLツール": "Super Resolution",
            "メーカーの説明": "AIで写真の解像度を上げる"
          },
          {
            "MLツール": "Denoise",
            "メーカーの説明": "カメラノイズと圧縮アーティファクトを除去"
          },
          {
            "MLツール": "Smart Deband",
            "メーカーの説明": "色のバンディングを除去し、色深度を高める"
          },
          {
            "MLツール": "AIマスク",
            "メーカーの説明": "被写体・空・背景をタップで選択"
          },
          {
            "MLツール": "ML Crop",
            "メーカーの説明": "切り抜きを提案。縦横比プリセットと併用可"
          },
          {
            "MLツール": "Match Colors",
            "メーカーの説明": "1枚の写真の雰囲気を別の写真に適用"
          },
          {
            "MLツール": "自動ホワイトバランス",
            "メーカーの説明": "機械学習ベース（Photomatorのページによる）"
          },
          {
            "MLツール": "Repair",
            "メーカーの説明": "不要な部分や物体を消去。ML機能として掲載"
          }
        ],
        "note": "これはメーカーのページとApp Storeの掲載内容にある説明です。Core MLは、アプリ内で機械学習モデルを実行するためのAppleのフレームワークです。メーカーはこれを使用技術として挙げていますが、ツールごとにデバイス上で処理されるか、どのモデルを使うかは述べていません。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**素早い下地作り。** Auto Enhanceを適用し、自分で決めたい項目はMLの値をオフにします。",
          "**小さな写真を大きく。** Super Resolutionは「その他」メニューにあり、iPhoneとiPadでは1.5倍、2倍、3倍が自動で選ばれます。",
          "**撮影分をまとめて処理。** 複数の写真を選び、一括ワークフローを実行して保存または書き出します。",
          "**カメラのRAW。** メーカーはApple ProRAWを含む750以上のRAW形式への対応を挙げています。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**二重購入。** ライセンス1つでお手持ちのApple製デバイスに対応します。新しい端末では「Restore Purchase」を使います。",
          "**写真が表示されない。** 選択した写真だけを許可した場合は、すべての写真へのアクセスに広げます。",
          "**大きな画像の拡大を期待する。** ガイドによると、iPhoneとiPadではもともと大きい写真は拡大せず、アーティファクトやノイズの除去を行います。",
          "**色補正の前にプリセットを重ねる。** メーカーのFAQは、先にML Enhanceで補正し、その後に調整レイヤーで色作りをするよう勧めています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**PhotomatorのApp Storeのプライバシー表示は「ユーザに関連付けられないデータ」として、購入情報と診断情報（クラッシュデータとパフォーマンスデータ）のみを挙げています。**掲載ページにはAppleのプライバシーポリシーがリンクされ、Photomatorのページも同じポリシーにリンクしています。",
          "出典にあるその他のデータの流れ：掲載内容には、Mac、iPhone、iPad間で編集内容を同期するiCloud Driveへの対応が記載されています。サポートFAQには、ファイルシステム上の写真は、そのフォルダが同期されている場合にのみデバイス間で同期されると書かれています。ページからリンクされているAppleのプライバシーポリシーはPhotomatorに触れておらず、写真の処理方法も説明していません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはメーカーとApp Storeの表明であり、監査結果ではありません。メーカーのページには、いずれかのツールが画像データをサーバーに送るかどうかも、アプリがオフラインで動作するかも記載がありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Mac、iPhone、iPadを使う写真愛好家**で、メーカーによれば、RAW対応、バッチ編集、ML搭載ツールを備えたエディタを、1つのライセンスですべてのApple製デバイスで使いたい人。",
          "**買い切りライセンスを好む人**で、日本のApp Storeでのライフタイム価格20,000円を受け入れられる人。メーカーによると、サブスクリプションとライフタイムの機能は同一です。",
          "**Appleの「写真」アプリのユーザー：**メーカーによると、フォトブラウザでの編集は「写真」ライブラリと同期され、iCloud Drive経由でも同期できます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "content": [
          "このレビュー済みの3つの写真ツールは、ディレクトリ内で最も近い代替です。対応プラットフォームと機能が異なります。"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[ACDSee Photo Studio Ultimate](/ja/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "対応OS": "Windows",
            "価格／ライセンス": "永続ライセンス／クローズドソース",
            "主な違い": "Windows向け管理・RAW編集。生成AI4機能はACDSeeのクラウドを使用（ACDSeeによる）"
          },
          {
            "アプリ": "[Excire Foto](/ja/power-local-llm/excire-foto-review)",
            "対応OS": "Windows、Mac",
            "価格／ライセンス": "買い切り／クローズドソース",
            "主な違い": "AI検索とセレクト機能を持つ写真管理（メーカーによる）。編集機能なし"
          },
          {
            "アプリ": "[Mylio Photos](/ja/power-local-llm/mylio-photos-review)",
            "対応OS": "Mac、Windows、iPhone、iPad、Android",
            "価格／ライセンス": "有料プラン／クローズドソース",
            "主な違い": "SmartTagsと顔・文字認識を備えた写真ライブラリ（Mylioによる）"
          }
        ],
        "note": "各アプリの最新の価格、ライセンス、対応プラットフォームは、それぞれのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "PhotomatorはローカルのLLMですか。",
            "a": "いいえ。確認したページには、写真の補正、ノイズ除去、拡大、選択、切り抜きの画像ツールが説明されており、チャット機能や言語モデルの記載はありません。"
          },
          {
            "q": "PhotomatorのMLツールは自分のデバイス上で動きますか。",
            "a": "メーカーは、アプリがCore MLやApple siliconなどの技術を基盤とすると説明し、クラウド上のAI機能は挙げていませんが、ツールごとにどこで処理されるか、オフラインで動作するかは述べていません。機密性の高い画像で頼る前に、メーカーに確認してください。"
          },
          {
            "q": "Photomatorの価格はいくらですか。",
            "a": "2026年12月24日時点の日本のApp Storeでは、標準価格は月額1,200円、年額4,500円、買い切り20,000円でした。掲載には他の価格帯も表示され、価格は国によって異なります。メーカーのサポートページによると、サブスクリプションとライフタイムライセンスの機能は同一です。"
          },
          {
            "q": "WindowsやAndroidでも使えますか。",
            "a": "いいえ。メーカーが挙げているのはMac、iPhone、iPad、Apple Vision Proのみです。"
          },
          {
            "q": "先に試せますか。",
            "a": "メーカーのサブスクリプションのサポートページには7日間の無料トライアルへの言及がありますが、トライアルの内容は確認したページに記載がありません。"
          },
          {
            "q": "まだメンテナンスされていますか。",
            "a": "App Storeの最新バージョン3.4.15は2026年8月27日付で、このレビューの90日以上前のため、メンテナンス警告を表示しています。バージョン履歴には3.4.14（2026年4月9日）と3.4.13（2026年1月28日）もあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Mac、iPhone、iPadで1つのライセンスのまま素早く編集を始めたい人に向いています。メーカーによると2000万枚のプロ写真で学習したAuto Enhanceは、すべての調整を後から変えられ、RAW編集、写真管理、一括ワークフローも同じアプリにあります。クローズドソースでApple製プラットフォームに限られ、最新バージョンは2026年8月27日付のため、購入前にApp Storeで更新を確認してください。オープンソースやApple以外のプラットフォームが必要な人は、下の代替アプリをご覧ください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Photomatorのページ](https://www.pixelmator.com/photomator/) — 機能、MLツール、使用技術、1つのライセンス、会社所在地。2026年12月24日確認。",
          "[App StoreのPhotomator](https://apps.apple.com/jp/app/photomator-photo-editor/id1444636541) — 価格帯、バージョン3.4.15とバージョン履歴、対応機器、プライバシー表示。2026年12月24日確認。",
          "[Photomatorサポート：AI編集ツール](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools) — MLツールの一覧。2026年12月24日確認。",
          "[Photomatorサポート：一般的な質問](https://support.pixelmator.com/faq-photomator/general/general-questions) — システム要件とiCloud同期。2026年12月24日確認。",
          "[Photomatorサポート：App Storeと購入](https://support.pixelmator.com/faq-photomator/general/app-store-and-purchases) — サブスクリプション、ライフタイムライセンス、全デバイス共通の1ライセンス。2026年12月24日確認。",
          "[Photomatorサポート：サブスクリプションの管理](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) — 支払いオプションと7日間のトライアル。2026年12月24日確認。",
          "[Appleのプライバシーポリシー](https://www.apple.com/legal/privacy/en-ww/) — Photomatorのページからリンクされているポリシー。2026年12月24日確認。",
          "[ガイド：写真を開く・読み込む](https://support.pixelmator.com/photomator-user-guide/get-started/open-a-photo) — 2027年1月1日に確認。",
          "[ガイド：Auto Enhance](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/ml-enhance) — 2027年1月1日に確認。",
          "[ガイド：Super Resolution](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/super-resolution) — 2027年1月1日に確認。",
          "[ガイド：一括編集](https://support.pixelmator.com/photomator-user-guide/batch-editing/batch-edit-photos) — 2027年1月1日に確認。",
          "[FAQ：ML機能とフィルタ](https://support.pixelmator.com/faq-photomator/advanced-workflows/using-ml-features-and-filters-effectively-in-photomator) — 2027年1月1日に確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ACDSee Photo Studio Ultimateレビュー](/ja/power-local-llm/acdsee-photo-studio-ultimate-review) — ローカルAIとクラウドAIを備えたWindows向け写真管理・RAW編集ソフト。",
          "[Excire Fotoレビュー](/ja/power-local-llm/excire-foto-review) — AI検索とセレクト機能を持つWindows・Mac向け写真管理ソフト。",
          "[Mylio Photosレビュー](/ja/power-local-llm/mylio-photos-review) — 顔・文字認識を備えた、デスクトップとモバイル向けの写真ライブラリ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "Photomator Review: Auto Enhance com 20 mi de fotos pro",
    "seoTitle": "Photomator Review: Auto Enhance com 20 mi de fotos pro",
    "intro": "O Photomator é um editor de fotos para Mac, iPhone, iPad e Apple Vision Pro. Segundo o fabricante, suas ferramentas de aprendizado de máquina (Auto Enhance, Super Resolution, Denoise, Smart Deband, seleções, ML Crop e Match Colors) usam tecnologias como Core ML e Apple silicon. É de código fechado e vendido pela App Store como assinatura ou licença única. Esta análise reflete as páginas do fabricante e a página da App Store consultadas em 24 de dezembro de 2026; a versão mais recente listada, a 3.4.15, é de 27 de agosto de 2026.",
    "metaDescription": "Photomator Review: Auto Enhance em um toque, treinado com 20 milhões de fotos profissionais segundo o fabricante, Super Resolution e edição em lote.",
    "twitterDescription": "Photomator Review: Auto Enhance em um toque, treinado com 20 milhões de fotos pro segundo o fabricante, com ajustes que você pode refinar. Instalação, preços e alternativas.",
    "audience": "Fotógrafos com Mac, iPhone e iPad que querem saber em que se baseiam as ferramentas de ML do Photomator segundo o fabricante, quanto custam os planos e quais perguntas as páginas do fabricante deixam em aberto.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Photomator",
    "targetKeywords": [
      "análise photomator",
      "photomator super resolution",
      "photomator aprendizado de máquina",
      "photomator preço licença vitalícia",
      "photomator assinatura ou licença",
      "editor de fotos core ml apple silicon"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Photomator entrega em um toque uma primeira edição vinda de um modelo de aprendizado de máquina treinado, segundo a página da App Store, com 20 milhões de fotos profissionais, e você pode refinar cada ajuste.** Roda no Mac, iPhone, iPad e Apple Vision Pro com uma única licença. A versão mais recente, a 3.4.15, é de 27 de agosto de 2026, há mais de 90 dias, então vale um aviso de manutenção.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena experimentar o Photomator?",
        "answer": "O Auto Enhance melhora luz e cor em um toque e mostra cada mudança no respectivo ajuste, para você manter, refinar ou desligar. Segundo o fabricante, o algoritmo aprendeu com 20 milhões de fotos profissionais.",
        "bullets": [
          "Segundo o fabricante, uma licença libera o Photomator no Mac, iPhone, iPad e Apple Vision Pro.",
          "Super Resolution, Denoise, Smart Deband e máscaras com IA estão no mesmo app.",
          "Fluxos em lote editam muitas fotos de uma vez.",
          "Código fechado; assinatura ou licença vitalícia de pagamento único, conforme a página da App Store.",
          "Versão mais recente 3.4.15, de 27 de agosto de 2026: aviso de manutenção ativado."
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
        "label": "O que é o Photomator?",
        "anchor": "what-is-photomator"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Como configurar o Photomator",
        "anchor": "how-to-set-up"
      },
      {
        "label": "Ferramentas de ML e o que o fabricante diz",
        "anchor": "ml-tools"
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
            "text": "O Photomator é um editor de fotos pago e de código fechado para dispositivos Apple cujas ferramentas de aprendizado de máquina usam, segundo o fabricante, Core ML e Apple silicon, e cuja versão mais recente é de 27 de agosto de 2026."
          },
          {
            "type": "plain-terms",
            "text": "Você baixa o app na App Store, compra uma assinatura ou uma licença única dentro do app e edita fotos com ferramentas como melhoria automática, remoção de ruído, ampliação e seleção de assunto; o fabricante não diz com as próprias palavras onde cada uma delas é processada."
          }
        ],
        "items": [
          "Manutenção: a versão mais recente da App Store, a 3.4.15, é de 27 de agosto de 2026, 119 dias antes desta análise, então o aviso de manutenção está ativado.",
          "Fabricante: o rodapé da página do Photomator indica a Apple Inc., Cupertino, Califórnia, como endereço corporativo e traz um aviso de direitos autorais da Apple Inc.",
          "Escopo: edição e gerenciamento de fotos com ferramentas assistidas por ML; não é um assistente de chat nem de modelo de linguagem.",
          "Plataformas: Mac, iPhone, iPad e Apple Vision Pro; o fabricante não lista versão para Windows nem Android.",
          "Dúvida em aberto: o fabricante cita as tecnologias que o app usa, mas não diz, ferramenta por ferramenta, se o processamento ocorre no dispositivo."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Aviso de manutenção: nenhuma atualização desde 27 de agosto de 2026 (versão 3.4.15 no histórico de versões da App Store). O app pode não estar mais sendo mantido; confira na página da App Store se há uma versão mais nova antes de depender dele."
          },
          {
            "type": "note",
            "text": "Esta análise se baseia na página do Photomator, nas páginas de suporte do fabricante e nas páginas da App Store, consultadas em 24 de dezembro de 2026. A PromptQuorum não instalou nem testou o Photomator, então qualidade de edição, velocidade e comportamento real de rede não são avaliados."
          }
        ]
      },
      "overview": {
        "id": "what-is-photomator",
        "title": "O que é o Photomator?",
        "content": [
          "**O Photomator é um editor e navegador de fotos para Mac, iPhone, iPad e Apple Vision Pro, publicado com o nome Pixelmator.** A página do fabricante lista ajustes de cor, edição RAW, gerenciamento de fotos, edição em lote, corte e uma ferramenta Repair para remover objetos. A página da App Store acrescenta suporte a mais de 750 formatos RAW e sincronização de edições pelo iCloud Drive.",
          "O fabricante descreve estas ferramentas de ML: Auto Enhance (um algoritmo de aprendizado de máquina treinado com 20 milhões de fotos profissionais, segundo a página da App Store), Super Resolution, Denoise, Smart Deband, seleção de assunto, céu e fundo, ML Crop, Match Colors e botões Auto com aprendizado de máquina para balanço de branco e matiz e saturação. O Pixelmator Pro é um produto separado e não é tratado aqui."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Photomator é baixado pela App Store; a página de compra do fabricante redireciona para lá e as compras são feitas dentro do app.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[pixelmator.com/photomator](https://www.pixelmator.com/photomator/)"
          },
          {
            "Opção": "App Store",
            "Como obter": "[Photomator – Photo Editor](https://apps.apple.com/br/app/photomator-photo-editor/id1444636541): segundo a página, download gratuito e compras no app"
          },
          {
            "Opção": "Mensal",
            "Como obter": "R$ 39,90 por mês (App Store do Brasil)"
          },
          {
            "Opção": "Anual",
            "Como obter": "R$ 149,90 por ano (App Store do Brasil)"
          },
          {
            "Opção": "Vitalícia",
            "Como obter": "R$ 799,90 em pagamento único (App Store do Brasil)"
          },
          {
            "Opção": "Plataformas",
            "Como obter": "Mac, iPhone, iPad, Apple Vision Pro"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Política de privacidade da Apple](https://www.apple.com/legal/privacy/en-ww/), linkada na página do Photomator"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "Nenhum: software proprietário"
          }
        ],
        "note": "Versão analisada: 3.4.15, de 27 de agosto de 2026. Os preços são o nível padrão da página da App Store do Brasil em 24 de dezembro de 2026; a página mostra outros níveis de preço e os preços variam por país. A [página de suporte sobre a assinatura](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) do fabricante menciona um teste gratuito de 7 dias. Segundo o fabricante, uma licença libera o Photomator no Mac, iPhone, iPad e Apple Vision Pro, e a assinatura e a licença vitalícia oferecem recursos idênticos."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O fabricante lista macOS 13 (Ventura) ou posterior, iOS e iPadOS 17 ou posterior, e visionOS 1.0 ou posterior.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Mac",
            "O que as fontes dizem": "macOS 13.0 ou posterior (App Store); macOS Ventura ou posterior (FAQ de suporte)"
          },
          {
            "Item": "iPhone",
            "O que as fontes dizem": "iOS 17.0 ou posterior"
          },
          {
            "Item": "iPad",
            "O que as fontes dizem": "iPadOS 17.0 ou posterior"
          },
          {
            "Item": "Apple Vision",
            "O que as fontes dizem": "visionOS 1.0 ou posterior"
          },
          {
            "Item": "Tamanho do download",
            "O que as fontes dizem": "825.2 MB (App Store, versão 3.4.15)"
          },
          {
            "Item": "Outros sistemas",
            "O que as fontes dizem": "Nenhuma versão para Windows, Android ou Linux listada"
          }
        ],
        "note": "Estes números vêm da página da App Store e da FAQ de suporte do fabricante."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Como configurar o Photomator",
        "content": [
          "**O Photomator vem da App Store; estes passos seguem o guia do fabricante.**"
        ],
        "numberedItems": [
          "Baixe o Photomator na App Store do seu Mac, iPhone, iPad ou Apple Vision Pro.",
          "Assine ou compre a licença vitalícia dentro do app; em um segundo aparelho, escolha “Restore Purchase”.",
          "Abra o Photomator e permita o acesso à sua fototeca, a fotos selecionadas ou a todas.",
          "Escolha uma foto no navegador de Fotos ou Arquivos, inclusive no iCloud Drive, em discos externos ou cartões SD.",
          "Toque em Auto Enhance e compare o antes e o depois com o botão de comparação.",
          "Refine os ajustes que quiser e toque em concluir; as edições ficam salvas e continuam editáveis."
        ]
      },
      "aiFeatures": {
        "id": "ml-tools",
        "itemHeadings": true,
        "title": "Ferramentas de ML e o que o fabricante diz",
        "content": [
          "**O fabricante diz que o Photomator usa aprendizado de máquina e se baseia em tecnologias como Core ML e Apple silicon; ele não diz, ferramenta por ferramenta, onde o processamento acontece.** As ferramentas trabalham com imagens; nenhum assistente de chat nem modelo de linguagem é descrito."
        ],
        "columns": [
          "Ferramenta de ML",
          "O que o fabricante diz"
        ],
        "rows": [
          {
            "Ferramenta de ML": "Auto Enhance",
            "O que o fabricante diz": "Algoritmo de ML treinado com 20 milhões de fotos profissionais (App Store)"
          },
          {
            "Ferramenta de ML": "Super Resolution",
            "O que o fabricante diz": "Aumenta a resolução das fotos com IA"
          },
          {
            "Ferramenta de ML": "Denoise",
            "O que o fabricante diz": "Remove ruído de câmera e artefatos de compressão"
          },
          {
            "Ferramenta de ML": "Smart Deband",
            "O que o fabricante diz": "Remove faixas de cor e aumenta a profundidade de cor"
          },
          {
            "Ferramenta de ML": "Máscaras com IA",
            "O que o fabricante diz": "Seleciona assunto, céu ou fundo com um toque"
          },
          {
            "Ferramenta de ML": "ML Crop",
            "O que o fabricante diz": "Sugere um corte; funciona com proporções predefinidas"
          },
          {
            "Ferramenta de ML": "Match Colors",
            "O que o fabricante diz": "Copia o visual de uma foto para outra"
          },
          {
            "Ferramenta de ML": "Balanço de branco auto",
            "O que o fabricante diz": "Com aprendizado de máquina, segundo a página do Photomator"
          },
          {
            "Ferramenta de ML": "Repair",
            "O que o fabricante diz": "Remove imperfeições ou objetos; listado entre os recursos de ML"
          }
        ],
        "note": "São as descrições do fabricante em sua página e na página da App Store. Core ML é o framework da Apple para executar modelos de aprendizado de máquina dentro de apps; o fabricante o cita como tecnologia, mas não diz, ferramenta por ferramenta, se o trabalho ocorre no dispositivo nem quais modelos usa."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Uma primeira edição rápida.** Aplique o Auto Enhance e desligue o valor de ML de um ajuste para defini-lo você mesmo.",
          "**Impressões maiores de fotos pequenas.** O Super Resolution fica no menu Mais; no iPhone e iPad amplia 1,5x, 2x ou 3x automaticamente.",
          "**Um ensaio inteiro de uma vez.** Selecione várias fotos, rode um fluxo em lote e salve ou exporte.",
          "**RAW da sua câmera.** O fabricante informa suporte a mais de 750 formatos RAW, incluindo Apple ProRAW."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Comprar duas vezes.** Uma licença cobre seus aparelhos Apple; em um novo, use “Restore Purchase”.",
          "**Fotos sumidas no navegador.** Se você liberou só fotos selecionadas, amplie o acesso para todas.",
          "**Esperar ampliação de arquivos grandes.** Segundo o guia, no iPhone e iPad fotos já grandes recebem limpeza de artefatos e ruído em vez de ampliação.",
          "**Aplicar presets antes de corrigir a cor.** A FAQ do fabricante aconselha corrigir primeiro com o ML Enhance e depois estilizar com camadas de ajuste."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O rótulo de privacidade da App Store para o Photomator lista «Dados não vinculados a você»: compras e diagnósticos (dados de falhas e de desempenho) são as únicas categorias exibidas.** A página linka a política de privacidade da Apple, e a página do Photomator linka a mesma política.",
          "Outros fluxos de dados nas fontes: a página diz que o Photomator oferece suporte ao iCloud Drive para sincronizar edições entre Mac, iPhone e iPad, e a FAQ de suporte diz que fotos guardadas no sistema de arquivos só são sincronizadas entre dispositivos se a pasta for sincronizada. A política de privacidade da Apple linkada na página não menciona o Photomator e não diz como as fotos são processadas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante e da App Store, não resultados de auditoria. As páginas do fabricante não dizem se alguma ferramenta envia dados de imagem a um servidor nem se o app funciona offline."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Fotógrafos com Mac, iPhone e iPad** que querem, segundo o fabricante, um editor com suporte a RAW, edição em lote e ferramentas assistidas por ML em todos os dispositivos Apple com uma única licença.",
          "**Compradores que preferem uma licença única** e aceitam o preço vitalício de R$ 799,90 na App Store do Brasil; o fabricante diz que a assinatura e a licença vitalícia oferecem recursos idênticos.",
          "**Usuários do app Fotos da Apple:** segundo o fabricante, as edições feitas no navegador de fotos são sincronizadas com a fototeca do Fotos e podem ser sincronizadas pelo iCloud Drive."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "content": [
          "Estas três ferramentas de fotos analisadas são as alternativas mais próximas no diretório; elas diferem em plataformas e no que fazem."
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
            "Diferença principal": "Gerenciador e editor RAW para Windows; quatro ferramentas generativas usam a nuvem da ACDSee, segundo a ACDSee"
          },
          {
            "App": "[Excire Foto](/pt/power-local-llm/excire-foto-review)",
            "Plataformas": "Windows, Mac",
            "Preço / licença": "Compra única / código fechado",
            "Diferença principal": "Gerenciador de fotos com busca e seleção por IA, segundo o fabricante; sem editor"
          },
          {
            "App": "[Mylio Photos](/pt/power-local-llm/mylio-photos-review)",
            "Plataformas": "Mac, Windows, iPhone, iPad, Android",
            "Preço / licença": "Planos pagos / código fechado",
            "Diferença principal": "Biblioteca de fotos com SmartTags e reconhecimento de rostos e texto, segundo a Mylio"
          }
        ],
        "note": "Confirme o preço, a licença e as plataformas atuais de cada app na própria página."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Photomator é um LLM local?",
            "a": "Não. As páginas consultadas descrevem ferramentas de imagem para melhorar, remover ruído, ampliar, selecionar e cortar fotos, e não citam recurso de chat nem modelo de linguagem."
          },
          {
            "q": "As ferramentas de ML do Photomator rodam no meu dispositivo?",
            "a": "O fabricante diz que o app se baseia em tecnologias como Core ML e Apple silicon e não cita nenhum recurso de IA na nuvem, mas não diz, ferramenta por ferramenta, onde o processamento acontece nem se o app funciona offline. Pergunte ao fabricante antes de confiar nisso para imagens sensíveis."
          },
          {
            "q": "Quanto custa o Photomator?",
            "a": "Na App Store do Brasil, em 24 de dezembro de 2026, os preços padrão eram R$ 39,90 por mês, R$ 149,90 por ano ou R$ 799,90 uma única vez; a página mostra outros níveis de preço e os preços variam por país. A página de suporte do fabricante diz que a assinatura e a licença vitalícia oferecem recursos idênticos."
          },
          {
            "q": "Funciona no Windows ou no Android?",
            "a": "Não. O fabricante lista apenas Mac, iPhone, iPad e Apple Vision Pro."
          },
          {
            "q": "Posso testar antes?",
            "a": "A página de suporte do fabricante sobre a assinatura menciona um teste gratuito de 7 dias; as páginas consultadas não detalham o que ele inclui."
          },
          {
            "q": "Ainda recebe manutenção?",
            "a": "A versão mais recente da App Store, a 3.4.15, é de 27 de agosto de 2026, mais de 90 dias antes desta análise, então o aviso de manutenção está ativado. O histórico de versões também lista a 3.4.14 (9 de abril de 2026) e a 3.4.13 (28 de janeiro de 2026)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Photomator serve para quem quer começar rápido as edições no Mac, iPhone e iPad com uma única licença: o Auto Enhance, treinado segundo o fabricante com 20 milhões de fotos profissionais, deixa cada ajuste aberto, e edição RAW, gerenciamento de fotos e fluxos em lote estão no mesmo app. É de código fechado e limitado a plataformas Apple, e a versão mais recente é de 27 de agosto de 2026: confira atualizações na App Store antes de comprar. Quem precisa de código aberto ou de uma plataforma que não seja da Apple deve ver as alternativas abaixo."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do Photomator](https://www.pixelmator.com/photomator/) — recursos, ferramentas de ML, tecnologias, uma licença, endereço corporativo, consultada em 24 de dezembro de 2026.",
          "[Photomator na App Store](https://apps.apple.com/br/app/photomator-photo-editor/id1444636541) — níveis de preço, versão 3.4.15 e histórico de versões, compatibilidade, rótulo de privacidade, consultada em 24 de dezembro de 2026.",
          "[Suporte do Photomator: ferramentas de edição com IA](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools) — lista de ferramentas de ML, consultada em 24 de dezembro de 2026.",
          "[Suporte do Photomator: perguntas gerais](https://support.pixelmator.com/faq-photomator/general/general-questions) — requisitos do sistema e sincronização do iCloud, consultada em 24 de dezembro de 2026.",
          "[Suporte do Photomator: App Store e compras](https://support.pixelmator.com/faq-photomator/general/app-store-and-purchases) — assinatura, licença vitalícia, uma licença para todos os dispositivos, consultada em 24 de dezembro de 2026.",
          "[Suporte do Photomator: gerenciar a assinatura](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) — opções de pagamento e teste de 7 dias, consultada em 24 de dezembro de 2026.",
          "[Política de privacidade da Apple](https://www.apple.com/legal/privacy/en-ww/) — a política linkada na página do Photomator, consultada em 24 de dezembro de 2026.",
          "[Guia: abrir ou importar uma foto](https://support.pixelmator.com/photomator-user-guide/get-started/open-a-photo) — consultado em 1º de janeiro de 2027.",
          "[Guia: Auto Enhance](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/ml-enhance) — consultado em 1º de janeiro de 2027.",
          "[Guia: Super Resolution](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/super-resolution) — consultado em 1º de janeiro de 2027.",
          "[Guia: edição em lote](https://support.pixelmator.com/photomator-user-guide/batch-editing/batch-edit-photos) — consultado em 1º de janeiro de 2027.",
          "[FAQ: recursos de ML e filtros](https://support.pixelmator.com/faq-photomator/advanced-workflows/using-ml-features-and-filters-effectively-in-photomator) — consultado em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do ACDSee Photo Studio Ultimate](/pt/power-local-llm/acdsee-photo-studio-ultimate-review) — gerenciador de fotos e editor RAW para Windows com IA local e na nuvem.",
          "[Análise do Excire Foto](/pt/power-local-llm/excire-foto-review) — gerenciador de fotos para Windows e Mac com busca e seleção por IA.",
          "[Análise do Mylio Photos](/pt/power-local-llm/mylio-photos-review) — biblioteca de fotos para desktop e celular com reconhecimento de rostos e texto.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة Photomator: تحسين تلقائي تدرّب على 20 مليون صورة",
    "seoTitle": "مراجعة Photomator: تحسين تلقائي تدرّب على 20 مليون صورة",
    "intro": "Photomator محرر صور لأجهزة Mac وiPhone وiPad وApple Vision Pro. وفق الجهة المطوّرة، تعتمد أدوات التعلم الآلي فيه (Auto Enhance وSuper Resolution وDenoise وSmart Deband وأدوات التحديد وML Crop وMatch Colors) على تقنيات مثل Core ML وشرائح Apple. التطبيق مغلق المصدر ويُباع عبر App Store باشتراك أو بترخيص لمرة واحدة. تعكس هذه المراجعة صفحات الجهة المطوّرة وصفحة التطبيق في App Store كما اطُّلع عليها في 24 ديسمبر 2026؛ وأحدث إصدار مذكور، 3.4.15، مؤرخ في 27 أغسطس 2026.",
    "metaDescription": "مراجعة Photomator: تحسين تلقائي بلمسة، تدرّب وفق الجهة المطوّرة على 20 مليون صورة احترافية، مع تكبير الدقة وتحرير دفعات على أجهزة Apple.",
    "twitterDescription": "مراجعة Photomator: تحسين تلقائي بلمسة تدرّب وفق الجهة المطوّرة على 20 مليون صورة، وكل تعديل قابل للضبط. الإعداد والأسعار والبدائل.",
    "audience": "المصورون على Mac وiPhone وiPad الذين يريدون معرفة ما تعتمد عليه أدوات التعلم الآلي في Photomator وفق الجهة المطوّرة، وتكلفة الخطط، والأسئلة التي تتركها صفحات الجهة المطوّرة مفتوحة.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Photomator",
    "targetKeywords": [
      "مراجعة photomator",
      "photomator super resolution",
      "photomator تعلم آلي",
      "سعر photomator الترخيص الدائم",
      "photomator اشتراك أم ترخيص",
      "محرر صور core ml apple silicon"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يمنحك Photomator بلمسة واحدة تعديلًا أوليًا من نموذج تعلم آلي تدرّب، وفق صفحة App Store، على 20 مليون صورة احترافية، ويمكنك ضبط كل تعديل يجريه.** يعمل على Mac وiPhone وiPad وApple Vision Pro بترخيص واحد. أحدث إصدار، 3.4.15، مؤرخ في 27 أغسطس 2026، أي قبل أكثر من 90 يومًا، لذلك ينطبق تحذير صيانة.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يجعل Photomator يستحق التجربة؟",
        "answer": "يحسّن Auto Enhance الإضاءة والألوان بلمسة ويعرض كل تغيير ضمن أداة ضبطه، فتبقيه أو تعدّله أو تعطّله. وتقول الجهة المطوّرة إن الخوارزمية تعلّمت من 20 مليون صورة احترافية.",
        "bullets": [
          "وفق الجهة المطوّرة، يفتح ترخيص واحد Photomator على Mac وiPhone وiPad وApple Vision Pro.",
          "أدوات Super Resolution وDenoise وSmart Deband وأقنعة الذكاء الاصطناعي في التطبيق نفسه.",
          "تعالج مسارات العمل الدفعية صورًا كثيرة دفعة واحدة.",
          "مغلق المصدر؛ اشتراك أو ترخيص دائم يُدفع مرة واحدة، وفق صفحة App Store.",
          "أحدث إصدار 3.4.15 مؤرخ في 27 أغسطس 2026: تحذير الصيانة مفعّل."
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
        "label": "ما هو Photomator؟",
        "anchor": "what-is-photomator"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "كيفية إعداد Photomator",
        "anchor": "how-to-set-up"
      },
      {
        "label": "أدوات التعلم الآلي وما تقوله الجهة المطوّرة",
        "anchor": "ml-tools"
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
            "text": "Photomator محرر صور مدفوع ومغلق المصدر لأجهزة Apple، تعتمد أدوات التعلم الآلي فيه وفق الجهة المطوّرة على Core ML وشرائح Apple، وأحدث إصدار منه مؤرخ في 27 أغسطس 2026."
          },
          {
            "type": "plain-terms",
            "text": "تنزّل التطبيق من App Store، وتشتري اشتراكًا أو ترخيصًا لمرة واحدة داخل التطبيق، ثم تحرّر الصور بأدوات مثل التحسين التلقائي وإزالة الضوضاء والتكبير وتحديد الموضوع؛ ولا تذكر الجهة المطوّرة بكلماتها أين تُعالَج كل أداة من هذه الأدوات."
          }
        ],
        "items": [
          "الصيانة: أحدث إصدار في App Store، 3.4.15، مؤرخ في 27 أغسطس 2026، أي قبل 119 يومًا من هذه المراجعة، لذلك تحذير الصيانة مفعّل.",
          "الجهة المطوّرة: يذكر تذييل صفحة Photomator شركة Apple Inc. في كوبرتينو بولاية كاليفورنيا عنوانًا للشركة، ويتضمن إشعار حقوق نشر لصالح Apple Inc.",
          "النطاق: تحرير الصور وإدارتها بأدوات مدعومة بالتعلم الآلي؛ وليس مساعد دردشة ولا نموذجًا لغويًا.",
          "المنصات: Mac وiPhone وiPad وApple Vision Pro؛ ولا تذكر الجهة المطوّرة إصدارًا لـ Windows أو Android.",
          "سؤال مفتوح: تذكر الجهة المطوّرة التقنيات التي يستخدمها التطبيق، لكنها لا تقول لكل أداة ما إذا كانت المعالجة تتم على الجهاز."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "تحذير صيانة: لا توجد تحديثات منذ 27 أغسطس 2026 (الإصدار 3.4.15 في سجل إصدارات App Store). قد لا يكون التطبيق مصانًا؛ تحقّق من صفحة App Store بحثًا عن إصدار أحدث قبل الاعتماد عليه."
          },
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحة Photomator وصفحات الدعم لدى الجهة المطوّرة وصفحات App Store، وقد اطُّلع عليها في 24 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Photomator ولم تجرّبه، لذلك لا تُقيَّم جودة التحرير ولا السرعة ولا سلوك الشبكة الفعلي."
          }
        ]
      },
      "overview": {
        "id": "what-is-photomator",
        "title": "ما هو Photomator؟",
        "content": [
          "**Photomator محرر صور ومتصفح صور لأجهزة Mac وiPhone وiPad وApple Vision Pro، يُنشر باسم Pixelmator.** تذكر صفحة الجهة المطوّرة تعديلات الألوان وتحرير ملفات RAW وإدارة الصور والتحرير الدفعي والقص وأداة Repair لإزالة العناصر. وتضيف صفحة App Store دعم أكثر من 750 صيغة RAW ومزامنة التعديلات عبر iCloud Drive.",
          "تصف الجهة المطوّرة أدوات التعلم الآلي التالية: Auto Enhance (خوارزمية تعلم آلي دُرّبت على 20 مليون صورة احترافية وفق صفحة App Store)، وSuper Resolution، وDenoise، وSmart Deband، وتحديد الموضوع والسماء والخلفية، وML Crop، وMatch Colors، وأزرار Auto المدعومة بالتعلم الآلي لتوازن اللون الأبيض ودرجة اللون والتشبع. أما Pixelmator Pro فمنتج منفصل ولا تتناوله هذه المراجعة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُنزَّل Photomator من App Store؛ وتحيل صفحة الشراء لدى الجهة المطوّرة إليه، وتتم المشتريات داخل التطبيق.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[pixelmator.com/photomator](https://www.pixelmator.com/photomator/)"
          },
          {
            "الخيار": "App Store",
            "كيفية الحصول عليه": "[Photomator – Photo Editor](https://apps.apple.com/us/app/photomator-photo-editor/id1444636541): وفق الصفحة تنزيل مجاني ومشتريات داخل التطبيق"
          },
          {
            "الخيار": "شهريًا",
            "كيفية الحصول عليه": "$7.99 شهريًا (App Store الأمريكي)"
          },
          {
            "الخيار": "سنويًا",
            "كيفية الحصول عليه": "$29.99 سنويًا (App Store الأمريكي)"
          },
          {
            "الخيار": "ترخيص دائم",
            "كيفية الحصول عليه": "$119.99 مرة واحدة (App Store الأمريكي)"
          },
          {
            "الخيار": "المنصات",
            "كيفية الحصول عليه": "Mac وiPhone وiPad وApple Vision Pro"
          },
          {
            "الخيار": "الخصوصية",
            "كيفية الحصول عليه": "[سياسة خصوصية Apple](https://www.apple.com/legal/privacy/en-ww/) المرتبطة من صفحة Photomator"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "لا توجد: برنامج مملوك"
          }
        ],
        "note": "الإصدار الذي رُوجع: 3.4.15 المؤرخ في 27 أغسطس 2026. الأسعار هي الفئة القياسية المعروضة في صفحة App Store الأمريكي في 24 ديسمبر 2026؛ وتعرض الصفحة فئات سعر أخرى، وتختلف الأسعار من بلد إلى آخر. وتذكر [صفحة الدعم الخاصة بالاشتراك](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) لدى الجهة المطوّرة تجربة مجانية مدتها 7 أيام. ووفق الجهة المطوّرة، يفتح ترخيص واحد Photomator على Mac وiPhone وiPad وApple Vision Pro، ويقدّم الاشتراك والترخيص الدائم الميزات نفسها."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تذكر الجهة المطوّرة macOS 13 (Ventura) أو أحدث، وiOS وiPadOS 17 أو أحدث، وvisionOS 1.0 أو أحدث.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Mac",
            "ما تقوله المصادر": "macOS 13.0 أو أحدث (App Store)؛ macOS Ventura أو أحدث (الأسئلة الشائعة للدعم)"
          },
          {
            "البند": "iPhone",
            "ما تقوله المصادر": "iOS 17.0 أو أحدث"
          },
          {
            "البند": "iPad",
            "ما تقوله المصادر": "iPadOS 17.0 أو أحدث"
          },
          {
            "البند": "Apple Vision",
            "ما تقوله المصادر": "visionOS 1.0 أو أحدث"
          },
          {
            "البند": "حجم التنزيل",
            "ما تقوله المصادر": "825.2 MB (App Store، الإصدار 3.4.15)"
          },
          {
            "البند": "أنظمة أخرى",
            "ما تقوله المصادر": "لا يوجد إصدار مذكور لـ Windows أو Android أو Linux"
          }
        ],
        "note": "تأتي هذه الأرقام من صفحة App Store ومن الأسئلة الشائعة للدعم لدى الجهة المطوّرة."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "كيفية إعداد Photomator",
        "content": [
          "**يُحصل على Photomator من App Store، وهذه الخطوات تتبع دليل المستخدم لدى الجهة المطوّرة.**"
        ],
        "numberedItems": [
          "نزّل Photomator من App Store على Mac أو iPhone أو iPad أو Apple Vision Pro.",
          "اشترك أو اشترِ الترخيص الدائم داخل التطبيق؛ وعلى جهاز ثانٍ اختر «Restore Purchase».",
          "افتح Photomator واسمح بالوصول إلى مكتبة صورك، لصور محددة أو لجميعها.",
          "اختر صورة من متصفح الصور أو الملفات، بما في ذلك iCloud Drive والأقراص الخارجية وبطاقات SD.",
          "اضغط Auto Enhance ثم قارن بين قبل وبعد بزر المقارنة.",
          "اضبط ما تريد من التعديلات ثم اضغط «تم»؛ تُحفظ التعديلات وتبقى قابلة للتغيير."
        ]
      },
      "aiFeatures": {
        "id": "ml-tools",
        "itemHeadings": true,
        "title": "أدوات التعلم الآلي وما تقوله الجهة المطوّرة",
        "content": [
          "**تقول الجهة المطوّرة إن Photomator يستخدم التعلم الآلي ويعتمد على تقنيات منها Core ML وشرائح Apple، ولا تذكر لكل أداة أين تتم المعالجة.** الأدوات قائمة على الصور؛ ولا يوصف مساعد دردشة ولا نموذج لغوي."
        ],
        "columns": [
          "أداة التعلم الآلي",
          "ما تقوله الجهة المطوّرة"
        ],
        "rows": [
          {
            "أداة التعلم الآلي": "Auto Enhance",
            "ما تقوله الجهة المطوّرة": "خوارزمية تعلم آلي دُرّبت على 20 مليون صورة احترافية (App Store)"
          },
          {
            "أداة التعلم الآلي": "Super Resolution",
            "ما تقوله الجهة المطوّرة": "تزيد دقة الصور باستخدام الذكاء الاصطناعي"
          },
          {
            "أداة التعلم الآلي": "Denoise",
            "ما تقوله الجهة المطوّرة": "تزيل ضوضاء الكاميرا وآثار الضغط"
          },
          {
            "أداة التعلم الآلي": "Smart Deband",
            "ما تقوله الجهة المطوّرة": "تزيل تدرّجات الألوان المتقطعة وتزيد عمق اللون"
          },
          {
            "أداة التعلم الآلي": "أقنعة الذكاء الاصطناعي",
            "ما تقوله الجهة المطوّرة": "تحدّد الموضوع أو السماء أو الخلفية بلمسة"
          },
          {
            "أداة التعلم الآلي": "ML Crop",
            "ما تقوله الجهة المطوّرة": "تقترح قصًّا؛ وتعمل مع نسب الأبعاد المعدّة مسبقًا"
          },
          {
            "أداة التعلم الآلي": "Match Colors",
            "ما تقوله الجهة المطوّرة": "تنسخ مظهر صورة إلى أخرى"
          },
          {
            "أداة التعلم الآلي": "توازن اللون الأبيض التلقائي",
            "ما تقوله الجهة المطوّرة": "مدعوم بالتعلم الآلي وفق صفحة Photomator"
          },
          {
            "أداة التعلم الآلي": "Repair",
            "ما تقوله الجهة المطوّرة": "تزيل العيوب أو عناصر كاملة؛ مدرجة ضمن ميزات التعلم الآلي"
          }
        ],
        "note": "هذه أوصاف الجهة المطوّرة من صفحتها ومن صفحة App Store. Core ML هو إطار عمل Apple لتشغيل نماذج التعلم الآلي داخل التطبيقات؛ وتذكره الجهة المطوّرة تقنيةً مستخدمة، لكنها لا تقول لكل أداة ما إذا كان العمل يتم على الجهاز ولا تسمّي النماذج."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تعديل أولي سريع.** طبّق Auto Enhance ثم عطّل قيمة التعلم الآلي لأي أداة تفضّل ضبطها بنفسك.",
          "**طباعة أكبر من صور صغيرة.** توجد Super Resolution في قائمة المزيد؛ وعلى iPhone وiPad تُختار نسبة التكبير 1.5 أو 2 أو 3 تلقائيًا.",
          "**جلسة تصوير كاملة دفعة واحدة.** حدّد صورًا كثيرة وشغّل مسار عمل دفعيًا ثم احفظ أو صدّر.",
          "**ملفات RAW من كاميرتك.** تذكر الجهة المطوّرة دعم أكثر من 750 صيغة RAW، منها Apple ProRAW."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**الشراء مرتين.** ترخيص واحد يشمل أجهزة Apple لديك؛ وعلى جهاز جديد استخدم «Restore Purchase».",
          "**صور غائبة عن المتصفح.** إذا سمحت بصور محددة فقط، فوسّع الوصول إلى جميع الصور.",
          "**توقّع تكبير الملفات الكبيرة.** وفق الدليل، تُنظَّف الصور الكبيرة أصلًا على iPhone وiPad من التشويه والضوضاء بدل تكبيرها.",
          "**تكديس الإعدادات المسبقة قبل تصحيح اللون.** تنصح الأسئلة الشائعة بالتصحيح أولًا باستخدام ML Enhance ثم التلوين بطبقات ضبط."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تُدرج بطاقة الخصوصية في App Store لتطبيق Photomator «بيانات غير مرتبطة بك»: المشتريات والتشخيصات (بيانات الأعطال والأداء) هي الفئات الوحيدة المعروضة.** وتربط الصفحة بسياسة خصوصية Apple، كما تربط صفحة Photomator بالسياسة نفسها.",
          "تدفقات بيانات أخرى في المصادر: تذكر الصفحة أن Photomator يدعم iCloud Drive لمزامنة التعديلات بين Mac وiPhone وiPad، وتقول الأسئلة الشائعة للدعم إن الصور المخزّنة في نظام الملفات لا تُزامَن بين الأجهزة إلا إذا زومن مجلدها. ولا تذكر سياسة خصوصية Apple المرتبطة من الصفحة تطبيق Photomator ولا تقول كيف تُعالَج الصور."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه إفادات من الجهة المطوّرة ومن App Store، وليست نتائج تدقيق. ولا تقول صفحات الجهة المطوّرة ما إذا كانت أي أداة ترسل بيانات الصور إلى خادم، ولا ما إذا كان التطبيق يعمل دون اتصال."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المصورون على Mac وiPhone وiPad** الذين يريدون، وفق الجهة المطوّرة، محررًا يدعم RAW والتحرير الدفعي وأدوات مدعومة بالتعلم الآلي على أجهزة Apple كلها بترخيص واحد.",
          "**المشترون الذين يفضّلون ترخيصًا لمرة واحدة** ويقبلون سعر الترخيص الدائم $119.99 في App Store الأمريكي؛ وتقول الجهة المطوّرة إن الاشتراك والترخيص الدائم يقدّمان الميزات نفسها.",
          "**مستخدمو تطبيق الصور من Apple:** وفق الجهة المطوّرة، تُزامَن التعديلات المجراة في متصفح الصور مع مكتبة تطبيق الصور، ويمكن مزامنتها عبر iCloud Drive."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "content": [
          "هذه الأدوات الثلاث التي رُوجعت هي أقرب البدائل في الدليل؛ وهي تختلف في المنصات وفي ما تفعله."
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
            "الفرق الرئيسي": "مدير ومحرر RAW لـ Windows؛ أربع أدوات توليدية تستخدم سحابة ACDSee وفق ACDSee"
          },
          {
            "التطبيق": "[Excire Foto](/ar/power-local-llm/excire-foto-review)",
            "المنصات": "Windows وMac",
            "السعر / الترخيص": "شراء لمرة واحدة / مغلق المصدر",
            "الفرق الرئيسي": "مدير صور ببحث وفرز بالذكاء الاصطناعي وفق صانعه؛ دون محرر"
          },
          {
            "التطبيق": "[Mylio Photos](/ar/power-local-llm/mylio-photos-review)",
            "المنصات": "Mac وWindows وiPhone وiPad وAndroid",
            "السعر / الترخيص": "خطط مدفوعة / مغلق المصدر",
            "الفرق الرئيسي": "مكتبة صور بوسوم SmartTags وتعرّف على الوجوه والنص وفق Mylio"
          }
        ],
        "note": "تحقّق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Photomator نموذج لغوي محلي؟",
            "a": "لا. تصف الصفحات التي قُرئت أدوات صور لتحسين الصور وإزالة ضوضائها وتكبيرها وتحديد أجزاء منها وقصّها، ولا تذكر ميزة دردشة ولا نموذجًا لغويًا."
          },
          {
            "q": "هل تعمل أدوات التعلم الآلي في Photomator على جهازي؟",
            "a": "تقول الجهة المطوّرة إن التطبيق يعتمد على تقنيات مثل Core ML وشرائح Apple ولا تسمّي ميزة ذكاء اصطناعي سحابية، لكنها لا تقول لكل أداة أين تتم المعالجة ولا ما إذا كان التطبيق يعمل دون اتصال. اسأل الجهة المطوّرة قبل الاعتماد على ذلك مع الصور الحساسة."
          },
          {
            "q": "كم يكلّف Photomator؟",
            "a": "في App Store الأمريكي بتاريخ 24 ديسمبر 2026 كانت الأسعار القياسية $7.99 شهريًا أو $29.99 سنويًا أو $119.99 مرة واحدة؛ وتعرض الصفحة فئات سعر أخرى، وتختلف الأسعار من بلد إلى آخر. وتقول صفحة الدعم لدى الجهة المطوّرة إن الاشتراك والترخيص الدائم يقدّمان الميزات نفسها."
          },
          {
            "q": "هل يعمل على Windows أو Android؟",
            "a": "لا. تذكر الجهة المطوّرة Mac وiPhone وiPad وApple Vision Pro فقط."
          },
          {
            "q": "هل يمكنني تجربته أولًا؟",
            "a": "تذكر صفحة الدعم الخاصة بالاشتراك لدى الجهة المطوّرة تجربة مجانية مدتها 7 أيام؛ ولا تفصّل الصفحات التي قُرئت ما تشمله التجربة."
          },
          {
            "q": "هل ما زال يُصان؟",
            "a": "أحدث إصدار في App Store، 3.4.15، مؤرخ في 27 أغسطس 2026، أي قبل أكثر من 90 يومًا من هذه المراجعة، لذلك تحذير الصيانة مفعّل. ويذكر سجل الإصدارات أيضًا 3.4.14 (9 أبريل 2026) و3.4.13 (28 يناير 2026)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Photomator من يريد بدء تعديلاته بسرعة على Mac وiPhone وiPad بترخيص واحد: فأداة Auto Enhance، التي تدرّبت وفق الجهة المطوّرة على 20 مليون صورة احترافية، تترك كل تعديل قابلًا للتغيير، وتحرير RAW وإدارة الصور ومسارات العمل الدفعية في التطبيق نفسه. وهو مغلق المصدر ومقتصر على منصات Apple، وأحدث إصدار مؤرخ في 27 أغسطس 2026، فتحقّق من التحديثات في App Store قبل الشراء. ومن يحتاج إلى مصدر مفتوح أو منصة غير Apple فليطّلع على البدائل أدناه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة Photomator](https://www.pixelmator.com/photomator/) — الميزات وأدوات التعلم الآلي والتقنيات وترخيص واحد وعنوان الشركة، اطُّلع عليها في 24 ديسمبر 2026.",
          "[Photomator في App Store](https://apps.apple.com/us/app/photomator-photo-editor/id1444636541) — فئات الأسعار والإصدار 3.4.15 وسجل الإصدارات والتوافق وبطاقة الخصوصية، اطُّلع عليها في 24 ديسمبر 2026.",
          "[دعم Photomator: أدوات التحرير بالذكاء الاصطناعي](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools) — قائمة أدوات التعلم الآلي، اطُّلع عليها في 24 ديسمبر 2026.",
          "[دعم Photomator: أسئلة عامة](https://support.pixelmator.com/faq-photomator/general/general-questions) — متطلبات النظام ومزامنة iCloud، اطُّلع عليها في 24 ديسمبر 2026.",
          "[دعم Photomator: App Store والمشتريات](https://support.pixelmator.com/faq-photomator/general/app-store-and-purchases) — الاشتراك والترخيص الدائم وترخيص واحد لكل الأجهزة، اطُّلع عليها في 24 ديسمبر 2026.",
          "[دعم Photomator: إدارة الاشتراك](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) — خيارات الدفع والتجربة المجانية لمدة 7 أيام، اطُّلع عليها في 24 ديسمبر 2026.",
          "[سياسة خصوصية Apple](https://www.apple.com/legal/privacy/en-ww/) — السياسة المرتبطة من صفحة Photomator، اطُّلع عليها في 24 ديسمبر 2026.",
          "[الدليل: فتح صورة أو استيرادها](https://support.pixelmator.com/photomator-user-guide/get-started/open-a-photo) — اطُّلع عليه في 1 يناير 2027.",
          "[الدليل: Auto Enhance](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/ml-enhance) — اطُّلع عليه في 1 يناير 2027.",
          "[الدليل: Super Resolution](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/super-resolution) — اطُّلع عليه في 1 يناير 2027.",
          "[الدليل: تحرير الصور دفعةً](https://support.pixelmator.com/photomator-user-guide/batch-editing/batch-edit-photos) — اطُّلع عليه في 1 يناير 2027.",
          "[الأسئلة الشائعة: ميزات التعلم الآلي والمرشحات](https://support.pixelmator.com/faq-photomator/advanced-workflows/using-ml-features-and-filters-effectively-in-photomator) — اطُّلع عليه في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ACDSee Photo Studio Ultimate](/ar/power-local-llm/acdsee-photo-studio-ultimate-review) — مدير صور ومحرر RAW لنظام Windows بذكاء اصطناعي محلي وسحابي.",
          "[مراجعة Excire Foto](/ar/power-local-llm/excire-foto-review) — مدير صور لنظامي Windows وMac ببحث وفرز بالذكاء الاصطناعي.",
          "[مراجعة Mylio Photos](/ar/power-local-llm/mylio-photos-review) — مكتبة صور للحاسوب والجوال مع تعرّف على الوجوه والنص.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    "title": "Photomator 评测：2000 万张专业照片训练的自动增强",
    "seoTitle": "Photomator 评测：2000 万张专业照片训练的自动增强",
    "intro": "Photomator 是一款适用于 Mac、iPhone、iPad 和 Apple Vision Pro 的照片编辑应用。据开发者介绍，其机器学习工具（Auto Enhance、Super Resolution、Denoise、Smart Deband、选区工具、ML Crop 和 Match Colors）基于 Core ML 和 Apple 芯片等技术。它是闭源软件，通过 App Store 以订阅或一次性买断许可证的方式销售。本评测反映 2026 年 12 月 24 日查阅的开发者页面和 App Store 页面；列出的最新版本 3.4.15 发布于 2026 年 8 月 27 日。",
    "metaDescription": "Photomator 评测：据开发者介绍，一键自动增强用 2000 万张专业照片训练，另有超分辨率和批量编辑，支持 Mac、iPhone 和 iPad。",
    "twitterDescription": "Photomator 评测：据称用 2000 万张专业照片训练的一键自动增强，每项调整都可再微调。安装步骤、套餐价格与替代品。",
    "audience": "使用 Mac、iPhone 和 iPad 的摄影爱好者，想了解开发者所称 Photomator 机器学习工具的技术基础、套餐价格，以及开发者页面未说明的问题。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Photomator 评测",
    "targetKeywords": [
      "photomator 评测",
      "photomator super resolution",
      "photomator 机器学习",
      "photomator 买断价格",
      "photomator 订阅还是买断",
      "照片编辑器 core ml apple 芯片"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photomator 用机器学习一键给出初步修图，据 App Store 页面介绍，该模型用 2000 万张专业照片训练，而且每一项调整都能再微调。** 它支持 Mac、iPhone、iPad 和 Apple Vision Pro，一个许可证通用。最新版本 3.4.15 发布于 2026 年 8 月 27 日，距今已超过 90 天，因此适用维护警告。",
    "quickAnswerTop": {
      "zh": {
        "question": "Photomator 为什么值得一试？",
        "answer": "Auto Enhance 一键改善光线和色彩，并把每项改动显示在对应的调整中，你可以保留、微调或关闭。据开发者称，该算法从 2000 万张专业照片中学习。",
        "bullets": [
          "据开发者介绍，一个许可证即可在 Mac、iPhone、iPad 和 Apple Vision Pro 上解锁 Photomator。",
          "Super Resolution、Denoise、Smart Deband 和 AI 蒙版都在同一应用中。",
          "批量工作流可一次处理大量照片。",
          "闭源；订阅或一次性买断终身许可证（据 App Store 页面）。",
          "最新版本 3.4.15 发布于 2026 年 8 月 27 日：已启用维护警告。"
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
        "label": "Photomator 是什么？",
        "anchor": "what-is-photomator"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "Photomator 安装步骤",
        "anchor": "how-to-set-up"
      },
      {
        "label": "机器学习工具与开发者的说法",
        "anchor": "ml-tools"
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
        "label": "适合谁用",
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
            "text": "Photomator 是一款付费闭源的 Apple 设备照片编辑器，据开发者称其机器学习工具基于 Core ML 和 Apple 芯片，最新版本发布于 2026 年 8 月 27 日。"
          },
          {
            "type": "plain-terms",
            "text": "你从 App Store 下载，在应用内购买订阅或一次性许可证，然后用自动优化、降噪、放大和主体选择等工具编辑照片；开发者没有用自己的话说明这些工具分别在哪里处理。"
          }
        ],
        "items": [
          "维护情况：App Store 最新版本 3.4.15 发布于 2026 年 8 月 27 日，比本评测早 119 天，因此已启用维护警告。",
          "开发者：Photomator 页面页脚将 Apple Inc.（美国加利福尼亚州库比蒂诺）列为公司地址，并带有 Apple Inc. 的版权声明。",
          "范围：借助机器学习工具进行照片编辑与照片管理；不是聊天或语言模型助手。",
          "平台：Mac、iPhone、iPad 和 Apple Vision Pro；开发者未列出 Windows 或 Android 版本。",
          "未决问题：开发者列出了应用使用的技术，但没有逐个工具说明处理是否在设备上进行。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "维护警告：自 2026 年 8 月 27 日起没有更新（App Store 版本历史中的 3.4.15）。该应用可能已不再维护；依赖它之前，请先在 App Store 页面查看是否有更新版本。"
          },
          {
            "type": "note",
            "text": "本评测基于 Photomator 页面、开发者的支持页面和 App Store 页面，查阅日期为 2026 年 12 月 24 日。PromptQuorum 没有安装或试用 Photomator，因此不评估编辑质量、速度和实际网络行为。"
          }
        ]
      },
      "overview": {
        "id": "what-is-photomator",
        "title": "Photomator 是什么？",
        "content": [
          "**Photomator 是一款适用于 Mac、iPhone、iPad 和 Apple Vision Pro 的照片编辑器和照片浏览器，以 Pixelmator 的名义发布。**开发者页面列出了色彩调整、RAW 编辑、照片管理、批量编辑、裁剪，以及用于移除物体的 Repair 工具。App Store 页面还提到支持 750 多种 RAW 格式，并可通过 iCloud Drive 同步编辑。",
          "开发者介绍了这些机器学习工具：Auto Enhance（据 App Store 页面，是用 2000 万张专业照片训练的机器学习算法）、Super Resolution、Denoise、Smart Deband、主体/天空/背景选择、ML Crop、Match Colors，以及用于白平衡和色相/饱和度、基于机器学习的 Auto 按钮。Pixelmator Pro 是另一款产品，本文不涉及。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Photomator 从 App Store 下载；开发者的购买页面会跳转到那里，购买在应用内完成。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "官网",
            "获取方式": "[pixelmator.com/photomator](https://www.pixelmator.com/photomator/)"
          },
          {
            "选项": "App Store",
            "获取方式": "[Photomator – Photo Editor](https://apps.apple.com/us/app/photomator-photo-editor/id1444636541)：据页面显示可免费下载，含应用内购买"
          },
          {
            "选项": "按月",
            "获取方式": "每月 $7.99（美国 App Store）"
          },
          {
            "选项": "按年",
            "获取方式": "每年 $29.99（美国 App Store）"
          },
          {
            "选项": "终身许可",
            "获取方式": "一次性 $119.99（美国 App Store）"
          },
          {
            "选项": "平台",
            "获取方式": "Mac、iPhone、iPad、Apple Vision Pro"
          },
          {
            "选项": "隐私",
            "获取方式": "[Apple 隐私政策](https://www.apple.com/legal/privacy/en-ww/)，由 Photomator 页面链接"
          },
          {
            "选项": "源代码",
            "获取方式": "无：专有软件"
          }
        ],
        "note": "评测版本：3.4.15，发布于 2026 年 8 月 27 日。价格为 2026 年 12 月 24 日美国 App Store 页面显示的标准档位；该页面还显示其他价格档位，各国价格不同。开发者的[订阅支持页面](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription)提到 7 天免费试用。据开发者介绍，一个许可证即可在 Mac、iPhone、iPad 和 Apple Vision Pro 上解锁 Photomator，订阅与终身许可证的功能相同。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**开发者列出的要求是：macOS 13（Ventura）或更高、iOS 和 iPadOS 17 或更高、visionOS 1.0 或更高。**"
        ],
        "columns": [
          "项目",
          "来源所述"
        ],
        "rows": [
          {
            "项目": "Mac",
            "来源所述": "macOS 13.0 或更高（App Store）；macOS Ventura 或更高（支持 FAQ）"
          },
          {
            "项目": "iPhone",
            "来源所述": "iOS 17.0 或更高"
          },
          {
            "项目": "iPad",
            "来源所述": "iPadOS 17.0 或更高"
          },
          {
            "项目": "Apple Vision",
            "来源所述": "visionOS 1.0 或更高"
          },
          {
            "项目": "下载大小",
            "来源所述": "825.2 MB（App Store，版本 3.4.15）"
          },
          {
            "项目": "其他系统",
            "来源所述": "未列出 Windows、Android 或 Linux 版本"
          }
        ],
        "note": "这些数据来自 App Store 页面和开发者的支持 FAQ。"
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Photomator 安装步骤",
        "content": [
          "**Photomator 通过 App Store 获取，以下步骤依据开发者的用户指南。**"
        ],
        "numberedItems": [
          "在 Mac、iPhone、iPad 或 Apple Vision Pro 的 App Store 下载 Photomator。",
          "在应用内订阅或购买终身许可证；在第二台设备上改用“Restore Purchase”。",
          "打开 Photomator，允许访问照片图库（仅所选照片或全部照片）。",
          "在照片或文件浏览器中选择照片，也支持 iCloud Drive、外接硬盘和 SD 卡。",
          "点击 Auto Enhance，用对比按钮查看前后效果。",
          "微调需要的项目后点击“完成”，编辑会被保存且仍可修改。"
        ]
      },
      "aiFeatures": {
        "id": "ml-tools",
        "itemHeadings": true,
        "title": "机器学习工具与开发者的说法",
        "content": [
          "**开发者称 Photomator 使用机器学习，并基于 Core ML 和 Apple 芯片等技术；但没有逐个工具说明在哪里处理。**这些工具都是针对图像的；文中没有描述聊天助手或语言模型。"
        ],
        "columns": [
          "机器学习工具",
          "开发者的说法"
        ],
        "rows": [
          {
            "机器学习工具": "Auto Enhance",
            "开发者的说法": "用 2000 万张专业照片训练的 ML 算法（App Store）"
          },
          {
            "机器学习工具": "Super Resolution",
            "开发者的说法": "用 AI 提高照片分辨率"
          },
          {
            "机器学习工具": "Denoise",
            "开发者的说法": "去除相机噪点和压缩伪影"
          },
          {
            "机器学习工具": "Smart Deband",
            "开发者的说法": "去除色带并提高色深"
          },
          {
            "机器学习工具": "AI 蒙版",
            "开发者的说法": "轻点即可选择主体、天空或背景"
          },
          {
            "机器学习工具": "ML Crop",
            "开发者的说法": "给出裁剪建议；可配合宽高比预设"
          },
          {
            "机器学习工具": "Match Colors",
            "开发者的说法": "把一张照片的风格复制到另一张"
          },
          {
            "机器学习工具": "自动白平衡",
            "开发者的说法": "基于机器学习（据 Photomator 页面）"
          },
          {
            "机器学习工具": "Repair",
            "开发者的说法": "去除瑕疵或整个物体；列在机器学习功能中"
          }
        ],
        "note": "以上是开发者在其页面和 App Store 页面中的描述。Core ML 是 Apple 用于在应用内运行机器学习模型的框架；开发者把它列为所用技术，但没有逐个工具说明工作是否在设备上完成，也没有说明使用了哪些模型。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**快速起稿。** 应用 Auto Enhance，再对想自己设定的项目关闭机器学习数值。",
          "**让小照片打印得更大。** Super Resolution 在“更多”菜单中，iPhone 和 iPad 上自动选择 1.5、2 或 3 倍放大。",
          "**整组照片一次处理。** 选中多张照片，运行批量工作流，再保存或导出。",
          "**相机 RAW。** 开发者称支持超过 750 种 RAW 格式，包括 Apple ProRAW。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**重复购买。** 一个许可证即覆盖你的 Apple 设备；新设备上使用“Restore Purchase”。",
          "**浏览器里看不到照片。** 如果只授权了所选照片，请改为允许访问全部照片。",
          "**指望放大大尺寸照片。** 据用户指南，在 iPhone 和 iPad 上，本已很大的照片不会放大，而是清除伪影和噪点。",
          "**先叠加预设再校色。** 开发者 FAQ 建议先用 ML Enhance 校正，再用调整图层做风格化。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**Photomator 的 App Store 隐私标签列出“未关联到你的数据”：购买记录和诊断数据（崩溃与性能数据）是显示的仅有类别。**App Store 页面链接了 Apple 的隐私政策，Photomator 页面链接的也是同一政策。",
          "来源中的其他数据流：App Store 页面称 Photomator 支持通过 iCloud Drive 在 Mac、iPhone 和 iPad 之间同步编辑，支持 FAQ 称存放在文件系统中的照片只有在其文件夹同步时才会跨设备同步。页面所链接的 Apple 隐私政策没有提到 Photomator，也没有说明照片如何处理。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发者和 App Store 的声明，不是审计结果。开发者页面没有说明是否有工具把图像数据发送到服务器，也没有说明应用能否离线使用。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**使用 Mac、iPhone 和 iPad 的摄影爱好者**：据开发者介绍，他们想用一个许可证在所有 Apple 设备上获得支持 RAW、批量编辑和机器学习辅助工具的编辑器。",
          "**偏好一次性许可证的买家**，并接受美国 App Store 的终身价格 $119.99；开发者称订阅与终身许可证功能相同。",
          "**Apple 照片应用用户：**据开发者介绍，在照片浏览器中所做的编辑会与“照片”图库同步，也可通过 iCloud Drive 同步。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "content": [
          "以下三款已评测的照片工具是目录中最接近的替代方案；它们在平台和功能上各不相同。"
        ],
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[ACDSee Photo Studio Ultimate](/zh/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "平台": "Windows",
            "价格 / 许可": "永久许可 / 闭源",
            "主要区别": "Windows 管理与 RAW 编辑器；据 ACDSee，四个生成式工具使用其云端"
          },
          {
            "应用": "[Excire Foto](/zh/power-local-llm/excire-foto-review)",
            "平台": "Windows、Mac",
            "价格 / 许可": "一次性购买 / 闭源",
            "主要区别": "据其开发者，具备 AI 搜索和筛选的照片管理器；无编辑功能"
          },
          {
            "应用": "[Mylio Photos](/zh/power-local-llm/mylio-photos-review)",
            "平台": "Mac、Windows、iPhone、iPad、Android",
            "价格 / 许可": "付费套餐 / 闭源",
            "主要区别": "据 Mylio，带 SmartTags 及人脸和文字识别的照片库"
          }
        ],
        "note": "请在各应用自己的页面确认当前的价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Photomator 是本地 LLM 吗？",
            "a": "不是。已查阅的页面描述的是用于优化、降噪、放大、选择和裁剪照片的图像工具，没有提到聊天功能或语言模型。"
          },
          {
            "q": "Photomator 的机器学习工具会在我的设备上运行吗？",
            "a": "开发者称应用基于 Core ML 和 Apple 芯片等技术，并未提到任何基于云的 AI 功能，但没有逐个工具说明在哪里处理，也没有说明应用能否离线使用。处理敏感图片前，请先向开发者确认。"
          },
          {
            "q": "Photomator 多少钱？",
            "a": "2026 年 12 月 24 日，美国 App Store 的标准价格为每月 $7.99、每年 $29.99 或一次性 $119.99；页面还显示其他价格档位，各国价格不同。开发者的支持页面称订阅与终身许可证功能相同。"
          },
          {
            "q": "它能在 Windows 或 Android 上运行吗？",
            "a": "不能。开发者只列出 Mac、iPhone、iPad 和 Apple Vision Pro。"
          },
          {
            "q": "可以先试用吗？",
            "a": "开发者的订阅支持页面提到 7 天免费试用；已查阅的页面没有说明试用包含什么。"
          },
          {
            "q": "它还在维护吗？",
            "a": "App Store 最新版本 3.4.15 发布于 2026 年 8 月 27 日，比本评测早 90 多天，因此已启用维护警告。版本历史还列出 3.4.14（2026 年 4 月 9 日）和 3.4.13（2026 年 1 月 28 日）。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想用一个许可证在 Mac、iPhone 和 iPad 上快速开始修图，Photomator 很合适：据开发者称用 2000 万张专业照片训练的 Auto Enhance 让每项调整都可继续修改，RAW 编辑、照片管理和批量工作流也在同一应用中。它是闭源软件且仅限 Apple 平台，最新版本发布于 2026 年 8 月 27 日，购买前请在 App Store 查看是否有更新。需要开源或非 Apple 平台的用户，可看下面的替代品。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Photomator 页面](https://www.pixelmator.com/photomator/) — 功能、机器学习工具、所用技术、一个许可证、公司地址，查阅于 2026 年 12 月 24 日。",
          "[App Store 上的 Photomator](https://apps.apple.com/us/app/photomator-photo-editor/id1444636541) — 价格档位、版本 3.4.15 及版本历史、兼容性、隐私标签，查阅于 2026 年 12 月 24 日。",
          "[Photomator 支持：AI 编辑工具](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools) — 机器学习工具列表，查阅于 2026 年 12 月 24 日。",
          "[Photomator 支持：常见问题](https://support.pixelmator.com/faq-photomator/general/general-questions) — 系统要求和 iCloud 同步，查阅于 2026 年 12 月 24 日。",
          "[Photomator 支持：App Store 与购买](https://support.pixelmator.com/faq-photomator/general/app-store-and-purchases) — 订阅、终身许可证、一个许可证适用于所有设备，查阅于 2026 年 12 月 24 日。",
          "[Photomator 支持：管理订阅](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) — 付款方式与 7 天试用，查阅于 2026 年 12 月 24 日。",
          "[Apple 隐私政策](https://www.apple.com/legal/privacy/en-ww/) — Photomator 页面所链接的隐私政策，查阅于 2026 年 12 月 24 日。",
          "[指南：打开或导入照片](https://support.pixelmator.com/photomator-user-guide/get-started/open-a-photo) — 查阅于 2027 年 1 月 1 日。",
          "[指南：Auto Enhance](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/ml-enhance) — 查阅于 2027 年 1 月 1 日。",
          "[指南：Super Resolution](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/super-resolution) — 查阅于 2027 年 1 月 1 日。",
          "[指南：批量编辑](https://support.pixelmator.com/photomator-user-guide/batch-editing/batch-edit-photos) — 查阅于 2027 年 1 月 1 日。",
          "[FAQ：机器学习功能与滤镜](https://support.pixelmator.com/faq-photomator/advanced-workflows/using-ml-features-and-filters-effectively-in-photomator) — 查阅于 2027 年 1 月 1 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ACDSee Photo Studio Ultimate 评测](/zh/power-local-llm/acdsee-photo-studio-ultimate-review) — 带本地和云端 AI 的 Windows 照片管理与 RAW 编辑软件。",
          "[Excire Foto 评测](/zh/power-local-llm/excire-foto-review) — 带 AI 搜索和筛选的 Windows 与 Mac 照片管理器。",
          "[Mylio Photos 评测](/zh/power-local-llm/mylio-photos-review) — 带人脸和文字识别的桌面与移动照片库。",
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
    "title": "Photomator 리뷰: 프로 사진 2000만 장 학습 자동 보정",
    "seoTitle": "Photomator 리뷰: 프로 사진 2000만 장 학습 자동 보정",
    "intro": "Photomator는 Mac, iPhone, iPad, Apple Vision Pro용 사진 편집 앱입니다. 제작사에 따르면 머신러닝 도구(Auto Enhance, Super Resolution, Denoise, Smart Deband, 선택 도구, ML Crop, Match Colors)는 Core ML과 Apple 실리콘 같은 기술을 기반으로 합니다. 소스 코드는 공개되어 있지 않으며 App Store에서 구독 또는 1회 구매 라이선스로 판매됩니다. 이 리뷰는 2026년 12월 24일에 확인한 제작사 페이지와 App Store 정보를 반영하며, 표시된 최신 버전 3.4.15는 2026년 8월 27일자입니다.",
    "metaDescription": "Photomator 리뷰: 제작사에 따르면 프로 사진 2000만 장으로 학습한 원탭 자동 보정, 초해상도와 일괄 편집을 Mac·iPhone·iPad에서 지원합니다.",
    "twitterDescription": "Photomator 리뷰: 프로 사진 2000만 장으로 학습했다는 원탭 자동 보정, 모든 조정은 다시 다듬을 수 있습니다. 설치, 요금, 대안 앱.",
    "audience": "제작사 설명에 따라 Photomator의 ML 도구가 무엇을 기반으로 하는지, 요금제 가격은 얼마인지, 제작사 페이지에서 확인되지 않는 부분은 무엇인지 알고 싶은 Mac·iPhone·iPad 사용자.",
    "readTime": "7분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Photomator 리뷰",
    "targetKeywords": [
      "photomator 리뷰",
      "photomator super resolution",
      "photomator 머신러닝",
      "photomator 평생 라이선스 가격",
      "photomator 구독 평생",
      "사진 편집 core ml apple 실리콘"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photomator는 App Store 정보에 따르면 프로 사진 2000만 장으로 학습한 머신러닝 모델이 한 번의 탭으로 초벌 보정을 만들어 주고, 모든 조정값을 다시 다듬을 수 있습니다.** Mac, iPhone, iPad, Apple Vision Pro에서 동작하며 라이선스 하나로 모두 사용합니다. 최신 버전 3.4.15는 2026년 8월 27일자로 90일 넘게 지났으므로 유지보수 경고가 적용됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Photomator를 써 볼 만한 이유는 무엇입니까?",
        "answer": "Auto Enhance는 한 번의 탭으로 밝기와 색을 개선하고 각 변경 사항을 해당 조정 항목에 표시하므로 유지하거나 다듬거나 끌 수 있습니다. 제작사에 따르면 이 알고리즘은 프로 사진 2000만 장에서 학습했습니다.",
        "bullets": [
          "제작사에 따르면 라이선스 하나로 Mac, iPhone, iPad, Apple Vision Pro에서 Photomator를 사용할 수 있습니다.",
          "Super Resolution, Denoise, Smart Deband, AI 마스크가 같은 앱에 있습니다.",
          "일괄 워크플로로 많은 사진을 한 번에 편집합니다.",
          "비공개 소스. 구독 또는 1회 결제 평생 라이선스(App Store 정보 기준).",
          "최신 버전 3.4.15는 2026년 8월 27일자: 유지보수 경고 표시."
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
        "label": "Photomator란?",
        "anchor": "what-is-photomator"
      },
      {
        "label": "구하는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "Photomator 설치 방법",
        "anchor": "how-to-set-up"
      },
      {
        "label": "ML 도구와 제작사의 설명",
        "anchor": "ml-tools"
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
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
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
            "text": "Photomator는 유료 비공개 소스 Apple 기기용 사진 편집 앱으로, 머신러닝 도구는 제작사에 따르면 Core ML과 Apple 실리콘을 기반으로 하며 최신 버전은 2026년 8월 27일자입니다."
          },
          {
            "type": "plain-terms",
            "text": "App Store에서 내려받아 앱 안에서 구독 또는 1회 라이선스를 구매하고, 자동 보정·노이즈 제거·확대·피사체 선택 같은 도구로 사진을 편집합니다. 이 도구들이 각각 어디에서 처리되는지는 제작사가 직접 설명하지 않습니다."
          }
        ],
        "items": [
          "유지보수: App Store 최신 버전 3.4.15는 2026년 8월 27일자로 이 리뷰보다 119일 전이므로 유지보수 경고를 표시합니다.",
          "제작사: Photomator 페이지 하단에 회사 주소로 Apple Inc.(미국 캘리포니아주 쿠퍼티노)가 적혀 있고 Apple Inc. 저작권 표시가 있습니다.",
          "범위: ML 지원 도구를 갖춘 사진 편집·관리 앱이며, 채팅이나 언어 모델 어시스턴트가 아닙니다.",
          "플랫폼: Mac, iPhone, iPad, Apple Vision Pro. 제작사는 Windows나 Android 버전을 밝히지 않았습니다.",
          "미확인 사항: 제작사는 앱이 쓰는 기술을 밝혔지만 도구별로 기기 안에서 처리되는지는 설명하지 않았습니다."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "유지보수 경고: 2026년 8월 27일 이후 업데이트가 없습니다(App Store 버전 기록의 3.4.15). 앱이 더 이상 유지보수되지 않을 수 있으므로, 의존하기 전에 App Store 페이지에서 새 버전이 있는지 확인하십시오."
          },
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 24일에 확인한 Photomator 페이지, 제작사의 지원 페이지, App Store 정보를 바탕으로 합니다. PromptQuorum은 Photomator를 설치하거나 사용해 보지 않았으므로 편집 품질, 속도, 실제 네트워크 동작은 평가하지 않습니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-photomator",
        "title": "Photomator란?",
        "content": [
          "**Photomator는 Mac, iPhone, iPad, Apple Vision Pro용 사진 편집 및 사진 브라우저 앱으로, Pixelmator 이름으로 공개되어 있습니다.**제작사 페이지에는 색상 조정, RAW 편집, 사진 관리, 일괄 편집, 자르기, 개체를 지우는 Repair 도구가 나와 있습니다. App Store 정보에는 750가지가 넘는 RAW 형식 지원과 iCloud Drive를 통한 편집 내용 동기화도 적혀 있습니다.",
          "제작사가 설명하는 ML 도구는 다음과 같습니다. Auto Enhance(App Store 설명에 따르면 2,000만 장의 전문가 사진으로 학습한 머신러닝 알고리즘), Super Resolution, Denoise, Smart Deband, 피사체·하늘·배경 선택, ML Crop, Match Colors, 화이트 밸런스와 색조·채도의 머신러닝 기반 Auto 버튼. Pixelmator Pro는 별도 제품이므로 여기서 다루지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "구하는 방법",
        "content": [
          "**Photomator는 App Store에서 내려받습니다. 제작사의 구매 페이지는 App Store로 연결되며, 구매는 앱 안에서 이루어집니다.**"
        ],
        "columns": [
          "항목",
          "구하는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "구하는 방법": "[pixelmator.com/photomator](https://www.pixelmator.com/photomator/)"
          },
          {
            "항목": "App Store",
            "구하는 방법": "[Photomator – Photo Editor](https://apps.apple.com/kr/app/photomator-photo-editor/id1444636541): 정보상 무료 다운로드, 앱 내 구입"
          },
          {
            "항목": "월간",
            "구하는 방법": "월 ₩11,000(한국 App Store)"
          },
          {
            "항목": "연간",
            "구하는 방법": "연 ₩44,000(한국 App Store)"
          },
          {
            "항목": "평생",
            "구하는 방법": "1회 ₩199,000(한국 App Store)"
          },
          {
            "항목": "플랫폼",
            "구하는 방법": "Mac, iPhone, iPad, Apple Vision Pro"
          },
          {
            "항목": "개인정보 보호",
            "구하는 방법": "[Apple 개인정보 처리방침](https://www.apple.com/legal/privacy/en-ww/), Photomator 페이지에서 연결"
          },
          {
            "항목": "소스 코드",
            "구하는 방법": "없음: 독점 소프트웨어"
          }
        ],
        "note": "확인한 버전: 3.4.15(2026년 8월 27일자). 가격은 2026년 12월 24일 기준 한국 App Store 정보에 표시된 표준 요금제이며, 다른 가격대도 표시되어 있고 국가별로 가격이 다릅니다. 제작사의 [구독 지원 페이지](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription)에는 7일 무료 체험이 언급되어 있습니다. 제작사에 따르면 라이선스 하나로 Mac, iPhone, iPad, Apple Vision Pro에서 Photomator를 사용할 수 있고, 구독과 평생 라이선스의 기능은 동일합니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**제작사는 macOS 13(Ventura) 이상, iOS·iPadOS 17 이상, visionOS 1.0 이상을 밝히고 있습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Mac",
            "출처의 설명": "macOS 13.0 이상(App Store), macOS Ventura 이상(지원 FAQ)"
          },
          {
            "항목": "iPhone",
            "출처의 설명": "iOS 17.0 이상"
          },
          {
            "항목": "iPad",
            "출처의 설명": "iPadOS 17.0 이상"
          },
          {
            "항목": "Apple Vision",
            "출처의 설명": "visionOS 1.0 이상"
          },
          {
            "항목": "다운로드 크기",
            "출처의 설명": "825.2 MB(App Store, 버전 3.4.15)"
          },
          {
            "항목": "기타 시스템",
            "출처의 설명": "Windows·Android·Linux 버전 언급 없음"
          }
        ],
        "note": "이 수치는 App Store 정보와 제작사의 지원 FAQ에서 가져왔습니다."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Photomator 설치 방법",
        "content": [
          "**Photomator는 App Store에서 받으며, 아래 순서는 제작사의 사용 설명서를 따른 것입니다.**"
        ],
        "numberedItems": [
          "Mac, iPhone, iPad 또는 Apple Vision Pro의 App Store에서 Photomator를 내려받습니다.",
          "앱 안에서 구독하거나 평생 라이선스를 구입합니다. 두 번째 기기에서는 \"Restore Purchase\"를 선택합니다.",
          "Photomator를 열고 사진 보관함 접근을 허용합니다(선택한 사진 또는 전체).",
          "사진 또는 파일 브라우저에서 사진을 고릅니다. iCloud Drive, 외장 드라이브, SD 카드도 가능합니다.",
          "Auto Enhance를 탭한 뒤 비교 버튼으로 전후를 확인합니다.",
          "원하는 항목을 다듬고 완료를 탭합니다. 편집은 저장되며 나중에 수정할 수 있습니다."
        ]
      },
      "aiFeatures": {
        "id": "ml-tools",
        "itemHeadings": true,
        "title": "ML 도구와 제작사의 설명",
        "content": [
          "**제작사는 Photomator가 머신러닝을 사용하고 Core ML과 Apple 실리콘 같은 기술을 기반으로 한다고 설명하지만, 도구별로 처리가 어디에서 이루어지는지는 밝히지 않습니다.**이 도구들은 이미지를 다루며, 채팅 어시스턴트나 언어 모델은 설명되어 있지 않습니다."
        ],
        "columns": [
          "ML 도구",
          "제작사의 설명"
        ],
        "rows": [
          {
            "ML 도구": "Auto Enhance",
            "제작사의 설명": "2,000만 장의 전문가 사진으로 학습한 ML 알고리즘(App Store)"
          },
          {
            "ML 도구": "Super Resolution",
            "제작사의 설명": "AI로 사진 해상도를 높임"
          },
          {
            "ML 도구": "Denoise",
            "제작사의 설명": "카메라 노이즈와 압축 아티팩트 제거"
          },
          {
            "ML 도구": "Smart Deband",
            "제작사의 설명": "색 띠 현상을 없애고 색 심도를 높임"
          },
          {
            "ML 도구": "AI 마스크",
            "제작사의 설명": "탭 한 번으로 피사체·하늘·배경 선택"
          },
          {
            "ML 도구": "ML Crop",
            "제작사의 설명": "자르기 제안, 화면 비율 프리셋과 함께 사용 가능"
          },
          {
            "ML 도구": "Match Colors",
            "제작사의 설명": "한 사진의 분위기를 다른 사진에 복사"
          },
          {
            "ML 도구": "자동 화이트 밸런스",
            "제작사의 설명": "머신러닝 기반(Photomator 페이지 기준)"
          },
          {
            "ML 도구": "Repair",
            "제작사의 설명": "흠집이나 사물 전체를 제거. ML 기능 항목에 표시"
          }
        ],
        "note": "이는 제작사 페이지와 App Store 정보에 나온 설명입니다. Core ML은 앱 안에서 머신러닝 모델을 실행하기 위한 Apple의 프레임워크입니다. 제작사는 이를 사용 기술로 밝혔지만, 도구별로 기기 안에서 처리되는지, 어떤 모델을 쓰는지는 설명하지 않습니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**빠른 초벌 보정.** Auto Enhance를 적용한 뒤 직접 정하고 싶은 항목의 ML 값을 끕니다.",
          "**작은 사진을 크게.** Super Resolution은 더보기 메뉴에 있으며 iPhone과 iPad에서는 1.5배, 2배, 3배가 자동 선택됩니다.",
          "**촬영분 한 번에 처리.** 여러 장을 선택해 일괄 워크플로를 실행한 뒤 저장하거나 내보냅니다.",
          "**카메라 RAW.** 제작사는 Apple ProRAW를 포함해 750개가 넘는 RAW 형식을 지원한다고 밝힙니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**이중 구매.** 라이선스 하나로 보유한 Apple 기기를 모두 사용합니다. 새 기기에서는 \"Restore Purchase\"를 이용합니다.",
          "**사진이 보이지 않음.** 선택한 사진만 허용했다면 전체 사진 접근으로 넓힙니다.",
          "**큰 파일 확대를 기대함.** 설명서에 따르면 iPhone과 iPad에서 이미 큰 사진은 확대 대신 아티팩트와 노이즈를 정리합니다.",
          "**색 보정 전에 프리셋을 쌓음.** 제작사 FAQ는 먼저 ML Enhance로 보정한 뒤 조정 레이어로 색감을 입히라고 권합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**Photomator의 App Store 개인정보 보호 표시는 \"사용자에게 연결되지 않은 데이터\"로 구매 내역과 진단 정보(비정상 종료 및 성능 데이터)만 보여 줍니다.**App Store 정보에는 Apple 개인정보 처리방침이 연결되어 있고, Photomator 페이지도 같은 방침을 연결합니다.",
          "출처에 나온 그 밖의 데이터 흐름: App Store 정보에는 Mac, iPhone, iPad 간 편집 내용을 동기화하는 iCloud Drive 지원이 적혀 있고, 지원 FAQ에는 파일 시스템에 있는 사진은 해당 폴더가 동기화될 때만 기기 간에 동기화된다고 나와 있습니다. 페이지에서 연결된 Apple 개인정보 처리방침은 Photomator를 언급하지 않으며 사진이 어떻게 처리되는지도 설명하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사와 App Store의 표시 내용이지 감사 결과가 아닙니다. 제작사 페이지에는 어떤 도구가 이미지 데이터를 서버로 보내는지, 앱이 오프라인에서 동작하는지에 대한 설명이 없습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**Mac, iPhone, iPad를 쓰는 사진 사용자**로, 제작사 설명에 따라 RAW 지원, 일괄 편집, ML 지원 도구를 갖춘 편집기를 라이선스 하나로 모든 Apple 기기에서 쓰고 싶은 분.",
          "**1회 결제 라이선스를 선호하는 구매자**로, 한국 App Store의 평생 가격 ₩199,000을 받아들일 수 있는 분. 제작사는 구독과 평생 라이선스의 기능이 동일하다고 밝힙니다.",
          "**Apple 사진 앱 사용자:** 제작사에 따르면 사진 브라우저에서 한 편집은 사진 라이브러리와 동기화되며 iCloud Drive로도 동기화할 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "content": [
          "리뷰를 마친 이 세 가지 사진 도구는 디렉터리에서 가장 가까운 대안이며, 지원 플랫폼과 기능이 서로 다릅니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[ACDSee Photo Studio Ultimate](/ko/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "플랫폼": "Windows",
            "가격 / 라이선스": "영구 라이선스 / 비공개 소스",
            "핵심 차이": "Windows용 관리·RAW 편집기, ACDSee에 따르면 생성형 도구 4가지는 ACDSee 클라우드 사용"
          },
          {
            "앱": "[Excire Foto](/ko/power-local-llm/excire-foto-review)",
            "플랫폼": "Windows, Mac",
            "가격 / 라이선스": "1회 구매 / 비공개 소스",
            "핵심 차이": "제작사에 따르면 AI 검색·선별을 갖춘 사진 관리 앱, 편집기 아님"
          },
          {
            "앱": "[Mylio Photos](/ko/power-local-llm/mylio-photos-review)",
            "플랫폼": "Mac, Windows, iPhone, iPad, Android",
            "가격 / 라이선스": "유료 요금제 / 비공개 소스",
            "핵심 차이": "Mylio에 따르면 SmartTags와 얼굴·텍스트 인식을 갖춘 사진 라이브러리"
          }
        ],
        "note": "각 앱의 최신 가격, 라이선스, 지원 플랫폼은 해당 앱의 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Photomator는 로컬 LLM입니까?",
            "a": "아닙니다. 확인한 페이지에는 사진 보정, 노이즈 제거, 확대, 선택, 자르기를 위한 이미지 도구가 설명되어 있으며 채팅 기능이나 언어 모델은 언급되어 있지 않습니다."
          },
          {
            "q": "Photomator의 ML 도구는 내 기기에서 실행됩니까?",
            "a": "제작사는 앱이 Core ML과 Apple 실리콘 같은 기술을 기반으로 한다고 설명하고 클라우드 기반 AI 기능은 언급하지 않지만, 도구별로 처리가 어디에서 이루어지는지, 앱이 오프라인에서 동작하는지는 밝히지 않습니다. 민감한 이미지에 의존하기 전에 제작사에 확인하십시오."
          },
          {
            "q": "Photomator는 얼마입니까?",
            "a": "2026년 12월 24일 한국 App Store의 표준 가격은 월 ₩11,000, 연 ₩44,000, 1회 ₩199,000이었습니다. 다른 가격대도 표시되며 국가별로 가격이 다릅니다. 제작사의 지원 페이지는 구독과 평생 라이선스의 기능이 동일하다고 밝힙니다."
          },
          {
            "q": "Windows나 Android에서도 실행됩니까?",
            "a": "아닙니다. 제작사는 Mac, iPhone, iPad, Apple Vision Pro만 밝히고 있습니다."
          },
          {
            "q": "먼저 체험해 볼 수 있습니까?",
            "a": "제작사의 구독 지원 페이지에 7일 무료 체험이 언급되어 있으나, 체험에 무엇이 포함되는지는 확인한 페이지에 나와 있지 않습니다."
          },
          {
            "q": "아직 유지보수되고 있습니까?",
            "a": "App Store 최신 버전 3.4.15는 2026년 8월 27일자로 이 리뷰보다 90일 넘게 앞서므로 유지보수 경고를 표시합니다. 버전 기록에는 3.4.14(2026년 4월 9일)와 3.4.13(2026년 1월 28일)도 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "라이선스 하나로 Mac, iPhone, iPad에서 빠르게 보정을 시작하려는 사람에게 맞습니다. 제작사에 따르면 프로 사진 2000만 장으로 학습한 Auto Enhance는 모든 조정값을 열어 두며, RAW 편집, 사진 관리, 일괄 워크플로가 같은 앱에 있습니다. 비공개 소스이고 Apple 플랫폼에 한정되며 최신 버전은 2026년 8월 27일자이므로 구매 전에 App Store에서 업데이트를 확인하십시오. 오픈 소스나 Apple 외 플랫폼이 필요하다면 아래 대안을 살펴보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Photomator 페이지](https://www.pixelmator.com/photomator/) — 기능, ML 도구, 사용 기술, 라이선스 하나, 회사 주소. 2026년 12월 24일 확인.",
          "[App Store의 Photomator](https://apps.apple.com/kr/app/photomator-photo-editor/id1444636541) — 가격대, 버전 3.4.15와 버전 기록, 호환성, 개인정보 보호 표시. 2026년 12월 24일 확인.",
          "[Photomator 지원: AI 편집 도구](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools) — ML 도구 목록. 2026년 12월 24일 확인.",
          "[Photomator 지원: 일반 질문](https://support.pixelmator.com/faq-photomator/general/general-questions) — 시스템 요구 사항과 iCloud 동기화. 2026년 12월 24일 확인.",
          "[Photomator 지원: App Store와 구매](https://support.pixelmator.com/faq-photomator/general/app-store-and-purchases) — 구독, 평생 라이선스, 모든 기기에 라이선스 하나. 2026년 12월 24일 확인.",
          "[Photomator 지원: 구독 관리](https://support.pixelmator.com/photomator-user-guide/manage-your-photomator-subscription) — 결제 방식과 7일 체험. 2026년 12월 24일 확인.",
          "[Apple 개인정보 처리방침](https://www.apple.com/legal/privacy/en-ww/) — Photomator 페이지에서 연결된 방침. 2026년 12월 24일 확인.",
          "[설명서: 사진 열기·가져오기](https://support.pixelmator.com/photomator-user-guide/get-started/open-a-photo) — 2027년 1월 1일 확인.",
          "[설명서: Auto Enhance](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/ml-enhance) — 2027년 1월 1일 확인.",
          "[설명서: Super Resolution](https://support.pixelmator.com/photomator-user-guide/ai-editing-tools/super-resolution) — 2027년 1월 1일 확인.",
          "[설명서: 일괄 편집](https://support.pixelmator.com/photomator-user-guide/batch-editing/batch-edit-photos) — 2027년 1월 1일 확인.",
          "[FAQ: ML 기능과 필터](https://support.pixelmator.com/faq-photomator/advanced-workflows/using-ml-features-and-filters-effectively-in-photomator) — 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ACDSee Photo Studio Ultimate 리뷰](/ko/power-local-llm/acdsee-photo-studio-ultimate-review) — 로컬 AI와 클라우드 AI를 갖춘 Windows용 사진 관리·RAW 편집 소프트웨어.",
          "[Excire Foto 리뷰](/ko/power-local-llm/excire-foto-review) — AI 검색·선별을 갖춘 Windows·Mac용 사진 관리 앱.",
          "[Mylio Photos 리뷰](/ko/power-local-llm/mylio-photos-review) — 얼굴·텍스트 인식을 갖춘 데스크톱·모바일 사진 라이브러리.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
