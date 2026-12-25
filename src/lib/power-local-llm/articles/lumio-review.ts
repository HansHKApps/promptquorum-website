// Lumio Review: Self-Hosted Photo Gallery With Optional Local AI Tagging
// Slug: lumio-review
// Companion to: immich-review, photoprism-review, librephotos-review, photoview-review
// Sources (all read 2026-12-25, no hands-on testing): lumio-app.de (home, imprint, privacy policy), the markusthiel/lumio GitHub README, LICENSE text in the README,
// docs/ML.md, docs/REQUIREMENTS.md, docs/SELFHOSTING.md and the v1.2.0 release (published 2026-12-22T17:12:44Z). Repository created 2026-05-31; v1.0.0, v1.1.0 and v1.2.0
// were all published on 2026-12-22. HQ: imprint and privacy policy name STRUEX UG, Eberbach, Deutschland (DE). The hosted Lumio Cloud (lumio-cloud.de) was not read.
// Lumio Cloud has a monthly price in EUR on the website; no price figure is quoted in any block, so no currency localisation is needed.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://lumio-app.de",
    "nugget": {
      "angle": "the AI tagging is an optional extra worker",
      "fact": "The ML guide says AI auto-tagging is optional, the standard worker has it disabled, and enabling it needs an extra compose file that downloads the CLIP model on first start.",
      "sourceUrl": "https://github.com/markusthiel/lumio/blob/main/docs/ML.md",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Lumio Review: Self-Hosted Photo Gallery With Optional Local AI Tagging",
    "seoTitle": "Lumio's AI Tagging Is Optional: Check Before Install",
    "intro": "Lumio is a self-hosted photo and video gallery for photographers and studios, run as a set of Docker containers on your own server. An optional extra worker tags uploaded images with the OpenAI CLIP model on your own hardware. This review reflects the Lumio website, its README, ML and requirements guides and the version 1.2.0 release, as read on 25 December 2026; PromptQuorum has not installed or tested Lumio.",
    "metaDescription": "Lumio's CLIP image tagging is an optional extra worker that adds about 4 GB of RAM. Docker setup, source-available FSL licence and what to check first.",
    "twitterDescription": "Lumio's CLIP image tagging is an optional extra worker that adds about 4 GB of RAM. Docker setup, source-available FSL licence and what to check first.",
    "audience": "Photographers, studios and agencies who want to know what Lumio needs to host, what it costs, how the optional local AI tagging works and which claims the sources leave unconfirmed.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lumio review",
    "targetKeywords": [
      "lumio review",
      "self-hosted photo gallery photographers",
      "lumio clip ai tagging",
      "picdrop pixieset alternative self-hosted",
      "lumio docker compose",
      "lumio fsl license"
    ],
    "current_hardware_mentioned": [
      "Linux server (amd64 or arm64)",
      "NVIDIA GPU (optional)"
    ],
    "leadAnswerBlock": "**Lumio (version 1.2.0, released 22 December 2026) is a self-hosted photo and video gallery for photographers and studios, run with Docker Compose, with optional AI tagging that runs locally on your own server.** **The AI part is off by default: the standard worker has it disabled, and it needs an extra worker to switch on.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Lumio send my photos to an AI service?",
        "answer": "According to the ML guide, no: the optional CLIP tagging runs on your own server with no external API call. The first start of the extra worker downloads the model from Hugging Face; after that it runs offline.",
        "bullets": [
          "Runs on a Linux server with Docker Engine 24 or newer and Compose v2, on amd64 or arm64.",
          "Photo galleries alone need about 2 vCPU and 4 GB of RAM, per the requirements guide.",
          "Includes RAW support, video streaming and client proofing with comments and drawn annotations.",
          "Source-available under FSL-1.1, not an OSI open-source license."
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
        "label": "Before You Install Lumio",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Lumio?",
        "anchor": "what-is-lumio"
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
        "label": "Pricing",
        "anchor": "pricing"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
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
            "text": "Lumio is a self-hosted gallery for photographers that you run in Docker, with optional image tagging by a local AI model."
          },
          {
            "type": "plain-terms",
            "text": "You host the gallery yourself, share it with clients for proofing, and can add a worker that tags new uploads with the open CLIP model on your own hardware."
          }
        ],
        "items": [
          "Maintenance: version 1.2.0 was released on 22 December 2026, so no stale-project warning applies; the repository dates from 31 May 2026.",
          "License: FSL-1.1-ALv2, source-available; each version becomes Apache-2.0 two years after its release.",
          "Cost: self-hosting costs only your server per the website; a paid Lumio Cloud also exists.",
          "Maker: the imprint names STRUEX UG in Eberbach, Germany.",
          "Basis: the website, README, guides and release page, read on 25 December 2026, with no hands-on testing."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked Lumio. Speed, tagging quality and privacy statements below are the maker's own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Lumio",
        "content": "**Lumio's AI tagging is an optional extra, not part of the standard install, so decide first whether you need it and whether your server can carry it.**",
        "items": [
          "What the site does not lead with: per the [ML guide](https://github.com/markusthiel/lumio/blob/main/docs/ML.md), auto-tagging is optional and disabled in the standard worker; the homepage we read does not mention it.",
          "Known limit: the [requirements guide](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) adds about 2 vCPU and 4 GB of RAM for tagging, and GPU acceleration needs an NVIDIA card on amd64; on ARM, tagging runs on the CPU.",
          "Be careful: the license is not open source, offering Lumio as a competing hosted service is not permitted, and the [self-hosting guide](https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md) says to take a Postgres dump before every update.",
          "Alternatives: [Immich](/power-local-llm/immich-review), [PhotoPrism](/power-local-llm/photoprism-review) or [LibrePhotos](/power-local-llm/librephotos-review).",
          "What this page adds: the real cost of the optional AI part, the license limits and a comparison with personal photo libraries."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Lumio."
      },
      "overview": {
        "id": "what-is-lumio",
        "title": "What Is Lumio?",
        "content": [
          "**Lumio is a gallery platform for photographers and studios: clients view, like, comment on and annotate photos and videos, while the studio manages galleries, proofing and an optional print shop.** Per the README it runs as Docker containers (a Next.js frontend, a Fastify API, a Python worker, Postgres, Redis and S3-compatible storage); the code is at [markusthiel/lumio](https://github.com/markusthiel/lumio) and the imprint on [lumio-app.de](https://lumio-app.de) names STRUEX UG as the operator.",
          "The optional AI part tags images on upload with the open OpenAI CLIP model (ViT-B-32 by default) in an extra worker on your hardware; tags above a confidence threshold are stored and become searchable, and clients can filter by them."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Lumio has no installer: you clone the repository, fill in a settings file and start it with Docker Compose.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Self-hosted",
            "How to get it": "[github.com/markusthiel/lumio](https://github.com/markusthiel/lumio) (git clone, then docker compose up -d)"
          },
          {
            "Option": "Latest release",
            "How to get it": "[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)"
          },
          {
            "Option": "Website",
            "How to get it": "[lumio-app.de](https://lumio-app.de)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[lumio-app.de/datenschutz](https://lumio-app.de/datenschutz/) (website only)"
          },
          {
            "Option": "AI tagging guide",
            "How to get it": "[docs/ML.md](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)"
          },
          {
            "Option": "Hosted version",
            "How to get it": "[lumio-cloud.de](https://lumio-cloud.de), linked from the website"
          }
        ],
        "note": "Version reviewed: 1.2.0, published on 22 December 2026 per the GitHub release page, the latest upstream release at the time of checking. The README says the first start takes 3 to 5 minutes and that ports 80 and 9000 must be open for the Quick Start. PromptQuorum did not run the install."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "content": [
          "**Lumio needs a Linux server with Docker Engine 24 or newer and Compose v2; memory depends on whether you add video and AI tagging.**"
        ],
        "columns": [
          "Setup",
          "CPU",
          "RAM"
        ],
        "rows": [
          {
            "Setup": "Photos only, one studio",
            "CPU": "2 vCPU",
            "RAM": "4 GB"
          },
          {
            "Setup": "One studio with video",
            "CPU": "4 vCPU",
            "RAM": "8 GB"
          },
          {
            "Setup": "Add AI auto-tagging",
            "CPU": "+2 vCPU",
            "RAM": "+4 GB"
          },
          {
            "Setup": "Several studios, hosted",
            "CPU": "8 vCPU",
            "RAM": "16 GB"
          }
        ],
        "note": "Per the requirements guide: amd64 and arm64 are both supported, about 5 GB of disk for system and images (about 7 GB with the AI worker), and ports 80 and 443 open. The ML guide quotes 1 to 3 seconds per image on a CPU and 50 to 200 milliseconds on a GPU; PromptQuorum measured neither."
      },
      "pricing": {
        "id": "pricing",
        "title": "Pricing",
        "content": [
          "**Self-hosting Lumio costs only your server, per the website; the code is under FSL-1.1-ALv2.**"
        ],
        "columns": [
          "Item",
          "Cost"
        ],
        "rows": [
          {
            "Item": "Self-hosted Lumio",
            "Cost": "No license fee (FSL-1.1-ALv2)"
          },
          {
            "Item": "Your server and storage",
            "Cost": "Your own cost"
          },
          {
            "Item": "Lumio Cloud",
            "Cost": "Monthly subscription, see the website"
          },
          {
            "Item": "Competing hosted offering",
            "Cost": "Commercial license on request"
          }
        ],
        "note": "Read on 25 December 2026. The README says individuals, studios and agencies may use and modify Lumio for their own business; building a competing hosted service for third parties is not permitted without a commercial license."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the Lumio website, README or guides; none has been tested.**"
        ],
        "items": [
          "**Galleries and proofing.** Clients can like, tag with colors, rate, comment and draw annotations on photos and on video, with per-gallery whitelabel branding.",
          "**RAW and video.** RAW formats such as CR3, NEF, ARW and DNG are read through LibRaw, and video streams with adaptive bitrate.",
          "**AI auto-tagging.** CLIP tags are suggested on upload, filtered by a confidence threshold you set, and clients can filter by tag.",
          "**Print shop.** Prints, canvases and photo books can be sold from a gallery, with optional Stripe payment.",
          "**Security.** The README lists expiring and password-protected share links, an audit log, two-factor authentication and an Art. 28 GDPR data processing agreement.",
          "**Integrations.** Signed webhooks notify other tools, and the website mentions a Lightroom and Capture One export workflow."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The ML guide says CLIP runs locally on your server with no external API call, and that the model runs offline once it is downloaded.** The first start of the AI worker downloads the model (about 150 MB) from Hugging Face.",
          "The privacy policy on lumio-app.de covers only the information website and its contact form, not installations you run yourself. Options you switch on, such as Stripe payments in the print shop or webhooks, send data to those services."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are statements from the maker's documents; PromptQuorum has not audited the code or the network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Photographers and studios** who want to share proofing galleries from their own server instead of paying a hosted gallery service.",
          "**Agencies** that run galleries for their own clients and can handle Docker, backups and updates.",
          "**Self-hosters curious about local AI tagging** who have spare server memory for the extra worker."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Tagging quality.** PromptQuorum ran no images through the CLIP worker, so tag accuracy is untested.",
          "**Maturity.** The repository dates from 31 May 2026, and v1.0.0 to v1.2.0 were all published on 22 December 2026.",
          "**Lumio Cloud.** The hosted service at lumio-cloud.de was not read for this review.",
          "**Running costs.** Backups, updates and storage are yours to manage, per the website; PromptQuorum did not test them."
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
            "App": "[Immich](/power-local-llm/immich-review)",
            "Platforms": "Linux server, iOS, Android, web",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Personal library with phone backup and smart search"
          },
          {
            "App": "[PhotoPrism](/power-local-llm/photoprism-review)",
            "Platforms": "Linux, macOS, Windows, web",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Personal library with local labels and faces"
          },
          {
            "App": "[LibrePhotos](/power-local-llm/librephotos-review)",
            "Platforms": "Windows, Mac, Linux, web",
            "Price / license": "Free / MIT",
            "Key difference": "Library with faces, captions and semantic search"
          },
          {
            "App": "[Photoview](/power-local-llm/photoview-review)",
            "Platforms": "Linux, web",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Folder-based gallery with face recognition"
          }
        ],
        "note": "These tools organize your own library; Lumio is built to share galleries with clients. Confirm each app's current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Lumio need a GPU?",
            "a": "No. The ML guide says tagging on a CPU takes about 1 to 3 seconds per image; an NVIDIA GPU is optional and also speeds up video transcoding."
          },
          {
            "q": "Can I run Lumio for my own clients?",
            "a": "Yes. The README permits studios and agencies to run Lumio for their own business and clients; a competing hosted offering for third parties needs a commercial license."
          },
          {
            "q": "Where are my photos stored?",
            "a": "In S3-compatible storage: the bundled RustFS, or an external provider such as Cloudflare R2, Backblaze B2, Wasabi or Hetzner Object Storage, per the README."
          },
          {
            "q": "Does it run on a Raspberry Pi or an Apple Silicon Mac?",
            "a": "The requirements guide lists arm64 as fully supported, including a Raspberry Pi 5; Docker Desktop on an M-series Mac is suggested for testing, not production."
          },
          {
            "q": "What is the latest version of Lumio?",
            "a": "The latest release on GitHub is [v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0), published on 22 December 2026. Checked on 25 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Lumio is a self-hosted gallery platform for photographers that, per its documents, adds optional local AI tagging with the open CLIP model and keeps your photos on your own server. It is released often and documents its requirements openly. Against that, the AI part is an extra worker that costs about 4 GB of RAM, the license is source-available rather than open source, the repository dates from May 2026 and PromptQuorum tested none of it. It suits photographers and studios who can run Docker and want client proofing from their own server; people who only want a personal photo library can compare [Immich](/power-local-llm/immich-review) or [PhotoPrism](/power-local-llm/photoprism-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Lumio website](https://lumio-app.de) — product description, hosting options and imprint, checked 25 December 2026.",
          "[Lumio on GitHub](https://github.com/markusthiel/lumio) — README, license summary, features and install steps, checked 25 December 2026.",
          "[AI tagging guide](https://github.com/markusthiel/lumio/blob/main/docs/ML.md) and [requirements guide](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) — CLIP setup, memory and disk needs.",
          "[Lumio v1.2.0 release](https://github.com/markusthiel/lumio/releases/tag/v1.2.0) — release date and changes.",
          "[Lumio privacy policy](https://lumio-app.de/datenschutz/) — scope limited to the website."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Immich Review](/power-local-llm/immich-review) — a self-hosted photo library with phone backup and smart search.",
          "[PhotoPrism Review](/power-local-llm/photoprism-review) — a self-hosted library with local AI labels and face recognition.",
          "[LibrePhotos Review](/power-local-llm/librephotos-review) — a self-hosted photo manager with semantic search.",
          "[Photoview Review](/power-local-llm/photoview-review) — a folder-based self-hosted photo gallery."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Lumio Review: Self-Hosted Photo Gallery With Optional Local AI Tagging",
      "description": "Lumio review: a self-hosted photo and video gallery with an optional local CLIP tagging worker. Requirements, Docker setup, license, privacy and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/lumio-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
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
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Photographers and studios evaluating a self-hosted client gallery with optional local AI tagging"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Lumio"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted photo gallery"
        },
        {
          "@type": "Thing",
          "name": "CLIP image tagging"
        },
        {
          "@type": "Thing",
          "name": "Docker Compose"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lumio-review"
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
          "name": "Lumio Review",
          "item": "https://www.promptquorum.com/power-local-llm/lumio-review"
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
    "theme": "Image & Video Generation",
    "title": "Lumio-Rezension: Selbst gehostete Fotogalerie mit optionaler lokaler KI-Verschlagwortung",
    "seoTitle": "Lumios KI-Tagging ist optional: Das vorab prüfen",
    "intro": "Lumio ist eine selbst gehostete Foto- und Videogalerie für Fotografen und Studios, die als Satz von Docker-Containern auf dem eigenen Server läuft. Ein optionaler Zusatz-Worker versieht hochgeladene Bilder mit dem Modell OpenAI CLIP auf der eigenen Hardware mit Schlagwörtern. Diese Rezension gibt Website, README, ML- und Anforderungsanleitung sowie das Release 1.2.0 wieder, gelesen am 25. Dezember 2026; PromptQuorum hat Lumio weder installiert noch getestet.",
    "metaDescription": "Lumios CLIP-Bildtagging ist ein optionaler Zusatz-Worker mit rund 4 GB mehr RAM. Docker-Setup, FSL-Lizenz, Quellcode einsehbar und was vorab zu prüfen ist.",
    "twitterDescription": "Lumios CLIP-Bildtagging ist ein optionaler Zusatz-Worker mit rund 4 GB mehr RAM. Docker-Setup, FSL-Lizenz, Quellcode einsehbar und was vorab zu prüfen ist.",
    "audience": "Fotografen, Studios und Agenturen, die wissen möchten, was Lumio zum Hosten braucht, was es kostet, wie die optionale lokale KI-Verschlagwortung arbeitet und welche Aussagen die Quellen unbestätigt lassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lumio Rezension",
    "targetKeywords": [
      "lumio rezension",
      "selbst gehostete fotogalerie fotografen",
      "lumio clip ki tagging",
      "picdrop pixieset alternative selbst gehostet",
      "lumio docker compose",
      "lumio fsl lizenz"
    ],
    "current_hardware_mentioned": [
      "Linux server (amd64 or arm64)",
      "NVIDIA GPU (optional)"
    ],
    "leadAnswerBlock": "**Lumio (Version 1.2.0, veröffentlicht am 22. Dezember 2026) ist eine selbst gehostete Foto- und Videogalerie für Fotografen und Studios, die mit Docker Compose läuft und eine optionale KI-Verschlagwortung bietet, die lokal auf dem eigenen Server arbeitet.** **Der KI-Teil ist standardmäßig aus: Der Standard-Worker hat ihn deaktiviert, und zum Einschalten braucht es einen Zusatz-Worker.**",
    "quickAnswerTop": {
      "de": {
        "question": "Schickt Lumio meine Fotos an einen KI-Dienst?",
        "answer": "Laut ML-Anleitung nein: Das optionale CLIP-Tagging läuft auf dem eigenen Server ohne externen API-Aufruf. Beim ersten Start des Zusatz-Workers wird das Modell von Hugging Face geladen; danach arbeitet es offline.",
        "bullets": [
          "Läuft auf einem Linux-Server mit Docker Engine 24 oder neuer und Compose v2, auf amd64 oder arm64.",
          "Reine Fotogalerien brauchen laut Anforderungsanleitung etwa 2 vCPU und 4 GB RAM.",
          "Bietet RAW-Unterstützung, Video-Streaming und Kunden-Proofing mit Kommentaren und gezeichneten Anmerkungen.",
          "Quellcode einsehbar unter FSL-1.1, aber keine OSI-Open-Source-Lizenz."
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
        "label": "Bevor Sie Lumio installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Lumio?",
        "anchor": "what-is-lumio"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Preise",
        "anchor": "pricing"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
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
            "text": "Lumio ist eine selbst gehostete Galerie für Fotografen, die in Docker läuft und optional Bilder mit einem lokalen KI-Modell verschlagwortet."
          },
          {
            "type": "plain-terms",
            "text": "Sie hosten die Galerie selbst, teilen sie mit Kunden zur Auswahl und können einen Worker ergänzen, der neue Uploads mit dem offenen CLIP-Modell auf der eigenen Hardware verschlagwortet."
          }
        ],
        "items": [
          "Pflege: Version 1.2.0 erschien am 22. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt; das Repository stammt vom 31. Mai 2026.",
          "Lizenz: FSL-1.1-ALv2, Quellcode einsehbar; jede Version wird zwei Jahre nach Veröffentlichung zu Apache-2.0.",
          "Kosten: Selbst hosten kostet laut Website nur den Server; es gibt auch das kostenpflichtige Lumio Cloud.",
          "Anbieter: Das Impressum nennt die STRUEX UG in Eberbach, Deutschland.",
          "Grundlage: Website, README, Anleitungen und Release-Seite, gelesen am 25. Dezember 2026, ohne eigenen Praxistest."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Lumio weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Tagging-Qualität und Datenschutz unten sind die des Herstellers."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Lumio installieren",
        "content": "**Lumios KI-Tagging ist ein optionales Extra und nicht Teil der Standardinstallation. Entscheiden Sie daher zuerst, ob Sie es brauchen und ob Ihr Server es tragen kann.**",
        "items": [
          "Was die Website nicht vorn nennt: Laut [ML-Anleitung](https://github.com/markusthiel/lumio/blob/main/docs/ML.md) ist das Auto-Tagging optional und im Standard-Worker deaktiviert; die gelesene Startseite erwähnt es nicht.",
          "Bekannte Grenze: Die [Anforderungsanleitung](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) rechnet für das Tagging etwa 2 vCPU und 4 GB RAM zusätzlich; GPU-Beschleunigung braucht eine NVIDIA-Karte unter amd64, auf ARM läuft das Tagging auf der CPU.",
          "Vorsicht: Die Lizenz ist nicht Open Source, Lumio als konkurrierenden Hosting-Dienst anzubieten ist nicht erlaubt, und laut [Self-Hosting-Anleitung](https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md) sollten Sie vor jedem Update einen Postgres-Dump anlegen.",
          "Alternativen: [Immich](/de/power-local-llm/immich-review), [PhotoPrism](/de/power-local-llm/photoprism-review) oder [LibrePhotos](/de/power-local-llm/librephotos-review).",
          "Was diese Seite ergänzt: die tatsächlichen Kosten des optionalen KI-Teils, die Lizenzgrenzen und einen Vergleich mit persönlichen Fotobibliotheken."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Lumio nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-lumio",
        "title": "Was ist Lumio?",
        "content": [
          "**Lumio ist eine Galerieplattform für Fotografen und Studios: Kunden sehen Fotos und Videos an, markieren sie, kommentieren und zeichnen Anmerkungen, während das Studio Galerien, Proofing und einen optionalen Printshop verwaltet.** Laut README läuft sie als Docker-Container (Next.js-Frontend, Fastify-API, Python-Worker, Postgres, Redis und S3-kompatibler Speicher); der Code liegt bei [markusthiel/lumio](https://github.com/markusthiel/lumio), und das Impressum auf [lumio-app.de](https://lumio-app.de) nennt die STRUEX UG als Betreiber.",
          "Der optionale KI-Teil versieht Bilder beim Upload mit dem offenen Modell OpenAI CLIP (standardmäßig ViT-B-32) in einem Zusatz-Worker auf Ihrer Hardware; Schlagwörter über einer Konfidenzschwelle werden gespeichert und durchsuchbar, und Kunden können danach filtern."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Lumio hat keinen Installer: Sie klonen das Repository, füllen eine Einstellungsdatei aus und starten es mit Docker Compose.**"
        ],
        "columns": [
          "Option",
          "Bezugsquelle"
        ],
        "rows": [
          {
            "Option": "Selbst gehostet",
            "Bezugsquelle": "[github.com/markusthiel/lumio](https://github.com/markusthiel/lumio) (git clone, dann docker compose up -d)"
          },
          {
            "Option": "Neuestes Release",
            "Bezugsquelle": "[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)"
          },
          {
            "Option": "Website",
            "Bezugsquelle": "[lumio-app.de](https://lumio-app.de)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezugsquelle": "[lumio-app.de/datenschutz](https://lumio-app.de/datenschutz/) (nur Website)"
          },
          {
            "Option": "Anleitung KI-Tagging",
            "Bezugsquelle": "[docs/ML.md](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)"
          },
          {
            "Option": "Gehostete Version",
            "Bezugsquelle": "[lumio-cloud.de](https://lumio-cloud.de), von der Website verlinkt"
          }
        ],
        "note": "Geprüfte Version: 1.2.0, laut GitHub-Release-Seite am 22. Dezember 2026 veröffentlicht und zum Prüfzeitpunkt das neueste Upstream-Release. Laut README dauert der erste Start 3 bis 5 Minuten, und für den Quick Start müssen die Ports 80 und 9000 offen sein. PromptQuorum hat die Installation nicht ausgeführt."
      },
      "requirements": {
        "id": "requirements",
        "title": "Anforderungen",
        "content": [
          "**Lumio braucht einen Linux-Server mit Docker Engine 24 oder neuer und Compose v2; der Speicherbedarf hängt davon ab, ob Sie Video und KI-Tagging ergänzen.**"
        ],
        "columns": [
          "Setup",
          "CPU",
          "RAM"
        ],
        "rows": [
          {
            "Setup": "Nur Fotos, ein Studio",
            "CPU": "2 vCPU",
            "RAM": "4 GB"
          },
          {
            "Setup": "Ein Studio mit Video",
            "CPU": "4 vCPU",
            "RAM": "8 GB"
          },
          {
            "Setup": "KI-Auto-Tagging dazu",
            "CPU": "+2 vCPU",
            "RAM": "+4 GB"
          },
          {
            "Setup": "Mehrere Studios, gehostet",
            "CPU": "8 vCPU",
            "RAM": "16 GB"
          }
        ],
        "note": "Laut Anforderungsanleitung: amd64 und arm64 werden unterstützt, etwa 5 GB Platte für System und Bilder (etwa 7 GB mit KI-Worker), Ports 80 und 443 offen. Die ML-Anleitung nennt 1 bis 3 Sekunden pro Bild auf der CPU und 50 bis 200 Millisekunden auf einer GPU; PromptQuorum hat beides nicht gemessen."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preise",
        "content": [
          "**Selbst hosten kostet laut Website nur Ihren Server; der Code steht unter FSL-1.1-ALv2.**"
        ],
        "columns": [
          "Posten",
          "Kosten"
        ],
        "rows": [
          {
            "Posten": "Selbst gehostetes Lumio",
            "Kosten": "Keine Lizenzgebühr (FSL-1.1-ALv2)"
          },
          {
            "Posten": "Ihr Server und Speicher",
            "Kosten": "Ihre eigenen Kosten"
          },
          {
            "Posten": "Lumio Cloud",
            "Kosten": "Monatsabo, siehe Website"
          },
          {
            "Posten": "Konkurrierendes Hosting-Angebot",
            "Kosten": "Kommerzielle Lizenz auf Anfrage"
          }
        ],
        "note": "Gelesen am 25. Dezember 2026. Laut README dürfen Einzelpersonen, Studios und Agenturen Lumio für das eigene Geschäft nutzen und ändern; einen konkurrierenden Hosting-Dienst für Dritte aufzubauen ist ohne kommerzielle Lizenz nicht erlaubt."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten stammt aus Website, README oder Anleitungen von Lumio; keiner wurde getestet.**"
        ],
        "items": [
          "**Galerien und Proofing.** Kunden können Bilder liken, mit Farben markieren, bewerten, kommentieren und auf Fotos und Videos Anmerkungen zeichnen, mit Whitelabel-Branding pro Galerie.",
          "**RAW und Video.** RAW-Formate wie CR3, NEF, ARW und DNG werden über LibRaw gelesen, Videos mit adaptiver Bitrate gestreamt.",
          "**KI-Auto-Tagging.** CLIP-Schlagwörter werden beim Upload vorgeschlagen, nach einer von Ihnen gesetzten Konfidenzschwelle gefiltert, und Kunden können nach Schlagwort filtern.",
          "**Printshop.** Abzüge, Leinwände und Fotobücher lassen sich aus einer Galerie verkaufen, optional mit Stripe-Zahlung.",
          "**Sicherheit.** Das README nennt Freigabelinks mit Ablauf und Passwort, ein Audit-Log, Zwei-Faktor-Authentifizierung und einen elektronisch signierbaren Auftragsverarbeitungsvertrag nach Art. 28 DSGVO.",
          "**Integrationen.** Signierte Webhooks informieren andere Werkzeuge, und die Website nennt einen Export-Workflow für Lightroom und Capture One."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut ML-Anleitung läuft CLIP lokal auf Ihrem Server ohne externen API-Aufruf, und das Modell arbeitet offline, sobald es geladen ist.** Beim ersten Start des KI-Workers wird das Modell (rund 150 MB) von Hugging Face geladen.",
          "Die Datenschutzerklärung auf lumio-app.de gilt nur für die Informationswebsite und ihr Kontaktformular, nicht für Installationen, die Sie selbst betreiben. Optionen, die Sie einschalten, etwa Stripe-Zahlungen im Printshop oder Webhooks, senden Daten an diese Dienste."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Aussagen aus den Unterlagen des Herstellers; PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Fotografen und Studios,** die Proofing-Galerien von einem eigenen Server teilen möchten, statt einen gehosteten Galeriedienst zu bezahlen.",
          "**Agenturen,** die Galerien für eigene Kunden betreiben und Docker, Backups und Updates beherrschen.",
          "**Selbst-Hoster mit Interesse an lokaler KI-Verschlagwortung,** die Serverspeicher für den Zusatz-Worker übrig haben."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tagging-Qualität.** PromptQuorum hat keine Bilder durch den CLIP-Worker laufen lassen, die Treffsicherheit der Schlagwörter ist ungetestet.",
          "**Reife.** Das Repository stammt vom 31. Mai 2026, und v1.0.0 bis v1.2.0 wurden alle am 22. Dezember 2026 veröffentlicht.",
          "**Lumio Cloud.** Der gehostete Dienst auf lumio-cloud.de wurde für diese Rezension nicht gelesen.",
          "**Betriebsaufwand.** Backups, Updates und Speicher verwalten Sie laut Website selbst; PromptQuorum hat sie nicht getestet."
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
            "App": "[Immich](/de/power-local-llm/immich-review)",
            "Plattformen": "Linux-Server, iOS, Android, Web",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Persönliche Bibliothek mit Handy-Backup und Smart Search"
          },
          {
            "App": "[PhotoPrism](/de/power-local-llm/photoprism-review)",
            "Plattformen": "Linux, macOS, Windows, Web",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Hauptunterschied": "Persönliche Bibliothek mit lokalen Labels und Gesichtern"
          },
          {
            "App": "[LibrePhotos](/de/power-local-llm/librephotos-review)",
            "Plattformen": "Windows, Mac, Linux, Web",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Bibliothek mit Gesichtern, Bildtexten, semantischer Suche"
          },
          {
            "App": "[Photoview](/de/power-local-llm/photoview-review)",
            "Plattformen": "Linux, Web",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Ordnerbasierte Galerie mit Gesichtserkennung"
          }
        ],
        "note": "Diese Werkzeuge ordnen Ihre eigene Bibliothek; Lumio ist dafür gebaut, Galerien mit Kunden zu teilen. Prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite der App."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Braucht Lumio eine GPU?",
            "a": "Nein. Laut ML-Anleitung dauert das Tagging auf der CPU etwa 1 bis 3 Sekunden pro Bild; eine NVIDIA-GPU ist optional und beschleunigt auch die Videotranskodierung."
          },
          {
            "q": "Darf ich Lumio für meine eigenen Kunden betreiben?",
            "a": "Ja. Das README erlaubt Studios und Agenturen, Lumio für das eigene Geschäft und die eigenen Kunden zu betreiben; ein konkurrierendes Hosting-Angebot für Dritte braucht eine kommerzielle Lizenz."
          },
          {
            "q": "Wo liegen meine Fotos?",
            "a": "In S3-kompatiblem Speicher: dem mitgelieferten RustFS oder einem externen Anbieter wie Cloudflare R2, Backblaze B2, Wasabi oder Hetzner Object Storage, laut README."
          },
          {
            "q": "Läuft es auf einem Raspberry Pi oder einem Mac mit Apple Silicon?",
            "a": "Die Anforderungsanleitung nennt arm64 als voll unterstützt, auch einen Raspberry Pi 5; Docker Desktop auf einem M-Mac wird zum Testen empfohlen, nicht für den Produktivbetrieb."
          },
          {
            "q": "Was ist die neueste Version von Lumio?",
            "a": "Die neueste Version auf GitHub ist [v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0), veröffentlicht am 22. Dezember 2026. Geprüft am 25. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Lumio ist eine selbst gehostete Galerieplattform für Fotografen, die laut ihren Unterlagen eine optionale lokale KI-Verschlagwortung mit dem offenen Modell CLIP ergänzt und Ihre Fotos auf dem eigenen Server hält. Sie erscheint oft neu und beschreibt ihre Anforderungen offen. Dagegen ist der KI-Teil ein Zusatz-Worker, der etwa 4 GB RAM kostet, die Lizenz ist einsehbar statt Open Source, das Repository stammt vom Mai 2026, und PromptQuorum hat nichts davon getestet. Sie eignet sich für Fotografen und Studios, die Docker betreiben können und Kunden-Proofing vom eigenen Server wollen; wer nur eine persönliche Fotobibliothek sucht, kann [Immich](/de/power-local-llm/immich-review) oder [PhotoPrism](/de/power-local-llm/photoprism-review) vergleichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Lumio-Website](https://lumio-app.de) — Produktbeschreibung, Hosting-Optionen und Impressum, geprüft am 25. Dezember 2026.",
          "[Lumio auf GitHub](https://github.com/markusthiel/lumio) — README, Lizenzübersicht, Funktionen und Installationsschritte, geprüft am 25. Dezember 2026.",
          "[Anleitung KI-Tagging](https://github.com/markusthiel/lumio/blob/main/docs/ML.md) und [Anforderungsanleitung](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) — CLIP-Einrichtung, Speicher- und Plattenbedarf.",
          "[Lumio-Release v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0) — Veröffentlichungsdatum und Änderungen.",
          "[Lumio-Datenschutzerklärung](https://lumio-app.de/datenschutz/) — Geltungsbereich nur die Website."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Immich-Rezension](/de/power-local-llm/immich-review) — eine selbst gehostete Fotobibliothek mit Handy-Backup und Smart Search.",
          "[PhotoPrism-Rezension](/de/power-local-llm/photoprism-review) — eine selbst gehostete Bibliothek mit lokalen KI-Labels und Gesichtserkennung.",
          "[LibrePhotos-Rezension](/de/power-local-llm/librephotos-review) — eine selbst gehostete Fotoverwaltung mit semantischer Suche.",
          "[Photoview-Rezension](/de/power-local-llm/photoview-review) — eine ordnerbasierte, selbst gehostete Fotogalerie."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Reseña de Lumio: galería de fotos autoalojada con etiquetado opcional de IA local",
    "seoTitle": "El etiquetado con IA de Lumio es opcional: qué revisar",
    "intro": "Lumio es una galería de fotos y vídeos autoalojada para fotógrafos y estudios, que se ejecuta como un conjunto de contenedores Docker en tu propio servidor. Un worker adicional opcional etiqueta las imágenes subidas con el modelo OpenAI CLIP en tu propio hardware. Esta reseña refleja el sitio web, el README, las guías de ML y de requisitos y la versión 1.2.0, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Lumio.",
    "metaDescription": "El etiquetado de imágenes con CLIP de Lumio es un worker opcional que añade unos 4 GB de RAM. Instalación con Docker, licencia FSL y qué revisar antes.",
    "twitterDescription": "El etiquetado de imágenes con CLIP de Lumio es un worker opcional que añade unos 4 GB de RAM. Instalación con Docker, licencia FSL y qué revisar antes.",
    "audience": "Fotógrafos, estudios y agencias que quieren saber qué necesita Lumio para alojarse, cuánto cuesta, cómo funciona el etiquetado opcional con IA local y qué afirmaciones las fuentes no confirman.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Lumio",
    "targetKeywords": [
      "reseña lumio",
      "galería de fotos autoalojada fotógrafos",
      "lumio etiquetado ia clip",
      "alternativa a picdrop pixieset autoalojada",
      "lumio docker compose",
      "lumio licencia fsl"
    ],
    "current_hardware_mentioned": [
      "Linux server (amd64 or arm64)",
      "NVIDIA GPU (optional)"
    ],
    "leadAnswerBlock": "**Lumio (versión 1.2.0, publicada el 22 de diciembre de 2026) es una galería de fotos y vídeos autoalojada para fotógrafos y estudios, que se ejecuta con Docker Compose y ofrece un etiquetado opcional con IA que funciona en local en tu propio servidor.** **La parte de IA viene desactivada: el worker estándar la tiene deshabilitada y para activarla hace falta un worker adicional.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Lumio envía mis fotos a un servicio de IA?",
        "answer": "Según la guía de ML, no: el etiquetado opcional con CLIP se ejecuta en tu propio servidor, sin llamadas a una API externa. El primer arranque del worker adicional descarga el modelo de Hugging Face; después funciona sin conexión.",
        "bullets": [
          "Se ejecuta en un servidor Linux con Docker Engine 24 o posterior y Compose v2, en amd64 o arm64.",
          "Las galerías de fotos solas necesitan unas 2 vCPU y 4 GB de RAM, según la guía de requisitos.",
          "Incluye compatibilidad con RAW, streaming de vídeo y revisión con clientes con comentarios y anotaciones dibujadas.",
          "Código disponible bajo FSL-1.1, no una licencia de código abierto de la OSI."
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
        "label": "Antes de instalar Lumio",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Lumio?",
        "anchor": "what-is-lumio"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Precios",
        "anchor": "pricing"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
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
            "text": "Lumio es una galería autoalojada para fotógrafos que se ejecuta en Docker, con etiquetado opcional de imágenes mediante un modelo de IA local."
          },
          {
            "type": "plain-terms",
            "text": "Alojas tú la galería, la compartes con los clientes para elegir fotos y puedes añadir un worker que etiqueta las nuevas subidas con el modelo abierto CLIP en tu propio hardware."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.2.0 salió el 22 de diciembre de 2026, así que no se aplica ningún aviso de proyecto abandonado; el repositorio es del 31 de mayo de 2026.",
          "Licencia: FSL-1.1-ALv2, código disponible; cada versión pasa a Apache-2.0 dos años después de su publicación.",
          "Coste: alojarlo tú solo cuesta el servidor, según el sitio web; también existe Lumio Cloud, de pago.",
          "Responsable: el aviso legal nombra a STRUEX UG, en Eberbach, Alemania.",
          "Base: el sitio web, el README, las guías y la página de la versión, leídos el 25 de diciembre de 2026, sin pruebas propias."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido Lumio. Las afirmaciones sobre velocidad, calidad del etiquetado y privacidad son del propio creador."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Lumio",
        "content": "**El etiquetado con IA de Lumio es un extra opcional que no forma parte de la instalación estándar, así que decide primero si lo necesitas y si tu servidor puede con él.**",
        "items": [
          "Lo que el sitio no destaca: según la [guía de ML](https://github.com/markusthiel/lumio/blob/main/docs/ML.md), el etiquetado automático es opcional y está desactivado en el worker estándar; la página de inicio que leímos no lo menciona.",
          "Límite conocido: la [guía de requisitos](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) suma unas 2 vCPU y 4 GB de RAM para el etiquetado, y la aceleración por GPU exige una tarjeta NVIDIA en amd64; en ARM el etiquetado va en la CPU.",
          "Cuidado: la licencia no es de código abierto, ofrecer Lumio como servicio alojado competidor no está permitido y la [guía de autoalojamiento](https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md) pide hacer un volcado de Postgres antes de cada actualización.",
          "Alternativas: [Immich](/es/power-local-llm/immich-review), [PhotoPrism](/es/power-local-llm/photoprism-review) o [LibrePhotos](/es/power-local-llm/librephotos-review).",
          "Lo que añade esta página: el coste real de la parte opcional de IA, los límites de la licencia y una comparación con bibliotecas de fotos personales."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Lumio."
      },
      "overview": {
        "id": "what-is-lumio",
        "title": "¿Qué es Lumio?",
        "content": [
          "**Lumio es una plataforma de galerías para fotógrafos y estudios: los clientes ven, marcan con me gusta, comentan y anotan fotos y vídeos, mientras el estudio gestiona galerías, revisión y una tienda de impresión opcional.** Según el README se ejecuta como contenedores Docker (un frontend Next.js, una API Fastify, un worker en Python, Postgres, Redis y almacenamiento compatible con S3); el código está en [markusthiel/lumio](https://github.com/markusthiel/lumio) y el aviso legal de [lumio-app.de](https://lumio-app.de) nombra a STRUEX UG como operador.",
          "La parte opcional de IA etiqueta las imágenes al subirlas con el modelo abierto OpenAI CLIP (ViT-B-32 por defecto) en un worker adicional de tu hardware; las etiquetas que superan un umbral de confianza se guardan y se pueden buscar, y los clientes pueden filtrar por ellas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Lumio no tiene instalador: clonas el repositorio, rellenas un archivo de ajustes y lo arrancas con Docker Compose.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Autoalojado",
            "Cómo conseguirlo": "[github.com/markusthiel/lumio](https://github.com/markusthiel/lumio) (git clone y luego docker compose up -d)"
          },
          {
            "Opción": "Última versión",
            "Cómo conseguirlo": "[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[lumio-app.de](https://lumio-app.de)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[lumio-app.de/datenschutz](https://lumio-app.de/datenschutz/) (solo el sitio web)"
          },
          {
            "Opción": "Guía del etiquetado con IA",
            "Cómo conseguirlo": "[docs/ML.md](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)"
          },
          {
            "Opción": "Versión alojada",
            "Cómo conseguirlo": "[lumio-cloud.de](https://lumio-cloud.de), enlazada desde el sitio web"
          }
        ],
        "note": "Versión revisada: 1.2.0, publicada el 22 de diciembre de 2026 según la página de versiones de GitHub, la más reciente del proyecto en el momento de la consulta. El README dice que el primer arranque tarda de 3 a 5 minutos y que los puertos 80 y 9000 deben estar abiertos en el Quick Start. PromptQuorum no ejecutó la instalación."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**Lumio necesita un servidor Linux con Docker Engine 24 o posterior y Compose v2; la memoria depende de si añades vídeo y etiquetado con IA.**"
        ],
        "columns": [
          "Configuración",
          "CPU",
          "RAM"
        ],
        "rows": [
          {
            "Configuración": "Solo fotos, un estudio",
            "CPU": "2 vCPU",
            "RAM": "4 GB"
          },
          {
            "Configuración": "Un estudio con vídeo",
            "CPU": "4 vCPU",
            "RAM": "8 GB"
          },
          {
            "Configuración": "Añadir etiquetado con IA",
            "CPU": "+2 vCPU",
            "RAM": "+4 GB"
          },
          {
            "Configuración": "Varios estudios, alojado",
            "CPU": "8 vCPU",
            "RAM": "16 GB"
          }
        ],
        "note": "Según la guía de requisitos: se admiten amd64 y arm64, unos 5 GB de disco para el sistema y las imágenes (unos 7 GB con el worker de IA) y los puertos 80 y 443 abiertos. La guía de ML cita de 1 a 3 segundos por imagen en CPU y de 50 a 200 milisegundos en GPU; PromptQuorum no midió ninguna de las dos."
      },
      "pricing": {
        "id": "pricing",
        "title": "Precios",
        "content": [
          "**Alojar Lumio tú mismo solo cuesta tu servidor, según el sitio web; el código está bajo FSL-1.1-ALv2.**"
        ],
        "columns": [
          "Concepto",
          "Coste"
        ],
        "rows": [
          {
            "Concepto": "Lumio autoalojado",
            "Coste": "Sin tarifa de licencia (FSL-1.1-ALv2)"
          },
          {
            "Concepto": "Tu servidor y almacenamiento",
            "Coste": "Coste propio"
          },
          {
            "Concepto": "Lumio Cloud",
            "Coste": "Suscripción mensual, ver el sitio web"
          },
          {
            "Concepto": "Oferta alojada competidora",
            "Coste": "Licencia comercial bajo petición"
          }
        ],
        "note": "Consultado el 25 de diciembre de 2026. Según el README, particulares, estudios y agencias pueden usar y modificar Lumio para su propio negocio; crear un servicio alojado competidor para terceros no está permitido sin una licencia comercial."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto de abajo procede del sitio web, el README o las guías de Lumio; ninguno se ha probado.**"
        ],
        "items": [
          "**Galerías y revisión.** Los clientes pueden dar me gusta, marcar con colores, puntuar, comentar y dibujar anotaciones en fotos y en vídeo, con marca blanca por galería.",
          "**RAW y vídeo.** Los formatos RAW como CR3, NEF, ARW y DNG se leen mediante LibRaw, y el vídeo se emite con tasa de bits adaptativa.",
          "**Etiquetado automático con IA.** Se sugieren etiquetas CLIP al subir, filtradas por un umbral de confianza que tú fijas, y los clientes pueden filtrar por etiqueta.",
          "**Tienda de impresión.** Se pueden vender impresiones, lienzos y fotolibros desde una galería, con pago opcional por Stripe.",
          "**Seguridad.** El README menciona enlaces para compartir con caducidad y contraseña, un registro de auditoría, autenticación de dos factores y un contrato de encargo de tratamiento del art. 28 del RGPD que se firma electrónicamente.",
          "**Integraciones.** Los webhooks firmados avisan a otras herramientas, y el sitio web menciona un flujo de exportación para Lightroom y Capture One."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La guía de ML dice que CLIP se ejecuta en local en tu servidor, sin llamadas a una API externa, y que el modelo funciona sin conexión una vez descargado.** El primer arranque del worker de IA descarga el modelo (unos 150 MB) de Hugging Face.",
          "La política de privacidad de lumio-app.de cubre solo el sitio web informativo y su formulario de contacto, no las instalaciones que ejecutas tú. Las opciones que activas, como los pagos con Stripe en la tienda de impresión o los webhooks, envían datos a esos servicios."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones de los documentos del creador; PromptQuorum no ha auditado el código ni el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Fotógrafos y estudios** que quieren compartir galerías de revisión desde su propio servidor en lugar de pagar un servicio de galerías alojado.",
          "**Agencias** que gestionan galerías para sus propios clientes y pueden encargarse de Docker, las copias de seguridad y las actualizaciones.",
          "**Aficionados al autoalojamiento interesados en el etiquetado con IA local** que tienen memoria de servidor de sobra para el worker adicional."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad del etiquetado.** PromptQuorum no pasó imágenes por el worker CLIP, así que la precisión de las etiquetas no está probada.",
          "**Madurez.** El repositorio es del 31 de mayo de 2026 y las versiones v1.0.0 a v1.2.0 se publicaron todas el 22 de diciembre de 2026.",
          "**Lumio Cloud.** El servicio alojado de lumio-cloud.de no se leyó para esta reseña.",
          "**Coste de operación.** Las copias de seguridad, las actualizaciones y el almacenamiento corren de tu cuenta, según el sitio web; PromptQuorum no los probó."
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
            "App": "[Immich](/es/power-local-llm/immich-review)",
            "Plataformas": "Servidor Linux, iOS, Android, web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Biblioteca personal con copia desde el móvil y búsqueda inteligente"
          },
          {
            "App": "[PhotoPrism](/es/power-local-llm/photoprism-review)",
            "Plataformas": "Linux, macOS, Windows, web",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia clave": "Biblioteca personal con etiquetas y rostros locales"
          },
          {
            "App": "[LibrePhotos](/es/power-local-llm/librephotos-review)",
            "Plataformas": "Windows, Mac, Linux, web",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Biblioteca con rostros, descripciones y búsqueda semántica"
          },
          {
            "App": "[Photoview](/es/power-local-llm/photoview-review)",
            "Plataformas": "Linux, web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Galería por carpetas con reconocimiento facial"
          }
        ],
        "note": "Estas herramientas organizan tu propia biblioteca; Lumio está pensado para compartir galerías con clientes. Confirma el precio, la licencia y las plataformas actuales en la ficha de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Lumio necesita una GPU?",
            "a": "No. Según la guía de ML, el etiquetado en CPU tarda de 1 a 3 segundos por imagen; una GPU NVIDIA es opcional y también acelera la transcodificación de vídeo."
          },
          {
            "q": "¿Puedo usar Lumio para mis propios clientes?",
            "a": "Sí. El README permite a estudios y agencias usar Lumio para su propio negocio y sus clientes; una oferta alojada competidora para terceros requiere una licencia comercial."
          },
          {
            "q": "¿Dónde se guardan mis fotos?",
            "a": "En almacenamiento compatible con S3: el RustFS incluido o un proveedor externo como Cloudflare R2, Backblaze B2, Wasabi o Hetzner Object Storage, según el README."
          },
          {
            "q": "¿Funciona en una Raspberry Pi o en un Mac con Apple Silicon?",
            "a": "La guía de requisitos da arm64 como totalmente compatible, incluida una Raspberry Pi 5; Docker Desktop en un Mac serie M se sugiere para pruebas, no para producción."
          },
          {
            "q": "¿Cuál es la última versión de Lumio?",
            "a": "La última versión en GitHub es [v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0), publicada el 22 de diciembre de 2026. Consultado el 25 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Lumio es una plataforma de galerías autoalojada para fotógrafos que, según sus documentos, añade un etiquetado opcional con IA local mediante el modelo abierto CLIP y mantiene tus fotos en tu propio servidor. Se publica a menudo y documenta abiertamente sus requisitos. En contra, la parte de IA es un worker adicional que cuesta unos 4 GB de RAM, la licencia es de código disponible y no de código abierto, el repositorio es de mayo de 2026 y PromptQuorum no probó nada de esto. Encaja con fotógrafos y estudios que saben manejar Docker y quieren revisión con clientes desde su propio servidor; quien solo busca una biblioteca de fotos personal puede comparar [Immich](/es/power-local-llm/immich-review) o [PhotoPrism](/es/power-local-llm/photoprism-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Lumio](https://lumio-app.de) — descripción del producto, opciones de alojamiento y aviso legal, consultado el 25 de diciembre de 2026.",
          "[Lumio en GitHub](https://github.com/markusthiel/lumio) — README, resumen de la licencia, funciones y pasos de instalación, consultado el 25 de diciembre de 2026.",
          "[Guía del etiquetado con IA](https://github.com/markusthiel/lumio/blob/main/docs/ML.md) y [guía de requisitos](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) — configuración de CLIP, memoria y disco.",
          "[Versión v1.2.0 de Lumio](https://github.com/markusthiel/lumio/releases/tag/v1.2.0) — fecha de publicación y cambios.",
          "[Política de privacidad de Lumio](https://lumio-app.de/datenschutz/) — alcance limitado al sitio web."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Immich](/es/power-local-llm/immich-review) — una biblioteca de fotos autoalojada con copia desde el móvil y búsqueda inteligente.",
          "[Reseña de PhotoPrism](/es/power-local-llm/photoprism-review) — una biblioteca autoalojada con etiquetas de IA locales y reconocimiento facial.",
          "[Reseña de LibrePhotos](/es/power-local-llm/librephotos-review) — un gestor de fotos autoalojado con búsqueda semántica.",
          "[Reseña de Photoview](/es/power-local-llm/photoview-review) — una galería de fotos autoalojada basada en carpetas."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Test de Lumio : galerie photo auto-hébergée avec étiquetage IA local facultatif",
    "seoTitle": "L’étiquetage IA de Lumio est facultatif : à vérifier",
    "intro": "Lumio est une galerie de photos et de vidéos auto-hébergée pour photographes et studios, qui tourne en conteneurs Docker sur votre propre serveur. Un worker supplémentaire facultatif étiquette les images importées avec le modèle OpenAI CLIP sur votre propre matériel. Ce test reflète le site web, le README, les guides ML et de configuration requise et la version 1.2.0, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Lumio.",
    "metaDescription": "L’étiquetage d’images CLIP de Lumio est un worker facultatif qui ajoute environ 4 Go de RAM. Installation Docker, licence FSL et points à vérifier avant.",
    "twitterDescription": "L’étiquetage d’images CLIP de Lumio est un worker facultatif qui ajoute environ 4 Go de RAM. Installation Docker, licence FSL et points à vérifier avant.",
    "audience": "Les photographes, studios et agences qui veulent savoir ce que Lumio exige pour l’héberger, son coût, le fonctionnement de l’étiquetage IA local facultatif et les affirmations que les sources laissent non confirmées.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Lumio",
    "targetKeywords": [
      "test lumio",
      "galerie photo auto-hébergée photographes",
      "lumio étiquetage ia clip",
      "alternative picdrop pixieset auto-hébergée",
      "lumio docker compose",
      "lumio licence fsl"
    ],
    "current_hardware_mentioned": [
      "Linux server (amd64 or arm64)",
      "NVIDIA GPU (optional)"
    ],
    "leadAnswerBlock": "**Lumio (version 1.2.0, publiée le 22 décembre 2026) est une galerie de photos et de vidéos auto-hébergée pour photographes et studios, qui tourne avec Docker Compose et propose un étiquetage IA facultatif exécuté localement sur votre propre serveur.** **La partie IA est désactivée par défaut : le worker standard la désactive, et il faut un worker supplémentaire pour l’activer.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Lumio envoie-t-il mes photos à un service d’IA ?",
        "answer": "Selon le guide ML, non : l’étiquetage CLIP facultatif s’exécute sur votre propre serveur, sans appel à une API externe. Le premier démarrage du worker supplémentaire télécharge le modèle depuis Hugging Face ; ensuite il fonctionne hors ligne.",
        "bullets": [
          "Fonctionne sur un serveur Linux avec Docker Engine 24 ou plus et Compose v2, en amd64 ou arm64.",
          "Les galeries de photos seules demandent environ 2 vCPU et 4 Go de RAM, selon le guide de configuration.",
          "Prend en charge le RAW, la diffusion vidéo et la validation par les clients avec commentaires et annotations dessinées.",
          "Code source consultable sous FSL-1.1, et non une licence open source reconnue par l’OSI."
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
        "label": "Avant d’installer Lumio",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Lumio ?",
        "anchor": "what-is-lumio"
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
        "label": "Tarifs",
        "anchor": "pricing"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse-t-il ?",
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
            "text": "Lumio est une galerie auto-hébergée pour photographes, qui tourne dans Docker et peut étiqueter les images avec un modèle d’IA local."
          },
          {
            "type": "plain-terms",
            "text": "Vous hébergez la galerie vous-même, la partagez avec vos clients pour la sélection et pouvez ajouter un worker qui étiquette les nouveaux envois avec le modèle ouvert CLIP sur votre matériel."
          }
        ],
        "items": [
          "Maintenance : la version 1.2.0 est sortie le 22 décembre 2026, aucun avertissement de projet abandonné ne s’applique donc ; le dépôt date du 31 mai 2026.",
          "Licence : FSL-1.1-ALv2, code consultable ; chaque version passe sous Apache-2.0 deux ans après sa publication.",
          "Coût : l’auto-hébergement ne coûte que votre serveur, selon le site ; il existe aussi Lumio Cloud, payant.",
          "Éditeur : les mentions légales nomment STRUEX UG à Eberbach, en Allemagne.",
          "Base : le site, le README, les guides et la page de version, lus le 25 décembre 2026, sans test pratique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni exécuté, ni mesuré Lumio. Les affirmations sur la vitesse, la qualité de l’étiquetage et la confidentialité ci-dessous sont celles de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Lumio",
        "content": "**L’étiquetage IA de Lumio est un extra facultatif qui ne fait pas partie de l’installation standard : décidez d’abord si vous en avez besoin et si votre serveur peut le porter.**",
        "items": [
          "Ce que le site ne met pas en avant : selon le [guide ML](https://github.com/markusthiel/lumio/blob/main/docs/ML.md), l’étiquetage automatique est facultatif et désactivé dans le worker standard ; la page d’accueil lue ne le mentionne pas.",
          "Limite connue : le [guide de configuration](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) ajoute environ 2 vCPU et 4 Go de RAM pour l’étiquetage, et l’accélération GPU exige une carte NVIDIA en amd64 ; sur ARM, l’étiquetage tourne sur le CPU.",
          "Prudence : la licence n’est pas open source, proposer Lumio comme service hébergé concurrent n’est pas permis, et le [guide d’auto-hébergement](https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md) demande de faire un dump Postgres avant chaque mise à jour.",
          "Alternatives : [Immich](/fr/power-local-llm/immich-review), [PhotoPrism](/fr/power-local-llm/photoprism-review) ou [LibrePhotos](/fr/power-local-llm/librephotos-review).",
          "Ce que cette page apporte : le coût réel de la partie IA facultative, les limites de la licence et une comparaison avec des photothèques personnelles."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Lumio."
      },
      "overview": {
        "id": "what-is-lumio",
        "title": "Qu’est-ce que Lumio ?",
        "content": [
          "**Lumio est une plateforme de galeries pour photographes et studios : les clients consultent, aiment, commentent et annotent photos et vidéos, tandis que le studio gère galeries, validation et une boutique de tirages facultative.** Selon le README, elle tourne en conteneurs Docker (un frontend Next.js, une API Fastify, un worker Python, Postgres, Redis et un stockage compatible S3) ; le code est sur [markusthiel/lumio](https://github.com/markusthiel/lumio) et les mentions légales de [lumio-app.de](https://lumio-app.de) nomment STRUEX UG comme exploitant.",
          "La partie IA facultative étiquette les images à l’envoi avec le modèle ouvert OpenAI CLIP (ViT-B-32 par défaut) dans un worker supplémentaire sur votre matériel ; les étiquettes au-dessus d’un seuil de confiance sont enregistrées et deviennent cherchables, et les clients peuvent filtrer dessus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Lumio n’a pas d’installateur : vous clonez le dépôt, remplissez un fichier de réglages et le lancez avec Docker Compose.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Auto-hébergé",
            "Comment l’obtenir": "[github.com/markusthiel/lumio](https://github.com/markusthiel/lumio) (git clone, puis docker compose up -d)"
          },
          {
            "Option": "Dernière version",
            "Comment l’obtenir": "[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[lumio-app.de](https://lumio-app.de)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[lumio-app.de/datenschutz](https://lumio-app.de/datenschutz/) (site web seul)"
          },
          {
            "Option": "Guide de l’étiquetage IA",
            "Comment l’obtenir": "[docs/ML.md](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)"
          },
          {
            "Option": "Version hébergée",
            "Comment l’obtenir": "[lumio-cloud.de](https://lumio-cloud.de), liée depuis le site"
          }
        ],
        "note": "Version examinée : 1.2.0, publiée le 22 décembre 2026 selon la page des versions GitHub, la plus récente au moment de la vérification. Selon le README, le premier démarrage prend 3 à 5 minutes et les ports 80 et 9000 doivent être ouverts pour le Quick Start. PromptQuorum n’a pas exécuté l’installation."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "content": [
          "**Lumio exige un serveur Linux avec Docker Engine 24 ou plus et Compose v2 ; la mémoire dépend de l’ajout de la vidéo et de l’étiquetage IA.**"
        ],
        "columns": [
          "Configuration",
          "CPU",
          "RAM"
        ],
        "rows": [
          {
            "Configuration": "Photos seules, un studio",
            "CPU": "2 vCPU",
            "RAM": "4 Go"
          },
          {
            "Configuration": "Un studio avec vidéo",
            "CPU": "4 vCPU",
            "RAM": "8 Go"
          },
          {
            "Configuration": "Ajouter l’étiquetage IA",
            "CPU": "+2 vCPU",
            "RAM": "+4 Go"
          },
          {
            "Configuration": "Plusieurs studios, hébergé",
            "CPU": "8 vCPU",
            "RAM": "16 Go"
          }
        ],
        "note": "Selon le guide de configuration : amd64 et arm64 sont pris en charge, environ 5 Go de disque pour le système et les images (environ 7 Go avec le worker IA) et les ports 80 et 443 ouverts. Le guide ML cite 1 à 3 secondes par image sur CPU et 50 à 200 millisecondes sur GPU ; PromptQuorum n’a mesuré ni l’un ni l’autre."
      },
      "pricing": {
        "id": "pricing",
        "title": "Tarifs",
        "content": [
          "**Auto-héberger Lumio ne coûte que votre serveur, selon le site ; le code est sous FSL-1.1-ALv2.**"
        ],
        "columns": [
          "Élément",
          "Coût"
        ],
        "rows": [
          {
            "Élément": "Lumio auto-hébergé",
            "Coût": "Aucun frais de licence (FSL-1.1-ALv2)"
          },
          {
            "Élément": "Votre serveur et stockage",
            "Coût": "À votre charge"
          },
          {
            "Élément": "Lumio Cloud",
            "Coût": "Abonnement mensuel, voir le site"
          },
          {
            "Élément": "Offre hébergée concurrente",
            "Coût": "Licence commerciale sur demande"
          }
        ],
        "note": "Consulté le 25 décembre 2026. Selon le README, particuliers, studios et agences peuvent utiliser et modifier Lumio pour leur propre activité ; créer un service hébergé concurrent pour des tiers n’est pas permis sans licence commerciale."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous provient du site, du README ou des guides de Lumio ; aucun n’a été testé.**"
        ],
        "items": [
          "**Galeries et validation.** Les clients peuvent aimer, marquer par couleur, noter, commenter et dessiner des annotations sur les photos et les vidéos, avec une marque blanche par galerie.",
          "**RAW et vidéo.** Les formats RAW comme CR3, NEF, ARW et DNG sont lus via LibRaw, et la vidéo est diffusée avec un débit adaptatif.",
          "**Étiquetage IA automatique.** Des étiquettes CLIP sont proposées à l’envoi, filtrées par un seuil de confiance que vous fixez, et les clients peuvent filtrer par étiquette.",
          "**Boutique de tirages.** Tirages, toiles et livres photo peuvent être vendus depuis une galerie, avec paiement Stripe facultatif.",
          "**Sécurité.** Le README cite des liens de partage avec expiration et mot de passe, un journal d’audit, l’authentification à deux facteurs et un contrat de sous-traitance au titre de l’art. 28 du RGPD signable en ligne.",
          "**Intégrations.** Des webhooks signés préviennent d’autres outils, et le site mentionne un flux d’export pour Lightroom et Capture One."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le guide ML indique que CLIP s’exécute localement sur votre serveur, sans appel à une API externe, et que le modèle fonctionne hors ligne une fois téléchargé.** Le premier démarrage du worker IA télécharge le modèle (environ 150 Mo) depuis Hugging Face.",
          "La politique de confidentialité de lumio-app.de ne couvre que le site d’information et son formulaire de contact, pas les installations que vous exploitez vous-même. Les options que vous activez, comme les paiements Stripe de la boutique de tirages ou les webhooks, envoient des données à ces services."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations tirées des documents de l’éditeur ; PromptQuorum n’a audité ni le code ni le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il ?",
        "items": [
          "**Les photographes et studios** qui veulent partager des galeries de validation depuis leur propre serveur plutôt que de payer un service de galeries hébergé.",
          "**Les agences** qui gèrent des galeries pour leurs propres clients et maîtrisent Docker, les sauvegardes et les mises à jour.",
          "**Les adeptes de l’auto-hébergement curieux de l’étiquetage IA local** et disposant de mémoire serveur pour le worker supplémentaire."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité de l’étiquetage.** PromptQuorum n’a passé aucune image dans le worker CLIP : la justesse des étiquettes n’est pas testée.",
          "**Maturité.** Le dépôt date du 31 mai 2026, et les versions v1.0.0 à v1.2.0 ont toutes été publiées le 22 décembre 2026.",
          "**Lumio Cloud.** Le service hébergé de lumio-cloud.de n’a pas été lu pour ce test.",
          "**Coût d’exploitation.** Sauvegardes, mises à jour et stockage sont à votre charge, selon le site ; PromptQuorum ne les a pas testés."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[Immich](/fr/power-local-llm/immich-review)",
            "Plateformes": "Serveur Linux, iOS, Android, web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Photothèque perso avec sauvegarde mobile et recherche intelligente"
          },
          {
            "App": "[PhotoPrism](/fr/power-local-llm/photoprism-review)",
            "Plateformes": "Linux, macOS, Windows, web",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence clé": "Photothèque perso avec étiquettes et visages locaux"
          },
          {
            "App": "[LibrePhotos](/fr/power-local-llm/librephotos-review)",
            "Plateformes": "Windows, Mac, Linux, web",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Photothèque avec visages, légendes, recherche sémantique"
          },
          {
            "App": "[Photoview](/fr/power-local-llm/photoview-review)",
            "Plateformes": "Linux, web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Galerie par dossiers avec reconnaissance faciale"
          }
        ],
        "note": "Ces outils organisent votre propre photothèque ; Lumio est conçu pour partager des galeries avec des clients. Vérifiez prix, licence et plateformes sur la fiche de chaque application."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Lumio a-t-il besoin d’un GPU ?",
            "a": "Non. Selon le guide ML, l’étiquetage sur CPU prend environ 1 à 3 secondes par image ; un GPU NVIDIA est facultatif et accélère aussi le transcodage vidéo."
          },
          {
            "q": "Puis-je utiliser Lumio pour mes propres clients ?",
            "a": "Oui. Le README autorise studios et agences à exploiter Lumio pour leur propre activité et leurs clients ; une offre hébergée concurrente pour des tiers exige une licence commerciale."
          },
          {
            "q": "Où sont stockées mes photos ?",
            "a": "Dans un stockage compatible S3 : le RustFS fourni ou un fournisseur externe comme Cloudflare R2, Backblaze B2, Wasabi ou Hetzner Object Storage, selon le README."
          },
          {
            "q": "Fonctionne-t-il sur un Raspberry Pi ou un Mac Apple Silicon ?",
            "a": "Le guide de configuration donne arm64 comme entièrement pris en charge, Raspberry Pi 5 compris ; Docker Desktop sur un Mac série M est suggéré pour les tests, pas pour la production."
          },
          {
            "q": "Quelle est la dernière version de Lumio ?",
            "a": "La dernière version sur GitHub est [v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0), publiée le 22 décembre 2026. Vérifié le 25 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Lumio est une plateforme de galeries auto-hébergée pour photographes qui, selon ses documents, ajoute un étiquetage IA local facultatif avec le modèle ouvert CLIP et garde vos photos sur votre serveur. Elle sort souvent de nouvelles versions et documente ouvertement sa configuration. En revanche, la partie IA est un worker supplémentaire qui coûte environ 4 Go de RAM, la licence est à code consultable et non open source, le dépôt date de mai 2026 et PromptQuorum n’a rien testé. Elle convient aux photographes et studios capables de gérer Docker qui veulent la validation client depuis leur propre serveur ; qui cherche seulement une photothèque personnelle peut comparer [Immich](/fr/power-local-llm/immich-review) ou [PhotoPrism](/fr/power-local-llm/photoprism-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Lumio](https://lumio-app.de) — description du produit, options d’hébergement et mentions légales, consultés le 25 décembre 2026.",
          "[Lumio sur GitHub](https://github.com/markusthiel/lumio) — README, résumé de la licence, fonctions et étapes d’installation, consultés le 25 décembre 2026.",
          "[Guide de l’étiquetage IA](https://github.com/markusthiel/lumio/blob/main/docs/ML.md) et [guide de configuration](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) — mise en place de CLIP, besoins en mémoire et en disque.",
          "[Version v1.2.0 de Lumio](https://github.com/markusthiel/lumio/releases/tag/v1.2.0) — date de publication et modifications.",
          "[Politique de confidentialité de Lumio](https://lumio-app.de/datenschutz/) — portée limitée au site web."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Immich](/fr/power-local-llm/immich-review) — une photothèque auto-hébergée avec sauvegarde mobile et recherche intelligente.",
          "[Test de PhotoPrism](/fr/power-local-llm/photoprism-review) — une photothèque auto-hébergée avec étiquettes IA locales et reconnaissance faciale.",
          "[Test de LibrePhotos](/fr/power-local-llm/librephotos-review) — un gestionnaire de photos auto-hébergé avec recherche sémantique.",
          "[Test de Photoview](/fr/power-local-llm/photoview-review) — une galerie de photos auto-hébergée par dossiers."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Lumioレビュー：ローカルAIタグ付けを選べるセルフホスト写真ギャラリー",
    "seoTitle": "LumioのAIタグ付けは任意機能：導入前の確認点",
    "intro": "Lumioは、写真家やスタジオ向けのセルフホスト型の写真・動画ギャラリーで、自分のサーバー上のDockerコンテナとして動かします。任意の追加ワーカーが、アップロードされた画像に自分のハードウェア上でOpenAI CLIPモデルを使ってタグを付けます。このレビューは、2026年12月25日に確認した公式サイト、README、MLガイド、要件ガイド、バージョン1.2.0のリリースに基づきます。PromptQuorumはLumioをインストールもテストもしていません。",
    "metaDescription": "LumioのCLIP画像タグ付けは、RAMを約4GB追加する任意の追加ワーカーです。Dockerでの導入、FSLライセンス、導入前の確認点を解説します。",
    "twitterDescription": "LumioのCLIP画像タグ付けは、RAMを約4GB追加する任意の追加ワーカーです。Dockerでの導入、FSLライセンス、導入前の確認点を解説します。",
    "audience": "Lumioのホスティングに必要な環境、費用、任意のローカルAIタグ付けの仕組み、情報源では確認できていない主張を知りたい写真家、スタジオ、制作会社の方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lumioレビュー",
    "targetKeywords": [
      "lumio レビュー",
      "セルフホスト 写真ギャラリー 写真家",
      "lumio clip aiタグ付け",
      "picdrop pixieset 代替 セルフホスト",
      "lumio docker compose",
      "lumio fsl ライセンス"
    ],
    "current_hardware_mentioned": [
      "Linux server (amd64 or arm64)",
      "NVIDIA GPU (optional)"
    ],
    "leadAnswerBlock": "**Lumio（バージョン1.2.0、2026年12月22日公開）は、写真家やスタジオ向けのセルフホスト型の写真・動画ギャラリーで、Docker Composeで動かし、任意のAIタグ付けを自分のサーバー上でローカルに実行できます。** **AI部分は初期状態でオフです。標準ワーカーでは無効になっており、有効にするには追加ワーカーが必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Lumioは写真をAIサービスに送りますか？",
        "answer": "MLガイドによると送りません。任意のCLIPタグ付けは自分のサーバー上で動き、外部APIは呼び出しません。追加ワーカーの初回起動時にHugging Faceからモデルをダウンロードし、その後はオフラインで動作します。",
        "bullets": [
          "Docker Engine 24以降とCompose v2を備えたLinuxサーバー（amd64またはarm64）で動作します。",
          "要件ガイドによると、写真ギャラリーだけなら約2 vCPUと4GBのRAMが必要です。",
          "RAW対応、動画ストリーミング、コメントや描画注釈によるクライアント確認機能があります。",
          "ソースはFSL-1.1で公開されていますが、OSI承認のオープンソースライセンスではありません。"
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
        "label": "Lumioをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Lumioとは",
        "anchor": "what-is-lumio"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作環境",
        "anchor": "requirements"
      },
      {
        "label": "料金",
        "anchor": "pricing"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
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
        "label": "確認できなかったこと",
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
            "text": "Lumioは、Dockerで動かす写真家向けのセルフホスト型ギャラリーで、ローカルAIモデルによる画像のタグ付けを任意で追加できます。"
          },
          {
            "type": "plain-terms",
            "text": "ギャラリーを自分でホストしてクライアントとセレクトを共有し、新しいアップロードにオープンなCLIPモデルで自分のハードウェア上でタグを付けるワーカーを追加できます。"
          }
        ],
        "items": [
          "メンテナンス：バージョン1.2.0は2026年12月22日に公開されたため放置プロジェクトの警告は該当しません。リポジトリは2026年5月31日に作られています。",
          "ライセンス：FSL-1.1-ALv2（ソース公開型）。各バージョンは公開から2年後にApache-2.0になります。",
          "費用：公式サイトによると、セルフホストにかかるのはサーバー代だけです。有料のLumio Cloudもあります。",
          "運営元：法的表示にはドイツ・エーベルバッハのSTRUEX UGと記載されています。",
          "根拠：2026年12月25日に確認した公式サイト、README、ガイド、リリースページ。実機テストは行っていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはLumioをインストール、実行、測定していません。速度、タグ付けの品質、プライバシーに関する以下の記述は開発元の主張です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Lumioをインストールする前に",
        "content": "**LumioのAIタグ付けは標準インストールに含まれない任意の追加機能です。まず必要かどうか、サーバーが耐えられるかを判断してください。**",
        "items": [
          "公式サイトが前面に出していないこと：[MLガイド](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)によると、自動タグ付けは任意で、標準ワーカーでは無効です。確認したトップページにも記載はありません。",
          "既知の制限：[要件ガイド](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md)では、タグ付けに約2 vCPUと4GBのRAMが追加で必要です。GPU高速化はamd64のNVIDIAカードが前提で、ARMではCPUで実行されます。",
          "注意点：ライセンスはオープンソースではなく、競合するホスティングサービスとしてLumioを提供することは認められていません。[セルフホスティングガイド](https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md)は更新のたびにPostgresのダンプを取るよう述べています。",
          "代替候補：[Immich](/ja/power-local-llm/immich-review)、[PhotoPrism](/ja/power-local-llm/photoprism-review)、[LibrePhotos](/ja/power-local-llm/librephotos-review)。",
          "このページで分かること：任意のAI部分の実際のコスト、ライセンスの制限、個人向けフォトライブラリとの比較。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはLumioをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-lumio",
        "title": "Lumioとは",
        "content": [
          "**Lumioは写真家とスタジオ向けのギャラリープラットフォームです。クライアントは写真や動画を閲覧し、いいね、コメント、描画注釈を付け、スタジオ側はギャラリー、確認作業、任意のプリントショップを管理します。** READMEによるとDockerコンテナ（Next.jsのフロントエンド、FastifyのAPI、Pythonのワーカー、Postgres、Redis、S3互換ストレージ）として動作し、コードは[markusthiel/lumio](https://github.com/markusthiel/lumio)にあり、[lumio-app.de](https://lumio-app.de)の法的表示は運営者としてSTRUEX UGを挙げています。",
          "任意のAI部分は、自分のハードウェア上の追加ワーカーで、アップロード時に画像へオープンなOpenAI CLIPモデル（標準はViT-B-32）でタグを付けます。信頼度のしきい値を超えたタグが保存されて検索できるようになり、クライアントもタグで絞り込めます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Lumioにはインストーラーがありません。リポジトリをクローンし、設定ファイルを埋めて、Docker Composeで起動します。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "セルフホスト",
            "入手先": "[github.com/markusthiel/lumio](https://github.com/markusthiel/lumio)（git clone後にdocker compose up -d）"
          },
          {
            "項目": "最新リリース",
            "入手先": "[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)"
          },
          {
            "項目": "公式サイト",
            "入手先": "[lumio-app.de](https://lumio-app.de)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[lumio-app.de/datenschutz](https://lumio-app.de/datenschutz/)（サイトのみ対象）"
          },
          {
            "項目": "AIタグ付けガイド",
            "入手先": "[docs/ML.md](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)"
          },
          {
            "項目": "ホスト版",
            "入手先": "[lumio-cloud.de](https://lumio-cloud.de)（公式サイトからリンク）"
          }
        ],
        "note": "確認したバージョン：1.2.0。GitHubのリリースページによると2026年12月22日の公開で、確認時点の最新リリースです。READMEによると初回起動には3～5分かかり、クイックスタートではポート80と9000を開ける必要があります。PromptQuorumは導入を実行していません。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作環境",
        "content": [
          "**LumioにはDocker Engine 24以降とCompose v2を備えたLinuxサーバーが必要で、必要なメモリは動画とAIタグ付けを加えるかどうかで変わります。**"
        ],
        "columns": [
          "構成",
          "CPU",
          "RAM"
        ],
        "rows": [
          {
            "構成": "写真のみ・1スタジオ",
            "CPU": "2 vCPU",
            "RAM": "4GB"
          },
          {
            "構成": "動画あり・1スタジオ",
            "CPU": "4 vCPU",
            "RAM": "8GB"
          },
          {
            "構成": "AI自動タグ付けを追加",
            "CPU": "+2 vCPU",
            "RAM": "+4GB"
          },
          {
            "構成": "複数スタジオ・ホスト運用",
            "CPU": "8 vCPU",
            "RAM": "16GB"
          }
        ],
        "note": "要件ガイドによると、amd64とarm64に対応し、システムと画像に約5GB（AIワーカー込みで約7GB）のディスク、ポート80と443の開放が必要です。MLガイドはCPUで1枚あたり1～3秒、GPUで50～200ミリ秒としていますが、PromptQuorumはどちらも測定していません。"
      },
      "pricing": {
        "id": "pricing",
        "title": "料金",
        "content": [
          "**公式サイトによると、Lumioのセルフホストにかかるのはサーバー代だけで、コードはFSL-1.1-ALv2で提供されます。**"
        ],
        "columns": [
          "項目",
          "費用"
        ],
        "rows": [
          {
            "項目": "セルフホスト版Lumio",
            "費用": "ライセンス料なし（FSL-1.1-ALv2）"
          },
          {
            "項目": "自分のサーバーとストレージ",
            "費用": "自己負担"
          },
          {
            "項目": "Lumio Cloud",
            "費用": "月額サブスクリプション（公式サイト参照）"
          },
          {
            "項目": "競合するホスティング提供",
            "費用": "商用ライセンスを要相談"
          }
        ],
        "note": "2026年12月25日に確認。READMEによると、個人、スタジオ、制作会社は自分の事業でLumioを使用・改変できます。第三者向けに競合するホスティングサービスを作ることは、商用ライセンスなしには認められません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべてLumioの公式サイト、README、ガイドに基づいており、テストはしていません。**"
        ],
        "items": [
          "**ギャラリーと確認作業。** クライアントは写真と動画に、いいね、色タグ、評価、コメント、描画注釈を付けられ、ギャラリーごとにホワイトレーベルのブランディングができます。",
          "**RAWと動画。** CR3、NEF、ARW、DNGなどのRAW形式はLibRaw経由で読み込まれ、動画は適応ビットレートで配信されます。",
          "**AI自動タグ付け。** アップロード時にCLIPのタグが提案され、設定した信頼度のしきい値で絞られ、クライアントもタグで絞り込めます。",
          "**プリントショップ。** ギャラリーからプリント、キャンバス、フォトブックを販売でき、Stripe決済は任意です。",
          "**セキュリティ。** READMEは、有効期限とパスワード付きの共有リンク、監査ログ、二要素認証、電子署名できるGDPR第28条のデータ処理契約を挙げています。",
          "**連携。** 署名付きWebhookで他のツールに通知でき、公式サイトはLightroomとCapture One向けの書き出しワークフローにも触れています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**MLガイドによると、CLIPは外部APIを呼ばずに自分のサーバー上でローカルに動き、モデルをダウンロードした後はオフラインで動作します。** AIワーカーの初回起動時に、Hugging Faceからモデル（約150MB）をダウンロードします。",
          "lumio-app.deのプライバシーポリシーが対象とするのは情報サイトとその問い合わせフォームだけで、自分で運用するインストールは対象外です。プリントショップのStripe決済やWebhookなど、有効にしたオプションは、それらのサービスにデータを送ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の文書に基づく記述です。PromptQuorumはコードやネットワーク通信を監査していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**写真家とスタジオ。** 有料のホスト型ギャラリーサービスの代わりに、自分のサーバーから確認用ギャラリーを共有したい人。",
          "**制作会社。** 自社のクライアント向けにギャラリーを運用し、Docker、バックアップ、更新を扱える人。",
          "**ローカルAIタグ付けに関心のあるセルフホスト派。** 追加ワーカー用のサーバーメモリに余裕がある人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**タグ付けの品質。** PromptQuorumは画像をCLIPワーカーに通していないため、タグの精度は未検証です。",
          "**成熟度。** リポジトリは2026年5月31日に作られ、v1.0.0からv1.2.0は2026年12月22日にすべて公開されています。",
          "**Lumio Cloud。** lumio-cloud.deのホスト版は、このレビューでは確認していません。",
          "**運用負荷。** 公式サイトによるとバックアップ、更新、ストレージは利用者の管理で、PromptQuorumはテストしていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Immich](/ja/power-local-llm/immich-review)",
            "対応OS": "Linuxサーバー、iOS、Android、Web",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "スマホ自動バックアップとスマート検索の個人向け"
          },
          {
            "アプリ": "[PhotoPrism](/ja/power-local-llm/photoprism-review)",
            "対応OS": "Linux、macOS、Windows、Web",
            "価格／ライセンス": "フリーミアム／AGPL-3.0",
            "主な違い": "ローカルのラベルと顔認識を備えた個人向け"
          },
          {
            "アプリ": "[LibrePhotos](/ja/power-local-llm/librephotos-review)",
            "対応OS": "Windows、Mac、Linux、Web",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "顔認識、キャプション、意味検索を備える"
          },
          {
            "アプリ": "[Photoview](/ja/power-local-llm/photoview-review)",
            "対応OS": "Linux、Web",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "フォルダー基準で顔認識つきのギャラリー"
          }
        ],
        "note": "これらは自分のライブラリを整理するツールで、Lumioはクライアントとギャラリーを共有するための設計です。各アプリの最新の価格、ライセンス、対応OSは公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LumioにGPUは必要ですか？",
            "a": "いいえ。MLガイドによると、CPUでのタグ付けは1枚あたり約1～3秒です。NVIDIA GPUは任意で、動画のトランスコードも高速化します。"
          },
          {
            "q": "自分のクライアント向けにLumioを運用できますか？",
            "a": "はい。READMEは、スタジオや制作会社が自分の事業とクライアント向けにLumioを運用することを認めています。第三者向けの競合するホスティング提供には商用ライセンスが必要です。"
          },
          {
            "q": "写真はどこに保存されますか？",
            "a": "S3互換ストレージです。READMEによると、同梱のRustFSか、Cloudflare R2、Backblaze B2、Wasabi、Hetzner Object Storageなどの外部サービスを使えます。"
          },
          {
            "q": "Raspberry PiやApple SiliconのMacで動きますか？",
            "a": "要件ガイドは、Raspberry Pi 5を含めarm64を完全対応としています。M系MacのDocker Desktopはテスト向けで、本番運用には勧められていません。"
          },
          {
            "q": "Lumioの最新バージョンは何ですか？",
            "a": "GitHubの最新リリースは[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)で、2026年12月22日に公開されました。2026年12月25日に確認しました。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Lumioは、文書によるとオープンなCLIPモデルによる任意のローカルAIタグ付けを加え、写真を自分のサーバーにとどめる、写真家向けのセルフホスト型ギャラリープラットフォームです。更新が頻繁で、要件も公開されています。一方で、AI部分は約4GBのRAMを消費する追加ワーカーであり、ライセンスはオープンソースではなくソース公開型で、リポジトリは2026年5月に作られたばかりで、PromptQuorumはいずれもテストしていません。Dockerを運用でき、自分のサーバーからクライアント確認をしたい写真家やスタジオに向いています。個人向けフォトライブラリだけが目的なら、[Immich](/ja/power-local-llm/immich-review)や[PhotoPrism](/ja/power-local-llm/photoprism-review)と比較してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Lumio公式サイト](https://lumio-app.de)：製品説明、ホスティングの選択肢、法的表示。2026年12月25日確認。",
          "[GitHubのLumio](https://github.com/markusthiel/lumio)：README、ライセンスの概要、機能、導入手順。2026年12月25日確認。",
          "[AIタグ付けガイド](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)と[要件ガイド](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md)：CLIPの設定、メモリとディスクの要件。",
          "[Lumio v1.2.0リリース](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)：公開日と変更点。",
          "[Lumioのプライバシーポリシー](https://lumio-app.de/datenschutz/)：対象は公式サイトのみ。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Immichレビュー](/ja/power-local-llm/immich-review)：スマホバックアップとスマート検索を備えたセルフホスト型フォトライブラリ。",
          "[PhotoPrismレビュー](/ja/power-local-llm/photoprism-review)：ローカルAIのラベルと顔認識を備えたセルフホスト型ライブラリ。",
          "[LibrePhotosレビュー](/ja/power-local-llm/librephotos-review)：意味検索を備えたセルフホスト型の写真管理。",
          "[Photoviewレビュー](/ja/power-local-llm/photoview-review)：フォルダー基準のセルフホスト型フォトギャラリー。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Análise do Lumio: galeria de fotos auto-hospedada com marcação opcional por IA local",
    "seoTitle": "A marcação por IA do Lumio é opcional: o que checar",
    "intro": "O Lumio é uma galeria de fotos e vídeos auto-hospedada para fotógrafos e estúdios, executada como um conjunto de contêineres Docker no seu próprio servidor. Um worker extra opcional marca as imagens enviadas com o modelo OpenAI CLIP no seu próprio hardware. Esta análise reflete o site, o README, os guias de ML e de requisitos e a versão 1.2.0, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Lumio.",
    "metaDescription": "A marcação de imagens com CLIP do Lumio é um worker opcional que soma cerca de 4 GB de RAM. Instalação com Docker, licença FSL e o que checar antes.",
    "twitterDescription": "A marcação de imagens com CLIP do Lumio é um worker opcional que soma cerca de 4 GB de RAM. Instalação com Docker, licença FSL e o que checar antes.",
    "audience": "Fotógrafos, estúdios e agências que querem saber o que o Lumio exige para hospedar, quanto custa, como funciona a marcação opcional com IA local e quais afirmações as fontes não confirmam.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Lumio",
    "targetKeywords": [
      "análise lumio",
      "galeria de fotos auto-hospedada fotógrafos",
      "lumio marcação ia clip",
      "alternativa picdrop pixieset auto-hospedada",
      "lumio docker compose",
      "lumio licença fsl"
    ],
    "current_hardware_mentioned": [
      "Linux server (amd64 or arm64)",
      "NVIDIA GPU (optional)"
    ],
    "leadAnswerBlock": "**O Lumio (versão 1.2.0, lançada em 22 de dezembro de 2026) é uma galeria de fotos e vídeos auto-hospedada para fotógrafos e estúdios, executada com Docker Compose, com marcação opcional por IA que roda localmente no seu próprio servidor.** **A parte de IA vem desligada: o worker padrão a mantém desativada, e é preciso um worker extra para ligá-la.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Lumio envia minhas fotos a um serviço de IA?",
        "answer": "Segundo o guia de ML, não: a marcação opcional com CLIP roda no seu próprio servidor, sem chamada a uma API externa. A primeira inicialização do worker extra baixa o modelo do Hugging Face; depois ele funciona offline.",
        "bullets": [
          "Roda em um servidor Linux com Docker Engine 24 ou superior e Compose v2, em amd64 ou arm64.",
          "Só galerias de fotos exigem cerca de 2 vCPU e 4 GB de RAM, segundo o guia de requisitos.",
          "Inclui suporte a RAW, streaming de vídeo e revisão pelo cliente com comentários e anotações desenhadas.",
          "Código disponível sob FSL-1.1, não uma licença de código aberto da OSI."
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
        "label": "Antes de instalar o Lumio",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Lumio?",
        "anchor": "what-is-lumio"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Preços",
        "anchor": "pricing"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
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
            "text": "O Lumio é uma galeria auto-hospedada para fotógrafos, executada em Docker, com marcação opcional de imagens por um modelo de IA local."
          },
          {
            "type": "plain-terms",
            "text": "Você hospeda a galeria, compartilha com os clientes para a escolha das fotos e pode acrescentar um worker que marca os novos envios com o modelo aberto CLIP no seu próprio hardware."
          }
        ],
        "items": [
          "Manutenção: a versão 1.2.0 saiu em 22 de dezembro de 2026, então não se aplica aviso de projeto abandonado; o repositório é de 31 de maio de 2026.",
          "Licença: FSL-1.1-ALv2, código disponível; cada versão vira Apache-2.0 dois anos após o lançamento.",
          "Custo: hospedar por conta própria custa só o servidor, segundo o site; também existe o Lumio Cloud, pago.",
          "Responsável: o aviso legal cita a STRUEX UG, em Eberbach, Alemanha.",
          "Base: o site, o README, os guias e a página da versão, lidos em 25 de dezembro de 2026, sem teste prático."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o Lumio. As afirmações abaixo sobre velocidade, qualidade da marcação e privacidade são do próprio criador."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Lumio",
        "content": "**A marcação por IA do Lumio é um extra opcional que não faz parte da instalação padrão; decida primeiro se precisa dela e se o seu servidor aguenta.**",
        "items": [
          "O que o site não destaca: segundo o [guia de ML](https://github.com/markusthiel/lumio/blob/main/docs/ML.md), a marcação automática é opcional e fica desativada no worker padrão; a página inicial lida não a menciona.",
          "Limite conhecido: o [guia de requisitos](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) soma cerca de 2 vCPU e 4 GB de RAM para a marcação, e a aceleração por GPU exige uma placa NVIDIA em amd64; em ARM, a marcação roda na CPU.",
          "Cuidado: a licença não é de código aberto, oferecer o Lumio como serviço hospedado concorrente não é permitido, e o [guia de auto-hospedagem](https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md) manda fazer um dump do Postgres antes de cada atualização.",
          "Alternativas: [Immich](/pt/power-local-llm/immich-review), [PhotoPrism](/pt/power-local-llm/photoprism-review) ou [LibrePhotos](/pt/power-local-llm/librephotos-review).",
          "O que esta página acrescenta: o custo real da parte opcional de IA, os limites da licença e uma comparação com bibliotecas de fotos pessoais."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Lumio."
      },
      "overview": {
        "id": "what-is-lumio",
        "title": "O que é o Lumio?",
        "content": [
          "**O Lumio é uma plataforma de galerias para fotógrafos e estúdios: os clientes veem, curtem, comentam e anotam fotos e vídeos, enquanto o estúdio gerencia galerias, revisão e uma loja de impressões opcional.** Segundo o README, roda como contêineres Docker (um frontend Next.js, uma API Fastify, um worker em Python, Postgres, Redis e armazenamento compatível com S3); o código está em [markusthiel/lumio](https://github.com/markusthiel/lumio) e o aviso legal de [lumio-app.de](https://lumio-app.de) cita a STRUEX UG como operadora.",
          "A parte opcional de IA marca as imagens no envio com o modelo aberto OpenAI CLIP (ViT-B-32 por padrão) em um worker extra no seu hardware; as marcações acima de um limite de confiança são salvas e ficam pesquisáveis, e os clientes podem filtrar por elas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Lumio não tem instalador: você clona o repositório, preenche um arquivo de configuração e inicia com Docker Compose.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Auto-hospedado",
            "Como obter": "[github.com/markusthiel/lumio](https://github.com/markusthiel/lumio) (git clone e depois docker compose up -d)"
          },
          {
            "Opção": "Versão mais recente",
            "Como obter": "[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)"
          },
          {
            "Opção": "Site",
            "Como obter": "[lumio-app.de](https://lumio-app.de)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[lumio-app.de/datenschutz](https://lumio-app.de/datenschutz/) (só o site)"
          },
          {
            "Opção": "Guia da marcação por IA",
            "Como obter": "[docs/ML.md](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)"
          },
          {
            "Opção": "Versão hospedada",
            "Como obter": "[lumio-cloud.de](https://lumio-cloud.de), com link no site"
          }
        ],
        "note": "Versão analisada: 1.2.0, publicada em 22 de dezembro de 2026 segundo a página de versões do GitHub, a mais recente no momento da checagem. O README diz que a primeira inicialização leva de 3 a 5 minutos e que as portas 80 e 9000 precisam estar abertas no Quick Start. A PromptQuorum não executou a instalação."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**O Lumio exige um servidor Linux com Docker Engine 24 ou superior e Compose v2; a memória depende de você acrescentar vídeo e marcação por IA.**"
        ],
        "columns": [
          "Configuração",
          "CPU",
          "RAM"
        ],
        "rows": [
          {
            "Configuração": "Só fotos, um estúdio",
            "CPU": "2 vCPU",
            "RAM": "4 GB"
          },
          {
            "Configuração": "Um estúdio com vídeo",
            "CPU": "4 vCPU",
            "RAM": "8 GB"
          },
          {
            "Configuração": "Acrescentar marcação por IA",
            "CPU": "+2 vCPU",
            "RAM": "+4 GB"
          },
          {
            "Configuração": "Vários estúdios, hospedado",
            "CPU": "8 vCPU",
            "RAM": "16 GB"
          }
        ],
        "note": "Segundo o guia de requisitos: amd64 e arm64 são compatíveis, cerca de 5 GB de disco para sistema e imagens (cerca de 7 GB com o worker de IA) e portas 80 e 443 abertas. O guia de ML cita de 1 a 3 segundos por imagem na CPU e de 50 a 200 milissegundos na GPU; a PromptQuorum não mediu nenhum dos dois."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preços",
        "content": [
          "**Hospedar o Lumio por conta própria custa só o seu servidor, segundo o site; o código está sob FSL-1.1-ALv2.**"
        ],
        "columns": [
          "Item",
          "Custo"
        ],
        "rows": [
          {
            "Item": "Lumio auto-hospedado",
            "Custo": "Sem taxa de licença (FSL-1.1-ALv2)"
          },
          {
            "Item": "Seu servidor e armazenamento",
            "Custo": "Custo seu"
          },
          {
            "Item": "Lumio Cloud",
            "Custo": "Assinatura mensal, ver o site"
          },
          {
            "Item": "Oferta hospedada concorrente",
            "Custo": "Licença comercial sob consulta"
          }
        ],
        "note": "Consultado em 25 de dezembro de 2026. Segundo o README, pessoas, estúdios e agências podem usar e modificar o Lumio no próprio negócio; criar um serviço hospedado concorrente para terceiros não é permitido sem licença comercial."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo vem do site, do README ou dos guias do Lumio; nenhum foi testado.**"
        ],
        "items": [
          "**Galerias e revisão.** Os clientes podem curtir, marcar com cores, avaliar, comentar e desenhar anotações em fotos e vídeos, com identidade visual própria por galeria.",
          "**RAW e vídeo.** Formatos RAW como CR3, NEF, ARW e DNG são lidos pelo LibRaw, e o vídeo é transmitido com taxa de bits adaptativa.",
          "**Marcação automática por IA.** Marcações CLIP são sugeridas no envio, filtradas por um limite de confiança que você define, e os clientes podem filtrar por marcação.",
          "**Loja de impressões.** Impressões, telas e fotolivros podem ser vendidos a partir de uma galeria, com pagamento opcional pelo Stripe.",
          "**Segurança.** O README cita links de compartilhamento com validade e senha, registro de auditoria, autenticação em dois fatores e um contrato de tratamento de dados do art. 28 do GDPR assinável eletronicamente.",
          "**Integrações.** Webhooks assinados avisam outras ferramentas, e o site menciona um fluxo de exportação para Lightroom e Capture One."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O guia de ML diz que o CLIP roda localmente no seu servidor, sem chamada a uma API externa, e que o modelo funciona offline depois de baixado.** A primeira inicialização do worker de IA baixa o modelo (cerca de 150 MB) do Hugging Face.",
          "A política de privacidade de lumio-app.de cobre apenas o site informativo e seu formulário de contato, não as instalações que você mesmo executa. As opções que você ativa, como pagamentos pelo Stripe na loja de impressões ou webhooks, enviam dados a esses serviços."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações dos documentos do criador; a PromptQuorum não auditou o código nem o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Fotógrafos e estúdios** que querem compartilhar galerias de revisão a partir de um servidor próprio em vez de pagar um serviço de galerias hospedado.",
          "**Agências** que mantêm galerias para os próprios clientes e sabem lidar com Docker, backups e atualizações.",
          "**Entusiastas de auto-hospedagem interessados em marcação por IA local** e com memória de servidor sobrando para o worker extra."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade da marcação.** A PromptQuorum não passou imagens pelo worker CLIP, então a precisão das marcações não foi testada.",
          "**Maturidade.** O repositório é de 31 de maio de 2026, e as versões v1.0.0 a v1.2.0 foram todas publicadas em 22 de dezembro de 2026.",
          "**Lumio Cloud.** O serviço hospedado em lumio-cloud.de não foi lido para esta análise.",
          "**Custo de operação.** Backups, atualizações e armazenamento ficam por sua conta, segundo o site; a PromptQuorum não os testou."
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
            "App": "[Immich](/pt/power-local-llm/immich-review)",
            "Plataformas": "Servidor Linux, iOS, Android, web",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Biblioteca pessoal com backup do celular e busca inteligente"
          },
          {
            "App": "[PhotoPrism](/pt/power-local-llm/photoprism-review)",
            "Plataformas": "Linux, macOS, Windows, web",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Diferença principal": "Biblioteca pessoal com rótulos e rostos locais"
          },
          {
            "App": "[LibrePhotos](/pt/power-local-llm/librephotos-review)",
            "Plataformas": "Windows, Mac, Linux, web",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Biblioteca com rostos, legendas e busca semântica"
          },
          {
            "App": "[Photoview](/pt/power-local-llm/photoview-review)",
            "Plataformas": "Linux, web",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Galeria por pastas com reconhecimento facial"
          }
        ],
        "note": "Essas ferramentas organizam a sua própria biblioteca; o Lumio foi feito para compartilhar galerias com clientes. Confirme preço, licença e plataformas atuais na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Lumio precisa de GPU?",
            "a": "Não. Segundo o guia de ML, a marcação na CPU leva cerca de 1 a 3 segundos por imagem; uma GPU NVIDIA é opcional e também acelera a transcodificação de vídeo."
          },
          {
            "q": "Posso usar o Lumio para os meus próprios clientes?",
            "a": "Sim. O README permite que estúdios e agências usem o Lumio no próprio negócio e com os próprios clientes; uma oferta hospedada concorrente para terceiros exige licença comercial."
          },
          {
            "q": "Onde ficam armazenadas as minhas fotos?",
            "a": "Em armazenamento compatível com S3: o RustFS incluso ou um provedor externo como Cloudflare R2, Backblaze B2, Wasabi ou Hetzner Object Storage, segundo o README."
          },
          {
            "q": "Roda em um Raspberry Pi ou em um Mac com Apple Silicon?",
            "a": "O guia de requisitos dá arm64 como totalmente compatível, incluindo um Raspberry Pi 5; o Docker Desktop em um Mac série M é sugerido para testes, não para produção."
          },
          {
            "q": "Qual é a versão mais recente do Lumio?",
            "a": "A versão mais recente no GitHub é a [v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0), publicada em 22 de dezembro de 2026. Consultado em 25 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Lumio é uma plataforma de galerias auto-hospedada para fotógrafos que, segundo seus documentos, acrescenta marcação opcional por IA local com o modelo aberto CLIP e mantém suas fotos no seu próprio servidor. Recebe versões com frequência e documenta seus requisitos abertamente. Em contrapartida, a parte de IA é um worker extra que custa cerca de 4 GB de RAM, a licença é de código disponível e não de código aberto, o repositório é de maio de 2026 e a PromptQuorum não testou nada disso. Serve para fotógrafos e estúdios que sabem operar Docker e querem revisão com clientes a partir do próprio servidor; quem busca só uma biblioteca de fotos pessoal pode comparar [Immich](/pt/power-local-llm/immich-review) ou [PhotoPrism](/pt/power-local-llm/photoprism-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Lumio](https://lumio-app.de) — descrição do produto, opções de hospedagem e aviso legal, consultados em 25 de dezembro de 2026.",
          "[Lumio no GitHub](https://github.com/markusthiel/lumio) — README, resumo da licença, recursos e passos de instalação, consultados em 25 de dezembro de 2026.",
          "[Guia da marcação por IA](https://github.com/markusthiel/lumio/blob/main/docs/ML.md) e [guia de requisitos](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) — configuração do CLIP, memória e disco.",
          "[Versão v1.2.0 do Lumio](https://github.com/markusthiel/lumio/releases/tag/v1.2.0) — data de lançamento e mudanças.",
          "[Política de privacidade do Lumio](https://lumio-app.de/datenschutz/) — escopo limitado ao site."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Immich](/pt/power-local-llm/immich-review) — uma biblioteca de fotos auto-hospedada com backup do celular e busca inteligente.",
          "[Análise do PhotoPrism](/pt/power-local-llm/photoprism-review) — uma biblioteca auto-hospedada com rótulos de IA locais e reconhecimento facial.",
          "[Análise do LibrePhotos](/pt/power-local-llm/librephotos-review) — um gerenciador de fotos auto-hospedado com busca semântica.",
          "[Análise do Photoview](/pt/power-local-llm/photoview-review) — uma galeria de fotos auto-hospedada baseada em pastas."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "مراجعة Lumio: معرض صور ذاتي الاستضافة مع وسم اختياري بالذكاء الاصطناعي المحلي",
    "seoTitle": "وسم Lumio بالذكاء الاصطناعي اختياري: افحص قبل التثبيت",
    "intro": "Lumio معرض صور وفيديو ذاتي الاستضافة للمصورين والاستوديوهات، يعمل كحاويات Docker على خادمك الخاص. وهناك عامل إضافي اختياري يضع وسومًا على الصور المرفوعة باستخدام نموذج OpenAI CLIP على جهازك. تستند هذه المراجعة إلى الموقع وملف README ودليلي التعلم الآلي والمتطلبات والإصدار 1.2.0 التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum برنامج Lumio ولم تختبره.",
    "metaDescription": "وسم الصور بنموذج CLIP في Lumio عامل إضافي اختياري يزيد نحو 4 غيغابايت من الذاكرة. التثبيت عبر Docker ورخصة FSL وما تفحصه قبل التثبيت.",
    "twitterDescription": "وسم الصور بنموذج CLIP في Lumio عامل إضافي اختياري يزيد نحو 4 غيغابايت من الذاكرة. التثبيت عبر Docker ورخصة FSL وما تفحصه قبل التثبيت.",
    "audience": "المصورون والاستوديوهات والوكالات الذين يريدون معرفة متطلبات استضافة Lumio وتكلفته وطريقة عمل الوسم الاختياري بالذكاء الاصطناعي المحلي والادعاءات التي لا تؤكدها المصادر.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Lumio",
    "targetKeywords": [
      "مراجعة lumio",
      "معرض صور ذاتي الاستضافة للمصورين",
      "وسم lumio بالذكاء الاصطناعي clip",
      "بديل picdrop pixieset ذاتي الاستضافة",
      "lumio docker compose",
      "رخصة lumio fsl"
    ],
    "current_hardware_mentioned": [
      "Linux server (amd64 or arm64)",
      "NVIDIA GPU (optional)"
    ],
    "leadAnswerBlock": "**Lumio (الإصدار 1.2.0، بتاريخ 22 ديسمبر 2026) معرض صور وفيديو ذاتي الاستضافة للمصورين والاستوديوهات، يعمل عبر Docker Compose، مع وسم اختياري بالذكاء الاصطناعي يعمل محليًا على خادمك.** **جزء الذكاء الاصطناعي مُعطَّل افتراضيًا: العامل القياسي يُبقيه معطلًا، ويلزم عامل إضافي لتشغيله.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Lumio صوري إلى خدمة ذكاء اصطناعي؟",
        "answer": "بحسب دليل التعلم الآلي لا: الوسم الاختياري بنموذج CLIP يعمل على خادمك دون استدعاء واجهة خارجية. ينزّل أول تشغيل للعامل الإضافي النموذج من Hugging Face، وبعدها يعمل دون اتصال.",
        "bullets": [
          "يعمل على خادم Linux مزوّد بـ Docker Engine 24 أو أحدث وCompose v2 بمعمارية amd64 أو arm64.",
          "معرض الصور وحده يحتاج نحو معالجَين افتراضيين و4 غيغابايت من الذاكرة بحسب دليل المتطلبات.",
          "يتضمن دعم صيغ RAW وبث الفيديو ومراجعة العميل بالتعليقات والرسم على الصور.",
          "الشيفرة متاحة برخصة FSL-1.1، وليست رخصة مفتوحة المصدر معتمدة من OSI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Lumio",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Lumio؟",
        "anchor": "what-is-lumio"
      },
      {
        "label": "من أين تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الأسعار",
        "anchor": "pricing"
      },
      {
        "label": "الميزات المؤكدة في المصادر",
        "anchor": "key-features"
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
            "text": "Lumio معرض ذاتي الاستضافة للمصورين يعمل على Docker، مع وسم اختياري للصور بنموذج ذكاء اصطناعي محلي."
          },
          {
            "type": "plain-terms",
            "text": "تستضيف المعرض بنفسك وتشاركه مع العملاء لاختيار الصور، ويمكنك إضافة عامل يضع وسومًا على الصور الجديدة بنموذج CLIP المفتوح على جهازك."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.2.0 في 22 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف؛ أُنشئ المستودع في 31 مايو 2026.",
          "الرخصة: FSL-1.1-ALv2، شيفرة متاحة للاطلاع؛ يتحول كل إصدار إلى Apache-2.0 بعد سنتين من صدوره.",
          "التكلفة: الاستضافة الذاتية تكلّف الخادم فقط بحسب الموقع، وتوجد أيضًا خدمة Lumio Cloud المدفوعة.",
          "الجهة المشغّلة: يذكر الإشعار القانوني شركة STRUEX UG في إيبرباخ بألمانيا.",
          "الأساس: الموقع وREADME والأدلة وصفحة الإصدار، قُرئت في 25 ديسمبر 2026، دون اختبار عملي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum برنامج Lumio ولم تشغّله ولم تقِسه. ما يرد أدناه عن السرعة وجودة الوسم والخصوصية هو ادعاء من المطوّر."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Lumio",
        "content": "**الوسم بالذكاء الاصطناعي في Lumio إضافة اختيارية ليست جزءًا من التثبيت القياسي؛ قرّر أولًا إن كنت تحتاجها وإن كان خادمك يتحملها.**",
        "items": [
          "ما لا يبرزه الموقع: بحسب [دليل التعلم الآلي](https://github.com/markusthiel/lumio/blob/main/docs/ML.md) فإن الوسم التلقائي اختياري ومعطل في العامل القياسي، والصفحة الرئيسية التي قُرئت لا تذكره.",
          "قيد معروف: يضيف [دليل المتطلبات](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) نحو معالجَين افتراضيين و4 غيغابايت من الذاكرة للوسم، وتسريع وحدة الرسوميات يتطلب بطاقة NVIDIA على amd64؛ وعلى ARM يعمل الوسم على المعالج.",
          "تنبيه: الرخصة ليست مفتوحة المصدر، ولا يُسمح بتقديم Lumio كخدمة مستضافة منافسة، ويطلب [دليل الاستضافة الذاتية](https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md) أخذ نسخة من Postgres قبل كل تحديث.",
          "بدائل: [Immich](/ar/power-local-llm/immich-review) أو [PhotoPrism](/ar/power-local-llm/photoprism-review) أو [LibrePhotos](/ar/power-local-llm/librephotos-review).",
          "ما تضيفه هذه الصفحة: التكلفة الفعلية لجزء الذكاء الاصطناعي الاختياري وحدود الرخصة ومقارنة بمكتبات الصور الشخصية."
        ],
        "note": "اطُّلع عليه في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج Lumio ولم تختبره."
      },
      "overview": {
        "id": "what-is-lumio",
        "title": "ما هو Lumio؟",
        "content": [
          "**Lumio منصة معارض للمصورين والاستوديوهات: يشاهد العملاء الصور والفيديوهات ويضعون إعجابًا وتعليقات ورسومًا عليها، بينما يدير الاستوديو المعارض والمراجعة ومتجر طباعة اختياريًا.** بحسب README يعمل كحاويات Docker (واجهة Next.js وواجهة برمجية Fastify وعامل Python وPostgres وRedis وتخزين متوافق مع S3)؛ الشيفرة في [markusthiel/lumio](https://github.com/markusthiel/lumio) ويذكر الإشعار القانوني لموقع [lumio-app.de](https://lumio-app.de) شركة STRUEX UG جهةً مشغّلة.",
          "يضع الجزء الاختياري وسومًا على الصور عند الرفع بنموذج OpenAI CLIP المفتوح (ViT-B-32 افتراضيًا) في عامل إضافي على جهازك؛ تُحفظ الوسوم التي تتجاوز حد الثقة وتصبح قابلة للبحث، ويمكن للعملاء التصفية بها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "من أين تحصل عليه",
        "content": [
          "**ليس لدى Lumio مثبّت: تستنسخ المستودع وتملأ ملف إعدادات وتشغّله بـ Docker Compose.**"
        ],
        "columns": [
          "الخيار",
          "الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "ذاتي الاستضافة",
            "الحصول عليه": "[github.com/markusthiel/lumio](https://github.com/markusthiel/lumio) (git clone ثم docker compose up -d)"
          },
          {
            "الخيار": "أحدث إصدار",
            "الحصول عليه": "[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)"
          },
          {
            "الخيار": "الموقع",
            "الحصول عليه": "[lumio-app.de](https://lumio-app.de)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "الحصول عليه": "[lumio-app.de/datenschutz](https://lumio-app.de/datenschutz/) (الموقع فقط)"
          },
          {
            "الخيار": "دليل الوسم بالذكاء الاصطناعي",
            "الحصول عليه": "[docs/ML.md](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)"
          },
          {
            "الخيار": "النسخة المستضافة",
            "الحصول عليه": "[lumio-cloud.de](https://lumio-cloud.de) (رابط من الموقع)"
          }
        ],
        "note": "الإصدار الذي فُحص: 1.2.0، صدر في 22 ديسمبر 2026 بحسب صفحة إصدارات GitHub، وهو الأحدث وقت الفحص. يذكر README أن أول تشغيل يستغرق من 3 إلى 5 دقائق وأن المنفذين 80 و9000 يلزم فتحهما في البدء السريع. لم تنفّذ PromptQuorum التثبيت."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**يتطلب Lumio خادم Linux مزودًا بـ Docker Engine 24 أو أحدث وCompose v2، وتختلف الذاكرة المطلوبة بحسب إضافة الفيديو والوسم بالذكاء الاصطناعي.**"
        ],
        "columns": [
          "الإعداد",
          "المعالج",
          "الذاكرة"
        ],
        "rows": [
          {
            "الإعداد": "صور فقط، استوديو واحد",
            "المعالج": "2 vCPU",
            "الذاكرة": "4 غيغابايت"
          },
          {
            "الإعداد": "استوديو واحد مع فيديو",
            "المعالج": "4 vCPU",
            "الذاكرة": "8 غيغابايت"
          },
          {
            "الإعداد": "إضافة الوسم بالذكاء الاصطناعي",
            "المعالج": "+2 vCPU",
            "الذاكرة": "+4 غيغابايت"
          },
          {
            "الإعداد": "عدة استوديوهات، مستضاف",
            "المعالج": "8 vCPU",
            "الذاكرة": "16 غيغابايت"
          }
        ],
        "note": "بحسب دليل المتطلبات: معماريتا amd64 وarm64 مدعومتان، ونحو 5 غيغابايت من القرص للنظام والصور (نحو 7 مع عامل الذكاء الاصطناعي)، وفتح المنفذين 80 و443. يذكر دليل التعلم الآلي من 1 إلى 3 ثوانٍ للصورة على المعالج ومن 50 إلى 200 ميلي ثانية على وحدة الرسوميات؛ ولم تقِس PromptQuorum أيًّا منهما."
      },
      "pricing": {
        "id": "pricing",
        "title": "الأسعار",
        "content": [
          "**الاستضافة الذاتية لـ Lumio تكلّف الخادم فقط بحسب الموقع، والشيفرة برخصة FSL-1.1-ALv2.**"
        ],
        "columns": [
          "البند",
          "التكلفة"
        ],
        "rows": [
          {
            "البند": "Lumio ذاتي الاستضافة",
            "التكلفة": "بلا رسوم ترخيص (FSL-1.1-ALv2)"
          },
          {
            "البند": "خادمك وتخزينك",
            "التكلفة": "على نفقتك"
          },
          {
            "البند": "Lumio Cloud",
            "التكلفة": "اشتراك شهري، راجع الموقع"
          },
          {
            "البند": "عرض استضافة منافس",
            "التكلفة": "رخصة تجارية عند الطلب"
          }
        ],
        "note": "اطُّلع عليه في 25 ديسمبر 2026. بحسب README يمكن للأفراد والاستوديوهات والوكالات استخدام Lumio وتعديله في أعمالهم؛ أما بناء خدمة استضافة منافسة لأطراف ثالثة فلا يُسمح به دون رخصة تجارية."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة في المصادر",
        "content": [
          "**كل بند أدناه مصدره موقع Lumio أو README أو أدلته؛ ولم يُختبر أي منها.**"
        ],
        "items": [
          "**المعارض والمراجعة.** يمكن للعملاء الإعجاب والتلوين والتقييم والتعليق والرسم على الصور والفيديوهات، مع هوية بصرية خاصة لكل معرض.",
          "**RAW والفيديو.** تُقرأ صيغ RAW مثل CR3 وNEF وARW وDNG عبر LibRaw، ويُبثّ الفيديو بمعدل بت متكيّف.",
          "**الوسم التلقائي بالذكاء الاصطناعي.** تُقترح وسوم CLIP عند الرفع، وتُصفّى بحد ثقة تحدده، ويمكن للعملاء التصفية بالوسم.",
          "**متجر الطباعة.** يمكن بيع مطبوعات ولوحات وألبومات صور من المعرض، مع دفع اختياري عبر Stripe.",
          "**الأمان.** يذكر README روابط مشاركة بمدة صلاحية وكلمة مرور وسجل تدقيق ومصادقة ثنائية وعقد معالجة بيانات وفق المادة 28 من GDPR قابلًا للتوقيع إلكترونيًا.",
          "**التكامل.** تُخطِر خطافات الويب الموقّعة الأدوات الأخرى، ويشير الموقع إلى مسار تصدير نحو Lightroom وCapture One."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يذكر دليل التعلم الآلي أن CLIP يعمل محليًا على خادمك دون استدعاء واجهة خارجية وأن النموذج يعمل دون اتصال بعد تنزيله.** ينزّل أول تشغيل لعامل الذكاء الاصطناعي النموذج (نحو 150 ميغابايت) من Hugging Face.",
          "تغطي سياسة الخصوصية في lumio-app.de الموقع التعريفي ونموذج الاتصال فقط، لا التثبيتات التي تشغّلها بنفسك. والخيارات التي تفعّلها، كدفع Stripe في متجر الطباعة أو خطافات الويب، ترسل البيانات إلى تلك الخدمات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه إفادات من وثائق المطوّر؛ لم تدقق PromptQuorum الشيفرة ولا حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المصورون والاستوديوهات** الذين يريدون مشاركة معارض المراجعة من خادمهم بدل دفع ثمن خدمة معارض مستضافة.",
          "**الوكالات** التي تدير معارض لعملائها وتجيد التعامل مع Docker والنسخ الاحتياطي والتحديثات.",
          "**هواة الاستضافة الذاتية المهتمون بالوسم بالذكاء الاصطناعي المحلي** ولديهم ذاكرة خادم فائضة للعامل الإضافي."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة الوسم.** لم تمرّر PromptQuorum صورًا عبر عامل CLIP، فدقة الوسوم غير مختبرة.",
          "**النضج.** أُنشئ المستودع في 31 مايو 2026، ونُشرت الإصدارات من v1.0.0 إلى v1.2.0 كلها في 22 ديسمبر 2026.",
          "**Lumio Cloud.** لم تُقرأ الخدمة المستضافة في lumio-cloud.de لهذه المراجعة.",
          "**جهد التشغيل.** النسخ الاحتياطي والتحديثات والتخزين على عاتقك بحسب الموقع، ولم تختبرها PromptQuorum."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Immich](/ar/power-local-llm/immich-review)",
            "المنصات": "خادم Linux وiOS وAndroid وويب",
            "السعر / الرخصة": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "مكتبة شخصية بنسخ احتياطي من الهاتف وبحث ذكي"
          },
          {
            "التطبيق": "[PhotoPrism](/ar/power-local-llm/photoprism-review)",
            "المنصات": "Linux وmacOS وWindows وويب",
            "السعر / الرخصة": "مجاني جزئيًا / AGPL-3.0",
            "الفرق الرئيسي": "مكتبة شخصية بتسميات ووجوه محلية"
          },
          {
            "التطبيق": "[LibrePhotos](/ar/power-local-llm/librephotos-review)",
            "المنصات": "Windows وMac وLinux وويب",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الرئيسي": "مكتبة بوجوه وعناوين وبحث دلالي"
          },
          {
            "التطبيق": "[Photoview](/ar/power-local-llm/photoview-review)",
            "المنصات": "Linux وويب",
            "السعر / الرخصة": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "معرض بحسب المجلدات مع تعرّف على الوجوه"
          }
        ],
        "note": "تنظّم هذه الأدوات مكتبتك الخاصة؛ أما Lumio فمصمم لمشاركة المعارض مع العملاء. تحقق من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يحتاج Lumio إلى وحدة رسوميات؟",
            "a": "لا. بحسب دليل التعلم الآلي يستغرق الوسم على المعالج نحو 1 إلى 3 ثوانٍ للصورة؛ وبطاقة NVIDIA اختيارية وتسرّع أيضًا تحويل الفيديو."
          },
          {
            "q": "هل أستخدم Lumio لعملائي؟",
            "a": "نعم. يسمح README للاستوديوهات والوكالات باستخدام Lumio في أعمالها ومع عملائها؛ أما عرض استضافة منافس لأطراف ثالثة فيتطلب رخصة تجارية."
          },
          {
            "q": "أين تُخزَّن صوري؟",
            "a": "في تخزين متوافق مع S3: خدمة RustFS المرفقة أو مزوّد خارجي مثل Cloudflare R2 وBackblaze B2 وWasabi وHetzner Object Storage بحسب README."
          },
          {
            "q": "هل يعمل على Raspberry Pi أو Mac بمعالج Apple Silicon؟",
            "a": "يعدّ دليل المتطلبات arm64 مدعومًا بالكامل، بما في ذلك Raspberry Pi 5؛ ويُقترح Docker Desktop على Mac من سلسلة M للاختبار لا للإنتاج."
          },
          {
            "q": "ما أحدث إصدار من Lumio؟",
            "a": "أحدث إصدار على GitHub هو [v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0) الصادر في 22 ديسمبر 2026، واطُّلع عليه في 25 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Lumio منصة معارض ذاتية الاستضافة للمصورين تضيف بحسب وثائقها وسمًا اختياريًا بالذكاء الاصطناعي المحلي بنموذج CLIP المفتوح وتُبقي صورك على خادمك. يتلقى إصدارات متكررة ويوثّق متطلباته بوضوح. في المقابل، جزء الذكاء الاصطناعي عامل إضافي يستهلك نحو 4 غيغابايت من الذاكرة، والرخصة متاحة المصدر وليست مفتوحة المصدر، والمستودع أُنشئ في مايو 2026، ولم تختبر PromptQuorum شيئًا من ذلك. يناسب المصورين والاستوديوهات القادرين على تشغيل Docker ممن يريدون مراجعة العملاء من خادمهم؛ ومن يريد مكتبة صور شخصية فقط فليقارن مع [Immich](/ar/power-local-llm/immich-review) أو [PhotoPrism](/ar/power-local-llm/photoprism-review)."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Lumio](https://lumio-app.de) — وصف المنتج وخيارات الاستضافة والإشعار القانوني، اطُّلع عليه في 25 ديسمبر 2026.",
          "[Lumio على GitHub](https://github.com/markusthiel/lumio) — README وملخص الرخصة والميزات وخطوات التثبيت، اطُّلع عليه في 25 ديسمبر 2026.",
          "[دليل الوسم بالذكاء الاصطناعي](https://github.com/markusthiel/lumio/blob/main/docs/ML.md) و[دليل المتطلبات](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md) — إعداد CLIP والذاكرة والقرص.",
          "[إصدار Lumio v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0) — تاريخ الإصدار والتغييرات.",
          "[سياسة خصوصية Lumio](https://lumio-app.de/datenschutz/) — نطاقها الموقع فقط."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Immich](/ar/power-local-llm/immich-review) — مكتبة صور ذاتية الاستضافة بنسخ احتياطي من الهاتف وبحث ذكي.",
          "[مراجعة PhotoPrism](/ar/power-local-llm/photoprism-review) — مكتبة ذاتية الاستضافة بتسميات ذكاء اصطناعي محلية وتعرّف على الوجوه.",
          "[مراجعة LibrePhotos](/ar/power-local-llm/librephotos-review) — مدير صور ذاتي الاستضافة مع بحث دلالي.",
          "[مراجعة Photoview](/ar/power-local-llm/photoview-review) — معرض صور ذاتي الاستضافة قائم على المجلدات."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Lumio评测：可选本地AI标签功能的自托管摄影图库",
    "seoTitle": "Lumio的AI标签是可选功能：安装前先看看要确认什么",
    "intro": "Lumio是面向摄影师和工作室的自托管照片与视频图库，以Docker容器的形式运行在你自己的服务器上。一个可选的额外工作进程会在你自己的硬件上用OpenAI CLIP模型为上传的图片打标签。本评测依据2026年12月25日阅读的官网、README、机器学习指南、要求指南和1.2.0版本发布页；PromptQuorum没有安装或测试过Lumio。",
    "metaDescription": "Lumio的CLIP图片标签是一个可选的额外工作进程，需多约4GB内存。介绍Docker部署方式、FSL许可证的限制，以及安装前需要确认的各项事项。",
    "twitterDescription": "Lumio的CLIP图片标签是一个可选的额外工作进程，需多约4GB内存。介绍Docker部署方式、FSL许可证的限制，以及安装前需要确认的各项事项。",
    "audience": "想了解Lumio托管要求、费用、可选本地AI标签如何工作，以及哪些说法无法从资料中确认的摄影师、工作室和制作公司。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lumio评测",
    "targetKeywords": [
      "lumio 评测",
      "摄影师 自托管 图库",
      "lumio clip ai标签",
      "picdrop pixieset 自托管替代",
      "lumio docker compose",
      "lumio fsl 许可证"
    ],
    "current_hardware_mentioned": [
      "Linux server (amd64 or arm64)",
      "NVIDIA GPU (optional)"
    ],
    "leadAnswerBlock": "**Lumio（1.2.0版，2026年12月22日发布）是面向摄影师和工作室的自托管照片与视频图库，通过Docker Compose运行，并带有可选的AI标签功能，在你自己的服务器上本地运行。** **AI部分默认关闭：标准工作进程将其禁用，需要额外的工作进程才能开启。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Lumio会把我的照片发送给AI服务吗？",
        "answer": "根据机器学习指南，不会：可选的CLIP标签在你自己的服务器上运行，不调用外部API。额外工作进程首次启动时会从Hugging Face下载模型，之后可离线运行。",
        "bullets": [
          "运行于装有Docker Engine 24及以上和Compose v2的Linux服务器，支持amd64或arm64。",
          "根据要求指南，仅照片图库约需2个vCPU和4GB内存。",
          "包含RAW支持、视频串流，以及带评论和手绘批注的客户审片功能。",
          "代码以FSL-1.1提供，并非OSI认可的开源许可证。"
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
        "label": "安装Lumio之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Lumio是什么",
        "anchor": "what-is-lumio"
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
        "label": "价格",
        "anchor": "pricing"
      },
      {
        "label": "资料中确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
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
            "text": "Lumio是用Docker运行的摄影师自托管图库，可选用本地AI模型为图片打标签。"
          },
          {
            "type": "plain-terms",
            "text": "你自己托管图库并与客户共享选片，还可以加装一个工作进程，用开放的CLIP模型在自己的硬件上给新上传的图片打标签。"
          }
        ],
        "items": [
          "维护情况：1.2.0版于2026年12月22日发布，不适用停止维护警告；仓库创建于2026年5月31日。",
          "许可证：FSL-1.1-ALv2，源码可见；每个版本在发布两年后转为Apache-2.0。",
          "费用：据官网，自托管只需承担服务器费用；另有付费的Lumio Cloud。",
          "运营方：法律声明列出德国埃伯巴赫的STRUEX UG。",
          "依据：2026年12月25日阅读的官网、README、指南和发布页，未做实际测试。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum没有安装、运行或测量Lumio。下文关于速度、标签质量和隐私的说法均来自开发者。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装Lumio之前",
        "content": "**Lumio的AI标签是不含在标准安装中的可选附加功能；请先判断自己是否需要，以及服务器能否承受。**",
        "items": [
          "官网没有突出的内容：根据[机器学习指南](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)，自动标签是可选的，标准工作进程中默认禁用；所读首页没有提到它。",
          "已知限制：[要求指南](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md)为标签功能额外增加约2个vCPU和4GB内存；GPU加速需要amd64上的NVIDIA显卡，在ARM上标签在CPU上运行。",
          "注意：许可证不是开源许可证，不允许把Lumio作为竞争性托管服务提供，且[自托管指南](https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md)要求每次更新前先导出Postgres备份。",
          "替代方案：[Immich](/zh/power-local-llm/immich-review)、[PhotoPrism](/zh/power-local-llm/photoprism-review)或[LibrePhotos](/zh/power-local-llm/librephotos-review)。",
          "本页补充的内容：可选AI部分的实际代价、许可证限制，以及与个人照片库的对比。"
        ],
        "note": "2026年12月25日查阅；PromptQuorum没有安装或测试Lumio。"
      },
      "overview": {
        "id": "what-is-lumio",
        "title": "Lumio是什么",
        "content": [
          "**Lumio是面向摄影师和工作室的图库平台：客户可以浏览、点赞、评论并在照片和视频上批注，工作室则管理图库、审片和可选的冲印商店。** 据README，它以Docker容器运行（Next.js前端、Fastify API、Python工作进程、Postgres、Redis和兼容S3的存储）；代码位于[markusthiel/lumio](https://github.com/markusthiel/lumio)，[lumio-app.de](https://lumio-app.de)的法律声明将STRUEX UG列为运营方。",
          "可选的AI部分在你硬件上的额外工作进程中，上传时用开放的OpenAI CLIP模型（默认ViT-B-32）为图片打标签；超过置信度阈值的标签会被保存并可搜索，客户也可按标签筛选。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Lumio没有安装程序：克隆仓库、填写配置文件，再用Docker Compose启动。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "自托管",
            "获取方式": "[github.com/markusthiel/lumio](https://github.com/markusthiel/lumio)（git clone后运行docker compose up -d）"
          },
          {
            "选项": "最新版本",
            "获取方式": "[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)"
          },
          {
            "选项": "官网",
            "获取方式": "[lumio-app.de](https://lumio-app.de)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[lumio-app.de/datenschutz](https://lumio-app.de/datenschutz/)（仅限网站）"
          },
          {
            "选项": "AI标签指南",
            "获取方式": "[docs/ML.md](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)"
          },
          {
            "选项": "托管版",
            "获取方式": "[lumio-cloud.de](https://lumio-cloud.de)（官网链接）"
          }
        ],
        "note": "核查的版本：1.2.0，据GitHub发布页于2026年12月22日发布，是核查时的最新版本。README称首次启动需3至5分钟，快速开始需要开放80和9000端口。PromptQuorum没有执行安装。"
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求",
        "content": [
          "**Lumio需要装有Docker Engine 24及以上和Compose v2的Linux服务器，所需内存取决于是否加入视频和AI标签。**"
        ],
        "columns": [
          "配置",
          "CPU",
          "内存"
        ],
        "rows": [
          {
            "配置": "仅照片，单个工作室",
            "CPU": "2 vCPU",
            "内存": "4GB"
          },
          {
            "配置": "单个工作室含视频",
            "CPU": "4 vCPU",
            "内存": "8GB"
          },
          {
            "配置": "加装AI自动标签",
            "CPU": "+2 vCPU",
            "内存": "+4GB"
          },
          {
            "配置": "多个工作室，托管运营",
            "CPU": "8 vCPU",
            "内存": "16GB"
          }
        ],
        "note": "根据要求指南：支持amd64和arm64，系统和图片约需5GB磁盘（含AI工作进程约7GB），并需开放80和443端口。机器学习指南给出CPU上每张约1至3秒、GPU上50至200毫秒；PromptQuorum两者都没有测量。"
      },
      "pricing": {
        "id": "pricing",
        "title": "价格",
        "content": [
          "**据官网，自托管Lumio只需承担服务器费用，代码采用FSL-1.1-ALv2许可。**"
        ],
        "columns": [
          "项目",
          "费用"
        ],
        "rows": [
          {
            "项目": "自托管Lumio",
            "费用": "无许可费（FSL-1.1-ALv2）"
          },
          {
            "项目": "你自己的服务器和存储",
            "费用": "自行承担"
          },
          {
            "项目": "Lumio Cloud",
            "费用": "按月订阅，见官网"
          },
          {
            "项目": "竞争性托管服务",
            "费用": "需商业许可，可申请"
          }
        ],
        "note": "2026年12月25日查阅。据README，个人、工作室和制作公司可在自己的业务中使用和修改Lumio；未经商业许可，不得为第三方搭建竞争性托管服务。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中确认的功能",
        "content": [
          "**以下各项均来自Lumio的官网、README或指南，均未经测试。**"
        ],
        "items": [
          "**图库与审片。** 客户可以点赞、打色标、评分、评论并在照片和视频上手绘批注，每个图库可使用自己的品牌样式。",
          "**RAW与视频。** CR3、NEF、ARW、DNG等RAW格式通过LibRaw读取，视频以自适应码率串流。",
          "**AI自动标签。** 上传时给出CLIP标签建议，按你设置的置信度阈值筛选，客户可按标签过滤。",
          "**冲印商店。** 可从图库出售照片冲印、画布和相册，Stripe支付为可选。",
          "**安全。** README列出带有效期和密码的分享链接、审计日志、双因素认证，以及可电子签署的GDPR第28条数据处理协议。",
          "**集成。** 签名的Webhook可通知其他工具，官网还提到面向Lightroom和Capture One的导出流程。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**机器学习指南称CLIP在你的服务器上本地运行，不调用外部API，模型下载后可离线工作。** AI工作进程首次启动时会从Hugging Face下载模型（约150MB）。",
          "lumio-app.de的隐私政策只涵盖信息网站及其联系表单，不涵盖你自己运行的安装。你启用的选项，例如冲印商店的Stripe支付或Webhook，会把数据发送给这些服务。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上均为开发者文档中的说法；PromptQuorum没有审计代码或网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**摄影师和工作室**：想从自己的服务器分享审片图库，而不是为托管图库服务付费。",
          "**制作公司**：为自己的客户维护图库，并能处理Docker、备份和更新。",
          "**对本地AI标签感兴趣的自托管爱好者**：服务器上有余量内存运行额外的工作进程。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**标签质量。** PromptQuorum没有让图片经过CLIP工作进程，因此标签准确度未经测试。",
          "**成熟度。** 仓库创建于2026年5月31日，v1.0.0到v1.2.0都在2026年12月22日发布。",
          "**Lumio Cloud。** 本评测没有阅读lumio-cloud.de的托管服务。",
          "**运维负担。** 据官网，备份、更新和存储由你负责；PromptQuorum没有测试。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Immich](/zh/power-local-llm/immich-review)",
            "平台": "Linux服务器、iOS、Android、网页",
            "价格/许可证": "免费 / AGPL-3.0",
            "主要区别": "个人照片库，含手机备份和智能搜索"
          },
          {
            "应用": "[PhotoPrism](/zh/power-local-llm/photoprism-review)",
            "平台": "Linux、macOS、Windows、网页",
            "价格/许可证": "免费增值 / AGPL-3.0",
            "主要区别": "个人照片库，含本地标签和人脸识别"
          },
          {
            "应用": "[LibrePhotos](/zh/power-local-llm/librephotos-review)",
            "平台": "Windows、Mac、Linux、网页",
            "价格/许可证": "免费 / MIT",
            "主要区别": "含人脸、图注和语义搜索的照片库"
          },
          {
            "应用": "[Photoview](/zh/power-local-llm/photoview-review)",
            "平台": "Linux、网页",
            "价格/许可证": "免费 / AGPL-3.0",
            "主要区别": "按文件夹组织、含人脸识别的图库"
          }
        ],
        "note": "这些工具用于整理自己的图库；Lumio则是为与客户共享图库而设计。请到各应用页面确认当前的价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Lumio需要GPU吗？",
            "a": "不需要。据机器学习指南，CPU上每张图片的标签约需1至3秒；NVIDIA GPU为可选，也能加速视频转码。"
          },
          {
            "q": "我可以用Lumio服务自己的客户吗？",
            "a": "可以。README允许工作室和制作公司在自己的业务和客户中使用Lumio；为第三方提供竞争性托管服务则需要商业许可。"
          },
          {
            "q": "我的照片存放在哪里？",
            "a": "存放在兼容S3的存储中：据README，可用自带的RustFS，或Cloudflare R2、Backblaze B2、Wasabi、Hetzner Object Storage等外部服务。"
          },
          {
            "q": "能在树莓派或Apple Silicon的Mac上运行吗？",
            "a": "要求指南将arm64列为完全支持，包括树莓派5；M系列Mac上的Docker Desktop建议用于测试，不建议用于生产。"
          },
          {
            "q": "Lumio的最新版本是什么？",
            "a": "GitHub上的最新版本是[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)，2026年12月22日发布，2026年12月25日查阅。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Lumio是面向摄影师的自托管图库平台；据其文档，它用开放的CLIP模型提供可选的本地AI标签，并把照片留在你自己的服务器上。它更新频繁，也公开了运行要求。但AI部分是一个约占4GB内存的额外工作进程，许可证是源码可见而非开源，仓库创建于2026年5月，而且PromptQuorum没有测试其中任何一项。它适合会运维Docker、希望从自己服务器进行客户审片的摄影师和工作室；只想要个人照片库的用户可对比[Immich](/zh/power-local-llm/immich-review)或[PhotoPrism](/zh/power-local-llm/photoprism-review)。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Lumio官网](https://lumio-app.de)：产品介绍、托管选项和法律声明，2026年12月25日查阅。",
          "[GitHub上的Lumio](https://github.com/markusthiel/lumio)：README、许可证摘要、功能和安装步骤，2026年12月25日查阅。",
          "[AI标签指南](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)和[要求指南](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md)：CLIP设置、内存和磁盘要求。",
          "[Lumio v1.2.0发布页](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)：发布日期和变更。",
          "[Lumio隐私政策](https://lumio-app.de/datenschutz/)：范围仅限官网。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Immich评测](/zh/power-local-llm/immich-review)：带手机备份和智能搜索的自托管照片库。",
          "[PhotoPrism评测](/zh/power-local-llm/photoprism-review)：带本地AI标签和人脸识别的自托管照片库。",
          "[LibrePhotos评测](/zh/power-local-llm/librephotos-review)：带语义搜索的自托管照片管理器。",
          "[Photoview评测](/zh/power-local-llm/photoview-review)：按文件夹组织的自托管照片图库。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Lumio 리뷰: 로컬 AI 태깅을 선택할 수 있는 셀프 호스팅 사진 갤러리",
    "seoTitle": "Lumio의 AI 태깅은 선택 기능: 설치 전 확인할 점",
    "intro": "Lumio는 사진가와 스튜디오를 위한 셀프 호스팅 사진·영상 갤러리로, 직접 운영하는 서버에서 Docker 컨테이너로 실행됩니다. 선택 사항인 추가 워커가 내 하드웨어에서 OpenAI CLIP 모델로 업로드된 이미지에 태그를 붙입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, README, ML 가이드, 요구 사항 가이드, 1.2.0 릴리스를 바탕으로 하며, PromptQuorum은 Lumio를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Lumio의 CLIP 이미지 태깅은 RAM이 약 4GB 더 필요한 선택형 추가 워커입니다. Docker 설치, FSL 라이선스, 설치 전 확인할 점을 정리했습니다.",
    "twitterDescription": "Lumio의 CLIP 이미지 태깅은 RAM이 약 4GB 더 필요한 선택형 추가 워커입니다. Docker 설치, FSL 라이선스, 설치 전 확인할 점을 정리했습니다.",
    "audience": "Lumio 호스팅에 필요한 환경, 비용, 선택형 로컬 AI 태깅의 작동 방식, 자료로 확인되지 않는 주장을 알고 싶은 사진가, 스튜디오, 제작사.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lumio 리뷰",
    "targetKeywords": [
      "lumio 리뷰",
      "사진가 셀프 호스팅 갤러리",
      "lumio clip ai 태깅",
      "picdrop pixieset 셀프 호스팅 대안",
      "lumio docker compose",
      "lumio fsl 라이선스"
    ],
    "current_hardware_mentioned": [
      "Linux server (amd64 or arm64)",
      "NVIDIA GPU (optional)"
    ],
    "leadAnswerBlock": "**Lumio(1.2.0 버전, 2026년 12월 22일 공개)는 사진가와 스튜디오를 위한 셀프 호스팅 사진·영상 갤러리로, Docker Compose로 실행되며 내 서버에서 로컬로 작동하는 선택형 AI 태깅을 제공합니다.** **AI 부분은 기본적으로 꺼져 있습니다. 표준 워커에서는 비활성화되어 있고, 켜려면 추가 워커가 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Lumio는 내 사진을 AI 서비스로 보내나요?",
        "answer": "ML 가이드에 따르면 보내지 않습니다. 선택형 CLIP 태깅은 내 서버에서 실행되며 외부 API를 호출하지 않습니다. 추가 워커를 처음 시작할 때 Hugging Face에서 모델을 내려받고, 그 뒤에는 오프라인으로 작동합니다.",
        "bullets": [
          "Docker Engine 24 이상과 Compose v2가 있는 Linux 서버(amd64 또는 arm64)에서 실행됩니다.",
          "요구 사항 가이드에 따르면 사진 갤러리만 쓸 때 약 2 vCPU와 4GB RAM이 필요합니다.",
          "RAW 지원, 영상 스트리밍, 댓글과 그리기 주석을 쓰는 고객 검토 기능이 있습니다.",
          "소스는 FSL-1.1로 공개되어 있으며 OSI 승인 오픈소스 라이선스는 아닙니다."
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
        "label": "Lumio를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Lumio란",
        "anchor": "what-is-lumio"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "자료로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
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
            "text": "Lumio는 Docker로 실행하는 사진가용 셀프 호스팅 갤러리로, 로컬 AI 모델로 이미지에 태그를 붙이는 기능을 선택적으로 추가할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "갤러리를 직접 호스팅해 고객과 선별 작업을 공유하고, 내 하드웨어에서 공개 CLIP 모델로 새 업로드에 태그를 붙이는 워커를 추가할 수 있습니다."
          }
        ],
        "items": [
          "유지보수: 1.2.0 버전이 2026년 12월 22일에 공개되어 방치 프로젝트 경고는 해당하지 않으며, 저장소는 2026년 5월 31일에 만들어졌습니다.",
          "라이선스: FSL-1.1-ALv2(소스 공개). 각 버전은 공개 2년 뒤 Apache-2.0으로 전환됩니다.",
          "비용: 공식 사이트에 따르면 셀프 호스팅은 서버 비용만 듭니다. 유료 Lumio Cloud도 있습니다.",
          "운영사: 법적 고지에 독일 에버바흐의 STRUEX UG가 나와 있습니다.",
          "근거: 2026년 12월 25일에 확인한 공식 사이트, README, 가이드, 릴리스 페이지이며 직접 테스트는 하지 않았습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Lumio를 설치, 실행, 측정하지 않았습니다. 아래의 속도, 태깅 품질, 개인정보에 대한 서술은 개발자의 주장입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Lumio를 설치하기 전에",
        "content": "**Lumio의 AI 태깅은 표준 설치에 포함되지 않은 선택 기능입니다. 먼저 필요한지, 서버가 감당할 수 있는지 판단하세요.**",
        "items": [
          "공식 사이트가 강조하지 않는 점: [ML 가이드](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)에 따르면 자동 태깅은 선택 사항이며 표준 워커에서 비활성화되어 있습니다. 확인한 홈페이지에는 언급이 없습니다.",
          "알려진 제한: [요구 사항 가이드](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md)는 태깅을 위해 약 2 vCPU와 4GB RAM을 더하며, GPU 가속은 amd64의 NVIDIA 카드가 필요합니다. ARM에서는 태깅이 CPU에서 실행됩니다.",
          "주의: 라이선스는 오픈소스가 아니며 경쟁 호스팅 서비스로 Lumio를 제공하는 것은 허용되지 않습니다. [셀프 호스팅 가이드](https://github.com/markusthiel/lumio/blob/main/docs/SELFHOSTING.md)는 업데이트 전에 Postgres 덤프를 만들라고 안내합니다.",
          "대안: [Immich](/ko/power-local-llm/immich-review), [PhotoPrism](/ko/power-local-llm/photoprism-review), [LibrePhotos](/ko/power-local-llm/librephotos-review).",
          "이 글이 더하는 것: 선택형 AI 부분의 실제 비용, 라이선스 제한, 개인 사진 라이브러리와의 비교."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Lumio를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-lumio",
        "title": "Lumio란",
        "content": [
          "**Lumio는 사진가와 스튜디오를 위한 갤러리 플랫폼입니다. 고객은 사진과 영상을 보고 좋아요, 댓글, 그리기 주석을 남기며, 스튜디오는 갤러리와 검토, 선택형 인화 상점을 관리합니다.** README에 따르면 Docker 컨테이너(Next.js 프런트엔드, Fastify API, Python 워커, Postgres, Redis, S3 호환 스토리지)로 실행되며, 코드는 [markusthiel/lumio](https://github.com/markusthiel/lumio)에 있고 [lumio-app.de](https://lumio-app.de)의 법적 고지는 STRUEX UG를 운영사로 밝힙니다.",
          "선택형 AI 부분은 내 하드웨어의 추가 워커에서 업로드 시 공개 OpenAI CLIP 모델(기본 ViT-B-32)로 이미지에 태그를 붙입니다. 신뢰도 임계값을 넘은 태그가 저장되어 검색할 수 있고, 고객도 태그로 걸러 볼 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Lumio에는 설치 프로그램이 없습니다. 저장소를 복제하고 설정 파일을 채운 뒤 Docker Compose로 시작합니다.**"
        ],
        "columns": [
          "옵션",
          "받는 곳"
        ],
        "rows": [
          {
            "옵션": "셀프 호스팅",
            "받는 곳": "[github.com/markusthiel/lumio](https://github.com/markusthiel/lumio) (git clone 후 docker compose up -d)"
          },
          {
            "옵션": "최신 릴리스",
            "받는 곳": "[v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)"
          },
          {
            "옵션": "공식 사이트",
            "받는 곳": "[lumio-app.de](https://lumio-app.de)"
          },
          {
            "옵션": "개인정보 처리방침",
            "받는 곳": "[lumio-app.de/datenschutz](https://lumio-app.de/datenschutz/) (사이트만 해당)"
          },
          {
            "옵션": "AI 태깅 가이드",
            "받는 곳": "[docs/ML.md](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)"
          },
          {
            "옵션": "호스팅 버전",
            "받는 곳": "[lumio-cloud.de](https://lumio-cloud.de) (공식 사이트 링크)"
          }
        ],
        "note": "확인한 버전은 1.2.0으로, GitHub 릴리스 페이지에 따르면 2026년 12월 22일에 공개되었고 확인 시점의 최신 버전이었습니다. README는 첫 시작에 3~5분이 걸리고 빠른 시작에는 80번과 9000번 포트를 열어야 한다고 설명합니다. PromptQuorum은 설치를 실행하지 않았습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "content": [
          "**Lumio에는 Docker Engine 24 이상과 Compose v2가 있는 Linux 서버가 필요하며, 필요한 메모리는 영상과 AI 태깅을 더하는지에 따라 달라집니다.**"
        ],
        "columns": [
          "구성",
          "CPU",
          "RAM"
        ],
        "rows": [
          {
            "구성": "사진만, 스튜디오 1개",
            "CPU": "2 vCPU",
            "RAM": "4GB"
          },
          {
            "구성": "영상 포함, 스튜디오 1개",
            "CPU": "4 vCPU",
            "RAM": "8GB"
          },
          {
            "구성": "AI 자동 태깅 추가",
            "CPU": "+2 vCPU",
            "RAM": "+4GB"
          },
          {
            "구성": "스튜디오 여러 개, 호스팅",
            "CPU": "8 vCPU",
            "RAM": "16GB"
          }
        ],
        "note": "요구 사항 가이드에 따르면 amd64와 arm64를 지원하고, 시스템과 이미지에 약 5GB 디스크(AI 워커 포함 약 7GB), 80번과 443번 포트가 필요합니다. ML 가이드는 CPU에서 이미지당 1~3초, GPU에서 50~200밀리초로 안내하지만 PromptQuorum은 둘 다 측정하지 않았습니다."
      },
      "pricing": {
        "id": "pricing",
        "title": "가격",
        "content": [
          "**공식 사이트에 따르면 Lumio 셀프 호스팅에는 서버 비용만 들며, 코드는 FSL-1.1-ALv2로 제공됩니다.**"
        ],
        "columns": [
          "항목",
          "비용"
        ],
        "rows": [
          {
            "항목": "셀프 호스팅 Lumio",
            "비용": "라이선스 비용 없음 (FSL-1.1-ALv2)"
          },
          {
            "항목": "내 서버와 스토리지",
            "비용": "직접 부담"
          },
          {
            "항목": "Lumio Cloud",
            "비용": "월 구독, 공식 사이트 참고"
          },
          {
            "항목": "경쟁 호스팅 서비스",
            "비용": "상용 라이선스 문의"
          }
        ],
        "note": "2026년 12월 25일에 확인했습니다. README에 따르면 개인, 스튜디오, 제작사는 자신의 사업에서 Lumio를 사용하고 수정할 수 있으며, 상용 라이선스 없이 제3자를 위한 경쟁 호스팅 서비스를 만드는 것은 허용되지 않습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인된 기능",
        "content": [
          "**아래 항목은 모두 Lumio의 공식 사이트, README, 가이드에 근거하며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**갤러리와 검토.** 고객은 사진과 영상에 좋아요, 색상 표시, 평점, 댓글, 그리기 주석을 남길 수 있고, 갤러리마다 자체 브랜딩을 쓸 수 있습니다.",
          "**RAW와 영상.** CR3, NEF, ARW, DNG 같은 RAW 형식은 LibRaw로 읽고, 영상은 적응형 비트레이트로 스트리밍됩니다.",
          "**AI 자동 태깅.** 업로드 시 CLIP 태그가 제안되고, 설정한 신뢰도 임계값으로 걸러지며, 고객이 태그로 필터링할 수 있습니다.",
          "**인화 상점.** 갤러리에서 인화, 캔버스, 포토북을 판매할 수 있으며 Stripe 결제는 선택 사항입니다.",
          "**보안.** README는 유효 기간과 비밀번호가 있는 공유 링크, 감사 로그, 2단계 인증, 전자 서명이 가능한 GDPR 제28조 데이터 처리 계약을 언급합니다.",
          "**연동.** 서명된 웹훅으로 다른 도구에 알릴 수 있고, 공식 사이트는 Lightroom과 Capture One용 내보내기 흐름도 언급합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**ML 가이드에 따르면 CLIP은 외부 API 호출 없이 내 서버에서 로컬로 실행되며, 모델을 내려받은 뒤에는 오프라인으로 작동합니다.** AI 워커를 처음 시작할 때 Hugging Face에서 모델(약 150MB)을 내려받습니다.",
          "lumio-app.de의 개인정보 처리방침은 정보 사이트와 문의 양식만 다루며, 직접 운영하는 설치본은 다루지 않습니다. 인화 상점의 Stripe 결제나 웹훅처럼 직접 켠 옵션은 해당 서비스로 데이터를 보냅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자 문서에 근거한 서술이며, PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**사진가와 스튜디오**: 유료 호스팅 갤러리 서비스 대신 내 서버에서 검토용 갤러리를 공유하고 싶은 분.",
          "**제작사**: 자사 고객을 위해 갤러리를 운영하고 Docker, 백업, 업데이트를 다룰 수 있는 분.",
          "**로컬 AI 태깅에 관심 있는 셀프 호스팅 애호가**: 추가 워커를 돌릴 서버 메모리에 여유가 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**태깅 품질.** PromptQuorum은 이미지를 CLIP 워커에 넣어 보지 않았으므로 태그 정확도는 테스트되지 않았습니다.",
          "**성숙도.** 저장소는 2026년 5월 31일에 만들어졌고, v1.0.0부터 v1.2.0까지 모두 2026년 12월 22일에 공개되었습니다.",
          "**Lumio Cloud.** lumio-cloud.de의 호스팅 서비스는 이 리뷰에서 읽지 않았습니다.",
          "**운영 부담.** 공식 사이트에 따르면 백업, 업데이트, 스토리지는 사용자가 관리하며 PromptQuorum은 테스트하지 않았습니다."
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
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Immich](/ko/power-local-llm/immich-review)",
            "플랫폼": "Linux 서버, iOS, Android, 웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "휴대폰 백업과 스마트 검색이 있는 개인용"
          },
          {
            "앱": "[PhotoPrism](/ko/power-local-llm/photoprism-review)",
            "플랫폼": "Linux, macOS, Windows, 웹",
            "가격 / 라이선스": "부분 무료 / AGPL-3.0",
            "주요 차이": "로컬 라벨과 얼굴 인식이 있는 개인용"
          },
          {
            "앱": "[LibrePhotos](/ko/power-local-llm/librephotos-review)",
            "플랫폼": "Windows, Mac, Linux, 웹",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "얼굴, 캡션, 의미 검색을 갖춘 라이브러리"
          },
          {
            "앱": "[Photoview](/ko/power-local-llm/photoview-review)",
            "플랫폼": "Linux, 웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "폴더 기반에 얼굴 인식이 있는 갤러리"
          }
        ],
        "note": "이 도구들은 내 라이브러리를 정리하는 용도이고, Lumio는 고객과 갤러리를 공유하도록 설계되었습니다. 현재 가격, 라이선스, 플랫폼은 각 앱 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Lumio에 GPU가 필요한가요?",
            "a": "아니요. ML 가이드에 따르면 CPU 태깅은 이미지당 약 1~3초입니다. NVIDIA GPU는 선택 사항이며 영상 트랜스코딩도 빠르게 해 줍니다."
          },
          {
            "q": "내 고객을 위해 Lumio를 운영해도 되나요?",
            "a": "네. README는 스튜디오와 제작사가 자신의 사업과 고객을 위해 Lumio를 쓰는 것을 허용합니다. 제3자를 위한 경쟁 호스팅 서비스에는 상용 라이선스가 필요합니다."
          },
          {
            "q": "내 사진은 어디에 저장되나요?",
            "a": "S3 호환 스토리지입니다. README에 따르면 번들된 RustFS나 Cloudflare R2, Backblaze B2, Wasabi, Hetzner Object Storage 같은 외부 서비스를 쓸 수 있습니다."
          },
          {
            "q": "라즈베리 파이나 Apple Silicon Mac에서 실행되나요?",
            "a": "요구 사항 가이드는 라즈베리 파이 5를 포함해 arm64를 완전히 지원한다고 밝힙니다. M 시리즈 Mac의 Docker Desktop은 테스트용으로 권장되고 운영용으로는 권장되지 않습니다."
          },
          {
            "q": "Lumio의 최신 버전은 무엇인가요?",
            "a": "GitHub의 최신 릴리스는 [v1.2.0](https://github.com/markusthiel/lumio/releases/tag/v1.2.0)으로 2026년 12월 22일에 공개되었으며, 2026년 12월 25일에 확인했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Lumio는 문서에 따르면 공개 CLIP 모델로 선택형 로컬 AI 태깅을 더하고 사진을 내 서버에 두는 사진가용 셀프 호스팅 갤러리 플랫폼입니다. 업데이트가 잦고 요구 사항도 공개되어 있습니다. 다만 AI 부분은 약 4GB RAM을 쓰는 추가 워커이고, 라이선스는 오픈소스가 아니라 소스 공개형이며, 저장소는 2026년 5월에 만들어졌고, PromptQuorum은 이 중 아무것도 테스트하지 않았습니다. Docker를 운영할 수 있고 내 서버에서 고객 검토를 하려는 사진가와 스튜디오에 맞습니다. 개인 사진 라이브러리만 필요하다면 [Immich](/ko/power-local-llm/immich-review)나 [PhotoPrism](/ko/power-local-llm/photoprism-review)과 비교해 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Lumio 공식 사이트](https://lumio-app.de): 제품 설명, 호스팅 옵션, 법적 고지. 2026년 12월 25일 확인.",
          "[GitHub의 Lumio](https://github.com/markusthiel/lumio): README, 라이선스 요약, 기능, 설치 단계. 2026년 12월 25일 확인.",
          "[AI 태깅 가이드](https://github.com/markusthiel/lumio/blob/main/docs/ML.md)와 [요구 사항 가이드](https://github.com/markusthiel/lumio/blob/main/docs/REQUIREMENTS.md): CLIP 설정, 메모리와 디스크 요구 사항.",
          "[Lumio v1.2.0 릴리스](https://github.com/markusthiel/lumio/releases/tag/v1.2.0): 공개일과 변경 사항.",
          "[Lumio 개인정보 처리방침](https://lumio-app.de/datenschutz/): 공식 사이트만 대상."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Immich 리뷰](/ko/power-local-llm/immich-review): 휴대폰 백업과 스마트 검색이 있는 셀프 호스팅 사진 라이브러리.",
          "[PhotoPrism 리뷰](/ko/power-local-llm/photoprism-review): 로컬 AI 라벨과 얼굴 인식이 있는 셀프 호스팅 라이브러리.",
          "[LibrePhotos 리뷰](/ko/power-local-llm/librephotos-review): 의미 검색이 있는 셀프 호스팅 사진 관리자.",
          "[Photoview 리뷰](/ko/power-local-llm/photoview-review): 폴더 기반 셀프 호스팅 사진 갤러리."
        ]
      }
    }
  },
}
