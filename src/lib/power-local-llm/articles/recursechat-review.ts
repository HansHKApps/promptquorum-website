// RecurseChat Review: Mac Chat App With a llama.cpp Engine, Ollama Import and Cloud Provider Options
// Slug: recursechat-review
// Companion to: boltai-review, msty-review, jan-review
// Sources (all read 2026-12-24, no hands-on testing): recurse.chat (home, pricing, privacy, trial), the RecurseChat docs (introduction, system requirements, FAQ, default models, local GGUF, Ollama,
// OpenAI-compatible endpoint, chat with PDF, MCP, changelog), the Mac App Store listing id6476835702 (iTunes lookup: version 1.5.22, 2026-05-14, $19.99, seller RecurseChat LLC) and its EU trader notice (apps.apple.com/de).
// The request came from the site owner, not from the maker: no maker comment exists and there is no founder-review badge.
// Last upstream update 2026-05-14 (version 1.5.22) = 224 days before 2026-12-24 => stale warning ON (dead, >180 days).
// Prices (maker pages and App Store, 2026-12-24): US $19.99 one-time (pricing page shows $29.99 struck through); DE/FR/ES 22,99 EUR; JP 3,000 JPY; BR R$ 129,90; KR 33,000 KRW; ZH and AR keep USD.
// Not verified and NOT claimed: speed, answer quality, memory use, network traffic, whether the app works on current macOS, which model list is current (the docs default-model page is older than the changelog).
// No affiliate links. Platform roundups (intake step 4b): not applicable, Mac only, no iPhone or Android build found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/recursechat-review-hero-en.webp',
    title: 'RecurseChat Review: Mac Chat App With a llama.cpp Engine and Cloud Provider Options',
    seoTitle: 'RecurseChat Review: Mac Chat App, llama.cpp, Ollama',
    intro:
      'RecurseChat is a closed-source chat app for Apple silicon Macs, sold on the Mac App Store for $19.99 as a one-time purchase according to the maker. Per the maker\'s documentation it is powered by llama.cpp, imports models from a running Ollama server and can call OpenAI-compatible endpoints and your own OpenAI and Anthropic keys. Its last update was version 1.5.22 on 14 May 2026, so a stale-project warning applies.',
    metaDescription:
      'RecurseChat review: Mac chat app with a llama.cpp engine per its maker, Ollama import, cloud options and requirements; no update since 14 May 2026.',
    twitterDescription:
      'RecurseChat review: a Mac chat app with a llama.cpp engine per the maker, Ollama import and cloud provider options. Price, requirements, data flow and what we could not verify; no update since 14 May 2026.',
    audience:
      'Mac users on Apple silicon who want a single chat window for GGUF models, Ollama models and their own OpenAI and Anthropic keys, and who need to know what the maker says about where chats are processed and that the app has had no update since 14 May 2026.',
    readTime: '8 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'RecurseChat review',
    targetKeywords: [
      'recursechat review',
      'recursechat mac app',
      'recursechat price',
      'recursechat ollama',
      'recursechat gguf llama.cpp',
      'mac chat app for gguf models',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Warning: RecurseChat has had no update since 14 May 2026 (version 1.5.22), more than seven months ago, so it may be unmaintained: check that it works on your macOS version before relying on it.** It is a closed-source Mac chat app that, according to its maker, runs models through llama.cpp, imports Ollama models and can use OpenAI-compatible endpoints and your own OpenAI and Anthropic API keys; the maker\'s pricing page lists $19.99 once, with no subscription.',
    quickAnswerTop: {
      en: {
        question: 'Do your chats stay on your Mac with RecurseChat?',
        answer:
          'According to the maker, yes for chats with the app\'s own models: the FAQ says that if you use local models the chats never leave your machine, and the privacy policy says the maker does not collect, store, monitor or share data about your usage. Chats with Claude or ChatGPT models go to those providers, and downloads from Hugging Face use the network. PromptQuorum has not inspected network traffic.',
        bullets: [
          'Warning: no update since 14 May 2026 (version 1.5.22); the project may be unmaintained.',
          'Closed source: the maker\'s pages link no source code. Price per the maker: $19.99 once, no subscription.',
          'Mac only, per the docs: Apple silicon; the App Store lists macOS 13.3 or later, the docs say 13.5.',
          'Models, per the docs: llama.cpp engine, GGUF files, Hugging Face GGUF, Ollama import, OpenAI-compatible endpoints.',
          'Cloud, per the maker: OpenAI and Anthropic models need your own API keys and are covered by those providers\' policies.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is RecurseChat?', anchor: 'what-is-recursechat' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'Key Features', anchor: 'key-features' },
      { label: 'Models and Where They Run', anchor: 'models' },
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
          { type: 'one-sentence', text: 'RecurseChat is a closed-source Mac chat app that, according to its maker, is powered by llama.cpp, also reaches Ollama models, OpenAI-compatible endpoints and your own OpenAI and Anthropic keys, and has had no update since 14 May 2026.' },
          { type: 'plain-terms', text: 'You buy it once on the Mac App Store and chat with models in one window; the maker says chats with its own models stay on your machine, while Claude and ChatGPT chats go to those providers, and the app has not been updated for more than seven months.' },
        ],
        items: [
          'Maintenance: version 1.5.22 of 14 May 2026 is the newest listed, 224 days before this review, so the stale warning is on.',
          'Maker: RecurseChat LLC is the seller on the Mac App Store; the developer is listed as Xiaoyi Chen.',
          'Scope: a chat client with document chat, search and organisation features, not a model host for other apps.',
          'Platform: Mac with Apple silicon; the docs say there is no immediate plan for other operating systems.',
          'Cloud: Claude and ChatGPT chats need your own API keys and the network, per the maker; the maker says its own models need no internet connection.',
        ],
        callouts: [
          { type: 'warning', text: 'No update since 14 May 2026, more than seven months ago. The project may be unmaintained: confirm that the app still works on your macOS version before relying on it.' },
          { type: 'note', text: 'This review is based on the maker\'s website, docs and Mac App Store listing, checked on 24 December 2026. PromptQuorum has not installed the app, so speed, answer quality and the real network behaviour are not assessed.' },
        ],
      },
      overview: {
        id: 'what-is-recursechat',
        title: 'What Is RecurseChat?',
        content: [
          '**RecurseChat is a Mac app for chatting with language models, made by RecurseChat LLC.** The maker describes it as a way to chat with local models, Claude and ChatGPT from one Mac app. Its docs list chat with PDF, Markdown and text files, full-text search, nested folders, message branching, a floating chat window, import of ChatGPT and Claude history, LaTeX and an MCP beta.',
          'The Mac App Store lists RecurseChat LLC as the seller and Xiaoyi Chen as the developer; the store\'s EU trader notice gives an address in Sacramento, California. The maker\'s sister app is Inkstone, a Markdown editor, and this review covers only RecurseChat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**RecurseChat is a Mac App Store download with a one-time price of $19.99, according to the maker and the store listing.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          { 'Option': 'Website', 'How to get it': '[recurse.chat](https://recurse.chat)' },
          { 'Option': 'Mac App Store', 'How to get it': '[RecurseChat](https://apps.apple.com/us/app/recursechat/id6476835702): $19.99, 99.5 MB' },
          { 'Option': 'Pricing page', 'How to get it': '[Pricing](https://recurse.chat/pricing/): $19.99, shown against $29.99; no subscription' },
          { 'Option': 'Trial', 'How to get it': '[Trial sign-up](https://recurse.chat/trial/); length and limits not stated on the pricing page' },
          { 'Option': 'Latest version', 'How to get it': '1.5.22, updated 14 May 2026 (App Store)' },
          { 'Option': 'Documentation', 'How to get it': '[RecurseChat docs](https://recurse.chat/docs/introduction/introduction/)' },
          { 'Option': 'Source code', 'How to get it': 'None linked from the maker\'s pages' },
        ],
        note: 'Version reviewed: RecurseChat 1.5.22, last updated 14 May 2026. Prices are the US prices on the maker\'s pricing page and the App Store on 24 December 2026; confirm the current price in the App Store.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The App Store lists macOS 13.3 or later and a Mac with an Apple M1 chip or later; the docs say macOS Ventura 13.5 or later and recommend 16 GB of RAM or more.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          { 'Item': 'Mac', 'What the sources say': 'Apple silicon (M1 or later), per the App Store listing and docs' },
          { 'Item': 'macOS', 'What the sources say': '13.3 or later (App Store); 13.5 or later (docs)' },
          { 'Item': 'RAM', 'What the sources say': '16 GB or more recommended (docs)' },
          { 'Item': 'With 8 GB RAM', 'What the sources say': 'CPU inference for the default models (docs)' },
          { 'Item': 'Other systems', 'What the sources say': 'No immediate plan, per the docs' },
          { 'Item': 'Models', 'What the sources say': 'Downloaded in the app on first use (FAQ)' },
          { 'Item': 'App size', 'What the sources say': '99.5 MB for the app (App Store listing)' },
        ],
        note: 'These figures come from the maker\'s docs and the App Store listing; PromptQuorum did not measure speed or memory use on any hardware.',
      },
      features: {
        id: 'key-features',
        title: 'Key Features',
        content: [
          '**Every item below comes from the maker\'s docs, changelog and App Store text; none has been tested by PromptQuorum.**',
        ],
        items: [
          '**Chat with files.** Chat with PDF, Markdown and text files with local models or cloud providers; the App Store text says document chat uses a local embedding model and vector database.',
          '**Organisation and search.** Full-text search over many messages, bookmarks, nested folders, message editing and branching, and several models in one chat.',
          '**Floating chat and menu bar.** A floating chat window opened with a shortcut (default ⌘ + ⇧ + Enter, customisable) and a menu bar mode added in version 1.4.21.',
          '**Import and export.** Import of ChatGPT history and, since version 1.5.17, Claude chat history; export of your history at any time, per the docs.',
          '**MCP (beta).** Model Context Protocol servers can be added, marked beta by the maker.',
        ],
      },
      models: {
        id: 'models',
        itemHeadings: true,
        title: 'Models and Where They Run',
        content: [
          '**According to the docs, RecurseChat is powered by llama.cpp under the hood and starts a local AI server automatically; cloud models need your own API keys.** Which model runs where depends on the model you pick.',
        ],
        columns: ['Model source', 'What the maker says'],
        rows: [
          { 'Model source': 'Built-in models', 'What the maker says': 'Downloaded in the app and run through llama.cpp; the changelog lists Phi 4 and Gemma 4 E4B' },
          { 'Model source': 'GGUF files', 'What the maker says': 'Link your own GGUF files; most models llama.cpp supports should work' },
          { 'Model source': 'Hugging Face', 'What the maker says': 'GGUF models from Hugging Face Hub' },
          { 'Model source': 'Ollama', 'What the maker says': 'Import models from a running Ollama server' },
          { 'Model source': 'OpenAI-compatible endpoint', 'What the maker says': 'Any provider with that API format, such as Ollama, Groq or Azure OpenAI' },
          { 'Model source': 'OpenAI and Anthropic', 'What the maker says': 'Your own API key; those providers\' policies apply' },
        ],
        note: 'These are the maker\'s statements. The docs\' default-model page is older than the changelog, so check the current model list in the app; PromptQuorum did not test quality or speed.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The maker\'s privacy policy says it does not collect, store, monitor or share any data related to your usage, and the FAQ says that if you use local AI models the chats never leave your local machine.** The App Store privacy label, which the developer reports itself, says Data Not Collected; Apple notes that it has not verified this.',
          'The policy adds that the maker collects aggregated App Store data such as downloads, website analytics, and the email address or feedback you submit voluntarily. For OpenAI or Anthropic keys, the policy says those providers\' privacy policies govern the data you send. The docs say the app runs in the Mac App Sandbox and can access only files you select.',
        ],
        callouts: [
          { type: 'note', text: 'These are the maker\'s declarations, not audit results. PromptQuorum has not inspected network traffic. Do not enter confidential data into any chat before you have checked the app yourself.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac users on Apple silicon** who want one chat window for GGUF models, Ollama models and cloud providers, with a one-time price instead of a subscription.',
          '**People who already use ChatGPT or Claude** and want to import their history and search it, per the maker.',
          '**Users who can accept an app with no update since 14 May 2026** and who check that it works on their macOS version first.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Maintenance.** No update since 14 May 2026; whether the app works on the newest macOS was not tested.',
          '**Data flow.** The maker\'s statements about chats staying on the machine were not checked with network inspection.',
          '**Quality and speed.** Answer quality, speed and memory use of any model were not measured.',
          '**Model list.** The docs list older models than the changelog names; the current list is visible only in the app.',
          '**Trial.** The trial length and limits are not stated on the pages read.',
          '**Voice.** None of the pages read mention voice input or output.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        content: [
          'These three reviewed desktop chat apps are the nearest alternatives in the directory; each differs from RecurseChat in platform, price model or licence.',
        ],
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[BoltAI](/power-local-llm/boltai-review)', 'Platforms': 'Mac', 'Price / license': 'Freemium / closed source', 'Key difference': 'Native Mac client for Ollama and cloud providers' },
          { 'App': '[Msty](/power-local-llm/msty-review)', 'Platforms': 'Mac, Windows, Linux', 'Price / license': 'Freemium / closed source', 'Key difference': 'Desktop chat and model manager on three systems' },
          { 'App': '[Jan](/power-local-llm/jan-review)', 'Platforms': 'Mac, Windows, Linux', 'Price / license': 'Apache 2.0 (variant)', 'Key difference': 'Open-source desktop chat with its own model hub' },
        ],
        note: 'Confirm each app\'s current price, license and platforms on its own page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is RecurseChat still maintained?',
            a: 'Not by the evidence read: the newest version, 1.5.22, dates from 14 May 2026, more than seven months before this review. The project may be unmaintained, so check that it works on your macOS version.',
          },
          {
            q: 'How does RecurseChat run models?',
            a: 'According to its docs it is powered by llama.cpp under the hood and starts a local server automatically. It can also import models from a running Ollama server and call OpenAI-compatible endpoints.',
          },
          {
            q: 'What does it cost?',
            a: 'According to the maker\'s pricing page and the Mac App Store, $19.99 once, shown against $29.99, with no subscription. The maker offers a trial through a sign-up page without stating its length.',
          },
          {
            q: 'Does it work with Ollama?',
            a: 'Yes, per the docs: with Ollama running, you can import its models in the app settings, and Ollama vision models are listed in the changelog.',
          },
          {
            q: 'Which features need the internet?',
            a: 'Per the maker, chats with its own models need no internet connection; Claude and ChatGPT chats, Hugging Face downloads and OpenAI-compatible endpoints do.',
          },
          {
            q: 'Does it run on Windows, iPhone or Android?',
            a: 'The docs say it supports Macs with Apple silicon and that there is no immediate plan for other operating systems; the App Store listing is Mac only.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'RecurseChat puts GGUF models through llama.cpp, imported Ollama models and your own OpenAI and Anthropic keys into one Mac chat window, sold for $19.99 once according to its maker. Against that, it is closed source, Mac only, has had no update since 14 May 2026 and may be unmaintained, and PromptQuorum tested nothing hands-on, so speed, quality and the maker\'s data statements are unverified. It suits Apple silicon Mac users who accept those limits; anyone who needs an actively updated, open-source or cross-platform app should compare the alternatives.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[RecurseChat website](https://recurse.chat) — description, platforms and privacy claims, checked 24 December 2026.',
          '[RecurseChat pricing](https://recurse.chat/pricing/) — $19.99 one-time price, included features and trial, checked 24 December 2026.',
          '[RecurseChat privacy policy](https://recurse.chat/privacy/) — data collection statements and third-party providers.',
          '[RecurseChat docs: introduction](https://recurse.chat/docs/introduction/introduction/) — features, sandboxing and model support.',
          '[RecurseChat docs: FAQ](https://recurse.chat/docs/resources/faq/) — system requirements, llama.cpp, Ollama and privacy answers.',
          '[RecurseChat docs: changelog](https://recurse.chat/docs/resources/changelog/) — version 1.5.22 and earlier releases.',
          '[Mac App Store: RecurseChat](https://apps.apple.com/us/app/recursechat/id6476835702) — version 1.5.22 of 14 May 2026, price, requirements and privacy label.',
          '[Mac App Store trader notice (Germany)](https://apps.apple.com/de/app/recursechat/id6476835702) — RecurseChat LLC, Sacramento, California.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[BoltAI Review](/power-local-llm/boltai-review) — a native Mac chat client for Ollama and cloud providers.',
          '[Msty Review](/power-local-llm/msty-review) — a desktop chat app and model manager.',
          '[Jan Review](/power-local-llm/jan-review) — an open-source desktop chat app.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'RecurseChat Review: Mac Chat App With a llama.cpp Engine and Cloud Provider Options',
      description:
        'RecurseChat review: a closed-source Mac chat app that runs models through llama.cpp per its maker, with Ollama import and cloud provider options; price, requirements, data flow and the stale-project warning.',
      url: 'https://www.promptquorum.com/power-local-llm/recursechat-review',
      inLanguage: 'en',
      datePublished: '2026-12-24',
      dateModified: '2026-12-24',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'Mac users evaluating a chat app for GGUF models, Ollama and cloud providers' },
      about: [
        { '@type': 'Thing', name: 'RecurseChat' },
        { '@type': 'Thing', name: 'Desktop chat app' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'Ollama' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/recursechat-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'RecurseChat Review', item: 'https://www.promptquorum.com/power-local-llm/recursechat-review' },
      ],
    },
  },

  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/recursechat-review-hero-de.webp',
    title: 'RecurseChat Rezension: Mac-Chat-App mit llama.cpp-Engine und Cloud-Anbietern',
    seoTitle: 'RecurseChat Rezension: Mac-Chat-App, llama.cpp, Ollama',
    intro:
      'RecurseChat ist eine Chat-App für Macs mit Apple Silicon, deren Quellcode nicht offen ist und die im Mac App Store als Einmalkauf verkauft wird (22,99 € im deutschen Store; laut Preisseite des Herstellers 19,99 $). Laut Dokumentation des Herstellers basiert sie auf llama.cpp, importiert Modelle aus einem laufenden Ollama-Server und kann OpenAI-kompatible Endpunkte sowie Ihre eigenen OpenAI- und Anthropic-Schlüssel nutzen. Das letzte Update war Version 1.5.22 am 14. Mai 2026, daher gilt eine Warnung für Projekte ohne aktuelle Pflege.',
    metaDescription:
      'RecurseChat Rezension: Mac-Chat-App mit llama.cpp laut Hersteller, Ollama-Import, Cloud-Optionen und Anforderungen; kein Update seit dem 14. Mai 2026.',
    twitterDescription:
      'RecurseChat Rezension: Mac-Chat-App mit llama.cpp-Engine laut Hersteller, Ollama-Import und Cloud-Anbietern. Preis, Anforderungen, Datenfluss und was wir nicht prüfen konnten; kein Update seit 14. Mai 2026.',
    audience:
      'Mac-Nutzer mit Apple Silicon, die ein einziges Chatfenster für GGUF-Modelle, Ollama-Modelle und eigene OpenAI- und Anthropic-Schlüssel suchen und wissen möchten, was der Hersteller zur Verarbeitung der Chats sagt und dass die App seit dem 14. Mai 2026 kein Update erhalten hat.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'RecurseChat Rezension',
    targetKeywords: [
      'recursechat rezension',
      'recursechat mac app',
      'recursechat preis',
      'recursechat ollama',
      'recursechat gguf llama.cpp',
      'mac chat app für gguf modelle',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Warnung: RecurseChat hat seit dem 14. Mai 2026 (Version 1.5.22) kein Update erhalten, also seit mehr als sieben Monaten, und wird möglicherweise nicht mehr gepflegt: Prüfen Sie, ob die App unter Ihrer macOS-Version läuft, bevor Sie sich darauf verlassen.** Es ist eine Mac-Chat-App ohne offenen Quellcode, die laut Hersteller Modelle über llama.cpp ausführt, Ollama-Modelle importiert und OpenAI-kompatible Endpunkte sowie Ihre eigenen OpenAI- und Anthropic-API-Schlüssel nutzen kann; die Preisseite des Herstellers nennt 19,99 $ einmalig, ohne Abonnement (im deutschen App Store 22,99 €).',
    quickAnswerTop: {
      de: {
        question: 'Bleiben Ihre Chats bei RecurseChat auf Ihrem Mac?',
        answer:
          'Laut Hersteller ja, soweit Sie die eigenen Modelle der App nutzen: Die FAQ sagt, dass bei lokalen Modellen die Chats den Rechner nie verlassen, und die Datenschutzerklärung sagt, dass der Hersteller keine Daten zu Ihrer Nutzung erhebt, speichert, überwacht oder weitergibt. Chats mit Claude- oder ChatGPT-Modellen gehen an diese Anbieter, und Downloads von Hugging Face nutzen das Netz. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
        bullets: [
          'Warnung: kein Update seit 14. Mai 2026 (Version 1.5.22); das Projekt wird möglicherweise nicht mehr gepflegt.',
          'Quellcode nicht offen: Die Seiten des Herstellers verlinken keinen Quellcode. Preis laut Hersteller: 19,99 $ einmalig, kein Abonnement.',
          'Nur Mac, laut Dokumentation: Apple Silicon; der App Store nennt macOS 13.3 oder neuer, die Dokumentation 13.5.',
          'Modelle laut Dokumentation: llama.cpp-Engine, GGUF-Dateien, GGUF von Hugging Face, Ollama-Import, OpenAI-kompatible Endpunkte.',
          'Cloud laut Hersteller: OpenAI- und Anthropic-Modelle brauchen Ihre eigenen API-Schlüssel und unterliegen den Richtlinien dieser Anbieter.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist RecurseChat?', anchor: 'what-is-recursechat' },
      { label: 'Bezug', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'Wichtige Funktionen', anchor: 'key-features' },
      { label: 'Modelle und wo sie laufen', anchor: 'models' },
      { label: 'Datenfluss und Datenschutz', anchor: 'privacy' },
      { label: 'Für wen geeignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht prüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Konkurrenz und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufige Fragen', anchor: 'faq' },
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
          { type: 'one-sentence', text: 'RecurseChat ist eine Mac-Chat-App ohne offenen Quellcode, die laut Hersteller auf llama.cpp basiert, außerdem Ollama-Modelle, OpenAI-kompatible Endpunkte und Ihre eigenen OpenAI- und Anthropic-Schlüssel erreicht und seit dem 14. Mai 2026 kein Update erhalten hat.' },
          { type: 'plain-terms', text: 'Sie kaufen sie einmal im Mac App Store und chatten mit Modellen in einem Fenster; laut Hersteller bleiben Chats mit den eigenen Modellen auf Ihrem Rechner, während Claude- und ChatGPT-Chats an diese Anbieter gehen, und die App wurde seit mehr als sieben Monaten nicht aktualisiert.' },
        ],
        items: [
          'Pflege: Version 1.5.22 vom 14. Mai 2026 ist die neueste gelistete, 224 Tage vor dieser Rezension; die Warnung ist daher aktiv.',
          'Hersteller: RecurseChat LLC ist der Verkäufer im Mac App Store; als Entwickler ist Xiaoyi Chen genannt.',
          'Umfang: ein Chat-Client mit Dokument-Chat, Suche und Ordnungsfunktionen, kein Modell-Host für andere Apps.',
          'Plattform: Mac mit Apple Silicon; laut Dokumentation gibt es keinen kurzfristigen Plan für andere Betriebssysteme.',
          'Cloud: Claude- und ChatGPT-Chats brauchen laut Hersteller Ihre eigenen API-Schlüssel und das Netz; die eigenen Modelle brauchen laut Hersteller keine Internetverbindung.',
        ],
        callouts: [
          { type: 'warning', text: 'Kein Update seit 14. Mai 2026, seit mehr als sieben Monaten. Das Projekt wird möglicherweise nicht mehr gepflegt: Prüfen Sie, ob die App unter Ihrer macOS-Version noch läuft, bevor Sie sich darauf verlassen.' },
          { type: 'note', text: 'Diese Rezension beruht auf der Website, der Dokumentation und dem Mac-App-Store-Eintrag des Herstellers, geprüft am 24. Dezember 2026. PromptQuorum hat die App nicht installiert; Geschwindigkeit, Antwortqualität und das tatsächliche Netzwerkverhalten wurden daher nicht bewertet.' },
        ],
      },
      overview: {
        id: 'what-is-recursechat',
        title: 'Was ist RecurseChat?',
        content: [
          '**RecurseChat ist eine Mac-App zum Chatten mit Sprachmodellen von RecurseChat LLC.** Der Hersteller beschreibt sie als Möglichkeit, mit lokalen Modellen, Claude und ChatGPT in einer Mac-App zu chatten. Die Dokumentation nennt Chat mit PDF-, Markdown- und Textdateien, Volltextsuche, verschachtelte Ordner, Verzweigung von Nachrichten, ein schwebendes Chatfenster, Import des Verlaufs von ChatGPT und Claude, LaTeX und eine MCP-Beta.',
          'Der Mac App Store nennt RecurseChat LLC als Verkäufer und Xiaoyi Chen als Entwickler; der EU-Händlerhinweis des Stores gibt eine Adresse in Sacramento, Kalifornien, an. Die Schwester-App des Herstellers ist Inkstone, ein Markdown-Editor; diese Rezension behandelt nur RecurseChat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug',
        content: [
          '**RecurseChat ist ein Download aus dem Mac App Store zum Einmalpreis von 19,99 $ (22,99 € im deutschen Store), laut Hersteller und Store-Eintrag.**',
        ],
        columns: ['Option', 'Bezug'],
        rows: [
          { 'Option': 'Website', 'Bezug': '[recurse.chat](https://recurse.chat)' },
          { 'Option': 'Mac App Store', 'Bezug': '[RecurseChat](https://apps.apple.com/de/app/recursechat/id6476835702): 22,99 €, 99,5 MB' },
          { 'Option': 'Preisseite', 'Bezug': '[Preise](https://recurse.chat/pricing/): 19,99 $, gegenüber 29,99 $; kein Abo' },
          { 'Option': 'Testversion', 'Bezug': '[Test-Anmeldung](https://recurse.chat/trial/); Dauer und Grenzen nennt die Preisseite nicht' },
          { 'Option': 'Neueste Version', 'Bezug': '1.5.22, aktualisiert am 14. Mai 2026 (App Store)' },
          { 'Option': 'Dokumentation', 'Bezug': '[RecurseChat-Dokumentation](https://recurse.chat/docs/introduction/introduction/)' },
          { 'Option': 'Quellcode', 'Bezug': 'Von den Seiten des Herstellers nicht verlinkt' },
        ],
        note: 'Geprüfte Version: RecurseChat 1.5.22, zuletzt aktualisiert am 14. Mai 2026. Die Preise sind die US-Preise auf der Preisseite des Herstellers und im App Store am 24. Dezember 2026 sowie der Preis im deutschen App Store; prüfen Sie den aktuellen Preis im App Store.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Der App Store nennt macOS 13.3 oder neuer und einen Mac mit Apple-M1-Chip oder neuer; die Dokumentation nennt macOS Ventura 13.5 oder neuer und empfiehlt 16 GB RAM oder mehr.**',
        ],
        columns: ['Punkt', 'Was die Quellen sagen'],
        rows: [
          { 'Punkt': 'Mac', 'Was die Quellen sagen': 'Apple Silicon (M1 oder neuer), laut App Store und Doku' },
          { 'Punkt': 'macOS', 'Was die Quellen sagen': '13.3 oder neuer (App Store); 13.5 oder neuer (Doku)' },
          { 'Punkt': 'RAM', 'Was die Quellen sagen': '16 GB oder mehr empfohlen (Doku)' },
          { 'Punkt': 'Mit 8 GB RAM', 'Was die Quellen sagen': 'CPU-Inferenz für die Standardmodelle (Doku)' },
          { 'Punkt': 'Andere Systeme', 'Was die Quellen sagen': 'Kein kurzfristiger Plan, laut Doku' },
          { 'Punkt': 'Modelle', 'Was die Quellen sagen': 'Beim ersten Einsatz in der App geladen (FAQ)' },
          { 'Punkt': 'App-Größe', 'Was die Quellen sagen': '99,5 MB für die App (App-Store-Eintrag)' },
        ],
        note: 'Diese Angaben stammen aus der Dokumentation des Herstellers und dem App-Store-Eintrag; PromptQuorum hat auf keiner Hardware Geschwindigkeit oder Speicherbedarf gemessen.',
      },
      features: {
        id: 'key-features',
        title: 'Wichtige Funktionen',
        content: [
          '**Jeder Punkt unten stammt aus Dokumentation, Änderungsprotokoll und App-Store-Text des Herstellers; PromptQuorum hat keinen davon getestet.**',
        ],
        items: [
          '**Chat mit Dateien.** Chat mit PDF-, Markdown- und Textdateien mit lokalen Modellen oder Cloud-Anbietern; laut App-Store-Text nutzt der Dokument-Chat ein lokales Embedding-Modell und eine Vektordatenbank.',
          '**Ordnung und Suche.** Volltextsuche über viele Nachrichten, Lesezeichen, verschachtelte Ordner, Bearbeiten und Verzweigen von Nachrichten sowie mehrere Modelle in einem Chat.',
          '**Schwebender Chat und Menüleiste.** Ein schwebendes Chatfenster per Tastenkürzel (Standard ⌘ + ⇧ + Eingabe, anpassbar) und ein Menüleisten-Modus seit Version 1.4.21.',
          '**Import und Export.** Import des ChatGPT-Verlaufs und seit Version 1.5.17 des Claude-Chatverlaufs; Export Ihres Verlaufs jederzeit, laut Dokumentation.',
          '**MCP (Beta).** Model-Context-Protocol-Server lassen sich hinzufügen; der Hersteller kennzeichnet dies als Beta.',
        ],
      },
      models: {
        id: 'models',
        itemHeadings: true,
        title: 'Modelle und wo sie laufen',
        content: [
          '**Laut Dokumentation basiert RecurseChat auf llama.cpp und startet automatisch einen lokalen KI-Server; Cloud-Modelle brauchen Ihre eigenen API-Schlüssel.** Welches Modell wo läuft, hängt vom gewählten Modell ab.',
        ],
        columns: ['Modellquelle', 'Aussage des Herstellers'],
        rows: [
          { 'Modellquelle': 'Eingebaute Modelle', 'Aussage des Herstellers': 'In der App geladen und über llama.cpp ausgeführt; das Änderungsprotokoll nennt Phi 4 und Gemma 4 E4B' },
          { 'Modellquelle': 'GGUF-Dateien', 'Aussage des Herstellers': 'Eigene GGUF-Dateien verknüpfen; die meisten von llama.cpp unterstützten Modelle sollen laufen' },
          { 'Modellquelle': 'Hugging Face', 'Aussage des Herstellers': 'GGUF-Modelle aus dem Hugging Face Hub' },
          { 'Modellquelle': 'Ollama', 'Aussage des Herstellers': 'Modelle aus einem laufenden Ollama-Server importieren' },
          { 'Modellquelle': 'OpenAI-kompatibler Endpunkt', 'Aussage des Herstellers': 'Jeder Anbieter mit diesem API-Format, etwa Ollama, Groq oder Azure OpenAI' },
          { 'Modellquelle': 'OpenAI und Anthropic', 'Aussage des Herstellers': 'Ihr eigener API-Schlüssel; die Richtlinien dieser Anbieter gelten' },
        ],
        note: 'Das sind Aussagen des Herstellers. Die Seite zu den Standardmodellen in der Dokumentation ist älter als das Änderungsprotokoll; prüfen Sie die aktuelle Modellliste in der App. PromptQuorum hat weder Qualität noch Geschwindigkeit getestet.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die Datenschutzerklärung des Herstellers sagt, dass er keine Daten zu Ihrer Nutzung erhebt, speichert, überwacht oder weitergibt, und die FAQ sagt, dass bei lokalen KI-Modellen die Chats Ihren Rechner nie verlassen.** Das Datenschutzlabel im App Store, das der Entwickler selbst angibt, lautet „Daten werden nicht erfasst“; Apple weist darauf hin, dass es dies nicht geprüft hat.',
          'Die Erklärung ergänzt, dass der Hersteller aggregierte App-Store-Daten wie Downloads, Website-Statistiken sowie freiwillig übermittelte E-Mail-Adressen oder Rückmeldungen erhebt. Für OpenAI- oder Anthropic-Schlüssel gilt laut Erklärung die Datenschutzrichtlinie dieser Anbieter für die gesendeten Daten. Die Dokumentation sagt, die App laufe in der Mac App Sandbox und könne nur auf von Ihnen gewählte Dateien zugreifen.',
        ],
        callouts: [
          { type: 'note', text: 'Das sind Erklärungen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht. Geben Sie keine vertraulichen Daten in einen Chat ein, bevor Sie die App selbst geprüft haben.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Mac-Nutzer mit Apple Silicon**, die ein Chatfenster für GGUF-Modelle, Ollama-Modelle und Cloud-Anbieter wollen, mit Einmalpreis statt Abonnement.',
          '**Menschen, die bereits ChatGPT oder Claude nutzen** und ihren Verlauf importieren und durchsuchen möchten, laut Hersteller.',
          '**Nutzer, die eine App ohne Update seit dem 14. Mai 2026 akzeptieren** und zuerst prüfen, ob sie unter ihrer macOS-Version läuft.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Pflege.** Kein Update seit 14. Mai 2026; ob die App unter dem neuesten macOS läuft, wurde nicht getestet.',
          '**Datenfluss.** Die Aussagen des Herstellers, dass Chats auf dem Rechner bleiben, wurden nicht per Netzwerkanalyse geprüft.',
          '**Qualität und Tempo.** Antwortqualität, Geschwindigkeit und Speicherbedarf eines Modells wurden nicht gemessen.',
          '**Modellliste.** Die Dokumentation nennt ältere Modelle als das Änderungsprotokoll; die aktuelle Liste sieht man nur in der App.',
          '**Testversion.** Dauer und Grenzen der Testversion nennen die gelesenen Seiten nicht.',
          '**Sprache.** Keine der gelesenen Seiten erwähnt Spracheingabe oder -ausgabe.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenz und Alternativen',
        content: [
          'Diese drei getesteten Desktop-Chat-Apps sind die nächsten Alternativen im Verzeichnis; jede unterscheidet sich von RecurseChat in Plattform, Preismodell oder Lizenz.',
        ],
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Hauptunterschied'],
        rows: [
          { 'App': '[BoltAI](/de/power-local-llm/boltai-review)', 'Plattformen': 'Mac', 'Preis / Lizenz': 'Freemium / Quellcode nicht offen', 'Hauptunterschied': 'Nativer Mac-Client für Ollama und Cloud-Anbieter' },
          { 'App': '[Msty](/de/power-local-llm/msty-review)', 'Plattformen': 'Mac, Windows, Linux', 'Preis / Lizenz': 'Freemium / Quellcode nicht offen', 'Hauptunterschied': 'Desktop-Chat und Modellverwaltung auf drei Systemen' },
          { 'App': '[Jan](/de/power-local-llm/jan-review)', 'Plattformen': 'Mac, Windows, Linux', 'Preis / Lizenz': 'Apache 2.0 (Variante)', 'Hauptunterschied': 'Quelloffener Desktop-Chat mit eigenem Modell-Hub' },
        ],
        note: 'Prüfen Sie aktuellen Preis, Lizenz und Plattformen jeder App auf deren eigener Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Wird RecurseChat noch gepflegt?',
            a: 'Nach den gelesenen Belegen nicht: Die neueste Version 1.5.22 stammt vom 14. Mai 2026, mehr als sieben Monate vor dieser Rezension. Das Projekt wird möglicherweise nicht mehr gepflegt; prüfen Sie, ob es unter Ihrer macOS-Version läuft.',
          },
          {
            q: 'Wie führt RecurseChat Modelle aus?',
            a: 'Laut Dokumentation basiert die App auf llama.cpp und startet automatisch einen lokalen Server. Sie kann außerdem Modelle aus einem laufenden Ollama-Server importieren und OpenAI-kompatible Endpunkte aufrufen.',
          },
          {
            q: 'Was kostet es?',
            a: 'Laut Preisseite des Herstellers und Mac App Store 19,99 $ einmalig, gegenüber 29,99 $, ohne Abonnement; im deutschen App Store 22,99 €. Der Hersteller bietet eine Testversion über eine Anmeldeseite an, ohne die Dauer zu nennen.',
          },
          {
            q: 'Funktioniert es mit Ollama?',
            a: 'Ja, laut Dokumentation: Bei laufendem Ollama lassen sich dessen Modelle in den App-Einstellungen importieren; Ollama-Vision-Modelle nennt das Änderungsprotokoll.',
          },
          {
            q: 'Welche Funktionen brauchen das Internet?',
            a: 'Laut Hersteller brauchen Chats mit den eigenen Modellen keine Internetverbindung; Claude- und ChatGPT-Chats, Downloads von Hugging Face und OpenAI-kompatible Endpunkte schon.',
          },
          {
            q: 'Läuft es unter Windows, auf dem iPhone oder Android?',
            a: 'Die Dokumentation nennt Macs mit Apple Silicon und sagt, dass es keinen kurzfristigen Plan für andere Betriebssysteme gibt; der App-Store-Eintrag gilt nur für den Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'RecurseChat bündelt GGUF-Modelle über llama.cpp, importierte Ollama-Modelle und Ihre eigenen OpenAI- und Anthropic-Schlüssel in einem Mac-Chatfenster und kostet laut Hersteller einmalig 19,99 $. Dagegen steht: Der Quellcode ist nicht offen, es läuft nur auf dem Mac, es gab seit dem 14. Mai 2026 kein Update und das Projekt wird möglicherweise nicht mehr gepflegt, und PromptQuorum hat nichts praktisch getestet, sodass Geschwindigkeit, Qualität und die Datenaussagen des Herstellers ungeprüft sind. Es passt zu Nutzern von Macs mit Apple Silicon, die diese Grenzen akzeptieren; wer eine aktiv gepflegte, quelloffene oder plattformübergreifende App braucht, sollte die Alternativen vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[RecurseChat-Website](https://recurse.chat) — Beschreibung, Plattformen und Datenschutzangaben, geprüft am 24. Dezember 2026.',
          '[RecurseChat-Preise](https://recurse.chat/pricing/) — Einmalpreis von 19,99 $, enthaltene Funktionen und Testversion, geprüft am 24. Dezember 2026.',
          '[RecurseChat-Datenschutzerklärung](https://recurse.chat/privacy/) — Aussagen zur Datenerhebung und zu Drittanbietern.',
          '[RecurseChat-Doku: Einführung](https://recurse.chat/docs/introduction/introduction/) — Funktionen, Sandbox und Modellunterstützung.',
          '[RecurseChat-Doku: FAQ](https://recurse.chat/docs/resources/faq/) — Systemanforderungen, llama.cpp, Ollama und Antworten zum Datenschutz.',
          '[RecurseChat-Doku: Änderungsprotokoll](https://recurse.chat/docs/resources/changelog/) — Version 1.5.22 und frühere Versionen.',
          '[Mac App Store: RecurseChat](https://apps.apple.com/de/app/recursechat/id6476835702) — Version 1.5.22 vom 14. Mai 2026, Preis, Anforderungen und Datenschutzlabel.',
          '[Mac-App-Store-Händlerhinweis (Deutschland)](https://apps.apple.com/de/app/recursechat/id6476835702) — RecurseChat LLC, Sacramento, Kalifornien.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[BoltAI-Rezension](/de/power-local-llm/boltai-review) — ein nativer Mac-Chat-Client für Ollama und Cloud-Anbieter.',
          '[Msty-Rezension](/de/power-local-llm/msty-review) — eine Desktop-Chat-App und Modellverwaltung.',
          '[Jan-Rezension](/de/power-local-llm/jan-review) — eine quelloffene Desktop-Chat-App.',
          '[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },

  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/recursechat-review-hero-es.webp',
    title: 'Reseña de RecurseChat: app de chat para Mac con motor llama.cpp y opciones en la nube',
    seoTitle: 'Reseña de RecurseChat: chat para Mac, llama.cpp, Ollama',
    intro:
      'RecurseChat es una app de chat de código cerrado para Mac con Apple silicon que se vende en la Mac App Store con pago único (22,99 € en la tienda española; 19,99 $ según la página de precios del desarrollador). Según la documentación del desarrollador, funciona con llama.cpp, importa modelos de un servidor Ollama en marcha y puede llamar a endpoints compatibles con OpenAI y a tus propias claves de OpenAI y Anthropic. Su última actualización fue la versión 1.5.22 del 14 de mayo de 2026, por lo que se aplica un aviso de proyecto sin mantenimiento reciente.',
    metaDescription:
      'Reseña de RecurseChat: chat para Mac con llama.cpp según su desarrollador, Ollama, nube y requisitos; sin actualizar desde el 14 de mayo de 2026.',
    twitterDescription:
      'Reseña de RecurseChat: app de chat para Mac con motor llama.cpp según el desarrollador, importación de Ollama y proveedores en la nube. Precio, requisitos, flujo de datos y lo que no pudimos verificar; sin actualización desde el 14 de mayo de 2026.',
    audience:
      'Usuarios de Mac con Apple silicon que quieren una sola ventana de chat para modelos GGUF, modelos de Ollama y sus propias claves de OpenAI y Anthropic, y que necesitan saber qué dice el desarrollador sobre dónde se procesan los chats y que la app no recibe actualizaciones desde el 14 de mayo de 2026.',
    readTime: '8 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de RecurseChat',
    targetKeywords: [
      'reseña recursechat',
      'recursechat mac',
      'recursechat precio',
      'recursechat ollama',
      'recursechat gguf llama.cpp',
      'app de chat para mac con modelos gguf',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Aviso: RecurseChat no recibe actualizaciones desde el 14 de mayo de 2026 (versión 1.5.22), hace más de siete meses, y puede estar sin mantenimiento: comprueba que funciona en tu versión de macOS antes de depender de ella.** Es una app de chat para Mac de código cerrado que, según su desarrollador, ejecuta modelos con llama.cpp, importa modelos de Ollama y puede usar endpoints compatibles con OpenAI y tus propias claves de API de OpenAI y Anthropic; la página de precios del desarrollador indica 19,99 $ una sola vez, sin suscripción (22,99 € en la App Store española).',
    quickAnswerTop: {
      es: {
        question: '¿Tus chats se quedan en tu Mac con RecurseChat?',
        answer:
          'Según el desarrollador, sí cuando usas los modelos propios de la app: las preguntas frecuentes dicen que con modelos locales los chats nunca salen de tu equipo, y la política de privacidad dice que el desarrollador no recopila, almacena, supervisa ni comparte datos sobre tu uso. Los chats con modelos de Claude o ChatGPT van a esos proveedores, y las descargas desde Hugging Face usan la red. PromptQuorum no ha inspeccionado el tráfico de red.',
        bullets: [
          'Aviso: sin actualización desde el 14 de mayo de 2026 (versión 1.5.22); el proyecto puede estar sin mantenimiento.',
          'Código cerrado: las páginas del desarrollador no enlazan código fuente. Precio según el desarrollador: 19,99 $ una vez, sin suscripción.',
          'Solo Mac, según la documentación: Apple silicon; la App Store indica macOS 13.3 o posterior y la documentación, 13.5.',
          'Modelos, según la documentación: motor llama.cpp, archivos GGUF, GGUF de Hugging Face, importación de Ollama, endpoints compatibles con OpenAI.',
          'Nube, según el desarrollador: los modelos de OpenAI y Anthropic requieren tus propias claves de API y se rigen por las políticas de esos proveedores.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es RecurseChat?', anchor: 'what-is-recursechat' },
      { label: 'Cómo conseguirla', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Funciones principales', anchor: 'key-features' },
      { label: 'Modelos y dónde se ejecutan', anchor: 'models' },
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
          { type: 'one-sentence', text: 'RecurseChat es una app de chat para Mac de código cerrado que, según su desarrollador, funciona con llama.cpp, alcanza además modelos de Ollama, endpoints compatibles con OpenAI y tus propias claves de OpenAI y Anthropic, y no recibe actualizaciones desde el 14 de mayo de 2026.' },
          { type: 'plain-terms', text: 'La compras una vez en la Mac App Store y chateas con modelos en una sola ventana; según el desarrollador, los chats con sus modelos propios se quedan en tu equipo, mientras que los chats de Claude y ChatGPT van a esos proveedores, y la app lleva más de siete meses sin actualizarse.' },
        ],
        items: [
          'Mantenimiento: la versión 1.5.22 del 14 de mayo de 2026 es la más reciente listada, 224 días antes de esta reseña, así que el aviso está activo.',
          'Desarrollador: RecurseChat LLC figura como vendedor en la Mac App Store; el desarrollador listado es Xiaoyi Chen.',
          'Alcance: un cliente de chat con chat de documentos, búsqueda y funciones de organización, no un servidor de modelos para otras apps.',
          'Plataforma: Mac con Apple silicon; la documentación dice que no hay un plan inmediato para otros sistemas operativos.',
          'Nube: los chats de Claude y ChatGPT requieren tus propias claves de API y la red, según el desarrollador; este dice que sus modelos propios no necesitan conexión a internet.',
        ],
        callouts: [
          { type: 'warning', text: 'Sin actualización desde el 14 de mayo de 2026, hace más de siete meses. El proyecto puede estar sin mantenimiento: comprueba que la app sigue funcionando en tu versión de macOS antes de depender de ella.' },
          { type: 'note', text: 'Esta reseña se basa en el sitio web, la documentación y la ficha de la Mac App Store del desarrollador, consultados el 24 de diciembre de 2026. PromptQuorum no ha instalado la app, por lo que no se evalúan la velocidad, la calidad de las respuestas ni el comportamiento real de red.' },
        ],
      },
      overview: {
        id: 'what-is-recursechat',
        title: '¿Qué es RecurseChat?',
        content: [
          '**RecurseChat es una app para Mac para chatear con modelos de lenguaje, creada por RecurseChat LLC.** El desarrollador la describe como una forma de chatear con modelos locales, Claude y ChatGPT desde una sola app de Mac. Su documentación menciona chat con archivos PDF, Markdown y de texto, búsqueda de texto completo, carpetas anidadas, ramificación de mensajes, una ventana de chat flotante, importación del historial de ChatGPT y Claude, LaTeX y una beta de MCP.',
          'La Mac App Store indica a RecurseChat LLC como vendedor y a Xiaoyi Chen como desarrollador; el aviso de comerciante de la UE de la tienda da una dirección en Sacramento, California. La app hermana del desarrollador es Inkstone, un editor de Markdown, y esta reseña cubre solo RecurseChat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirla',
        content: [
          '**RecurseChat se descarga de la Mac App Store con un precio único de 19,99 $ (22,99 € en la tienda española), según el desarrollador y la ficha de la tienda.**',
        ],
        columns: ['Opción', 'Cómo conseguirla'],
        rows: [
          { 'Opción': 'Sitio web', 'Cómo conseguirla': '[recurse.chat](https://recurse.chat)' },
          { 'Opción': 'Mac App Store', 'Cómo conseguirla': '[RecurseChat](https://apps.apple.com/es/app/recursechat/id6476835702): 22,99 €, 99,5 MB' },
          { 'Opción': 'Página de precios', 'Cómo conseguirla': '[Precios](https://recurse.chat/pricing/): 19,99 $, frente a 29,99 $; sin suscripción' },
          { 'Opción': 'Prueba', 'Cómo conseguirla': '[Registro de prueba](https://recurse.chat/trial/); duración y límites no indicados en la página de precios' },
          { 'Opción': 'Última versión', 'Cómo conseguirla': '1.5.22, actualizada el 14 de mayo de 2026 (App Store)' },
          { 'Opción': 'Documentación', 'Cómo conseguirla': '[Documentación de RecurseChat](https://recurse.chat/docs/introduction/introduction/)' },
          { 'Opción': 'Código fuente', 'Cómo conseguirla': 'No enlazado desde las páginas del desarrollador' },
        ],
        note: 'Versión revisada: RecurseChat 1.5.22, última actualización el 14 de mayo de 2026. Los precios en dólares son los de EE. UU. en la página de precios del desarrollador y en la App Store el 24 de diciembre de 2026, y el precio en euros es el de la App Store española; confirma el precio actual en la App Store.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La App Store indica macOS 13.3 o posterior y un Mac con chip Apple M1 o posterior; la documentación indica macOS Ventura 13.5 o posterior y recomienda 16 GB de RAM o más.**',
        ],
        columns: ['Elemento', 'Qué dicen las fuentes'],
        rows: [
          { 'Elemento': 'Mac', 'Qué dicen las fuentes': 'Apple silicon (M1 o posterior), según App Store y docs' },
          { 'Elemento': 'macOS', 'Qué dicen las fuentes': '13.3 o posterior (App Store); 13.5 o posterior (docs)' },
          { 'Elemento': 'RAM', 'Qué dicen las fuentes': 'Se recomiendan 16 GB o más (docs)' },
          { 'Elemento': 'Con 8 GB de RAM', 'Qué dicen las fuentes': 'Inferencia en CPU para los modelos por defecto (docs)' },
          { 'Elemento': 'Otros sistemas', 'Qué dicen las fuentes': 'Sin plan inmediato, según las docs' },
          { 'Elemento': 'Modelos', 'Qué dicen las fuentes': 'Se descargan en la app en el primer uso (FAQ)' },
          { 'Elemento': 'Tamaño de la app', 'Qué dicen las fuentes': '99,5 MB la app (ficha de la App Store)' },
        ],
        note: 'Estas cifras proceden de la documentación del desarrollador y de la ficha de la App Store; PromptQuorum no midió velocidad ni uso de memoria en ningún equipo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones principales',
        content: [
          '**Todo lo que sigue procede de la documentación, el registro de cambios y el texto de la App Store del desarrollador; PromptQuorum no ha probado nada.**',
        ],
        items: [
          '**Chat con archivos.** Chat con archivos PDF, Markdown y de texto con modelos locales o proveedores en la nube; según el texto de la App Store, el chat de documentos usa un modelo de embeddings local y una base de datos vectorial.',
          '**Organización y búsqueda.** Búsqueda de texto completo en muchos mensajes, marcadores, carpetas anidadas, edición y ramificación de mensajes y varios modelos en un mismo chat.',
          '**Chat flotante y barra de menús.** Una ventana de chat flotante con atajo (por defecto ⌘ + ⇧ + Intro, personalizable) y un modo de barra de menús añadido en la versión 1.4.21.',
          '**Importar y exportar.** Importación del historial de ChatGPT y, desde la versión 1.5.17, del historial de chats de Claude; exportación de tu historial en cualquier momento, según la documentación.',
          '**MCP (beta).** Se pueden añadir servidores del Model Context Protocol; el desarrollador lo marca como beta.',
        ],
      },
      models: {
        id: 'models',
        itemHeadings: true,
        title: 'Modelos y dónde se ejecutan',
        content: [
          '**Según la documentación, RecurseChat funciona con llama.cpp por debajo e inicia automáticamente un servidor de IA local; los modelos en la nube requieren tus propias claves de API.** Qué modelo se ejecuta dónde depende del modelo que elijas.',
        ],
        columns: ['Origen del modelo', 'Qué dice el desarrollador'],
        rows: [
          { 'Origen del modelo': 'Modelos integrados', 'Qué dice el desarrollador': 'Se descargan en la app y se ejecutan con llama.cpp; el registro de cambios cita Phi 4 y Gemma 4 E4B' },
          { 'Origen del modelo': 'Archivos GGUF', 'Qué dice el desarrollador': 'Enlaza tus propios archivos GGUF; deberían funcionar la mayoría de los modelos que admite llama.cpp' },
          { 'Origen del modelo': 'Hugging Face', 'Qué dice el desarrollador': 'Modelos GGUF de Hugging Face Hub' },
          { 'Origen del modelo': 'Ollama', 'Qué dice el desarrollador': 'Importa modelos de un servidor Ollama en marcha' },
          { 'Origen del modelo': 'Endpoint compatible con OpenAI', 'Qué dice el desarrollador': 'Cualquier proveedor con ese formato de API, como Ollama, Groq o Azure OpenAI' },
          { 'Origen del modelo': 'OpenAI y Anthropic', 'Qué dice el desarrollador': 'Tu propia clave de API; se aplican las políticas de esos proveedores' },
        ],
        note: 'Son afirmaciones del desarrollador. La página de modelos por defecto de la documentación es anterior al registro de cambios, así que consulta la lista actual en la app; PromptQuorum no probó calidad ni velocidad.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La política de privacidad del desarrollador dice que no recopila, almacena, supervisa ni comparte datos relacionados con tu uso, y las preguntas frecuentes dicen que si usas modelos de IA locales los chats nunca salen de tu equipo.** La etiqueta de privacidad de la App Store, que declara el propio desarrollador, indica «Datos no recopilados»; Apple señala que no la ha verificado.',
          'La política añade que el desarrollador recopila datos agregados de la App Store, como descargas, analítica del sitio web y el correo o los comentarios que envíes voluntariamente. Para las claves de OpenAI o Anthropic, la política dice que rigen las políticas de privacidad de esos proveedores para los datos que envíes. La documentación dice que la app se ejecuta en el Mac App Sandbox y solo accede a los archivos que seleccionas.',
        ],
        callouts: [
          { type: 'note', text: 'Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red. No introduzcas datos confidenciales en ningún chat antes de comprobar la app por tu cuenta.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac con Apple silicon** que quieren una ventana de chat para modelos GGUF, modelos de Ollama y proveedores en la nube, con un precio único en lugar de suscripción.',
          '**Quienes ya usan ChatGPT o Claude** y quieren importar y buscar su historial, según el desarrollador.',
          '**Usuarios que aceptan una app sin actualizaciones desde el 14 de mayo de 2026** y comprueban primero que funciona en su versión de macOS.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Mantenimiento.** Sin actualización desde el 14 de mayo de 2026; no se probó si la app funciona en el macOS más reciente.',
          '**Flujo de datos.** Las afirmaciones del desarrollador de que los chats se quedan en el equipo no se comprobaron con inspección de red.',
          '**Calidad y velocidad.** No se midieron la calidad de las respuestas, la velocidad ni el uso de memoria de ningún modelo.',
          '**Lista de modelos.** La documentación cita modelos más antiguos que el registro de cambios; la lista actual solo se ve en la app.',
          '**Prueba.** Las páginas leídas no indican la duración ni los límites de la prueba.',
          '**Voz.** Ninguna de las páginas leídas menciona entrada o salida de voz.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        content: [
          'Estas tres apps de chat de escritorio reseñadas son las alternativas más cercanas del directorio; cada una se diferencia de RecurseChat en plataforma, modelo de precio o licencia.',
        ],
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          { 'App': '[BoltAI](/es/power-local-llm/boltai-review)', 'Plataformas': 'Mac', 'Precio / licencia': 'Freemium / código cerrado', 'Diferencia clave': 'Cliente nativo de Mac para Ollama y proveedores en la nube' },
          { 'App': '[Msty](/es/power-local-llm/msty-review)', 'Plataformas': 'Mac, Windows, Linux', 'Precio / licencia': 'Freemium / código cerrado', 'Diferencia clave': 'Chat de escritorio y gestor de modelos en tres sistemas' },
          { 'App': '[Jan](/es/power-local-llm/jan-review)', 'Plataformas': 'Mac, Windows, Linux', 'Precio / licencia': 'Apache 2.0 (variante)', 'Diferencia clave': 'Chat de escritorio de código abierto con su propio catálogo de modelos' },
        ],
        note: 'Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿RecurseChat sigue recibiendo mantenimiento?',
            a: 'Según las pruebas leídas, no: la versión más reciente, la 1.5.22, es del 14 de mayo de 2026, más de siete meses antes de esta reseña. El proyecto puede estar sin mantenimiento, así que comprueba que funciona en tu versión de macOS.',
          },
          {
            q: '¿Cómo ejecuta RecurseChat los modelos?',
            a: 'Según su documentación, funciona con llama.cpp por debajo e inicia un servidor local automáticamente. También puede importar modelos de un servidor Ollama en marcha y llamar a endpoints compatibles con OpenAI.',
          },
          {
            q: '¿Cuánto cuesta?',
            a: 'Según la página de precios del desarrollador y la Mac App Store, 19,99 $ una vez, frente a 29,99 $, sin suscripción; en la App Store española, 22,99 €. El desarrollador ofrece una prueba mediante una página de registro sin indicar su duración.',
          },
          {
            q: '¿Funciona con Ollama?',
            a: 'Sí, según la documentación: con Ollama en marcha, puedes importar sus modelos en los ajustes de la app, y el registro de cambios cita los modelos de visión de Ollama.',
          },
          {
            q: '¿Qué funciones necesitan internet?',
            a: 'Según el desarrollador, los chats con sus modelos propios no necesitan conexión a internet; los chats de Claude y ChatGPT, las descargas de Hugging Face y los endpoints compatibles con OpenAI sí.',
          },
          {
            q: '¿Funciona en Windows, iPhone o Android?',
            a: 'La documentación indica Mac con Apple silicon y dice que no hay un plan inmediato para otros sistemas operativos; la ficha de la App Store es solo para Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'RecurseChat reúne modelos GGUF con llama.cpp, modelos importados de Ollama y tus propias claves de OpenAI y Anthropic en una sola ventana de chat para Mac, y cuesta 19,99 $ una vez según su desarrollador. En contra: es de código cerrado, solo para Mac, no recibe actualizaciones desde el 14 de mayo de 2026 y puede estar sin mantenimiento, y PromptQuorum no probó nada de forma práctica, así que la velocidad, la calidad y las afirmaciones del desarrollador sobre los datos no están verificadas. Encaja con usuarios de Mac con Apple silicon que acepten esos límites; quien necesite una app mantenida activamente, de código abierto o multiplataforma debería comparar las alternativas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de RecurseChat](https://recurse.chat) — descripción, plataformas y afirmaciones de privacidad, consultado el 24 de diciembre de 2026.',
          '[Precios de RecurseChat](https://recurse.chat/pricing/) — precio único de 19,99 $, funciones incluidas y prueba, consultado el 24 de diciembre de 2026.',
          '[Política de privacidad de RecurseChat](https://recurse.chat/privacy/) — declaraciones sobre recopilación de datos y proveedores externos.',
          '[Documentación de RecurseChat: introducción](https://recurse.chat/docs/introduction/introduction/) — funciones, sandbox y compatibilidad de modelos.',
          '[Documentación de RecurseChat: preguntas frecuentes](https://recurse.chat/docs/resources/faq/) — requisitos del sistema, llama.cpp, Ollama y respuestas de privacidad.',
          '[Documentación de RecurseChat: registro de cambios](https://recurse.chat/docs/resources/changelog/) — versión 1.5.22 y versiones anteriores.',
          '[Mac App Store: RecurseChat](https://apps.apple.com/es/app/recursechat/id6476835702) — versión 1.5.22 del 14 de mayo de 2026, precio, requisitos y etiqueta de privacidad.',
          '[Aviso de comerciante de la Mac App Store (Alemania)](https://apps.apple.com/de/app/recursechat/id6476835702) — RecurseChat LLC, Sacramento, California.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de BoltAI](/es/power-local-llm/boltai-review) — un cliente de chat nativo para Mac con Ollama y proveedores en la nube.',
          '[Reseña de Msty](/es/power-local-llm/msty-review) — una app de chat de escritorio y gestor de modelos.',
          '[Reseña de Jan](/es/power-local-llm/jan-review) — una app de chat de escritorio de código abierto.',
          '[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },

  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/recursechat-review-hero-fr.webp',
    title: 'Test de RecurseChat : appli de chat pour Mac avec moteur llama.cpp et options cloud',
    seoTitle: 'Test de RecurseChat : chat pour Mac, llama.cpp, Ollama',
    intro:
      'RecurseChat est une appli de chat à code fermé pour les Mac à puce Apple silicon, vendue sur le Mac App Store en achat unique (22,99 € sur le store français ; 19,99 $ selon la page de tarifs de l’éditeur). D’après la documentation de l’éditeur, elle repose sur llama.cpp, importe des modèles depuis un serveur Ollama en cours d’exécution et peut appeler des points d’accès compatibles OpenAI ainsi que vos propres clés OpenAI et Anthropic. Sa dernière mise à jour est la version 1.5.22 du 14 mai 2026 ; un avertissement de projet sans mise à jour récente s’applique donc.',
    metaDescription:
      'Test de RecurseChat : chat Mac avec llama.cpp selon l’éditeur, import Ollama, options cloud et configuration ; aucune mise à jour depuis le 14 mai 2026.',
    twitterDescription:
      'Test de RecurseChat : appli de chat pour Mac avec moteur llama.cpp selon l’éditeur, import Ollama et fournisseurs cloud. Prix, configuration, flux de données et ce que nous n’avons pas pu vérifier ; aucune mise à jour depuis le 14 mai 2026.',
    audience:
      'Utilisateurs de Mac à puce Apple silicon qui veulent une seule fenêtre de chat pour des modèles GGUF, des modèles Ollama et leurs propres clés OpenAI et Anthropic, et qui doivent savoir ce que l’éditeur dit du traitement des conversations et que l’appli n’a pas été mise à jour depuis le 14 mai 2026.',
    readTime: '8 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test de RecurseChat',
    targetKeywords: [
      'test recursechat',
      'recursechat mac',
      'recursechat prix',
      'recursechat ollama',
      'recursechat gguf llama.cpp',
      'appli de chat mac modèles gguf',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Avertissement : RecurseChat n’a reçu aucune mise à jour depuis le 14 mai 2026 (version 1.5.22), soit depuis plus de sept mois, et n’est peut-être plus maintenue : vérifiez qu’elle fonctionne avec votre version de macOS avant de vous y fier.** C’est une appli de chat pour Mac à code fermé qui, selon son éditeur, exécute des modèles via llama.cpp, importe des modèles Ollama et peut utiliser des points d’accès compatibles OpenAI ainsi que vos propres clés d’API OpenAI et Anthropic ; la page de tarifs de l’éditeur indique 19,99 $ une seule fois, sans abonnement (22,99 € sur l’App Store français).',
    quickAnswerTop: {
      fr: {
        question: 'Vos conversations restent-elles sur votre Mac avec RecurseChat ?',
        answer:
          'Selon l’éditeur, oui pour les modèles propres à l’appli : la FAQ indique qu’avec des modèles locaux les conversations ne quittent jamais votre machine, et la politique de confidentialité indique que l’éditeur ne collecte, ne stocke, ne surveille ni ne partage aucune donnée liée à votre usage. Les conversations avec des modèles Claude ou ChatGPT partent chez ces fournisseurs, et les téléchargements depuis Hugging Face utilisent le réseau. PromptQuorum n’a pas inspecté le trafic réseau.',
        bullets: [
          'Avertissement : aucune mise à jour depuis le 14 mai 2026 (version 1.5.22) ; le projet n’est peut-être plus maintenu.',
          'Code fermé : les pages de l’éditeur ne renvoient vers aucun code source. Prix selon l’éditeur : 19,99 $ une fois, sans abonnement.',
          'Mac uniquement, selon la documentation : Apple silicon ; l’App Store indique macOS 13.3 ou ultérieur, la documentation 13.5.',
          'Modèles, selon la documentation : moteur llama.cpp, fichiers GGUF, GGUF de Hugging Face, import Ollama, points d’accès compatibles OpenAI.',
          'Cloud, selon l’éditeur : les modèles OpenAI et Anthropic nécessitent vos propres clés d’API et relèvent des politiques de ces fournisseurs.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu’est-ce que RecurseChat ?', anchor: 'what-is-recursechat' },
      { label: 'Où l’obtenir', anchor: 'get-it' },
      { label: 'Configuration requise', anchor: 'requirements' },
      { label: 'Fonctions principales', anchor: 'key-features' },
      { label: 'Modèles et lieu d’exécution', anchor: 'models' },
      { label: 'Flux de données et confidentialité', anchor: 'privacy' },
      { label: 'À qui s’adresse-t-elle', anchor: 'who-should-use' },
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
          { type: 'one-sentence', text: 'RecurseChat est une appli de chat pour Mac à code fermé qui, selon son éditeur, repose sur llama.cpp, accède aussi à des modèles Ollama, à des points d’accès compatibles OpenAI et à vos propres clés OpenAI et Anthropic, et n’a reçu aucune mise à jour depuis le 14 mai 2026.' },
          { type: 'plain-terms', text: 'Vous l’achetez une fois sur le Mac App Store et discutez avec des modèles dans une seule fenêtre ; selon l’éditeur, les conversations avec ses propres modèles restent sur votre machine, tandis que celles avec Claude et ChatGPT vont chez ces fournisseurs, et l’appli n’a pas été mise à jour depuis plus de sept mois.' },
        ],
        items: [
          'Maintenance : la version 1.5.22 du 14 mai 2026 est la plus récente listée, 224 jours avant ce test ; l’avertissement est donc actif.',
          'Éditeur : RecurseChat LLC est le vendeur sur le Mac App Store ; le développeur indiqué est Xiaoyi Chen.',
          'Périmètre : un client de chat avec chat de documents, recherche et fonctions d’organisation, pas un hébergeur de modèles pour d’autres applis.',
          'Plateforme : Mac à puce Apple silicon ; la documentation indique qu’aucun autre système d’exploitation n’est prévu à court terme.',
          'Cloud : les conversations Claude et ChatGPT exigent vos propres clés d’API et le réseau, selon l’éditeur ; il affirme que ses propres modèles n’ont pas besoin de connexion internet.',
        ],
        callouts: [
          { type: 'warning', text: 'Aucune mise à jour depuis le 14 mai 2026, soit plus de sept mois. Le projet n’est peut-être plus maintenu : vérifiez que l’appli fonctionne toujours avec votre version de macOS avant de vous y fier.' },
          { type: 'note', text: 'Ce test s’appuie sur le site web, la documentation et la fiche Mac App Store de l’éditeur, consultés le 24 décembre 2026. PromptQuorum n’a pas installé l’appli : la vitesse, la qualité des réponses et le comportement réseau réel ne sont donc pas évalués.' },
        ],
      },
      overview: {
        id: 'what-is-recursechat',
        title: 'Qu’est-ce que RecurseChat ?',
        content: [
          '**RecurseChat est une appli Mac pour discuter avec des modèles de langage, éditée par RecurseChat LLC.** L’éditeur la décrit comme un moyen de discuter avec des modèles locaux, Claude et ChatGPT depuis une seule appli Mac. Sa documentation cite le chat avec des fichiers PDF, Markdown et texte, la recherche plein texte, des dossiers imbriqués, la ramification des messages, une fenêtre de chat flottante, l’import de l’historique ChatGPT et Claude, LaTeX et une bêta MCP.',
          'Le Mac App Store indique RecurseChat LLC comme vendeur et Xiaoyi Chen comme développeur ; la mention de professionnel de l’UE du store donne une adresse à Sacramento, en Californie. L’appli sœur de l’éditeur est Inkstone, un éditeur Markdown ; ce test ne porte que sur RecurseChat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**RecurseChat se télécharge sur le Mac App Store au prix unique de 19,99 $ (22,99 € sur le store français), selon l’éditeur et la fiche du store.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          { 'Option': 'Site web', 'Comment l’obtenir': '[recurse.chat](https://recurse.chat)' },
          { 'Option': 'Mac App Store', 'Comment l’obtenir': '[RecurseChat](https://apps.apple.com/fr/app/recursechat/id6476835702) : 22,99 €, 99,5 Mo' },
          { 'Option': 'Page de tarifs', 'Comment l’obtenir': '[Tarifs](https://recurse.chat/pricing/) : 19,99 $, contre 29,99 $ ; sans abonnement' },
          { 'Option': 'Essai', 'Comment l’obtenir': '[Inscription à l’essai](https://recurse.chat/trial/) ; durée et limites non précisées sur la page de tarifs' },
          { 'Option': 'Dernière version', 'Comment l’obtenir': '1.5.22, mise à jour le 14 mai 2026 (App Store)' },
          { 'Option': 'Documentation', 'Comment l’obtenir': '[Documentation RecurseChat](https://recurse.chat/docs/introduction/introduction/)' },
          { 'Option': 'Code source', 'Comment l’obtenir': 'Aucun lien sur les pages de l’éditeur' },
        ],
        note: 'Version testée : RecurseChat 1.5.22, dernière mise à jour le 14 mai 2026. Les prix en dollars sont les prix américains de la page de tarifs de l’éditeur et de l’App Store au 24 décembre 2026, et le prix en euros est celui de l’App Store français ; confirmez le prix actuel dans l’App Store.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**L’App Store indique macOS 13.3 ou ultérieur et un Mac avec puce Apple M1 ou ultérieure ; la documentation indique macOS Ventura 13.5 ou ultérieur et recommande 16 Go de RAM ou plus.**',
        ],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          { 'Élément': 'Mac', 'Ce que disent les sources': 'Apple silicon (M1 ou ultérieur), selon l’App Store et la doc' },
          { 'Élément': 'macOS', 'Ce que disent les sources': '13.3 ou ultérieur (App Store) ; 13.5 ou ultérieur (doc)' },
          { 'Élément': 'RAM', 'Ce que disent les sources': '16 Go ou plus recommandés (doc)' },
          { 'Élément': 'Avec 8 Go de RAM', 'Ce que disent les sources': 'Inférence CPU pour les modèles par défaut (doc)' },
          { 'Élément': 'Autres systèmes', 'Ce que disent les sources': 'Aucun projet immédiat, selon la doc' },
          { 'Élément': 'Modèles', 'Ce que disent les sources': 'Téléchargés dans l’appli au premier usage (FAQ)' },
          { 'Élément': 'Taille de l’appli', 'Ce que disent les sources': '99,5 Mo pour l’appli (fiche App Store)' },
        ],
        note: 'Ces chiffres viennent de la documentation de l’éditeur et de la fiche App Store ; PromptQuorum n’a mesuré ni la vitesse ni la consommation de mémoire sur aucun matériel.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions principales',
        content: [
          '**Chaque élément ci-dessous provient de la documentation, du journal des modifications et du texte App Store de l’éditeur ; PromptQuorum n’en a testé aucun.**',
        ],
        items: [
          '**Chat avec des fichiers.** Chat avec des fichiers PDF, Markdown et texte, avec des modèles locaux ou des fournisseurs cloud ; selon le texte App Store, le chat de documents utilise un modèle d’embeddings local et une base de données vectorielle.',
          '**Organisation et recherche.** Recherche plein texte sur de nombreux messages, signets, dossiers imbriqués, modification et ramification des messages, et plusieurs modèles dans une même conversation.',
          '**Chat flottant et barre des menus.** Une fenêtre de chat flottante ouverte par raccourci (par défaut ⌘ + ⇧ + Entrée, personnalisable) et un mode barre des menus ajouté dans la version 1.4.21.',
          '**Import et export.** Import de l’historique ChatGPT et, depuis la version 1.5.17, de l’historique des conversations Claude ; export de votre historique à tout moment, selon la documentation.',
          '**MCP (bêta).** Des serveurs Model Context Protocol peuvent être ajoutés ; l’éditeur les indique en bêta.',
        ],
      },
      models: {
        id: 'models',
        itemHeadings: true,
        title: 'Modèles et lieu d’exécution',
        content: [
          '**Selon la documentation, RecurseChat repose sur llama.cpp et démarre automatiquement un serveur d’IA local ; les modèles cloud exigent vos propres clés d’API.** Le lieu d’exécution dépend du modèle choisi.',
        ],
        columns: ['Source du modèle', 'Ce que dit l’éditeur'],
        rows: [
          { 'Source du modèle': 'Modèles intégrés', 'Ce que dit l’éditeur': 'Téléchargés dans l’appli et exécutés via llama.cpp ; le journal cite Phi 4 et Gemma 4 E4B' },
          { 'Source du modèle': 'Fichiers GGUF', 'Ce que dit l’éditeur': 'Liez vos propres fichiers GGUF ; la plupart des modèles pris en charge par llama.cpp devraient fonctionner' },
          { 'Source du modèle': 'Hugging Face', 'Ce que dit l’éditeur': 'Modèles GGUF du Hugging Face Hub' },
          { 'Source du modèle': 'Ollama', 'Ce que dit l’éditeur': 'Importer des modèles depuis un serveur Ollama en cours d’exécution' },
          { 'Source du modèle': 'Point d’accès compatible OpenAI', 'Ce que dit l’éditeur': 'Tout fournisseur avec ce format d’API, comme Ollama, Groq ou Azure OpenAI' },
          { 'Source du modèle': 'OpenAI et Anthropic', 'Ce que dit l’éditeur': 'Votre propre clé d’API ; les politiques de ces fournisseurs s’appliquent' },
        ],
        note: 'Ce sont des affirmations de l’éditeur. La page des modèles par défaut de la documentation est plus ancienne que le journal des modifications ; consultez la liste actuelle dans l’appli. PromptQuorum n’a testé ni la qualité ni la vitesse.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La politique de confidentialité de l’éditeur indique qu’il ne collecte, ne stocke, ne surveille ni ne partage aucune donnée liée à votre usage, et la FAQ indique qu’avec des modèles d’IA locaux les conversations ne quittent jamais votre machine.** L’étiquette de confidentialité de l’App Store, renseignée par le développeur lui-même, indique « Données non collectées » ; Apple précise qu’elle ne l’a pas vérifiée.',
          'La politique ajoute que l’éditeur collecte des données agrégées de l’App Store, comme les téléchargements, des statistiques du site web, ainsi que l’adresse e-mail ou les commentaires transmis volontairement. Pour les clés OpenAI ou Anthropic, la politique indique que les politiques de confidentialité de ces fournisseurs régissent les données envoyées. La documentation indique que l’appli s’exécute dans le Mac App Sandbox et n’accède qu’aux fichiers que vous sélectionnez.',
        ],
        callouts: [
          { type: 'note', text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau. Ne saisissez pas de données confidentielles dans une conversation avant d’avoir vérifié l’appli vous-même.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse-t-elle',
        items: [
          '**Les utilisateurs de Mac Apple silicon** qui veulent une fenêtre de chat pour des modèles GGUF, des modèles Ollama et des fournisseurs cloud, avec un prix unique plutôt qu’un abonnement.',
          '**Les personnes qui utilisent déjà ChatGPT ou Claude** et souhaitent importer et rechercher leur historique, selon l’éditeur.',
          '**Les utilisateurs qui acceptent une appli sans mise à jour depuis le 14 mai 2026** et vérifient d’abord qu’elle fonctionne avec leur version de macOS.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Maintenance.** Aucune mise à jour depuis le 14 mai 2026 ; le fonctionnement sur le macOS le plus récent n’a pas été testé.',
          '**Flux de données.** Les affirmations de l’éditeur selon lesquelles les conversations restent sur la machine n’ont pas été vérifiées par inspection réseau.',
          '**Qualité et vitesse.** La qualité des réponses, la vitesse et la consommation de mémoire d’aucun modèle n’ont été mesurées.',
          '**Liste des modèles.** La documentation cite des modèles plus anciens que le journal des modifications ; la liste actuelle n’est visible que dans l’appli.',
          '**Essai.** Les pages lues n’indiquent ni la durée ni les limites de l’essai.',
          '**Voix.** Aucune des pages lues ne mentionne la saisie ou la sortie vocale.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        content: [
          'Ces trois applis de chat de bureau testées sont les alternatives les plus proches de l’annuaire ; chacune diffère de RecurseChat par la plateforme, le modèle tarifaire ou la licence.',
        ],
        columns: ['Appli', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          { 'Appli': '[BoltAI](/fr/power-local-llm/boltai-review)', 'Plateformes': 'Mac', 'Prix / licence': 'Freemium / code fermé', 'Différence clé': 'Client Mac natif pour Ollama et fournisseurs cloud' },
          { 'Appli': '[Msty](/fr/power-local-llm/msty-review)', 'Plateformes': 'Mac, Windows, Linux', 'Prix / licence': 'Freemium / code fermé', 'Différence clé': 'Chat de bureau et gestionnaire de modèles sur trois systèmes' },
          { 'Appli': '[Jan](/fr/power-local-llm/jan-review)', 'Plateformes': 'Mac, Windows, Linux', 'Prix / licence': 'Apache 2.0 (variante)', 'Différence clé': 'Chat de bureau open source avec son propre catalogue de modèles' },
        ],
        note: 'Confirmez le prix, la licence et les plateformes actuels de chaque appli sur sa propre page.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'RecurseChat est-elle encore maintenue ?',
            a: 'Pas d’après les éléments lus : la version la plus récente, 1.5.22, date du 14 mai 2026, plus de sept mois avant ce test. Le projet n’est peut-être plus maintenu ; vérifiez qu’il fonctionne avec votre version de macOS.',
          },
          {
            q: 'Comment RecurseChat exécute-t-elle les modèles ?',
            a: 'Selon sa documentation, elle repose sur llama.cpp et démarre automatiquement un serveur local. Elle peut aussi importer des modèles depuis un serveur Ollama en cours d’exécution et appeler des points d’accès compatibles OpenAI.',
          },
          {
            q: 'Combien coûte-t-elle ?',
            a: 'Selon la page de tarifs de l’éditeur et le Mac App Store, 19,99 $ une fois, contre 29,99 $, sans abonnement ; 22,99 € sur l’App Store français. L’éditeur propose un essai via une page d’inscription sans en indiquer la durée.',
          },
          {
            q: 'Fonctionne-t-elle avec Ollama ?',
            a: 'Oui, selon la documentation : avec Ollama en cours d’exécution, vous pouvez importer ses modèles dans les réglages de l’appli, et le journal des modifications mentionne les modèles de vision Ollama.',
          },
          {
            q: 'Quelles fonctions nécessitent internet ?',
            a: 'Selon l’éditeur, les conversations avec ses propres modèles n’ont pas besoin de connexion internet ; celles avec Claude et ChatGPT, les téléchargements Hugging Face et les points d’accès compatibles OpenAI en ont besoin.',
          },
          {
            q: 'Fonctionne-t-elle sous Windows, iPhone ou Android ?',
            a: 'La documentation indique les Mac Apple silicon et précise qu’aucun autre système d’exploitation n’est prévu à court terme ; la fiche App Store ne concerne que le Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'RecurseChat réunit dans une fenêtre de chat Mac des modèles GGUF via llama.cpp, des modèles Ollama importés et vos propres clés OpenAI et Anthropic, pour 19,99 $ une fois selon son éditeur. En face : code fermé, Mac uniquement, aucune mise à jour depuis le 14 mai 2026 avec un projet peut-être plus maintenu, et PromptQuorum n’a rien testé en pratique, si bien que la vitesse, la qualité et les déclarations de l’éditeur sur les données restent non vérifiées. Elle convient aux utilisateurs de Mac Apple silicon qui acceptent ces limites ; qui veut une appli activement maintenue, open source ou multiplateforme doit comparer les alternatives.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site web de RecurseChat](https://recurse.chat) — description, plateformes et déclarations de confidentialité, consulté le 24 décembre 2026.',
          '[Tarifs de RecurseChat](https://recurse.chat/pricing/) — prix unique de 19,99 $, fonctions incluses et essai, consulté le 24 décembre 2026.',
          '[Politique de confidentialité de RecurseChat](https://recurse.chat/privacy/) — déclarations sur la collecte de données et les fournisseurs tiers.',
          '[Documentation RecurseChat : introduction](https://recurse.chat/docs/introduction/introduction/) — fonctions, sandbox et prise en charge des modèles.',
          '[Documentation RecurseChat : FAQ](https://recurse.chat/docs/resources/faq/) — configuration requise, llama.cpp, Ollama et réponses sur la confidentialité.',
          '[Documentation RecurseChat : journal des modifications](https://recurse.chat/docs/resources/changelog/) — version 1.5.22 et versions précédentes.',
          '[Mac App Store : RecurseChat](https://apps.apple.com/fr/app/recursechat/id6476835702) — version 1.5.22 du 14 mai 2026, prix, configuration et étiquette de confidentialité.',
          '[Mention de professionnel du Mac App Store (Allemagne)](https://apps.apple.com/de/app/recursechat/id6476835702) — RecurseChat LLC, Sacramento, Californie.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de BoltAI](/fr/power-local-llm/boltai-review) — un client de chat Mac natif pour Ollama et les fournisseurs cloud.',
          '[Test de Msty](/fr/power-local-llm/msty-review) — une appli de chat de bureau et gestionnaire de modèles.',
          '[Test de Jan](/fr/power-local-llm/jan-review) — une appli de chat de bureau open source.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },

  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/recursechat-review-hero-ja.webp',
    title: 'RecurseChatレビュー：llama.cppエンジンとクラウド選択肢を備えたMac用チャットアプリ',
    seoTitle: 'RecurseChatレビュー：Mac用チャット',
    intro:
      'RecurseChatは、Apple silicon搭載Mac向けのクローズドソースのチャットアプリです。開発元によると、Mac App Storeで3,000円（日本のApp Store価格）の買い切りで販売されています。開発元のドキュメントによれば、llama.cppを基盤とし、起動中のOllamaサーバーからモデルをインポートでき、OpenAI互換エンドポイントや自分のOpenAI・Anthropicキーも利用できます。最後の更新は2026年5月14日のバージョン1.5.22で、更新が止まっているプロジェクトとしての警告が該当します。',
    metaDescription:
      'RecurseChatレビュー：開発元によるとllama.cpp経由でGGUFモデルを実行するMac用チャットアプリ。Ollamaインポートとクラウド選択肢あり、2026年5月14日以降更新なし。',
    twitterDescription:
      'RecurseChatレビュー：開発元によるとllama.cppエンジンを備えたMac用チャットアプリ。Ollamaインポートとクラウド選択肢、価格、動作要件、データの流れ、確認できなかった点を解説。2026年5月14日以降更新なし。',
    audience:
      'GGUFモデル、Ollamaモデル、自分のOpenAI・Anthropicキーを1つのチャット画面で使いたいApple silicon搭載Macのユーザーで、チャットの処理場所について開発元が何と述べているか、そしてアプリが2026年5月14日以降更新されていないことを知りたい方向けです。',
    readTime: '8分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'RecurseChatレビュー',
    targetKeywords: [
      'recursechat レビュー',
      'recursechat mac',
      'recursechat 価格',
      'recursechat ollama',
      'recursechat gguf llama.cpp',
      'mac チャットアプリ gguf',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**警告：RecurseChatは2026年5月14日（バージョン1.5.22）以降、7か月以上更新されておらず、メンテナンスが止まっている可能性があります。頼る前に、お使いのmacOSで動作するかご確認ください。** クローズドソースのMac用チャットアプリで、開発元によるとllama.cpp経由でモデルを実行し、Ollamaモデルをインポートでき、OpenAI互換エンドポイントや自分のOpenAI・AnthropicのAPIキーも利用できます。開発元の料金ページは一度きり19.99ドル、サブスクリプションなしと記載しています（日本のApp Storeでは3,000円）。',
    quickAnswerTop: {
      ja: {
        question: 'RecurseChatではチャットはMacの中にとどまりますか。',
        answer:
          '開発元によれば、アプリ自身のモデルを使う場合はとどまります。FAQにはローカルモデルを使う場合チャットがマシンの外に出ることはないとあり、プライバシーポリシーには開発元が利用に関するデータを収集・保存・監視・共有しないとあります。ClaudeやChatGPTのモデルとのチャットはそれらの提供元に送られ、Hugging Faceからのダウンロードにはネットワークを使います。PromptQuorumはネットワーク通信を検査していません。',
        bullets: [
          '警告：2026年5月14日（バージョン1.5.22）以降更新なし。プロジェクトは維持されていない可能性があります。',
          'クローズドソース：開発元のページにソースコードへのリンクはありません。開発元による価格は一度きり19.99ドルで、サブスクリプションなしです。',
          'ドキュメントによればMacのみ：Apple silicon。App StoreはmacOS 13.3以降、ドキュメントは13.5としています。',
          'ドキュメントによるモデル：llama.cppエンジン、GGUFファイル、Hugging FaceのGGUF、Ollamaインポート、OpenAI互換エンドポイント。',
          '開発元によるクラウド：OpenAIとAnthropicのモデルには自分のAPIキーが必要で、それぞれの提供元のポリシーが適用されます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '結論', anchor: 'quick-answer' },
      { label: 'RecurseChatとは', anchor: 'what-is-recursechat' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '主な機能', anchor: 'key-features' },
      { label: 'モデルと実行場所', anchor: 'models' },
      { label: 'データの流れとプライバシー', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかったこと', anchor: 'who-should-not-use' },
      { label: '競合と代替アプリ', anchor: 'vs-alternatives' },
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
          { type: 'one-sentence', text: 'RecurseChatはクローズドソースのMac用チャットアプリで、開発元によるとllama.cppを基盤とし、Ollamaモデル、OpenAI互換エンドポイント、自分のOpenAI・Anthropicキーにも接続でき、2026年5月14日以降更新されていません。' },
          { type: 'plain-terms', text: 'Mac App Storeで一度購入すれば、1つの画面でモデルとチャットできます。開発元によると自前のモデルとのチャットはMac内にとどまり、ClaudeやChatGPTとのチャットはそれぞれの提供元に送られます。アプリは7か月以上更新されていません。' },
        ],
        items: [
          'メンテナンス：2026年5月14日のバージョン1.5.22が掲載されている最新で、このレビューの224日前のため、警告を表示しています。',
          '開発元：Mac App StoreでRecurseChat LLCが販売者、Xiaoyi Chen氏が開発者として表示されています。',
          '範囲：ドキュメントチャット、検索、整理機能を備えたチャットクライアントで、他のアプリ向けのモデルホストではありません。',
          'プラットフォーム：Apple silicon搭載Mac。ドキュメントによれば、他のOSの対応は当面予定されていません。',
          'クラウド：開発元によれば、ClaudeやChatGPTとのチャットには自分のAPIキーとネットワークが必要です。自前のモデルはインターネット接続不要と開発元は述べています。',
        ],
        callouts: [
          { type: 'warning', text: '2026年5月14日以降、7か月以上更新されていません。プロジェクトは維持されていない可能性があります。頼る前に、お使いのmacOSで動作するかご確認ください。' },
          { type: 'note', text: 'このレビューは、2026年12月24日に確認した開発元のウェブサイト、ドキュメント、Mac App Storeの掲載情報に基づきます。PromptQuorumはアプリをインストールしていないため、速度、回答品質、実際のネットワーク動作は評価していません。' },
        ],
      },
      overview: {
        id: 'what-is-recursechat',
        title: 'RecurseChatとは',
        content: [
          '**RecurseChatは、RecurseChat LLCが提供する、言語モデルとチャットするためのMacアプリです。** 開発元は、ローカルモデル、Claude、ChatGPTを1つのMacアプリでチャットできるものと説明しています。ドキュメントには、PDF・Markdown・テキストファイルとのチャット、全文検索、入れ子フォルダ、メッセージの分岐、フローティングチャットウィンドウ、ChatGPTとClaudeの履歴のインポート、LaTeX、MCPベータが挙げられています。',
          'Mac App Storeでは販売者がRecurseChat LLC、開発者がXiaoyi Chen氏と表示され、ストアのEU向け事業者表示にはカリフォルニア州サクラメントの住所が記載されています。開発元の姉妹アプリはMarkdownエディタのInkstoneで、このレビューの対象はRecurseChatのみです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**RecurseChatはMac App Storeからダウンロードする買い切りアプリで、開発元とストアの掲載によれば価格は19.99ドル（日本のストアでは3,000円）です。**',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          { '項目': 'ウェブサイト', '入手方法': '[recurse.chat](https://recurse.chat)' },
          { '項目': 'Mac App Store', '入手方法': '[RecurseChat](https://apps.apple.com/jp/app/recursechat/id6476835702)：3,000円、99.5 MB' },
          { '項目': '料金ページ', '入手方法': '[料金](https://recurse.chat/pricing/)：19.99ドル（29.99ドルから表示）、サブスクなし' },
          { '項目': '試用', '入手方法': '[試用申し込み](https://recurse.chat/trial/)。期間と制限は料金ページに記載なし' },
          { '項目': '最新バージョン', '入手方法': '1.5.22、2026年5月14日更新（App Store）' },
          { '項目': 'ドキュメント', '入手方法': '[RecurseChatドキュメント](https://recurse.chat/docs/introduction/introduction/)' },
          { '項目': 'ソースコード', '入手方法': '開発元のページにリンクなし' },
        ],
        note: '確認したバージョン：RecurseChat 1.5.22（最終更新2026年5月14日）。ドル価格は2026年12月24日時点の開発元の料金ページとApp Storeの米国価格、円価格は日本のApp Storeの価格です。現在の価格はApp Storeでご確認ください。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**App StoreはmacOS 13.3以降とApple M1チップ以降のMacを挙げ、ドキュメントはmacOS Ventura 13.5以降と16 GB以上のRAMを推奨しています。**',
        ],
        columns: ['項目', '情報源の記載'],
        rows: [
          { '項目': 'Mac', '情報源の記載': 'Apple silicon（M1以降）、App Storeとドキュメント' },
          { '項目': 'macOS', '情報源の記載': '13.3以降（App Store）、13.5以降（ドキュメント）' },
          { '項目': 'RAM', '情報源の記載': '16 GB以上を推奨（ドキュメント）' },
          { '項目': 'RAM 8 GBの場合', '情報源の記載': '標準モデルはCPU推論（ドキュメント）' },
          { '項目': '他のOS', '情報源の記載': '当面の予定なし（ドキュメント）' },
          { '項目': 'モデル', '情報源の記載': '初回利用時にアプリ内でダウンロード（FAQ）' },
          { '項目': 'アプリサイズ', '情報源の記載': 'アプリ本体99.5 MB（App Store）' },
        ],
        note: 'これらの数値は開発元のドキュメントとApp Storeの掲載情報によるものです。PromptQuorumはどのハードウェアでも速度やメモリ使用量を測定していません。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**以下はすべて開発元のドキュメント、変更履歴、App Storeの説明によるもので、PromptQuorumは何も検証していません。**',
        ],
        items: [
          '**ファイルとのチャット。** PDF、Markdown、テキストファイルとローカルモデルまたはクラウド提供元でチャットできます。App Storeの説明によれば、ドキュメントチャットはローカルの埋め込みモデルとベクトルデータベースを使います。',
          '**整理と検索。** 多数のメッセージの全文検索、ブックマーク、入れ子フォルダ、メッセージの編集と分岐、1つのチャットでの複数モデルに対応します。',
          '**フローティングチャットとメニューバー。** ショートカット（初期値は⌘ + ⇧ + Enter、変更可）で開くフローティングチャットウィンドウと、バージョン1.4.21で追加されたメニューバーモードがあります。',
          '**インポートとエクスポート。** ChatGPT履歴と、バージョン1.5.17以降はClaudeのチャット履歴をインポートでき、ドキュメントによれば履歴はいつでもエクスポートできます。',
          '**MCP（ベータ）。** Model Context Protocolサーバーを追加できます。開発元はベータと表示しています。',
        ],
      },
      models: {
        id: 'models',
        itemHeadings: true,
        title: 'モデルと実行場所',
        content: [
          '**ドキュメントによれば、RecurseChatは内部でllama.cppを使い、ローカルAIサーバーを自動で起動します。クラウドモデルには自分のAPIキーが必要です。** どのモデルがどこで動くかは、選ぶモデルによります。',
        ],
        columns: ['モデルの入手元', '開発元の説明'],
        rows: [
          { 'モデルの入手元': '組み込みモデル', '開発元の説明': 'アプリ内でダウンロードしllama.cppで実行。変更履歴にPhi 4とGemma 4 E4Bの記載あり' },
          { 'モデルの入手元': 'GGUFファイル', '開発元の説明': '自分のGGUFファイルをリンク。llama.cppが対応するほとんどのモデルが動作するはず' },
          { 'モデルの入手元': 'Hugging Face', '開発元の説明': 'Hugging Face HubのGGUFモデル' },
          { 'モデルの入手元': 'Ollama', '開発元の説明': '起動中のOllamaサーバーからモデルをインポート' },
          { 'モデルの入手元': 'OpenAI互換エンドポイント', '開発元の説明': 'このAPI形式の提供元（Ollama、Groq、Azure OpenAIなど）' },
          { 'モデルの入手元': 'OpenAIとAnthropic', '開発元の説明': '自分のAPIキー。各提供元のポリシーが適用' },
        ],
        note: 'これらは開発元の説明です。ドキュメントの標準モデルのページは変更履歴より古いため、現在のモデル一覧はアプリで確認してください。PromptQuorumは品質も速度も検証していません。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元のプライバシーポリシーには、利用に関するデータを収集・保存・監視・共有しないとあり、FAQにはローカルAIモデルを使う場合チャットがマシンの外に出ることはないとあります。** 開発者自身が申告するApp Storeのプライバシー表示は「データの収集なし」で、Appleはこの情報を確認していないと注記しています。',
          'ポリシーはさらに、ダウンロード数などApp Storeの集計データ、ウェブサイトの解析、自発的に送られたメールアドレスやフィードバックを収集すると述べています。OpenAIまたはAnthropicのキーを使う場合、送信データにはそれらの提供元のプライバシーポリシーが適用されるとしています。ドキュメントによれば、アプリはMac App Sandbox内で動作し、ユーザーが選んだファイルにしかアクセスできません。',
        ],
        callouts: [
          { type: 'note', text: 'これらは開発元の申告であり、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。ご自身でアプリを確認するまでは、機密データをチャットに入力しないでください。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Apple silicon搭載Macのユーザー**で、GGUFモデル、Ollamaモデル、クラウド提供元を1つのチャット画面で使いたく、サブスクリプションより買い切りを好む方。',
          '**すでにChatGPTやClaudeを使っている方**で、開発元によれば履歴をインポートして検索できます。',
          '**2026年5月14日以降更新のないアプリを許容できる方**で、まずお使いのmacOSで動作するか確認できる方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**メンテナンス。** 2026年5月14日以降更新なし。最新のmacOSで動作するかは検証していません。',
          '**データの流れ。** チャットがマシン内にとどまるという開発元の説明は、ネットワーク検査では確認していません。',
          '**品質と速度。** どのモデルも回答品質、速度、メモリ使用量を測定していません。',
          '**モデル一覧。** ドキュメントは変更履歴より古いモデルを挙げています。現在の一覧はアプリ内でしか確認できません。',
          '**試用。** 読んだページには試用の期間や制限の記載がありません。',
          '**音声。** 読んだページには音声入力・出力への言及がありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        content: [
          'レビュー済みの次の3つのデスクトップ用チャットアプリが、ディレクトリ内でRecurseChatに最も近い代替です。いずれもプラットフォーム、料金モデル、ライセンスのいずれかが異なります。',
        ],
        columns: ['アプリ', '対応OS', '価格／ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[BoltAI](/ja/power-local-llm/boltai-review)', '対応OS': 'Mac', '価格／ライセンス': 'フリーミアム／クローズド', '主な違い': 'Ollamaとクラウド提供元向けのネイティブMacクライアント' },
          { 'アプリ': '[Msty](/ja/power-local-llm/msty-review)', '対応OS': 'Mac、Windows、Linux', '価格／ライセンス': 'フリーミアム／クローズド', '主な違い': '3つのOSで使えるデスクトップチャットとモデル管理' },
          { 'アプリ': '[Jan](/ja/power-local-llm/jan-review)', '対応OS': 'Mac、Windows、Linux', '価格／ライセンス': 'Apache 2.0（派生）', '主な違い': '独自のモデルハブを持つオープンソースのデスクトップチャット' },
        ],
        note: '各アプリの現在の価格、ライセンス、対応OSは、それぞれのページでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'RecurseChatはまだメンテナンスされていますか。',
            a: '確認した証拠からは、されていないようです。最新のバージョン1.5.22は2026年5月14日付で、このレビューの7か月以上前です。プロジェクトは維持されていない可能性があるため、お使いのmacOSで動作するか確認してください。',
          },
          {
            q: 'RecurseChatはどのようにモデルを実行しますか。',
            a: 'ドキュメントによれば、内部でllama.cppを使い、ローカルサーバーを自動で起動します。また、起動中のOllamaサーバーからモデルをインポートし、OpenAI互換エンドポイントを呼び出すこともできます。',
          },
          {
            q: '価格はいくらですか。',
            a: '開発元の料金ページとMac App Storeによれば、29.99ドルから表示された19.99ドルの一度きりの支払いで、サブスクリプションはありません。日本のApp Storeでは3,000円です。開発元は申し込みページ経由の試用を案内していますが、期間は記載していません。',
          },
          {
            q: 'Ollamaと連携できますか。',
            a: 'はい、ドキュメントによれば、Ollamaを起動した状態でアプリの設定からそのモデルをインポートできます。変更履歴にはOllamaのビジョンモデルへの対応も記載があります。',
          },
          {
            q: 'どの機能にインターネットが必要ですか。',
            a: '開発元によれば、自前のモデルとのチャットにはインターネット接続は不要で、ClaudeやChatGPTとのチャット、Hugging Faceからのダウンロード、OpenAI互換エンドポイントには必要です。',
          },
          {
            q: 'Windows、iPhone、Androidで使えますか。',
            a: 'ドキュメントはApple silicon搭載Macを挙げ、他のOSの対応は当面予定していないとしています。App Storeの掲載もMac専用です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'RecurseChatは、llama.cpp経由のGGUFモデル、インポートしたOllamaモデル、自分のOpenAI・Anthropicキーを1つのMacチャット画面にまとめ、開発元によれば一度きり19.99ドルです。一方で、クローズドソースでMac専用、2026年5月14日以降更新がなくメンテナンスが止まっている可能性があり、PromptQuorumは実機検証をしていないため、速度、品質、データに関する開発元の説明は未検証です。これらを受け入れられるApple silicon搭載Macのユーザーに向いています。活発に更新されるアプリ、オープンソース、複数OS対応が必要な場合は、代替アプリを比較してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[RecurseChat公式サイト](https://recurse.chat) — 説明、対応OS、プライバシーに関する記述。2026年12月24日確認。',
          '[RecurseChat料金ページ](https://recurse.chat/pricing/) — 19.99ドルの買い切り価格、含まれる機能、試用。2026年12月24日確認。',
          '[RecurseChatプライバシーポリシー](https://recurse.chat/privacy/) — データ収集と第三者提供元に関する記述。',
          '[RecurseChatドキュメント：はじめに](https://recurse.chat/docs/introduction/introduction/) — 機能、サンドボックス、対応モデル。',
          '[RecurseChatドキュメント：FAQ](https://recurse.chat/docs/resources/faq/) — システム要件、llama.cpp、Ollama、プライバシーに関する回答。',
          '[RecurseChatドキュメント：変更履歴](https://recurse.chat/docs/resources/changelog/) — バージョン1.5.22と過去のリリース。',
          '[Mac App Store：RecurseChat](https://apps.apple.com/jp/app/recursechat/id6476835702) — 2026年5月14日のバージョン1.5.22、価格、要件、プライバシー表示。',
          '[Mac App Storeの事業者表示（ドイツ）](https://apps.apple.com/de/app/recursechat/id6476835702) — RecurseChat LLC、カリフォルニア州サクラメント。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[BoltAIレビュー](/ja/power-local-llm/boltai-review) — Ollamaとクラウド提供元向けのネイティブMacチャットクライアント。',
          '[Mstyレビュー](/ja/power-local-llm/msty-review) — デスクトップチャットアプリ兼モデル管理ツール。',
          '[Janレビュー](/ja/power-local-llm/jan-review) — オープンソースのデスクトップチャットアプリ。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },

  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/recursechat-review-hero-pt.webp',
    title: 'Análise do RecurseChat: app de chat para Mac com motor llama.cpp e opções na nuvem',
    seoTitle: 'Análise do RecurseChat: chat para Mac, llama.cpp, Ollama',
    intro:
      'O RecurseChat é um app de chat de código fechado para Macs com Apple silicon, vendido, segundo o desenvolvedor, na Mac App Store em compra única de R$ 129,90 (preço da App Store brasileira). De acordo com a documentação do desenvolvedor, ele funciona com llama.cpp, importa modelos de um servidor Ollama em execução e pode chamar endpoints compatíveis com OpenAI e as suas próprias chaves da OpenAI e da Anthropic. A última atualização foi a versão 1.5.22, de 14 de maio de 2026, então vale um aviso de projeto sem atualização recente.',
    metaDescription:
      'Análise do RecurseChat: chat para Mac com llama.cpp segundo o criador, Ollama e nuvem, com requisitos e dados; sem atualização desde 14 de maio de 2026.',
    twitterDescription:
      'Análise do RecurseChat: app de chat para Mac com motor llama.cpp segundo o desenvolvedor, importação do Ollama e provedores na nuvem. Preço, requisitos, fluxo de dados e o que não pudemos verificar; sem atualização desde 14 de maio de 2026.',
    audience:
      'Usuários de Mac com Apple silicon que querem uma única janela de chat para modelos GGUF, modelos do Ollama e as suas próprias chaves da OpenAI e da Anthropic, e que precisam saber o que o desenvolvedor diz sobre onde os chats são processados e que o app não recebe atualização desde 14 de maio de 2026.',
    readTime: '8 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do RecurseChat',
    targetKeywords: [
      'análise recursechat',
      'recursechat mac',
      'recursechat preço',
      'recursechat ollama',
      'recursechat gguf llama.cpp',
      'app de chat para mac com modelos gguf',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Aviso: o RecurseChat não recebe atualização desde 14 de maio de 2026 (versão 1.5.22), há mais de sete meses, e pode estar sem manutenção: confirme que ele funciona na sua versão do macOS antes de depender dele.** É um app de chat para Mac de código fechado que, segundo o desenvolvedor, executa modelos com llama.cpp, importa modelos do Ollama e pode usar endpoints compatíveis com OpenAI e as suas próprias chaves de API da OpenAI e da Anthropic; a página de preços do desenvolvedor lista US$ 19,99 uma única vez, sem assinatura (R$ 129,90 na App Store brasileira).',
    quickAnswerTop: {
      pt: {
        question: 'Os seus chats ficam no seu Mac com o RecurseChat?',
        answer:
          'Segundo o desenvolvedor, sim quando você usa os modelos do próprio app: a FAQ diz que, com modelos locais, os chats nunca saem da sua máquina, e a política de privacidade diz que o desenvolvedor não coleta, armazena, monitora nem compartilha dados sobre o seu uso. Chats com modelos do Claude ou do ChatGPT vão para esses provedores, e downloads do Hugging Face usam a rede. A PromptQuorum não inspecionou o tráfego de rede.',
        bullets: [
          'Aviso: sem atualização desde 14 de maio de 2026 (versão 1.5.22); o projeto pode estar sem manutenção.',
          'Código fechado: as páginas do desenvolvedor não linkam código-fonte. Preço segundo o desenvolvedor: US$ 19,99 uma vez, sem assinatura.',
          'Só Mac, segundo a documentação: Apple silicon; a App Store indica macOS 13.3 ou posterior e a documentação, 13.5.',
          'Modelos, segundo a documentação: motor llama.cpp, arquivos GGUF, GGUF do Hugging Face, importação do Ollama, endpoints compatíveis com OpenAI.',
          'Nuvem, segundo o desenvolvedor: modelos da OpenAI e da Anthropic exigem as suas próprias chaves de API e seguem as políticas desses provedores.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o RecurseChat?', anchor: 'what-is-recursechat' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Principais recursos', anchor: 'key-features' },
      { label: 'Modelos e onde rodam', anchor: 'models' },
      { label: 'Fluxo de dados e privacidade', anchor: 'privacy' },
      { label: 'Para quem é', anchor: 'who-should-use' },
      { label: 'O que não pudemos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'O RecurseChat é um app de chat para Mac de código fechado que, segundo o desenvolvedor, funciona com llama.cpp, também alcança modelos do Ollama, endpoints compatíveis com OpenAI e as suas próprias chaves da OpenAI e da Anthropic, e não recebe atualização desde 14 de maio de 2026.' },
          { type: 'plain-terms', text: 'Você compra uma vez na Mac App Store e conversa com modelos em uma única janela; segundo o desenvolvedor, os chats com os modelos próprios ficam na sua máquina, enquanto os chats do Claude e do ChatGPT vão para esses provedores, e o app não é atualizado há mais de sete meses.' },
        ],
        items: [
          'Manutenção: a versão 1.5.22 de 14 de maio de 2026 é a mais recente listada, 224 dias antes desta análise, então o aviso está ativo.',
          'Desenvolvedor: a RecurseChat LLC é a vendedora na Mac App Store; o desenvolvedor listado é Xiaoyi Chen.',
          'Escopo: um cliente de chat com chat de documentos, busca e recursos de organização, não um servidor de modelos para outros apps.',
          'Plataforma: Mac com Apple silicon; a documentação diz que não há plano imediato para outros sistemas operacionais.',
          'Nuvem: chats do Claude e do ChatGPT exigem as suas próprias chaves de API e a rede, segundo o desenvolvedor; ele diz que os modelos próprios não precisam de conexão com a internet.',
        ],
        callouts: [
          { type: 'warning', text: 'Sem atualização desde 14 de maio de 2026, há mais de sete meses. O projeto pode estar sem manutenção: confirme que o app ainda funciona na sua versão do macOS antes de depender dele.' },
          { type: 'note', text: 'Esta análise se baseia no site, na documentação e na página da Mac App Store do desenvolvedor, consultados em 24 de dezembro de 2026. A PromptQuorum não instalou o app, portanto velocidade, qualidade das respostas e o comportamento real de rede não foram avaliados.' },
        ],
      },
      overview: {
        id: 'what-is-recursechat',
        title: 'O que é o RecurseChat?',
        content: [
          '**O RecurseChat é um app de Mac para conversar com modelos de linguagem, feito pela RecurseChat LLC.** O desenvolvedor o descreve como uma forma de conversar com modelos locais, Claude e ChatGPT em um único app de Mac. A documentação cita chat com arquivos PDF, Markdown e de texto, busca em texto completo, pastas aninhadas, ramificação de mensagens, uma janela de chat flutuante, importação do histórico do ChatGPT e do Claude, LaTeX e um beta de MCP.',
          'A Mac App Store lista a RecurseChat LLC como vendedora e Xiaoyi Chen como desenvolvedor; o aviso de comerciante da UE da loja traz um endereço em Sacramento, Califórnia. O app irmão do desenvolvedor é o Inkstone, um editor de Markdown, e esta análise cobre apenas o RecurseChat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O RecurseChat é um download da Mac App Store com preço único de US$ 19,99 (R$ 129,90 na loja brasileira), segundo o desenvolvedor e a página da loja.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          { 'Opção': 'Site', 'Como obter': '[recurse.chat](https://recurse.chat)' },
          { 'Opção': 'Mac App Store', 'Como obter': '[RecurseChat](https://apps.apple.com/br/app/recursechat/id6476835702): R$ 129,90, 99,5 MB' },
          { 'Opção': 'Página de preços', 'Como obter': '[Preços](https://recurse.chat/pricing/): US$ 19,99, contra US$ 29,99; sem assinatura' },
          { 'Opção': 'Teste', 'Como obter': '[Cadastro de teste](https://recurse.chat/trial/); duração e limites não informados na página de preços' },
          { 'Opção': 'Versão mais recente', 'Como obter': '1.5.22, atualizada em 14 de maio de 2026 (App Store)' },
          { 'Opção': 'Documentação', 'Como obter': '[Documentação do RecurseChat](https://recurse.chat/docs/introduction/introduction/)' },
          { 'Opção': 'Código-fonte', 'Como obter': 'Não linkado nas páginas do desenvolvedor' },
        ],
        note: 'Versão analisada: RecurseChat 1.5.22, última atualização em 14 de maio de 2026. Os preços em dólar são os dos EUA na página de preços do desenvolvedor e na App Store em 24 de dezembro de 2026, e o preço em reais é o da App Store brasileira; confirme o preço atual na App Store.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**A App Store indica macOS 13.3 ou posterior e um Mac com chip Apple M1 ou posterior; a documentação indica macOS Ventura 13.5 ou posterior e recomenda 16 GB de RAM ou mais.**',
        ],
        columns: ['Item', 'O que as fontes dizem'],
        rows: [
          { 'Item': 'Mac', 'O que as fontes dizem': 'Apple silicon (M1 ou posterior), segundo App Store e docs' },
          { 'Item': 'macOS', 'O que as fontes dizem': '13.3 ou posterior (App Store); 13.5 ou posterior (docs)' },
          { 'Item': 'RAM', 'O que as fontes dizem': '16 GB ou mais recomendados (docs)' },
          { 'Item': 'Com 8 GB de RAM', 'O que as fontes dizem': 'Inferência em CPU para os modelos padrão (docs)' },
          { 'Item': 'Outros sistemas', 'O que as fontes dizem': 'Sem plano imediato, segundo as docs' },
          { 'Item': 'Modelos', 'O que as fontes dizem': 'Baixados no app no primeiro uso (FAQ)' },
          { 'Item': 'Tamanho do app', 'O que as fontes dizem': '99,5 MB o app (página da App Store)' },
        ],
        note: 'Estes números vêm da documentação do desenvolvedor e da página da App Store; a PromptQuorum não mediu velocidade nem uso de memória em nenhum hardware.',
      },
      features: {
        id: 'key-features',
        title: 'Principais recursos',
        content: [
          '**Tudo abaixo vem da documentação, do registro de alterações e do texto da App Store do desenvolvedor; a PromptQuorum não testou nada.**',
        ],
        items: [
          '**Chat com arquivos.** Chat com arquivos PDF, Markdown e de texto usando modelos locais ou provedores na nuvem; segundo o texto da App Store, o chat de documentos usa um modelo de embeddings local e um banco de dados vetorial.',
          '**Organização e busca.** Busca em texto completo em muitas mensagens, favoritos, pastas aninhadas, edição e ramificação de mensagens e vários modelos no mesmo chat.',
          '**Chat flutuante e barra de menus.** Uma janela de chat flutuante aberta por atalho (padrão ⌘ + ⇧ + Enter, personalizável) e um modo de barra de menus adicionado na versão 1.4.21.',
          '**Importar e exportar.** Importação do histórico do ChatGPT e, desde a versão 1.5.17, do histórico de chats do Claude; exportação do seu histórico a qualquer momento, segundo a documentação.',
          '**MCP (beta).** Servidores do Model Context Protocol podem ser adicionados; o desenvolvedor indica que está em beta.',
        ],
      },
      models: {
        id: 'models',
        itemHeadings: true,
        title: 'Modelos e onde rodam',
        content: [
          '**Segundo a documentação, o RecurseChat funciona com llama.cpp por baixo e inicia automaticamente um servidor de IA local; modelos na nuvem exigem as suas próprias chaves de API.** Onde cada modelo roda depende do modelo escolhido.',
        ],
        columns: ['Origem do modelo', 'O que o desenvolvedor diz'],
        rows: [
          { 'Origem do modelo': 'Modelos integrados', 'O que o desenvolvedor diz': 'Baixados no app e executados via llama.cpp; o registro cita Phi 4 e Gemma 4 E4B' },
          { 'Origem do modelo': 'Arquivos GGUF', 'O que o desenvolvedor diz': 'Vincule seus próprios arquivos GGUF; a maioria dos modelos aceitos pelo llama.cpp deve funcionar' },
          { 'Origem do modelo': 'Hugging Face', 'O que o desenvolvedor diz': 'Modelos GGUF do Hugging Face Hub' },
          { 'Origem do modelo': 'Ollama', 'O que o desenvolvedor diz': 'Importar modelos de um servidor Ollama em execução' },
          { 'Origem do modelo': 'Endpoint compatível com OpenAI', 'O que o desenvolvedor diz': 'Qualquer provedor com esse formato de API, como Ollama, Groq ou Azure OpenAI' },
          { 'Origem do modelo': 'OpenAI e Anthropic', 'O que o desenvolvedor diz': 'Sua própria chave de API; valem as políticas desses provedores' },
        ],
        note: 'São afirmações do desenvolvedor. A página de modelos padrão da documentação é anterior ao registro de alterações, então confira a lista atual no app; a PromptQuorum não testou qualidade nem velocidade.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A política de privacidade do desenvolvedor diz que ele não coleta, armazena, monitora nem compartilha dados relacionados ao seu uso, e a FAQ diz que, com modelos de IA locais, os chats nunca saem da sua máquina.** O rótulo de privacidade da App Store, informado pelo próprio desenvolvedor, indica «Dados não coletados»; a Apple observa que não verificou essa informação.',
          'A política acrescenta que o desenvolvedor coleta dados agregados da App Store, como downloads, análises do site e o e-mail ou os comentários enviados voluntariamente. Para chaves da OpenAI ou da Anthropic, a política diz que as políticas de privacidade desses provedores regem os dados enviados. A documentação diz que o app roda no Mac App Sandbox e só acessa arquivos que você seleciona.',
        ],
        callouts: [
          { type: 'note', text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede. Não digite dados confidenciais em nenhum chat antes de verificar o app por conta própria.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Usuários de Mac com Apple silicon** que querem uma janela de chat para modelos GGUF, modelos do Ollama e provedores na nuvem, com preço único em vez de assinatura.',
          '**Quem já usa o ChatGPT ou o Claude** e quer importar e pesquisar o histórico, segundo o desenvolvedor.',
          '**Usuários que aceitam um app sem atualização desde 14 de maio de 2026** e conferem antes se ele funciona na sua versão do macOS.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não pudemos verificar',
        items: [
          '**Manutenção.** Sem atualização desde 14 de maio de 2026; não testamos se o app funciona no macOS mais recente.',
          '**Fluxo de dados.** As afirmações do desenvolvedor de que os chats ficam na máquina não foram verificadas por inspeção de rede.',
          '**Qualidade e velocidade.** Não medimos a qualidade das respostas, a velocidade nem o uso de memória de nenhum modelo.',
          '**Lista de modelos.** A documentação cita modelos mais antigos que o registro de alterações; a lista atual só aparece no app.',
          '**Teste.** As páginas lidas não informam a duração nem os limites do teste.',
          '**Voz.** Nenhuma das páginas lidas menciona entrada ou saída de voz.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        content: [
          'Estes três apps de chat para desktop analisados são as alternativas mais próximas no diretório; cada um difere do RecurseChat em plataforma, modelo de preço ou licença.',
        ],
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[BoltAI](/pt/power-local-llm/boltai-review)', 'Plataformas': 'Mac', 'Preço / licença': 'Freemium / código fechado', 'Diferença principal': 'Cliente nativo de Mac para Ollama e provedores na nuvem' },
          { 'App': '[Msty](/pt/power-local-llm/msty-review)', 'Plataformas': 'Mac, Windows, Linux', 'Preço / licença': 'Freemium / código fechado', 'Diferença principal': 'Chat para desktop e gerenciador de modelos em três sistemas' },
          { 'App': '[Jan](/pt/power-local-llm/jan-review)', 'Plataformas': 'Mac, Windows, Linux', 'Preço / licença': 'Apache 2.0 (variante)', 'Diferença principal': 'Chat para desktop de código aberto com catálogo próprio de modelos' },
        ],
        note: 'Confirme o preço, a licença e as plataformas atuais de cada app na própria página.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O RecurseChat ainda tem manutenção?',
            a: 'Pelas evidências lidas, não: a versão mais recente, 1.5.22, é de 14 de maio de 2026, mais de sete meses antes desta análise. O projeto pode estar sem manutenção, então confirme que ele funciona na sua versão do macOS.',
          },
          {
            q: 'Como o RecurseChat executa os modelos?',
            a: 'Segundo a documentação, ele funciona com llama.cpp por baixo e inicia um servidor local automaticamente. Também pode importar modelos de um servidor Ollama em execução e chamar endpoints compatíveis com OpenAI.',
          },
          {
            q: 'Quanto custa?',
            a: 'Segundo a página de preços do desenvolvedor e a Mac App Store, US$ 19,99 uma vez, contra US$ 29,99, sem assinatura; na App Store brasileira, R$ 129,90. O desenvolvedor oferece um teste por uma página de cadastro, sem informar a duração.',
          },
          {
            q: 'Funciona com o Ollama?',
            a: 'Sim, segundo a documentação: com o Ollama em execução, você pode importar os modelos dele nos ajustes do app, e o registro de alterações cita modelos de visão do Ollama.',
          },
          {
            q: 'Quais recursos precisam de internet?',
            a: 'Segundo o desenvolvedor, os chats com os modelos próprios não precisam de conexão com a internet; os chats do Claude e do ChatGPT, os downloads do Hugging Face e os endpoints compatíveis com OpenAI precisam.',
          },
          {
            q: 'Funciona no Windows, no iPhone ou no Android?',
            a: 'A documentação indica Macs com Apple silicon e diz que não há plano imediato para outros sistemas operacionais; a página da App Store é só para Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O RecurseChat reúne modelos GGUF via llama.cpp, modelos importados do Ollama e as suas próprias chaves da OpenAI e da Anthropic em uma única janela de chat para Mac, por US$ 19,99 uma vez segundo o desenvolvedor. Em contrapartida, é de código fechado, só para Mac, não recebe atualização desde 14 de maio de 2026 e pode estar sem manutenção, e a PromptQuorum não testou nada na prática, então velocidade, qualidade e as afirmações do desenvolvedor sobre dados não foram verificadas. Serve para usuários de Mac com Apple silicon que aceitem esses limites; quem precisa de um app com manutenção ativa, de código aberto ou multiplataforma deve comparar as alternativas.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do RecurseChat](https://recurse.chat) — descrição, plataformas e afirmações de privacidade, consultado em 24 de dezembro de 2026.',
          '[Preços do RecurseChat](https://recurse.chat/pricing/) — preço único de US$ 19,99, recursos incluídos e teste, consultado em 24 de dezembro de 2026.',
          '[Política de privacidade do RecurseChat](https://recurse.chat/privacy/) — declarações sobre coleta de dados e provedores terceiros.',
          '[Documentação do RecurseChat: introdução](https://recurse.chat/docs/introduction/introduction/) — recursos, sandbox e suporte a modelos.',
          '[Documentação do RecurseChat: FAQ](https://recurse.chat/docs/resources/faq/) — requisitos de sistema, llama.cpp, Ollama e respostas sobre privacidade.',
          '[Documentação do RecurseChat: registro de alterações](https://recurse.chat/docs/resources/changelog/) — versão 1.5.22 e lançamentos anteriores.',
          '[Mac App Store: RecurseChat](https://apps.apple.com/br/app/recursechat/id6476835702) — versão 1.5.22 de 14 de maio de 2026, preço, requisitos e rótulo de privacidade.',
          '[Aviso de comerciante da Mac App Store (Alemanha)](https://apps.apple.com/de/app/recursechat/id6476835702) — RecurseChat LLC, Sacramento, Califórnia.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do BoltAI](/pt/power-local-llm/boltai-review) — um cliente de chat nativo para Mac com Ollama e provedores na nuvem.',
          '[Análise do Msty](/pt/power-local-llm/msty-review) — um app de chat para desktop e gerenciador de modelos.',
          '[Análise do Jan](/pt/power-local-llm/jan-review) — um app de chat para desktop de código aberto.',
          '[Diretório de software de LLM locais](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },

  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/recursechat-review-hero-ar.webp',
    title: 'مراجعة RecurseChat: تطبيق دردشة لأجهزة Mac بمحرك llama.cpp وخيارات سحابية',
    seoTitle: 'مراجعة RecurseChat: دردشة Mac مع llama.cpp وOllama',
    intro:
      'RecurseChat تطبيق دردشة مغلق المصدر لأجهزة Mac بمعالجات Apple silicon، ويُباع بحسب المطوّر في Mac App Store بسعر شراء لمرة واحدة قدره 19.99 دولارًا. وبحسب وثائق المطوّر فهو يعمل بمحرك llama.cpp، ويستورد النماذج من خادم Ollama قيد التشغيل، ويمكنه استدعاء نقاط نهاية متوافقة مع OpenAI ومفاتيح OpenAI وAnthropic الخاصة بك. كان آخر تحديث الإصدار 1.5.22 في 14 مايو 2026، ولذلك ينطبق تحذير المشروع غير المحدَّث.',
    metaDescription:
      'مراجعة RecurseChat: تطبيق دردشة لـ Mac بمحرك llama.cpp بحسب المطوّر، مع استيراد Ollama وخيارات سحابية؛ لا تحديث منذ 14 مايو 2026.',
    twitterDescription:
      'مراجعة RecurseChat: تطبيق دردشة لأجهزة Mac بمحرك llama.cpp بحسب المطوّر، مع استيراد Ollama ومزودي سحابة. السعر والمتطلبات وتدفق البيانات وما لم نتمكن من التحقق منه؛ لا تحديث منذ 14 مايو 2026.',
    audience:
      'مستخدمو Mac بمعالجات Apple silicon الذين يريدون نافذة دردشة واحدة لنماذج GGUF ونماذج Ollama ومفاتيح OpenAI وAnthropic الخاصة بهم، ويحتاجون إلى معرفة ما يقوله المطوّر عن مكان معالجة المحادثات وأن التطبيق لم يُحدَّث منذ 14 مايو 2026.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة RecurseChat',
    targetKeywords: [
      'مراجعة recursechat',
      'recursechat mac',
      'سعر recursechat',
      'recursechat ollama',
      'recursechat gguf llama.cpp',
      'تطبيق دردشة لأجهزة mac بنماذج gguf',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**تحذير: لم يتلقَّ RecurseChat أي تحديث منذ 14 مايو 2026 (الإصدار 1.5.22)، أي منذ أكثر من سبعة أشهر، وقد يكون غير مُصان: تأكد من أنه يعمل على إصدار macOS لديك قبل الاعتماد عليه.** هو تطبيق دردشة لأجهزة Mac مغلق المصدر يشغّل النماذج بحسب مطوّره عبر llama.cpp، ويستورد نماذج Ollama، ويمكنه استخدام نقاط نهاية متوافقة مع OpenAI ومفاتيح API الخاصة بك من OpenAI وAnthropic؛ وتذكر صفحة أسعار المطوّر 19.99 دولارًا لمرة واحدة دون اشتراك.',
    quickAnswerTop: {
      ar: {
        question: 'هل تبقى محادثاتك على جهاز Mac عند استخدام RecurseChat؟',
        answer:
          'بحسب المطوّر، نعم عند استخدام نماذج التطبيق نفسه: تقول الأسئلة الشائعة إنه عند استخدام النماذج المحلية لا تغادر المحادثات جهازك أبدًا، وتقول سياسة الخصوصية إن المطوّر لا يجمع ولا يخزّن ولا يراقب ولا يشارك أي بيانات تتعلق باستخدامك. أما المحادثات مع نماذج Claude أو ChatGPT فتذهب إلى هؤلاء المزودين، وتستخدم التنزيلات من Hugging Face الشبكة. لم تفحص PromptQuorum حركة الشبكة.',
        bullets: [
          'تحذير: لا تحديث منذ 14 مايو 2026 (الإصدار 1.5.22)؛ وقد يكون المشروع غير مُصان.',
          'مغلق المصدر: صفحات المطوّر لا تربط بأي شيفرة مصدرية. السعر بحسب المطوّر: 19.99 دولارًا مرة واحدة دون اشتراك.',
          'Mac فقط بحسب الوثائق: Apple silicon؛ يذكر App Store نظام macOS 13.3 أو أحدث، وتذكر الوثائق 13.5.',
          'النماذج بحسب الوثائق: محرك llama.cpp وملفات GGUF ونماذج GGUF من Hugging Face واستيراد Ollama ونقاط نهاية متوافقة مع OpenAI.',
          'السحابة بحسب المطوّر: نماذج OpenAI وAnthropic تتطلب مفاتيح API الخاصة بك وتخضع لسياسات هؤلاء المزودين.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'ما هو RecurseChat؟', anchor: 'what-is-recursechat' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'أبرز الميزات', anchor: 'key-features' },
      { label: 'النماذج وأين تعمل', anchor: 'models' },
      { label: 'تدفق البيانات والخصوصية', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الحكم', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'RecurseChat تطبيق دردشة لأجهزة Mac مغلق المصدر يعمل بحسب مطوّره بمحرك llama.cpp، ويصل أيضًا إلى نماذج Ollama ونقاط نهاية متوافقة مع OpenAI ومفاتيح OpenAI وAnthropic الخاصة بك، ولم يتلقَّ تحديثًا منذ 14 مايو 2026.' },
          { type: 'plain-terms', text: 'تشتريه مرة واحدة من Mac App Store وتدردش مع النماذج في نافذة واحدة؛ يقول المطوّر إن المحادثات مع نماذجه الخاصة تبقى على جهازك، بينما تذهب محادثات Claude وChatGPT إلى هؤلاء المزودين، ولم يُحدَّث التطبيق منذ أكثر من سبعة أشهر.' },
        ],
        items: [
          'الصيانة: الإصدار 1.5.22 بتاريخ 14 مايو 2026 هو الأحدث المدرج، قبل هذه المراجعة بـ 224 يومًا، لذلك فإن التحذير مفعَّل.',
          'المطوّر: RecurseChat LLC هي البائع في Mac App Store، والمطوّر المدرج هو Xiaoyi Chen.',
          'النطاق: عميل دردشة مع دردشة المستندات والبحث وميزات التنظيم، وليس مضيف نماذج لتطبيقات أخرى.',
          'المنصة: Mac بمعالج Apple silicon؛ وتقول الوثائق إنه لا توجد خطة قريبة لأنظمة تشغيل أخرى.',
          'السحابة: تتطلب محادثات Claude وChatGPT مفاتيح API الخاصة بك والشبكة بحسب المطوّر؛ ويقول إن نماذجه الخاصة لا تحتاج اتصالًا بالإنترنت.',
        ],
        callouts: [
          { type: 'warning', text: 'لا تحديث منذ 14 مايو 2026، أي منذ أكثر من سبعة أشهر. قد يكون المشروع غير مُصان: تأكد من أن التطبيق ما زال يعمل على إصدار macOS لديك قبل الاعتماد عليه.' },
          { type: 'note', text: 'تستند هذه المراجعة إلى موقع المطوّر ووثائقه وصفحته في Mac App Store، وقد فُحصت في 24 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق، لذلك لم تُقيَّم السرعة ولا جودة الإجابات ولا سلوك الشبكة الفعلي.' },
        ],
      },
      overview: {
        id: 'what-is-recursechat',
        title: 'ما هو RecurseChat؟',
        content: [
          '**RecurseChat تطبيق Mac للدردشة مع النماذج اللغوية من تطوير RecurseChat LLC.** يصفه المطوّر بأنه وسيلة للدردشة مع نماذج محلية وClaude وChatGPT من تطبيق Mac واحد. وتذكر وثائقه الدردشة مع ملفات PDF وMarkdown والنصوص، والبحث في النص الكامل، والمجلدات المتداخلة، وتفريع الرسائل، ونافذة دردشة عائمة، واستيراد سجل ChatGPT وClaude، وLaTeX، ونسخة MCP التجريبية.',
          'يدرج Mac App Store شركة RecurseChat LLC بائعًا وXiaoyi Chen مطوّرًا، ويعرض إشعار التاجر الأوروبي في المتجر عنوانًا في ساكرامنتو بولاية كاليفورنيا. التطبيق الشقيق للمطوّر هو Inkstone، محرر Markdown، وتغطي هذه المراجعة RecurseChat فقط.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**RecurseChat تنزيل من Mac App Store بسعر لمرة واحدة قدره 19.99 دولارًا بحسب المطوّر وصفحة المتجر.**',
        ],
        columns: ['الخيار', 'كيف تحصل عليه'],
        rows: [
          { 'الخيار': 'الموقع', 'كيف تحصل عليه': '[recurse.chat](https://recurse.chat)' },
          { 'الخيار': 'Mac App Store', 'كيف تحصل عليه': '[RecurseChat](https://apps.apple.com/us/app/recursechat/id6476835702): 19.99 دولارًا، 99.5 MB' },
          { 'الخيار': 'صفحة الأسعار', 'كيف تحصل عليه': '[الأسعار](https://recurse.chat/pricing/): 19.99 دولارًا مقابل 29.99 دولارًا؛ دون اشتراك' },
          { 'الخيار': 'التجربة', 'كيف تحصل عليه': '[التسجيل في التجربة](https://recurse.chat/trial/)؛ المدة والحدود غير مذكورة في صفحة الأسعار' },
          { 'الخيار': 'أحدث إصدار', 'كيف تحصل عليه': '1.5.22، حُدِّث في 14 مايو 2026 (App Store)' },
          { 'الخيار': 'الوثائق', 'كيف تحصل عليه': '[وثائق RecurseChat](https://recurse.chat/docs/introduction/introduction/)' },
          { 'الخيار': 'الشيفرة المصدرية', 'كيف تحصل عليه': 'لا رابط لها في صفحات المطوّر' },
        ],
        note: 'الإصدار الذي رُوجع: RecurseChat 1.5.22، آخر تحديث في 14 مايو 2026. الأسعار هي الأسعار الأمريكية في صفحة أسعار المطوّر وفي App Store بتاريخ 24 ديسمبر 2026؛ تحقق من السعر الحالي في App Store.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يذكر App Store نظام macOS 13.3 أو أحدث وجهاز Mac بمعالج Apple M1 أو أحدث؛ وتذكر الوثائق macOS Ventura 13.5 أو أحدث وتوصي بذاكرة RAM بحجم 16 GB أو أكثر.**',
        ],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          { 'البند': 'Mac', 'ما تقوله المصادر': 'Apple silicon (M1 أو أحدث) بحسب App Store والوثائق' },
          { 'البند': 'macOS', 'ما تقوله المصادر': '13.3 أو أحدث (App Store)؛ 13.5 أو أحدث (الوثائق)' },
          { 'البند': 'RAM', 'ما تقوله المصادر': 'يُوصى بـ 16 GB أو أكثر (الوثائق)' },
          { 'البند': 'مع RAM بحجم 8 GB', 'ما تقوله المصادر': 'استدلال على CPU للنماذج الافتراضية (الوثائق)' },
          { 'البند': 'أنظمة أخرى', 'ما تقوله المصادر': 'لا خطة قريبة بحسب الوثائق' },
          { 'البند': 'النماذج', 'ما تقوله المصادر': 'تُنزَّل داخل التطبيق عند أول استخدام (FAQ)' },
          { 'البند': 'حجم التطبيق', 'ما تقوله المصادر': '99.5 MB للتطبيق (صفحة App Store)' },
        ],
        note: 'تأتي هذه الأرقام من وثائق المطوّر وصفحة App Store؛ لم تقِس PromptQuorum السرعة أو استخدام الذاكرة على أي جهاز.',
      },
      features: {
        id: 'key-features',
        title: 'أبرز الميزات',
        content: [
          '**كل بند أدناه مأخوذ من وثائق المطوّر وسجل التغييرات ونص App Store؛ ولم تختبر PromptQuorum أيًّا منها.**',
        ],
        items: [
          '**الدردشة مع الملفات.** الدردشة مع ملفات PDF وMarkdown والنصوص باستخدام نماذج محلية أو مزودي سحابة؛ وبحسب نص App Store تستخدم دردشة المستندات نموذج تضمين محليًا وقاعدة بيانات متجهية.',
          '**التنظيم والبحث.** بحث في النص الكامل عبر رسائل كثيرة، وإشارات مرجعية، ومجلدات متداخلة، وتحرير الرسائل وتفريعها، وعدة نماذج في محادثة واحدة.',
          '**الدردشة العائمة وشريط القوائم.** نافذة دردشة عائمة تُفتح باختصار (الافتراضي ⌘ + ⇧ + Enter وقابل للتخصيص) ووضع شريط القوائم المضاف في الإصدار 1.4.21.',
          '**الاستيراد والتصدير.** استيراد سجل ChatGPT، ومنذ الإصدار 1.5.17 سجل محادثات Claude؛ وتصدير سجلك في أي وقت بحسب الوثائق.',
          '**MCP (تجريبي).** يمكن إضافة خوادم Model Context Protocol؛ ويصنّفها المطوّر نسخة تجريبية.',
        ],
      },
      models: {
        id: 'models',
        itemHeadings: true,
        title: 'النماذج وأين تعمل',
        content: [
          '**بحسب الوثائق يعمل RecurseChat بمحرك llama.cpp في الخلفية ويشغّل خادم ذكاء اصطناعي محليًا تلقائيًا؛ أما النماذج السحابية فتتطلب مفاتيح API الخاصة بك.** ويعتمد مكان تشغيل كل نموذج على النموذج الذي تختاره.',
        ],
        columns: ['مصدر النموذج', 'ما يقوله المطوّر'],
        rows: [
          { 'مصدر النموذج': 'النماذج المدمجة', 'ما يقوله المطوّر': 'تُنزَّل في التطبيق وتعمل عبر llama.cpp؛ يذكر سجل التغييرات Phi 4 وGemma 4 E4B' },
          { 'مصدر النموذج': 'ملفات GGUF', 'ما يقوله المطوّر': 'اربط ملفات GGUF الخاصة بك؛ يُفترض أن تعمل معظم النماذج التي يدعمها llama.cpp' },
          { 'مصدر النموذج': 'Hugging Face', 'ما يقوله المطوّر': 'نماذج GGUF من Hugging Face Hub' },
          { 'مصدر النموذج': 'Ollama', 'ما يقوله المطوّر': 'استيراد النماذج من خادم Ollama قيد التشغيل' },
          { 'مصدر النموذج': 'نقطة نهاية متوافقة مع OpenAI', 'ما يقوله المطوّر': 'أي مزود بهذه الصيغة لـ API مثل Ollama أو Groq أو Azure OpenAI' },
          { 'مصدر النموذج': 'OpenAI وAnthropic', 'ما يقوله المطوّر': 'مفتاح API الخاص بك؛ وتنطبق سياسات هؤلاء المزودين' },
        ],
        note: 'هذه أقوال المطوّر. صفحة النماذج الافتراضية في الوثائق أقدم من سجل التغييرات، فراجع القائمة الحالية داخل التطبيق؛ ولم تختبر PromptQuorum الجودة ولا السرعة.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول سياسة خصوصية المطوّر إنه لا يجمع ولا يخزّن ولا يراقب ولا يشارك أي بيانات تتعلق باستخدامك، وتقول الأسئلة الشائعة إنه عند استخدام نماذج الذكاء الاصطناعي المحلية لا تغادر المحادثات جهازك أبدًا.** وتصنيف الخصوصية في App Store، الذي يصرّح به المطوّر بنفسه، هو «لا تُجمع بيانات»؛ وتشير Apple إلى أنها لم تتحقق منه.',
          'تضيف السياسة أن المطوّر يجمع بيانات مجمّعة من App Store مثل عدد التنزيلات، وإحصاءات الموقع، والبريد الإلكتروني أو الملاحظات التي ترسلها طوعًا. وبالنسبة إلى مفاتيح OpenAI أو Anthropic تقول السياسة إن سياسات خصوصية هؤلاء المزودين تحكم البيانات التي ترسلها. وتقول الوثائق إن التطبيق يعمل داخل Mac App Sandbox ولا يصل إلا إلى الملفات التي تحددها.',
        ],
        callouts: [
          { type: 'note', text: 'هذه إقرارات من المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة. لا تُدخل بيانات سرية في أي محادثة قبل أن تتحقق من التطبيق بنفسك.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Mac بمعالجات Apple silicon** الذين يريدون نافذة دردشة واحدة لنماذج GGUF ونماذج Ollama ومزودي السحابة، بسعر لمرة واحدة بدل الاشتراك.',
          '**من يستخدمون ChatGPT أو Claude بالفعل** ويريدون استيراد سجلهم والبحث فيه بحسب المطوّر.',
          '**المستخدمون الذين يقبلون تطبيقًا لم يُحدَّث منذ 14 مايو 2026** ويتحققون أولًا من أنه يعمل على إصدار macOS لديهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الصيانة.** لا تحديث منذ 14 مايو 2026؛ ولم نختبر عمل التطبيق على أحدث macOS.',
          '**تدفق البيانات.** لم نتحقق بفحص الشبكة من أقوال المطوّر بأن المحادثات تبقى على الجهاز.',
          '**الجودة والسرعة.** لم تُقَس جودة الإجابات ولا السرعة ولا استخدام الذاكرة لأي نموذج.',
          '**قائمة النماذج.** تذكر الوثائق نماذج أقدم من سجل التغييرات؛ والقائمة الحالية لا تظهر إلا داخل التطبيق.',
          '**التجربة.** لا تذكر الصفحات التي قرأناها مدة التجربة ولا حدودها.',
          '**الصوت.** لا تذكر أي من الصفحات التي قرأناها الإدخال أو الإخراج الصوتي.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        content: [
          'تطبيقات الدردشة المكتبية الثلاثة التي راجعناها هي أقرب البدائل في الدليل؛ ويختلف كل منها عن RecurseChat في المنصة أو نموذج التسعير أو الترخيص.',
        ],
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          { 'التطبيق': '[BoltAI](/ar/power-local-llm/boltai-review)', 'المنصات': 'Mac', 'السعر / الترخيص': 'Freemium / مغلق المصدر', 'الفرق الرئيسي': 'عميل Mac أصلي لـ Ollama ومزودي السحابة' },
          { 'التطبيق': '[Msty](/ar/power-local-llm/msty-review)', 'المنصات': 'Mac وWindows وLinux', 'السعر / الترخيص': 'Freemium / مغلق المصدر', 'الفرق الرئيسي': 'دردشة مكتبية ومدير نماذج على ثلاثة أنظمة' },
          { 'التطبيق': '[Jan](/ar/power-local-llm/jan-review)', 'المنصات': 'Mac وWindows وLinux', 'السعر / الترخيص': 'Apache 2.0 (نسخة معدّلة)', 'الفرق الرئيسي': 'دردشة مكتبية مفتوحة المصدر مع مركز نماذج خاص' },
        ],
        note: 'تحقق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل ما زال RecurseChat يُصان؟',
            a: 'ليس بحسب الأدلة التي قرأناها: أحدث إصدار 1.5.22 يعود إلى 14 مايو 2026، قبل هذه المراجعة بأكثر من سبعة أشهر. قد يكون المشروع غير مُصان، لذا تأكد من أنه يعمل على إصدار macOS لديك.',
          },
          {
            q: 'كيف يشغّل RecurseChat النماذج؟',
            a: 'بحسب وثائقه يعمل بمحرك llama.cpp في الخلفية ويشغّل خادمًا محليًا تلقائيًا. ويمكنه أيضًا استيراد النماذج من خادم Ollama قيد التشغيل واستدعاء نقاط نهاية متوافقة مع OpenAI.',
          },
          {
            q: 'كم يكلّف؟',
            a: 'بحسب صفحة أسعار المطوّر وMac App Store: 19.99 دولارًا لمرة واحدة مقابل 29.99 دولارًا، دون اشتراك. ويعرض المطوّر تجربة عبر صفحة تسجيل دون ذكر مدتها.',
          },
          {
            q: 'هل يعمل مع Ollama؟',
            a: 'نعم بحسب الوثائق: مع تشغيل Ollama يمكنك استيراد نماذجه من إعدادات التطبيق، ويذكر سجل التغييرات نماذج الرؤية في Ollama.',
          },
          {
            q: 'ما الميزات التي تحتاج إلى الإنترنت؟',
            a: 'بحسب المطوّر، لا تحتاج المحادثات مع نماذجه الخاصة إلى اتصال بالإنترنت؛ أما محادثات Claude وChatGPT والتنزيل من Hugging Face ونقاط النهاية المتوافقة مع OpenAI فتحتاج إليه.',
          },
          {
            q: 'هل يعمل على Windows أو iPhone أو Android؟',
            a: 'تذكر الوثائق أجهزة Mac بمعالجات Apple silicon وتقول إنه لا توجد خطة قريبة لأنظمة تشغيل أخرى؛ وصفحة App Store مخصصة لـ Mac فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content:
          'يجمع RecurseChat نماذج GGUF عبر llama.cpp ونماذج Ollama المستوردة ومفاتيح OpenAI وAnthropic الخاصة بك في نافذة دردشة واحدة على Mac، بسعر 19.99 دولارًا لمرة واحدة بحسب مطوّره. في المقابل هو مغلق المصدر ولأجهزة Mac فقط، ولم يتلقَّ تحديثًا منذ 14 مايو 2026 وقد يكون غير مُصان، ولم تختبر PromptQuorum أي شيء عمليًا، فالسرعة والجودة وأقوال المطوّر عن البيانات غير متحقق منها. يناسب مستخدمي Mac بمعالجات Apple silicon الذين يقبلون هذه الحدود؛ ومن يحتاج تطبيقًا محدَّثًا باستمرار أو مفتوح المصدر أو متعدد المنصات فعليه مقارنة البدائل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع RecurseChat](https://recurse.chat) — الوصف والمنصات وأقوال الخصوصية، فُحص في 24 ديسمبر 2026.',
          '[أسعار RecurseChat](https://recurse.chat/pricing/) — سعر الشراء لمرة واحدة 19.99 دولارًا والميزات المشمولة والتجربة، فُحصت في 24 ديسمبر 2026.',
          '[سياسة خصوصية RecurseChat](https://recurse.chat/privacy/) — أقوال جمع البيانات والمزودين الخارجيين.',
          '[وثائق RecurseChat: مقدمة](https://recurse.chat/docs/introduction/introduction/) — الميزات وSandbox ودعم النماذج.',
          '[وثائق RecurseChat: الأسئلة الشائعة](https://recurse.chat/docs/resources/faq/) — متطلبات النظام وllama.cpp وOllama وإجابات الخصوصية.',
          '[وثائق RecurseChat: سجل التغييرات](https://recurse.chat/docs/resources/changelog/) — الإصدار 1.5.22 والإصدارات السابقة.',
          '[Mac App Store: RecurseChat](https://apps.apple.com/us/app/recursechat/id6476835702) — الإصدار 1.5.22 بتاريخ 14 مايو 2026 والسعر والمتطلبات وتصنيف الخصوصية.',
          '[إشعار التاجر في Mac App Store (ألمانيا)](https://apps.apple.com/de/app/recursechat/id6476835702) — RecurseChat LLC، ساكرامنتو، كاليفورنيا.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة BoltAI](/ar/power-local-llm/boltai-review) — عميل دردشة أصلي لـ Mac مع Ollama ومزودي السحابة.',
          '[مراجعة Msty](/ar/power-local-llm/msty-review) — تطبيق دردشة مكتبي ومدير نماذج.',
          '[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق دردشة مكتبي مفتوح المصدر.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },

  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/recursechat-review-hero-zh.webp',
    title: 'RecurseChat 评测：带 llama.cpp 引擎和云端选项的 Mac 聊天应用',
    seoTitle: 'RecurseChat 评测：Mac 聊天，Ollama',
    intro:
      'RecurseChat 是面向 Apple silicon Mac 的闭源聊天应用，据开发者介绍，在 Mac App Store 一次性购买，价格为 $19.99。据开发者文档，它基于 llama.cpp，可从运行中的 Ollama 服务器导入模型，并可调用 OpenAI 兼容端点以及你自己的 OpenAI 和 Anthropic 密钥。最近一次更新是 2026 年 5 月 14 日的 1.5.22 版，因此适用项目长期未更新的警告。',
    metaDescription:
      'RecurseChat 评测：据开发者介绍通过 llama.cpp 运行 GGUF 模型的 Mac 聊天应用，支持导入 Ollama 并提供云端选项；2026 年 5 月 14 日后无更新。',
    twitterDescription:
      'RecurseChat 评测：据开发者介绍带 llama.cpp 引擎的 Mac 聊天应用，支持导入 Ollama 和云端提供商。价格、要求、数据流向以及我们无法核实的内容；2026 年 5 月 14 日后无更新。',
    audience:
      '使用 Apple silicon Mac、想在一个聊天窗口里使用 GGUF 模型、Ollama 模型和自己的 OpenAI、Anthropic 密钥的用户，他们需要了解开发者对聊天处理位置的说法，以及该应用自 2026 年 5 月 14 日起没有更新。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'RecurseChat 评测',
    targetKeywords: [
      'recursechat 评测',
      'recursechat mac',
      'recursechat 价格',
      'recursechat ollama',
      'recursechat gguf llama.cpp',
      'mac 聊天应用 gguf 模型',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**警告：RecurseChat 自 2026 年 5 月 14 日（1.5.22 版）起已超过七个月没有更新，可能已不再维护：依赖它之前，请确认它能在你的 macOS 版本上运行。** 它是一款闭源的 Mac 聊天应用，据开发者介绍通过 llama.cpp 运行模型，可导入 Ollama 模型，并可使用 OpenAI 兼容端点以及你自己的 OpenAI 和 Anthropic API 密钥；开发者的定价页写明一次性 $19.99，无订阅。',
    quickAnswerTop: {
      zh: {
        question: '使用 RecurseChat 时，你的聊天会留在自己的 Mac 上吗？',
        answer:
          '据开发者介绍，使用应用自带模型时会留在本机：常见问题称使用本地模型时聊天内容不会离开你的设备，隐私政策称开发者不会收集、存储、监控或分享与你的使用相关的任何数据。与 Claude 或 ChatGPT 模型的聊天会发送给这些提供商，从 Hugging Face 下载则会使用网络。PromptQuorum 未检查网络流量。',
        bullets: [
          '警告：2026 年 5 月 14 日（1.5.22 版）后无更新；项目可能已不再维护。',
          '闭源：开发者的页面未链接源代码。开发者所述价格：一次性 $19.99，无订阅。',
          '据文档仅限 Mac：Apple silicon；App Store 标注 macOS 13.3 或更高，文档为 13.5。',
          '据文档，模型来源：llama.cpp 引擎、GGUF 文件、Hugging Face 的 GGUF、Ollama 导入、OpenAI 兼容端点。',
          '据开发者介绍，云端：OpenAI 和 Anthropic 模型需要你自己的 API 密钥，并适用这些提供商的政策。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'RecurseChat 是什么？', anchor: 'what-is-recursechat' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '系统要求', anchor: 'requirements' },
      { label: '主要功能', anchor: 'key-features' },
      { label: '模型及运行位置', anchor: 'models' },
      { label: '数据流向与隐私', anchor: 'privacy' },
      { label: '适合谁使用', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'RecurseChat 是一款闭源的 Mac 聊天应用，据开发者介绍基于 llama.cpp，还能连接 Ollama 模型、OpenAI 兼容端点以及你自己的 OpenAI 和 Anthropic 密钥，自 2026 年 5 月 14 日起没有更新。' },
          { type: 'plain-terms', text: '你在 Mac App Store 一次性购买后，可在一个窗口里与模型聊天；据开发者介绍，与其自带模型的聊天留在你的设备上，而与 Claude 和 ChatGPT 的聊天会发送给这些提供商，应用已超过七个月没有更新。' },
        ],
        items: [
          '维护：2026 年 5 月 14 日的 1.5.22 版是列出的最新版本，距本评测 224 天，因此警告已开启。',
          '开发者：Mac App Store 上的卖家是 RecurseChat LLC，列出的开发者为 Xiaoyi Chen。',
          '范围：带文档聊天、搜索和整理功能的聊天客户端，不是为其他应用提供模型服务的宿主。',
          '平台：Apple silicon Mac；文档称近期没有支持其他操作系统的计划。',
          '云端：据开发者介绍，Claude 和 ChatGPT 聊天需要你自己的 API 密钥和网络；开发者称其自带模型无需联网。',
        ],
        callouts: [
          { type: 'warning', text: '自 2026 年 5 月 14 日起已超过七个月没有更新。项目可能已不再维护：依赖它之前，请确认应用仍能在你的 macOS 版本上运行。' },
          { type: 'note', text: '本评测基于 2026 年 12 月 24 日查看的开发者网站、文档和 Mac App Store 页面。PromptQuorum 未安装该应用，因此未评估速度、回答质量和实际网络行为。' },
        ],
      },
      overview: {
        id: 'what-is-recursechat',
        title: 'RecurseChat 是什么？',
        content: [
          '**RecurseChat 是 RecurseChat LLC 开发的、用于与语言模型聊天的 Mac 应用。** 开发者称它可以在一个 Mac 应用中与本地模型、Claude 和 ChatGPT 聊天。其文档列出了与 PDF、Markdown 和文本文件聊天、全文搜索、嵌套文件夹、消息分支、悬浮聊天窗口、导入 ChatGPT 和 Claude 历史记录、LaTeX 以及 MCP 测试版。',
          'Mac App Store 将 RecurseChat LLC 列为卖家、Xiaoyi Chen 列为开发者；商店的欧盟经营者声明给出了加利福尼亚州萨克拉门托的地址。开发者的姊妹应用是 Markdown 编辑器 Inkstone，本评测只涵盖 RecurseChat。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**据开发者和商店页面，RecurseChat 可从 Mac App Store 下载，一次性价格为 $19.99。**',
        ],
        columns: ['选项', '获取方式'],
        rows: [
          { '选项': '网站', '获取方式': '[recurse.chat](https://recurse.chat)' },
          { '选项': 'Mac App Store', '获取方式': '[RecurseChat](https://apps.apple.com/us/app/recursechat/id6476835702)：$19.99，99.5 MB' },
          { '选项': '定价页', '获取方式': '[定价](https://recurse.chat/pricing/)：$19.99，原价显示 $29.99；无订阅' },
          { '选项': '试用', '获取方式': '[试用申请](https://recurse.chat/trial/)；定价页未写明时长和限制' },
          { '选项': '最新版本', '获取方式': '1.5.22，2026 年 5 月 14 日更新（App Store）' },
          { '选项': '文档', '获取方式': '[RecurseChat 文档](https://recurse.chat/docs/introduction/introduction/)' },
          { '选项': '源代码', '获取方式': '开发者页面未提供链接' },
        ],
        note: '评测版本：RecurseChat 1.5.22，最近更新于 2026 年 5 月 14 日。价格为 2026 年 12 月 24 日开发者定价页和 App Store 上的美国价格；请在 App Store 确认当前价格。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**App Store 标注 macOS 13.3 或更高以及搭载 Apple M1 或更新芯片的 Mac；文档标注 macOS Ventura 13.5 或更高，并建议 16 GB 或更多内存。**',
        ],
        columns: ['项目', '资料所述'],
        rows: [
          { '项目': 'Mac', '资料所述': 'Apple silicon（M1 或更新），据 App Store 和文档' },
          { '项目': 'macOS', '资料所述': '13.3 或更高（App Store）；13.5 或更高（文档）' },
          { '项目': '内存', '资料所述': '建议 16 GB 或更多（文档）' },
          { '项目': '8 GB 内存时', '资料所述': '默认模型使用 CPU 推理（文档）' },
          { '项目': '其他系统', '资料所述': '据文档，近期无计划' },
          { '项目': '模型', '资料所述': '首次使用时在应用内下载（FAQ）' },
          { '项目': '应用大小', '资料所述': '应用 99.5 MB（App Store 页面）' },
        ],
        note: '这些数据来自开发者文档和 App Store 页面；PromptQuorum 未在任何硬件上测量速度或内存占用。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下每一项都来自开发者的文档、更新日志和 App Store 说明；PromptQuorum 均未测试。**',
        ],
        items: [
          '**与文件聊天。** 可使用本地模型或云端提供商与 PDF、Markdown 和文本文件聊天；据 App Store 说明，文档聊天使用本地嵌入模型和向量数据库。',
          '**整理与搜索。** 对大量消息进行全文搜索、书签、嵌套文件夹、消息编辑与分支，以及在同一聊天中使用多个模型。',
          '**悬浮聊天与菜单栏。** 通过快捷键（默认 ⌘ + ⇧ + Enter，可自定义）呼出的悬浮聊天窗口，以及 1.4.21 版新增的菜单栏模式。',
          '**导入与导出。** 可导入 ChatGPT 历史记录，1.5.17 版起可导入 Claude 聊天记录；据文档，可随时导出你的历史记录。',
          '**MCP（测试版）。** 可添加 Model Context Protocol 服务器；开发者将其标注为测试版。',
        ],
      },
      models: {
        id: 'models',
        itemHeadings: true,
        title: '模型及运行位置',
        content: [
          '**据文档，RecurseChat 底层基于 llama.cpp，并会自动启动本地 AI 服务器；云端模型需要你自己的 API 密钥。** 各模型在哪里运行取决于你选择的模型。',
        ],
        columns: ['模型来源', '开发者所述'],
        rows: [
          { '模型来源': '内置模型', '开发者所述': '在应用内下载并通过 llama.cpp 运行；更新日志列有 Phi 4 和 Gemma 4 E4B' },
          { '模型来源': 'GGUF 文件', '开发者所述': '链接你自己的 GGUF 文件；llama.cpp 支持的大多数模型应可使用' },
          { '模型来源': 'Hugging Face', '开发者所述': '来自 Hugging Face Hub 的 GGUF 模型' },
          { '模型来源': 'Ollama', '开发者所述': '从运行中的 Ollama 服务器导入模型' },
          { '模型来源': 'OpenAI 兼容端点', '开发者所述': '任何采用该 API 格式的提供商，如 Ollama、Groq 或 Azure OpenAI' },
          { '模型来源': 'OpenAI 和 Anthropic', '开发者所述': '你自己的 API 密钥；适用这些提供商的政策' },
        ],
        note: '以上是开发者的说法。文档中的默认模型页面早于更新日志，请在应用内查看当前模型列表；PromptQuorum 未测试质量和速度。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**开发者的隐私政策称，它不会收集、存储、监控或分享任何与你的使用相关的数据，常见问题则称使用本地 AI 模型时聊天内容不会离开你的设备。** 开发者自行申报的 App Store 隐私标签为“未收集数据”；Apple 注明未对此进行验证。',
          '政策还称，开发者会收集下载量等 App Store 汇总数据、网站分析数据，以及你自愿提交的电子邮件地址或反馈。对于 OpenAI 或 Anthropic 密钥，政策称你发送的数据适用这些提供商的隐私政策。文档称该应用运行在 Mac App Sandbox 中，只能访问你选择的文件。',
        ],
        callouts: [
          { type: 'note', text: '这些是开发者的声明，不是审计结果。PromptQuorum 未检查网络流量。在你自己核查应用之前，请勿在任何聊天中输入机密数据。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**使用 Apple silicon Mac 的用户**，想在一个聊天窗口里使用 GGUF 模型、Ollama 模型和云端提供商，并偏好一次性价格而非订阅。',
          '**已在使用 ChatGPT 或 Claude 的人**，据开发者介绍，可导入并搜索历史记录。',
          '**能接受自 2026 年 5 月 14 日起没有更新的应用**，并会先确认它能在自己的 macOS 版本上运行的用户。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**维护状态。** 2026 年 5 月 14 日后无更新；未测试它能否在最新 macOS 上运行。',
          '**数据流向。** 开发者关于聊天留在本机的说法，未通过网络检查核实。',
          '**质量与速度。** 未测量任何模型的回答质量、速度和内存占用。',
          '**模型列表。** 文档列出的模型比更新日志中的更旧；当前列表只能在应用内查看。',
          '**试用。** 所读页面未写明试用的时长和限制。',
          '**语音。** 所读页面均未提及语音输入或输出。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        content: [
          '以下三款已评测的桌面聊天应用是目录中最接近的替代品；每一款在平台、定价模式或许可证上都与 RecurseChat 不同。',
        ],
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          { '应用': '[BoltAI](/zh/power-local-llm/boltai-review)', '平台': 'Mac', '价格 / 许可证': 'Freemium / 闭源', '主要区别': '面向 Ollama 和云端提供商的原生 Mac 客户端' },
          { '应用': '[Msty](/zh/power-local-llm/msty-review)', '平台': 'Mac、Windows、Linux', '价格 / 许可证': 'Freemium / 闭源', '主要区别': '覆盖三种系统的桌面聊天和模型管理' },
          { '应用': '[Jan](/zh/power-local-llm/jan-review)', '平台': 'Mac、Windows、Linux', '价格 / 许可证': 'Apache 2.0（变体）', '主要区别': '带自有模型中心的开源桌面聊天应用' },
        ],
        note: '请在各应用自己的页面确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'RecurseChat 还在维护吗？',
            a: '从所读证据看，没有：最新的 1.5.22 版发布于 2026 年 5 月 14 日，距本评测已超过七个月。项目可能已不再维护，请确认它能在你的 macOS 版本上运行。',
          },
          {
            q: 'RecurseChat 如何运行模型？',
            a: '据其文档，它底层基于 llama.cpp，并会自动启动本地服务器。它还可以从运行中的 Ollama 服务器导入模型，并调用 OpenAI 兼容端点。',
          },
          {
            q: '价格是多少？',
            a: '据开发者定价页和 Mac App Store，一次性 $19.99（原价显示 $29.99），无订阅。开发者通过申请页面提供试用，但未写明时长。',
          },
          {
            q: '它能配合 Ollama 使用吗？',
            a: '能，据文档：在 Ollama 运行时，可以在应用设置中导入其模型，更新日志也提到 Ollama 视觉模型。',
          },
          {
            q: '哪些功能需要联网？',
            a: '据开发者介绍，与其自带模型的聊天无需联网；与 Claude 和 ChatGPT 的聊天、从 Hugging Face 下载以及 OpenAI 兼容端点则需要联网。',
          },
          {
            q: '能在 Windows、iPhone 或 Android 上运行吗？',
            a: '文档列出的是 Apple silicon Mac，并称近期没有支持其他操作系统的计划；App Store 页面仅限 Mac。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'RecurseChat 把通过 llama.cpp 运行的 GGUF 模型、导入的 Ollama 模型以及你自己的 OpenAI 和 Anthropic 密钥放进一个 Mac 聊天窗口，据开发者介绍一次性收费 $19.99。但它是闭源的、仅限 Mac，自 2026 年 5 月 14 日起没有更新、可能已不再维护，而且 PromptQuorum 没有做任何实际测试，因此速度、质量和开发者关于数据的说法都未经核实。它适合能接受这些限制的 Apple silicon Mac 用户；需要持续维护、开源或跨平台应用的人应比较替代方案。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[RecurseChat 网站](https://recurse.chat) — 介绍、平台和隐私说法，2026 年 12 月 24 日查看。',
          '[RecurseChat 定价](https://recurse.chat/pricing/) — $19.99 一次性价格、包含的功能和试用，2026 年 12 月 24 日查看。',
          '[RecurseChat 隐私政策](https://recurse.chat/privacy/) — 数据收集和第三方提供商的说明。',
          '[RecurseChat 文档：简介](https://recurse.chat/docs/introduction/introduction/) — 功能、沙盒和模型支持。',
          '[RecurseChat 文档：FAQ](https://recurse.chat/docs/resources/faq/) — 系统要求、llama.cpp、Ollama 和隐私解答。',
          '[RecurseChat 文档：更新日志](https://recurse.chat/docs/resources/changelog/) — 1.5.22 版及更早版本。',
          '[Mac App Store：RecurseChat](https://apps.apple.com/us/app/recursechat/id6476835702) — 2026 年 5 月 14 日的 1.5.22 版、价格、要求和隐私标签。',
          '[Mac App Store 经营者声明（德国）](https://apps.apple.com/de/app/recursechat/id6476835702) — RecurseChat LLC，加利福尼亚州萨克拉门托。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[BoltAI 评测](/zh/power-local-llm/boltai-review) — 面向 Ollama 和云端提供商的原生 Mac 聊天客户端。',
          '[Msty 评测](/zh/power-local-llm/msty-review) — 桌面聊天应用和模型管理工具。',
          '[Jan 评测](/zh/power-local-llm/jan-review) — 开源桌面聊天应用。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },

  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/recursechat-review-hero-ko.webp',
    title: 'RecurseChat 리뷰: llama.cpp 엔진과 클라우드 옵션을 갖춘 Mac용 채팅 앱',
    seoTitle: 'RecurseChat 리뷰: Mac 채팅, Ollama',
    intro:
      'RecurseChat은 Apple silicon Mac용 비공개 소스 채팅 앱으로, 개발사에 따르면 Mac App Store에서 일회성 구매로 판매되며 한국 App Store 가격은 ₩33,000입니다. 개발사 문서에 따르면 llama.cpp를 기반으로 하고, 실행 중인 Ollama 서버에서 모델을 가져올 수 있으며, OpenAI 호환 엔드포인트와 본인의 OpenAI·Anthropic 키도 호출할 수 있습니다. 마지막 업데이트는 2026년 5월 14일의 1.5.22 버전이어서, 업데이트가 멈춘 프로젝트에 대한 경고가 적용됩니다.',
    metaDescription:
      'RecurseChat 리뷰: 개발사에 따르면 llama.cpp 기반 Mac 채팅 앱. Ollama 가져오기와 클라우드 옵션 지원. 2026년 5월 14일 이후 업데이트 없음.',
    twitterDescription:
      'RecurseChat 리뷰: 개발사에 따르면 llama.cpp 엔진을 갖춘 Mac용 채팅 앱. Ollama 가져오기와 클라우드 제공업체, 가격, 요구 사항, 데이터 흐름, 확인하지 못한 내용. 2026년 5월 14일 이후 업데이트 없음.',
    audience:
      'GGUF 모델, Ollama 모델, 본인의 OpenAI·Anthropic 키를 하나의 채팅 창에서 쓰고 싶은 Apple silicon Mac 사용자로, 채팅이 어디서 처리되는지에 대한 개발사의 설명과 앱이 2026년 5월 14일 이후 업데이트되지 않았다는 점을 알고 싶은 분.',
    readTime: '8분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'RecurseChat 리뷰',
    targetKeywords: [
      'recursechat 리뷰',
      'recursechat mac',
      'recursechat 가격',
      'recursechat ollama',
      'recursechat gguf llama.cpp',
      'mac 채팅 앱 gguf 모델',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**경고: RecurseChat은 2026년 5월 14일(1.5.22 버전) 이후 7개월 넘게 업데이트가 없어 관리되지 않을 수 있습니다. 의존하기 전에 사용 중인 macOS 버전에서 작동하는지 확인하십시오.** 비공개 소스 Mac용 채팅 앱으로, 개발사에 따르면 llama.cpp로 모델을 실행하고 Ollama 모델을 가져오며 OpenAI 호환 엔드포인트와 본인의 OpenAI·Anthropic API 키를 사용할 수 있습니다. 개발사의 가격 페이지에는 구독 없이 한 번에 $19.99라고 되어 있습니다(한국 App Store 가격 ₩33,000).',
    quickAnswerTop: {
      ko: {
        question: 'RecurseChat을 쓰면 채팅이 내 Mac에 머무르나요?',
        answer:
          '개발사에 따르면 앱 자체 모델을 쓸 때는 그렇습니다. FAQ에는 로컬 모델을 쓰면 채팅이 기기를 벗어나지 않는다고 되어 있고, 개인정보 처리방침에는 개발사가 사용과 관련된 데이터를 수집·저장·모니터링·공유하지 않는다고 되어 있습니다. Claude나 ChatGPT 모델과의 채팅은 해당 제공업체로 전송되며, Hugging Face 다운로드는 네트워크를 사용합니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
        bullets: [
          '경고: 2026년 5월 14일(1.5.22 버전) 이후 업데이트 없음. 프로젝트가 관리되지 않을 수 있습니다.',
          '비공개 소스: 개발사 페이지에 소스 코드 링크가 없습니다. 개발사 기준 가격은 구독 없이 한 번에 $19.99입니다.',
          '문서에 따르면 Mac 전용: Apple silicon. App Store는 macOS 13.3 이상, 문서는 13.5라고 합니다.',
          '문서에 따른 모델: llama.cpp 엔진, GGUF 파일, Hugging Face GGUF, Ollama 가져오기, OpenAI 호환 엔드포인트.',
          '개발사에 따른 클라우드: OpenAI와 Anthropic 모델은 본인의 API 키가 필요하며 해당 제공업체의 정책이 적용됩니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'RecurseChat이란?', anchor: 'what-is-recursechat' },
      { label: '구하는 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '주요 기능', anchor: 'key-features' },
      { label: '모델과 실행 위치', anchor: 'models' },
      { label: '데이터 흐름과 개인정보', anchor: 'privacy' },
      { label: '추천 대상', anchor: 'who-should-use' },
      { label: '확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '총평', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'RecurseChat은 비공개 소스 Mac용 채팅 앱으로, 개발사에 따르면 llama.cpp를 기반으로 하며 Ollama 모델, OpenAI 호환 엔드포인트, 본인의 OpenAI·Anthropic 키에도 연결할 수 있고, 2026년 5월 14일 이후 업데이트가 없습니다.' },
          { type: 'plain-terms', text: 'Mac App Store에서 한 번 구매하면 하나의 창에서 모델과 채팅할 수 있습니다. 개발사에 따르면 자체 모델과의 채팅은 기기에 머무르고 Claude와 ChatGPT 채팅은 해당 제공업체로 전송되며, 앱은 7개월 넘게 업데이트되지 않았습니다.' },
        ],
        items: [
          '유지 관리: 2026년 5월 14일의 1.5.22 버전이 게시된 최신 버전이며 이 리뷰보다 224일 전이어서 경고가 켜져 있습니다.',
          '개발사: Mac App Store의 판매자는 RecurseChat LLC이고 개발자는 Xiaoyi Chen으로 표시됩니다.',
          '범위: 문서 채팅, 검색, 정리 기능을 갖춘 채팅 클라이언트이며, 다른 앱을 위한 모델 호스트가 아닙니다.',
          '플랫폼: Apple silicon Mac. 문서에 따르면 다른 운영 체제는 당장 계획이 없습니다.',
          '클라우드: 개발사에 따르면 Claude와 ChatGPT 채팅에는 본인의 API 키와 네트워크가 필요하며, 자체 모델은 인터넷 연결이 필요 없다고 합니다.',
        ],
        callouts: [
          { type: 'warning', text: '2026년 5월 14일 이후 7개월 넘게 업데이트가 없습니다. 프로젝트가 관리되지 않을 수 있습니다. 의존하기 전에 사용 중인 macOS 버전에서 앱이 여전히 작동하는지 확인하십시오.' },
          { type: 'note', text: '이 리뷰는 2026년 12월 24일에 확인한 개발사의 웹사이트, 문서, Mac App Store 페이지를 바탕으로 합니다. PromptQuorum은 앱을 설치하지 않았으므로 속도, 답변 품질, 실제 네트워크 동작은 평가하지 않았습니다.' },
        ],
      },
      overview: {
        id: 'what-is-recursechat',
        title: 'RecurseChat이란?',
        content: [
          '**RecurseChat은 RecurseChat LLC가 만든, 언어 모델과 채팅하는 Mac 앱입니다.** 개발사는 로컬 모델, Claude, ChatGPT와 하나의 Mac 앱에서 채팅하는 방법이라고 설명합니다. 문서에는 PDF·Markdown·텍스트 파일과의 채팅, 전체 텍스트 검색, 중첩 폴더, 메시지 분기, 플로팅 채팅 창, ChatGPT 및 Claude 기록 가져오기, LaTeX, MCP 베타가 나와 있습니다.',
          'Mac App Store에는 RecurseChat LLC가 판매자, Xiaoyi Chen이 개발자로 표시되며, 스토어의 EU 사업자 고지에는 캘리포니아주 새크라멘토 주소가 있습니다. 개발사의 자매 앱은 Markdown 편집기 Inkstone이며, 이 리뷰는 RecurseChat만 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**RecurseChat은 개발사와 스토어 페이지에 따르면 Mac App Store에서 내려받는 일회성 구매 앱으로, 가격은 $19.99(한국 스토어 ₩33,000)입니다.**',
        ],
        columns: ['옵션', '구하는 방법'],
        rows: [
          { '옵션': '웹사이트', '구하는 방법': '[recurse.chat](https://recurse.chat)' },
          { '옵션': 'Mac App Store', '구하는 방법': '[RecurseChat](https://apps.apple.com/kr/app/recursechat/id6476835702): ₩33,000, 99.5 MB' },
          { '옵션': '가격 페이지', '구하는 방법': '[가격](https://recurse.chat/pricing/): $19.99(기존 표시 $29.99), 구독 없음' },
          { '옵션': '체험', '구하는 방법': '[체험 신청](https://recurse.chat/trial/), 기간과 제한은 가격 페이지에 없음' },
          { '옵션': '최신 버전', '구하는 방법': '1.5.22, 2026년 5월 14일 업데이트(App Store)' },
          { '옵션': '문서', '구하는 방법': '[RecurseChat 문서](https://recurse.chat/docs/introduction/introduction/)' },
          { '옵션': '소스 코드', '구하는 방법': '개발사 페이지에 링크 없음' },
        ],
        note: '확인한 버전: RecurseChat 1.5.22, 마지막 업데이트 2026년 5월 14일. 달러 가격은 2026년 12월 24일 기준 개발사 가격 페이지와 App Store의 미국 가격이고 원화 가격은 한국 App Store 가격입니다. 현재 가격은 App Store에서 확인하십시오.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**App Store는 macOS 13.3 이상과 Apple M1 칩 이상의 Mac을 명시하고, 문서는 macOS Ventura 13.5 이상과 16 GB 이상의 RAM을 권장합니다.**',
        ],
        columns: ['항목', '출처의 설명'],
        rows: [
          { '항목': 'Mac', '출처의 설명': 'Apple silicon(M1 이상), App Store 및 문서' },
          { '항목': 'macOS', '출처의 설명': '13.3 이상(App Store), 13.5 이상(문서)' },
          { '항목': 'RAM', '출처의 설명': '16 GB 이상 권장(문서)' },
          { '항목': 'RAM 8 GB일 때', '출처의 설명': '기본 모델은 CPU 추론(문서)' },
          { '항목': '다른 시스템', '출처의 설명': '문서상 당장 계획 없음' },
          { '항목': '모델', '출처의 설명': '처음 사용할 때 앱에서 다운로드(FAQ)' },
          { '항목': '앱 크기', '출처의 설명': '앱 99.5 MB(App Store 페이지)' },
        ],
        note: '이 수치는 개발사 문서와 App Store 페이지에서 가져왔으며, PromptQuorum은 어떤 하드웨어에서도 속도나 메모리 사용량을 측정하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**아래 항목은 모두 개발사의 문서, 변경 내역, App Store 설명에서 가져온 것이며 PromptQuorum이 직접 테스트한 것은 없습니다.**',
        ],
        items: [
          '**파일과 채팅.** 로컬 모델 또는 클라우드 제공업체로 PDF, Markdown, 텍스트 파일과 채팅할 수 있습니다. App Store 설명에 따르면 문서 채팅은 로컬 임베딩 모델과 벡터 데이터베이스를 사용합니다.',
          '**정리와 검색.** 많은 메시지에 대한 전체 텍스트 검색, 북마크, 중첩 폴더, 메시지 편집과 분기, 한 채팅에서 여러 모델 사용을 지원합니다.',
          '**플로팅 채팅과 메뉴 막대.** 단축키(기본 ⌘ + ⇧ + Enter, 변경 가능)로 여는 플로팅 채팅 창과 1.4.21 버전에 추가된 메뉴 막대 모드가 있습니다.',
          '**가져오기와 내보내기.** ChatGPT 기록과 1.5.17 버전부터는 Claude 채팅 기록을 가져올 수 있으며, 문서에 따르면 기록은 언제든 내보낼 수 있습니다.',
          '**MCP(베타).** Model Context Protocol 서버를 추가할 수 있으며, 개발사는 이를 베타로 표시합니다.',
        ],
      },
      models: {
        id: 'models',
        itemHeadings: true,
        title: '모델과 실행 위치',
        content: [
          '**문서에 따르면 RecurseChat은 내부적으로 llama.cpp를 사용하고 로컬 AI 서버를 자동으로 시작하며, 클라우드 모델에는 본인의 API 키가 필요합니다.** 어떤 모델이 어디서 실행되는지는 선택한 모델에 따라 달라집니다.',
        ],
        columns: ['모델 출처', '개발사의 설명'],
        rows: [
          { '모델 출처': '내장 모델', '개발사의 설명': '앱에서 내려받아 llama.cpp로 실행, 변경 내역에 Phi 4와 Gemma 4 E4B 언급' },
          { '모델 출처': 'GGUF 파일', '개발사의 설명': '본인의 GGUF 파일을 연결, llama.cpp가 지원하는 대부분의 모델이 작동해야 함' },
          { '모델 출처': 'Hugging Face', '개발사의 설명': 'Hugging Face Hub의 GGUF 모델' },
          { '모델 출처': 'Ollama', '개발사의 설명': '실행 중인 Ollama 서버에서 모델 가져오기' },
          { '모델 출처': 'OpenAI 호환 엔드포인트', '개발사의 설명': '해당 API 형식의 모든 제공업체(예: Ollama, Groq, Azure OpenAI)' },
          { '모델 출처': 'OpenAI 및 Anthropic', '개발사의 설명': '본인의 API 키, 해당 제공업체의 정책 적용' },
        ],
        note: '이는 개발사의 설명입니다. 문서의 기본 모델 페이지는 변경 내역보다 오래되었으므로 현재 모델 목록은 앱에서 확인하십시오. PromptQuorum은 품질과 속도를 테스트하지 않았습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개발사의 개인정보 처리방침에는 사용과 관련된 데이터를 수집·저장·모니터링·공유하지 않는다고 되어 있고, FAQ에는 로컬 AI 모델을 쓰면 채팅이 기기를 벗어나지 않는다고 되어 있습니다.** 개발자가 직접 신고하는 App Store 개인정보 보호 라벨은 “데이터 수집 안 함”이며, Apple은 이를 확인하지 않았다고 밝히고 있습니다.',
          '처리방침은 또한 개발사가 다운로드 수 같은 App Store 집계 데이터, 웹사이트 분석, 자발적으로 제출한 이메일 주소나 의견을 수집한다고 덧붙입니다. OpenAI 또는 Anthropic 키를 쓰는 경우 보내는 데이터에는 해당 제공업체의 개인정보 처리방침이 적용된다고 합니다. 문서에 따르면 앱은 Mac App Sandbox에서 실행되며 사용자가 선택한 파일에만 접근할 수 있습니다.',
        ],
        callouts: [
          { type: 'note', text: '이는 개발사의 선언이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 직접 앱을 확인하기 전에는 기밀 데이터를 채팅에 입력하지 마십시오.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**Apple silicon Mac 사용자**로, GGUF 모델, Ollama 모델, 클라우드 제공업체를 하나의 채팅 창에서 쓰고 싶고 구독보다 일회성 가격을 선호하는 분.',
          '**이미 ChatGPT나 Claude를 쓰는 분**으로, 개발사에 따르면 기록을 가져와 검색할 수 있습니다.',
          '**2026년 5월 14일 이후 업데이트가 없는 앱을 감수할 수 있는 분**으로, 먼저 사용 중인 macOS 버전에서 작동하는지 확인할 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**유지 관리.** 2026년 5월 14일 이후 업데이트가 없으며, 최신 macOS에서 작동하는지는 테스트하지 않았습니다.',
          '**데이터 흐름.** 채팅이 기기에 머문다는 개발사의 설명은 네트워크 검사로 확인하지 않았습니다.',
          '**품질과 속도.** 어떤 모델의 답변 품질, 속도, 메모리 사용량도 측정하지 않았습니다.',
          '**모델 목록.** 문서는 변경 내역보다 오래된 모델을 나열하며, 현재 목록은 앱에서만 볼 수 있습니다.',
          '**체험.** 읽은 페이지에는 체험 기간과 제한이 나와 있지 않습니다.',
          '**음성.** 읽은 페이지 어디에도 음성 입력이나 출력에 대한 언급이 없습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        content: [
          '리뷰를 마친 다음 세 가지 데스크톱 채팅 앱이 디렉터리에서 RecurseChat과 가장 가까운 대안이며, 각각 플랫폼, 가격 모델, 라이선스 중 하나가 다릅니다.',
        ],
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          { '앱': '[BoltAI](/ko/power-local-llm/boltai-review)', '플랫폼': 'Mac', '가격 / 라이선스': 'Freemium / 비공개 소스', '주요 차이': 'Ollama와 클라우드 제공업체용 네이티브 Mac 클라이언트' },
          { '앱': '[Msty](/ko/power-local-llm/msty-review)', '플랫폼': 'Mac, Windows, Linux', '가격 / 라이선스': 'Freemium / 비공개 소스', '주요 차이': '세 가지 시스템의 데스크톱 채팅과 모델 관리' },
          { '앱': '[Jan](/ko/power-local-llm/jan-review)', '플랫폼': 'Mac, Windows, Linux', '가격 / 라이선스': 'Apache 2.0(변형)', '주요 차이': '자체 모델 허브를 갖춘 오픈 소스 데스크톱 채팅' },
        ],
        note: '각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'RecurseChat은 아직 유지 관리되고 있나요?',
            a: '확인한 근거로는 그렇지 않습니다. 최신 1.5.22 버전은 2026년 5월 14일자로, 이 리뷰보다 7개월 넘게 앞섭니다. 프로젝트가 관리되지 않을 수 있으니 사용 중인 macOS 버전에서 작동하는지 확인하십시오.',
          },
          {
            q: 'RecurseChat은 모델을 어떻게 실행하나요?',
            a: '문서에 따르면 내부적으로 llama.cpp를 사용하고 로컬 서버를 자동으로 시작합니다. 실행 중인 Ollama 서버에서 모델을 가져오고 OpenAI 호환 엔드포인트를 호출할 수도 있습니다.',
          },
          {
            q: '가격은 얼마인가요?',
            a: '개발사의 가격 페이지와 Mac App Store에 따르면 $29.99로 표시된 가격에서 할인된 $19.99를 한 번 내며 구독은 없습니다. 한국 App Store에서는 ₩33,000입니다. 개발사는 신청 페이지를 통한 체험을 제공하지만 기간은 밝히지 않았습니다.',
          },
          {
            q: 'Ollama와 함께 쓸 수 있나요?',
            a: '네, 문서에 따르면 Ollama를 실행한 상태에서 앱 설정에서 그 모델을 가져올 수 있고, 변경 내역에는 Ollama 비전 모델도 언급되어 있습니다.',
          },
          {
            q: '어떤 기능에 인터넷이 필요한가요?',
            a: '개발사에 따르면 자체 모델과의 채팅에는 인터넷 연결이 필요 없고, Claude와 ChatGPT 채팅, Hugging Face 다운로드, OpenAI 호환 엔드포인트에는 필요합니다.',
          },
          {
            q: 'Windows, iPhone, Android에서 작동하나요?',
            a: '문서는 Apple silicon Mac을 명시하며 다른 운영 체제는 당장 계획이 없다고 합니다. App Store 페이지도 Mac 전용입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content:
          'RecurseChat은 llama.cpp를 통한 GGUF 모델, 가져온 Ollama 모델, 본인의 OpenAI·Anthropic 키를 하나의 Mac 채팅 창에 모으며, 개발사에 따르면 한 번에 $19.99입니다. 반면 비공개 소스이고 Mac 전용이며 2026년 5월 14일 이후 업데이트가 없어 관리되지 않을 수 있고, PromptQuorum은 실사용 테스트를 하지 않았기 때문에 속도, 품질, 데이터에 관한 개발사의 설명은 확인되지 않았습니다. 이런 한계를 받아들일 수 있는 Apple silicon Mac 사용자에게 맞으며, 활발히 관리되는 앱이나 오픈 소스, 다중 플랫폼 앱이 필요하다면 대안을 비교하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[RecurseChat 웹사이트](https://recurse.chat) — 설명, 플랫폼, 개인정보 관련 설명, 2026년 12월 24일 확인.',
          '[RecurseChat 가격](https://recurse.chat/pricing/) — $19.99 일회성 가격, 포함 기능, 체험, 2026년 12월 24일 확인.',
          '[RecurseChat 개인정보 처리방침](https://recurse.chat/privacy/) — 데이터 수집과 제3자 제공업체에 관한 설명.',
          '[RecurseChat 문서: 소개](https://recurse.chat/docs/introduction/introduction/) — 기능, 샌드박스, 모델 지원.',
          '[RecurseChat 문서: FAQ](https://recurse.chat/docs/resources/faq/) — 시스템 요구 사항, llama.cpp, Ollama, 개인정보 답변.',
          '[RecurseChat 문서: 변경 내역](https://recurse.chat/docs/resources/changelog/) — 1.5.22 버전과 이전 릴리스.',
          '[Mac App Store: RecurseChat](https://apps.apple.com/kr/app/recursechat/id6476835702) — 2026년 5월 14일의 1.5.22 버전, 가격, 요구 사항, 개인정보 보호 라벨.',
          '[Mac App Store 사업자 고지(독일)](https://apps.apple.com/de/app/recursechat/id6476835702) — RecurseChat LLC, 캘리포니아주 새크라멘토.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[BoltAI 리뷰](/ko/power-local-llm/boltai-review) — Ollama와 클라우드 제공업체용 네이티브 Mac 채팅 클라이언트.',
          '[Msty 리뷰](/ko/power-local-llm/msty-review) — 데스크톱 채팅 앱 겸 모델 관리 도구.',
          '[Jan 리뷰](/ko/power-local-llm/jan-review) — 오픈 소스 데스크톱 채팅 앱.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
