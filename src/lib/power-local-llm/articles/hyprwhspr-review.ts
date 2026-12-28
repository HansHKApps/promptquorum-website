// hyprwhspr review, added 2026-12-25. Facts and sources: docs/name-search-facts/hyprwhspr.md. Not installed or tested by PromptQuorum.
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
    theme: 'Voice, Speech & Multimodal',
    originalSource: 'https://hyprwhspr.com',
    nugget: {"angle": "local voice typing into any Linux app with speech models on your own hardware", "fact": "hyprwhspr types what you say into any Linux app using speech models on your own hardware; its automatic setup installs Cohere Transcribe, which covers 14 languages.", "sourceUrl": "https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md", "readDate": "2026-12-25"},
    title: 'hyprwhspr Review: Local Voice Typing for Linux Apps',
    seoTitle: 'hyprwhspr Review: Local Voice Typing for Linux Apps',
    intro: 'hyprwhspr is a free, MIT-licensed dictation tool for Linux that turns speech into text in the focused app, on Wayland or X11. This review rests on the project site, its documentation, the GitHub repository and the release page, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'hyprwhspr types what you say into any Linux app using speech models on your own hardware. Its auto setup installs Cohere Transcribe for 14 languages.',
    twitterDescription: 'hyprwhspr types what you say into any Linux app using speech models on your own hardware. Its auto setup installs Cohere Transcribe for 14 languages.',
    audience: 'Linux users who want system-wide voice typing and need to know the model choice, requirements and data flow before installing.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hyprwhspr review',
    targetKeywords: [
      'hyprwhspr review',
      'hyprwhspr languages',
      'linux dictation wayland',
      'hyprland speech to text',
      'local whisper dictation linux',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR'],
    current_hardware_mentioned: ['NVIDIA'],
    leadAnswerBlock: '**hyprwhspr types what you say into any Linux app, using speech models on your own hardware.** **Its automatic setup picks Cohere Transcribe, which covers 14 languages; other languages can use a different model such as Whisper.**',
    quickAnswerTop: {
      en: {
        question: 'Which model does the hyprwhspr auto setup install?',
        answer: 'Cohere Transcribe 2.0: the Nano size for CPU dictation, or the full model on an NVIDIA card with at least 6 GB of total VRAM.',
        bullets: [
          'AMD and Intel systems get Nano on the CPU unless you choose a Vulkan backend.',
          'The project lists 99 languages for Whisper turbo.',
          'Run hyprwhspr setup instead of setup auto to choose.',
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
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is hyprwhspr?',
        anchor: 'what-is-hyprwhspr',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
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
            text: 'hyprwhspr is a Linux dictation service that records on a hotkey, transcribes with a local or cloud speech model and pastes the text.',
          },
          {
            type: 'plain-terms',
            text: 'Press Super+Alt+D, speak, press it again, and the words appear in the window you were using.',
          },
        ],
        items: [
          'Maintenance: release 1.61.0 came out on 24 December 2026, so no stale-project warning applies.',
          'Price and licence: free under the MIT licence; local transcription has no API fees.',
          'Platform: Linux with systemd only, on Wayland or X11.',
          'Cloud engines are optional and send audio to the endpoint you configure.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the official site, documentation and repository, checked on 25 December 2026. PromptQuorum did not run hyprwhspr, so speed and accuracy are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Language coverage.** Cohere Transcribe handles 14 languages; the project says English, German, French, Spanish, Japanese, Chinese and Korean are among them. Pick another model if yours is missing.',
          '**Memory.** The documentation gives roughly 1.8 GB of RAM for Nano on a CPU and 4.3 GB of GPU memory for the full Cohere model, before inference overhead.',
          '**System.** You need Linux with systemd, Python 3.11 to 3.15 and a Wayland or X11 session.',
          '**Files left on disk.** The privacy page says long-form sessions, debug recordings and recovery audio can stay on your machine.',
          '**Speed claims.** The project publishes error rates from Cohere itself; nothing here is our measurement.',
        ],
      },
      overview: {
        id: 'what-is-hyprwhspr',
        title: 'What Is hyprwhspr?',
        content: [
          '**hyprwhspr is a system-wide speech-to-text tool for Linux, written in Python and maintained by a single developer.** The privacy page says there is no company behind it.',
          'It offers five recording modes (toggle, push-to-talk, auto, continuous and long-form), word overrides, per-app paste rules, Waybar, Noctalia and Quickshell integration, and a command line that other tools can drive.',
          'Local engines include Parakeet, Cohere Transcribe, the Whisper family and, as an experimental option, Qwen3-ASR for 30 languages. Cloud or self-hosted endpoints can be used instead.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Arch users install from the AUR; Debian, Ubuntu, Fedora and openSUSE use a one-line installer.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Arch Linux',
            'How to get it': '`yay -S hyprwhspr`, then `hyprwhspr setup auto`',
          },
          {
            Option: 'Debian, Ubuntu, Fedora, openSUSE',
            'How to get it': '`curl -fsSL https://hyprwhspr.com/install.sh | bash`',
          },
          {
            Option: 'Nix / NixOS',
            'How to get it': 'Flake in the repository; marked beta',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, MIT licence',
          },
          {
            Option: 'Website',
            'How to get it': '[hyprwhspr.com](https://hyprwhspr.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[hyprwhspr.com/privacy](https://hyprwhspr.com/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/goodroot/hyprwhspr](https://github.com/goodroot/hyprwhspr)',
          },
        ],
        note: 'A terminal is required. The installer is interactive; read a shell script before piping it to bash if you prefer. Nix support starts with Cohere Nano on the CPU.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The privacy page says local backends process audio on your hardware and that the app has no telemetry or analytics.** Downloading a model needs the network.',
          'If you choose a cloud backend such as OpenAI, Groq, ElevenLabs, Deepgram or Google Gemini, your audio goes to that provider under its own terms.',
          'The Nix module adds listed users to the input group, which the Nix guide says allows reading input devices and injecting keystrokes.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Hyprland, Sway, GNOME or KDE users** who want a hotkey-driven dictation service they can script.',
          '**People with a modest PC** who can use the Nano model or a small Whisper model on the CPU.',
          '**Not for Windows or macOS users**; the project targets Linux only.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[Vocalinux](/power-local-llm/vocalinux-review)',
            Platforms: 'Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Desktop app with a tray icon and settings window',
          },
          {
            App: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'One app for Mac, Windows and Linux',
          },
          {
            App: '[OpenWhispr](/power-local-llm/openwhispr-review)',
            Platforms: 'Mac, Windows, Linux, iOS',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Adds meeting transcription and cloud plans',
          },
        ],
        note: 'Check each project page for current platforms and pricing; none was tested against the others.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can hyprwhspr transcribe an audio file?',
            a: 'Yes. The command `hyprwhspr transcribe` accepts WAV or MP3 files and prints the text or writes it to a file.',
          },
          {
            q: 'Can I free the GPU for a game or a local LLM?',
            a: 'The documentation says you can unload the model while the service keeps running, or set an idle timeout.',
          },
          {
            q: 'Does it translate speech?',
            a: 'The project says it can translate speech to English with a compatible Whisper model.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'hyprwhspr suits Linux users who are comfortable in a terminal and want a configurable, free dictation service with local models. Choose the model deliberately if you dictate in a language outside Cohere’s 14, and budget for recovery audio on disk. Speed and accuracy remain the project’s claims.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Official site](https://hyprwhspr.com)',
          '[Privacy page](https://hyprwhspr.com/privacy)',
          '[GitHub repository](https://github.com/goodroot/hyprwhspr)',
          '[Backend overview](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/OVERVIEW.md)',
          '[Cohere Transcribe guide](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md)',
          '[Release 1.61.0](https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Vocalinux Review](/power-local-llm/vocalinux-review)',
          '[Handy Review](/power-local-llm/handy-review)',
          '[OpenWhispr Review](/power-local-llm/openwhispr-review)',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'hyprwhspr Review: Local Voice Typing for Linux Apps',
      description: 'hyprwhspr types what you say into any Linux app using speech models on your own hardware. Its auto setup installs Cohere Transcribe for 14 languages.',
      url: 'https://www.promptquorum.com/power-local-llm/hyprwhspr-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'hyprwhspr',
        },
        {
          '@type': 'Thing',
          name: 'Speech-to-text dictation on Linux',
        },
      ],
      author: authorPerson(),
    mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/hyprwhspr-review',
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
          name: 'hyprwhspr Review',
          item: 'https://www.promptquorum.com/power-local-llm/hyprwhspr-review',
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
    title: 'hyprwhspr im Check: Lokales Sprachtippen für Linux',
    seoTitle: 'hyprwhspr im Check: Lokales Sprachtippen für Linux',
    intro: 'hyprwhspr ist ein kostenloses Diktierwerkzeug für Linux unter MIT-Lizenz, das Sprache in der aktiven App in Text umwandelt, unter Wayland oder X11. Diese Rezension stützt sich auf die Projektseite, die Dokumentation, das GitHub-Repository und die Release-Seite, gelesen am 25. Dezember 2026; PromptQuorum hat das Programm weder installiert noch getestet.',
    metaDescription: 'hyprwhspr tippt Gesprochenes in jede Linux-App, mit Sprachmodellen auf Ihrer Hardware. Das Auto-Setup installiert Cohere Transcribe für 14 Sprachen.',
    twitterDescription: 'hyprwhspr tippt Gesprochenes in jede Linux-App, mit Sprachmodellen auf Ihrer Hardware. Das Auto-Setup installiert Cohere Transcribe für 14 Sprachen.',
    audience: 'Linux-Nutzer, die systemweit per Sprache tippen wollen und vor der Installation Modellwahl, Anforderungen und Datenfluss kennen möchten.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hyprwhspr rezension',
    targetKeywords: [
      'hyprwhspr rezension',
      'hyprwhspr sprachen',
      'linux diktieren wayland',
      'hyprland spracheingabe',
      'lokales whisper diktat linux',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR'],
    current_hardware_mentioned: ['NVIDIA'],
    leadAnswerBlock: '**hyprwhspr tippt Gesprochenes in jede Linux-App und nutzt dafür Sprachmodelle auf Ihrer eigenen Hardware.** **Das automatische Setup wählt Cohere Transcribe mit 14 Sprachen; für andere Sprachen passt ein anderes Modell wie Whisper.**',
    quickAnswerTop: {
      de: {
        question: 'Welches Modell installiert das Auto-Setup von hyprwhspr?',
        answer: 'Cohere Transcribe 2.0: die Nano-Variante für Diktat auf der CPU oder das volle Modell auf einer NVIDIA-Karte mit mindestens 6 GB Gesamt-VRAM.',
        bullets: [
          'AMD- und Intel-Systeme erhalten Nano auf der CPU, sofern Sie kein Vulkan-Backend wählen.',
          'Für Whisper turbo nennt das Projekt 99 Sprachen.',
          'Mit hyprwhspr setup statt setup auto wählen Sie selbst.',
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
        label: 'Was ist hyprwhspr?',
        anchor: 'what-is-hyprwhspr',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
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
            text: 'hyprwhspr ist ein Diktierdienst für Linux, der per Tastenkürzel aufnimmt, mit lokalem oder Cloud-Sprachmodell transkribiert und den Text einfügt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie drücken Super+Alt+D, sprechen, drücken erneut, und die Worte erscheinen im gerade genutzten Fenster.',
          },
        ],
        items: [
          'Pflege: Version 1.61.0 erschien am 24. Dezember 2026, ein Warnhinweis für veraltete Projekte entfällt daher.',
          'Preis und Lizenz: kostenlos unter MIT-Lizenz; für lokale Transkription fallen keine API-Gebühren an.',
          'Plattform: nur Linux mit systemd, unter Wayland oder X11.',
          'Cloud-Engines sind optional und senden Audio an den von Ihnen eingestellten Endpunkt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind offizielle Seite, Dokumentation und Repository, geprüft am 25. Dezember 2026. PromptQuorum hat hyprwhspr nicht ausgeführt; Tempo und Genauigkeit werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Sprachabdeckung.** Cohere Transcribe verarbeitet 14 Sprachen, laut Projekt darunter Englisch, Deutsch, Französisch, Spanisch, Japanisch, Chinesisch und Koreanisch. Fehlt Ihre, wählen Sie ein anderes Modell.',
          '**Speicher.** Die Dokumentation nennt rund 1,8 GB RAM für Nano auf der CPU und 4,3 GB Grafikspeicher für das volle Cohere-Modell, jeweils ohne Inferenz-Overhead.',
          '**System.** Nötig sind Linux mit systemd, Python 3.11 bis 3.15 und eine Wayland- oder X11-Sitzung.',
          '**Dateien auf der Platte.** Laut Datenschutzseite können Langaufnahmen, Debug-Mitschnitte und Wiederherstellungs-Audio auf Ihrem Rechner bleiben.',
          '**Leistungsangaben.** Die Fehlerraten im Projekt stammen von Cohere selbst; wir haben nichts gemessen.',
        ],
      },
      overview: {
        id: 'what-is-hyprwhspr',
        title: 'Was ist hyprwhspr?',
        content: [
          '**hyprwhspr ist ein systemweites Spracheingabe-Werkzeug für Linux, in Python geschrieben und von einem einzelnen Entwickler gepflegt.** Laut Datenschutzseite steht keine Firma dahinter.',
          'Es bietet fünf Aufnahmemodi (Umschalten, Push-to-Talk, Automatik, Dauerbetrieb und Langform), Wortersetzungen, Einfügeregeln je App, Anbindung an Waybar, Noctalia und Quickshell sowie eine Kommandozeile zur Fernsteuerung.',
          'Lokal stehen Parakeet, Cohere Transcribe, die Whisper-Familie und experimentell Qwen3-ASR für 30 Sprachen bereit. Alternativ lassen sich Cloud- oder selbst gehostete Endpunkte nutzen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Unter Arch installieren Sie aus dem AUR; Debian, Ubuntu, Fedora und openSUSE nutzen einen Einzeiler.**',
        ],
        columns: ['Option', 'So erhalten Sie es'],
        rows: [
          {
            Option: 'Arch Linux',
            'So erhalten Sie es': '`yay -S hyprwhspr`, dann `hyprwhspr setup auto`',
          },
          {
            Option: 'Debian, Ubuntu, Fedora, openSUSE',
            'So erhalten Sie es': '`curl -fsSL https://hyprwhspr.com/install.sh | bash`',
          },
          {
            Option: 'Nix / NixOS',
            'So erhalten Sie es': 'Flake im Repository; als Beta markiert',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos, MIT-Lizenz',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[hyprwhspr.com](https://hyprwhspr.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[hyprwhspr.com/privacy](https://hyprwhspr.com/privacy)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/goodroot/hyprwhspr](https://github.com/goodroot/hyprwhspr)',
          },
        ],
        note: 'Ein Terminal ist erforderlich. Der Installer ist interaktiv; wer mag, liest das Skript, bevor er es an bash übergibt. Unter Nix startet die Einrichtung mit Cohere Nano auf der CPU.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzseite verarbeiten lokale Backends das Audio auf Ihrer Hardware, und die App hat weder Telemetrie noch Analyse.** Für Modell-Downloads ist eine Netzverbindung nötig.',
          'Wählen Sie ein Cloud-Backend wie OpenAI, Groq, ElevenLabs, Deepgram oder Google Gemini, geht Ihr Audio zu diesem Anbieter und unterliegt dessen Bedingungen.',
          'Das Nix-Modul fügt genannte Nutzer der Gruppe input hinzu; laut Nix-Anleitung erlaubt das, Eingabegeräte auszulesen und Tastatureingaben einzuspeisen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Nutzer von Hyprland, Sway, GNOME oder KDE**, die einen per Kürzel gesteuerten, skriptbaren Diktierdienst wollen.',
          '**Besitzer schwächerer Rechner**, die mit dem Nano-Modell oder einem kleinen Whisper-Modell auf der CPU arbeiten.',
          '**Nicht für Windows oder macOS**; das Projekt richtet sich nur an Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[Vocalinux](/de/power-local-llm/vocalinux-review)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Desktop-App mit Tray-Symbol und Einstellungsfenster',
          },
          {
            App: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Eine App für Mac, Windows und Linux',
          },
          {
            App: '[OpenWhispr](/de/power-local-llm/openwhispr-review)',
            Plattformen: 'Mac, Windows, Linux, iOS',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtigster Unterschied': 'Zusätzlich Meeting-Transkription und Cloud-Tarife',
          },
        ],
        note: 'Aktuelle Plattformen und Preise stehen auf den Projektseiten; keine der Apps wurde gegen die anderen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann hyprwhspr Audiodateien transkribieren?',
            a: 'Ja. Der Befehl `hyprwhspr transcribe` nimmt WAV- oder MP3-Dateien an und gibt den Text aus oder schreibt ihn in eine Datei.',
          },
          {
            q: 'Kann ich die GPU für ein Spiel oder ein lokales LLM freigeben?',
            a: 'Laut Dokumentation lässt sich das Modell entladen, während der Dienst weiterläuft, oder nach Leerlauf automatisch freigeben.',
          },
          {
            q: 'Übersetzt das Werkzeug Sprache?',
            a: 'Laut Projekt übersetzt es Gesprochenes mit einem passenden Whisper-Modell ins Englische.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'hyprwhspr passt zu Linux-Nutzern, die im Terminal zu Hause sind und einen konfigurierbaren, kostenlosen Diktierdienst mit lokalen Modellen suchen. Wer außerhalb der 14 Cohere-Sprachen diktiert, sollte das Modell bewusst wählen und mit Wiederherstellungs-Audio auf der Platte rechnen. Tempo und Genauigkeit bleiben Angaben des Projekts.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Offizielle Seite](https://hyprwhspr.com)',
          '[Datenschutzseite](https://hyprwhspr.com/privacy)',
          '[GitHub-Repository](https://github.com/goodroot/hyprwhspr)',
          '[Übersicht der Backends](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/OVERVIEW.md)',
          '[Anleitung zu Cohere Transcribe](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md)',
          '[Release 1.61.0](https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Vocalinux-Rezension](/de/power-local-llm/vocalinux-review)',
          '[Handy-Rezension](/de/power-local-llm/handy-review)',
          '[OpenWhispr-Rezension](/de/power-local-llm/openwhispr-review)',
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
    title: 'hyprwhspr : saisie vocale locale pour Linux',
    seoTitle: 'hyprwhspr : saisie vocale locale pour Linux',
    intro: 'hyprwhspr est un outil de dictée gratuit pour Linux, sous licence MIT, qui transcrit la voix dans l’application active, sous Wayland ou X11. Cette fiche s’appuie sur le site du projet, sa documentation, le dépôt GitHub et la page des versions, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'hyprwhspr saisit votre voix dans toute appli Linux avec des modèles vocaux sur votre matériel. L’installation auto met Cohere Transcribe, 14 langues.',
    twitterDescription: 'hyprwhspr saisit votre voix dans toute appli Linux avec des modèles vocaux sur votre matériel. L’installation auto met Cohere Transcribe, 14 langues.',
    audience: 'Les utilisateurs de Linux qui veulent dicter dans tout le système et connaître le choix du modèle, les prérequis et le flux de données avant d’installer.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hyprwhspr avis',
    targetKeywords: [
      'hyprwhspr avis',
      'hyprwhspr langues',
      'dictée linux wayland',
      'reconnaissance vocale hyprland',
      'dictée whisper locale linux',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR'],
    current_hardware_mentioned: ['NVIDIA'],
    leadAnswerBlock: '**hyprwhspr saisit votre voix dans toute application Linux avec des modèles exécutés sur votre matériel.** **Son installation automatique choisit Cohere Transcribe, qui couvre 14 langues ; d’autres langues peuvent utiliser un autre modèle comme Whisper.**',
    quickAnswerTop: {
      fr: {
        question: 'Quel modèle l’installation automatique de hyprwhspr met-elle en place ?',
        answer: 'Cohere Transcribe 2.0 : la variante Nano pour la dictée sur CPU, ou le modèle complet sur une carte NVIDIA avec au moins 6 Go de VRAM au total.',
        bullets: [
          'Les machines AMD et Intel reçoivent Nano sur CPU, sauf si vous choisissez un backend Vulkan.',
          'Le projet annonce 99 langues pour Whisper turbo.',
          'Lancez hyprwhspr setup au lieu de setup auto pour choisir.',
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
        label: 'Qu’est-ce que hyprwhspr ?',
        anchor: 'what-is-hyprwhspr',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui s’adresse l’application',
        anchor: 'who-should-use',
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
        label: 'Pour aller plus loin',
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
            text: 'hyprwhspr est un service de dictée Linux qui enregistre sur raccourci, transcrit avec un modèle local ou distant et colle le texte.',
          },
          {
            type: 'plain-terms',
            text: 'Vous appuyez sur Super+Alt+D, parlez, appuyez de nouveau, et les mots apparaissent dans la fenêtre en cours.',
          },
        ],
        items: [
          'Suivi : la version 1.61.0 date du 24 décembre 2026, aucun avertissement de projet ancien ne s’applique.',
          'Prix et licence : gratuit sous licence MIT ; la transcription locale n’entraîne aucun frais d’API.',
          'Plateforme : Linux avec systemd uniquement, sous Wayland ou X11.',
          'Les moteurs cloud sont facultatifs et envoient l’audio à l’adresse que vous configurez.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le site officiel, la documentation et le dépôt, consultés le 25 décembre 2026. PromptQuorum n’a pas exécuté hyprwhspr : vitesse et précision ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Langues.** Cohere Transcribe traite 14 langues, dont, selon le projet, l’anglais, l’allemand, le français, l’espagnol, le japonais, le chinois et le coréen. Si la vôtre manque, prenez un autre modèle.',
          '**Mémoire.** La documentation indique environ 1,8 Go de RAM pour Nano sur CPU et 4,3 Go de mémoire graphique pour le modèle Cohere complet, hors surcoût d’inférence.',
          '**Système.** Il faut Linux avec systemd, Python 3.11 à 3.15 et une session Wayland ou X11.',
          '**Fichiers conservés.** La page de confidentialité précise que les sessions longues, les enregistrements de débogage et l’audio de récupération peuvent rester sur votre machine.',
          '**Performances.** Les taux d’erreur publiés viennent de Cohere ; nous n’avons rien mesuré.',
        ],
      },
      overview: {
        id: 'what-is-hyprwhspr',
        title: 'Qu’est-ce que hyprwhspr ?',
        content: [
          '**hyprwhspr est un outil de reconnaissance vocale pour tout le système Linux, écrit en Python et maintenu par un seul développeur.** La page de confidentialité indique qu’aucune entreprise ne le porte.',
          'Il propose cinq modes d’enregistrement (bascule, appui maintenu, automatique, continu et long), des remplacements de mots, des règles de collage par application, l’intégration à Waybar, Noctalia et Quickshell et une ligne de commande pilotable.',
          'Les moteurs locaux comprennent Parakeet, Cohere Transcribe, la famille Whisper et, à titre expérimental, Qwen3-ASR pour 30 langues. Des services cloud ou auto-hébergés restent possibles.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Sous Arch, l’installation passe par l’AUR ; Debian, Ubuntu, Fedora et openSUSE utilisent une ligne de commande.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Arch Linux',
            'Comment l’obtenir': '`yay -S hyprwhspr`, puis `hyprwhspr setup auto`',
          },
          {
            Option: 'Debian, Ubuntu, Fedora, openSUSE',
            'Comment l’obtenir': '`curl -fsSL https://hyprwhspr.com/install.sh | bash`',
          },
          {
            Option: 'Nix / NixOS',
            'Comment l’obtenir': 'Flake dans le dépôt ; signalé en bêta',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, licence MIT',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[hyprwhspr.com](https://hyprwhspr.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[hyprwhspr.com/privacy](https://hyprwhspr.com/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/goodroot/hyprwhspr](https://github.com/goodroot/hyprwhspr)',
          },
        ],
        note: 'Un terminal est nécessaire. L’installateur est interactif ; vous pouvez lire le script avant de le passer à bash. Sous Nix, la configuration démarre avec Cohere Nano sur CPU.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La page de confidentialité affirme que les moteurs locaux traitent l’audio sur votre matériel et que l’application n’a ni télémétrie ni statistiques d’usage.** Le téléchargement d’un modèle exige le réseau.',
          'Avec un service cloud comme OpenAI, Groq, ElevenLabs, Deepgram ou Google Gemini, votre audio part chez ce fournisseur, selon ses propres conditions.',
          'Le module Nix ajoute les utilisateurs listés au groupe input ; selon le guide Nix, cela permet de lire les périphériques d’entrée et d’injecter des frappes.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse l’application',
        items: [
          '**Utilisateurs de Hyprland, Sway, GNOME ou KDE** qui veulent un service de dictée commandé au clavier et scriptable.',
          '**Propriétaires d’un PC modeste** pouvant se contenter du modèle Nano ou d’un petit Whisper sur CPU.',
          '**Pas pour Windows ni macOS** : le projet ne vise que Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[Vocalinux](/fr/power-local-llm/vocalinux-review)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Application de bureau avec icône et réglages',
          },
          {
            Application: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Une application pour Mac, Windows et Linux',
          },
          {
            Application: '[OpenWhispr](/fr/power-local-llm/openwhispr-review)',
            Plateformes: 'Mac, Windows, Linux, iOS',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Ajoute les réunions et des offres cloud',
          },
        ],
        note: 'Vérifiez plateformes et tarifs actuels sur chaque site ; aucune n’a été comparée par un test.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'hyprwhspr peut-il transcrire un fichier audio ?',
            a: 'Oui. La commande `hyprwhspr transcribe` accepte des fichiers WAV ou MP3 et affiche le texte ou l’écrit dans un fichier.',
          },
          {
            q: 'Puis-je libérer le GPU pour un jeu ou un LLM local ?',
            a: 'D’après la documentation, le modèle peut être déchargé pendant que le service tourne, ou après un délai d’inactivité.',
          },
          {
            q: 'L’outil traduit-il la parole ?',
            a: 'Le projet indique qu’il traduit la parole vers l’anglais avec un modèle Whisper compatible.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'hyprwhspr convient aux utilisateurs de Linux à l’aise avec le terminal qui cherchent une dictée gratuite, configurable et locale. Hors des 14 langues de Cohere, choisissez le modèle vous-même et pensez à l’audio de récupération conservé sur le disque. Vitesse et précision restent les affirmations du projet.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site officiel](https://hyprwhspr.com)',
          '[Page de confidentialité](https://hyprwhspr.com/privacy)',
          '[Dépôt GitHub](https://github.com/goodroot/hyprwhspr)',
          '[Présentation des moteurs](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/OVERVIEW.md)',
          '[Guide Cohere Transcribe](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md)',
          '[Version 1.61.0](https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[Fiche Vocalinux](/fr/power-local-llm/vocalinux-review)',
          '[Fiche Handy](/fr/power-local-llm/handy-review)',
          '[Fiche OpenWhispr](/fr/power-local-llm/openwhispr-review)',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'hyprwhspr: dictado por voz local para Linux',
    seoTitle: 'hyprwhspr: dictado por voz local para Linux',
    intro: 'hyprwhspr es una herramienta de dictado gratuita para Linux, con licencia MIT, que convierte la voz en texto en la aplicación activa, con Wayland o X11. Esta reseña se basa en el sitio del proyecto, su documentación, el repositorio de GitHub y la página de versiones, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'hyprwhspr escribe lo que dices en cualquier app de Linux con modelos de voz en tu equipo. La instalación automática pone Cohere Transcribe, 14 idiomas.',
    twitterDescription: 'hyprwhspr escribe lo que dices en cualquier app de Linux con modelos de voz en tu equipo. La instalación automática pone Cohere Transcribe, 14 idiomas.',
    audience: 'Usuarios de Linux que quieren dictar en todo el sistema y conocer el modelo, los requisitos y el flujo de datos antes de instalar.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hyprwhspr reseña',
    targetKeywords: [
      'hyprwhspr reseña',
      'hyprwhspr idiomas',
      'dictado linux wayland',
      'voz a texto hyprland',
      'dictado whisper local linux',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR'],
    current_hardware_mentioned: ['NVIDIA'],
    leadAnswerBlock: '**hyprwhspr escribe lo que dice en cualquier aplicación de Linux con modelos que se ejecutan en su propio equipo.** **Su instalación automática elige Cohere Transcribe, que cubre 14 idiomas; otros idiomas pueden usar otro modelo, como Whisper.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué modelo instala la configuración automática de hyprwhspr?',
        answer: 'Cohere Transcribe 2.0: la variante Nano para dictar con CPU, o el modelo completo en una tarjeta NVIDIA con al menos 6 GB de VRAM total.',
        bullets: [
          'Los equipos AMD e Intel reciben Nano en la CPU salvo que elija un backend Vulkan.',
          'El proyecto indica 99 idiomas para Whisper turbo.',
          'Use hyprwhspr setup en lugar de setup auto para elegir.',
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
        label: '¿Qué es hyprwhspr?',
        anchor: 'what-is-hyprwhspr',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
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
            text: 'hyprwhspr es un servicio de dictado para Linux que graba con un atajo, transcribe con un modelo local o en la nube y pega el texto.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsa Super+Alt+D, habla, vuelve a pulsar y las palabras aparecen en la ventana que estaba usando.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.61.0 salió el 24 de diciembre de 2026, así que no corresponde aviso de proyecto inactivo.',
          'Precio y licencia: gratis con licencia MIT; la transcripción local no tiene costes de API.',
          'Plataforma: solo Linux con systemd, en Wayland o X11.',
          'Los motores en la nube son opcionales y envían el audio a la dirección que usted configure.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el sitio oficial, la documentación y el repositorio, consultados el 25 de diciembre de 2026. PromptQuorum no ejecutó hyprwhspr, por lo que no evalúa velocidad ni precisión.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Idiomas.** Cohere Transcribe cubre 14 idiomas; según el proyecto, entre ellos inglés, alemán, francés, español, japonés, chino y coreano. Si falta el suyo, elija otro modelo.',
          '**Memoria.** La documentación indica unos 1,8 GB de RAM para Nano en CPU y 4,3 GB de memoria gráfica para el modelo Cohere completo, sin contar la sobrecarga de inferencia.',
          '**Sistema.** Necesita Linux con systemd, Python 3.11 a 3.15 y una sesión Wayland o X11.',
          '**Archivos en disco.** La página de privacidad advierte que las sesiones largas, las grabaciones de depuración y el audio de recuperación pueden quedar en su equipo.',
          '**Cifras de rendimiento.** Las tasas de error publicadas son de Cohere; no hemos medido nada.',
        ],
      },
      overview: {
        id: 'what-is-hyprwhspr',
        title: '¿Qué es hyprwhspr?',
        content: [
          '**hyprwhspr es una herramienta de voz a texto para todo el sistema en Linux, escrita en Python y mantenida por un solo desarrollador.** La página de privacidad dice que no hay ninguna empresa detrás.',
          'Ofrece cinco modos de grabación (alternar, pulsar para hablar, automático, continuo y largo), sustitución de palabras, reglas de pegado por aplicación, integración con Waybar, Noctalia y Quickshell y una línea de órdenes programable.',
          'Los motores locales incluyen Parakeet, Cohere Transcribe, la familia Whisper y, de forma experimental, Qwen3-ASR para 30 idiomas. También admite servicios en la nube o propios.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**En Arch se instala desde AUR; Debian, Ubuntu, Fedora y openSUSE usan un instalador de una línea.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            Opción: 'Arch Linux',
            'Cómo obtenerlo': '`yay -S hyprwhspr` y luego `hyprwhspr setup auto`',
          },
          {
            Opción: 'Debian, Ubuntu, Fedora, openSUSE',
            'Cómo obtenerlo': '`curl -fsSL https://hyprwhspr.com/install.sh | bash`',
          },
          {
            Opción: 'Nix / NixOS',
            'Cómo obtenerlo': 'Flake en el repositorio; en beta',
          },
          {
            Opción: 'Precio',
            'Cómo obtenerlo': 'Gratis, licencia MIT',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerlo': '[hyprwhspr.com](https://hyprwhspr.com)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo obtenerlo': '[hyprwhspr.com/privacy](https://hyprwhspr.com/privacy)',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerlo': '[github.com/goodroot/hyprwhspr](https://github.com/goodroot/hyprwhspr)',
          },
        ],
        note: 'Hace falta un terminal. El instalador es interactivo; puede leer el script antes de pasarlo a bash. En Nix se empieza con Cohere Nano en la CPU.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La página de privacidad dice que los motores locales procesan el audio en su hardware y que la aplicación no tiene telemetría ni analítica.** Descargar un modelo requiere conexión.',
          'Si elige un servicio en la nube como OpenAI, Groq, ElevenLabs, Deepgram o Google Gemini, su audio va a ese proveedor bajo sus propias condiciones.',
          'El módulo de Nix añade a los usuarios indicados al grupo input, lo que según la guía de Nix permite leer dispositivos de entrada e inyectar pulsaciones.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Hyprland, Sway, GNOME o KDE** que quieren un dictado controlado por atajos y programable.',
          '**Quienes tienen un PC modesto** y pueden usar Nano o un Whisper pequeño en la CPU.',
          '**No para Windows ni macOS**: el proyecto solo apunta a Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[Vocalinux](/es/power-local-llm/vocalinux-review)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Aplicación de escritorio con icono y ajustes',
          },
          {
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Una sola app para Mac, Windows y Linux',
          },
          {
            App: '[OpenWhispr](/es/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Añade reuniones y planes en la nube',
          },
        ],
        note: 'Consulte plataformas y precios actuales en cada sitio; ninguna se ha probado frente a las otras.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede hyprwhspr transcribir un archivo de audio?',
            a: 'Sí. La orden `hyprwhspr transcribe` acepta archivos WAV o MP3 y muestra el texto o lo guarda en un archivo.',
          },
          {
            q: '¿Puedo liberar la GPU para un juego o un LLM local?',
            a: 'Según la documentación, se puede descargar el modelo mientras el servicio sigue activo, o tras un periodo de inactividad.',
          },
          {
            q: '¿Traduce la voz?',
            a: 'El proyecto dice que traduce la voz al inglés con un modelo Whisper compatible.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'hyprwhspr encaja con usuarios de Linux cómodos en el terminal que buscan un dictado gratuito, configurable y local. Si dicta fuera de los 14 idiomas de Cohere, elija el modelo usted mismo y tenga presente el audio de recuperación en disco. Velocidad y precisión son afirmaciones del proyecto.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio oficial](https://hyprwhspr.com)',
          '[Página de privacidad](https://hyprwhspr.com/privacy)',
          '[Repositorio de GitHub](https://github.com/goodroot/hyprwhspr)',
          '[Resumen de motores](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/OVERVIEW.md)',
          '[Guía de Cohere Transcribe](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md)',
          '[Versión 1.61.0](https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Vocalinux](/es/power-local-llm/vocalinux-review)',
          '[Reseña de Handy](/es/power-local-llm/handy-review)',
          '[Reseña de OpenWhispr](/es/power-local-llm/openwhispr-review)',
          '[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    title: 'hyprwhspr: digitação por voz local para Linux',
    seoTitle: 'hyprwhspr: digitação por voz local para Linux',
    intro: 'hyprwhspr é uma ferramenta de ditado gratuita para Linux, com licença MIT, que transforma fala em texto no aplicativo em foco, em Wayland ou X11. Esta análise se baseia no site do projeto, na documentação, no repositório do GitHub e na página de versões, lidos em 25 de dezembro de 2026; o PromptQuorum não a instalou nem testou.',
    metaDescription: 'hyprwhspr digita o que você fala em qualquer app do Linux com modelos de voz no seu hardware. A instalação automática traz o Cohere Transcribe, 14 idiomas.',
    twitterDescription: 'hyprwhspr digita o que você fala em qualquer app do Linux com modelos de voz no seu hardware. A instalação automática traz o Cohere Transcribe, 14 idiomas.',
    audience: 'Usuários de Linux que querem ditar em todo o sistema e saber o modelo, os requisitos e o fluxo de dados antes de instalar.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hyprwhspr análise',
    targetKeywords: [
      'hyprwhspr análise',
      'hyprwhspr idiomas',
      'ditado linux wayland',
      'voz para texto hyprland',
      'ditado whisper local linux',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR'],
    current_hardware_mentioned: ['NVIDIA'],
    leadAnswerBlock: '**hyprwhspr digita o que você fala em qualquer aplicativo do Linux com modelos que rodam no seu próprio hardware.** **A instalação automática escolhe o Cohere Transcribe, que cobre 14 idiomas; outros idiomas podem usar outro modelo, como o Whisper.**',
    quickAnswerTop: {
      pt: {
        question: 'Que modelo a configuração automática do hyprwhspr instala?',
        answer: 'Cohere Transcribe 2.0: a versão Nano para ditado na CPU, ou o modelo completo em placa NVIDIA com pelo menos 6 GB de VRAM total.',
        bullets: [
          'Sistemas AMD e Intel recebem o Nano na CPU, a menos que você escolha um backend Vulkan.',
          'O projeto informa 99 idiomas para o Whisper turbo.',
          'Use hyprwhspr setup em vez de setup auto para escolher.',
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
        label: 'O que é o hyprwhspr?',
        anchor: 'what-is-hyprwhspr',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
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
            text: 'hyprwhspr é um serviço de ditado para Linux que grava por atalho, transcreve com um modelo local ou na nuvem e cola o texto.',
          },
          {
            type: 'plain-terms',
            text: 'Você pressiona Super+Alt+D, fala, pressiona de novo e as palavras aparecem na janela em uso.',
          },
        ],
        items: [
          'Manutenção: a versão 1.61.0 saiu em 24 de dezembro de 2026, então não cabe aviso de projeto parado.',
          'Preço e licença: gratuito sob licença MIT; a transcrição local não tem custo de API.',
          'Plataforma: somente Linux com systemd, em Wayland ou X11.',
          'Os motores na nuvem são opcionais e enviam o áudio ao endereço que você configurar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site oficial, na documentação e no repositório, verificados em 25 de dezembro de 2026. O PromptQuorum não executou o hyprwhspr, então não avalia velocidade nem precisão.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Idiomas.** O Cohere Transcribe atende 14 idiomas; segundo o projeto, inglês, alemão, francês, espanhol, japonês, chinês e coreano estão entre eles. Se o seu faltar, escolha outro modelo.',
          '**Memória.** A documentação indica cerca de 1,8 GB de RAM para o Nano na CPU e 4,3 GB de memória de vídeo para o modelo Cohere completo, sem contar a sobrecarga de inferência.',
          '**Sistema.** É preciso Linux com systemd, Python 3.11 a 3.15 e uma sessão Wayland ou X11.',
          '**Arquivos no disco.** A página de privacidade avisa que sessões longas, gravações de depuração e áudio de recuperação podem ficar no seu computador.',
          '**Números de desempenho.** As taxas de erro publicadas são da própria Cohere; não medimos nada.',
        ],
      },
      overview: {
        id: 'what-is-hyprwhspr',
        title: 'O que é o hyprwhspr?',
        content: [
          '**hyprwhspr é uma ferramenta de voz para texto em todo o sistema Linux, escrita em Python e mantida por um único desenvolvedor.** A página de privacidade diz que não há empresa por trás.',
          'Oferece cinco modos de gravação (alternar, segurar para falar, automático, contínuo e longo), substituição de palavras, regras de colagem por aplicativo, integração com Waybar, Noctalia e Quickshell e linha de comando programável.',
          'Os motores locais incluem Parakeet, Cohere Transcribe, a família Whisper e, em caráter experimental, Qwen3-ASR para 30 idiomas. Também aceita serviços na nuvem ou próprios.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**No Arch, instale pelo AUR; Debian, Ubuntu, Fedora e openSUSE usam um instalador de uma linha.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            Opção: 'Arch Linux',
            'Como obter': '`yay -S hyprwhspr`, depois `hyprwhspr setup auto`',
          },
          {
            Opção: 'Debian, Ubuntu, Fedora, openSUSE',
            'Como obter': '`curl -fsSL https://hyprwhspr.com/install.sh | bash`',
          },
          {
            Opção: 'Nix / NixOS',
            'Como obter': 'Flake no repositório; em beta',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Gratuito, licença MIT',
          },
          {
            Opção: 'Site',
            'Como obter': '[hyprwhspr.com](https://hyprwhspr.com)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': '[hyprwhspr.com/privacy](https://hyprwhspr.com/privacy)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/goodroot/hyprwhspr](https://github.com/goodroot/hyprwhspr)',
          },
        ],
        note: 'É necessário um terminal. O instalador é interativo; você pode ler o script antes de enviá-lo ao bash. No Nix, a configuração começa com o Cohere Nano na CPU.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A página de privacidade diz que os motores locais processam o áudio no seu hardware e que o aplicativo não tem telemetria nem análise de uso.** Baixar um modelo exige rede.',
          'Se você escolher um serviço na nuvem como OpenAI, Groq, ElevenLabs, Deepgram ou Google Gemini, o áudio vai para esse fornecedor, sob os termos dele.',
          'O módulo Nix adiciona os usuários listados ao grupo input, o que, segundo o guia do Nix, permite ler dispositivos de entrada e injetar teclas.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Usuários de Hyprland, Sway, GNOME ou KDE** que querem um ditado acionado por atalho e programável.',
          '**Quem tem um PC modesto** e pode usar o Nano ou um Whisper pequeno na CPU.',
          '**Não serve para Windows ou macOS**: o projeto é só para Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            App: '[Vocalinux](/pt/power-local-llm/vocalinux-review)',
            Plataformas: 'Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Principal diferença': 'Aplicativo de desktop com ícone e janela de ajustes',
          },
          {
            App: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Um só app para Mac, Windows e Linux',
          },
          {
            App: '[OpenWhispr](/pt/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Inclui reuniões e planos na nuvem',
          },
        ],
        note: 'Confira plataformas e preços atuais em cada site; nenhum foi testado contra os outros.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O hyprwhspr transcreve arquivos de áudio?',
            a: 'Sim. O comando `hyprwhspr transcribe` aceita arquivos WAV ou MP3 e mostra o texto ou grava em arquivo.',
          },
          {
            q: 'Posso liberar a GPU para um jogo ou um LLM local?',
            a: 'Segundo a documentação, o modelo pode ser descarregado com o serviço ativo, ou após um tempo ocioso.',
          },
          {
            q: 'A ferramenta traduz a fala?',
            a: 'O projeto diz que traduz a fala para o inglês com um modelo Whisper compatível.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'hyprwhspr combina com usuários de Linux à vontade no terminal que querem um ditado gratuito, configurável e local. Fora dos 14 idiomas da Cohere, escolha o modelo você mesmo e lembre do áudio de recuperação no disco. Velocidade e precisão são alegações do projeto.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site oficial](https://hyprwhspr.com)',
          '[Página de privacidade](https://hyprwhspr.com/privacy)',
          '[Repositório no GitHub](https://github.com/goodroot/hyprwhspr)',
          '[Visão geral dos motores](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/OVERVIEW.md)',
          '[Guia do Cohere Transcribe](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md)',
          '[Versão 1.61.0](https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Vocalinux](/pt/power-local-llm/vocalinux-review)',
          '[Análise do Handy](/pt/power-local-llm/handy-review)',
          '[Análise do OpenWhispr](/pt/power-local-llm/openwhispr-review)',
          '[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    title: 'hyprwhspr：Linux向けローカル音声入力',
    seoTitle: 'hyprwhspr：Linux向けローカル音声入力',
    intro: 'hyprwhsprはMITライセンスの無料Linux向け音声入力ツールで、WaylandまたはX11で、使用中のアプリに音声をテキストとして入力します。この記事は公式サイト、ドキュメント、GitHubリポジトリ、リリースページを2026年12月25日に確認してまとめたもので、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'hyprwhsprは話した内容を、自分のPC上の音声モデルでLinuxの任意のアプリに入力します。自動セットアップはCohere Transcribe（14言語）を導入します。',
    twitterDescription: 'hyprwhsprは話した内容を、自分のPC上の音声モデルでLinuxの任意のアプリに入力します。自動セットアップはCohere Transcribe（14言語）を導入します。',
    audience: 'システム全体で音声入力を使いたく、導入前にモデル選び、必要条件、データの流れを知りたいLinuxユーザー。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hyprwhspr レビュー',
    targetKeywords: [
      'hyprwhspr レビュー',
      'hyprwhspr 対応言語',
      'linux 音声入力 wayland',
      'hyprland 音声認識',
      'ローカル whisper 音声入力',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR'],
    current_hardware_mentioned: ['NVIDIA'],
    leadAnswerBlock: '**hyprwhsprは手元のハードウェアで動く音声モデルを使い、話した内容をLinuxのアプリに入力します。** **自動セットアップは14言語に対応するCohere Transcribeを選び、ほかの言語にはWhisperなど別のモデルを使えます。**',
    quickAnswerTop: {
      ja: {
        question: 'hyprwhsprの自動設定はどのモデルを入れますか。',
        answer: 'Cohere Transcribe 2.0です。CPU入力用はNano版、合計VRAMが6GB以上のNVIDIAカードではフルモデルになります。',
        bullets: [
          'AMDとIntelはVulkanバックエンドを選ばない限りCPU上のNanoになります。',
          'Whisper turboは99言語と案内されています。',
          '自分で選ぶにはsetup autoではなくsetupを実行します。',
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
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'hyprwhsprとは',
        anchor: 'what-is-hyprwhspr',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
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
        label: '競合と代替アプリ',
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
            text: 'hyprwhsprはホットキーで録音し、ローカルまたはクラウドの音声モデルで文字起こしして貼り付けるLinux向けの音声入力サービスです。',
          },
          {
            type: 'plain-terms',
            text: 'Super+Alt+Dを押して話し、もう一度押すと、作業中のウィンドウに言葉が現れます。',
          },
        ],
        items: [
          '保守状況：バージョン1.61.0は2026年12月24日公開で、更新停止の警告は該当しません。',
          '価格とライセンス：MITライセンスで無料。ローカル文字起こしにAPI料金はかかりません。',
          '対応環境：systemdを使うLinuxのみ。WaylandまたはX11。',
          'クラウドエンジンは任意で、設定した送信先に音声を送ります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、ドキュメント、リポジトリを2026年12月25日に確認した内容です。実際には動かしていないため、速度と精度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**対応言語。** Cohere Transcribeは14言語で、プロジェクトによれば英語、ドイツ語、フランス語、スペイン語、日本語、中国語、韓国語を含みます。使う言語がなければ別のモデルを選びます。',
          '**メモリ。** ドキュメントの目安は、CPU上のNanoで約1.8GBのRAM、Cohereのフルモデルで約4.3GBのGPUメモリです（推論分は別）。',
          '**システム。** systemdを使うLinux、Python 3.11～3.15、WaylandかX11のセッションが必要です。',
          '**残るファイル。** プライバシーページによると、長時間録音、デバッグ録音、復旧用の音声が端末に残ることがあります。',
          '**性能の数値。** 公開されている誤り率はCohere自身のもので、当サイトの測定ではありません。',
        ],
      },
      overview: {
        id: 'what-is-hyprwhspr',
        title: 'hyprwhsprとは',
        content: [
          '**hyprwhsprはLinux全体で使える音声テキスト変換ツールで、Pythonで書かれ、開発者1人が保守しています。** プライバシーページでは背後に企業はないと説明されています。',
          '録音モードはトグル、プッシュトゥトーク、自動、連続、長文の5種類。単語の置換、アプリ別の貼り付けルール、Waybar・Noctalia・Quickshell連携、スクリプトから操作できるCLIがあります。',
          'ローカルエンジンはParakeet、Cohere Transcribe、Whisper系、実験的な30言語対応のQwen3-ASRです。クラウドや自前サーバーも指定できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**ArchはAURから、Debian・Ubuntu・Fedora・openSUSEは1行のインストーラーを使います。**'],
        columns: ['項目', '入手方法'],
        rows: [
          {
            '項目': 'Arch Linux',
            '入手方法': '`yay -S hyprwhspr` の後に `hyprwhspr setup auto`',
          },
          {
            '項目': 'Debian、Ubuntu、Fedora、openSUSE',
            '入手方法': '`curl -fsSL https://hyprwhspr.com/install.sh | bash`',
          },
          {
            '項目': 'Nix / NixOS',
            '入手方法': 'リポジトリのflake（ベータ）',
          },
          {
            '項目': '価格',
            '入手方法': '無料、MITライセンス',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[hyprwhspr.com](https://hyprwhspr.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[hyprwhspr.com/privacy](https://hyprwhspr.com/privacy)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/goodroot/hyprwhspr](https://github.com/goodroot/hyprwhspr)',
          },
        ],
        note: '端末操作が必要です。インストーラーは対話式で、bashに渡す前にスクリプトを読むこともできます。NixではCPU上のCohere Nanoから始まります。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーページは、ローカルバックエンドでは音声を手元の端末で処理し、アプリにテレメトリや解析はないとしています。** モデルのダウンロードには通信が必要です。',
          'OpenAI、Groq、ElevenLabs、Deepgram、Google Geminiなどのクラウドを選ぶと、音声はその事業者に送られ、各社の規約が適用されます。',
          'Nixモジュールは指定ユーザーをinputグループに追加します。Nixの案内によると、入力デバイスの読み取りとキー入力の注入が可能になります。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Hyprland、Sway、GNOME、KDEの利用者**で、ホットキー操作でスクリプト化できる音声入力が欲しい人。',
          '**控えめなPCの人**で、NanoモデルかCPUで動く小さなWhisperを使う場合。',
          '**WindowsやmacOSには向きません。** 対象はLinuxのみです。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', '対応OS', '価格／ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Vocalinux](/ja/power-local-llm/vocalinux-review)',
            '対応OS': 'Linux',
            '価格／ライセンス': '無料 / AGPL-3.0',
            '主な違い': 'トレイアイコンと設定画面があるデスクトップアプリ',
          },
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'Mac・Windows・Linuxを1つでカバー',
          },
          {
            'アプリ': '[OpenWhispr](/ja/power-local-llm/openwhispr-review)',
            '対応OS': 'Mac, Windows, Linux, iOS',
            '価格／ライセンス': 'フリーミアム / MIT',
            '主な違い': '会議の文字起こしとクラウドプランを追加',
          },
        ],
        note: '対応OSと料金は各公式ページで確認してください。比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'hyprwhsprで音声ファイルを文字起こしできますか。',
            a: 'できます。`hyprwhspr transcribe` はWAVやMP3を読み込み、テキストを表示するかファイルに書き出します。',
          },
          {
            q: 'ゲームやローカルLLMのためにGPUを空けられますか。',
            a: 'ドキュメントによると、サービスを動かしたままモデルを解放したり、無操作時に自動解放したりできます。',
          },
          {
            q: '音声の翻訳はできますか。',
            a: '対応するWhisperモデルを使えば音声を英語に翻訳できると案内されています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'hyprwhsprは端末操作に慣れ、設定を細かく調整できる無料のローカル音声入力を探すLinuxユーザーに向いています。Cohereの14言語以外で使うならモデルを自分で選び、復旧用の音声がディスクに残る点も考慮してください。速度と精度はあくまでプロジェクトの説明です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[公式サイト](https://hyprwhspr.com)',
          '[プライバシーページ](https://hyprwhspr.com/privacy)',
          '[GitHubリポジトリ](https://github.com/goodroot/hyprwhspr)',
          '[バックエンド一覧](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/OVERVIEW.md)',
          '[Cohere Transcribeの解説](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md)',
          '[リリース1.61.0](https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Vocalinuxレビュー](/ja/power-local-llm/vocalinux-review)',
          '[Handyレビュー](/ja/power-local-llm/handy-review)',
          '[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review)',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'hyprwhspr：Linux 本地语音输入',
    seoTitle: 'hyprwhspr：Linux 本地语音输入',
    intro: 'hyprwhspr 是一款采用 MIT 许可证的免费 Linux 听写工具，可在 Wayland 或 X11 下把语音输入到当前应用。本文依据项目官网、文档、GitHub 仓库和发布页面整理，读取日期为 2026 年 12 月 25 日；PromptQuorum 未安装或测试过该工具。',
    metaDescription: 'hyprwhspr 使用你自己硬件上的语音模型，把你说的话输入到任何 Linux 应用。自动安装会装上支持 14 种语言的 Cohere Transcribe。',
    twitterDescription: 'hyprwhspr 使用你自己硬件上的语音模型，把你说的话输入到任何 Linux 应用。自动安装会装上支持 14 种语言的 Cohere Transcribe。',
    audience: '想在整个系统中用语音打字，并希望安装前了解模型选择、系统要求和数据流向的 Linux 用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hyprwhspr 评测',
    targetKeywords: ['hyprwhspr 评测', 'hyprwhspr 支持语言', 'linux 听写 wayland', 'hyprland 语音转文字', '本地 whisper 听写'],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR'],
    current_hardware_mentioned: ['NVIDIA'],
    leadAnswerBlock: '**hyprwhspr 使用在你自己硬件上运行的语音模型，把你说的话输入任意 Linux 应用。** **自动安装会选用支持 14 种语言的 Cohere Transcribe；其他语言可改用 Whisper 等其他模型。**',
    quickAnswerTop: {
      zh: {
        question: 'hyprwhspr 自动配置会安装哪个模型？',
        answer: 'Cohere Transcribe 2.0：CPU 听写使用 Nano 版；总显存至少 6 GB 的 NVIDIA 显卡使用完整版。',
        bullets: [
          'AMD 和 Intel 系统默认在 CPU 上运行 Nano，除非手动选择 Vulkan 后端。',
          '项目称 Whisper turbo 支持 99 种语言。',
          '要自己选择，请运行 setup 而不是 setup auto。',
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
        label: 'hyprwhspr 是什么？',
        anchor: 'what-is-hyprwhspr',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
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
        label: '同类应用与替代方案',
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
            text: 'hyprwhspr 是一个 Linux 听写服务：按快捷键录音，用本地或云端语音模型转写，再把文字粘贴出来。',
          },
          {
            type: 'plain-terms',
            text: '按 Super+Alt+D，开口说话，再按一次，文字就出现在你正在使用的窗口里。',
          },
        ],
        items: [
          '维护情况：1.61.0 版本发布于 2026 年 12 月 24 日，不适用停止更新警告。',
          '价格与许可证：MIT 许可证，免费；本地转写没有 API 费用。',
          '平台：仅支持使用 systemd 的 Linux，Wayland 或 X11。',
          '云端引擎为可选项，会把音频发送到你配置的地址。',
        ],
        callouts: [
          {
            type: 'note',
            text: '内容依据官网、文档和仓库，核对日期 2026 年 12 月 25 日。我们没有运行过 hyprwhspr，因此不评价速度和准确率。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**语言覆盖。** Cohere Transcribe 支持 14 种语言，项目称其中包括英语、德语、法语、西班牙语、日语、中文和韩语。如果没有你的语言，请换模型。',
          '**内存。** 文档给出的大致值为：CPU 运行 Nano 约需 1.8 GB 内存，完整版 Cohere 模型约需 4.3 GB 显存，推理开销另计。',
          '**系统。** 需要使用 systemd 的 Linux、Python 3.11 至 3.15，以及 Wayland 或 X11 会话。',
          '**本地残留文件。** 隐私页面说明，长时录音、调试录音和恢复用音频可能保留在你的电脑上。',
          '**性能数字。** 项目中的错误率来自 Cohere 自己，并非我们的实测。',
        ],
      },
      overview: {
        id: 'what-is-hyprwhspr',
        title: 'hyprwhspr 是什么？',
        content: [
          '**hyprwhspr 是面向 Linux 的全系统语音转文字工具，用 Python 编写，由一名开发者维护。** 隐私页面称其背后没有公司。',
          '提供五种录音模式（切换、按住说话、自动、连续、长文）、词语替换、按应用设置粘贴规则、Waybar、Noctalia 和 Quickshell 集成，以及可供脚本调用的命令行。',
          '本地引擎包括 Parakeet、Cohere Transcribe、Whisper 系列，以及实验性的支持 30 种语言的 Qwen3-ASR；也可以改用云端或自建服务。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**Arch 用户从 AUR 安装；Debian、Ubuntu、Fedora 和 openSUSE 使用一行安装脚本。**'],
        columns: ['项目', '获取方式'],
        rows: [
          {
            '项目': 'Arch Linux',
            '获取方式': '先 `yay -S hyprwhspr`，再 `hyprwhspr setup auto`',
          },
          {
            '项目': 'Debian、Ubuntu、Fedora、openSUSE',
            '获取方式': '`curl -fsSL https://hyprwhspr.com/install.sh | bash`',
          },
          {
            '项目': 'Nix / NixOS',
            '获取方式': '仓库中的 flake，标注为测试版',
          },
          {
            '项目': '价格',
            '获取方式': '免费，MIT 许可证',
          },
          {
            '项目': '官网',
            '获取方式': '[hyprwhspr.com](https://hyprwhspr.com)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[hyprwhspr.com/privacy](https://hyprwhspr.com/privacy)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/goodroot/hyprwhspr](https://github.com/goodroot/hyprwhspr)',
          },
        ],
        note: '需要使用终端。安装程序是交互式的，你可以先阅读脚本再交给 bash。Nix 下默认从 CPU 上的 Cohere Nano 开始。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**隐私页面称，本地后端在你的硬件上处理音频，应用没有遥测或统计分析。** 下载模型需要联网。',
          '如果选择 OpenAI、Groq、ElevenLabs、Deepgram 或 Google Gemini 等云端后端，音频会发送给该服务商，并适用其条款。',
          'Nix 模块会把指定用户加入 input 组；Nix 指南说明这允许读取输入设备并注入按键。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**Hyprland、Sway、GNOME 或 KDE 用户**，想要快捷键驱动、可脚本化的听写服务。',
          '**配置一般的电脑**，可用 Nano 模型或在 CPU 上跑小型 Whisper。',
          '**不适合 Windows 或 macOS 用户**，该项目只面向 Linux。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类应用与替代方案',
        columns: ['应用', '平台', '价格／许可证', '主要区别'],
        rows: [
          {
            '应用': '[Vocalinux](/zh/power-local-llm/vocalinux-review)',
            '平台': 'Linux',
            '价格／许可证': '免费 / AGPL-3.0',
            '主要区别': '带托盘图标和设置窗口的桌面应用',
          },
          {
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac, Windows, Linux',
            '价格／许可证': '免费 / MIT',
            '主要区别': '一个应用覆盖 Mac、Windows、Linux',
          },
          {
            '应用': '[OpenWhispr](/zh/power-local-llm/openwhispr-review)',
            '平台': 'Mac, Windows, Linux, iOS',
            '价格／许可证': '免费增值 / MIT',
            '主要区别': '另有会议转写和云端套餐',
          },
        ],
        note: '当前平台和价格请以各项目页面为准；我们没有做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'hyprwhspr 能转写音频文件吗？',
            a: '可以。`hyprwhspr transcribe` 接受 WAV 或 MP3 文件，输出文字或写入文件。',
          },
          {
            q: '能为游戏或本地 LLM 腾出显存吗？',
            a: '文档说明可以在服务运行时卸载模型，也可以设置闲置超时自动释放。',
          },
          {
            q: '它能翻译语音吗？',
            a: '项目称使用兼容的 Whisper 模型可以把语音翻译成英语。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'hyprwhspr 适合熟悉终端、想要免费且可细调的本地听写服务的 Linux 用户。如果你的语言不在 Cohere 的 14 种之内，请自己选择模型，并留意磁盘上可能保留的恢复音频。速度与准确率仍只是项目方的说法。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[官方网站](https://hyprwhspr.com)',
          '[隐私页面](https://hyprwhspr.com/privacy)',
          '[GitHub 仓库](https://github.com/goodroot/hyprwhspr)',
          '[后端概览](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/OVERVIEW.md)',
          '[Cohere Transcribe 指南](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md)',
          '[1.61.0 版本说明](https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Vocalinux 评测](/zh/power-local-llm/vocalinux-review)',
          '[Handy 评测](/zh/power-local-llm/handy-review)',
          '[OpenWhispr 评测](/zh/power-local-llm/openwhispr-review)',
          '[本地 LLM 软件目录](/zh/directory)——本地 AI 工具完整清单。',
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
    title: 'hyprwhspr: كتابة صوتية محلية على لينكس',
    seoTitle: 'hyprwhspr: كتابة صوتية محلية على لينكس',
    intro: 'hyprwhspr أداة إملاء مجانية لنظام Linux بترخيص MIT، تحوّل الكلام إلى نص في التطبيق النشط على Wayland أو X11. تستند هذه المراجعة إلى موقع المشروع ووثائقه ومستودع GitHub وصفحة الإصدارات، وقد قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum الأداة ولم يختبرها.',
    metaDescription: 'يكتب hyprwhspr ما تقوله في أي تطبيق على لينكس بنماذج صوتية على جهازك. يثبّت الإعداد التلقائي Cohere Transcribe الذي يدعم 14 لغة.',
    twitterDescription: 'يكتب hyprwhspr ما تقوله في أي تطبيق على لينكس بنماذج صوتية على جهازك. يثبّت الإعداد التلقائي Cohere Transcribe الذي يدعم 14 لغة.',
    audience: 'مستخدمو Linux الذين يريدون الإملاء الصوتي في النظام كله ومعرفة النموذج والمتطلبات وتدفق البيانات قبل التثبيت.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة hyprwhspr',
    targetKeywords: [
      'مراجعة hyprwhspr',
      'لغات hyprwhspr',
      'إملاء صوتي linux wayland',
      'تحويل الكلام إلى نص hyprland',
      'إملاء whisper محلي',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR'],
    current_hardware_mentioned: ['NVIDIA'],
    leadAnswerBlock: '**يكتب hyprwhspr ما تقوله في أي تطبيق على Linux باستخدام نماذج صوتية تعمل على جهازك.** **يختار الإعداد التلقائي Cohere Transcribe الذي يدعم 14 لغة، ويمكن للغات الأخرى استخدام نموذج مختلف مثل Whisper.**',
    quickAnswerTop: {
      ar: {
        question: 'أي نموذج يثبّته الإعداد التلقائي في hyprwhspr؟',
        answer: 'Cohere Transcribe 2.0: نسخة Nano للإملاء على المعالج، أو النموذج الكامل على بطاقة NVIDIA بذاكرة إجمالية 6 GB على الأقل.',
        bullets: [
          'أجهزة AMD وIntel تحصل على Nano على المعالج ما لم تختر محرك Vulkan.',
          'يذكر المشروع 99 لغة لنموذج Whisper turbo.',
          'للاختيار بنفسك شغّل setup بدلًا من setup auto.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو hyprwhspr؟',
        anchor: 'what-is-hyprwhspr',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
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
            text: 'hyprwhspr خدمة إملاء على Linux تسجّل باختصار لوحة المفاتيح وتفرّغ الصوت بنموذج محلي أو سحابي ثم تلصق النص.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط Super+Alt+D وتتحدث ثم تضغط مرة أخرى فتظهر الكلمات في النافذة التي تعمل فيها.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.61.0 في 24 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'السعر والترخيص: مجاني بترخيص MIT، ولا رسوم API على التفريغ المحلي.',
          'المنصة: Linux مع systemd فقط، على Wayland أو X11.',
          'المحركات السحابية اختيارية وترسل الصوت إلى العنوان الذي تحدده.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى الموقع الرسمي والوثائق والمستودع، بتاريخ التحقق 25 ديسمبر 2026. لم نشغّل hyprwhspr، لذلك لا نقيّم السرعة أو الدقة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**تغطية اللغات.** يعالج Cohere Transcribe أربع عشرة لغة، ومنها وفق المشروع الإنجليزية والألمانية والفرنسية والإسبانية واليابانية والصينية والكورية والعربية. إن غابت لغتك فاختر نموذجًا آخر.',
          '**الذاكرة.** تقدّر الوثائق نحو 1.8 GB من RAM لنسخة Nano على المعالج و4.3 GB من ذاكرة البطاقة للنموذج الكامل، دون كلفة الاستدلال.',
          '**النظام.** تحتاج إلى Linux مع systemd وPython من 3.11 إلى 3.15 وجلسة Wayland أو X11.',
          '**ملفات على القرص.** تذكر صفحة الخصوصية أن التسجيلات الطويلة وتسجيلات التصحيح وصوت الاستعادة قد تبقى على جهازك.',
          '**أرقام الأداء.** معدلات الخطأ المنشورة من Cohere نفسها، وليست قياساتنا.',
        ],
      },
      overview: {
        id: 'what-is-hyprwhspr',
        title: 'ما هو hyprwhspr؟',
        content: [
          '**hyprwhspr أداة لتحويل الكلام إلى نص على مستوى نظام Linux، مكتوبة بلغة Python ويشرف عليها مطوّر واحد.** وتقول صفحة الخصوصية إنه لا توجد شركة وراءها.',
          'تقدم خمسة أوضاع تسجيل (تبديل، اضغط للتحدث، تلقائي، مستمر، مطوّل) واستبدال الكلمات وقواعد لصق لكل تطبيق وتكاملًا مع Waybar وNoctalia وQuickshell وسطر أوامر قابلًا للبرمجة.',
          'تشمل المحركات المحلية Parakeet وCohere Transcribe وعائلة Whisper، وبشكل تجريبي Qwen3-ASR لثلاثين لغة. ويمكن استخدام خدمات سحابية أو خادم خاص بدلًا منها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يثبَّت على Arch من AUR، وعلى Debian وUbuntu وFedora وopenSUSE بأمر من سطر واحد.**',
        ],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'Arch Linux',
            'طريقة الحصول': '`yay -S hyprwhspr` ثم `hyprwhspr setup auto`',
          },
          {
            'الخيار': 'Debian, Ubuntu, Fedora, openSUSE',
            'طريقة الحصول': '`curl -fsSL https://hyprwhspr.com/install.sh | bash`',
          },
          {
            'الخيار': 'Nix / NixOS',
            'طريقة الحصول': 'حزمة flake في المستودع، نسخة تجريبية',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني، ترخيص MIT',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[hyprwhspr.com](https://hyprwhspr.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[hyprwhspr.com/privacy](https://hyprwhspr.com/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/goodroot/hyprwhspr](https://github.com/goodroot/hyprwhspr)',
          },
        ],
        note: 'يلزم استخدام الطرفية. المثبّت تفاعلي، ويمكنك قراءة السكربت قبل تمريره إلى bash. في Nix يبدأ الإعداد بنموذج Cohere Nano على المعالج.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول صفحة الخصوصية إن المحركات المحلية تعالج الصوت على جهازك وإن التطبيق بلا قياس عن بُعد أو تحليلات.** ويتطلب تنزيل النموذج اتصالًا بالشبكة.',
          'إذا اخترت خدمة سحابية مثل OpenAI أو Groq أو ElevenLabs أو Deepgram أو Google Gemini فسيُرسل صوتك إلى ذلك المزوّد وفق شروطه.',
          'تضيف وحدة Nix المستخدمين المحددين إلى مجموعة input، ويقول دليل Nix إن ذلك يتيح قراءة أجهزة الإدخال وحقن ضغطات المفاتيح.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Hyprland أو Sway أو GNOME أو KDE** الذين يريدون إملاءً يعمل باختصارات ويمكن برمجته.',
          '**أصحاب الأجهزة المتواضعة** الذين يكفيهم نموذج Nano أو Whisper صغير على المعالج.',
          '**لا يناسب Windows أو macOS**، فالمشروع مخصص لنظام Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[Vocalinux](/ar/power-local-llm/vocalinux-review)',
            'المنصات': 'Linux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الأساسي': 'تطبيق مكتبي بأيقونة ونافذة إعدادات',
          },
          {
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'تطبيق واحد لأنظمة Mac وWindows وLinux',
          },
          {
            'التطبيق': '[OpenWhispr](/ar/power-local-llm/openwhispr-review)',
            'المنصات': 'Mac, Windows, Linux, iOS',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / MIT',
            'الفرق الأساسي': 'يضيف تفريغ الاجتماعات وخططًا سحابية',
          },
        ],
        note: 'راجع المنصات والأسعار الحالية في موقع كل مشروع؛ لم نختبر أيًا منها مقابل الآخر.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يفرّغ hyprwhspr ملفًا صوتيًا؟',
            a: 'نعم. يقبل الأمر `hyprwhspr transcribe` ملفات WAV أو MP3 ويعرض النص أو يحفظه في ملف.',
          },
          {
            q: 'هل أستطيع تحرير البطاقة الرسومية للعبة أو نموذج LLM محلي؟',
            a: 'تفيد الوثائق بأنه يمكن تفريغ النموذج من الذاكرة مع بقاء الخدمة، أو بعد مدة خمول.',
          },
          {
            q: 'هل يترجم الكلام؟',
            a: 'يقول المشروع إنه يترجم الكلام إلى الإنجليزية باستخدام نموذج Whisper متوافق.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب hyprwhspr مستخدمي Linux المعتادين على الطرفية الباحثين عن إملاء مجاني قابل للضبط بنماذج محلية. إن كانت لغتك خارج لغات Cohere الأربع عشرة فاختر النموذج بنفسك، وانتبه لصوت الاستعادة المحفوظ على القرص. وتبقى السرعة والدقة ادعاءات المشروع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الموقع الرسمي](https://hyprwhspr.com)',
          '[صفحة الخصوصية](https://hyprwhspr.com/privacy)',
          '[مستودع GitHub](https://github.com/goodroot/hyprwhspr)',
          '[نظرة على المحركات](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/OVERVIEW.md)',
          '[دليل Cohere Transcribe](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md)',
          '[الإصدار 1.61.0](https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Vocalinux](/ar/power-local-llm/vocalinux-review)',
          '[مراجعة Handy](/ar/power-local-llm/handy-review)',
          '[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review)',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'hyprwhspr: 리눅스용 로컬 음성 입력',
    seoTitle: 'hyprwhspr: 리눅스용 로컬 음성 입력',
    intro: 'hyprwhspr는 MIT 라이선스의 무료 Linux용 받아쓰기 도구로, Wayland 또는 X11에서 현재 앱에 음성을 텍스트로 입력합니다. 이 글은 프로젝트 사이트, 문서, GitHub 저장소, 릴리스 페이지를 2026년 12월 25일에 확인해 정리한 것이며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'hyprwhspr는 내 하드웨어의 음성 모델로 말한 내용을 어떤 리눅스 앱에도 입력합니다. 자동 설정은 14개 언어를 지원하는 Cohere Transcribe를 설치합니다.',
    twitterDescription: 'hyprwhspr는 내 하드웨어의 음성 모델로 말한 내용을 어떤 리눅스 앱에도 입력합니다. 자동 설정은 14개 언어를 지원하는 Cohere Transcribe를 설치합니다.',
    audience: '시스템 전체에서 음성 입력을 쓰고 싶고 설치 전에 모델 선택, 필요 조건, 데이터 흐름을 알고 싶은 Linux 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hyprwhspr 리뷰',
    targetKeywords: [
      'hyprwhspr 리뷰',
      'hyprwhspr 지원 언어',
      'linux 받아쓰기 wayland',
      'hyprland 음성 인식',
      '로컬 whisper 받아쓰기',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR'],
    current_hardware_mentioned: ['NVIDIA'],
    leadAnswerBlock: '**hyprwhspr는 사용자의 하드웨어에서 실행되는 음성 모델로 말한 내용을 Linux 앱에 입력합니다.** **자동 설정은 14개 언어를 지원하는 Cohere Transcribe를 고르며, 다른 언어는 Whisper 같은 다른 모델을 쓸 수 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'hyprwhspr 자동 설정은 어떤 모델을 설치합니까?',
        answer: 'Cohere Transcribe 2.0입니다. CPU 받아쓰기에는 Nano, 총 VRAM 6GB 이상의 NVIDIA 카드에는 전체 모델을 설치합니다.',
        bullets: [
          'AMD와 Intel 시스템은 Vulkan 백엔드를 고르지 않으면 CPU의 Nano를 씁니다.',
          '프로젝트는 Whisper turbo가 99개 언어를 지원한다고 밝힙니다.',
          '직접 고르려면 setup auto 대신 setup을 실행합니다.',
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
        label: 'hyprwhspr란?',
        anchor: 'what-is-hyprwhspr',
      },
      {
        label: '다운로드 방법',
        anchor: 'get-it',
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
        label: '경쟁 앱과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '총평',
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
            text: 'hyprwhspr는 단축키로 녹음하고 로컬 또는 클라우드 음성 모델로 전사해 붙여 넣는 Linux 받아쓰기 서비스입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Super+Alt+D를 누르고 말한 뒤 다시 누르면 작업 중인 창에 글이 나타납니다.',
          },
        ],
        items: [
          '유지 관리: 1.61.0 버전이 2026년 12월 24일에 공개되어 방치 경고 대상이 아닙니다.',
          '가격과 라이선스: MIT 라이선스 무료이며 로컬 전사에는 API 비용이 없습니다.',
          '플랫폼: systemd를 쓰는 Linux 전용, Wayland 또는 X11.',
          '클라우드 엔진은 선택 사항이며 설정한 주소로 음성을 보냅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 사이트, 문서, 저장소를 2026년 12월 25일에 확인한 내용입니다. 직접 실행하지 않았으므로 속도와 정확도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**언어 범위.** Cohere Transcribe는 14개 언어를 처리하며, 프로젝트에 따르면 영어, 독일어, 프랑스어, 스페인어, 일본어, 중국어, 한국어가 포함됩니다. 필요한 언어가 없으면 다른 모델을 고릅니다.',
          '**메모리.** 문서 기준으로 CPU의 Nano는 RAM 약 1.8GB, Cohere 전체 모델은 GPU 메모리 약 4.3GB가 필요하며 추론 부담은 별도입니다.',
          '**시스템.** systemd를 쓰는 Linux, Python 3.11~3.15, Wayland 또는 X11 세션이 필요합니다.',
          '**남는 파일.** 개인정보 페이지에 따르면 장시간 녹음, 디버그 녹음, 복구용 음성이 컴퓨터에 남을 수 있습니다.',
          '**성능 수치.** 공개된 오류율은 Cohere가 낸 것이며 저희 측정값이 아닙니다.',
        ],
      },
      overview: {
        id: 'what-is-hyprwhspr',
        title: 'hyprwhspr란?',
        content: [
          '**hyprwhspr는 Linux 전체에서 쓰는 음성 텍스트 변환 도구로, Python으로 작성되었고 개발자 한 명이 관리합니다.** 개인정보 페이지는 배후에 회사가 없다고 설명합니다.',
          '녹음 모드는 토글, 누르고 말하기, 자동, 연속, 장문의 다섯 가지이며 단어 치환, 앱별 붙여넣기 규칙, Waybar·Noctalia·Quickshell 연동, 스크립트용 명령줄을 제공합니다.',
          '로컬 엔진은 Parakeet, Cohere Transcribe, Whisper 계열, 실험적인 30개 언어 Qwen3-ASR입니다. 클라우드나 자체 서버도 지정할 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 방법',
        content: ['**Arch는 AUR에서, Debian·Ubuntu·Fedora·openSUSE는 한 줄 설치 스크립트를 사용합니다.**'],
        columns: ['항목', '받는 방법'],
        rows: [
          {
            '항목': 'Arch Linux',
            '받는 방법': '`yay -S hyprwhspr` 후 `hyprwhspr setup auto`',
          },
          {
            '항목': 'Debian, Ubuntu, Fedora, openSUSE',
            '받는 방법': '`curl -fsSL https://hyprwhspr.com/install.sh | bash`',
          },
          {
            '항목': 'Nix / NixOS',
            '받는 방법': '저장소의 flake, 베타',
          },
          {
            '항목': '가격',
            '받는 방법': '무료, MIT 라이선스',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[hyprwhspr.com](https://hyprwhspr.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[hyprwhspr.com/privacy](https://hyprwhspr.com/privacy)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/goodroot/hyprwhspr](https://github.com/goodroot/hyprwhspr)',
          },
        ],
        note: '터미널이 필요합니다. 설치 프로그램은 대화형이며 bash에 넘기기 전에 스크립트를 읽어 볼 수 있습니다. Nix에서는 CPU의 Cohere Nano로 시작합니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개인정보 페이지는 로컬 백엔드가 사용자 하드웨어에서 음성을 처리하며 앱에 원격 분석이 없다고 밝힙니다.** 모델 내려받기에는 네트워크가 필요합니다.',
          'OpenAI, Groq, ElevenLabs, Deepgram, Google Gemini 같은 클라우드 백엔드를 고르면 음성이 해당 업체로 전송되고 그 약관이 적용됩니다.',
          'Nix 모듈은 지정한 사용자를 input 그룹에 추가합니다. Nix 안내에 따르면 입력 장치를 읽고 키 입력을 주입할 수 있게 됩니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**Hyprland, Sway, GNOME, KDE 사용자** 중 단축키로 동작하고 스크립트화할 수 있는 받아쓰기를 원하는 분.',
          '**사양이 낮은 PC 사용자** 중 Nano나 작은 Whisper를 CPU로 쓸 수 있는 분.',
          '**Windows나 macOS에는 맞지 않습니다.** 대상은 Linux뿐입니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[Vocalinux](/ko/power-local-llm/vocalinux-review)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '트레이 아이콘과 설정 창이 있는 데스크톱 앱',
          },
          {
            '앱': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Mac·Windows·Linux를 하나로 지원',
          },
          {
            '앱': '[OpenWhispr](/ko/power-local-llm/openwhispr-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '회의 전사와 클라우드 요금제 추가',
          },
        ],
        note: '현재 지원 플랫폼과 가격은 각 프로젝트 페이지에서 확인하십시오. 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'hyprwhspr로 음성 파일을 전사할 수 있습니까?',
            a: '가능합니다. `hyprwhspr transcribe` 명령은 WAV나 MP3를 받아 글을 출력하거나 파일로 저장합니다.',
          },
          {
            q: '게임이나 로컬 LLM을 위해 GPU를 비울 수 있습니까?',
            a: '문서에 따르면 서비스를 켠 채 모델을 내리거나 유휴 시간이 지나면 해제할 수 있습니다.',
          },
          {
            q: '음성을 번역합니까?',
            a: '호환되는 Whisper 모델로 음성을 영어로 번역할 수 있다고 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'hyprwhspr는 터미널에 익숙하고 무료이면서 세밀하게 설정할 수 있는 로컬 받아쓰기를 찾는 Linux 사용자에게 맞습니다. Cohere의 14개 언어 밖이라면 모델을 직접 고르고, 복구용 음성이 디스크에 남을 수 있음을 염두에 두십시오. 속도와 정확도는 프로젝트의 설명일 뿐입니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[공식 사이트](https://hyprwhspr.com)',
          '[개인정보 페이지](https://hyprwhspr.com/privacy)',
          '[GitHub 저장소](https://github.com/goodroot/hyprwhspr)',
          '[백엔드 개요](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/OVERVIEW.md)',
          '[Cohere Transcribe 안내](https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md)',
          '[1.61.0 릴리스](https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Vocalinux 리뷰](/ko/power-local-llm/vocalinux-review)',
          '[Handy 리뷰](/ko/power-local-llm/handy-review)',
          '[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
