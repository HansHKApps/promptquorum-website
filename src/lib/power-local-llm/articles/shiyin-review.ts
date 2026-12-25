// Shiyin Review: free open-source Mac meeting-notes app that transcribes on your computer (juinwei7/Shiyin)
// Slug: shiyin-review
// Companion to: anarlog-review, meeting-transcriber-review, macwhisper-review, local-llm-voice-audio-compared
// Sources (all read 2026-12-25, no hands-on testing): shiyin.weibuilds.com (en home, pricing, privacy policy last updated 2026-12-23, changelog 6.4.2),
// github.com/juinwei7/Shiyin (README raw, AGPL-3.0, Releases v6.4.2 published 2026-12-25). See docs/name-search-facts/shiyin.md.
// The only prices on the site are NT$ and App Store prices for optional Shiyin Cloud plans; none is stated in the review, so no currency localisation. No founder badge.

import { authorRef } from '@/lib/author'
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
    originalSource: 'https://shiyin.weibuilds.com/en/',
    nugget: {
      angle: 'maker-reported 36% word errors on English meetings',
      fact: 'The README lists about 36% word errors for the default model on a public four-person English meeting excerpt and about 29% character errors on a remote-recorded six-person Chinese meeting, while the English home page calls the transcription accurate on Mandarin mixed with English and gives no error rates.',
      sourceUrl: 'https://github.com/juinwei7/Shiyin',
      readDate: '2026-12-25',
    },
    title: 'Shiyin: Maker Reports 36% Word Errors in an English Test',
    seoTitle: 'Shiyin: Maker Reports 36% Word Errors in an English Test',
    intro: 'Shiyin (拾音) is a free, open-source meeting-notes app for Macs with Apple Silicon, made by an individual developer and described on its [official site](https://shiyin.weibuilds.com/en/). Per the maker, it records meetings without a bot, transcribes them on your computer and writes notes with a summarizer you choose. Its [README](https://github.com/juinwei7/Shiyin) lists the app\'s own accuracy tests, including about 36% word errors on a public English meeting excerpt. This review is based on the site, its privacy policy and the repository, read on 25 December 2026; PromptQuorum has not installed or tested Shiyin.',
    metaDescription: 'Shiyin is a free open-source Mac meeting-notes app with on-device transcription. Its README reports 36% word errors in an English test; needs macOS 26.',
    twitterDescription: 'Shiyin transcribes meetings on your Mac and is free and open source. Its README lists 36% word errors on an English meeting test. Needs macOS 26.',
    audience: 'Mac owners who want local meeting transcription and need to know the requirements, what leaves the computer and how accurate the maker says it is.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Shiyin review',
    targetKeywords: [
      'shiyin',
      'shiyin review',
      '拾音 shiyin',
      'shiyin meeting notes mac',
      'local meeting transcription mac',
      'shiyin ollama',
      'shiyin accuracy',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Shiyin is a free, open-source meeting-notes app for Apple Silicon Macs that records, transcribes and tells speakers apart on the computer itself; Windows and iPhone versions exist.** **Its README reports about 36% word errors on a public English meeting excerpt, so test it on your own recordings first.**',
    quickAnswerTop: {
      en: {
        question: 'Does Shiyin transcribe meetings locally?',
        answer: 'On Mac and Windows, yes, per its privacy policy: recording, transcription and speaker identification run on your computer and need no internet. The notes step sends transcript text to the summarizer you pick, unless you point it at a local model such as Ollama or LM Studio.',
        bullets: [
          'Needs macOS 26 and an M1 or newer chip with 8 GB of RAM or more.',
          'The app is free under AGPL-3.0; optional Shiyin Cloud plans exist.',
          'The iPhone app transcribes on a server, not on the phone.',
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
        label: 'Before You Install Shiyin',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Shiyin?',
        anchor: 'what-is-shiyin',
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
            text: 'Shiyin is a free, open-source Mac app that records meetings, transcribes them on your computer and drafts notes with decisions and action items.',
          },
          {
            type: 'plain-terms',
            text: 'You press record, the app captures your microphone and the other side of the call, and when you stop it writes a transcript and notes you can click to hear the original audio.',
          },
        ],
        items: [
          'Maintenance: version 6.4.2 was [released](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2) on 25 December 2026, so no stale-project warning applies.',
          'Engine: whisper.cpp with the Breeze ASR 25 model by default; Qwen3-ASR, Whisper large-v3-turbo and the built-in macOS recognizer are options, per the README.',
          'Licence: AGPL-3.0; versions up to 5.5.0 were released under MIT.',
          'Maker: an individual developer; no company name or country is stated.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Everything here comes from the Shiyin site, its privacy policy and its repository. PromptQuorum has not run Shiyin, so accuracy, speed and ease of use are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Shiyin',
        content: [
          '**Check the maker\'s own accuracy figures and the macOS 26 requirement before you rely on it for important meetings.**',
        ],
        items: [
          'What the home page does not lead with: the [README](https://github.com/juinwei7/Shiyin) reports about 36% word errors for the default model on a public four-person English meeting excerpt and about 29% character errors on a remote-recorded six-person Chinese meeting; the maker adds that laptop or headset recordings should do much better.',
          'Limit: the Mac app needs macOS 26 and Apple Silicon, and the live transcript shown while recording uses the system recognizer, which ignores your glossary.',
          'Be careful: notes are written by the summarizer you choose, and Claude, ChatGPT, Gemini or an OpenAI-compatible address receive the transcript text; the Mac and Windows apps also send anonymous daily usage statistics that can be switched off ([privacy policy](https://shiyin.weibuilds.com/en/privacy/)).',
          'Alternatives: [Anarlog](/power-local-llm/anarlog-review), [Meeting Transcriber](/power-local-llm/meeting-transcriber-review) or [MacWhisper](/power-local-llm/macwhisper-review), compared below.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Shiyin.',
      },
      overview: {
        id: 'what-is-shiyin',
        title: 'What Is Shiyin?',
        content: [
          '**Shiyin is a meeting-notes app for macOS that records online or in-person meetings, shows a live transcript, then transcribes again on your Mac, labels the speakers and drafts notes.** The notes hold a summary, decisions, action items and open questions, each linked to a point in the recording. Per the [home page](https://shiyin.weibuilds.com/en/), no bot joins the call, so Zoom, Meet and Teams work by capturing your microphone and computer audio.',
          'The site calls it a personal open-source project. The interface is available in Traditional Chinese, Simplified Chinese and English, and meetings can be in Chinese, English, Japanese, Cantonese or Korean, with Korean marked experimental in the [README](https://github.com/juinwei7/Shiyin). A Windows 11 version and an iPhone app are also offered; the iPhone app works differently, as described under data flow.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Shiyin is a free download for Mac and Windows from its site; the iPhone app comes from the App Store.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac',
            'How to get it': '[Download Shiyin for Mac](https://shiyin.weibuilds.com/en/), DMG, macOS 26 or later, Apple Silicon',
          },
          {
            Option: 'Windows',
            'How to get it': '[Download for Windows](https://shiyin.weibuilds.com/en/), Windows 11, x64 or ARM',
          },
          {
            Option: 'iPhone',
            'How to get it': '[App Store](https://apps.apple.com/app/id6841512998), iOS 26 or later, processing on a server',
          },
          {
            Option: 'Website',
            'How to get it': '[shiyin.weibuilds.com](https://shiyin.weibuilds.com/en/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Shiyin privacy policy](https://shiyin.weibuilds.com/en/privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[juinwei7/Shiyin](https://github.com/juinwei7/Shiyin), AGPL-3.0',
          },
          {
            Option: 'Android',
            'How to get it': 'No Android version is listed',
          },
        ],
        note: 'Per the site, the Mac app is notarized by Apple, so macOS asks once whether to open it. The changelog lists the latest release as [6.4.2](https://shiyin.weibuilds.com/en/changelog/), dated 25 December 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The Mac app needs a recent macOS and an Apple Silicon chip; the models download on first use.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'System',
            'What the sources say': 'macOS 26 or later, Apple Silicon (M1 or newer); no Intel Macs',
          },
          {
            Item: 'Memory',
            'What the sources say': '8 GB or more; the README gives a peak of about 2.9 GB for transcription with speaker identification',
          },
          {
            Item: 'Disk space',
            'What the sources say': 'About 1.7 GB of models, plus about 570 MB for Japanese and Korean and about 2.5 GB for Cantonese',
          },
          {
            Item: 'Notes tool',
            'What the sources say': 'Claude Code, Codex CLI, an API key, an OpenAI-compatible address, or none',
          },
          {
            Item: 'Internet',
            'What the sources say': 'For model downloads and notes; not for recording or transcription',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Windows 11, x64 or ARM',
          },
        ],
        note: 'Recordings take roughly 10 to 30 MB per hour, according to the README.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the site or the README; none has been tested here.**',
        ],
        items: [
          '**Recording.** Captures the microphone, the computer audio or both, so the other side of an online call is recorded, with a live transcript on screen.',
          '**On-computer transcription.** After you stop, the Mac transcribes again, by default with whisper.cpp and the Breeze ASR 25 model.',
          '**Speakers.** Speaker identification runs with FluidAudio, and voice fingerprints stay in the local database.',
          '**Notes.** A summary, decisions, action items and open questions with timestamps that jump to the audio; uncertain names become questions you can answer.',
          '**Local notes option.** Pointing the OpenAI-compatible setting at Ollama or LM Studio on the same Mac keeps note-writing on the machine and needs no key.',
          '**Export and tools.** Markdown, PDF, Word and subtitle files, plus an optional MCP connection that lets tools such as Claude Code read meetings, read-only by default.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**On Mac and Windows, the [privacy policy](https://shiyin.weibuilds.com/en/privacy/) says recordings, transcripts, notes and voice fingerprints are stored on your computer and that the maker cannot access them.** Transcription, speaker identification and the live transcript run locally. When the notes step runs, the text it needs goes straight from your computer to the provider you chose; "Don\'t summarize" sends nothing.',
          'The iPhone app is different: its final transcription and notes are done by a server, either Shiyin Cloud or a company server, and only after you sign in and turn on cloud processing. Shiyin Cloud is optional; the policy says its transcription runs on servers in Taiwan and recordings are deleted afterwards. The Mac and Windows apps send anonymous daily usage statistics with no meeting content, which can be turned off.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements and the README\'s data table, not audit results. PromptQuorum has not inspected the app\'s network traffic. The policy names no company address or country.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac owners on macOS 26 with Apple Silicon** who want transcripts and notes without uploading recordings.',
          '**People who already use Claude, ChatGPT or a local Ollama or LM Studio setup** and want one app to turn recordings into structured notes.',
          '**Chinese, Japanese or English speakers**, since the maker publishes tests for those languages.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy on your audio.** The error rates are the maker\'s own tests on public recordings; PromptQuorum transcribed nothing.',
          '**Local note quality.** Notes written through Ollama or LM Studio were not tested, and quality depends on the model you run.',
          '**Network traffic.** The claim that recording and transcription never go online was not checked by inspecting traffic.',
          '**Maker and location.** The privacy policy calls Shiyin the work of an individual developer and names Taiwan servers for the cloud option, but gives no address, so no country is assigned.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'What it is',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[Anarlog](/power-local-llm/anarlog-review)',
            'What it is': 'Open-source meeting notepad for Mac, Windows and Linux',
            'Choose it when': 'you want a bot-free notepad on more than one system',
          },
          {
            Tool: '[Meeting Transcriber](/power-local-llm/meeting-transcriber-review)',
            'What it is': 'MIT-licensed Mac menu bar transcriber',
            'Choose it when': 'you prefer a small menu bar tool',
          },
          {
            Tool: '[MacWhisper](/power-local-llm/macwhisper-review)',
            'What it is': 'Mac, iPhone and iPad Whisper transcription app',
            'Choose it when': 'you mainly transcribe files, not meetings',
          },
        ],
        note: 'Check current price, licence and platforms on each project\'s own page; none of these was tested against Shiyin.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Shiyin free?',
            a: 'The desktop app is free and open source under AGPL-3.0. Notes use your own Claude, ChatGPT or Gemini plan or key, or a local model; the optional Shiyin Cloud has a free tier and paid plans on its [pricing page](https://shiyin.weibuilds.com/en/pricing/).',
          },
          {
            q: 'Which languages does it handle?',
            a: 'Meetings can be in Chinese, English, Japanese, Cantonese or Korean (Korean is experimental). The app itself appears in Traditional Chinese, Simplified Chinese or English; the README lists Japanese and Korean interfaces as not yet available.',
          },
          {
            q: 'Does it run on an Intel Mac?',
            a: 'No. The site says Shiyin needs Apple Silicon and macOS 26 or later because transcription runs a model on the Mac; on an Intel computer, the Windows version needs Windows 11.',
          },
          {
            q: 'Can it work fully offline?',
            a: 'According to the README, yes: choose "Don\'t summarize" and switch off the usage statistics. A local Ollama or LM Studio address also keeps note-writing on the Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Shiyin is a recent, actively updated, open-source attempt at private meeting notes on a Mac, with clear requirements and unusually frank accuracy figures in its README. Against that, it needs macOS 26, the README lists the maker\'s own error rates for meeting audio, the iPhone app relies on a server, and PromptQuorum tested none of it. It suits Apple Silicon owners who can verify transcripts on their own recordings; anyone who needs documented compliance should wait for independent testing.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Shiyin site](https://shiyin.weibuilds.com/en/), product description, requirements and FAQ, read 25 December 2026.',
          '[Shiyin privacy policy](https://shiyin.weibuilds.com/en/privacy/), last updated 23 December 2026.',
          '[Shiyin repository](https://github.com/juinwei7/Shiyin), README (known limits, data table, licence) and Releases.',
          '[Release v6.4.2](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2), 25 December 2026.',
          '[Shiyin changelog](https://shiyin.weibuilds.com/en/changelog/), versions 6.3.3 to 6.4.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Anarlog Review](/power-local-llm/anarlog-review), an open-source meeting notepad.',
          '[Meeting Transcriber Review](/power-local-llm/meeting-transcriber-review), a Mac menu bar transcriber.',
          '[MacWhisper Review](/power-local-llm/macwhisper-review), Whisper transcription on Mac and iPhone.',
          '[Local AI Software Directory](/directory), more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Shiyin: Maker Reports 36% Word Errors in an English Test',
      description: 'Shiyin is a free open-source Mac meeting-notes app with on-device transcription. Its README reports 36% word errors in an English test; needs macOS 26.',
      url: 'https://www.promptquorum.com/power-local-llm/shiyin-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Mac owners evaluating a local meeting transcription app',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Shiyin',
        },
        {
          '@type': 'Thing',
          name: 'Meeting notes',
        },
        {
          '@type': 'Thing',
          name: 'Local transcription',
        },
        {
          '@type': 'Thing',
          name: 'macOS',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/shiyin-review',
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
          name: 'Shiyin Review',
          item: 'https://www.promptquorum.com/power-local-llm/shiyin-review',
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
    title: 'Shiyin: Hersteller nennt 36 % Wortfehler in englischem Test',
    seoTitle: 'Shiyin: 36 % Wortfehler im Englisch-Test laut Hersteller',
    intro: 'Shiyin (拾音) ist eine kostenlose, quelloffene Meeting-Notizen-App für Macs mit Apple Silicon, entwickelt von einer Einzelperson und auf der [offiziellen Website](https://shiyin.weibuilds.com/en/) beschrieben. Laut Hersteller nimmt sie Meetings ohne Bot auf, transkribiert sie auf Ihrem Rechner und schreibt Notizen mit einem Zusammenfassungs-Werkzeug Ihrer Wahl. Die [README](https://github.com/juinwei7/Shiyin) nennt die eigenen Genauigkeitstests, darunter rund 36 % Wortfehler bei einem öffentlichen englischen Meeting-Ausschnitt. Diese Rezension stützt sich auf die Website, die Datenschutzerklärung und das Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Shiyin weder installiert noch getestet.',
    metaDescription: 'Shiyin ist eine kostenlose, quelloffene Mac-App für Meeting-Notizen mit Transkription auf dem Gerät. Die README nennt 36 % Wortfehler; ab macOS 26.',
    twitterDescription: 'Shiyin transkribiert Meetings auf Ihrem Mac, kostenlos und quelloffen. Die README nennt 36 % Wortfehler im Englisch-Test. Braucht macOS 26.',
    audience: 'Mac-Besitzer, die Meetings lokal transkribieren möchten und wissen wollen, was die App voraussetzt, was den Rechner verlässt und wie genau sie laut Hersteller ist.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Shiyin Rezension',
    targetKeywords: [
      'shiyin',
      'shiyin rezension',
      '拾音 shiyin',
      'shiyin meeting notizen mac',
      'lokale meeting transkription mac',
      'shiyin ollama',
      'shiyin genauigkeit',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Shiyin ist eine kostenlose, quelloffene App für Meeting-Notizen auf Macs mit Apple Silicon, die auf dem Rechner selbst aufnimmt, transkribiert und Sprecher unterscheidet; es gibt Versionen für Windows und iPhone.** **Die README nennt rund 36 % Wortfehler bei einem öffentlichen englischen Meeting-Ausschnitt, testen Sie die App daher zuerst mit eigenen Aufnahmen.**',
    quickAnswerTop: {
      de: {
        question: 'Transkribiert Shiyin Meetings lokal?',
        answer: 'Unter Mac und Windows ja, laut Datenschutzerklärung: Aufnahme, Transkription und Sprechererkennung laufen auf Ihrem Rechner und brauchen kein Internet. Für die Notizen geht Transkripttext an das gewählte Zusammenfassungs-Werkzeug, außer Sie nutzen ein lokales Modell wie Ollama oder LM Studio.',
        bullets: [
          'Braucht macOS 26 und einen M1-Chip oder neuer mit mindestens 8 GB RAM.',
          'Die App ist kostenlos unter AGPL-3.0; optionale Shiyin-Cloud-Tarife existieren.',
          'Die iPhone-App transkribiert auf einem Server, nicht auf dem Telefon.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Bevor Sie Shiyin installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Shiyin?',
        anchor: 'what-is-shiyin',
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
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufige Fragen',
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
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Shiyin ist eine kostenlose, quelloffene Mac-App, die Meetings aufnimmt, auf Ihrem Rechner transkribiert und Notizen mit Beschlüssen und Aufgaben entwirft.',
          },
          {
            type: 'plain-terms',
            text: 'Sie starten die Aufnahme, die App erfasst Mikrofon und Gegenseite des Gesprächs, und nach dem Stopp entstehen Transkript und Notizen, in denen ein Klick das Original-Audio abspielt.',
          },
        ],
        items: [
          'Pflege: Version 6.4.2 wurde am 25. Dezember 2026 [veröffentlicht](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2); eine Warnung vor einem veralteten Projekt entfällt.',
          'Engine: laut README standardmäßig whisper.cpp mit dem Modell Breeze ASR 25; Qwen3-ASR, Whisper large-v3-turbo und die macOS-Erkennung sind Alternativen.',
          'Lizenz: AGPL-3.0; Versionen bis 5.5.0 erschienen unter MIT.',
          'Hersteller: eine Einzelperson; Firmenname und Land werden nicht genannt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Alles hier stammt von der Shiyin-Website, ihrer Datenschutzerklärung und ihrem Repository. PromptQuorum hat Shiyin nicht ausgeführt; Genauigkeit, Tempo und Bedienung sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Shiyin installieren',
        content: [
          '**Prüfen Sie die Genauigkeitsangaben des Herstellers und die Anforderung macOS 26, bevor Sie sich bei wichtigen Meetings darauf verlassen.**',
        ],
        items: [
          'Was die Startseite nicht in den Vordergrund stellt: Die [README](https://github.com/juinwei7/Shiyin) nennt für das Standardmodell rund 36 % Wortfehler bei einem öffentlichen englischen Meeting-Ausschnitt mit vier Personen und rund 29 % Zeichenfehler bei einem aus der Ferne aufgenommenen chinesischen Meeting mit sechs Personen; Aufnahmen per Laptop oder Headset sollen laut Hersteller deutlich besser werden.',
          'Einschränkung: Die Mac-App braucht macOS 26 und Apple Silicon, und das Live-Transkript während der Aufnahme nutzt die Systemerkennung, die Ihr Glossar ignoriert.',
          'Vorsicht: Die Notizen schreibt das von Ihnen gewählte Werkzeug; Claude, ChatGPT, Gemini oder eine OpenAI-kompatible Adresse erhalten den Transkripttext. Die Mac- und Windows-App senden zudem anonyme tägliche Nutzungsstatistiken, die sich abschalten lassen ([Datenschutzerklärung](https://shiyin.weibuilds.com/en/privacy/)).',
          'Alternativen: [Anarlog](/de/power-local-llm/anarlog-review), [Meeting Transcriber](/de/power-local-llm/meeting-transcriber-review) oder [MacWhisper](/de/power-local-llm/macwhisper-review), unten verglichen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Shiyin weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-shiyin',
        title: 'Was ist Shiyin?',
        content: [
          '**Shiyin ist eine Meeting-Notizen-App für macOS, die Online- und Präsenz-Meetings aufnimmt, ein Live-Transkript zeigt, danach auf Ihrem Mac erneut transkribiert, Sprecher kennzeichnet und Notizen entwirft.** Die Notizen enthalten Zusammenfassung, Beschlüsse, Aufgaben und offene Fragen, jeweils mit Sprung zur Stelle in der Aufnahme. Laut [Startseite](https://shiyin.weibuilds.com/en/) tritt kein Bot dem Gespräch bei; Zoom, Meet und Teams funktionieren, indem Mikrofon und Computer-Audio aufgenommen werden.',
          'Die Website nennt es ein persönliches Open-Source-Projekt. Die Oberfläche gibt es auf Traditionell- und Vereinfacht-Chinesisch sowie Englisch; Meetings können auf Chinesisch, Englisch, Japanisch, Kantonesisch oder Koreanisch stattfinden, Koreanisch gilt laut [README](https://github.com/juinwei7/Shiyin) als experimentell. Es gibt außerdem eine Windows-11-Version und eine iPhone-App; die iPhone-App arbeitet anders, siehe Datenfluss.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Shiyin ist für Mac und Windows ein kostenloser Download von der Website; die iPhone-App kommt aus dem App Store.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Mac',
            'So bekommen Sie es': '[Shiyin für Mac laden](https://shiyin.weibuilds.com/en/), DMG, macOS 26 oder neuer, Apple Silicon',
          },
          {
            Option: 'Windows',
            'So bekommen Sie es': '[Für Windows laden](https://shiyin.weibuilds.com/en/), Windows 11, x64 oder ARM',
          },
          {
            Option: 'iPhone',
            'So bekommen Sie es': '[App Store](https://apps.apple.com/app/id6841512998), iOS 26 oder neuer, Verarbeitung auf einem Server',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[shiyin.weibuilds.com](https://shiyin.weibuilds.com/en/)',
          },
          {
            Option: 'Datenschutz',
            'So bekommen Sie es': '[Datenschutzerklärung von Shiyin](https://shiyin.weibuilds.com/en/privacy/)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[juinwei7/Shiyin](https://github.com/juinwei7/Shiyin), AGPL-3.0',
          },
          {
            Option: 'Android',
            'So bekommen Sie es': 'Eine Android-Version ist nicht aufgeführt',
          },
        ],
        note: 'Laut Website ist die Mac-App von Apple notarisiert, daher fragt macOS einmal nach, ob sie geöffnet werden soll. Das [Änderungsprotokoll](https://shiyin.weibuilds.com/en/changelog/) nennt als neueste Version 6.4.2 vom 25. Dezember 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Die Mac-App braucht ein aktuelles macOS und einen Apple-Silicon-Chip; die Modelle werden bei der ersten Nutzung geladen.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'System',
            'Laut Quellen': 'macOS 26 oder neuer, Apple Silicon (M1 oder neuer); keine Intel-Macs',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Laut Quellen': 'Mindestens 8 GB; die README nennt einen Spitzenwert von etwa 2,9 GB für Transkription mit Sprechererkennung',
          },
          {
            Punkt: 'Speicherplatz',
            'Laut Quellen': 'Etwa 1,7 GB Modelle, dazu etwa 570 MB für Japanisch und Koreanisch und etwa 2,5 GB für Kantonesisch',
          },
          {
            Punkt: 'Notizen-Werkzeug',
            'Laut Quellen': 'Claude Code, Codex CLI, ein API-Schlüssel, eine OpenAI-kompatible Adresse oder keines',
          },
          {
            Punkt: 'Internet',
            'Laut Quellen': 'Für Modell-Downloads und Notizen; nicht für Aufnahme oder Transkription',
          },
          {
            Punkt: 'Windows',
            'Laut Quellen': 'Windows 11, x64 oder ARM',
          },
        ],
        note: 'Aufnahmen belegen laut README grob 10 bis 30 MB pro Stunde.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt von der Website oder der README; nichts wurde hier getestet.**',
        ],
        items: [
          '**Aufnahme.** Erfasst Mikrofon, Computer-Audio oder beides, sodass auch die Gegenseite eines Online-Gesprächs aufgenommen wird, mit Live-Transkript auf dem Bildschirm.',
          '**Transkription auf dem Rechner.** Nach dem Stopp transkribiert der Mac erneut, standardmäßig mit whisper.cpp und dem Modell Breeze ASR 25.',
          '**Sprecher.** Die Sprechererkennung läuft mit FluidAudio; Stimmabdrücke bleiben in der lokalen Datenbank.',
          '**Notizen.** Zusammenfassung, Beschlüsse, Aufgaben und offene Fragen mit Zeitmarken, die zum Audio springen; unsichere Namen werden zu Fragen, die Sie beantworten können.',
          '**Lokale Notizen.** Zeigt die OpenAI-kompatible Einstellung auf Ollama oder LM Studio auf demselben Mac, bleibt das Schreiben der Notizen auf dem Gerät und braucht keinen Schlüssel.',
          '**Export und Werkzeuge.** Markdown, PDF, Word und Untertiteldateien sowie eine optionale MCP-Verbindung, über die Werkzeuge wie Claude Code Meetings lesen können, standardmäßig nur lesend.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Unter Mac und Windows sagt die [Datenschutzerklärung](https://shiyin.weibuilds.com/en/privacy/), dass Aufnahmen, Transkripte, Notizen und Stimmabdrücke auf Ihrem Rechner liegen und der Hersteller darauf nicht zugreifen kann.** Transkription, Sprechererkennung und Live-Transkript laufen lokal. Beim Schreiben der Notizen geht der nötige Text direkt von Ihrem Rechner zum gewählten Anbieter; „Nicht zusammenfassen“ sendet nichts.',
          'Die iPhone-App ist anders: Endgültige Transkription und Notizen übernimmt ein Server, entweder Shiyin Cloud oder ein Firmenserver, und erst nachdem Sie sich anmelden und die Cloud-Verarbeitung einschalten. Shiyin Cloud ist optional; laut Erklärung läuft die Transkription auf Servern in Taiwan, Aufnahmen werden danach gelöscht. Die Mac- und Windows-App senden anonyme tägliche Nutzungsstatistiken ohne Meeting-Inhalte, abschaltbar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers und die Datentabelle der README, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht. Die Erklärung nennt weder Firmenadresse noch Land.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Mac-Besitzer mit macOS 26 und Apple Silicon**, die Transkripte und Notizen ohne Upload der Aufnahmen wollen.',
          '**Nutzer von Claude, ChatGPT oder einer lokalen Ollama- oder LM-Studio-Umgebung**, die in einer App aus Aufnahmen strukturierte Notizen machen möchten.',
          '**Sprecher von Chinesisch, Japanisch oder Englisch**, denn für diese Sprachen veröffentlicht der Hersteller Tests.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Genauigkeit bei Ihrem Audio.** Die Fehlerraten stammen aus eigenen Tests des Herstellers mit öffentlichen Aufnahmen; PromptQuorum hat nichts transkribiert.',
          '**Qualität lokaler Notizen.** Notizen über Ollama oder LM Studio wurden nicht getestet; die Qualität hängt vom gewählten Modell ab.',
          '**Netzwerkverkehr.** Die Aussage, dass Aufnahme und Transkription nie online gehen, wurde nicht durch Verkehrsanalyse geprüft.',
          '**Hersteller und Standort.** Die Datenschutzerklärung nennt Shiyin das Werk einer Einzelperson und Server in Taiwan für die Cloud-Option, gibt aber keine Adresse an; ein Land wird daher nicht zugeordnet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Werkzeug',
          'Was es ist',
          'Wählen Sie es, wenn',
        ],
        rows: [
          {
            Werkzeug: '[Anarlog](/de/power-local-llm/anarlog-review)',
            'Was es ist': 'Quelloffenes Meeting-Notizbuch für Mac, Windows und Linux',
            'Wählen Sie es, wenn': 'Sie ein Notizbuch ohne Bot auf mehr als einem System wollen',
          },
          {
            Werkzeug: '[Meeting Transcriber](/de/power-local-llm/meeting-transcriber-review)',
            'Was es ist': 'MIT-lizenzierter Transkriber in der Mac-Menüleiste',
            'Wählen Sie es, wenn': 'Sie ein kleines Menüleisten-Werkzeug bevorzugen',
          },
          {
            Werkzeug: '[MacWhisper](/de/power-local-llm/macwhisper-review)',
            'Was es ist': 'Whisper-Transkription für Mac, iPhone und iPad',
            'Wählen Sie es, wenn': 'Sie vor allem Dateien statt Meetings transkribieren',
          },
        ],
        note: 'Prüfen Sie aktuellen Preis, Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keines davon wurde gegen Shiyin getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Shiyin kostenlos?',
            a: 'Die Desktop-App ist kostenlos und quelloffen unter AGPL-3.0. Für Notizen nutzen Sie Ihr eigenes Claude-, ChatGPT- oder Gemini-Abo bzw. Ihren Schlüssel oder ein lokales Modell; die optionale Shiyin Cloud hat einen kostenlosen Tarif und bezahlte Tarife auf der [Preisseite](https://shiyin.weibuilds.com/en/pricing/).',
          },
          {
            q: 'Welche Sprachen unterstützt sie?',
            a: 'Meetings können auf Chinesisch, Englisch, Japanisch, Kantonesisch oder Koreanisch sein (Koreanisch ist experimentell). Die App selbst erscheint auf Traditionell- oder Vereinfacht-Chinesisch oder Englisch; japanische und koreanische Oberflächen führt die README als noch nicht verfügbar.',
          },
          {
            q: 'Läuft sie auf einem Intel-Mac?',
            a: 'Nein. Laut Website braucht Shiyin Apple Silicon und macOS 26 oder neuer, weil die Transkription ein Modell auf dem Mac ausführt; auf einem Intel-Rechner braucht die Windows-Version Windows 11.',
          },
          {
            q: 'Funktioniert sie komplett offline?',
            a: 'Laut README ja: „Nicht zusammenfassen“ wählen und die Nutzungsstatistik ausschalten. Eine lokale Ollama- oder LM-Studio-Adresse hält auch das Schreiben der Notizen auf dem Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Shiyin ist ein junger, aktiv gepflegter Open-Source-Versuch für private Meeting-Notizen auf dem Mac, mit klaren Anforderungen und ungewöhnlich offenen Genauigkeitsangaben in der README. Dagegen braucht es macOS 26, die README nennt die eigenen Fehlerraten des Herstellers für Meeting-Audio, die iPhone-App stützt sich auf einen Server, und PromptQuorum hat nichts davon getestet. Es passt zu Apple-Silicon-Besitzern, die Transkripte an eigenen Aufnahmen prüfen können; wer dokumentierte Compliance braucht, wartet besser auf unabhängige Tests.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Shiyin-Website](https://shiyin.weibuilds.com/en/), Produktbeschreibung, Anforderungen und FAQ, gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung von Shiyin](https://shiyin.weibuilds.com/en/privacy/), zuletzt aktualisiert am 23. Dezember 2026.',
          '[Shiyin-Repository](https://github.com/juinwei7/Shiyin), README (bekannte Grenzen, Datentabelle, Lizenz) und Releases.',
          '[Release v6.4.2](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2), 25. Dezember 2026.',
          '[Shiyin-Änderungsprotokoll](https://shiyin.weibuilds.com/en/changelog/), Versionen 6.3.3 bis 6.4.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Anarlog Rezension](/de/power-local-llm/anarlog-review), ein quelloffenes Meeting-Notizbuch.',
          '[Meeting Transcriber Rezension](/de/power-local-llm/meeting-transcriber-review), ein Transkriber für die Mac-Menüleiste.',
          '[MacWhisper Rezension](/de/power-local-llm/macwhisper-review), Whisper-Transkription auf Mac und iPhone.',
          '[Verzeichnis für lokale KI-Software](/de/directory), weitere Werkzeuge für lokale KI.',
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
    title: 'Shiyin: el autor cita 36 % de errores en una prueba en inglés',
    seoTitle: 'Shiyin: 36 % de errores en prueba en inglés, dice el autor',
    intro: 'Shiyin (拾音) es una app gratuita y de código abierto para notas de reuniones en Mac con Apple Silicon, creada por un desarrollador individual y descrita en su [sitio oficial](https://shiyin.weibuilds.com/en/). Según su autor, graba reuniones sin bot, las transcribe en tu equipo y escribe notas con el resumidor que elijas. Su [README](https://github.com/juinwei7/Shiyin) recoge pruebas de precisión propias, entre ellas cerca de un 36 % de errores por palabra en un fragmento público de reunión en inglés. Esta reseña se basa en el sitio, su política de privacidad y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Shiyin.',
    metaDescription: 'Shiyin es una app gratuita y abierta para notas de reuniones en Mac con transcripción en el equipo. README cita 36 % de errores en inglés; pide macOS 26.',
    twitterDescription: 'Shiyin transcribe reuniones en tu Mac, gratis y de código abierto. Su README cita 36 % de errores por palabra en inglés. Requiere macOS 26.',
    audience: 'Usuarios de Mac que quieren transcribir reuniones en local y necesitan saber los requisitos, qué sale del equipo y qué precisión declara el autor.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Shiyin',
    targetKeywords: [
      'shiyin',
      'reseña shiyin',
      '拾音 shiyin',
      'shiyin notas de reuniones mac',
      'transcripción de reuniones local mac',
      'shiyin ollama',
      'precisión shiyin',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Shiyin es una app gratuita y de código abierto para notas de reuniones en Mac con Apple Silicon que graba, transcribe y distingue a los hablantes en el propio equipo; existen versiones para Windows y iPhone.** **Su README cita cerca de un 36 % de errores por palabra en un fragmento público de reunión en inglés, así que pruébala primero con tus grabaciones.**',
    quickAnswerTop: {
      es: {
        question: '¿Shiyin transcribe las reuniones en local?',
        answer: 'En Mac y Windows sí, según su política de privacidad: la grabación, la transcripción y la identificación de hablantes se ejecutan en tu equipo y no necesitan internet. Para las notas, el texto de la transcripción va al resumidor que elijas, salvo que uses un modelo local como Ollama o LM Studio.',
        bullets: [
          'Requiere macOS 26 y un chip M1 o posterior con 8 GB de RAM o más.',
          'La app es gratuita bajo AGPL-3.0; existen planes opcionales de Shiyin Cloud.',
          'La app de iPhone transcribe en un servidor, no en el teléfono.',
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
        label: 'Antes de instalar Shiyin',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Shiyin?',
        anchor: 'what-is-shiyin',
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
            text: 'Shiyin es una app gratuita y de código abierto para Mac que graba reuniones, las transcribe en tu equipo y redacta notas con decisiones y tareas.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas grabar, la app captura tu micrófono y el otro lado de la llamada, y al parar genera una transcripción y notas en las que un clic reproduce el audio original.',
          },
        ],
        items: [
          'Mantenimiento: la versión 6.4.2 se [publicó](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2) el 25 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Motor: según el README, whisper.cpp con el modelo Breeze ASR 25 por defecto; Qwen3-ASR, Whisper large-v3-turbo y el reconocedor integrado de macOS son opciones.',
          'Licencia: AGPL-3.0; las versiones hasta la 5.5.0 salieron con licencia MIT.',
          'Autor: un desarrollador individual; no se indica empresa ni país.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Todo lo de aquí procede del sitio de Shiyin, su política de privacidad y su repositorio. PromptQuorum no ha ejecutado Shiyin, así que no se evalúan precisión, velocidad ni facilidad de uso.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Shiyin',
        content: [
          '**Revisa las cifras de precisión del propio autor y el requisito de macOS 26 antes de confiar en la app para reuniones importantes.**',
        ],
        items: [
          'Lo que la página de inicio no destaca: el [README](https://github.com/juinwei7/Shiyin) cita cerca de un 36 % de errores por palabra del modelo por defecto en un fragmento público de reunión en inglés con cuatro personas y cerca de un 29 % de errores por carácter en una reunión en chino de seis personas grabada a distancia; el autor añade que las grabaciones con portátil o auriculares deberían ir mucho mejor.',
          'Límite: la app de Mac necesita macOS 26 y Apple Silicon, y la transcripción en vivo durante la grabación usa el reconocedor del sistema, que ignora tu glosario.',
          'Ojo: las notas las escribe el resumidor que elijas, y Claude, ChatGPT, Gemini o una dirección compatible con OpenAI reciben el texto de la transcripción; las apps de Mac y Windows envían además estadísticas de uso anónimas diarias que se pueden desactivar ([política de privacidad](https://shiyin.weibuilds.com/en/privacy/)).',
          'Alternativas: [Anarlog](/es/power-local-llm/anarlog-review), [Meeting Transcriber](/es/power-local-llm/meeting-transcriber-review) o [MacWhisper](/es/power-local-llm/macwhisper-review), comparadas más abajo.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Shiyin.',
      },
      overview: {
        id: 'what-is-shiyin',
        title: '¿Qué es Shiyin?',
        content: [
          '**Shiyin es una app de notas de reuniones para macOS que graba reuniones online o presenciales, muestra una transcripción en vivo, vuelve a transcribir en tu Mac, etiqueta a los hablantes y redacta notas.** Las notas incluyen resumen, decisiones, tareas y preguntas abiertas, cada una enlazada a un punto de la grabación. Según la [página de inicio](https://shiyin.weibuilds.com/en/), ningún bot se une a la llamada, por lo que Zoom, Meet y Teams funcionan capturando el micrófono y el audio del equipo.',
          'El sitio la presenta como un proyecto personal de código abierto. La interfaz está en chino tradicional, chino simplificado e inglés, y las reuniones pueden ser en chino, inglés, japonés, cantonés o coreano, con el coreano marcado como experimental en el [README](https://github.com/juinwei7/Shiyin). También hay una versión para Windows 11 y una app de iPhone; la de iPhone funciona de otro modo, como se explica en el flujo de datos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Shiyin es una descarga gratuita para Mac y Windows desde su sitio; la app de iPhone viene de la App Store.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Mac',
            'Cómo obtenerlo': '[Descargar Shiyin para Mac](https://shiyin.weibuilds.com/en/), DMG, macOS 26 o posterior, Apple Silicon',
          },
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': '[Descargar para Windows](https://shiyin.weibuilds.com/en/), Windows 11, x64 o ARM',
          },
          {
            'Opción': 'iPhone',
            'Cómo obtenerlo': '[App Store](https://apps.apple.com/app/id6841512998), iOS 26 o posterior, procesamiento en un servidor',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[shiyin.weibuilds.com](https://shiyin.weibuilds.com/en/)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[Política de privacidad de Shiyin](https://shiyin.weibuilds.com/en/privacy/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[juinwei7/Shiyin](https://github.com/juinwei7/Shiyin), AGPL-3.0',
          },
          {
            'Opción': 'Android',
            'Cómo obtenerlo': 'No se indica ninguna versión para Android',
          },
        ],
        note: 'Según el sitio, la app de Mac está notarizada por Apple, así que macOS pregunta una vez si quieres abrirla. El [registro de cambios](https://shiyin.weibuilds.com/en/changelog/) indica como última versión la 6.4.2, del 25 de diciembre de 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La app de Mac necesita un macOS reciente y un chip Apple Silicon; los modelos se descargan en el primer uso.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema',
            'Según las fuentes': 'macOS 26 o posterior, Apple Silicon (M1 o posterior); sin Mac con Intel',
          },
          {
            Elemento: 'Memoria',
            'Según las fuentes': '8 GB o más; el README da un pico de unos 2.9 GB al transcribir con identificación de hablantes',
          },
          {
            Elemento: 'Espacio en disco',
            'Según las fuentes': 'Unos 1.7 GB de modelos, más unos 570 MB para japonés y coreano y unos 2.5 GB para cantonés',
          },
          {
            Elemento: 'Herramienta de notas',
            'Según las fuentes': 'Claude Code, Codex CLI, una clave de API, una dirección compatible con OpenAI o ninguna',
          },
          {
            Elemento: 'Internet',
            'Según las fuentes': 'Para descargar modelos y escribir notas; no para grabar ni transcribir',
          },
          {
            Elemento: 'Windows',
            'Según las fuentes': 'Windows 11, x64 o ARM',
          },
        ],
        note: 'Las grabaciones ocupan entre 10 y 30 MB por hora, según el README.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede del sitio o del README; nada se ha probado aquí.**',
        ],
        items: [
          '**Grabación.** Captura el micrófono, el audio del equipo o ambos, de modo que también se graba el otro lado de una llamada online, con transcripción en vivo en pantalla.',
          '**Transcripción en el equipo.** Al parar, el Mac vuelve a transcribir, por defecto con whisper.cpp y el modelo Breeze ASR 25.',
          '**Hablantes.** La identificación de hablantes usa FluidAudio y las huellas de voz se quedan en la base de datos local.',
          '**Notas.** Resumen, decisiones, tareas y preguntas abiertas con marcas de tiempo que saltan al audio; los nombres dudosos se convierten en preguntas que puedes responder.',
          '**Notas locales.** Si apuntas el ajuste compatible con OpenAI a Ollama o LM Studio en el mismo Mac, la redacción de notas se queda en el equipo y no necesita clave.',
          '**Exportación y herramientas.** Archivos Markdown, PDF, Word y de subtítulos, y una conexión MCP opcional que permite a herramientas como Claude Code leer reuniones, solo lectura por defecto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**En Mac y Windows, la [política de privacidad](https://shiyin.weibuilds.com/en/privacy/) dice que las grabaciones, transcripciones, notas y huellas de voz se guardan en tu equipo y que el autor no puede acceder a ellas.** La transcripción, la identificación de hablantes y la transcripción en vivo se ejecutan en local. Al escribir las notas, el texto necesario va directamente de tu equipo al proveedor elegido; "No resumir" no envía nada.',
          'La app de iPhone es distinta: la transcripción final y las notas las hace un servidor, ya sea Shiyin Cloud o un servidor de empresa, y solo tras iniciar sesión y activar el procesamiento en la nube. Shiyin Cloud es opcional; según la política, su transcripción se ejecuta en servidores de Taiwán y las grabaciones se borran después. Las apps de Mac y Windows envían estadísticas de uso anónimas diarias sin contenido de reuniones, que se pueden desactivar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del autor y la tabla de datos del README, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red de la app. La política no indica dirección de empresa ni país.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac con macOS 26 y Apple Silicon** que quieren transcripciones y notas sin subir las grabaciones.',
          '**Quienes ya usan Claude, ChatGPT o una configuración local con Ollama o LM Studio** y quieren una sola app que convierta grabaciones en notas estructuradas.',
          '**Hablantes de chino, japonés o inglés**, porque el autor publica pruebas para esos idiomas.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión con tu audio.** Las tasas de error son pruebas propias del autor con grabaciones públicas; PromptQuorum no transcribió nada.',
          '**Calidad de las notas locales.** Las notas escritas con Ollama o LM Studio no se probaron, y la calidad depende del modelo que ejecutes.',
          '**Tráfico de red.** La afirmación de que grabar y transcribir nunca se conecta a internet no se comprobó inspeccionando el tráfico.',
          '**Autor y ubicación.** La política de privacidad habla del trabajo de un desarrollador individual y menciona servidores en Taiwán para la opción en la nube, pero no da dirección, así que no se asigna ningún país.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígela cuando',
        ],
        rows: [
          {
            Herramienta: '[Anarlog](/es/power-local-llm/anarlog-review)',
            'Qué es': 'Bloc de notas de reuniones de código abierto para Mac, Windows y Linux',
            'Elígela cuando': 'quieres un bloc sin bot en más de un sistema',
          },
          {
            Herramienta: '[Meeting Transcriber](/es/power-local-llm/meeting-transcriber-review)',
            'Qué es': 'Transcriptor con licencia MIT en la barra de menús de Mac',
            'Elígela cuando': 'prefieres una herramienta pequeña de barra de menús',
          },
          {
            Herramienta: '[MacWhisper](/es/power-local-llm/macwhisper-review)',
            'Qué es': 'App de transcripción con Whisper para Mac, iPhone e iPad',
            'Elígela cuando': 'sobre todo transcribes archivos, no reuniones',
          },
        ],
        note: 'Consulta el precio, la licencia y las plataformas actuales en la página de cada proyecto; ninguna de estas apps se probó frente a Shiyin.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Shiyin es gratis?',
            a: 'La app de escritorio es gratuita y de código abierto bajo AGPL-3.0. Las notas usan tu propio plan o clave de Claude, ChatGPT o Gemini, o un modelo local; la Shiyin Cloud opcional tiene un plan gratuito y planes de pago en su [página de precios](https://shiyin.weibuilds.com/en/pricing/).',
          },
          {
            q: '¿Qué idiomas admite?',
            a: 'Las reuniones pueden ser en chino, inglés, japonés, cantonés o coreano (el coreano es experimental). La propia app aparece en chino tradicional, chino simplificado o inglés; el README indica que las interfaces en japonés y coreano aún no están disponibles.',
          },
          {
            q: '¿Funciona en un Mac con Intel?',
            a: 'No. El sitio dice que Shiyin necesita Apple Silicon y macOS 26 o posterior porque la transcripción ejecuta un modelo en el Mac; en un equipo Intel, la versión de Windows necesita Windows 11.',
          },
          {
            q: '¿Puede funcionar totalmente sin conexión?',
            a: 'Según el README, sí: elige "No resumir" y desactiva las estadísticas de uso. Una dirección local de Ollama o LM Studio también mantiene la redacción de notas en el Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Shiyin es un intento reciente y activo, de código abierto, de tener notas de reuniones privadas en Mac, con requisitos claros y cifras de precisión inusualmente francas en su README. En contra, necesita macOS 26, el README recoge las tasas de error propias del autor con audio de reuniones, la app de iPhone depende de un servidor y PromptQuorum no probó nada. Encaja con quienes tienen Apple Silicon y pueden verificar las transcripciones con sus propias grabaciones; quien necesite cumplimiento documentado debería esperar a pruebas independientes.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Shiyin](https://shiyin.weibuilds.com/en/), descripción del producto, requisitos y preguntas frecuentes, leído el 25 de diciembre de 2026.',
          '[Política de privacidad de Shiyin](https://shiyin.weibuilds.com/en/privacy/), actualizada por última vez el 23 de diciembre de 2026.',
          '[Repositorio de Shiyin](https://github.com/juinwei7/Shiyin), README (límites conocidos, tabla de datos, licencia) y Releases.',
          '[Versión v6.4.2](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2), 25 de diciembre de 2026.',
          '[Registro de cambios de Shiyin](https://shiyin.weibuilds.com/en/changelog/), versiones 6.3.3 a 6.4.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Anarlog](/es/power-local-llm/anarlog-review), un bloc de notas de reuniones de código abierto.',
          '[Reseña de Meeting Transcriber](/es/power-local-llm/meeting-transcriber-review), un transcriptor para la barra de menús de Mac.',
          '[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review), transcripción con Whisper en Mac y iPhone.',
          '[Directorio de software de IA local](/es/directory), más herramientas de IA local.',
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
    title: 'Shiyin : 36 % d\'erreurs de mots dans un test en anglais',
    seoTitle: 'Shiyin : 36 % d\'erreurs en test anglais selon l\'éditeur',
    intro: 'Shiyin (拾音) est une application gratuite et open source de notes de réunion pour les Mac Apple Silicon, créée par un développeur individuel et décrite sur son [site officiel](https://shiyin.weibuilds.com/en/). Selon son auteur, elle enregistre les réunions sans robot, les transcrit sur votre ordinateur et rédige des notes avec l\'outil de résumé que vous choisissez. Son [README](https://github.com/juinwei7/Shiyin) publie ses propres tests de précision, dont environ 36 % d\'erreurs de mots sur un extrait public de réunion en anglais. Ce test repose sur le site, sa politique de confidentialité et le dépôt, consultés le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Shiyin.',
    metaDescription: 'Shiyin est une appli gratuite et open source de notes de réunion pour Mac, avec transcription locale. Son README cite 36 % d\'erreurs en anglais ; macOS 26.',
    twitterDescription: 'Shiyin transcrit vos réunions sur votre Mac, gratuit et open source. Son README cite 36 % d\'erreurs de mots en anglais. Exige macOS 26.',
    audience: 'Utilisateurs de Mac qui veulent transcrire leurs réunions en local et doivent connaître les prérequis, ce qui quitte l\'ordinateur et la précision annoncée par l\'auteur.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Shiyin',
    targetKeywords: [
      'shiyin',
      'avis shiyin',
      '拾音 shiyin',
      'shiyin notes de réunion mac',
      'transcription de réunion locale mac',
      'shiyin ollama',
      'précision shiyin',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Shiyin est une application gratuite et open source de notes de réunion pour les Mac Apple Silicon, qui enregistre, transcrit et distingue les intervenants sur l\'ordinateur lui-même ; des versions Windows et iPhone existent.** **Son README cite environ 36 % d\'erreurs de mots sur un extrait public de réunion en anglais : testez-la d\'abord sur vos propres enregistrements.**',
    quickAnswerTop: {
      fr: {
        question: 'Shiyin transcrit-elle les réunions en local ?',
        answer: 'Sur Mac et Windows, oui, d\'après sa politique de confidentialité : l\'enregistrement, la transcription et l\'identification des intervenants tournent sur votre ordinateur et n\'exigent pas Internet. Pour les notes, le texte de la transcription part vers l\'outil de résumé choisi, sauf si vous utilisez un modèle local comme Ollama ou LM Studio.',
        bullets: [
          'Exige macOS 26 et une puce M1 ou plus récente avec 8 Go de RAM ou plus.',
          'L\'application est gratuite sous AGPL-3.0 ; des formules Shiyin Cloud optionnelles existent.',
          'L\'application iPhone transcrit sur un serveur, pas sur le téléphone.',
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
        label: 'Avant d\'installer Shiyin',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que Shiyin ?',
        anchor: 'what-is-shiyin',
      },
      {
        label: 'L\'obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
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
        label: 'À qui il s\'adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n\'avons pas pu vérifier',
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
            text: 'Shiyin est une application Mac gratuite et open source qui enregistre les réunions, les transcrit sur votre ordinateur et rédige des notes avec décisions et actions.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lancez l\'enregistrement, l\'application capte votre micro et l\'autre côté de l\'appel, puis, à l\'arrêt, produit une transcription et des notes où un clic rejoue l\'audio d\'origine.',
          },
        ],
        items: [
          'Maintenance : la version 6.4.2 a été [publiée](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2) le 25 décembre 2026 ; aucun avertissement de projet abandonné ne s\'applique.',
          'Moteur : d\'après le README, whisper.cpp avec le modèle Breeze ASR 25 par défaut ; Qwen3-ASR, Whisper large-v3-turbo et la reconnaissance intégrée de macOS sont des options.',
          'Licence : AGPL-3.0 ; les versions jusqu\'à la 5.5.0 sont sorties sous MIT.',
          'Auteur : un développeur individuel ; ni société ni pays ne sont indiqués.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tout vient du site de Shiyin, de sa politique de confidentialité et de son dépôt. PromptQuorum n\'a pas exécuté Shiyin : précision, vitesse et facilité d\'usage ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer Shiyin',
        content: [
          '**Vérifiez les chiffres de précision publiés par l\'auteur et l\'exigence de macOS 26 avant de vous y fier pour des réunions importantes.**',
        ],
        items: [
          'Ce que la page d\'accueil ne met pas en avant : le [README](https://github.com/juinwei7/Shiyin) cite environ 36 % d\'erreurs de mots pour le modèle par défaut sur un extrait public de réunion en anglais à quatre personnes, et environ 29 % d\'erreurs de caractères sur une réunion en chinois à six personnes enregistrée à distance ; l\'auteur ajoute que les enregistrements au micro d\'un portable ou d\'un casque devraient donner de bien meilleurs résultats.',
          'Limite : l\'application Mac exige macOS 26 et Apple Silicon, et la transcription en direct pendant l\'enregistrement utilise la reconnaissance du système, qui ignore votre glossaire.',
          'Prudence : les notes sont rédigées par l\'outil de résumé que vous choisissez, et Claude, ChatGPT, Gemini ou une adresse compatible OpenAI reçoivent le texte de la transcription ; les applications Mac et Windows envoient aussi des statistiques d\'usage anonymes quotidiennes, désactivables ([politique de confidentialité](https://shiyin.weibuilds.com/en/privacy/)).',
          'Alternatives : [Anarlog](/fr/power-local-llm/anarlog-review), [Meeting Transcriber](/fr/power-local-llm/meeting-transcriber-review) ou [MacWhisper](/fr/power-local-llm/macwhisper-review), comparés plus bas.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Shiyin.',
      },
      overview: {
        id: 'what-is-shiyin',
        title: 'Qu\'est-ce que Shiyin ?',
        content: [
          '**Shiyin est une application de notes de réunion pour macOS qui enregistre les réunions en ligne ou en présentiel, affiche une transcription en direct, retranscrit ensuite sur votre Mac, étiquette les intervenants et rédige des notes.** Les notes contiennent un résumé, des décisions, des actions et des questions ouvertes, chacun lié à un point de l\'enregistrement. D\'après la [page d\'accueil](https://shiyin.weibuilds.com/en/), aucun robot ne rejoint l\'appel : Zoom, Meet et Teams fonctionnent en captant le micro et le son de l\'ordinateur.',
          'Le site la décrit comme un projet open source personnel. L\'interface existe en chinois traditionnel, chinois simplifié et anglais, et les réunions peuvent être en chinois, anglais, japonais, cantonais ou coréen, le coréen étant marqué expérimental dans le [README](https://github.com/juinwei7/Shiyin). Une version Windows 11 et une application iPhone existent aussi ; celle de l\'iPhone fonctionne autrement, comme expliqué dans le flux de données.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'L\'obtenir',
        content: [
          '**Shiyin se télécharge gratuitement pour Mac et Windows depuis son site ; l\'application iPhone vient de l\'App Store.**',
        ],
        columns: [
          'Option',
          'Comment l\'obtenir',
        ],
        rows: [
          {
            Option: 'Mac',
            'Comment l\'obtenir': '[Télécharger Shiyin pour Mac](https://shiyin.weibuilds.com/en/), DMG, macOS 26 ou plus récent, Apple Silicon',
          },
          {
            Option: 'Windows',
            'Comment l\'obtenir': '[Télécharger pour Windows](https://shiyin.weibuilds.com/en/), Windows 11, x64 ou ARM',
          },
          {
            Option: 'iPhone',
            'Comment l\'obtenir': '[App Store](https://apps.apple.com/app/id6841512998), iOS 26 ou plus récent, traitement sur un serveur',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[shiyin.weibuilds.com](https://shiyin.weibuilds.com/en/)',
          },
          {
            Option: 'Confidentialité',
            'Comment l\'obtenir': '[Politique de confidentialité de Shiyin](https://shiyin.weibuilds.com/en/privacy/)',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[juinwei7/Shiyin](https://github.com/juinwei7/Shiyin), AGPL-3.0',
          },
          {
            Option: 'Android',
            'Comment l\'obtenir': 'Aucune version Android n\'est indiquée',
          },
        ],
        note: 'Selon le site, l\'application Mac est notarisée par Apple : macOS demande donc une fois s\'il faut l\'ouvrir. Le [journal des modifications](https://shiyin.weibuilds.com/en/changelog/) indique la 6.4.2 comme dernière version, datée du 25 décembre 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**L\'application Mac exige un macOS récent et une puce Apple Silicon ; les modèles se téléchargent au premier usage.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Selon les sources': 'macOS 26 ou plus récent, Apple Silicon (M1 ou plus récent) ; pas de Mac Intel',
          },
          {
            'Élément': 'Mémoire',
            'Selon les sources': '8 Go ou plus ; le README donne un pic d\'environ 2.9 Go pour la transcription avec identification des intervenants',
          },
          {
            'Élément': 'Espace disque',
            'Selon les sources': 'Environ 1.7 Go de modèles, plus environ 570 Mo pour le japonais et le coréen et environ 2.5 Go pour le cantonais',
          },
          {
            'Élément': 'Outil de notes',
            'Selon les sources': 'Claude Code, Codex CLI, une clé d\'API, une adresse compatible OpenAI ou aucun',
          },
          {
            'Élément': 'Internet',
            'Selon les sources': 'Pour télécharger les modèles et rédiger les notes ; pas pour enregistrer ni transcrire',
          },
          {
            'Élément': 'Windows',
            'Selon les sources': 'Windows 11, x64 ou ARM',
          },
        ],
        note: 'Les enregistrements occupent environ 10 à 30 Mo par heure, d\'après le README.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit vient du site ou du README ; rien n\'a été testé ici.**',
        ],
        items: [
          '**Enregistrement.** Capte le micro, le son de l\'ordinateur ou les deux, ce qui enregistre aussi l\'autre côté d\'un appel en ligne, avec transcription en direct à l\'écran.',
          '**Transcription sur l\'ordinateur.** À l\'arrêt, le Mac transcrit de nouveau, par défaut avec whisper.cpp et le modèle Breeze ASR 25.',
          '**Intervenants.** L\'identification des intervenants utilise FluidAudio et les empreintes vocales restent dans la base de données locale.',
          '**Notes.** Résumé, décisions, actions et questions ouvertes avec des repères temporels qui renvoient à l\'audio ; les noms incertains deviennent des questions auxquelles vous pouvez répondre.',
          '**Notes en local.** Si le réglage compatible OpenAI pointe vers Ollama ou LM Studio sur le même Mac, la rédaction des notes reste sur la machine et ne demande aucune clé.',
          '**Export et outils.** Fichiers Markdown, PDF, Word et de sous-titres, plus une connexion MCP facultative qui permet à des outils comme Claude Code de lire les réunions, en lecture seule par défaut.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Sur Mac et Windows, la [politique de confidentialité](https://shiyin.weibuilds.com/en/privacy/) indique que les enregistrements, transcriptions, notes et empreintes vocales sont stockés sur votre ordinateur et que l\'auteur ne peut pas y accéder.** La transcription, l\'identification des intervenants et la transcription en direct tournent en local. Lors de la rédaction des notes, le texte nécessaire part directement de votre ordinateur vers le fournisseur choisi ; « Ne pas résumer » n\'envoie rien.',
          'L\'application iPhone est différente : la transcription finale et les notes sont faites par un serveur, Shiyin Cloud ou un serveur d\'entreprise, et seulement après connexion et activation du traitement dans le cloud. Shiyin Cloud est optionnel ; d\'après la politique, sa transcription s\'exécute sur des serveurs à Taïwan et les enregistrements sont ensuite supprimés. Les applications Mac et Windows envoient des statistiques d\'usage anonymes quotidiennes sans contenu de réunion, désactivables.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l\'auteur et le tableau de données du README, pas des résultats d\'audit. PromptQuorum n\'a pas inspecté le trafic réseau de l\'application. La politique ne donne ni adresse d\'entreprise ni pays.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s\'adresse',
        items: [
          '**Utilisateurs de Mac sous macOS 26 avec Apple Silicon** qui veulent des transcriptions et des notes sans envoyer leurs enregistrements.',
          '**Ceux qui utilisent déjà Claude, ChatGPT ou une installation locale Ollama ou LM Studio** et veulent une seule application pour transformer des enregistrements en notes structurées.',
          '**Locuteurs de chinois, de japonais ou d\'anglais**, car l\'auteur publie des tests pour ces langues.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Précision sur votre audio.** Les taux d\'erreur viennent de tests de l\'auteur sur des enregistrements publics ; PromptQuorum n\'a rien transcrit.',
          '**Qualité des notes en local.** Les notes rédigées via Ollama ou LM Studio n\'ont pas été testées, et leur qualité dépend du modèle utilisé.',
          '**Trafic réseau.** L\'affirmation selon laquelle l\'enregistrement et la transcription ne se connectent jamais n\'a pas été vérifiée par une inspection du trafic.',
          '**Auteur et localisation.** La politique de confidentialité parle du travail d\'un développeur individuel et cite des serveurs à Taïwan pour l\'option cloud, sans donner d\'adresse ; aucun pays n\'est donc attribué.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Ce que c\'est',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[Anarlog](/fr/power-local-llm/anarlog-review)',
            'Ce que c\'est': 'Bloc-notes de réunion open source pour Mac, Windows et Linux',
            'À choisir si': 'vous voulez un bloc-notes sans robot sur plusieurs systèmes',
          },
          {
            Outil: '[Meeting Transcriber](/fr/power-local-llm/meeting-transcriber-review)',
            'Ce que c\'est': 'Transcripteur sous licence MIT dans la barre des menus du Mac',
            'À choisir si': 'vous préférez un petit outil de barre des menus',
          },
          {
            Outil: '[MacWhisper](/fr/power-local-llm/macwhisper-review)',
            'Ce que c\'est': 'Application de transcription Whisper pour Mac, iPhone et iPad',
            'À choisir si': 'vous transcrivez surtout des fichiers, pas des réunions',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes actuels sur la page de chaque projet ; aucun de ces outils n\'a été testé face à Shiyin.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Shiyin est-elle gratuite ?',
            a: 'L\'application de bureau est gratuite et open source sous AGPL-3.0. Les notes utilisent votre propre abonnement ou clé Claude, ChatGPT ou Gemini, ou un modèle local ; Shiyin Cloud, optionnel, propose une formule gratuite et des formules payantes sur sa [page de tarifs](https://shiyin.weibuilds.com/en/pricing/).',
          },
          {
            q: 'Quelles langues gère-t-elle ?',
            a: 'Les réunions peuvent être en chinois, anglais, japonais, cantonais ou coréen (le coréen est expérimental). L\'application elle-même s\'affiche en chinois traditionnel, chinois simplifié ou anglais ; le README indique que les interfaces japonaise et coréenne ne sont pas encore disponibles.',
          },
          {
            q: 'Fonctionne-t-elle sur un Mac Intel ?',
            a: 'Non. Le site indique que Shiyin exige Apple Silicon et macOS 26 ou plus récent, car la transcription exécute un modèle sur le Mac ; sur un ordinateur Intel, la version Windows exige Windows 11.',
          },
          {
            q: 'Peut-elle fonctionner entièrement hors ligne ?',
            a: 'D\'après le README, oui : choisissez « Ne pas résumer » et désactivez les statistiques d\'usage. Une adresse locale Ollama ou LM Studio garde aussi la rédaction des notes sur le Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Shiyin est une tentative récente, activement mise à jour et open source, de notes de réunion privées sur Mac, avec des prérequis clairs et des chiffres de précision d\'une franchise inhabituelle dans son README. En contrepartie, elle exige macOS 26, le README publie les taux d\'erreur propres à l\'auteur sur des enregistrements de réunions, l\'application iPhone s\'appuie sur un serveur et PromptQuorum n\'a rien testé. Elle convient aux détenteurs d\'Apple Silicon capables de vérifier les transcriptions sur leurs propres enregistrements ; qui a besoin d\'une conformité documentée attendra des tests indépendants.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Shiyin](https://shiyin.weibuilds.com/en/), description du produit, prérequis et FAQ, consulté le 25 décembre 2026.',
          '[Politique de confidentialité de Shiyin](https://shiyin.weibuilds.com/en/privacy/), dernière mise à jour le 23 décembre 2026.',
          '[Dépôt de Shiyin](https://github.com/juinwei7/Shiyin), README (limites connues, tableau de données, licence) et Releases.',
          '[Version v6.4.2](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2), 25 décembre 2026.',
          '[Journal des modifications de Shiyin](https://shiyin.weibuilds.com/en/changelog/), versions 6.3.3 à 6.4.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Anarlog](/fr/power-local-llm/anarlog-review), un bloc-notes de réunion open source.',
          '[Avis Meeting Transcriber](/fr/power-local-llm/meeting-transcriber-review), un transcripteur pour la barre des menus du Mac.',
          '[Avis MacWhisper](/fr/power-local-llm/macwhisper-review), transcription Whisper sur Mac et iPhone.',
          '[Annuaire des logiciels d\'IA locale](/fr/directory), d\'autres outils d\'IA locale.',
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
    title: 'Shiyin：英語テストで単語誤り率36%と作者が公表',
    seoTitle: 'Shiyin：英語テストの単語誤り率36%と作者が公表',
    intro: 'Shiyin（拾音）は、Apple Silicon搭載Mac向けの無料・オープンソースの議事録アプリで、個人開発者が作り、[公式サイト](https://shiyin.weibuilds.com/ja/)で紹介されています。作者によると、ボットを参加させずに会議を録音し、お使いのパソコン上で文字起こしを行い、選んだ要約ツールで議事録を作成します。[README](https://github.com/juinwei7/Shiyin)には独自の精度テストが載っており、英語の公開会議の抜粋では単語誤り率が約36%とされています。本レビューは2026年12月25日に確認した公式サイト、プライバシーポリシー、リポジトリに基づきます。PromptQuorumはShiyinをインストールもテストもしていません。',
    metaDescription: 'Shiyinは端末内で文字起こしする無料のオープンソースMac用議事録アプリ。READMEでは英語会議の単語誤り率が約36%。macOS 26が必要です。',
    twitterDescription: 'Shiyinは会議をMac上で文字起こしする無料のオープンソースアプリ。READMEでは英語の単語誤り率が約36%。macOS 26が必要です。',
    audience: '会議をローカルで文字起こししたいMacユーザーで、動作要件、パソコンの外に出るデータ、作者が示す精度を知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Shiyin レビュー',
    targetKeywords: [
      'shiyin',
      'shiyin レビュー',
      '拾音 shiyin',
      'shiyin 議事録 mac',
      'ローカル 文字起こし 会議 mac',
      'shiyin ollama',
      'shiyin 精度',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Shiyinは、Apple Silicon搭載Macで録音・文字起こし・話者の識別をパソコン上で行う無料のオープンソース議事録アプリで、WindowsとiPhone版もあります。** **READMEでは英語の公開会議の抜粋で単語誤り率が約36%とされているため、まず自分の録音で試してください。**',
    quickAnswerTop: {
      ja: {
        question: 'Shiyinは会議をローカルで文字起こしできますか？',
        answer: 'MacとWindowsでは、プライバシーポリシーによれば可能です。録音、文字起こし、話者識別はパソコン上で動き、インターネットは不要です。議事録の作成では、OllamaやLM Studioなどのローカルモデルを使わない限り、文字起こしのテキストが選んだ要約ツールに送られます。',
        bullets: [
          'macOS 26と、M1以降のチップ、8 GB以上のRAMが必要です。',
          'アプリはAGPL-3.0で無料です。任意のShiyin Cloudプランもあります。',
          'iPhone版は端末ではなくサーバーで文字起こしします。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡潔な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Shiyinを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Shiyinとは',
        anchor: 'what-is-shiyin',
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
        label: '出典で確認できた機能',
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
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替候補',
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
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Shiyinは、会議を録音し、パソコン上で文字起こしして、決定事項と作業項目つきの議事録を作る、無料のオープンソースMacアプリです。',
          },
          {
            type: 'plain-terms',
            text: '録音ボタンを押すと、マイクと通話の相手側の音声を取り込み、停止すると文字起こしと議事録ができて、クリックで元の音声を聞けます。',
          },
        ],
        items: [
          '更新状況：バージョン6.4.2は2026年12月25日に[公開](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2)されたため、更新停止の警告は不要です。',
          'エンジン：READMEによると、標準はwhisper.cppとBreeze ASR 25モデルで、Qwen3-ASR、Whisper large-v3-turbo、macOS内蔵の認識も選べます。',
          'ライセンス：AGPL-3.0。5.5.0までの版はMITで公開されていました。',
          '作者：個人開発者で、会社名や国は記載されていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'ここに書いた内容はすべてShiyinのサイト、プライバシーポリシー、リポジトリによるものです。PromptQuorumはShiyinを実行しておらず、精度、速度、使いやすさは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Shiyinを入れる前に',
        content: [
          '**重要な会議で頼る前に、作者自身の精度の数値とmacOS 26の要件を確認してください。**',
        ],
        items: [
          'トップページが前面に出していない点：[README](https://github.com/juinwei7/Shiyin)では、標準モデルの単語誤り率が、4人の英語の公開会議の抜粋で約36%、遠隔収音の6人の中国語会議の文字誤り率が約29%とされています。作者は、ノートPCやヘッドセットでの録音ならかなり良くなるはずだと述べています。',
          '制限：Mac版はmacOS 26とApple Siliconが必要で、録音中のライブ文字起こしはシステムの認識を使うため、用語集が反映されません。',
          '注意：議事録は選んだ要約ツールが作成し、Claude、ChatGPT、GeminiやOpenAI互換のアドレスに文字起こしのテキストが渡ります。MacとWindows版は匿名の利用統計を毎日送信し、オフにできます（[プライバシーポリシー](https://shiyin.weibuilds.com/ja/privacy/)）。',
          '代替候補：[Anarlog](/ja/power-local-llm/anarlog-review)、[Meeting Transcriber](/ja/power-local-llm/meeting-transcriber-review)、[MacWhisper](/ja/power-local-llm/macwhisper-review)を下で比較しています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはShiyinをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-shiyin',
        title: 'Shiyinとは',
        content: [
          '**Shiyinは、オンラインや対面の会議を録音し、ライブ文字起こしを表示し、停止後にMac上でもう一度文字起こしをして、話者を分けて議事録の下書きを作るmacOS向けアプリです。** 議事録には要約、決定事項、作業項目、未解決の質問が入り、それぞれ録音の該当位置にリンクされます。[トップページ](https://shiyin.weibuilds.com/ja/)によれば、ボットは通話に参加せず、マイクとパソコンの音声を取り込むことでZoom、Meet、Teamsに対応します。',
          'サイトでは個人のオープンソースプロジェクトとされています。画面は繁体字中国語、簡体字中国語、英語で、会議の言語は中国語、英語、日本語、広東語、韓国語に対応し、韓国語は[README](https://github.com/juinwei7/Shiyin)で実験的とされています。Windows 11版とiPhoneアプリもありますが、iPhoneアプリは仕組みが異なります（データの流れを参照）。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ShiyinはMacとWindows向けにサイトから無料でダウンロードでき、iPhoneアプリはApp Storeから入手します。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'Mac',
            '入手先': '[Mac版Shiyinをダウンロード](https://shiyin.weibuilds.com/ja/)、DMG、macOS 26以降、Apple Silicon',
          },
          {
            '項目': 'Windows',
            '入手先': '[Windows版をダウンロード](https://shiyin.weibuilds.com/ja/)、Windows 11、x64またはARM',
          },
          {
            '項目': 'iPhone',
            '入手先': '[App Store](https://apps.apple.com/app/id6841512998)、iOS 26以降、処理はサーバー',
          },
          {
            '項目': '公式サイト',
            '入手先': '[shiyin.weibuilds.com](https://shiyin.weibuilds.com/ja/)',
          },
          {
            '項目': 'プライバシー',
            '入手先': '[Shiyinのプライバシーポリシー](https://shiyin.weibuilds.com/ja/privacy/)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[juinwei7/Shiyin](https://github.com/juinwei7/Shiyin)、AGPL-3.0',
          },
          {
            '項目': 'Android',
            '入手先': 'Android版は記載されていません',
          },
        ],
        note: 'サイトによると、Mac版はAppleの公証を受けているため、macOSが初回に開くかどうかを一度確認します。[更新履歴](https://shiyin.weibuilds.com/ja/changelog/)の最新版は2026年12月25日付の6.4.2です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Mac版は新しいmacOSとApple Siliconチップが必要で、モデルは初回利用時にダウンロードされます。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'システム',
            '出典の記載': 'macOS 26以降、Apple Silicon（M1以降）。Intel Macは非対応',
          },
          {
            '項目': 'メモリ',
            '出典の記載': '8 GB以上。READMEでは、話者識別つき文字起こしのピークは約2.9 GB',
          },
          {
            '項目': 'ディスク容量',
            '出典の記載': 'モデル約1.7 GB。日本語・韓国語に約570 MB、広東語に約2.5 GBが追加',
          },
          {
            '項目': '議事録ツール',
            '出典の記載': 'Claude Code、Codex CLI、APIキー、OpenAI互換アドレスのいずれか、または使わない',
          },
          {
            '項目': 'インターネット',
            '出典の記載': 'モデルのダウンロードと議事録作成に必要。録音と文字起こしには不要',
          },
          {
            '項目': 'Windows',
            '出典の記載': 'Windows 11、x64またはARM',
          },
        ],
        note: 'READMEによると、録音は1時間あたり約10〜30 MBです。',
      },
      features: {
        id: 'key-features',
        title: '出典で確認できた機能',
        content: [
          '**以下はすべてサイトまたはREADMEの記載で、ここでは試していません。**',
        ],
        items: [
          '**録音。** マイク、パソコンの音声、またはその両方を取り込み、オンライン通話の相手側も録音できます。画面にはライブ文字起こしが出ます。',
          '**パソコン上の文字起こし。** 停止後、Macがもう一度文字起こしします。標準はwhisper.cppとBreeze ASR 25モデルです。',
          '**話者。** 話者識別にはFluidAudioを使い、声の特徴データはローカルのデータベースに残ります。',
          '**議事録。** 要約、決定事項、作業項目、未解決の質問に、音声へジャンプするタイムスタンプが付きます。不確かな名前は答えられる質問になります。',
          '**ローカルで議事録。** OpenAI互換の設定を同じMac上のOllamaやLM Studioに向けると、議事録の作成もMac上で完結し、キーは不要です。',
          '**書き出しと連携。** Markdown、PDF、Word、字幕ファイルに書き出せます。任意のMCP連携で、Claude Codeなどが会議を読み取れます（標準は読み取り専用）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**MacとWindowsでは、[プライバシーポリシー](https://shiyin.weibuilds.com/ja/privacy/)によると、録音、文字起こし、議事録、声の特徴データはパソコンに保存され、作者はアクセスできません。** 文字起こし、話者識別、ライブ文字起こしはローカルで動きます。議事録の作成時は、必要なテキストがパソコンから選んだ提供元へ直接送られ、「要約しない」を選ぶと何も送られません。',
          'iPhoneアプリは異なり、最終的な文字起こしと議事録はShiyin Cloudまたは会社のサーバーが行い、サインインしてクラウド処理をオンにした場合だけです。Shiyin Cloudは任意で、ポリシーによると文字起こしは台湾のサーバーで処理され、録音は処理後に削除されます。MacとWindows版は、会議の内容を含まない匿名の利用統計を毎日送信しますが、オフにできます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは作者の説明とREADMEのデータ表であり、監査結果ではありません。PromptQuorumはアプリの通信を調べていません。ポリシーには会社の住所も国も書かれていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**macOS 26とApple Siliconを使うMacユーザー**で、録音をアップロードせずに文字起こしと議事録が欲しい方。',
          '**すでにClaude、ChatGPT、またはローカルのOllama・LM Studioを使っている方**で、録音を構造化した議事録にする1つのアプリが欲しい方。',
          '**中国語、日本語、英語の話者**。作者がこれらの言語でテスト結果を公開しています。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**お手元の音声での精度。** 誤り率は作者が公開録音で行った独自テストの値で、PromptQuorumは何も文字起こししていません。',
          '**ローカル議事録の品質。** OllamaやLM Studio経由の議事録は未検証で、品質は使うモデル次第です。',
          '**通信内容。** 録音と文字起こしが決してオンラインにならないという説明は、通信を調べて確認していません。',
          '**作者と所在地。** プライバシーポリシーは個人開発者の作品としクラウドの台湾サーバーに触れていますが、住所はないため国は割り当てていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[Anarlog](/ja/power-local-llm/anarlog-review)',
            '概要': 'Mac・Windows・Linux向けのオープンソース議事録アプリ',
            '選ぶ場面': '複数のOSでボットなしのノートが欲しいとき',
          },
          {
            'ツール': '[Meeting Transcriber](/ja/power-local-llm/meeting-transcriber-review)',
            '概要': 'MITライセンスのMacメニューバー文字起こしアプリ',
            '選ぶ場面': '小さなメニューバーツールが良いとき',
          },
          {
            'ツール': '[MacWhisper](/ja/power-local-llm/macwhisper-review)',
            '概要': 'Mac・iPhone・iPad向けのWhisper文字起こしアプリ',
            '選ぶ場面': '会議より音声ファイルの文字起こしが中心のとき',
          },
        ],
        note: '現在の価格、ライセンス、対応プラットフォームは各プロジェクトの公式ページで確認してください。いずれもShiyinとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Shiyinは無料ですか？',
            a: 'デスクトップアプリは無料でAGPL-3.0のオープンソースです。議事録には自分のClaude、ChatGPT、Geminiのプランやキー、またはローカルモデルを使います。任意のShiyin Cloudには無料枠と有料プランがあります（[料金ページ](https://shiyin.weibuilds.com/ja/pricing/)）。',
          },
          {
            q: '日本語の会議に対応していますか？',
            a: '会議の言語は中国語、英語、日本語、広東語、韓国語（韓国語は実験的）です。日本語にはWhisper large-v3-turboが使われ、READMEによると日本国会の公開ヒアリング（6人）で文字誤り率は約8〜9%で、正解データは言いよどみが除かれているため実際はもっと低いとされています。アプリの画面は繁体字・簡体字中国語と英語で、日本語と韓国語の画面は未対応とREADMEにあります。',
          },
          {
            q: 'Intel Macで動きますか？',
            a: '動きません。サイトによると、文字起こしでMac上のモデルを動かすため、Apple SiliconとmacOS 26以降が必要です。Intelパソコンでは、Windows 11でWindows版を使います。',
          },
          {
            q: '完全にオフラインで使えますか？',
            a: 'READMEによれば可能です。「要約しない」を選び、利用統計をオフにしてください。ローカルのOllamaやLM Studioのアドレスなら、議事録の作成もMac上で完結します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Shiyinは、Macで会議の議事録を非公開に作るための、新しく活発に更新されているオープンソースの試みで、要件が明確で、READMEの精度の数値も率直です。一方でmacOS 26が必要で、READMEには作者自身による会議音声の誤り率が載っており、iPhoneアプリはサーバーに依存し、PromptQuorumは何もテストしていません。自分の録音で文字起こしを確認できるApple Siliconユーザー向けで、文書化されたコンプライアンスが必要な場合は第三者のテストを待つのが賢明です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Shiyinのサイト](https://shiyin.weibuilds.com/ja/)：製品説明、要件、FAQ。2026年12月25日に確認。',
          '[Shiyinのプライバシーポリシー](https://shiyin.weibuilds.com/ja/privacy/)：最終更新2026年12月23日。',
          '[Shiyinのリポジトリ](https://github.com/juinwei7/Shiyin)：README（既知の制限、データ表、ライセンス）とReleases。',
          '[リリースv6.4.2](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2)：2026年12月25日。',
          '[Shiyinの更新履歴](https://shiyin.weibuilds.com/ja/changelog/)：6.3.3から6.4.2。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Anarlogのレビュー](/ja/power-local-llm/anarlog-review)：オープンソースの議事録アプリ。',
          '[Meeting Transcriberのレビュー](/ja/power-local-llm/meeting-transcriber-review)：Macのメニューバー文字起こしアプリ。',
          '[MacWhisperのレビュー](/ja/power-local-llm/macwhisper-review)：MacとiPhoneのWhisper文字起こし。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。',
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
    title: 'Shiyin: autor cita 36% de erros em um teste em inglês',
    seoTitle: 'Shiyin: 36% de erros em teste em inglês, segundo o autor',
    intro: 'Shiyin (拾音) é um app gratuito e de código aberto de notas de reunião para Macs com Apple Silicon, feito por um desenvolvedor individual e descrito em seu [site oficial](https://shiyin.weibuilds.com/en/). Segundo o autor, ele grava reuniões sem bot, transcreve no seu computador e escreve notas com o resumidor que você escolher. O [README](https://github.com/juinwei7/Shiyin) traz testes de precisão do próprio app, incluindo cerca de 36% de erros por palavra em um trecho público de reunião em inglês. Esta análise se baseia no site, na política de privacidade e no repositório, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Shiyin.',
    metaDescription: 'Shiyin é um app gratuito e aberto de notas de reunião para Mac, com transcrição no próprio aparelho. O README cita 36% de erros em inglês; exige macOS 26.',
    twitterDescription: 'Shiyin transcreve reuniões no seu Mac, grátis e de código aberto. O README cita 36% de erros por palavra em inglês. Exige macOS 26.',
    audience: 'Usuários de Mac que querem transcrever reuniões localmente e precisam saber os requisitos, o que sai do computador e a precisão declarada pelo autor.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise Shiyin',
    targetKeywords: [
      'shiyin',
      'análise shiyin',
      '拾音 shiyin',
      'shiyin notas de reunião mac',
      'transcrição de reunião local mac',
      'shiyin ollama',
      'precisão shiyin',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Shiyin é um app gratuito e de código aberto de notas de reunião para Macs com Apple Silicon que grava, transcreve e distingue os participantes no próprio computador; existem versões para Windows e iPhone.** **O README cita cerca de 36% de erros por palavra em um trecho público de reunião em inglês, então teste primeiro com suas próprias gravações.**',
    quickAnswerTop: {
      pt: {
        question: 'O Shiyin transcreve reuniões localmente?',
        answer: 'No Mac e no Windows, sim, segundo a política de privacidade: gravação, transcrição e identificação de participantes rodam no seu computador e não precisam de internet. Para as notas, o texto da transcrição vai ao resumidor escolhido, a menos que você use um modelo local como Ollama ou LM Studio.',
        bullets: [
          'Exige macOS 26 e um chip M1 ou mais novo com 8 GB de RAM ou mais.',
          'O app é gratuito sob AGPL-3.0; existem planos opcionais do Shiyin Cloud.',
          'O app para iPhone transcreve em um servidor, não no telefone.',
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
        label: 'Antes de instalar o Shiyin',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Shiyin?',
        anchor: 'what-is-shiyin',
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
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem é',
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
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leia também',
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
            text: 'Shiyin é um app gratuito e de código aberto para Mac que grava reuniões, transcreve no seu computador e redige notas com decisões e tarefas.',
          },
          {
            type: 'plain-terms',
            text: 'Você aperta gravar, o app captura seu microfone e o outro lado da chamada e, ao parar, gera uma transcrição e notas em que um clique toca o áudio original.',
          },
        ],
        items: [
          'Manutenção: a versão 6.4.2 foi [publicada](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2) em 25 de dezembro de 2026, então não há aviso de projeto parado.',
          'Motor: segundo o README, whisper.cpp com o modelo Breeze ASR 25 por padrão; Qwen3-ASR, Whisper large-v3-turbo e o reconhecedor integrado do macOS são opções.',
          'Licença: AGPL-3.0; as versões até a 5.5.0 saíram sob MIT.',
          'Autor: um desenvolvedor individual; não há empresa nem país informados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tudo aqui vem do site do Shiyin, da política de privacidade e do repositório. A PromptQuorum não executou o Shiyin, então precisão, velocidade e facilidade de uso não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Shiyin',
        content: [
          '**Confira os números de precisão do próprio autor e o requisito de macOS 26 antes de depender do app em reuniões importantes.**',
        ],
        items: [
          'O que a página inicial não destaca: o [README](https://github.com/juinwei7/Shiyin) cita cerca de 36% de erros por palavra do modelo padrão em um trecho público de reunião em inglês com quatro pessoas e cerca de 29% de erros por caractere em uma reunião em chinês com seis pessoas gravada à distância; o autor acrescenta que gravações com notebook ou fone devem ir bem melhor.',
          'Limite: o app de Mac exige macOS 26 e Apple Silicon, e a transcrição ao vivo durante a gravação usa o reconhecedor do sistema, que ignora seu glossário.',
          'Cuidado: as notas são escritas pelo resumidor que você escolher, e Claude, ChatGPT, Gemini ou um endereço compatível com OpenAI recebem o texto da transcrição; os apps de Mac e Windows também enviam estatísticas de uso anônimas diárias, que podem ser desativadas ([política de privacidade](https://shiyin.weibuilds.com/en/privacy/)).',
          'Alternativas: [Anarlog](/pt/power-local-llm/anarlog-review), [Meeting Transcriber](/pt/power-local-llm/meeting-transcriber-review) ou [MacWhisper](/pt/power-local-llm/macwhisper-review), comparados abaixo.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Shiyin.',
      },
      overview: {
        id: 'what-is-shiyin',
        title: 'O que é o Shiyin?',
        content: [
          '**Shiyin é um app de notas de reunião para macOS que grava reuniões online ou presenciais, mostra uma transcrição ao vivo, transcreve de novo no seu Mac, identifica os participantes e redige notas.** As notas trazem resumo, decisões, tarefas e perguntas em aberto, cada uma ligada a um ponto da gravação. Segundo a [página inicial](https://shiyin.weibuilds.com/en/), nenhum bot entra na chamada, então Zoom, Meet e Teams funcionam capturando o microfone e o áudio do computador.',
          'O site o chama de projeto pessoal de código aberto. A interface existe em chinês tradicional, chinês simplificado e inglês, e as reuniões podem ser em chinês, inglês, japonês, cantonês ou coreano, com o coreano marcado como experimental no [README](https://github.com/juinwei7/Shiyin). Há também uma versão para Windows 11 e um app para iPhone; o do iPhone funciona de outro jeito, como descrito no fluxo de dados.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Shiyin é um download gratuito para Mac e Windows no site; o app para iPhone vem da App Store.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac',
            'Como obter': '[Baixar o Shiyin para Mac](https://shiyin.weibuilds.com/en/), DMG, macOS 26 ou mais novo, Apple Silicon',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[Baixar para Windows](https://shiyin.weibuilds.com/en/), Windows 11, x64 ou ARM',
          },
          {
            'Opção': 'iPhone',
            'Como obter': '[App Store](https://apps.apple.com/app/id6841512998), iOS 26 ou mais novo, processamento em um servidor',
          },
          {
            'Opção': 'Site',
            'Como obter': '[shiyin.weibuilds.com](https://shiyin.weibuilds.com/en/)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Política de privacidade do Shiyin](https://shiyin.weibuilds.com/en/privacy/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[juinwei7/Shiyin](https://github.com/juinwei7/Shiyin), AGPL-3.0',
          },
          {
            'Opção': 'Android',
            'Como obter': 'Nenhuma versão para Android é listada',
          },
        ],
        note: 'Segundo o site, o app de Mac é notarizado pela Apple, então o macOS pergunta uma vez se deve abri-lo. O [registro de alterações](https://shiyin.weibuilds.com/en/changelog/) lista a 6.4.2 como versão mais recente, de 25 de dezembro de 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O app de Mac exige um macOS recente e um chip Apple Silicon; os modelos são baixados no primeiro uso.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Sistema',
            'Segundo as fontes': 'macOS 26 ou mais novo, Apple Silicon (M1 ou mais novo); sem Macs Intel',
          },
          {
            Item: 'Memória',
            'Segundo as fontes': '8 GB ou mais; o README indica um pico de cerca de 2.9 GB na transcrição com identificação de participantes',
          },
          {
            Item: 'Espaço em disco',
            'Segundo as fontes': 'Cerca de 1.7 GB de modelos, mais cerca de 570 MB para japonês e coreano e cerca de 2.5 GB para cantonês',
          },
          {
            Item: 'Ferramenta de notas',
            'Segundo as fontes': 'Claude Code, Codex CLI, uma chave de API, um endereço compatível com OpenAI ou nenhuma',
          },
          {
            Item: 'Internet',
            'Segundo as fontes': 'Para baixar modelos e escrever notas; não para gravar nem transcrever',
          },
          {
            Item: 'Windows',
            'Segundo as fontes': 'Windows 11, x64 ou ARM',
          },
        ],
        note: 'As gravações ocupam cerca de 10 a 30 MB por hora, segundo o README.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site ou do README; nada foi testado aqui.**',
        ],
        items: [
          '**Gravação.** Captura o microfone, o áudio do computador ou ambos, de modo que o outro lado de uma chamada online também é gravado, com transcrição ao vivo na tela.',
          '**Transcrição no computador.** Ao parar, o Mac transcreve de novo, por padrão com whisper.cpp e o modelo Breeze ASR 25.',
          '**Participantes.** A identificação de participantes usa o FluidAudio e as impressões de voz ficam no banco de dados local.',
          '**Notas.** Resumo, decisões, tarefas e perguntas em aberto com marcas de tempo que saltam para o áudio; nomes incertos viram perguntas que você pode responder.',
          '**Notas locais.** Se a configuração compatível com OpenAI apontar para Ollama ou LM Studio no mesmo Mac, a escrita das notas fica na máquina e não precisa de chave.',
          '**Exportação e ferramentas.** Arquivos Markdown, PDF, Word e de legendas, mais uma conexão MCP opcional que permite a ferramentas como Claude Code ler reuniões, somente leitura por padrão.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**No Mac e no Windows, a [política de privacidade](https://shiyin.weibuilds.com/en/privacy/) diz que gravações, transcrições, notas e impressões de voz ficam no seu computador e que o autor não consegue acessá-las.** Transcrição, identificação de participantes e transcrição ao vivo rodam localmente. Ao escrever as notas, o texto necessário vai direto do seu computador ao provedor escolhido; "Não resumir" não envia nada.',
          'O app para iPhone é diferente: a transcrição final e as notas são feitas por um servidor, o Shiyin Cloud ou um servidor da empresa, e só depois de você entrar na conta e ativar o processamento na nuvem. O Shiyin Cloud é opcional; segundo a política, a transcrição roda em servidores em Taiwan e as gravações são apagadas depois. Os apps de Mac e Windows enviam estatísticas de uso anônimas diárias, sem conteúdo de reuniões, que podem ser desativadas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do autor e a tabela de dados do README, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do app. A política não informa endereço de empresa nem país.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Usuários de Mac com macOS 26 e Apple Silicon** que querem transcrições e notas sem enviar gravações.',
          '**Quem já usa Claude, ChatGPT ou uma configuração local com Ollama ou LM Studio** e quer um único app para transformar gravações em notas estruturadas.',
          '**Falantes de chinês, japonês ou inglês**, porque o autor publica testes para esses idiomas.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão no seu áudio.** As taxas de erro vêm de testes do próprio autor com gravações públicas; a PromptQuorum não transcreveu nada.',
          '**Qualidade das notas locais.** Notas escritas via Ollama ou LM Studio não foram testadas, e a qualidade depende do modelo que você rodar.',
          '**Tráfego de rede.** A afirmação de que gravar e transcrever nunca vai à internet não foi verificada inspecionando o tráfego.',
          '**Autor e localização.** A política de privacidade fala do trabalho de um desenvolvedor individual e cita servidores em Taiwan para a opção na nuvem, mas sem endereço; por isso nenhum país foi atribuído.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'O que é',
          'Escolha quando',
        ],
        rows: [
          {
            Ferramenta: '[Anarlog](/pt/power-local-llm/anarlog-review)',
            'O que é': 'Bloco de notas de reuniões de código aberto para Mac, Windows e Linux',
            'Escolha quando': 'você quer um bloco de notas sem bot em mais de um sistema',
          },
          {
            Ferramenta: '[Meeting Transcriber](/pt/power-local-llm/meeting-transcriber-review)',
            'O que é': 'Transcritor com licença MIT na barra de menus do Mac',
            'Escolha quando': 'você prefere uma ferramenta pequena de barra de menus',
          },
          {
            Ferramenta: '[MacWhisper](/pt/power-local-llm/macwhisper-review)',
            'O que é': 'App de transcrição com Whisper para Mac, iPhone e iPad',
            'Escolha quando': 'você transcreve principalmente arquivos, não reuniões',
          },
        ],
        note: 'Confira preço, licença e plataformas atuais na página de cada projeto; nenhum deles foi testado contra o Shiyin.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Shiyin é gratuito?',
            a: 'O app de desktop é gratuito e de código aberto sob AGPL-3.0. As notas usam seu próprio plano ou chave do Claude, ChatGPT ou Gemini, ou um modelo local; o Shiyin Cloud opcional tem um plano gratuito e planos pagos na [página de preços](https://shiyin.weibuilds.com/en/pricing/).',
          },
          {
            q: 'Quais idiomas ele aceita?',
            a: 'As reuniões podem ser em chinês, inglês, japonês, cantonês ou coreano (o coreano é experimental). O app em si aparece em chinês tradicional, chinês simplificado ou inglês; o README lista as interfaces em japonês e coreano como ainda indisponíveis.',
          },
          {
            q: 'Roda em um Mac Intel?',
            a: 'Não. O site diz que o Shiyin exige Apple Silicon e macOS 26 ou mais novo porque a transcrição roda um modelo no Mac; em um computador Intel, a versão para Windows exige Windows 11.',
          },
          {
            q: 'Pode funcionar totalmente offline?',
            a: 'Segundo o README, sim: escolha "Não resumir" e desative as estatísticas de uso. Um endereço local do Ollama ou LM Studio também mantém a escrita das notas no Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Shiyin é uma tentativa recente, ativa e de código aberto de ter notas de reunião privadas no Mac, com requisitos claros e números de precisão incomumente francos no README. Em contrapartida, exige macOS 26, o README traz as taxas de erro do próprio autor com áudio de reuniões, o app para iPhone depende de um servidor e a PromptQuorum não testou nada. Serve a quem tem Apple Silicon e consegue verificar as transcrições com as próprias gravações; quem precisa de conformidade documentada deve esperar testes independentes.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Shiyin](https://shiyin.weibuilds.com/en/), descrição do produto, requisitos e perguntas frequentes, lido em 25 de dezembro de 2026.',
          '[Política de privacidade do Shiyin](https://shiyin.weibuilds.com/en/privacy/), atualizada pela última vez em 23 de dezembro de 2026.',
          '[Repositório do Shiyin](https://github.com/juinwei7/Shiyin), README (limites conhecidos, tabela de dados, licença) e Releases.',
          '[Versão v6.4.2](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2), 25 de dezembro de 2026.',
          '[Registro de alterações do Shiyin](https://shiyin.weibuilds.com/en/changelog/), versões 6.3.3 a 6.4.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Anarlog](/pt/power-local-llm/anarlog-review), um bloco de notas de reuniões de código aberto.',
          '[Análise do Meeting Transcriber](/pt/power-local-llm/meeting-transcriber-review), um transcritor para a barra de menus do Mac.',
          '[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review), transcrição com Whisper no Mac e no iPhone.',
          '[Diretório de software de IA local](/pt/directory), mais ferramentas de IA local.',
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
    title: 'Shiyin: المطوّر يذكر 36% أخطاء كلمات في اختبار إنجليزي',
    seoTitle: 'Shiyin: 36% أخطاء كلمات في اختبار إنجليزي حسب مطوّره',
    intro: 'Shiyin (拾音) تطبيق مجاني ومفتوح المصدر لتدوين ملاحظات الاجتماعات على أجهزة Mac بمعالج Apple Silicon، من تطوير مطوّر فرد، وهو موصوف في [موقعه الرسمي](https://shiyin.weibuilds.com/en/). بحسب المطوّر، يسجّل الاجتماعات دون بوت، وينسخها نصيًا على حاسوبك، ويكتب الملاحظات بأداة تلخيص تختارها. يعرض [README](https://github.com/juinwei7/Shiyin) اختبارات دقة أجراها المطوّر نفسه، منها نحو 36% أخطاء كلمات في مقطع علني من اجتماع بالإنجليزية. تستند هذه المراجعة إلى الموقع وسياسة الخصوصية والمستودع، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Shiyin ولم تختبره.',
    metaDescription: 'Shiyin تطبيق مجاني ومفتوح المصدر لملاحظات الاجتماعات على Mac مع نسخ نصي على الجهاز. يذكر README نحو 36% أخطاء بالإنجليزية؛ يتطلب macOS 26.',
    twitterDescription: 'Shiyin ينسخ اجتماعاتك نصيًا على Mac، مجانًا ومفتوح المصدر. يذكر README نحو 36% أخطاء كلمات بالإنجليزية. يتطلب macOS 26.',
    audience: 'مستخدمو Mac الراغبون في نسخ الاجتماعات محليًا ويحتاجون إلى معرفة المتطلبات وما يغادر الحاسوب ومستوى الدقة الذي يذكره المطوّر.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Shiyin',
    targetKeywords: [
      'shiyin',
      'مراجعة shiyin',
      '拾音 shiyin',
      'shiyin ملاحظات اجتماعات mac',
      'نسخ الاجتماعات محليًا على mac',
      'shiyin ollama',
      'دقة shiyin',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Shiyin تطبيق مجاني ومفتوح المصدر لملاحظات الاجتماعات على أجهزة Mac بمعالج Apple Silicon، يسجّل وينسخ ويميّز المتحدثين على الحاسوب نفسه؛ وتوجد نسخ لنظام Windows وiPhone.** **يذكر README نحو 36% أخطاء كلمات في مقطع علني من اجتماع بالإنجليزية، لذا جرّبه أولًا على تسجيلاتك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل ينسخ Shiyin الاجتماعات محليًا؟',
        answer: 'على Mac وWindows نعم، بحسب سياسة الخصوصية: التسجيل والنسخ النصي وتمييز المتحدثين تعمل على حاسوبك ولا تحتاج إلى الإنترنت. أما الملاحظات فيُرسل نص النسخ إلى أداة التلخيص التي تختارها، إلا إذا استخدمت نموذجًا محليًا مثل Ollama أو LM Studio.',
        bullets: [
          'يتطلب macOS 26 ومعالج M1 أو أحدث وذاكرة 8 GB أو أكثر.',
          'التطبيق مجاني بترخيص AGPL-3.0؛ وتوجد خطط اختيارية لـ Shiyin Cloud.',
          'تطبيق iPhone ينسخ على خادم وليس على الهاتف.',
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
        label: 'قبل تثبيت Shiyin',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Shiyin؟',
        anchor: 'what-is-shiyin',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات المؤكَّدة في المصادر',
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
            text: 'Shiyin تطبيق Mac مجاني ومفتوح المصدر يسجّل الاجتماعات وينسخها على حاسوبك ويصوغ ملاحظات تتضمن القرارات والمهام.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط على التسجيل فيلتقط التطبيق الميكروفون والطرف الآخر من المكالمة، وعند الإيقاف ينتج نسخًا نصيًا وملاحظات يتيح النقر عليها سماع الصوت الأصلي.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 6.4.2 [في](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2) 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'المحرّك: بحسب README يستخدم افتراضيًا whisper.cpp مع نموذج Breeze ASR 25؛ وتتوفر خيارات Qwen3-ASR وWhisper large-v3-turbo ومُعرِّف macOS المدمج.',
          'الترخيص: AGPL-3.0؛ وصدرت الإصدارات حتى 5.5.0 بترخيص MIT.',
          'المطوّر: فرد؛ لا يُذكر اسم شركة ولا بلد.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'كل ما هنا مأخوذ من موقع Shiyin وسياسة الخصوصية والمستودع. لم تشغّل PromptQuorum التطبيق، لذا لم تُقيَّم الدقة ولا السرعة ولا سهولة الاستخدام.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Shiyin',
        content: [
          '**تحقق من أرقام الدقة التي نشرها المطوّر نفسه ومن متطلب macOS 26 قبل الاعتماد عليه في اجتماعات مهمة.**',
        ],
        items: [
          'ما لا تبرزه الصفحة الرئيسية: يذكر [README](https://github.com/juinwei7/Shiyin) نحو 36% أخطاء كلمات للنموذج الافتراضي في مقطع علني من اجتماع بالإنجليزية بأربعة أشخاص، ونحو 29% أخطاء أحرف في اجتماع بالصينية بستة أشخاص سُجّل عن بُعد؛ ويضيف المطوّر أن التسجيل بحاسوب محمول أو سماعة رأس يُفترض أن يكون أفضل بكثير.',
          'قيد: تطبيق Mac يتطلب macOS 26 وApple Silicon، والنص المباشر أثناء التسجيل يستخدم مُعرِّف النظام الذي يتجاهل قاموس المصطلحات.',
          'تنبيه: الملاحظات تكتبها أداة التلخيص التي تختارها، وتتلقى Claude أو ChatGPT أو Gemini أو عنوان متوافق مع OpenAI نص النسخ؛ كما ترسل تطبيقات Mac وWindows إحصاءات استخدام مجهولة يوميًا يمكن إيقافها ([سياسة الخصوصية](https://shiyin.weibuilds.com/en/privacy/)).',
          'البدائل: [Anarlog](/ar/power-local-llm/anarlog-review) أو [Meeting Transcriber](/ar/power-local-llm/meeting-transcriber-review) أو [MacWhisper](/ar/power-local-llm/macwhisper-review)، ونقارنها أدناه.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Shiyin ولم تختبره.',
      },
      overview: {
        id: 'what-is-shiyin',
        title: 'ما هو Shiyin؟',
        content: [
          '**Shiyin تطبيق ملاحظات اجتماعات لنظام macOS يسجّل الاجتماعات عبر الإنترنت أو الحضورية، ويعرض نصًا مباشرًا، ثم ينسخ مجددًا على جهاز Mac، ويميّز المتحدثين ويصوغ الملاحظات.** تتضمن الملاحظات ملخصًا وقرارات ومهامًا وأسئلة مفتوحة، كل منها مرتبط بنقطة في التسجيل. بحسب [الصفحة الرئيسية](https://shiyin.weibuilds.com/en/) لا ينضم أي بوت إلى المكالمة، فتعمل Zoom وMeet وTeams عبر التقاط الميكروفون وصوت الحاسوب.',
          'يصفه الموقع بأنه مشروع شخصي مفتوح المصدر. تتوفر الواجهة بالصينية التقليدية والمبسّطة والإنجليزية، ويمكن أن تكون الاجتماعات بالصينية أو الإنجليزية أو اليابانية أو الكانتونية أو الكورية، والكورية موسومة بأنها تجريبية في [README](https://github.com/juinwei7/Shiyin). كما توجد نسخة لنظام Windows 11 وتطبيق iPhone؛ ويعمل تطبيق iPhone بطريقة مختلفة كما يوضح قسم تدفق البيانات.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**يُنزَّل Shiyin مجانًا لنظامي Mac وWindows من موقعه، ويأتي تطبيق iPhone من App Store.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Mac',
            'طريقة الحصول': '[تنزيل Shiyin لنظام Mac](https://shiyin.weibuilds.com/en/)، DMG، macOS 26 أو أحدث، Apple Silicon',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': '[تنزيل نسخة Windows](https://shiyin.weibuilds.com/en/)، Windows 11، x64 أو ARM',
          },
          {
            'الخيار': 'iPhone',
            'طريقة الحصول': '[App Store](https://apps.apple.com/app/id6841512998)، iOS 26 أو أحدث، المعالجة على خادم',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[shiyin.weibuilds.com](https://shiyin.weibuilds.com/en/)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[سياسة خصوصية Shiyin](https://shiyin.weibuilds.com/en/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[juinwei7/Shiyin](https://github.com/juinwei7/Shiyin)، AGPL-3.0',
          },
          {
            'الخيار': 'Android',
            'طريقة الحصول': 'لا توجد نسخة Android مُدرجة',
          },
        ],
        note: 'بحسب الموقع، تطبيق Mac موثَّق (notarized) من Apple، لذا يسأل macOS مرة واحدة عن فتحه. يذكر [سجل التغييرات](https://shiyin.weibuilds.com/en/changelog/) أحدث إصدار 6.4.2 بتاريخ 25 ديسمبر 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يتطلب تطبيق Mac نظام macOS حديثًا ومعالج Apple Silicon؛ وتُنزَّل النماذج عند أول استخدام.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'النظام',
            'ما تقوله المصادر': 'macOS 26 أو أحدث، Apple Silicon (M1 أو أحدث)؛ لا يعمل على Mac بمعالج Intel',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': '8 GB أو أكثر؛ يذكر README ذروة نحو 2.9 GB للنسخ مع تمييز المتحدثين',
          },
          {
            'البند': 'مساحة القرص',
            'ما تقوله المصادر': 'نحو 1.7 GB للنماذج، وإضافة نحو 570 MB لليابانية والكورية ونحو 2.5 GB للكانتونية',
          },
          {
            'البند': 'أداة الملاحظات',
            'ما تقوله المصادر': 'Claude Code أو Codex CLI أو مفتاح API أو عنوان متوافق مع OpenAI أو بدون أداة',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'لتنزيل النماذج وكتابة الملاحظات؛ وليس للتسجيل أو النسخ',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'Windows 11، x64 أو ARM',
          },
        ],
        note: 'تشغل التسجيلات نحو 10 إلى 30 MB في الساعة بحسب README.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات المؤكَّدة في المصادر',
        content: [
          '**كل ما يلي مأخوذ من الموقع أو README؛ ولم يُختبر أي منه هنا.**',
        ],
        items: [
          '**التسجيل.** يلتقط الميكروفون أو صوت الحاسوب أو الاثنين معًا، فيُسجَّل الطرف الآخر من المكالمات عبر الإنترنت، مع نص مباشر على الشاشة.',
          '**النسخ على الحاسوب.** بعد الإيقاف ينسخ Mac مجددًا، افتراضيًا بواسطة whisper.cpp ونموذج Breeze ASR 25.',
          '**المتحدثون.** يعمل تمييز المتحدثين عبر FluidAudio، وتبقى البصمات الصوتية في قاعدة البيانات المحلية.',
          '**الملاحظات.** ملخص وقرارات ومهام وأسئلة مفتوحة مع طوابع زمنية تنقلك إلى الصوت؛ وتتحول الأسماء غير المؤكدة إلى أسئلة يمكنك الإجابة عنها.',
          '**ملاحظات محلية.** إذا وجّهت إعداد OpenAI المتوافق إلى Ollama أو LM Studio على نفس الجهاز بقيت كتابة الملاحظات عليه ولم تحتج إلى مفتاح.',
          '**التصدير والأدوات.** ملفات Markdown وPDF وWord وملفات ترجمة، إضافة إلى اتصال MCP اختياري يتيح لأدوات مثل Claude Code قراءة الاجتماعات، للقراءة فقط افتراضيًا.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**على Mac وWindows تقول [سياسة الخصوصية](https://shiyin.weibuilds.com/en/privacy/) إن التسجيلات والنصوص والملاحظات والبصمات الصوتية تُخزَّن على حاسوبك وإن المطوّر لا يستطيع الوصول إليها.** يعمل النسخ وتمييز المتحدثين والنص المباشر محليًا. عند كتابة الملاحظات ينتقل النص اللازم من حاسوبك مباشرة إلى المزوّد الذي اخترته؛ واختيار «عدم التلخيص» لا يرسل شيئًا.',
          'تطبيق iPhone مختلف: النسخ النهائي والملاحظات يتولاهما خادم، إما Shiyin Cloud أو خادم شركة، ولا يحدث ذلك إلا بعد تسجيل الدخول وتفعيل المعالجة السحابية. Shiyin Cloud اختياري؛ وبحسب السياسة يجري نسخه على خوادم في تايوان وتُحذف التسجيلات بعد ذلك. ترسل تطبيقات Mac وWindows إحصاءات استخدام مجهولة يوميًا دون محتوى الاجتماعات، ويمكن إيقافها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه إفادات من المطوّر وجدول البيانات في README وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للتطبيق. ولا تذكر السياسة عنوان شركة ولا بلدًا.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Mac بنظام macOS 26 ومعالج Apple Silicon** الذين يريدون نصوصًا وملاحظات دون رفع التسجيلات.',
          '**من يستخدمون Claude أو ChatGPT أو إعداد Ollama أو LM Studio محليًا** ويريدون تطبيقًا واحدًا يحوّل التسجيلات إلى ملاحظات منظمة.',
          '**المتحدثون بالصينية أو اليابانية أو الإنجليزية**، لأن المطوّر ينشر اختبارات لهذه اللغات.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة على صوتك.** نسب الخطأ من اختبارات المطوّر نفسه على تسجيلات علنية؛ ولم تنسخ PromptQuorum شيئًا.',
          '**جودة الملاحظات المحلية.** لم تُختبر الملاحظات المكتوبة عبر Ollama أو LM Studio، وتعتمد الجودة على النموذج الذي تشغّله.',
          '**حركة الشبكة.** لم يُتحقق من أن التسجيل والنسخ لا يتصلان بالإنترنت أبدًا بفحص حركة الشبكة.',
          '**المطوّر والموقع.** تصف سياسة الخصوصية Shiyin بأنه عمل مطوّر فرد وتذكر خوادم في تايوان للخيار السحابي دون عنوان؛ لذلك لم يُنسب بلد.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'ما هي',
          'اخترها عندما',
        ],
        rows: [
          {
            'الأداة': '[Anarlog](/ar/power-local-llm/anarlog-review)',
            'ما هي': 'دفتر ملاحظات اجتماعات مفتوح المصدر لأنظمة Mac وWindows وLinux',
            'اخترها عندما': 'تريد دفتر ملاحظات بلا بوت على أكثر من نظام',
          },
          {
            'الأداة': '[Meeting Transcriber](/ar/power-local-llm/meeting-transcriber-review)',
            'ما هي': 'أداة نسخ بترخيص MIT في شريط قوائم Mac',
            'اخترها عندما': 'تفضّل أداة صغيرة في شريط القوائم',
          },
          {
            'الأداة': '[MacWhisper](/ar/power-local-llm/macwhisper-review)',
            'ما هي': 'تطبيق نسخ بـ Whisper لأجهزة Mac وiPhone وiPad',
            'اخترها عندما': 'تنسخ ملفات صوتية في الغالب لا اجتماعات',
          },
        ],
        note: 'تحقق من السعر والترخيص والمنصات الحالية في صفحة كل مشروع؛ ولم يُختبر أي منها مقابل Shiyin.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Shiyin مجاني؟',
            a: 'تطبيق سطح المكتب مجاني ومفتوح المصدر بترخيص AGPL-3.0. تستخدم الملاحظات اشتراكك أو مفتاحك في Claude أو ChatGPT أو Gemini أو نموذجًا محليًا؛ ولـ Shiyin Cloud الاختياري خطة مجانية وخطط مدفوعة في [صفحة الأسعار](https://shiyin.weibuilds.com/en/pricing/).',
          },
          {
            q: 'ما اللغات التي يدعمها؟',
            a: 'يمكن أن تكون الاجتماعات بالصينية أو الإنجليزية أو اليابانية أو الكانتونية أو الكورية (الكورية تجريبية). وتظهر واجهة التطبيق بالصينية التقليدية أو المبسّطة أو الإنجليزية؛ ويذكر README أن الواجهتين اليابانية والكورية غير متاحتين بعد.',
          },
          {
            q: 'هل يعمل على Mac بمعالج Intel؟',
            a: 'لا. يقول الموقع إن Shiyin يتطلب Apple Silicon وmacOS 26 أو أحدث لأن النسخ يشغّل نموذجًا على Mac؛ وعلى حاسوب Intel تتطلب نسخة Windows نظام Windows 11.',
          },
          {
            q: 'هل يعمل دون اتصال تمامًا؟',
            a: 'بحسب README نعم: اختر «عدم التلخيص» وأوقف إحصاءات الاستخدام. كما أن عنوان Ollama أو LM Studio المحلي يُبقي كتابة الملاحظات على Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Shiyin محاولة حديثة ومحدَّثة باستمرار ومفتوحة المصدر لملاحظات اجتماعات خاصة على Mac، بمتطلبات واضحة وأرقام دقة صريحة على غير المعتاد في README. في المقابل يتطلب macOS 26، ويعرض README نسب الخطأ التي قاسها المطوّر نفسه على صوت اجتماعات، ويعتمد تطبيق iPhone على خادم، ولم تختبر PromptQuorum أيًا من ذلك. يناسب أصحاب Apple Silicon القادرين على التحقق من النصوص على تسجيلاتهم؛ ومن يحتاج إلى امتثال موثَّق فالأفضل أن ينتظر اختبارات مستقلة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Shiyin](https://shiyin.weibuilds.com/en/)، وصف المنتج والمتطلبات والأسئلة الشائعة، قُرئ في 25 ديسمبر 2026.',
          '[سياسة خصوصية Shiyin](https://shiyin.weibuilds.com/en/privacy/)، آخر تحديث 23 ديسمبر 2026.',
          '[مستودع Shiyin](https://github.com/juinwei7/Shiyin)، README (القيود المعروفة وجدول البيانات والترخيص) وReleases.',
          '[الإصدار v6.4.2](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2)، 25 ديسمبر 2026.',
          '[سجل تغييرات Shiyin](https://shiyin.weibuilds.com/en/changelog/)، الإصدارات من 6.3.3 إلى 6.4.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Anarlog](/ar/power-local-llm/anarlog-review)، دفتر ملاحظات اجتماعات مفتوح المصدر.',
          '[مراجعة Meeting Transcriber](/ar/power-local-llm/meeting-transcriber-review)، أداة نسخ في شريط قوائم Mac.',
          '[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review)، نسخ Whisper على Mac وiPhone.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)، المزيد من أدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Shiyin：作者称英语测试中单词错误率约36%',
    seoTitle: 'Shiyin：作者称英语测试中单词错误率约36%',
    intro: 'Shiyin（拾音）是面向 Apple Silicon Mac 的免费开源会议纪要应用，由个人开发者制作，详见其[官方网站](https://shiyin.weibuilds.com/)。据作者介绍，它无需机器人入会即可录音，在你的电脑上转写，并用你选择的摘要工具生成纪要。其 [README](https://github.com/juinwei7/Shiyin) 公布了自己的准确率测试，其中英语公开会议片段的单词错误率约为 36%。本评测基于 2026 年 12 月 25 日查阅的官网、隐私政策和代码仓库；PromptQuorum 没有安装或测试过 Shiyin。',
    metaDescription: 'Shiyin 是免费开源的 Mac 会议纪要应用，在设备上转写。README 称英语会议单词错误率约 36%；需要 macOS 26 和 Apple Silicon。',
    twitterDescription: 'Shiyin 在你的 Mac 上转写会议，免费开源。README 称英语单词错误率约 36%。需要 macOS 26。',
    audience: '想在本地转写会议的 Mac 用户，需要了解系统要求、哪些数据会离开电脑，以及作者公布的准确率。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Shiyin 评测',
    targetKeywords: [
      'shiyin',
      'shiyin 评测',
      '拾音 shiyin',
      'shiyin 会议纪要 mac',
      'mac 本地会议转写',
      'shiyin ollama',
      'shiyin 准确率',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Shiyin 是面向 Apple Silicon Mac 的免费开源会议纪要应用，在电脑本机完成录音、转写和说话人区分；另有 Windows 和 iPhone 版本。** **README 称英语公开会议片段的单词错误率约为 36%，请先用你自己的录音试用。**',
    quickAnswerTop: {
      zh: {
        question: 'Shiyin 能在本地转写会议吗？',
        answer: '在 Mac 和 Windows 上可以，据其隐私政策：录音、转写和说话人识别都在你的电脑上运行，不需要联网。生成纪要时，转写文本会发送给你选择的摘要工具，除非你使用 Ollama 或 LM Studio 等本地模型。',
        bullets: [
          '需要 macOS 26，以及 M1 或更新的芯片和 8 GB 以上内存。',
          '应用免费，采用 AGPL-3.0；另有可选的 Shiyin Cloud 套餐。',
          'iPhone 版在服务器上转写，而不是在手机上。',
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
        label: '安装 Shiyin 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Shiyin 是什么',
        anchor: 'what-is-shiyin',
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
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '未能核实的内容',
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
        label: '延伸阅读',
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
            text: 'Shiyin 是一款免费开源的 Mac 应用，可录制会议、在你的电脑上转写，并生成包含决议和待办事项的纪要。',
          },
          {
            type: 'plain-terms',
            text: '按下录音后，应用会采集你的麦克风和通话另一端的声音；停止后生成转写和纪要，点击即可听到原始音频。',
          },
        ],
        items: [
          '维护情况：6.4.2 版已于 2026 年 12 月 25 日[发布](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2)，因此无需显示停止维护警告。',
          '引擎：据 README，默认使用 whisper.cpp 和 Breeze ASR 25 模型；也可选 Qwen3-ASR、Whisper large-v3-turbo 和 macOS 内置识别。',
          '许可证：AGPL-3.0；5.5.0 及以前的版本采用 MIT。',
          '作者：个人开发者；未说明公司名称或所在国家。',
        ],
        callouts: [
          {
            type: 'note',
            text: '此处内容均来自 Shiyin 的官网、隐私政策和代码仓库。PromptQuorum 没有运行过 Shiyin，因此未评估准确率、速度和易用性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Shiyin 之前',
        content: [
          '**在把它用于重要会议之前，请先核对作者自己公布的准确率数据和 macOS 26 的要求。**',
        ],
        items: [
          '首页没有突出的内容：[README](https://github.com/juinwei7/Shiyin) 称默认模型在 4 人英语公开会议片段上的单词错误率约为 36%，在远程录音的 6 人中文会议上的字错误率约为 29%；作者补充说，用笔记本或耳机收音的会议应该好得多。',
          '限制：Mac 版需要 macOS 26 和 Apple Silicon，录音时的实时转写使用系统自带识别，不使用你的词汇表。',
          '注意：纪要由你选择的摘要工具生成，Claude、ChatGPT、Gemini 或兼容 OpenAI 的地址会收到转写文本；Mac 和 Windows 版还会每天发送匿名使用统计，可以关闭（[隐私政策](https://shiyin.weibuilds.com/privacy/)）。',
          '替代方案：[Anarlog](/zh/power-local-llm/anarlog-review)、[Meeting Transcriber](/zh/power-local-llm/meeting-transcriber-review) 或 [MacWhisper](/zh/power-local-llm/macwhisper-review)，下文有比较。',
        ],
        note: '阅读于 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 Shiyin。',
      },
      overview: {
        id: 'what-is-shiyin',
        title: 'Shiyin 是什么',
        content: [
          '**Shiyin 是一款 macOS 会议纪要应用，可录制线上或线下会议，显示实时转写，停止后在你的 Mac 上再次转写、区分说话人并生成纪要草稿。** 纪要包含摘要、决议、待办事项和未决问题，每一条都链接到录音中的对应位置。据[首页](https://shiyin.weibuilds.com/)介绍，不会有机器人加入通话，通过采集麦克风和电脑声音即可用于 Zoom、Meet 和 Teams。',
          '官网称其为个人开源项目。界面支持繁体中文、简体中文和英文，会议语言可以是中文、英文、日文、粤语或韩文，其中韩文在 [README](https://github.com/juinwei7/Shiyin) 中标注为实验性。另有 Windows 11 版和 iPhone 应用；iPhone 应用的工作方式不同，见数据流向一节。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Shiyin 的 Mac 和 Windows 版可从官网免费下载，iPhone 应用来自 App Store。**',
        ],
        columns: [
          '项目',
          '获取途径',
        ],
        rows: [
          {
            '项目': 'Mac',
            '获取途径': '[下载 Mac 版 Shiyin](https://shiyin.weibuilds.com/)，DMG，macOS 26 或更高，Apple Silicon',
          },
          {
            '项目': 'Windows',
            '获取途径': '[下载 Windows 版](https://shiyin.weibuilds.com/)，Windows 11，x64 或 ARM',
          },
          {
            '项目': 'iPhone',
            '获取途径': '[App Store](https://apps.apple.com/app/id6841512998)，iOS 26 或更高，由服务器处理',
          },
          {
            '项目': '官网',
            '获取途径': '[shiyin.weibuilds.com](https://shiyin.weibuilds.com/)',
          },
          {
            '项目': '隐私政策',
            '获取途径': '[Shiyin 隐私政策](https://shiyin.weibuilds.com/privacy/)',
          },
          {
            '项目': '源代码',
            '获取途径': '[juinwei7/Shiyin](https://github.com/juinwei7/Shiyin)，AGPL-3.0',
          },
          {
            '项目': 'Android',
            '获取途径': '未列出 Android 版本',
          },
        ],
        note: '据官网，Mac 版已通过 Apple 公证，因此 macOS 会在首次打开时询问一次。[更新日志](https://shiyin.weibuilds.com/changelog/)列出的最新版本是 2026 年 12 月 25 日的 6.4.2。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**Mac 版需要较新的 macOS 和 Apple Silicon 芯片；模型在首次使用时下载。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '系统',
            '来源说明': 'macOS 26 或更高，Apple Silicon（M1 或更新）；不支持 Intel Mac',
          },
          {
            '项目': '内存',
            '来源说明': '8 GB 或以上；README 给出带说话人识别的转写峰值约 2.9 GB',
          },
          {
            '项目': '磁盘空间',
            '来源说明': '模型约 1.7 GB，日语和韩语另需约 570 MB，粤语另需约 2.5 GB',
          },
          {
            '项目': '纪要工具',
            '来源说明': 'Claude Code、Codex CLI、API 密钥、兼容 OpenAI 的地址，或不使用',
          },
          {
            '项目': '网络',
            '来源说明': '下载模型和生成纪要时需要；录音和转写不需要',
          },
          {
            '项目': 'Windows',
            '来源说明': 'Windows 11，x64 或 ARM',
          },
        ],
        note: '据 README，录音每小时约占 10 至 30 MB。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下内容均来自官网或 README，此处均未测试。**',
        ],
        items: [
          '**录音。** 可采集麦克风、电脑声音或两者，因此也能录下线上通话的另一端，屏幕上显示实时转写。',
          '**电脑上转写。** 停止后 Mac 会再次转写，默认使用 whisper.cpp 和 Breeze ASR 25 模型。',
          '**说话人。** 说话人识别使用 FluidAudio，声纹保存在本地数据库中。',
          '**纪要。** 包含摘要、决议、待办事项和未决问题，并带有可跳转到音频的时间戳；不确定的姓名会变成可回答的问题。',
          '**本地纪要。** 把兼容 OpenAI 的设置指向同一台 Mac 上的 Ollama 或 LM Studio，纪要生成也留在本机，且不需要密钥。',
          '**导出与工具。** 可导出 Markdown、PDF、Word 和字幕文件，另有可选的 MCP 连接，让 Claude Code 等工具读取会议，默认只读。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**在 Mac 和 Windows 上，[隐私政策](https://shiyin.weibuilds.com/privacy/)称录音、转写、纪要和声纹保存在你的电脑上，作者无法访问。** 转写、说话人识别和实时转写都在本地运行。生成纪要时，所需文本从你的电脑直接发送给你选择的服务商；选择“不整理”则不发送任何内容。',
          'iPhone 应用不同：最终转写和纪要由服务器完成，即 Shiyin Cloud 或公司服务器，且仅在你登录并开启云端处理后才会发生。Shiyin Cloud 是可选的；据政策，其转写在台湾的服务器上进行，录音处理后删除。Mac 和 Windows 版每天发送不含会议内容的匿名使用统计，可以关闭。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是作者的说明和 README 中的数据表，不是审计结果。PromptQuorum 没有检查该应用的网络流量。政策中没有写明公司地址或国家。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**使用 macOS 26 和 Apple Silicon 的 Mac 用户**，希望不上传录音就得到转写和纪要。',
          '**已经在用 Claude、ChatGPT，或本地 Ollama、LM Studio 的人**，想用一个应用把录音变成结构化纪要。',
          '**使用中文、日语或英语的人**，因为作者公布了这些语言的测试结果。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**在你自己音频上的准确率。** 错误率来自作者用公开录音做的自测；PromptQuorum 没有转写任何内容。',
          '**本地纪要的质量。** 通过 Ollama 或 LM Studio 生成的纪要未经测试，质量取决于你运行的模型。',
          '**网络流量。** 录音和转写绝不联网的说法，没有通过检查网络流量来验证。',
          '**作者与所在地。** 隐私政策称 Shiyin 是个人开发者的作品，并提到云端选项使用台湾服务器，但没有地址，因此未指定国家。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '工具',
          '定位',
          '适用场景',
        ],
        rows: [
          {
            '工具': '[Anarlog](/zh/power-local-llm/anarlog-review)',
            '定位': '适用于 Mac、Windows 和 Linux 的开源会议笔记应用',
            '适用场景': '想在多个系统上使用无机器人的笔记时',
          },
          {
            '工具': '[Meeting Transcriber](/zh/power-local-llm/meeting-transcriber-review)',
            '定位': 'MIT 许可的 Mac 菜单栏转写工具',
            '适用场景': '喜欢小巧的菜单栏工具时',
          },
          {
            '工具': '[MacWhisper](/zh/power-local-llm/macwhisper-review)',
            '定位': '适用于 Mac、iPhone 和 iPad 的 Whisper 转写应用',
            '适用场景': '主要转写音频文件而非会议时',
          },
        ],
        note: '请在各项目自己的页面核对最新价格、许可证和平台；以上均未与 Shiyin 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Shiyin 免费吗？',
            a: '桌面应用免费并以 AGPL-3.0 开源。纪要使用你自己的 Claude、ChatGPT 或 Gemini 套餐或密钥，或本地模型；可选的 Shiyin Cloud 有免费档和付费套餐，见其[价格页](https://shiyin.weibuilds.com/pricing/)。',
          },
          {
            q: '支持哪些语言？',
            a: '会议语言可以是中文、英文、日文、粤语或韩文（韩文为实验性）。应用界面为繁体中文、简体中文或英文；README 说明日语和韩语界面尚未提供。',
          },
          {
            q: '能在 Intel Mac 上运行吗？',
            a: '不能。官网称 Shiyin 需要 Apple Silicon 和 macOS 26 或更高，因为转写要在 Mac 上运行模型；在 Intel 电脑上，Windows 版需要 Windows 11。',
          },
          {
            q: '可以完全离线使用吗？',
            a: '据 README，可以：选择“不整理”并关闭使用统计。使用本地 Ollama 或 LM Studio 地址也能让纪要生成留在 Mac 上。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Shiyin 是一次较新、持续更新的开源尝试，目标是在 Mac 上做私密的会议纪要，要求清楚，README 里的准确率数据也难得坦率。另一方面，它需要 macOS 26，README 列出了作者自测的会议音频错误率，iPhone 应用依赖服务器，而 PromptQuorum 没有测试其中任何一项。它适合能用自己录音核对转写结果的 Apple Silicon 用户；需要有文档的合规保证的用户，最好等待独立测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Shiyin 官网](https://shiyin.weibuilds.com/)：产品介绍、系统要求和常见问题，阅读于 2026 年 12 月 25 日。',
          '[Shiyin 隐私政策](https://shiyin.weibuilds.com/privacy/)：最后更新于 2026 年 12 月 23 日。',
          '[Shiyin 代码仓库](https://github.com/juinwei7/Shiyin)：README（已知限制、数据表、许可证）和 Releases。',
          '[版本 v6.4.2](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2)：2026 年 12 月 25 日。',
          '[Shiyin 更新日志](https://shiyin.weibuilds.com/changelog/)：6.3.3 至 6.4.2。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Anarlog 评测](/zh/power-local-llm/anarlog-review)：开源会议笔记应用。',
          '[Meeting Transcriber 评测](/zh/power-local-llm/meeting-transcriber-review)：Mac 菜单栏转写工具。',
          '[MacWhisper 评测](/zh/power-local-llm/macwhisper-review)：Mac 和 iPhone 上的 Whisper 转写。',
          '[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。',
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
    title: 'Shiyin: 영어 테스트 단어 오류율 36%라고 제작자 공개',
    seoTitle: 'Shiyin: 영어 테스트 단어 오류율 36%, 제작자 공개',
    intro: 'Shiyin(拾音)은 Apple Silicon Mac용 무료 오픈소스 회의록 앱으로, 개인 개발자가 만들었으며 [공식 사이트](https://shiyin.weibuilds.com/en/)에 소개되어 있습니다. 제작자에 따르면 봇 없이 회의를 녹음하고, 내 컴퓨터에서 전사한 뒤, 직접 고른 요약 도구로 회의록을 작성합니다. [README](https://github.com/juinwei7/Shiyin)에는 자체 정확도 테스트가 실려 있으며, 영어 공개 회의 발췌의 단어 오류율은 약 36%입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 개인정보 처리방침, 저장소를 바탕으로 하며, PromptQuorum은 Shiyin을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Shiyin은 기기 안에서 전사하는 무료 오픈소스 Mac 회의록 앱입니다. README는 영어 회의의 단어 오류율을 약 36%로 밝힙니다. macOS 26이 필요합니다.',
    twitterDescription: 'Shiyin은 Mac에서 회의를 전사하는 무료 오픈소스 앱입니다. README는 영어 단어 오류율 약 36%를 밝힙니다. macOS 26 필요.',
    audience: '회의를 로컬에서 전사하려는 Mac 사용자 중 요구 사항, 컴퓨터 밖으로 나가는 데이터, 제작자가 밝힌 정확도를 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Shiyin 리뷰',
    targetKeywords: [
      'shiyin',
      'shiyin 리뷰',
      '拾音 shiyin',
      'shiyin 회의록 mac',
      '로컬 회의 전사 mac',
      'shiyin ollama',
      'shiyin 정확도',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Shiyin은 Apple Silicon Mac에서 녹음, 전사, 화자 구분을 컴퓨터 안에서 처리하는 무료 오픈소스 회의록 앱이며, Windows와 iPhone 버전도 있습니다.** **README는 영어 공개 회의 발췌의 단어 오류율을 약 36%로 밝히므로, 먼저 내 녹음으로 시험해 보세요.**',
    quickAnswerTop: {
      ko: {
        question: 'Shiyin은 회의를 로컬에서 전사합니까?',
        answer: 'Mac과 Windows에서는 개인정보 처리방침에 따르면 그렇습니다. 녹음, 전사, 화자 식별이 내 컴퓨터에서 실행되며 인터넷이 필요 없습니다. 회의록을 쓸 때는 Ollama나 LM Studio 같은 로컬 모델을 쓰지 않는 한 전사 텍스트가 선택한 요약 도구로 전송됩니다.',
        bullets: [
          'macOS 26과 M1 이상 칩, 8 GB 이상의 RAM이 필요합니다.',
          '앱은 AGPL-3.0으로 무료이며, 선택형 Shiyin Cloud 요금제가 있습니다.',
          'iPhone 앱은 휴대폰이 아니라 서버에서 전사합니다.',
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
        label: 'Shiyin 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Shiyin이란',
        anchor: 'what-is-shiyin',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '추천 대상',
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
            text: 'Shiyin은 회의를 녹음하고 내 컴퓨터에서 전사해 결정 사항과 할 일이 담긴 회의록을 만드는 무료 오픈소스 Mac 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '녹음을 누르면 마이크와 통화 상대방의 소리를 담고, 멈추면 전사본과 회의록이 만들어지며 클릭하면 원본 음성을 들을 수 있습니다.',
          },
        ],
        items: [
          '유지 보수: 6.4.2 버전이 2026년 12월 25일에 [공개](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2)되어 개발 중단 경고는 해당되지 않습니다.',
          '엔진: README에 따르면 기본값은 whisper.cpp와 Breeze ASR 25 모델이며, Qwen3-ASR, Whisper large-v3-turbo, macOS 내장 인식도 선택할 수 있습니다.',
          '라이선스: AGPL-3.0이며 5.5.0까지의 버전은 MIT로 배포되었습니다.',
          '제작자: 개인 개발자이며 회사 이름이나 국가는 밝혀져 있지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '여기 내용은 모두 Shiyin 사이트, 개인정보 처리방침, 저장소에서 가져왔습니다. PromptQuorum은 Shiyin을 실행하지 않았으므로 정확도, 속도, 사용 편의성은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Shiyin 설치 전 확인',
        content: [
          '**중요한 회의에 의존하기 전에 제작자가 직접 밝힌 정확도 수치와 macOS 26 요구 사항을 확인하세요.**',
        ],
        items: [
          '첫 화면이 앞세우지 않는 내용: [README](https://github.com/juinwei7/Shiyin)는 기본 모델의 단어 오류율이 4명이 나오는 영어 공개 회의 발췌에서 약 36%, 원격으로 녹음한 6명의 중국어 회의에서 글자 오류율이 약 29%라고 밝힙니다. 제작자는 노트북이나 헤드셋으로 녹음하면 훨씬 나아질 것이라고 덧붙입니다.',
          '제한: Mac 앱은 macOS 26과 Apple Silicon이 필요하며, 녹음 중 실시간 전사는 시스템 인식을 사용하므로 용어집이 반영되지 않습니다.',
          '주의: 회의록은 선택한 요약 도구가 작성하며, Claude, ChatGPT, Gemini 또는 OpenAI 호환 주소가 전사 텍스트를 받습니다. Mac과 Windows 앱은 익명 사용 통계도 매일 보내며 끌 수 있습니다([개인정보 처리방침](https://shiyin.weibuilds.com/en/privacy/)).',
          '대안: [Anarlog](/ko/power-local-llm/anarlog-review), [Meeting Transcriber](/ko/power-local-llm/meeting-transcriber-review), [MacWhisper](/ko/power-local-llm/macwhisper-review)를 아래에서 비교합니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 Shiyin을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-shiyin',
        title: 'Shiyin이란',
        content: [
          '**Shiyin은 온라인이나 대면 회의를 녹음하고 실시간 전사를 보여 준 뒤, 멈추면 Mac에서 다시 전사하고 화자를 나눠 회의록 초안을 쓰는 macOS 앱입니다.** 회의록에는 요약, 결정 사항, 할 일, 미해결 질문이 들어 있고 각각 녹음의 해당 지점으로 연결됩니다. [홈페이지](https://shiyin.weibuilds.com/en/)에 따르면 통화에 봇이 들어오지 않으며, 마이크와 컴퓨터 소리를 담는 방식으로 Zoom, Meet, Teams에서 작동합니다.',
          '사이트는 이를 개인 오픈소스 프로젝트라고 설명합니다. 화면은 번체 중국어, 간체 중국어, 영어로 제공되고 회의는 중국어, 영어, 일본어, 광둥어, 한국어로 할 수 있으며, 한국어는 [README](https://github.com/juinwei7/Shiyin)에서 실험적이라고 표시되어 있습니다. Windows 11 버전과 iPhone 앱도 있으며, iPhone 앱은 방식이 달라 데이터 흐름에서 설명합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**Shiyin은 사이트에서 Mac과 Windows용을 무료로 받을 수 있고, iPhone 앱은 App Store에서 받습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Mac',
            '받는 방법': '[Mac용 Shiyin 다운로드](https://shiyin.weibuilds.com/en/), DMG, macOS 26 이상, Apple Silicon',
          },
          {
            '항목': 'Windows',
            '받는 방법': '[Windows용 다운로드](https://shiyin.weibuilds.com/en/), Windows 11, x64 또는 ARM',
          },
          {
            '항목': 'iPhone',
            '받는 방법': '[App Store](https://apps.apple.com/app/id6841512998), iOS 26 이상, 서버에서 처리',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[shiyin.weibuilds.com](https://shiyin.weibuilds.com/en/)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[Shiyin 개인정보 처리방침](https://shiyin.weibuilds.com/en/privacy/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[juinwei7/Shiyin](https://github.com/juinwei7/Shiyin), AGPL-3.0',
          },
          {
            '항목': 'Android',
            '받는 방법': 'Android 버전은 나와 있지 않습니다',
          },
        ],
        note: '사이트에 따르면 Mac 앱은 Apple 공증을 받았으므로 macOS가 처음 열 때 한 번 확인을 요청합니다. [변경 내역](https://shiyin.weibuilds.com/en/changelog/)의 최신 버전은 2026년 12월 25일자 6.4.2입니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Mac 앱은 최신 macOS와 Apple Silicon 칩이 필요하며, 모델은 처음 사용할 때 내려받습니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': '시스템',
            '출처 내용': 'macOS 26 이상, Apple Silicon(M1 이상); Intel Mac은 지원하지 않음',
          },
          {
            '항목': '메모리',
            '출처 내용': '8 GB 이상. README는 화자 식별을 포함한 전사의 최대 사용량을 약 2.9 GB로 제시',
          },
          {
            '항목': '디스크 공간',
            '출처 내용': '모델 약 1.7 GB, 일본어와 한국어에 약 570 MB, 광둥어에 약 2.5 GB 추가',
          },
          {
            '항목': '회의록 도구',
            '출처 내용': 'Claude Code, Codex CLI, API 키, OpenAI 호환 주소 중 하나 또는 사용 안 함',
          },
          {
            '항목': '인터넷',
            '출처 내용': '모델 다운로드와 회의록 작성에 필요하며 녹음과 전사에는 필요 없음',
          },
          {
            '항목': 'Windows',
            '출처 내용': 'Windows 11, x64 또는 ARM',
          },
        ],
        note: 'README에 따르면 녹음은 시간당 약 10~30 MB를 차지합니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 사이트나 README에서 나온 것이며, 여기서는 테스트하지 않았습니다.**',
        ],
        items: [
          '**녹음.** 마이크, 컴퓨터 소리 또는 둘 다 담아 온라인 통화의 상대방도 녹음하며, 화면에 실시간 전사가 표시됩니다.',
          '**컴퓨터에서 전사.** 멈추면 Mac이 다시 전사하며, 기본값은 whisper.cpp와 Breeze ASR 25 모델입니다.',
          '**화자.** 화자 식별은 FluidAudio로 하며, 음성 특징 데이터는 로컬 데이터베이스에 남습니다.',
          '**회의록.** 요약, 결정 사항, 할 일, 미해결 질문이 오디오로 이동하는 타임스탬프와 함께 제공되며, 불확실한 이름은 답할 수 있는 질문으로 바뀝니다.',
          '**로컬 회의록.** OpenAI 호환 설정을 같은 Mac의 Ollama나 LM Studio로 지정하면 회의록 작성도 기기 안에서 이뤄지고 키가 필요 없습니다.',
          '**내보내기와 도구.** Markdown, PDF, Word, 자막 파일로 내보낼 수 있고, 선택형 MCP 연결로 Claude Code 같은 도구가 회의를 읽을 수 있으며 기본값은 읽기 전용입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**Mac과 Windows에서는 [개인정보 처리방침](https://shiyin.weibuilds.com/en/privacy/)에 따르면 녹음, 전사본, 회의록, 음성 특징 데이터가 내 컴퓨터에 저장되며 제작자는 접근할 수 없습니다.** 전사, 화자 식별, 실시간 전사는 로컬에서 실행됩니다. 회의록을 쓸 때는 필요한 텍스트가 내 컴퓨터에서 선택한 제공자로 곧바로 전송되며, "요약 안 함"을 고르면 아무것도 전송되지 않습니다.',
          'iPhone 앱은 다릅니다. 최종 전사와 회의록은 Shiyin Cloud 또는 회사 서버가 처리하며, 로그인하고 클라우드 처리를 켠 경우에만 해당합니다. Shiyin Cloud는 선택 사항이며, 방침에 따르면 전사는 타이완의 서버에서 처리되고 녹음은 이후 삭제됩니다. Mac과 Windows 앱은 회의 내용이 없는 익명 사용 통계를 매일 보내며 끌 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작자의 설명과 README의 데이터 표이며 감사 결과가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 점검하지 않았습니다. 방침에는 회사 주소도 국가도 나와 있지 않습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**macOS 26과 Apple Silicon을 쓰는 Mac 사용자**로, 녹음을 업로드하지 않고 전사본과 회의록을 얻고 싶은 분.',
          '**이미 Claude, ChatGPT 또는 로컬 Ollama·LM Studio를 쓰는 분**으로, 녹음을 구조화된 회의록으로 바꾸는 앱 하나를 원하는 분.',
          '**중국어, 일본어, 영어 사용자.** 제작자가 이 언어들의 테스트 결과를 공개하기 때문입니다.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**내 음성에서의 정확도.** 오류율은 제작자가 공개 녹음으로 한 자체 테스트 값이며, PromptQuorum은 아무것도 전사하지 않았습니다.',
          '**로컬 회의록의 품질.** Ollama나 LM Studio로 작성한 회의록은 테스트하지 않았으며, 품질은 실행하는 모델에 달려 있습니다.',
          '**네트워크 트래픽.** 녹음과 전사가 온라인에 연결되지 않는다는 설명은 트래픽을 점검해 확인하지 않았습니다.',
          '**제작자와 소재지.** 개인정보 처리방침은 개인 개발자의 작품이라 하고 클라우드 옵션의 타이완 서버를 언급하지만 주소가 없어 국가를 지정하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '도구',
          '무엇인가',
          '선택할 때',
        ],
        rows: [
          {
            '도구': '[Anarlog](/ko/power-local-llm/anarlog-review)',
            '무엇인가': 'Mac, Windows, Linux용 오픈소스 회의 노트 앱',
            '선택할 때': '여러 시스템에서 봇 없는 노트가 필요할 때',
          },
          {
            '도구': '[Meeting Transcriber](/ko/power-local-llm/meeting-transcriber-review)',
            '무엇인가': 'MIT 라이선스의 Mac 메뉴 막대 전사 도구',
            '선택할 때': '작은 메뉴 막대 도구가 좋을 때',
          },
          {
            '도구': '[MacWhisper](/ko/power-local-llm/macwhisper-review)',
            '무엇인가': 'Mac, iPhone, iPad용 Whisper 전사 앱',
            '선택할 때': '회의보다 오디오 파일 전사가 주목적일 때',
          },
        ],
        note: '현재 가격, 라이선스, 지원 플랫폼은 각 프로젝트 자체 페이지에서 확인하세요. 어느 것도 Shiyin과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Shiyin은 무료입니까?',
            a: '데스크톱 앱은 무료이며 AGPL-3.0 오픈소스입니다. 회의록에는 본인의 Claude, ChatGPT, Gemini 요금제나 키 또는 로컬 모델을 쓰며, 선택형 Shiyin Cloud에는 무료 등급과 유료 요금제가 있습니다([요금 페이지](https://shiyin.weibuilds.com/en/pricing/)).',
          },
          {
            q: '한국어 회의도 처리합니까?',
            a: '회의 언어는 중국어, 영어, 일본어, 광둥어, 한국어(한국어는 실험적)입니다. 한국어에는 Whisper large-v3-turbo가 쓰이며, README에 따르면 macOS 음성 합성으로 만든 회의 문장과 FLEURS 낭독 문장에서 오류율이 약 6%였고 실제 회의로는 아직 측정하지 않았다고 합니다. 앱 화면은 번체·간체 중국어와 영어이며 한국어와 일본어 화면은 아직 없다고 README에 적혀 있습니다.',
          },
          {
            q: 'Intel Mac에서 실행됩니까?',
            a: '아니요. 사이트에 따르면 전사가 Mac에서 모델을 실행하므로 Apple Silicon과 macOS 26 이상이 필요하며, Intel 컴퓨터에서는 Windows 버전을 Windows 11에서 사용해야 합니다.',
          },
          {
            q: '완전히 오프라인으로 쓸 수 있습니까?',
            a: 'README에 따르면 가능합니다. "요약 안 함"을 고르고 사용 통계를 끄세요. 로컬 Ollama나 LM Studio 주소를 쓰면 회의록 작성도 Mac에서 이뤄집니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Shiyin은 Mac에서 비공개 회의록을 만들려는 새롭고 활발히 업데이트되는 오픈소스 시도로, 요구 사항이 분명하고 README의 정확도 수치도 드물게 솔직합니다. 반면 macOS 26이 필요하고, README에는 제작자가 직접 측정한 회의 음성 오류율이 실려 있으며, iPhone 앱은 서버에 의존하고, PromptQuorum은 어느 것도 테스트하지 않았습니다. 자신의 녹음으로 전사 결과를 확인할 수 있는 Apple Silicon 사용자에게 맞으며, 문서화된 규정 준수가 필요하다면 독립 테스트를 기다리는 편이 좋습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Shiyin 사이트](https://shiyin.weibuilds.com/en/): 제품 설명, 요구 사항, FAQ. 2026년 12월 25일에 확인.',
          '[Shiyin 개인정보 처리방침](https://shiyin.weibuilds.com/en/privacy/): 마지막 업데이트 2026년 12월 23일.',
          '[Shiyin 저장소](https://github.com/juinwei7/Shiyin): README(알려진 제한, 데이터 표, 라이선스)와 Releases.',
          '[릴리스 v6.4.2](https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2): 2026년 12월 25일.',
          '[Shiyin 변경 내역](https://shiyin.weibuilds.com/en/changelog/): 6.3.3부터 6.4.2까지.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Anarlog 리뷰](/ko/power-local-llm/anarlog-review): 오픈소스 회의 노트 앱.',
          '[Meeting Transcriber 리뷰](/ko/power-local-llm/meeting-transcriber-review): Mac 메뉴 막대 전사 도구.',
          '[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review): Mac과 iPhone의 Whisper 전사.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
