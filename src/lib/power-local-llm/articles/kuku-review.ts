// Kuku Review: open-source Markdown notes app for macOS; AI chat via Google Gemini (cloud), Meeting Notes transcribe on the device.
// Slug: kuku-review
// Companion to: atomic-review, tolaria-review, hillnote-review, logseq-review
// Facts verified 2026-12-24 against kuku.mom (home, pricing, privacy, terms), github.com/kuku-mom/kuku (README, LICENSE, release 0.6.0 notes and assets,
// meeting_notes THIRD_PARTY_NOTICES.md, crates/kuku-ai gemini provider). Not hands-on tested. Stale-project warning is OFF (last upstream update 2026-10-10, 75 days).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Overview & Reference',
    heroImage: '/images/kuku-review-hero-en.webp',
    title: 'Kuku Review: Mac Markdown Notes With Gemini AI Chat and Meeting Notes',
    seoTitle: 'Kuku Review: Mac Markdown Notes With Gemini AI Chat',
    intro: 'Kuku is a Markdown notes app for Mac that keeps notes as plain files and adds an AI chat that edits them. This review shows where its AI runs, what stays on the device, how to install it and what to check first.',
    metaDescription: 'Kuku review: open-source Markdown notes app for Mac. AI chat uses Google Gemini; Meeting Notes transcribe on-device, per the maker. Not hands-on tested.',
    twitterDescription: 'Kuku review: Mac Markdown notes with an AI chat that uses Google Gemini and a Meeting Notes feature the maker says runs on the device. What runs where, and what to check.',
    audience: 'Mac users who want Markdown notes as plain files plus an AI chat, and who want to know which parts run on the device.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kuku review',
    targetKeywords: [
      'kuku review',
      'kuku markdown app',
      'kuku.mom',
      'kuku meeting notes',
      'local ai notes mac',
      'markdown notes ai mac',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kuku is an open-source Markdown notes app for macOS, and we class it as hybrid: according to the maker, your notes are plain files on your Mac and Meeting Notes transcribes on the device, but the AI chat and edits run on Google Gemini, the only AI provider the maker lists today.** This review covers version 0.6.0 and rests on public pages and source files, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is Kuku a local AI app?',
        answer: 'Only in part. The maker says Meeting Notes transcribes on the device, but its pricing page says the AI chat uses Google Gemini and lists local models as planned.',
        bullets: [
          'On the free plan you enter your own Gemini API key, and requests then go to Google under your account, per the maker.',
          'On the Pro plan, per the maker, AI requests are routed through its own kuku.mom service.',
          'The current download is for Apple Silicon Macs; the maker lists Windows and Linux as coming soon.',
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Get Kuku',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What Kuku Is',
        anchor: 'what-is-kuku',
      },
      {
        label: 'Local vs. Cloud',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Meeting Notes',
        anchor: 'meeting-notes',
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
            text: 'Kuku is a Mac notes app where an AI chat reads and edits your Markdown files and shows each change as a diff you can review.',
          },
          {
            type: 'plain-terms',
            text: 'According to the maker, the notes stay as plain files on your Mac, the AI chat calls Google Gemini, and only the meeting transcription runs on the device.',
          },
        ],
        items: [
          'AI chat: the maker lists Google Gemini as the only supported provider today.',
          'On-device part: Meeting Notes transcribes audio on the Mac, per the maker; first use downloads about 1.76 GB of models.',
          'Platform: macOS only for now; the maker lists Windows and Linux as coming soon.',
          'Code: an MIT licence file in the public GitHub repository.',
          'Cost: the maker lists a free plan with your own Gemini key; Pro is listed at US$10 per month after the public beta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get Kuku',
        content: [
          '**The 0.6.0 release lists a macOS disk image for Apple Silicon, and the README also names a Homebrew command.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Mac download',
            Link: '[GitHub Releases](https://github.com/kuku-mom/kuku/releases)',
          },
          {
            Item: 'Homebrew',
            Link: '`brew install kuku-mom/kuku/kuku`',
          },
          {
            Item: 'Source code',
            Link: '[GitHub](https://github.com/kuku-mom/kuku)',
          },
          {
            Item: 'Website',
            Link: '[kuku.mom](https://www.kuku.mom)',
          },
          {
            Item: 'Privacy policy',
            Link: '[Kuku privacy policy](https://www.kuku.mom/privacy)',
          },
          {
            Item: 'Terms of service',
            Link: '[Kuku terms](https://www.kuku.mom/terms)',
          },
        ],
        note: 'Release 0.6.0 attaches Kuku_0.6.0_aarch64.dmg and an app archive; we saw no Intel Mac or Windows file. The maker\'s site lists Windows and Linux as coming soon. The release notes say Meeting Notes needs an Apple Silicon Mac running macOS 15 or later.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'Kuku',
        ],
        rows: [
          {
            Attribute: 'Version',
            Kuku: '0.6.0, released 10 October 2026',
          },
          {
            Attribute: 'Last upstream update',
            Kuku: '10 October 2026',
          },
          {
            Attribute: 'Type',
            Kuku: 'Desktop app for macOS',
          },
          {
            Attribute: 'Runs',
            Kuku: 'Hybrid, per maker: Gemini chat, on-device meetings',
          },
          {
            Attribute: 'Works with local LLMs',
            Kuku: 'No; the maker lists it as planned',
          },
          {
            Attribute: 'Chat with notes',
            Kuku: 'Yes, per the maker',
          },
          {
            Attribute: 'License',
            Kuku: 'MIT (repository file)',
          },
          {
            Attribute: 'Price',
            Kuku: 'Free + Pro plan, per the maker',
          },
        ],
      },
      whatIs: {
        id: 'what-is-kuku',
        title: 'What Kuku Is',
        content: [
          '**Kuku opens a folder of ordinary Markdown files as a vault and adds wikilinks, backlinks and a graph view on top.** The code is published by the GitHub organization kuku-mom, and the kuku.mom footer lists a business address in Fishkill, New York, United States; the privacy policy names no legal entity. Features the maker describes include:',
        ],
        items: [
          'A Markdown editor with wikilinks, backlinks and 2D and 3D graph views.',
          'An AI chat with Agent, Ask and Inline modes that proposes edits as diffs you approve before they apply.',
          'Local indexing and full-text search, which the free plan lists.',
          'A Planner (new in 0.6.0) that joins Markdown tasks with Apple Calendar and Apple Reminders.',
          'Meeting Notes (new in 0.6.0) that save a transcript with speaker labels into your Markdown.',
          'Encrypted sync through the maker\'s Pro service, or a self-hosted server from the repository, per the maker.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Local vs. Cloud: Where Your Notes Are Processed',
        content: [
          '**According to the maker\'s pricing page, the AI chat needs Google Gemini, so the text it works on goes to Google, or to the maker\'s service on the Pro plan.** The pricing page says Gemini is the only supported provider today and that OpenAI, Anthropic and local LLMs are on the roadmap. On the free plan the maker says you add your own Gemini API key, requests go to Google under your account and nothing flows through the maker\'s billing. On Pro, the maker says AI requests are routed through kuku.mom.',
          'The maker\'s home page also describes the app as offline-first and says it never sends your data without permission. Those statements sit next to the Gemini requirement, and the pages do not spell out whether the AI features work offline. We did not monitor network traffic.',
          'The privacy policy, last updated 14 April 2026, says in the maker\'s words that local data “stays under your control unless you choose to sync or upload it”. It does not describe how an AI provider handles the text the chat sends, so read Google\'s terms for your Gemini key as well.',
        ],
      },
      meetingNotes: {
        id: 'meeting-notes',
        title: 'Meeting Notes: What the Maker Says Runs on the Device',
        content: [
          '**According to the maker\'s 0.6.0 release notes, Meeting Notes transcribes microphone and system audio on the Mac, adds speaker labels and saves the result into Markdown.**',
          'The release notes say the feature needs an Apple Silicon Mac running macOS 15 or later, downloads about 1.76 GB of models on first use and asks for audio permissions. A notices file in the repository names the speech model Qwen3-ASR-0.6B (8-bit) and a Sortformer speaker model, and says inference runs on the user\'s Mac. The release notes add that “saved notes follow your vault\'s sync settings”, so a note that you sync to a cloud service leaves the device even though the transcription did not.',
          'Recording a meeting records other people, so check the consent rules where you and the participants are. This is general information, not legal advice.',
        ],
        note: 'We did not test accuracy, speed or language coverage of the transcription.',
      },
      openPoints: {
        id: 'open-points',
        title: 'What to Check Before You Start',
        content: [
          '**None of these points rules Kuku out, but each is worth a look before you rely on it.**',
        ],
        items: [
          'The privacy policy does not say how AI requests are handled, and Google\'s terms apply to your own Gemini key.',
          'The policy says the maker may collect device type, app version and crash logs and may use analytics providers; we did not inspect network traffic.',
          'The home page calls the app offline-first, while the AI chat depends on Gemini; check which features work without a connection.',
          'The terms grant a personal licence for the software in object code form and refer to a separate licence file; the repository file is MIT. Read both before redistributing.',
          'The policy and terms name no company; the footer lists an address in Fishkill, New York, and the terms choose New York law.',
          'The last upstream update was on 10 October 2026, so the date-based stale warning is off; it applies after 90 days without an update.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Price and Plans',
        content: [
          '**The pricing page lists a free plan and, after the public beta, a Pro plan at US$10 per month.** The free plan (US$0) covers the editor, local search and AI chat with your own Gemini key, which Google bills to you directly. During the public beta the page says every user gets Pro features without billing.',
          'Pro adds a managed kuku.mom account, AI requests with usage tracking and encrypted sync workspaces. Team is listed at US$15 per seat per month as coming soon, and Enterprise is priced on request. We read these prices on 24 December 2026; they can change.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Kuku vs. Alternatives',
        content: [
          'These four directory entries also keep notes with AI features.',
        ],
        columns: [
          'App',
          'Form',
          'Price and license',
          'Key difference',
        ],
        rows: [
          {
            App: 'Kuku',
            Form: 'Mac desktop app',
            'Price and license': 'Free + Pro, MIT',
            'Key difference': 'Gemini chat; meetings on-device per maker',
          },
          {
            App: '[Atomic](/power-local-llm/atomic-review)',
            Form: 'Desktop, server, iOS client',
            'Price and license': 'Free + paid cloud, MIT',
            'Key difference': 'Auto-tagging, Ollama option',
          },
          {
            App: '[Tolaria](/power-local-llm/tolaria-review)',
            Form: 'Desktop app',
            'Price and license': 'Free, AGPL-3.0',
            'Key difference': 'Git-backed vault, AI agents',
          },
          {
            App: '[Hillnote](/power-local-llm/hillnote-review)',
            Form: 'Mac, Windows, iPhone, Android',
            'Price and license': 'Free + paid, proprietary',
            'Key difference': 'On-device AI via Ollama',
          },
          {
            App: '[Logseq](/power-local-llm/logseq-review)',
            Form: 'Desktop and mobile',
            'Price and license': 'Free + paid sync, AGPL-3.0',
            'Key difference': 'Local-first outliner',
          },
        ],
        note: 'Details on the other tools come from our directory entries and can change; check each project.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Kuku work with Ollama or other local models?',
            a: 'Not today, according to the maker. The pricing page says Gemini is the only supported provider and lists local LLMs as planned.',
          },
          {
            q: 'Can I use Kuku on Windows or Linux?',
            a: 'Not yet. The maker lists both as coming soon, and the 0.6.0 release has a macOS file only.',
          },
          {
            q: 'Does Meeting Notes need an internet connection?',
            a: 'The maker says audio processing stays on your device, but first use downloads about 1.76 GB of models. We did not test it offline.',
          },
          {
            q: 'Which plan do I need for the AI chat?',
            a: 'Per the maker, the free plan works with your own Gemini API key, and Pro routes requests through kuku.mom. During the public beta the maker says every user has Pro features.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Kuku is worth a look if you use a Mac, want Markdown notes as plain files and accept an AI chat that, per the maker, depends on Google Gemini.',
          'Do not treat it as a local AI app: only Meeting Notes is described as running on the device. If you need local models today, compare the alternatives first, and read the privacy policy and Google\'s terms before adding private notes.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Kuku](https://www.kuku.mom/) — product summary.',
          '[Kuku on GitHub](https://github.com/kuku-mom/kuku) — README, MIT license, activity.',
          '[Release 0.6.0](https://github.com/kuku-mom/kuku/releases/tag/0.6.0) — version, date, files, Meeting Notes requirements.',
          '[Pricing](https://www.kuku.mom/pricing) — plans, Gemini key, local LLMs on the roadmap.',
          '[Privacy policy](https://www.kuku.mom/privacy) — data handling statement.',
          '[Terms of service](https://www.kuku.mom/terms) — licence grant, governing law.',
          '[Meeting Notes notices](https://github.com/kuku-mom/kuku/blob/main/apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md) — on-device models.',
          '[Gemini provider](https://github.com/kuku-mom/kuku/blob/main/crates/kuku-ai/src/provider/gemini.rs) — AI provider in the source.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Atomic Review](/power-local-llm/atomic-review) — an open-source knowledge base with an Ollama option.',
          '[Tolaria Review](/power-local-llm/tolaria-review) — Markdown notes with Git and AI agents.',
          '[Hillnote Review](/power-local-llm/hillnote-review) — Markdown notes with on-device AI.',
          '[Local AI App Directory](/directory) — more local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Overview & Reference',
    heroImage: '/images/kuku-review-hero-de.webp',
    title: 'Kuku Review: Markdown-Notizen für den Mac mit Gemini-KI-Chat und Besprechungsnotizen',
    seoTitle: 'Kuku Review: Markdown-Notizen für Mac mit Gemini-KI',
    intro: 'Kuku ist eine Markdown-Notiz-App für den Mac, die Notizen als einfache Dateien speichert und einen KI-Chat zum Bearbeiten hinzufügt. Diese Rezension zeigt, wo die KI läuft, was auf dem Gerät bleibt, wie Sie die App installieren und was Sie zuerst prüfen sollten.',
    metaDescription: 'Kuku Review: quelloffene Markdown-App für den Mac. KI-Chat über Google Gemini, Besprechungsnotizen laut Entwickler auf dem Gerät. Nicht selbst getestet.',
    twitterDescription: 'Kuku Review: Markdown-Notizen für den Mac mit KI-Chat über Google Gemini und Besprechungsnotizen, die laut Entwickler auf dem Gerät laufen. Was wo läuft und was zu prüfen ist.',
    audience: 'Mac-Nutzer, die Markdown-Notizen als einfache Dateien plus KI-Chat wollen und wissen möchten, welche Teile auf dem Gerät laufen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kuku review',
    targetKeywords: [
      'kuku test',
      'kuku markdown app',
      'kuku.mom',
      'kuku besprechungsnotizen',
      'lokale ki notizen mac',
      'markdown notizen ki mac',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kuku ist eine quelloffene Markdown-Notiz-App für macOS, die wir als hybrid einstufen: Laut Entwickler liegen Ihre Notizen als einfache Dateien auf Ihrem Mac und die Besprechungsnotizen werden auf dem Gerät transkribiert, der KI-Chat und die KI-Bearbeitung laufen jedoch über Google Gemini, den einzigen KI-Anbieter, den der Entwickler derzeit nennt.** Diese Rezension bezieht sich auf Version 0.6.0 und stützt sich auf öffentliche Seiten und Quelldateien, nicht auf einen Praxistest.',
    quickAnswerTop: {
      de: {
        question: 'Ist Kuku eine App für lokale KI?',
        answer: 'Nur zum Teil. Der Entwickler sagt, die Besprechungsnotizen würden auf dem Gerät transkribiert, laut Preisseite nutzt der KI-Chat aber Google Gemini, und lokale Modelle sind dort als geplant genannt.',
        bullets: [
          'Im kostenlosen Plan tragen Sie Ihren eigenen Gemini-API-Schlüssel ein; die Anfragen gehen laut Entwickler dann unter Ihrem Konto an Google.',
          'Im Pro-Plan leitet der Entwickler KI-Anfragen laut eigener Angabe über seinen Dienst kuku.mom.',
          'Der aktuelle Download ist für Macs mit Apple Silicon; Windows und Linux nennt der Entwickler als „demnächst“.',
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Kuku installieren',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was Kuku ist',
        anchor: 'what-is-kuku',
      },
      {
        label: 'Lokal oder Cloud',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Besprechungsnotizen',
        anchor: 'meeting-notes',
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
            text: 'Kuku ist eine Notiz-App für den Mac, in der ein KI-Chat Ihre Markdown-Dateien liest und bearbeitet und jede Änderung als prüfbaren Diff zeigt.',
          },
          {
            type: 'plain-terms',
            text: 'Laut Entwickler bleiben die Notizen einfache Dateien auf Ihrem Mac, der KI-Chat ruft Google Gemini auf und nur die Besprechungstranskription läuft auf dem Gerät.',
          },
        ],
        items: [
          'KI-Chat: Der Entwickler nennt Google Gemini als einzigen unterstützten Anbieter.',
          'Teil auf dem Gerät: Besprechungsnotizen transkribieren Audio laut Entwickler auf dem Mac; beim ersten Start werden rund 1,76 GB Modelle geladen.',
          'Plattform: vorerst nur macOS; Windows und Linux nennt der Entwickler als „demnächst“.',
          'Code: eine MIT-Lizenzdatei im öffentlichen GitHub-Repository.',
          'Kosten: Der Entwickler nennt einen kostenlosen Plan mit eigenem Gemini-Schlüssel; Pro steht nach der öffentlichen Beta mit 10 US-Dollar pro Monat auf der Seite.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Kuku installieren',
        content: [
          '**Das Release 0.6.0 enthält ein macOS-Disk-Image für Apple Silicon, und die README nennt zusätzlich einen Homebrew-Befehl.**',
        ],
        columns: [
          'Eintrag',
          'Link',
        ],
        rows: [
          {
            Eintrag: 'Mac-Download',
            Link: '[GitHub Releases](https://github.com/kuku-mom/kuku/releases)',
          },
          {
            Eintrag: 'Homebrew',
            Link: '`brew install kuku-mom/kuku/kuku`',
          },
          {
            Eintrag: 'Quellcode',
            Link: '[GitHub](https://github.com/kuku-mom/kuku)',
          },
          {
            Eintrag: 'Website',
            Link: '[kuku.mom](https://www.kuku.mom)',
          },
          {
            Eintrag: 'Datenschutzerklärung',
            Link: '[Datenschutzerklärung von Kuku](https://www.kuku.mom/privacy)',
          },
          {
            Eintrag: 'Nutzungsbedingungen',
            Link: '[Nutzungsbedingungen von Kuku](https://www.kuku.mom/terms)',
          },
        ],
        note: 'Release 0.6.0 enthält Kuku_0.6.0_aarch64.dmg und ein App-Archiv; eine Datei für Intel-Macs oder Windows haben wir nicht gesehen. Die Website des Entwicklers nennt Windows und Linux als „demnächst“. Laut Release Notes benötigen die Besprechungsnotizen einen Mac mit Apple Silicon und macOS 15 oder neuer.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'Kuku',
        ],
        rows: [
          {
            Merkmal: 'Version',
            Kuku: '0.6.0, veröffentlicht am 10. Oktober 2026',
          },
          {
            Merkmal: 'Letztes Upstream-Update',
            Kuku: '10. Oktober 2026',
          },
          {
            Merkmal: 'Art',
            Kuku: 'Desktop-App für macOS',
          },
          {
            Merkmal: 'Läuft',
            Kuku: 'Hybrid laut Entwickler: Gemini-Chat, Besprechungen lokal',
          },
          {
            Merkmal: 'Funktioniert mit lokalen LLMs',
            Kuku: 'Nein; laut Entwickler geplant',
          },
          {
            Merkmal: 'Chat mit Notizen',
            Kuku: 'Ja, laut Entwickler',
          },
          {
            Merkmal: 'Lizenz',
            Kuku: 'MIT (Datei im Repository)',
          },
          {
            Merkmal: 'Preis',
            Kuku: 'Gratis + Pro-Plan, laut Entwickler',
          },
        ],
      },
      whatIs: {
        id: 'what-is-kuku',
        title: 'Was Kuku ist',
        content: [
          '**Kuku öffnet einen Ordner mit gewöhnlichen Markdown-Dateien als Vault und ergänzt Wikilinks, Backlinks und eine Graphansicht.** Der Code wird von der GitHub-Organisation kuku-mom veröffentlicht; im Fußbereich von kuku.mom steht eine Geschäftsadresse in Fishkill, New York, USA, die Datenschutzerklärung nennt kein Unternehmen. Zu den vom Entwickler beschriebenen Funktionen gehören:',
        ],
        items: [
          'Ein Markdown-Editor mit Wikilinks, Backlinks und 2D- sowie 3D-Graphansichten.',
          'Ein KI-Chat mit den Modi Agent, Ask und Inline, der Änderungen als Diff vorschlägt, die Sie vor dem Anwenden bestätigen.',
          'Lokale Indexierung und Volltextsuche, die der kostenlose Plan nennt.',
          'Ein Planner (neu in 0.6.0), der Markdown-Aufgaben mit Apple Kalender und Apple Erinnerungen verbindet.',
          'Besprechungsnotizen (neu in 0.6.0), die ein Transkript mit Sprecherkennzeichnung in Ihr Markdown speichern.',
          'Verschlüsselte Synchronisierung über den Pro-Dienst des Entwicklers oder einen selbst gehosteten Server aus dem Repository, laut Entwickler.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Lokal oder Cloud: Wo Ihre Notizen verarbeitet werden',
        content: [
          '**Laut Preisseite des Entwicklers benötigt der KI-Chat Google Gemini, der bearbeitete Text geht also an Google oder im Pro-Plan an den Dienst des Entwicklers.** Die Preisseite nennt Gemini als einzigen unterstützten Anbieter und führt OpenAI, Anthropic und lokale LLMs als geplant auf. Im kostenlosen Plan tragen Sie laut Entwickler Ihren eigenen Gemini-API-Schlüssel ein, die Anfragen gehen unter Ihrem Konto an Google und laufen nicht über die Abrechnung des Entwicklers. In Pro werden KI-Anfragen laut Entwickler über kuku.mom geleitet.',
          'Die Startseite beschreibt die App zudem als Offline-first und sagt, sie sende Ihre Daten nie ohne Erlaubnis. Diese Aussagen stehen neben der Gemini-Voraussetzung, und die Seiten sagen nicht ausdrücklich, ob die KI-Funktionen offline laufen. Den Netzwerkverkehr haben wir nicht beobachtet.',
          'Die Datenschutzerklärung (Stand 14. April 2026) sagt in den Worten des Entwicklers, lokale Daten blieben „unter Ihrer Kontrolle, solange Sie nicht synchronisieren oder hochladen“. Wie ein KI-Anbieter den vom Chat gesendeten Text behandelt, beschreibt sie nicht; lesen Sie daher auch die Bedingungen von Google für Ihren Gemini-Schlüssel.',
        ],
      },
      meetingNotes: {
        id: 'meeting-notes',
        title: 'Besprechungsnotizen: was laut Entwickler auf dem Gerät läuft',
        content: [
          '**Laut den Release Notes zu 0.6.0 transkribieren die Besprechungsnotizen Mikrofon- und Systemaudio auf dem Mac, ergänzen Sprecherkennzeichnungen und speichern das Ergebnis in Markdown.**',
          'Die Release Notes nennen als Voraussetzung einen Mac mit Apple Silicon und macOS 15 oder neuer, sagen, dass beim ersten Start rund 1,76 GB Modelle geladen werden, und verweisen auf Audioberechtigungen. Eine Hinweisdatei im Repository nennt das Sprachmodell Qwen3-ASR-0.6B (8-Bit) und ein Sortformer-Sprechermodell und sagt, die Inferenz laufe auf dem Mac des Nutzers. Die Release Notes fügen hinzu, gespeicherte Notizen „folgen den Sync-Einstellungen Ihres Vaults“; eine Notiz, die Sie mit einem Cloud-Dienst synchronisieren, verlässt das Gerät also, auch wenn die Transkription dort blieb.',
          'Wer eine Besprechung aufzeichnet, zeichnet andere Personen auf; prüfen Sie daher die Einwilligungsregeln dort, wo Sie und die Teilnehmenden sich befinden. Das ist eine allgemeine Information, keine Rechtsberatung.',
        ],
        note: 'Genauigkeit, Geschwindigkeit und Sprachabdeckung der Transkription haben wir nicht getestet.',
      },
      openPoints: {
        id: 'open-points',
        title: 'Was Sie vor dem Start prüfen sollten',
        content: [
          '**Keiner dieser Punkte schließt Kuku aus, aber jeder ist einen Blick wert, bevor Sie sich darauf verlassen.**',
        ],
        items: [
          'Die Datenschutzerklärung sagt nicht, wie KI-Anfragen behandelt werden, und für Ihren eigenen Gemini-Schlüssel gelten die Bedingungen von Google.',
          'Laut Erklärung darf der Entwickler Gerätetyp, App-Version und Absturzprotokolle erfassen und Analysedienste nutzen; den Netzwerkverkehr haben wir nicht geprüft.',
          'Die Startseite nennt die App Offline-first, der KI-Chat hängt aber von Gemini ab; prüfen Sie, welche Funktionen ohne Verbindung laufen.',
          'Die Bedingungen gewähren eine persönliche Lizenz für die Software in Objektcode-Form und verweisen auf eine gesonderte Lizenzdatei; die Datei im Repository ist MIT. Lesen Sie beides, bevor Sie weitergeben.',
          'Erklärung und Bedingungen nennen kein Unternehmen; im Fußbereich steht eine Adresse in Fishkill, New York, und die Bedingungen wählen das Recht von New York.',
          'Das letzte Upstream-Update war am 10. Oktober 2026, daher ist die datumsbasierte Veraltet-Warnung aus; sie gilt nach 90 Tagen ohne Update.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und Pläne',
        content: [
          '**Die Preisseite nennt einen kostenlosen Plan und nach der öffentlichen Beta einen Pro-Plan für 10 US-Dollar pro Monat.** Der kostenlose Plan (0 US-Dollar) umfasst den Editor, die lokale Suche und den KI-Chat mit Ihrem eigenen Gemini-Schlüssel, den Google Ihnen direkt berechnet. Während der öffentlichen Beta bekommt laut Seite jeder Nutzer die Pro-Funktionen ohne Abrechnung.',
          'Pro ergänzt ein verwaltetes kuku.mom-Konto, KI-Anfragen mit Nutzungserfassung und verschlüsselte Sync-Arbeitsbereiche. Team steht mit 15 US-Dollar pro Platz und Monat als „demnächst“ auf der Seite, Enterprise gibt es auf Anfrage. Wir haben diese Preise am 24. Dezember 2026 gelesen; sie können sich ändern.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Kuku im Vergleich zu Alternativen',
        content: [
          'Diese vier Verzeichniseinträge speichern ebenfalls Notizen mit KI-Funktionen.',
        ],
        columns: [
          'App',
          'Form',
          'Preis und Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: 'Kuku',
            Form: 'Mac-Desktop-App',
            'Preis und Lizenz': 'Gratis + Pro, MIT',
            Hauptunterschied: 'Gemini-Chat; Besprechungen laut Entwickler lokal',
          },
          {
            App: '[Atomic](/de/power-local-llm/atomic-review)',
            Form: 'Desktop, Server, iOS-Client',
            'Preis und Lizenz': 'Gratis + Bezahl-Cloud, MIT',
            Hauptunterschied: 'Auto-Tagging, Ollama-Option',
          },
          {
            App: '[Tolaria](/de/power-local-llm/tolaria-review)',
            Form: 'Desktop-App',
            'Preis und Lizenz': 'Gratis, AGPL-3.0',
            Hauptunterschied: 'Git-Vault, KI-Agenten',
          },
          {
            App: '[Hillnote](/de/power-local-llm/hillnote-review)',
            Form: 'Mac, Windows, iPhone, Android',
            'Preis und Lizenz': 'Gratis + Bezahlpläne, proprietär',
            Hauptunterschied: 'KI auf dem Gerät über Ollama',
          },
          {
            App: '[Logseq](/de/power-local-llm/logseq-review)',
            Form: 'Desktop und Mobil',
            'Preis und Lizenz': 'Gratis + Bezahl-Sync, AGPL-3.0',
            Hauptunterschied: 'Local-first-Outliner',
          },
        ],
        note: 'Angaben zu den anderen Werkzeugen stammen aus unseren Verzeichniseinträgen und können sich ändern; prüfen Sie jedes Projekt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Kuku mit Ollama oder anderen lokalen Modellen?',
            a: 'Laut Entwickler derzeit nicht. Die Preisseite nennt Gemini als einzigen unterstützten Anbieter und führt lokale LLMs als geplant auf.',
          },
          {
            q: 'Kann ich Kuku unter Windows oder Linux nutzen?',
            a: 'Noch nicht. Der Entwickler nennt beides als „demnächst“, und das Release 0.6.0 enthält nur eine macOS-Datei.',
          },
          {
            q: 'Brauchen die Besprechungsnotizen eine Internetverbindung?',
            a: 'Der Entwickler sagt, die Audioverarbeitung bleibe auf Ihrem Gerät, beim ersten Start werden aber rund 1,76 GB Modelle geladen. Offline haben wir es nicht getestet.',
          },
          {
            q: 'Welchen Plan brauche ich für den KI-Chat?',
            a: 'Laut Entwickler funktioniert der kostenlose Plan mit Ihrem eigenen Gemini-API-Schlüssel, Pro leitet Anfragen über kuku.mom. Während der öffentlichen Beta haben laut Entwickler alle Nutzer die Pro-Funktionen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Kuku ist einen Blick wert, wenn Sie einen Mac nutzen, Markdown-Notizen als einfache Dateien wollen und einen KI-Chat akzeptieren, der laut Entwickler von Google Gemini abhängt.',
          'Betrachten Sie es nicht als App für lokale KI: Nur die Besprechungsnotizen werden als auf dem Gerät laufend beschrieben. Brauchen Sie heute lokale Modelle, vergleichen Sie zuerst die Alternativen, und lesen Sie die Datenschutzerklärung und die Bedingungen von Google, bevor Sie private Notizen hinzufügen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Kuku](https://www.kuku.mom/) — Produktbeschreibung.',
          '[Kuku auf GitHub](https://github.com/kuku-mom/kuku) — README, MIT-Lizenz, Aktivität.',
          '[Release 0.6.0](https://github.com/kuku-mom/kuku/releases/tag/0.6.0) — Version, Datum, Dateien, Voraussetzungen der Besprechungsnotizen.',
          '[Preise](https://www.kuku.mom/pricing) — Pläne, Gemini-Schlüssel, lokale LLMs auf der Roadmap.',
          '[Datenschutzerklärung](https://www.kuku.mom/privacy) — Aussage zur Datenverarbeitung.',
          '[Nutzungsbedingungen](https://www.kuku.mom/terms) — Lizenzeinräumung, anwendbares Recht.',
          '[Hinweise zu den Besprechungsnotizen](https://github.com/kuku-mom/kuku/blob/main/apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md) — Modelle auf dem Gerät.',
          '[Gemini-Anbieter](https://github.com/kuku-mom/kuku/blob/main/crates/kuku-ai/src/provider/gemini.rs) — KI-Anbieter im Quellcode.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Atomic Review](/de/power-local-llm/atomic-review) — eine quelloffene Wissensdatenbank mit Ollama-Option.',
          '[Tolaria Review](/de/power-local-llm/tolaria-review) — Markdown-Notizen mit Git und KI-Agenten.',
          '[Hillnote Review](/de/power-local-llm/hillnote-review) — Markdown-Notizen mit KI auf dem Gerät.',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI.',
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
    theme: 'Overview & Reference',
    heroImage: '/images/kuku-review-hero-es.webp',
    title: 'Reseña de Kuku: notas en Markdown para Mac con chat de IA de Gemini y notas de reuniones',
    seoTitle: 'Reseña de Kuku: notas Markdown para Mac con Gemini',
    intro: 'Kuku es una app de notas en Markdown para Mac que guarda las notas como archivos simples y añade un chat de IA que las edita. Esta reseña muestra dónde se ejecuta su IA, qué se queda en el dispositivo, cómo instalarla y qué conviene revisar primero.',
    metaDescription: 'Reseña de Kuku: app Markdown de código abierto para Mac. Chat de IA con Gemini; reuniones en el dispositivo, según el desarrollador. Sin pruebas propias.',
    twitterDescription: 'Reseña de Kuku: notas Markdown para Mac con un chat de IA que usa Google Gemini y notas de reuniones que, según el desarrollador, se ejecutan en el dispositivo. Qué se ejecuta dónde y qué revisar.',
    audience: 'Usuarios de Mac que quieren notas Markdown como archivos simples más un chat de IA y saber qué partes se ejecutan en el dispositivo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kuku review',
    targetKeywords: [
      'reseña kuku',
      'kuku app markdown',
      'kuku.mom',
      'kuku notas de reuniones',
      'ia local notas mac',
      'notas markdown ia mac',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kuku es una app de notas Markdown de código abierto para macOS que clasificamos como híbrida: según el desarrollador, tus notas son archivos simples en tu Mac y las notas de reuniones se transcriben en el dispositivo, pero el chat de IA y las ediciones se ejecutan en Google Gemini, el único proveedor de IA que el desarrollador indica hoy.** Esta reseña cubre la versión 0.6.0 y se basa en páginas públicas y archivos fuente, no en pruebas propias.',
    quickAnswerTop: {
      es: {
        question: '¿Es Kuku una app de IA local?',
        answer: 'Solo en parte. El desarrollador dice que las notas de reuniones se transcriben en el dispositivo, pero su página de precios indica que el chat de IA usa Google Gemini y presenta los modelos locales como previstos.',
        bullets: [
          'En el plan gratuito introduces tu propia clave de API de Gemini y, según el desarrollador, las solicitudes van a Google con tu cuenta.',
          'En el plan Pro, según el desarrollador, las solicitudes de IA se enrutan por su propio servicio kuku.mom.',
          'La descarga actual es para Mac con Apple Silicon; el desarrollador indica que Windows y Linux llegarán pronto.',
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Obtener Kuku',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es Kuku',
        anchor: 'what-is-kuku',
      },
      {
        label: 'Local o nube',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Notas de reuniones',
        anchor: 'meeting-notes',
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
            text: 'Kuku es una app de notas para Mac en la que un chat de IA lee y edita tus archivos Markdown y muestra cada cambio como un diff que puedes revisar.',
          },
          {
            type: 'plain-terms',
            text: 'Según el desarrollador, las notas siguen siendo archivos simples en tu Mac, el chat de IA llama a Google Gemini y solo la transcripción de reuniones se ejecuta en el dispositivo.',
          },
        ],
        items: [
          'Chat de IA: el desarrollador indica Google Gemini como único proveedor compatible hoy.',
          'Parte en el dispositivo: las notas de reuniones transcriben audio en el Mac, según el desarrollador; el primer uso descarga unos 1.76 GB de modelos.',
          'Plataforma: por ahora solo macOS; el desarrollador indica que Windows y Linux llegarán pronto.',
          'Código: un archivo de licencia MIT en el repositorio público de GitHub.',
          'Coste: el desarrollador indica un plan gratuito con tu propia clave de Gemini; Pro figura a 10 dólares estadounidenses al mes tras la beta pública.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtener Kuku',
        content: [
          '**La versión 0.6.0 incluye una imagen de disco de macOS para Apple Silicon y el README nombra además un comando de Homebrew.**',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            Elemento: 'Descarga para Mac',
            Enlace: '[GitHub Releases](https://github.com/kuku-mom/kuku/releases)',
          },
          {
            Elemento: 'Homebrew',
            Enlace: '`brew install kuku-mom/kuku/kuku`',
          },
          {
            Elemento: 'Código fuente',
            Enlace: '[GitHub](https://github.com/kuku-mom/kuku)',
          },
          {
            Elemento: 'Sitio web',
            Enlace: '[kuku.mom](https://www.kuku.mom)',
          },
          {
            Elemento: 'Política de privacidad',
            Enlace: '[Política de privacidad de Kuku](https://www.kuku.mom/privacy)',
          },
          {
            Elemento: 'Términos del servicio',
            Enlace: '[Términos de Kuku](https://www.kuku.mom/terms)',
          },
        ],
        note: 'La versión 0.6.0 adjunta Kuku_0.6.0_aarch64.dmg y un archivo de la app; no vimos ningún archivo para Mac Intel ni para Windows. El sitio del desarrollador indica que Windows y Linux llegarán pronto. Según las notas de la versión, las notas de reuniones requieren un Mac con Apple Silicon y macOS 15 o posterior.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Atributo',
          'Kuku',
        ],
        rows: [
          {
            Atributo: 'Versión',
            Kuku: '0.6.0, publicada el 10 de octubre de 2026',
          },
          {
            Atributo: 'Última actualización upstream',
            Kuku: '10 de octubre de 2026',
          },
          {
            Atributo: 'Tipo',
            Kuku: 'App de escritorio para macOS',
          },
          {
            Atributo: 'Se ejecuta',
            Kuku: 'Híbrido según el desarrollador: chat Gemini, reuniones locales',
          },
          {
            Atributo: 'Funciona con LLM locales',
            Kuku: 'No; el desarrollador lo indica como previsto',
          },
          {
            Atributo: 'Chat con las notas',
            Kuku: 'Sí, según el desarrollador',
          },
          {
            Atributo: 'Licencia',
            Kuku: 'MIT (archivo del repositorio)',
          },
          {
            Atributo: 'Precio',
            Kuku: 'Gratis + plan Pro, según el desarrollador',
          },
        ],
      },
      whatIs: {
        id: 'what-is-kuku',
        title: 'Qué es Kuku',
        content: [
          '**Kuku abre una carpeta de archivos Markdown normales como bóveda y añade wikilinks, backlinks y una vista de grafo.** El código lo publica la organización de GitHub kuku-mom y el pie de kuku.mom indica una dirección comercial en Fishkill, Nueva York, Estados Unidos; la política de privacidad no nombra ninguna entidad jurídica. Entre las funciones que describe el desarrollador están:',
        ],
        items: [
          'Un editor Markdown con wikilinks, backlinks y vistas de grafo en 2D y 3D.',
          'Un chat de IA con modos Agent, Ask e Inline que propone ediciones como diffs que apruebas antes de aplicarlas.',
          'Indexación local y búsqueda de texto completo, que el plan gratuito incluye.',
          'Un Planner (nuevo en 0.6.0) que une tareas en Markdown con Calendario y Recordatorios de Apple.',
          'Notas de reuniones (nuevas en 0.6.0) que guardan una transcripción con etiquetas de interlocutor en tu Markdown.',
          'Sincronización cifrada mediante el servicio Pro del desarrollador o un servidor autoalojado del repositorio, según el desarrollador.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Local o nube: dónde se procesan tus notas',
        content: [
          '**Según la página de precios del desarrollador, el chat de IA necesita Google Gemini, así que el texto con el que trabaja va a Google o, en el plan Pro, al servicio del desarrollador.** La página de precios dice que Gemini es hoy el único proveedor compatible y que OpenAI, Anthropic y los LLM locales están en la hoja de ruta. En el plan gratuito, según el desarrollador, añades tu propia clave de API de Gemini, las solicitudes van a Google con tu cuenta y no pasan por la facturación del desarrollador. En Pro, según el desarrollador, las solicitudes de IA se enrutan por kuku.mom.',
          'La página de inicio del desarrollador también describe la app como offline-first y dice que nunca envía tus datos sin permiso. Esas afirmaciones conviven con el requisito de Gemini, y las páginas no aclaran si las funciones de IA funcionan sin conexión. No monitorizamos el tráfico de red.',
          'La política de privacidad, actualizada el 14 de abril de 2026, dice con palabras del desarrollador que los datos locales “siguen bajo tu control a menos que elijas sincronizarlos o subirlos”. No describe cómo trata un proveedor de IA el texto que envía el chat, así que lee también los términos de Google para tu clave de Gemini.',
        ],
      },
      meetingNotes: {
        id: 'meeting-notes',
        title: 'Notas de reuniones: lo que según el desarrollador se ejecuta en el dispositivo',
        content: [
          '**Según las notas de la versión 0.6.0 del desarrollador, las notas de reuniones transcriben el audio del micrófono y del sistema en el Mac, añaden etiquetas de interlocutor y guardan el resultado en Markdown.**',
          'Las notas de la versión indican que la función requiere un Mac con Apple Silicon y macOS 15 o posterior, descarga unos 1.76 GB de modelos en el primer uso y pide permisos de audio. Un archivo de avisos del repositorio nombra el modelo de voz Qwen3-ASR-0.6B (8 bits) y un modelo de interlocutores Sortformer, y dice que la inferencia se ejecuta en el Mac del usuario. Las notas añaden que “las notas guardadas siguen los ajustes de sincronización de tu bóveda”, así que una nota que sincronizas con un servicio en la nube sale del dispositivo aunque la transcripción no lo hiciera.',
          'Grabar una reunión implica grabar a otras personas, así que revisa las reglas de consentimiento del lugar donde estáis tú y los participantes. Es información general, no asesoramiento jurídico.',
        ],
        note: 'No probamos la precisión, la velocidad ni los idiomas de la transcripción.',
      },
      openPoints: {
        id: 'open-points',
        title: 'Qué revisar antes de empezar',
        content: [
          '**Ninguno de estos puntos descarta Kuku, pero conviene mirar cada uno antes de depender de la app.**',
        ],
        items: [
          'La política de privacidad no dice cómo se tratan las solicitudes de IA y, para tu propia clave de Gemini, rigen los términos de Google.',
          'La política dice que el desarrollador puede recoger tipo de dispositivo, versión de la app y registros de fallos y usar proveedores de analítica; no inspeccionamos el tráfico de red.',
          'La página de inicio llama a la app offline-first, pero el chat de IA depende de Gemini; comprueba qué funciones sirven sin conexión.',
          'Los términos conceden una licencia personal para el software en código objeto y remiten a un archivo de licencia aparte; el archivo del repositorio es MIT. Lee ambos antes de redistribuir.',
          'La política y los términos no nombran ninguna empresa; el pie indica una dirección en Fishkill, Nueva York, y los términos eligen la ley de Nueva York.',
          'La última actualización upstream fue el 10 de octubre de 2026, por lo que el aviso de proyecto inactivo basado en la fecha está desactivado; se aplica tras 90 días sin actualización.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y planes',
        content: [
          '**La página de precios indica un plan gratuito y, tras la beta pública, un plan Pro a 10 dólares estadounidenses al mes.** El plan gratuito (0 dólares) incluye el editor, la búsqueda local y el chat de IA con tu propia clave de Gemini, que Google te cobra directamente. Durante la beta pública, según la página, todos los usuarios tienen las funciones Pro sin facturación.',
          'Pro añade una cuenta gestionada de kuku.mom, solicitudes de IA con seguimiento de uso y espacios de sincronización cifrada. Team figura a 15 dólares por puesto al mes como próximamente y Enterprise se presupuesta bajo petición. Leímos estos precios el 24 de diciembre de 2026; pueden cambiar.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Kuku frente a las alternativas',
        content: [
          'Estas cuatro entradas del directorio también guardan notas con funciones de IA.',
        ],
        columns: [
          'App',
          'Formato',
          'Precio y licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: 'Kuku',
            Formato: 'App de escritorio para Mac',
            'Precio y licencia': 'Gratis + Pro, MIT',
            'Diferencia clave': 'Chat Gemini; reuniones locales según el desarrollador',
          },
          {
            App: '[Atomic](/es/power-local-llm/atomic-review)',
            Formato: 'Escritorio, servidor, cliente iOS',
            'Precio y licencia': 'Gratis + nube de pago, MIT',
            'Diferencia clave': 'Etiquetado auto, opción Ollama',
          },
          {
            App: '[Tolaria](/es/power-local-llm/tolaria-review)',
            Formato: 'App de escritorio',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Diferencia clave': 'Bóveda con Git, agentes de IA',
          },
          {
            App: '[Hillnote](/es/power-local-llm/hillnote-review)',
            Formato: 'Mac, Windows, iPhone, Android',
            'Precio y licencia': 'Gratis + de pago, propietaria',
            'Diferencia clave': 'IA local con Ollama',
          },
          {
            App: '[Logseq](/es/power-local-llm/logseq-review)',
            Formato: 'Escritorio y móvil',
            'Precio y licencia': 'Gratis + sync de pago, AGPL-3.0',
            'Diferencia clave': 'Outliner local-first',
          },
        ],
        note: 'Los datos de las otras herramientas proceden de nuestras entradas del directorio y pueden cambiar; revisa cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Kuku con Ollama u otros modelos locales?',
            a: 'Hoy no, según el desarrollador. La página de precios dice que Gemini es el único proveedor compatible y presenta los LLM locales como previstos.',
          },
          {
            q: '¿Puedo usar Kuku en Windows o Linux?',
            a: 'Todavía no. El desarrollador indica ambos como próximamente y la versión 0.6.0 solo incluye un archivo para macOS.',
          },
          {
            q: '¿Necesitan conexión a internet las notas de reuniones?',
            a: 'El desarrollador dice que el procesamiento de audio se queda en tu dispositivo, pero el primer uso descarga unos 1.76 GB de modelos. No lo probamos sin conexión.',
          },
          {
            q: '¿Qué plan necesito para el chat de IA?',
            a: 'Según el desarrollador, el plan gratuito funciona con tu propia clave de API de Gemini y Pro enruta las solicitudes por kuku.mom. Durante la beta pública, según el desarrollador, todos los usuarios tienen las funciones Pro.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Kuku merece una mirada si usas un Mac, quieres notas Markdown como archivos simples y aceptas un chat de IA que, según el desarrollador, depende de Google Gemini.',
          'No lo trates como una app de IA local: solo las notas de reuniones se describen como ejecutadas en el dispositivo. Si necesitas modelos locales hoy, compara primero las alternativas y lee la política de privacidad y los términos de Google antes de añadir notas privadas.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Kuku](https://www.kuku.mom/) — resumen del producto.',
          '[Kuku en GitHub](https://github.com/kuku-mom/kuku) — README, licencia MIT, actividad.',
          '[Versión 0.6.0](https://github.com/kuku-mom/kuku/releases/tag/0.6.0) — versión, fecha, archivos, requisitos de las notas de reuniones.',
          '[Precios](https://www.kuku.mom/pricing) — planes, clave de Gemini, LLM locales en la hoja de ruta.',
          '[Política de privacidad](https://www.kuku.mom/privacy) — declaración sobre el tratamiento de datos.',
          '[Términos del servicio](https://www.kuku.mom/terms) — concesión de licencia, ley aplicable.',
          '[Avisos de las notas de reuniones](https://github.com/kuku-mom/kuku/blob/main/apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md) — modelos en el dispositivo.',
          '[Proveedor Gemini](https://github.com/kuku-mom/kuku/blob/main/crates/kuku-ai/src/provider/gemini.rs) — proveedor de IA en el código fuente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Atomic](/es/power-local-llm/atomic-review) — una base de conocimiento de código abierto con opción de Ollama.',
          '[Reseña de Tolaria](/es/power-local-llm/tolaria-review) — notas Markdown con Git y agentes de IA.',
          '[Reseña de Hillnote](/es/power-local-llm/hillnote-review) — notas Markdown con IA en el dispositivo.',
          '[Directorio de apps de IA local](/es/directory) — más herramientas de IA local.',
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
    theme: 'Overview & Reference',
    heroImage: '/images/kuku-review-hero-fr.webp',
    title: 'Avis Kuku : notes Markdown pour Mac avec chat IA Gemini et notes de réunion',
    seoTitle: 'Avis Kuku : notes Markdown pour Mac avec IA Gemini',
    intro: 'Kuku est une appli de notes Markdown pour Mac qui garde les notes en fichiers simples et ajoute un chat IA qui les modifie. Cet avis montre où tourne son IA, ce qui reste sur l’appareil, comment l’installer et ce qu’il faut vérifier d’abord.',
    metaDescription: 'Avis Kuku : appli Markdown open source pour Mac. Chat IA via Google Gemini, notes de réunion sur l’appareil selon l’éditeur. Non testé en pratique.',
    twitterDescription: 'Avis Kuku : notes Markdown pour Mac avec un chat IA qui utilise Google Gemini et des notes de réunion qui, selon l’éditeur, tournent sur l’appareil. Ce qui tourne où, et quoi vérifier.',
    audience: 'Utilisateurs de Mac qui veulent des notes Markdown en fichiers simples avec un chat IA et savoir quelles parties tournent sur l’appareil.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kuku review',
    targetKeywords: [
      'avis kuku',
      'kuku appli markdown',
      'kuku.mom',
      'kuku notes de réunion',
      'ia locale notes mac',
      'notes markdown ia mac',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kuku est une appli de notes Markdown open source pour macOS que nous classons comme hybride : selon l’éditeur, vos notes sont des fichiers simples sur votre Mac et les notes de réunion sont transcrites sur l’appareil, mais le chat IA et les modifications passent par Google Gemini, le seul fournisseur d’IA que l’éditeur indique aujourd’hui.** Cet avis porte sur la version 0.6.0 et s’appuie sur des pages publiques et des fichiers source, non sur un test en pratique.',
    quickAnswerTop: {
      fr: {
        question: 'Kuku est-elle une appli d’IA locale ?',
        answer: 'En partie seulement. L’éditeur dit que les notes de réunion sont transcrites sur l’appareil, mais sa page de tarifs indique que le chat IA utilise Google Gemini et présente les modèles locaux comme prévus.',
        bullets: [
          'Dans l’offre gratuite, vous saisissez votre propre clé d’API Gemini ; selon l’éditeur, les requêtes partent alors chez Google avec votre compte.',
          'Dans l’offre Pro, selon l’éditeur, les requêtes IA passent par son propre service kuku.mom.',
          'Le téléchargement actuel vise les Mac Apple Silicon ; l’éditeur annonce Windows et Linux comme bientôt disponibles.',
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Obtenir Kuku',
        anchor: 'get-it',
      },
      {
        label: 'En un coup d’œil',
        anchor: 'at-a-glance',
      },
      {
        label: 'Ce qu’est Kuku',
        anchor: 'what-is-kuku',
      },
      {
        label: 'Local ou cloud',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Notes de réunion',
        anchor: 'meeting-notes',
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
        label: 'Lectures liées',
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
            text: 'Kuku est une appli de notes pour Mac où un chat IA lit et modifie vos fichiers Markdown et affiche chaque changement sous forme de diff à relire.',
          },
          {
            type: 'plain-terms',
            text: 'Selon l’éditeur, les notes restent des fichiers simples sur votre Mac, le chat IA appelle Google Gemini et seule la transcription des réunions tourne sur l’appareil.',
          },
        ],
        items: [
          'Chat IA : l’éditeur indique Google Gemini comme seul fournisseur pris en charge aujourd’hui.',
          'Partie sur l’appareil : les notes de réunion transcrivent l’audio sur le Mac, selon l’éditeur ; le premier usage télécharge environ 1.76 Go de modèles.',
          'Plateforme : macOS seulement pour l’instant ; l’éditeur annonce Windows et Linux comme bientôt disponibles.',
          'Code : un fichier de licence MIT dans le dépôt GitHub public.',
          'Coût : l’éditeur indique une offre gratuite avec votre propre clé Gemini ; Pro est annoncée à 10 dollars US par mois après la bêta publique.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Kuku',
        content: [
          '**La version 0.6.0 propose une image disque macOS pour Apple Silicon, et le README cite en plus une commande Homebrew.**',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Téléchargement Mac',
            Lien: '[GitHub Releases](https://github.com/kuku-mom/kuku/releases)',
          },
          {
            'Élément': 'Homebrew',
            Lien: '`brew install kuku-mom/kuku/kuku`',
          },
          {
            'Élément': 'Code source',
            Lien: '[GitHub](https://github.com/kuku-mom/kuku)',
          },
          {
            'Élément': 'Site web',
            Lien: '[kuku.mom](https://www.kuku.mom)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Lien: '[Politique de confidentialité de Kuku](https://www.kuku.mom/privacy)',
          },
          {
            'Élément': 'Conditions d’utilisation',
            Lien: '[Conditions de Kuku](https://www.kuku.mom/terms)',
          },
        ],
        note: 'La version 0.6.0 joint Kuku_0.6.0_aarch64.dmg et une archive de l’appli ; nous n’avons vu aucun fichier pour Mac Intel ni pour Windows. Le site de l’éditeur annonce Windows et Linux comme bientôt disponibles. Selon les notes de version, les notes de réunion exigent un Mac Apple Silicon sous macOS 15 ou plus récent.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En un coup d’œil',
        columns: [
          'Attribut',
          'Kuku',
        ],
        rows: [
          {
            Attribut: 'Version',
            Kuku: '0.6.0, publiée le 10 octobre 2026',
          },
          {
            Attribut: 'Dernière mise à jour amont',
            Kuku: '10 octobre 2026',
          },
          {
            Attribut: 'Type',
            Kuku: 'Appli de bureau pour macOS',
          },
          {
            Attribut: 'Fonctionnement',
            Kuku: 'Hybride selon l’éditeur : chat Gemini, réunions locales',
          },
          {
            Attribut: 'Compatible LLM locaux',
            Kuku: 'Non ; prévu selon l’éditeur',
          },
          {
            Attribut: 'Chat avec les notes',
            Kuku: 'Oui, selon l’éditeur',
          },
          {
            Attribut: 'Licence',
            Kuku: 'MIT (fichier du dépôt)',
          },
          {
            Attribut: 'Prix',
            Kuku: 'Gratuit + offre Pro, selon l’éditeur',
          },
        ],
      },
      whatIs: {
        id: 'what-is-kuku',
        title: 'Ce qu’est Kuku',
        content: [
          '**Kuku ouvre un dossier de fichiers Markdown ordinaires comme coffre et y ajoute wikilinks, rétroliens et vue en graphe.** Le code est publié par l’organisation GitHub kuku-mom, et le pied de page de kuku.mom indique une adresse professionnelle à Fishkill, New York, États-Unis ; la politique de confidentialité ne nomme aucune entité juridique. Parmi les fonctions décrites par l’éditeur :',
        ],
        items: [
          'Un éditeur Markdown avec wikilinks, rétroliens et vues en graphe 2D et 3D.',
          'Un chat IA avec les modes Agent, Ask et Inline, qui propose des modifications sous forme de diffs que vous validez avant application.',
          'Une indexation locale et une recherche plein texte, que l’offre gratuite mentionne.',
          'Un Planner (nouveau dans la 0.6.0) qui réunit les tâches Markdown avec Calendrier et Rappels d’Apple.',
          'Des notes de réunion (nouvelles dans la 0.6.0) qui enregistrent une transcription avec étiquettes d’intervenants dans votre Markdown.',
          'Une synchronisation chiffrée via le service Pro de l’éditeur, ou un serveur auto-hébergé issu du dépôt, selon l’éditeur.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Local ou cloud : où vos notes sont traitées',
        content: [
          '**Selon la page de tarifs de l’éditeur, le chat IA exige Google Gemini : le texte traité part donc chez Google ou, dans l’offre Pro, vers le service de l’éditeur.** La page de tarifs indique que Gemini est le seul fournisseur pris en charge aujourd’hui et que OpenAI, Anthropic et les LLM locaux figurent sur la feuille de route. Dans l’offre gratuite, selon l’éditeur, vous ajoutez votre propre clé d’API Gemini, les requêtes partent chez Google avec votre compte et ne passent pas par la facturation de l’éditeur. Dans Pro, selon l’éditeur, les requêtes IA sont acheminées par kuku.mom.',
          'La page d’accueil de l’éditeur décrit aussi l’appli comme offline-first et dit qu’elle n’envoie jamais vos données sans autorisation. Ces affirmations côtoient l’exigence de Gemini, et les pages ne précisent pas si les fonctions IA marchent hors ligne. Nous n’avons pas observé le trafic réseau.',
          'La politique de confidentialité, mise à jour le 14 avril 2026, dit dans les mots de l’éditeur que les données locales « restent sous votre contrôle, sauf si vous choisissez de les synchroniser ou de les téléverser ». Elle ne décrit pas comment un fournisseur d’IA traite le texte envoyé par le chat ; lisez donc aussi les conditions de Google pour votre clé Gemini.',
        ],
      },
      meetingNotes: {
        id: 'meeting-notes',
        title: 'Notes de réunion : ce qui, selon l’éditeur, tourne sur l’appareil',
        content: [
          '**Selon les notes de version 0.6.0 de l’éditeur, les notes de réunion transcrivent l’audio du micro et du système sur le Mac, ajoutent des étiquettes d’intervenants et enregistrent le résultat en Markdown.**',
          'Les notes de version indiquent que la fonction exige un Mac Apple Silicon sous macOS 15 ou plus récent, télécharge environ 1.76 Go de modèles au premier usage et demande des autorisations audio. Un fichier de mentions du dépôt nomme le modèle vocal Qwen3-ASR-0.6B (8 bits) et un modèle d’intervenants Sortformer, et dit que l’inférence s’exécute sur le Mac de l’utilisateur. Les notes de version ajoutent que « les notes enregistrées suivent les réglages de synchronisation de votre coffre » : une note que vous synchronisez avec un service cloud quitte donc l’appareil, même si la transcription, elle, y est restée.',
          'Enregistrer une réunion revient à enregistrer d’autres personnes ; vérifiez les règles de consentement du lieu où vous et les participants vous trouvez. Il s’agit d’une information générale, non d’un conseil juridique.',
        ],
        note: 'Nous n’avons pas testé la précision, la vitesse ni la couverture linguistique de la transcription.',
      },
      openPoints: {
        id: 'open-points',
        title: 'À vérifier avant de commencer',
        content: [
          '**Aucun de ces points n’écarte Kuku, mais chacun mérite un coup d’œil avant de vous y fier.**',
        ],
        items: [
          'La politique de confidentialité ne dit pas comment les requêtes IA sont traitées, et les conditions de Google s’appliquent à votre propre clé Gemini.',
          'La politique dit que l’éditeur peut collecter le type d’appareil, la version de l’appli et des journaux de plantage, et recourir à des services d’analyse ; nous n’avons pas inspecté le trafic réseau.',
          'La page d’accueil qualifie l’appli d’offline-first, alors que le chat IA dépend de Gemini ; vérifiez quelles fonctions marchent sans connexion.',
          'Les conditions accordent une licence personnelle sur le logiciel en code objet et renvoient à un fichier de licence distinct ; le fichier du dépôt est MIT. Lisez les deux avant toute redistribution.',
          'La politique et les conditions ne nomment aucune société ; le pied de page indique une adresse à Fishkill, New York, et les conditions choisissent le droit de New York.',
          'La dernière mise à jour amont date du 10 octobre 2026 : l’alerte de projet inactif fondée sur la date est donc désactivée ; elle s’applique après 90 jours sans mise à jour.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et offres',
        content: [
          '**La page de tarifs indique une offre gratuite et, après la bêta publique, une offre Pro à 10 dollars US par mois.** L’offre gratuite (0 dollar) couvre l’éditeur, la recherche locale et le chat IA avec votre propre clé Gemini, que Google vous facture directement. Pendant la bêta publique, selon la page, chaque utilisateur a les fonctions Pro sans facturation.',
          'Pro ajoute un compte kuku.mom géré, des requêtes IA avec suivi d’usage et des espaces de synchronisation chiffrés. Team est annoncée à 15 dollars US par poste et par mois comme bientôt disponible, et Enterprise est sur devis. Nous avons lu ces prix le 24 décembre 2026 ; ils peuvent changer.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Kuku face aux alternatives',
        content: [
          'Ces quatre fiches du répertoire gardent aussi des notes avec des fonctions IA.',
        ],
        columns: [
          'Appli',
          'Forme',
          'Prix et licence',
          'Différence clé',
        ],
        rows: [
          {
            Appli: 'Kuku',
            Forme: 'Appli de bureau Mac',
            'Prix et licence': 'Gratuit + Pro, MIT',
            'Différence clé': 'Chat Gemini ; réunions locales selon l’éditeur',
          },
          {
            Appli: '[Atomic](/fr/power-local-llm/atomic-review)',
            Forme: 'Bureau, serveur, client iOS',
            'Prix et licence': 'Gratuit + cloud payant, MIT',
            'Différence clé': 'Étiquetage auto, option Ollama',
          },
          {
            Appli: '[Tolaria](/fr/power-local-llm/tolaria-review)',
            Forme: 'Appli de bureau',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Différence clé': 'Coffre Git, agents IA',
          },
          {
            Appli: '[Hillnote](/fr/power-local-llm/hillnote-review)',
            Forme: 'Mac, Windows, iPhone, Android',
            'Prix et licence': 'Gratuit + payant, propriétaire',
            'Différence clé': 'IA locale via Ollama',
          },
          {
            Appli: '[Logseq](/fr/power-local-llm/logseq-review)',
            Forme: 'Bureau et mobile',
            'Prix et licence': 'Gratuit + synchro payante, AGPL-3.0',
            'Différence clé': 'Outliner local-first',
          },
        ],
        note: 'Les informations sur les autres outils viennent de nos fiches du répertoire et peuvent changer ; vérifiez chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Kuku fonctionne-t-elle avec Ollama ou d’autres modèles locaux ?',
            a: 'Pas aujourd’hui, selon l’éditeur. La page de tarifs indique que Gemini est le seul fournisseur pris en charge et présente les LLM locaux comme prévus.',
          },
          {
            q: 'Puis-je utiliser Kuku sous Windows ou Linux ?',
            a: 'Pas encore. L’éditeur annonce les deux comme bientôt disponibles, et la version 0.6.0 ne contient qu’un fichier macOS.',
          },
          {
            q: 'Les notes de réunion exigent-elles une connexion internet ?',
            a: 'L’éditeur dit que le traitement audio reste sur votre appareil, mais le premier usage télécharge environ 1.76 Go de modèles. Nous ne l’avons pas testé hors ligne.',
          },
          {
            q: 'De quelle offre ai-je besoin pour le chat IA ?',
            a: 'Selon l’éditeur, l’offre gratuite fonctionne avec votre propre clé d’API Gemini, et Pro fait passer les requêtes par kuku.mom. Pendant la bêta publique, selon l’éditeur, tous les utilisateurs ont les fonctions Pro.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Kuku mérite un coup d’œil si vous utilisez un Mac, voulez des notes Markdown en fichiers simples et acceptez un chat IA qui, selon l’éditeur, dépend de Google Gemini.',
          'Ne la considérez pas comme une appli d’IA locale : seules les notes de réunion sont décrites comme tournant sur l’appareil. Si vous avez besoin de modèles locaux dès maintenant, comparez d’abord les alternatives, et lisez la politique de confidentialité et les conditions de Google avant d’ajouter des notes privées.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Kuku](https://www.kuku.mom/) — présentation du produit.',
          '[Kuku sur GitHub](https://github.com/kuku-mom/kuku) — README, licence MIT, activité.',
          '[Version 0.6.0](https://github.com/kuku-mom/kuku/releases/tag/0.6.0) — version, date, fichiers, prérequis des notes de réunion.',
          '[Tarifs](https://www.kuku.mom/pricing) — offres, clé Gemini, LLM locaux sur la feuille de route.',
          '[Politique de confidentialité](https://www.kuku.mom/privacy) — déclaration sur le traitement des données.',
          '[Conditions d’utilisation](https://www.kuku.mom/terms) — octroi de licence, droit applicable.',
          '[Mentions des notes de réunion](https://github.com/kuku-mom/kuku/blob/main/apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md) — modèles sur l’appareil.',
          '[Fournisseur Gemini](https://github.com/kuku-mom/kuku/blob/main/crates/kuku-ai/src/provider/gemini.rs) — fournisseur d’IA dans le code source.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures liées',
        items: [
          '[Avis Atomic](/fr/power-local-llm/atomic-review) — une base de connaissances open source avec option Ollama.',
          '[Avis Tolaria](/fr/power-local-llm/tolaria-review) — notes Markdown avec Git et agents IA.',
          '[Avis Hillnote](/fr/power-local-llm/hillnote-review) — notes Markdown avec IA sur l’appareil.',
          '[Répertoire des applis d’IA locale](/fr/directory) — plus d’outils d’IA locale.',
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
    theme: 'Overview & Reference',
    heroImage: '/images/kuku-review-hero-ja.webp',
    title: 'Kukuレビュー：Gemini AIチャットと会議ノートを備えたMac向けMarkdownノート',
    seoTitle: 'Kukuレビュー：Gemini搭載Markdownノート',
    intro: 'KukuはノートをプレーンなファイルとしてMac上に保存し、編集するAIチャットを加えたMarkdownノートアプリです。このレビューでは、AIがどこで動くか、端末に残るもの、導入方法、最初に確認すべき点を説明します。',
    metaDescription: 'Kukuレビュー：Mac向けのオープンソースMarkdownノートアプリ。AIチャットはGoogle Gemini、会議ノートは開発元によると端末内で文字起こし。実機テストなし。',
    twitterDescription: 'Kukuレビュー：Google Geminiを使うAIチャットと、開発元によると端末内で動く会議ノートを備えたMac向けMarkdownノート。何がどこで動くか、確認点を解説。',
    audience: 'Markdownノートをプレーンなファイルで持ち、AIチャットも使いたく、どの部分が端末内で動くかを知りたいMacユーザー。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kuku review',
    targetKeywords: [
      'kuku レビュー',
      'kuku markdownアプリ',
      'kuku.mom',
      'kuku 会議ノート',
      'ローカルai ノート mac',
      'markdown ノート ai mac',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**KukuはmacOS向けのオープンソースMarkdownノートアプリで、当サイトでは「ハイブリッド」に分類します。開発元によると、ノートはMac上のプレーンなファイルで、会議ノートの文字起こしは端末内で行われます。一方、AIチャットと編集は、開発元が現時点で挙げる唯一のAIプロバイダーであるGoogle Gemini上で動きます。**対象はバージョン0.6.0で、実際の操作テストではなく公開ページとソースファイルに基づきます。',
    quickAnswerTop: {
      ja: {
        question: 'Kukuはローカルaiアプリですか？',
        answer: '一部のみです。開発元は会議ノートの文字起こしが端末内で行われるとしていますが、料金ページではAIチャットはGoogle Geminiを使い、ローカルモデルは計画中とされています。',
        bullets: [
          '無料プランでは自分のGemini APIキーを入力し、開発元によるとリクエストはあなたのアカウントでGoogleに送られます。',
          'Proプランでは、開発元によると、AIリクエストは自社のkuku.momサービス経由で送られます。',
          '現在のダウンロードはApple Silicon搭載Mac向けで、WindowsとLinuxは近日公開と開発元は記載しています。',
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'Kukuの入手',
        anchor: 'get-it',
      },
      {
        label: '一目でわかる概要',
        anchor: 'at-a-glance',
      },
      {
        label: 'Kukuとは',
        anchor: 'what-is-kuku',
      },
      {
        label: 'ローカルとクラウド',
        anchor: 'local-vs-cloud',
      },
      {
        label: '会議ノート',
        anchor: 'meeting-notes',
      },
      {
        label: '確認事項',
        anchor: 'open-points',
      },
      {
        label: '価格',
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
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'KukuはMac向けのノートアプリで、AIチャットがMarkdownファイルを読んで編集し、変更をレビュー可能な差分として表示します。',
          },
          {
            type: 'plain-terms',
            text: '開発元によると、ノートはMac上のプレーンなファイルのままで、AIチャットはGoogle Geminiを呼び出し、端末内で動くのは会議の文字起こしだけです。',
          },
        ],
        items: [
          'AIチャット：開発元は現時点の対応プロバイダーとしてGoogle Geminiのみを挙げています。',
          '端末内の部分：開発元によると会議ノートはMac上で音声を文字起こしし、初回利用時に約1.76 GBのモデルをダウンロードします。',
          'プラットフォーム：現在はmacOSのみで、WindowsとLinuxは近日公開と開発元は記載しています。',
          'コード：公開GitHubリポジトリにMITライセンスのファイルがあります。',
          '費用：開発元は自分のGeminiキーを使う無料プランを掲載し、Proは公開ベータ後に月額10米ドルとされています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Kukuの入手',
        content: [
          '**リリース0.6.0にはApple Silicon向けのmacOSディスクイメージがあり、READMEにはHomebrewのコマンドも記載されています。**',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': 'Macダウンロード',
            'リンク': '[GitHub Releases](https://github.com/kuku-mom/kuku/releases)',
          },
          {
            '項目': 'Homebrew',
            'リンク': '`brew install kuku-mom/kuku/kuku`',
          },
          {
            '項目': 'ソースコード',
            'リンク': '[GitHub](https://github.com/kuku-mom/kuku)',
          },
          {
            '項目': 'ウェブサイト',
            'リンク': '[kuku.mom](https://www.kuku.mom)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[Kukuのプライバシーポリシー](https://www.kuku.mom/privacy)',
          },
          {
            '項目': '利用規約',
            'リンク': '[Kukuの利用規約](https://www.kuku.mom/terms)',
          },
        ],
        note: 'リリース0.6.0にはKuku_0.6.0_aarch64.dmgとアプリのアーカイブが添付されており、Intel MacやWindows用のファイルは見当たりませんでした。開発元のサイトではWindowsとLinuxは近日公開とされています。リリースノートによると、会議ノートにはmacOS 15以降のApple Silicon搭載Macが必要です。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '一目でわかる概要',
        columns: [
          '項目',
          'Kuku',
        ],
        rows: [
          {
            '項目': 'バージョン',
            Kuku: '0.6.0、2026年10月10日公開',
          },
          {
            '項目': '最終アップストリーム更新',
            Kuku: '2026年10月10日',
          },
          {
            '項目': '種類',
            Kuku: 'macOS向けデスクトップアプリ',
          },
          {
            '項目': '動作',
            Kuku: '開発元によるとハイブリッド：Geminiチャット、会議は端末内',
          },
          {
            '項目': 'ローカルLLM対応',
            Kuku: '非対応（開発元は計画中と記載）',
          },
          {
            '項目': 'ノートとのチャット',
            Kuku: '対応（開発元による）',
          },
          {
            '項目': 'ライセンス',
            Kuku: 'MIT（リポジトリのファイル）',
          },
          {
            '項目': '価格',
            Kuku: '無料＋Proプラン（開発元による）',
          },
        ],
      },
      whatIs: {
        id: 'what-is-kuku',
        title: 'Kukuとは',
        content: [
          '**Kukuは通常のMarkdownファイルのフォルダをVaultとして開き、ウィキリンク、バックリンク、グラフビューを加えます。**コードはGitHub組織のkuku-momが公開しており、kuku.momのフッターにはアメリカ・ニューヨーク州フィッシュキルの事業所住所が記載されています。プライバシーポリシーには法人名の記載がありません。開発元が説明する機能には次のものがあります。',
        ],
        items: [
          'ウィキリンク、バックリンク、2Dと3Dのグラフビューを備えたMarkdownエディタ。',
          'Agent、Ask、Inlineの各モードを持ち、編集を差分として提案し、承認後に適用するAIチャット。',
          '無料プランに記載されているローカルのインデックス作成と全文検索。',
          'Markdownのタスクを Apple カレンダーと Apple リマインダーにつなぐPlanner（0.6.0で追加）。',
          '話者ラベル付きの文字起こしをMarkdownに保存する会議ノート（0.6.0で追加）。',
          '開発元によると、開発元のProサービス経由の暗号化同期、またはリポジトリのセルフホスト用サーバー。',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'ローカルとクラウド：ノートはどこで処理されるか',
        content: [
          '**開発元の料金ページによると、AIチャットにはGoogle Geminiが必要なため、処理対象のテキストはGoogleに、Proプランでは開発元のサービスに送られます。**料金ページには、Geminiが現時点で唯一の対応プロバイダーであり、OpenAI、Anthropic、ローカルLLMはロードマップ上にあると書かれています。開発元によると、無料プランでは自分のGemini APIキーを入力し、リクエストはあなたのアカウントでGoogleに送られ、開発元の課金は通りません。Proでは、開発元によるとAIリクエストはkuku.mom経由で送られます。',
          '開発元のホームページはアプリをオフラインファーストと表現し、許可なくデータを送信しないとも述べています。これらの記述はGeminiが必要という点と並んでおり、AI機能がオフラインで動くかどうかはページに明記されていません。ネットワーク通信は監視していません。',
          '2026年4月14日更新のプライバシーポリシーには、開発元の言葉で、ローカルデータは「同期やアップロードを選ばない限りあなたの管理下にある」と書かれています。チャットが送るテキストをAIプロバイダーがどう扱うかは説明されていないため、ご自身のGeminiキーについてGoogleの規約も確認してください。',
        ],
      },
      meetingNotes: {
        id: 'meeting-notes',
        title: '会議ノート：開発元が端末内で動くとする部分',
        content: [
          '**開発元の0.6.0リリースノートによると、会議ノートはMac上でマイクとシステム音声を文字起こしし、話者ラベルを付けて結果をMarkdownに保存します。**',
          'リリースノートには、この機能にはmacOS 15以降のApple Silicon搭載Macが必要で、初回利用時に約1.76 GBのモデルをダウンロードし、音声の許可を求めると書かれています。リポジトリの通知ファイルには、音声モデルQwen3-ASR-0.6B（8ビット）とSortformerの話者モデルが挙げられ、推論はユーザーのMac上で実行されると記されています。リリースノートは「保存したノートはVaultの同期設定に従う」とも述べており、クラウドサービスに同期したノートは、文字起こし自体が端末内で行われても端末の外に出ます。',
          '会議の録音は他の人の録音でもあるため、ご自身と参加者がいる場所の同意に関するルールを確認してください。これは一般的な情報であり、法的助言ではありません。',
        ],
        note: '文字起こしの精度、速度、対応言語は検証していません。',
      },
      openPoints: {
        id: 'open-points',
        title: '始める前に確認すること',
        content: [
          '**これらの点はいずれもKukuを除外する理由にはなりませんが、頼る前に確認する価値があります。**',
        ],
        items: [
          'プライバシーポリシーはAIリクエストの扱いを説明しておらず、ご自身のGeminiキーにはGoogleの規約が適用されます。',
          'ポリシーによると、開発元は端末の種類、アプリのバージョン、クラッシュログを収集し、分析サービスを利用する場合があります。ネットワーク通信は確認していません。',
          'ホームページはオフラインファーストとしていますが、AIチャットはGeminiに依存します。どの機能が接続なしで動くか確認してください。',
          '利用規約はオブジェクトコード形式のソフトウェアに対する個人向けライセンスを付与し、別のライセンスファイルを参照しています。リポジトリのファイルはMITです。再配布する前に両方を読んでください。',
          'ポリシーと規約に会社名はなく、フッターにはニューヨーク州フィッシュキルの住所があり、規約はニューヨーク州法を準拠法としています。',
          '最終アップストリーム更新は2026年10月10日のため、日付に基づく更新停止の警告はオフです。更新なしが90日を超えると適用されます。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '価格とプラン',
        content: [
          '**料金ページには無料プランと、公開ベータ後の月額10米ドルのProプランが載っています。**無料プラン（0米ドル）には、エディタ、ローカル検索、自分のGeminiキーを使うAIチャットが含まれ、Geminiの料金はGoogleから直接請求されます。公開ベータ中は、ページによると全ユーザーが課金なしでPro機能を使えます。',
          'Proには、管理されたkuku.momアカウント、利用量を記録するAIリクエスト、暗号化された同期ワークスペースが加わります。Teamは1席あたり月額15米ドルで近日公開、Enterpriseは要問い合わせとされています。これらの価格は2026年12月24日に確認したもので、変更される場合があります。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Kukuと代替アプリの比較',
        content: [
          'ノートをAI機能付きで扱うディレクトリ内の4つのエントリです。',
        ],
        columns: [
          'アプリ',
          '形態',
          '価格とライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'Kuku',
            '形態': 'Mac向けデスクトップ',
            '価格とライセンス': '無料＋Pro、MIT',
            '主な違い': 'Geminiチャット、会議は端末内（開発元）',
          },
          {
            'アプリ': '[Atomic](/ja/power-local-llm/atomic-review)',
            '形態': 'デスクトップ、サーバー、iOS',
            '価格とライセンス': '無料＋有料クラウド、MIT',
            '主な違い': '自動タグ付け、Ollama対応',
          },
          {
            'アプリ': '[Tolaria](/ja/power-local-llm/tolaria-review)',
            '形態': 'デスクトップアプリ',
            '価格とライセンス': '無料、AGPL-3.0',
            '主な違い': 'Git管理のVault、AIエージェント',
          },
          {
            'アプリ': '[Hillnote](/ja/power-local-llm/hillnote-review)',
            '形態': 'Mac、Windows、iPhone、Android',
            '価格とライセンス': '無料＋有料、プロプライエタリ',
            '主な違い': 'Ollamaによる端末内AI',
          },
          {
            'アプリ': '[Logseq](/ja/power-local-llm/logseq-review)',
            '形態': 'デスクトップとモバイル',
            '価格とライセンス': '無料＋有料同期、AGPL-3.0',
            '主な違い': 'ローカルファーストのアウトライナー',
          },
        ],
        note: '他のツールの詳細は当サイトのディレクトリ掲載情報によるもので、変更される場合があります。各プロジェクトでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'KukuはOllamaなどのローカルモデルで使えますか？',
            a: '開発元によると現時点では使えません。料金ページではGeminiが唯一の対応プロバイダーで、ローカルLLMは計画中とされています。',
          },
          {
            q: 'KukuはWindowsやLinuxで使えますか？',
            a: 'まだです。開発元は両方を近日公開と記載しており、リリース0.6.0にはmacOS用のファイルしかありません。',
          },
          {
            q: '会議ノートにはインターネット接続が必要ですか？',
            a: '開発元は音声処理が端末内にとどまるとしていますが、初回利用時に約1.76 GBのモデルをダウンロードします。オフラインでは試していません。',
          },
          {
            q: 'AIチャットにはどのプランが必要ですか？',
            a: '開発元によると、無料プランは自分のGemini APIキーで動作し、Proはkuku.mom経由でリクエストを送ります。公開ベータ中は、開発元によると全ユーザーがPro機能を使えます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'Macを使い、Markdownノートをプレーンなファイルで持ちたく、開発元によるとGoogle Geminiに依存するAIチャットを許容できるなら、Kukuは確認する価値があります。',
          'ローカルaiアプリとは考えないでください。端末内で動くと説明されているのは会議ノートだけです。今すぐローカルモデルが必要なら、まず代替アプリを比較し、非公開のノートを追加する前にプライバシーポリシーとGoogleの規約を読んでください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Kuku](https://www.kuku.mom/) — 製品の概要。',
          '[GitHubのKuku](https://github.com/kuku-mom/kuku) — README、MITライセンス、更新状況。',
          '[リリース0.6.0](https://github.com/kuku-mom/kuku/releases/tag/0.6.0) — バージョン、日付、ファイル、会議ノートの要件。',
          '[料金](https://www.kuku.mom/pricing) — プラン、Geminiキー、ロードマップ上のローカルLLM。',
          '[プライバシーポリシー](https://www.kuku.mom/privacy) — データの取り扱いに関する記述。',
          '[利用規約](https://www.kuku.mom/terms) — ライセンスの付与、準拠法。',
          '[会議ノートの通知ファイル](https://github.com/kuku-mom/kuku/blob/main/apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md) — 端末内モデル。',
          '[Geminiプロバイダー](https://github.com/kuku-mom/kuku/blob/main/crates/kuku-ai/src/provider/gemini.rs) — ソース内のAIプロバイダー。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Atomicレビュー](/ja/power-local-llm/atomic-review) — Ollamaも選べるオープンソースのナレッジベース。',
          '[Tolariaレビュー](/ja/power-local-llm/tolaria-review) — GitとAIエージェントを使うMarkdownノート。',
          '[Hillnoteレビュー](/ja/power-local-llm/hillnote-review) — 端末内AIを備えたMarkdownノート。',
          '[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。',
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
    theme: 'Overview & Reference',
    heroImage: '/images/kuku-review-hero-zh.webp',
    title: 'Kuku 评测：带 Gemini AI 聊天和会议笔记的 Mac Markdown 笔记应用',
    seoTitle: 'Kuku 评测：带 Gemini 的 Markdown 笔记',
    intro: 'Kuku 是一款 Mac 版 Markdown 笔记应用，笔记以纯文件保存，并提供可编辑笔记的 AI 聊天。本评测说明它的 AI 在哪里运行、哪些内容留在设备上、如何安装，以及应先检查什么。',
    metaDescription: 'Kuku 评测：面向 Mac 的开源 Markdown 笔记应用。AI 聊天使用 Google Gemini；据开发者称，会议笔记在设备上转录。未做实际测试。',
    twitterDescription: 'Kuku 评测：带 Google Gemini AI 聊天的 Mac Markdown 笔记，其会议笔记据开发者称在设备上运行。什么在哪里运行，以及需要检查什么。',
    audience: '想用纯文件保存 Markdown 笔记、同时用上 AI 聊天，并想知道哪些部分在设备上运行的 Mac 用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kuku review',
    targetKeywords: [
      'kuku 评测',
      'kuku markdown 应用',
      'kuku.mom',
      'kuku 会议笔记',
      '本地 ai 笔记 mac',
      'markdown 笔记 ai mac',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kuku 是一款面向 macOS 的开源 Markdown 笔记应用，我们将其归为混合型：据开发者称，笔记是 Mac 上的纯文件，会议笔记在设备上转录，但 AI 聊天和编辑运行在 Google Gemini 上，这是开发者目前列出的唯一 AI 提供商。**本评测针对 0.6.0 版本，依据公开页面和源文件，而非实际测试。',
    quickAnswerTop: {
      zh: {
        question: 'Kuku 是本地 AI 应用吗？',
        answer: '只有一部分是。开发者称会议笔记在设备上转录，但其定价页说明 AI 聊天使用 Google Gemini，并把本地模型列为计划中。',
        bullets: [
          '免费方案需要填入你自己的 Gemini API 密钥，据开发者称，请求会以你的账户发送给 Google。',
          '在 Pro 方案中，据开发者称，AI 请求通过其自有的 kuku.mom 服务转发。',
          '当前下载面向 Apple Silicon Mac；开发者把 Windows 和 Linux 列为即将推出。',
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '获取 Kuku',
        anchor: 'get-it',
      },
      {
        label: '概览',
        anchor: 'at-a-glance',
      },
      {
        label: 'Kuku 是什么',
        anchor: 'what-is-kuku',
      },
      {
        label: '本地与云端',
        anchor: 'local-vs-cloud',
      },
      {
        label: '会议笔记',
        anchor: 'meeting-notes',
      },
      {
        label: '待核实事项',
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
        label: '资料来源',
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
            text: 'Kuku 是一款 Mac 笔记应用，其 AI 聊天会读取并编辑你的 Markdown 文件，并把每处改动显示为可审阅的差异。',
          },
          {
            type: 'plain-terms',
            text: '据开发者称，笔记仍是 Mac 上的纯文件，AI 聊天调用 Google Gemini，只有会议转录在设备上运行。',
          },
        ],
        items: [
          'AI 聊天：开发者列出 Google Gemini 为目前唯一支持的提供商。',
          '设备端部分：据开发者称，会议笔记在 Mac 上转录音频；首次使用会下载约 1.76 GB 的模型。',
          '平台：目前仅支持 macOS；开发者把 Windows 和 Linux 列为即将推出。',
          '代码：公开的 GitHub 仓库中有 MIT 许可证文件。',
          '费用：开发者列出使用你自己 Gemini 密钥的免费方案；公开测试结束后 Pro 为每月 10 美元。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取 Kuku',
        content: [
          '**0.6.0 版本提供面向 Apple Silicon 的 macOS 磁盘映像，README 还给出了一条 Homebrew 命令。**',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': 'Mac 下载',
            '链接': '[GitHub Releases](https://github.com/kuku-mom/kuku/releases)',
          },
          {
            '项目': 'Homebrew',
            '链接': '`brew install kuku-mom/kuku/kuku`',
          },
          {
            '项目': '源代码',
            '链接': '[GitHub](https://github.com/kuku-mom/kuku)',
          },
          {
            '项目': '网站',
            '链接': '[kuku.mom](https://www.kuku.mom)',
          },
          {
            '项目': '隐私政策',
            '链接': '[Kuku 隐私政策](https://www.kuku.mom/privacy)',
          },
          {
            '项目': '服务条款',
            '链接': '[Kuku 服务条款](https://www.kuku.mom/terms)',
          },
        ],
        note: '0.6.0 版本附带 Kuku_0.6.0_aarch64.dmg 和一个应用压缩包；我们没有看到 Intel Mac 或 Windows 的文件。开发者网站把 Windows 和 Linux 列为即将推出。发行说明称，会议笔记需要运行 macOS 15 或更高版本的 Apple Silicon Mac。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '概览',
        columns: [
          '属性',
          'Kuku',
        ],
        rows: [
          {
            '属性': '版本',
            Kuku: '0.6.0，2026年10月10日发布',
          },
          {
            '属性': '上游最近更新',
            Kuku: '2026年10月10日',
          },
          {
            '属性': '类型',
            Kuku: 'macOS 桌面应用',
          },
          {
            '属性': '运行方式',
            Kuku: '据开发者称为混合：Gemini 聊天，会议在设备端',
          },
          {
            '属性': '支持本地 LLM',
            Kuku: '否；开发者称计划中',
          },
          {
            '属性': '与笔记聊天',
            Kuku: '是（据开发者称）',
          },
          {
            '属性': '许可证',
            Kuku: 'MIT（仓库文件）',
          },
          {
            '属性': '价格',
            Kuku: '免费 + Pro 方案（据开发者称）',
          },
        ],
      },
      whatIs: {
        id: 'what-is-kuku',
        title: 'Kuku 是什么',
        content: [
          '**Kuku 把一个普通 Markdown 文件夹作为笔记库打开，并在其上加入维基链接、反向链接和图谱视图。**代码由 GitHub 组织 kuku-mom 发布，kuku.mom 页脚列出了美国纽约州菲什基尔的营业地址；隐私政策没有点名任何法律实体。开发者描述的功能包括：',
        ],
        items: [
          '带维基链接、反向链接以及 2D 和 3D 图谱视图的 Markdown 编辑器。',
          '提供 Agent、Ask 和 Inline 模式的 AI 聊天，以差异形式提出修改，经你批准后才会应用。',
          '本地索引和全文搜索，免费方案中列有这两项。',
          'Planner（0.6.0 新增），把 Markdown 任务与 Apple 日历和 Apple 提醒事项结合起来。',
          '会议笔记（0.6.0 新增），把带说话人标签的转录保存到你的 Markdown 中。',
          '据开发者称，可通过开发者的 Pro 服务进行加密同步，或使用仓库中的自托管服务器。',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: '本地与云端：笔记在哪里处理',
        content: [
          '**据开发者的定价页称，AI 聊天需要 Google Gemini，因此处理的文本会发送给 Google，在 Pro 方案中则发送给开发者的服务。**定价页称 Gemini 是目前唯一支持的提供商，OpenAI、Anthropic 和本地 LLM 在路线图上。据开发者称，在免费方案中你填入自己的 Gemini API 密钥，请求以你的账户发送给 Google，不经过开发者的计费。在 Pro 中，据开发者称，AI 请求通过 kuku.mom 转发。',
          '开发者的主页还把应用描述为离线优先，并称不会在未经许可时发送你的数据。这些说法与 Gemini 的要求并列出现，页面也没有说明 AI 功能能否离线使用。我们没有监测网络流量。',
          '隐私政策（2026年4月14日更新）以开发者的话说，本地数据“除非你选择同步或上传，否则仍由你掌控”。它没有说明 AI 提供商如何处理聊天发送的文本，因此请同时阅读 Google 对你的 Gemini 密钥适用的条款。',
        ],
      },
      meetingNotes: {
        id: 'meeting-notes',
        title: '会议笔记：开发者称在设备端运行的部分',
        content: [
          '**据开发者的 0.6.0 发行说明，会议笔记在 Mac 上转录麦克风和系统音频，添加说话人标签，并把结果保存到 Markdown 中。**',
          '发行说明称，该功能需要运行 macOS 15 或更高版本的 Apple Silicon Mac，首次使用时下载约 1.76 GB 的模型，并需要音频权限。仓库中的声明文件列出了语音模型 Qwen3-ASR-0.6B（8 位）和 Sortformer 说话人模型，并称推理在用户的 Mac 上运行。发行说明还写道，“保存的笔记遵循你的笔记库的同步设置”，所以同步到云服务的笔记会离开设备，即使转录本身没有离开。',
          '录制会议也会录下其他人，请核对你和参与者所在地的同意规则。以上是一般信息，不构成法律意见。',
        ],
        note: '我们没有测试转录的准确度、速度或语言覆盖范围。',
      },
      openPoints: {
        id: 'open-points',
        title: '开始前需要检查什么',
        content: [
          '**这些要点都不会让 Kuku 出局，但在依赖它之前都值得看一眼。**',
        ],
        items: [
          '隐私政策没有说明 AI 请求如何处理，你自己的 Gemini 密钥适用 Google 的条款。',
          '政策称开发者可能收集设备类型、应用版本和崩溃日志，并可能使用分析服务；我们没有检查网络流量。',
          '主页称应用离线优先，但 AI 聊天依赖 Gemini；请确认哪些功能无需联网。',
          '服务条款授予对目标代码形式软件的个人许可，并提到另一份许可证文件；仓库中的文件是 MIT。再分发之前请两者都读。',
          '政策和条款没有点名任何公司；页脚列出纽约州菲什基尔的地址，条款选择纽约州法律。',
          '上游最近一次更新在 2026年10月10日，因此基于日期的停更警告为关闭状态；超过 90 天没有更新后会启用。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格与方案',
        content: [
          '**定价页列出一个免费方案，以及公开测试结束后每月 10 美元的 Pro 方案。**免费方案（0 美元）包含编辑器、本地搜索和使用你自己 Gemini 密钥的 AI 聊天，费用由 Google 直接向你收取。公开测试期间，页面称所有用户无需付费即可使用 Pro 功能。',
          'Pro 增加托管的 kuku.mom 账户、带用量统计的 AI 请求和加密同步工作区。Team 列为每席位每月 15 美元，即将推出；Enterprise 需询价。我们于 2026年12月24日读取这些价格，它们可能变化。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Kuku 与替代方案',
        content: [
          '目录中的这四个条目同样用 AI 功能管理笔记。',
        ],
        columns: [
          '应用',
          '形态',
          '价格与许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'Kuku',
            '形态': 'Mac 桌面应用',
            '价格与许可证': '免费 + Pro，MIT',
            '主要区别': 'Gemini 聊天；会议在设备端（据开发者）',
          },
          {
            '应用': '[Atomic](/zh/power-local-llm/atomic-review)',
            '形态': '桌面、服务器、iOS 客户端',
            '价格与许可证': '免费 + 付费云，MIT',
            '主要区别': '自动打标签，支持 Ollama',
          },
          {
            '应用': '[Tolaria](/zh/power-local-llm/tolaria-review)',
            '形态': '桌面应用',
            '价格与许可证': '免费，AGPL-3.0',
            '主要区别': 'Git 笔记库，AI 代理',
          },
          {
            '应用': '[Hillnote](/zh/power-local-llm/hillnote-review)',
            '形态': 'Mac、Windows、iPhone、Android',
            '价格与许可证': '免费 + 付费，专有',
            '主要区别': '通过 Ollama 的设备端 AI',
          },
          {
            '应用': '[Logseq](/zh/power-local-llm/logseq-review)',
            '形态': '桌面和移动端',
            '价格与许可证': '免费 + 付费同步，AGPL-3.0',
            '主要区别': '本地优先的大纲笔记',
          },
        ],
        note: '其他工具的详情来自我们的目录条目，可能变化；请逐一核实各项目。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Kuku 能配合 Ollama 或其他本地模型使用吗？',
            a: '据开发者称目前不能。定价页说明 Gemini 是唯一支持的提供商，并把本地 LLM 列为计划中。',
          },
          {
            q: 'Kuku 能在 Windows 或 Linux 上用吗？',
            a: '暂时不能。开发者把两者都列为即将推出，0.6.0 版本只有 macOS 文件。',
          },
          {
            q: '会议笔记需要联网吗？',
            a: '开发者称音频处理留在你的设备上，但首次使用会下载约 1.76 GB 的模型。我们没有在离线状态下测试。',
          },
          {
            q: 'AI 聊天需要哪个方案？',
            a: '据开发者称，免费方案配合你自己的 Gemini API 密钥使用，Pro 通过 kuku.mom 转发请求。公开测试期间，据开发者称所有用户都有 Pro 功能。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果你用 Mac，想用纯文件保存 Markdown 笔记，并且能接受据开发者称依赖 Google Gemini 的 AI 聊天，Kuku 值得一看。',
          '不要把它当作本地 AI 应用：只有会议笔记被描述为在设备上运行。如果你现在就需要本地模型，请先比较替代方案，并在加入私密笔记之前阅读隐私政策和 Google 的条款。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Kuku](https://www.kuku.mom/) — 产品简介。',
          '[GitHub 上的 Kuku](https://github.com/kuku-mom/kuku) — README、MIT 许可证、活跃度。',
          '[0.6.0 版本](https://github.com/kuku-mom/kuku/releases/tag/0.6.0) — 版本、日期、文件、会议笔记要求。',
          '[定价](https://www.kuku.mom/pricing) — 方案、Gemini 密钥、路线图上的本地 LLM。',
          '[隐私政策](https://www.kuku.mom/privacy) — 数据处理说明。',
          '[服务条款](https://www.kuku.mom/terms) — 许可授予、适用法律。',
          '[会议笔记声明文件](https://github.com/kuku-mom/kuku/blob/main/apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md) — 设备端模型。',
          '[Gemini 提供商](https://github.com/kuku-mom/kuku/blob/main/crates/kuku-ai/src/provider/gemini.rs) — 源码中的 AI 提供商。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Atomic 评测](/zh/power-local-llm/atomic-review) — 支持 Ollama 的开源知识库。',
          '[Tolaria 评测](/zh/power-local-llm/tolaria-review) — 结合 Git 和 AI 代理的 Markdown 笔记。',
          '[Hillnote 评测](/zh/power-local-llm/hillnote-review) — 带设备端 AI 的 Markdown 笔记。',
          '[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。',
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
    theme: 'Overview & Reference',
    heroImage: '/images/kuku-review-hero-pt.webp',
    title: 'Análise do Kuku: notas em Markdown para Mac com chat de IA do Gemini e notas de reunião',
    seoTitle: 'Análise do Kuku: notas Markdown no Mac com Gemini',
    intro: 'O Kuku é um app de notas em Markdown para Mac que guarda as notas como arquivos simples e adiciona um chat de IA que as edita. Esta análise mostra onde a IA roda, o que fica no aparelho, como instalar e o que verificar primeiro.',
    metaDescription: 'Análise do Kuku: app Markdown de código aberto para Mac. Chat de IA com Gemini; reuniões no aparelho, segundo o desenvolvedor. Sem teste próprio.',
    twitterDescription: 'Análise do Kuku: notas Markdown para Mac com chat de IA que usa o Google Gemini e notas de reunião que, segundo o desenvolvedor, rodam no aparelho. O que roda onde e o que verificar.',
    audience: 'Usuários de Mac que querem notas Markdown como arquivos simples mais um chat de IA e querem saber quais partes rodam no aparelho.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kuku review',
    targetKeywords: [
      'análise kuku',
      'kuku app markdown',
      'kuku.mom',
      'kuku notas de reunião',
      'ia local notas mac',
      'notas markdown ia mac',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Kuku é um app de notas Markdown de código aberto para macOS que classificamos como híbrido: segundo o desenvolvedor, suas notas são arquivos simples no seu Mac e as notas de reunião são transcritas no aparelho, mas o chat de IA e as edições rodam no Google Gemini, o único provedor de IA que o desenvolvedor lista hoje.** Esta análise cobre a versão 0.6.0 e se baseia em páginas públicas e arquivos-fonte, não em teste prático.',
    quickAnswerTop: {
      pt: {
        question: 'O Kuku é um app de IA local?',
        answer: 'Só em parte. O desenvolvedor diz que as notas de reunião são transcritas no aparelho, mas a página de preços informa que o chat de IA usa o Google Gemini e lista os modelos locais como planejados.',
        bullets: [
          'No plano gratuito você informa sua própria chave de API do Gemini e, segundo o desenvolvedor, as solicitações vão ao Google com a sua conta.',
          'No plano Pro, segundo o desenvolvedor, as solicitações de IA são encaminhadas pelo próprio serviço kuku.mom.',
          'O download atual é para Macs com Apple Silicon; o desenvolvedor lista Windows e Linux como em breve.',
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Obter o Kuku',
        anchor: 'get-it',
      },
      {
        label: 'Visão geral',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é o Kuku',
        anchor: 'what-is-kuku',
      },
      {
        label: 'Local ou nuvem',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'Notas de reunião',
        anchor: 'meeting-notes',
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
        label: 'Leituras relacionadas',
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
            text: 'O Kuku é um app de notas para Mac em que um chat de IA lê e edita seus arquivos Markdown e mostra cada mudança como um diff que você pode revisar.',
          },
          {
            type: 'plain-terms',
            text: 'Segundo o desenvolvedor, as notas continuam como arquivos simples no seu Mac, o chat de IA chama o Google Gemini e só a transcrição de reuniões roda no aparelho.',
          },
        ],
        items: [
          'Chat de IA: o desenvolvedor lista o Google Gemini como único provedor compatível hoje.',
          'Parte no aparelho: as notas de reunião transcrevem o áudio no Mac, segundo o desenvolvedor; o primeiro uso baixa cerca de 1.76 GB de modelos.',
          'Plataforma: por enquanto só macOS; o desenvolvedor lista Windows e Linux como em breve.',
          'Código: um arquivo de licença MIT no repositório público do GitHub.',
          'Custo: o desenvolvedor lista um plano gratuito com a sua própria chave do Gemini; o Pro aparece a 10 dólares americanos por mês após o beta público.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obter o Kuku',
        content: [
          '**A versão 0.6.0 inclui uma imagem de disco do macOS para Apple Silicon, e o README cita ainda um comando do Homebrew.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Download para Mac',
            Link: '[GitHub Releases](https://github.com/kuku-mom/kuku/releases)',
          },
          {
            Item: 'Homebrew',
            Link: '`brew install kuku-mom/kuku/kuku`',
          },
          {
            Item: 'Código-fonte',
            Link: '[GitHub](https://github.com/kuku-mom/kuku)',
          },
          {
            Item: 'Site',
            Link: '[kuku.mom](https://www.kuku.mom)',
          },
          {
            Item: 'Política de privacidade',
            Link: '[Política de privacidade do Kuku](https://www.kuku.mom/privacy)',
          },
          {
            Item: 'Termos de serviço',
            Link: '[Termos do Kuku](https://www.kuku.mom/terms)',
          },
        ],
        note: 'A versão 0.6.0 anexa Kuku_0.6.0_aarch64.dmg e um arquivo do app; não vimos arquivo para Mac Intel nem para Windows. O site do desenvolvedor lista Windows e Linux como em breve. Segundo as notas da versão, as notas de reunião exigem um Mac com Apple Silicon e macOS 15 ou posterior.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'Kuku',
        ],
        rows: [
          {
            Atributo: 'Versão',
            Kuku: '0.6.0, lançada em 10 de outubro de 2026',
          },
          {
            Atributo: 'Última atualização upstream',
            Kuku: '10 de outubro de 2026',
          },
          {
            Atributo: 'Tipo',
            Kuku: 'App de desktop para macOS',
          },
          {
            Atributo: 'Funcionamento',
            Kuku: 'Híbrido segundo o desenvolvedor: chat Gemini, reuniões locais',
          },
          {
            Atributo: 'Funciona com LLMs locais',
            Kuku: 'Não; planejado, segundo o desenvolvedor',
          },
          {
            Atributo: 'Chat com as notas',
            Kuku: 'Sim, segundo o desenvolvedor',
          },
          {
            Atributo: 'Licença',
            Kuku: 'MIT (arquivo do repositório)',
          },
          {
            Atributo: 'Preço',
            Kuku: 'Grátis + plano Pro, segundo o desenvolvedor',
          },
        ],
      },
      whatIs: {
        id: 'what-is-kuku',
        title: 'O que é o Kuku',
        content: [
          '**O Kuku abre uma pasta de arquivos Markdown comuns como cofre e adiciona wikilinks, backlinks e uma visão de grafo.** O código é publicado pela organização do GitHub kuku-mom, e o rodapé do kuku.mom lista um endereço comercial em Fishkill, Nova York, Estados Unidos; a política de privacidade não cita nenhuma entidade jurídica. Entre os recursos descritos pelo desenvolvedor estão:',
        ],
        items: [
          'Um editor Markdown com wikilinks, backlinks e visões de grafo em 2D e 3D.',
          'Um chat de IA com os modos Agent, Ask e Inline que propõe edições como diffs que você aprova antes de aplicar.',
          'Indexação local e busca em texto completo, que o plano gratuito lista.',
          'Um Planner (novo na 0.6.0) que une tarefas em Markdown ao Calendário e aos Lembretes da Apple.',
          'Notas de reunião (novas na 0.6.0) que salvam uma transcrição com rótulos de falante no seu Markdown.',
          'Sincronização criptografada pelo serviço Pro do desenvolvedor ou por um servidor auto-hospedado do repositório, segundo o desenvolvedor.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'Local ou nuvem: onde suas notas são processadas',
        content: [
          '**Segundo a página de preços do desenvolvedor, o chat de IA precisa do Google Gemini, então o texto processado vai para o Google ou, no plano Pro, para o serviço do desenvolvedor.** A página de preços diz que o Gemini é hoje o único provedor compatível e que OpenAI, Anthropic e LLMs locais estão no roteiro. No plano gratuito, segundo o desenvolvedor, você adiciona sua própria chave de API do Gemini, as solicitações vão ao Google com a sua conta e não passam pela cobrança do desenvolvedor. No Pro, segundo o desenvolvedor, as solicitações de IA são encaminhadas por kuku.mom.',
          'A página inicial do desenvolvedor também descreve o app como offline-first e diz que ele nunca envia seus dados sem permissão. Essas afirmações convivem com a exigência do Gemini, e as páginas não deixam claro se os recursos de IA funcionam offline. Não monitoramos o tráfego de rede.',
          'A política de privacidade, atualizada em 14 de abril de 2026, diz nas palavras do desenvolvedor que os dados locais “permanecem sob o seu controle, a menos que você escolha sincronizá-los ou enviá-los”. Ela não descreve como um provedor de IA trata o texto enviado pelo chat; por isso, leia também os termos do Google para a sua chave do Gemini.',
        ],
      },
      meetingNotes: {
        id: 'meeting-notes',
        title: 'Notas de reunião: o que, segundo o desenvolvedor, roda no aparelho',
        content: [
          '**Segundo as notas da versão 0.6.0 do desenvolvedor, as notas de reunião transcrevem o áudio do microfone e do sistema no Mac, adicionam rótulos de falante e salvam o resultado em Markdown.**',
          'As notas da versão dizem que o recurso exige um Mac com Apple Silicon e macOS 15 ou posterior, baixa cerca de 1.76 GB de modelos no primeiro uso e pede permissões de áudio. Um arquivo de avisos no repositório cita o modelo de voz Qwen3-ASR-0.6B (8 bits) e um modelo de falantes Sortformer e diz que a inferência roda no Mac do usuário. As notas da versão acrescentam que “as notas salvas seguem as configurações de sincronização do seu cofre”; assim, uma nota que você sincroniza com um serviço em nuvem sai do aparelho, mesmo que a transcrição não tenha saído.',
          'Gravar uma reunião é gravar outras pessoas; verifique as regras de consentimento do local onde você e os participantes estão. São informações gerais, não aconselhamento jurídico.',
        ],
        note: 'Não testamos a precisão, a velocidade nem a cobertura de idiomas da transcrição.',
      },
      openPoints: {
        id: 'open-points',
        title: 'O que verificar antes de começar',
        content: [
          '**Nenhum destes pontos exclui o Kuku, mas cada um merece uma olhada antes de você depender do app.**',
        ],
        items: [
          'A política de privacidade não diz como as solicitações de IA são tratadas, e os termos do Google valem para a sua própria chave do Gemini.',
          'A política diz que o desenvolvedor pode coletar tipo de dispositivo, versão do app e registros de falhas e usar provedores de análise; não inspecionamos o tráfego de rede.',
          'A página inicial chama o app de offline-first, mas o chat de IA depende do Gemini; verifique quais recursos funcionam sem conexão.',
          'Os termos concedem uma licença pessoal para o software em código objeto e remetem a um arquivo de licença separado; o arquivo do repositório é MIT. Leia os dois antes de redistribuir.',
          'A política e os termos não citam nenhuma empresa; o rodapé lista um endereço em Fishkill, Nova York, e os termos escolhem a lei de Nova York.',
          'A última atualização upstream foi em 10 de outubro de 2026, então o aviso de projeto parado, baseado na data, está desligado; ele vale após 90 dias sem atualização.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e planos',
        content: [
          '**A página de preços lista um plano gratuito e, após o beta público, um plano Pro a 10 dólares americanos por mês.** O plano gratuito (0 dólar) inclui o editor, a busca local e o chat de IA com a sua própria chave do Gemini, que o Google cobra diretamente de você. Durante o beta público, segundo a página, todos os usuários têm os recursos Pro sem cobrança.',
          'O Pro adiciona uma conta kuku.mom gerenciada, solicitações de IA com acompanhamento de uso e espaços de sincronização criptografada. O Team aparece a 15 dólares americanos por assento ao mês como em breve, e o Enterprise é sob consulta. Lemos esses preços em 24 de dezembro de 2026; eles podem mudar.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Kuku e alternativas',
        content: [
          'Estas quatro entradas do diretório também guardam notas com recursos de IA.',
        ],
        columns: [
          'App',
          'Formato',
          'Preço e licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: 'Kuku',
            Formato: 'App de desktop para Mac',
            'Preço e licença': 'Grátis + Pro, MIT',
            'Diferença principal': 'Chat Gemini; reuniões locais segundo o desenvolvedor',
          },
          {
            App: '[Atomic](/pt/power-local-llm/atomic-review)',
            Formato: 'Desktop, servidor, cliente iOS',
            'Preço e licença': 'Grátis + nuvem paga, MIT',
            'Diferença principal': 'Etiquetas auto, opção Ollama',
          },
          {
            App: '[Tolaria](/pt/power-local-llm/tolaria-review)',
            Formato: 'App de desktop',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Diferença principal': 'Cofre com Git, agentes de IA',
          },
          {
            App: '[Hillnote](/pt/power-local-llm/hillnote-review)',
            Formato: 'Mac, Windows, iPhone, Android',
            'Preço e licença': 'Grátis + pago, proprietária',
            'Diferença principal': 'IA local via Ollama',
          },
          {
            App: '[Logseq](/pt/power-local-llm/logseq-review)',
            Formato: 'Desktop e celular',
            'Preço e licença': 'Grátis + sync paga, AGPL-3.0',
            'Diferença principal': 'Outliner local-first',
          },
        ],
        note: 'Os detalhes das outras ferramentas vêm de nossas entradas do diretório e podem mudar; verifique cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Kuku funciona com Ollama ou outros modelos locais?',
            a: 'Hoje não, segundo o desenvolvedor. A página de preços diz que o Gemini é o único provedor compatível e lista os LLMs locais como planejados.',
          },
          {
            q: 'Posso usar o Kuku no Windows ou no Linux?',
            a: 'Ainda não. O desenvolvedor lista ambos como em breve, e a versão 0.6.0 tem apenas um arquivo para macOS.',
          },
          {
            q: 'As notas de reunião precisam de conexão com a internet?',
            a: 'O desenvolvedor diz que o processamento de áudio fica no seu aparelho, mas o primeiro uso baixa cerca de 1.76 GB de modelos. Não testamos offline.',
          },
          {
            q: 'Qual plano preciso para o chat de IA?',
            a: 'Segundo o desenvolvedor, o plano gratuito funciona com a sua própria chave de API do Gemini e o Pro encaminha as solicitações por kuku.mom. Durante o beta público, segundo o desenvolvedor, todos os usuários têm os recursos Pro.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Kuku vale uma olhada se você usa um Mac, quer notas Markdown como arquivos simples e aceita um chat de IA que, segundo o desenvolvedor, depende do Google Gemini.',
          'Não o trate como um app de IA local: só as notas de reunião são descritas como rodando no aparelho. Se você precisa de modelos locais hoje, compare antes as alternativas e leia a política de privacidade e os termos do Google antes de adicionar notas privadas.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Kuku](https://www.kuku.mom/) — resumo do produto.',
          '[Kuku no GitHub](https://github.com/kuku-mom/kuku) — README, licença MIT, atividade.',
          '[Versão 0.6.0](https://github.com/kuku-mom/kuku/releases/tag/0.6.0) — versão, data, arquivos, requisitos das notas de reunião.',
          '[Preços](https://www.kuku.mom/pricing) — planos, chave do Gemini, LLMs locais no roteiro.',
          '[Política de privacidade](https://www.kuku.mom/privacy) — declaração sobre o tratamento de dados.',
          '[Termos de serviço](https://www.kuku.mom/terms) — concessão de licença, lei aplicável.',
          '[Avisos das notas de reunião](https://github.com/kuku-mom/kuku/blob/main/apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md) — modelos no aparelho.',
          '[Provedor Gemini](https://github.com/kuku-mom/kuku/blob/main/crates/kuku-ai/src/provider/gemini.rs) — provedor de IA no código-fonte.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Atomic](/pt/power-local-llm/atomic-review) — uma base de conhecimento de código aberto com opção de Ollama.',
          '[Análise do Tolaria](/pt/power-local-llm/tolaria-review) — notas Markdown com Git e agentes de IA.',
          '[Análise do Hillnote](/pt/power-local-llm/hillnote-review) — notas Markdown com IA no aparelho.',
          '[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local.',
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
    theme: 'Overview & Reference',
    heroImage: '/images/kuku-review-hero-ar.webp',
    title: 'مراجعة Kuku: ملاحظات Markdown لنظام Mac مع محادثة ذكاء اصطناعي من Gemini وملاحظات اجتماعات',
    seoTitle: 'مراجعة Kuku: ملاحظات Markdown مع محادثة Gemini',
    intro: 'Kuku تطبيق ملاحظات Markdown لنظام Mac يحفظ الملاحظات كملفات بسيطة ويضيف محادثة ذكاء اصطناعي تعدّلها. توضح هذه المراجعة أين يعمل الذكاء الاصطناعي فيه، وما الذي يبقى على الجهاز، وكيف تثبّته، وما يجب فحصه أولًا.',
    metaDescription: 'مراجعة Kuku: تطبيق Markdown مفتوح المصدر لنظام Mac. محادثة الذكاء الاصطناعي عبر Gemini وتفريغ الاجتماعات على الجهاز بحسب المطوّر. لم نجرّبه.',
    twitterDescription: 'مراجعة Kuku: ملاحظات Markdown لنظام Mac مع محادثة تستخدم Google Gemini وملاحظات اجتماعات تعمل على الجهاز بحسب المطوّر. ما الذي يعمل وأين، وما يجب فحصه.',
    audience: 'مستخدمو Mac الذين يريدون ملاحظات Markdown كملفات بسيطة مع محادثة ذكاء اصطناعي، ويريدون معرفة الأجزاء التي تعمل على الجهاز.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kuku review',
    targetKeywords: [
      'مراجعة kuku',
      'تطبيق kuku markdown',
      'kuku.mom',
      'ملاحظات اجتماعات kuku',
      'ذكاء اصطناعي محلي ملاحظات mac',
      'ملاحظات markdown ذكاء اصطناعي mac',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kuku تطبيق ملاحظات Markdown مفتوح المصدر لنظام macOS نصنّفه ضمن الفئة الهجينة: بحسب المطوّر، ملاحظاتك ملفات بسيطة على جهاز Mac وتُفرَّغ ملاحظات الاجتماعات على الجهاز، لكن محادثة الذكاء الاصطناعي وتعديلاته تعمل عبر Google Gemini، وهو مزوّد الذكاء الاصطناعي الوحيد الذي يذكره المطوّر حاليًا.** تغطي هذه المراجعة الإصدار 0.6.0 وتستند إلى صفحات عامة وملفات مصدرية لا إلى تجربة عملية.',
    quickAnswerTop: {
      ar: {
        question: 'هل Kuku تطبيق ذكاء اصطناعي محلي؟',
        answer: 'جزئيًا فقط. يقول المطوّر إن ملاحظات الاجتماعات تُفرَّغ على الجهاز، لكن صفحة الأسعار تذكر أن محادثة الذكاء الاصطناعي تستخدم Google Gemini وتدرج النماذج المحلية كخطة مستقبلية.',
        bullets: [
          'في الخطة المجانية تُدخل مفتاح Gemini API الخاص بك، وبحسب المطوّر تذهب الطلبات إلى Google عبر حسابك.',
          'في خطة Pro، بحسب المطوّر، تُوجَّه طلبات الذكاء الاصطناعي عبر خدمته kuku.mom.',
          'التنزيل الحالي مخصص لأجهزة Mac ذات Apple Silicon، ويدرج المطوّر ويندوز ولينكس كقريبًا.',
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'الحصول على Kuku',
        anchor: 'get-it',
      },
      {
        label: 'نظرة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو Kuku',
        anchor: 'what-is-kuku',
      },
      {
        label: 'محلي أم سحابي',
        anchor: 'local-vs-cloud',
      },
      {
        label: 'ملاحظات الاجتماعات',
        anchor: 'meeting-notes',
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
            text: 'Kuku تطبيق ملاحظات لنظام Mac تقرأ فيه محادثة الذكاء الاصطناعي ملفات Markdown وتعدّلها وتعرض كل تغيير كفرق يمكنك مراجعته.',
          },
          {
            type: 'plain-terms',
            text: 'بحسب المطوّر تبقى الملاحظات ملفات بسيطة على جهاز Mac، وتستدعي محادثة الذكاء الاصطناعي Google Gemini، ولا يعمل على الجهاز سوى تفريغ الاجتماعات.',
          },
        ],
        items: [
          'محادثة الذكاء الاصطناعي: يذكر المطوّر Google Gemini كمزوّد وحيد مدعوم حاليًا.',
          'الجزء على الجهاز: تفرّغ ملاحظات الاجتماعات الصوت على جهاز Mac بحسب المطوّر، وأول استخدام ينزّل نحو 1.76 GB من النماذج.',
          'المنصة: macOS فقط حاليًا، ويدرج المطوّر ويندوز ولينكس كقريبًا.',
          'الشيفرة: ملف ترخيص MIT في مستودع GitHub العام.',
          'التكلفة: يدرج المطوّر خطة مجانية بمفتاح Gemini الخاص بك، وتظهر خطة Pro بسعر 10 دولارات أمريكية شهريًا بعد النسخة التجريبية العامة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على Kuku',
        content: [
          '**يتضمن الإصدار 0.6.0 صورة قرص لنظام macOS لأجهزة Apple Silicon، كما يذكر ملف README أمرًا لـ Homebrew.**',
        ],
        columns: [
          'البند',
          'الرابط',
        ],
        rows: [
          {
            'البند': 'تنزيل Mac',
            'الرابط': '[GitHub Releases](https://github.com/kuku-mom/kuku/releases)',
          },
          {
            'البند': 'Homebrew',
            'الرابط': '`brew install kuku-mom/kuku/kuku`',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'الرابط': '[GitHub](https://github.com/kuku-mom/kuku)',
          },
          {
            'البند': 'الموقع',
            'الرابط': '[kuku.mom](https://www.kuku.mom)',
          },
          {
            'البند': 'سياسة الخصوصية',
            'الرابط': '[سياسة خصوصية Kuku](https://www.kuku.mom/privacy)',
          },
          {
            'البند': 'شروط الخدمة',
            'الرابط': '[شروط Kuku](https://www.kuku.mom/terms)',
          },
        ],
        note: 'يرفق الإصدار 0.6.0 الملف Kuku_0.6.0_aarch64.dmg وأرشيفًا للتطبيق، ولم نرَ ملفًا لأجهزة Mac بمعالج Intel أو لويندوز. يدرج موقع المطوّر ويندوز ولينكس كقريبًا. تذكر ملاحظات الإصدار أن ملاحظات الاجتماعات تحتاج إلى جهاز Mac بمعالج Apple Silicon ونظام macOS 15 أو أحدث.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'نظرة سريعة',
        columns: [
          'الخاصية',
          'Kuku',
        ],
        rows: [
          {
            'الخاصية': 'الإصدار',
            Kuku: '0.6.0، صدر في 10 أكتوبر 2026',
          },
          {
            'الخاصية': 'آخر تحديث للمشروع',
            Kuku: '10 أكتوبر 2026',
          },
          {
            'الخاصية': 'النوع',
            Kuku: 'تطبيق سطح مكتب لنظام macOS',
          },
          {
            'الخاصية': 'طريقة العمل',
            Kuku: 'هجين بحسب المطوّر: محادثة Gemini واجتماعات على الجهاز',
          },
          {
            'الخاصية': 'يعمل مع نماذج LLM محلية',
            Kuku: 'لا؛ مخطط له بحسب المطوّر',
          },
          {
            'الخاصية': 'محادثة مع الملاحظات',
            Kuku: 'نعم، بحسب المطوّر',
          },
          {
            'الخاصية': 'الترخيص',
            Kuku: 'MIT (ملف المستودع)',
          },
          {
            'الخاصية': 'السعر',
            Kuku: 'مجاني + خطة Pro بحسب المطوّر',
          },
        ],
      },
      whatIs: {
        id: 'what-is-kuku',
        title: 'ما هو Kuku',
        content: [
          '**يفتح Kuku مجلدًا من ملفات Markdown العادية كخزنة ويضيف إليها الروابط الويكية والروابط الراجعة وعرض الرسم البياني.** تنشر الشيفرة منظمة GitHub باسم kuku-mom، ويذكر تذييل kuku.mom عنوان عمل في فيشكيل بولاية نيويورك في الولايات المتحدة؛ ولا تسمّي سياسة الخصوصية أي كيان قانوني. من الميزات التي يصفها المطوّر:',
        ],
        items: [
          'محرر Markdown مع الروابط الويكية والروابط الراجعة وعرضَي رسم بياني ثنائي وثلاثي الأبعاد.',
          'محادثة ذكاء اصطناعي بأوضاع Agent وAsk وInline تقترح التعديلات كفروق توافق عليها قبل تطبيقها.',
          'فهرسة محلية وبحث نصي كامل تذكرهما الخطة المجانية.',
          'مخطِّط Planner (جديد في 0.6.0) يربط مهام Markdown بتقويم Apple وتذكيراتها.',
          'ملاحظات اجتماعات (جديدة في 0.6.0) تحفظ تفريغًا نصيًا مع وسوم المتحدثين في ملفات Markdown.',
          'مزامنة مشفّرة عبر خدمة Pro لدى المطوّر أو خادم مستضاف ذاتيًا من المستودع، بحسب المطوّر.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: 'محلي أم سحابي: أين تُعالَج ملاحظاتك',
        content: [
          '**بحسب صفحة أسعار المطوّر، تحتاج محادثة الذكاء الاصطناعي إلى Google Gemini، لذلك يذهب النص الذي تعالجه إلى Google، أو إلى خدمة المطوّر في خطة Pro.** تقول صفحة الأسعار إن Gemini هو المزوّد الوحيد المدعوم حاليًا وإن OpenAI وAnthropic ونماذج LLM المحلية على خارطة الطريق. في الخطة المجانية يقول المطوّر إنك تضيف مفتاح Gemini API الخاص بك وتذهب الطلبات إلى Google عبر حسابك ولا تمر عبر فوترة المطوّر. وفي Pro يقول المطوّر إن طلبات الذكاء الاصطناعي تُوجَّه عبر kuku.mom.',
          'تصف الصفحة الرئيسية للمطوّر التطبيق أيضًا بأنه يعمل دون اتصال أولًا وتقول إنه لا يرسل بياناتك دون إذن. تأتي هذه العبارات إلى جانب اشتراط Gemini، ولا توضح الصفحات ما إذا كانت ميزات الذكاء الاصطناعي تعمل دون اتصال. لم نراقب حركة الشبكة.',
          'تقول سياسة الخصوصية، المحدّثة في 14 أبريل 2026، بكلمات المطوّر إن البيانات المحلية «تبقى تحت سيطرتك ما لم تختر مزامنتها أو رفعها». ولا تصف كيف يتعامل مزوّد الذكاء الاصطناعي مع النص الذي ترسله المحادثة، لذا اقرأ أيضًا شروط Google الخاصة بمفتاح Gemini لديك.',
        ],
      },
      meetingNotes: {
        id: 'meeting-notes',
        title: 'ملاحظات الاجتماعات: ما يعمل على الجهاز بحسب المطوّر',
        content: [
          '**بحسب ملاحظات الإصدار 0.6.0 لدى المطوّر، تفرّغ ملاحظات الاجتماعات صوت الميكروفون وصوت النظام على جهاز Mac، وتضيف وسوم المتحدثين، وتحفظ النتيجة في Markdown.**',
          'تذكر ملاحظات الإصدار أن الميزة تحتاج إلى جهاز Mac بمعالج Apple Silicon ونظام macOS 15 أو أحدث، وتنزّل نحو 1.76 GB من النماذج عند أول استخدام، وتطلب أذونات الصوت. ويسمّي ملف إشعارات في المستودع نموذج الكلام Qwen3-ASR-0.6B (8 بت) ونموذج المتحدثين Sortformer، ويقول إن الاستدلال يعمل على جهاز Mac الخاص بالمستخدم. وتضيف ملاحظات الإصدار أن «الملاحظات المحفوظة تتبع إعدادات المزامنة في خزنتك»، فالملاحظة التي تزامنها مع خدمة سحابية تغادر الجهاز حتى لو لم يغادره التفريغ نفسه.',
          'تسجيل اجتماع يعني تسجيل أشخاص آخرين، فتحقّق من قواعد الموافقة في المكان الذي تتواجد فيه أنت والمشاركون. هذه معلومات عامة وليست استشارة قانونية.',
        ],
        note: 'لم نختبر دقة التفريغ أو سرعته أو تغطيته للغات.',
      },
      openPoints: {
        id: 'open-points',
        title: 'ما يجب فحصه قبل أن تبدأ',
        content: [
          '**لا تستبعد أي من هذه النقاط Kuku، لكن كل نقطة تستحق نظرة قبل أن تعتمد عليه.**',
        ],
        items: [
          'لا تذكر سياسة الخصوصية كيفية التعامل مع طلبات الذكاء الاصطناعي، وتسري شروط Google على مفتاح Gemini الخاص بك.',
          'تقول السياسة إن المطوّر قد يجمع نوع الجهاز وإصدار التطبيق وسجلات الأعطال وقد يستخدم مزوّدي تحليلات؛ لم نفحص حركة الشبكة.',
          'تصف الصفحة الرئيسية التطبيق بأنه يعمل دون اتصال أولًا، بينما تعتمد محادثة الذكاء الاصطناعي على Gemini؛ تحقّق من الميزات التي تعمل دون اتصال.',
          'تمنح الشروط ترخيصًا شخصيًا للبرنامج بصيغة الشيفرة التنفيذية وتحيل إلى ملف ترخيص منفصل، بينما ملف المستودع هو MIT. اقرأ الاثنين قبل إعادة التوزيع.',
          'لا تسمّي السياسة والشروط أي شركة؛ ويذكر التذييل عنوانًا في فيشكيل بنيويورك وتختار الشروط قانون ولاية نيويورك.',
          'كان آخر تحديث للمشروع في 10 أكتوبر 2026، لذلك يظل تحذير التوقف المبني على التاريخ معطّلًا؛ ويسري بعد 90 يومًا دون تحديث.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'السعر والخطط',
        content: [
          '**تدرج صفحة الأسعار خطة مجانية وخطة Pro بسعر 10 دولارات أمريكية شهريًا بعد النسخة التجريبية العامة.** تشمل الخطة المجانية (0 دولار) المحرر والبحث المحلي ومحادثة الذكاء الاصطناعي بمفتاح Gemini الخاص بك، وتحاسبك Google عليه مباشرة. وخلال النسخة التجريبية العامة تقول الصفحة إن جميع المستخدمين يحصلون على ميزات Pro دون فوترة.',
          'تضيف Pro حساب kuku.mom مُدارًا وطلبات ذكاء اصطناعي مع تتبع الاستخدام ومساحات مزامنة مشفّرة. وتُدرج خطة Team بسعر 15 دولارًا أمريكيًا للمقعد شهريًا كقريبًا، أما Enterprise فبحسب الطلب. قرأنا هذه الأسعار في 24 ديسمبر 2026 وقد تتغير.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Kuku مقابل البدائل',
        content: [
          'تحفظ هذه الإدخالات الأربعة في الدليل ملاحظات مع ميزات ذكاء اصطناعي أيضًا.',
        ],
        columns: [
          'التطبيق',
          'الشكل',
          'السعر والترخيص',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': 'Kuku',
            'الشكل': 'تطبيق سطح مكتب لنظام Mac',
            'السعر والترخيص': 'مجاني + Pro، MIT',
            'الفرق الأساسي': 'محادثة Gemini؛ اجتماعات على الجهاز بحسب المطوّر',
          },
          {
            'التطبيق': '[Atomic](/ar/power-local-llm/atomic-review)',
            'الشكل': 'سطح مكتب، خادم، عميل iOS',
            'السعر والترخيص': 'مجاني + سحابة مدفوعة، MIT',
            'الفرق الأساسي': 'وسم تلقائي، خيار Ollama',
          },
          {
            'التطبيق': '[Tolaria](/ar/power-local-llm/tolaria-review)',
            'الشكل': 'تطبيق سطح مكتب',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الفرق الأساسي': 'خزنة Git ووكلاء ذكاء اصطناعي',
          },
          {
            'التطبيق': '[Hillnote](/ar/power-local-llm/hillnote-review)',
            'الشكل': 'Mac وWindows وiPhone وAndroid',
            'السعر والترخيص': 'مجاني + مدفوع، مغلق',
            'الفرق الأساسي': 'ذكاء على الجهاز عبر Ollama',
          },
          {
            'التطبيق': '[Logseq](/ar/power-local-llm/logseq-review)',
            'الشكل': 'سطح مكتب وجوال',
            'السعر والترخيص': 'مجاني + مزامنة مدفوعة، AGPL-3.0',
            'الفرق الأساسي': 'مخطِّط هيكلي محلي أولًا',
          },
        ],
        note: 'تفاصيل الأدوات الأخرى مأخوذة من إدخالات دليلنا وقد تتغير؛ تحقق من كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Kuku مع Ollama أو نماذج محلية أخرى؟',
            a: 'ليس حاليًا بحسب المطوّر. تقول صفحة الأسعار إن Gemini هو المزوّد الوحيد المدعوم وتدرج نماذج LLM المحلية كخطة مستقبلية.',
          },
          {
            q: 'هل يمكنني استخدام Kuku على ويندوز أو لينكس؟',
            a: 'ليس بعد. يدرج المطوّر كليهما كقريبًا، ولا يتضمن الإصدار 0.6.0 سوى ملف لنظام macOS.',
          },
          {
            q: 'هل تحتاج ملاحظات الاجتماعات إلى اتصال بالإنترنت؟',
            a: 'يقول المطوّر إن معالجة الصوت تبقى على جهازك، لكن أول استخدام ينزّل نحو 1.76 GB من النماذج. لم نجرّبها دون اتصال.',
          },
          {
            q: 'أي خطة أحتاج لمحادثة الذكاء الاصطناعي؟',
            a: 'بحسب المطوّر تعمل الخطة المجانية بمفتاح Gemini API الخاص بك، وتوجّه Pro الطلبات عبر kuku.mom. وخلال النسخة التجريبية العامة يقول المطوّر إن جميع المستخدمين لديهم ميزات Pro.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يستحق Kuku نظرة إن كنت تستخدم Mac وتريد ملاحظات Markdown كملفات بسيطة وتقبل محادثة ذكاء اصطناعي تعتمد، بحسب المطوّر، على Google Gemini.',
          'لا تتعامل معه كتطبيق ذكاء اصطناعي محلي: فملاحظات الاجتماعات وحدها موصوفة بأنها تعمل على الجهاز. وإن كنت تحتاج نماذج محلية اليوم فقارن البدائل أولًا، واقرأ سياسة الخصوصية وشروط Google قبل إضافة ملاحظات خاصة.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Kuku](https://www.kuku.mom/) — ملخص المنتج.',
          '[Kuku على GitHub](https://github.com/kuku-mom/kuku) — README وترخيص MIT والنشاط.',
          '[الإصدار 0.6.0](https://github.com/kuku-mom/kuku/releases/tag/0.6.0) — الإصدار والتاريخ والملفات ومتطلبات ملاحظات الاجتماعات.',
          '[الأسعار](https://www.kuku.mom/pricing) — الخطط ومفتاح Gemini ونماذج LLM المحلية على خارطة الطريق.',
          '[سياسة الخصوصية](https://www.kuku.mom/privacy) — بيان معالجة البيانات.',
          '[شروط الخدمة](https://www.kuku.mom/terms) — منح الترخيص والقانون الواجب التطبيق.',
          '[إشعارات ملاحظات الاجتماعات](https://github.com/kuku-mom/kuku/blob/main/apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md) — النماذج على الجهاز.',
          '[مزوّد Gemini](https://github.com/kuku-mom/kuku/blob/main/crates/kuku-ai/src/provider/gemini.rs) — مزوّد الذكاء الاصطناعي في الشيفرة المصدرية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Atomic](/ar/power-local-llm/atomic-review) — قاعدة معرفة مفتوحة المصدر بخيار Ollama.',
          '[مراجعة Tolaria](/ar/power-local-llm/tolaria-review) — ملاحظات Markdown مع Git ووكلاء ذكاء اصطناعي.',
          '[مراجعة Hillnote](/ar/power-local-llm/hillnote-review) — ملاحظات Markdown مع ذكاء اصطناعي على الجهاز.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Overview & Reference',
    heroImage: '/images/kuku-review-hero-ko.webp',
    title: 'Kuku 리뷰: Gemini AI 채팅과 회의 노트를 갖춘 Mac용 Markdown 노트',
    seoTitle: 'Kuku 리뷰: Gemini AI 채팅 Markdown 노트',
    intro: 'Kuku는 노트를 일반 파일로 보관하고 이를 편집하는 AI 채팅을 더한 Mac용 Markdown 노트 앱입니다. 이 리뷰에서는 AI가 어디서 실행되는지, 기기에 남는 것은 무엇인지, 설치 방법과 먼저 확인할 점을 설명합니다.',
    metaDescription: 'Kuku 리뷰: Mac용 오픈소스 Markdown 노트 앱. AI 채팅은 Google Gemini를 쓰고, 회의 노트는 개발자에 따르면 기기에서 변환합니다. 직접 테스트하지 않았습니다.',
    twitterDescription: 'Kuku 리뷰: Google Gemini를 쓰는 AI 채팅과, 개발자에 따르면 기기에서 실행되는 회의 노트를 갖춘 Mac용 Markdown 노트. 무엇이 어디서 실행되는지와 확인할 점.',
    audience: 'Markdown 노트를 일반 파일로 두면서 AI 채팅도 쓰고 싶고, 어느 부분이 기기에서 실행되는지 알고 싶은 Mac 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kuku review',
    targetKeywords: [
      'kuku 리뷰',
      'kuku markdown 앱',
      'kuku.mom',
      'kuku 회의 노트',
      '로컬 ai 노트 mac',
      'markdown 노트 ai mac',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kuku는 macOS용 오픈소스 Markdown 노트 앱이며, 저희는 하이브리드로 분류합니다. 개발자에 따르면 노트는 Mac의 일반 파일이고 회의 노트는 기기에서 변환되지만, AI 채팅과 편집은 개발자가 현재 유일하게 제시하는 AI 제공자인 Google Gemini에서 실행됩니다.** 이 리뷰는 버전 0.6.0을 다루며, 직접 사용해 본 결과가 아니라 공개 페이지와 소스 파일에 근거합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Kuku는 로컬 AI 앱인가요?',
        answer: '일부만 그렇습니다. 개발자는 회의 노트가 기기에서 변환된다고 하지만, 요금 페이지에는 AI 채팅이 Google Gemini를 쓰고 로컬 모델은 계획 중이라고 나와 있습니다.',
        bullets: [
          '무료 플랜에서는 본인의 Gemini API 키를 입력하며, 개발자에 따르면 요청은 본인 계정으로 Google에 전송됩니다.',
          'Pro 플랜에서는 개발자에 따르면 AI 요청이 자체 서비스인 kuku.mom을 거쳐 전달됩니다.',
          '현재 다운로드는 Apple Silicon Mac용이며, 개발자는 Windows와 Linux를 곧 지원 예정으로 표기합니다.',
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Kuku 받기',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: 'Kuku란',
        anchor: 'what-is-kuku',
      },
      {
        label: '로컬과 클라우드',
        anchor: 'local-vs-cloud',
      },
      {
        label: '회의 노트',
        anchor: 'meeting-notes',
      },
      {
        label: '확인할 점',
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
            text: 'Kuku는 AI 채팅이 Markdown 파일을 읽고 편집하며 모든 변경을 검토 가능한 diff로 보여 주는 Mac용 노트 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '개발자에 따르면 노트는 Mac의 일반 파일로 남고, AI 채팅은 Google Gemini를 호출하며, 기기에서 실행되는 것은 회의 변환뿐입니다.',
          },
        ],
        items: [
          'AI 채팅: 개발자는 현재 지원하는 제공자로 Google Gemini만 제시합니다.',
          '기기 내 부분: 개발자에 따르면 회의 노트는 Mac에서 오디오를 변환하며, 처음 사용할 때 약 1.76 GB의 모델을 내려받습니다.',
          '플랫폼: 현재는 macOS만 지원하며, 개발자는 Windows와 Linux를 곧 지원 예정으로 표기합니다.',
          '코드: 공개 GitHub 저장소에 MIT 라이선스 파일이 있습니다.',
          '비용: 개발자는 본인의 Gemini 키를 쓰는 무료 플랜을 제시하며, Pro는 공개 베타 이후 월 10달러로 표기되어 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Kuku 받기',
        content: [
          '**릴리스 0.6.0에는 Apple Silicon용 macOS 디스크 이미지가 있으며, README에는 Homebrew 명령도 안내되어 있습니다.**',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': 'Mac 다운로드',
            '링크': '[GitHub Releases](https://github.com/kuku-mom/kuku/releases)',
          },
          {
            '항목': 'Homebrew',
            '링크': '`brew install kuku-mom/kuku/kuku`',
          },
          {
            '항목': '소스 코드',
            '링크': '[GitHub](https://github.com/kuku-mom/kuku)',
          },
          {
            '항목': '웹사이트',
            '링크': '[kuku.mom](https://www.kuku.mom)',
          },
          {
            '항목': '개인정보 처리방침',
            '링크': '[Kuku 개인정보 처리방침](https://www.kuku.mom/privacy)',
          },
          {
            '항목': '이용 약관',
            '링크': '[Kuku 이용 약관](https://www.kuku.mom/terms)',
          },
        ],
        note: '릴리스 0.6.0에는 Kuku_0.6.0_aarch64.dmg와 앱 아카이브가 첨부되어 있으며, Intel Mac이나 Windows용 파일은 보이지 않았습니다. 개발자 사이트는 Windows와 Linux를 곧 지원 예정으로 표기합니다. 릴리스 노트에 따르면 회의 노트에는 macOS 15 이상이 설치된 Apple Silicon Mac이 필요합니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '항목',
          'Kuku',
        ],
        rows: [
          {
            '항목': '버전',
            Kuku: '0.6.0, 2026년 10월 10일 공개',
          },
          {
            '항목': '최근 업스트림 업데이트',
            Kuku: '2026년 10월 10일',
          },
          {
            '항목': '유형',
            Kuku: 'macOS용 데스크톱 앱',
          },
          {
            '항목': '실행 방식',
            Kuku: '개발자에 따르면 하이브리드: Gemini 채팅, 회의는 기기 내',
          },
          {
            '항목': '로컬 LLM 지원',
            Kuku: '아니요, 개발자는 계획 중이라고 표기',
          },
          {
            '항목': '노트와 채팅',
            Kuku: '예, 개발자에 따름',
          },
          {
            '항목': '라이선스',
            Kuku: 'MIT (저장소 파일)',
          },
          {
            '항목': '가격',
            Kuku: '무료 + Pro 플랜, 개발자에 따름',
          },
        ],
      },
      whatIs: {
        id: 'what-is-kuku',
        title: 'Kuku란',
        content: [
          '**Kuku는 일반 Markdown 파일이 들어 있는 폴더를 보관함으로 열고, 그 위에 위키링크, 백링크, 그래프 보기를 더합니다.** 코드는 GitHub 조직 kuku-mom이 공개하며, kuku.mom 하단에는 미국 뉴욕주 피시킬의 사업장 주소가 적혀 있습니다. 개인정보 처리방침에는 법인명이 나와 있지 않습니다. 개발자가 설명하는 기능은 다음과 같습니다.',
        ],
        items: [
          '위키링크, 백링크, 2D·3D 그래프 보기를 갖춘 Markdown 편집기.',
          'Agent, Ask, Inline 모드를 갖추고 편집을 diff로 제안하며 승인한 뒤에만 적용하는 AI 채팅.',
          '무료 플랜에 명시된 로컬 색인과 전체 텍스트 검색.',
          'Markdown 작업을 Apple 캘린더와 미리 알림에 연결하는 Planner(0.6.0에서 추가).',
          '화자 라벨이 붙은 변환 결과를 Markdown에 저장하는 회의 노트(0.6.0에서 추가).',
          '개발자에 따르면 개발자의 Pro 서비스를 통한 암호화 동기화, 또는 저장소의 자체 호스팅 서버.',
        ],
      },
      localCloud: {
        id: 'local-vs-cloud',
        title: '로컬과 클라우드: 노트가 처리되는 곳',
        content: [
          '**개발자의 요금 페이지에 따르면 AI 채팅에는 Google Gemini가 필요하므로 처리 대상 텍스트는 Google로, Pro 플랜에서는 개발자의 서비스로 전송됩니다.** 요금 페이지에는 Gemini가 현재 유일하게 지원되는 제공자이며 OpenAI, Anthropic, 로컬 LLM은 로드맵에 있다고 나와 있습니다. 개발자에 따르면 무료 플랜에서는 본인의 Gemini API 키를 입력하고, 요청은 본인 계정으로 Google에 전송되며 개발자의 결제를 거치지 않습니다. Pro에서는 개발자에 따르면 AI 요청이 kuku.mom을 거쳐 전달됩니다.',
          '개발자의 홈페이지는 앱을 오프라인 우선이라고 설명하고 허락 없이는 데이터를 보내지 않는다고도 말합니다. 이런 설명은 Gemini 필요 조건과 함께 나와 있으며, AI 기능이 오프라인에서 작동하는지는 페이지에 명확히 적혀 있지 않습니다. 네트워크 트래픽은 모니터링하지 않았습니다.',
          '2026년 4월 14일에 갱신된 개인정보 처리방침은 개발자의 표현으로 로컬 데이터가 “동기화하거나 업로드하기로 선택하지 않는 한 사용자의 통제 아래 있습니다”라고 말합니다. 채팅이 보낸 텍스트를 AI 제공자가 어떻게 다루는지는 설명하지 않으므로, 본인의 Gemini 키에 적용되는 Google의 약관도 함께 읽으세요.',
        ],
      },
      meetingNotes: {
        id: 'meeting-notes',
        title: '회의 노트: 개발자가 기기에서 실행된다고 밝힌 부분',
        content: [
          '**개발자의 0.6.0 릴리스 노트에 따르면 회의 노트는 Mac에서 마이크와 시스템 오디오를 변환하고, 화자 라벨을 붙여 결과를 Markdown에 저장합니다.**',
          '릴리스 노트에는 이 기능이 macOS 15 이상의 Apple Silicon Mac을 요구하고, 처음 사용할 때 약 1.76 GB의 모델을 내려받으며, 오디오 권한을 요청한다고 적혀 있습니다. 저장소의 고지 파일에는 음성 모델 Qwen3-ASR-0.6B(8비트)와 Sortformer 화자 모델이 명시되어 있고, 추론은 사용자의 Mac에서 실행된다고 나와 있습니다. 릴리스 노트는 “저장된 노트는 보관함의 동기화 설정을 따른다”고도 덧붙이므로, 클라우드 서비스로 동기화하는 노트는 변환 자체가 기기에 남았더라도 기기를 벗어납니다.',
          '회의를 녹음하면 다른 사람도 녹음되므로, 본인과 참석자가 있는 곳의 동의 규정을 확인하세요. 이는 일반 정보이며 법률 자문이 아닙니다.',
        ],
        note: '변환의 정확도, 속도, 지원 언어 범위는 테스트하지 않았습니다.',
      },
      openPoints: {
        id: 'open-points',
        title: '시작하기 전에 확인할 점',
        content: [
          '**이 중 어느 것도 Kuku를 배제할 이유는 아니지만, 의존하기 전에 하나씩 살펴볼 가치가 있습니다.**',
        ],
        items: [
          '개인정보 처리방침은 AI 요청이 어떻게 처리되는지 설명하지 않으며, 본인의 Gemini 키에는 Google의 약관이 적용됩니다.',
          '방침에 따르면 개발자는 기기 유형, 앱 버전, 충돌 로그를 수집하고 분석 서비스를 사용할 수 있습니다. 네트워크 트래픽은 점검하지 않았습니다.',
          '홈페이지는 앱을 오프라인 우선이라고 하지만 AI 채팅은 Gemini에 의존하므로, 연결 없이 작동하는 기능이 무엇인지 확인하세요.',
          '약관은 오브젝트 코드 형태의 소프트웨어에 대한 개인용 라이선스를 부여하고 별도의 라이선스 파일을 참조하며, 저장소의 파일은 MIT입니다. 재배포 전에 둘 다 읽으세요.',
          '방침과 약관에는 회사명이 없고, 하단에 뉴욕주 피시킬의 주소가 있으며 약관은 뉴욕주 법을 준거법으로 정합니다.',
          '마지막 업스트림 업데이트는 2026년 10월 10일이므로 날짜 기준의 업데이트 중단 경고는 꺼져 있으며, 업데이트 없이 90일이 지나면 적용됩니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격과 플랜',
        content: [
          '**요금 페이지에는 무료 플랜과, 공개 베타 이후 월 10달러의 Pro 플랜이 나와 있습니다.** 무료 플랜(0달러)에는 편집기, 로컬 검색, 본인의 Gemini 키를 쓰는 AI 채팅이 포함되며, 그 비용은 Google이 직접 청구합니다. 공개 베타 기간에는 페이지에 따르면 모든 사용자가 결제 없이 Pro 기능을 씁니다.',
          'Pro에는 관리형 kuku.mom 계정, 사용량이 기록되는 AI 요청, 암호화된 동기화 작업 공간이 추가됩니다. Team은 좌석당 월 15달러로 곧 제공 예정이고 Enterprise는 문의 가격입니다. 이 가격은 2026년 12월 24일에 확인했으며 변경될 수 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Kuku와 대안 비교',
        content: [
          '디렉터리의 이 네 항목도 AI 기능으로 노트를 다룹니다.',
        ],
        columns: [
          '앱',
          '형태',
          '가격과 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': 'Kuku',
            '형태': 'Mac 데스크톱 앱',
            '가격과 라이선스': '무료 + Pro, MIT',
            '주요 차이': 'Gemini 채팅, 회의는 기기 내(개발자 설명)',
          },
          {
            '앱': '[Atomic](/ko/power-local-llm/atomic-review)',
            '형태': '데스크톱, 서버, iOS',
            '가격과 라이선스': '무료 + 유료 클라우드, MIT',
            '주요 차이': '자동 태그, Ollama 옵션',
          },
          {
            '앱': '[Tolaria](/ko/power-local-llm/tolaria-review)',
            '형태': '데스크톱 앱',
            '가격과 라이선스': '무료, AGPL-3.0',
            '주요 차이': 'Git 기반 보관함, AI 에이전트',
          },
          {
            '앱': '[Hillnote](/ko/power-local-llm/hillnote-review)',
            '형태': 'Mac, Windows, iPhone, Android',
            '가격과 라이선스': '무료 + 유료, 독점',
            '주요 차이': 'Ollama 기기 내 AI',
          },
          {
            '앱': '[Logseq](/ko/power-local-llm/logseq-review)',
            '형태': '데스크톱과 모바일',
            '가격과 라이선스': '무료 + 유료 동기화, AGPL-3.0',
            '주요 차이': '로컬 우선 아웃라이너',
          },
        ],
        note: '다른 도구의 세부 정보는 저희 디렉터리 항목에서 가져온 것으로 변경될 수 있으니 각 프로젝트에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Kuku는 Ollama나 다른 로컬 모델과 함께 쓸 수 있나요?',
            a: '개발자에 따르면 현재는 쓸 수 없습니다. 요금 페이지에는 Gemini가 유일하게 지원되는 제공자이며 로컬 LLM은 계획 중이라고 나와 있습니다.',
          },
          {
            q: 'Kuku를 Windows나 Linux에서 쓸 수 있나요?',
            a: '아직은 쓸 수 없습니다. 개발자는 둘 다 곧 지원 예정으로 표기하며, 릴리스 0.6.0에는 macOS 파일만 있습니다.',
          },
          {
            q: '회의 노트에 인터넷 연결이 필요한가요?',
            a: '개발자는 오디오 처리가 기기에 남는다고 하지만, 처음 사용할 때 약 1.76 GB의 모델을 내려받습니다. 오프라인 상태에서는 테스트하지 않았습니다.',
          },
          {
            q: 'AI 채팅에는 어떤 플랜이 필요한가요?',
            a: '개발자에 따르면 무료 플랜은 본인의 Gemini API 키로 작동하고, Pro는 요청을 kuku.mom을 거쳐 보냅니다. 공개 베타 기간에는 개발자에 따르면 모든 사용자가 Pro 기능을 씁니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          'Mac을 쓰고, Markdown 노트를 일반 파일로 두고 싶으며, 개발자에 따르면 Google Gemini에 의존하는 AI 채팅을 받아들일 수 있다면 Kuku를 살펴볼 만합니다.',
          '로컬 AI 앱으로 보지는 마세요. 기기에서 실행된다고 설명되는 것은 회의 노트뿐입니다. 지금 로컬 모델이 필요하다면 먼저 대안을 비교하고, 비공개 노트를 추가하기 전에 개인정보 처리방침과 Google의 약관을 읽으세요.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Kuku](https://www.kuku.mom/) — 제품 개요.',
          '[GitHub의 Kuku](https://github.com/kuku-mom/kuku) — README, MIT 라이선스, 활동.',
          '[릴리스 0.6.0](https://github.com/kuku-mom/kuku/releases/tag/0.6.0) — 버전, 날짜, 파일, 회의 노트 요구 사항.',
          '[요금](https://www.kuku.mom/pricing) — 플랜, Gemini 키, 로드맵의 로컬 LLM.',
          '[개인정보 처리방침](https://www.kuku.mom/privacy) — 데이터 처리 설명.',
          '[이용 약관](https://www.kuku.mom/terms) — 라이선스 부여, 준거법.',
          '[회의 노트 고지 파일](https://github.com/kuku-mom/kuku/blob/main/apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md) — 기기 내 모델.',
          '[Gemini 제공자](https://github.com/kuku-mom/kuku/blob/main/crates/kuku-ai/src/provider/gemini.rs) — 소스 코드의 AI 제공자.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Atomic 리뷰](/ko/power-local-llm/atomic-review) — Ollama 옵션이 있는 오픈소스 지식 베이스.',
          '[Tolaria 리뷰](/ko/power-local-llm/tolaria-review) — Git과 AI 에이전트를 쓰는 Markdown 노트.',
          '[Hillnote 리뷰](/ko/power-local-llm/hillnote-review) — 기기 내 AI를 갖춘 Markdown 노트.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
