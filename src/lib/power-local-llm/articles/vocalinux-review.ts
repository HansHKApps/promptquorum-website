// Vocalinux review, added 2026-12-25. Facts and sources: docs/name-search-facts/vocalinux.md. Not installed or tested by PromptQuorum.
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
    originalSource: 'https://vocalinux.com',
    nugget: {
      angle: 'update to 0.19.0 because of a library telemetry default',
      fact: 'The v0.19.0 release notes say the onnxruntime library used for voice activity detection reported to Microsoft by default in earlier releases that had it installed; 0.19.0 switches this off.',
      sourceUrl: 'https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0',
      readDate: '2026-12-25',
    },
    title: 'Vocalinux: Update to 0.19.0 Before You Dictate on Linux',
    seoTitle: 'Vocalinux: Update to 0.19.0 Before You Dictate on Linux',
    intro: 'Vocalinux is a free, AGPL-3.0 voice dictation app for Linux that types into whichever window has focus, on X11 or Wayland. This review rests on the project site, its privacy page, the GitHub README and the release notes, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Vocalinux 0.19.0 switches off a library telemetry default found in earlier releases. What to update, which package to pick and what runs on your PC.',
    twitterDescription: 'Vocalinux 0.19.0 switches off a library telemetry default found in earlier releases. What to update, which package to pick and what runs on your PC.',
    audience: 'Linux users who want offline-capable voice typing and need to choose a package and understand the privacy history first.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'vocalinux review',
    targetKeywords: [
      'vocalinux review',
      'vocalinux telemetry',
      'linux voice typing',
      'vocalinux flatpak',
      'offline dictation ubuntu',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'VOSK'],
    current_hardware_mentioned: ['NVIDIA', 'AMD', 'Intel'],
    leadAnswerBlock: '**Vocalinux is a tray app that turns speech into typed text on your Linux PC with local engines.** **Install version 0.19.0 or later: according to its release notes, it switches off a reporting default in a bundled library that earlier releases left on.**',
    quickAnswerTop: {
      en: {
        question: 'Did older Vocalinux releases send data anywhere?',
        answer: 'According to the v0.19.0 release notes, the onnxruntime library reported to Microsoft by default when it was installed, and 0.19.0 turns that off.',
        bullets: [
          'The notes list operating system, CPU model, RAM and a device ID, not audio.',
          'A device ID file may remain in your cache folder after updating.',
          'The remote server option is separate and off unless you set it.',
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
        label: 'What Is Vocalinux?',
        anchor: 'what-is-vocalinux',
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
            text: 'Vocalinux is a Linux system-tray dictation app that runs speech recognition locally and inserts the text into the focused window.',
          },
          {
            type: 'plain-terms',
            text: 'You hold Right Alt, speak and release, and the words appear where your cursor is.',
          },
        ],
        items: [
          'Maintenance: version 0.19.0 was released on 3 December 2026 and code was merged on 20 December 2026, so no stale-project warning applies.',
          'Price and licence: free under AGPL-3.0, with no account.',
          'Platform: Linux only, on X11 and Wayland.',
          'Engines: whisper.cpp by default, plus Whisper, Faster Whisper, VOSK, Parakeet or a remote server.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the official site, README and release notes, checked on 25 December 2026. PromptQuorum did not run Vocalinux and did not inspect its network traffic.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Old installs.** The 0.19.0 notes name a leftover folder, `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, that may hold a device ID; other onnxruntime apps share it.',
          '**Packages differ.** The .deb and .rpm builds use CPU whisper.cpp and do not update themselves.',
          '**Snap lags.** The README says the Store edge channel is still on version 0.16.2.',
          '**Distro floor.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch or openSUSE Tumbleweed with Python 3.11+. The website says Fedora 39+, so trust the README check first.',
          '**AppImage extras.** It still needs text-injection tools such as xdotool or wtype on the host.',
        ],
      },
      overview: {
        id: 'what-is-vocalinux',
        title: 'What Is Vocalinux?',
        content: [
          '**Vocalinux is a voice typing app for Linux, maintained by Jatin K Malik under the VocaHQ project.** VocaHQ also publishes separate apps for macOS, Windows and phones.',
          'It offers push-to-talk or toggle mode, English voice commands such as "new line", a custom dictionary, audio file transcription, a settings window and an optional script that reworks each result before it is typed.',
          'The default whisper.cpp engine can use a GPU through Vulkan on AMD, Intel and NVIDIA cards; the project calls VOSK the small option for older machines.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The easiest routes are a package from the release page or the interactive install script.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Releases page',
            'How to get it': '[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 and aarch64',
          },
          {
            Option: 'Install script',
            'How to get it': 'Downloads with curl, then `bash /tmp/vl.sh --interactive`',
          },
          {
            Option: 'Arch Linux',
            'How to get it': '`yay -S vocalinux`',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, AGPL-3.0',
          },
          {
            Option: 'Website',
            'How to get it': '[vocalinux.com](https://vocalinux.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[vocalinux.com/privacy](https://vocalinux.com/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)',
          },
        ],
        note: 'The installer downloads a default model of about 74 MB. The Flatpak comes from the project’s own remote; it is not on Flathub. Nightly builds are described as untested.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The privacy page says local engines process audio on your machine and the installed app sends no usage telemetry.** Audio is discarded after processing.',
          'Network use covers model and app downloads, plus a Remote API server if you configure one; then your audio goes to that host.',
          'The website itself loads Google Analytics, according to the same page. That concerns visitors of the site, not the app.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Ubuntu, Fedora, Debian or Arch users** who want a graphical settings window and a tray icon.',
          '**Older hardware owners** who can use the VOSK engine or a tiny Whisper model.',
          '**Not for Windows or macOS users**; this app targets Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[hyprwhspr](/power-local-llm/hyprwhspr-review)',
            Platforms: 'Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Scriptable service with bar integration and hotkeys',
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
            q: 'Can Vocalinux use a speech server on my own network?',
            a: 'Yes. The settings accept OpenAI-compatible Whisper servers and the whisper.cpp server endpoint.',
          },
          {
            q: 'Can it transcribe an existing audio file?',
            a: 'The website lists file transcription as a feature, with its own guide page.',
          },
          {
            q: 'Does it work after suspend?',
            a: 'The project says versions from 0.10.1 recover speech recognition and shortcuts after suspend and resume.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vocalinux is a reasonable choice for Linux users who want a graphical, free dictation tool with several local engines. Update to 0.19.0 or later, pick the package that matches your needs (the distro packages are CPU-only) and check the leftover cache folder if you ran an older build. Speed and accuracy were not tested here.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Official site](https://vocalinux.com)',
          '[Privacy page](https://vocalinux.com/privacy)',
          '[GitHub README](https://github.com/VocaHQ/vocalinux)',
          '[Release 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)',
          '[Install guide](https://vocalinux.com/install/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[hyprwhspr Review](/power-local-llm/hyprwhspr-review)',
          '[Handy Review](/power-local-llm/handy-review)',
          '[OpenWhispr Review](/power-local-llm/openwhispr-review)',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Vocalinux: Update to 0.19.0 Before You Dictate on Linux',
      description: 'Vocalinux 0.19.0 switches off a library telemetry default found in earlier releases. What to update, which package to pick and what runs on your PC.',
      url: 'https://www.promptquorum.com/power-local-llm/vocalinux-review',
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
          name: 'Vocalinux',
        },
        {
          '@type': 'Thing',
          name: 'Voice dictation for Linux',
        },
      ],
      author: authorPerson(),
    mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/vocalinux-review',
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
          name: 'Vocalinux Review',
          item: 'https://www.promptquorum.com/power-local-llm/vocalinux-review',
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
    title: 'Vocalinux: Vor dem Diktieren auf 0.19.0 aktualisieren',
    seoTitle: 'Vocalinux: Vor dem Diktieren auf 0.19.0 aktualisieren',
    intro: 'Vocalinux ist eine kostenlose Diktier-App für Linux unter AGPL-3.0, die unter X11 oder Wayland in das aktive Fenster tippt. Diese Rezension stützt sich auf die Projektseite, die Datenschutzseite, das README auf GitHub und die Versionshinweise, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'Vocalinux 0.19.0 schaltet eine Telemetrie-Voreinstellung einer Bibliothek ab. Was zu aktualisieren ist, welches Paket passt und was auf Ihrem PC läuft.',
    twitterDescription: 'Vocalinux 0.19.0 schaltet eine Telemetrie-Voreinstellung einer Bibliothek ab. Was zu aktualisieren ist, welches Paket passt und was auf Ihrem PC läuft.',
    audience: 'Linux-Nutzer, die offline per Sprache tippen wollen und vorher ein Paket wählen und die Datenschutz-Vorgeschichte kennen möchten.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'vocalinux rezension',
    targetKeywords: [
      'vocalinux rezension',
      'vocalinux telemetrie',
      'linux spracheingabe',
      'vocalinux flatpak',
      'offline diktat ubuntu',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'VOSK'],
    current_hardware_mentioned: ['NVIDIA', 'AMD', 'Intel'],
    leadAnswerBlock: '**Vocalinux ist eine Tray-App, die Sprache mit lokalen Engines auf Ihrem Linux-PC in getippten Text umwandelt.** **Installieren Sie Version 0.19.0 oder neuer: Laut Versionshinweisen schaltet sie eine Meldefunktion einer mitgelieferten Bibliothek ab, die frühere Versionen aktiv ließen.**',
    quickAnswerTop: {
      de: {
        question: 'Haben ältere Vocalinux-Versionen Daten gesendet?',
        answer: 'Laut den Versionshinweisen zu 0.19.0 meldete die Bibliothek onnxruntime standardmäßig an Microsoft, sofern sie installiert war; 0.19.0 schaltet das ab.',
        bullets: [
          'Genannt werden Betriebssystem, CPU-Modell, RAM und eine Geräte-ID, kein Audio.',
          'Nach dem Update kann eine Geräte-ID-Datei im Cache-Ordner bleiben.',
          'Der Remote-Server ist ein eigenes Thema und ohne Einstellung aus.',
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
        label: 'Was ist Vocalinux?',
        anchor: 'what-is-vocalinux',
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
            text: 'Vocalinux ist eine Linux-Diktier-App im System-Tray, die Sprache lokal erkennt und den Text in das aktive Fenster einfügt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie halten die rechte Alt-Taste, sprechen, lassen los, und die Wörter stehen dort, wo der Cursor ist.',
          },
        ],
        items: [
          'Pflege: Version 0.19.0 erschien am 3. Dezember 2026, am 20. Dezember 2026 wurde noch Code übernommen; kein Warnhinweis nötig.',
          'Preis und Lizenz: kostenlos unter AGPL-3.0, ohne Konto.',
          'Plattform: nur Linux, unter X11 und Wayland.',
          'Engines: standardmäßig whisper.cpp, dazu Whisper, Faster Whisper, VOSK, Parakeet oder ein Remote-Server.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind offizielle Seite, README und Versionshinweise, geprüft am 25. Dezember 2026. PromptQuorum hat Vocalinux nicht ausgeführt und keinen Netzverkehr untersucht.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Alte Installationen.** Die Hinweise zu 0.19.0 nennen einen Restordner `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, der eine Geräte-ID enthalten kann; andere onnxruntime-Programme nutzen ihn mit.',
          '**Unterschiede bei Paketen.** Die .deb- und .rpm-Pakete nutzen whisper.cpp auf der CPU und aktualisieren sich nicht selbst.',
          '**Snap hinkt nach.** Laut README steht der Edge-Kanal im Store noch bei Version 0.16.2.',
          '**Mindestsysteme.** Ubuntu ab 24.04, Debian ab 12, Fedora ab 42, Arch oder openSUSE Tumbleweed mit Python ab 3.11. Die Website nennt Fedora ab 39; richten Sie sich nach dem README.',
          '**AppImage.** Es braucht auf dem System zusätzlich Werkzeuge zur Texteingabe wie xdotool oder wtype.',
        ],
      },
      overview: {
        id: 'what-is-vocalinux',
        title: 'Was ist Vocalinux?',
        content: [
          '**Vocalinux ist eine Spracheingabe-App für Linux, gepflegt von Jatin K Malik im Projekt VocaHQ.** VocaHQ bietet separate Apps für macOS, Windows und Smartphones.',
          'Sie bietet Push-to-Talk oder Umschaltmodus, englische Sprachbefehle wie "new line", ein eigenes Wörterbuch, Transkription von Audiodateien, ein Einstellungsfenster und ein optionales Skript zur Nachbearbeitung jedes Ergebnisses.',
          'Die Standard-Engine whisper.cpp kann über Vulkan Grafikkarten von AMD, Intel und NVIDIA nutzen; VOSK nennt das Projekt die kleine Option für ältere Rechner.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Am einfachsten sind ein Paket von der Release-Seite oder das interaktive Installationsskript.**',
        ],
        columns: ['Option', 'So erhalten Sie es'],
        rows: [
          {
            Option: 'Release-Seite',
            'So erhalten Sie es': '[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 und aarch64',
          },
          {
            Option: 'Installationsskript',
            'So erhalten Sie es': 'Mit curl laden, dann `bash /tmp/vl.sh --interactive`',
          },
          {
            Option: 'Arch Linux',
            'So erhalten Sie es': '`yay -S vocalinux`',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos, AGPL-3.0',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[vocalinux.com](https://vocalinux.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[vocalinux.com/privacy](https://vocalinux.com/privacy)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)',
          },
        ],
        note: 'Der Installer lädt ein Standardmodell von etwa 74 MB. Das Flatpak stammt aus der eigenen Quelle des Projekts, nicht von Flathub. Nightly-Builds gelten als ungetestet.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzseite verarbeiten lokale Engines das Audio auf Ihrem Rechner, und die installierte App sendet keine Nutzungstelemetrie.** Das Audio wird nach der Verarbeitung verworfen.',
          'Netzverkehr entsteht durch Modell- und App-Downloads sowie durch einen Remote-API-Server, falls Sie einen eintragen; dann geht Ihr Audio dorthin.',
          'Die Website selbst lädt laut derselben Seite Google Analytics. Das betrifft Besucher der Seite, nicht die App.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Nutzer von Ubuntu, Fedora, Debian oder Arch**, die ein grafisches Einstellungsfenster und ein Tray-Symbol wollen.',
          '**Besitzer älterer Hardware**, die mit VOSK oder einem winzigen Whisper-Modell auskommen.',
          '**Nicht für Windows oder macOS**; die App richtet sich an Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[hyprwhspr](/de/power-local-llm/hyprwhspr-review)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Skriptbarer Dienst mit Leisten-Integration und Kürzeln',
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
            q: 'Kann Vocalinux einen Sprachserver im eigenen Netz nutzen?',
            a: 'Ja. In den Einstellungen lassen sich OpenAI-kompatible Whisper-Server und der whisper.cpp-Server eintragen.',
          },
          {
            q: 'Kann es vorhandene Audiodateien transkribieren?',
            a: 'Die Website führt Dateitranskription als Funktion auf, mit eigener Anleitungsseite.',
          },
          {
            q: 'Funktioniert es nach dem Ruhezustand?',
            a: 'Laut Projekt stellen Versionen ab 0.10.1 Spracherkennung und Kürzel nach dem Aufwachen wieder her.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Vocalinux ist eine solide Wahl für Linux-Nutzer, die ein grafisches, kostenloses Diktierwerkzeug mit mehreren lokalen Engines suchen. Aktualisieren Sie auf 0.19.0 oder neuer, wählen Sie das passende Paket (die Distributionspakete rechnen nur auf der CPU) und prüfen Sie bei früheren Installationen den Cache-Ordner. Tempo und Genauigkeit wurden nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Offizielle Seite](https://vocalinux.com)',
          '[Datenschutzseite](https://vocalinux.com/privacy)',
          '[GitHub-README](https://github.com/VocaHQ/vocalinux)',
          '[Release 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)',
          '[Installationsanleitung](https://vocalinux.com/install/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[hyprwhspr-Rezension](/de/power-local-llm/hyprwhspr-review)',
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
    title: 'Vocalinux : passez à la 0.19.0 avant de dicter sous Linux',
    seoTitle: 'Vocalinux : passez à la 0.19.0 avant de dicter sous Linux',
    intro: 'Vocalinux est une application de dictée gratuite pour Linux, sous licence AGPL-3.0, qui écrit dans la fenêtre active sous X11 ou Wayland. Cette fiche s’appuie sur le site du projet, sa page de confidentialité, le README GitHub et les notes de version, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'Vocalinux 0.19.0 coupe une télémétrie par défaut d’une bibliothèque. Quoi mettre à jour, quel paquet choisir et ce qui s’exécute sur votre PC.',
    twitterDescription: 'Vocalinux 0.19.0 coupe une télémétrie par défaut d’une bibliothèque. Quoi mettre à jour, quel paquet choisir et ce qui s’exécute sur votre PC.',
    audience: 'Les utilisateurs de Linux qui veulent dicter hors ligne et choisir un paquet en connaissant l’historique de confidentialité.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'vocalinux avis',
    targetKeywords: [
      'vocalinux avis',
      'vocalinux télémétrie',
      'saisie vocale linux',
      'vocalinux flatpak',
      'dictée hors ligne ubuntu',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'VOSK'],
    current_hardware_mentioned: ['NVIDIA', 'AMD', 'Intel'],
    leadAnswerBlock: '**Vocalinux est une application de la zone de notification qui transforme la voix en texte saisi sur votre PC Linux avec des moteurs locaux.** **Installez la version 0.19.0 ou plus récente : selon ses notes de version, elle désactive une remontée de données d’une bibliothèque embarquée que les versions antérieures laissaient active.**',
    quickAnswerTop: {
      fr: {
        question: 'Les anciennes versions de Vocalinux envoyaient-elles des données ?',
        answer: 'D’après les notes de la 0.19.0, la bibliothèque onnxruntime transmettait par défaut des informations à Microsoft lorsqu’elle était installée ; la 0.19.0 la désactive.',
        bullets: [
          'Sont cités le système, le modèle de CPU, la RAM et un identifiant d’appareil, pas l’audio.',
          'Un fichier d’identifiant peut subsister dans le cache après la mise à jour.',
          'Le serveur distant est un réglage à part, désactivé par défaut.',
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
        label: 'Qu’est-ce que Vocalinux ?',
        anchor: 'what-is-vocalinux',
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
            text: 'Vocalinux est une application de dictée pour Linux qui reconnaît la parole localement et insère le texte dans la fenêtre active.',
          },
          {
            type: 'plain-terms',
            text: 'Vous maintenez la touche Alt droite, parlez, relâchez, et les mots apparaissent à l’emplacement du curseur.',
          },
        ],
        items: [
          'Suivi : version 0.19.0 publiée le 3 décembre 2026 et code fusionné le 20 décembre 2026, aucun avertissement requis.',
          'Prix et licence : gratuite sous AGPL-3.0, sans compte.',
          'Plateforme : Linux uniquement, sous X11 et Wayland.',
          'Moteurs : whisper.cpp par défaut, plus Whisper, Faster Whisper, VOSK, Parakeet ou un serveur distant.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le site officiel, le README et les notes de version, consultés le 25 décembre 2026. PromptQuorum n’a pas exécuté Vocalinux ni analysé son trafic réseau.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Anciennes installations.** Les notes de la 0.19.0 signalent le dossier `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, susceptible de contenir un identifiant d’appareil ; d’autres programmes utilisant onnxruntime le partagent.',
          '**Paquets différents.** Les .deb et .rpm utilisent whisper.cpp sur CPU et ne se mettent pas à jour seuls.',
          '**Snap en retard.** D’après le README, le canal edge du magasin en est encore à la version 0.16.2.',
          '**Systèmes requis.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch ou openSUSE Tumbleweed avec Python 3.11+. Le site indique Fedora 39+ : fiez-vous d’abord au README.',
          '**AppImage.** Elle exige encore sur le système des outils de saisie comme xdotool ou wtype.',
        ],
      },
      overview: {
        id: 'what-is-vocalinux',
        title: 'Qu’est-ce que Vocalinux ?',
        content: [
          '**Vocalinux est une application de saisie vocale pour Linux, maintenue par Jatin K Malik au sein du projet VocaHQ.** VocaHQ publie des applications distinctes pour macOS, Windows et mobiles.',
          'Elle propose l’appui maintenu ou la bascule, des commandes vocales en anglais comme « new line », un dictionnaire personnel, la transcription de fichiers audio, une fenêtre de réglages et un script facultatif qui retravaille chaque résultat.',
          'Le moteur whisper.cpp par défaut peut exploiter en Vulkan les cartes AMD, Intel et NVIDIA ; le projet présente VOSK comme l’option légère pour les machines anciennes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Le plus simple : un paquet de la page des versions ou le script d’installation interactif.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Page des versions',
            'Comment l’obtenir': '[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 et aarch64',
          },
          {
            Option: 'Script d’installation',
            'Comment l’obtenir': 'Téléchargé avec curl, puis `bash /tmp/vl.sh --interactive`',
          },
          {
            Option: 'Arch Linux',
            'Comment l’obtenir': '`yay -S vocalinux`',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, AGPL-3.0',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[vocalinux.com](https://vocalinux.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[vocalinux.com/privacy](https://vocalinux.com/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)',
          },
        ],
        note: 'L’installateur télécharge un modèle par défaut d’environ 74 Mo. Le Flatpak vient du dépôt du projet et non de Flathub. Les versions nightly sont décrites comme non testées.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La page de confidentialité indique que les moteurs locaux traitent l’audio sur votre machine et que l’application installée n’envoie aucune télémétrie d’usage.** L’audio est supprimé après traitement.',
          'Le réseau sert aux téléchargements de modèles et de l’application, ainsi qu’à un serveur Remote API si vous en configurez un ; votre audio part alors vers lui.',
          'Le site web lui-même charge Google Analytics, selon la même page. Cela concerne les visiteurs du site, pas l’application.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse l’application',
        items: [
          '**Utilisateurs d’Ubuntu, Fedora, Debian ou Arch** qui veulent une fenêtre de réglages et une icône système.',
          '**Propriétaires de matériel ancien** pouvant se contenter de VOSK ou d’un très petit modèle Whisper.',
          '**Pas pour Windows ni macOS** : l’application cible Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[hyprwhspr](/fr/power-local-llm/hyprwhspr-review)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Service scriptable avec intégration à la barre',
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
            q: 'Vocalinux peut-il utiliser un serveur vocal sur mon réseau ?',
            a: 'Oui. Les réglages acceptent les serveurs Whisper compatibles OpenAI et le serveur whisper.cpp.',
          },
          {
            q: 'Peut-il transcrire un fichier audio existant ?',
            a: 'Le site présente la transcription de fichiers comme une fonction, avec une page dédiée.',
          },
          {
            q: 'Fonctionne-t-il après la veille ?',
            a: 'Le projet affirme que depuis la 0.10.1 la reconnaissance et les raccourcis reprennent après la veille.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vocalinux convient aux utilisateurs de Linux qui cherchent une dictée gratuite et graphique avec plusieurs moteurs locaux. Passez à la 0.19.0 ou plus, choisissez le paquet adapté (ceux des distributions calculent uniquement sur CPU) et vérifiez le dossier de cache si vous aviez une version antérieure. Vitesse et précision n’ont pas été testées.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site officiel](https://vocalinux.com)',
          '[Page de confidentialité](https://vocalinux.com/privacy)',
          '[README GitHub](https://github.com/VocaHQ/vocalinux)',
          '[Version 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)',
          '[Guide d’installation](https://vocalinux.com/install/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[Fiche hyprwhspr](/fr/power-local-llm/hyprwhspr-review)',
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
    title: 'Vocalinux: actualice a 0.19.0 antes de dictar en Linux',
    seoTitle: 'Vocalinux: actualice a 0.19.0 antes de dictar en Linux',
    intro: 'Vocalinux es una aplicación de dictado gratuita para Linux, con licencia AGPL-3.0, que escribe en la ventana activa en X11 o Wayland. Esta reseña se basa en el sitio del proyecto, su página de privacidad, el README de GitHub y las notas de versión, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Vocalinux 0.19.0 desactiva una telemetría predeterminada de una biblioteca. Qué actualizar, qué paquete elegir y qué se ejecuta en su equipo.',
    twitterDescription: 'Vocalinux 0.19.0 desactiva una telemetría predeterminada de una biblioteca. Qué actualizar, qué paquete elegir y qué se ejecuta en su equipo.',
    audience: 'Usuarios de Linux que quieren dictar sin conexión y elegir paquete conociendo antes el historial de privacidad.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'vocalinux reseña',
    targetKeywords: [
      'vocalinux reseña',
      'vocalinux telemetría',
      'escritura por voz linux',
      'vocalinux flatpak',
      'dictado sin conexión ubuntu',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'VOSK'],
    current_hardware_mentioned: ['NVIDIA', 'AMD', 'Intel'],
    leadAnswerBlock: '**Vocalinux es una aplicación de bandeja que convierte la voz en texto en su PC con Linux mediante motores locales.** **Instale la versión 0.19.0 o posterior: según sus notas de versión, desactiva un envío de datos de una biblioteca incluida que las anteriores dejaban activo.**',
    quickAnswerTop: {
      es: {
        question: '¿Las versiones antiguas de Vocalinux enviaban datos?',
        answer: 'Según las notas de la 0.19.0, la biblioteca onnxruntime informaba a Microsoft por defecto cuando estaba instalada, y la 0.19.0 lo desactiva.',
        bullets: [
          'Se citan sistema operativo, modelo de CPU, RAM e identificador del dispositivo, no el audio.',
          'Tras actualizar puede quedar un archivo con el identificador en la caché.',
          'El servidor remoto es otra opción y viene desactivada.',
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
        label: '¿Qué es Vocalinux?',
        anchor: 'what-is-vocalinux',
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
            text: 'Vocalinux es una aplicación de dictado para Linux que reconoce la voz localmente e inserta el texto en la ventana activa.',
          },
          {
            type: 'plain-terms',
            text: 'Mantiene Alt derecha, habla, suelta, y las palabras aparecen donde está el cursor.',
          },
        ],
        items: [
          'Mantenimiento: la 0.19.0 salió el 3 de diciembre de 2026 y el 20 de diciembre de 2026 se integró más código; no hace falta aviso.',
          'Precio y licencia: gratis con AGPL-3.0 y sin cuenta.',
          'Plataforma: solo Linux, en X11 y Wayland.',
          'Motores: whisper.cpp por defecto, además de Whisper, Faster Whisper, VOSK, Parakeet o un servidor remoto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el sitio oficial, el README y las notas de versión, consultados el 25 de diciembre de 2026. PromptQuorum no ejecutó Vocalinux ni analizó su tráfico.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Instalaciones antiguas.** Las notas de la 0.19.0 mencionan la carpeta `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, que puede guardar un identificador del dispositivo; otros programas con onnxruntime la comparten.',
          '**Los paquetes difieren.** Los .deb y .rpm usan whisper.cpp en CPU y no se actualizan solos.',
          '**Snap va por detrás.** Según el README, el canal edge de la tienda sigue en la versión 0.16.2.',
          '**Sistemas mínimos.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch u openSUSE Tumbleweed con Python 3.11+. La web dice Fedora 39+; guíese primero por el README.',
          '**AppImage.** Aún necesita en el sistema herramientas de entrada como xdotool o wtype.',
        ],
      },
      overview: {
        id: 'what-is-vocalinux',
        title: '¿Qué es Vocalinux?',
        content: [
          '**Vocalinux es una aplicación de escritura por voz para Linux, mantenida por Jatin K Malik dentro del proyecto VocaHQ.** VocaHQ publica aplicaciones separadas para macOS, Windows y móviles.',
          'Ofrece pulsar para hablar o alternar, órdenes en inglés como «new line», diccionario propio, transcripción de archivos de audio, una ventana de ajustes y un script opcional que modifica cada resultado.',
          'El motor whisper.cpp por defecto puede usar mediante Vulkan tarjetas AMD, Intel y NVIDIA; el proyecto presenta VOSK como la opción ligera para equipos antiguos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Lo más sencillo es un paquete de la página de versiones o el script de instalación interactivo.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            Opción: 'Página de versiones',
            'Cómo obtenerlo': '[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 y aarch64',
          },
          {
            Opción: 'Script de instalación',
            'Cómo obtenerlo': 'Descarga con curl y luego `bash /tmp/vl.sh --interactive`',
          },
          {
            Opción: 'Arch Linux',
            'Cómo obtenerlo': '`yay -S vocalinux`',
          },
          {
            Opción: 'Precio',
            'Cómo obtenerlo': 'Gratis, AGPL-3.0',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerlo': '[vocalinux.com](https://vocalinux.com)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo obtenerlo': '[vocalinux.com/privacy](https://vocalinux.com/privacy)',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerlo': '[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)',
          },
        ],
        note: 'El instalador descarga un modelo predeterminado de unos 74 MB. El Flatpak viene del repositorio propio del proyecto, no de Flathub. Las compilaciones nightly se describen como no probadas.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La página de privacidad dice que los motores locales procesan el audio en su equipo y que la aplicación instalada no envía telemetría de uso.** El audio se descarta tras procesarlo.',
          'La red se usa para descargar modelos y la aplicación, y para un servidor Remote API si configura uno; entonces su audio va a ese equipo.',
          'La propia web carga Google Analytics, según la misma página. Eso afecta a quienes visitan el sitio, no a la aplicación.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Ubuntu, Fedora, Debian o Arch** que quieren una ventana de ajustes e icono en la bandeja.',
          '**Quienes tienen hardware antiguo** y pueden usar VOSK o un Whisper diminuto.',
          '**No para Windows ni macOS**: la aplicación es para Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[hyprwhspr](/es/power-local-llm/hyprwhspr-review)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Servicio programable integrado en la barra',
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
            q: '¿Puede usar un servidor de voz de mi propia red?',
            a: 'Sí. Los ajustes admiten servidores Whisper compatibles con OpenAI y el servidor whisper.cpp.',
          },
          {
            q: '¿Transcribe archivos de audio existentes?',
            a: 'La web incluye la transcripción de archivos como función, con su propia guía.',
          },
          {
            q: '¿Funciona tras suspender el equipo?',
            a: 'El proyecto afirma que desde la 0.10.1 recupera el reconocimiento y los atajos al reanudar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Vocalinux es una opción razonable para usuarios de Linux que quieren un dictado gratuito y gráfico con varios motores locales. Actualice a 0.19.0 o posterior, elija el paquete adecuado (los de la distribución solo usan la CPU) y revise la carpeta de caché si tuvo una versión anterior. Velocidad y precisión no se han probado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio oficial](https://vocalinux.com)',
          '[Página de privacidad](https://vocalinux.com/privacy)',
          '[README de GitHub](https://github.com/VocaHQ/vocalinux)',
          '[Versión 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)',
          '[Guía de instalación](https://vocalinux.com/install/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de hyprwhspr](/es/power-local-llm/hyprwhspr-review)',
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
    title: 'Vocalinux: atualize para a 0.19.0 antes de ditar',
    seoTitle: 'Vocalinux: atualize para a 0.19.0 antes de ditar',
    intro: 'Vocalinux é um aplicativo de ditado gratuito para Linux, com licença AGPL-3.0, que digita na janela em foco no X11 ou Wayland. Esta análise se baseia no site do projeto, na página de privacidade, no README do GitHub e nas notas de versão, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.',
    metaDescription: 'O Vocalinux 0.19.0 desativa uma telemetria padrão de uma biblioteca. O que atualizar, qual pacote escolher e o que roda no seu próprio computador.',
    twitterDescription: 'O Vocalinux 0.19.0 desativa uma telemetria padrão de uma biblioteca. O que atualizar, qual pacote escolher e o que roda no seu próprio computador.',
    audience: 'Usuários de Linux que querem ditar sem internet e escolher o pacote conhecendo antes o histórico de privacidade.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'vocalinux análise',
    targetKeywords: [
      'vocalinux análise',
      'vocalinux telemetria',
      'digitação por voz linux',
      'vocalinux flatpak',
      'ditado offline ubuntu',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'VOSK'],
    current_hardware_mentioned: ['NVIDIA', 'AMD', 'Intel'],
    leadAnswerBlock: '**Vocalinux é um aplicativo de bandeja que transforma fala em texto no seu PC com Linux usando motores locais.** **Instale a versão 0.19.0 ou mais nova: segundo as notas de versão, ela desativa um envio de dados de uma biblioteca incluída que as anteriores deixavam ligado.**',
    quickAnswerTop: {
      pt: {
        question: 'As versões antigas do Vocalinux enviavam dados?',
        answer: 'Segundo as notas da 0.19.0, a biblioteca onnxruntime informava à Microsoft por padrão quando estava instalada, e a 0.19.0 desliga isso.',
        bullets: [
          'São citados sistema operacional, modelo de CPU, RAM e ID do dispositivo, não o áudio.',
          'Depois de atualizar pode sobrar um arquivo com o ID no cache.',
          'O servidor remoto é outra opção e vem desligada.',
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
        label: 'O que é o Vocalinux?',
        anchor: 'what-is-vocalinux',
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
            text: 'Vocalinux é um aplicativo de ditado para Linux que reconhece a fala localmente e insere o texto na janela em foco.',
          },
          {
            type: 'plain-terms',
            text: 'Você segura o Alt direito, fala, solta, e as palavras aparecem onde está o cursor.',
          },
        ],
        items: [
          'Manutenção: a 0.19.0 saiu em 3 de dezembro de 2026 e houve código integrado em 20 de dezembro de 2026; sem aviso de projeto parado.',
          'Preço e licença: gratuito sob AGPL-3.0, sem conta.',
          'Plataforma: somente Linux, em X11 e Wayland.',
          'Motores: whisper.cpp por padrão, além de Whisper, Faster Whisper, VOSK, Parakeet ou um servidor remoto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site oficial, no README e nas notas de versão, verificados em 25 de dezembro de 2026. O PromptQuorum não executou o Vocalinux nem analisou o tráfego de rede.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Instalações antigas.** As notas da 0.19.0 citam a pasta `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, que pode conter um ID do dispositivo; outros programas com onnxruntime a compartilham.',
          '**Os pacotes diferem.** Os .deb e .rpm usam whisper.cpp na CPU e não se atualizam sozinhos.',
          '**Snap atrasado.** Segundo o README, o canal edge da loja ainda está na versão 0.16.2.',
          '**Sistemas mínimos.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch ou openSUSE Tumbleweed com Python 3.11+. O site diz Fedora 39+; siga primeiro o README.',
          '**AppImage.** Ainda precisa no sistema de ferramentas de entrada como xdotool ou wtype.',
        ],
      },
      overview: {
        id: 'what-is-vocalinux',
        title: 'O que é o Vocalinux?',
        content: [
          '**Vocalinux é um aplicativo de digitação por voz para Linux, mantido por Jatin K Malik dentro do projeto VocaHQ.** O VocaHQ publica aplicativos separados para macOS, Windows e celulares.',
          'Tem modo segurar para falar ou alternar, comandos em inglês como "new line", dicionário próprio, transcrição de arquivos de áudio, janela de ajustes e um script opcional que altera cada resultado.',
          'O motor padrão whisper.cpp pode usar placas AMD, Intel e NVIDIA via Vulkan; o projeto apresenta o VOSK como a opção leve para máquinas antigas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O mais fácil é um pacote da página de versões ou o script de instalação interativo.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            Opção: 'Página de versões',
            'Como obter': '[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 e aarch64',
          },
          {
            Opção: 'Script de instalação',
            'Como obter': 'Baixe com curl e rode `bash /tmp/vl.sh --interactive`',
          },
          {
            Opção: 'Arch Linux',
            'Como obter': '`yay -S vocalinux`',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Gratuito, AGPL-3.0',
          },
          {
            Opção: 'Site',
            'Como obter': '[vocalinux.com](https://vocalinux.com)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': '[vocalinux.com/privacy](https://vocalinux.com/privacy)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)',
          },
        ],
        note: 'O instalador baixa um modelo padrão de cerca de 74 MB. O Flatpak vem do repositório do próprio projeto, não do Flathub. As versões nightly são descritas como não testadas.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A página de privacidade diz que os motores locais processam o áudio no seu computador e que o aplicativo instalado não envia telemetria de uso.** O áudio é descartado após o processamento.',
          'A rede é usada para baixar modelos e o aplicativo, e para um servidor Remote API se você configurar um; nesse caso o áudio vai para ele.',
          'O próprio site carrega o Google Analytics, segundo a mesma página. Isso afeta quem visita o site, não o aplicativo.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Usuários de Ubuntu, Fedora, Debian ou Arch** que querem janela de ajustes e ícone na bandeja.',
          '**Quem tem hardware antigo** e pode usar o VOSK ou um Whisper minúsculo.',
          '**Não serve para Windows ou macOS**: o aplicativo é para Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            App: '[hyprwhspr](/pt/power-local-llm/hyprwhspr-review)',
            Plataformas: 'Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Serviço programável integrado à barra',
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
            q: 'Dá para usar um servidor de voz na minha própria rede?',
            a: 'Sim. Os ajustes aceitam servidores Whisper compatíveis com a OpenAI e o servidor whisper.cpp.',
          },
          {
            q: 'Ele transcreve arquivos de áudio prontos?',
            a: 'O site lista a transcrição de arquivos como recurso, com guia próprio.',
          },
          {
            q: 'Funciona depois da suspensão?',
            a: 'O projeto afirma que desde a 0.10.1 o reconhecimento e os atalhos voltam após suspender.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'Vocalinux é uma escolha razoável para usuários de Linux que querem um ditado gratuito e gráfico com vários motores locais. Atualize para a 0.19.0 ou mais nova, escolha o pacote certo (os das distribuições usam só a CPU) e verifique a pasta de cache se teve uma versão anterior. Velocidade e precisão não foram testadas.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site oficial](https://vocalinux.com)',
          '[Página de privacidade](https://vocalinux.com/privacy)',
          '[README no GitHub](https://github.com/VocaHQ/vocalinux)',
          '[Versão 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)',
          '[Guia de instalação](https://vocalinux.com/install/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do hyprwhspr](/pt/power-local-llm/hyprwhspr-review)',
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
    title: 'Vocalinuxは0.19.0以降へ更新してから使う',
    seoTitle: 'Vocalinuxは0.19.0以降へ更新してから使う',
    intro: 'VocalinuxはAGPL-3.0の無料Linux向け音声入力アプリで、X11やWaylandのアクティブなウィンドウに文字を入力します。この記事は公式サイト、プライバシーページ、GitHubのREADME、リリースノートを2026年12月25日に確認してまとめたもので、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Vocalinux 0.19.0は、内蔵ライブラリの既定テレメトリを無効化しました。更新すべき理由、選ぶパッケージ、端末内で動く範囲をまとめます。',
    twitterDescription: 'Vocalinux 0.19.0は、内蔵ライブラリの既定テレメトリを無効化しました。更新すべき理由、選ぶパッケージ、端末内で動く範囲をまとめます。',
    audience: 'オフラインで音声入力を使いたく、パッケージ選びの前にプライバシー面の経緯を知りたいLinuxユーザー。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'vocalinux レビュー',
    targetKeywords: [
      'vocalinux レビュー',
      'vocalinux テレメトリ',
      'linux 音声入力',
      'vocalinux flatpak',
      'ubuntu オフライン 音声入力',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'VOSK'],
    current_hardware_mentioned: ['NVIDIA', 'AMD', 'Intel'],
    leadAnswerBlock: '**Vocalinuxは、ローカルエンジンで音声を文字入力に変えるLinuxのトレイアプリです。** **リリースノートによると以前の版では同梱ライブラリの送信機能が有効だったため、0.19.0以降を入れてください。**',
    quickAnswerTop: {
      ja: {
        question: '古いVocalinuxはデータを送っていましたか。',
        answer: '0.19.0のリリースノートによると、onnxruntimeがインストールされている場合は既定でMicrosoftに報告しており、0.19.0で無効化されました。',
        bullets: [
          '挙げられているのはOS、CPU型番、RAM、端末IDで、音声ではありません。',
          '更新後もキャッシュに端末IDのファイルが残ることがあります。',
          'リモートサーバー設定は別の機能で、既定では無効です。',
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
        label: 'Vocalinuxとは',
        anchor: 'what-is-vocalinux',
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
            text: 'Vocalinuxは音声認識を端末内で行い、アクティブなウィンドウに文字を挿入するLinux向けのアプリです。',
          },
          {
            type: 'plain-terms',
            text: '右Altキーを押したまま話して離すと、カーソルの位置に言葉が入ります。',
          },
        ],
        items: [
          '保守状況：0.19.0は2026年12月3日公開、12月20日にもコードが統合されており警告は不要です。',
          '価格とライセンス：AGPL-3.0で無料、アカウント不要。',
          '対応環境：Linuxのみ。X11とWayland。',
          'エンジン：既定はwhisper.cpp。ほかにWhisper、Faster Whisper、VOSK、Parakeet、リモートサーバー。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、README、リリースノートを2026年12月25日に確認した内容です。実行も通信の解析もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**以前に入れた人。** 0.19.0の説明には、端末IDが残る可能性のある `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` が挙げられています。他のonnxruntime利用アプリと共有の場所です。',
          '**パッケージの違い。** .debと.rpmはCPU版のwhisper.cppで、自動更新はありません。',
          '**Snapは遅れています。** READMEによると、ストアのedgeチャンネルはまだ0.16.2です。',
          '**対応ディストリ。** Ubuntu 24.04以降、Debian 12以降、Fedora 42以降、Arch、openSUSE Tumbleweedで、Python 3.11以上。公式サイトはFedora 39以降としているため、READMEを優先してください。',
          '**AppImage。** xdotoolやwtypeなどの入力ツールが別途必要です。',
        ],
      },
      overview: {
        id: 'what-is-vocalinux',
        title: 'Vocalinuxとは',
        content: [
          '**VocalinuxはJatin K Malik氏がVocaHQプロジェクトで保守する、Linux向けの音声入力アプリです。** VocaHQはmacOS、Windows、スマホ向けに別アプリを公開しています。',
          '押している間だけ録音するか切り替え式、英語の音声コマンド（"new line"など）、独自辞書、音声ファイルの文字起こし、設定画面、結果を加工する任意のスクリプトがあります。',
          '既定のwhisper.cppはVulkan経由でAMD、Intel、NVIDIAのGPUを使えます。古い端末向けの軽量な選択肢としてVOSKが案内されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**リリースページのパッケージか、対話式インストールスクリプトが手軽です。**'],
        columns: ['項目', '入手方法'],
        rows: [
          {
            '項目': 'リリースページ',
            '入手方法': '[AppImage、.deb、.rpm、Flatpak、Snap](https://github.com/VocaHQ/vocalinux/releases)（x86_64・aarch64）',
          },
          {
            '項目': 'インストールスクリプト',
            '入手方法': 'curlで取得し `bash /tmp/vl.sh --interactive`',
          },
          {
            '項目': 'Arch Linux',
            '入手方法': '`yay -S vocalinux`',
          },
          {
            '項目': '価格',
            '入手方法': '無料、AGPL-3.0',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[vocalinux.com](https://vocalinux.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[vocalinux.com/privacy](https://vocalinux.com/privacy)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)',
          },
        ],
        note: 'インストーラーは約74MBの既定モデルを取得します。FlatpakはFlathubではなくプロジェクト独自の配布元です。ナイトリー版は未テストとされています。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーページは、ローカルエンジンは端末内で音声を処理し、インストールしたアプリは利用テレメトリを送らないとしています。** 音声は処理後に破棄されます。',
          '通信はモデルとアプリのダウンロード、そして設定した場合のRemote APIサーバーです。その場合、音声はそのホストに送られます。',
          '同ページによると、ウェブサイトはGoogle Analyticsを読み込みます。これはサイト訪問者の話で、アプリの話ではありません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Ubuntu、Fedora、Debian、Archの利用者**で、設定画面とトレイアイコンが欲しい人。',
          '**古いPCを使う人**で、VOSKや小さなWhisperモデルで足りる場合。',
          '**WindowsやmacOSには向きません。** Linux向けです。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', '対応OS', '価格／ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[hyprwhspr](/ja/power-local-llm/hyprwhspr-review)',
            '対応OS': 'Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'バー連携とホットキーでスクリプト化できるサービス',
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
            q: '自分のネットワーク内の音声サーバーを使えますか。',
            a: '使えます。OpenAI互換のWhisperサーバーやwhisper.cppサーバーを設定できます。',
          },
          {
            q: '既存の音声ファイルを文字起こしできますか。',
            a: '公式サイトでは機能の一つとして案内され、専用の解説ページがあります。',
          },
          {
            q: 'スリープ復帰後も動きますか。',
            a: '0.10.1以降は復帰後に認識とショートカットが回復すると案内されています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Vocalinuxは、複数のローカルエンジンを選べるGUI付きの無料音声入力を探すLinuxユーザーに合います。0.19.0以降に更新し、用途に合うパッケージを選び（ディストリ用はCPUのみ）、以前の版を使っていたならキャッシュフォルダを確認してください。速度と精度は検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[公式サイト](https://vocalinux.com)',
          '[プライバシーページ](https://vocalinux.com/privacy)',
          '[GitHubのREADME](https://github.com/VocaHQ/vocalinux)',
          '[リリース0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)',
          '[インストール手順](https://vocalinux.com/install/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[hyprwhsprレビュー](/ja/power-local-llm/hyprwhspr-review)',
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
    title: 'Vocalinux 使用前请先升级到 0.19.0 版本',
    seoTitle: 'Vocalinux 使用前请先升级到 0.19.0 版本',
    intro: 'Vocalinux 是采用 AGPL-3.0 许可证的免费 Linux 听写应用，可在 X11 或 Wayland 下向当前窗口输入文字。本文依据项目官网、隐私页面、GitHub README 和版本说明整理，读取日期为 2026 年 12 月 25 日；PromptQuorum 未安装或测试过它。',
    metaDescription: 'Vocalinux 0.19.0 关闭了内置库默认开启的数据上报。本文说明为什么要升级、该选哪种安装包、哪些处理在你的电脑上完成，以及隐私页面怎么说。',
    twitterDescription: 'Vocalinux 0.19.0 关闭了内置库默认开启的数据上报。本文说明为什么要升级、该选哪种安装包、哪些处理在你的电脑上完成，以及隐私页面怎么说。',
    audience: '想离线语音打字，并希望在选择安装包前了解隐私方面情况的 Linux 用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'vocalinux 评测',
    targetKeywords: ['vocalinux 评测', 'vocalinux 遥测', 'linux 语音输入', 'vocalinux flatpak', 'ubuntu 离线听写'],
    current_models_mentioned: ['Whisper', 'Parakeet', 'VOSK'],
    current_hardware_mentioned: ['NVIDIA', 'AMD', 'Intel'],
    leadAnswerBlock: '**Vocalinux 是一款托盘应用，用本地引擎在 Linux 电脑上把语音变成文字输入。** **请安装 0.19.0 或更高版本：版本说明称它关闭了旧版本未关闭的内置库数据上报。**',
    quickAnswerTop: {
      zh: {
        question: '旧版 Vocalinux 会发送数据吗？',
        answer: '根据 0.19.0 版本说明，只要安装了 onnxruntime 库，它默认会向 Microsoft 上报数据，0.19.0 已将其关闭。',
        bullets: [
          '列出的内容是操作系统、CPU 型号、内存和设备 ID，不含音频。',
          '升级后缓存目录中可能仍留有设备 ID 文件。',
          '远程服务器是另一项设置，默认关闭。',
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
        label: 'Vocalinux 是什么？',
        anchor: 'what-is-vocalinux',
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
            text: 'Vocalinux 是一款 Linux 听写应用，在本地识别语音并把文字插入当前窗口。',
          },
          {
            type: 'plain-terms',
            text: '按住右 Alt 说话，松开后文字就出现在光标处。',
          },
        ],
        items: [
          '维护情况：0.19.0 发布于 2026 年 12 月 3 日，12 月 20 日仍有代码合并，无需停更警告。',
          '价格与许可证：AGPL-3.0，免费，无需账号。',
          '平台：仅 Linux，支持 X11 和 Wayland。',
          '引擎：默认 whisper.cpp，另有 Whisper、Faster Whisper、VOSK、Parakeet 或远程服务器。',
        ],
        callouts: [
          {
            type: 'note',
            text: '内容依据官网、README 和版本说明，核对日期 2026 年 12 月 25 日。我们没有运行 Vocalinux，也没有分析它的网络流量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**旧版用户。** 0.19.0 说明提到目录 `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` 可能保存设备 ID，其他使用 onnxruntime 的程序也共用该目录。',
          '**安装包不同。** .deb 和 .rpm 包使用 CPU 版 whisper.cpp，不会自动更新。',
          '**Snap 版本滞后。** README 称商店的 edge 频道仍停在 0.16.2。',
          '**系统要求。** Ubuntu 24.04 以上、Debian 12 以上、Fedora 42 以上、Arch 或 openSUSE Tumbleweed，Python 3.11 以上。官网写的是 Fedora 39 以上，请以 README 为准。',
          '**AppImage。** 系统中仍需 xdotool 或 wtype 等文字输入工具。',
        ],
      },
      overview: {
        id: 'what-is-vocalinux',
        title: 'Vocalinux 是什么？',
        content: [
          '**Vocalinux 是一款 Linux 语音输入应用，由 Jatin K Malik 在 VocaHQ 项目下维护。** VocaHQ 另有 macOS、Windows 和手机端的独立应用。',
          '提供按住说话或切换模式、"new line" 等英语语音指令、自定义词典、音频文件转写、设置窗口，以及可选的结果后处理脚本。',
          '默认的 whisper.cpp 引擎可通过 Vulkan 使用 AMD、Intel 和 NVIDIA 显卡；项目称 VOSK 是适合老机器的轻量选择。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**最省事的方式是从发布页下载安装包，或运行交互式安装脚本。**'],
        columns: ['项目', '获取方式'],
        rows: [
          {
            '项目': '发布页面',
            '获取方式': '[AppImage、.deb、.rpm、Flatpak、Snap](https://github.com/VocaHQ/vocalinux/releases)，x86_64 与 aarch64',
          },
          {
            '项目': '安装脚本',
            '获取方式': '用 curl 下载后运行 `bash /tmp/vl.sh --interactive`',
          },
          {
            '项目': 'Arch Linux',
            '获取方式': '`yay -S vocalinux`',
          },
          {
            '项目': '价格',
            '获取方式': '免费，AGPL-3.0',
          },
          {
            '项目': '官网',
            '获取方式': '[vocalinux.com](https://vocalinux.com)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[vocalinux.com/privacy](https://vocalinux.com/privacy)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)',
          },
        ],
        note: '安装程序会下载约 74 MB 的默认模型。Flatpak 来自项目自建的软件源，不在 Flathub 上。每日构建版本被标明未经测试。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**隐私页面称本地引擎在你的电脑上处理音频，安装后的应用不发送使用遥测。** 音频处理后即被丢弃。',
          '联网用于下载模型和应用，以及你配置的 Remote API 服务器；此时音频会发送到该主机。',
          '同一页面说明网站本身加载了 Google Analytics。这针对网站访问者，而非应用。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**Ubuntu、Fedora、Debian 或 Arch 用户**，需要图形设置窗口和托盘图标。',
          '**旧硬件用户**，用 VOSK 或很小的 Whisper 模型即可。',
          '**不适合 Windows 或 macOS 用户**，本应用面向 Linux。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类应用与替代方案',
        columns: ['应用', '平台', '价格／许可证', '主要区别'],
        rows: [
          {
            '应用': '[hyprwhspr](/zh/power-local-llm/hyprwhspr-review)',
            '平台': 'Linux',
            '价格／许可证': '免费 / MIT',
            '主要区别': '可脚本化的服务，支持状态栏集成',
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
            q: '能使用局域网里的语音服务器吗？',
            a: '可以。设置中支持 OpenAI 兼容的 Whisper 服务器和 whisper.cpp 服务器接口。',
          },
          {
            q: '能转写现成的音频文件吗？',
            a: '官网把文件转写列为功能之一，并有单独的说明页。',
          },
          {
            q: '休眠唤醒后还能用吗？',
            a: '项目称 0.10.1 起会在唤醒后恢复识别和快捷键。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '对想要免费、带图形界面并可选择多种本地引擎的 Linux 听写工具的用户，Vocalinux 是合理选择。请升级到 0.19.0 或更高版本，按需选择安装包（发行版软件包仅用 CPU），用过旧版的话检查缓存目录。速度和准确率未经我们测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[官方网站](https://vocalinux.com)',
          '[隐私页面](https://vocalinux.com/privacy)',
          '[GitHub README](https://github.com/VocaHQ/vocalinux)',
          '[0.19.0 版本说明](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)',
          '[安装指南](https://vocalinux.com/install/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[hyprwhspr 评测](/zh/power-local-llm/hyprwhspr-review)',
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
    title: 'Vocalinux: حدّث إلى 0.19.0 قبل الإملاء على Linux',
    seoTitle: 'Vocalinux: حدّث إلى 0.19.0 قبل الإملاء على Linux',
    intro: 'Vocalinux تطبيق إملاء صوتي مجاني لنظام Linux بترخيص AGPL-3.0 يكتب في النافذة النشطة على X11 أو Wayland. تستند هذه المراجعة إلى موقع المشروع وصفحة الخصوصية وملف README في GitHub وملاحظات الإصدار، وقد قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'يعطّل Vocalinux 0.19.0 إرسال بيانات افتراضيًا من مكتبة مدمجة. ما الذي تحدّثه، وأي حزمة تختار، وما الذي يعمل على جهازك.',
    twitterDescription: 'يعطّل Vocalinux 0.19.0 إرسال بيانات افتراضيًا من مكتبة مدمجة. ما الذي تحدّثه، وأي حزمة تختار، وما الذي يعمل على جهازك.',
    audience: 'مستخدمو Linux الذين يريدون الإملاء دون اتصال واختيار الحزمة بعد معرفة تاريخ الخصوصية.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة vocalinux',
    targetKeywords: [
      'مراجعة vocalinux',
      'قياس عن بُعد vocalinux',
      'إدخال صوتي linux',
      'vocalinux flatpak',
      'إملاء دون اتصال ubuntu',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'VOSK'],
    current_hardware_mentioned: ['NVIDIA', 'AMD', 'Intel'],
    leadAnswerBlock: '**Vocalinux تطبيق في شريط النظام يحوّل الكلام إلى نص مكتوب على حاسوبك بنظام Linux بمحركات محلية.** **ثبّت الإصدار 0.19.0 أو أحدث، فبحسب ملاحظات الإصدار يعطّل إرسال بيانات من مكتبة مدمجة تركته الإصدارات السابقة مفعّلًا.**',
    quickAnswerTop: {
      ar: {
        question: 'هل كانت الإصدارات القديمة من Vocalinux ترسل بيانات؟',
        answer: 'وفق ملاحظات الإصدار 0.19.0، كانت مكتبة onnxruntime ترسل تقارير إلى Microsoft افتراضيًا إذا كانت مثبتة، وقد عطّل 0.19.0 ذلك.',
        bullets: [
          'المذكور هو نظام التشغيل وطراز المعالج وRAM ومعرّف الجهاز، لا الصوت.',
          'قد يبقى ملف معرّف الجهاز في مجلد التخزين المؤقت بعد التحديث.',
          'خيار الخادم البعيد منفصل ومعطّل ما لم تضبطه.',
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
        label: 'ما هو Vocalinux؟',
        anchor: 'what-is-vocalinux',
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
            text: 'Vocalinux تطبيق إملاء لنظام Linux يتعرف على الكلام محليًا ويُدرج النص في النافذة النشطة.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط باستمرار على Alt الأيمن وتتحدث ثم تفلت، فتظهر الكلمات حيث المؤشر.',
          },
        ],
        items: [
          'الصيانة: صدر 0.19.0 في 3 ديسمبر 2026 ودُمجت شيفرة في 20 ديسمبر 2026، فلا حاجة إلى تحذير.',
          'السعر والترخيص: مجاني بترخيص AGPL-3.0 دون حساب.',
          'المنصة: Linux فقط، على X11 وWayland.',
          'المحركات: whisper.cpp افتراضيًا، مع Whisper وFaster Whisper وVOSK وParakeet أو خادم بعيد.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى الموقع الرسمي وREADME وملاحظات الإصدار، بتاريخ 25 ديسمبر 2026. لم نشغّل Vocalinux ولم نفحص حركة الشبكة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**التثبيتات القديمة.** تذكر ملاحظات 0.19.0 المجلد `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` الذي قد يحوي معرّف الجهاز، وتشترك فيه برامج أخرى تستخدم onnxruntime.',
          '**الحزم مختلفة.** حزم .deb و.rpm تستخدم whisper.cpp على المعالج ولا تتحدّث تلقائيًا.',
          '**حزمة Snap متأخرة.** يقول README إن قناة edge في المتجر ما زالت على الإصدار 0.16.2.',
          '**الحد الأدنى للنظام.** Ubuntu 24.04+ وDebian 12+ وFedora 42+ وArch أو openSUSE Tumbleweed مع Python 3.11+. يذكر الموقع Fedora 39+، فاعتمد على README أولًا.',
          '**AppImage.** يحتاج إلى أدوات إدخال النص مثل xdotool أو wtype على النظام.',
        ],
      },
      overview: {
        id: 'what-is-vocalinux',
        title: 'ما هو Vocalinux؟',
        content: [
          '**Vocalinux تطبيق للكتابة بالصوت على Linux يشرف عليه Jatin K Malik ضمن مشروع VocaHQ.** وينشر VocaHQ تطبيقات منفصلة لأنظمة macOS وWindows والهواتف.',
          'يوفر وضع الضغط للتحدث أو التبديل، وأوامر صوتية بالإنجليزية مثل "new line"، وقاموسًا خاصًا، وتفريغ الملفات الصوتية، ونافذة إعدادات، وسكربتًا اختياريًا لمعالجة كل نتيجة.',
          'يستطيع محرك whisper.cpp الافتراضي استخدام بطاقات AMD وIntel وNVIDIA عبر Vulkan، ويصف المشروع VOSK بأنه الخيار الخفيف للأجهزة القديمة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: ['**أسهل الطرق حزمة من صفحة الإصدارات أو سكربت التثبيت التفاعلي.**'],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'صفحة الإصدارات',
            'طريقة الحصول': '[AppImage و.deb و.rpm وFlatpak وSnap](https://github.com/VocaHQ/vocalinux/releases) لمعماريتي x86_64 وaarch64',
          },
          {
            'الخيار': 'سكربت التثبيت',
            'طريقة الحصول': 'نزّله بأداة curl ثم `bash /tmp/vl.sh --interactive`',
          },
          {
            'الخيار': 'Arch Linux',
            'طريقة الحصول': '`yay -S vocalinux`',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني، AGPL-3.0',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[vocalinux.com](https://vocalinux.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[vocalinux.com/privacy](https://vocalinux.com/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)',
          },
        ],
        note: 'ينزّل المثبّت نموذجًا افتراضيًا بحجم 74 MB تقريبًا. تأتي حزمة Flatpak من مستودع المشروع لا من Flathub. وتوصف النسخ الليلية بأنها غير مختبرة.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول صفحة الخصوصية إن المحركات المحلية تعالج الصوت على جهازك وإن التطبيق المثبت لا يرسل قياسًا عن استخدامك.** ويُحذف الصوت بعد المعالجة.',
          'تُستخدم الشبكة لتنزيل النماذج والتطبيق، ولخادم Remote API إن ضبطته؛ وعندها يُرسل صوتك إليه.',
          'وتذكر الصفحة نفسها أن الموقع الإلكتروني يحمّل Google Analytics. ويخص ذلك زوار الموقع لا التطبيق.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Ubuntu أو Fedora أو Debian أو Arch** الذين يريدون نافذة إعدادات وأيقونة في شريط النظام.',
          '**أصحاب الأجهزة القديمة** الذين يكفيهم VOSK أو نموذج Whisper صغير جدًا.',
          '**لا يناسب Windows أو macOS**، فالتطبيق موجّه إلى Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[hyprwhspr](/ar/power-local-llm/hyprwhspr-review)',
            'المنصات': 'Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'خدمة قابلة للبرمجة مع تكامل شريط الحالة',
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
            q: 'هل يمكن استخدام خادم صوتي على شبكتي؟',
            a: 'نعم. تقبل الإعدادات خوادم Whisper المتوافقة مع OpenAI وخادم whisper.cpp.',
          },
          {
            q: 'هل يفرّغ ملفات صوتية موجودة؟',
            a: 'يدرج الموقع تفريغ الملفات ضمن الميزات وله صفحة إرشاد خاصة.',
          },
          {
            q: 'هل يعمل بعد إيقاف الجهاز مؤقتًا؟',
            a: 'يقول المشروع إن الإصدارات من 0.10.1 تستعيد التعرف والاختصارات بعد الاستئناف.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يُعد Vocalinux خيارًا معقولًا لمستخدمي Linux الباحثين عن إملاء مجاني بواجهة رسومية ومحركات محلية متعددة. حدّث إلى 0.19.0 أو أحدث، واختر الحزمة المناسبة (حزم التوزيعات تعمل على المعالج فقط)، وافحص مجلد التخزين المؤقت إن استخدمت نسخة أقدم. ولم نختبر السرعة والدقة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الموقع الرسمي](https://vocalinux.com)',
          '[صفحة الخصوصية](https://vocalinux.com/privacy)',
          '[ملف README](https://github.com/VocaHQ/vocalinux)',
          '[الإصدار 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)',
          '[دليل التثبيت](https://vocalinux.com/install/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة hyprwhspr](/ar/power-local-llm/hyprwhspr-review)',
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
    title: 'Vocalinux는 0.19.0 이상으로 올린 뒤 사용',
    seoTitle: 'Vocalinux는 0.19.0 이상으로 올린 뒤 사용',
    intro: 'Vocalinux는 AGPL-3.0 라이선스의 무료 Linux 받아쓰기 앱으로, X11 또는 Wayland에서 활성 창에 글을 입력합니다. 이 글은 프로젝트 사이트, 개인정보 페이지, GitHub README, 릴리스 노트를 2026년 12월 25일에 확인해 정리한 것이며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Vocalinux 0.19.0은 내장 라이브러리의 기본 데이터 전송을 끕니다. 업데이트 이유, 선택할 패키지, 기기 안에서 처리되는 범위를 정리했습니다.',
    twitterDescription: 'Vocalinux 0.19.0은 내장 라이브러리의 기본 데이터 전송을 끕니다. 업데이트 이유, 선택할 패키지, 기기 안에서 처리되는 범위를 정리했습니다.',
    audience: '오프라인 음성 입력을 원하고 패키지를 고르기 전에 개인정보 관련 경위를 알고 싶은 Linux 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'vocalinux 리뷰',
    targetKeywords: [
      'vocalinux 리뷰',
      'vocalinux 원격 분석',
      'linux 음성 입력',
      'vocalinux flatpak',
      'ubuntu 오프라인 받아쓰기',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'VOSK'],
    current_hardware_mentioned: ['NVIDIA', 'AMD', 'Intel'],
    leadAnswerBlock: '**Vocalinux는 로컬 엔진으로 Linux PC에서 음성을 글로 입력하는 트레이 앱입니다.** **릴리스 노트에 따르면 이전 버전에서 켜져 있던 내장 라이브러리의 전송 기능을 끄는 0.19.0 이상을 설치하시기 바랍니다.**',
    quickAnswerTop: {
      ko: {
        question: '이전 Vocalinux는 데이터를 보냈습니까?',
        answer: '0.19.0 릴리스 노트에 따르면 onnxruntime 라이브러리가 설치된 경우 기본으로 Microsoft에 보고했으며, 0.19.0에서 이를 껐습니다.',
        bullets: [
          '언급된 항목은 운영체제, CPU 모델, RAM, 기기 ID이며 음성은 아닙니다.',
          '업데이트 후에도 캐시에 기기 ID 파일이 남을 수 있습니다.',
          '원격 서버는 별도 설정이며 기본은 꺼져 있습니다.',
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
        label: 'Vocalinux란?',
        anchor: 'what-is-vocalinux',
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
            text: 'Vocalinux는 음성을 로컬에서 인식해 활성 창에 글을 넣는 Linux 받아쓰기 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '오른쪽 Alt를 누른 채 말하고 떼면 커서 위치에 글이 나타납니다.',
          },
        ],
        items: [
          '유지 관리: 0.19.0은 2026년 12월 3일에 나왔고 12월 20일에도 코드가 병합되어 경고가 필요 없습니다.',
          '가격과 라이선스: AGPL-3.0 무료, 계정 불필요.',
          '플랫폼: Linux 전용, X11과 Wayland.',
          '엔진: 기본 whisper.cpp 외에 Whisper, Faster Whisper, VOSK, Parakeet 또는 원격 서버.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 사이트, README, 릴리스 노트를 2026년 12월 25일에 확인한 내용입니다. 실행하거나 통신을 분석하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**예전 설치.** 0.19.0 노트는 기기 ID가 남을 수 있는 `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` 폴더를 언급합니다. onnxruntime을 쓰는 다른 프로그램과 함께 쓰는 위치입니다.',
          '**패키지 차이.** .deb와 .rpm은 CPU용 whisper.cpp를 쓰며 자동 업데이트가 없습니다.',
          '**Snap은 뒤처져 있습니다.** README에 따르면 스토어 edge 채널은 아직 0.16.2입니다.',
          '**최소 사양.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch 또는 openSUSE Tumbleweed와 Python 3.11+. 웹사이트는 Fedora 39+라고 하므로 README를 우선하십시오.',
          '**AppImage.** xdotool이나 wtype 같은 입력 도구가 시스템에 필요합니다.',
        ],
      },
      overview: {
        id: 'what-is-vocalinux',
        title: 'Vocalinux란?',
        content: [
          '**Vocalinux는 VocaHQ 프로젝트에서 Jatin K Malik가 관리하는 Linux 음성 입력 앱입니다.** VocaHQ는 macOS, Windows, 휴대전화용 앱을 따로 냅니다.',
          '누르고 말하기 또는 토글, "new line" 같은 영어 음성 명령, 사용자 사전, 음성 파일 전사, 설정 창, 결과를 다듬는 선택형 스크립트를 제공합니다.',
          '기본 whisper.cpp 엔진은 Vulkan으로 AMD, Intel, NVIDIA 그래픽을 쓸 수 있으며, 프로젝트는 VOSK를 오래된 PC용 가벼운 선택지로 소개합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 방법',
        content: ['**릴리스 페이지의 패키지나 대화형 설치 스크립트가 가장 간단합니다.**'],
        columns: ['항목', '받는 방법'],
        rows: [
          {
            '항목': '릴리스 페이지',
            '받는 방법': '[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64·aarch64',
          },
          {
            '항목': '설치 스크립트',
            '받는 방법': 'curl로 받은 뒤 `bash /tmp/vl.sh --interactive`',
          },
          {
            '항목': 'Arch Linux',
            '받는 방법': '`yay -S vocalinux`',
          },
          {
            '항목': '가격',
            '받는 방법': '무료, AGPL-3.0',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[vocalinux.com](https://vocalinux.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[vocalinux.com/privacy](https://vocalinux.com/privacy)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)',
          },
        ],
        note: '설치 프로그램은 약 74MB의 기본 모델을 내려받습니다. Flatpak은 Flathub이 아닌 프로젝트 자체 저장소에서 제공됩니다. 나이틀리 빌드는 미검증이라고 안내합니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개인정보 페이지는 로컬 엔진이 사용자 PC에서 음성을 처리하며 설치된 앱은 사용 원격 분석을 보내지 않는다고 밝힙니다.** 음성은 처리 후 폐기됩니다.',
          '네트워크는 모델과 앱 다운로드, 그리고 설정한 경우 Remote API 서버에 쓰이며 이때 음성이 그 호스트로 갑니다.',
          '같은 페이지에 따르면 웹사이트는 Google Analytics를 불러옵니다. 이는 방문자에 관한 것이며 앱과는 별개입니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**Ubuntu, Fedora, Debian, Arch 사용자** 중 설정 창과 트레이 아이콘을 원하는 분.',
          '**오래된 하드웨어 사용자** 중 VOSK나 아주 작은 Whisper로 충분한 분.',
          '**Windows나 macOS에는 맞지 않습니다.** Linux용 앱입니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[hyprwhspr](/ko/power-local-llm/hyprwhspr-review)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '표시줄 연동과 단축키를 갖춘 스크립트형 서비스',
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
            q: '내 네트워크의 음성 서버를 쓸 수 있습니까?',
            a: '가능합니다. OpenAI 호환 Whisper 서버와 whisper.cpp 서버를 설정할 수 있습니다.',
          },
          {
            q: '기존 음성 파일도 전사합니까?',
            a: '웹사이트는 파일 전사를 기능으로 소개하며 안내 페이지가 있습니다.',
          },
          {
            q: '절전 후에도 작동합니까?',
            a: '프로젝트는 0.10.1부터 절전 해제 후 인식과 단축키를 복구한다고 밝힙니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: '여러 로컬 엔진을 고를 수 있는 무료 GUI 받아쓰기를 찾는 Linux 사용자에게 Vocalinux는 합리적인 선택입니다. 0.19.0 이상으로 올리고 용도에 맞는 패키지를 고르며(배포판 패키지는 CPU 전용), 예전 버전을 썼다면 캐시 폴더를 확인하십시오. 속도와 정확도는 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[공식 사이트](https://vocalinux.com)',
          '[개인정보 페이지](https://vocalinux.com/privacy)',
          '[GitHub README](https://github.com/VocaHQ/vocalinux)',
          '[0.19.0 릴리스](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)',
          '[설치 안내](https://vocalinux.com/install/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[hyprwhspr 리뷰](/ko/power-local-llm/hyprwhspr-review)',
          '[Handy 리뷰](/ko/power-local-llm/handy-review)',
          '[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
