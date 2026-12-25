// AudioToText Review: pip Installs on Every Start by Default
// Slug: audiototext-review
// Companion to: vibe-transcribe-review, buzz-captions-review, transcriptionsuite-review, whisper-cpp-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/carleslc/AudioToText (README, audiototext.py, notebook, commit history,
// file list: no LICENSE, no releases/tags) and carleslc.me/AudioToText. Free software; OpenAI API / DeepL costs are vendor-billed and not quoted.
// Last upstream update 2026-10-07 (no stale warning). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    originalSource: 'https://carleslc.me/AudioToText/',
    nugget: {
      angle: 'pip installs on every start',
      fact: 'audiototext.py upgrades pip and installs its pinned packages on every start unless --skip-install is passed; outside a virtual environment it uses --user.',
      sourceUrl: 'https://github.com/carleslc/AudioToText/blob/master/audiototext.py',
      readDate: '2026-12-25',
    },
    theme: 'Voice, Speech & Multimodal',
    title: 'AudioToText Review: pip Installs on Every Start by Default',
    seoTitle: 'AudioToText Review: pip Installs on Every Start by Default',
    intro: '[AudioToText](https://carleslc.me/AudioToText/) is a free Python script and notebook by Carlos Lázaro Costa (GitHub: Carleslc) that transcribes audio with OpenAI\'s Whisper models and can translate the result. It runs on your own computer or on Google Colab. This review is based on the project\'s README, source code and commit history, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'AudioToText transcribes with Whisper on your PC or Google Colab. By default its script installs packages each start, and the repo has no licence file.',
    twitterDescription: 'AudioToText review: Whisper transcripts from a script or notebook. Check what it installs, where your audio goes and the missing licence file.',
    audience: 'People who want free transcripts or subtitles from recordings and need to know what the AudioToText script installs, what runs locally and what the project leaves unstated.',
    readTime: '4 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AudioToText review',
    targetKeywords: [
      'audiototext review',
      'audiototext carleslc',
      'audiototext whisper',
      'audiototext colab',
      'audiototext local install',
      'whisper transcription script',
      'audio to text local ai',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**AudioToText runs Whisper on your own computer or in Google Colab, and its script installs or upgrades Python packages every time it starts unless you pass --skip-install.** **Give it its own virtual environment.**',
    quickAnswerTop: {
      en: {
        question: 'Does AudioToText run locally?',
        answer: 'Yes, with the command-line script or Jupyter on your own machine. The Colab button in the README is a different route: there the code runs on a Google cloud graphics card and your audio is uploaded to it.',
        bullets: [
          'Saves results as TXT, VTT, SRT, TSV and JSON.',
          'Whisper itself translates into English only.',
          'The default model is small.',
          'Long recordings are cut at silences into parts of up to 30 minutes.',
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
        label: 'Before You Install AudioToText',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is AudioToText?',
        anchor: 'what-is-audiototext',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Models, Speed and Options',
        anchor: 'key-features',
      },
      {
        label: 'Where Your Audio Goes',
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
            text: 'AudioToText is a free wrapper around Whisper that turns audio files into text and subtitle files.',
          },
          {
            type: 'plain-terms',
            text: 'You give it a recording and it writes out what was said, on your own machine or on a borrowed Google graphics card.',
          },
        ],
        items: [
          'Maintenance: the last update is dated 7 October 2026, so no stale-project warning applies; no version numbers are published.',
          'Licence: no LICENSE file was found in the repository.',
          'Interface: a script and a notebook, with no desktop app window.',
          'Price: the code is free; the optional OpenAI and DeepL services have their own terms and billing.',
          'Maker: Carlos Lázaro Costa, a software engineer in Barcelona per his GitHub profile.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the README, the script and the GitHub commit history, read on 25 December 2026. PromptQuorum has not installed or run AudioToText.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install AudioToText',
        content: '**Know what the script does to your Python setup before you run it.**',
        items: [
          'What a quick look does not show: the [script](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) upgrades pip and installs a fixed set of packages, PyTorch among them; outside a virtual environment they go into your user folder.',
          'Known limit: if ffmpeg is missing, the script tries apt install on Ubuntu and otherwise stops with a download link.',
          'Be careful: we found no licence statement, so terms for reuse or redistribution are not stated.',
          'Alternatives: [Vibe](/power-local-llm/vibe-transcribe-review), [Buzz](/power-local-llm/buzz-captions-review) or [TranscriptionSuite](/power-local-llm/transcriptionsuite-review) if you want a window instead of a terminal.',
          'What this page adds: the install behaviour, the cloud routes and the licence gap in one place.',
        ],
      },
      overview: {
        id: 'what-is-audiototext',
        title: 'What Is AudioToText?',
        content: [
          '**AudioToText is a notebook (AudioToText.ipynb) and a matching script (audiototext.py) built around OpenAI\'s Whisper speech-recognition models.** You either transcribe in the spoken language or translate into English.',
          'The [repository](https://github.com/carleslc/AudioToText) has no releases or tags. Its latest commits added Whisper on the Apple Silicon GPU through MLX and fixed the dependency installation.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**AudioToText comes from GitHub: there is no installer and no store app.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Local script',
            'How to get it': 'Clone the repo, add Python and ffmpeg, run audiototext.py',
          },
          {
            Option: 'Jupyter',
            'How to get it': 'Open AudioToText.ipynb in Jupyter Notebook or JupyterLab',
          },
          {
            Option: 'Google Colab',
            'How to get it': '[Open the notebook in Colab](https://colab.research.google.com/github/Carleslc/AudioToText/blob/master/AudioToText.ipynb) (cloud, not local)',
          },
          {
            Option: 'Website',
            'How to get it': '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/carleslc/AudioToText](https://github.com/carleslc/AudioToText)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'None found',
          },
        ],
        note: 'A terminal or notebook environment is required. The repository names Python 3.12 in its .python-version file. Add --skip-install on later runs to stop the package step.',
      },
      features: {
        id: 'key-features',
        title: 'Models, Speed and Options',
        content: [
          '**Everything below comes from the README or the script; none of it has been tested.**',
        ],
        items: [
          '**Model sizes.** tiny, base, small, medium, large and turbo; for translation the script replaces turbo with large.',
          '**Apple Silicon.** The open-source models run on the GPU through MLX. The maker reports 18 seconds instead of 81 on the CPU for a 2.5-minute file with turbo on an M4 Pro.',
          '**Other hardware.** An NVIDIA GPU is used through CUDA when PyTorch finds one; otherwise the CPU does the work, much more slowly.',
          '**Accuracy helpers.** You can set the source language with --language and pass context with --prompt.',
          '**Recording and speakers.** The notebook has an optional microphone recording step; speaker labels are not described.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Where Your Audio Goes',
        content: [
          '**With the open-source models on your own machine, transcription happens there.** Packages and model files still come from the internet: Whisper models are cached in ~/.cache/whisper, and on Apple Silicon the MLX versions come from Hugging Face.',
          'Two options send data out. With --api_key the audio goes to OpenAI\'s Whisper API, which OpenAI bills. With a DeepL key the transcript text goes to DeepL for translation; the README mentions a free quota of 500,000 characters per month.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These statements describe the code as published. PromptQuorum has not inspected any network traffic.',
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
            App: '[Vibe](/power-local-llm/vibe-transcribe-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Desktop app with speaker labels and a local HTTP API',
          },
          {
            App: '[Buzz](/power-local-llm/buzz-captions-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Desktop app: transcribes, translates, exports subtitles',
          },
          {
            App: '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Desktop app with live transcription and speaker diarization',
          },
        ],
        note: 'Facts from each app\'s PromptQuorum entry; none was tested against AudioToText.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can AudioToText translate into German or French?',
            a: 'Not with Whisper, which only translates into English. For other target languages the script can send the transcript to DeepL with your own key.',
          },
          {
            q: 'Do I need a GPU for AudioToText?',
            a: 'No. The README says CPU runs work but are much slower, and suggests smaller models, Colab or the API without a capable GPU.',
          },
          {
            q: 'Which files does AudioToText accept?',
            a: 'The script says almost any audio or video format works; ffmpeg has to be installed.',
          },
          {
            q: 'Is AudioToText still maintained?',
            a: 'Before the October commits, the project was changed in June and July 2026; whether that pace continues is not announced.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AudioToText is a small way to get Whisper transcripts and subtitles if you already work in a terminal or Jupyter. Its weak points are practical rather than about the model: no app window, no version numbers, no licence file and a script that touches your Python packages unless told otherwise. Choose a desktop app if any of that bothers you.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/carleslc/AudioToText#readme) — features, local installation and command options, read 25 December 2026.',
          '[audiototext.py](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) — package installation, device selection and API calls, read 25 December 2026.',
          '[Commit history](https://github.com/carleslc/AudioToText/commits/master) — last update 7 October 2026, read 25 December 2026.',
          '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/) — project page, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Vibe](/power-local-llm/vibe-transcribe-review) — a desktop transcription app with a local API.',
          '[Buzz](/power-local-llm/buzz-captions-review) — offline transcription and subtitles in a desktop app.',
          '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review) — local speech-to-text with speaker diarization.',
          '[whisper.cpp](/power-local-llm/whisper-cpp-review) — the C/C++ Whisper engine for building your own setup.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'AudioToText Review: pip Installs on Every Start by Default',
      description: 'AudioToText transcribes with Whisper on your PC or Google Colab. By default its script installs packages each start, and the repo has no licence file.',
      url: 'https://www.promptquorum.com/power-local-llm/audiototext-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'People who want to transcribe audio with Whisper on their own computer',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'AudioToText',
          url: 'https://carleslc.me/AudioToText/',
          operatingSystem: 'macOS, Windows, Linux',
          applicationCategory: 'MultimediaApplication',
        },
        {
          '@type': 'Thing',
          name: 'Speech-to-text',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/audiototext-review',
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
          name: 'AudioToText Review',
          item: 'https://www.promptquorum.com/power-local-llm/audiototext-review',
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
    title: 'AudioToText Test-Check: installiert standardmäßig per pip',
    seoTitle: 'AudioToText Test-Check: installiert standardmäßig per pip',
    intro: '[AudioToText](https://carleslc.me/AudioToText/) ist ein kostenloses Python-Skript samt Notebook von Carlos Lázaro Costa (GitHub: Carleslc), das Audio mit den Whisper-Modellen von OpenAI transkribiert und das Ergebnis übersetzen kann. Es läuft auf Ihrem Rechner oder in Google Colab. Grundlage sind README, Quellcode und Commit-Verlauf, gelesen am 25. Dezember 2026; PromptQuorum hat das Werkzeug weder installiert noch getestet.',
    metaDescription: 'AudioToText transkribiert mit Whisper auf dem PC oder in Google Colab. Sein Skript installiert standardmäßig Pakete, eine Lizenzdatei fehlt.',
    twitterDescription: 'AudioToText im Check: Whisper-Transkripte per Skript oder Notebook. Was installiert wird, wohin Ihr Audio geht und dass eine Lizenzdatei fehlt.',
    audience: 'Alle, die kostenlose Transkripte oder Untertitel aus Aufnahmen brauchen und wissen möchten, was das Skript installiert, was lokal läuft und was das Projekt offenlässt.',
    readTime: '4 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AudioToText Erfahrungen',
    targetKeywords: [
      'audiototext erfahrungen',
      'audiototext carleslc',
      'audiototext whisper',
      'audiototext colab',
      'audiototext lokal installieren',
      'whisper transkription skript',
      'audio in text lokale ki',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**AudioToText führt Whisper auf Ihrem Rechner oder in Google Colab aus, und das Skript installiert oder aktualisiert bei jedem Start Python-Pakete, sofern Sie nicht --skip-install angeben.** **Richten Sie dafür eine eigene virtuelle Umgebung ein.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft AudioToText lokal?',
        answer: 'Ja, mit dem Kommandozeilenskript oder mit Jupyter auf Ihrem Rechner. Der Colab-Button in der README ist ein anderer Weg: Dort läuft der Code auf einer Grafikkarte in der Google-Cloud, und Ihre Aufnahme wird dorthin hochgeladen.',
        bullets: [
          'Speichert Ergebnisse als TXT, VTT, SRT, TSV und JSON.',
          'Whisper selbst übersetzt nur ins Englische.',
          'Voreingestellt ist das Modell small.',
          'Lange Aufnahmen werden an Sprechpausen in Teile von höchstens 30 Minuten zerlegt.',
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
        label: 'Bevor Sie AudioToText installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist AudioToText?',
        anchor: 'what-is-audiototext',
      },
      {
        label: 'Herunterladen',
        anchor: 'get-it',
      },
      {
        label: 'Modelle, Tempo und Optionen',
        anchor: 'key-features',
      },
      {
        label: 'Wohin Ihr Audio geht',
        anchor: 'privacy',
      },
      {
        label: 'Alternativen im Vergleich',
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
            text: 'AudioToText ist eine kostenlose Hülle um Whisper, die aus Audiodateien Text- und Untertiteldateien macht.',
          },
          {
            type: 'plain-terms',
            text: 'Sie geben eine Aufnahme hinein und erhalten das Gesprochene als Text, vom eigenen Rechner oder von einer geliehenen Google-Grafikkarte.',
          },
        ],
        items: [
          'Pflege: Die letzte Aktualisierung stammt vom 7. Oktober 2026, daher gilt keine Inaktivitätswarnung; Versionsnummern gibt es nicht.',
          'Lizenz: Im Repository wurde keine LICENSE-Datei gefunden.',
          'Bedienung: Skript und Notebook, kein Programmfenster.',
          'Preis: Der Code ist kostenlos; die optionalen Dienste von OpenAI und DeepL haben eigene Bedingungen und Abrechnung.',
          'Urheber: Carlos Lázaro Costa, laut GitHub-Profil Softwareentwickler in Barcelona.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind README, Skript und Commit-Verlauf auf GitHub, gelesen am 25. Dezember 2026. PromptQuorum hat AudioToText nicht installiert oder ausgeführt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie AudioToText installieren',
        content: '**Sie sollten wissen, was das Skript mit Ihrer Python-Installation macht.**',
        items: [
          'Was man nicht sofort sieht: Das [Skript](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) aktualisiert pip und installiert einen festen Satz Pakete, darunter PyTorch; außerhalb einer virtuellen Umgebung landen sie in Ihrem Benutzerordner.',
          'Bekannte Grenze: Fehlt ffmpeg, versucht das Skript unter Ubuntu apt install und bricht sonst mit einem Download-Link ab.',
          'Vorsicht: Wir haben keine Lizenzangabe gefunden; Bedingungen für Weiternutzung oder Weitergabe sind also nicht genannt.',
          'Alternativen: [Vibe](/de/power-local-llm/vibe-transcribe-review), [Buzz](/de/power-local-llm/buzz-captions-review) oder [TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review), wenn Sie ein Programmfenster statt eines Terminals möchten.',
          'Was diese Seite ergänzt: Installationsverhalten, Cloud-Wege und die fehlende Lizenz an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-audiototext',
        title: 'Was ist AudioToText?',
        content: [
          '**AudioToText ist ein Notebook (AudioToText.ipynb) und ein passendes Skript (audiototext.py) rund um die Spracherkennungsmodelle Whisper von OpenAI.** Sie transkribieren entweder in der gesprochenen Sprache oder übersetzen ins Englische.',
          'Das [Repository](https://github.com/carleslc/AudioToText) hat weder Releases noch Tags. Die neuesten Commits ergänzen Whisper auf der GPU von Apple Silicon über MLX und reparieren die Installation der Abhängigkeiten.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Herunterladen',
        content: [
          '**AudioToText kommt von GitHub: Es gibt weder Installer noch Store-App.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Lokales Skript',
            'So bekommen Sie es': 'Repo klonen, Python und ffmpeg, audiototext.py starten',
          },
          {
            Option: 'Jupyter',
            'So bekommen Sie es': 'AudioToText.ipynb in Jupyter oder JupyterLab öffnen',
          },
          {
            Option: 'Google Colab',
            'So bekommen Sie es': '[Notebook in Colab öffnen](https://colab.research.google.com/github/Carleslc/AudioToText/blob/master/AudioToText.ipynb) (Cloud, nicht lokal)',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/carleslc/AudioToText](https://github.com/carleslc/AudioToText)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie es': 'Keine gefunden',
          },
        ],
        note: 'Sie brauchen ein Terminal oder eine Notebook-Umgebung. Die Datei .python-version im Repository nennt Python 3.12. Mit --skip-install entfällt bei späteren Läufen der Paketschritt.',
      },
      features: {
        id: 'key-features',
        title: 'Modelle, Tempo und Optionen',
        content: [
          '**Alles Folgende stammt aus README oder Skript und wurde nicht getestet.**',
        ],
        items: [
          '**Modellgrößen.** tiny, base, small, medium, large und turbo; zum Übersetzen ersetzt das Skript turbo durch large.',
          '**Apple Silicon.** Die Open-Source-Modelle laufen über MLX auf der GPU. Laut Entwickler dauert eine 2,5-Minuten-Datei mit turbo auf einem M4 Pro 18 statt 81 Sekunden auf der CPU.',
          '**Andere Hardware.** Findet PyTorch eine NVIDIA-GPU, wird sie über CUDA genutzt; sonst rechnet deutlich langsamer die CPU.',
          '**Hilfen für die Genauigkeit.** Mit --language legen Sie die Ausgangssprache fest, mit --prompt geben Sie Kontext mit.',
          '**Aufnahme und Sprecher.** Das Notebook hat einen optionalen Schritt zur Mikrofonaufnahme; Sprecherkennzeichnung wird nicht beschrieben.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Wohin Ihr Audio geht',
        content: [
          '**Mit den Open-Source-Modellen auf dem eigenen Rechner findet die Transkription dort statt.** Pakete und Modelldateien kommen trotzdem aus dem Netz: Whisper-Modelle liegen in ~/.cache/whisper, auf Apple Silicon stammen die MLX-Fassungen von Hugging Face.',
          'Zwei Optionen senden Daten nach außen. Mit --api_key geht die Audiodatei an die Whisper-API von OpenAI, die OpenAI abrechnet. Mit einem DeepL-Schlüssel geht der Transkripttext zur Übersetzung an DeepL; die README nennt ein Freikontingent von 500.000 Zeichen im Monat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Angaben beschreiben den veröffentlichten Code. PromptQuorum hat keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Vibe](/de/power-local-llm/vibe-transcribe-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Desktop-App mit Sprecherkennzeichnung und lokaler HTTP-API',
          },
          {
            App: '[Buzz](/de/power-local-llm/buzz-captions-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Desktop-App: Transkript, Übersetzung, Untertitel',
          },
          {
            App: '[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            'Wichtigster Unterschied': 'Desktop-App mit Live-Transkript und Sprechertrennung',
          },
        ],
        note: 'Angaben aus den jeweiligen PromptQuorum-Einträgen; nichts davon wurde gegen AudioToText getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann AudioToText ins Deutsche übersetzen?',
            a: 'Nicht mit Whisper, das nur ins Englische übersetzt. Für andere Zielsprachen kann das Skript das Transkript mit Ihrem eigenen Schlüssel an DeepL schicken.',
          },
          {
            q: 'Brauche ich für AudioToText eine GPU?',
            a: 'Nein. Laut README läuft es auf der CPU, aber deutlich langsamer; ohne passende GPU werden kleinere Modelle, Colab oder die API empfohlen.',
          },
          {
            q: 'Welche Dateien nimmt AudioToText an?',
            a: 'Laut Skript fast jedes Audio- oder Videoformat; ffmpeg muss installiert sein.',
          },
          {
            q: 'Wird AudioToText noch gepflegt?',
            a: 'Vor den Commits im Oktober gab es Änderungen im Juni und Juli 2026; ob es in diesem Takt weitergeht, ist nicht angekündigt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'AudioToText ist ein schlanker Weg zu Whisper-Transkripten und Untertiteln, wenn Sie ohnehin mit Terminal oder Jupyter arbeiten. Die Schwächen sind praktischer Art und betreffen nicht das Modell: kein Programmfenster, keine Versionsnummern, keine Lizenzdatei und ein Skript, das ohne Gegenangabe Ihre Python-Pakete anfasst. Wenn Sie das stört, nehmen Sie eine Desktop-App.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README](https://github.com/carleslc/AudioToText#readme) — Funktionen, lokale Installation und Optionen, gelesen am 25. Dezember 2026.',
          '[audiototext.py](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) — Paketinstallation, Gerätewahl und API-Aufrufe, gelesen am 25. Dezember 2026.',
          '[Commit-Verlauf](https://github.com/carleslc/AudioToText/commits/master) — letzte Aktualisierung am 7. Oktober 2026, gelesen am 25. Dezember 2026.',
          '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/) — Projektseite, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Vibe](/de/power-local-llm/vibe-transcribe-review) — Desktop-App zur Transkription mit lokaler API.',
          '[Buzz](/de/power-local-llm/buzz-captions-review) — Offline-Transkription und Untertitel als Desktop-App.',
          '[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review) — lokale Spracherkennung mit Sprecherunterscheidung.',
          '[whisper.cpp](/de/power-local-llm/whisper-cpp-review) — die Whisper-Engine in C/C++ für eigene Lösungen.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'AudioToText : par défaut, pip tourne à chaque lancement',
    seoTitle: 'AudioToText : par défaut, pip tourne à chaque lancement',
    intro: '[AudioToText](https://carleslc.me/AudioToText/) est un script Python gratuit, accompagné d’un notebook, de Carlos Lázaro Costa (GitHub : Carleslc). Il transcrit l’audio avec les modèles Whisper d’OpenAI et peut traduire le résultat, sur votre ordinateur ou dans Google Colab. Cette fiche repose sur le README, le code source et l’historique des commits, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'AudioToText transcrit avec Whisper sur votre PC ou dans Google Colab. Par défaut, son script installe des paquets et aucune licence n’est jointe.',
    twitterDescription: 'Avis AudioToText : transcriptions Whisper par script ou notebook. Ce qu’il installe, où part votre audio et la licence absente.',
    audience: 'Les personnes qui veulent des transcriptions ou des sous-titres gratuits et doivent savoir ce que le script installe, ce qui tourne en local et ce que le projet ne précise pas.',
    readTime: '4 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis AudioToText',
    targetKeywords: [
      'avis audiototext',
      'audiototext carleslc',
      'audiototext whisper',
      'audiototext colab',
      'installer audiototext en local',
      'script de transcription whisper',
      'audio en texte ia locale',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**AudioToText exécute Whisper sur votre ordinateur ou dans Google Colab, et son script installe ou met à jour des paquets Python à chaque lancement, sauf si vous ajoutez --skip-install.** **Réservez-lui un environnement virtuel.**',
    quickAnswerTop: {
      fr: {
        question: 'AudioToText fonctionne-t-il en local ?',
        answer: 'Oui, avec le script en ligne de commande ou avec Jupyter sur votre machine. Le bouton Colab du README est une autre voie : le code s’exécute alors sur une carte graphique du cloud de Google et votre audio y est envoyé.',
        bullets: [
          'Enregistre les résultats en TXT, VTT, SRT, TSV et JSON.',
          'Whisper seul ne traduit que vers l’anglais.',
          'Le modèle par défaut est small.',
          'Les longs enregistrements sont découpés aux silences en parties de 30 minutes au plus.',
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
        label: 'Avant d’installer AudioToText',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’AudioToText ?',
        anchor: 'what-is-audiototext',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Modèles, vitesse et options',
        anchor: 'key-features',
      },
      {
        label: 'Où part votre audio',
        anchor: 'privacy',
      },
      {
        label: 'Alternatives et concurrents',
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
            text: 'AudioToText est une surcouche gratuite de Whisper qui transforme des fichiers audio en texte et en sous-titres.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lui donnez un enregistrement et il écrit ce qui a été dit, sur votre machine ou sur une carte graphique prêtée par Google.',
          },
        ],
        items: [
          'Maintenance : la dernière mise à jour date du 7 octobre 2026, aucun avertissement d’inactivité ne s’applique ; aucun numéro de version n’est publié.',
          'Licence : aucun fichier LICENSE trouvé dans le dépôt.',
          'Interface : un script et un notebook, sans fenêtre d’application.',
          'Prix : le code est gratuit ; les services optionnels d’OpenAI et de DeepL ont leurs propres conditions et facturation.',
          'Auteur : Carlos Lázaro Costa, ingénieur logiciel à Barcelone selon son profil GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette fiche repose sur le README, le script et l’historique des commits sur GitHub, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni exécuté AudioToText.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer AudioToText',
        content: '**Mieux vaut savoir ce que le script fait à votre installation Python.**',
        items: [
          'Ce qui ne se voit pas d’emblée : le [script](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) met pip à jour et installe une liste fixe de paquets, dont PyTorch ; hors environnement virtuel, ils vont dans votre dossier utilisateur.',
          'Limite connue : si ffmpeg manque, le script tente apt install sous Ubuntu et sinon s’arrête avec un lien de téléchargement.',
          'Prudence : nous n’avons trouvé aucune mention de licence, les conditions de réutilisation ou de redistribution ne sont donc pas indiquées.',
          'Alternatives : [Vibe](/fr/power-local-llm/vibe-transcribe-review), [Buzz](/fr/power-local-llm/buzz-captions-review) ou [TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) si vous préférez une fenêtre à un terminal.',
          'Ce que cette page ajoute : le comportement d’installation, les voies cloud et l’absence de licence au même endroit.',
        ],
      },
      overview: {
        id: 'what-is-audiototext',
        title: 'Qu’est-ce qu’AudioToText ?',
        content: [
          '**AudioToText est un notebook (AudioToText.ipynb) et un script équivalent (audiototext.py) bâtis sur les modèles de reconnaissance vocale Whisper d’OpenAI.** Vous transcrivez dans la langue parlée ou traduisez vers l’anglais.',
          'Le [dépôt](https://github.com/carleslc/AudioToText) ne propose ni versions publiées ni tags. Les derniers commits ajoutent Whisper sur le GPU Apple Silicon via MLX et corrigent l’installation des dépendances.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**AudioToText se récupère sur GitHub : ni installateur ni application de boutique.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Script local',
            'Comment l’obtenir': 'Cloner, installer Python et ffmpeg, lancer audiototext.py',
          },
          {
            Option: 'Jupyter',
            'Comment l’obtenir': 'Ouvrir AudioToText.ipynb dans Jupyter ou JupyterLab',
          },
          {
            Option: 'Google Colab',
            'Comment l’obtenir': '[Ouvrir le notebook dans Colab](https://colab.research.google.com/github/Carleslc/AudioToText/blob/master/AudioToText.ipynb) (cloud, pas en local)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/carleslc/AudioToText](https://github.com/carleslc/AudioToText)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucune trouvée',
          },
        ],
        note: 'Un terminal ou un environnement notebook est nécessaire. Le fichier .python-version du dépôt indique Python 3.12. Ajoutez --skip-install ensuite pour éviter l’étape des paquets.',
      },
      features: {
        id: 'key-features',
        title: 'Modèles, vitesse et options',
        content: [
          '**Tout ce qui suit vient du README ou du script et n’a pas été testé.**',
        ],
        items: [
          '**Tailles de modèle.** tiny, base, small, medium, large et turbo ; pour la traduction, le script remplace turbo par large.',
          '**Apple Silicon.** Les modèles open source tournent sur le GPU via MLX. L’auteur annonce 18 secondes au lieu de 81 sur CPU pour un fichier de 2,5 minutes avec turbo sur un M4 Pro.',
          '**Autre matériel.** Un GPU NVIDIA est utilisé via CUDA si PyTorch le détecte ; sinon le CPU travaille, bien plus lentement.',
          '**Aides à la précision.** Vous pouvez fixer la langue source avec --language et donner du contexte avec --prompt.',
          '**Enregistrement et locuteurs.** Le notebook propose une étape facultative d’enregistrement au micro ; l’identification des locuteurs n’est pas décrite.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Où part votre audio',
        content: [
          '**Avec les modèles open source sur votre machine, la transcription s’y déroule.** Les paquets et les modèles viennent tout de même d’internet : les modèles Whisper sont mis en cache dans ~/.cache/whisper et, sur Apple Silicon, les versions MLX viennent de Hugging Face.',
          'Deux options envoient des données à l’extérieur. Avec --api_key, l’audio part vers l’API Whisper d’OpenAI, facturée par OpenAI. Avec une clé DeepL, le texte transcrit part chez DeepL pour traduction ; le README mentionne un quota gratuit de 500 000 caractères par mois.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces indications décrivent le code tel qu’il est publié. PromptQuorum n’a analysé aucun trafic réseau.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives et concurrents',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Vibe](/fr/power-local-llm/vibe-transcribe-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'App de bureau : locuteurs identifiés et API HTTP locale',
          },
          {
            Application: '[Buzz](/fr/power-local-llm/buzz-captions-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'App de bureau : transcription, traduction, sous-titres',
          },
          {
            Application: '[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence principale': 'App de bureau : transcription en direct et locuteurs',
          },
        ],
        note: 'Informations issues des fiches PromptQuorum de chaque application ; aucune n’a été testée face à AudioToText.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'AudioToText peut-il traduire vers le français ?',
            a: 'Pas avec Whisper, qui ne traduit que vers l’anglais. Pour d’autres langues cibles, le script peut envoyer la transcription à DeepL avec votre propre clé.',
          },
          {
            q: 'Faut-il un GPU pour AudioToText ?',
            a: 'Non. Selon le README, le CPU fonctionne mais bien plus lentement ; sans GPU adapté, il conseille les petits modèles, Colab ou l’API.',
          },
          {
            q: 'Quels fichiers AudioToText accepte-t-il ?',
            a: 'Le script indique presque tous les formats audio ou vidéo ; ffmpeg doit être installé.',
          },
          {
            q: 'AudioToText est-il encore maintenu ?',
            a: 'Avant les commits d’octobre, le projet a été modifié en juin et juillet 2026 ; aucun rythme n’est annoncé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AudioToText est un moyen léger d’obtenir des transcriptions et des sous-titres Whisper si vous utilisez déjà un terminal ou Jupyter. Ses faiblesses sont pratiques et ne tiennent pas au modèle : pas de fenêtre, pas de numéros de version, pas de fichier de licence et un script qui modifie vos paquets Python sauf indication contraire. Si cela vous gêne, prenez une application de bureau.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/carleslc/AudioToText#readme) — fonctions, installation locale et options, lu le 25 décembre 2026.',
          '[audiototext.py](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) — installation des paquets, choix du processeur et appels d’API, lu le 25 décembre 2026.',
          '[Historique des commits](https://github.com/carleslc/AudioToText/commits/master) — dernière mise à jour le 7 octobre 2026, lu le 25 décembre 2026.',
          '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/) — page du projet, lue le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Vibe](/fr/power-local-llm/vibe-transcribe-review) — application de transcription avec API locale.',
          '[Buzz](/fr/power-local-llm/buzz-captions-review) — transcription et sous-titres hors ligne en application.',
          '[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) — reconnaissance vocale locale avec séparation des locuteurs.',
          '[whisper.cpp](/fr/power-local-llm/whisper-cpp-review) — le moteur Whisper en C/C++ pour monter votre propre solution.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'AudioToText: por defecto, usa pip en cada arranque',
    seoTitle: 'AudioToText: por defecto, usa pip en cada arranque',
    intro: '[AudioToText](https://carleslc.me/AudioToText/) es un script de Python gratuito, con su notebook, de Carlos Lázaro Costa (GitHub: Carleslc). Transcribe audio con los modelos Whisper de OpenAI y puede traducir el resultado, en tu equipo o en Google Colab. Esta reseña se basa en el README, el código fuente y el historial de commits, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'AudioToText transcribe con Whisper en tu PC o en Google Colab. Por defecto, su script instala paquetes y el repositorio no incluye licencia.',
    twitterDescription: 'Reseña de AudioToText: transcripciones Whisper con script o notebook. Qué instala, adónde va tu audio y la licencia que falta.',
    audience: 'Quienes quieren transcripciones o subtítulos gratis y necesitan saber qué instala el script, qué se ejecuta en local y qué deja sin aclarar el proyecto.',
    readTime: '4 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña AudioToText',
    targetKeywords: [
      'audiototext reseña',
      'audiototext carleslc',
      'audiototext whisper',
      'audiototext colab',
      'instalar audiototext en local',
      'script de transcripción whisper',
      'audio a texto ia local',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**AudioToText ejecuta Whisper en tu ordenador o en Google Colab, y su script instala o actualiza paquetes de Python cada vez que arranca salvo que añadas --skip-install.** **Dale su propio entorno virtual.**',
    quickAnswerTop: {
      es: {
        question: '¿AudioToText funciona en local?',
        answer: 'Sí, con el script de línea de comandos o con Jupyter en tu equipo. El botón de Colab del README es otra vía: allí el código se ejecuta en una tarjeta gráfica de la nube de Google y tu audio se sube a ella.',
        bullets: [
          'Guarda los resultados en TXT, VTT, SRT, TSV y JSON.',
          'Whisper por sí solo solo traduce al inglés.',
          'El modelo predeterminado es small.',
          'Las grabaciones largas se cortan en los silencios en partes de hasta 30 minutos.',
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
        label: 'Antes de instalar AudioToText',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es AudioToText?',
        anchor: 'what-is-audiototext',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Modelos, velocidad y opciones',
        anchor: 'key-features',
      },
      {
        label: 'Adónde va tu audio',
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
            text: 'AudioToText es una capa gratuita sobre Whisper que convierte archivos de audio en texto y subtítulos.',
          },
          {
            type: 'plain-terms',
            text: 'Le das una grabación y escribe lo que se dijo, en tu máquina o en una tarjeta gráfica prestada por Google.',
          },
        ],
        items: [
          'Mantenimiento: la última actualización es del 7 de octubre de 2026, así que no corresponde aviso de inactividad; no publica números de versión.',
          'Licencia: no se encontró ningún archivo LICENSE en el repositorio.',
          'Interfaz: un script y un notebook, sin ventana de aplicación.',
          'Precio: el código es gratuito; los servicios opcionales de OpenAI y DeepL tienen sus propias condiciones y facturación.',
          'Autor: Carlos Lázaro Costa, ingeniero de software en Barcelona según su perfil de GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el README, el script y el historial de commits de GitHub, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado AudioToText.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar AudioToText',
        content: '**Conviene saber qué le hace el script a tu instalación de Python.**',
        items: [
          'Lo que no se ve a primera vista: el [script](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) actualiza pip e instala una lista fija de paquetes, entre ellos PyTorch; fuera de un entorno virtual van a tu carpeta de usuario.',
          'Límite conocido: si falta ffmpeg, el script intenta apt install en Ubuntu y en otros casos se detiene con un enlace de descarga.',
          'Cuidado: no encontramos ninguna mención de licencia, así que no se indican condiciones de reutilización ni de redistribución.',
          'Alternativas: [Vibe](/es/power-local-llm/vibe-transcribe-review), [Buzz](/es/power-local-llm/buzz-captions-review) o [TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) si prefieres una ventana en lugar de la terminal.',
          'Qué aporta esta página: el comportamiento de instalación, las vías en la nube y la falta de licencia en un solo sitio.',
        ],
      },
      overview: {
        id: 'what-is-audiototext',
        title: '¿Qué es AudioToText?',
        content: [
          '**AudioToText es un notebook (AudioToText.ipynb) y un script equivalente (audiototext.py) construidos sobre los modelos de reconocimiento de voz Whisper de OpenAI.** Puedes transcribir en el idioma hablado o traducir al inglés.',
          'El [repositorio](https://github.com/carleslc/AudioToText) no tiene versiones publicadas ni etiquetas. Los últimos commits añadieron Whisper en la GPU de Apple Silicon mediante MLX y corrigieron la instalación de dependencias.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**AudioToText se obtiene en GitHub: no hay instalador ni app de tienda.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            Opción: 'Script local',
            'Cómo obtenerlo': 'Clona, instala Python y ffmpeg y ejecuta audiototext.py',
          },
          {
            Opción: 'Jupyter',
            'Cómo obtenerlo': 'Abre AudioToText.ipynb en Jupyter o JupyterLab',
          },
          {
            Opción: 'Google Colab',
            'Cómo obtenerlo': '[Abrir el notebook en Colab](https://colab.research.google.com/github/Carleslc/AudioToText/blob/master/AudioToText.ipynb) (nube, no local)',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerlo': '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/)',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerlo': '[github.com/carleslc/AudioToText](https://github.com/carleslc/AudioToText)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo obtenerlo': 'No se encontró',
          },
        ],
        note: 'Necesitas una terminal o un entorno de notebooks. El archivo .python-version del repositorio indica Python 3.12. Añade --skip-install en ejecuciones posteriores para omitir los paquetes.',
      },
      features: {
        id: 'key-features',
        title: 'Modelos, velocidad y opciones',
        content: [
          '**Todo lo siguiente procede del README o del script y no se ha probado.**',
        ],
        items: [
          '**Tamaños de modelo.** tiny, base, small, medium, large y turbo; para traducir, el script cambia turbo por large.',
          '**Apple Silicon.** Los modelos de código abierto usan la GPU mediante MLX. El autor indica 18 segundos en lugar de 81 en CPU para un archivo de 2,5 minutos con turbo en un M4 Pro.',
          '**Otro hardware.** Usa una GPU NVIDIA con CUDA si PyTorch la detecta; si no, trabaja la CPU, mucho más despacio.',
          '**Ayudas de precisión.** Puedes fijar el idioma de origen con --language y dar contexto con --prompt.',
          '**Grabación y hablantes.** El notebook tiene un paso opcional para grabar con el micrófono; no se describe identificación de hablantes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Adónde va tu audio',
        content: [
          '**Con los modelos de código abierto en tu equipo, la transcripción se hace allí.** Los paquetes y los modelos sí vienen de internet: los modelos Whisper se guardan en ~/.cache/whisper y en Apple Silicon las versiones MLX llegan de Hugging Face.',
          'Dos opciones envían datos fuera. Con --api_key el audio va a la API Whisper de OpenAI, que OpenAI factura. Con una clave de DeepL, el texto transcrito va a DeepL para traducirse; el README menciona una cuota gratuita de 500.000 caracteres al mes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas afirmaciones describen el código publicado. PromptQuorum no ha analizado tráfico de red.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Aplicación: '[Vibe](/es/power-local-llm/vibe-transcribe-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'App de escritorio con hablantes y API HTTP local',
          },
          {
            Aplicación: '[Buzz](/es/power-local-llm/buzz-captions-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'App de escritorio: transcribe, traduce y subtitula',
          },
          {
            Aplicación: '[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia principal': 'App de escritorio: texto en directo y hablantes',
          },
        ],
        note: 'Datos de las fichas de PromptQuorum de cada app; ninguna se probó frente a AudioToText.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿AudioToText puede traducir al español?',
            a: 'No con Whisper, que solo traduce al inglés. Para otros idiomas, el script puede enviar la transcripción a DeepL con tu propia clave.',
          },
          {
            q: '¿Necesito una GPU para AudioToText?',
            a: 'No. Según el README funciona en CPU, pero mucho más lento; sin una GPU adecuada recomienda modelos pequeños, Colab o la API.',
          },
          {
            q: '¿Qué archivos admite AudioToText?',
            a: 'El script indica casi cualquier formato de audio o vídeo; hay que tener ffmpeg instalado.',
          },
          {
            q: '¿AudioToText sigue mantenido?',
            a: 'Antes de los commits de octubre hubo cambios en junio y julio de 2026; no se ha anunciado ningún ritmo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'AudioToText es una forma ligera de obtener transcripciones y subtítulos con Whisper si ya usas la terminal o Jupyter. Sus puntos débiles son prácticos y no dependen del modelo: sin ventana, sin números de versión, sin archivo de licencia y con un script que toca tus paquetes de Python si no le dices lo contrario. Si eso te molesta, elige una app de escritorio.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README](https://github.com/carleslc/AudioToText#readme) — funciones, instalación local y opciones, leído el 25 de diciembre de 2026.',
          '[audiototext.py](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) — instalación de paquetes, elección de dispositivo y llamadas a API, leído el 25 de diciembre de 2026.',
          '[Historial de commits](https://github.com/carleslc/AudioToText/commits/master) — última actualización el 7 de octubre de 2026, leído el 25 de diciembre de 2026.',
          '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/) — página del proyecto, leída el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Vibe](/es/power-local-llm/vibe-transcribe-review) — app de transcripción con API local.',
          '[Buzz](/es/power-local-llm/buzz-captions-review) — transcripción y subtítulos sin conexión en una app.',
          '[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) — voz a texto en local con separación de hablantes.',
          '[whisper.cpp](/es/power-local-llm/whisper-cpp-review) — el motor Whisper en C/C++ para montar tu propia solución.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'AudioToText: por padrão, roda o pip a cada início',
    seoTitle: 'AudioToText: por padrão, roda o pip a cada início',
    intro: 'O [AudioToText](https://carleslc.me/AudioToText/) é um script Python gratuito, com notebook, de Carlos Lázaro Costa (GitHub: Carleslc). Ele transcreve áudio com os modelos Whisper da OpenAI e pode traduzir o resultado, no seu computador ou no Google Colab. Esta análise se baseia no README, no código-fonte e no histórico de commits, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou a ferramenta.',
    metaDescription: 'O AudioToText transcreve com Whisper no seu PC ou no Google Colab. Por padrão, o script instala pacotes e o repositório não tem arquivo de licença.',
    twitterDescription: 'Análise do AudioToText: transcrições Whisper por script ou notebook. O que ele instala, para onde vai seu áudio e a licença ausente.',
    audience: 'Quem quer transcrições ou legendas gratuitas e precisa saber o que o script instala, o que roda localmente e o que o projeto não informa.',
    readTime: '4 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise AudioToText',
    targetKeywords: [
      'audiototext análise',
      'audiototext carleslc',
      'audiototext whisper',
      'audiototext colab',
      'instalar audiototext localmente',
      'script de transcrição whisper',
      'áudio para texto ia local',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**O AudioToText roda o Whisper no seu computador ou no Google Colab, e o script instala ou atualiza pacotes Python toda vez que inicia, a menos que você use --skip-install.** **Crie um ambiente virtual só para ele.**',
    quickAnswerTop: {
      pt: {
        question: 'O AudioToText roda localmente?',
        answer: 'Sim, com o script de linha de comando ou com o Jupyter na sua máquina. O botão do Colab no README é outro caminho: ali o código roda em uma placa de vídeo na nuvem do Google e o seu áudio é enviado para lá.',
        bullets: [
          'Salva os resultados em TXT, VTT, SRT, TSV e JSON.',
          'O Whisper sozinho só traduz para o inglês.',
          'O modelo padrão é o small.',
          'Gravações longas são cortadas nos silêncios em partes de até 30 minutos.',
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
        label: 'Antes de instalar o AudioToText',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o AudioToText?',
        anchor: 'what-is-audiototext',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Modelos, velocidade e opções',
        anchor: 'key-features',
      },
      {
        label: 'Para onde vai o seu áudio',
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
            text: 'O AudioToText é uma camada gratuita sobre o Whisper que transforma arquivos de áudio em texto e legendas.',
          },
          {
            type: 'plain-terms',
            text: 'Você entrega uma gravação e ele escreve o que foi dito, na sua máquina ou em uma placa de vídeo emprestada pelo Google.',
          },
        ],
        items: [
          'Manutenção: a última atualização é de 7 de outubro de 2026, então não há aviso de inatividade; não há números de versão.',
          'Licença: nenhum arquivo LICENSE foi encontrado no repositório.',
          'Interface: um script e um notebook, sem janela de aplicativo.',
          'Preço: o código é gratuito; os serviços opcionais da OpenAI e da DeepL têm termos e cobrança próprios.',
          'Autor: Carlos Lázaro Costa, engenheiro de software em Barcelona segundo o perfil no GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no README, no script e no histórico de commits do GitHub, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem executou o AudioToText.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o AudioToText',
        content: '**Vale saber o que o script faz com a sua instalação do Python.**',
        items: [
          'O que não aparece à primeira vista: o [script](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) atualiza o pip e instala uma lista fixa de pacotes, entre eles o PyTorch; fora de um ambiente virtual eles vão para a sua pasta de usuário.',
          'Limite conhecido: se faltar o ffmpeg, o script tenta apt install no Ubuntu e, nos demais casos, para com um link de download.',
          'Atenção: não encontramos nenhuma menção de licença, portanto as condições de reutilização ou redistribuição não são informadas.',
          'Alternativas: [Vibe](/pt/power-local-llm/vibe-transcribe-review), [Buzz](/pt/power-local-llm/buzz-captions-review) ou [TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) se você prefere uma janela a um terminal.',
          'O que esta página acrescenta: o comportamento de instalação, os caminhos em nuvem e a falta de licença em um só lugar.',
        ],
      },
      overview: {
        id: 'what-is-audiototext',
        title: 'O que é o AudioToText?',
        content: [
          '**O AudioToText é um notebook (AudioToText.ipynb) e um script equivalente (audiototext.py) construídos sobre os modelos de reconhecimento de fala Whisper da OpenAI.** Você transcreve no idioma falado ou traduz para o inglês.',
          'O [repositório](https://github.com/carleslc/AudioToText) não tem releases nem tags. Os commits mais recentes adicionaram o Whisper na GPU do Apple Silicon via MLX e corrigiram a instalação das dependências.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O AudioToText vem do GitHub: não há instalador nem aplicativo em loja.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Script local',
            'Como obter': 'Clone, instale Python e ffmpeg e rode audiototext.py',
          },
          {
            Opção: 'Jupyter',
            'Como obter': 'Abra AudioToText.ipynb no Jupyter ou no JupyterLab',
          },
          {
            Opção: 'Google Colab',
            'Como obter': '[Abrir o notebook no Colab](https://colab.research.google.com/github/Carleslc/AudioToText/blob/master/AudioToText.ipynb) (nuvem, não local)',
          },
          {
            Opção: 'Site',
            'Como obter': '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/carleslc/AudioToText](https://github.com/carleslc/AudioToText)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': 'Nenhuma encontrada',
          },
        ],
        note: 'É preciso um terminal ou ambiente de notebooks. O arquivo .python-version do repositório indica Python 3.12. Use --skip-install nas próximas execuções para pular os pacotes.',
      },
      features: {
        id: 'key-features',
        title: 'Modelos, velocidade e opções',
        content: [
          '**Tudo abaixo vem do README ou do script e não foi testado.**',
        ],
        items: [
          '**Tamanhos de modelo.** tiny, base, small, medium, large e turbo; para traduzir, o script troca turbo por large.',
          '**Apple Silicon.** Os modelos de código aberto usam a GPU via MLX. O autor informa 18 segundos em vez de 81 na CPU para um arquivo de 2,5 minutos com turbo em um M4 Pro.',
          '**Outro hardware.** Uma GPU NVIDIA é usada via CUDA quando o PyTorch a encontra; senão a CPU faz o trabalho, bem mais devagar.',
          '**Ajudas de precisão.** Você pode definir o idioma de origem com --language e passar contexto com --prompt.',
          '**Gravação e falantes.** O notebook tem uma etapa opcional de gravação pelo microfone; identificação de falantes não é descrita.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Para onde vai o seu áudio',
        content: [
          '**Com os modelos de código aberto na sua máquina, a transcrição acontece nela.** Pacotes e modelos ainda vêm da internet: os modelos Whisper ficam em ~/.cache/whisper e, no Apple Silicon, as versões MLX vêm do Hugging Face.',
          'Duas opções enviam dados para fora. Com --api_key o áudio vai para a API Whisper da OpenAI, cobrada pela OpenAI. Com uma chave da DeepL, o texto transcrito vai para a DeepL para tradução; o README menciona uma cota gratuita de 500.000 caracteres por mês.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Essas afirmações descrevem o código publicado. A PromptQuorum não analisou tráfego de rede.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[Vibe](/pt/power-local-llm/vibe-transcribe-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App de desktop com identificação de falantes e API local',
          },
          {
            Aplicativo: '[Buzz](/pt/power-local-llm/buzz-captions-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App de desktop: transcreve, traduz e legenda',
          },
          {
            Aplicativo: '[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Principal diferença': 'App de desktop: transcrição ao vivo e falantes',
          },
        ],
        note: 'Dados das fichas da PromptQuorum de cada aplicativo; nenhum foi testado contra o AudioToText.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O AudioToText traduz para o português?',
            a: 'Não com o Whisper, que só traduz para o inglês. Para outros idiomas, o script pode enviar a transcrição para a DeepL com a sua própria chave.',
          },
          {
            q: 'Preciso de GPU para o AudioToText?',
            a: 'Não. Segundo o README, ele roda na CPU, mas bem mais devagar; sem uma GPU adequada, sugere modelos menores, o Colab ou a API.',
          },
          {
            q: 'Quais arquivos o AudioToText aceita?',
            a: 'O script informa quase qualquer formato de áudio ou vídeo; o ffmpeg precisa estar instalado.',
          },
          {
            q: 'O AudioToText ainda é mantido?',
            a: 'Antes dos commits de outubro houve mudanças em junho e julho de 2026; nenhum ritmo foi anunciado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O AudioToText é um caminho enxuto para transcrições e legendas com Whisper se você já usa terminal ou Jupyter. Os pontos fracos são práticos, não do modelo: sem janela, sem números de versão, sem arquivo de licença e com um script que mexe nos seus pacotes Python se você não disser o contrário. Se isso incomoda, escolha um aplicativo de desktop.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README](https://github.com/carleslc/AudioToText#readme) — recursos, instalação local e opções, lido em 25 de dezembro de 2026.',
          '[audiototext.py](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) — instalação de pacotes, escolha do dispositivo e chamadas de API, lido em 25 de dezembro de 2026.',
          '[Histórico de commits](https://github.com/carleslc/AudioToText/commits/master) — última atualização em 7 de outubro de 2026, lido em 25 de dezembro de 2026.',
          '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/) — página do projeto, lida em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Vibe](/pt/power-local-llm/vibe-transcribe-review) — aplicativo de transcrição com API local.',
          '[Buzz](/pt/power-local-llm/buzz-captions-review) — transcrição e legendas offline em um aplicativo.',
          '[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) — fala para texto local com separação de falantes.',
          '[whisper.cpp](/pt/power-local-llm/whisper-cpp-review) — o motor Whisper em C/C++ para montar sua própria solução.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'AudioToText：既定で起動ごとにpipを実行',
    seoTitle: 'AudioToText：既定で起動ごとにpipを実行',
    intro: '[AudioToText](https://carleslc.me/AudioToText/)は、Carlos Lázaro Costa氏（GitHub：Carleslc）による無料のPythonスクリプトとノートブックです。OpenAIのWhisperモデルで音声を文字起こしし、翻訳もできます。自分のPCでもGoogle Colabでも動きます。本記事は2026年12月25日に読んだREADME、ソースコード、コミット履歴に基づきます。PromptQuorumは導入も試用もしていません。',
    metaDescription: 'AudioToTextはWhisperで自分のPCやGoogle Colabで文字起こしするツール。スクリプトは既定で毎回パッケージを導入し、ライセンスファイルはありません。',
    twitterDescription: 'AudioToTextレビュー。Whisperの文字起こしをスクリプトかノートブックで。導入される内容、音声の送信先、ライセンスの欠如を確認します。',
    audience: '録音から無料で文字起こしや字幕を作りたく、スクリプトが何を導入し、何がローカルで動き、何が明記されていないかを知りたい方向けです。',
    readTime: '4分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AudioToText レビュー',
    targetKeywords: [
      'audiototext レビュー',
      'audiototext carleslc',
      'audiototext whisper',
      'audiototext colab',
      'audiototext ローカル インストール',
      'whisper 文字起こし スクリプト',
      '音声 テキスト化 ローカルAI',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**AudioToTextはWhisperを自分のPCかGoogle Colabで実行しますが、スクリプトは--skip-installを付けない限り起動のたびにPythonパッケージを導入・更新します。** **専用の仮想環境を用意してください。**',
    quickAnswerTop: {
      ja: {
        question: 'AudioToTextはローカルで動きますか？',
        answer: 'はい。コマンドラインのスクリプト、または自分のPC上のJupyterで動きます。READMEのColabボタンは別の経路で、コードはGoogleのクラウドGPUで実行され、音声はそこへアップロードされます。',
        bullets: [
          '結果はTXT、VTT、SRT、TSV、JSONで保存されます。',
          'Whisper単体の翻訳先は英語だけです。',
          '既定のモデルはsmallです。',
          '長い録音は無音部分で最長30分ごとに分割されます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'AudioToTextを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'AudioToTextとは',
        anchor: 'what-is-audiototext',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'モデル、速度、オプション',
        anchor: 'key-features',
      },
      {
        label: '音声の送信先',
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
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AudioToTextは、音声ファイルを文章と字幕ファイルに変えるWhisperの無料ラッパーです。',
          },
          {
            type: 'plain-terms',
            text: '録音を渡すと発言内容を書き起こします。処理は自分のPCか、Googleから借りるGPUで行います。',
          },
        ],
        items: [
          '更新状況：最終更新は2026年10月7日で、更新停止の警告対象ではありません。バージョン番号は公開されていません。',
          'ライセンス：リポジトリにLICENSEファイルは見つかりませんでした。',
          '操作方法：スクリプトとノートブックで、アプリの画面はありません。',
          '価格：コードは無料です。任意で使うOpenAIとDeepLには、それぞれの利用条件と課金があります。',
          '作者：GitHubプロフィールによると、バルセロナのソフトウェアエンジニアCarlos Lázaro Costa氏です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本記事はGitHubのREADME、スクリプト、コミット履歴を2026年12月25日に読んでまとめたものです。PromptQuorumはAudioToTextを導入も実行もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AudioToTextを導入する前に',
        content: '**実行前に、スクリプトがPython環境に何をするかを確認してください。**',
        items: [
          '一見して分かりにくい点：[スクリプト](https://github.com/carleslc/AudioToText/blob/master/audiototext.py)はpipを更新し、PyTorchを含む固定のパッケージ一式を導入します。仮想環境の外ではユーザーフォルダに入ります。',
          '既知の制限：ffmpegがない場合、Ubuntuではapt installを試み、それ以外ではダウンロード先を示して停止します。',
          '注意点：ライセンスの記載が見つからないため、再利用や再配布の条件は示されていません。',
          '代替：端末よりも画面で操作したいなら、[Vibe](/ja/power-local-llm/vibe-transcribe-review)、[Buzz](/ja/power-local-llm/buzz-captions-review)、[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)があります。',
          '本ページの補足：導入時の挙動、クラウド経路、ライセンス欠如を一か所にまとめています。',
        ],
      },
      overview: {
        id: 'what-is-audiototext',
        title: 'AudioToTextとは',
        content: [
          '**AudioToTextは、OpenAIの音声認識モデルWhisperを使うノートブック（AudioToText.ipynb）と同等のスクリプト（audiototext.py）です。** 話された言語のまま書き起こすか、英語に翻訳するかを選びます。',
          '[リポジトリ](https://github.com/carleslc/AudioToText)にはリリースもタグもありません。最新のコミットでは、MLXによるApple Silicon GPUでのWhisper実行が追加され、依存パッケージの導入が修正されました。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**AudioToTextはGitHubから入手します。インストーラーもストア版もありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'ローカルのスクリプト',
            '入手方法': '複製してPythonとffmpegを導入し、audiototext.pyを実行',
          },
          {
            '項目': 'Jupyter',
            '入手方法': '自分のPCのJupyter NotebookかJupyterLabでAudioToText.ipynbを開く',
          },
          {
            '項目': 'Google Colab',
            '入手方法': '[Colabでノートブックを開く](https://colab.research.google.com/github/Carleslc/AudioToText/blob/master/AudioToText.ipynb)（クラウド。ローカルではありません）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/carleslc/AudioToText](https://github.com/carleslc/AudioToText)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '見つかりません',
          },
        ],
        note: '端末かノートブック環境が必要です。リポジトリの.python-versionはPython 3.12を指定しています。2回目以降は--skip-installでパッケージ処理を省けます。',
      },
      features: {
        id: 'key-features',
        title: 'モデル、速度、オプション',
        content: [
          '**以下はREADMEかスクリプトの記載で、試用はしていません。**',
        ],
        items: [
          '**モデルサイズ。** tiny、base、small、medium、large、turbo。翻訳時はturboがlargeに置き換わります。',
          '**Apple Silicon。** オープンソースのモデルはMLXでGPUを使います。作者によると、M4 Proでturboを使うと2.5分の音声がCPUの81秒に対し18秒です。',
          '**その他のハードウェア。** PyTorchがNVIDIA GPUを検出すればCUDAを使い、なければCPUで処理するため大幅に遅くなります。',
          '**精度の補助。** 日本語の録音は--language Japaneseで元の言語を指定でき、--promptで文脈も渡せます。',
          '**録音と話者。** ノートブックには任意のマイク録音手順があります。話者の識別は説明されていません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '音声の送信先',
        content: [
          '**オープンソースのモデルを自分のPCで使う場合、文字起こしはそのPC上で行われます。** ただしパッケージとモデルはネットから取得します。Whisperモデルは~/.cache/whisperに保存され、Apple SiliconのMLX版はHugging Faceから取得されます。',
          '外部へデータを送る設定は2つあります。--api_keyを使うと音声はOpenAIのWhisper APIに送られ、OpenAIが課金します。DeepLのキーを使うと書き起こしの文章が翻訳のためDeepLに送られます。READMEは月50万文字の無料枠に触れています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは公開されているコードの説明です。PromptQuorumは通信内容を調査していません。',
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
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Vibe](/ja/power-local-llm/vibe-transcribe-review)',
            '対応環境': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': '話者識別とローカルHTTP APIを持つデスクトップアプリ',
          },
          {
            'アプリ': '[Buzz](/ja/power-local-llm/buzz-captions-review)',
            '対応環境': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': '文字起こし、翻訳、字幕出力ができるデスクトップアプリ',
          },
          {
            'アプリ': '[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)',
            '対応環境': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料 / GPL-3.0',
            '主な違い': 'リアルタイム文字起こしと話者分離を備えたデスクトップアプリ',
          },
        ],
        note: '各アプリのPromptQuorum掲載情報に基づきます。AudioToTextとの比較試験はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AudioToTextは日本語に翻訳できますか？',
            a: 'Whisperの翻訳先は英語だけです。他の言語へは、自分のキーでDeepLに書き起こしを送る方法がスクリプトにあります。',
          },
          {
            q: 'AudioToTextにGPUは必要ですか？',
            a: '必須ではありません。READMEによるとCPUでも動きますが大幅に遅く、十分なGPUがなければ小さいモデル、Colab、APIが勧められています。',
          },
          {
            q: 'AudioToTextはどんなファイルに対応しますか？',
            a: 'スクリプトはほぼすべての音声・動画形式としています。ffmpegの導入が必要です。',
          },
          {
            q: 'AudioToTextは今も保守されていますか？',
            a: '10月のコミットの前は2026年6月と7月に変更がありました。今後の更新ペースは告知されていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '端末やJupyterに慣れている方には、Whisperの文字起こしと字幕を手軽に得られる手段です。弱点はモデルではなく使い勝手にあります。画面がなく、バージョン番号もライセンスファイルもなく、指定しなければPythonパッケージに手を加えます。それが気になる場合はデスクトップアプリを選んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[README](https://github.com/carleslc/AudioToText#readme) — 機能、ローカル導入、オプション（2026年12月25日閲覧）。',
          '[audiototext.py](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) — パッケージ導入、実行デバイスの選択、API呼び出し（2026年12月25日閲覧）。',
          '[コミット履歴](https://github.com/carleslc/AudioToText/commits/master) — 最終更新は2026年10月7日（2026年12月25日閲覧）。',
          '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/) — プロジェクトページ（2026年12月25日閲覧）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Vibe](/ja/power-local-llm/vibe-transcribe-review) — ローカルAPIを持つ文字起こしアプリ。',
          '[Buzz](/ja/power-local-llm/buzz-captions-review) — オフラインで文字起こしと字幕を作るアプリ。',
          '[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review) — 話者分離に対応したローカル音声認識。',
          '[whisper.cpp](/ja/power-local-llm/whisper-cpp-review) — 独自の環境を作るためのC/C++版Whisperエンジン。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'AudioToText评测：默认每次启动都安装pip包',
    seoTitle: 'AudioToText评测：默认每次启动都安装pip包',
    intro: '[AudioToText](https://carleslc.me/AudioToText/) 是 Carlos Lázaro Costa（GitHub：Carleslc）开发的免费 Python 脚本和笔记本，用 OpenAI 的 Whisper 模型转写音频，并可翻译结果，可在自己的电脑或 Google Colab 上运行。本文依据 2026年12月25日阅读的 README、源代码和提交记录；PromptQuorum 未安装或测试过它。',
    metaDescription: 'AudioToText 用 Whisper 在本机或 Google Colab 上转写音频。它的脚本默认每次启动都安装软件包，代码仓库中没有许可证文件，使用前请先确认。',
    twitterDescription: 'AudioToText 评测：用脚本或笔记本做 Whisper 转写。了解它会安装什么、音频发往何处，以及缺少许可证文件的问题。',
    audience: '想免费为录音生成文字稿或字幕，并需要了解脚本会安装什么、哪些在本地运行、项目哪些内容未说明的用户。',
    readTime: '阅读约4分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AudioToText 评测',
    targetKeywords: [
      'audiototext 评测',
      'audiototext carleslc',
      'audiototext whisper',
      'audiototext colab',
      'audiototext 本地安装',
      'whisper 转写脚本',
      '音频转文字 本地AI',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**AudioToText 在你的电脑或 Google Colab 上运行 Whisper，但除非加上 --skip-install，它的脚本每次启动都会安装或升级 Python 软件包。** **建议为它单独建一个虚拟环境。**',
    quickAnswerTop: {
      zh: {
        question: 'AudioToText 能在本地运行吗？',
        answer: '可以，使用命令行脚本或在自己电脑上用 Jupyter 运行。README 里的 Colab 按钮是另一条路径：代码在 Google 云端显卡上执行，音频也会上传到那里。',
        bullets: [
          '结果可保存为 TXT、VTT、SRT、TSV 和 JSON。',
          'Whisper 本身只能翻译成英语。',
          '默认模型是 small。',
          '长录音会在静音处切分为最长 30 分钟的片段。',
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
        label: '安装 AudioToText 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'AudioToText 是什么？',
        anchor: 'what-is-audiototext',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '模型、速度与选项',
        anchor: 'key-features',
      },
      {
        label: '你的音频发往何处',
        anchor: 'privacy',
      },
      {
        label: '同类工具与替代方案',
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
            text: 'AudioToText 是围绕 Whisper 的免费封装工具，把音频文件变成文本和字幕文件。',
          },
          {
            type: 'plain-terms',
            text: '交给它一段录音，它就写出说了什么，可以用你自己的电脑，也可以借用 Google 的显卡。',
          },
        ],
        items: [
          '维护情况：最近一次更新为 2026年10月7日，因此不适用停更警告；项目未发布版本号。',
          '许可证：仓库中未找到 LICENSE 文件。',
          '使用界面：只有脚本和笔记本，没有应用窗口。',
          '价格：代码免费；可选的 OpenAI 和 DeepL 服务有各自的条款与计费。',
          '作者：据其 GitHub 主页，Carlos Lázaro Costa 是巴塞罗那的软件工程师。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据 2026年12月25日阅读的 GitHub 上的 README、脚本和提交记录。PromptQuorum 未安装或运行过 AudioToText。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 AudioToText 之前',
        content: '**运行前请先了解脚本会如何改动你的 Python 环境。**',
        items: [
          '不容易一眼看到的一点：[脚本](https://github.com/carleslc/AudioToText/blob/master/audiototext.py)会升级 pip 并安装一组固定的软件包（含 PyTorch）；不在虚拟环境中时，它们会装进你的用户目录。',
          '已知限制：缺少 ffmpeg 时，脚本在 Ubuntu 上尝试 apt install，其他情况下给出下载链接后停止。',
          '需要留意：我们没有找到任何许可证说明，因此复用或再分发的条件并未写明。',
          '替代方案：如果想用图形窗口而不是终端，可看 [Vibe](/zh/power-local-llm/vibe-transcribe-review)、[Buzz](/zh/power-local-llm/buzz-captions-review) 或 [TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)。',
          '本页的补充：把安装行为、云端路径和许可证缺失集中说明。',
        ],
      },
      overview: {
        id: 'what-is-audiototext',
        title: 'AudioToText 是什么？',
        content: [
          '**AudioToText 是基于 OpenAI Whisper 语音识别模型的笔记本（AudioToText.ipynb）和对应脚本（audiototext.py）。** 你可以按原语言转写，或翻译成英语。',
          '[代码仓库](https://github.com/carleslc/AudioToText)没有任何发布版本或标签。最近的提交通过 MLX 加入了在 Apple Silicon GPU 上运行 Whisper，并修复了依赖安装。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**AudioToText 从 GitHub 获取：没有安装程序，也没有应用商店版本。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '本地脚本',
            '获取方式': '克隆仓库，安装 Python 和 ffmpeg，然后运行 python audiototext.py 你的文件.wav',
          },
          {
            '项目': 'Jupyter',
            '获取方式': '在自己电脑的 Jupyter Notebook 或 JupyterLab 中打开 AudioToText.ipynb',
          },
          {
            '项目': 'Google Colab',
            '获取方式': '[在 Colab 中打开笔记本](https://colab.research.google.com/github/Carleslc/AudioToText/blob/master/AudioToText.ipynb)（云端，并非本地）',
          },
          {
            '项目': '官网',
            '获取方式': '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/carleslc/AudioToText](https://github.com/carleslc/AudioToText)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '未找到',
          },
        ],
        note: '需要终端或笔记本环境。仓库的 .python-version 文件指定 Python 3.12。之后运行时加 --skip-install 可跳过软件包步骤。',
      },
      features: {
        id: 'key-features',
        title: '模型、速度与选项',
        content: [
          '**以下内容来自 README 或脚本，均未经测试。**',
        ],
        items: [
          '**模型大小。** tiny、base、small、medium、large 和 turbo；翻译时脚本会用 large 替换 turbo。',
          '**Apple Silicon。** 开源模型通过 MLX 使用 GPU。作者称在 M4 Pro 上用 turbo 处理 2.5 分钟音频只需 18 秒，CPU 需 81 秒。',
          '**其他硬件。** 当 PyTorch 检测到 NVIDIA 显卡时使用 CUDA；否则由 CPU 处理，速度慢得多。',
          '**提高准确度。** 可用 --language 指定源语言，用 --prompt 提供上下文。',
          '**录音与说话人。** 笔记本中有可选的麦克风录音步骤；未说明支持说话人识别。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '你的音频发往何处',
        content: [
          '**在自己电脑上使用开源模型时，转写就在本机完成。** 但软件包和模型文件仍需联网下载：Whisper 模型缓存在 ~/.cache/whisper，Apple Silicon 使用的 MLX 版本来自 Hugging Face。',
          '有两个选项会向外发送数据。使用 --api_key 时，音频发送到 OpenAI 的 Whisper API，由 OpenAI 计费。使用 DeepL 密钥时，转写文本发送给 DeepL 翻译；README 提到每月 500,000 字符的免费额度。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上说明针对已公开的代码。PromptQuorum 未检查任何网络流量。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Vibe](/zh/power-local-llm/vibe-transcribe-review)',
            '平台': 'Windows、macOS、Linux',
            '价格／许可证': '免费 / MIT',
            '主要区别': '带说话人标注和本地 HTTP API 的桌面应用',
          },
          {
            '应用': '[Buzz](/zh/power-local-llm/buzz-captions-review)',
            '平台': 'Windows、macOS、Linux',
            '价格／许可证': '免费 / MIT',
            '主要区别': '可转写、翻译并导出字幕的桌面应用',
          },
          {
            '应用': '[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)',
            '平台': 'Windows、macOS、Linux',
            '价格／许可证': '免费 / GPL-3.0',
            '主要区别': '支持实时转写和说话人分离的桌面应用',
          },
        ],
        note: '信息来自各应用在 PromptQuorum 的条目；均未与 AudioToText 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'AudioToText 能翻译成中文吗？',
            a: 'Whisper 只能翻译成英语。其他目标语言可由脚本用你自己的密钥把转写稿发给 DeepL 处理。',
          },
          {
            q: '使用 AudioToText 需要显卡吗？',
            a: '不需要。README 称 CPU 可以运行但慢得多；没有合适显卡时建议用较小模型、Colab 或 API。',
          },
          {
            q: 'AudioToText 支持哪些文件？',
            a: '脚本称几乎支持任何音频或视频格式；需要安装 ffmpeg。',
          },
          {
            q: 'AudioToText 还在维护吗？',
            a: '在十月的提交之前，项目在 2026年6月和7月有过改动；之后的更新节奏并未公布。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你本来就用终端或 Jupyter，AudioToText 是获得 Whisper 转写稿和字幕的轻量办法。它的短板在使用层面而非模型：没有窗口、没有版本号、没有许可证文件，而且脚本默认会改动你的 Python 软件包。如果介意这些，请选择桌面应用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[README](https://github.com/carleslc/AudioToText#readme) — 功能、本地安装与选项，2026年12月25日阅读。',
          '[audiototext.py](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) — 软件包安装、设备选择与 API 调用，2026年12月25日阅读。',
          '[提交记录](https://github.com/carleslc/AudioToText/commits/master) — 最近更新为 2026年10月7日，2026年12月25日阅读。',
          '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/) — 项目页面，2026年12月25日阅读。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Vibe](/zh/power-local-llm/vibe-transcribe-review) — 带本地 API 的桌面转写应用。',
          '[Buzz](/zh/power-local-llm/buzz-captions-review) — 离线转写并生成字幕的桌面应用。',
          '[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review) — 支持说话人分离的本地语音转文字。',
          '[whisper.cpp](/zh/power-local-llm/whisper-cpp-review) — 用于自建方案的 C/C++ 版 Whisper 引擎。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'مراجعة AudioToText: تثبيت pip افتراضيًا مع كل تشغيل',
    seoTitle: 'مراجعة AudioToText: تثبيت pip افتراضيًا مع كل تشغيل',
    intro: '[AudioToText](https://carleslc.me/AudioToText/) سكربت Python مجاني ومعه دفتر، من تطوير Carlos Lázaro Costa (على GitHub: Carleslc). يفرّغ الصوت بنماذج Whisper من OpenAI ويمكنه ترجمة الناتج، على حاسوبك أو في Google Colab. تستند هذه المراجعة إلى ملف README والشيفرة وسجل الإيداعات، وقُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum الأداة ولم تختبرها.',
    metaDescription: 'يفرّغ AudioToText الصوت بنموذج Whisper على حاسوبك أو في Google Colab، ويثبّت سكربته حزمًا افتراضيًا مع كل تشغيل، ولا يوجد ملف ترخيص في المستودع.',
    twitterDescription: 'مراجعة AudioToText: تفريغ بنموذج Whisper عبر سكربت أو دفتر. تعرّف على ما يثبّته وأين يذهب صوتك وغياب ملف الترخيص.',
    audience: 'من يريد تفريغًا أو ترجمات نصية مجانية ويحتاج إلى معرفة ما يثبّته السكربت وما يعمل محليًا وما لا يوضّحه المشروع.',
    readTime: '4 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة AudioToText',
    targetKeywords: [
      'مراجعة audiototext',
      'audiototext carleslc',
      'audiototext whisper',
      'audiototext colab',
      'تثبيت audiototext محليًا',
      'سكربت تفريغ whisper',
      'تحويل الصوت إلى نص ذكاء اصطناعي محلي',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**يشغّل AudioToText نموذج Whisper على حاسوبك أو في Google Colab، ويثبّت سكربته حزم Python أو يحدّثها مع كل تشغيل ما لم تمرّر --skip-install.** **خصّص له بيئة افتراضية مستقلة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل AudioToText محليًا؟',
        answer: 'نعم، عبر سكربت سطر الأوامر أو Jupyter على جهازك. أما زر Colab في README فمسار مختلف: تعمل الشيفرة فيه على بطاقة رسومية في سحابة Google ويُرفع صوتك إليها.',
        bullets: [
          'يحفظ النتائج بصيغ TXT وVTT وSRT وTSV وJSON.',
          'يترجم Whisper وحده إلى الإنجليزية فقط.',
          'النموذج الافتراضي هو small.',
          'تُقسَّم التسجيلات الطويلة عند فترات الصمت إلى أجزاء لا تتجاوز 30 دقيقة.',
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
        label: 'قبل تثبيت AudioToText',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو AudioToText؟',
        anchor: 'what-is-audiototext',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'النماذج والسرعة والخيارات',
        anchor: 'key-features',
      },
      {
        label: 'أين يذهب صوتك',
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
            text: 'AudioToText غلاف مجاني حول Whisper يحوّل الملفات الصوتية إلى نصوص وملفات ترجمة.',
          },
          {
            type: 'plain-terms',
            text: 'تعطيه تسجيلًا فيكتب ما قيل، على جهازك أو على بطاقة رسومية تستعيرها من Google.',
          },
        ],
        items: [
          'الصيانة: آخر تحديث مؤرخ في 7 أكتوبر 2026، لذا لا ينطبق تحذير التوقف عن التطوير؛ ولا تُنشر أرقام إصدارات.',
          'الترخيص: لم يُعثر على ملف LICENSE في المستودع.',
          'الواجهة: سكربت ودفتر دون نافذة تطبيق.',
          'السعر: الشيفرة مجانية؛ ولخدمتي OpenAI وDeepL الاختياريتين شروطهما وفوترتهما.',
          'المطوّر: Carlos Lázaro Costa، مهندس برمجيات في برشلونة بحسب ملفه على GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى README والسكربت وسجل الإيداعات على GitHub، وقُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum الأداة ولم تشغّلها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت AudioToText',
        content: '**اعرف ما يفعله السكربت ببيئة Python قبل تشغيله.**',
        items: [
          'ما لا يظهر من النظرة الأولى: [السكربت](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) يحدّث pip ويثبّت مجموعة ثابتة من الحزم منها PyTorch؛ وخارج البيئة الافتراضية تذهب إلى مجلد المستخدم.',
          'قيد معروف: إذا غاب ffmpeg يحاول السكربت تنفيذ apt install على Ubuntu، وإلا يتوقف مع رابط للتنزيل.',
          'انتبه: لم نجد أي نص ترخيص، لذا فشروط إعادة الاستخدام أو التوزيع غير مذكورة.',
          'البدائل: [Vibe](/ar/power-local-llm/vibe-transcribe-review) أو [Buzz](/ar/power-local-llm/buzz-captions-review) أو [TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) إذا أردت نافذة بدل سطر الأوامر.',
          'ما تضيفه هذه الصفحة: سلوك التثبيت ومسارات السحابة وغياب الترخيص في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-audiototext',
        title: 'ما هو AudioToText؟',
        content: [
          '**AudioToText دفتر (AudioToText.ipynb) وسكربت مطابق له (audiototext.py) مبنيان على نماذج Whisper للتعرف على الكلام من OpenAI.** تفرّغ بلغة المتحدث أو تترجم إلى الإنجليزية.',
          'لا يضم [المستودع](https://github.com/carleslc/AudioToText) إصدارات ولا وسومًا. وقد أضافت أحدث الإيداعات تشغيل Whisper على معالج الرسوم في Apple Silicon عبر MLX وأصلحت تثبيت الاعتمادات.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تحصل على AudioToText من GitHub: لا يوجد مثبّت ولا تطبيق في المتاجر.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'السكربت المحلي',
            'كيف تحصل عليه': 'انسخ المستودع وثبّت Python وffmpeg وشغّل audiototext.py',
          },
          {
            'الخيار': 'Jupyter',
            'كيف تحصل عليه': 'افتح AudioToText.ipynb في Jupyter أو JupyterLab',
          },
          {
            'الخيار': 'Google Colab',
            'كيف تحصل عليه': '[افتح الدفتر في Colab](https://colab.research.google.com/github/Carleslc/AudioToText/blob/master/AudioToText.ipynb) (سحابي وليس محليًا)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/carleslc/AudioToText](https://github.com/carleslc/AudioToText)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': 'لم يُعثر على واحدة',
          },
        ],
        note: 'تحتاج إلى سطر أوامر أو بيئة دفاتر. يحدد ملف .python-version في المستودع Python 3.12. أضف --skip-install في المرات اللاحقة لتجاوز خطوة الحزم.',
      },
      features: {
        id: 'key-features',
        title: 'النماذج والسرعة والخيارات',
        content: [
          '**كل ما يلي مأخوذ من README أو السكربت ولم يُختبر.**',
        ],
        items: [
          '**أحجام النماذج.** tiny وbase وsmall وmedium وlarge وturbo؛ وعند الترجمة يستبدل السكربت large بـ turbo.',
          '**Apple Silicon.** تعمل النماذج المفتوحة على معالج الرسوم عبر MLX. يذكر المطوّر أن ملفًا مدته 2.5 دقيقة يستغرق مع turbo على M4 Pro نحو 18 ثانية بدل 81 ثانية على المعالج المركزي.',
          '**عتاد آخر.** تُستخدم بطاقة NVIDIA عبر CUDA إذا اكتشفها PyTorch، وإلا يعمل المعالج المركزي ببطء أكبر كثيرًا.',
          '**تحسين الدقة.** يمكنك تحديد لغة المصدر بـ --language وتمرير سياق بـ --prompt.',
          '**التسجيل والمتحدثون.** في الدفتر خطوة اختيارية للتسجيل بالميكروفون؛ ولا يرد وصف لتمييز المتحدثين.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'أين يذهب صوتك',
        content: [
          '**عند استخدام النماذج المفتوحة على جهازك يتم التفريغ عليه.** لكن الحزم وملفات النماذج تأتي من الإنترنت: تُخزَّن نماذج Whisper في ~/.cache/whisper، وتأتي نسخ MLX على Apple Silicon من Hugging Face.',
          'خياران يرسلان بيانات إلى الخارج. مع --api_key يذهب الصوت إلى واجهة Whisper لدى OpenAI وتفوتره OpenAI. ومع مفتاح DeepL يذهب النص المفرّغ إلى DeepL للترجمة؛ ويذكر README حصة مجانية قدرها 500,000 حرف شهريًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تصف هذه العبارات الشيفرة المنشورة. لم تفحص PromptQuorum أي حركة شبكة.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Vibe](/ar/power-local-llm/vibe-transcribe-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق مكتبي مع تمييز المتحدثين وواجهة HTTP محلية',
          },
          {
            'التطبيق': '[Buzz](/ar/power-local-llm/buzz-captions-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق مكتبي يفرّغ ويترجم ويصدّر ملفات الترجمة',
          },
          {
            'التطبيق': '[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الرئيسي': 'تطبيق مكتبي مع تفريغ مباشر وفصل المتحدثين',
          },
        ],
        note: 'المعلومات من صفحات PromptQuorum لكل تطبيق؛ ولم يُختبر أي منها مقابل AudioToText.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يترجم AudioToText إلى العربية؟',
            a: 'ليس عبر Whisper الذي يترجم إلى الإنجليزية فقط. وللغات الأخرى يمكن للسكربت إرسال النص المفرّغ إلى DeepL بمفتاحك الخاص إذا كانت اللغة ضمن قائمته.',
          },
          {
            q: 'هل أحتاج إلى بطاقة رسومية مع AudioToText؟',
            a: 'لا. يقول README إن التشغيل على المعالج المركزي ممكن لكنه أبطأ كثيرًا، ويقترح دون بطاقة مناسبة نماذج أصغر أو Colab أو الواجهة البرمجية.',
          },
          {
            q: 'ما الملفات التي يقبلها AudioToText؟',
            a: 'يقول السكربت إنه يقبل تقريبًا أي صيغة صوت أو فيديو، ويلزم تثبيت ffmpeg.',
          },
          {
            q: 'هل ما زال AudioToText مُصانًا؟',
            a: 'قبل إيداعات أكتوبر جرت تعديلات في يونيو ويوليو 2026؛ ولم يُعلن عن وتيرة محددة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'AudioToText طريقة خفيفة للحصول على تفريغ وترجمات Whisper إن كنت تعمل أصلًا بسطر الأوامر أو Jupyter. ونقاط ضعفه عملية لا تخص النموذج: لا نافذة ولا أرقام إصدارات ولا ملف ترخيص، وسكربت يمس حزم Python ما لم تطلب غير ذلك. إن كان ذلك يزعجك فاختر تطبيقًا مكتبيًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README](https://github.com/carleslc/AudioToText#readme) — الميزات والتثبيت المحلي والخيارات، قُرئ في 25 ديسمبر 2026.',
          '[audiototext.py](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) — تثبيت الحزم واختيار العتاد ونداءات الواجهة، قُرئ في 25 ديسمبر 2026.',
          '[سجل الإيداعات](https://github.com/carleslc/AudioToText/commits/master) — آخر تحديث في 7 أكتوبر 2026، قُرئ في 25 ديسمبر 2026.',
          '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/) — صفحة المشروع، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Vibe](/ar/power-local-llm/vibe-transcribe-review) — تطبيق تفريغ مكتبي مع واجهة محلية.',
          '[Buzz](/ar/power-local-llm/buzz-captions-review) — تفريغ وترجمات دون اتصال في تطبيق مكتبي.',
          '[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) — تحويل كلام إلى نص محليًا مع فصل المتحدثين.',
          '[whisper.cpp](/ar/power-local-llm/whisper-cpp-review) — محرك Whisper بلغة C/C++ لبناء إعدادك الخاص.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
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
    title: 'AudioToText 리뷰: 기본값은 실행마다 pip 설치',
    seoTitle: 'AudioToText 리뷰: 기본값은 실행마다 pip 설치',
    intro: '[AudioToText](https://carleslc.me/AudioToText/)는 Carlos Lázaro Costa(GitHub: Carleslc)가 만든 무료 Python 스크립트이자 노트북입니다. OpenAI의 Whisper 모델로 음성을 받아쓰고 결과를 번역할 수 있으며, 내 컴퓨터나 Google Colab에서 실행합니다. 이 글은 2026년 12월 25일에 읽은 README, 소스 코드, 커밋 기록을 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'AudioToText는 Whisper로 내 PC나 Google Colab에서 받아쓰는 도구입니다. 기본값으로 스크립트가 실행마다 패키지를 설치하며 라이선스 파일이 없습니다.',
    twitterDescription: 'AudioToText 리뷰: 스크립트나 노트북으로 하는 Whisper 받아쓰기. 설치되는 것, 음성의 전송처, 라이선스 파일 부재를 확인합니다.',
    audience: '녹음에서 무료로 녹취록이나 자막을 만들고 싶고, 스크립트가 무엇을 설치하는지, 무엇이 로컬에서 돌아가는지, 무엇이 명시되지 않았는지 알고 싶은 분을 위한 글입니다.',
    readTime: '4분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AudioToText 리뷰',
    targetKeywords: [
      'audiototext 리뷰',
      'audiototext carleslc',
      'audiototext whisper',
      'audiototext colab',
      'audiototext 로컬 설치',
      'whisper 받아쓰기 스크립트',
      '음성 텍스트 변환 로컬 AI',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**AudioToText는 Whisper를 내 컴퓨터나 Google Colab에서 실행하며, --skip-install을 붙이지 않으면 실행할 때마다 Python 패키지를 설치하거나 업그레이드합니다.** **전용 가상 환경을 마련하시기 바랍니다.**',
    quickAnswerTop: {
      ko: {
        question: 'AudioToText는 로컬에서 실행됩니까?',
        answer: '예, 명령줄 스크립트나 내 컴퓨터의 Jupyter로 실행합니다. README의 Colab 버튼은 다른 경로입니다. 코드는 Google 클라우드의 그래픽카드에서 돌아가고 음성도 그곳으로 업로드됩니다.',
        bullets: [
          '결과를 TXT, VTT, SRT, TSV, JSON으로 저장합니다.',
          'Whisper 자체의 번역 대상은 영어뿐입니다.',
          '기본 모델은 small입니다.',
          '긴 녹음은 무음 구간에서 최대 30분 단위로 나눕니다.',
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
        label: 'AudioToText 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'AudioToText란 무엇입니까?',
        anchor: 'what-is-audiototext',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '모델, 속도, 옵션',
        anchor: 'key-features',
      },
      {
        label: '음성이 가는 곳',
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
        label: '평가',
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
            text: 'AudioToText는 음성 파일을 텍스트와 자막 파일로 바꾸는 Whisper용 무료 래퍼입니다.',
          },
          {
            type: 'plain-terms',
            text: '녹음을 넣으면 말한 내용을 적어 줍니다. 내 컴퓨터에서 처리하거나 Google의 그래픽카드를 빌려 씁니다.',
          },
        ],
        items: [
          '유지 관리: 마지막 업데이트가 2026년 10월 7일이므로 중단 경고 대상이 아닙니다. 버전 번호는 공개되지 않습니다.',
          '라이선스: 저장소에서 LICENSE 파일을 찾지 못했습니다.',
          '사용 방식: 스크립트와 노트북이며 앱 창은 없습니다.',
          '가격: 코드는 무료입니다. 선택 기능인 OpenAI와 DeepL은 각자의 약관과 요금이 적용됩니다.',
          '제작자: GitHub 프로필에 따르면 바르셀로나의 소프트웨어 엔지니어 Carlos Lázaro Costa입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 글은 2026년 12월 25일에 읽은 GitHub의 README, 스크립트, 커밋 기록을 바탕으로 합니다. PromptQuorum은 AudioToText를 설치하거나 실행하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AudioToText 설치 전에',
        content: '**실행하기 전에 스크립트가 Python 환경에 무엇을 하는지 확인하시기 바랍니다.**',
        items: [
          '한눈에 보이지 않는 점: [스크립트](https://github.com/carleslc/AudioToText/blob/master/audiototext.py)는 pip을 업그레이드하고 PyTorch를 포함한 정해진 패키지를 설치합니다. 가상 환경 밖에서는 사용자 폴더에 설치됩니다.',
          '알려진 제한: ffmpeg가 없으면 Ubuntu에서는 apt install을 시도하고, 그 밖에는 다운로드 링크를 보여 주고 멈춥니다.',
          '주의할 점: 라이선스 문구를 찾지 못했으므로 재사용이나 재배포 조건이 명시되어 있지 않습니다.',
          '대안: 터미널 대신 창으로 쓰려면 [Vibe](/ko/power-local-llm/vibe-transcribe-review), [Buzz](/ko/power-local-llm/buzz-captions-review), [TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)가 있습니다.',
          '이 페이지가 더하는 것: 설치 동작, 클라우드 경로, 라이선스 부재를 한곳에 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-audiototext',
        title: 'AudioToText란 무엇입니까?',
        content: [
          '**AudioToText는 OpenAI의 음성 인식 모델 Whisper를 바탕으로 한 노트북(AudioToText.ipynb)과 같은 기능의 스크립트(audiototext.py)입니다.** 말한 언어 그대로 받아쓰거나 영어로 번역합니다.',
          '[저장소](https://github.com/carleslc/AudioToText)에는 릴리스나 태그가 없습니다. 최신 커밋은 MLX를 통한 Apple Silicon GPU용 Whisper 실행을 추가하고 의존성 설치를 고쳤습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**AudioToText는 GitHub에서 받습니다. 설치 프로그램이나 스토어 앱은 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '로컬 스크립트',
            '받는 방법': '저장소 복제 후 Python·ffmpeg 설치, audiototext.py 실행',
          },
          {
            '항목': 'Jupyter',
            '받는 방법': '내 컴퓨터의 Jupyter Notebook 또는 JupyterLab에서 AudioToText.ipynb 열기',
          },
          {
            '항목': 'Google Colab',
            '받는 방법': '[Colab에서 노트북 열기](https://colab.research.google.com/github/Carleslc/AudioToText/blob/master/AudioToText.ipynb)(클라우드, 로컬 아님)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/carleslc/AudioToText](https://github.com/carleslc/AudioToText)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '찾지 못함',
          },
        ],
        note: '터미널이나 노트북 환경이 필요합니다. 저장소의 .python-version 파일은 Python 3.12를 지정합니다. 다음 실행부터 --skip-install을 쓰면 패키지 단계를 건너뜁니다.',
      },
      features: {
        id: 'key-features',
        title: '모델, 속도, 옵션',
        content: [
          '**아래 내용은 README나 스크립트에서 가져온 것이며 시험하지 않았습니다.**',
        ],
        items: [
          '**모델 크기.** tiny, base, small, medium, large, turbo가 있으며 번역할 때는 turbo 대신 large를 씁니다.',
          '**Apple Silicon.** 오픈 소스 모델은 MLX로 GPU를 씁니다. 제작자에 따르면 M4 Pro에서 turbo로 2.5분 음성을 처리할 때 CPU의 81초 대신 18초가 걸립니다.',
          '**기타 하드웨어.** PyTorch가 NVIDIA GPU를 찾으면 CUDA를 사용하고, 없으면 CPU가 처리하여 훨씬 느립니다.',
          '**정확도 보조.** 한국어 녹음은 --language Korean으로 원본 언어를 지정할 수 있고, --prompt로 맥락을 전달합니다.',
          '**녹음과 화자.** 노트북에는 선택 사항인 마이크 녹음 단계가 있습니다. 화자 구분은 설명되어 있지 않습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '음성이 가는 곳',
        content: [
          '**오픈 소스 모델을 내 컴퓨터에서 쓰면 받아쓰기는 그 컴퓨터에서 이루어집니다.** 다만 패키지와 모델 파일은 인터넷에서 받습니다. Whisper 모델은 ~/.cache/whisper에 저장되고, Apple Silicon의 MLX 버전은 Hugging Face에서 가져옵니다.',
          '데이터를 외부로 보내는 옵션이 두 가지 있습니다. --api_key를 쓰면 음성이 OpenAI의 Whisper API로 전송되며 OpenAI가 요금을 청구합니다. DeepL 키를 쓰면 받아쓴 텍스트가 번역을 위해 DeepL로 전송됩니다. README는 월 500,000자의 무료 한도를 언급합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '위 설명은 공개된 코드에 관한 것입니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Vibe](/ko/power-local-llm/vibe-transcribe-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '화자 구분과 로컬 HTTP API를 갖춘 데스크톱 앱',
          },
          {
            '앱': '[Buzz](/ko/power-local-llm/buzz-captions-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '받아쓰기, 번역, 자막 내보내기를 하는 데스크톱 앱',
          },
          {
            '앱': '[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '핵심 차이': '실시간 받아쓰기와 화자 분리를 지원하는 데스크톱 앱',
          },
        ],
        note: '각 앱의 PromptQuorum 항목에 근거하며, AudioToText와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'AudioToText는 한국어로 번역할 수 있습니까?',
            a: 'Whisper는 영어로만 번역합니다. 다른 언어는 스크립트가 사용자의 키로 받아쓴 글을 DeepL에 보내는 방식이며, DeepL 대상 언어 목록에 있어야 합니다.',
          },
          {
            q: 'AudioToText에 GPU가 필요합니까?',
            a: '필수는 아닙니다. README에 따르면 CPU로도 되지만 훨씬 느리며, 알맞은 GPU가 없으면 작은 모델, Colab, API를 권합니다.',
          },
          {
            q: 'AudioToText는 어떤 파일을 받습니까?',
            a: '스크립트는 거의 모든 음성·영상 형식을 받는다고 하며, ffmpeg가 설치되어 있어야 합니다.',
          },
          {
            q: 'AudioToText는 지금도 관리됩니까?',
            a: '10월 커밋 이전에는 2026년 6월과 7월에 변경이 있었습니다. 앞으로의 주기는 공지되지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '평가',
        content: '터미널이나 Jupyter에 익숙하다면 AudioToText는 Whisper 녹취록과 자막을 얻는 가벼운 방법입니다. 약점은 모델이 아니라 사용 면에 있습니다. 창이 없고 버전 번호와 라이선스 파일이 없으며, 따로 지정하지 않으면 스크립트가 Python 패키지를 건드립니다. 이 점이 걸리면 데스크톱 앱을 고르시기 바랍니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README](https://github.com/carleslc/AudioToText#readme) — 기능, 로컬 설치, 옵션. 2026년 12월 25일 확인.',
          '[audiototext.py](https://github.com/carleslc/AudioToText/blob/master/audiototext.py) — 패키지 설치, 장치 선택, API 호출. 2026년 12월 25일 확인.',
          '[커밋 기록](https://github.com/carleslc/AudioToText/commits/master) — 마지막 업데이트 2026년 10월 7일, 2026년 12월 25일 확인.',
          '[carleslc.me/AudioToText](https://carleslc.me/AudioToText/) — 프로젝트 페이지. 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Vibe](/ko/power-local-llm/vibe-transcribe-review) — 로컬 API를 갖춘 받아쓰기 앱.',
          '[Buzz](/ko/power-local-llm/buzz-captions-review) — 오프라인 받아쓰기와 자막 앱.',
          '[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review) — 화자 분리를 지원하는 로컬 음성 인식.',
          '[whisper.cpp](/ko/power-local-llm/whisper-cpp-review) — 직접 구성할 때 쓰는 C/C++ Whisper 엔진.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
