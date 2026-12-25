// Rikai 3.3B Alpha Review — small Japanese<->English translation model (open weights, MIT)
// Slug: rikai-translate-review. Companions: argos-translate-review, libretranslate-review, on-device-ai-translator-review.
// Sources (all read 2026-12-25, no hands-on testing): Hugging Face cards for rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha and its -GGUF repo,
// Hugging Face API (dates, downloads), rikaillm.com (home, technology, privacy, terms). Maker wrote to the owner; no founder badge until he approves the text.
// The maker's email claims about 'Index-Translate 2B' and 'translate-bench' were not found on any page and are not used.
// No hero image (owner rule).

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha',
    nugget: {
      angle: 'Scores come from MLX, not the GGUF',
      fact: 'Every published score was measured with the MLX 8-bit build and a prefix mask; the GGUF files that Ollama and llama.cpp use run causally and, on a 50-item sample, scored chrF 50.7 (Q4_K_M) against 50.8 for MLX 8-bit.',
      sourceUrl: 'https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha',
      readDate: '2026-12-25',
    },
    title: 'Rikai 3.3B Review: Scores Come From MLX, Not the GGUF',
    seoTitle: 'Rikai 3.3B Review: Scores Come From MLX, Not GGUF',
    intro: 'Rikai 3.3B Alpha is a Japanese-English translation model with MIT-licensed weights, published on [Hugging Face](https://huggingface.co/rikai-translate) by a single maker. It translates in both directions offline, and the Q4_K_M file is 2.07 GB. This review is based on the maker\'s model cards and website, read on 25 December 2026. PromptQuorum did not run the model, so every score below is the maker\'s own.',
    metaDescription: 'Rikai 3.3B Alpha translates Japanese and English offline (MIT, 2.07 GB). Its 73.4 score is the maker\'s own, measured on MLX, not the GGUF in Ollama.',
    twitterDescription: 'Rikai 3.3B Alpha review: a 2.07 GB offline Japanese-English translation model. The maker\'s scores come from the MLX build, not the GGUF.',
    audience: 'People who translate between Japanese and English and want to know what the small Rikai model offers, what its scores measure and how to run it.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Rikai 3.3B review',
    targetKeywords: [
      'rikai 3.3b',
      'rikai translate model',
      'rikai japanese english translation',
      'rikai ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rikai 3.3B Alpha is a small, MIT-licensed model that translates only between Japanese and English and runs offline.** **Its headline score of 73.4 was measured with the MLX build, so treat it as an upper marker for the GGUF file you would run in Ollama.**',
    quickAnswerTop: {
      en: {
        question: 'Is Rikai 3.3B better than larger translation models?',
        answer: 'On the maker\'s own 500-item test it ties CAT-Translate-7B at 73.4 and scores above TranslateGemma 4B at 63.7, according to the model card. The judge was an AI model, and the maker says the model was also trained with an AI judge, so read the scores as a first signal, not an independent ranking.',
        bullets: [
          'Japanese and English only, in both directions.',
          'Runs through Ollama, llama.cpp or MLX.',
          'Labelled alpha; one-person project.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'Before You Install', anchor: 'before-you-install' },
      { label: 'What Is Rikai 3.3B?', anchor: 'what-is-rikai' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'What the Scores Say', anchor: 'scores' },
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
            text: 'Rikai 3.3B Alpha is a 3.3-billion-parameter model that translates Japanese to English and English to Japanese on your own computer.',
          },
          {
            type: 'plain-terms',
            text: 'You download one file of about 2 GB, start it with a single Ollama command and translate text without an internet connection.',
          },
        ],
        items: [
          'Version: 3.3B alpha, last updated on 25 December 2026, so no stale-project warning applies.',
          'Licence and price: MIT licence, free to download.',
          'Maker: rikai LLC, a Pennsylvania company according to the terms on its website.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review from 25 December 2026. PromptQuorum ran nothing, so translation quality and speed on your computer are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**The scores are not from your file.** The model card says every score was measured with MLX 8-bit and a prefix mask. The GGUF files run causally; on a 50-item sample they scored about level (chrF 50.7 for Q4_K_M, 50.8 for MLX 8-bit).',
          '**Missing characters.** In the GGUF build, rare kanji and some emoji that are missing from the vocabulary become `<unk>` instead of being passed through.',
          '**Alpha status.** The name says alpha and the project is one maker\'s work; the GGUF repository was created on 25 December 2026.',
          '**When an alternative fits:** choose [LibreTranslate](/power-local-llm/libretranslate-review) if you need many languages or an API server for a team.',
          '**What this page adds:** the gap between the benchmark build and the download, in one place.',
        ],
      },
      overview: {
        id: 'what-is-rikai',
        title: 'What Is Rikai 3.3B?',
        content: [
          '**Rikai 3.3B Alpha is a translation-only model, not a chat model.** According to the model card it is fine-tuned from CyberAgent\'s CAT-Translate-3.3b, which is built on SB Intuitions\' Sarashina2.2-3b, and it covers Japanese and English in both directions.',
          'The maker also publishes 1.4B and 0.8B versions and a separate iPhone study app; neither is covered here.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**There is no installer; you run the model with a terminal command.** The 2.07 GB Q4_K_M file is the one for tight memory, and the 3.57 GB Q8_0 file is the larger option.',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Ollama',
            'How to get it': '`ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`',
          },
          {
            Option: 'Model files',
            'How to get it': '[Hugging Face GGUF repository](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)',
          },
          {
            Option: 'MLX and full weights',
            'How to get it': '[Main model card](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)',
          },
          {
            Option: 'Website',
            'How to get it': '[rikaillm.com](https://rikaillm.com/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[rikaillm.com/privacy](https://rikaillm.com/privacy/)',
          },
        ],
        note: 'The Ollama command comes from the maker; the GGUF card shows a Python example instead. The cards state no memory requirement.',
      },
      scores: {
        id: 'scores',
        itemHeadings: true,
        title: 'What the Scores Say',
        content: [
          '**On a 500-item held-out test, the maker\'s AI judge gives Rikai 3.3B Alpha 73.4 out of 100.** The card names the judge as Claude Sonnet 5.5, with each item scored twice in shuffled batches.',
        ],
        columns: [
          'Model',
          'Judge score',
          'Critical errors',
        ],
        rows: [
          { Model: 'Rikai 3.3B Alpha', 'Judge score': '73.4', 'Critical errors': '2.0%' },
          { Model: 'CAT-Translate-7B', 'Judge score': '73.4', 'Critical errors': '1.4%' },
          { Model: 'CAT-Translate-3.3B', 'Judge score': '71.6', 'Critical errors': '2.0%' },
          { Model: 'Rikai 1.4B', 'Judge score': '66.9', 'Critical errors': '3.8%' },
          { Model: 'TranslateGemma 4B', 'Judge score': '63.7', 'Critical errors': '5.8%' },
        ],
        note: 'Self-reported by the maker, 25 December 2026, not reproduced by PromptQuorum. The card also says the model was trained with an AI judge.',
        items: [
          '**Speed.** The card lists 61 tokens per second for Rikai 3.3B Alpha and 28 for CAT-Translate-7B on an M4 Pro with MLX 8-bit.',
          '**Human references.** On a 1,550-item test the maker reports the best COMET-22 of the compared models (0.8671), while CAT-Translate-7B leads on BLEU.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who translate Japanese and English** and want a small download that works offline.',
          '**Developers who want an MIT-licensed model** they can call from Ollama or llama.cpp.',
          '**Not for other languages,** where the model offers nothing.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**The scores.** None were reproduced, and the comparison with other models rests on the maker\'s test set.',
          '**Memory use.** The cards give file sizes but no run-time memory figure.',
          '**Base-model terms.** Hugging Face also lists CAT-Translate-3.3b and Sarashina2.2-3b as MIT; we did not read their full licence texts.',
          '**Other claims.** The maker mentioned a comparison with a model called Index-Translate 2B; we did not find it on the pages we read.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[LibreTranslate](/power-local-llm/libretranslate-review)',
            Platforms: 'Mac, Windows, Linux, web',
            License: 'AGPL-3.0',
            'Key difference': 'Self-hosted API with many languages',
          },
          {
            App: '[Argos Translate](/power-local-llm/argos-translate-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            'Key difference': 'Python library with many language pairs',
          },
          {
            App: '[On-Device AI Translator](/power-local-llm/on-device-ai-translator-review)',
            Platforms: 'iPhone',
            License: 'Closed source',
            'Key difference': 'iPhone app that runs several translation models',
          },
        ],
        note: 'None of these was tested against Rikai 3.3B.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Rikai 3.3B need an internet connection?',
            a: 'Only to download the file. The model card describes it as fully offline once downloaded.',
          },
          {
            q: 'Which file should I pick, Q4_K_M or Q8_0?',
            a: 'The card calls the 4-bit builds the choice for tight memory; the maker measured his scores on 8-bit MLX, so Q8_0 sits closer to that setup.',
          },
          {
            q: 'Is it the same as the Rikai iPhone app?',
            a: 'No. The app is a separate product for studying Japanese; this review covers only the translation model.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Rikai 3.3B Alpha is a promising small model for Japanese and English only. Its scores are the maker\'s own and come from a different build than the GGUF, so test it on your own text before you rely on it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Main model card](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha) on Hugging Face, read 25 December 2026.',
          '[GGUF repository](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF): file sizes and dates, read 25 December 2026.',
          '[rikaillm.com](https://rikaillm.com/) with its [technology](https://rikaillm.com/technology.html), [privacy](https://rikaillm.com/privacy/) and [terms](https://rikaillm.com/terms/) pages.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LibreTranslate Review](/power-local-llm/libretranslate-review) — a self-hosted translation API.',
          '[Argos Translate Review](/power-local-llm/argos-translate-review) — an offline translation library.',
          '[On-Device AI Translator Review](/power-local-llm/on-device-ai-translator-review) — translation on the iPhone.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Rikai 3.3B Review: Scores Come From MLX, Not the GGUF',
      description: 'Rikai 3.3B Alpha translates Japanese and English offline (MIT, 2.07 GB). Its 73.4 score is the maker\'s own, measured on MLX, not the GGUF in Ollama.',
      url: 'https://www.promptquorum.com/power-local-llm/rikai-translate-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'People who translate between Japanese and English and want a small offline model',
      },
      about: [
        { '@type': 'Thing', name: 'Rikai 3.3B Alpha' },
        { '@type': 'Thing', name: 'Japanese-English machine translation' },
        { '@type': 'Thing', name: 'Ollama' },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/rikai-translate-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Rikai 3.3B Review', item: 'https://www.promptquorum.com/power-local-llm/rikai-translate-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'Rikai 3.3B im Test: Die Werte stammen von MLX, nicht vom GGUF',
    seoTitle: 'Rikai 3.3B im Test: Werte stammen von MLX, nicht GGUF',
    intro: 'Rikai 3.3B Alpha ist ein Übersetzungsmodell für Japanisch und Englisch mit MIT-lizenzierten Gewichten, das ein einzelner Entwickler auf [Hugging Face](https://huggingface.co/rikai-translate) veröffentlicht. Es übersetzt offline in beide Richtungen, die Q4_K_M-Datei ist 2,07 GB groß. Dieser Test beruht auf den Modellkarten und der Website des Entwicklers, gelesen am 25. Dezember 2026. PromptQuorum hat das Modell nicht ausgeführt, daher stammt jeder Wert unten vom Entwickler selbst.',
    metaDescription: 'Rikai 3.3B Alpha übersetzt Japanisch und Englisch offline (MIT, 2,07 GB). Der Wert 73,4 stammt vom Entwickler und von MLX, nicht vom GGUF in Ollama.',
    twitterDescription: 'Rikai 3.3B Alpha im Test: ein 2,07 GB großes Offline-Modell für Japanisch und Englisch. Die Werte des Entwicklers stammen vom MLX-Build, nicht vom GGUF.',
    audience: 'Menschen, die zwischen Japanisch und Englisch übersetzen und wissen wollen, was das kleine Rikai-Modell bietet, was seine Werte messen und wie man es startet.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Rikai 3.3B Test',
    targetKeywords: [
      'rikai 3.3b',
      'rikai übersetzungsmodell',
      'rikai japanisch englisch übersetzung',
      'rikai ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rikai 3.3B Alpha ist ein kleines, MIT-lizenziertes Modell, das nur zwischen Japanisch und Englisch übersetzt und offline läuft.** **Der Spitzenwert von 73,4 wurde mit dem MLX-Build gemessen; sehen Sie ihn als Obergrenze für die GGUF-Datei, die Sie in Ollama starten.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Rikai 3.3B besser als größere Übersetzungsmodelle?',
        answer: 'Im eigenen Test des Entwicklers mit 500 Beispielen liegt es laut Modellkarte mit 73,4 gleichauf mit CAT-Translate-7B und über TranslateGemma 4B (63,7). Als Bewerter diente ein KI-Modell, und der Entwickler schreibt, das Modell sei auch mit einem KI-Bewerter trainiert worden; lesen Sie die Werte daher als erstes Signal, nicht als unabhängiges Ranking.',
        bullets: [
          'Nur Japanisch und Englisch, in beide Richtungen.',
          'Läuft über Ollama, llama.cpp oder MLX.',
          'Als Alpha gekennzeichnet; Ein-Personen-Projekt.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Rikai 3.3B?',
        anchor: 'what-is-rikai',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Was die Werte aussagen',
        anchor: 'scores',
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
        label: 'Konkurrenz und Alternativen',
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
            text: 'Rikai 3.3B Alpha ist ein Modell mit 3,3 Milliarden Parametern, das auf Ihrem eigenen Rechner von Japanisch nach Englisch und von Englisch nach Japanisch übersetzt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden eine Datei von etwa 2 GB herunter, starten sie mit einem einzigen Ollama-Befehl und übersetzen Text ohne Internetverbindung.',
          },
        ],
        items: [
          'Version: 3.3B Alpha, zuletzt aktualisiert am 25. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.',
          'Lizenz und Preis: MIT-Lizenz, kostenloser Download.',
          'Hersteller: rikai LLC, laut den Nutzungsbedingungen auf der Website ein Unternehmen aus Pennsylvania.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasierter Test vom 25. Dezember 2026. PromptQuorum hat nichts ausgeführt; Übersetzungsqualität und Tempo auf Ihrem Rechner sind daher nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Die Werte stammen nicht von Ihrer Datei.** Laut Modellkarte wurde jeder Wert mit MLX 8-Bit und einer Präfixmaske gemessen. Die GGUF-Dateien laufen kausal; in einer Stichprobe mit 50 Beispielen erreichten sie ungefähr dasselbe (chrF 50,7 für Q4_K_M, 50,8 für MLX 8-Bit).',
          '**Fehlende Zeichen.** Im GGUF-Build werden seltene Kanji und manche Emojis, die im Vokabular fehlen, zu `<unk>`, statt durchgereicht zu werden.',
          '**Alpha-Status.** Der Name sagt Alpha, und das Projekt ist das Werk eines Einzelnen; das GGUF-Repository wurde am 25. Dezember 2026 angelegt.',
          '**Wann eine Alternative passt:** Wählen Sie [LibreTranslate](/de/power-local-llm/libretranslate-review), wenn Sie viele Sprachen oder einen API-Server für ein Team brauchen.',
          '**Was diese Seite ergänzt:** die Lücke zwischen dem Benchmark-Build und dem Download an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-rikai',
        title: 'Was ist Rikai 3.3B?',
        content: [
          '**Rikai 3.3B Alpha ist ein reines Übersetzungsmodell, kein Chat-Modell.** Laut Modellkarte ist es eine Feinabstimmung von CAT-Translate-3.3b von CyberAgent, das auf Sarashina2.2-3b von SB Intuitions aufbaut, und deckt Japanisch und Englisch in beide Richtungen ab.',
          'Der Entwickler veröffentlicht außerdem Versionen mit 1.4B und 0.8B sowie eine separate iPhone-Lern-App; beides behandelt dieser Test nicht.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Es gibt kein Installationsprogramm; Sie starten das Modell mit einem Terminalbefehl.** Die 2,07 GB große Q4_K_M-Datei ist für wenig Arbeitsspeicher gedacht, die 3,57 GB große Q8_0-Datei die größere Option.',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Ollama',
            'So bekommen Sie es': '`ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`',
          },
          {
            Option: 'Modelldateien',
            'So bekommen Sie es': '[GGUF-Repository auf Hugging Face](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)',
          },
          {
            Option: 'MLX und volle Gewichte',
            'So bekommen Sie es': '[Hauptseite der Modellkarte](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[rikaillm.com](https://rikaillm.com/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie es': '[rikaillm.com/privacy](https://rikaillm.com/privacy/)',
          },
        ],
        note: 'Der Ollama-Befehl stammt vom Entwickler; die GGUF-Karte zeigt stattdessen ein Python-Beispiel. Die Karten nennen keinen Speicherbedarf.',
      },
      scores: {
        id: 'scores',
        itemHeadings: true,
        title: 'Was die Werte aussagen',
        content: [
          '**Bei einem Test mit 500 zurückgehaltenen Beispielen gibt der KI-Bewerter des Entwicklers Rikai 3.3B Alpha 73,4 von 100 Punkten.** Die Karte nennt als Bewerter Claude Sonnet 5.5; jedes Beispiel wird zweimal in gemischten Stapeln bewertet.',
        ],
        columns: [
          'Modell',
          'Bewertung',
          'Kritische Fehler',
        ],
        rows: [
          {
            Modell: 'Rikai 3.3B Alpha',
            Bewertung: '73,4',
            'Kritische Fehler': '2,0%',
          },
          {
            Modell: 'CAT-Translate-7B',
            Bewertung: '73,4',
            'Kritische Fehler': '1,4%',
          },
          {
            Modell: 'CAT-Translate-3.3B',
            Bewertung: '71,6',
            'Kritische Fehler': '2,0%',
          },
          {
            Modell: 'Rikai 1.4B',
            Bewertung: '66,9',
            'Kritische Fehler': '3,8%',
          },
          {
            Modell: 'TranslateGemma 4B',
            Bewertung: '63,7',
            'Kritische Fehler': '5,8%',
          },
        ],
        note: 'Vom Entwickler selbst angegeben, Stand 25. Dezember 2026, von PromptQuorum nicht nachgemessen. Die Karte schreibt außerdem, dass das Modell mit einem KI-Bewerter trainiert wurde.',
        items: [
          '**Tempo.** Die Karte nennt 61 Token pro Sekunde für Rikai 3.3B Alpha und 28 für CAT-Translate-7B auf einem M4 Pro mit MLX 8-Bit.',
          '**Menschliche Referenzen.** In einem Test mit 1.550 Beispielen meldet der Entwickler das beste COMET-22 der verglichenen Modelle (0,8671), während CAT-Translate-7B bei BLEU vorn liegt.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Menschen, die zwischen Japanisch und Englisch übersetzen** und einen kleinen Download wollen, der offline funktioniert.',
          '**Entwickler, die ein MIT-lizenziertes Modell wollen,** das sie aus Ollama oder llama.cpp aufrufen können.',
          '**Nicht für andere Sprachen,** dort bietet das Modell nichts.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Die Werte.** Keiner wurde nachgemessen, und der Vergleich mit anderen Modellen beruht auf dem Testsatz des Entwicklers.',
          '**Speicherbedarf.** Die Karten nennen Dateigrößen, aber keinen Speicherbedarf zur Laufzeit.',
          '**Bedingungen der Basismodelle.** Auf Hugging Face sind CAT-Translate-3.3b und Sarashina2.2-3b ebenfalls als MIT eingetragen; die vollständigen Lizenztexte haben wir nicht gelesen.',
          '**Weitere Aussagen.** Der Entwickler erwähnte uns gegenüber einen Vergleich mit einem Modell namens Index-Translate 2B; auf den von uns gelesenen Seiten fanden wir ihn nicht.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenz und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[LibreTranslate](/de/power-local-llm/libretranslate-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            Lizenz: 'AGPL-3.0',
            'Wichtigster Unterschied': 'Selbst gehostete API mit vielen Sprachen',
          },
          {
            App: '[Argos Translate](/de/power-local-llm/argos-translate-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Python-Bibliothek mit vielen Sprachpaaren',
          },
          {
            App: '[On-Device AI Translator](/de/power-local-llm/on-device-ai-translator-review)',
            Plattformen: 'iPhone',
            Lizenz: 'Closed Source',
            'Wichtigster Unterschied': 'iPhone-App, die mehrere Übersetzungsmodelle ausführt',
          },
        ],
        note: 'Keine davon wurde gegen Rikai 3.3B getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Braucht Rikai 3.3B eine Internetverbindung?',
            a: 'Nur zum Herunterladen der Datei. Die Modellkarte beschreibt es nach dem Download als vollständig offline.',
          },
          {
            q: 'Welche Datei soll ich wählen, Q4_K_M oder Q8_0?',
            a: 'Die Karte nennt die 4-Bit-Builds die Wahl bei knappem Speicher; der Entwickler hat seine Werte mit 8-Bit-MLX gemessen, daher liegt Q8_0 näher an diesem Aufbau.',
          },
          {
            q: 'Ist es dasselbe wie die Rikai-iPhone-App?',
            a: 'Nein. Die App ist ein eigenes Produkt zum Japanischlernen; dieser Test behandelt nur das Übersetzungsmodell.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Rikai 3.3B Alpha ist ein vielversprechendes kleines Modell, aber nur für Japanisch und Englisch. Seine Werte stammen vom Entwickler selbst und von einem anderen Build als dem GGUF; testen Sie es daher mit Ihren eigenen Texten, bevor Sie sich darauf verlassen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Hauptseite der Modellkarte](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha) auf Hugging Face, gelesen am 25. Dezember 2026.',
          '[GGUF-Repository](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF): Dateigrößen und Daten, gelesen am 25. Dezember 2026.',
          '[rikaillm.com](https://rikaillm.com/) mit den Seiten [Technik](https://rikaillm.com/technology.html), [Datenschutz](https://rikaillm.com/privacy/) und [Nutzungsbedingungen](https://rikaillm.com/terms/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LibreTranslate im Test](/de/power-local-llm/libretranslate-review) — eine selbst gehostete Übersetzungs-API.',
          '[Argos Translate im Test](/de/power-local-llm/argos-translate-review) — eine Offline-Übersetzungsbibliothek.',
          '[On-Device AI Translator im Test](/de/power-local-llm/on-device-ai-translator-review) — Übersetzen auf dem iPhone.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Rikai 3.3B : les scores viennent de MLX, pas du GGUF',
    seoTitle: 'Avis Rikai 3.3B : scores mesurés sur MLX, pas le GGUF',
    intro: 'Rikai 3.3B Alpha est un modèle de traduction japonais-anglais aux poids sous licence MIT, publié sur [Hugging Face](https://huggingface.co/rikai-translate) par un seul développeur. Il traduit dans les deux sens hors ligne, et le fichier Q4_K_M pèse 2.07 Go. Cet avis s’appuie sur les fiches du modèle et le site de son auteur, lus le 25 décembre 2026. PromptQuorum n’a pas exécuté le modèle : chaque score ci-dessous est celui de l’auteur.',
    metaDescription: 'Rikai 3.3B Alpha traduit le japonais et l’anglais hors ligne (MIT, 2.07 Go). Son 73.4 vient de l’auteur et de MLX, pas du GGUF utilisé dans Ollama.',
    twitterDescription: 'Avis Rikai 3.3B Alpha : un modèle de traduction japonais-anglais hors ligne de 2.07 Go. Les scores de l’auteur viennent du build MLX, pas du GGUF.',
    audience: 'Personnes qui traduisent entre le japonais et l’anglais et veulent savoir ce qu’offre le petit modèle Rikai, ce que mesurent ses scores et comment le lancer.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Rikai 3.3B',
    targetKeywords: [
      'rikai 3.3b',
      'modèle de traduction rikai',
      'rikai traduction japonais anglais',
      'rikai ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rikai 3.3B Alpha est un petit modèle sous licence MIT qui traduit uniquement entre le japonais et l’anglais et fonctionne hors ligne.** **Son score phare de 73.4 a été mesuré avec le build MLX ; considérez-le comme un plafond pour le fichier GGUF que vous lancerez dans Ollama.**',
    quickAnswerTop: {
      fr: {
        question: 'Rikai 3.3B est-il meilleur que des modèles de traduction plus gros ?',
        answer: 'Sur le test de 500 exemples de l’auteur, il égale CAT-Translate-7B à 73.4 et dépasse TranslateGemma 4B à 63.7, selon la fiche du modèle. Le juge était un modèle d’IA, et l’auteur indique que le modèle a aussi été entraîné avec un juge IA : lisez ces scores comme un premier indice, pas comme un classement indépendant.',
        bullets: [
          'Japonais et anglais uniquement, dans les deux sens.',
          'Fonctionne avec Ollama, llama.cpp ou MLX.',
          'Étiqueté alpha ; projet d’une seule personne.',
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
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Rikai 3.3B ?',
        anchor: 'what-is-rikai',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que disent les scores',
        anchor: 'scores',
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
            text: 'Rikai 3.3B Alpha est un modèle de 3.3 milliards de paramètres qui traduit du japonais vers l’anglais et de l’anglais vers le japonais sur votre propre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez un fichier d’environ 2 Go, le lancez avec une seule commande Ollama et traduisez du texte sans connexion Internet.',
          },
        ],
        items: [
          'Version : 3.3B alpha, dernière mise à jour le 25 décembre 2026 ; aucun avertissement de projet obsolète ne s’applique.',
          'Licence et prix : licence MIT, téléchargement gratuit.',
          'Éditeur : rikai LLC, société de Pennsylvanie d’après les conditions d’utilisation de son site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Avis fondé sur les sources, daté du 25 décembre 2026. PromptQuorum n’a rien exécuté : la qualité de traduction et la vitesse sur votre machine ne sont donc pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Les scores ne viennent pas de votre fichier.** Selon la fiche du modèle, chaque score a été mesuré avec MLX 8 bits et un masque de préfixe. Les fichiers GGUF fonctionnent en mode causal ; sur un échantillon de 50 exemples, ils obtiennent un résultat à peu près équivalent (chrF 50.7 pour Q4_K_M, 50.8 pour MLX 8 bits).',
          '**Caractères manquants.** Dans le build GGUF, les kanji rares et certains emojis absents du vocabulaire deviennent `<unk>` au lieu d’être transmis tels quels.',
          '**Statut alpha.** Le nom dit alpha et le projet est l’œuvre d’une seule personne ; le dépôt GGUF a été créé le 25 décembre 2026.',
          '**Quand une alternative convient :** choisissez [LibreTranslate](/fr/power-local-llm/libretranslate-review) si vous avez besoin de nombreuses langues ou d’un serveur d’API pour une équipe.',
          '**Ce que cette page apporte :** l’écart entre le build de référence et le téléchargement, réuni au même endroit.',
        ],
      },
      overview: {
        id: 'what-is-rikai',
        title: 'Qu’est-ce que Rikai 3.3B ?',
        content: [
          '**Rikai 3.3B Alpha est un modèle uniquement dédié à la traduction, pas un modèle de conversation.** D’après la fiche, c’est un affinage de CAT-Translate-3.3b de CyberAgent, lui-même fondé sur Sarashina2.2-3b de SB Intuitions, et il couvre le japonais et l’anglais dans les deux sens.',
          'L’auteur publie aussi des versions 1.4B et 0.8B ainsi qu’une application iPhone distincte pour apprendre le japonais ; ni l’une ni l’autre n’est traitée ici.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Il n’y a pas d’installateur ; vous lancez le modèle avec une commande dans le terminal.** Le fichier Q4_K_M de 2.07 Go convient aux machines à mémoire limitée, le fichier Q8_0 de 3.57 Go est l’option plus grande.',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Ollama',
            'Comment l’obtenir': '`ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`',
          },
          {
            Option: 'Fichiers du modèle',
            'Comment l’obtenir': '[Dépôt GGUF sur Hugging Face](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)',
          },
          {
            Option: 'MLX et poids complets',
            'Comment l’obtenir': '[Fiche principale du modèle](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[rikaillm.com](https://rikaillm.com/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[rikaillm.com/privacy](https://rikaillm.com/privacy/)',
          },
        ],
        note: 'La commande Ollama vient de l’auteur ; la fiche GGUF montre plutôt un exemple Python. Les fiches n’indiquent aucune mémoire requise.',
      },
      scores: {
        id: 'scores',
        itemHeadings: true,
        title: 'Ce que disent les scores',
        content: [
          '**Sur un test de 500 exemples tenus à l’écart, le juge IA de l’auteur donne 73.4 sur 100 à Rikai 3.3B Alpha.** La fiche nomme le juge Claude Sonnet 5.5, chaque exemple étant noté deux fois dans des lots mélangés.',
        ],
        columns: [
          'Modèle',
          'Score du juge',
          'Erreurs critiques',
        ],
        rows: [
          {
            'Modèle': 'Rikai 3.3B Alpha',
            'Score du juge': '73.4',
            'Erreurs critiques': '2.0%',
          },
          {
            'Modèle': 'CAT-Translate-7B',
            'Score du juge': '73.4',
            'Erreurs critiques': '1.4%',
          },
          {
            'Modèle': 'CAT-Translate-3.3B',
            'Score du juge': '71.6',
            'Erreurs critiques': '2.0%',
          },
          {
            'Modèle': 'Rikai 1.4B',
            'Score du juge': '66.9',
            'Erreurs critiques': '3.8%',
          },
          {
            'Modèle': 'TranslateGemma 4B',
            'Score du juge': '63.7',
            'Erreurs critiques': '5.8%',
          },
        ],
        note: 'Chiffres de l’auteur, au 25 décembre 2026, non reproduits par PromptQuorum. La fiche précise aussi que le modèle a été entraîné avec un juge IA.',
        items: [
          '**Vitesse.** La fiche indique 61 tokens par seconde pour Rikai 3.3B Alpha et 28 pour CAT-Translate-7B sur un M4 Pro avec MLX 8 bits.',
          '**Références humaines.** Sur un test de 1 550 exemples, l’auteur annonce le meilleur COMET-22 des modèles comparés (0.8671), tandis que CAT-Translate-7B domine sur le BLEU.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les personnes qui traduisent entre le japonais et l’anglais** et veulent un petit téléchargement qui fonctionne hors ligne.',
          '**Les développeurs qui veulent un modèle sous licence MIT** appelable depuis Ollama ou llama.cpp.',
          '**Pas pour d’autres langues,** pour lesquelles le modèle n’apporte rien.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Les scores.** Aucun n’a été reproduit, et la comparaison avec d’autres modèles repose sur le jeu de test de l’auteur.',
          '**La mémoire utilisée.** Les fiches donnent des tailles de fichier mais aucun chiffre de mémoire à l’exécution.',
          '**Conditions des modèles de base.** Sur Hugging Face, CAT-Translate-3.3b et Sarashina2.2-3b sont aussi indiqués sous licence MIT ; nous n’avons pas lu les textes de licence complets.',
          '**Autres affirmations.** L’auteur nous a parlé d’une comparaison avec un modèle nommé Index-Translate 2B ; nous ne l’avons pas trouvée dans les pages lues.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            App: '[LibreTranslate](/fr/power-local-llm/libretranslate-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            Licence: 'AGPL-3.0',
            'Différence principale': 'API auto-hébergée avec de nombreuses langues',
          },
          {
            App: '[Argos Translate](/fr/power-local-llm/argos-translate-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            'Différence principale': 'Bibliothèque Python avec de nombreuses paires de langues',
          },
          {
            App: '[On-Device AI Translator](/fr/power-local-llm/on-device-ai-translator-review)',
            Plateformes: 'iPhone',
            Licence: 'Code fermé',
            'Différence principale': 'App iPhone qui exécute plusieurs modèles de traduction',
          },
        ],
        note: 'Aucune de ces solutions n’a été testée face à Rikai 3.3B.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Rikai 3.3B a-t-il besoin d’une connexion Internet ?',
            a: 'Seulement pour télécharger le fichier. La fiche du modèle le décrit comme entièrement hors ligne une fois téléchargé.',
          },
          {
            q: 'Quel fichier choisir, Q4_K_M ou Q8_0 ?',
            a: 'La fiche réserve les builds 4 bits aux mémoires limitées ; l’auteur a mesuré ses scores sur MLX 8 bits, donc Q8_0 est plus proche de cette configuration.',
          },
          {
            q: 'Est-ce la même chose que l’app iPhone Rikai ?',
            a: 'Non. L’app est un produit distinct pour étudier le japonais ; cet avis ne couvre que le modèle de traduction.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Rikai 3.3B Alpha est un petit modèle prometteur, mais seulement pour le japonais et l’anglais. Ses scores sont ceux de l’auteur et viennent d’un autre build que le GGUF : testez-le sur vos propres textes avant de vous y fier.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Fiche principale du modèle](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha) sur Hugging Face, lue le 25 décembre 2026.',
          '[Dépôt GGUF](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF) : tailles de fichier et dates, lus le 25 décembre 2026.',
          '[rikaillm.com](https://rikaillm.com/) avec ses pages [technologie](https://rikaillm.com/technology.html), [confidentialité](https://rikaillm.com/privacy/) et [conditions](https://rikaillm.com/terms/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis LibreTranslate](/fr/power-local-llm/libretranslate-review) — une API de traduction auto-hébergée.',
          '[Avis Argos Translate](/fr/power-local-llm/argos-translate-review) — une bibliothèque de traduction hors ligne.',
          '[Avis On-Device AI Translator](/fr/power-local-llm/on-device-ai-translator-review) — la traduction sur iPhone.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Rikai 3.3B: las puntuaciones son de MLX, no del GGUF',
    seoTitle: 'Rikai 3.3B: puntuaciones de MLX, no del GGUF que usas',
    intro: 'Rikai 3.3B Alpha es un modelo de traducción japonés-inglés con pesos bajo licencia MIT, publicado en [Hugging Face](https://huggingface.co/rikai-translate) por un único autor. Traduce en ambos sentidos sin conexión y el archivo Q4_K_M ocupa 2.07 GB. Este análisis se basa en las fichas del modelo y el sitio web del autor, leídos el 25 de diciembre de 2026. PromptQuorum no ejecutó el modelo, así que cada puntuación de abajo es del propio autor.',
    metaDescription: 'Rikai 3.3B Alpha traduce japonés e inglés sin conexión (MIT, 2.07 GB). Su 73.4 es del autor y se midió en MLX, no en el GGUF que usas en Ollama.',
    twitterDescription: 'Análisis de Rikai 3.3B Alpha: un modelo de traducción japonés-inglés sin conexión de 2.07 GB. Las puntuaciones del autor vienen de la versión MLX, no del GGUF.',
    audience: 'Personas que traducen entre japonés e inglés y quieren saber qué ofrece el pequeño modelo Rikai, qué miden sus puntuaciones y cómo ejecutarlo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis Rikai 3.3B',
    targetKeywords: [
      'rikai 3.3b',
      'modelo de traducción rikai',
      'rikai traducción japonés inglés',
      'rikai ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rikai 3.3B Alpha es un modelo pequeño con licencia MIT que traduce solo entre japonés e inglés y funciona sin conexión.** **Su puntuación principal de 73.4 se midió con la versión MLX, así que tómala como un techo para el archivo GGUF que ejecutarías en Ollama.**',
    quickAnswerTop: {
      es: {
        question: '¿Es Rikai 3.3B mejor que modelos de traducción más grandes?',
        answer: 'En la prueba propia del autor con 500 ejemplos, según la ficha del modelo, empata con CAT-Translate-7B en 73.4 y supera a TranslateGemma 4B (63.7). El juez fue un modelo de IA y el autor indica que el modelo también se entrenó con un juez de IA; lee las puntuaciones como una primera señal, no como una clasificación independiente.',
        bullets: [
          'Solo japonés e inglés, en ambos sentidos.',
          'Funciona con Ollama, llama.cpp o MLX.',
          'Marcado como alpha; proyecto de una sola persona.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Rikai 3.3B?',
        anchor: 'what-is-rikai',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué dicen las puntuaciones',
        anchor: 'scores',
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
            text: 'Rikai 3.3B Alpha es un modelo de 3.3 mil millones de parámetros que traduce de japonés a inglés y de inglés a japonés en tu propio equipo.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas un archivo de unos 2 GB, lo inicias con un solo comando de Ollama y traduces texto sin conexión a internet.',
          },
        ],
        items: [
          'Versión: 3.3B alpha, última actualización el 25 de diciembre de 2026, por lo que no se aplica ningún aviso de proyecto desactualizado.',
          'Licencia y precio: licencia MIT, descarga gratuita.',
          'Autor: rikai LLC, una empresa de Pensilvania según las condiciones de su sitio web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes del 25 de diciembre de 2026. PromptQuorum no ejecutó nada, así que no se evalúan la calidad de traducción ni la velocidad en tu equipo.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Las puntuaciones no son de tu archivo.** Según la ficha del modelo, cada puntuación se midió con MLX de 8 bits y una máscara de prefijo. Los archivos GGUF se ejecutan de forma causal; en una muestra de 50 ejemplos quedaron más o menos al mismo nivel (chrF 50.7 en Q4_K_M, 50.8 en MLX de 8 bits).',
          '**Caracteres que faltan.** En la versión GGUF, los kanji raros y algunos emojis que no están en el vocabulario se convierten en `<unk>` en lugar de pasar tal cual.',
          '**Estado alpha.** El nombre dice alpha y el proyecto es obra de una sola persona; el repositorio GGUF se creó el 25 de diciembre de 2026.',
          '**Cuándo conviene una alternativa:** elige [LibreTranslate](/es/power-local-llm/libretranslate-review) si necesitas muchos idiomas o un servidor de API para un equipo.',
          '**Lo que aporta esta página:** la diferencia entre la versión de las pruebas y la descarga, en un solo lugar.',
        ],
      },
      overview: {
        id: 'what-is-rikai',
        title: '¿Qué es Rikai 3.3B?',
        content: [
          '**Rikai 3.3B Alpha es un modelo solo de traducción, no un modelo de chat.** Según la ficha, es un ajuste fino de CAT-Translate-3.3b de CyberAgent, que a su vez parte de Sarashina2.2-3b de SB Intuitions, y cubre japonés e inglés en ambos sentidos.',
          'El autor también publica versiones de 1.4B y 0.8B y una app de estudio para iPhone aparte; este análisis no trata ninguna de las dos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**No hay instalador; ejecutas el modelo con un comando en la terminal.** El archivo Q4_K_M de 2.07 GB es el indicado para poca memoria, y el Q8_0 de 3.57 GB es la opción más grande.',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Ollama',
            'Cómo conseguirlo': '`ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`',
          },
          {
            'Opción': 'Archivos del modelo',
            'Cómo conseguirlo': '[Repositorio GGUF en Hugging Face](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)',
          },
          {
            'Opción': 'MLX y pesos completos',
            'Cómo conseguirlo': '[Ficha principal del modelo](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[rikaillm.com](https://rikaillm.com/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[rikaillm.com/privacy](https://rikaillm.com/privacy/)',
          },
        ],
        note: 'El comando de Ollama viene del autor; la ficha GGUF muestra un ejemplo en Python. Las fichas no indican requisitos de memoria.',
      },
      scores: {
        id: 'scores',
        itemHeadings: true,
        title: 'Qué dicen las puntuaciones',
        content: [
          '**En una prueba de 500 ejemplos reservados, el juez de IA del autor da a Rikai 3.3B Alpha 73.4 sobre 100.** La ficha nombra al juez como Claude Sonnet 5.5, con cada ejemplo puntuado dos veces en lotes mezclados.',
        ],
        columns: [
          'Modelo',
          'Puntuación del juez',
          'Errores críticos',
        ],
        rows: [
          {
            Modelo: 'Rikai 3.3B Alpha',
            'Puntuación del juez': '73.4',
            'Errores críticos': '2.0%',
          },
          {
            Modelo: 'CAT-Translate-7B',
            'Puntuación del juez': '73.4',
            'Errores críticos': '1.4%',
          },
          {
            Modelo: 'CAT-Translate-3.3B',
            'Puntuación del juez': '71.6',
            'Errores críticos': '2.0%',
          },
          {
            Modelo: 'Rikai 1.4B',
            'Puntuación del juez': '66.9',
            'Errores críticos': '3.8%',
          },
          {
            Modelo: 'TranslateGemma 4B',
            'Puntuación del juez': '63.7',
            'Errores críticos': '5.8%',
          },
        ],
        note: 'Datos del propio autor, 25 de diciembre de 2026, no reproducidos por PromptQuorum. La ficha también dice que el modelo se entrenó con un juez de IA.',
        items: [
          '**Velocidad.** La ficha indica 61 tokens por segundo para Rikai 3.3B Alpha y 28 para CAT-Translate-7B en un M4 Pro con MLX de 8 bits.',
          '**Referencias humanas.** En una prueba de 1,550 ejemplos el autor informa del mejor COMET-22 de los modelos comparados (0.8671), mientras que CAT-Translate-7B lidera en BLEU.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que traducen entre japonés e inglés** y quieren una descarga pequeña que funcione sin conexión.',
          '**Desarrolladores que buscan un modelo con licencia MIT** que puedan llamar desde Ollama o llama.cpp.',
          '**No sirve para otros idiomas,** donde el modelo no ofrece nada.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Las puntuaciones.** Ninguna se reprodujo, y la comparación con otros modelos se apoya en el conjunto de prueba del autor.',
          '**El uso de memoria.** Las fichas dan tamaños de archivo, pero no la memoria necesaria al ejecutar.',
          '**Condiciones de los modelos base.** En Hugging Face, CAT-Translate-3.3b y Sarashina2.2-3b también figuran con licencia MIT; no leímos los textos completos de las licencias.',
          '**Otras afirmaciones.** El autor nos mencionó una comparación con un modelo llamado Index-Translate 2B; no la encontramos en las páginas que leímos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[LibreTranslate](/es/power-local-llm/libretranslate-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            Licencia: 'AGPL-3.0',
            'Diferencia clave': 'API autoalojada con muchos idiomas',
          },
          {
            App: '[Argos Translate](/es/power-local-llm/argos-translate-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            'Diferencia clave': 'Biblioteca de Python con muchos pares de idiomas',
          },
          {
            App: '[On-Device AI Translator](/es/power-local-llm/on-device-ai-translator-review)',
            Plataformas: 'iPhone',
            Licencia: 'Código cerrado',
            'Diferencia clave': 'App para iPhone que ejecuta varios modelos de traducción',
          },
        ],
        note: 'Ninguna de estas opciones se probó frente a Rikai 3.3B.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Rikai 3.3B necesita conexión a internet?',
            a: 'Solo para descargar el archivo. La ficha del modelo lo describe como totalmente sin conexión una vez descargado.',
          },
          {
            q: '¿Qué archivo elijo, Q4_K_M o Q8_0?',
            a: 'La ficha presenta las versiones de 4 bits como la opción para poca memoria; el autor midió sus puntuaciones en MLX de 8 bits, así que Q8_0 se parece más a esa configuración.',
          },
          {
            q: '¿Es lo mismo que la app Rikai para iPhone?',
            a: 'No. La app es un producto aparte para estudiar japonés; este análisis solo cubre el modelo de traducción.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Rikai 3.3B Alpha es un modelo pequeño y prometedor, pero solo para japonés e inglés. Sus puntuaciones son del propio autor y proceden de una versión distinta al GGUF; pruébalo con tus propios textos antes de confiar en él.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ficha principal del modelo](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha) en Hugging Face, leída el 25 de diciembre de 2026.',
          '[Repositorio GGUF](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF): tamaños de archivo y fechas, leídos el 25 de diciembre de 2026.',
          '[rikaillm.com](https://rikaillm.com/) con sus páginas de [tecnología](https://rikaillm.com/technology.html), [privacidad](https://rikaillm.com/privacy/) y [condiciones](https://rikaillm.com/terms/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LibreTranslate](/es/power-local-llm/libretranslate-review) — una API de traducción autoalojada.',
          '[Análisis de Argos Translate](/es/power-local-llm/argos-translate-review) — una biblioteca de traducción sin conexión.',
          '[Análisis de On-Device AI Translator](/es/power-local-llm/on-device-ai-translator-review) — traducción en el iPhone.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Rikai 3.3B: as pontuações vêm do MLX, não do GGUF',
    seoTitle: 'Análise Rikai 3.3B: pontuações vêm do MLX, não do GGUF',
    intro: 'O Rikai 3.3B Alpha é um modelo de tradução japonês-inglês com pesos sob licença MIT, publicado no [Hugging Face](https://huggingface.co/rikai-translate) por um único autor. Ele traduz nos dois sentidos offline, e o arquivo Q4_K_M tem 2.07 GB. Esta análise se baseia nas fichas do modelo e no site do autor, lidos em 25 de dezembro de 2026. O PromptQuorum não executou o modelo, então cada pontuação abaixo é do próprio autor.',
    metaDescription: 'O Rikai 3.3B Alpha traduz japonês e inglês offline (MIT, 2.07 GB). O 73.4 é do autor e foi medido no MLX, não no GGUF que você usa no Ollama.',
    twitterDescription: 'Análise do Rikai 3.3B Alpha: um modelo de tradução japonês-inglês offline de 2.07 GB. As pontuações do autor vêm da versão MLX, não do GGUF.',
    audience: 'Pessoas que traduzem entre japonês e inglês e querem saber o que o pequeno modelo Rikai oferece, o que suas pontuações medem e como executá-lo.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Rikai 3.3B',
    targetKeywords: [
      'rikai 3.3b',
      'modelo de tradução rikai',
      'rikai tradução japonês inglês',
      'rikai ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Rikai 3.3B Alpha é um modelo pequeno, com licença MIT, que traduz apenas entre japonês e inglês e funciona offline.** **A pontuação de destaque, 73.4, foi medida com a versão MLX; encare-a como um teto para o arquivo GGUF que você executaria no Ollama.**',
    quickAnswerTop: {
      pt: {
        question: 'O Rikai 3.3B é melhor que modelos de tradução maiores?',
        answer: 'No teste próprio do autor, com 500 exemplos, ele empata com o CAT-Translate-7B em 73.4 e fica acima do TranslateGemma 4B (63.7), segundo a ficha do modelo. O avaliador foi um modelo de IA, e o autor diz que o modelo também foi treinado com um avaliador de IA; leia as pontuações como um primeiro sinal, não como um ranking independente.',
        bullets: [
          'Apenas japonês e inglês, nos dois sentidos.',
          'Roda com Ollama, llama.cpp ou MLX.',
          'Marcado como alpha; projeto de uma única pessoa.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Rikai 3.3B?',
        anchor: 'what-is-rikai',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que as pontuações dizem',
        anchor: 'scores',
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
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Rikai 3.3B Alpha é um modelo de 3.3 bilhões de parâmetros que traduz de japonês para inglês e de inglês para japonês no seu próprio computador.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa um arquivo de cerca de 2 GB, inicia com um único comando do Ollama e traduz textos sem conexão com a internet.',
          },
        ],
        items: [
          'Versão: 3.3B alpha, última atualização em 25 de dezembro de 2026, então nenhum aviso de projeto desatualizado se aplica.',
          'Licença e preço: licença MIT, download gratuito.',
          'Autor: rikai LLC, uma empresa da Pensilvânia segundo os termos do site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes, de 25 de dezembro de 2026. O PromptQuorum não executou nada, então a qualidade da tradução e a velocidade no seu computador não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**As pontuações não são do seu arquivo.** Segundo a ficha do modelo, cada pontuação foi medida com MLX de 8 bits e uma máscara de prefixo. Os arquivos GGUF rodam de forma causal; numa amostra de 50 exemplos ficaram mais ou menos no mesmo nível (chrF 50.7 no Q4_K_M, 50.8 no MLX de 8 bits).',
          '**Caracteres ausentes.** Na versão GGUF, kanji raros e alguns emojis que não estão no vocabulário viram `<unk>` em vez de passarem direto.',
          '**Status alpha.** O nome diz alpha e o projeto é obra de uma só pessoa; o repositório GGUF foi criado em 25 de dezembro de 2026.',
          '**Quando uma alternativa serve melhor:** escolha o [LibreTranslate](/pt/power-local-llm/libretranslate-review) se precisar de muitos idiomas ou de um servidor de API para uma equipe.',
          '**O que esta página acrescenta:** a diferença entre a versão dos testes e o download, em um só lugar.',
        ],
      },
      overview: {
        id: 'what-is-rikai',
        title: 'O que é o Rikai 3.3B?',
        content: [
          '**O Rikai 3.3B Alpha é um modelo só de tradução, não um modelo de chat.** Segundo a ficha, é um ajuste fino do CAT-Translate-3.3b, da CyberAgent, que se baseia no Sarashina2.2-3b, da SB Intuitions, e cobre japonês e inglês nos dois sentidos.',
          'O autor também publica versões de 1.4B e 0.8B e um app de estudo para iPhone à parte; esta análise não trata de nenhum dos dois.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Não há instalador; você executa o modelo com um comando no terminal.** O arquivo Q4_K_M de 2.07 GB é o indicado para pouca memória, e o Q8_0 de 3.57 GB é a opção maior.',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Ollama',
            'Como obter': '`ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`',
          },
          {
            'Opção': 'Arquivos do modelo',
            'Como obter': '[Repositório GGUF no Hugging Face](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)',
          },
          {
            'Opção': 'MLX e pesos completos',
            'Como obter': '[Ficha principal do modelo](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[rikaillm.com](https://rikaillm.com/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[rikaillm.com/privacy](https://rikaillm.com/privacy/)',
          },
        ],
        note: 'O comando do Ollama vem do autor; a ficha GGUF mostra um exemplo em Python. As fichas não informam requisitos de memória.',
      },
      scores: {
        id: 'scores',
        itemHeadings: true,
        title: 'O que as pontuações dizem',
        content: [
          '**Num teste com 500 exemplos reservados, o avaliador de IA do autor dá ao Rikai 3.3B Alpha 73.4 de 100.** A ficha nomeia o avaliador como Claude Sonnet 5.5, com cada exemplo pontuado duas vezes em lotes embaralhados.',
        ],
        columns: [
          'Modelo',
          'Nota do avaliador',
          'Erros críticos',
        ],
        rows: [
          {
            Modelo: 'Rikai 3.3B Alpha',
            'Nota do avaliador': '73.4',
            'Erros críticos': '2.0%',
          },
          {
            Modelo: 'CAT-Translate-7B',
            'Nota do avaliador': '73.4',
            'Erros críticos': '1.4%',
          },
          {
            Modelo: 'CAT-Translate-3.3B',
            'Nota do avaliador': '71.6',
            'Erros críticos': '2.0%',
          },
          {
            Modelo: 'Rikai 1.4B',
            'Nota do avaliador': '66.9',
            'Erros críticos': '3.8%',
          },
          {
            Modelo: 'TranslateGemma 4B',
            'Nota do avaliador': '63.7',
            'Erros críticos': '5.8%',
          },
        ],
        note: 'Dados do próprio autor, 25 de dezembro de 2026, não reproduzidos pelo PromptQuorum. A ficha também diz que o modelo foi treinado com um avaliador de IA.',
        items: [
          '**Velocidade.** A ficha informa 61 tokens por segundo para o Rikai 3.3B Alpha e 28 para o CAT-Translate-7B num M4 Pro com MLX de 8 bits.',
          '**Referências humanas.** Num teste com 1,550 exemplos, o autor relata o melhor COMET-22 entre os modelos comparados (0.8671), enquanto o CAT-Translate-7B lidera no BLEU.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas que traduzem entre japonês e inglês** e querem um download pequeno que funcione offline.',
          '**Desenvolvedores que querem um modelo com licença MIT** para chamar pelo Ollama ou llama.cpp.',
          '**Não serve para outros idiomas,** nos quais o modelo não oferece nada.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**As pontuações.** Nenhuma foi reproduzida, e a comparação com outros modelos se apoia no conjunto de teste do autor.',
          '**Uso de memória.** As fichas dão tamanhos de arquivo, mas não a memória necessária na execução.',
          '**Termos dos modelos base.** No Hugging Face, o CAT-Translate-3.3b e o Sarashina2.2-3b também constam com licença MIT; não lemos os textos completos das licenças.',
          '**Outras afirmações.** O autor nos mencionou uma comparação com um modelo chamado Index-Translate 2B; não a encontramos nas páginas que lemos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[LibreTranslate](/pt/power-local-llm/libretranslate-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Licença': 'AGPL-3.0',
            'Diferença principal': 'API auto-hospedada com muitos idiomas',
          },
          {
            App: '[Argos Translate](/pt/power-local-llm/argos-translate-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'MIT',
            'Diferença principal': 'Biblioteca Python com muitos pares de idiomas',
          },
          {
            App: '[On-Device AI Translator](/pt/power-local-llm/on-device-ai-translator-review)',
            Plataformas: 'iPhone',
            'Licença': 'Código fechado',
            'Diferença principal': 'App para iPhone que executa vários modelos de tradução',
          },
        ],
        note: 'Nenhuma dessas opções foi testada contra o Rikai 3.3B.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Rikai 3.3B precisa de conexão com a internet?',
            a: 'Só para baixar o arquivo. A ficha do modelo o descreve como totalmente offline depois do download.',
          },
          {
            q: 'Qual arquivo escolher, Q4_K_M ou Q8_0?',
            a: 'A ficha indica as versões de 4 bits para pouca memória; o autor mediu suas pontuações no MLX de 8 bits, então o Q8_0 fica mais perto dessa configuração.',
          },
          {
            q: 'É o mesmo que o app Rikai para iPhone?',
            a: 'Não. O app é um produto separado para estudar japonês; esta análise cobre apenas o modelo de tradução.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Rikai 3.3B Alpha é um modelo pequeno e promissor, mas só para japonês e inglês. As pontuações são do próprio autor e vêm de uma versão diferente do GGUF; teste com os seus próprios textos antes de confiar nele.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Ficha principal do modelo](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha) no Hugging Face, lida em 25 de dezembro de 2026.',
          '[Repositório GGUF](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF): tamanhos de arquivo e datas, lidos em 25 de dezembro de 2026.',
          '[rikaillm.com](https://rikaillm.com/) com as páginas de [tecnologia](https://rikaillm.com/technology.html), [privacidade](https://rikaillm.com/privacy/) e [termos](https://rikaillm.com/terms/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — uma API de tradução auto-hospedada.',
          '[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) — uma biblioteca de tradução offline.',
          '[Análise do On-Device AI Translator](/pt/power-local-llm/on-device-ai-translator-review) — tradução no iPhone.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Rikai 3.3B レビュー：スコアはMLX版の値でGGUF版ではない',
    seoTitle: 'Rikai 3.3B レビュー：スコアはMLX版でGGUFではない',
    intro: 'Rikai 3.3B Alphaは、MITライセンスの重みで公開されている日英翻訳モデルです。個人の開発者が[Hugging Face](https://huggingface.co/rikai-translate)で公開しており、オフラインで双方向に翻訳できます。Q4_K_Mファイルは2.07 GBです。このレビューは、2026年12月25日に確認した開発者のモデルカードとウェブサイトに基づきます。PromptQuorumはモデルを実行していないため、以下のスコアはすべて開発者自身の数値です。',
    metaDescription: 'Rikai 3.3B Alphaは日英をオフラインで翻訳するMITライセンスの2.07 GBモデル。73.4点は開発者自身の測定で、MLX版の値です。Ollamaで使うGGUF版の値ではありません。',
    twitterDescription: 'Rikai 3.3B Alphaのレビュー。2.07 GBの日英オフライン翻訳モデルです。開発者のスコアはMLX版の値で、GGUF版ではありません。',
    audience: '日本語と英語を翻訳する人で、小型のRikaiモデルの内容、スコアの意味、実行方法を知りたい人。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Rikai 3.3B レビュー',
    targetKeywords: [
      'rikai 3.3b',
      'rikai 翻訳モデル',
      'rikai 日英翻訳',
      'rikai ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rikai 3.3B Alphaは、日本語と英語の間だけを翻訳する、MITライセンスの小型モデルで、オフラインで動きます。** **代表スコアの73.4はMLX版で測定した値です。OllamaでGGUFファイルを動かす場合の上限の目安として見てください。**',
    quickAnswerTop: {
      ja: {
        question: 'Rikai 3.3Bは、より大きな翻訳モデルより優れていますか。',
        answer: 'モデルカードによると、開発者自身の500件のテストでは、73.4点でCAT-Translate-7Bと並び、TranslateGemma 4B（63.7点）を上回ります。採点はAIモデルで、開発者はこのモデルがAI採点も使って学習されたとも書いています。独立した順位ではなく、最初の目安として読んでください。',
        bullets: [
          '日本語と英語のみ、双方向。',
          'Ollama、llama.cpp、MLXで動作。',
          'アルファ版で、個人開発のプロジェクト。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '結論',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Rikai 3.3Bとは',
        anchor: 'what-is-rikai',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'スコアが示すもの',
        anchor: 'scores',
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
        label: '競合と代替',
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
            text: 'Rikai 3.3B Alphaは、33億パラメータで、日本語から英語、英語から日本語への翻訳を自分のパソコン上で行うモデルです。',
          },
          {
            type: 'plain-terms',
            text: '約2 GBのファイルを1つダウンロードし、Ollamaのコマンド1つで起動すれば、インターネットなしで翻訳できます。',
          },
        ],
        items: [
          'バージョン：3.3B alpha。最終更新は2026年12月25日のため、古いプロジェクトの警告は対象外です。',
          'ライセンスと価格：MITライセンス、無料でダウンロードできます。',
          '開発元：rikai LLC。ウェブサイトの利用規約ではペンシルベニア州の会社です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点の資料ベースのレビューです。PromptQuorumは何も実行していないため、お使いのパソコンでの翻訳品質と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に',
        items: [
          '**スコアはダウンロードするファイルの値ではありません。** モデルカードによると、すべてのスコアはMLX 8ビットとプレフィックスマスクで測定されました。GGUFファイルは因果的に動作し、50件のサンプルではほぼ同水準でした（chrF：Q4_K_Mは50.7、MLX 8ビットは50.8）。',
          '**未収録の文字。** GGUF版では、語彙にない珍しい漢字や一部の絵文字は、そのまま通らず`<unk>`になります。',
          '**アルファ版であること。** 名前のとおりアルファ版で、個人の開発です。GGUFリポジトリの作成日は2026年12月25日です。',
          '**代替が向く場合：** 多くの言語や、チーム向けのAPIサーバーが必要なら[LibreTranslate](/ja/power-local-llm/libretranslate-review)を選んでください。',
          '**このページの役割：** ベンチマーク用ビルドとダウンロード版の差を1か所にまとめています。',
        ],
      },
      overview: {
        id: 'what-is-rikai',
        title: 'Rikai 3.3Bとは',
        content: [
          '**Rikai 3.3B Alphaは翻訳専用で、チャット用のモデルではありません。** モデルカードによると、SB IntuitionsのSarashina2.2-3bを土台にしたCyberAgentのCAT-Translate-3.3bをファインチューニングしたもので、日英を双方向に扱います。カードには「駅前の新しいパン屋、朝七時から開いてるらしいよ。」を英訳する例も載っています。',
          '開発者は1.4B版と0.8B版、別のiPhone向け学習アプリも公開していますが、ここでは扱いません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**インストーラーはなく、ターミナルのコマンドでモデルを実行します。** メモリが少ない場合は2.07 GBのQ4_K_M、大きめの選択肢は3.57 GBのQ8_0です。',
        ],
        columns: [
          '選択肢',
          '入手方法',
        ],
        rows: [
          {
            '選択肢': 'Ollama',
            '入手方法': '`ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`',
          },
          {
            '選択肢': 'モデルファイル',
            '入手方法': '[Hugging FaceのGGUFリポジトリ](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)',
          },
          {
            '選択肢': 'MLX版と全重み',
            '入手方法': '[メインのモデルカード](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)',
          },
          {
            '選択肢': 'ウェブサイト',
            '入手方法': '[rikaillm.com](https://rikaillm.com/)',
          },
          {
            '選択肢': 'プライバシーポリシー',
            '入手方法': '[rikaillm.com/privacy](https://rikaillm.com/privacy/)',
          },
        ],
        note: 'Ollamaのコマンドは開発者から提供されたものです。GGUFのカードにはPythonの例が載っています。必要メモリはカードに記載がありません。',
      },
      scores: {
        id: 'scores',
        itemHeadings: true,
        title: 'スコアが示すもの',
        content: [
          '**開発者のAI採点では、学習に使っていない500件のテストで、Rikai 3.3B Alphaは100点中73.4点でした。** カードは採点者をClaude Sonnet 5.5とし、各項目を順番を変えたバッチで2回採点しています。',
        ],
        columns: [
          'モデル',
          '採点スコア',
          '重大な誤り',
        ],
        rows: [
          {
            'モデル': 'Rikai 3.3B Alpha',
            '採点スコア': '73.4',
            '重大な誤り': '2.0%',
          },
          {
            'モデル': 'CAT-Translate-7B',
            '採点スコア': '73.4',
            '重大な誤り': '1.4%',
          },
          {
            'モデル': 'CAT-Translate-3.3B',
            '採点スコア': '71.6',
            '重大な誤り': '2.0%',
          },
          {
            'モデル': 'Rikai 1.4B',
            '採点スコア': '66.9',
            '重大な誤り': '3.8%',
          },
          {
            'モデル': 'TranslateGemma 4B',
            '採点スコア': '63.7',
            '重大な誤り': '5.8%',
          },
        ],
        note: '2026年12月25日時点の開発者による自己申告で、PromptQuorumは再現していません。カードには、このモデルがAI採点も使って学習されたとも書かれています。',
        items: [
          '**速度。** カードによると、M4 ProのMLX 8ビットで、Rikai 3.3B Alphaは毎秒61トークン、CAT-Translate-7Bは28トークンです。',
          '**人手の参照訳。** 1,550件のテストでは、比較したモデルの中でCOMET-22が最高（0.8671）と開発者は報告しており、BLEUではCAT-Translate-7Bが上回ります。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**日本語と英語を翻訳する人**で、オフラインで動く小さなダウンロードがほしい人。',
          '**MITライセンスのモデルがほしい開発者**で、Ollamaやllama.cppから呼び出したい人。',
          '**他の言語には向きません。** このモデルは日英以外では役に立ちません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**スコア。** どれも再現しておらず、他モデルとの比較は開発者のテストセットに基づきます。',
          '**メモリ使用量。** カードにはファイルサイズはありますが、実行時のメモリ量はありません。',
          '**ベースモデルの条件。** Hugging Face上では、CAT-Translate-3.3bとSarashina2.2-3bもMITと表示されています。ライセンス全文は読んでいません。',
          '**その他の主張。** 開発者からIndex-Translate 2Bというモデルとの比較について聞きましたが、確認したページでは見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[LibreTranslate](/ja/power-local-llm/libretranslate-review)',
            '対応環境': 'Mac、Windows、Linux、Web',
            'ライセンス': 'AGPL-3.0',
            '主な違い': '多くの言語に対応するセルフホスト型API',
          },
          {
            'アプリ': '[Argos Translate](/ja/power-local-llm/argos-translate-review)',
            '対応環境': 'Mac、Windows、Linux',
            'ライセンス': 'MIT',
            '主な違い': '多くの言語ペアを扱うPythonライブラリ',
          },
          {
            'アプリ': '[On-Device AI Translator](/ja/power-local-llm/on-device-ai-translator-review)',
            '対応環境': 'iPhone',
            'ライセンス': 'クローズドソース',
            '主な違い': '複数の翻訳モデルを動かすiPhoneアプリ',
          },
        ],
        note: 'いずれもRikai 3.3Bとは比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Rikai 3.3Bにインターネット接続は必要ですか。',
            a: 'ファイルのダウンロード時だけです。モデルカードは、ダウンロード後は完全にオフラインで動くと説明しています。',
          },
          {
            q: 'Q4_K_MとQ8_0のどちらを選ぶべきですか。',
            a: 'カードは4ビット版をメモリが厳しい場合向けとしています。開発者はMLX 8ビットでスコアを測ったため、Q8_0のほうがその条件に近くなります。',
          },
          {
            q: 'iPhoneアプリのRikaiと同じものですか。',
            a: 'いいえ。アプリは日本語学習用の別製品で、このレビューは翻訳モデルだけを扱います。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Rikai 3.3B Alphaは有望な小型モデルですが、対象は日本語と英語だけです。スコアは開発者自身のもので、GGUFとは別のビルドで測られています。頼る前に、自分のテキストで試してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          'Hugging Faceの[メインのモデルカード](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)、2026年12月25日確認。',
          '[GGUFリポジトリ](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)：ファイルサイズと日付、2026年12月25日確認。',
          '[rikaillm.com](https://rikaillm.com/)の[技術ページ](https://rikaillm.com/technology.html)、[プライバシーポリシー](https://rikaillm.com/privacy/)、[利用規約](https://rikaillm.com/terms/)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review) — セルフホスト型の翻訳API。',
          '[Argos Translateレビュー](/ja/power-local-llm/argos-translate-review) — オフラインの翻訳ライブラリ。',
          '[On-Device AI Translatorレビュー](/ja/power-local-llm/on-device-ai-translator-review) — iPhoneでの翻訳。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Rikai 3.3B 评测：分数来自 MLX 版，而非 GGUF',
    seoTitle: 'Rikai 3.3B 评测：分数来自 MLX 而非 GGUF',
    intro: 'Rikai 3.3B Alpha 是一款日英翻译模型，权重采用 MIT 许可，由一位独立开发者发布在 [Hugging Face](https://huggingface.co/rikai-translate)。它可离线双向翻译，Q4_K_M 文件为 2.07 GB。本评测依据开发者的模型卡和网站，阅读于 2026 年 12 月 25 日。PromptQuorum 没有运行该模型，因此下面所有分数均为开发者自己的数据。',
    metaDescription: 'Rikai 3.3B Alpha 可离线翻译日语和英语（MIT，2.07 GB）。73.4 分是开发者自测，来自 MLX 版，不是你在 Ollama 中运行的 GGUF。',
    twitterDescription: 'Rikai 3.3B Alpha 评测：2.07 GB 的日英离线翻译模型。开发者的分数来自 MLX 版，而非 GGUF。',
    audience: '需要在日语和英语之间翻译、想了解小型 Rikai 模型能做什么、分数衡量什么以及如何运行的读者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Rikai 3.3B 评测',
    targetKeywords: [
      'rikai 3.3b',
      'rikai 翻译模型',
      'rikai 日英翻译',
      'rikai ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rikai 3.3B Alpha 是一款采用 MIT 许可的小型模型，只做日语与英语之间的翻译，可离线运行。** **它的头条分数 73.4 是用 MLX 版测得的，请把它当作你在 Ollama 中运行 GGUF 文件时的上限参考。**',
    quickAnswerTop: {
      zh: {
        question: 'Rikai 3.3B 比更大的翻译模型更好吗？',
        answer: '据模型卡，在开发者自己的 500 条测试中，它以 73.4 分与 CAT-Translate-7B 持平，并高于 TranslateGemma 4B（63.7 分）。评分者是 AI 模型，开发者还表示该模型也用 AI 评分者训练过，因此请把分数当作初步信号，而非独立排名。',
        bullets: [
          '仅限日语和英语，双向翻译。',
          '可通过 Ollama、llama.cpp 或 MLX 运行。',
          '标注为 alpha；个人项目。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'Rikai 3.3B 是什么',
        anchor: 'what-is-rikai',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '分数说明了什么',
        anchor: 'scores',
      },
      {
        label: '适合谁用',
        anchor: 'who-should-use',
      },
      {
        label: '我们无法核实的内容',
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
            text: 'Rikai 3.3B Alpha 是一个 33 亿参数的模型，在你自己的电脑上完成日译英和英译日。',
          },
          {
            type: 'plain-terms',
            text: '下载一个约 2 GB 的文件，用一条 Ollama 命令启动，无需联网即可翻译文本。',
          },
        ],
        items: [
          '版本：3.3B alpha，最近更新于 2026 年 12 月 25 日，因此不适用过期项目警告。',
          '许可与价格：MIT 许可，可免费下载。',
          '开发方：rikai LLC，其网站条款显示为宾夕法尼亚州的公司。',
        ],
        callouts: [
          {
            type: 'note',
            text: '基于公开资料的评测，日期为 2026 年 12 月 25 日。PromptQuorum 未运行任何内容，因此未评估你电脑上的翻译质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**分数不是你所下载文件的结果。** 据模型卡，所有分数均用 MLX 8 位和前缀掩码测得。GGUF 文件按因果方式运行；在 50 条样本中结果大致相当（chrF：Q4_K_M 为 50.7，MLX 8 位为 50.8）。',
          '**缺失字符。** 在 GGUF 版本中，词表里没有的生僻汉字和部分表情符号会变成 `<unk>`，而不是原样通过。',
          '**alpha 状态。** 名称即为 alpha，项目出自一人之手；GGUF 仓库创建于 2026 年 12 月 25 日。',
          '**何时选替代方案：** 如果需要多种语言或团队使用的 API 服务器，请选 [LibreTranslate](/zh/power-local-llm/libretranslate-review)。',
          '**本页的补充：** 把基准测试版本与实际下载版本之间的差距集中说明。',
        ],
      },
      overview: {
        id: 'what-is-rikai',
        title: 'Rikai 3.3B 是什么',
        content: [
          '**Rikai 3.3B Alpha 是专用翻译模型，不是聊天模型。** 据模型卡，它由 CyberAgent 的 CAT-Translate-3.3b 微调而来，后者基于 SB Intuitions 的 Sarashina2.2-3b，支持日语和英语双向翻译。',
          '开发者还发布 1.4B 和 0.8B 版本，以及一款独立的 iPhone 学习应用；本文均不涉及。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**没有安装程序，需要在终端中用命令运行模型。** 2.07 GB 的 Q4_K_M 文件适合内存紧张的情况，3.57 GB 的 Q8_0 文件是更大的选项。',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Ollama',
            '获取方式': '`ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`',
          },
          {
            '选项': '模型文件',
            '获取方式': '[Hugging Face 上的 GGUF 仓库](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)',
          },
          {
            '选项': 'MLX 与完整权重',
            '获取方式': '[主模型卡](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)',
          },
          {
            '选项': '官方网站',
            '获取方式': '[rikaillm.com](https://rikaillm.com/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[rikaillm.com/privacy](https://rikaillm.com/privacy/)',
          },
        ],
        note: 'Ollama 命令来自开发者；GGUF 模型卡给出的是 Python 示例。模型卡未说明内存需求。',
      },
      scores: {
        id: 'scores',
        itemHeadings: true,
        title: '分数说明了什么',
        content: [
          '**在 500 条未参与训练的测试中，开发者的 AI 评分者给 Rikai 3.3B Alpha 打了 73.4 分（满分 100）。** 模型卡称评分者为 Claude Sonnet 5.5，每条在打乱顺序的批次中评分两次。',
        ],
        columns: [
          '模型',
          '评分',
          '严重错误',
        ],
        rows: [
          {
            '模型': 'Rikai 3.3B Alpha',
            '评分': '73.4',
            '严重错误': '2.0%',
          },
          {
            '模型': 'CAT-Translate-7B',
            '评分': '73.4',
            '严重错误': '1.4%',
          },
          {
            '模型': 'CAT-Translate-3.3B',
            '评分': '71.6',
            '严重错误': '2.0%',
          },
          {
            '模型': 'Rikai 1.4B',
            '评分': '66.9',
            '严重错误': '3.8%',
          },
          {
            '模型': 'TranslateGemma 4B',
            '评分': '63.7',
            '严重错误': '5.8%',
          },
        ],
        note: '开发者自报，截至 2026 年 12 月 25 日，PromptQuorum 未复现。模型卡还提到该模型使用了 AI 评分者进行训练。',
        items: [
          '**速度。** 据模型卡，在 M4 Pro 上用 MLX 8 位，Rikai 3.3B Alpha 为每秒 61 个 token，CAT-Translate-7B 为 28 个。',
          '**人工参考译文。** 在 1,550 条测试中，开发者报告其 COMET-22 在对比模型中最高（0.8671），而 BLEU 方面 CAT-Translate-7B 领先。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁用',
        items: [
          '**需要在日语和英语之间翻译的人**，想要一个能离线使用的小体积下载。',
          '**想要 MIT 许可模型的开发者**，可从 Ollama 或 llama.cpp 调用。',
          '**不适合其他语言**，该模型在日英之外没有用处。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**分数。** 均未复现，与其他模型的比较依据的是开发者自己的测试集。',
          '**内存占用。** 模型卡给出了文件大小，但没有运行时内存数据。',
          '**基础模型条款。** 在 Hugging Face 上，CAT-Translate-3.3b 和 Sarashina2.2-3b 同样标注为 MIT；我们没有阅读完整的许可文本。',
          '**其他说法。** 开发者向我们提到了与名为 Index-Translate 2B 的模型的比较，但我们在所阅读的页面上没有找到。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[LibreTranslate](/zh/power-local-llm/libretranslate-review)',
            '平台': 'Mac、Windows、Linux、网页',
            '许可': 'AGPL-3.0',
            '主要区别': '支持多种语言的自托管 API',
          },
          {
            '应用': '[Argos Translate](/zh/power-local-llm/argos-translate-review)',
            '平台': 'Mac、Windows、Linux',
            '许可': 'MIT',
            '主要区别': '支持多种语言对的 Python 库',
          },
          {
            '应用': '[On-Device AI Translator](/zh/power-local-llm/on-device-ai-translator-review)',
            '平台': 'iPhone',
            '许可': '闭源',
            '主要区别': '运行多种翻译模型的 iPhone 应用',
          },
        ],
        note: '以上均未与 Rikai 3.3B 进行对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Rikai 3.3B 需要联网吗？',
            a: '仅在下载文件时需要。据模型卡，下载后无需联网即可使用。',
          },
          {
            q: '该选 Q4_K_M 还是 Q8_0？',
            a: '模型卡把 4 位版本定位为内存紧张时的选择；开发者的分数是在 MLX 8 位上测得的，因此 Q8_0 更接近那一配置。',
          },
          {
            q: '它和 Rikai 的 iPhone 应用是同一个东西吗？',
            a: '不是。该应用是另一款学习日语的产品，本评测只涵盖翻译模型。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Rikai 3.3B Alpha 是一款有前景的小型模型，但只支持日语和英语。它的分数是开发者自己的，且来自与 GGUF 不同的版本；依赖它之前，请先用你自己的文本测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'Hugging Face 上的[主模型卡](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)，阅读于 2026 年 12 月 25 日。',
          '[GGUF 仓库](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)：文件大小与日期，阅读于 2026 年 12 月 25 日。',
          '[rikaillm.com](https://rikaillm.com/) 及其[技术页面](https://rikaillm.com/technology.html)、[隐私政策](https://rikaillm.com/privacy/)和[条款](https://rikaillm.com/terms/)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LibreTranslate 评测](/zh/power-local-llm/libretranslate-review) — 自托管翻译 API。',
          '[Argos Translate 评测](/zh/power-local-llm/argos-translate-review) — 离线翻译库。',
          '[On-Device AI Translator 评测](/zh/power-local-llm/on-device-ai-translator-review) — iPhone 上的翻译。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'مراجعة Rikai 3.3B: الدرجات من نسخة MLX لا من GGUF',
    seoTitle: 'مراجعة Rikai 3.3B: الدرجات من نسخة MLX وليست من GGUF',
    intro: 'Rikai 3.3B Alpha نموذج ترجمة بين اليابانية والإنجليزية بأوزان مرخّصة بترخيص MIT، ينشره مطوّر واحد على [Hugging Face](https://huggingface.co/rikai-translate). يترجم في الاتجاهين دون اتصال، وحجم ملف Q4_K_M هو 2.07 GB. تستند هذه المراجعة إلى بطاقات النموذج وموقع المطوّر التي قُرئت في 25 ديسمبر 2026. لم تشغّل PromptQuorum النموذج، لذا فكل درجة أدناه هي من المطوّر نفسه.',
    metaDescription: 'يترجم Rikai 3.3B Alpha بين اليابانية والإنجليزية دون اتصال (MIT، 2.07 GB). درجة 73.4 من قياس المطوّر نفسه على MLX، وليست لملف GGUF الذي تشغّله في Ollama.',
    twitterDescription: 'مراجعة Rikai 3.3B Alpha: نموذج ترجمة يابانية إنجليزية دون اتصال بحجم 2.07 GB. درجات المطوّر من نسخة MLX لا من GGUF.',
    audience: 'من يترجمون بين اليابانية والإنجليزية ويريدون معرفة ما يقدّمه نموذج Rikai الصغير، وما تقيسه درجاته، وكيف يشغّلونه.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Rikai 3.3B',
    targetKeywords: [
      'rikai 3.3b',
      'نموذج ترجمة rikai',
      'rikai ترجمة يابانية إنجليزية',
      'rikai ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rikai 3.3B Alpha نموذج صغير بترخيص MIT يترجم بين اليابانية والإنجليزية فقط ويعمل دون اتصال.** **قيست درجته الرئيسية 73.4 بنسخة MLX، فاعتبرها حدًا أعلى تقريبيًا لملف GGUF الذي ستشغّله في Ollama.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Rikai 3.3B أفضل من نماذج الترجمة الأكبر؟',
        answer: 'وفق بطاقة النموذج، في اختبار المطوّر الخاص بـ 500 عنصر يتعادل مع CAT-Translate-7B عند 73.4 ويتفوق على TranslateGemma 4B (63.7). كان المقيّم نموذج ذكاء اصطناعي، ويذكر المطوّر أن النموذج دُرّب أيضًا بمقيّم ذكاء اصطناعي، لذا اقرأ الدرجات كإشارة أولى لا كترتيب مستقل.',
        bullets: [
          'اليابانية والإنجليزية فقط، في الاتجاهين.',
          'يعمل عبر Ollama أو llama.cpp أو MLX.',
          'مصنّف ألفا؛ مشروع شخص واحد.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Rikai 3.3B؟',
        anchor: 'what-is-rikai',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا تقول الدرجات',
        anchor: 'scores',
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
            text: 'Rikai 3.3B Alpha نموذج بـ 3.3 مليار معامل يترجم من اليابانية إلى الإنجليزية ومن الإنجليزية إلى اليابانية على حاسوبك الخاص.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل ملفًا واحدًا بحجم نحو 2 GB، وتشغّله بأمر Ollama واحد، وتترجم النصوص دون اتصال بالإنترنت.',
          },
        ],
        items: [
          'الإصدار: 3.3B alpha، وآخر تحديث في 25 ديسمبر 2026، لذا لا ينطبق تحذير المشروع القديم.',
          'الترخيص والسعر: ترخيص MIT، والتنزيل مجاني.',
          'المطوّر: rikai LLC، وهي شركة من ولاية بنسلفانيا بحسب شروط موقعها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة قائمة على المصادر بتاريخ 25 ديسمبر 2026. لم تشغّل PromptQuorum أي شيء، لذا لم تُقيَّم جودة الترجمة ولا السرعة على جهازك.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**الدرجات ليست من ملفك.** وفق بطاقة النموذج، قيست كل الدرجات بنسخة MLX 8-bit وقناع بادئة. تعمل ملفات GGUF بطريقة سببية؛ وفي عيّنة من 50 عنصرًا جاءت بمستوى مقارب (chrF: ‏50.7 لـ Q4_K_M و50.8 لـ MLX 8-bit).',
          '**أحرف مفقودة.** في نسخة GGUF تتحول بعض الكانجي النادرة وبعض الرموز التعبيرية غير الموجودة في المفردات إلى `<unk>` بدل أن تمرّ كما هي.',
          '**حالة ألفا.** الاسم يقول ألفا، والمشروع من عمل شخص واحد؛ وأُنشئ مستودع GGUF في 25 ديسمبر 2026.',
          '**متى يناسب البديل:** اختر [LibreTranslate](/ar/power-local-llm/libretranslate-review) إذا احتجت لغات كثيرة أو خادم API لفريق.',
          '**ما تضيفه هذه الصفحة:** الفجوة بين نسخة الاختبار والملف الذي تنزّله، في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-rikai',
        title: 'ما هو Rikai 3.3B؟',
        content: [
          '**Rikai 3.3B Alpha نموذج للترجمة فقط وليس نموذج محادثة.** وفق البطاقة، هو ضبط دقيق لنموذج CAT-Translate-3.3b من CyberAgent المبني على Sarashina2.2-3b من SB Intuitions، ويغطي اليابانية والإنجليزية في الاتجاهين.',
          'ينشر المطوّر أيضًا نسختي 1.4B و0.8B وتطبيق iPhone منفصلًا لتعلّم اليابانية؛ ولا تتناول هذه المراجعة أيًّا منهما.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**لا يوجد مثبّت؛ تشغّل النموذج بأمر في الطرفية.** ملف Q4_K_M بحجم 2.07 GB مناسب للذاكرة المحدودة، وملف Q8_0 بحجم 3.57 GB هو الخيار الأكبر.',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Ollama',
            'كيفية الحصول عليه': '`ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`',
          },
          {
            'الخيار': 'ملفات النموذج',
            'كيفية الحصول عليه': '[مستودع GGUF على Hugging Face](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)',
          },
          {
            'الخيار': 'MLX والأوزان الكاملة',
            'كيفية الحصول عليه': '[بطاقة النموذج الرئيسية](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)',
          },
          {
            'الخيار': 'الموقع الإلكتروني',
            'كيفية الحصول عليه': '[rikaillm.com](https://rikaillm.com/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[rikaillm.com/privacy](https://rikaillm.com/privacy/)',
          },
        ],
        note: 'أمر Ollama مصدره المطوّر؛ وتعرض بطاقة GGUF مثالًا بلغة Python بدلًا منه. ولا تذكر البطاقات متطلبات الذاكرة.',
      },
      scores: {
        id: 'scores',
        itemHeadings: true,
        title: 'ماذا تقول الدرجات',
        content: [
          '**في اختبار من 500 عنصر لم يُستخدم في التدريب، يمنح مقيّم الذكاء الاصطناعي لدى المطوّر نموذج Rikai 3.3B Alpha الدرجة 73.4 من 100.** تسمّي البطاقة المقيّم Claude Sonnet 5.5، ويُقيَّم كل عنصر مرتين في دفعات مخلوطة.',
        ],
        columns: [
          'النموذج',
          'درجة المقيّم',
          'أخطاء حرجة',
        ],
        rows: [
          {
            'النموذج': 'Rikai 3.3B Alpha',
            'درجة المقيّم': '73.4',
            'أخطاء حرجة': '2.0%',
          },
          {
            'النموذج': 'CAT-Translate-7B',
            'درجة المقيّم': '73.4',
            'أخطاء حرجة': '1.4%',
          },
          {
            'النموذج': 'CAT-Translate-3.3B',
            'درجة المقيّم': '71.6',
            'أخطاء حرجة': '2.0%',
          },
          {
            'النموذج': 'Rikai 1.4B',
            'درجة المقيّم': '66.9',
            'أخطاء حرجة': '3.8%',
          },
          {
            'النموذج': 'TranslateGemma 4B',
            'درجة المقيّم': '63.7',
            'أخطاء حرجة': '5.8%',
          },
        ],
        note: 'أرقام أعلنها المطوّر بتاريخ 25 ديسمبر 2026، ولم تعِد PromptQuorum إنتاجها. وتذكر البطاقة أيضًا أن النموذج دُرّب بمقيّم ذكاء اصطناعي.',
        items: [
          '**السرعة.** تذكر البطاقة 61 رمزًا في الثانية لـ Rikai 3.3B Alpha و28 لـ CAT-Translate-7B على M4 Pro مع MLX 8-bit.',
          '**المراجع البشرية.** في اختبار من 1,550 عنصرًا يذكر المطوّر أفضل COMET-22 بين النماذج المقارَنة (0.8671)، بينما يتصدّر CAT-Translate-7B في BLEU.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يترجمون بين اليابانية والإنجليزية** ويريدون تنزيلًا صغيرًا يعمل دون اتصال.',
          '**المطوّرون الذين يريدون نموذجًا بترخيص MIT** يستدعونه من Ollama أو llama.cpp.',
          '**لا يناسب اللغات الأخرى،** إذ لا يقدّم النموذج فيها شيئًا.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدرجات.** لم يُعَد إنتاج أي منها، وتستند المقارنة مع النماذج الأخرى إلى مجموعة اختبار المطوّر.',
          '**استهلاك الذاكرة.** تذكر البطاقات أحجام الملفات دون الذاكرة المطلوبة أثناء التشغيل.',
          '**شروط النماذج الأساسية.** يُدرج Hugging Face النموذجين CAT-Translate-3.3b وSarashina2.2-3b بترخيص MIT أيضًا؛ ولم نقرأ نصوص التراخيص كاملة.',
          '**ادعاءات أخرى.** ذكر لنا المطوّر مقارنة مع نموذج يُدعى Index-Translate 2B، ولم نجدها في الصفحات التي قرأناها.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[LibreTranslate](/ar/power-local-llm/libretranslate-review)',
            'المنصات': 'Mac وWindows وLinux وويب',
            'الترخيص': 'AGPL-3.0',
            'الفرق الرئيسي': 'واجهة API مستضافة ذاتيًا بلغات كثيرة',
          },
          {
            'التطبيق': '[Argos Translate](/ar/power-local-llm/argos-translate-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'مكتبة Python بأزواج لغات كثيرة',
          },
          {
            'التطبيق': '[On-Device AI Translator](/ar/power-local-llm/on-device-ai-translator-review)',
            'المنصات': 'iPhone',
            'الترخيص': 'مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق iPhone يشغّل عدة نماذج ترجمة',
          },
        ],
        note: 'لم يُختبر أي منها مقابل Rikai 3.3B.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحتاج Rikai 3.3B إلى اتصال بالإنترنت؟',
            a: 'فقط لتنزيل الملف. وتصفه بطاقة النموذج بأنه يعمل دون اتصال تمامًا بعد التنزيل.',
          },
          {
            q: 'أيّ ملف أختار، Q4_K_M أم Q8_0؟',
            a: 'تعدّ البطاقة نسخ 4-bit خيار الذاكرة المحدودة؛ وقد قاس المطوّر درجاته على MLX 8-bit، لذا يقترب Q8_0 أكثر من تلك الإعدادات.',
          },
          {
            q: 'هل هو نفسه تطبيق Rikai على iPhone؟',
            a: 'لا. التطبيق منتج منفصل لدراسة اليابانية؛ وتغطي هذه المراجعة نموذج الترجمة فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Rikai 3.3B Alpha نموذج صغير واعد، لكنه لليابانية والإنجليزية فقط. درجاته من المطوّر نفسه وتأتي من نسخة تختلف عن GGUF؛ فاختبره على نصوصك قبل أن تعتمد عليه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[بطاقة النموذج الرئيسية](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha) على Hugging Face، قُرئت في 25 ديسمبر 2026.',
          '[مستودع GGUF](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF): أحجام الملفات والتواريخ، قُرئت في 25 ديسمبر 2026.',
          '[rikaillm.com](https://rikaillm.com/) مع صفحات [التقنية](https://rikaillm.com/technology.html) و[الخصوصية](https://rikaillm.com/privacy/) و[الشروط](https://rikaillm.com/terms/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — واجهة ترجمة مستضافة ذاتيًا.',
          '[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) — مكتبة ترجمة تعمل دون اتصال.',
          '[مراجعة On-Device AI Translator](/ar/power-local-llm/on-device-ai-translator-review) — الترجمة على iPhone.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Rikai 3.3B 리뷰: 점수는 GGUF가 아닌 MLX 버전 기준',
    seoTitle: 'Rikai 3.3B 리뷰: 점수는 GGUF 아닌 MLX 기준',
    intro: 'Rikai 3.3B Alpha는 MIT 라이선스 가중치로 공개된 일본어-영어 번역 모델로, 개인 개발자가 [Hugging Face](https://huggingface.co/rikai-translate)에 올렸습니다. 오프라인에서 양방향으로 번역하며 Q4_K_M 파일은 2.07 GB입니다. 이 리뷰는 2026년 12월 25일에 확인한 개발자의 모델 카드와 웹사이트를 바탕으로 합니다. PromptQuorum은 모델을 실행하지 않았으므로 아래 모든 점수는 개발자 본인의 수치입니다.',
    metaDescription: 'Rikai 3.3B Alpha는 일본어·영어를 오프라인으로 번역하는 MIT 모델(2.07 GB)입니다. 73.4점은 개발자 측정으로 MLX 기준이며 Ollama의 GGUF 기준이 아닙니다.',
    twitterDescription: 'Rikai 3.3B Alpha 리뷰: 2.07 GB 일본어-영어 오프라인 번역 모델. 개발자의 점수는 GGUF가 아닌 MLX 버전 기준입니다.',
    audience: '일본어와 영어를 번역하며 작은 Rikai 모델이 무엇을 제공하는지, 점수가 무엇을 재는지, 어떻게 실행하는지 알고 싶은 사람.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Rikai 3.3B 리뷰',
    targetKeywords: [
      'rikai 3.3b',
      'rikai 번역 모델',
      'rikai 일본어 영어 번역',
      'rikai ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rikai 3.3B Alpha는 일본어와 영어 사이만 번역하는 MIT 라이선스의 소형 모델이며 오프라인에서 실행됩니다.** **대표 점수 73.4는 MLX 버전으로 측정했으므로, Ollama에서 실행하는 GGUF 파일의 상한 참고치로 보시기 바랍니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Rikai 3.3B는 더 큰 번역 모델보다 나은가요?',
        answer: '모델 카드에 따르면 개발자의 자체 500개 테스트에서 73.4점으로 CAT-Translate-7B와 같고 TranslateGemma 4B(63.7점)보다 높습니다. 채점자는 AI 모델이며, 개발자는 이 모델이 AI 채점자로도 학습되었다고 밝힙니다. 독립적인 순위가 아니라 첫 신호로 읽으시기 바랍니다.',
        bullets: [
          '일본어와 영어만, 양방향.',
          'Ollama, llama.cpp, MLX로 실행.',
          '알파 버전이며 1인 프로젝트.',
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
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Rikai 3.3B란',
        anchor: 'what-is-rikai',
      },
      {
        label: '구하는 방법',
        anchor: 'get-it',
      },
      {
        label: '점수가 말해 주는 것',
        anchor: 'scores',
      },
      {
        label: '이런 분께 적합',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 것',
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
            text: 'Rikai 3.3B Alpha는 33억 개 파라미터로 일본어를 영어로, 영어를 일본어로 내 컴퓨터에서 번역하는 모델입니다.',
          },
          {
            type: 'plain-terms',
            text: '약 2 GB 파일 하나를 내려받아 Ollama 명령 한 줄로 실행하면 인터넷 없이 텍스트를 번역할 수 있습니다.',
          },
        ],
        items: [
          '버전: 3.3B alpha. 마지막 업데이트가 2026년 12월 25일이므로 오래된 프로젝트 경고는 해당되지 않습니다.',
          '라이선스와 가격: MIT 라이선스, 무료 다운로드.',
          '개발사: rikai LLC. 웹사이트 이용약관상 펜실베이니아주 회사입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 기준 자료 기반 리뷰입니다. PromptQuorum은 아무것도 실행하지 않았으므로 사용 중인 컴퓨터에서의 번역 품질과 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**점수는 내려받는 파일의 결과가 아닙니다.** 모델 카드에 따르면 모든 점수는 MLX 8비트와 프리픽스 마스크로 측정되었습니다. GGUF 파일은 인과적 방식으로 실행되며, 50개 샘플에서는 거의 비슷했습니다(chrF: Q4_K_M 50.7, MLX 8비트 50.8).',
          '**누락 문자.** GGUF 버전에서는 어휘에 없는 희귀 한자와 일부 이모지가 그대로 전달되지 않고 `<unk>`로 바뀝니다.',
          '**알파 상태.** 이름 그대로 알파이며 개발자 한 사람의 작업입니다. GGUF 저장소는 2026년 12월 25일에 만들어졌습니다.',
          '**대안이 맞는 경우:** 여러 언어나 팀용 API 서버가 필요하면 [LibreTranslate](/ko/power-local-llm/libretranslate-review)를 선택하십시오.',
          '**이 페이지가 더하는 것:** 벤치마크 빌드와 실제 다운로드 사이의 차이를 한곳에 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-rikai',
        title: 'Rikai 3.3B란',
        content: [
          '**Rikai 3.3B Alpha는 번역 전용 모델이며 대화형 모델이 아닙니다.** 모델 카드에 따르면 SB Intuitions의 Sarashina2.2-3b를 바탕으로 한 CyberAgent의 CAT-Translate-3.3b를 미세 조정한 모델이며, 일본어와 영어를 양방향으로 다룹니다.',
          '개발자는 1.4B와 0.8B 버전, 그리고 별도의 iPhone 학습 앱도 공개하지만 이 리뷰에서는 다루지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**설치 프로그램은 없고 터미널 명령으로 모델을 실행합니다.** 메모리가 부족하면 2.07 GB의 Q4_K_M, 더 큰 선택지는 3.57 GB의 Q8_0입니다.',
        ],
        columns: [
          '선택지',
          '구하는 방법',
        ],
        rows: [
          {
            '선택지': 'Ollama',
            '구하는 방법': '`ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`',
          },
          {
            '선택지': '모델 파일',
            '구하는 방법': '[Hugging Face GGUF 저장소](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF)',
          },
          {
            '선택지': 'MLX와 전체 가중치',
            '구하는 방법': '[메인 모델 카드](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha)',
          },
          {
            '선택지': '웹사이트',
            '구하는 방법': '[rikaillm.com](https://rikaillm.com/)',
          },
          {
            '선택지': '개인정보 처리방침',
            '구하는 방법': '[rikaillm.com/privacy](https://rikaillm.com/privacy/)',
          },
        ],
        note: 'Ollama 명령은 개발자가 제공한 것이며, GGUF 카드에는 대신 Python 예제가 있습니다. 카드에는 필요 메모리가 명시되어 있지 않습니다.',
      },
      scores: {
        id: 'scores',
        itemHeadings: true,
        title: '점수가 말해 주는 것',
        content: [
          '**학습에 쓰이지 않은 500개 테스트에서 개발자의 AI 채점자는 Rikai 3.3B Alpha에 100점 만점에 73.4점을 주었습니다.** 카드는 채점자를 Claude Sonnet 5.5로 밝히며, 각 항목을 순서를 섞은 묶음에서 두 번 채점합니다.',
        ],
        columns: [
          '모델',
          '채점 점수',
          '치명적 오류',
        ],
        rows: [
          {
            '모델': 'Rikai 3.3B Alpha',
            '채점 점수': '73.4',
            '치명적 오류': '2.0%',
          },
          {
            '모델': 'CAT-Translate-7B',
            '채점 점수': '73.4',
            '치명적 오류': '1.4%',
          },
          {
            '모델': 'CAT-Translate-3.3B',
            '채점 점수': '71.6',
            '치명적 오류': '2.0%',
          },
          {
            '모델': 'Rikai 1.4B',
            '채점 점수': '66.9',
            '치명적 오류': '3.8%',
          },
          {
            '모델': 'TranslateGemma 4B',
            '채점 점수': '63.7',
            '치명적 오류': '5.8%',
          },
        ],
        note: '2026년 12월 25일 기준 개발자 자체 보고이며 PromptQuorum이 재현하지 않았습니다. 카드에는 이 모델이 AI 채점자로도 학습되었다고 적혀 있습니다.',
        items: [
          '**속도.** 카드에 따르면 M4 Pro의 MLX 8비트에서 Rikai 3.3B Alpha는 초당 61토큰, CAT-Translate-7B는 28토큰입니다.',
          '**사람 참조 번역.** 1,550개 테스트에서 개발자는 비교 모델 중 가장 높은 COMET-22(0.8671)를 보고하며, BLEU는 CAT-Translate-7B가 앞섭니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합',
        items: [
          '**일본어와 영어를 번역하는 분**으로, 오프라인에서 작동하는 작은 다운로드를 원하는 경우.',
          '**MIT 라이선스 모델을 원하는 개발자**로, Ollama나 llama.cpp에서 호출하려는 경우.',
          '**한국어를 포함한 다른 언어에는 맞지 않습니다.** 카드에 표기된 지원 언어는 일본어와 영어뿐입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**점수.** 재현한 것이 없으며, 다른 모델과의 비교는 개발자의 테스트 세트에 근거합니다.',
          '**메모리 사용량.** 카드에는 파일 크기만 있고 실행 시 메모리 수치는 없습니다.',
          '**기반 모델의 조건.** Hugging Face에서 CAT-Translate-3.3b와 Sarashina2.2-3b도 MIT로 표시되어 있습니다. 라이선스 전문은 읽지 않았습니다.',
          '**기타 주장.** 개발자가 Index-Translate 2B라는 모델과의 비교를 언급했지만, 확인한 페이지에서는 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[LibreTranslate](/ko/power-local-llm/libretranslate-review)',
            '플랫폼': 'Mac, Windows, Linux, 웹',
            '라이선스': 'AGPL-3.0',
            '주요 차이': '여러 언어를 지원하는 자체 호스팅 API',
          },
          {
            '앱': '[Argos Translate](/ko/power-local-llm/argos-translate-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '주요 차이': '많은 언어 쌍을 다루는 Python 라이브러리',
          },
          {
            '앱': '[On-Device AI Translator](/ko/power-local-llm/on-device-ai-translator-review)',
            '플랫폼': 'iPhone',
            '라이선스': '비공개 소스',
            '주요 차이': '여러 번역 모델을 실행하는 iPhone 앱',
          },
        ],
        note: '이 중 어느 것도 Rikai 3.3B와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Rikai 3.3B에 인터넷 연결이 필요한가요?',
            a: '파일을 내려받을 때만 필요합니다. 모델 카드는 내려받은 뒤에는 완전히 오프라인으로 동작한다고 설명합니다.',
          },
          {
            q: 'Q4_K_M과 Q8_0 중 무엇을 골라야 하나요?',
            a: '카드는 4비트 빌드를 메모리가 부족할 때의 선택지로 설명합니다. 개발자가 MLX 8비트로 점수를 측정했으므로 Q8_0이 그 설정에 더 가깝습니다.',
          },
          {
            q: 'iPhone 앱 Rikai와 같은 것인가요?',
            a: '아닙니다. 앱은 일본어 학습용 별도 제품이며, 이 리뷰는 번역 모델만 다룹니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Rikai 3.3B Alpha는 유망한 소형 모델이지만 일본어와 영어 전용입니다. 점수는 개발자 본인의 것이며 GGUF와 다른 빌드에서 측정되었습니다. 의존하기 전에 직접 쓰는 텍스트로 먼저 시험해 보시기 바랍니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Hugging Face의 [메인 모델 카드](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha), 2026년 12월 25일 확인.',
          '[GGUF 저장소](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF): 파일 크기와 날짜, 2026년 12월 25일 확인.',
          '[rikaillm.com](https://rikaillm.com/)의 [기술](https://rikaillm.com/technology.html), [개인정보](https://rikaillm.com/privacy/), [약관](https://rikaillm.com/terms/) 페이지.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 자체 호스팅 번역 API.',
          '[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) — 오프라인 번역 라이브러리.',
          '[On-Device AI Translator 리뷰](/ko/power-local-llm/on-device-ai-translator-review) — iPhone에서의 번역.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
