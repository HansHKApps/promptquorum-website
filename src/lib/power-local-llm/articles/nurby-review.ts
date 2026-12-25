// Nurby Review: Self-Hosted AI Camera Recorder Whose Site Terms and AGPL Licence Disagree
// Slug: nurby-review
// Companion to: frigate-review, scrypted-review, viseron-review, llm-vision-review
// Sources (all read 2026-12-25, no hands-on testing): nurby.ai (robots.txt allows all; pages rendered by script, read from the served HTML: features, privacy, terms; terms and privacy last updated 9/17/2026),
// the eshpelin/nurby GitHub repository (README, llms.txt, LICENSE, VERSION, scripts/install.sh). No GitHub release or tag exists; VERSION says 0.1.0; newest substantive commit on main 2026-12-15.
// HQ unset: the privacy policy, terms and repository name no company, address or country. The app is free per the README; no prices are published, so non-EN blocks carry no currency figures.
// No pictures (owner rule 2026-12-25): no heroImage in any block.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://nurby.ai/terms",
    nugget: {
      angle: "website terms and the AGPL licence disagree",
      fact: "The website terms grant a limited, revocable licence for personal, non-commercial use, bar modifying, copying or distributing the software and mention subscription fees, while the repository carries the AGPL-3.0 licence and the README says there is no paid tier.",
      sourceUrl: "https://nurby.ai/terms",
      readDate: "2026-12-25",
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Nurby Review: Self-Hosted AI Camera Recorder Whose Site Terms and AGPL Licence Disagree",
    seoTitle: "Nurby Review: Site Terms and AGPL Licence Disagree",
    intro: "Nurby is a free, self-hosted camera recorder for macOS, Windows and Linux that adds face, plate and object recognition and plain-language questions about footage, run through Docker. This review reflects the official site, the project's README and licence, checked on 25 December 2026; PromptQuorum has not installed or tested Nurby.",
    metaDescription: "Nurby is a self-hosted AI camera recorder with face and plate recognition. Its website terms differ from its AGPL licence. Needs, privacy and limits.",
    twitterDescription: "Nurby review: self-hosted AI camera recorder with face and plate recognition. Its site terms and AGPL licence disagree. What it needs and what is unverified.",
    audience: "Readers who run or plan to run IP cameras at home or in a small business and want to know what Nurby needs, why its licence terms conflict, what it sends out and which of its claims the sources leave unconfirmed.",
    readTime: "8 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Nurby review",
    targetKeywords: [
      "nurby review",
      "nurby ai camera",
      "self-hosted nvr face recognition",
      "nurby licence agpl terms",
      "nurby ollama",
      "nurby home assistant",
      "nurby docker install",
    ],
    current_models_mentioned: ["Ollama", "YOLO"],
    leadAnswerBlock: "**Nurby (version 0.1.0) is a free, self-hosted camera recorder with face, plate and object recognition, built on Docker.** **Its website terms offer a limited personal-use licence and mention subscription fees, while its repository carries the AGPL-3.0 licence and the README says there is no paid tier; the sources do not settle which applies.**",
    quickAnswerTop: {
      en: {
        question: "Which licence applies to Nurby?",
        answer: "The sources disagree and PromptQuorum cannot say which governs. The repository carries AGPL-3.0, and the README says there is no paid tier. The website terms, last updated on 17 September 2026, grant a limited, revocable licence for personal, non-commercial use and bar copying, modifying and distributing the software. Ask the maker before you rely on either.",
        bullets: [
          "Needs Docker, about 4 GB of free RAM for a small setup, and a first build of 5 to 20 minutes, per the README.",
          "A vision model is optional: local through Ollama, or OpenAI, Anthropic or Gemini per camera; detection and recognition run without one.",
          "Faces and licence plates are recognised and stored, and the terms put compliance with monitoring and privacy laws on you.",
          "No company, address or country is named in the privacy policy, terms or repository.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer",
      },
      {
        label: "Before You Install Nurby",
        anchor: "before-you-install",
      },
      {
        label: "What Is Nurby?",
        anchor: "what-is-nurby",
      },
      {
        label: "Get It",
        anchor: "get-it",
      },
      {
        label: "Requirements",
        anchor: "requirements",
      },
      {
        label: "Features Confirmed by the Sources",
        anchor: "key-features",
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy",
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use",
      },
      {
        label: "What We Could Not Verify",
        anchor: "who-should-not-use",
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Related Reading",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Nurby is a free, self-hosted camera recorder with face and plate recognition and an optional local or cloud vision model, whose website terms differ from its AGPL licence.",
          },
          {
            type: "plain-terms",
            text: "You run Nurby in Docker on your own computer, connect your IP cameras and let it record, recognise people and vehicles and answer questions about the footage; a vision model is optional.",
          },
        ],
        items: [
          "Maintenance: no GitHub release or tag exists and the VERSION file says 0.1.0; the newest code change on the main branch is from 15 December 2026, so no stale-project warning applies.",
          "Licence conflict: AGPL-3.0 in the repository, but website terms for personal, non-commercial use with a bar on copying and modifying.",
          "Setup: Docker, about 4 GB of free RAM for a small setup and a first build of 5 to 20 minutes; a GPU is optional.",
          "Models: a local vision model through Ollama or cloud providers per camera; a 200B-parameter local model needs serious hardware, per the site.",
          "Maker: no company, address or country is named in the privacy policy, terms or repository.",
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the Nurby site, privacy policy, terms and the GitHub repository, checked on 25 December 2026. PromptQuorum has not installed, run or benchmarked Nurby, so recognition accuracy, speed and the licence position are not assessed.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Nurby",
        content: "**Nurby's website terms and its repository licence say different things, and it stores faces and plates, so settle the licence question and your legal duties before you point cameras at it.**",
        items: [
          "What the headline does not say: the website [terms](https://nurby.ai/terms) grant a limited, non-exclusive, non-transferable and revocable licence for personal, non-commercial use and bar modifying, copying or distributing the software, and mention subscription fees, while the repository [licence](https://github.com/eshpelin/nurby/blob/main/LICENSE) is AGPL-3.0 and the [README](https://github.com/eshpelin/nurby#faq) says there is no paid tier. We cannot tell which governs; ask the maker.",
          "Known limits: there is no GitHub release (the VERSION file says 0.1.0), the first Docker build takes 5 to 20 minutes, and on a Mac Docker cannot use the Apple graphics chip, so the bundled Ollama runs on the CPU and a vision model can take tens of seconds per frame, per the README.",
          "Be careful: faces, licence plates and people are recognised and stored in a database, the terms put compliance with monitoring and privacy laws and consent on you, the README suggests running Ollama natively and binding it to all network interfaces, and the install page offers a script you pipe into bash (read it first).",
          "Alternatives: [Frigate](/power-local-llm/frigate-review), [Scrypted](/power-local-llm/scrypted-review), [Viseron](/power-local-llm/viseron-review) or [LLM Vision](/power-local-llm/llm-vision-review).",
          "What this page adds: the licence and terms mismatch and the hardware reality of the local vision model in one place.",
        ],
        note: "Read on 25 December 2026; PromptQuorum has not installed or tested Nurby and gives no legal advice.",
      },
      overview: {
        id: "what-is-nurby",
        title: "What Is Nurby?",
        content: [
          "**Nurby is a self-hosted network video recorder: it ingests RTSP and ONVIF cameras, detects objects, recognises faces and licence plates, and lets you ask questions about your footage in plain language.** Per the README it also runs rules that notify you, call webhooks or sound alarms, connects to Home Assistant through MQTT and offers a REST API and an MCP server. It is published at [nurby.ai](https://nurby.ai), with the code at [eshpelin/nurby](https://github.com/eshpelin/nurby).",
          "The README says detection, recording, face and plate recognition and rules run on a CPU without a vision model, and that a vision model, local through Ollama or from OpenAI, Anthropic or Gemini, only adds scene descriptions, plain-language answers and digests. It also describes a Guardian feature for daycares and eldercare homes that shows a parent one dependant with other faces blurred.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Nurby runs from Docker; there is no installer and no GitHub release, only a repository with an install script and manual steps.**",
        ],
        columns: ["Option", "How to get it"],
        rows: [
          {
            Option: "Install script",
            "How to get it": "A curl command from the README that pipes install.sh into bash; it checks git, curl, unzip and Docker, fetches models of about 430 MB, builds and starts the stack, and NURBY_DRY_RUN=1 shows what it would do",
          },
          {
            Option: "Manual",
            "How to get it": "git clone, cp .env.example .env, bash scripts/fetch-models.sh, then docker compose up --build",
          },
          {
            Option: "Mobile app",
            "How to get it": "The README describes a Flutter companion app and says its screenshots show design direction, not the literal layout",
          },
          {
            Option: "Price",
            "How to get it": "Free per the README; the website terms mention subscription fees",
          },
          {
            Option: "Website",
            "How to get it": "[nurby.ai](https://nurby.ai)",
          },
          {
            Option: "Terms and privacy",
            "How to get it": "[nurby.ai/terms](https://nurby.ai/terms) and [nurby.ai/privacy](https://nurby.ai/privacy), both last updated 17 September 2026",
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/eshpelin/nurby](https://github.com/eshpelin/nurby) (AGPL-3.0 in the LICENSE file)",
          },
        ],
        note: "Version reviewed: 0.1.0 from the VERSION file, because no release or tag exists. The newest code change on the main branch is from 15 December 2026. Commands are as printed in the README on 25 December 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Nurby needs Docker and about 4 GB of free RAM for a small setup; a graphics card is optional, but a local vision model needs far more.**",
        ],
        columns: ["Item", "What the sources say"],
        rows: [
          {
            Item: "Software",
            "What the sources say": "Docker and Docker Compose, the supported way to run the full stack",
          },
          {
            Item: "Memory",
            "What the sources say": "About 4 GB of free RAM for a small setup; more for larger local vision models",
          },
          {
            Item: "Graphics card",
            "What the sources say": "Optional; the perception pipeline is tuned to run on a CPU",
          },
          {
            Item: "Vision model",
            "What the sources say": "Optional; local through Ollama or OpenAI, Anthropic or Gemini; a 200B-parameter local model needs serious hardware, per the features page",
          },
          {
            Item: "Mac",
            "What the sources say": "Docker Desktop cannot reach the Apple GPU, so the bundled Ollama runs on the CPU; the README suggests native Ollama",
          },
          {
            Item: "Cameras",
            "What the sources say": "RTSP, ONVIF, HTTP MJPEG or snapshot, HLS, USB, file or a webcam",
          },
          {
            Item: "First build",
            "What the sources say": "5 to 20 minutes, per the README",
          },
        ],
        note: "The sources give no recognition-accuracy or frame-rate figures. Disk needs depend on cameras, retention and models and were not checked.",
      },
      features: {
        id: "key-features",
        title: "Features Confirmed by the Sources",
        content: [
          "**Every item below comes from the Nurby site or README; none has been tested.**",
        ],
        items: [
          "**Recognition.** Object detection with a catalogue of YOLO models, face recognition with grouping of unknown faces into people, body re-identification, licence plate reading and audio events such as a baby cry or glass break.",
          "**Ask Nurby.** Plain-language questions about footage, such as where a pet was last night, answered with cited results when a vision model is configured.",
          "**Rules.** Triggers and conditions with actions such as email, webhooks, a siren or a second AI confirmation before firing.",
          "**Home Assistant and API.** MQTT with automatic Home Assistant discovery, a documented REST API, signed webhooks and an MCP server.",
          "**Privacy controls.** Per-person blur and a nudity blur, privacy zones, and role-based access to cameras.",
          "**Guardian.** A facility view that follows one person and blurs everyone else; the README says sightings can match an approved pickup entry but do not confirm a handover.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per the privacy policy, Nurby processes video locally and no video footage is uploaded to the maker's servers; creating an account collects an email address, and anonymized usage data may be collected.** The README says that with a local model nothing leaves your network, and that cloud vision models (OpenAI, Anthropic, Gemini) are optional and can be chosen per camera. The sources we read do not say what a cloud provider receives, so check before you enable one.",
          "Faces, licence plates and people are recognised and stored. The terms say you are responsible for complying with applicable privacy and monitoring laws and for obtaining appropriate consent when monitoring individuals.",
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements, not audit results. PromptQuorum has not inspected the network traffic or source code for them. The terms mention an account and the README describes a first-run wizard with no account wall; we could not reconcile the two. This is not legal advice.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Self-hosters who already run Docker** and want a camera recorder with recognition and plain-language search.",
          "**Readers who will settle the licence question with the maker** before relying on it for anything beyond a personal test.",
          "**People who can meet monitoring and consent rules** for the people their cameras see.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "What We Could Not Verify",
        items: [
          "**Which licence applies.** The website terms and the AGPL-3.0 licence differ, and PromptQuorum cannot say which governs.",
          "**Recognition accuracy and speed.** PromptQuorum ran no camera or model, and the sources give no figures.",
          "**Local vision model on ordinary hardware.** The site says a 200B-parameter model needs serious hardware; the README says it can take tens of seconds per frame on a Mac in Docker.",
          "**Network and privacy statements.** Not checked against the source code or network traffic.",
          "**Maker details.** No company, address or country is named.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: ["App", "Platforms", "Price / license", "Key difference"],
        rows: [
          {
            App: "[Frigate](/power-local-llm/frigate-review)",
            Platforms: "Linux, Mac",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted NVR with local object detection for IP cameras; optional event descriptions from a local LLM",
          },
          {
            App: "[Scrypted](/power-local-llm/scrypted-review)",
            Platforms: "Mac, Windows, Linux, iOS, Android, web, self-hosted",
            "Price / license": "Free core, paid NVR plugin",
            "Key difference": "Camera platform that streams to HomeKit, Google Home and Home Assistant, with optional local LLM summaries",
          },
          {
            App: "[Viseron](/power-local-llm/viseron-review)",
            Platforms: "Linux, self-hosted, Raspberry Pi",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted camera recorder with local object, face and plate detection, run in Docker",
          },
          {
            App: "[LLM Vision](/power-local-llm/llm-vision-review)",
            Platforms: "Self-hosted (Home Assistant)",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Home Assistant integration that analyses camera images with a local or cloud vision model",
          },
        ],
        note: "Compare current price, license and platforms on each app's own page before choosing; none of these was tested against Nurby.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Nurby free and open source?",
            a: "The repository carries AGPL-3.0 and the README says there is no paid tier. The website terms mention subscription fees and grant only a limited personal, non-commercial licence; PromptQuorum cannot say which applies, so ask the maker.",
          },
          {
            q: "Does Nurby need a graphics card or a vision model?",
            a: "No. Per the README, detection, recognition, recording and rules run on a CPU without a vision model, and a vision model only adds scene descriptions, answers and digests.",
          },
          {
            q: "Does my footage leave my network?",
            a: "Per the privacy policy, no video is uploaded to the maker's servers. The README says cloud vision models are optional and can be chosen per camera; the sources we read do not say what a cloud provider receives, so check before you enable one.",
          },
          {
            q: "Can I run Nurby on a Mac?",
            a: "Yes, in Docker, but Docker Desktop cannot use the Apple GPU, so the bundled Ollama runs on the CPU; the README recommends running Ollama natively.",
          },
          {
            q: "Who makes Nurby and where do I report problems?",
            a: "The privacy policy, terms and repository name no company. Bugs and ideas go to the [GitHub issue tracker](https://github.com/eshpelin/nurby/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Nurby is a free, self-hosted camera recorder that combines recognition, rules and plain-language search with a choice of local or cloud vision models, and its README is open about its hardware needs. Against that, its website terms and its AGPL-3.0 licence disagree, there is no release and no named maker, faces and plates are stored so the legal duties fall on you, the local vision model needs strong hardware, and PromptQuorum tested none of its recognition or privacy claims. It suits self-hosters who will first settle the licence question with the maker; anyone who needs clear licence terms today should look at the alternatives above.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Nurby website](https://nurby.ai) — features, checked 25 December 2026.",
          "[Nurby terms](https://nurby.ai/terms) — licence, restrictions, payment and user duties, last updated 17 September 2026.",
          "[Nurby privacy policy](https://nurby.ai/privacy) — local processing, account and analytics, last updated 17 September 2026.",
          "[Nurby README](https://github.com/eshpelin/nurby) — requirements, install, privacy and licence statements, checked 25 December 2026.",
          "[Licence file](https://github.com/eshpelin/nurby/blob/main/LICENSE) — AGPL-3.0, checked 25 December 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Frigate Review](/power-local-llm/frigate-review) — a self-hosted NVR with local object detection.",
          "[Scrypted Review](/power-local-llm/scrypted-review) — a camera platform for HomeKit, Google Home and Home Assistant.",
          "[Viseron Review](/power-local-llm/viseron-review) — a self-hosted recorder with local detection.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Nurby Review: Self-Hosted AI Camera Recorder Whose Site Terms and AGPL Licence Disagree",
      description: "Nurby review: a free self-hosted camera recorder with face and plate recognition and an optional local or cloud vision model. Why its website terms and AGPL licence disagree, what it needs, privacy statements and what the sources leave unconfirmed.",
      url: "https://www.promptquorum.com/power-local-llm/nurby-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Readers evaluating a self-hosted AI camera recorder",
      },
      about: [
        {
          "@type": "Thing",
          name: "Nurby",
        },
        {
          "@type": "Thing",
          name: "Self-hosted NVR",
        },
        {
          "@type": "Thing",
          name: "Face recognition",
        },
        {
          "@type": "Thing",
          name: "Ollama",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nurby-review",
      },
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Nurby Review",
          item: "https://www.promptquorum.com/power-local-llm/nurby-review",
        },
      ],
    },
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Nurby-Rezension: KI-Kamerarekorder zum Selbsthosten, dessen Website-Bedingungen und AGPL-Lizenz sich widersprechen",
    seoTitle: "Nurby-Rezension: Bedingungen und AGPL-Lizenz kollidieren",
    intro: "Nurby ist ein kostenloser Kamerarekorder zum Selbsthosten für macOS, Windows und Linux, der Gesichter, Kennzeichen und Objekte erkennt und Fragen zum Videomaterial in normaler Sprache beantwortet; er läuft über Docker. Diese Rezension stützt sich auf die offizielle Website sowie README und Lizenz des Projekts, geprüft am 25. Dezember 2026; PromptQuorum hat Nurby weder installiert noch getestet.",
    metaDescription: "Nurby ist ein KI-Kamerarekorder zum Selbsthosten mit Gesichts- und Kennzeichenerkennung. Website-Bedingungen und AGPL-Lizenz weichen ab. Bedarf, Grenzen.",
    twitterDescription: "Nurby-Rezension: KI-Kamerarekorder zum Selbsthosten mit Gesichts- und Kennzeichenerkennung. Website-Bedingungen und AGPL-Lizenz widersprechen sich. Was er braucht und was ungeprüft bleibt.",
    audience: "Leser, die IP-Kameras zu Hause oder in einem kleinen Betrieb betreiben oder planen und wissen möchten, was Nurby braucht, warum die Lizenzangaben kollidieren, was es nach außen sendet und welche Angaben die Quellen offenlassen.",
    readTime: "8 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Nurby Rezension",
    targetKeywords: [
      "nurby rezension",
      "nurby ki kamera",
      "selbst gehosteter nvr gesichtserkennung",
      "nurby lizenz agpl bedingungen",
      "nurby ollama",
      "nurby home assistant",
      "nurby docker installieren",
    ],
    current_models_mentioned: ["Ollama", "YOLO"],
    leadAnswerBlock: "**Nurby (Version 0.1.0) ist ein kostenloser Kamerarekorder zum Selbsthosten mit Gesichts-, Kennzeichen- und Objekterkennung auf Basis von Docker.** **Die Website-Bedingungen bieten eine begrenzte Lizenz für den persönlichen Gebrauch und erwähnen Abogebühren, während das Repository die Lizenz AGPL-3.0 trägt und die README keinen Bezahltarif nennt; die Quellen klären nicht, was gilt.**",
    quickAnswerTop: {
      de: {
        question: "Welche Lizenz gilt für Nurby?",
        answer: "Die Quellen widersprechen sich, und PromptQuorum kann nicht sagen, was maßgeblich ist. Das Repository trägt AGPL-3.0, und die README nennt keinen Bezahltarif. Die Website-Bedingungen, zuletzt am 17. September 2026 aktualisiert, räumen eine begrenzte, widerrufliche Lizenz für den persönlichen, nicht kommerziellen Gebrauch ein und verbieten Kopieren, Ändern und Weitergeben der Software. Fragen Sie den Hersteller, bevor Sie sich auf eine der beiden verlassen.",
        bullets: [
          "Laut README nötig: Docker, etwa 4 GB freier Arbeitsspeicher für eine kleine Einrichtung und ein erster Build von 5 bis 20 Minuten.",
          "Ein Bildmodell ist optional: lokal über Ollama oder OpenAI, Anthropic oder Gemini je Kamera; Erkennung läuft auch ohne.",
          "Gesichter und Kennzeichen werden erkannt und gespeichert, und die Bedingungen legen die Einhaltung von Überwachungs- und Datenschutzrecht in Ihre Hand.",
          "Datenschutzerklärung, Bedingungen und Repository nennen weder Firma noch Adresse oder Land.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer",
      },
      {
        label: "Bevor Sie Nurby installieren",
        anchor: "before-you-install",
      },
      {
        label: "Was ist Nurby?",
        anchor: "what-is-nurby",
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it",
      },
      {
        label: "Anforderungen",
        anchor: "requirements",
      },
      {
        label: "Von den Quellen bestätigte Funktionen",
        anchor: "key-features",
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy",
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use",
      },
      {
        label: "Was wir nicht überprüfen konnten",
        anchor: "who-should-not-use",
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives",
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq",
      },
      {
        label: "Fazit",
        anchor: "verdict",
      },
      {
        label: "Quellen",
        anchor: "sources",
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Nurby ist ein kostenloser Kamerarekorder zum Selbsthosten mit Gesichts- und Kennzeichenerkennung und einem optionalen lokalen oder Cloud-Bildmodell, dessen Website-Bedingungen von der AGPL-Lizenz abweichen.",
          },
          {
            type: "plain-terms",
            text: "Sie betreiben Nurby in Docker auf Ihrem eigenen Rechner, verbinden Ihre IP-Kameras und lassen es aufzeichnen, Personen und Fahrzeuge erkennen und Fragen zum Material beantworten; ein Bildmodell ist optional.",
          },
        ],
        items: [
          "Pflege: Es gibt weder GitHub-Release noch Tag, die Datei VERSION nennt 0.1.0; die jüngste Codeänderung im Hauptzweig stammt vom 15. Dezember 2026, eine Warnung vor einem verwaisten Projekt entfällt.",
          "Lizenzkonflikt: AGPL-3.0 im Repository, aber Website-Bedingungen für den persönlichen, nicht kommerziellen Gebrauch mit Verbot von Kopieren und Ändern.",
          "Einrichtung: Docker, etwa 4 GB freier Arbeitsspeicher für eine kleine Einrichtung und ein erster Build von 5 bis 20 Minuten; eine Grafikkarte ist optional.",
          "Modelle: ein lokales Bildmodell über Ollama oder Cloud-Anbieter je Kamera; ein lokales Modell mit 200 Milliarden Parametern braucht laut Website ernsthafte Hardware.",
          "Hersteller: Datenschutzerklärung, Bedingungen und Repository nennen weder Firma noch Adresse oder Land.",
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension stützt sich auf Website, Datenschutzerklärung, Bedingungen und GitHub-Repository von Nurby, geprüft am 25. Dezember 2026. PromptQuorum hat Nurby weder installiert noch ausgeführt oder gemessen; Erkennungsgenauigkeit, Tempo und Lizenzlage werden daher nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Nurby installieren",
        content: "**Die Website-Bedingungen und die Repository-Lizenz von Nurby sagen Unterschiedliches, und es speichert Gesichter und Kennzeichen; klären Sie die Lizenzfrage und Ihre rechtlichen Pflichten, bevor Sie Kameras darauf richten.**",
        items: [
          "Was die Überschrift nicht sagt: Die [Bedingungen](https://nurby.ai/terms) der Website räumen eine begrenzte, nicht exklusive, nicht übertragbare und widerrufliche Lizenz für den persönlichen, nicht kommerziellen Gebrauch ein, verbieten Ändern, Kopieren und Weitergeben der Software und erwähnen Abogebühren, während die [Lizenz](https://github.com/eshpelin/nurby/blob/main/LICENSE) des Repositorys AGPL-3.0 ist und die [README](https://github.com/eshpelin/nurby#faq) keinen Bezahltarif nennt. Wir können nicht sagen, was gilt; fragen Sie den Hersteller.",
          "Bekannte Grenzen: Es gibt kein GitHub-Release (die Datei VERSION nennt 0.1.0), der erste Docker-Build dauert 5 bis 20 Minuten, und unter macOS kann Docker den Apple-Grafikchip nicht nutzen, sodass das mitgelieferte Ollama auf der CPU läuft und ein Bildmodell laut README Dutzende Sekunden pro Bild brauchen kann.",
          "Vorsicht: Gesichter, Kennzeichen und Personen werden erkannt und in einer Datenbank gespeichert, die Bedingungen legen die Einhaltung von Überwachungs- und Datenschutzrecht und die Einholung von Einwilligungen in Ihre Hand, die README empfiehlt, Ollama nativ zu betreiben und an alle Netzwerkschnittstellen zu binden, und die Installationsseite bietet ein Skript, das in bash geleitet wird (lesen Sie es zuerst).",
          "Alternativen: [Frigate](/de/power-local-llm/frigate-review), [Scrypted](/de/power-local-llm/scrypted-review), [Viseron](/de/power-local-llm/viseron-review) oder [LLM Vision](/de/power-local-llm/llm-vision-review).",
          "Was diese Seite ergänzt: den Widerspruch zwischen Bedingungen und Lizenz und die Hardware-Realität des lokalen Bildmodells an einer Stelle.",
        ],
        note: "Gelesen am 25. Dezember 2026; PromptQuorum hat Nurby weder installiert noch getestet und gibt keine Rechtsberatung.",
      },
      overview: {
        id: "what-is-nurby",
        title: "Was ist Nurby?",
        content: [
          "**Nurby ist ein Netzwerk-Videorekorder zum Selbsthosten: Er nimmt RTSP- und ONVIF-Kameras auf, erkennt Objekte, Gesichter und Kennzeichen und lässt Sie Fragen zum Material in normaler Sprache stellen.** Laut README führt er außerdem Regeln aus, die benachrichtigen, Webhooks aufrufen oder Alarme auslösen, bindet sich per MQTT an Home Assistant an und bietet eine REST-API und einen MCP-Server. Veröffentlicht wird er auf [nurby.ai](https://nurby.ai), der Code liegt unter [eshpelin/nurby](https://github.com/eshpelin/nurby).",
          "Die README sagt, dass Erkennung, Aufzeichnung, Gesichts- und Kennzeichenerkennung und Regeln ohne Bildmodell auf einer CPU laufen und ein Bildmodell, lokal über Ollama oder von OpenAI, Anthropic oder Gemini, nur Szenenbeschreibungen, Antworten in normaler Sprache und Zusammenfassungen ergänzt. Sie beschreibt außerdem eine Funktion Guardian für Kitas und Pflegeheime, die einem Elternteil eine betreute Person zeigt und andere Gesichter unkenntlich macht.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Nurby läuft in Docker; es gibt weder Installer noch GitHub-Release, nur ein Repository mit Installationsskript und manuellen Schritten.**",
        ],
        columns: ["Option", "Bezug"],
        rows: [
          {
            Option: "Installationsskript",
            Bezug: "Ein curl-Befehl aus der README, der install.sh in bash leitet; es prüft git, curl, unzip und Docker, lädt Modelle von etwa 430 MB, baut und startet den Stack, und NURBY_DRY_RUN=1 zeigt, was es tun würde",
          },
          {
            Option: "Manuell",
            Bezug: "git clone, cp .env.example .env, bash scripts/fetch-models.sh, dann docker compose up --build",
          },
          {
            Option: "Mobile App",
            Bezug: "Die README beschreibt eine Begleit-App in Flutter und sagt, ihre Screenshots zeigen die Designrichtung, nicht das genaue Layout",
          },
          {
            Option: "Preis",
            Bezug: "Kostenlos laut README; die Website-Bedingungen erwähnen Abogebühren",
          },
          {
            Option: "Website",
            Bezug: "[nurby.ai](https://nurby.ai)",
          },
          {
            Option: "Bedingungen und Datenschutz",
            Bezug: "[nurby.ai/terms](https://nurby.ai/terms) und [nurby.ai/privacy](https://nurby.ai/privacy), beide zuletzt am 17. September 2026 aktualisiert",
          },
          {
            Option: "Quellcode",
            Bezug: "[github.com/eshpelin/nurby](https://github.com/eshpelin/nurby) (AGPL-3.0 in der Datei LICENSE)",
          },
        ],
        note: "Geprüfte Version: 0.1.0 aus der Datei VERSION, da weder Release noch Tag existiert. Die jüngste Codeänderung im Hauptzweig stammt vom 15. Dezember 2026. Befehle wie in der README vom 25. Dezember 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Nurby braucht Docker und etwa 4 GB freien Arbeitsspeicher für eine kleine Einrichtung; eine Grafikkarte ist optional, ein lokales Bildmodell braucht aber weit mehr.**",
        ],
        columns: ["Punkt", "Angaben der Quellen"],
        rows: [
          {
            Punkt: "Software",
            "Angaben der Quellen": "Docker und Docker Compose, der unterstützte Weg für den gesamten Stack",
          },
          {
            Punkt: "Arbeitsspeicher",
            "Angaben der Quellen": "Etwa 4 GB frei für eine kleine Einrichtung; mehr für größere lokale Bildmodelle",
          },
          {
            Punkt: "Grafikkarte",
            "Angaben der Quellen": "Optional; die Erkennungskette ist für den Betrieb auf einer CPU ausgelegt",
          },
          {
            Punkt: "Bildmodell",
            "Angaben der Quellen": "Optional; lokal über Ollama oder OpenAI, Anthropic oder Gemini; ein lokales Modell mit 200 Milliarden Parametern braucht laut Funktionsseite ernsthafte Hardware",
          },
          {
            Punkt: "Mac",
            "Angaben der Quellen": "Docker Desktop erreicht die Apple-GPU nicht, daher läuft das mitgelieferte Ollama auf der CPU; die README empfiehlt natives Ollama",
          },
          {
            Punkt: "Kameras",
            "Angaben der Quellen": "RTSP, ONVIF, HTTP-MJPEG oder Standbild, HLS, USB, Datei oder Webcam",
          },
          {
            Punkt: "Erster Build",
            "Angaben der Quellen": "5 bis 20 Minuten laut README",
          },
        ],
        note: "Die Quellen nennen weder Erkennungsgenauigkeit noch Bildraten. Speicherbedarf hängt von Kameras, Aufbewahrung und Modellen ab und wurde nicht geprüft.",
      },
      features: {
        id: "key-features",
        title: "Von den Quellen bestätigte Funktionen",
        content: [
          "**Alle Punkte unten stammen von der Nurby-Website oder der README; keiner wurde getestet.**",
        ],
        items: [
          "**Erkennung.** Objekterkennung mit einem Katalog von YOLO-Modellen, Gesichtserkennung mit Gruppierung unbekannter Gesichter zu Personen, Wiedererkennung von Körpern, Kennzeichenlesen und Audioereignisse wie Babyschreien oder Glasbruch.",
          "**Ask Nurby.** Fragen in normaler Sprache zum Material, etwa wo ein Haustier letzte Nacht war, beantwortet mit belegten Ergebnissen, wenn ein Bildmodell eingerichtet ist.",
          "**Regeln.** Auslöser und Bedingungen mit Aktionen wie E-Mail, Webhooks, Sirene oder einer zweiten KI-Bestätigung vor dem Auslösen.",
          "**Home Assistant und API.** MQTT mit automatischer Home-Assistant-Erkennung, eine dokumentierte REST-API, signierte Webhooks und ein MCP-Server.",
          "**Datenschutzfunktionen.** Unkenntlichmachen einzelner Personen und von Nacktheit, Privatzonen und rollenbasierter Zugriff auf Kameras.",
          "**Guardian.** Eine Einrichtungsansicht, die eine Person verfolgt und alle anderen unkenntlich macht; laut README können Sichtungen zu einem freigegebenen Abholeintrag passen, bestätigen aber keine Übergabe.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung verarbeitet Nurby Video lokal, und kein Videomaterial wird auf die Server des Herstellers hochgeladen; beim Anlegen eines Kontos wird eine E-Mail-Adresse erhoben, und anonymisierte Nutzungsdaten können erfasst werden.** Die README sagt, dass bei einem lokalen Modell nichts Ihr Netzwerk verlässt und dass Cloud-Bildmodelle (OpenAI, Anthropic, Gemini) optional und je Kamera wählbar sind. Was ein Cloud-Anbieter erhält, sagen die gelesenen Quellen nicht; prüfen Sie das, bevor Sie einen aktivieren.",
          "Gesichter, Kennzeichen und Personen werden erkannt und gespeichert. Die Bedingungen sagen, dass Sie für die Einhaltung des geltenden Datenschutz- und Überwachungsrechts und für die Einholung geeigneter Einwilligungen bei der Überwachung von Personen verantwortlich sind.",
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder Netzwerkverkehr noch Quellcode darauf untersucht. Die Bedingungen erwähnen ein Konto, und die README beschreibt einen Einrichtungsassistenten ohne Kontopflicht; wir konnten beides nicht in Einklang bringen. Das ist keine Rechtsberatung.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Selbst-Hoster, die bereits Docker betreiben** und einen Kamerarekorder mit Erkennung und Suche in normaler Sprache wollen.",
          "**Leser, die die Lizenzfrage mit dem Hersteller klären,** bevor sie sich für mehr als einen persönlichen Test darauf verlassen.",
          "**Menschen, die Überwachungs- und Einwilligungsregeln einhalten können** für die Personen, die ihre Kameras sehen.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Was wir nicht überprüfen konnten",
        items: [
          "**Welche Lizenz gilt.** Website-Bedingungen und AGPL-3.0 weichen ab, und PromptQuorum kann nicht sagen, was maßgeblich ist.",
          "**Erkennungsgenauigkeit und Tempo.** PromptQuorum hat keine Kamera und kein Modell betrieben, und die Quellen nennen keine Zahlen.",
          "**Lokales Bildmodell auf gewöhnlicher Hardware.** Die Website sagt, ein Modell mit 200 Milliarden Parametern braucht ernsthafte Hardware; die README sagt, es kann auf einem Mac in Docker Dutzende Sekunden pro Bild dauern.",
          "**Angaben zu Netzwerk und Datenschutz.** Nicht mit Quellcode oder Netzwerkverkehr abgeglichen.",
          "**Angaben zum Hersteller.** Weder Firma noch Adresse oder Land sind genannt.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: ["App", "Plattformen", "Preis / Lizenz", "Wichtigster Unterschied"],
        rows: [
          {
            App: "[Frigate](/de/power-local-llm/frigate-review)",
            Plattformen: "Linux, Mac",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Selbst gehosteter NVR mit lokaler Objekterkennung für IP-Kameras; optionale Ereignisbeschreibungen durch ein lokales LLM",
          },
          {
            App: "[Scrypted](/de/power-local-llm/scrypted-review)",
            Plattformen: "Mac, Windows, Linux, iOS, Android, Web, Selbsthosting",
            "Preis / Lizenz": "Kostenloser Kern, kostenpflichtiges NVR-Plugin",
            "Wichtigster Unterschied": "Kameraplattform, die an HomeKit, Google Home und Home Assistant streamt, mit optionalen lokalen LLM-Zusammenfassungen",
          },
          {
            App: "[Viseron](/de/power-local-llm/viseron-review)",
            Plattformen: "Linux, Selbsthosting, Raspberry Pi",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kamerarekorder zum Selbsthosten mit lokaler Objekt-, Gesichts- und Kennzeichenerkennung, in Docker betrieben",
          },
          {
            App: "[LLM Vision](/de/power-local-llm/llm-vision-review)",
            Plattformen: "Selbsthosting (Home Assistant)",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Home-Assistant-Integration, die Kamerabilder mit einem lokalen oder Cloud-Bildmodell analysiert",
          },
        ],
        note: "Vergleichen Sie aktuellen Preis, Lizenz und Plattformen vor der Wahl auf der Seite der jeweiligen App; keine davon wurde gegen Nurby getestet.",
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Nurby kostenlos und Open Source?",
            a: "Das Repository trägt AGPL-3.0, und die README nennt keinen Bezahltarif. Die Website-Bedingungen erwähnen Abogebühren und räumen nur eine begrenzte Lizenz für den persönlichen, nicht kommerziellen Gebrauch ein; PromptQuorum kann nicht sagen, was gilt, fragen Sie also den Hersteller.",
          },
          {
            q: "Braucht Nurby eine Grafikkarte oder ein Bildmodell?",
            a: "Nein. Laut README laufen Erkennung, Aufzeichnung und Regeln ohne Bildmodell auf einer CPU, und ein Bildmodell ergänzt nur Szenenbeschreibungen, Antworten und Zusammenfassungen.",
          },
          {
            q: "Verlässt mein Videomaterial mein Netzwerk?",
            a: "Laut Datenschutzerklärung wird kein Video auf die Server des Herstellers hochgeladen. Die README sagt, dass Cloud-Bildmodelle optional und je Kamera wählbar sind; was ein Cloud-Anbieter erhält, sagen die gelesenen Quellen nicht, prüfen Sie das also vor dem Aktivieren.",
          },
          {
            q: "Läuft Nurby auf einem Mac?",
            a: "Ja, in Docker, doch Docker Desktop kann die Apple-GPU nicht nutzen, sodass das mitgelieferte Ollama auf der CPU läuft; die README empfiehlt, Ollama nativ zu betreiben.",
          },
          {
            q: "Wer stellt Nurby her, und wo melde ich Probleme?",
            a: "Datenschutzerklärung, Bedingungen und Repository nennen keine Firma. Fehler und Ideen gehören in den [GitHub-Issue-Tracker](https://github.com/eshpelin/nurby/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Nurby ist ein kostenloser Kamerarekorder zum Selbsthosten, der Erkennung, Regeln und Suche in normaler Sprache mit der Wahl zwischen lokalen und Cloud-Bildmodellen verbindet, und seine README ist offen über den Hardwarebedarf. Dem stehen gegenüber: Website-Bedingungen und AGPL-3.0-Lizenz widersprechen sich, es gibt kein Release und keinen genannten Hersteller, Gesichter und Kennzeichen werden gespeichert, sodass die rechtlichen Pflichten bei Ihnen liegen, das lokale Bildmodell braucht starke Hardware, und PromptQuorum hat keine seiner Angaben zu Erkennung oder Datenschutz getestet. Es passt zu Selbst-Hostern, die die Lizenzfrage zuerst mit dem Hersteller klären; wer heute klare Lizenzbedingungen braucht, sollte die Alternativen oben ansehen.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Nurby-Website](https://nurby.ai) — Funktionen, geprüft am 25. Dezember 2026.",
          "[Nurby-Bedingungen](https://nurby.ai/terms) — Lizenz, Einschränkungen, Zahlung und Pflichten der Nutzer, zuletzt aktualisiert am 17. September 2026.",
          "[Nurby-Datenschutzerklärung](https://nurby.ai/privacy) — lokale Verarbeitung, Konto und Analyse, zuletzt aktualisiert am 17. September 2026.",
          "[Nurby-README](https://github.com/eshpelin/nurby) — Anforderungen, Installation, Angaben zu Datenschutz und Lizenz, geprüft am 25. Dezember 2026.",
          "[Lizenzdatei](https://github.com/eshpelin/nurby/blob/main/LICENSE) — AGPL-3.0, geprüft am 25. Dezember 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Frigate-Rezension](/de/power-local-llm/frigate-review) — ein NVR zum Selbsthosten mit lokaler Objekterkennung.",
          "[Scrypted-Rezension](/de/power-local-llm/scrypted-review) — eine Kameraplattform für HomeKit, Google Home und Home Assistant.",
          "[Viseron-Rezension](/de/power-local-llm/viseron-review) — ein Rekorder zum Selbsthosten mit lokaler Erkennung.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.",
        ],
      },
    },
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Reseña de Nurby: grabador de cámaras con IA autoalojado cuyos términos web y licencia AGPL no coinciden",
    seoTitle: "Reseña de Nurby: términos web y licencia AGPL no coinciden",
    intro: "Nurby es un grabador de cámaras gratuito y autoalojado para macOS, Windows y Linux que añade reconocimiento de caras, matrículas y objetos y preguntas en lenguaje natural sobre las grabaciones, y se ejecuta con Docker. Esta reseña refleja el sitio oficial, el README y la licencia del proyecto, revisados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Nurby.",
    metaDescription: "Nurby es un grabador de cámaras con IA autoalojado y reconocimiento de caras y matrículas. Sus términos web difieren de la licencia AGPL. Requisitos.",
    twitterDescription: "Reseña de Nurby: grabador de cámaras con IA autoalojado con reconocimiento de caras y matrículas. Sus términos web y su licencia AGPL no coinciden. Qué necesita y qué queda sin verificar.",
    audience: "Lectores que usan o planean usar cámaras IP en casa o en un negocio pequeño y quieren saber qué necesita Nurby, por qué chocan sus términos de licencia, qué envía al exterior y qué afirmaciones dejan abiertas las fuentes.",
    readTime: "8 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Nurby",
    targetKeywords: [
      "reseña nurby",
      "nurby cámara ia",
      "nvr autoalojado reconocimiento facial",
      "nurby licencia agpl términos",
      "nurby ollama",
      "nurby home assistant",
      "instalar nurby docker",
    ],
    current_models_mentioned: ["Ollama", "YOLO"],
    leadAnswerBlock: "**Nurby (versión 0.1.0) es un grabador de cámaras gratuito y autoalojado con reconocimiento de caras, matrículas y objetos, construido sobre Docker.** **Los términos de su web ofrecen una licencia limitada de uso personal y mencionan cuotas de suscripción, mientras que su repositorio lleva la licencia AGPL-3.0 y el README dice que no hay plan de pago; las fuentes no aclaran cuál se aplica.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué licencia se aplica a Nurby?",
        answer: "Las fuentes no coinciden y PromptQuorum no puede decir cuál prevalece. El repositorio lleva AGPL-3.0 y el README dice que no hay plan de pago. Los términos de la web, actualizados por última vez el 17 de septiembre de 2026, conceden una licencia limitada y revocable para uso personal no comercial y prohíben copiar, modificar y distribuir el software. Pregunte al desarrollador antes de apoyarse en una de las dos.",
        bullets: [
          "Según el README necesita Docker, unos 4 GB de RAM libre para una instalación pequeña y una primera compilación de 5 a 20 minutos.",
          "Un modelo de visión es opcional: local con Ollama, o OpenAI, Anthropic o Gemini por cámara; la detección funciona sin él.",
          "Se reconocen y almacenan caras y matrículas, y los términos ponen en sus manos el cumplimiento de las leyes de vigilancia y privacidad.",
          "La política de privacidad, los términos y el repositorio no nombran empresa, dirección ni país.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar Nurby",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es Nurby?",
        anchor: "what-is-nurby",
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Funciones confirmadas por las fuentes",
        anchor: "key-features",
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy",
      },
      {
        label: "Para quién es",
        anchor: "who-should-use",
      },
      {
        label: "Lo que no pudimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fuentes",
        anchor: "sources",
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Nurby es un grabador de cámaras gratuito y autoalojado con reconocimiento de caras y matrículas y un modelo de visión opcional, local o en la nube, cuyos términos web difieren de su licencia AGPL.",
          },
          {
            type: "plain-terms",
            text: "Usted ejecuta Nurby con Docker en su propio equipo, conecta sus cámaras IP y deja que grabe, reconozca personas y vehículos y responda preguntas sobre las imágenes; un modelo de visión es opcional.",
          },
        ],
        items: [
          "Mantenimiento: no hay versión ni etiqueta en GitHub y el archivo VERSION indica 0.1.0; el último cambio de código en la rama principal es del 15 de diciembre de 2026, así que no hay aviso de proyecto abandonado.",
          "Conflicto de licencia: AGPL-3.0 en el repositorio, pero términos web de uso personal no comercial con prohibición de copiar y modificar.",
          "Instalación: Docker, unos 4 GB de RAM libre para una instalación pequeña y una primera compilación de 5 a 20 minutos; la tarjeta gráfica es opcional.",
          "Modelos: un modelo de visión local con Ollama o proveedores en la nube por cámara; un modelo local de 200.000 millones de parámetros necesita hardware serio, según la web.",
          "Desarrollador: la política de privacidad, los términos y el repositorio no nombran empresa, dirección ni país.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en el sitio, la política de privacidad, los términos y el repositorio de GitHub de Nurby, revisados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Nurby, así que no se evalúan la precisión del reconocimiento, la velocidad ni la situación de la licencia.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Nurby",
        content: "**Los términos web de Nurby y la licencia de su repositorio dicen cosas distintas, y almacena caras y matrículas; aclare la licencia y sus obligaciones legales antes de apuntarle cámaras.**",
        items: [
          "Lo que el titular no dice: los [términos](https://nurby.ai/terms) de la web conceden una licencia limitada, no exclusiva, intransferible y revocable para uso personal no comercial, prohíben modificar, copiar o distribuir el software y mencionan cuotas de suscripción, mientras que la [licencia](https://github.com/eshpelin/nurby/blob/main/LICENSE) del repositorio es AGPL-3.0 y el [README](https://github.com/eshpelin/nurby#faq) dice que no hay plan de pago. No podemos decir cuál prevalece; pregunte al desarrollador.",
          "Límites conocidos: no hay versión en GitHub (el archivo VERSION indica 0.1.0), la primera compilación con Docker tarda de 5 a 20 minutos y, en un Mac, Docker no puede usar el chip gráfico de Apple, de modo que el Ollama incluido corre en la CPU y un modelo de visión puede tardar decenas de segundos por imagen, según el README.",
          "Precaución: caras, matrículas y personas se reconocen y se guardan en una base de datos, los términos ponen en sus manos el cumplimiento de las leyes de vigilancia y privacidad y la obtención del consentimiento, el README sugiere ejecutar Ollama de forma nativa y enlazarlo a todas las interfaces de red, y la página de instalación ofrece un script que se canaliza a bash (léalo antes).",
          "Alternativas: [Frigate](/es/power-local-llm/frigate-review), [Scrypted](/es/power-local-llm/scrypted-review), [Viseron](/es/power-local-llm/viseron-review) o [LLM Vision](/es/power-local-llm/llm-vision-review).",
          "Lo que añade esta página: la discrepancia entre términos y licencia y la realidad de hardware del modelo de visión local, en un solo lugar.",
        ],
        note: "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Nurby y no ofrece asesoramiento jurídico.",
      },
      overview: {
        id: "what-is-nurby",
        title: "¿Qué es Nurby?",
        content: [
          "**Nurby es un grabador de vídeo en red autoalojado: recibe cámaras RTSP y ONVIF, detecta objetos, reconoce caras y matrículas y le permite hacer preguntas sobre las imágenes en lenguaje natural.** Según el README, también ejecuta reglas que notifican, llaman a webhooks o activan alarmas, se conecta a Home Assistant por MQTT y ofrece una API REST y un servidor MCP. Se publica en [nurby.ai](https://nurby.ai) y el código está en [eshpelin/nurby](https://github.com/eshpelin/nurby).",
          "El README dice que la detección, la grabación, el reconocimiento de caras y matrículas y las reglas funcionan en una CPU sin modelo de visión, y que un modelo de visión, local con Ollama o de OpenAI, Anthropic o Gemini, solo añade descripciones de escenas, respuestas en lenguaje natural y resúmenes. También describe una función Guardian para guarderías y residencias que muestra a un padre una persona a su cargo con las demás caras difuminadas.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Nurby se ejecuta con Docker; no hay instalador ni versión en GitHub, solo un repositorio con un script de instalación y pasos manuales.**",
        ],
        columns: ["Opción", "Cómo obtenerlo"],
        rows: [
          {
            "Opción": "Script de instalación",
            "Cómo obtenerlo": "Un comando curl del README que canaliza install.sh a bash; comprueba git, curl, unzip y Docker, descarga modelos de unos 430 MB, compila e inicia la pila, y NURBY_DRY_RUN=1 muestra lo que haría",
          },
          {
            "Opción": "Manual",
            "Cómo obtenerlo": "git clone, cp .env.example .env, bash scripts/fetch-models.sh y luego docker compose up --build",
          },
          {
            "Opción": "App móvil",
            "Cómo obtenerlo": "El README describe una app complementaria en Flutter y dice que sus capturas muestran la dirección de diseño, no la disposición literal",
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis según el README; los términos web mencionan cuotas de suscripción",
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[nurby.ai](https://nurby.ai)",
          },
          {
            "Opción": "Términos y privacidad",
            "Cómo obtenerlo": "[nurby.ai/terms](https://nurby.ai/terms) y [nurby.ai/privacy](https://nurby.ai/privacy), ambos actualizados por última vez el 17 de septiembre de 2026",
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/eshpelin/nurby](https://github.com/eshpelin/nurby) (AGPL-3.0 en el archivo LICENSE)",
          },
        ],
        note: "Versión revisada: 0.1.0 del archivo VERSION, porque no existe versión ni etiqueta. El último cambio de código en la rama principal es del 15 de diciembre de 2026. Comandos tal como figuran en el README el 25 de diciembre de 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Nurby necesita Docker y unos 4 GB de RAM libre para una instalación pequeña; la tarjeta gráfica es opcional, pero un modelo de visión local exige mucho más.**",
        ],
        columns: ["Elemento", "Lo que dicen las fuentes"],
        rows: [
          {
            Elemento: "Software",
            "Lo que dicen las fuentes": "Docker y Docker Compose, la forma admitida de ejecutar toda la pila",
          },
          {
            Elemento: "Memoria",
            "Lo que dicen las fuentes": "Unos 4 GB de RAM libre para una instalación pequeña; más para modelos de visión locales grandes",
          },
          {
            Elemento: "Tarjeta gráfica",
            "Lo que dicen las fuentes": "Opcional; la cadena de percepción está ajustada para funcionar en una CPU",
          },
          {
            Elemento: "Modelo de visión",
            "Lo que dicen las fuentes": "Opcional; local con Ollama u OpenAI, Anthropic o Gemini; un modelo local de 200.000 millones de parámetros necesita hardware serio, según la página de funciones",
          },
          {
            Elemento: "Mac",
            "Lo que dicen las fuentes": "Docker Desktop no accede a la GPU de Apple, así que el Ollama incluido corre en la CPU; el README sugiere Ollama nativo",
          },
          {
            Elemento: "Cámaras",
            "Lo que dicen las fuentes": "RTSP, ONVIF, HTTP MJPEG o instantáneas, HLS, USB, archivo o webcam",
          },
          {
            Elemento: "Primera compilación",
            "Lo que dicen las fuentes": "De 5 a 20 minutos, según el README",
          },
        ],
        note: "Las fuentes no dan cifras de precisión de reconocimiento ni de fotogramas por segundo. El espacio en disco depende de las cámaras, la retención y los modelos y no se comprobó.",
      },
      features: {
        id: "key-features",
        title: "Funciones confirmadas por las fuentes",
        content: [
          "**Todos los puntos siguientes proceden del sitio o del README de Nurby; ninguno se ha probado.**",
        ],
        items: [
          "**Reconocimiento.** Detección de objetos con un catálogo de modelos YOLO, reconocimiento facial con agrupación de caras desconocidas en personas, reidentificación de cuerpos, lectura de matrículas y eventos de audio como el llanto de un bebé o un cristal roto.",
          "**Ask Nurby.** Preguntas en lenguaje natural sobre las imágenes, como dónde estuvo una mascota anoche, respondidas con resultados citados cuando hay un modelo de visión configurado.",
          "**Reglas.** Disparadores y condiciones con acciones como correo, webhooks, una sirena o una segunda confirmación de IA antes de actuar.",
          "**Home Assistant y API.** MQTT con descubrimiento automático en Home Assistant, una API REST documentada, webhooks firmados y un servidor MCP.",
          "**Controles de privacidad.** Difuminado por persona y de desnudos, zonas de privacidad y acceso por roles a las cámaras.",
          "**Guardian.** Una vista de centro que sigue a una persona y difumina a las demás; según el README, los avistamientos pueden coincidir con una entrada de recogida aprobada pero no confirman una entrega.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la política de privacidad, Nurby procesa el vídeo localmente y no sube imágenes a los servidores del desarrollador; al crear una cuenta se recoge una dirección de correo y pueden recogerse datos de uso anonimizados.** El README dice que con un modelo local nada sale de su red y que los modelos de visión en la nube (OpenAI, Anthropic, Gemini) son opcionales y se pueden elegir por cámara. Las fuentes que leímos no dicen qué recibe un proveedor en la nube, así que compruébelo antes de activar uno.",
          "Las caras, matrículas y personas se reconocen y se almacenan. Los términos dicen que usted es responsable de cumplir las leyes de privacidad y vigilancia aplicables y de obtener el consentimiento adecuado al vigilar a personas.",
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente para comprobarlas. Los términos mencionan una cuenta y el README describe un asistente de primer uso sin cuenta obligatoria; no pudimos conciliar ambos. Esto no es asesoramiento jurídico.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Quienes se autoalojan y ya usan Docker** y quieren un grabador de cámaras con reconocimiento y búsqueda en lenguaje natural.",
          "**Lectores que aclararán la licencia con el desarrollador** antes de depender de ella más allá de una prueba personal.",
          "**Personas que pueden cumplir las normas de vigilancia y consentimiento** respecto a quienes ven sus cámaras.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Lo que no pudimos verificar",
        items: [
          "**Qué licencia se aplica.** Los términos web y la AGPL-3.0 difieren y PromptQuorum no puede decir cuál prevalece.",
          "**Precisión y velocidad del reconocimiento.** PromptQuorum no ejecutó ninguna cámara ni modelo y las fuentes no dan cifras.",
          "**Modelo de visión local en hardware corriente.** La web dice que un modelo de 200.000 millones de parámetros necesita hardware serio; el README dice que en un Mac con Docker puede tardar decenas de segundos por fotograma.",
          "**Declaraciones de red y privacidad.** No se contrastaron con el código fuente ni con el tráfico de red.",
          "**Datos del desarrollador.** No se nombra empresa, dirección ni país.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: ["App", "Plataformas", "Precio / licencia", "Diferencia clave"],
        rows: [
          {
            App: "[Frigate](/es/power-local-llm/frigate-review)",
            Plataformas: "Linux, Mac",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "NVR autoalojado con detección local de objetos para cámaras IP; descripciones de eventos opcionales con un LLM local",
          },
          {
            App: "[Scrypted](/es/power-local-llm/scrypted-review)",
            Plataformas: "Mac, Windows, Linux, iOS, Android, web, autoalojado",
            "Precio / licencia": "Núcleo gratis, plugin NVR de pago",
            "Diferencia clave": "Plataforma de cámaras que transmite a HomeKit, Google Home y Home Assistant, con resúmenes locales opcionales de un LLM",
          },
          {
            App: "[Viseron](/es/power-local-llm/viseron-review)",
            Plataformas: "Linux, autoalojado, Raspberry Pi",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Grabador de cámaras autoalojado con detección local de objetos, caras y matrículas, ejecutado en Docker",
          },
          {
            App: "[LLM Vision](/es/power-local-llm/llm-vision-review)",
            Plataformas: "Autoalojado (Home Assistant)",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Integración de Home Assistant que analiza imágenes de cámaras con un modelo de visión local o en la nube",
          },
        ],
        note: "Compare el precio, la licencia y las plataformas vigentes en la página de cada app antes de elegir; ninguna se probó frente a Nurby.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es Nurby gratuito y de código abierto?",
            a: "El repositorio lleva AGPL-3.0 y el README dice que no hay plan de pago. Los términos web mencionan cuotas de suscripción y solo conceden una licencia limitada de uso personal no comercial; PromptQuorum no puede decir cuál se aplica, así que pregunte al desarrollador.",
          },
          {
            q: "¿Necesita Nurby una tarjeta gráfica o un modelo de visión?",
            a: "No. Según el README, la detección, el reconocimiento, la grabación y las reglas funcionan en una CPU sin modelo de visión, y un modelo de visión solo añade descripciones de escenas, respuestas y resúmenes.",
          },
          {
            q: "¿Sale mi grabación de mi red?",
            a: "Según la política de privacidad, no se sube vídeo a los servidores del desarrollador. El README dice que los modelos de visión en la nube son opcionales y se pueden elegir por cámara; las fuentes que leímos no dicen qué recibe un proveedor en la nube, así que compruébelo antes de activar uno.",
          },
          {
            q: "¿Puedo usar Nurby en un Mac?",
            a: "Sí, con Docker, pero Docker Desktop no puede usar la GPU de Apple, así que el Ollama incluido corre en la CPU; el README recomienda ejecutar Ollama de forma nativa.",
          },
          {
            q: "¿Quién hace Nurby y dónde informo de problemas?",
            a: "La política de privacidad, los términos y el repositorio no nombran empresa. Los errores e ideas van al [seguimiento de incidencias de GitHub](https://github.com/eshpelin/nurby/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Nurby es un grabador de cámaras gratuito y autoalojado que combina reconocimiento, reglas y búsqueda en lenguaje natural con la opción de modelos de visión locales o en la nube, y su README es claro sobre sus necesidades de hardware. En contra: sus términos web y su licencia AGPL-3.0 no coinciden, no hay versión ni desarrollador nombrado, se almacenan caras y matrículas, de modo que las obligaciones legales recaen en usted, el modelo de visión local necesita hardware potente y PromptQuorum no probó ninguna de sus afirmaciones de reconocimiento o privacidad. Encaja con quienes se autoalojan y aclaran primero la licencia con el desarrollador; quien necesite hoy condiciones de licencia claras debería mirar las alternativas anteriores.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Nurby](https://nurby.ai) — funciones, revisado el 25 de diciembre de 2026.",
          "[Términos de Nurby](https://nurby.ai/terms) — licencia, restricciones, pago y obligaciones del usuario, actualizados por última vez el 17 de septiembre de 2026.",
          "[Política de privacidad de Nurby](https://nurby.ai/privacy) — procesamiento local, cuenta y analítica, actualizada por última vez el 17 de septiembre de 2026.",
          "[README de Nurby](https://github.com/eshpelin/nurby) — requisitos, instalación, declaraciones de privacidad y licencia, revisado el 25 de diciembre de 2026.",
          "[Archivo de licencia](https://github.com/eshpelin/nurby/blob/main/LICENSE) — AGPL-3.0, revisado el 25 de diciembre de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Frigate](/es/power-local-llm/frigate-review) — un NVR autoalojado con detección local de objetos.",
          "[Reseña de Scrypted](/es/power-local-llm/scrypted-review) — una plataforma de cámaras para HomeKit, Google Home y Home Assistant.",
          "[Reseña de Viseron](/es/power-local-llm/viseron-review) — un grabador autoalojado con detección local.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.",
        ],
      },
    },
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Avis sur Nurby : enregistreur de caméras IA auto-hébergé dont les conditions du site et la licence AGPL divergent",
    seoTitle: "Avis sur Nurby : conditions et licence AGPL divergent",
    intro: "Nurby est un enregistreur de caméras gratuit et auto-hébergé pour macOS, Windows et Linux qui ajoute la reconnaissance de visages, de plaques et d'objets et des questions en langage naturel sur les enregistrements, exécuté avec Docker. Cet avis s'appuie sur le site officiel, le README et la licence du projet, consultés le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Nurby.",
    metaDescription: "Nurby est un enregistreur de caméras IA auto-hébergé avec reconnaissance de visages et plaques. Conditions du site et licence AGPL diffèrent. Besoins.",
    twitterDescription: "Avis sur Nurby : enregistreur de caméras IA auto-hébergé avec reconnaissance de visages et de plaques. Conditions du site et licence AGPL divergent. Ce qu'il demande et ce qui reste non vérifié.",
    audience: "Lecteurs qui utilisent ou prévoient des caméras IP à la maison ou dans une petite entreprise et veulent savoir ce que demande Nurby, pourquoi ses conditions de licence se contredisent, ce qu'il envoie à l'extérieur et quelles affirmations les sources laissent ouvertes.",
    readTime: "8 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Nurby",
    targetKeywords: [
      "avis nurby",
      "nurby caméra ia",
      "nvr auto-hébergé reconnaissance faciale",
      "nurby licence agpl conditions",
      "nurby ollama",
      "nurby home assistant",
      "installer nurby docker",
    ],
    current_models_mentioned: ["Ollama", "YOLO"],
    leadAnswerBlock: "**Nurby (version 0.1.0) est un enregistreur de caméras gratuit et auto-hébergé avec reconnaissance de visages, de plaques et d'objets, construit sur Docker.** **Les conditions de son site offrent une licence limitée à l'usage personnel et mentionnent des frais d'abonnement, alors que son dépôt porte la licence AGPL-3.0 et que le README indique l'absence d'offre payante ; les sources ne tranchent pas laquelle s'applique.**",
    quickAnswerTop: {
      fr: {
        question: "Quelle licence s'applique à Nurby ?",
        answer: "Les sources divergent et PromptQuorum ne peut pas dire laquelle prévaut. Le dépôt porte AGPL-3.0 et le README indique qu'il n'y a pas d'offre payante. Les conditions du site, mises à jour le 17 septembre 2026, accordent une licence limitée et révocable pour un usage personnel non commercial et interdisent de copier, modifier et distribuer le logiciel. Demandez à l'éditeur avant de vous appuyer sur l'une ou l'autre.",
        bullets: [
          "D'après le README, il faut Docker, environ 4 Go de RAM libre pour une petite installation et une première compilation de 5 à 20 minutes.",
          "Un modèle de vision est facultatif : local avec Ollama, ou OpenAI, Anthropic ou Gemini par caméra ; la détection fonctionne sans.",
          "Les visages et les plaques sont reconnus et stockés, et les conditions vous confient le respect des lois sur la surveillance et la vie privée.",
          "La politique de confidentialité, les conditions et le dépôt ne nomment ni société, ni adresse, ni pays.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer",
      },
      {
        label: "Avant d’installer Nurby",
        anchor: "before-you-install",
      },
      {
        label: "Qu'est-ce que Nurby ?",
        anchor: "what-is-nurby",
      },
      {
        label: "Où l'obtenir",
        anchor: "get-it",
      },
      {
        label: "Prérequis",
        anchor: "requirements",
      },
      {
        label: "Fonctions confirmées par les sources",
        anchor: "key-features",
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy",
      },
      {
        label: "À qui s'adresse-t-il",
        anchor: "who-should-use",
      },
      {
        label: "Ce que nous n'avons pas pu vérifier",
        anchor: "who-should-not-use",
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Questions fréquentes",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Lectures associées",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Nurby est un enregistreur de caméras gratuit et auto-hébergé avec reconnaissance de visages et de plaques et un modèle de vision facultatif, local ou dans le cloud, dont les conditions du site diffèrent de la licence AGPL.",
          },
          {
            type: "plain-terms",
            text: "Vous exécutez Nurby avec Docker sur votre propre ordinateur, connectez vos caméras IP et le laissez enregistrer, reconnaître personnes et véhicules et répondre à des questions sur les images ; un modèle de vision est facultatif.",
          },
        ],
        items: [
          "Maintenance : aucune version ni étiquette GitHub n'existe et le fichier VERSION indique 0.1.0 ; la dernière modification de code sur la branche principale date du 15 décembre 2026, donc pas d'alerte de projet abandonné.",
          "Conflit de licence : AGPL-3.0 dans le dépôt, mais conditions du site pour un usage personnel non commercial avec interdiction de copier et de modifier.",
          "Installation : Docker, environ 4 Go de RAM libre pour une petite installation et une première compilation de 5 à 20 minutes ; une carte graphique est facultative.",
          "Modèles : un modèle de vision local avec Ollama ou des fournisseurs cloud par caméra ; un modèle local de 200 milliards de paramètres demande du matériel sérieux, selon le site.",
          "Éditeur : la politique de confidentialité, les conditions et le dépôt ne nomment ni société, ni adresse, ni pays.",
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur le site, la politique de confidentialité, les conditions et le dépôt GitHub de Nurby, consultés le 25 décembre 2026. PromptQuorum n'a ni installé, ni exécuté, ni mesuré Nurby ; la précision de reconnaissance, la vitesse et la situation de la licence ne sont donc pas évaluées.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Nurby",
        content: "**Les conditions du site de Nurby et la licence de son dépôt disent des choses différentes, et il stocke des visages et des plaques ; clarifiez la licence et vos obligations légales avant de lui confier des caméras.**",
        items: [
          "Ce que le titre ne dit pas : les [conditions](https://nurby.ai/terms) du site accordent une licence limitée, non exclusive, non transférable et révocable pour un usage personnel non commercial, interdisent de modifier, copier ou distribuer le logiciel et mentionnent des frais d'abonnement, alors que la [licence](https://github.com/eshpelin/nurby/blob/main/LICENSE) du dépôt est AGPL-3.0 et que le [README](https://github.com/eshpelin/nurby#faq) indique l'absence d'offre payante. Nous ne pouvons pas dire laquelle prévaut ; demandez à l'éditeur.",
          "Limites connues : il n'y a pas de version GitHub (le fichier VERSION indique 0.1.0), la première compilation Docker prend 5 à 20 minutes et, sur un Mac, Docker ne peut pas utiliser la puce graphique d'Apple, de sorte que l'Ollama fourni tourne sur le processeur et qu'un modèle de vision peut prendre des dizaines de secondes par image, selon le README.",
          "Prudence : visages, plaques et personnes sont reconnus et enregistrés dans une base de données, les conditions vous confient le respect des lois sur la surveillance et la vie privée et le recueil du consentement, le README suggère d'exécuter Ollama en natif et de le lier à toutes les interfaces réseau, et la page d'installation propose un script à envoyer dans bash (lisez-le d'abord).",
          "Alternatives : [Frigate](/fr/power-local-llm/frigate-review), [Scrypted](/fr/power-local-llm/scrypted-review), [Viseron](/fr/power-local-llm/viseron-review) ou [LLM Vision](/fr/power-local-llm/llm-vision-review).",
          "Ce que cette page ajoute : le désaccord entre conditions et licence et la réalité matérielle du modèle de vision local, au même endroit.",
        ],
        note: "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Nurby et ne donne pas de conseil juridique.",
      },
      overview: {
        id: "what-is-nurby",
        title: "Qu'est-ce que Nurby ?",
        content: [
          "**Nurby est un enregistreur vidéo réseau auto-hébergé : il reçoit des caméras RTSP et ONVIF, détecte des objets, reconnaît visages et plaques et vous laisse poser des questions sur les images en langage naturel.** D'après le README, il exécute aussi des règles qui notifient, appellent des webhooks ou déclenchent des alarmes, se connecte à Home Assistant par MQTT et propose une API REST et un serveur MCP. Il est publié sur [nurby.ai](https://nurby.ai) et le code se trouve sur [eshpelin/nurby](https://github.com/eshpelin/nurby).",
          "Le README indique que la détection, l'enregistrement, la reconnaissance de visages et de plaques et les règles fonctionnent sur un processeur sans modèle de vision, et qu'un modèle de vision, local avec Ollama ou d'OpenAI, Anthropic ou Gemini, ajoute seulement des descriptions de scènes, des réponses en langage naturel et des synthèses. Il décrit aussi une fonction Guardian pour crèches et maisons de retraite qui montre à un parent une personne suivie avec les autres visages floutés.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Où l'obtenir",
        content: [
          "**Nurby s'exécute avec Docker ; il n'y a ni installateur ni version GitHub, seulement un dépôt avec un script d'installation et des étapes manuelles.**",
        ],
        columns: ["Option", "Comment l'obtenir"],
        rows: [
          {
            Option: "Script d'installation",
            "Comment l'obtenir": "Une commande curl du README qui envoie install.sh dans bash ; il vérifie git, curl, unzip et Docker, télécharge des modèles d'environ 430 Mo, compile et démarre la pile, et NURBY_DRY_RUN=1 montre ce qu'il ferait",
          },
          {
            Option: "Manuel",
            "Comment l'obtenir": "git clone, cp .env.example .env, bash scripts/fetch-models.sh, puis docker compose up --build",
          },
          {
            Option: "Appli mobile",
            "Comment l'obtenir": "Le README décrit une appli compagnon en Flutter et précise que ses captures montrent l'orientation du design, pas la mise en page exacte",
          },
          {
            Option: "Prix",
            "Comment l'obtenir": "Gratuit selon le README ; les conditions du site mentionnent des frais d'abonnement",
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[nurby.ai](https://nurby.ai)",
          },
          {
            Option: "Conditions et confidentialité",
            "Comment l'obtenir": "[nurby.ai/terms](https://nurby.ai/terms) et [nurby.ai/privacy](https://nurby.ai/privacy), tous deux mis à jour le 17 septembre 2026",
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[github.com/eshpelin/nurby](https://github.com/eshpelin/nurby) (AGPL-3.0 dans le fichier LICENSE)",
          },
        ],
        note: "Version consultée : 0.1.0 du fichier VERSION, faute de version ou d'étiquette. La dernière modification de code sur la branche principale date du 15 décembre 2026. Commandes telles qu'imprimées dans le README le 25 décembre 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**Nurby demande Docker et environ 4 Go de RAM libre pour une petite installation ; une carte graphique est facultative, mais un modèle de vision local exige bien plus.**",
        ],
        columns: ["Élément", "Ce que disent les sources"],
        rows: [
          {
            "Élément": "Logiciel",
            "Ce que disent les sources": "Docker et Docker Compose, la manière prise en charge d'exécuter toute la pile",
          },
          {
            "Élément": "Mémoire",
            "Ce que disent les sources": "Environ 4 Go de RAM libre pour une petite installation ; plus pour de grands modèles de vision locaux",
          },
          {
            "Élément": "Carte graphique",
            "Ce que disent les sources": "Facultative ; la chaîne de perception est réglée pour tourner sur un processeur",
          },
          {
            "Élément": "Modèle de vision",
            "Ce que disent les sources": "Facultatif ; local avec Ollama ou OpenAI, Anthropic ou Gemini ; un modèle local de 200 milliards de paramètres demande du matériel sérieux, selon la page des fonctions",
          },
          {
            "Élément": "Mac",
            "Ce que disent les sources": "Docker Desktop n'accède pas au GPU d'Apple, donc l'Ollama fourni tourne sur le processeur ; le README suggère Ollama en natif",
          },
          {
            "Élément": "Caméras",
            "Ce que disent les sources": "RTSP, ONVIF, HTTP MJPEG ou instantané, HLS, USB, fichier ou webcam",
          },
          {
            "Élément": "Première compilation",
            "Ce que disent les sources": "5 à 20 minutes, selon le README",
          },
        ],
        note: "Les sources ne donnent ni précision de reconnaissance ni cadence d'images. L'espace disque dépend des caméras, de la rétention et des modèles et n'a pas été vérifié.",
      },
      features: {
        id: "key-features",
        title: "Fonctions confirmées par les sources",
        content: [
          "**Tous les points ci-dessous viennent du site ou du README de Nurby ; aucun n'a été testé.**",
        ],
        items: [
          "**Reconnaissance.** Détection d'objets avec un catalogue de modèles YOLO, reconnaissance faciale avec regroupement des visages inconnus en personnes, réidentification de corps, lecture de plaques et événements sonores comme des pleurs de bébé ou un bris de verre.",
          "**Ask Nurby.** Questions en langage naturel sur les images, comme où se trouvait un animal la nuit dernière, avec des résultats cités lorsqu'un modèle de vision est configuré.",
          "**Règles.** Déclencheurs et conditions avec des actions comme e-mail, webhooks, une sirène ou une seconde confirmation par IA avant de déclencher.",
          "**Home Assistant et API.** MQTT avec découverte automatique dans Home Assistant, une API REST documentée, des webhooks signés et un serveur MCP.",
          "**Contrôles de confidentialité.** Floutage par personne et des nus, zones de confidentialité et accès aux caméras par rôle.",
          "**Guardian.** Une vue d'établissement qui suit une personne et floute toutes les autres ; selon le README, les détections peuvent correspondre à une entrée de récupération approuvée mais ne confirment pas une remise.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la politique de confidentialité, Nurby traite la vidéo localement et aucune séquence n'est envoyée aux serveurs de l'éditeur ; la création d'un compte recueille une adresse e-mail et des données d'usage anonymisées peuvent être collectées.** Le README indique qu'avec un modèle local rien ne quitte votre réseau et que les modèles de vision cloud (OpenAI, Anthropic, Gemini) sont facultatifs et se choisissent par caméra. Les sources lues ne disent pas ce que reçoit un fournisseur cloud ; vérifiez avant d'en activer un.",
          "Visages, plaques et personnes sont reconnus et stockés. Les conditions disent que vous êtes responsable du respect des lois applicables sur la vie privée et la surveillance et de l'obtention du consentement approprié lorsque vous surveillez des personnes.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations de l'éditeur, pas des résultats d'audit. PromptQuorum n'a inspecté ni le trafic réseau ni le code source pour les vérifier. Les conditions mentionnent un compte et le README décrit un assistant de premier lancement sans compte obligatoire ; nous n'avons pas pu concilier les deux. Ceci n'est pas un conseil juridique.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s'adresse-t-il",
        items: [
          "**Ceux qui s'auto-hébergent et utilisent déjà Docker** et veulent un enregistreur de caméras avec reconnaissance et recherche en langage naturel.",
          "**Les lecteurs qui clarifieront la licence avec l'éditeur** avant de s'y fier au-delà d'un essai personnel.",
          "**Les personnes capables de respecter les règles de surveillance et de consentement** envers ceux que filment leurs caméras.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Ce que nous n'avons pas pu vérifier",
        items: [
          "**Quelle licence s'applique.** Les conditions du site et l'AGPL-3.0 diffèrent et PromptQuorum ne peut pas dire laquelle prévaut.",
          "**Précision et vitesse de reconnaissance.** PromptQuorum n'a fait tourner aucune caméra ni aucun modèle et les sources ne donnent pas de chiffres.",
          "**Modèle de vision local sur du matériel ordinaire.** Le site dit qu'un modèle de 200 milliards de paramètres demande du matériel sérieux ; le README dit que cela peut prendre des dizaines de secondes par image sur un Mac avec Docker.",
          "**Déclarations sur le réseau et la vie privée.** Non confrontées au code source ni au trafic réseau.",
          "**Données sur l'éditeur.** Ni société, ni adresse, ni pays ne sont nommés.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: ["Application", "Plateformes", "Prix / licence", "Différence principale"],
        rows: [
          {
            Application: "[Frigate](/fr/power-local-llm/frigate-review)",
            Plateformes: "Linux, Mac",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "NVR auto-hébergé avec détection locale d'objets pour caméras IP ; descriptions d'événements facultatives par un LLM local",
          },
          {
            Application: "[Scrypted](/fr/power-local-llm/scrypted-review)",
            Plateformes: "Mac, Windows, Linux, iOS, Android, web, auto-hébergé",
            "Prix / licence": "Noyau gratuit, plugin NVR payant",
            "Différence principale": "Plateforme de caméras qui diffuse vers HomeKit, Google Home et Home Assistant, avec des résumés locaux facultatifs par un LLM",
          },
          {
            Application: "[Viseron](/fr/power-local-llm/viseron-review)",
            Plateformes: "Linux, auto-hébergé, Raspberry Pi",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Enregistreur de caméras auto-hébergé avec détection locale d'objets, de visages et de plaques, exécuté dans Docker",
          },
          {
            Application: "[LLM Vision](/fr/power-local-llm/llm-vision-review)",
            Plateformes: "Auto-hébergé (Home Assistant)",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Intégration Home Assistant qui analyse des images de caméras avec un modèle de vision local ou cloud",
          },
        ],
        note: "Comparez le prix, la licence et les plateformes actuels sur la page de chaque appli avant de choisir ; aucune n'a été testée face à Nurby.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Nurby est-il gratuit et open source ?",
            a: "Le dépôt porte AGPL-3.0 et le README indique qu'il n'y a pas d'offre payante. Les conditions du site mentionnent des frais d'abonnement et n'accordent qu'une licence limitée à l'usage personnel non commercial ; PromptQuorum ne peut pas dire laquelle s'applique, demandez donc à l'éditeur.",
          },
          {
            q: "Nurby demande-t-il une carte graphique ou un modèle de vision ?",
            a: "Non. Selon le README, la détection, la reconnaissance, l'enregistrement et les règles fonctionnent sur un processeur sans modèle de vision, et un modèle de vision ajoute seulement des descriptions de scènes, des réponses et des synthèses.",
          },
          {
            q: "Mes images quittent-elles mon réseau ?",
            a: "Selon la politique de confidentialité, aucune vidéo n'est envoyée aux serveurs de l'éditeur. Le README indique que les modèles de vision cloud sont facultatifs et se choisissent par caméra ; les sources lues ne disent pas ce que reçoit un fournisseur cloud, vérifiez donc avant d'en activer un.",
          },
          {
            q: "Puis-je utiliser Nurby sur un Mac ?",
            a: "Oui, avec Docker, mais Docker Desktop ne peut pas utiliser le GPU d'Apple, donc l'Ollama fourni tourne sur le processeur ; le README recommande d'exécuter Ollama en natif.",
          },
          {
            q: "Qui fait Nurby et où signaler des problèmes ?",
            a: "La politique de confidentialité, les conditions et le dépôt ne nomment aucune société. Bogues et idées vont dans le [suivi des tickets GitHub](https://github.com/eshpelin/nurby/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Nurby est un enregistreur de caméras gratuit et auto-hébergé qui combine reconnaissance, règles et recherche en langage naturel avec le choix de modèles de vision locaux ou cloud, et son README est franc sur ses besoins matériels. En face : les conditions de son site et sa licence AGPL-3.0 divergent, il n'y a ni version ni éditeur nommé, visages et plaques sont stockés, de sorte que les obligations légales vous incombent, le modèle de vision local exige un matériel solide et PromptQuorum n'a testé aucune de ses affirmations de reconnaissance ou de confidentialité. Il convient à ceux qui s'auto-hébergent et clarifient d'abord la licence avec l'éditeur ; qui a besoin dès aujourd'hui de conditions de licence claires doit regarder les alternatives ci-dessus.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Nurby](https://nurby.ai) — fonctions, consulté le 25 décembre 2026.",
          "[Conditions de Nurby](https://nurby.ai/terms) — licence, restrictions, paiement et obligations de l'utilisateur, mises à jour le 17 septembre 2026.",
          "[Politique de confidentialité de Nurby](https://nurby.ai/privacy) — traitement local, compte et statistiques, mise à jour le 17 septembre 2026.",
          "[README de Nurby](https://github.com/eshpelin/nurby) — exigences, installation, déclarations de confidentialité et de licence, consulté le 25 décembre 2026.",
          "[Fichier de licence](https://github.com/eshpelin/nurby/blob/main/LICENSE) — AGPL-3.0, consulté le 25 décembre 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur Frigate](/fr/power-local-llm/frigate-review) — un NVR auto-hébergé avec détection locale d'objets.",
          "[Avis sur Scrypted](/fr/power-local-llm/scrypted-review) — une plateforme de caméras pour HomeKit, Google Home et Home Assistant.",
          "[Avis sur Viseron](/fr/power-local-llm/viseron-review) — un enregistreur auto-hébergé avec détection locale.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale.",
        ],
      },
    },
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Nurbyレビュー:サイトの利用規約とAGPLライセンスが食い違うセルフホスト型AIカメラレコーダー",
    seoTitle: "Nurbyレビュー:規約とAGPLライセンスが食い違う",
    intro: "Nurbyは、macOS、Windows、Linux向けの無料のセルフホスト型カメラレコーダーで、顔・ナンバープレート・物体の認識と映像への自然言語の質問を加え、Dockerで動かします。このレビューは公式サイト、READMEとライセンスを2026年12月25日に確認した内容に基づきます。PromptQuorumはNurbyをインストールもテストもしていません。",
    metaDescription: "Nurbyは顔とナンバープレートを認識するセルフホスト型AIカメラレコーダーです。サイトの利用規約はAGPLライセンスと食い違います。必要環境と制限を解説します。",
    twitterDescription: "Nurbyレビュー:顔とナンバープレートを認識するセルフホスト型AIカメラレコーダー。サイトの規約とAGPLライセンスが食い違います。必要環境と未確認の点。",
    audience: "自宅や小規模事業所でIPカメラを運用または計画していて、Nurbyに何が必要か、なぜライセンス条件が食い違うのか、何を外部に送るのか、出典が確認していない主張は何かを知りたい読者。",
    readTime: "8分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Nurby レビュー",
    targetKeywords: [
      "nurby レビュー",
      "nurby aiカメラ",
      "セルフホスト nvr 顔認識",
      "nurby ライセンス agpl 規約",
      "nurby ollama",
      "nurby home assistant",
      "nurby docker インストール",
    ],
    current_models_mentioned: ["Ollama", "YOLO"],
    leadAnswerBlock: "**Nurby(バージョン0.1.0)は、顔・ナンバープレート・物体の認識を備えた、Dockerベースの無料のセルフホスト型カメラレコーダーです。** **サイトの利用規約は個人利用向けの限定ライセンスを定め購読料にも触れていますが、リポジトリはAGPL-3.0で、READMEは有料プランがないと述べています。どちらが適用されるかは出典から判断できません。**",
    quickAnswerTop: {
      ja: {
        question: "Nurbyにはどのライセンスが適用されますか?",
        answer: "出典同士が食い違っており、PromptQuorumはどちらが優先されるか判断できません。リポジトリはAGPL-3.0で、READMEは有料プランはないと述べています。2026年9月17日更新のサイトの規約は、個人の非商用利用に限った取り消し可能な限定ライセンスを与え、ソフトウェアのコピー、改変、配布を禁じています。どちらかに頼る前に開発者へ確認してください。",
        bullets: [
          "READMEによれば、Docker、小規模構成で約4GBの空きRAM、初回ビルド5〜20分が必要です。",
          "ビジョンモデルは任意です。Ollamaによるローカル、またはカメラごとにOpenAI、Anthropic、Gemini。検出と認識はなくても動きます。",
          "顔とナンバープレートは認識され保存され、規約は監視・プライバシー関連法の順守を利用者に課しています。",
          "プライバシーポリシー、規約、リポジトリのいずれにも会社名、住所、国は記載されていません。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "簡易回答",
        anchor: "quick-answer",
      },
      {
        label: "Nurbyをインストールする前に",
        anchor: "before-you-install",
      },
      {
        label: "Nurbyとは",
        anchor: "what-is-nurby",
      },
      {
        label: "入手方法",
        anchor: "get-it",
      },
      {
        label: "必要環境",
        anchor: "requirements",
      },
      {
        label: "情報源で確認できた機能",
        anchor: "key-features",
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy",
      },
      {
        label: "こんな人向け",
        anchor: "who-should-use",
      },
      {
        label: "確認できなかったこと",
        anchor: "who-should-not-use",
      },
      {
        label: "競合と代替",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "総評",
        anchor: "verdict",
      },
      {
        label: "情報源",
        anchor: "sources",
      },
      {
        label: "関連記事",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Nurbyは、顔とナンバープレートを認識し、任意でローカルまたはクラウドのビジョンモデルを使える無料のセルフホスト型カメラレコーダーで、サイトの規約はAGPLライセンスと食い違います。",
          },
          {
            type: "plain-terms",
            text: "自分のコンピューター上でNurbyをDockerで動かし、IPカメラをつなぐと、録画し、人や車両を認識し、映像についての質問に答えます。ビジョンモデルは任意です。",
          },
        ],
        items: [
          "保守状況:GitHubのリリースもタグもなく、VERSIONファイルは0.1.0です。メインブランチの最新のコード変更は2026年12月15日で、放置プロジェクトの警告は付きません。",
          "ライセンスの食い違い:リポジトリはAGPL-3.0ですが、サイトの規約は個人の非商用利用に限り、コピーと改変を禁じています。",
          "セットアップ:Docker、小規模構成で約4GBの空きRAM、初回ビルド5〜20分。GPUは任意です。",
          "モデル:OllamaのローカルビジョンモデルまたはカメラごとのクラウドAPI。サイトによれば、2000億パラメーターのローカルモデルには本格的なハードウェアが必要です。",
          "開発者:プライバシーポリシー、規約、リポジトリのいずれにも会社名、住所、国は記載されていません。",
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは、Nurbyのサイト、プライバシーポリシー、規約、GitHubリポジトリを2026年12月25日に確認した内容に基づきます。PromptQuorumはNurbyをインストール、実行、計測していないため、認識精度、速度、ライセンスの扱いは評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Nurbyをインストールする前に",
        content: "**Nurbyのサイトの規約とリポジトリのライセンスは内容が異なり、顔とナンバープレートを保存します。カメラを向ける前に、ライセンスの扱いと法的義務をはっきりさせてください。**",
        items: [
          "見出しが言っていないこと:サイトの[規約](https://nurby.ai/terms)は、個人の非商用利用に限った非独占的・譲渡不可・取り消し可能な限定ライセンスを与え、ソフトウェアの改変、コピー、配布を禁じ、購読料にも触れています。一方、リポジトリの[ライセンス](https://github.com/eshpelin/nurby/blob/main/LICENSE)はAGPL-3.0で、[README](https://github.com/eshpelin/nurby#faq)は有料プランはないと述べています。どちらが優先されるかは判断できないため、開発者に尋ねてください。",
          "既知の制限:GitHubのリリースはなく(VERSIONファイルは0.1.0)、Dockerの初回ビルドは5〜20分かかります。MacではDockerがAppleのグラフィックチップを使えないため、同梱のOllamaはCPUで動き、READMEによればビジョンモデルは1コマに数十秒かかることがあります。",
          "注意:顔、ナンバープレート、人物はデータベースに認識・保存され、規約は監視・プライバシー関連法の順守と同意の取得を利用者に課しています。READMEはOllamaをネイティブで動かしすべてのネットワークインターフェースに待ち受けさせることを勧めており、インストールページはbashに流し込むスクリプトを案内しています(先に内容を読んでください)。",
          "代替:[Frigate](/ja/power-local-llm/frigate-review)、[Scrypted](/ja/power-local-llm/scrypted-review)、[Viseron](/ja/power-local-llm/viseron-review)、[LLM Vision](/ja/power-local-llm/llm-vision-review)。",
          "このページが加えるもの:規約とライセンスの食い違い、ローカルビジョンモデルのハードウェア面の現実を一か所にまとめています。",
        ],
        note: "2026年12月25日に確認。PromptQuorumはNurbyをインストールもテストもしておらず、法的助言は行いません。",
      },
      overview: {
        id: "what-is-nurby",
        title: "Nurbyとは",
        content: [
          "**Nurbyはセルフホスト型のネットワークビデオレコーダーです。RTSPとONVIFのカメラを取り込み、物体を検出し、顔とナンバープレートを認識し、映像について自然言語で質問できます。** READMEによれば、通知、Webhook、アラームを動かすルール、MQTT経由のHome Assistant連携、REST APIとMCPサーバーも備えます。公開先は[nurby.ai](https://nurby.ai)、コードは[eshpelin/nurby](https://github.com/eshpelin/nurby)にあります。",
          "READMEは、検出、録画、顔とナンバープレートの認識、ルールはビジョンモデルなしでCPU上で動き、Ollamaによるローカル、またはOpenAI、Anthropic、Geminiのビジョンモデルは場面の説明、自然言語の回答、要約を加えるだけだと述べています。保育施設や介護施設向けのGuardian機能も紹介しており、保護者に一人の被保護者を見せ、他の顔をぼかします。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**NurbyはDockerで動かします。インストーラーもGitHubリリースもなく、インストールスクリプトと手動手順のあるリポジトリだけです。**",
        ],
        columns: ["項目", "入手方法"],
        rows: [
          {
            "項目": "インストールスクリプト",
            "入手方法": "READMEのcurlコマンドでinstall.shをbashに流し込みます。git、curl、unzip、Dockerを確認し、約430MBのモデルを取得し、スタックをビルドして起動します。NURBY_DRY_RUN=1で実行内容を確認できます",
          },
          {
            "項目": "手動",
            "入手方法": "git clone、cp .env.example .env、bash scripts/fetch-models.sh、続いてdocker compose up --build",
          },
          {
            "項目": "モバイルアプリ",
            "入手方法": "READMEはFlutter製のコンパニオンアプリを紹介し、スクリーンショットはデザインの方向性を示すもので実際のレイアウトではないと述べています",
          },
          {
            "項目": "価格",
            "入手方法": "READMEでは無料。サイトの規約は購読料に触れています",
          },
          {
            "項目": "ウェブサイト",
            "入手方法": "[nurby.ai](https://nurby.ai)",
          },
          {
            "項目": "規約とプライバシー",
            "入手方法": "[nurby.ai/terms](https://nurby.ai/terms)と[nurby.ai/privacy](https://nurby.ai/privacy)、いずれも2026年9月17日更新",
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/eshpelin/nurby](https://github.com/eshpelin/nurby)(LICENSEファイルはAGPL-3.0)",
          },
        ],
        note: "確認したバージョン:リリースもタグもないため、VERSIONファイルの0.1.0。メインブランチの最新のコード変更は2026年12月15日です。コマンドは2026年12月25日時点のREADMEの記載どおりです。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要環境",
        content: [
          "**Nurbyに必要なのはDockerと、小規模構成で約4GBの空きRAMです。GPUは任意ですが、ローカルのビジョンモデルにははるかに多くが必要です。**",
        ],
        columns: ["項目", "情報源の記載"],
        rows: [
          {
            "項目": "ソフトウェア",
            "情報源の記載": "DockerとDocker Compose。スタック全体を動かす対応方法",
          },
          {
            "項目": "メモリ",
            "情報源の記載": "小規模構成で約4GBの空きRAM。大きなローカルビジョンモデルにはさらに必要",
          },
          {
            "項目": "GPU",
            "情報源の記載": "任意。認識の処理はCPUで動くよう調整されています",
          },
          {
            "項目": "ビジョンモデル",
            "情報源の記載": "任意。Ollamaによるローカル、またはOpenAI、Anthropic、Gemini。機能ページによれば、2000億パラメーターのローカルモデルには本格的なハードウェアが必要",
          },
          {
            "項目": "Mac",
            "情報源の記載": "Docker DesktopはApple GPUに届かないため、同梱のOllamaはCPUで動作。READMEはネイティブのOllamaを勧めています",
          },
          {
            "項目": "カメラ",
            "情報源の記載": "RTSP、ONVIF、HTTP MJPEGまたはスナップショット、HLS、USB、ファイル、ウェブカメラ",
          },
          {
            "項目": "初回ビルド",
            "情報源の記載": "READMEによれば5〜20分",
          },
        ],
        note: "出典には認識精度もフレームレートの数値もありません。ディスク容量はカメラ、保存期間、モデルによるため、確認していません。",
      },
      features: {
        id: "key-features",
        title: "情報源で確認できた機能",
        content: ["**以下はすべてNurbyのサイトまたはREADMEの記載で、いずれもテストしていません。**"],
        items: [
          "**認識。** YOLOモデルのカタログによる物体検出、未知の顔を人物にまとめる顔認識、体の再識別、ナンバープレートの読み取り、赤ちゃんの泣き声やガラスの割れる音などの音声イベント。",
          "**Ask Nurby。** 昨夜ペットがどこにいたかなど、映像への自然言語の質問。ビジョンモデルを設定すると、根拠付きの結果で答えます。",
          "**ルール。** メール、Webhook、サイレン、作動前のAIによる再確認などのアクションを持つトリガーと条件。",
          "**Home AssistantとAPI。** Home Assistantの自動検出に対応したMQTT、文書化されたREST API、署名付きWebhook、MCPサーバー。",
          "**プライバシー機能。** 人物ごとのぼかしと裸のぼかし、プライバシーゾーン、ロールに基づくカメラへのアクセス。",
          "**Guardian。** 一人を追跡し他の全員をぼかす施設向けビュー。READMEによれば、検出は承認済みの引き取り登録と一致することはあっても、引き渡しを確認するものではありません。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プライバシーポリシーによれば、Nurbyは映像をローカルで処理し、開発者のサーバーに映像をアップロードしません。アカウント作成ではメールアドレスを収集し、匿名化された利用データを収集することがあります。** READMEは、ローカルモデルなら何もネットワークの外に出ず、クラウドのビジョンモデル(OpenAI、Anthropic、Gemini)は任意でカメラごとに選べると述べています。クラウドのプロバイダーが何を受け取るかは確認した出典に書かれていないため、有効にする前に確認してください。",
          "顔、ナンバープレート、人物は認識され保存されます。規約は、適用されるプライバシー・監視関連法の順守と、人を監視する際の適切な同意の取得は利用者の責任だと述べています。",
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信もソースコードも調べていません。規約はアカウントに触れ、READMEはアカウント不要の初回ウィザードを説明しており、両者を整合させられませんでした。これは法的助言ではありません。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "こんな人向け",
        items: [
          "**すでにDockerを使っているセルフホスト利用者**で、認識と自然言語検索を備えたカメラレコーダーが欲しい人。",
          "**ライセンスを開発者に確認する読者**。個人的な試用を超えて頼る前に。",
          "**カメラに映る人々に対する監視と同意のルールを守れる人。**",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "確認できなかったこと",
        items: [
          "**どのライセンスが適用されるか。** サイトの規約とAGPL-3.0は食い違い、PromptQuorumはどちらが優先か判断できません。",
          "**認識精度と速度。** PromptQuorumはカメラもモデルも動かしておらず、出典に数値はありません。",
          "**一般的なハードウェアでのローカルビジョンモデル。** サイトは2000億パラメーターのモデルには本格的なハードウェアが必要と述べ、READMEはMacのDockerでは1コマに数十秒かかることがあると述べています。",
          "**ネットワークとプライバシーの説明。** ソースコードやネットワーク通信とは照合していません。",
          "**開発者の情報。** 会社名、住所、国は記載されていません。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: ["アプリ", "対応", "価格／ライセンス", "主な違い"],
        rows: [
          {
            "アプリ": "[Frigate](/ja/power-local-llm/frigate-review)",
            "対応": "Linux、Mac",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "IPカメラ向けのローカル物体検出を備えたセルフホスト型NVR。ローカルLLMによるイベント説明は任意",
          },
          {
            "アプリ": "[Scrypted](/ja/power-local-llm/scrypted-review)",
            "対応": "Mac、Windows、Linux、iOS、Android、Web、セルフホスト",
            "価格／ライセンス": "コア無料、NVRプラグインは有料",
            "主な違い": "HomeKit、Google Home、Home Assistantにストリーミングするカメラプラットフォーム。ローカルLLMの要約は任意",
          },
          {
            "アプリ": "[Viseron](/ja/power-local-llm/viseron-review)",
            "対応": "Linux、セルフホスト、Raspberry Pi",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "ローカルの物体・顔・ナンバープレート検出を備え、Dockerで動くセルフホスト型カメラレコーダー",
          },
          {
            "アプリ": "[LLM Vision](/ja/power-local-llm/llm-vision-review)",
            "対応": "セルフホスト(Home Assistant)",
            "価格／ライセンス": "無料 / Apache-2.0",
            "主な違い": "ローカルまたはクラウドのビジョンモデルでカメラ画像を解析するHome Assistant連携",
          },
        ],
        note: "選ぶ前に、各アプリのページで最新の価格、ライセンス、対応プラットフォームを比較してください。いずれもNurbyとの比較テストはしていません。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Nurbyは無料でオープンソースですか?",
            a: "リポジトリはAGPL-3.0で、READMEは有料プランはないと述べています。サイトの規約は購読料に触れ、個人の非商用利用の限定ライセンスしか与えていません。どちらが適用されるかはPromptQuorumには判断できないため、開発者に確認してください。",
          },
          {
            q: "NurbyにはGPUやビジョンモデルが必要ですか?",
            a: "いいえ。READMEによれば、検出、認識、録画、ルールはビジョンモデルなしでCPU上で動き、ビジョンモデルは場面の説明、回答、要約を加えるだけです。",
          },
          {
            q: "映像はネットワークの外に出ますか?",
            a: "プライバシーポリシーによれば、開発者のサーバーに映像はアップロードされません。READMEはクラウドのビジョンモデルは任意でカメラごとに選べると述べていますが、クラウドのプロバイダーが何を受け取るかは確認した出典に書かれていないため、有効にする前に確認してください。",
          },
          {
            q: "NurbyはMacで使えますか?",
            a: "はい、Dockerで使えますが、Docker DesktopはApple GPUを使えないため同梱のOllamaはCPUで動きます。READMEはネイティブのOllamaを勧めています。",
          },
          {
            q: "Nurbyは誰が作っていて、問題はどこに報告しますか?",
            a: "プライバシーポリシー、規約、リポジトリのいずれも会社名を記載していません。不具合やアイデアは[GitHubのIssueトラッカー](https://github.com/eshpelin/nurby/issues)へ。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Nurbyは、認識、ルール、自然言語検索に、ローカルまたはクラウドのビジョンモデルという選択肢を組み合わせた無料のセルフホスト型カメラレコーダーで、READMEはハードウェア要件に率直です。一方で、サイトの規約とAGPL-3.0ライセンスは食い違い、リリースも開発者名もなく、顔とナンバープレートが保存されるため法的義務は利用者にかかり、ローカルのビジョンモデルには強力なハードウェアが必要で、PromptQuorumは認識やプライバシーに関する主張を一切テストしていません。先に開発者とライセンスを確認するセルフホスト利用者に向いています。今すぐ明確なライセンス条件が必要なら、上の代替を検討してください。",
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Nurbyのウェブサイト](https://nurby.ai) — 機能、2026年12月25日確認。",
          "[Nurbyの規約](https://nurby.ai/terms) — ライセンス、制限、支払い、利用者の義務、2026年9月17日更新。",
          "[Nurbyのプライバシーポリシー](https://nurby.ai/privacy) — ローカル処理、アカウント、分析、2026年9月17日更新。",
          "[NurbyのREADME](https://github.com/eshpelin/nurby) — 要件、インストール、プライバシーとライセンスの記載、2026年12月25日確認。",
          "[ライセンスファイル](https://github.com/eshpelin/nurby/blob/main/LICENSE) — AGPL-3.0、2026年12月25日確認。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Frigateレビュー](/ja/power-local-llm/frigate-review) — ローカル物体検出を備えたセルフホスト型NVR。",
          "[Scryptedレビュー](/ja/power-local-llm/scrypted-review) — HomeKit、Google Home、Home Assistant向けのカメラプラットフォーム。",
          "[Viseronレビュー](/ja/power-local-llm/viseron-review) — ローカル検出を備えたセルフホスト型レコーダー。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。",
        ],
      },
    },
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Análise do Nurby: gravador de câmeras com IA autohospedado cujos termos do site e licença AGPL divergem",
    seoTitle: "Análise do Nurby: termos do site e licença AGPL divergem",
    intro: "O Nurby é um gravador de câmeras gratuito e autohospedado para macOS, Windows e Linux que acrescenta reconhecimento de rostos, placas e objetos e perguntas em linguagem natural sobre as gravações, executado com Docker. Esta análise reflete o site oficial, o README e a licença do projeto, verificados em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Nurby.",
    metaDescription: "O Nurby é um gravador de câmeras com IA autohospedado e reconhecimento de rostos e placas. Os termos do site diferem da licença AGPL. Requisitos e limites.",
    twitterDescription: "Análise do Nurby: gravador de câmeras com IA autohospedado com reconhecimento de rostos e placas. Termos do site e licença AGPL divergem. O que exige e o que fica sem verificação.",
    audience: "Leitores que usam ou planejam usar câmeras IP em casa ou em um pequeno negócio e querem saber o que o Nurby exige, por que seus termos de licença entram em conflito, o que ele envia para fora e quais afirmações as fontes deixam em aberto.",
    readTime: "8 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Nurby",
    targetKeywords: [
      "análise nurby",
      "nurby câmera ia",
      "nvr autohospedado reconhecimento facial",
      "nurby licença agpl termos",
      "nurby ollama",
      "nurby home assistant",
      "instalar nurby docker",
    ],
    current_models_mentioned: ["Ollama", "YOLO"],
    leadAnswerBlock: "**O Nurby (versão 0.1.0) é um gravador de câmeras gratuito e autohospedado com reconhecimento de rostos, placas e objetos, construído sobre Docker.** **Os termos do seu site oferecem uma licença limitada ao uso pessoal e mencionam taxas de assinatura, enquanto o repositório traz a licença AGPL-3.0 e o README diz que não há plano pago; as fontes não esclarecem qual vale.**",
    quickAnswerTop: {
      pt: {
        question: "Qual licença vale para o Nurby?",
        answer: "As fontes divergem e o PromptQuorum não pode dizer qual prevalece. O repositório traz AGPL-3.0 e o README diz que não há plano pago. Os termos do site, atualizados em 17 de setembro de 2026, concedem uma licença limitada e revogável para uso pessoal não comercial e proíbem copiar, modificar e distribuir o software. Pergunte ao desenvolvedor antes de confiar em qualquer uma.",
        bullets: [
          "Segundo o README, precisa de Docker, cerca de 4 GB de RAM livre para uma instalação pequena e uma primeira compilação de 5 a 20 minutos.",
          "Um modelo de visão é opcional: local com Ollama, ou OpenAI, Anthropic ou Gemini por câmera; a detecção funciona sem ele.",
          "Rostos e placas são reconhecidos e armazenados, e os termos colocam em suas mãos o cumprimento das leis de monitoramento e privacidade.",
          "A política de privacidade, os termos e o repositório não nomeiam empresa, endereço nem país.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar o Nurby",
        anchor: "before-you-install",
      },
      {
        label: "O que é o Nurby?",
        anchor: "what-is-nurby",
      },
      {
        label: "Como obter",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Recursos confirmados pelas fontes",
        anchor: "key-features",
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy",
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use",
      },
      {
        label: "O que não conseguimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Nurby é um gravador de câmeras gratuito e autohospedado com reconhecimento de rostos e placas e um modelo de visão opcional, local ou na nuvem, cujos termos do site diferem da licença AGPL.",
          },
          {
            type: "plain-terms",
            text: "Você executa o Nurby com Docker no seu próprio computador, conecta suas câmeras IP e deixa que ele grave, reconheça pessoas e veículos e responda perguntas sobre as imagens; um modelo de visão é opcional.",
          },
        ],
        items: [
          "Manutenção: não há versão nem tag no GitHub e o arquivo VERSION indica 0.1.0; a mudança de código mais recente na ramificação principal é de 15 de dezembro de 2026, então não há aviso de projeto abandonado.",
          "Conflito de licença: AGPL-3.0 no repositório, mas termos do site para uso pessoal não comercial com proibição de copiar e modificar.",
          "Instalação: Docker, cerca de 4 GB de RAM livre para uma instalação pequena e uma primeira compilação de 5 a 20 minutos; a placa de vídeo é opcional.",
          "Modelos: um modelo de visão local com Ollama ou provedores na nuvem por câmera; um modelo local de 200 bilhões de parâmetros exige hardware sério, segundo o site.",
          "Desenvolvedor: a política de privacidade, os termos e o repositório não nomeiam empresa, endereço nem país.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia no site, na política de privacidade, nos termos e no repositório do GitHub do Nurby, verificados em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o Nurby, então a precisão do reconhecimento, a velocidade e a situação da licença não são avaliadas.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Nurby",
        content: "**Os termos do site do Nurby e a licença do repositório dizem coisas diferentes, e ele armazena rostos e placas; esclareça a licença e suas obrigações legais antes de apontar câmeras para ele.**",
        items: [
          "O que o título não diz: os [termos](https://nurby.ai/terms) do site concedem uma licença limitada, não exclusiva, intransferível e revogável para uso pessoal não comercial, proíbem modificar, copiar ou distribuir o software e mencionam taxas de assinatura, enquanto a [licença](https://github.com/eshpelin/nurby/blob/main/LICENSE) do repositório é AGPL-3.0 e o [README](https://github.com/eshpelin/nurby#faq) diz que não há plano pago. Não sabemos dizer qual prevalece; pergunte ao desenvolvedor.",
          "Limites conhecidos: não há versão no GitHub (o arquivo VERSION indica 0.1.0), a primeira compilação com Docker leva de 5 a 20 minutos e, em um Mac, o Docker não consegue usar o chip gráfico da Apple, de modo que o Ollama incluído roda na CPU e um modelo de visão pode levar dezenas de segundos por imagem, segundo o README.",
          "Cuidado: rostos, placas e pessoas são reconhecidos e guardados em um banco de dados, os termos colocam em suas mãos o cumprimento das leis de monitoramento e privacidade e a obtenção de consentimento, o README sugere rodar o Ollama de forma nativa e vinculá-lo a todas as interfaces de rede, e a página de instalação oferece um script que se envia ao bash (leia-o antes).",
          "Alternativas: [Frigate](/pt/power-local-llm/frigate-review), [Scrypted](/pt/power-local-llm/scrypted-review), [Viseron](/pt/power-local-llm/viseron-review) ou [LLM Vision](/pt/power-local-llm/llm-vision-review).",
          "O que esta página acrescenta: a divergência entre termos e licença e a realidade de hardware do modelo de visão local, em um só lugar.",
        ],
        note: "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Nurby e não dá aconselhamento jurídico.",
      },
      overview: {
        id: "what-is-nurby",
        title: "O que é o Nurby?",
        content: [
          "**O Nurby é um gravador de vídeo em rede autohospedado: recebe câmeras RTSP e ONVIF, detecta objetos, reconhece rostos e placas e permite fazer perguntas sobre as imagens em linguagem natural.** Segundo o README, ele também executa regras que notificam, chamam webhooks ou disparam alarmes, conecta-se ao Home Assistant por MQTT e oferece uma API REST e um servidor MCP. É publicado em [nurby.ai](https://nurby.ai) e o código está em [eshpelin/nurby](https://github.com/eshpelin/nurby).",
          "O README diz que a detecção, a gravação, o reconhecimento de rostos e placas e as regras funcionam em uma CPU sem modelo de visão, e que um modelo de visão, local com Ollama ou da OpenAI, Anthropic ou Gemini, apenas acrescenta descrições de cenas, respostas em linguagem natural e resumos. Descreve também uma função Guardian para creches e casas de repouso que mostra a um responsável uma pessoa acompanhada com os demais rostos borrados.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Nurby roda com Docker; não há instalador nem versão no GitHub, apenas um repositório com um script de instalação e passos manuais.**",
        ],
        columns: ["Opção", "Como obter"],
        rows: [
          {
            "Opção": "Script de instalação",
            "Como obter": "Um comando curl do README que envia o install.sh ao bash; ele verifica git, curl, unzip e Docker, baixa modelos de cerca de 430 MB, compila e inicia a pilha, e NURBY_DRY_RUN=1 mostra o que faria",
          },
          {
            "Opção": "Manual",
            "Como obter": "git clone, cp .env.example .env, bash scripts/fetch-models.sh e depois docker compose up --build",
          },
          {
            "Opção": "App móvel",
            "Como obter": "O README descreve um app complementar em Flutter e diz que suas capturas de tela mostram a direção do design, não o layout literal",
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis segundo o README; os termos do site mencionam taxas de assinatura",
          },
          {
            "Opção": "Site",
            "Como obter": "[nurby.ai](https://nurby.ai)",
          },
          {
            "Opção": "Termos e privacidade",
            "Como obter": "[nurby.ai/terms](https://nurby.ai/terms) e [nurby.ai/privacy](https://nurby.ai/privacy), ambos atualizados em 17 de setembro de 2026",
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/eshpelin/nurby](https://github.com/eshpelin/nurby) (AGPL-3.0 no arquivo LICENSE)",
          },
        ],
        note: "Versão verificada: 0.1.0 do arquivo VERSION, porque não existe versão nem tag. A mudança de código mais recente na ramificação principal é de 15 de dezembro de 2026. Comandos como impressos no README em 25 de dezembro de 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O Nurby precisa de Docker e de cerca de 4 GB de RAM livre para uma instalação pequena; a placa de vídeo é opcional, mas um modelo de visão local exige muito mais.**",
        ],
        columns: ["Item", "O que dizem as fontes"],
        rows: [
          {
            Item: "Software",
            "O que dizem as fontes": "Docker e Docker Compose, a forma suportada de rodar toda a pilha",
          },
          {
            Item: "Memória",
            "O que dizem as fontes": "Cerca de 4 GB de RAM livre para uma instalação pequena; mais para modelos de visão locais maiores",
          },
          {
            Item: "Placa de vídeo",
            "O que dizem as fontes": "Opcional; a cadeia de percepção é ajustada para rodar em uma CPU",
          },
          {
            Item: "Modelo de visão",
            "O que dizem as fontes": "Opcional; local com Ollama ou OpenAI, Anthropic ou Gemini; um modelo local de 200 bilhões de parâmetros exige hardware sério, segundo a página de recursos",
          },
          {
            Item: "Mac",
            "O que dizem as fontes": "O Docker Desktop não alcança a GPU da Apple, então o Ollama incluído roda na CPU; o README sugere o Ollama nativo",
          },
          {
            Item: "Câmeras",
            "O que dizem as fontes": "RTSP, ONVIF, HTTP MJPEG ou instantâneo, HLS, USB, arquivo ou webcam",
          },
          {
            Item: "Primeira compilação",
            "O que dizem as fontes": "De 5 a 20 minutos, segundo o README",
          },
        ],
        note: "As fontes não dão números de precisão de reconhecimento nem de quadros por segundo. O espaço em disco depende das câmeras, da retenção e dos modelos e não foi verificado.",
      },
      features: {
        id: "key-features",
        title: "Recursos confirmados pelas fontes",
        content: [
          "**Todos os itens abaixo vêm do site ou do README do Nurby; nenhum foi testado.**",
        ],
        items: [
          "**Reconhecimento.** Detecção de objetos com um catálogo de modelos YOLO, reconhecimento facial com agrupamento de rostos desconhecidos em pessoas, reidentificação de corpos, leitura de placas e eventos de áudio como choro de bebê ou vidro quebrando.",
          "**Ask Nurby.** Perguntas em linguagem natural sobre as imagens, como onde um animal estava na noite passada, respondidas com resultados citados quando há um modelo de visão configurado.",
          "**Regras.** Gatilhos e condições com ações como e-mail, webhooks, uma sirene ou uma segunda confirmação de IA antes de disparar.",
          "**Home Assistant e API.** MQTT com descoberta automática no Home Assistant, uma API REST documentada, webhooks assinados e um servidor MCP.",
          "**Controles de privacidade.** Desfoque por pessoa e de nudez, zonas de privacidade e acesso às câmeras por função.",
          "**Guardian.** Uma visão de instalação que acompanha uma pessoa e borra todas as outras; segundo o README, avistamentos podem coincidir com uma entrada de retirada aprovada, mas não confirmam uma entrega.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a política de privacidade, o Nurby processa o vídeo localmente e nenhuma gravação é enviada aos servidores do desenvolvedor; criar uma conta coleta um endereço de e-mail e podem ser coletados dados de uso anonimizados.** O README diz que, com um modelo local, nada sai da sua rede e que modelos de visão na nuvem (OpenAI, Anthropic, Gemini) são opcionais e podem ser escolhidos por câmera. As fontes que lemos não dizem o que um provedor na nuvem recebe, então confira antes de ativar um.",
          "Rostos, placas e pessoas são reconhecidos e armazenados. Os termos dizem que você é responsável por cumprir as leis de privacidade e monitoramento aplicáveis e por obter o consentimento adequado ao monitorar pessoas.",
        ],
        callouts: [
          {
            type: "note",
            text: "Estas são declarações do desenvolvedor, não resultados de auditoria. O PromptQuorum não inspecionou o tráfego de rede nem o código-fonte para verificá-las. Os termos mencionam uma conta e o README descreve um assistente de primeira execução sem obrigatoriedade de conta; não conseguimos conciliar os dois. Isto não é aconselhamento jurídico.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Quem se autohospeda e já usa Docker** e quer um gravador de câmeras com reconhecimento e busca em linguagem natural.",
          "**Leitores que esclarecerão a licença com o desenvolvedor** antes de depender dela além de um teste pessoal.",
          "**Pessoas que conseguem cumprir as regras de monitoramento e consentimento** em relação a quem suas câmeras veem.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que não conseguimos verificar",
        items: [
          "**Qual licença vale.** Os termos do site e a AGPL-3.0 diferem e o PromptQuorum não pode dizer qual prevalece.",
          "**Precisão e velocidade do reconhecimento.** O PromptQuorum não executou nenhuma câmera nem modelo e as fontes não dão números.",
          "**Modelo de visão local em hardware comum.** O site diz que um modelo de 200 bilhões de parâmetros exige hardware sério; o README diz que pode levar dezenas de segundos por quadro em um Mac com Docker.",
          "**Declarações de rede e privacidade.** Não conferidas com o código-fonte nem com o tráfego de rede.",
          "**Dados do desenvolvedor.** Não há empresa, endereço nem país nomeados.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: ["App", "Plataformas", "Preço / licença", "Principal diferença"],
        rows: [
          {
            App: "[Frigate](/pt/power-local-llm/frigate-review)",
            Plataformas: "Linux, Mac",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "NVR autohospedado com detecção local de objetos para câmeras IP; descrições de eventos opcionais por um LLM local",
          },
          {
            App: "[Scrypted](/pt/power-local-llm/scrypted-review)",
            Plataformas: "Mac, Windows, Linux, iOS, Android, web, autohospedado",
            "Preço / licença": "Núcleo grátis, plugin NVR pago",
            "Principal diferença": "Plataforma de câmeras que transmite para HomeKit, Google Home e Home Assistant, com resumos locais opcionais de um LLM",
          },
          {
            App: "[Viseron](/pt/power-local-llm/viseron-review)",
            Plataformas: "Linux, autohospedado, Raspberry Pi",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Gravador de câmeras autohospedado com detecção local de objetos, rostos e placas, executado em Docker",
          },
          {
            App: "[LLM Vision](/pt/power-local-llm/llm-vision-review)",
            Plataformas: "Autohospedado (Home Assistant)",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Integração do Home Assistant que analisa imagens de câmeras com um modelo de visão local ou na nuvem",
          },
        ],
        note: "Compare o preço, a licença e as plataformas atuais na página de cada app antes de escolher; nenhum foi testado contra o Nurby.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Nurby é gratuito e de código aberto?",
            a: "O repositório traz AGPL-3.0 e o README diz que não há plano pago. Os termos do site mencionam taxas de assinatura e só concedem uma licença limitada de uso pessoal não comercial; o PromptQuorum não pode dizer qual vale, então pergunte ao desenvolvedor.",
          },
          {
            q: "O Nurby precisa de placa de vídeo ou de modelo de visão?",
            a: "Não. Segundo o README, detecção, reconhecimento, gravação e regras funcionam em uma CPU sem modelo de visão, e um modelo de visão apenas acrescenta descrições de cenas, respostas e resumos.",
          },
          {
            q: "Minhas gravações saem da minha rede?",
            a: "Segundo a política de privacidade, nenhum vídeo é enviado aos servidores do desenvolvedor. O README diz que modelos de visão na nuvem são opcionais e podem ser escolhidos por câmera; as fontes que lemos não dizem o que um provedor na nuvem recebe, então confira antes de ativar um.",
          },
          {
            q: "Posso usar o Nurby em um Mac?",
            a: "Sim, com Docker, mas o Docker Desktop não consegue usar a GPU da Apple, então o Ollama incluído roda na CPU; o README recomenda rodar o Ollama de forma nativa.",
          },
          {
            q: "Quem faz o Nurby e onde relato problemas?",
            a: "A política de privacidade, os termos e o repositório não nomeiam empresa. Erros e ideias vão para o [rastreador de issues do GitHub](https://github.com/eshpelin/nurby/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Nurby é um gravador de câmeras gratuito e autohospedado que combina reconhecimento, regras e busca em linguagem natural com a escolha de modelos de visão locais ou na nuvem, e seu README é claro sobre as necessidades de hardware. Em contrapartida: os termos do site e a licença AGPL-3.0 divergem, não há versão nem desenvolvedor nomeado, rostos e placas são armazenados, de modo que as obrigações legais ficam com você, o modelo de visão local exige hardware forte e o PromptQuorum não testou nenhuma de suas afirmações de reconhecimento ou privacidade. Serve a quem se autohospeda e esclarece primeiro a licença com o desenvolvedor; quem precisa hoje de termos de licença claros deve olhar as alternativas acima.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Nurby](https://nurby.ai) — recursos, verificado em 25 de dezembro de 2026.",
          "[Termos do Nurby](https://nurby.ai/terms) — licença, restrições, pagamento e deveres do usuário, atualizados em 17 de setembro de 2026.",
          "[Política de privacidade do Nurby](https://nurby.ai/privacy) — processamento local, conta e análises, atualizada em 17 de setembro de 2026.",
          "[README do Nurby](https://github.com/eshpelin/nurby) — requisitos, instalação, declarações de privacidade e licença, verificado em 25 de dezembro de 2026.",
          "[Arquivo de licença](https://github.com/eshpelin/nurby/blob/main/LICENSE) — AGPL-3.0, verificado em 25 de dezembro de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Frigate](/pt/power-local-llm/frigate-review) — um NVR autohospedado com detecção local de objetos.",
          "[Análise do Scrypted](/pt/power-local-llm/scrypted-review) — uma plataforma de câmeras para HomeKit, Google Home e Home Assistant.",
          "[Análise do Viseron](/pt/power-local-llm/viseron-review) — um gravador autohospedado com detecção local.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
        ],
      },
    },
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "مراجعة Nurby: مسجّل كاميرات بالذكاء الاصطناعي ذاتي الاستضافة تتعارض شروط موقعه مع رخصة AGPL",
    seoTitle: "مراجعة Nurby: شروط الموقع تتعارض مع رخصة AGPL المفتوحة",
    intro: "Nurby مسجّل كاميرات مجاني ذاتي الاستضافة لأنظمة macOS وWindows وLinux، يضيف التعرف على الوجوه واللوحات والأجسام وأسئلة بلغة طبيعية عن التسجيلات، ويعمل عبر Docker. تعكس هذه المراجعة الموقع الرسمي وملف README والرخصة كما اطّلعنا عليها في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum برنامج Nurby ولم يختبره.",
    metaDescription: "Nurby مسجّل كاميرات ذكي ذاتي الاستضافة يتعرف على الوجوه واللوحات. تختلف شروط موقعه عن رخصة AGPL. المتطلبات والخصوصية والحدود وما لم يتأكد.",
    twitterDescription: "مراجعة Nurby: مسجّل كاميرات ذكي ذاتي الاستضافة يتعرف على الوجوه واللوحات. شروط الموقع تتعارض مع رخصة AGPL. ما يحتاجه وما لم يُتحقق منه.",
    audience: "قرّاء يشغّلون أو يخططون لتشغيل كاميرات IP في المنزل أو في عمل صغير، ويريدون معرفة ما يحتاجه Nurby، ولماذا تتعارض شروط رخصته، وما الذي يرسله إلى الخارج، وأي ادعاءات تتركها المصادر دون تأكيد.",
    readTime: "8 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Nurby",
    targetKeywords: [
      "مراجعة nurby",
      "nurby كاميرا ذكاء اصطناعي",
      "nvr ذاتي الاستضافة التعرف على الوجوه",
      "nurby رخصة agpl شروط",
      "nurby ollama",
      "nurby home assistant",
      "تثبيت nurby docker",
    ],
    current_models_mentioned: ["Ollama", "YOLO"],
    leadAnswerBlock: "**Nurby (الإصدار 0.1.0) مسجّل كاميرات مجاني ذاتي الاستضافة مع تعرف على الوجوه واللوحات والأجسام، مبني على Docker.** **تمنح شروط موقعه رخصة محدودة للاستخدام الشخصي وتذكر رسوم اشتراك، بينما يحمل مستودعه رخصة AGPL-3.0 ويقول ملف README إنه لا توجد خطة مدفوعة؛ ولا تحسم المصادر أيّهما ينطبق.**",
    quickAnswerTop: {
      ar: {
        question: "أي رخصة تنطبق على Nurby؟",
        answer: "تتعارض المصادر ولا يستطيع PromptQuorum القول أيّها يسود. يحمل المستودع رخصة AGPL-3.0 ويقول README إنه لا توجد خطة مدفوعة. أما شروط الموقع، التي حُدّثت آخر مرة في 17 سبتمبر 2026، فتمنح رخصة محدودة قابلة للإلغاء للاستخدام الشخصي غير التجاري وتمنع نسخ البرنامج وتعديله وتوزيعه. اسأل المطوّر قبل الاعتماد على أيٍّ منهما.",
        bullets: [
          "وفق README يحتاج إلى Docker وحوالي 4 غيغابايت من الذاكرة الحرة لإعداد صغير وبناء أول يستغرق من 5 إلى 20 دقيقة.",
          "نموذج الرؤية اختياري: محلي عبر Ollama، أو OpenAI أو Anthropic أو Gemini لكل كاميرا؛ ويعمل الكشف والتعرف بدونه.",
          "يجري التعرف على الوجوه واللوحات وتخزينها، وتضع الشروط على عاتقك الالتزام بقوانين المراقبة والخصوصية.",
          "لا تذكر سياسة الخصوصية ولا الشروط ولا المستودع شركة أو عنوانًا أو بلدًا.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer",
      },
      {
        label: "قبل تثبيت Nurby",
        anchor: "before-you-install",
      },
      {
        label: "ما هو Nurby؟",
        anchor: "what-is-nurby",
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it",
      },
      {
        label: "المتطلبات",
        anchor: "requirements",
      },
      {
        label: "الميزات التي أكدتها المصادر",
        anchor: "key-features",
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy",
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use",
      },
      {
        label: "ما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use",
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives",
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq",
      },
      {
        label: "الخلاصة",
        anchor: "verdict",
      },
      {
        label: "المصادر",
        anchor: "sources",
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Nurby مسجّل كاميرات مجاني ذاتي الاستضافة يتعرف على الوجوه واللوحات مع نموذج رؤية اختياري محلي أو سحابي، وتختلف شروط موقعه عن رخصة AGPL.",
          },
          {
            type: "plain-terms",
            text: "تشغّل Nurby عبر Docker على حاسوبك، وتوصل كاميرات IP، فيسجّل ويتعرف على الأشخاص والمركبات ويجيب عن أسئلة حول اللقطات؛ ونموذج الرؤية اختياري.",
          },
        ],
        items: [
          "الصيانة: لا يوجد إصدار ولا وسم على GitHub ويذكر ملف VERSION الرقم 0.1.0؛ وأحدث تغيير في الشيفرة على الفرع الرئيسي بتاريخ 15 ديسمبر 2026، فلا يظهر تحذير مشروع متوقف.",
          "تعارض الرخصة: AGPL-3.0 في المستودع، لكن شروط الموقع للاستخدام الشخصي غير التجاري مع منع النسخ والتعديل.",
          "الإعداد: Docker وحوالي 4 غيغابايت من الذاكرة الحرة لإعداد صغير وبناء أول من 5 إلى 20 دقيقة؛ وبطاقة الرسوم اختيارية.",
          "النماذج: نموذج رؤية محلي عبر Ollama أو مزوّدون سحابيون لكل كاميرا؛ ووفق الموقع يحتاج نموذج محلي بـ200 مليار معامل إلى عتاد جاد.",
          "المطوّر: لا تذكر سياسة الخصوصية ولا الشروط ولا المستودع شركة أو عنوانًا أو بلدًا.",
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى موقع Nurby وسياسة الخصوصية والشروط ومستودع GitHub، كما اطّلعنا عليها في 25 ديسمبر 2026. لم يثبّت PromptQuorum برنامج Nurby ولم يشغّله ولم يقِسه، لذا لا نقيّم دقة التعرف ولا السرعة ولا وضع الرخصة.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Nurby",
        content: "**تقول شروط موقع Nurby ورخصة مستودعه أمرين مختلفين، وهو يخزّن الوجوه واللوحات؛ فاحسم مسألة الرخصة والتزاماتك القانونية قبل توجيه الكاميرات إليه.**",
        items: [
          "ما لا يقوله العنوان: تمنح [شروط](https://nurby.ai/terms) الموقع رخصة محدودة غير حصرية وغير قابلة للتحويل وقابلة للإلغاء للاستخدام الشخصي غير التجاري، وتمنع تعديل البرنامج ونسخه وتوزيعه، وتذكر رسوم اشتراك، بينما [رخصة](https://github.com/eshpelin/nurby/blob/main/LICENSE) المستودع هي AGPL-3.0 ويقول [README](https://github.com/eshpelin/nurby#faq) إنه لا توجد خطة مدفوعة. لا نستطيع القول أيّها يسود؛ فاسأل المطوّر.",
          "حدود معروفة: لا يوجد إصدار على GitHub (يذكر ملف VERSION الرقم 0.1.0)، ويستغرق أول بناء بـDocker من 5 إلى 20 دقيقة، وعلى جهاز Mac لا يستطيع Docker استخدام شريحة الرسوم من Apple، فيعمل Ollama المضمّن على المعالج، وقد يستغرق نموذج الرؤية عشرات الثواني للإطار الواحد وفق README.",
          "تنبيه: يُتعرَّف على الوجوه واللوحات والأشخاص ويُحتفظ بها في قاعدة بيانات، وتضع الشروط عليك الالتزام بقوانين المراقبة والخصوصية والحصول على الموافقة، ويقترح README تشغيل Ollama أصليًا وربطه بجميع واجهات الشبكة، وتعرض صفحة التثبيت سكربتًا يُمرَّر إلى bash (اقرأه أولًا).",
          "بدائل: [Frigate](/ar/power-local-llm/frigate-review) أو [Scrypted](/ar/power-local-llm/scrypted-review) أو [Viseron](/ar/power-local-llm/viseron-review) أو [LLM Vision](/ar/power-local-llm/llm-vision-review).",
          "ما تضيفه هذه الصفحة: التعارض بين الشروط والرخصة وواقع عتاد نموذج الرؤية المحلي في مكان واحد.",
        ],
        note: "قُرئ في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum برنامج Nurby ولم يختبره ولا يقدّم استشارة قانونية.",
      },
      overview: {
        id: "what-is-nurby",
        title: "ما هو Nurby؟",
        content: [
          "**Nurby مسجّل فيديو شبكي ذاتي الاستضافة: يستقبل كاميرات RTSP وONVIF، ويكشف الأجسام، ويتعرف على الوجوه واللوحات، ويتيح لك طرح أسئلة عن اللقطات بلغة طبيعية.** ووفق README ينفّذ أيضًا قواعد تُرسل إشعارات أو تستدعي Webhook أو تشغّل إنذارات، ويرتبط بـHome Assistant عبر MQTT، ويوفّر واجهة REST وخادم MCP. يُنشر على [nurby.ai](https://nurby.ai) وشيفرته في [eshpelin/nurby](https://github.com/eshpelin/nurby).",
          "يقول README إن الكشف والتسجيل والتعرف على الوجوه واللوحات والقواعد تعمل على المعالج دون نموذج رؤية، وإن نموذج الرؤية، المحلي عبر Ollama أو من OpenAI وAnthropic وGemini، يضيف فقط أوصاف المشاهد وإجابات بلغة طبيعية وملخصات. ويصف كذلك ميزة Guardian لدور الحضانة ودور الرعاية تعرض لولي الأمر شخصًا واحدًا تحت رعايته مع تمويه الوجوه الأخرى.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**يعمل Nurby عبر Docker؛ لا يوجد مثبّت ولا إصدار على GitHub، بل مستودع فيه سكربت تثبيت وخطوات يدوية.**",
        ],
        columns: ["الخيار", "كيفية الحصول عليه"],
        rows: [
          {
            "الخيار": "سكربت التثبيت",
            "كيفية الحصول عليه": "أمر curl من README يمرّر install.sh إلى bash؛ يتحقق من git وcurl وunzip وDocker، وينزّل نماذج بحجم 430 ميغابايت تقريبًا، ويبني الحزمة ويشغّلها، ويعرض NURBY_DRY_RUN=1 ما كان سينفّذه",
          },
          {
            "الخيار": "يدويًا",
            "كيفية الحصول عليه": "git clone ثم cp .env.example .env ثم bash scripts/fetch-models.sh ثم docker compose up --build",
          },
          {
            "الخيار": "تطبيق الجوال",
            "كيفية الحصول عليه": "يصف README تطبيقًا مرافقًا بـFlutter ويقول إن لقطاته تُظهر اتجاه التصميم لا التخطيط الفعلي",
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني وفق README؛ وتذكر شروط الموقع رسوم اشتراك",
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[nurby.ai](https://nurby.ai)",
          },
          {
            "الخيار": "الشروط والخصوصية",
            "كيفية الحصول عليه": "[nurby.ai/terms](https://nurby.ai/terms) و[nurby.ai/privacy](https://nurby.ai/privacy)، وكلاهما حُدّث في 17 سبتمبر 2026",
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/eshpelin/nurby](https://github.com/eshpelin/nurby) (AGPL-3.0 في ملف LICENSE)",
          },
        ],
        note: "الإصدار الذي راجعناه: 0.1.0 من ملف VERSION لعدم وجود إصدار أو وسم. أحدث تغيير في الشيفرة على الفرع الرئيسي بتاريخ 15 ديسمبر 2026. الأوامر كما وردت في README بتاريخ 25 ديسمبر 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يحتاج Nurby إلى Docker وحوالي 4 غيغابايت من الذاكرة الحرة لإعداد صغير؛ وبطاقة الرسوم اختيارية، لكن نموذج الرؤية المحلي يحتاج إلى أكثر من ذلك بكثير.**",
        ],
        columns: ["البند", "ما تقوله المصادر"],
        rows: [
          {
            "البند": "البرمجيات",
            "ما تقوله المصادر": "Docker وDocker Compose، الطريقة المدعومة لتشغيل الحزمة كاملة",
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "حوالي 4 غيغابايت حرة لإعداد صغير؛ وأكثر لنماذج الرؤية المحلية الأكبر",
          },
          {
            "البند": "بطاقة الرسوم",
            "ما تقوله المصادر": "اختيارية؛ فمسار الإدراك مضبوط للعمل على المعالج",
          },
          {
            "البند": "نموذج الرؤية",
            "ما تقوله المصادر": "اختياري؛ محلي عبر Ollama أو OpenAI أو Anthropic أو Gemini؛ ووفق صفحة الميزات يحتاج نموذج محلي بـ200 مليار معامل إلى عتاد جاد",
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "لا يصل Docker Desktop إلى معالج الرسوم من Apple، فيعمل Ollama المضمّن على المعالج؛ ويقترح README استخدام Ollama الأصلي",
          },
          {
            "البند": "الكاميرات",
            "ما تقوله المصادر": "RTSP وONVIF وHTTP MJPEG أو لقطات ثابتة وHLS وUSB وملف أو كاميرا ويب",
          },
          {
            "البند": "أول بناء",
            "ما تقوله المصادر": "من 5 إلى 20 دقيقة وفق README",
          },
        ],
        note: "لا تقدّم المصادر أرقامًا لدقة التعرف أو معدل الإطارات. وتعتمد مساحة القرص على الكاميرات ومدة الاحتفاظ والنماذج ولم نتحقق منها.",
      },
      features: {
        id: "key-features",
        title: "الميزات التي أكدتها المصادر",
        content: ["**كل ما يلي مأخوذ من موقع Nurby أو README؛ ولم نختبر أيًّا منه.**"],
        items: [
          "**التعرف.** كشف الأجسام بكتالوج من نماذج YOLO، والتعرف على الوجوه مع تجميع الوجوه المجهولة في أشخاص، وإعادة تحديد هوية الجسم، وقراءة اللوحات، وأحداث صوتية مثل بكاء الطفل أو كسر الزجاج.",
          "**Ask Nurby.** أسئلة بلغة طبيعية عن اللقطات، مثل أين كان الحيوان الأليف ليلة أمس، تُجاب بنتائج موثّقة عند ضبط نموذج رؤية.",
          "**القواعد.** مشغّلات وشروط مع إجراءات مثل البريد وWebhook وصافرة أو تأكيد ثانٍ بالذكاء الاصطناعي قبل التنفيذ.",
          "**Home Assistant وواجهة API.** MQTT مع اكتشاف تلقائي في Home Assistant، وواجهة REST موثّقة، وWebhook موقّعة، وخادم MCP.",
          "**ضوابط الخصوصية.** تمويه لكل شخص وتمويه للعري، ومناطق خصوصية، ووصول إلى الكاميرات حسب الدور.",
          "**Guardian.** عرض للمنشأة يتتبع شخصًا واحدًا ويموّه الآخرين؛ ووفق README قد تتطابق المشاهدات مع إدخال استلام معتمد لكنها لا تؤكد التسليم.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وفق سياسة الخصوصية، يعالج Nurby الفيديو محليًا ولا يُرفع أي تسجيل إلى خوادم المطوّر؛ وإنشاء حساب يجمع عنوان بريد إلكتروني، وقد تُجمع بيانات استخدام مجهولة الهوية.** ويقول README إنه مع نموذج محلي لا يغادر شيء شبكتك، وإن نماذج الرؤية السحابية (OpenAI وAnthropic وGemini) اختيارية ويمكن اختيارها لكل كاميرا. ولا تذكر المصادر التي قرأناها ما الذي يتلقاه المزوّد السحابي، فتحقق قبل تفعيل أحدها.",
          "يجري التعرف على الوجوه واللوحات والأشخاص وتخزينها. وتقول الشروط إنك مسؤول عن الامتثال لقوانين الخصوصية والمراقبة المعمول بها وعن الحصول على الموافقة المناسبة عند مراقبة أفراد.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطوّر وليست نتائج تدقيق. لم يفحص PromptQuorum حركة الشبكة ولا الشيفرة المصدرية للتحقق منها. تذكر الشروط حسابًا بينما يصف README معالج تشغيل أول لا يشترط حسابًا؛ ولم نستطع التوفيق بينهما. هذه ليست استشارة قانونية.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**من يستضيفون ذاتيًا ويستخدمون Docker فعلًا** ويريدون مسجّل كاميرات بتعرف وبحث بلغة طبيعية.",
          "**القرّاء الذين سيوضحون مسألة الرخصة مع المطوّر** قبل الاعتماد عليه بما يتجاوز تجربة شخصية.",
          "**من يستطيعون الالتزام بقواعد المراقبة والموافقة** تجاه من تراهم كاميراتهم.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما لم نتمكن من التحقق منه",
        items: [
          "**أي رخصة تنطبق.** تختلف شروط الموقع عن AGPL-3.0 ولا يستطيع PromptQuorum القول أيّها يسود.",
          "**دقة التعرف وسرعته.** لم يشغّل PromptQuorum أي كاميرا أو نموذج ولا تقدّم المصادر أرقامًا.",
          "**نموذج رؤية محلي على عتاد عادي.** يقول الموقع إن نموذجًا بـ200 مليار معامل يحتاج إلى عتاد جاد؛ ويقول README إن الأمر قد يستغرق عشرات الثواني للإطار على Mac داخل Docker.",
          "**تصريحات الشبكة والخصوصية.** لم تُقارن بالشيفرة المصدرية ولا بحركة الشبكة.",
          "**بيانات المطوّر.** لا تُذكر شركة ولا عنوان ولا بلد.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: ["التطبيق", "المنصات", "السعر / الترخيص", "الفرق الأبرز"],
        rows: [
          {
            "التطبيق": "[Frigate](/ar/power-local-llm/frigate-review)",
            "المنصات": "Linux وMac",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "NVR ذاتي الاستضافة بكشف محلي للأجسام لكاميرات IP؛ وأوصاف أحداث اختيارية من LLM محلي",
          },
          {
            "التطبيق": "[Scrypted](/ar/power-local-llm/scrypted-review)",
            "المنصات": "Mac وWindows وLinux وiOS وAndroid وويب وذاتي الاستضافة",
            "السعر / الترخيص": "النواة مجانية وملحق NVR مدفوع",
            "الفرق الأبرز": "منصة كاميرات تبثّ إلى HomeKit وGoogle Home وHome Assistant مع ملخصات LLM محلية اختيارية",
          },
          {
            "التطبيق": "[Viseron](/ar/power-local-llm/viseron-review)",
            "المنصات": "Linux وذاتي الاستضافة وRaspberry Pi",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "مسجّل كاميرات ذاتي الاستضافة بكشف محلي للأجسام والوجوه واللوحات يعمل في Docker",
          },
          {
            "التطبيق": "[LLM Vision](/ar/power-local-llm/llm-vision-review)",
            "المنصات": "ذاتي الاستضافة (Home Assistant)",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأبرز": "تكامل Home Assistant يحلّل صور الكاميرات بنموذج رؤية محلي أو سحابي",
          },
        ],
        note: "قارن السعر والرخصة والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أيٌّ منها مقابل Nurby.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Nurby مجاني ومفتوح المصدر؟",
            a: "يحمل المستودع رخصة AGPL-3.0 ويقول README إنه لا توجد خطة مدفوعة. أما شروط الموقع فتذكر رسوم اشتراك ولا تمنح سوى رخصة محدودة للاستخدام الشخصي غير التجاري؛ ولا يستطيع PromptQuorum القول أيّهما ينطبق، فاسأل المطوّر.",
          },
          {
            q: "هل يحتاج Nurby إلى بطاقة رسوم أو نموذج رؤية؟",
            a: "لا. وفق README تعمل عمليات الكشف والتعرف والتسجيل والقواعد على المعالج دون نموذج رؤية، ولا يضيف نموذج الرؤية سوى أوصاف المشاهد والإجابات والملخصات.",
          },
          {
            q: "هل تغادر لقطاتي شبكتي؟",
            a: "وفق سياسة الخصوصية لا يُرفع أي فيديو إلى خوادم المطوّر. ويقول README إن نماذج الرؤية السحابية اختيارية ويمكن اختيارها لكل كاميرا؛ ولا تذكر المصادر التي قرأناها ما الذي يتلقاه المزوّد السحابي، فتحقق قبل تفعيل أحدها.",
          },
          {
            q: "هل أستطيع تشغيل Nurby على Mac؟",
            a: "نعم عبر Docker، لكن Docker Desktop لا يستطيع استخدام معالج الرسوم من Apple، فيعمل Ollama المضمّن على المعالج؛ ويوصي README بتشغيل Ollama أصليًا.",
          },
          {
            q: "من يصنع Nurby وأين أبلّغ عن المشكلات؟",
            a: "لا تذكر سياسة الخصوصية ولا الشروط ولا المستودع أي شركة. الأخطاء والأفكار إلى [متتبّع مشكلات GitHub](https://github.com/eshpelin/nurby/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Nurby مسجّل كاميرات مجاني ذاتي الاستضافة يجمع التعرف والقواعد والبحث بلغة طبيعية مع خيار نماذج رؤية محلية أو سحابية، وREADME صريح بشأن احتياجات العتاد. في المقابل تتعارض شروط موقعه مع رخصة AGPL-3.0، ولا يوجد إصدار ولا مطوّر مسمّى، ويجري تخزين الوجوه واللوحات فتقع الالتزامات القانونية عليك، ويحتاج نموذج الرؤية المحلي إلى عتاد قوي، ولم يختبر PromptQuorum أيًّا من ادعاءاته عن التعرف أو الخصوصية. يناسب من يستضيفون ذاتيًا ويوضحون الرخصة مع المطوّر أولًا؛ ومن يحتاج اليوم إلى شروط رخصة واضحة فعليه النظر في البدائل أعلاه.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Nurby](https://nurby.ai) — الميزات، اطّلعنا عليه في 25 ديسمبر 2026.",
          "[شروط Nurby](https://nurby.ai/terms) — الرخصة والقيود والدفع وواجبات المستخدم، حُدّثت في 17 سبتمبر 2026.",
          "[سياسة خصوصية Nurby](https://nurby.ai/privacy) — المعالجة المحلية والحساب والتحليلات، حُدّثت في 17 سبتمبر 2026.",
          "[README الخاص بـNurby](https://github.com/eshpelin/nurby) — المتطلبات والتثبيت وتصريحات الخصوصية والرخصة، اطّلعنا عليه في 25 ديسمبر 2026.",
          "[ملف الرخصة](https://github.com/eshpelin/nurby/blob/main/LICENSE) — AGPL-3.0، اطّلعنا عليه في 25 ديسمبر 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Frigate](/ar/power-local-llm/frigate-review) — NVR ذاتي الاستضافة بكشف محلي للأجسام.",
          "[مراجعة Scrypted](/ar/power-local-llm/scrypted-review) — منصة كاميرات لـHomeKit وGoogle Home وHome Assistant.",
          "[مراجعة Viseron](/ar/power-local-llm/viseron-review) — مسجّل ذاتي الاستضافة بكشف محلي.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الكتالوج الكامل لأدوات الذكاء الاصطناعي المحلي.",
        ],
      },
    },
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Nurby 点评:网站条款与 AGPL 许可证不一致的自托管 AI 摄像头录像机",
    seoTitle: "Nurby 点评:网站条款与 AGPL 许可证不一致",
    intro: "Nurby 是适用于 macOS、Windows 和 Linux 的免费自托管摄像头录像机,增加了人脸、车牌和物体识别,以及对录像的自然语言提问,通过 Docker 运行。本点评基于官方网站、README 和许可证,查阅于 2026 年 12 月 25 日;PromptQuorum 没有安装或测试过 Nurby。",
    metaDescription: "Nurby 是支持人脸和车牌识别的自托管 AI 摄像头录像机,其网站条款与 AGPL 许可证不一致。本文说明运行要求、隐私政策的说法、已知局限以及哪些内容尚未验证。",
    twitterDescription: "Nurby 点评:支持人脸和车牌识别的自托管 AI 摄像头录像机,网站条款与 AGPL 许可证不一致。运行要求以及未经验证的内容。",
    audience: "在家中或小型企业使用或计划使用 IP 摄像头,想了解 Nurby 需要什么、为何许可条款相互冲突、会向外发送什么,以及哪些说法来源并未确认的读者。",
    readTime: "阅读约8分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Nurby 点评",
    targetKeywords: [
      "nurby 点评",
      "nurby ai 摄像头",
      "自托管 nvr 人脸识别",
      "nurby 许可证 agpl 条款",
      "nurby ollama",
      "nurby home assistant",
      "nurby docker 安装",
    ],
    current_models_mentioned: ["Ollama", "YOLO"],
    leadAnswerBlock: "**Nurby(版本 0.1.0)是基于 Docker 的免费自托管摄像头录像机,带有人脸、车牌和物体识别。** **其网站条款提供仅限个人使用的有限许可并提到订阅费用,而代码仓库采用 AGPL-3.0 许可证,README 称没有付费方案;来源没有说明哪一个适用。**",
    quickAnswerTop: {
      zh: {
        question: "Nurby 适用哪种许可证?",
        answer: "来源之间互相矛盾,PromptQuorum 无法说明以哪个为准。代码仓库采用 AGPL-3.0,README 称没有付费方案。网站条款最后更新于 2026 年 9 月 17 日,授予仅限个人非商业使用的有限、可撤销许可,并禁止复制、修改和分发软件。依赖任何一方之前,请先询问开发者。",
        bullets: [
          "据 README,需要 Docker、小型部署约 4 GB 可用内存,首次构建需 5 到 20 分钟。",
          "视觉模型是可选的:通过 Ollama 本地运行,或按摄像头使用 OpenAI、Anthropic、Gemini;没有它检测和识别也能运行。",
          "人脸和车牌会被识别并存储,条款要求由你自行遵守监控和隐私法律。",
          "隐私政策、条款和代码仓库都没有写明公司、地址或国家。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer",
      },
      {
        label: "安装 Nurby 之前",
        anchor: "before-you-install",
      },
      {
        label: "Nurby 是什么？",
        anchor: "what-is-nurby",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "运行要求",
        anchor: "requirements",
      },
      {
        label: "资料确认的功能",
        anchor: "key-features",
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy",
      },
      {
        label: "适合谁使用",
        anchor: "who-should-use",
      },
      {
        label: "我们无法核实的内容",
        anchor: "who-should-not-use",
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives",
      },
      {
        label: "常见问题",
        anchor: "faq",
      },
      {
        label: "结论",
        anchor: "verdict",
      },
      {
        label: "资料来源",
        anchor: "sources",
      },
      {
        label: "相关阅读",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Nurby 是支持人脸和车牌识别、可选本地或云端视觉模型的免费自托管摄像头录像机,其网站条款与 AGPL 许可证不一致。",
          },
          {
            type: "plain-terms",
            text: "你在自己的电脑上用 Docker 运行 Nurby,接入 IP 摄像头,让它录像、识别人员和车辆并回答有关录像的问题;视觉模型是可选的。",
          },
        ],
        items: [
          "维护状况:GitHub 上没有发布版本或标签,VERSION 文件为 0.1.0;主分支最新的代码改动在 2026 年 12 月 15 日,因此不显示项目停更警告。",
          "许可证冲突:仓库为 AGPL-3.0,但网站条款仅限个人非商业使用,并禁止复制和修改。",
          "部署:Docker、小型部署约 4 GB 可用内存、首次构建 5 到 20 分钟;显卡可选。",
          "模型:通过 Ollama 的本地视觉模型,或按摄像头使用云端服务商;据网站,2000 亿参数的本地模型需要高端硬件。",
          "开发者:隐私政策、条款和代码仓库都没有写明公司、地址或国家。",
        ],
        callouts: [
          {
            type: "note",
            text: "本点评基于 Nurby 的网站、隐私政策、条款和 GitHub 仓库,查阅于 2026 年 12 月 25 日。PromptQuorum 没有安装、运行或测量过 Nurby,因此不评估识别准确率、速度和许可证状况。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Nurby 之前",
        content: "**Nurby 的网站条款与仓库许可证说法不同,而且它会存储人脸和车牌;把摄像头接入之前,请先弄清许可证问题和你的法律义务。**",
        items: [
          "标题没有说的事:网站[条款](https://nurby.ai/terms)授予仅限个人非商业使用的有限、非独占、不可转让且可撤销的许可,禁止修改、复制或分发软件,并提到订阅费用;而仓库[许可证](https://github.com/eshpelin/nurby/blob/main/LICENSE)是 AGPL-3.0,[README](https://github.com/eshpelin/nurby#faq)称没有付费方案。我们无法判断以哪个为准,请询问开发者。",
          "已知局限:没有 GitHub 发布版本(VERSION 文件为 0.1.0),首次 Docker 构建需 5 到 20 分钟;在 Mac 上 Docker 无法使用苹果的图形芯片,因此自带的 Ollama 在 CPU 上运行,据 README,视觉模型处理每帧可能要几十秒。",
          "注意:人脸、车牌和人员会被识别并存入数据库,条款要求你自行遵守监控和隐私法律并取得同意,README 建议以原生方式运行 Ollama 并绑定到所有网络接口,安装页提供通过管道交给 bash 的脚本(请先阅读)。",
          "替代品:[Frigate](/zh/power-local-llm/frigate-review)、[Scrypted](/zh/power-local-llm/scrypted-review)、[Viseron](/zh/power-local-llm/viseron-review) 或 [LLM Vision](/zh/power-local-llm/llm-vision-review)。",
          "本页补充的内容:把条款与许可证的矛盾以及本地视觉模型的硬件现实放在一处说明。",
        ],
        note: "查阅于 2026 年 12 月 25 日;PromptQuorum 没有安装或测试过 Nurby,也不提供法律意见。",
      },
      overview: {
        id: "what-is-nurby",
        title: "Nurby 是什么？",
        content: [
          "**Nurby 是自托管的网络录像机:接入 RTSP 和 ONVIF 摄像头,检测物体,识别人脸和车牌,并让你用自然语言向录像提问。** 据 README,它还能运行通知、调用 Webhook 或触发警报的规则,通过 MQTT 接入 Home Assistant,并提供 REST API 和 MCP 服务器。发布于 [nurby.ai](https://nurby.ai),代码在 [eshpelin/nurby](https://github.com/eshpelin/nurby)。",
          "README 称,检测、录像、人脸和车牌识别以及规则无需视觉模型即可在 CPU 上运行,视觉模型(通过 Ollama 本地运行,或来自 OpenAI、Anthropic、Gemini)只增加场景描述、自然语言回答和摘要。它还介绍了面向托儿所和养老院的 Guardian 功能:向家长显示一名被看护者,并模糊其他人脸。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: ["**Nurby 通过 Docker 运行;没有安装程序,也没有 GitHub 发布版本,只有带安装脚本和手动步骤的仓库。**"],
        columns: ["选项", "获取方式"],
        rows: [
          {
            "选项": "安装脚本",
            "获取方式": "README 中的 curl 命令,把 install.sh 交给 bash;它检查 git、curl、unzip 和 Docker,下载约 430 MB 的模型,构建并启动整套服务,NURBY_DRY_RUN=1 可预览它会做什么",
          },
          {
            "选项": "手动安装",
            "获取方式": "git clone、cp .env.example .env、bash scripts/fetch-models.sh,然后 docker compose up --build",
          },
          {
            "选项": "移动应用",
            "获取方式": "README 介绍了 Flutter 配套应用,并说明其截图展示的是设计方向,不是实际布局",
          },
          {
            "选项": "价格",
            "获取方式": "据 README 免费;网站条款提到订阅费用",
          },
          {
            "选项": "网站",
            "获取方式": "[nurby.ai](https://nurby.ai)",
          },
          {
            "选项": "条款与隐私",
            "获取方式": "[nurby.ai/terms](https://nurby.ai/terms) 和 [nurby.ai/privacy](https://nurby.ai/privacy),均更新于 2026 年 9 月 17 日",
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/eshpelin/nurby](https://github.com/eshpelin/nurby)(LICENSE 文件为 AGPL-3.0)",
          },
        ],
        note: "所查版本:因没有发布版本或标签,取 VERSION 文件中的 0.1.0。主分支最新的代码改动在 2026 年 12 月 15 日。命令与 2026 年 12 月 25 日 README 所印一致。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: ["**Nurby 需要 Docker 和小型部署约 4 GB 的可用内存;显卡可选,但本地视觉模型需要多得多。**"],
        columns: ["项目", "资料所述"],
        rows: [
          {
            "项目": "软件",
            "资料所述": "Docker 和 Docker Compose,运行整套服务的受支持方式",
          },
          {
            "项目": "内存",
            "资料所述": "小型部署约 4 GB 可用内存;较大的本地视觉模型需要更多",
          },
          {
            "项目": "显卡",
            "资料所述": "可选;识别流程针对 CPU 运行做了调优",
          },
          {
            "项目": "视觉模型",
            "资料所述": "可选;通过 Ollama 本地运行,或 OpenAI、Anthropic、Gemini;据功能页,2000 亿参数的本地模型需要高端硬件",
          },
          {
            "项目": "Mac",
            "资料所述": "Docker Desktop 无法访问苹果 GPU,因此自带的 Ollama 在 CPU 上运行;README 建议使用原生 Ollama",
          },
          {
            "项目": "摄像头",
            "资料所述": "RTSP、ONVIF、HTTP MJPEG 或快照、HLS、USB、文件或网络摄像头",
          },
          {
            "项目": "首次构建",
            "资料所述": "据 README 需 5 到 20 分钟",
          },
        ],
        note: "来源没有给出识别准确率或帧率数据。磁盘需求取决于摄像头、保留时间和模型,未做核实。",
      },
      features: {
        id: "key-features",
        title: "资料确认的功能",
        content: ["**以下各项均来自 Nurby 网站或 README,均未经测试。**"],
        items: [
          "**识别。** 基于 YOLO 模型目录的物体检测、把陌生人脸归并为人员的人脸识别、人体重识别、车牌读取,以及婴儿哭声或玻璃破碎等音频事件。",
          "**Ask Nurby。** 用自然语言询问录像,例如宠物昨晚在哪里;配置了视觉模型时,会给出带引用的结果。",
          "**规则。** 触发器和条件,动作包括邮件、Webhook、警报器,或触发前的第二次 AI 确认。",
          "**Home Assistant 和 API。** 支持 Home Assistant 自动发现的 MQTT、有文档的 REST API、签名 Webhook 和 MCP 服务器。",
          "**隐私控制。** 按人员模糊和裸露内容模糊、隐私区域以及基于角色的摄像头访问。",
          "**Guardian。** 跟随一人并模糊其他所有人的场所视图;据 README,检测结果可能与已批准的接送条目匹配,但并不确认交接。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据隐私政策,Nurby 在本地处理视频,不会把录像上传到开发者的服务器;创建账户会收集电子邮箱地址,并可能收集匿名化的使用数据。** README 称,使用本地模型时没有任何内容离开你的网络,云端视觉模型(OpenAI、Anthropic、Gemini)是可选的,可按摄像头选择。我们查阅的来源没有说明云端服务商会收到什么,启用前请先确认。",
          "人脸、车牌和人员会被识别并存储。条款称,你需自行负责遵守适用的隐私和监控法律,并在监控他人时取得适当的同意。",
        ],
        callouts: [
          {
            type: "note",
            text: "这些是开发者的说法,不是审计结果。PromptQuorum 没有检查网络流量或源代码来验证。条款提到账户,而 README 描述的首次运行向导不强制账户;我们无法使二者吻合。这不是法律意见。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁使用",
        items: [
          "**已在使用 Docker 的自托管用户**,想要带识别和自然语言搜索的摄像头录像机。",
          "**会先向开发者确认许可证的读者**,再决定是否在个人试用之外依赖它。",
          "**能够遵守监控和同意规则的人**,针对摄像头拍到的人员。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "我们无法核实的内容",
        items: [
          "**哪个许可证适用。** 网站条款与 AGPL-3.0 不一致,PromptQuorum 无法说明以哪个为准。",
          "**识别准确率和速度。** PromptQuorum 没有运行任何摄像头或模型,来源也没有数据。",
          "**普通硬件上的本地视觉模型。** 网站称 2000 亿参数模型需要高端硬件;README 称在 Mac 的 Docker 中每帧可能要几十秒。",
          "**网络和隐私说法。** 没有与源代码或网络流量核对。",
          "**开发者信息。** 没有写明公司、地址或国家。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: ["应用", "平台", "价格 / 许可证", "主要区别"],
        rows: [
          {
            "应用": "[Frigate](/zh/power-local-llm/frigate-review)",
            "平台": "Linux、Mac",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "面向 IP 摄像头、带本地物体检测的自托管 NVR;可选用本地 LLM 生成事件描述",
          },
          {
            "应用": "[Scrypted](/zh/power-local-llm/scrypted-review)",
            "平台": "Mac、Windows、Linux、iOS、Android、网页、自托管",
            "价格 / 许可证": "核心免费,NVR 插件付费",
            "主要区别": "把摄像头推送到 HomeKit、Google Home 和 Home Assistant 的平台,可选本地 LLM 摘要",
          },
          {
            "应用": "[Viseron](/zh/power-local-llm/viseron-review)",
            "平台": "Linux、自托管、Raspberry Pi",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "自托管摄像头录像机,带本地物体、人脸和车牌检测,在 Docker 中运行",
          },
          {
            "应用": "[LLM Vision](/zh/power-local-llm/llm-vision-review)",
            "平台": "自托管(Home Assistant)",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "用本地或云端视觉模型分析摄像头图像的 Home Assistant 集成",
          },
        ],
        note: "选择之前,请在各应用自己的页面比较当前价格、许可证和平台;以上均未与 Nurby 对比测试。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Nurby 免费且开源吗?",
            a: "仓库采用 AGPL-3.0,README 称没有付费方案。网站条款提到订阅费用,并且只授予仅限个人非商业使用的有限许可;PromptQuorum 无法说明哪个适用,请询问开发者。",
          },
          {
            q: "Nurby 需要显卡或视觉模型吗?",
            a: "不需要。据 README,检测、识别、录像和规则无需视觉模型即可在 CPU 上运行,视觉模型只增加场景描述、回答和摘要。",
          },
          {
            q: "我的录像会离开我的网络吗?",
            a: "据隐私政策,不会把视频上传到开发者的服务器。README 称云端视觉模型是可选的,可按摄像头选择;我们查阅的来源没有说明云端服务商会收到什么,启用前请先确认。",
          },
          {
            q: "可以在 Mac 上运行 Nurby 吗?",
            a: "可以,通过 Docker,但 Docker Desktop 无法使用苹果 GPU,所以自带的 Ollama 在 CPU 上运行;README 建议以原生方式运行 Ollama。",
          },
          {
            q: "谁开发了 Nurby,问题该报告到哪里?",
            a: "隐私政策、条款和仓库都没有写明公司。错误和想法请提交到 [GitHub 问题跟踪](https://github.com/eshpelin/nurby/issues)。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Nurby 是免费的自托管摄像头录像机,把识别、规则和自然语言搜索与本地或云端视觉模型的选择结合起来,README 对硬件需求也很坦率。另一方面,其网站条款与 AGPL-3.0 许可证不一致,没有发布版本,也没有署名的开发者,人脸和车牌会被存储,法律义务落在你身上,本地视觉模型需要强大的硬件,而 PromptQuorum 没有测试其任何识别或隐私说法。它适合先向开发者确认许可证的自托管用户;如果现在就需要清晰的许可条款,请看上面的替代品。",
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Nurby 网站](https://nurby.ai) — 功能,查阅于 2026 年 12 月 25 日。",
          "[Nurby 条款](https://nurby.ai/terms) — 许可、限制、付款和用户义务,更新于 2026 年 9 月 17 日。",
          "[Nurby 隐私政策](https://nurby.ai/privacy) — 本地处理、账户和分析,更新于 2026 年 9 月 17 日。",
          "[Nurby README](https://github.com/eshpelin/nurby) — 要求、安装、隐私和许可证说明,查阅于 2026 年 12 月 25 日。",
          "[许可证文件](https://github.com/eshpelin/nurby/blob/main/LICENSE) — AGPL-3.0,查阅于 2026 年 12 月 25 日。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Frigate 点评](/zh/power-local-llm/frigate-review) — 带本地物体检测的自托管 NVR。",
          "[Scrypted 点评](/zh/power-local-llm/scrypted-review) — 面向 HomeKit、Google Home 和 Home Assistant 的摄像头平台。",
          "[Viseron 点评](/zh/power-local-llm/viseron-review) — 带本地检测的自托管录像机。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。",
        ],
      },
    },
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Nurby 리뷰: 사이트 약관과 AGPL 라이선스가 어긋나는 셀프 호스팅 AI 카메라 레코더",
    seoTitle: "Nurby 리뷰: 약관과 AGPL 라이선스가 어긋남",
    intro: "Nurby는 macOS, Windows, Linux용 무료 셀프 호스팅 카메라 레코더로, 얼굴·번호판·사물 인식과 영상에 대한 자연어 질문을 더하며 Docker로 실행합니다. 이 리뷰는 공식 사이트, README, 라이선스를 2026년 12월 25일에 확인한 내용을 바탕으로 하며, PromptQuorum은 Nurby를 설치하거나 테스트하지 않았습니다.",
    metaDescription: "Nurby는 얼굴과 번호판을 인식하는 셀프 호스팅 AI 카메라 레코더입니다. 사이트 약관이 AGPL 라이선스와 다릅니다. 요구 사항과 한계를 정리했습니다.",
    twitterDescription: "Nurby 리뷰: 얼굴과 번호판을 인식하는 셀프 호스팅 AI 카메라 레코더. 사이트 약관과 AGPL 라이선스가 어긋납니다. 필요한 환경과 확인되지 않은 내용.",
    audience: "집이나 소규모 사업장에서 IP 카메라를 운영하거나 계획 중이며, Nurby에 무엇이 필요한지, 라이선스 조건이 왜 충돌하는지, 무엇을 외부로 보내는지, 출처가 확인해 주지 않는 주장이 무엇인지 알고 싶은 독자.",
    readTime: "8분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Nurby 리뷰",
    targetKeywords: [
      "nurby 리뷰",
      "nurby ai 카메라",
      "셀프 호스팅 nvr 얼굴 인식",
      "nurby 라이선스 agpl 약관",
      "nurby ollama",
      "nurby home assistant",
      "nurby docker 설치",
    ],
    current_models_mentioned: ["Ollama", "YOLO"],
    leadAnswerBlock: "**Nurby(버전 0.1.0)는 얼굴, 번호판, 사물 인식을 갖춘 Docker 기반의 무료 셀프 호스팅 카메라 레코더입니다.** **사이트 약관은 개인 사용으로 한정된 제한적 라이선스를 제시하고 구독료를 언급하지만, 저장소는 AGPL-3.0이고 README는 유료 요금제가 없다고 말합니다. 어느 쪽이 적용되는지는 출처로 알 수 없습니다.**",
    quickAnswerTop: {
      ko: {
        question: "Nurby에는 어떤 라이선스가 적용되나요?",
        answer: "출처끼리 어긋나며 PromptQuorum은 어느 쪽이 우선하는지 말할 수 없습니다. 저장소는 AGPL-3.0이고 README는 유료 요금제가 없다고 말합니다. 2026년 9월 17일에 마지막으로 갱신된 사이트 약관은 개인의 비상업적 사용에 한해 취소 가능한 제한적 라이선스를 부여하고 소프트웨어의 복사, 수정, 배포를 금지합니다. 어느 쪽이든 의존하기 전에 개발자에게 문의하세요.",
        bullets: [
          "README에 따르면 Docker, 소규모 구성 기준 약 4GB의 여유 RAM, 5~20분의 첫 빌드가 필요합니다.",
          "비전 모델은 선택 사항입니다. Ollama로 로컬 실행하거나 카메라별로 OpenAI, Anthropic, Gemini를 쓰며, 없어도 감지와 인식은 동작합니다.",
          "얼굴과 번호판은 인식되어 저장되며, 약관은 감시·개인정보 관련 법규 준수를 사용자에게 지웁니다.",
          "개인정보 처리방침, 약관, 저장소 어디에도 회사, 주소, 국가가 나와 있지 않습니다.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer",
      },
      {
        label: "Nurby 설치 전에",
        anchor: "before-you-install",
      },
      {
        label: "Nurby란 무엇인가",
        anchor: "what-is-nurby",
      },
      {
        label: "입수 방법",
        anchor: "get-it",
      },
      {
        label: "요구 사항",
        anchor: "requirements",
      },
      {
        label: "자료로 확인된 기능",
        anchor: "key-features",
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy",
      },
      {
        label: "이런 분께 적합",
        anchor: "who-should-use",
      },
      {
        label: "확인하지 못한 내용",
        anchor: "who-should-not-use",
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
      },
      {
        label: "총평",
        anchor: "verdict",
      },
      {
        label: "출처",
        anchor: "sources",
      },
      {
        label: "관련 글",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Nurby는 얼굴과 번호판을 인식하고 선택적으로 로컬 또는 클라우드 비전 모델을 쓸 수 있는 무료 셀프 호스팅 카메라 레코더이며, 사이트 약관이 AGPL 라이선스와 다릅니다.",
          },
          {
            type: "plain-terms",
            text: "내 컴퓨터에서 Nurby를 Docker로 실행하고 IP 카메라를 연결하면, 녹화하고 사람과 차량을 인식하며 영상에 대한 질문에 답합니다. 비전 모델은 선택 사항입니다.",
          },
        ],
        items: [
          "유지 관리: GitHub 릴리스와 태그가 없고 VERSION 파일은 0.1.0입니다. 메인 브랜치의 최신 코드 변경은 2026년 12월 15일이라 방치 프로젝트 경고는 붙지 않습니다.",
          "라이선스 충돌: 저장소는 AGPL-3.0이지만 사이트 약관은 개인 비상업적 사용으로 한정하며 복사와 수정을 금지합니다.",
          "설치: Docker, 소규모 구성 기준 약 4GB의 여유 RAM, 5~20분의 첫 빌드. GPU는 선택 사항입니다.",
          "모델: Ollama 기반 로컬 비전 모델 또는 카메라별 클라우드 제공업체. 사이트에 따르면 2000억 매개변수 로컬 모델에는 본격적인 하드웨어가 필요합니다.",
          "개발자: 개인정보 처리방침, 약관, 저장소 어디에도 회사, 주소, 국가가 나와 있지 않습니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 Nurby의 사이트, 개인정보 처리방침, 약관, GitHub 저장소를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 Nurby를 설치, 실행, 측정하지 않았으므로 인식 정확도, 속도, 라이선스 상황은 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Nurby 설치 전에",
        content: "**Nurby의 사이트 약관과 저장소 라이선스는 서로 다르게 말하며, 얼굴과 번호판을 저장합니다. 카메라를 연결하기 전에 라이선스 문제와 법적 의무부터 정리하세요.**",
        items: [
          "제목이 말하지 않는 것: 사이트 [약관](https://nurby.ai/terms)은 개인의 비상업적 사용에 한정된 비독점·양도 불가·취소 가능한 제한적 라이선스를 부여하고, 소프트웨어의 수정, 복사, 배포를 금지하며, 구독료를 언급합니다. 반면 저장소 [라이선스](https://github.com/eshpelin/nurby/blob/main/LICENSE)는 AGPL-3.0이고 [README](https://github.com/eshpelin/nurby#faq)는 유료 요금제가 없다고 말합니다. 어느 쪽이 우선하는지는 알 수 없으니 개발자에게 문의하세요.",
          "알려진 한계: GitHub 릴리스가 없고(VERSION 파일은 0.1.0), Docker 첫 빌드에 5~20분이 걸립니다. Mac에서는 Docker가 Apple 그래픽 칩을 쓸 수 없어 포함된 Ollama가 CPU에서 돌아가며, README에 따르면 비전 모델이 프레임당 수십 초 걸릴 수 있습니다.",
          "주의: 얼굴, 번호판, 사람이 인식되어 데이터베이스에 저장되고, 약관은 감시·개인정보 관련 법규 준수와 동의 확보를 사용자에게 지웁니다. README는 Ollama를 네이티브로 실행하고 모든 네트워크 인터페이스에 바인딩하라고 제안하며, 설치 페이지는 bash로 파이프하는 스크립트를 안내합니다(먼저 읽어 보세요).",
          "대안: [Frigate](/ko/power-local-llm/frigate-review), [Scrypted](/ko/power-local-llm/scrypted-review), [Viseron](/ko/power-local-llm/viseron-review), [LLM Vision](/ko/power-local-llm/llm-vision-review).",
          "이 페이지가 더하는 것: 약관과 라이선스의 불일치, 로컬 비전 모델의 하드웨어 현실을 한곳에 정리했습니다.",
        ],
        note: "2026년 12월 25일에 확인했습니다. PromptQuorum은 Nurby를 설치하거나 테스트하지 않았으며 법률 자문을 제공하지 않습니다.",
      },
      overview: {
        id: "what-is-nurby",
        title: "Nurby란 무엇인가",
        content: [
          "**Nurby는 셀프 호스팅 네트워크 비디오 레코더입니다. RTSP와 ONVIF 카메라를 받아 사물을 감지하고, 얼굴과 번호판을 인식하며, 영상에 대해 자연어로 질문할 수 있게 해 줍니다.** README에 따르면 알림, 웹훅 호출, 경보를 실행하는 규칙, MQTT를 통한 Home Assistant 연동, REST API와 MCP 서버도 제공합니다. [nurby.ai](https://nurby.ai)에서 공개되며 코드는 [eshpelin/nurby](https://github.com/eshpelin/nurby)에 있습니다.",
          "README는 감지, 녹화, 얼굴·번호판 인식, 규칙이 비전 모델 없이 CPU에서 동작하며, Ollama 로컬 또는 OpenAI, Anthropic, Gemini의 비전 모델은 장면 설명, 자연어 답변, 요약만 더한다고 설명합니다. 어린이집과 요양 시설용 Guardian 기능도 소개하는데, 보호자에게 피보호자 한 명을 보여 주고 다른 얼굴은 흐리게 처리합니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**Nurby는 Docker로 실행합니다. 설치 프로그램도 GitHub 릴리스도 없고, 설치 스크립트와 수동 단계가 있는 저장소만 있습니다.**",
        ],
        columns: ["옵션", "입수 방법"],
        rows: [
          {
            "옵션": "설치 스크립트",
            "입수 방법": "README의 curl 명령으로 install.sh를 bash에 파이프합니다. git, curl, unzip, Docker를 확인하고 약 430MB의 모델을 받아 스택을 빌드해 시작하며, NURBY_DRY_RUN=1로 실행 내용을 미리 볼 수 있습니다",
          },
          {
            "옵션": "수동",
            "입수 방법": "git clone, cp .env.example .env, bash scripts/fetch-models.sh, 이어서 docker compose up --build",
          },
          {
            "옵션": "모바일 앱",
            "입수 방법": "README는 Flutter 컴패니언 앱을 소개하며, 스크린샷은 디자인 방향을 보여 줄 뿐 실제 레이아웃은 아니라고 밝힙니다",
          },
          {
            "옵션": "가격",
            "입수 방법": "README에 따르면 무료이며, 사이트 약관은 구독료를 언급합니다",
          },
          {
            "옵션": "웹사이트",
            "입수 방법": "[nurby.ai](https://nurby.ai)",
          },
          {
            "옵션": "약관과 개인정보",
            "입수 방법": "[nurby.ai/terms](https://nurby.ai/terms)와 [nurby.ai/privacy](https://nurby.ai/privacy), 모두 2026년 9월 17일 갱신",
          },
          {
            "옵션": "소스 코드",
            "입수 방법": "[github.com/eshpelin/nurby](https://github.com/eshpelin/nurby) (LICENSE 파일은 AGPL-3.0)",
          },
        ],
        note: "확인한 버전: 릴리스나 태그가 없어 VERSION 파일의 0.1.0. 메인 브랜치의 최신 코드 변경은 2026년 12월 15일입니다. 명령어는 2026년 12월 25일 README에 적힌 그대로입니다.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**Nurby에는 Docker와 소규모 구성 기준 약 4GB의 여유 RAM이 필요합니다. 그래픽 카드는 선택이지만 로컬 비전 모델에는 훨씬 많은 자원이 듭니다.**",
        ],
        columns: ["항목", "자료의 설명"],
        rows: [
          {
            "항목": "소프트웨어",
            "자료의 설명": "Docker와 Docker Compose, 전체 스택을 실행하는 지원 방식",
          },
          {
            "항목": "메모리",
            "자료의 설명": "소규모 구성 기준 약 4GB의 여유 RAM, 큰 로컬 비전 모델은 더 필요",
          },
          {
            "항목": "그래픽 카드",
            "자료의 설명": "선택. 인식 파이프라인은 CPU 실행에 맞춰 조정됨",
          },
          {
            "항목": "비전 모델",
            "자료의 설명": "선택. Ollama 로컬 또는 OpenAI, Anthropic, Gemini. 기능 페이지에 따르면 2000억 매개변수 로컬 모델에는 본격적인 하드웨어 필요",
          },
          {
            "항목": "Mac",
            "자료의 설명": "Docker Desktop은 Apple GPU에 접근하지 못해 포함된 Ollama가 CPU에서 실행됨. README는 네이티브 Ollama를 권장",
          },
          {
            "항목": "카메라",
            "자료의 설명": "RTSP, ONVIF, HTTP MJPEG 또는 스냅샷, HLS, USB, 파일, 웹캠",
          },
          {
            "항목": "첫 빌드",
            "자료의 설명": "README 기준 5~20분",
          },
        ],
        note: "출처에는 인식 정확도나 프레임 속도 수치가 없습니다. 디스크 필요량은 카메라, 보관 기간, 모델에 따라 달라지며 확인하지 않았습니다.",
      },
      features: {
        id: "key-features",
        title: "자료로 확인된 기능",
        content: ["**아래 항목은 모두 Nurby 사이트 또는 README에서 가져온 것이며, 테스트하지 않았습니다.**"],
        items: [
          "**인식.** YOLO 모델 카탈로그를 이용한 사물 감지, 모르는 얼굴을 사람별로 묶는 얼굴 인식, 신체 재식별, 번호판 읽기, 아기 울음이나 유리 깨지는 소리 같은 오디오 이벤트.",
          "**Ask Nurby.** 어젯밤 반려동물이 어디 있었는지 같은 영상 질문에 자연어로 묻고, 비전 모델이 설정되어 있으면 출처가 달린 결과로 답합니다.",
          "**규칙.** 이메일, 웹훅, 사이렌, 실행 전 두 번째 AI 확인 같은 동작을 가진 트리거와 조건.",
          "**Home Assistant와 API.** Home Assistant 자동 검색을 지원하는 MQTT, 문서화된 REST API, 서명된 웹훅, MCP 서버.",
          "**개인정보 보호 기능.** 사람별 흐림 처리와 노출 흐림 처리, 프라이버시 구역, 역할 기반 카메라 접근.",
          "**Guardian.** 한 사람을 따라가며 나머지를 흐리게 하는 시설 보기. README에 따르면 감지 결과가 승인된 인수 항목과 일치할 수는 있지만 인계를 확인하지는 않습니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개인정보 처리방침에 따르면 Nurby는 영상을 로컬에서 처리하며 개발자의 서버로 영상을 업로드하지 않습니다. 계정을 만들면 이메일 주소를 수집하고, 익명화된 사용 데이터를 수집할 수 있습니다.** README는 로컬 모델을 쓰면 네트워크 밖으로 나가는 것이 없고, 클라우드 비전 모델(OpenAI, Anthropic, Gemini)은 선택 사항이며 카메라별로 고를 수 있다고 말합니다. 클라우드 제공업체가 무엇을 받는지는 확인한 출처에 나와 있지 않으니 켜기 전에 확인하세요.",
          "얼굴, 번호판, 사람은 인식되어 저장됩니다. 약관은 적용되는 개인정보·감시 관련 법규를 지키고 사람을 감시할 때 적절한 동의를 얻을 책임이 사용자에게 있다고 말합니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 진술이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 소스 코드를 검사하지 않았습니다. 약관은 계정을 언급하는데 README는 계정이 필수가 아닌 첫 실행 마법사를 설명하며, 둘을 맞출 수 없었습니다. 이는 법률 자문이 아닙니다.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합",
        items: [
          "**이미 Docker를 쓰는 셀프 호스팅 사용자**로, 인식과 자연어 검색을 갖춘 카메라 레코더를 원하는 사람.",
          "**개발자와 라이선스를 먼저 확인할 독자**. 개인 시험 이상으로 의존하기 전에.",
          "**카메라에 찍히는 사람에 대한 감시와 동의 규칙을 지킬 수 있는 사람.**",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "확인하지 못한 내용",
        items: [
          "**어떤 라이선스가 적용되는지.** 사이트 약관과 AGPL-3.0이 다르며 PromptQuorum은 어느 쪽이 우선하는지 말할 수 없습니다.",
          "**인식 정확도와 속도.** PromptQuorum은 카메라나 모델을 실행하지 않았고 출처에도 수치가 없습니다.",
          "**일반 하드웨어에서의 로컬 비전 모델.** 사이트는 2000억 매개변수 모델에 본격적인 하드웨어가 필요하다고 하고, README는 Mac의 Docker에서 프레임당 수십 초 걸릴 수 있다고 합니다.",
          "**네트워크와 개인정보 관련 진술.** 소스 코드나 네트워크 트래픽과 대조하지 않았습니다.",
          "**개발자 정보.** 회사, 주소, 국가가 나와 있지 않습니다.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: ["앱", "플랫폼", "가격 / 라이선스", "주요 차이"],
        rows: [
          {
            "앱": "[Frigate](/ko/power-local-llm/frigate-review)",
            "플랫폼": "Linux, Mac",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "IP 카메라용 로컬 사물 감지를 갖춘 셀프 호스팅 NVR. 로컬 LLM의 이벤트 설명은 선택",
          },
          {
            "앱": "[Scrypted](/ko/power-local-llm/scrypted-review)",
            "플랫폼": "Mac, Windows, Linux, iOS, Android, 웹, 셀프 호스팅",
            "가격 / 라이선스": "코어 무료, NVR 플러그인 유료",
            "주요 차이": "HomeKit, Google Home, Home Assistant로 스트리밍하는 카메라 플랫폼. 로컬 LLM 요약은 선택",
          },
          {
            "앱": "[Viseron](/ko/power-local-llm/viseron-review)",
            "플랫폼": "Linux, 셀프 호스팅, Raspberry Pi",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 사물·얼굴·번호판 감지를 갖추고 Docker로 실행하는 셀프 호스팅 카메라 레코더",
          },
          {
            "앱": "[LLM Vision](/ko/power-local-llm/llm-vision-review)",
            "플랫폼": "셀프 호스팅(Home Assistant)",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "로컬 또는 클라우드 비전 모델로 카메라 이미지를 분석하는 Home Assistant 연동",
          },
        ],
        note: "선택하기 전에 각 앱 페이지에서 최신 가격, 라이선스, 플랫폼을 비교하세요. 어느 것도 Nurby와 비교 테스트하지 않았습니다.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Nurby는 무료이고 오픈 소스인가요?",
            a: "저장소는 AGPL-3.0이고 README는 유료 요금제가 없다고 말합니다. 사이트 약관은 구독료를 언급하며 개인의 비상업적 사용에 한정된 제한적 라이선스만 부여합니다. 어느 쪽이 적용되는지 PromptQuorum은 말할 수 없으니 개발자에게 문의하세요.",
          },
          {
            q: "Nurby에는 그래픽 카드나 비전 모델이 필요한가요?",
            a: "아니요. README에 따르면 감지, 인식, 녹화, 규칙은 비전 모델 없이 CPU에서 동작하며, 비전 모델은 장면 설명, 답변, 요약만 더합니다.",
          },
          {
            q: "내 영상이 네트워크 밖으로 나가나요?",
            a: "개인정보 처리방침에 따르면 개발자의 서버로 영상이 업로드되지 않습니다. README는 클라우드 비전 모델이 선택 사항이며 카메라별로 고를 수 있다고 말하지만, 클라우드 제공업체가 무엇을 받는지는 확인한 출처에 나와 있지 않으니 켜기 전에 확인하세요.",
          },
          {
            q: "Mac에서 Nurby를 쓸 수 있나요?",
            a: "네, Docker로 가능하지만 Docker Desktop은 Apple GPU를 쓸 수 없어 포함된 Ollama가 CPU에서 실행됩니다. README는 Ollama를 네이티브로 실행하라고 권합니다.",
          },
          {
            q: "Nurby는 누가 만들고 문제는 어디에 알리나요?",
            a: "개인정보 처리방침, 약관, 저장소 어디에도 회사가 나와 있지 않습니다. 버그와 아이디어는 [GitHub 이슈 트래커](https://github.com/eshpelin/nurby/issues)로 보내세요.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Nurby는 인식, 규칙, 자연어 검색에 로컬 또는 클라우드 비전 모델의 선택지를 결합한 무료 셀프 호스팅 카메라 레코더이며, README는 하드웨어 요구 사항에 솔직합니다. 반면 사이트 약관과 AGPL-3.0 라이선스가 어긋나고, 릴리스도 이름이 밝혀진 개발자도 없으며, 얼굴과 번호판이 저장되어 법적 의무가 사용자에게 돌아오고, 로컬 비전 모델에는 강력한 하드웨어가 필요하며, PromptQuorum은 인식이나 개인정보에 대한 어떤 주장도 테스트하지 않았습니다. 개발자와 먼저 라이선스를 확인할 셀프 호스팅 사용자에게 맞고, 지금 명확한 라이선스 조건이 필요하다면 위의 대안을 살펴보세요.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Nurby 웹사이트](https://nurby.ai) — 기능, 2026년 12월 25일 확인.",
          "[Nurby 약관](https://nurby.ai/terms) — 라이선스, 제한, 결제, 사용자 의무, 2026년 9월 17일 갱신.",
          "[Nurby 개인정보 처리방침](https://nurby.ai/privacy) — 로컬 처리, 계정, 분석, 2026년 9월 17일 갱신.",
          "[Nurby README](https://github.com/eshpelin/nurby) — 요구 사항, 설치, 개인정보와 라이선스 진술, 2026년 12월 25일 확인.",
          "[라이선스 파일](https://github.com/eshpelin/nurby/blob/main/LICENSE) — AGPL-3.0, 2026년 12월 25일 확인.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Frigate 리뷰](/ko/power-local-llm/frigate-review) — 로컬 사물 감지를 갖춘 셀프 호스팅 NVR.",
          "[Scrypted 리뷰](/ko/power-local-llm/scrypted-review) — HomeKit, Google Home, Home Assistant용 카메라 플랫폼.",
          "[Viseron 리뷰](/ko/power-local-llm/viseron-review) — 로컬 감지를 갖춘 셀프 호스팅 레코더.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.",
        ],
      },
    },
  },
}
