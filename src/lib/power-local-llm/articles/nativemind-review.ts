// NativeMind Review: open-source browser extension (Chrome, Firefox) for local AI through Ollama; stale-project warning ON
// Slug: nativemind-review
// Companion to: page-assist-review, nanobrowser-review, webbrain-review, browseros-review
// Facts verified 2026-12-22 against nativemind.app (home, privacy policy dated 2025-06-05, Ollama setup guide), the GitHub repository
// (README, CHANGELOG, wxt.config.ts, utils/search.ts, release v1.12.4), the Chrome Web Store listing and the Firefox Add-ons record.
// Not hands-on tested. Last upstream update 2026-03-23 (release v1.12.4 and last push) => more than 180 days: dead tier, warning at the top, 9 locales.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-22',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/nativemind-review-hero-en.webp',
    title: 'NativeMind Review: Local AI in Your Browser Through Ollama, With a Maintenance Warning',
    seoTitle: 'NativeMind Review: Local Browser AI via Ollama',
    intro: 'NativeMind is a browser extension that adds an AI assistant to Chrome and Firefox and, according to its maker, runs it on your own computer through Ollama. This review shows what it does, how to set it up, what its privacy statements cover and why you should check whether the project is still maintained.',
    metaDescription: 'NativeMind review: open-source Chrome and Firefox extension for chatting about pages and PDFs with Ollama models. Maintenance warning. Not hands-on tested by us.',
    twitterDescription: 'NativeMind review: an open-source browser extension for local AI through Ollama. What the maker claims, what to check first and why it may be unmaintained.',
    audience: 'People who want an AI assistant in their browser that uses models on their own computer, and who need to know whether the project is still maintained.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NativeMind review',
    targetKeywords: [
      'nativemind review',
      'nativemind extension',
      'nativemind ollama',
      'local ai browser extension',
      'private ai browser assistant',
      'open source browser ai',
    ],
    current_hardware_mentioned: ['Mac'],
    leadAnswerBlock: '**Warning: NativeMind has had no update since 23 March 2026 (version 1.12.4), so it may be unmaintained — check that it still works with your browser and your Ollama version before relying on it.** **NativeMind is an open-source browser extension that, according to its maker, runs AI models on your device through Ollama and offers chat, page summaries, translation and PDF questions.** This review covers version 1.12.4 and rests on public pages and source files, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is NativeMind a local AI app?',
        answer: 'According to its maker, yes: the extension talks to a model on your own computer, normally through Ollama, and the maker says it sends nothing to its servers. We did not test this.',
        bullets: [
          'You first install Ollama, or use the small in-browser trial model.',
          'Chrome and Firefox listings exist; the README lists Edge as coming soon.',
          'The last release is dated 23 March 2026, so check that it works before relying on it.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'Get NativeMind', anchor: 'get-it' },
      { label: 'At a Glance', anchor: 'at-a-glance' },
      { label: 'What NativeMind Is', anchor: 'what-is-nativemind' },
      { label: 'Local Models and Your Data', anchor: 'privacy' },
      { label: 'Ollama Setup', anchor: 'setup' },
      { label: 'Permissions and Open Points', anchor: 'permissions' },
      { label: 'Price and License', anchor: 'pricing' },
      { label: 'Alternatives', anchor: 'vs-alternatives' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'NativeMind is a browser extension that lets you chat with an AI about the page you are on, using a model that runs on your own computer.' },
          { type: 'plain-terms', text: 'You install the extension, run a model through Ollama and ask questions about pages, PDFs and images; the maker says nothing is sent to its servers.' },
        ],
        items: [
          'Local route: the maker says the extension runs models through Ollama, with a small in-browser trial model as a quick start.',
          'Privacy: the maker’s privacy policy says it does not collect, store or transmit personal data or user content; we did not verify this.',
          'Maintenance: no update since 23 March 2026 (version 1.12.4), so it may be unmaintained.',
          'Code: public on GitHub under AGPL-3.0.',
          'Cost: free according to the website, with no sign-up.',
        ],
        callouts: [
          { type: 'warning', text: 'Warning: NativeMind has had no update since 23 March 2026 (version 1.12.4), so it may be unmaintained — check that it still works with your browser and your Ollama version before relying on it.' },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get NativeMind',
        content: [
          '**You add NativeMind from your browser’s add-on store; the local model is a separate install.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            'Item': 'Chrome / Chromium',
            'Link': '[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)',
          },
          {
            'Item': 'Firefox',
            'Link': '[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nativemind)',
          },
          {
            'Item': 'Source code',
            'Link': '[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)',
          },
          {
            'Item': 'Website',
            'Link': '[nativemind.app](https://nativemind.app)',
          },
          {
            'Item': 'Privacy policy',
            'Link': '[NativeMind privacy policy](https://nativemind.app/privacy/)',
          },
        ],
        note: 'On 22 December 2026 the Chrome Web Store and Firefox Add-ons listings still showed version 1.12.3 (dated 9 March 2026); the GitHub release v1.12.4 of 23 March 2026 is newer. The README names Chrome, Firefox, Brave and Edge, but its Edge badge says coming soon and we found no Edge listing. The maker’s macOS setup guide asks for at least 16 GB RAM (24 GB or more recommended); no requirement is stated for the extension itself.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'NativeMind',
        ],
        rows: [
          {
            'Attribute': 'Version',
            'NativeMind': 'v1.12.4, released 23 March 2026',
          },
          {
            'Attribute': 'Last upstream update',
            'NativeMind': '23 March 2026 (GitHub)',
          },
          {
            'Attribute': 'Type',
            'NativeMind': 'Browser extension',
          },
          {
            'Attribute': 'Runs',
            'NativeMind': 'Local: Ollama or in-browser trial model',
          },
          {
            'Attribute': 'Works with local LLMs',
            'NativeMind': 'Yes, per README',
          },
          {
            'Attribute': 'Reads and acts on pages',
            'NativeMind': 'Yes, per website (Agent mode)',
          },
          {
            'Attribute': 'License',
            'NativeMind': 'AGPL-3.0',
          },
          {
            'Attribute': 'Price',
            'NativeMind': 'Free',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nativemind',
        title: 'What NativeMind Is',
        content: [
          '**NativeMind is a side-panel assistant that works on the page you have open, and the model comes from your own Ollama install.** The website names SUPERMIND PTE. LIMITED as the company. According to the README and the website, it offers:',
        ],
        items: [
          'Chat that continues across tabs, and summaries of the page you are on.',
          'Chat with PDFs and images, including screenshots.',
          'Translation of a whole page or a selection, with a side-by-side view.',
          'Writing tools for rewriting, proofreading and tone changes, plus custom Quick Actions.',
          'An Agent mode for multi-step tasks, a local web search and a Gmail assistant, according to the website.',
          'An interface in 12 languages according to the Chrome Web Store listing; the repository has translation files for Japanese and Korean.',
        ],
      },
      localCloud: {
        id: 'privacy',
        title: 'Local Models and Your Data',
        content: [
          '**The maker says processing runs on your device and that NativeMind does not collect, store or transmit personal data or user content.** Its [privacy policy](https://nativemind.app/privacy/), dated 5 June 2025, also says there is no tracking, analytics, telemetry or cookies, and that the extension may keep data in browser storage, which you can clear. We did not test these statements or audit the code for them.',
          '**Some actions still involve other services.** In the source code we read, the web-search function opens a Google results page in a browser tab ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)), so a search query reaches Google. According to the maker’s setup guide, models are downloaded from the internet before first use, and the in-browser trial model is fetched from a Hugging Face repository named in the source. Websites you open still receive whatever your browser sends them.',
          'The README says you can use all features without an internet connection after downloading a model. A web search is the clear exception, because it needs Google.',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Set Up NativeMind With Ollama',
        content: [
          '**The maker’s guide connects NativeMind to Ollama and lets the extension download the model.** These steps summarise that macOS guide; we did not run them.',
        ],
        numberedItems: [
          'Install [Ollama](https://ollama.com), move it to the Applications folder as the guide advises and install its command-line tools when asked.',
          'Install NativeMind from the Chrome Web Store or Firefox Add-ons and pin it to your toolbar.',
          'Open NativeMind; the guide says it detects Ollama on first launch and offers a “Re-scan for Ollama” button if it does not.',
          'Choose a model in NativeMind and select “Download & Install”.',
          'The guide names qwen3:4b (about 4 GB of memory) for 16 GB machines and qwen3:8b (about 8 GB) for machines with 24 GB or more.',
        ],
        note: 'The README also offers a quick trial with a small in-browser model (Qwen3-0.6B) and recommends 8 GB RAM or more for it; Ollama is its recommended route. The changelog lists LM Studio as a supported backend too. Memory and model advice is the maker’s, not our measurement; for Windows and Linux, check Ollama’s own requirements.',
      },
      control: {
        id: 'permissions',
        title: 'Permissions and Open Points',
        content: [
          '**The extension asks for broad page access, which an assistant that reads pages needs but which deserves a deliberate decision.** The [manifest settings in the source](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) request access to all websites, plus permissions such as tabs, scripting, web navigation, context menus and unlimited storage; the Chrome build also uses the side panel.',
          'The privacy policy explains three permissions: Active Tab to read and summarise pages, Storage for preferences, and host permissions to extract page content. The source requests more than these three, so read the policy and your browser’s permission prompt together.',
          'These are the points we would check before using it with private accounts:',
        ],
        items: [
          'Agent mode and the Gmail assistant act on pages and mail; the pages we read do not say whether they ask for approval before acting, so try them on a harmless account first.',
          'The newest release is dated 23 March 2026. Browser and Ollama updates since then may affect it, and a security problem found now may not be fixed.',
          'We found no terms of service page, and the privacy policy names no company address or country; contact is by email at [hi@nativemind.app](mailto:hi@nativemind.app).',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Price and License',
        content: [
          '**The extension is free, according to the website, which says it needs no sign-up and does no tracking.** With a local model there is no per-request fee; your own hardware and electricity are the cost.',
          'The code is under AGPL-3.0 (the Firefox Add-ons listing says AGPL-3.0-only), so you can read it and build it from source. We found no paid plan, subscription or hosted model on the pages we read.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NativeMind vs. Alternatives',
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
            'App': 'NativeMind',
            'Form': 'Extension: Chrome, Firefox',
            'Price and license': 'Free, AGPL-3.0',
            'Key difference': 'Ollama-based; last release Mar 2026',
          },
          {
            'App': '[Page Assist](/local-llms/page-assist-review)',
            'Form': 'Browser sidebar',
            'Price and license': 'Free, MIT',
            'Key difference': 'Sidebar AI for local models',
          },
          {
            'App': '[Nanobrowser](/power-local-llm/nanobrowser-review)',
            'Form': 'Extension: Chrome, Edge',
            'Price and license': 'Free, Apache-2.0',
            'Key difference': 'You connect your own model',
          },
          {
            'App': '[WebBrain](/power-local-llm/webbrain-review)',
            'Form': 'Extension: Chrome, Firefox, Edge',
            'Price and license': 'Free + paid model, GPL-3.0+',
            'Key difference': 'Hosted default, local optional',
          },
          {
            'App': '[BrowserOS](/power-local-llm/browseros-review)',
            'Form': 'Own Chromium-based browser',
            'Price and license': 'Free, AGPL-3.0',
            'Key difference': 'A whole browser, not an add-on',
          },
        ],
        note: 'Details on the other tools come from our directory entries and can change; check each project.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does NativeMind work offline?',
            a: 'The README says all features work without an internet connection once a model is downloaded. A web search is the exception: according to the source code it opens a Google results page, so it needs a connection. We did not test offline use.',
          },
          {
            q: 'Is NativeMind still maintained?',
            a: 'The repository’s last release and last push are both dated 23 March 2026, about nine months before this review, and the Chrome and Firefox listings still showed 1.12.3. Nothing we read says the project has ended, but a quiet period is a warning: check that it works with your browser and Ollama before relying on it.',
          },
          {
            q: 'Which models does the maker suggest?',
            a: 'The README names Deepseek, Qwen, Llama, Gemma, Mistral, Phi and gpt-oss models through Ollama. The setup guide suggests qwen3:4b for 16 GB machines and qwen3:8b for 24 GB or more. That is the maker’s advice, not our benchmark.',
          },
          {
            q: 'Can I use LM Studio instead of Ollama?',
            a: 'The changelog lists LM Studio support, and the source contains an LM Studio backend, but the README and website only describe Ollama and the in-browser trial model. Check the extension’s settings before you plan around it.',
          },
          {
            q: 'Does it work in Edge or Brave?',
            a: 'The README text names Chrome, Firefox, Brave and Edge, while its Edge badge says coming soon. We found store listings only for Chrome and Firefox, so treat other browsers as unconfirmed.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'NativeMind is worth a look only if you want an open-source browser assistant on Ollama and accept that it has had no update since 23 March 2026, about nine months before this review. The warning at the top applies: it may be unmaintained, so test it on a harmless page and confirm it works with your current browser and Ollama before relying on it.',
          'The maker says nothing leaves your device; treat that as its statement, not as something we tested, and remember that its web search goes through Google. If you need a project with recent updates, compare [Page Assist](/local-llms/page-assist-review) or [Nanobrowser](/power-local-llm/nanobrowser-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[NativeMind website](https://nativemind.app) — product summary, features, company name.',
          '[NativeMind on GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, license, activity.',
          '[Release v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — version and release date.',
          '[Changelog](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — release history, LM Studio support.',
          '[Manifest settings (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — requested permissions.',
          '[Web search source (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — how the search function works.',
          '[Privacy policy](https://nativemind.app/privacy/) — data handling, permissions, date.',
          '[Ollama setup guide](https://nativemind.app/blog/tutorial/ollama-setup) — steps, memory advice, model suggestions.',
          '[Chrome Web Store listing](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — version 1.12.3, update date, languages.',
          '[Firefox Add-ons listing](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — version 1.12.3, license, permissions.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Page Assist Review](/local-llms/page-assist-review) — a browser sidebar for local models.',
          '[Nanobrowser Review](/power-local-llm/nanobrowser-review) — an open-source browser agent extension.',
          '[WebBrain Review](/power-local-llm/webbrain-review) — a browser agent with a hosted default and local option.',
          '[The Complete Local LLM Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-22',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/nativemind-review-hero-de.webp',
    title: 'NativeMind im Test-Check: Lokale KI im Browser über Ollama, mit Wartungswarnung',
    seoTitle: 'NativeMind Review: Lokale Browser-KI mit Ollama',
    intro: 'NativeMind ist eine Browser-Erweiterung, die Chrome und Firefox um einen KI-Assistenten ergänzt und ihn laut Entwickler über Ollama auf Ihrem eigenen Rechner betreibt. Diese Rezension zeigt, was sie kann, wie die Einrichtung läuft, was die Datenschutzaussagen abdecken und warum Sie prüfen sollten, ob das Projekt noch gepflegt wird.',
    metaDescription: 'NativeMind Review: quelloffene Erweiterung für Chrome und Firefox, die mit Ollama-Modellen über Seiten und PDFs chattet. Wartungswarnung. Nicht selbst getestet.',
    twitterDescription: 'NativeMind Review: eine quelloffene Browser-Erweiterung für lokale KI über Ollama. Was der Entwickler zusagt, was Sie zuerst prüfen sollten und warum sie womöglich nicht mehr gepflegt wird.',
    audience: 'Personen, die einen KI-Assistenten im Browser wollen, der Modelle auf dem eigenen Rechner nutzt, und die wissen müssen, ob das Projekt noch gepflegt wird.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NativeMind review',
    targetKeywords: [
      'nativemind test',
      'nativemind erweiterung',
      'nativemind ollama',
      'lokale ki browser erweiterung',
      'private ki im browser',
      'open source browser ki',
    ],
    current_hardware_mentioned: ['Mac'],
    leadAnswerBlock: '**Warnung: NativeMind hat seit dem 23. März 2026 kein Update mehr erhalten (Version 1.12.4) und wird womöglich nicht mehr gepflegt – prüfen Sie, ob es mit Ihrem Browser und Ihrer Ollama-Version noch funktioniert, bevor Sie sich darauf verlassen.** **NativeMind ist eine quelloffene Browser-Erweiterung, die laut Entwickler KI-Modelle über Ollama auf Ihrem Gerät ausführt und Chat, Seitenzusammenfassungen, Übersetzung und Fragen zu PDFs bietet.** Diese Rezension bezieht sich auf Version 1.12.4 und stützt sich auf öffentliche Seiten und Quelldateien, nicht auf einen Praxistest.',
    quickAnswerTop: {
      de: {
        question: 'Ist NativeMind eine App für lokale KI?',
        answer: 'Laut Entwickler ja: Die Erweiterung spricht mit einem Modell auf Ihrem eigenen Rechner, normalerweise über Ollama, und sendet laut Entwickler nichts an dessen Server. Wir haben das nicht getestet.',
        bullets: [
          'Zuerst installieren Sie Ollama oder nutzen das kleine Testmodell im Browser.',
          'Es gibt Einträge für Chrome und Firefox; Edge nennt die README als „bald verfügbar“.',
          'Die letzte Version stammt vom 23. März 2026 – prüfen Sie, ob sie funktioniert, bevor Sie sich darauf verlassen.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'NativeMind beziehen', anchor: 'get-it' },
      { label: 'Auf einen Blick', anchor: 'at-a-glance' },
      { label: 'Was NativeMind ist', anchor: 'what-is-nativemind' },
      { label: 'Lokale Modelle und Ihre Daten', anchor: 'privacy' },
      { label: 'Einrichtung mit Ollama', anchor: 'setup' },
      { label: 'Berechtigungen und offene Punkte', anchor: 'permissions' },
      { label: 'Preis und Lizenz', anchor: 'pricing' },
      { label: 'Alternativen', anchor: 'vs-alternatives' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterlesen', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'NativeMind ist eine Browser-Erweiterung, mit der Sie über die aktuelle Seite mit einer KI chatten, deren Modell auf Ihrem eigenen Rechner läuft.' },
          { type: 'plain-terms', text: 'Sie installieren die Erweiterung, betreiben ein Modell über Ollama und stellen Fragen zu Seiten, PDFs und Bildern; laut Entwickler wird nichts an dessen Server gesendet.' },
        ],
        items: [
          'Lokaler Weg: Laut Entwickler führt die Erweiterung Modelle über Ollama aus; ein kleines Testmodell im Browser dient als schneller Einstieg.',
          'Datenschutz: Die Datenschutzerklärung des Entwicklers besagt, dass keine personenbezogenen Daten oder Nutzerinhalte erhoben, gespeichert oder übertragen werden; das haben wir nicht überprüft.',
          'Pflege: kein Update seit dem 23. März 2026 (Version 1.12.4), daher womöglich nicht mehr gepflegt.',
          'Code: öffentlich auf GitHub unter AGPL-3.0.',
          'Kosten: laut Website kostenlos und ohne Registrierung.',
        ],
        callouts: [
          { type: 'warning', text: 'Warnung: NativeMind hat seit dem 23. März 2026 kein Update mehr erhalten (Version 1.12.4) und wird womöglich nicht mehr gepflegt – prüfen Sie, ob es mit Ihrem Browser und Ihrer Ollama-Version noch funktioniert, bevor Sie sich darauf verlassen.' },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'NativeMind beziehen',
        content: [
          '**Sie fügen NativeMind über den Add-on-Store Ihres Browsers hinzu; das lokale Modell ist eine separate Installation.**',
        ],
        columns: [
          'Eintrag',
          'Link',
        ],
        rows: [
          {
            'Eintrag': 'Chrome / Chromium',
            'Link': '[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)',
          },
          {
            'Eintrag': 'Firefox',
            'Link': '[Firefox-Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nativemind)',
          },
          {
            'Eintrag': 'Quellcode',
            'Link': '[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)',
          },
          {
            'Eintrag': 'Website',
            'Link': '[nativemind.app](https://nativemind.app)',
          },
          {
            'Eintrag': 'Datenschutzerklärung',
            'Link': '[NativeMind-Datenschutzerklärung](https://nativemind.app/privacy/)',
          },
        ],
        note: 'Die Einträge im Chrome Web Store und bei Firefox-Add-ons zeigten bei unserer Prüfung am 22. Dezember 2026 noch Version 1.12.3 (aktualisiert am 9. März 2026); die GitHub-Version v1.12.4 vom 23. März 2026 ist neuer. Die README nennt Chrome, Firefox, Brave und Edge, doch ihr Edge-Badge lautet „bald verfügbar“, und wir fanden keinen Edge-Eintrag. Die macOS-Anleitung des Entwicklers verlangt mindestens 16 GB RAM (24 GB oder mehr empfohlen); für die Erweiterung selbst nennt er keine Anforderung.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'NativeMind',
        ],
        rows: [
          {
            'Merkmal': 'Version',
            'NativeMind': 'v1.12.4, veröffentlicht am 23. März 2026',
          },
          {
            'Merkmal': 'Letztes Upstream-Update',
            'NativeMind': '23. März 2026 (GitHub)',
          },
          {
            'Merkmal': 'Typ',
            'NativeMind': 'Browser-Erweiterung',
          },
          {
            'Merkmal': 'Läuft',
            'NativeMind': 'Lokal: Ollama oder Testmodell im Browser',
          },
          {
            'Merkmal': 'Funktioniert mit lokalen LLMs',
            'NativeMind': 'Ja, laut README',
          },
          {
            'Merkmal': 'Liest und bedient Seiten',
            'NativeMind': 'Ja, laut Website (Agent-Modus)',
          },
          {
            'Merkmal': 'Lizenz',
            'NativeMind': 'AGPL-3.0',
          },
          {
            'Merkmal': 'Preis',
            'NativeMind': 'Kostenlos',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nativemind',
        title: 'Was NativeMind ist',
        content: [
          '**NativeMind ist ein Seitenleisten-Assistent, der auf der gerade geöffneten Seite arbeitet; das Modell stammt aus Ihrer eigenen Ollama-Installation.** Die Website nennt SUPERMIND PTE. LIMITED als Unternehmen. Laut README und Website bietet es:',
        ],
        items: [
          'Chat, der über mehrere Tabs hinweg weiterläuft, und Zusammenfassungen der aktuellen Seite.',
          'Chat mit PDFs und Bildern, auch Screenshots.',
          'Übersetzung einer ganzen Seite oder einer Auswahl mit Nebeneinander-Ansicht.',
          'Schreibwerkzeuge zum Umformulieren, Korrekturlesen und Anpassen des Tons sowie eigene Schnellaktionen.',
          'Laut Website einen Agent-Modus für mehrstufige Aufgaben, eine lokale Websuche und einen Gmail-Assistenten.',
          'Laut Chrome-Web-Store-Eintrag eine Oberfläche in 12 Sprachen; das Repository enthält Übersetzungsdateien für Japanisch und Koreanisch.',
        ],
      },
      localCloud: {
        id: 'privacy',
        title: 'Lokale Modelle und Ihre Daten',
        content: [
          '**Laut Entwickler läuft die Verarbeitung auf Ihrem Gerät, und NativeMind erhebt, speichert oder überträgt keine personenbezogenen Daten oder Nutzerinhalte.** Die [Datenschutzerklärung](https://nativemind.app/privacy/) vom 5. Juni 2025 nennt außerdem kein Tracking, keine Analysen, keine Telemetrie und keine Cookies; die Erweiterung kann Daten im Browser-Speicher ablegen, den Sie leeren können. Wir haben diese Aussagen weder getestet noch den Code darauf geprüft.',
          '**Einige Aktionen betreffen dennoch andere Dienste.** Im von uns gelesenen Quellcode öffnet die Websuche eine Google-Ergebnisseite in einem Browser-Tab ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)); die Suchanfrage erreicht also Google. Laut Einrichtungsanleitung des Entwicklers werden Modelle vor dem ersten Einsatz aus dem Internet geladen, und das Testmodell im Browser wird aus einem im Quellcode genannten Hugging-Face-Repository bezogen. Websites, die Sie öffnen, erhalten weiterhin, was Ihr Browser ihnen sendet.',
          'Laut README lassen sich nach dem Herunterladen eines Modells alle Funktionen ohne Internetverbindung nutzen. Die Websuche ist die klare Ausnahme, weil sie Google braucht.',
        ],
      },
      setup: {
        id: 'setup',
        title: 'NativeMind mit Ollama einrichten',
        content: [
          '**Die Anleitung des Entwicklers verbindet NativeMind mit Ollama und lässt die Erweiterung das Modell herunterladen.** Die Schritte fassen diese macOS-Anleitung zusammen; wir haben sie nicht ausgeführt.',
        ],
        numberedItems: [
          'Installieren Sie [Ollama](https://ollama.com), verschieben Sie es wie empfohlen in den Ordner „Programme“ und installieren Sie auf Nachfrage die Kommandozeilen-Werkzeuge.',
          'Installieren Sie NativeMind aus dem Chrome Web Store oder von Firefox-Add-ons und heften Sie es an die Symbolleiste.',
          'Öffnen Sie NativeMind; laut Anleitung erkennt es Ollama beim ersten Start und bietet andernfalls die Schaltfläche „Re-scan for Ollama“ an.',
          'Wählen Sie in NativeMind ein Modell und klicken Sie auf „Download & Install“.',
          'Die Anleitung nennt qwen3:4b (etwa 4 GB Arbeitsspeicher) für Rechner mit 16 GB und qwen3:8b (etwa 8 GB) für Rechner mit 24 GB oder mehr.',
        ],
        note: 'Die README bietet außerdem einen schnellen Test mit einem kleinen Modell im Browser (Qwen3-0.6B) und empfiehlt dafür 8 GB RAM oder mehr; Ollama ist der empfohlene Weg. Das Changelog nennt zudem LM Studio als unterstütztes Backend. Speicher- und Modellempfehlungen stammen vom Entwickler, nicht aus unseren Messungen; für Windows und Linux prüfen Sie die Anforderungen von Ollama selbst.',
      },
      control: {
        id: 'permissions',
        title: 'Berechtigungen und offene Punkte',
        content: [
          '**Die Erweiterung verlangt weitreichenden Seitenzugriff, den ein Assistent zum Lesen von Seiten braucht, der aber eine bewusste Entscheidung verdient.** Die [Manifest-Einstellungen im Quellcode](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) fordern Zugriff auf alle Websites sowie Berechtigungen wie Tabs, Skripte, Navigation, Kontextmenüs und unbegrenzten Speicher; der Chrome-Build nutzt zudem die Seitenleiste.',
          'Die Datenschutzerklärung erläutert drei Berechtigungen: „Active Tab“ zum Lesen und Zusammenfassen von Seiten, „Storage“ für Einstellungen und Host-Berechtigungen zum Auslesen von Seiteninhalten. Der Quellcode fordert mehr als diese drei; lesen Sie daher die Erklärung zusammen mit der Berechtigungsabfrage Ihres Browsers.',
          'Diese Punkte würden wir prüfen, bevor Sie es mit privaten Konten nutzen:',
        ],
        items: [
          'Agent-Modus und Gmail-Assistent handeln auf Seiten und in E-Mails; die von uns gelesenen Seiten sagen nicht, ob sie vor dem Handeln um Freigabe bitten – testen Sie sie daher zuerst mit einem harmlosen Konto.',
          'Die neueste Version stammt vom 23. März 2026. Browser- und Ollama-Updates seitdem können sie beeinträchtigen, und ein jetzt entdecktes Sicherheitsproblem wird womöglich nicht behoben.',
          'Wir fanden keine Nutzungsbedingungen, und die Datenschutzerklärung nennt weder Firmenadresse noch Land; Kontakt per E-Mail an [hi@nativemind.app](mailto:hi@nativemind.app).',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und Lizenz',
        content: [
          '**Die Erweiterung ist laut Website kostenlos, braucht keine Registrierung und betreibt kein Tracking.** Mit einem lokalen Modell fallen keine Gebühren pro Anfrage an; Kosten entstehen durch Ihre Hardware und den Strom.',
          'Der Code steht unter AGPL-3.0 (der Firefox-Eintrag nennt AGPL-3.0-only); Sie können ihn lesen und aus dem Quellcode bauen. Einen Bezahltarif, ein Abonnement oder ein gehostetes Modell fanden wir auf den gelesenen Seiten nicht.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NativeMind im Vergleich zu Alternativen',
        content: [
          'Diese vier Verzeichniseinträge bringen ebenfalls KI in den Browser, in unterschiedlicher Form.',
        ],
        columns: [
          'App',
          'Form',
          'Preis und Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            'App': 'NativeMind',
            'Form': 'Erweiterung: Chrome, Firefox',
            'Preis und Lizenz': 'Gratis, AGPL-3.0',
            'Hauptunterschied': 'Ollama-basiert; letzte Version Mär. 2026',
          },
          {
            'App': '[Page Assist](/de/local-llms/page-assist-review)',
            'Form': 'Browser-Seitenleiste',
            'Preis und Lizenz': 'Gratis, MIT',
            'Hauptunterschied': 'Seitenleisten-KI für lokale Modelle',
          },
          {
            'App': '[Nanobrowser](/de/power-local-llm/nanobrowser-review)',
            'Form': 'Erweiterung: Chrome, Edge',
            'Preis und Lizenz': 'Gratis, Apache-2.0',
            'Hauptunterschied': 'Eigenes Modell anbinden',
          },
          {
            'App': '[WebBrain](/de/power-local-llm/webbrain-review)',
            'Form': 'Erweiterung: Chrome, Firefox, Edge',
            'Preis und Lizenz': 'Gratis + Bezahlmodell, GPL-3.0+',
            'Hauptunterschied': 'Standard gehostet, lokal optional',
          },
          {
            'App': '[BrowserOS](/de/power-local-llm/browseros-review)',
            'Form': 'Eigener Chromium-Browser',
            'Preis und Lizenz': 'Gratis, AGPL-3.0',
            'Hauptunterschied': 'Ein ganzer Browser, kein Add-on',
          },
        ],
        note: 'Angaben zu den anderen Tools stammen aus unseren Verzeichniseinträgen und können sich ändern; prüfen Sie jedes Projekt selbst.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert NativeMind offline?',
            a: 'Laut README funktionieren alle Funktionen ohne Internetverbindung, sobald ein Modell heruntergeladen ist. Die Websuche ist die Ausnahme: Laut Quellcode öffnet sie eine Google-Ergebnisseite und braucht daher eine Verbindung. Offline-Betrieb haben wir nicht getestet.',
          },
          {
            q: 'Wird NativeMind noch gepflegt?',
            a: 'Letzte Version und letzter Push des Repositorys stammen beide vom 23. März 2026, etwa neun Monate vor dieser Rezension, und die Einträge für Chrome und Firefox zeigten noch 1.12.3. Nichts, was wir gelesen haben, besagt, dass das Projekt beendet ist; eine ruhige Phase ist aber eine Warnung: Prüfen Sie, ob es mit Ihrem Browser und Ollama funktioniert, bevor Sie sich darauf verlassen.',
          },
          {
            q: 'Welche Modelle empfiehlt der Entwickler?',
            a: 'Die README nennt Deepseek-, Qwen-, Llama-, Gemma-, Mistral-, Phi- und gpt-oss-Modelle über Ollama. Die Einrichtungsanleitung schlägt qwen3:4b für Rechner mit 16 GB und qwen3:8b für 24 GB oder mehr vor. Das ist die Empfehlung des Entwicklers, kein Benchmark von uns.',
          },
          {
            q: 'Kann ich LM Studio statt Ollama nutzen?',
            a: 'Das Changelog nennt LM-Studio-Unterstützung, und der Quellcode enthält ein LM-Studio-Backend, doch README und Website beschreiben nur Ollama und das Testmodell im Browser. Prüfen Sie die Einstellungen der Erweiterung, bevor Sie damit planen.',
          },
          {
            q: 'Läuft es in Edge oder Brave?',
            a: 'Der README-Text nennt Chrome, Firefox, Brave und Edge, während das Edge-Badge „bald verfügbar“ lautet. Store-Einträge fanden wir nur für Chrome und Firefox; andere Browser sind daher unbestätigt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'NativeMind lohnt einen Blick nur, wenn Sie einen quelloffenen Browser-Assistenten auf Ollama-Basis wollen und akzeptieren, dass er seit dem 23. März 2026 kein Update erhalten hat, rund neun Monate vor dieser Rezension. Die Warnung oben gilt: Womöglich wird es nicht mehr gepflegt; testen Sie es auf einer harmlosen Seite und prüfen Sie die Funktion mit Ihrem aktuellen Browser und Ollama, bevor Sie sich darauf verlassen.',
          'Der Entwickler sagt, dass nichts Ihr Gerät verlässt; sehen Sie das als dessen Aussage, nicht als von uns Getestetes, und beachten Sie, dass die Websuche über Google läuft. Wenn Sie ein Projekt mit aktuellen Updates brauchen, vergleichen Sie [Page Assist](/de/local-llms/page-assist-review) oder [Nanobrowser](/de/power-local-llm/nanobrowser-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[NativeMind-Website](https://nativemind.app) — Produktüberblick, Funktionen, Firmenname.',
          '[NativeMind auf GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, Lizenz, Aktivität.',
          '[Version v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — Version und Veröffentlichungsdatum.',
          '[Changelog](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — Versionsverlauf, LM-Studio-Unterstützung.',
          '[Manifest-Einstellungen (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — angeforderte Berechtigungen.',
          '[Quelle der Websuche (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — Funktionsweise der Suche.',
          '[Datenschutzerklärung](https://nativemind.app/privacy/) — Datenverarbeitung, Berechtigungen, Datum.',
          '[Ollama-Einrichtungsanleitung](https://nativemind.app/blog/tutorial/ollama-setup) — Schritte, Speicherempfehlung, Modellvorschläge.',
          '[Eintrag im Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — Version 1.12.3, Aktualisierungsdatum, Sprachen.',
          '[Eintrag bei Firefox-Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — Version 1.12.3, Lizenz, Berechtigungen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Page Assist im Test](/de/local-llms/page-assist-review) — eine Browser-Seitenleiste für lokale Modelle.',
          '[Nanobrowser Rezension](/de/power-local-llm/nanobrowser-review) — eine quelloffene Browser-Agent-Erweiterung.',
          '[WebBrain im Test](/de/power-local-llm/webbrain-review) — ein Browser-Agent mit gehostetem Standard und lokaler Option.',
          '[Das komplette Verzeichnis für lokale LLM-Software](/de/directory) — weitere lokale KI-Tools.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-22',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/nativemind-review-hero-es.webp',
    title: 'Reseña de NativeMind: IA local en el navegador con Ollama, con aviso de mantenimiento',
    seoTitle: 'Reseña de NativeMind: IA local en el navegador',
    intro: 'NativeMind es una extensión que añade un asistente de IA a Chrome y Firefox y, según su desarrollador, lo ejecuta en tu propio equipo con Ollama. Esta reseña explica qué hace, cómo configurarla, qué cubren sus declaraciones de privacidad y por qué conviene comprobar si el proyecto sigue mantenido.',
    metaDescription: 'Reseña de NativeMind: extensión de código abierto para Chrome y Firefox que conversa sobre páginas y PDF con modelos de Ollama. Aviso de mantenimiento. No probada por nosotros.',
    twitterDescription: 'Reseña de NativeMind: una extensión de código abierto para IA local con Ollama. Qué afirma el desarrollador, qué revisar primero y por qué puede estar sin mantenimiento.',
    audience: 'Personas que quieren un asistente de IA en el navegador que use modelos de su propio equipo y necesitan saber si el proyecto sigue mantenido.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NativeMind review',
    targetKeywords: [
      'reseña nativemind',
      'extensión nativemind',
      'nativemind ollama',
      'extensión navegador ia local',
      'asistente ia privado navegador',
      'ia navegador código abierto',
    ],
    current_hardware_mentioned: ['Mac'],
    leadAnswerBlock: '**Aviso: NativeMind no recibe ninguna actualización desde el 23 de marzo de 2026 (versión 1.12.4) y puede estar sin mantenimiento; comprueba que sigue funcionando con tu navegador y tu versión de Ollama antes de depender de ella.** **NativeMind es una extensión de navegador de código abierto que, según su desarrollador, ejecuta modelos de IA en tu dispositivo con Ollama y ofrece chat, resúmenes de páginas, traducción y preguntas sobre PDF.** Esta reseña cubre la versión 1.12.4 y se basa en páginas públicas y archivos de código, no en pruebas propias.',
    quickAnswerTop: {
      es: {
        question: '¿Es NativeMind una app de IA local?',
        answer: 'Según su desarrollador, sí: la extensión habla con un modelo de tu propio equipo, normalmente con Ollama, y el desarrollador dice que no envía nada a sus servidores. No lo hemos probado.',
        bullets: [
          'Primero instalas Ollama o usas el pequeño modelo de prueba del navegador.',
          'Hay fichas para Chrome y Firefox; el README indica Edge como «próximamente».',
          'La última versión es del 23 de marzo de 2026: comprueba que funciona antes de depender de ella.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Obtener NativeMind', anchor: 'get-it' },
      { label: 'De un vistazo', anchor: 'at-a-glance' },
      { label: 'Qué es NativeMind', anchor: 'what-is-nativemind' },
      { label: 'Modelos locales y tus datos', anchor: 'privacy' },
      { label: 'Configuración con Ollama', anchor: 'setup' },
      { label: 'Permisos y puntos abiertos', anchor: 'permissions' },
      { label: 'Precio y licencia', anchor: 'pricing' },
      { label: 'Alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'NativeMind es una extensión de navegador que te permite conversar con una IA sobre la página que estás viendo, con un modelo que se ejecuta en tu propio equipo.' },
          { type: 'plain-terms', text: 'Instalas la extensión, ejecutas un modelo con Ollama y haces preguntas sobre páginas, PDF e imágenes; el desarrollador dice que no se envía nada a sus servidores.' },
        ],
        items: [
          'Vía local: según el desarrollador, la extensión ejecuta modelos con Ollama, con un pequeño modelo de prueba en el navegador para empezar rápido.',
          'Privacidad: la política del desarrollador dice que no recopila, almacena ni transmite datos personales ni contenido del usuario; no lo hemos verificado.',
          'Mantenimiento: sin actualizaciones desde el 23 de marzo de 2026 (versión 1.12.4), así que puede estar sin mantenimiento.',
          'Código: público en GitHub bajo AGPL-3.0.',
          'Coste: gratis según el sitio web, sin registro.',
        ],
        callouts: [
          { type: 'warning', text: 'Aviso: NativeMind no recibe ninguna actualización desde el 23 de marzo de 2026 (versión 1.12.4) y puede estar sin mantenimiento; comprueba que sigue funcionando con tu navegador y tu versión de Ollama antes de depender de ella.' },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtener NativeMind',
        content: [
          '**Añades NativeMind desde la tienda de extensiones de tu navegador; el modelo local es una instalación aparte.**',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            'Elemento': 'Chrome / Chromium',
            'Enlace': '[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)',
          },
          {
            'Elemento': 'Firefox',
            'Enlace': '[Complementos de Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind)',
          },
          {
            'Elemento': 'Código fuente',
            'Enlace': '[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)',
          },
          {
            'Elemento': 'Sitio web',
            'Enlace': '[nativemind.app](https://nativemind.app)',
          },
          {
            'Elemento': 'Política de privacidad',
            'Enlace': '[Política de privacidad de NativeMind](https://nativemind.app/privacy/)',
          },
        ],
        note: 'Las fichas de Chrome Web Store y de los complementos de Firefox seguían mostrando la versión 1.12.3 (actualizada el 9 de marzo de 2026) cuando las revisamos el 22 de diciembre de 2026; la versión v1.12.4 de GitHub, del 23 de marzo de 2026, es más reciente. El README nombra Chrome, Firefox, Brave y Edge, pero su insignia de Edge dice «próximamente» y no encontramos ficha de Edge. La guía de macOS del desarrollador pide al menos 16 GB de RAM (se recomiendan 24 GB o más); para la extensión en sí no indica requisitos.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Atributo',
          'NativeMind',
        ],
        rows: [
          {
            'Atributo': 'Versión',
            'NativeMind': 'v1.12.4, publicada el 23 de marzo de 2026',
          },
          {
            'Atributo': 'Última actualización upstream',
            'NativeMind': '23 de marzo de 2026 (GitHub)',
          },
          {
            'Atributo': 'Tipo',
            'NativeMind': 'Extensión de navegador',
          },
          {
            'Atributo': 'Se ejecuta',
            'NativeMind': 'Local: Ollama o modelo de prueba del navegador',
          },
          {
            'Atributo': 'Funciona con LLM locales',
            'NativeMind': 'Sí, según el README',
          },
          {
            'Atributo': 'Lee y maneja páginas',
            'NativeMind': 'Sí, según el sitio (modo Agente)',
          },
          {
            'Atributo': 'Licencia',
            'NativeMind': 'AGPL-3.0',
          },
          {
            'Atributo': 'Precio',
            'NativeMind': 'Gratis',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nativemind',
        title: 'Qué es NativeMind',
        content: [
          '**NativeMind es un asistente de panel lateral que trabaja sobre la página abierta; el modelo viene de tu propia instalación de Ollama.** El sitio web nombra a SUPERMIND PTE. LIMITED como empresa. Según el README y el sitio, ofrece:',
        ],
        items: [
          'Chat que continúa entre pestañas y resúmenes de la página en la que estás.',
          'Chat con PDF e imágenes, incluidas capturas de pantalla.',
          'Traducción de una página completa o de una selección, con vista lado a lado.',
          'Herramientas de escritura para reformular, revisar y cambiar el tono, además de acciones rápidas personalizadas.',
          'Según el sitio, un modo Agente para tareas de varios pasos, una búsqueda web local y un asistente de Gmail.',
          'Según la ficha de Chrome Web Store, una interfaz en 12 idiomas; el repositorio incluye archivos de traducción para japonés y coreano.',
        ],
      },
      localCloud: {
        id: 'privacy',
        title: 'Modelos locales y tus datos',
        content: [
          '**El desarrollador dice que el procesamiento se ejecuta en tu dispositivo y que NativeMind no recopila, almacena ni transmite datos personales ni contenido del usuario.** Su [política de privacidad](https://nativemind.app/privacy/), con fecha del 5 de junio de 2025, afirma además que no hay seguimiento, analítica, telemetría ni cookies, y que la extensión puede guardar datos en el almacenamiento del navegador, que puedes borrar. No hemos probado estas declaraciones ni auditado el código al respecto.',
          '**Algunas acciones sí implican otros servicios.** En el código fuente que leímos, la función de búsqueda web abre una página de resultados de Google en una pestaña ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)), de modo que la consulta llega a Google. Según la guía de instalación del desarrollador, los modelos se descargan de internet antes del primer uso, y el modelo de prueba del navegador procede de un repositorio de Hugging Face citado en el código. Los sitios web que abres siguen recibiendo lo que tu navegador les envía.',
          'El README dice que puedes usar todas las funciones sin conexión a internet después de descargar un modelo. La búsqueda web es la excepción clara, porque necesita Google.',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Configurar NativeMind con Ollama',
        content: [
          '**La guía del desarrollador conecta NativeMind con Ollama y deja que la extensión descargue el modelo.** Estos pasos resumen esa guía de macOS; no los hemos ejecutado.',
        ],
        numberedItems: [
          'Instala [Ollama](https://ollama.com), muévelo a la carpeta Aplicaciones como aconseja la guía e instala sus herramientas de línea de comandos cuando se te pida.',
          'Instala NativeMind desde Chrome Web Store o los complementos de Firefox y fíjalo en la barra de herramientas.',
          'Abre NativeMind; según la guía, detecta Ollama en el primer inicio y, si no, ofrece un botón «Re-scan for Ollama».',
          'Elige un modelo en NativeMind y selecciona «Download & Install».',
          'La guía menciona qwen3:4b (unos 4 GB de memoria) para equipos de 16 GB y qwen3:8b (unos 8 GB) para equipos de 24 GB o más.',
        ],
        note: 'El README también ofrece una prueba rápida con un modelo pequeño en el navegador (Qwen3-0.6B) y recomienda 8 GB de RAM o más para ello; Ollama es la vía recomendada. El registro de cambios menciona además LM Studio como backend compatible. Los consejos de memoria y modelo son del desarrollador, no mediciones nuestras; para Windows y Linux, consulta los requisitos de Ollama.',
      },
      control: {
        id: 'permissions',
        title: 'Permisos y puntos abiertos',
        content: [
          '**La extensión pide un acceso amplio a las páginas, algo que necesita un asistente que lee páginas pero que merece una decisión consciente.** Los [ajustes del manifiesto en el código fuente](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) piden acceso a todos los sitios web, además de permisos como pestañas, scripts, navegación web, menús contextuales y almacenamiento ilimitado; la versión de Chrome usa también el panel lateral.',
          'La política de privacidad explica tres permisos: Active Tab para leer y resumir páginas, Storage para las preferencias y permisos de host para extraer el contenido de las páginas. El código pide más que esos tres, así que lee la política junto con el aviso de permisos de tu navegador.',
          'Estos son los puntos que revisaríamos antes de usarla con cuentas privadas:',
        ],
        items: [
          'El modo Agente y el asistente de Gmail actúan sobre páginas y correo; las páginas que leímos no dicen si piden aprobación antes de actuar, así que pruébalos primero con una cuenta sin importancia.',
          'La versión más reciente es del 23 de marzo de 2026. Las actualizaciones del navegador y de Ollama desde entonces pueden afectarla, y un problema de seguridad descubierto ahora podría no corregirse.',
          'No encontramos página de condiciones de servicio, y la política de privacidad no nombra dirección de empresa ni país; contacto por correo en [hi@nativemind.app](mailto:hi@nativemind.app).',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y licencia',
        content: [
          '**La extensión es gratuita según el sitio web, que dice que no requiere registro ni hace seguimiento.** Con un modelo local no hay coste por consulta; el coste es tu hardware y la electricidad.',
          'El código está bajo AGPL-3.0 (la ficha de Firefox indica AGPL-3.0-only), así que puedes leerlo y compilarlo desde el código fuente. No encontramos plan de pago, suscripción ni modelo alojado en las páginas que leímos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NativeMind frente a alternativas',
        content: [
          'Estas cuatro fichas del directorio también llevan IA al navegador, de formas distintas.',
        ],
        columns: [
          'App',
          'Formato',
          'Precio y licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            'App': 'NativeMind',
            'Formato': 'Extensión: Chrome, Firefox',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Diferencia clave': 'Basado en Ollama; última versión mar. 2026',
          },
          {
            'App': '[Page Assist](/es/local-llms/page-assist-review)',
            'Formato': 'Barra lateral del navegador',
            'Precio y licencia': 'Gratis, MIT',
            'Diferencia clave': 'IA en barra lateral para modelos locales',
          },
          {
            'App': '[Nanobrowser](/es/power-local-llm/nanobrowser-review)',
            'Formato': 'Extensión: Chrome, Edge',
            'Precio y licencia': 'Gratis, Apache-2.0',
            'Diferencia clave': 'Conectas tu propio modelo',
          },
          {
            'App': '[WebBrain](/es/power-local-llm/webbrain-review)',
            'Formato': 'Extensión: Chrome, Firefox, Edge',
            'Precio y licencia': 'Gratis + modelo de pago, GPL-3.0+',
            'Diferencia clave': 'Alojado por defecto, local opcional',
          },
          {
            'App': '[BrowserOS](/es/power-local-llm/browseros-review)',
            'Formato': 'Navegador propio basado en Chromium',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Diferencia clave': 'Un navegador entero, no un complemento',
          },
        ],
        note: 'Los detalles de las otras herramientas proceden de nuestras fichas del directorio y pueden cambiar; revisa cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona NativeMind sin conexión?',
            a: 'El README dice que todas las funciones trabajan sin conexión a internet una vez descargado un modelo. La búsqueda web es la excepción: según el código fuente abre una página de resultados de Google, por lo que necesita conexión. No hemos probado el uso sin conexión.',
          },
          {
            q: '¿Sigue mantenido NativeMind?',
            a: 'La última versión y el último push del repositorio son del 23 de marzo de 2026, unos nueve meses antes de esta reseña, y las fichas de Chrome y Firefox seguían mostrando la 1.12.3. Nada de lo que leímos dice que el proyecto haya terminado, pero un periodo sin actividad es una advertencia: comprueba que funciona con tu navegador y Ollama antes de depender de él.',
          },
          {
            q: '¿Qué modelos sugiere el desarrollador?',
            a: 'El README nombra modelos Deepseek, Qwen, Llama, Gemma, Mistral, Phi y gpt-oss con Ollama. La guía de instalación sugiere qwen3:4b para equipos de 16 GB y qwen3:8b para 24 GB o más. Es el consejo del desarrollador, no un benchmark nuestro.',
          },
          {
            q: '¿Puedo usar LM Studio en lugar de Ollama?',
            a: 'El registro de cambios menciona compatibilidad con LM Studio y el código contiene un backend de LM Studio, pero el README y el sitio solo describen Ollama y el modelo de prueba del navegador. Revisa los ajustes de la extensión antes de planificar con ello.',
          },
          {
            q: '¿Funciona en Edge o Brave?',
            a: 'El texto del README nombra Chrome, Firefox, Brave y Edge, mientras que su insignia de Edge dice «próximamente». Solo encontramos fichas de tienda para Chrome y Firefox, así que los demás navegadores quedan sin confirmar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'NativeMind solo merece la pena si quieres un asistente de navegador de código abierto basado en Ollama y aceptas que no recibe ninguna actualización desde el 23 de marzo de 2026, unos nueve meses antes de esta reseña. Vale el aviso del principio: puede estar sin mantenimiento; pruébalo en una página sin importancia y comprueba que funciona con tu navegador y tu Ollama actuales antes de depender de él.',
          'El desarrollador dice que nada sale de tu dispositivo; tómalo como su declaración, no como algo que hayamos probado, y recuerda que su búsqueda web pasa por Google. Si necesitas un proyecto con actualizaciones recientes, compara [Page Assist](/es/local-llms/page-assist-review) o [Nanobrowser](/es/power-local-llm/nanobrowser-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de NativeMind](https://nativemind.app) — resumen del producto, funciones, nombre de la empresa.',
          '[NativeMind en GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, licencia, actividad.',
          '[Versión v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — versión y fecha de publicación.',
          '[Registro de cambios](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — historial, compatibilidad con LM Studio.',
          '[Ajustes del manifiesto (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — permisos solicitados.',
          '[Fuente de la búsqueda web (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — cómo funciona la búsqueda.',
          '[Política de privacidad](https://nativemind.app/privacy/) — tratamiento de datos, permisos, fecha.',
          '[Guía de instalación con Ollama](https://nativemind.app/blog/tutorial/ollama-setup) — pasos, consejos de memoria, modelos sugeridos.',
          '[Ficha de Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — versión 1.12.3, fecha de actualización, idiomas.',
          '[Ficha de complementos de Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — versión 1.12.3, licencia, permisos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Page Assist](/es/local-llms/page-assist-review) — una barra lateral de navegador para modelos locales.',
          '[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review) — una extensión de agente de navegador de código abierto.',
          '[Reseña de WebBrain](/es/power-local-llm/webbrain-review) — un agente de navegador con modelo alojado por defecto y opción local.',
          '[El directorio completo de software LLM local](/es/directory) — más herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-22',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/nativemind-review-hero-fr.webp',
    title: 'Avis NativeMind : l’IA locale dans le navigateur via Ollama, avec un avertissement de maintenance',
    seoTitle: 'Avis NativeMind : IA locale du navigateur via Ollama',
    intro: 'NativeMind est une extension qui ajoute un assistant IA à Chrome et Firefox et, selon son éditeur, l’exécute sur votre propre ordinateur via Ollama. Cet avis présente ses fonctions, sa mise en place, ce que couvrent ses déclarations de confidentialité et pourquoi vous devriez vérifier si le projet est encore maintenu.',
    metaDescription: 'Avis NativeMind : extension open source pour Chrome et Firefox qui dialogue sur des pages et des PDF avec des modèles Ollama. Avertissement de maintenance. Non testé par nos soins.',
    twitterDescription: 'Avis NativeMind : une extension open source pour l’IA locale via Ollama. Ce que l’éditeur affirme, ce qu’il faut vérifier d’abord et pourquoi elle n’est peut-être plus maintenue.',
    audience: 'Personnes qui veulent un assistant IA dans le navigateur utilisant des modèles sur leur propre ordinateur et qui doivent savoir si le projet est encore maintenu.',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NativeMind review',
    targetKeywords: [
      'avis nativemind',
      'extension nativemind',
      'nativemind ollama',
      'extension navigateur ia locale',
      'assistant ia privé navigateur',
      'ia navigateur open source',
    ],
    current_hardware_mentioned: ['Mac'],
    leadAnswerBlock: '**Avertissement : NativeMind n’a reçu aucune mise à jour depuis le 23 mars 2026 (version 1.12.4) et n’est peut-être plus maintenu ; vérifiez qu’il fonctionne encore avec votre navigateur et votre version d’Ollama avant de vous y fier.** **NativeMind est une extension de navigateur open source qui, selon son éditeur, exécute des modèles d’IA sur votre appareil via Ollama et propose le chat, des résumés de pages, la traduction et des questions sur les PDF.** Cet avis porte sur la version 1.12.4 et repose sur des pages publiques et des fichiers sources, non sur un test pratique.',
    quickAnswerTop: {
      fr: {
        question: 'NativeMind est-il une application d’IA locale ?',
        answer: 'Selon son éditeur, oui : l’extension dialogue avec un modèle sur votre propre ordinateur, normalement via Ollama, et l’éditeur affirme ne rien envoyer à ses serveurs. Nous ne l’avons pas testé.',
        bullets: [
          'Vous installez d’abord Ollama ou utilisez le petit modèle d’essai intégré au navigateur.',
          'Des fiches existent pour Chrome et Firefox ; le README indique Edge comme « bientôt disponible ».',
          'La dernière version date du 23 mars 2026 : vérifiez qu’elle fonctionne avant de vous y fier.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Obtenir NativeMind', anchor: 'get-it' },
      { label: 'En un coup d’œil', anchor: 'at-a-glance' },
      { label: 'Ce qu’est NativeMind', anchor: 'what-is-nativemind' },
      { label: 'Modèles locaux et vos données', anchor: 'privacy' },
      { label: 'Installation avec Ollama', anchor: 'setup' },
      { label: 'Autorisations et points ouverts', anchor: 'permissions' },
      { label: 'Prix et licence', anchor: 'pricing' },
      { label: 'Alternatives', anchor: 'vs-alternatives' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'À lire aussi', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'NativeMind est une extension de navigateur qui permet de dialoguer avec une IA à propos de la page consultée, avec un modèle exécuté sur votre propre ordinateur.' },
          { type: 'plain-terms', text: 'Vous installez l’extension, exécutez un modèle via Ollama et posez des questions sur des pages, PDF et images ; l’éditeur affirme que rien n’est envoyé à ses serveurs.' },
        ],
        items: [
          'Voie locale : selon l’éditeur, l’extension exécute des modèles via Ollama, avec un petit modèle d’essai dans le navigateur pour démarrer vite.',
          'Confidentialité : la politique de l’éditeur indique qu’il ne collecte, ne conserve ni ne transmet de données personnelles ou de contenus utilisateur ; nous ne l’avons pas vérifié.',
          'Maintenance : aucune mise à jour depuis le 23 mars 2026 (version 1.12.4), donc peut-être plus maintenu.',
          'Code : public sur GitHub sous AGPL-3.0.',
          'Coût : gratuit selon le site, sans inscription.',
        ],
        callouts: [
          { type: 'warning', text: 'Avertissement : NativeMind n’a reçu aucune mise à jour depuis le 23 mars 2026 (version 1.12.4) et n’est peut-être plus maintenu ; vérifiez qu’il fonctionne encore avec votre navigateur et votre version d’Ollama avant de vous y fier.' },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir NativeMind',
        content: [
          '**Vous ajoutez NativeMind depuis la boutique de modules de votre navigateur ; le modèle local s’installe séparément.**',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Chrome / Chromium',
            'Lien': '[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)',
          },
          {
            'Élément': 'Firefox',
            'Lien': '[Modules Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind)',
          },
          {
            'Élément': 'Code source',
            'Lien': '[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)',
          },
          {
            'Élément': 'Site web',
            'Lien': '[nativemind.app](https://nativemind.app)',
          },
          {
            'Élément': 'Politique de confidentialité',
            'Lien': '[Politique de confidentialité NativeMind](https://nativemind.app/privacy/)',
          },
        ],
        note: 'Les fiches du Chrome Web Store et de Firefox indiquaient encore la version 1.12.3 (mise à jour le 9 mars 2026) lors de notre vérification du 22 décembre 2026 ; la version GitHub v1.12.4 du 23 mars 2026 est plus récente. Le README cite Chrome, Firefox, Brave et Edge, mais son badge Edge dit « bientôt disponible » et nous n’avons trouvé aucune fiche Edge. Le guide macOS de l’éditeur demande au moins 16 Go de RAM (24 Go ou plus recommandés) ; aucune exigence n’est indiquée pour l’extension elle-même.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En un coup d’œil',
        columns: [
          'Attribut',
          'NativeMind',
        ],
        rows: [
          {
            'Attribut': 'Version',
            'NativeMind': 'v1.12.4, publiée le 23 mars 2026',
          },
          {
            'Attribut': 'Dernière mise à jour amont',
            'NativeMind': '23 mars 2026 (GitHub)',
          },
          {
            'Attribut': 'Type',
            'NativeMind': 'Extension de navigateur',
          },
          {
            'Attribut': 'Exécution',
            'NativeMind': 'Local : Ollama ou modèle d’essai intégré',
          },
          {
            'Attribut': 'Compatible LLM locaux',
            'NativeMind': 'Oui, selon le README',
          },
          {
            'Attribut': 'Lit et pilote les pages',
            'NativeMind': 'Oui, selon le site (mode Agent)',
          },
          {
            'Attribut': 'Licence',
            'NativeMind': 'AGPL-3.0',
          },
          {
            'Attribut': 'Prix',
            'NativeMind': 'Gratuit',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nativemind',
        title: 'Ce qu’est NativeMind',
        content: [
          '**NativeMind est un assistant en panneau latéral qui travaille sur la page ouverte ; le modèle provient de votre propre installation d’Ollama.** Le site nomme SUPERMIND PTE. LIMITED comme société. Selon le README et le site, il propose :',
        ],
        items: [
          'Un chat qui se poursuit d’un onglet à l’autre et des résumés de la page consultée.',
          'Le chat avec des PDF et des images, y compris des captures d’écran.',
          'La traduction d’une page entière ou d’une sélection, avec affichage côte à côte.',
          'Des outils d’écriture pour reformuler, relire et ajuster le ton, ainsi que des actions rapides personnalisées.',
          'Selon le site, un mode Agent pour les tâches en plusieurs étapes, une recherche web locale et un assistant Gmail.',
          'Selon la fiche du Chrome Web Store, une interface en 12 langues ; le dépôt contient des fichiers de traduction pour le japonais et le coréen.',
        ],
      },
      localCloud: {
        id: 'privacy',
        title: 'Modèles locaux et vos données',
        content: [
          '**L’éditeur affirme que le traitement s’exécute sur votre appareil et que NativeMind ne collecte, ne conserve ni ne transmet de données personnelles ou de contenus utilisateur.** Sa [politique de confidentialité](https://nativemind.app/privacy/), datée du 5 juin 2025, indique aussi l’absence de suivi, d’analyse, de télémétrie et de cookies, et que l’extension peut conserver des données dans le stockage du navigateur, que vous pouvez effacer. Nous n’avons ni testé ces déclarations ni audité le code à ce sujet.',
          '**Certaines actions impliquent malgré tout d’autres services.** Dans le code source que nous avons lu, la fonction de recherche web ouvre une page de résultats Google dans un onglet ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)) : la requête atteint donc Google. Selon le guide d’installation de l’éditeur, les modèles sont téléchargés depuis Internet avant la première utilisation, et le modèle d’essai du navigateur provient d’un dépôt Hugging Face cité dans le code. Les sites que vous ouvrez reçoivent toujours ce que votre navigateur leur envoie.',
          'Le README indique que toutes les fonctions s’utilisent sans connexion Internet après le téléchargement d’un modèle. La recherche web est l’exception évidente, car elle nécessite Google.',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Configurer NativeMind avec Ollama',
        content: [
          '**Le guide de l’éditeur relie NativeMind à Ollama et laisse l’extension télécharger le modèle.** Ces étapes résument ce guide macOS ; nous ne les avons pas exécutées.',
        ],
        numberedItems: [
          'Installez [Ollama](https://ollama.com), placez-le dans le dossier Applications comme le conseille le guide et installez ses outils en ligne de commande lorsqu’on vous le demande.',
          'Installez NativeMind depuis le Chrome Web Store ou les modules Firefox et épinglez-le à la barre d’outils.',
          'Ouvrez NativeMind ; selon le guide, il détecte Ollama au premier lancement et propose sinon un bouton « Re-scan for Ollama ».',
          'Choisissez un modèle dans NativeMind et sélectionnez « Download & Install ».',
          'Le guide cite qwen3:4b (environ 4 Go de mémoire) pour les machines de 16 Go et qwen3:8b (environ 8 Go) pour celles de 24 Go ou plus.',
        ],
        note: 'Le README propose aussi un essai rapide avec un petit modèle dans le navigateur (Qwen3-0.6B) et recommande 8 Go de RAM ou plus pour cela ; Ollama reste la voie recommandée. Le journal des modifications cite aussi LM Studio comme backend pris en charge. Les conseils de mémoire et de modèle viennent de l’éditeur, pas de nos mesures ; pour Windows et Linux, consultez les exigences d’Ollama.',
      },
      control: {
        id: 'permissions',
        title: 'Autorisations et points ouverts',
        content: [
          '**L’extension demande un large accès aux pages, ce dont un assistant qui lit les pages a besoin mais qui mérite une décision réfléchie.** Les [paramètres du manifeste dans le code source](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) demandent l’accès à tous les sites, ainsi que des autorisations comme les onglets, les scripts, la navigation web, les menus contextuels et le stockage illimité ; la version Chrome utilise aussi le panneau latéral.',
          'La politique de confidentialité explique trois autorisations : Active Tab pour lire et résumer les pages, Storage pour les préférences et les autorisations d’hôte pour extraire le contenu des pages. Le code en demande davantage ; lisez donc la politique avec la demande d’autorisation de votre navigateur.',
          'Voici les points que nous vérifierions avant de l’utiliser avec des comptes privés :',
        ],
        items: [
          'Le mode Agent et l’assistant Gmail agissent sur les pages et les e-mails ; les pages lues ne disent pas s’ils demandent une validation avant d’agir, essayez-les donc d’abord sur un compte sans enjeu.',
          'La version la plus récente date du 23 mars 2026. Les mises à jour du navigateur et d’Ollama depuis peuvent l’affecter, et un problème de sécurité découvert maintenant risque de ne pas être corrigé.',
          'Nous n’avons trouvé aucune page de conditions d’utilisation, et la politique de confidentialité ne nomme ni adresse d’entreprise ni pays ; contact par e-mail à [hi@nativemind.app](mailto:hi@nativemind.app).',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et licence',
        content: [
          '**L’extension est gratuite selon le site, qui indique qu’elle ne demande aucune inscription et ne fait aucun suivi.** Avec un modèle local, il n’y a pas de frais par requête ; le coût est celui de votre matériel et de l’électricité.',
          'Le code est sous AGPL-3.0 (la fiche Firefox indique AGPL-3.0-only) : vous pouvez le lire et le compiler à partir des sources. Nous n’avons trouvé ni offre payante, ni abonnement, ni modèle hébergé sur les pages lues.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NativeMind face aux alternatives',
        content: [
          'Ces quatre fiches du répertoire apportent aussi l’IA dans le navigateur, sous des formes différentes.',
        ],
        columns: [
          'Application',
          'Forme',
          'Prix et licence',
          'Différence clé',
        ],
        rows: [
          {
            'Application': 'NativeMind',
            'Forme': 'Extension : Chrome, Firefox',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Différence clé': 'Basé sur Ollama ; dernière version mars 2026',
          },
          {
            'Application': '[Page Assist](/fr/local-llms/page-assist-review)',
            'Forme': 'Barre latérale du navigateur',
            'Prix et licence': 'Gratuit, MIT',
            'Différence clé': 'IA en barre latérale pour modèles locaux',
          },
          {
            'Application': '[Nanobrowser](/fr/power-local-llm/nanobrowser-review)',
            'Forme': 'Extension : Chrome, Edge',
            'Prix et licence': 'Gratuit, Apache-2.0',
            'Différence clé': 'Vous branchez votre propre modèle',
          },
          {
            'Application': '[WebBrain](/fr/power-local-llm/webbrain-review)',
            'Forme': 'Extension : Chrome, Firefox, Edge',
            'Prix et licence': 'Gratuit + modèle payant, GPL-3.0+',
            'Différence clé': 'Hébergé par défaut, local en option',
          },
          {
            'Application': '[BrowserOS](/fr/power-local-llm/browseros-review)',
            'Forme': 'Navigateur Chromium dédié',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Différence clé': 'Un navigateur entier, pas un module',
          },
        ],
        note: 'Les détails sur les autres outils viennent de nos fiches du répertoire et peuvent changer ; vérifiez chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'NativeMind fonctionne-t-il hors ligne ?',
            a: 'Le README indique que toutes les fonctions marchent sans connexion Internet une fois un modèle téléchargé. La recherche web fait exception : selon le code source, elle ouvre une page de résultats Google et nécessite donc une connexion. Nous n’avons pas testé l’usage hors ligne.',
          },
          {
            q: 'NativeMind est-il encore maintenu ?',
            a: 'La dernière version et le dernier push du dépôt datent tous deux du 23 mars 2026, environ neuf mois avant cet avis, et les fiches Chrome et Firefox indiquaient encore 1.12.3. Rien de ce que nous avons lu ne dit que le projet est arrêté, mais une période calme est un signal d’alerte : vérifiez qu’il fonctionne avec votre navigateur et Ollama avant de vous y fier.',
          },
          {
            q: 'Quels modèles l’éditeur suggère-t-il ?',
            a: 'Le README cite des modèles Deepseek, Qwen, Llama, Gemma, Mistral, Phi et gpt-oss via Ollama. Le guide d’installation suggère qwen3:4b pour les machines de 16 Go et qwen3:8b pour 24 Go ou plus. C’est le conseil de l’éditeur, pas notre benchmark.',
          },
          {
            q: 'Puis-je utiliser LM Studio à la place d’Ollama ?',
            a: 'Le journal des modifications cite la prise en charge de LM Studio et le code contient un backend LM Studio, mais le README et le site ne décrivent qu’Ollama et le modèle d’essai du navigateur. Vérifiez les réglages de l’extension avant de compter dessus.',
          },
          {
            q: 'Fonctionne-t-il dans Edge ou Brave ?',
            a: 'Le texte du README cite Chrome, Firefox, Brave et Edge, tandis que son badge Edge indique « bientôt disponible ». Nous n’avons trouvé de fiches que pour Chrome et Firefox ; les autres navigateurs restent donc non confirmés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'NativeMind ne mérite un essai que si vous voulez un assistant de navigateur open source basé sur Ollama et acceptez qu’il n’ait reçu aucune mise à jour depuis le 23 mars 2026, environ neuf mois avant cet avis. L’avertissement en tête s’applique : il n’est peut-être plus maintenu ; testez-le sur une page sans enjeu et vérifiez qu’il fonctionne avec votre navigateur et Ollama actuels avant de vous y fier.',
          'L’éditeur affirme que rien ne quitte votre appareil ; voyez-y sa déclaration, non quelque chose que nous avons testé, et rappelez-vous que sa recherche web passe par Google. Si vous avez besoin d’un projet récemment mis à jour, comparez [Page Assist](/fr/local-llms/page-assist-review) ou [Nanobrowser](/fr/power-local-llm/nanobrowser-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de NativeMind](https://nativemind.app) — présentation, fonctions, nom de la société.',
          '[NativeMind sur GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, licence, activité.',
          '[Version v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — version et date de publication.',
          '[Journal des modifications](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — historique, prise en charge de LM Studio.',
          '[Paramètres du manifeste (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — autorisations demandées.',
          '[Source de la recherche web (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — fonctionnement de la recherche.',
          '[Politique de confidentialité](https://nativemind.app/privacy/) — traitement des données, autorisations, date.',
          '[Guide d’installation d’Ollama](https://nativemind.app/blog/tutorial/ollama-setup) — étapes, conseils de mémoire, modèles suggérés.',
          '[Fiche du Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — version 1.12.3, date de mise à jour, langues.',
          '[Fiche des modules Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — version 1.12.3, licence, autorisations.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Page Assist](/fr/local-llms/page-assist-review) — une barre latérale de navigateur pour modèles locaux.',
          '[Avis Nanobrowser](/fr/power-local-llm/nanobrowser-review) — une extension d’agent de navigateur open source.',
          '[Avis WebBrain](/fr/power-local-llm/webbrain-review) — un agent de navigateur à modèle hébergé par défaut et option locale.',
          '[Le répertoire complet des logiciels LLM locaux](/fr/directory) — plus d’outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-22',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/nativemind-review-hero-ja.webp',
    title: 'NativeMindレビュー：Ollamaで動くブラウザ内ローカルAI（保守に関する警告つき）',
    seoTitle: 'NativeMindレビュー：Ollama対応のローカルAI拡張',
    intro: 'NativeMindは、ChromeとFirefoxにAIアシスタントを追加するブラウザ拡張機能で、開発元によればOllama経由で自分のパソコン上で動作します。このレビューでは、機能、セットアップ、プライバシーに関する説明の範囲、そしてプロジェクトがまだ保守されているかを確認すべき理由を解説します。',
    metaDescription: 'NativeMindレビュー：Ollamaのモデルでページやpdfについて会話できるChrome・Firefox向けオープンソース拡張。保守に関する警告あり。当サイトによる実機検証は未実施です。',
    twitterDescription: 'NativeMindレビュー：Ollamaで動くローカルAI向けのオープンソース拡張機能。開発元の主張、最初に確認すべき点、保守されていない可能性を解説します。',
    audience: '自分のパソコン上のモデルを使うAIアシスタントをブラウザで使いたい方と、プロジェクトがまだ保守されているか知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NativeMind review',
    targetKeywords: [
      'nativemind レビュー',
      'nativemind 拡張機能',
      'nativemind ollama',
      'ローカルai ブラウザ拡張',
      'プライベートai ブラウザ',
      'オープンソース ブラウザai',
    ],
    current_hardware_mentioned: ['Mac'],
    leadAnswerBlock: '**警告：NativeMindは2026年3月23日（バージョン1.12.4）以降、更新がありません。保守されていない可能性があるため、利用前に、お使いのブラウザとOllamaのバージョンで今も動作するか確認してください。** **NativeMindは、開発元によればOllama経由でAIモデルを端末上で実行し、チャット、ページ要約、翻訳、PDFへの質問を提供するオープンソースのブラウザ拡張機能です。** このレビューはバージョン1.12.4を対象とし、実機での検証ではなく、公開ページとソースファイルに基づいています。',
    quickAnswerTop: {
      ja: {
        question: 'NativeMindはローカルAIアプリですか？',
        answer: '開発元によれば、はい。拡張機能は自分のパソコン上のモデルと通常はOllama経由でやり取りし、開発元のサーバーには何も送らないとしています。この点は検証していません。',
        bullets: [
          '最初にOllamaを導入するか、ブラウザ内の小さな試用モデルを使います。',
          'ChromeとFirefox向けの掲載ページがあり、READMEではEdgeは「近日対応」とされています。',
          '最新リリースは2026年3月23日付です。利用前に動作を確認してください。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'NativeMindの入手', anchor: 'get-it' },
      { label: '概要', anchor: 'at-a-glance' },
      { label: 'NativeMindとは', anchor: 'what-is-nativemind' },
      { label: 'ローカルモデルとデータ', anchor: 'privacy' },
      { label: 'Ollamaでのセットアップ', anchor: 'setup' },
      { label: '権限と未確認の点', anchor: 'permissions' },
      { label: '価格とライセンス', anchor: 'pricing' },
      { label: '代替ツール', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'NativeMindは、開いているページについて、自分のパソコン上で動くモデルのAIとチャットできるブラウザ拡張機能です。' },
          { type: 'plain-terms', text: '拡張機能を入れ、Ollamaでモデルを動かし、ページ、PDF、画像について質問します。開発元によれば、データは開発元のサーバーに送られません。' },
        ],
        items: [
          'ローカル利用：開発元によればOllama経由でモデルを実行し、すぐ試せるブラウザ内の小さな試用モデルもあります。',
          'プライバシー：開発元のプライバシーポリシーは、個人データやユーザーのコンテンツを収集・保存・送信しないとしています。当サイトでは未検証です。',
          '保守状況：2026年3月23日（バージョン1.12.4）以降更新がなく、保守されていない可能性があります。',
          'コード：GitHubでAGPL-3.0のもと公開されています。',
          '費用：ウェブサイトによれば無料で、登録も不要です。',
        ],
        callouts: [
          { type: 'warning', text: '警告：NativeMindは2026年3月23日（バージョン1.12.4）以降、更新がありません。保守されていない可能性があるため、利用前に、お使いのブラウザとOllamaのバージョンで今も動作するか確認してください。' },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'NativeMindの入手',
        content: [
          '**NativeMindはブラウザの拡張機能ストアから追加します。ローカルモデルは別途インストールが必要です。**',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': 'Chrome / Chromium',
            'リンク': '[Chromeウェブストア](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)',
          },
          {
            '項目': 'Firefox',
            'リンク': '[Firefoxアドオン](https://addons.mozilla.org/en-US/firefox/addon/nativemind)',
          },
          {
            '項目': 'ソースコード',
            'リンク': '[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)',
          },
          {
            '項目': 'ウェブサイト',
            'リンク': '[nativemind.app](https://nativemind.app)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[NativeMindのプライバシーポリシー](https://nativemind.app/privacy/)',
          },
        ],
        note: '2026年12月22日の確認時点で、ChromeウェブストアとFirefoxアドオンの掲載はバージョン1.12.3（2026年3月9日更新）のままでした。2026年3月23日のGitHubリリースv1.12.4の方が新しい版です。READMEにはChrome、Firefox、Brave、Edgeが挙げられていますが、Edgeのバッジは「近日対応」で、Edge向けの掲載は見つかりませんでした。開発元のmacOS向けガイドは最低16 GBのRAM（24 GB以上を推奨）を求めていますが、拡張機能自体の要件は示されていません。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '概要',
        columns: [
          '項目',
          'NativeMind',
        ],
        rows: [
          {
            '項目': 'バージョン',
            'NativeMind': 'v1.12.4（2026年3月23日公開）',
          },
          {
            '項目': '最終アップストリーム更新',
            'NativeMind': '2026年3月23日（GitHub）',
          },
          {
            '項目': '種類',
            'NativeMind': 'ブラウザ拡張機能',
          },
          {
            '項目': '動作方式',
            'NativeMind': 'ローカル：Ollamaまたはブラウザ内試用モデル',
          },
          {
            '項目': 'ローカルLLM対応',
            'NativeMind': 'あり（READMEによる）',
          },
          {
            '項目': 'ページの読み取り・操作',
            'NativeMind': 'あり（ウェブサイトのエージェントモード）',
          },
          {
            '項目': 'ライセンス',
            'NativeMind': 'AGPL-3.0',
          },
          {
            '項目': '価格',
            'NativeMind': '無料',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nativemind',
        title: 'NativeMindとは',
        content: [
          '**NativeMindは、開いているページ上で動くサイドパネル型のアシスタントで、モデルは自分のOllamaから使います。** ウェブサイトは運営会社としてSUPERMIND PTE. LIMITEDを挙げています。READMEとウェブサイトによれば、次の機能があります。',
        ],
        items: [
          'タブをまたいで続くチャットと、表示中のページの要約。',
          'PDFや画像（スクリーンショットを含む）とのチャット。',
          'ページ全体または選択部分の翻訳（原文と訳文の並列表示）。',
          '書き直し、校正、トーン調整などの文章ツールと、カスタムのクイックアクション。',
          'ウェブサイトによれば、複数手順のタスク向けエージェントモード、ローカルのウェブ検索、Gmailアシスタント。',
          'Chromeウェブストアの掲載情報では画面表示が12言語に対応しており、日本語の翻訳ファイル（ja.json）もリポジトリに含まれています。',
        ],
      },
      localCloud: {
        id: 'privacy',
        title: 'ローカルモデルとデータ',
        content: [
          '**開発元は、処理は端末上で行われ、NativeMindは個人データやユーザーのコンテンツを収集・保存・送信しないとしています。** 2025年6月5日付の[プライバシーポリシー](https://nativemind.app/privacy/)は、トラッキング、分析、テレメトリ、クッキーもないとし、拡張機能がブラウザのストレージにデータを保持する場合があり、削除できると述べています。これらの説明の検証や、コードの監査は行っていません。',
          '**それでも他のサービスが関わる操作があります。** 確認したソースコードでは、ウェブ検索機能はGoogleの検索結果ページをタブで開くため（[search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)）、検索語はGoogleに届きます。開発元のセットアップガイドによれば、モデルは初回利用前にインターネットからダウンロードされ、ブラウザ内の試用モデルはソースに記載のHugging Faceのリポジトリから取得されます。開いたウェブサイトには、これまでどおりブラウザが送る情報が届きます。',
          'READMEは、モデルをダウンロードした後はインターネット接続なしですべての機能を使えるとしています。ただしウェブ検索はGoogleが必要なため、明確な例外です。',
        ],
      },
      setup: {
        id: 'setup',
        title: 'OllamaでNativeMindをセットアップする',
        content: [
          '**開発元のガイドは、NativeMindをOllamaに接続し、拡張機能からモデルをダウンロードする手順です。** 以下はそのmacOS向けガイドの要約で、当サイトでは実行していません。',
        ],
        numberedItems: [
          '[Ollama](https://ollama.com)をインストールし、ガイドの助言どおりアプリケーションフォルダに移動して、求められたらコマンドラインツールを導入します。',
          'ChromeウェブストアまたはFirefoxアドオンからNativeMindをインストールし、ツールバーにピン留めします。',
          'NativeMindを開きます。ガイドによれば初回起動時にOllamaを検出し、検出されない場合は「Re-scan for Ollama」ボタンが表示されます。',
          'NativeMindでモデルを選び、「Download & Install」を選択します。',
          'ガイドは、16 GBのマシンにはqwen3:4b（メモリ約4 GB）、24 GB以上のマシンにはqwen3:8b（約8 GB）を挙げています。',
        ],
        note: 'READMEは、ブラウザ内の小さなモデル（Qwen3-0.6B）による手軽な試用も紹介し、その場合は8 GB以上のRAMを推奨しています。推奨ルートはOllamaです。変更履歴には、対応バックエンドとしてLM Studioも記載されています。メモリやモデルの助言は開発元によるもので、当サイトの測定ではありません。WindowsとLinuxについてはOllama自体の要件を確認してください。',
      },
      control: {
        id: 'permissions',
        title: '権限と未確認の点',
        content: [
          '**この拡張機能は広範なページアクセスを求めます。ページを読むアシスタントには必要ですが、慎重に判断すべき点です。** [ソース内のマニフェスト設定](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts)は、すべてのウェブサイトへのアクセスに加え、タブ、スクリプト、ウェブナビゲーション、コンテキストメニュー、無制限ストレージなどの権限を要求しています。Chrome版はサイドパネルも使います。',
          'プライバシーポリシーは3つの権限を説明しています。ページの読み取りと要約のためのActive Tab、設定を保存するStorage、ページ内容を抽出するためのホスト権限です。ソースの要求はこの3つより多いため、ポリシーとブラウザの権限確認画面を合わせて読んでください。',
          '個人のアカウントで使う前に、次の点を確認することをおすすめします。',
        ],
        items: [
          'エージェントモードとGmailアシスタントはページやメールに対して操作を行います。確認したページには、操作前に承認を求めるかどうかの記載がないため、まず影響のないアカウントで試してください。',
          '最新リリースは2026年3月23日付です。それ以降のブラウザやOllamaの更新で動作に影響が出る可能性があり、今見つかったセキュリティ上の問題が修正されない可能性もあります。',
          '利用規約のページは見つからず、プライバシーポリシーにも会社の住所や国の記載はありません。連絡先はメールの[hi@nativemind.app](mailto:hi@nativemind.app)です。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '価格とライセンス',
        content: [
          '**ウェブサイトによれば、拡張機能は無料で、登録は不要、トラッキングもありません。** ローカルモデルを使えばリクエストごとの料金はかからず、費用は自分のハードウェアと電気代です。',
          'コードはAGPL-3.0で公開されています（Firefoxアドオンの掲載ではAGPL-3.0-only）。ソースコードを読み、自分でビルドできます。確認したページには、有料プラン、サブスクリプション、ホスト型モデルは見当たりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NativeMindと代替ツールの比較',
        content: [
          '次の4件のディレクトリ掲載ツールも、異なる形でブラウザにAIを取り込みます。',
        ],
        columns: [
          'アプリ',
          '形態',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'NativeMind',
            '形態': '拡張機能：Chrome、Firefox',
            '価格・ライセンス': '無料、AGPL-3.0',
            '主な違い': 'Ollama前提。最新版は2026年3月',
          },
          {
            'アプリ': '[Page Assist](/ja/local-llms/page-assist-review)',
            '形態': 'ブラウザのサイドバー',
            '価格・ライセンス': '無料、MIT',
            '主な違い': 'ローカルモデル向けサイドバーAI',
          },
          {
            'アプリ': '[Nanobrowser](/ja/power-local-llm/nanobrowser-review)',
            '形態': '拡張機能：Chrome、Edge',
            '価格・ライセンス': '無料、Apache-2.0',
            '主な違い': '自分のモデルを接続',
          },
          {
            'アプリ': '[WebBrain](/ja/power-local-llm/webbrain-review)',
            '形態': '拡張機能：Chrome、Firefox、Edge',
            '価格・ライセンス': '無料＋有料モデル、GPL-3.0+',
            '主な違い': '初期はホスト型、ローカルは任意',
          },
          {
            'アプリ': '[BrowserOS](/ja/power-local-llm/browseros-review)',
            '形態': 'Chromiumベースの専用ブラウザ',
            '価格・ライセンス': '無料、AGPL-3.0',
            '主な違い': 'アドオンではなくブラウザ全体',
          },
        ],
        note: '他のツールの詳細は当サイトのディレクトリ掲載に基づくもので、変更される場合があります。各プロジェクトで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'NativeMindはオフラインで使えますか？',
            a: 'READMEは、モデルをダウンロードした後はインターネット接続なしですべての機能を使えるとしています。ウェブ検索は例外で、ソースコードによればGoogleの検索結果ページを開くため接続が必要です。オフライン利用は検証していません。',
          },
          {
            q: 'NativeMindは今も保守されていますか？',
            a: 'リポジトリの最新リリースと最終プッシュはどちらも2026年3月23日で、このレビューの約9か月前です。ChromeとFirefoxの掲載は1.12.3のままでした。確認した範囲にプロジェクト終了の記載はありませんが、更新が止まっている期間は警告のサインです。利用前に、お使いのブラウザとOllamaで動作するか確認してください。',
          },
          {
            q: '開発元はどのモデルを勧めていますか？',
            a: 'READMEはOllama経由でDeepseek、Qwen、Llama、Gemma、Mistral、Phi、gpt-ossのモデルを挙げています。セットアップガイドは、16 GBのマシンにqwen3:4b、24 GB以上にqwen3:8bを提案しています。これは開発元の助言であり、当サイトのベンチマークではありません。',
          },
          {
            q: 'OllamaではなくLM Studioを使えますか？',
            a: '変更履歴にはLM Studio対応が記載され、ソースにもLM Studio用のバックエンドがありますが、READMEとウェブサイトはOllamaとブラウザ内の試用モデルだけを説明しています。前提にする前に、拡張機能の設定を確認してください。',
          },
          {
            q: 'EdgeやBraveでも動きますか？',
            a: 'READMEの本文にはChrome、Firefox、Brave、Edgeが挙げられていますが、Edgeのバッジは「近日対応」です。ストアの掲載はChromeとFirefoxしか見つからなかったため、他のブラウザは未確認として扱ってください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          'NativeMindは、Ollamaで動くオープンソースのブラウザアシスタントを探していて、2026年3月23日以降、更新がないこと（このレビューの約9か月前）を受け入れられる場合にのみ、試す価値があります。冒頭の警告のとおり、保守されていない可能性があります。影響のないページで試し、現在のブラウザとOllamaで動作するか確認してから使ってください。',
          '開発元は端末の外には何も出ないとしていますが、これは開発元の説明であり、当サイトが検証したものではありません。ウェブ検索はGoogleを経由する点にも注意してください。最近更新されているプロジェクトが必要なら、[Page Assist](/ja/local-llms/page-assist-review)や[Nanobrowser](/ja/power-local-llm/nanobrowser-review)と比較してください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[NativeMindのウェブサイト](https://nativemind.app) — 製品概要、機能、会社名。',
          '[GitHubのNativeMind](https://github.com/NativeMindBrowser/NativeMindExtension) — README、ライセンス、更新状況。',
          '[リリースv1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — バージョンと公開日。',
          '[変更履歴](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — リリース履歴、LM Studio対応。',
          '[マニフェスト設定（wxt.config.ts）](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — 要求される権限。',
          '[ウェブ検索のソース（search.ts）](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — 検索機能の仕組み。',
          '[プライバシーポリシー](https://nativemind.app/privacy/) — データの扱い、権限、日付。',
          '[Ollamaセットアップガイド](https://nativemind.app/blog/tutorial/ollama-setup) — 手順、メモリの目安、推奨モデル。',
          '[Chromeウェブストアの掲載](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — バージョン1.12.3、更新日、対応言語。',
          '[Firefoxアドオンの掲載](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — バージョン1.12.3、ライセンス、権限。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Page Assistレビュー](/ja/local-llms/page-assist-review) — ローカルモデル向けのブラウザサイドバー。',
          '[Nanobrowserレビュー](/ja/power-local-llm/nanobrowser-review) — オープンソースのブラウザエージェント拡張。',
          '[WebBrainレビュー](/ja/power-local-llm/webbrain-review) — 初期はホスト型でローカルも選べるブラウザエージェント。',
          '[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — さらに多くのローカルAIツール。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-22',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/nativemind-review-hero-zh.webp',
    title: 'NativeMind 评测：通过 Ollama 在浏览器中使用本地 AI（附维护警告）',
    seoTitle: 'NativeMind 评测：基于 Ollama 的本地浏览器 AI',
    intro: 'NativeMind 是一款为 Chrome 和 Firefox 添加 AI 助手的浏览器扩展，据开发者称，它通过 Ollama 在你自己的电脑上运行。本评测说明它能做什么、如何设置、其隐私声明涵盖哪些内容，以及为什么应先确认项目是否仍在维护。',
    metaDescription: 'NativeMind 评测：开源的 Chrome 和 Firefox 扩展，用 Ollama 模型与网页和 PDF 对话。含维护警告，我们未做实机测试。',
    twitterDescription: 'NativeMind 评测：一款通过 Ollama 实现本地 AI 的开源浏览器扩展。开发者的说法、应先检查的要点，以及它可能已停止维护的原因。',
    audience: '想在浏览器中使用本机模型的 AI 助手，并需要了解项目是否仍在维护的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NativeMind review',
    targetKeywords: [
      'nativemind 评测',
      'nativemind 扩展',
      'nativemind ollama',
      '本地 ai 浏览器扩展',
      '私密 ai 浏览器助手',
      '开源 浏览器 ai',
    ],
    current_hardware_mentioned: ['Mac'],
    leadAnswerBlock: '**警告：NativeMind 自 2026 年 3 月 23 日（版本 1.12.4）起没有任何更新，可能已无人维护；在依赖它之前，请先确认它在你的浏览器和 Ollama 版本下仍能正常工作。** **NativeMind 是一款开源浏览器扩展，据开发者称，它通过 Ollama 在你的设备上运行 AI 模型，并提供聊天、网页摘要、翻译和 PDF 提问功能。** 本评测针对版本 1.12.4，依据公开页面和源码文件，而非实机测试。',
    quickAnswerTop: {
      zh: {
        question: 'NativeMind 是本地 AI 应用吗？',
        answer: '据开发者称，是的：扩展与你自己电脑上的模型通信，通常经由 Ollama，开发者表示不会向其服务器发送任何内容。我们未测试这一点。',
        bullets: [
          '需要先安装 Ollama，或使用浏览器内的小型试用模型。',
          'Chrome 和 Firefox 均有商店页面；README 将 Edge 标为“即将支持”。',
          '最新版本发布于 2026 年 3 月 23 日，使用前请先确认它能正常工作。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: '获取 NativeMind', anchor: 'get-it' },
      { label: '概览', anchor: 'at-a-glance' },
      { label: 'NativeMind 是什么', anchor: 'what-is-nativemind' },
      { label: '本地模型与你的数据', anchor: 'privacy' },
      { label: '用 Ollama 设置', anchor: 'setup' },
      { label: '权限与待确认事项', anchor: 'permissions' },
      { label: '价格与许可证', anchor: 'pricing' },
      { label: '替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'NativeMind 是一款浏览器扩展，让你针对当前页面与 AI 聊天，模型运行在你自己的电脑上。' },
          { type: 'plain-terms', text: '安装扩展，通过 Ollama 运行模型，就可以就网页、PDF 和图片提问；开发者称不会向其服务器发送任何内容。' },
        ],
        items: [
          '本地方式：据开发者称，扩展通过 Ollama 运行模型，并提供浏览器内的小型试用模型作为快速上手方式。',
          '隐私：开发者的隐私政策称不收集、存储或传输个人数据或用户内容；我们未予验证。',
          '维护：自 2026 年 3 月 23 日（版本 1.12.4）起无更新，可能已无人维护。',
          '代码：在 GitHub 上以 AGPL-3.0 公开。',
          '费用：据官网称免费，无需注册。',
        ],
        callouts: [
          { type: 'warning', text: '警告：NativeMind 自 2026 年 3 月 23 日（版本 1.12.4）起没有任何更新，可能已无人维护；在依赖它之前，请先确认它在你的浏览器和 Ollama 版本下仍能正常工作。' },
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取 NativeMind',
        content: [
          '**你可以从浏览器的扩展商店添加 NativeMind；本地模型需另行安装。**',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': 'Chrome / Chromium',
            '链接': '[Chrome 应用商店](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)',
          },
          {
            '项目': 'Firefox',
            '链接': '[Firefox 附加组件](https://addons.mozilla.org/en-US/firefox/addon/nativemind)',
          },
          {
            '项目': '源代码',
            '链接': '[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)',
          },
          {
            '项目': '官网',
            '链接': '[nativemind.app](https://nativemind.app)',
          },
          {
            '项目': '隐私政策',
            '链接': '[NativeMind 隐私政策](https://nativemind.app/privacy/)',
          },
        ],
        note: '我们在 2026 年 12 月 22 日核查时，Chrome 应用商店和 Firefox 附加组件页面仍显示版本 1.12.3（2026 年 3 月 9 日更新）；2026 年 3 月 23 日的 GitHub 版本 v1.12.4 更新。README 提到 Chrome、Firefox、Brave 和 Edge，但其 Edge 徽章写着“即将支持”，我们也未找到 Edge 商店页面。开发者的 macOS 设置指南要求至少 16 GB 内存（建议 24 GB 或更多）；扩展本身未给出要求。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '概览',
        columns: [
          '属性',
          'NativeMind',
        ],
        rows: [
          {
            '属性': '版本',
            'NativeMind': 'v1.12.4，2026 年 3 月 23 日发布',
          },
          {
            '属性': '上游最近更新',
            'NativeMind': '2026 年 3 月 23 日（GitHub）',
          },
          {
            '属性': '类型',
            'NativeMind': '浏览器扩展',
          },
          {
            '属性': '运行方式',
            'NativeMind': '本地：Ollama 或浏览器内试用模型',
          },
          {
            '属性': '支持本地 LLM',
            'NativeMind': '是（据 README）',
          },
          {
            '属性': '读取并操作网页',
            'NativeMind': '是（据官网的 Agent 模式）',
          },
          {
            '属性': '许可证',
            'NativeMind': 'AGPL-3.0',
          },
          {
            '属性': '价格',
            'NativeMind': '免费',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nativemind',
        title: 'NativeMind 是什么',
        content: [
          '**NativeMind 是一个侧边栏助手，作用于你打开的页面，模型来自你自己的 Ollama 安装。** 官网将 SUPERMIND PTE. LIMITED 列为公司。据 README 和官网，它提供：',
        ],
        items: [
          '可跨标签页延续的聊天，以及当前页面的摘要。',
          '与 PDF 和图片（包括截图）聊天。',
          '整页或选中文字的翻译，支持并排对照。',
          '改写、校对和语气调整等写作工具，以及自定义快捷操作。',
          '据官网，还有用于多步骤任务的 Agent 模式、本地网页搜索和 Gmail 助手。',
          '据 Chrome 应用商店页面，界面支持 12 种语言；代码仓库包含日语和韩语的翻译文件。',
        ],
      },
      localCloud: {
        id: 'privacy',
        title: '本地模型与你的数据',
        content: [
          '**开发者称处理在你的设备上进行，NativeMind 不收集、存储或传输个人数据或用户内容。** 其 2025 年 6 月 5 日的[隐私政策](https://nativemind.app/privacy/)还称没有跟踪、分析、遥测或 Cookie，并说明扩展可能在浏览器存储中保存数据，你可以清除。我们没有测试这些说法，也没有为此审计代码。',
          '**部分操作仍会涉及其他服务。** 在我们阅读的源码中，网页搜索功能会在标签页中打开 Google 搜索结果页（[search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)），因此搜索词会发送给 Google。据开发者的设置指南，模型在首次使用前需从互联网下载，而浏览器内的试用模型取自源码中指明的 Hugging Face 仓库。你打开的网站仍会收到浏览器发送给它们的内容。',
          'README 称，下载模型后无需互联网连接即可使用所有功能。网页搜索是明显的例外，因为它需要 Google。',
        ],
      },
      setup: {
        id: 'setup',
        title: '用 Ollama 设置 NativeMind',
        content: [
          '**开发者的指南将 NativeMind 连接到 Ollama，并让扩展下载模型。** 以下步骤概括了这份 macOS 指南；我们没有执行过。',
        ],
        numberedItems: [
          '安装 [Ollama](https://ollama.com)，按指南建议将其移到“应用程序”文件夹，并在提示时安装命令行工具。',
          '从 Chrome 应用商店或 Firefox 附加组件安装 NativeMind，并固定到工具栏。',
          '打开 NativeMind；据指南，它会在首次启动时检测 Ollama，未检测到时会提供“Re-scan for Ollama”按钮。',
          '在 NativeMind 中选择模型，然后选择“Download & Install”。',
          '指南为 16 GB 内存的电脑推荐 qwen3:4b（约占 4 GB 内存），为 24 GB 或更多内存的电脑推荐 qwen3:8b（约 8 GB）。',
        ],
        note: 'README 还提供用浏览器内小型模型（Qwen3-0.6B）快速试用的方式，并建议为此准备 8 GB 或更多内存；推荐的途径是 Ollama。更新日志还将 LM Studio 列为受支持的后端。内存与模型建议来自开发者，而非我们的测量；Windows 和 Linux 请查看 Ollama 自身的要求。',
      },
      control: {
        id: 'permissions',
        title: '权限与待确认事项',
        content: [
          '**该扩展请求广泛的页面访问权限，这是读取页面的助手所需要的，但值得认真考虑。** [源码中的清单设置](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts)请求访问所有网站，以及标签页、脚本、网页导航、右键菜单和无限存储等权限；Chrome 版本还使用侧边栏。',
          '隐私政策解释了三项权限：用于读取和总结页面的 Active Tab、用于保存偏好的 Storage，以及用于提取页面内容的主机权限。源码请求的权限多于这三项，所以请把政策与浏览器的权限提示一起阅读。',
          '在用于私人账号之前，我们建议先检查这些要点：',
        ],
        items: [
          'Agent 模式和 Gmail 助手会在页面和邮件上执行操作；我们读到的页面没有说明它们在行动前是否会请求确认，因此请先在无关紧要的账号上试用。',
          '最新版本发布于 2026 年 3 月 23 日。此后的浏览器和 Ollama 更新可能影响它，现在发现的安全问题也可能不会被修复。',
          '我们没有找到服务条款页面，隐私政策也未给出公司地址或国家；联系方式为电子邮件 [hi@nativemind.app](mailto:hi@nativemind.app)。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格与许可证',
        content: [
          '**据官网称，该扩展免费，无需注册，也不做跟踪。** 使用本地模型没有按次计费；成本是你自己的硬件和电费。',
          '代码采用 AGPL-3.0（Firefox 附加组件页面写的是 AGPL-3.0-only），你可以阅读并从源码构建。我们在阅读的页面上没有发现付费方案、订阅或托管模型。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NativeMind 与替代方案',
        content: [
          '以下四个目录条目同样把 AI 带进浏览器，形式各不相同。',
        ],
        columns: [
          '应用',
          '形式',
          '价格与许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'NativeMind',
            '形式': '扩展：Chrome、Firefox',
            '价格与许可证': '免费，AGPL-3.0',
            '主要区别': '基于 Ollama；最新版 2026 年 3 月',
          },
          {
            '应用': '[Page Assist](/zh/local-llms/page-assist-review)',
            '形式': '浏览器侧边栏',
            '价格与许可证': '免费，MIT',
            '主要区别': '面向本地模型的侧边栏 AI',
          },
          {
            '应用': '[Nanobrowser](/zh/power-local-llm/nanobrowser-review)',
            '形式': '扩展：Chrome、Edge',
            '价格与许可证': '免费，Apache-2.0',
            '主要区别': '自行接入模型',
          },
          {
            '应用': '[WebBrain](/zh/power-local-llm/webbrain-review)',
            '形式': '扩展：Chrome、Firefox、Edge',
            '价格与许可证': '免费 + 付费模型，GPL-3.0+',
            '主要区别': '默认托管，可选本地',
          },
          {
            '应用': '[BrowserOS](/zh/power-local-llm/browseros-review)',
            '形式': '自带 Chromium 内核浏览器',
            '价格与许可证': '免费，AGPL-3.0',
            '主要区别': '完整浏览器，而非插件',
          },
        ],
        note: '其他工具的细节来自我们的目录条目，可能变化；请逐一核实各项目。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'NativeMind 能离线使用吗？',
            a: 'README 称，下载模型后无需互联网连接即可使用所有功能。网页搜索是例外：据源码，它会打开 Google 搜索结果页，因此需要联网。我们没有测试离线使用。',
          },
          {
            q: 'NativeMind 还在维护吗？',
            a: '代码仓库的最新版本和最后一次推送都在 2026 年 3 月 23 日，约为本评测九个月前，Chrome 和 Firefox 页面仍显示 1.12.3。我们读到的内容没有说项目已终止，但长时间没有更新本身就是警示：在依赖它之前，请确认它能在你的浏览器和 Ollama 上正常工作。',
          },
          {
            q: '开发者推荐哪些模型？',
            a: 'README 列出了通过 Ollama 使用的 Deepseek、Qwen、Llama、Gemma、Mistral、Phi 和 gpt-oss 模型。设置指南为 16 GB 内存的电脑推荐 qwen3:4b，为 24 GB 或更多的电脑推荐 qwen3:8b。这是开发者的建议，不是我们的基准测试。',
          },
          {
            q: '可以用 LM Studio 代替 Ollama 吗？',
            a: '更新日志列出了对 LM Studio 的支持，源码中也有 LM Studio 后端，但 README 和官网只介绍了 Ollama 和浏览器内试用模型。在据此规划之前，请先查看扩展的设置。',
          },
          {
            q: '能在 Edge 或 Brave 中使用吗？',
            a: 'README 正文提到 Chrome、Firefox、Brave 和 Edge，而 Edge 徽章写着“即将支持”。我们只找到 Chrome 和 Firefox 的商店页面，所以其他浏览器尚未得到确认。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '只有当你想要一款基于 Ollama 的开源浏览器助手，并且接受它自 2026 年 3 月 23 日起（约为本评测九个月前）没有任何更新时，NativeMind 才值得一试。开头的警告依然有效：它可能已无人维护；请先在无关紧要的页面上测试，并确认它能在你当前的浏览器和 Ollama 上正常工作，再决定是否依赖。',
          '开发者称没有任何内容离开你的设备；请将其视为开发者的说法，而不是我们测试过的结果，并记住它的网页搜索会经过 Google。如果你需要近期仍有更新的项目，可以比较 [Page Assist](/zh/local-llms/page-assist-review) 或 [Nanobrowser](/zh/power-local-llm/nanobrowser-review)。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[NativeMind 官网](https://nativemind.app) — 产品简介、功能、公司名称。',
          '[GitHub 上的 NativeMind](https://github.com/NativeMindBrowser/NativeMindExtension) — README、许可证、活跃度。',
          '[版本 v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — 版本与发布日期。',
          '[更新日志](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — 发布历史、LM Studio 支持。',
          '[清单设置（wxt.config.ts）](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — 请求的权限。',
          '[网页搜索源码（search.ts）](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — 搜索功能的工作方式。',
          '[隐私政策](https://nativemind.app/privacy/) — 数据处理、权限、日期。',
          '[Ollama 设置指南](https://nativemind.app/blog/tutorial/ollama-setup) — 步骤、内存建议、推荐模型。',
          '[Chrome 应用商店页面](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — 版本 1.12.3、更新日期、语言。',
          '[Firefox 附加组件页面](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — 版本 1.12.3、许可证、权限。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Page Assist 评测](/zh/local-llms/page-assist-review) — 面向本地模型的浏览器侧边栏。',
          '[Nanobrowser 点评](/zh/power-local-llm/nanobrowser-review) — 开源浏览器智能体扩展。',
          '[WebBrain 评测](/zh/power-local-llm/webbrain-review) — 默认托管、可选本地的浏览器智能体。',
          '[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-22',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/nativemind-review-hero-pt.webp',
    title: 'Análise do NativeMind: IA local no navegador com Ollama, com aviso de manutenção',
    seoTitle: 'Análise do NativeMind: IA local no navegador',
    intro: 'O NativeMind é uma extensão que adiciona um assistente de IA ao Chrome e ao Firefox e, segundo o desenvolvedor, o executa no seu próprio computador com o Ollama. Esta análise mostra o que ele faz, como configurá-lo, o que suas declarações de privacidade cobrem e por que você deve verificar se o projeto ainda é mantido.',
    metaDescription: 'Análise do NativeMind: extensão de código aberto para Chrome e Firefox que conversa sobre páginas e PDFs com modelos do Ollama. Aviso de manutenção. Não testado por nós.',
    twitterDescription: 'Análise do NativeMind: uma extensão de código aberto para IA local com Ollama. O que o desenvolvedor afirma, o que verificar primeiro e por que pode estar sem manutenção.',
    audience: 'Pessoas que querem um assistente de IA no navegador que use modelos do próprio computador e precisam saber se o projeto ainda é mantido.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NativeMind review',
    targetKeywords: [
      'análise nativemind',
      'extensão nativemind',
      'nativemind ollama',
      'extensão navegador ia local',
      'assistente ia privado navegador',
      'ia navegador código aberto',
    ],
    current_hardware_mentioned: ['Mac'],
    leadAnswerBlock: '**Aviso: o NativeMind não recebe nenhuma atualização desde 23 de março de 2026 (versão 1.12.4) e pode estar sem manutenção; verifique se ele ainda funciona com seu navegador e sua versão do Ollama antes de depender dele.** **O NativeMind é uma extensão de navegador de código aberto que, segundo o desenvolvedor, executa modelos de IA no seu dispositivo com o Ollama e oferece chat, resumos de páginas, tradução e perguntas sobre PDFs.** Esta análise cobre a versão 1.12.4 e se baseia em páginas públicas e arquivos de código, não em testes próprios.',
    quickAnswerTop: {
      pt: {
        question: 'O NativeMind é um app de IA local?',
        answer: 'Segundo o desenvolvedor, sim: a extensão conversa com um modelo no seu próprio computador, normalmente com o Ollama, e o desenvolvedor diz que não envia nada aos seus servidores. Não testamos isso.',
        bullets: [
          'Primeiro você instala o Ollama ou usa o pequeno modelo de teste do navegador.',
          'Há páginas para Chrome e Firefox; o README lista o Edge como «em breve».',
          'A última versão é de 23 de março de 2026: verifique se funciona antes de depender dela.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'Obter o NativeMind', anchor: 'get-it' },
      { label: 'Visão geral', anchor: 'at-a-glance' },
      { label: 'O que é o NativeMind', anchor: 'what-is-nativemind' },
      { label: 'Modelos locais e seus dados', anchor: 'privacy' },
      { label: 'Configuração com Ollama', anchor: 'setup' },
      { label: 'Permissões e pontos em aberto', anchor: 'permissions' },
      { label: 'Preço e licença', anchor: 'pricing' },
      { label: 'Alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leitura relacionada', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'O NativeMind é uma extensão de navegador que permite conversar com uma IA sobre a página em que você está, usando um modelo que roda no seu próprio computador.' },
          { type: 'plain-terms', text: 'Você instala a extensão, executa um modelo com o Ollama e faz perguntas sobre páginas, PDFs e imagens; o desenvolvedor diz que nada é enviado aos seus servidores.' },
        ],
        items: [
          'Caminho local: segundo o desenvolvedor, a extensão executa modelos com o Ollama, com um pequeno modelo de teste no navegador para começar rápido.',
          'Privacidade: a política do desenvolvedor diz que ele não coleta, armazena nem transmite dados pessoais ou conteúdo do usuário; não verificamos isso.',
          'Manutenção: sem atualização desde 23 de março de 2026 (versão 1.12.4), então pode estar sem manutenção.',
          'Código: público no GitHub sob AGPL-3.0.',
          'Custo: grátis segundo o site, sem cadastro.',
        ],
        callouts: [
          { type: 'warning', text: 'Aviso: o NativeMind não recebe nenhuma atualização desde 23 de março de 2026 (versão 1.12.4) e pode estar sem manutenção; verifique se ele ainda funciona com seu navegador e sua versão do Ollama antes de depender dele.' },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obter o NativeMind',
        content: [
          '**Você adiciona o NativeMind pela loja de extensões do navegador; o modelo local é uma instalação separada.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            'Item': 'Chrome / Chromium',
            'Link': '[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)',
          },
          {
            'Item': 'Firefox',
            'Link': '[Extensões do Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind)',
          },
          {
            'Item': 'Código-fonte',
            'Link': '[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)',
          },
          {
            'Item': 'Site',
            'Link': '[nativemind.app](https://nativemind.app)',
          },
          {
            'Item': 'Política de privacidade',
            'Link': '[Política de privacidade do NativeMind](https://nativemind.app/privacy/)',
          },
        ],
        note: 'As páginas da Chrome Web Store e das extensões do Firefox ainda mostravam a versão 1.12.3 (atualizada em 9 de março de 2026) quando conferimos em 22 de dezembro de 2026; a versão v1.12.4 do GitHub, de 23 de março de 2026, é mais nova. O README cita Chrome, Firefox, Brave e Edge, mas o selo do Edge diz «em breve» e não encontramos página do Edge. O guia de macOS do desenvolvedor pede pelo menos 16 GB de RAM (24 GB ou mais recomendados); para a extensão em si, não informa requisitos.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'NativeMind',
        ],
        rows: [
          {
            'Atributo': 'Versão',
            'NativeMind': 'v1.12.4, lançada em 23 de março de 2026',
          },
          {
            'Atributo': 'Última atualização upstream',
            'NativeMind': '23 de março de 2026 (GitHub)',
          },
          {
            'Atributo': 'Tipo',
            'NativeMind': 'Extensão de navegador',
          },
          {
            'Atributo': 'Executa',
            'NativeMind': 'Local: Ollama ou modelo de teste no navegador',
          },
          {
            'Atributo': 'Funciona com LLMs locais',
            'NativeMind': 'Sim, segundo o README',
          },
          {
            'Atributo': 'Lê e opera páginas',
            'NativeMind': 'Sim, segundo o site (modo Agente)',
          },
          {
            'Atributo': 'Licença',
            'NativeMind': 'AGPL-3.0',
          },
          {
            'Atributo': 'Preço',
            'NativeMind': 'Grátis',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nativemind',
        title: 'O que é o NativeMind',
        content: [
          '**O NativeMind é um assistente de painel lateral que trabalha na página aberta; o modelo vem da sua própria instalação do Ollama.** O site cita a SUPERMIND PTE. LIMITED como empresa. Segundo o README e o site, ele oferece:',
        ],
        items: [
          'Chat que continua entre abas e resumos da página em que você está.',
          'Chat com PDFs e imagens, incluindo capturas de tela.',
          'Tradução de uma página inteira ou de uma seleção, com visualização lado a lado.',
          'Ferramentas de escrita para reescrever, revisar e ajustar o tom, além de ações rápidas personalizadas.',
          'Segundo o site, um modo Agente para tarefas em várias etapas, uma busca web local e um assistente do Gmail.',
          'Segundo a página da Chrome Web Store, uma interface em 12 idiomas; o repositório tem arquivos de tradução para japonês e coreano.',
        ],
      },
      localCloud: {
        id: 'privacy',
        title: 'Modelos locais e seus dados',
        content: [
          '**O desenvolvedor diz que o processamento roda no seu dispositivo e que o NativeMind não coleta, armazena nem transmite dados pessoais ou conteúdo do usuário.** A [política de privacidade](https://nativemind.app/privacy/), de 5 de junho de 2025, também afirma que não há rastreamento, análises, telemetria nem cookies, e que a extensão pode guardar dados no armazenamento do navegador, que você pode limpar. Não testamos essas declarações nem auditamos o código a respeito.',
          '**Algumas ações ainda envolvem outros serviços.** No código-fonte que lemos, a função de busca web abre uma página de resultados do Google em uma aba ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)); a consulta chega, portanto, ao Google. Segundo o guia de instalação do desenvolvedor, os modelos são baixados da internet antes do primeiro uso, e o modelo de teste do navegador vem de um repositório do Hugging Face citado no código. Os sites que você abre continuam recebendo o que seu navegador envia.',
          'O README diz que você pode usar todos os recursos sem conexão com a internet depois de baixar um modelo. A busca web é a exceção clara, pois precisa do Google.',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Configurar o NativeMind com o Ollama',
        content: [
          '**O guia do desenvolvedor conecta o NativeMind ao Ollama e deixa a extensão baixar o modelo.** Estes passos resumem esse guia de macOS; não os executamos.',
        ],
        numberedItems: [
          'Instale o [Ollama](https://ollama.com), mova-o para a pasta Aplicativos como o guia aconselha e instale as ferramentas de linha de comando quando solicitado.',
          'Instale o NativeMind pela Chrome Web Store ou pelas extensões do Firefox e fixe-o na barra de ferramentas.',
          'Abra o NativeMind; segundo o guia, ele detecta o Ollama na primeira abertura e, se não detectar, oferece o botão «Re-scan for Ollama».',
          'Escolha um modelo no NativeMind e selecione «Download & Install».',
          'O guia cita o qwen3:4b (cerca de 4 GB de memória) para máquinas de 16 GB e o qwen3:8b (cerca de 8 GB) para máquinas com 24 GB ou mais.',
        ],
        note: 'O README também oferece um teste rápido com um modelo pequeno no navegador (Qwen3-0.6B) e recomenda 8 GB de RAM ou mais para ele; o Ollama é o caminho recomendado. O changelog lista ainda o LM Studio como backend compatível. Os conselhos de memória e modelo são do desenvolvedor, não medições nossas; para Windows e Linux, consulte os requisitos do próprio Ollama.',
      },
      control: {
        id: 'permissions',
        title: 'Permissões e pontos em aberto',
        content: [
          '**A extensão pede acesso amplo às páginas, algo de que um assistente que lê páginas precisa, mas que merece uma decisão consciente.** As [configurações do manifesto no código-fonte](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) pedem acesso a todos os sites, além de permissões como abas, scripts, navegação web, menus de contexto e armazenamento ilimitado; a versão para Chrome também usa o painel lateral.',
          'A política de privacidade explica três permissões: Active Tab para ler e resumir páginas, Storage para preferências e permissões de host para extrair o conteúdo das páginas. O código pede mais do que essas três; por isso, leia a política junto com o aviso de permissões do seu navegador.',
          'Estes são os pontos que verificaríamos antes de usá-lo com contas privadas:',
        ],
        items: [
          'O modo Agente e o assistente do Gmail agem em páginas e e-mails; as páginas que lemos não dizem se pedem aprovação antes de agir, então teste-os primeiro com uma conta sem importância.',
          'A versão mais recente é de 23 de março de 2026. Atualizações do navegador e do Ollama desde então podem afetá-lo, e um problema de segurança descoberto agora pode não ser corrigido.',
          'Não encontramos página de termos de serviço, e a política de privacidade não cita endereço da empresa nem país; contato por e-mail em [hi@nativemind.app](mailto:hi@nativemind.app).',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e licença',
        content: [
          '**A extensão é gratuita, segundo o site, que diz que não exige cadastro nem faz rastreamento.** Com um modelo local não há cobrança por solicitação; o custo é seu hardware e a energia elétrica.',
          'O código está sob AGPL-3.0 (a página do Firefox indica AGPL-3.0-only), então você pode lê-lo e compilá-lo a partir do código-fonte. Não encontramos plano pago, assinatura nem modelo hospedado nas páginas que lemos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NativeMind e alternativas',
        content: [
          'Estas quatro entradas do diretório também levam IA ao navegador, de formas diferentes.',
        ],
        columns: [
          'App',
          'Formato',
          'Preço e licença',
          'Diferença principal',
        ],
        rows: [
          {
            'App': 'NativeMind',
            'Formato': 'Extensão: Chrome, Firefox',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Diferença principal': 'Baseado no Ollama; última versão mar. 2026',
          },
          {
            'App': '[Page Assist](/pt/local-llms/page-assist-review)',
            'Formato': 'Barra lateral do navegador',
            'Preço e licença': 'Grátis, MIT',
            'Diferença principal': 'IA em barra lateral para modelos locais',
          },
          {
            'App': '[Nanobrowser](/pt/power-local-llm/nanobrowser-review)',
            'Formato': 'Extensão: Chrome, Edge',
            'Preço e licença': 'Grátis, Apache-2.0',
            'Diferença principal': 'Você conecta seu próprio modelo',
          },
          {
            'App': '[WebBrain](/pt/power-local-llm/webbrain-review)',
            'Formato': 'Extensão: Chrome, Firefox, Edge',
            'Preço e licença': 'Grátis + modelo pago, GPL-3.0+',
            'Diferença principal': 'Hospedado por padrão, local opcional',
          },
          {
            'App': '[BrowserOS](/pt/power-local-llm/browseros-review)',
            'Formato': 'Navegador próprio baseado em Chromium',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Diferença principal': 'Um navegador inteiro, não uma extensão',
          },
        ],
        note: 'Os detalhes das outras ferramentas vêm das nossas entradas do diretório e podem mudar; verifique cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O NativeMind funciona offline?',
            a: 'O README diz que todos os recursos funcionam sem conexão com a internet depois que um modelo é baixado. A busca web é a exceção: segundo o código-fonte, ela abre uma página de resultados do Google e, portanto, precisa de conexão. Não testamos o uso offline.',
          },
          {
            q: 'O NativeMind ainda é mantido?',
            a: 'A última versão e o último push do repositório são de 23 de março de 2026, cerca de nove meses antes desta análise, e as páginas do Chrome e do Firefox ainda mostravam a 1.12.3. Nada do que lemos diz que o projeto acabou, mas um período parado é um alerta: verifique se funciona com seu navegador e o Ollama antes de depender dele.',
          },
          {
            q: 'Quais modelos o desenvolvedor sugere?',
            a: 'O README cita modelos Deepseek, Qwen, Llama, Gemma, Mistral, Phi e gpt-oss com o Ollama. O guia de instalação sugere o qwen3:4b para máquinas de 16 GB e o qwen3:8b para 24 GB ou mais. É o conselho do desenvolvedor, não um benchmark nosso.',
          },
          {
            q: 'Posso usar o LM Studio no lugar do Ollama?',
            a: 'O changelog lista suporte ao LM Studio e o código contém um backend do LM Studio, mas o README e o site descrevem apenas o Ollama e o modelo de teste do navegador. Confira as configurações da extensão antes de planejar em cima disso.',
          },
          {
            q: 'Funciona no Edge ou no Brave?',
            a: 'O texto do README cita Chrome, Firefox, Brave e Edge, enquanto o selo do Edge diz «em breve». Só encontramos páginas de loja para Chrome e Firefox; os outros navegadores ficam sem confirmação.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O NativeMind só vale uma olhada se você quer um assistente de navegador de código aberto baseado no Ollama e aceita que ele não recebe atualização desde 23 de março de 2026, cerca de nove meses antes desta análise. O aviso do topo vale: ele pode estar sem manutenção; teste-o em uma página sem importância e confirme que funciona com seu navegador e seu Ollama atuais antes de depender dele.',
          'O desenvolvedor diz que nada sai do seu dispositivo; encare isso como a declaração dele, não como algo que testamos, e lembre que a busca web passa pelo Google. Se você precisa de um projeto com atualizações recentes, compare o [Page Assist](/pt/local-llms/page-assist-review) ou o [Nanobrowser](/pt/power-local-llm/nanobrowser-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do NativeMind](https://nativemind.app) — resumo do produto, recursos, nome da empresa.',
          '[NativeMind no GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, licença, atividade.',
          '[Versão v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — versão e data de lançamento.',
          '[Changelog](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — histórico, suporte ao LM Studio.',
          '[Configurações do manifesto (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — permissões solicitadas.',
          '[Código da busca web (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — como a busca funciona.',
          '[Política de privacidade](https://nativemind.app/privacy/) — tratamento de dados, permissões, data.',
          '[Guia de instalação com Ollama](https://nativemind.app/blog/tutorial/ollama-setup) — passos, conselhos de memória, modelos sugeridos.',
          '[Página da Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — versão 1.12.3, data de atualização, idiomas.',
          '[Página das extensões do Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — versão 1.12.3, licença, permissões.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Page Assist](/pt/local-llms/page-assist-review) — uma barra lateral de navegador para modelos locais.',
          '[Resenha do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — uma extensão de agente de navegador de código aberto.',
          '[Análise do WebBrain](/pt/power-local-llm/webbrain-review) — um agente de navegador com modelo hospedado por padrão e opção local.',
          '[O diretório completo de software de LLM local](/pt/directory) — mais ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-22',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/nativemind-review-hero-ar.webp',
    title: 'مراجعة NativeMind: ذكاء اصطناعي محلي في المتصفح عبر Ollama مع تحذير صيانة',
    seoTitle: 'مراجعة NativeMind: ذكاء اصطناعي محلي في المتصفح',
    intro: 'NativeMind إضافة متصفح تضيف مساعد ذكاء اصطناعي إلى Chrome وFirefox، ويشغّله حسب مطوّره على جهازك عبر Ollama. توضح هذه المراجعة ما يفعله، وكيفية إعداده، وما تغطيه بيانات الخصوصية، ولماذا ينبغي التحقق من أن المشروع ما زال يُصان.',
    metaDescription: 'مراجعة NativeMind: إضافة مفتوحة المصدر لـ Chrome وFirefox تتحدث عن الصفحات وملفات PDF بنماذج Ollama. تحذير صيانة. لم نجرّبها بأنفسنا.',
    twitterDescription: 'مراجعة NativeMind: إضافة متصفح مفتوحة المصدر للذكاء الاصطناعي المحلي عبر Ollama. ما يقوله المطوّر وما يجب فحصه أولًا ولماذا قد تكون متوقفة عن الصيانة.',
    audience: 'من يريدون مساعد ذكاء اصطناعي في المتصفح يستخدم نماذج على جهازهم ويحتاجون إلى معرفة ما إذا كان المشروع ما زال يُصان.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NativeMind review',
    targetKeywords: [
      'مراجعة nativemind',
      'إضافة nativemind',
      'nativemind ollama',
      'إضافة متصفح ذكاء اصطناعي محلي',
      'مساعد ذكاء اصطناعي خاص في المتصفح',
      'ذكاء اصطناعي المتصفح مفتوح المصدر',
    ],
    current_hardware_mentioned: ['Mac'],
    leadAnswerBlock: '**تحذير: لم يتلقَّ NativeMind أي تحديث منذ 23 مارس 2026 (الإصدار 1.12.4)، وقد يكون متوقفًا عن الصيانة؛ تحقق من أنه ما زال يعمل مع متصفحك وإصدار Ollama لديك قبل الاعتماد عليه.** **NativeMind إضافة متصفح مفتوحة المصدر تشغّل، حسب مطوّرها، نماذج الذكاء الاصطناعي على جهازك عبر Ollama، وتوفّر الدردشة وتلخيص الصفحات والترجمة والأسئلة عن ملفات PDF.** تغطي هذه المراجعة الإصدار 1.12.4 وتستند إلى صفحات عامة وملفات مصدرية لا إلى تجربة عملية.',
    quickAnswerTop: {
      ar: {
        question: 'هل NativeMind تطبيق ذكاء اصطناعي محلي؟',
        answer: 'حسب مطوّره، نعم: تتواصل الإضافة مع نموذج على جهازك، عادةً عبر Ollama، ويقول المطوّر إنها لا ترسل شيئًا إلى خوادمه. لم نختبر ذلك.',
        bullets: [
          'تثبّت Ollama أولًا أو تستخدم نموذج التجربة الصغير داخل المتصفح.',
          'توجد صفحات لـ Chrome وFirefox؛ ويذكر ملف README أن Edge «قريبًا».',
          'تاريخ آخر إصدار 23 مارس 2026، فتحقق من أنه يعمل قبل الاعتماد عليه.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'الحصول على NativeMind', anchor: 'get-it' },
      { label: 'نظرة سريعة', anchor: 'at-a-glance' },
      { label: 'ما هو NativeMind', anchor: 'what-is-nativemind' },
      { label: 'النماذج المحلية وبياناتك', anchor: 'privacy' },
      { label: 'الإعداد مع Ollama', anchor: 'setup' },
      { label: 'الصلاحيات والنقاط المفتوحة', anchor: 'permissions' },
      { label: 'السعر والترخيص', anchor: 'pricing' },
      { label: 'البدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'NativeMind إضافة متصفح تتيح لك الدردشة مع ذكاء اصطناعي عن الصفحة المفتوحة بنموذج يعمل على جهازك.' },
          { type: 'plain-terms', text: 'تثبّت الإضافة وتشغّل نموذجًا عبر Ollama وتسأل عن الصفحات وملفات PDF والصور؛ ويقول المطوّر إنه لا يُرسل شيء إلى خوادمه.' },
        ],
        items: [
          'المسار المحلي: حسب المطوّر تشغّل الإضافة النماذج عبر Ollama، مع نموذج تجربة صغير داخل المتصفح للبدء السريع.',
          'الخصوصية: تقول سياسة الخصوصية لدى المطوّر إنه لا يجمع بيانات شخصية أو محتوى المستخدم ولا يخزنه ولا ينقله؛ لم نتحقق من ذلك.',
          'الصيانة: لا تحديث منذ 23 مارس 2026 (الإصدار 1.12.4)، لذا قد يكون متوقفًا عن الصيانة.',
          'الشيفرة: عامة على GitHub بترخيص AGPL-3.0.',
          'التكلفة: مجاني حسب الموقع، دون تسجيل.',
        ],
        callouts: [
          { type: 'warning', text: 'تحذير: لم يتلقَّ NativeMind أي تحديث منذ 23 مارس 2026 (الإصدار 1.12.4)، وقد يكون متوقفًا عن الصيانة؛ تحقق من أنه ما زال يعمل مع متصفحك وإصدار Ollama لديك قبل الاعتماد عليه.' },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على NativeMind',
        content: [
          '**تضيف NativeMind من متجر إضافات متصفحك؛ أما النموذج المحلي فتثبيت منفصل.**',
        ],
        columns: [
          'العنصر',
          'الرابط',
        ],
        rows: [
          {
            'العنصر': 'Chrome / Chromium',
            'الرابط': '[متجر Chrome الإلكتروني](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)',
          },
          {
            'العنصر': 'Firefox',
            'الرابط': '[إضافات Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind)',
          },
          {
            'العنصر': 'الشيفرة المصدرية',
            'الرابط': '[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)',
          },
          {
            'العنصر': 'الموقع',
            'الرابط': '[nativemind.app](https://nativemind.app)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'الرابط': '[سياسة خصوصية NativeMind](https://nativemind.app/privacy/)',
          },
        ],
        note: 'ظلّت صفحتا متجر Chrome وإضافات Firefox تعرضان الإصدار 1.12.3 (حُدّث في 9 مارس 2026) عند فحصنا في 22 ديسمبر 2026؛ وإصدار GitHub v1.12.4 بتاريخ 23 مارس 2026 أحدث. يذكر README متصفحات Chrome وFirefox وBrave وEdge، لكن شارة Edge فيه تقول «قريبًا» ولم نجد صفحة لـ Edge. يطلب دليل macOS لدى المطوّر ذاكرة 16 GB على الأقل (يُوصى بـ 24 GB أو أكثر)؛ ولا يذكر متطلبات للإضافة نفسها.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'نظرة سريعة',
        columns: [
          'السمة',
          'NativeMind',
        ],
        rows: [
          {
            'السمة': 'الإصدار',
            'NativeMind': 'v1.12.4، صدر في 23 مارس 2026',
          },
          {
            'السمة': 'آخر تحديث من المصدر',
            'NativeMind': '23 مارس 2026 (GitHub)',
          },
          {
            'السمة': 'النوع',
            'NativeMind': 'إضافة متصفح',
          },
          {
            'السمة': 'التشغيل',
            'NativeMind': 'محلي: Ollama أو نموذج تجربة في المتصفح',
          },
          {
            'السمة': 'يعمل مع نماذج LLM المحلية',
            'NativeMind': 'نعم، حسب README',
          },
          {
            'السمة': 'يقرأ الصفحات ويتصرف فيها',
            'NativeMind': 'نعم، حسب الموقع (وضع Agent)',
          },
          {
            'السمة': 'الترخيص',
            'NativeMind': 'AGPL-3.0',
          },
          {
            'السمة': 'السعر',
            'NativeMind': 'مجاني',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nativemind',
        title: 'ما هو NativeMind',
        content: [
          '**NativeMind مساعد في اللوحة الجانبية يعمل على الصفحة المفتوحة، ويأتي النموذج من تثبيت Ollama لديك.** يذكر الموقع شركة SUPERMIND PTE. LIMITED. حسب README والموقع، يقدّم:',
        ],
        items: [
          'دردشة تستمر عبر علامات التبويب وتلخيصات للصفحة الحالية.',
          'الدردشة مع ملفات PDF والصور، بما فيها لقطات الشاشة.',
          'ترجمة صفحة كاملة أو نص محدد مع عرض متجاور.',
          'أدوات كتابة لإعادة الصياغة والتدقيق وتعديل النبرة، إضافةً إلى إجراءات سريعة مخصصة.',
          'حسب الموقع، وضع Agent للمهام متعددة الخطوات وبحث محلي على الويب ومساعد لـ Gmail.',
          'حسب صفحة متجر Chrome، واجهة بـ 12 لغة؛ ويحتوي المستودع على ملفات ترجمة لليابانية والكورية.',
        ],
      },
      localCloud: {
        id: 'privacy',
        title: 'النماذج المحلية وبياناتك',
        content: [
          '**يقول المطوّر إن المعالجة تتم على جهازك وإن NativeMind لا يجمع بيانات شخصية أو محتوى المستخدم ولا يخزنه ولا ينقله.** كما تقول [سياسة الخصوصية](https://nativemind.app/privacy/) المؤرخة في 5 يونيو 2025 إنه لا يوجد تتبع أو تحليلات أو قياس عن بُعد أو ملفات تعريف ارتباط، وإن الإضافة قد تحتفظ ببيانات في تخزين المتصفح يمكنك مسحه. لم نختبر هذه التصريحات ولم ندقق الشيفرة بشأنها.',
          '**ومع ذلك تشمل بعض الإجراءات خدمات أخرى.** في الشيفرة المصدرية التي قرأناها تفتح دالة البحث على الويب صفحة نتائج Google في علامة تبويب ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts))، فيصل استعلام البحث إلى Google. وحسب دليل الإعداد لدى المطوّر تُنزَّل النماذج من الإنترنت قبل أول استخدام، ويُجلب نموذج التجربة داخل المتصفح من مستودع على Hugging Face مذكور في الشيفرة. وتظل المواقع التي تفتحها تتلقى ما يرسله متصفحك إليها.',
          'يقول README إنه يمكنك استخدام كل الميزات دون اتصال بالإنترنت بعد تنزيل نموذج. والبحث على الويب هو الاستثناء الواضح لأنه يحتاج إلى Google.',
        ],
      },
      setup: {
        id: 'setup',
        title: 'إعداد NativeMind مع Ollama',
        content: [
          '**يربط دليل المطوّر NativeMind بـ Ollama ويترك الإضافة تنزّل النموذج.** تلخّص هذه الخطوات دليل macOS ذاك؛ ولم ننفّذها.',
        ],
        numberedItems: [
          'ثبّت [Ollama](https://ollama.com)، وانقله إلى مجلد التطبيقات كما ينصح الدليل، وثبّت أدوات سطر الأوامر عند الطلب.',
          'ثبّت NativeMind من متجر Chrome الإلكتروني أو إضافات Firefox وثبّته في شريط الأدوات.',
          'افتح NativeMind؛ يقول الدليل إنه يكتشف Ollama عند التشغيل الأول، ويعرض زر «Re-scan for Ollama» إن لم يفعل.',
          'اختر نموذجًا في NativeMind ثم اختر «Download & Install».',
          'يذكر الدليل qwen3:4b (نحو 4 GB من الذاكرة) للأجهزة بذاكرة 16 GB، وqwen3:8b (نحو 8 GB) للأجهزة بذاكرة 24 GB أو أكثر.',
        ],
        note: 'يعرض README أيضًا تجربة سريعة بنموذج صغير داخل المتصفح (Qwen3-0.6B) ويوصي بذاكرة 8 GB أو أكثر لها؛ وOllama هو المسار الموصى به. ويذكر سجل التغييرات LM Studio كواجهة خلفية مدعومة أيضًا. نصائح الذاكرة والنماذج من المطوّر لا من قياساتنا؛ وفي Windows وLinux راجع متطلبات Ollama نفسها.',
      },
      control: {
        id: 'permissions',
        title: 'الصلاحيات والنقاط المفتوحة',
        content: [
          '**تطلب الإضافة وصولًا واسعًا إلى الصفحات، وهو ما يحتاجه مساعد يقرأ الصفحات لكنه يستحق قرارًا متأنيًا.** تطلب [إعدادات البيان في الشيفرة](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) الوصول إلى كل المواقع، إضافةً إلى صلاحيات مثل علامات التبويب والسكربتات والتنقل على الويب وقوائم السياق والتخزين غير المحدود؛ كما تستخدم نسخة Chrome اللوحة الجانبية.',
          'تشرح سياسة الخصوصية ثلاث صلاحيات: Active Tab لقراءة الصفحات وتلخيصها، وStorage للتفضيلات، وصلاحيات المضيف لاستخراج محتوى الصفحات. تطلب الشيفرة أكثر من هذه الثلاث، فاقرأ السياسة مع نافذة الصلاحيات في متصفحك.',
          'هذه النقاط التي نفحصها قبل استخدامها مع حسابات خاصة:',
        ],
        items: [
          'يتصرف وضع Agent ومساعد Gmail على الصفحات والبريد؛ ولا تذكر الصفحات التي قرأناها ما إذا كانا يطلبان موافقة قبل التنفيذ، فجرّبهما أولًا على حساب غير مهم.',
          'أحدث إصدار بتاريخ 23 مارس 2026. قد تؤثر عليه تحديثات المتصفح وOllama منذ ذلك الحين، وقد لا تُصلَح مشكلة أمنية تُكتشف الآن.',
          'لم نجد صفحة شروط خدمة، ولا تذكر سياسة الخصوصية عنوان شركة ولا دولة؛ والتواصل عبر البريد [hi@nativemind.app](mailto:hi@nativemind.app).',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'السعر والترخيص',
        content: [
          '**الإضافة مجانية حسب الموقع، الذي يقول إنها لا تحتاج إلى تسجيل ولا تتتبع.** مع نموذج محلي لا توجد رسوم لكل طلب؛ والتكلفة هي جهازك والكهرباء.',
          'الشيفرة بترخيص AGPL-3.0 (وتذكر صفحة Firefox الترخيص AGPL-3.0-only)، فيمكنك قراءتها وبناءها من المصدر. لم نجد خطة مدفوعة أو اشتراكًا أو نموذجًا مستضافًا في الصفحات التي قرأناها.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NativeMind مقابل البدائل',
        content: [
          'تُدخل هذه الإدخالات الأربعة في الدليل الذكاء الاصطناعي إلى المتصفح أيضًا، بأشكال مختلفة.',
        ],
        columns: [
          'التطبيق',
          'الشكل',
          'السعر والترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': 'NativeMind',
            'الشكل': 'إضافة: Chrome وFirefox',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الفرق الرئيسي': 'يعتمد على Ollama؛ آخر إصدار مارس 2026',
          },
          {
            'التطبيق': '[Page Assist](/ar/local-llms/page-assist-review)',
            'الشكل': 'شريط جانبي للمتصفح',
            'السعر والترخيص': 'مجاني، MIT',
            'الفرق الرئيسي': 'ذكاء اصطناعي جانبي للنماذج المحلية',
          },
          {
            'التطبيق': '[Nanobrowser](/ar/power-local-llm/nanobrowser-review)',
            'الشكل': 'إضافة: Chrome وEdge',
            'السعر والترخيص': 'مجاني، Apache-2.0',
            'الفرق الرئيسي': 'تربط نموذجك الخاص',
          },
          {
            'التطبيق': '[WebBrain](/ar/power-local-llm/webbrain-review)',
            'الشكل': 'إضافة: Chrome وFirefox وEdge',
            'السعر والترخيص': 'مجاني + نموذج مدفوع، GPL-3.0+',
            'الفرق الرئيسي': 'مستضاف افتراضيًا والمحلي اختياري',
          },
          {
            'التطبيق': '[BrowserOS](/ar/power-local-llm/browseros-review)',
            'الشكل': 'متصفح خاص قائم على Chromium',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الفرق الرئيسي': 'متصفح كامل لا إضافة',
          },
        ],
        note: 'تفاصيل الأدوات الأخرى مأخوذة من إدخالات دليلنا وقد تتغير؛ تحقق من كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل NativeMind دون اتصال بالإنترنت؟',
            a: 'يقول README إن كل الميزات تعمل دون اتصال بالإنترنت بعد تنزيل نموذج. والبحث على الويب استثناء: فحسب الشيفرة المصدرية يفتح صفحة نتائج Google ولذلك يحتاج إلى اتصال. لم نختبر الاستخدام دون اتصال.',
          },
          {
            q: 'هل ما زال NativeMind يُصان؟',
            a: 'آخر إصدار وآخر دفع في المستودع بتاريخ 23 مارس 2026، أي قبل هذه المراجعة بنحو تسعة أشهر، وظلت صفحتا Chrome وFirefox تعرضان 1.12.3. لا شيء مما قرأناه يقول إن المشروع انتهى، لكن فترة الهدوء تحذير: تحقق من أنه يعمل مع متصفحك وOllama قبل الاعتماد عليه.',
          },
          {
            q: 'ما النماذج التي يقترحها المطوّر؟',
            a: 'يذكر README نماذج Deepseek وQwen وLlama وGemma وMistral وPhi وgpt-oss عبر Ollama. ويقترح دليل الإعداد qwen3:4b للأجهزة بذاكرة 16 GB وqwen3:8b لذاكرة 24 GB أو أكثر. هذه نصيحة المطوّر وليست اختبارًا منا.',
          },
          {
            q: 'هل يمكنني استخدام LM Studio بدل Ollama؟',
            a: 'يذكر سجل التغييرات دعم LM Studio وتحتوي الشيفرة على واجهة خلفية له، لكن README والموقع يصفان Ollama ونموذج التجربة داخل المتصفح فقط. تحقق من إعدادات الإضافة قبل أن تبني خطتك عليه.',
          },
          {
            q: 'هل يعمل في Edge أو Brave؟',
            a: 'يذكر نص README متصفحات Chrome وFirefox وBrave وEdge، بينما تقول شارة Edge «قريبًا». لم نجد صفحات متجر إلا لـ Chrome وFirefox، فالمتصفحات الأخرى غير مؤكدة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يستحق NativeMind النظر فقط إذا كنت تريد مساعد متصفح مفتوح المصدر يعمل على Ollama وتقبل أنه لم يتلقَّ أي تحديث منذ 23 مارس 2026، أي قبل هذه المراجعة بنحو تسعة أشهر. ويسري التحذير في الأعلى: قد يكون متوقفًا عن الصيانة؛ جرّبه على صفحة غير مهمة وتحقق من أنه يعمل مع متصفحك وOllama الحاليين قبل الاعتماد عليه.',
          'يقول المطوّر إن شيئًا لا يغادر جهازك؛ اعتبر ذلك تصريحه لا شيئًا اختبرناه، وتذكّر أن بحثه على الويب يمر عبر Google. وإن كنت تحتاج مشروعًا بتحديثات حديثة فقارن [Page Assist](/ar/local-llms/page-assist-review) أو [Nanobrowser](/ar/power-local-llm/nanobrowser-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع NativeMind](https://nativemind.app) — ملخص المنتج والميزات واسم الشركة.',
          '[NativeMind على GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README والترخيص والنشاط.',
          '[الإصدار v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — الإصدار وتاريخ النشر.',
          '[سجل التغييرات](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — تاريخ الإصدارات ودعم LM Studio.',
          '[إعدادات البيان (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — الصلاحيات المطلوبة.',
          '[مصدر البحث على الويب (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — كيف تعمل دالة البحث.',
          '[سياسة الخصوصية](https://nativemind.app/privacy/) — معالجة البيانات والصلاحيات والتاريخ.',
          '[دليل إعداد Ollama](https://nativemind.app/blog/tutorial/ollama-setup) — الخطوات ونصائح الذاكرة والنماذج المقترحة.',
          '[صفحة متجر Chrome الإلكتروني](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — الإصدار 1.12.3 وتاريخ التحديث واللغات.',
          '[صفحة إضافات Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — الإصدار 1.12.3 والترخيص والصلاحيات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Page Assist](/ar/local-llms/page-assist-review) — شريط جانبي للمتصفح للنماذج المحلية.',
          '[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — إضافة وكيل متصفح مفتوحة المصدر.',
          '[مراجعة WebBrain](/ar/power-local-llm/webbrain-review) — وكيل متصفح بنموذج مستضاف افتراضيًا وخيار محلي.',
          '[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-22',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/nativemind-review-hero-ko.webp',
    title: 'NativeMind 리뷰: Ollama로 브라우저에서 쓰는 로컬 AI, 유지보수 경고 포함',
    seoTitle: 'NativeMind 리뷰: Ollama 기반 로컬 브라우저 AI',
    intro: 'NativeMind는 Chrome과 Firefox에 AI 어시스턴트를 추가하는 브라우저 확장 프로그램으로, 개발사에 따르면 Ollama를 통해 내 컴퓨터에서 실행됩니다. 이 리뷰는 기능, 설정 방법, 개인정보 관련 설명이 다루는 범위, 그리고 프로젝트가 아직 유지되고 있는지 확인해야 하는 이유를 설명합니다.',
    metaDescription: 'NativeMind 리뷰: Ollama 모델로 웹페이지와 PDF에 대해 대화하는 Chrome·Firefox용 오픈소스 확장 프로그램. 유지보수 경고. 직접 테스트하지 않았습니다.',
    twitterDescription: 'NativeMind 리뷰: Ollama 기반 로컬 AI용 오픈소스 브라우저 확장 프로그램. 개발사의 주장, 먼저 확인할 점, 유지보수가 중단됐을 수 있는 이유.',
    audience: '내 컴퓨터의 모델을 쓰는 AI 어시스턴트를 브라우저에서 원하고, 프로젝트가 아직 유지되는지 알아야 하는 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NativeMind review',
    targetKeywords: [
      'nativemind 리뷰',
      'nativemind 확장 프로그램',
      'nativemind ollama',
      '로컬 ai 브라우저 확장',
      '프라이빗 ai 브라우저 어시스턴트',
      '오픈소스 브라우저 ai',
    ],
    current_hardware_mentioned: ['Mac'],
    leadAnswerBlock: '**경고: NativeMind는 2026년 3월 23일(버전 1.12.4) 이후 업데이트가 없어 유지보수가 중단됐을 수 있습니다. 의존하기 전에 사용 중인 브라우저와 Ollama 버전에서 여전히 작동하는지 확인하세요.** **NativeMind는 개발사에 따르면 Ollama를 통해 AI 모델을 기기에서 실행하고, 채팅, 페이지 요약, 번역, PDF 질문을 제공하는 오픈소스 브라우저 확장 프로그램입니다.** 이 리뷰는 버전 1.12.4를 다루며, 직접 사용해 본 것이 아니라 공개 페이지와 소스 파일을 근거로 합니다.',
    quickAnswerTop: {
      ko: {
        question: 'NativeMind는 로컬 AI 앱인가요?',
        answer: '개발사에 따르면 그렇습니다. 확장 프로그램은 내 컴퓨터의 모델과 보통 Ollama를 통해 통신하며, 개발사는 자사 서버로 아무것도 보내지 않는다고 밝힙니다. 이 부분은 테스트하지 않았습니다.',
        bullets: [
          '먼저 Ollama를 설치하거나 브라우저 안의 작은 체험용 모델을 사용합니다.',
          'Chrome과 Firefox 등록 페이지가 있으며, README는 Edge를 "출시 예정"으로 표시합니다.',
          '최신 릴리스는 2026년 3월 23일자이므로 의존하기 전에 작동하는지 확인하세요.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'NativeMind 받기', anchor: 'get-it' },
      { label: '한눈에 보기', anchor: 'at-a-glance' },
      { label: 'NativeMind란', anchor: 'what-is-nativemind' },
      { label: '로컬 모델과 내 데이터', anchor: 'privacy' },
      { label: 'Ollama로 설정하기', anchor: 'setup' },
      { label: '권한과 확인할 점', anchor: 'permissions' },
      { label: '가격과 라이선스', anchor: 'pricing' },
      { label: '대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '총평', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'NativeMind는 지금 보고 있는 페이지에 대해, 내 컴퓨터에서 실행되는 모델의 AI와 채팅할 수 있게 해 주는 브라우저 확장 프로그램입니다.' },
          { type: 'plain-terms', text: '확장 프로그램을 설치하고 Ollama로 모델을 실행한 뒤 페이지, PDF, 이미지에 대해 질문합니다. 개발사는 자사 서버로 아무것도 보내지 않는다고 밝힙니다.' },
        ],
        items: [
          '로컬 방식: 개발사에 따르면 Ollama를 통해 모델을 실행하며, 빠르게 시작할 수 있는 브라우저 내 체험용 소형 모델도 있습니다.',
          '개인정보: 개발사의 개인정보 처리방침은 개인 데이터나 사용자 콘텐츠를 수집, 저장, 전송하지 않는다고 밝힙니다. 이 내용은 확인하지 않았습니다.',
          '유지보수: 2026년 3월 23일(버전 1.12.4) 이후 업데이트가 없어 유지보수가 중단됐을 수 있습니다.',
          '코드: GitHub에서 AGPL-3.0으로 공개되어 있습니다.',
          '비용: 웹사이트에 따르면 무료이며 가입이 필요 없습니다.',
        ],
        callouts: [
          { type: 'warning', text: '경고: NativeMind는 2026년 3월 23일(버전 1.12.4) 이후 업데이트가 없어 유지보수가 중단됐을 수 있습니다. 의존하기 전에 사용 중인 브라우저와 Ollama 버전에서 여전히 작동하는지 확인하세요.' },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'NativeMind 받기',
        content: [
          '**NativeMind는 브라우저의 확장 프로그램 스토어에서 추가하며, 로컬 모델은 별도로 설치해야 합니다.**',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': 'Chrome / Chromium',
            '링크': '[Chrome 웹 스토어](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)',
          },
          {
            '항목': 'Firefox',
            '링크': '[Firefox 부가 기능](https://addons.mozilla.org/en-US/firefox/addon/nativemind)',
          },
          {
            '항목': '소스 코드',
            '링크': '[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)',
          },
          {
            '항목': '웹사이트',
            '링크': '[nativemind.app](https://nativemind.app)',
          },
          {
            '항목': '개인정보 처리방침',
            '링크': '[NativeMind 개인정보 처리방침](https://nativemind.app/privacy/)',
          },
        ],
        note: '2026년 12월 22일 확인 시점에 Chrome 웹 스토어와 Firefox 부가 기능 페이지는 여전히 버전 1.12.3(2026년 3월 9일 업데이트)을 표시했으며, 2026년 3월 23일의 GitHub 릴리스 v1.12.4가 더 최신입니다. README는 Chrome, Firefox, Brave, Edge를 언급하지만 Edge 배지는 "출시 예정"이고 Edge 등록 페이지는 찾지 못했습니다. 개발사의 macOS 설정 가이드는 RAM 최소 16 GB(24 GB 이상 권장)를 요구하며, 확장 프로그램 자체의 요구 사양은 밝히지 않습니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '항목',
          'NativeMind',
        ],
        rows: [
          {
            '항목': '버전',
            'NativeMind': 'v1.12.4, 2026년 3월 23일 공개',
          },
          {
            '항목': '마지막 업스트림 업데이트',
            'NativeMind': '2026년 3월 23일(GitHub)',
          },
          {
            '항목': '유형',
            'NativeMind': '브라우저 확장 프로그램',
          },
          {
            '항목': '실행 방식',
            'NativeMind': '로컬: Ollama 또는 브라우저 내 체험 모델',
          },
          {
            '항목': '로컬 LLM 지원',
            'NativeMind': '예(README 기준)',
          },
          {
            '항목': '페이지 읽기·조작',
            'NativeMind': '예(웹사이트의 에이전트 모드)',
          },
          {
            '항목': '라이선스',
            'NativeMind': 'AGPL-3.0',
          },
          {
            '항목': '가격',
            'NativeMind': '무료',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nativemind',
        title: 'NativeMind란',
        content: [
          '**NativeMind는 열려 있는 페이지에서 작동하는 사이드 패널 어시스턴트이며, 모델은 내 Ollama 설치에서 가져옵니다.** 웹사이트는 회사로 SUPERMIND PTE. LIMITED를 표기합니다. README와 웹사이트에 따르면 다음 기능을 제공합니다.',
        ],
        items: [
          '탭을 넘나들며 이어지는 채팅과 현재 페이지 요약.',
          'PDF와 이미지(스크린샷 포함)와의 채팅.',
          '페이지 전체 또는 선택한 부분의 번역과 나란히 보기.',
          '문장 다시 쓰기, 교정, 어조 조정 같은 글쓰기 도구와 사용자 지정 빠른 작업.',
          '웹사이트에 따르면 여러 단계 작업용 에이전트 모드, 로컬 웹 검색, Gmail 어시스턴트.',
          'Chrome 웹 스토어 등록 정보에 따르면 인터페이스가 12개 언어를 지원하며, 한국어 번역 파일(ko.json)이 저장소에 들어 있습니다.',
        ],
      },
      localCloud: {
        id: 'privacy',
        title: '로컬 모델과 내 데이터',
        content: [
          '**개발사는 처리가 기기에서 이루어지며 NativeMind가 개인 데이터나 사용자 콘텐츠를 수집, 저장, 전송하지 않는다고 밝힙니다.** 2025년 6월 5일자 [개인정보 처리방침](https://nativemind.app/privacy/)은 추적, 분석, 원격 측정, 쿠키도 없다고 하며, 확장 프로그램이 브라우저 저장소에 데이터를 둘 수 있고 사용자가 지울 수 있다고 설명합니다. 이 설명들을 테스트하거나 코드를 감사하지는 않았습니다.',
          '**그래도 다른 서비스가 관여하는 동작이 있습니다.** 확인한 소스 코드에서 웹 검색 기능은 탭에서 Google 검색 결과 페이지를 열기 때문에([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)) 검색어가 Google에 전달됩니다. 개발사의 설정 가이드에 따르면 모델은 처음 사용하기 전에 인터넷에서 내려받고, 브라우저 내 체험 모델은 소스에 적힌 Hugging Face 저장소에서 가져옵니다. 열어 본 웹사이트는 여전히 브라우저가 보내는 정보를 받습니다.',
          'README는 모델을 내려받은 뒤에는 인터넷 연결 없이 모든 기능을 쓸 수 있다고 합니다. 웹 검색은 Google이 필요하므로 분명한 예외입니다.',
        ],
      },
      setup: {
        id: 'setup',
        title: 'Ollama로 NativeMind 설정하기',
        content: [
          '**개발사의 가이드는 NativeMind를 Ollama에 연결하고 확장 프로그램이 모델을 내려받게 합니다.** 아래 단계는 그 macOS 가이드를 요약한 것이며 직접 실행해 보지는 않았습니다.',
        ],
        numberedItems: [
          '[Ollama](https://ollama.com)를 설치하고 가이드의 안내대로 응용 프로그램 폴더로 옮긴 뒤, 요청이 오면 명령줄 도구를 설치합니다.',
          'Chrome 웹 스토어 또는 Firefox 부가 기능에서 NativeMind를 설치하고 도구 모음에 고정합니다.',
          'NativeMind를 엽니다. 가이드에 따르면 처음 실행할 때 Ollama를 감지하며, 감지하지 못하면 "Re-scan for Ollama" 버튼이 나타납니다.',
          'NativeMind에서 모델을 고르고 "Download & Install"을 선택합니다.',
          '가이드는 16 GB 기기에는 qwen3:4b(메모리 약 4 GB), 24 GB 이상 기기에는 qwen3:8b(약 8 GB)를 제시합니다.',
        ],
        note: 'README는 브라우저 안의 소형 모델(Qwen3-0.6B)로 하는 빠른 체험도 소개하며 이를 위해 RAM 8 GB 이상을 권장합니다. 권장 경로는 Ollama입니다. 변경 내역에는 지원 백엔드로 LM Studio도 적혀 있습니다. 메모리와 모델 조언은 개발사의 것이며 저희가 측정한 값이 아닙니다. Windows와 Linux는 Ollama 자체 요구 사항을 확인하세요.',
      },
      control: {
        id: 'permissions',
        title: '권한과 확인할 점',
        content: [
          '**이 확장 프로그램은 넓은 페이지 접근 권한을 요구합니다. 페이지를 읽는 어시스턴트에는 필요하지만 신중하게 결정할 사항입니다.** [소스의 매니페스트 설정](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts)은 모든 웹사이트에 대한 접근과 탭, 스크립트, 웹 탐색, 컨텍스트 메뉴, 무제한 저장소 같은 권한을 요청하며, Chrome 빌드는 사이드 패널도 사용합니다.',
          '개인정보 처리방침은 세 가지 권한을 설명합니다. 페이지를 읽고 요약하기 위한 Active Tab, 환경설정용 Storage, 페이지 내용을 추출하기 위한 호스트 권한입니다. 소스는 이 세 가지보다 많은 권한을 요청하므로 방침과 브라우저의 권한 확인 창을 함께 읽으세요.',
          '개인 계정과 함께 쓰기 전에 다음 사항을 확인할 것을 권합니다.',
        ],
        items: [
          '에이전트 모드와 Gmail 어시스턴트는 페이지와 메일에서 동작을 수행합니다. 확인한 페이지에는 실행 전에 승인을 요청하는지에 대한 설명이 없으므로, 먼저 중요하지 않은 계정에서 시험해 보세요.',
          '최신 릴리스는 2026년 3월 23일자입니다. 이후의 브라우저와 Ollama 업데이트가 영향을 줄 수 있고, 지금 발견된 보안 문제는 수정되지 않을 수 있습니다.',
          '서비스 약관 페이지는 찾지 못했고 개인정보 처리방침에도 회사 주소나 국가가 없습니다. 연락처는 이메일 [hi@nativemind.app](mailto:hi@nativemind.app)입니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격과 라이선스',
        content: [
          '**웹사이트에 따르면 확장 프로그램은 무료이며 가입이 필요 없고 추적도 하지 않습니다.** 로컬 모델을 쓰면 요청당 요금이 없고, 비용은 내 하드웨어와 전기료입니다.',
          '코드는 AGPL-3.0입니다(Firefox 부가 기능 페이지에는 AGPL-3.0-only로 표기). 소스를 읽고 직접 빌드할 수 있습니다. 확인한 페이지에서 유료 요금제, 구독, 호스팅 모델은 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NativeMind와 대안 비교',
        content: [
          '다음 네 가지 디렉터리 항목도 각기 다른 형태로 브라우저에 AI를 가져옵니다.',
        ],
        columns: [
          '앱',
          '형태',
          '가격·라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': 'NativeMind',
            '형태': '확장: Chrome, Firefox',
            '가격·라이선스': '무료, AGPL-3.0',
            '주요 차이': 'Ollama 기반, 최신 릴리스 2026년 3월',
          },
          {
            '앱': '[Page Assist](/ko/local-llms/page-assist-review)',
            '형태': '브라우저 사이드바',
            '가격·라이선스': '무료, MIT',
            '주요 차이': '로컬 모델용 사이드바 AI',
          },
          {
            '앱': '[Nanobrowser](/ko/power-local-llm/nanobrowser-review)',
            '형태': '확장: Chrome, Edge',
            '가격·라이선스': '무료, Apache-2.0',
            '주요 차이': '내 모델을 직접 연결',
          },
          {
            '앱': '[WebBrain](/ko/power-local-llm/webbrain-review)',
            '형태': '확장: Chrome, Firefox, Edge',
            '가격·라이선스': '무료 + 유료 모델, GPL-3.0+',
            '주요 차이': '기본은 호스팅, 로컬은 선택',
          },
          {
            '앱': '[BrowserOS](/ko/power-local-llm/browseros-review)',
            '형태': 'Chromium 기반 자체 브라우저',
            '가격·라이선스': '무료, AGPL-3.0',
            '주요 차이': '애드온이 아닌 브라우저 전체',
          },
        ],
        note: '다른 도구의 세부 내용은 저희 디렉터리 항목에서 가져온 것이며 바뀔 수 있습니다. 각 프로젝트에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'NativeMind는 오프라인에서 작동하나요?',
            a: 'README는 모델을 내려받은 뒤에는 인터넷 연결 없이 모든 기능이 작동한다고 합니다. 웹 검색은 예외입니다. 소스 코드에 따르면 Google 검색 결과 페이지를 열기 때문에 연결이 필요합니다. 오프라인 사용은 테스트하지 않았습니다.',
          },
          {
            q: 'NativeMind는 아직 유지보수되고 있나요?',
            a: '저장소의 최신 릴리스와 마지막 푸시는 모두 2026년 3월 23일자로, 이 리뷰보다 약 9개월 전입니다. Chrome과 Firefox 등록 페이지도 여전히 1.12.3을 표시했습니다. 확인한 내용 중 프로젝트가 종료됐다는 언급은 없지만, 업데이트가 없는 기간은 경고 신호입니다. 의존하기 전에 사용 중인 브라우저와 Ollama에서 작동하는지 확인하세요.',
          },
          {
            q: '개발사는 어떤 모델을 권하나요?',
            a: 'README는 Ollama를 통한 Deepseek, Qwen, Llama, Gemma, Mistral, Phi, gpt-oss 모델을 언급합니다. 설정 가이드는 16 GB 기기에 qwen3:4b, 24 GB 이상에 qwen3:8b를 제안합니다. 이는 개발사의 조언이지 저희 벤치마크가 아닙니다.',
          },
          {
            q: 'Ollama 대신 LM Studio를 쓸 수 있나요?',
            a: '변경 내역에 LM Studio 지원이 적혀 있고 소스에도 LM Studio 백엔드가 있지만, README와 웹사이트는 Ollama와 브라우저 내 체험 모델만 설명합니다. 계획을 세우기 전에 확장 프로그램 설정을 확인하세요.',
          },
          {
            q: 'Edge나 Brave에서도 작동하나요?',
            a: 'README 본문은 Chrome, Firefox, Brave, Edge를 언급하지만 Edge 배지는 "출시 예정"입니다. 스토어 등록 페이지는 Chrome과 Firefox만 찾았으므로 다른 브라우저는 확인되지 않은 것으로 보세요.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: [
          'Ollama 기반의 오픈소스 브라우저 어시스턴트를 원하고, 2026년 3월 23일(이 리뷰보다 약 9개월 전) 이후 업데이트가 없다는 점을 받아들일 수 있는 경우에만 NativeMind를 살펴볼 만합니다. 맨 위의 경고가 그대로 적용됩니다. 유지보수가 중단됐을 수 있으니 중요하지 않은 페이지에서 시험하고, 현재 브라우저와 Ollama에서 작동하는지 확인한 뒤 의존하세요.',
          '개발사는 아무것도 기기를 떠나지 않는다고 밝히지만, 이는 개발사의 설명이지 저희가 테스트한 결과가 아니며, 웹 검색은 Google을 거친다는 점도 기억하세요. 최근에 업데이트된 프로젝트가 필요하다면 [Page Assist](/ko/local-llms/page-assist-review)나 [Nanobrowser](/ko/power-local-llm/nanobrowser-review)를 비교해 보세요.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[NativeMind 웹사이트](https://nativemind.app) — 제품 개요, 기능, 회사명.',
          '[GitHub의 NativeMind](https://github.com/NativeMindBrowser/NativeMindExtension) — README, 라이선스, 활동.',
          '[릴리스 v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — 버전과 공개일.',
          '[변경 내역](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — 릴리스 이력, LM Studio 지원.',
          '[매니페스트 설정(wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — 요청하는 권한.',
          '[웹 검색 소스(search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — 검색 기능의 동작 방식.',
          '[개인정보 처리방침](https://nativemind.app/privacy/) — 데이터 처리, 권한, 날짜.',
          '[Ollama 설정 가이드](https://nativemind.app/blog/tutorial/ollama-setup) — 단계, 메모리 조언, 권장 모델.',
          '[Chrome 웹 스토어 등록 정보](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — 버전 1.12.3, 업데이트 날짜, 언어.',
          '[Firefox 부가 기능 등록 정보](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — 버전 1.12.3, 라이선스, 권한.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Page Assist 리뷰](/ko/local-llms/page-assist-review) — 로컬 모델용 브라우저 사이드바.',
          '[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 오픈소스 브라우저 에이전트 확장 프로그램.',
          '[WebBrain 리뷰](/ko/power-local-llm/webbrain-review) — 기본은 호스팅 모델이고 로컬 옵션도 있는 브라우저 에이전트.',
          '[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
