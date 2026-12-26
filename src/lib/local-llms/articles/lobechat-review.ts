// LobeHub Review (formerly LobeChat) -- slug kept as lobechat-review so existing links, the directory tile and the comparison article keep resolving.
// Companion to: open-webui-review, librechat-review, big-agi-review, local-llm-chat-assistants-compared
// Sources (all checked 2026-12-26, no hands-on use): lobehub.com, lobehub.com/pricing.md, github.com/lobehub/lobehub (README, LICENSE, releases v2.3.12,
// docs/usage/providers/ollama.mdx), lobehub.com/privacy (last updated 2026-03-05).
// Last upstream update 2026-12-26 (repository push; latest release v2.3.12 on 2026-12-26) => no stale warning (owner rule 2026-10-16).
// Rewritten on the hub skin 2026-10-24; star counts come from the directory tile (GEO Rule 49).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

const st = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'),
  es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-04-24',
    theme: 'Tools & Interfaces',
    heroImage: '/images/lobechat-review-hero-en.webp',
    title: 'LobeHub Review (Formerly LobeChat): Agent Workspace With Desktop Apps and Self-Hosting',
    seoTitle: 'LobeHub Review (Formerly LobeChat): Agent Workspace',
    intro:
      '[LobeHub](https://lobehub.com), formerly LobeChat, is an open-source AI workspace whose source lives at [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub). It started as a self-hosted chat interface and now describes itself as an agent collaboration platform: you build agents, group them into teams and let them run on a schedule. This review covers what it does today, where it runs, whether local models work, the license and the plans.',
    metaDescription:
      'Review of LobeHub, the renamed LobeChat: desktop apps for macOS, Windows and Linux, a cloud service, Docker self-hosting, Ollama support and plans.',
    twitterDescription:
      'What LobeHub offers after the LobeChat rename: three desktop installers, cloud plans, Docker hosting, local models via Ollama, license terms and what we could not verify.',
    audience:
      'People choosing between a hosted AI workspace, a desktop app and a self-hosted server, and who want to know how local models fit in.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LobeHub review',
    targetKeywords: ['LobeHub review', 'LobeChat', 'LobeHub vs Open WebUI', 'LobeHub license', 'LobeHub desktop app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LobeHub is hybrid rather than purely local: the same open-source product runs as a desktop app, as a hosted cloud service and as a server you host yourself, and it reaches local models through a connector such as Ollama.** Its focus has moved from a plain chat window to agents that work in teams, so anyone who only wants a simple local chat front end may find it larger than needed.',
    quickAnswerTop: {
      en: {
        question: 'Is LobeHub a local app?',
        answer:
          'Partly. The desktop installers and the self-hosted server run on your own machine, but the main product is a cloud service, and local models are reached through a provider connector such as Ollama.',
        bullets: [
          'A free cloud plan exists, with three paid plans priced in US dollars only.',
          'The license is Apache-2.0-based, with a commercial-license condition for derivative products.',
          'PromptQuorum did not test the apps hands-on.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is LobeHub?', anchor: 'what-is-lobehub' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Features', anchor: 'key-features' },
      { label: 'Self-Hosting', anchor: 'self-hosting' },
      { label: 'Using Local Models', anchor: 'local-models' },
      { label: 'Plans and Pricing', anchor: 'plans-and-pricing' },
      { label: 'License', anchor: 'license' },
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
            text: 'LobeHub, the successor of LobeChat, is an open-source workspace for building AI agents and running them together, available as desktop apps, in the cloud or on your own server.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a chat app that grew into a small AI team: you describe an agent, it gets tools and memory, and several agents can work on the same task. You choose whether it runs on your computer, on LobeHub\'s servers or on yours.',
          },
        ],
        items: [
          'Rename: the project and its repository moved from LobeChat to LobeHub; the old repository address redirects.',
          'Platforms: desktop installers for macOS, Windows and Linux (version 2.3.12, published 26 December 2026), plus the cloud app and self-hosting.',
          'Local models: Ollama is a supported provider, set up like any other.',
          `Code: ${st.en('lobechat')} GitHub stars; the repository was last updated on 26 December 2026.`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the official website, the GitHub repository and its documentation, and the privacy policy, checked on 11 December 2026. It involved no hands-on use or benchmarking. Version and release details were re-checked on 26 December 2026.',
          },
        ],
      },
      overview: {
        id: 'what-is-lobehub',
        title: 'What Is LobeHub?',
        content: [
          "**LobeHub is an open-source AI agent platform, formerly known as LobeChat.** The GitHub description reads \"Super-Agents on Your Team\": you add agents to the chats your team already uses, and they take on tasks.",
          "The original LobeChat was a self-hosted chat interface for many model providers. Today's documentation covers agents with their own model, skills, connectors, web search and memory, tasks that run once or on a schedule, and Pages for writing long documents with agents. This review covers the product as published in the [LobeHub repository](https://github.com/lobehub/lobehub); the LICENSE file there still uses the name LobeChat.",
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**There are three ways to run LobeHub: install a desktop app, open the cloud service in a browser, or host it yourself.** The desktop installers need no terminal.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          {
            'Platform': 'macOS',
            'Where to get it': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (.dmg for Apple silicon and for Intel)',
          },
          {
            'Platform': 'Windows',
            'Where to get it': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (setup .exe)',
          },
          {
            'Platform': 'Linux',
            'Where to get it': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (AppImage, .deb, .rpm and snap)',
          },
          {
            'Platform': 'Web (cloud)',
            'Where to get it': '[app.lobehub.com](https://app.lobehub.com) (LobeHub Cloud, account required)',
          },
          {
            'Platform': 'Self-hosted',
            'Where to get it': '[Self-hosting section of the README](https://github.com/lobehub/lobehub#-self-hosting) (Docker or one-click deploy)',
          },
          {
            'Platform': 'Source code',
            'Where to get it': '[lobehub/lobehub on GitHub](https://github.com/lobehub/lobehub) (LobeHub Community License)',
          },
          {
            'Platform': 'Website',
            'Where to get it': '[lobehub.com](https://lobehub.com)',
          },
          {
            'Platform': 'Privacy policy',
            'Where to get it': '[lobehub.com/privacy](https://lobehub.com/privacy) (last updated 5 March 2026)',
          },
        ],
        note: 'Version reviewed: 2.3.12, published on GitHub Releases on 26 December 2026; the repository itself was updated on 26 December 2026, so there is no stale warning. Self-hosting needs a terminal, as described below.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          "**Agents are the unit of work in LobeHub; chat is one way to talk to them.** The list below comes from the README and its documentation links.",
        ],
        items: [
          "**Agents.** Each has a system role, a model, skills, connectors, web search, resources and memory.",
          "**Tasks.** Delegate work, track its status, follow up in comments, and run it once or on a schedule.",
          "**Memory and Pages.** Memories you can review, edit and delete, and Markdown documents written together with agents.",
          "**Marketplace.** Community agents, MCP servers and skills you can add to your workspace.",
          "**Team chat.** The README shows agents added to messaging apps such as Discord, where they pick up requests.",
        ],
        note: 'What each model can do (vision, tool use, context length) depends on the model you connect, not on LobeHub.',
      },
      selfHost: {
        id: 'self-hosting',
        title: 'Self-Hosting',
        content: [
          "**Self-hosting needs Docker and a terminal, or a hosting platform with its own database and storage.** The README describes two routes.",
        ],
        items: [
          "**Docker Compose (recommended).** Create a folder, run the setup script (`bash <(curl -fsSL https://lobe.li/setup.sh) -l en`), then `docker compose up -d` and open `http://localhost:3210`. It starts LobeHub with PostgreSQL, Redis, file storage, search and the agent gateway, on Linux, macOS or Windows with WSL 2.",
          "**One-click deploy.** Buttons for Vercel, Zeabur, Sealos, RepoCloud and Alibaba Cloud; the README says Vercel needs a PostgreSQL database, S3-compatible storage and a few secrets first.",
        ],
        note: 'The README links a Docker Deployment Guide for the details. We did not run a self-hosted instance for this review.',
      },
      localModels: {
        id: 'local-models',
        title: 'Using Local Models',
        content: [
          '**LobeHub lists Ollama as a provider and documents the setup.** Install [Ollama](/local-llms/how-to-install-ollama), then allow cross-origin requests by setting the `OLLAMA_ORIGINS` environment variable to `*` and restarting Ollama, and LobeHub can chat with the models Ollama serves.',
          'That step comes from the documentation for the browser version. We did not test whether the desktop apps need it, or whether they work fully offline.',
        ],
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Plans and Pricing',
        content: [
          "**LobeHub Cloud has a free plan with one-time trial credits and three paid plans.** Prices are listed in US dollars.",
        ],
        columns: ['Plan', 'Price', 'What it includes'],
        rows: [
          { "Plan": "Free", "Price": "$0", "What it includes": "One-time trial credits (about 50 agent tasks), 15 MB files" },
          { "Plan": "Plus", "Price": "$20 a month ($18 billed yearly)", "What it includes": "5-hour and weekly usage limits, 2 GB files" },
          { "Plan": "Pro", "Price": "$100 a month ($90 billed yearly)", "What it includes": "Higher plan with a separate weekly limit for top models, 20 GB files" },
          { "Plan": "Max", "Price": "$200 a month ($180 billed yearly)", "What it includes": "Largest individual plan, 50 GB files" },
        ],
        note: "Prices from lobehub.com/pricing.md, checked 11 December 2026. LobeHub also charges $0.01 per finished agent task and sells top-ups. Enterprise pricing is by contact; check in-app billing before buying. On a self-hosted server, the model providers you connect bill you directly.",
      },
      license: {
        id: 'license',
        title: 'License',
        content: [
          '**LobeHub uses the LobeHub Community License, which is based on Apache License 2.0 and is not plain MIT or Apache.** Commercial use is allowed, including as a frontend and backend service without modifying the source code. Developing and distributing a derivative work requires a commercial license from LobeHub (contact hello@lobehub.com). Contributors also agree that their code may be used commercially, including in the cloud edition, and that the producer may change the license terms.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who want agents, schedules and shared memory in one workspace**, not only a chat window.',
          '**Users who want a double-click install** on macOS, Windows or Linux and an optional cloud account.',
          '**Self-hosters** comfortable with Docker who want one interface for cloud and Ollama models.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**The apps in use.** Installation, speed, stability and the desktop apps were not tested.',
          '**Offline use.** Whether the desktop apps work without an internet connection, or reach Ollama without the cross-origin step, is not stated in the sources we read.',
          '**Cloud data handling.** The privacy policy says chat logs are stored locally by default and sync to cloud servers if you turn on cloud sync, and that chat content is not used for model training in the mobile app; it does not address the desktop or self-hosted versions, and we did not audit any of this.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            'App': '[Open WebUI](/local-llms/open-webui-review)',
            'Platforms': 'Web, desktop',
            'Price / license': 'Free / BSD 3-Clause',
            'Key difference': 'Self-hosted interface with built-in RAG, usually run with Ollama',
          },
          {
            'App': '[LibreChat](/power-local-llm/librechat-review)',
            'Platforms': 'Web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Self-hosted multi-provider chat with team features',
          },
          {
            'App': '[Big-AGI](/local-llms/big-agi-review)',
            'Platforms': 'Web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Multi-provider front end with personas; you bring your own keys',
          },
          {
            'App': '[Cherry Studio](/local-llms/cherry-studio-ai-desktop-client)',
            'Platforms': 'Desktop',
            'Price / license': 'Free / AGPL 3.0',
            'Key difference': 'Single-user desktop client with no server to run',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is LobeChat the same as LobeHub?',
            a: 'Yes. LobeHub is the current name of the project that was called LobeChat; the repository now lives at lobehub/lobehub and the older address redirects to it.',
          },
          {
            q: 'Can LobeHub run offline?',
            a: 'Unknown. Only the provider connection to a local Ollama server is documented, and offline use of the desktop apps was not tested.',
          },
          {
            q: 'Do I need an account?',
            a: 'For LobeHub Cloud, yes. The privacy policy lists an email address and name among the data it collects. Desktop apps and self-hosting were not checked for an account requirement.',
          },
          {
            q: 'Is the self-hosted version free?',
            a: 'Yes under the license, including commercial use as is; you pay only the model providers you connect.',
          },
          {
            q: 'Where do I report problems or ask for features?',
            a: 'The README points to the GitHub issues page and a Discord community.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LobeHub has outgrown the chat front end it started as: it is now an agent workspace you can install, rent or host. Its release cadence, installers for three desktop systems and documented Ollama support are real strengths. The hybrid model, a cloud-first product and untested offline use mean readers who need strictly local operation should verify that on their own machine first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LobeHub website](https://lobehub.com) — product description, checked 11 December 2026.',
          '[LobeHub pricing](https://lobehub.com/pricing.md) — plans, credits and storage, checked 11 December 2026.',
          '[LobeHub on GitHub](https://github.com/lobehub/lobehub) — README, LICENSE, releases (2.3.12) and repository activity, checked 26 December 2026.',
          '[Using Ollama in LobeHub](https://github.com/lobehub/lobehub/blob/main/docs/usage/providers/ollama.mdx) — provider setup, checked 11 December 2026.',
          '[LobeHub privacy policy](https://lobehub.com/privacy) — data collected and storage; last updated 5 March 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Open WebUI Review](/local-llms/open-webui-review) — a self-hosted interface for local models with built-in RAG.',
          '[LibreChat Review](/power-local-llm/librechat-review) — an open-source multi-model chat interface you host yourself.',
          '[Big-AGI Review](/local-llms/big-agi-review) — a multi-provider chat front end with personas.',
          '[LobeChat, Big-AGI, NextChat, Page Assist, Chatbox Compared](/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared) — five chat apps side by side.',
          '[Local LLM Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — the category comparison.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LobeHub Review (Formerly LobeChat): Agent Workspace With Desktop Apps and Self-Hosting',
      description: 'Review of LobeHub, the renamed LobeChat: desktop apps for macOS, Windows and Linux, a cloud service, Docker self-hosting, Ollama support and plans.',
      url: 'https://promptquorum.com/local-llms/lobechat-review',
      inLanguage: 'en',
      datePublished: '2026-09-11',
      dateModified: '2026-12-11',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'People evaluating an AI agent workspace' },
      about: [
        { '@type': 'SoftwareApplication', name: 'LobeHub' },
        { '@type': 'Thing', name: 'LobeChat' },
        { '@type': 'Thing', name: 'Self-hosted AI chat' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://promptquorum.com/local-llms/lobechat-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Local LLMs', item: 'https://promptquorum.com/local-llms' },
        { '@type': 'ListItem', position: 3, name: 'LobeHub Review', item: 'https://promptquorum.com/local-llms/lobechat-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-04-24',
    theme: 'Tools & Interfaces',
    heroImage: '/images/lobechat-review-hero-de.webp',
    title: 'LobeHub-Rezension (früher LobeChat): Agenten-Workspace mit Desktop-Apps und Self-Hosting',
    seoTitle: 'LobeHub-Rezension (früher LobeChat): Agenten-Workspace',
    intro:
      '[LobeHub](https://lobehub.com), früher LobeChat, ist ein Open-Source-KI-Workspace, dessen Quellcode unter [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub) liegt. Es begann als selbst gehostete Chat-Oberfläche und beschreibt sich heute als Plattform für die Zusammenarbeit von Agenten: Sie bauen Agenten, fassen sie zu Teams zusammen und lassen sie nach Zeitplan arbeiten. Diese Rezension behandelt den heutigen Funktionsumfang, die Betriebsarten, die Nutzung lokaler Modelle, die Lizenz und die Tarife.',
    metaDescription:
      'Rezension von LobeHub, dem umbenannten LobeChat: Desktop-Apps für macOS, Windows und Linux, Cloud-Dienst, Docker-Hosting, Ollama-Anbindung und Tarife.',
    twitterDescription:
      'Was LobeHub nach der Umbenennung von LobeChat bietet: drei Desktop-Installer, Cloud-Tarife, Docker-Hosting, lokale Modelle über Ollama, Lizenz und offene Punkte.',
    audience:
      'Menschen, die zwischen einem gehosteten KI-Workspace, einer Desktop-App und einem selbst betriebenen Server wählen und wissen möchten, wie lokale Modelle dazupassen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LobeHub review',
    targetKeywords: ['LobeHub review', 'LobeChat', 'LobeHub vs Open WebUI', 'LobeHub license', 'LobeHub desktop app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LobeHub ist hybrid statt rein lokal: Dasselbe Open-Source-Produkt läuft als Desktop-App, als gehosteter Cloud-Dienst und als Server, den Sie selbst betreiben, und lokale Modelle erreicht es über einen Anschluss wie Ollama.** Der Schwerpunkt hat sich vom schlichten Chatfenster zu Agenten verschoben, die im Team arbeiten; wer nur eine einfache lokale Chat-Oberfläche sucht, findet es womöglich größer als nötig.',
    quickAnswerTop: {
      de: {
        question: 'Ist LobeHub eine lokale App?',
        answer:
          'Teilweise. Die Desktop-Installer und der selbst gehostete Server laufen auf Ihrem eigenen Rechner, das Hauptprodukt ist jedoch ein Cloud-Dienst, und lokale Modelle werden über einen Provider-Anschluss wie Ollama eingebunden.',
        bullets: [
          'Es gibt einen kostenlosen Cloud-Tarif und drei Bezahltarife, die nur in US-Dollar ausgewiesen sind.',
          'Die Lizenz basiert auf Apache 2.0, mit einer Bedingung zur kommerziellen Lizenz für abgeleitete Produkte.',
          'PromptQuorum hat die Apps nicht praktisch getestet.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist LobeHub?', anchor: 'what-is-lobehub' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Funktionen', anchor: 'key-features' },
      { label: 'Self-Hosting', anchor: 'self-hosting' },
      { label: 'Lokale Modelle nutzen', anchor: 'local-models' },
      { label: 'Tarife und Preise', anchor: 'plans-and-pricing' },
      { label: 'Lizenz', anchor: 'license' },
      { label: 'Für wen es sich eignet', anchor: 'who-should-use' },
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
            text: 'LobeHub, der Nachfolger von LobeChat, ist ein Open-Source-Workspace zum Bauen von KI-Agenten und zum gemeinsamen Betrieb, verfügbar als Desktop-App, in der Cloud oder auf Ihrem eigenen Server.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie es sich als Chat-App vor, die zu einem kleinen KI-Team herangewachsen ist: Sie beschreiben einen Agenten, er erhält Werkzeuge und ein Gedächtnis, und mehrere Agenten können an derselben Aufgabe arbeiten. Sie entscheiden, ob es auf Ihrem Computer, auf den Servern von LobeHub oder auf Ihren eigenen läuft.',
          },
        ],
        items: [
          'Umbenennung: Projekt und Repository wurden von LobeChat in LobeHub umbenannt; die alte Repository-Adresse leitet weiter.',
          'Plattformen: Desktop-Installer für macOS, Windows und Linux (Version 2.3.12, veröffentlicht am 26. Dezember 2026) sowie die Cloud-App und Self-Hosting.',
          'Lokale Modelle: Ollama ist ein unterstützter Provider und wird wie jeder andere eingerichtet.',
          `Code: ${st.de('lobechat')} GitHub-Sterne; das Repository wurde zuletzt am 26. Dezember 2026 aktualisiert.`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf die offizielle Website, das GitHub-Repository mit Dokumentation und die Datenschutzerklärung, geprüft am 11. Dezember 2026. Praktische Tests oder Benchmarks gab es nicht. Versions- und Release-Angaben wurden am 26. Dezember 2026 erneut geprüft.',
          },
        ],
      },
      overview: {
        id: 'what-is-lobehub',
        title: 'Was ist LobeHub?',
        content: [
          "**LobeHub ist eine Open-Source-Plattform für KI-Agenten, früher unter dem Namen LobeChat bekannt.** Die GitHub-Beschreibung lautet „Super-Agents on Your Team“: Sie fügen Agenten in die Chats ein, die Ihr Team bereits nutzt, und sie übernehmen Aufgaben.",
          "Das ursprüngliche LobeChat war eine selbst gehostete Chat-Oberfläche für viele Modellanbieter. Die heutige Dokumentation beschreibt Agenten mit eigenem Modell, Skills, Konnektoren, Websuche und Gedächtnis, Aufgaben, die einmalig oder nach Zeitplan laufen, sowie Pages zum Schreiben langer Dokumente mit Agenten. Dieser Test behandelt das Produkt, wie es im [LobeHub-Repository](https://github.com/lobehub/lobehub) veröffentlicht ist; die LICENSE-Datei dort verwendet noch den Namen LobeChat.",
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**LobeHub lässt sich auf drei Wegen nutzen: eine Desktop-App installieren, den Cloud-Dienst im Browser öffnen oder selbst hosten.** Die Desktop-Installer brauchen kein Terminal.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            'Plattform': 'macOS',
            'Bezugsquelle': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (.dmg für Apple Silicon und für Intel)',
          },
          {
            'Plattform': 'Windows',
            'Bezugsquelle': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (Setup-.exe)',
          },
          {
            'Plattform': 'Linux',
            'Bezugsquelle': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (AppImage, .deb, .rpm und Snap)',
          },
          {
            'Plattform': 'Web (Cloud)',
            'Bezugsquelle': '[app.lobehub.com](https://app.lobehub.com) (LobeHub Cloud, Konto erforderlich)',
          },
          {
            'Plattform': 'Selbst gehostet',
            'Bezugsquelle': '[Abschnitt Self-Hosting der README](https://github.com/lobehub/lobehub#-self-hosting) (Docker oder One-Click-Deploy)',
          },
          {
            'Plattform': 'Quellcode',
            'Bezugsquelle': '[lobehub/lobehub auf GitHub](https://github.com/lobehub/lobehub) (LobeHub Community License)',
          },
          {
            'Plattform': 'Website',
            'Bezugsquelle': '[lobehub.com](https://lobehub.com)',
          },
          {
            'Plattform': 'Datenschutzerklärung',
            'Bezugsquelle': '[lobehub.com/privacy](https://lobehub.com/privacy) (zuletzt aktualisiert am 5. März 2026)',
          },
        ],
        note: 'Geprüfte Version: 2.3.12, veröffentlicht auf GitHub Releases am 26. Dezember 2026; das Repository selbst wurde am 26. Dezember 2026 aktualisiert, daher gibt es keine Warnung wegen fehlender Pflege. Self-Hosting erfordert ein Terminal, wie unten beschrieben.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          "**In LobeHub sind Agenten die Arbeitseinheit; der Chat ist ein Weg, mit ihnen zu sprechen.** Die Liste stammt aus der README und der dort verlinkten Dokumentation.",
        ],
        items: [
          "**Agenten.** Jeder hat eine Systemrolle, ein Modell, Skills, Konnektoren, Websuche, Ressourcen und Gedächtnis.",
          "**Aufgaben.** Arbeit delegieren, den Status verfolgen, in Kommentaren nachhaken und einmalig oder nach Zeitplan ausführen.",
          "**Gedächtnis und Pages.** Erinnerungen, die Sie prüfen, ändern und löschen können, und Markdown-Dokumente, die gemeinsam mit Agenten entstehen.",
          "**Marktplatz.** Agenten, MCP-Server und Skills aus der Community für Ihren Arbeitsbereich.",
          "**Team-Chat.** Die README zeigt Agenten in Messengern wie Discord, wo sie Anfragen übernehmen.",
        ],
        note: 'Was ein Modell kann (Bildverständnis, Werkzeugnutzung, Kontextlänge), hängt vom angebundenen Modell ab, nicht von LobeHub.',
      },
      selfHost: {
        id: 'self-hosting',
        title: 'Self-Hosting',
        content: [
          "**Self-Hosting braucht Docker und ein Terminal oder eine Hosting-Plattform mit eigener Datenbank und Speicher.** Die README beschreibt zwei Wege.",
        ],
        items: [
          "**Docker Compose (empfohlen).** Ordner anlegen, Setup-Skript ausführen (`bash <(curl -fsSL https://lobe.li/setup.sh) -l en`), dann `docker compose up -d` und `http://localhost:3210` öffnen. Gestartet werden LobeHub mit PostgreSQL, Redis, Dateispeicher, Suche und Agent-Gateway, unter Linux, macOS oder Windows mit WSL 2.",
          "**One-Click-Deploy.** Schaltflächen für Vercel, Zeabur, Sealos, RepoCloud und Alibaba Cloud; laut README braucht Vercel zuvor eine PostgreSQL-Datenbank, S3-kompatiblen Speicher und einige Secrets.",
        ],
        note: 'Für Einzelheiten verweist die README auf eine Docker-Deployment-Anleitung. Für diese Rezension haben wir keine selbst gehostete Instanz betrieben.',
      },
      localModels: {
        id: 'local-models',
        title: 'Lokale Modelle nutzen',
        content: [
          '**LobeHub führt Ollama als Provider auf und dokumentiert die Einrichtung.** Installieren Sie [Ollama](/de/local-llms/how-to-install-ollama), erlauben Sie dann Cross-Origin-Anfragen, indem Sie die Umgebungsvariable `OLLAMA_ORIGINS` auf `*` setzen und Ollama neu starten; danach kann LobeHub mit den von Ollama bereitgestellten Modellen chatten.',
          'Dieser Schritt stammt aus der Dokumentation der Browser-Version. Ob die Desktop-Apps ihn benötigen oder vollständig offline funktionieren, haben wir nicht getestet.',
        ],
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Tarife und Preise',
        content: [
          "**LobeHub Cloud hat einen Gratistarif mit einmaligem Testguthaben und drei Bezahltarife.** Die Preise sind in US-Dollar angegeben.",
        ],
        columns: ['Tarif', 'Preis', 'Enthalten'],
        rows: [
          { "Tarif": "Free", "Preis": "0 $", "Enthalten": "Einmaliges Testguthaben (etwa 50 Agentenaufgaben), 15 MB Dateien" },
          { "Tarif": "Plus", "Preis": "20 $ pro Monat (18 $ bei jährlicher Zahlung)", "Enthalten": "Nutzungslimits je 5 Stunden und je Woche, 2 GB Dateien" },
          { "Tarif": "Pro", "Preis": "100 $ pro Monat (90 $ bei jährlicher Zahlung)", "Enthalten": "Höherer Tarif mit separatem Wochenlimit für Spitzenmodelle, 20 GB Dateien" },
          { "Tarif": "Max", "Preis": "200 $ pro Monat (180 $ bei jährlicher Zahlung)", "Enthalten": "Größter Einzeltarif, 50 GB Dateien" },
        ],
        note: "Preise laut lobehub.com/pricing.md, geprüft am 11. Dezember 2026. Zusätzlich berechnet LobeHub 0,01 $ je abgeschlossener Agentenaufgabe und verkauft Zusatzguthaben. Enterprise-Preise auf Anfrage; prüfen Sie vor dem Kauf die Abrechnung in der App. Beim Self-Hosting rechnen die verbundenen Modellanbieter direkt mit Ihnen ab. Preise in US-Dollar; die Preise in Deutschland können abweichen.",
      },
      license: {
        id: 'license',
        title: 'Lizenz',
        content: [
          '**LobeHub verwendet die LobeHub Community License, die auf der Apache License 2.0 basiert und weder reines MIT noch reines Apache ist.** Die kommerzielle Nutzung ist erlaubt, auch als Frontend- und Backend-Dienst ohne Änderung des Quellcodes. Wer ein abgeleitetes Werk entwickelt und verbreitet, benötigt eine kommerzielle Lizenz von LobeHub (Kontakt: hello@lobehub.com). Mitwirkende stimmen zudem zu, dass ihr Code kommerziell genutzt werden darf, auch in der Cloud-Edition, und dass der Hersteller die Lizenzbedingungen ändern kann.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Menschen, die Agenten, Zeitpläne und gemeinsames Gedächtnis in einem Workspace möchten**, nicht nur ein Chatfenster.',
          '**Nutzer, die eine Installation per Doppelklick** unter macOS, Windows oder Linux und optional ein Cloud-Konto wünschen.',
          '**Self-Hoster**, die mit Docker vertraut sind und eine Oberfläche für Cloud- und Ollama-Modelle wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Die Apps im Einsatz.** Installation, Geschwindigkeit, Stabilität und die Desktop-Apps wurden nicht getestet.',
          '**Offline-Nutzung.** Ob die Desktop-Apps ohne Internetverbindung funktionieren oder Ollama ohne den Cross-Origin-Schritt erreichen, geht aus den von uns gelesenen Quellen nicht hervor.',
          '**Datenverarbeitung in der Cloud.** Laut Datenschutzerklärung werden Chatprotokolle standardmäßig lokal gespeichert und mit den Cloud-Servern synchronisiert, wenn Sie die Cloud-Synchronisierung aktivieren; in der mobilen App werde Chat-Inhalt nicht für das Modelltraining verwendet. Die Desktop- und Self-Hosted-Versionen behandelt sie nicht, und wir haben nichts davon geprüft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            'App': '[Open WebUI](/de/local-llms/open-webui-review)',
            'Plattformen': 'Web, Desktop',
            'Preis / Lizenz': 'Kostenlos / BSD 3-Clause',
            'Wesentlicher Unterschied': 'Selbst gehostete Oberfläche mit integriertem RAG, meist mit Ollama betrieben',
          },
          {
            'App': '[LibreChat](/de/power-local-llm/librechat-review)',
            'Plattformen': 'Web',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Selbst gehosteter Multi-Provider-Chat mit Teamfunktionen',
          },
          {
            'App': '[Big-AGI](/de/local-llms/big-agi-review)',
            'Plattformen': 'Web',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Multi-Provider-Oberfläche mit Personas; Sie bringen Ihre eigenen Schlüssel mit',
          },
          {
            'App': '[Cherry Studio](/de/local-llms/cherry-studio-ai-desktop-client)',
            'Plattformen': 'Desktop',
            'Preis / Lizenz': 'Kostenlos / AGPL 3.0',
            'Wesentlicher Unterschied': 'Desktop-Client für Einzelnutzer ohne Server',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist LobeChat dasselbe wie LobeHub?',
            a: 'Ja. LobeHub ist der aktuelle Name des Projekts, das früher LobeChat hieß; das Repository liegt jetzt unter lobehub/lobehub, und die ältere Adresse leitet dorthin weiter.',
          },
          {
            q: 'Kann LobeHub offline laufen?',
            a: 'Unbekannt. Dokumentiert ist nur die Anbindung an einen lokalen Ollama-Server; die Offline-Nutzung der Desktop-Apps wurde nicht getestet.',
          },
          {
            q: 'Brauche ich ein Konto?',
            a: 'Für LobeHub Cloud ja. Die Datenschutzerklärung nennt unter den erhobenen Daten E-Mail-Adresse und Name. Ob Desktop-Apps und Self-Hosting ein Konto verlangen, haben wir nicht geprüft.',
          },
          {
            q: 'Ist die selbst gehostete Version kostenlos?',
            a: 'Ja, laut Lizenz, auch für die kommerzielle Nutzung in unveränderter Form; Sie bezahlen nur die Modellanbieter, die Sie anbinden.',
          },
          {
            q: 'Wo melde ich Probleme oder wünsche Funktionen?',
            a: 'Die README verweist auf die GitHub-Issues-Seite und eine Discord-Community.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'LobeHub ist der Chat-Oberfläche, mit der es begann, entwachsen: Es ist heute ein Agenten-Workspace, den man installieren, mieten oder selbst hosten kann. Der Release-Rhythmus, Installer für drei Desktop-Systeme und die dokumentierte Ollama-Unterstützung sind echte Stärken. Das hybride Modell, ein Cloud-zentriertes Produkt und die ungetestete Offline-Nutzung bedeuten: Wer ausschließlich lokal arbeiten muss, sollte das zuerst auf dem eigenen Rechner prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LobeHub-Website](https://lobehub.com) — Produktbeschreibung, geprüft am 11. Dezember 2026.',
          '[LobeHub-Preise](https://lobehub.com/pricing.md) — Tarife, Credits und Speicher, geprüft am 11. Dezember 2026.',
          '[LobeHub auf GitHub](https://github.com/lobehub/lobehub) — README, LICENSE, Releases (2.3.12) und Repository-Aktivität, geprüft am 26. Dezember 2026.',
          '[Using Ollama in LobeHub](https://github.com/lobehub/lobehub/blob/main/docs/usage/providers/ollama.mdx) — Einrichtung des Providers, geprüft am 11. Dezember 2026.',
          '[LobeHub-Datenschutzerklärung](https://lobehub.com/privacy) — erhobene Daten und Speicherung; zuletzt aktualisiert am 5. März 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Open-WebUI-Rezension](/de/local-llms/open-webui-review) — eine selbst gehostete Oberfläche für lokale Modelle mit integriertem RAG.',
          '[LibreChat-Rezension](/de/power-local-llm/librechat-review) — eine Open-Source-Chat-Oberfläche für mehrere Modelle, die Sie selbst hosten.',
          '[Big-AGI-Rezension](/de/local-llms/big-agi-review) — eine Chat-Oberfläche für mehrere Anbieter mit Personas.',
          '[LobeChat, Big-AGI, NextChat, Page Assist und Chatbox im Vergleich](/de/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared) — fünf Chat-Apps nebeneinander.',
          '[Lokale LLM-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — der Kategorievergleich.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-04-24',
    theme: 'Tools & Interfaces',
    heroImage: '/images/lobechat-review-hero-es.webp',
    title: 'Reseña de LobeHub (antes LobeChat): espacio de agentes con apps de escritorio y autoalojamiento',
    seoTitle: 'Reseña de LobeHub (antes LobeChat): espacio de agentes',
    intro:
      '[LobeHub](https://lobehub.com), antes LobeChat, es un espacio de trabajo de IA de código abierto cuyo código fuente está en [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub). Empezó como una interfaz de chat autoalojada y hoy se describe como una plataforma de colaboración entre agentes: creas agentes, los agrupas en equipos y los dejas trabajar según un horario. Esta reseña cubre lo que hace hoy, dónde se ejecuta, si funcionan los modelos locales, la licencia y los planes.',
    metaDescription:
      'Reseña de LobeHub, el LobeChat renombrado: apps para macOS, Windows y Linux, servicio en la nube, autoalojamiento con Docker, Ollama y planes de pago.',
    twitterDescription:
      'Qué ofrece LobeHub tras el cambio de nombre de LobeChat: tres instaladores de escritorio, planes en la nube, Docker, modelos locales con Ollama, licencia y puntos sin verificar.',
    audience:
      'Personas que eligen entre un espacio de IA alojado, una app de escritorio y un servidor propio, y quieren saber cómo encajan los modelos locales.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LobeHub review',
    targetKeywords: ['LobeHub review', 'LobeChat', 'LobeHub vs Open WebUI', 'LobeHub license', 'LobeHub desktop app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LobeHub es híbrido y no puramente local: el mismo producto de código abierto se ejecuta como app de escritorio, como servicio en la nube y como servidor que alojas tú, y llega a los modelos locales mediante un conector como Ollama.** Su enfoque ha pasado de una simple ventana de chat a agentes que trabajan en equipo, así que quien solo quiera una interfaz de chat local sencilla puede encontrarlo más grande de lo necesario.',
    quickAnswerTop: {
      es: {
        question: '¿Es LobeHub una app local?',
        answer:
          'En parte. Los instaladores de escritorio y el servidor autoalojado se ejecutan en tu propio equipo, pero el producto principal es un servicio en la nube, y los modelos locales se conectan mediante un proveedor como Ollama.',
        bullets: [
          'Hay un plan gratuito en la nube y tres planes de pago con precios solo en dólares estadounidenses.',
          'La licencia se basa en Apache 2.0, con una condición de licencia comercial para productos derivados.',
          'PromptQuorum no probó las apps en la práctica.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es LobeHub?', anchor: 'what-is-lobehub' },
      { label: 'Cómo obtenerlo', anchor: 'get-it' },
      { label: 'Funciones', anchor: 'key-features' },
      { label: 'Autoalojamiento', anchor: 'self-hosting' },
      { label: 'Usar modelos locales', anchor: 'local-models' },
      { label: 'Planes y precios', anchor: 'plans-and-pricing' },
      { label: 'Licencia', anchor: 'license' },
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
            text: 'LobeHub, el sucesor de LobeChat, es un espacio de trabajo de código abierto para crear agentes de IA y hacerlos trabajar juntos, disponible como app de escritorio, en la nube o en tu propio servidor.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en una app de chat que ha crecido hasta ser un pequeño equipo de IA: describes un agente, recibe herramientas y memoria, y varios agentes pueden trabajar en la misma tarea. Tú decides si se ejecuta en tu equipo, en los servidores de LobeHub o en los tuyos.',
          },
        ],
        items: [
          'Cambio de nombre: el proyecto y su repositorio pasaron de LobeChat a LobeHub; la dirección antigua del repositorio redirige.',
          'Plataformas: instaladores de escritorio para macOS, Windows y Linux (versión 2.3.12, publicada el 26 de diciembre de 2026), además de la app en la nube y el autoalojamiento.',
          'Modelos locales: Ollama es un proveedor compatible y se configura como cualquier otro.',
          `Código: ${st.es('lobechat')} estrellas en GitHub; el repositorio se actualizó por última vez el 26 de diciembre de 2026.`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio web oficial, el repositorio de GitHub con su documentación y la política de privacidad, consultados el 11 de diciembre de 2026. No hubo uso práctico ni pruebas de rendimiento. Los datos de versión y lanzamiento se volvieron a comprobar el 26 de diciembre de 2026.',
          },
        ],
      },
      overview: {
        id: 'what-is-lobehub',
        title: '¿Qué es LobeHub?',
        content: [
          "**LobeHub es una plataforma de agentes de IA de código abierto, antes llamada LobeChat.** La descripción en GitHub dice «Super-Agents on Your Team»: añades agentes a los chats que tu equipo ya usa y ellos asumen tareas.",
          "El LobeChat original era una interfaz de chat autoalojada para muchos proveedores de modelos. La documentación actual describe agentes con su propio modelo, skills, conectores, búsqueda web y memoria, tareas puntuales o programadas, y Pages para escribir documentos largos con agentes. Esta reseña cubre el producto tal como se publica en el [repositorio de LobeHub](https://github.com/lobehub/lobehub); el archivo LICENSE todavía usa el nombre LobeChat.",
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**LobeHub se puede usar de tres maneras: instalar una app de escritorio, abrir el servicio en la nube en un navegador o alojarlo tú mismo.** Los instaladores de escritorio no requieren terminal.',
        ],
        columns: ['Plataforma', 'Dónde obtenerlo'],
        rows: [
          {
            'Plataforma': 'macOS',
            'Dónde obtenerlo': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (.dmg para Apple silicon y para Intel)',
          },
          {
            'Plataforma': 'Windows',
            'Dónde obtenerlo': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (.exe de instalación)',
          },
          {
            'Plataforma': 'Linux',
            'Dónde obtenerlo': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (AppImage, .deb, .rpm y snap)',
          },
          {
            'Plataforma': 'Web (nube)',
            'Dónde obtenerlo': '[app.lobehub.com](https://app.lobehub.com) (LobeHub Cloud, requiere cuenta)',
          },
          {
            'Plataforma': 'Autoalojado',
            'Dónde obtenerlo': '[Sección de autoalojamiento del README](https://github.com/lobehub/lobehub#-self-hosting) (Docker o despliegue con un clic)',
          },
          {
            'Plataforma': 'Código fuente',
            'Dónde obtenerlo': '[lobehub/lobehub en GitHub](https://github.com/lobehub/lobehub) (LobeHub Community License)',
          },
          {
            'Plataforma': 'Sitio web',
            'Dónde obtenerlo': '[lobehub.com](https://lobehub.com)',
          },
          {
            'Plataforma': 'Política de privacidad',
            'Dónde obtenerlo': '[lobehub.com/privacy](https://lobehub.com/privacy) (última actualización: 5 de marzo de 2026)',
          },
        ],
        note: 'Versión revisada: 2.3.12, publicada en GitHub Releases el 26 de diciembre de 2026; el propio repositorio se actualizó el 26 de diciembre de 2026, por lo que no hay aviso de proyecto sin mantenimiento. El autoalojamiento requiere una terminal, como se describe más abajo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          "**En LobeHub el agente es la unidad de trabajo; el chat es una forma de hablar con él.** La lista procede del README y de la documentación que enlaza.",
        ],
        items: [
          "**Agentes.** Cada uno tiene un rol de sistema, un modelo, skills, conectores, búsqueda web, recursos y memoria.",
          "**Tareas.** Delega trabajo, sigue su estado, haz seguimiento en comentarios y ejecútalo una vez o según un horario.",
          "**Memoria y Pages.** Recuerdos que puedes revisar, editar y borrar, y documentos Markdown escritos con agentes.",
          "**Marketplace.** Agentes, servidores MCP y skills de la comunidad para tu espacio de trabajo.",
          "**Chat de equipo.** El README muestra agentes añadidos a mensajerías como Discord, donde recogen peticiones.",
        ],
        note: 'Lo que puede hacer cada modelo (visión, uso de herramientas, longitud de contexto) depende del modelo que conectes, no de LobeHub.',
      },
      selfHost: {
        id: 'self-hosting',
        title: 'Autoalojamiento',
        content: [
          "**El autoalojamiento requiere Docker y un terminal, o una plataforma de alojamiento con base de datos y almacenamiento.** El README describe dos vías.",
        ],
        items: [
          "**Docker Compose (recomendado).** Crea una carpeta, ejecuta el script (`bash <(curl -fsSL https://lobe.li/setup.sh) -l en`), luego `docker compose up -d` y abre `http://localhost:3210`. Arranca LobeHub con PostgreSQL, Redis, almacenamiento de archivos, búsqueda y la pasarela de agentes, en Linux, macOS o Windows con WSL 2.",
          "**Despliegue en un clic.** Botones para Vercel, Zeabur, Sealos, RepoCloud y Alibaba Cloud; según el README, Vercel necesita antes una base PostgreSQL, almacenamiento compatible con S3 y varios secretos.",
        ],
        note: 'Para los detalles, el README enlaza una guía de despliegue con Docker. No ejecutamos una instancia autoalojada para esta reseña.',
      },
      localModels: {
        id: 'local-models',
        title: 'Usar modelos locales',
        content: [
          '**LobeHub incluye Ollama como proveedor y documenta la configuración.** Instala [Ollama](/es/local-llms/how-to-install-ollama), permite las solicitudes de origen cruzado definiendo la variable de entorno `OLLAMA_ORIGINS` con el valor `*` y reinicia Ollama; después LobeHub puede chatear con los modelos que sirve Ollama.',
          'Ese paso procede de la documentación de la versión para navegador. No probamos si las apps de escritorio lo necesitan ni si funcionan por completo sin conexión.',
        ],
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Planes y precios',
        content: [
          "**LobeHub Cloud tiene un plan gratuito con créditos de prueba únicos y tres planes de pago.** Los precios están en dólares estadounidenses.",
        ],
        columns: ['Plan', 'Precio', 'Qué incluye'],
        rows: [
          { "Plan": "Free", "Precio": "0 $", "Qué incluye": "Créditos de prueba únicos (unas 50 tareas de agente), 15 MB de archivos" },
          { "Plan": "Plus", "Precio": "20 $ al mes (18 $ con pago anual)", "Qué incluye": "Límites de uso cada 5 horas y semanales, 2 GB de archivos" },
          { "Plan": "Pro", "Precio": "100 $ al mes (90 $ con pago anual)", "Qué incluye": "Plan superior con un límite semanal aparte para los modelos punteros, 20 GB de archivos" },
          { "Plan": "Max", "Precio": "200 $ al mes (180 $ con pago anual)", "Qué incluye": "El mayor plan individual, 50 GB de archivos" },
        ],
        note: "Precios de lobehub.com/pricing.md, consultados el 11 de diciembre de 2026. LobeHub cobra además 0,01 $ por cada tarea de agente terminada y vende recargas. Enterprise se contrata por contacto; revisa la facturación en la app antes de comprar. En un servidor propio, los proveedores de modelos que conectes te cobran directamente. Precios en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales.",
      },
      license: {
        id: 'license',
        title: 'Licencia',
        content: [
          '**LobeHub usa la LobeHub Community License, basada en la Apache License 2.0 y que no es MIT ni Apache en su forma simple.** Se permite el uso comercial, incluso como servicio de frontend y backend sin modificar el código fuente. Desarrollar y distribuir una obra derivada exige una licencia comercial de LobeHub (contacto: hello@lobehub.com). Además, quienes contribuyen aceptan que su código se use comercialmente, también en la edición en la nube, y que el productor pueda cambiar las condiciones de la licencia.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes quieren agentes, programación y memoria compartida en un solo espacio**, no solo una ventana de chat.',
          '**Usuarios que prefieren una instalación con doble clic** en macOS, Windows o Linux y, opcionalmente, una cuenta en la nube.',
          '**Quienes autoaloja** y se sienten cómodos con Docker y quieren una interfaz para modelos en la nube y con Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Las apps en uso.** No se probaron la instalación, la velocidad, la estabilidad ni las apps de escritorio.',
          '**Uso sin conexión.** Las fuentes que leímos no indican si las apps de escritorio funcionan sin internet ni si llegan a Ollama sin el paso de origen cruzado.',
          '**Tratamiento de datos en la nube.** La política de privacidad dice que los registros de chat se guardan localmente de forma predeterminada y se sincronizan con los servidores en la nube si activas esa sincronización, y que en la app móvil el contenido del chat no se usa para entrenar modelos; no trata las versiones de escritorio ni autoalojadas, y no auditamos nada de esto.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            'App': '[Open WebUI](/es/local-llms/open-webui-review)',
            'Plataformas': 'Web, escritorio',
            'Precio / licencia': 'Gratis / BSD 3-Clause',
            'Diferencia clave': 'Interfaz autoalojada con RAG integrado, normalmente usada con Ollama',
          },
          {
            'App': '[LibreChat](/es/power-local-llm/librechat-review)',
            'Plataformas': 'Web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat multiproveedor autoalojado con funciones de equipo',
          },
          {
            'App': '[Big-AGI](/es/local-llms/big-agi-review)',
            'Plataformas': 'Web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Interfaz multiproveedor con personas; traes tus propias claves',
          },
          {
            'App': '[Cherry Studio](/es/local-llms/cherry-studio-ai-desktop-client)',
            'Plataformas': 'Escritorio',
            'Precio / licencia': 'Gratis / AGPL 3.0',
            'Diferencia clave': 'Cliente de escritorio para un solo usuario, sin servidor',
          },
        ],
        note: 'Los datos de los competidores cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿LobeChat es lo mismo que LobeHub?',
            a: 'Sí. LobeHub es el nombre actual del proyecto que se llamaba LobeChat; el repositorio está ahora en lobehub/lobehub y la dirección anterior redirige a él.',
          },
          {
            q: '¿Puede LobeHub funcionar sin conexión?',
            a: 'No se sabe. Solo está documentada la conexión con un servidor local de Ollama, y el uso sin conexión de las apps de escritorio no se probó.',
          },
          {
            q: '¿Necesito una cuenta?',
            a: 'Para LobeHub Cloud, sí. La política de privacidad incluye la dirección de correo y el nombre entre los datos que recoge. No comprobamos si las apps de escritorio y el autoalojamiento exigen una cuenta.',
          },
          {
            q: '¿La versión autoalojada es gratuita?',
            a: 'Sí según la licencia, también para uso comercial sin modificar; solo pagas a los proveedores de modelos que conectes.',
          },
          {
            q: '¿Dónde informo de problemas o pido funciones?',
            a: 'El README remite a la página de issues de GitHub y a una comunidad de Discord.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'LobeHub ha superado la interfaz de chat con la que empezó: ahora es un espacio de agentes que puedes instalar, contratar o alojar. Su ritmo de versiones, los instaladores para tres sistemas de escritorio y la compatibilidad documentada con Ollama son puntos fuertes reales. El modelo híbrido, un producto centrado en la nube y el uso sin conexión sin probar implican que quien necesite funcionamiento estrictamente local debería comprobarlo primero en su propio equipo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de LobeHub](https://lobehub.com) — descripción del producto, consultado el 11 de diciembre de 2026.',
          '[Precios de LobeHub](https://lobehub.com/pricing.md) — planes, créditos y almacenamiento, consultado el 11 de diciembre de 2026.',
          '[LobeHub en GitHub](https://github.com/lobehub/lobehub) — README, LICENSE, versiones (2.3.12) y actividad del repositorio, consultado el 26 de diciembre de 2026.',
          '[Using Ollama in LobeHub](https://github.com/lobehub/lobehub/blob/main/docs/usage/providers/ollama.mdx) — configuración del proveedor, consultado el 11 de diciembre de 2026.',
          '[Política de privacidad de LobeHub](https://lobehub.com/privacy) — datos recogidos y almacenamiento; última actualización el 5 de marzo de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Open WebUI](/es/local-llms/open-webui-review) — una interfaz autoalojada para modelos locales con RAG integrado.',
          '[Reseña de LibreChat](/es/power-local-llm/librechat-review) — una interfaz de chat multimodelo de código abierto que alojas tú.',
          '[Reseña de Big-AGI](/es/local-llms/big-agi-review) — una interfaz de chat multiproveedor con personas.',
          '[LobeChat, Big-AGI, NextChat, Page Assist y Chatbox comparados](/es/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared) — cinco apps de chat lado a lado.',
          '[Asistentes de chat con LLM local comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — la comparativa de la categoría.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-04-24',
    theme: 'Tools & Interfaces',
    heroImage: '/images/lobechat-review-hero-fr.webp',
    title: 'Test de LobeHub (ex-LobeChat) : espace d\'agents avec applications de bureau et auto-hébergement',
    seoTitle: 'Test de LobeHub (ex-LobeChat) : espace de travail d\'agents',
    intro:
      '[LobeHub](https://lobehub.com), anciennement LobeChat, est un espace de travail IA open source dont le code source se trouve sur [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub). Il a débuté comme interface de chat auto-hébergée et se présente aujourd\'hui comme une plateforme de collaboration entre agents : vous créez des agents, vous les regroupez en équipes et vous les faites travailler selon un calendrier. Ce test couvre ce qu\'il fait aujourd\'hui, où il fonctionne, l\'usage des modèles locaux, la licence et les offres.',
    metaDescription:
      'Test de LobeHub, le LobeChat rebaptisé : applications macOS, Windows et Linux, service cloud, auto-hébergement Docker, prise en charge d\'Ollama et offres.',
    twitterDescription:
      'Ce que propose LobeHub depuis le changement de nom de LobeChat : trois installateurs de bureau, offres cloud, Docker, modèles locaux via Ollama, licence et points non vérifiés.',
    audience:
      'Personnes qui choisissent entre un espace IA hébergé, une application de bureau et un serveur auto-hébergé, et qui veulent savoir comment s\'intègrent les modèles locaux.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LobeHub review',
    targetKeywords: ['LobeHub review', 'LobeChat', 'LobeHub vs Open WebUI', 'LobeHub license', 'LobeHub desktop app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LobeHub est hybride plutôt que purement local : le même produit open source fonctionne en application de bureau, en service cloud hébergé et en serveur que vous hébergez vous-même, et il atteint les modèles locaux par un connecteur comme Ollama.** Son centre de gravité est passé d\'une simple fenêtre de chat à des agents qui travaillent en équipe ; qui ne veut qu\'une interface de chat locale simple la trouvera peut-être plus vaste que nécessaire.',
    quickAnswerTop: {
      fr: {
        question: 'LobeHub est-il une application locale ?',
        answer:
          'En partie. Les installateurs de bureau et le serveur auto-hébergé tournent sur votre propre machine, mais le produit principal est un service cloud, et les modèles locaux passent par un connecteur de fournisseur comme Ollama.',
        bullets: [
          'Une offre cloud gratuite existe, avec trois offres payantes affichées uniquement en dollars américains.',
          'La licence est basée sur Apache 2.0, avec une condition de licence commerciale pour les produits dérivés.',
          'PromptQuorum n\'a pas testé les applications en pratique.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que LobeHub ?', anchor: 'what-is-lobehub' },
      { label: 'Où le trouver', anchor: 'get-it' },
      { label: 'Fonctions', anchor: 'key-features' },
      { label: 'Auto-hébergement', anchor: 'self-hosting' },
      { label: 'Utiliser des modèles locaux', anchor: 'local-models' },
      { label: 'Offres et tarifs', anchor: 'plans-and-pricing' },
      { label: 'Licence', anchor: 'license' },
      { label: 'À qui il convient', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LobeHub, successeur de LobeChat, est un espace de travail open source pour créer des agents IA et les faire travailler ensemble, disponible en application de bureau, dans le cloud ou sur votre propre serveur.',
          },
          {
            type: 'plain-terms',
            text: 'Imaginez une application de chat devenue une petite équipe d\'IA : vous décrivez un agent, il reçoit des outils et une mémoire, et plusieurs agents peuvent travailler sur la même tâche. Vous choisissez s\'il tourne sur votre ordinateur, sur les serveurs de LobeHub ou sur les vôtres.',
          },
        ],
        items: [
          'Changement de nom : le projet et son dépôt sont passés de LobeChat à LobeHub ; l\'ancienne adresse du dépôt redirige.',
          'Plateformes : installateurs de bureau pour macOS, Windows et Linux (version 2.3.12, publiée le 26 décembre 2026), plus l\'application cloud et l\'auto-hébergement.',
          'Modèles locaux : Ollama est un fournisseur pris en charge, configuré comme n\'importe quel autre.',
          `Code : ${st.fr('lobechat')} étoiles GitHub ; le dépôt a été mis à jour pour la dernière fois le 26 décembre 2026.`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce test s\'appuie sur le site officiel, le dépôt GitHub avec sa documentation et la politique de confidentialité, consultés le 11 décembre 2026. Il n\'a comporté ni usage pratique ni benchmark. Les informations de version et de publication ont été revérifiées le 26 décembre 2026.',
          },
        ],
      },
      overview: {
        id: 'what-is-lobehub',
        title: 'Qu\'est-ce que LobeHub ?',
        content: [
          "**LobeHub est une plateforme open source d’agents IA, anciennement appelée LobeChat.** La description GitHub dit « Super-Agents on Your Team » : vous ajoutez des agents aux messageries que votre équipe utilise déjà, et ils prennent en charge des tâches.",
          "Le LobeChat d’origine était une interface de chat auto-hébergée pour de nombreux fournisseurs de modèles. La documentation actuelle décrit des agents avec leur modèle, des skills, des connecteurs, la recherche web et une mémoire, des tâches ponctuelles ou planifiées, et Pages pour rédiger de longs documents avec des agents. Cet article porte sur le produit tel que publié dans le [dépôt LobeHub](https://github.com/lobehub/lobehub) ; le fichier LICENSE y utilise encore le nom LobeChat.",
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où le trouver',
        content: [
          '**LobeHub s\'utilise de trois façons : installer une application de bureau, ouvrir le service cloud dans un navigateur ou l\'héberger vous-même.** Les installateurs de bureau ne demandent aucun terminal.',
        ],
        columns: ['Plateforme', 'Où le trouver'],
        rows: [
          {
            'Plateforme': 'macOS',
            'Où le trouver': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (.dmg pour Apple silicon et pour Intel)',
          },
          {
            'Plateforme': 'Windows',
            'Où le trouver': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (.exe d\'installation)',
          },
          {
            'Plateforme': 'Linux',
            'Où le trouver': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (AppImage, .deb, .rpm et snap)',
          },
          {
            'Plateforme': 'Web (cloud)',
            'Où le trouver': '[app.lobehub.com](https://app.lobehub.com) (LobeHub Cloud, compte requis)',
          },
          {
            'Plateforme': 'Auto-hébergé',
            'Où le trouver': '[Section d\'auto-hébergement du README](https://github.com/lobehub/lobehub#-self-hosting) (Docker ou déploiement en un clic)',
          },
          {
            'Plateforme': 'Code source',
            'Où le trouver': '[lobehub/lobehub sur GitHub](https://github.com/lobehub/lobehub) (LobeHub Community License)',
          },
          {
            'Plateforme': 'Site web',
            'Où le trouver': '[lobehub.com](https://lobehub.com)',
          },
          {
            'Plateforme': 'Politique de confidentialité',
            'Où le trouver': '[lobehub.com/privacy](https://lobehub.com/privacy) (dernière mise à jour : 5 mars 2026)',
          },
        ],
        note: 'Version testée : 2.3.12, publiée sur GitHub Releases le 26 décembre 2026 ; le dépôt lui-même a été mis à jour le 26 décembre 2026, il n\'y a donc pas d\'avertissement d\'abandon. L\'auto-hébergement exige un terminal, comme décrit ci-dessous.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          "**Dans LobeHub, l’agent est l’unité de travail ; le chat est une façon de lui parler.** La liste vient du README et de la documentation qu’il référence.",
        ],
        items: [
          "**Agents.** Chacun a un rôle système, un modèle, des skills, des connecteurs, la recherche web, des ressources et une mémoire.",
          "**Tâches.** Déléguer un travail, suivre son état, relancer en commentaire et l’exécuter une fois ou selon un planning.",
          "**Mémoire et Pages.** Des souvenirs que vous pouvez relire, modifier et supprimer, et des documents Markdown rédigés avec des agents.",
          "**Marketplace.** Des agents, serveurs MCP et skills de la communauté à ajouter à votre espace.",
          "**Messagerie d’équipe.** Le README montre des agents ajoutés à des messageries comme Discord, où ils prennent des demandes.",
        ],
        note: 'Ce que peut faire un modèle (vision, usage d\'outils, longueur de contexte) dépend du modèle connecté, pas de LobeHub.',
      },
      selfHost: {
        id: 'self-hosting',
        title: 'Auto-hébergement',
        content: [
          "**L’auto-hébergement demande Docker et un terminal, ou une plateforme d’hébergement avec base de données et stockage.** Le README décrit deux voies.",
        ],
        items: [
          "**Docker Compose (recommandé).** Créez un dossier, lancez le script (`bash <(curl -fsSL https://lobe.li/setup.sh) -l en`), puis `docker compose up -d` et ouvrez `http://localhost:3210`. Cela démarre LobeHub avec PostgreSQL, Redis, un stockage de fichiers, la recherche et la passerelle d’agents, sous Linux, macOS ou Windows avec WSL 2.",
          "**Déploiement en un clic.** Boutons pour Vercel, Zeabur, Sealos, RepoCloud et Alibaba Cloud ; selon le README, Vercel exige d’abord une base PostgreSQL, un stockage compatible S3 et quelques secrets.",
        ],
        note: 'Pour le détail, le README renvoie à un guide de déploiement Docker. Nous n\'avons pas exploité d\'instance auto-hébergée pour ce test.',
      },
      localModels: {
        id: 'local-models',
        title: 'Utiliser des modèles locaux',
        content: [
          '**LobeHub liste Ollama comme fournisseur et documente la configuration.** Installez [Ollama](/fr/local-llms/how-to-install-ollama), autorisez les requêtes inter-origines en définissant la variable d\'environnement `OLLAMA_ORIGINS` sur `*`, puis redémarrez Ollama ; LobeHub peut alors dialoguer avec les modèles servis par Ollama.',
          'Cette étape provient de la documentation de la version navigateur. Nous n\'avons pas testé si les applications de bureau en ont besoin ni si elles fonctionnent entièrement hors ligne.',
        ],
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Offres et tarifs',
        content: [
          "**LobeHub Cloud propose une offre gratuite avec des crédits d’essai uniques et trois offres payantes.** Les prix sont en dollars américains.",
        ],
        columns: ['Offre', 'Prix', 'Contenu'],
        rows: [
          { "Offre": "Free", "Prix": "0 $", "Contenu": "Crédits d’essai uniques (environ 50 tâches d’agent), 15 Mo de fichiers" },
          { "Offre": "Plus", "Prix": "20 $ par mois (18 $ en paiement annuel)", "Contenu": "Limites d’usage sur 5 heures et par semaine, 2 Go de fichiers" },
          { "Offre": "Pro", "Prix": "100 $ par mois (90 $ en paiement annuel)", "Contenu": "Offre supérieure avec une limite hebdomadaire distincte pour les modèles haut de gamme, 20 Go de fichiers" },
          { "Offre": "Max", "Prix": "200 $ par mois (180 $ en paiement annuel)", "Contenu": "Plus grande offre individuelle, 50 Go de fichiers" },
        ],
        note: "Prix issus de lobehub.com/pricing.md, vérifiés le 11 décembre 2026. LobeHub facture aussi 0,01 $ par tâche d’agent terminée et vend des recharges. Offre Enterprise sur demande ; vérifiez la facturation dans l’application avant d’acheter. En auto-hébergement, les fournisseurs de modèles connectés vous facturent directement. Prix en dollars US ; les prix en France peuvent varier.",
      },
      license: {
        id: 'license',
        title: 'Licence',
        content: [
          '**LobeHub utilise la LobeHub Community License, basée sur l\'Apache License 2.0, qui n\'est ni du MIT ni de l\'Apache pur.** L\'usage commercial est autorisé, y compris comme service frontend et backend sans modifier le code source. Développer et distribuer une œuvre dérivée exige une licence commerciale de LobeHub (contact : hello@lobehub.com). Les contributeurs acceptent en outre que leur code puisse être utilisé commercialement, y compris dans l\'édition cloud, et que l\'éditeur puisse modifier les conditions de la licence.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Ceux qui veulent des agents, des planifications et une mémoire partagée dans un seul espace**, pas seulement une fenêtre de chat.',
          '**Les utilisateurs qui souhaitent une installation par double-clic** sur macOS, Windows ou Linux et, en option, un compte cloud.',
          '**Les auto-hébergeurs** à l\'aise avec Docker qui veulent une interface pour les modèles cloud et Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Les applications à l\'usage.** L\'installation, la vitesse, la stabilité et les applications de bureau n\'ont pas été testées.',
          '**L\'usage hors ligne.** Les sources lues n\'indiquent pas si les applications de bureau fonctionnent sans connexion internet ni si elles joignent Ollama sans l\'étape inter-origines.',
          '**Le traitement des données dans le cloud.** La politique de confidentialité indique que les journaux de chat sont stockés localement par défaut et synchronisés avec les serveurs cloud si vous activez la synchronisation, et que dans l\'application mobile le contenu des chats n\'est pas utilisé pour l\'entraînement des modèles ; elle ne traite pas les versions de bureau ni auto-hébergées, et nous n\'avons rien audité.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            'Application': '[Open WebUI](/fr/local-llms/open-webui-review)',
            'Plateformes': 'Web, bureau',
            'Prix / licence': 'Gratuit / BSD 3-Clause',
            'Différence clé': 'Interface auto-hébergée avec RAG intégré, généralement utilisée avec Ollama',
          },
          {
            'Application': '[LibreChat](/fr/power-local-llm/librechat-review)',
            'Plateformes': 'Web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Chat multi-fournisseurs auto-hébergé avec fonctions d\'équipe',
          },
          {
            'Application': '[Big-AGI](/fr/local-llms/big-agi-review)',
            'Plateformes': 'Web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Interface multi-fournisseurs avec personas ; vous apportez vos propres clés',
          },
          {
            'Application': '[Cherry Studio](/fr/local-llms/cherry-studio-ai-desktop-client)',
            'Plateformes': 'Bureau',
            'Prix / licence': 'Gratuit / AGPL 3.0',
            'Différence clé': 'Client de bureau mono-utilisateur, sans serveur à gérer',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la page de chaque application.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LobeChat est-il la même chose que LobeHub ?',
            a: 'Oui. LobeHub est le nom actuel du projet qui s\'appelait LobeChat ; le dépôt se trouve désormais à l\'adresse lobehub/lobehub et l\'ancienne adresse y redirige.',
          },
          {
            q: 'LobeHub peut-il fonctionner hors ligne ?',
            a: 'Inconnu. Seule la connexion à un serveur Ollama local est documentée, et l\'usage hors ligne des applications de bureau n\'a pas été testé.',
          },
          {
            q: 'Ai-je besoin d\'un compte ?',
            a: 'Pour LobeHub Cloud, oui. La politique de confidentialité cite l\'adresse e-mail et le nom parmi les données collectées. Nous n\'avons pas vérifié si les applications de bureau et l\'auto-hébergement exigent un compte.',
          },
          {
            q: 'La version auto-hébergée est-elle gratuite ?',
            a: 'Oui selon la licence, y compris pour un usage commercial tel quel ; vous ne payez que les fournisseurs de modèles que vous connectez.',
          },
          {
            q: 'Où signaler un problème ou demander une fonction ?',
            a: 'Le README renvoie à la page d\'issues GitHub et à une communauté Discord.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LobeHub a dépassé l\'interface de chat dont il est parti : c\'est désormais un espace d\'agents que l\'on peut installer, louer ou héberger. Son rythme de versions, ses installateurs pour trois systèmes de bureau et la prise en charge documentée d\'Ollama sont de vrais atouts. Le modèle hybride, un produit centré sur le cloud et un usage hors ligne non testé impliquent que ceux qui exigent un fonctionnement strictement local doivent d\'abord le vérifier sur leur propre machine.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site web de LobeHub](https://lobehub.com) — description du produit, consultée le 11 décembre 2026.',
          '[Tarifs de LobeHub](https://lobehub.com/pricing.md) — offres, crédits et stockage, consultés le 11 décembre 2026.',
          '[LobeHub sur GitHub](https://github.com/lobehub/lobehub) — README, LICENSE, versions (2.3.12) et activité du dépôt, consultés le 26 décembre 2026.',
          '[Using Ollama in LobeHub](https://github.com/lobehub/lobehub/blob/main/docs/usage/providers/ollama.mdx) — configuration du fournisseur, consultée le 11 décembre 2026.',
          '[Politique de confidentialité de LobeHub](https://lobehub.com/privacy) — données collectées et stockage ; dernière mise à jour le 5 mars 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Test d\'Open WebUI](/fr/local-llms/open-webui-review) — une interface auto-hébergée pour modèles locaux avec RAG intégré.',
          '[Test de LibreChat](/fr/power-local-llm/librechat-review) — une interface de chat multi-modèles open source que vous hébergez.',
          '[Test de Big-AGI](/fr/local-llms/big-agi-review) — une interface de chat multi-fournisseurs avec personas.',
          '[LobeChat, Big-AGI, NextChat, Page Assist et Chatbox comparés](/fr/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared) — cinq applications de chat côte à côte.',
          '[Assistants de chat LLM locaux comparés](/fr/power-local-llm/local-llm-chat-assistants-compared) — le comparatif de la catégorie.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-04-24',
    theme: 'Tools & Interfaces',
    heroImage: '/images/lobechat-review-hero-ja.webp',
    title: 'LobeHubレビュー（旧LobeChat）：デスクトップアプリとセルフホストに対応したエージェント基盤',
    seoTitle: 'LobeHubレビュー（旧LobeChat）：エージェント基盤',
    intro:
      '[LobeHub](https://lobehub.com)は旧LobeChatで、ソースコードを[github.com/lobehub/lobehub](https://github.com/lobehub/lobehub)に公開しているオープンソースのAIワークスペースです。もともとはセルフホスト型のチャット画面でしたが、現在はエージェント協働プラットフォームを名乗っています。エージェントを作り、チームにまとめ、スケジュールで動かせます。このレビューでは、現在の機能、動作環境、ローカルモデルの使い方、ライセンス、プランを扱います。',
    metaDescription:
      '名称変更後のLobeHub（旧LobeChat）を解説。3つのデスクトップOS用アプリ、クラウド、Dockerセルフホスト、Ollama対応、ライセンス、料金を紹介します。',
    twitterDescription:
      'LobeChatから名称が変わったLobeHubの現在地：3つのインストーラー、クラウドプラン、Docker運用、Ollama経由のローカルモデル、ライセンス、未確認の点。',
    audience:
      'ホスト型のAIワークスペース、デスクトップアプリ、セルフホストのサーバーのどれにするか迷っていて、ローカルモデルとの関係を知りたい方。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LobeHub review',
    targetKeywords: ['LobeHub review', 'LobeChat', 'LobeHub vs Open WebUI', 'LobeHub license', 'LobeHub desktop app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LobeHubは純粋なローカルアプリではなくハイブリッドです。同じオープンソース製品がデスクトップアプリ、ホスト型クラウドサービス、自分で運用するサーバーとして動き、ローカルモデルにはOllamaなどのコネクタ経由で接続します。** 焦点は単純なチャット画面から、チームで動くエージェントへ移っているため、シンプルなローカルチャット画面だけが欲しい方には大きすぎる場合があります。',
    quickAnswerTop: {
      ja: {
        question: 'LobeHubはローカルアプリですか？',
        answer:
          '一部だけそうです。デスクトップ版インストーラーとセルフホストのサーバーは自分のマシンで動きますが、主力製品はクラウドサービスで、ローカルモデルはOllamaなどのプロバイダー接続で利用します。',
        bullets: [
          '無料のクラウドプランがあり、有料プランは3種類で、価格は米ドル表記のみです。',
          'ライセンスはApache 2.0ベースで、派生製品には商用ライセンスの条件があります。',
          'PromptQuorumはアプリを実際には試していません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'LobeHubとは?', anchor: 'what-is-lobehub' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '機能', anchor: 'key-features' },
      { label: 'セルフホスト', anchor: 'self-hosting' },
      { label: 'ローカルモデルの使い方', anchor: 'local-models' },
      { label: 'プランと料金', anchor: 'plans-and-pricing' },
      { label: 'ライセンス', anchor: 'license' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替アプリ', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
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
            text: 'LobeChatの後継であるLobeHubは、AIエージェントを作って一緒に動かすためのオープンソースのワークスペースで、デスクトップアプリ、クラウド、自分のサーバーのいずれでも使えます。',
          },
          {
            type: 'plain-terms',
            text: 'チャットアプリが小さなAIチームに成長したものと考えてください。エージェントを説明するとツールとメモリが与えられ、複数のエージェントが同じ作業を進められます。動かす場所は、自分のパソコン、LobeHubのサーバー、自分のサーバーから選べます。',
          },
        ],
        items: [
          '名称変更：プロジェクトとリポジトリはLobeChatからLobeHubに変わり、旧リポジトリのアドレスは転送されます。',
          '対応環境：macOS、Windows、Linux用のデスクトップインストーラー（バージョン2.3.12、2026年12月26日公開）に加え、クラウド版とセルフホストがあります。',
          'ローカルモデル：Ollamaは対応プロバイダーで、他と同じように設定します。',
          `コード：GitHubスターは${st.ja('lobechat')}、リポジトリの最終更新は2026年12月26日です。`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは、公式サイト、GitHubリポジトリとそのドキュメント、プライバシーポリシーを2026年12月11日に確認した内容に基づきます。実際の使用やベンチマークは行っていません。バージョンとリリース情報は2026年12月26日に再確認しました。',
          },
        ],
      },
      overview: {
        id: 'what-is-lobehub',
        title: 'LobeHubとは?',
        content: [
          "**LobeHubは、オープンソースのAIエージェント基盤で、以前の名称はLobeChatです。** GitHubの説明は「Super-Agents on Your Team」で、チームがすでに使っているチャットにエージェントを加え、タスクを任せるという考え方です。",
          "もともとのLobeChatは、多数のモデル提供元に対応するセルフホスト型チャット画面でした。現在のドキュメントでは、モデル、スキル、コネクター、ウェブ検索、メモリを持つエージェント、一度または定期的に実行するタスク、エージェントと長文を書くPagesが説明されています。このレビューは[LobeHubのリポジトリ](https://github.com/lobehub/lobehub)で公開されている製品を扱います。同リポジトリのLICENSEファイルは今もLobeChatの名称を使っています。",
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**LobeHubの使い方は3通りです。デスクトップアプリをインストールする、ブラウザーでクラウドサービスを開く、自分でホストする。** デスクトップ版インストーラーにターミナルは不要です。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': 'macOS',
            '入手先': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest)（Apple silicon用とIntel用の.dmg）',
          },
          {
            'プラットフォーム': 'Windows',
            '入手先': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest)（セットアップ用.exe）',
          },
          {
            'プラットフォーム': 'Linux',
            '入手先': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest)（AppImage、.deb、.rpm、snap）',
          },
          {
            'プラットフォーム': 'ウェブ（クラウド）',
            '入手先': '[app.lobehub.com](https://app.lobehub.com)（LobeHub Cloud、アカウントが必要）',
          },
          {
            'プラットフォーム': 'セルフホスト',
            '入手先': '[READMEのセルフホスト項目](https://github.com/lobehub/lobehub#-self-hosting)（Dockerまたはワンクリックデプロイ）',
          },
          {
            'プラットフォーム': 'ソースコード',
            '入手先': '[GitHubのlobehub/lobehub](https://github.com/lobehub/lobehub)（LobeHub Community License）',
          },
          {
            'プラットフォーム': '公式サイト',
            '入手先': '[lobehub.com](https://lobehub.com)',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[lobehub.com/privacy](https://lobehub.com/privacy)（最終更新：2026年3月5日）',
          },
        ],
        note: '確認したバージョン：2.3.12（2026年12月26日にGitHub Releasesで公開）。リポジトリ自体は2026年12月26日に更新されているため、メンテナンス停止の警告は出していません。セルフホストには、後述のとおりターミナルが必要です。',
      },
      features: {
        id: 'key-features',
        title: '機能',
        content: [
          "**LobeHubでは作業の単位はエージェントで、チャットはやり取りの手段の一つです。** 以下はREADMEとそこからリンクされるドキュメントに基づきます。",
        ],
        items: [
          "**エージェント。** それぞれがシステムロール、モデル、スキル、コネクター、ウェブ検索、リソース、メモリを持ちます。",
          "**タスク。** 作業を任せて状況を追い、コメントで指示を足し、一度だけまたは定期的に実行できます。",
          "**メモリとPages。** 確認・編集・削除できる記憶と、エージェントと一緒に書くMarkdown文書です。",
          "**マーケットプレイス。** コミュニティのエージェント、MCPサーバー、スキルを追加できます。",
          "**チームチャット。** READMEでは、Discordなどのチャットに加えたエージェントが依頼を引き受ける例を紹介しています。",
        ],
        note: '各モデルでできること（画像認識、ツール利用、コンテキスト長）は、LobeHubではなく接続するモデルによって決まります。',
      },
      selfHost: {
        id: 'self-hosting',
        title: 'セルフホスト',
        content: [
          "**セルフホストには、Dockerとターミナル、またはデータベースとストレージを備えたホスティング環境が必要です。** READMEは2つの方法を説明しています。",
        ],
        items: [
          "**Docker Compose（推奨）。** フォルダーを作り、セットアップスクリプト（`bash <(curl -fsSL https://lobe.li/setup.sh) -l en`）を実行してから `docker compose up -d` し、`http://localhost:3210` を開きます。PostgreSQL、Redis、ファイルストレージ、検索、エージェントゲートウェイが一緒に起動し、Linux、macOS、またはWSL 2を使うWindowsで動きます。",
          "**ワンクリックデプロイ。** Vercel、Zeabur、Sealos、RepoCloud、Alibaba Cloud向けのボタンがあります。READMEによると、Vercelでは事前にPostgreSQL、S3互換ストレージ、いくつかのシークレットが必要です。",
        ],
        note: '詳細はREADMEにリンクされているDockerデプロイガイドを参照してください。このレビューのためにセルフホスト環境は動かしていません。',
      },
      localModels: {
        id: 'local-models',
        title: 'ローカルモデルの使い方',
        content: [
          '**LobeHubはOllamaをプロバイダーとして挙げ、設定方法を文書化しています。** [Ollama](/ja/local-llms/how-to-install-ollama)をインストールし、環境変数`OLLAMA_ORIGINS`を`*`に設定してOllamaを再起動し、クロスオリジンのリクエストを許可すると、LobeHubからOllamaが提供するモデルとチャットできます。',
          'この手順はブラウザー版のドキュメントに基づきます。デスクトップアプリで必要かどうか、完全にオフラインで動くかどうかは確認していません。',
        ],
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'プランと料金',
        content: [
          "**LobeHub Cloudには、一回限りの試用クレジットが付く無料プランと3つの有料プランがあります。** 価格は米ドル表示です。",
        ],
        columns: ['プラン', '価格', '含まれる内容'],
        rows: [
          { "プラン": "Free", "価格": "$0", "含まれる内容": "一回限りの試用クレジット（エージェントタスク約50件分）、ファイル15MB" },
          { "プラン": "Plus", "価格": "月$20（年払いは$18）", "含まれる内容": "5時間ごとと週ごとの利用上限、ファイル2GB" },
          { "プラン": "Pro", "価格": "月$100（年払いは$90）", "含まれる内容": "上位モデル用の週間枠が別にある上位プラン、ファイル20GB" },
          { "プラン": "Max", "価格": "月$200（年払いは$180）", "含まれる内容": "最大の個人向けプラン、ファイル50GB" },
        ],
        note: "価格はlobehub.com/pricing.mdに基づき、2026年12月11日に確認しました。ほかに完了したエージェントタスク1件につき$0.01がかかり、追加残高も販売されています。Enterpriseは要問い合わせです。購入前にアプリ内の請求内容を確認してください。セルフホストでは、接続したモデル提供元から直接請求されます。価格は米ドル表記です。価格は地域や販売店により異なります。",
      },
      license: {
        id: 'license',
        title: 'ライセンス',
        content: [
          '**LobeHubはLobeHub Community Licenseを採用しています。これはApache License 2.0をベースにしたもので、単純なMITやApacheではありません。** ソースコードを改変しなければ、フロントエンドとバックエンドのサービスとしての利用を含め、商用利用が認められます。派生物を開発して配布する場合は、LobeHubの商用ライセンスが必要です（連絡先：hello@lobehub.com）。また、コントリビューターは、自分のコードがクラウド版を含めて商用に使われること、提供元がライセンス条件を変更できることに同意します。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**チャット画面だけでなく、エージェント、スケジュール、共有メモリを1つの場所で使いたい方。**',
          '**macOS、Windows、Linuxでダブルクリックでインストールし、必要に応じてクラウドアカウントも使いたい方。**',
          '**Dockerに慣れたセルフホスト派で、クラウドモデルとOllamaを1つの画面で使いたい方。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**アプリの実際の使用感。** インストール、速度、安定性、デスクトップアプリは試していません。',
          '**オフライン利用。** デスクトップアプリがインターネットなしで動くか、クロスオリジンの手順なしでOllamaに接続できるかは、確認した情報源に記載がありません。',
          '**クラウドでのデータの扱い。** プライバシーポリシーによると、チャットログは既定でローカルに保存され、クラウド同期をオンにするとクラウドサーバーに同期されます。モバイルアプリではチャット内容をモデルの学習に使わないとされています。デスクトップ版とセルフホスト版には触れておらず、これらの内容は監査していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Open WebUI](/ja/local-llms/open-webui-review)',
            'プラットフォーム': 'ウェブ、デスクトップ',
            '価格 / ライセンス': '無料 / BSD 3-Clause',
            '主な違い': 'RAG内蔵のセルフホスト型画面で、通常はOllamaと組み合わせて使う',
          },
          {
            'アプリ': '[LibreChat](/ja/power-local-llm/librechat-review)',
            'プラットフォーム': 'ウェブ',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'チーム機能を備えたセルフホスト型のマルチプロバイダーチャット',
          },
          {
            'アプリ': '[Big-AGI](/ja/local-llms/big-agi-review)',
            'プラットフォーム': 'ウェブ',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'ペルソナ付きのマルチプロバイダー画面で、自分のAPIキーを使う',
          },
          {
            'アプリ': '[Cherry Studio](/ja/local-llms/cherry-studio-ai-desktop-client)',
            'プラットフォーム': 'デスクトップ',
            '価格 / ライセンス': '無料 / AGPL 3.0',
            '主な違い': 'サーバー不要の個人向けデスクトップクライアント',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリのページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LobeChatとLobeHubは同じものですか？',
            a: 'はい。LobeHubは、以前LobeChatと呼ばれていたプロジェクトの現在の名称です。リポジトリはlobehub/lobehubに移り、旧アドレスはそこへ転送されます。',
          },
          {
            q: 'LobeHubはオフラインで動きますか？',
            a: '不明です。文書化されているのはローカルのOllamaサーバーへの接続だけで、デスクトップアプリのオフライン利用は試していません。',
          },
          {
            q: 'アカウントは必要ですか？',
            a: 'LobeHub Cloudでは必要です。プライバシーポリシーは、収集するデータにメールアドレスと名前を挙げています。デスクトップアプリとセルフホストでアカウントが必要かどうかは確認していません。',
          },
          {
            q: 'セルフホスト版は無料ですか？',
            a: 'はい。ライセンス上、改変しない限り商用利用も含めて無料です。支払うのは、接続するモデル提供元の分だけです。',
          },
          {
            q: '不具合の報告や機能の要望はどこにすればよいですか？',
            a: 'READMEは、GitHubのIssuesページとDiscordコミュニティを案内しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'LobeHubは、出発点だったチャット画面の枠を超え、インストールも、契約も、自己ホストもできるエージェント基盤になりました。リリースの頻度、3つのデスクトップOS向けインストーラー、文書化されたOllama対応は確かな強みです。ハイブリッド型でクラウド中心の製品であり、オフライン利用は未検証のため、厳密にローカルだけで運用したい方は、まず自分のマシンで確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[LobeHub公式サイト](https://lobehub.com) — 製品説明、2026年12月11日確認。',
          '[LobeHub料金ページ](https://lobehub.com/pricing.md) — プラン、クレジット、ストレージ、2026年12月11日確認。',
          '[GitHubのLobeHub](https://github.com/lobehub/lobehub) — README、LICENSE、リリース（2.3.12）、リポジトリの更新状況、2026年12月26日確認。',
          '[Using Ollama in LobeHub](https://github.com/lobehub/lobehub/blob/main/docs/usage/providers/ollama.mdx) — プロバイダーの設定、2026年12月11日確認。',
          '[LobeHubプライバシーポリシー](https://lobehub.com/privacy) — 収集データと保存、最終更新は2026年3月5日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Open WebUIレビュー](/ja/local-llms/open-webui-review) — RAG内蔵のローカルモデル向けセルフホスト型画面。',
          '[LibreChatレビュー](/ja/power-local-llm/librechat-review) — 自分でホストするオープンソースのマルチモデルチャット画面。',
          '[Big-AGIレビュー](/ja/local-llms/big-agi-review) — ペルソナ付きのマルチプロバイダー対応チャット画面。',
          '[LobeChat、Big-AGI、NextChat、Page Assist、Chatboxの比較](/ja/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared) — 5つのチャットアプリの比較。',
          '[ローカルLLMチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — カテゴリー比較。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-04-24',
    theme: 'Tools & Interfaces',
    heroImage: '/images/lobechat-review-hero-pt.webp',
    title: 'Análise do LobeHub (antigo LobeChat): espaço de agentes com apps de desktop e hospedagem própria',
    seoTitle: 'Análise do LobeHub (antigo LobeChat): espaço de agentes',
    intro:
      'O [LobeHub](https://lobehub.com), antigo LobeChat, é um espaço de trabalho de IA de código aberto cujo código-fonte fica em [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub). Ele começou como uma interface de chat auto-hospedada e hoje se descreve como uma plataforma de colaboração entre agentes: você cria agentes, agrupa em equipes e os deixa trabalhar em horários programados. Esta análise cobre o que ele faz hoje, onde roda, se os modelos locais funcionam, a licença e os planos.',
    metaDescription:
      'Análise do LobeHub, o LobeChat renomeado: apps para macOS, Windows e Linux, serviço na nuvem, hospedagem com Docker, suporte ao Ollama e planos.',
    twitterDescription:
      'O que o LobeHub oferece após a mudança de nome do LobeChat: três instaladores de desktop, planos na nuvem, Docker, modelos locais via Ollama, licença e pontos sem verificação.',
    audience:
      'Pessoas que escolhem entre um espaço de IA hospedado, um app de desktop e um servidor próprio e querem saber como os modelos locais se encaixam.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LobeHub review',
    targetKeywords: ['LobeHub review', 'LobeChat', 'LobeHub vs Open WebUI', 'LobeHub license', 'LobeHub desktop app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**O LobeHub é híbrido, e não puramente local: o mesmo produto de código aberto roda como app de desktop, como serviço hospedado na nuvem e como servidor que você hospeda, e chega a modelos locais por meio de um conector como o Ollama.** O foco deixou de ser uma simples janela de chat e passou para agentes que trabalham em equipe, então quem quer apenas uma interface de chat local simples pode achá-lo maior que o necessário.',
    quickAnswerTop: {
      pt: {
        question: 'O LobeHub é um app local?',
        answer:
          'Em parte. Os instaladores de desktop e o servidor auto-hospedado rodam no seu próprio computador, mas o produto principal é um serviço na nuvem, e os modelos locais são acessados por um conector de provedor como o Ollama.',
        bullets: [
          'Existe um plano gratuito na nuvem e três planos pagos com preços apenas em dólares americanos.',
          'A licença é baseada na Apache 2.0, com uma condição de licença comercial para produtos derivados.',
          'A PromptQuorum não testou os apps na prática.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o LobeHub?', anchor: 'what-is-lobehub' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Recursos', anchor: 'key-features' },
      { label: 'Hospedagem própria', anchor: 'self-hosting' },
      { label: 'Usar modelos locais', anchor: 'local-models' },
      { label: 'Planos e preços', anchor: 'plans-and-pricing' },
      { label: 'Licença', anchor: 'license' },
      { label: 'Para quem é indicado', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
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
          {
            type: 'one-sentence',
            text: 'O LobeHub, sucessor do LobeChat, é um espaço de trabalho de código aberto para criar agentes de IA e fazê-los trabalhar juntos, disponível como app de desktop, na nuvem ou no seu próprio servidor.',
          },
          {
            type: 'plain-terms',
            text: 'Pense em um app de chat que virou uma pequena equipe de IA: você descreve um agente, ele ganha ferramentas e memória, e vários agentes podem trabalhar na mesma tarefa. Você decide se ele roda no seu computador, nos servidores do LobeHub ou nos seus.',
          },
        ],
        items: [
          'Mudança de nome: o projeto e o repositório passaram de LobeChat para LobeHub; o endereço antigo do repositório redireciona.',
          'Plataformas: instaladores de desktop para macOS, Windows e Linux (versão 2.3.12, publicada em 26 de dezembro de 2026), além do app na nuvem e da hospedagem própria.',
          'Modelos locais: o Ollama é um provedor compatível e é configurado como qualquer outro.',
          `Código: ${st.pt('lobechat')} estrelas no GitHub; o repositório foi atualizado pela última vez em 26 de dezembro de 2026.`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site oficial, no repositório do GitHub com a documentação e na política de privacidade, consultados em 11 de dezembro de 2026. Não houve uso prático nem testes de desempenho. Os dados de versão e lançamento foram conferidos novamente em 26 de dezembro de 2026.',
          },
        ],
      },
      overview: {
        id: 'what-is-lobehub',
        title: 'O que é o LobeHub?',
        content: [
          "**O LobeHub é uma plataforma de agentes de IA de código aberto, antes chamada LobeChat.** A descrição no GitHub diz “Super-Agents on Your Team”: você adiciona agentes aos chats que sua equipe já usa, e eles assumem tarefas.",
          "O LobeChat original era uma interface de chat auto-hospedada para vários provedores de modelos. A documentação atual descreve agentes com modelo próprio, skills, conectores, busca na web e memória, tarefas únicas ou agendadas e o Pages para escrever documentos longos com agentes. Esta análise trata do produto como publicado no [repositório do LobeHub](https://github.com/lobehub/lobehub); o arquivo LICENSE ainda usa o nome LobeChat.",
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O LobeHub pode ser usado de três formas: instalar um app de desktop, abrir o serviço na nuvem em um navegador ou hospedá-lo você mesmo.** Os instaladores de desktop não exigem terminal.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            'Plataforma': 'macOS',
            'Onde obter': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (.dmg para Apple silicon e para Intel)',
          },
          {
            'Plataforma': 'Windows',
            'Onde obter': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (.exe de instalação)',
          },
          {
            'Plataforma': 'Linux',
            'Onde obter': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (AppImage, .deb, .rpm e snap)',
          },
          {
            'Plataforma': 'Web (nuvem)',
            'Onde obter': '[app.lobehub.com](https://app.lobehub.com) (LobeHub Cloud, conta necessária)',
          },
          {
            'Plataforma': 'Auto-hospedado',
            'Onde obter': '[Seção de hospedagem própria do README](https://github.com/lobehub/lobehub#-self-hosting) (Docker ou implantação com um clique)',
          },
          {
            'Plataforma': 'Código-fonte',
            'Onde obter': '[lobehub/lobehub no GitHub](https://github.com/lobehub/lobehub) (LobeHub Community License)',
          },
          {
            'Plataforma': 'Site',
            'Onde obter': '[lobehub.com](https://lobehub.com)',
          },
          {
            'Plataforma': 'Política de privacidade',
            'Onde obter': '[lobehub.com/privacy](https://lobehub.com/privacy) (última atualização: 5 de março de 2026)',
          },
        ],
        note: 'Versão analisada: 2.3.12, publicada no GitHub Releases em 26 de dezembro de 2026; o próprio repositório foi atualizado em 26 de dezembro de 2026, portanto não há aviso de projeto sem manutenção. A hospedagem própria exige um terminal, como descrito abaixo.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          "**No LobeHub, o agente é a unidade de trabalho; o chat é uma forma de falar com ele.** A lista vem do README e da documentação indicada nele.",
        ],
        items: [
          "**Agentes.** Cada um tem papel de sistema, modelo, skills, conectores, busca na web, recursos e memória.",
          "**Tarefas.** Delegue trabalho, acompanhe o status, cobre nos comentários e execute uma vez ou de forma agendada.",
          "**Memória e Pages.** Memórias que você pode revisar, editar e apagar, e documentos Markdown escritos com agentes.",
          "**Marketplace.** Agentes, servidores MCP e skills da comunidade para o seu espaço.",
          "**Chat de equipe.** O README mostra agentes adicionados a mensageiros como o Discord, onde assumem pedidos.",
        ],
        note: 'O que cada modelo consegue fazer (visão, uso de ferramentas, tamanho de contexto) depende do modelo conectado, não do LobeHub.',
      },
      selfHost: {
        id: 'self-hosting',
        title: 'Hospedagem própria',
        content: [
          "**A auto-hospedagem exige Docker e terminal, ou uma plataforma de hospedagem com banco de dados e armazenamento.** O README descreve dois caminhos.",
        ],
        items: [
          "**Docker Compose (recomendado).** Crie uma pasta, rode o script (`bash <(curl -fsSL https://lobe.li/setup.sh) -l en`), depois `docker compose up -d` e abra `http://localhost:3210`. Ele sobe o LobeHub com PostgreSQL, Redis, armazenamento de arquivos, busca e o gateway de agentes, no Linux, macOS ou Windows com WSL 2.",
          "**Deploy em um clique.** Botões para Vercel, Zeabur, Sealos, RepoCloud e Alibaba Cloud; segundo o README, a Vercel precisa antes de um banco PostgreSQL, armazenamento compatível com S3 e alguns segredos.",
        ],
        note: 'Para os detalhes, o README aponta para um guia de implantação com Docker. Não executamos uma instância auto-hospedada para esta análise.',
      },
      localModels: {
        id: 'local-models',
        title: 'Usar modelos locais',
        content: [
          '**O LobeHub lista o Ollama como provedor e documenta a configuração.** Instale o [Ollama](/pt/local-llms/how-to-install-ollama), permita requisições de origem cruzada definindo a variável de ambiente `OLLAMA_ORIGINS` como `*` e reinicie o Ollama; depois disso, o LobeHub pode conversar com os modelos servidos pelo Ollama.',
          'Esse passo vem da documentação da versão para navegador. Não testamos se os apps de desktop precisam dele nem se funcionam totalmente offline.',
        ],
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Planos e preços',
        content: [
          "**O LobeHub Cloud tem um plano gratuito com créditos de teste únicos e três planos pagos.** Os preços são em dólares americanos.",
        ],
        columns: ['Plano', 'Preço', 'O que inclui'],
        rows: [
          { "Plano": "Free", "Preço": "US$ 0", "O que inclui": "Créditos de teste únicos (cerca de 50 tarefas de agente), 15 MB em arquivos" },
          { "Plano": "Plus", "Preço": "US$ 20 por mês (US$ 18 no anual)", "O que inclui": "Limites de uso por 5 horas e por semana, 2 GB em arquivos" },
          { "Plano": "Pro", "Preço": "US$ 100 por mês (US$ 90 no anual)", "O que inclui": "Plano superior com limite semanal separado para os modelos de ponta, 20 GB em arquivos" },
          { "Plano": "Max", "Preço": "US$ 200 por mês (US$ 180 no anual)", "O que inclui": "Maior plano individual, 50 GB em arquivos" },
        ],
        note: "Preços de lobehub.com/pricing.md, conferidos em 11 de dezembro de 2026. O LobeHub também cobra US$ 0,01 por tarefa de agente concluída e vende recargas. Enterprise sob consulta; confira a cobrança no app antes de comprar. No servidor próprio, os provedores de modelos conectados cobram diretamente de você. Preços em dólares; os preços no Brasil podem variar.",
      },
      license: {
        id: 'license',
        title: 'Licença',
        content: [
          '**O LobeHub usa a LobeHub Community License, baseada na Apache License 2.0 e que não é MIT nem Apache em sua forma simples.** O uso comercial é permitido, inclusive como serviço de frontend e backend sem modificar o código-fonte. Desenvolver e distribuir uma obra derivada exige uma licença comercial da LobeHub (contato: hello@lobehub.com). Os colaboradores também concordam que seu código pode ser usado comercialmente, inclusive na edição em nuvem, e que o produtor pode alterar os termos da licença.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é indicado',
        items: [
          '**Quem quer agentes, agendamentos e memória compartilhada em um só espaço**, e não apenas uma janela de chat.',
          '**Usuários que preferem instalar com um duplo clique** no macOS, Windows ou Linux e, opcionalmente, ter uma conta na nuvem.',
          '**Quem hospeda por conta própria**, está à vontade com o Docker e quer uma interface para modelos na nuvem e do Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Os apps em uso.** Instalação, velocidade, estabilidade e os apps de desktop não foram testados.',
          '**Uso offline.** As fontes que lemos não dizem se os apps de desktop funcionam sem internet nem se chegam ao Ollama sem o passo de origem cruzada.',
          '**Tratamento de dados na nuvem.** A política de privacidade diz que os registros de chat ficam armazenados localmente por padrão e são sincronizados com os servidores na nuvem se você ativar a sincronização, e que no app móvel o conteúdo do chat não é usado para treinar modelos; ela não trata das versões de desktop nem auto-hospedadas, e não auditamos nada disso.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            'App': '[Open WebUI](/pt/local-llms/open-webui-review)',
            'Plataformas': 'Web, desktop',
            'Preço / licença': 'Grátis / BSD 3-Clause',
            'Diferença principal': 'Interface auto-hospedada com RAG integrado, normalmente usada com o Ollama',
          },
          {
            'App': '[LibreChat](/pt/power-local-llm/librechat-review)',
            'Plataformas': 'Web',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Chat multiprovedor auto-hospedado com recursos de equipe',
          },
          {
            'App': '[Big-AGI](/pt/local-llms/big-agi-review)',
            'Plataformas': 'Web',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Interface multiprovedor com personas; você traz suas próprias chaves',
          },
          {
            'App': '[Cherry Studio](/pt/local-llms/cherry-studio-ai-desktop-client)',
            'Plataformas': 'Desktop',
            'Preço / licença': 'Grátis / AGPL 3.0',
            'Diferença principal': 'Cliente de desktop para um único usuário, sem servidor',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LobeChat é o mesmo que o LobeHub?',
            a: 'Sim. LobeHub é o nome atual do projeto que se chamava LobeChat; o repositório agora fica em lobehub/lobehub e o endereço anterior redireciona para ele.',
          },
          {
            q: 'O LobeHub funciona offline?',
            a: 'Não se sabe. Só a conexão com um servidor Ollama local está documentada, e o uso offline dos apps de desktop não foi testado.',
          },
          {
            q: 'Preciso de uma conta?',
            a: 'Para o LobeHub Cloud, sim. A política de privacidade lista e-mail e nome entre os dados coletados. Não verificamos se os apps de desktop e a hospedagem própria exigem conta.',
          },
          {
            q: 'A versão auto-hospedada é gratuita?',
            a: 'Sim, conforme a licença, inclusive para uso comercial sem modificação; você paga apenas os provedores de modelos que conectar.',
          },
          {
            q: 'Onde relato problemas ou peço recursos?',
            a: 'O README aponta para a página de issues do GitHub e para uma comunidade no Discord.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O LobeHub superou a interface de chat com a qual começou: hoje é um espaço de agentes que você pode instalar, assinar ou hospedar. O ritmo de lançamentos, os instaladores para três sistemas de desktop e o suporte documentado ao Ollama são pontos fortes reais. O modelo híbrido, um produto voltado à nuvem e o uso offline não testado significam que quem precisa de operação estritamente local deve verificar isso primeiro no próprio computador.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do LobeHub](https://lobehub.com) — descrição do produto, consultado em 11 de dezembro de 2026.',
          '[Preços do LobeHub](https://lobehub.com/pricing.md) — planos, créditos e armazenamento, consultados em 11 de dezembro de 2026.',
          '[LobeHub no GitHub](https://github.com/lobehub/lobehub) — README, LICENSE, versões (2.3.12) e atividade do repositório, consultados em 26 de dezembro de 2026.',
          '[Using Ollama in LobeHub](https://github.com/lobehub/lobehub/blob/main/docs/usage/providers/ollama.mdx) — configuração do provedor, consultada em 11 de dezembro de 2026.',
          '[Política de privacidade do LobeHub](https://lobehub.com/privacy) — dados coletados e armazenamento; última atualização em 5 de março de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Open WebUI](/pt/local-llms/open-webui-review) — uma interface auto-hospedada para modelos locais com RAG integrado.',
          '[Análise do LibreChat](/pt/power-local-llm/librechat-review) — uma interface de chat multimodelo de código aberto que você hospeda.',
          '[Análise do Big-AGI](/pt/local-llms/big-agi-review) — uma interface de chat multiprovedor com personas.',
          '[LobeChat, Big-AGI, NextChat, Page Assist e Chatbox comparados](/pt/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared) — cinco apps de chat lado a lado.',
          '[Assistentes de chat com LLM local comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — a comparação da categoria.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-04-24',
    theme: 'Tools & Interfaces',
    heroImage: '/images/lobechat-review-hero-ar.webp',
    title: 'مراجعة LobeHub (LobeChat سابقًا): مساحة عمل للوكلاء مع تطبيقات سطح المكتب والاستضافة الذاتية',
    seoTitle: 'مراجعة LobeHub (LobeChat سابقًا): مساحة عمل للوكلاء',
    intro:
      'يُعدّ [LobeHub](https://lobehub.com)، المعروف سابقًا باسم LobeChat، مساحة عمل مفتوحة المصدر للذكاء الاصطناعي، وشيفرته المصدرية على [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub). بدأ واجهة دردشة مستضافة ذاتيًا، ويصف نفسه اليوم بأنه منصة للتعاون بين الوكلاء: تنشئ وكلاء، وتجمعهم في فرق، وتشغّلهم وفق جدول زمني. تتناول هذه المراجعة ما يقدمه اليوم، وأين يعمل، وهل تعمل النماذج المحلية، والترخيص، والخطط.',
    metaDescription:
      'مراجعة LobeHub، النسخة المعاد تسميتها من LobeChat: تطبيقات macOS وWindows وLinux وخدمة سحابية واستضافة Docker ودعم Ollama والترخيص وأسعار الخطط.',
    twitterDescription:
      'ما يقدمه LobeHub بعد تغيير اسم LobeChat: ثلاثة مثبّتات لسطح المكتب وخطط سحابية واستضافة Docker ونماذج محلية عبر Ollama والترخيص وما لم نتحقق منه.',
    audience:
      'من يختار بين مساحة عمل ذكاء اصطناعي مستضافة وتطبيق سطح مكتب وخادم يديره بنفسه، ويريد معرفة كيف تندمج النماذج المحلية.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LobeHub review',
    targetKeywords: ['LobeHub review', 'LobeChat', 'LobeHub vs Open WebUI', 'LobeHub license', 'LobeHub desktop app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LobeHub منتج هجين وليس محليًا بالكامل: يعمل المنتج المفتوح المصدر نفسه كتطبيق لسطح المكتب وكخدمة سحابية مستضافة وكخادم تستضيفه بنفسك، ويصل إلى النماذج المحلية عبر موصّل مثل Ollama.** انتقل تركيزه من نافذة دردشة بسيطة إلى وكلاء يعملون ضمن فريق، لذا قد يجده من يريد واجهة دردشة محلية بسيطة فقط أكبر من حاجته.',
    quickAnswerTop: {
      ar: {
        question: 'هل LobeHub تطبيق محلي؟',
        answer:
          'جزئيًا. تعمل مثبّتات سطح المكتب والخادم المستضاف ذاتيًا على جهازك، لكن المنتج الرئيسي خدمة سحابية، وتُستخدم النماذج المحلية عبر موصّل مزوّد مثل Ollama.',
        bullets: [
          'توجد خطة سحابية مجانية وثلاث خطط مدفوعة، وأسعارها معلنة بالدولار الأمريكي فقط.',
          'الترخيص مبني على Apache 2.0 مع شرط ترخيص تجاري للمنتجات المشتقة.',
          'لم تختبر PromptQuorum التطبيقات عمليًا.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو LobeHub؟', anchor: 'what-is-lobehub' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'الميزات', anchor: 'key-features' },
      { label: 'الاستضافة الذاتية', anchor: 'self-hosting' },
      { label: 'استخدام النماذج المحلية', anchor: 'local-models' },
      { label: 'الخطط والأسعار', anchor: 'plans-and-pricing' },
      { label: 'الترخيص', anchor: 'license' },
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
            text: 'LobeHub، خليفة LobeChat، مساحة عمل مفتوحة المصدر لإنشاء وكلاء الذكاء الاصطناعي وتشغيلهم معًا، ومتاحة كتطبيق لسطح المكتب أو في السحابة أو على خادمك الخاص.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّله تطبيق دردشة نما حتى صار فريقًا صغيرًا من الذكاء الاصطناعي: تصف وكيلًا فيحصل على أدوات وذاكرة، ويمكن لعدة وكلاء العمل على المهمة نفسها. وأنت تقرر هل يعمل على حاسوبك أو على خوادم LobeHub أو على خوادمك.',
          },
        ],
        items: [
          'تغيير الاسم: انتقل المشروع ومستودعه من LobeChat إلى LobeHub، ويُحوَّل عنوان المستودع القديم إلى الجديد.',
          'المنصات: مثبّتات سطح المكتب لأنظمة macOS وWindows وLinux (الإصدار 2.3.12، نُشر في 26 ديسمبر 2026)، إضافة إلى التطبيق السحابي والاستضافة الذاتية.',
          'النماذج المحلية: Ollama مزوّد مدعوم ويُضبط مثل أي مزوّد آخر.',
          `الشيفرة: ${st.ar('lobechat')} نجمة على GitHub، وآخر تحديث للمستودع في 26 ديسمبر 2026.`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى الموقع الرسمي ومستودع GitHub وتوثيقه وسياسة الخصوصية، وقد روجعت في 11 ديسمبر 2026. ولم تتضمن استخدامًا عمليًا ولا اختبارات أداء. وأُعيد التحقق من تفاصيل الإصدار في 26 ديسمبر 2026.',
          },
        ],
      },
      overview: {
        id: 'what-is-lobehub',
        title: 'ما هو LobeHub؟',
        content: [
          "**LobeHub منصة مفتوحة المصدر لوكلاء الذكاء الاصطناعي، وكان اسمها سابقاً LobeChat.** يقول وصف المشروع على GitHub: \"Super-Agents on Your Team\"، أي أنك تضيف الوكلاء إلى المحادثات التي يستخدمها فريقك فيتولون المهام.",
          "كان LobeChat الأصلي واجهة محادثة ذاتية الاستضافة لكثير من مزودي النماذج. أما الوثائق الحالية فتصف وكلاء لكل منهم نموذج ومهارات وموصلات وبحث على الويب وذاكرة، ومهاماً تُنفَّذ مرة أو وفق جدول، وميزة Pages لكتابة مستندات طويلة مع الوكلاء. تتناول هذه المراجعة المنتج كما هو منشور في [مستودع LobeHub](https://github.com/lobehub/lobehub)، وما زال ملف LICENSE فيه يستخدم اسم LobeChat.",
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يمكن استخدام LobeHub بثلاث طرق: تثبيت تطبيق سطح مكتب، أو فتح الخدمة السحابية في المتصفح، أو استضافته بنفسك.** مثبّتات سطح المكتب لا تحتاج إلى طرفية.',
        ],
        columns: ['المنصة', 'مكان الحصول عليه'],
        rows: [
          {
            'المنصة': 'macOS',
            'مكان الحصول عليه': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (ملف .dmg لمعالجات Apple silicon ولمعالجات Intel)',
          },
          {
            'المنصة': 'Windows',
            'مكان الحصول عليه': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (ملف التثبيت .exe)',
          },
          {
            'المنصة': 'Linux',
            'مكان الحصول عليه': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest) (AppImage و.deb و.rpm وsnap)',
          },
          {
            'المنصة': 'الويب (السحابة)',
            'مكان الحصول عليه': '[app.lobehub.com](https://app.lobehub.com) (LobeHub Cloud، يلزم حساب)',
          },
          {
            'المنصة': 'استضافة ذاتية',
            'مكان الحصول عليه': '[قسم الاستضافة الذاتية في README](https://github.com/lobehub/lobehub#-self-hosting) (Docker أو النشر بنقرة واحدة)',
          },
          {
            'المنصة': 'الشيفرة المصدرية',
            'مكان الحصول عليه': '[lobehub/lobehub على GitHub](https://github.com/lobehub/lobehub) (LobeHub Community License)',
          },
          {
            'المنصة': 'الموقع الرسمي',
            'مكان الحصول عليه': '[lobehub.com](https://lobehub.com)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[lobehub.com/privacy](https://lobehub.com/privacy) (آخر تحديث: 5 مارس 2026)',
          },
        ],
        note: 'الإصدار الذي روجعناه: 2.3.12، نُشر على GitHub Releases في 26 ديسمبر 2026؛ وحُدّث المستودع نفسه في 26 ديسمبر 2026، لذلك لا يوجد تحذير من توقف الصيانة. تتطلب الاستضافة الذاتية طرفية كما هو موضح أدناه.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          "**الوكيل هو وحدة العمل في LobeHub، والمحادثة إحدى طرق التواصل معه.** القائمة مأخوذة من ملف README والوثائق المرتبطة به.",
        ],
        items: [
          "**الوكلاء.** لكل وكيل دور نظام ونموذج ومهارات وموصلات وبحث على الويب وموارد وذاكرة.",
          "**المهام.** فوّض العمل وتابع حالته وعلّق عليه، ونفّذه مرة واحدة أو وفق جدول.",
          "**الذاكرة وPages.** ذكريات يمكنك مراجعتها وتعديلها وحذفها، ومستندات Markdown تكتبها مع الوكلاء.",
          "**المتجر.** وكلاء وخوادم MCP ومهارات من المجتمع تضيفها إلى مساحة عملك.",
          "**محادثة الفريق.** يعرض README وكلاء مضافين إلى تطبيقات مثل Discord حيث يتولون الطلبات.",
        ],
        note: 'ما يستطيع كل نموذج فعله (الرؤية، استخدام الأدوات، طول السياق) يعتمد على النموذج الذي تربطه، لا على LobeHub.',
      },
      selfHost: {
        id: 'self-hosting',
        title: 'الاستضافة الذاتية',
        content: [
          "**تتطلب الاستضافة الذاتية Docker وطرفية، أو منصة استضافة بقاعدة بيانات وتخزين.** يصف README طريقتين.",
        ],
        items: [
          "**Docker Compose (الموصى به).** أنشئ مجلداً وشغّل سكربت الإعداد (`bash <(curl -fsSL https://lobe.li/setup.sh) -l en`) ثم `docker compose up -d` وافتح `http://localhost:3210`. يشغّل ذلك LobeHub مع PostgreSQL وRedis وتخزين الملفات والبحث وبوابة الوكلاء على Linux أو macOS أو Windows مع WSL 2.",
          "**النشر بنقرة واحدة.** أزرار لكل من Vercel وZeabur وSealos وRepoCloud وAlibaba Cloud؛ ويذكر README أن Vercel يحتاج أولاً إلى قاعدة PostgreSQL وتخزين متوافق مع S3 وبعض المفاتيح السرية.",
        ],
        note: 'للتفاصيل يشير README إلى دليل نشر Docker. لم نشغّل نسخة مستضافة ذاتيًا من أجل هذه المراجعة.',
      },
      localModels: {
        id: 'local-models',
        title: 'استخدام النماذج المحلية',
        content: [
          '**يدرج LobeHub مزوّد Ollama ويوثّق طريقة إعداده.** ثبّت [Ollama](/ar/local-llms/how-to-install-ollama)، ثم اسمح بالطلبات عبر المصادر المختلفة بضبط متغير البيئة `OLLAMA_ORIGINS` على القيمة `*` وأعد تشغيل Ollama؛ بعدها يستطيع LobeHub الدردشة مع النماذج التي يقدمها Ollama.',
          'هذه الخطوة مأخوذة من توثيق نسخة المتصفح. لم نختبر هل تحتاج إليها تطبيقات سطح المكتب، ولا هل تعمل دون اتصال بالإنترنت تمامًا.',
        ],
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'الخطط والأسعار',
        content: [
          "**تقدم LobeHub Cloud خطة مجانية برصيد تجريبي لمرة واحدة وثلاث خطط مدفوعة.** الأسعار بالدولار الأمريكي.",
        ],
        columns: ['الخطة', 'السعر', 'ما تشمله'],
        rows: [
          { "الخطة": "Free", "السعر": "$0", "ما تشمله": "رصيد تجريبي لمرة واحدة (نحو 50 مهمة وكيل)، و15 ميجابايت للملفات" },
          { "الخطة": "Plus", "السعر": "$20 شهرياً ($18 عند الدفع السنوي)", "ما تشمله": "حدود استخدام كل 5 ساعات وأسبوعياً، و2 جيجابايت للملفات" },
          { "الخطة": "Pro", "السعر": "$100 شهرياً ($90 عند الدفع السنوي)", "ما تشمله": "خطة أعلى بحد أسبوعي منفصل لأقوى النماذج، و20 جيجابايت للملفات" },
          { "الخطة": "Max", "السعر": "$200 شهرياً ($180 عند الدفع السنوي)", "ما تشمله": "أكبر خطة فردية، و50 جيجابايت للملفات" },
        ],
        note: "الأسعار من lobehub.com/pricing.md وجرى التحقق منها في 11 ديسمبر 2026. تتقاضى LobeHub أيضاً $0.01 عن كل مهمة وكيل مكتملة وتبيع رصيداً إضافياً. أسعار المؤسسات بالتواصل معها، وتحقق من الفوترة داخل التطبيق قبل الشراء. في الاستضافة الذاتية يحاسبك مزودو النماذج الذين تربطهم مباشرة.",
      },
      license: {
        id: 'license',
        title: 'الترخيص',
        content: [
          '**يستخدم LobeHub ترخيص LobeHub Community License المبني على Apache License 2.0، وهو ليس MIT ولا Apache بصيغته البسيطة.** الاستخدام التجاري مسموح، بما في ذلك كخدمة واجهة أمامية وخلفية دون تعديل الشيفرة المصدرية. أما تطوير عمل مشتق وتوزيعه فيتطلب ترخيصًا تجاريًا من LobeHub (للتواصل: hello@lobehub.com). كما يوافق المساهمون على أن تُستخدم شيفرتهم تجاريًا، بما في ذلك في النسخة السحابية، وعلى أن للجهة المنتجة تعديل شروط الترخيص.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريد وكلاء وجداول زمنية وذاكرة مشتركة في مساحة واحدة**، لا نافذة دردشة فقط.',
          '**المستخدمون الذين يفضلون التثبيت بنقرتين** على macOS أو Windows أو Linux، مع حساب سحابي اختياري.',
          '**من يستضيف بنفسه** ويرتاح للتعامل مع Docker ويريد واجهة واحدة للنماذج السحابية ونماذج Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**التطبيقات أثناء الاستخدام.** لم نختبر التثبيت ولا السرعة ولا الاستقرار ولا تطبيقات سطح المكتب.',
          '**الاستخدام دون اتصال.** لا تذكر المصادر التي قرأناها هل تعمل تطبيقات سطح المكتب دون إنترنت، ولا هل تصل إلى Ollama دون خطوة المصادر المختلفة.',
          '**معالجة البيانات في السحابة.** تقول سياسة الخصوصية إن سجلات الدردشة تُخزَّن محليًا افتراضيًا وتُزامَن مع الخوادم السحابية إذا فعّلت المزامنة السحابية، وإن محتوى الدردشة في تطبيق الجوال لا يُستخدم في تدريب النماذج؛ ولا تتناول نسختي سطح المكتب والاستضافة الذاتية، ولم ندقق أيًّا من ذلك.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[Open WebUI](/ar/local-llms/open-webui-review)',
            'المنصات': 'ويب، سطح المكتب',
            'السعر / الترخيص': 'مجاني / BSD 3-Clause',
            'الفرق الرئيسي': 'واجهة مستضافة ذاتيًا مع RAG مدمج، وتُشغَّل عادة مع Ollama',
          },
          {
            'التطبيق': '[LibreChat](/ar/power-local-llm/librechat-review)',
            'المنصات': 'ويب',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'دردشة متعددة المزوّدين مستضافة ذاتيًا مع ميزات للفرق',
          },
          {
            'التطبيق': '[Big-AGI](/ar/local-llms/big-agi-review)',
            'المنصات': 'ويب',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'واجهة متعددة المزوّدين مع شخصيات؛ تستخدم مفاتيحك الخاصة',
          },
          {
            'التطبيق': '[Cherry Studio](/ar/local-llms/cherry-studio-ai-desktop-client)',
            'المنصات': 'سطح المكتب',
            'السعر / الترخيص': 'مجاني / AGPL 3.0',
            'الفرق الرئيسي': 'عميل سطح مكتب لمستخدم واحد دون خادم',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل LobeChat هو نفسه LobeHub؟',
            a: 'نعم. LobeHub هو الاسم الحالي للمشروع الذي كان يُسمى LobeChat؛ ويقع المستودع الآن على lobehub/lobehub، ويُحوَّل العنوان القديم إليه.',
          },
          {
            q: 'هل يعمل LobeHub دون اتصال بالإنترنت؟',
            a: 'غير معروف. الموثّق فقط هو الاتصال بخادم Ollama محلي، ولم نختبر استخدام تطبيقات سطح المكتب دون اتصال.',
          },
          {
            q: 'هل أحتاج إلى حساب؟',
            a: 'مع LobeHub Cloud نعم. تدرج سياسة الخصوصية عنوان البريد الإلكتروني والاسم ضمن البيانات التي تجمعها. ولم نتحقق هل تتطلب تطبيقات سطح المكتب والاستضافة الذاتية حسابًا.',
          },
          {
            q: 'هل النسخة المستضافة ذاتيًا مجانية؟',
            a: 'نعم بموجب الترخيص، بما في ذلك الاستخدام التجاري دون تعديل؛ وتدفع فقط لمزوّدي النماذج الذين تربطهم.',
          },
          {
            q: 'أين أبلّغ عن المشكلات أو أطلب ميزات؟',
            a: 'يشير README إلى صفحة المشكلات على GitHub وإلى مجتمع على Discord.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'تجاوز LobeHub واجهة الدردشة التي بدأ بها: فهو اليوم مساحة عمل للوكلاء يمكنك تثبيتها أو الاشتراك فيها أو استضافتها. ويُعدّ إيقاع الإصدارات ومثبّتات أنظمة سطح المكتب الثلاثة ودعم Ollama الموثّق نقاط قوة حقيقية. غير أن النموذج الهجين ومنتجًا متمحورًا حول السحابة واستخدامًا دون اتصال لم يُختبر، يعنيان أن من يحتاج إلى تشغيل محلي صارم عليه التحقق من ذلك أولًا على جهازه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع LobeHub](https://lobehub.com) — وصف المنتج، روجع في 11 ديسمبر 2026.',
          '[أسعار LobeHub](https://lobehub.com/pricing.md) — الخطط والأرصدة والتخزين، روجعت في 11 ديسمبر 2026.',
          '[LobeHub على GitHub](https://github.com/lobehub/lobehub) — README وLICENSE والإصدارات (2.3.12) ونشاط المستودع، روجعت في 26 ديسمبر 2026.',
          '[Using Ollama in LobeHub](https://github.com/lobehub/lobehub/blob/main/docs/usage/providers/ollama.mdx) — إعداد المزوّد، روجع في 11 ديسمبر 2026.',
          '[سياسة خصوصية LobeHub](https://lobehub.com/privacy) — البيانات المجمّعة والتخزين؛ آخر تحديث في 5 مارس 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Open WebUI](/ar/local-llms/open-webui-review) — واجهة مستضافة ذاتيًا للنماذج المحلية مع RAG مدمج.',
          '[مراجعة LibreChat](/ar/power-local-llm/librechat-review) — واجهة دردشة مفتوحة المصدر متعددة النماذج تستضيفها بنفسك.',
          '[مراجعة Big-AGI](/ar/local-llms/big-agi-review) — واجهة دردشة متعددة المزوّدين مع شخصيات.',
          '[مقارنة LobeChat وBig-AGI وNextChat وPage Assist وChatbox](/ar/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared) — خمسة تطبيقات دردشة جنبًا إلى جنب.',
          '[مقارنة مساعدي الدردشة بنماذج LLM محلية](/ar/power-local-llm/local-llm-chat-assistants-compared) — مقارنة الفئة.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-04-24',
    theme: 'Tools & Interfaces',
    heroImage: '/images/lobechat-review-hero-zh.webp',
    title: 'LobeHub 评测（原 LobeChat）：支持桌面应用和自托管的智能体工作区',
    seoTitle: 'LobeHub 评测（原 LobeChat）：智能体工作区',
    intro:
      '[LobeHub](https://lobehub.com)原名 LobeChat，是一个开源的 AI 工作区，源代码位于 [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub)。它最初是自托管的聊天界面，如今自称智能体协作平台：你可以创建智能体、把它们组成团队，并让它们按计划运行。本评测介绍它目前的功能、运行方式、本地模型的用法、许可证和套餐。',
    metaDescription:
      '改名后的 LobeHub（原 LobeChat）评测：覆盖 macOS、Windows、Linux 三端应用、云服务、Docker 自托管、Ollama 本地模型、许可证条款和各档套餐价格。',
    twitterDescription:
      'LobeChat 更名为 LobeHub 之后有什么：三个桌面安装包、云端套餐、Docker 托管、通过 Ollama 使用本地模型、许可证，以及未能核实的内容。',
    audience:
      '正在托管式 AI 工作区、桌面应用和自托管服务器之间做选择，并想了解本地模型如何接入的读者。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LobeHub review',
    targetKeywords: ['LobeHub review', 'LobeChat', 'LobeHub vs Open WebUI', 'LobeHub license', 'LobeHub desktop app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LobeHub 是混合型而非纯本地：同一款开源产品可以作为桌面应用、托管云服务和自建服务器运行，通过 Ollama 等连接器使用本地模型。** 它的重心已从简单的聊天窗口转向以团队方式工作的智能体，因此只想要简单本地聊天界面的用户可能会觉得它过于庞大。',
    quickAnswerTop: {
      zh: {
        question: 'LobeHub 是本地应用吗？',
        answer:
          '只是一部分。桌面安装包和自托管服务器运行在你自己的设备上，但主要产品是云服务，本地模型则通过 Ollama 等提供商连接来使用。',
        bullets: [
          '有免费的云端套餐，另有三个付费套餐，价格仅以美元标示。',
          '许可证基于 Apache 2.0，衍生产品需满足商业许可证条件。',
          'PromptQuorum 没有实际试用这些应用。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速解答', anchor: 'quick-answer' },
      { label: 'LobeHub 是什么？', anchor: 'what-is-lobehub' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '功能', anchor: 'key-features' },
      { label: '自托管', anchor: 'self-hosting' },
      { label: '使用本地模型', anchor: 'local-models' },
      { label: '套餐与价格', anchor: 'plans-and-pricing' },
      { label: '许可证', anchor: 'license' },
      { label: '适合哪些人使用', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '延伸阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LobeHub 是 LobeChat 的后继者，是一个用于创建 AI 智能体并让它们协同工作的开源工作区，可作为桌面应用、云服务或在你自己的服务器上使用。',
          },
          {
            type: 'plain-terms',
            text: '可以把它看作一个长成了小型 AI 团队的聊天应用：你描述一个智能体，它就获得工具和记忆，多个智能体还能处理同一项任务。它运行在你的电脑、LobeHub 的服务器还是你自己的服务器上，由你决定。',
          },
        ],
        items: [
          '更名：项目及其仓库已从 LobeChat 改名为 LobeHub，旧仓库地址会自动跳转。',
          '平台：提供 macOS、Windows 和 Linux 桌面安装包（版本 2.3.12，2026年12月26日发布），另有云端应用和自托管。',
          '本地模型：Ollama 是受支持的提供商，设置方式与其他提供商相同。',
          `代码：GitHub 星标 ${st.zh('lobechat')}，仓库最近更新于2026年12月26日。`,
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于官方网站、GitHub 仓库及其文档和隐私政策，核查日期为2026年12月11日。未进行实际使用或基准测试。版本与发布信息已于2026年12月26日重新核查。',
          },
        ],
      },
      overview: {
        id: 'what-is-lobehub',
        title: 'LobeHub 是什么？',
        content: [
          "**LobeHub 是一个开源的 AI 智能体平台，原名 LobeChat。** GitHub 简介写着“Super-Agents on Your Team”：把智能体加入团队已经在用的聊天工具，让它们承接任务。",
          "最初的 LobeChat 是支持多家模型服务商的自托管聊天界面。现在的文档介绍了拥有各自模型、技能、连接器、网页搜索和记忆的智能体，可单次或按计划运行的任务，以及与智能体一起撰写长文档的 Pages。本评测针对 [LobeHub 仓库](https://github.com/lobehub/lobehub)中发布的产品；仓库里的 LICENSE 文件仍使用 LobeChat 这个名称。",
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**LobeHub 有三种使用方式：安装桌面应用、在浏览器中打开云服务，或自行托管。** 桌面安装包不需要终端。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': 'macOS',
            '获取方式': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest)（Apple 芯片版和 Intel 版 .dmg）',
          },
          {
            '平台': 'Windows',
            '获取方式': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest)（安装程序 .exe）',
          },
          {
            '平台': 'Linux',
            '获取方式': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest)（AppImage、.deb、.rpm 和 snap）',
          },
          {
            '平台': '网页（云端）',
            '获取方式': '[app.lobehub.com](https://app.lobehub.com)（LobeHub Cloud，需要账号）',
          },
          {
            '平台': '自托管',
            '获取方式': '[README 中的自托管部分](https://github.com/lobehub/lobehub#-self-hosting)（Docker 或一键部署）',
          },
          {
            '平台': '源代码',
            '获取方式': '[GitHub 上的 lobehub/lobehub](https://github.com/lobehub/lobehub)（LobeHub Community License）',
          },
          {
            '平台': '官方网站',
            '获取方式': '[lobehub.com](https://lobehub.com)',
          },
          {
            '平台': '隐私政策',
            '获取方式': '[lobehub.com/privacy](https://lobehub.com/privacy)（最后更新：2026年3月5日）',
          },
        ],
        note: '评测版本：2.3.12，于2026年12月26日发布在 GitHub Releases；仓库本身在2026年12月26日有更新，因此没有停止维护的警告。自托管需要终端，详见下文。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: [
          "**在 LobeHub 中，智能体是工作单位，聊天只是与它交流的方式之一。** 以下内容来自 README 及其链接的文档。",
        ],
        items: [
          "**智能体。** 每个智能体有系统角色、模型、技能、连接器、网页搜索、资源和记忆。",
          "**任务。** 分派工作、跟踪状态、在评论中跟进，可单次或按计划执行。",
          "**记忆与 Pages。** 记忆可以查看、编辑和删除；还可与智能体一起撰写 Markdown 文档。",
          "**市场。** 可添加社区提供的智能体、MCP 服务器和技能。",
          "**团队聊天。** README 展示了把智能体加入 Discord 等聊天工具并让它接手需求的用法。",
        ],
        note: '各模型能做什么（视觉、工具调用、上下文长度）取决于你连接的模型，而不是 LobeHub。',
      },
      selfHost: {
        id: 'self-hosting',
        title: '自托管',
        content: [
          "**自托管需要 Docker 和终端，或者带数据库与存储的托管平台。** README 介绍了两种方式。",
        ],
        items: [
          "**Docker Compose（推荐）。** 新建文件夹，运行安装脚本（`bash <(curl -fsSL https://lobe.li/setup.sh) -l en`），再执行 `docker compose up -d`，打开 `http://localhost:3210`。它会同时启动 LobeHub、PostgreSQL、Redis、文件存储、搜索和智能体网关，支持 Linux、macOS 或装有 WSL 2 的 Windows。",
          "**一键部署。** 提供 Vercel、Zeabur、Sealos、RepoCloud 和阿里云按钮；README 说明 Vercel 需要先准备 PostgreSQL 数据库、兼容 S3 的存储和若干密钥。",
        ],
        note: '详细步骤请参阅 README 中链接的 Docker 部署指南。本评测没有运行自托管实例。',
      },
      localModels: {
        id: 'local-models',
        title: '使用本地模型',
        content: [
          '**LobeHub 把 Ollama 列为提供商，并提供了设置文档。** 安装 [Ollama](/zh/local-llms/how-to-install-ollama)，将环境变量 `OLLAMA_ORIGINS` 设为 `*` 以允许跨域请求，再重启 Ollama，LobeHub 就能与 Ollama 提供的模型对话。',
          '这一步来自浏览器版的文档。桌面应用是否需要它，以及能否完全离线运行，我们没有测试。',
        ],
      },
      pricing: {
        id: 'plans-and-pricing',
        title: '套餐与价格',
        content: [
          "**LobeHub Cloud 有一个附带一次性试用额度的免费方案和三个付费方案。** 价格以美元标示。",
        ],
        columns: ['套餐', '价格', '包含内容'],
        rows: [
          { "套餐": "Free", "价格": "$0", "包含内容": "一次性试用额度（约 50 个智能体任务），15 MB 文件空间" },
          { "套餐": "Plus", "价格": "每月 $20（年付每月 $18）", "包含内容": "5 小时与每周用量上限，2 GB 文件空间" },
          { "套餐": "Pro", "价格": "每月 $100（年付每月 $90）", "包含内容": "更高档方案，顶级模型另有每周额度，20 GB 文件空间" },
          { "套餐": "Max", "价格": "每月 $200（年付每月 $180）", "包含内容": "最大的个人方案，50 GB 文件空间" },
        ],
        note: "价格来自 lobehub.com/pricing.md，核对日期为2026年12月11日。此外每完成一个智能体任务收取 $0.01，并可购买充值额度。企业版需联系销售；购买前请在应用内核对账单。自托管时，由你接入的模型服务商直接向你收费。",
      },
      license: {
        id: 'license',
        title: '许可证',
        content: [
          '**LobeHub 使用 LobeHub Community License，它基于 Apache License 2.0，并不是单纯的 MIT 或 Apache。** 允许商业使用，包括在不修改源代码的情况下作为前端和后端服务使用。开发并分发衍生作品需要向 LobeHub 获取商业许可证（联系邮箱：hello@lobehub.com）。贡献者还需同意其代码可用于商业用途（包括云版本），并同意发布方可以变更许可条款。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人使用',
        items: [
          '**希望在一个工作区里使用智能体、定时任务和共享记忆的人**，而不只是一个聊天窗口。',
          '**希望在 macOS、Windows 或 Linux 上双击安装，并可选配云账号的用户。**',
          '**熟悉 Docker 的自托管用户**，希望用一个界面同时使用云端模型和 Ollama 模型。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**应用的实际表现。** 安装、速度、稳定性和桌面应用均未测试。',
          '**离线使用。** 我们阅读的来源没有说明桌面应用能否在没有网络时运行，也没有说明能否跳过跨域步骤直接连接 Ollama。',
          '**云端数据处理。** 隐私政策称，聊天记录默认保存在本地，开启云同步后会同步到云服务器；移动应用不会将聊天内容用于模型训练。政策没有涉及桌面版和自托管版，我们也没有审核其中任何一项。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Open WebUI](/zh/local-llms/open-webui-review)',
            '平台': '网页、桌面',
            '价格 / 许可证': '免费 / BSD 3-Clause',
            '主要区别': '内置 RAG 的自托管界面，通常搭配 Ollama 使用',
          },
          {
            '应用': '[LibreChat](/zh/power-local-llm/librechat-review)',
            '平台': '网页',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '带团队功能的自托管多提供商聊天',
          },
          {
            '应用': '[Big-AGI](/zh/local-llms/big-agi-review)',
            '平台': '网页',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '带角色设定的多提供商界面，需自备密钥',
          },
          {
            '应用': '[Cherry Studio](/zh/local-llms/cherry-studio-ai-desktop-client)',
            '平台': '桌面',
            '价格 / 许可证': '免费 / AGPL 3.0',
            '主要区别': '无需服务器的单用户桌面客户端',
          },
        ],
        note: '竞品信息经常变化，请在各应用自己的页面上确认当前的价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LobeChat 和 LobeHub 是同一个东西吗？',
            a: '是的。LobeHub 是原名 LobeChat 的项目的现用名称；仓库现位于 lobehub/lobehub，旧地址会跳转到新地址。',
          },
          {
            q: 'LobeHub 可以离线运行吗？',
            a: '不清楚。文档中只记载了连接本地 Ollama 服务器的方式，桌面应用的离线使用没有经过测试。',
          },
          {
            q: '我需要账号吗？',
            a: '使用 LobeHub Cloud 需要。隐私政策把电子邮箱和姓名列为其收集的数据。桌面应用和自托管是否需要账号，我们没有核实。',
          },
          {
            q: '自托管版本免费吗？',
            a: '是的，按许可证规定，未经修改的商业使用也免费；你只需要向所连接的模型提供商付费。',
          },
          {
            q: '在哪里反馈问题或提出功能需求？',
            a: 'README 指向 GitHub 的 Issues 页面和一个 Discord 社区。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'LobeHub 已经超越了它最初的聊天界面：如今它是一个可以安装、订阅或自行托管的智能体工作区。发布节奏、覆盖三大桌面系统的安装包，以及有文档记载的 Ollama 支持，都是实实在在的优势。混合模式、以云为中心的产品形态，以及未经测试的离线使用，意味着需要严格本地运行的读者应先在自己的设备上验证。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[LobeHub 官方网站](https://lobehub.com) — 产品介绍，核查于2026年12月11日。',
          '[LobeHub 价格页](https://lobehub.com/pricing.md) — 套餐、积分和存储，核查于2026年12月11日。',
          '[GitHub 上的 LobeHub](https://github.com/lobehub/lobehub) — README、LICENSE、发布版本（2.3.12）和仓库活动，核查于2026年12月26日。',
          '[Using Ollama in LobeHub](https://github.com/lobehub/lobehub/blob/main/docs/usage/providers/ollama.mdx) — 提供商设置，核查于2026年12月11日。',
          '[LobeHub 隐私政策](https://lobehub.com/privacy) — 收集的数据和存储方式，最后更新于2026年3月5日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Open WebUI 评测](/zh/local-llms/open-webui-review) — 面向本地模型、内置 RAG 的自托管界面。',
          '[LibreChat 评测](/zh/power-local-llm/librechat-review) — 可自行托管的开源多模型聊天界面。',
          '[Big-AGI 评测](/zh/local-llms/big-agi-review) — 带角色设定的多提供商聊天界面。',
          '[LobeChat、Big-AGI、NextChat、Page Assist 与 Chatbox 对比](/zh/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared) — 五款聊天应用并排比较。',
          '[本地 LLM 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 该类别的对比文章。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-04-24',
    theme: 'Tools & Interfaces',
    heroImage: '/images/lobechat-review-hero-ko.webp',
    title: 'LobeHub 리뷰(구 LobeChat): 데스크톱 앱과 셀프 호스팅을 지원하는 에이전트 워크스페이스',
    seoTitle: 'LobeHub 리뷰(구 LobeChat): 에이전트 워크스페이스',
    intro:
      '[LobeHub](https://lobehub.com)는 구 LobeChat으로, 소스 코드를 [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub)에 공개한 오픈 소스 AI 워크스페이스입니다. 처음에는 셀프 호스팅 채팅 인터페이스였으나 지금은 에이전트 협업 플랫폼을 표방합니다. 에이전트를 만들고, 팀으로 묶고, 일정에 따라 실행할 수 있습니다. 이 리뷰에서는 현재 기능, 실행 환경, 로컬 모델 사용법, 라이선스, 요금제를 다룹니다.',
    metaDescription:
      '이름이 바뀐 LobeHub(구 LobeChat)를 소개합니다. 세 가지 데스크톱 OS용 앱, 클라우드, Docker 셀프 호스팅, Ollama 지원, 라이선스와 요금제를 정리했습니다.',
    twitterDescription:
      'LobeChat에서 LobeHub로 이름이 바뀐 뒤 달라진 점: 설치 프로그램 세 종, 클라우드 요금제, Docker 운영, Ollama 로컬 모델, 라이선스, 확인하지 못한 사항.',
    audience:
      '호스팅형 AI 워크스페이스, 데스크톱 앱, 직접 운영하는 서버 중에서 고민하며 로컬 모델이 어떻게 연결되는지 알고 싶은 분.',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LobeHub review',
    targetKeywords: ['LobeHub review', 'LobeChat', 'LobeHub vs Open WebUI', 'LobeHub license', 'LobeHub desktop app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LobeHub는 순수한 로컬 앱이 아니라 하이브리드입니다. 같은 오픈 소스 제품이 데스크톱 앱, 호스팅형 클라우드 서비스, 직접 운영하는 서버로 실행되며, 로컬 모델은 Ollama 같은 커넥터를 통해 사용합니다.** 초점이 단순한 채팅 창에서 팀으로 일하는 에이전트로 옮겨졌기 때문에, 간단한 로컬 채팅 인터페이스만 원하는 분께는 필요 이상으로 클 수 있습니다.',
    quickAnswerTop: {
      ko: {
        question: 'LobeHub는 로컬 앱입니까?',
        answer:
          '일부만 그렇습니다. 데스크톱 설치 프로그램과 셀프 호스팅 서버는 사용자의 컴퓨터에서 실행되지만 주력 제품은 클라우드 서비스이며, 로컬 모델은 Ollama 같은 제공자 연결로 사용합니다.',
        bullets: [
          '무료 클라우드 요금제가 있고 유료 요금제는 세 가지이며, 가격은 미국 달러로만 표시됩니다.',
          '라이선스는 Apache 2.0 기반이며, 파생 제품에는 상용 라이선스 조건이 있습니다.',
          'PromptQuorum은 앱을 직접 사용해 보지 않았습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'LobeHub란 무엇인가?', anchor: 'what-is-lobehub' },
      { label: '어디서 받나요?', anchor: 'get-it' },
      { label: '기능', anchor: 'key-features' },
      { label: '셀프 호스팅', anchor: 'self-hosting' },
      { label: '로컬 모델 사용하기', anchor: 'local-models' },
      { label: '요금제와 가격', anchor: 'plans-and-pricing' },
      { label: '라이선스', anchor: 'license' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LobeChat의 후속인 LobeHub는 AI 에이전트를 만들어 함께 실행하는 오픈 소스 워크스페이스로, 데스크톱 앱, 클라우드, 직접 운영하는 서버에서 사용할 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '채팅 앱이 작은 AI 팀으로 성장한 것이라고 생각하면 됩니다. 에이전트를 설명하면 도구와 메모리가 주어지고, 여러 에이전트가 같은 작업을 함께 처리할 수 있습니다. 내 컴퓨터, LobeHub 서버, 내 서버 중 어디에서 실행할지는 직접 정합니다.',
          },
        ],
        items: [
          '이름 변경: 프로젝트와 저장소가 LobeChat에서 LobeHub로 바뀌었으며, 이전 저장소 주소는 새 주소로 연결됩니다.',
          '플랫폼: macOS, Windows, Linux용 데스크톱 설치 프로그램(버전 2.3.12, 2026년 12월 26일 공개)과 클라우드 앱, 셀프 호스팅이 있습니다.',
          '로컬 모델: Ollama는 지원되는 제공자이며 다른 제공자와 같은 방식으로 설정합니다.',
          `코드: GitHub 스타 ${st.ko('lobechat')}개, 저장소는 2026년 12월 26일에 마지막으로 업데이트되었습니다.`,
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 공식 웹사이트, GitHub 저장소와 문서, 개인정보 처리방침을 2026년 12월 11일에 확인한 내용을 바탕으로 합니다. 직접 사용이나 벤치마크는 하지 않았습니다. 버전 및 릴리스 정보는 2026년 12월 26일에 다시 확인했습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-lobehub',
        title: 'LobeHub란 무엇인가?',
        content: [
          "**LobeHub는 오픈 소스 AI 에이전트 플랫폼이며, 이전 이름은 LobeChat입니다.** GitHub 설명은 \"Super-Agents on Your Team\"으로, 팀이 이미 쓰는 채팅에 에이전트를 추가해 작업을 맡긴다는 개념입니다.",
          "원래 LobeChat은 여러 모델 제공업체를 지원하는 셀프 호스팅 채팅 화면이었습니다. 현재 문서는 각자 모델, 스킬, 커넥터, 웹 검색, 메모리를 가진 에이전트, 한 번 또는 일정에 따라 실행하는 작업, 에이전트와 긴 문서를 쓰는 Pages를 설명합니다. 이 리뷰는 [LobeHub 저장소](https://github.com/lobehub/lobehub)에 공개된 제품을 다루며, 저장소의 LICENSE 파일은 여전히 LobeChat이라는 이름을 씁니다.",
        ],
      },
      getIt: {
        id: 'get-it',
        title: '어디서 받나요?',
        content: [
          '**LobeHub는 세 가지 방식으로 사용할 수 있습니다. 데스크톱 앱을 설치하거나, 브라우저에서 클라우드 서비스를 열거나, 직접 호스팅합니다.** 데스크톱 설치 프로그램에는 터미널이 필요 없습니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': 'macOS',
            '받는 곳': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest)(Apple silicon용과 Intel용 .dmg)',
          },
          {
            '플랫폼': 'Windows',
            '받는 곳': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest)(설치용 .exe)',
          },
          {
            '플랫폼': 'Linux',
            '받는 곳': '[GitHub Releases](https://github.com/lobehub/lobehub/releases/latest)(AppImage, .deb, .rpm, snap)',
          },
          {
            '플랫폼': '웹(클라우드)',
            '받는 곳': '[app.lobehub.com](https://app.lobehub.com)(LobeHub Cloud, 계정 필요)',
          },
          {
            '플랫폼': '셀프 호스팅',
            '받는 곳': '[README의 셀프 호스팅 항목](https://github.com/lobehub/lobehub#-self-hosting)(Docker 또는 원클릭 배포)',
          },
          {
            '플랫폼': '소스 코드',
            '받는 곳': '[GitHub의 lobehub/lobehub](https://github.com/lobehub/lobehub)(LobeHub Community License)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[lobehub.com](https://lobehub.com)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 곳': '[lobehub.com/privacy](https://lobehub.com/privacy)(최종 업데이트: 2026년 3월 5일)',
          },
        ],
        note: '확인한 버전: 2.3.12(2026년 12월 26일 GitHub Releases에 공개). 저장소 자체는 2026년 12월 26일에 업데이트되어 유지보수 중단 경고는 없습니다. 셀프 호스팅에는 아래 설명처럼 터미널이 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: [
          "**LobeHub에서 작업의 단위는 에이전트이며, 채팅은 에이전트와 대화하는 방법 중 하나입니다.** 아래 목록은 README와 연결된 문서를 바탕으로 합니다.",
        ],
        items: [
          "**에이전트.** 각각 시스템 역할, 모델, 스킬, 커넥터, 웹 검색, 자료, 메모리를 가집니다.",
          "**작업.** 일을 맡기고 상태를 추적하며 댓글로 후속 지시를 하고, 한 번 또는 일정에 따라 실행합니다.",
          "**메모리와 Pages.** 확인·수정·삭제할 수 있는 기억과, 에이전트와 함께 쓰는 Markdown 문서입니다.",
          "**마켓플레이스.** 커뮤니티의 에이전트, MCP 서버, 스킬을 작업 공간에 추가합니다.",
          "**팀 채팅.** README는 Discord 같은 메신저에 에이전트를 추가해 요청을 처리하는 모습을 보여 줍니다.",
        ],
        note: '각 모델이 할 수 있는 일(비전, 도구 사용, 컨텍스트 길이)은 LobeHub가 아니라 연결한 모델에 따라 달라집니다.',
      },
      selfHost: {
        id: 'self-hosting',
        title: '셀프 호스팅',
        content: [
          "**셀프 호스팅에는 Docker와 터미널, 또는 데이터베이스와 저장소를 갖춘 호스팅 플랫폼이 필요합니다.** README는 두 가지 방법을 설명합니다.",
        ],
        items: [
          "**Docker Compose(권장).** 폴더를 만들고 설치 스크립트(`bash <(curl -fsSL https://lobe.li/setup.sh) -l en`)를 실행한 뒤 `docker compose up -d` 후 `http://localhost:3210`을 엽니다. PostgreSQL, Redis, 파일 저장소, 검색, 에이전트 게이트웨이가 함께 실행되며 Linux, macOS, WSL 2를 사용하는 Windows에서 동작합니다.",
          "**원클릭 배포.** Vercel, Zeabur, Sealos, RepoCloud, Alibaba Cloud 버튼이 있습니다. README에 따르면 Vercel은 먼저 PostgreSQL 데이터베이스, S3 호환 저장소, 몇 가지 시크릿이 필요합니다.",
        ],
        note: '자세한 내용은 README에 링크된 Docker 배포 가이드를 참고하십시오. 이 리뷰를 위해 셀프 호스팅 인스턴스를 실행하지는 않았습니다.',
      },
      localModels: {
        id: 'local-models',
        title: '로컬 모델 사용하기',
        content: [
          '**LobeHub는 Ollama를 제공자로 제시하고 설정 방법을 문서로 제공합니다.** [Ollama](/ko/local-llms/how-to-install-ollama)를 설치하고 환경 변수 `OLLAMA_ORIGINS`를 `*`로 설정해 교차 출처 요청을 허용한 뒤 Ollama를 다시 시작하면, LobeHub에서 Ollama가 제공하는 모델과 채팅할 수 있습니다.',
          '이 단계는 브라우저 버전 문서에 근거합니다. 데스크톱 앱에서도 필요한지, 완전히 오프라인으로 동작하는지는 테스트하지 않았습니다.',
        ],
      },
      pricing: {
        id: 'plans-and-pricing',
        title: '요금제와 가격',
        content: [
          "**LobeHub Cloud에는 일회성 체험 크레딧이 있는 무료 요금제와 유료 요금제 세 가지가 있습니다.** 가격은 미국 달러 기준입니다.",
        ],
        columns: ['요금제', '가격', '포함 내용'],
        rows: [
          { "요금제": "Free", "가격": "$0", "포함 내용": "일회성 체험 크레딧(에이전트 작업 약 50건), 파일 15MB" },
          { "요금제": "Plus", "가격": "월 $20(연간 결제 시 $18)", "포함 내용": "5시간 및 주간 사용 한도, 파일 2GB" },
          { "요금제": "Pro", "가격": "월 $100(연간 결제 시 $90)", "포함 내용": "최상위 모델용 주간 한도가 따로 있는 상위 요금제, 파일 20GB" },
          { "요금제": "Max", "가격": "월 $200(연간 결제 시 $180)", "포함 내용": "가장 큰 개인 요금제, 파일 50GB" },
        ],
        note: "가격은 lobehub.com/pricing.md 기준이며 2026년 12월 11일에 확인했습니다. 이 밖에 완료된 에이전트 작업당 $0.01가 부과되고 추가 충전도 판매합니다. Enterprise는 문의가 필요하며, 구매 전에 앱 내 결제 정보를 확인하세요. 셀프 호스팅에서는 연결한 모델 제공업체가 직접 요금을 청구합니다. 가격은 미국 달러 기준이며 한국에서의 가격은 다를 수 있습니다.",
      },
      license: {
        id: 'license',
        title: '라이선스',
        content: [
          '**LobeHub는 Apache License 2.0을 기반으로 한 LobeHub Community License를 사용하며, 단순한 MIT나 Apache가 아닙니다.** 소스 코드를 수정하지 않는다면 프런트엔드와 백엔드 서비스로 쓰는 것을 포함해 상업적 사용이 허용됩니다. 파생물을 개발해 배포하려면 LobeHub의 상용 라이선스가 필요합니다(문의: hello@lobehub.com). 또한 기여자는 자신의 코드가 클라우드 버전을 포함해 상업적으로 사용될 수 있으며, 제작자가 라이선스 조건을 변경할 수 있다는 점에 동의합니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**채팅 창만이 아니라 에이전트, 일정, 공유 메모리를 한곳에서 쓰고 싶은 분.**',
          '**macOS, Windows, Linux에서 더블클릭으로 설치하고, 필요하면 클라우드 계정도 쓰고 싶은 분.**',
          '**Docker에 익숙한 셀프 호스팅 사용자로, 클라우드 모델과 Ollama 모델을 하나의 화면에서 쓰고 싶은 분.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**앱의 실제 사용감.** 설치, 속도, 안정성, 데스크톱 앱은 테스트하지 않았습니다.',
          '**오프라인 사용.** 데스크톱 앱이 인터넷 없이 동작하는지, 교차 출처 설정 없이 Ollama에 연결되는지는 확인한 출처에 나와 있지 않습니다.',
          '**클라우드 데이터 처리.** 개인정보 처리방침에 따르면 채팅 로그는 기본적으로 로컬에 저장되고, 클라우드 동기화를 켜면 클라우드 서버로 동기화됩니다. 모바일 앱에서는 채팅 내용을 모델 학습에 사용하지 않는다고 합니다. 데스크톱 버전과 셀프 호스팅 버전은 다루지 않으며, 이 내용들은 감사하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[Open WebUI](/ko/local-llms/open-webui-review)',
            '플랫폼': '웹, 데스크톱',
            '가격 / 라이선스': '무료 / BSD 3-Clause',
            '핵심 차이': 'RAG 내장 셀프 호스팅 인터페이스, 보통 Ollama와 함께 사용',
          },
          {
            '앱': '[LibreChat](/ko/power-local-llm/librechat-review)',
            '플랫폼': '웹',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '팀 기능을 갖춘 셀프 호스팅 멀티 제공자 채팅',
          },
          {
            '앱': '[Big-AGI](/ko/local-llms/big-agi-review)',
            '플랫폼': '웹',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '페르소나를 지원하는 멀티 제공자 인터페이스, 자신의 키를 사용',
          },
          {
            '앱': '[Cherry Studio](/ko/local-llms/cherry-studio-ai-desktop-client)',
            '플랫폼': '데스크톱',
            '가격 / 라이선스': '무료 / AGPL 3.0',
            '핵심 차이': '서버가 필요 없는 1인용 데스크톱 클라이언트',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀌므로, 현재 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LobeChat과 LobeHub는 같은 것입니까?',
            a: '예. LobeHub는 예전에 LobeChat이라 불리던 프로젝트의 현재 이름입니다. 저장소는 이제 lobehub/lobehub에 있으며 이전 주소는 이곳으로 연결됩니다.',
          },
          {
            q: 'LobeHub는 오프라인에서 동작합니까?',
            a: '알 수 없습니다. 문서에 나와 있는 것은 로컬 Ollama 서버 연결뿐이며, 데스크톱 앱의 오프라인 사용은 테스트하지 않았습니다.',
          },
          {
            q: '계정이 필요합니까?',
            a: 'LobeHub Cloud에는 필요합니다. 개인정보 처리방침은 수집 데이터로 이메일 주소와 이름을 꼽습니다. 데스크톱 앱과 셀프 호스팅에 계정이 필요한지는 확인하지 않았습니다.',
          },
          {
            q: '셀프 호스팅 버전은 무료입니까?',
            a: '예. 라이선스상 수정하지 않는 한 상업적 사용을 포함해 무료이며, 연결하는 모델 제공자에게만 비용을 지불합니다.',
          },
          {
            q: '문제 신고나 기능 요청은 어디에 합니까?',
            a: 'README는 GitHub Issues 페이지와 Discord 커뮤니티를 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'LobeHub는 출발점이었던 채팅 인터페이스를 넘어, 설치하거나 구독하거나 직접 호스팅할 수 있는 에이전트 워크스페이스가 되었습니다. 릴리스 주기, 세 가지 데스크톱 OS용 설치 프로그램, 문서화된 Ollama 지원은 분명한 강점입니다. 하이브리드 방식이고 클라우드 중심 제품이며 오프라인 사용이 검증되지 않았으므로, 엄격하게 로컬로만 운영해야 하는 분은 먼저 자신의 컴퓨터에서 확인하시기 바랍니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[LobeHub 웹사이트](https://lobehub.com) — 제품 설명, 2026년 12월 11일 확인.',
          '[LobeHub 가격](https://lobehub.com/pricing.md) — 요금제, 크레딧, 저장소, 2026년 12월 11일 확인.',
          '[GitHub의 LobeHub](https://github.com/lobehub/lobehub) — README, LICENSE, 릴리스(2.3.12), 저장소 활동, 2026년 12월 26일 확인.',
          '[Using Ollama in LobeHub](https://github.com/lobehub/lobehub/blob/main/docs/usage/providers/ollama.mdx) — 제공자 설정, 2026년 12월 11일 확인.',
          '[LobeHub 개인정보 처리방침](https://lobehub.com/privacy) — 수집 데이터와 저장 방식, 최종 업데이트 2026년 3월 5일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Open WebUI 리뷰](/ko/local-llms/open-webui-review) — RAG를 내장한 로컬 모델용 셀프 호스팅 인터페이스.',
          '[LibreChat 리뷰](/ko/power-local-llm/librechat-review) — 직접 호스팅하는 오픈 소스 멀티 모델 채팅 인터페이스.',
          '[Big-AGI 리뷰](/ko/local-llms/big-agi-review) — 페르소나를 지원하는 멀티 제공자 채팅 인터페이스.',
          '[LobeChat, Big-AGI, NextChat, Page Assist, Chatbox 비교](/ko/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared) — 채팅 앱 다섯 가지를 나란히 비교.',
          '[로컬 LLM 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 카테고리 비교.',
        ],
      },
    },
  },
}
