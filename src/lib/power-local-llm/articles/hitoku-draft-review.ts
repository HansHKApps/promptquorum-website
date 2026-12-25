// Hitoku Draft Review: Apple Silicon only, GPL-3.0 source or the maker's download
// Slug: hitoku-draft-review
// Companion to: voiceink-review, superwhisper-review, handy-review, macwhisper-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/Saladino93/hitokudraft (README, CHANGELOG 1.8.0 dated 2026-11-01, LICENSE GPL-3.0, ACKNOWLEDGMENTS, KNOWN_ISSUES, docs/CLOUD_LLM_SPEC, GUMROAD_DESCRIPTION draft, RELEASE_CHECKLIST).
// hitoku.me robots.txt (read first) disallows ClaudeBot and other AI crawlers, so the website, its price and its privacy page were NOT read. No company, address or country named in the repository: no HQ flag.
// No prices typed in the article; no US-dollar amounts to localise.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
      originalSource: 'https://hitoku.me/draft/',
      nugget: {
        angle: 'Apple Silicon only, GPL-3.0 source you can build or the maker\'s download',
        fact: 'The README lists macOS 14.0+ and Apple Silicon (M1 or later) as requirements and says you can download from hitoku.me/draft or compile it yourself; the LICENSE file is GPL-3.0 while the acknowledgments file calls the app commercial.',
        sourceUrl: 'https://github.com/Saladino93/hitokudraft',
        readDate: '2026-12-25',
      },
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Voice, Speech & Multimodal',
      title: 'Hitoku Draft Is Apple Silicon Only: Build the GPL-3.0 Source or Get the Download',
      seoTitle: 'Before You Install Hitoku Draft: Apple Silicon Only',
      intro: '[Hitoku Draft](https://hitoku.me/draft/) is a voice-first menu bar assistant for Apple Silicon Macs that, per its README, runs speech recognition and its local AI model on the Mac, with optional cloud models you add with your own key. Version 1.8.0 is dated 1 November 2026. This review reflects the GitHub repository (README, changelog, licence and docs), read on 25 December 2026; the maker\'s website was not read, and PromptQuorum has not installed or tested the app.',
      metaDescription: 'Hitoku Draft needs an Apple Silicon Mac. GPL-3.0 source you can build, or the maker\'s download; cloud models are optional. Limits and alternatives.',
      twitterDescription: 'Hitoku Draft needs an Apple Silicon Mac. GPL-3.0 source you can build, or the maker\'s download; cloud models are optional. Limits and alternatives.',
      audience: 'Mac users who want to know what Hitoku Draft runs on, how its local AI and optional cloud models work, what the sources say about licence, price and privacy, and which claims stay unconfirmed.',
      readTime: '6 min read',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Hitoku Draft review',
      targetKeywords: [
        'hitoku draft review',
        'hitoku draft',
        'hitoku draft mac',
        'hitoku draft open source',
        'hitoku draft vs voiceink',
        'local ai voice dictation mac',
        'voice edit menu bar app apple silicon',
      ],
      current_models_mentioned: [
        'Qwen3.5',
        'Gemma 4',
        'Parakeet',
        'Qwen3-ASR',
        'WhisperKit',
      ],
      current_hardware_mentioned: [
        'Apple Silicon Mac (M1 or later)',
        'macOS 14.0 or later',
      ],
      leadAnswerBlock: '**Hitoku Draft (version 1.8.0) is a GPL-3.0 macOS menu bar app that dictates, edits and drafts text by voice, with local AI models by default.** **It runs only on Apple Silicon Macs with macOS 14 or later, and cloud models are an optional add-on with your own API key.**',
      quickAnswerTop: {
        en: {
          question: 'What do I need to run Hitoku Draft?',
          answer: 'A Mac with Apple Silicon (M1 or later) on macOS 14.0 or newer, plus Microphone and Accessibility permissions, per the README. Models download from Hugging Face on first use; none are bundled.',
          bullets: [
            'Get it: the maker\'s download page, or build from source with Xcode 16 and xcodegen.',
            'Local models: Qwen3.5 through MLX and Gemma 4 through LiteRT; speech models Parakeet, Qwen3-ASR and WhisperKit.',
            'Optional cloud: OpenAI, OpenRouter, Anthropic or an OpenAI-compatible server, with your own key.',
            'Cost: the source is GPL-3.0; a draft store text in the repository calls the download a one-time purchase.',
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
          label: 'Before You Install Hitoku Draft',
          anchor: 'before-you-install',
        },
        {
          label: 'What Is Hitoku Draft?',
          anchor: 'what-is-hitoku-draft',
        },
        {
          label: 'Get It',
          anchor: 'get-it',
        },
        {
          label: 'Key Features',
          anchor: 'key-features',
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
              text: 'Hitoku Draft is a Mac menu bar app: you hold a key, speak, and it types, rewrites or answers in whatever app you are using.',
            },
            {
              type: 'plain-terms',
              text: 'A speech model on your Mac turns your voice into text, then a local AI model drafts new text at the cursor, rewrites the text you selected, or runs an action such as a calendar event.',
            },
          ],
          items: [
            'Maintenance: the changelog dates version 1.8.0 on 1 November 2026 and the latest repository commit is from the same day, so no stale-project warning applies.',
            'Licence: the LICENSE file is GPL-3.0, and the README says you can compile the app yourself.',
            'Platform: Apple Silicon (M1 or later) with macOS 14.0 or later; the README lists no Windows, Linux or Intel Mac build.',
            'Local first: per the README the app runs locally by default, and cloud models are opt-in with your own key.',
            'Basis: README, changelog, licence and docs on GitHub, read on 25 December 2026, with no hands-on testing.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum has not installed, run or benchmarked Hitoku Draft. Statements about local operation, privacy and speed are the maker\'s own.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Before You Install Hitoku Draft',
          content: [
            '**Hitoku Draft needs an Apple Silicon Mac, and several limits sit in the repository files rather than in the headline.**',
          ],
          items: [
            'Hardware: the README lists macOS 14.0 or later and Apple Silicon (M1 or later); building from source also needs Xcode 16.0 or later.',
            'Memory: the README warns that Gemma 4 through Google\'s LiteRT can use far more GPU memory than the model file, up to 10 times in the maker\'s observation, and advises Gemma 4 E2B on Macs with 16 GB or less. The known-issues file says a re-test on 22 October 2026 did not reproduce this for E2B.',
            'AI model needed: since 1.8.0, voice editing and voice commands need an AI model; without one only dictation works, per the changelog.',
            'Licence and price: the LICENSE file is GPL-3.0, yet the acknowledgments file calls the app a commercial application and lists one package, HitokuInference, as proprietary. A draft store text in the repository describes a one-time purchase with free updates; the price and purchase terms were not read.',
            'Network use: per the changelog, the in-app Help lists optional web search and link opening, licence checks, update checks and model downloads, and says audio and transcripts are processed on the Mac. A cloud model receives your request from the app and the provider you choose handles it.',
            'Alternatives: [VoiceInk](/power-local-llm/voiceink-review), [Superwhisper](/power-local-llm/superwhisper-review) or [Handy](/power-local-llm/handy-review) for dictation on a Mac.',
          ],
          note: 'Read on 25 December 2026 from the GitHub repository. hitoku.me was not read because its robots.txt disallows AI crawlers.',
        },
        overview: {
          id: 'what-is-hitoku-draft',
          title: 'What Is Hitoku Draft?',
          content: [
            '**Hitoku Draft is a native macOS menu bar app that turns spoken instructions into text in the app you are using.** Per the README you hold a hotkey to dictate, to draft new text at the cursor, to rewrite selected text ("make this more formal"), to fix grammar, or to trigger actions such as timers, calendar events and notes.',
            'It reads context from the active app, selected text and document content, can search the web and fetch links when enabled, and reads answers aloud with Kokoro or PocketTTS voices. The code is published at [Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft); the README names no company or address.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Get It',
          content: [
            '**Per the README, Hitoku Draft is offered as a download on the maker\'s website for Apple Silicon Macs, or you can build it from the GPL-3.0 source.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Website',
              Details: '[hitoku.me/draft](https://hitoku.me/draft/) — the maker\'s download page, linked from the README',
            },
            {
              Option: 'macOS 14 or later, Apple Silicon',
              Details: 'Download from the maker\'s page; the repository\'s release checklist uploads a DMG to a Gumroad product',
            },
            {
              Option: 'Build from source',
              Details: 'Xcode 16 or later, then `brew install xcodegen`, `xcodegen generate` and `xcodebuild -scheme HitokuDraft -configuration Release build`, per the [README](https://github.com/Saladino93/hitokudraft)',
            },
            {
              Option: 'Source code',
              Details: '[github.com/Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) — GPL-3.0',
            },
            {
              Option: 'Price',
              Details: 'Source: free to build. Download: described as a one-time purchase in a repository draft; price not read',
            },
          ],
          note: 'Version reviewed: 1.8.0, dated 1 November 2026 in the [changelog](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md), which is the latest upstream update found on 25 December 2026. The repository has tags and no GitHub release assets. No privacy-policy page was read.',
        },
        features: {
          id: 'key-features',
          title: 'Key Features',
          content: [
            'Every item below comes from the README, changelog or docs in the repository; none has been tested.',
          ],
          items: [
            '**Voice edit and draft.** Select text, press a hotkey and speak an instruction, or speak into an empty field to draft new text at the cursor.',
            '**Dictation.** Real-time speech-to-text with optional AI polish for filler words and punctuation. Speech models are Parakeet, Qwen3-ASR and WhisperKit; the changelog counts 25 supported languages for the Parakeet Ultra model, the default on new installs since 1.8.0.',
            '**Local AI models.** Qwen3.5 0.8B, 4B and 9B through MLX and Gemma 4 through LiteRT, per the README models table; Gemma 4 can take audio and images.',
            '**Optional cloud models.** Since 1.8.0 you can add OpenAI, OpenRouter, Anthropic or an OpenAI-compatible server. Per the maker\'s [spec](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md), keys live in the macOS Keychain and speech recognition and read-aloud stay local.',
            '**Read aloud and history.** Results can be spoken, and a History tab saves interactions on the Mac, which can be switched off.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            '**Apple Silicon Mac users** who want voice dictation and in-place text editing with models that run on the Mac, as the maker describes.',
            '**People who like to read the source** and can build it with Xcode, since the code is GPL-3.0.',
            '**Users who want a cloud option later:** OpenAI, OpenRouter, Anthropic or compatible servers with their own key.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What We Could Not Verify',
          items: [
            '**Speed and accuracy.** PromptQuorum ran no dictation or edit tests, so transcription quality and response time are untested.',
            '**The maker\'s website and price.** hitoku.me was not read, so the price, trial terms and download details are unchecked.',
            '**Licence details.** The LICENSE file is GPL-3.0, while one acknowledgments entry says proprietary; PromptQuorum did not resolve this.',
            '**Privacy statements.** The local-processing claims come from the repository\'s changelog and docs; code and network traffic were not audited. No company, address or country is named, so no headquarters flag is set.',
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
              App: '[VoiceInk](/power-local-llm/voiceink-review)',
              Platforms: 'macOS',
              'Price / license': 'Paid, one time / GPL-3.0 source',
              'Key difference': 'Dictation with local Whisper and Parakeet models; cloud transcription optional',
            },
            {
              App: '[Superwhisper](/power-local-llm/superwhisper-review)',
              Platforms: 'macOS, Windows, Linux, iPhone, Android',
              'Price / license': 'Free plan and paid plans / proprietary',
              'Key difference': 'Closed source and on more platforms; optional cloud models',
            },
            {
              App: '[Handy](/power-local-llm/handy-review)',
              Platforms: 'Windows, macOS, Linux',
              'Price / license': 'Free / MIT',
              'Key difference': 'Free dictation app with local speech models that also runs beyond the Mac',
            },
          ],
          note: 'Compare on the current project pages; PromptQuorum has not run these tools side by side.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Does Hitoku Draft run on Intel Macs or Windows?',
              a: 'The README lists macOS 14.0 or later and Apple Silicon (M1 or later) as requirements and names no Intel Mac, Windows or Linux build.',
            },
            {
              q: 'Can I use Hitoku Draft without a cloud account?',
              a: 'Yes, per the README and changelog: local models are the default and cloud models are opt-in with your own key. Web search, licence checks, update checks and model downloads do use the network.',
            },
            {
              q: 'Is Hitoku Draft free?',
              a: 'The source is GPL-3.0 and the README says you can compile it yourself. A draft store text in the repository calls the download a one-time purchase with free updates; PromptQuorum did not read the price on the maker\'s site.',
            },
            {
              q: 'What is the latest version of Hitoku Draft?',
              a: 'The changelog lists 1.8.0 dated 1 November 2026, and a repository commit tagged v1.8.0 carries the same date. Checked on 25 December 2026.',
            },
            {
              q: 'Which AI models does Hitoku Draft use?',
              a: 'Local: Qwen3.5 through MLX and Gemma 4 through LiteRT. Optional cloud: OpenAI, OpenRouter, Anthropic and OpenAI-compatible servers, per the changelog.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Hitoku Draft is a GPL-3.0 macOS menu bar app for dictating, editing and drafting text by voice, with local AI models by default and optional cloud models you add with your own key. It was last updated on 1 November 2026. It suits Apple Silicon Mac users who accept that nothing else is supported, that voice editing needs an AI model, that Gemma 4 can use a lot of memory on small Macs, that the repository does not settle the price or one package\'s licence, and that speed, accuracy and privacy statements are the maker\'s own.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Hitoku Draft on GitHub](https://github.com/Saladino93/hitokudraft) — README, LICENSE, ACKNOWLEDGMENTS, KNOWN_ISSUES and docs, read on 25 December 2026.',
            '[Changelog](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) — version 1.8.0 dated 1 November 2026 and the privacy notes of version 1.6.7.',
            '[Cloud model spec](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) — how the optional cloud models work.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[VoiceInk](/power-local-llm/voiceink-review) — dictation on Mac with local speech models, GPL-3.0 source.',
            '[Superwhisper](/power-local-llm/superwhisper-review) — dictation app for Mac, Windows, Linux and phones.',
            '[Handy](/power-local-llm/handy-review) — free dictation app for Windows, macOS and Linux.',
            '[MacWhisper](/power-local-llm/macwhisper-review) — Mac and iPhone transcription with local Whisper and Parakeet.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          ],
        },
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Hitoku Draft Is Apple Silicon Only: Build the GPL-3.0 Source or Get the Download',
        description: 'Hitoku Draft needs an Apple Silicon Mac. GPL-3.0 source you can build, or the maker\'s download; cloud models are optional. Limits and alternatives.',
        url: 'https://www.promptquorum.com/power-local-llm/hitoku-draft-review',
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
          audienceType: 'Mac users evaluating a local AI voice dictation and editing assistant',
        },
        about: [
          {
            '@type': 'Thing',
            name: 'Hitoku Draft',
          },
          {
            '@type': 'Thing',
            name: 'Voice dictation on Mac',
          },
          {
            '@type': 'Thing',
            name: 'Local AI models on Apple Silicon',
          },
          {
            '@type': 'Thing',
            name: 'Optional bring-your-own-key cloud models',
          },
        ],
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.promptquorum.com/power-local-llm/hitoku-draft-review',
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
            name: 'Hitoku Draft Review',
            item: 'https://www.promptquorum.com/power-local-llm/hitoku-draft-review',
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
      title: 'Hitoku Draft läuft nur auf Apple Silicon: GPL-3.0-Quellcode selbst bauen oder Download holen',
      seoTitle: 'Vor der Installation von Hitoku Draft: nur Apple Silicon',
      intro: '[Hitoku Draft](https://hitoku.me/draft/) ist ein sprachgesteuerter Assistent in der Menüleiste für Apple-Silicon-Macs, der laut README Spracherkennung und lokale KI auf dem Mac ausführt; optional lassen sich Cloud-Modelle mit eigenem Schlüssel hinzufügen. Version 1.8.0 ist auf den 1. November 2026 datiert. Diese Rezension stützt sich auf das GitHub-Repository (README, Changelog, Lizenz und Dokumentation), gelesen am 25. Dezember 2026; die Website des Entwicklers wurde nicht gelesen, und PromptQuorum hat die App weder installiert noch getestet.',
      metaDescription: 'Hitoku Draft braucht einen Apple-Silicon-Mac. GPL-3.0-Quellcode zum Selbstbauen oder Download des Entwicklers; Cloud optional. Grenzen, Alternativen.',
      twitterDescription: 'Hitoku Draft braucht einen Apple-Silicon-Mac. GPL-3.0-Quellcode zum Selbstbauen oder Download des Entwicklers; Cloud optional. Grenzen, Alternativen.',
      audience: 'Mac-Nutzer, die wissen möchten, worauf Hitoku Draft läuft, wie die lokale KI und die optionalen Cloud-Modelle funktionieren, was die Quellen zu Lizenz, Preis und Datenschutz sagen und welche Aussagen unbestätigt bleiben.',
      readTime: '6 Min. Lesezeit',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Hitoku Draft Rezension',
      targetKeywords: [
        'hitoku draft rezension',
        'hitoku draft',
        'hitoku draft mac',
        'hitoku draft open source',
        'hitoku draft vs voiceink',
        'lokale ki diktat mac',
        'sprachbearbeitung menüleiste apple silicon',
      ],
      current_models_mentioned: [
        'Qwen3.5',
        'Gemma 4',
        'Parakeet',
        'Qwen3-ASR',
        'WhisperKit',
      ],
      current_hardware_mentioned: [
        'Apple Silicon Mac (M1 or later)',
        'macOS 14.0 or later',
      ],
      leadAnswerBlock: '**Hitoku Draft (Version 1.8.0) ist eine macOS-Menüleisten-App unter GPL-3.0, die Text per Sprache diktiert, bearbeitet und entwirft, standardmäßig mit lokalen KI-Modellen.** **Sie läuft nur auf Apple-Silicon-Macs mit macOS 14 oder neuer; Cloud-Modelle sind eine optionale Ergänzung mit eigenem API-Schlüssel.**',
      quickAnswerTop: {
        de: {
          question: 'Was brauche ich, um Hitoku Draft zu nutzen?',
          answer: 'Laut README einen Mac mit Apple Silicon (M1 oder neuer) unter macOS 14.0 oder neuer sowie die Berechtigungen für Mikrofon und Bedienungshilfen. Die Modelle werden beim ersten Einsatz von Hugging Face geladen; keines ist mitgeliefert.',
          bullets: [
            'Bezug: die Download-Seite des Entwicklers oder ein Build aus dem Quellcode mit Xcode 16 und xcodegen.',
            'Lokale Modelle: Qwen3.5 über MLX und Gemma 4 über LiteRT; Sprachmodelle Parakeet, Qwen3-ASR und WhisperKit.',
            'Optional Cloud: OpenAI, OpenRouter, Anthropic oder ein OpenAI-kompatibler Server, mit eigenem Schlüssel.',
            'Kosten: Der Quellcode steht unter GPL-3.0; ein Entwurf des Shop-Textes im Repository nennt den Download einen Einmalkauf.',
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
          label: 'Vor der Installation von Hitoku Draft',
          anchor: 'before-you-install',
        },
        {
          label: 'Was ist Hitoku Draft?',
          anchor: 'what-is-hitoku-draft',
        },
        {
          label: 'Bezugsquelle',
          anchor: 'get-it',
        },
        {
          label: 'Wichtigste Funktionen',
          anchor: 'key-features',
        },
        {
          label: 'Für wen es geeignet ist',
          anchor: 'who-should-use',
        },
        {
          label: 'Was wir nicht prüfen konnten',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Alternativen und Konkurrenten',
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
              text: 'Hitoku Draft ist eine Menüleisten-App für den Mac: Sie halten eine Taste, sprechen, und die App tippt, überarbeitet oder antwortet in der gerade genutzten Anwendung.',
            },
            {
              type: 'plain-terms',
              text: 'Ein Sprachmodell auf Ihrem Mac wandelt Ihre Stimme in Text um; dann entwirft ein lokales KI-Modell neuen Text am Cursor, überarbeitet den markierten Text oder führt eine Aktion wie einen Kalendereintrag aus.',
            },
          ],
          items: [
            'Pflege: Der Changelog datiert Version 1.8.0 auf den 1. November 2026, und der letzte Commit im Repository stammt vom selben Tag; ein Warnhinweis für veraltete Projekte entfällt.',
            'Lizenz: Die Datei LICENSE ist GPL-3.0, und laut README können Sie die App selbst kompilieren.',
            'Plattform: Apple Silicon (M1 oder neuer) mit macOS 14.0 oder neuer; die README nennt keinen Build für Windows, Linux oder Intel-Macs.',
            'Lokal zuerst: Laut README läuft die App standardmäßig lokal, Cloud-Modelle sind optional mit eigenem Schlüssel.',
            'Grundlage: README, Changelog, Lizenz und Dokumentation auf GitHub, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum hat Hitoku Draft weder installiert noch ausgeführt oder gemessen. Aussagen zu lokalem Betrieb, Datenschutz und Geschwindigkeit stammen vom Entwickler.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Vor der Installation von Hitoku Draft',
          content: [
            '**Hitoku Draft braucht einen Apple-Silicon-Mac, und mehrere Grenzen stehen in den Repository-Dateien statt in der Überschrift.**',
          ],
          items: [
            'Hardware: Die README nennt macOS 14.0 oder neuer und Apple Silicon (M1 oder neuer); für den Build aus dem Quellcode wird außerdem Xcode 16.0 oder neuer benötigt.',
            'Speicher: Die README warnt, dass Gemma 4 über Googles LiteRT weit mehr GPU-Speicher belegen kann als die Modelldatei, nach Beobachtung des Entwicklers bis zum Zehnfachen, und rät auf Macs mit 16 GB oder weniger zu Gemma 4 E2B. Laut der Datei mit bekannten Problemen konnte ein erneuter Test am 22. Oktober 2026 dies für E2B nicht nachstellen.',
            'KI-Modell nötig: Seit 1.8.0 benötigen Sprachbearbeitung und Sprachbefehle ein KI-Modell; ohne eines funktioniert laut Changelog nur das Diktat.',
            'Lizenz und Preis: Die Datei LICENSE ist GPL-3.0, doch die Danksagungsdatei nennt die App eine kommerzielle Anwendung und führt ein Paket, HitokuInference, als proprietär auf. Ein Entwurf des Shop-Textes im Repository beschreibt einen Einmalkauf mit kostenlosen Updates; Preis und Kaufbedingungen wurden nicht gelesen.',
            'Netzwerknutzung: Laut Changelog nennt die In-App-Hilfe optionale Websuche und das Öffnen von Links, Lizenzprüfungen, Update-Prüfungen und Modell-Downloads und sagt, dass Audio und Transkripte auf dem Mac verarbeitet werden. Ein Cloud-Modell erhält Ihre Anfrage aus der App, und der gewählte Anbieter verarbeitet sie.',
            'Alternativen: [VoiceInk](/de/power-local-llm/voiceink-review), [Superwhisper](/de/power-local-llm/superwhisper-review) oder [Handy](/de/power-local-llm/handy-review) für Diktat auf dem Mac.',
          ],
          note: 'Am 25. Dezember 2026 aus dem GitHub-Repository gelesen. hitoku.me wurde nicht gelesen, weil die robots.txt KI-Crawler ausschließt.',
        },
        overview: {
          id: 'what-is-hitoku-draft',
          title: 'Was ist Hitoku Draft?',
          content: [
            '**Hitoku Draft ist eine native macOS-Menüleisten-App, die gesprochene Anweisungen in Text in der gerade genutzten Anwendung verwandelt.** Laut README halten Sie ein Tastenkürzel, um zu diktieren, neuen Text am Cursor zu entwerfen, markierten Text umzuschreiben („mach das förmlicher“), die Grammatik zu korrigieren oder Aktionen wie Timer, Kalendereinträge und Notizen auszulösen.',
            'Die App liest Kontext aus der aktiven Anwendung, dem markierten Text und dem Dokumentinhalt, kann bei Aktivierung im Web suchen und Links abrufen und liest Antworten mit Kokoro- oder PocketTTS-Stimmen vor. Der Code liegt unter [Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft); die README nennt weder Firma noch Adresse.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Bezugsquelle',
          content: [
            '**Laut README wird Hitoku Draft als Download auf der Website des Entwicklers für Apple-Silicon-Macs angeboten, oder Sie bauen es aus dem GPL-3.0-Quellcode.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Website',
              Details: '[hitoku.me/draft](https://hitoku.me/draft/) — Download-Seite des Entwicklers, in der README verlinkt',
            },
            {
              Option: 'macOS 14 oder neuer, Apple Silicon',
              Details: 'Download von der Seite des Entwicklers; die Release-Checkliste im Repository lädt ein DMG in ein Gumroad-Produkt hoch',
            },
            {
              Option: 'Build aus dem Quellcode',
              Details: 'Xcode 16 oder neuer, dann `brew install xcodegen`, `xcodegen generate` und `xcodebuild -scheme HitokuDraft -configuration Release build`, laut [README](https://github.com/Saladino93/hitokudraft)',
            },
            {
              Option: 'Quellcode',
              Details: '[github.com/Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) — GPL-3.0',
            },
            {
              Option: 'Preis',
              Details: 'Quellcode: kostenlos zu bauen. Download: in einem Repository-Entwurf als Einmalkauf beschrieben; Preis nicht gelesen',
            },
          ],
          note: 'Geprüfte Version: 1.8.0, im [Changelog](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) auf den 1. November 2026 datiert; das ist das jüngste gefundene Upstream-Update am 25. Dezember 2026. Das Repository enthält Tags, aber keine GitHub-Release-Dateien. Eine Datenschutzseite wurde nicht gelesen.',
        },
        features: {
          id: 'key-features',
          title: 'Wichtigste Funktionen',
          content: [
            'Alle Punkte stammen aus README, Changelog oder Dokumentation im Repository; keiner wurde getestet.',
          ],
          items: [
            '**Sprachbearbeitung und Entwurf.** Text markieren, Tastenkürzel drücken und eine Anweisung sprechen, oder in ein leeres Feld sprechen, um am Cursor neuen Text zu entwerfen.',
            '**Diktat.** Spracherkennung in Echtzeit mit optionaler KI-Glättung von Füllwörtern und Zeichensetzung. Sprachmodelle sind Parakeet, Qwen3-ASR und WhisperKit; der Changelog nennt 25 unterstützte Sprachen für das Modell Parakeet Ultra, das seit 1.8.0 bei Neuinstallationen Standard ist.',
            '**Lokale KI-Modelle.** Qwen3.5 0,8B, 4B und 9B über MLX sowie Gemma 4 über LiteRT, laut Modelltabelle der README; Gemma 4 kann Audio und Bilder verarbeiten.',
            '**Optionale Cloud-Modelle.** Seit 1.8.0 lassen sich OpenAI, OpenRouter, Anthropic oder ein OpenAI-kompatibler Server hinzufügen. Laut [Spezifikation](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) des Entwicklers liegen die Schlüssel im macOS-Schlüsselbund, und Spracherkennung und Vorlesen bleiben lokal.',
            '**Vorlesen und Verlauf.** Ergebnisse lassen sich vorlesen, und ein Reiter „History“ speichert Interaktionen auf dem Mac; das Speichern lässt sich abschalten.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen es geeignet ist',
          items: [
            '**Nutzer von Apple-Silicon-Macs,** die Diktat und Textbearbeitung per Sprache mit Modellen wünschen, die laut Entwickler auf dem Mac laufen.',
            '**Menschen, die den Quellcode gern lesen** und ihn mit Xcode bauen können, da der Code unter GPL-3.0 steht.',
            '**Nutzer, die später eine Cloud-Option wollen:** OpenAI, OpenRouter, Anthropic oder kompatible Server mit eigenem Schlüssel.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was wir nicht prüfen konnten',
          items: [
            '**Geschwindigkeit und Genauigkeit.** PromptQuorum hat keine Diktat- oder Bearbeitungstests durchgeführt; Erkennungsqualität und Antwortzeit sind ungeprüft.',
            '**Website und Preis des Entwicklers.** hitoku.me wurde nicht gelesen; Preis, Testbedingungen und Download-Details sind ungeprüft.',
            '**Lizenzdetails.** Die Datei LICENSE ist GPL-3.0, während ein Eintrag der Danksagungen „proprietär“ nennt; PromptQuorum hat das nicht aufgelöst.',
            '**Datenschutzaussagen.** Die Angaben zur lokalen Verarbeitung stammen aus Changelog und Dokumentation des Repositorys; Code und Netzwerkverkehr wurden nicht geprüft. Es sind weder Firma noch Adresse oder Land genannt, daher gibt es keine Flagge für den Firmensitz.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Alternativen und Konkurrenten',
          columns: [
            'App',
            'Plattformen',
            'Preis / Lizenz',
            'Wichtigster Unterschied',
          ],
          rows: [
            {
              App: '[VoiceInk](/de/power-local-llm/voiceink-review)',
              Plattformen: 'macOS',
              'Preis / Lizenz': 'Kostenpflichtig, einmalig / GPL-3.0-Quellcode',
              'Wichtigster Unterschied': 'Diktat mit lokalen Whisper- und Parakeet-Modellen; Cloud-Transkription optional',
            },
            {
              App: '[Superwhisper](/de/power-local-llm/superwhisper-review)',
              Plattformen: 'macOS, Windows, Linux, iPhone, Android',
              'Preis / Lizenz': 'Gratis-Tarif und Bezahltarife / proprietär',
              'Wichtigster Unterschied': 'Closed Source und auf mehr Plattformen; optionale Cloud-Modelle',
            },
            {
              App: '[Handy](/de/power-local-llm/handy-review)',
              Plattformen: 'Windows, macOS, Linux',
              'Preis / Lizenz': 'Kostenlos / MIT',
              'Wichtigster Unterschied': 'Kostenlose Diktier-App mit lokalen Sprachmodellen, die auch außerhalb des Macs läuft',
            },
          ],
          note: 'Prüfen Sie die aktuellen Projektseiten; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Läuft Hitoku Draft auf Intel-Macs oder Windows?',
              a: 'Die README nennt macOS 14.0 oder neuer und Apple Silicon (M1 oder neuer) als Voraussetzungen und führt keinen Build für Intel-Macs, Windows oder Linux auf.',
            },
            {
              q: 'Kann ich Hitoku Draft ohne Cloud-Konto nutzen?',
              a: 'Ja, laut README und Changelog: Lokale Modelle sind Standard, Cloud-Modelle sind optional mit eigenem Schlüssel. Websuche, Lizenzprüfungen, Update-Prüfungen und Modell-Downloads nutzen das Netzwerk.',
            },
            {
              q: 'Ist Hitoku Draft kostenlos?',
              a: 'Der Quellcode steht unter GPL-3.0, und laut README können Sie ihn selbst kompilieren. Ein Entwurf des Shop-Textes im Repository nennt den Download einen Einmalkauf mit kostenlosen Updates; den Preis auf der Website des Entwicklers hat PromptQuorum nicht gelesen.',
            },
            {
              q: 'Welche Version von Hitoku Draft ist aktuell?',
              a: 'Der Changelog führt 1.8.0 vom 1. November 2026, und ein Commit im Repository mit dem Tag v1.8.0 trägt dasselbe Datum. Geprüft am 25. Dezember 2026.',
            },
            {
              q: 'Welche KI-Modelle nutzt Hitoku Draft?',
              a: 'Lokal: Qwen3.5 über MLX und Gemma 4 über LiteRT. Optional in der Cloud: OpenAI, OpenRouter, Anthropic und OpenAI-kompatible Server, laut Changelog.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: 'Hitoku Draft ist eine macOS-Menüleisten-App unter GPL-3.0, mit der Sie per Sprache diktieren, Text bearbeiten und entwerfen, standardmäßig mit lokalen KI-Modellen und optional mit Cloud-Modellen, die Sie mit eigenem Schlüssel hinzufügen. Das letzte Update stammt vom 1. November 2026. Die App passt zu Nutzern von Apple-Silicon-Macs, die akzeptieren, dass nichts anderes unterstützt wird, dass die Sprachbearbeitung ein KI-Modell braucht, dass Gemma 4 auf kleinen Macs viel Speicher belegen kann, dass das Repository Preis und die Lizenz eines Pakets offenlässt und dass Aussagen zu Geschwindigkeit, Genauigkeit und Datenschutz vom Entwickler stammen.',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[Hitoku Draft auf GitHub](https://github.com/Saladino93/hitokudraft) — README, LICENSE, ACKNOWLEDGMENTS, KNOWN_ISSUES und Dokumentation, gelesen am 25. Dezember 2026.',
            '[Changelog](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) — Version 1.8.0 vom 1. November 2026 und die Datenschutzhinweise von Version 1.6.7.',
            '[Spezifikation der Cloud-Modelle](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) — wie die optionalen Cloud-Modelle funktionieren.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[VoiceInk](/de/power-local-llm/voiceink-review) — Diktat auf dem Mac mit lokalen Sprachmodellen, GPL-3.0-Quellcode.',
            '[Superwhisper](/de/power-local-llm/superwhisper-review) — Diktier-App für Mac, Windows, Linux und Smartphones.',
            '[Handy](/de/power-local-llm/handy-review) — kostenlose Diktier-App für Windows, macOS und Linux.',
            '[MacWhisper](/de/power-local-llm/macwhisper-review) — Transkription auf Mac und iPhone mit lokalem Whisper und Parakeet.',
            '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
      title: 'Hitoku Draft solo funciona en Apple Silicon: compila el código GPL-3.0 o descárgalo',
      seoTitle: 'Antes de instalar Hitoku Draft: solo Apple Silicon',
      intro: '[Hitoku Draft](https://hitoku.me/draft/) es un asistente por voz en la barra de menús para Mac con Apple Silicon que, según su README, ejecuta el reconocimiento de voz y una IA local en el Mac, con modelos en la nube opcionales que añades con tu propia clave. La versión 1.8.0 tiene fecha del 1 de noviembre de 2026. Esta reseña se basa en el repositorio de GitHub (README, registro de cambios, licencia y documentación), leído el 25 de diciembre de 2026; no se leyó el sitio web del desarrollador, y PromptQuorum no ha instalado ni probado la app.',
      metaDescription: 'Hitoku Draft necesita un Mac con Apple Silicon. Código GPL-3.0 para compilar o descarga del desarrollador; nube opcional. Límites y alternativas.',
      twitterDescription: 'Hitoku Draft necesita un Mac con Apple Silicon. Código GPL-3.0 para compilar o descarga del desarrollador; nube opcional. Límites y alternativas.',
      audience: 'Usuarios de Mac que quieren saber en qué funciona Hitoku Draft, cómo trabajan su IA local y sus modelos en la nube opcionales, qué dicen las fuentes sobre licencia, precio y privacidad, y qué afirmaciones siguen sin confirmar.',
      readTime: '6 min de lectura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'reseña de Hitoku Draft',
      targetKeywords: [
        'reseña hitoku draft',
        'hitoku draft',
        'hitoku draft mac',
        'hitoku draft código abierto',
        'hitoku draft vs voiceink',
        'dictado ia local mac',
        'edición por voz barra de menús apple silicon',
      ],
      current_models_mentioned: [
        'Qwen3.5',
        'Gemma 4',
        'Parakeet',
        'Qwen3-ASR',
        'WhisperKit',
      ],
      current_hardware_mentioned: [
        'Apple Silicon Mac (M1 or later)',
        'macOS 14.0 or later',
      ],
      leadAnswerBlock: '**Hitoku Draft (versión 1.8.0) es una app de barra de menús para macOS con licencia GPL-3.0 que dicta, edita y redacta texto por voz, con modelos de IA local por defecto.** **Solo funciona en Mac con Apple Silicon y macOS 14 o posterior; los modelos en la nube son un complemento opcional con tu propia clave de API.**',
      quickAnswerTop: {
        es: {
          question: '¿Qué necesito para usar Hitoku Draft?',
          answer: 'Según el README, un Mac con Apple Silicon (M1 o posterior) con macOS 14.0 o más reciente, y permisos de Micrófono y Accesibilidad. Los modelos se descargan de Hugging Face en el primer uso; ninguno viene incluido.',
          bullets: [
            'Cómo obtenerlo: la página de descarga del desarrollador, o compilar desde el código fuente con Xcode 16 y xcodegen.',
            'Modelos locales: Qwen3.5 con MLX y Gemma 4 con LiteRT; modelos de voz Parakeet, Qwen3-ASR y WhisperKit.',
            'Nube opcional: OpenAI, OpenRouter, Anthropic o un servidor compatible con OpenAI, con tu propia clave.',
            'Coste: el código es GPL-3.0; un borrador de texto de tienda en el repositorio describe la descarga como una compra única.',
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
          label: 'Antes de instalar Hitoku Draft',
          anchor: 'before-you-install',
        },
        {
          label: '¿Qué es Hitoku Draft?',
          anchor: 'what-is-hitoku-draft',
        },
        {
          label: 'Cómo conseguirlo',
          anchor: 'get-it',
        },
        {
          label: 'Funciones principales',
          anchor: 'key-features',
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
              text: 'Hitoku Draft es una app de barra de menús para Mac: mantienes una tecla, hablas, y escribe, reescribe o responde en la aplicación que estés usando.',
            },
            {
              type: 'plain-terms',
              text: 'Un modelo de voz en tu Mac convierte tu voz en texto; luego un modelo de IA local redacta texto nuevo en el cursor, reescribe el texto seleccionado o ejecuta una acción como un evento de calendario.',
            },
          ],
          items: [
            'Mantenimiento: el registro de cambios fecha la versión 1.8.0 el 1 de noviembre de 2026 y el último commit del repositorio es del mismo día, así que no se aplica ningún aviso de proyecto abandonado.',
            'Licencia: el archivo LICENSE es GPL-3.0, y el README dice que puedes compilar la app tú mismo.',
            'Plataforma: Apple Silicon (M1 o posterior) con macOS 14.0 o posterior; el README no menciona versiones para Windows, Linux ni Mac con Intel.',
            'Local primero: según el README, la app funciona en local por defecto, y los modelos en la nube son opcionales con tu propia clave.',
            'Base: README, registro de cambios, licencia y documentación en GitHub, leídos el 25 de diciembre de 2026, sin pruebas prácticas.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum no ha instalado, ejecutado ni medido Hitoku Draft. Las afirmaciones sobre funcionamiento local, privacidad y velocidad son del propio desarrollador.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar Hitoku Draft',
          content: [
            '**Hitoku Draft necesita un Mac con Apple Silicon, y varios límites están en los archivos del repositorio y no en el titular.**',
          ],
          items: [
            'Hardware: el README indica macOS 14.0 o posterior y Apple Silicon (M1 o posterior); compilar desde el código fuente exige además Xcode 16.0 o posterior.',
            'Memoria: el README advierte de que Gemma 4 con LiteRT de Google puede usar mucha más memoria de GPU que el archivo del modelo, hasta 10 veces según el desarrollador, y recomienda Gemma 4 E2B en Mac con 16 GB o menos. El archivo de problemas conocidos dice que una nueva prueba del 22 de octubre de 2026 no lo reprodujo con E2B.',
            'Modelo de IA necesario: desde la 1.8.0, la edición por voz y los comandos de voz necesitan un modelo de IA; sin él solo funciona el dictado, según el registro de cambios.',
            'Licencia y precio: el archivo LICENSE es GPL-3.0, pero el archivo de agradecimientos llama a la app una aplicación comercial y marca un paquete, HitokuInference, como propietario. Un borrador de texto de tienda en el repositorio describe una compra única con actualizaciones gratuitas; no se leyeron el precio ni las condiciones de compra.',
            'Uso de red: según el registro de cambios, la ayuda de la app menciona la búsqueda web y la apertura de enlaces opcionales, las comprobaciones de licencia, las comprobaciones de actualización y las descargas de modelos, y dice que el audio y las transcripciones se procesan en el Mac. Un modelo en la nube recibe tu petición desde la app y el proveedor que elijas la procesa.',
            'Alternativas: [VoiceInk](/es/power-local-llm/voiceink-review), [Superwhisper](/es/power-local-llm/superwhisper-review) o [Handy](/es/power-local-llm/handy-review) para dictar en un Mac.',
          ],
          note: 'Leído el 25 de diciembre de 2026 en el repositorio de GitHub. No se leyó hitoku.me porque su robots.txt excluye a los rastreadores de IA.',
        },
        overview: {
          id: 'what-is-hitoku-draft',
          title: '¿Qué es Hitoku Draft?',
          content: [
            '**Hitoku Draft es una app nativa de barra de menús de macOS que convierte instrucciones habladas en texto dentro de la aplicación que estás usando.** Según el README, mantienes un atajo para dictar, redactar texto nuevo en el cursor, reescribir texto seleccionado («hazlo más formal»), corregir la gramática o lanzar acciones como temporizadores, eventos de calendario y notas.',
            'Lee el contexto de la aplicación activa, el texto seleccionado y el contenido del documento, puede buscar en la web y abrir enlaces cuando se activa, y lee las respuestas en voz alta con voces de Kokoro o PocketTTS. El código está publicado en [Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft); el README no nombra ninguna empresa ni dirección.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**Según el README, Hitoku Draft se ofrece como descarga en el sitio del desarrollador para Mac con Apple Silicon, o puedes compilarlo desde el código fuente GPL-3.0.**',
          ],
          columns: [
            'Opción',
            'Detalles',
          ],
          rows: [
            {
              'Opción': 'Web',
              Detalles: '[hitoku.me/draft](https://hitoku.me/draft/) — página de descarga del desarrollador, enlazada desde el README',
            },
            {
              'Opción': 'macOS 14 o posterior, Apple Silicon',
              Detalles: 'Descarga desde la página del desarrollador; la lista de verificación de publicación del repositorio sube un DMG a un producto de Gumroad',
            },
            {
              'Opción': 'Compilar desde el código fuente',
              Detalles: 'Xcode 16 o posterior, luego `brew install xcodegen`, `xcodegen generate` y `xcodebuild -scheme HitokuDraft -configuration Release build`, según el [README](https://github.com/Saladino93/hitokudraft)',
            },
            {
              'Opción': 'Código fuente',
              Detalles: '[github.com/Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) — GPL-3.0',
            },
            {
              'Opción': 'Precio',
              Detalles: 'Código: gratis para compilar. Descarga: descrita como compra única en un borrador del repositorio; precio no leído',
            },
          ],
          note: 'Versión revisada: 1.8.0, fechada el 1 de noviembre de 2026 en el [registro de cambios](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md), la última actualización upstream encontrada el 25 de diciembre de 2026. El repositorio tiene etiquetas y ningún archivo de versión en GitHub. No se leyó ninguna página de política de privacidad.',
        },
        features: {
          id: 'key-features',
          title: 'Funciones principales',
          content: [
            'Cada punto procede del README, el registro de cambios o la documentación del repositorio; ninguno se ha probado.',
          ],
          items: [
            '**Edición y redacción por voz.** Selecciona texto, pulsa un atajo y di una instrucción, o habla en un campo vacío para redactar texto nuevo en el cursor.',
            '**Dictado.** Reconocimiento de voz en tiempo real con pulido opcional por IA de muletillas y puntuación. Los modelos de voz son Parakeet, Qwen3-ASR y WhisperKit; el registro de cambios cuenta 25 idiomas compatibles con el modelo Parakeet Ultra, el predeterminado en instalaciones nuevas desde la 1.8.0.',
            '**Modelos de IA local.** Qwen3.5 0.8B, 4B y 9B con MLX y Gemma 4 con LiteRT, según la tabla de modelos del README; Gemma 4 puede procesar audio e imágenes.',
            '**Modelos en la nube opcionales.** Desde la 1.8.0 puedes añadir OpenAI, OpenRouter, Anthropic o un servidor compatible con OpenAI. Según la [especificación](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) del desarrollador, las claves se guardan en el llavero de macOS y el reconocimiento de voz y la lectura en voz alta siguen siendo locales.',
            '**Lectura en voz alta e historial.** Los resultados pueden leerse en voz alta, y una pestaña History guarda las interacciones en el Mac; el guardado se puede desactivar.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            '**Usuarios de Mac con Apple Silicon** que quieren dictado y edición de texto por voz con modelos que, según el desarrollador, se ejecutan en el Mac.',
            '**Quienes prefieren leer el código fuente** y pueden compilarlo con Xcode, ya que el código es GPL-3.0.',
            '**Usuarios que quieren una opción en la nube más adelante:** OpenAI, OpenRouter, Anthropic o servidores compatibles con su propia clave.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que no pudimos verificar',
          items: [
            '**Velocidad y precisión.** PromptQuorum no hizo pruebas de dictado ni de edición; la calidad del reconocimiento y el tiempo de respuesta no están comprobados.',
            '**El sitio web y el precio del desarrollador.** No se leyó hitoku.me; el precio, las condiciones de prueba y los detalles de la descarga no están comprobados.',
            '**Detalles de licencia.** El archivo LICENSE es GPL-3.0, mientras que una entrada de los agradecimientos dice propietario; PromptQuorum no lo resolvió.',
            '**Afirmaciones de privacidad.** Las afirmaciones de procesamiento local proceden del registro de cambios y la documentación del repositorio; no se auditaron el código ni el tráfico de red. No se nombra empresa, dirección ni país, así que no se muestra bandera de sede.',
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
              App: '[VoiceInk](/es/power-local-llm/voiceink-review)',
              Plataformas: 'macOS',
              'Precio / licencia': 'De pago, pago único / código GPL-3.0',
              'Diferencia clave': 'Dictado con modelos Whisper y Parakeet locales; transcripción en la nube opcional',
            },
            {
              App: '[Superwhisper](/es/power-local-llm/superwhisper-review)',
              Plataformas: 'macOS, Windows, Linux, iPhone, Android',
              'Precio / licencia': 'Plan gratuito y planes de pago / propietario',
              'Diferencia clave': 'Código cerrado y en más plataformas; modelos en la nube opcionales',
            },
            {
              App: '[Handy](/es/power-local-llm/handy-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Precio / licencia': 'Gratis / MIT',
              'Diferencia clave': 'App de dictado gratuita con modelos de voz locales que también funciona fuera del Mac',
            },
          ],
          note: 'Compara en las páginas actuales de cada proyecto; PromptQuorum no los ha ejecutado en paralelo.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Funciona Hitoku Draft en Mac con Intel o en Windows?',
              a: 'El README indica macOS 14.0 o posterior y Apple Silicon (M1 o posterior) como requisitos y no menciona versiones para Mac con Intel, Windows ni Linux.',
            },
            {
              q: '¿Puedo usar Hitoku Draft sin una cuenta en la nube?',
              a: 'Sí, según el README y el registro de cambios: los modelos locales son lo predeterminado y los modelos en la nube son opcionales con tu propia clave. La búsqueda web, las comprobaciones de licencia y de actualización y las descargas de modelos sí usan la red.',
            },
            {
              q: '¿Es gratis Hitoku Draft?',
              a: 'El código es GPL-3.0 y el README dice que puedes compilarlo tú mismo. Un borrador de texto de tienda en el repositorio describe la descarga como una compra única con actualizaciones gratuitas; PromptQuorum no leyó el precio en el sitio del desarrollador.',
            },
            {
              q: '¿Cuál es la última versión de Hitoku Draft?',
              a: 'El registro de cambios lista la 1.8.0 con fecha del 1 de noviembre de 2026, y un commit del repositorio etiquetado v1.8.0 tiene la misma fecha. Comprobado el 25 de diciembre de 2026.',
            },
            {
              q: '¿Qué modelos de IA usa Hitoku Draft?',
              a: 'En local: Qwen3.5 con MLX y Gemma 4 con LiteRT. En la nube, opcional: OpenAI, OpenRouter, Anthropic y servidores compatibles con OpenAI, según el registro de cambios.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: 'Hitoku Draft es una app de barra de menús de macOS con licencia GPL-3.0 para dictar, editar y redactar texto por voz, con modelos de IA local por defecto y modelos en la nube opcionales que añades con tu propia clave. Su última actualización es del 1 de noviembre de 2026. Encaja con usuarios de Mac con Apple Silicon que aceptan que no se admite nada más, que la edición por voz necesita un modelo de IA, que Gemma 4 puede usar mucha memoria en Mac pequeños, que el repositorio no aclara el precio ni la licencia de un paquete, y que las afirmaciones de velocidad, precisión y privacidad son del propio desarrollador.',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Hitoku Draft en GitHub](https://github.com/Saladino93/hitokudraft) — README, LICENSE, ACKNOWLEDGMENTS, KNOWN_ISSUES y documentación, leídos el 25 de diciembre de 2026.',
            '[Registro de cambios](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) — versión 1.8.0 del 1 de noviembre de 2026 y notas de privacidad de la versión 1.6.7.',
            '[Especificación de modelos en la nube](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) — cómo funcionan los modelos en la nube opcionales.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[VoiceInk](/es/power-local-llm/voiceink-review) — dictado en Mac con modelos de voz locales, código GPL-3.0.',
            '[Superwhisper](/es/power-local-llm/superwhisper-review) — app de dictado para Mac, Windows, Linux y móviles.',
            '[Handy](/es/power-local-llm/handy-review) — app de dictado gratuita para Windows, macOS y Linux.',
            '[MacWhisper](/es/power-local-llm/macwhisper-review) — transcripción en Mac y iPhone con Whisper y Parakeet locales.',
            '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
      title: 'Hitoku Draft ne tourne que sur Apple Silicon : compilez le code GPL-3.0 ou téléchargez-le',
      seoTitle: 'Avant d’installer Hitoku Draft : Apple Silicon requis',
      intro: '[Hitoku Draft](https://hitoku.me/draft/) est un assistant vocal de la barre des menus pour les Mac Apple Silicon qui, selon son README, exécute la reconnaissance vocale et une IA locale sur le Mac, avec des modèles cloud facultatifs que vous ajoutez avec votre propre clé. La version 1.8.0 est datée du 1er novembre 2026. Cet avis s’appuie sur le dépôt GitHub (README, journal des modifications, licence et documentation), lu le 25 décembre 2026 ; le site de l’éditeur n’a pas été lu, et PromptQuorum n’a ni installé ni testé l’application.',
      metaDescription: 'Hitoku Draft exige un Mac Apple Silicon. Code GPL-3.0 à compiler, ou téléchargement de l’éditeur ; modèles cloud facultatifs. Limites et alternatives.',
      twitterDescription: 'Hitoku Draft exige un Mac Apple Silicon. Code GPL-3.0 à compiler, ou téléchargement de l’éditeur ; modèles cloud facultatifs. Limites et alternatives.',
      audience: 'Utilisateurs de Mac qui veulent savoir sur quoi tourne Hitoku Draft, comment fonctionnent son IA locale et ses modèles cloud facultatifs, ce que disent les sources sur la licence, le prix et la confidentialité, et quelles affirmations restent non confirmées.',
      readTime: '6 min de lecture',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'avis Hitoku Draft',
      targetKeywords: [
        'avis hitoku draft',
        'hitoku draft',
        'hitoku draft mac',
        'hitoku draft open source',
        'hitoku draft vs voiceink',
        'dictée ia locale mac',
        'édition vocale barre des menus apple silicon',
      ],
      current_models_mentioned: [
        'Qwen3.5',
        'Gemma 4',
        'Parakeet',
        'Qwen3-ASR',
        'WhisperKit',
      ],
      current_hardware_mentioned: [
        'Apple Silicon Mac (M1 or later)',
        'macOS 14.0 or later',
      ],
      leadAnswerBlock: '**Hitoku Draft (version 1.8.0) est une application de barre des menus macOS sous GPL-3.0 qui dicte, modifie et rédige du texte à la voix, avec des modèles d’IA locale par défaut.** **Elle ne fonctionne que sur Mac Apple Silicon avec macOS 14 ou ultérieur ; les modèles cloud sont un ajout facultatif avec votre propre clé API.**',
      quickAnswerTop: {
        fr: {
          question: 'De quoi ai-je besoin pour utiliser Hitoku Draft ?',
          answer: 'Selon le README, d’un Mac Apple Silicon (M1 ou ultérieur) sous macOS 14.0 ou plus récent, avec les autorisations Micro et Accessibilité. Les modèles se téléchargent depuis Hugging Face au premier usage ; aucun n’est fourni.',
          bullets: [
            'Obtention : la page de téléchargement de l’éditeur, ou une compilation depuis le code source avec Xcode 16 et xcodegen.',
            'Modèles locaux : Qwen3.5 via MLX et Gemma 4 via LiteRT ; modèles vocaux Parakeet, Qwen3-ASR et WhisperKit.',
            'Cloud facultatif : OpenAI, OpenRouter, Anthropic ou un serveur compatible OpenAI, avec votre propre clé.',
            'Coût : le code est sous GPL-3.0 ; un brouillon de texte de boutique dans le dépôt décrit le téléchargement comme un achat unique.',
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
          label: 'Avant d’installer Hitoku Draft',
          anchor: 'before-you-install',
        },
        {
          label: 'Qu’est-ce que Hitoku Draft ?',
          anchor: 'what-is-hitoku-draft',
        },
        {
          label: 'Où l’obtenir',
          anchor: 'get-it',
        },
        {
          label: 'Fonctions principales',
          anchor: 'key-features',
        },
        {
          label: 'Pour qui',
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
              text: 'Hitoku Draft est une application de barre des menus pour Mac : vous maintenez une touche, vous parlez, et elle saisit, réécrit ou répond dans l’application que vous utilisez.',
            },
            {
              type: 'plain-terms',
              text: 'Un modèle vocal sur votre Mac transforme votre voix en texte, puis un modèle d’IA locale rédige du texte au curseur, réécrit le texte sélectionné ou lance une action comme un événement de calendrier.',
            },
          ],
          items: [
            'Maintenance : le journal des modifications date la version 1.8.0 du 1er novembre 2026 et le dernier commit du dépôt date du même jour ; aucun avertissement de projet abandonné ne s’applique.',
            'Licence : le fichier LICENSE est en GPL-3.0, et le README indique que vous pouvez compiler l’application vous-même.',
            'Plateforme : Apple Silicon (M1 ou ultérieur) avec macOS 14.0 ou plus récent ; le README ne mentionne aucune version pour Windows, Linux ou Mac Intel.',
            'Local d’abord : selon le README, l’application fonctionne en local par défaut, et les modèles cloud sont facultatifs avec votre propre clé.',
            'Base : README, journal des modifications, licence et documentation sur GitHub, lus le 25 décembre 2026, sans test pratique.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Hitoku Draft. Les affirmations sur le fonctionnement local, la confidentialité et la vitesse sont celles de l’éditeur.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Avant d’installer Hitoku Draft',
          content: [
            '**Hitoku Draft exige un Mac Apple Silicon, et plusieurs limites figurent dans les fichiers du dépôt plutôt que dans l’accroche.**',
          ],
          items: [
            'Matériel : le README indique macOS 14.0 ou ultérieur et Apple Silicon (M1 ou ultérieur) ; la compilation depuis le code source demande aussi Xcode 16.0 ou ultérieur.',
            'Mémoire : le README avertit que Gemma 4 via LiteRT de Google peut utiliser bien plus de mémoire GPU que le fichier du modèle, jusqu’à 10 fois d’après l’éditeur, et conseille Gemma 4 E2B sur les Mac de 16 Go ou moins. Le fichier des problèmes connus indique qu’un nouveau test du 22 octobre 2026 ne l’a pas reproduit pour E2B.',
            'Modèle d’IA requis : depuis la 1.8.0, l’édition vocale et les commandes vocales exigent un modèle d’IA ; sans lui, seule la dictée fonctionne, selon le journal des modifications.',
            'Licence et prix : le fichier LICENSE est en GPL-3.0, mais le fichier de remerciements qualifie l’application de commerciale et classe un paquet, HitokuInference, comme propriétaire. Un brouillon de texte de boutique dans le dépôt décrit un achat unique avec mises à jour gratuites ; le prix et les conditions d’achat n’ont pas été lus.',
            'Usage du réseau : selon le journal des modifications, l’aide intégrée cite la recherche web et l’ouverture de liens facultatives, les vérifications de licence, les vérifications de mise à jour et les téléchargements de modèles, et indique que l’audio et les transcriptions sont traités sur le Mac. Un modèle cloud reçoit votre demande depuis l’application et le fournisseur que vous choisissez la traite.',
            'Alternatives : [VoiceInk](/fr/power-local-llm/voiceink-review), [Superwhisper](/fr/power-local-llm/superwhisper-review) ou [Handy](/fr/power-local-llm/handy-review) pour la dictée sur Mac.',
          ],
          note: 'Lu le 25 décembre 2026 dans le dépôt GitHub. hitoku.me n’a pas été lu, car son robots.txt exclut les robots d’IA.',
        },
        overview: {
          id: 'what-is-hitoku-draft',
          title: 'Qu’est-ce que Hitoku Draft ?',
          content: [
            '**Hitoku Draft est une application native de barre des menus macOS qui transforme des instructions parlées en texte dans l’application que vous utilisez.** Selon le README, vous maintenez un raccourci pour dicter, rédiger du nouveau texte au curseur, réécrire le texte sélectionné (« rends ceci plus formel »), corriger la grammaire ou déclencher des actions comme des minuteurs, des événements de calendrier et des notes.',
            'Elle lit le contexte de l’application active, le texte sélectionné et le contenu du document, peut chercher sur le web et ouvrir des liens lorsque c’est activé, et lit les réponses à voix haute avec des voix Kokoro ou PocketTTS. Le code est publié sur [Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) ; le README ne nomme ni société ni adresse.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Où l’obtenir',
          content: [
            '**Selon le README, Hitoku Draft est proposé en téléchargement sur le site de l’éditeur pour les Mac Apple Silicon, ou vous pouvez le compiler depuis le code source GPL-3.0.**',
          ],
          columns: [
            'Option',
            'Détails',
          ],
          rows: [
            {
              Option: 'Site web',
              'Détails': '[hitoku.me/draft](https://hitoku.me/draft/) — page de téléchargement de l’éditeur, liée depuis le README',
            },
            {
              Option: 'macOS 14 ou ultérieur, Apple Silicon',
              'Détails': 'Téléchargement depuis la page de l’éditeur ; la liste de contrôle de publication du dépôt envoie un DMG vers un produit Gumroad',
            },
            {
              Option: 'Compilation depuis le code source',
              'Détails': 'Xcode 16 ou ultérieur, puis `brew install xcodegen`, `xcodegen generate` et `xcodebuild -scheme HitokuDraft -configuration Release build`, selon le [README](https://github.com/Saladino93/hitokudraft)',
            },
            {
              Option: 'Code source',
              'Détails': '[github.com/Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) — GPL-3.0',
            },
            {
              Option: 'Prix',
              'Détails': 'Code : gratuit à compiler. Téléchargement : décrit comme un achat unique dans un brouillon du dépôt ; prix non lu',
            },
          ],
          note: 'Version examinée : 1.8.0, datée du 1er novembre 2026 dans le [journal des modifications](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md), soit la dernière mise à jour amont trouvée le 25 décembre 2026. Le dépôt contient des tags mais aucun fichier de publication GitHub. Aucune page de politique de confidentialité n’a été lue.',
        },
        features: {
          id: 'key-features',
          title: 'Fonctions principales',
          content: [
            'Chaque point provient du README, du journal des modifications ou de la documentation du dépôt ; aucun n’a été testé.',
          ],
          items: [
            '**Édition et rédaction vocales.** Sélectionnez du texte, appuyez sur un raccourci et dictez une consigne, ou parlez dans un champ vide pour rédiger du nouveau texte au curseur.',
            '**Dictée.** Reconnaissance vocale en temps réel avec lissage facultatif par IA des mots de remplissage et de la ponctuation. Les modèles vocaux sont Parakeet, Qwen3-ASR et WhisperKit ; le journal des modifications compte 25 langues prises en charge pour le modèle Parakeet Ultra, par défaut sur les nouvelles installations depuis la 1.8.0.',
            '**Modèles d’IA locale.** Qwen3.5 0.8B, 4B et 9B via MLX et Gemma 4 via LiteRT, selon le tableau des modèles du README ; Gemma 4 peut traiter l’audio et les images.',
            '**Modèles cloud facultatifs.** Depuis la 1.8.0, vous pouvez ajouter OpenAI, OpenRouter, Anthropic ou un serveur compatible OpenAI. Selon la [spécification](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) de l’éditeur, les clés sont conservées dans le trousseau macOS, et la reconnaissance vocale et la lecture à voix haute restent locales.',
            '**Lecture à voix haute et historique.** Les résultats peuvent être lus à voix haute, et un onglet History enregistre les interactions sur le Mac ; l’enregistrement peut être désactivé.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            '**Les utilisateurs de Mac Apple Silicon** qui veulent dicter et modifier du texte à la voix avec des modèles qui, selon l’éditeur, tournent sur le Mac.',
            '**Ceux qui aiment lire le code source** et peuvent le compiler avec Xcode, puisque le code est sous GPL-3.0.',
            '**Ceux qui veulent une option cloud plus tard :** OpenAI, OpenRouter, Anthropic ou des serveurs compatibles avec leur propre clé.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que nous n’avons pas pu vérifier',
          items: [
            '**Vitesse et précision.** PromptQuorum n’a réalisé aucun test de dictée ni d’édition ; la qualité de reconnaissance et le temps de réponse ne sont pas vérifiés.',
            '**Le site et le prix de l’éditeur.** hitoku.me n’a pas été lu ; le prix, les conditions d’essai et les détails du téléchargement ne sont pas vérifiés.',
            '**Détails de licence.** Le fichier LICENSE est en GPL-3.0, alors qu’une entrée des remerciements indique « propriétaire » ; PromptQuorum ne l’a pas tranché.',
            '**Affirmations de confidentialité.** Les affirmations de traitement local viennent du journal des modifications et de la documentation du dépôt ; le code et le trafic réseau n’ont pas été audités. Aucune société, adresse ni pays n’est cité : aucun drapeau de siège n’est affiché.',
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
            'Différence principale',
          ],
          rows: [
            {
              Application: '[VoiceInk](/fr/power-local-llm/voiceink-review)',
              Plateformes: 'macOS',
              'Prix / licence': 'Payant, achat unique / code GPL-3.0',
              'Différence principale': 'Dictée avec modèles Whisper et Parakeet locaux ; transcription cloud facultative',
            },
            {
              Application: '[Superwhisper](/fr/power-local-llm/superwhisper-review)',
              Plateformes: 'macOS, Windows, Linux, iPhone, Android',
              'Prix / licence': 'Offre gratuite et offres payantes / propriétaire',
              'Différence principale': 'Code fermé et sur plus de plateformes ; modèles cloud facultatifs',
            },
            {
              Application: '[Handy](/fr/power-local-llm/handy-review)',
              Plateformes: 'Windows, macOS, Linux',
              'Prix / licence': 'Gratuit / MIT',
              'Différence principale': 'Appli de dictée gratuite avec modèles vocaux locaux qui fonctionne aussi hors Mac',
            },
          ],
          note: 'Comparez sur les pages actuelles ; PromptQuorum n’a pas lancé ces outils côte à côte.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'Hitoku Draft fonctionne-t-il sur Mac Intel ou Windows ?',
              a: 'Le README indique macOS 14.0 ou ultérieur et Apple Silicon (M1 ou ultérieur) comme prérequis et ne cite aucune version pour Mac Intel, Windows ou Linux.',
            },
            {
              q: 'Puis-je utiliser Hitoku Draft sans compte cloud ?',
              a: 'Oui, selon le README et le journal des modifications : les modèles locaux sont la valeur par défaut, les modèles cloud sont facultatifs avec votre propre clé. La recherche web, les vérifications de licence et de mise à jour et les téléchargements de modèles utilisent le réseau.',
            },
            {
              q: 'Hitoku Draft est-il gratuit ?',
              a: 'Le code est sous GPL-3.0 et le README indique que vous pouvez le compiler vous-même. Un brouillon de texte de boutique dans le dépôt décrit le téléchargement comme un achat unique avec mises à jour gratuites ; PromptQuorum n’a pas lu le prix sur le site de l’éditeur.',
            },
            {
              q: 'Quelle est la dernière version de Hitoku Draft ?',
              a: 'Le journal des modifications liste la 1.8.0 datée du 1er novembre 2026, et un commit du dépôt portant le tag v1.8.0 a la même date. Vérifié le 25 décembre 2026.',
            },
            {
              q: 'Quels modèles d’IA Hitoku Draft utilise-t-il ?',
              a: 'En local : Qwen3.5 via MLX et Gemma 4 via LiteRT. En cloud facultatif : OpenAI, OpenRouter, Anthropic et serveurs compatibles OpenAI, selon le journal des modifications.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Hitoku Draft est une application de barre des menus macOS sous GPL-3.0 pour dicter, modifier et rédiger du texte à la voix, avec des modèles d’IA locale par défaut et des modèles cloud facultatifs que vous ajoutez avec votre propre clé. Sa dernière mise à jour date du 1er novembre 2026. Elle convient aux utilisateurs de Mac Apple Silicon qui acceptent que rien d’autre ne soit pris en charge, que l’édition vocale exige un modèle d’IA, que Gemma 4 puisse consommer beaucoup de mémoire sur un petit Mac, que le dépôt ne tranche ni le prix ni la licence d’un paquet, et que les affirmations de vitesse, de précision et de confidentialité sont celles de l’éditeur.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Hitoku Draft sur GitHub](https://github.com/Saladino93/hitokudraft) — README, LICENSE, ACKNOWLEDGMENTS, KNOWN_ISSUES et documentation, lus le 25 décembre 2026.',
            '[Journal des modifications](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) — version 1.8.0 du 1er novembre 2026 et notes de confidentialité de la version 1.6.7.',
            '[Spécification des modèles cloud](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) — fonctionnement des modèles cloud facultatifs.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'À lire aussi',
          items: [
            '[VoiceInk](/fr/power-local-llm/voiceink-review) — dictée sur Mac avec modèles vocaux locaux, code GPL-3.0.',
            '[Superwhisper](/fr/power-local-llm/superwhisper-review) — appli de dictée pour Mac, Windows, Linux et mobiles.',
            '[Handy](/fr/power-local-llm/handy-review) — appli de dictée gratuite pour Windows, macOS et Linux.',
            '[MacWhisper](/fr/power-local-llm/macwhisper-review) — transcription sur Mac et iPhone avec Whisper et Parakeet en local.',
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
      title: 'Hitoku DraftはApple Silicon専用。GPL-3.0のソースをビルドするかダウンロードか',
      seoTitle: 'Hitoku Draft導入前に：Apple Silicon専用',
      intro: '[Hitoku Draft](https://hitoku.me/draft/)は、READMEによると音声認識とローカルAIをMac上で実行するApple Silicon向けのメニューバー音声アシスタントで、自分のキーを使うクラウドモデルを任意で追加できます。バージョン1.8.0の日付は2026年11月1日です。このレビューは、2026年12月25日に読んだGitHubリポジトリ（README、変更履歴、ライセンス、ドキュメント）に基づきます。開発元のサイトは読んでおらず、PromptQuorumはアプリをインストールもテストもしていません。',
      metaDescription: 'Hitoku DraftはApple Silicon搭載のMacが必須。GPL-3.0のソースをビルドするか開発元のダウンロードで入手。クラウドモデルは任意。制限と代替ツール。',
      twitterDescription: 'Hitoku DraftはApple Silicon搭載のMacが必須。GPL-3.0のソースをビルドするか開発元のダウンロードで入手。クラウドモデルは任意。制限と代替ツール。',
      audience: 'Hitoku Draftの動作環境、ローカルAIと任意のクラウドモデルの仕組み、ライセンス・価格・プライバシーに関する情報源の記述、未確認の主張を知りたいMacユーザー。',
      readTime: '6分で読める',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Hitoku Draft レビュー',
      targetKeywords: [
        'hitoku draft レビュー',
        'hitoku draft',
        'hitoku draft mac',
        'hitoku draft オープンソース',
        'hitoku draft voiceink 比較',
        'ローカルAI 音声入力 mac',
        '音声編集 メニューバー apple silicon',
      ],
      current_models_mentioned: [
        'Qwen3.5',
        'Gemma 4',
        'Parakeet',
        'Qwen3-ASR',
        'WhisperKit',
      ],
      current_hardware_mentioned: [
        'Apple Silicon Mac (M1 or later)',
        'macOS 14.0 or later',
      ],
      leadAnswerBlock: '**Hitoku Draft（バージョン1.8.0）は、音声でテキストの入力・編集・下書きを行うGPL-3.0のmacOSメニューバーアプリで、標準ではローカルAIモデルを使います。** **動作するのはmacOS 14以降のApple Silicon搭載Macのみで、クラウドモデルは自分のAPIキーを使う任意の追加機能です。**',
      quickAnswerTop: {
        ja: {
          question: 'Hitoku Draftを動かすには何が必要ですか？',
          answer: 'READMEによると、macOS 14.0以降のApple Silicon（M1以降）搭載Macと、マイクおよびアクセシビリティの権限です。モデルは初回利用時にHugging Faceからダウンロードされ、同梱されているものはありません。',
          bullets: [
            '入手方法：開発元のダウンロードページ、またはXcode 16とxcodegenによるソースからのビルド。',
            'ローカルモデル：MLX経由のQwen3.5とLiteRT経由のGemma 4。音声モデルはParakeet、Qwen3-ASR、WhisperKit。',
            '任意のクラウド：OpenAI、OpenRouter、Anthropic、またはOpenAI互換サーバー（自分のキーを使用）。',
            '費用：ソースはGPL-3.0。リポジトリ内のストア文面の下書きは、ダウンロード版を買い切りと説明しています。',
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
          label: 'Hitoku Draftを入れる前に',
          anchor: 'before-you-install',
        },
        {
          label: 'Hitoku Draftとは？',
          anchor: 'what-is-hitoku-draft',
        },
        {
          label: '入手方法',
          anchor: 'get-it',
        },
        {
          label: '主な機能',
          anchor: 'key-features',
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
          label: '競合と代替ツール',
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
              text: 'Hitoku DraftはMacのメニューバーアプリで、キーを押しながら話すと、使用中のアプリに入力・書き換え・回答をしてくれます。',
            },
            {
              type: 'plain-terms',
              text: 'Mac上の音声モデルが声をテキストにし、続いてローカルAIモデルがカーソル位置に新しい文章を書く、選択したテキストを書き換える、カレンダー登録のような操作を実行する、といった処理を行います。',
            },
          ],
          items: [
            '保守状況：変更履歴ではバージョン1.8.0が2026年11月1日付で、リポジトリの最新コミットも同日のため、更新停止の警告は付きません。',
            'ライセンス：LICENSEファイルはGPL-3.0で、READMEは自分でコンパイルできると述べています。',
            '対応環境：macOS 14.0以降のApple Silicon（M1以降）。READMEにWindows、Linux、Intel Mac向けのビルドの記載はありません。',
            'ローカル優先：READMEによると標準ではローカルで動作し、クラウドモデルは自分のキーを使う任意機能です。',
            '根拠：2026年12月25日に読んだGitHubのREADME、変更履歴、ライセンス、ドキュメント。実機テストは行っていません。',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorumはHitoku Draftをインストール・実行・計測していません。ローカル動作、プライバシー、速度に関する記述は開発元のものです。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Hitoku Draftを入れる前に',
          content: [
            '**Hitoku DraftにはApple Silicon搭載のMacが必要で、いくつかの制限は見出しではなくリポジトリのファイルに書かれています。**',
          ],
          items: [
            '動作環境：READMEにはmacOS 14.0以降とApple Silicon（M1以降）と記載。ソースからのビルドにはXcode 16.0以降も必要です。',
            'メモリ：READMEは、GoogleのLiteRT経由のGemma 4がモデルファイルよりはるかに多くのGPUメモリを使うことがあり、開発元の観測では最大10倍で、16 GB以下のMacではGemma 4 E2Bを勧めると警告しています。既知の問題のファイルには、2026年10月22日の再テストでE2Bでは再現しなかったとあります。',
            'AIモデルが必要：変更履歴によると、1.8.0以降は音声編集と音声コマンドにAIモデルが必要で、モデルがない場合は音声入力（ディクテーション）のみ使えます。',
            'ライセンスと価格：LICENSEファイルはGPL-3.0ですが、謝辞ファイルはこのアプリを商用アプリケーションと呼び、パッケージ1つ（HitokuInference）を独自（Proprietary）と記載しています。リポジトリ内のストア文面の下書きは、無料アップデート付きの買い切りと説明していますが、価格と購入条件は読んでいません。',
            'ネットワーク利用：変更履歴によると、アプリ内ヘルプには任意のWeb検索とリンクを開く機能、ライセンス確認、アップデート確認、モデルのダウンロードが挙げられ、音声と文字起こしはMac上で処理されると書かれています。クラウドモデルにはアプリからリクエストが送られ、選んだ提供元が処理します。',
            '代替ツール：Macでの音声入力なら[VoiceInk](/ja/power-local-llm/voiceink-review)、[Superwhisper](/ja/power-local-llm/superwhisper-review)、[Handy](/ja/power-local-llm/handy-review)。',
          ],
          note: '2026年12月25日にGitHubリポジトリから読みました。hitoku.meはrobots.txtがAIクローラーを除外しているため読んでいません。',
        },
        overview: {
          id: 'what-is-hitoku-draft',
          title: 'Hitoku Draftとは？',
          content: [
            '**Hitoku Draftは、話した指示を使用中のアプリ内のテキストに変えるmacOSネイティブのメニューバーアプリです。** READMEによると、ホットキーを押し続けて、音声入力、カーソル位置での新規テキストの下書き、選択テキストの書き換え（「もっとフォーマルに」など）、文法修正、タイマー・カレンダー予定・メモなどの操作ができます。',
            'アクティブなアプリ、選択したテキスト、文書内容から文脈を読み取り、有効にするとWeb検索やリンク取得も行い、KokoroまたはPocketTTSの音声で回答を読み上げます。コードは[Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft)で公開されており、READMEには会社名も住所も書かれていません。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**READMEによると、Hitoku Draftは開発元のサイトでApple Silicon搭載Mac向けのダウンロードとして提供されており、GPL-3.0のソースからビルドすることもできます。**',
          ],
          columns: [
            '項目',
            '内容',
          ],
          rows: [
            {
              '項目': '公式サイト',
              '内容': '[hitoku.me/draft](https://hitoku.me/draft/) — READMEからリンクされている開発元のダウンロードページ',
            },
            {
              '項目': 'macOS 14以降、Apple Silicon',
              '内容': '開発元のページからダウンロード。リポジトリのリリースチェックリストでは、DMGをGumroadの製品にアップロードします',
            },
            {
              '項目': 'ソースからビルド',
              '内容': 'Xcode 16以降を用意し、`brew install xcodegen`、`xcodegen generate`、`xcodebuild -scheme HitokuDraft -configuration Release build`を実行（[README](https://github.com/Saladino93/hitokudraft)より）',
            },
            {
              '項目': 'ソースコード',
              '内容': '[github.com/Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) — GPL-3.0',
            },
            {
              '項目': '価格',
              '内容': 'ソース：無料でビルド可能。ダウンロード版：リポジトリの下書きでは買い切りと説明。価格は未確認',
            },
          ],
          note: '確認したバージョン：1.8.0。[変更履歴](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md)では2026年11月1日付で、2026年12月25日時点で見つかった最新のアップストリーム更新です。リポジトリにはタグがありますが、GitHubのリリースファイルはありません。プライバシーポリシーのページは読んでいません。',
        },
        features: {
          id: 'key-features',
          title: '主な機能',
          content: [
            '以下はすべてリポジトリのREADME、変更履歴、ドキュメントに基づく内容で、テストはしていません。',
          ],
          items: [
            '**音声編集と下書き。** テキストを選択してホットキーを押し指示を話すか、空の入力欄に話しかけてカーソル位置に新しい文章を書かせます。',
            '**音声入力（ディクテーション）。** リアルタイムの音声認識で、言いよどみや句読点をAIで整えることもできます。音声モデルはParakeet、Qwen3-ASR、WhisperKit。変更履歴は、1.8.0以降の新規インストールで標準のParakeet Ultraモデルが25言語に対応すると記しています。',
            '**ローカルAIモデル。** READMEのモデル表によると、MLX経由のQwen3.5（0.8B、4B、9B）とLiteRT経由のGemma 4。Gemma 4は音声と画像も扱えます。',
            '**任意のクラウドモデル。** 1.8.0以降、OpenAI、OpenRouter、Anthropic、OpenAI互換サーバーを追加できます。開発元の[仕様書](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md)によると、キーはmacOSのキーチェーンに保存され、音声認識と読み上げはローカルのままです。',
            '**読み上げと履歴。** 結果を音声で読み上げでき、Historyタブにやり取りがMac上に保存されます。保存はオフにできます。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            '**Apple Silicon搭載Macのユーザー**で、開発元の説明どおりMac上で動くモデルによる音声入力と音声でのテキスト編集を求める人。',
            '**ソースを読みたい人**で、GPL-3.0のコードをXcodeでビルドできる人。',
            '**あとからクラウドの選択肢も欲しい人**：OpenAI、OpenRouter、Anthropic、互換サーバーを自分のキーで利用できます。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '確認できなかったこと',
          items: [
            '**速度と精度。** PromptQuorumは音声入力や編集のテストをしておらず、認識品質と応答時間は未確認です。',
            '**開発元サイトと価格。** hitoku.meを読んでいないため、価格、試用条件、ダウンロードの詳細は未確認です。',
            '**ライセンスの詳細。** LICENSEファイルはGPL-3.0ですが、謝辞の1項目はProprietaryと記載しています。PromptQuorumはこの食い違いを解消していません。',
            '**プライバシーに関する記述。** ローカル処理の主張はリポジトリの変更履歴とドキュメントによるもので、コードやネットワーク通信は監査していません。会社名・住所・国の記載がないため、本社の国旗は設定していません。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '競合と代替ツール',
          columns: [
            'アプリ',
            '対応環境',
            '価格 / ライセンス',
            '主な違い',
          ],
          rows: [
            {
              'アプリ': '[VoiceInk](/ja/power-local-llm/voiceink-review)',
              '対応環境': 'macOS',
              '価格 / ライセンス': '有料・買い切り / GPL-3.0ソース',
              '主な違い': 'ローカルのWhisperとParakeetモデルで音声入力。クラウド文字起こしは任意',
            },
            {
              'アプリ': '[Superwhisper](/ja/power-local-llm/superwhisper-review)',
              '対応環境': 'macOS、Windows、Linux、iPhone、Android',
              '価格 / ライセンス': '無料プランと有料プラン / 独自（クローズド）',
              '主な違い': 'クローズドソースで対応環境が広い。クラウドモデルは任意',
            },
            {
              'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
              '対応環境': 'Windows、macOS、Linux',
              '価格 / ライセンス': '無料 / MIT',
              '主な違い': 'ローカル音声モデルを使う無料の音声入力アプリで、Mac以外でも動く',
            },
          ],
          note: '最新情報は各プロジェクトで確認してください。並べて実行した比較はしていません。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'Hitoku DraftはIntel MacやWindowsで動きますか？',
              a: 'READMEは要件としてmacOS 14.0以降とApple Silicon（M1以降）を挙げており、Intel Mac、Windows、Linux向けのビルドは記載していません。',
            },
            {
              q: 'クラウドのアカウントなしでHitoku Draftを使えますか？',
              a: 'はい。READMEと変更履歴によると、標準はローカルモデルで、クラウドモデルは自分のキーを使う任意機能です。Web検索、ライセンス確認、アップデート確認、モデルのダウンロードではネットワークを使います。',
            },
            {
              q: 'Hitoku Draftは無料ですか？',
              a: 'ソースはGPL-3.0で、READMEは自分でコンパイルできると述べています。リポジトリ内のストア文面の下書きは、無料アップデート付きの買い切りと説明しています。開発元サイトの価格はPromptQuorumは読んでいません。',
            },
            {
              q: 'Hitoku Draftの最新バージョンは？',
              a: '変更履歴には2026年11月1日付の1.8.0が記載され、v1.8.0タグのリポジトリのコミットも同じ日付です。2026年12月25日に確認しました。',
            },
            {
              q: 'Hitoku Draftはどんなモデルを使いますか？',
              a: 'ローカルはMLX経由のQwen3.5とLiteRT経由のGemma 4。任意のクラウドは、変更履歴によるとOpenAI、OpenRouter、Anthropic、OpenAI互換サーバーです。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content: 'Hitoku Draftは、音声でテキストの入力・編集・下書きを行うGPL-3.0のmacOSメニューバーアプリで、標準はローカルAIモデル、自分のキーで追加する任意のクラウドモデルにも対応します。最終更新は2026年11月1日です。ほかの環境には対応しないこと、音声編集にAIモデルが必要なこと、小さなMacではGemma 4が多くのメモリを使うことがあること、リポジトリが価格と1パッケージのライセンスを明確にしていないこと、速度・精度・プライバシーの記述は開発元のものであることを受け入れられるApple Silicon搭載Macのユーザー向けです。',
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[GitHubのHitoku Draft](https://github.com/Saladino93/hitokudraft) — README、LICENSE、ACKNOWLEDGMENTS、KNOWN_ISSUES、ドキュメント（2026年12月25日に確認）。',
            '[変更履歴](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) — 2026年11月1日付のバージョン1.8.0とバージョン1.6.7のプライバシーに関する記述。',
            '[クラウドモデルの仕様書](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) — 任意のクラウドモデルの仕組み。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[VoiceInk](/ja/power-local-llm/voiceink-review) — ローカル音声モデルを使うMac向け音声入力。GPL-3.0ソース。',
            '[Superwhisper](/ja/power-local-llm/superwhisper-review) — Mac、Windows、Linux、スマートフォン向けの音声入力アプリ。',
            '[Handy](/ja/power-local-llm/handy-review) — Windows、macOS、Linux向けの無料の音声入力アプリ。',
            '[MacWhisper](/ja/power-local-llm/macwhisper-review) — ローカルのWhisperとParakeetによるMacとiPhoneの文字起こし。',
            '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
      title: 'Hitoku Draft só roda em Apple Silicon: compile o código GPL-3.0 ou baixe o app',
      seoTitle: 'Antes de instalar o Hitoku Draft: só Apple Silicon',
      intro: 'O [Hitoku Draft](https://hitoku.me/draft/) é um assistente por voz na barra de menus para Macs com Apple Silicon que, segundo o README, executa o reconhecimento de voz e uma IA local no Mac, com modelos na nuvem opcionais que você adiciona com sua própria chave. A versão 1.8.0 tem data de 1º de novembro de 2026. Esta análise se baseia no repositório do GitHub (README, registro de alterações, licença e documentação), lido em 25 de dezembro de 2026; o site do desenvolvedor não foi lido, e a PromptQuorum não instalou nem testou o app.',
      metaDescription: 'O Hitoku Draft exige um Mac com Apple Silicon. Código GPL-3.0 para compilar ou download do desenvolvedor; nuvem opcional. Limites e alternativas.',
      twitterDescription: 'O Hitoku Draft exige um Mac com Apple Silicon. Código GPL-3.0 para compilar ou download do desenvolvedor; nuvem opcional. Limites e alternativas.',
      audience: 'Usuários de Mac que querem saber em que o Hitoku Draft roda, como funcionam sua IA local e seus modelos na nuvem opcionais, o que as fontes dizem sobre licença, preço e privacidade e quais afirmações seguem sem confirmação.',
      readTime: '6 min de leitura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'análise do Hitoku Draft',
      targetKeywords: [
        'análise hitoku draft',
        'hitoku draft',
        'hitoku draft mac',
        'hitoku draft código aberto',
        'hitoku draft vs voiceink',
        'ditado ia local mac',
        'edição por voz barra de menus apple silicon',
      ],
      current_models_mentioned: [
        'Qwen3.5',
        'Gemma 4',
        'Parakeet',
        'Qwen3-ASR',
        'WhisperKit',
      ],
      current_hardware_mentioned: [
        'Apple Silicon Mac (M1 or later)',
        'macOS 14.0 or later',
      ],
      leadAnswerBlock: '**O Hitoku Draft (versão 1.8.0) é um app de barra de menus do macOS sob GPL-3.0 que dita, edita e redige texto por voz, com modelos de IA local por padrão.** **Ele só roda em Macs com Apple Silicon e macOS 14 ou posterior; os modelos na nuvem são um complemento opcional com sua própria chave de API.**',
      quickAnswerTop: {
        pt: {
          question: 'O que preciso para usar o Hitoku Draft?',
          answer: 'Segundo o README, um Mac com Apple Silicon (M1 ou posterior) com macOS 14.0 ou mais recente, além das permissões de Microfone e Acessibilidade. Os modelos são baixados do Hugging Face no primeiro uso; nenhum vem incluído.',
          bullets: [
            'Como obter: a página de download do desenvolvedor, ou compilar a partir do código-fonte com Xcode 16 e xcodegen.',
            'Modelos locais: Qwen3.5 via MLX e Gemma 4 via LiteRT; modelos de voz Parakeet, Qwen3-ASR e WhisperKit.',
            'Nuvem opcional: OpenAI, OpenRouter, Anthropic ou um servidor compatível com OpenAI, com sua própria chave.',
            'Custo: o código é GPL-3.0; um rascunho de texto de loja no repositório descreve o download como compra única.',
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
          label: 'Antes de instalar o Hitoku Draft',
          anchor: 'before-you-install',
        },
        {
          label: 'O que é o Hitoku Draft?',
          anchor: 'what-is-hitoku-draft',
        },
        {
          label: 'Como obter',
          anchor: 'get-it',
        },
        {
          label: 'Principais recursos',
          anchor: 'key-features',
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
              text: 'O Hitoku Draft é um app de barra de menus para Mac: você segura uma tecla, fala, e ele digita, reescreve ou responde no aplicativo que você está usando.',
            },
            {
              type: 'plain-terms',
              text: 'Um modelo de voz no seu Mac transforma sua voz em texto; depois um modelo de IA local redige texto novo no cursor, reescreve o texto selecionado ou executa uma ação, como um evento de calendário.',
            },
          ],
          items: [
            'Manutenção: o registro de alterações data a versão 1.8.0 de 1º de novembro de 2026 e o último commit do repositório é do mesmo dia, então nenhum aviso de projeto abandonado se aplica.',
            'Licença: o arquivo LICENSE é GPL-3.0, e o README diz que você pode compilar o app por conta própria.',
            'Plataforma: Apple Silicon (M1 ou posterior) com macOS 14.0 ou posterior; o README não lista versão para Windows, Linux ou Mac com Intel.',
            'Local primeiro: segundo o README, o app roda localmente por padrão, e os modelos na nuvem são opcionais com sua própria chave.',
            'Base: README, registro de alterações, licença e documentação no GitHub, lidos em 25 de dezembro de 2026, sem teste prático.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'A PromptQuorum não instalou, executou nem mediu o Hitoku Draft. As afirmações sobre funcionamento local, privacidade e velocidade são do próprio desenvolvedor.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar o Hitoku Draft',
          content: [
            '**O Hitoku Draft exige um Mac com Apple Silicon, e vários limites estão nos arquivos do repositório e não na chamada principal.**',
          ],
          items: [
            'Hardware: o README indica macOS 14.0 ou posterior e Apple Silicon (M1 ou posterior); compilar a partir do código-fonte exige também Xcode 16.0 ou posterior.',
            'Memória: o README avisa que o Gemma 4 via LiteRT do Google pode usar muito mais memória de GPU do que o arquivo do modelo, até 10 vezes segundo o desenvolvedor, e recomenda o Gemma 4 E2B em Macs com 16 GB ou menos. O arquivo de problemas conhecidos diz que um novo teste de 22 de outubro de 2026 não reproduziu isso com o E2B.',
            'Modelo de IA necessário: desde a 1.8.0, a edição por voz e os comandos de voz exigem um modelo de IA; sem ele só o ditado funciona, segundo o registro de alterações.',
            'Licença e preço: o arquivo LICENSE é GPL-3.0, mas o arquivo de agradecimentos chama o app de aplicativo comercial e lista um pacote, HitokuInference, como proprietário. Um rascunho de texto de loja no repositório descreve uma compra única com atualizações gratuitas; o preço e as condições de compra não foram lidos.',
            'Uso de rede: segundo o registro de alterações, a ajuda do app cita a busca na web e a abertura de links opcionais, as verificações de licença, as verificações de atualização e os downloads de modelos, e diz que áudio e transcrições são processados no Mac. Um modelo na nuvem recebe sua solicitação do app e o provedor que você escolher a processa.',
            'Alternativas: [VoiceInk](/pt/power-local-llm/voiceink-review), [Superwhisper](/pt/power-local-llm/superwhisper-review) ou [Handy](/pt/power-local-llm/handy-review) para ditar no Mac.',
          ],
          note: 'Lido em 25 de dezembro de 2026 no repositório do GitHub. O hitoku.me não foi lido porque seu robots.txt exclui rastreadores de IA.',
        },
        overview: {
          id: 'what-is-hitoku-draft',
          title: 'O que é o Hitoku Draft?',
          content: [
            '**O Hitoku Draft é um app nativo de barra de menus do macOS que transforma instruções faladas em texto no aplicativo que você está usando.** Segundo o README, você segura um atalho para ditar, redigir texto novo no cursor, reescrever o texto selecionado (“deixe isso mais formal”), corrigir a gramática ou disparar ações como timers, eventos de calendário e anotações.',
            'Ele lê o contexto do aplicativo ativo, o texto selecionado e o conteúdo do documento, pode pesquisar na web e abrir links quando ativado, e lê as respostas em voz alta com vozes Kokoro ou PocketTTS. O código está publicado em [Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft); o README não cita empresa nem endereço.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**Segundo o README, o Hitoku Draft é oferecido como download no site do desenvolvedor para Macs com Apple Silicon, ou você pode compilá-lo a partir do código-fonte GPL-3.0.**',
          ],
          columns: [
            'Opção',
            'Detalhes',
          ],
          rows: [
            {
              'Opção': 'Site',
              Detalhes: '[hitoku.me/draft](https://hitoku.me/draft/) — página de download do desenvolvedor, linkada no README',
            },
            {
              'Opção': 'macOS 14 ou posterior, Apple Silicon',
              Detalhes: 'Download na página do desenvolvedor; a lista de verificação de lançamento do repositório envia um DMG para um produto do Gumroad',
            },
            {
              'Opção': 'Compilar a partir do código-fonte',
              Detalhes: 'Xcode 16 ou posterior, depois `brew install xcodegen`, `xcodegen generate` e `xcodebuild -scheme HitokuDraft -configuration Release build`, segundo o [README](https://github.com/Saladino93/hitokudraft)',
            },
            {
              'Opção': 'Código-fonte',
              Detalhes: '[github.com/Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) — GPL-3.0',
            },
            {
              'Opção': 'Preço',
              Detalhes: 'Código: gratuito para compilar. Download: descrito como compra única em um rascunho do repositório; preço não lido',
            },
          ],
          note: 'Versão analisada: 1.8.0, datada de 1º de novembro de 2026 no [registro de alterações](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md), a atualização upstream mais recente encontrada em 25 de dezembro de 2026. O repositório tem tags e nenhum arquivo de release no GitHub. Nenhuma página de política de privacidade foi lida.',
        },
        features: {
          id: 'key-features',
          title: 'Principais recursos',
          content: [
            'Cada item vem do README, do registro de alterações ou da documentação do repositório; nenhum foi testado.',
          ],
          items: [
            '**Edição e redação por voz.** Selecione texto, pressione um atalho e fale uma instrução, ou fale em um campo vazio para redigir texto novo no cursor.',
            '**Ditado.** Reconhecimento de voz em tempo real com polimento opcional por IA de vícios de fala e pontuação. Os modelos de voz são Parakeet, Qwen3-ASR e WhisperKit; o registro de alterações conta 25 idiomas compatíveis com o modelo Parakeet Ultra, o padrão em instalações novas desde a 1.8.0.',
            '**Modelos de IA local.** Qwen3.5 0.8B, 4B e 9B via MLX e Gemma 4 via LiteRT, segundo a tabela de modelos do README; o Gemma 4 pode processar áudio e imagens.',
            '**Modelos na nuvem opcionais.** Desde a 1.8.0 você pode adicionar OpenAI, OpenRouter, Anthropic ou um servidor compatível com OpenAI. Segundo a [especificação](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) do desenvolvedor, as chaves ficam no chaveiro do macOS, e o reconhecimento de voz e a leitura em voz alta continuam locais.',
            '**Leitura em voz alta e histórico.** Os resultados podem ser lidos em voz alta, e uma aba History salva as interações no Mac; o salvamento pode ser desativado.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é',
          items: [
            '**Usuários de Mac com Apple Silicon** que querem ditado e edição de texto por voz com modelos que, segundo o desenvolvedor, rodam no Mac.',
            '**Quem gosta de ler o código-fonte** e consegue compilá-lo com o Xcode, já que o código é GPL-3.0.',
            '**Quem quer uma opção na nuvem depois:** OpenAI, OpenRouter, Anthropic ou servidores compatíveis com sua própria chave.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que não conseguimos verificar',
          items: [
            '**Velocidade e precisão.** A PromptQuorum não fez testes de ditado nem de edição; a qualidade do reconhecimento e o tempo de resposta não foram verificados.',
            '**O site e o preço do desenvolvedor.** O hitoku.me não foi lido; o preço, as condições de teste e os detalhes do download não foram verificados.',
            '**Detalhes de licença.** O arquivo LICENSE é GPL-3.0, enquanto uma entrada dos agradecimentos diz proprietário; a PromptQuorum não resolveu isso.',
            '**Afirmações de privacidade.** As afirmações de processamento local vêm do registro de alterações e da documentação do repositório; o código e o tráfego de rede não foram auditados. Nenhuma empresa, endereço ou país é citado, então não há bandeira de sede.',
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
              App: '[VoiceInk](/pt/power-local-llm/voiceink-review)',
              Plataformas: 'macOS',
              'Preço / licença': 'Pago, compra única / código GPL-3.0',
              'Principal diferença': 'Ditado com modelos Whisper e Parakeet locais; transcrição na nuvem opcional',
            },
            {
              App: '[Superwhisper](/pt/power-local-llm/superwhisper-review)',
              Plataformas: 'macOS, Windows, Linux, iPhone, Android',
              'Preço / licença': 'Plano gratuito e planos pagos / proprietário',
              'Principal diferença': 'Código fechado e em mais plataformas; modelos na nuvem opcionais',
            },
            {
              App: '[Handy](/pt/power-local-llm/handy-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Preço / licença': 'Grátis / MIT',
              'Principal diferença': 'App de ditado gratuito com modelos de voz locais que também roda fora do Mac',
            },
          ],
          note: 'Compare nas páginas atuais de cada projeto; a PromptQuorum não os executou lado a lado.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'O Hitoku Draft roda em Macs com Intel ou no Windows?',
              a: 'O README indica macOS 14.0 ou posterior e Apple Silicon (M1 ou posterior) como requisitos e não cita versão para Mac com Intel, Windows ou Linux.',
            },
            {
              q: 'Posso usar o Hitoku Draft sem uma conta na nuvem?',
              a: 'Sim, segundo o README e o registro de alterações: os modelos locais são o padrão e os modelos na nuvem são opcionais com sua própria chave. A busca na web, as verificações de licença e de atualização e os downloads de modelos usam a rede.',
            },
            {
              q: 'O Hitoku Draft é gratuito?',
              a: 'O código é GPL-3.0 e o README diz que você pode compilá-lo por conta própria. Um rascunho de texto de loja no repositório descreve o download como compra única com atualizações gratuitas; a PromptQuorum não leu o preço no site do desenvolvedor.',
            },
            {
              q: 'Qual é a versão mais recente do Hitoku Draft?',
              a: 'O registro de alterações lista a 1.8.0 datada de 1º de novembro de 2026, e um commit do repositório com a tag v1.8.0 tem a mesma data. Verificado em 25 de dezembro de 2026.',
            },
            {
              q: 'Quais modelos de IA o Hitoku Draft usa?',
              a: 'Local: Qwen3.5 via MLX e Gemma 4 via LiteRT. Na nuvem, opcional: OpenAI, OpenRouter, Anthropic e servidores compatíveis com OpenAI, segundo o registro de alterações.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: 'O Hitoku Draft é um app de barra de menus do macOS sob GPL-3.0 para ditar, editar e redigir texto por voz, com modelos de IA local por padrão e modelos na nuvem opcionais que você adiciona com sua própria chave. A última atualização é de 1º de novembro de 2026. Ele serve a usuários de Mac com Apple Silicon que aceitam que nada mais é compatível, que a edição por voz precisa de um modelo de IA, que o Gemma 4 pode usar muita memória em Macs pequenos, que o repositório não esclarece o preço nem a licença de um pacote, e que as afirmações de velocidade, precisão e privacidade são do próprio desenvolvedor.',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Hitoku Draft no GitHub](https://github.com/Saladino93/hitokudraft) — README, LICENSE, ACKNOWLEDGMENTS, KNOWN_ISSUES e documentação, lidos em 25 de dezembro de 2026.',
            '[Registro de alterações](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) — versão 1.8.0 de 1º de novembro de 2026 e notas de privacidade da versão 1.6.7.',
            '[Especificação dos modelos na nuvem](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) — como funcionam os modelos na nuvem opcionais.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leitura relacionada',
          items: [
            '[VoiceInk](/pt/power-local-llm/voiceink-review) — ditado no Mac com modelos de voz locais, código GPL-3.0.',
            '[Superwhisper](/pt/power-local-llm/superwhisper-review) — app de ditado para Mac, Windows, Linux e celulares.',
            '[Handy](/pt/power-local-llm/handy-review) — app de ditado gratuito para Windows, macOS e Linux.',
            '[MacWhisper](/pt/power-local-llm/macwhisper-review) — transcrição no Mac e no iPhone com Whisper e Parakeet locais.',
            '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
      title: 'يعمل Hitoku Draft على Apple Silicon فقط: ابنِ شيفرة GPL-3.0 بنفسك أو نزّل التطبيق',
      seoTitle: 'قبل تثبيت Hitoku Draft: يتطلب Mac بمعالج Apple Silicon',
      intro: '[Hitoku Draft](https://hitoku.me/draft/) مساعد صوتي في شريط القوائم لأجهزة Mac بمعالج Apple Silicon، يشغّل بحسب README التعرّف على الكلام والذكاء الاصطناعي المحلي على الجهاز، مع نماذج سحابية اختيارية تضيفها بمفتاحك الخاص. تاريخ الإصدار 1.8.0 هو 1 نوفمبر 2026. تعتمد هذه المراجعة على مستودع GitHub (README وسجل التغييرات والترخيص والوثائق) الذي قُرئ في 25 ديسمبر 2026؛ لم يُقرأ موقع المطوّر، ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
      metaDescription: 'يتطلب Hitoku Draft جهاز Mac بمعالج Apple Silicon. شيفرة GPL-3.0 للبناء الذاتي أو تنزيل المطوّر، والنماذج السحابية اختيارية. القيود والبدائل.',
      twitterDescription: 'يتطلب Hitoku Draft جهاز Mac بمعالج Apple Silicon. شيفرة GPL-3.0 للبناء الذاتي أو تنزيل المطوّر، والنماذج السحابية اختيارية. القيود والبدائل.',
      audience: 'مستخدمو Mac الذين يريدون معرفة ما يعمل عليه Hitoku Draft، وكيف يعمل الذكاء الاصطناعي المحلي والنماذج السحابية الاختيارية، وما تقوله المصادر عن الترخيص والسعر والخصوصية، وأي الادعاءات لم يتأكد.',
      readTime: '6 دقائق للقراءة',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة Hitoku Draft',
      targetKeywords: [
        'مراجعة hitoku draft',
        'hitoku draft',
        'hitoku draft mac',
        'hitoku draft مفتوح المصدر',
        'hitoku draft مقابل voiceink',
        'إملاء بالذكاء الاصطناعي المحلي على mac',
        'تحرير صوتي شريط القوائم apple silicon',
      ],
      current_models_mentioned: [
        'Qwen3.5',
        'Gemma 4',
        'Parakeet',
        'Qwen3-ASR',
        'WhisperKit',
      ],
      current_hardware_mentioned: [
        'Apple Silicon Mac (M1 or later)',
        'macOS 14.0 or later',
      ],
      leadAnswerBlock: '**Hitoku Draft (الإصدار 1.8.0) تطبيق لشريط قوائم macOS بترخيص GPL-3.0 يُملي النص ويحرّره ويصيغه بالصوت، باستخدام نماذج ذكاء اصطناعي محلي افتراضيًا.** **يعمل فقط على أجهزة Mac بمعالج Apple Silicon مع macOS 14 أو أحدث، والنماذج السحابية إضافة اختيارية بمفتاح API الخاص بك.**',
      quickAnswerTop: {
        ar: {
          question: 'ماذا أحتاج لتشغيل Hitoku Draft؟',
          answer: 'بحسب README: جهاز Mac بمعالج Apple Silicon (M1 أو أحدث) مع macOS 14.0 أو أحدث، وأذونات الميكروفون وإمكانية الوصول. تُنزَّل النماذج من Hugging Face عند أول استخدام، ولا يتضمن التطبيق أيًّا منها.',
          bullets: [
            'الحصول عليه: صفحة التنزيل لدى المطوّر، أو البناء من الشيفرة المصدرية باستخدام Xcode 16 وxcodegen.',
            'النماذج المحلية: Qwen3.5 عبر MLX وGemma 4 عبر LiteRT؛ ونماذج الكلام Parakeet وQwen3-ASR وWhisperKit.',
            'سحابة اختيارية: OpenAI أو OpenRouter أو Anthropic أو خادم متوافق مع OpenAI، بمفتاحك الخاص.',
            'التكلفة: الشيفرة بترخيص GPL-3.0؛ ومسودة نص متجر في المستودع تصف التنزيل بأنه شراء لمرة واحدة.',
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
          label: 'قبل تثبيت Hitoku Draft',
          anchor: 'before-you-install',
        },
        {
          label: 'ما هو Hitoku Draft؟',
          anchor: 'what-is-hitoku-draft',
        },
        {
          label: 'طريقة الحصول عليه',
          anchor: 'get-it',
        },
        {
          label: 'الميزات الرئيسية',
          anchor: 'key-features',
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
          label: 'الحكم',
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
              text: 'Hitoku Draft تطبيق لشريط القوائم في Mac: تضغط مفتاحًا وتتكلم، فيكتب أو يعيد الصياغة أو يجيب داخل التطبيق الذي تستخدمه.',
            },
            {
              type: 'plain-terms',
              text: 'يحوّل نموذج كلام على جهازك صوتك إلى نص، ثم يصيغ نموذج ذكاء اصطناعي محلي نصًا جديدًا عند المؤشر أو يعيد كتابة النص المحدد أو ينفّذ إجراءً مثل حدث في التقويم.',
            },
          ],
          items: [
            'الصيانة: يؤرّخ سجل التغييرات الإصدار 1.8.0 بتاريخ 1 نوفمبر 2026، وآخر إيداع في المستودع من اليوم نفسه، لذا لا ينطبق تحذير المشروع المتوقف.',
            'الترخيص: ملف LICENSE بترخيص GPL-3.0، ويقول README إن بإمكانك تجميع التطبيق بنفسك.',
            'المنصة: Apple Silicon (M1 أو أحدث) مع macOS 14.0 أو أحدث؛ ولا يذكر README إصدارًا لـ Windows أو Linux أو Mac بمعالج Intel.',
            'المحلي أولًا: بحسب README يعمل التطبيق محليًا افتراضيًا، والنماذج السحابية اختيارية بمفتاحك الخاص.',
            'الأساس: README وسجل التغييرات والترخيص والوثائق على GitHub، قُرئت في 25 ديسمبر 2026، دون اختبار عملي.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'لم تثبّت PromptQuorum تطبيق Hitoku Draft ولم تشغّله ولم تقِسه. العبارات عن التشغيل المحلي والخصوصية والسرعة من المطوّر نفسه.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'قبل تثبيت Hitoku Draft',
          content: [
            '**يحتاج Hitoku Draft إلى جهاز Mac بمعالج Apple Silicon، وتوجد عدة قيود في ملفات المستودع لا في العنوان الرئيسي.**',
          ],
          items: [
            'العتاد: يذكر README نظام macOS 14.0 أو أحدث ومعالج Apple Silicon (M1 أو أحدث)؛ والبناء من الشيفرة يتطلب أيضًا Xcode 16.0 أو أحدث.',
            'الذاكرة: يحذّر README من أن Gemma 4 عبر LiteRT من Google قد يستهلك ذاكرة GPU أكبر بكثير من ملف النموذج، حتى 10 أضعاف بحسب ملاحظة المطوّر، وينصح بـ Gemma 4 E2B على أجهزة Mac بذاكرة 16 GB أو أقل. ويقول ملف المشكلات المعروفة إن إعادة اختبار في 22 أكتوبر 2026 لم تُعِد إنتاج ذلك مع E2B.',
            'الحاجة إلى نموذج ذكاء اصطناعي: منذ 1.8.0 يتطلب التحرير الصوتي والأوامر الصوتية نموذج ذكاء اصطناعي؛ وبدونه يعمل الإملاء فقط، بحسب سجل التغييرات.',
            'الترخيص والسعر: ملف LICENSE بترخيص GPL-3.0، لكن ملف الشكر يصف التطبيق بأنه تطبيق تجاري ويدرج حزمة واحدة هي HitokuInference بوصفها مملوكة (Proprietary). وتصف مسودة نص متجر في المستودع شراءً لمرة واحدة مع تحديثات مجانية؛ ولم يُقرأ السعر ولا شروط الشراء.',
            'استخدام الشبكة: بحسب سجل التغييرات، تذكر المساعدة داخل التطبيق البحث في الويب وفتح الروابط الاختياريين، وفحوصات الترخيص، وفحوصات التحديث، وتنزيل النماذج، وتقول إن الصوت والنصوص المفرغة تُعالَج على الجهاز. أما النموذج السحابي فيتلقى طلبك من التطبيق ويعالجه المزوّد الذي تختاره.',
            'البدائل: [VoiceInk](/ar/power-local-llm/voiceink-review) أو [Superwhisper](/ar/power-local-llm/superwhisper-review) أو [Handy](/ar/power-local-llm/handy-review) للإملاء على Mac.',
          ],
          note: 'قُرئ في 25 ديسمبر 2026 من مستودع GitHub. لم يُقرأ hitoku.me لأن ملف robots.txt الخاص به يستثني زواحف الذكاء الاصطناعي.',
        },
        overview: {
          id: 'what-is-hitoku-draft',
          title: 'ما هو Hitoku Draft؟',
          content: [
            '**Hitoku Draft تطبيق أصلي لشريط قوائم macOS يحوّل التعليمات المنطوقة إلى نص داخل التطبيق الذي تستخدمه.** بحسب README تضغط اختصارًا مطوّلًا لإملاء النص أو صياغة نص جديد عند المؤشر أو إعادة كتابة النص المحدد («اجعل هذا أكثر رسمية») أو تصحيح القواعد أو تشغيل إجراءات مثل المؤقتات وأحداث التقويم والملاحظات.',
            'يقرأ التطبيق سياقًا من التطبيق النشط والنص المحدد ومحتوى المستند، ويمكنه البحث في الويب وجلب الروابط عند تفعيل ذلك، ويقرأ الإجابات بصوت عالٍ بأصوات Kokoro أو PocketTTS. الشيفرة منشورة في [Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft)؛ ولا يذكر README شركة ولا عنوانًا.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'طريقة الحصول عليه',
          content: [
            '**بحسب README يُعرض Hitoku Draft للتنزيل على موقع المطوّر لأجهزة Mac بمعالج Apple Silicon، أو يمكنك بناءه من الشيفرة المصدرية GPL-3.0.**',
          ],
          columns: [
            'الخيار',
            'التفاصيل',
          ],
          rows: [
            {
              'الخيار': 'الموقع',
              'التفاصيل': '[hitoku.me/draft](https://hitoku.me/draft/) — صفحة التنزيل لدى المطوّر، المرتبطة من README',
            },
            {
              'الخيار': 'macOS 14 أو أحدث، Apple Silicon',
              'التفاصيل': 'التنزيل من صفحة المطوّر؛ وقائمة التحقق للإصدار في المستودع ترفع ملف DMG إلى منتج على Gumroad',
            },
            {
              'الخيار': 'البناء من الشيفرة المصدرية',
              'التفاصيل': 'Xcode 16 أو أحدث، ثم `brew install xcodegen` و`xcodegen generate` و`xcodebuild -scheme HitokuDraft -configuration Release build`، بحسب [README](https://github.com/Saladino93/hitokudraft)',
            },
            {
              'الخيار': 'الشيفرة المصدرية',
              'التفاصيل': '[github.com/Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) — GPL-3.0',
            },
            {
              'الخيار': 'السعر',
              'التفاصيل': 'الشيفرة: بناؤها مجاني. التنزيل: وُصف بأنه شراء لمرة واحدة في مسودة بالمستودع؛ لم يُقرأ السعر',
            },
          ],
          note: 'الإصدار المراجَع: 1.8.0، مؤرّخ في 1 نوفمبر 2026 في [سجل التغييرات](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md)، وهو أحدث تحديث أصلي وُجد في 25 ديسمبر 2026. يحتوي المستودع على وسوم ولا يحتوي على ملفات إصدار في GitHub. لم تُقرأ صفحة لسياسة الخصوصية.',
        },
        features: {
          id: 'key-features',
          title: 'الميزات الرئيسية',
          content: [
            'كل بند أدناه مأخوذ من README أو سجل التغييرات أو الوثائق في المستودع؛ ولم يُختبر أي منها.',
          ],
          items: [
            '**التحرير الصوتي والصياغة.** حدّد نصًا واضغط اختصارًا وانطق تعليمة، أو تحدّث في حقل فارغ لصياغة نص جديد عند المؤشر.',
            '**الإملاء.** تعرّف على الكلام في الوقت الفعلي مع تحسين اختياري بالذكاء الاصطناعي لكلمات الحشو وعلامات الترقيم. نماذج الكلام هي Parakeet وQwen3-ASR وWhisperKit؛ ويحصي سجل التغييرات 25 لغة مدعومة لنموذج Parakeet Ultra، وهو الافتراضي في التثبيتات الجديدة منذ 1.8.0.',
            '**نماذج الذكاء الاصطناعي المحلي.** Qwen3.5 بأحجام 0.8B و4B و9B عبر MLX وGemma 4 عبر LiteRT، بحسب جدول النماذج في README؛ ويمكن لـ Gemma 4 معالجة الصوت والصور.',
            '**نماذج سحابية اختيارية.** منذ 1.8.0 يمكنك إضافة OpenAI أو OpenRouter أو Anthropic أو خادم متوافق مع OpenAI. بحسب [مواصفات](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) المطوّر تُحفظ المفاتيح في سلسلة مفاتيح macOS ويبقى التعرّف على الكلام والقراءة الصوتية محليين.',
            '**القراءة الصوتية والسجل.** يمكن قراءة النتائج بصوت عالٍ، وتحفظ علامة تبويب History التفاعلات على الجهاز، ويمكن إيقاف الحفظ.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            '**مستخدمو Mac بمعالج Apple Silicon** الذين يريدون إملاءً وتحرير نص بالصوت بنماذج تعمل على الجهاز كما يصف المطوّر.',
            '**من يحب قراءة الشيفرة المصدرية** ويستطيع بناءها باستخدام Xcode، لأن الشيفرة بترخيص GPL-3.0.',
            '**من يريد خيارًا سحابيًا لاحقًا:** OpenAI أو OpenRouter أو Anthropic أو خوادم متوافقة بمفتاحه الخاص.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم نتمكن من التحقق منه',
          items: [
            '**السرعة والدقة.** لم تُجرِ PromptQuorum اختبارات للإملاء أو التحرير، فجودة التعرّف وزمن الاستجابة غير مُختبرين.',
            '**موقع المطوّر والسعر.** لم يُقرأ hitoku.me، فالسعر وشروط التجربة وتفاصيل التنزيل غير متحقَّق منها.',
            '**تفاصيل الترخيص.** ملف LICENSE بترخيص GPL-3.0 بينما يذكر أحد بنود الشكر أنه مملوك؛ ولم تحسم PromptQuorum ذلك.',
            '**عبارات الخصوصية.** ادعاءات المعالجة المحلية مأخوذة من سجل التغييرات ووثائق المستودع؛ ولم تُدقَّق الشيفرة ولا حركة الشبكة. لا تُذكر شركة ولا عنوان ولا دولة، لذلك لم يُضبط علم لمقر الشركة.',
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
              'التطبيق': '[VoiceInk](/ar/power-local-llm/voiceink-review)',
              'المنصات': 'macOS',
              'السعر / الترخيص': 'مدفوع، لمرة واحدة / شيفرة GPL-3.0',
              'الفرق الأساسي': 'إملاء بنماذج Whisper وParakeet المحلية؛ والنسخ السحابي اختياري',
            },
            {
              'التطبيق': '[Superwhisper](/ar/power-local-llm/superwhisper-review)',
              'المنصات': 'macOS وWindows وLinux وiPhone وAndroid',
              'السعر / الترخيص': 'خطة مجانية وخطط مدفوعة / مملوك',
              'الفرق الأساسي': 'مغلق المصدر ويعمل على منصات أكثر؛ والنماذج السحابية اختيارية',
            },
            {
              'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
              'المنصات': 'Windows وmacOS وLinux',
              'السعر / الترخيص': 'مجاني / MIT',
              'الفرق الأساسي': 'تطبيق إملاء مجاني بنماذج كلام محلية يعمل أيضًا خارج Mac',
            },
          ],
          note: 'قارن عبر الصفحات الحالية لكل مشروع؛ لم نشغّل هذه الأدوات جنبًا إلى جنب.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل يعمل Hitoku Draft على أجهزة Mac بمعالج Intel أو على Windows؟',
              a: 'يذكر README نظام macOS 14.0 أو أحدث ومعالج Apple Silicon (M1 أو أحدث) متطلبات، ولا يذكر إصدارًا لأجهزة Mac بمعالج Intel أو Windows أو Linux.',
            },
            {
              q: 'هل يمكنني استخدام Hitoku Draft دون حساب سحابي؟',
              a: 'نعم، بحسب README وسجل التغييرات: النماذج المحلية هي الافتراضية، والنماذج السحابية اختيارية بمفتاحك الخاص. أما البحث في الويب وفحوصات الترخيص والتحديث وتنزيل النماذج فتستخدم الشبكة.',
            },
            {
              q: 'هل Hitoku Draft مجاني؟',
              a: 'الشيفرة بترخيص GPL-3.0 ويقول README إن بإمكانك تجميعها بنفسك. وتصف مسودة نص متجر في المستودع التنزيل بأنه شراء لمرة واحدة مع تحديثات مجانية؛ ولم تقرأ PromptQuorum السعر على موقع المطوّر.',
            },
            {
              q: 'ما أحدث إصدار من Hitoku Draft؟',
              a: 'يدرج سجل التغييرات الإصدار 1.8.0 بتاريخ 1 نوفمبر 2026، ويحمل إيداع في المستودع بوسم v1.8.0 التاريخ نفسه. جرى التحقق في 25 ديسمبر 2026.',
            },
            {
              q: 'ما نماذج الذكاء الاصطناعي التي يستخدمها Hitoku Draft؟',
              a: 'محليًا: Qwen3.5 عبر MLX وGemma 4 عبر LiteRT. وسحابيًا واختياريًا: OpenAI وOpenRouter وAnthropic وخوادم متوافقة مع OpenAI، بحسب سجل التغييرات.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الحكم',
          content: 'Hitoku Draft تطبيق لشريط قوائم macOS بترخيص GPL-3.0 لإملاء النص وتحريره وصياغته بالصوت، بنماذج ذكاء اصطناعي محلي افتراضيًا ونماذج سحابية اختيارية تضيفها بمفتاحك الخاص. آخر تحديث له في 1 نوفمبر 2026. يناسب مستخدمي Mac بمعالج Apple Silicon الذين يقبلون أنه لا يدعم غير ذلك، وأن التحرير الصوتي يحتاج إلى نموذج ذكاء اصطناعي، وأن Gemma 4 قد يستهلك ذاكرة كبيرة على أجهزة Mac الصغيرة، وأن المستودع لا يحسم السعر ولا ترخيص إحدى الحزم، وأن عبارات السرعة والدقة والخصوصية من المطوّر نفسه.',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[Hitoku Draft على GitHub](https://github.com/Saladino93/hitokudraft) — README وLICENSE وACKNOWLEDGMENTS وKNOWN_ISSUES والوثائق، قُرئت في 25 ديسمبر 2026.',
            '[سجل التغييرات](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) — الإصدار 1.8.0 بتاريخ 1 نوفمبر 2026 وملاحظات الخصوصية للإصدار 1.6.7.',
            '[مواصفات النماذج السحابية](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) — كيف تعمل النماذج السحابية الاختيارية.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[VoiceInk](/ar/power-local-llm/voiceink-review) — إملاء على Mac بنماذج كلام محلية، شيفرة GPL-3.0.',
            '[Superwhisper](/ar/power-local-llm/superwhisper-review) — تطبيق إملاء لأجهزة Mac وWindows وLinux والهواتف.',
            '[Handy](/ar/power-local-llm/handy-review) — تطبيق إملاء مجاني لأنظمة Windows وmacOS وLinux.',
            '[MacWhisper](/ar/power-local-llm/macwhisper-review) — تفريغ صوتي على Mac وiPhone بـ Whisper وParakeet محليًا.',
            '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
      title: 'Hitoku Draft 仅支持 Apple Silicon：自己编译 GPL-3.0 源码，或下载使用',
      seoTitle: 'Hitoku Draft 仅限 Apple Silicon',
      intro: '[Hitoku Draft](https://hitoku.me/draft/) 是面向 Apple Silicon Mac 的语音优先菜单栏助手，据 README 在 Mac 上运行语音识别和本地 AI 模型，也可用自己的密钥添加可选的云端模型。1.8.0 版的日期为 2026 年 11 月 1 日。本评测依据 2026 年 12 月 25 日读取的 GitHub 仓库（README、更新日志、许可证和文档）；未读取开发者网站，PromptQuorum 也没有安装或测试该应用。',
      metaDescription: 'Hitoku Draft 需要 Apple Silicon Mac。GPL-3.0 源码可自行编译，或下载开发者提供的版本；云端模型可选。含限制与替代方案。',
      twitterDescription: 'Hitoku Draft 需要 Apple Silicon Mac。GPL-3.0 源码可自行编译，或下载开发者提供的版本；云端模型可选。含限制与替代方案。',
      audience: '想了解 Hitoku Draft 运行环境、本地 AI 与可选云端模型如何工作、来源对许可证、价格和隐私的说法，以及哪些说法尚未证实的 Mac 用户。',
      readTime: '阅读约6分钟',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Hitoku Draft 评测',
      targetKeywords: [
        'hitoku draft 评测',
        'hitoku draft',
        'hitoku draft mac',
        'hitoku draft 开源',
        'hitoku draft vs voiceink',
        '本地 AI 语音输入 mac',
        '语音编辑 菜单栏 apple silicon',
      ],
      current_models_mentioned: [
        'Qwen3.5',
        'Gemma 4',
        'Parakeet',
        'Qwen3-ASR',
        'WhisperKit',
      ],
      current_hardware_mentioned: [
        'Apple Silicon Mac (M1 or later)',
        'macOS 14.0 or later',
      ],
      leadAnswerBlock: '**Hitoku Draft（1.8.0 版）是一款采用 GPL-3.0 的 macOS 菜单栏应用，可用语音听写、编辑和起草文字，默认使用本地 AI 模型。** **它只能在 macOS 14 或更高版本的 Apple Silicon Mac 上运行；云端模型是需要自备 API 密钥的可选附加项。**',
      quickAnswerTop: {
        zh: {
          question: '运行 Hitoku Draft 需要什么？',
          answer: '据 README，需要运行 macOS 14.0 或更高版本的 Apple Silicon（M1 或更新）Mac，并授予麦克风和辅助功能权限。模型在首次使用时从 Hugging Face 下载，应用本身不内置任何模型。',
          bullets: [
            '获取方式：开发者的下载页，或用 Xcode 16 和 xcodegen 从源码编译。',
            '本地模型：通过 MLX 运行的 Qwen3.5 和通过 LiteRT 运行的 Gemma 4；语音模型为 Parakeet、Qwen3-ASR 和 WhisperKit。',
            '可选云端：OpenAI、OpenRouter、Anthropic 或兼容 OpenAI 的服务器，使用你自己的密钥。',
            '费用：源码为 GPL-3.0；仓库中的商店文案草稿将下载版描述为一次性购买。',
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
          label: '安装 Hitoku Draft 之前',
          anchor: 'before-you-install',
        },
        {
          label: 'Hitoku Draft 是什么？',
          anchor: 'what-is-hitoku-draft',
        },
        {
          label: '获取方式',
          anchor: 'get-it',
        },
        {
          label: '主要功能',
          anchor: 'key-features',
        },
        {
          label: '适合谁',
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
              text: 'Hitoku Draft 是 Mac 菜单栏应用：按住快捷键说话，它就会在你正在使用的应用里输入、改写或回答。',
            },
            {
              type: 'plain-terms',
              text: 'Mac 上的语音模型先把你的声音转成文字，再由本地 AI 模型在光标处起草新文字、改写选中的文字，或执行日历事件之类的操作。',
            },
          ],
          items: [
            '维护状况：更新日志把 1.8.0 版标为 2026 年 11 月 1 日，仓库最新提交也在同一天，因此不适用停更警告。',
            '许可证：LICENSE 文件为 GPL-3.0，README 称你可以自行编译。',
            '平台：macOS 14.0 或更高版本的 Apple Silicon（M1 或更新）；README 未列出 Windows、Linux 或 Intel Mac 版本。',
            '本地优先：据 README，应用默认在本地运行，云端模型需自备密钥、可选启用。',
            '依据：2026 年 12 月 25 日读取的 GitHub 上的 README、更新日志、许可证和文档，未做实机测试。',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum 没有安装、运行或测量 Hitoku Draft。关于本地运行、隐私和速度的说法均来自开发者。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: '安装 Hitoku Draft 之前',
          content: [
            '**Hitoku Draft 需要 Apple Silicon Mac，一些限制写在仓库文件里，而不在主打介绍中。**',
          ],
          items: [
            '硬件：README 要求 macOS 14.0 或更高版本和 Apple Silicon（M1 或更新）；从源码编译还需要 Xcode 16.0 或更高版本。',
            '内存：README 警告，通过 Google LiteRT 运行的 Gemma 4 占用的 GPU 内存可能远超模型文件，开发者观察到最多达 10 倍，并建议 16 GB 或以下的 Mac 使用 Gemma 4 E2B。已知问题文件称，2026 年 10 月 22 日的复测在 E2B 上未能重现。',
            '需要 AI 模型：据更新日志，自 1.8.0 起，语音编辑和语音命令需要 AI 模型；没有模型时只能使用听写。',
            '许可证与价格：LICENSE 文件为 GPL-3.0，但致谢文件称该应用是商业应用，并把其中一个包 HitokuInference 列为专有（Proprietary）。仓库中的商店文案草稿描述为一次性购买并免费更新；价格和购买条款未读取。',
            '网络使用：据更新日志，应用内帮助列出了可选的网页搜索和打开链接、许可证检查、更新检查和模型下载，并称音频和转写内容在 Mac 上处理。云端模型会从应用收到你的请求，由你选择的服务商处理。',
            '替代方案：在 Mac 上听写可看 [VoiceInk](/zh/power-local-llm/voiceink-review)、[Superwhisper](/zh/power-local-llm/superwhisper-review) 或 [Handy](/zh/power-local-llm/handy-review)。',
          ],
          note: '2026 年 12 月 25 日读取自 GitHub 仓库。未读取 hitoku.me，因为其 robots.txt 禁止 AI 爬虫。',
        },
        overview: {
          id: 'what-is-hitoku-draft',
          title: 'Hitoku Draft 是什么？',
          content: [
            '**Hitoku Draft 是一款原生 macOS 菜单栏应用，把口述指令变成你正在使用的应用里的文字。** 据 README，按住快捷键即可听写、在光标处起草新文字、改写选中的文字（如“改得更正式”）、修正语法，或触发计时器、日历事件和笔记等操作。',
            '它会读取当前应用、选中文字和文档内容作为上下文，启用后可搜索网页和获取链接，并用 Kokoro 或 PocketTTS 语音朗读回答。代码发布在 [Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft)；README 未提及公司或地址。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**据 README，Hitoku Draft 在开发者网站上提供面向 Apple Silicon Mac 的下载，你也可以从 GPL-3.0 源码自行编译。**',
          ],
          columns: [
            '项目',
            '详情',
          ],
          rows: [
            {
              '项目': '官网',
              '详情': '[hitoku.me/draft](https://hitoku.me/draft/) — 开发者的下载页，README 中有链接',
            },
            {
              '项目': 'macOS 14 或更高版本，Apple Silicon',
              '详情': '从开发者页面下载；仓库的发布检查清单会把 DMG 上传到 Gumroad 产品',
            },
            {
              '项目': '从源码编译',
              '详情': 'Xcode 16 或更高版本，然后执行 `brew install xcodegen`、`xcodegen generate` 和 `xcodebuild -scheme HitokuDraft -configuration Release build`，见 [README](https://github.com/Saladino93/hitokudraft)',
            },
            {
              '项目': '源代码',
              '详情': '[github.com/Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) — GPL-3.0',
            },
            {
              '项目': '价格',
              '详情': '源码：可免费编译。下载版：仓库草稿称为一次性购买；价格未读取',
            },
          ],
          note: '所查版本：1.8.0，[更新日志](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md)标注日期为 2026 年 11 月 1 日，是 2026 年 12 月 25 日查到的最新上游更新。仓库有标签，但没有 GitHub 发布文件。未读取隐私政策页面。',
        },
        features: {
          id: 'key-features',
          title: '主要功能',
          content: [
            '以下各项均来自仓库中的 README、更新日志或文档，均未经测试。',
          ],
          items: [
            '**语音编辑与起草。** 选中文字，按下快捷键并说出指令；或对空白输入框说话，在光标处起草新文字。',
            '**听写。** 实时语音识别，可选用 AI 润色口头禅和标点。语音模型为 Parakeet、Qwen3-ASR 和 WhisperKit；更新日志称 Parakeet Ultra 模型支持 25 种语言，自 1.8.0 起为新安装的默认模型。',
            '**本地 AI 模型。** 据 README 的模型表，通过 MLX 运行 Qwen3.5 0.8B、4B 和 9B，通过 LiteRT 运行 Gemma 4；Gemma 4 可处理音频和图像。',
            '**可选云端模型。** 自 1.8.0 起可添加 OpenAI、OpenRouter、Anthropic 或兼容 OpenAI 的服务器。据开发者的[规格说明](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md)，密钥保存在 macOS 钥匙串中，语音识别和朗读仍在本地进行。',
            '**朗读与历史。** 结果可以朗读，History 标签页会把交互记录保存在 Mac 上，可以关闭保存。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '**Apple Silicon Mac 用户**，想要用开发者所说在 Mac 上运行的模型来听写和用语音编辑文字。',
            '**喜欢阅读源码的人**，可以用 Xcode 编译，因为代码采用 GPL-3.0。',
            '**以后想用云端选项的用户**：用自己的密钥连接 OpenAI、OpenRouter、Anthropic 或兼容服务器。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '我们未能核实的内容',
          items: [
            '**速度与准确度。** PromptQuorum 没有做听写或编辑测试，识别质量和响应时间均未验证。',
            '**开发者网站与价格。** 未读取 hitoku.me，价格、试用条款和下载细节均未核实。',
            '**许可证细节。** LICENSE 文件为 GPL-3.0，而致谢中有一项写明专有；PromptQuorum 未能厘清。',
            '**隐私说法。** 本地处理的说法来自仓库的更新日志和文档；未审计代码和网络流量。未提及公司、地址或国家，因此未设置总部旗帜。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '竞品与替代方案',
          columns: [
            '应用',
            '平台',
            '价格 / 许可证',
            '主要区别',
          ],
          rows: [
            {
              '应用': '[VoiceInk](/zh/power-local-llm/voiceink-review)',
              '平台': 'macOS',
              '价格 / 许可证': '付费，一次性 / GPL-3.0 源码',
              '主要区别': '用本地 Whisper 和 Parakeet 模型听写；云端转写可选',
            },
            {
              '应用': '[Superwhisper](/zh/power-local-llm/superwhisper-review)',
              '平台': 'macOS、Windows、Linux、iPhone、Android',
              '价格 / 许可证': '免费版和付费版 / 专有',
              '主要区别': '闭源，覆盖更多平台；云端模型可选',
            },
            {
              '应用': '[Handy](/zh/power-local-llm/handy-review)',
              '平台': 'Windows、macOS、Linux',
              '价格 / 许可证': '免费 / MIT',
              '主要区别': '使用本地语音模型的免费听写应用，也能在 Mac 之外运行',
            },
          ],
          note: '请以各项目当前页面为准；我们没有并排运行比较。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'Hitoku Draft 能在 Intel Mac 或 Windows 上运行吗？',
              a: 'README 把 macOS 14.0 或更高版本和 Apple Silicon（M1 或更新）列为要求，未提及 Intel Mac、Windows 或 Linux 版本。',
            },
            {
              q: '不用云端账号也能使用 Hitoku Draft 吗？',
              a: '可以，据 README 和更新日志：默认使用本地模型，云端模型需自备密钥、可选启用。网页搜索、许可证检查、更新检查和模型下载会使用网络。',
            },
            {
              q: 'Hitoku Draft 免费吗？',
              a: '源码为 GPL-3.0，README 称你可以自行编译。仓库中的商店文案草稿把下载版描述为一次性购买并免费更新；PromptQuorum 未读取开发者网站上的价格。',
            },
            {
              q: 'Hitoku Draft 的最新版本是什么？',
              a: '更新日志列出 1.8.0，日期为 2026 年 11 月 1 日，仓库中带 v1.8.0 标签的提交日期相同。2026 年 12 月 25 日核查。',
            },
            {
              q: 'Hitoku Draft 使用哪些 AI 模型？',
              a: '本地：通过 MLX 运行的 Qwen3.5 和通过 LiteRT 运行的 Gemma 4。可选云端：据更新日志，为 OpenAI、OpenRouter、Anthropic 和兼容 OpenAI 的服务器。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: 'Hitoku Draft 是一款采用 GPL-3.0 的 macOS 菜单栏应用，用语音听写、编辑和起草文字，默认使用本地 AI 模型，也可用自己的密钥添加可选云端模型。最近一次更新是 2026 年 11 月 1 日。它适合能接受以下情况的 Apple Silicon Mac 用户：不支持其他平台，语音编辑需要 AI 模型，Gemma 4 在小内存 Mac 上可能占用大量内存，仓库没有说明价格和某个包的许可证，且速度、准确度和隐私的说法都来自开发者。',
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[GitHub 上的 Hitoku Draft](https://github.com/Saladino93/hitokudraft) — README、LICENSE、ACKNOWLEDGMENTS、KNOWN_ISSUES 和文档，2026 年 12 月 25 日读取。',
            '[更新日志](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) — 2026 年 11 月 1 日的 1.8.0 版和 1.6.7 版的隐私说明。',
            '[云端模型规格说明](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) — 可选云端模型的工作方式。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[VoiceInk](/zh/power-local-llm/voiceink-review) — 使用本地语音模型的 Mac 听写应用，GPL-3.0 源码。',
            '[Superwhisper](/zh/power-local-llm/superwhisper-review) — 适用于 Mac、Windows、Linux 和手机的听写应用。',
            '[Handy](/zh/power-local-llm/handy-review) — 适用于 Windows、macOS 和 Linux 的免费听写应用。',
            '[MacWhisper](/zh/power-local-llm/macwhisper-review) — 用本地 Whisper 和 Parakeet 在 Mac 和 iPhone 上转写。',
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
      title: 'Hitoku Draft는 Apple Silicon 전용: GPL-3.0 소스를 직접 빌드하거나 다운로드',
      seoTitle: 'Hitoku Draft 설치 전: Apple Silicon 전용',
      intro: '[Hitoku Draft](https://hitoku.me/draft/)는 README에 따르면 음성 인식과 로컬 AI 모델을 Mac에서 실행하는 Apple Silicon용 메뉴 막대 음성 어시스턴트이며, 자신의 키로 클라우드 모델을 선택적으로 추가할 수 있습니다. 버전 1.8.0의 날짜는 2026년 11월 1일입니다. 이 리뷰는 2026년 12월 25일에 읽은 GitHub 저장소(README, 변경 이력, 라이선스, 문서)를 바탕으로 하며, 개발자 웹사이트는 읽지 않았고 PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.',
      metaDescription: 'Hitoku Draft는 Apple Silicon Mac이 필요합니다. GPL-3.0 소스를 직접 빌드하거나 개발자 다운로드를 이용하며 클라우드 모델은 선택입니다. 제한과 대안.',
      twitterDescription: 'Hitoku Draft는 Apple Silicon Mac이 필요합니다. GPL-3.0 소스를 직접 빌드하거나 개발자 다운로드를 이용하며 클라우드 모델은 선택입니다. 제한과 대안.',
      audience: 'Hitoku Draft가 실행되는 환경, 로컬 AI와 선택형 클라우드 모델의 작동 방식, 라이선스·가격·개인정보에 대한 출처의 설명, 확인되지 않은 주장을 알고 싶은 Mac 사용자.',
      readTime: '6분 읽기',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Hitoku Draft 리뷰',
      targetKeywords: [
        'hitoku draft 리뷰',
        'hitoku draft',
        'hitoku draft mac',
        'hitoku draft 오픈 소스',
        'hitoku draft voiceink 비교',
        '로컬 AI 음성 받아쓰기 mac',
        '음성 편집 메뉴 막대 apple silicon',
      ],
      current_models_mentioned: [
        'Qwen3.5',
        'Gemma 4',
        'Parakeet',
        'Qwen3-ASR',
        'WhisperKit',
      ],
      current_hardware_mentioned: [
        'Apple Silicon Mac (M1 or later)',
        'macOS 14.0 or later',
      ],
      leadAnswerBlock: '**Hitoku Draft(버전 1.8.0)는 음성으로 텍스트를 받아쓰고 편집하고 초안을 작성하는 GPL-3.0 macOS 메뉴 막대 앱이며, 기본적으로 로컬 AI 모델을 사용합니다.** **macOS 14 이상의 Apple Silicon Mac에서만 실행되며, 클라우드 모델은 자신의 API 키를 쓰는 선택 기능입니다.**',
      quickAnswerTop: {
        ko: {
          question: 'Hitoku Draft를 실행하려면 무엇이 필요합니까?',
          answer: 'README에 따르면 macOS 14.0 이상의 Apple Silicon(M1 이상) Mac과 마이크 및 손쉬운 사용 권한이 필요합니다. 모델은 처음 사용할 때 Hugging Face에서 내려받으며, 앱에 포함된 모델은 없습니다.',
          bullets: [
            '입수 방법: 개발자의 다운로드 페이지 또는 Xcode 16과 xcodegen으로 소스에서 빌드.',
            '로컬 모델: MLX를 통한 Qwen3.5와 LiteRT를 통한 Gemma 4. 음성 모델은 Parakeet, Qwen3-ASR, WhisperKit.',
            '선택형 클라우드: OpenAI, OpenRouter, Anthropic 또는 OpenAI 호환 서버(자신의 키 사용).',
            '비용: 소스는 GPL-3.0이며, 저장소의 상점 문구 초안은 다운로드 버전을 1회 구매로 설명합니다.',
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
          label: 'Hitoku Draft를 설치하기 전에',
          anchor: 'before-you-install',
        },
        {
          label: 'Hitoku Draft란?',
          anchor: 'what-is-hitoku-draft',
        },
        {
          label: '설치 방법',
          anchor: 'get-it',
        },
        {
          label: '주요 기능',
          anchor: 'key-features',
        },
        {
          label: '누구에게 적합한가',
          anchor: 'who-should-use',
        },
        {
          label: '확인하지 못한 사항',
          anchor: 'who-should-not-use',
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
              text: 'Hitoku Draft는 Mac 메뉴 막대 앱으로, 키를 누른 채 말하면 사용 중인 앱에 입력하거나 고쳐 쓰거나 답합니다.',
            },
            {
              type: 'plain-terms',
              text: 'Mac의 음성 모델이 목소리를 텍스트로 바꾸고, 이어서 로컬 AI 모델이 커서 위치에 새 글을 작성하거나 선택한 텍스트를 고쳐 쓰거나 캘린더 일정 같은 동작을 실행합니다.',
            },
          ],
          items: [
            '유지 관리: 변경 이력은 버전 1.8.0의 날짜를 2026년 11월 1일로 적고 있고 저장소의 최신 커밋도 같은 날이므로, 방치된 프로젝트 경고는 적용되지 않습니다.',
            '라이선스: LICENSE 파일은 GPL-3.0이며, README는 직접 컴파일할 수 있다고 밝힙니다.',
            '플랫폼: macOS 14.0 이상의 Apple Silicon(M1 이상). README에는 Windows, Linux, Intel Mac용 빌드가 나와 있지 않습니다.',
            '로컬 우선: README에 따르면 기본적으로 로컬에서 실행되며, 클라우드 모델은 자신의 키를 쓰는 선택 기능입니다.',
            '근거: 2026년 12월 25일에 읽은 GitHub의 README, 변경 이력, 라이선스, 문서. 직접 사용 테스트는 하지 않았습니다.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum은 Hitoku Draft를 설치, 실행, 측정하지 않았습니다. 로컬 동작, 개인정보, 속도에 대한 설명은 개발자의 주장입니다.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Hitoku Draft를 설치하기 전에',
          content: [
            '**Hitoku Draft에는 Apple Silicon Mac이 필요하며, 몇 가지 제한은 대표 소개가 아니라 저장소 파일에 적혀 있습니다.**',
          ],
          items: [
            '하드웨어: README는 macOS 14.0 이상과 Apple Silicon(M1 이상)을 요구하며, 소스에서 빌드하려면 Xcode 16.0 이상도 필요합니다.',
            '메모리: README는 Google LiteRT를 통한 Gemma 4가 모델 파일보다 훨씬 많은 GPU 메모리를 쓸 수 있고 개발자 관찰로는 최대 10배라고 경고하며, 16 GB 이하 Mac에서는 Gemma 4 E2B를 권합니다. 알려진 문제 파일은 2026년 10월 22일의 재테스트에서 E2B로는 재현되지 않았다고 적고 있습니다.',
            'AI 모델 필요: 변경 이력에 따르면 1.8.0부터 음성 편집과 음성 명령에는 AI 모델이 필요하며, 모델이 없으면 받아쓰기만 작동합니다.',
            '라이선스와 가격: LICENSE 파일은 GPL-3.0이지만 감사 문구 파일은 이 앱을 상용 애플리케이션이라 부르고 패키지 하나(HitokuInference)를 독점(Proprietary)으로 표기합니다. 저장소의 상점 문구 초안은 무료 업데이트가 포함된 1회 구매로 설명하며, 가격과 구매 조건은 읽지 않았습니다.',
            '네트워크 사용: 변경 이력에 따르면 앱 내 도움말은 선택형 웹 검색과 링크 열기, 라이선스 확인, 업데이트 확인, 모델 다운로드를 나열하고 음성과 전사는 Mac에서 처리된다고 설명합니다. 클라우드 모델은 앱에서 요청을 받고, 선택한 제공업체가 이를 처리합니다.',
            '대안: Mac에서 받아쓰기를 하려면 [VoiceInk](/ko/power-local-llm/voiceink-review), [Superwhisper](/ko/power-local-llm/superwhisper-review), [Handy](/ko/power-local-llm/handy-review).',
          ],
          note: '2026년 12월 25일에 GitHub 저장소에서 읽었습니다. hitoku.me는 robots.txt가 AI 크롤러를 제외하므로 읽지 않았습니다.',
        },
        overview: {
          id: 'what-is-hitoku-draft',
          title: 'Hitoku Draft란?',
          content: [
            '**Hitoku Draft는 말로 한 지시를 사용 중인 앱의 텍스트로 바꿔 주는 macOS 네이티브 메뉴 막대 앱입니다.** README에 따르면 단축키를 누른 채 받아쓰기, 커서 위치에 새 글 작성, 선택한 텍스트 고쳐 쓰기("더 격식 있게 바꿔 줘"), 문법 교정, 타이머·캘린더 일정·메모 같은 동작을 실행할 수 있습니다.',
            '활성 앱, 선택한 텍스트, 문서 내용에서 문맥을 읽고, 켜 두면 웹 검색과 링크 가져오기도 하며, Kokoro 또는 PocketTTS 음성으로 답을 읽어 줍니다. 코드는 [Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft)에 공개되어 있고, README에는 회사나 주소가 나와 있지 않습니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '설치 방법',
          content: [
            '**README에 따르면 Hitoku Draft는 개발자 웹사이트에서 Apple Silicon Mac용 다운로드로 제공되며, GPL-3.0 소스에서 직접 빌드할 수도 있습니다.**',
          ],
          columns: [
            '항목',
            '내용',
          ],
          rows: [
            {
              '항목': '웹사이트',
              '내용': '[hitoku.me/draft](https://hitoku.me/draft/) — README에서 링크한 개발자의 다운로드 페이지',
            },
            {
              '항목': 'macOS 14 이상, Apple Silicon',
              '내용': '개발자 페이지에서 다운로드. 저장소의 릴리스 체크리스트는 DMG를 Gumroad 제품에 업로드합니다',
            },
            {
              '항목': '소스에서 빌드',
              '내용': 'Xcode 16 이상을 준비한 뒤 `brew install xcodegen`, `xcodegen generate`, `xcodebuild -scheme HitokuDraft -configuration Release build` 실행([README](https://github.com/Saladino93/hitokudraft) 기준)',
            },
            {
              '항목': '소스 코드',
              '내용': '[github.com/Saladino93/hitokudraft](https://github.com/Saladino93/hitokudraft) — GPL-3.0',
            },
            {
              '항목': '가격',
              '내용': '소스: 무료로 빌드 가능. 다운로드 버전: 저장소 초안에서 1회 구매로 설명, 가격은 읽지 않음',
            },
          ],
          note: '검토한 버전: 1.8.0. [변경 이력](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md)에 2026년 11월 1일로 적혀 있으며, 2026년 12월 25일에 찾은 가장 최근의 업스트림 업데이트입니다. 저장소에는 태그가 있으나 GitHub 릴리스 파일은 없습니다. 개인정보 처리방침 페이지는 읽지 않았습니다.',
        },
        features: {
          id: 'key-features',
          title: '주요 기능',
          content: [
            '아래 항목은 모두 저장소의 README, 변경 이력, 문서에서 가져왔으며 테스트하지 않았습니다.',
          ],
          items: [
            '**음성 편집과 초안 작성.** 텍스트를 선택하고 단축키를 눌러 지시를 말하거나, 빈 입력란에 말해 커서 위치에 새 글을 작성합니다.',
            '**받아쓰기.** 실시간 음성 인식에 군말과 문장 부호를 AI로 다듬는 선택 기능이 있습니다. 음성 모델은 Parakeet, Qwen3-ASR, WhisperKit이며, 변경 이력은 1.8.0부터 새 설치의 기본값인 Parakeet Ultra 모델이 25개 언어를 지원한다고 적고 있습니다.',
            '**로컬 AI 모델.** README의 모델 표에 따르면 MLX를 통한 Qwen3.5(0.8B, 4B, 9B)와 LiteRT를 통한 Gemma 4이며, Gemma 4는 오디오와 이미지도 처리할 수 있습니다.',
            '**선택형 클라우드 모델.** 1.8.0부터 OpenAI, OpenRouter, Anthropic, OpenAI 호환 서버를 추가할 수 있습니다. 개발자의 [사양서](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md)에 따르면 키는 macOS 키체인에 저장되며 음성 인식과 읽어 주기는 로컬에 남습니다.',
            '**읽어 주기와 기록.** 결과를 음성으로 읽어 줄 수 있고, History 탭이 상호작용을 Mac에 저장하며 저장은 끌 수 있습니다.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '누구에게 적합한가',
          items: [
            '**Apple Silicon Mac 사용자** 중 개발자 설명대로 Mac에서 실행되는 모델로 받아쓰기와 음성 텍스트 편집을 원하는 분.',
            '**소스를 읽어 보고 싶은 분** 중 Xcode로 빌드할 수 있는 분(코드가 GPL-3.0이기 때문).',
            '**나중에 클라우드 옵션을 원하는 분:** 자신의 키로 OpenAI, OpenRouter, Anthropic 또는 호환 서버를 쓸 수 있습니다.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '확인하지 못한 사항',
          items: [
            '**속도와 정확도.** PromptQuorum은 받아쓰기나 편집 테스트를 하지 않았으므로 인식 품질과 응답 시간은 확인되지 않았습니다.',
            '**개발자 웹사이트와 가격.** hitoku.me를 읽지 않았으므로 가격, 체험 조건, 다운로드 세부 사항은 확인되지 않았습니다.',
            '**라이선스 세부 사항.** LICENSE 파일은 GPL-3.0이지만 감사 문구의 한 항목은 독점이라고 적고 있으며, PromptQuorum은 이를 해소하지 못했습니다.',
            '**개인정보 관련 설명.** 로컬 처리 주장은 저장소의 변경 이력과 문서에서 가져왔으며 코드와 네트워크 트래픽은 감사하지 않았습니다. 회사, 주소, 국가가 명시되어 있지 않아 본사 국기는 설정하지 않았습니다.',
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
              '앱': '[VoiceInk](/ko/power-local-llm/voiceink-review)',
              '플랫폼': 'macOS',
              '가격 / 라이선스': '유료, 1회 결제 / GPL-3.0 소스',
              '주요 차이': '로컬 Whisper와 Parakeet 모델로 받아쓰기, 클라우드 전사는 선택',
            },
            {
              '앱': '[Superwhisper](/ko/power-local-llm/superwhisper-review)',
              '플랫폼': 'macOS, Windows, Linux, iPhone, Android',
              '가격 / 라이선스': '무료 요금제와 유료 요금제 / 독점',
              '주요 차이': '클로즈드 소스이며 더 많은 플랫폼 지원, 클라우드 모델은 선택',
            },
            {
              '앱': '[Handy](/ko/power-local-llm/handy-review)',
              '플랫폼': 'Windows, macOS, Linux',
              '가격 / 라이선스': '무료 / MIT',
              '주요 차이': '로컬 음성 모델을 쓰는 무료 받아쓰기 앱으로 Mac 외에서도 실행',
            },
          ],
          note: '각 프로젝트의 최신 페이지를 확인하십시오. 나란히 실행해 비교하지는 않았습니다.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'Hitoku Draft는 Intel Mac이나 Windows에서 실행됩니까?',
              a: 'README는 macOS 14.0 이상과 Apple Silicon(M1 이상)을 요구 사항으로 적고 있으며 Intel Mac, Windows, Linux용 빌드는 언급하지 않습니다.',
            },
            {
              q: '클라우드 계정 없이 Hitoku Draft를 쓸 수 있습니까?',
              a: '예, README와 변경 이력에 따르면 기본은 로컬 모델이고 클라우드 모델은 자신의 키를 쓰는 선택 기능입니다. 웹 검색, 라이선스 확인, 업데이트 확인, 모델 다운로드는 네트워크를 사용합니다.',
            },
            {
              q: 'Hitoku Draft는 무료입니까?',
              a: '소스는 GPL-3.0이고 README는 직접 컴파일할 수 있다고 밝힙니다. 저장소의 상점 문구 초안은 다운로드 버전을 무료 업데이트가 포함된 1회 구매로 설명하며, 개발자 사이트의 가격은 PromptQuorum이 읽지 않았습니다.',
            },
            {
              q: 'Hitoku Draft의 최신 버전은 무엇입니까?',
              a: '변경 이력에는 2026년 11월 1일자 1.8.0이 있고, v1.8.0 태그가 붙은 저장소 커밋도 같은 날짜입니다. 2026년 12월 25일에 확인했습니다.',
            },
            {
              q: 'Hitoku Draft는 어떤 AI 모델을 사용합니까?',
              a: '로컬: MLX를 통한 Qwen3.5와 LiteRT를 통한 Gemma 4. 선택형 클라우드: 변경 이력에 따르면 OpenAI, OpenRouter, Anthropic, OpenAI 호환 서버입니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content: 'Hitoku Draft는 음성으로 텍스트를 받아쓰고 편집하고 초안을 작성하는 GPL-3.0 macOS 메뉴 막대 앱으로, 기본은 로컬 AI 모델이며 자신의 키로 추가하는 선택형 클라우드 모델도 지원합니다. 마지막 업데이트는 2026년 11월 1일입니다. 다른 환경은 지원하지 않는다는 점, 음성 편집에 AI 모델이 필요하다는 점, 작은 Mac에서는 Gemma 4가 메모리를 많이 쓸 수 있다는 점, 저장소가 가격과 패키지 하나의 라이선스를 명확히 하지 않는다는 점, 속도·정확도·개인정보 설명이 개발자의 주장이라는 점을 받아들일 수 있는 Apple Silicon Mac 사용자에게 맞습니다.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[GitHub의 Hitoku Draft](https://github.com/Saladino93/hitokudraft) — README, LICENSE, ACKNOWLEDGMENTS, KNOWN_ISSUES, 문서(2026년 12월 25일 확인).',
            '[변경 이력](https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md) — 2026년 11월 1일자 버전 1.8.0과 버전 1.6.7의 개인정보 관련 설명.',
            '[클라우드 모델 사양서](https://github.com/Saladino93/hitokudraft/blob/main/docs/CLOUD_LLM_SPEC.md) — 선택형 클라우드 모델의 작동 방식.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[VoiceInk](/ko/power-local-llm/voiceink-review) — 로컬 음성 모델을 쓰는 Mac 받아쓰기, GPL-3.0 소스.',
            '[Superwhisper](/ko/power-local-llm/superwhisper-review) — Mac, Windows, Linux, 휴대폰용 받아쓰기 앱.',
            '[Handy](/ko/power-local-llm/handy-review) — Windows, macOS, Linux용 무료 받아쓰기 앱.',
            '[MacWhisper](/ko/power-local-llm/macwhisper-review) — 로컬 Whisper와 Parakeet으로 Mac과 iPhone에서 전사.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
          ],
        },
      },
    },
}
