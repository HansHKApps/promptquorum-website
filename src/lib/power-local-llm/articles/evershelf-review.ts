// EverShelf Review: Self-Hosted Pantry Manager with Optional AI
// Slug: evershelf-review
// Companion to: home-assistant-assist-review, immich-review
// Sources (all read 2026-12-19, no hands-on testing): evershelf.site, the GitHub API, README, CHANGELOG, Wiki pages (docs/wiki), .env.example,
// SECURITY.md, LICENSE, the kiosk build file and parts of the source (api/, assets/js/app.js) of dadaloop82/EverShelf; ollama.com library pages for
// llama3.2 / llama3.2-vision. Latest release v2.3.5 (2026-12-16), last push 2026-12-16, kiosk 1.7.39 => no stale warning.
// EverShelf is NOT an LLM app: a PHP + SQLite pantry manager whose AI (Gemini | OpenAI | llama = OpenAI-compatible server) is optional.
// The request came from the site owner (link from localhosted.com), not from the maker: no maker comment exists.
// Not verified: AI quality with any provider or local model; network traffic; SECURITY.md still lists 1.7.x as supported.
// Prices of Gemini/OpenAI API use are not stated by the project and are not quoted.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-01',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-05-01',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/evershelf-review-hero-en.webp',
    title: 'EverShelf Review: Self-Hosted Pantry Manager with Optional AI',
    seoTitle: 'EverShelf Review: Self-Hosted Pantry Manager, Optional AI',
    intro:
      'EverShelf is a free, open-source pantry manager you host yourself, with barcode scanning, expiry tracking and shopping lists; its AI features are optional and run through Gemini, OpenAI or your own Llama server. It is not a chat or LLM app. This review reflects its website, GitHub repository, wiki, configuration files and parts of its source code as checked on 19 December 2026.',
    metaDescription:
      'EverShelf review: a free, MIT-licensed pantry manager you host yourself, with barcode scanning, expiry alerts and optional AI via Gemini, OpenAI or Llama.',
    twitterDescription:
      'EverShelf review: a self-hosted, MIT-licensed pantry and expiry tracker whose AI is optional. Docker setup, requirements, outbound requests and what we could not verify.',
    audience:
      'Self-hosters and households who want to run their own pantry tracker, and who need to know the setup effort, which AI runs where and what the sources do not confirm.',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'EverShelf review',
    targetKeywords: [
      'evershelf review',
      'self-hosted pantry manager',
      'pantry inventory app docker',
      'self-hosted expiry date tracker',
      'grocy alternative',
      'pantry app home assistant',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**EverShelf 2.3.5 (16 December 2026) is a free, MIT-licensed pantry manager you host yourself; AI is optional. With a local Llama server, photo features need a vision model: the default, llama3.2, is text-only.** This rests on the project\'s files and code, not a test.',
    quickAnswerTop: {
      en: {
        question: 'Does EverShelf keep your pantry data and its AI on your own server?',
        answer:
          'Your inventory does, according to the project: it sits in a SQLite database on your server. The AI is separate: with Gemini or OpenAI, requests go to those companies. Only the Llama option points at a server you run, and then photo features need a vision-capable model. PromptQuorum has not inspected traffic.',
        bullets: [
          'Free and open source (MIT); the site calls it free forever and lists no premium tier.',
          'Server via Docker Compose; the app opens in any browser and can be added to the home screen (the wiki calls for HTTPS to use a phone camera).',
          'An optional Android kiosk app turns a wall-mounted tablet into a kitchen display.',
          'A REST API, an MCP server for AI agents and a Home Assistant integration are linked from the repository.',
          'Not a general LLM app: the AI recognises products, reads expiry dates, plans meals and suggests recipes.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is the EverShelf App?', anchor: 'what-is-evershelf' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Key Features', anchor: 'key-features' },
      { label: 'AI Features and Where They Run', anchor: 'ai-features' },
      { label: 'Data Flow and Privacy', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'EverShelf is an open-source, self-hosted pantry manager that tracks stock, expiry dates and shopping lists, with optional AI helpers for recognising products and writing recipes.',
          },
          {
            type: 'plain-terms',
            text: 'You run EverShelf on a home server, scan products with a phone camera, and it tells you what is running out or about to expire and what to buy.',
          },
        ],
        items: [
          'Maintenance: version 2.3.5 was released on 16 December 2026, the same day as the last repository change, so no stale-project warning applies; the project started in March 2026.',
          'Operator: the MIT licence names Stimpfl Daniel as author; the code is on GitHub and has a few outside contributors.',
          'Setup: Docker Compose from the README plus a hand-edited .env file; AI needs a provider key or a Llama server address.',
          'Cost: free; the project asks for optional donations and lists no premium tier.',
          'Local AI catch: the default Llama model in the example file, llama3.2, is text-only, so photo features need a vision model.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the project\'s website, README, wiki, example configuration, parts of the source code and GitHub activity, checked on 19 December 2026. PromptQuorum has not installed EverShelf, so scanning accuracy, AI quality and speed are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-evershelf',
        title: 'What Is the EverShelf Self-Hosted Pantry Management App?',
        content: [
          '**EverShelf is a self-hosted web application for tracking what is in your pantry, when it expires and what to buy next.** The README calls it a "self-hosted pantry manager — inventory, barcode scan, AI recipes, less waste"; it is written in PHP with an SQLite database and a single-page front end, and the code is open source under the MIT licence.',
          'The MIT licence names one author, Stimpfl Daniel (GitHub: dadaloop82), and a few others have contributed code. Version 2.0.0 (12 November 2026) rebuilt the settings and added an idle-screen dashboard, a medicine cabinet and stocktaking. The project website says an unrelated iOS App Store app by Joshumi uses the same name and is not affiliated.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Get It',
        content: [
          '**EverShelf is a server you install yourself; the documented route is Docker Compose, and phones and tablets reach it through a browser or the Android kiosk app.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          { 'Option': 'Server (Docker Compose)', 'How to get it': '[README quick start](https://github.com/dadaloop82/EverShelf#-quick-start): clone the repository, copy .env.example to .env, run docker compose up -d' },
          { 'Option': 'Browser and phone', 'How to get it': 'Open the server address in a browser (port 8080 in the supplied compose file); on a phone, add it to the home screen' },
          { 'Option': 'Android kiosk tablet', 'How to get it': '[evershelf-kiosk.apk](https://github.com/dadaloop82/EverShelf/releases/download/kiosk-latest/evershelf-kiosk.apk) (version 1.7.39, Android 7.0 or later)' },
          { 'Option': 'Unraid', 'How to get it': '[Community Applications template and guide](https://github.com/dadaloop82/EverShelf/blob/main/docs/wiki/Unraid.md)' },
          { 'Option': 'Website', 'How to get it': '[evershelf.site](https://evershelf.site)' },
          { 'Option': 'Privacy statement', 'How to get it': '[evershelf.site, Privacy section](https://evershelf.site/#privacy): a short statement on the home page; no separate policy document was found' },
          { 'Option': 'Source code', 'How to get it': '[github.com/dadaloop82/EverShelf](https://github.com/dadaloop82/EverShelf)' },
          { 'Option': 'Demo', 'How to get it': '[evershelf.site/demo](https://evershelf.site/demo): sample data, reset daily; AI generation is switched off in demo mode' },
        ],
        note: 'Version reviewed: 2.3.5, published on 16 December 2026 per the GitHub release, the same day as the repository\'s last change. Installing needs a terminal, Docker and a hand-edited .env file, so this is a developer-style setup rather than a double-click install. The Android kiosk APK has its own release line (1.7.39).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The wiki gives 256 MB of RAM as the minimum and 512 MB or more with AI features; that is for the EverShelf server, not for running a language model.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          { 'Item': 'Server', 'What the sources say': 'Docker with Compose, or PHP with a writable data/ folder; the wiki says 8.2+ in one place and 8.0+ in another' },
          { 'Item': 'Storage', 'What the sources say': 'SQLite database in the data volume; the built-in backup is stored in that same volume, so copy it elsewhere' },
          { 'Item': 'Memory and CPU', 'What the sources say': 'Wiki: 256 MB minimum, 512 MB+ with AI features; no CPU figure' },
          { 'Item': 'Camera', 'What the sources say': 'Browser camera (QuaggaJS, per the wiki); on phones the wiki calls for HTTPS' },
          { 'Item': 'Kiosk', 'What the sources say': 'Android 7.0 (API 24) or later; optional Bluetooth kitchen scale support' },
          { 'Item': 'AI', 'What the sources say': 'A Gemini or OpenAI key, or an OpenAI-compatible server such as Ollama; photos need a vision model' },
          { 'Item': 'Network', 'What the sources say': 'Trusted home network; for internet access, your own authentication layer (SECURITY.md)' },
        ],
        note: 'These items come from the README, wiki and SECURITY.md; PromptQuorum did not measure resource use. A local model needs far more memory than the EverShelf server itself.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**These steps follow the project\'s README; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Fetch the code and the config template',
            whyItMatters: 'Run git clone for the repository, then copy .env.example to .env in the project folder.',
          },
          {
            title: 'Choose the AI setting',
            whyItMatters: 'In .env, set AI_ENABLED=false to run without AI, or set AI_PROVIDER to gemini, openai or llama and add the matching key or base URL.',
          },
          {
            title: 'Start the container',
            whyItMatters: 'Run docker compose up -d and open http://localhost:8080 (set up HTTPS to scan from a phone); to update later, run docker compose pull, then docker compose up -d.',
          },
          {
            title: 'Pair your devices',
            whyItMatters: 'By default the first start creates an access token; new devices pair with a one-time code, valid for 30 minutes, shown under Settings, System, Security on a paired device or in the server log.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Key Features',
        content: [
          '**Every item below comes from the project\'s README or wiki; none has been tested by PromptQuorum.**',
        ],
        items: [
          '**Inventory.** Barcode scanning, storage locations, expiry dates, opened packs, favourites and CSV import and export.',
          '**Shopping.** A smart shopping list with anti-waste quantities, recipes that add missing items after deducting what you have, and optional Bring! sync.',
          '**Cooking.** Step-by-step recipes with spoken instructions, timers and zero-waste tips; since 2.3.0 a seven-day lunch and dinner planner with household profiles for allergies, diets and dislikes.',
          '**Alerts and calendar.** Expiry notifications through ntfy, a JSON webhook or Home Assistant, plus an ICS feed for Google or Apple Calendar.',
          '**Integrations.** A REST API, an MCP server, a Home Assistant integration in a separate repository, a Telegram bot, a Health Bridge with Fuel Mode, and the Android kiosk with a Bluetooth scale gateway.',
          '**Cabinet and stocktake.** Version 2 adds an optional medicine cabinet, stocktaking, lists and a monthly report that prints to PDF.',
        ],
        note: 'The README is in English and quotes some interface text in Italian.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'AI Features and Where They Run',
        content: [
          '**One AI provider is active at a time, chosen in .env: Gemini, OpenAI, or "llama", an OpenAI-compatible endpoint you run yourself; AI can also be switched off.**',
        ],
        items: [
          '**Product recognition.** AI identifies a product from a camera photo and can be asked about barcodes that other lookups miss (the example file mentions a Gemini key for this).',
          '**Expiry dates.** A barcode does not carry the date. EverShelf first reads a photo of the label with local Tesseract OCR and asks the AI provider only if that finds no date.',
          '**Recipes, planning and chat.** AI writes recipes and weekly plans from the pantry and offers a chat; the project says chat recipes are checked against live stock. Recipes can also come from a connected Mealie instance.',
          '**Providers.** Gemini is the default; OpenAI has a changeable base URL and model; the Llama option covers Ollama, llama.cpp or vLLM. Per the source code, photos go to the Llama server too, so it needs a vision model: Ollama lists [llama3.2](https://ollama.com/library/llama3.2), the default, as text-only and [llama3.2-vision](https://ollama.com/library/llama3.2-vision) as text and image.',
          '**Cost controls.** The example file sets a daily cap of 40 Gemini classification calls and can estimate token costs.',
        ],
        note: 'These points come from the project\'s files and source code. PromptQuorum did not run EverShelf or any local model with it.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The site states that inventory and history stay on your device or home server, that AI is optional and that there is no telemetry.** The architecture notes describe a SQLite database in the data folder, and the security policy assumes a trusted home network.',
          'Outside requests named in the sources: the AI provider you pick (Gemini or OpenAI, unless you use the Llama option), Open Food Facts for barcodes, Open Prices for price estimates, a weather service, and optional services such as Bring!, ntfy, Telegram, Google Drive backup and a PayPal donation link. Per the code, a browser may also download a small category model from Hugging Face when the files are not bundled. Error reports go to a local, redacted log, and sending them to GitHub is an opt-in. The project says no advertising is shown; its donation dialog offers to donate or decide later.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s declarations plus a reading of parts of its code, not audit results. PromptQuorum has not inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Self-hosters with a Docker server or NAS** who want a private pantry and expiry tracker.',
          '**Households that cook from the pantry** and want a shared shopping list, expiry alerts and recipes built from what is on hand.',
          '**Home Assistant users** who want expiry and shopping data in their smart home or in an MCP-connected agent.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**AI quality.** Product recognition, expiry reading and recipe quality were not tested, with any provider or local model.',
          '**Maturity.** The project began in March 2026, has one main author and made a large 2.0 change in November 2026; PromptQuorum did not assess its stability or security.',
          '**Security documentation.** SECURITY.md still lists 1.7.x as the supported line, although the current release is 2.3.5.',
          '**Data claims.** "No telemetry" and "data stays at home" are the project\'s statements; traffic was not inspected.',
          '**Hardware needs.** The wiki\'s RAM figures were not measured, and speed on a small device such as a Raspberry Pi was not checked.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        content: [
          'The directory has one other review in the same smart-home layer: a voice assistant inside Home Assistant, the platform EverShelf offers an integration for. The project\'s own site compares EverShelf with [Grocy](https://grocy.info), [Mealie](https://mealie.io) and [KitchenOwl](https://kitchenowl.org); those pantry and recipe managers are not in the directory, and PromptQuorum did not verify that comparison.',
        ],
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[Home Assistant Assist](/power-local-llm/home-assistant-assist-review)', 'Platforms': 'Home Assistant, web, iOS, Android', 'Price / license': 'Free / Apache-2.0', 'Key difference': 'Voice control for a smart home, not a pantry tracker' },
        ],
        note: 'Confirm each app\'s current price, license and platforms on its own page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is EverShelf a local LLM?',
            a: 'No. It is a pantry manager written in PHP; its AI is delegated to Gemini, OpenAI or a Llama server you run, and the site says the pantry features work without AI.',
          },
          {
            q: 'How do I back up my data?',
            a: 'Settings has a backup button and a daily backup runs, but the wiki says the built-in backup stays inside the data volume, so copy it off yourself.',
          },
          {
            q: 'Does it work with Home Assistant or AI agents?',
            a: 'The repository links a Home Assistant integration (ha-evershelf) and an MCP server for agents; PromptQuorum tested neither.',
          },
          {
            q: 'Does it work on a phone or tablet?',
            a: 'It opens in a browser and can be added to the home screen (the camera needs HTTPS), and the Android kiosk app is meant for wall-mounted tablets. The site and README link no App Store or Google Play listing.',
          },
          {
            q: 'Which languages does the interface support?',
            a: 'The README lists Italian, English, German, French, Spanish and Chinese, and a link such as ?lang=de opens that language; contributors add one by translating translations/en.json.',
          },
          {
            q: 'Which local model can EverShelf use for photos?',
            a: 'One that accepts images. The example file defaults to llama3.2, which Ollama lists as text-only; set LLAMA_MODEL to a vision model such as llama3.2-vision (11B, about 7.8 GB on Ollama) and check that your machine can run it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'EverShelf is a free, actively updated way to track a pantry, expiry dates and shopping on a server you control, with optional AI. Against that, setup needs Docker and a hand-edited .env file, the AI is Gemini unless you change it, local photo features need a vision model, the project is under a year old and PromptQuorum has tested neither the AI nor the privacy claims. It suits households that already self-host; anyone who wants a double-click app or a language-model assistant should look elsewhere.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[EverShelf website](https://evershelf.site): features, FAQ and privacy statement, checked 19 December 2026.',
          '[EverShelf on GitHub](https://github.com/dadaloop82/EverShelf): README, changelog, releases, example configuration, security policy and source code, checked 19 December 2026.',
          '[EverShelf wiki pages in the repository](https://github.com/dadaloop82/EverShelf/tree/main/docs/wiki): features, installation and AI providers, checked 19 December 2026.',
          '[EverShelf Android kiosk README](https://github.com/dadaloop82/EverShelf/blob/main/evershelf-kiosk/README.md): minimum Android level and download, checked 19 December 2026.',
          'Ollama library, [llama3.2](https://ollama.com/library/llama3.2) and [llama3.2-vision](https://ollama.com/library/llama3.2-vision): accepted input types, checked 19 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Home Assistant Assist Review](/power-local-llm/home-assistant-assist-review) — the voice assistant built into Home Assistant, which EverShelf offers an integration for.',
          '[Immich Review](/power-local-llm/immich-review) — another self-hosted household app whose AI runs on your own server.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'EverShelf Review: Self-Hosted Pantry Manager with Optional AI',
      description:
        'EverShelf review: a free, open-source pantry manager you host yourself, with barcode scanning, expiry tracking and optional AI via Gemini, OpenAI or a Llama server. Setup, privacy and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/evershelf-review',
      inLanguage: 'en',
      datePublished: '2026-11-01',
      dateModified: '2026-12-19',
      author: authorRef(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Self-hosters evaluating a private pantry and expiry tracker with optional AI' },
      about: [
        { '@type': 'Thing', name: 'EverShelf' },
        { '@type': 'Thing', name: 'Self-hosted pantry manager' },
        { '@type': 'Thing', name: 'Expiry tracking' },
        { '@type': 'Thing', name: 'Docker' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/evershelf-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'EverShelf Review', item: 'https://www.promptquorum.com/power-local-llm/evershelf-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-01',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-05-01',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/evershelf-review-hero-de.webp',
    title: 'EverShelf-Rezension: selbst gehosteter Vorratsmanager mit optionaler KI',
    seoTitle: 'EverShelf-Rezension: Vorratsmanager mit optionaler KI',
    intro:
      'EverShelf ist ein kostenloser Open-Source-Vorratsmanager zum Selbsthosten mit Barcode-Scan, Haltbarkeitsüberwachung und Einkaufslisten; die KI-Funktionen sind optional und laufen über Gemini, OpenAI oder Ihren eigenen Llama-Server. Es ist keine Chat- oder LLM-App. Dieser Testbericht stützt sich auf Website, GitHub-Repository, Wiki, Konfigurationsdateien und Teile des Quellcodes, Stand 19. Dezember 2026.',
    metaDescription:
      'EverShelf-Rezension: kostenloser Vorratsmanager (MIT) zum Selbsthosten mit Barcode-Scan, Ablaufwarnungen und optionaler KI über Gemini, OpenAI oder Llama.',
    twitterDescription:
      'EverShelf-Rezension: ein selbst gehosteter, MIT-lizenzierter Vorrats- und Ablauf-Tracker mit optionaler KI. Docker-Einrichtung, Anforderungen, ausgehende Anfragen und was wir nicht prüfen konnten.',
    audience:
      'Selbsthoster und Haushalte, die einen eigenen Vorratsmanager betreiben möchten und wissen müssen, wie aufwendig die Einrichtung ist, welche KI wo läuft und was die Quellen nicht bestätigen.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'EverShelf Rezension',
    targetKeywords: [
      'evershelf rezension',
      'vorratsmanager selbst hosten',
      'vorrats app docker',
      'ablaufdatum tracker selbst gehostet',
      'grocy alternative',
      'vorrats app home assistant',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**EverShelf 2.3.5 (16. Dezember 2026) ist ein kostenloser Vorratsmanager zum Selbsthosten unter MIT-Lizenz; KI ist optional. Mit lokalem Llama-Server brauchen die Fotofunktionen ein Vision-Modell: Die Vorgabe llama3.2 verarbeitet nur Text.** Grundlage sind Projektdateien und Code, kein Test.',
    quickAnswerTop: {
      de: {
        question: 'Bleiben Ihre Vorratsdaten und die KI bei EverShelf auf Ihrem eigenen Server?',
        answer:
          'Ihr Bestand ja, laut Projekt: Er liegt in einer SQLite-Datenbank auf Ihrem Server. Die KI ist davon getrennt: Bei Gemini oder OpenAI gehen Anfragen an diese Firmen. Nur die Llama-Option zeigt auf einen Server, den Sie selbst betreiben, und dann brauchen die Fotofunktionen ein bildfähiges Modell. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
        bullets: [
          'Kostenlos und quelloffen (MIT); die Website nennt es dauerhaft kostenlos und führt keine Premium-Stufe auf.',
          'Server per Docker Compose; die App läuft in jedem Browser und lässt sich zum Startbildschirm hinzufügen (für die Handykamera verlangt das Wiki HTTPS).',
          'Eine optionale Android-Kiosk-App macht ein Wandtablet zur Küchenanzeige.',
          'Eine REST-API, ein MCP-Server für KI-Agenten und eine Home-Assistant-Integration sind im Repository verlinkt.',
          'Keine allgemeine LLM-App: Die KI erkennt Produkte, liest Haltbarkeitsdaten, plant Mahlzeiten und schlägt Rezepte vor.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist EverShelf?', anchor: 'what-is-evershelf' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Wichtige Funktionen', anchor: 'key-features' },
      { label: 'KI-Funktionen und wo sie laufen', anchor: 'ai-features' },
      { label: 'Datenfluss und Datenschutz', anchor: 'privacy' },
      { label: 'Für wen sich die Software eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'EverShelf ist ein quelloffener, selbst gehosteter Vorratsmanager, der Bestand, Ablaufdaten und Einkaufslisten verwaltet und optionale KI-Helfer zum Erkennen von Produkten und für Rezepte bietet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben EverShelf auf einem Heimserver, scannen Produkte mit der Smartphone-Kamera, und die Software zeigt, was zur Neige geht oder bald abläuft und was Sie einkaufen sollten.',
          },
        ],
        items: [
          'Pflege: Version 2.3.5 erschien am 16. Dezember 2026, am selben Tag wie die letzte Änderung im Repository; eine Warnung wegen Stillstands gilt daher nicht. Das Projekt begann im März 2026.',
          'Betreiber: Die MIT-Lizenz nennt Stimpfl Daniel als Autor; der Code liegt auf GitHub und hat einige weitere Mitwirkende.',
          'Einrichtung: Docker Compose laut README plus eine von Hand bearbeitete .env-Datei; die KI braucht einen Anbieterschlüssel oder die Adresse eines Llama-Servers.',
          'Kosten: kostenlos; das Projekt bittet um freiwillige Spenden und nennt keine Premium-Stufe.',
          'Haken bei lokaler KI: Das voreingestellte Llama-Modell llama3.2 verarbeitet nur Text, Fotofunktionen brauchen also ein Vision-Modell.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dieser Testbericht stützt sich auf Website, README, Wiki, Beispielkonfiguration, Teile des Quellcodes und die GitHub-Aktivität, Stand 19. Dezember 2026. PromptQuorum hat EverShelf nicht installiert; Scan-Genauigkeit, KI-Qualität und Tempo sind daher nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-evershelf',
        title: 'Was ist EverShelf?',
        content: [
          '**EverShelf ist eine selbst gehostete Webanwendung, die festhält, was in Ihrem Vorrat liegt, wann es abläuft und was als Nächstes eingekauft werden sollte.** Die README nennt es einen „self-hosted pantry manager — inventory, barcode scan, AI recipes, less waste“; es ist in PHP mit SQLite-Datenbank und einer Single-Page-Oberfläche geschrieben, der Code ist unter der MIT-Lizenz quelloffen.',
          'Die MIT-Lizenz nennt einen Autor, Stimpfl Daniel (GitHub: dadaloop82); einige weitere Personen haben Code beigetragen. Version 2.0.0 (12. November 2026) hat die Einstellungen neu aufgebaut und ein Ruhebildschirm-Dashboard, eine Hausapotheke und die Inventur ergänzt. Laut Projektwebsite trägt eine unabhängige iOS-App von Joshumi im App Store denselben Namen, ohne Verbindung zum Projekt.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Bezugsquelle',
        content: [
          '**EverShelf ist ein Server, den Sie selbst installieren; der dokumentierte Weg ist Docker Compose, Smartphones und Tablets greifen per Browser oder über die Android-Kiosk-App darauf zu.**',
        ],
        columns: ['Option', 'Bezug'],
        rows: [
          { 'Option': 'Server (Docker Compose)', 'Bezug': '[Schnellstart in der README](https://github.com/dadaloop82/EverShelf#-quick-start): Repository klonen, .env.example nach .env kopieren, docker compose up -d ausführen' },
          { 'Option': 'Browser und Smartphone', 'Bezug': 'Serveradresse im Browser öffnen (Port 8080 in der mitgelieferten Compose-Datei); auf dem Smartphone zum Startbildschirm hinzufügen' },
          { 'Option': 'Android-Kiosk-Tablet', 'Bezug': '[evershelf-kiosk.apk](https://github.com/dadaloop82/EverShelf/releases/download/kiosk-latest/evershelf-kiosk.apk) (Version 1.7.39, Android 7.0 oder neuer)' },
          { 'Option': 'Unraid', 'Bezug': '[Community-Applications-Vorlage und Anleitung](https://github.com/dadaloop82/EverShelf/blob/main/docs/wiki/Unraid.md)' },
          { 'Option': 'Website', 'Bezug': '[evershelf.site](https://evershelf.site)' },
          { 'Option': 'Datenschutzhinweis', 'Bezug': '[evershelf.site, Abschnitt „Privacy“](https://evershelf.site/#privacy): kurze Erklärung auf der Startseite; ein eigenes Richtliniendokument wurde nicht gefunden' },
          { 'Option': 'Quellcode', 'Bezug': '[github.com/dadaloop82/EverShelf](https://github.com/dadaloop82/EverShelf)' },
          { 'Option': 'Demo', 'Bezug': '[evershelf.site/demo](https://evershelf.site/demo): Beispieldaten, täglich zurückgesetzt; KI-Generierung ist im Demomodus abgeschaltet' },
        ],
        note: 'Geprüfte Version: 2.3.5, laut GitHub-Release am 16. Dezember 2026 veröffentlicht, am selben Tag wie die letzte Änderung im Repository. Die Installation braucht Terminal, Docker und eine von Hand bearbeitete .env-Datei – also eine Entwickler-Einrichtung statt Doppelklick. Die Android-Kiosk-APK hat eine eigene Versionslinie (1.7.39).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Das Wiki nennt mindestens 256 MB RAM und ab 512 MB mit KI-Funktionen; das gilt für den EverShelf-Server, nicht für den Betrieb eines Sprachmodells.**',
        ],
        columns: ['Punkt', 'Angaben der Quellen'],
        rows: [
          { 'Punkt': 'Server', 'Angaben der Quellen': 'Docker mit Compose oder PHP mit beschreibbarem data/-Ordner; das Wiki nennt einmal 8.2+, einmal 8.0+' },
          { 'Punkt': 'Speicher', 'Angaben der Quellen': 'SQLite-Datenbank im Daten-Volume; die eingebaute Sicherung liegt im selben Volume, kopieren Sie sie also an einen anderen Ort' },
          { 'Punkt': 'Arbeitsspeicher und CPU', 'Angaben der Quellen': 'Wiki: mindestens 256 MB, 512 MB+ mit KI; keine CPU-Angabe' },
          { 'Punkt': 'Kamera', 'Angaben der Quellen': 'Browserkamera (QuaggaJS laut Wiki); am Handy verlangt das Wiki HTTPS' },
          { 'Punkt': 'Kiosk', 'Angaben der Quellen': 'Android 7.0 (API 24) oder neuer; optional Unterstützung für Bluetooth-Küchenwaagen' },
          { 'Punkt': 'KI', 'Angaben der Quellen': 'Gemini- oder OpenAI-Schlüssel oder OpenAI-kompatibler Server wie Ollama; Fotos brauchen ein Vision-Modell' },
          { 'Punkt': 'Netzwerk', 'Angaben der Quellen': 'Vertrauenswürdiges Heimnetz; für Internetzugriff eine eigene Authentifizierung (SECURITY.md)' },
        ],
        note: 'Die Angaben stammen aus README, Wiki und SECURITY.md; PromptQuorum hat den Ressourcenbedarf nicht gemessen. Ein lokales Modell braucht weit mehr Speicher als der EverShelf-Server selbst.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Diese Schritte folgen der README des Projekts; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Code und Konfigurationsvorlage holen',
            whyItMatters: 'Das Repository mit git clone laden und im Projektordner .env.example nach .env kopieren.',
          },
          {
            title: 'KI-Einstellung wählen',
            whyItMatters: 'In der .env AI_ENABLED=false setzen, um ohne KI zu arbeiten, oder AI_PROVIDER auf gemini, openai oder llama stellen und den passenden Schlüssel oder die Basis-URL eintragen.',
          },
          {
            title: 'Container starten',
            whyItMatters: 'Führen Sie docker compose up -d aus und öffnen Sie http://localhost:8080 (zum Scannen am Handy HTTPS einrichten); für Updates docker compose pull, danach docker compose up -d.',
          },
          {
            title: 'Geräte koppeln',
            whyItMatters: 'Standardmäßig erzeugt der erste Start ein Zugriffstoken; neue Geräte koppeln Sie mit einem 30 Minuten gültigen Einmalcode, zu finden unter Einstellungen, System, Sicherheit auf einem gekoppelten Gerät oder im Serverprotokoll.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Wichtige Funktionen',
        content: [
          '**Jeder der folgenden Punkte stammt aus der README oder dem Wiki des Projekts; PromptQuorum hat keinen davon getestet.**',
        ],
        items: [
          '**Bestand.** Barcode-Scan, Lagerorte, Ablaufdaten, angebrochene Packungen, Favoriten sowie CSV-Import und -Export.',
          '**Einkauf.** Eine intelligente Einkaufsliste mit Mengen gegen Verschwendung, Rezepte, die fehlende Zutaten nach Abzug des Vorhandenen auf die Liste setzen, und optionale Bring!-Synchronisierung.',
          '**Kochen.** Rezepte Schritt für Schritt mit Sprachausgabe, Timern und Zero-Waste-Tipps; seit 2.3.0 ein Sieben-Tage-Plan für Mittag- und Abendessen mit Haushaltsprofilen für Allergien, Ernährungsweisen und Abneigungen.',
          '**Warnungen und Kalender.** Ablaufbenachrichtigungen über ntfy, einen JSON-Webhook oder Home Assistant sowie ein ICS-Feed für Google oder Apple Kalender.',
          '**Integrationen.** REST-API, MCP-Server, eine Home-Assistant-Integration in einem eigenen Repository, ein Telegram-Bot, eine Health Bridge mit Fuel Mode und der Android-Kiosk mit Gateway für eine Bluetooth-Waage.',
          '**Hausapotheke und Inventur.** Version 2 ergänzt eine optionale Hausapotheke, die Inventur, Listen und einen Monatsbericht zum Drucken als PDF.',
        ],
        note: 'Die README ist auf Englisch und zitiert einige Oberflächentexte auf Italienisch.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'KI-Funktionen und wo sie laufen',
        content: [
          '**Es ist immer ein KI-Anbieter aktiv, festgelegt in der .env: Gemini, OpenAI oder „llama“, ein OpenAI-kompatibler Endpunkt, den Sie selbst betreiben; die KI lässt sich auch abschalten.**',
        ],
        items: [
          '**Produkterkennung.** Die KI erkennt ein Produkt auf einem Kamerafoto und lässt sich zu Barcodes befragen, die andere Abfragen nicht finden (die Beispieldatei nennt dafür einen Gemini-Schlüssel).',
          '**Haltbarkeitsdaten.** Ein Barcode enthält kein Mindesthaltbarkeitsdatum. EverShelf liest das Foto des Etiketts zuerst mit lokaler Tesseract-Texterkennung und fragt den KI-Anbieter nur, wenn dabei kein Datum gefunden wird.',
          '**Rezepte, Planung und Chat.** Die KI schreibt aus dem Vorrat Rezepte und Wochenpläne und bietet einen Chat; laut Projekt werden Chat-Rezepte gegen den aktuellen Bestand geprüft. Rezepte können auch aus einer verbundenen Mealie-Instanz kommen.',
          '**Anbieter.** Gemini ist voreingestellt; bei OpenAI lassen sich Basis-URL und Modell ändern; die Llama-Option deckt Ollama, llama.cpp und vLLM ab. Laut Quellcode gehen auch Fotos an den Llama-Server, er braucht also ein Vision-Modell: Ollama führt [llama3.2](https://ollama.com/library/llama3.2), die Vorgabe, als reines Textmodell und [llama3.2-vision](https://ollama.com/library/llama3.2-vision) für Text und Bild.',
          '**Kostenbremsen.** Die Beispieldatei begrenzt die Gemini-Klassifizierung auf 40 Aufrufe pro Tag und kann Token-Kosten schätzen.',
        ],
        note: 'Diese Punkte stammen aus den Projektdateien und dem Quellcode. PromptQuorum hat weder EverShelf noch ein lokales Modell damit ausgeführt.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die Website erklärt, dass Bestand und Verlauf auf Ihrem Gerät oder Heimserver bleiben, die KI optional ist und es keine Telemetrie gibt.** Die Architekturnotizen beschreiben eine SQLite-Datenbank im Datenordner, und die Sicherheitsrichtlinie geht von einem vertrauenswürdigen Heimnetz aus.',
          'In den Quellen genannte Anfragen nach außen: der gewählte KI-Anbieter (Gemini oder OpenAI, außer bei der Llama-Option), Open Food Facts für Barcodes, Open Prices für Preisschätzungen, ein Wetterdienst sowie optionale Dienste wie Bring!, ntfy, Telegram, Google-Drive-Backup und ein PayPal-Spendenlink. Laut Code kann der Browser außerdem ein kleines Kategorisierungsmodell von Hugging Face laden, wenn die Dateien nicht mitgeliefert sind. Fehlerberichte landen in einem lokalen, geschwärzten Protokoll; der Versand an GitHub ist Opt-in. Laut Projekt wird keine Werbung gezeigt; der Spendendialog bietet Spenden oder später entscheiden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Projekts und eine Durchsicht von Teilen des Codes, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die Software eignet',
        items: [
          '**Selbsthoster mit Docker-Server oder NAS**, die einen privaten Vorrats- und Ablauf-Tracker möchten.',
          '**Haushalte, die aus dem Vorrat kochen** und eine gemeinsame Einkaufsliste, Ablaufwarnungen und Rezepte aus vorhandenen Zutaten wünschen.',
          '**Home-Assistant-Nutzer**, die Ablauf- und Einkaufsdaten im Smart Home oder in einem MCP-angebundenen Agenten haben möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**KI-Qualität.** Produkterkennung, Datumserkennung und Rezeptqualität wurden nicht getestet, weder mit einem Anbieter noch mit einem lokalen Modell.',
          '**Reife.** Das Projekt begann im März 2026, hat einen Hauptautor und wurde im November 2026 mit Version 2.0 stark umgebaut; Stabilität und Sicherheit hat PromptQuorum nicht bewertet.',
          '**Sicherheitsdokumentation.** SECURITY.md nennt noch 1.7.x als unterstützte Linie, obwohl die aktuelle Version 2.3.5 ist.',
          '**Datenangaben.** „Keine Telemetrie“ und „Daten bleiben zu Hause“ sind Aussagen des Projekts; der Datenverkehr wurde nicht untersucht.',
          '**Hardwarebedarf.** Die RAM-Angaben des Wikis wurden nicht nachgemessen, und das Tempo auf kleinen Geräten wie einem Raspberry Pi wurde nicht geprüft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        content: [
          'Im Verzeichnis gibt es eine weitere Rezension derselben Smart-Home-Schicht: ein Sprachassistent in Home Assistant, der Plattform, für die EverShelf eine Integration anbietet. Die Website des Projekts vergleicht EverShelf mit [Grocy](https://grocy.info), [Mealie](https://mealie.io) und [KitchenOwl](https://kitchenowl.org); diese Vorrats- und Rezeptmanager stehen nicht im Verzeichnis, und PromptQuorum hat den Vergleich nicht überprüft.',
        ],
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          { 'App': '[Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)', 'Plattformen': 'Home Assistant, Web, iOS, Android', 'Preis / Lizenz': 'Kostenlos / Apache-2.0', 'Wichtigster Unterschied': 'Sprachsteuerung für das Smart Home, kein Vorrats-Tracker' },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist EverShelf ein lokales LLM?',
            a: 'Nein. Es ist ein in PHP geschriebener Vorratsmanager; die KI wird an Gemini, OpenAI oder einen von Ihnen betriebenen Llama-Server ausgelagert, und laut Website funktionieren die Vorratsfunktionen auch ohne KI.',
          },
          {
            q: 'Wie sichere ich meine Daten?',
            a: 'In den Einstellungen gibt es eine Backup-Schaltfläche und ein tägliches Backup läuft; laut Wiki bleibt das eingebaute Backup aber im Datenvolume, kopieren Sie es also selbst heraus.',
          },
          {
            q: 'Funktioniert es mit Home Assistant oder KI-Agenten?',
            a: 'Das Repository verlinkt eine Home-Assistant-Integration (ha-evershelf) und einen MCP-Server für Agenten; PromptQuorum hat keines von beiden getestet.',
          },
          {
            q: 'Läuft es auf Smartphone oder Tablet?',
            a: 'Es läuft im Browser und lässt sich zum Startbildschirm hinzufügen (die Kamera braucht HTTPS); die Android-Kiosk-App ist für Wandtablets gedacht. Website und README verlinken keinen App-Store- oder Google-Play-Eintrag.',
          },
          {
            q: 'Welche Sprachen unterstützt die Oberfläche?',
            a: 'Die README nennt Italienisch, Englisch, Deutsch, Französisch, Spanisch und Chinesisch; ein Link wie ?lang=de öffnet die jeweilige Sprache. Neue Sprachen entstehen durch Übersetzen von translations/en.json.',
          },
          {
            q: 'Welches lokale Modell kann EverShelf für Fotos nutzen?',
            a: 'Eines, das Bilder verarbeitet. Die Beispieldatei gibt llama3.2 vor, das Ollama als reines Textmodell führt; setzen Sie LLAMA_MODEL auf ein Vision-Modell wie llama3.2-vision (11B, bei Ollama rund 7,8 GB) und prüfen Sie, ob Ihr Rechner es ausführen kann.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'EverShelf ist ein kostenloser, aktiv gepflegter Weg, Vorräte, Haltbarkeit und Einkäufe auf einem eigenen Server zu verwalten, mit optionaler KI. Dagegen stehen: Docker und eine von Hand bearbeitete .env-Datei, Gemini als Vorgabe, ein nötiges Vision-Modell für lokale Fotofunktionen, ein Projekt, das noch kein Jahr alt ist, und KI- wie Datenschutzangaben, die PromptQuorum nicht getestet hat. Es passt zu Haushalten, die schon selbst hosten; wer eine Doppelklick-App oder einen Sprachmodell-Assistenten sucht, sollte sich anderweitig umsehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[EverShelf-Website](https://evershelf.site): Funktionen, FAQ und Datenschutzerklärung, Stand 19. Dezember 2026.',
          '[EverShelf auf GitHub](https://github.com/dadaloop82/EverShelf): README, Changelog, Releases, Beispielkonfiguration, Sicherheitsrichtlinie und Quellcode, Stand 19. Dezember 2026.',
          '[Wiki-Seiten im EverShelf-Repository](https://github.com/dadaloop82/EverShelf/tree/main/docs/wiki): Funktionen, Installation und KI-Anbieter, Stand 19. Dezember 2026.',
          '[README der Android-Kiosk-App](https://github.com/dadaloop82/EverShelf/blob/main/evershelf-kiosk/README.md): Mindestversion von Android und Download, Stand 19. Dezember 2026.',
          'Ollama-Bibliothek, [llama3.2](https://ollama.com/library/llama3.2) und [llama3.2-vision](https://ollama.com/library/llama3.2-vision): unterstützte Eingabearten, Stand 19. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Home Assistant Assist – Rezension](/de/power-local-llm/home-assistant-assist-review) — der in Home Assistant eingebaute Sprachassistent, für den EverShelf eine Integration anbietet.',
          '[Immich – Rezension](/de/power-local-llm/immich-review) — eine weitere selbst gehostete Haushalts-App, deren KI auf Ihrem eigenen Server läuft.',
          '[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-01',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-05-01',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/evershelf-review-hero-es.webp',
    title: 'Reseña de EverShelf: gestor de despensa autoalojado con IA opcional',
    seoTitle: 'Reseña de EverShelf: gestor de despensa con IA opcional',
    intro:
      'EverShelf es un gestor de despensa gratuito y de código abierto que alojas tú mismo, con escaneo de códigos de barras, control de caducidades y listas de la compra; las funciones de IA son opcionales y usan Gemini, OpenAI o tu propio servidor Llama. No es una app de chat ni un LLM. Este análisis se basa en su web, su repositorio de GitHub, la wiki, los archivos de configuración y partes del código fuente, revisados el 19 de diciembre de 2026.',
    metaDescription:
      'Reseña de EverShelf: gestor de despensa gratuito con licencia MIT que alojas tú mismo, con escaneo de códigos de barras, avisos de caducidad e IA opcional.',
    twitterDescription:
      'Reseña de EverShelf: un control de despensa y caducidad autoalojado, con licencia MIT y con IA opcional. Instalación con Docker, requisitos, conexiones salientes y lo que no pudimos verificar.',
    audience:
      'Personas y hogares que quieren alojar su propio control de despensa y necesitan saber cuánto cuesta la instalación, qué IA se ejecuta dónde y qué no confirman las fuentes.',
    readTime: '9 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de EverShelf',
    targetKeywords: [
      'reseña evershelf',
      'gestor de despensa autoalojado',
      'app de despensa docker',
      'control de caducidad autoalojado',
      'alternativa a grocy',
      'app de despensa home assistant',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**EverShelf 2.3.5 (16 de diciembre de 2026) es un gestor de despensa gratuito con licencia MIT que alojas tú; la IA es opcional. Con un servidor Llama local, las funciones con fotos exigen un modelo de visión: el predeterminado, llama3.2, solo admite texto.** Sin pruebas propias.',
    quickAnswerTop: {
      es: {
        question: '¿EverShelf mantiene los datos de tu despensa y su IA en tu propio servidor?',
        answer:
          'El inventario sí, según el proyecto: está en una base SQLite de tu servidor. La IA va aparte: con Gemini u OpenAI, las peticiones van a esas empresas. Solo la opción Llama apunta a un servidor tuyo, y entonces las funciones con fotos necesitan un modelo con visión. PromptQuorum no ha inspeccionado el tráfico.',
        bullets: [
          'Gratuito y de código abierto (MIT); el sitio lo describe como gratis para siempre y no lista ningún plan premium.',
          'Servidor con Docker Compose; la app se abre en cualquier navegador y se puede añadir a la pantalla de inicio (la wiki pide HTTPS para usar la cámara del móvil).',
          'Una app de quiosco para Android, opcional, convierte una tablet de pared en una pantalla de cocina.',
          'Desde el repositorio se enlazan una API REST, un servidor MCP para agentes de IA y una integración con Home Assistant.',
          'No es una app LLM general: la IA reconoce productos, lee fechas de caducidad, planifica comidas y propone recetas.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es EverShelf?', anchor: 'what-is-evershelf' },
      { label: 'Dónde conseguirlo', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones principales', anchor: 'key-features' },
      { label: 'Funciones de IA y dónde se ejecutan', anchor: 'ai-features' },
      { label: 'Flujo de datos y privacidad', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'EverShelf es un gestor de despensa de código abierto y autoalojado que controla existencias, fechas de caducidad y listas de la compra, con ayudantes de IA opcionales para reconocer productos y escribir recetas.',
          },
          {
            type: 'plain-terms',
            text: 'Ejecutas EverShelf en un servidor doméstico, escaneas productos con la cámara del móvil y te indica qué se está acabando o caduca pronto y qué comprar.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2.3.5 salió el 16 de diciembre de 2026, el mismo día del último cambio del repositorio, así que no procede aviso de proyecto parado; el proyecto empezó en marzo de 2026.',
          'Responsable: la licencia MIT nombra como autor a Stimpfl Daniel; el código está en GitHub y tiene algunos colaboradores externos.',
          'Instalación: Docker Compose según el README y un archivo .env editado a mano; la IA necesita una clave de proveedor o la dirección de un servidor Llama.',
          'Coste: gratis; el proyecto pide donativos voluntarios y no anuncia ningún plan premium.',
          'Pega de la IA local: el modelo Llama predeterminado, llama3.2, solo admite texto, así que las fotos necesitan un modelo de visión.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en la web del proyecto, el README, la wiki, la configuración de ejemplo, partes del código fuente y la actividad en GitHub, revisados el 19 de diciembre de 2026. PromptQuorum no ha instalado EverShelf, por lo que no evalúa la precisión del escaneo, la calidad de la IA ni la velocidad.',
          },
        ],
      },
      overview: {
        id: 'what-is-evershelf',
        title: '¿Qué es EverShelf?',
        content: [
          '**EverShelf es una aplicación web autoalojada que registra qué hay en tu despensa, cuándo caduca y qué comprar a continuación.** El README la llama «self-hosted pantry manager — inventory, barcode scan, AI recipes, less waste»; está escrita en PHP con una base de datos SQLite y una interfaz de una sola página, y su código es abierto bajo la licencia MIT.',
          'La licencia MIT nombra a un autor, Stimpfl Daniel (GitHub: dadaloop82), y otras pocas personas han aportado código. La versión 2.0.0 (12 de noviembre de 2026) rehízo los ajustes y añadió un panel en pantalla de reposo, un botiquín y el recuento de existencias. La web del proyecto indica que una app de iOS de Joshumi en la App Store usa el mismo nombre sin relación con él.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Dónde conseguirlo',
        content: [
          '**EverShelf es un servidor que instalas tú mismo; la vía documentada es Docker Compose, y los móviles y tablets acceden mediante un navegador o la app de quiosco para Android.**',
        ],
        columns: ['Opción', 'Cómo conseguirlo'],
        rows: [
          { 'Opción': 'Servidor (Docker Compose)', 'Cómo conseguirlo': '[Inicio rápido del README](https://github.com/dadaloop82/EverShelf#-quick-start): clona el repositorio, copia .env.example a .env y ejecuta docker compose up -d' },
          { 'Opción': 'Navegador y móvil', 'Cómo conseguirlo': 'Abre la dirección del servidor en un navegador (puerto 8080 en el archivo compose incluido); en el móvil, añádela a la pantalla de inicio' },
          { 'Opción': 'Tablet de quiosco Android', 'Cómo conseguirlo': '[evershelf-kiosk.apk](https://github.com/dadaloop82/EverShelf/releases/download/kiosk-latest/evershelf-kiosk.apk) (versión 1.7.39, Android 7.0 o posterior)' },
          { 'Opción': 'Unraid', 'Cómo conseguirlo': '[Plantilla de Community Applications y guía](https://github.com/dadaloop82/EverShelf/blob/main/docs/wiki/Unraid.md)' },
          { 'Opción': 'Sitio web', 'Cómo conseguirlo': '[evershelf.site](https://evershelf.site)' },
          { 'Opción': 'Aviso de privacidad', 'Cómo conseguirlo': '[evershelf.site, sección Privacy](https://evershelf.site/#privacy): una declaración breve en la página principal; no se encontró un documento de política aparte' },
          { 'Opción': 'Código fuente', 'Cómo conseguirlo': '[github.com/dadaloop82/EverShelf](https://github.com/dadaloop82/EverShelf)' },
          { 'Opción': 'Demo', 'Cómo conseguirlo': '[evershelf.site/demo](https://evershelf.site/demo): datos de ejemplo, se reinician a diario; la IA generativa está desactivada en la demo' },
        ],
        note: 'Versión analizada: 2.3.5, publicada el 16 de diciembre de 2026 según la versión de GitHub, el mismo día del último cambio del repositorio. Instalarlo exige terminal, Docker y un archivo .env editado a mano: es una puesta en marcha de desarrollador, no de doble clic. El APK de quiosco para Android tiene su propia numeración (1.7.39).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La wiki indica 256 MB de RAM como mínimo y 512 MB o más con funciones de IA; se refiere al servidor EverShelf, no a ejecutar un modelo de lenguaje.**',
        ],
        columns: ['Elemento', 'Qué dicen las fuentes'],
        rows: [
          { 'Elemento': 'Servidor', 'Qué dicen las fuentes': 'Docker con Compose, o PHP con la carpeta data/ escribible; la wiki dice 8.2+ en un sitio y 8.0+ en otro' },
          { 'Elemento': 'Almacenamiento', 'Qué dicen las fuentes': 'Base de datos SQLite en el volumen de datos; la copia de seguridad integrada se guarda en ese mismo volumen, así que cópiala a otro sitio' },
          { 'Elemento': 'Memoria y CPU', 'Qué dicen las fuentes': 'Wiki: mínimo 256 MB, 512 MB+ con IA; sin cifra de CPU' },
          { 'Elemento': 'Cámara', 'Qué dicen las fuentes': 'Cámara del navegador (QuaggaJS, según la wiki); en el móvil la wiki pide HTTPS' },
          { 'Elemento': 'Quiosco', 'Qué dicen las fuentes': 'Android 7.0 (API 24) o posterior; compatibilidad opcional con básculas de cocina Bluetooth' },
          { 'Elemento': 'IA', 'Qué dicen las fuentes': 'Clave de Gemini u OpenAI, o servidor compatible con OpenAI como Ollama; las fotos piden visión' },
          { 'Elemento': 'Red', 'Qué dicen las fuentes': 'Red doméstica de confianza; para acceso por internet, tu propia autenticación (SECURITY.md)' },
        ],
        note: 'Estos datos salen del README, la wiki y SECURITY.md; PromptQuorum no midió el consumo de recursos. Un modelo local necesita mucha más memoria que el propio servidor EverShelf.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Estos pasos siguen el README del proyecto; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Obtén el código y la plantilla de configuración',
            whyItMatters: 'Ejecuta git clone del repositorio y copia .env.example a .env en la carpeta del proyecto.',
          },
          {
            title: 'Elige el ajuste de IA',
            whyItMatters: 'En .env, pon AI_ENABLED=false para trabajar sin IA, o establece AI_PROVIDER en gemini, openai o llama y añade la clave o la URL base correspondiente.',
          },
          {
            title: 'Inicia el contenedor',
            whyItMatters: 'Ejecuta docker compose up -d y abre http://localhost:8080 (configura HTTPS para escanear desde el móvil); para actualizar, docker compose pull y después docker compose up -d.',
          },
          {
            title: 'Empareja tus dispositivos',
            whyItMatters: 'Por defecto, el primer arranque crea un token de acceso; los dispositivos nuevos se emparejan con un código de un solo uso, válido 30 minutos, visible en Ajustes, Sistema, Seguridad de un dispositivo emparejado o en el registro del servidor.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones principales',
        content: [
          '**Todo lo que sigue procede del README o de la wiki del proyecto; PromptQuorum no ha probado nada.**',
        ],
        items: [
          '**Inventario.** Escaneo de códigos de barras, ubicaciones de almacenamiento, fechas de caducidad, envases abiertos, favoritos e importación y exportación en CSV.',
          '**Compras.** Una lista de la compra inteligente con cantidades contra el desperdicio, recetas que añaden los ingredientes que faltan tras descontar lo que ya tienes y sincronización opcional con Bring!.',
          '**Cocina.** Recetas paso a paso con instrucciones habladas, temporizadores y trucos para no desperdiciar; desde la 2.3.0, un plan de comidas y cenas de siete días con perfiles del hogar para alergias, dietas y alimentos que no gustan.',
          '**Avisos y calendario.** Notificaciones de caducidad mediante ntfy, un webhook JSON o Home Assistant, además de un feed ICS para Google o Apple Calendar.',
          '**Integraciones.** API REST, servidor MCP, una integración de Home Assistant en un repositorio aparte, un bot de Telegram, Health Bridge con Fuel Mode y el quiosco Android con pasarela para báscula Bluetooth.',
          '**Botiquín y recuento.** La versión 2 añade un botiquín opcional, recuento de existencias, listas y un informe mensual que se imprime a PDF.',
        ],
        note: 'El README está en inglés y cita algunos textos de la interfaz en italiano.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'Funciones de IA y dónde se ejecutan',
        content: [
          '**Hay un solo proveedor de IA activo a la vez, elegido en .env: Gemini, OpenAI o «llama», un endpoint compatible con OpenAI que gestionas tú; la IA también se puede desactivar.**',
        ],
        items: [
          '**Reconocimiento de productos.** La IA identifica un producto a partir de una foto y se le puede preguntar por códigos de barras que otras búsquedas no encuentran (el archivo de ejemplo menciona para ello una clave de Gemini).',
          '**Fechas de caducidad.** El código de barras no lleva la fecha. EverShelf lee primero la foto de la etiqueta con el OCR local Tesseract y solo consulta al proveedor de IA si no encuentra ninguna fecha.',
          '**Recetas, planificación y chat.** La IA escribe recetas y planes semanales a partir de la despensa y ofrece un chat; según el proyecto, las recetas del chat se comprueban contra las existencias. También pueden venir de una instancia Mealie conectada.',
          '**Proveedores.** Gemini es el predeterminado; en OpenAI se pueden cambiar la URL base y el modelo; la opción Llama abarca Ollama, llama.cpp o vLLM. Según el código fuente, las fotos también van al servidor Llama, así que hace falta un modelo de visión: Ollama lista [llama3.2](https://ollama.com/library/llama3.2), el predeterminado, solo con texto y [llama3.2-vision](https://ollama.com/library/llama3.2-vision) con texto e imagen.',
          '**Control de costes.** El archivo de ejemplo limita a 40 al día las llamadas de clasificación a Gemini y puede estimar el coste en tokens.',
        ],
        note: 'Estos puntos salen de los archivos y el código del proyecto. PromptQuorum no ha ejecutado EverShelf ni ningún modelo local con él.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El sitio afirma que el inventario y el historial permanecen en tu dispositivo o servidor doméstico, que la IA es opcional y que no hay telemetría.** Las notas de arquitectura describen una base de datos SQLite en la carpeta de datos, y la política de seguridad parte de una red doméstica de confianza.',
          'Peticiones externas que citan las fuentes: el proveedor de IA elegido (Gemini u OpenAI, salvo con la opción Llama), Open Food Facts para códigos de barras, Open Prices para estimar precios, un servicio meteorológico y servicios opcionales como Bring!, ntfy, Telegram, copia en Google Drive y un enlace de donación por PayPal. Según el código, el navegador puede además descargar de Hugging Face un pequeño modelo de categorías si los archivos no vienen incluidos. Los informes de errores van a un registro local anonimizado, y enviarlos a GitHub es opcional y requiere activarlo. El proyecto dice que no muestra publicidad; su aviso de donación ofrece donar o decidir más tarde.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto y una lectura de partes del código, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes alojan sus propios servicios con un servidor Docker o un NAS** y quieren un control privado de despensa y caducidad.',
          '**Hogares que cocinan con lo que tienen** y quieren una lista de la compra compartida, avisos de caducidad y recetas hechas con lo disponible.',
          '**Usuarios de Home Assistant** que quieren los datos de caducidad y compras en su hogar inteligente o en un agente conectado por MCP.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de la IA.** No se han probado el reconocimiento de productos, la lectura de fechas ni las recetas, con ningún proveedor o modelo local.',
          '**Madurez.** El proyecto empezó en marzo de 2026, tiene un autor principal y cambió mucho con la 2.0 en noviembre de 2026; PromptQuorum no evaluó su estabilidad ni su seguridad.',
          '**Documentación de seguridad.** SECURITY.md aún indica 1.7.x como línea con soporte, aunque la versión actual es la 2.3.5.',
          '**Afirmaciones sobre datos.** «Sin telemetría» y «los datos se quedan en casa» son declaraciones del proyecto; no se inspeccionó el tráfico.',
          '**Hardware.** Las cifras de RAM de la wiki no se han medido ni se ha comprobado la velocidad en equipos pequeños como una Raspberry Pi.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        content: [
          'El directorio tiene otra reseña de la misma capa de hogar inteligente: un asistente de voz dentro de Home Assistant, la plataforma para la que EverShelf ofrece una integración. El sitio del propio proyecto compara EverShelf con [Grocy](https://grocy.info), [Mealie](https://mealie.io) y [KitchenOwl](https://kitchenowl.org); esos gestores de despensa y recetas no están en el directorio y PromptQuorum no verificó esa comparación.',
        ],
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          { 'App': '[Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review)', 'Plataformas': 'Home Assistant, web, iOS, Android', 'Precio / licencia': 'Gratis / Apache-2.0', 'Diferencia clave': 'Control por voz del hogar inteligente, no un control de despensa' },
        ],
        note: 'Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿EverShelf es un LLM local?',
            a: 'No. Es un gestor de despensa escrito en PHP; su IA se delega en Gemini, OpenAI o un servidor Llama que gestionas tú, y según el sitio las funciones de despensa funcionan sin IA.',
          },
          {
            q: '¿Cómo hago una copia de seguridad de mis datos?',
            a: 'Los ajustes tienen un botón de copia y se hace una copia diaria, pero la wiki dice que la copia integrada se queda en el volumen de datos: sácala tú.',
          },
          {
            q: '¿Funciona con Home Assistant o con agentes de IA?',
            a: 'El repositorio enlaza una integración con Home Assistant (ha-evershelf) y un servidor MCP para agentes; PromptQuorum no probó ninguno de los dos.',
          },
          {
            q: '¿Funciona en un móvil o una tablet?',
            a: 'Se abre en el navegador y se puede añadir a la pantalla de inicio (la cámara necesita HTTPS); la app de quiosco Android está pensada para tabletas en la pared. Ni la web ni el README enlazan fichas en App Store o Google Play.',
          },
          {
            q: '¿Qué idiomas admite la interfaz?',
            a: 'El README cita italiano, inglés, alemán, francés, español y chino; un enlace como ?lang=es abre ese idioma. Se añaden idiomas traduciendo translations/en.json.',
          },
          {
            q: '¿Qué modelo local puede usar EverShelf con fotos?',
            a: 'Uno que acepte imágenes. El archivo de ejemplo usa por defecto llama3.2, que Ollama lista solo con texto; define LLAMA_MODEL con un modelo de visión como llama3.2-vision (11B, unos 7,8 GB en Ollama) y comprueba que tu equipo pueda ejecutarlo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'EverShelf es una forma gratuita y con desarrollo activo de controlar la despensa, las caducidades y la compra en un servidor propio, con IA opcional. En contra: requiere Docker y editar un archivo .env, la IA es Gemini salvo que la cambies, las fotos en local piden un modelo de visión, el proyecto tiene menos de un año y PromptQuorum no ha probado ni la IA ni las promesas de privacidad. Encaja en hogares que ya autoalojan; quien quiera una app de doble clic o un asistente de lenguaje debe buscar otra cosa.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de EverShelf](https://evershelf.site): funciones, preguntas frecuentes y declaración de privacidad, revisada el 19 de diciembre de 2026.',
          '[EverShelf en GitHub](https://github.com/dadaloop82/EverShelf): README, registro de cambios, versiones, configuración de ejemplo, política de seguridad y código fuente, revisados el 19 de diciembre de 2026.',
          '[Wiki del repositorio de EverShelf](https://github.com/dadaloop82/EverShelf/tree/main/docs/wiki): funciones, instalación y proveedores de IA, revisada el 19 de diciembre de 2026.',
          '[README del quiosco Android](https://github.com/dadaloop82/EverShelf/blob/main/evershelf-kiosk/README.md): versión mínima de Android y descarga, revisado el 19 de diciembre de 2026.',
          'Biblioteca de Ollama, [llama3.2](https://ollama.com/library/llama3.2) y [llama3.2-vision](https://ollama.com/library/llama3.2-vision): tipos de entrada admitidos, revisados el 19 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) — el asistente de voz integrado en Home Assistant, para el que EverShelf ofrece una integración.',
          '[Reseña de Immich](/es/power-local-llm/immich-review) — otra app doméstica autoalojada cuya IA se ejecuta en tu propio servidor.',
          '[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-01',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-05-01',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/evershelf-review-hero-fr.webp',
    title: 'Test d’EverShelf : gestionnaire de garde-manger auto-hébergé avec IA facultative',
    seoTitle: 'Test d’EverShelf : garde-manger auto-hébergé, IA en option',
    intro:
      'EverShelf est un gestionnaire de garde-manger gratuit et open source que vous hébergez vous-même, avec lecture de codes-barres, suivi des péremptions et listes de courses ; les fonctions d’IA sont facultatives et passent par Gemini, OpenAI ou votre propre serveur Llama. Ce n’est ni un chat ni une application LLM. Cet avis s’appuie sur le site, le dépôt GitHub, le wiki, les fichiers de configuration et une partie du code source, consultés le 19 décembre 2026.',
    metaDescription:
      'Test d’EverShelf : garde-manger gratuit (licence MIT) à héberger soi-même, avec scan de codes-barres, alertes de péremption et IA facultative.',
    twitterDescription:
      'Test d’EverShelf : un suivi de garde-manger et de péremption auto-hébergé, sous licence MIT, à IA facultative. Installation Docker, prérequis, requêtes sortantes et ce que nous n’avons pas pu vérifier.',
    audience:
      'Les particuliers et foyers qui veulent héberger leur propre suivi de garde-manger et doivent savoir quel effort l’installation demande, quelle IA s’exécute où et ce que les sources ne confirment pas.',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test EverShelf',
    targetKeywords: [
      'test evershelf',
      'gestionnaire de garde-manger auto-hébergé',
      'application garde-manger docker',
      'suivi de péremption auto-hébergé',
      'alternative à grocy',
      'application garde-manger home assistant',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**EverShelf 2.3.5 (16 décembre 2026) est un gestionnaire de garde-manger gratuit sous licence MIT, auto-hébergé ; l’IA est facultative. Avec un serveur Llama local, les photos exigent un modèle de vision : celui par défaut, llama3.2, ne lit que du texte.** Sans test.',
    quickAnswerTop: {
      fr: {
        question: 'EverShelf garde-t-il les données de votre garde-manger et son IA sur votre propre serveur ?',
        answer:
          'L’inventaire oui, selon le projet : il est dans une base SQLite sur votre serveur. L’IA est à part : avec Gemini ou OpenAI, les requêtes partent chez ces entreprises. Seule l’option Llama vise un serveur à vous, et les photos demandent alors un modèle de vision. PromptQuorum n’a pas inspecté le trafic.',
        bullets: [
          'Gratuit et open source (MIT) ; le site le dit gratuit pour toujours et ne mentionne aucune offre premium.',
          'Serveur via Docker Compose ; l’application s’ouvre dans tout navigateur et s’ajoute à l’écran d’accueil (le wiki demande HTTPS pour l’appareil photo du téléphone).',
          'Une application kiosque Android facultative transforme une tablette murale en écran de cuisine.',
          'Une API REST, un serveur MCP pour agents d’IA et une intégration Home Assistant sont liés depuis le dépôt.',
          'Pas une application LLM généraliste : l’IA reconnaît les produits, lit les dates, planifie les repas et propose des recettes.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu’est-ce qu’EverShelf ?', anchor: 'what-is-evershelf' },
      { label: 'Où l’obtenir', anchor: 'get-it' },
      { label: 'Prérequis', anchor: 'requirements' },
      { label: 'Premiers pas', anchor: 'getting-started' },
      { label: 'Fonctions principales', anchor: 'key-features' },
      { label: 'Fonctions d’IA et où elles s’exécutent', anchor: 'ai-features' },
      { label: 'Flux de données et confidentialité', anchor: 'privacy' },
      { label: 'À qui il s’adresse', anchor: 'who-should-use' },
      { label: 'Ce que nous n’avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'EverShelf est un gestionnaire de garde-manger open source et auto-hébergé qui suit les stocks, les dates de péremption et les listes de courses, avec des assistants d’IA facultatifs pour reconnaître les produits et rédiger des recettes.',
          },
          {
            type: 'plain-terms',
            text: 'Vous faites tourner EverShelf sur un serveur domestique, vous scannez les produits avec la caméra du téléphone, et il indique ce qui manque bientôt ou périme et ce qu’il faut acheter.',
          },
        ],
        items: [
          'Maintenance : la version 2.3.5 est sortie le 16 décembre 2026, le jour du dernier changement du dépôt ; aucun avertissement de projet à l’arrêt ne s’applique. Le projet a débuté en mars 2026.',
          'Éditeur : la licence MIT désigne Stimpfl Daniel comme auteur ; le code est sur GitHub et compte quelques contributeurs externes.',
          'Installation : Docker Compose selon le README et un fichier .env à modifier ; l’IA demande une clé de fournisseur ou l’adresse d’un serveur Llama.',
          'Coût : gratuit ; le projet sollicite des dons facultatifs et ne propose aucune formule premium.',
          'Piège de l’IA locale : le modèle Llama par défaut, llama3.2, ne traite que du texte ; les photos demandent un modèle de vision.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s’appuie sur le site du projet, le README, le wiki, la configuration d’exemple, une partie du code source et l’activité GitHub, consultés le 19 décembre 2026. PromptQuorum n’a pas installé EverShelf : la précision du scan, la qualité de l’IA et la vitesse ne sont pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is-evershelf',
        title: 'Qu’est-ce qu’EverShelf ?',
        content: [
          '**EverShelf est une application web auto-hébergée qui suit ce que contient votre garde-manger, quand cela périme et ce qu’il faut acheter ensuite.** Le README la présente comme un « self-hosted pantry manager — inventory, barcode scan, AI recipes, less waste » ; elle est écrite en PHP avec une base SQLite et une interface monopage, et son code est open source sous licence MIT.',
          'La licence MIT désigne un auteur, Stimpfl Daniel (GitHub : dadaloop82), et quelques autres personnes ont apporté du code. La version 2.0.0 (12 novembre 2026) a refondu les réglages et ajouté un tableau de bord de veille, une armoire à pharmacie et l’inventaire. Selon le site du projet, une application iOS de Joshumi sur l’App Store porte le même nom sans lien avec lui.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Où l’obtenir',
        content: [
          '**EverShelf est un serveur que vous installez vous-même ; la voie documentée est Docker Compose, et les téléphones et tablettes y accèdent via un navigateur ou l’application kiosque Android.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          { 'Option': 'Serveur (Docker Compose)', 'Comment l’obtenir': '[Démarrage rapide du README](https://github.com/dadaloop82/EverShelf#-quick-start) : cloner le dépôt, copier .env.example vers .env, exécuter docker compose up -d' },
          { 'Option': 'Navigateur et téléphone', 'Comment l’obtenir': 'Ouvrir l’adresse du serveur dans un navigateur (port 8080 dans le fichier compose fourni) ; sur un téléphone, l’ajouter à l’écran d’accueil' },
          { 'Option': 'Tablette kiosque Android', 'Comment l’obtenir': '[evershelf-kiosk.apk](https://github.com/dadaloop82/EverShelf/releases/download/kiosk-latest/evershelf-kiosk.apk) (version 1.7.39, Android 7.0 ou plus)' },
          { 'Option': 'Unraid', 'Comment l’obtenir': '[Modèle Community Applications et guide](https://github.com/dadaloop82/EverShelf/blob/main/docs/wiki/Unraid.md)' },
          { 'Option': 'Site web', 'Comment l’obtenir': '[evershelf.site](https://evershelf.site)' },
          { 'Option': 'Déclaration de confidentialité', 'Comment l’obtenir': '[evershelf.site, section Privacy](https://evershelf.site/#privacy) : une courte déclaration sur la page d’accueil ; aucun document de politique distinct n’a été trouvé' },
          { 'Option': 'Code source', 'Comment l’obtenir': '[github.com/dadaloop82/EverShelf](https://github.com/dadaloop82/EverShelf)' },
          { 'Option': 'Démo', 'Comment l’obtenir': '[evershelf.site/demo](https://evershelf.site/demo) : données fictives réinitialisées chaque jour ; la génération par IA y est désactivée' },
        ],
        note: 'Version examinée : 2.3.5, publiée le 16 décembre 2026 selon la version GitHub, le jour du dernier changement du dépôt. L’installation demande un terminal, Docker et un fichier .env à modifier : c’est une mise en place de développeur, pas un double-clic. L’APK kiosque Android a sa propre numérotation (1.7.39).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Le wiki indique 256 Mo de RAM au minimum et 512 Mo ou plus avec l’IA ; cela vaut pour le serveur EverShelf, pas pour faire tourner un modèle de langage.**',
        ],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          { 'Élément': 'Serveur', 'Ce que disent les sources': 'Docker avec Compose, ou PHP avec un dossier data/ inscriptible ; le wiki dit 8.2+ puis 8.0+' },
          { 'Élément': 'Stockage', 'Ce que disent les sources': 'Base SQLite dans le volume de données ; la sauvegarde intégrée est stockée dans ce même volume, copiez-la donc ailleurs' },
          { 'Élément': 'Mémoire et processeur', 'Ce que disent les sources': 'Wiki : 256 Mo minimum, 512 Mo+ avec l’IA ; aucun chiffre CPU' },
          { 'Élément': 'Caméra', 'Ce que disent les sources': 'Caméra du navigateur (QuaggaJS, selon le wiki) ; sur téléphone, HTTPS demandé' },
          { 'Élément': 'Kiosque', 'Ce que disent les sources': 'Android 7.0 (API 24) ou plus récent ; prise en charge facultative d’une balance de cuisine Bluetooth' },
          { 'Élément': 'IA', 'Ce que disent les sources': 'Clé Gemini ou OpenAI, ou serveur compatible OpenAI comme Ollama ; photos : modèle de vision' },
          { 'Élément': 'Réseau', 'Ce que disent les sources': 'Réseau domestique de confiance ; par internet, votre propre authentification (SECURITY.md)' },
        ],
        note: 'Ces éléments viennent du README, du wiki et de SECURITY.md ; PromptQuorum n’a pas mesuré la consommation. Un modèle local demande bien plus de mémoire que le serveur EverShelf.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Ces étapes suivent le README du projet ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Récupérer le code et le modèle de configuration',
            whyItMatters: 'Exécutez git clone sur le dépôt, puis copiez .env.example vers .env dans le dossier du projet.',
          },
          {
            title: 'Choisir le réglage de l’IA',
            whyItMatters: 'Dans .env, mettez AI_ENABLED=false pour travailler sans IA, ou réglez AI_PROVIDER sur gemini, openai ou llama et ajoutez la clé ou l’URL de base correspondante.',
          },
          {
            title: 'Démarrer le conteneur',
            whyItMatters: 'Lancez docker compose up -d et ouvrez http://localhost:8080 (configurez HTTPS pour scanner au téléphone) ; pour mettre à jour, docker compose pull puis docker compose up -d.',
          },
          {
            title: 'Associer vos appareils',
            whyItMatters: 'Par défaut, le premier démarrage crée un jeton d’accès ; les nouveaux appareils s’associent avec un code à usage unique, valable 30 minutes, visible dans Réglages, Système, Sécurité d’un appareil associé ou dans le journal du serveur.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions principales',
        content: [
          '**Tout ce qui suit provient du README ou du wiki du projet ; PromptQuorum n’a rien testé.**',
        ],
        items: [
          '**Inventaire.** Scan de codes-barres, lieux de stockage, dates de péremption, paquets entamés, favoris et import et export CSV.',
          '**Courses.** Une liste de courses intelligente avec des quantités anti-gaspillage, des recettes qui ajoutent les ingrédients manquants après déduction du stock, et une synchronisation facultative avec Bring!.',
          '**Cuisine.** Recettes pas à pas avec consignes vocales, minuteurs et astuces anti-gaspillage ; depuis la 2.3.0, un planning de déjeuners et dîners sur sept jours avec profils du foyer (allergies, régimes, aliments non appréciés).',
          '**Alertes et calendrier.** Notifications de péremption via ntfy, un webhook JSON ou Home Assistant, plus un flux ICS pour Google ou Apple Calendar.',
          '**Intégrations.** API REST, serveur MCP, intégration Home Assistant dans un dépôt séparé, bot Telegram, Health Bridge avec Fuel Mode et kiosque Android avec passerelle pour balance Bluetooth.',
          '**Pharmacie et inventaire.** La version 2 ajoute une armoire à pharmacie facultative, l’inventaire, des listes et un rapport mensuel imprimable en PDF.',
        ],
        note: 'Le README est en anglais et cite certains textes de l’interface en italien.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'Fonctions d’IA et où elles s’exécutent',
        content: [
          '**Un seul fournisseur d’IA est actif à la fois, choisi dans .env : Gemini, OpenAI ou « llama », un point d’accès compatible OpenAI que vous exploitez vous-même ; l’IA peut aussi être désactivée.**',
        ],
        items: [
          '**Reconnaissance des produits.** L’IA identifie un produit sur une photo et peut être interrogée sur les codes-barres introuvables ailleurs (le fichier d’exemple mentionne pour cela une clé Gemini).',
          '**Dates de péremption.** Le code-barres ne contient pas la date. EverShelf lit d’abord la photo de l’étiquette avec l’OCR local Tesseract et n’interroge le fournisseur d’IA que si aucune date n’est trouvée.',
          '**Recettes, planification et chat.** L’IA rédige recettes et menus de la semaine à partir du stock et propose un chat ; selon le projet, les recettes du chat sont vérifiées par rapport au stock réel. Elles peuvent aussi venir d’une instance Mealie connectée.',
          '**Fournisseurs.** Gemini est le choix par défaut ; pour OpenAI, l’URL de base et le modèle sont modifiables ; l’option Llama couvre Ollama, llama.cpp ou vLLM. D’après le code source, les photos partent aussi vers le serveur Llama, qui a donc besoin d’un modèle de vision : Ollama liste [llama3.2](https://ollama.com/library/llama3.2), le modèle par défaut, en texte seul et [llama3.2-vision](https://ollama.com/library/llama3.2-vision) en texte et image.',
          '**Maîtrise des coûts.** Le fichier d’exemple plafonne à 40 par jour les appels de classification Gemini et peut estimer le coût en tokens.',
        ],
        note: 'Ces points viennent des fichiers et du code source du projet. PromptQuorum n’a fait tourner ni EverShelf ni un modèle local avec lui.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Le site affirme que l’inventaire et l’historique restent sur votre appareil ou votre serveur domestique, que l’IA est facultative et qu’il n’y a pas de télémétrie.** Les notes d’architecture décrivent une base SQLite dans le dossier de données, et la politique de sécurité suppose un réseau domestique de confiance.',
          'Requêtes externes citées par les sources : le fournisseur d’IA choisi (Gemini ou OpenAI, sauf avec l’option Llama), Open Food Facts pour les codes-barres, Open Prices pour estimer les prix, un service météo et des services facultatifs comme Bring!, ntfy, Telegram, la sauvegarde Google Drive et un lien de don PayPal. D’après le code, le navigateur peut aussi télécharger un petit modèle de catégories depuis Hugging Face si les fichiers ne sont pas fournis. Les rapports d’erreur vont dans un journal local expurgé ; leur envoi à GitHub est à activer. Le projet dit n’afficher aucune publicité ; sa fenêtre de don propose de donner ou de voir plus tard.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit des déclarations du projet et d’une lecture partielle du code, pas d’un audit. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les auto-hébergeurs avec un serveur Docker ou un NAS** qui veulent un suivi privé du garde-manger et des péremptions.',
          '**Les foyers qui cuisinent avec ce qu’ils ont** et veulent une liste de courses partagée, des alertes de péremption et des recettes composées avec le stock.',
          '**Les utilisateurs de Home Assistant** qui veulent les données de péremption et de courses dans leur maison connectée ou dans un agent relié en MCP.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité de l’IA.** La reconnaissance des produits, la lecture des dates et les recettes n’ont pas été testées, avec aucun fournisseur ni modèle local.',
          '**Maturité.** Le projet a débuté en mars 2026, a un auteur principal et a beaucoup changé avec la 2.0 en novembre 2026 ; PromptQuorum n’a évalué ni sa stabilité ni sa sécurité.',
          '**Documentation de sécurité.** SECURITY.md indique encore 1.7.x comme branche prise en charge, alors que la version actuelle est la 2.3.5.',
          '**Affirmations sur les données.** « Pas de télémétrie » et « les données restent à la maison » sont des déclarations du projet ; le trafic n’a pas été inspecté.',
          '**Matériel.** Les chiffres de RAM du wiki n’ont pas été mesurés, ni la vitesse sur un petit appareil comme un Raspberry Pi.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        content: [
          'Le répertoire contient un autre test de la même couche maison connectée : un assistant vocal intégré à Home Assistant, la plateforme pour laquelle EverShelf propose une intégration. Le site du projet compare EverShelf à [Grocy](https://grocy.info), [Mealie](https://mealie.io) et [KitchenOwl](https://kitchenowl.org) ; ces gestionnaires de garde-manger et de recettes ne figurent pas dans le répertoire, et PromptQuorum n’a pas vérifié cette comparaison.',
        ],
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          { 'Application': '[Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)', 'Plateformes': 'Home Assistant, web, iOS, Android', 'Prix / licence': 'Gratuit / Apache-2.0', 'Différence clé': 'Commande vocale de la maison connectée, pas un suivi de garde-manger' },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre page.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'EverShelf est-il un LLM local ?',
            a: 'Non. C’est un gestionnaire de garde-manger écrit en PHP ; son IA est déléguée à Gemini, OpenAI ou à un serveur Llama que vous exploitez, et selon le site les fonctions de garde-manger marchent sans IA.',
          },
          {
            q: 'Comment sauvegarder mes données ?',
            a: 'Les réglages proposent un bouton de sauvegarde et une sauvegarde quotidienne tourne, mais le wiki précise qu’elle reste dans le volume de données : copiez-la ailleurs.',
          },
          {
            q: 'Fonctionne-t-il avec Home Assistant ou des agents d’IA ?',
            a: 'Le dépôt renvoie vers une intégration Home Assistant (ha-evershelf) et un serveur MCP pour agents ; PromptQuorum n’a testé ni l’un ni l’autre.',
          },
          {
            q: 'Fonctionne-t-il sur un téléphone ou une tablette ?',
            a: 'Il s’ouvre dans un navigateur et s’ajoute à l’écran d’accueil (l’appareil photo exige HTTPS) ; l’application kiosque Android vise les tablettes murales. Ni le site ni le README ne renvoient vers l’App Store ou Google Play.',
          },
          {
            q: 'Quelles langues l’interface prend-elle en charge ?',
            a: 'Le README cite l’italien, l’anglais, l’allemand, le français, l’espagnol et le chinois ; un lien comme ?lang=fr ouvre la langue voulue. On ajoute une langue en traduisant translations/en.json.',
          },
          {
            q: 'Quel modèle local EverShelf peut-il utiliser pour les photos ?',
            a: 'Un modèle qui accepte les images. Le fichier d’exemple prévoit llama3.2, qu’Ollama liste en texte seul ; réglez LLAMA_MODEL sur un modèle de vision comme llama3.2-vision (11B, environ 7,8 Go sur Ollama) et vérifiez que votre machine peut l’exécuter.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'EverShelf est un moyen gratuit et activement maintenu de suivre garde-manger, péremptions et courses sur un serveur à vous, avec une IA facultative. En revanche, il faut Docker et un fichier .env à modifier, l’IA est Gemini tant que vous ne la changez pas, les photos en local demandent un modèle de vision, le projet a moins d’un an et PromptQuorum n’a testé ni l’IA ni les promesses de confidentialité. Il convient aux foyers qui auto-hébergent déjà ; qui veut une application en un double-clic ou un assistant de langage devra chercher ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’EverShelf](https://evershelf.site) : fonctions, FAQ et déclaration de confidentialité, consulté le 19 décembre 2026.',
          '[EverShelf sur GitHub](https://github.com/dadaloop82/EverShelf) : README, journal des changements, versions, configuration d’exemple, politique de sécurité et code source, consultés le 19 décembre 2026.',
          '[Pages wiki du dépôt EverShelf](https://github.com/dadaloop82/EverShelf/tree/main/docs/wiki) : fonctions, installation et fournisseurs d’IA, consultées le 19 décembre 2026.',
          '[README du kiosque Android](https://github.com/dadaloop82/EverShelf/blob/main/evershelf-kiosk/README.md) : version minimale d’Android et téléchargement, consulté le 19 décembre 2026.',
          'Bibliothèque Ollama, [llama3.2](https://ollama.com/library/llama3.2) et [llama3.2-vision](https://ollama.com/library/llama3.2-vision) : types d’entrée acceptés, consultés le 19 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) — l’assistant vocal intégré à Home Assistant, pour lequel EverShelf propose une intégration.',
          '[Test d’Immich](/fr/power-local-llm/immich-review) — une autre application domestique auto-hébergée dont l’IA s’exécute sur votre propre serveur.',
          '[Répertoire de logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-01',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-05-01',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/evershelf-review-hero-ja.webp',
    title: 'EverShelfレビュー：AIを任意で使えるセルフホスト型パントリー管理アプリ',
    seoTitle: 'EverShelfレビュー：AI任意のセルフホスト型在庫管理',
    intro:
      'EverShelf は、自分でホストする無料のオープンソース在庫管理ツールです。バーコード読み取り、期限の管理、買い物リストを備え、AI 機能は任意で Gemini、OpenAI、または自分の Llama サーバーを使います。チャットや LLM のアプリではありません。本レビューは、公式サイト、GitHub リポジトリ、Wiki、設定ファイル、ソースコードの一部を 2026年12月19日に確認した内容に基づきます。',
    metaDescription:
      'EverShelfレビュー：バーコードスキャンと賞味期限アラートを備えた、MITライセンスの無料セルフホスト型パントリー管理アプリ。AIはGemini、OpenAI、Llamaで任意利用。',
    twitterDescription:
      'EverShelfレビュー：MITライセンスのセルフホスト型パントリー・賞味期限管理アプリで、AIは任意です。Dockerでの導入、動作要件、外部への通信、確認できなかった点を解説します。',
    audience:
      '自宅でパントリー管理アプリを運用したい個人や世帯向け。導入の手間、AIがどこで動くか、情報源が裏付けていない点を知りたい方が対象です。',
    readTime: '約9分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'EverShelf レビュー',
    targetKeywords: [
      'evershelf レビュー',
      'セルフホスト パントリー管理',
      '在庫管理アプリ docker',
      '賞味期限管理 セルフホスト',
      'grocy 代替',
      'パントリー管理 home assistant',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**EverShelf 2.3.5（2026年12月16日公開）は、自分でホストする MIT ライセンスの無料の食品在庫管理ツールで、AI は任意です。ローカルの Llama サーバーで写真機能を使うには画像対応モデルが必要です。既定の llama3.2 はテキスト専用です。** 実機テストはしていません。',
    quickAnswerTop: {
      ja: {
        question: 'EverShelfはパントリーのデータとAIを自分のサーバーに留めますか？',
        answer:
          'プロジェクトによれば、在庫データは自分のサーバーの SQLite データベースに保存されます。AI は別の話で、Gemini や OpenAI を選ぶとリクエストはその会社に送られます。自分のサーバーに向くのは Llama の設定だけで、その場合、写真機能には画像対応モデルが必要です。PromptQuorum は通信内容を確認していません。',
        bullets: [
          '無料でオープンソース（MIT）。公式サイトは「永久に無料」としており、有料プランの記載はありません。',
          'サーバーは Docker Compose で構築します。どのブラウザでも開け、ホーム画面に追加できます（スマホのカメラ利用には、Wiki が HTTPS を求めています）。',
          '任意のAndroidキオスクアプリで、壁掛けタブレットをキッチン用ディスプレイにできます。',
          'REST API、AIエージェント向けのMCPサーバー、Home Assistant連携がリポジトリからリンクされています。',
          '汎用の LLM アプリではありません。AI は商品の認識、期限の読み取り、献立作成、レシピ提案を行います。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'EverShelfとは', anchor: 'what-is-evershelf' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '始め方', anchor: 'getting-started' },
      { label: '主な機能', anchor: 'key-features' },
      { label: 'AI機能と実行場所', anchor: 'ai-features' },
      { label: 'データの流れとプライバシー', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替ツール', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'EverShelfは、在庫、賞味期限、買い物リストを管理するオープンソースのセルフホスト型パントリー管理アプリで、商品の認識やレシピ作成を助けるAIを任意で使えます。',
          },
          {
            type: 'plain-terms',
            text: '自宅のサーバーでEverShelfを動かし、スマートフォンのカメラで商品をスキャンすると、なくなりそうなものや期限が近いもの、買うべきものを教えてくれます。',
          },
        ],
        items: [
          '開発状況：バージョン 2.3.5 は 2026年12月16日に公開され、リポジトリの最終更新も同日のため、更新停止の警告は該当しません。開発は 2026年3月に始まりました。',
          '運営者：MIT ライセンスには作者として Stimpfl Daniel の名があります。コードは GitHub にあり、外部の貢献者も数名います。',
          '導入：README の Docker Compose 手順と、手で編集する .env ファイルが必要です。AI には提供元のキーか Llama サーバーのアドレスが要ります。',
          '料金：無料です。任意の寄付を募っており、有料プランはありません。',
          'ローカル AI の落とし穴：設定例の既定モデル llama3.2 はテキスト専用のため、写真機能には画像対応モデルが必要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、公式サイト、README、Wiki、設定例、ソースコードの一部、GitHub の活動を 2026年12月19日に確認した内容に基づきます。PromptQuorum は EverShelf をインストールしていないため、読み取り精度、AI の品質、速度は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-evershelf',
        title: 'EverShelfとは',
        content: [
          '**EverShelfは、パントリーに何があり、いつ期限が切れ、次に何を買うべきかを記録するセルフホスト型のWebアプリケーションです。** READMEは「self-hosted pantry manager — inventory, barcode scan, AI recipes, less waste」と紹介しています。PHPとSQLiteデータベース、シングルページのフロントエンドで作られ、コードはMITライセンスのオープンソースです。',
          'MIT ライセンスに記された作者は Stimpfl Daniel（GitHub：dadaloop82）で、ほかにも数名がコードを提供しています。バージョン 2.0.0（2026年11月12日）で設定画面が作り直され、待機画面のダッシュボード、常備薬の管理、棚卸しが追加されました。公式サイトによると、App Store にある Joshumi の同名 iOS アプリは無関係です。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '入手方法',
        content: [
          '**EverShelfは自分でインストールするサーバーです。文書化されている方法はDocker Composeで、スマートフォンやタブレットからはブラウザまたはAndroidキオスクアプリでアクセスします。**',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          { '項目': 'サーバー（Docker Compose）', '入手方法': '[READMEのクイックスタート](https://github.com/dadaloop82/EverShelf#-quick-start)：リポジトリをクローンし、.env.exampleを.envにコピーして、docker compose up -dを実行' },
          { '項目': 'ブラウザとスマートフォン', '入手方法': 'サーバーのアドレスをブラウザで開きます（付属のcomposeファイルではポート8080）。スマートフォンではホーム画面に追加' },
          { '項目': 'Androidキオスクタブレット', '入手方法': '[evershelf-kiosk.apk](https://github.com/dadaloop82/EverShelf/releases/download/kiosk-latest/evershelf-kiosk.apk)（バージョン 1.7.39、Android 7.0 以降）' },
          { '項目': 'Unraid', '入手方法': '[Community Applicationsのテンプレートとガイド](https://github.com/dadaloop82/EverShelf/blob/main/docs/wiki/Unraid.md)' },
          { '項目': '公式サイト', '入手方法': '[evershelf.site](https://evershelf.site)' },
          { '項目': 'プライバシーに関する記載', '入手方法': '[evershelf.site のPrivacyセクション](https://evershelf.site/#privacy)：トップページ上の短い説明で、独立したポリシー文書は見つかりませんでした' },
          { '項目': 'ソースコード', '入手方法': '[github.com/dadaloop82/EverShelf](https://github.com/dadaloop82/EverShelf)' },
          { '項目': 'デモ', '入手方法': '[evershelf.site/demo](https://evershelf.site/demo)：架空データで毎日リセット。デモでは AI 生成は無効です' },
        ],
        note: '確認したバージョン：2.3.5（GitHub リリースによると 2026年12月16日公開、リポジトリの最終更新と同日）。導入には端末操作、Docker、.env の手動編集が必要で、ダブルクリックで入るアプリではなく開発者向けの構成です。Android キオスク APK は別の版番号（1.7.39）です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Wiki は最低 RAM 256 MB、AI 機能を使うなら 512 MB 以上としています。これは EverShelf サーバー分で、言語モデルを動かす分は含みません。**',
        ],
        columns: ['項目', '情報源の記載'],
        rows: [
          { '項目': 'サーバー', '情報源の記載': 'Docker と Compose、または書き込み可能な data/ を持つ PHP（Wiki の記載は 8.2 以上と 8.0 以上の両方）' },
          { '項目': 'ストレージ', '情報源の記載': 'データボリューム内のSQLiteデータベース。内蔵バックアップも同じボリュームに保存されるため、別の場所にコピーしてください' },
          { '項目': 'メモリとCPU', '情報源の記載': 'Wiki：最低 256 MB、AI 利用時 512 MB 以上。CPU の記載なし' },
          { '項目': 'カメラ', '情報源の記載': 'ブラウザのカメラ（Wiki によると QuaggaJS）。スマホでは HTTPS が必要' },
          { '項目': 'キオスク', '情報源の記載': 'Android 7.0（API 24）以降。Bluetoothキッチンスケールへの対応は任意' },
          { '項目': 'AI', '情報源の記載': 'Gemini か OpenAI のキー、または Ollama などの OpenAI 互換サーバー。写真には画像対応モデル' },
          { '項目': 'ネットワーク', '情報源の記載': '信頼できる家庭内ネットワーク向け。外部公開には独自の認証（SECURITY.md）' },
        ],
        note: 'これらは README、Wiki、SECURITY.md の記載で、PromptQuorum はリソース使用量を計測していません。ローカルモデルには EverShelf サーバー本体よりずっと多くのメモリが必要です。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
          '**以下の手順はプロジェクトのREADMEに沿ったもので、PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'コードと設定テンプレートを取得する',
            whyItMatters: 'リポジトリをgit cloneし、プロジェクトのフォルダーで.env.exampleを.envにコピーします。',
          },
          {
            title: 'AIの設定を選ぶ',
            whyItMatters: '.envでAI_ENABLED=falseにするとAIなしで使えます。AIを使う場合はAI_PROVIDERをgemini、openai、llamaのいずれかにし、対応するキーまたはベースURLを追加します。',
          },
          {
            title: 'コンテナを起動する',
            whyItMatters: 'docker compose up -d を実行して http://localhost:8080 を開きます（スマホで読み取るには HTTPS を設定）。更新は docker compose pull のあと docker compose up -d です。',
          },
          {
            title: '端末をペアリングする',
            whyItMatters: '既定では初回起動時にアクセストークンが作られます。新しい端末は 30 分有効のワンタイムコードでペアリングします。コードはペアリング済み端末の「設定」「システム」「セキュリティ」かサーバーログに表示されます。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**以下はすべてプロジェクトのREADMEまたはWikiの記載であり、PromptQuorumは一つも検証していません。**',
        ],
        items: [
          '**在庫管理。** バーコードのスキャン、保管場所、賞味期限、開封済みの商品、お気に入り、CSVのインポートとエクスポート。',
          '**買い物。** 食品ロスを減らす数量を提案するスマート買い物リスト、手持ちを差し引いて不足分を追加するレシピ連携、任意のBring!同期。',
          '**料理。** 音声読み上げ付きの手順レシピ、タイマー、食品ロス対策のヒント。2.3.0 からは、アレルギー・食事制限・苦手な食材を登録する家族プロフィール対応の7日間の昼食・夕食プランも使えます。',
          '**アラートとカレンダー。** ntfy、JSON Webhook、Home Assistantによる期限通知と、GoogleカレンダーやAppleカレンダー向けのICSフィード。',
          '**連携。** REST API、MCP サーバー、別リポジトリの Home Assistant 連携、Telegram ボット、Fuel Mode 付き Health Bridge、Bluetooth はかりの中継に対応した Android キオスク。',
          '**常備薬と棚卸し。** バージョン 2 では、任意の常備薬管理、棚卸し、リスト、PDF に印刷できる月次レポートが追加されました。',
        ],
        note: 'README は英語で、画面の文言の一部をイタリア語のまま引用しています。',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'AI機能と実行場所',
        content: [
          '**AIプロバイダーは同時に一つだけ有効で、.envで選びます。Gemini、OpenAI、または自分で運用するOpenAI互換エンドポイントの「llama」で、AIをオフにすることもできます。**',
        ],
        items: [
          '**商品の認識。** AI がカメラ写真から商品を判別し、ほかの検索で見つからないバーコードについても問い合わせできます（設定例ではこの機能に Gemini のキーが挙げられています）。',
          '**期限の読み取り。** バーコードに期限は入っていません。EverShelf はまずラベル写真をローカルの Tesseract OCR で読み、日付が見つからない場合だけ AI 提供元に問い合わせます。',
          '**レシピ・献立・チャット。** AI が在庫からレシピと週の献立を作り、チャットもできます。プロジェクトによると、チャットのレシピは実際の在庫と照合されます。接続した Mealie からレシピを取り込むこともできます。',
          '**提供元。** 既定は Gemini です。OpenAI はベース URL とモデルを変更でき、Llama の設定は Ollama、llama.cpp、vLLM に対応します。ソースコードによると写真も Llama サーバーに送られるため、画像対応モデルが必要です。Ollama の一覧では既定の [llama3.2](https://ollama.com/library/llama3.2) はテキストのみ、[llama3.2-vision](https://ollama.com/library/llama3.2-vision) はテキストと画像に対応します。',
          '**コスト管理。** 設定例では Gemini の分類呼び出しを 1 日 40 回に制限し、トークン費用の見積もりもできます。',
        ],
        note: '以上はプロジェクトのファイルとソースコードに基づきます。PromptQuorum は EverShelf も、それと組み合わせたローカルモデルも動かしていません。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**公式サイトは、在庫と履歴は端末または自宅のサーバーに残り、AIは任意で、テレメトリーはないと説明しています。** アーキテクチャのメモにはdataフォルダー内のSQLiteデータベースが記され、セキュリティポリシーは信頼できる家庭内ネットワークを前提にしています。',
          '情報源に挙がる外部通信は、選んだ AI 提供元（Llama 設定を使わなければ Gemini か OpenAI）、バーコード用の Open Food Facts、価格目安の Open Prices、天気サービス、任意の Bring!、ntfy、Telegram、Google ドライブへのバックアップ、PayPal の寄付リンクです。コードによると、分類用の小さなモデルが同梱されていない場合、ブラウザが Hugging Face から取得することがあります。エラー報告は個人情報を伏せたローカルログに残り、GitHub への送信は任意で有効化します。広告は表示しないとされ、寄付の画面では寄付か後で決めるかを選びます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上はプロジェクト側の説明とコードの一部の確認であり、監査結果ではありません。PromptQuorum は通信内容を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**DockerサーバーやNASを持つセルフホスト派**で、プライベートなパントリーと賞味期限の管理を求める人。',
          '**パントリーにあるもので料理する世帯**で、共有の買い物リスト、期限アラート、手持ち食材のレシピがほしい人。',
          '**Home Assistantユーザー**で、期限や買い物のデータをスマートホームやMCP接続のエージェントで使いたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**AI の品質。** 商品認識、期限の読み取り、レシピの質は、どの提供元やローカルモデルでも試していません。',
          '**成熟度。** 2026年3月に始まった主作者一人のプロジェクトで、2026年11月の 2.0 で大きく変わりました。安定性と安全性は評価していません。',
          '**セキュリティ文書。** SECURITY.md はいまも 1.7.x を対応版としていますが、現在の最新版は 2.3.5 です。',
          '**データに関する説明。** 「テレメトリーなし」「データは自宅に残る」はプロジェクトの説明で、通信は検査していません。',
          '**必要なハードウェア。** Wiki の RAM の数値は実測しておらず、Raspberry Pi のような小型機での速度も確認していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        content: [
          'ディレクトリには、同じスマートホーム層でもう1件レビューがあります。EverShelfが連携を提供しているHome Assistant内の音声アシスタントです。プロジェクトの公式サイトは[Grocy](https://grocy.info)、[Mealie](https://mealie.io)、[KitchenOwl](https://kitchenowl.org)と比較していますが、これらのパントリー・レシピ管理ツールはディレクトリに掲載されておらず、PromptQuorumはその比較を検証していません。',
        ],
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)', '対応プラットフォーム': 'Home Assistant、Web、iOS、Android', '価格／ライセンス': '無料 / Apache-2.0', '主な違い': 'スマートホームの音声操作用で、パントリー管理ではない' },
        ],
        note: '各アプリの最新の価格、ライセンス、対応プラットフォームは、それぞれの公式ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'EverShelfはローカルLLMですか？',
            a: 'いいえ。PHPで書かれたパントリー管理アプリで、AIはGemini、OpenAI、または自分で運用するLlamaサーバーに任せます。公式サイトによると、パントリー機能はAIなしでも動作します。',
          },
          {
            q: 'データのバックアップはどうしますか？',
            a: '設定画面にバックアップのボタンがあり、毎日の自動バックアップもあります。ただし Wiki によると内蔵バックアップはデータボリューム内に残るため、外へコピーしてください。',
          },
          {
            q: 'Home AssistantやAIエージェントと連携できますか？',
            a: 'リポジトリにはHome Assistant連携（ha-evershelf）とエージェント向けMCPサーバーへのリンクがあります。PromptQuorumはどちらも検証していません。',
          },
          {
            q: 'スマートフォンやタブレットで使えますか？',
            a: 'ブラウザで開き、ホーム画面に追加できます（カメラには HTTPS が必要）。Android のキオスクアプリは壁掛けタブレット向けです。公式サイトと README に App Store や Google Play へのリンクはありません。',
          },
          {
            q: 'どの言語に対応していますか？',
            a: 'README にはイタリア語、英語、ドイツ語、フランス語、スペイン語、中国語が挙げられ、日本語の画面はありません。?lang=de のようなリンクで言語を指定でき、translations/en.json を翻訳すれば言語を追加できます。',
          },
          {
            q: '写真の読み取りに使えるローカルモデルは？',
            a: '画像を入力できるモデルです。設定例の既定は llama3.2 ですが、Ollama ではテキスト専用とされています。LLAMA_MODEL を llama3.2-vision（11B、Ollama で約 7.8 GB）などの画像対応モデルにし、自分のマシンで動くか確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'EverShelf は、食品の在庫、期限、買い物を自分のサーバーで管理できる、開発が続いている無料の手段です。AI は任意です。一方で、Docker と .env の手動編集が必要で、AI は変更しなければ Gemini、ローカルで写真機能を使うには画像対応モデルが要り、開発開始から1年未満で、AI もプライバシーの説明も PromptQuorum は検証していません。すでにセルフホストしている家庭に向きます。ダブルクリックで使えるアプリや言語モデルのアシスタントを求める人には向きません。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[EverShelf 公式サイト](https://evershelf.site)：機能、FAQ、プライバシーの説明（2026年12月19日確認）。',
          '[EverShelf の GitHub](https://github.com/dadaloop82/EverShelf)：README、変更履歴、リリース、設定例、セキュリティ方針、ソースコード（2026年12月19日確認）。',
          '[リポジトリの Wiki](https://github.com/dadaloop82/EverShelf/tree/main/docs/wiki)：機能、インストール、AI 提供元（2026年12月19日確認）。',
          '[Android キオスクの README](https://github.com/dadaloop82/EverShelf/blob/main/evershelf-kiosk/README.md)：必要な Android の版とダウンロード（2026年12月19日確認）。',
          'Ollama ライブラリ [llama3.2](https://ollama.com/library/llama3.2) と [llama3.2-vision](https://ollama.com/library/llama3.2-vision)：対応する入力形式（2026年12月19日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Home Assistant Assistのレビュー](/ja/power-local-llm/home-assistant-assist-review) — EverShelfが連携を提供している、Home Assistant内蔵の音声アシスタント。',
          '[Immichのレビュー](/ja/power-local-llm/immich-review) — AIが自分のサーバー上で動く、もう一つのセルフホスト型の家庭向けアプリ。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-01',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-05-01',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/evershelf-review-hero-pt.webp',
    title: 'Análise do EverShelf: gerenciador de despensa auto-hospedado com IA opcional',
    seoTitle: 'Análise do EverShelf: despensa auto-hospedada, IA opcional',
    intro:
      'O EverShelf é um gerenciador de despensa gratuito e de código aberto que você hospeda por conta própria, com leitura de código de barras, controle de validade e listas de compras; os recursos de IA são opcionais e usam Gemini, OpenAI ou o seu próprio servidor Llama. Não é um app de chat nem um LLM. Esta análise reflete o site, o repositório no GitHub, a wiki, os arquivos de configuração e partes do código-fonte, conferidos em 19 de dezembro de 2026.',
    metaDescription:
      'Análise do EverShelf: despensa gratuita (licença MIT) que você mesmo hospeda, com leitura de código de barras, alertas de validade e IA opcional.',
    twitterDescription:
      'Análise do EverShelf: um controle de despensa e validade auto-hospedado, com licença MIT e IA opcional. Instalação com Docker, requisitos, conexões externas e o que não conseguimos verificar.',
    audience:
      'Pessoas e famílias que querem rodar o próprio controle de despensa e precisam saber o esforço de instalação, onde cada IA é executada e o que as fontes não confirmam.',
    readTime: '9 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do EverShelf',
    targetKeywords: [
      'análise evershelf',
      'gerenciador de despensa auto-hospedado',
      'app de despensa docker',
      'controle de validade auto-hospedado',
      'alternativa ao grocy',
      'app de despensa home assistant',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**O EverShelf 2.3.5 (16 de dezembro de 2026) é um gerenciador de despensa gratuito sob licença MIT que você hospeda; a IA é opcional. Com um servidor Llama local, os recursos com fotos exigem um modelo de visão: o padrão, llama3.2, aceita só texto.** Sem teste.',
    quickAnswerTop: {
      pt: {
        question: 'O EverShelf mantém os dados da sua despensa e a IA no seu próprio servidor?',
        answer:
          'O inventário sim, segundo o projeto: ele fica num banco SQLite no seu servidor. A IA é outra coisa: com Gemini ou OpenAI, os pedidos vão para essas empresas. Só a opção Llama aponta para um servidor seu, e aí os recursos com fotos precisam de um modelo com visão. O PromptQuorum não inspecionou o tráfego.',
        bullets: [
          'Gratuito e de código aberto (MIT); o site diz que é grátis para sempre e não lista nenhum plano premium.',
          'Servidor com Docker Compose; o app abre em qualquer navegador e pode ser adicionado à tela inicial (a wiki pede HTTPS para usar a câmera do celular).',
          'Um app de quiosque para Android, opcional, transforma um tablet de parede em um painel de cozinha.',
          'Uma API REST, um servidor MCP para agentes de IA e uma integração com o Home Assistant estão linkados no repositório.',
          'Não é um app de LLM genérico: a IA reconhece produtos, lê validades, planeja refeições e sugere receitas.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o EverShelf?', anchor: 'what-is-evershelf' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Principais recursos', anchor: 'key-features' },
      { label: 'Recursos de IA e onde eles rodam', anchor: 'ai-features' },
      { label: 'Fluxo de dados e privacidade', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O EverShelf é um gerenciador de despensa de código aberto e auto-hospedado que controla estoque, datas de validade e listas de compras, com assistentes de IA opcionais para reconhecer produtos e escrever receitas.',
          },
          {
            type: 'plain-terms',
            text: 'Você roda o EverShelf em um servidor doméstico, escaneia produtos com a câmera do celular, e ele avisa o que está acabando ou vencendo e o que comprar.',
          },
        ],
        items: [
          'Manutenção: a versão 2.3.5 saiu em 16 de dezembro de 2026, mesmo dia da última mudança no repositório, portanto não cabe aviso de projeto parado; o projeto começou em março de 2026.',
          'Responsável: a licença MIT cita Stimpfl Daniel como autor; o código está no GitHub e tem alguns colaboradores externos.',
          'Instalação: Docker Compose conforme o README e um arquivo .env editado à mão; a IA precisa de uma chave de provedor ou do endereço de um servidor Llama.',
          'Custo: gratuito; o projeto pede doações opcionais e não lista plano premium.',
          'Ressalva da IA local: o modelo Llama padrão, llama3.2, aceita só texto, então fotos exigem um modelo de visão.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site do projeto, no README, na wiki, na configuração de exemplo, em partes do código-fonte e na atividade no GitHub, conferidos em 19 de dezembro de 2026. O PromptQuorum não instalou o EverShelf, por isso não avalia a precisão da leitura, a qualidade da IA nem a velocidade.',
          },
        ],
      },
      overview: {
        id: 'what-is-evershelf',
        title: 'O que é o EverShelf?',
        content: [
          '**O EverShelf é um aplicativo web auto-hospedado que registra o que há na sua despensa, quando vence e o que comprar em seguida.** O README o descreve como “self-hosted pantry manager — inventory, barcode scan, AI recipes, less waste”; ele é escrito em PHP com banco SQLite e uma interface de página única, e o código é aberto sob a licença MIT.',
          'A licença MIT cita um autor, Stimpfl Daniel (GitHub: dadaloop82), e algumas outras pessoas contribuíram com código. A versão 2.0.0 (12 de novembro de 2026) refez as configurações e adicionou um painel na tela de descanso, uma farmácia doméstica e o balanço de estoque. O site do projeto informa que um app iOS da Joshumi na App Store usa o mesmo nome sem ligação com ele.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Onde obter',
        content: [
          '**O EverShelf é um servidor que você mesmo instala; o caminho documentado é o Docker Compose, e celulares e tablets o acessam pelo navegador ou pelo app de quiosque para Android.**',
        ],
        columns: ['Opção', 'Onde obter'],
        rows: [
          { 'Opção': 'Servidor (Docker Compose)', 'Onde obter': '[Início rápido do README](https://github.com/dadaloop82/EverShelf#-quick-start): clone o repositório, copie .env.example para .env e execute docker compose up -d' },
          { 'Opção': 'Navegador e celular', 'Onde obter': 'Abra o endereço do servidor no navegador (porta 8080 no arquivo compose fornecido); no celular, adicione à tela inicial' },
          { 'Opção': 'Tablet de quiosque Android', 'Onde obter': '[evershelf-kiosk.apk](https://github.com/dadaloop82/EverShelf/releases/download/kiosk-latest/evershelf-kiosk.apk) (versão 1.7.39, Android 7.0 ou superior)' },
          { 'Opção': 'Unraid', 'Onde obter': '[Modelo do Community Applications e guia](https://github.com/dadaloop82/EverShelf/blob/main/docs/wiki/Unraid.md)' },
          { 'Opção': 'Site oficial', 'Onde obter': '[evershelf.site](https://evershelf.site)' },
          { 'Opção': 'Aviso de privacidade', 'Onde obter': '[evershelf.site, seção Privacy](https://evershelf.site/#privacy): uma declaração curta na página inicial; não foi encontrado um documento de política separado' },
          { 'Opção': 'Código-fonte', 'Onde obter': '[github.com/dadaloop82/EverShelf](https://github.com/dadaloop82/EverShelf)' },
          { 'Opção': 'Demo', 'Onde obter': '[evershelf.site/demo](https://evershelf.site/demo): dados de exemplo, reiniciados diariamente; a geração por IA fica desligada na demo' },
        ],
        note: 'Versão analisada: 2.3.5, publicada em 16 de dezembro de 2026 segundo o release do GitHub, mesmo dia da última mudança no repositório. A instalação exige terminal, Docker e um arquivo .env editado à mão: é uma configuração de desenvolvedor, não de duplo clique. O APK de quiosque Android tem numeração própria (1.7.39).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**A wiki indica 256 MB de RAM no mínimo e 512 MB ou mais com recursos de IA; isso vale para o servidor EverShelf, não para rodar um modelo de linguagem.**',
        ],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          { 'Item': 'Servidor', 'O que dizem as fontes': 'Docker com Compose, ou PHP com a pasta data/ gravável; a wiki cita 8.2+ num ponto e 8.0+ noutro' },
          { 'Item': 'Armazenamento', 'O que dizem as fontes': 'Banco SQLite no volume de dados; o backup integrado fica nesse mesmo volume, então copie-o para outro lugar' },
          { 'Item': 'Memória e CPU', 'O que dizem as fontes': 'Wiki: mínimo 256 MB, 512 MB+ com IA; sem número de CPU' },
          { 'Item': 'Câmera', 'O que dizem as fontes': 'Câmera do navegador (QuaggaJS, segundo a wiki); no celular a wiki pede HTTPS' },
          { 'Item': 'Quiosque', 'O que dizem as fontes': 'Android 7.0 (API 24) ou superior; suporte opcional a balanças de cozinha Bluetooth' },
          { 'Item': 'IA', 'O que dizem as fontes': 'Chave Gemini ou OpenAI, ou servidor compatível com OpenAI como o Ollama; fotos pedem visão' },
          { 'Item': 'Rede', 'O que dizem as fontes': 'Rede doméstica confiável; para acesso pela internet, sua própria autenticação (SECURITY.md)' },
        ],
        note: 'Esses itens vêm do README, da wiki e do SECURITY.md; o PromptQuorum não mediu o consumo de recursos. Um modelo local precisa de muito mais memória que o próprio servidor EverShelf.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**Estes passos seguem o README do projeto; a PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Obtenha o código e o modelo de configuração',
            whyItMatters: 'Execute git clone do repositório e copie .env.example para .env na pasta do projeto.',
          },
          {
            title: 'Escolha a configuração de IA',
            whyItMatters: 'No .env, defina AI_ENABLED=false para usar sem IA, ou ajuste AI_PROVIDER para gemini, openai ou llama e adicione a chave ou a URL base correspondente.',
          },
          {
            title: 'Inicie o contêiner',
            whyItMatters: 'Execute docker compose up -d e abra http://localhost:8080 (configure HTTPS para escanear pelo celular); para atualizar, docker compose pull e depois docker compose up -d.',
          },
          {
            title: 'Pareie seus dispositivos',
            whyItMatters: 'Por padrão, a primeira inicialização cria um token de acesso; novos aparelhos são pareados com um código de uso único, válido por 30 minutos, exibido em Configurações, Sistema, Segurança de um aparelho pareado ou no log do servidor.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Principais recursos',
        content: [
          '**Tudo o que segue vem do README ou da wiki do projeto; a PromptQuorum não testou nada.**',
        ],
        items: [
          '**Estoque.** Leitura de código de barras, locais de armazenamento, datas de validade, embalagens abertas, favoritos e importação e exportação em CSV.',
          '**Compras.** Uma lista de compras inteligente com quantidades contra o desperdício, receitas que adicionam os ingredientes que faltam depois de descontar o que você tem e sincronização opcional com o Bring!.',
          '**Cozinha.** Receitas passo a passo com instruções faladas, temporizadores e dicas contra o desperdício; desde a 2.3.0, um plano de almoços e jantares para sete dias com perfis da casa para alergias, dietas e alimentos rejeitados.',
          '**Alertas e calendário.** Notificações de validade por ntfy, webhook JSON ou Home Assistant, além de um feed ICS para Google ou Apple Calendar.',
          '**Integrações.** API REST, servidor MCP, integração com Home Assistant em repositório separado, bot do Telegram, Health Bridge com Fuel Mode e o quiosque Android com gateway para balança Bluetooth.',
          '**Farmácia e balanço.** A versão 2 adiciona uma farmácia doméstica opcional, balanço de estoque, listas e um relatório mensal que pode ser impresso em PDF.',
        ],
        note: 'O README está em inglês e cita alguns textos da interface em italiano.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'Recursos de IA e onde eles rodam',
        content: [
          '**Apenas um provedor de IA fica ativo por vez, escolhido no .env: Gemini, OpenAI ou “llama”, um endpoint compatível com OpenAI que você mesmo opera; a IA também pode ser desligada.**',
        ],
        items: [
          '**Reconhecimento de produtos.** A IA identifica um produto por foto e pode ser consultada sobre códigos de barras que outras buscas não encontram (o arquivo de exemplo menciona uma chave Gemini para isso).',
          '**Datas de validade.** O código de barras não traz a data. O EverShelf lê primeiro a foto do rótulo com o OCR local Tesseract e só consulta o provedor de IA se não achar data.',
          '**Receitas, planejamento e chat.** A IA cria receitas e planos semanais a partir da despensa e oferece um chat; segundo o projeto, as receitas do chat são conferidas com o estoque atual. Elas também podem vir de uma instância Mealie conectada.',
          '**Provedores.** O Gemini é o padrão; na OpenAI dá para mudar a URL base e o modelo; a opção Llama abrange Ollama, llama.cpp ou vLLM. Pelo código-fonte, as fotos também vão ao servidor Llama, que precisa de um modelo de visão: o Ollama lista o [llama3.2](https://ollama.com/library/llama3.2), o padrão, só com texto e o [llama3.2-vision](https://ollama.com/library/llama3.2-vision) com texto e imagem.',
          '**Controle de custos.** O arquivo de exemplo limita a 40 por dia as chamadas de classificação ao Gemini e pode estimar o custo em tokens.',
        ],
        note: 'Esses pontos vêm dos arquivos e do código do projeto. O PromptQuorum não executou o EverShelf nem um modelo local com ele.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O site afirma que o estoque e o histórico ficam no seu dispositivo ou servidor doméstico, que a IA é opcional e que não há telemetria.** As notas de arquitetura descrevem um banco SQLite na pasta de dados, e a política de segurança parte de uma rede doméstica confiável.',
          'Pedidos externos citados nas fontes: o provedor de IA escolhido (Gemini ou OpenAI, salvo na opção Llama), Open Food Facts para códigos de barras, Open Prices para estimar preços, um serviço de clima e serviços opcionais como Bring!, ntfy, Telegram, backup no Google Drive e um link de doação via PayPal. Pelo código, o navegador também pode baixar do Hugging Face um pequeno modelo de categorias quando os arquivos não vêm incluídos. Relatórios de erro vão para um log local com dados ocultados, e o envio ao GitHub precisa ser ativado. O projeto diz não exibir publicidade; a janela de doação oferece doar ou decidir depois.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto e uma leitura de partes do código, não resultados de auditoria. O PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem hospeda os próprios serviços com um servidor Docker ou NAS** e quer um controle privado de despensa e validade.',
          '**Famílias que cozinham com o que têm** e querem lista de compras compartilhada, alertas de validade e receitas feitas com o que está à mão.',
          '**Usuários do Home Assistant** que querem os dados de validade e compras na casa inteligente ou em um agente conectado por MCP.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade da IA.** Reconhecimento de produtos, leitura de validades e receitas não foram testados, com nenhum provedor ou modelo local.',
          '**Maturidade.** O projeto começou em março de 2026, tem um autor principal e mudou muito com a 2.0 em novembro de 2026; o PromptQuorum não avaliou estabilidade nem segurança.',
          '**Documentação de segurança.** O SECURITY.md ainda lista 1.7.x como linha suportada, embora a versão atual seja a 2.3.5.',
          '**Afirmações sobre dados.** “Sem telemetria” e “os dados ficam em casa” são declarações do projeto; o tráfego não foi inspecionado.',
          '**Hardware.** Os números de RAM da wiki não foram medidos, nem a velocidade num aparelho pequeno como um Raspberry Pi.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        content: [
          'O diretório tem outra análise da mesma camada de casa inteligente: um assistente de voz dentro do Home Assistant, a plataforma para a qual o EverShelf oferece uma integração. O site do próprio projeto compara o EverShelf com [Grocy](https://grocy.info), [Mealie](https://mealie.io) e [KitchenOwl](https://kitchenowl.org); esses gerenciadores de despensa e receitas não estão no diretório, e a PromptQuorum não verificou essa comparação.',
        ],
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)', 'Plataformas': 'Home Assistant, web, iOS, Android', 'Preço / licença': 'Grátis / Apache-2.0', 'Diferença principal': 'Controle por voz da casa inteligente, não um controle de despensa' },
        ],
        note: 'Confirme o preço, a licença e as plataformas atuais de cada app na própria página dele.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O EverShelf é um LLM local?',
            a: 'Não. É um gerenciador de despensa escrito em PHP; a IA é delegada ao Gemini, à OpenAI ou a um servidor Llama que você opera, e segundo o site os recursos de despensa funcionam sem IA.',
          },
          {
            q: 'Como faço backup dos meus dados?',
            a: 'As configurações têm um botão de backup e há um backup diário, mas a wiki diz que o backup interno fica no volume de dados: copie-o para fora.',
          },
          {
            q: 'Funciona com o Home Assistant ou com agentes de IA?',
            a: 'O repositório linka uma integração com o Home Assistant (ha-evershelf) e um servidor MCP para agentes; a PromptQuorum não testou nenhum dos dois.',
          },
          {
            q: 'Funciona em celular ou tablet?',
            a: 'Abre no navegador e pode ir para a tela inicial (a câmera exige HTTPS); o app de quiosque Android é pensado para tablets na parede. O site e o README não têm link para App Store ou Google Play.',
          },
          {
            q: 'Quais idiomas a interface suporta?',
            a: 'O README cita italiano, inglês, alemão, francês, espanhol e chinês; não há português. Um link como ?lang=es abre o idioma, e novos idiomas são criados traduzindo translations/en.json.',
          },
          {
            q: 'Que modelo local o EverShelf pode usar para fotos?',
            a: 'Um que aceite imagens. O arquivo de exemplo usa llama3.2 por padrão, que o Ollama lista só com texto; defina LLAMA_MODEL com um modelo de visão como llama3.2-vision (11B, cerca de 7,8 GB no Ollama) e confira se sua máquina consegue rodá-lo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'O EverShelf é uma forma gratuita e ativamente mantida de controlar despensa, validades e compras num servidor seu, com IA opcional. Em contrapartida, exige Docker e um arquivo .env editado à mão, a IA é o Gemini a menos que você mude, fotos em modo local pedem um modelo de visão, o projeto tem menos de um ano e o PromptQuorum não testou nem a IA nem as promessas de privacidade. Serve a casas que já hospedam os próprios serviços; quem quer um app de duplo clique ou um assistente de linguagem deve procurar outra opção.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do EverShelf](https://evershelf.site): recursos, perguntas frequentes e declaração de privacidade, conferido em 19 de dezembro de 2026.',
          '[EverShelf no GitHub](https://github.com/dadaloop82/EverShelf): README, changelog, releases, configuração de exemplo, política de segurança e código-fonte, conferidos em 19 de dezembro de 2026.',
          '[Wiki no repositório do EverShelf](https://github.com/dadaloop82/EverShelf/tree/main/docs/wiki): recursos, instalação e provedores de IA, conferida em 19 de dezembro de 2026.',
          '[README do quiosque Android](https://github.com/dadaloop82/EverShelf/blob/main/evershelf-kiosk/README.md): versão mínima do Android e download, conferido em 19 de dezembro de 2026.',
          'Biblioteca do Ollama, [llama3.2](https://ollama.com/library/llama3.2) e [llama3.2-vision](https://ollama.com/library/llama3.2-vision): tipos de entrada aceitos, conferidos em 19 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) — o assistente de voz integrado ao Home Assistant, para o qual o EverShelf oferece uma integração.',
          '[Análise do Immich](/pt/power-local-llm/immich-review) — outro app doméstico auto-hospedado cuja IA roda no seu próprio servidor.',
          '[Diretório de software para LLMs locais](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-01',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-05-01',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/evershelf-review-hero-ar.webp',
    title: 'مراجعة EverShelf: مدير مخزن طعام مستضاف ذاتيًا مع ذكاء اصطناعي اختياري',
    seoTitle: 'مراجعة EverShelf: مخزن طعام مستضاف ذاتيًا بذكاء اختياري',
    intro:
      'EverShelf مدير مخزون مطبخ مجاني مفتوح المصدر تستضيفه بنفسك، مع مسح الرموز الشريطية وتتبع تواريخ الانتهاء وقوائم التسوق؛ ميزات الذكاء الاصطناعي اختيارية وتعمل عبر Gemini أو OpenAI أو خادم Llama خاص بك. وهو ليس تطبيق دردشة ولا تطبيق LLM. تستند هذه المراجعة إلى الموقع ومستودع GitHub والويكي وملفات الإعداد وأجزاء من الشيفرة المصدرية كما فُحصت في 19 ديسمبر 2026.',
    metaDescription:
      'مراجعة EverShelf: مدير مخزن طعام مجاني برخصة MIT تستضيفه بنفسك، مع مسح الباركود وتنبيهات الانتهاء وذكاء اصطناعي اختياري عبر Gemini أو OpenAI أو Llama.',
    twitterDescription:
      'مراجعة EverShelf: أداة مستضافة ذاتيًا برخصة MIT لتتبّع المخزن وتواريخ الانتهاء، والذكاء الاصطناعي فيها اختياري. التثبيت عبر Docker والمتطلبات والطلبات الخارجية وما لم نتمكن من التحقق منه.',
    audience:
      'الأفراد والأسر الذين يريدون تشغيل أداة خاصة بهم لإدارة المخزن، ويحتاجون إلى معرفة جهد التثبيت وأين يعمل الذكاء الاصطناعي وما لا تؤكده المصادر.',
    readTime: 'قراءة 9 دقائق',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة EverShelf',
    targetKeywords: [
      'مراجعة evershelf',
      'مدير مخزن طعام مستضاف ذاتيا',
      'تطبيق مخزن طعام docker',
      'تتبع تاريخ الانتهاء مستضاف ذاتيا',
      'بديل grocy',
      'تطبيق مخزن طعام home assistant',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**EverShelf 2.3.5 (16 ديسمبر 2026) مدير مؤن مجاني برخصة MIT تستضيفه بنفسك، والذكاء الاصطناعي اختياري. مع خادم Llama محلي تحتاج ميزات الصور إلى نموذج يدعم الرؤية: النموذج الافتراضي llama3.2 نصي فقط.** لم نختبره.',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي EverShelf بيانات مخزنك والذكاء الاصطناعي على خادمك الخاص؟',
        answer:
          'المخزون نعم، بحسب المشروع: فهو في قاعدة SQLite على خادمك. أما الذكاء الاصطناعي فمنفصل: مع Gemini أو OpenAI تذهب الطلبات إلى هاتين الشركتين. خيار Llama وحده يشير إلى خادم تديره أنت، وحينها تحتاج ميزات الصور إلى نموذج يدعم الرؤية. لم يفحص PromptQuorum حركة الشبكة.',
        bullets: [
          'مجاني ومفتوح المصدر (MIT)؛ ويصفه الموقع بأنه مجاني دائمًا ولا يذكر أي باقة مدفوعة.',
          'الخادم عبر Docker Compose؛ يعمل التطبيق في أي متصفح ويمكن إضافته إلى الشاشة الرئيسية (يشترط الويكي HTTPS لاستخدام كاميرا الهاتف).',
          'تطبيق كشك اختياري لنظام Android يحوّل لوحًا مثبتًا على الحائط إلى شاشة مطبخ.',
          'تتوفر في المستودع روابط إلى واجهة REST API وخادم MCP لوكلاء الذكاء الاصطناعي وتكامل مع Home Assistant.',
          'ليس تطبيق LLM عامًا: يتعرف الذكاء الاصطناعي على المنتجات ويقرأ تواريخ الانتهاء ويخطط الوجبات ويقترح الوصفات.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو EverShelf؟', anchor: 'what-is-evershelf' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات الرئيسية', anchor: 'key-features' },
      { label: 'ميزات الذكاء الاصطناعي وأين تعمل', anchor: 'ai-features' },
      { label: 'تدفق البيانات والخصوصية', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'EverShelf مدير مخزن طعام مفتوح المصدر ومستضاف ذاتيًا يتتبع المخزون وتواريخ الانتهاء وقوائم التسوق، مع مساعدات ذكاء اصطناعي اختيارية للتعرف على المنتجات وكتابة الوصفات.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّل EverShelf على خادم منزلي وتمسح المنتجات بكاميرا الهاتف، فيخبرك بما يوشك على النفاد أو الانتهاء وبما عليك شراؤه.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 2.3.5 في 16 ديسمبر 2026، وهو يوم آخر تغيير في المستودع، فلا ينطبق تحذير توقف المشروع؛ بدأ المشروع في مارس 2026.',
          'المشغّل: تذكر رخصة MIT اسم Stimpfl Daniel مؤلفًا؛ الشيفرة على GitHub ولها بضعة مساهمين من خارجه.',
          'الإعداد: Docker Compose وفق ملف README مع ملف .env يُعدَّل يدويًا؛ ويحتاج الذكاء الاصطناعي إلى مفتاح مزود أو عنوان خادم Llama.',
          'التكلفة: مجاني؛ يطلب المشروع تبرعات اختيارية ولا يعرض فئة مدفوعة.',
          'عقبة الذكاء المحلي: نموذج Llama الافتراضي llama3.2 نصي فقط، لذا تحتاج ميزات الصور إلى نموذج رؤية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى موقع المشروع وملف README والويكي وملف الإعداد النموذجي وأجزاء من الشيفرة ونشاط GitHub، كما فُحصت في 19 ديسمبر 2026. لم يثبّت PromptQuorum برنامج EverShelf، لذا لم تُقيَّم دقة المسح ولا جودة الذكاء الاصطناعي ولا السرعة.',
          },
        ],
      },
      overview: {
        id: 'what-is-evershelf',
        title: 'ما هو EverShelf؟',
        content: [
          '**EverShelf تطبيق ويب مستضاف ذاتيًا يسجّل ما في مخزنك ومتى ينتهي وما الذي يجب شراؤه بعد ذلك.** يصفه README بأنه "self-hosted pantry manager — inventory, barcode scan, AI recipes, less waste"؛ وهو مكتوب بلغة PHP مع قاعدة بيانات SQLite وواجهة أمامية من صفحة واحدة، وشيفرته مفتوحة المصدر برخصة MIT.',
          'تذكر رخصة MIT مؤلفًا واحدًا هو Stimpfl Daniel (على GitHub: ‏dadaloop82)، وساهم بضعة آخرين بالشيفرة. أعاد الإصدار 2.0.0 (12 نوفمبر 2026) بناء الإعدادات وأضاف لوحة على شاشة الخمول وخزانة أدوية وجرد المخزون. ويذكر موقع المشروع أن تطبيق iOS من Joshumi في App Store يحمل الاسم نفسه ولا صلة له به.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'كيف تحصل عليه',
        content: [
          '**EverShelf خادم تثبّته بنفسك؛ والطريق الموثّق هو Docker Compose، وتصل إليه الهواتف واللوحات عبر المتصفح أو تطبيق الكشك لنظام Android.**',
        ],
        columns: ['الخيار', 'مصدر الحصول عليه'],
        rows: [
          { 'الخيار': 'الخادم (Docker Compose)', 'مصدر الحصول عليه': '[البدء السريع في README](https://github.com/dadaloop82/EverShelf#-quick-start): انسخ المستودع بـ git clone، ثم انسخ .env.example إلى .env، ثم شغّل docker compose up -d' },
          { 'الخيار': 'المتصفح والهاتف', 'مصدر الحصول عليه': 'افتح عنوان الخادم في المتصفح (المنفذ 8080 في ملف compose المرفق)؛ وعلى الهاتف أضفه إلى الشاشة الرئيسية' },
          { 'الخيار': 'لوح كشك Android', 'مصدر الحصول عليه': '[evershelf-kiosk.apk](https://github.com/dadaloop82/EverShelf/releases/download/kiosk-latest/evershelf-kiosk.apk) (الإصدار 1.7.39، Android 7.0 أو أحدث)' },
          { 'الخيار': 'Unraid', 'مصدر الحصول عليه': '[قالب Community Applications ودليله](https://github.com/dadaloop82/EverShelf/blob/main/docs/wiki/Unraid.md)' },
          { 'الخيار': 'الموقع الرسمي', 'مصدر الحصول عليه': '[evershelf.site](https://evershelf.site)' },
          { 'الخيار': 'بيان الخصوصية', 'مصدر الحصول عليه': '[evershelf.site، قسم Privacy](https://evershelf.site/#privacy): بيان قصير في الصفحة الرئيسية؛ ولم نجد وثيقة سياسة منفصلة' },
          { 'الخيار': 'الشيفرة المصدرية', 'مصدر الحصول عليه': '[github.com/dadaloop82/EverShelf](https://github.com/dadaloop82/EverShelf)' },
          { 'الخيار': 'عرض تجريبي', 'مصدر الحصول عليه': '[evershelf.site/demo](https://evershelf.site/demo): بيانات تجريبية تُعاد يوميًا؛ التوليد بالذكاء الاصطناعي معطّل في وضع العرض' },
        ],
        note: 'الإصدار المراجَع: 2.3.5، نُشر في 16 ديسمبر 2026 بحسب إصدار GitHub، وهو يوم آخر تغيير في المستودع. يتطلب التثبيت طرفية وDocker وتعديل ملف .env يدويًا، فهو إعداد للمطورين لا تثبيت بنقرة مزدوجة. لملف APK الخاص بكشك Android ترقيم مستقل (1.7.39).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يذكر الويكي 256 ميغابايت من الذاكرة حدًا أدنى و512 أو أكثر مع ميزات الذكاء الاصطناعي؛ وهذا لخادم EverShelf لا لتشغيل نموذج لغوي.**',
        ],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          { 'البند': 'الخادم', 'ما تقوله المصادر': 'Docker مع Compose أو PHP مع مجلد data/ قابل للكتابة؛ الويكي يذكر 8.2+ و8.0+' },
          { 'البند': 'التخزين', 'ما تقوله المصادر': 'قاعدة بيانات SQLite في وحدة تخزين البيانات؛ والنسخة الاحتياطية المدمجة تُحفظ في الوحدة نفسها، فانسخها إلى مكان آخر' },
          { 'البند': 'الذاكرة والمعالج', 'ما تقوله المصادر': 'الويكي: 256 MB حدًا أدنى و512+ مع الذكاء؛ لا رقم للمعالج' },
          { 'البند': 'الكاميرا', 'ما تقوله المصادر': 'كاميرا المتصفح (QuaggaJS بحسب الويكي)؛ على الهاتف يشترط HTTPS' },
          { 'البند': 'الكشك', 'ما تقوله المصادر': 'Android 7.0 (API 24) أو أحدث؛ مع دعم اختياري لموازين المطبخ عبر Bluetooth' },
          { 'البند': 'الذكاء الاصطناعي', 'ما تقوله المصادر': 'مفتاح Gemini أو OpenAI، أو خادم متوافق مع OpenAI مثل Ollama؛ الصور تحتاج نموذج رؤية' },
          { 'البند': 'الشبكة', 'ما تقوله المصادر': 'شبكة منزلية موثوقة؛ وللوصول عبر الإنترنت مصادقة خاصة بك (SECURITY.md)' },
        ],
        note: 'هذه البنود من README والويكي وSECURITY.md؛ ولم يقِس PromptQuorum استهلاك الموارد. يحتاج النموذج المحلي ذاكرة أكبر بكثير من خادم EverShelf نفسه.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**تتبع هذه الخطوات README الخاص بالمشروع؛ ولم تنفّذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'احصل على الشيفرة وقالب الإعداد',
            whyItMatters: 'نفّذ git clone للمستودع، ثم انسخ .env.example إلى .env داخل مجلد المشروع.',
          },
          {
            title: 'اختر إعداد الذكاء الاصطناعي',
            whyItMatters: 'في .env اضبط AI_ENABLED=false للعمل من دون ذكاء اصطناعي، أو اضبط AI_PROVIDER على gemini أو openai أو llama وأضف المفتاح أو عنوان URL الأساسي المناسب.',
          },
          {
            title: 'شغّل الحاوية',
            whyItMatters: 'شغّل docker compose up -d وافتح http://localhost:8080 (اضبط HTTPS للمسح من الهاتف)؛ وللتحديث نفّذ docker compose pull ثم docker compose up -d.',
          },
          {
            title: 'اقرن أجهزتك',
            whyItMatters: 'افتراضيًا ينشئ أول تشغيل رمز وصول؛ وتُقرن الأجهزة الجديدة برمز لمرة واحدة صالح 30 دقيقة، يظهر في الإعدادات ثم النظام ثم الأمان على جهاز مقترن أو في سجل الخادم.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات الرئيسية',
        content: [
          '**كل ما يلي مأخوذ من README أو ويكي المشروع؛ ولم تختبر PromptQuorum أيًّا منه.**',
        ],
        items: [
          '**المخزون.** مسح الباركود، وأماكن التخزين، وتواريخ الانتهاء، والعبوات المفتوحة، والمفضلة، واستيراد CSV وتصديره.',
          '**التسوق.** قائمة تسوق ذكية بكميات تحدّ من الهدر، ووصفات تضيف المكوّنات الناقصة بعد خصم ما لديك، ومزامنة اختيارية مع Bring!.',
          '**الطبخ.** وصفات خطوة بخطوة بتعليمات منطوقة ومؤقتات ونصائح لتقليل الهدر؛ ومنذ 2.3.0 خطة غداء وعشاء لسبعة أيام مع ملفات لأفراد الأسرة (الحساسية والحمية وما لا يحبونه).',
          '**التنبيهات والتقويم.** إشعارات الانتهاء عبر ntfy أو webhook بصيغة JSON أو Home Assistant، إضافة إلى موجز ICS لتقويم Google أو Apple.',
          '**عمليات التكامل.** واجهة REST وخادم MCP وتكامل Home Assistant في مستودع منفصل وبوت Telegram وHealth Bridge مع Fuel Mode وكشك Android مع بوابة لميزان Bluetooth.',
          '**خزانة الأدوية والجرد.** يضيف الإصدار 2 خزانة أدوية اختيارية وجرد المخزون وقوائم وتقريرًا شهريًا يمكن طباعته بصيغة PDF.',
        ],
        note: 'ملف README بالإنجليزية ويقتبس بعض نصوص الواجهة بالإيطالية.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'ميزات الذكاء الاصطناعي وأين تعمل',
        content: [
          '**يعمل مزوّد ذكاء اصطناعي واحد فقط في كل مرة ويُختار في ملف .env: Gemini أو OpenAI أو "llama"، وهي نقطة اتصال متوافقة مع OpenAI تديرها بنفسك؛ ويمكن أيضًا إيقاف الذكاء الاصطناعي.**',
        ],
        items: [
          '**التعرف على المنتجات.** يحدد الذكاء الاصطناعي المنتج من صورة، ويمكن سؤاله عن رموز شريطية لا تجدها عمليات البحث الأخرى (يذكر الملف النموذجي مفتاح Gemini لهذا).',
          '**تواريخ الانتهاء.** الرمز الشريطي لا يحمل التاريخ. يقرأ EverShelf صورة الملصق أولًا بمحرك Tesseract المحلي، ولا يسأل مزود الذكاء الاصطناعي إلا إذا لم يجد تاريخًا.',
          '**الوصفات والتخطيط والدردشة.** يكتب الذكاء الاصطناعي وصفات وخططًا أسبوعية من المخزون ويوفر دردشة؛ ويقول المشروع إن وصفات الدردشة تُفحص مقابل المخزون الفعلي. ويمكن جلب الوصفات من نسخة Mealie متصلة.',
          '**المزودون.** Gemini هو الافتراضي؛ وفي OpenAI يمكن تغيير عنوان الأساس والنموذج؛ وخيار Llama يشمل Ollama وllama.cpp وvLLM. بحسب الشيفرة تُرسل الصور أيضًا إلى خادم Llama، لذا يلزمه نموذج رؤية: يدرج Ollama النموذج الافتراضي [llama3.2](https://ollama.com/library/llama3.2) للنص فقط و[llama3.2-vision](https://ollama.com/library/llama3.2-vision) للنص والصورة.',
          '**ضبط التكلفة.** يحدد الملف النموذجي سقفًا يوميًا قدره 40 استدعاء تصنيف من Gemini ويمكنه تقدير تكلفة الرموز.',
        ],
        note: 'هذه النقاط من ملفات المشروع وشيفرته. لم يشغّل PromptQuorum برنامج EverShelf ولا أي نموذج محلي معه.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يذكر الموقع أن المخزون والسجل يبقيان على جهازك أو خادمك المنزلي، وأن الذكاء الاصطناعي اختياري، وأنه لا توجد قياسات عن بُعد.** وتصف ملاحظات البنية قاعدة بيانات SQLite في مجلد البيانات، وتفترض سياسة الأمان شبكة منزلية موثوقة.',
          'الطلبات الخارجية المذكورة في المصادر: مزود الذكاء الاصطناعي المختار (Gemini أو OpenAI ما لم تستخدم خيار Llama)، وOpen Food Facts للرموز الشريطية، وOpen Prices لتقدير الأسعار، وخدمة طقس، وخدمات اختيارية مثل Bring! وntfy وTelegram والنسخ إلى Google Drive ورابط تبرع عبر PayPal. وبحسب الشيفرة قد يحمّل المتصفح نموذج تصنيف صغيرًا من Hugging Face إذا لم تكن ملفاته مضمّنة. تُحفظ تقارير الأخطاء في سجل محلي منقّح، وإرسالها إلى GitHub يتطلب تفعيلًا. ويقول المشروع إنه لا يعرض إعلانات، ونافذة التبرع تخيّرك بين التبرع أو التأجيل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع مع قراءة لأجزاء من الشيفرة، وليست نتائج تدقيق. لم يفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يستضيفون خدماتهم بأنفسهم على خادم Docker أو NAS** ويريدون أداة خاصة لتتبّع المخزن وتواريخ الانتهاء.',
          '**الأسر التي تطبخ مما في مخزنها** وتريد قائمة تسوق مشتركة وتنبيهات انتهاء ووصفات من المكوّنات المتوفرة.',
          '**مستخدمو Home Assistant** الذين يريدون بيانات الانتهاء والتسوق في منزلهم الذكي أو في وكيل متصل عبر MCP.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الذكاء الاصطناعي.** لم يُختبر التعرف على المنتجات ولا قراءة التواريخ ولا الوصفات، مع أي مزود أو نموذج محلي.',
          '**النضج.** بدأ المشروع في مارس 2026 وله مؤلف رئيسي واحد وتغير كثيرًا مع 2.0 في نوفمبر 2026؛ ولم يقيّم PromptQuorum استقراره أو أمانه.',
          '**وثائق الأمان.** ما زال SECURITY.md يذكر 1.7.x خطًا مدعومًا، مع أن الإصدار الحالي 2.3.5.',
          '**ادعاءات البيانات.** عبارتا "لا قياسات عن بُعد" و"البيانات تبقى في البيت" من أقوال المشروع؛ ولم نفحص حركة الشبكة.',
          '**العتاد.** لم تُقس أرقام الذاكرة في الويكي، ولم تُفحص السرعة على جهاز صغير مثل Raspberry Pi.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        content: [
          'في الدليل مراجعة أخرى ضمن طبقة المنزل الذكي نفسها: مساعد صوتي داخل Home Assistant، المنصة التي يوفّر لها EverShelf تكاملًا. ويقارن موقع المشروع نفسه بين EverShelf و[Grocy](https://grocy.info) و[Mealie](https://mealie.io) و[KitchenOwl](https://kitchenowl.org)؛ وأدوات إدارة المخزن والوصفات هذه ليست في الدليل، ولم تتحقق PromptQuorum من تلك المقارنة.',
        ],
        columns: ['التطبيق', 'المنصات', 'السعر / الرخصة', 'الفرق الأبرز'],
        rows: [
          { 'التطبيق': '[Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)', 'المنصات': 'Home Assistant، ويب، iOS، Android', 'السعر / الرخصة': 'مجاني / Apache-2.0', 'الفرق الأبرز': 'تحكم صوتي في المنزل الذكي وليس أداة لتتبّع المخزن' },
        ],
        note: 'تحقق من السعر والرخصة والمنصات الحالية لكل تطبيق في صفحته الخاصة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل EverShelf نموذج LLM محلي؟',
            a: 'لا. هو مدير مخزن طعام مكتوب بلغة PHP؛ ويُفوَّض الذكاء الاصطناعي فيه إلى Gemini أو OpenAI أو خادم Llama تديره بنفسك، ويقول الموقع إن ميزات المخزن تعمل من دون ذكاء اصطناعي.',
          },
          {
            q: 'كيف أنسخ بياناتي احتياطيًا؟',
            a: 'في الإعدادات زر للنسخ الاحتياطي ويعمل نسخ يومي، لكن الويكي يذكر أن النسخة المدمجة تبقى داخل وحدة البيانات، فانسخها خارجها بنفسك.',
          },
          {
            q: 'هل يعمل مع Home Assistant أو وكلاء الذكاء الاصطناعي؟',
            a: 'يربط المستودع بتكامل مع Home Assistant (ha-evershelf) وبخادم MCP للوكلاء؛ ولم تختبر PromptQuorum أيًّا منهما.',
          },
          {
            q: 'هل يعمل على الهاتف أو اللوح؟',
            a: 'يعمل في المتصفح ويمكن إضافته إلى الشاشة الرئيسية (تحتاج الكاميرا إلى HTTPS)؛ وتطبيق الكشك على Android مخصص للأجهزة اللوحية المثبتة على الحائط. لا يربط الموقع ولا README بمتجر App Store أو Google Play.',
          },
          {
            q: 'ما اللغات التي تدعمها الواجهة؟',
            a: 'يذكر README الإيطالية والإنجليزية والألمانية والفرنسية والإسبانية والصينية، ولا توجد واجهة عربية. رابط مثل ?lang=de يفتح اللغة المطلوبة، وتضاف اللغات بترجمة translations/en.json.',
          },
          {
            q: 'ما النموذج المحلي الذي يمكن أن يستخدمه EverShelf للصور؟',
            a: 'نموذج يقبل الصور. الملف النموذجي يعتمد llama3.2 افتراضيًا وOllama يدرجه للنص فقط؛ اضبط LLAMA_MODEL على نموذج رؤية مثل llama3.2-vision (بحجم 11B ونحو 7.8 GB على Ollama) وتأكد من أن جهازك يقدر على تشغيله.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'EverShelf وسيلة مجانية يجري تطويرها بنشاط لتتبع المؤن وتواريخ الانتهاء والتسوق على خادم تتحكم فيه، مع ذكاء اصطناعي اختياري. في المقابل يتطلب Docker وتعديل ملف .env، والذكاء هو Gemini ما لم تغيّره، وميزات الصور المحلية تحتاج نموذج رؤية، وعمر المشروع أقل من عام، ولم يختبر PromptQuorum الذكاء الاصطناعي ولا وعود الخصوصية. يناسب الأسر التي تستضيف خدماتها بنفسها؛ ومن يريد تطبيقًا يُثبت بنقرة أو مساعدًا لغويًا فليبحث في مكان آخر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع EverShelf](https://evershelf.site): الميزات والأسئلة الشائعة وبيان الخصوصية، فُحص في 19 ديسمبر 2026.',
          '[EverShelf على GitHub](https://github.com/dadaloop82/EverShelf): ملف README وسجل التغييرات والإصدارات والإعداد النموذجي وسياسة الأمان والشيفرة، فُحصت في 19 ديسمبر 2026.',
          '[صفحات الويكي في المستودع](https://github.com/dadaloop82/EverShelf/tree/main/docs/wiki): الميزات والتثبيت ومزودو الذكاء الاصطناعي، فُحصت في 19 ديسمبر 2026.',
          '[ملف README لكشك Android](https://github.com/dadaloop82/EverShelf/blob/main/evershelf-kiosk/README.md): الحد الأدنى لإصدار Android والتنزيل، فُحص في 19 ديسمبر 2026.',
          'مكتبة Ollama‏، [llama3.2](https://ollama.com/library/llama3.2) و[llama3.2-vision](https://ollama.com/library/llama3.2-vision): أنواع المدخلات المقبولة، فُحصت في 19 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) — المساعد الصوتي المدمج في Home Assistant، وهو منصة يوفّر لها EverShelf تكاملًا.',
          '[مراجعة Immich](/ar/power-local-llm/immich-review) — تطبيق منزلي آخر مستضاف ذاتيًا يعمل ذكاؤه الاصطناعي على خادمك الخاص.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-01',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-05-01',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/evershelf-review-hero-zh.webp',
    title: 'EverShelf 评测：AI 可选的自托管食品储藏室管理应用',
    seoTitle: 'EverShelf 评测：AI 可选的自托管食品储藏室管理',
    intro:
      'EverShelf 是一款免费开源、需自行托管的食品库存管理工具，支持条码扫描、保质期追踪和购物清单；AI 功能为可选项，可使用 Gemini、OpenAI 或你自己的 Llama 服务器。它不是聊天或 LLM 应用。本评测依据其官网、GitHub 仓库、Wiki、配置文件及部分源代码，核查日期为 2026年12月19日。',
    metaDescription:
      'EverShelf 评测：免费、采用 MIT 许可证的自托管储藏室管理应用，支持条码扫描和保质期提醒，AI 功能可选，可用 Gemini、OpenAI 或 Llama 服务器。',
    twitterDescription:
      'EverShelf 评测：采用 MIT 许可证的自托管储藏室与保质期管理应用，AI 为可选项。涵盖 Docker 部署、运行要求、对外请求以及我们未能核实的内容。',
    audience:
      '想自己运行储藏室管理应用的个人和家庭，需要了解部署成本、AI 在哪里运行，以及哪些内容来源并未证实。',
    readTime: '阅读约 9 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'EverShelf 评测',
    targetKeywords: [
      'evershelf 评测',
      '自托管 储藏室管理',
      '库存管理 应用 docker',
      '自托管 保质期提醒',
      'grocy 替代',
      '储藏室管理 home assistant',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**EverShelf 2.3.5（2026年12月16日发布）是一款免费、MIT 许可、自行托管的食品库存管理工具，AI 为可选项。使用本地 Llama 服务器时，拍照功能需要视觉模型：默认的 llama3.2 只支持文本。** 本文未做实机测试。',
    quickAnswerTop: {
      zh: {
        question: 'EverShelf 会把储藏室数据和 AI 都留在你自己的服务器上吗？',
        answer:
          '库存数据按项目说明保存在你服务器的 SQLite 数据库中。AI 则另当别论：使用 Gemini 或 OpenAI 时，请求会发送给这些公司。只有 Llama 选项指向你自己运行的服务器，这时拍照功能需要支持视觉的模型。PromptQuorum 未检查网络流量。',
        bullets: [
          '免费开源（MIT）；官网称永久免费，没有列出高级付费版。',
          '服务器用 Docker Compose 搭建；任何浏览器都能打开，并可添加到主屏幕（Wiki 要求使用 HTTPS 才能调用手机摄像头）。',
          '可选的 Android 展台应用能把壁挂平板变成厨房显示屏。',
          '仓库中链接了 REST API、面向 AI 智能体的 MCP 服务器和 Home Assistant 集成。',
          '并非通用 LLM 应用：AI 用于识别商品、读取保质期、安排餐食和推荐菜谱。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'EverShelf 是什么？', anchor: 'what-is-evershelf' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '运行要求', anchor: 'requirements' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '主要功能', anchor: 'key-features' },
      { label: 'AI 功能及运行位置', anchor: 'ai-features' },
      { label: '数据流向与隐私', anchor: 'privacy' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: '我们未能核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'EverShelf 是一款开源、可自托管的储藏室管理应用，用来管理库存、保质期和购物清单，并提供可选的 AI 助手来识别商品和编写食谱。',
          },
          {
            type: 'plain-terms',
            text: '你在家用服务器上运行 EverShelf，用手机摄像头扫描商品，它会告诉你哪些快用完或快过期，以及该买什么。',
          },
        ],
        items: [
          '维护情况：2.3.5 版于 2026年12月16日发布，仓库最后一次改动也在同一天，因此不适用停更警告；项目始于 2026年3月。',
          '运营者：MIT 许可证署名作者为 Stimpfl Daniel；代码托管在 GitHub，另有少数外部贡献者。',
          '部署：按 README 使用 Docker Compose，并手动编辑 .env 文件；AI 需要服务商密钥或 Llama 服务器地址。',
          '费用：免费；项目接受自愿捐赠，没有付费版。',
          '本地 AI 的坑：示例文件默认的 Llama 模型 llama3.2 只支持文本，拍照功能需要视觉模型。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据项目官网、README、Wiki、示例配置、部分源代码和 GitHub 活动，核查日期为 2026年12月19日。PromptQuorum 未安装 EverShelf，因此未评估扫描准确度、AI 质量和速度。',
          },
        ],
      },
      overview: {
        id: 'what-is-evershelf',
        title: 'EverShelf 是什么？',
        content: [
          '**EverShelf 是一款自托管的 Web 应用，用来记录储藏室里有什么、何时过期以及接下来该买什么。** README 称其为“self-hosted pantry manager — inventory, barcode scan, AI recipes, less waste”；它用 PHP 编写，搭配 SQLite 数据库和单页前端，代码以 MIT 许可证开源。',
          'MIT 许可证署名的作者是 Stimpfl Daniel（GitHub：dadaloop82），另有几人贡献过代码。2.0.0 版（2026年11月12日）重做了设置界面，并新增待机画面仪表板、家庭药箱和库存盘点。项目官网称，App Store 中 Joshumi 的同名 iOS 应用与本项目无关。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '获取方式',
        content: [
          '**EverShelf 是需要你自己安装的服务器；文档给出的方式是 Docker Compose，手机和平板通过浏览器或 Android 展台应用访问。**',
        ],
        columns: ['选项', '获取方式'],
        rows: [
          { '选项': '服务器（Docker Compose）', '获取方式': '[README 快速开始](https://github.com/dadaloop82/EverShelf#-quick-start)：克隆仓库，把 .env.example 复制为 .env，运行 docker compose up -d' },
          { '选项': '浏览器与手机', '获取方式': '在浏览器中打开服务器地址（随附的 compose 文件使用 8080 端口）；在手机上可添加到主屏幕' },
          { '选项': 'Android 展台平板', '获取方式': '[evershelf-kiosk.apk](https://github.com/dadaloop82/EverShelf/releases/download/kiosk-latest/evershelf-kiosk.apk)（版本 1.7.39，Android 7.0 及以上）' },
          { '选项': 'Unraid', '获取方式': '[Community Applications 模板与指南](https://github.com/dadaloop82/EverShelf/blob/main/docs/wiki/Unraid.md)' },
          { '选项': '官方网站', '获取方式': '[evershelf.site](https://evershelf.site)' },
          { '选项': '隐私说明', '获取方式': '[evershelf.site 的 Privacy 部分](https://evershelf.site/#privacy)：首页上的简短说明；未发现独立的政策文件' },
          { '选项': '源代码', '获取方式': '[github.com/dadaloop82/EverShelf](https://github.com/dadaloop82/EverShelf)' },
          { '选项': '演示', '获取方式': '[evershelf.site/demo](https://evershelf.site/demo)：示例数据，每天重置；演示模式下关闭 AI 生成' },
        ],
        note: '评测版本：2.3.5，GitHub 发布页显示发布于 2026年12月16日，与仓库最后改动同日。安装需要终端、Docker 和手动编辑 .env 文件，属于面向开发者的部署方式，而非双击安装。Android 看板 APK 使用独立版本号（1.7.39）。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**Wiki 给出的内存下限为 256 MB，使用 AI 功能时建议 512 MB 以上；这是 EverShelf 服务器本身的需求，不含运行语言模型。**',
        ],
        columns: ['项目', '来源说明'],
        rows: [
          { '项目': '服务器', '来源说明': 'Docker 与 Compose，或 PHP 加可写的 data/ 目录；Wiki 两处分别写 8.2+ 和 8.0+' },
          { '项目': '存储', '来源说明': '数据卷中的 SQLite 数据库；内置备份保存在同一个数据卷里，请复制到别处' },
          { '项目': '内存与 CPU', '来源说明': 'Wiki：最低 256 MB，用 AI 时 512 MB 以上；未给 CPU 要求' },
          { '项目': '摄像头', '来源说明': '浏览器摄像头（Wiki 称使用 QuaggaJS）；手机端需 HTTPS' },
          { '项目': '展台', '来源说明': 'Android 7.0（API 24）或更高；可选支持蓝牙厨房秤' },
          { '项目': 'AI', '来源说明': 'Gemini 或 OpenAI 密钥，或 Ollama 等 OpenAI 兼容服务器；拍照需视觉模型' },
          { '项目': '网络', '来源说明': '面向可信的家庭网络；公网访问需自行加认证层（SECURITY.md）' },
        ],
        note: '以上内容来自 README、Wiki 和 SECURITY.md；PromptQuorum 未测量资源占用。本地模型所需内存远多于 EverShelf 服务器本身。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**以下步骤依据项目 README，PromptQuorum 未实际运行。**',
        ],
        numberedItems: [
          {
            title: '获取代码和配置模板',
            whyItMatters: '用 git clone 拉取仓库，然后在项目文件夹中把 .env.example 复制为 .env。',
          },
          {
            title: '选择 AI 设置',
            whyItMatters: '在 .env 中设置 AI_ENABLED=false 即可不使用 AI；若使用，请把 AI_PROVIDER 设为 gemini、openai 或 llama，并填入对应的密钥或基础 URL。',
          },
          {
            title: '启动容器',
            whyItMatters: '运行 docker compose up -d 并打开 http://localhost:8080（用手机扫码需配置 HTTPS）；日后更新依次运行 docker compose pull 和 docker compose up -d。',
          },
          {
            title: '配对你的设备',
            whyItMatters: '默认情况下首次启动会生成访问令牌；新设备用 30 分钟内有效的一次性配对码配对，可在已配对设备的“设置、系统、安全”中或服务器日志里查看。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下每一项都来自项目的 README 或 Wiki；PromptQuorum 均未测试。**',
        ],
        items: [
          '**库存。** 条码扫描、存放位置、保质期、已开封商品、收藏，以及 CSV 导入和导出。',
          '**购物。** 带防浪费数量的智能购物清单、扣除已有库存后把缺少的食材加入清单的食谱，以及可选的 Bring! 同步。',
          '**烹饪。** 带语音朗读的分步菜谱、计时器和减少浪费的提示；自 2.3.0 起提供七天午晚餐计划，可为家庭成员设置过敏、饮食方式和不爱吃的食材。',
          '**提醒与日历。** 通过 ntfy、JSON Webhook 或 Home Assistant 发送过期通知，另有适用于 Google 或 Apple 日历的 ICS 订阅源。',
          '**集成。** REST API、MCP 服务器、独立仓库中的 Home Assistant 集成、Telegram 机器人、带 Fuel Mode 的 Health Bridge，以及带蓝牙秤网关的 Android 看板应用。',
          '**药箱与盘点。** 2.x 版新增可选的家庭药箱、库存盘点、清单以及可打印为 PDF 的月度报告。',
        ],
        note: 'README 为英文，其中部分界面文字以意大利语引用。',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'AI 功能及运行位置',
        content: [
          '**同一时间只启用一个 AI 服务商，在 .env 中选择：Gemini、OpenAI，或“llama”，即你自己运行的兼容 OpenAI 的端点；AI 也可以关闭。**',
        ],
        items: [
          '**商品识别。** AI 根据照片识别商品，其他查询找不到的条码也可询问 AI（示例文件为此提到了 Gemini 密钥）。',
          '**保质期读取。** 条码里不含日期。EverShelf 先用本地 Tesseract OCR 读取标签照片，只有找不到日期时才询问 AI 服务商。',
          '**菜谱、计划与聊天。** AI 根据库存生成菜谱和周计划并提供聊天；项目称聊天给出的菜谱会对照实时库存核对。菜谱也可来自已连接的 Mealie 实例。',
          '**服务商。** 默认使用 Gemini；OpenAI 可更改接口地址和模型；Llama 选项支持 Ollama、llama.cpp 或 vLLM。源代码显示照片同样会发给 Llama 服务器，因此需要视觉模型：Ollama 将默认的 [llama3.2](https://ollama.com/library/llama3.2) 列为仅文本，[llama3.2-vision](https://ollama.com/library/llama3.2-vision) 支持文本和图像。',
          '**费用控制。** 示例文件将 Gemini 分类调用上限设为每天 40 次，并可估算 token 费用。',
        ],
        note: '以上内容来自项目文件和源代码。PromptQuorum 未运行 EverShelf，也未用它搭配任何本地模型。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**官网称库存和历史记录留在你的设备或家用服务器上，AI 是可选的，并且没有遥测。** 架构说明提到 data 文件夹中的 SQLite 数据库，安全政策则以可信的家庭网络为前提。',
          '资料中列出的对外请求：所选 AI 服务商（未使用 Llama 选项时为 Gemini 或 OpenAI）、查询条码的 Open Food Facts、估价用的 Open Prices、天气服务，以及可选的 Bring!、ntfy、Telegram、Google Drive 备份和 PayPal 捐赠链接。代码显示，若分类小模型文件未随附，浏览器可能从 Hugging Face 下载。错误报告写入本地脱敏日志，发送到 GitHub 需主动开启。项目称不展示广告，捐赠弹窗只提供“捐赠”或“以后再说”。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目方声明和对部分代码的阅读，并非审计结果。PromptQuorum 未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有 Docker 服务器或 NAS 的自托管用户**，想要私有的储藏室与保质期管理。',
          '**用储藏室里现有食材做饭的家庭**，想要共享购物清单、过期提醒和用现有食材生成的食谱。',
          '**Home Assistant 用户**，想把保质期和购物数据放进智能家居或接入 MCP 的智能体。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**AI 质量。** 商品识别、日期读取和菜谱质量均未测试，无论使用哪家服务商或本地模型。',
          '**成熟度。** 项目始于 2026年3月，主要作者一人，2026年11月的 2.0 版改动很大；PromptQuorum 未评估其稳定性和安全性。',
          '**安全文档。** SECURITY.md 仍将 1.7.x 列为受支持版本，而当前版本是 2.3.5。',
          '**数据声明。** “无遥测”和“数据留在家中”是项目的说法；我们未检查流量。',
          '**硬件需求。** Wiki 中的内存数字未经实测，在树莓派等小型设备上的速度也未检查。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        content: [
          '目录中在同一智能家居层还有一篇评测：Home Assistant 内的语音助手，EverShelf 为这个平台提供了集成。项目官网把 EverShelf 与 [Grocy](https://grocy.info)、[Mealie](https://mealie.io) 和 [KitchenOwl](https://kitchenowl.org) 做了比较；这些储藏室和食谱管理工具不在目录中，PromptQuorum 也未核实该比较。',
        ],
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          { '应用': '[Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)', '平台': 'Home Assistant、Web、iOS、Android', '价格 / 许可证': '免费 / Apache-2.0', '主要区别': '用于智能家居的语音控制，不是储藏室管理工具' },
        ],
        note: '请到各应用自己的页面确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'EverShelf 是本地 LLM 吗？',
            a: '不是。它是用 PHP 编写的储藏室管理应用，AI 交给 Gemini、OpenAI 或你自己运行的 Llama 服务器；官网称储藏室功能不用 AI 也能工作。',
          },
          {
            q: '如何备份我的数据？',
            a: '设置中有备份按钮，并会每日自动备份；但 Wiki 说明内置备份仍保存在数据卷内，请自行复制到别处。',
          },
          {
            q: '能和 Home Assistant 或 AI 智能体配合使用吗？',
            a: '仓库链接了 Home Assistant 集成（ha-evershelf）和面向智能体的 MCP 服务器；PromptQuorum 两者都没有测试。',
          },
          {
            q: '能在手机或平板上使用吗？',
            a: '可在浏览器中使用并添加到主屏幕（摄像头需要 HTTPS），Android 看板应用适合挂墙平板。官网和 README 均未链接 App Store 或 Google Play 页面。',
          },
          {
            q: '界面支持哪些语言？',
            a: 'README 列出意大利语、英语、德语、法语、西班牙语和中文；用 ?lang=zh 这类链接即可打开对应语言，翻译 translations/en.json 可新增语言。',
          },
          {
            q: 'EverShelf 拍照功能可以用哪种本地模型？',
            a: '需要能输入图片的模型。示例文件默认 llama3.2，而 Ollama 将其列为仅文本；请把 LLAMA_MODEL 设为 llama3.2-vision（11B，在 Ollama 上约 7.8 GB）等视觉模型，并确认你的机器跑得动。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'EverShelf 是在自己的服务器上管理食品库存、保质期和购物的免费工具，开发活跃，AI 可选。代价是：需要 Docker 并手动编辑 .env 文件，不改设置时 AI 使用 Gemini，本地拍照功能需要视觉模型，项目不满一年，且 AI 与隐私声明 PromptQuorum 均未测试。它适合已经在自行托管的家庭；想要双击即用的应用或语言模型助手的人应另寻他选。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[EverShelf 官网](https://evershelf.site)：功能、常见问题和隐私声明，核查于 2026年12月19日。',
          '[EverShelf 的 GitHub 仓库](https://github.com/dadaloop82/EverShelf)：README、更新日志、版本发布、示例配置、安全政策和源代码，核查于 2026年12月19日。',
          '[仓库中的 Wiki 页面](https://github.com/dadaloop82/EverShelf/tree/main/docs/wiki)：功能、安装和 AI 服务商，核查于 2026年12月19日。',
          '[Android 看板应用 README](https://github.com/dadaloop82/EverShelf/blob/main/evershelf-kiosk/README.md)：最低 Android 版本和下载，核查于 2026年12月19日。',
          'Ollama 模型库 [llama3.2](https://ollama.com/library/llama3.2) 与 [llama3.2-vision](https://ollama.com/library/llama3.2-vision)：支持的输入类型，核查于 2026年12月19日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Home Assistant Assist 评测](/zh/power-local-llm/home-assistant-assist-review) — 内置于 Home Assistant 的语音助手，EverShelf 为其提供集成。',
          '[Immich 评测](/zh/power-local-llm/immich-review) — 另一款 AI 在你自己服务器上运行的自托管家用应用。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-01',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-05-01',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/evershelf-review-hero-ko.webp',
    title: 'EverShelf 리뷰: AI를 선택적으로 쓰는 셀프 호스팅 식료품 저장실 관리 앱',
    seoTitle: 'EverShelf 리뷰: AI 선택형 셀프 호스팅 저장실 관리',
    intro:
      'EverShelf는 직접 호스팅하는 무료 오픈 소스 식료품 재고 관리 도구로, 바코드 스캔, 유통기한(소비기한) 추적, 장보기 목록을 제공합니다. AI 기능은 선택 사항이며 Gemini, OpenAI 또는 직접 운영하는 Llama 서버를 사용합니다. 채팅 앱이나 LLM 앱이 아닙니다. 이 리뷰는 2026년 12월 19일에 확인한 공식 사이트, GitHub 저장소, 위키, 설정 파일, 소스 코드 일부를 바탕으로 합니다.',
    metaDescription:
      'EverShelf 리뷰: 바코드 스캔과 유통기한 알림을 갖춘 무료 MIT 라이선스 셀프 호스팅 저장실 관리 앱. AI는 선택 사항이며 Gemini, OpenAI, Llama 서버를 지원합니다.',
    twitterDescription:
      'EverShelf 리뷰: MIT 라이선스의 셀프 호스팅 저장실·유통기한 관리 앱으로 AI는 선택 사항입니다. Docker 설치, 요구 사항, 외부 요청, 확인하지 못한 사항을 다룹니다.',
    audience:
      '직접 저장실 관리 앱을 운영하려는 개인과 가정으로, 설치에 드는 수고, AI가 어디서 실행되는지, 출처가 확인해 주지 않는 내용을 알아야 하는 분을 위한 글입니다.',
    readTime: '읽는 시간 9분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'EverShelf 리뷰',
    targetKeywords: [
      'evershelf 리뷰',
      '셀프 호스팅 저장실 관리',
      '재고 관리 앱 docker',
      '셀프 호스팅 유통기한 관리',
      'grocy 대안',
      '저장실 관리 home assistant',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**EverShelf 2.3.5(2026년 12월 16일)는 직접 호스팅하는 MIT 라이선스의 무료 식료품 재고 관리 도구이며 AI는 선택입니다. 로컬 Llama 서버에서 사진 기능을 쓰려면 비전 모델이 필요합니다. 기본값 llama3.2는 텍스트 전용입니다.** 직접 테스트하지는 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'EverShelf는 저장실 데이터와 AI를 내 서버에 두나요?',
        answer:
          '프로젝트 설명에 따르면 재고 데이터는 사용자 서버의 SQLite 데이터베이스에 저장됩니다. AI는 별개입니다. Gemini나 OpenAI를 쓰면 요청이 해당 회사로 전송됩니다. 직접 운영하는 서버를 가리키는 것은 Llama 옵션뿐이며, 이때 사진 기능에는 비전 모델이 필요합니다. PromptQuorum은 트래픽을 검사하지 않았습니다.',
        bullets: [
          '무료 오픈소스(MIT)이며, 공식 사이트는 영구 무료라고 밝히고 프리미엄 요금제는 따로 없습니다.',
          '서버는 Docker Compose로 구축합니다. 어느 브라우저에서나 열리고 홈 화면에 추가할 수 있습니다(휴대폰 카메라를 쓰려면 위키는 HTTPS를 요구합니다).',
          '선택 사항인 Android 키오스크 앱으로 벽걸이 태블릿을 주방 디스플레이로 쓸 수 있습니다.',
          'REST API, AI 에이전트용 MCP 서버, Home Assistant 연동이 저장소에 링크되어 있습니다.',
          '범용 LLM 앱이 아닙니다. AI는 상품 인식, 기한 읽기, 식단 계획, 레시피 제안을 담당합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'EverShelf란?', anchor: 'what-is-evershelf' },
      { label: '입수 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '주요 기능', anchor: 'key-features' },
      { label: 'AI 기능과 실행 위치', anchor: 'ai-features' },
      { label: '데이터 흐름과 개인정보', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 제품과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'EverShelf는 재고, 유통기한, 장보기 목록을 관리하는 오픈소스 셀프 호스팅 저장실 관리 앱으로, 상품 인식과 레시피 작성을 돕는 AI를 선택적으로 쓸 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '집 서버에서 EverShelf를 실행하고 휴대폰 카메라로 상품을 스캔하면, 떨어져 가거나 곧 만료되는 것과 사야 할 것을 알려 줍니다.',
          },
        ],
        items: [
          '유지 관리: 2.3.5 버전이 2026년 12월 16일에 출시되었고 저장소의 마지막 변경도 같은 날이어서 개발 중단 경고는 해당하지 않습니다. 프로젝트는 2026년 3월에 시작했습니다.',
          '운영자: MIT 라이선스에 저작자로 Stimpfl Daniel이 적혀 있습니다. 코드는 GitHub에 있으며 외부 기여자도 몇 명 있습니다.',
          '설치: README의 Docker Compose 절차와 직접 수정하는 .env 파일이 필요합니다. AI에는 제공업체 키나 Llama 서버 주소가 필요합니다.',
          '비용: 무료입니다. 선택적 후원을 요청하며 유료 요금제는 없습니다.',
          '로컬 AI의 함정: 예시 파일의 기본 Llama 모델 llama3.2는 텍스트 전용이라 사진 기능에는 비전 모델이 필요합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 19일에 확인한 프로젝트 사이트, README, 위키, 예시 설정, 소스 코드 일부, GitHub 활동을 바탕으로 합니다. PromptQuorum은 EverShelf를 설치하지 않았으므로 스캔 정확도, AI 품질, 속도는 평가하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-evershelf',
        title: 'EverShelf란?',
        content: [
          '**EverShelf는 저장실에 무엇이 있는지, 언제 만료되는지, 다음에 무엇을 사야 하는지 기록하는 셀프 호스팅 웹 애플리케이션입니다.** README는 이를 “self-hosted pantry manager — inventory, barcode scan, AI recipes, less waste”라고 소개합니다. PHP와 SQLite 데이터베이스, 싱글 페이지 프런트엔드로 만들어졌고 코드는 MIT 라이선스의 오픈소스입니다.',
          'MIT 라이선스에 적힌 저작자는 Stimpfl Daniel(GitHub: dadaloop82)이며, 다른 몇 명도 코드를 기여했습니다. 2.0.0 버전(2026년 11월 12일)은 설정 화면을 새로 만들고 대기 화면 대시보드, 가정 상비약 관리, 재고 실사를 추가했습니다. 프로젝트 사이트에 따르면 App Store의 Joshumi 동명 iOS 앱은 이 프로젝트와 무관합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '입수 방법',
        content: [
          '**EverShelf는 직접 설치하는 서버입니다. 문서화된 방법은 Docker Compose이며, 휴대폰과 태블릿은 브라우저나 Android 키오스크 앱으로 접속합니다.**',
        ],
        columns: ['옵션', '입수 방법'],
        rows: [
          { '옵션': '서버(Docker Compose)', '입수 방법': '[README 빠른 시작](https://github.com/dadaloop82/EverShelf#-quick-start): 저장소를 클론하고 .env.example을 .env로 복사한 뒤 docker compose up -d 실행' },
          { '옵션': '브라우저와 휴대폰', '입수 방법': '브라우저에서 서버 주소를 엽니다(제공된 compose 파일에서는 포트 8080). 휴대폰에서는 홈 화면에 추가' },
          { '옵션': 'Android 키오스크 태블릿', '입수 방법': '[evershelf-kiosk.apk](https://github.com/dadaloop82/EverShelf/releases/download/kiosk-latest/evershelf-kiosk.apk) (버전 1.7.39, Android 7.0 이상)' },
          { '옵션': 'Unraid', '입수 방법': '[Community Applications 템플릿과 안내서](https://github.com/dadaloop82/EverShelf/blob/main/docs/wiki/Unraid.md)' },
          { '옵션': '공식 웹사이트', '입수 방법': '[evershelf.site](https://evershelf.site)' },
          { '옵션': '개인정보 안내', '입수 방법': '[evershelf.site의 Privacy 섹션](https://evershelf.site/#privacy): 홈페이지의 짧은 설명이며 별도의 정책 문서는 찾지 못했습니다' },
          { '옵션': '소스 코드', '입수 방법': '[github.com/dadaloop82/EverShelf](https://github.com/dadaloop82/EverShelf)' },
          { '옵션': '데모', '입수 방법': '[evershelf.site/demo](https://evershelf.site/demo): 예시 데이터이며 매일 초기화됩니다. 데모에서는 AI 생성이 꺼져 있습니다' },
        ],
        note: '검토 버전: 2.3.5. GitHub 릴리스 기준 2026년 12월 16일 공개이며 저장소의 마지막 변경과 같은 날입니다. 설치에는 터미널, Docker, .env 파일 직접 수정이 필요해 더블클릭 설치가 아닌 개발자형 구성입니다. Android 키오스크 APK는 별도 버전 번호(1.7.39)를 씁니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**위키는 최소 RAM 256 MB, AI 기능 사용 시 512 MB 이상을 제시합니다. 이는 EverShelf 서버 기준이며 언어 모델 실행분은 포함하지 않습니다.**',
        ],
        columns: ['항목', '출처의 설명'],
        rows: [
          { '항목': '서버', '출처의 설명': 'Docker와 Compose, 또는 쓰기 가능한 data/ 폴더가 있는 PHP(위키에 8.2+와 8.0+가 혼재)' },
          { '항목': '저장소', '출처의 설명': '데이터 볼륨 안의 SQLite 데이터베이스. 내장 백업도 같은 볼륨에 저장되므로 다른 곳으로 복사해야 합니다' },
          { '항목': '메모리와 CPU', '출처의 설명': '위키: 최소 256 MB, AI 사용 시 512 MB+; CPU 수치 없음' },
          { '항목': '카메라', '출처의 설명': '브라우저 카메라(위키 기준 QuaggaJS); 휴대폰은 HTTPS 필요' },
          { '항목': '키오스크', '출처의 설명': 'Android 7.0(API 24) 이상. 블루투스 주방 저울 지원은 선택 사항' },
          { '항목': 'AI', '출처의 설명': 'Gemini·OpenAI 키 또는 Ollama 등 OpenAI 호환 서버; 사진은 비전 모델 필요' },
          { '항목': '네트워크', '출처의 설명': '신뢰할 수 있는 가정 네트워크용; 외부 접속은 별도 인증(SECURITY.md)' },
        ],
        note: '위 내용은 README, 위키, SECURITY.md에 근거하며 PromptQuorum은 자원 사용량을 측정하지 않았습니다. 로컬 모델은 EverShelf 서버 자체보다 훨씬 많은 메모리가 필요합니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**다음 단계는 프로젝트 README를 따른 것이며 PromptQuorum이 직접 실행하지는 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '코드와 설정 템플릿 가져오기',
            whyItMatters: '저장소를 git clone한 다음 프로젝트 폴더에서 .env.example을 .env로 복사합니다.',
          },
          {
            title: 'AI 설정 고르기',
            whyItMatters: '.env에서 AI_ENABLED=false로 두면 AI 없이 쓸 수 있습니다. AI를 쓰려면 AI_PROVIDER를 gemini, openai, llama 중 하나로 설정하고 해당 키나 기본 URL을 추가합니다.',
          },
          {
            title: '컨테이너 시작',
            whyItMatters: 'docker compose up -d를 실행하고 http://localhost:8080을 엽니다(휴대폰으로 스캔하려면 HTTPS 설정). 업데이트는 docker compose pull 후 docker compose up -d를 실행합니다.',
          },
          {
            title: '기기 페어링',
            whyItMatters: '기본적으로 첫 실행 때 접근 토큰이 생성됩니다. 새 기기는 30분 동안 유효한 일회용 코드로 페어링하며, 코드는 페어링된 기기의 설정, 시스템, 보안 메뉴나 서버 로그에서 확인합니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**아래 항목은 모두 프로젝트의 README나 위키에서 가져온 것이며 PromptQuorum이 테스트한 것은 없습니다.**',
        ],
        items: [
          '**재고.** 바코드 스캔, 보관 위치, 유통기한, 개봉한 제품, 즐겨찾기, CSV 가져오기와 내보내기.',
          '**장보기.** 음식물 낭비를 줄이는 수량을 제안하는 스마트 장보기 목록, 가진 재료를 뺀 뒤 부족한 재료를 목록에 추가하는 레시피, 선택 사항인 Bring! 동기화.',
          '**요리.** 음성 안내가 있는 단계별 레시피, 타이머, 음식물 낭비를 줄이는 팁. 2.3.0부터는 알레르기, 식단, 싫어하는 재료를 반영하는 가족 프로필과 7일 점심·저녁 계획을 제공합니다.',
          '**알림과 캘린더.** ntfy, JSON 웹훅, Home Assistant를 통한 유통기한 알림과 Google·Apple 캘린더용 ICS 피드.',
          '**연동.** REST API, MCP 서버, 별도 저장소의 Home Assistant 연동, Telegram 봇, Fuel Mode를 지원하는 Health Bridge, 블루투스 저울 게이트웨이를 갖춘 Android 키오스크.',
          '**상비약과 재고 실사.** 2.x 버전은 선택형 상비약 관리, 재고 실사, 목록, PDF로 인쇄할 수 있는 월간 보고서를 추가했습니다.',
        ],
        note: 'README는 영어이며 일부 화면 문구를 이탈리아어 그대로 인용합니다.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'AI 기능과 실행 위치',
        content: [
          '**AI 제공업체는 한 번에 하나만 활성화되며 .env에서 고릅니다. Gemini, OpenAI, 또는 직접 운영하는 OpenAI 호환 엔드포인트인 “llama”이고, AI를 끌 수도 있습니다.**',
        ],
        items: [
          '**상품 인식.** AI가 카메라 사진으로 상품을 식별하며, 다른 검색에서 찾지 못한 바코드도 물어볼 수 있습니다(예시 파일은 이 기능에 Gemini 키를 언급합니다).',
          '**기한 읽기.** 바코드에는 날짜가 들어 있지 않습니다. EverShelf는 먼저 라벨 사진을 로컬 Tesseract OCR로 읽고, 날짜를 찾지 못할 때만 AI 제공업체에 요청합니다.',
          '**레시피·식단·채팅.** AI가 보유 재료로 레시피와 주간 식단을 만들고 채팅도 제공합니다. 프로젝트에 따르면 채팅 레시피는 실제 재고와 대조합니다. 연결한 Mealie에서 레시피를 가져올 수도 있습니다.',
          '**제공업체.** 기본값은 Gemini입니다. OpenAI는 기본 URL과 모델을 바꿀 수 있고, Llama 옵션은 Ollama, llama.cpp, vLLM을 지원합니다. 소스 코드상 사진도 Llama 서버로 전송되므로 비전 모델이 필요합니다. Ollama는 기본값 [llama3.2](https://ollama.com/library/llama3.2)를 텍스트 전용으로, [llama3.2-vision](https://ollama.com/library/llama3.2-vision)를 텍스트·이미지 지원으로 표시합니다.',
          '**비용 관리.** 예시 파일은 Gemini 분류 호출을 하루 40회로 제한하며 토큰 비용도 추정할 수 있습니다.',
        ],
        note: '위 항목은 프로젝트 파일과 소스 코드에 근거합니다. PromptQuorum은 EverShelf도, 이를 연결한 로컬 모델도 실행하지 않았습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**공식 사이트는 재고와 기록이 내 기기나 가정용 서버에 남고, AI는 선택 사항이며, 텔레메트리가 없다고 설명합니다.** 아키텍처 문서에는 data 폴더의 SQLite 데이터베이스가 설명되어 있고, 보안 정책은 신뢰할 수 있는 가정 내 네트워크를 전제로 합니다.',
          '자료에 나오는 외부 요청은 선택한 AI 제공업체(Llama 옵션이 아니면 Gemini 또는 OpenAI), 바코드 조회용 Open Food Facts, 가격 추정용 Open Prices, 날씨 서비스, 그리고 선택 사항인 Bring!, ntfy, Telegram, Google Drive 백업, PayPal 후원 링크입니다. 코드상 분류용 소형 모델 파일이 포함되지 않은 경우 브라우저가 Hugging Face에서 내려받을 수 있습니다. 오류 보고는 민감 정보를 가린 로컬 로그에 남고 GitHub 전송은 직접 켜야 합니다. 프로젝트는 광고가 없다고 밝히며, 후원 창은 후원하거나 나중에 정하도록 묻습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명과 코드 일부를 읽은 결과이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Docker 서버나 NAS를 가진 셀프 호스팅 사용자**로, 개인 저장실·유통기한 관리 도구가 필요한 분.',
          '**저장실에 있는 재료로 요리하는 가정**으로, 공유 장보기 목록, 유통기한 알림, 있는 재료로 만든 레시피를 원하는 분.',
          '**Home Assistant 사용자**로, 유통기한과 장보기 데이터를 스마트홈이나 MCP로 연결한 에이전트에서 쓰고 싶은 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**AI 품질.** 상품 인식, 기한 읽기, 레시피 품질은 어떤 제공업체나 로컬 모델로도 테스트하지 않았습니다.',
          '**성숙도.** 2026년 3월에 시작해 주 저작자가 한 명이며 2026년 11월 2.0에서 크게 바뀌었습니다. 안정성과 보안은 평가하지 않았습니다.',
          '**보안 문서.** SECURITY.md는 아직 1.7.x를 지원 버전으로 적고 있지만 현재 버전은 2.3.5입니다.',
          '**데이터 관련 주장.** “텔레메트리 없음”과 “데이터는 집에 남음”은 프로젝트의 설명이며 트래픽은 검사하지 않았습니다.',
          '**하드웨어.** 위키의 RAM 수치는 측정하지 않았고, 라즈베리 파이 같은 소형 기기에서의 속도도 확인하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        content: [
          '디렉터리에는 같은 스마트홈 계층의 다른 리뷰가 하나 있습니다. EverShelf가 연동을 제공하는 Home Assistant 안의 음성 어시스턴트입니다. 프로젝트 공식 사이트는 EverShelf를 [Grocy](https://grocy.info), [Mealie](https://mealie.io), [KitchenOwl](https://kitchenowl.org)과 비교하는데, 이 저장실·레시피 관리 도구들은 디렉터리에 없고 PromptQuorum은 그 비교를 검증하지 않았습니다.',
        ],
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이점'],
        rows: [
          { '앱': '[Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)', '플랫폼': 'Home Assistant, 웹, iOS, Android', '가격 / 라이선스': '무료 / Apache-2.0', '핵심 차이점': '스마트홈 음성 제어용이며 저장실 관리 도구가 아님' },
        ],
        note: '각 앱의 최신 가격, 라이선스, 플랫폼은 해당 앱의 공식 페이지에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'EverShelf는 로컬 LLM인가요?',
            a: '아니요. PHP로 작성된 저장실 관리 앱이며, AI는 Gemini, OpenAI 또는 직접 운영하는 Llama 서버에 맡깁니다. 공식 사이트에 따르면 저장실 기능은 AI 없이도 동작합니다.',
          },
          {
            q: '데이터는 어떻게 백업하나요?',
            a: '설정에 백업 버튼이 있고 매일 백업이 실행됩니다. 다만 위키에 따르면 내장 백업은 데이터 볼륨 안에 남으므로 따로 복사해 두세요.',
          },
          {
            q: 'Home Assistant나 AI 에이전트와 함께 쓸 수 있나요?',
            a: '저장소에는 Home Assistant 연동(ha-evershelf)과 에이전트용 MCP 서버 링크가 있습니다. PromptQuorum은 둘 다 테스트하지 않았습니다.',
          },
          {
            q: '휴대폰이나 태블릿에서 쓸 수 있나요?',
            a: '브라우저에서 열고 홈 화면에 추가할 수 있으며(카메라는 HTTPS 필요), Android 키오스크 앱은 벽걸이 태블릿용입니다. 공식 사이트와 README에는 App Store나 Google Play 링크가 없습니다.',
          },
          {
            q: '인터페이스는 어떤 언어를 지원하나요?',
            a: 'README에는 이탈리아어, 영어, 독일어, 프랑스어, 스페인어, 중국어가 있으며 한국어 화면은 없습니다. ?lang=de 같은 링크로 언어를 지정하고, translations/en.json을 번역해 언어를 추가할 수 있습니다.',
          },
          {
            q: 'EverShelf 사진 기능에는 어떤 로컬 모델을 쓸 수 있나요?',
            a: '이미지를 입력받는 모델이어야 합니다. 예시 파일의 기본값 llama3.2는 Ollama에 텍스트 전용으로 올라 있습니다. LLAMA_MODEL을 llama3.2-vision(11B, Ollama 기준 약 7.8 GB) 같은 비전 모델로 바꾸고 내 컴퓨터에서 실행되는지 확인하세요.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'EverShelf는 식료품 재고, 유통기한, 장보기를 직접 관리하는 서버에서 처리하는 무료 도구로, 개발이 활발하며 AI는 선택입니다. 반면 Docker와 .env 파일 수정이 필요하고, 바꾸지 않으면 AI는 Gemini이며, 로컬 사진 기능에는 비전 모델이 필요합니다. 프로젝트는 1년이 되지 않았고 PromptQuorum은 AI와 개인정보 보호 설명을 테스트하지 않았습니다. 이미 셀프 호스팅을 하는 가정에 맞으며, 더블클릭 앱이나 언어 모델 비서를 원한다면 다른 것을 찾는 편이 낫습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[EverShelf 공식 사이트](https://evershelf.site): 기능, FAQ, 개인정보 설명, 2026년 12월 19일 확인.',
          '[EverShelf GitHub](https://github.com/dadaloop82/EverShelf): README, 변경 기록, 릴리스, 예시 설정, 보안 정책, 소스 코드, 2026년 12월 19일 확인.',
          '[저장소의 위키 문서](https://github.com/dadaloop82/EverShelf/tree/main/docs/wiki): 기능, 설치, AI 제공업체, 2026년 12월 19일 확인.',
          '[Android 키오스크 README](https://github.com/dadaloop82/EverShelf/blob/main/evershelf-kiosk/README.md): 최소 Android 버전과 다운로드, 2026년 12월 19일 확인.',
          'Ollama 라이브러리 [llama3.2](https://ollama.com/library/llama3.2), [llama3.2-vision](https://ollama.com/library/llama3.2-vision): 지원 입력 형식, 2026년 12월 19일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Home Assistant Assist 리뷰](/ko/power-local-llm/home-assistant-assist-review) — EverShelf가 연동을 제공하는, Home Assistant에 내장된 음성 어시스턴트.',
          '[Immich 리뷰](/ko/power-local-llm/immich-review) — AI가 내 서버에서 실행되는 또 다른 셀프 호스팅 가정용 앱.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
