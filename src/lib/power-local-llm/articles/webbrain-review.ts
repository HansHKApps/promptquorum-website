// WebBrain Review: open-source AI browser agent extension (Chrome, Firefox, Edge); hosted default model, local models optional
// Slug: webbrain-review
// Companion to: nanobrowser-review, browseros-review, page-assist-review, browser-use-review
// Facts verified 2026-11-29 against webbrain.one (home, privacy, docs FAQ/providers/Ollama/safety, companion) and the GitHub repository; release 49.2.0 (2026-11-21), last push 2026-11-29.
// Not hands-on tested. Stale-project warning is OFF.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-29',
    dateModified: '2026-11-29',
    next_refresh_due: '2027-05-29',
    theme: 'Overview & Reference',
    heroImage: '/images/webbrain-review-hero-en.webp',
    title: 'WebBrain Review: An Open-Source Browser Agent With a Local Model Option',
    seoTitle: 'WebBrain Review: Browser Agent With Local Model Option',
    intro: 'WebBrain is a browser extension that puts an AI agent next to your tabs. This review shows what changes when you switch from its hosted default to a local model, what the extension is allowed to do, and which points to check first.',
    metaDescription: 'WebBrain review: an open-source browser agent for Chrome, Firefox and Edge. Hosted by default, local with Ollama or llama.cpp. Not hands-on tested by us.',
    twitterDescription: 'WebBrain review: an open-source browser agent. Its default model is hosted; local models are optional. What leaves your browser and what to check first.',
    audience: 'People who want an AI agent in their browser and care about whether page content goes to a hosted model or stays on their own computer.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'WebBrain review',
    targetKeywords: [
      'webbrain review',
      'webbrain extension',
      'webbrain ai agent',
      'webbrain ollama',
      'local ai browser agent',
      'open source browser agent',
    ],
    current_hardware_mentioned: [
      'Mac',
      'RTX 5090',
      'RTX 4090',
    ],
    leadAnswerBlock: '**WebBrain is an open-source AI agent in your browser’s side panel, and it is hybrid: it can use a local model, but its default is the maker’s hosted model, WebBrain Compass.** This review covers version 49.2.0 and rests on public pages and source files, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is WebBrain a local AI app?',
        answer: 'It can be, but not out of the box: you have to run a model on your own computer and select it.',
        bullets: [
          'Before you open a sensitive page, check which provider is active.',
          'For reading and summarising, stay in the read-only mode.',
          'If you use Firefox, expect less than the Chrome version offers.',
        ],
        updatedDate: '2026-11-29',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Get WebBrain',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What WebBrain Is',
        anchor: 'what-is-webbrain',
      },
      {
        label: 'Local vs. Compass',
        anchor: 'local-vs-compass',
      },
      {
        label: 'Ollama Setup',
        anchor: 'ollama-setup',
      },
      {
        label: 'Permissions and Open Points',
        anchor: 'permissions',
      },
      {
        label: 'Price',
        anchor: 'pricing',
      },
      {
        label: 'Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'WebBrain is a side panel where an AI reads web pages and, when you ask, operates them.',
          },
          {
            type: 'plain-terms',
            text: 'You choose which AI does the thinking: an online one, or one running on your own machine.',
          },
        ],
        items: [
          'Local route: connect a server such as llama.cpp, Ollama or LM Studio without an API key.',
          'Data setting: model improvement is switched on by default for the hosted model.',
          'Control: a read-only mode exists, and the maker says consequential actions need your approval by default.',
          'Code: public on GitHub under GPL-3.0-or-later.',
          'Cost: the extension is free; the hosted model also has a paid subscription.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get WebBrain',
        content: [
          '**You add WebBrain from your browser’s add-on store, so the extension needs no build step.** A local model is a separate install.',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Chrome / Chromium',
            Link: '[Chrome Web Store](https://chromewebstore.google.com/detail/webbrain/ljhijonmfahplgbbacgcfnaihbjljhhb)',
          },
          {
            Item: 'Firefox',
            Link: '[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/webbrain/)',
          },
          {
            Item: 'Edge (Windows only)',
            Link: '[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dfbioajafcijomhljabppcelecgdgfeo)',
          },
          {
            Item: 'Source code',
            Link: '[GitHub](https://github.com/webbrain-one/webbrain)',
          },
          {
            Item: 'Website',
            Link: '[webbrain.one](https://www.webbrain.one/)',
          },
          {
            Item: 'Privacy policy',
            Link: '[WebBrain privacy policy](https://www.webbrain.one/privacy)',
          },
        ],
        note: 'The website asks for Chrome 116 or later or Firefox 140 or later, and says the Edge version does not work on Mac or Linux. The README calls Firefox meaningfully weaker than Chrome, for example without the Chrome DevTools Protocol. No RAM or VRAM requirement is stated for the extension. We could not read the store listings, so we give no store rating or user count.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'WebBrain',
        ],
        rows: [
          {
            Attribute: 'Version',
            WebBrain: '49.2.0, released 21 November 2026',
          },
          {
            Attribute: 'Last upstream update',
            WebBrain: '29 November 2026 (repository)',
          },
          {
            Attribute: 'Type',
            WebBrain: 'Browser extension',
          },
          {
            Attribute: 'Runs',
            WebBrain: 'Hybrid: hosted default or local model',
          },
          {
            Attribute: 'Works with local LLMs',
            WebBrain: 'Yes, per README',
          },
          {
            Attribute: 'Browses and acts on pages',
            WebBrain: 'Yes, per README',
          },
          {
            Attribute: 'MCP',
            WebBrain: 'Yes, via a separate MCP server',
          },
          {
            Attribute: 'License',
            WebBrain: 'GPL-3.0-or-later',
          },
        ],
      },
      whatIs: {
        id: 'what-is-webbrain',
        title: 'What WebBrain Is',
        content: [
          '**It is the agent layer, and the model comes from a provider you select.** The maker credits Emre Sokullu and contributors. It works in three modes: Ask reads, Act clicks, types, navigates and fills forms, and Dev adds page-debugging tools. According to the README, it stays in Ask unless your message asks it to do something in the browser, and you can force a mode with /ask, /act or /dev.',
          'Features the maker describes include:',
        ],
        items: [
          'Reading text, forms, tables and PDFs on the page you are on.',
          'An optional plan that you approve before the agent starts acting.',
          'Multi-step runs with a default limit of 130 steps, adjustable up to 195.',
          'Saved workflows, scheduled tasks and a watch command that checks a page repeatedly.',
          'A vision mode that works from screenshots, for models that accept images.',
        ],
      },
      localCloud: {
        id: 'local-vs-compass',
        title: 'Local vs. Compass: What Leaves Your Browser',
        content: [
          '**With a local provider, the privacy policy says model requests stay on your device and WebBrain does not collect them.** With your own cloud API key, the policy says requests go directly to that provider. Websites you visit or act on still receive what your browser sends them, and optional skills can contact other services.',
          '**With Compass, the default, prompts, page content, screenshots and agent actions go to WebBrain’s server and on to OpenRouter and an upstream model provider.** The policy, dated 16 July 2026, says Help Improve WebBrain is on by default: eligible Compass text and tool interactions may be kept and used to evaluate and train models. You can turn it off under Settings → Advanced. It says screenshot bytes are not kept in the improvement database, raw interactions are kept for up to 12 months and de-identified data for up to 5 years. It also describes a review copy in an OpenRouter log, with a documented minimum of three months.',
          'The policy says turning the setting off stops new interaction content from being added, while some metadata is still processed to run the service. For local and own-key providers, the README says a separate “Share queries for research” switch is off by default. To run offline, the maker says to use local models for vision and decision features too.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Use WebBrain With Ollama',
        content: [
          '**The maker’s Ollama guide uses the local OpenAI-compatible endpoint and needs one extra server setting.** These steps summarise that guide; we did not run them.',
        ],
        numberedItems: [
          'Pull a model that handles tool calls reliably. The guide suggests a context window of at least 16k tokens.',
          'Quit any Ollama app already using port 11434, then start the server with `OLLAMA_ORIGINS="chrome-extension://*,moz-extension://*" ollama serve`.',
          'In WebBrain, open Settings → Models → LLM and select the Ollama (Local) card.',
          'Enter `http://localhost:11434/v1` and the exact model name.',
          'Save, run Test Connection, then choose Set Active.',
        ],
        note: 'If WebBrain gets a 403 error while a terminal request works, the guide points to the extension origin setting. The README also lists llama.cpp, LM Studio, vLLM, Jan, LocalAI and GPT4All as local servers. The wildcards in this setting allow requests from any Chrome or Firefox extension, not only WebBrain, so install only extensions you trust.',
      },
      control: {
        id: 'permissions',
        title: 'Permissions, Safety and Open Points',
        content: [
          '**This extension asks for broad browser access, which fits an agent but deserves a deliberate decision.** The Chrome manifest of release 49.2.0 requests access to all sites, plus permissions including debugger, cookies, webRequest, downloads, clipboard reading and tab capture. The FAQ explains that the debugger permission is used for the Chrome DevTools Protocol.',
          'The maker says WebBrain can ask per site before a consequential action; a command named /dangerously-skip-permissions turns that prompt off everywhere. Its safety guide says pages can contain text meant to manipulate the agent, and that the defences reduce risk without making every page safe. It also says provider API keys, auto-fill profile text and user memory are stored in browser storage in plaintext.',
          'These are the points we would check before using it with private accounts:',
        ],
        items: [
          'The permission section of the privacy policy names tab access, scripting, the side panel and storage. It does not list several permissions in the manifest, such as debugger or cookies.',
          'The privacy policy says provider API keys are never sent to WebBrain. The FAQ describes an optional Cloud Sync for subscribers that uploads an encrypted vault which can include API keys, and says WebBrain cannot read it.',
          'We found no terms of service page, and the privacy policy names no company or country; its contacts are GitHub issues and the developer’s website.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Price and Compass Subscription',
        content: [
          '**The extension is free, open source and, according to the website, needs no account.** With a local model you pay no per-request fee; with your own cloud key, that provider bills you.',
          'The provider guide says Compass includes a free daily allowance; we found no amount on the pages we read. The FAQ gives the paid plan as US$5 per month per device profile and calls usage currently unlimited under a fair-use policy, while the privacy policy also mentions a paid daily allowance. The subscription is linked to a device identifier, not a user account, so read the FAQ on changing devices before paying.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'WebBrain vs. Alternatives',
        content: [
          'These four directory entries also bring AI into the browser, in different forms.',
        ],
        columns: [
          'App',
          'Form',
          'Price and license',
          'Key difference',
        ],
        rows: [
          {
            App: 'WebBrain',
            Form: 'Extension: Chrome, Firefox, Edge',
            'Price and license': 'Free + paid model, GPL-3.0+',
            'Key difference': 'Hosted default, local optional',
          },
          {
            App: '[Nanobrowser](/power-local-llm/nanobrowser-review)',
            Form: 'Extension: Chrome, Edge',
            'Price and license': 'Free, Apache-2.0',
            'Key difference': 'You connect your own model',
          },
          {
            App: '[BrowserOS](/power-local-llm/browseros-review)',
            Form: 'Own Chromium-based browser',
            'Price and license': 'Free, AGPL-3.0',
            'Key difference': 'A whole browser, not an add-on',
          },
          {
            App: '[Page Assist](/local-llms/page-assist-review)',
            Form: 'Browser sidebar',
            'Price and license': 'Free, MIT',
            'Key difference': 'Sidebar AI for local models',
          },
          {
            App: '[Browser Use](/power-local-llm/browser-use-review)',
            Form: 'Python library and CLI',
            'Price and license': 'Free library, paid cloud; MIT',
            'Key difference': 'Aimed at developers',
          },
        ],
        note: 'Details on the other tools come from our directory entries and can change; check each project.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Claude Code or Cursor use WebBrain?',
            a: 'Yes, per the maker: a separate MCP server lets coding agents hand browser tasks to your signed-in Chromium browser, and it needs Node.js 20 or later. The maker says in-browser approval prompts still apply, so scope each task narrowly.',
          },
          {
            q: 'Does WebBrain get around paywalls?',
            a: 'The maker says no. It reports the paywall and what it could see, while it does try to dismiss common cookie banners, preferring to reject; the FAQ says it falls back to accepting all when no reject choice is clearly visible.',
          },
          {
            q: 'Which local model does the maker recommend?',
            a: 'In an answer dated 21 April 2026, the FAQ names Qwen 3.6 35B, with an RTX 5090 as ideal and an RTX 4090 often workable when quantised. That is the maker’s recommendation, not our benchmark.',
          },
          {
            q: 'Does screenshot redaction keep my data private?',
            a: 'Not by itself. The FAQ says it is off by default, is best-effort, can let a screenshot through unredacted and does not cover page text sent to the model.',
          },
          {
            q: 'What is WebBrain Companion?',
            a: 'A separate desktop app that offers a local model or connects supported AI subscriptions through an address on your computer. With a subscription, requests still reach that provider. Its page says the macOS build is not notarised by Apple.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'WebBrain is worth a look if you want an open-source browser agent that can also run against your own model server. Start on a harmless site, keep approval prompts on, and see whether your local model handles tool calls well enough.',
          'Do not treat a fresh install as private: switch away from Compass, or at least decide about Help Improve, before you use it on personal or work pages. If broad browser permissions are a dealbreaker, a simpler chat sidebar may suit you better.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[WebBrain website](https://www.webbrain.one/) — product summary, browser requirements.',
          '[WebBrain on GitHub](https://github.com/webbrain-one/webbrain) — README, license notice, activity.',
          '[Release 49.2.0](https://github.com/webbrain-one/webbrain/releases/tag/49.2.0) — version and release date.',
          '[Chrome manifest, 49.2.0](https://github.com/webbrain-one/webbrain/blob/49.2.0/src/chrome/manifest.json) — requested permissions.',
          '[Privacy policy](https://www.webbrain.one/privacy) — data handling, retention, training setting.',
          '[FAQ](https://www.webbrain.one/docs/faq/) — subscription, Cloud Sync, redaction, model advice.',
          '[Providers guide](https://www.webbrain.one/docs/providers/) — Compass free allowance, local providers.',
          '[Ollama guide](https://www.webbrain.one/docs/ollama/) — setup steps and troubleshooting.',
          '[Safety guide](https://www.webbrain.one/docs/safety/) — modes, permission prompts, storage.',
          '[WebBrain Companion](https://www.webbrain.one/companion/) — desktop app and macOS note.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Nanobrowser Review](/power-local-llm/nanobrowser-review) — another open-source browser agent extension.',
          '[BrowserOS Review](/power-local-llm/browseros-review) — a Chromium browser with a built-in AI agent.',
          '[Browser Use Review](/power-local-llm/browser-use-review) — browser automation for developers.',
          '[The Complete Local LLM Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-29',
    dateModified: '2026-11-29',
    next_refresh_due: '2027-05-29',
    theme: 'Overview & Reference',
    heroImage: '/images/webbrain-review-hero-de.webp',
    title: 'WebBrain im Test-Check: Quelloffener Browser-Agent mit Option für lokale Modelle',
    seoTitle: 'WebBrain Review: Browser-Agent, auch mit lokaler KI',
    intro: 'WebBrain ist eine Browser-Erweiterung, die einen KI-Agenten neben Ihre Tabs setzt. Diese Rezension zeigt, was sich ändert, wenn Sie vom voreingestellten gehosteten Modell auf ein lokales wechseln, was die Erweiterung darf und welche Punkte Sie vorab prüfen sollten.',
    metaDescription: 'WebBrain Review: quelloffener Browser-Agent für Chrome, Firefox und Edge. Voreingestellt gehostet, lokal mit Ollama oder llama.cpp. Nicht selbst getestet.',
    twitterDescription: 'WebBrain Review: ein quelloffener Browser-Agent. Das Standardmodell ist gehostet, lokale Modelle sind optional. Was den Browser verlässt und was zu prüfen ist.',
    audience: 'Personen, die einen KI-Agenten im Browser wollen und wissen möchten, ob Seiteninhalte an ein gehostetes Modell gehen oder auf dem eigenen Rechner bleiben.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'WebBrain review',
    targetKeywords: [
      'webbrain test',
      'webbrain erweiterung',
      'webbrain ki agent',
      'webbrain ollama',
      'lokale ki browser agent',
      'open source browser agent',
    ],
    current_hardware_mentioned: [
      'Mac',
      'RTX 5090',
      'RTX 4090',
    ],
    leadAnswerBlock: '**WebBrain ist ein quelloffener KI-Agent in der Seitenleiste Ihres Browsers und arbeitet hybrid: Er kann ein lokales Modell nutzen, voreingestellt ist aber das gehostete Modell des Entwicklers, WebBrain Compass.** Diese Rezension bezieht sich auf Version 49.2.0 und stützt sich auf öffentliche Seiten und Quelldateien, nicht auf einen Praxistest.',
    quickAnswerTop: {
      de: {
        question: 'Ist WebBrain eine App für lokale KI?',
        answer: 'Möglich, aber nicht ab Werk: Sie müssen ein Modell auf Ihrem eigenen Rechner betreiben und auswählen.',
        bullets: [
          'Prüfen Sie vor dem Öffnen sensibler Seiten, welcher Anbieter aktiv ist.',
          'Bleiben Sie zum Lesen und Zusammenfassen im Nur-Lese-Modus.',
          'Mit Firefox sollten Sie weniger erwarten, als die Chrome-Version bietet.',
        ],
        updatedDate: '2026-11-29',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'WebBrain installieren',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was WebBrain ist',
        anchor: 'what-is-webbrain',
      },
      {
        label: 'Lokal vs. Compass',
        anchor: 'local-vs-compass',
      },
      {
        label: 'Einrichtung mit Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'Berechtigungen und offene Punkte',
        anchor: 'permissions',
      },
      {
        label: 'Preis',
        anchor: 'pricing',
      },
      {
        label: 'Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterlesen',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'WebBrain ist eine Seitenleiste, in der eine KI Webseiten liest und sie auf Wunsch bedient.',
          },
          {
            type: 'plain-terms',
            text: 'Sie wählen, welche KI das Denken übernimmt: eine im Internet oder eine auf Ihrem eigenen Rechner.',
          },
        ],
        items: [
          'Lokaler Weg: Server wie llama.cpp, Ollama oder LM Studio lassen sich ohne API-Schlüssel verbinden.',
          'Dateneinstellung: Beim gehosteten Modell ist die Modellverbesserung standardmäßig eingeschaltet.',
          'Kontrolle: Es gibt einen Nur-Lese-Modus, und laut Entwickler brauchen folgenreiche Aktionen standardmäßig Ihre Zustimmung.',
          'Code: öffentlich auf GitHub unter GPL-3.0-or-later.',
          'Kosten: Die Erweiterung ist kostenlos; für das gehostete Modell gibt es zusätzlich ein Bezahlabo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'WebBrain installieren',
        content: [
          '**Sie installieren WebBrain aus dem Add-on-Store Ihres Browsers, die Erweiterung muss also nicht selbst gebaut werden.** Ein lokales Modell wird separat installiert.',
        ],
        columns: [
          'Eintrag',
          'Link',
        ],
        rows: [
          {
            Eintrag: 'Chrome / Chromium',
            Link: '[Chrome Web Store](https://chromewebstore.google.com/detail/webbrain/ljhijonmfahplgbbacgcfnaihbjljhhb)',
          },
          {
            Eintrag: 'Firefox',
            Link: '[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/webbrain/)',
          },
          {
            Eintrag: 'Edge (nur Windows)',
            Link: '[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dfbioajafcijomhljabppcelecgdgfeo)',
          },
          {
            Eintrag: 'Quellcode',
            Link: '[GitHub](https://github.com/webbrain-one/webbrain)',
          },
          {
            Eintrag: 'Website',
            Link: '[webbrain.one](https://www.webbrain.one/)',
          },
          {
            Eintrag: 'Datenschutzerklärung',
            Link: '[WebBrain-Datenschutzerklärung](https://www.webbrain.one/privacy)',
          },
        ],
        note: 'Die Website verlangt Chrome ab Version 116 oder Firefox ab Version 140 und gibt an, dass die Edge-Version nicht unter Mac oder Linux läuft. Die README nennt Firefox deutlich schwächer als Chrome, etwa weil das Chrome DevTools Protocol fehlt. Für die Erweiterung wird kein RAM- oder VRAM-Bedarf genannt. Die Store-Einträge konnten wir nicht lesen, daher nennen wir weder Bewertung noch Nutzerzahl.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'WebBrain',
        ],
        rows: [
          {
            Merkmal: 'Version',
            WebBrain: '49.2.0, erschienen am 21. November 2026',
          },
          {
            Merkmal: 'Letztes Update des Projekts',
            WebBrain: '29. November 2026 (Repository)',
          },
          {
            Merkmal: 'Typ',
            WebBrain: 'Browser-Erweiterung',
          },
          {
            Merkmal: 'Betrieb',
            WebBrain: 'Hybrid: gehostet voreingestellt oder lokal',
          },
          {
            Merkmal: 'Mit lokalen LLMs nutzbar',
            WebBrain: 'Ja, laut README',
          },
          {
            Merkmal: 'Liest und bedient Webseiten',
            WebBrain: 'Ja, laut README',
          },
          {
            Merkmal: 'MCP',
            WebBrain: 'Ja, über einen separaten MCP-Server',
          },
          {
            Merkmal: 'Lizenz',
            WebBrain: 'GPL-3.0-or-later',
          },
        ],
      },
      whatIs: {
        id: 'what-is-webbrain',
        title: 'Was WebBrain ist',
        content: [
          '**WebBrain ist die Agenten-Schicht; das Modell kommt von einem Anbieter, den Sie auswählen.** Als Urheber werden Emre Sokullu und Mitwirkende genannt. Es gibt drei Modi: Ask liest, Act klickt, tippt, navigiert und füllt Formulare aus, Dev ergänzt Werkzeuge zur Fehlersuche auf Seiten. Laut README bleibt es im Ask-Modus, solange Ihre Nachricht keine Aktion im Browser verlangt; mit /ask, /act oder /dev legen Sie den Modus selbst fest.',
          'Zu den vom Entwickler beschriebenen Funktionen gehören:',
        ],
        items: [
          'Texte, Formulare, Tabellen und PDFs auf der aktuellen Seite lesen.',
          'Ein optionaler Plan, den Sie freigeben, bevor der Agent handelt.',
          'Mehrstufige Abläufe mit standardmäßig höchstens 130 Schritten, einstellbar bis 195.',
          'Gespeicherte Workflows, geplante Aufgaben und ein Watch-Befehl, der eine Seite wiederholt prüft.',
          'Ein Vision-Modus, der mit Screenshots arbeitet, für Modelle mit Bildeingabe.',
        ],
      },
      localCloud: {
        id: 'local-vs-compass',
        title: 'Lokal vs. Compass: Was Ihren Browser verlässt',
        content: [
          '**Bei einem lokalen Anbieter bleiben Modellanfragen laut Datenschutzerklärung auf Ihrem Gerät, und WebBrain erfasst sie nicht.** Mit eigenem Cloud-API-Schlüssel gehen Anfragen laut Erklärung direkt an diesen Anbieter. Websites, die Sie besuchen oder bedienen, erhalten weiterhin, was Ihr Browser ihnen sendet, und optionale Skills können andere Dienste kontaktieren.',
          '**Beim voreingestellten Compass gehen Eingaben, Seiteninhalte, Screenshots und Aktionen des Agenten an den Server von WebBrain und weiter an OpenRouter und einen nachgelagerten Modellanbieter.** Laut der Erklärung vom 16. Juli 2026 ist „Help Improve WebBrain“ standardmäßig aktiv: Dafür geeignete Compass-Texte und Werkzeug-Interaktionen können gespeichert und zum Bewerten und Trainieren von Modellen genutzt werden. Abschalten lässt sich das unter Settings → Advanced. Laut Erklärung werden Screenshot-Daten nicht in der Verbesserungsdatenbank gespeichert, Rohinteraktionen höchstens 12 Monate und de-identifizierte Daten bis zu 5 Jahre. Sie nennt außerdem eine Prüfkopie in einem OpenRouter-Protokoll mit dokumentierter Mindestdauer von drei Monaten.',
          'Laut Erklärung verhindert das Abschalten, dass neue Gesprächsinhalte hinzugefügt werden; einige Metadaten werden weiterhin für den Betrieb verarbeitet. Für lokale Anbieter und eigene Schlüssel ist laut README der separate Schalter „Share queries for research“ standardmäßig aus. Für den Offline-Betrieb rät der Entwickler, auch für Bild- und Entscheidungsfunktionen lokale Modelle zu verwenden.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'WebBrain mit Ollama nutzen',
        content: [
          '**Die Ollama-Anleitung des Entwicklers nutzt den lokalen OpenAI-kompatiblen Endpunkt und braucht eine zusätzliche Servereinstellung.** Die Schritte fassen die Anleitung zusammen; wir haben sie nicht ausgeführt.',
        ],
        numberedItems: [
          'Laden Sie ein Modell, das Werkzeugaufrufe zuverlässig ausführt. Die Anleitung empfiehlt ein Kontextfenster von mindestens 16k Token.',
          'Beenden Sie jede Ollama-App, die Port 11434 bereits belegt, und starten Sie den Server mit `OLLAMA_ORIGINS="chrome-extension://*,moz-extension://*" ollama serve`.',
          'Öffnen Sie in WebBrain Settings → Models → LLM und wählen Sie die Karte Ollama (Local).',
          'Tragen Sie `http://localhost:11434/v1` und den genauen Modellnamen ein.',
          'Speichern Sie, führen Sie Test Connection aus und wählen Sie Set Active.',
        ],
        note: 'Erhält WebBrain den Fehler 403, während eine Anfrage im Terminal funktioniert, verweist die Anleitung auf die Einstellung für Erweiterungs-Ursprünge. Die README nennt außerdem llama.cpp, LM Studio, vLLM, Jan, LocalAI und GPT4All als lokale Server. Die Platzhalter in dieser Einstellung erlauben Anfragen von jeder Chrome- oder Firefox-Erweiterung, nicht nur von WebBrain. Installieren Sie daher nur Erweiterungen, denen Sie vertrauen.',
      },
      control: {
        id: 'permissions',
        title: 'Berechtigungen, Sicherheit und offene Punkte',
        content: [
          '**Die Erweiterung verlangt weitreichenden Browserzugriff; das passt zu einem Agenten, sollte aber eine bewusste Entscheidung sein.** Das Chrome-Manifest der Version 49.2.0 verlangt Zugriff auf alle Websites sowie unter anderem die Berechtigungen debugger, cookies, webRequest, downloads, Lesen der Zwischenablage und Tab-Aufnahme. Laut FAQ dient die Berechtigung debugger dem Chrome DevTools Protocol.',
          'Laut Entwickler kann WebBrain vor einer folgenreichen Aktion je Website nachfragen; der Befehl /dangerously-skip-permissions schaltet diese Nachfrage überall ab. Der Sicherheitsleitfaden schreibt, dass Seiten Text enthalten können, der den Agenten manipulieren soll, und dass die Schutzmaßnahmen Risiken verringern, aber nicht jede Seite sicher machen. Außerdem heißt es dort, dass API-Schlüssel der Anbieter, Profiltext zum Ausfüllen und Nutzergedächtnis im Klartext im Browserspeicher liegen.',
          'Diese Punkte würden wir prüfen, bevor wir die Erweiterung bei privaten Konten einsetzen:',
        ],
        items: [
          'Der Berechtigungsabschnitt der Datenschutzerklärung nennt Tab-Zugriff, Scripting, die Seitenleiste und Speicher. Mehrere Berechtigungen aus dem Manifest, etwa debugger oder cookies, führt er nicht auf.',
          'Laut Datenschutzerklärung werden API-Schlüssel der Anbieter nie an WebBrain gesendet. Die FAQ beschreibt einen optionalen Cloud Sync für Abonnenten, der einen verschlüsselten Tresor hochlädt, der API-Schlüssel enthalten kann, und sagt, WebBrain könne ihn nicht lesen.',
          'Wir haben keine Seite mit Nutzungsbedingungen gefunden, und die Datenschutzerklärung nennt weder Unternehmen noch Land; als Kontakt dienen GitHub-Issues und die Website des Entwicklers.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und Compass-Abo',
        content: [
          '**Die Erweiterung ist kostenlos, quelloffen und braucht laut Website kein Konto.** Mit einem lokalen Modell zahlen Sie keine Gebühr pro Anfrage; mit eigenem Cloud-Schlüssel rechnet der jeweilige Anbieter ab.',
          'Laut Anbieter-Leitfaden enthält Compass ein kostenloses Tageskontingent; eine Menge haben wir auf den gelesenen Seiten nicht gefunden. Die FAQ nennt für den Bezahltarif 5 US$ pro Monat und Geräteprofil und bezeichnet die Nutzung als derzeit unbegrenzt im Rahmen einer Fair-Use-Regel, während die Datenschutzerklärung auch ein bezahltes Tageskontingent erwähnt. Das Abo ist an eine Gerätekennung gebunden, nicht an ein Benutzerkonto. Lesen Sie daher vor dem Kauf die FAQ zum Gerätewechsel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'WebBrain im Vergleich mit Alternativen',
        content: [
          'Auch diese vier Verzeichniseinträge bringen KI in den Browser, in unterschiedlicher Form.',
        ],
        columns: [
          'App',
          'Form',
          'Preis und Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: 'WebBrain',
            Form: 'Erweiterung: Chrome, Firefox, Edge',
            'Preis und Lizenz': 'Gratis + Bezahlmodell, GPL-3.0+',
            'Wichtigster Unterschied': 'Standard gehostet, lokal optional',
          },
          {
            App: '[Nanobrowser](/de/power-local-llm/nanobrowser-review)',
            Form: 'Erweiterung: Chrome, Edge',
            'Preis und Lizenz': 'Gratis, Apache-2.0',
            'Wichtigster Unterschied': 'Sie verbinden Ihr eigenes Modell',
          },
          {
            App: '[BrowserOS](/de/power-local-llm/browseros-review)',
            Form: 'Eigener Browser auf Chromium-Basis',
            'Preis und Lizenz': 'Gratis, AGPL-3.0',
            'Wichtigster Unterschied': 'Ganzer Browser statt Add-on',
          },
          {
            App: '[Page Assist](/de/local-llms/page-assist-review)',
            Form: 'Browser-Seitenleiste',
            'Preis und Lizenz': 'Gratis, MIT',
            'Wichtigster Unterschied': 'Seitenleiste für lokale Modelle',
          },
          {
            App: '[Browser Use](/de/power-local-llm/browser-use-review)',
            Form: 'Python-Bibliothek und CLI',
            'Preis und Lizenz': 'Bibliothek gratis, Cloud bezahlt; MIT',
            'Wichtigster Unterschied': 'Für Entwickler gedacht',
          },
        ],
        note: 'Angaben zu den anderen Tools stammen aus unseren Verzeichniseinträgen und können sich ändern; prüfen Sie das jeweilige Projekt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Können Claude Code oder Cursor WebBrain nutzen?',
            a: 'Laut Entwickler ja: Über einen separaten MCP-Server können Coding-Agenten Browseraufgaben an Ihren angemeldeten Chromium-Browser übergeben; dafür ist Node.js 20 oder neuer nötig. Die Freigabeabfragen im Browser gelten laut Entwickler weiter, fassen Sie Aufgaben also eng.',
          },
          {
            q: 'Umgeht WebBrain Paywalls?',
            a: 'Laut Entwickler nein. Es meldet die Paywall und was es sehen konnte; gängige Cookie-Banner versucht es dagegen zu schließen und bevorzugt dabei die Ablehnung. Ist keine Ablehnungsoption klar sichtbar, stimmt es laut FAQ ersatzweise allen Cookies zu.',
          },
          {
            q: 'Welches lokale Modell empfiehlt der Entwickler?',
            a: 'Die FAQ nannte mit Stand 21. April 2026 Qwen 3.6 35B, mit einer RTX 5090 als idealer und einer RTX 4090 mit Quantisierung als oft ausreichender Grafikkarte. Das ist die Empfehlung des Entwicklers, kein eigener Benchmark.',
          },
          {
            q: 'Schützt die Screenshot-Schwärzung meine Daten?',
            a: 'Allein nicht. Laut FAQ ist sie standardmäßig aus, arbeitet nur nach bestem Bemühen, kann einen Screenshot ungeschwärzt durchlassen und erfasst den an das Modell gesendeten Seitentext nicht.',
          },
          {
            q: 'Was ist WebBrain Companion?',
            a: 'Eine separate Desktop-App, die ein lokales Modell anbietet oder unterstützte KI-Abos über eine Adresse auf Ihrem Rechner anbindet. Bei einem Abo gehen Anfragen weiterhin an den jeweiligen Anbieter. Laut Produktseite ist die macOS-Version nicht von Apple notarisiert.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'WebBrain lohnt einen Blick, wenn Sie einen quelloffenen Browser-Agenten suchen, der auch mit Ihrem eigenen Modellserver laufen kann. Beginnen Sie auf einer unkritischen Website, lassen Sie die Freigabeabfragen eingeschaltet und prüfen Sie, ob Ihr lokales Modell Werkzeugaufrufe gut genug beherrscht.',
          'Behandeln Sie eine frische Installation nicht als privat: Wechseln Sie von Compass weg oder entscheiden Sie zumindest über „Help Improve“, bevor Sie die Erweiterung auf persönlichen oder beruflichen Seiten verwenden. Sind weitreichende Browserberechtigungen ein Ausschlussgrund, passt eine einfachere Chat-Seitenleiste womöglich besser.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[WebBrain-Website](https://www.webbrain.one/) — Produktüberblick, Browser-Anforderungen.',
          '[WebBrain auf GitHub](https://github.com/webbrain-one/webbrain) — README, Lizenzhinweis, Aktivität.',
          '[Release 49.2.0](https://github.com/webbrain-one/webbrain/releases/tag/49.2.0) — Version und Erscheinungsdatum.',
          '[Chrome-Manifest, 49.2.0](https://github.com/webbrain-one/webbrain/blob/49.2.0/src/chrome/manifest.json) — angeforderte Berechtigungen.',
          '[Datenschutzerklärung](https://www.webbrain.one/privacy) — Datenverarbeitung, Speicherdauer, Trainingseinstellung.',
          '[FAQ](https://www.webbrain.one/docs/faq/) — Abo, Cloud Sync, Schwärzung, Modellempfehlung.',
          '[Anbieter-Leitfaden](https://www.webbrain.one/docs/providers/) — Compass-Gratiskontingent, lokale Anbieter.',
          '[Ollama-Anleitung](https://www.webbrain.one/docs/ollama/) — Einrichtung und Fehlerbehebung.',
          '[Sicherheitsleitfaden](https://www.webbrain.one/docs/safety/) — Modi, Freigabeabfragen, Speicherung.',
          '[WebBrain Companion](https://www.webbrain.one/companion/) — Desktop-App und macOS-Hinweis.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Nanobrowser Review](/de/power-local-llm/nanobrowser-review) — eine weitere quelloffene Agenten-Erweiterung.',
          '[BrowserOS Review](/de/power-local-llm/browseros-review) — ein Chromium-Browser mit eingebautem KI-Agenten.',
          '[Browser Use Review](/de/power-local-llm/browser-use-review) — Browser-Automatisierung für Entwickler.',
          '[Das komplette Verzeichnis für lokale LLM-Software](/de/directory) — weitere Tools für lokale KI.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-29',
    dateModified: '2026-11-29',
    next_refresh_due: '2027-05-29',
    theme: 'Overview & Reference',
    heroImage: '/images/webbrain-review-hero-es.webp',
    title: 'Reseña de WebBrain: un agente de navegador de código abierto con opción de modelo local',
    seoTitle: 'Reseña de WebBrain: agente web con opción de IA local',
    intro: 'WebBrain es una extensión que coloca un agente de IA junto a tus pestañas. Esta reseña muestra qué cambia cuando pasas del modelo alojado predeterminado a uno local, qué puede hacer la extensión y qué puntos conviene revisar antes.',
    metaDescription: 'Reseña de WebBrain: agente de navegador abierto para Chrome, Firefox y Edge. Alojado por defecto, local con Ollama o llama.cpp. No lo probamos nosotros.',
    twitterDescription: 'Reseña de WebBrain: un agente de navegador de código abierto. El modelo por defecto está alojado; los locales son opcionales. Qué sale del navegador.',
    audience: 'Personas que quieren un agente de IA en el navegador y a quienes les importa si el contenido de las páginas va a un modelo alojado o se queda en su equipo.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'WebBrain review',
    targetKeywords: [
      'reseña webbrain',
      'extensión webbrain',
      'webbrain agente ia',
      'webbrain ollama',
      'agente de navegador ia local',
      'agente de navegador open source',
    ],
    current_hardware_mentioned: [
      'Mac',
      'RTX 5090',
      'RTX 4090',
    ],
    leadAnswerBlock: '**WebBrain es un agente de IA de código abierto en el panel lateral de tu navegador, y es híbrido: puede usar un modelo local, pero por defecto usa el modelo alojado del desarrollador, WebBrain Compass.** Esta reseña trata la versión 49.2.0 y se basa en páginas públicas y archivos de código, no en pruebas propias.',
    quickAnswerTop: {
      es: {
        question: '¿Es WebBrain una aplicación de IA local?',
        answer: 'Puede serlo, pero no recién instalada: tienes que ejecutar un modelo en tu propio equipo y seleccionarlo.',
        bullets: [
          'Antes de abrir una página sensible, comprueba qué proveedor está activo.',
          'Para leer y resumir, quédate en el modo de solo lectura.',
          'Si usas Firefox, espera menos de lo que ofrece la versión para Chrome.',
        ],
        updatedDate: '2026-11-29',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Instalar WebBrain',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es WebBrain',
        anchor: 'what-is-webbrain',
      },
      {
        label: 'Local o Compass',
        anchor: 'local-vs-compass',
      },
      {
        label: 'Configurar Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'Permisos y puntos abiertos',
        anchor: 'permissions',
      },
      {
        label: 'Precio',
        anchor: 'pricing',
      },
      {
        label: 'Alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'WebBrain es un panel lateral donde una IA lee páginas web y, si se lo pides, las maneja.',
          },
          {
            type: 'plain-terms',
            text: 'Tú eliges qué IA hace el razonamiento: una en internet o una que funciona en tu propio equipo.',
          },
        ],
        items: [
          'Vía local: conecta un servidor como llama.cpp, Ollama o LM Studio sin clave de API.',
          'Ajuste de datos: en el modelo alojado, la mejora de modelos viene activada por defecto.',
          'Control: existe un modo de solo lectura y, según el desarrollador, las acciones con consecuencias requieren tu aprobación por defecto.',
          'Código: público en GitHub bajo GPL-3.0-or-later.',
          'Coste: la extensión es gratis; el modelo alojado tiene además una suscripción de pago.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Instalar WebBrain',
        content: [
          '**WebBrain se añade desde la tienda de complementos de tu navegador, así que la extensión no hay que compilarla.** Un modelo local se instala por separado.',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            Elemento: 'Chrome / Chromium',
            Enlace: '[Chrome Web Store](https://chromewebstore.google.com/detail/webbrain/ljhijonmfahplgbbacgcfnaihbjljhhb)',
          },
          {
            Elemento: 'Firefox',
            Enlace: '[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/webbrain/)',
          },
          {
            Elemento: 'Edge (solo Windows)',
            Enlace: '[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dfbioajafcijomhljabppcelecgdgfeo)',
          },
          {
            Elemento: 'Código fuente',
            Enlace: '[GitHub](https://github.com/webbrain-one/webbrain)',
          },
          {
            Elemento: 'Sitio web',
            Enlace: '[webbrain.one](https://www.webbrain.one/)',
          },
          {
            Elemento: 'Política de privacidad',
            Enlace: '[Política de privacidad de WebBrain](https://www.webbrain.one/privacy)',
          },
        ],
        note: 'El sitio pide Chrome 116 o posterior, o Firefox 140 o posterior, e indica que la versión para Edge no funciona en Mac ni en Linux. El README dice que Firefox es notablemente más limitado que Chrome, por ejemplo porque no tiene el Chrome DevTools Protocol. No se indica ningún requisito de RAM o VRAM para la extensión. No pudimos leer las fichas de las tiendas, así que no damos puntuación ni número de usuarios.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Característica',
          'WebBrain',
        ],
        rows: [
          {
            'Característica': 'Versión',
            WebBrain: '49.2.0, publicada el 21 de noviembre de 2026',
          },
          {
            'Característica': 'Última actualización',
            WebBrain: '29 de noviembre de 2026 (repositorio)',
          },
          {
            'Característica': 'Tipo',
            WebBrain: 'Extensión de navegador',
          },
          {
            'Característica': 'Ejecución',
            WebBrain: 'Híbrida: alojada por defecto o local',
          },
          {
            'Característica': 'Funciona con LLM locales',
            WebBrain: 'Sí, según el README',
          },
          {
            'Característica': 'Navega y actúa en páginas',
            WebBrain: 'Sí, según el README',
          },
          {
            'Característica': 'MCP',
            WebBrain: 'Sí, con un servidor MCP aparte',
          },
          {
            'Característica': 'Licencia',
            WebBrain: 'GPL-3.0-or-later',
          },
        ],
      },
      whatIs: {
        id: 'what-is-webbrain',
        title: 'Qué es WebBrain',
        content: [
          '**Es la capa de agente; el modelo lo aporta el proveedor que tú elijas.** El proyecto se atribuye a Emre Sokullu y colaboradores. Tiene tres modos: Ask lee; Act hace clic, escribe, navega y rellena formularios; y Dev añade herramientas para depurar páginas. Según el README, se mantiene en Ask salvo que tu mensaje pida hacer algo en el navegador, y puedes forzar un modo con /ask, /act o /dev.',
          'Entre las funciones que describe el desarrollador están:',
        ],
        items: [
          'Leer texto, formularios, tablas y PDF de la página en la que estás.',
          'Un plan opcional que apruebas antes de que el agente actúe.',
          'Ejecuciones de varios pasos con un límite predeterminado de 130, ajustable hasta 195.',
          'Flujos de trabajo guardados, tareas programadas y un comando watch que revisa una página repetidamente.',
          'Un modo de visión que trabaja con capturas, para modelos que admiten imágenes.',
        ],
      },
      localCloud: {
        id: 'local-vs-compass',
        title: 'Local o Compass: qué sale de tu navegador',
        content: [
          '**Con un proveedor local, la política de privacidad dice que las peticiones al modelo se quedan en tu dispositivo y que WebBrain no las recoge.** Con tu propia clave de API en la nube, la política indica que las peticiones van directamente a ese proveedor. Los sitios que visitas o manejas siguen recibiendo lo que les envía tu navegador, y las skills opcionales pueden contactar con otros servicios.',
          '**Con Compass, la opción predeterminada, los mensajes, el contenido de las páginas, las capturas y las acciones del agente van al servidor de WebBrain y de ahí a OpenRouter y a un proveedor de modelos.** La política, fechada el 16 de julio de 2026, dice que «Help Improve WebBrain» está activado por defecto: los textos e interacciones con herramientas de Compass que cumplan los criterios pueden conservarse y usarse para evaluar y entrenar modelos. Puedes desactivarlo en Settings → Advanced. Indica que los datos de las capturas no se guardan en la base de datos de mejora, que las interacciones sin procesar se conservan hasta 12 meses y los datos desidentificados hasta 5 años. También describe una copia de revisión en un registro de OpenRouter, con un mínimo documentado de tres meses.',
          'Según la política, desactivar el ajuste impide añadir contenido nuevo de las interacciones, aunque algunos metadatos se siguen tratando para prestar el servicio. Para proveedores locales y claves propias, el README dice que el interruptor aparte «Share queries for research» está desactivado por defecto. Para trabajar sin conexión, el desarrollador indica usar modelos locales también para las funciones de visión y decisión.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Usar WebBrain con Ollama',
        content: [
          '**La guía de Ollama del desarrollador usa el endpoint local compatible con OpenAI y requiere un ajuste adicional en el servidor.** Estos pasos resumen la guía; no los hemos ejecutado.',
        ],
        numberedItems: [
          'Descarga un modelo que maneje bien las llamadas a herramientas. La guía recomienda una ventana de contexto de al menos 16k tokens.',
          'Cierra cualquier aplicación de Ollama que ya use el puerto 11434 e inicia el servidor con `OLLAMA_ORIGINS="chrome-extension://*,moz-extension://*" ollama serve`.',
          'En WebBrain, abre Settings → Models → LLM y elige la tarjeta Ollama (Local).',
          'Introduce `http://localhost:11434/v1` y el nombre exacto del modelo.',
          'Guarda, ejecuta Test Connection y elige Set Active.',
        ],
        note: 'Si WebBrain recibe un error 403 mientras una petición desde la terminal funciona, la guía remite al ajuste de orígenes de extensiones. El README también cita llama.cpp, LM Studio, vLLM, Jan, LocalAI y GPT4All como servidores locales. Los comodines de este ajuste permiten peticiones de cualquier extensión de Chrome o Firefox, no solo de WebBrain, así que instala únicamente extensiones de confianza.',
      },
      control: {
        id: 'permissions',
        title: 'Permisos, seguridad y puntos abiertos',
        content: [
          '**La extensión pide un acceso amplio al navegador; encaja con un agente, pero merece una decisión consciente.** El manifiesto de Chrome de la versión 49.2.0 solicita acceso a todos los sitios y permisos como debugger, cookies, webRequest, downloads, lectura del portapapeles y captura de pestañas. Las preguntas frecuentes explican que el permiso debugger se usa para el Chrome DevTools Protocol.',
          'El desarrollador dice que WebBrain puede preguntar en cada sitio antes de una acción con consecuencias; el comando /dangerously-skip-permissions desactiva esa pregunta en todas partes. Su guía de seguridad advierte de que las páginas pueden contener texto pensado para manipular al agente y que las defensas reducen el riesgo sin hacer segura cualquier página. También indica que las claves de API de los proveedores, el texto de perfil para autocompletar y la memoria de usuario se guardan en texto plano en el navegador.',
          'Estos son los puntos que revisaríamos antes de usarla con cuentas privadas:',
        ],
        items: [
          'La sección de permisos de la política de privacidad menciona acceso a pestañas, scripting, el panel lateral y almacenamiento. No incluye varios permisos del manifiesto, como debugger o cookies.',
          'La política de privacidad dice que las claves de API de los proveedores nunca se envían a WebBrain. Las preguntas frecuentes describen un Cloud Sync opcional para suscriptores que sube una bóveda cifrada que puede incluir claves de API, y afirman que WebBrain no puede leerla.',
          'No encontramos una página de términos del servicio, y la política de privacidad no nombra empresa ni país; los contactos son las incidencias de GitHub y la web del desarrollador.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y suscripción a Compass',
        content: [
          '**La extensión es gratuita, de código abierto y, según el sitio web, no necesita cuenta.** Con un modelo local no pagas por petición; con tu propia clave en la nube, te factura ese proveedor.',
          'La guía de proveedores dice que Compass incluye una cuota diaria gratuita; no encontramos la cifra en las páginas leídas. Las preguntas frecuentes fijan el plan de pago en 5 US$ al mes por perfil de dispositivo y dicen que el uso es actualmente ilimitado con una política de uso razonable, mientras que la política de privacidad menciona también una cuota diaria de pago. La suscripción va ligada a un identificador del dispositivo, no a una cuenta de usuario, así que lee lo que dicen sobre cambiar de equipo antes de pagar.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'WebBrain frente a las alternativas',
        content: [
          'Estas cuatro fichas del directorio también llevan la IA al navegador, de formas distintas.',
        ],
        columns: [
          'App',
          'Formato',
          'Precio y licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: 'WebBrain',
            Formato: 'Extensión: Chrome, Firefox, Edge',
            'Precio y licencia': 'Gratis + modelo de pago, GPL-3.0+',
            'Diferencia clave': 'Alojado por defecto, local opcional',
          },
          {
            App: '[Nanobrowser](/es/power-local-llm/nanobrowser-review)',
            Formato: 'Extensión: Chrome, Edge',
            'Precio y licencia': 'Gratis, Apache-2.0',
            'Diferencia clave': 'Tú conectas tu propio modelo',
          },
          {
            App: '[BrowserOS](/es/power-local-llm/browseros-review)',
            Formato: 'Navegador propio basado en Chromium',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Diferencia clave': 'Un navegador entero, no un complemento',
          },
          {
            App: '[Page Assist](/es/local-llms/page-assist-review)',
            Formato: 'Panel lateral del navegador',
            'Precio y licencia': 'Gratis, MIT',
            'Diferencia clave': 'IA lateral para modelos locales',
          },
          {
            App: '[Browser Use](/es/power-local-llm/browser-use-review)',
            Formato: 'Biblioteca Python y CLI',
            'Precio y licencia': 'Biblioteca gratis, nube de pago; MIT',
            'Diferencia clave': 'Pensada para desarrolladores',
          },
        ],
        note: 'Los datos de las otras herramientas proceden de nuestras fichas del directorio y pueden cambiar; consulta cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Pueden Claude Code o Cursor usar WebBrain?',
            a: 'Sí, según el desarrollador: un servidor MCP aparte permite que los agentes de programación deleguen tareas en tu navegador Chromium con sesión iniciada, y requiere Node.js 20 o posterior. Según el desarrollador, las aprobaciones en el navegador siguen aplicándose, así que acota bien cada tarea.',
          },
          {
            q: '¿WebBrain se salta los muros de pago?',
            a: 'El desarrollador dice que no. Informa del muro de pago y de lo que pudo ver; en cambio, sí intenta cerrar los avisos de cookies habituales, dando preferencia a rechazar; según las preguntas frecuentes, si no ve claramente una opción de rechazo, acaba aceptando todo.',
          },
          {
            q: '¿Qué modelo local recomienda el desarrollador?',
            a: 'Las preguntas frecuentes citaban Qwen 3.6 35B a 21 de abril de 2026, con una RTX 5090 como ideal y una RTX 4090 a menudo suficiente con cuantización. Es la recomendación del desarrollador, no una medición nuestra.',
          },
          {
            q: '¿La ocultación en capturas mantiene mis datos privados?',
            a: 'No por sí sola. Según las preguntas frecuentes, viene desactivada, funciona solo en la medida de lo posible, puede dejar pasar una captura sin ocultar y no cubre el texto de la página que se envía al modelo.',
          },
          {
            q: '¿Qué es WebBrain Companion?',
            a: 'Una aplicación de escritorio aparte que ofrece un modelo local o conecta suscripciones de IA compatibles mediante una dirección en tu equipo. Con una suscripción, las peticiones siguen llegando a ese proveedor. Su página indica que la versión para macOS no está notarizada por Apple.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'WebBrain merece una prueba si quieres un agente de navegador de código abierto que también funcione con tu propio servidor de modelos. Empieza en un sitio sin riesgos, mantén activadas las aprobaciones y comprueba si tu modelo local maneja suficientemente bien las herramientas.',
          'No des por privada una instalación nueva: cambia de Compass, o al menos decide sobre «Help Improve», antes de usarla en páginas personales o de trabajo. Si los permisos amplios del navegador son un problema para ti, puede convenirte más un panel de chat sencillo.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de WebBrain](https://www.webbrain.one/) — resumen del producto y requisitos del navegador.',
          '[WebBrain en GitHub](https://github.com/webbrain-one/webbrain) — README, aviso de licencia y actividad.',
          '[Versión 49.2.0](https://github.com/webbrain-one/webbrain/releases/tag/49.2.0) — número y fecha de publicación.',
          '[Manifiesto de Chrome, 49.2.0](https://github.com/webbrain-one/webbrain/blob/49.2.0/src/chrome/manifest.json) — permisos solicitados.',
          '[Política de privacidad](https://www.webbrain.one/privacy) — tratamiento de datos, conservación y ajuste de entrenamiento.',
          '[Preguntas frecuentes](https://www.webbrain.one/docs/faq/) — suscripción, Cloud Sync, ocultación y modelo recomendado.',
          '[Guía de proveedores](https://www.webbrain.one/docs/providers/) — cuota gratuita de Compass y proveedores locales.',
          '[Guía de Ollama](https://www.webbrain.one/docs/ollama/) — configuración y solución de problemas.',
          '[Guía de seguridad](https://www.webbrain.one/docs/safety/) — modos, aprobaciones y almacenamiento.',
          '[WebBrain Companion](https://www.webbrain.one/companion/) — aplicación de escritorio y nota sobre macOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review) — otra extensión de agente de código abierto.',
          '[Reseña de BrowserOS](/es/power-local-llm/browseros-review) — un navegador Chromium con agente de IA integrado.',
          '[Reseña de Browser Use](/es/power-local-llm/browser-use-review) — automatización del navegador para desarrolladores.',
          '[El directorio completo de software para LLM locales](/es/directory) — más herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-29',
    dateModified: '2026-11-29',
    next_refresh_due: '2027-05-29',
    theme: 'Overview & Reference',
    heroImage: '/images/webbrain-review-hero-fr.webp',
    title: 'Test de WebBrain : un agent de navigateur open source avec option de modèle local',
    seoTitle: 'Avis WebBrain : agent de navigateur et IA locale',
    intro: 'WebBrain est une extension qui place un agent d’IA à côté de vos onglets. Cet avis montre ce qui change quand vous passez du modèle hébergé par défaut à un modèle local, ce que l’extension est autorisée à faire et les points à vérifier d’abord.',
    metaDescription: 'Avis WebBrain : agent de navigateur open source pour Chrome, Firefox et Edge. Hébergé par défaut, local avec Ollama ou llama.cpp. Non testé par nos soins.',
    twitterDescription: 'Avis WebBrain : un agent de navigateur open source. Le modèle par défaut est hébergé, le local est en option. Ce qui quitte votre navigateur.',
    audience: 'Les personnes qui veulent un agent d’IA dans leur navigateur et tiennent à savoir si le contenu des pages part vers un modèle hébergé ou reste sur leur ordinateur.',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'WebBrain review',
    targetKeywords: [
      'avis webbrain',
      'extension webbrain',
      'webbrain agent ia',
      'webbrain ollama',
      'agent navigateur ia locale',
      'agent navigateur open source',
    ],
    current_hardware_mentioned: [
      'Mac',
      'RTX 5090',
      'RTX 4090',
    ],
    leadAnswerBlock: '**WebBrain est un agent d’IA open source dans le panneau latéral du navigateur, au fonctionnement hybride : il peut utiliser un modèle local, mais le choix par défaut est le modèle hébergé de l’éditeur, WebBrain Compass.** Cet avis porte sur la version 49.2.0 et repose sur des pages publiques et des fichiers sources, sans prise en main.',
    quickAnswerTop: {
      fr: {
        question: 'WebBrain est-il une application d’IA locale ?',
        answer: 'Il peut l’être, mais pas dès l’installation : vous devez faire tourner un modèle sur votre ordinateur et le sélectionner.',
        bullets: [
          'Avant d’ouvrir une page sensible, vérifiez quel fournisseur est actif.',
          'Pour lire et résumer, restez dans le mode en lecture seule.',
          'Sous Firefox, attendez-vous à moins que ce qu’offre la version Chrome.',
        ],
        updatedDate: '2026-11-29',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Installer WebBrain',
        anchor: 'get-it',
      },
      {
        label: 'En un coup d’œil',
        anchor: 'at-a-glance',
      },
      {
        label: 'Ce qu’est WebBrain',
        anchor: 'what-is-webbrain',
      },
      {
        label: 'Local ou Compass',
        anchor: 'local-vs-compass',
      },
      {
        label: 'Configurer Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'Autorisations et points ouverts',
        anchor: 'permissions',
      },
      {
        label: 'Prix',
        anchor: 'pricing',
      },
      {
        label: 'Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'À lire aussi',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'WebBrain est un panneau latéral où une IA lit des pages web et, à votre demande, les manipule.',
          },
          {
            type: 'plain-terms',
            text: 'Vous choisissez l’IA qui réfléchit : une IA en ligne ou une IA qui tourne sur votre propre machine.',
          },
        ],
        items: [
          'Voie locale : connectez un serveur comme llama.cpp, Ollama ou LM Studio, sans clé d’API.',
          'Réglage des données : pour le modèle hébergé, l’amélioration des modèles est activée par défaut.',
          'Contrôle : un mode lecture seule existe et, selon l’éditeur, les actions à conséquences demandent par défaut votre accord.',
          'Code : public sur GitHub sous GPL-3.0-or-later.',
          'Coût : l’extension est gratuite ; le modèle hébergé propose aussi un abonnement payant.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Installer WebBrain',
        content: [
          '**WebBrain s’ajoute depuis la boutique de modules de votre navigateur : l’extension n’a donc pas à être compilée.** Un modèle local s’installe à part.',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Chrome / Chromium',
            Lien: '[Chrome Web Store](https://chromewebstore.google.com/detail/webbrain/ljhijonmfahplgbbacgcfnaihbjljhhb)',
          },
          {
            'Élément': 'Firefox',
            Lien: '[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/webbrain/)',
          },
          {
            'Élément': 'Edge (Windows uniquement)',
            Lien: '[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dfbioajafcijomhljabppcelecgdgfeo)',
          },
          {
            'Élément': 'Code source',
            Lien: '[GitHub](https://github.com/webbrain-one/webbrain)',
          },
          {
            'Élément': 'Site web',
            Lien: '[webbrain.one](https://www.webbrain.one/)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Lien: '[Politique de confidentialité de WebBrain](https://www.webbrain.one/privacy)',
          },
        ],
        note: 'Le site demande Chrome 116 ou plus récent, ou Firefox 140 ou plus récent, et précise que la version Edge ne fonctionne ni sur Mac ni sous Linux. Le README juge Firefox nettement plus limité que Chrome, notamment faute de Chrome DevTools Protocol. Aucun besoin en RAM ou VRAM n’est indiqué pour l’extension. N’ayant pas pu lire les fiches des boutiques, nous ne donnons ni note ni nombre d’utilisateurs.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En un coup d’œil',
        columns: [
          'Caractéristique',
          'WebBrain',
        ],
        rows: [
          {
            'Caractéristique': 'Version',
            WebBrain: '49.2.0, publiée le 21 novembre 2026',
          },
          {
            'Caractéristique': 'Dernière mise à jour',
            WebBrain: '29 novembre 2026 (dépôt)',
          },
          {
            'Caractéristique': 'Type',
            WebBrain: 'Extension de navigateur',
          },
          {
            'Caractéristique': 'Exécution',
            WebBrain: 'Hybride : hébergée par défaut ou locale',
          },
          {
            'Caractéristique': 'Compatible LLM locaux',
            WebBrain: 'Oui, selon le README',
          },
          {
            'Caractéristique': 'Navigue et agit sur les pages',
            WebBrain: 'Oui, selon le README',
          },
          {
            'Caractéristique': 'MCP',
            WebBrain: 'Oui, via un serveur MCP distinct',
          },
          {
            'Caractéristique': 'Licence',
            WebBrain: 'GPL-3.0-or-later',
          },
        ],
      },
      whatIs: {
        id: 'what-is-webbrain',
        title: 'Ce qu’est WebBrain',
        content: [
          '**C’est la couche « agent » ; le modèle vient du fournisseur que vous choisissez.** Le projet est attribué à Emre Sokullu et à des contributeurs. Il propose trois modes : Ask lit ; Act clique, saisit, navigue et remplit des formulaires ; Dev ajoute des outils de débogage de pages. Selon le README, il reste en mode Ask sauf si votre message demande une action dans le navigateur, et vous pouvez imposer un mode avec /ask, /act ou /dev.',
          'Parmi les fonctions décrites par l’éditeur :',
        ],
        items: [
          'La lecture du texte, des formulaires, des tableaux et des PDF de la page en cours.',
          'Un plan facultatif que vous approuvez avant que l’agent agisse.',
          'Des tâches en plusieurs étapes, limitées par défaut à 130, réglables jusqu’à 195.',
          'Des workflows enregistrés, des tâches planifiées et une commande watch qui vérifie une page à répétition.',
          'Un mode vision basé sur des captures d’écran, pour les modèles acceptant les images.',
        ],
      },
      localCloud: {
        id: 'local-vs-compass',
        title: 'Local ou Compass : ce qui quitte votre navigateur',
        content: [
          '**Avec un fournisseur local, la politique de confidentialité indique que les requêtes au modèle restent sur votre appareil et que WebBrain ne les collecte pas.** Avec votre propre clé d’API cloud, elles vont, selon ce texte, directement chez ce fournisseur. Les sites que vous visitez ou manipulez reçoivent toujours ce que leur envoie votre navigateur, et des skills facultatifs peuvent contacter d’autres services.',
          '**Avec Compass, le choix par défaut, vos messages, le contenu des pages, les captures et les actions de l’agent sont envoyés au serveur de WebBrain, puis à OpenRouter et à un fournisseur de modèles.** La politique, datée du 16 juillet 2026, indique que « Help Improve WebBrain » est activé par défaut : les textes et interactions d’outils Compass éligibles peuvent être conservés et servir à évaluer et entraîner des modèles. Vous pouvez le désactiver dans Settings → Advanced. Elle précise que les données des captures ne sont pas conservées dans la base d’amélioration, que les interactions brutes sont gardées 12 mois au plus et les données désidentifiées jusqu’à 5 ans. Elle décrit aussi une copie de contrôle dans un journal OpenRouter, avec une durée minimale documentée de trois mois.',
          'Selon la politique, désactiver le réglage empêche l’ajout de nouveaux contenus d’interaction, mais certaines métadonnées restent traitées pour faire fonctionner le service. Pour les fournisseurs locaux et les clés personnelles, le README indique que l’option distincte « Share queries for research » est désactivée par défaut. Pour travailler hors ligne, l’éditeur conseille des modèles locaux aussi pour les fonctions de vision et de décision.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Utiliser WebBrain avec Ollama',
        content: [
          '**Le guide Ollama de l’éditeur utilise le point de terminaison local compatible OpenAI et demande un réglage serveur supplémentaire.** Ces étapes résument le guide ; nous ne les avons pas exécutées.',
        ],
        numberedItems: [
          'Téléchargez un modèle qui gère de façon fiable les appels d’outils. Le guide conseille une fenêtre de contexte d’au moins 16k tokens.',
          'Fermez toute application Ollama occupant déjà le port 11434, puis lancez le serveur avec `OLLAMA_ORIGINS="chrome-extension://*,moz-extension://*" ollama serve`.',
          'Dans WebBrain, ouvrez Settings → Models → LLM et choisissez la carte Ollama (Local).',
          'Saisissez `http://localhost:11434/v1` et le nom exact du modèle.',
          'Enregistrez, lancez Test Connection, puis choisissez Set Active.',
        ],
        note: 'Si WebBrain reçoit une erreur 403 alors qu’une requête en terminal fonctionne, le guide renvoie au réglage des origines d’extension. Le README cite aussi llama.cpp, LM Studio, vLLM, Jan, LocalAI et GPT4All comme serveurs locaux. Les caractères génériques de ce réglage autorisent les requêtes de toute extension Chrome ou Firefox, et pas seulement de WebBrain : n’installez que des extensions de confiance.',
      },
      control: {
        id: 'permissions',
        title: 'Autorisations, sécurité et points ouverts',
        content: [
          '**L’extension demande un accès étendu au navigateur ; c’est cohérent pour un agent, mais cela mérite une décision réfléchie.** Le manifeste Chrome de la version 49.2.0 demande l’accès à tous les sites et des autorisations telles que debugger, cookies, webRequest, downloads, la lecture du presse-papiers et la capture d’onglet. La FAQ explique que l’autorisation debugger sert au Chrome DevTools Protocol.',
          'L’éditeur indique que WebBrain peut demander votre accord site par site avant une action à conséquences ; la commande /dangerously-skip-permissions supprime cette demande partout. Son guide de sécurité signale que des pages peuvent contenir du texte destiné à manipuler l’agent et que les protections réduisent le risque sans rendre chaque page sûre. Il précise aussi que les clés d’API des fournisseurs, le texte de profil pour le remplissage automatique et la mémoire utilisateur sont stockés en clair dans le navigateur.',
          'Voici les points que nous vérifierions avant de l’utiliser avec des comptes privés :',
        ],
        items: [
          'La section de la politique de confidentialité consacrée aux autorisations cite l’accès aux onglets, le scripting, le panneau latéral et le stockage. Plusieurs autorisations du manifeste, comme debugger ou cookies, n’y figurent pas.',
          'La politique de confidentialité affirme que les clés d’API des fournisseurs ne sont jamais envoyées à WebBrain. La FAQ décrit un Cloud Sync facultatif pour les abonnés, qui téléverse un coffre chiffré pouvant contenir des clés d’API, et indique que WebBrain ne peut pas le lire.',
          'Nous n’avons trouvé aucune page de conditions d’utilisation, et la politique de confidentialité ne nomme ni société ni pays ; les contacts sont les tickets GitHub et le site du développeur.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et abonnement Compass',
        content: [
          '**L’extension est gratuite, open source et, selon le site, ne demande pas de compte.** Avec un modèle local, aucun frais par requête ; avec votre propre clé cloud, c’est ce fournisseur qui facture.',
          'Selon le guide des fournisseurs, Compass comprend un quota quotidien gratuit ; nous n’en avons pas trouvé le volume sur les pages lues. La FAQ fixe l’offre payante à 5 US$ par mois et par profil d’appareil et présente l’usage comme actuellement illimité sous une règle d’usage raisonnable, tandis que la politique de confidentialité évoque aussi un quota quotidien payant. L’abonnement est lié à un identifiant d’appareil et non à un compte utilisateur : lisez la FAQ sur le changement d’appareil avant de payer.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'WebBrain face aux alternatives',
        content: [
          'Ces quatre fiches de l’annuaire font aussi entrer l’IA dans le navigateur, sous différentes formes.',
        ],
        columns: [
          'Appli',
          'Forme',
          'Prix et licence',
          'Différence clé',
        ],
        rows: [
          {
            Appli: 'WebBrain',
            Forme: 'Extension : Chrome, Firefox, Edge',
            'Prix et licence': 'Gratuit + modèle payant, GPL-3.0+',
            'Différence clé': 'Hébergé par défaut, local en option',
          },
          {
            Appli: '[Nanobrowser](/fr/power-local-llm/nanobrowser-review)',
            Forme: 'Extension : Chrome, Edge',
            'Prix et licence': 'Gratuit, Apache-2.0',
            'Différence clé': 'Vous branchez votre propre modèle',
          },
          {
            Appli: '[BrowserOS](/fr/power-local-llm/browseros-review)',
            Forme: 'Navigateur à part basé sur Chromium',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Différence clé': 'Un navigateur complet, pas un module',
          },
          {
            Appli: '[Page Assist](/fr/local-llms/page-assist-review)',
            Forme: 'Panneau latéral du navigateur',
            'Prix et licence': 'Gratuit, MIT',
            'Différence clé': 'IA latérale pour modèles locaux',
          },
          {
            Appli: '[Browser Use](/fr/power-local-llm/browser-use-review)',
            Forme: 'Bibliothèque Python et CLI',
            'Prix et licence': 'Bibliothèque gratuite, cloud payant ; MIT',
            'Différence clé': 'Destiné aux développeurs',
          },
        ],
        note: 'Les informations sur les autres outils viennent de nos fiches d’annuaire et peuvent évoluer ; vérifiez auprès de chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Claude Code ou Cursor peuvent-ils utiliser WebBrain ?',
            a: 'Oui, selon l’éditeur : un serveur MCP distinct permet aux agents de code de confier des tâches à votre navigateur Chromium déjà connecté à vos comptes, avec Node.js 20 ou plus récent. L’éditeur dit que les demandes d’accord dans le navigateur s’appliquent toujours : délimitez donc bien chaque tâche.',
          },
          {
            q: 'WebBrain contourne-t-il les paywalls ?',
            a: 'L’éditeur dit que non. L’outil signale le paywall et ce qu’il a pu voir ; il tente en revanche de fermer les bannières de cookies courantes, en privilégiant le refus. Selon la FAQ, si aucune option de refus n’est clairement visible, il finit par tout accepter.',
          },
          {
            q: 'Quel modèle local l’éditeur recommande-t-il ?',
            a: 'La FAQ citait Qwen 3.6 35B au 21 avril 2026, avec une RTX 5090 comme idéale et une RTX 4090 souvent suffisante avec quantification. C’est la recommandation de l’éditeur, pas un benchmark de notre part.',
          },
          {
            q: 'Le masquage des captures protège-t-il mes données ?',
            a: 'Pas à lui seul. Selon la FAQ, il est désactivé par défaut, fonctionne sans garantie de résultat, peut laisser passer une capture non masquée et ne couvre pas le texte de page envoyé au modèle.',
          },
          {
            q: 'Qu’est-ce que WebBrain Companion ?',
            a: 'Une application de bureau distincte qui propose un modèle local ou relie des abonnements d’IA pris en charge via une adresse sur votre ordinateur. Avec un abonnement, les requêtes parviennent toujours à ce fournisseur. Sa page indique que la version macOS n’est pas notarisée par Apple.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'WebBrain mérite un coup d’œil si vous cherchez un agent de navigateur open source capable aussi de fonctionner avec votre propre serveur de modèles. Commencez sur un site sans enjeu, laissez les demandes d’accord activées et voyez si votre modèle local gère assez bien les appels d’outils.',
          'Ne considérez pas une installation neuve comme privée : quittez Compass, ou décidez au moins du réglage « Help Improve », avant de l’utiliser sur des pages personnelles ou professionnelles. Si des autorisations étendues sont rédhibitoires, un simple panneau de discussion vous conviendra peut-être mieux.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de WebBrain](https://www.webbrain.one/) — présentation du produit, navigateurs requis.',
          '[WebBrain sur GitHub](https://github.com/webbrain-one/webbrain) — README, notice de licence, activité.',
          '[Version 49.2.0](https://github.com/webbrain-one/webbrain/releases/tag/49.2.0) — numéro et date de publication.',
          '[Manifeste Chrome, 49.2.0](https://github.com/webbrain-one/webbrain/blob/49.2.0/src/chrome/manifest.json) — autorisations demandées.',
          '[Politique de confidentialité](https://www.webbrain.one/privacy) — traitement des données, conservation, réglage d’entraînement.',
          '[FAQ](https://www.webbrain.one/docs/faq/) — abonnement, Cloud Sync, masquage, modèle conseillé.',
          '[Guide des fournisseurs](https://www.webbrain.one/docs/providers/) — quota gratuit Compass, fournisseurs locaux.',
          '[Guide Ollama](https://www.webbrain.one/docs/ollama/) — configuration et dépannage.',
          '[Guide de sécurité](https://www.webbrain.one/docs/safety/) — modes, demandes d’accord, stockage.',
          '[WebBrain Companion](https://www.webbrain.one/companion/) — application de bureau et note macOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Nanobrowser](/fr/power-local-llm/nanobrowser-review) — une autre extension d’agent open source.',
          '[Avis BrowserOS](/fr/power-local-llm/browseros-review) — un navigateur Chromium avec agent d’IA intégré.',
          '[Avis Browser Use](/fr/power-local-llm/browser-use-review) — l’automatisation du navigateur pour les développeurs.',
          '[L’annuaire complet des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-29',
    dateModified: '2026-11-29',
    next_refresh_due: '2027-05-29',
    theme: 'Overview & Reference',
    heroImage: '/images/webbrain-review-hero-ja.webp',
    title: 'WebBrainレビュー：ローカルモデルも選べるオープンソースのブラウザエージェント',
    seoTitle: 'WebBrainレビュー：ローカルAI対応のブラウザエージェント',
    intro: 'WebBrainは、タブの横にAIエージェントを置くブラウザ拡張機能です。このレビューでは、初期設定のホスト型モデルからローカルモデルに切り替えると何が変わるのか、拡張機能に何が許可されるのか、先に確認すべき点を整理します。',
    metaDescription: 'WebBrainレビュー：Chrome・Firefox・Edge向けのオープンソースのブラウザエージェント。初期設定はホスト型で、OllamaなどでローカルAIも利用可能。当サイトでは実機未検証です。',
    twitterDescription: 'WebBrainレビュー：オープンソースのブラウザエージェント。初期モデルはホスト型で、ローカルモデルは任意です。何がブラウザの外に出るのかを確認します。',
    audience: 'ブラウザでAIエージェントを使いたく、ページの内容がホスト型モデルに送られるのか自分のパソコンに残るのかを重視する人。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'WebBrain review',
    targetKeywords: [
      'webbrain レビュー',
      'webbrain 拡張機能',
      'webbrain AIエージェント',
      'webbrain ollama',
      'ローカルAI ブラウザエージェント',
      'オープンソース ブラウザエージェント',
    ],
    current_hardware_mentioned: [
      'Mac',
      'RTX 5090',
      'RTX 4090',
    ],
    leadAnswerBlock: '**WebBrainはブラウザのサイドパネルで動くオープンソースのAIエージェントで、構成はハイブリッドです。ローカルモデルも使えますが、初期設定は開発元のホスト型モデル「WebBrain Compass」です。** このレビューはバージョン49.2.0が対象で、公開ページとソースファイルに基づくもので、実際の動作検証はしていません。',
    quickAnswerTop: {
      ja: {
        question: 'WebBrainはローカルAIアプリですか？',
        answer: 'ローカルで使うことはできますが、導入直後はそうではありません。自分のパソコンでモデルを動かし、選択する必要があります。',
        bullets: [
          '機密性のあるページを開く前に、有効なプロバイダーを確認してください。',
          '読むことや要約には、読み取り専用モードのまま使いましょう。',
          'FirefoxではChrome版ほどの機能は期待しないでください。',
        ],
        updatedDate: '2026-11-29',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'WebBrainの入手',
        anchor: 'get-it',
      },
      {
        label: '早わかり',
        anchor: 'at-a-glance',
      },
      {
        label: 'WebBrainとは',
        anchor: 'what-is-webbrain',
      },
      {
        label: 'ローカルとCompass',
        anchor: 'local-vs-compass',
      },
      {
        label: 'Ollamaの設定',
        anchor: 'ollama-setup',
      },
      {
        label: '権限と未解決の点',
        anchor: 'permissions',
      },
      {
        label: '料金',
        anchor: 'pricing',
      },
      {
        label: '代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '結論',
        anchor: 'verdict',
      },
      {
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'WebBrainは、AIがウェブページを読み、頼めば操作もするサイドパネルです。',
          },
          {
            type: 'plain-terms',
            text: '考える役のAIは自分で選びます。インターネット上のAIか、自分のパソコンで動くAIです。',
          },
        ],
        items: [
          'ローカル利用：llama.cpp、Ollama、LM StudioなどのサーバーにAPIキーなしで接続できます。',
          'データ設定：ホスト型モデルでは、モデル改善への利用が初期状態でオンです。',
          '操作の管理：読み取り専用モードがあり、開発元によると影響の大きい操作は初期設定で承認が必要です。',
          'コード：GitHubでGPL-3.0-or-laterとして公開されています。',
          '費用：拡張機能は無料で、ホスト型モデルには有料サブスクリプションもあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'WebBrainの入手',
        content: [
          '**WebBrainはブラウザのアドオンストアから追加するため、拡張機能を自分でビルドする必要はありません。** ローカルモデルは別途インストールします。',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': 'Chrome / Chromium',
            'リンク': '[Chrome Web Store](https://chromewebstore.google.com/detail/webbrain/ljhijonmfahplgbbacgcfnaihbjljhhb)',
          },
          {
            '項目': 'Firefox',
            'リンク': '[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/webbrain/)',
          },
          {
            '項目': 'Edge（Windowsのみ）',
            'リンク': '[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dfbioajafcijomhljabppcelecgdgfeo)',
          },
          {
            '項目': 'ソースコード',
            'リンク': '[GitHub](https://github.com/webbrain-one/webbrain)',
          },
          {
            '項目': '公式サイト',
            'リンク': '[webbrain.one](https://www.webbrain.one/)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[WebBrainのプライバシーポリシー](https://www.webbrain.one/privacy)',
          },
        ],
        note: '公式サイトはChrome 116以降またはFirefox 140以降を要件とし、Edge版はMacとLinuxでは動作しないとしています。READMEは、Chrome DevTools Protocolがないことなどから、FirefoxはChromeより明らかに機能が弱いと説明しています。拡張機能のRAM・VRAM要件は記載されていません。ストアの掲載ページは読めなかったため、評価やユーザー数は記載しません。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '早わかり',
        columns: [
          '項目',
          'WebBrain',
        ],
        rows: [
          {
            '項目': 'バージョン',
            WebBrain: '49.2.0（2026年11月21日公開）',
          },
          {
            '項目': '開発の最終更新',
            WebBrain: '2026年11月29日（リポジトリ）',
          },
          {
            '項目': '種類',
            WebBrain: 'ブラウザ拡張機能',
          },
          {
            '項目': '動作方式',
            WebBrain: 'ハイブリッド：初期はホスト型、ローカルも可',
          },
          {
            '項目': 'ローカルLLM対応',
            WebBrain: '対応（READMEによる）',
          },
          {
            '項目': 'ページの閲覧と操作',
            WebBrain: '対応（READMEによる）',
          },
          {
            '項目': 'MCP',
            WebBrain: '別のMCPサーバーで対応',
          },
          {
            '項目': 'ライセンス',
            WebBrain: 'GPL-3.0-or-later',
          },
        ],
      },
      whatIs: {
        id: 'what-is-webbrain',
        title: 'WebBrainとは',
        content: [
          '**WebBrainはエージェント部分で、モデルは選んだプロバイダーが提供します。** 制作者はEmre Sokulluとコントリビューターとされています。モードは3つで、Askは読み取り、Actはクリック・入力・ページ移動・フォーム記入、Devはページのデバッグ用ツールを追加します。READMEによると、メッセージがブラウザでの操作を求めない限りAskのままで、/ask、/act、/devでモードを指定することもできます。',
          '開発元が挙げる主な機能：',
        ],
        items: [
          '表示中のページの本文、フォーム、表、PDFの読み取り。',
          'エージェントが動く前に承認できる、任意の実行計画。',
          '複数ステップの自動実行（初期上限130ステップ、最大195まで変更可能）。',
          'ワークフローの保存、予約タスク、ページを繰り返し確認するwatchコマンド。',
          '画像入力に対応したモデル向けの、スクリーンショットを使うビジョンモード。',
        ],
      },
      localCloud: {
        id: 'local-vs-compass',
        title: 'ローカルとCompass：ブラウザの外に出るもの',
        content: [
          '**ローカルのプロバイダーを使う場合、プライバシーポリシーによると、モデルへのリクエストは端末内にとどまり、WebBrainは収集しません。** 自分のクラウドAPIキーを使う場合は、そのプロバイダーに直接送られるとされています。閲覧・操作するウェブサイトにはブラウザが送る情報が引き続き届き、任意のスキルは外部サービスに接続する場合があります。',
          '**初期設定のCompassでは、入力内容、ページの内容、スクリーンショット、エージェントの操作がWebBrainのサーバーに送られ、さらにOpenRouterと上流のモデル提供元に転送されます。** 2026年7月16日付のポリシーによると、「Help Improve WebBrain」は初期状態でオンで、対象となるCompassのテキストやツールのやり取りは保存され、モデルの評価や学習に使われることがあります。Settings → Advancedでオフにできます。スクリーンショットのデータは改善用データベースに保存せず、生のやり取りは最長12か月、個人を特定できないよう処理したデータは最長5年保持するとしています。OpenRouterのログに確認用コピーが残り、保持期間は文書上最低3か月とも説明されています。',
          'ポリシーによると、オフにすると新しいやり取りの内容は追加されなくなりますが、サービス運営のために一部のメタデータは引き続き処理されます。READMEによると、ローカルや自分のキーを使う場合の別の設定「Share queries for research」は初期状態でオフです。オフラインで使うには、画像認識や判断の機能にもローカルモデルを使うよう開発元は案内しています。',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'OllamaでWebBrainを使う',
        content: [
          '**開発元のOllamaガイドはローカルのOpenAI互換エンドポイントを使い、サーバー側の設定が1つ追加で必要です。** 以下はガイドの要約で、当サイトでは実行していません。',
        ],
        numberedItems: [
          'ツール呼び出しを安定して扱えるモデルを取得します。ガイドはコンテキスト長16kトークン以上を勧めています。',
          'ポート11434を使用中のOllamaアプリを終了し、`OLLAMA_ORIGINS="chrome-extension://*,moz-extension://*" ollama serve` でサーバーを起動します。',
          'WebBrainでSettings → Models → LLMを開き、Ollama (Local)のカードを選びます。',
          '`http://localhost:11434/v1` と正確なモデル名を入力します。',
          '保存してTest Connectionを実行し、Set Activeを選びます。',
        ],
        note: 'ターミナルからのリクエストは通るのにWebBrainで403エラーになる場合、ガイドは拡張機能のオリジン設定を確認するよう案内しています。READMEはローカルサーバーとしてllama.cpp、LM Studio、vLLM、Jan、LocalAI、GPT4Allも挙げています。この設定のワイルドカードは、WebBrainだけでなくすべてのChrome・Firefox拡張機能からのリクエストを許可します。信頼できる拡張機能だけをインストールしてください。',
      },
      control: {
        id: 'permissions',
        title: '権限・安全性・未解決の点',
        content: [
          '**この拡張機能は広いブラウザアクセスを要求します。エージェントとしては自然ですが、納得したうえで判断すべきです。** バージョン49.2.0のChrome用マニフェストは、すべてのサイトへのアクセスに加え、debugger、cookies、webRequest、downloads、クリップボードの読み取り、タブのキャプチャなどの権限を要求します。FAQによると、debugger権限はChrome DevTools Protocolのために使われます。',
          '開発元によると、WebBrainは影響の大きい操作の前にサイトごとに確認できます。/dangerously-skip-permissionsコマンドは、この確認をすべてのサイトで無効にします。安全ガイドは、ページにエージェントを操ろうとする文章が含まれる可能性があり、防御策はリスクを下げるもののすべてのページを安全にするわけではないとしています。また、プロバイダーのAPIキー、自動入力用のプロフィール文、ユーザーメモリは、ブラウザのストレージに平文で保存されると説明しています。',
          'プライベートなアカウントで使う前に確認したい点は次のとおりです。',
        ],
        items: [
          'プライバシーポリシーの権限の項目に挙がっているのは、タブへのアクセス、スクリプト実行、サイドパネル、ストレージです。debuggerやcookiesなど、マニフェストにある複数の権限は記載されていません。',
          'プライバシーポリシーは、プロバイダーのAPIキーがWebBrainに送られることはないとしています。一方FAQは、加入者向けの任意機能Cloud Syncが、APIキーを含みうる暗号化された保管データをアップロードすると説明し、WebBrainはその中身を読めないとしています。',
          '利用規約のページは見つからず、プライバシーポリシーには会社名も国名もありません。連絡先はGitHubのIssuesと開発者のウェブサイトです。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '料金とCompassのサブスクリプション',
        content: [
          '**拡張機能は無料のオープンソースで、公式サイトによるとアカウントは不要です。** ローカルモデルならリクエストごとの料金はかからず、自分のクラウドキーを使う場合はそのプロバイダーから請求されます。',
          'プロバイダーのガイドによると、Compassには1日分の無料枠がありますが、確認したページでは量の記載が見つかりませんでした。FAQは有料プランを端末プロファイルごとに月額5米ドルとし、現在はフェアユース方針の範囲で利用無制限としています。一方プライバシーポリシーは、有料の1日あたりの利用枠にも触れています。契約はユーザーアカウントではなく端末の識別子にひも付くため、支払う前にFAQの端末変更の説明を確認してください。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'WebBrainと代替ツールの比較',
        content: [
          'ディレクトリ掲載の次の4つも、形は異なりますがブラウザでAIを使えます。',
        ],
        columns: [
          'アプリ',
          '形態',
          '料金とライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'WebBrain',
            '形態': '拡張機能：Chrome・Firefox・Edge',
            '料金とライセンス': '無料＋有料モデル、GPL-3.0+',
            '主な違い': '初期はホスト型、ローカルは任意',
          },
          {
            'アプリ': '[Nanobrowser](/ja/power-local-llm/nanobrowser-review)',
            '形態': '拡張機能：Chrome・Edge',
            '料金とライセンス': '無料、Apache-2.0',
            '主な違い': '自分のモデルを接続する',
          },
          {
            'アプリ': '[BrowserOS](/ja/power-local-llm/browseros-review)',
            '形態': 'Chromiumベースの独自ブラウザ',
            '料金とライセンス': '無料、AGPL-3.0',
            '主な違い': 'アドオンではなくブラウザ本体',
          },
          {
            'アプリ': '[Page Assist](/ja/local-llms/page-assist-review)',
            '形態': 'ブラウザのサイドバー',
            '料金とライセンス': '無料、MIT',
            '主な違い': 'ローカルモデル向けのサイドバーAI',
          },
          {
            'アプリ': '[Browser Use](/ja/power-local-llm/browser-use-review)',
            '形態': 'Pythonライブラリ・CLI',
            '料金とライセンス': 'ライブラリ無料・クラウド有料、MIT',
            '主な違い': '開発者向け',
          },
        ],
        note: '他ツールの情報は当サイトのディレクトリ掲載内容に基づき、変わる可能性があります。各プロジェクトで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Claude CodeやCursorからWebBrainを使えますか？',
            a: '開発元によると使えます。別のMCPサーバーを通じて、コーディングエージェントがログイン済みのChromium系ブラウザに作業を任せられ、Node.js 20以降が必要です。ブラウザ内の承認確認は引き続き適用されるとのことなので、作業範囲は狭く指定してください。',
          },
          {
            q: 'WebBrainはペイウォールを回避しますか？',
            a: '開発元は回避しないとしています。ペイウォールがあることと読めた範囲を伝えます。一方、一般的なCookieバナーは拒否を優先して閉じようとします。FAQによると、拒否の選択肢がはっきり見えない場合は「すべて同意」を選びます。',
          },
          {
            q: '開発元はどのローカルモデルを勧めていますか？',
            a: 'FAQは2026年4月21日時点でQwen 3.6 35Bを挙げ、RTX 5090が理想的で、RTX 4090も量子化すれば使えることが多いとしています。これは開発元の推奨で、当サイトの計測ではありません。',
          },
          {
            q: 'スクリーンショットの墨消しでデータは守られますか？',
            a: 'それだけでは守れません。FAQによると初期状態はオフで、処理は可能な範囲にとどまり、墨消しされないまま送られる場合があり、モデルに送るページの本文は対象外です。',
          },
          {
            q: 'WebBrain Companionとは何ですか？',
            a: 'ローカルモデルを提供したり、対応するAIサブスクリプションをパソコン上のアドレス経由で接続したりする別のデスクトップアプリです。サブスクリプションを使う場合、リクエストはその提供元に届きます。製品ページによると、macOS版はAppleの公証を受けていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          '自分のモデルサーバーでも動かせるオープンソースのブラウザエージェントを探しているなら、WebBrainは試す価値があります。まずは影響の少ないサイトで始め、承認確認はオンのまま、ローカルモデルがツール呼び出しを十分に扱えるか確かめてください。',
          '導入直後の状態をプライベートだと考えないでください。個人用や仕事用のページで使う前に、Compassから切り替えるか、少なくとも「Help Improve」の設定を決めましょう。広いブラウザ権限が受け入れられない場合は、より単純なチャット用サイドバーが合うかもしれません。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[WebBrain公式サイト](https://www.webbrain.one/) — 製品概要と対応ブラウザ。',
          '[GitHubのWebBrain](https://github.com/webbrain-one/webbrain) — README、ライセンス表記、開発状況。',
          '[リリース49.2.0](https://github.com/webbrain-one/webbrain/releases/tag/49.2.0) — バージョンと公開日。',
          '[Chromeマニフェスト（49.2.0）](https://github.com/webbrain-one/webbrain/blob/49.2.0/src/chrome/manifest.json) — 要求される権限。',
          '[プライバシーポリシー](https://www.webbrain.one/privacy) — データの扱い、保持期間、学習利用の設定。',
          '[FAQ](https://www.webbrain.one/docs/faq/) — 契約、Cloud Sync、墨消し、推奨モデル。',
          '[プロバイダーガイド](https://www.webbrain.one/docs/providers/) — Compassの無料枠とローカルプロバイダー。',
          '[Ollamaガイド](https://www.webbrain.one/docs/ollama/) — 設定手順とトラブル対応。',
          '[安全ガイド](https://www.webbrain.one/docs/safety/) — モード、承認確認、データ保存。',
          '[WebBrain Companion](https://www.webbrain.one/companion/) — デスクトップアプリとmacOSの注記。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Nanobrowserレビュー](/ja/power-local-llm/nanobrowser-review) — 別のオープンソース拡張型エージェント。',
          '[BrowserOSレビュー](/ja/power-local-llm/browseros-review) — AIエージェント内蔵のChromiumブラウザ。',
          '[Browser Useレビュー](/ja/power-local-llm/browser-use-review) — 開発者向けのブラウザ自動化。',
          '[ローカルLLMソフトウェア総合ディレクトリ](/ja/directory) — ほかのローカルAIツール。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-29',
    dateModified: '2026-11-29',
    next_refresh_due: '2027-05-29',
    theme: 'Overview & Reference',
    heroImage: '/images/webbrain-review-hero-zh.webp',
    title: 'WebBrain评测：可选本地模型的开源浏览器智能体',
    seoTitle: 'WebBrain评测：支持本地模型的开源浏览器智能体扩展',
    intro: 'WebBrain 是一款浏览器扩展，在标签页旁放置一个 AI 智能体。本评测说明从默认的托管模型切换到本地模型会有哪些变化、该扩展被允许做什么，以及使用前应先核实的要点。',
    metaDescription: 'WebBrain评测：适用于 Chrome、Firefox 和 Edge 的开源浏览器智能体。默认使用托管模型，也可通过 Ollama 或 llama.cpp 使用本地模型。我们未做实机测试。',
    twitterDescription: 'WebBrain评测：开源浏览器智能体。默认模型为托管服务，本地模型为可选项。看看哪些数据会离开浏览器，使用前该核实什么。',
    audience: '想在浏览器里使用 AI 智能体，并且在意网页内容是发送给托管模型还是留在自己电脑上的用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'WebBrain review',
    targetKeywords: [
      'webbrain 评测',
      'webbrain 扩展',
      'webbrain AI 智能体',
      'webbrain ollama',
      '本地AI浏览器智能体',
      '开源浏览器智能体',
    ],
    current_hardware_mentioned: [
      'Mac',
      'RTX 5090',
      'RTX 4090',
    ],
    leadAnswerBlock: '**WebBrain 是运行在浏览器侧边栏中的开源 AI 智能体，采用混合模式：它可以使用本地模型，但默认使用开发者的托管模型 WebBrain Compass。** 本评测针对 49.2.0 版，依据公开页面和源代码文件撰写，并未实际上手测试。',
    quickAnswerTop: {
      zh: {
        question: 'WebBrain 是本地 AI 应用吗？',
        answer: '可以是，但并非安装后就是：你需要在自己的电脑上运行模型并选中它。',
        bullets: [
          '打开敏感页面之前，先确认当前启用的是哪个提供商。',
          '只做阅读和总结时，请停留在只读模式。',
          '如果使用 Firefox，功能预期应低于 Chrome 版。',
        ],
        updatedDate: '2026-11-29',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '获取 WebBrain',
        anchor: 'get-it',
      },
      {
        label: '一览',
        anchor: 'at-a-glance',
      },
      {
        label: 'WebBrain 是什么',
        anchor: 'what-is-webbrain',
      },
      {
        label: '本地与 Compass',
        anchor: 'local-vs-compass',
      },
      {
        label: '设置 Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: '权限与待核实事项',
        anchor: 'permissions',
      },
      {
        label: '价格',
        anchor: 'pricing',
      },
      {
        label: '替代工具',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'WebBrain 是一个侧边栏，AI 在其中阅读网页，并在你要求时操作网页。',
          },
          {
            type: 'plain-terms',
            text: '由哪个 AI 来思考由你决定：网络上的 AI，或运行在你自己电脑上的 AI。',
          },
        ],
        items: [
          '本地方式：连接 llama.cpp、Ollama 或 LM Studio 等服务器，无需 API 密钥。',
          '数据设置：使用托管模型时，“用于改进模型”默认开启。',
          '操作控制：提供只读模式；开发者称，有实际后果的操作默认需要你批准。',
          '代码：在 GitHub 上以 GPL-3.0-or-later 公开。',
          '费用：扩展免费；托管模型另有付费订阅。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取 WebBrain',
        content: [
          '**WebBrain 从浏览器的扩展商店安装，因此扩展本身无需自行构建。** 本地模型需要另外安装。',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': 'Chrome / Chromium',
            '链接': '[Chrome Web Store](https://chromewebstore.google.com/detail/webbrain/ljhijonmfahplgbbacgcfnaihbjljhhb)',
          },
          {
            '项目': 'Firefox',
            '链接': '[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/webbrain/)',
          },
          {
            '项目': 'Edge（仅限 Windows）',
            '链接': '[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dfbioajafcijomhljabppcelecgdgfeo)',
          },
          {
            '项目': '源代码',
            '链接': '[GitHub](https://github.com/webbrain-one/webbrain)',
          },
          {
            '项目': '官方网站',
            '链接': '[webbrain.one](https://www.webbrain.one/)',
          },
          {
            '项目': '隐私政策',
            '链接': '[WebBrain 隐私政策](https://www.webbrain.one/privacy)',
          },
        ],
        note: '官网要求 Chrome 116 或更高版本，或 Firefox 140 或更高版本，并说明 Edge 版无法在 Mac 或 Linux 上运行。README 称 Firefox 版明显弱于 Chrome 版，例如缺少 Chrome DevTools Protocol。页面未说明扩展本身的内存或显存要求。我们未能读取各商店页面，因此不列出评分或用户数。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '一览',
        columns: [
          '项目',
          'WebBrain',
        ],
        rows: [
          {
            '项目': '版本',
            WebBrain: '49.2.0，2026年11月21日发布',
          },
          {
            '项目': '项目最近更新',
            WebBrain: '2026年11月29日（代码仓库）',
          },
          {
            '项目': '类型',
            WebBrain: '浏览器扩展',
          },
          {
            '项目': '运行方式',
            WebBrain: '混合：默认托管，也可本地',
          },
          {
            '项目': '支持本地 LLM',
            WebBrain: '支持（据 README）',
          },
          {
            '项目': '可浏览并操作网页',
            WebBrain: '支持（据 README）',
          },
          {
            '项目': 'MCP',
            WebBrain: '支持，需单独的 MCP 服务器',
          },
          {
            '项目': '许可证',
            WebBrain: 'GPL-3.0-or-later',
          },
        ],
      },
      whatIs: {
        id: 'what-is-webbrain',
        title: 'WebBrain 是什么',
        content: [
          '**它是智能体这一层，模型来自你选择的提供商。** 项目署名为 Emre Sokullu 及贡献者。它有三种模式：Ask 负责阅读；Act 可点击、输入、跳转和填写表单；Dev 增加网页调试工具。据 README，除非你的消息要求在浏览器中执行操作，否则它会保持在 Ask 模式；你也可以用 /ask、/act 或 /dev 指定模式。',
          '开发者介绍的功能包括：',
        ],
        items: [
          '读取当前页面的文字、表单、表格和 PDF。',
          '可选的执行计划，经你批准后智能体才开始操作。',
          '多步骤任务，默认上限 130 步，最多可调到 195 步。',
          '保存工作流、定时任务，以及反复检查页面的 watch 命令。',
          '面向支持图像输入模型的视觉模式，基于截图工作。',
        ],
      },
      localCloud: {
        id: 'local-vs-compass',
        title: '本地与 Compass：哪些数据会离开浏览器',
        content: [
          '**使用本地提供商时，隐私政策称模型请求留在你的设备上，WebBrain 不会收集。** 使用自己的云端 API 密钥时，政策称请求直接发送给该提供商。你访问或操作的网站仍会收到浏览器发送的内容，可选技能（skill）也可能连接其他服务。',
          '**使用默认的 Compass 时，提示内容、网页内容、截图和智能体操作会发送到 WebBrain 的服务器，再转发给 OpenRouter 和上游模型提供商。** 这份日期为 2026年7月16日的政策称，“Help Improve WebBrain”默认开启：符合条件的 Compass 文本和工具交互可能被保留，并用于评估和训练模型。你可以在 Settings → Advanced 中关闭。政策称截图数据不会存入改进数据库，原始交互最长保留 12 个月，去标识化数据最长保留 5 年。政策还提到 OpenRouter 日志中存有一份复查副本，其文档所列的最短保留期为三个月。',
          '政策称，关闭该设置后不再新增交互内容，但为运行服务仍会处理部分元数据。据 README，使用本地提供商或自有密钥时，另一个开关“Share queries for research”默认关闭。若要离线使用，开发者建议视觉和决策功能也使用本地模型。',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: '在 WebBrain 中使用 Ollama',
        content: [
          '**开发者的 Ollama 指南使用本地的 OpenAI 兼容端点，并需要一项额外的服务器设置。** 以下步骤是对指南的概括，我们并未实际执行。',
        ],
        numberedItems: [
          '拉取一个能稳定处理工具调用的模型。指南建议上下文窗口至少 16k token。',
          '退出已占用 11434 端口的 Ollama 应用，然后用 `OLLAMA_ORIGINS="chrome-extension://*,moz-extension://*" ollama serve` 启动服务器。',
          '在 WebBrain 中打开 Settings → Models → LLM，选择 Ollama (Local) 卡片。',
          '填入 `http://localhost:11434/v1` 和准确的模型名称。',
          '保存，运行 Test Connection，然后选择 Set Active。',
        ],
        note: '如果终端请求正常而 WebBrain 收到 403 错误，指南指向扩展来源（origin）设置。README 还列出 llama.cpp、LM Studio、vLLM、Jan、LocalAI 和 GPT4All 作为本地服务器。该设置中的通配符会允许任何 Chrome 或 Firefox 扩展发送请求，而不只是 WebBrain，因此请只安装你信任的扩展。',
      },
      control: {
        id: 'permissions',
        title: '权限、安全与待核实事项',
        content: [
          '**该扩展要求较大的浏览器访问权限。对智能体来说合理，但值得你慎重决定。** 49.2.0 版的 Chrome 清单文件要求访问所有网站，并申请 debugger、cookies、webRequest、downloads、读取剪贴板和标签页捕获等权限。常见问题说明，debugger 权限用于 Chrome DevTools Protocol。',
          '开发者称，WebBrain 可以在执行有实际后果的操作前按网站征求确认；/dangerously-skip-permissions 命令会在所有网站关闭这一确认。其安全指南指出，网页中可能含有意图操纵智能体的文字，防护措施能降低风险，但不能让每个页面都安全。指南还说明，提供商 API 密钥、自动填充资料文本和用户记忆以明文保存在浏览器存储中。',
          '在用于私人账户之前，我们会先核实以下几点：',
        ],
        items: [
          '隐私政策的权限部分列出了标签页访问、脚本注入、侧边栏和存储，未列出清单文件中的若干权限，例如 debugger 和 cookies。',
          '隐私政策称提供商 API 密钥绝不会发送给 WebBrain。常见问题则介绍了面向订阅者的可选功能 Cloud Sync：它会上传一个可能包含 API 密钥的加密保险库，并称 WebBrain 无法读取其内容。',
          '我们没有找到服务条款页面，隐私政策也未写明公司或国家；联系方式为 GitHub Issues 和开发者网站。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格与 Compass 订阅',
        content: [
          '**扩展免费且开源，官网称无需账户。** 使用本地模型没有按请求计费；使用自己的云端密钥时，由相应提供商收费。',
          '提供商指南称 Compass 包含每日免费额度，我们在读过的页面中没有找到具体数量。常见问题给出的付费方案为每个设备配置每月 5 美元，并称目前在合理使用政策下不限量；而隐私政策同时提到了付费用户的每日额度。订阅绑定的是设备标识符而非用户账户，付款前请先阅读常见问题中关于更换设备的说明。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'WebBrain 与替代工具',
        content: [
          '目录中的以下四个条目也以不同形式把 AI 带进浏览器。',
        ],
        columns: [
          '应用',
          '形态',
          '价格与许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'WebBrain',
            '形态': '扩展：Chrome、Firefox、Edge',
            '价格与许可证': '免费＋付费模型，GPL-3.0+',
            '主要区别': '默认托管，本地可选',
          },
          {
            '应用': '[Nanobrowser](/zh/power-local-llm/nanobrowser-review)',
            '形态': '扩展：Chrome、Edge',
            '价格与许可证': '免费，Apache-2.0',
            '主要区别': '自行接入模型',
          },
          {
            '应用': '[BrowserOS](/zh/power-local-llm/browseros-review)',
            '形态': '基于 Chromium 的独立浏览器',
            '价格与许可证': '免费，AGPL-3.0',
            '主要区别': '是完整浏览器，而非扩展',
          },
          {
            '应用': '[Page Assist](/zh/local-llms/page-assist-review)',
            '形态': '浏览器侧边栏',
            '价格与许可证': '免费，MIT',
            '主要区别': '面向本地模型的侧边栏 AI',
          },
          {
            '应用': '[Browser Use](/zh/power-local-llm/browser-use-review)',
            '形态': 'Python 库和命令行工具',
            '价格与许可证': '库免费、云服务付费；MIT',
            '主要区别': '面向开发者',
          },
        ],
        note: '其他工具的信息来自我们的目录条目，可能发生变化，请以各项目为准。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Claude Code 或 Cursor 能使用 WebBrain 吗？',
            a: '开发者称可以：通过单独的 MCP 服务器，编程智能体能把浏览器任务交给你已登录的 Chromium 浏览器，需要 Node.js 20 或更高版本。开发者称浏览器内的批准提示依然生效，因此请把任务范围设得窄一些。',
          },
          {
            q: 'WebBrain 会绕过付费墙吗？',
            a: '开发者称不会。它会告知遇到付费墙以及能看到的内容；对于常见的 Cookie 弹窗，它则会尝试关闭，并优先选择拒绝；据常见问题，如果没有清晰可见的拒绝选项，它会退而选择全部接受。',
          },
          {
            q: '开发者推荐哪个本地模型？',
            a: '常见问题在 2026年4月21日时列出 Qwen 3.6 35B，称 RTX 5090 最理想，RTX 4090 经量化后通常可用。这是开发者的建议，并非我们的测试结果。',
          },
          {
            q: '截图打码能保护我的数据吗？',
            a: '仅靠它不行。据常见问题，该功能默认关闭，只能尽力处理，可能让未打码的截图发出，而且不涵盖发送给模型的网页文字。',
          },
          {
            q: 'WebBrain Companion 是什么？',
            a: '一款单独的桌面应用，提供本地模型，或通过你电脑上的一个地址接入受支持的 AI 订阅。使用订阅时，请求仍会到达相应提供商。其页面说明 macOS 版本未经 Apple 公证。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果你想要一款也能接自有模型服务器的开源浏览器智能体，WebBrain 值得一试。先在无风险的网站上使用，保持批准提示开启，看看你的本地模型能否胜任工具调用。',
          '不要把刚装好的状态当作私密环境：在个人或工作页面上使用之前，先从 Compass 切换走，或至少决定是否关闭“Help Improve”。如果无法接受大范围的浏览器权限，更简单的聊天侧边栏可能更适合你。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[WebBrain 官网](https://www.webbrain.one/) — 产品概述与浏览器要求。',
          '[GitHub 上的 WebBrain](https://github.com/webbrain-one/webbrain) — README、许可证声明与开发动态。',
          '[49.2.0 版发布页](https://github.com/webbrain-one/webbrain/releases/tag/49.2.0) — 版本号与发布日期。',
          '[Chrome 清单文件（49.2.0）](https://github.com/webbrain-one/webbrain/blob/49.2.0/src/chrome/manifest.json) — 申请的权限。',
          '[隐私政策](https://www.webbrain.one/privacy) — 数据处理、保留期限与训练设置。',
          '[常见问题](https://www.webbrain.one/docs/faq/) — 订阅、Cloud Sync、打码与推荐模型。',
          '[提供商指南](https://www.webbrain.one/docs/providers/) — Compass 免费额度与本地提供商。',
          '[Ollama 指南](https://www.webbrain.one/docs/ollama/) — 设置步骤与故障排查。',
          '[安全指南](https://www.webbrain.one/docs/safety/) — 模式、批准提示与数据存储。',
          '[WebBrain Companion](https://www.webbrain.one/companion/) — 桌面应用与 macOS 说明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Nanobrowser 评测](/zh/power-local-llm/nanobrowser-review) — 另一款开源智能体扩展。',
          '[BrowserOS 评测](/zh/power-local-llm/browseros-review) — 内置 AI 智能体的 Chromium 浏览器。',
          '[Browser Use 评测](/zh/power-local-llm/browser-use-review) — 面向开发者的浏览器自动化。',
          '[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-29',
    dateModified: '2026-11-29',
    next_refresh_due: '2027-05-29',
    theme: 'Overview & Reference',
    heroImage: '/images/webbrain-review-hero-pt.webp',
    title: 'Análise do WebBrain: um agente de navegador de código aberto com opção de modelo local',
    seoTitle: 'Análise do WebBrain: agente web com opção de IA local',
    intro: 'O WebBrain é uma extensão que coloca um agente de IA ao lado das suas abas. Esta análise mostra o que muda quando você troca o modelo hospedado padrão por um local, o que a extensão tem permissão para fazer e o que conferir antes.',
    metaDescription: 'Análise do WebBrain: agente de navegador aberto para Chrome, Firefox e Edge. Hospedado por padrão, local com Ollama ou llama.cpp. Não testado por nós.',
    twitterDescription: 'Análise do WebBrain: agente de navegador de código aberto. O modelo padrão é hospedado; modelos locais são opcionais. O que sai do navegador.',
    audience: 'Pessoas que querem um agente de IA no navegador e se importam em saber se o conteúdo das páginas vai para um modelo hospedado ou fica no próprio computador.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'WebBrain review',
    targetKeywords: [
      'análise webbrain',
      'extensão webbrain',
      'webbrain agente de ia',
      'webbrain ollama',
      'agente de navegador ia local',
      'agente de navegador open source',
    ],
    current_hardware_mentioned: [
      'Mac',
      'RTX 5090',
      'RTX 4090',
    ],
    leadAnswerBlock: '**O WebBrain é um agente de IA de código aberto no painel lateral do navegador e funciona de forma híbrida: pode usar um modelo local, mas o padrão é o modelo hospedado do desenvolvedor, o WebBrain Compass.** Esta análise trata da versão 49.2.0 e se baseia em páginas públicas e arquivos de código, não em testes práticos.',
    quickAnswerTop: {
      pt: {
        question: 'O WebBrain é um app de IA local?',
        answer: 'Pode ser, mas não logo após a instalação: você precisa rodar um modelo no próprio computador e selecioná-lo.',
        bullets: [
          'Antes de abrir uma página sensível, confira qual provedor está ativo.',
          'Para ler e resumir, fique no modo somente leitura.',
          'No Firefox, espere menos do que a versão para Chrome oferece.',
        ],
        updatedDate: '2026-11-29',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Instalar o WebBrain',
        anchor: 'get-it',
      },
      {
        label: 'Visão geral',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é o WebBrain',
        anchor: 'what-is-webbrain',
      },
      {
        label: 'Local ou Compass',
        anchor: 'local-vs-compass',
      },
      {
        label: 'Configurar o Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'Permissões e pontos em aberto',
        anchor: 'permissions',
      },
      {
        label: 'Preço',
        anchor: 'pricing',
      },
      {
        label: 'Alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O WebBrain é um painel lateral em que uma IA lê páginas da web e, quando você pede, as opera.',
          },
          {
            type: 'plain-terms',
            text: 'Você escolhe qual IA faz o raciocínio: uma na internet ou uma rodando no seu próprio computador.',
          },
        ],
        items: [
          'Caminho local: conecte um servidor como llama.cpp, Ollama ou LM Studio sem chave de API.',
          'Configuração de dados: no modelo hospedado, a melhoria de modelos vem ativada por padrão.',
          'Controle: há um modo somente leitura e, segundo o desenvolvedor, ações com consequências pedem sua aprovação por padrão.',
          'Código: público no GitHub sob GPL-3.0-or-later.',
          'Custo: a extensão é gratuita; o modelo hospedado também tem assinatura paga.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Instalar o WebBrain',
        content: [
          '**O WebBrain é adicionado pela loja de extensões do seu navegador, então não é preciso compilar a extensão.** Um modelo local é instalado à parte.',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Chrome / Chromium',
            Link: '[Chrome Web Store](https://chromewebstore.google.com/detail/webbrain/ljhijonmfahplgbbacgcfnaihbjljhhb)',
          },
          {
            Item: 'Firefox',
            Link: '[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/webbrain/)',
          },
          {
            Item: 'Edge (somente Windows)',
            Link: '[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dfbioajafcijomhljabppcelecgdgfeo)',
          },
          {
            Item: 'Código-fonte',
            Link: '[GitHub](https://github.com/webbrain-one/webbrain)',
          },
          {
            Item: 'Site',
            Link: '[webbrain.one](https://www.webbrain.one/)',
          },
          {
            Item: 'Política de privacidade',
            Link: '[Política de privacidade do WebBrain](https://www.webbrain.one/privacy)',
          },
        ],
        note: 'O site pede Chrome 116 ou mais recente, ou Firefox 140 ou mais recente, e informa que a versão para Edge não funciona no Mac nem no Linux. O README diz que o Firefox é bem mais limitado que o Chrome, por exemplo por não ter o Chrome DevTools Protocol. Não há requisito de RAM ou VRAM informado para a extensão. Não conseguimos ler as páginas das lojas, por isso não informamos nota nem número de usuários.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'WebBrain',
        ],
        rows: [
          {
            Atributo: 'Versão',
            WebBrain: '49.2.0, lançada em 21 de novembro de 2026',
          },
          {
            Atributo: 'Última atualização',
            WebBrain: '29 de novembro de 2026 (repositório)',
          },
          {
            Atributo: 'Tipo',
            WebBrain: 'Extensão de navegador',
          },
          {
            Atributo: 'Execução',
            WebBrain: 'Híbrida: hospedada por padrão ou local',
          },
          {
            Atributo: 'Funciona com LLMs locais',
            WebBrain: 'Sim, segundo o README',
          },
          {
            Atributo: 'Navega e age nas páginas',
            WebBrain: 'Sim, segundo o README',
          },
          {
            Atributo: 'MCP',
            WebBrain: 'Sim, por um servidor MCP separado',
          },
          {
            Atributo: 'Licença',
            WebBrain: 'GPL-3.0-or-later',
          },
        ],
      },
      whatIs: {
        id: 'what-is-webbrain',
        title: 'O que é o WebBrain',
        content: [
          '**Ele é a camada de agente; o modelo vem do provedor que você escolher.** O projeto é creditado a Emre Sokullu e colaboradores. Há três modos: Ask lê; Act clica, digita, navega e preenche formulários; e Dev acrescenta ferramentas de depuração de páginas. Segundo o README, ele fica em Ask a menos que sua mensagem peça uma ação no navegador, e você pode forçar um modo com /ask, /act ou /dev.',
          'Entre os recursos descritos pelo desenvolvedor estão:',
        ],
        items: [
          'Ler textos, formulários, tabelas e PDFs da página atual.',
          'Um plano opcional que você aprova antes de o agente agir.',
          'Execuções em várias etapas com limite padrão de 130, ajustável até 195.',
          'Fluxos de trabalho salvos, tarefas agendadas e um comando watch que verifica uma página repetidamente.',
          'Um modo de visão que trabalha com capturas de tela, para modelos que aceitam imagens.',
        ],
      },
      localCloud: {
        id: 'local-vs-compass',
        title: 'Local ou Compass: o que sai do seu navegador',
        content: [
          '**Com um provedor local, a política de privacidade diz que as solicitações ao modelo ficam no seu dispositivo e que o WebBrain não as coleta.** Com sua própria chave de API na nuvem, a política diz que elas vão direto para esse provedor. Os sites que você visita ou opera continuam recebendo o que o navegador envia, e skills opcionais podem contatar outros serviços.',
          '**Com o Compass, a opção padrão, mensagens, conteúdo das páginas, capturas de tela e ações do agente vão para o servidor do WebBrain e depois para o OpenRouter e um provedor de modelos.** A política, datada de 16 de julho de 2026, diz que o “Help Improve WebBrain” vem ativado por padrão: textos e interações com ferramentas do Compass que se enquadrem podem ser guardados e usados para avaliar e treinar modelos. É possível desativá-lo em Settings → Advanced. Ela informa que os dados das capturas não são mantidos no banco de melhoria, que interações brutas são guardadas por até 12 meses e dados desidentificados por até 5 anos. Também descreve uma cópia de revisão em um registro do OpenRouter, com mínimo documentado de três meses.',
          'Segundo a política, desativar a opção impede a inclusão de novos conteúdos de interação, mas alguns metadados continuam sendo tratados para o serviço funcionar. Para provedores locais e chaves próprias, o README diz que a opção separada “Share queries for research” vem desativada. Para uso offline, o desenvolvedor orienta usar modelos locais também nos recursos de visão e decisão.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Usar o WebBrain com o Ollama',
        content: [
          '**O guia do Ollama feito pelo desenvolvedor usa o endpoint local compatível com OpenAI e exige um ajuste extra no servidor.** Estas etapas resumem o guia; não as executamos.',
        ],
        numberedItems: [
          'Baixe um modelo que lide bem com chamadas de ferramentas. O guia sugere janela de contexto de pelo menos 16k tokens.',
          'Feche qualquer app do Ollama que já use a porta 11434 e inicie o servidor com `OLLAMA_ORIGINS="chrome-extension://*,moz-extension://*" ollama serve`.',
          'No WebBrain, abra Settings → Models → LLM e escolha o cartão Ollama (Local).',
          'Informe `http://localhost:11434/v1` e o nome exato do modelo.',
          'Salve, execute Test Connection e escolha Set Active.',
        ],
        note: 'Se o WebBrain receber erro 403 enquanto uma solicitação no terminal funciona, o guia aponta para a configuração de origens de extensões. O README também cita llama.cpp, LM Studio, vLLM, Jan, LocalAI e GPT4All como servidores locais. Os curingas dessa configuração permitem solicitações de qualquer extensão do Chrome ou do Firefox, não só do WebBrain; instale apenas extensões em que você confia.',
      },
      control: {
        id: 'permissions',
        title: 'Permissões, segurança e pontos em aberto',
        content: [
          '**A extensão pede acesso amplo ao navegador; isso combina com um agente, mas merece uma decisão consciente.** O manifesto do Chrome da versão 49.2.0 solicita acesso a todos os sites e permissões como debugger, cookies, webRequest, downloads, leitura da área de transferência e captura de aba. As perguntas frequentes explicam que a permissão debugger é usada para o Chrome DevTools Protocol.',
          'O desenvolvedor diz que o WebBrain pode perguntar, site por site, antes de uma ação com consequências; o comando /dangerously-skip-permissions desliga essa pergunta em todos os lugares. O guia de segurança avisa que páginas podem conter texto feito para manipular o agente e que as defesas reduzem o risco sem tornar toda página segura. Diz também que as chaves de API dos provedores, o texto de perfil para preenchimento automático e a memória do usuário ficam em texto puro no armazenamento do navegador.',
          'Estes são os pontos que conferiríamos antes de usá-la com contas privadas:',
        ],
        items: [
          'A seção de permissões da política de privacidade cita acesso a abas, scripting, o painel lateral e armazenamento. Várias permissões do manifesto, como debugger ou cookies, não aparecem nela.',
          'A política de privacidade diz que as chaves de API dos provedores nunca são enviadas ao WebBrain. As perguntas frequentes descrevem um Cloud Sync opcional para assinantes que envia um cofre criptografado que pode incluir chaves de API e afirmam que o WebBrain não consegue lê-lo.',
          'Não encontramos uma página de termos de serviço, e a política de privacidade não cita empresa nem país; os contatos são as issues do GitHub e o site do desenvolvedor.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e assinatura do Compass',
        content: [
          '**A extensão é gratuita, de código aberto e, segundo o site, não exige conta.** Com um modelo local não há cobrança por solicitação; com sua própria chave na nuvem, quem cobra é esse provedor.',
          'O guia de provedores diz que o Compass inclui uma cota diária gratuita; não encontramos a quantidade nas páginas lidas. As perguntas frequentes informam o plano pago por US$ 5 ao mês por perfil de dispositivo e dizem que o uso é atualmente ilimitado sob uma política de uso justo, enquanto a política de privacidade também menciona uma cota diária paga. A assinatura é vinculada a um identificador do dispositivo, não a uma conta de usuário; leia sobre troca de dispositivo nas perguntas frequentes antes de pagar.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'WebBrain vs. alternativas',
        content: [
          'Estes quatro itens do diretório também levam IA ao navegador, em formatos diferentes.',
        ],
        columns: [
          'App',
          'Formato',
          'Preço e licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: 'WebBrain',
            Formato: 'Extensão: Chrome, Firefox, Edge',
            'Preço e licença': 'Grátis + modelo pago, GPL-3.0+',
            'Principal diferença': 'Padrão hospedado, local opcional',
          },
          {
            App: '[Nanobrowser](/pt/power-local-llm/nanobrowser-review)',
            Formato: 'Extensão: Chrome, Edge',
            'Preço e licença': 'Grátis, Apache-2.0',
            'Principal diferença': 'Você conecta seu próprio modelo',
          },
          {
            App: '[BrowserOS](/pt/power-local-llm/browseros-review)',
            Formato: 'Navegador próprio baseado em Chromium',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Principal diferença': 'Um navegador inteiro, não um complemento',
          },
          {
            App: '[Page Assist](/pt/local-llms/page-assist-review)',
            Formato: 'Painel lateral do navegador',
            'Preço e licença': 'Grátis, MIT',
            'Principal diferença': 'IA lateral para modelos locais',
          },
          {
            App: '[Browser Use](/pt/power-local-llm/browser-use-review)',
            Formato: 'Biblioteca Python e CLI',
            'Preço e licença': 'Biblioteca grátis, nuvem paga; MIT',
            'Principal diferença': 'Voltado a desenvolvedores',
          },
        ],
        note: 'Os dados das outras ferramentas vêm das nossas entradas do diretório e podem mudar; confira cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Claude Code ou o Cursor podem usar o WebBrain?',
            a: 'Sim, segundo o desenvolvedor: um servidor MCP separado permite que agentes de código deleguem tarefas ao seu navegador Chromium já logado, e exige Node.js 20 ou mais recente. Segundo o desenvolvedor, as aprovações no navegador continuam valendo, então delimite bem cada tarefa.',
          },
          {
            q: 'O WebBrain contorna paywalls?',
            a: 'O desenvolvedor diz que não. Ele informa o paywall e o que conseguiu ver; já os avisos de cookies mais comuns ele tenta fechar, dando preferência a recusar; segundo as perguntas frequentes, se não houver uma opção clara de recusa, ele acaba aceitando tudo.',
          },
          {
            q: 'Qual modelo local o desenvolvedor recomenda?',
            a: 'As perguntas frequentes citavam o Qwen 3.6 35B em 21 de abril de 2026, com uma RTX 5090 como ideal e uma RTX 4090 muitas vezes suficiente com quantização. É a recomendação do desenvolvedor, não um benchmark nosso.',
          },
          {
            q: 'A ocultação em capturas mantém meus dados privados?',
            a: 'Sozinha, não. Segundo as perguntas frequentes, ela vem desativada, funciona sem garantia de resultado, pode deixar passar uma captura sem ocultação e não cobre o texto da página enviado ao modelo.',
          },
          {
            q: 'O que é o WebBrain Companion?',
            a: 'Um app de desktop separado que oferece um modelo local ou conecta assinaturas de IA compatíveis por um endereço no seu computador. Com uma assinatura, as solicitações continuam chegando a esse provedor. A página informa que a versão para macOS não é notarizada pela Apple.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'Vale conhecer o WebBrain se você quer um agente de navegador de código aberto que também rode com seu próprio servidor de modelos. Comece em um site sem riscos, mantenha as aprovações ativadas e veja se o seu modelo local lida bem o bastante com chamadas de ferramentas.',
          'Não trate uma instalação nova como privada: saia do Compass, ou ao menos decida sobre o “Help Improve”, antes de usar em páginas pessoais ou de trabalho. Se permissões amplas no navegador forem um impeditivo, um painel de chat mais simples pode servir melhor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do WebBrain](https://www.webbrain.one/) — resumo do produto e requisitos de navegador.',
          '[WebBrain no GitHub](https://github.com/webbrain-one/webbrain) — README, aviso de licença e atividade.',
          '[Versão 49.2.0](https://github.com/webbrain-one/webbrain/releases/tag/49.2.0) — número e data de lançamento.',
          '[Manifesto do Chrome, 49.2.0](https://github.com/webbrain-one/webbrain/blob/49.2.0/src/chrome/manifest.json) — permissões solicitadas.',
          '[Política de privacidade](https://www.webbrain.one/privacy) — tratamento de dados, retenção e opção de treinamento.',
          '[Perguntas frequentes](https://www.webbrain.one/docs/faq/) — assinatura, Cloud Sync, ocultação e modelo indicado.',
          '[Guia de provedores](https://www.webbrain.one/docs/providers/) — cota gratuita do Compass e provedores locais.',
          '[Guia do Ollama](https://www.webbrain.one/docs/ollama/) — configuração e solução de problemas.',
          '[Guia de segurança](https://www.webbrain.one/docs/safety/) — modos, aprovações e armazenamento.',
          '[WebBrain Companion](https://www.webbrain.one/companion/) — app de desktop e observação sobre macOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — outra extensão de agente de código aberto.',
          '[Análise do BrowserOS](/pt/power-local-llm/browseros-review) — um navegador Chromium com agente de IA integrado.',
          '[Análise do Browser Use](/pt/power-local-llm/browser-use-review) — automação de navegador para desenvolvedores.',
          '[O diretório completo de software para LLMs locais](/pt/directory) — mais ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-29',
    dateModified: '2026-11-29',
    next_refresh_due: '2027-05-29',
    theme: 'Overview & Reference',
    heroImage: '/images/webbrain-review-hero-ar.webp',
    title: 'مراجعة WebBrain: وكيل متصفح مفتوح المصدر مع خيار نموذج محلي',
    seoTitle: 'مراجعة WebBrain: وكيل متصفح مع خيار النموذج المحلي',
    intro: 'WebBrain إضافة للمتصفح تضع وكيل ذكاء اصطناعي بجانب علامات التبويب. توضّح هذه المراجعة ما يتغيّر عند الانتقال من النموذج المستضاف الافتراضي إلى نموذج محلي، وما يُسمح للإضافة بفعله، والنقاط التي ينبغي التحقق منها أولًا.',
    metaDescription: 'مراجعة WebBrain: وكيل متصفح مفتوح المصدر لـ Chrome وFirefox وEdge. الإعداد الافتراضي مستضاف، ويعمل محليًا مع Ollama أو llama.cpp. لم نختبره عمليًا.',
    twitterDescription: 'مراجعة WebBrain: وكيل متصفح مفتوح المصدر. النموذج الافتراضي مستضاف والنماذج المحلية اختيارية. ما الذي يغادر متصفحك وما يجب التحقق منه.',
    audience: 'من يريدون وكيل ذكاء اصطناعي في المتصفح ويهمّهم هل يذهب محتوى الصفحات إلى نموذج مستضاف أم يبقى على حاسوبهم.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'WebBrain review',
    targetKeywords: [
      'مراجعة webbrain',
      'إضافة webbrain',
      'وكيل webbrain',
      'webbrain ollama',
      'وكيل متصفح بذكاء اصطناعي محلي',
      'وكيل متصفح مفتوح المصدر',
    ],
    current_hardware_mentioned: [
      'Mac',
      'RTX 5090',
      'RTX 4090',
    ],
    leadAnswerBlock: '**WebBrain وكيل ذكاء اصطناعي مفتوح المصدر في اللوحة الجانبية للمتصفح، ويعمل بنمط هجين: يمكنه استخدام نموذج محلي، لكن الإعداد الافتراضي هو نموذج المطوّر المستضاف WebBrain Compass.** تتناول هذه المراجعة الإصدار 49.2.0 وتستند إلى صفحات عامة وملفات المصدر، لا إلى تجربة عملية.',
    quickAnswerTop: {
      ar: {
        question: 'هل WebBrain تطبيق ذكاء اصطناعي محلي؟',
        answer: 'يمكن أن يكون كذلك، لكن ليس فور التثبيت: عليك تشغيل نموذج على حاسوبك واختياره.',
        bullets: [
          'قبل فتح صفحة حساسة، تحقق من المزوّد المفعّل.',
          'للقراءة والتلخيص، ابقَ في وضع القراءة فقط.',
          'إن كنت تستخدم Firefox، فتوقّع أقل مما تقدمه نسخة Chrome.',
        ],
        updatedDate: '2026-11-29',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'الحصول على WebBrain',
        anchor: 'get-it',
      },
      {
        label: 'نظرة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو WebBrain',
        anchor: 'what-is-webbrain',
      },
      {
        label: 'محلي أم Compass',
        anchor: 'local-vs-compass',
      },
      {
        label: 'إعداد Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'الأذونات والنقاط المفتوحة',
        anchor: 'permissions',
      },
      {
        label: 'السعر',
        anchor: 'pricing',
      },
      {
        label: 'البدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'WebBrain لوحة جانبية يقرأ فيها الذكاء الاصطناعي صفحات الويب، ويتحكم بها عندما تطلب ذلك.',
          },
          {
            type: 'plain-terms',
            text: 'أنت تختار الذكاء الاصطناعي الذي يتولى التفكير: واحدًا على الإنترنت أو واحدًا يعمل على جهازك.',
          },
        ],
        items: [
          'المسار المحلي: اربط خادمًا مثل llama.cpp أو Ollama أو LM Studio دون مفتاح API.',
          'إعداد البيانات: خيار تحسين النماذج مفعّل افتراضيًا مع النموذج المستضاف.',
          'التحكم: يوجد وضع للقراءة فقط، ويقول المطوّر إن الإجراءات المؤثرة تحتاج إلى موافقتك افتراضيًا.',
          'الشيفرة: منشورة على GitHub بترخيص GPL-3.0-or-later.',
          'التكلفة: الإضافة مجانية، وللنموذج المستضاف اشتراك مدفوع أيضًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على WebBrain',
        content: [
          '**تُضاف WebBrain من متجر إضافات متصفحك، فلا تحتاج الإضافة إلى بناء من المصدر.** أما النموذج المحلي فيُثبَّت بشكل منفصل.',
        ],
        columns: [
          'العنصر',
          'الرابط',
        ],
        rows: [
          {
            'العنصر': 'Chrome / Chromium',
            'الرابط': '[Chrome Web Store](https://chromewebstore.google.com/detail/webbrain/ljhijonmfahplgbbacgcfnaihbjljhhb)',
          },
          {
            'العنصر': 'Firefox',
            'الرابط': '[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/webbrain/)',
          },
          {
            'العنصر': 'Edge (على Windows فقط)',
            'الرابط': '[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dfbioajafcijomhljabppcelecgdgfeo)',
          },
          {
            'العنصر': 'الشيفرة المصدرية',
            'الرابط': '[GitHub](https://github.com/webbrain-one/webbrain)',
          },
          {
            'العنصر': 'الموقع',
            'الرابط': '[webbrain.one](https://www.webbrain.one/)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'الرابط': '[سياسة خصوصية WebBrain](https://www.webbrain.one/privacy)',
          },
        ],
        note: 'يشترط الموقع Chrome 116 أو أحدث، أو Firefox 140 أو أحدث، ويذكر أن نسخة Edge لا تعمل على Mac أو Linux. ويصف ملف README نسخة Firefox بأنها أضعف بوضوح من Chrome، مثلًا لغياب Chrome DevTools Protocol. لا يُذكر أي متطلب RAM أو VRAM للإضافة. ولم نتمكن من قراءة صفحات المتاجر، لذا لا نذكر تقييمًا أو عدد مستخدمين.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'نظرة سريعة',
        columns: [
          'الخاصية',
          'WebBrain',
        ],
        rows: [
          {
            'الخاصية': 'الإصدار',
            WebBrain: '49.2.0، صدر في 21 نوفمبر 2026',
          },
          {
            'الخاصية': 'آخر تحديث للمشروع',
            WebBrain: '29 نوفمبر 2026 (المستودع)',
          },
          {
            'الخاصية': 'النوع',
            WebBrain: 'إضافة متصفح',
          },
          {
            'الخاصية': 'طريقة التشغيل',
            WebBrain: 'هجين: مستضاف افتراضيًا أو محلي',
          },
          {
            'الخاصية': 'يعمل مع نماذج LLM المحلية',
            WebBrain: 'نعم، وفق README',
          },
          {
            'الخاصية': 'يتصفح الصفحات ويتحكم بها',
            WebBrain: 'نعم، وفق README',
          },
          {
            'الخاصية': 'MCP',
            WebBrain: 'نعم، عبر خادم MCP منفصل',
          },
          {
            'الخاصية': 'الترخيص',
            WebBrain: 'GPL-3.0-or-later',
          },
        ],
      },
      whatIs: {
        id: 'what-is-webbrain',
        title: 'ما هو WebBrain',
        content: [
          '**هو طبقة الوكيل، أما النموذج فيأتي من المزوّد الذي تختاره.** يُنسب المشروع إلى Emre Sokullu ومساهمين. وله ثلاثة أوضاع: Ask للقراءة، وAct للنقر والكتابة والتنقل وملء النماذج، وDev يضيف أدوات لتصحيح أخطاء الصفحات. ووفق README يبقى في وضع Ask ما لم تطلب رسالتك إجراءً داخل المتصفح، ويمكنك فرض وضع معيّن بالأوامر /ask أو /act أو /dev.',
          'من الميزات التي يصفها المطوّر:',
        ],
        items: [
          'قراءة النصوص والنماذج والجداول وملفات PDF في الصفحة الحالية.',
          'خطة اختيارية توافق عليها قبل أن يبدأ الوكيل التنفيذ.',
          'مهام متعددة الخطوات بحد افتراضي 130 خطوة يمكن رفعه إلى 195.',
          'سير عمل محفوظ ومهام مجدولة وأمر watch يفحص صفحة بشكل متكرر.',
          'وضع رؤية يعتمد على لقطات الشاشة، للنماذج التي تقبل الصور.',
        ],
      },
      localCloud: {
        id: 'local-vs-compass',
        title: 'محلي أم Compass: ما الذي يغادر متصفحك',
        content: [
          '**مع مزوّد محلي، تقول سياسة الخصوصية إن طلبات النموذج تبقى على جهازك وإن WebBrain لا يجمعها.** ومع مفتاح API سحابي خاص بك، تقول السياسة إن الطلبات تذهب مباشرة إلى ذلك المزوّد. وتظل المواقع التي تزورها أو تتحكم بها تتلقى ما يرسله متصفحك، وقد تتصل المهارات الاختيارية بخدمات أخرى.',
          '**مع Compass، وهو الخيار الافتراضي، تُرسل رسائلك ومحتوى الصفحات ولقطات الشاشة وإجراءات الوكيل إلى خادم WebBrain ثم إلى OpenRouter ومزوّد نماذج.** تقول السياسة المؤرخة في 16 يوليو 2026 إن خيار «Help Improve WebBrain» مفعّل افتراضيًا: قد تُحفظ نصوص Compass وتفاعلات أدواته المؤهلة وتُستخدم في تقييم النماذج وتدريبها. ويمكنك إيقافه من Settings → Advanced. وتذكر أن بيانات لقطات الشاشة لا تُحفظ في قاعدة بيانات التحسين، وأن التفاعلات الخام تُحفظ حتى 12 شهرًا والبيانات منزوعة الهوية حتى 5 سنوات. كما تصف نسخة للمراجعة في سجل لدى OpenRouter بحد أدنى موثّق للحفظ قدره ثلاثة أشهر.',
          'ووفق السياسة، يمنع إيقاف الخيار إضافة محتوى تفاعلات جديد، مع استمرار معالجة بعض البيانات الوصفية لتشغيل الخدمة. ويقول README إن المفتاح المنفصل «Share queries for research» للمزوّدين المحليين والمفاتيح الخاصة متوقف افتراضيًا. وللعمل دون اتصال، ينصح المطوّر باستخدام نماذج محلية لوظائف الرؤية واتخاذ القرار أيضًا.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'استخدام WebBrain مع Ollama',
        content: [
          '**يستخدم دليل Ollama الخاص بالمطوّر نقطة النهاية المحلية المتوافقة مع OpenAI ويتطلب إعدادًا إضافيًا للخادم.** الخطوات التالية تلخّص الدليل، ولم ننفّذها.',
        ],
        numberedItems: [
          'نزّل نموذجًا يتعامل مع استدعاء الأدوات بشكل موثوق. يقترح الدليل نافذة سياق لا تقل عن 16k رمز.',
          'أغلق أي تطبيق Ollama يشغل المنفذ 11434، ثم شغّل الخادم بالأمر `OLLAMA_ORIGINS="chrome-extension://*,moz-extension://*" ollama serve`.',
          'في WebBrain افتح Settings → Models → LLM واختر بطاقة Ollama (Local).',
          'أدخل `http://localhost:11434/v1` واسم النموذج بدقة.',
          'احفظ، ثم شغّل Test Connection، واختر Set Active.',
        ],
        note: 'إذا ظهر لـ WebBrain الخطأ 403 بينما ينجح الطلب من الطرفية، يشير الدليل إلى إعداد مصادر الإضافات. ويذكر README أيضًا llama.cpp وLM Studio وvLLM وJan وLocalAI وGPT4All كخوادم محلية. تسمح رموز البدل في هذا الإعداد بطلبات من أي إضافة في Chrome أو Firefox، لا من WebBrain وحده، لذا لا تثبّت إلا الإضافات التي تثق بها.',
      },
      control: {
        id: 'permissions',
        title: 'الأذونات والأمان والنقاط المفتوحة',
        content: [
          '**تطلب الإضافة وصولًا واسعًا إلى المتصفح؛ وهذا يناسب وكيلًا، لكنه يستحق قرارًا واعيًا.** يطلب ملف manifest لنسخة Chrome من الإصدار 49.2.0 الوصول إلى جميع المواقع، وأذونات منها debugger وcookies وwebRequest وdownloads وقراءة الحافظة والتقاط علامة التبويب. وتوضّح الأسئلة الشائعة أن إذن debugger يُستخدم من أجل Chrome DevTools Protocol.',
          'يقول المطوّر إن WebBrain يمكنه طلب موافقتك لكل موقع قبل أي إجراء مؤثر، وإن الأمر /dangerously-skip-permissions يوقف هذا الطلب في كل مكان. ويذكر دليل الأمان أن الصفحات قد تتضمن نصًا يهدف إلى التلاعب بالوكيل، وأن وسائل الحماية تقلل الخطر دون أن تجعل كل صفحة آمنة. كما يذكر أن مفاتيح API للمزوّدين ونص الملف الشخصي للتعبئة التلقائية وذاكرة المستخدم تُحفظ كنص غير مشفّر في تخزين المتصفح.',
          'هذه هي النقاط التي نتحقق منها قبل استخدامها مع حسابات خاصة:',
        ],
        items: [
          'يذكر قسم الأذونات في سياسة الخصوصية الوصول إلى علامات التبويب وتشغيل السكربتات واللوحة الجانبية والتخزين. ولا يدرج عدة أذونات واردة في ملف manifest، مثل debugger وcookies.',
          'تقول سياسة الخصوصية إن مفاتيح API للمزوّدين لا تُرسل إلى WebBrain مطلقًا. وتصف الأسئلة الشائعة ميزة Cloud Sync الاختيارية للمشتركين، التي ترفع خزنة مشفّرة قد تتضمن مفاتيح API، وتقول إن WebBrain لا يستطيع قراءتها.',
          'لم نجد صفحة لشروط الخدمة، ولا تذكر سياسة الخصوصية شركة أو بلدًا؛ ووسيلتا التواصل هما مشكلات GitHub وموقع المطوّر.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'السعر واشتراك Compass',
        content: [
          '**الإضافة مجانية ومفتوحة المصدر، ولا تحتاج إلى حساب وفق الموقع.** مع نموذج محلي لا تدفع رسومًا لكل طلب، ومع مفتاحك السحابي الخاص يحاسبك ذلك المزوّد.',
          'يقول دليل المزوّدين إن Compass يتضمن حصة يومية مجانية، ولم نجد مقدارها في الصفحات التي قرأناها. وتحدد الأسئلة الشائعة الخطة المدفوعة بـ 5 دولارات أمريكية شهريًا لكل ملف جهاز، وتصف الاستخدام بأنه غير محدود حاليًا ضمن سياسة استخدام عادل، بينما تشير سياسة الخصوصية أيضًا إلى حصة يومية مدفوعة. ويرتبط الاشتراك بمعرّف الجهاز لا بحساب مستخدم، لذا اقرأ ما تقوله الأسئلة الشائعة عن تغيير الجهاز قبل الدفع.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'WebBrain مقارنة بالبدائل',
        content: [
          'تجلب هذه العناصر الأربعة في الدليل الذكاء الاصطناعي إلى المتصفح أيضًا، بأشكال مختلفة.',
        ],
        columns: [
          'التطبيق',
          'الشكل',
          'السعر والترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': 'WebBrain',
            'الشكل': 'إضافة: Chrome وFirefox وEdge',
            'السعر والترخيص': 'مجاني + نموذج مدفوع، GPL-3.0+',
            'الفرق الرئيسي': 'مستضاف افتراضيًا والمحلي اختياري',
          },
          {
            'التطبيق': '[Nanobrowser](/ar/power-local-llm/nanobrowser-review)',
            'الشكل': 'إضافة: Chrome وEdge',
            'السعر والترخيص': 'مجاني، Apache-2.0',
            'الفرق الرئيسي': 'تربط نموذجك بنفسك',
          },
          {
            'التطبيق': '[BrowserOS](/ar/power-local-llm/browseros-review)',
            'الشكل': 'متصفح مستقل مبني على Chromium',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الفرق الرئيسي': 'متصفح كامل لا مجرد إضافة',
          },
          {
            'التطبيق': '[Page Assist](/ar/local-llms/page-assist-review)',
            'الشكل': 'لوحة جانبية للمتصفح',
            'السعر والترخيص': 'مجاني، MIT',
            'الفرق الرئيسي': 'ذكاء جانبي للنماذج المحلية',
          },
          {
            'التطبيق': '[Browser Use](/ar/power-local-llm/browser-use-review)',
            'الشكل': 'مكتبة Python وأداة CLI',
            'السعر والترخيص': 'المكتبة مجانية والسحابة مدفوعة؛ MIT',
            'الفرق الرئيسي': 'موجّه للمطوّرين',
          },
        ],
        note: 'معلومات الأدوات الأخرى مأخوذة من عناصر دليلنا وقد تتغير؛ تحقق من كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن لـ Claude Code أو Cursor استخدام WebBrain؟',
            a: 'نعم وفق المطوّر: يتيح خادم MCP منفصل لوكلاء البرمجة تفويض مهام إلى متصفح Chromium الذي سجّلت الدخول فيه، ويتطلب Node.js 20 أو أحدث. ويقول المطوّر إن طلبات الموافقة داخل المتصفح تبقى سارية، لذا حدّد نطاق كل مهمة بدقة.',
          },
          {
            q: 'هل يتجاوز WebBrain جدران الدفع؟',
            a: 'يقول المطوّر لا. فهو يُبلغ بوجود جدار الدفع وبما استطاع رؤيته، لكنه يحاول إغلاق لافتات ملفات الارتباط الشائعة مع تفضيل الرفض. ووفق الأسئلة الشائعة، إذا لم يظهر خيار رفض بوضوح فإنه يلجأ إلى قبول الكل.',
          },
          {
            q: 'ما النموذج المحلي الذي يوصي به المطوّر؟',
            a: 'ذكرت الأسئلة الشائعة بتاريخ 21 أبريل 2026 نموذج Qwen 3.6 35B، مع اعتبار RTX 5090 مثالية وRTX 4090 كافية غالبًا مع التكميم. هذه توصية المطوّر وليست قياسًا أجريناه.',
          },
          {
            q: 'هل يحمي حجب لقطات الشاشة بياناتي؟',
            a: 'ليس وحده. وفق الأسئلة الشائعة هو متوقف افتراضيًا، ويعمل بقدر المستطاع فقط، وقد يمرر لقطة دون حجب، ولا يشمل نص الصفحة المرسل إلى النموذج.',
          },
          {
            q: 'ما هو WebBrain Companion؟',
            a: 'تطبيق سطح مكتب منفصل يقدّم نموذجًا محليًا أو يربط اشتراكات ذكاء اصطناعي مدعومة عبر عنوان على حاسوبك. ومع الاشتراك تظل الطلبات تصل إلى ذلك المزوّد. وتذكر صفحته أن نسخة macOS غير موثّقة (notarized) من Apple.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يستحق WebBrain التجربة إذا أردت وكيل متصفح مفتوح المصدر يمكنه العمل أيضًا مع خادم نماذج تديره بنفسك. ابدأ بموقع لا مخاطرة فيه، وأبقِ طلبات الموافقة مفعّلة، وتحقق من قدرة نموذجك المحلي على استدعاء الأدوات بما يكفي.',
          'لا تعتبر التثبيت الجديد خاصًا: انتقل من Compass، أو قرر على الأقل بشأن «Help Improve»، قبل استخدامه في صفحات شخصية أو عملية. وإذا كانت الأذونات الواسعة غير مقبولة لديك، فقد تناسبك لوحة دردشة أبسط.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع WebBrain](https://www.webbrain.one/) — ملخص المنتج ومتطلبات المتصفح.',
          '[WebBrain على GitHub](https://github.com/webbrain-one/webbrain) — ملف README وإشعار الترخيص والنشاط.',
          '[الإصدار 49.2.0](https://github.com/webbrain-one/webbrain/releases/tag/49.2.0) — رقم الإصدار وتاريخه.',
          '[ملف manifest لـ Chrome، 49.2.0](https://github.com/webbrain-one/webbrain/blob/49.2.0/src/chrome/manifest.json) — الأذونات المطلوبة.',
          '[سياسة الخصوصية](https://www.webbrain.one/privacy) — معالجة البيانات ومدة الحفظ وإعداد التدريب.',
          '[الأسئلة الشائعة](https://www.webbrain.one/docs/faq/) — الاشتراك وCloud Sync والحجب والنموذج المقترح.',
          '[دليل المزوّدين](https://www.webbrain.one/docs/providers/) — حصة Compass المجانية والمزوّدون المحليون.',
          '[دليل Ollama](https://www.webbrain.one/docs/ollama/) — خطوات الإعداد وحل المشكلات.',
          '[دليل الأمان](https://www.webbrain.one/docs/safety/) — الأوضاع وطلبات الموافقة والتخزين.',
          '[WebBrain Companion](https://www.webbrain.one/companion/) — تطبيق سطح المكتب وملاحظة macOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — إضافة وكيل أخرى مفتوحة المصدر.',
          '[مراجعة BrowserOS](/ar/power-local-llm/browseros-review) — متصفح Chromium بوكيل ذكاء اصطناعي مدمج.',
          '[مراجعة Browser Use](/ar/power-local-llm/browser-use-review) — أتمتة المتصفح للمطوّرين.',
          '[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-29',
    dateModified: '2026-11-29',
    next_refresh_due: '2027-05-29',
    theme: 'Overview & Reference',
    heroImage: '/images/webbrain-review-hero-ko.webp',
    title: 'WebBrain 리뷰: 로컬 모델도 선택할 수 있는 오픈소스 브라우저 에이전트',
    seoTitle: 'WebBrain 리뷰: 로컬 모델 선택형 브라우저 에이전트',
    intro: 'WebBrain은 탭 옆에 AI 에이전트를 두는 브라우저 확장 프로그램입니다. 이 리뷰는 기본값인 호스팅 모델에서 로컬 모델로 바꾸면 무엇이 달라지는지, 확장 프로그램에 어떤 권한이 주어지는지, 먼저 확인할 점이 무엇인지 정리합니다.',
    metaDescription: 'WebBrain 리뷰: Chrome·Firefox·Edge용 오픈소스 브라우저 에이전트. 기본은 호스팅 모델이며 Ollama 등으로 로컬 사용도 가능합니다. 직접 테스트는 안 했습니다.',
    twitterDescription: 'WebBrain 리뷰: 오픈소스 브라우저 에이전트입니다. 기본 모델은 호스팅 방식이고 로컬 모델은 선택 사항입니다. 브라우저 밖으로 나가는 데이터를 확인합니다.',
    audience: '브라우저에서 AI 에이전트를 쓰고 싶고, 페이지 내용이 호스팅 모델로 전송되는지 내 컴퓨터에 남는지를 중요하게 여기는 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'WebBrain review',
    targetKeywords: [
      'webbrain 리뷰',
      'webbrain 확장 프로그램',
      'webbrain AI 에이전트',
      'webbrain ollama',
      '로컬 AI 브라우저 에이전트',
      '오픈소스 브라우저 에이전트',
    ],
    current_hardware_mentioned: [
      'Mac',
      'RTX 5090',
      'RTX 4090',
    ],
    leadAnswerBlock: '**WebBrain은 브라우저 사이드 패널에서 작동하는 오픈소스 AI 에이전트이며 하이브리드 방식입니다. 로컬 모델을 쓸 수 있지만 기본값은 개발자의 호스팅 모델인 WebBrain Compass입니다.** 이 리뷰는 49.2.0 버전을 다루며, 직접 사용해 본 것이 아니라 공개 페이지와 소스 파일을 근거로 합니다.',
    quickAnswerTop: {
      ko: {
        question: 'WebBrain은 로컬 AI 앱입니까?',
        answer: '그렇게 쓸 수 있지만 설치 직후에는 아닙니다. 내 컴퓨터에서 모델을 실행하고 선택해야 합니다.',
        bullets: [
          '민감한 페이지를 열기 전에 활성화된 제공자를 확인하십시오.',
          '읽기와 요약에는 읽기 전용 모드를 유지하십시오.',
          'Firefox에서는 Chrome 버전보다 기능이 적다고 예상해야 합니다.',
        ],
        updatedDate: '2026-11-29',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'WebBrain 설치',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: 'WebBrain이란',
        anchor: 'what-is-webbrain',
      },
      {
        label: '로컬과 Compass',
        anchor: 'local-vs-compass',
      },
      {
        label: 'Ollama 설정',
        anchor: 'ollama-setup',
      },
      {
        label: '권한과 확인할 점',
        anchor: 'permissions',
      },
      {
        label: '가격',
        anchor: 'pricing',
      },
      {
        label: '대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'WebBrain은 AI가 웹페이지를 읽고, 요청하면 조작까지 하는 사이드 패널입니다.',
          },
          {
            type: 'plain-terms',
            text: '생각을 담당할 AI는 직접 고릅니다. 인터넷에 있는 AI이거나 내 컴퓨터에서 실행되는 AI입니다.',
          },
        ],
        items: [
          '로컬 방식: llama.cpp, Ollama, LM Studio 같은 서버를 API 키 없이 연결할 수 있습니다.',
          '데이터 설정: 호스팅 모델에서는 모델 개선 활용이 기본으로 켜져 있습니다.',
          '제어: 읽기 전용 모드가 있으며, 개발자에 따르면 영향이 있는 동작은 기본적으로 사용자 승인이 필요합니다.',
          '코드: GitHub에 GPL-3.0-or-later로 공개되어 있습니다.',
          '비용: 확장 프로그램은 무료이며, 호스팅 모델에는 유료 구독도 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'WebBrain 설치',
        content: [
          '**WebBrain은 브라우저의 부가 기능 스토어에서 추가하므로 확장 프로그램을 직접 빌드할 필요가 없습니다.** 로컬 모델은 따로 설치합니다.',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': 'Chrome / Chromium',
            '링크': '[Chrome Web Store](https://chromewebstore.google.com/detail/webbrain/ljhijonmfahplgbbacgcfnaihbjljhhb)',
          },
          {
            '항목': 'Firefox',
            '링크': '[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/webbrain/)',
          },
          {
            '항목': 'Edge(Windows 전용)',
            '링크': '[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dfbioajafcijomhljabppcelecgdgfeo)',
          },
          {
            '항목': '소스 코드',
            '링크': '[GitHub](https://github.com/webbrain-one/webbrain)',
          },
          {
            '항목': '웹사이트',
            '링크': '[webbrain.one](https://www.webbrain.one/)',
          },
          {
            '항목': '개인정보 처리방침',
            '링크': '[WebBrain 개인정보 처리방침](https://www.webbrain.one/privacy)',
          },
        ],
        note: '웹사이트는 Chrome 116 이상 또는 Firefox 140 이상을 요구하며, Edge 버전은 Mac이나 Linux에서 작동하지 않는다고 안내합니다. README는 Chrome DevTools Protocol이 없다는 점 등을 들어 Firefox가 Chrome보다 상당히 약하다고 설명합니다. 확장 프로그램의 RAM·VRAM 요구 사항은 명시되어 있지 않습니다. 스토어 페이지를 읽지 못해 평점과 사용자 수는 적지 않았습니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '항목',
          'WebBrain',
        ],
        rows: [
          {
            '항목': '버전',
            WebBrain: '49.2.0, 2026년 11월 21일 출시',
          },
          {
            '항목': '프로젝트 최근 업데이트',
            WebBrain: '2026년 11월 29일(저장소)',
          },
          {
            '항목': '유형',
            WebBrain: '브라우저 확장 프로그램',
          },
          {
            '항목': '실행 방식',
            WebBrain: '하이브리드: 기본은 호스팅, 로컬 가능',
          },
          {
            '항목': '로컬 LLM 지원',
            WebBrain: '지원(README 기준)',
          },
          {
            '항목': '웹 탐색 및 조작',
            WebBrain: '지원(README 기준)',
          },
          {
            '항목': 'MCP',
            WebBrain: '지원, 별도 MCP 서버 사용',
          },
          {
            '항목': '라이선스',
            WebBrain: 'GPL-3.0-or-later',
          },
        ],
      },
      whatIs: {
        id: 'what-is-webbrain',
        title: 'WebBrain이란',
        content: [
          '**WebBrain은 에이전트 계층이며, 모델은 사용자가 선택한 제공자가 담당합니다.** 제작자는 Emre Sokullu와 기여자들로 표기되어 있습니다. 모드는 세 가지입니다. Ask는 읽기, Act는 클릭·입력·이동·양식 작성, Dev는 페이지 디버깅 도구를 추가합니다. README에 따르면 메시지가 브라우저 작업을 요청하지 않는 한 Ask 상태를 유지하며, /ask, /act, /dev로 모드를 지정할 수 있습니다.',
          '개발자가 설명하는 기능은 다음과 같습니다.',
        ],
        items: [
          '현재 페이지의 본문, 양식, 표, PDF 읽기.',
          '에이전트가 동작하기 전에 승인할 수 있는 선택적 실행 계획.',
          '여러 단계로 이어지는 작업. 기본 한도는 130단계이며 195단계까지 조정할 수 있습니다.',
          '워크플로 저장, 예약 작업, 페이지를 반복해서 확인하는 watch 명령.',
          '이미지 입력을 지원하는 모델을 위한 스크린샷 기반 비전 모드.',
        ],
      },
      localCloud: {
        id: 'local-vs-compass',
        title: '로컬과 Compass: 브라우저 밖으로 나가는 데이터',
        content: [
          '**로컬 제공자를 사용할 때, 개인정보 처리방침은 모델 요청이 기기에 남고 WebBrain이 수집하지 않는다고 밝힙니다.** 본인의 클라우드 API 키를 쓰면 요청이 해당 제공자에게 직접 전달된다고 합니다. 방문하거나 조작하는 웹사이트는 여전히 브라우저가 보내는 정보를 받으며, 선택형 스킬은 다른 서비스에 접속할 수 있습니다.',
          '**기본값인 Compass에서는 프롬프트, 페이지 내용, 스크린샷, 에이전트 동작이 WebBrain 서버로 전송되고, 다시 OpenRouter와 상위 모델 제공자에게 전달됩니다.** 2026년 7월 16일 자 방침에 따르면 “Help Improve WebBrain”은 기본으로 켜져 있습니다. 대상이 되는 Compass 텍스트와 도구 상호작용은 보관되어 모델 평가와 학습에 사용될 수 있습니다. Settings → Advanced에서 끌 수 있습니다. 방침은 스크린샷 데이터를 개선용 데이터베이스에 보관하지 않으며, 원본 상호작용은 최대 12개월, 비식별화한 데이터는 최대 5년 보관한다고 설명합니다. 또한 OpenRouter 로그에 검토용 사본이 남고 문서상 최소 보관 기간이 3개월이라고 안내합니다.',
          '방침에 따르면 설정을 끄면 새로운 상호작용 내용은 추가되지 않지만, 서비스 운영을 위해 일부 메타데이터는 계속 처리됩니다. README에 따르면 로컬 제공자나 본인 키를 쓸 때의 별도 스위치 “Share queries for research”는 기본으로 꺼져 있습니다. 오프라인으로 쓰려면 비전과 판단 기능에도 로컬 모델을 사용하라고 개발자는 안내합니다.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'WebBrain에서 Ollama 사용하기',
        content: [
          '**개발자의 Ollama 가이드는 로컬 OpenAI 호환 엔드포인트를 사용하며 서버 설정이 하나 더 필요합니다.** 아래 단계는 가이드를 요약한 것이며 직접 실행해 보지는 않았습니다.',
        ],
        numberedItems: [
          '도구 호출을 안정적으로 처리하는 모델을 내려받습니다. 가이드는 16k 토큰 이상의 컨텍스트 창을 권장합니다.',
          '11434 포트를 사용 중인 Ollama 앱을 종료한 뒤 `OLLAMA_ORIGINS="chrome-extension://*,moz-extension://*" ollama serve`로 서버를 시작합니다.',
          'WebBrain에서 Settings → Models → LLM을 열고 Ollama (Local) 카드를 선택합니다.',
          '`http://localhost:11434/v1`과 정확한 모델 이름을 입력합니다.',
          '저장한 다음 Test Connection을 실행하고 Set Active를 선택합니다.',
        ],
        note: '터미널 요청은 되는데 WebBrain에 403 오류가 나면, 가이드는 확장 프로그램 오리진 설정을 확인하라고 안내합니다. README는 로컬 서버로 llama.cpp, LM Studio, vLLM, Jan, LocalAI, GPT4All도 제시합니다. 이 설정의 와일드카드는 WebBrain뿐 아니라 모든 Chrome·Firefox 확장 프로그램의 요청을 허용하므로, 신뢰하는 확장 프로그램만 설치하십시오.',
      },
      control: {
        id: 'permissions',
        title: '권한, 안전, 확인할 점',
        content: [
          '**이 확장 프로그램은 폭넓은 브라우저 접근 권한을 요청합니다. 에이전트에는 자연스럽지만 신중히 결정해야 합니다.** 49.2.0 버전의 Chrome 매니페스트는 모든 사이트 접근과 함께 debugger, cookies, webRequest, downloads, 클립보드 읽기, 탭 캡처 등의 권한을 요청합니다. FAQ에 따르면 debugger 권한은 Chrome DevTools Protocol에 사용됩니다.',
          '개발자에 따르면 WebBrain은 영향이 있는 동작을 하기 전에 사이트별로 확인을 요청할 수 있으며, /dangerously-skip-permissions 명령은 모든 곳에서 이 확인을 끕니다. 안전 가이드는 페이지에 에이전트를 조종하려는 문구가 들어 있을 수 있고, 방어 장치는 위험을 줄일 뿐 모든 페이지를 안전하게 만들지는 않는다고 설명합니다. 또한 제공자 API 키, 자동 입력용 프로필 텍스트, 사용자 메모리는 브라우저 저장소에 평문으로 저장된다고 밝힙니다.',
          '개인 계정에 사용하기 전에 확인할 만한 점은 다음과 같습니다.',
        ],
        items: [
          '개인정보 처리방침의 권한 항목에는 탭 접근, 스크립트 실행, 사이드 패널, 저장소가 적혀 있습니다. debugger나 cookies처럼 매니페스트에 있는 여러 권한은 나열되어 있지 않습니다.',
          '개인정보 처리방침은 제공자 API 키가 WebBrain으로 전송되지 않는다고 합니다. 한편 FAQ는 구독자용 선택 기능인 Cloud Sync가 API 키를 포함할 수 있는 암호화된 보관함을 업로드한다고 설명하며, WebBrain은 이를 읽을 수 없다고 밝힙니다.',
          '이용약관 페이지는 찾지 못했고, 개인정보 처리방침에는 회사명이나 국가가 없습니다. 연락처는 GitHub 이슈와 개발자 웹사이트입니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격과 Compass 구독',
        content: [
          '**확장 프로그램은 무료 오픈소스이며, 웹사이트에 따르면 계정이 필요 없습니다.** 로컬 모델은 요청당 요금이 없고, 본인의 클라우드 키를 쓰면 해당 제공자가 요금을 청구합니다.',
          '제공자 가이드는 Compass에 일일 무료 할당량이 있다고 하지만, 확인한 페이지에서는 그 양을 찾지 못했습니다. FAQ는 유료 요금제를 기기 프로필당 월 5미국달러로 안내하며 현재는 공정 사용 정책 안에서 무제한이라고 합니다. 반면 개인정보 처리방침은 유료 일일 할당량도 언급합니다. 구독은 사용자 계정이 아니라 기기 식별자에 연결되므로, 결제하기 전에 FAQ의 기기 변경 안내를 읽으십시오.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'WebBrain과 대안 비교',
        content: [
          '디렉터리의 다음 네 항목도 서로 다른 형태로 브라우저에 AI를 들여옵니다.',
        ],
        columns: [
          '앱',
          '형태',
          '가격과 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': 'WebBrain',
            '형태': '확장: Chrome, Firefox, Edge',
            '가격과 라이선스': '무료+유료 모델, GPL-3.0+',
            '핵심 차이': '기본 호스팅, 로컬 선택',
          },
          {
            '앱': '[Nanobrowser](/ko/power-local-llm/nanobrowser-review)',
            '형태': '확장: Chrome, Edge',
            '가격과 라이선스': '무료, Apache-2.0',
            '핵심 차이': '모델을 직접 연결',
          },
          {
            '앱': '[BrowserOS](/ko/power-local-llm/browseros-review)',
            '형태': 'Chromium 기반 자체 브라우저',
            '가격과 라이선스': '무료, AGPL-3.0',
            '핵심 차이': '부가 기능이 아닌 브라우저 자체',
          },
          {
            '앱': '[Page Assist](/ko/local-llms/page-assist-review)',
            '형태': '브라우저 사이드바',
            '가격과 라이선스': '무료, MIT',
            '핵심 차이': '로컬 모델용 사이드바 AI',
          },
          {
            '앱': '[Browser Use](/ko/power-local-llm/browser-use-review)',
            '형태': 'Python 라이브러리와 CLI',
            '가격과 라이선스': '라이브러리 무료, 클라우드 유료; MIT',
            '핵심 차이': '개발자 대상',
          },
        ],
        note: '다른 도구의 정보는 본 사이트 디렉터리 항목 기준이며 바뀔 수 있습니다. 각 프로젝트에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Claude Code나 Cursor에서 WebBrain을 쓸 수 있습니까?',
            a: '개발자에 따르면 가능합니다. 별도의 MCP 서버를 통해 코딩 에이전트가 로그인된 Chromium 브라우저에 작업을 맡길 수 있으며 Node.js 20 이상이 필요합니다. 브라우저 안의 승인 확인은 그대로 적용된다고 하므로 작업 범위를 좁게 지정하십시오.',
          },
          {
            q: 'WebBrain은 페이월을 우회합니까?',
            a: '개발자는 우회하지 않는다고 합니다. 페이월이 있다는 사실과 볼 수 있었던 내용을 알려 줍니다. 반면 흔한 쿠키 배너는 거부를 우선해 닫으려고 시도합니다. FAQ에 따르면 거부 선택지가 명확히 보이지 않으면 모두 수락을 선택합니다.',
          },
          {
            q: '개발자가 권장하는 로컬 모델은 무엇입니까?',
            a: 'FAQ는 2026년 4월 21일 기준으로 Qwen 3.6 35B를 제시하며, RTX 5090이 이상적이고 RTX 4090도 양자화하면 대체로 가능하다고 합니다. 이는 개발자의 권장 사항이며 본 사이트의 측정 결과가 아닙니다.',
          },
          {
            q: '스크린샷 가림 기능이 데이터를 보호합니까?',
            a: '그것만으로는 아닙니다. FAQ에 따르면 기본으로 꺼져 있고, 가능한 범위에서만 작동하며, 가려지지 않은 스크린샷이 전송될 수 있고, 모델로 보내는 페이지 텍스트는 다루지 않습니다.',
          },
          {
            q: 'WebBrain Companion은 무엇입니까?',
            a: '로컬 모델을 제공하거나, 지원되는 AI 구독을 내 컴퓨터의 주소를 통해 연결하는 별도의 데스크톱 앱입니다. 구독을 사용하면 요청은 여전히 해당 제공자에게 전달됩니다. 제품 페이지에 따르면 macOS 빌드는 Apple 공증을 받지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '자체 모델 서버로도 돌릴 수 있는 오픈소스 브라우저 에이전트를 찾는다면 WebBrain은 살펴볼 만합니다. 위험이 없는 사이트에서 시작하고, 승인 확인을 켜 둔 채 로컬 모델이 도구 호출을 충분히 처리하는지 확인하십시오.',
          '갓 설치한 상태를 비공개 환경으로 여기지 마십시오. 개인용이나 업무용 페이지에서 쓰기 전에 Compass에서 다른 제공자로 바꾸거나, 최소한 “Help Improve” 설정을 결정하십시오. 폭넓은 브라우저 권한이 받아들이기 어렵다면 더 단순한 채팅 사이드바가 맞을 수 있습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[WebBrain 웹사이트](https://www.webbrain.one/) — 제품 개요와 브라우저 요구 사항.',
          '[GitHub의 WebBrain](https://github.com/webbrain-one/webbrain) — README, 라이선스 고지, 개발 활동.',
          '[릴리스 49.2.0](https://github.com/webbrain-one/webbrain/releases/tag/49.2.0) — 버전과 출시일.',
          '[Chrome 매니페스트(49.2.0)](https://github.com/webbrain-one/webbrain/blob/49.2.0/src/chrome/manifest.json) — 요청 권한.',
          '[개인정보 처리방침](https://www.webbrain.one/privacy) — 데이터 처리, 보관 기간, 학습 설정.',
          '[FAQ](https://www.webbrain.one/docs/faq/) — 구독, Cloud Sync, 가림 기능, 권장 모델.',
          '[제공자 가이드](https://www.webbrain.one/docs/providers/) — Compass 무료 할당량과 로컬 제공자.',
          '[Ollama 가이드](https://www.webbrain.one/docs/ollama/) — 설정 절차와 문제 해결.',
          '[안전 가이드](https://www.webbrain.one/docs/safety/) — 모드, 승인 확인, 데이터 저장.',
          '[WebBrain Companion](https://www.webbrain.one/companion/) — 데스크톱 앱과 macOS 안내.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 또 다른 오픈소스 에이전트 확장 프로그램.',
          '[BrowserOS 리뷰](/ko/power-local-llm/browseros-review) — AI 에이전트가 내장된 Chromium 브라우저.',
          '[Browser Use 리뷰](/ko/power-local-llm/browser-use-review) — 개발자를 위한 브라우저 자동화.',
          '[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
