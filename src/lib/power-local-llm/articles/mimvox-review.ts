// Mimvox Review: local voice cloning and text-to-speech desktop app (tarpetos / Taras Hevlich)
// Slug: mimvox-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/tarpetos/mimvox (README, DISCLAIMER.md, LICENSE.md, COMMERCIAL-LICENSE.md,
// THIRD_PARTY_NOTICES.md, docs/usage.md, issue 310, releases, commits), hevlich.com/mimvox, /mimvox/commercial, /mimvox/privacy, hevlich.com/privacy.
// Vendor-billed licence price only (USD 29 plus tax; CZK in Czechia). No founder badge. No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Mimvox Review: Paid Work Rules Out Its 70-Language Model',
    seoTitle: 'Mimvox Review: Paid Work Rules Out Its Main Voice Model',
    intro: 'Mimvox is a desktop app that clones a voice and speaks typed text with it on your own computer, built by Taras Hevlich, a sole trader in Prague. This review is based on the official site, repository and licence pages read on 25 December 2026; PromptQuorum has not installed or tested Mimvox. Version 0.13.3 was released on 20 December 2026 and the newest code change is dated 25 December 2026.',
    metaDescription: 'Mimvox review: local voice cloning for Windows, Mac and Linux. Free for personal use, but the 70-language voice model is barred from paid work.',
    twitterDescription: 'Mimvox clones your own voice locally. What paid work changes, what hardware it needs and which consent rules apply.',
    audience: 'People who want a local text-to-speech voice of their own, or audiobooks and dubbed videos in it, and want to know the licence and hardware limits first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mimvox review',
    targetKeywords: [
      'mimvox review',
      'mimvox voice cloning',
      'mimvox commercial license',
      'local voice cloning app',
      'offline text to speech own voice',
      'mimvox requirements',
      'mimvox vs voicebox',
    ],
    current_models_mentioned: [
      'OmniVoice',
      'Chatterbox',
      'VoxCPM2',
      'Qwen3-TTS',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD GPU',
      'Intel Arc',
      'Apple Silicon',
    ],
    originalSource: 'https://hevlich.com/mimvox/',
    nugget: {
      angle: 'paid work rules out the 70-language voice model',
      fact: 'Commercial mode, required for paid work, leaves out OmniVoice, the one voice model that speaks all 70 languages, because its weights are CC BY-NC 4.0.',
      sourceUrl: 'https://hevlich.com/mimvox/commercial',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**Mimvox is a free-for-personal-use desktop app for Windows, Linux and Apple Silicon Macs that clones your voice and reads text in it locally.** **Before you plan paid work, check the model: the commercial licence does not cover the only one that speaks all 70 languages.**',
    quickAnswerTop: {
      en: {
        question: 'Can you use Mimvox voices for paid work?',
        answer: 'Only with a commercial licence and with one of the voice models that allow it. The maker’s licence page lists $29 plus VAT or sales tax once, for one person on one computer at a time.',
        bullets: [
          'ZONOS3-Mini, dots.tts, VoxCPM2 and Chatterbox work in Commercial mode.',
          'Audio made in Personal mode stays non-commercial, even after you buy.',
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
        label: 'Before You Install Mimvox',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Mimvox?',
        anchor: 'what-is-mimvox',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'What the Project Describes',
        anchor: 'key-features',
      },
      {
        label: 'Voice Consent and Data',
        anchor: 'privacy',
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
            text: 'Mimvox records or imports a voice and then speaks any typed text with it, without uploading your recordings, the maker says.',
          },
          {
            type: 'plain-terms',
            text: 'You install one app, give it a recording of yourself, and it reads text, books or video dubbing in that voice on your computer.',
          },
        ],
        items: [
          'Maintenance: version 0.13.3 dates from 20 December 2026; no stale-project warning applies.',
          'Price: free for personal, non-commercial use; paid work needs a licence.',
          'Source: public on GitHub under the PolyForm Noncommercial licence, so it is source-available rather than open source in the usual sense.',
          'Project age: the GitHub repository was created on 12 November 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or listened to Mimvox output of its own. Voice quality, speed and privacy behaviour are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Mimvox',
        content: '**Read the licence limits and the consent rules before you record anything.**',
        items: [
          'What the download does not include: the installer holds the app only; speech engine and models are fetched on first start, about 13 GB for one voice model and up to about 70 GB for everything, per the README.',
          'First start: the installers are not signed with a paid certificate, so Windows and macOS show a warning, per the [usage guide](https://github.com/tarpetos/mimvox/blob/master/docs/usage.md).',
          'A user report, open when checked: memory ran nearly out on Windows during a long audiobook job in version 0.10.4 ([#310](https://github.com/tarpetos/mimvox/issues/310)).',
          'Every generated voice carries a mark in the sound and a tag in the file that say it was made with Mimvox; the maker says the commercial number cannot be switched off.',
          'What this page adds: licence, hardware and consent limits in one place, with alternatives.',
        ],
        note: 'Sources read on 25 December 2026. PromptQuorum has not reproduced the reported problem.',
      },
      overview: {
        id: 'what-is-mimvox',
        title: 'What Is Mimvox?',
        content: [
          '**Mimvox is a desktop application for making a synthetic copy of a voice and using it for speech, audiobooks and video dubbing.** You drop in recordings or read a guided text; a short sample works at once, and with three minutes or more the app can train a closer voice model.',
          'Under the hood the README names OmniVoice for speech and RVC, trained with Applio, to bring the timbre closer. Optional parts add VoxCPM2, Chatterbox, ZONOS3-Mini, dots.tts and Qwen3-TTS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Installers are on the website and on GitHub Releases.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Windows (x64)',
            Details: 'setup.exe from [Releases](https://github.com/tarpetos/mimvox/releases/latest)',
          },
          {
            Option: 'macOS',
            Details: '.dmg for Apple Silicon; Intel Macs are not supported',
          },
          {
            Option: 'Linux (x64, ARM64)',
            Details: 'AppImage or .deb',
          },
          {
            Option: 'Website',
            Details: '[hevlich.com/mimvox](https://hevlich.com/mimvox/)',
          },
          {
            Option: 'Privacy policy',
            Details: '[hevlich.com/mimvox/privacy](https://hevlich.com/mimvox/privacy)',
          },
          {
            Option: 'Commercial licence',
            Details: '$29 plus VAT or sales tax once (799 Kč including VAT in Czechia)',
          },
        ],
        note: 'Version reviewed: 0.13.3. Each release lists SHA-256 checksums in SHA256SUMS.txt. The maker says to download only from the website or GitHub.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**A graphics card is recommended; without a supported one the app works but is several times slower.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Graphics memory',
            'What the sources say': '8 GB recommended; 12 GB runs every model (maker figures)',
          },
          {
            Item: 'Graphics cards',
            'What the sources say': 'NVIDIA, AMD RX 6000 and newer, Intel Arc and Core Ultra, Apple Silicon',
          },
          {
            Item: 'Processor only',
            'What the sources say': 'Works; a short sentence takes about 1 to 4 minutes per the README',
          },
          {
            Item: 'Disk',
            'What the sources say': 'About 13 GB and up; 22 GB and up with an AMD card on Linux',
          },
          {
            Item: 'Internet',
            'What the sources say': 'Needed for setup and the first use of the Normox text module',
          },
        ],
        note: 'AMD support on Windows and Intel graphics support are recent; the README says Intel graphics were not yet tested on Linux.',
      },
      features: {
        id: 'key-features',
        title: 'What the Project Describes',
        content: [
          '**None of these features has been tested by PromptQuorum.**',
        ],
        items: [
          '**Voice from recordings or a guided reading.** Presets take about 1, 6 to 7, or 15 to 20 minutes of reading.',
          '**Audiobooks.** EPUB, PDF with text, DOCX and other files become one audio file per chapter, with up to three voices.',
          '**Video dubbing.** Edit mode translates and re-voices a video and keeps music and effects.',
          '**Local API and MCP.** An OpenAI-compatible speech endpoint and an MCP server, both off until you turn them on.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Voice Consent and Data',
        content: [
          '**The project’s rule is: clone only your own voice, or a voice whose owner has given explicit permission.** The disclaimer asks for written permission where possible, bans cloning children’s voices, impersonation, fraud and getting around voice identification, and asks you to say that speech is synthetic where law or platform rules expect it. It notes that a voice model and reference recording are personal data, in many places biometric data.',
          'According to the privacy policy, texts, recordings and voices stay on your computer and the app has no ads, analytics or crash reports. It does connect to download models, to check GitHub for a new version (which you can turn off) and, in Commercial mode, to a licence server that receives the licence file, a random computer number and the app version.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements. PromptQuorum has not inspected network traffic. Voice and likeness laws differ by country, and this page is not legal advice.',
          },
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
            App: '[Voicebox](/power-local-llm/voicebox-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Voice studio that also dictates into other apps through Whisper',
          },
          {
            App: '[Applio](/power-local-llm/applio-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Converts existing audio into another voice and trains voice models',
          },
          {
            App: '[ebook2audiobook](/power-local-llm/ebook2audiobook-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0 code',
            'Key difference': 'Focused on turning e-books into audiobooks; default voices are non-commercial',
          },
        ],
        note: 'Choose Voicebox for dictation plus cloning, Applio for voice conversion, ebook2audiobook for books only. None was tested against Mimvox.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which languages are good enough without the 70-language model?',
            a: 'By the maker’s own measurement with the best of the four commercial-mode models, 56 languages were good, 10 fair and 4 weak (Bashkir, Basque, Mongolian, Welsh). A speech recogniser did the listening, not native speakers.',
          },
          {
            q: 'Does it work offline?',
            a: 'After setup the maker says it does, apart from the first use of Normox, update checks and newer module downloads.',
          },
          {
            q: 'Can a commercial user share the licence with a colleague?',
            a: 'No. The licence text ties it to one adult on one computer at a time; each colleague needs their own.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mimvox is a broad local voice app with an unusually plain consent policy and clear licence pages. The catch is commercial use: the widest-coverage model stays off limits, all output is marked, and the project is only weeks old. For personal narration on a capable computer it is worth a look; for paid work, test your language with one of the four permitted models in Personal mode before buying.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mimvox website](https://hevlich.com/mimvox/) — features, requirements and safety notes, read 25 December 2026',
          '[Mimvox on GitHub](https://github.com/tarpetos/mimvox) — README, releases and commits',
          '[Commercial licence](https://hevlich.com/mimvox/commercial) — price and limits',
          '[Privacy policy](https://hevlich.com/mimvox/privacy) — data flows, valid from 19 December 2026',
          '[Disclaimer and terms of use](https://github.com/tarpetos/mimvox/blob/master/DISCLAIMER.md) — consent and prohibited uses',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Voicebox Review](/power-local-llm/voicebox-review) — a free local voice studio with cloning and dictation.',
          '[Applio Review](/power-local-llm/applio-review) — open-source voice conversion and training.',
          '[ebook2audiobook Review](/power-local-llm/ebook2audiobook-review) — books to audio with local models.',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mimvox Review: Paid Work Rules Out Its 70-Language Model',
      description: 'Mimvox review: local voice cloning for Windows, Mac and Linux. Free for personal use, but the 70-language voice model is barred from paid work.',
      url: 'https://www.promptquorum.com/power-local-llm/mimvox-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'People who want to clone their own voice on their own computer',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Mimvox',
        },
        {
          '@type': 'Thing',
          name: 'Voice cloning',
        },
        {
          '@type': 'Thing',
          name: 'Text-to-speech',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mimvox-review',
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
          name: 'Mimvox Review',
          item: 'https://www.promptquorum.com/power-local-llm/mimvox-review',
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
    title: 'Mimvox Review: Bezahlte Arbeit schließt das 70-Sprachen-Modell aus',
    seoTitle: 'Mimvox Review: Hauptmodell nicht für bezahlte Arbeit',
    intro: 'Mimvox ist eine Desktop-App, die eine Stimme klont und eingetippten Text damit auf Ihrem eigenen Computer spricht, entwickelt von Taras Hevlich, einem Einzelunternehmer in Prag. Dieser Beitrag stützt sich auf die offizielle Website, das Repository und die Lizenzseiten, gelesen am 25. Dezember 2026; PromptQuorum hat Mimvox weder installiert noch getestet. Version 0.13.3 erschien am 20. Dezember 2026, die neueste Code-Änderung stammt vom 25. Dezember 2026.',
    metaDescription: 'Mimvox Review: lokales Voice Cloning für Windows, Mac und Linux. Privat kostenlos, doch das 70-Sprachen-Modell ist für bezahlte Arbeit gesperrt.',
    twitterDescription: 'Mimvox klont Ihre eigene Stimme lokal. Was bezahlte Arbeit ändert, welche Hardware nötig ist und welche Einwilligungsregeln gelten.',
    audience: 'Menschen, die eine eigene lokale Sprachausgabe oder Hörbücher und Videovertonungen mit der eigenen Stimme wollen und vorher Lizenz- und Hardwaregrenzen kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mimvox Review',
    targetKeywords: [
      'mimvox review',
      'mimvox stimme klonen',
      'mimvox kommerzielle lizenz',
      'lokales voice cloning',
      'text to speech offline eigene stimme',
      'mimvox voraussetzungen',
      'mimvox vs voicebox',
    ],
    current_models_mentioned: [
      'OmniVoice',
      'Chatterbox',
      'VoxCPM2',
      'Qwen3-TTS',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD GPU',
      'Intel Arc',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Mimvox ist eine für den privaten Gebrauch kostenlose Desktop-App für Windows, Linux und Macs mit Apple Silicon, die Ihre Stimme klont und Texte lokal damit vorliest.** **Prüfen Sie vor bezahlten Aufträgen das Modell: Die kommerzielle Lizenz deckt ausgerechnet das einzige Modell für alle 70 Sprachen nicht ab.**',
    quickAnswerTop: {
      de: {
        question: 'Darf man Mimvox-Stimmen für bezahlte Arbeit nutzen?',
        answer: 'Nur mit kommerzieller Lizenz und mit einem Sprachmodell, das es erlaubt. Die Lizenzseite des Herstellers nennt einmalig 29 $ zzgl. Mehrwert- oder Umsatzsteuer für eine Person auf jeweils einem Computer.',
        bullets: [
          'ZONOS3-Mini, dots.tts, VoxCPM2 und Chatterbox funktionieren im Commercial mode.',
          'Im Personal mode erzeugte Aufnahmen bleiben nicht kommerziell, auch nach dem Kauf.',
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
        label: 'Vor der Installation von Mimvox',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Mimvox?',
        anchor: 'what-is-mimvox',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Was das Projekt beschreibt',
        anchor: 'key-features',
      },
      {
        label: 'Einwilligung zur Stimme und Daten',
        anchor: 'privacy',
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
            text: 'Mimvox nimmt eine Stimme auf oder importiert sie und spricht damit beliebigen Text, laut Hersteller ohne Ihre Aufnahmen hochzuladen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine App, geben ihr eine Aufnahme von sich, und sie liest Texte, Bücher oder Videovertonungen auf Ihrem Computer mit dieser Stimme.',
          },
        ],
        items: [
          'Pflege: Version 0.13.3 stammt vom 20. Dezember 2026; ein Veraltet-Hinweis entfällt.',
          'Preis: kostenlos für private, nicht kommerzielle Nutzung; bezahlte Arbeit braucht eine Lizenz.',
          'Quellcode: öffentlich auf GitHub unter der PolyForm-Noncommercial-Lizenz, also einsehbar, aber nicht Open Source im üblichen Sinn.',
          'Projektalter: Das GitHub-Repository wurde am 12. November 2026 angelegt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Mimvox nicht installiert oder ausgeführt und keine eigenen Ausgaben angehört. Stimmqualität, Tempo und Datenschutzverhalten werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Mimvox',
        content: '**Lesen Sie die Lizenzgrenzen und Einwilligungsregeln, bevor Sie etwas aufnehmen.**',
        items: [
          'Was der Download nicht enthält: Das Installationspaket bringt nur die App mit; Sprach-Engine und Modelle werden beim ersten Start geladen, laut README etwa 13 GB für ein Stimmmodell und bis etwa 70 GB für alles.',
          'Erster Start: Die Installationsdateien sind nicht mit einem bezahlten Zertifikat signiert, daher warnen Windows und macOS, so die [Anleitung](https://github.com/tarpetos/mimvox/blob/master/docs/usage.md).',
          'Ein bei der Prüfung offener Nutzerbericht: Unter Windows ging bei einem langen Hörbuchauftrag mit Version 0.10.4 der Speicher fast aus ([#310](https://github.com/tarpetos/mimvox/issues/310)).',
          'Jede erzeugte Stimme trägt eine Markierung im Klang und einen Datei-Tag, die auf Mimvox hinweisen; die kommerzielle Nummer lässt sich laut Hersteller nicht abschalten.',
          'Was diese Seite ergänzt: Lizenz-, Hardware- und Einwilligungsgrenzen an einem Ort, samt Alternativen.',
        ],
        note: 'Quellen gelesen am 25. Dezember 2026. PromptQuorum hat das gemeldete Problem nicht nachgestellt.',
      },
      overview: {
        id: 'what-is-mimvox',
        title: 'Was ist Mimvox?',
        content: [
          '**Mimvox ist eine Desktop-Anwendung, mit der man eine synthetische Kopie einer Stimme erstellt und für Sprachausgabe, Hörbücher und Videovertonung nutzt.** Sie legen Aufnahmen hinein oder lesen einen geführten Text vor; eine kurze Probe funktioniert sofort, ab drei Minuten kann die App ein genaueres Stimmmodell trainieren.',
          'Laut README erzeugt OmniVoice die Sprache, und RVC, mit Applio trainiert, rückt die Klangfarbe näher an das Original. Optionale Teile ergänzen VoxCPM2, Chatterbox, ZONOS3-Mini, dots.tts und Qwen3-TTS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Installationsdateien gibt es auf der Website und in den GitHub Releases.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Windows (x64)',
            Angaben: 'setup.exe aus den [Releases](https://github.com/tarpetos/mimvox/releases/latest)',
          },
          {
            Punkt: 'macOS',
            Angaben: '.dmg für Apple Silicon; Intel-Macs werden nicht unterstützt',
          },
          {
            Punkt: 'Linux (x64, ARM64)',
            Angaben: 'AppImage oder .deb',
          },
          {
            Punkt: 'Website',
            Angaben: '[hevlich.com/mimvox](https://hevlich.com/mimvox/)',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[hevlich.com/mimvox/privacy](https://hevlich.com/mimvox/privacy)',
          },
          {
            Punkt: 'Kommerzielle Lizenz',
            Angaben: 'einmalig 29 $ zzgl. Mehrwert- oder Umsatzsteuer (799 Kč inklusive Steuer in Tschechien)',
          },
        ],
        note: 'Betrachtete Version: 0.13.3. Jede Veröffentlichung listet SHA-256-Prüfsummen in SHA256SUMS.txt. Laut Hersteller nur von der Website oder GitHub laden. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Eine Grafikkarte wird empfohlen; ohne unterstützte Karte läuft die App, aber um ein Mehrfaches langsamer.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Grafikspeicher',
            'Laut Quellen': '8 GB empfohlen; 12 GB reichen für jedes Modell (Herstellerangaben)',
          },
          {
            Punkt: 'Grafikkarten',
            'Laut Quellen': 'NVIDIA, AMD ab RX 6000, Intel Arc und Core Ultra, Apple Silicon',
          },
          {
            Punkt: 'Nur Prozessor',
            'Laut Quellen': 'Funktioniert; ein kurzer Satz dauert laut README etwa 1 bis 4 Minuten',
          },
          {
            Punkt: 'Speicherplatz',
            'Laut Quellen': 'Ab etwa 13 GB; ab 22 GB mit AMD-Karte unter Linux',
          },
          {
            Punkt: 'Internet',
            'Laut Quellen': 'Für Einrichtung und erste Nutzung des Textmoduls Normox nötig',
          },
        ],
        note: 'Die Unterstützung für AMD unter Windows und für Intel-Grafik ist neu; laut README wurde Intel-Grafik unter Linux noch nicht getestet.',
      },
      features: {
        id: 'key-features',
        title: 'Was das Projekt beschreibt',
        content: [
          '**Keine dieser Funktionen wurde von PromptQuorum getestet.**',
        ],
        items: [
          '**Stimme aus Aufnahmen oder geführtem Lesen.** Die Voreinstellungen brauchen etwa 1, 6 bis 7 oder 15 bis 20 Minuten Lesen.',
          '**Hörbücher.** EPUB, PDF mit Text, DOCX und weitere Dateien werden zu einer Audiodatei pro Kapitel, mit bis zu drei Stimmen.',
          '**Videovertonung.** Der Edit-Modus übersetzt und vertont ein Video neu und behält Musik und Effekte.',
          '**Lokale API und MCP.** Ein OpenAI-kompatibler Sprach-Endpunkt und ein MCP-Server, beide erst nach dem Einschalten aktiv.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Einwilligung zur Stimme und Daten',
        content: [
          '**Die Regel des Projekts lautet: Klonen Sie nur Ihre eigene Stimme oder eine Stimme, deren Inhaber ausdrücklich zugestimmt hat.** Der Haftungsausschluss verlangt möglichst eine schriftliche Zustimmung, verbietet das Klonen von Kinderstimmen, Nachahmung, Betrug und das Umgehen von Stimmerkennung und fordert, synthetische Sprache zu kennzeichnen, wo Gesetz oder Plattformregeln das erwarten. Er weist darauf hin, dass Stimmmodell und Referenzaufnahme personenbezogene, vielerorts biometrische Daten sind.',
          'Laut Datenschutzerklärung bleiben Texte, Aufnahmen und Stimmen auf Ihrem Computer, und die App hat keine Werbung, Analyse oder Absturzberichte. Verbindungen gibt es zum Laden von Modellen, zur abschaltbaren Versionsprüfung bei GitHub und im Commercial mode zu einem Lizenzserver, der Lizenzdatei, eine zufällige Computernummer und die App-Version erhält.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Herstellers. PromptQuorum hat den Netzwerkverkehr nicht untersucht. Regeln zu Stimme und Persönlichkeitsrecht unterscheiden sich je nach Land; diese Seite ist keine Rechtsberatung.',
          },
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
            App: '[Voicebox](/de/power-local-llm/voicebox-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Sprachstudio, das mit Whisper auch in andere Apps diktiert',
          },
          {
            App: '[Applio](/de/power-local-llm/applio-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Wandelt vorhandene Aufnahmen in eine andere Stimme um und trainiert Stimmmodelle',
          },
          {
            App: '[ebook2audiobook](/de/power-local-llm/ebook2audiobook-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Code Apache-2.0',
            'Wichtigster Unterschied': 'Auf Hörbücher aus E-Books spezialisiert; Standardstimmen nicht kommerziell',
          },
        ],
        note: 'Voicebox für Diktat plus Klonen, Applio für Stimmumwandlung, ebook2audiobook nur für Bücher. Keines wurde gegen Mimvox getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welche Sprachen sind ohne das 70-Sprachen-Modell gut genug?',
            a: 'Nach der eigenen Messung des Herstellers mit dem jeweils besten der vier erlaubten Modelle waren 56 Sprachen gut, 10 mittel und 4 schwach (Baschkirisch, Baskisch, Mongolisch, Walisisch). Zugehört hat eine Spracherkennung, keine Muttersprachler.',
          },
          {
            q: 'Funktioniert Mimvox offline?',
            a: 'Nach der Einrichtung laut Hersteller ja, abgesehen von der ersten Normox-Nutzung, Versionsprüfungen und neueren Modul-Downloads.',
          },
          {
            q: 'Kann ich die Lizenz mit Kollegen teilen?',
            a: 'Nein. Der Lizenztext bindet sie an eine volljährige Person auf jeweils einem Computer; jeder Kollege braucht eine eigene.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Mimvox ist eine breit angelegte lokale Sprach-App mit ungewöhnlich klarer Einwilligungsregel und verständlichen Lizenzseiten. Der Haken liegt bei der kommerziellen Nutzung: Das Modell mit der größten Sprachabdeckung bleibt gesperrt, jede Ausgabe ist markiert, und das Projekt ist erst wenige Wochen alt. Für private Vertonung auf einem starken Rechner lohnt ein Blick; wer damit verdienen will, sollte vor dem Kauf im Personal mode seine Sprache mit einem der vier erlaubten Modelle prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Mimvox website](https://hevlich.com/mimvox/) — Funktionen, Anforderungen und Sicherheitshinweise, gelesen am 25. Dezember 2026',
          '[Mimvox on GitHub](https://github.com/tarpetos/mimvox) — README, Releases und Commits',
          '[Commercial licence](https://hevlich.com/mimvox/commercial) — Preis und Grenzen',
          '[Privacy policy](https://hevlich.com/mimvox/privacy) — Datenflüsse, gültig seit 19. Dezember 2026',
          '[Disclaimer and terms of use](https://github.com/tarpetos/mimvox/blob/master/DISCLAIMER.md) — Einwilligung und verbotene Nutzung',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Voicebox Review](/de/power-local-llm/voicebox-review) — kostenloses lokales Sprachstudio mit Klonen und Diktat.',
          '[Applio Review](/de/power-local-llm/applio-review) — quelloffene Stimmumwandlung und Training.',
          '[ebook2audiobook Review](/de/power-local-llm/ebook2audiobook-review) — Bücher mit lokalen Modellen vertonen.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Reseña de Mimvox: el trabajo de pago excluye su modelo de 70 idiomas',
    seoTitle: 'Mimvox: el trabajo de pago excluye su modelo principal',
    intro: 'Mimvox es una aplicación de escritorio que clona una voz y lee con ella el texto que escribes en tu propio ordenador, creada por Taras Hevlich, autónomo en Praga. Esta reseña se basa en la web oficial, el repositorio y las páginas de licencia leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Mimvox. La versión 0.13.3 salió el 20 de diciembre de 2026 y el último cambio de código es del 25 de diciembre de 2026.',
    metaDescription: 'Reseña de Mimvox: clonación de voz local para Windows, Mac y Linux. Gratis para uso personal, pero el modelo de 70 idiomas no sirve para cobrar.',
    twitterDescription: 'Mimvox clona tu voz en local. Qué cambia con el trabajo de pago, qué hardware pide y qué reglas de consentimiento aplican.',
    audience: 'Quienes quieren una voz propia en local para leer texto, crear audiolibros o doblar vídeos y necesitan conocer antes los límites de licencia y hardware.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Mimvox',
    targetKeywords: [
      'mimvox reseña',
      'mimvox clonar voz',
      'mimvox licencia comercial',
      'clonación de voz local',
      'texto a voz sin conexión con tu voz',
      'requisitos de mimvox',
      'mimvox vs voicebox',
    ],
    current_models_mentioned: [
      'OmniVoice',
      'Chatterbox',
      'VoxCPM2',
      'Qwen3-TTS',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD GPU',
      'Intel Arc',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Mimvox es una aplicación de escritorio, gratuita para uso personal, para Windows, Linux y Mac con Apple Silicon, que clona tu voz y lee texto con ella en local.** **Antes de cobrar por el resultado, revisa el modelo: la licencia comercial no cubre el único que habla los 70 idiomas.**',
    quickAnswerTop: {
      es: {
        question: '¿Se pueden usar las voces de Mimvox en trabajos de pago?',
        answer: 'Solo con licencia comercial y con un modelo de voz que lo permita. La página de licencia del creador indica un pago único de 29 $ más IVA o impuesto sobre ventas, para una persona en un ordenador a la vez.',
        bullets: [
          'ZONOS3-Mini, dots.tts, VoxCPM2 y Chatterbox funcionan en modo comercial.',
          'El audio creado en modo personal sigue siendo no comercial aunque luego compres.',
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
        label: 'Antes de instalar Mimvox',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Mimvox?',
        anchor: 'what-is-mimvox',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Lo que describe el proyecto',
        anchor: 'key-features',
      },
      {
        label: 'Consentimiento de voz y datos',
        anchor: 'privacy',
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
            text: 'Mimvox graba o importa una voz y después lee con ella cualquier texto, sin subir tus grabaciones, según el creador.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas una aplicación, le das una grabación tuya y lee textos, libros o doblajes con esa voz en tu ordenador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.13.3 es del 20 de diciembre de 2026; no procede aviso de proyecto abandonado.',
          'Precio: gratis para uso personal y no comercial; el trabajo de pago exige licencia.',
          'Código: público en GitHub bajo la licencia PolyForm Noncommercial, así que es código visible, no código abierto en el sentido habitual.',
          'Antigüedad: el repositorio de GitHub se creó el 12 de noviembre de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni escuchado resultados propios de Mimvox. No valoramos la calidad de voz, la velocidad ni el comportamiento de privacidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Mimvox',
        content: '**Lee los límites de la licencia y las reglas de consentimiento antes de grabar nada.**',
        items: [
          'Lo que la descarga no incluye: el instalador solo trae la aplicación; el motor y los modelos se descargan al primer arranque, unos 13 GB con un modelo de voz y hasta unos 70 GB con todo, según el README.',
          'Primer arranque: los instaladores no están firmados con un certificado de pago, así que Windows y macOS avisan, según la [guía de uso](https://github.com/tarpetos/mimvox/blob/master/docs/usage.md).',
          'Informe de un usuario, abierto al revisar: la memoria casi se agotó en Windows durante un audiolibro largo con la versión 0.10.4 ([#310](https://github.com/tarpetos/mimvox/issues/310)).',
          'Cada voz generada lleva una marca en el sonido y una etiqueta en el archivo que señalan a Mimvox; el creador indica que el número comercial no se puede desactivar.',
          'Qué añade esta página: límites de licencia, hardware y consentimiento en un solo sitio, con alternativas.',
        ],
        note: 'Fuentes leídas el 25 de diciembre de 2026. PromptQuorum no ha reproducido el problema descrito.',
      },
      overview: {
        id: 'what-is-mimvox',
        title: '¿Qué es Mimvox?',
        content: [
          '**Mimvox es una aplicación de escritorio para crear una copia sintética de una voz y usarla en locución, audiolibros y doblaje de vídeo.** Cargas grabaciones o lees un texto guiado; una muestra corta sirve al momento y, con tres minutos o más, la aplicación puede entrenar un modelo más fiel.',
          'Según el README, OmniVoice genera el habla y RVC, entrenado con Applio, acerca el timbre. Los módulos opcionales añaden VoxCPM2, Chatterbox, ZONOS3-Mini, dots.tts y Qwen3-TTS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Los instaladores están en la web y en GitHub Releases.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'Windows (x64)',
            Detalles: 'setup.exe en [Releases](https://github.com/tarpetos/mimvox/releases/latest)',
          },
          {
            Opción: 'macOS',
            Detalles: '.dmg para Apple Silicon; los Mac con Intel no están soportados',
          },
          {
            Opción: 'Linux (x64, ARM64)',
            Detalles: 'AppImage o .deb',
          },
          {
            Opción: 'Sitio web',
            Detalles: '[hevlich.com/mimvox](https://hevlich.com/mimvox/)',
          },
          {
            Opción: 'Política de privacidad',
            Detalles: '[hevlich.com/mimvox/privacy](https://hevlich.com/mimvox/privacy)',
          },
          {
            Opción: 'Licencia comercial',
            Detalles: '29 $ más impuestos, pago único (799 Kč con IVA en Chequia)',
          },
        ],
        note: 'Versión revisada: 0.13.3. Cada versión publica sumas SHA-256 en SHA256SUMS.txt. El creador pide descargar solo de la web o de GitHub. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Se recomienda una tarjeta gráfica; sin una compatible funciona, pero varias veces más lento.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Memoria gráfica',
            'Lo que dicen las fuentes': '8 GB recomendados; con 12 GB funcionan todos los modelos (cifras del creador)',
          },
          {
            Elemento: 'Tarjetas',
            'Lo que dicen las fuentes': 'NVIDIA, AMD RX 6000 o posterior, Intel Arc y Core Ultra, Apple Silicon',
          },
          {
            Elemento: 'Solo procesador',
            'Lo que dicen las fuentes': 'Funciona; una frase corta tarda entre 1 y 4 minutos según el README',
          },
          {
            Elemento: 'Disco',
            'Lo que dicen las fuentes': 'Desde unos 13 GB; desde 22 GB con tarjeta AMD en Linux',
          },
          {
            Elemento: 'Internet',
            'Lo que dicen las fuentes': 'Necesaria para la instalación y el primer uso del módulo de texto Normox',
          },
        ],
        note: 'El soporte de AMD en Windows y de gráficas Intel es reciente; según el README, Intel aún no se ha probado en Linux.',
      },
      features: {
        id: 'key-features',
        title: 'Lo que describe el proyecto',
        content: [
          '**PromptQuorum no ha probado ninguna de estas funciones.**',
        ],
        items: [
          '**Voz a partir de grabaciones o lectura guiada.** Los ajustes piden unos 1, 6 a 7 o 15 a 20 minutos de lectura.',
          '**Audiolibros.** EPUB, PDF con texto, DOCX y otros pasan a un archivo de audio por capítulo, con hasta tres voces.',
          '**Doblaje de vídeo.** El modo Edit traduce y vuelve a poner voz a un vídeo conservando música y efectos.',
          '**API local y MCP.** Un punto de acceso de voz compatible con OpenAI y un servidor MCP, desactivados hasta que los enciendas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Consentimiento de voz y datos',
        content: [
          '**La regla del proyecto es clonar solo tu propia voz o la de quien te haya dado permiso expreso.** El descargo pide permiso por escrito cuando sea posible, prohíbe clonar voces de niños, suplantar, estafar y burlar la identificación por voz, y pide avisar de que el audio es sintético cuando la ley o la plataforma lo esperen. Recuerda que un modelo de voz y la grabación de referencia son datos personales, y en muchos lugares biométricos.',
          'Según la política de privacidad, textos, grabaciones y voces se quedan en tu ordenador y la aplicación no lleva anuncios, analítica ni informes de fallos. Sí se conecta para descargar modelos, para buscar versiones nuevas en GitHub (se puede desactivar) y, en modo comercial, a un servidor de licencias que recibe el archivo de licencia, un número aleatorio del equipo y la versión.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador. PromptQuorum no ha inspeccionado el tráfico de red. Las leyes sobre voz e imagen varían según el país y esta página no es asesoramiento legal.',
          },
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
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Voicebox](/es/power-local-llm/voicebox-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Estudio de voz que además dicta en otras apps con Whisper',
          },
          {
            App: '[Applio](/es/power-local-llm/applio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Convierte audio existente a otra voz y entrena modelos de voz',
          },
          {
            App: '[ebook2audiobook](/es/power-local-llm/ebook2audiobook-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / código Apache-2.0',
            'Diferencia principal': 'Centrado en convertir libros electrónicos en audiolibros; voces por defecto no comerciales',
          },
        ],
        note: 'Voicebox para dictado y clonación, Applio para conversión de voz, ebook2audiobook solo para libros. Ninguno se ha comparado en pruebas con Mimvox.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué idiomas quedan bien sin el modelo de 70?',
            a: 'Según la medición del propio creador con el mejor de los cuatro modelos permitidos, 56 idiomas salieron bien, 10 regular y 4 flojo (baskir, euskera, mongol y galés). Escuchó un reconocedor de voz, no hablantes nativos.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Tras la instalación, el creador dice que sí, salvo el primer uso de Normox, la búsqueda de actualizaciones y descargas de módulos nuevos.',
          },
          {
            q: '¿Puedo compartir la licencia con un colega?',
            a: 'No. El texto la limita a un adulto en un ordenador a la vez; cada persona necesita la suya.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Mimvox es una aplicación de voz local muy completa, con una regla de consentimiento clara y páginas de licencia comprensibles. La pega está en el uso comercial: el modelo con más idiomas queda fuera, todo el audio va marcado y el proyecto tiene pocas semanas. Para narración personal en un buen equipo merece una mirada; para cobrar, prueba tu idioma en modo personal con uno de los cuatro modelos permitidos antes de comprar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Mimvox website](https://hevlich.com/mimvox/) — funciones, requisitos y avisos, leído el 25 de diciembre de 2026',
          '[Mimvox on GitHub](https://github.com/tarpetos/mimvox) — README, versiones y cambios',
          '[Commercial licence](https://hevlich.com/mimvox/commercial) — precio y límites',
          '[Privacy policy](https://hevlich.com/mimvox/privacy) — flujos de datos, vigente desde el 19 de diciembre de 2026',
          '[Disclaimer and terms of use](https://github.com/tarpetos/mimvox/blob/master/DISCLAIMER.md) — consentimiento y usos prohibidos',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Voicebox](/es/power-local-llm/voicebox-review) — estudio de voz local gratuito con clonación y dictado.',
          '[Reseña de Applio](/es/power-local-llm/applio-review) — conversión y entrenamiento de voz de código abierto.',
          '[Reseña de ebook2audiobook](/es/power-local-llm/ebook2audiobook-review) — libros a audio con modelos locales.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Avis Mimvox : le travail payant exclut son modèle 70 langues',
    seoTitle: 'Mimvox : le travail payant exclut son modèle principal',
    intro: 'Mimvox est une application de bureau qui clone une voix et lit avec elle le texte saisi, sur votre propre ordinateur, développée par Taras Hevlich, entrepreneur individuel à Prague. Cet avis repose sur le site officiel, le dépôt et les pages de licence consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Mimvox. La version 0.13.3 date du 20 décembre 2026 et la dernière modification du code du 25 décembre 2026.',
    metaDescription: 'Avis Mimvox : clonage vocal local sous Windows, Mac et Linux. Gratuit en usage personnel, mais le modèle 70 langues est exclu du travail payant.',
    twitterDescription: 'Mimvox clone votre voix en local. Ce que change le travail payant, le matériel requis et les règles de consentement.',
    audience: 'Les personnes qui veulent une voix locale à elles pour lire du texte, produire des livres audio ou doubler des vidéos, et connaître d’abord les limites de licence et de matériel.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Mimvox',
    targetKeywords: [
      'mimvox avis',
      'mimvox cloner sa voix',
      'mimvox licence commerciale',
      'clonage vocal local',
      'synthèse vocale hors ligne avec sa voix',
      'configuration requise mimvox',
      'mimvox vs voicebox',
    ],
    current_models_mentioned: [
      'OmniVoice',
      'Chatterbox',
      'VoxCPM2',
      'Qwen3-TTS',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD GPU',
      'Intel Arc',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Mimvox est une application de bureau, gratuite en usage personnel, pour Windows, Linux et les Mac Apple Silicon, qui clone votre voix et lit du texte en local.** **Avant tout travail rémunéré, vérifiez le modèle : la licence commerciale ne couvre pas le seul qui parle les 70 langues.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on utiliser les voix Mimvox pour un travail payant ?',
        answer: 'Seulement avec la licence commerciale et un modèle vocal qui l’autorise. La page de licence de l’auteur indique 29 $ plus TVA ou taxe, en une fois, pour une personne sur un ordinateur à la fois.',
        bullets: [
          'ZONOS3-Mini, dots.tts, VoxCPM2 et Chatterbox fonctionnent en mode commercial.',
          'L’audio créé en mode personnel reste non commercial, même après l’achat.',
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
        label: 'Avant d’installer Mimvox',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Mimvox ?',
        anchor: 'what-is-mimvox',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Ce que décrit le projet',
        anchor: 'key-features',
      },
      {
        label: 'Consentement vocal et données',
        anchor: 'privacy',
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
        label: 'À lire aussi',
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
            text: 'Mimvox enregistre ou importe une voix puis lit avec elle n’importe quel texte, sans envoyer vos enregistrements, selon l’auteur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez une application, lui donnez un enregistrement de vous, et elle lit textes, livres ou doublages avec cette voix sur votre ordinateur.',
          },
        ],
        items: [
          'Maintenance : la version 0.13.3 date du 20 décembre 2026 ; aucun avertissement d’abandon ne s’applique.',
          'Prix : gratuit pour un usage personnel non commercial ; le travail payant demande une licence.',
          'Code : public sur GitHub sous licence PolyForm Noncommercial, donc consultable mais pas open source au sens habituel.',
          'Ancienneté : le dépôt GitHub a été créé le 12 novembre 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté Mimvox, ni écouté de sorties produites par ses soins. Qualité vocale, vitesse et comportement en matière de vie privée ne sont pas évalués.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Mimvox',
        content: '**Lisez les limites de licence et les règles de consentement avant d’enregistrer quoi que ce soit.**',
        items: [
          'Ce que le téléchargement ne contient pas : l’installateur n’apporte que l’application ; moteur et modèles sont récupérés au premier lancement, environ 13 Go avec un modèle vocal et jusqu’à environ 70 Go au complet, selon le README.',
          'Premier lancement : les installateurs ne sont pas signés avec un certificat payant, d’où un avertissement de Windows et macOS, selon le [guide d’utilisation](https://github.com/tarpetos/mimvox/blob/master/docs/usage.md).',
          'Signalement d’un utilisateur, encore ouvert lors de la vérification : mémoire presque saturée sous Windows pendant un long livre audio avec la version 0.10.4 ([#310](https://github.com/tarpetos/mimvox/issues/310)).',
          'Chaque voix générée porte une marque sonore et une étiquette de fichier qui renvoient à Mimvox ; selon l’auteur, le numéro commercial ne peut pas être désactivé.',
          'Ce que cette page ajoute : limites de licence, de matériel et de consentement réunies, avec des alternatives.',
        ],
        note: 'Sources consultées le 25 décembre 2026. PromptQuorum n’a pas reproduit le problème signalé.',
      },
      overview: {
        id: 'what-is-mimvox',
        title: 'Qu’est-ce que Mimvox ?',
        content: [
          '**Mimvox est une application de bureau qui fabrique une copie synthétique d’une voix et l’utilise pour la lecture, les livres audio et le doublage vidéo.** Vous déposez des enregistrements ou lisez un texte guidé ; un court extrait suffit pour commencer et, à partir de trois minutes, l’application peut entraîner un modèle plus fidèle.',
          'Selon le README, OmniVoice produit la parole et RVC, entraîné avec Applio, rapproche le timbre. Des modules optionnels ajoutent VoxCPM2, Chatterbox, ZONOS3-Mini, dots.tts et Qwen3-TTS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Les installateurs sont sur le site et dans les GitHub Releases.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'Windows (x64)',
            Détails: 'setup.exe dans les [Releases](https://github.com/tarpetos/mimvox/releases/latest)',
          },
          {
            Option: 'macOS',
            Détails: '.dmg pour Apple Silicon ; les Mac Intel ne sont pas pris en charge',
          },
          {
            Option: 'Linux (x64, ARM64)',
            Détails: 'AppImage ou .deb',
          },
          {
            Option: 'Site web',
            Détails: '[hevlich.com/mimvox](https://hevlich.com/mimvox/)',
          },
          {
            Option: 'Politique de confidentialité',
            Détails: '[hevlich.com/mimvox/privacy](https://hevlich.com/mimvox/privacy)',
          },
          {
            Option: 'Licence commerciale',
            Détails: '29 $ plus taxes, en une fois (799 Kč TTC en Tchéquie)',
          },
        ],
        note: 'Version examinée : 0.13.3. Chaque version publie des sommes SHA-256 dans SHA256SUMS.txt. L’auteur demande de télécharger uniquement depuis le site ou GitHub. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Une carte graphique est recommandée ; sans carte compatible, l’application fonctionne mais plusieurs fois plus lentement.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mémoire graphique',
            'Ce que disent les sources': '8 Go recommandés ; 12 Go suffisent à tous les modèles (chiffres de l’auteur)',
          },
          {
            'Élément': 'Cartes',
            'Ce que disent les sources': 'NVIDIA, AMD RX 6000 et plus récentes, Intel Arc et Core Ultra, Apple Silicon',
          },
          {
            'Élément': 'Processeur seul',
            'Ce que disent les sources': 'Fonctionne ; une phrase courte prend environ 1 à 4 minutes selon le README',
          },
          {
            'Élément': 'Disque',
            'Ce que disent les sources': 'À partir d’environ 13 Go ; 22 Go avec une carte AMD sous Linux',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Nécessaire à l’installation et au premier usage du module de texte Normox',
          },
        ],
        note: 'La prise en charge d’AMD sous Windows et des puces graphiques Intel est récente ; selon le README, Intel n’a pas encore été testé sous Linux.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que décrit le projet',
        content: [
          '**PromptQuorum n’a testé aucune de ces fonctions.**',
        ],
        items: [
          '**Voix à partir d’enregistrements ou d’une lecture guidée.** Les préréglages demandent environ 1, 6 à 7 ou 15 à 20 minutes de lecture.',
          '**Livres audio.** EPUB, PDF avec texte, DOCX et autres deviennent un fichier audio par chapitre, avec jusqu’à trois voix.',
          '**Doublage vidéo.** Le mode Edit traduit et redouble une vidéo en gardant musique et effets.',
          '**API locale et MCP.** Un point d’accès vocal compatible OpenAI et un serveur MCP, désactivés tant que vous ne les activez pas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Consentement vocal et données',
        content: [
          '**La règle du projet : ne clonez que votre propre voix, ou celle d’une personne qui l’a explicitement autorisé.** L’avertissement légal demande si possible un accord écrit, interdit de cloner des voix d’enfants, l’usurpation, la fraude et le contournement de l’identification vocale, et demande de signaler la parole synthétique quand la loi ou la plateforme l’attendent. Il rappelle qu’un modèle vocal et son enregistrement de référence sont des données personnelles, souvent biométriques.',
          'Selon la politique de confidentialité, textes, enregistrements et voix restent sur votre ordinateur, sans publicité, analyse ni rapports de plantage. L’application se connecte pour télécharger des modèles, vérifier les mises à jour sur GitHub (désactivable) et, en mode commercial, vers un serveur de licences qui reçoit le fichier de licence, un numéro aléatoire de machine et la version.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit des déclarations de l’auteur. PromptQuorum n’a pas inspecté le trafic réseau. Le droit à la voix et à l’image varie selon les pays ; cette page n’est pas un conseil juridique.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Appli',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Appli: '[Voicebox](/fr/power-local-llm/voicebox-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Studio vocal qui dicte aussi dans d’autres applis avec Whisper',
          },
          {
            Appli: '[Applio](/fr/power-local-llm/applio-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Convertit un audio existant vers une autre voix et entraîne des modèles',
          },
          {
            Appli: '[ebook2audiobook](/fr/power-local-llm/ebook2audiobook-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / code Apache-2.0',
            'Différence principale': 'Spécialisé dans les livres audio à partir de livres numériques ; voix par défaut non commerciales',
          },
        ],
        note: 'Voicebox pour dictée et clonage, Applio pour la conversion vocale, ebook2audiobook pour les seuls livres. Aucun n’a été testé face à Mimvox.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelles langues restent correctes sans le modèle 70 langues ?',
            a: 'D’après la mesure de l’auteur avec le meilleur des quatre modèles autorisés, 56 langues sont bonnes, 10 moyennes et 4 faibles (bachkir, basque, mongol, gallois). L’écoute a été faite par un logiciel de reconnaissance, pas par des natifs.',
          },
          {
            q: 'Fonctionne-t-il hors ligne ?',
            a: 'Après l’installation, oui selon l’auteur, hormis le premier usage de Normox, la vérification des mises à jour et les nouveaux téléchargements de modules.',
          },
          {
            q: 'Puis-je partager la licence avec un collègue ?',
            a: 'Non. Le texte la réserve à un adulte sur un ordinateur à la fois ; chacun doit avoir la sienne.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mimvox est une application vocale locale très complète, avec une règle de consentement nette et des pages de licence lisibles. Le point faible est l’usage commercial : le modèle le plus polyglotte reste exclu, toute sortie est marquée et le projet n’a que quelques semaines. Pour de la narration personnelle sur une machine solide, il mérite un coup d’œil ; pour facturer, testez d’abord votre langue en mode personnel avec l’un des quatre modèles autorisés.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mimvox website](https://hevlich.com/mimvox/) — fonctions, configuration et avertissements, consulté le 25 décembre 2026',
          '[Mimvox on GitHub](https://github.com/tarpetos/mimvox) — README, versions et commits',
          '[Commercial licence](https://hevlich.com/mimvox/commercial) — prix et limites',
          '[Privacy policy](https://hevlich.com/mimvox/privacy) — flux de données, en vigueur depuis le 19 décembre 2026',
          '[Disclaimer and terms of use](https://github.com/tarpetos/mimvox/blob/master/DISCLAIMER.md) — consentement et usages interdits',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Voicebox](/fr/power-local-llm/voicebox-review) — studio vocal local gratuit avec clonage et dictée.',
          '[Avis sur Applio](/fr/power-local-llm/applio-review) — conversion et entraînement de voix open source.',
          '[Avis sur ebook2audiobook](/fr/power-local-llm/ebook2audiobook-review) — des livres à l’audio avec des modèles locaux.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Mimvoxレビュー：有償利用では70言語モデルが使えない',
    seoTitle: 'Mimvoxレビュー：有償利用は70言語モデル対象外',
    intro: 'Mimvoxは、自分のパソコン上で声を複製し、入力した文章をその声で読み上げるデスクトップアプリで、プラハの個人事業主Taras Hevlich氏が開発しています。本記事は2026年12月25日に確認した公式サイト、リポジトリ、ライセンスページに基づきます。PromptQuorumはインストールもテストもしていません。バージョン0.13.3は2026年12月20日公開、最新のコード変更は2026年12月25日です。',
    metaDescription: 'Mimvoxレビュー：Windows・Mac・Linux向けのローカル音声クローンアプリ。個人利用は無料ですが、70言語対応モデルは有償の仕事に使えません。',
    twitterDescription: 'Mimvoxは自分の声をローカルで複製。有償利用の制限、必要なハードウェア、同意のルールを整理します。',
    audience: '自分の声のローカル読み上げ、オーディオブックや動画の吹き替えを考えていて、先にライセンスとハードウェアの制限を知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mimvox レビュー',
    targetKeywords: [
      'mimvox レビュー',
      'mimvox 音声クローン',
      'mimvox 商用ライセンス',
      'ローカル 音声クローン',
      'オフライン 読み上げ 自分の声',
      'mimvox 必要スペック',
      'mimvox voicebox 比較',
    ],
    current_models_mentioned: [
      'OmniVoice',
      'Chatterbox',
      'VoxCPM2',
      'Qwen3-TTS',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD GPU',
      'Intel Arc',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Mimvoxは、Windows、Linux、Apple Silicon搭載Mac向けの個人利用無料のアプリで、自分の声を複製してローカルで読み上げます。** **仕事で使う前にモデルを確認してください。70言語すべてを話す唯一のモデルは商用ライセンスの対象外です。**',
    quickAnswerTop: {
      ja: {
        question: 'Mimvoxで作った声は有償の仕事に使えますか。',
        answer: '商用ライセンスと、商用利用を認める音声モデルの両方が必要です。開発者のライセンスページでは29ドル（別途消費税等）の買い切りで、1人が同時に1台で使えます。',
        bullets: [
          '商用モードではZONOS3-Mini、dots.tts、VoxCPM2、Chatterboxが使えます。',
          '個人モードで作った音声は、購入後も非商用のままです。',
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
        label: 'Mimvoxをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Mimvoxとは',
        anchor: 'what-is-mimvox',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: 'プロジェクトが説明する機能',
        anchor: 'key-features',
      },
      {
        label: '声の同意とデータ',
        anchor: 'privacy',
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
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mimvoxは声を録音または取り込み、任意の文章をその声で読み上げます。開発者によると録音はアップロードされません。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを入れて自分の録音を渡すと、文章や本、吹き替えをその声で自分のパソコン上で作れます。',
          },
        ],
        items: [
          '更新状況：0.13.3は2026年12月20日公開で、放置の警告は不要です。',
          '価格：個人の非商用利用は無料、有償の仕事にはライセンスが必要です。',
          'ソースコード：PolyForm NoncommercialライセンスでGitHub公開。閲覧できますが一般的な意味のオープンソースではありません。',
          'プロジェクトの新しさ：GitHubリポジトリの作成は2026年11月12日です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはMimvoxをインストールも実行もしておらず、自ら生成した音声も聴いていません。音質、速度、プライバシーの挙動は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mimvoxをインストールする前に',
        content: '**録音する前に、ライセンスの制限と同意のルールを読んでください。**',
        items: [
          'ダウンロードに含まれないもの：インストーラーはアプリ本体のみです。READMEによると、エンジンとモデルは初回起動時に取得し、音声モデル1つで約13GB、すべて入れると最大約70GBです。',
          '初回起動：有料証明書で署名されていないため、WindowsとmacOSで警告が出ます（[使い方ガイド](https://github.com/tarpetos/mimvox/blob/master/docs/usage.md)）。',
          '確認時点で未解決の利用者報告：バージョン0.10.4でWindows上の長いオーディオブック作成中にメモリがほぼ枯渇したとされます（[#310](https://github.com/tarpetos/mimvox/issues/310)）。',
          '生成音声には音の中の目印とファイルのタグが付き、Mimvox製であることを示します。開発者によると商用の番号は無効にできません。',
          '本記事の付加価値：ライセンス、ハードウェア、同意の制限と代替ツールを一か所にまとめています。',
        ],
        note: '出典は2026年12月25日に確認。報告された不具合はPromptQuorumでは再現していません。',
      },
      overview: {
        id: 'what-is-mimvox',
        title: 'Mimvoxとは',
        content: [
          '**Mimvoxは声の合成コピーを作り、読み上げ、オーディオブック、動画の吹き替えに使うデスクトップアプリです。** 録音を読み込むか案内文を読み上げます。短いサンプルですぐ使え、3分以上あればより近い音声モデルを学習できます。',
          'READMEによると、音声生成はOmniVoice、声質を近づける処理はApplioで学習するRVCが担います。追加モジュールでVoxCPM2、Chatterbox、ZONOS3-Mini、dots.tts、Qwen3-TTSを使えます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**インストーラーは公式サイトとGitHub Releasesで配布されています。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'Windows（x64）',
            '内容': '[Releases](https://github.com/tarpetos/mimvox/releases/latest)のsetup.exe',
          },
          {
            '項目': 'macOS',
            '内容': 'Apple Silicon向け.dmg。Intel Macは非対応',
          },
          {
            '項目': 'Linux（x64・ARM64）',
            '内容': 'AppImageまたは.deb',
          },
          {
            '項目': '公式サイト',
            '内容': '[hevlich.com/mimvox](https://hevlich.com/mimvox/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[hevlich.com/mimvox/privacy](https://hevlich.com/mimvox/privacy)',
          },
          {
            '項目': '商用ライセンス',
            '内容': '29ドル＋税の買い切り（チェコでは税込799 Kč）',
          },
        ],
        note: '確認したバージョン：0.13.3。各リリースはSHA256SUMS.txtにチェックサムを掲載しています。開発者は公式サイトかGitHubからの入手を求めています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**グラフィックカードが推奨です。対応カードがなくても動きますが、数倍遅くなります。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'VRAM',
            '出典の記載': '8GB推奨、12GBで全モデルが動作（開発者の数値）',
          },
          {
            '項目': '対応GPU',
            '出典の記載': 'NVIDIA、AMD RX 6000以降、Intel Arc・Core Ultra、Apple Silicon',
          },
          {
            '項目': 'CPUのみ',
            '出典の記載': '動作するが、README によると短い一文で約1〜4分',
          },
          {
            '項目': 'ディスク',
            '出典の記載': '約13GBから。LinuxでAMDカードの場合は22GBから',
          },
          {
            '項目': 'インターネット',
            '出典の記載': '初期設定とテキスト処理モジュールNormoxの初回利用に必要',
          },
        ],
        note: 'WindowsでのAMD対応とIntel GPU対応は新しく、READMEによるとIntel GPUはLinuxでは未検証です。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが説明する機能',
        content: [
          '**以下の機能はPromptQuorumではテストしていません。**',
        ],
        items: [
          '**録音または案内読みから声を作成。** プリセットの読み上げは約1分、6〜7分、15〜20分です。',
          '**オーディオブック。** EPUB、テキスト付きPDF、DOCXなどを章ごとの音声にし、最大3つの声を使えます。',
          '**動画の吹き替え。** Editモードが翻訳して声を入れ直し、音楽と効果音を残します。',
          '**ローカルAPIとMCP。** OpenAI互換の音声エンドポイントとMCPサーバー。有効にするまで停止しています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '声の同意とデータ',
        content: [
          '**プロジェクトのルールは、自分の声か、本人の明確な許可がある声だけを複製することです。** 免責事項は可能なら書面の許可を求め、子どもの声の複製、なりすまし、詐欺、声による本人確認の回避を禁じ、法律やプラットフォームが求める場合は合成音声と明示するよう求めています。音声モデルと参照録音は個人データで、多くの地域では生体データに当たるとも記しています。',
          'プライバシーポリシーによると、文章、録音、声はパソコンに残り、広告、解析、クラッシュ報告はありません。通信するのはモデルのダウンロード、GitHubでの更新確認（無効化可）、商用モード時のライセンスサーバーで、サーバーにはライセンスファイル、ランダムな端末番号、アプリのバージョンが送られます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明です。PromptQuorumは通信内容を調べていません。声や肖像に関する法律は国ごとに異なり、本記事は法的助言ではありません。日本で他人の声を使う場合は、本人の同意を文書で残し、利用先の規約も確認してください。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Voicebox](/ja/power-local-llm/voicebox-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格・ライセンス': '無料・MIT',
            '主な違い': 'Whisperで他アプリへの音声入力もできる音声スタジオ',
          },
          {
            'アプリ': '[Applio](/ja/power-local-llm/applio-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格・ライセンス': '無料・MIT',
            '主な違い': '既存の音声を別の声に変換し、音声モデルを学習',
          },
          {
            'アプリ': '[ebook2audiobook](/ja/power-local-llm/ebook2audiobook-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格・ライセンス': '無料・コードはApache-2.0',
            '主な違い': '電子書籍のオーディオブック化に特化。標準の声は非商用',
          },
        ],
        note: '音声入力も必要ならVoicebox、声の変換ならApplio、本の読み上げだけならebook2audiobookです。Mimvoxとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '70言語モデルなしでも十分な言語はどれですか。',
            a: '商用で使える4モデルのうち最良のものを使った開発者の測定では、56言語が良好、10言語が中程度、4言語（バシキール語、バスク語、モンゴル語、ウェールズ語）が弱いという結果です。聞き取りは音声認識ソフトによるもので、母語話者ではありません。',
          },
          {
            q: 'オフラインで使えますか。',
            a: '開発者によると初期設定後は使えます。ただしNormoxの初回利用、更新確認、新しいモジュールの取得は通信します。',
          },
          {
            q: '同僚とライセンスを共有できますか。',
            a: 'できません。ライセンス文では成人1人が同時に1台で使うもので、各自に必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Mimvoxは機能が幅広いローカル音声アプリで、同意のルールとライセンス説明が明快です。注意点は商用利用です。対応言語が最も広いモデルは使えず、出力には目印が付き、プロジェクトは公開から数週間です。性能の高いパソコンで個人のナレーションを作るなら候補になります。仕事で使うなら、購入前に個人モードで使える4モデルのどれかを使って対象言語を確かめてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Mimvox website](https://hevlich.com/mimvox/) — 機能、要件、注意事項（2026年12月25日確認）',
          '[Mimvox on GitHub](https://github.com/tarpetos/mimvox) — README、リリース、コミット',
          '[Commercial licence](https://hevlich.com/mimvox/commercial) — 価格と制限',
          '[Privacy policy](https://hevlich.com/mimvox/privacy) — データの流れ（2026年12月19日から有効）',
          '[Disclaimer and terms of use](https://github.com/tarpetos/mimvox/blob/master/DISCLAIMER.md) — 同意と禁止事項',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Voicebox レビュー](/ja/power-local-llm/voicebox-review) — 複製と音声入力ができる無料のローカル音声スタジオ。',
          '[Applio レビュー](/ja/power-local-llm/applio-review) — オープンソースの声質変換と学習。',
          '[ebook2audiobook レビュー](/ja/power-local-llm/ebook2audiobook-review) — ローカルモデルで本を音声化。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Análise do Mimvox: trabalho pago exclui o modelo de 70 idiomas',
    seoTitle: 'Mimvox: trabalho pago exclui o principal modelo de voz',
    intro: 'O Mimvox é um aplicativo de desktop que clona uma voz e lê com ela o texto digitado no seu próprio computador, criado por Taras Hevlich, autônomo em Praga. Esta análise se baseia no site oficial, no repositório e nas páginas de licença lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Mimvox. A versão 0.13.3 saiu em 20 de dezembro de 2026 e a mudança de código mais recente é de 25 de dezembro de 2026.',
    metaDescription: 'Análise do Mimvox: clonagem de voz local para Windows, Mac e Linux. Grátis para uso pessoal, mas o modelo de 70 idiomas não vale para trabalho pago.',
    twitterDescription: 'O Mimvox clona sua voz localmente. O que muda no trabalho pago, o hardware necessário e as regras de consentimento.',
    audience: 'Quem quer uma voz própria local para ler textos, fazer audiolivros ou dublar vídeos e precisa conhecer antes os limites de licença e hardware.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Mimvox',
    targetKeywords: [
      'mimvox análise',
      'mimvox clonar voz',
      'mimvox licença comercial',
      'clonagem de voz local',
      'texto para voz offline com sua voz',
      'requisitos do mimvox',
      'mimvox vs voicebox',
    ],
    current_models_mentioned: [
      'OmniVoice',
      'Chatterbox',
      'VoxCPM2',
      'Qwen3-TTS',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD GPU',
      'Intel Arc',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Mimvox é um aplicativo de desktop, grátis para uso pessoal, para Windows, Linux e Macs com Apple Silicon, que clona sua voz e lê textos localmente.** **Antes de cobrar pelo resultado, confira o modelo: a licença comercial não cobre o único que fala os 70 idiomas.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para usar as vozes do Mimvox em trabalho pago?',
        answer: 'Só com licença comercial e um modelo de voz que permita. A página de licença do criador informa US$ 29 mais IVA ou imposto de venda, uma única vez, para uma pessoa em um computador por vez.',
        bullets: [
          'ZONOS3-Mini, dots.tts, VoxCPM2 e Chatterbox funcionam no modo comercial.',
          'O áudio criado no modo pessoal continua não comercial mesmo após a compra.',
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
        label: 'Antes de instalar o Mimvox',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Mimvox?',
        anchor: 'what-is-mimvox',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'O que o projeto descreve',
        anchor: 'key-features',
      },
      {
        label: 'Consentimento de voz e dados',
        anchor: 'privacy',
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
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Mimvox grava ou importa uma voz e depois lê qualquer texto com ela, sem enviar suas gravações, segundo o criador.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um aplicativo, entrega uma gravação sua e ele lê textos, livros ou dublagens com essa voz no seu computador.',
          },
        ],
        items: [
          'Manutenção: a versão 0.13.3 é de 20 de dezembro de 2026; não há aviso de projeto parado.',
          'Preço: grátis para uso pessoal e não comercial; trabalho pago exige licença.',
          'Código: público no GitHub sob a licença PolyForm Noncommercial, ou seja, visível, mas não open source no sentido usual.',
          'Idade: o repositório no GitHub foi criado em 12 de novembro de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou, executou nem ouviu resultados próprios do Mimvox. Qualidade da voz, velocidade e comportamento de privacidade não foram avaliados.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Mimvox',
        content: '**Leia os limites da licença e as regras de consentimento antes de gravar qualquer coisa.**',
        items: [
          'O que o download não traz: o instalador contém só o aplicativo; motor e modelos são baixados na primeira execução, cerca de 13 GB com um modelo de voz e até cerca de 70 GB com tudo, segundo o README.',
          'Primeira execução: os instaladores não são assinados com certificado pago, então Windows e macOS avisam, segundo o [guia de uso](https://github.com/tarpetos/mimvox/blob/master/docs/usage.md).',
          'Relato de um usuário, ainda aberto na checagem: a memória quase acabou no Windows durante um audiolivro longo na versão 0.10.4 ([#310](https://github.com/tarpetos/mimvox/issues/310)).',
          'Toda voz gerada leva uma marca no som e uma etiqueta no arquivo apontando para o Mimvox; o criador diz que o número comercial não pode ser desligado.',
          'O que esta página acrescenta: limites de licença, hardware e consentimento reunidos, com alternativas.',
        ],
        note: 'Fontes lidas em 25 de dezembro de 2026. O PromptQuorum não reproduziu o problema relatado.',
      },
      overview: {
        id: 'what-is-mimvox',
        title: 'O que é o Mimvox?',
        content: [
          '**O Mimvox é um aplicativo de desktop para criar uma cópia sintética de uma voz e usá-la em narração, audiolivros e dublagem de vídeo.** Você adiciona gravações ou lê um texto guiado; uma amostra curta já funciona e, com três minutos ou mais, o app pode treinar um modelo mais fiel.',
          'Segundo o README, o OmniVoice gera a fala e o RVC, treinado com o Applio, aproxima o timbre. Módulos opcionais acrescentam VoxCPM2, Chatterbox, ZONOS3-Mini, dots.tts e Qwen3-TTS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os instaladores estão no site e no GitHub Releases.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'Windows (x64)',
            Detalhes: 'setup.exe em [Releases](https://github.com/tarpetos/mimvox/releases/latest)',
          },
          {
            Opção: 'macOS',
            Detalhes: '.dmg para Apple Silicon; Macs com Intel não são suportados',
          },
          {
            Opção: 'Linux (x64, ARM64)',
            Detalhes: 'AppImage ou .deb',
          },
          {
            Opção: 'Site',
            Detalhes: '[hevlich.com/mimvox](https://hevlich.com/mimvox/)',
          },
          {
            Opção: 'Política de privacidade',
            Detalhes: '[hevlich.com/mimvox/privacy](https://hevlich.com/mimvox/privacy)',
          },
          {
            Opção: 'Licença comercial',
            Detalhes: 'US$ 29 mais impostos, pagamento único (799 Kč com IVA na Tchéquia)',
          },
        ],
        note: 'Versão analisada: 0.13.3. Cada versão lista somas SHA-256 em SHA256SUMS.txt. O criador pede para baixar só do site ou do GitHub. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Uma placa de vídeo é recomendada; sem uma compatível o app funciona, mas várias vezes mais devagar.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Memória de vídeo',
            'O que dizem as fontes': '8 GB recomendados; 12 GB rodam todos os modelos (números do criador)',
          },
          {
            Item: 'Placas',
            'O que dizem as fontes': 'NVIDIA, AMD RX 6000 ou mais nova, Intel Arc e Core Ultra, Apple Silicon',
          },
          {
            Item: 'Só processador',
            'O que dizem as fontes': 'Funciona; uma frase curta leva cerca de 1 a 4 minutos segundo o README',
          },
          {
            Item: 'Disco',
            'O que dizem as fontes': 'A partir de cerca de 13 GB; 22 GB com placa AMD no Linux',
          },
          {
            Item: 'Internet',
            'O que dizem as fontes': 'Necessária na instalação e no primeiro uso do módulo de texto Normox',
          },
        ],
        note: 'O suporte a AMD no Windows e a gráficos Intel é recente; segundo o README, Intel ainda não foi testado no Linux.',
      },
      features: {
        id: 'key-features',
        title: 'O que o projeto descreve',
        content: [
          '**O PromptQuorum não testou nenhum destes recursos.**',
        ],
        items: [
          '**Voz a partir de gravações ou leitura guiada.** Os perfis pedem cerca de 1, 6 a 7 ou 15 a 20 minutos de leitura.',
          '**Audiolivros.** EPUB, PDF com texto, DOCX e outros viram um arquivo de áudio por capítulo, com até três vozes.',
          '**Dublagem de vídeo.** O modo Edit traduz e redubla um vídeo mantendo música e efeitos.',
          '**API local e MCP.** Um endpoint de voz compatível com OpenAI e um servidor MCP, desligados até você ativar.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Consentimento de voz e dados',
        content: [
          '**A regra do projeto é clonar apenas a própria voz ou a de quem deu permissão explícita.** O aviso legal pede permissão por escrito quando possível, proíbe clonar vozes de crianças, se passar por alguém, fraudar e burlar identificação por voz, e pede que a fala sintética seja identificada quando a lei ou a plataforma esperar isso. Lembra que modelo de voz e gravação de referência são dados pessoais, em muitos lugares biométricos.',
          'Segundo a política de privacidade, textos, gravações e vozes ficam no seu computador, sem anúncios, análise ou relatórios de falha. O app se conecta para baixar modelos, checar versões no GitHub (dá para desligar) e, no modo comercial, a um servidor de licenças que recebe o arquivo de licença, um número aleatório do computador e a versão.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador. O PromptQuorum não inspecionou o tráfego de rede. Regras sobre voz e imagem variam por país e esta página não é aconselhamento jurídico.',
          },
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
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Voicebox](/pt/power-local-llm/voicebox-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Estúdio de voz que também dita em outros apps com o Whisper',
          },
          {
            App: '[Applio](/pt/power-local-llm/applio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Converte áudio existente para outra voz e treina modelos',
          },
          {
            App: '[ebook2audiobook](/pt/power-local-llm/ebook2audiobook-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / código Apache-2.0',
            'Principal diferença': 'Focado em transformar e-books em audiolivros; vozes padrão não comerciais',
          },
        ],
        note: 'Voicebox para ditado e clonagem, Applio para conversão de voz, ebook2audiobook só para livros. Nenhum foi testado contra o Mimvox.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quais idiomas ficam bons sem o modelo de 70?',
            a: 'Pela medição do próprio criador com o melhor dos quatro modelos permitidos, 56 idiomas ficaram bons, 10 razoáveis e 4 fracos (basquir, basco, mongol e galês). Quem ouviu foi um reconhecedor de fala, não falantes nativos.',
          },
          {
            q: 'Funciona sem internet?',
            a: 'Depois da instalação o criador diz que sim, fora o primeiro uso do Normox, a checagem de atualização e novos downloads de módulos.',
          },
          {
            q: 'Posso dividir a licença com um colega?',
            a: 'Não. O texto limita a um adulto em um computador por vez; cada pessoa precisa da sua.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Mimvox é um app de voz local bem completo, com regra de consentimento clara e páginas de licença fáceis de entender. O porém é o uso comercial: o modelo com mais idiomas fica de fora, toda saída é marcada e o projeto tem poucas semanas. Para narração pessoal em um bom computador vale conhecer; para cobrar, teste seu idioma no modo pessoal com um dos quatro modelos permitidos antes de comprar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Mimvox website](https://hevlich.com/mimvox/) — recursos, requisitos e avisos, lido em 25 de dezembro de 2026',
          '[Mimvox on GitHub](https://github.com/tarpetos/mimvox) — README, versões e commits',
          '[Commercial licence](https://hevlich.com/mimvox/commercial) — preço e limites',
          '[Privacy policy](https://hevlich.com/mimvox/privacy) — fluxos de dados, válida desde 19 de dezembro de 2026',
          '[Disclaimer and terms of use](https://github.com/tarpetos/mimvox/blob/master/DISCLAIMER.md) — consentimento e usos proibidos',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Voicebox](/pt/power-local-llm/voicebox-review) — estúdio de voz local grátis com clonagem e ditado.',
          '[Análise do Applio](/pt/power-local-llm/applio-review) — conversão e treino de voz de código aberto.',
          '[Análise do ebook2audiobook](/pt/power-local-llm/ebook2audiobook-review) — livros em áudio com modelos locais.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Mimvox 评测：商业用途无法使用其 70 语言模型',
    seoTitle: 'Mimvox 评测：付费工作用不了70语言的模型',
    intro: 'Mimvox 是一款桌面应用，在你自己的电脑上克隆声音并用它朗读输入的文字，开发者是布拉格的个体经营者 Taras Hevlich。本文依据 2026年12月25日查阅的官网、代码仓库和许可页面撰写；PromptQuorum 未安装或测试 Mimvox。0.13.3 版发布于 2026年12月20日，最新代码改动为 2026年12月25日。',
    metaDescription: 'Mimvox 评测：支持 Windows、Mac、Linux 的本地声音克隆应用。个人使用免费，但唯一覆盖 70 种语言的语音模型不能用于付费工作，另附硬件要求与同意规则说明。',
    twitterDescription: 'Mimvox 在本地克隆你自己的声音。本文说明付费用途的限制、硬件要求和授权同意规则。',
    audience: '想在本地用自己的声音朗读、制作有声书或给视频配音，并想先了解许可和硬件限制的人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mimvox 评测',
    targetKeywords: [
      'mimvox 评测',
      'mimvox 声音克隆',
      'mimvox 商业许可',
      '本地声音克隆',
      '离线文字转语音 自己的声音',
      'mimvox 配置要求',
      'mimvox 与 voicebox',
    ],
    current_models_mentioned: [
      'OmniVoice',
      'Chatterbox',
      'VoxCPM2',
      'Qwen3-TTS',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD GPU',
      'Intel Arc',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Mimvox 是一款个人使用免费的应用，支持 Windows、Linux 和 Apple Silicon Mac，可在本地克隆你的声音并朗读文字。** **接付费项目前请先看模型：唯一能说全部 70 种语言的模型不在商业许可范围内。**',
    quickAnswerTop: {
      zh: {
        question: 'Mimvox 生成的声音能用于付费工作吗？',
        answer: '需要商业许可，并使用允许商用的语音模型。开发者的许可页面标价一次性 29 美元（另加增值税或销售税），限一人在一台电脑上使用。',
        bullets: [
          '商业模式下可用 ZONOS3-Mini、dots.tts、VoxCPM2 和 Chatterbox。',
          '个人模式下生成的音频即使日后购买许可仍属非商用。',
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
        label: '安装 Mimvox 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Mimvox 是什么？',
        anchor: 'what-is-mimvox',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求',
        anchor: 'requirements',
      },
      {
        label: '项目描述的功能',
        anchor: 'key-features',
      },
      {
        label: '声音授权与数据',
        anchor: 'privacy',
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
            text: 'Mimvox 录制或导入一个声音，然后用它朗读任意文字；开发者称不会上传你的录音。',
          },
          {
            type: 'plain-terms',
            text: '装一个应用，给它一段你自己的录音，它就能在你的电脑上用这个声音读文章、读书或配音。',
          },
        ],
        items: [
          '维护情况：0.13.3 版发布于 2026年12月20日，无需过期警告。',
          '价格：个人非商业使用免费，付费工作需要许可。',
          '源代码：以 PolyForm Noncommercial 许可公开在 GitHub 上，可查看但不属于通常意义上的开源。',
          '项目年龄：GitHub 仓库创建于 2026年11月12日。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装或运行 Mimvox，也没有试听自行生成的音频。音质、速度和隐私行为均未评估。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Mimvox 之前',
        content: '**录音之前，请先阅读许可限制和同意规则。**',
        items: [
          '下载包不含的内容：安装程序只有应用本体；据 README，引擎和模型在首次启动时下载，单个语音模型约 13 GB，全部安装最多约 70 GB。',
          '首次启动：安装包未用付费证书签名，因此 Windows 和 macOS 会弹出警告（见[使用指南](https://github.com/tarpetos/mimvox/blob/master/docs/usage.md)）。',
          '核查时仍未解决的用户报告：0.10.4 版在 Windows 上生成长篇有声书时内存几乎耗尽（[#310](https://github.com/tarpetos/mimvox/issues/310)）。',
          '每段生成语音都带有声音内标记和文件标签，表明由 Mimvox 生成；开发者称商业编号无法关闭。',
          '本页补充：把许可、硬件和同意限制以及替代方案放在一处。',
        ],
        note: '来源查阅于 2026年12月25日。PromptQuorum 未复现所报告的问题。',
      },
      overview: {
        id: 'what-is-mimvox',
        title: 'Mimvox 是什么？',
        content: [
          '**Mimvox 是一款制作声音合成副本，并用于朗读、有声书和视频配音的桌面应用。** 你可以导入录音或朗读引导文本；很短的样本即可使用，三分钟以上可训练更接近的语音模型。',
          '据 README，语音由 OmniVoice 生成，用 Applio 训练的 RVC 让音色更接近本人。可选模块还包括 VoxCPM2、Chatterbox、ZONOS3-Mini、dots.tts 和 Qwen3-TTS。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**安装包在官网和 GitHub Releases 提供。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'Windows（x64）',
            '说明': '[Releases](https://github.com/tarpetos/mimvox/releases/latest)中的 setup.exe',
          },
          {
            '项目': 'macOS',
            '说明': 'Apple Silicon 版 .dmg；不支持 Intel Mac',
          },
          {
            '项目': 'Linux（x64、ARM64）',
            '说明': 'AppImage 或 .deb',
          },
          {
            '项目': '官网',
            '说明': '[hevlich.com/mimvox](https://hevlich.com/mimvox/)',
          },
          {
            '项目': '隐私政策',
            '说明': '[hevlich.com/mimvox/privacy](https://hevlich.com/mimvox/privacy)',
          },
          {
            '项目': '商业许可',
            '说明': '29 美元加税，一次性付费（捷克含税 799 Kč）',
          },
        ],
        note: '评测版本：0.13.3。每个版本在 SHA256SUMS.txt 中列出校验值。开发者建议只从官网或 GitHub 下载。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**建议使用显卡；没有受支持的显卡也能运行，但慢好几倍。**',
        ],
        columns: [
          '项目',
          '来源说法',
        ],
        rows: [
          {
            '项目': '显存',
            '来源说法': '建议 8 GB；12 GB 可运行全部模型（开发者数据）',
          },
          {
            '项目': '显卡',
            '来源说法': 'NVIDIA、AMD RX 6000 及以上、Intel Arc 与 Core Ultra、Apple Silicon',
          },
          {
            '项目': '仅用处理器',
            '来源说法': '可运行；据 README，一个短句约需 1 到 4 分钟',
          },
          {
            '项目': '磁盘',
            '来源说法': '约 13 GB 起；Linux 搭配 AMD 显卡时 22 GB 起',
          },
          {
            '项目': '网络',
            '来源说法': '安装和首次使用文本模块 Normox 时需要',
          },
        ],
        note: 'Windows 上的 AMD 支持和 Intel 显卡支持是新增的；README 称 Intel 显卡尚未在 Linux 上测试。',
      },
      features: {
        id: 'key-features',
        title: '项目描述的功能',
        content: [
          '**以下功能均未经 PromptQuorum 测试。**',
        ],
        items: [
          '**用录音或引导朗读创建声音。** 预设朗读时长约 1 分钟、6 到 7 分钟或 15 到 20 分钟。',
          '**有声书。** EPUB、含文字的 PDF、DOCX 等按章节生成音频，最多三种声音。',
          '**视频配音。** Edit 模式翻译并重新配音，保留音乐和音效。',
          '**本地 API 与 MCP。** 提供兼容 OpenAI 的语音接口和 MCP 服务器，默认关闭。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '声音授权与数据',
        content: [
          '**项目的规则是：只克隆你自己的声音，或本人明确同意的声音。** 免责声明要求尽可能取得书面同意，禁止克隆儿童声音、冒充、欺诈和绕过声纹验证，并要求在法律或平台规则需要时说明语音为合成。它还指出语音模型和参考录音属于个人数据，在许多地区属于生物识别数据。',
          '据隐私政策，文字、录音和声音都留在你的电脑上，应用没有广告、分析或崩溃上报。联网用途包括下载模型、在 GitHub 检查新版本（可关闭），以及商业模式下连接许可服务器，发送许可文件、随机电脑编号和应用版本。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说明，PromptQuorum 未检查网络流量。声音与肖像相关法律因地区而异，本页不构成法律意见。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格/许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Voicebox](/zh/power-local-llm/voicebox-review)',
            '平台': 'Mac, Windows, Linux',
            '价格/许可证': '免费 / MIT',
            '主要区别': '语音工作室，还能用 Whisper 向其他应用听写',
          },
          {
            '应用': '[Applio](/zh/power-local-llm/applio-review)',
            '平台': 'Mac, Windows, Linux',
            '价格/许可证': '免费 / MIT',
            '主要区别': '将现有音频转换为另一种声音并训练语音模型',
          },
          {
            '应用': '[ebook2audiobook](/zh/power-local-llm/ebook2audiobook-review)',
            '平台': 'Mac, Windows, Linux',
            '价格/许可证': '免费 / 代码 Apache-2.0',
            '主要区别': '专注把电子书转为有声书；默认声音仅限非商用',
          },
        ],
        note: '需要听写加克隆选 Voicebox，做声音转换选 Applio，只读书选 ebook2audiobook。均未与 Mimvox 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '不用 70 语言模型，哪些语言效果够好？',
            a: '按开发者自己的测量，取四个可商用模型中最好的一个，56 种语言良好，10 种一般，4 种较弱（巴什基尔语、巴斯克语、蒙古语、威尔士语）。评判者是语音识别系统，而非母语者。',
          },
          {
            q: '能离线使用吗？',
            a: '开发者称安装完成后可以，但 Normox 首次使用、版本检查和新模块下载仍需联网。',
          },
          {
            q: '许可可以和同事共用吗？',
            a: '不可以。许可文本规定一名成年人在一台电脑上使用，每位同事需单独购买。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Mimvox 是功能很全的本地语音应用，同意规则清晰，许可页面易读。主要限制在商业用途：语言覆盖最广的模型不可用，所有输出都带标记，而且项目上线只有几周。用性能较好的电脑做个人旁白值得一试；若要接付费项目，请先在个人模式下用四个允许模型之一测试你的语言再购买。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Mimvox website](https://hevlich.com/mimvox/) — 功能、要求与安全说明，查阅于 2026年12月25日',
          '[Mimvox on GitHub](https://github.com/tarpetos/mimvox) — README、版本与提交记录',
          '[Commercial licence](https://hevlich.com/mimvox/commercial) — 价格与限制',
          '[Privacy policy](https://hevlich.com/mimvox/privacy) — 数据流向，自 2026年12月19日起生效',
          '[Disclaimer and terms of use](https://github.com/tarpetos/mimvox/blob/master/DISCLAIMER.md) — 同意要求与禁止用途',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Voicebox 评测](/zh/power-local-llm/voicebox-review) — 免费本地语音工作室，支持克隆和听写。',
          '[Applio 评测](/zh/power-local-llm/applio-review) — 开源声音转换与训练。',
          '[ebook2audiobook 评测](/zh/power-local-llm/ebook2audiobook-review) — 用本地模型把书变成音频。',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。',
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
    title: 'مراجعة Mimvox: العمل المأجور يستبعد نموذج السبعين لغة',
    seoTitle: 'مراجعة Mimvox: نموذج السبعين لغة خارج العمل المأجور',
    intro: 'Mimvox تطبيق مكتبي يستنسخ صوتًا ويقرأ به النص المكتوب على حاسوبك، من تطوير Taras Hevlich، وهو تاجر فرد في براغ. تستند هذه المراجعة إلى الموقع الرسمي والمستودع وصفحات الترخيص التي قرأناها في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره. صدر الإصدار 0.13.3 في 20 ديسمبر 2026، وأحدث تغيير في الشيفرة مؤرخ في 25 ديسمبر 2026.',
    metaDescription: 'مراجعة Mimvox: استنساخ صوت محلي على Windows وMac وLinux. مجاني للاستخدام الشخصي، لكن نموذج السبعين لغة لا يصلح للعمل المأجور.',
    twitterDescription: 'يستنسخ Mimvox صوتك محليًا. ما الذي يتغير في العمل المأجور، وما العتاد المطلوب، وما قواعد الموافقة.',
    audience: 'من يريد صوتًا محليًا خاصًا به لقراءة النصوص أو صنع الكتب الصوتية ودبلجة الفيديو، ويريد معرفة حدود الترخيص والعتاد أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Mimvox',
    targetKeywords: [
      'مراجعة mimvox',
      'استنساخ الصوت mimvox',
      'ترخيص mimvox التجاري',
      'استنساخ صوت محلي',
      'تحويل النص إلى كلام دون اتصال بصوتك',
      'متطلبات mimvox',
      'mimvox مقابل voicebox',
    ],
    current_models_mentioned: [
      'OmniVoice',
      'Chatterbox',
      'VoxCPM2',
      'Qwen3-TTS',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD GPU',
      'Intel Arc',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Mimvox تطبيق مكتبي مجاني للاستخدام الشخصي لأنظمة Windows وLinux وأجهزة Mac بمعالجات Apple Silicon، يستنسخ صوتك ويقرأ النصوص محليًا.** **قبل أي عمل مأجور تحقق من النموذج: الترخيص التجاري لا يشمل النموذج الوحيد الذي يتحدث اللغات السبعين كلها.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن استخدام أصوات Mimvox في عمل مأجور؟',
        answer: 'فقط بترخيص تجاري ومع نموذج صوت يسمح بذلك. تذكر صفحة ترخيص المطوّر 29 دولارًا مع ضريبة القيمة المضافة أو المبيعات لمرة واحدة، لشخص واحد على حاسوب واحد في كل مرة.',
        bullets: [
          'تعمل ZONOS3-Mini وdots.tts وVoxCPM2 وChatterbox في الوضع التجاري.',
          'الصوت المنتَج في الوضع الشخصي يبقى غير تجاري حتى بعد الشراء.',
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
        label: 'قبل تثبيت Mimvox',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Mimvox؟',
        anchor: 'what-is-mimvox',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ما يصفه المشروع',
        anchor: 'key-features',
      },
      {
        label: 'الموافقة على الصوت والبيانات',
        anchor: 'privacy',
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
            text: 'يسجّل Mimvox صوتًا أو يستورده ثم يقرأ به أي نص دون رفع تسجيلاتك بحسب المطوّر.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت تطبيقًا واحدًا وتعطيه تسجيلًا لصوتك فيقرأ النصوص والكتب أو يدبلج به على حاسوبك.',
          },
        ],
        items: [
          'الصيانة: الإصدار 0.13.3 مؤرخ في 20 ديسمبر 2026، فلا حاجة إلى تحذير المشاريع المتوقفة.',
          'السعر: مجاني للاستخدام الشخصي غير التجاري، والعمل المأجور يتطلب ترخيصًا.',
          'الشيفرة: منشورة على GitHub بترخيص PolyForm Noncommercial، أي يمكن الاطلاع عليها لكنها ليست مفتوحة المصدر بالمعنى المعتاد.',
          'عمر المشروع: أُنشئ مستودع GitHub في 12 نوفمبر 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum تطبيق Mimvox ولم يشغّله ولم يستمع إلى مخرجات أنتجها بنفسه. لذلك لا نقيّم جودة الصوت ولا السرعة ولا سلوك الخصوصية.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Mimvox',
        content: '**اقرأ حدود الترخيص وقواعد الموافقة قبل أن تسجّل أي شيء.**',
        items: [
          'ما لا يتضمنه التنزيل: المثبّت يحوي التطبيق فقط؛ ويُنزَّل المحرك والنماذج عند التشغيل الأول، نحو 13 GB لنموذج صوت واحد وحتى نحو 70 GB للكل، بحسب README.',
          'التشغيل الأول: المثبّتات غير موقّعة بشهادة مدفوعة، لذا يعرض Windows وmacOS تحذيرًا، وفق [دليل الاستخدام](https://github.com/tarpetos/mimvox/blob/master/docs/usage.md).',
          'بلاغ من مستخدم كان مفتوحًا وقت الفحص: كادت الذاكرة تنفد على Windows أثناء إنتاج كتاب صوتي طويل بالإصدار 0.10.4 ([#310](https://github.com/tarpetos/mimvox/issues/310)).',
          'كل صوت مولّد يحمل علامة داخل الصوت ووسمًا في الملف يشيران إلى Mimvox، ويقول المطوّر إن الرقم التجاري لا يمكن إيقافه.',
          'ما تضيفه هذه الصفحة: حدود الترخيص والعتاد والموافقة في مكان واحد مع البدائل.',
        ],
        note: 'قرأنا المصادر في 25 ديسمبر 2026. ولم يُعد PromptQuorum إنتاج المشكلة المبلّغ عنها.',
      },
      overview: {
        id: 'what-is-mimvox',
        title: 'ما هو Mimvox؟',
        content: [
          '**Mimvox تطبيق مكتبي لصنع نسخة اصطناعية من صوت واستخدامها في القراءة والكتب الصوتية ودبلجة الفيديو.** تضيف تسجيلات أو تقرأ نصًا موجّهًا؛ تكفي عينة قصيرة للبدء، ومع ثلاث دقائق أو أكثر يستطيع التطبيق تدريب نموذج أقرب.',
          'بحسب README يولّد OmniVoice الكلام، ويقرّب RVC المدرَّب بواسطة Applio طبقة الصوت. وتضيف وحدات اختيارية VoxCPM2 وChatterbox وZONOS3-Mini وdots.tts وQwen3-TTS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تتوفر المثبّتات على الموقع وفي GitHub Releases.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'Windows (x64)',
            'التفاصيل': 'ملف setup.exe من [Releases](https://github.com/tarpetos/mimvox/releases/latest)',
          },
          {
            'الخيار': 'macOS',
            'التفاصيل': 'ملف .dmg لمعالجات Apple Silicon؛ أجهزة Intel غير مدعومة',
          },
          {
            'الخيار': 'Linux (x64 وARM64)',
            'التفاصيل': 'AppImage أو .deb',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[hevlich.com/mimvox](https://hevlich.com/mimvox/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'التفاصيل': '[hevlich.com/mimvox/privacy](https://hevlich.com/mimvox/privacy)',
          },
          {
            'الخيار': 'الترخيص التجاري',
            'التفاصيل': '29 دولارًا مع الضريبة لمرة واحدة (799 Kč شاملة الضريبة في التشيك)',
          },
        ],
        note: 'الإصدار المراجَع: 0.13.3. ينشر كل إصدار قيم SHA-256 في SHA256SUMS.txt، ويطلب المطوّر التنزيل من الموقع أو GitHub فقط.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يُنصح ببطاقة رسومية؛ ومن دون بطاقة مدعومة يعمل التطبيق لكن أبطأ بعدة أضعاف.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'ذاكرة الرسوميات',
            'ما تقوله المصادر': 'يُنصح بـ 8 GB، و12 GB تشغّل كل النماذج (أرقام المطوّر)',
          },
          {
            'البند': 'البطاقات',
            'ما تقوله المصادر': 'NVIDIA وAMD من RX 6000 فأحدث وIntel Arc وCore Ultra وApple Silicon',
          },
          {
            'البند': 'المعالج فقط',
            'ما تقوله المصادر': 'يعمل؛ تستغرق الجملة القصيرة نحو دقيقة إلى 4 دقائق وفق README',
          },
          {
            'البند': 'القرص',
            'ما تقوله المصادر': 'من نحو 13 GB؛ ومن 22 GB مع بطاقة AMD على Linux',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'مطلوب للإعداد وللاستخدام الأول لوحدة النص Normox',
          },
        ],
        note: 'دعم AMD على Windows ودعم رسوميات Intel حديثان، ويقول README إن Intel لم تُختبر بعد على Linux.',
      },
      features: {
        id: 'key-features',
        title: 'ما يصفه المشروع',
        content: [
          '**لم يختبر PromptQuorum أيًا من هذه الميزات.**',
        ],
        items: [
          '**صوت من تسجيلات أو قراءة موجّهة.** تتطلب الإعدادات نحو دقيقة، أو 6 إلى 7 دقائق، أو 15 إلى 20 دقيقة من القراءة.',
          '**كتب صوتية.** تتحول ملفات EPUB وPDF النصية وDOCX وغيرها إلى ملف صوتي لكل فصل، مع ما يصل إلى ثلاثة أصوات.',
          '**دبلجة الفيديو.** يترجم وضع Edit الفيديو ويعيد أداءه مع الإبقاء على الموسيقى والمؤثرات.',
          '**واجهة محلية وMCP.** نقطة صوت متوافقة مع OpenAI وخادم MCP، ومعطّلان حتى تفعّلهما.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الموافقة على الصوت والبيانات',
        content: [
          '**قاعدة المشروع: لا تستنسخ إلا صوتك أو صوت من منحك إذنًا صريحًا.** يطلب إخلاء المسؤولية إذنًا مكتوبًا متى أمكن، ويحظر استنساخ أصوات الأطفال وانتحال الشخصية والاحتيال وتجاوز التحقق الصوتي، ويطلب بيان أن الكلام اصطناعي حيث يقتضي القانون أو قواعد المنصة. وينبّه إلى أن نموذج الصوت والتسجيل المرجعي بيانات شخصية، وبيومترية في كثير من البلدان.',
          'بحسب سياسة الخصوصية تبقى النصوص والتسجيلات والأصوات على حاسوبك، بلا إعلانات ولا تحليلات ولا تقارير أعطال. ويتصل التطبيق لتنزيل النماذج، وللتحقق من إصدار جديد على GitHub (يمكن إيقافه)، وفي الوضع التجاري بخادم تراخيص يستقبل ملف الترخيص ورقمًا عشوائيًا للحاسوب ورقم الإصدار.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر، ولم يفحص PromptQuorum حركة الشبكة. تختلف قوانين الصوت والشبه بين البلدان، وهذه الصفحة ليست مشورة قانونية.',
          },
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
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Voicebox](/ar/power-local-llm/voicebox-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'استوديو صوت يملي أيضًا في تطبيقات أخرى باستخدام Whisper',
          },
          {
            'التطبيق': '[Applio](/ar/power-local-llm/applio-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'يحوّل صوتًا موجودًا إلى صوت آخر ويدرّب نماذج صوتية',
          },
          {
            'التطبيق': '[ebook2audiobook](/ar/power-local-llm/ebook2audiobook-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / الشيفرة Apache-2.0',
            'الفرق الأساسي': 'متخصص في تحويل الكتب الإلكترونية إلى صوتية، وأصواته الافتراضية غير تجارية',
          },
        ],
        note: 'اختر Voicebox للإملاء مع الاستنساخ، وApplio لتحويل الصوت، وebook2audiobook للكتب فقط. لم يُختبر أي منها مقابل Mimvox.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما اللغات الجيدة دون نموذج السبعين لغة؟',
            a: 'وفق قياس المطوّر بأفضل النماذج الأربعة المسموحة، جاءت 56 لغة جيدة و10 متوسطة و4 ضعيفة (الباشكيرية والباسكية والمنغولية والويلزية). وكان المستمع برنامج تعرّف على الكلام لا ناطقين أصليين.',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'يقول المطوّر إنه يعمل بعد الإعداد، باستثناء الاستخدام الأول لـ Normox وفحص التحديثات وتنزيل الوحدات الأحدث.',
          },
          {
            q: 'هل أستطيع مشاركة الترخيص مع زميل؟',
            a: 'لا. يقصره نص الترخيص على شخص بالغ واحد على حاسوب واحد في كل مرة، ولكل زميل ترخيصه.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Mimvox تطبيق صوت محلي واسع الميزات، وقاعدة الموافقة فيه واضحة وصفحات ترخيصه مفهومة. القيد في الاستخدام التجاري: النموذج الأوسع لغةً محظور، وكل المخرجات موسومة، والمشروع لم يتجاوز أسابيع. يستحق التجربة للسرد الشخصي على حاسوب قوي، أما للعمل المأجور فاختبر لغتك في الوضع الشخصي بأحد النماذج الأربعة المسموحة قبل الشراء.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Mimvox website](https://hevlich.com/mimvox/) — الميزات والمتطلبات وتنبيهات السلامة، قُرئ في 25 ديسمبر 2026',
          '[Mimvox on GitHub](https://github.com/tarpetos/mimvox) — README والإصدارات والتغييرات',
          '[Commercial licence](https://hevlich.com/mimvox/commercial) — السعر والحدود',
          '[Privacy policy](https://hevlich.com/mimvox/privacy) — تدفقات البيانات، سارية منذ 19 ديسمبر 2026',
          '[Disclaimer and terms of use](https://github.com/tarpetos/mimvox/blob/master/DISCLAIMER.md) — الموافقة والاستخدامات المحظورة',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Voicebox](/ar/power-local-llm/voicebox-review) — استوديو صوت محلي مجاني بالاستنساخ والإملاء.',
          '[مراجعة Applio](/ar/power-local-llm/applio-review) — تحويل الصوت وتدريبه بمصدر مفتوح.',
          '[مراجعة ebook2audiobook](/ar/power-local-llm/ebook2audiobook-review) — تحويل الكتب إلى صوت بنماذج محلية.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Mimvox 리뷰: 유료 작업에는 70개 언어 모델을 쓸 수 없습니다',
    seoTitle: 'Mimvox 리뷰: 유료 작업에선 70개 언어 모델 불가',
    intro: 'Mimvox는 내 컴퓨터에서 목소리를 복제하고 입력한 글을 그 목소리로 읽어 주는 데스크톱 앱으로, 프라하의 개인사업자 Taras Hevlich가 개발했습니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트, 저장소, 라이선스 페이지를 바탕으로 하며, PromptQuorum은 Mimvox를 설치하거나 테스트하지 않았습니다. 0.13.3 버전은 2026년 12월 20일에 출시되었고 가장 최근 코드 변경은 2026년 12월 25일입니다.',
    metaDescription: 'Mimvox 리뷰: Windows, Mac, Linux용 로컬 음성 복제 앱입니다. 개인 사용은 무료지만 70개 언어 모델은 유료 작업에 쓸 수 없습니다. 사양과 동의 규칙도 정리했습니다.',
    twitterDescription: 'Mimvox는 내 목소리를 로컬에서 복제합니다. 유료 작업의 제한, 필요한 하드웨어, 동의 규칙을 정리했습니다.',
    audience: '내 목소리로 로컬 낭독, 오디오북, 영상 더빙을 만들고 싶고 라이선스와 하드웨어 제한을 먼저 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mimvox 리뷰',
    targetKeywords: [
      'mimvox 리뷰',
      'mimvox 음성 복제',
      'mimvox 상업용 라이선스',
      '로컬 음성 복제',
      '오프라인 TTS 내 목소리',
      'mimvox 사양',
      'mimvox voicebox 비교',
    ],
    current_models_mentioned: [
      'OmniVoice',
      'Chatterbox',
      'VoxCPM2',
      'Qwen3-TTS',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD GPU',
      'Intel Arc',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Mimvox는 Windows, Linux, Apple Silicon Mac용으로, 개인 사용은 무료이며 내 목소리를 복제해 로컬에서 글을 읽어 줍니다.** **유료 작업 전에 모델을 확인하세요. 70개 언어를 모두 말하는 유일한 모델은 상업용 라이선스 대상이 아닙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Mimvox 목소리를 유료 작업에 써도 됩니까?',
        answer: '상업용 라이선스와 상업 사용이 허용되는 음성 모델이 모두 필요합니다. 개발자 라이선스 페이지의 가격은 29달러(부가세 또는 판매세 별도) 1회 결제이며, 한 사람이 한 번에 한 컴퓨터에서 씁니다.',
        bullets: [
          '상업 모드에서는 ZONOS3-Mini, dots.tts, VoxCPM2, Chatterbox가 작동합니다.',
          '개인 모드에서 만든 음성은 구매 후에도 비상업용으로 남습니다.',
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
        label: 'Mimvox 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Mimvox란?',
        anchor: 'what-is-mimvox',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사양',
        anchor: 'requirements',
      },
      {
        label: '프로젝트가 설명하는 기능',
        anchor: 'key-features',
      },
      {
        label: '음성 동의와 데이터',
        anchor: 'privacy',
      },
      {
        label: '경쟁 도구와 대안',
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
        label: '함께 읽기',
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
            text: 'Mimvox는 목소리를 녹음하거나 가져온 뒤, 어떤 글이든 그 목소리로 읽습니다. 개발자에 따르면 녹음은 업로드되지 않습니다.',
          },
          {
            type: 'plain-terms',
            text: '앱 하나를 설치하고 내 녹음을 넣으면, 내 컴퓨터에서 그 목소리로 글, 책, 더빙을 만들 수 있습니다.',
          },
        ],
        items: [
          '유지 관리: 0.13.3 버전은 2026년 12월 20일 출시로, 방치 경고는 해당되지 않습니다.',
          '가격: 개인 비상업 사용은 무료이며 유료 작업에는 라이선스가 필요합니다.',
          '소스: PolyForm Noncommercial 라이선스로 GitHub에 공개되어 있어 볼 수는 있지만 일반적인 의미의 오픈소스는 아닙니다.',
          '프로젝트 연혁: GitHub 저장소는 2026년 11월 12일에 만들어졌습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Mimvox를 설치하거나 실행하지 않았고 직접 만든 음성을 들어 보지도 않았습니다. 음질, 속도, 개인정보 동작은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mimvox 설치 전 확인 사항',
        content: '**녹음하기 전에 라이선스 제한과 동의 규칙을 읽으세요.**',
        items: [
          '다운로드에 없는 것: 설치 파일에는 앱만 있습니다. README에 따르면 엔진과 모델은 첫 실행 때 내려받으며, 음성 모델 하나에 약 13GB, 전부 설치하면 최대 약 70GB입니다.',
          '첫 실행: 유료 인증서로 서명되지 않아 Windows와 macOS에서 경고가 뜹니다([사용 안내](https://github.com/tarpetos/mimvox/blob/master/docs/usage.md)).',
          '확인 시점에 열려 있던 사용자 제보: 0.10.4 버전으로 Windows에서 긴 오디오북을 만들던 중 메모리가 거의 바닥났다고 합니다([#310](https://github.com/tarpetos/mimvox/issues/310)).',
          '생성된 모든 음성에는 소리 속 표식과 파일 태그가 붙어 Mimvox로 만든 것임을 알립니다. 개발자는 상업용 번호를 끌 수 없다고 밝힙니다.',
          '이 페이지가 더하는 것: 라이선스, 하드웨어, 동의 제한과 대안을 한곳에 모았습니다.',
        ],
        note: '출처는 2026년 12월 25일에 확인했습니다. PromptQuorum은 제보된 문제를 재현하지 않았습니다.',
      },
      overview: {
        id: 'what-is-mimvox',
        title: 'Mimvox란?',
        content: [
          '**Mimvox는 목소리의 합성 복제본을 만들어 낭독, 오디오북, 영상 더빙에 쓰는 데스크톱 앱입니다.** 녹음을 넣거나 안내 글을 읽으면 되고, 짧은 샘플만으로도 바로 쓸 수 있으며 3분 이상이면 더 가까운 음성 모델을 학습할 수 있습니다.',
          'README에 따르면 음성은 OmniVoice가 만들고, Applio로 학습한 RVC가 음색을 더 가깝게 합니다. 선택 모듈로 VoxCPM2, Chatterbox, ZONOS3-Mini, dots.tts, Qwen3-TTS를 추가할 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**설치 파일은 공식 사이트와 GitHub Releases에서 받습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'Windows (x64)',
            '내용': '[Releases](https://github.com/tarpetos/mimvox/releases/latest)의 setup.exe',
          },
          {
            '항목': 'macOS',
            '내용': 'Apple Silicon용 .dmg, Intel Mac 미지원',
          },
          {
            '항목': 'Linux (x64, ARM64)',
            '내용': 'AppImage 또는 .deb',
          },
          {
            '항목': '공식 사이트',
            '내용': '[hevlich.com/mimvox](https://hevlich.com/mimvox/)',
          },
          {
            '항목': '개인정보처리방침',
            '내용': '[hevlich.com/mimvox/privacy](https://hevlich.com/mimvox/privacy)',
          },
          {
            '항목': '상업용 라이선스',
            '내용': '29달러와 세금, 1회 결제 (체코는 세금 포함 799 Kč)',
          },
        ],
        note: '검토 버전: 0.13.3. 각 릴리스는 SHA256SUMS.txt에 체크섬을 제공합니다. 개발자는 공식 사이트나 GitHub에서만 받으라고 안내합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: [
          '**그래픽 카드를 권장합니다. 지원 카드가 없어도 작동하지만 몇 배 느립니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '그래픽 메모리',
            '출처의 설명': '8GB 권장, 12GB면 모든 모델 실행 (개발자 수치)',
          },
          {
            '항목': '그래픽 카드',
            '출처의 설명': 'NVIDIA, AMD RX 6000 이상, Intel Arc와 Core Ultra, Apple Silicon',
          },
          {
            '항목': 'CPU만 사용',
            '출처의 설명': '작동하지만 README에 따르면 짧은 문장에 약 1~4분',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': '약 13GB부터, Linux에서 AMD 카드는 22GB부터',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '설치와 텍스트 모듈 Normox 첫 사용에 필요',
          },
        ],
        note: 'Windows의 AMD 지원과 Intel 그래픽 지원은 최근 추가되었고, README는 Intel 그래픽이 Linux에서 아직 테스트되지 않았다고 밝힙니다. 국내에서 8GB 그래픽 카드를 고를 때는 VRAM 용량 표기를 확인하세요.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 설명하는 기능',
        content: [
          '**아래 기능은 PromptQuorum이 테스트하지 않았습니다.**',
        ],
        items: [
          '**녹음이나 안내 낭독으로 목소리 만들기.** 프리셋은 약 1분, 6~7분, 15~20분 분량입니다.',
          '**오디오북.** EPUB, 텍스트 PDF, DOCX 등을 장별 음성 파일로 만들며 목소리를 최대 세 개 씁니다.',
          '**영상 더빙.** Edit 모드가 번역해 다시 더빙하고 음악과 효과음은 유지합니다.',
          '**로컬 API와 MCP.** OpenAI 호환 음성 엔드포인트와 MCP 서버이며, 켜기 전에는 꺼져 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '음성 동의와 데이터',
        content: [
          '**프로젝트의 규칙은 내 목소리 또는 명시적으로 허락한 사람의 목소리만 복제하는 것입니다.** 면책 조항은 가능하면 서면 동의를 받으라고 하며, 아동 목소리 복제, 사칭, 사기, 음성 본인 확인 우회를 금지하고, 법이나 플랫폼 규정이 요구하면 합성 음성임을 밝히라고 합니다. 또한 음성 모델과 참조 녹음은 개인정보이며 많은 곳에서 생체정보라고 설명합니다.',
          '개인정보처리방침에 따르면 글, 녹음, 목소리는 내 컴퓨터에 남고 광고, 분석, 오류 보고는 없습니다. 모델 다운로드, GitHub 새 버전 확인(끌 수 있음), 상업 모드의 라이선스 서버 접속 때에는 통신하며, 서버에는 라이선스 파일, 임의의 컴퓨터 번호, 앱 버전이 전송됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자의 설명이며 PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다. 음성과 초상에 관한 법은 나라마다 다르며 이 페이지는 법률 자문이 아닙니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Voicebox](/ko/power-local-llm/voicebox-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Whisper로 다른 앱에 받아쓰기도 하는 음성 스튜디오',
          },
          {
            '앱': '[Applio](/ko/power-local-llm/applio-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '기존 음성을 다른 목소리로 바꾸고 음성 모델을 학습',
          },
          {
            '앱': '[ebook2audiobook](/ko/power-local-llm/ebook2audiobook-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 코드는 Apache-2.0',
            '주요 차이': '전자책을 오디오북으로 만드는 데 특화, 기본 목소리는 비상업용',
          },
        ],
        note: '받아쓰기와 복제는 Voicebox, 음색 변환은 Applio, 책만 읽을 때는 ebook2audiobook이 맞습니다. Mimvox와 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '70개 언어 모델 없이도 괜찮은 언어는 무엇입니까?',
            a: '상업 모드의 네 모델 중 가장 좋은 것으로 개발자가 측정한 결과, 56개 언어는 양호, 10개는 보통, 4개는 약함(바시키르어, 바스크어, 몽골어, 웨일스어)이었습니다. 평가는 원어민이 아닌 음성 인식기가 했습니다.',
          },
          {
            q: '오프라인에서 작동합니까?',
            a: '개발자에 따르면 설치 후에는 작동하지만 Normox 첫 사용, 업데이트 확인, 새 모듈 다운로드에는 통신이 필요합니다.',
          },
          {
            q: '동료와 라이선스를 함께 쓸 수 있습니까?',
            a: '안 됩니다. 라이선스 조항상 성인 한 명이 한 번에 한 컴퓨터에서 쓰며, 동료는 각자 구매해야 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Mimvox는 기능이 폭넓은 로컬 음성 앱으로 동의 규칙과 라이선스 설명이 분명합니다. 단점은 상업 사용입니다. 언어 지원이 가장 넓은 모델은 쓸 수 없고, 모든 결과물에 표식이 붙으며, 프로젝트는 시작한 지 몇 주밖에 되지 않았습니다. 성능 좋은 컴퓨터에서 개인 내레이션을 만든다면 살펴볼 만하고, 유료 작업이라면 구매 전에 개인 모드에서 허용된 네 모델 중 하나로 원하는 언어를 확인하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Mimvox website](https://hevlich.com/mimvox/) — 기능, 요구 사양, 안전 안내, 2026년 12월 25일 확인',
          '[Mimvox on GitHub](https://github.com/tarpetos/mimvox) — README, 릴리스, 커밋',
          '[Commercial licence](https://hevlich.com/mimvox/commercial) — 가격과 제한',
          '[Privacy policy](https://hevlich.com/mimvox/privacy) — 데이터 흐름, 2026년 12월 19일부터 적용',
          '[Disclaimer and terms of use](https://github.com/tarpetos/mimvox/blob/master/DISCLAIMER.md) — 동의 요건과 금지 용도',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Voicebox 리뷰](/ko/power-local-llm/voicebox-review) — 복제와 받아쓰기를 지원하는 무료 로컬 음성 스튜디오.',
          '[Applio 리뷰](/ko/power-local-llm/applio-review) — 오픈소스 음성 변환과 학습.',
          '[ebook2audiobook 리뷰](/ko/power-local-llm/ebook2audiobook-review) — 로컬 모델로 책을 음성으로.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
