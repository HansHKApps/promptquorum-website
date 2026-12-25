// Voconly Review: local speech step versus optional cloud polish, platforms and install warnings (FeatureAppPost)
// Slug: voconly-review
// Companion to: handy-review, whispering-review, voicetypr-review
// Sources (all read 2026-12-26, no hands-on testing): www.voconly.com (home /en/, /en/faq/, /en/about/; robots.txt allows all), the
// xinkyle/Voconly GitHub repository (README, MIT license, release v0.5.34 published 2026-12-21 with notes and asset list, open issues).
// Facts and sources: docs/name-search-facts/voconly.md. No privacy policy page found (404); no company address or country: no HQ flag.
// Free app, no currency figures, so no currency localisation. geo-translation: APPLIED (8 locales). ja/ko local example: none found.
// zh block links the site's own /zh/ pages; other locales link the /en/ pages (the site has only en and zh).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.voconly.com/en/',
    nugget: {
      angle: 'local speech, optional cloud polish',
      fact: 'Speech recognition runs locally, but the AI polish step is separate and can use Ollama or online providers such as OpenAI and Anthropic Claude, which then receive the transcribed text; a double tap at the end skips the AI step.',
      sourceUrl: 'https://www.voconly.com/en/faq/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Voconly Review: Local Dictation, Optional Cloud Polish',
    seoTitle: 'Voconly Review: Local Dictation, Cloud Polish Optional',
    intro: 'Voconly is a free dictation app for Windows and Mac that, per its maker, transcribes speech locally and then optionally polishes the text with a language model. This review reflects its website, GitHub README, FAQ and release notes read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Voconly, free MIT dictation for Windows and Mac, transcribes on your PC, but its AI polish step can use cloud providers. Apple Silicon only.',
    twitterDescription: 'Voconly, free MIT dictation for Windows and Mac, transcribes on your PC, but its AI polish step can use cloud providers. Apple Silicon only.',
    audience: 'People who want to know which parts of Voconly run locally and which can reach a cloud provider, which systems it supports, what the installers warn about, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Voconly review',
    targetKeywords: [
      'voconly review',
      'voconly dictation',
      'voconly windows mac',
      'voconly.com',
      'voconly ollama polish',
      'voconly offline speech to text',
      'voconly open source voice typing',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Voconly (version 0.5.34, released 21 December 2026) is a free, MIT-licensed dictation app for Windows and Apple Silicon Macs that, per its maker, transcribes locally, while its optional AI polish step can use local Ollama or cloud providers.** Everything below about how it behaves is the maker’s own statement; PromptQuorum did not test it.',
    quickAnswerTop: {
      en: {
        question: 'Does Voconly keep everything on my computer?',
        answer: 'The speech recognition does, per the maker: the FAQ says it currently supports only local speech models. The optional AI polish step is separate: you can point it at local Ollama or at cloud providers such as OpenAI or Claude, and then the transcribed text goes to that provider.',
        bullets: [
          'Installers exist for Windows (x64) and macOS on Apple Silicon only; Linux is listed as not planned.',
          'Speech models are downloaded separately and are 0.5 to 2 GB each, per the FAQ.',
          'Double-tapping the shortcut at the end skips the AI step and types the raw transcript.',
          'Per the README and FAQ, both systems show a security warning on first start, because the app is not Apple-signed and Windows shows a protection prompt.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install Voconly',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Voconly?',
        anchor: 'what-is-voconly',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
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
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Voconly is a free dictation app that, per its maker, turns speech into text on your own computer and can then clean up the text with a language model you choose.',
          },
          {
            type: 'plain-terms',
            text: 'You press a key, talk, and finished text lands at your cursor, according to the maker; the cleanup step is optional and can be local or cloud-based.',
          },
        ],
        items: [
          'Maintenance: version 0.5.34 was published on 21 December 2026, one of six releases since 10 November, and the repository dates from July 2026; no stale-project warning applies.',
          'Platforms: Windows (x64) and macOS on Apple Silicon; no Intel Mac build and Linux not planned.',
          'Models: local Whisper, SenseVoice, Parakeet, Qwen-ASR and others for speech, and Ollama or cloud providers for the optional polish step.',
          'Maker: an independent developer named Xing Yong in the README; the sources give no company address or country.',
          'Basis: website, README, FAQ and release notes, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Voconly. Speed, accuracy and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Voconly',
        content: '**Voconly’s speech step is local, but its AI polish step can send your transcribed text to a cloud provider, so check which one you connect.**',
        items: [
          'What to know first: the home page says “100% local processing”, while the [FAQ](https://www.voconly.com/en/faq/) lists OpenAI, Anthropic Claude and other compatible online providers next to Ollama for the AI step; per the FAQ, a single tap at the end runs that step and a double tap skips it.',
          'Known limit: the releases carry a Windows x64 installer and a macOS Apple Silicon disk image only, and the [README](https://github.com/xinkyle/Voconly) lists Linux as not planned.',
          'Be careful: per the README and FAQ the app is not Apple-signed, so macOS says the file is damaged or the developer cannot be verified and Windows shows “Windows protected your PC”, with a manual workaround on first use.',
          'Known problems: on 26 December 2026 GitHub listed 20 open items, among them user reports such as [issue 29](https://github.com/xinkyle/Voconly/issues/29), recognized text not pasting into a dialog box.',
          'Alternatives: [Handy](/power-local-llm/handy-review), [Whispering](/power-local-llm/whispering-review) or [VoiceTypr](/power-local-llm/voicetypr-review).',
          'What this page adds: the split between local speech and optional cloud polish, and the platform and install limits, in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Voconly.',
      },
      overview: {
        id: 'what-is-voconly',
        title: 'What Is Voconly?',
        content: [
          '**Voconly is a desktop dictation app that, per its website, converts speech to text locally and can then refine the text into finished writing.** You bind keys to modes, such as light polish, professional polish, translation, a meeting summary or a custom prompt, press the key, speak and press again; the README says the result appears at the cursor in any app where you can type.',
          'The code is on GitHub as [xinkyle/Voconly](https://github.com/xinkyle/Voconly) under the MIT license, and the site is [voconly.com](https://www.voconly.com/en/). The README and about page credit an independent developer, Xing Yong, who also publishes as “老幸.AI”. The site lists 6 or more speech models and 15 or more language-model providers.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Voconly is downloaded from GitHub Releases, with one installer per supported system.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows (x64)',
            'How to get it': '[Voconly_0.5.34_x64-setup.exe](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_x64-setup.exe)',
          },
          {
            Option: 'Mac, Apple Silicon',
            'How to get it': '[Voconly_0.5.34_aarch64.dmg](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_aarch64.dmg)',
          },
          {
            Option: 'Mac, Intel',
            'How to get it': 'No build listed in the release assets',
          },
          {
            Option: 'Linux',
            'How to get it': 'Not planned, per the README',
          },
          {
            Option: 'Website',
            'How to get it': '[voconly.com](https://www.voconly.com/en/)',
          },
          {
            Option: 'FAQ',
            'How to get it': '[voconly.com/en/faq](https://www.voconly.com/en/faq/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/xinkyle/Voconly](https://github.com/xinkyle/Voconly)',
          },
        ],
        note: 'Version reviewed: 0.5.34, published on 21 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The installers are about 23 MB (Windows) and 25 MB (Mac) per the release asset sizes; speech models of 0.5 to 2 GB are downloaded separately. Voconly is free; PromptQuorum did not download or run the installers.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources list Windows 10 or 11 and macOS on Apple Silicon; the FAQ says a graphics card helps but is not required.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Windows 10 or 11, or macOS on Apple Silicon',
          },
          {
            Item: 'Speech models',
            'What the sources say': 'One-time download of 0.5 to 2 GB per model; works offline afterwards, per the FAQ',
          },
          {
            Item: 'Graphics card',
            'What the sources say': 'Optional: the FAQ suggests Qwen3-ASR or Cohere with GPU acceleration, and SenseVoice Small or Nemotron for CPU-only use',
          },
          {
            Item: 'Permissions on Mac',
            'What the sources say': 'Microphone and accessibility permissions, per the FAQ',
          },
          {
            Item: 'Optional AI polish',
            'What the sources say': 'Ollama on your computer, or an online provider with your own account or key',
          },
          {
            Item: 'Hardware minimum',
            'What the sources say': 'Not published',
          },
        ],
        note: 'No minimum RAM or CPU is published, so speed on your computer is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, FAQ or README; none has been tested.**',
        ],
        items: [
          '**Key workflows.** Different keys for different modes, with Right Alt for light polish and Right Ctrl for professional polish by default.',
          '**Speech models.** Whisper, SenseVoice, Parakeet, Qwen-ASR, Cohere and Nemotron, with a recommended model picked at first launch.',
          '**AI modes.** Light polish, professional polish, translation, meeting summary and custom prompts, each with its own hotkey and prompt.',
          '**Filler removal.** Words such as “um” and “uh” removed before the text reaches the cursor, per the site.',
          '**Languages.** The site claims 99 or more languages and dialects, including mixed Chinese and English.',
          '**Local history.** Transcription records stored in a local database on your computer; the FAQ says data export is not currently supported.',
          '**Audio files.** WAV, MP3, M4A, OGG and FLAC handled without ffmpeg, per the README.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the website and README, audio never leaves your device and speech recognition runs locally; the README adds that no audio is uploaded by default.** The FAQ says transcription records are stored locally in a history database.',
          'The AI polish step is the exception to “nothing leaves your computer”: if you connect an online provider such as OpenAI or Claude, the transcribed text is sent to it, and the FAQ recommends Ollama for local use. We found no separate privacy policy page; the statements here come from the FAQ, README and about page.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Windows and Apple Silicon Mac users** who want free dictation with local speech models and a choice of hotkeys.',
          '**People who run Ollama** and want text cleanup that stays on their machine.',
          '**Bilingual writers**, since the site highlights mixed Chinese and English dictation.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** No benchmark is published and PromptQuorum ran no dictation tests.',
          '**Privacy statements.** The local-processing claims were not checked against the code or network traffic, and no privacy policy page was found.',
          '**Hardware needs.** No minimum RAM, CPU or GPU is published.',
          '**Maturity.** The repository is about six months old with frequent releases, and the site’s FAQ markup is inconsistent about which speech models it supports.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Desktop app that pastes local Whisper or Parakeet transcripts through a shortcut, including on Linux',
          },
          {
            App: '[Whispering](/power-local-llm/whispering-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Open-source dictation app that can use local models or a cloud service you choose',
          },
          {
            App: '[VoiceTypr](/power-local-llm/voicetypr-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'One-time paid price / AGPL-3.0',
            'Key difference': 'Mac and Windows dictation with local Whisper and Parakeet models and opt-in cloud options',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Voconly.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Voconly work without internet?',
            a: 'Per the FAQ, speech recognition runs locally and works offline once a model is downloaded. The AI polish step needs the internet only if you connect an online provider. PromptQuorum has not tested it offline.',
          },
          {
            q: 'Does Voconly send my voice to the cloud?',
            a: 'The website says audio never leaves your device. The AI polish step is separate, and with an online provider the transcribed text, not the audio, goes to that provider.',
          },
          {
            q: 'Does Voconly run on an Intel Mac or Linux?',
            a: 'The release assets list only a Windows x64 installer and a macOS Apple Silicon image, and the README lists Linux as not planned.',
          },
          {
            q: 'Why does Windows or macOS warn me about Voconly?',
            a: 'Per the FAQ, the app is not yet signed through Apple’s program, so macOS asks for manual trust on first use, and the README says Windows shows a “Windows protected your PC” prompt.',
          },
          {
            q: 'What is the latest version of Voconly?',
            a: 'The latest release on GitHub is [v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34), published on 21 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Voconly is a young, fast-moving, free dictation app that, per its maker, transcribes locally and adds optional text polish through Ollama or cloud providers. Against that, the home page says “100% local processing” while, per the FAQ, the AI polish step can use cloud providers; per the README and FAQ, the app is not Apple-signed and Windows shows a protection prompt, only Windows and Apple Silicon Macs are supported, no hardware minimum or privacy policy page was found, and none of its claims was tested here. Use Ollama or skip the AI step if the text must stay on your computer, and try a short dictation first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Voconly website](https://www.voconly.com/en/) — product summary, checked 26 December 2026.',
          '[Voconly FAQ](https://www.voconly.com/en/faq/) — AI services, models, install warnings and data storage.',
          '[Voconly about page](https://www.voconly.com/en/about/) — who makes it and the license.',
          '[Voconly on GitHub](https://github.com/xinkyle/Voconly) — README, MIT license, release v0.5.34 and open issues.',
          '[Voconly release v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) — assets and notes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Handy Review](/power-local-llm/handy-review) — a free dictation app for Mac, Windows and Linux.',
          '[Whispering Review](/power-local-llm/whispering-review) — an open-source dictation app with local or cloud transcription.',
          '[VoiceTypr Review](/power-local-llm/voicetypr-review) — a paid Mac and Windows dictation app with local models.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Voconly Review: Local Dictation, Optional Cloud Polish',
      description: 'Voconly review: free dictation app for Windows and Mac with local speech models and optional cloud polish. Platforms, install warnings and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/voconly-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating a dictation app with local speech models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Voconly',
          url: 'https://www.voconly.com/en/',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Windows, macOS',
          softwareVersion: '0.5.34',
          license: 'https://opensource.org/licenses/MIT',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/voconly-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Voconly Review',
          item: 'https://www.promptquorum.com/power-local-llm/voconly-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Voconly-Rezension: Lokales Diktat, Cloud-Glättung optional',
    seoTitle: 'Voconly-Rezension: Lokales Diktat, Cloud optional',
    intro: 'Voconly ist eine kostenlose Diktier-App für Windows und Mac, die laut Hersteller Sprache lokal transkribiert und den Text danach optional mit einem Sprachmodell glättet. Diese Rezension gibt Website, GitHub-README, FAQ und Release-Notizen wieder, gelesen am 26. Dezember 2026; PromptQuorum hat Voconly weder installiert noch ausgeführt.',
    metaDescription: 'Voconly, kostenloses MIT-Diktat für Windows und Mac, transkribiert lokal, doch die KI-Glättung kann Cloud-Anbieter nutzen. Nur Apple Silicon.',
    twitterDescription: 'Voconly, kostenloses MIT-Diktat für Windows und Mac, transkribiert lokal, doch die KI-Glättung kann Cloud-Anbieter nutzen. Nur Apple Silicon.',
    audience: 'Menschen, die wissen möchten, welche Teile von Voconly lokal laufen und welche einen Cloud-Anbieter erreichen können, welche Systeme es unterstützt, wovor die Installer warnen und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Voconly Rezension',
    targetKeywords: [
      'voconly rezension',
      'voconly diktat',
      'voconly windows mac',
      'voconly.com',
      'voconly ollama glättung',
      'voconly offline sprache zu text',
      'voconly open source spracheingabe',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Voconly (Version 0.5.34, veröffentlicht am 21. Dezember 2026) ist eine kostenlose, MIT-lizenzierte Diktier-App für Windows und Macs mit Apple Silicon, die laut Hersteller lokal transkribiert; der optionale KI-Glättungsschritt kann lokales Ollama oder Cloud-Anbieter nutzen.** Alles Folgende über das Verhalten ist die Aussage des Herstellers; PromptQuorum hat es nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Bleibt bei Voconly alles auf meinem Rechner?',
        answer: 'Die Spracherkennung laut Hersteller schon: Die FAQ sagt, derzeit würden nur lokale Sprachmodelle unterstützt. Der optionale KI-Glättungsschritt ist davon getrennt: Sie können ihn auf lokales Ollama oder auf Cloud-Anbieter wie OpenAI oder Claude richten, und dann geht der transkribierte Text an diesen Anbieter.',
        bullets: [
          'Installer gibt es nur für Windows (x64) und macOS mit Apple Silicon; Linux ist als nicht geplant aufgeführt.',
          'Sprachmodelle werden separat geladen und sind laut FAQ je 0,5 bis 2 GB groß.',
          'Ein Doppeltipp auf die Taste am Ende überspringt den KI-Schritt und tippt das rohe Transkript.',
          'Laut README und FAQ zeigen beide Systeme beim ersten Start eine Sicherheitswarnung, weil die App nicht von Apple signiert ist und Windows eine Schutzabfrage zeigt.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation von Voconly',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Voconly?',
        anchor: 'what-is-voconly',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Das brauchen Sie',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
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
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Voconly ist eine kostenlose Diktier-App, die laut Hersteller Sprache auf dem eigenen Rechner in Text umwandelt und den Text danach mit einem frei wählbaren Sprachmodell aufräumen kann.',
          },
          {
            type: 'plain-terms',
            text: 'Laut Hersteller drücken Sie eine Taste, sprechen, und fertiger Text landet am Cursor; der Aufräumschritt ist optional und kann lokal oder in der Cloud laufen.',
          },
        ],
        items: [
          'Pflege: Version 0.5.34 erschien am 21. Dezember 2026 als eine von sechs Versionen seit dem 10. November, das Repository stammt vom Juli 2026; es gilt keine Warnung für verwaiste Projekte.',
          'Plattformen: Windows (x64) und macOS mit Apple Silicon; kein Build für Intel-Macs, Linux nicht geplant.',
          'Modelle: lokales Whisper, SenseVoice, Parakeet, Qwen-ASR und weitere für die Sprache, Ollama oder Cloud-Anbieter für den optionalen Glättungsschritt.',
          'Hersteller: laut README ein unabhängiger Entwickler namens Xing Yong; die Quellen nennen weder Firmenadresse noch Land.',
          'Grundlage: Website, README, FAQ und Release-Notizen, gelesen am 26. Dezember 2026, ohne praktischen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Voconly weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Genauigkeit und Datenschutz stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Voconly',
        content: '**Der Sprachschritt von Voconly ist lokal, doch der KI-Glättungsschritt kann Ihren transkribierten Text an einen Cloud-Anbieter senden; prüfen Sie, welchen Sie verbinden.**',
        items: [
          'Zuerst wissen: Die Startseite nennt „100 % lokale Verarbeitung“, während die [FAQ](https://www.voconly.com/en/faq/) neben Ollama auch OpenAI, Anthropic Claude und andere kompatible Online-Anbieter für den KI-Schritt aufführt; laut FAQ führt ein einfacher Tipp am Ende diesen Schritt aus und ein Doppeltipp überspringt ihn.',
          'Bekannte Grenze: Die Releases enthalten nur einen Windows-x64-Installer und ein macOS-Image für Apple Silicon, und das [README](https://github.com/xinkyle/Voconly) führt Linux als nicht geplant.',
          'Vorsicht: Laut README und FAQ ist die App nicht von Apple signiert; Windows zeigt „Der Computer wurde durch Windows geschützt“ und macOS meldet, die Datei sei beschädigt oder der Entwickler nicht verifizierbar, mit einer manuellen Umgehung beim ersten Start.',
          'Bekannte Probleme: Am 26. Dezember 2026 listete GitHub 20 offene Einträge, darunter Nutzermeldungen wie [Issue 29](https://github.com/xinkyle/Voconly/issues/29), erkannter Text werde nicht in ein Dialogfeld eingefügt.',
          'Alternativen: [Handy](/de/power-local-llm/handy-review), [Whispering](/de/power-local-llm/whispering-review) oder [VoiceTypr](/de/power-local-llm/voicetypr-review).',
          'Was diese Seite ergänzt: die Trennung von lokaler Sprache und optionaler Cloud-Glättung sowie die Plattform- und Installationsgrenzen an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Voconly weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-voconly',
        title: 'Was ist Voconly?',
        content: [
          '**Voconly ist eine Desktop-Diktier-App, die laut Website Sprache lokal in Text umwandelt und den Text anschließend zu fertigem Geschriebenem aufbereiten kann.** Sie legen Tasten auf Modi wie leichte Glättung, professionelle Glättung, Übersetzung, Meeting-Zusammenfassung oder einen eigenen Prompt, drücken die Taste, sprechen und drücken erneut; laut README erscheint das Ergebnis am Cursor in jeder App, in die Sie tippen können.',
          'Der Code liegt unter der MIT-Lizenz auf GitHub als [xinkyle/Voconly](https://github.com/xinkyle/Voconly), die Website ist [voconly.com](https://www.voconly.com/en/). README und Über-Seite nennen als Urheber einen unabhängigen Entwickler, Xing Yong, der auch als „老幸.AI“ veröffentlicht. Die Website nennt mehr als 6 Sprachmodelle und mehr als 15 Anbieter von Sprachmodellen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Voconly wird von GitHub Releases geladen, mit einem Installer je unterstütztem System.**',
        ],
        columns: [
          'Möglichkeit',
          'So erhalten Sie es',
        ],
        rows: [
          {
            'Möglichkeit': 'Windows (x64)',
            'So erhalten Sie es': '[Voconly_0.5.34_x64-setup.exe](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_x64-setup.exe)',
          },
          {
            'Möglichkeit': 'Mac, Apple Silicon',
            'So erhalten Sie es': '[Voconly_0.5.34_aarch64.dmg](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_aarch64.dmg)',
          },
          {
            'Möglichkeit': 'Mac, Intel',
            'So erhalten Sie es': 'Kein Build in den Release-Dateien aufgeführt',
          },
          {
            'Möglichkeit': 'Linux',
            'So erhalten Sie es': 'Laut README nicht geplant',
          },
          {
            'Möglichkeit': 'Website',
            'So erhalten Sie es': '[voconly.com](https://www.voconly.com/en/)',
          },
          {
            'Möglichkeit': 'FAQ',
            'So erhalten Sie es': '[voconly.com/en/faq](https://www.voconly.com/en/faq/)',
          },
          {
            'Möglichkeit': 'Quellcode',
            'So erhalten Sie es': '[github.com/xinkyle/Voconly](https://github.com/xinkyle/Voconly)',
          },
        ],
        note: 'Geprüfte Version: 0.5.34, laut GitHub-Release-Seite am 21. Dezember 2026 veröffentlicht; das war zum Zeitpunkt der Prüfung das jüngste Upstream-Update. Die Installer sind laut Asset-Größen etwa 23 MB (Windows) und 25 MB (Mac) groß; Sprachmodelle von 0,5 bis 2 GB werden separat geladen. Voconly ist kostenlos; PromptQuorum hat die Installer weder geladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen Windows 10 oder 11 und macOS mit Apple Silicon; laut FAQ hilft eine Grafikkarte, ist aber nicht nötig.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'Windows 10 oder 11, oder macOS mit Apple Silicon',
          },
          {
            Punkt: 'Sprachmodelle',
            'Was die Quellen sagen': 'Einmaliger Download von 0,5 bis 2 GB je Modell; danach laut FAQ offline nutzbar',
          },
          {
            Punkt: 'Grafikkarte',
            'Was die Quellen sagen': 'Optional: Die FAQ empfiehlt Qwen3-ASR oder Cohere mit GPU-Beschleunigung und SenseVoice Small oder Nemotron für reinen CPU-Betrieb',
          },
          {
            Punkt: 'Berechtigungen am Mac',
            'Was die Quellen sagen': 'Mikrofon- und Bedienungshilfen-Berechtigung laut FAQ',
          },
          {
            Punkt: 'Optionale KI-Glättung',
            'Was die Quellen sagen': 'Ollama auf Ihrem Rechner oder ein Online-Anbieter mit eigenem Konto oder Schlüssel',
          },
          {
            Punkt: 'Hardware-Minimum',
            'Was die Quellen sagen': 'Nicht veröffentlicht',
          },
        ],
        note: 'Es sind weder Mindest-RAM noch Mindest-CPU veröffentlicht; das Tempo auf Ihrem Rechner ist daher unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt von Website, FAQ oder README; nichts davon wurde getestet.**',
        ],
        items: [
          '**Tasten-Abläufe.** Verschiedene Tasten für verschiedene Modi, standardmäßig Alt rechts für leichte und Strg rechts für professionelle Glättung.',
          '**Sprachmodelle.** Whisper, SenseVoice, Parakeet, Qwen-ASR, Cohere und Nemotron, wobei beim ersten Start ein empfohlenes Modell gewählt wird.',
          '**KI-Modi.** Leichte Glättung, professionelle Glättung, Übersetzung, Meeting-Zusammenfassung und eigene Prompts, jeweils mit eigener Taste und eigenem Prompt.',
          '**Füllwörter entfernen.** Wörter wie „äh“ und „ähm“ verschwinden laut Website, bevor der Text den Cursor erreicht.',
          '**Sprachen.** Die Website nennt 99 oder mehr Sprachen und Dialekte, einschließlich gemischtem Chinesisch und Englisch.',
          '**Lokaler Verlauf.** Transkriptionen liegen in einer lokalen Datenbank auf Ihrem Rechner; laut FAQ wird ein Datenexport derzeit nicht unterstützt.',
          '**Audiodateien.** WAV, MP3, M4A, OGG und FLAC laut README ohne ffmpeg.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Website und README verlässt Audio nie Ihr Gerät und die Spracherkennung läuft lokal; das README ergänzt, standardmäßig werde kein Audio hochgeladen.** Die FAQ sagt, Transkriptionen würden lokal in einer Verlaufsdatenbank gespeichert.',
          'Der KI-Glättungsschritt ist die Ausnahme von „nichts verlässt Ihren Rechner“: Wenn Sie einen Online-Anbieter wie OpenAI oder Claude verbinden, wird der transkribierte Text dorthin gesendet, und die FAQ empfiehlt Ollama für die lokale Nutzung. Eine eigene Datenschutzseite haben wir nicht gefunden; die Aussagen hier stammen aus FAQ, README und Über-Seite.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Quellcode nicht im Detail gelesen und den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Windows- und Apple-Silicon-Mac-Nutzer**, die kostenloses Diktat mit lokalen Sprachmodellen und frei wählbaren Tasten möchten.',
          '**Menschen, die Ollama betreiben** und eine Textglättung wünschen, die auf ihrem Rechner bleibt.',
          '**Zweisprachig Schreibende**, da die Website gemischtes Diktat in Chinesisch und Englisch hervorhebt.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Es ist kein Benchmark veröffentlicht, und PromptQuorum hat keine Diktiertests durchgeführt.',
          '**Datenschutzangaben.** Die Aussagen zur lokalen Verarbeitung wurden nicht am Code oder Netzwerkverkehr geprüft, und eine Datenschutzseite wurde nicht gefunden.',
          '**Hardware-Bedarf.** Es sind weder Mindest-RAM noch Mindest-CPU oder -GPU veröffentlicht.',
          '**Reife.** Das Repository ist etwa sechs Monate alt und erhält häufige Releases, und die FAQ-Auszeichnung der Website ist uneinheitlich darin, welche Sprachmodelle unterstützt werden.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Desktop-App, die lokale Whisper- oder Parakeet-Texte per Tastenkürzel einfügt, auch unter Linux',
          },
          {
            App: '[Whispering](/de/power-local-llm/whispering-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Open-Source-Diktier-App mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl',
          },
          {
            App: '[VoiceTypr](/de/power-local-llm/voicetypr-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Einmalig bezahlt / AGPL-3.0',
            'Wichtigster Unterschied': 'Diktat für Mac und Windows mit lokalen Whisper- und Parakeet-Modellen und optionalen Cloud-Angeboten',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen in der jeweiligen Listung. Keine App wurde gegen Voconly getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Voconly ohne Internet?',
            a: 'Laut FAQ läuft die Spracherkennung lokal und funktioniert offline, sobald ein Modell geladen ist. Der KI-Glättungsschritt braucht Internet nur, wenn Sie einen Online-Anbieter verbinden. PromptQuorum hat es nicht offline getestet.',
          },
          {
            q: 'Sendet Voconly meine Stimme in die Cloud?',
            a: 'Die Website sagt, Audio verlasse nie Ihr Gerät. Der KI-Glättungsschritt ist davon getrennt: Bei einem Online-Anbieter geht der transkribierte Text, nicht das Audio, an diesen Anbieter.',
          },
          {
            q: 'Läuft Voconly auf einem Intel-Mac oder unter Linux?',
            a: 'Die Release-Dateien führen nur einen Windows-x64-Installer und ein macOS-Image für Apple Silicon auf, und das README führt Linux als nicht geplant.',
          },
          {
            q: 'Warum warnt Windows oder macOS vor Voconly?',
            a: 'Laut FAQ ist die App noch nicht über Apples Programm signiert, daher verlangt macOS beim ersten Start manuelles Vertrauen, und laut README zeigt Windows die Abfrage „Der Computer wurde durch Windows geschützt“.',
          },
          {
            q: 'Was ist die aktuelle Version von Voconly?',
            a: 'Das neueste Release auf GitHub ist [v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34), veröffentlicht am 21. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Voconly ist eine junge, schnell weiterentwickelte, kostenlose Diktier-App, die laut Hersteller lokal transkribiert und optional Text über Ollama oder Cloud-Anbieter glättet. Dagegen nennt die Startseite „100 % lokale Verarbeitung“, während laut FAQ die KI-Glättung Cloud-Anbieter nutzen kann; laut README und FAQ ist die App nicht von Apple signiert und Windows zeigt eine Schutzabfrage, unterstützt werden nur Windows und Macs mit Apple Silicon, ein Hardware-Minimum und eine Datenschutzseite wurden nicht gefunden, und keine Angabe wurde hier getestet. Nutzen Sie Ollama oder überspringen Sie den KI-Schritt, wenn der Text auf Ihrem Rechner bleiben muss, und probieren Sie zuerst ein kurzes Diktat.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Voconly-Website](https://www.voconly.com/en/) — Produktüberblick, geprüft am 26. Dezember 2026.',
          '[Voconly-FAQ](https://www.voconly.com/en/faq/) — KI-Dienste, Modelle, Installationswarnungen und Datenspeicherung.',
          '[Voconly-Über-Seite](https://www.voconly.com/en/about/) — wer es entwickelt und die Lizenz.',
          '[Voconly auf GitHub](https://github.com/xinkyle/Voconly) — README, MIT-Lizenz, Release v0.5.34 und offene Issues.',
          '[Voconly-Release v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) — Dateien und Notizen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Handy-Rezension](/de/power-local-llm/handy-review) — eine kostenlose Diktier-App für Mac, Windows und Linux.',
          '[Whispering-Rezension](/de/power-local-llm/whispering-review) — eine Open-Source-Diktier-App mit lokaler oder Cloud-Transkription.',
          '[VoiceTypr-Rezension](/de/power-local-llm/voicetypr-review) — eine kostenpflichtige Diktier-App für Mac und Windows mit lokalen Modellen.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Reseña de Voconly: dictado local y pulido en la nube opcional',
    seoTitle: 'Reseña de Voconly: dictado local, nube opcional, MIT',
    intro: 'Voconly es una app gratuita de dictado para Windows y Mac que, según su creador, transcribe la voz en local y después puede pulir el texto con un modelo de lenguaje. Esta reseña recoge su web, el README de GitHub, las preguntas frecuentes y las notas de versión, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Voconly, dictado gratuito con licencia MIT para Windows y Mac, transcribe en tu equipo, pero su pulido con IA puede usar la nube. Solo Apple Silicon.',
    twitterDescription: 'Voconly, dictado gratuito con licencia MIT para Windows y Mac, transcribe en tu equipo, pero su pulido con IA puede usar la nube. Solo Apple Silicon.',
    audience: 'Personas que quieren saber qué partes de Voconly se ejecutan en local y cuáles pueden llegar a un proveedor en la nube, qué sistemas admite, de qué avisan los instaladores y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Voconly',
    targetKeywords: [
      'reseña voconly',
      'voconly dictado',
      'voconly windows mac',
      'voconly.com',
      'voconly ollama pulido',
      'voconly voz a texto sin conexión',
      'voconly dictado por voz código abierto',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Voconly (versión 0.5.34, publicada el 21 de diciembre de 2026) es una app gratuita de dictado con licencia MIT para Windows y Mac con Apple Silicon que, según su creador, transcribe en local, mientras que su paso opcional de pulido con IA puede usar Ollama local o proveedores en la nube.** Todo lo que se describe sobre su comportamiento es afirmación del creador; PromptQuorum no lo probó.',
    quickAnswerTop: {
      es: {
        question: '¿Voconly mantiene todo en mi equipo?',
        answer: 'El reconocimiento de voz sí, según el creador: las preguntas frecuentes dicen que por ahora solo admite modelos de voz locales. El paso opcional de pulido con IA es aparte: puedes dirigirlo a Ollama local o a proveedores en la nube como OpenAI o Claude, y entonces el texto transcrito va a ese proveedor.',
        bullets: [
          'Hay instaladores solo para Windows (x64) y macOS con Apple Silicon; Linux figura como no previsto.',
          'Los modelos de voz se descargan aparte y pesan de 0,5 a 2 GB cada uno, según las preguntas frecuentes.',
          'Pulsar dos veces el atajo al final omite el paso de IA y escribe la transcripción en bruto.',
          'Según el README y las preguntas frecuentes, ambos sistemas muestran un aviso de seguridad al primer inicio, porque la app no está firmada por Apple y Windows muestra una pantalla de protección.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar Voconly',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Voconly?',
        anchor: 'what-is-voconly',
      },
      {
        label: 'Dónde conseguirla',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competidores y alternativas',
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
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Voconly es una app gratuita de dictado que, según su creador, convierte la voz en texto en tu propio equipo y después puede limpiar el texto con un modelo de lenguaje que elijas.',
          },
          {
            type: 'plain-terms',
            text: 'Según el creador, pulsas una tecla, hablas y el texto terminado aparece en el cursor; el paso de limpieza es opcional y puede ser local o en la nube.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.5.34 se publicó el 21 de diciembre de 2026, una de seis versiones desde el 10 de noviembre, y el repositorio data de julio de 2026; no se aplica aviso de proyecto abandonado.',
          'Plataformas: Windows (x64) y macOS con Apple Silicon; sin versión para Mac Intel y Linux no previsto.',
          'Modelos: Whisper, SenseVoice, Parakeet, Qwen-ASR y otros en local para la voz, y Ollama o proveedores en la nube para el paso opcional de pulido.',
          'Creador: un desarrollador independiente llamado Xing Yong según el README; las fuentes no dan dirección de empresa ni país.',
          'Base: web, README, preguntas frecuentes y notas de versión, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Voconly. Las afirmaciones sobre velocidad, precisión y privacidad son del propio creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Voconly',
        content: '**El paso de voz de Voconly es local, pero su paso de pulido con IA puede enviar tu texto transcrito a un proveedor en la nube; comprueba cuál conectas.**',
        items: [
          'Lo primero que debes saber: la página de inicio dice «100 % de procesamiento local», mientras que las [preguntas frecuentes](https://www.voconly.com/en/faq/) enumeran OpenAI, Anthropic Claude y otros proveedores en línea compatibles junto a Ollama para el paso de IA; según ellas, una pulsación sencilla al final ejecuta ese paso y una doble lo omite.',
          'Límite conocido: las versiones traen solo un instalador de Windows x64 y una imagen de macOS para Apple Silicon, y el [README](https://github.com/xinkyle/Voconly) indica que Linux no está previsto.',
          'Ojo: según el README y las preguntas frecuentes, la app no está firmada por Apple, así que Windows muestra «Windows protegió su PC» y macOS dice que el archivo está dañado o que no puede verificar al desarrollador, con una solución manual en el primer uso.',
          'Problemas conocidos: el 26 de diciembre de 2026 GitHub mostraba 20 elementos abiertos, entre ellos avisos de usuarios como el [issue 29](https://github.com/xinkyle/Voconly/issues/29), el texto reconocido que no se pega en un cuadro de diálogo.',
          'Alternativas: [Handy](/es/power-local-llm/handy-review), [Whispering](/es/power-local-llm/whispering-review) o [VoiceTypr](/es/power-local-llm/voicetypr-review).',
          'Qué aporta esta página: la separación entre voz local y pulido opcional en la nube, y los límites de plataforma e instalación en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Voconly.',
      },
      overview: {
        id: 'what-is-voconly',
        title: '¿Qué es Voconly?',
        content: [
          '**Voconly es una app de dictado de escritorio que, según su web, convierte la voz en texto en local y después puede refinar el texto hasta dejarlo listo.** Asignas teclas a modos como pulido ligero, pulido profesional, traducción, resumen de reunión o un prompt propio, pulsas la tecla, hablas y vuelves a pulsar; según el README, el resultado aparece en el cursor en cualquier app donde puedas escribir.',
          'El código está en GitHub como [xinkyle/Voconly](https://github.com/xinkyle/Voconly) con licencia MIT, y la web es [voconly.com](https://www.voconly.com/en/). El README y la página «Acerca de» atribuyen el proyecto a un desarrollador independiente, Xing Yong, que también publica como «老幸.AI». La web cita más de 6 modelos de voz y más de 15 proveedores de modelos de lenguaje.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Voconly se descarga de GitHub Releases, con un instalador por cada sistema compatible.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'Windows (x64)',
            'Cómo conseguirla': '[Voconly_0.5.34_x64-setup.exe](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_x64-setup.exe)',
          },
          {
            'Opción': 'Mac, Apple Silicon',
            'Cómo conseguirla': '[Voconly_0.5.34_aarch64.dmg](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_aarch64.dmg)',
          },
          {
            'Opción': 'Mac, Intel',
            'Cómo conseguirla': 'No hay versión en los archivos publicados',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirla': 'No previsto, según el README',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[voconly.com](https://www.voconly.com/en/)',
          },
          {
            'Opción': 'Preguntas frecuentes',
            'Cómo conseguirla': '[voconly.com/en/faq](https://www.voconly.com/en/faq/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirla': '[github.com/xinkyle/Voconly](https://github.com/xinkyle/Voconly)',
          },
        ],
        note: 'Versión revisada: 0.5.34, publicada el 21 de diciembre de 2026 según la página de la versión en GitHub, que era la última actualización upstream al comprobarlo. Los instaladores pesan unos 23 MB (Windows) y 25 MB (Mac) según los tamaños de los archivos; los modelos de voz de 0,5 a 2 GB se descargan aparte. Voconly es gratuito; PromptQuorum no descargó ni ejecutó los instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes indican Windows 10 u 11 y macOS con Apple Silicon; según las preguntas frecuentes, una tarjeta gráfica ayuda pero no es obligatoria.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'Windows 10 u 11, o macOS con Apple Silicon',
          },
          {
            Elemento: 'Modelos de voz',
            'Qué dicen las fuentes': 'Descarga única de 0,5 a 2 GB por modelo; después funciona sin conexión, según las preguntas frecuentes',
          },
          {
            Elemento: 'Tarjeta gráfica',
            'Qué dicen las fuentes': 'Opcional: las preguntas frecuentes sugieren Qwen3-ASR o Cohere con aceleración por GPU, y SenseVoice Small o Nemotron para uso solo con CPU',
          },
          {
            Elemento: 'Permisos en Mac',
            'Qué dicen las fuentes': 'Permisos de micrófono y accesibilidad, según las preguntas frecuentes',
          },
          {
            Elemento: 'Pulido con IA opcional',
            'Qué dicen las fuentes': 'Ollama en tu equipo, o un proveedor en línea con tu propia cuenta o clave',
          },
          {
            Elemento: 'Mínimo de hardware',
            'Qué dicen las fuentes': 'No publicado',
          },
        ],
        note: 'No se publica un mínimo de RAM ni de procesador, así que se desconoce la velocidad en tu equipo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo que sigue procede de la web, las preguntas frecuentes o el README; nada se ha probado.**',
        ],
        items: [
          '**Flujos por tecla.** Teclas distintas para modos distintos, con Alt derecho para el pulido ligero y Ctrl derecho para el pulido profesional por defecto.',
          '**Modelos de voz.** Whisper, SenseVoice, Parakeet, Qwen-ASR, Cohere y Nemotron, con un modelo recomendado que se elige en el primer inicio.',
          '**Modos de IA.** Pulido ligero, pulido profesional, traducción, resumen de reunión y prompts propios, cada uno con su atajo y su prompt.',
          '**Eliminación de muletillas.** Palabras como «eh» y «mmm» desaparecen antes de que el texto llegue al cursor, según la web.',
          '**Idiomas.** La web afirma 99 o más idiomas y dialectos, incluido chino e inglés mezclados.',
          '**Historial local.** Los registros de transcripción se guardan en una base de datos local en tu equipo; las preguntas frecuentes dicen que por ahora no se admite exportar datos.',
          '**Archivos de audio.** WAV, MP3, M4A, OGG y FLAC sin ffmpeg, según el README.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la web y el README, el audio nunca sale de tu dispositivo y el reconocimiento de voz se ejecuta en local; el README añade que por defecto no se sube audio.** Las preguntas frecuentes dicen que los registros de transcripción se guardan en local en una base de historial.',
          'El paso de pulido con IA es la excepción a «nada sale de tu equipo»: si conectas un proveedor en línea como OpenAI o Claude, el texto transcrito se le envía, y las preguntas frecuentes recomiendan Ollama para el uso local. No encontramos una página de privacidad propia; las afirmaciones de aquí proceden de las preguntas frecuentes, el README y la página «Acerca de».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en profundidad ni ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Windows y de Mac con Apple Silicon** que quieren dictado gratuito con modelos de voz locales y teclas a su elección.',
          '**Personas que usan Ollama** y quieren una limpieza de texto que se quede en su equipo.',
          '**Quienes escriben en dos idiomas**, ya que la web destaca el dictado mezclado de chino e inglés.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** No se publica ningún benchmark y PromptQuorum no hizo pruebas de dictado.',
          '**Declaraciones de privacidad.** Las afirmaciones de procesamiento local no se comprobaron en el código ni en el tráfico de red, y no se encontró una página de privacidad.',
          '**Necesidades de hardware.** No se publica un mínimo de RAM, CPU ni GPU.',
          '**Madurez.** El repositorio tiene unos seis meses y publica versiones con frecuencia, y el marcado de las preguntas frecuentes de la web es incoherente sobre qué modelos de voz admite.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de escritorio que pega transcripciones locales de Whisper o Parakeet con un atajo, también en Linux',
          },
          {
            App: '[Whispering](/es/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'App de dictado de código abierto con modelos locales o un servicio en la nube que elijas',
          },
          {
            App: '[VoiceTypr](/es/power-local-llm/voicetypr-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'Pago único / AGPL-3.0',
            'Diferencia clave': 'Dictado para Mac y Windows con modelos locales Whisper y Parakeet y opciones en la nube opcionales',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Voconly.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Voconly sin internet?',
            a: 'Según las preguntas frecuentes, el reconocimiento de voz se ejecuta en local y funciona sin conexión una vez descargado un modelo. El paso de pulido con IA solo necesita internet si conectas un proveedor en línea. PromptQuorum no lo probó sin conexión.',
          },
          {
            q: '¿Envía Voconly mi voz a la nube?',
            a: 'La web dice que el audio nunca sale de tu dispositivo. El paso de pulido con IA es aparte: con un proveedor en línea, lo que va a ese proveedor es el texto transcrito, no el audio.',
          },
          {
            q: '¿Funciona Voconly en un Mac Intel o en Linux?',
            a: 'Los archivos publicados incluyen solo un instalador de Windows x64 y una imagen de macOS para Apple Silicon, y el README indica que Linux no está previsto.',
          },
          {
            q: '¿Por qué Windows o macOS me avisan al instalar Voconly?',
            a: 'Según las preguntas frecuentes, la app aún no está firmada mediante el programa de Apple, así que macOS pide confiar manualmente en el primer uso, y según el README Windows muestra el aviso «Windows protegió su PC».',
          },
          {
            q: '¿Cuál es la última versión de Voconly?',
            a: 'La última versión en GitHub es la [v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34), publicada el 21 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Voconly es una app de dictado gratuita, joven y de evolución rápida que, según su creador, transcribe en local y añade un pulido opcional con Ollama o proveedores en la nube. En contra, la página de inicio dice «100 % de procesamiento local», mientras que según las preguntas frecuentes el pulido con IA puede usar proveedores en la nube; según el README y las preguntas frecuentes, la app no está firmada por Apple y Windows muestra una pantalla de protección, solo se admiten Windows y Mac con Apple Silicon, no se encontró un mínimo de hardware ni una página de privacidad y aquí no se probó ninguna de sus afirmaciones. Usa Ollama u omite el paso de IA si el texto debe quedarse en tu equipo, y prueba primero un dictado corto.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Voconly](https://www.voconly.com/en/) — resumen del producto, consultado el 26 de diciembre de 2026.',
          '[Preguntas frecuentes de Voconly](https://www.voconly.com/en/faq/) — servicios de IA, modelos, avisos de instalación y almacenamiento de datos.',
          '[Página «Acerca de» de Voconly](https://www.voconly.com/en/about/) — quién lo desarrolla y la licencia.',
          '[Voconly en GitHub](https://github.com/xinkyle/Voconly) — README, licencia MIT, versión v0.5.34 e incidencias abiertas.',
          '[Versión v0.5.34 de Voconly](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) — archivos y notas.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Handy](/es/power-local-llm/handy-review): una app gratuita de dictado para Mac, Windows y Linux.',
          '[Reseña de Whispering](/es/power-local-llm/whispering-review): una app de dictado de código abierto con transcripción local o en la nube.',
          '[Reseña de VoiceTypr](/es/power-local-llm/voicetypr-review): una app de dictado de pago para Mac y Windows con modelos locales.',
          '[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Avis sur Voconly : dictée locale, peaufinage cloud en option',
    seoTitle: 'Avis Voconly : dictée locale, cloud en option, MIT',
    intro: 'Voconly est une application gratuite de dictée pour Windows et Mac qui, selon son auteur, transcrit la voix en local puis peut peaufiner le texte avec un modèle de langage. Cet avis reprend son site, le README GitHub, la FAQ et les notes de version, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Voconly, dictée gratuite sous licence MIT pour Windows et Mac, transcrit sur votre ordinateur, mais le peaufinage IA peut passer par le cloud.',
    twitterDescription: 'Voconly, dictée gratuite sous licence MIT pour Windows et Mac, transcrit sur votre ordinateur, mais le peaufinage IA peut passer par le cloud.',
    audience: 'Personnes qui veulent savoir quelles parties de Voconly tournent en local et lesquelles peuvent joindre un fournisseur cloud, quels systèmes sont pris en charge, de quoi les installeurs avertissent et quelles affirmations les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Voconly',
    targetKeywords: [
      'avis voconly',
      'voconly dictée',
      'voconly windows mac',
      'voconly.com',
      'voconly ollama peaufinage',
      'voconly reconnaissance vocale hors ligne',
      'voconly saisie vocale open source',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Voconly (version 0.5.34, publiée le 21 décembre 2026) est une application de dictée gratuite sous licence MIT pour Windows et les Mac Apple Silicon qui, selon son auteur, transcrit en local, tandis que son étape facultative de peaufinage par IA peut utiliser Ollama en local ou des fournisseurs cloud.** Tout ce qui est décrit sur son comportement est l’affirmation de l’auteur ; PromptQuorum ne l’a pas testée.',
    quickAnswerTop: {
      fr: {
        question: 'Voconly garde-t-il tout sur mon ordinateur ?',
        answer: 'La reconnaissance vocale, oui, selon l’auteur : la FAQ dit que seuls des modèles vocaux locaux sont pris en charge pour l’instant. L’étape facultative de peaufinage par IA est distincte : vous pouvez la diriger vers Ollama en local ou vers des fournisseurs cloud comme OpenAI ou Claude, et le texte transcrit part alors chez ce fournisseur.',
        bullets: [
          'Des installeurs existent seulement pour Windows (x64) et macOS sur Apple Silicon ; Linux est indiqué comme non prévu.',
          'Les modèles vocaux se téléchargent à part et pèsent de 0,5 à 2 Go chacun, d’après la FAQ.',
          'Un double appui sur le raccourci à la fin saute l’étape IA et saisit la transcription brute.',
          'Selon le README et la FAQ, les deux systèmes affichent un avertissement de sécurité au premier lancement, car l’application n’est pas signée par Apple et Windows affiche une fenêtre de protection.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d’installer Voconly',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Voconly ?',
        anchor: 'what-is-voconly',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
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
        label: 'Lectures associées',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Voconly est une application de dictée gratuite qui, selon son auteur, transforme la voix en texte sur votre propre ordinateur et peut ensuite nettoyer le texte avec un modèle de langage de votre choix.',
          },
          {
            type: 'plain-terms',
            text: 'Selon l’auteur, vous appuyez sur une touche, vous parlez et le texte fini arrive au curseur ; l’étape de nettoyage est facultative et peut être locale ou cloud.',
          },
        ],
        items: [
          'Maintenance : la version 0.5.34 a été publiée le 21 décembre 2026, l’une des six versions depuis le 10 novembre, et le dépôt date de juillet 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Plateformes : Windows (x64) et macOS sur Apple Silicon ; pas de version pour Mac Intel et Linux non prévu.',
          'Modèles : Whisper, SenseVoice, Parakeet, Qwen-ASR et d’autres en local pour la voix, Ollama ou des fournisseurs cloud pour l’étape facultative de peaufinage.',
          'Auteur : un développeur indépendant nommé Xing Yong d’après le README ; les sources ne donnent ni adresse d’entreprise ni pays.',
          'Base : site, README, FAQ et notes de version, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Voconly. Les affirmations sur la vitesse, la précision et la confidentialité sont celles de l’auteur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Voconly',
        content: '**L’étape vocale de Voconly est locale, mais son étape de peaufinage par IA peut envoyer votre texte transcrit à un fournisseur cloud ; vérifiez lequel vous connectez.**',
        items: [
          'À savoir d’abord : la page d’accueil annonce « 100 % de traitement local », alors que la [FAQ](https://www.voconly.com/en/faq/) cite OpenAI, Anthropic Claude et d’autres fournisseurs en ligne compatibles à côté d’Ollama pour l’étape IA ; selon elle, un appui simple à la fin lance cette étape et un double appui la saute.',
          'Limite connue : les versions ne contiennent qu’un installeur Windows x64 et une image macOS pour Apple Silicon, et le [README](https://github.com/xinkyle/Voconly) indique que Linux n’est pas prévu.',
          'Prudence : selon le README et la FAQ, l’application n’est pas signée par Apple ; Windows affiche « Windows a protégé votre ordinateur » et macOS dit que le fichier est endommagé ou que le développeur ne peut pas être vérifié, avec un contournement manuel au premier usage.',
          'Problèmes connus : le 26 décembre 2026, GitHub listait 20 éléments ouverts, dont des signalements d’utilisateurs comme l’[issue 29](https://github.com/xinkyle/Voconly/issues/29), un texte reconnu qui ne se colle pas dans une boîte de dialogue.',
          'Alternatives : [Handy](/fr/power-local-llm/handy-review), [Whispering](/fr/power-local-llm/whispering-review) ou [VoiceTypr](/fr/power-local-llm/voicetypr-review).',
          'Ce qu’apporte cette page : la séparation entre voix locale et peaufinage cloud facultatif, et les limites de plateforme et d’installation au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Voconly.',
      },
      overview: {
        id: 'what-is-voconly',
        title: 'Qu’est-ce que Voconly ?',
        content: [
          '**Voconly est une application de dictée de bureau qui, selon son site, convertit la voix en texte en local et peut ensuite affiner le texte pour en faire un écrit abouti.** Vous associez des touches à des modes comme peaufinage léger, peaufinage professionnel, traduction, résumé de réunion ou prompt personnalisé, vous appuyez, vous parlez et vous réappuyez ; d’après le README, le résultat apparaît au curseur dans toute application où l’on peut écrire.',
          'Le code est sur GitHub sous le nom [xinkyle/Voconly](https://github.com/xinkyle/Voconly) avec la licence MIT, et le site est [voconly.com](https://www.voconly.com/en/). Le README et la page « À propos » créditent un développeur indépendant, Xing Yong, qui publie aussi sous le nom « 老幸.AI ». Le site annonce plus de 6 modèles vocaux et plus de 15 fournisseurs de modèles de langage.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Voconly se télécharge depuis GitHub Releases, avec un installeur par système pris en charge.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Windows (x64)',
            'Comment l’obtenir': '[Voconly_0.5.34_x64-setup.exe](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_x64-setup.exe)',
          },
          {
            Option: 'Mac, Apple Silicon',
            'Comment l’obtenir': '[Voconly_0.5.34_aarch64.dmg](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_aarch64.dmg)',
          },
          {
            Option: 'Mac, Intel',
            'Comment l’obtenir': 'Aucune version dans les fichiers publiés',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': 'Non prévu, selon le README',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[voconly.com](https://www.voconly.com/en/)',
          },
          {
            Option: 'FAQ',
            'Comment l’obtenir': '[voconly.com/en/faq](https://www.voconly.com/en/faq/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/xinkyle/Voconly](https://github.com/xinkyle/Voconly)',
          },
        ],
        note: 'Version examinée : 0.5.34, publiée le 21 décembre 2026 selon la page de version GitHub, qui était la dernière mise à jour amont au moment de la vérification. Les installeurs pèsent environ 23 Mo (Windows) et 25 Mo (Mac) d’après la taille des fichiers ; les modèles vocaux de 0,5 à 2 Go se téléchargent à part. Voconly est gratuit ; PromptQuorum n’a ni téléchargé ni exécuté les installeurs.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources indiquent Windows 10 ou 11 et macOS sur Apple Silicon ; selon la FAQ, une carte graphique aide mais n’est pas obligatoire.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'Windows 10 ou 11, ou macOS sur Apple Silicon',
          },
          {
            'Élément': 'Modèles vocaux',
            'Ce que disent les sources': 'Téléchargement unique de 0,5 à 2 Go par modèle ; ensuite utilisable hors ligne, selon la FAQ',
          },
          {
            'Élément': 'Carte graphique',
            'Ce que disent les sources': 'Facultative : la FAQ suggère Qwen3-ASR ou Cohere avec accélération GPU, et SenseVoice Small ou Nemotron pour un usage CPU seul',
          },
          {
            'Élément': 'Autorisations sur Mac',
            'Ce que disent les sources': 'Autorisations micro et accessibilité, selon la FAQ',
          },
          {
            'Élément': 'Peaufinage IA facultatif',
            'Ce que disent les sources': 'Ollama sur votre ordinateur, ou un fournisseur en ligne avec votre propre compte ou clé',
          },
          {
            'Élément': 'Minimum matériel',
            'Ce que disent les sources': 'Non publié',
          },
        ],
        note: 'Aucune configuration minimale de RAM ou de processeur n’est publiée ; la vitesse sur votre ordinateur est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient du site, de la FAQ ou du README ; rien n’a été testé.**',
        ],
        items: [
          '**Flux par touche.** Des touches différentes pour des modes différents, avec Alt droite pour le peaufinage léger et Ctrl droite pour le peaufinage professionnel par défaut.',
          '**Modèles vocaux.** Whisper, SenseVoice, Parakeet, Qwen-ASR, Cohere et Nemotron, avec un modèle recommandé choisi au premier lancement.',
          '**Modes IA.** Peaufinage léger, peaufinage professionnel, traduction, résumé de réunion et prompts personnalisés, chacun avec son raccourci et son prompt.',
          '**Suppression des tics de langage.** Des mots comme « euh » disparaissent avant que le texte n’atteigne le curseur, selon le site.',
          '**Langues.** Le site revendique 99 langues et dialectes ou plus, y compris le chinois et l’anglais mélangés.',
          '**Historique local.** Les transcriptions sont stockées dans une base locale sur votre ordinateur ; la FAQ dit que l’export des données n’est pas pris en charge pour l’instant.',
          '**Fichiers audio.** WAV, MP3, M4A, OGG et FLAC sans ffmpeg, selon le README.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le site et le README, l’audio ne quitte jamais votre appareil et la reconnaissance vocale s’exécute en local ; le README ajoute qu’aucun audio n’est envoyé par défaut.** La FAQ dit que les transcriptions sont stockées en local dans une base d’historique.',
          'L’étape de peaufinage par IA est l’exception à « rien ne quitte votre ordinateur » : si vous connectez un fournisseur en ligne comme OpenAI ou Claude, le texte transcrit lui est envoyé, et la FAQ recommande Ollama pour un usage local. Nous n’avons pas trouvé de page de confidentialité distincte ; les déclarations ici viennent de la FAQ, du README et de la page « À propos ».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’auteur, pas des résultats d’audit. PromptQuorum n’a pas lu le code source en détail ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Utilisateurs de Windows et de Mac Apple Silicon** qui veulent une dictée gratuite avec des modèles vocaux locaux et des touches au choix.',
          '**Personnes qui utilisent Ollama** et veulent un nettoyage de texte qui reste sur leur machine.',
          '**Rédacteurs bilingues**, puisque le site met en avant la dictée mêlant chinois et anglais.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Aucun benchmark n’est publié et PromptQuorum n’a fait aucun test de dictée.',
          '**Déclarations de confidentialité.** Les affirmations de traitement local n’ont pas été vérifiées dans le code ni dans le trafic réseau, et aucune page de confidentialité n’a été trouvée.',
          '**Besoins matériels.** Aucune configuration minimale de RAM, CPU ou GPU n’est publiée.',
          '**Maturité.** Le dépôt a environ six mois et publie souvent des versions, et le balisage de la FAQ du site est incohérent sur les modèles vocaux pris en charge.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            Application: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Application de bureau qui colle des transcriptions locales Whisper ou Parakeet via un raccourci, y compris sous Linux',
          },
          {
            Application: '[Whispering](/fr/power-local-llm/whispering-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Application de dictée open source avec modèles locaux ou service cloud de votre choix',
          },
          {
            Application: '[VoiceTypr](/fr/power-local-llm/voicetypr-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Paiement unique / AGPL-3.0',
            'Différence clé': 'Dictée pour Mac et Windows avec modèles locaux Whisper et Parakeet et options cloud facultatives',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; confirmez le prix, la licence et les plateformes actuels sur la fiche de chaque application. Aucune n’a été testée face à Voconly.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Voconly fonctionne-t-il sans internet ?',
            a: 'Selon la FAQ, la reconnaissance vocale s’exécute en local et fonctionne hors ligne une fois un modèle téléchargé. L’étape de peaufinage par IA n’a besoin d’internet que si vous connectez un fournisseur en ligne. PromptQuorum ne l’a pas testé hors ligne.',
          },
          {
            q: 'Voconly envoie-t-il ma voix dans le cloud ?',
            a: 'Le site dit que l’audio ne quitte jamais votre appareil. L’étape de peaufinage par IA est distincte : avec un fournisseur en ligne, c’est le texte transcrit, pas l’audio, qui part chez lui.',
          },
          {
            q: 'Voconly fonctionne-t-il sur un Mac Intel ou sous Linux ?',
            a: 'Les fichiers publiés ne comprennent qu’un installeur Windows x64 et une image macOS pour Apple Silicon, et le README indique que Linux n’est pas prévu.',
          },
          {
            q: 'Pourquoi Windows ou macOS m’avertit-il pour Voconly ?',
            a: 'Selon la FAQ, l’application n’est pas encore signée via le programme d’Apple, donc macOS demande une confiance manuelle au premier usage, et selon le README Windows affiche la fenêtre « Windows a protégé votre ordinateur ».',
          },
          {
            q: 'Quelle est la dernière version de Voconly ?',
            a: 'La dernière version sur GitHub est la [v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34), publiée le 21 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Voconly est une application de dictée gratuite, jeune et en évolution rapide qui, selon son auteur, transcrit en local et ajoute un peaufinage facultatif via Ollama ou des fournisseurs cloud. En contrepartie, la page d’accueil annonce « 100 % de traitement local », alors que, selon la FAQ, le peaufinage par IA peut utiliser des fournisseurs cloud ; selon le README et la FAQ, l’application n’est pas signée par Apple et Windows affiche une fenêtre de protection, seuls Windows et les Mac Apple Silicon sont pris en charge, ni minimum matériel ni page de confidentialité n’ont été trouvés et aucune affirmation n’a été testée ici. Utilisez Ollama ou sautez l’étape IA si le texte doit rester sur votre ordinateur, et essayez d’abord une courte dictée.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Voconly](https://www.voconly.com/en/) — présentation du produit, consulté le 26 décembre 2026.',
          '[FAQ de Voconly](https://www.voconly.com/en/faq/) — services IA, modèles, avertissements d’installation et stockage des données.',
          '[Page « À propos » de Voconly](https://www.voconly.com/en/about/) — qui le développe et la licence.',
          '[Voconly sur GitHub](https://github.com/xinkyle/Voconly) — README, licence MIT, version v0.5.34 et signalements ouverts.',
          '[Version v0.5.34 de Voconly](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) — fichiers et notes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Handy](/fr/power-local-llm/handy-review) — une application de dictée gratuite pour Mac, Windows et Linux.',
          '[Avis sur Whispering](/fr/power-local-llm/whispering-review) — une application de dictée open source avec transcription locale ou cloud.',
          '[Avis sur VoiceTypr](/fr/power-local-llm/voicetypr-review) — une application de dictée payante pour Mac et Windows avec modèles locaux.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Voconlyレビュー：音声認識はローカル、整文はクラウドも可',
    seoTitle: 'Voconlyレビュー：ローカル音声入力、整文はクラウドも',
    intro: 'Voconlyは、開発者によると音声をローカルで文字起こしし、その後に言語モデルで文章を整えることもできる、WindowsとMac向けの無料音声入力アプリです。このレビューは2026年12月26日に確認した公式サイト、GitHubのREADME、FAQ、リリースノートに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: '無料のMIT音声入力Voconlyは、Windows・Macで音声をパソコン上で文字起こししますが、AI整文はクラウドも使えます。Apple Siliconのみ、Apple署名なし。',
    twitterDescription: '無料のMIT音声入力Voconlyは、Windows・Macで音声をパソコン上で文字起こししますが、AI整文はクラウドも使えます。Apple Siliconのみ、Apple署名なし。',
    audience: 'Voconlyのどの部分がローカルで動き、どの部分がクラウド事業者に届き得るか、対応OS、インストーラーの警告、情報源で確認できていない点を知りたい人。',
    readTime: '約7分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Voconly レビュー',
    targetKeywords: [
      'Voconly レビュー',
      'Voconly 音声入力',
      'Voconly Windows Mac',
      'voconly.com',
      'Voconly Ollama 整文',
      'Voconly オフライン 文字起こし',
      'Voconly オープンソース',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Voconly（バージョン0.5.34、2026年12月21日公開）は、WindowsとApple Silicon Mac向けのMITライセンスの無料音声入力アプリで、開発者によるとローカルで文字起こしし、任意のAI整文ではローカルのOllamaまたはクラウドを使えます。** 動作に関する記述はすべて開発者自身の説明であり、PromptQuorumは検証していません。',
    quickAnswerTop: {
      ja: {
        question: 'Voconlyはすべてを自分のパソコン内で処理しますか？',
        answer: '開発者によると音声認識はそうです。FAQでは現在はローカルの音声モデルのみ対応としています。任意のAI整文は別で、ローカルのOllamaにもOpenAIやClaudeなどのクラウドにも向けられ、クラウドを選ぶと文字起こし後のテキストがその事業者に送られます。',
        bullets: [
          'インストーラーはWindows（x64）とApple SiliconのmacOS向けのみで、Linuxは対応予定なしとされています。',
          'FAQによると、音声モデルは別途ダウンロードし、1つあたり0.5〜2GBです。',
          '終了時にショートカットをダブルタップするとAI処理を省き、生の文字起こしが入力されます。',
          'READMEとFAQによると、アプリはAppleの署名がなくWindowsも保護画面を表示するため、どちらのOSでも初回起動時にセキュリティ警告が出ます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'Voconlyをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Voconlyとは？',
        anchor: 'what-is-voconly',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総評',
        anchor: 'verdict',
      },
      {
        label: '情報源',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Voconlyは、開発者によると音声を自分のパソコン上でテキストに変換し、その後に好みの言語モデルで文章を整えられる無料の音声入力アプリです。',
          },
          {
            type: 'plain-terms',
            text: '開発者によると、キーを押して話すと完成した文章がカーソル位置に入ります。整文は任意で、ローカルでもクラウドでも動かせます。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.5.34は2026年12月21日の公開で、11月10日以降6回目のリリースです。リポジトリは2026年7月に作成されており、放置プロジェクトの警告は該当しません。',
          '対応OS：Windows（x64）とApple SiliconのmacOS。Intel Mac向けビルドはなく、Linuxは対応予定なしです。',
          'モデル：音声はローカルのWhisper、SenseVoice、Parakeet、Qwen-ASRなど、任意の整文はOllamaまたはクラウド事業者。',
          '開発者：READMEでは個人開発者のXing Yong氏。情報源に会社の住所や国の記載はありません。',
          '根拠：2026年12月26日に確認した公式サイト、README、FAQ、リリースノート。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはVoconlyをインストール、実行、計測していません。速度、精度、プライバシーに関する記述は開発者自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Voconlyをインストールする前に',
        content: '**Voconlyの音声処理はローカルですが、AI整文では文字起こしのテキストがクラウド事業者に送られる場合があるため、接続先を確認してください。**',
        items: [
          'まず知っておきたい点：トップページは「100%ローカル処理」としていますが、[FAQ](https://www.voconly.com/en/faq/)ではAI処理の対象としてOllamaのほかOpenAI、Anthropic Claude、互換のオンライン事業者が挙げられています。FAQによると、終了時のシングルタップでこの処理が走り、ダブルタップで省略されます。',
          '既知の制限：リリースにはWindows x64のインストーラーとApple Silicon向けmacOSイメージしかなく、[README](https://github.com/xinkyle/Voconly)はLinuxを対応予定なしとしています。',
          '注意点：READMEとFAQによると、アプリはAppleの署名がなく、Windowsは「Windowsによって PC が保護されました」と表示し、macOSはファイルが壊れている、または開発元を確認できないと表示するため、初回は手動で回避する必要があります。',
          '既知の問題：2026年12月26日時点でGitHubには未解決の項目が20件あり、認識したテキストがダイアログボックスに貼り付けられないという[issue 29](https://github.com/xinkyle/Voconly/issues/29)などのユーザー報告が含まれます。',
          '代替：[Handy](/ja/power-local-llm/handy-review)、[Whispering](/ja/power-local-llm/whispering-review)、[VoiceTypr](/ja/power-local-llm/voicetypr-review)。',
          'このページが加えるもの：ローカルの音声処理と任意のクラウド整文の区別、対応OSとインストールの制限を一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはVoconlyをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-voconly',
        title: 'Voconlyとは？',
        content: [
          '**Voconlyはデスクトップ向けの音声入力アプリで、公式サイトによると音声をローカルでテキストに変換し、そのテキストを仕上がった文章に整えることもできます。** 軽い整文、プロ向け整文、翻訳、会議まとめ、独自プロンプトなどのモードにキーを割り当て、キーを押して話し、もう一度押します。READMEによると、結果は文字入力できるどのアプリでもカーソル位置に入ります。',
          'コードはMITライセンスでGitHubの[xinkyle/Voconly](https://github.com/xinkyle/Voconly)に公開され、サイトは[voconly.com](https://www.voconly.com/en/)です。READMEと紹介ページは個人開発者のXing Yong氏（「老幸.AI」名義でも発信）を挙げています。サイトは6種類以上の音声モデルと15社以上の言語モデル事業者を挙げています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**VoconlyはGitHub Releasesからダウンロードし、対応OSごとに1つのインストーラーがあります。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'Windows（x64）',
            '入手先': '[Voconly_0.5.34_x64-setup.exe](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_x64-setup.exe)',
          },
          {
            '方法': 'Mac、Apple Silicon',
            '入手先': '[Voconly_0.5.34_aarch64.dmg](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_aarch64.dmg)',
          },
          {
            '方法': 'Mac、Intel',
            '入手先': 'リリースファイルにビルドの記載なし',
          },
          {
            '方法': 'Linux',
            '入手先': 'READMEでは対応予定なし',
          },
          {
            '方法': '公式サイト',
            '入手先': '[voconly.com](https://www.voconly.com/en/)',
          },
          {
            '方法': 'FAQ',
            '入手先': '[voconly.com/en/faq](https://www.voconly.com/en/faq/)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[github.com/xinkyle/Voconly](https://github.com/xinkyle/Voconly)',
          },
        ],
        note: '確認したバージョン：0.5.34。GitHubのリリースページによると2026年12月21日公開で、確認時点の最新のアップストリーム更新です。アセットのサイズはインストーラーがWindowsで約23MB、Macで約25MBで、0.5〜2GBの音声モデルは別途ダウンロードします。Voconlyは無料で、PromptQuorumはインストーラーをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源が挙げる対応環境はWindows 10または11とApple SiliconのmacOSで、FAQによるとグラフィックスカードは助けになりますが必須ではありません。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記述': 'Windows 10または11、あるいはApple SiliconのmacOS',
          },
          {
            '項目': '音声モデル',
            '情報源の記述': 'モデルごとに0.5〜2GBを一度ダウンロード。FAQによるとその後はオフラインで動作',
          },
          {
            '項目': 'グラフィックスカード',
            '情報源の記述': '任意：FAQはGPU加速ならQwen3-ASRやCohere、CPUのみならSenseVoice SmallやNemotronを勧めています',
          },
          {
            '項目': 'Macの権限',
            '情報源の記述': 'FAQによるとマイクとアクセシビリティの権限',
          },
          {
            '項目': '任意のAI整文',
            '情報源の記述': 'お使いのパソコン上のOllama、または自分のアカウントやキーで使うオンライン事業者',
          },
          {
            '項目': '最小ハードウェア',
            '情報源の記述': '公開なし',
          },
        ],
        note: '最小RAMやCPUは公開されていないため、お使いのパソコンでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイト、FAQ、READMEの記述で、テストはしていません。**',
        ],
        items: [
          '**キーごとのワークフロー。** モードごとに別のキーを割り当て、既定では右Altが軽い整文、右Ctrlがプロ向け整文です。',
          '**音声モデル。** Whisper、SenseVoice、Parakeet、Qwen-ASR、Cohere、Nemotron。初回起動時に推奨モデルが選ばれます。',
          '**AIモード。** 軽い整文、プロ向け整文、翻訳、会議まとめ、独自プロンプトで、それぞれ専用のショートカットとプロンプトを持ちます。',
          '**フィラー除去。** サイトによると「えーと」などの言いよどみはテキストがカーソルに届く前に取り除かれます。',
          '**言語。** サイトは中国語と英語の混在を含む99以上の言語と方言をうたっています。',
          '**ローカル履歴。** 文字起こしの記録はパソコン内のローカルデータベースに保存され、FAQによるとデータのエクスポートは現在未対応です。',
          '**音声ファイル。** READMEによるとWAV、MP3、M4A、OGG、FLACをffmpegなしで扱えます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**公式サイトとREADMEによると、音声はデバイスの外に出ず、音声認識はローカルで動作します。READMEは、既定では音声をアップロードしないとも述べています。** FAQによると、文字起こしの記録はローカルの履歴データベースに保存されます。',
          'AI整文は「何もパソコンの外に出ない」の例外です。OpenAIやClaudeなどのオンライン事業者を接続すると文字起こしのテキストがそこへ送られ、FAQはローカル利用にはOllamaを勧めています。独立したプライバシーポリシーのページは見つかっておらず、ここでの記述はFAQ、README、紹介ページによるものです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**WindowsまたはApple Silicon Macのユーザー**で、ローカルの音声モデルと好みのキー割り当てを使う無料の音声入力が欲しい人。',
          '**Ollamaを使っている人**で、文章の整形も手元のパソコン内で済ませたい人。',
          '**二言語で書く人**。サイトは中国語と英語が混ざる音声入力を特長に挙げています。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** ベンチマークは公開されておらず、PromptQuorumは音声入力のテストをしていません。',
          '**プライバシーの記述。** ローカル処理の主張はコードやネットワーク通信で確認しておらず、プライバシーポリシーのページも見つかっていません。',
          '**必要なハードウェア。** 最小RAM、CPU、GPUは公開されていません。',
          '**成熟度。** リポジトリは約6か月で頻繁にリリースされており、サイトのFAQマークアップは対応する音声モデルについて一貫していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'ローカルのWhisperやParakeetの文字起こしをショートカットで貼り付けるデスクトップアプリで、Linuxにも対応',
          },
          {
            'アプリ': '[Whispering](/ja/power-local-llm/whispering-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'ローカルモデルまたは選んだクラウドサービスを使えるオープンソースの音声入力アプリ',
          },
          {
            'アプリ': '[VoiceTypr](/ja/power-local-llm/voicetypr-review)',
            '対応OS': 'Mac、Windows',
            '価格／ライセンス': '買い切り（有料）／AGPL-3.0',
            '主な違い': 'ローカルのWhisperとParakeetモデルを使い、クラウドは任意のMacとWindows向け音声入力',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応OSは各アプリの掲載ページで確認してください。Voconlyとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Voconlyはインターネットなしで使えますか？',
            a: 'FAQによると、音声認識はローカルで動作し、モデルをダウンロードした後はオフラインで使えます。AI整文でオンライン事業者を接続した場合のみインターネットが必要です。PromptQuorumはオフラインでテストしていません。',
          },
          {
            q: 'Voconlyは私の音声をクラウドに送りますか？',
            a: '公式サイトは音声がデバイスの外に出ないとしています。AI整文は別で、オンライン事業者を使う場合に送られるのは音声ではなく文字起こしのテキストです。',
          },
          {
            q: 'VoconlyはIntel MacやLinuxで動きますか？',
            a: 'リリースファイルにはWindows x64のインストーラーとApple Silicon向けmacOSイメージしかなく、READMEはLinuxを対応予定なしとしています。',
          },
          {
            q: 'なぜWindowsやmacOSはVoconlyについて警告するのですか？',
            a: 'FAQによると、アプリはまだAppleのプログラムで署名されていないため、macOSは初回に手動での許可を求めます。READMEによるとWindowsは保護画面を表示します。',
          },
          {
            q: 'Voconlyの最新バージョンは？',
            a: 'GitHubの最新リリースは[v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34)で、2026年12月21日に公開されました。2026年12月26日に確認。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Voconlyは、開発者によるとローカルで文字起こしし、任意でOllamaやクラウド事業者による整文を加える、若くて更新の速い無料の音声入力アプリです。一方で、トップページは「100%ローカル処理」としていますが、FAQによるとAI整文ではクラウド事業者も使え、READMEとFAQによるとアプリにはAppleの署名がなくWindowsは保護画面を表示し、対応はWindowsとApple Silicon Macのみ、最小ハードウェア要件もプライバシーポリシーのページも見つからず、主張はここでは検証していません。文章を手元に留めたいならOllamaを使うかAI処理を省き、まず短い音声入力で試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Voconly公式サイト](https://www.voconly.com/en/) — 製品概要。2026年12月26日確認。',
          '[VoconlyのFAQ](https://www.voconly.com/en/faq/) — AIサービス、モデル、インストール時の警告、データの保存先。',
          '[Voconlyの紹介ページ](https://www.voconly.com/en/about/) — 開発者とライセンス。',
          '[GitHubのVoconly](https://github.com/xinkyle/Voconly) — README、MITライセンス、リリースv0.5.34、未解決のissue。',
          '[Voconlyリリースv0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) — ファイルとリリースノート。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Handyレビュー](/ja/power-local-llm/handy-review) — Mac、Windows、Linux向けの無料音声入力アプリ。',
          '[Whisperingレビュー](/ja/power-local-llm/whispering-review) — ローカルまたはクラウドで文字起こしできるオープンソースの音声入力アプリ。',
          '[VoiceTyprレビュー](/ja/power-local-llm/voicetypr-review) — ローカルモデルを使う、MacとWindows向けの有料音声入力アプリ。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Análise do Voconly: ditado local e refinamento na nuvem opcional',
    seoTitle: 'Análise do Voconly: ditado local, nuvem opcional',
    intro: 'O Voconly é um app gratuito de ditado para Windows e Mac que, segundo o criador, transcreve a voz localmente e depois pode refinar o texto com um modelo de linguagem. Esta análise reflete o site, o README do GitHub, o FAQ e as notas de versão, lidos em 26 de dezembro de 2026; o PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O Voconly, ditado gratuito com licença MIT para Windows e Mac, transcreve no seu computador, mas o refinamento com IA pode usar a nuvem. Só Apple Silicon.',
    twitterDescription: 'O Voconly, ditado gratuito com licença MIT para Windows e Mac, transcreve no seu computador, mas o refinamento com IA pode usar a nuvem. Só Apple Silicon.',
    audience: 'Pessoas que querem saber quais partes do Voconly rodam localmente e quais podem chegar a um provedor na nuvem, quais sistemas ele atende, o que os instaladores avisam e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Voconly',
    targetKeywords: [
      'análise voconly',
      'voconly ditado',
      'voconly windows mac',
      'voconly.com',
      'voconly ollama refinamento',
      'voconly voz para texto offline',
      'voconly ditado por voz código aberto',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Voconly (versão 0.5.34, lançada em 21 de dezembro de 2026) é um app gratuito de ditado, com licença MIT, para Windows e Macs com Apple Silicon que, segundo o criador, transcreve localmente, enquanto a etapa opcional de refinamento com IA pode usar o Ollama local ou provedores na nuvem.** Tudo o que se descreve sobre o comportamento é afirmação do criador; o PromptQuorum não o testou.',
    quickAnswerTop: {
      pt: {
        question: 'O Voconly mantém tudo no meu computador?',
        answer: 'O reconhecimento de voz sim, segundo o criador: o FAQ diz que por ora só há suporte a modelos de voz locais. A etapa opcional de refinamento com IA é separada: você pode apontá-la para o Ollama local ou para provedores na nuvem como OpenAI ou Claude, e então o texto transcrito vai para esse provedor.',
        bullets: [
          'Há instaladores só para Windows (x64) e macOS com Apple Silicon; o Linux consta como não planejado.',
          'Os modelos de voz são baixados à parte e têm de 0,5 a 2 GB cada, segundo o FAQ.',
          'Tocar duas vezes no atalho no fim pula a etapa de IA e digita a transcrição bruta.',
          'Segundo o README e o FAQ, os dois sistemas mostram um aviso de segurança na primeira abertura, pois o app não é assinado pela Apple e o Windows mostra uma tela de proteção.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar o Voconly',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Voconly?',
        anchor: 'what-is-voconly',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leituras relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Voconly é um app gratuito de ditado que, segundo o criador, converte voz em texto no seu próprio computador e depois pode limpar o texto com um modelo de linguagem à sua escolha.',
          },
          {
            type: 'plain-terms',
            text: 'Segundo o criador, você aperta uma tecla, fala e o texto pronto cai no cursor; a etapa de limpeza é opcional e pode ser local ou na nuvem.',
          },
        ],
        items: [
          'Manutenção: a versão 0.5.34 foi lançada em 21 de dezembro de 2026, uma de seis versões desde 10 de novembro, e o repositório é de julho de 2026; não se aplica aviso de projeto abandonado.',
          'Plataformas: Windows (x64) e macOS com Apple Silicon; sem versão para Mac Intel e Linux não planejado.',
          'Modelos: Whisper, SenseVoice, Parakeet, Qwen-ASR e outros localmente para a voz, e Ollama ou provedores na nuvem para a etapa opcional de refinamento.',
          'Criador: um desenvolvedor independente chamado Xing Yong segundo o README; as fontes não informam endereço de empresa nem país.',
          'Base: site, README, FAQ e notas de versão, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou, executou nem mediu o Voconly. As afirmações sobre velocidade, precisão e privacidade são do próprio criador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Voconly',
        content: '**A etapa de voz do Voconly é local, mas a etapa de refinamento com IA pode enviar seu texto transcrito a um provedor na nuvem; confira qual você conecta.**',
        items: [
          'O que saber primeiro: a página inicial diz “100% de processamento local”, enquanto o [FAQ](https://www.voconly.com/en/faq/) lista OpenAI, Anthropic Claude e outros provedores online compatíveis ao lado do Ollama para a etapa de IA; segundo o FAQ, um toque simples no fim executa essa etapa e um toque duplo a pula.',
          'Limite conhecido: as versões trazem só um instalador Windows x64 e uma imagem macOS para Apple Silicon, e o [README](https://github.com/xinkyle/Voconly) lista o Linux como não planejado.',
          'Cuidado: segundo o README e o FAQ, o app não é assinado pela Apple; o Windows mostra “O Windows protegeu o computador” e o macOS diz que o arquivo está danificado ou que o desenvolvedor não pode ser verificado, com um contorno manual no primeiro uso.',
          'Problemas conhecidos: em 26 de dezembro de 2026 o GitHub listava 20 itens abertos, entre eles relatos de usuários como a [issue 29](https://github.com/xinkyle/Voconly/issues/29), texto reconhecido que não cola em uma caixa de diálogo.',
          'Alternativas: [Handy](/pt/power-local-llm/handy-review), [Whispering](/pt/power-local-llm/whispering-review) ou [VoiceTypr](/pt/power-local-llm/voicetypr-review).',
          'O que esta página acrescenta: a separação entre voz local e refinamento opcional na nuvem, e os limites de plataforma e instalação em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; o PromptQuorum não instalou nem testou o Voconly.',
      },
      overview: {
        id: 'what-is-voconly',
        title: 'O que é o Voconly?',
        content: [
          '**O Voconly é um app de ditado para desktop que, segundo o site, converte voz em texto localmente e depois pode refinar o texto até virar um escrito pronto.** Você associa teclas a modos como refinamento leve, refinamento profissional, tradução, resumo de reunião ou um prompt próprio, aperta a tecla, fala e aperta de novo; segundo o README, o resultado aparece no cursor em qualquer app onde você possa digitar.',
          'O código está no GitHub como [xinkyle/Voconly](https://github.com/xinkyle/Voconly) sob a licença MIT, e o site é [voconly.com](https://www.voconly.com/en/). O README e a página “Sobre” atribuem o projeto a um desenvolvedor independente, Xing Yong, que também publica como “老幸.AI”. O site cita mais de 6 modelos de voz e mais de 15 provedores de modelos de linguagem.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Voconly é baixado do GitHub Releases, com um instalador por sistema compatível.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Windows (x64)',
            'Como obter': '[Voconly_0.5.34_x64-setup.exe](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_x64-setup.exe)',
          },
          {
            'Opção': 'Mac, Apple Silicon',
            'Como obter': '[Voconly_0.5.34_aarch64.dmg](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_aarch64.dmg)',
          },
          {
            'Opção': 'Mac, Intel',
            'Como obter': 'Nenhuma versão nos arquivos publicados',
          },
          {
            'Opção': 'Linux',
            'Como obter': 'Não planejado, segundo o README',
          },
          {
            'Opção': 'Site',
            'Como obter': '[voconly.com](https://www.voconly.com/en/)',
          },
          {
            'Opção': 'FAQ',
            'Como obter': '[voconly.com/en/faq](https://www.voconly.com/en/faq/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/xinkyle/Voconly](https://github.com/xinkyle/Voconly)',
          },
        ],
        note: 'Versão analisada: 0.5.34, lançada em 21 de dezembro de 2026 segundo a página de versão do GitHub, que era a atualização upstream mais recente na verificação. Os instaladores têm cerca de 23 MB (Windows) e 25 MB (Mac) pelos tamanhos dos arquivos; os modelos de voz de 0,5 a 2 GB são baixados à parte. O Voconly é gratuito; o PromptQuorum não baixou nem executou os instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes indicam Windows 10 ou 11 e macOS com Apple Silicon; segundo o FAQ, uma placa de vídeo ajuda, mas não é obrigatória.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'Windows 10 ou 11, ou macOS com Apple Silicon',
          },
          {
            Item: 'Modelos de voz',
            'O que dizem as fontes': 'Download único de 0,5 a 2 GB por modelo; depois funciona offline, segundo o FAQ',
          },
          {
            Item: 'Placa de vídeo',
            'O que dizem as fontes': 'Opcional: o FAQ sugere Qwen3-ASR ou Cohere com aceleração por GPU, e SenseVoice Small ou Nemotron para uso só com CPU',
          },
          {
            Item: 'Permissões no Mac',
            'O que dizem as fontes': 'Permissões de microfone e acessibilidade, segundo o FAQ',
          },
          {
            Item: 'Refinamento com IA opcional',
            'O que dizem as fontes': 'Ollama no seu computador, ou um provedor online com sua própria conta ou chave',
          },
          {
            Item: 'Mínimo de hardware',
            'O que dizem as fontes': 'Não publicado',
          },
        ],
        note: 'Não há mínimo publicado de RAM nem de processador, então a velocidade no seu computador é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site, do FAQ ou do README; nada foi testado.**',
        ],
        items: [
          '**Fluxos por tecla.** Teclas diferentes para modos diferentes, com Alt direito para o refinamento leve e Ctrl direito para o refinamento profissional por padrão.',
          '**Modelos de voz.** Whisper, SenseVoice, Parakeet, Qwen-ASR, Cohere e Nemotron, com um modelo recomendado escolhido na primeira abertura.',
          '**Modos de IA.** Refinamento leve, refinamento profissional, tradução, resumo de reunião e prompts próprios, cada um com seu atalho e seu prompt.',
          '**Remoção de vícios de fala.** Palavras como “hum” e “é” somem antes de o texto chegar ao cursor, segundo o site.',
          '**Idiomas.** O site afirma 99 ou mais idiomas e dialetos, incluindo chinês e inglês misturados.',
          '**Histórico local.** Os registros de transcrição ficam em um banco de dados local no seu computador; o FAQ diz que a exportação de dados não é suportada por enquanto.',
          '**Arquivos de áudio.** WAV, MP3, M4A, OGG e FLAC sem ffmpeg, segundo o README.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o site e o README, o áudio nunca sai do seu dispositivo e o reconhecimento de voz roda localmente; o README acrescenta que, por padrão, nenhum áudio é enviado.** O FAQ diz que os registros de transcrição ficam armazenados localmente em um banco de histórico.',
          'A etapa de refinamento com IA é a exceção a “nada sai do seu computador”: se você conectar um provedor online como OpenAI ou Claude, o texto transcrito é enviado a ele, e o FAQ recomenda o Ollama para uso local. Não encontramos uma página de privacidade própria; as declarações aqui vêm do FAQ, do README e da página “Sobre”.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria. O PromptQuorum não leu o código-fonte em profundidade nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Windows e de Mac com Apple Silicon** que querem ditado gratuito com modelos de voz locais e teclas à escolha.',
          '**Pessoas que usam o Ollama** e querem uma limpeza de texto que fique na própria máquina.',
          '**Quem escreve em dois idiomas**, já que o site destaca o ditado misto de chinês e inglês.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** Nenhum benchmark é publicado e o PromptQuorum não fez testes de ditado.',
          '**Declarações de privacidade.** As afirmações de processamento local não foram conferidas no código nem no tráfego de rede, e nenhuma página de privacidade foi encontrada.',
          '**Necessidades de hardware.** Não há mínimo publicado de RAM, CPU ou GPU.',
          '**Maturidade.** O repositório tem cerca de seis meses e lança versões com frequência, e a marcação do FAQ do site é inconsistente sobre quais modelos de voz ele suporta.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de desktop que cola transcrições locais de Whisper ou Parakeet por atalho, inclusive no Linux',
          },
          {
            App: '[Whispering](/pt/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'App de ditado de código aberto com modelos locais ou um serviço na nuvem à sua escolha',
          },
          {
            App: '[VoiceTypr](/pt/power-local-llm/voicetypr-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pagamento único / AGPL-3.0',
            'Diferença principal': 'Ditado para Mac e Windows com modelos locais Whisper e Parakeet e opções de nuvem opcionais',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o Voconly.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Voconly funciona sem internet?',
            a: 'Segundo o FAQ, o reconhecimento de voz roda localmente e funciona offline depois de baixado um modelo. A etapa de refinamento com IA só precisa de internet se você conectar um provedor online. O PromptQuorum não o testou offline.',
          },
          {
            q: 'O Voconly envia minha voz para a nuvem?',
            a: 'O site diz que o áudio nunca sai do seu dispositivo. A etapa de refinamento com IA é separada: com um provedor online, o que vai para ele é o texto transcrito, não o áudio.',
          },
          {
            q: 'O Voconly roda em um Mac Intel ou no Linux?',
            a: 'Os arquivos publicados incluem só um instalador Windows x64 e uma imagem macOS para Apple Silicon, e o README lista o Linux como não planejado.',
          },
          {
            q: 'Por que o Windows ou o macOS me avisam ao instalar o Voconly?',
            a: 'Segundo o FAQ, o app ainda não é assinado pelo programa da Apple, então o macOS pede confiança manual no primeiro uso, e segundo o README o Windows mostra a tela “O Windows protegeu o computador”.',
          },
          {
            q: 'Qual é a versão mais recente do Voconly?',
            a: 'A versão mais recente no GitHub é a [v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34), lançada em 21 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Voconly é um app de ditado gratuito, jovem e de evolução rápida que, segundo o criador, transcreve localmente e adiciona um refinamento opcional via Ollama ou provedores na nuvem. Em contrapartida, a página inicial diz “100% de processamento local”, enquanto, segundo o FAQ, o refinamento com IA pode usar provedores na nuvem; segundo o README e o FAQ, o app não é assinado pela Apple e o Windows mostra uma tela de proteção, só há suporte a Windows e Macs com Apple Silicon, não se encontrou mínimo de hardware nem página de privacidade, e nenhuma afirmação foi testada aqui. Use o Ollama ou pule a etapa de IA se o texto precisa ficar no seu computador, e experimente primeiro um ditado curto.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Voconly](https://www.voconly.com/en/) — resumo do produto, consultado em 26 de dezembro de 2026.',
          '[FAQ do Voconly](https://www.voconly.com/en/faq/) — serviços de IA, modelos, avisos de instalação e armazenamento de dados.',
          '[Página “Sobre” do Voconly](https://www.voconly.com/en/about/) — quem o desenvolve e a licença.',
          '[Voconly no GitHub](https://github.com/xinkyle/Voconly) — README, licença MIT, versão v0.5.34 e issues abertas.',
          '[Versão v0.5.34 do Voconly](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) — arquivos e notas.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Handy](/pt/power-local-llm/handy-review): um app gratuito de ditado para Mac, Windows e Linux.',
          '[Análise do Whispering](/pt/power-local-llm/whispering-review): um app de ditado de código aberto com transcrição local ou na nuvem.',
          '[Análise do VoiceTypr](/pt/power-local-llm/voicetypr-review): um app de ditado pago para Mac e Windows com modelos locais.',
          '[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة Voconly: إملاء محلي وتنقيح سحابي اختياري',
    seoTitle: 'مراجعة Voconly: إملاء محلي وتنقيح سحابي اختياري للنص',
    intro: 'Voconly تطبيق إملاء مجاني لنظامي Windows وMac ينسخ الكلام محليًا، بحسب مطوّره، ثم يمكنه تنقيح النص بنموذج لغوي. تعكس هذه المراجعة موقعه الرسمي وملف README على GitHub والأسئلة الشائعة وملاحظات الإصدار التي قُرئت في 26 ديسمبر 2026؛ ولم يثبّته PromptQuorum أو يشغّله.',
    metaDescription: 'تطبيق Voconly المجاني بترخيص MIT لنظامي Windows وMac ينسخ الكلام على جهازك، لكن تنقيحه بالذكاء الاصطناعي قد يستخدم السحابة. لأجهزة Apple Silicon فقط.',
    twitterDescription: 'تطبيق Voconly المجاني بترخيص MIT لنظامي Windows وMac ينسخ الكلام على جهازك، لكن تنقيحه بالذكاء الاصطناعي قد يستخدم السحابة. لأجهزة Apple Silicon فقط.',
    audience: 'من يريدون معرفة أي أجزاء Voconly تعمل محليًا وأيها قد يصل إلى مزوّد سحابي، وما الأنظمة المدعومة، وبماذا تحذّر المثبّتات، وما تترك المصادر دعواه دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Voconly',
    targetKeywords: [
      'مراجعة voconly',
      'voconly إملاء صوتي',
      'voconly windows mac',
      'voconly.com',
      'voconly ollama تنقيح',
      'voconly تحويل الكلام إلى نص دون اتصال',
      'voconly مفتوح المصدر',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Voconly (الإصدار 0.5.34، نُشر في 21 ديسمبر 2026) تطبيق إملاء مجاني بترخيص MIT لنظام Windows وأجهزة Mac بمعالج Apple Silicon، ينسخ الكلام محليًا بحسب مطوّره، بينما قد تستخدم خطوة التنقيح الاختيارية بالذكاء الاصطناعي Ollama المحلي أو مزوّدين سحابيين.** كل ما يُذكر هنا عن سلوكه هو قول المطوّر نفسه، ولم يختبره PromptQuorum.',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي Voconly كل شيء على حاسوبي؟',
        answer: 'التعرف على الكلام كذلك بحسب المطوّر: تقول الأسئلة الشائعة إنه يدعم حاليًا نماذج الكلام المحلية فقط. أما خطوة التنقيح الاختيارية بالذكاء الاصطناعي فمنفصلة: يمكنك توجيهها إلى Ollama المحلي أو إلى مزوّدين سحابيين مثل OpenAI أو Claude، وعندها يُرسَل النص المنسوخ إلى ذلك المزوّد.',
        bullets: [
          'المثبّتات متوفرة لنظام Windows (x64) وmacOS على Apple Silicon فقط؛ ويُدرج Linux على أنه غير مخطط له.',
          'تُنزَّل نماذج الكلام بشكل منفصل ويبلغ حجم كل منها من 0.5 إلى 2 غيغابايت بحسب الأسئلة الشائعة.',
          'النقر المزدوج على الاختصار عند الانتهاء يتخطى خطوة الذكاء الاصطناعي ويكتب النص الخام.',
          'بحسب README والأسئلة الشائعة، يعرض النظامان تحذيرًا أمنيًا عند أول تشغيل لأن التطبيق غير موقّع من Apple ولأن Windows يعرض شاشة حماية.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت Voconly',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Voconly؟',
        anchor: 'what-is-voconly',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'المنافسون والبدائل',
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
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Voconly تطبيق إملاء مجاني يحوّل، بحسب مطوّره، الكلام إلى نص على حاسوبك نفسه ثم يمكنه تنظيف النص بنموذج لغوي من اختيارك.',
          },
          {
            type: 'plain-terms',
            text: 'بحسب المطوّر، تضغط مفتاحًا وتتحدث فيقع النص الجاهز عند المؤشر؛ وخطوة التنظيف اختيارية ويمكن أن تعمل محليًا أو عبر السحابة.',
          },
        ],
        items: [
          'الصيانة: نُشر الإصدار 0.5.34 في 21 ديسمبر 2026 وهو واحد من ستة إصدارات منذ 10 نوفمبر، ويعود المستودع إلى يوليو 2026؛ فلا ينطبق تحذير المشروع المتوقف.',
          'المنصات: Windows (x64) وmacOS على Apple Silicon؛ لا إصدار لأجهزة Mac بمعالج Intel، وLinux غير مخطط له.',
          'النماذج: Whisper وSenseVoice وParakeet وQwen-ASR وغيرها محليًا للكلام، وOllama أو مزوّدون سحابيون لخطوة التنقيح الاختيارية.',
          'المطوّر: مطوّر مستقل يُدعى Xing Yong بحسب README؛ ولا تذكر المصادر عنوان شركة ولا دولة.',
          'الأساس: الموقع وREADME والأسئلة الشائعة وملاحظات الإصدار التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum تطبيق Voconly ولم يشغّله ولم يقِس أداءه. العبارات عن السرعة والدقة والخصوصية هي أقوال المطوّر نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Voconly',
        content: '**خطوة الكلام في Voconly محلية، لكن خطوة التنقيح بالذكاء الاصطناعي قد ترسل نصك المنسوخ إلى مزوّد سحابي، فتحقق من المزوّد الذي تربطه.**',
        items: [
          'ما يجب معرفته أولًا: تذكر الصفحة الرئيسية «معالجة محلية 100%»، بينما تُدرج [الأسئلة الشائعة](https://www.voconly.com/en/faq/) إلى جانب Ollama كلًّا من OpenAI وAnthropic Claude ومزوّدين آخرين متوافقين عبر الإنترنت لخطوة الذكاء الاصطناعي؛ وبحسبها تنفّذ النقرة الواحدة عند الانتهاء هذه الخطوة وتتخطاها النقرة المزدوجة.',
          'حد معروف: تتضمن الإصدارات مثبّت Windows x64 وصورة macOS لـApple Silicon فقط، ويُدرج [README](https://github.com/xinkyle/Voconly) نظام Linux على أنه غير مخطط له.',
          'احذر: بحسب README والأسئلة الشائعة التطبيق غير موقّع من Apple؛ ويعرض Windows رسالة «حمى Windows جهاز الكمبيوتر» ويقول macOS إن الملف تالف أو إنه تعذّر التحقق من المطوّر، مع حل يدوي عند أول استخدام.',
          'مشكلات معروفة: في 26 ديسمبر 2026 عرض GitHub عشرين بندًا مفتوحًا، منها بلاغات مستخدمين مثل [issue 29](https://github.com/xinkyle/Voconly/issues/29) حيث لا يُلصق النص المتعرَّف عليه في مربع حوار.',
          'البدائل: [Handy](/ar/power-local-llm/handy-review) أو [Whispering](/ar/power-local-llm/whispering-review) أو [VoiceTypr](/ar/power-local-llm/voicetypr-review).',
          'ما تضيفه هذه الصفحة: الفصل بين الكلام المحلي والتنقيح السحابي الاختياري وحدود المنصات والتثبيت في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق Voconly ولم يختبره.',
      },
      overview: {
        id: 'what-is-voconly',
        title: 'ما هو Voconly؟',
        content: [
          '**Voconly تطبيق إملاء لسطح المكتب يحوّل الكلام إلى نص محليًا، بحسب موقعه، ثم يمكنه صقل النص ليصبح كتابة جاهزة.** تربط مفاتيح بأوضاع مثل التنقيح الخفيف والتنقيح المهني والترجمة وملخص الاجتماع أو موجِّه مخصص، ثم تضغط المفتاح وتتحدث وتضغطه مرة أخرى؛ وبحسب README تظهر النتيجة عند المؤشر في أي تطبيق يمكنك الكتابة فيه.',
          'الشيفرة على GitHub باسم [xinkyle/Voconly](https://github.com/xinkyle/Voconly) بترخيص MIT، والموقع هو [voconly.com](https://www.voconly.com/en/). يشير README وصفحة «حول» إلى مطوّر مستقل هو Xing Yong الذي ينشر أيضًا باسم «老幸.AI». ويذكر الموقع أكثر من 6 نماذج كلام وأكثر من 15 مزوّد نماذج لغوية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Voconly من GitHub Releases، بمثبّت واحد لكل نظام مدعوم.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Windows (x64)',
            'كيف تحصل عليه': '[Voconly_0.5.34_x64-setup.exe](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_x64-setup.exe)',
          },
          {
            'الخيار': 'Mac بمعالج Apple Silicon',
            'كيف تحصل عليه': '[Voconly_0.5.34_aarch64.dmg](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_aarch64.dmg)',
          },
          {
            'الخيار': 'Mac بمعالج Intel',
            'كيف تحصل عليه': 'لا إصدار مذكور في ملفات الإصدار',
          },
          {
            'الخيار': 'Linux',
            'كيف تحصل عليه': 'غير مخطط له بحسب README',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[voconly.com](https://www.voconly.com/en/)',
          },
          {
            'الخيار': 'الأسئلة الشائعة',
            'كيف تحصل عليه': '[voconly.com/en/faq](https://www.voconly.com/en/faq/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/xinkyle/Voconly](https://github.com/xinkyle/Voconly)',
          },
        ],
        note: 'الإصدار الذي رُوجع: 0.5.34، نُشر في 21 ديسمبر 2026 بحسب صفحة الإصدار على GitHub، وهو آخر تحديث من المصدر وقت التحقق. حجم المثبّتين نحو 23 ميغابايت (Windows) و25 ميغابايت (Mac) بحسب أحجام الملفات؛ وتُنزَّل نماذج الكلام من 0.5 إلى 2 غيغابايت بشكل منفصل. Voconly مجاني؛ ولم ينزّل PromptQuorum المثبّتات ولم يشغّلها.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تذكر المصادر Windows 10 أو 11 وmacOS على Apple Silicon؛ وبحسب الأسئلة الشائعة تفيد بطاقة الرسوميات لكنها ليست إلزامية.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Windows 10 أو 11، أو macOS على Apple Silicon',
          },
          {
            'البند': 'نماذج الكلام',
            'ما تقوله المصادر': 'تنزيل مرة واحدة من 0.5 إلى 2 غيغابايت لكل نموذج؛ ثم يعمل دون اتصال بحسب الأسئلة الشائعة',
          },
          {
            'البند': 'بطاقة الرسوميات',
            'ما تقوله المصادر': 'اختيارية: تقترح الأسئلة الشائعة Qwen3-ASR أو Cohere مع تسريع GPU، وSenseVoice Small أو Nemotron للتشغيل على المعالج فقط',
          },
          {
            'البند': 'الأذونات على Mac',
            'ما تقوله المصادر': 'أذونات الميكروفون وإمكانية الوصول بحسب الأسئلة الشائعة',
          },
          {
            'البند': 'التنقيح الاختياري بالذكاء الاصطناعي',
            'ما تقوله المصادر': 'Ollama على حاسوبك، أو مزوّد عبر الإنترنت بحسابك أو مفتاحك',
          },
          {
            'البند': 'الحد الأدنى للعتاد',
            'ما تقوله المصادر': 'غير منشور',
          },
        ],
        note: 'لا يُنشر حد أدنى للذاكرة أو المعالج، لذا فإن السرعة على حاسوبك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من الموقع أو الأسئلة الشائعة أو README ولم يُختبر أي منها.**',
        ],
        items: [
          '**سير العمل بالمفاتيح.** مفاتيح مختلفة لأوضاع مختلفة، وافتراضيًا Alt الأيمن للتنقيح الخفيف وCtrl الأيمن للتنقيح المهني.',
          '**نماذج الكلام.** Whisper وSenseVoice وParakeet وQwen-ASR وCohere وNemotron، ويُختار نموذج موصى به عند أول تشغيل.',
          '**أوضاع الذكاء الاصطناعي.** تنقيح خفيف وتنقيح مهني وترجمة وملخص اجتماع وموجِّهات مخصصة، ولكلٍّ اختصاره وموجِّهه.',
          '**إزالة حشو الكلام.** بحسب الموقع تُزال كلمات مثل «امم» قبل وصول النص إلى المؤشر.',
          '**اللغات.** يزعم الموقع دعم 99 لغة ولهجة أو أكثر، بما في ذلك خلط الصينية بالإنجليزية.',
          '**السجل المحلي.** تُحفظ سجلات النسخ في قاعدة بيانات محلية على حاسوبك؛ وتقول الأسئلة الشائعة إن تصدير البيانات غير مدعوم حاليًا.',
          '**ملفات الصوت.** WAV وMP3 وM4A وOGG وFLAC دون ffmpeg بحسب README.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب الموقع وREADME، لا يغادر الصوت جهازك ويعمل التعرف على الكلام محليًا؛ ويضيف README أنه لا يُرفع أي صوت افتراضيًا.** وتقول الأسئلة الشائعة إن سجلات النسخ تُخزَّن محليًا في قاعدة بيانات للسجل.',
          'خطوة التنقيح بالذكاء الاصطناعي استثناء من «لا شيء يغادر حاسوبك»: إذا ربطت مزوّدًا عبر الإنترنت مثل OpenAI أو Claude أُرسل النص المنسوخ إليه، وتوصي الأسئلة الشائعة بـOllama للاستخدام المحلي. لم نجد صفحة خصوصية مستقلة؛ والعبارات هنا مأخوذة من الأسئلة الشائعة وREADME وصفحة «حول».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم يقرأ PromptQuorum الشيفرة المصدرية بعمق ولم يفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Windows وأجهزة Mac بمعالج Apple Silicon** الذين يريدون إملاءً مجانيًا بنماذج كلام محلية ومفاتيح من اختيارهم.',
          '**من يشغّلون Ollama** ويريدون تنظيفًا للنص يبقى على جهازهم.',
          '**من يكتبون بلغتين**، إذ يبرز الموقع الإملاء المختلط بالصينية والإنجليزية.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لا يُنشر أي اختبار أداء ولم يجرِ PromptQuorum اختبارات إملاء.',
          '**دعاوى الخصوصية.** لم يُتحقق من دعاوى المعالجة المحلية مقابل الشيفرة أو حركة الشبكة، ولم تُوجد صفحة سياسة خصوصية.',
          '**متطلبات العتاد.** لا يُنشر حد أدنى للذاكرة أو المعالج أو بطاقة الرسوميات.',
          '**النضج.** عمر المستودع نحو ستة أشهر وتصدر إصداراته كثيرًا، ووسوم الأسئلة الشائعة في الموقع غير متسقة بشأن نماذج الكلام المدعومة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق سطح مكتب يلصق نصوص Whisper أو Parakeet المحلية باختصار، ويدعم Linux أيضًا',
          },
          {
            'التطبيق': '[Whispering](/ar/power-local-llm/whispering-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'تطبيق إملاء مفتوح المصدر يمكنه استخدام نماذج محلية أو خدمة سحابية تختارها',
          },
          {
            'التطبيق': '[VoiceTypr](/ar/power-local-llm/voicetypr-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'دفعة واحدة مدفوعة / AGPL-3.0',
            'الفرق الرئيسي': 'إملاء لنظامي Mac وWindows بنماذج Whisper وParakeet المحلية وخيارات سحابية اختيارية',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Voconly.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Voconly دون إنترنت؟',
            a: 'بحسب الأسئلة الشائعة، يعمل التعرف على الكلام محليًا ويعمل دون اتصال بعد تنزيل نموذج. ولا تحتاج خطوة التنقيح بالذكاء الاصطناعي إلى الإنترنت إلا إذا ربطت مزوّدًا عبر الإنترنت. لم يختبره PromptQuorum دون اتصال.',
          },
          {
            q: 'هل يرسل Voconly صوتي إلى السحابة؟',
            a: 'يقول الموقع إن الصوت لا يغادر جهازك. أما خطوة التنقيح فمنفصلة: مع مزوّد عبر الإنترنت يُرسَل النص المنسوخ لا الصوت إلى ذلك المزوّد.',
          },
          {
            q: 'هل يعمل Voconly على Mac بمعالج Intel أو على Linux؟',
            a: 'تتضمن ملفات الإصدار مثبّت Windows x64 وصورة macOS لـApple Silicon فقط، ويُدرج README نظام Linux على أنه غير مخطط له.',
          },
          {
            q: 'لماذا يحذّرني Windows أو macOS عند تثبيت Voconly؟',
            a: 'بحسب الأسئلة الشائعة، التطبيق غير موقّع بعد عبر برنامج Apple، لذا يطلب macOS الوثوق به يدويًا عند أول استخدام، وبحسب README يعرض Windows شاشة حماية.',
          },
          {
            q: 'ما أحدث إصدار من Voconly؟',
            a: 'أحدث إصدار على GitHub هو [v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) الذي نُشر في 21 ديسمبر 2026. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Voconly تطبيق إملاء مجاني شاب وسريع التطور، ينسخ محليًا بحسب مطوّره ويضيف تنقيحًا اختياريًا عبر Ollama أو مزوّدين سحابيين. في المقابل، تذكر الصفحة الرئيسية «معالجة محلية 100%» بينما تقول الأسئلة الشائعة إن خطوة التنقيح بالذكاء الاصطناعي قد تستخدم مزوّدين سحابيين، وبحسب README والأسئلة الشائعة التطبيق غير موقّع من Apple ويعرض Windows شاشة حماية، والدعم لنظام Windows وأجهزة Mac بمعالج Apple Silicon فقط، ولم يُعثر على حد أدنى للعتاد ولا على صفحة سياسة خصوصية، ولم يُختبر هنا أي من ادعاءاته. استخدم Ollama أو تخطَّ خطوة الذكاء الاصطناعي إن كان يجب أن يبقى النص على حاسوبك، وجرّب إملاءً قصيرًا أولًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Voconly](https://www.voconly.com/en/) — ملخص المنتج، جرى التحقق في 26 ديسمبر 2026.',
          '[الأسئلة الشائعة لـVoconly](https://www.voconly.com/en/faq/) — خدمات الذكاء الاصطناعي والنماذج وتحذيرات التثبيت وتخزين البيانات.',
          '[صفحة «حول» في Voconly](https://www.voconly.com/en/about/) — من يطوّره والترخيص.',
          '[Voconly على GitHub](https://github.com/xinkyle/Voconly) — README وترخيص MIT والإصدار v0.5.34 والمشكلات المفتوحة.',
          '[إصدار Voconly v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) — الملفات والملاحظات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Handy](/ar/power-local-llm/handy-review) — تطبيق إملاء مجاني لأنظمة Mac وWindows وLinux.',
          '[مراجعة Whispering](/ar/power-local-llm/whispering-review) — تطبيق إملاء مفتوح المصدر بنسخ محلي أو سحابي.',
          '[مراجعة VoiceTypr](/ar/power-local-llm/voicetypr-review) — تطبيق إملاء مدفوع لنظامي Mac وWindows بنماذج محلية.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Voconly 评测：语音识别在本地，润色可选云端',
    seoTitle: 'Voconly 评测：本地语音识别与可选云端润色',
    intro: 'Voconly 是一款免费的 Windows 和 Mac 听写应用，据开发者介绍，它在本地转写语音，之后还可以用语言模型润色文字。本评测基于 2026 年 12 月 26 日查阅的官网、GitHub README、FAQ 和版本说明；PromptQuorum 没有安装或运行过它。',
    metaDescription: '免费 MIT 听写应用 Voconly 在本机转写语音，但 AI 润色步骤可使用云端服务。仅支持 Apple 芯片 Mac 和 Windows。',
    twitterDescription: '免费 MIT 听写应用 Voconly 在本机转写语音，但 AI 润色步骤可使用云端服务。仅支持 Apple 芯片 Mac 和 Windows。',
    audience: '想了解 Voconly 哪些部分在本地运行、哪些可能连到云端服务商、支持哪些系统、安装包有什么警告，以及哪些说法来源尚未证实的用户。',
    readTime: '约 7 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Voconly 评测',
    targetKeywords: [
      'Voconly 评测',
      'Voconly 语音输入',
      'Voconly Windows Mac',
      'voconly.com',
      'Voconly Ollama 润色',
      'Voconly 离线语音转文字',
      'Voconly 开源语音输入',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Voconly（0.5.34 版，2026 年 12 月 21 日发布）是一款免费的、MIT 许可的 Windows 和 Apple 芯片 Mac 听写应用，据开发者介绍在本地转写，其可选的 AI 润色步骤可以使用本地 Ollama 或云端服务。** 以下关于其行为的描述均为开发者自己的说法，PromptQuorum 没有测试。',
    quickAnswerTop: {
      zh: {
        question: 'Voconly 的一切都留在我的电脑上吗？',
        answer: '据开发者介绍，语音识别是这样：FAQ 说目前只支持本地语音模型。可选的 AI 润色步骤是另一回事：你可以把它指向本地 Ollama，也可以指向 OpenAI 或 Claude 等云端服务商，这时转写出的文字会发送给该服务商。',
        bullets: [
          '安装包只有 Windows（x64）和 Apple 芯片的 macOS 版本；Linux 被列为暂无计划。',
          '据 FAQ，语音模型需另行下载，每个 0.5 到 2 GB。',
          '结束时双击快捷键会跳过 AI 步骤，直接输入原始转写。',
          '据 README 和 FAQ，由于应用没有 Apple 签名且 Windows 会弹出保护提示，两个系统首次启动都会出现安全警告。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 Voconly 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Voconly 是什么？',
        anchor: 'what-is-voconly',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '配置要求',
        anchor: 'requirements',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '竞品与替代方案',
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
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Voconly 是一款免费的听写应用，据开发者介绍，它在你自己的电脑上把语音转成文字，之后还能用你选择的语言模型整理文字。',
          },
          {
            type: 'plain-terms',
            text: '据开发者介绍，你按下一个键说话，整理好的文字就落在光标处；整理步骤是可选的，可以在本地运行，也可以走云端。',
          },
        ],
        items: [
          '维护情况：0.5.34 版于 2026 年 12 月 21 日发布，是 11 月 10 日以来的六个版本之一，仓库创建于 2026 年 7 月；不适用“项目可能已停更”警告。',
          '平台：Windows（x64）和 Apple 芯片的 macOS；没有 Intel Mac 版本，Linux 暂无计划。',
          '模型：语音使用本地 Whisper、SenseVoice、Parakeet、Qwen-ASR 等，可选的润色步骤使用 Ollama 或云端服务商。',
          '开发者：README 中为名叫 Xing Yong 的独立开发者；来源没有给出公司地址或国家。',
          '依据：2026 年 12 月 26 日查阅的官网、README、FAQ 和版本说明，没有实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量 Voconly。关于速度、准确度和隐私的说法均为开发者自己的陈述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Voconly 之前',
        content: '**Voconly 的语音步骤在本地，但它的 AI 润色步骤可能把转写文字发给云端服务商，请确认你连接的是哪一个。**',
        items: [
          '首先要知道：首页写着“100% 本地处理”，而 [FAQ](https://www.voconly.com/zh/faq/) 在 AI 步骤里除 Ollama 外还列出了 OpenAI、Anthropic Claude 和其他兼容的在线服务商；据 FAQ，结束时单击会执行该步骤，双击则跳过。',
          '已知限制：发布包只有 Windows x64 安装程序和 Apple 芯片的 macOS 镜像，[README](https://github.com/xinkyle/Voconly) 把 Linux 列为暂无计划。',
          '需要留意：据 README 和 FAQ，应用没有 Apple 签名；Windows 会显示“Windows 已保护你的电脑”，macOS 会提示文件已损坏或无法验证开发者，首次使用需要手动绕过。',
          '已知问题：2026 年 12 月 26 日 GitHub 上有 20 个未关闭的条目，其中包括用户报告，例如 [issue 29](https://github.com/xinkyle/Voconly/issues/29)，识别出的文字无法粘贴到对话框中。',
          '替代方案：[Handy](/zh/power-local-llm/handy-review)、[Whispering](/zh/power-local-llm/whispering-review) 或 [VoiceTypr](/zh/power-local-llm/voicetypr-review)。',
          '本页补充的内容：本地语音与可选云端润色的区别，以及平台和安装限制，集中在一处。',
        ],
        note: '2026 年 12 月 26 日查阅；PromptQuorum 没有安装或测试 Voconly。',
      },
      overview: {
        id: 'what-is-voconly',
        title: 'Voconly 是什么？',
        content: [
          '**Voconly 是一款桌面听写应用，据其官网介绍，它在本地把语音转成文字，之后还能把文字整理成可直接使用的成稿。** 你可以把按键绑定到轻度润色、专业润色、翻译、会议摘要或自定义提示词等模式，按键、说话、再按一次；据 README，结果会出现在任何能输入文字的应用的光标处。',
          '代码以 MIT 许可发布在 GitHub 的 [xinkyle/Voconly](https://github.com/xinkyle/Voconly)，官网是 [voconly.com](https://www.voconly.com/zh/)。README 和“关于”页面署名独立开发者 Xing Yong（也以“老幸.AI”发布内容）。官网列出 6 种以上语音模型和 15 家以上语言模型服务商。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Voconly 可从 GitHub Releases 下载，每个受支持的系统有一个安装包。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': 'Windows（x64）',
            '获取途径': '[Voconly_0.5.34_x64-setup.exe](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_x64-setup.exe)',
          },
          {
            '方式': 'Mac，Apple 芯片',
            '获取途径': '[Voconly_0.5.34_aarch64.dmg](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_aarch64.dmg)',
          },
          {
            '方式': 'Mac，Intel',
            '获取途径': '发布文件中没有列出对应版本',
          },
          {
            '方式': 'Linux',
            '获取途径': '据 README 暂无计划',
          },
          {
            '方式': '官网',
            '获取途径': '[voconly.com](https://www.voconly.com/zh/)',
          },
          {
            '方式': '常见问题',
            '获取途径': '[voconly.com/zh/faq](https://www.voconly.com/zh/faq/)',
          },
          {
            '方式': '源代码',
            '获取途径': '[github.com/xinkyle/Voconly](https://github.com/xinkyle/Voconly)',
          },
        ],
        note: '评测版本：0.5.34，据 GitHub 发布页面于 2026 年 12 月 21 日发布，是查阅时最新的上游更新。按发布文件大小，安装包约为 23 MB（Windows）和 25 MB（Mac）；0.5 到 2 GB 的语音模型另行下载。Voconly 免费；PromptQuorum 没有下载或运行这些安装包。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源列出的环境是 Windows 10 或 11 和 Apple 芯片的 macOS；据 FAQ，显卡有帮助但不是必需的。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源的说法': 'Windows 10 或 11，或 Apple 芯片的 macOS',
          },
          {
            '项目': '语音模型',
            '来源的说法': '每个模型一次性下载 0.5 到 2 GB；据 FAQ，之后可离线使用',
          },
          {
            '项目': '显卡',
            '来源的说法': '可选：FAQ 建议用 GPU 加速时选 Qwen3-ASR 或 Cohere，仅 CPU 时选 SenseVoice Small 或 Nemotron',
          },
          {
            '项目': 'Mac 权限',
            '来源的说法': '据 FAQ 需要麦克风和辅助功能权限',
          },
          {
            '项目': '可选的 AI 润色',
            '来源的说法': '你电脑上的 Ollama，或使用你自己账号或密钥的在线服务商',
          },
          {
            '项目': '最低硬件要求',
            '来源的说法': '未公布',
          },
        ],
        note: '没有公布最低内存或处理器要求，所以在你的电脑上速度如何并不清楚。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自官网、FAQ 或 README，均未经测试。**',
        ],
        items: [
          '**按键工作流。** 不同模式绑定不同按键，默认右 Alt 为轻度润色，右 Ctrl 为专业润色。',
          '**语音模型。** Whisper、SenseVoice、Parakeet、Qwen-ASR、Cohere 和 Nemotron，首次启动会选出推荐模型。',
          '**AI 模式。** 轻度润色、专业润色、翻译、会议摘要和自定义提示词，每个都有各自的快捷键和提示词。',
          '**去除口头禅。** 据官网，“嗯”“呃”等口头禅会在文字到达光标之前被去掉。',
          '**语言。** 官网称支持 99 种以上语言和方言，包括中英文混说。',
          '**本地历史。** 转写记录保存在你电脑上的本地数据库中；据 FAQ，目前不支持导出数据。',
          '**音频文件。** 据 README，无需 ffmpeg 即可处理 WAV、MP3、M4A、OGG 和 FLAC。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据官网和 README，音频不会离开你的设备，语音识别在本地运行；README 还补充说默认不上传音频。** FAQ 说转写记录保存在本地的历史数据库中。',
          'AI 润色步骤是“一切都不离开你的电脑”的例外：如果你连接 OpenAI 或 Claude 等在线服务商，转写出的文字会发送给它，FAQ 建议本地使用 Ollama。我们没有找到单独的隐私政策页面；这里的说法来自 FAQ、README 和“关于”页面。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的陈述，不是审计结果。PromptQuorum 没有深入阅读源代码，也没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**Windows 和 Apple 芯片 Mac 用户**：想要使用本地语音模型和自选按键的免费听写。',
          '**使用 Ollama 的人**：希望文字整理也留在自己的电脑上。',
          '**用两种语言写作的人**：官网强调中英文混说听写。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 没有公布基准测试，PromptQuorum 也没有做听写测试。',
          '**隐私陈述。** 本地处理的说法没有对照代码或网络流量验证，也没有找到隐私政策页面。',
          '**硬件需求。** 没有公布最低内存、CPU 或 GPU 要求。',
          '**成熟度。** 仓库约六个月，发布频繁，官网 FAQ 的标记在支持哪些语音模型上前后不一致。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可': '免费／MIT',
            '主要区别': '通过快捷键粘贴本地 Whisper 或 Parakeet 转写结果的桌面应用，也支持 Linux',
          },
          {
            '应用': '[Whispering](/zh/power-local-llm/whispering-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可': '免费／AGPL-3.0',
            '主要区别': '开源听写应用，可使用本地模型或你选择的云服务',
          },
          {
            '应用': '[VoiceTypr](/zh/power-local-llm/voicetypr-review)',
            '平台': 'Mac、Windows',
            '价格／许可': '一次性付费／AGPL-3.0',
            '主要区别': '适用于 Mac 和 Windows 的听写应用，使用本地 Whisper 和 Parakeet 模型，云端选项为可选',
          },
        ],
        note: '竞品信息经常变化；请在各应用自己的页面上确认当前价格、许可和平台。以上均未与 Voconly 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Voconly 不联网也能用吗？',
            a: '据 FAQ，语音识别在本地运行，下载模型后可离线使用。只有连接在线服务商时，AI 润色步骤才需要联网。PromptQuorum 没有在离线状态下测试。',
          },
          {
            q: 'Voconly 会把我的声音发到云端吗？',
            a: '官网称音频不会离开你的设备。AI 润色步骤是另一回事：使用在线服务商时，发给对方的是转写出的文字，而不是音频。',
          },
          {
            q: 'Voconly 能在 Intel Mac 或 Linux 上运行吗？',
            a: '发布文件只有 Windows x64 安装程序和 Apple 芯片的 macOS 镜像，README 把 Linux 列为暂无计划。',
          },
          {
            q: '为什么 Windows 或 macOS 会对 Voconly 发出警告？',
            a: '据 FAQ，应用尚未通过 Apple 的计划签名，所以 macOS 首次使用时需要手动信任；据 README，Windows 会显示保护提示。',
          },
          {
            q: 'Voconly 的最新版本是什么？',
            a: 'GitHub 上的最新版本是 [v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34)，2026 年 12 月 21 日发布。查阅于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Voconly 是一款年轻、更新很快的免费听写应用，据开发者介绍，它在本地转写，并可选择通过 Ollama 或云端服务商润色文字。另一方面，首页写着“100% 本地处理”，而据 FAQ，AI 润色步骤可以使用云端服务商；据 README 和 FAQ，应用没有 Apple 签名且 Windows 会弹出保护提示，只支持 Windows 和 Apple 芯片 Mac，没有找到最低硬件要求或隐私政策页面，其各项说法在此均未测试。如果文字必须留在你的电脑上，请使用 Ollama 或跳过 AI 步骤，并先试一次简短的听写。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Voconly 官网](https://www.voconly.com/zh/) — 产品概述，查阅于 2026 年 12 月 26 日。',
          '[Voconly 常见问题](https://www.voconly.com/zh/faq/) — AI 服务、模型、安装警告和数据存储。',
          '[Voconly 关于页面](https://www.voconly.com/zh/about/) — 开发者与许可。',
          '[GitHub 上的 Voconly](https://github.com/xinkyle/Voconly) — README、MIT 许可、v0.5.34 版本和未解决的 issue。',
          '[Voconly v0.5.34 版本](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) — 文件和说明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Handy 评测](/zh/power-local-llm/handy-review) — 适用于 Mac、Windows 和 Linux 的免费听写应用。',
          '[Whispering 评测](/zh/power-local-llm/whispering-review) — 可用本地或云端转写的开源听写应用。',
          '[VoiceTypr 评测](/zh/power-local-llm/voicetypr-review) — 使用本地模型的 Mac 和 Windows 付费听写应用。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Voconly 리뷰: 음성 인식은 로컬, 다듬기는 클라우드도 가능',
    seoTitle: 'Voconly 리뷰: 로컬 받아쓰기, 클라우드 선택',
    intro: 'Voconly는 제작자에 따르면 음성을 로컬에서 텍스트로 바꾼 뒤 언어 모델로 문장을 다듬을 수도 있는 Windows·Mac용 무료 음성 받아쓰기 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, GitHub README, FAQ, 릴리스 노트를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: '무료 MIT 받아쓰기 앱 Voconly는 내 PC에서 음성을 변환하지만 AI 다듬기는 클라우드를 쓸 수 있습니다. Apple Silicon 전용.',
    twitterDescription: '무료 MIT 받아쓰기 앱 Voconly는 내 PC에서 음성을 변환하지만 AI 다듬기는 클라우드를 쓸 수 있습니다. Apple Silicon 전용.',
    audience: 'Voconly의 어느 부분이 로컬에서 실행되고 어느 부분이 클라우드 업체에 닿을 수 있는지, 지원하는 운영체제, 설치 파일의 경고, 출처로 확인되지 않은 내용을 알고 싶은 분.',
    readTime: '약 7분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Voconly 리뷰',
    targetKeywords: [
      'Voconly 리뷰',
      'Voconly 음성 받아쓰기',
      'Voconly Windows Mac',
      'voconly.com',
      'Voconly Ollama 다듬기',
      'Voconly 오프라인 음성 인식',
      'Voconly 오픈소스',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Voconly(버전 0.5.34, 2026년 12월 21일 공개)는 Windows와 Apple Silicon Mac용 MIT 라이선스 무료 음성 받아쓰기 앱으로, 제작자에 따르면 로컬에서 받아쓰며 선택 사항인 AI 다듬기 단계에서는 로컬 Ollama나 클라우드 제공업체를 쓸 수 있습니다.** 동작에 관한 설명은 모두 제작자 본인의 주장이며, PromptQuorum은 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Voconly는 모든 것을 내 컴퓨터 안에서 처리하나요?',
        answer: '제작자에 따르면 음성 인식은 그렇습니다. FAQ는 현재 로컬 음성 모델만 지원한다고 말합니다. 선택 사항인 AI 다듬기 단계는 별개로, 로컬 Ollama나 OpenAI·Claude 같은 클라우드 제공업체로 연결할 수 있으며, 클라우드를 고르면 받아쓴 텍스트가 그 업체로 전송됩니다.',
        bullets: [
          '설치 파일은 Windows(x64)와 Apple Silicon macOS용뿐이며 Linux는 계획 없음으로 표시되어 있습니다.',
          'FAQ에 따르면 음성 모델은 따로 내려받으며 하나당 0.5~2GB입니다.',
          '끝낼 때 단축키를 두 번 누르면 AI 단계를 건너뛰고 원본 받아쓰기 결과가 입력됩니다.',
          'README와 FAQ에 따르면 앱에 Apple 서명이 없고 Windows가 보호 화면을 띄우기 때문에 두 시스템 모두 처음 실행할 때 보안 경고가 나타납니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Voconly를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Voconly란?',
        anchor: 'what-is-voconly',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보 보호',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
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
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Voconly는 제작자에 따르면 음성을 내 컴퓨터에서 텍스트로 바꾸고, 원하는 언어 모델로 문장을 정리할 수도 있는 무료 받아쓰기 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '제작자에 따르면 키를 누르고 말하면 완성된 글이 커서 위치에 들어가며, 정리 단계는 선택 사항으로 로컬이나 클라우드 중에서 고를 수 있습니다.',
          },
        ],
        items: [
          '유지 관리: 버전 0.5.34는 2026년 12월 21일에 공개되었고 11월 10일 이후 여섯 번째 릴리스 중 하나이며, 저장소는 2026년 7월에 만들어졌습니다. 방치 프로젝트 경고는 해당하지 않습니다.',
          '플랫폼: Windows(x64)와 Apple Silicon macOS. Intel Mac용 빌드는 없고 Linux는 계획 없음입니다.',
          '모델: 음성은 로컬 Whisper, SenseVoice, Parakeet, Qwen-ASR 등, 선택 사항인 다듬기는 Ollama나 클라우드 제공업체.',
          '제작자: README에는 Xing Yong이라는 개인 개발자로 나와 있으며, 출처에 회사 주소나 국가는 없습니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, README, FAQ, 릴리스 노트. 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Voconly를 설치, 실행, 측정하지 않았습니다. 속도, 정확도, 개인정보에 관한 설명은 제작자 본인의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Voconly를 설치하기 전에',
        content: '**Voconly의 음성 단계는 로컬이지만 AI 다듬기 단계는 받아쓴 텍스트를 클라우드 업체로 보낼 수 있으므로, 어떤 업체를 연결하는지 확인하세요.**',
        items: [
          '먼저 알아둘 점: 홈페이지는 “100% 로컬 처리”라고 하지만, [FAQ](https://www.voconly.com/en/faq/)는 AI 단계에 Ollama 외에 OpenAI, Anthropic Claude, 호환되는 다른 온라인 업체를 나열합니다. FAQ에 따르면 끝낼 때 한 번 누르면 이 단계가 실행되고 두 번 누르면 건너뜁니다.',
          '알려진 제한: 릴리스에는 Windows x64 설치 파일과 Apple Silicon용 macOS 이미지만 있고, [README](https://github.com/xinkyle/Voconly)는 Linux를 계획 없음으로 적고 있습니다.',
          '주의: README와 FAQ에 따르면 앱에 Apple 서명이 없습니다. Windows는 “Windows의 PC 보호” 화면을 띄우고, macOS는 파일이 손상되었거나 개발자를 확인할 수 없다고 안내하며, 처음 사용할 때 수동으로 우회해야 합니다.',
          '알려진 문제: 2026년 12월 26일 기준 GitHub에는 열린 항목이 20건 있었으며, 인식한 텍스트가 대화 상자에 붙여넣어지지 않는다는 [issue 29](https://github.com/xinkyle/Voconly/issues/29) 같은 사용자 보고가 포함됩니다.',
          '대안: [Handy](/ko/power-local-llm/handy-review), [Whispering](/ko/power-local-llm/whispering-review), [VoiceTypr](/ko/power-local-llm/voicetypr-review).',
          '이 페이지가 더하는 것: 로컬 음성과 선택적 클라우드 다듬기의 구분, 플랫폼과 설치 제한을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Voconly를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-voconly',
        title: 'Voconly란?',
        content: [
          '**Voconly는 데스크톱 받아쓰기 앱으로, 공식 사이트에 따르면 음성을 로컬에서 텍스트로 바꾸고 그 텍스트를 바로 쓸 수 있는 글로 다듬을 수도 있습니다.** 가벼운 다듬기, 전문 다듬기, 번역, 회의 요약, 사용자 지정 프롬프트 같은 모드에 키를 지정하고, 키를 눌러 말한 뒤 다시 누릅니다. README에 따르면 결과는 글을 입력할 수 있는 모든 앱의 커서 위치에 나타납니다.',
          '코드는 MIT 라이선스로 GitHub의 [xinkyle/Voconly](https://github.com/xinkyle/Voconly)에 공개되어 있고 사이트는 [voconly.com](https://www.voconly.com/en/)입니다. README와 소개 페이지는 개인 개발자 Xing Yong(“老幸.AI”라는 이름으로도 활동)을 밝히고 있습니다. 사이트는 6종 이상의 음성 모델과 15곳 이상의 언어 모델 제공업체를 제시합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Voconly는 GitHub Releases에서 내려받으며, 지원하는 시스템마다 설치 파일이 하나씩 있습니다.**',
        ],
        columns: [
          '방법',
          '입수 방법',
        ],
        rows: [
          {
            '방법': 'Windows(x64)',
            '입수 방법': '[Voconly_0.5.34_x64-setup.exe](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_x64-setup.exe)',
          },
          {
            '방법': 'Mac, Apple Silicon',
            '입수 방법': '[Voconly_0.5.34_aarch64.dmg](https://github.com/xinkyle/Voconly/releases/download/v0.5.34/Voconly_0.5.34_aarch64.dmg)',
          },
          {
            '방법': 'Mac, Intel',
            '입수 방법': '릴리스 파일에 빌드 없음',
          },
          {
            '방법': 'Linux',
            '입수 방법': 'README에 따르면 계획 없음',
          },
          {
            '방법': '웹사이트',
            '입수 방법': '[voconly.com](https://www.voconly.com/en/)',
          },
          {
            '방법': 'FAQ',
            '입수 방법': '[voconly.com/en/faq](https://www.voconly.com/en/faq/)',
          },
          {
            '방법': '소스 코드',
            '입수 방법': '[github.com/xinkyle/Voconly](https://github.com/xinkyle/Voconly)',
          },
        ],
        note: '확인한 버전: 0.5.34. GitHub 릴리스 페이지에 따르면 2026년 12월 21일에 공개되었으며 확인 시점의 최신 업스트림 업데이트입니다. 릴리스 파일 크기 기준 설치 파일은 Windows 약 23MB, Mac 약 25MB이며 0.5~2GB의 음성 모델은 따로 내려받습니다. Voconly는 무료이며, PromptQuorum은 설치 파일을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처가 제시하는 환경은 Windows 10 또는 11과 Apple Silicon macOS이며, FAQ에 따르면 그래픽 카드는 도움이 되지만 필수는 아닙니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'Windows 10 또는 11, 또는 Apple Silicon macOS',
          },
          {
            '항목': '음성 모델',
            '출처의 설명': '모델당 0.5~2GB를 한 번 내려받으며, FAQ에 따르면 이후에는 오프라인으로 작동',
          },
          {
            '항목': '그래픽 카드',
            '출처의 설명': '선택 사항: FAQ는 GPU 가속에는 Qwen3-ASR이나 Cohere, CPU만 쓸 때는 SenseVoice Small이나 Nemotron을 권합니다',
          },
          {
            '항목': 'Mac 권한',
            '출처의 설명': 'FAQ에 따르면 마이크와 손쉬운 사용 권한',
          },
          {
            '항목': '선택 사항인 AI 다듬기',
            '출처의 설명': '내 컴퓨터의 Ollama, 또는 내 계정이나 키를 쓰는 온라인 업체',
          },
          {
            '항목': '최소 하드웨어',
            '출처의 설명': '공개되지 않음',
          },
        ],
        note: '최소 RAM이나 CPU가 공개되어 있지 않아 내 컴퓨터에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트, FAQ, README에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**키별 작업 흐름.** 모드마다 다른 키를 지정하며, 기본값은 오른쪽 Alt가 가벼운 다듬기, 오른쪽 Ctrl이 전문 다듬기입니다.',
          '**음성 모델.** Whisper, SenseVoice, Parakeet, Qwen-ASR, Cohere, Nemotron이며, 처음 실행할 때 추천 모델이 선택됩니다.',
          '**AI 모드.** 가벼운 다듬기, 전문 다듬기, 번역, 회의 요약, 사용자 지정 프롬프트가 있고 각각 자체 단축키와 프롬프트를 가집니다.',
          '**군더더기 말 제거.** 사이트에 따르면 “음”, “어” 같은 말은 텍스트가 커서에 닿기 전에 제거됩니다.',
          '**언어.** 사이트는 중국어와 영어를 섞어 말하는 경우를 포함해 99개 이상의 언어와 방언을 지원한다고 주장합니다.',
          '**로컬 기록.** 받아쓰기 기록은 내 컴퓨터의 로컬 데이터베이스에 저장되며, FAQ에 따르면 현재 데이터 내보내기는 지원하지 않습니다.',
          '**오디오 파일.** README에 따르면 ffmpeg 없이 WAV, MP3, M4A, OGG, FLAC를 처리합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**공식 사이트와 README에 따르면 오디오는 기기를 떠나지 않으며 음성 인식은 로컬에서 실행됩니다. README는 기본적으로 오디오를 업로드하지 않는다고도 덧붙입니다.** FAQ에 따르면 받아쓰기 기록은 로컬 기록 데이터베이스에 저장됩니다.',
          'AI 다듬기 단계는 “아무것도 내 컴퓨터를 떠나지 않는다”의 예외입니다. OpenAI나 Claude 같은 온라인 업체를 연결하면 받아쓴 텍스트가 그곳으로 전송되며, FAQ는 로컬 사용에 Ollama를 권합니다. 별도의 개인정보 처리방침 페이지는 찾지 못했고, 여기의 설명은 FAQ, README, 소개 페이지에서 가져온 것입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작자의 주장이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽지 않았고 네트워크 트래픽도 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Windows 또는 Apple Silicon Mac 사용자**로, 로컬 음성 모델과 원하는 키 지정이 가능한 무료 받아쓰기를 원하는 분.',
          '**Ollama를 쓰는 분**으로, 문장 정리도 내 컴퓨터 안에서 끝내고 싶은 분.',
          '**두 언어로 글을 쓰는 분.** 사이트는 중국어와 영어를 섞은 받아쓰기를 강조합니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 벤치마크가 공개되어 있지 않고 PromptQuorum은 받아쓰기 테스트를 하지 않았습니다.',
          '**개인정보 주장.** 로컬 처리 주장은 코드나 네트워크 트래픽으로 확인하지 않았고 개인정보 처리방침 페이지도 찾지 못했습니다.',
          '**하드웨어 요구 사항.** 최소 RAM, CPU, GPU는 공개되어 있지 않습니다.',
          '**성숙도.** 저장소는 약 6개월 되었고 릴리스가 잦으며, 사이트 FAQ 마크업은 어떤 음성 모델을 지원하는지에 대해 일관되지 않습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '단축키로 로컬 Whisper나 Parakeet 변환 결과를 붙여넣는 데스크톱 앱으로 Linux도 지원',
          },
          {
            '앱': '[Whispering](/ko/power-local-llm/whispering-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '로컬 모델이나 내가 고른 클라우드 서비스를 쓸 수 있는 오픈소스 받아쓰기 앱',
          },
          {
            '앱': '[VoiceTypr](/ko/power-local-llm/voicetypr-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '일회성 유료 / AGPL-3.0',
            '핵심 차이': '로컬 Whisper와 Parakeet 모델을 쓰고 클라우드는 선택 사항인 Mac·Windows용 받아쓰기',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하세요. Voconly와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Voconly는 인터넷 없이 작동하나요?',
            a: 'FAQ에 따르면 음성 인식은 로컬에서 실행되며 모델을 내려받은 뒤에는 오프라인으로 작동합니다. AI 다듬기 단계는 온라인 업체를 연결할 때만 인터넷이 필요합니다. PromptQuorum은 오프라인에서 테스트하지 않았습니다.',
          },
          {
            q: 'Voconly는 내 음성을 클라우드로 보내나요?',
            a: '공식 사이트는 오디오가 기기를 떠나지 않는다고 말합니다. AI 다듬기 단계는 별개이며, 온라인 업체를 쓰면 그곳으로 가는 것은 오디오가 아니라 받아쓴 텍스트입니다.',
          },
          {
            q: 'Voconly는 Intel Mac이나 Linux에서 작동하나요?',
            a: '릴리스 파일에는 Windows x64 설치 파일과 Apple Silicon용 macOS 이미지만 있고, README는 Linux를 계획 없음으로 적고 있습니다.',
          },
          {
            q: '왜 Windows나 macOS가 Voconly에 대해 경고하나요?',
            a: 'FAQ에 따르면 앱이 아직 Apple 프로그램으로 서명되지 않아 macOS는 처음 사용할 때 수동 신뢰를 요구하고, README에 따르면 Windows는 보호 화면을 띄웁니다.',
          },
          {
            q: 'Voconly의 최신 버전은 무엇인가요?',
            a: 'GitHub의 최신 릴리스는 2026년 12월 21일에 공개된 [v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34)입니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Voconly는 제작자에 따르면 로컬에서 받아쓰고 Ollama나 클라우드 업체로 선택적 다듬기를 더하는, 젊고 업데이트가 빠른 무료 받아쓰기 앱입니다. 반면 홈페이지는 “100% 로컬 처리”라고 하지만 FAQ에 따르면 AI 다듬기 단계는 클라우드 업체를 쓸 수 있고, README와 FAQ에 따르면 앱에 Apple 서명이 없고 Windows는 보호 화면을 띄우며, 지원은 Windows와 Apple Silicon Mac뿐이고, 최소 하드웨어 사양과 개인정보 처리방침 페이지는 찾지 못했으며, 주장은 여기서 테스트하지 않았습니다. 텍스트가 내 컴퓨터에 머물러야 한다면 Ollama를 쓰거나 AI 단계를 건너뛰고, 먼저 짧게 받아쓰기를 해 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Voconly 웹사이트](https://www.voconly.com/en/) — 제품 개요, 2026년 12월 26일 확인.',
          '[Voconly FAQ](https://www.voconly.com/en/faq/) — AI 서비스, 모델, 설치 경고, 데이터 저장.',
          '[Voconly 소개 페이지](https://www.voconly.com/en/about/) — 만든 사람과 라이선스.',
          '[GitHub의 Voconly](https://github.com/xinkyle/Voconly) — README, MIT 라이선스, 릴리스 v0.5.34, 열려 있는 이슈.',
          '[Voconly 릴리스 v0.5.34](https://github.com/xinkyle/Voconly/releases/tag/v0.5.34) — 파일과 노트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Handy 리뷰](/ko/power-local-llm/handy-review) — Mac, Windows, Linux용 무료 받아쓰기 앱.',
          '[Whispering 리뷰](/ko/power-local-llm/whispering-review) — 로컬 또는 클라우드 음성 인식을 쓰는 오픈소스 받아쓰기 앱.',
          '[VoiceTypr 리뷰](/ko/power-local-llm/voicetypr-review) — 로컬 모델을 쓰는 Mac·Windows용 유료 받아쓰기 앱.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
