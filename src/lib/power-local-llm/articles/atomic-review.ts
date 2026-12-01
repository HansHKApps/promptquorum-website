// Atomic Review: open-source, self-organizing Markdown knowledge base (desktop, self-hosted server, iOS client); cloud AI default, Ollama optional.
// Slug: atomic-review
// Companion to: siyuan-review, blinko-review, khoj-ai-second-brain-review, karakeep-review
// Facts verified 2026-12-01 against atomicapp.ai (home, privacy, terms, cloud, AI providers docs), github.com/kenforthewin/atomic (README, source at 04672c9,
// releases, release workflow) and the App Store listing id6759266634. Not hands-on tested. Stale-project warning is OFF.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-01',
    dateModified: '2026-12-01',
    next_refresh_due: '2027-06-01',
    theme: 'Overview & Reference',
    heroImage: '/images/atomic-review-hero-en.webp',
    title: 'Atomic Review: A Self-Organizing Knowledge Base With a Local AI Option',
    seoTitle: 'Atomic Review: Knowledge Base With a Local AI Option',
    intro: 'Atomic keeps Markdown notes and uses AI to tag, link and search them. This review shows what has to change before that AI runs locally, how to get the app on each platform and which points to check first.',
    metaDescription: 'Atomic review: an open-source knowledge base for Markdown notes with AI search and chat. Cloud AI by default, local with Ollama. Not hands-on tested.',
    twitterDescription: 'Atomic review: an open-source AI knowledge base. Its default AI provider is a cloud service; Ollama is the local option. What to change and check.',
    audience: 'People who want AI search and chat over their notes and care about where the note text is processed.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Atomic review',
    targetKeywords: [
      'atomic review',
      'atomic knowledge base',
      'atomicapp',
      'atomic ollama',
      'local ai knowledge base',
      'self-hosted ai notes',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Atomic is an open-source knowledge base that organizes Markdown notes with AI, and we class it as hybrid: your own installation holds the notes, but the AI provider selected at the start is the cloud service OpenRouter.** This review covers version 1.46.0 and rests on public pages and source files, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is Atomic a local AI app?',
        answer: 'It can be, once you replace the default AI provider with one that runs on hardware you control.',
        bullets: [
          'Choose the provider in the setup wizard before adding private notes.',
          'On a Mac, check which release actually has a Mac file.',
          'The iPhone app is only a client: it connects to an Atomic server.',
        ],
        updatedDate: '2026-12-01',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Get Atomic',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What Atomic Is',
        anchor: 'what-is-atomic',
      },
      {
        label: 'Local vs. Cloud',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Ollama Setup',
        anchor: 'ollama-setup',
      },
      {
        label: 'Open Points',
        anchor: 'open-points',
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
            text: 'Atomic is a notes app where AI sorts, connects and answers questions about what you saved.',
          },
          {
            type: 'plain-terms',
            text: 'You decide whether an online AI service or an AI on your own computer reads your notes.',
          },
        ],
        items: [
          'Default: AI requests are set to go to OpenRouter.',
          'Local route: Ollama is a documented provider.',
          'Privacy: the maker says no client contains analytics, crash reporting or tracking.',
          'Code: MIT license, public on GitHub.',
          'Cost: running it yourself is free; hosting by the maker is optional.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get Atomic',
        content: [
          '**Windows and Linux users can download installers for version 1.46.0; that release had no Mac file when we checked.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Desktop installers',
            Link: '[GitHub Releases](https://github.com/kenforthewin/atomic/releases)',
          },
          {
            Item: 'iPhone and iPad client',
            Link: '[App Store](https://apps.apple.com/us/app/atomic-kb/id6759266634)',
          },
          {
            Item: 'Web clipper',
            Link: '[Chrome Web Store](https://chromewebstore.google.com/detail/bknijbafnefbaklndpglcmlhaglikccf)',
          },
          {
            Item: 'Source code',
            Link: '[GitHub](https://github.com/kenforthewin/atomic)',
          },
          {
            Item: 'Website',
            Link: '[atomicapp.ai](https://atomicapp.ai)',
          },
          {
            Item: 'Privacy policy',
            Link: '[Atomic privacy policy](https://atomicapp.ai/privacy)',
          },
        ],
        note: 'Version 1.46.0 lists .exe and .msi files for Windows and .AppImage, .deb and .rpm files for Linux. Its macOS build job failed in both release runs we saw. Version 1.45.0 includes a universal .dmg. This can change, so check the release page. The App Store listing says the iOS app requires a self-hosted Atomic server, while the Atomic Cloud page says it also works with the hosted service. The README also documents Docker Compose and Fly.io for a server.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'Atomic',
        ],
        rows: [
          {
            Attribute: 'Version',
            Atomic: '1.46.0, released 1 December 2026',
          },
          {
            Attribute: 'Last upstream update',
            Atomic: '1 December 2026',
          },
          {
            Attribute: 'Type',
            Atomic: 'Desktop app, self-hosted server, iOS client',
          },
          {
            Attribute: 'Runs',
            Atomic: 'Hybrid: cloud default, local optional',
          },
          {
            Attribute: 'Works with local LLMs',
            Atomic: 'Yes, via Ollama',
          },
          {
            Attribute: 'Semantic search',
            Atomic: 'Yes, per README',
          },
          {
            Attribute: 'Chat with notes',
            Atomic: 'Yes, per README',
          },
          {
            Attribute: 'License',
            Atomic: 'MIT',
          },
        ],
      },
      whatIs: {
        id: 'what-is-atomic',
        title: 'What Atomic Is',
        content: [
          '**Atomic stores each note as an “atom”, which it splits, embeds, tags and links to similar notes.** The repository belongs to Kenneth Bergquist (kenforthewin) and is not related to Atomic Chat, Atomic Bot or Atomic Agent. The App Store names Foldspace Labs LLC as the seller of the iOS client.',
          'Features the project describes include:',
        ],
        items: [
          'Search by meaning, plus a chat that looks things up in your notes.',
          'Wiki articles written from your notes, with citations.',
          'A canvas that places related notes near each other.',
          'Scheduled reports, RSS feeds and a web clipper.',
          'An MCP server so tools such as Claude or Cursor can read and write atoms.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Local vs. Cloud: Where Your Notes Are Processed',
        content: [
          '**The AI features need a provider, and that provider receives the text it is asked to process.** In the source code we checked, both the stored default and the setup wizard start on OpenRouter. The provider is used for embeddings, tagging, wiki articles, chat and daily briefings. Automatic tagging is on by default.',
          'The privacy policy, in the maker’s words, says self-hosted Atomic “runs entirely on hardware you control — we never see your data.” That is about what the maker receives. It does not mean a cloud AI provider you configure receives nothing. The same policy says no Atomic client contains analytics, crash reporting, advertising or tracking frameworks. A text search of the source for common analytics tools found none; we did not monitor network traffic.',
          'Besides OpenRouter, you can pick Ollama or an OpenAI-compatible endpoint. The documentation says the latter can be a hosted gateway or a local model server, so where your text goes depends on the address you enter. Feeds and web pages you add are still fetched from the internet.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Use Atomic With Ollama',
        content: [
          '**Switching to Ollama takes two models and one provider setting.** These steps summarize the project documentation; we did not run them.',
        ],
        numberedItems: [
          'Install Ollama.',
          'Pull an embedding model, for example with `ollama pull nomic-embed-text`.',
          'Pull a language model, for example with `ollama pull llama3.2`.',
          'In Atomic, select Ollama in the setup wizard or in Settings.',
          'Check the host, by default `http://127.0.0.1:11434`, and select both models.',
        ],
        note: 'If you switch after adding notes, the documentation says they may need to be embedded again. If tagging or wiki generation fails locally, it suggests a longer context length or a stronger model. We found no stated RAM or VRAM minimum; it depends on your models. Ollama can also run on another machine, in which case your text travels to that machine.',
      },
      openPoints: {
        id: 'open-points',
        title: 'What to Check Before You Start',
        content: [
          '**None of these points rules Atomic out, but each is worth a look before you rely on it.**',
        ],
        items: [
          'The privacy policy does not describe what an AI provider you configure yourself receives or keeps; read that provider’s terms.',
          'The README lists macOS as a download platform, so compare it with the files attached to the release you want.',
          'We found no company named in the privacy policy or terms; the terms choose the law of Virginia, USA, and apply to the hosted service.',
          'The software license is separate from those terms.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Price and Atomic Cloud',
        content: [
          '**The desktop app and your own server are free under the MIT license.** With a local model there is no per-request fee from an AI provider; a cloud provider bills you under its own terms.',
          'Atomic Cloud is the maker’s hosted version. On 1 December 2026 its page listed a free plan (US$0, 250 atoms, one knowledge base, 100 MB, US$0.50 of AI use per month) and Pro at US$12 per month (10 GB, US$10 of AI use per month, no atom limit). The privacy policy says cloud content is stored in the United States and sent through OpenRouter for AI processing, or to your chosen provider if you bring your own API key. The iOS app was listed as free.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Atomic vs. Alternatives',
        content: [
          'These four directory entries also organize notes or saved content.',
        ],
        columns: [
          'App',
          'Form',
          'Price and license',
          'Key difference',
        ],
        rows: [
          {
            App: 'Atomic',
            Form: 'Desktop, server, iOS client',
            'Price and license': 'Free + paid cloud, MIT',
            'Key difference': 'Auto-tagging and a note graph',
          },
          {
            App: '[SiYuan](/power-local-llm/siyuan-review)',
            Form: 'Desktop and mobile app',
            'Price and license': 'Free + paid sync, AGPL-3.0',
            'Key difference': 'Block-based note editor',
          },
          {
            App: '[Blinko](/power-local-llm/blinko-review)',
            Form: 'Web, desktop, Android',
            'Price and license': 'Free + paid cloud, GPL-3.0',
            'Key difference': 'Quick notes, self-hosted',
          },
          {
            App: '[Khoj](/power-local-llm/khoj-ai-second-brain-review)',
            Form: 'Desktop and web',
            'Price and license': 'Free, AGPL 3.0',
            'Key difference': 'AI assistant over your files',
          },
          {
            App: '[Karakeep](/power-local-llm/karakeep-review)',
            Form: 'Web, mobile, extensions',
            'Price and license': 'Free, AGPL-3.0',
            'Key difference': 'Bookmark saving first',
          },
        ],
        note: 'Details on the other tools come from our directory entries and their research and can change; check each project.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Atomic the same as Atomic Chat?',
            a: 'No. Atomic Chat is a separate chat app from AtomicBot-ai; this review is about the note-based knowledge base at atomicapp.ai.',
          },
          {
            q: 'Can Claude or Cursor read my Atomic notes?',
            a: 'Yes, through MCP, and the tools can also create and edit atoms. A connected cloud assistant can receive what it reads, even if Atomic itself uses a local model.',
          },
          {
            q: 'Does the browser extension work on its own?',
            a: 'No. The README says you give it your Atomic server address and an API token; captures made while the server is unavailable are queued.',
          },
          {
            q: 'Do small local models work for tagging?',
            a: 'The version 1.45.0 changelog reports more reliable structured output on smaller models such as llama3.2. We did not measure it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Atomic is worth a look if you want an open-source knowledge base that tags and connects notes for you and can run against your own model server.',
          'Do not treat the first setup as local: change the provider before importing anything private, and check what your MCP clients can read. If you mainly want a note editor, compare the alternatives first.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Atomic](https://atomicapp.ai/) — product summary.',
          '[Atomic on GitHub](https://github.com/kenforthewin/atomic) — README, MIT license, activity.',
          '[Release v1.46.0](https://github.com/kenforthewin/atomic/releases/tag/v1.46.0) — version, date, attached files.',
          '[Release v1.45.0](https://github.com/kenforthewin/atomic/releases/tag/v1.45.0) — Mac file in the previous release.',
          '[Release workflow](https://github.com/kenforthewin/atomic/actions/workflows/release.yml) — macOS build result.',
          '[settings.rs](https://github.com/kenforthewin/atomic/blob/main/crates/atomic-core/src/settings.rs) — stored default provider.',
          '[AI Providers](https://atomicapp.ai/getting-started/ai-providers/) — providers, defaults, Ollama steps.',
          '[Privacy policy](https://atomicapp.ai/privacy) — data handling and tracking statement.',
          '[Terms](https://atomicapp.ai/terms) — governing law, scope.',
          '[Atomic Cloud](https://atomicapp.ai/cloud/) — hosted plans.',
          '[Atomic KB (App Store)](https://apps.apple.com/us/app/atomic-kb/id6759266634) — iOS price, requirement, seller.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[SiYuan Review](/power-local-llm/siyuan-review) — a block-based notes app with AI features.',
          '[Blinko Review](/power-local-llm/blinko-review) — a self-hosted note app.',
          '[Khoj Review](/power-local-llm/khoj-ai-second-brain-review) — an AI assistant for your own documents.',
          '[Local AI App Directory](/directory) — more local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-01',
    dateModified: '2026-12-01',
    next_refresh_due: '2027-06-01',
    theme: 'Overview & Reference',
    heroImage: '/images/atomic-review-hero-de.webp',
    title: 'Atomic Review: Selbstorganisierende Wissensdatenbank mit lokaler KI-Option',
    seoTitle: 'Atomic Review: Wissensdatenbank, auch mit lokaler KI',
    intro: 'Atomic verwaltet Markdown-Notizen und nutzt KI, um sie zu verschlagworten, zu verknüpfen und zu durchsuchen. Diese Rezension zeigt, was Sie ändern müssen, damit diese KI lokal läuft, wie Sie die App je Plattform erhalten und was Sie vorab prüfen sollten.',
    metaDescription: 'Atomic Review: quelloffene Wissensdatenbank für Markdown-Notizen mit KI-Suche und Chat. Standard ist Cloud-KI, lokal mit Ollama. Nicht selbst getestet.',
    twitterDescription: 'Atomic Review: eine quelloffene KI-Wissensdatenbank. Voreingestellt ist ein Cloud-Anbieter, die lokale Option ist Ollama. Was zu ändern und zu prüfen ist.',
    audience: 'Personen, die KI-Suche und Chat über ihre Notizen wollen und wissen möchten, wo der Notiztext verarbeitet wird.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Atomic review',
    targetKeywords: [
      'atomic test',
      'atomic wissensdatenbank',
      'atomicapp',
      'atomic ollama',
      'lokale ki wissensdatenbank',
      'ki notizen selbst hosten',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Atomic ist eine quelloffene Wissensdatenbank, die Markdown-Notizen mit KI ordnet. Wir stufen sie als hybrid ein: Die Notizen liegen in Ihrer eigenen Installation, als KI-Anbieter ist zu Beginn jedoch der Cloud-Dienst OpenRouter ausgewählt.** Diese Rezension bezieht sich auf Version 1.46.0 und stützt sich auf öffentliche Seiten und Quelldateien, nicht auf einen Praxistest.',
    quickAnswerTop: {
      de: {
        question: 'Ist Atomic eine App für lokale KI?',
        answer: 'Sie kann es sein, wenn Sie den voreingestellten KI-Anbieter durch einen ersetzen, der auf Hardware unter Ihrer Kontrolle läuft.',
        bullets: [
          'Wählen Sie den Anbieter im Einrichtungsassistenten, bevor Sie private Notizen hinzufügen.',
          'Prüfen Sie am Mac, welches Release tatsächlich eine Mac-Datei enthält.',
          'Die iPhone-App ist nur ein Client und verbindet sich mit einem Atomic-Server.',
        ],
        updatedDate: '2026-12-01',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Atomic installieren',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was Atomic ist',
        anchor: 'what-is-atomic',
      },
      {
        label: 'Lokal vs. Cloud',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Einrichtung mit Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'Offene Punkte',
        anchor: 'open-points',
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
            text: 'Atomic ist eine Notiz-App, in der KI Gespeichertes sortiert, verbindet und Fragen dazu beantwortet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie entscheiden, ob ein KI-Dienst im Internet oder eine KI auf Ihrem eigenen Rechner Ihre Notizen liest.',
          },
        ],
        items: [
          'Voreinstellung: KI-Anfragen sind auf OpenRouter eingestellt.',
          'Lokaler Weg: Ollama ist ein dokumentierter Anbieter.',
          'Datenschutz: Laut Entwickler enthält kein Client Analyse-, Absturzberichts- oder Tracking-Werkzeuge.',
          'Code: MIT-Lizenz, öffentlich auf GitHub.',
          'Kosten: Der Eigenbetrieb ist kostenlos; das Hosting durch den Entwickler ist optional.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Atomic installieren',
        content: [
          '**Für Windows und Linux gibt es Installationsdateien zu Version 1.46.0; bei unserer Prüfung enthielt dieses Release keine Mac-Datei.**',
        ],
        columns: [
          'Eintrag',
          'Link',
        ],
        rows: [
          {
            Eintrag: 'Desktop-Installer',
            Link: '[GitHub Releases](https://github.com/kenforthewin/atomic/releases)',
          },
          {
            Eintrag: 'Client für iPhone und iPad',
            Link: '[App Store](https://apps.apple.com/us/app/atomic-kb/id6759266634)',
          },
          {
            Eintrag: 'Web-Clipper',
            Link: '[Chrome Web Store](https://chromewebstore.google.com/detail/bknijbafnefbaklndpglcmlhaglikccf)',
          },
          {
            Eintrag: 'Quellcode',
            Link: '[GitHub](https://github.com/kenforthewin/atomic)',
          },
          {
            Eintrag: 'Website',
            Link: '[atomicapp.ai](https://atomicapp.ai)',
          },
          {
            Eintrag: 'Datenschutzerklärung',
            Link: '[Datenschutzerklärung von Atomic](https://atomicapp.ai/privacy)',
          },
        ],
        note: 'Version 1.46.0 führt .exe- und .msi-Dateien für Windows sowie .AppImage-, .deb- und .rpm-Dateien für Linux auf. Der macOS-Build ist in beiden von uns eingesehenen Release-Läufen fehlgeschlagen. Version 1.45.0 enthält eine universelle .dmg-Datei. Das kann sich ändern, prüfen Sie daher die Release-Seite. Laut App-Store-Eintrag benötigt die iOS-App einen selbst gehosteten Atomic-Server; laut der Atomic-Cloud-Seite funktioniert sie auch mit dem gehosteten Dienst. Für einen Server beschreibt die README außerdem Docker Compose und Fly.io.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'Atomic',
        ],
        rows: [
          {
            Merkmal: 'Version',
            Atomic: '1.46.0, veröffentlicht am 1. Dezember 2026',
          },
          {
            Merkmal: 'Letztes Update des Projekts',
            Atomic: '1. Dezember 2026',
          },
          {
            Merkmal: 'Art',
            Atomic: 'Desktop-App, eigener Server, iOS-Client',
          },
          {
            Merkmal: 'Betrieb',
            Atomic: 'Hybrid: Standard Cloud, lokal möglich',
          },
          {
            Merkmal: 'Lokale LLMs',
            Atomic: 'Ja, über Ollama',
          },
          {
            Merkmal: 'Semantische Suche',
            Atomic: 'Ja, laut README',
          },
          {
            Merkmal: 'Chat mit Notizen',
            Atomic: 'Ja, laut README',
          },
          {
            Merkmal: 'Lizenz',
            Atomic: 'MIT',
          },
        ],
      },
      whatIs: {
        id: 'what-is-atomic',
        title: 'Was Atomic ist',
        content: [
          '**Atomic speichert jede Notiz als „Atom“, das zerlegt, als Embedding erfasst, verschlagwortet und mit ähnlichen Notizen verknüpft wird.** Das Repository gehört Kenneth Bergquist (kenforthewin) und hat nichts mit Atomic Chat, Atomic Bot oder Atomic Agent zu tun. Der App Store nennt Foldspace Labs LLC als Anbieter des iOS-Clients.',
          'Das Projekt beschreibt unter anderem diese Funktionen:',
        ],
        items: [
          'Suche nach Bedeutung sowie ein Chat, der in Ihren Notizen nachschlägt.',
          'Aus Ihren Notizen erzeugte Wiki-Artikel mit Quellenverweisen.',
          'Eine Zeichenfläche, die verwandte Notizen nahe beieinander anordnet.',
          'Geplante Berichte, RSS-Feeds und ein Web-Clipper.',
          'Ein MCP-Server, über den Werkzeuge wie Claude oder Cursor Atome lesen und schreiben können.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Lokal vs. Cloud: Wo Ihre Notizen verarbeitet werden',
        content: [
          '**Die KI-Funktionen brauchen einen Anbieter, und dieser erhält den Text, den er verarbeiten soll.** Im geprüften Quellcode stehen sowohl der gespeicherte Standardwert als auch der Einrichtungsassistent auf OpenRouter. Der Anbieter wird für Embeddings, Verschlagwortung, Wiki-Artikel, Chat und tägliche Zusammenfassungen genutzt. Die automatische Verschlagwortung ist standardmäßig aktiv.',
          'Laut Datenschutzerklärung läuft selbst gehostetes Atomic vollständig auf Hardware unter Ihrer Kontrolle; im englischen Wortlaut heißt es „we never see your data“. Das betrifft, was der Entwickler erhält. Es bedeutet nicht, dass ein von Ihnen eingerichteter Cloud-KI-Anbieter nichts erhält. Dieselbe Erklärung sagt, dass kein Atomic-Client Analyse-, Absturzberichts-, Werbe- oder Tracking-Frameworks enthält. Eine Textsuche im Quellcode nach verbreiteten Analysewerkzeugen ergab keine Treffer; den Netzwerkverkehr haben wir nicht überwacht.',
          'Neben OpenRouter können Sie Ollama oder einen OpenAI-kompatiblen Endpunkt wählen. Laut Dokumentation kann Letzterer ein gehostetes Gateway oder ein lokaler Modellserver sein. Wohin Ihr Text geht, hängt also von der eingetragenen Adresse ab. Hinzugefügte Feeds und Webseiten werden weiterhin aus dem Internet geladen.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Atomic mit Ollama nutzen',
        content: [
          '**Für den Wechsel zu Ollama braucht es zwei Modelle und eine Anbietereinstellung.** Die Schritte fassen die Projektdokumentation zusammen; wir haben sie nicht ausgeführt.',
        ],
        numberedItems: [
          'Installieren Sie Ollama.',
          'Laden Sie ein Embedding-Modell, zum Beispiel mit `ollama pull nomic-embed-text`.',
          'Laden Sie ein Sprachmodell, zum Beispiel mit `ollama pull llama3.2`.',
          'Wählen Sie in Atomic im Einrichtungsassistenten oder in den Einstellungen Ollama aus.',
          'Prüfen Sie den Host, standardmäßig `http://127.0.0.1:11434`, und wählen Sie beide Modelle aus.',
        ],
        note: 'Wechseln Sie erst nach dem Anlegen von Notizen, müssen deren Embeddings laut Dokumentation eventuell neu erzeugt werden. Scheitern Verschlagwortung oder Wiki-Erstellung lokal, empfiehlt sie eine größere Kontextlänge oder ein stärkeres Modell. Einen Mindestbedarf an RAM oder VRAM haben wir nicht gefunden; er hängt von Ihren Modellen ab. Ollama kann auch auf einem anderen Rechner laufen, dann wird Ihr Text dorthin übertragen.',
      },
      openPoints: {
        id: 'open-points',
        title: 'Das sollten Sie vor dem Start prüfen',
        content: [
          '**Keiner dieser Punkte spricht grundsätzlich gegen Atomic, doch jeder verdient vorab einen Blick.**',
        ],
        items: [
          'Die Datenschutzerklärung beschreibt nicht, was ein selbst eingerichteter KI-Anbieter erhält oder speichert; lesen Sie dessen Bedingungen.',
          'Die README nennt macOS als Download-Plattform; vergleichen Sie das mit den Dateien des gewünschten Releases.',
          'Wir haben weder in der Datenschutzerklärung noch in den Nutzungsbedingungen einen Firmennamen gefunden; die Bedingungen wählen das Recht von Virginia (USA) und gelten für den gehosteten Dienst.',
          'Die Softwarelizenz ist von diesen Bedingungen getrennt.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und Atomic Cloud',
        content: [
          '**Die Desktop-App und ein eigener Server sind unter der MIT-Lizenz kostenlos.** Mit einem lokalen Modell fällt keine Gebühr pro Anfrage bei einem KI-Anbieter an; ein Cloud-Anbieter rechnet nach seinen eigenen Bedingungen ab.',
          'Atomic Cloud ist die gehostete Version des Entwicklers. Am 1. Dezember 2026 nannte die Seite einen Gratisplan (0 US$, 250 Atome, eine Wissensdatenbank, 100 MB, KI-Nutzung für 0,50 US$ pro Monat) und Pro für 12 US$ pro Monat (10 GB, KI-Nutzung für 10 US$ pro Monat, keine Atom-Begrenzung). Laut Datenschutzerklärung werden Cloud-Inhalte in den USA gespeichert und zur KI-Verarbeitung über OpenRouter gesendet, mit eigenem API-Schlüssel dagegen an den von Ihnen gewählten Anbieter. Die iOS-App war als kostenlos gelistet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Atomic im Vergleich zu Alternativen',
        content: [
          'Diese vier Verzeichniseinträge ordnen ebenfalls Notizen oder gespeicherte Inhalte.',
        ],
        columns: [
          'App',
          'Form',
          'Preis und Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: 'Atomic',
            Form: 'Desktop, Server, iOS-Client',
            'Preis und Lizenz': 'Gratis + Bezahl-Cloud, MIT',
            Hauptunterschied: 'Auto-Tags und Notizgraph',
          },
          {
            App: '[SiYuan](/de/power-local-llm/siyuan-review)',
            Form: 'Desktop- und Mobil-App',
            'Preis und Lizenz': 'Gratis + Bezahl-Sync, AGPL-3.0',
            Hauptunterschied: 'Blockbasierter Editor',
          },
          {
            App: '[Blinko](/de/power-local-llm/blinko-review)',
            Form: 'Web, Desktop, Android',
            'Preis und Lizenz': 'Gratis + Bezahl-Cloud, GPL-3.0',
            Hauptunterschied: 'Kurznotizen, selbst gehostet',
          },
          {
            App: '[Khoj](/de/power-local-llm/khoj-ai-second-brain-review)',
            Form: 'Desktop und Web',
            'Preis und Lizenz': 'Gratis, AGPL 3.0',
            Hauptunterschied: 'KI-Assistent für Dateien',
          },
          {
            App: '[Karakeep](/de/power-local-llm/karakeep-review)',
            Form: 'Web, Mobil, Erweiterungen',
            'Preis und Lizenz': 'Gratis, AGPL-3.0',
            Hauptunterschied: 'Vor allem Lesezeichen',
          },
        ],
        note: 'Die Angaben zu den anderen Werkzeugen stammen aus unseren Verzeichniseinträgen und deren Recherche und können sich ändern; prüfen Sie das jeweilige Projekt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Atomic dasselbe wie Atomic Chat?',
            a: 'Nein. Atomic Chat ist eine eigenständige Chat-App von AtomicBot-ai; hier geht es um die notizbasierte Wissensdatenbank von atomicapp.ai.',
          },
          {
            q: 'Können Claude oder Cursor meine Atomic-Notizen lesen?',
            a: 'Ja, über MCP, und die Werkzeuge können Atome auch anlegen und bearbeiten. Ein verbundener Cloud-Assistent kann Gelesenes erhalten, selbst wenn Atomic ein lokales Modell nutzt.',
          },
          {
            q: 'Funktioniert die Browser-Erweiterung allein?',
            a: 'Nein. Laut README tragen Sie die Adresse Ihres Atomic-Servers und ein API-Token ein; Erfassungen bei nicht erreichbarem Server werden vorgemerkt.',
          },
          {
            q: 'Reichen kleine lokale Modelle zum Verschlagworten?',
            a: 'Das Änderungsprotokoll zu Version 1.45.0 nennt zuverlässigere strukturierte Ausgaben bei kleineren Modellen wie llama3.2. Wir haben das nicht gemessen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Atomic ist einen Blick wert, wenn Sie eine quelloffene Wissensdatenbank suchen, die Notizen für Sie verschlagwortet und verbindet und mit Ihrem eigenen Modellserver laufen kann.',
          'Betrachten Sie die Ersteinrichtung nicht als lokal: Wechseln Sie den Anbieter, bevor Sie Privates importieren, und prüfen Sie, was Ihre MCP-Clients lesen dürfen. Suchen Sie vor allem einen Notizeditor, vergleichen Sie zuerst die Alternativen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Atomic](https://atomicapp.ai/) — Produktbeschreibung.',
          '[Atomic on GitHub](https://github.com/kenforthewin/atomic) — README, MIT-Lizenz, Aktivität.',
          '[Release v1.46.0](https://github.com/kenforthewin/atomic/releases/tag/v1.46.0) — Version, Datum, Dateien.',
          '[Release v1.45.0](https://github.com/kenforthewin/atomic/releases/tag/v1.45.0) — Mac-Datei im vorherigen Release.',
          '[Release workflow](https://github.com/kenforthewin/atomic/actions/workflows/release.yml) — Ergebnis des macOS-Builds.',
          '[settings.rs](https://github.com/kenforthewin/atomic/blob/main/crates/atomic-core/src/settings.rs) — gespeicherter Standardanbieter.',
          '[AI Providers](https://atomicapp.ai/getting-started/ai-providers/) — Anbieter, Standardwerte, Ollama-Schritte.',
          '[Privacy policy](https://atomicapp.ai/privacy) — Datenverarbeitung und Tracking-Aussage.',
          '[Terms](https://atomicapp.ai/terms) — anwendbares Recht, Geltungsbereich.',
          '[Atomic Cloud](https://atomicapp.ai/cloud/) — Hosting-Pläne.',
          '[Atomic KB (App Store)](https://apps.apple.com/us/app/atomic-kb/id6759266634) — iOS-Preis, Voraussetzung, Anbieter.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[SiYuan Review](/de/power-local-llm/siyuan-review) — eine blockbasierte Notiz-App mit KI-Funktionen.',
          '[Blinko Review](/de/power-local-llm/blinko-review) — eine selbst hostbare Notiz-App.',
          '[Khoj Review](/de/power-local-llm/khoj-ai-second-brain-review) — ein KI-Assistent für eigene Dokumente.',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-01',
    dateModified: '2026-12-01',
    next_refresh_due: '2027-06-01',
    theme: 'Overview & Reference',
    heroImage: '/images/atomic-review-hero-es.webp',
    title: 'Reseña de Atomic: base de conocimiento que se organiza sola, con opción de IA local',
    seoTitle: 'Reseña de Atomic: base de notas con opción de IA local',
    intro: 'Atomic guarda notas en Markdown y usa IA para etiquetarlas, enlazarlas y buscarlas. Esta reseña muestra qué debes cambiar para que esa IA funcione en local, cómo conseguir la app en cada plataforma y qué conviene revisar antes.',
    metaDescription: 'Reseña de Atomic: base de conocimiento abierta para notas Markdown con búsqueda y chat de IA. IA en la nube por defecto, local con Ollama. Sin pruebas.',
    twitterDescription: 'Reseña de Atomic: base de conocimiento con IA de código abierto. El proveedor por defecto está en la nube; Ollama es la opción local. Qué revisar.',
    audience: 'Quienes quieren buscar y chatear con IA sobre sus notas y les importa dónde se procesa el texto.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Atomic review',
    targetKeywords: [
      'atomic reseña',
      'atomic base de conocimiento',
      'atomicapp',
      'atomic ollama',
      'base de conocimiento ia local',
      'notas con ia autoalojadas',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Atomic es una base de conocimiento de código abierto que organiza notas Markdown con IA, y la clasificamos como híbrida: tu propia instalación guarda las notas, pero el proveedor de IA seleccionado al principio es el servicio en la nube OpenRouter.** Esta reseña se refiere a la versión 1.46.0 y se basa en páginas públicas y archivos de código, no en pruebas prácticas.',
    quickAnswerTop: {
      es: {
        question: '¿Es Atomic una app de IA local?',
        answer: 'Puede serlo, si cambias el proveedor de IA predeterminado por uno que funcione en un equipo que controles.',
        bullets: [
          'Elige el proveedor en el asistente antes de añadir notas privadas.',
          'En Mac, comprueba qué versión incluye de verdad un archivo para Mac.',
          'La app de iPhone es solo un cliente: se conecta a un servidor Atomic.',
        ],
        updatedDate: '2026-12-01',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Cómo conseguir Atomic',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es Atomic',
        anchor: 'what-is-atomic',
      },
      {
        label: 'Local o nube',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Configurar Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'Puntos abiertos',
        anchor: 'open-points',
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
            text: 'Atomic es una app de notas en la que la IA ordena y conecta lo que guardas y responde preguntas sobre ello.',
          },
          {
            type: 'plain-terms',
            text: 'Tú decides si lee tus notas un servicio de IA en internet o una IA en tu propio equipo.',
          },
        ],
        items: [
          'Por defecto: las peticiones de IA están configuradas para ir a OpenRouter.',
          'Vía local: Ollama es un proveedor documentado.',
          'Privacidad: según el desarrollador, ningún cliente incluye analítica, informes de fallos ni rastreo.',
          'Código: licencia MIT, público en GitHub.',
          'Coste: usarlo por tu cuenta es gratis; el alojamiento del desarrollador es opcional.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguir Atomic',
        content: [
          '**En Windows y Linux puedes descargar instaladores de la versión 1.46.0; cuando lo comprobamos, esa versión no tenía archivo para Mac.**',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            Elemento: 'Instaladores de escritorio',
            Enlace: '[GitHub Releases](https://github.com/kenforthewin/atomic/releases)',
          },
          {
            Elemento: 'Cliente para iPhone y iPad',
            Enlace: '[App Store](https://apps.apple.com/us/app/atomic-kb/id6759266634)',
          },
          {
            Elemento: 'Capturador web',
            Enlace: '[Chrome Web Store](https://chromewebstore.google.com/detail/bknijbafnefbaklndpglcmlhaglikccf)',
          },
          {
            Elemento: 'Código fuente',
            Enlace: '[GitHub](https://github.com/kenforthewin/atomic)',
          },
          {
            Elemento: 'Sitio web',
            Enlace: '[atomicapp.ai](https://atomicapp.ai)',
          },
          {
            Elemento: 'Política de privacidad',
            Enlace: '[Política de privacidad de Atomic](https://atomicapp.ai/privacy)',
          },
        ],
        note: 'La versión 1.46.0 incluye archivos .exe y .msi para Windows y .AppImage, .deb y .rpm para Linux. La compilación para macOS falló en las dos ejecuciones de publicación que vimos. La versión 1.45.0 incluye un .dmg universal. Esto puede cambiar, así que revisa la página de versiones. La ficha de App Store dice que la app de iOS requiere un servidor Atomic autoalojado, mientras que la página de Atomic Cloud dice que también funciona con el servicio alojado. El README también documenta Docker Compose y Fly.io para montar un servidor.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Característica',
          'Atomic',
        ],
        rows: [
          {
            Característica: 'Versión',
            Atomic: '1.46.0, publicada el 1 de diciembre de 2026',
          },
          {
            Característica: 'Última actualización del proyecto',
            Atomic: '1 de diciembre de 2026',
          },
          {
            Característica: 'Tipo',
            Atomic: 'App de escritorio, servidor propio, cliente iOS',
          },
          {
            Característica: 'Ejecución',
            Atomic: 'Híbrida: nube por defecto, local opcional',
          },
          {
            Característica: 'LLM locales',
            Atomic: 'Sí, con Ollama',
          },
          {
            Característica: 'Búsqueda semántica',
            Atomic: 'Sí, según el README',
          },
          {
            Característica: 'Chat con las notas',
            Atomic: 'Sí, según el README',
          },
          {
            Característica: 'Licencia',
            Atomic: 'MIT',
          },
        ],
      },
      whatIs: {
        id: 'what-is-atomic',
        title: 'Qué es Atomic',
        content: [
          '**Atomic guarda cada nota como un «átomo», que divide, convierte en embeddings, etiqueta y enlaza con notas parecidas.** El repositorio es de Kenneth Bergquist (kenforthewin) y no tiene relación con Atomic Chat, Atomic Bot ni Atomic Agent. La App Store indica Foldspace Labs LLC como vendedor del cliente de iOS.',
          'Entre las funciones que describe el proyecto están:',
        ],
        items: [
          'Búsqueda por significado y un chat que consulta tus notas.',
          'Artículos tipo wiki escritos a partir de tus notas, con citas.',
          'Un lienzo que coloca cerca las notas relacionadas.',
          'Informes programados, fuentes RSS y un capturador web.',
          'Un servidor MCP para que herramientas como Claude o Cursor lean y escriban átomos.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Local o nube: dónde se procesan tus notas',
        content: [
          '**Las funciones de IA necesitan un proveedor, y ese proveedor recibe el texto que se le pide procesar.** En el código que revisamos, tanto el valor predeterminado guardado como el asistente inicial parten de OpenRouter. El proveedor se usa para embeddings, etiquetado, artículos wiki, chat y resúmenes diarios. El etiquetado automático viene activado.',
          'La política de privacidad afirma que Atomic autoalojado funciona por completo en equipos que tú controlas; en el original en inglés, «we never see your data». Eso se refiere a lo que recibe el desarrollador. No significa que un proveedor de IA en la nube configurado por ti no reciba nada. La misma política dice que ningún cliente de Atomic contiene herramientas de analítica, informes de fallos, publicidad ni rastreo. Una búsqueda de texto en el código de herramientas de analítica habituales no encontró ninguna; no monitorizamos el tráfico de red.',
          'Además de OpenRouter, puedes elegir Ollama o un endpoint compatible con OpenAI. Según la documentación, este último puede ser una pasarela alojada o un servidor de modelos local, así que el destino de tu texto depende de la dirección que introduzcas. Las fuentes RSS y las páginas web que añadas se siguen descargando de internet.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Usar Atomic con Ollama',
        content: [
          '**Pasar a Ollama requiere dos modelos y un ajuste de proveedor.** Estos pasos resumen la documentación del proyecto; no los hemos ejecutado.',
        ],
        numberedItems: [
          'Instala Ollama.',
          'Descarga un modelo de embeddings, por ejemplo con `ollama pull nomic-embed-text`.',
          'Descarga un modelo de lenguaje, por ejemplo con `ollama pull llama3.2`.',
          'En Atomic, selecciona Ollama en el asistente o en los ajustes.',
          'Revisa el host, por defecto `http://127.0.0.1:11434`, y selecciona ambos modelos.',
        ],
        note: 'Si cambias después de añadir notas, la documentación indica que puede ser necesario volver a generar sus embeddings. Si el etiquetado o la wiki fallan en local, sugiere más longitud de contexto o un modelo más capaz. No encontramos un mínimo de RAM o VRAM; depende de tus modelos. Ollama también puede funcionar en otra máquina, y entonces tu texto viaja hasta ella.',
      },
      openPoints: {
        id: 'open-points',
        title: 'Qué revisar antes de empezar',
        content: [
          '**Ninguno de estos puntos descarta Atomic, pero conviene mirarlos antes de depender de la app.**',
        ],
        items: [
          'La política de privacidad no describe qué recibe o conserva un proveedor de IA que configures tú; lee sus condiciones.',
          'El README incluye macOS como plataforma de descarga; compáralo con los archivos de la versión que quieras.',
          'No encontramos el nombre de ninguna empresa en la política de privacidad ni en los términos; estos eligen la ley de Virginia (EE. UU.) y se aplican al servicio alojado.',
          'La licencia del software es independiente de esos términos.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y Atomic Cloud',
        content: [
          '**La app de escritorio y tu propio servidor son gratuitos con licencia MIT.** Con un modelo local no pagas a un proveedor de IA por cada petición; un proveedor en la nube cobra según sus condiciones.',
          'Atomic Cloud es la versión alojada por el desarrollador. El 1 de diciembre de 2026 su página mostraba un plan gratuito (0 US$, 250 átomos, una base de conocimiento, 100 MB, 0,50 US$ de uso de IA al mes) y Pro por 12 US$ al mes (10 GB, 10 US$ de uso de IA al mes, sin límite de átomos). La política de privacidad dice que el contenido en la nube se almacena en Estados Unidos y se envía a través de OpenRouter para procesarlo con IA, o a tu proveedor elegido si usas tu propia clave de API. La app de iOS figuraba como gratuita.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Atomic frente a las alternativas',
        content: [
          'Estas cuatro entradas del directorio también organizan notas o contenido guardado.',
        ],
        columns: [
          'App',
          'Formato',
          'Precio y licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: 'Atomic',
            Formato: 'Escritorio, servidor, cliente iOS',
            'Precio y licencia': 'Gratis + nube de pago, MIT',
            'Diferencia principal': 'Etiquetas automáticas y grafo',
          },
          {
            App: '[SiYuan](/es/power-local-llm/siyuan-review)',
            Formato: 'App de escritorio y móvil',
            'Precio y licencia': 'Gratis + sync de pago, AGPL-3.0',
            'Diferencia principal': 'Editor por bloques',
          },
          {
            App: '[Blinko](/es/power-local-llm/blinko-review)',
            Formato: 'Web, escritorio, Android',
            'Precio y licencia': 'Gratis + nube de pago, GPL-3.0',
            'Diferencia principal': 'Notas rápidas autoalojadas',
          },
          {
            App: '[Khoj](/es/power-local-llm/khoj-ai-second-brain-review)',
            Formato: 'Escritorio y web',
            'Precio y licencia': 'Gratis, AGPL 3.0',
            'Diferencia principal': 'Asistente de IA para archivos',
          },
          {
            App: '[Karakeep](/es/power-local-llm/karakeep-review)',
            Formato: 'Web, móvil, extensiones',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Diferencia principal': 'Centrado en marcadores',
          },
        ],
        note: 'Los datos de las otras herramientas proceden de nuestras fichas del directorio y su investigación y pueden cambiar; consulta cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Atomic es lo mismo que Atomic Chat?',
            a: 'No. Atomic Chat es otra app de chat, de AtomicBot-ai; esta reseña trata la base de conocimiento de atomicapp.ai.',
          },
          {
            q: '¿Pueden Claude o Cursor leer mis notas de Atomic?',
            a: 'Sí, mediante MCP, y las herramientas también pueden crear y editar átomos. Un asistente en la nube conectado puede recibir lo que lee, aunque Atomic use un modelo local.',
          },
          {
            q: '¿La extensión del navegador funciona sola?',
            a: 'No. Según el README, debes indicar la dirección de tu servidor Atomic y un token de API; lo capturado sin conexión con el servidor queda en cola.',
          },
          {
            q: '¿Sirven los modelos locales pequeños para etiquetar?',
            a: 'El registro de cambios de la versión 1.45.0 indica salidas estructuradas más fiables en modelos pequeños como llama3.2. No lo hemos medido.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Atomic merece un vistazo si buscas una base de conocimiento de código abierto que etiquete y conecte tus notas y pueda usar tu propio servidor de modelos.',
          'No consideres local la configuración inicial: cambia de proveedor antes de importar nada privado y revisa qué pueden leer tus clientes MCP. Si sobre todo quieres un editor de notas, compara antes las alternativas.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Atomic](https://atomicapp.ai/) — descripción del producto.',
          '[Atomic on GitHub](https://github.com/kenforthewin/atomic) — README, licencia MIT, actividad.',
          '[Release v1.46.0](https://github.com/kenforthewin/atomic/releases/tag/v1.46.0) — versión, fecha, archivos.',
          '[Release v1.45.0](https://github.com/kenforthewin/atomic/releases/tag/v1.45.0) — archivo para Mac en la versión anterior.',
          '[Release workflow](https://github.com/kenforthewin/atomic/actions/workflows/release.yml) — resultado de la compilación para macOS.',
          '[settings.rs](https://github.com/kenforthewin/atomic/blob/main/crates/atomic-core/src/settings.rs) — proveedor predeterminado guardado.',
          '[AI Providers](https://atomicapp.ai/getting-started/ai-providers/) — proveedores, valores y pasos de Ollama.',
          '[Privacy policy](https://atomicapp.ai/privacy) — tratamiento de datos y rastreo.',
          '[Terms](https://atomicapp.ai/terms) — ley aplicable y alcance.',
          '[Atomic Cloud](https://atomicapp.ai/cloud/) — planes alojados.',
          '[Atomic KB (App Store)](https://apps.apple.com/us/app/atomic-kb/id6759266634) — precio, requisito y vendedor en iOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de SiYuan](/es/power-local-llm/siyuan-review) — una app de notas por bloques con funciones de IA.',
          '[Reseña de Blinko](/es/power-local-llm/blinko-review) — una app de notas autoalojable.',
          '[Reseña de Khoj](/es/power-local-llm/khoj-ai-second-brain-review) — un asistente de IA para tus documentos.',
          '[Directorio de apps de IA local](/es/directory) — más herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-01',
    dateModified: '2026-12-01',
    next_refresh_due: '2027-06-01',
    theme: 'Overview & Reference',
    heroImage: '/images/atomic-review-hero-fr.webp',
    title: 'Avis Atomic : une base de connaissances auto-organisée avec option d’IA locale',
    seoTitle: 'Avis Atomic : base de connaissances et IA locale en option',
    intro: 'Atomic conserve des notes Markdown et utilise l’IA pour les étiqueter, les relier et les chercher. Cet avis montre quoi changer pour que cette IA tourne en local, comment obtenir l’application et quoi vérifier d’abord.',
    metaDescription: 'Avis Atomic : base de connaissances open source pour notes Markdown, recherche et chat IA. IA cloud par défaut, locale avec Ollama. Non testé par nous.',
    twitterDescription: 'Avis Atomic : une base de connaissances IA open source. Le fournisseur par défaut est dans le cloud ; Ollama est l’option locale. Points à vérifier.',
    audience: 'Les personnes qui veulent interroger leurs notes avec l’IA et savoir où leur texte est traité.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Atomic review',
    targetKeywords: [
      'avis atomic',
      'atomic base de connaissances',
      'atomicapp',
      'atomic ollama',
      'base de connaissances ia locale',
      'notes ia auto-hébergées',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Atomic est une base de connaissances open source qui organise des notes Markdown avec l’IA. Nous la classons comme hybride : votre installation conserve les notes, mais le fournisseur d’IA sélectionné au départ est le service cloud OpenRouter.** Cet avis porte sur la version 1.46.0 et repose sur des pages publiques et le code source, pas sur un test pratique.',
    quickAnswerTop: {
      fr: {
        question: 'Atomic est-il une application d’IA locale ?',
        answer: 'Il peut l’être, si vous remplacez le fournisseur par défaut par un fournisseur exécuté sur du matériel que vous contrôlez.',
        bullets: [
          'Choisissez le fournisseur dans l’assistant avant d’ajouter des notes privées.',
          'Sur Mac, vérifiez quelle version contient réellement un fichier Mac.',
          'L’application iPhone n’est qu’un client relié à un serveur Atomic.',
        ],
        updatedDate: '2026-12-01',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Obtenir Atomic',
        anchor: 'get-it',
      },
      {
        label: 'En bref',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qu’est-ce qu’Atomic',
        anchor: 'what-is-atomic',
      },
      {
        label: 'Local ou cloud',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Configurer Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'Points ouverts',
        anchor: 'open-points',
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
            text: 'Atomic est une application de notes où l’IA classe, relie vos contenus et répond à vos questions.',
          },
          {
            type: 'plain-terms',
            text: 'Vous décidez si vos notes sont lues par un service d’IA en ligne ou par une IA sur votre ordinateur.',
          },
        ],
        items: [
          'Par défaut : les requêtes d’IA sont réglées sur OpenRouter.',
          'Voie locale : Ollama est un fournisseur documenté.',
          'Confidentialité : selon l’éditeur, aucun client ne contient d’analytique, de rapports de plantage ni de pistage.',
          'Code : licence MIT, public sur GitHub.',
          'Coût : l’exécuter vous-même est gratuit ; l’hébergement par l’éditeur est facultatif.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Atomic',
        content: [
          '**Des installateurs de la version 1.46.0 existent pour Windows et Linux ; lors de notre vérification, cette version ne contenait aucun fichier Mac.**',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Installateurs de bureau',
            Lien: '[GitHub Releases](https://github.com/kenforthewin/atomic/releases)',
          },
          {
            'Élément': 'Client iPhone et iPad',
            Lien: '[App Store](https://apps.apple.com/us/app/atomic-kb/id6759266634)',
          },
          {
            'Élément': 'Capture web',
            Lien: '[Chrome Web Store](https://chromewebstore.google.com/detail/bknijbafnefbaklndpglcmlhaglikccf)',
          },
          {
            'Élément': 'Code source',
            Lien: '[GitHub](https://github.com/kenforthewin/atomic)',
          },
          {
            'Élément': 'Site web',
            Lien: '[atomicapp.ai](https://atomicapp.ai)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Lien: '[Politique de confidentialité d’Atomic](https://atomicapp.ai/privacy)',
          },
        ],
        note: 'La version 1.46.0 propose des fichiers .exe et .msi pour Windows, ainsi que .AppImage, .deb et .rpm pour Linux. La compilation macOS a échoué dans les deux exécutions de publication consultées. La version 1.45.0 inclut un .dmg universel. La situation peut évoluer : vérifiez la page des versions. La fiche App Store indique que l’application iOS exige un serveur Atomic auto-hébergé, tandis que la page Atomic Cloud indique qu’elle fonctionne aussi avec le service hébergé. Le README documente aussi Docker Compose et Fly.io pour un serveur.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En bref',
        columns: [
          'Critère',
          'Atomic',
        ],
        rows: [
          {
            Critère: 'Version',
            Atomic: '1.46.0, publiée le 1er décembre 2026',
          },
          {
            Critère: 'Dernière mise à jour du projet',
            Atomic: '1er décembre 2026',
          },
          {
            Critère: 'Type',
            Atomic: 'Application de bureau, serveur, client iOS',
          },
          {
            Critère: 'Exécution',
            Atomic: 'Hybride : cloud par défaut, local possible',
          },
          {
            Critère: 'LLM locaux',
            Atomic: 'Oui, via Ollama',
          },
          {
            Critère: 'Recherche sémantique',
            Atomic: 'Oui, selon le README',
          },
          {
            Critère: 'Chat avec les notes',
            Atomic: 'Oui, selon le README',
          },
          {
            Critère: 'Licence',
            Atomic: 'MIT',
          },
        ],
      },
      whatIs: {
        id: 'what-is-atomic',
        title: 'Qu’est-ce qu’Atomic',
        content: [
          '**Atomic enregistre chaque note comme un « atome », découpé, vectorisé, étiqueté et relié aux notes proches.** Le dépôt appartient à Kenneth Bergquist (kenforthewin) et n’a aucun lien avec Atomic Chat, Atomic Bot ou Atomic Agent. L’App Store désigne Foldspace Labs LLC comme vendeur du client iOS.',
          'Le projet décrit notamment ces fonctions :',
        ],
        items: [
          'Une recherche par le sens et un chat qui consulte vos notes.',
          'Des articles wiki rédigés à partir de vos notes, avec citations.',
          'Un canevas qui rapproche les notes liées.',
          'Des rapports planifiés, des flux RSS et un outil de capture web.',
          'Un serveur MCP permettant à des outils comme Claude ou Cursor de lire et d’écrire des atomes.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Local ou cloud : où vos notes sont traitées',
        content: [
          '**Les fonctions d’IA exigent un fournisseur, qui reçoit le texte qu’il doit traiter.** Dans le code consulté, la valeur par défaut enregistrée et l’assistant de configuration démarrent sur OpenRouter. Le fournisseur sert aux embeddings, à l’étiquetage, aux articles wiki, au chat et aux synthèses quotidiennes. L’étiquetage automatique est activé par défaut.',
          'La politique de confidentialité affirme qu’Atomic auto-hébergé fonctionne entièrement sur du matériel que vous contrôlez ; en anglais : « we never see your data ». Cela concerne ce que reçoit l’éditeur. Cela ne signifie pas qu’un fournisseur d’IA cloud configuré par vos soins ne reçoit rien. La même politique indique qu’aucun client Atomic ne contient d’outils d’analytique, de rapports de plantage, de publicité ou de pistage. Une recherche textuelle d’outils d’analytique courants dans le code n’en a trouvé aucun ; nous n’avons pas surveillé le trafic réseau.',
          'Outre OpenRouter, vous pouvez choisir Ollama ou un point d’accès compatible OpenAI. Selon la documentation, ce dernier peut être une passerelle hébergée ou un serveur de modèles local : la destination de votre texte dépend donc de l’adresse saisie. Les flux et pages web ajoutés restent téléchargés depuis internet.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Utiliser Atomic avec Ollama',
        content: [
          '**Passer à Ollama demande deux modèles et un réglage de fournisseur.** Ces étapes résument la documentation du projet ; nous ne les avons pas exécutées.',
        ],
        numberedItems: [
          'Installez Ollama.',
          'Téléchargez un modèle d’embeddings, par exemple avec `ollama pull nomic-embed-text`.',
          'Téléchargez un modèle de langage, par exemple avec `ollama pull llama3.2`.',
          'Dans Atomic, choisissez Ollama dans l’assistant ou les réglages.',
          'Vérifiez l’hôte, par défaut `http://127.0.0.1:11434`, et sélectionnez les deux modèles.',
        ],
        note: 'Si vous changez après avoir ajouté des notes, la documentation indique qu’il peut falloir recalculer leurs embeddings. Si l’étiquetage ou le wiki échoue en local, elle conseille un contexte plus long ou un modèle plus performant. Nous n’avons trouvé aucun minimum de RAM ou de VRAM ; tout dépend de vos modèles. Ollama peut aussi tourner sur une autre machine, vers laquelle votre texte est alors envoyé.',
      },
      openPoints: {
        id: 'open-points',
        title: 'À vérifier avant de commencer',
        content: [
          '**Aucun de ces points n’écarte Atomic, mais chacun mérite examen avant de compter dessus.**',
        ],
        items: [
          'La politique de confidentialité ne décrit pas ce qu’un fournisseur d’IA configuré par vous reçoit ou conserve ; lisez ses conditions.',
          'Le README cite macOS parmi les plateformes de téléchargement ; comparez avec les fichiers de la version voulue.',
          'Nous n’avons trouvé aucun nom de société dans la politique de confidentialité ni dans les conditions ; celles-ci retiennent le droit de Virginie (États-Unis) et visent le service hébergé.',
          'La licence du logiciel est distincte de ces conditions.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et Atomic Cloud',
        content: [
          '**L’application de bureau et votre propre serveur sont gratuits sous licence MIT.** Avec un modèle local, aucun fournisseur d’IA ne facture chaque requête ; un fournisseur cloud facture selon ses conditions.',
          'Atomic Cloud est la version hébergée par l’éditeur. Le 1er décembre 2026, sa page affichait une offre gratuite (0 US$, 250 atomes, une base, 100 Mo, 0,50 US$ d’usage IA par mois) et Pro à 12 US$ par mois (10 Go, 10 US$ d’usage IA par mois, sans limite d’atomes). Selon la politique de confidentialité, le contenu cloud est stocké aux États-Unis et transmis via OpenRouter pour le traitement par IA, ou envoyé au fournisseur choisi si vous utilisez votre propre clé d’API. L’application iOS était affichée comme gratuite.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Atomic face aux alternatives',
        content: [
          'Ces quatre entrées de l’annuaire organisent elles aussi des notes ou des contenus enregistrés.',
        ],
        columns: [
          'Application',
          'Format',
          'Prix et licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: 'Atomic',
            Format: 'Bureau, serveur, client iOS',
            'Prix et licence': 'Gratuit + cloud payant, MIT',
            'Différence principale': 'Étiquetage auto et graphe',
          },
          {
            Application: '[SiYuan](/fr/power-local-llm/siyuan-review)',
            Format: 'Application bureau et mobile',
            'Prix et licence': 'Gratuit + synchro payante, AGPL-3.0',
            'Différence principale': 'Éditeur par blocs',
          },
          {
            Application: '[Blinko](/fr/power-local-llm/blinko-review)',
            Format: 'Web, bureau, Android',
            'Prix et licence': 'Gratuit + cloud payant, GPL-3.0',
            'Différence principale': 'Notes rapides auto-hébergées',
          },
          {
            Application: '[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review)',
            Format: 'Bureau et web',
            'Prix et licence': 'Gratuit, AGPL 3.0',
            'Différence principale': 'Assistant IA sur vos fichiers',
          },
          {
            Application: '[Karakeep](/fr/power-local-llm/karakeep-review)',
            Format: 'Web, mobile, extensions',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Différence principale': 'Avant tout les marque-pages',
          },
        ],
        note: 'Les informations sur les autres outils viennent de nos fiches d’annuaire et de leurs recherches et peuvent changer ; vérifiez chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Atomic et Atomic Chat sont-ils identiques ?',
            a: 'Non. Atomic Chat est une application de discussion distincte d’AtomicBot-ai ; cet avis porte sur la base de notes d’atomicapp.ai.',
          },
          {
            q: 'Claude ou Cursor peuvent-ils lire mes notes Atomic ?',
            a: 'Oui, via MCP, et ces outils peuvent aussi créer et modifier des atomes. Un assistant cloud connecté peut recevoir ce qu’il lit, même si Atomic utilise un modèle local.',
          },
          {
            q: 'L’extension de navigateur fonctionne-t-elle seule ?',
            a: 'Non. Selon le README, vous indiquez l’adresse de votre serveur Atomic et un jeton d’API ; les captures faites sans serveur disponible sont mises en attente.',
          },
          {
            q: 'De petits modèles locaux suffisent-ils pour étiqueter ?',
            a: 'Le journal de la version 1.45.0 signale des sorties structurées plus fiables avec de petits modèles comme llama3.2. Nous ne l’avons pas mesuré.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Atomic mérite un coup d’œil si vous cherchez une base de connaissances open source qui étiquette et relie vos notes et peut utiliser votre propre serveur de modèles.',
          'Ne considérez pas la configuration initiale comme locale : changez de fournisseur avant d’importer du contenu privé et vérifiez ce que vos clients MCP peuvent lire. Si vous voulez surtout un éditeur de notes, comparez d’abord les alternatives.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Atomic](https://atomicapp.ai/) — présentation du produit.',
          '[Atomic on GitHub](https://github.com/kenforthewin/atomic) — README, licence MIT, activité.',
          '[Release v1.46.0](https://github.com/kenforthewin/atomic/releases/tag/v1.46.0) — version, date, fichiers.',
          '[Release v1.45.0](https://github.com/kenforthewin/atomic/releases/tag/v1.45.0) — fichier Mac de la version précédente.',
          '[Release workflow](https://github.com/kenforthewin/atomic/actions/workflows/release.yml) — résultat de la compilation macOS.',
          '[settings.rs](https://github.com/kenforthewin/atomic/blob/main/crates/atomic-core/src/settings.rs) — fournisseur par défaut enregistré.',
          '[AI Providers](https://atomicapp.ai/getting-started/ai-providers/) — fournisseurs, réglages, étapes Ollama.',
          '[Privacy policy](https://atomicapp.ai/privacy) — traitement des données et pistage.',
          '[Terms](https://atomicapp.ai/terms) — droit applicable et portée.',
          '[Atomic Cloud](https://atomicapp.ai/cloud/) — offres hébergées.',
          '[Atomic KB (App Store)](https://apps.apple.com/us/app/atomic-kb/id6759266634) — prix, prérequis et vendeur iOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis SiYuan](/fr/power-local-llm/siyuan-review) — une application de notes par blocs avec IA.',
          '[Avis Blinko](/fr/power-local-llm/blinko-review) — une application de notes auto-hébergeable.',
          '[Avis Khoj](/fr/power-local-llm/khoj-ai-second-brain-review) — un assistant IA pour vos documents.',
          '[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-01',
    dateModified: '2026-12-01',
    next_refresh_due: '2027-06-01',
    theme: 'Overview & Reference',
    heroImage: '/images/atomic-review-hero-ja.webp',
    title: 'Atomicレビュー：ローカルAIも選べる自己整理型ナレッジベース',
    seoTitle: 'Atomicレビュー：ローカルAIも選べるナレッジベース',
    intro: 'AtomicはMarkdownノートを保存し、AIでタグ付け、関連付け、検索を行います。このレビューでは、そのAIをローカルで動かすための変更点、各プラットフォームでの入手方法、事前の確認事項を説明します。',
    metaDescription: 'Atomicレビュー：MarkdownノートをAIで検索・対話できるオープンソースのナレッジベース。初期設定はクラウドAIで、Ollamaならローカル利用可。実機テストはしていません。',
    twitterDescription: 'Atomicレビュー：オープンソースのAIナレッジベース。初期設定のAIはクラウドで、ローカルの選択肢はOllamaです。',
    audience: 'ノートをAIで検索・対話したく、テキストがどこで処理されるかを重視する方。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Atomic review',
    targetKeywords: [
      'atomic レビュー',
      'atomic ナレッジベース',
      'atomicapp',
      'atomic ollama',
      'ローカルai ナレッジベース',
      'セルフホスト aiノート',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**AtomicはMarkdownノートをAIで整理するオープンソースのナレッジベースです。当サイトでは「ハイブリッド」に分類します。ノートはご自身のインストール環境に保存されますが、最初に選択されているAIプロバイダーはクラウドサービスのOpenRouterです。**対象はバージョン1.46.0で、実際の操作テストではなく公開ページとソースコードに基づきます。',
    quickAnswerTop: {
      ja: {
        question: 'AtomicはローカルAIアプリですか？',
        answer: '初期のAIプロバイダーを、自分が管理するハードウェアで動くものに替えれば、ローカルで使えます。',
        bullets: [
          '個人的なノートを追加する前に、セットアップでプロバイダーを選びます。',
          'Macでは、Mac用ファイルがあるリリースを確認します。',
          'iPhoneアプリはクライアントで、Atomicサーバーに接続して使います。',
        ],
        updatedDate: '2026-12-01',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Atomicの入手',
        anchor: 'get-it',
      },
      {
        label: '概要一覧',
        anchor: 'at-a-glance',
      },
      {
        label: 'Atomicとは',
        anchor: 'what-is-atomic',
      },
      {
        label: 'ローカルとクラウド',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Ollamaの設定',
        anchor: 'ollama-setup',
      },
      {
        label: '確認事項',
        anchor: 'open-points',
      },
      {
        label: '料金',
        anchor: 'pricing',
      },
      {
        label: '代替アプリ',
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
            text: 'Atomicは、保存した内容をAIが整理して結び付け、質問にも答えるノートアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'ノートを読むのがネット上のAIか、自分のパソコン上のAIかは、あなたが決めます。',
          },
        ],
        items: [
          '初期設定：AIへのリクエスト先はOpenRouterです。',
          'ローカル利用：Ollamaが公式に案内されています。',
          'プライバシー：開発者によると、どのクライアントにも解析、クラッシュ報告、追跡の仕組みはありません。',
          'コード：MITライセンスでGitHubに公開。',
          '費用：自分で運用する場合は無料で、開発者のホスティングは任意です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Atomicの入手',
        content: [
          '**バージョン1.46.0はWindows版とLinux版のインストーラーがあります。確認時点で、このリリースにMac用ファイルはありませんでした。**',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': 'デスクトップ版インストーラー',
            'リンク': '[GitHub Releases](https://github.com/kenforthewin/atomic/releases)',
          },
          {
            '項目': 'iPhone・iPad用クライアント',
            'リンク': '[App Store](https://apps.apple.com/us/app/atomic-kb/id6759266634)',
          },
          {
            '項目': 'Webクリッパー',
            'リンク': '[Chrome Web Store](https://chromewebstore.google.com/detail/bknijbafnefbaklndpglcmlhaglikccf)',
          },
          {
            '項目': 'ソースコード',
            'リンク': '[GitHub](https://github.com/kenforthewin/atomic)',
          },
          {
            '項目': '公式サイト',
            'リンク': '[atomicapp.ai](https://atomicapp.ai)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[Atomicのプライバシーポリシー](https://atomicapp.ai/privacy)',
          },
        ],
        note: '1.46.0にはWindows用の.exeと.msi、Linux用の.AppImage、.deb、.rpmがあります。確認した2回のリリース処理では、どちらもmacOSのビルドが失敗していました。1.45.0にはユニバーサル版の.dmgがあります。状況は変わり得るため、リリースページをご確認ください。App Storeの説明では、iOSアプリにはセルフホストのAtomicサーバーが必要ですが、Atomic Cloudのページはホスト版でも使えるとしています。READMEにはサーバー向けのDocker ComposeとFly.ioの手順もあります。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '概要一覧',
        columns: [
          '属性',
          'Atomic',
        ],
        rows: [
          {
            '属性': 'バージョン',
            Atomic: '1.46.0（2026年12月1日公開）',
          },
          {
            '属性': 'プロジェクトの最終更新',
            Atomic: '2026年12月1日',
          },
          {
            '属性': '種類',
            Atomic: 'デスクトップアプリ、自前サーバー、iOSクライアント',
          },
          {
            '属性': '動作',
            Atomic: 'ハイブリッド：初期はクラウド、ローカルも可',
          },
          {
            '属性': 'ローカルLLM',
            Atomic: '対応（Ollama）',
          },
          {
            '属性': 'セマンティック検索',
            Atomic: '対応（READMEより）',
          },
          {
            '属性': 'ノートとのチャット',
            Atomic: '対応（READMEより）',
          },
          {
            '属性': 'ライセンス',
            Atomic: 'MIT',
          },
        ],
      },
      whatIs: {
        id: 'what-is-atomic',
        title: 'Atomicとは',
        content: [
          '**Atomicは各ノートを「アトム」として保存し、分割、埋め込み、タグ付けをして似たノートと関連付けます。**リポジトリはKenneth Bergquist氏（kenforthewin）のもので、Atomic Chat、Atomic Bot、Atomic Agentとは無関係です。App StoreではiOSクライアントの販売元はFoldspace Labs LLCです。',
          'プロジェクトが説明する主な機能は次のとおりです。',
        ],
        items: [
          '意味による検索と、ノートを参照するチャット。',
          'ノートから作る、引用付きのWiki記事。',
          '関連するノートを近くに配置するキャンバス。',
          '定期レポート、RSSフィード、Webクリッパー。',
          'ClaudeやCursorなどがアトムを読み書きできるMCPサーバー。',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'ローカルとクラウド：ノートが処理される場所',
        content: [
          '**AI機能にはプロバイダーが必要で、処理を依頼されたテキストはそのプロバイダーに渡ります。**確認したソースコードでは、保存される初期値もセットアップウィザードもOpenRouterから始まります。用途は埋め込み、タグ付け、Wiki記事、チャット、日次ブリーフィングです。自動タグ付けは初期状態で有効です。',
          'プライバシーポリシーは、セルフホスト版は利用者が管理するハードウェア上で完結するとしており、原文には「we never see your data」とあります。これは開発者が受け取る情報についての説明です。自分で設定したクラウドAIに何も渡らないという意味ではありません。同ポリシーは、どのAtomicクライアントにも解析、クラッシュ報告、広告、追跡のフレームワークはないとしています。主な解析ツール名でソースを文字列検索しましたが見つかりませんでした。通信の監視はしていません。',
          'OpenRouterのほか、OllamaまたはOpenAI互換エンドポイントも選べます。ドキュメントによると後者はホスト型ゲートウェイにもローカルのモデルサーバーにもできるため、送信先は入力するアドレスで決まります。追加したフィードやWebページは引き続きインターネットから取得されます。',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'AtomicをOllamaで使う',
        content: [
          '**Ollamaへの切り替えには、2つのモデルとプロバイダー設定が必要です。**以下はプロジェクトのドキュメントの要約で、当サイトでは実行していません。',
        ],
        numberedItems: [
          'Ollamaをインストールします。',
          '埋め込みモデルを取得します（例：`ollama pull nomic-embed-text`）。',
          '言語モデルを取得します（例：`ollama pull llama3.2`）。',
          'Atomicのウィザードまたは設定でOllamaを選びます。',
          'ホスト（初期値は`http://127.0.0.1:11434`）を確認し、2つのモデルを選びます。',
        ],
        note: 'ノート追加後に切り替えると、埋め込みの再作成が必要になる場合があるとドキュメントは述べています。ローカルでタグ付けやWiki作成に失敗する場合は、コンテキスト長を増やすか、より高性能なモデルを勧めています。必要なRAMやVRAMの最小値の記載は見つからず、モデル次第です。Ollamaは別のマシンでも動かせますが、その場合テキストはそのマシンに送られます。',
      },
      openPoints: {
        id: 'open-points',
        title: '始める前の確認事項',
        content: [
          '**どれもAtomicを除外する理由ではありませんが、頼る前に確認する価値があります。**',
        ],
        items: [
          '自分で設定したAIプロバイダーが何を受け取り保持するかは、プライバシーポリシーに説明がありません。各社の規約を確認してください。',
          'READMEはダウンロード対象にmacOSを挙げているため、目的のリリースの添付ファイルと照らし合わせてください。',
          'プライバシーポリシーにも利用規約にも会社名は見当たりませんでした。規約は米国バージニア州法を準拠法とし、ホスト型サービスに適用されます。',
          'ソフトウェアのライセンスはこの規約とは別です。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '料金とAtomic Cloud',
        content: [
          '**デスクトップアプリと自前サーバーはMITライセンスで無料です。**ローカルモデルならAIプロバイダーへのリクエストごとの料金はありません。クラウドプロバイダーはそれぞれの条件で請求します。',
          'Atomic Cloudは開発者によるホスト版です。2026年12月1日時点のページには、無料プラン（US$0、250アトム、ナレッジベース1つ、100 MB、AI利用は月US$0.50分）と、月US$12のPro（10 GB、AI利用は月US$10分、アトム数の制限なし）がありました。プライバシーポリシーによると、クラウドの内容は米国に保存され、AI処理のためOpenRouter経由で送信されます。自分のAPIキーを使う場合は、選んだプロバイダーに送られます。iOSアプリは無料と表示されていました。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Atomicと代替アプリの比較',
        content: [
          '次の4つの掲載アプリも、ノートや保存した内容を整理できます。',
        ],
        columns: [
          'アプリ',
          '形態',
          '料金とライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'Atomic',
            '形態': 'デスクトップ、サーバー、iOS',
            '料金とライセンス': '無料＋有料クラウド、MIT',
            '主な違い': '自動タグとノートのグラフ',
          },
          {
            'アプリ': '[SiYuan](/ja/power-local-llm/siyuan-review)',
            '形態': 'デスクトップ・モバイル',
            '料金とライセンス': '無料＋有料同期、AGPL-3.0',
            '主な違い': 'ブロック型エディター',
          },
          {
            'アプリ': '[Blinko](/ja/power-local-llm/blinko-review)',
            '形態': 'Web、デスクトップ、Android',
            '料金とライセンス': '無料＋有料クラウド、GPL-3.0',
            '主な違い': 'セルフホストの速記メモ',
          },
          {
            'アプリ': '[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review)',
            '形態': 'デスクトップとWeb',
            '料金とライセンス': '無料、AGPL 3.0',
            '主な違い': 'ファイル向けAIアシスタント',
          },
          {
            'アプリ': '[Karakeep](/ja/power-local-llm/karakeep-review)',
            '形態': 'Web、モバイル、拡張機能',
            '料金とライセンス': '無料、AGPL-3.0',
            '主な違い': 'ブックマーク保存が中心',
          },
        ],
        note: '他のツールの情報は当サイトの掲載内容と調査に基づくもので、変わることがあります。各プロジェクトをご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AtomicはAtomic Chatと同じですか？',
            a: 'いいえ。Atomic ChatはAtomicBot-aiの別のチャットアプリです。このレビューはatomicapp.aiのノート型ナレッジベースを扱います。',
          },
          {
            q: 'ClaudeやCursorはAtomicのノートを読めますか？',
            a: 'はい、MCP経由で読めるほか、アトムの作成や編集もできます。接続したクラウド型アシスタントには、Atomicがローカルモデルでも読み取った内容が渡る可能性があります。',
          },
          {
            q: 'ブラウザ拡張は単体で使えますか？',
            a: 'いいえ。READMEによると、AtomicサーバーのアドレスとAPIトークンを設定します。サーバーに接続できない間の保存は待機列に入ります。',
          },
          {
            q: '小型のローカルモデルでもタグ付けできますか？',
            a: '1.45.0の変更履歴は、llama3.2などの小型モデルで構造化出力の信頼性が向上したとしています。当サイトでは測定していません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'ノートを自動でタグ付けして結び付け、自分のモデルサーバーでも動かせるオープンソースのナレッジベースを探すなら、Atomicは検討の価値があります。',
          '初期設定をローカルだと考えないでください。個人的な内容を取り込む前にプロバイダーを変更し、MCPクライアントが読める範囲を確認してください。主にノートエディターが必要なら、先に代替アプリを比較しましょう。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Atomic](https://atomicapp.ai/) — 製品概要.',
          '[Atomic on GitHub](https://github.com/kenforthewin/atomic) — README、MITライセンス、活動状況.',
          '[Release v1.46.0](https://github.com/kenforthewin/atomic/releases/tag/v1.46.0) — バージョン、日付、添付ファイル.',
          '[Release v1.45.0](https://github.com/kenforthewin/atomic/releases/tag/v1.45.0) — 前リリースのMac用ファイル.',
          '[Release workflow](https://github.com/kenforthewin/atomic/actions/workflows/release.yml) — macOSビルドの結果.',
          '[settings.rs](https://github.com/kenforthewin/atomic/blob/main/crates/atomic-core/src/settings.rs) — 保存される初期プロバイダー.',
          '[AI Providers](https://atomicapp.ai/getting-started/ai-providers/) — プロバイダー、初期値、Ollama手順.',
          '[Privacy policy](https://atomicapp.ai/privacy) — データの扱いと追跡に関する記述.',
          '[Terms](https://atomicapp.ai/terms) — 準拠法と適用範囲.',
          '[Atomic Cloud](https://atomicapp.ai/cloud/) — ホスト型プラン.',
          '[Atomic KB (App Store)](https://apps.apple.com/us/app/atomic-kb/id6759266634) — iOSの価格、要件、販売元.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[SiYuanレビュー](/ja/power-local-llm/siyuan-review) — AI機能を備えたブロック型ノートアプリ。',
          '[Blinkoレビュー](/ja/power-local-llm/blinko-review) — セルフホストできるノートアプリ。',
          '[Khojレビュー](/ja/power-local-llm/khoj-ai-second-brain-review) — 自分の文書向けのAIアシスタント。',
          '[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-01',
    dateModified: '2026-12-01',
    next_refresh_due: '2027-06-01',
    theme: 'Overview & Reference',
    heroImage: '/images/atomic-review-hero-zh.webp',
    title: 'Atomic评测：可选本地AI的自组织知识库',
    seoTitle: 'Atomic评测：可选本地AI的开源自组织知识库笔记应用',
    intro: 'Atomic用来保存Markdown笔记，并借助AI打标签、建立关联和搜索。本文说明要让这些AI功能在本地运行需要改什么、各平台如何获取应用，以及使用前应核对哪些事项。',
    metaDescription: 'Atomic评测：开源的Markdown笔记知识库，支持AI搜索与对话。默认使用云端AI，改用Ollama可在本地运行。本站未做实机测试，结论基于公开页面和源代码。',
    twitterDescription: 'Atomic评测：开源AI知识库。默认AI提供商是云服务，本地方案是Ollama。',
    audience: '希望用AI搜索和询问自己的笔记，并关心文本在哪里处理的用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Atomic review',
    targetKeywords: [
      'atomic 评测',
      'atomic 知识库',
      'atomicapp',
      'atomic ollama',
      '本地ai知识库',
      '自托管 ai 笔记',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Atomic是一款用AI整理Markdown笔记的开源知识库，本站将其归为混合型：笔记保存在您自己的安装环境中，但初始选中的AI提供商是云服务OpenRouter。**本文针对1.46.0版本，依据公开页面和源代码撰写，并非实际操作测试。',
    quickAnswerTop: {
      zh: {
        question: 'Atomic是本地AI应用吗？',
        answer: '可以是，前提是把默认AI提供商换成运行在您所控制硬件上的方案。',
        bullets: [
          '添加私人笔记前，先在设置向导中选好提供商。',
          'Mac用户请确认哪个版本确实附带Mac文件。',
          'iPhone应用只是客户端，需要连接Atomic服务器。',
        ],
        updatedDate: '2026-12-01',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '获取Atomic',
        anchor: 'get-it',
      },
      {
        label: '一览',
        anchor: 'at-a-glance',
      },
      {
        label: 'Atomic是什么',
        anchor: 'what-is-atomic',
      },
      {
        label: '本地与云端',
        anchor: 'local-vs-cloud',
      },
      {
        label: '配置Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: '待确认事项',
        anchor: 'open-points',
      },
      {
        label: '价格',
        anchor: 'pricing',
      },
      {
        label: '替代方案',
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
            text: 'Atomic是一款笔记应用，AI会整理、关联您保存的内容并回答相关问题。',
          },
          {
            type: 'plain-terms',
            text: '由网上的AI服务还是自己电脑上的AI来读取笔记，由您决定。',
          },
        ],
        items: [
          '默认设置：AI请求指向OpenRouter。',
          '本地方案：官方文档支持Ollama。',
          '隐私：开发者称所有客户端均不含分析、崩溃报告或跟踪工具。',
          '代码：MIT许可证，在GitHub公开。',
          '费用：自行运行免费，开发者提供的托管为可选项。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取Atomic',
        content: [
          '**1.46.0版本提供Windows和Linux安装包；本站核对时，该版本没有Mac文件。**',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': '桌面版安装包',
            '链接': '[GitHub Releases](https://github.com/kenforthewin/atomic/releases)',
          },
          {
            '项目': 'iPhone和iPad客户端',
            '链接': '[App Store](https://apps.apple.com/us/app/atomic-kb/id6759266634)',
          },
          {
            '项目': '网页剪藏扩展',
            '链接': '[Chrome Web Store](https://chromewebstore.google.com/detail/bknijbafnefbaklndpglcmlhaglikccf)',
          },
          {
            '项目': '源代码',
            '链接': '[GitHub](https://github.com/kenforthewin/atomic)',
          },
          {
            '项目': '官网',
            '链接': '[atomicapp.ai](https://atomicapp.ai)',
          },
          {
            '项目': '隐私政策',
            '链接': '[Atomic隐私政策](https://atomicapp.ai/privacy)',
          },
        ],
        note: '1.46.0提供Windows的.exe和.msi文件，以及Linux的.AppImage、.deb和.rpm文件。本站查看的两次发布流程中，macOS构建均失败。1.45.0附带通用版.dmg。情况可能变化，请查看发布页面。App Store页面说明iOS应用需要自托管的Atomic服务器，而Atomic Cloud页面称它也支持托管服务。README还介绍了用Docker Compose和Fly.io部署服务器的方法。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '一览',
        columns: [
          '属性',
          'Atomic',
        ],
        rows: [
          {
            '属性': '版本',
            Atomic: '1.46.0，2026年12月1日发布',
          },
          {
            '属性': '项目最近更新',
            Atomic: '2026年12月1日',
          },
          {
            '属性': '类型',
            Atomic: '桌面应用、自托管服务器、iOS客户端',
          },
          {
            '属性': '运行方式',
            Atomic: '混合：默认云端，可选本地',
          },
          {
            '属性': '本地LLM',
            Atomic: '支持，通过Ollama',
          },
          {
            '属性': '语义搜索',
            Atomic: '支持（据README）',
          },
          {
            '属性': '与笔记对话',
            Atomic: '支持（据README）',
          },
          {
            '属性': '许可证',
            Atomic: 'MIT',
          },
        ],
      },
      whatIs: {
        id: 'what-is-atomic',
        title: 'Atomic是什么',
        content: [
          '**Atomic把每条笔记保存为一个“原子”，对其分块、生成嵌入、打标签，并与相似笔记建立关联。**代码仓库属于Kenneth Bergquist（kenforthewin），与Atomic Chat、Atomic Bot和Atomic Agent无关。App Store列出的iOS客户端销售方为Foldspace Labs LLC。',
          '项目介绍的功能包括：',
        ],
        items: [
          '按语义搜索，以及会查阅笔记的对话功能。',
          '基于笔记生成、带引用的Wiki文章。',
          '让相关笔记彼此靠近的画布。',
          '定时报告、RSS订阅和网页剪藏。',
          'MCP服务器，让Claude或Cursor等工具读写原子。',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: '本地与云端：笔记在哪里处理',
        content: [
          '**AI功能需要一个提供商，需要处理的文本会发送给它。**在本站查看的源代码中，存储的默认值和设置向导都从OpenRouter开始。提供商用于嵌入、打标签、Wiki文章、对话和每日简报。自动打标签默认开启。',
          '隐私政策称，自托管的Atomic完全运行在您控制的硬件上，英文原文为“we never see your data”。这指的是开发者能收到什么，并不表示您自行配置的云端AI提供商收不到任何内容。该政策还称，所有Atomic客户端都不含分析、崩溃报告、广告或跟踪框架。本站在源代码中按常见分析工具名称做了文本搜索，未发现匹配；没有监测网络流量。',
          '除OpenRouter外，还可选择Ollama或兼容OpenAI的接口。文档称后者既可以是托管网关，也可以是本地模型服务器，因此文本去向取决于您填写的地址。您添加的订阅源和网页仍需从互联网抓取。',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: '用Ollama运行Atomic',
        content: [
          '**改用Ollama需要两个模型和一项提供商设置。**以下步骤概括自项目文档，本站未实际执行。',
        ],
        numberedItems: [
          '安装Ollama。',
          '下载嵌入模型，例如运行`ollama pull nomic-embed-text`。',
          '下载语言模型，例如运行`ollama pull llama3.2`。',
          '在Atomic的设置向导或设置中选择Ollama。',
          '确认主机地址（默认`http://127.0.0.1:11434`），并选择这两个模型。',
        ],
        note: '文档指出，如果添加笔记后才切换，可能需要重新生成嵌入。若本地打标签或生成Wiki失败，文档建议增大上下文长度或换用更强的模型。本站未找到RAM或VRAM的最低要求，具体取决于所用模型。Ollama也可以运行在另一台机器上，此时文本会传到那台机器。',
      },
      openPoints: {
        id: 'open-points',
        title: '开始前应核对的事项',
        content: [
          '**这些问题并不意味着不能用Atomic，但依赖它之前值得逐一确认。**',
        ],
        items: [
          '隐私政策没有说明您自行配置的AI提供商会接收或保留什么，请阅读该提供商的条款。',
          'README把macOS列为可下载平台，请与目标版本实际附带的文件对照。',
          '隐私政策和服务条款中均未找到公司名称；条款选择美国弗吉尼亚州法律，适用于托管服务。',
          '软件许可证与这些条款相互独立。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格与Atomic Cloud',
        content: [
          '**桌面应用和自建服务器按MIT许可证免费使用。**使用本地模型时，没有AI提供商按请求收取的费用；云端提供商按其条款收费。',
          'Atomic Cloud是开发者的托管版本。2026年12月1日其页面列出免费方案（0美元、250个原子、1个知识库、100 MB、每月含0.50美元AI用量）和每月12美元的Pro方案（10 GB、每月含10美元AI用量、原子数量不限）。隐私政策称云端内容存储在美国，并经OpenRouter发送进行AI处理；如使用自己的API密钥，则发送给您选择的提供商。iOS应用标示为免费。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Atomic与替代方案对比',
        content: [
          '目录中的以下四款应用同样可以整理笔记或收藏内容。',
        ],
        columns: [
          '应用',
          '形态',
          '价格与许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'Atomic',
            '形态': '桌面、服务器、iOS客户端',
            '价格与许可证': '免费＋付费云端，MIT',
            '主要区别': '自动标签与笔记图谱',
          },
          {
            '应用': '[SiYuan](/zh/power-local-llm/siyuan-review)',
            '形态': '桌面与移动应用',
            '价格与许可证': '免费＋付费同步，AGPL-3.0',
            '主要区别': '块编辑器',
          },
          {
            '应用': '[Blinko](/zh/power-local-llm/blinko-review)',
            '形态': '网页、桌面、Android',
            '价格与许可证': '免费＋付费云端，GPL-3.0',
            '主要区别': '自托管速记',
          },
          {
            '应用': '[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review)',
            '形态': '桌面与网页',
            '价格与许可证': '免费，AGPL 3.0',
            '主要区别': '面向文件的AI助手',
          },
          {
            '应用': '[Karakeep](/zh/power-local-llm/karakeep-review)',
            '形态': '网页、移动端、扩展',
            '价格与许可证': '免费，AGPL-3.0',
            '主要区别': '以书签收藏为主',
          },
        ],
        note: '其他工具的信息来自本站目录条目及其调研，可能发生变化，请向各项目核实。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Atomic和Atomic Chat是同一款应用吗？',
            a: '不是。Atomic Chat是AtomicBot-ai推出的另一款聊天应用，本文评测的是atomicapp.ai的笔记型知识库。',
          },
          {
            q: 'Claude或Cursor能读取我的Atomic笔记吗？',
            a: '可以通过MCP读取，这些工具还能创建和编辑原子。即使Atomic本身使用本地模型，连接的云端助手仍可能收到它读取的内容。',
          },
          {
            q: '浏览器扩展能单独使用吗？',
            a: '不能。README称需要填写Atomic服务器地址和API令牌；服务器不可用时抓取的内容会排队等待。',
          },
          {
            q: '小型本地模型能胜任打标签吗？',
            a: '1.45.0的更新日志称，在llama3.2等较小模型上结构化输出更可靠。本站未做测量。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果您想要一款能自动打标签、关联笔记，并能连接自己模型服务器的开源知识库，Atomic值得一看。',
          '不要把初始设置当作本地运行：导入任何私密内容前先更换提供商，并检查MCP客户端能读取什么。如果您主要需要笔记编辑器，请先比较替代方案。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Atomic](https://atomicapp.ai/) — 产品介绍.',
          '[Atomic on GitHub](https://github.com/kenforthewin/atomic) — README、MIT许可证、活跃情况.',
          '[Release v1.46.0](https://github.com/kenforthewin/atomic/releases/tag/v1.46.0) — 版本、日期、附件.',
          '[Release v1.45.0](https://github.com/kenforthewin/atomic/releases/tag/v1.45.0) — 上一版本中的Mac文件.',
          '[Release workflow](https://github.com/kenforthewin/atomic/actions/workflows/release.yml) — macOS构建结果.',
          '[settings.rs](https://github.com/kenforthewin/atomic/blob/main/crates/atomic-core/src/settings.rs) — 存储的默认提供商.',
          '[AI Providers](https://atomicapp.ai/getting-started/ai-providers/) — 提供商、默认值与Ollama步骤.',
          '[Privacy policy](https://atomicapp.ai/privacy) — 数据处理与跟踪声明.',
          '[Terms](https://atomicapp.ai/terms) — 适用法律与范围.',
          '[Atomic Cloud](https://atomicapp.ai/cloud/) — 托管方案.',
          '[Atomic KB (App Store)](https://apps.apple.com/us/app/atomic-kb/id6759266634) — iOS价格、要求与销售方.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[SiYuan评测](/zh/power-local-llm/siyuan-review) — 带AI功能的块式笔记应用。',
          '[Blinko评测](/zh/power-local-llm/blinko-review) — 可自托管的笔记应用。',
          '[Khoj评测](/zh/power-local-llm/khoj-ai-second-brain-review) — 面向个人文档的AI助手。',
          '[本地AI应用目录](/zh/directory) — 更多本地AI工具。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-01',
    dateModified: '2026-12-01',
    next_refresh_due: '2027-06-01',
    theme: 'Overview & Reference',
    heroImage: '/images/atomic-review-hero-pt.webp',
    title: 'Análise do Atomic: base de conhecimento que se organiza sozinha, com opção de IA local',
    seoTitle: 'Análise do Atomic: base de notas com opção de IA local',
    intro: 'O Atomic guarda notas em Markdown e usa IA para marcá-las, conectá-las e pesquisá-las. Esta análise mostra o que mudar para que essa IA rode localmente, como obter o app em cada plataforma e o que verificar antes.',
    metaDescription: 'Análise do Atomic: base de conhecimento aberta para notas Markdown com busca e chat de IA. IA na nuvem por padrão, local com Ollama. Sem testes nossos.',
    twitterDescription: 'Análise do Atomic: base de conhecimento com IA de código aberto. O provedor padrão fica na nuvem; o Ollama é a opção local. O que verificar.',
    audience: 'Quem quer pesquisar e conversar com IA sobre as próprias notas e se importa com onde o texto é processado.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Atomic review',
    targetKeywords: [
      'análise atomic',
      'atomic base de conhecimento',
      'atomicapp',
      'atomic ollama',
      'base de conhecimento ia local',
      'notas com ia auto-hospedadas',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Atomic é uma base de conhecimento de código aberto que organiza notas Markdown com IA, e o classificamos como híbrido: a sua própria instalação guarda as notas, mas o provedor de IA selecionado no início é o serviço em nuvem OpenRouter.** Esta análise se refere à versão 1.46.0 e se baseia em páginas públicas e arquivos de código, não em testes práticos.',
    quickAnswerTop: {
      pt: {
        question: 'O Atomic é um app de IA local?',
        answer: 'Pode ser, se você trocar o provedor de IA padrão por um que rode em hardware sob seu controle.',
        bullets: [
          'Escolha o provedor no assistente antes de adicionar notas privadas.',
          'No Mac, verifique qual versão realmente tem um arquivo para Mac.',
          'O app para iPhone é só um cliente: ele se conecta a um servidor Atomic.',
        ],
        updatedDate: '2026-12-01',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Como obter o Atomic',
        anchor: 'get-it',
      },
      {
        label: 'Visão geral',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é o Atomic',
        anchor: 'what-is-atomic',
      },
      {
        label: 'Local ou nuvem',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Configurar o Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'Pontos em aberto',
        anchor: 'open-points',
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
            text: 'O Atomic é um app de notas em que a IA organiza e conecta o que você salva e responde perguntas sobre isso.',
          },
          {
            type: 'plain-terms',
            text: 'Você decide se suas notas são lidas por um serviço de IA na internet ou por uma IA no seu computador.',
          },
        ],
        items: [
          'Padrão: as solicitações de IA estão configuradas para o OpenRouter.',
          'Caminho local: o Ollama é um provedor documentado.',
          'Privacidade: segundo o desenvolvedor, nenhum cliente tem análise de uso, relatórios de falhas ou rastreamento.',
          'Código: licença MIT, público no GitHub.',
          'Custo: rodar por conta própria é grátis; a hospedagem do desenvolvedor é opcional.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter o Atomic',
        content: [
          '**Há instaladores da versão 1.46.0 para Windows e Linux; quando verificamos, essa versão não tinha arquivo para Mac.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Instaladores para desktop',
            Link: '[GitHub Releases](https://github.com/kenforthewin/atomic/releases)',
          },
          {
            Item: 'Cliente para iPhone e iPad',
            Link: '[App Store](https://apps.apple.com/us/app/atomic-kb/id6759266634)',
          },
          {
            Item: 'Capturador web',
            Link: '[Chrome Web Store](https://chromewebstore.google.com/detail/bknijbafnefbaklndpglcmlhaglikccf)',
          },
          {
            Item: 'Código-fonte',
            Link: '[GitHub](https://github.com/kenforthewin/atomic)',
          },
          {
            Item: 'Site',
            Link: '[atomicapp.ai](https://atomicapp.ai)',
          },
          {
            Item: 'Política de privacidade',
            Link: '[Política de privacidade do Atomic](https://atomicapp.ai/privacy)',
          },
        ],
        note: 'A versão 1.46.0 traz arquivos .exe e .msi para Windows e .AppImage, .deb e .rpm para Linux. A compilação para macOS falhou nas duas execuções de lançamento que vimos. A versão 1.45.0 inclui um .dmg universal. Isso pode mudar, então confira a página de versões. A página na App Store diz que o app para iOS exige um servidor Atomic auto-hospedado, enquanto a página do Atomic Cloud diz que ele também funciona com o serviço hospedado. O README também documenta Docker Compose e Fly.io para um servidor.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'Atomic',
        ],
        rows: [
          {
            Atributo: 'Versão',
            Atomic: '1.46.0, lançada em 1º de dezembro de 2026',
          },
          {
            Atributo: 'Última atualização do projeto',
            Atomic: '1º de dezembro de 2026',
          },
          {
            Atributo: 'Tipo',
            Atomic: 'App de desktop, servidor próprio, cliente iOS',
          },
          {
            Atributo: 'Execução',
            Atomic: 'Híbrida: nuvem por padrão, local opcional',
          },
          {
            Atributo: 'LLMs locais',
            Atomic: 'Sim, via Ollama',
          },
          {
            Atributo: 'Busca semântica',
            Atomic: 'Sim, segundo o README',
          },
          {
            Atributo: 'Chat com as notas',
            Atomic: 'Sim, segundo o README',
          },
          {
            Atributo: 'Licença',
            Atomic: 'MIT',
          },
        ],
      },
      whatIs: {
        id: 'what-is-atomic',
        title: 'O que é o Atomic',
        content: [
          '**O Atomic guarda cada nota como um “átomo”, que é dividido, transformado em embeddings, marcado e ligado a notas parecidas.** O repositório é de Kenneth Bergquist (kenforthewin) e não tem relação com Atomic Chat, Atomic Bot ou Atomic Agent. A App Store indica a Foldspace Labs LLC como vendedora do cliente iOS.',
          'Entre os recursos descritos pelo projeto estão:',
        ],
        items: [
          'Busca por significado e um chat que consulta suas notas.',
          'Artigos no estilo wiki escritos a partir das suas notas, com citações.',
          'Uma tela que aproxima notas relacionadas.',
          'Relatórios agendados, feeds RSS e um capturador web.',
          'Um servidor MCP para que ferramentas como Claude ou Cursor leiam e escrevam átomos.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Local ou nuvem: onde suas notas são processadas',
        content: [
          '**Os recursos de IA precisam de um provedor, e ele recebe o texto que deve processar.** No código que verificamos, tanto o padrão armazenado quanto o assistente inicial começam no OpenRouter. O provedor é usado para embeddings, marcação, artigos wiki, chat e resumos diários. A marcação automática vem ativada.',
          'A política de privacidade afirma que o Atomic auto-hospedado roda inteiramente em hardware sob seu controle; no original em inglês, “we never see your data”. Isso trata do que o desenvolvedor recebe. Não significa que um provedor de IA na nuvem configurado por você não receba nada. A mesma política diz que nenhum cliente do Atomic contém ferramentas de análise, relatórios de falhas, publicidade ou rastreamento. Uma busca textual no código por ferramentas comuns de análise não encontrou nenhuma; não monitoramos o tráfego de rede.',
          'Além do OpenRouter, você pode escolher o Ollama ou um endpoint compatível com a OpenAI. Segundo a documentação, este pode ser um gateway hospedado ou um servidor de modelos local, então o destino do texto depende do endereço informado. Feeds e páginas web que você adicionar continuam sendo baixados da internet.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Usar o Atomic com o Ollama',
        content: [
          '**Trocar para o Ollama exige dois modelos e um ajuste de provedor.** Estes passos resumem a documentação do projeto; não os executamos.',
        ],
        numberedItems: [
          'Instale o Ollama.',
          'Baixe um modelo de embeddings, por exemplo com `ollama pull nomic-embed-text`.',
          'Baixe um modelo de linguagem, por exemplo com `ollama pull llama3.2`.',
          'No Atomic, selecione o Ollama no assistente ou nas configurações.',
          'Confira o host, por padrão `http://127.0.0.1:11434`, e selecione os dois modelos.',
        ],
        note: 'Se você trocar depois de adicionar notas, a documentação diz que pode ser preciso gerar os embeddings novamente. Se a marcação ou a wiki falharem localmente, ela sugere mais comprimento de contexto ou um modelo mais forte. Não encontramos um mínimo de RAM ou VRAM; isso depende dos seus modelos. O Ollama também pode rodar em outra máquina, e nesse caso seu texto vai até ela.',
      },
      openPoints: {
        id: 'open-points',
        title: 'O que verificar antes de começar',
        content: [
          '**Nenhum destes pontos descarta o Atomic, mas vale conferir cada um antes de depender dele.**',
        ],
        items: [
          'A política de privacidade não descreve o que um provedor de IA configurado por você recebe ou guarda; leia os termos dele.',
          'O README cita o macOS como plataforma de download; compare com os arquivos da versão desejada.',
          'Não encontramos nome de empresa na política de privacidade nem nos termos; estes adotam a lei da Virgínia (EUA) e valem para o serviço hospedado.',
          'A licença do software é separada desses termos.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e Atomic Cloud',
        content: [
          '**O app de desktop e o seu próprio servidor são grátis sob a licença MIT.** Com um modelo local, não há cobrança por solicitação de um provedor de IA; um provedor na nuvem cobra conforme os próprios termos.',
          'O Atomic Cloud é a versão hospedada pelo desenvolvedor. Em 1º de dezembro de 2026, a página listava um plano grátis (US$ 0, 250 átomos, uma base, 100 MB, US$ 0,50 de uso de IA por mês) e o Pro por US$ 12 por mês (10 GB, US$ 10 de uso de IA por mês, sem limite de átomos). Segundo a política de privacidade, o conteúdo na nuvem é armazenado nos Estados Unidos e enviado pelo OpenRouter para processamento por IA, ou ao provedor escolhido se você usar a própria chave de API. O app para iOS aparecia como grátis.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Atomic e as alternativas',
        content: [
          'Estas quatro entradas do diretório também organizam notas ou conteúdo salvo.',
        ],
        columns: [
          'App',
          'Formato',
          'Preço e licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: 'Atomic',
            Formato: 'Desktop, servidor, cliente iOS',
            'Preço e licença': 'Grátis + nuvem paga, MIT',
            'Principal diferença': 'Marcação automática e grafo',
          },
          {
            App: '[SiYuan](/pt/power-local-llm/siyuan-review)',
            Formato: 'App de desktop e celular',
            'Preço e licença': 'Grátis + sync pago, AGPL-3.0',
            'Principal diferença': 'Editor por blocos',
          },
          {
            App: '[Blinko](/pt/power-local-llm/blinko-review)',
            Formato: 'Web, desktop, Android',
            'Preço e licença': 'Grátis + nuvem paga, GPL-3.0',
            'Principal diferença': 'Notas rápidas auto-hospedadas',
          },
          {
            App: '[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review)',
            Formato: 'Desktop e web',
            'Preço e licença': 'Grátis, AGPL 3.0',
            'Principal diferença': 'Assistente de IA para arquivos',
          },
          {
            App: '[Karakeep](/pt/power-local-llm/karakeep-review)',
            Formato: 'Web, celular, extensões',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Principal diferença': 'Foco em favoritos',
          },
        ],
        note: 'Os dados das outras ferramentas vêm das nossas fichas no diretório e da pesquisa delas e podem mudar; confira cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Atomic é o mesmo que o Atomic Chat?',
            a: 'Não. O Atomic Chat é outro app de chat, da AtomicBot-ai; esta análise trata da base de conhecimento de atomicapp.ai.',
          },
          {
            q: 'O Claude ou o Cursor podem ler minhas notas do Atomic?',
            a: 'Sim, via MCP, e as ferramentas também podem criar e editar átomos. Um assistente na nuvem conectado pode receber o que lê, mesmo que o Atomic use um modelo local.',
          },
          {
            q: 'A extensão do navegador funciona sozinha?',
            a: 'Não. Segundo o README, você informa o endereço do seu servidor Atomic e um token de API; capturas feitas sem o servidor disponível ficam na fila.',
          },
          {
            q: 'Modelos locais pequenos servem para marcar notas?',
            a: 'O registro de mudanças da versão 1.45.0 relata saídas estruturadas mais confiáveis em modelos menores como o llama3.2. Não medimos isso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Atomic vale uma olhada se você quer uma base de conhecimento de código aberto que marque e conecte suas notas e possa usar o seu próprio servidor de modelos.',
          'Não trate a configuração inicial como local: troque o provedor antes de importar algo privado e verifique o que seus clientes MCP podem ler. Se você quer principalmente um editor de notas, compare antes as alternativas.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Atomic](https://atomicapp.ai/) — resumo do produto.',
          '[Atomic on GitHub](https://github.com/kenforthewin/atomic) — README, licença MIT, atividade.',
          '[Release v1.46.0](https://github.com/kenforthewin/atomic/releases/tag/v1.46.0) — versão, data, arquivos.',
          '[Release v1.45.0](https://github.com/kenforthewin/atomic/releases/tag/v1.45.0) — arquivo para Mac na versão anterior.',
          '[Release workflow](https://github.com/kenforthewin/atomic/actions/workflows/release.yml) — resultado da compilação para macOS.',
          '[settings.rs](https://github.com/kenforthewin/atomic/blob/main/crates/atomic-core/src/settings.rs) — provedor padrão armazenado.',
          '[AI Providers](https://atomicapp.ai/getting-started/ai-providers/) — provedores, padrões e passos do Ollama.',
          '[Privacy policy](https://atomicapp.ai/privacy) — tratamento de dados e rastreamento.',
          '[Terms](https://atomicapp.ai/terms) — lei aplicável e escopo.',
          '[Atomic Cloud](https://atomicapp.ai/cloud/) — planos hospedados.',
          '[Atomic KB (App Store)](https://apps.apple.com/us/app/atomic-kb/id6759266634) — preço, requisito e vendedora no iOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do SiYuan](/pt/power-local-llm/siyuan-review) — um app de notas por blocos com IA.',
          '[Análise do Blinko](/pt/power-local-llm/blinko-review) — um app de notas auto-hospedável.',
          '[Análise do Khoj](/pt/power-local-llm/khoj-ai-second-brain-review) — um assistente de IA para seus documentos.',
          '[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-01',
    dateModified: '2026-12-01',
    next_refresh_due: '2027-06-01',
    theme: 'Overview & Reference',
    heroImage: '/images/atomic-review-hero-ar.webp',
    title: 'مراجعة Atomic: قاعدة معرفة تنظّم نفسها مع خيار الذكاء الاصطناعي المحلي',
    seoTitle: 'مراجعة Atomic: قاعدة معرفة مع خيار ذكاء اصطناعي محلي',
    intro: 'يحفظ Atomic الملاحظات بصيغة Markdown ويستخدم الذكاء الاصطناعي لوسمها وربطها والبحث فيها. توضح هذه المراجعة ما يجب تغييره ليعمل هذا الذكاء الاصطناعي محليًا، وكيف تحصل على التطبيق، وما ينبغي التحقق منه أولًا.',
    metaDescription: 'مراجعة Atomic: قاعدة معرفة مفتوحة المصدر لملاحظات Markdown مع بحث ودردشة بالذكاء الاصطناعي. الافتراضي سحابي، والخيار المحلي Ollama. لم نختبره عمليًا.',
    twitterDescription: 'مراجعة Atomic: قاعدة معرفة مفتوحة المصدر بالذكاء الاصطناعي. المزوّد الافتراضي سحابي، وOllama هو الخيار المحلي. ما الذي يجب تغييره والتحقق منه.',
    audience: 'لمن يريد البحث والدردشة بالذكاء الاصطناعي حول ملاحظاته ويهتم بمكان معالجة نصها.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Atomic review',
    targetKeywords: [
      'مراجعة atomic',
      'قاعدة معرفة atomic',
      'atomicapp',
      'atomic ollama',
      'قاعدة معرفة بالذكاء الاصطناعي المحلي',
      'ملاحظات ذاتية الاستضافة',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Atomic قاعدة معرفة مفتوحة المصدر تنظّم ملاحظات Markdown بالذكاء الاصطناعي، ونصنّفها بأنها هجينة: تثبيتك الخاص يحتفظ بالملاحظات، لكن مزوّد الذكاء الاصطناعي المحدد في البداية هو خدمة OpenRouter السحابية.** تتناول هذه المراجعة الإصدار 1.46.0 وتستند إلى صفحات عامة وملفات المصدر، لا إلى تجربة عملية.',
    quickAnswerTop: {
      ar: {
        question: 'هل Atomic تطبيق ذكاء اصطناعي محلي؟',
        answer: 'يمكن أن يكون كذلك إذا استبدلت بالمزوّد الافتراضي مزوّدًا يعمل على عتاد تتحكم فيه.',
        bullets: [
          'اختر المزوّد في معالج الإعداد قبل إضافة ملاحظات خاصة.',
          'على Mac تحقق من الإصدار الذي يتضمن فعلًا ملفًا لنظام Mac.',
          'تطبيق iPhone مجرد عميل يتصل بخادم Atomic.',
        ],
        updatedDate: '2026-12-01',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'الحصول على Atomic',
        anchor: 'get-it',
      },
      {
        label: 'نظرة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو Atomic',
        anchor: 'what-is-atomic',
      },
      {
        label: 'محلي أم سحابي',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'الإعداد مع Ollama',
        anchor: 'ollama-setup',
      },
      {
        label: 'نقاط مفتوحة',
        anchor: 'open-points',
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
            text: 'Atomic تطبيق ملاحظات يرتب فيه الذكاء الاصطناعي ما تحفظه ويربطه ويجيب عن أسئلتك حوله.',
          },
          {
            type: 'plain-terms',
            text: 'أنت تقرر من يقرأ ملاحظاتك: خدمة ذكاء اصطناعي على الإنترنت أم نموذج على حاسوبك.',
          },
        ],
        items: [
          'الافتراضي: طلبات الذكاء الاصطناعي مضبوطة على OpenRouter.',
          'المسار المحلي: Ollama مزوّد موثّق.',
          'الخصوصية: يقول المطوّر إن أي عميل لا يتضمن أدوات تحليلات أو تقارير أعطال أو تتبع.',
          'الشيفرة: رخصة MIT ومتاحة على GitHub.',
          'التكلفة: تشغيله بنفسك مجاني، واستضافة المطوّر اختيارية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على Atomic',
        content: [
          '**تتوفر مثبّتات الإصدار 1.46.0 لنظامي Windows وLinux، ولم يتضمن هذا الإصدار ملفًا لنظام Mac عند تحققنا.**',
        ],
        columns: [
          'العنصر',
          'الرابط',
        ],
        rows: [
          {
            'العنصر': 'مثبّتات سطح المكتب',
            'الرابط': '[GitHub Releases](https://github.com/kenforthewin/atomic/releases)',
          },
          {
            'العنصر': 'عميل iPhone وiPad',
            'الرابط': '[App Store](https://apps.apple.com/us/app/atomic-kb/id6759266634)',
          },
          {
            'العنصر': 'أداة قص صفحات الويب',
            'الرابط': '[Chrome Web Store](https://chromewebstore.google.com/detail/bknijbafnefbaklndpglcmlhaglikccf)',
          },
          {
            'العنصر': 'الشيفرة المصدرية',
            'الرابط': '[GitHub](https://github.com/kenforthewin/atomic)',
          },
          {
            'العنصر': 'الموقع',
            'الرابط': '[atomicapp.ai](https://atomicapp.ai)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'الرابط': '[سياسة خصوصية Atomic](https://atomicapp.ai/privacy)',
          },
        ],
        note: 'يضم الإصدار 1.46.0 ملفي ‎.exe و‎.msi لنظام Windows وملفات ‎.AppImage و‎.deb و‎.rpm لنظام Linux. وقد فشل بناء نسخة macOS في عمليتي النشر اللتين اطلعنا عليهما. ويتضمن الإصدار 1.45.0 ملف ‎.dmg عامًا. قد يتغير ذلك، فراجع صفحة الإصدارات. وتذكر صفحة App Store أن تطبيق iOS يتطلب خادم Atomic ذاتي الاستضافة، بينما تقول صفحة Atomic Cloud إنه يعمل أيضًا مع الخدمة المستضافة. كما يوثّق ملف README استخدام Docker Compose وFly.io لتشغيل خادم.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'نظرة سريعة',
        columns: [
          'الخاصية',
          'Atomic',
        ],
        rows: [
          {
            'الخاصية': 'الإصدار',
            Atomic: '1.46.0، صدر في 1 ديسمبر 2026',
          },
          {
            'الخاصية': 'آخر تحديث للمشروع',
            Atomic: '1 ديسمبر 2026',
          },
          {
            'الخاصية': 'النوع',
            Atomic: 'تطبيق مكتبي وخادم ذاتي وعميل iOS',
          },
          {
            'الخاصية': 'التشغيل',
            Atomic: 'هجين: سحابي افتراضيًا ومحلي اختياريًا',
          },
          {
            'الخاصية': 'النماذج المحلية',
            Atomic: 'نعم، عبر Ollama',
          },
          {
            'الخاصية': 'البحث الدلالي',
            Atomic: 'نعم، بحسب README',
          },
          {
            'الخاصية': 'الدردشة مع الملاحظات',
            Atomic: 'نعم، بحسب README',
          },
          {
            'الخاصية': 'الرخصة',
            Atomic: 'MIT',
          },
        ],
      },
      whatIs: {
        id: 'what-is-atomic',
        title: 'ما هو Atomic',
        content: [
          '**يحفظ Atomic كل ملاحظة على هيئة «ذرة» تُقسَّم وتُنشأ لها تضمينات وتُوسَم وتُربط بالملاحظات المشابهة.** يعود المستودع إلى Kenneth Bergquist (kenforthewin) ولا صلة له بتطبيقات Atomic Chat أو Atomic Bot أو Atomic Agent. ويذكر App Store أن Foldspace Labs LLC هي بائع عميل iOS.',
          'من الميزات التي يصفها المشروع:',
        ],
        items: [
          'بحث بحسب المعنى ودردشة ترجع إلى ملاحظاتك.',
          'مقالات بأسلوب الويكي تُكتب من ملاحظاتك مع إحالات.',
          'لوحة تضع الملاحظات المترابطة متقاربة.',
          'تقارير مجدولة وخلاصات RSS وأداة لقص صفحات الويب.',
          'خادم MCP يتيح لأدوات مثل Claude أو Cursor قراءة الذرات وكتابتها.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'محلي أم سحابي: أين تُعالَج ملاحظاتك',
        content: [
          '**تحتاج ميزات الذكاء الاصطناعي إلى مزوّد، وهذا المزوّد يتلقى النص المطلوب منه معالجته.** في الشيفرة التي فحصناها، تبدأ القيمة الافتراضية المخزنة ومعالج الإعداد كلاهما بـ OpenRouter. ويُستخدم المزوّد للتضمينات والوسوم ومقالات الويكي والدردشة والملخصات اليومية. والوسم التلقائي مفعّل افتراضيًا.',
          'تقول سياسة الخصوصية إن Atomic ذاتي الاستضافة يعمل بالكامل على عتاد تتحكم فيه، ونصها بالإنجليزية «we never see your data». وهذا يخص ما يتلقاه المطوّر، ولا يعني أن مزوّد ذكاء اصطناعي سحابيًا تضبطه أنت لا يتلقى شيئًا. وتقول السياسة نفسها إن أي عميل لـ Atomic لا يتضمن أطر تحليلات أو تقارير أعطال أو إعلانات أو تتبع. ولم يعثر بحث نصي في الشيفرة عن أدوات التحليلات الشائعة على أي منها، ولم نراقب حركة الشبكة.',
          'إلى جانب OpenRouter يمكنك اختيار Ollama أو نقطة وصول متوافقة مع OpenAI. وبحسب الوثائق قد تكون هذه بوابة مستضافة أو خادم نماذج محليًا، فوجهة نصك تعتمد على العنوان الذي تدخله. أما الخلاصات وصفحات الويب التي تضيفها فما زالت تُجلب من الإنترنت.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'استخدام Atomic مع Ollama',
        content: [
          '**يتطلب الانتقال إلى Ollama نموذجين وضبط المزوّد.** تلخص هذه الخطوات وثائق المشروع، ولم ننفذها.',
        ],
        numberedItems: [
          'ثبّت Ollama.',
          'نزّل نموذج تضمين، مثلًا بالأمر `ollama pull nomic-embed-text`.',
          'نزّل نموذجًا لغويًا، مثلًا بالأمر `ollama pull llama3.2`.',
          'في Atomic اختر Ollama من معالج الإعداد أو من الإعدادات.',
          'تحقق من عنوان المضيف، وهو افتراضيًا `http://127.0.0.1:11434`، ثم اختر النموذجين.',
        ],
        note: 'إذا غيّرت المزوّد بعد إضافة ملاحظات، فتقول الوثائق إن تضميناتها قد تحتاج إلى إعادة إنشاء. وإذا فشل الوسم أو إنشاء الويكي محليًا، فهي تقترح سياقًا أطول أو نموذجًا أقوى. لم نجد حدًا أدنى معلنًا لذاكرة RAM أو VRAM، فذلك يعتمد على نماذجك. ويمكن تشغيل Ollama على جهاز آخر، وعندها ينتقل نصك إليه.',
      },
      openPoints: {
        id: 'open-points',
        title: 'ما الذي تتحقق منه قبل البدء',
        content: [
          '**لا يستبعد أي من هذه النقاط Atomic، لكن كلًا منها يستحق النظر قبل الاعتماد عليه.**',
        ],
        items: [
          'لا تصف سياسة الخصوصية ما يتلقاه أو يحتفظ به مزوّد ذكاء اصطناعي تضبطه بنفسك، فاقرأ شروطه.',
          'يذكر ملف README نظام macOS ضمن منصات التنزيل، فقارن ذلك بملفات الإصدار الذي تريده.',
          'لم نجد اسم شركة في سياسة الخصوصية أو الشروط، وتختار الشروط قانون ولاية فرجينيا الأمريكية وتنطبق على الخدمة المستضافة.',
          'رخصة البرنامج منفصلة عن تلك الشروط.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'السعر وAtomic Cloud',
        content: [
          '**تطبيق سطح المكتب وخادمك الخاص مجانيان وفق رخصة MIT.** مع النموذج المحلي لا توجد رسوم لكل طلب من مزوّد ذكاء اصطناعي، أما المزوّد السحابي فيحاسبك وفق شروطه.',
          'Atomic Cloud هي النسخة التي يستضيفها المطوّر. في 1 ديسمبر 2026 عرضت صفحتها خطة مجانية (0 دولار أمريكي، 250 ذرة، قاعدة واحدة، 100 MB، استخدام ذكاء اصطناعي بقيمة 0.50 دولار شهريًا) وخطة Pro بسعر 12 دولارًا شهريًا (10 GB، استخدام بقيمة 10 دولارات شهريًا، دون حد للذرات). وتقول سياسة الخصوصية إن المحتوى السحابي يُخزَّن في الولايات المتحدة ويُرسل عبر OpenRouter لمعالجته بالذكاء الاصطناعي، أو إلى المزوّد الذي تختاره إذا استخدمت مفتاح API الخاص بك. وظهر تطبيق iOS على أنه مجاني.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Atomic مقارنة بالبدائل',
        content: [
          'تنظّم مدخلات الدليل الأربعة هذه أيضًا الملاحظات أو المحتوى المحفوظ.',
        ],
        columns: [
          'التطبيق',
          'الشكل',
          'السعر والرخصة',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': 'Atomic',
            'الشكل': 'مكتبي وخادم وعميل iOS',
            'السعر والرخصة': 'مجاني + سحابة مدفوعة، MIT',
            'الفرق الرئيسي': 'وسم تلقائي ورسم للملاحظات',
          },
          {
            'التطبيق': '[SiYuan](/ar/power-local-llm/siyuan-review)',
            'الشكل': 'تطبيق مكتبي وللجوال',
            'السعر والرخصة': 'مجاني + مزامنة مدفوعة، AGPL-3.0',
            'الفرق الرئيسي': 'محرر قائم على الكتل',
          },
          {
            'التطبيق': '[Blinko](/ar/power-local-llm/blinko-review)',
            'الشكل': 'ويب ومكتبي وAndroid',
            'السعر والرخصة': 'مجاني + سحابة مدفوعة، GPL-3.0',
            'الفرق الرئيسي': 'ملاحظات سريعة ذاتية الاستضافة',
          },
          {
            'التطبيق': '[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review)',
            'الشكل': 'مكتبي وويب',
            'السعر والرخصة': 'مجاني، AGPL 3.0',
            'الفرق الرئيسي': 'مساعد ذكي لملفاتك',
          },
          {
            'التطبيق': '[Karakeep](/ar/power-local-llm/karakeep-review)',
            'الشكل': 'ويب وجوال وإضافات',
            'السعر والرخصة': 'مجاني، AGPL-3.0',
            'الفرق الرئيسي': 'يركز على الإشارات المرجعية',
          },
        ],
        note: 'تفاصيل الأدوات الأخرى مأخوذة من مدخلاتها في دليلنا وأبحاثها وقد تتغير، فتحقق من كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Atomic هو نفسه Atomic Chat؟',
            a: 'لا. Atomic Chat تطبيق دردشة منفصل من AtomicBot-ai، أما هذه المراجعة فعن قاعدة المعرفة في atomicapp.ai.',
          },
          {
            q: 'هل يستطيع Claude أو Cursor قراءة ملاحظاتي في Atomic؟',
            a: 'نعم عبر MCP، ويمكن لهذه الأدوات أيضًا إنشاء الذرات وتعديلها. وقد يتلقى مساعد سحابي متصل ما يقرؤه، حتى لو كان Atomic يستخدم نموذجًا محليًا.',
          },
          {
            q: 'هل تعمل إضافة المتصفح وحدها؟',
            a: 'لا. بحسب README تُدخل عنوان خادم Atomic ورمز API، وتوضع الصفحات الملتقطة أثناء تعذر الوصول إلى الخادم في قائمة انتظار.',
          },
          {
            q: 'هل تكفي النماذج المحلية الصغيرة للوسم؟',
            a: 'يذكر سجل تغييرات الإصدار 1.45.0 أن المخرجات المهيكلة صارت أكثر موثوقية مع النماذج الأصغر مثل llama3.2. لم نقس ذلك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يستحق Atomic التجربة إذا أردت قاعدة معرفة مفتوحة المصدر تسم ملاحظاتك وتربطها ويمكنها العمل مع خادم النماذج الخاص بك.',
          'لا تعتبر الإعداد الأول محليًا: غيّر المزوّد قبل استيراد أي شيء خاص، وتحقق مما يمكن لعملاء MCP قراءته. وإن كنت تريد محرر ملاحظات في المقام الأول، فقارن البدائل أولًا.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Atomic](https://atomicapp.ai/) — ملخص المنتج.',
          '[Atomic on GitHub](https://github.com/kenforthewin/atomic) — README ورخصة MIT والنشاط.',
          '[Release v1.46.0](https://github.com/kenforthewin/atomic/releases/tag/v1.46.0) — الإصدار والتاريخ والملفات.',
          '[Release v1.45.0](https://github.com/kenforthewin/atomic/releases/tag/v1.45.0) — ملف Mac في الإصدار السابق.',
          '[Release workflow](https://github.com/kenforthewin/atomic/actions/workflows/release.yml) — نتيجة بناء macOS.',
          '[settings.rs](https://github.com/kenforthewin/atomic/blob/main/crates/atomic-core/src/settings.rs) — المزوّد الافتراضي المخزن.',
          '[AI Providers](https://atomicapp.ai/getting-started/ai-providers/) — المزوّدون والإعدادات وخطوات Ollama.',
          '[Privacy policy](https://atomicapp.ai/privacy) — معالجة البيانات والتتبع.',
          '[Terms](https://atomicapp.ai/terms) — القانون الواجب التطبيق والنطاق.',
          '[Atomic Cloud](https://atomicapp.ai/cloud/) — خطط الاستضافة.',
          '[Atomic KB (App Store)](https://apps.apple.com/us/app/atomic-kb/id6759266634) — سعر iOS ومتطلبه والبائع.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة SiYuan](/ar/power-local-llm/siyuan-review) — تطبيق ملاحظات قائم على الكتل مع ميزات ذكية.',
          '[مراجعة Blinko](/ar/power-local-llm/blinko-review) — تطبيق ملاحظات يمكن استضافته ذاتيًا.',
          '[مراجعة Khoj](/ar/power-local-llm/khoj-ai-second-brain-review) — مساعد ذكي لمستنداتك.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-01',
    dateModified: '2026-12-01',
    next_refresh_due: '2027-06-01',
    theme: 'Overview & Reference',
    heroImage: '/images/atomic-review-hero-ko.webp',
    title: 'Atomic 리뷰: 로컬 AI도 선택할 수 있는 자동 정리형 지식 베이스',
    seoTitle: 'Atomic 리뷰: 로컬 AI를 선택할 수 있는 지식 베이스',
    intro: 'Atomic은 Markdown 노트를 보관하고 AI로 태그 지정, 연결, 검색을 수행합니다. 이 리뷰에서는 해당 AI를 로컬에서 실행하려면 무엇을 바꿔야 하는지, 플랫폼별 설치 방법과 먼저 확인할 사항을 설명합니다.',
    metaDescription: 'Atomic 리뷰: Markdown 노트를 AI로 검색하고 대화하는 오픈소스 지식 베이스입니다. 기본은 클라우드 AI이며 Ollama로 로컬 사용이 가능합니다. 직접 테스트하지 않았습니다.',
    twitterDescription: 'Atomic 리뷰: 오픈소스 AI 지식 베이스. 기본 AI 제공자는 클라우드이고 로컬 선택지는 Ollama입니다.',
    audience: '자신의 노트를 AI로 검색하고 질문하고 싶으며 텍스트가 어디서 처리되는지 중요하게 보는 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Atomic review',
    targetKeywords: [
      'atomic 리뷰',
      'atomic 지식 베이스',
      'atomicapp',
      'atomic ollama',
      '로컬 ai 지식 베이스',
      '셀프 호스팅 ai 노트',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Atomic은 Markdown 노트를 AI로 정리하는 오픈소스 지식 베이스이며, 당사는 하이브리드로 분류합니다. 노트는 사용자의 설치 환경에 저장되지만, 처음에 선택되어 있는 AI 제공자는 클라우드 서비스인 OpenRouter입니다.** 이 리뷰는 1.46.0 버전을 다루며, 직접 사용 테스트가 아니라 공개 페이지와 소스 파일에 근거합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Atomic은 로컬 AI 앱입니까?',
        answer: '기본 AI 제공자를 직접 관리하는 하드웨어에서 실행되는 것으로 바꾸면 그렇게 사용할 수 있습니다.',
        bullets: [
          '개인 노트를 추가하기 전에 설정 마법사에서 제공자를 선택하십시오.',
          'Mac에서는 Mac용 파일이 실제로 있는 릴리스를 확인하십시오.',
          'iPhone 앱은 클라이언트이며 Atomic 서버에 연결해 사용합니다.',
        ],
        updatedDate: '2026-12-01',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Atomic 받기',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: 'Atomic이란',
        anchor: 'what-is-atomic',
      },
      {
        label: '로컬과 클라우드',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Ollama 설정',
        anchor: 'ollama-setup',
      },
      {
        label: '확인할 사항',
        anchor: 'open-points',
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
            text: 'Atomic은 저장한 내용을 AI가 정리하고 연결하며 질문에 답하는 노트 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '인터넷의 AI 서비스와 내 컴퓨터의 AI 중 무엇이 노트를 읽을지는 사용자가 정합니다.',
          },
        ],
        items: [
          '기본값: AI 요청 대상이 OpenRouter로 설정되어 있습니다.',
          '로컬 방식: Ollama가 문서화된 제공자입니다.',
          '개인정보: 개발자는 어떤 클라이언트에도 분석, 오류 보고, 추적 도구가 없다고 밝힙니다.',
          '코드: MIT 라이선스로 GitHub에 공개되어 있습니다.',
          '비용: 직접 운영하면 무료이며 개발자의 호스팅은 선택 사항입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Atomic 받기',
        content: [
          '**1.46.0 버전은 Windows와 Linux 설치 파일을 제공합니다. 확인 당시 이 릴리스에는 Mac용 파일이 없었습니다.**',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': '데스크톱 설치 파일',
            '링크': '[GitHub Releases](https://github.com/kenforthewin/atomic/releases)',
          },
          {
            '항목': 'iPhone·iPad 클라이언트',
            '링크': '[App Store](https://apps.apple.com/us/app/atomic-kb/id6759266634)',
          },
          {
            '항목': '웹 클리퍼',
            '링크': '[Chrome Web Store](https://chromewebstore.google.com/detail/bknijbafnefbaklndpglcmlhaglikccf)',
          },
          {
            '항목': '소스 코드',
            '링크': '[GitHub](https://github.com/kenforthewin/atomic)',
          },
          {
            '항목': '웹사이트',
            '링크': '[atomicapp.ai](https://atomicapp.ai)',
          },
          {
            '항목': '개인정보 처리방침',
            '링크': '[Atomic 개인정보 처리방침](https://atomicapp.ai/privacy)',
          },
        ],
        note: '1.46.0에는 Windows용 .exe와 .msi, Linux용 .AppImage, .deb, .rpm 파일이 있습니다. 확인한 두 번의 릴리스 실행에서 macOS 빌드는 모두 실패했습니다. 1.45.0에는 유니버설 .dmg가 포함되어 있습니다. 상황은 바뀔 수 있으므로 릴리스 페이지를 확인하십시오. App Store 설명에 따르면 iOS 앱은 셀프 호스팅 Atomic 서버가 필요하지만, Atomic Cloud 페이지는 호스팅 서비스에서도 작동한다고 설명합니다. README에는 서버용 Docker Compose와 Fly.io 방법도 안내되어 있습니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '속성',
          'Atomic',
        ],
        rows: [
          {
            '속성': '버전',
            Atomic: '1.46.0, 2026년 12월 1일 출시',
          },
          {
            '속성': '프로젝트 최근 업데이트',
            Atomic: '2026년 12월 1일',
          },
          {
            '속성': '유형',
            Atomic: '데스크톱 앱, 자체 서버, iOS 클라이언트',
          },
          {
            '속성': '실행 방식',
            Atomic: '하이브리드: 기본 클라우드, 로컬 선택',
          },
          {
            '속성': '로컬 LLM',
            Atomic: '지원, Ollama 사용',
          },
          {
            '속성': '의미 검색',
            Atomic: '지원(README 기준)',
          },
          {
            '속성': '노트와 대화',
            Atomic: '지원(README 기준)',
          },
          {
            '속성': '라이선스',
            Atomic: 'MIT',
          },
        ],
      },
      whatIs: {
        id: 'what-is-atomic',
        title: 'Atomic이란',
        content: [
          '**Atomic은 각 노트를 ‘아톰’으로 저장하고, 나누고 임베딩하고 태그를 붙여 비슷한 노트와 연결합니다.** 저장소는 Kenneth Bergquist(kenforthewin)의 것이며 Atomic Chat, Atomic Bot, Atomic Agent와는 관련이 없습니다. App Store에는 iOS 클라이언트 판매자가 Foldspace Labs LLC로 표시됩니다.',
          '프로젝트가 설명하는 기능은 다음과 같습니다.',
        ],
        items: [
          '의미 기반 검색과 노트를 찾아보는 대화 기능.',
          '노트를 바탕으로 인용을 달아 작성하는 위키 문서.',
          '관련 노트를 가까이 배치하는 캔버스.',
          '예약 보고서, RSS 피드, 웹 클리퍼.',
          'Claude나 Cursor 같은 도구가 아톰을 읽고 쓸 수 있는 MCP 서버.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: '로컬과 클라우드: 노트가 처리되는 곳',
        content: [
          '**AI 기능에는 제공자가 필요하며, 처리를 요청한 텍스트는 그 제공자에게 전달됩니다.** 확인한 소스 코드에서는 저장되는 기본값과 설정 마법사 모두 OpenRouter에서 시작합니다. 제공자는 임베딩, 태그 지정, 위키 문서, 대화, 일일 브리핑에 사용됩니다. 자동 태그 지정은 기본적으로 켜져 있습니다.',
          '개인정보 처리방침은 셀프 호스팅 Atomic이 전적으로 사용자가 관리하는 하드웨어에서 실행된다고 설명하며, 영어 원문에는 “we never see your data”라고 되어 있습니다. 이는 개발자가 받는 정보에 관한 설명입니다. 직접 설정한 클라우드 AI 제공자가 아무것도 받지 않는다는 뜻은 아닙니다. 같은 방침은 어떤 Atomic 클라이언트에도 분석, 오류 보고, 광고, 추적 프레임워크가 없다고 밝힙니다. 흔한 분석 도구 이름으로 소스를 텍스트 검색했으나 발견되지 않았으며, 네트워크 트래픽은 감시하지 않았습니다.',
          'OpenRouter 외에 Ollama나 OpenAI 호환 엔드포인트를 선택할 수 있습니다. 문서에 따르면 후자는 호스팅 게이트웨이일 수도, 로컬 모델 서버일 수도 있으므로 텍스트가 가는 곳은 입력한 주소에 달려 있습니다. 추가한 피드와 웹 페이지는 계속 인터넷에서 가져옵니다.',
        ],
      },
      setup: {
        id: 'ollama-setup',
        title: 'Ollama로 Atomic 사용하기',
        content: [
          '**Ollama로 바꾸려면 모델 두 개와 제공자 설정이 필요합니다.** 아래 단계는 프로젝트 문서를 요약한 것이며 직접 실행하지는 않았습니다.',
        ],
        numberedItems: [
          'Ollama를 설치합니다.',
          '임베딩 모델을 받습니다. 예: `ollama pull nomic-embed-text`',
          '언어 모델을 받습니다. 예: `ollama pull llama3.2`',
          'Atomic의 설정 마법사나 설정에서 Ollama를 선택합니다.',
          '호스트(기본값 `http://127.0.0.1:11434`)를 확인하고 두 모델을 선택합니다.',
        ],
        note: '문서에 따르면 노트를 추가한 뒤 전환하면 임베딩을 다시 만들어야 할 수 있습니다. 로컬에서 태그 지정이나 위키 생성이 실패하면 더 긴 컨텍스트나 더 강력한 모델을 권합니다. RAM이나 VRAM의 최소 요구 사항은 찾지 못했으며 사용하는 모델에 따라 다릅니다. Ollama는 다른 컴퓨터에서도 실행할 수 있으며, 그 경우 텍스트가 그 컴퓨터로 전송됩니다.',
      },
      openPoints: {
        id: 'open-points',
        title: '시작 전에 확인할 사항',
        content: [
          '**이 중 어느 것도 Atomic을 배제할 이유는 아니지만, 의존하기 전에 확인할 가치가 있습니다.**',
        ],
        items: [
          '개인정보 처리방침은 직접 설정한 AI 제공자가 무엇을 받고 보관하는지 설명하지 않으므로 해당 제공자의 약관을 읽어 보십시오.',
          'README는 macOS를 다운로드 플랫폼으로 안내하므로 원하는 릴리스의 첨부 파일과 비교하십시오.',
          '개인정보 처리방침과 약관에서 회사명은 찾지 못했습니다. 약관은 미국 버지니아주 법률을 준거법으로 하며 호스팅 서비스에 적용됩니다.',
          '소프트웨어 라이선스는 이 약관과 별개입니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격과 Atomic Cloud',
        content: [
          '**데스크톱 앱과 자체 서버는 MIT 라이선스에 따라 무료입니다.** 로컬 모델을 쓰면 AI 제공자의 요청당 요금이 없으며, 클라우드 제공자는 자체 약관에 따라 요금을 청구합니다.',
          'Atomic Cloud는 개발자가 운영하는 호스팅 버전입니다. 2026년 12월 1일 페이지에는 무료 플랜(US$0, 아톰 250개, 지식 베이스 1개, 100 MB, 월 US$0.50 상당 AI 사용)과 월 US$12의 Pro(10 GB, 월 US$10 상당 AI 사용, 아톰 수 제한 없음)가 있었습니다. 개인정보 처리방침에 따르면 클라우드 콘텐츠는 미국에 저장되고 AI 처리를 위해 OpenRouter를 통해 전송되며, 자체 API 키를 쓰면 선택한 제공자에게 전송됩니다. iOS 앱은 무료로 표시되어 있었습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Atomic과 대안 비교',
        content: [
          '디렉터리의 다음 네 항목도 노트나 저장한 콘텐츠를 정리합니다.',
        ],
        columns: [
          '앱',
          '형태',
          '가격과 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': 'Atomic',
            '형태': '데스크톱, 서버, iOS 클라이언트',
            '가격과 라이선스': '무료 + 유료 클라우드, MIT',
            '주요 차이': '자동 태그와 노트 그래프',
          },
          {
            '앱': '[SiYuan](/ko/power-local-llm/siyuan-review)',
            '형태': '데스크톱·모바일 앱',
            '가격과 라이선스': '무료 + 유료 동기화, AGPL-3.0',
            '주요 차이': '블록 기반 편집기',
          },
          {
            '앱': '[Blinko](/ko/power-local-llm/blinko-review)',
            '형태': '웹, 데스크톱, Android',
            '가격과 라이선스': '무료 + 유료 클라우드, GPL-3.0',
            '주요 차이': '셀프 호스팅 빠른 메모',
          },
          {
            '앱': '[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review)',
            '형태': '데스크톱과 웹',
            '가격과 라이선스': '무료, AGPL 3.0',
            '주요 차이': '파일용 AI 도우미',
          },
          {
            '앱': '[Karakeep](/ko/power-local-llm/karakeep-review)',
            '형태': '웹, 모바일, 확장 프로그램',
            '가격과 라이선스': '무료, AGPL-3.0',
            '주요 차이': '북마크 저장 중심',
          },
        ],
        note: '다른 도구의 정보는 당사 디렉터리 항목과 그 조사에 근거하며 바뀔 수 있으므로 각 프로젝트에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Atomic과 Atomic Chat은 같은 앱입니까?',
            a: '아닙니다. Atomic Chat은 AtomicBot-ai의 별도 채팅 앱이며, 이 리뷰는 atomicapp.ai의 노트 기반 지식 베이스를 다룹니다.',
          },
          {
            q: 'Claude나 Cursor가 내 Atomic 노트를 읽을 수 있습니까?',
            a: '예, MCP를 통해 읽을 수 있고 아톰을 만들거나 수정할 수도 있습니다. Atomic이 로컬 모델을 쓰더라도 연결된 클라우드 도우미는 읽은 내용을 받을 수 있습니다.',
          },
          {
            q: '브라우저 확장 프로그램만으로 작동합니까?',
            a: '아닙니다. README에 따르면 Atomic 서버 주소와 API 토큰을 입력해야 하며, 서버에 연결할 수 없을 때 수집한 내용은 대기열에 보관됩니다.',
          },
          {
            q: '작은 로컬 모델로도 태그를 붙일 수 있습니까?',
            a: '1.45.0 변경 기록은 llama3.2 같은 작은 모델에서 구조화 출력의 안정성이 개선되었다고 밝힙니다. 직접 측정하지는 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '노트에 태그를 붙여 연결해 주고 자체 모델 서버와도 쓸 수 있는 오픈소스 지식 베이스를 원한다면 Atomic은 살펴볼 만합니다.',
          '첫 설정을 로컬이라고 생각하지 마십시오. 비공개 자료를 가져오기 전에 제공자를 바꾸고 MCP 클라이언트가 무엇을 읽을 수 있는지 확인하십시오. 주로 노트 편집기가 필요하다면 대안을 먼저 비교하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Atomic](https://atomicapp.ai/) — 제품 소개.',
          '[Atomic on GitHub](https://github.com/kenforthewin/atomic) — README, MIT 라이선스, 활동.',
          '[Release v1.46.0](https://github.com/kenforthewin/atomic/releases/tag/v1.46.0) — 버전, 날짜, 첨부 파일.',
          '[Release v1.45.0](https://github.com/kenforthewin/atomic/releases/tag/v1.45.0) — 이전 릴리스의 Mac 파일.',
          '[Release workflow](https://github.com/kenforthewin/atomic/actions/workflows/release.yml) — macOS 빌드 결과.',
          '[settings.rs](https://github.com/kenforthewin/atomic/blob/main/crates/atomic-core/src/settings.rs) — 저장되는 기본 제공자.',
          '[AI Providers](https://atomicapp.ai/getting-started/ai-providers/) — 제공자, 기본값, Ollama 단계.',
          '[Privacy policy](https://atomicapp.ai/privacy) — 데이터 처리와 추적 관련 설명.',
          '[Terms](https://atomicapp.ai/terms) — 준거법과 적용 범위.',
          '[Atomic Cloud](https://atomicapp.ai/cloud/) — 호스팅 요금제.',
          '[Atomic KB (App Store)](https://apps.apple.com/us/app/atomic-kb/id6759266634) — iOS 가격, 요구 사항, 판매자.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[SiYuan 리뷰](/ko/power-local-llm/siyuan-review) — AI 기능이 있는 블록 기반 노트 앱.',
          '[Blinko 리뷰](/ko/power-local-llm/blinko-review) — 셀프 호스팅할 수 있는 노트 앱.',
          '[Khoj 리뷰](/ko/power-local-llm/khoj-ai-second-brain-review) — 내 문서를 위한 AI 도우미.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
