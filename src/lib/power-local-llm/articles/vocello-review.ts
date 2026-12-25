// Vocello Review: local text-to-speech and voice cloning app for Apple Silicon Mac and iPhone (PowerBeef/Vocello, formerly QwenVoice)
// Slug: vocello-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/PowerBeef/Vocello (README, docs/releases/v3.2.1.md, releases, commits),
// vocello.vercel.app (home, /privacy, /terms, /support), Apple's iTunes lookup for app id 6794692745. No founder badge. No pictures (owner rule 2026-12-25).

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
    title: 'Vocello Review: Every Saved File Carries a Watermark',
    seoTitle: 'Vocello Review: Every Saved Audio File Is Watermarked',
    intro: 'Vocello is a voice studio for Apple Silicon Macs and iPhone that turns a script into speech on the device with the Qwen3-TTS model; it was called QwenVoice before version 2.2.0. This review is based on the official site, repository and release notes read on 25 December 2026; PromptQuorum has not installed or tested Vocello. Version 3.2.1 was released on 9 December 2026 and the newest code change is dated 24 December 2026.',
    metaDescription: 'Vocello review: local text to speech and voice cloning on Apple Silicon Macs and iPhone. Saved audio is watermarked; macOS 26 or newer is required.',
    twitterDescription: 'Vocello speaks your scripts on Mac and iPhone. What it needs, what every saved file carries and which limits its release notes list.',
    audience: 'Mac and iPhone users who want local text to speech or a clone of their own voice and want to know the requirements and limits before installing.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vocello review',
    targetKeywords: [
      'vocello review',
      'vocello qwen3 tts',
      'qwenvoice mac',
      'local text to speech mac',
      'voice cloning iphone offline',
      'vocello watermark',
      'vocello requirements',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    originalSource: 'https://vocello.vercel.app',
    nugget: {
      angle: 'every saved file carries a watermark',
      fact: 'Since version 3.0 every WAV file Vocello generates carries an inaudible AudioSeal watermark and a provenance note with the generator, model, mode and creation time.',
      sourceUrl: 'https://vocello.vercel.app/privacy/',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**Vocello is a free, MIT-licensed voice studio for Apple Silicon Macs that generates speech on the device, with an iPhone version on the App Store.** **According to the maker, every WAV it saves carries an inaudible watermark that marks it as AI-generated.**',
    quickAnswerTop: {
      en: {
        question: 'Is Vocello free?',
        answer: 'The Mac app and command line are free. The iPhone app is free to download; exporting Voice Design and Voice Cloning audio there needs an optional one-time purchase, while built-in voice exports are free.',
        bullets: [
          'The Mac version needs macOS 26 or newer and Apple Silicon.',
          'The iPhone version needs an iPhone 15 Pro or newer and iOS 26.',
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
        label: 'Before You Install Vocello',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Vocello?',
        anchor: 'what-is-vocello',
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
        label: 'Voice Consent, Watermark and Data',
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
            text: 'Vocello turns written scripts into speech on your Mac or iPhone using a built-in, described or cloned voice.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, download a voice model once, type a script and save the audio, with no account.',
          },
        ],
        items: [
          'Maintenance: version 3.2.1 dates from 9 December 2026; no stale-project warning applies.',
          'Licence: MIT for the app’s own code; the Qwen3-TTS model is Apache 2.0.',
          'Languages: ten, including English, German, Japanese, Chinese and Korean.',
          'Next version: the README says 4.0.0 is on hold with no release date.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or run Vocello and has not judged its voices. Quality and speed statements on this page come from the project.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Vocello',
        content: '**Check your macOS version and read the known limits first.**',
        items: [
          'Not on older systems: macOS 15 users are pointed to the old QwenVoice 1.2.3 release.',
          'Models are separate downloads from Hugging Face, about 2.2 GB per mode.',
          'Known limit in the release notes: long Korean projects still stop on about half the scripts in automated screens; Resume continues with a new take.',
          'The maker states take quality in 3.2.1 was checked by automated tests, not by human listening.',
          'What this page adds: watermark, purchase and platform limits in one place.',
        ],
        note: 'Sources read on 25 December 2026. PromptQuorum has not reproduced any of these limits.',
      },
      overview: {
        id: 'what-is-vocello',
        title: 'What Is Vocello?',
        content: [
          '**Vocello is a text-to-speech app with three ways to get a voice.** You can pick one of nine built-in speakers, describe a new voice in words, or clone a voice from a short recording or audio file.',
          'Long scripts are split into segments that play while the rest is generated and are then joined into one file. A command line and an MCP server for AI agents come as a separate installer package.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Mac downloads are on GitHub Releases, the iPhone app is on the App Store.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Mac app',
            Details: '[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)',
          },
          {
            Option: 'Command line',
            Details: '[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)',
          },
          {
            Option: 'iPhone',
            Details: '[App Store](https://apps.apple.com/app/vocello/id6794692745), free with an optional one-time export purchase',
          },
          {
            Option: 'Website',
            Details: '[vocello.vercel.app](https://vocello.vercel.app/)',
          },
          {
            Option: 'Privacy policy',
            Details: '[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)',
          },
          {
            Option: 'Source code',
            Details: '[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)',
          },
        ],
        note: 'Version reviewed: 3.2.1. The release notes say both DMGs and the command-line package are signed with Developer ID and notarized. We did not record the price of the iPhone purchase.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Vocello runs only on recent Apple hardware and software.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'Apple Silicon, macOS 26.0 or newer, 8 GB of memory (16 GB or more for long projects)',
          },
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iPhone 15 Pro or newer, or an eligible iPad with 8 GB or more, on iOS 26.0 or newer',
          },
          {
            Item: 'Model files',
            'What the sources say': 'About 2.2 GB per mode, downloaded once',
          },
          {
            Item: 'Windows, Linux, Android',
            'What the sources say': 'Not offered',
          },
        ],
        note: 'The project says generated speech can still skip a word or miss the requested delivery, so listen before you use it.',
      },
      features: {
        id: 'key-features',
        title: 'What the Project Describes',
        content: [
          '**None of these features has been tested by PromptQuorum.**',
        ],
        items: [
          '**Built-in Voice.** Nine speakers in ten languages with delivery presets such as calm or whisper.',
          '**Voice Design.** A one-sentence description shapes a new voice that you can save.',
          '**Voice Cloning.** Record or import WAV, MP3, AIFF or M4A; the app can transcribe the clip on the device.',
          '**Command line and MCP.** Scripts and agents such as Claude Code can generate speech on a Mac.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Voice Consent, Watermark and Data',
        content: [
          '**The terms of use allow cloning only your own voice or a voice whose owner gave explicit permission.** They forbid impersonating real people or organisations without authorisation and deceptive or harassing audio, and ask you to disclose AI audio where law or platform rules require it, naming Article 50(4) of the EU AI Act. The terms also forbid removing the watermark to pass synthetic speech off as human.',
          'According to the privacy policy (updated 29 November 2026), there is no account, analytics or advertising, and scripts, recordings and audio are not sent off the device by Vocello. The network is used to download models from Hugging Face, to check GitHub for Mac updates if you allow it, and for App Store purchases. The policy says the watermark holds no personal identifier.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements; PromptQuorum has not inspected network traffic or the watermark. Re-encoding or heavy compression may weaken detection, the maker says. This page is not legal advice.',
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
            'Key difference': 'Runs on Windows and Linux too, with several speech engines and dictation',
          },
          {
            App: '[MLX-Audio](/power-local-llm/mlx-audio-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'A library and server for developers rather than a finished studio app',
          },
        ],
        note: 'Choose Voicebox if you need Windows or Linux, MLX-Audio if you want to build your own pipeline. Neither was tested against Vocello.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which languages does it speak?',
            a: 'Chinese, English, Japanese, Korean, German, French, Russian, Portuguese, Spanish and Italian.',
          },
          {
            q: 'Does anything get uploaded?',
            a: 'The maker says no script or audio leaves the device. If you connect an AI agent through MCP, that agent sees what you let it read, and its own privacy terms apply.',
          },
          {
            q: 'Can old QwenVoice users keep their voices?',
            a: 'The project says history, saved voices and settings carry over, while older models are replaced by one model per mode.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vocello is a focused, free Mac voice studio with clear consent terms and unusually open limitation notes. It suits people with a current Apple Silicon Mac or iPhone 15 Pro who want local narration or their own cloned voice and accept watermarked files. Skip it on Windows, Linux or macOS 15, and test long Korean text before relying on it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Vocello website](https://vocello.vercel.app/) — features, iPhone app and samples, read 25 December 2026',
          '[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, releases and commits',
          '[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — signing and known limitations',
          '[Privacy policy](https://vocello.vercel.app/privacy/) — data flows and watermark, updated 29 November 2026',
          '[Terms of use](https://vocello.vercel.app/terms/) — consent and disclosure rules',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Voicebox Review](/power-local-llm/voicebox-review) — a cross-platform local voice studio with cloning.',
          '[MLX-Audio Review](/power-local-llm/mlx-audio-review) — speech models on Apple Silicon for developers.',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Vocello Review: Every Saved File Carries a Watermark',
      description: 'Vocello review: local text to speech and voice cloning on Apple Silicon Macs and iPhone. Saved audio is watermarked; macOS 26 or newer is required.',
      url: 'https://www.promptquorum.com/power-local-llm/vocello-review',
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
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Apple Silicon Mac and iPhone users who want local text to speech',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Vocello',
        },
        {
          '@type': 'Thing',
          name: 'Text-to-speech',
        },
        {
          '@type': 'Thing',
          name: 'Voice cloning',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/vocello-review',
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
          name: 'Vocello Review',
          item: 'https://www.promptquorum.com/power-local-llm/vocello-review',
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
    title: 'Vocello Review: Jede gespeicherte Datei trägt ein Wasserzeichen',
    seoTitle: 'Vocello Review: Jede Audiodatei trägt ein Wasserzeichen',
    intro: 'Vocello ist ein Sprachstudio für Macs mit Apple Silicon und iPhone, das ein Skript mit dem Modell Qwen3-TTS direkt auf dem Gerät in Sprache umwandelt; vor Version 2.2.0 hieß es QwenVoice. Dieser Beitrag stützt sich auf die offizielle Website, das Repository und die Release Notes, gelesen am 25. Dezember 2026; PromptQuorum hat Vocello weder installiert noch getestet. Version 3.2.1 erschien am 9. Dezember 2026, die neueste Code-Änderung stammt vom 24. Dezember 2026.',
    metaDescription: 'Vocello Review: lokale Sprachausgabe und Voice Cloning auf Mac und iPhone. Gespeicherte Audios tragen ein Wasserzeichen, nötig ist macOS 26.',
    twitterDescription: 'Vocello spricht Ihre Skripte auf Mac und iPhone. Was es braucht, was jede gespeicherte Datei trägt und welche Grenzen die Release Notes nennen.',
    audience: 'Mac- und iPhone-Nutzer, die lokale Sprachausgabe oder einen Klon der eigenen Stimme wollen und vorher Anforderungen und Grenzen kennen möchten.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vocello Review',
    targetKeywords: [
      'vocello review',
      'vocello qwen3 tts',
      'qwenvoice mac',
      'lokale sprachausgabe mac',
      'stimme klonen iphone offline',
      'vocello wasserzeichen',
      'vocello voraussetzungen',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**Vocello ist ein kostenloses Sprachstudio unter MIT-Lizenz für Macs mit Apple Silicon, das Sprache auf dem Gerät erzeugt, mit einer iPhone-Version im App Store.** **Laut Hersteller trägt jede gespeicherte WAV-Datei ein unhörbares Wasserzeichen, das sie als KI-erzeugt kennzeichnet.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Vocello kostenlos?',
        answer: 'Mac-App und Kommandozeile sind kostenlos. Die iPhone-App ist gratis; der Export von Voice-Design- und Voice-Cloning-Audio erfordert dort einen optionalen Einmalkauf, Exporte mit den eingebauten Stimmen sind frei.',
        bullets: [
          'Die Mac-Version braucht macOS 26 oder neuer und Apple Silicon.',
          'Die iPhone-Version braucht ein iPhone 15 Pro oder neuer mit iOS 26.',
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
        label: 'Vor der Installation von Vocello',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Vocello?',
        anchor: 'what-is-vocello',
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
        label: 'Einwilligung, Wasserzeichen und Daten',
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
            text: 'Vocello macht aus geschriebenen Skripten auf Mac oder iPhone Sprache, mit eingebauter, beschriebener oder geklonter Stimme.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, laden einmal ein Stimmmodell, tippen ein Skript und speichern das Audio, ohne Konto.',
          },
        ],
        items: [
          'Pflege: Version 3.2.1 stammt vom 9. Dezember 2026; ein Veraltet-Hinweis entfällt.',
          'Lizenz: MIT für den eigenen Code; das Modell Qwen3-TTS steht unter Apache 2.0.',
          'Sprachen: zehn, darunter Englisch, Deutsch, Japanisch, Chinesisch und Koreanisch.',
          'Nächste Version: Laut README ist 4.0.0 zurückgestellt und hat keinen Termin.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Vocello nicht installiert oder ausgeführt und die Stimmen nicht beurteilt. Angaben zu Qualität und Tempo stammen vom Projekt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Vocello',
        content: '**Prüfen Sie zuerst Ihre macOS-Version und die bekannten Grenzen.**',
        items: [
          'Nicht für ältere Systeme: Nutzer von macOS 15 werden auf die alte Version QwenVoice 1.2.3 verwiesen.',
          'Modelle werden separat von Hugging Face geladen, etwa 2,2 GB pro Modus.',
          'Bekannte Grenze laut Release Notes: Lange koreanische Projekte brechen in automatischen Prüfungen noch bei etwa der Hälfte der Skripte ab; „Resume“ macht mit einem neuen Take weiter.',
          'Laut Hersteller wurde die Qualität der Takes in 3.2.1 automatisch geprüft, nicht durch menschliches Zuhören.',
          'Was diese Seite ergänzt: Wasserzeichen, Kauf und Plattformgrenzen an einem Ort.',
        ],
        note: 'Quellen gelesen am 25. Dezember 2026. PromptQuorum hat keine dieser Grenzen nachgestellt.',
      },
      overview: {
        id: 'what-is-vocello',
        title: 'Was ist Vocello?',
        content: [
          '**Vocello ist eine Text-to-Speech-App mit drei Wegen zu einer Stimme.** Sie wählen eine von neun eingebauten Stimmen, beschreiben eine neue in Worten oder klonen eine Stimme aus einer kurzen Aufnahme oder Audiodatei.',
          'Lange Skripte werden in Abschnitte geteilt, die schon abgespielt werden, während der Rest entsteht, und danach zu einer Datei verbunden. Kommandozeile und MCP-Server für KI-Agenten gibt es als eigenes Installationspaket.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Mac-Downloads liegen in den GitHub Releases, die iPhone-App im App Store.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Mac-App',
            Angaben: '[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)',
          },
          {
            Punkt: 'Kommandozeile',
            Angaben: '[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)',
          },
          {
            Punkt: 'iPhone',
            Angaben: '[App Store](https://apps.apple.com/app/vocello/id6794692745), kostenlos mit optionalem Einmalkauf für den Export',
          },
          {
            Punkt: 'Website',
            Angaben: '[vocello.vercel.app](https://vocello.vercel.app/)',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)',
          },
          {
            Punkt: 'Quellcode',
            Angaben: '[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)',
          },
        ],
        note: 'Betrachtete Version: 3.2.1. Laut Release Notes sind beide DMGs und das Kommandozeilenpaket mit Developer ID signiert und notarisiert. Den Preis des iPhone-Kaufs haben wir nicht erfasst.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Vocello läuft nur auf aktueller Apple-Hardware und -Software.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Laut Quellen': 'Apple Silicon, macOS 26.0 oder neuer, 8 GB Speicher (16 GB oder mehr für lange Projekte)',
          },
          {
            Punkt: 'iPhone und iPad',
            'Laut Quellen': 'iPhone 15 Pro oder neuer bzw. geeignetes iPad mit mindestens 8 GB, iOS 26.0 oder neuer',
          },
          {
            Punkt: 'Modelldateien',
            'Laut Quellen': 'Etwa 2,2 GB pro Modus, einmaliger Download',
          },
          {
            Punkt: 'Windows, Linux, Android',
            'Laut Quellen': 'Nicht angeboten',
          },
        ],
        note: 'Laut Projekt kann erzeugte Sprache weiterhin ein Wort auslassen oder den gewünschten Ton verfehlen; hören Sie vor der Nutzung hinein.',
      },
      features: {
        id: 'key-features',
        title: 'Was das Projekt beschreibt',
        content: [
          '**Keine dieser Funktionen wurde von PromptQuorum getestet.**',
        ],
        items: [
          '**Built-in Voice.** Neun Stimmen in zehn Sprachen mit Vorgaben wie ruhig oder geflüstert.',
          '**Voice Design.** Eine Beschreibung in einem Satz formt eine neue, speicherbare Stimme.',
          '**Voice Cloning.** WAV, MP3, AIFF oder M4A aufnehmen oder importieren; die App kann den Clip auf dem Gerät transkribieren.',
          '**Kommandozeile und MCP.** Skripte und Agenten wie Claude Code können auf dem Mac Sprache erzeugen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Einwilligung, Wasserzeichen und Daten',
        content: [
          '**Die Nutzungsbedingungen erlauben das Klonen nur der eigenen Stimme oder mit ausdrücklicher Zustimmung der betreffenden Person.** Sie verbieten, ohne Erlaubnis echte Personen oder Organisationen nachzuahmen, sowie täuschende oder belästigende Audios und verlangen die Offenlegung von KI-Audio, wo Gesetz oder Plattform es fordern, mit Verweis auf Artikel 50 Absatz 4 der EU-KI-Verordnung. Auch das Entfernen des Wasserzeichens, um synthetische Sprache als menschlich auszugeben, ist untersagt.',
          'Laut Datenschutzerklärung (Stand 29. November 2026) gibt es weder Konto noch Analyse oder Werbung, und Vocello sendet Skripte, Aufnahmen und Audios nicht vom Gerät. Das Netzwerk dient dem Modell-Download von Hugging Face, der erlaubten Update-Prüfung bei GitHub auf dem Mac und App-Store-Käufen. Das Wasserzeichen enthält demnach keine persönliche Kennung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Herstellers; PromptQuorum hat weder Netzwerkverkehr noch Wasserzeichen geprüft. Neukodierung oder starke Kompression kann laut Hersteller die Erkennung schwächen. Diese Seite ist keine Rechtsberatung.',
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
            'Wichtigster Unterschied': 'Läuft auch unter Windows und Linux, mit mehreren Sprach-Engines und Diktat',
          },
          {
            App: '[MLX-Audio](/de/power-local-llm/mlx-audio-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Bibliothek und Server für Entwickler statt fertiger Studio-App',
          },
        ],
        note: 'Voicebox, wenn Sie Windows oder Linux brauchen; MLX-Audio, wenn Sie eine eigene Pipeline bauen. Keines wurde gegen Vocello getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welche Sprachen spricht die App?',
            a: 'Chinesisch, Englisch, Japanisch, Koreanisch, Deutsch, Französisch, Russisch, Portugiesisch, Spanisch und Italienisch.',
          },
          {
            q: 'Wird etwas hochgeladen?',
            a: 'Laut Hersteller verlässt weder Skript noch Audio das Gerät. Verbinden Sie einen KI-Agenten per MCP, sieht dieser, was Sie ihm erlauben, und es gelten seine Datenschutzregeln.',
          },
          {
            q: 'Bleiben die Stimmen aus QwenVoice erhalten?',
            a: 'Laut Projekt werden Verlauf, gespeicherte Stimmen und Einstellungen übernommen, ältere Modelle durch eines pro Modus ersetzt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Vocello ist ein fokussiertes, kostenloses Sprachstudio für den Mac mit klaren Einwilligungsregeln und ungewöhnlich offenen Angaben zu Grenzen. Es passt zu Besitzern eines aktuellen Apple-Silicon-Macs oder iPhone 15 Pro, die lokal vertonen oder die eigene Stimme klonen wollen und markierte Dateien akzeptieren. Unter Windows, Linux oder macOS 15 kommt es nicht infrage; lange koreanische Texte sollten Sie vorher ausprobieren.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Vocello website](https://vocello.vercel.app/) — Funktionen, iPhone-App und Hörproben, gelesen am 25. Dezember 2026',
          '[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, Releases und Commits',
          '[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — Signierung und bekannte Grenzen',
          '[Privacy policy](https://vocello.vercel.app/privacy/) — Datenflüsse und Wasserzeichen, Stand 29. November 2026',
          '[Terms of use](https://vocello.vercel.app/terms/) — Einwilligung und Offenlegung',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Voicebox Review](/de/power-local-llm/voicebox-review) — plattformübergreifendes lokales Sprachstudio mit Klonen.',
          '[MLX-Audio Review](/de/power-local-llm/mlx-audio-review) — Sprachmodelle auf Apple Silicon für Entwickler.',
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
    title: 'Reseña de Vocello: cada archivo guardado lleva marca de agua',
    seoTitle: 'Vocello: cada audio guardado lleva una marca de agua',
    intro: 'Vocello es un estudio de voz para Mac con Apple Silicon y iPhone que convierte un guion en habla en el propio dispositivo con el modelo Qwen3-TTS; antes de la versión 2.2.0 se llamaba QwenVoice. Esta reseña se basa en la web oficial, el repositorio y las notas de versión leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Vocello. La versión 3.2.1 salió el 9 de diciembre de 2026 y el último cambio de código es del 24 de diciembre de 2026.',
    metaDescription: 'Reseña de Vocello: texto a voz y clonación local en Mac con Apple Silicon y iPhone. El audio guardado lleva marca de agua y Mac exige macOS 26.',
    twitterDescription: 'Vocello lee tus guiones en Mac y iPhone. Qué necesita, qué lleva cada archivo guardado y qué límites anotan sus notas de versión.',
    audience: 'Usuarios de Mac y iPhone que quieren voz sintética local o un clon de su propia voz y desean conocer requisitos y límites antes de instalar.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Vocello',
    targetKeywords: [
      'vocello reseña',
      'vocello qwen3 tts',
      'qwenvoice mac',
      'texto a voz local mac',
      'clonar voz iphone sin conexión',
      'vocello marca de agua',
      'requisitos de vocello',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**Vocello es un estudio de voz gratuito con licencia MIT para Mac con Apple Silicon que genera habla en el dispositivo, con versión para iPhone en la App Store.** **Según el desarrollador, cada WAV que guarda lleva una marca de agua inaudible que lo identifica como generado por IA.**',
    quickAnswerTop: {
      es: {
        question: '¿Vocello es gratis?',
        answer: 'La app de Mac y la línea de comandos son gratuitas. La app de iPhone se descarga gratis; exportar audio de Voice Design y Voice Cloning requiere una compra única opcional, y las voces integradas se exportan gratis.',
        bullets: [
          'La versión de Mac exige macOS 26 o posterior y Apple Silicon.',
          'La de iPhone exige un iPhone 15 Pro o posterior con iOS 26.',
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
        label: 'Antes de instalar Vocello',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Vocello?',
        anchor: 'what-is-vocello',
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
        label: 'Consentimiento, marca de agua y datos',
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
            text: 'Vocello convierte guiones escritos en habla en tu Mac o iPhone con una voz integrada, descrita o clonada.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, descargas una vez un modelo de voz, escribes un guion y guardas el audio, sin cuenta.',
          },
        ],
        items: [
          'Mantenimiento: la versión 3.2.1 es del 9 de diciembre de 2026; no procede aviso de proyecto parado.',
          'Licencia: MIT para el código propio; el modelo Qwen3-TTS usa Apache 2.0.',
          'Idiomas: diez, entre ellos inglés, español, japonés, chino y coreano.',
          'Próxima versión: según el README, la 4.0.0 está en pausa y sin fecha.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni ejecutado Vocello ni ha valorado sus voces. Lo dicho sobre calidad y velocidad procede del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Vocello',
        content: '**Comprueba tu versión de macOS y los límites conocidos.**',
        items: [
          'No sirve en sistemas antiguos: a quien usa macOS 15 se le remite a la antigua QwenVoice 1.2.3.',
          'Los modelos se descargan aparte desde Hugging Face, unos 2,2 GB por modo.',
          'Límite conocido en las notas: los proyectos largos en coreano aún se detienen en cerca de la mitad de los guiones en pruebas automáticas; Resume continúa con una toma nueva.',
          'El creador indica que la calidad de las tomas de la 3.2.1 se comprobó con pruebas automáticas, no escuchando.',
          'Qué añade esta página: marca de agua, compra y límites de plataforma juntos.',
        ],
        note: 'Fuentes leídas el 25 de diciembre de 2026. PromptQuorum no ha reproducido ninguno de estos límites.',
      },
      overview: {
        id: 'what-is-vocello',
        title: '¿Qué es Vocello?',
        content: [
          '**Vocello es una app de texto a voz con tres formas de conseguir una voz.** Puedes elegir una de nueve voces integradas, describir una nueva con palabras o clonar una a partir de una grabación corta o un archivo.',
          'Los guiones largos se dividen en fragmentos que suenan mientras se genera el resto y luego se unen en un archivo. La línea de comandos y un servidor MCP para agentes van en un instalador aparte.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Las descargas para Mac están en GitHub Releases y la app de iPhone en la App Store.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'App para Mac',
            Detalles: '[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)',
          },
          {
            Opción: 'Línea de comandos',
            Detalles: '[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)',
          },
          {
            Opción: 'iPhone',
            Detalles: '[App Store](https://apps.apple.com/app/vocello/id6794692745), gratis con compra única opcional para exportar',
          },
          {
            Opción: 'Sitio web',
            Detalles: '[vocello.vercel.app](https://vocello.vercel.app/)',
          },
          {
            Opción: 'Política de privacidad',
            Detalles: '[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)',
          },
        ],
        note: 'Versión revisada: 3.2.1. Las notas dicen que ambos DMG y el paquete de línea de comandos van firmados con Developer ID y notarizados. No registramos el precio de la compra en iPhone.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Vocello solo funciona en hardware y software recientes de Apple.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Lo que dicen las fuentes': 'Apple Silicon, macOS 26.0 o posterior, 8 GB de memoria (16 GB o más para proyectos largos)',
          },
          {
            Elemento: 'iPhone y iPad',
            'Lo que dicen las fuentes': 'iPhone 15 Pro o posterior, o un iPad compatible con 8 GB o más, con iOS 26.0',
          },
          {
            Elemento: 'Archivos de modelo',
            'Lo que dicen las fuentes': 'Unos 2,2 GB por modo, descarga única',
          },
          {
            Elemento: 'Windows, Linux, Android',
            'Lo que dicen las fuentes': 'No disponibles',
          },
        ],
        note: 'El proyecto advierte que el habla generada puede saltarse una palabra o no lograr el tono pedido; escúchala antes de usarla.',
      },
      features: {
        id: 'key-features',
        title: 'Lo que describe el proyecto',
        content: [
          '**PromptQuorum no ha probado ninguna de estas funciones.**',
        ],
        items: [
          '**Built-in Voice.** Nueve voces en diez idiomas con estilos como calma o susurro.',
          '**Voice Design.** Una frase de descripción crea una voz nueva que se puede guardar.',
          '**Voice Cloning.** Graba o importa WAV, MP3, AIFF o M4A; la app puede transcribir el clip en el dispositivo.',
          '**Línea de comandos y MCP.** Scripts y agentes como Claude Code pueden generar voz en un Mac.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Consentimiento, marca de agua y datos',
        content: [
          '**Las condiciones de uso solo permiten clonar tu propia voz o la de quien te haya dado permiso expreso.** Prohíben suplantar sin autorización a personas u organizaciones reales y el audio engañoso o de acoso, y piden declarar el audio de IA cuando la ley o la plataforma lo exijan, citando el artículo 50(4) del Reglamento de IA de la UE. También prohíben quitar la marca de agua para hacer pasar por humana una voz sintética.',
          'Según la política de privacidad (actualizada el 29 de noviembre de 2026), no hay cuenta, analítica ni publicidad, y Vocello no envía guiones, grabaciones ni audios fuera del dispositivo. La red sirve para descargar modelos de Hugging Face, buscar actualizaciones de Mac en GitHub si lo permites y las compras de la App Store. La marca de agua no contiene identificadores personales, según la política.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador; PromptQuorum no ha inspeccionado el tráfico ni la marca de agua. Según el creador, recodificar o comprimir mucho puede dificultar la detección. Esta página no es asesoramiento legal.',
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
            'Diferencia principal': 'Funciona también en Windows y Linux, con varios motores y dictado',
          },
          {
            App: '[MLX-Audio](/es/power-local-llm/mlx-audio-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Biblioteca y servidor para desarrolladores, no un estudio terminado',
          },
        ],
        note: 'Voicebox si necesitas Windows o Linux; MLX-Audio si quieres montar tu propio flujo. Ninguno se ha probado frente a Vocello.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué idiomas habla?',
            a: 'Chino, inglés, japonés, coreano, alemán, francés, ruso, portugués, español e italiano.',
          },
          {
            q: '¿Se sube algo?',
            a: 'Según el creador, ni guiones ni audio salen del dispositivo. Si conectas un agente por MCP, verá lo que le dejes leer y se aplican sus condiciones de privacidad.',
          },
          {
            q: '¿Conservan sus voces los usuarios de QwenVoice?',
            a: 'El proyecto indica que historial, voces guardadas y ajustes se mantienen, y los modelos antiguos se sustituyen por uno por modo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Vocello es un estudio de voz para Mac gratuito y centrado, con reglas de consentimiento claras y notas de limitaciones muy abiertas. Encaja con quien tiene un Mac Apple Silicon reciente o un iPhone 15 Pro, quiere narrar en local o clonar su voz y acepta archivos marcados. No sirve en Windows, Linux ni macOS 15, y conviene probar antes los textos largos en coreano.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Vocello website](https://vocello.vercel.app/) — funciones, app de iPhone y muestras, leído el 25 de diciembre de 2026',
          '[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, versiones y cambios',
          '[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — firma y límites conocidos',
          '[Privacy policy](https://vocello.vercel.app/privacy/) — flujos de datos y marca de agua, actualizada el 29 de noviembre de 2026',
          '[Terms of use](https://vocello.vercel.app/terms/) — consentimiento y divulgación',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Voicebox](/es/power-local-llm/voicebox-review) — estudio de voz local multiplataforma con clonación.',
          '[Reseña de MLX-Audio](/es/power-local-llm/mlx-audio-review) — modelos de voz en Apple Silicon para desarrolladores.',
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
    title: 'Avis Vocello : chaque fichier enregistré porte un tatouage',
    seoTitle: 'Vocello : chaque audio enregistré porte un tatouage',
    intro: 'Vocello est un studio vocal pour Mac Apple Silicon et iPhone qui transforme un script en parole sur l’appareil avec le modèle Qwen3-TTS ; avant la version 2.2.0, il s’appelait QwenVoice. Cet avis repose sur le site officiel, le dépôt et les notes de version consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Vocello. La version 3.2.1 date du 9 décembre 2026 et la dernière modification du code du 24 décembre 2026.',
    metaDescription: 'Avis Vocello : synthèse et clonage vocal en local sur Mac Apple Silicon et iPhone. L’audio enregistré est tatoué et macOS 26 est requis sur Mac.',
    twitterDescription: 'Vocello lit vos scripts sur Mac et iPhone. Ce qu’il exige, ce que porte chaque fichier enregistré et les limites des notes de version.',
    audience: 'Les utilisateurs de Mac et d’iPhone qui veulent une synthèse vocale locale ou un clone de leur voix et connaître d’abord les exigences et limites.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Vocello',
    targetKeywords: [
      'vocello avis',
      'vocello qwen3 tts',
      'qwenvoice mac',
      'synthèse vocale locale mac',
      'clonage vocal iphone hors ligne',
      'vocello tatouage audio',
      'configuration vocello',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**Vocello est un studio vocal gratuit sous licence MIT pour Mac Apple Silicon, qui génère la parole sur l’appareil, avec une version iPhone sur l’App Store.** **Selon l’éditeur, chaque WAV enregistré porte un tatouage inaudible qui l’identifie comme produit par une IA.**',
    quickAnswerTop: {
      fr: {
        question: 'Vocello est-il gratuit ?',
        answer: 'L’app Mac et la ligne de commande sont gratuites. L’app iPhone se télécharge gratuitement ; l’export des audios Voice Design et Voice Cloning y demande un achat unique facultatif, les voix intégrées s’exportant gratuitement.',
        bullets: [
          'La version Mac exige macOS 26 ou plus récent et Apple Silicon.',
          'La version iPhone exige un iPhone 15 Pro ou plus récent sous iOS 26.',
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
        label: 'Avant d’installer Vocello',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Vocello ?',
        anchor: 'what-is-vocello',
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
        label: 'Consentement, tatouage et données',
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
            text: 'Vocello transforme des scripts écrits en parole sur Mac ou iPhone, avec une voix intégrée, décrite ou clonée.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’app, téléchargez une fois un modèle vocal, tapez un script et enregistrez l’audio, sans compte.',
          },
        ],
        items: [
          'Maintenance : la version 3.2.1 date du 9 décembre 2026 ; aucun avertissement d’abandon.',
          'Licence : MIT pour le code propre ; le modèle Qwen3-TTS est sous Apache 2.0.',
          'Langues : dix, dont l’anglais, le français, le japonais, le chinois et le coréen.',
          'Version suivante : selon le README, la 4.0.0 est suspendue et sans date.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé ni exécuté Vocello et n’a pas jugé ses voix. Les propos sur la qualité et la vitesse viennent du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Vocello',
        content: '**Vérifiez votre version de macOS et les limites connues.**',
        items: [
          'Pas pour les anciens systèmes : sous macOS 15, le projet renvoie à l’ancienne QwenVoice 1.2.3.',
          'Les modèles se téléchargent à part depuis Hugging Face, environ 2,2 Go par mode.',
          'Limite connue dans les notes : les longs projets en coréen s’arrêtent encore sur environ la moitié des scripts lors des contrôles automatiques ; Resume relance une nouvelle prise.',
          'L’auteur indique que la qualité des prises de la 3.2.1 a été contrôlée par des tests automatiques, pas à l’écoute.',
          'Ce que cette page ajoute : tatouage, achat et limites de plateforme réunis.',
        ],
        note: 'Sources consultées le 25 décembre 2026. PromptQuorum n’a reproduit aucune de ces limites.',
      },
      overview: {
        id: 'what-is-vocello',
        title: 'Qu’est-ce que Vocello ?',
        content: [
          '**Vocello est une application de synthèse vocale qui offre trois façons d’obtenir une voix.** Choisissez l’une des neuf voix intégrées, décrivez-en une nouvelle en mots ou clonez-en une à partir d’un court enregistrement ou d’un fichier.',
          'Les longs scripts sont découpés en segments lus pendant que la suite est générée, puis réunis en un fichier. La ligne de commande et un serveur MCP pour agents sont fournis par un installateur distinct.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Les téléchargements Mac sont sur GitHub Releases, l’app iPhone sur l’App Store.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'App Mac',
            Détails: '[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)',
          },
          {
            Option: 'Ligne de commande',
            Détails: '[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)',
          },
          {
            Option: 'iPhone',
            Détails: '[App Store](https://apps.apple.com/app/vocello/id6794692745), gratuit avec achat unique facultatif pour l’export',
          },
          {
            Option: 'Site web',
            Détails: '[vocello.vercel.app](https://vocello.vercel.app/)',
          },
          {
            Option: 'Politique de confidentialité',
            Détails: '[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)',
          },
          {
            Option: 'Code source',
            Détails: '[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)',
          },
        ],
        note: 'Version examinée : 3.2.1. Les notes indiquent que les deux DMG et le paquet en ligne de commande sont signés Developer ID et notarisés. Nous n’avons pas relevé le prix de l’achat iPhone.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Vocello ne fonctionne que sur du matériel et des logiciels Apple récents.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'Apple Silicon, macOS 26.0 ou plus récent, 8 Go de mémoire (16 Go ou plus pour les longs projets)',
          },
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iPhone 15 Pro ou plus récent, ou iPad compatible de 8 Go ou plus, sous iOS 26.0',
          },
          {
            'Élément': 'Fichiers de modèle',
            'Ce que disent les sources': 'Environ 2,2 Go par mode, téléchargement unique',
          },
          {
            'Élément': 'Windows, Linux, Android',
            'Ce que disent les sources': 'Non proposés',
          },
        ],
        note: 'Le projet précise que la parole générée peut encore sauter un mot ou manquer le ton demandé ; écoutez avant de l’utiliser.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que décrit le projet',
        content: [
          '**PromptQuorum n’a testé aucune de ces fonctions.**',
        ],
        items: [
          '**Built-in Voice.** Neuf voix en dix langues avec des styles comme calme ou chuchoté.',
          '**Voice Design.** Une phrase de description façonne une nouvelle voix à conserver.',
          '**Voice Cloning.** Enregistrez ou importez WAV, MP3, AIFF ou M4A ; l’app peut transcrire l’extrait sur l’appareil.',
          '**Ligne de commande et MCP.** Des scripts et agents comme Claude Code peuvent générer de la voix sur Mac.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Consentement, tatouage et données',
        content: [
          '**Les conditions d’utilisation n’autorisent le clonage que de votre propre voix ou avec l’autorisation explicite de la personne.** Elles interdisent d’imiter sans autorisation des personnes ou organisations réelles et les audios trompeurs ou harcelants, et demandent de signaler l’audio d’IA lorsque la loi ou la plateforme l’exige, en citant l’article 50(4) du règlement européen sur l’IA. Retirer le tatouage pour faire passer une voix synthétique pour humaine est aussi interdit.',
          'Selon la politique de confidentialité (mise à jour le 29 novembre 2026), pas de compte, d’analyse ni de publicité, et Vocello n’envoie ni scripts, ni enregistrements, ni audio hors de l’appareil. Le réseau sert au téléchargement des modèles depuis Hugging Face, à la vérification des mises à jour Mac sur GitHub si vous l’autorisez et aux achats App Store. Le tatouage ne contient aucun identifiant personnel, selon cette politique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’auteur ; PromptQuorum n’a inspecté ni le trafic ni le tatouage. Selon l’auteur, un réencodage ou une forte compression peut gêner la détection. Cette page n’est pas un conseil juridique.',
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
            'Différence principale': 'Fonctionne aussi sous Windows et Linux, avec plusieurs moteurs et la dictée',
          },
          {
            Appli: '[MLX-Audio](/fr/power-local-llm/mlx-audio-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Bibliothèque et serveur pour développeurs plutôt qu’un studio prêt à l’emploi',
          },
        ],
        note: 'Voicebox si vous avez besoin de Windows ou Linux ; MLX-Audio pour bâtir votre propre chaîne. Aucun n’a été testé face à Vocello.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelles langues parle-t-il ?',
            a: 'Chinois, anglais, japonais, coréen, allemand, français, russe, portugais, espagnol et italien.',
          },
          {
            q: 'Des données sont-elles envoyées ?',
            a: 'Selon l’auteur, ni script ni audio ne quittent l’appareil. Un agent relié par MCP voit ce que vous lui laissez lire, et ses propres conditions s’appliquent.',
          },
          {
            q: 'Les utilisateurs de QwenVoice gardent-ils leurs voix ?',
            a: 'Le projet indique que l’historique, les voix enregistrées et les réglages sont repris, les anciens modèles étant remplacés par un par mode.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vocello est un studio vocal Mac gratuit et ciblé, aux règles de consentement nettes et aux limites exposées avec une rare franchise. Il convient aux détenteurs d’un Mac Apple Silicon récent ou d’un iPhone 15 Pro qui veulent narrer en local ou cloner leur voix et acceptent des fichiers marqués. À écarter sous Windows, Linux ou macOS 15 ; testez d’abord les longs textes coréens.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Vocello website](https://vocello.vercel.app/) — fonctions, app iPhone et extraits, consulté le 25 décembre 2026',
          '[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, versions et commits',
          '[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — signature et limites connues',
          '[Privacy policy](https://vocello.vercel.app/privacy/) — flux de données et tatouage, mise à jour du 29 novembre 2026',
          '[Terms of use](https://vocello.vercel.app/terms/) — consentement et divulgation',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Voicebox](/fr/power-local-llm/voicebox-review) — studio vocal local multiplateforme avec clonage.',
          '[Avis sur MLX-Audio](/fr/power-local-llm/mlx-audio-review) — des modèles vocaux sur Apple Silicon pour développeurs.',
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
    title: 'Vocelloレビュー：保存した音声には必ず透かしが入る',
    seoTitle: 'Vocelloレビュー：保存音声には透かしが入る',
    intro: 'VocelloはApple Silicon搭載MacとiPhone向けの音声スタジオで、Qwen3-TTSモデルを使い台本を端末上で音声にします。2.2.0より前はQwenVoiceという名前でした。本記事は2026年12月25日に確認した公式サイト、リポジトリ、リリースノートに基づきます。PromptQuorumはインストールもテストもしていません。バージョン3.2.1は2026年12月9日公開、最新のコード変更は2026年12月24日です。',
    metaDescription: 'Vocelloレビュー：Apple Silicon MacとiPhoneで使うローカル読み上げ・声の複製アプリ。保存音声には透かしが入り、Macは macOS 26 以降が必要です。',
    twitterDescription: 'Vocelloは台本をMacとiPhoneで読み上げます。必要環境、保存ファイルに入る透かし、リリースノートの制限を整理します。',
    audience: 'ローカルの読み上げや自分の声の複製を使いたいMac・iPhoneユーザーで、先に要件と制限を知りたい人。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vocello レビュー',
    targetKeywords: [
      'vocello レビュー',
      'vocello qwen3 tts',
      'qwenvoice mac',
      'ローカル 読み上げ mac',
      '音声クローン iphone オフライン',
      'vocello 透かし',
      'vocello 必要環境',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**VocelloはApple Silicon Mac向けの無料でMITライセンスの音声スタジオで、端末上で音声を生成し、iPhone版はApp Storeにあります。** **開発元によると、保存するWAVには必ず、AI生成と分かる聞こえない透かしが入ります。**',
    quickAnswerTop: {
      ja: {
        question: 'Vocelloは無料ですか。',
        answer: 'Mac版アプリとコマンドラインは無料です。iPhone版も無料で入手できますが、Voice DesignとVoice Cloningの音声を書き出すには任意の買い切り購入が必要です。内蔵音声の書き出しは無料です。',
        bullets: [
          'Mac版はmacOS 26以降とApple Siliconが必要です。',
          'iPhone版はiPhone 15 Pro以降とiOS 26が必要です。',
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
        label: 'Vocelloをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Vocelloとは',
        anchor: 'what-is-vocello',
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
        label: '声の同意、透かし、データ',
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
            text: 'Vocelloは内蔵の声、説明から作る声、複製した声で、MacやiPhone上で台本を読み上げます。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを入れて音声モデルを一度ダウンロードし、台本を入力して音声を保存します。アカウントは不要です。',
          },
        ],
        items: [
          '更新状況：3.2.1は2026年12月9日公開で、放置の警告は不要です。',
          'ライセンス：独自コードはMIT、Qwen3-TTSモデルはApache 2.0です。',
          '言語：日本語、英語、中国語、韓国語を含む10言語。',
          '次期版：READMEによると4.0.0は保留中で、公開日は未定です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはVocelloをインストールも実行もしておらず、音声の評価もしていません。品質や速度の記述はプロジェクトの説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vocelloをインストールする前に',
        content: '**まずmacOSのバージョンと既知の制限を確認してください。**',
        items: [
          '古いシステム非対応：macOS 15の利用者には旧版QwenVoice 1.2.3が案内されています。',
          'モデルは別途Hugging Faceから取得し、モードごとに約2.2GBです。',
          'リリースノートの既知の制限：長い韓国語の台本は、自動検査で約半数がまだ途中停止します。Resumeで新しいテイクとして再開できます。',
          '開発者は、3.2.1のテイク品質は自動検査で確認したもので、人の耳では確認していないとしています。',
          '本記事の付加価値：透かし、課金、対応環境の制限を一か所にまとめています。',
        ],
        note: '出典は2026年12月25日に確認。これらの制限はPromptQuorumでは再現していません。',
      },
      overview: {
        id: 'what-is-vocello',
        title: 'Vocelloとは',
        content: [
          '**Vocelloは声の作り方が3通りある読み上げアプリです。** 9種類の内蔵話者から選ぶ、言葉で新しい声を説明する、短い録音や音声ファイルから声を複製する、のいずれかです。',
          '長い台本は区切って生成し、残りを作りながら再生して、最後に1ファイルにまとめます。コマンドラインとAIエージェント向けMCPサーバーは別のインストーラーです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Mac版はGitHub Releases、iPhone版はApp Storeで配布されています。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'Macアプリ',
            '内容': '[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)',
          },
          {
            '項目': 'コマンドライン',
            '内容': '[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)',
          },
          {
            '項目': 'iPhone',
            '内容': '[App Store](https://apps.apple.com/app/vocello/id6794692745)。無料、書き出し用の任意の買い切りあり',
          },
          {
            '項目': '公式サイト',
            '内容': '[vocello.vercel.app](https://vocello.vercel.app/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)',
          },
        ],
        note: '確認したバージョン：3.2.1。リリースノートによると、両DMGとコマンドライン版はDeveloper IDで署名・公証されています。iPhoneの購入価格は記録していません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Vocelloは新しいApple製のハードウェアとOSでのみ動きます。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'Mac',
            '出典の記載': 'Apple Silicon、macOS 26.0以降、メモリ8GB（長いプロジェクトは16GB以上）',
          },
          {
            '項目': 'iPhone・iPad',
            '出典の記載': 'iPhone 15 Pro以降、または8GB以上の対応iPad、iOS 26.0以降',
          },
          {
            '項目': 'モデル',
            '出典の記載': 'モードごとに約2.2GB、初回のみ',
          },
          {
            '項目': 'Windows・Linux・Android',
            '出典の記載': '非対応',
          },
        ],
        note: 'プロジェクトは、生成音声が単語を飛ばしたり指定の話し方にならない場合があるため、使う前に聴くよう勧めています。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが説明する機能',
        content: [
          '**以下の機能はPromptQuorumではテストしていません。**',
        ],
        items: [
          '**Built-in Voice。** 10言語の9話者を、落ち着いた声やささやきなどの指定で使えます。',
          '**Voice Design。** 一文の説明から新しい声を作り、保存できます。',
          '**Voice Cloning。** WAV、MP3、AIFF、M4Aを録音または取り込み、端末上で文字起こしできます。',
          '**コマンドラインとMCP。** スクリプトやClaude CodeなどのエージェントがMacで音声を生成できます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '声の同意、透かし、データ',
        content: [
          '**利用規約は、自分の声か、本人の明確な許可がある声の複製だけを認めています。** 許可なく実在の人物や組織になりすますこと、欺く音声や嫌がらせを禁じ、法律やプラットフォームが求める場合はAI音声と開示するよう定め、EU AI法第50条4項にも触れています。合成音声を人の声と偽るために透かしを取り除くことも禁止です。',
          'プライバシーポリシー（2026年11月29日更新）によると、アカウント、解析、広告はなく、Vocelloは台本、録音、音声を端末外に送りません。通信はHugging Faceからのモデル取得、許可した場合のGitHubでのMac版更新確認、App Storeでの購入だけです。透かしには個人識別子が含まれないとされています。日本で他人の声を使う場合は、本人の同意を文書で残してください。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明で、PromptQuorumは通信内容も透かしも調べていません。再エンコードや強い圧縮で検出しにくくなる場合があるとされます。本記事は法的助言ではありません。',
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
            '主な違い': 'WindowsとLinuxでも動き、複数の音声エンジンと音声入力がある',
          },
          {
            'アプリ': '[MLX-Audio](/ja/power-local-llm/mlx-audio-review)',
            '対応環境': 'Mac',
            '価格・ライセンス': '無料・MIT',
            '主な違い': '完成した制作アプリではなく開発者向けのライブラリとサーバー',
          },
        ],
        note: 'WindowsやLinuxが必要ならVoicebox、自分で処理を組むならMLX-Audioです。Vocelloとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '対応言語は何ですか。',
            a: '中国語、英語、日本語、韓国語、ドイツ語、フランス語、ロシア語、ポルトガル語、スペイン語、イタリア語です。',
          },
          {
            q: '何かアップロードされますか。',
            a: '開発者によると台本も音声も端末から出ません。MCPでAIエージェントをつなぐ場合、許可した内容はエージェントが参照でき、そのサービスの規約が適用されます。',
          },
          {
            q: 'QwenVoiceの声は引き継げますか。',
            a: '履歴、保存した声、設定は引き継がれ、古いモデルはモードごとに1つのモデルに置き換わるとされています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Vocelloは無料で目的の明確なMac向け音声スタジオで、同意のルールが分かりやすく、制限も率直に公開されています。新しいApple Silicon MacかiPhone 15 Proがあり、ローカルでのナレーションや自分の声の複製をしたく、透かし入りファイルを受け入れられる人向けです。Windows、Linux、macOS 15では使えません。長い韓国語は事前に確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Vocello website](https://vocello.vercel.app/) — 機能、iPhone版、サンプル（2026年12月25日確認）',
          '[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README、リリース、コミット',
          '[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — 署名と既知の制限',
          '[Privacy policy](https://vocello.vercel.app/privacy/) — データの流れと透かし（2026年11月29日更新）',
          '[Terms of use](https://vocello.vercel.app/terms/) — 同意と開示の規定',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Voicebox レビュー](/ja/power-local-llm/voicebox-review) — 複製に対応したクロスプラットフォームの音声スタジオ。',
          '[MLX-Audio レビュー](/ja/power-local-llm/mlx-audio-review) — 開発者向けのApple Silicon音声モデル。',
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
    title: 'Análise do Vocello: todo arquivo salvo leva marca d’água',
    seoTitle: 'Vocello: todo áudio salvo leva marca d’água inaudível',
    intro: 'O Vocello é um estúdio de voz para Macs com Apple Silicon e iPhone que transforma um roteiro em fala no próprio aparelho com o modelo Qwen3-TTS; antes da versão 2.2.0 se chamava QwenVoice. Esta análise se baseia no site oficial, no repositório e nas notas de versão lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Vocello. A versão 3.2.1 saiu em 9 de dezembro de 2026 e a mudança de código mais recente é de 24 de dezembro de 2026.',
    metaDescription: 'Análise do Vocello: texto para voz e clonagem local em Mac com Apple Silicon e iPhone. O áudio salvo leva marca d’água, e no Mac exige macOS 26.',
    twitterDescription: 'O Vocello lê seus roteiros no Mac e no iPhone. O que exige, o que cada arquivo salvo carrega e os limites das notas de versão.',
    audience: 'Usuários de Mac e iPhone que querem voz sintética local ou um clone da própria voz e desejam conhecer requisitos e limites antes.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Vocello',
    targetKeywords: [
      'vocello análise',
      'vocello qwen3 tts',
      'qwenvoice mac',
      'texto para voz local mac',
      'clonar voz iphone offline',
      'vocello marca d’água',
      'requisitos do vocello',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**O Vocello é um estúdio de voz gratuito com licença MIT para Macs com Apple Silicon que gera fala no aparelho, com versão para iPhone na App Store.** **Segundo o desenvolvedor, todo WAV salvo leva uma marca d’água inaudível que o identifica como gerado por IA.**',
    quickAnswerTop: {
      pt: {
        question: 'O Vocello é gratuito?',
        answer: 'O app para Mac e a linha de comando são grátis. O app de iPhone é gratuito para baixar; exportar áudio de Voice Design e Voice Cloning exige uma compra única opcional, e as vozes embutidas são exportadas de graça.',
        bullets: [
          'A versão para Mac exige macOS 26 ou mais novo e Apple Silicon.',
          'A de iPhone exige um iPhone 15 Pro ou mais novo com iOS 26.',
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
        label: 'Antes de instalar o Vocello',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Vocello?',
        anchor: 'what-is-vocello',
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
        label: 'Consentimento, marca d’água e dados',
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
            text: 'O Vocello transforma roteiros em fala no Mac ou iPhone com voz embutida, descrita ou clonada.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, baixa um modelo de voz uma vez, digita o roteiro e salva o áudio, sem conta.',
          },
        ],
        items: [
          'Manutenção: a versão 3.2.1 é de 9 de dezembro de 2026; não há aviso de projeto parado.',
          'Licença: MIT para o código próprio; o modelo Qwen3-TTS é Apache 2.0.',
          'Idiomas: dez, entre eles inglês, português, japonês, chinês e coreano.',
          'Próxima versão: segundo o README, a 4.0.0 está suspensa e sem data.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou nem executou o Vocello e não avaliou as vozes. O que se diz sobre qualidade e velocidade vem do projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Vocello',
        content: '**Confira sua versão do macOS e os limites conhecidos.**',
        items: [
          'Sem suporte a sistemas antigos: quem usa macOS 15 é direcionado à antiga QwenVoice 1.2.3.',
          'Os modelos são baixados à parte do Hugging Face, cerca de 2,2 GB por modo.',
          'Limite conhecido nas notas: projetos longos em coreano ainda param em cerca de metade dos roteiros nos testes automáticos; Resume continua com uma nova tomada.',
          'O criador informa que a qualidade das tomadas da 3.2.1 foi verificada por testes automáticos, não por audição humana.',
          'O que esta página acrescenta: marca d’água, compra e limites de plataforma juntos.',
        ],
        note: 'Fontes lidas em 25 de dezembro de 2026. O PromptQuorum não reproduziu nenhum desses limites.',
      },
      overview: {
        id: 'what-is-vocello',
        title: 'O que é o Vocello?',
        content: [
          '**O Vocello é um app de texto para voz com três formas de obter uma voz.** Dá para escolher uma das nove vozes embutidas, descrever uma nova em palavras ou clonar uma voz a partir de uma gravação curta ou arquivo.',
          'Roteiros longos são divididos em trechos que tocam enquanto o resto é gerado e depois unidos em um arquivo. A linha de comando e um servidor MCP para agentes vêm em um instalador separado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os downloads para Mac estão no GitHub Releases e o app de iPhone na App Store.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'App para Mac',
            Detalhes: '[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)',
          },
          {
            Opção: 'Linha de comando',
            Detalhes: '[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)',
          },
          {
            Opção: 'iPhone',
            Detalhes: '[App Store](https://apps.apple.com/app/vocello/id6794692745), grátis com compra única opcional para exportar',
          },
          {
            Opção: 'Site',
            Detalhes: '[vocello.vercel.app](https://vocello.vercel.app/)',
          },
          {
            Opção: 'Política de privacidade',
            Detalhes: '[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)',
          },
        ],
        note: 'Versão analisada: 3.2.1. As notas dizem que os dois DMG e o pacote de linha de comando são assinados com Developer ID e notarizados. Não registramos o preço da compra no iPhone.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Vocello só roda em hardware e software recentes da Apple.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Mac',
            'O que dizem as fontes': 'Apple Silicon, macOS 26.0 ou mais novo, 8 GB de memória (16 GB ou mais para projetos longos)',
          },
          {
            Item: 'iPhone e iPad',
            'O que dizem as fontes': 'iPhone 15 Pro ou mais novo, ou iPad compatível com 8 GB ou mais, com iOS 26.0',
          },
          {
            Item: 'Arquivos de modelo',
            'O que dizem as fontes': 'Cerca de 2,2 GB por modo, download único',
          },
          {
            Item: 'Windows, Linux, Android',
            'O que dizem as fontes': 'Não oferecidos',
          },
        ],
        note: 'O projeto avisa que a fala gerada ainda pode pular uma palavra ou errar o tom pedido; ouça antes de usar.',
      },
      features: {
        id: 'key-features',
        title: 'O que o projeto descreve',
        content: [
          '**O PromptQuorum não testou nenhum destes recursos.**',
        ],
        items: [
          '**Built-in Voice.** Nove vozes em dez idiomas com estilos como calmo ou sussurro.',
          '**Voice Design.** Uma frase de descrição cria uma voz nova que pode ser salva.',
          '**Voice Cloning.** Grave ou importe WAV, MP3, AIFF ou M4A; o app pode transcrever o trecho no aparelho.',
          '**Linha de comando e MCP.** Scripts e agentes como o Claude Code podem gerar voz em um Mac.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Consentimento, marca d’água e dados',
        content: [
          '**Os termos de uso só permitem clonar a própria voz ou a de quem deu permissão explícita.** Proíbem se passar sem autorização por pessoas ou organizações reais e áudio enganoso ou de assédio, e pedem que o áudio de IA seja declarado quando a lei ou a plataforma exigir, citando o artigo 50(4) do regulamento europeu de IA. Também proíbem remover a marca d’água para fazer voz sintética passar por humana.',
          'Segundo a política de privacidade (atualizada em 29 de novembro de 2026), não há conta, análise nem publicidade, e o Vocello não envia roteiros, gravações ou áudios para fora do aparelho. A rede serve para baixar modelos do Hugging Face, checar atualizações do Mac no GitHub se você permitir e compras na App Store. A marca d’água não traz identificador pessoal, segundo a política.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador; o PromptQuorum não inspecionou o tráfego nem a marca d’água. Segundo o criador, recodificar ou comprimir muito pode atrapalhar a detecção. Esta página não é aconselhamento jurídico.',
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
            'Principal diferença': 'Roda também no Windows e Linux, com vários motores e ditado',
          },
          {
            App: '[MLX-Audio](/pt/power-local-llm/mlx-audio-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Biblioteca e servidor para desenvolvedores, não um estúdio pronto',
          },
        ],
        note: 'Voicebox se precisar de Windows ou Linux; MLX-Audio para montar seu próprio fluxo. Nenhum foi testado contra o Vocello.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Que idiomas ele fala?',
            a: 'Chinês, inglês, japonês, coreano, alemão, francês, russo, português, espanhol e italiano.',
          },
          {
            q: 'Algo é enviado?',
            a: 'Segundo o criador, roteiro e áudio não saem do aparelho. Se você conectar um agente por MCP, ele vê o que você permitir e valem os termos de privacidade dele.',
          },
          {
            q: 'Quem usava o QwenVoice mantém as vozes?',
            a: 'O projeto diz que histórico, vozes salvas e ajustes são mantidos, e os modelos antigos são trocados por um por modo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Vocello é um estúdio de voz para Mac gratuito e focado, com regras de consentimento claras e limitações divulgadas com franqueza. Serve a quem tem um Mac Apple Silicon recente ou iPhone 15 Pro, quer narrar localmente ou clonar a própria voz e aceita arquivos marcados. Não serve no Windows, Linux ou macOS 15, e vale testar antes textos longos em coreano.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Vocello website](https://vocello.vercel.app/) — recursos, app de iPhone e amostras, lido em 25 de dezembro de 2026',
          '[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, versões e commits',
          '[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — assinatura e limites conhecidos',
          '[Privacy policy](https://vocello.vercel.app/privacy/) — fluxos de dados e marca d’água, atualizada em 29 de novembro de 2026',
          '[Terms of use](https://vocello.vercel.app/terms/) — consentimento e divulgação',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Voicebox](/pt/power-local-llm/voicebox-review) — estúdio de voz local multiplataforma com clonagem.',
          '[Análise do MLX-Audio](/pt/power-local-llm/mlx-audio-review) — modelos de voz no Apple Silicon para desenvolvedores.',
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
    title: 'Vocello 评测：每个保存的音频都带水印',
    seoTitle: 'Vocello 评测：保存的音频文件全部带有水印',
    intro: 'Vocello 是面向 Apple Silicon Mac 和 iPhone 的语音工作室，使用 Qwen3-TTS 模型在设备上把脚本转成语音；2.2.0 之前名为 QwenVoice。本文依据 2026年12月25日查阅的官网、代码仓库和版本说明撰写；PromptQuorum 未安装或测试 Vocello。3.2.1 版发布于 2026年12月9日，最新代码改动为 2026年12月24日。',
    metaDescription: 'Vocello 评测：在 Apple Silicon Mac 和 iPhone 上本地朗读与克隆声音的应用。保存的每个音频都带有不可闻水印，Mac 需要 macOS 26 或更新版本。',
    twitterDescription: 'Vocello 在 Mac 和 iPhone 上朗读脚本。本文说明系统要求、保存文件中的水印以及版本说明列出的限制。',
    audience: '想在本地朗读或克隆自己声音的 Mac 和 iPhone 用户，希望安装前了解要求和限制。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vocello 评测',
    targetKeywords: [
      'vocello 评测',
      'vocello qwen3 tts',
      'qwenvoice mac',
      'mac 本地文字转语音',
      'iphone 离线声音克隆',
      'vocello 水印',
      'vocello 系统要求',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**Vocello 是一款免费、MIT 许可的 Apple Silicon Mac 语音工作室，在设备上生成语音，iPhone 版在 App Store 提供。** **开发者表示，它保存的每个 WAV 文件都带有不可闻的水印，标明由 AI 生成。**',
    quickAnswerTop: {
      zh: {
        question: 'Vocello 免费吗？',
        answer: 'Mac 应用和命令行免费。iPhone 应用可免费下载；导出 Voice Design 和 Voice Cloning 音频需要可选的一次性购买，内置声音导出免费。',
        bullets: [
          'Mac 版需要 macOS 26 或更新版本和 Apple Silicon。',
          'iPhone 版需要 iPhone 15 Pro 或更新机型及 iOS 26。',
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
        label: '安装 Vocello 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Vocello 是什么？',
        anchor: 'what-is-vocello',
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
        label: '声音授权、水印与数据',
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
            text: 'Vocello 用内置、描述生成或克隆的声音，在 Mac 或 iPhone 上把脚本读出来。',
          },
          {
            type: 'plain-terms',
            text: '安装应用，下载一次语音模型，输入脚本并保存音频，无需账号。',
          },
        ],
        items: [
          '维护情况：3.2.1 版发布于 2026年12月9日，无需过期警告。',
          '许可证：自有代码为 MIT，Qwen3-TTS 模型为 Apache 2.0。',
          '语言：共十种，包括中文、英语、日语和韩语。',
          '下一版本：README 称 4.0.0 暂缓，没有发布日期。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装或运行 Vocello，也未评价其声音。关于质量和速度的说法来自项目方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Vocello 之前',
        content: '**请先确认 macOS 版本和已知限制。**',
        items: [
          '不支持旧系统：macOS 15 用户被引导使用旧版 QwenVoice 1.2.3。',
          '模型需另行从 Hugging Face 下载，每种模式约 2.2 GB。',
          '版本说明中的已知限制：自动检查中约一半的长篇韩语项目仍会中途停止，点击 Resume 会以新的一版继续。',
          '开发者称 3.2.1 的成品质量由自动测试检查，并非人工试听。',
          '本页补充：把水印、付费和平台限制放在一处。',
        ],
        note: '来源查阅于 2026年12月25日。PromptQuorum 未复现上述限制。',
      },
      overview: {
        id: 'what-is-vocello',
        title: 'Vocello 是什么？',
        content: [
          '**Vocello 是一款文字转语音应用，有三种获得声音的方式。** 可从九个内置说话人中选择、用文字描述一个新声音，或用简短录音或音频文件克隆声音。',
          '长脚本会分段生成，边生成边播放，最后合并为一个文件。命令行工具和面向 AI 代理的 MCP 服务器由单独的安装包提供。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Mac 版在 GitHub Releases 下载，iPhone 版在 App Store 下载。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'Mac 应用',
            '说明': '[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)',
          },
          {
            '项目': '命令行',
            '说明': '[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)',
          },
          {
            '项目': 'iPhone',
            '说明': '[App Store](https://apps.apple.com/app/vocello/id6794692745)，免费，导出功能可选一次性购买',
          },
          {
            '项目': '官网',
            '说明': '[vocello.vercel.app](https://vocello.vercel.app/)',
          },
          {
            '项目': '隐私政策',
            '说明': '[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)',
          },
          {
            '项目': '源代码',
            '说明': '[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)',
          },
        ],
        note: '评测版本：3.2.1。版本说明称两个 DMG 和命令行包均用 Developer ID 签名并经过公证。我们未记录 iPhone 内购价格。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**Vocello 只能在较新的苹果硬件和系统上运行。**',
        ],
        columns: [
          '项目',
          '来源说法',
        ],
        rows: [
          {
            '项目': 'Mac',
            '来源说法': 'Apple Silicon，macOS 26.0 及以上，8 GB 内存（长项目建议 16 GB 以上）',
          },
          {
            '项目': 'iPhone 和 iPad',
            '来源说法': 'iPhone 15 Pro 及以上，或内存 8 GB 以上的支持机型 iPad，iOS 26.0 及以上',
          },
          {
            '项目': '模型文件',
            '来源说法': '每种模式约 2.2 GB，只下载一次',
          },
          {
            '项目': 'Windows、Linux、Android',
            '来源说法': '不提供',
          },
        ],
        note: '项目方提示生成的语音仍可能漏词或偏离指定语气，使用前请先试听。',
      },
      features: {
        id: 'key-features',
        title: '项目描述的功能',
        content: [
          '**以下功能均未经 PromptQuorum 测试。**',
        ],
        items: [
          '**Built-in Voice。** 十种语言的九个说话人，可设定平静、耳语等语气。',
          '**Voice Design。** 一句话描述即可生成新声音并保存。',
          '**Voice Cloning。** 录制或导入 WAV、MP3、AIFF、M4A，应用可在设备上转写片段。',
          '**命令行与 MCP。** 脚本和 Claude Code 等代理可在 Mac 上生成语音。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '声音授权、水印与数据',
        content: [
          '**使用条款只允许克隆你自己的声音，或经本人明确许可的声音。** 条款禁止未经授权冒充真实个人或组织，禁止欺骗或骚扰性音频，并要求在法律或平台规定时说明为 AI 音频，提到欧盟《人工智能法》第 50 条第 4 款；也禁止去除水印以便把合成语音冒充真人。',
          '据 2026年11月29日更新的隐私政策，应用没有账号、分析或广告，Vocello 不会把脚本、录音或音频发出设备。联网仅用于从 Hugging Face 下载模型、经你允许后在 GitHub 检查 Mac 版更新，以及 App Store 购买。政策称水印不含个人标识。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说明，PromptQuorum 未检查网络流量或水印。开发者称重新编码或高度压缩可能影响检测。本页不构成法律意见。',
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
            '主要区别': '同时支持 Windows 和 Linux，提供多种语音引擎和听写',
          },
          {
            '应用': '[MLX-Audio](/zh/power-local-llm/mlx-audio-review)',
            '平台': 'Mac',
            '价格/许可证': '免费 / MIT',
            '主要区别': '面向开发者的库和服务器，而非成品工作室',
          },
        ],
        note: '需要 Windows 或 Linux 选 Voicebox，想自己搭建流程选 MLX-Audio。均未与 Vocello 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '支持哪些语言？',
            a: '中文、英语、日语、韩语、德语、法语、俄语、葡萄牙语、西班牙语和意大利语。',
          },
          {
            q: '会上传数据吗？',
            a: '开发者称脚本和音频不离开设备。若通过 MCP 连接 AI 代理，代理能看到你允许读取的内容，并适用其自身隐私条款。',
          },
          {
            q: 'QwenVoice 用户的声音还在吗？',
            a: '项目称历史记录、保存的声音和设置会保留，旧模型被每种模式一个的新模型替换。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Vocello 是一款免费、定位清晰的 Mac 语音工作室，授权规则明确，限制说明也很坦率。适合拥有较新 Apple Silicon Mac 或 iPhone 15 Pro、想本地配音或克隆自己声音并接受带水印文件的人。Windows、Linux 和 macOS 15 无法使用；长篇韩语请先测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Vocello website](https://vocello.vercel.app/) — 功能、iPhone 版与试听样本，查阅于 2026年12月25日',
          '[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README、版本与提交记录',
          '[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — 签名与已知限制',
          '[Privacy policy](https://vocello.vercel.app/privacy/) — 数据流向与水印，2026年11月29日更新',
          '[Terms of use](https://vocello.vercel.app/terms/) — 授权与披露规定',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Voicebox 评测](/zh/power-local-llm/voicebox-review) — 支持克隆的跨平台本地语音工作室。',
          '[MLX-Audio 评测](/zh/power-local-llm/mlx-audio-review) — 面向开发者的 Apple Silicon 语音模型。',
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
    title: 'مراجعة Vocello: كل ملف محفوظ يحمل علامة مائية',
    seoTitle: 'مراجعة Vocello: كل ملف صوتي محفوظ يحمل علامة مائية',
    intro: 'Vocello استوديو صوت لأجهزة Mac بمعالجات Apple Silicon وهواتف iPhone يحوّل النص إلى كلام على الجهاز بنموذج Qwen3-TTS، وكان اسمه QwenVoice قبل الإصدار 2.2.0. تستند هذه المراجعة إلى الموقع الرسمي والمستودع وملاحظات الإصدار التي قرأناها في 25 ديسمبر 2026، ولم يثبّت PromptQuorum التطبيق ولم يختبره. صدر الإصدار 3.2.1 في 9 ديسمبر 2026، وأحدث تغيير في الشيفرة مؤرخ في 24 ديسمبر 2026.',
    metaDescription: 'مراجعة Vocello: تحويل النص إلى كلام واستنساخ الصوت محليًا على Mac وiPhone. الملفات المحفوظة تحمل علامة مائية ويلزم macOS 26.',
    twitterDescription: 'يقرأ Vocello نصوصك على Mac وiPhone. ما يتطلبه، وما يحمله كل ملف محفوظ، وحدوده المذكورة في ملاحظات الإصدار.',
    audience: 'مستخدمو Mac وiPhone الذين يريدون قراءة محلية أو نسخة من صوتهم ويريدون معرفة المتطلبات والحدود قبل التثبيت.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Vocello',
    targetKeywords: [
      'مراجعة vocello',
      'vocello qwen3 tts',
      'qwenvoice mac',
      'تحويل النص إلى كلام محليًا mac',
      'استنساخ الصوت على iphone دون اتصال',
      'علامة مائية vocello',
      'متطلبات vocello',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**Vocello استوديو صوت مجاني بترخيص MIT لأجهزة Mac بمعالجات Apple Silicon، يولّد الكلام على الجهاز، وله إصدار iPhone في App Store.** **وفقًا للمطوّر، كل ملف WAV يحفظه يحمل علامة مائية غير مسموعة تعرّفه بأنه من إنتاج الذكاء الاصطناعي.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Vocello مجاني؟',
        answer: 'تطبيق Mac وسطر الأوامر مجانيان. تطبيق iPhone يُنزَّل مجانًا، لكن تصدير صوت Voice Design وVoice Cloning يتطلب عملية شراء اختيارية لمرة واحدة، أما الأصوات المدمجة فتصديرها مجاني.',
        bullets: [
          'إصدار Mac يتطلب macOS 26 أو أحدث ومعالج Apple Silicon.',
          'إصدار iPhone يتطلب iPhone 15 Pro أو أحدث مع iOS 26.',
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
        label: 'قبل تثبيت Vocello',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Vocello؟',
        anchor: 'what-is-vocello',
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
        label: 'الموافقة والعلامة المائية والبيانات',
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
            text: 'يحوّل Vocello النصوص إلى كلام على Mac أو iPhone بصوت مدمج أو موصوف أو مستنسخ.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتنزّل نموذج صوت مرة واحدة وتكتب النص وتحفظ الملف دون حساب.',
          },
        ],
        items: [
          'الصيانة: الإصدار 3.2.1 مؤرخ في 9 ديسمبر 2026، فلا حاجة إلى تحذير المشاريع المتوقفة.',
          'الترخيص: MIT للشيفرة الخاصة، ونموذج Qwen3-TTS بترخيص Apache 2.0.',
          'اللغات: عشر، منها الإنجليزية واليابانية والصينية والكورية.',
          'الإصدار التالي: بحسب README، الإصدار 4.0.0 معلّق دون موعد.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum التطبيق ولم يشغّله ولم يقيّم أصواته. ما يُذكر عن الجودة والسرعة منقول عن المشروع.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Vocello',
        content: '**تحقق من إصدار macOS ومن الحدود المعروفة أولًا.**',
        items: [
          'لا يعمل على الأنظمة القديمة: يُوجَّه مستخدمو macOS 15 إلى الإصدار القديم QwenVoice 1.2.3.',
          'تُنزَّل النماذج منفصلة من Hugging Face، بنحو 2.2 GB لكل وضع.',
          'قيد معروف في ملاحظات الإصدار: ما زالت نحو نصف النصوص الكورية الطويلة تتوقف في الفحوص الآلية، ويتابع Resume بمحاولة جديدة.',
          'يذكر المطوّر أن جودة المقاطع في 3.2.1 فُحصت آليًا لا بالاستماع البشري.',
          'ما تضيفه هذه الصفحة: العلامة المائية والشراء وقيود المنصات في مكان واحد.',
        ],
        note: 'قرأنا المصادر في 25 ديسمبر 2026، ولم يُعد PromptQuorum إنتاج أي من هذه القيود.',
      },
      overview: {
        id: 'what-is-vocello',
        title: 'ما هو Vocello؟',
        content: [
          '**Vocello تطبيق لتحويل النص إلى كلام بثلاث طرق للحصول على صوت.** تختار أحد تسعة متحدثين مدمجين، أو تصف صوتًا جديدًا بالكلمات، أو تستنسخ صوتًا من تسجيل قصير أو ملف صوتي.',
          'تُقسَّم النصوص الطويلة إلى مقاطع تُشغَّل بينما يُولَّد الباقي ثم تُدمج في ملف واحد. ويأتي سطر الأوامر وخادم MCP لوكلاء الذكاء الاصطناعي في حزمة تثبيت منفصلة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تنزيلات Mac على GitHub Releases، وتطبيق iPhone في App Store.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'تطبيق Mac',
            'التفاصيل': '[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)',
          },
          {
            'الخيار': 'سطر الأوامر',
            'التفاصيل': '[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)',
          },
          {
            'الخيار': 'iPhone',
            'التفاصيل': '[App Store](https://apps.apple.com/app/vocello/id6794692745)، مجاني مع شراء اختياري لمرة واحدة للتصدير',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[vocello.vercel.app](https://vocello.vercel.app/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'التفاصيل': '[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)',
          },
        ],
        note: 'الإصدار المراجَع: 3.2.1. تذكر ملاحظات الإصدار أن ملفي DMG وحزمة سطر الأوامر موقّعة بمعرّف Developer ID وموثّقة. لم نسجّل سعر الشراء على iPhone.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**لا يعمل Vocello إلا على عتاد وأنظمة Apple الحديثة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'Apple Silicon وmacOS 26.0 أو أحدث و8 GB ذاكرة (16 GB فأكثر للمشاريع الطويلة)',
          },
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iPhone 15 Pro أو أحدث، أو iPad مؤهل بذاكرة 8 GB فأكثر، مع iOS 26.0',
          },
          {
            'البند': 'ملفات النموذج',
            'ما تقوله المصادر': 'نحو 2.2 GB لكل وضع، تُنزَّل مرة واحدة',
          },
          {
            'البند': 'Windows وLinux وAndroid',
            'ما تقوله المصادر': 'غير متاحة',
          },
        ],
        note: 'ينبّه المشروع إلى أن الكلام المولّد قد يُسقط كلمة أو يخطئ الأسلوب المطلوب، فاستمع إليه قبل استخدامه.',
      },
      features: {
        id: 'key-features',
        title: 'ما يصفه المشروع',
        content: [
          '**لم يختبر PromptQuorum أيًا من هذه الميزات.**',
        ],
        items: [
          '**Built-in Voice.** تسعة أصوات بعشر لغات مع أساليب مثل الهدوء أو الهمس.',
          '**Voice Design.** جملة وصف واحدة تصنع صوتًا جديدًا يمكن حفظه.',
          '**Voice Cloning.** سجّل أو استورد WAV أو MP3 أو AIFF أو M4A، ويستطيع التطبيق تفريغ المقطع على الجهاز.',
          '**سطر الأوامر وMCP.** يمكن للبرامج ووكلاء مثل Claude Code توليد الصوت على Mac.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الموافقة والعلامة المائية والبيانات',
        content: [
          '**تسمح شروط الاستخدام باستنساخ صوتك أنت أو صوت من منحك إذنًا صريحًا فقط.** وتحظر انتحال أشخاص أو مؤسسات حقيقية دون تصريح والصوت المضلل أو المسيء، وتطلب الإفصاح عن صوت الذكاء الاصطناعي حيث يقتضي القانون أو قواعد المنصة، وتذكر المادة 50(4) من قانون الذكاء الاصطناعي الأوروبي. كما تحظر إزالة العلامة المائية لتقديم الصوت الاصطناعي على أنه بشري.',
          'بحسب سياسة الخصوصية (المحدّثة في 29 نوفمبر 2026) لا حساب ولا تحليلات ولا إعلانات، ولا يرسل Vocello النصوص أو التسجيلات أو الصوت خارج الجهاز. تُستخدم الشبكة لتنزيل النماذج من Hugging Face، ولفحص تحديثات Mac على GitHub بإذنك، ولمشتريات App Store. وتقول السياسة إن العلامة المائية لا تحمل معرّفًا شخصيًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر، ولم يفحص PromptQuorum حركة الشبكة ولا العلامة المائية. ويقول المطوّر إن إعادة الترميز أو الضغط الشديد قد يضعف كشفها. هذه الصفحة ليست مشورة قانونية.',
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
            'الفرق الأساسي': 'يعمل أيضًا على Windows وLinux بعدة محركات صوت وإملاء',
          },
          {
            'التطبيق': '[MLX-Audio](/ar/power-local-llm/mlx-audio-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'مكتبة وخادم للمطوّرين لا استوديو جاهز',
          },
        ],
        note: 'اختر Voicebox إن احتجت Windows أو Linux، وMLX-Audio إن أردت بناء مسارك الخاص. لم يُختبر أي منهما مقابل Vocello.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما اللغات التي يتحدثها؟',
            a: 'الصينية والإنجليزية واليابانية والكورية والألمانية والفرنسية والروسية والبرتغالية والإسبانية والإيطالية.',
          },
          {
            q: 'هل يُرفع شيء؟',
            a: 'يقول المطوّر إن النص والصوت لا يغادران الجهاز. وإذا وصلت وكيل ذكاء اصطناعي عبر MCP فإنه يرى ما تسمح له بقراءته وتسري عليه شروط خصوصيته.',
          },
          {
            q: 'هل يحتفظ مستخدمو QwenVoice بأصواتهم؟',
            a: 'يذكر المشروع أن السجل والأصوات المحفوظة والإعدادات تنتقل، وتُستبدل النماذج القديمة بنموذج واحد لكل وضع.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Vocello استوديو صوت مجاني ومحدد الغرض لأجهزة Mac، بقواعد موافقة واضحة وصراحة لافتة في ذكر القيود. يناسب من لديه Mac حديث بمعالج Apple Silicon أو iPhone 15 Pro ويريد سردًا محليًا أو استنساخ صوته ويقبل ملفات موسومة. لا يناسب Windows أو Linux أو macOS 15، واختبر النصوص الكورية الطويلة مسبقًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Vocello website](https://vocello.vercel.app/) — الميزات وتطبيق iPhone والعينات، قُرئ في 25 ديسمبر 2026',
          '[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README والإصدارات والتغييرات',
          '[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — التوقيع والقيود المعروفة',
          '[Privacy policy](https://vocello.vercel.app/privacy/) — تدفقات البيانات والعلامة المائية، محدّثة في 29 نوفمبر 2026',
          '[Terms of use](https://vocello.vercel.app/terms/) — الموافقة والإفصاح',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Voicebox](/ar/power-local-llm/voicebox-review) — استوديو صوت محلي متعدد المنصات مع الاستنساخ.',
          '[مراجعة MLX-Audio](/ar/power-local-llm/mlx-audio-review) — نماذج صوت على Apple Silicon للمطوّرين.',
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
    title: 'Vocello 리뷰: 저장한 모든 파일에 워터마크가 들어갑니다',
    seoTitle: 'Vocello 리뷰: 저장한 음성 파일에는 워터마크',
    intro: 'Vocello는 Apple Silicon Mac과 iPhone용 음성 스튜디오로, Qwen3-TTS 모델을 사용해 기기에서 원고를 음성으로 바꿉니다. 2.2.0 이전 이름은 QwenVoice였습니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트, 저장소, 릴리스 노트를 바탕으로 하며, PromptQuorum은 Vocello를 설치하거나 테스트하지 않았습니다. 3.2.1 버전은 2026년 12월 9일에 출시되었고 가장 최근 코드 변경은 2026년 12월 24일입니다.',
    metaDescription: 'Vocello 리뷰: Apple Silicon Mac과 iPhone에서 로컬로 낭독하고 목소리를 복제하는 앱입니다. 저장 음성에는 워터마크가 들어가며 macOS 26이 필요합니다.',
    twitterDescription: 'Vocello는 Mac과 iPhone에서 원고를 읽어 줍니다. 요구 사항, 저장 파일의 워터마크, 릴리스 노트의 제한을 정리했습니다.',
    audience: '로컬 낭독이나 내 목소리 복제를 원하는 Mac·iPhone 사용자로, 설치 전에 요구 사항과 제한을 알고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vocello 리뷰',
    targetKeywords: [
      'vocello 리뷰',
      'vocello qwen3 tts',
      'qwenvoice mac',
      '맥 로컬 TTS',
      '아이폰 오프라인 음성 복제',
      'vocello 워터마크',
      'vocello 요구 사양',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**Vocello는 Apple Silicon Mac용 무료 MIT 라이선스 음성 스튜디오로 기기에서 음성을 만들며, iPhone 버전은 App Store에 있습니다.** **제작자에 따르면 저장하는 모든 WAV에는 AI 생성임을 알리는 들리지 않는 워터마크가 들어갑니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Vocello는 무료입니까?',
        answer: 'Mac 앱과 명령줄은 무료입니다. iPhone 앱도 무료로 받지만 Voice Design과 Voice Cloning 음성을 내보내려면 선택형 1회 구매가 필요하고, 기본 음성 내보내기는 무료입니다.',
        bullets: [
          'Mac 버전은 macOS 26 이상과 Apple Silicon이 필요합니다.',
          'iPhone 버전은 iPhone 15 Pro 이상과 iOS 26이 필요합니다.',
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
        label: 'Vocello 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Vocello란?',
        anchor: 'what-is-vocello',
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
        label: '음성 동의, 워터마크, 데이터',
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
            text: 'Vocello는 기본 음성, 설명으로 만든 음성, 복제한 음성으로 Mac이나 iPhone에서 원고를 읽습니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 음성 모델을 한 번 받은 뒤 원고를 입력해 저장하면 되며 계정은 필요 없습니다.',
          },
        ],
        items: [
          '유지 관리: 3.2.1 버전은 2026년 12월 9일 출시로, 방치 경고는 해당되지 않습니다.',
          '라이선스: 자체 코드는 MIT, Qwen3-TTS 모델은 Apache 2.0입니다.',
          '언어: 한국어, 영어, 일본어, 중국어를 포함한 10개.',
          '다음 버전: README에 따르면 4.0.0은 보류 중이며 출시일이 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Vocello를 설치하거나 실행하지 않았고 음성을 평가하지 않았습니다. 품질과 속도 설명은 프로젝트의 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vocello 설치 전 확인 사항',
        content: '**먼저 macOS 버전과 알려진 제한을 확인하세요.**',
        items: [
          '구형 시스템 미지원: macOS 15 사용자는 이전 버전 QwenVoice 1.2.3으로 안내됩니다.',
          '모델은 Hugging Face에서 따로 받으며 모드당 약 2.2GB입니다.',
          '릴리스 노트의 알려진 제한: 자동 검사에서 긴 한국어 프로젝트의 약 절반이 아직 중간에 멈춥니다. Resume을 누르면 새 테이크로 이어집니다.',
          '개발자는 3.2.1의 결과물 품질을 자동 검사로 확인했으며 사람이 듣고 확인하지는 않았다고 밝힙니다.',
          '이 페이지가 더하는 것: 워터마크, 결제, 플랫폼 제한을 한곳에 모았습니다.',
        ],
        note: '출처는 2026년 12월 25일에 확인했습니다. PromptQuorum은 이 제한들을 재현하지 않았습니다.',
      },
      overview: {
        id: 'what-is-vocello',
        title: 'Vocello란?',
        content: [
          '**Vocello는 목소리를 얻는 방법이 세 가지인 TTS 앱입니다.** 기본 화자 9명 중에서 고르거나, 새 목소리를 말로 설명하거나, 짧은 녹음이나 음성 파일로 목소리를 복제합니다.',
          '긴 원고는 구간으로 나눠 나머지를 만드는 동안 먼저 재생하고, 마지막에 한 파일로 합칩니다. 명령줄과 AI 에이전트용 MCP 서버는 별도 설치 패키지입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Mac용은 GitHub Releases, iPhone 앱은 App Store에서 받습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'Mac 앱',
            '내용': '[Vocello-macos26.dmg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26.dmg)',
          },
          {
            '항목': '명령줄',
            '내용': '[Vocello-macos26-cli.pkg](https://github.com/PowerBeef/Vocello/releases/download/v3.2.1/Vocello-macos26-cli.pkg)',
          },
          {
            '항목': 'iPhone',
            '내용': '[App Store](https://apps.apple.com/app/vocello/id6794692745), 무료이며 내보내기용 선택형 1회 구매',
          },
          {
            '항목': '공식 사이트',
            '내용': '[vocello.vercel.app](https://vocello.vercel.app/)',
          },
          {
            '항목': '개인정보처리방침',
            '내용': '[vocello.vercel.app/privacy](https://vocello.vercel.app/privacy/)',
          },
          {
            '항목': '소스 코드',
            '내용': '[github.com/PowerBeef/Vocello](https://github.com/PowerBeef/Vocello)',
          },
        ],
        note: '검토 버전: 3.2.1. 릴리스 노트에 따르면 두 DMG와 명령줄 패키지는 Developer ID 서명과 공증을 받았습니다. iPhone 구매 가격은 기록하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: [
          '**Vocello는 최신 Apple 하드웨어와 OS에서만 작동합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처의 설명': 'Apple Silicon, macOS 26.0 이상, 메모리 8GB (긴 프로젝트는 16GB 이상)',
          },
          {
            '항목': 'iPhone·iPad',
            '출처의 설명': 'iPhone 15 Pro 이상 또는 8GB 이상의 지원 iPad, iOS 26.0 이상',
          },
          {
            '항목': '모델 파일',
            '출처의 설명': '모드당 약 2.2GB, 한 번만 다운로드',
          },
          {
            '항목': 'Windows·Linux·Android',
            '출처의 설명': '제공하지 않음',
          },
        ],
        note: '프로젝트는 생성 음성이 단어를 빠뜨리거나 원하는 말투를 놓칠 수 있으니 사용 전에 들어 보라고 안내합니다. 한국어로 긴 원고를 쓸 때는 짧게 나눠 확인하세요.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 설명하는 기능',
        content: [
          '**아래 기능은 PromptQuorum이 테스트하지 않았습니다.**',
        ],
        items: [
          '**Built-in Voice.** 10개 언어의 화자 9명을 차분하게, 속삭임 같은 말투로 씁니다.',
          '**Voice Design.** 한 문장 설명으로 새 목소리를 만들어 저장합니다.',
          '**Voice Cloning.** WAV, MP3, AIFF, M4A를 녹음하거나 가져오며, 기기에서 전사할 수 있습니다.',
          '**명령줄과 MCP.** 스크립트와 Claude Code 같은 에이전트가 Mac에서 음성을 만듭니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '음성 동의, 워터마크, 데이터',
        content: [
          '**이용약관은 내 목소리 또는 당사자의 명시적 허락이 있는 목소리의 복제만 허용합니다.** 허가 없이 실존 인물이나 조직을 사칭하는 것, 속이거나 괴롭히는 음성을 금지하며, 법이나 플랫폼 규정이 요구하면 AI 음성임을 밝히도록 하고 EU AI법 제50조 4항을 언급합니다. 합성 음성을 사람 목소리로 속이려고 워터마크를 없애는 것도 금지됩니다.',
          '개인정보처리방침(2026년 11월 29일 갱신)에 따르면 계정, 분석, 광고가 없으며 Vocello는 원고, 녹음, 음성을 기기 밖으로 보내지 않습니다. 통신은 Hugging Face 모델 다운로드, 허용 시 GitHub의 Mac 업데이트 확인, App Store 구매에만 쓰입니다. 워터마크에는 개인 식별자가 없다고 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자의 설명이며 PromptQuorum은 네트워크 트래픽이나 워터마크를 확인하지 않았습니다. 재인코딩이나 강한 압축은 탐지를 약화시킬 수 있다고 합니다. 이 페이지는 법률 자문이 아닙니다.',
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
            '주요 차이': 'Windows와 Linux에서도 작동하며 여러 음성 엔진과 받아쓰기를 지원',
          },
          {
            '앱': '[MLX-Audio](/ko/power-local-llm/mlx-audio-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '완성된 스튜디오가 아닌 개발자용 라이브러리와 서버',
          },
        ],
        note: 'Windows나 Linux가 필요하면 Voicebox, 직접 파이프라인을 만들려면 MLX-Audio가 맞습니다. Vocello와 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '어떤 언어를 지원합니까?',
            a: '중국어, 영어, 일본어, 한국어, 독일어, 프랑스어, 러시아어, 포르투갈어, 스페인어, 이탈리아어입니다.',
          },
          {
            q: '업로드되는 것이 있습니까?',
            a: '개발자에 따르면 원고와 음성은 기기를 벗어나지 않습니다. MCP로 AI 에이전트를 연결하면 허용한 내용을 에이전트가 읽을 수 있고 해당 서비스의 약관이 적용됩니다.',
          },
          {
            q: 'QwenVoice에서 만든 목소리는 유지됩니까?',
            a: '프로젝트는 기록, 저장한 목소리, 설정이 이어지고 예전 모델은 모드별 새 모델로 바뀐다고 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Vocello는 무료이며 목적이 분명한 Mac용 음성 스튜디오로, 동의 규칙이 명확하고 제한 사항을 솔직하게 공개합니다. 최신 Apple Silicon Mac이나 iPhone 15 Pro가 있고 로컬 내레이션이나 내 목소리 복제를 원하며 워터마크 파일을 받아들일 수 있는 분에게 맞습니다. Windows, Linux, macOS 15에서는 쓸 수 없고, 긴 한국어 원고는 미리 시험해 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Vocello website](https://vocello.vercel.app/) — 기능, iPhone 앱, 샘플, 2026년 12월 25일 확인',
          '[Vocello on GitHub](https://github.com/PowerBeef/Vocello) — README, 릴리스, 커밋',
          '[Release notes 3.2.1](https://github.com/PowerBeef/Vocello/blob/main/docs/releases/v3.2.1.md) — 서명과 알려진 제한',
          '[Privacy policy](https://vocello.vercel.app/privacy/) — 데이터 흐름과 워터마크, 2026년 11월 29일 갱신',
          '[Terms of use](https://vocello.vercel.app/terms/) — 동의와 고지 규정',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Voicebox 리뷰](/ko/power-local-llm/voicebox-review) — 복제를 지원하는 멀티플랫폼 로컬 음성 스튜디오.',
          '[MLX-Audio 리뷰](/ko/power-local-llm/mlx-audio-review) — 개발자를 위한 Apple Silicon 음성 모델.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
