// PAIOS Review: Offline Gemini Nano Chat for Android
// Slug: paios-review
// Companion to: google-ai-edge-gallery-review, layla-review, pocketpal-ai-review, off-grid-ai-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/paios-review-hero-en.webp',
    title: 'PAIOS Review: Offline Gemini Nano Chat for Android',
    seoTitle: 'PAIOS Review: Offline Gemini Nano Chat for Android',
    intro: 'PAIOS (Personal AI Operating System) is a free, open-source Android app for local AI chat with Google\'s Gemini Nano. This review covers version 1.9.1, the phones it needs, what stays on the device and where it falls short, based on public sources rather than hands-on testing.',
    metaDescription: 'PAIOS review: free Android app for local AI chat with Gemini Nano, now with a local network server and web UI. Version 1.9.1, phones, privacy, limits.',
    twitterDescription: 'PAIOS 1.9.1: Gemini Nano on Android with image input, assistant mode, a web UI and a local network API.',
    audience: 'Android users with a recent Gemini Nano-capable phone who want a free, open-source chat app for local AI.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PAIOS review',
    targetKeywords: [
      'paios',
      'paios apk',
      'personal ai operating system',
      'paios review',
      'paios android app',
      'gemini nano android app',
      'run gemini nano offline',
      'google ai core chat app',
      'puzzak paios',
      'open source gemini nano client',
      'offline ai chat android pixel',
    ],
    current_hardware_mentioned: [
      'Pixel 8',
      'Pixel 9',
      'Pixel 10',
      'Galaxy S24',
      'Galaxy S25',
    ],
    leadAnswerBlock: '**PAIOS is a free Android chat app and assistant for Google\'s Gemini Nano, which runs on the phone itself through Google AI Core.** The code is public under the [Unlicense](https://github.com/Puzzaks/PAIOS). It suits owners of a supported phone, not people who want to bring their own models.',
    quickAnswerTop: {
      en: {
        question: 'Is PAIOS worth installing on an Android phone?',
        answer: 'Worth trying if your phone meets the requirements and you want to see what Google\'s built-in model can do without a cloud chat service.',
        bullets: [
          'Latest release: version 1.9.1, published December 18, 2026.',
          'Images work now: camera and gallery attachments.',
          'Assistant mode can use what is on your screen.',
          'New: PC apps on your local network can use Gemini Nano on the phone.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Get PAIOS',
        anchor: 'get-it',
      },
      {
        label: 'PAIOS at a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What PAIOS Is',
        anchor: 'what-is-paios',
      },
      {
        label: 'How to Get Started',
        anchor: 'how-to-get-started',
      },
      {
        label: 'Features and Controls',
        anchor: 'features',
      },
      {
        label: 'Device Requirements',
        anchor: 'requirements',
      },
      {
        label: 'Privacy and Network Use',
        anchor: 'privacy',
      },
      {
        label: 'From the Maker',
        anchor: 'from-the-maker',
      },
      {
        label: 'Trade-Offs: Benefits vs. Limitations',
        anchor: 'tradeoffs',
      },
      {
        label: 'PAIOS vs. Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Who Should Use PAIOS',
        anchor: 'who-should-use',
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
            text: 'Since the spring 2026 version, PAIOS has grown from a text chat into an Android assistant with image input, tools and a local network server.',
          },
          {
            type: 'plain-terms',
            text: 'It is an app window onto the small AI model that Android already offers on some phones.',
          },
        ],
        items: [
          'Price: free, with a permissive public-domain-style license.',
          'Phone: Android 14 or later, 8 GB RAM or more, locked bootloader, per the README.',
          'Privacy: chats are processed on the phone; analytics can be switched off.',
          'Models: Gemini Nano v4 is the stable model on phones that support it natively, such as Pixel 10 and 11.',
          'Voice: through the developer\'s separate speech companion app.',
        ],
      },
      getItPAIOS: {
        id: 'get-it',
        title: 'Get PAIOS',
        content: [
          '**Both download channels are free.** Google Play updates the app for you; GitHub offers an APK file. The Play Store must be on the phone either way, because AI Core depends on it.',
          'PAIOS is also listed in PromptQuorum\'s [Local LLM Software Directory](/directory).',
        ],
        columns: [
          'Channel',
          'Get It',
        ],
        rows: [
          {
            Channel: 'Google Play',
            'Get It': '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios)',
          },
          {
            Channel: 'GitHub APK',
            'Get It': '[PAIOS v1.9.1 APK](https://github.com/Puzzaks/PAIOS/releases)',
          },
          {
            Channel: 'Source code',
            'Get It': '[Puzzaks/PAIOS](https://github.com/Puzzaks/PAIOS)',
          },
          {
            Channel: 'Developer website',
            'Get It': '[puzzak.page](https://puzzak.page)',
          },
        ],
        note: 'Versions below 1.1.2 use an old package name and are no longer supported. Nightly test builds are also published for people who want to try changes early.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'PAIOS at a Glance',
        columns: [
          'Attribute',
          'PAIOS',
        ],
        rows: [
          {
            Attribute: 'Platform',
            PAIOS: 'Android only',
          },
          {
            Attribute: 'Current version',
            PAIOS: '1.9.1 (December 18, 2026)',
          },
          {
            Attribute: 'Price / license',
            PAIOS: 'Free / Unlicense',
          },
          {
            Attribute: 'Model',
            PAIOS: 'Stable: v4 on Pixel 10 and 11, v3 on Pixel 9; v4 preview via AICore beta',
          },
          {
            Attribute: 'Image input',
            PAIOS: 'Yes: camera and gallery',
          },
          {
            Attribute: 'Voice input / output',
            PAIOS: 'Through a separate speech companion app',
          },
          {
            Attribute: 'Local network server',
            PAIOS: 'Yes: OpenAI-compatible API and web UI (port 11435)',
          },
          {
            Attribute: 'Own model files',
            PAIOS: 'No',
          },
          {
            Attribute: 'App languages',
            PAIOS: 'English, Ukrainian, Chinese (2), German, Turkish',
          },
          {
            Attribute: 'US Play rating',
            PAIOS: '2.0 of 5, 25 reviews, 5K+ downloads',
          },
        ],
        note: 'Version, language and feature rows follow the project\'s README; the rating row was read from the US Google Play listing on December 14, 2026. We have not analyzed the individual reviews.',
      },
      whatIsPAIOS: {
        id: 'what-is-paios',
        title: 'What PAIOS Is',
        content: [
          '**PAIOS is a front end: Google AI Core runs the model, and PAIOS supplies the chats, settings and assistant.** It is an independent project by developer Puzzak and states that it is not affiliated with Google.',
          'It started as a pet project and was first published as "Gemini Nano", until Google removed that listing for impersonation. A HowToMen episode showed an [early version](https://youtu.be/iY3FBMTA15A?t=831).',
          'We reviewed the README, FAQ, changelog, roadmap, source code, releases and Play listing. We did not test the app on a device, so speed and answer quality are not rated.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Setup needs no account.** A setup wizard checks the device and downloads a model if needed.',
        ],
        numberedItems: [
          {
            title: 'Check your phone',
            whyItMatters: 'Compare it with [Google\'s ML Kit GenAI device list](https://developers.google.com/ml-kit/genai#prompt-device) before installing.',
          },
          {
            title: 'Install PAIOS',
            whyItMatters: 'Use Google Play or the GitHub APK.',
          },
          {
            title: 'Download a model',
            whyItMatters: 'AI Core manages the model files; PAIOS shows the download progress.',
          },
          {
            title: 'Optional: set it as your assistant',
            whyItMatters: 'Choose PAIOS as Android\'s default digital assistant to open it over other apps.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Features and Controls',
        content: [
          '**The app now does far more than chat.** All points below come from the project\'s README and changelog.',
        ],
        items: [
          '**Chats and prompts.** Multiple chats, archive, custom instructions, per-chat temperature and token limit, Markdown import and export.',
          '**Images.** Attach a photo from the camera or gallery and ask about it.',
          '**Assistant mode.** A floating sheet that can read a screenshot and on-screen text when you ask about them.',
          '**Model switching.** Stable and Preview channels. Google\'s device list puts Pixel 10 and 11 under Gemini Nano 4, so v4 is the stable model there; Pixel 9 is listed with v3. Other supported devices enrolled in the AICore beta can try preview versions of v4. Thinking mode needs v4.',
          '**Tools.** Built-in device and documentation tools, plus optional Wikipedia, DuckDuckGo and weather lookups that are off by default.',
          '**Extensions.** Compatible apps can expose tools to PAIOS on the device.',
          '**Local AI server and web UI.** Since version 1.9.0 the phone can serve an OpenAI-compatible API on port 11435, so apps on a PC can use Gemini Nano like any other model. A browser interface at http://<phone-ip>:11435/ mirrors the chats. Access from the local network has to be switched on.',
          '**Voice.** Voice input and read-aloud work when the developer\'s separate speech companion app is installed.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Device Requirements',
        content: [
          '**The README asks for Android 14 or later, at least 8 GB of RAM, a locked bootloader and Google AI Core.**',
          'As examples it names Pixel 8, 9 and 10, Galaxy S24, Z6 and S25, and MediaTek Dimensity 9300+ devices. Treat this as a guide: Google decides which phones receive each model, and its list is the authority.',
          'Answers are short by design: the model has a 256-token output cap and a 25-second generation window. PAIOS continues cut-off answers automatically, within limits.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**Prompts, chats and attachments are processed on the phone, according to the project.** Its FAQ says none of them are sent to cloud AI servers.',
          'The app still uses the network for some things: translations and documentation updates, the web tools if you enable them, and analytics with crash reporting. In the version 1.9.1 source code we read, analytics starts switched on. The setup screen has a switch to turn it off. Version 1.10.3 (December 24, 2026) switches analytics off until you opt in, according to its release notes.',
          'When we read it, the Google Play declaration said no data is collected or shared. On December 29, 2026 the maker told us the listing has since been corrected to show telemetry and crash reporting; we have not re-checked it. We did not inspect network traffic, so check the switch and, if it matters, the traffic yourself.',
          'In assistant mode, Android can pass a screenshot and screen text to PAIOS. You can disable both in Android\'s digital assistant settings.',
          '**The local server is off the network by default.** In the version 1.9.1 source code we read, it listens only on the phone until network access is switched on, and we found no password or API key check. Once it is on, assume that anyone on the same network can use it and read the chats shown in the web UI. Switch it on only in a network you trust. Version 1.10.3 (December 24, 2026) adds an API token that is required by default for the local OpenAI-compatible API, according to its release notes, and the maker confirmed this on December 29, 2026. A login for the web UI is also planned; access from the network stays opt-in and meant for trusted private networks. We have not read the 1.10.3 source.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          '**The reply below dates from October 5, 2026 and refers to version 1.1.8.** Releases resumed afterwards, so parts of it are out of date. In a second round in December 2026, the developer corrected our model information: Gemini Nano v4 is no longer a preview on phones that support it natively, such as Pixel 10 and later. The developer also pointed to version 1.9.1 with its web UI and local network access. We checked both points and updated this review.',
          'After this review was published, Puzzak, the developer behind PAIOS, read it and replied with corrections and context. The following is presented as the developer\'s own words, condensed and lightly reformatted into paragraphs for readability, not as PromptQuorum\'s independent editorial assessment:',
          '"PAIOS is my pet project. It was first released on the Play Store as \'Gemini Nano\', lived for two days, gathered over 5,000 native installs and was removed by Google for impersonation, hence the package name change.',
          'Only Gemini Nano is supported, and there will be no other model anytime soon. There is no multimodality yet: the model can accept images, but I have not implemented that.',
          'The README is not the final source of truth about devices. Which phones support Gemini Nano is up to Google, and sometimes I do not even know. Because of that, the app is not locked to certain phones: I cannot change a supported list as often as Google does. The Pixel 9 and 10 are just examples, and more phones do support it.',
          'The app needs the Play Store to function. You can install it from GitHub, but AI Core requires the Play Store, and there are new rules regarding developer verification.',
          'Your notes about the repo being semi-abandoned are mostly true. I do not have enough time to maintain it, and the roadmap lists a lot that I would love to improve or implement.',
          'An earlier version of the app was featured in a HowToMen episode."',
        ],
        note: '— Puzzak, developer. Related links: [Google ML Kit GenAI documentation](https://developers.google.com/ml-kit/genai#prompt-device) · [HowToMen episode featuring an earlier version](https://youtu.be/iY3FBMTA15A?t=831)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: [
          'Benefit',
          'What it means in real use',
          'Limitation / caveat',
        ],
        rows: [
          {
            Benefit: 'Free and open source',
            'What it means in real use': 'No account, and the code can be read.',
            'Limitation / caveat': 'Mainly one developer; the developer named limited time as a constraint in October.',
          },
          {
            Benefit: 'No model files to manage',
            'What it means in real use': 'AI Core supplies Gemini Nano.',
            'Limitation / caveat': 'No other models; custom models are only a roadmap item.',
          },
          {
            Benefit: 'Assistant with image input',
            'What it means in real use': 'Ask about a photo or the current screen.',
            'Limitation / caveat': 'Screen access is sensitive; review the Android toggles.',
          },
          {
            Benefit: 'Optional web tools',
            'What it means in real use': 'Look up facts when the small model is not enough.',
            'Limitation / caveat': 'Turning them on sends requests to outside services.',
          },
          {
            Benefit: 'Fast release pace',
            'What it means in real use': 'Many fixes in December 2026.',
            'Limitation / caveat': 'Play listing text still calls it alpha; expect changes.',
          },
          {
            Benefit: 'Serves your PC too',
            'What it means in real use': 'Desktop apps on the same network can use the phone\'s Gemini Nano.',
            'Limitation / caveat': 'Version 1.9.1 had no password check; 1.10.3 adds an API token on by default; use trusted networks only.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'PAIOS vs. Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price and license',
          'Model flexibility',
          'Key difference',
        ],
        rows: [
          {
            App: 'PAIOS',
            Platforms: 'Android',
            'Price and license': 'Free, Unlicense',
            'Model flexibility': 'Gemini Nano via AI Core',
            'Key difference': 'Gemini Nano client with assistant mode and local server',
          },
          {
            App: '[Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review)',
            Platforms: 'Android, iOS, macOS',
            'Price and license': 'Free, Apache 2.0',
            'Model flexibility': 'Gemma and other listed models',
            'Key difference': 'Google\'s own app for its Gemma models',
          },
          {
            App: '[Layla](/power-local-llm/layla-review)',
            Platforms: 'Android, iOS',
            'Price and license': 'Freemium, closed source',
            'Model flexibility': 'GGUF and other backends',
            'Key difference': 'Wider model choice, closed source',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'Android, iOS',
            'Price and license': 'Free, MIT',
            'Model flexibility': 'GGUF downloads',
            'Key difference': 'Own engine, you pick the model files',
          },
          {
            App: '[Off Grid AI](/power-local-llm/off-grid-ai-review)',
            Platforms: 'Android, iOS, macOS, Windows, Linux',
            'Price and license': 'Freemium, MIT mobile / AGPL desktop',
            'Model flexibility': 'Local models and Ollama',
            'Key difference': 'Covers desktop too',
          },
        ],
        note: 'Third-party prices and platforms change; check each app\'s listing.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use PAIOS',
        items: [
          '**Good fit:** owners of a supported phone who want a free assistant for the built-in model.',
          '**Good fit:** tinkerers who like adjusting prompts and reading the code.',
          '**Poor fit:** anyone who wants other models; see [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Layla](/power-local-llm/layla-review).',
          '**Poor fit:** iPhone or desktop users; [Off Grid AI](/power-local-llm/off-grid-ai-review) covers more platforms.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What does PAIOS stand for?',
            a: 'Personal AI Operating System. The name describes the developer\'s ambition; today it is an app, not an operating system.',
          },
          {
            q: 'Is there a PAIOS APK outside Google Play?',
            a: 'Yes, each GitHub release includes one. Download it only from the project\'s own releases page.',
          },
          {
            q: 'Does PAIOS work offline?',
            a: 'Chat with a downloaded model runs on the device. Web tools and updates need a connection.',
          },
          {
            q: 'Which Gemini Nano phones does it support?',
            a: 'There is no list inside the app that limits you. If AI Core offers a model on your phone, PAIOS can try to use it.',
          },
          {
            q: 'Why does it say AI Core is unsupported?',
            a: 'The FAQ points to the device list, an outdated AI Core or an unlocked bootloader as usual causes.',
          },
          {
            q: 'Is PAIOS still maintained?',
            a: 'Yes, at the time of writing: the latest release is from December 18, 2026.',
          },
          {
            q: 'Can I use PAIOS from my PC?',
            a: 'Yes, since version 1.9.0. Switch on network access for the local server, then point an OpenAI-compatible app at the phone\'s address on port 11435, or open the web UI in a browser.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'PAIOS is now one of the more ambitious open-source ways to use Gemini Nano: chat, images, an assistant sheet, tools and a server for your own network in one free app.',
          'The limits are the phone requirements, the small model and a young codebase that changes quickly. Check the analytics switch at setup.',
          'If your phone qualifies, try it with your own questions. If you want to pick models, choose a different app.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[PAIOS (GitHub)](https://github.com/Puzzaks/PAIOS) — README, FAQ, roadmap, source code and license.',
          '[PAIOS releases](https://github.com/Puzzaks/PAIOS/releases) — Release notes for version 1.9.1 and the APK.',
          '[PAIOS 1.9.1 server source](https://github.com/Puzzaks/PAIOS/blob/v1.9.1/lib/services/local_ai_server.dart) — Network binding and endpoints.',
          '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios) — Listing, update date, rating and data-safety declaration.',
          '[puzzak.page](https://puzzak.page) — Developer website.',
          '[Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) — Device support for the Prompt API.',
          '[HowToMen](https://youtu.be/iY3FBMTA15A?t=831) — Video segment linked by the developer.',
          'Developer response received October 5, 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review) — Google\'s own on-device app.',
          '[Layla](/power-local-llm/layla-review) — Local assistant with wider model choice.',
          '[PocketPal AI](/power-local-llm/pocketpal-ai-review) — Open-source GGUF chat client.',
          '[Off Grid AI](/power-local-llm/off-grid-ai-review) — Cross-platform local AI app.',
          '[Local LLM Software Directory](/directory) — Local AI tools across platforms.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/paios-review-hero-de.webp',
    title: 'PAIOS-Rezension: Offline-Chat mit Gemini Nano für Android',
    seoTitle: 'PAIOS im Test: Gemini Nano offline auf Android nutzen',
    intro: 'PAIOS (Personal AI Operating System) ist eine kostenlose, quelloffene Android-App für den Chat mit lokaler KI auf Basis von Googles Gemini Nano. Dieser Bericht behandelt Version 1.9.1, die nötigen Smartphones, was auf dem Gerät bleibt und wo die Grenzen liegen. Er beruht auf öffentlichen Quellen, nicht auf eigenen Gerätetests.',
    metaDescription: 'PAIOS im Test: kostenlose Android-App für lokale KI mit Gemini Nano, jetzt mit Server im lokalen Netz und Weboberfläche. Version 1.9.1, Geräte, Grenzen.',
    twitterDescription: 'PAIOS 1.9.1: Gemini Nano auf Android mit Bildeingabe, Assistenzmodus, Weboberfläche und API im lokalen Netz.',
    audience: 'Android-Nutzer mit einem aktuellen, für Gemini Nano geeigneten Smartphone, die eine kostenlose, quelloffene Chat-App für lokale KI suchen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PAIOS Rezension',
    targetKeywords: [
      'paios test',
      'paios android app',
      'gemini nano android app',
      'gemini nano offline nutzen',
      'google ai core chat app',
      'puzzak paios',
      'open source gemini nano client',
      'offline ki chat android pixel',
    ],
    current_hardware_mentioned: [
      'Pixel 8',
      'Pixel 9',
      'Pixel 10',
      'Galaxy S24',
      'Galaxy S25',
    ],
    leadAnswerBlock: '**PAIOS ist eine kostenlose Android-App für Chat und Assistenz mit Googles Gemini Nano, das über Google AI Core auf dem Smartphone selbst läuft.** Der Code steht unter der [Unlicense](https://github.com/Puzzaks/PAIOS) offen. Die App passt zu Besitzern eines unterstützten Geräts, nicht zu Nutzern, die eigene Modelle mitbringen wollen.',
    quickAnswerTop: {
      de: {
        question: 'Lohnt sich PAIOS auf einem Android-Smartphone?',
        answer: 'Einen Versuch wert, wenn Ihr Gerät die Anforderungen erfüllt und Sie Googles eingebautes Modell ohne Cloud-Chatdienst ausprobieren möchten.',
        bullets: [
          'Neueste Version: 1.9.1, veröffentlicht am 18. Dezember 2026.',
          'Bilder gehen jetzt: Anhänge aus Kamera und Galerie.',
          'Der Assistenzmodus kann den Bildschirminhalt nutzen.',
          'Neu: PC-Programme im lokalen Netz können Gemini Nano auf dem Smartphone nutzen.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'PAIOS herunterladen',
        anchor: 'get-it',
      },
      {
        label: 'PAIOS im Überblick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was PAIOS ist',
        anchor: 'what-is-paios',
      },
      {
        label: 'Erste Schritte',
        anchor: 'how-to-get-started',
      },
      {
        label: 'Funktionen und Einstellungen',
        anchor: 'features',
      },
      {
        label: 'Geräteanforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Datenschutz und Netzwerknutzung',
        anchor: 'privacy',
      },
      {
        label: 'Vom Entwickler',
        anchor: 'from-the-maker',
      },
      {
        label: 'Abwägungen: Vorteile vs. Einschränkungen',
        anchor: 'tradeoffs',
      },
      {
        label: 'PAIOS vs. Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Wer PAIOS nutzen sollte',
        anchor: 'who-should-use',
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
        label: 'Weiterführende Artikel',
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
            text: 'Seit dem Stand vom Frühjahr 2026 wurde aus dem reinen Textchat ein Android-Assistent mit Bildeingabe, Werkzeugen und eigenem Server fürs lokale Netz.',
          },
          {
            type: 'plain-terms',
            text: 'Die App ist ein Fenster zu dem kleinen KI-Modell, das Android auf manchen Smartphones bereits anbietet.',
          },
        ],
        items: [
          'Preis: kostenlos, mit sehr freizügiger Lizenz im Public-Domain-Stil.',
          'Gerät: laut README Android 14 oder neuer, ab 8 GB RAM, gesperrter Bootloader.',
          'Datenschutz: Chats werden auf dem Gerät verarbeitet; die Analytik lässt sich abschalten.',
          'Modelle: Gemini Nano v4 ist auf Smartphones mit nativer Unterstützung, etwa Pixel 10 und 11, das stabile Modell.',
          'Sprache: über die separate Sprach-Begleit-App des Entwicklers.',
        ],
      },
      getItPAIOS: {
        id: 'get-it',
        title: 'PAIOS herunterladen',
        content: [
          '**Beide Bezugswege sind kostenlos.** Google Play aktualisiert die App automatisch; GitHub bietet eine APK-Datei. Der Play Store muss in jedem Fall vorhanden sein, weil AI Core davon abhängt.',
          'PAIOS steht auch im [Verzeichnis für lokale LLM-Software](/de/directory) von PromptQuorum.',
        ],
        columns: [
          'Kanal',
          'Download',
        ],
        rows: [
          {
            Kanal: 'Google Play',
            Download: '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios)',
          },
          {
            Kanal: 'GitHub APK',
            Download: '[PAIOS v1.9.1 APK](https://github.com/Puzzaks/PAIOS/releases)',
          },
          {
            Kanal: 'Quellcode',
            Download: '[Puzzaks/PAIOS](https://github.com/Puzzaks/PAIOS)',
          },
          {
            Kanal: 'Website des Entwicklers',
            Download: '[puzzak.page](https://puzzak.page)',
          },
        ],
        note: 'Versionen unter 1.1.2 nutzen einen alten Paketnamen und werden nicht mehr unterstützt. Für frühes Ausprobieren gibt es zusätzlich Nightly-Testversionen.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'PAIOS im Überblick',
        columns: [
          'Merkmal',
          'PAIOS',
        ],
        rows: [
          {
            Merkmal: 'Plattform',
            PAIOS: 'Nur Android',
          },
          {
            Merkmal: 'Aktuelle Version',
            PAIOS: '1.9.1 (18. Dezember 2026)',
          },
          {
            Merkmal: 'Preis / Lizenz',
            PAIOS: 'Kostenlos / Unlicense',
          },
          {
            Merkmal: 'Modell',
            PAIOS: 'Stable: v4 auf Pixel 10 und 11, v3 auf Pixel 9; v4-Preview über die AICore-Beta',
          },
          {
            Merkmal: 'Bildeingabe',
            PAIOS: 'Ja: Kamera und Galerie',
          },
          {
            Merkmal: 'Spracheingabe / -ausgabe',
            PAIOS: 'Über eine separate Sprach-Begleit-App',
          },
          {
            Merkmal: 'Server im lokalen Netz',
            PAIOS: 'Ja: OpenAI-kompatible API und Weboberfläche (Port 11435)',
          },
          {
            Merkmal: 'Eigene Modelldateien',
            PAIOS: 'Nein',
          },
          {
            Merkmal: 'App-Sprachen',
            PAIOS: 'Englisch, Ukrainisch, Chinesisch (2), Deutsch, Türkisch',
          },
          {
            Merkmal: 'Bewertung (US-Play)',
            PAIOS: '2,0 von 5, 25 Rezensionen, über 5.000 Downloads',
          },
        ],
        note: 'Die Angaben zu Version, Sprachen und Funktionen folgen der README des Projekts; die Bewertung stammt aus dem US-Eintrag bei Google Play vom 14. Dezember 2026. Die einzelnen Rezensionen haben wir nicht ausgewertet.',
      },
      whatIsPAIOS: {
        id: 'what-is-paios',
        title: 'Was PAIOS ist',
        content: [
          '**PAIOS ist ein Frontend: Google AI Core führt das Modell aus, PAIOS liefert Chats, Einstellungen und Assistenz.** Das unabhängige Projekt des Entwicklers Puzzak gibt an, nicht mit Google verbunden zu sein.',
          'Es begann als Hobbyprojekt und erschien zuerst unter dem Namen „Gemini Nano“, bis Google den Eintrag wegen Identitätsanmaßung entfernte. Eine HowToMen-Folge zeigte eine [frühe Version](https://youtu.be/iY3FBMTA15A?t=831).',
          'Wir haben README, FAQ, Changelog, Roadmap, Quellcode, Releases und den Play-Eintrag geprüft. Auf einem Gerät getestet haben wir die App nicht, deshalb bewerten wir weder Tempo noch Antwortqualität.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Die Einrichtung braucht kein Konto.** Ein Assistent prüft das Gerät und lädt bei Bedarf ein Modell.',
        ],
        numberedItems: [
          {
            title: 'Smartphone prüfen',
            whyItMatters: 'Vergleichen Sie es vor der Installation mit [Googles Geräteliste für ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device).',
          },
          {
            title: 'PAIOS installieren',
            whyItMatters: 'Über Google Play oder die APK von GitHub.',
          },
          {
            title: 'Modell herunterladen',
            whyItMatters: 'AI Core verwaltet die Modelldateien; PAIOS zeigt den Fortschritt an.',
          },
          {
            title: 'Optional: als Assistent festlegen',
            whyItMatters: 'Wählen Sie PAIOS als digitalen Standardassistenten, um es über anderen Apps zu öffnen.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Funktionen und Einstellungen',
        content: [
          '**Die App kann inzwischen weit mehr als Chat.** Alle Punkte stammen aus README und Changelog des Projekts.',
        ],
        items: [
          '**Chats und Prompts.** Mehrere Chats, Archiv, eigene Anweisungen, Temperatur und Token-Limit je Chat, Markdown-Import und -Export.',
          '**Bilder.** Ein Foto aus Kamera oder Galerie anhängen und dazu Fragen stellen.',
          '**Assistenzmodus.** Ein schwebendes Fenster, das auf Nachfrage Screenshot und Bildschirmtext liest.',
          '**Modellwechsel.** Kanäle Stable und Preview. Googles Geräteliste führt Pixel 10 und 11 unter Gemini Nano 4, dort ist v4 also das stabile Modell; Pixel 9 steht bei v3. Andere unterstützte Geräte in der AICore-Beta können Vorschauversionen von v4 testen. Der Denkmodus setzt v4 voraus.',
          '**Werkzeuge.** Eingebaute Geräte- und Dokumentationswerkzeuge sowie optionale Abfragen bei Wikipedia, DuckDuckGo und Wetterdienst, standardmäßig aus.',
          '**Erweiterungen.** Kompatible Apps können PAIOS auf dem Gerät eigene Werkzeuge bereitstellen.',
          '**Lokaler KI-Server und Weboberfläche.** Seit Version 1.9.0 kann das Smartphone eine OpenAI-kompatible API auf Port 11435 bereitstellen, sodass Programme auf dem PC Gemini Nano wie jedes andere Modell nutzen. Eine Browser-Oberfläche unter http://<Smartphone-IP>:11435/ spiegelt die Chats. Der Zugriff aus dem lokalen Netz muss eingeschaltet werden.',
          '**Sprache.** Spracheingabe und Vorlesen funktionieren, wenn die separate Sprach-Begleit-App des Entwicklers installiert ist.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Geräteanforderungen',
        content: [
          '**Die README verlangt Android 14 oder neuer, mindestens 8 GB RAM, einen gesperrten Bootloader und Google AI Core.**',
          'Als Beispiele nennt sie Pixel 8, 9 und 10, Galaxy S24, Z6 und S25 sowie Geräte mit MediaTek Dimensity 9300+. Verstehen Sie das als Orientierung: Google entscheidet, welche Geräte welches Modell erhalten, und Googles Liste ist maßgeblich.',
          'Antworten sind bewusst kurz: Das Modell hat eine Ausgabegrenze von 256 Token und ein Zeitfenster von 25 Sekunden. PAIOS setzt abgeschnittene Antworten in Grenzen automatisch fort.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Eingaben, Chats und Anhänge werden laut Projekt auf dem Smartphone verarbeitet.** Der FAQ zufolge geht nichts davon an KI-Server in der Cloud.',
          'Für einiges nutzt die App dennoch das Netz: Aktualisierungen von Übersetzungen und Dokumentation, die Web-Werkzeuge bei Aktivierung sowie Analytik mit Absturzberichten. Im gelesenen Quellcode von Version 1.9.1 ist die Analytik zu Beginn eingeschaltet. Im Einrichtungsbildschirm lässt sie sich per Schalter deaktivieren. Version 1.10.3 (24. Dezember 2026) schaltet die Analytik laut Versionshinweisen erst nach ausdrücklicher Zustimmung ein.',
          'Als wir sie lasen, gab die Erklärung bei Google Play an, dass keine Daten erhoben oder weitergegeben werden. Am 29. Dezember 2026 teilte uns der Entwickler mit, der Eintrag sei inzwischen korrigiert und weise Telemetrie und Absturzberichte aus; das haben wir nicht erneut geprüft. Den Netzwerkverkehr haben wir nicht untersucht; prüfen Sie den Schalter und bei Bedarf den Verkehr selbst.',
          'Im Assistenzmodus kann Android Screenshot und Bildschirmtext an PAIOS übergeben. Beides lässt sich in den Android-Einstellungen zum digitalen Assistenten abschalten.',
          '**Der lokale Server ist standardmäßig nicht im Netz erreichbar.** Im gelesenen Quellcode von Version 1.9.1 lauscht er nur auf dem Smartphone, bis der Netzzugriff eingeschaltet wird, und wir haben keine Prüfung von Passwort oder API-Schlüssel gefunden. Ist er eingeschaltet, gehen Sie davon aus, dass jeder im selben Netz ihn nutzen und die in der Weboberfläche gezeigten Chats lesen kann. Aktivieren Sie ihn nur in einem vertrauenswürdigen Netz. Version 1.10.3 (24. Dezember 2026) führt laut Versionshinweisen ein API-Token ein, das für die lokale OpenAI-kompatible API standardmäßig verlangt wird; der Entwickler hat dies am 29. Dezember 2026 bestätigt. Geplant ist außerdem eine Anmeldung für die Weboberfläche; der Zugriff aus dem Netz bleibt optional und ist für vertrauenswürdige private Netze gedacht. Den Quellcode von 1.10.3 haben wir nicht gelesen.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          '**Die folgende Antwort stammt vom 5. Oktober 2026 und bezieht sich auf Version 1.1.8.** Seitdem gab es neue Releases, Teile sind also überholt. In einer zweiten Runde im Dezember 2026 hat der Entwickler unsere Modellangaben korrigiert: Gemini Nano v4 ist auf Smartphones mit nativer Unterstützung, etwa ab Pixel 10, keine Vorschau mehr. Außerdem verwies der Entwickler auf Version 1.9.1 mit Weboberfläche und Zugriff im lokalen Netz. Wir haben beides geprüft und diese Rezension aktualisiert.',
          'Nachdem diese Rezension veröffentlicht worden war, hat Puzzak, der Entwickler hinter PAIOS, sie gelesen und mit Korrekturen und Hintergrundinformationen geantwortet. Das Folgende wird als eigene Worte des Entwicklers wiedergegeben, zusammengefasst und zur besseren Lesbarkeit leicht in Absätze gegliedert, nicht als unabhängige redaktionelle Einschätzung von PromptQuorum:',
          '„PAIOS ist mein Hobbyprojekt. Es erschien zuerst als ‚Gemini Nano‘ im Play Store, war zwei Tage online, sammelte über 5.000 native Installationen und wurde von Google wegen Identitätsanmaßung entfernt, daher die Änderung des Paketnamens.',
          'Unterstützt wird nur Gemini Nano, und in absehbarer Zeit wird es kein anderes Modell geben. Multimodalität gibt es noch nicht: Das Modell kann Bilder verarbeiten, aber ich habe das nicht umgesetzt.',
          'Die README ist nicht die endgültige Quelle für Geräte. Welche Smartphones Gemini Nano unterstützen, entscheidet Google, und manchmal weiß ich es selbst nicht. Deshalb ist die App nicht an bestimmte Smartphones gebunden: Ich kann eine Liste unterstützter Geräte nicht so oft ändern wie Google. Pixel 9 und 10 sind nur Beispiele, und mehr Smartphones unterstützen es tatsächlich.',
          'Die App braucht den Play Store, um zu funktionieren. Sie können sie über GitHub installieren, aber AI Core setzt den Play Store voraus, und es gibt neue Regeln zur Entwicklerverifizierung.',
          'Ihre Anmerkungen, das Repository sei halb verwaist, stimmen größtenteils. Ich habe nicht genug Zeit, es zu pflegen, und die Roadmap enthält viel, das ich gern verbessern oder umsetzen würde.',
          'Eine frühere Version der App wurde in einer HowToMen-Folge vorgestellt."',
        ],
        note: '— Puzzak, Entwickler. Verwandte Links: [Google-ML-Kit-GenAI-Dokumentation](https://developers.google.com/ml-kit/genai#prompt-device) · [HowToMen-Folge mit einer früheren Version](https://youtu.be/iY3FBMTA15A?t=831)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile vs. Einschränkungen',
        columns: [
          'Vorteil',
          'Bedeutung im Alltag',
          'Einschränkung / Hinweis',
        ],
        rows: [
          {
            Vorteil: 'Kostenlos und quelloffen',
            'Bedeutung im Alltag': 'Kein Konto, der Code ist einsehbar.',
            'Einschränkung / Hinweis': 'Im Wesentlichen ein Entwickler; er nannte im Oktober knappe Zeit als Einschränkung.',
          },
          {
            Vorteil: 'Keine Modelldateien zu verwalten',
            'Bedeutung im Alltag': 'AI Core liefert Gemini Nano.',
            'Einschränkung / Hinweis': 'Keine anderen Modelle; eigene Modelle stehen nur auf der Roadmap.',
          },
          {
            Vorteil: 'Assistent mit Bildeingabe',
            'Bedeutung im Alltag': 'Fragen zu Fotos oder zum aktuellen Bildschirm.',
            'Einschränkung / Hinweis': 'Bildschirmzugriff ist sensibel; prüfen Sie die Android-Schalter.',
          },
          {
            Vorteil: 'Optionale Web-Werkzeuge',
            'Bedeutung im Alltag': 'Fakten nachschlagen, wenn das kleine Modell nicht reicht.',
            'Einschränkung / Hinweis': 'Aktiviert senden sie Anfragen an externe Dienste.',
          },
          {
            Vorteil: 'Rascher Release-Takt',
            'Bedeutung im Alltag': 'Viele Korrekturen im Dezember 2026.',
            'Einschränkung / Hinweis': 'Der Play-Text nennt die App noch Alpha; rechnen Sie mit Änderungen.',
          },
          {
            Vorteil: 'Bedient auch den PC',
            'Bedeutung im Alltag': 'Desktop-Programme im selben Netz können Gemini Nano vom Smartphone nutzen.',
            'Einschränkung / Hinweis': 'Version 1.9.1 hatte keine Passwortprüfung; 1.10.3 bringt standardmäßig ein API-Token; nur in vertrauenswürdigen Netzen nutzen.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'PAIOS vs. Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis und Lizenz',
          'Modellauswahl',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: 'PAIOS',
            Plattformen: 'Android',
            'Preis und Lizenz': 'Kostenlos, Unlicense',
            Modellauswahl: 'Gemini Nano über AI Core',
            'Wichtigster Unterschied': 'Gemini-Nano-Client mit Assistenzmodus und lokalem Server',
          },
          {
            App: '[Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review)',
            Plattformen: 'Android, iOS, macOS',
            'Preis und Lizenz': 'Kostenlos, Apache 2.0',
            Modellauswahl: 'Gemma und weitere gelistete Modelle',
            'Wichtigster Unterschied': 'Googles eigene App für Gemma-Modelle',
          },
          {
            App: '[Layla](/de/power-local-llm/layla-review)',
            Plattformen: 'Android, iOS',
            'Preis und Lizenz': 'Freemium, nicht quelloffen',
            Modellauswahl: 'GGUF und andere Backends',
            'Wichtigster Unterschied': 'Mehr Modellauswahl, nicht quelloffen',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'Android, iOS',
            'Preis und Lizenz': 'Kostenlos, MIT',
            Modellauswahl: 'GGUF-Downloads',
            'Wichtigster Unterschied': 'Eigene Engine, Modelldateien nach Wahl',
          },
          {
            App: '[Off Grid AI](/de/power-local-llm/off-grid-ai-review)',
            Plattformen: 'Android, iOS, macOS, Windows, Linux',
            'Preis und Lizenz': 'Freemium, MIT mobil / AGPL Desktop',
            Modellauswahl: 'Lokale Modelle und Ollama',
            'Wichtigster Unterschied': 'Auch für den Desktop',
          },
        ],
        note: 'Preise und Plattformen anderer Apps ändern sich; prüfen Sie den jeweiligen Eintrag.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Wer PAIOS nutzen sollte',
        items: [
          '**Passt:** Besitzer eines unterstützten Geräts, die einen kostenlosen Assistenten für das eingebaute Modell suchen.',
          '**Passt:** Bastler, die gern Prompts anpassen und Code lesen.',
          '**Passt nicht:** wer andere Modelle möchte; siehe [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Layla](/de/power-local-llm/layla-review).',
          '**Passt nicht:** iPhone- oder Desktop-Nutzer; [Off Grid AI](/de/power-local-llm/off-grid-ai-review) deckt mehr Plattformen ab.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wofür steht PAIOS?',
            a: 'Für Personal AI Operating System. Der Name beschreibt den Anspruch des Entwicklers; heute ist es eine App, kein Betriebssystem.',
          },
          {
            q: 'Gibt es eine PAIOS-APK außerhalb von Google Play?',
            a: 'Ja, jedem GitHub-Release liegt eine bei. Laden Sie sie nur von der Release-Seite des Projekts.',
          },
          {
            q: 'Funktioniert PAIOS offline?',
            a: 'Der Chat mit einem geladenen Modell läuft auf dem Gerät. Web-Werkzeuge und Updates brauchen eine Verbindung.',
          },
          {
            q: 'Welche Gemini-Nano-Smartphones werden unterstützt?',
            a: 'Die App schränkt Sie nicht per eigener Liste ein. Bietet AI Core auf Ihrem Gerät ein Modell an, kann PAIOS es nutzen.',
          },
          {
            q: 'Warum meldet die App, AI Core werde nicht unterstützt?',
            a: 'Die FAQ nennt als übliche Ursachen die Geräteliste, ein veraltetes AI Core oder einen entsperrten Bootloader.',
          },
          {
            q: 'Wird PAIOS noch gepflegt?',
            a: 'Ja, Stand jetzt: Das neueste Release stammt vom 18. Dezember 2026.',
          },
          {
            q: 'Kann ich PAIOS vom PC aus nutzen?',
            a: 'Ja, seit Version 1.9.0. Schalten Sie den Netzzugriff des lokalen Servers ein und verbinden Sie eine OpenAI-kompatible App mit der Adresse des Smartphones auf Port 11435, oder öffnen Sie die Weboberfläche im Browser.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'PAIOS ist inzwischen einer der ambitionierteren quelloffenen Wege, Gemini Nano zu nutzen: Chat, Bilder, Assistenzfenster, Werkzeuge und ein Server für das eigene Netz in einer kostenlosen App.',
          'Grenzen setzen die Geräteanforderungen, das kleine Modell und eine junge, sich schnell ändernde Codebasis. Prüfen Sie beim Einrichten den Analytik-Schalter.',
          'Erfüllt Ihr Smartphone die Anforderungen, testen Sie die App mit eigenen Fragen. Wollen Sie Modelle wählen, nehmen Sie eine andere App.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[PAIOS (GitHub)](https://github.com/Puzzaks/PAIOS) — README, FAQ, Roadmap, Quellcode und Lizenz.',
          '[PAIOS releases](https://github.com/Puzzaks/PAIOS/releases) — Versionshinweise zu 1.9.1 und die APK.',
          '[Server-Quellcode von PAIOS 1.9.1](https://github.com/Puzzaks/PAIOS/blob/v1.9.1/lib/services/local_ai_server.dart) — Netzbindung und Endpunkte.',
          '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios) — Eintrag, Aktualisierungsdatum, Bewertung und Datensicherheitsangaben.',
          '[puzzak.page](https://puzzak.page) — Website des Entwicklers.',
          '[Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) — Geräteunterstützung für die Prompt API.',
          '[HowToMen](https://youtu.be/iY3FBMTA15A?t=831) — Vom Entwickler verlinktes Videosegment.',
          'Antwort des Entwicklers vom 5. Oktober 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review) — Googles eigene On-Device-App.',
          '[Layla](/de/power-local-llm/layla-review) — Lokaler Assistent mit größerer Modellauswahl.',
          '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review) — Quelloffener GGUF-Chat-Client.',
          '[Off Grid AI](/de/power-local-llm/off-grid-ai-review) — Plattformübergreifende App für lokale KI.',
          '[Local LLM Software Directory](/de/directory) — Werkzeuge für lokale KI auf vielen Plattformen.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/paios-review-hero-fr.webp',
    title: 'Avis PAIOS: chat Gemini Nano hors ligne pour Android',
    seoTitle: 'Avis PAIOS : utiliser Gemini Nano hors ligne sur Android',
    intro: 'PAIOS (Personal AI Operating System) est une application Android gratuite et open source pour discuter avec une IA locale, Gemini Nano de Google. Cet avis porte sur la version 1.9.1, les téléphones requis, ce qui reste sur l’appareil et les limites. Il repose sur des sources publiques et non sur des essais en main.',
    metaDescription: 'Avis PAIOS : appli Android gratuite d’IA locale avec Gemini Nano, désormais avec serveur sur le réseau local et interface web. Version 1.9.1, limites.',
    twitterDescription: 'PAIOS 1.9.1 : Gemini Nano sur Android avec images, mode assistant, interface web et API sur le réseau local.',
    audience: 'Utilisateurs Android disposant d’un téléphone récent compatible avec Gemini Nano et cherchant une appli de chat d’IA locale gratuite et open source.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis PAIOS',
    targetKeywords: [
      'avis paios',
      'application android paios',
      'application gemini nano android',
      'gemini nano hors ligne',
      'application chat google ai core',
      'puzzak paios',
      'client open source gemini nano',
      'chat ia hors ligne android pixel',
    ],
    current_hardware_mentioned: [
      'Pixel 8',
      'Pixel 9',
      'Pixel 10',
      'Galaxy S24',
      'Galaxy S25',
    ],
    leadAnswerBlock: '**PAIOS est une application Android gratuite de chat et d’assistant pour Gemini Nano de Google, qui s’exécute sur le téléphone via Google AI Core.** Le code est public sous [Unlicense](https://github.com/Puzzaks/PAIOS). Elle convient aux propriétaires d’un appareil compatible, pas à ceux qui veulent apporter leurs propres modèles.',
    quickAnswerTop: {
      fr: {
        question: 'PAIOS vaut-elle la peine sur un téléphone Android ?',
        answer: 'Elle mérite un essai si votre téléphone remplit les conditions et si vous voulez voir ce que fait le modèle intégré de Google sans service de chat dans le cloud.',
        bullets: [
          'Dernière version : 1.9.1, publiée le 18 décembre 2026.',
          'Les images fonctionnent : appareil photo et galerie.',
          'Le mode assistant peut exploiter le contenu de l’écran.',
          'Nouveau : les logiciels PC de votre réseau local peuvent utiliser Gemini Nano sur le téléphone.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Obtenir PAIOS',
        anchor: 'get-it',
      },
      {
        label: 'PAIOS en bref',
        anchor: 'at-a-glance',
      },
      {
        label: 'Ce qu\'est PAIOS',
        anchor: 'what-is-paios',
      },
      {
        label: 'Comment commencer',
        anchor: 'how-to-get-started',
      },
      {
        label: 'Fonctionnalités et réglages',
        anchor: 'features',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Confidentialité et usage du réseau',
        anchor: 'privacy',
      },
      {
        label: 'Le mot du développeur',
        anchor: 'from-the-maker',
      },
      {
        label: 'Compromis : avantages vs. limites',
        anchor: 'tradeoffs',
      },
      {
        label: 'PAIOS vs. alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Qui devrait utiliser PAIOS',
        anchor: 'who-should-use',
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
        label: 'Lectures complémentaires',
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
            text: 'Depuis la version du printemps 2026, PAIOS est passé d’un simple chat textuel à un assistant Android avec images, outils et serveur sur le réseau local.',
          },
          {
            type: 'plain-terms',
            text: 'C’est une fenêtre sur le petit modèle d’IA qu’Android propose déjà sur certains téléphones.',
          },
        ],
        items: [
          'Prix : gratuit, avec une licence très permissive de type domaine public.',
          'Téléphone : Android 14 ou plus, 8 Go de RAM au minimum, bootloader verrouillé, selon le README.',
          'Confidentialité : les chats sont traités sur le téléphone ; l’analytique peut être désactivée.',
          'Modèles : Gemini Nano v4 est le modèle stable sur les téléphones qui le prennent en charge nativement, comme les Pixel 10 et 11.',
          'Voix : via l’application vocale compagnon distincte du développeur.',
        ],
      },
      getItPAIOS: {
        id: 'get-it',
        title: 'Obtenir PAIOS',
        content: [
          '**Les deux canaux sont gratuits.** Google Play met l’application à jour ; GitHub propose un fichier APK. Le Play Store doit être présent dans tous les cas, car AI Core en dépend.',
          'PAIOS figure aussi dans le [répertoire des logiciels LLM locaux](/fr/directory) de PromptQuorum.',
        ],
        columns: [
          'Canal',
          'Obtenir',
        ],
        rows: [
          {
            Canal: 'Google Play',
            Obtenir: '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios)',
          },
          {
            Canal: 'GitHub APK',
            Obtenir: '[PAIOS v1.9.1 APK](https://github.com/Puzzaks/PAIOS/releases)',
          },
          {
            Canal: 'Code source',
            Obtenir: '[Puzzaks/PAIOS](https://github.com/Puzzaks/PAIOS)',
          },
          {
            Canal: 'Site du développeur',
            Obtenir: '[puzzak.page](https://puzzak.page)',
          },
        ],
        note: 'Les versions antérieures à 1.1.2 utilisent un ancien nom de paquet et ne sont plus prises en charge. Des versions nocturnes de test sont aussi publiées.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'PAIOS en bref',
        columns: [
          'Attribut',
          'PAIOS',
        ],
        rows: [
          {
            Attribut: 'Plateforme',
            PAIOS: 'Android uniquement',
          },
          {
            Attribut: 'Version actuelle',
            PAIOS: '1.9.1 (18 décembre 2026)',
          },
          {
            Attribut: 'Prix / licence',
            PAIOS: 'Gratuit / Unlicense',
          },
          {
            Attribut: 'Modèle',
            PAIOS: 'Stable : v4 sur Pixel 10 et 11, v3 sur Pixel 9 ; v4 en préversion via la bêta AICore',
          },
          {
            Attribut: 'Entrée d’image',
            PAIOS: 'Oui : appareil photo et galerie',
          },
          {
            Attribut: 'Voix (entrée / sortie)',
            PAIOS: 'Via une application vocale compagnon distincte',
          },
          {
            Attribut: 'Serveur sur le réseau local',
            PAIOS: 'Oui : API compatible OpenAI et interface web (port 11435)',
          },
          {
            Attribut: 'Modèles personnels',
            PAIOS: 'Non',
          },
          {
            Attribut: 'Langues de l’appli',
            PAIOS: 'Anglais, ukrainien, chinois (2), allemand, turc',
          },
          {
            Attribut: 'Note Play (US)',
            PAIOS: '2,0 sur 5, 25 avis, plus de 5 000 téléchargements',
          },
        ],
        note: 'Version, langues et fonctions suivent le README du projet ; la note provient de la fiche Google Play américaine consultée le 14 décembre 2026. Nous n’avons pas analysé les avis un par un.',
      },
      whatIsPAIOS: {
        id: 'what-is-paios',
        title: 'Ce qu\'est PAIOS',
        content: [
          '**PAIOS est une interface : Google AI Core exécute le modèle, PAIOS fournit les chats, les réglages et l’assistant.** Ce projet indépendant du développeur Puzzak se déclare sans lien avec Google.',
          'Projet personnel à l’origine, l’appli a d’abord été publiée sous le nom « Gemini Nano », jusqu’au retrait de la fiche par Google pour usurpation d’identité. Un épisode de HowToMen a présenté une [ancienne version](https://youtu.be/iY3FBMTA15A?t=831).',
          'Nous avons examiné le README, la FAQ, le journal des versions, la feuille de route, le code source, les publications et la fiche Play. Nous n’avons pas testé l’appli sur un appareil et ne notons donc ni la vitesse ni la qualité des réponses.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Comment commencer',
        content: [
          '**Aucun compte n’est nécessaire.** Un assistant de configuration vérifie l’appareil et télécharge un modèle si besoin.',
        ],
        numberedItems: [
          {
            title: 'Vérifiez votre téléphone',
            whyItMatters: 'Comparez-le à [la liste des appareils ML Kit GenAI de Google](https://developers.google.com/ml-kit/genai#prompt-device) avant l’installation.',
          },
          {
            title: 'Installez PAIOS',
            whyItMatters: 'Via Google Play ou l’APK sur GitHub.',
          },
          {
            title: 'Téléchargez un modèle',
            whyItMatters: 'AI Core gère les fichiers ; PAIOS affiche la progression.',
          },
          {
            title: 'Facultatif : en faire votre assistant',
            whyItMatters: 'Choisissez PAIOS comme assistant numérique par défaut pour l’ouvrir par-dessus les autres applis.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Fonctionnalités et réglages',
        content: [
          '**L’appli fait désormais bien plus que du chat.** Tous les points ci-dessous viennent du README et du journal des modifications du projet.',
        ],
        items: [
          '**Chats et prompts.** Plusieurs conversations, archive, instructions personnalisées, température et limite de tokens par chat, import et export Markdown.',
          '**Images.** Joignez une photo et posez des questions à son sujet.',
          '**Mode assistant.** Un panneau flottant qui lit la capture et le texte à l’écran lorsque vous posez une question à leur sujet.',
          '**Choix du canal.** Canaux Stable et Preview. La liste d’appareils de Google classe les Pixel 10 et 11 sous Gemini Nano 4 : v4 y est donc le modèle stable ; le Pixel 9 figure avec v3. Les autres appareils compatibles inscrits à la bêta AICore peuvent essayer des préversions de v4. Le mode réflexion nécessite v4.',
          '**Outils.** Outils intégrés pour l’appareil et la documentation, plus des recherches Wikipedia, DuckDuckGo et météo facultatives, désactivées par défaut.',
          '**Extensions.** Des applications compatibles peuvent proposer des outils à PAIOS sur l’appareil.',
          '**Serveur d’IA local et interface web.** Depuis la version 1.9.0, le téléphone peut fournir une API compatible OpenAI sur le port 11435 : les logiciels d’un PC utilisent alors Gemini Nano comme n’importe quel modèle. Une interface dans le navigateur, à l’adresse http://<IP-du-téléphone>:11435/, reflète les conversations. L’accès depuis le réseau local doit être activé.',
          '**Voix.** La saisie vocale et la lecture à voix haute fonctionnent si l’application vocale compagnon du développeur est installée.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        content: [
          '**Le README demande Android 14 ou plus, au moins 8 Go de RAM, un bootloader verrouillé et Google AI Core.**',
          'Il cite en exemple les Pixel 8, 9 et 10, les Galaxy S24, Z6 et S25 et les appareils à MediaTek Dimensity 9300+. Prenez-le comme un repère : Google décide quels téléphones reçoivent chaque modèle et sa liste fait foi.',
          'Les réponses sont courtes par nature : le modèle est limité à 256 tokens en sortie et à une fenêtre de 25 secondes. PAIOS poursuit automatiquement les réponses coupées, dans certaines limites.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**Selon le projet, les requêtes, conversations et pièces jointes sont traitées sur le téléphone.** La FAQ indique qu’elles ne sont pas envoyées à des serveurs d’IA dans le cloud.',
          'L’appli utilise tout de même le réseau : mises à jour des traductions et de la documentation, outils web s’ils sont activés, et analytique avec rapports de plantage. Dans le code source de la version 1.9.1 que nous avons lu, l’analytique est activée au départ. L’écran de configuration propose un interrupteur pour la désactiver. Selon ses notes de version, la version 1.10.3 (24 décembre 2026) laisse l’analytique désactivée tant que vous n’avez pas donné votre accord.',
          'Lorsque nous l’avons lue, la déclaration Google Play indiquait qu’aucune donnée n’était collectée ni partagée. Le 29 décembre 2026, le développeur nous a indiqué que la fiche avait été corrigée pour mentionner la télémétrie et les rapports de plantage ; nous ne l’avons pas revérifiée. Nous n’avons pas inspecté le trafic réseau : vérifiez l’interrupteur et, si cela compte, le trafic vous-même.',
          'En mode assistant, Android peut transmettre à PAIOS une capture et le texte de l’écran. Les deux se désactivent dans les réglages Android de l’assistant numérique.',
          '**Par défaut, le serveur local n’est pas accessible depuis le réseau.** Dans le code source de la version 1.9.1 que nous avons lu, il n’écoute que sur le téléphone tant que l’accès réseau n’est pas activé, et nous n’avons trouvé aucune vérification de mot de passe ni de clé API. Une fois activé, partez du principe que toute personne sur le même réseau peut l’utiliser et lire les conversations affichées dans l’interface web. Ne l’activez que sur un réseau de confiance. Selon ses notes de version, la version 1.10.3 (24 décembre 2026) ajoute un jeton d’API exigé par défaut pour l’API locale compatible OpenAI ; le développeur l’a confirmé le 29 décembre 2026. Une connexion pour l’interface web est aussi prévue ; l’accès depuis le réseau reste facultatif et destiné aux réseaux privés de confiance. Nous n’avons pas lu le code source de la 1.10.3.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          '**La réponse ci-dessous date du 5 octobre 2026 et concerne la version 1.1.8.** Les publications ont repris depuis ; une partie est donc dépassée. Lors d’un second échange en décembre 2026, le développeur a corrigé nos informations sur les modèles : Gemini Nano v4 n’est plus une préversion sur les téléphones qui le prennent en charge nativement, comme le Pixel 10 et les suivants. Le développeur a aussi signalé la version 1.9.1, avec son interface web et l’accès par le réseau local. Nous avons vérifié ces deux points et mis à jour cet avis.',
          'Après la publication de cet avis, Puzzak, le développeur de PAIOS, l\'a lu et a répondu avec des corrections et du contexte. Ce qui suit est présenté comme les propres mots du développeur, condensés et légèrement reformatés en paragraphes pour la lisibilité, et non comme une évaluation éditoriale indépendante de PromptQuorum :',
          '« PAIOS est mon projet personnel. Elle a d\'abord été publiée sur le Play Store sous le nom \'Gemini Nano\', est restée en ligne deux jours, a réuni plus de 5 000 installations natives, puis a été retirée par Google pour usurpation d\'identité, d\'où le changement de nom de paquet.',
          'Seul Gemini Nano est pris en charge, et il n\'y aura aucun autre modèle de sitôt. Il n\'y a pas encore de multimodalité : le modèle peut accepter des images, mais je ne l\'ai pas implémenté.',
          'Le README n\'est pas la source de vérité définitive sur les appareils. Quels téléphones prennent en charge Gemini Nano dépend de Google, et parfois je ne le sais même pas. À cause de cela, l\'application n\'est pas verrouillée sur certains téléphones : je ne peux pas modifier une liste d\'appareils pris en charge aussi souvent que Google le fait. Les Pixel 9 et 10 ne sont que des exemples, et d\'autres téléphones la prennent bien en charge.',
          'L\'application a besoin du Play Store pour fonctionner. Vous pouvez l\'installer depuis GitHub, mais AI Core exige le Play Store, et il y a de nouvelles règles concernant la vérification des développeurs.',
          'Vos remarques sur le dépôt à moitié abandonné sont pour l\'essentiel exactes. Je n\'ai pas assez de temps pour le maintenir, et la feuille de route liste beaucoup de choses que j\'aimerais améliorer ou implémenter.',
          'Une version antérieure de l\'application a été présentée dans un épisode de HowToMen. »',
        ],
        note: '— Puzzak, développeur. Liens associés : [Documentation Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) · [Épisode de HowToMen présentant une version antérieure](https://youtu.be/iY3FBMTA15A?t=831)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages vs. limites',
        columns: [
          'Avantage',
          'Ce que cela signifie en usage réel',
          'Limite / réserve',
        ],
        rows: [
          {
            Avantage: 'Gratuit et open source',
            'Ce que cela signifie en usage réel': 'Sans compte, code consultable.',
            'Limite / réserve': 'Essentiellement un seul développeur, qui évoquait en octobre un temps limité.',
          },
          {
            Avantage: 'Aucun fichier à gérer',
            'Ce que cela signifie en usage réel': 'AI Core fournit Gemini Nano.',
            'Limite / réserve': 'Aucun autre modèle ; les modèles personnels ne sont qu’au programme.',
          },
          {
            Avantage: 'Assistant avec images',
            'Ce que cela signifie en usage réel': 'Questions sur une photo ou l’écran.',
            'Limite / réserve': 'L’accès à l’écran est sensible ; vérifiez les réglages Android.',
          },
          {
            Avantage: 'Outils web facultatifs',
            'Ce que cela signifie en usage réel': 'Pour chercher des faits quand le petit modèle ne suffit pas.',
            'Limite / réserve': 'Activés, ils envoient des requêtes à des services externes.',
          },
          {
            Avantage: 'Publications rapprochées',
            'Ce que cela signifie en usage réel': 'Nombreux correctifs en décembre 2026.',
            'Limite / réserve': 'La fiche Play parle encore d’alpha ; attendez-vous à des changements.',
          },
          {
            Avantage: 'Sert aussi votre PC',
            'Ce que cela signifie en usage réel': 'Les logiciels d’un ordinateur du même réseau peuvent utiliser Gemini Nano du téléphone.',
            'Limite / réserve': 'La 1.9.1 n’avait aucune vérification de mot de passe ; la 1.10.3 ajoute un jeton d’API actif par défaut ; réservez-le aux réseaux de confiance.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'PAIOS vs. alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix et licence',
          'Flexibilité des modèles',
          'Différence clé',
        ],
        rows: [
          {
            Application: 'PAIOS',
            Plateformes: 'Android',
            'Prix et licence': 'Gratuit, Unlicense',
            'Flexibilité des modèles': 'Gemini Nano via AI Core',
            'Différence clé': 'Client Gemini Nano avec mode assistant et serveur local',
          },
          {
            Application: '[Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review)',
            Plateformes: 'Android, iOS, macOS',
            'Prix et licence': 'Gratuit, Apache 2.0',
            'Flexibilité des modèles': 'Gemma et autres modèles listés',
            'Différence clé': 'Appli de Google pour ses modèles Gemma',
          },
          {
            Application: '[Layla](/fr/power-local-llm/layla-review)',
            Plateformes: 'Android, iOS',
            'Prix et licence': 'Freemium, code fermé',
            'Flexibilité des modèles': 'GGUF et autres moteurs',
            'Différence clé': 'Plus de modèles, code fermé',
          },
          {
            Application: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'Android, iOS',
            'Prix et licence': 'Gratuit, MIT',
            'Flexibilité des modèles': 'Téléchargements GGUF',
            'Différence clé': 'Moteur propre, fichiers au choix',
          },
          {
            Application: '[Off Grid AI](/fr/power-local-llm/off-grid-ai-review)',
            Plateformes: 'Android, iOS, macOS, Windows, Linux',
            'Prix et licence': 'Freemium, MIT mobile / AGPL ordinateur',
            'Flexibilité des modèles': 'Modèles locaux et Ollama',
            'Différence clé': 'Couvre aussi l’ordinateur',
          },
        ],
        note: 'Les prix et plateformes des autres applis évoluent ; consultez leur fiche.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Qui devrait utiliser PAIOS',
        items: [
          '**Adaptée :** aux propriétaires d’un téléphone compatible qui veulent un assistant gratuit pour le modèle intégré.',
          '**Adaptée :** aux bidouilleurs qui aiment ajuster les prompts et lire le code.',
          '**Peu adaptée :** à qui veut d’autres modèles ; voyez [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Layla](/fr/power-local-llm/layla-review).',
          '**Peu adaptée :** aux utilisateurs d’iPhone ou d’ordinateur ; [Off Grid AI](/fr/power-local-llm/off-grid-ai-review) couvre plus de plateformes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Que signifie PAIOS ?',
            a: 'Personal AI Operating System. Le nom traduit l’ambition du développeur ; aujourd’hui il s’agit d’une appli, pas d’un système d’exploitation.',
          },
          {
            q: 'Existe-t-il un APK PAIOS hors Google Play ?',
            a: 'Oui, chaque publication GitHub en contient un. Téléchargez-le uniquement depuis la page du projet.',
          },
          {
            q: 'PAIOS fonctionne-t-elle hors ligne ?',
            a: 'Le chat avec un modèle téléchargé s’exécute sur l’appareil. Les outils web et les mises à jour demandent une connexion.',
          },
          {
            q: 'Quels téléphones Gemini Nano sont pris en charge ?',
            a: 'Aucune liste interne ne vous bloque. Si AI Core propose un modèle sur votre téléphone, PAIOS peut l’utiliser.',
          },
          {
            q: 'Pourquoi AI Core est-il signalé comme non pris en charge ?',
            a: 'La FAQ cite la liste d’appareils, un AI Core ancien ou un bootloader déverrouillé.',
          },
          {
            q: 'PAIOS est-elle encore maintenue ?',
            a: 'Oui à ce jour : la dernière version date du 18 décembre 2026.',
          },
          {
            q: 'Puis-je utiliser PAIOS depuis mon PC ?',
            a: 'Oui, depuis la version 1.9.0. Activez l’accès réseau du serveur local, puis reliez une application compatible OpenAI à l’adresse du téléphone sur le port 11435, ou ouvrez l’interface web dans un navigateur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'PAIOS est désormais l’une des façons open source les plus ambitieuses d’utiliser Gemini Nano : chat, images, fenêtre d’assistant, outils et serveur pour votre propre réseau dans une seule appli gratuite.',
          'Ses limites sont les conditions matérielles, la petite taille du modèle et un code jeune qui change vite. Vérifiez l’interrupteur d’analytique à la configuration.',
          'Si votre téléphone convient, essayez-la avec vos propres questions. Si vous voulez choisir vos modèles, prenez une autre appli.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[PAIOS (GitHub)](https://github.com/Puzzaks/PAIOS) — README, FAQ, feuille de route, code source et licence.',
          '[PAIOS releases](https://github.com/Puzzaks/PAIOS/releases) — Notes de la version 1.9.1 et APK.',
          '[Code du serveur de PAIOS 1.9.1](https://github.com/Puzzaks/PAIOS/blob/v1.9.1/lib/services/local_ai_server.dart) — Liaison réseau et points d’accès.',
          '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios) — Fiche, date de mise à jour, note et sécurité des données.',
          '[puzzak.page](https://puzzak.page) — Site du développeur.',
          '[Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) — Appareils pris en charge par la Prompt API.',
          '[HowToMen](https://youtu.be/iY3FBMTA15A?t=831) — Extrait vidéo indiqué par le développeur.',
          'Réponse du développeur reçue le 5 octobre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) — L’appli embarquée de Google.',
          '[Layla](/fr/power-local-llm/layla-review) — Assistant local avec plus de modèles.',
          '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — Client de chat GGUF open source.',
          '[Off Grid AI](/fr/power-local-llm/off-grid-ai-review) — Appli d’IA locale multiplateforme.',
          '[Local LLM Software Directory](/fr/directory) — Outils d’IA locale sur toutes les plateformes.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/paios-review-hero-ja.webp',
    title: 'PAIOSレビュー:Android向けオフラインGemini Nanoチャット',
    seoTitle: 'PAIOSレビュー：AndroidでGemini Nanoをオフライン利用',
    intro: 'PAIOS（Personal AI Operating System）は、GoogleのGemini Nanoを使ってローカルAIと会話できる、無料のオープンソースAndroidアプリです。本記事ではバージョン1.9.1の対応端末、端末内にとどまるデータ、制約を解説します。公開情報に基づくもので、実機テストは行っていません。',
    metaDescription: 'PAIOSレビュー：Gemini Nanoを使う無料のローカルAIアプリ。LAN内サーバーとWeb UIに対応。バージョン1.9.1の対応機種、プライバシー、制約を解説します。',
    twitterDescription: 'PAIOS 1.9.1：画像入力、アシスタントモード、Web UI、LAN内APIに対応。',
    audience: 'Gemini Nanoに対応する比較的新しいスマートフォンを持ち、無料でオープンソースのローカルAIチャットアプリを探しているAndroidユーザー向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PAIOSレビュー',
    targetKeywords: [
      'paios レビュー',
      'paios android アプリ',
      'gemini nano android アプリ',
      'gemini nano オフライン 実行',
      'google ai core チャットアプリ',
      'puzzak paios',
      'オープンソース gemini nano クライアント',
      'オフライン ai チャット android pixel',
    ],
    current_hardware_mentioned: [
      'Pixel 8',
      'Pixel 9',
      'Pixel 10',
      'Galaxy S24',
      'Galaxy S25',
    ],
    leadAnswerBlock: '**PAIOSは、Google AI Coreを通じて端末上で動くGemini Nano向けの、無料のチャット兼アシスタントアプリです。**コードは[Unlicense](https://github.com/Puzzaks/PAIOS)で公開されています。対応端末の持ち主向けで、独自のモデルを持ち込みたい人には向きません。',
    quickAnswerTop: {
      ja: {
        question: 'PAIOSはAndroid端末に入れる価値がありますか？',
        answer: '端末が要件を満たし、クラウドのチャットサービスを使わずにGoogle内蔵モデルを試したいなら、使ってみる価値があります。',
        bullets: [
          '最新版は2026年12月18日公開のバージョン1.9.1です。',
          'カメラとギャラリーの画像入力に対応しました。',
          'アシスタントモードは画面の内容を参照できます。',
          '新機能：LAN内のPCアプリから、スマートフォンのGemini Nanoを利用できます。',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'PAIOSを入手する',
        anchor: 'get-it',
      },
      {
        label: 'PAIOSの概要',
        anchor: 'at-a-glance',
      },
      {
        label: 'PAIOSとは',
        anchor: 'what-is-paios',
      },
      {
        label: '始め方',
        anchor: 'how-to-get-started',
      },
      {
        label: '機能と設定項目',
        anchor: 'features',
      },
      {
        label: '必要な端末要件',
        anchor: 'requirements',
      },
      {
        label: 'プライバシーとネットワーク利用',
        anchor: 'privacy',
      },
      {
        label: '開発者から',
        anchor: 'from-the-maker',
      },
      {
        label: 'トレードオフ:メリットと制約',
        anchor: 'tradeoffs',
      },
      {
        label: 'PAIOS 対 代替アプリ',
        anchor: 'vs-alternatives',
      },
      {
        label: 'PAIOSを使うべき人',
        anchor: 'who-should-use',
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
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '2026年春のバージョン以降、PAIOSはテキストチャットから、画像入力、ツール、LAN内サーバーを備えたAndroidアシスタントへと成長しました。',
          },
          {
            type: 'plain-terms',
            text: '一部の端末にAndroidがすでに用意している小型AIモデルを使うためのアプリです。',
          },
        ],
        items: [
          '価格：無料。パブリックドメインに近い非常に緩やかなライセンスです。',
          '端末：READMEによるとAndroid 14以降、RAM 8GB以上、ロックされたブートローダーが必要です。',
          'プライバシー：会話は端末内で処理され、アナリティクスはオフにできます。',
          'モデル：Pixel 10や11など、ネイティブ対応の端末ではGemini Nano v4が安定版モデルです。',
          '音声：開発者が別に提供する音声コンパニオンアプリで利用します。',
        ],
      },
      getItPAIOS: {
        id: 'get-it',
        title: 'PAIOSを入手する',
        content: [
          '**どちらの入手経路も無料です。**Google Playは自動更新でき、GitHubではAPKを配布しています。AI Coreが依存するため、いずれの場合もPlayストアが必要です。',
          'PAIOSはPromptQuorumの[ローカルLLMソフトウェア一覧](/ja/directory)にも掲載しています。',
        ],
        columns: [
          '入手経路',
          '入手方法',
        ],
        rows: [
          {
            '入手経路': 'Google Play',
            '入手方法': '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios)',
          },
          {
            '入手経路': 'GitHub APK',
            '入手方法': '[PAIOS v1.9.1 APK](https://github.com/Puzzaks/PAIOS/releases)',
          },
          {
            '入手経路': 'ソースコード',
            '入手方法': '[Puzzaks/PAIOS](https://github.com/Puzzaks/PAIOS)',
          },
          {
            '入手経路': '開発者サイト',
            '入手方法': '[puzzak.page](https://puzzak.page)',
          },
        ],
        note: '1.1.2より前の版は旧パッケージ名のためサポート対象外です。早く試したい人向けにナイトリー版も公開されています。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'PAIOSの概要',
        columns: [
          '項目',
          'PAIOS',
        ],
        rows: [
          {
            '項目': '対応OS',
            PAIOS: 'Androidのみ',
          },
          {
            '項目': '最新バージョン',
            PAIOS: '1.9.1（2026年12月18日）',
          },
          {
            '項目': '価格／ライセンス',
            PAIOS: '無料／Unlicense',
          },
          {
            '項目': 'モデル',
            PAIOS: '安定版：Pixel 10と11はv4、Pixel 9はv3。v4プレビューはAICoreベータで利用',
          },
          {
            '項目': '画像入力',
            PAIOS: '対応（カメラ、ギャラリー）',
          },
          {
            '項目': '音声入出力',
            PAIOS: '別の音声コンパニオンアプリで対応',
          },
          {
            '項目': 'LAN内サーバー',
            PAIOS: 'あり：OpenAI互換APIとWeb UI（ポート11435）',
          },
          {
            '項目': '独自モデル',
            PAIOS: '非対応',
          },
          {
            '項目': 'アプリの言語',
            PAIOS: '英語、ウクライナ語、中国語2種、ドイツ語、トルコ語',
          },
          {
            '項目': '米国Play評価',
            PAIOS: '5点中2.0、25件、5,000以上のダウンロード',
          },
        ],
        note: 'バージョン、言語、機能はプロジェクトのREADMEに基づきます。評価は2026年12月14日に米国のGoogle Playで確認した値で、個々のレビュー内容は分析していません。',
      },
      whatIsPAIOS: {
        id: 'what-is-paios',
        title: 'PAIOSとは',
        content: [
          '**PAIOSはフロントエンドです。モデルの実行はGoogle AI Core、会話や設定、アシスタント機能はPAIOSが担います。**開発者Puzzak氏の独立したプロジェクトで、Googleとは無関係と明記されています。',
          '趣味のプロジェクトとして始まり、当初は「Gemini Nano」の名で公開されましたが、なりすましを理由にGoogleが掲載を削除しました。HowToMenの回では[初期の版](https://youtu.be/iY3FBMTA15A?t=831)が紹介されています。',
          'README、FAQ、変更履歴、ロードマップ、ソースコード、リリース、Playの掲載情報を確認しました。実機テストはしていないため、速度や回答品質は評価していません。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '始め方',
        content: [
          '**アカウントは不要です。**セットアップ画面が端末を確認し、必要ならモデルをダウンロードします。',
        ],
        numberedItems: [
          {
            title: '端末を確認する',
            whyItMatters: 'インストール前に[GoogleのML Kit GenAI対応端末一覧](https://developers.google.com/ml-kit/genai#prompt-device)と照らし合わせます。',
          },
          {
            title: 'PAIOSを入れる',
            whyItMatters: 'Google PlayかGitHubのAPKを使います。',
          },
          {
            title: 'モデルを入手する',
            whyItMatters: 'モデルファイルはAI Coreが管理し、PAIOSは進捗を表示します。',
          },
          {
            title: '任意：アシスタントに設定する',
            whyItMatters: 'Androidの既定のデジタルアシスタントにすると、他のアプリの上で呼び出せます。',
          },
        ],
      },
      features: {
        id: 'features',
        title: '機能と設定項目',
        content: [
          '**今ではチャット以外の機能も豊富です。**以下はすべてプロジェクトのREADMEと変更履歴に基づきます。',
        ],
        items: [
          '**会話とプロンプト。**複数チャット、アーカイブ、独自指示、チャットごとの温度とトークン上限、Markdownの入出力。',
          '**画像。**写真を添付して、その内容を質問できます。',
          '**アシスタントモード。**質問に応じて画面の画像とテキストを読み取るフローティング表示です。',
          '**系統の切り替え。**StableとPreviewを選べます。Googleの対応端末一覧ではPixel 10と11がGemini Nano 4に分類されているため、これらではv4が安定版です。Pixel 9はv3です。AICoreベータに登録したその他の対応端末では、v4のプレビュー版を試せます。思考モードにはv4が必要です。',
          '**ツール。**端末情報と文書検索の内蔵ツールに加え、Wikipedia、DuckDuckGo、天気の検索を任意で利用できます（初期状態はオフ）。',
          '**拡張。**対応アプリは端末内でPAIOSにツールを提供できます。',
          '**ローカルAIサーバーとWeb UI。**バージョン1.9.0以降、スマートフォンがポート11435でOpenAI互換APIを提供でき、PCのアプリから他のモデルと同じようにGemini Nanoを使えます。http://<スマートフォンのIP>:11435/ のブラウザー画面にはチャットが反映されます。LANからのアクセスは有効にする必要があります。',
          '**音声。**開発者の音声コンパニオンアプリを入れると、音声入力と読み上げが使えます。',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '必要な端末要件',
        content: [
          '**READMEはAndroid 14以降、RAM 8GB以上、ロックされたブートローダー、Google AI Coreを要件としています。**',
          '例としてPixel 8・9・10、Galaxy S24・Z6・S25、MediaTek Dimensity 9300+搭載機を挙げています。あくまで目安で、どの端末にどのモデルを配るかはGoogleが決めるため、Googleの一覧が基準です。',
          '回答は短めです。モデルの出力上限は256トークン、生成時間の枠は25秒です。PAIOSは途切れた回答を一定の範囲で自動的に続けます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**プロジェクトによると、入力、会話、添付は端末上で処理されます。**FAQでは、クラウドのAIサーバーには送らないとしています。',
          'ただし通信が発生する機能があります。翻訳や文書の更新、有効にした場合のWebツール、クラッシュ報告を含むアナリティクスです。確認した1.9.1のソースコードでは、アナリティクスは初期状態でオンです。セットアップ画面のスイッチでオフにできます。リリースノートによると、バージョン1.10.3（2026年12月24日）ではアナリティクスは明示的にオプトインするまでオフです。',
          '確認した時点では、Google Playの申告は「データの収集・共有なし」でした。2026年12月29日、開発者から、掲載内容はその後修正され、テレメトリとクラッシュ報告が反映されたとの連絡がありましたが、再確認はしていません。通信内容は調査していないため、スイッチを確認し、必要ならご自身で通信を確かめてください。',
          'アシスタントモードでは、Androidが画面の画像とテキストをPAIOSに渡すことがあります。どちらもAndroidのデジタルアシスタント設定で無効にできます。',
          '**ローカルサーバーは初期状態ではネットワークに公開されません。**確認した1.9.1のソースコードでは、ネットワークアクセスを有効にするまで端末内でのみ待ち受けます。パスワードやAPIキーの確認処理は見つかりませんでした。有効にした場合は、同じネットワーク上の誰でも利用でき、Web UIに表示されるチャットを読めると考えてください。信頼できるネットワークでのみ有効にしてください。リリースノートによると、バージョン1.10.3（2026年12月24日）では、ローカルのOpenAI互換APIでAPIトークンが初期設定で必須になりました。開発者も2026年12月29日にこれを確認しています。Web UIにもログインを追加する予定で、ネットワークからのアクセスは引き続き任意で、信頼できるプライベートネットワーク向けとされています。1.10.3のソースコードは確認していません。',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者から',
        content: [
          '**以下の回答は2026年10月5日のもので、バージョン1.1.8を対象としています。**その後リリースが再開したため、一部は古くなっています。 2026年12月の2回目の連絡で、開発者は本記事のモデル情報を訂正しました。Pixel 10以降などのネイティブ対応端末では、Gemini Nano v4はもうプレビュー版ではありません。あわせて、Web UIとLAN内アクセスを備えたバージョン1.9.1も知らせてくれました。当サイトは両点を確認し、本レビューを更新しました。',
          'Puzzak氏は、PAIOSの開発者として本レビューが公開された後にこれを読み、訂正と背景情報を寄せてくれました。以下は、読みやすさのために段落として凝縮・再構成した開発者自身の言葉として提示するものであり、PromptQuorumによる独立した編集上の評価ではありません:',
          '「PAIOSは私の趣味のプロジェクトです。最初は「Gemini Nano」という名前でPlayストアに公開され、2日間存続して5,000件を超えるネイティブインストールを集めましたが、なりすましを理由にGoogleに削除されました。それがパッケージ名を変更した理由です。',
          '対応しているのはGemini Nanoだけで、当面ほかのモデルが加わる予定はありません。マルチモーダルにもまだ対応していません。モデルは画像を受け付けられますが、私はそれを実装していません。',
          'READMEは、対応端末に関する最終的な情報源ではありません。どのスマートフォンがGemini Nanoに対応するかはGoogle次第で、私自身も分からないことがあります。そのため、アプリは特定の機種に固定していません。対応機種の一覧を、Googleと同じ頻度で私が更新することはできないからです。Pixel 9と10は単なる例であり、対応している機種はほかにもあります。',
          'このアプリが動作するにはPlayストアが必要です。GitHubからインストールすることもできますが、AI CoreがPlayストアを必要とし、開発者認証に関する新しい規則もあります。',
          'リポジトリがほぼ放置されているというご指摘は、おおむねそのとおりです。メンテナンスに十分な時間がなく、ロードマップには、私が改善または実装したい項目がたくさん並んでいます。',
          'アプリの以前のバージョンは、HowToMenのエピソードで紹介されました。」',
        ],
        note: '——Puzzak氏、開発者。関連リンク:[Google ML Kit GenAIドキュメント](https://developers.google.com/ml-kit/genai#prompt-device) · [以前のバージョンを紹介したHowToMenのエピソード](https://youtu.be/iY3FBMTA15A?t=831)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:メリットと制約',
        columns: [
          'メリット',
          '実際の利用での意味',
          '制約・注意点',
        ],
        rows: [
          {
            'メリット': '無料でオープンソース',
            '実際の利用での意味': 'アカウント不要で、コードを読めます。',
            '制約・注意点': '開発は実質1人で、10月には時間の制約が挙げられていました。',
          },
          {
            'メリット': 'モデル管理が不要',
            '実際の利用での意味': 'AI CoreがGemini Nanoを提供します。',
            '制約・注意点': '他のモデルは使えず、独自モデルはロードマップ段階です。',
          },
          {
            'メリット': '画像対応アシスタント',
            '実際の利用での意味': '写真や画面について質問できます。',
            '制約・注意点': '画面へのアクセスは慎重に扱い、Androidの設定を確認してください。',
          },
          {
            'メリット': '任意のWebツール',
            '実際の利用での意味': '小型モデルで足りないときに調べられます。',
            '制約・注意点': '有効にすると外部サービスへ通信します。',
          },
          {
            'メリット': '速いリリース頻度',
            '実際の利用での意味': '2026年12月に多くの修正が入りました。',
            '制約・注意点': 'Playの説明文は今もアルファ版としており、変更が続く可能性があります。',
          },
          {
            'メリット': 'PCからも使える',
            '実際の利用での意味': '同じネットワークのデスクトップアプリが、スマートフォンのGemini Nanoを利用できます。',
            '制約・注意点': 'バージョン1.9.1にはパスワード確認がなく、1.10.3で初期設定のAPIトークンが追加されました。信頼できるネットワークでのみ使ってください。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'PAIOS 対 代替アプリ',
        columns: [
          'アプリ',
          'プラットフォーム',
          '価格とライセンス',
          'モデルの柔軟性',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'PAIOS',
            'プラットフォーム': 'Android',
            '価格とライセンス': '無料, Unlicense',
            'モデルの柔軟性': 'AI Core経由のGemini Nano',
            '主な違い': 'アシスタントモードとローカルサーバーを備えたGemini Nanoクライアント',
          },
          {
            'アプリ': '[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)',
            'プラットフォーム': 'Android, iOS, macOS',
            '価格とライセンス': '無料, Apache 2.0',
            'モデルの柔軟性': 'Gemmaなど掲載モデル',
            '主な違い': 'Google純正のGemma向けアプリ',
          },
          {
            'アプリ': '[Layla](/ja/power-local-llm/layla-review)',
            'プラットフォーム': 'Android, iOS',
            '価格とライセンス': 'フリーミアム、非公開ソース',
            'モデルの柔軟性': 'GGUFほか',
            '主な違い': 'モデル選択が広い非公開ソース',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'Android, iOS',
            '価格とライセンス': '無料, MIT',
            'モデルの柔軟性': 'GGUFをダウンロード',
            '主な違い': '独自エンジンでモデルを選べる',
          },
          {
            'アプリ': '[Off Grid AI](/ja/power-local-llm/off-grid-ai-review)',
            'プラットフォーム': 'Android, iOS, macOS, Windows, Linux',
            '価格とライセンス': 'フリーミアム、モバイルはMIT／デスクトップはAGPL',
            'モデルの柔軟性': 'ローカルモデルとOllama',
            '主な違い': 'パソコンにも対応',
          },
        ],
        note: '他アプリの価格や対応OSは変わるため、各掲載ページをご確認ください。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'PAIOSを使うべき人',
        items: [
          '**向いている人：**対応端末を持ち、内蔵モデル向けの無料アシスタントがほしい人。',
          '**向いている人：**プロンプト調整やコードを読むことが好きな人。',
          '**向かない人：**他のモデルを使いたい人は[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)や[Layla](/ja/power-local-llm/layla-review)をご覧ください。',
          '**向かない人：**iPhoneやパソコンの利用者。[Off Grid AI](/ja/power-local-llm/off-grid-ai-review)はより多くのOSに対応します。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'PAIOSは何の略ですか？',
            a: 'Personal AI Operating Systemの略です。名前は開発者の目標を表すもので、現状はOSではなくアプリです。',
          },
          {
            q: 'Gemini Nano対応機種はアプリで制限されますか？',
            a: 'アプリ独自の機種リストはありません。AI Coreが端末にモデルを提供していれば利用できます。',
          },
          {
            q: 'オープンソースですか？',
            a: 'はい。GitHubでコードが公開され、ライセンスはUnlicenseです。',
          },
          {
            q: 'Google Play以外のAPKはありますか？',
            a: 'GitHubの各リリースに含まれます。プロジェクト公式のページからのみ入手してください。',
          },
          {
            q: 'オフラインで使えますか？',
            a: 'ダウンロード済みモデルとの会話は端末内で動きます。Webツールや更新には接続が必要です。',
          },
          {
            q: '今も開発されていますか？',
            a: '現時点では継続中で、最新版は2026年12月18日公開です。',
          },
          {
            q: 'PCからPAIOSを使えますか？',
            a: 'はい、バージョン1.9.0以降で使えます。ローカルサーバーのネットワークアクセスを有効にし、OpenAI互換アプリをスマートフォンのアドレスのポート11435に接続するか、ブラウザーでWeb UIを開きます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          'PAIOSは今や、Gemini Nanoを使うオープンソースの手段の中でも意欲的なアプリです。チャット、画像、アシスタント画面、ツール、自分のネットワーク向けサーバーが、無料の1本にまとまっています。',
          '制約は端末要件、小型モデル、変化の速い若いコードです。初期設定でアナリティクスのスイッチを確認してください。',
          '端末が対応していれば、ご自身の質問で試してください。モデルを選びたい場合は別のアプリが適しています。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[PAIOS (GitHub)](https://github.com/Puzzaks/PAIOS) — README、FAQ、ロードマップ、ソースコード、ライセンス。',
          '[PAIOS releases](https://github.com/Puzzaks/PAIOS/releases) — 1.9.1のリリースノートとAPK。',
          '[PAIOS 1.9.1のサーバーソース](https://github.com/Puzzaks/PAIOS/blob/v1.9.1/lib/services/local_ai_server.dart) — ネットワーク設定とエンドポイント。',
          '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios) — 掲載情報、更新日、評価、データセーフティ。',
          '[puzzak.page](https://puzzak.page) — 開発者のサイト。',
          '[Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) — Prompt APIの対応端末。',
          '[HowToMen](https://youtu.be/iY3FBMTA15A?t=831) — 開発者が紹介した動画の該当部分。',
          '2026年10月5日に受け取った開発者の回答。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review) — Google純正のオンデバイスアプリ。',
          '[Layla](/ja/power-local-llm/layla-review) — モデル選択が広いローカルアシスタント。',
          '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review) — オープンソースのGGUFチャットアプリ。',
          '[Off Grid AI](/ja/power-local-llm/off-grid-ai-review) — 複数OS対応のローカルAIアプリ。',
          '[Local LLM Software Directory](/ja/directory) — 各OSのローカルAIツール一覧。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/paios-review-hero-zh.webp',
    title: 'PAIOS评测：适用于Android的离线Gemini Nano聊天应用',
    seoTitle: 'PAIOS评测：安卓手机上离线使用Gemini Nano',
    intro: 'PAIOS（Personal AI Operating System）是一款免费开源的安卓应用，借助 Google 的 Gemini Nano 进行本地AI对话。本文介绍 1.9.1 版本所需手机、哪些数据留在设备上以及局限。内容基于公开资料，未做真机测试。',
    metaDescription: 'PAIOS评测：基于Gemini Nano的免费安卓本地AI应用，现支持局域网服务器和网页界面。介绍1.9.1版本的支持机型、隐私与局限。',
    twitterDescription: 'PAIOS 1.9.1：支持图片输入、助手模式、网页界面和局域网API。',
    audience: '手机较新且支持 Gemini Nano、想要免费开源本地AI聊天应用的安卓用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PAIOS review',
    targetKeywords: [
      'paios review',
      'paios android app',
      'gemini nano android app',
      'run gemini nano offline',
      'google ai core chat app',
      'puzzak paios',
      'open source gemini nano client',
      'offline ai chat android pixel',
    ],
    current_hardware_mentioned: [
      'Pixel 8',
      'Pixel 9',
      'Pixel 10',
      'Galaxy S24',
      'Galaxy S25',
    ],
    leadAnswerBlock: '**PAIOS 是一款免费的安卓聊天与助手应用，使用通过 Google AI Core 在手机上运行的 Gemini Nano。**代码以 [Unlicense](https://github.com/Puzzaks/PAIOS) 公开。适合拥有受支持手机的用户，不适合想自带模型的人。',
    quickAnswerTop: {
      zh: {
        question: '安卓手机值得安装 PAIOS 吗？',
        answer: '如果手机满足要求，又想在不使用云端聊天服务的情况下体验 Google 内置模型，值得一试。',
        bullets: [
          '最新版本：1.9.1，发布于2026年12月18日。',
          '现已支持相机和相册图片。',
          '助手模式可以利用屏幕上的内容。',
          '新增：局域网内的电脑应用可以使用手机上的Gemini Nano。',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: '快速答案',
        anchor: 'quick-answer',
      },
      {
        label: '获取PAIOS',
        anchor: 'get-it',
      },
      {
        label: 'PAIOS概览',
        anchor: 'at-a-glance',
      },
      {
        label: 'PAIOS是什么',
        anchor: 'what-is-paios',
      },
      {
        label: '如何开始使用',
        anchor: 'how-to-get-started',
      },
      {
        label: '功能与控制选项',
        anchor: 'features',
      },
      {
        label: '设备要求',
        anchor: 'requirements',
      },
      {
        label: '隐私与网络使用',
        anchor: 'privacy',
      },
      {
        label: '来自开发者',
        anchor: 'from-the-maker',
      },
      {
        label: '权衡：优点与局限',
        anchor: 'tradeoffs',
      },
      {
        label: 'PAIOS与替代方案对比',
        anchor: 'vs-alternatives',
      },
      {
        label: '谁适合使用PAIOS',
        anchor: 'who-should-use',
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
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '自2026年春季版本以来，PAIOS已从纯文字聊天发展为支持图片输入、工具和局域网服务器的安卓助手。',
          },
          {
            type: 'plain-terms',
            text: '它是使用部分安卓手机自带小型AI模型的入口。',
          },
        ],
        items: [
          '价格：免费，许可证接近公有领域，限制极少。',
          '手机：README 要求 Android 14 及以上、8 GB 以上内存、引导加载程序已锁定。',
          '隐私：对话在手机上处理，分析功能可以关闭。',
          '模型：在原生支持的手机（如Pixel 10和11）上，Gemini Nano v4是稳定版模型。',
          '语音：通过开发者另行提供的语音配套应用。',
        ],
      },
      getItPAIOS: {
        id: 'get-it',
        title: '获取PAIOS',
        content: [
          '**两种下载渠道都免费。**Google Play 可自动更新，GitHub 提供 APK 文件。由于 AI Core 依赖 Play 商店，两种方式都需要手机装有它。',
          'PAIOS 也收录于 PromptQuorum 的[本地 LLM 软件目录](/zh/directory)。',
        ],
        columns: [
          '渠道',
          '获取方式',
        ],
        rows: [
          {
            '渠道': 'Google Play',
            '获取方式': '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios)',
          },
          {
            '渠道': 'GitHub APK',
            '获取方式': '[PAIOS v1.9.1 APK](https://github.com/Puzzaks/PAIOS/releases)',
          },
          {
            '渠道': '源代码',
            '获取方式': '[Puzzaks/PAIOS](https://github.com/Puzzaks/PAIOS)',
          },
          {
            '渠道': '开发者网站',
            '获取方式': '[puzzak.page](https://puzzak.page)',
          },
        ],
        note: '1.1.2 之前的版本使用旧包名，已不再支持。项目还发布供抢先试用的每日构建版。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'PAIOS概览',
        columns: [
          '属性',
          'PAIOS',
        ],
        rows: [
          {
            '属性': '平台',
            PAIOS: '仅 Android',
          },
          {
            '属性': '当前版本',
            PAIOS: '1.9.1（2026 年 12 月 18 日）',
          },
          {
            '属性': '价格／许可证',
            PAIOS: '免费／Unlicense',
          },
          {
            '属性': '模型',
            PAIOS: '稳定版：Pixel 10和11为v4，Pixel 9为v3；v4预览版需通过AICore测试版',
          },
          {
            '属性': '图片输入',
            PAIOS: '支持：相机和相册',
          },
          {
            '属性': '语音输入／输出',
            PAIOS: '通过单独的语音配套应用',
          },
          {
            '属性': '局域网服务器',
            PAIOS: '有：兼容OpenAI的API和网页界面（端口11435）',
          },
          {
            '属性': '自带模型文件',
            PAIOS: '不支持',
          },
          {
            '属性': '应用语言',
            PAIOS: '英语、乌克兰语、中文（两种）、德语、土耳其语',
          },
          {
            '属性': '美国区 Play 评分',
            PAIOS: '2.0 分（满分 5），25 条评价，下载 5000 次以上',
          },
        ],
        note: '版本、语言和功能依据项目 README；评分取自 2026 年 12 月 14 日的美国区 Google Play 页面。我们没有逐条分析评价。',
      },
      whatIsPAIOS: {
        id: 'what-is-paios',
        title: 'PAIOS是什么',
        content: [
          '**PAIOS 是一个前端：模型由 Google AI Core 运行，PAIOS 提供对话、设置和助手功能。**它是开发者 Puzzak 的独立项目，声明与 Google 无关联。',
          '项目起初是业余作品，最早以“Gemini Nano”名义发布，后因冒名问题被 Google 下架。HowToMen 节目曾展示过[早期版本](https://youtu.be/iY3FBMTA15A?t=831)。',
          '我们查阅了 README、常见问题、更新日志、路线图、源代码、发布页和 Play 页面。未在设备上测试，因此不评价速度和回答质量。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '如何开始使用',
        content: [
          '**无需账号。**设置向导会检查设备，并按需下载模型。',
        ],
        numberedItems: [
          {
            title: '检查手机',
            whyItMatters: '安装前对照 [Google 的 ML Kit GenAI 支持机型列表](https://developers.google.com/ml-kit/genai#prompt-device)。',
          },
          {
            title: '安装 PAIOS',
            whyItMatters: '通过 Google Play 或 GitHub 的 APK。',
          },
          {
            title: '下载模型',
            whyItMatters: '模型文件由 AI Core 管理，PAIOS 显示下载进度。',
          },
          {
            title: '可选：设为默认助手',
            whyItMatters: '设为安卓默认数字助理后，可在其他应用上方唤起。',
          },
        ],
      },
      features: {
        id: 'features',
        title: '功能与控制选项',
        content: [
          '**如今这款应用的功能远不止聊天。**以下内容均来自项目的README和更新日志。',
        ],
        items: [
          '**对话与提示词。**多对话、归档、自定义指令、按对话设置温度和词元上限、Markdown 导入导出。',
          '**图片。**附上照片并就其内容提问。',
          '**助手模式。**悬浮面板，在你问到时读取屏幕截图和文字。',
          '**模型通道切换。**提供Stable和Preview两个通道。Google的设备列表将Pixel 10和11归入Gemini Nano 4，因此这些机型上v4就是稳定版；Pixel 9列在v3下。其他加入AICore测试版的受支持设备可以试用v4预览版。思考模式需要v4。',
          '**工具。**内置设备与文档工具，另有默认关闭的 Wikipedia、DuckDuckGo 和天气查询。',
          '**扩展。**兼容应用可在设备上向 PAIOS 提供工具。',
          '**本地AI服务器和网页界面。**从1.9.0版本起，手机可在端口11435提供兼容OpenAI的API，电脑上的应用可以像使用其他模型一样使用Gemini Nano。浏览器访问 http://<手机IP>:11435/ 即可看到同步的聊天。局域网访问需要手动开启。',
          '**语音。**安装开发者单独提供的语音配套应用后，可使用语音输入和朗读。',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '设备要求',
        content: [
          '**README 要求 Android 14 及以上、至少 8 GB 内存、引导加载程序已锁定并装有 Google AI Core。**',
          '文中以 Pixel 8、9、10，Galaxy S24、Z6、S25 以及天玑 9300+ 设备为例。仅供参考：哪款手机获得哪个模型由 Google 决定，应以 Google 的列表为准。',
          '回答偏短：模型输出上限为 256 个词元，生成窗口为 25 秒。PAIOS 会在一定范围内自动续写被截断的回答。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**项目称提示词、对话和附件都在手机上处理。**其常见问题说明这些内容不会发送到云端AI服务器。',
          '但部分功能仍会联网：翻译和文档更新、启用后的联网工具，以及含崩溃报告的分析功能。在我们阅读的 1.9.1 源代码中，分析功能初始为开启状态。设置界面有开关可以关闭。 据发布说明，1.10.3 版（2026 年 12 月 24 日）在你主动同意之前默认关闭分析功能。',
          '我们查看时，Google Play 上的声明为不收集、不分享数据。2026 年 12 月 29 日，开发者告知该声明此后已更正，现已体现遥测和崩溃报告；我们尚未重新核对。我们没有检查网络流量，请确认开关状态，如有需要自行核查流量。',
          '在助手模式下，安卓可能把屏幕截图和文字交给 PAIOS。两者都可在安卓的数字助理设置中关闭。',
          '**本地服务器默认不向网络开放。**在我们阅读的1.9.1版本源代码中，开启网络访问之前它只在手机本机监听，而且我们没有发现密码或API密钥校验。开启后，应假定同一网络中的任何人都能使用它，并能读取网页界面中显示的聊天。请只在可信网络中开启。 据发布说明，1.10.3 版（2026 年 12 月 24 日）为本地的 OpenAI 兼容 API 增加了默认必需的 API 令牌，开发者已于 2026 年 12 月 29 日确认。网页界面也计划加入登录；网络访问仍需手动开启，仅面向可信的私有网络。我们没有阅读 1.10.3 的源代码。',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          '**以下回复写于2026年10月5日，针对1.1.8版本。**此后项目恢复发布，因此部分内容已过时。 在2026年12月的第二轮沟通中，开发者更正了我们的模型信息：在原生支持的手机（如Pixel 10及之后机型）上，Gemini Nano v4不再是预览版。开发者还提到了带网页界面和局域网访问的1.9.1版本。我们核实了这两点并更新了本评测。',
          '在本评测发布后，PAIOS的开发者Puzzak阅读了评测，并回复了更正与背景说明。以下内容以开发者本人的话呈现，经过精简并为便于阅读重新整理为段落，并非PromptQuorum独立的编辑评估:',
          '"PAIOS是我的业余项目。它最初以“Gemini Nano”的名称在Play商店上架，存活了两天，获得了5,000多次原生安装，随后被Google以冒名为由下架，因此才更改了包名。',
          '只支持Gemini Nano，短期内也不会有其他模型。目前还没有多模态功能：模型可以接受图像，但我还没有实现。',
          'README并不是设备支持情况的最终依据。哪些手机支持Gemini Nano由Google决定，有时我自己也不清楚。正因如此，应用没有锁定特定手机：我无法像Google那样频繁地更改支持名单。Pixel 9和10只是示例，实际支持的手机更多。',
          '应用需要Play商店才能运行。您可以从GitHub安装，但AI Core需要Play商店，而且还有关于开发者验证的新规定。',
          '您关于该仓库近乎废弃的说法大体属实。我没有足够的时间来维护它，路线图中列出了很多我很想改进或实现的内容。',
          '该应用的早期版本曾在一期HowToMen节目中亮相。"',
        ],
        note: '——Puzzak,开发者。相关链接：[Google ML Kit GenAI文档](https://developers.google.com/ml-kit/genai#prompt-device) · [介绍早期版本的HowToMen节目](https://youtu.be/iY3FBMTA15A?t=831)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '权衡：优点与局限',
        columns: [
          '优点',
          '实际使用中的意义',
          '局限/注意事项',
        ],
        rows: [
          {
            '优点': '免费开源',
            '实际使用中的意义': '无需账号，代码可查阅。',
            '局限/注意事项': '主要由一人开发，开发者在 10 月提到时间有限。',
          },
          {
            '优点': '无需管理模型文件',
            '实际使用中的意义': 'AI Core 提供 Gemini Nano。',
            '局限/注意事项': '不支持其他模型，自定义模型仅在路线图上。',
          },
          {
            '优点': '支持图片的助手',
            '实际使用中的意义': '可就照片或当前屏幕提问。',
            '局限/注意事项': '屏幕访问较敏感，请检查安卓开关。',
          },
          {
            '优点': '可选联网工具',
            '实际使用中的意义': '小模型不够用时可查资料。',
            '局限/注意事项': '开启后会向外部服务发送请求。',
          },
          {
            '优点': '更新频繁',
            '实际使用中的意义': '2026 年 12 月有大量修复。',
            '局限/注意事项': 'Play 简介仍称其为 Alpha，可能继续变化。',
          },
          {
            '优点': '电脑也能用',
            '实际使用中的意义': '同一网络中的桌面应用可以使用手机上的Gemini Nano。',
            '局限/注意事项': '1.9.1 版没有密码校验；1.10.3 版默认加入了 API 令牌；请仅在可信网络中使用。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'PAIOS与替代方案对比',
        columns: [
          '应用',
          '平台',
          '价格与许可证',
          '模型灵活性',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'PAIOS',
            '平台': 'Android',
            '价格与许可证': '免费, Unlicense',
            '模型灵活性': '经 AI Core 的 Gemini Nano',
            '主要区别': '带助手模式和本地服务器的Gemini Nano客户端',
          },
          {
            '应用': '[Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)',
            '平台': 'Android, iOS, macOS',
            '价格与许可证': '免费, Apache 2.0',
            '模型灵活性': 'Gemma 等列出的模型',
            '主要区别': 'Google 自家的 Gemma 应用',
          },
          {
            '应用': '[Layla](/zh/power-local-llm/layla-review)',
            '平台': 'Android, iOS',
            '价格与许可证': '免费增值，闭源',
            '模型灵活性': 'GGUF 及其他后端',
            '主要区别': '模型选择更多但闭源',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'Android, iOS',
            '价格与许可证': '免费, MIT',
            '模型灵活性': '自行下载 GGUF',
            '主要区别': '自带引擎，可选模型文件',
          },
          {
            '应用': '[Off Grid AI](/zh/power-local-llm/off-grid-ai-review)',
            '平台': 'Android, iOS, macOS, Windows, Linux',
            '价格与许可证': '免费增值，移动端 MIT／桌面端 AGPL',
            '模型灵活性': '本地模型与 Ollama',
            '主要区别': '同时覆盖桌面端',
          },
        ],
        note: '其他应用的价格与平台会变化，请以各自页面为准。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁适合使用PAIOS',
        items: [
          '**适合：**拥有受支持手机、想要免费使用内置模型助手的人。',
          '**适合：**喜欢调提示词、读代码的人。',
          '**不适合：**想用其他模型的人，可看 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 或 [Layla](/zh/power-local-llm/layla-review)。',
          '**不适合：**iPhone 或电脑用户，[Off Grid AI](/zh/power-local-llm/off-grid-ai-review) 覆盖更多平台。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'PAIOS 是什么的缩写？',
            a: 'Personal AI Operating System。名称体现开发者的目标，目前它是应用而非操作系统。',
          },
          {
            q: '可以在 Google Play 之外下载 APK 吗？',
            a: '可以，每个 GitHub 版本都附带。请只从项目自己的发布页下载。',
          },
          {
            q: 'PAIOS 能离线使用吗？',
            a: '与已下载模型的对话在设备上运行，联网工具和更新需要网络。',
          },
          {
            q: '支持哪些 Gemini Nano 手机？',
            a: '应用没有用内部名单限制。只要 AI Core 在你的手机上提供模型，就可以尝试使用。',
          },
          {
            q: '为什么提示 AI Core 不受支持？',
            a: '常见问题指出常见原因是机型不在列表、AI Core 过旧或引导加载程序已解锁。',
          },
          {
            q: 'PAIOS 还在维护吗？',
            a: '目前仍在维护：最新版本发布于 2026 年 12 月 18 日。',
          },
          {
            q: '可以在电脑上使用PAIOS吗？',
            a: '可以，从1.9.0版本起支持。开启本地服务器的网络访问，然后让兼容OpenAI的应用连接手机地址的11435端口，或在浏览器中打开网页界面。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          'PAIOS如今是使用Gemini Nano的开源方案中较有雄心的一个：聊天、图片、助手浮窗、工具，以及供自家网络使用的服务器，全部集成在一款免费应用中。',
          '局限在于机型要求、模型较小以及代码尚新、变化快。设置时请检查分析开关。',
          '手机符合要求的话，用自己的问题试试；想自选模型，请换其他应用。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[PAIOS (GitHub)](https://github.com/Puzzaks/PAIOS) — README、常见问题、路线图、源代码和许可证。',
          '[PAIOS releases](https://github.com/Puzzaks/PAIOS/releases) — 1.9.1 版本说明与 APK。',
          '[PAIOS 1.9.1服务器源代码](https://github.com/Puzzaks/PAIOS/blob/v1.9.1/lib/services/local_ai_server.dart) — 网络绑定与接口。',
          '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios) — 页面、更新日期、评分和数据安全声明。',
          '[puzzak.page](https://puzzak.page) — 开发者网站。',
          '[Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) — Prompt API 支持的设备。',
          '[HowToMen](https://youtu.be/iY3FBMTA15A?t=831) — 开发者提供的视频片段。',
          '2026 年 10 月 5 日收到的开发者回复。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review) — Google 自家的端侧应用。',
          '[Layla](/zh/power-local-llm/layla-review) — 模型选择更多的本地助手。',
          '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) — 开源 GGUF 聊天客户端。',
          '[Off Grid AI](/zh/power-local-llm/off-grid-ai-review) — 跨平台本地AI应用。',
          '[Local LLM Software Directory](/zh/directory) — 各平台本地AI工具目录。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/paios-review-hero-es.webp',
    title: 'Reseña de PAIOS: chat offline con Gemini Nano para Android',
    seoTitle: 'PAIOS a examen: Gemini Nano sin conexión en Android',
    intro: 'PAIOS (Personal AI Operating System) es una app Android gratuita y de código abierto para chatear con IA local mediante Gemini Nano de Google. Este análisis cubre la versión 1.9.1, los móviles necesarios, qué se queda en el dispositivo y sus límites. Se basa en fuentes públicas, no en pruebas propias con el aparato.',
    metaDescription: 'Reseña de PAIOS: app Android gratuita de IA local con Gemini Nano, ahora con servidor en la red local e interfaz web. Versión 1.9.1 y límites.',
    twitterDescription: 'PAIOS 1.9.1: Gemini Nano en Android con imágenes, modo asistente, interfaz web y API en la red local.',
    audience: 'Usuarios de Android con un móvil reciente compatible con Gemini Nano que buscan una app de chat de IA local gratuita y de código abierto.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PAIOS review',
    targetKeywords: [
      'paios review',
      'paios android app',
      'gemini nano android app',
      'run gemini nano offline',
      'google ai core chat app',
      'puzzak paios',
      'open source gemini nano client',
      'offline ai chat android pixel',
    ],
    current_hardware_mentioned: [
      'Pixel 8',
      'Pixel 9',
      'Pixel 10',
      'Galaxy S24',
      'Galaxy S25',
    ],
    leadAnswerBlock: '**PAIOS es una app Android gratuita de chat y asistente para Gemini Nano de Google, que se ejecuta en el propio móvil mediante Google AI Core.** El código es público bajo [Unlicense](https://github.com/Puzzaks/PAIOS). Encaja si tienes un móvil compatible, no si quieres usar tus propios modelos.',
    quickAnswerTop: {
      es: {
        question: '¿Merece la pena instalar PAIOS en un móvil Android?',
        answer: 'Vale la pena probarla si tu móvil cumple los requisitos y quieres ver qué hace el modelo integrado de Google sin un servicio de chat en la nube.',
        bullets: [
          'Última versión: 1.9.1, publicada el 18 de diciembre de 2026.',
          'Ya admite imágenes: cámara y galería.',
          'El modo asistente puede usar lo que hay en pantalla.',
          'Novedad: los programas de PC de tu red local pueden usar Gemini Nano del teléfono.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Cómo conseguir PAIOS',
        anchor: 'get-it',
      },
      {
        label: 'PAIOS de un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es PAIOS',
        anchor: 'what-is-paios',
      },
      {
        label: 'Cómo empezar',
        anchor: 'how-to-get-started',
      },
      {
        label: 'Funciones y controles',
        anchor: 'features',
      },
      {
        label: 'Requisitos del dispositivo',
        anchor: 'requirements',
      },
      {
        label: 'Privacidad y uso de red',
        anchor: 'privacy',
      },
      {
        label: 'La voz del creador',
        anchor: 'from-the-maker',
      },
      {
        label: 'Compensaciones: ventajas frente a limitaciones',
        anchor: 'tradeoffs',
      },
      {
        label: 'PAIOS frente a alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Quién debería usar PAIOS',
        anchor: 'who-should-use',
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
            text: 'Desde la versión de primavera de 2026, PAIOS ha pasado de ser un chat de texto a un asistente Android con imágenes, herramientas y servidor en la red local.',
          },
          {
            type: 'plain-terms',
            text: 'Es una ventana al pequeño modelo de IA que Android ya ofrece en algunos móviles.',
          },
        ],
        items: [
          'Precio: gratis, con una licencia muy permisiva de tipo dominio público.',
          'Móvil: Android 14 o posterior, 8 GB de RAM o más y bootloader bloqueado, según el README.',
          'Privacidad: los chats se procesan en el móvil; la analítica se puede desactivar.',
          'Modelos: Gemini Nano v4 es el modelo estable en los teléfonos que lo admiten de forma nativa, como Pixel 10 y 11.',
          'Voz: mediante la app de voz complementaria del desarrollador, que va aparte.',
        ],
      },
      getItPAIOS: {
        id: 'get-it',
        title: 'Cómo conseguir PAIOS',
        content: [
          '**Las dos vías de descarga son gratuitas.** Google Play actualiza la app; GitHub ofrece un archivo APK. En ambos casos el móvil necesita Play Store, porque AI Core depende de ella.',
          'PAIOS también figura en el [directorio de software LLM local](/es/directory) de PromptQuorum.',
        ],
        columns: [
          'Canal',
          'Cómo conseguirla',
        ],
        rows: [
          {
            Canal: 'Google Play',
            'Cómo conseguirla': '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios)',
          },
          {
            Canal: 'GitHub APK',
            'Cómo conseguirla': '[PAIOS v1.9.1 APK](https://github.com/Puzzaks/PAIOS/releases)',
          },
          {
            Canal: 'Código fuente',
            'Cómo conseguirla': '[Puzzaks/PAIOS](https://github.com/Puzzaks/PAIOS)',
          },
          {
            Canal: 'Web del desarrollador',
            'Cómo conseguirla': '[puzzak.page](https://puzzak.page)',
          },
        ],
        note: 'Las versiones anteriores a la 1.1.2 usan un nombre de paquete antiguo y ya no tienen soporte. También se publican compilaciones nocturnas de prueba.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'PAIOS de un vistazo',
        columns: [
          'Atributo',
          'PAIOS',
        ],
        rows: [
          {
            Atributo: 'Plataforma',
            PAIOS: 'Solo Android',
          },
          {
            Atributo: 'Versión actual',
            PAIOS: '1.9.1 (18 de diciembre de 2026)',
          },
          {
            Atributo: 'Precio / licencia',
            PAIOS: 'Gratis / Unlicense',
          },
          {
            Atributo: 'Modelo',
            PAIOS: 'Estable: v4 en Pixel 10 y 11, v3 en Pixel 9; vista previa de v4 con la beta de AICore',
          },
          {
            Atributo: 'Entrada de imagen',
            PAIOS: 'Sí: cámara y galería',
          },
          {
            Atributo: 'Voz (entrada / salida)',
            PAIOS: 'Mediante una app de voz complementaria',
          },
          {
            Atributo: 'Servidor en la red local',
            PAIOS: 'Sí: API compatible con OpenAI e interfaz web (puerto 11435)',
          },
          {
            Atributo: 'Modelos propios',
            PAIOS: 'No',
          },
          {
            Atributo: 'Idiomas de la app',
            PAIOS: 'Inglés, ucraniano, chino (2), alemán, turco',
          },
          {
            Atributo: 'Nota en Play (EE. UU.)',
            PAIOS: '2,0 de 5, 25 reseñas, más de 5.000 descargas',
          },
        ],
        note: 'Versión, idiomas y funciones siguen el README del proyecto; la nota se leyó en la ficha estadounidense de Google Play el 14 de diciembre de 2026. No hemos analizado las reseñas una por una.',
      },
      whatIsPAIOS: {
        id: 'what-is-paios',
        title: 'Qué es PAIOS',
        content: [
          '**PAIOS es una interfaz: Google AI Core ejecuta el modelo y PAIOS aporta los chats, los ajustes y el asistente.** Es un proyecto independiente del desarrollador Puzzak, que declara no estar vinculado a Google.',
          'Empezó como proyecto personal y se publicó primero como "Gemini Nano", hasta que Google retiró la ficha por suplantación. Un episodio de HowToMen mostró una [versión antigua](https://youtu.be/iY3FBMTA15A?t=831).',
          'Revisamos el README, las preguntas frecuentes, el registro de cambios, la hoja de ruta, el código fuente, las versiones y la ficha de Play. No probamos la app en un dispositivo, así que no valoramos velocidad ni calidad.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Cómo empezar',
        content: [
          '**No hace falta cuenta.** Un asistente de configuración comprueba el móvil y descarga un modelo si es necesario.',
        ],
        numberedItems: [
          {
            title: 'Comprueba tu móvil',
            whyItMatters: 'Compáralo con [la lista de dispositivos de ML Kit GenAI de Google](https://developers.google.com/ml-kit/genai#prompt-device) antes de instalar.',
          },
          {
            title: 'Instala PAIOS',
            whyItMatters: 'Desde Google Play o con el APK de GitHub.',
          },
          {
            title: 'Descarga un modelo',
            whyItMatters: 'AI Core gestiona los archivos; PAIOS muestra el progreso.',
          },
          {
            title: 'Opcional: úsala como asistente',
            whyItMatters: 'Elige PAIOS como asistente digital predeterminado para abrirla sobre otras apps.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Funciones y controles',
        content: [
          '**La app ya hace mucho más que chatear.** Todos los puntos siguientes proceden del README y del registro de cambios del proyecto.',
        ],
        items: [
          '**Chats y prompts.** Varios chats, archivo, instrucciones propias, temperatura y límite de tokens por chat, importación y exportación en Markdown.',
          '**Imágenes.** Adjunta una foto de la cámara o la galería y pregunta sobre ella.',
          '**Modo asistente.** Un panel flotante que lee la captura y el texto de pantalla cuando preguntas por ellos.',
          '**Cambio de modelo.** Canales Stable y Preview. La lista de dispositivos de Google sitúa Pixel 10 y 11 en Gemini Nano 4, así que allí v4 es el modelo estable; Pixel 9 figura con v3. Otros dispositivos compatibles inscritos en la beta de AICore pueden probar vistas previas de v4. El modo de razonamiento requiere v4.',
          '**Herramientas.** Herramientas integradas de dispositivo y documentación, más consultas opcionales a Wikipedia, DuckDuckGo y el tiempo, desactivadas por defecto.',
          '**Extensiones.** Las apps compatibles pueden ofrecer herramientas a PAIOS en el móvil.',
          '**Servidor de IA local e interfaz web.** Desde la versión 1.9.0, el teléfono puede ofrecer una API compatible con OpenAI en el puerto 11435, de modo que los programas de un PC usan Gemini Nano como cualquier otro modelo. Una interfaz en el navegador, en http://<IP-del-teléfono>:11435/, refleja los chats. El acceso desde la red local hay que activarlo.',
          '**Voz.** La entrada por voz y la lectura en alto funcionan si está instalada la app de voz complementaria del desarrollador.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos del dispositivo',
        content: [
          '**El README pide Android 14 o posterior, al menos 8 GB de RAM, bootloader bloqueado y Google AI Core.**',
          'Cita como ejemplos los Pixel 8, 9 y 10, los Galaxy S24, Z6 y S25 y equipos con MediaTek Dimensity 9300+. Tómalo como guía: Google decide qué móviles reciben cada modelo y su lista es la que manda.',
          'Las respuestas son cortas por diseño: el modelo tiene un tope de salida de 256 tokens y una ventana de 25 segundos. PAIOS continúa las respuestas cortadas automáticamente, con límites.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de red',
        content: [
          '**Según el proyecto, las consultas, chats y adjuntos se procesan en el móvil.** Sus preguntas frecuentes dicen que no se envían a servidores de IA en la nube.',
          'Aun así la app usa la red para algunas cosas: actualizaciones de traducciones y documentación, las herramientas web si las activas, y analítica con informes de fallos. En el código fuente de la versión 1.9.1 que leímos, la analítica empieza activada. La pantalla de configuración tiene un interruptor para apagarla. Según sus notas de versión, la versión 1.10.3 (24 de diciembre de 2026) mantiene la analítica desactivada hasta que la aceptas.',
          'Cuando la leímos, la declaración de Google Play decía que no se recogen ni comparten datos. El 29 de diciembre de 2026 el desarrollador nos dijo que la ficha ya se corrigió y ahora refleja la telemetría y los informes de fallos; no la hemos vuelto a comprobar. No inspeccionamos el tráfico de red: revisa el interruptor y, si te importa, el tráfico.',
          'En modo asistente, Android puede pasar a PAIOS una captura y el texto de la pantalla. Ambos se desactivan en los ajustes del asistente digital de Android.',
          '**De forma predeterminada, el servidor local no está expuesto a la red.** En el código fuente de la versión 1.9.1 que leímos, solo escucha en el teléfono hasta que se activa el acceso de red, y no encontramos ninguna comprobación de contraseña ni de clave API. Una vez activado, da por hecho que cualquiera en la misma red puede usarlo y leer los chats que muestra la interfaz web. Actívalo solo en una red de confianza. Según sus notas de versión, la versión 1.10.3 (24 de diciembre de 2026) añade un token de API que se exige por defecto en la API local compatible con OpenAI, y el desarrollador lo confirmó el 29 de diciembre de 2026. También está previsto un inicio de sesión para la interfaz web; el acceso desde la red sigue siendo opcional y pensado para redes privadas de confianza. No hemos leído el código fuente de la 1.10.3.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La voz del creador',
        content: [
          '**La respuesta siguiente es del 5 de octubre de 2026 y se refiere a la versión 1.1.8.** Después se reanudaron las publicaciones, así que parte está desactualizada. En una segunda ronda, en diciembre de 2026, el desarrollador corrigió nuestra información sobre los modelos: Gemini Nano v4 ya no es una vista previa en los teléfonos que lo admiten de forma nativa, como Pixel 10 y posteriores. También señaló la versión 1.9.1, con interfaz web y acceso desde la red local. Comprobamos ambos puntos y actualizamos esta reseña.',
          'Tras publicarse esta reseña, Puzzak, el desarrollador de PAIOS, la leyó y respondió con correcciones y contexto. Lo siguiente se presenta como las propias palabras del desarrollador, condensado y reorganizado ligeramente en párrafos para facilitar la lectura, no como una evaluación editorial independiente de PromptQuorum:',
          '"PAIOS es mi proyecto personal. Se lanzó primero en Play Store como \'Gemini Nano\', duró dos días, reunió más de 5.000 instalaciones nativas y Google lo retiró por suplantación, de ahí el cambio de nombre del paquete.',
          'Solo es compatible Gemini Nano, y no habrá otro modelo en un futuro próximo. Todavía no hay multimodalidad: el modelo puede aceptar imágenes, pero no lo he implementado.',
          'El README no es la fuente definitiva sobre los dispositivos. Qué teléfonos son compatibles con Gemini Nano depende de Google, y a veces ni yo lo sé. Por eso la app no está limitada a ciertos teléfonos: no puedo cambiar una lista de dispositivos compatibles con la frecuencia con que lo hace Google. Los Pixel 9 y 10 son solo ejemplos, y más teléfonos sí son compatibles.',
          'La app necesita Play Store para funcionar. Se puede instalar desde GitHub, pero AI Core requiere Play Store, y hay nuevas normas sobre la verificación de desarrolladores.',
          'Sus notas sobre que el repositorio está semiabandonado son en su mayoría ciertas. No tengo tiempo suficiente para mantenerlo, y la hoja de ruta enumera muchas cosas que me encantaría mejorar o implementar.',
          'Una versión anterior de la app apareció en un episodio de HowToMen."',
        ],
        note: '— Puzzak, desarrollador. Enlaces relacionados: [documentación de Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) · [episodio de HowToMen con una versión anterior](https://youtu.be/iY3FBMTA15A?t=831)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compensaciones: ventajas frente a limitaciones',
        columns: [
          'Ventaja',
          'Qué significa en el uso real',
          'Limitación / advertencia',
        ],
        rows: [
          {
            Ventaja: 'Gratis y de código abierto',
            'Qué significa en el uso real': 'Sin cuenta y con código legible.',
            'Limitación / advertencia': 'Un desarrollador principal, que en octubre citó la falta de tiempo.',
          },
          {
            Ventaja: 'Sin archivos que gestionar',
            'Qué significa en el uso real': 'AI Core aporta Gemini Nano.',
            'Limitación / advertencia': 'No hay otros modelos; los propios solo están en la hoja de ruta.',
          },
          {
            Ventaja: 'Asistente con imágenes',
            'Qué significa en el uso real': 'Preguntas sobre una foto o la pantalla.',
            'Limitación / advertencia': 'El acceso a la pantalla es delicado; revisa los ajustes de Android.',
          },
          {
            Ventaja: 'Herramientas web opcionales',
            'Qué significa en el uso real': 'Buscar datos cuando el modelo pequeño no basta.',
            'Limitación / advertencia': 'Al activarlas, envían peticiones a servicios externos.',
          },
          {
            Ventaja: 'Ritmo rápido de versiones',
            'Qué significa en el uso real': 'Muchas correcciones en diciembre de 2026.',
            'Limitación / advertencia': 'El texto de Play aún la llama alfa; espera cambios.',
          },
          {
            Ventaja: 'También sirve a tu PC',
            'Qué significa en el uso real': 'Los programas de escritorio de la misma red pueden usar Gemini Nano del teléfono.',
            'Limitación / advertencia': 'La 1.9.1 no tenía comprobación de contraseña; la 1.10.3 añade un token de API activo por defecto; úsalo solo en redes de confianza.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'PAIOS frente a alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio y licencia',
          'Flexibilidad de modelos',
          'Diferencia clave',
        ],
        rows: [
          {
            App: 'PAIOS',
            Plataformas: 'Android',
            'Precio y licencia': 'Gratis, Unlicense',
            'Flexibilidad de modelos': 'Gemini Nano vía AI Core',
            'Diferencia clave': 'Cliente de Gemini Nano con modo asistente y servidor local',
          },
          {
            App: '[Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review)',
            Plataformas: 'Android, iOS, macOS',
            'Precio y licencia': 'Gratis, Apache 2.0',
            'Flexibilidad de modelos': 'Gemma y otros modelos listados',
            'Diferencia clave': 'App de Google para sus modelos Gemma',
          },
          {
            App: '[Layla](/es/power-local-llm/layla-review)',
            Plataformas: 'Android, iOS',
            'Precio y licencia': 'Freemium, código cerrado',
            'Flexibilidad de modelos': 'GGUF y otros motores',
            'Diferencia clave': 'Más modelos, código cerrado',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'Android, iOS',
            'Precio y licencia': 'Gratis, MIT',
            'Flexibilidad de modelos': 'Descargas GGUF',
            'Diferencia clave': 'Motor propio, eliges los archivos',
          },
          {
            App: '[Off Grid AI](/es/power-local-llm/off-grid-ai-review)',
            Plataformas: 'Android, iOS, macOS, Windows, Linux',
            'Precio y licencia': 'Freemium, MIT móvil / AGPL escritorio',
            'Flexibilidad de modelos': 'Modelos locales y Ollama',
            'Diferencia clave': 'También en ordenador',
          },
        ],
        note: 'Los precios y plataformas de otras apps cambian; consulta cada ficha.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar PAIOS',
        items: [
          '**Encaja:** si tienes un móvil compatible y quieres un asistente gratuito para el modelo integrado.',
          '**Encaja:** si te gusta ajustar prompts y leer el código.',
          '**No encaja:** si quieres otros modelos; mira [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Layla](/es/power-local-llm/layla-review).',
          '**No encaja:** si usas iPhone u ordenador; [Off Grid AI](/es/power-local-llm/off-grid-ai-review) cubre más plataformas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué significa PAIOS?',
            a: 'Personal AI Operating System. El nombre refleja la ambición del desarrollador; hoy es una app, no un sistema operativo.',
          },
          {
            q: '¿Hay un APK de PAIOS fuera de Google Play?',
            a: 'Sí, cada versión en GitHub incluye uno. Descárgalo solo desde la página del proyecto.',
          },
          {
            q: '¿PAIOS funciona sin conexión?',
            a: 'El chat con un modelo descargado se ejecuta en el móvil. Las herramientas web y las actualizaciones necesitan red.',
          },
          {
            q: '¿Qué móviles con Gemini Nano admite?',
            a: 'No hay una lista interna que te limite. Si AI Core ofrece un modelo en tu móvil, PAIOS puede usarlo.',
          },
          {
            q: '¿Por qué dice que AI Core no es compatible?',
            a: 'Las preguntas frecuentes señalan la lista de dispositivos, un AI Core antiguo o un bootloader desbloqueado.',
          },
          {
            q: '¿PAIOS sigue en mantenimiento?',
            a: 'Sí, a día de hoy: la última versión es del 18 de diciembre de 2026.',
          },
          {
            q: '¿Puedo usar PAIOS desde el PC?',
            a: 'Sí, desde la versión 1.9.0. Activa el acceso de red del servidor local y conecta una app compatible con OpenAI a la dirección del teléfono en el puerto 11435, o abre la interfaz web en un navegador.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'PAIOS es ya una de las formas de código abierto más ambiciosas de usar Gemini Nano: chat, imágenes, panel de asistente, herramientas y un servidor para tu propia red en una sola app gratuita.',
          'Sus límites son los requisitos del móvil, el tamaño del modelo y un código joven que cambia deprisa. Revisa el interruptor de analítica al configurarla.',
          'Si tu móvil cumple, pruébala con tus preguntas. Si quieres elegir modelos, usa otra app.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[PAIOS (GitHub)](https://github.com/Puzzaks/PAIOS) — README, preguntas frecuentes, hoja de ruta, código y licencia.',
          '[PAIOS releases](https://github.com/Puzzaks/PAIOS/releases) — Notas de la versión 1.9.1 y APK.',
          '[Código del servidor de PAIOS 1.9.1](https://github.com/Puzzaks/PAIOS/blob/v1.9.1/lib/services/local_ai_server.dart) — Enlace de red y puntos de acceso.',
          '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios) — Ficha, fecha de actualización, nota y seguridad de datos.',
          '[puzzak.page](https://puzzak.page) — Web del desarrollador.',
          '[Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) — Dispositivos compatibles con la Prompt API.',
          '[HowToMen](https://youtu.be/iY3FBMTA15A?t=831) — Fragmento de vídeo enlazado por el desarrollador.',
          'Respuesta del desarrollador recibida el 5 de octubre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) — La app en el dispositivo de Google.',
          '[Layla](/es/power-local-llm/layla-review) — Asistente local con más modelos.',
          '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — Cliente de chat GGUF de código abierto.',
          '[Off Grid AI](/es/power-local-llm/off-grid-ai-review) — App de IA local multiplataforma.',
          '[Local LLM Software Directory](/es/directory) — Herramientas de IA local en varias plataformas.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/paios-review-hero-pt.webp',
    title: 'Análise do PAIOS: chat offline com Gemini Nano no Android',
    seoTitle: 'PAIOS em análise: Gemini Nano offline no Android',
    intro: 'O PAIOS (Personal AI Operating System) é um app Android gratuito e de código aberto para conversar com IA local usando o Gemini Nano do Google. Esta análise cobre a versão 1.9.1, os celulares necessários, o que fica no aparelho e os limites. Ela se baseia em fontes públicas, não em testes próprios no aparelho.',
    metaDescription: 'Análise do PAIOS: app Android gratuito de IA local com Gemini Nano, agora com servidor na rede local e interface web. Versão 1.9.1 e limites.',
    twitterDescription: 'PAIOS 1.9.1: Gemini Nano no Android com imagens, modo assistente, interface web e API na rede local.',
    audience: 'Usuários de Android com um celular recente compatível com o Gemini Nano que querem um app de chat de IA local gratuito e de código aberto.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PAIOS review',
    targetKeywords: [
      'paios review',
      'paios android app',
      'gemini nano android app',
      'run gemini nano offline',
      'google ai core chat app',
      'puzzak paios',
      'open source gemini nano client',
      'offline ai chat android pixel',
    ],
    current_hardware_mentioned: [
      'Pixel 8',
      'Pixel 9',
      'Pixel 10',
      'Galaxy S24',
      'Galaxy S25',
    ],
    leadAnswerBlock: '**O PAIOS é um app Android gratuito de chat e assistente para o Gemini Nano do Google, que roda no próprio celular por meio do Google AI Core.** O código é público sob a [Unlicense](https://github.com/Puzzaks/PAIOS). Serve para quem tem um aparelho compatível, não para quem quer usar modelos próprios.',
    quickAnswerTop: {
      pt: {
        question: 'Vale a pena instalar o PAIOS em um celular Android?',
        answer: 'Vale testar se o seu celular atende aos requisitos e você quer ver o que o modelo embutido do Google faz sem um serviço de chat na nuvem.',
        bullets: [
          'Versão mais recente: 1.9.1, publicada em 18 de dezembro de 2026.',
          'Imagens já funcionam: câmera e galeria.',
          'O modo assistente pode usar o que está na tela.',
          'Novidade: programas de PC da sua rede local podem usar o Gemini Nano do celular.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Como obter o PAIOS',
        anchor: 'get-it',
      },
      {
        label: 'PAIOS em resumo',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é o PAIOS',
        anchor: 'what-is-paios',
      },
      {
        label: 'Como começar',
        anchor: 'how-to-get-started',
      },
      {
        label: 'Recursos e controles',
        anchor: 'features',
      },
      {
        label: 'Requisitos do aparelho',
        anchor: 'requirements',
      },
      {
        label: 'Privacidade e uso de rede',
        anchor: 'privacy',
      },
      {
        label: 'A palavra do criador',
        anchor: 'from-the-maker',
      },
      {
        label: 'Prós e contras: benefícios vs. limitações',
        anchor: 'tradeoffs',
      },
      {
        label: 'PAIOS vs. alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Quem deveria usar o PAIOS',
        anchor: 'who-should-use',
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
            text: 'Desde a versão do primeiro semestre de 2026, o PAIOS passou de um chat de texto a um assistente Android com imagens, ferramentas e servidor na rede local.',
          },
          {
            type: 'plain-terms',
            text: 'É uma janela para o pequeno modelo de IA que o Android já oferece em alguns celulares.',
          },
        ],
        items: [
          'Preço: grátis, com licença muito permissiva no estilo domínio público.',
          'Celular: Android 14 ou superior, 8 GB de RAM ou mais e bootloader bloqueado, segundo o README.',
          'Privacidade: as conversas são processadas no celular; a análise de uso pode ser desligada.',
          'Modelos: o Gemini Nano v4 é o modelo estável nos celulares com suporte nativo, como Pixel 10 e 11.',
          'Voz: pelo app de voz complementar do desenvolvedor, instalado à parte.',
        ],
      },
      getItPAIOS: {
        id: 'get-it',
        title: 'Como obter o PAIOS',
        content: [
          '**Os dois canais de download são gratuitos.** O Google Play atualiza o app; o GitHub oferece um arquivo APK. Nos dois casos o celular precisa da Play Store, porque o AI Core depende dela.',
          'O PAIOS também está no [diretório de software LLM local](/pt/directory) da PromptQuorum.',
        ],
        columns: [
          'Canal',
          'Como obter',
        ],
        rows: [
          {
            Canal: 'Google Play',
            'Como obter': '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios)',
          },
          {
            Canal: 'GitHub APK',
            'Como obter': '[PAIOS v1.9.1 APK](https://github.com/Puzzaks/PAIOS/releases)',
          },
          {
            Canal: 'Código-fonte',
            'Como obter': '[Puzzaks/PAIOS](https://github.com/Puzzaks/PAIOS)',
          },
          {
            Canal: 'Site do desenvolvedor',
            'Como obter': '[puzzak.page](https://puzzak.page)',
          },
        ],
        note: 'Versões anteriores à 1.1.2 usam um nome de pacote antigo e não têm mais suporte. Também há compilações noturnas de teste.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'PAIOS em resumo',
        columns: [
          'Atributo',
          'PAIOS',
        ],
        rows: [
          {
            Atributo: 'Plataforma',
            PAIOS: 'Somente Android',
          },
          {
            Atributo: 'Versão atual',
            PAIOS: '1.9.1 (18 de dezembro de 2026)',
          },
          {
            Atributo: 'Preço / licença',
            PAIOS: 'Grátis / Unlicense',
          },
          {
            Atributo: 'Modelo',
            PAIOS: 'Estável: v4 no Pixel 10 e 11, v3 no Pixel 9; prévia do v4 pelo beta do AICore',
          },
          {
            Atributo: 'Entrada de imagem',
            PAIOS: 'Sim: câmera e galeria',
          },
          {
            Atributo: 'Voz (entrada / saída)',
            PAIOS: 'Por um app de voz complementar',
          },
          {
            Atributo: 'Servidor na rede local',
            PAIOS: 'Sim: API compatível com OpenAI e interface web (porta 11435)',
          },
          {
            Atributo: 'Modelos próprios',
            PAIOS: 'Não',
          },
          {
            Atributo: 'Idiomas do app',
            PAIOS: 'Inglês, ucraniano, chinês (2), alemão, turco',
          },
          {
            Atributo: 'Nota no Play (EUA)',
            PAIOS: '2,0 de 5, 25 avaliações, mais de 5 mil downloads',
          },
        ],
        note: 'Versão, idiomas e recursos seguem o README do projeto; a nota foi lida na página americana do Google Play em 14 de dezembro de 2026. Não analisamos as avaliações uma a uma.',
      },
      whatIsPAIOS: {
        id: 'what-is-paios',
        title: 'O que é o PAIOS',
        content: [
          '**O PAIOS é uma interface: o Google AI Core executa o modelo e o PAIOS fornece as conversas, os ajustes e o assistente.** É um projeto independente do desenvolvedor Puzzak, que declara não ter vínculo com o Google.',
          'Começou como projeto pessoal e foi publicado primeiro como "Gemini Nano", até o Google remover a página por falsidade de identidade. Um episódio do HowToMen mostrou uma [versão antiga](https://youtu.be/iY3FBMTA15A?t=831).',
          'Analisamos o README, o FAQ, o registro de mudanças, o roadmap, o código-fonte, as versões e a página no Play. Não testamos o app em um aparelho, então não avaliamos velocidade nem qualidade.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Como começar',
        content: [
          '**Não é preciso criar conta.** Um assistente de configuração verifica o aparelho e baixa um modelo se necessário.',
        ],
        numberedItems: [
          {
            title: 'Verifique seu celular',
            whyItMatters: 'Compare com [a lista de aparelhos do ML Kit GenAI do Google](https://developers.google.com/ml-kit/genai#prompt-device) antes de instalar.',
          },
          {
            title: 'Instale o PAIOS',
            whyItMatters: 'Pelo Google Play ou pelo APK do GitHub.',
          },
          {
            title: 'Baixe um modelo',
            whyItMatters: 'O AI Core gerencia os arquivos; o PAIOS mostra o progresso.',
          },
          {
            title: 'Opcional: use como assistente',
            whyItMatters: 'Defina o PAIOS como assistente digital padrão para abri-lo sobre outros apps.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Recursos e controles',
        content: [
          '**O app já faz muito mais do que conversar.** Todos os pontos abaixo vêm do README e do changelog do projeto.',
        ],
        items: [
          '**Conversas e prompts.** Várias conversas, arquivo, instruções próprias, temperatura e limite de tokens por conversa, importação e exportação em Markdown.',
          '**Imagens.** Anexe uma foto da câmera ou galeria e pergunte sobre ela.',
          '**Modo assistente.** Um painel flutuante que lê a captura e o texto da tela quando você pergunta sobre eles.',
          '**Troca de modelo.** Canais Stable e Preview. A lista de aparelhos do Google coloca o Pixel 10 e o 11 no Gemini Nano 4, então neles o v4 é o modelo estável; o Pixel 9 aparece com o v3. Outros aparelhos compatíveis inscritos no beta do AICore podem testar prévias do v4. O modo de raciocínio exige o v4.',
          '**Ferramentas.** Ferramentas internas de aparelho e documentação, além de consultas opcionais à Wikipedia, ao DuckDuckGo e ao clima, desligadas por padrão.',
          '**Extensões.** Apps compatíveis podem oferecer ferramentas ao PAIOS no aparelho.',
          '**Servidor de IA local e interface web.** Desde a versão 1.9.0, o celular pode oferecer uma API compatível com OpenAI na porta 11435, para que programas de um PC usem o Gemini Nano como qualquer outro modelo. Uma interface no navegador, em http://<IP-do-celular>:11435/, espelha as conversas. O acesso pela rede local precisa ser ativado.',
          '**Voz.** A entrada por voz e a leitura em voz alta funcionam com o app de voz complementar do desenvolvedor instalado.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos do aparelho',
        content: [
          '**O README pede Android 14 ou superior, pelo menos 8 GB de RAM, bootloader bloqueado e Google AI Core.**',
          'Como exemplos, cita os Pixel 8, 9 e 10, os Galaxy S24, Z6 e S25 e aparelhos com MediaTek Dimensity 9300+. Use como referência: o Google decide quais celulares recebem cada modelo, e a lista dele é a que vale.',
          'As respostas são curtas por natureza: o modelo tem limite de saída de 256 tokens e uma janela de 25 segundos. O PAIOS continua respostas cortadas automaticamente, dentro de limites.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso de rede',
        content: [
          '**Segundo o projeto, os prompts, as conversas e os anexos são processados no celular.** O FAQ diz que nada disso é enviado a servidores de IA na nuvem.',
          'Ainda assim o app usa a rede em alguns casos: atualização de traduções e documentação, as ferramentas web se você ativar, e análise de uso com relatórios de falha. No código-fonte da versão 1.9.1 que lemos, a análise começa ligada. A tela de configuração tem uma chave para desligá-la. Segundo as notas de versão, a versão 1.10.3 (24 de dezembro de 2026) mantém a análise desligada até você aceitar.',
          'Quando a lemos, a declaração no Google Play dizia que nenhum dado é coletado ou compartilhado. Em 29 de dezembro de 2026 o desenvolvedor nos disse que a página já foi corrigida e agora mostra telemetria e relatórios de falha; não a conferimos de novo. Não inspecionamos o tráfego de rede: confira a chave e, se for importante, o tráfego.',
          'No modo assistente, o Android pode passar ao PAIOS uma captura e o texto da tela. Os dois podem ser desativados nas configurações de assistente digital do Android.',
          '**Por padrão, o servidor local não fica exposto à rede.** No código-fonte da versão 1.9.1 que lemos, ele só escuta no celular até o acesso de rede ser ativado, e não encontramos verificação de senha nem de chave de API. Depois de ativado, considere que qualquer pessoa na mesma rede pode usá-lo e ler as conversas exibidas na interface web. Ative-o somente em uma rede confiável. Segundo as notas de versão, a versão 1.10.3 (24 de dezembro de 2026) adiciona um token de API exigido por padrão na API local compatível com OpenAI, e o desenvolvedor confirmou isso em 29 de dezembro de 2026. Também está planejado um login para a interface web; o acesso pela rede continua opcional e voltado a redes privadas confiáveis. Não lemos o código-fonte da 1.10.3.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do criador',
        content: [
          '**A resposta abaixo é de 5 de outubro de 2026 e se refere à versão 1.1.8.** Depois disso os lançamentos voltaram, então parte dela está desatualizada. Em uma segunda rodada, em dezembro de 2026, o desenvolvedor corrigiu nossas informações sobre os modelos: o Gemini Nano v4 não é mais uma prévia nos celulares com suporte nativo, como o Pixel 10 e posteriores. Também indicou a versão 1.9.1, com interface web e acesso pela rede local. Verificamos os dois pontos e atualizamos esta análise.',
          'Depois que esta análise foi publicada, Puzzak, o desenvolvedor por trás do PAIOS, a leu e respondeu com correções e contexto. O que se segue é apresentado como as próprias palavras do desenvolvedor, condensadas e levemente reorganizadas em parágrafos para facilitar a leitura, e não como uma avaliação editorial independente da PromptQuorum:',
          '"PAIOS é meu projeto pessoal. Ele foi lançado primeiro na Play Store como \'Gemini Nano\', durou dois dias, reuniu mais de 5.000 instalações nativas e foi removido pelo Google por falsidade de identidade, daí a mudança do nome do pacote.',
          'Só o Gemini Nano é suportado, e não haverá outro modelo tão cedo. Ainda não há multimodalidade: o modelo pode aceitar imagens, mas eu não implementei isso.',
          'O README não é a fonte final da verdade sobre aparelhos. Quais celulares suportam o Gemini Nano depende do Google, e às vezes eu mesmo não sei. Por isso o aplicativo não é restrito a certos celulares: não consigo alterar uma lista de aparelhos suportados com a frequência com que o Google o faz. O Pixel 9 e o Pixel 10 são apenas exemplos, e mais celulares têm suporte.',
          'O aplicativo precisa da Play Store para funcionar. Dá para instalá-lo pelo GitHub, mas o AI Core exige a Play Store, e há novas regras sobre verificação de desenvolvedores.',
          'Suas observações sobre o repositório estar semiabandonado são em grande parte verdadeiras. Não tenho tempo suficiente para mantê-lo, e o roadmap lista muita coisa que eu adoraria melhorar ou implementar.',
          'Uma versão anterior do aplicativo foi apresentada em um episódio do HowToMen."',
        ],
        note: '— Puzzak, desenvolvedor. Links relacionados: [Documentação do Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) · [Episódio do HowToMen com uma versão anterior](https://youtu.be/iY3FBMTA15A?t=831)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras: benefícios vs. limitações',
        columns: [
          'Benefício',
          'O que significa no uso real',
          'Limitação / ressalva',
        ],
        rows: [
          {
            'Benefício': 'Grátis e de código aberto',
            'O que significa no uso real': 'Sem conta e com código legível.',
            'Limitação / ressalva': 'Basicamente um desenvolvedor, que em outubro citou falta de tempo.',
          },
          {
            'Benefício': 'Sem arquivos para gerenciar',
            'O que significa no uso real': 'O AI Core fornece o Gemini Nano.',
            'Limitação / ressalva': 'Sem outros modelos; os próprios só estão no roadmap.',
          },
          {
            'Benefício': 'Assistente com imagens',
            'O que significa no uso real': 'Perguntas sobre uma foto ou a tela.',
            'Limitação / ressalva': 'Acesso à tela é sensível; revise as chaves do Android.',
          },
          {
            'Benefício': 'Ferramentas web opcionais',
            'O que significa no uso real': 'Buscar fatos quando o modelo pequeno não basta.',
            'Limitação / ressalva': 'Ativadas, enviam pedidos a serviços externos.',
          },
          {
            'Benefício': 'Lançamentos frequentes',
            'O que significa no uso real': 'Muitas correções em dezembro de 2026.',
            'Limitação / ressalva': 'O texto do Play ainda chama de alfa; espere mudanças.',
          },
          {
            'Benefício': 'Atende também o PC',
            'O que significa no uso real': 'Programas de desktop na mesma rede podem usar o Gemini Nano do celular.',
            'Limitação / ressalva': 'A 1.9.1 não tinha verificação de senha; a 1.10.3 adiciona um token de API ativo por padrão; use somente em redes confiáveis.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'PAIOS vs. alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço e licença',
          'Flexibilidade de modelos',
          'Diferença-chave',
        ],
        rows: [
          {
            Aplicativo: 'PAIOS',
            Plataformas: 'Android',
            'Preço e licença': 'Grátis, Unlicense',
            'Flexibilidade de modelos': 'Gemini Nano via AI Core',
            'Diferença-chave': 'Cliente Gemini Nano com modo assistente e servidor local',
          },
          {
            Aplicativo: '[Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review)',
            Plataformas: 'Android, iOS, macOS',
            'Preço e licença': 'Grátis, Apache 2.0',
            'Flexibilidade de modelos': 'Gemma e outros modelos listados',
            'Diferença-chave': 'App do Google para seus modelos Gemma',
          },
          {
            Aplicativo: '[Layla](/pt/power-local-llm/layla-review)',
            Plataformas: 'Android, iOS',
            'Preço e licença': 'Freemium, código fechado',
            'Flexibilidade de modelos': 'GGUF e outros motores',
            'Diferença-chave': 'Mais modelos, código fechado',
          },
          {
            Aplicativo: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'Android, iOS',
            'Preço e licença': 'Grátis, MIT',
            'Flexibilidade de modelos': 'Downloads em GGUF',
            'Diferença-chave': 'Motor próprio, você escolhe os arquivos',
          },
          {
            Aplicativo: '[Off Grid AI](/pt/power-local-llm/off-grid-ai-review)',
            Plataformas: 'Android, iOS, macOS, Windows, Linux',
            'Preço e licença': 'Freemium, MIT móvel / AGPL desktop',
            'Flexibilidade de modelos': 'Modelos locais e Ollama',
            'Diferença-chave': 'Também no computador',
          },
        ],
        note: 'Preços e plataformas de outros apps mudam; consulte cada página.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deveria usar o PAIOS',
        items: [
          '**Combina:** com quem tem celular compatível e quer um assistente gratuito para o modelo embutido.',
          '**Combina:** com quem gosta de ajustar prompts e ler código.',
          '**Não combina:** com quem quer outros modelos; veja [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Layla](/pt/power-local-llm/layla-review).',
          '**Não combina:** com usuários de iPhone ou computador; o [Off Grid AI](/pt/power-local-llm/off-grid-ai-review) cobre mais plataformas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que significa PAIOS?',
            a: 'Personal AI Operating System. O nome reflete a ambição do desenvolvedor; hoje é um app, não um sistema operacional.',
          },
          {
            q: 'Existe APK do PAIOS fora do Google Play?',
            a: 'Sim, cada versão no GitHub traz um. Baixe apenas pela página do próprio projeto.',
          },
          {
            q: 'O PAIOS funciona offline?',
            a: 'A conversa com um modelo baixado roda no aparelho. Ferramentas web e atualizações precisam de conexão.',
          },
          {
            q: 'Quais celulares com Gemini Nano são compatíveis?',
            a: 'Não há uma lista interna que limite você. Se o AI Core oferecer um modelo no seu celular, o PAIOS pode usá-lo.',
          },
          {
            q: 'Por que aparece que o AI Core não é compatível?',
            a: 'O FAQ aponta a lista de aparelhos, um AI Core antigo ou um bootloader desbloqueado.',
          },
          {
            q: 'O PAIOS ainda é mantido?',
            a: 'Sim, até agora: a versão mais recente é de 18 de dezembro de 2026.',
          },
          {
            q: 'Posso usar o PAIOS pelo PC?',
            a: 'Sim, desde a versão 1.9.0. Ative o acesso de rede do servidor local e conecte um app compatível com OpenAI ao endereço do celular na porta 11435, ou abra a interface web no navegador.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O PAIOS agora é uma das formas de código aberto mais ambiciosas de usar o Gemini Nano: chat, imagens, painel de assistente, ferramentas e um servidor para a sua própria rede em um único app gratuito.',
          'Os limites são os requisitos do aparelho, o modelo pequeno e um código novo que muda depressa. Confira a chave de análise na configuração.',
          'Se o seu celular atende, teste com suas perguntas. Se quer escolher modelos, use outro app.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[PAIOS (GitHub)](https://github.com/Puzzaks/PAIOS) — README, FAQ, roadmap, código-fonte e licença.',
          '[PAIOS releases](https://github.com/Puzzaks/PAIOS/releases) — Notas da versão 1.9.1 e APK.',
          '[Código do servidor do PAIOS 1.9.1](https://github.com/Puzzaks/PAIOS/blob/v1.9.1/lib/services/local_ai_server.dart) — Vinculação de rede e endpoints.',
          '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios) — Página, data de atualização, nota e segurança dos dados.',
          '[puzzak.page](https://puzzak.page) — Site do desenvolvedor.',
          '[Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) — Aparelhos compatíveis com a Prompt API.',
          '[HowToMen](https://youtu.be/iY3FBMTA15A?t=831) — Trecho de vídeo indicado pelo desenvolvedor.',
          'Resposta do desenvolvedor recebida em 5 de outubro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) — O app no dispositivo do Google.',
          '[Layla](/pt/power-local-llm/layla-review) — Assistente local com mais modelos.',
          '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — Cliente de chat GGUF de código aberto.',
          '[Off Grid AI](/pt/power-local-llm/off-grid-ai-review) — App de IA local multiplataforma.',
          '[Local LLM Software Directory](/pt/directory) — Ferramentas de IA local em várias plataformas.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/paios-review-hero-ar.webp',
    title: 'مراجعة PAIOS: دردشة Gemini Nano دون إنترنت على أندرويد',
    seoTitle: 'مراجعة PAIOS: استخدام Gemini Nano دون إنترنت على Android',
    intro: 'PAIOS (Personal AI Operating System) تطبيق Android مجاني ومفتوح المصدر للمحادثة مع ذكاء اصطناعي محلي عبر نموذج Gemini Nano من Google. تغطي هذه المراجعة الإصدار 1.9.1 والهواتف المطلوبة وما يبقى على الجهاز والقيود. وهي تستند إلى مصادر علنية لا إلى اختبار مباشر على الجهاز.',
    metaDescription: 'مراجعة PAIOS: تطبيق أندرويد مجاني للذكاء الاصطناعي المحلي مع Gemini Nano، مع خادم على الشبكة المحلية وواجهة ويب. الإصدار 1.9.1 وحدوده.',
    twitterDescription: 'PAIOS 1.9.1: ‏Gemini Nano على أندرويد مع إدخال الصور ووضع المساعد وواجهة ويب وواجهة API على الشبكة المحلية.',
    audience: 'مستخدمو Android الذين يملكون هاتفاً حديثاً يدعم Gemini Nano ويريدون تطبيق محادثة مجانياً ومفتوح المصدر للذكاء الاصطناعي المحلي.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PAIOS review',
    targetKeywords: [
      'paios review',
      'paios android app',
      'gemini nano android app',
      'run gemini nano offline',
      'google ai core chat app',
      'puzzak paios',
      'open source gemini nano client',
      'offline ai chat android pixel',
    ],
    current_hardware_mentioned: [
      'Pixel 8',
      'Pixel 9',
      'Pixel 10',
      'Galaxy S24',
      'Galaxy S25',
    ],
    leadAnswerBlock: '**PAIOS تطبيق Android مجاني للمحادثة والمساعدة يعتمد على Gemini Nano من Google الذي يعمل على الهاتف نفسه عبر Google AI Core.** الشيفرة منشورة برخصة [Unlicense](https://github.com/Puzzaks/PAIOS). يناسب أصحاب الأجهزة المدعومة لا من يريد إحضار نماذجه الخاصة.',
    quickAnswerTop: {
      ar: {
        question: 'هل يستحق PAIOS التثبيت على هاتف Android؟',
        answer: 'يستحق التجربة إذا استوفى هاتفك المتطلبات وأردت رؤية قدرات النموذج المدمج من Google دون خدمة محادثة سحابية.',
        bullets: [
          'أحدث إصدار: 1.9.1، نُشر في 18 ديسمبر 2026.',
          'صار يدعم الصور من الكاميرا والمعرض.',
          'يمكن لوضع المساعد الاستفادة مما يظهر على الشاشة.',
          'جديد: يمكن لبرامج الحاسوب على شبكتك المحلية استخدام Gemini Nano الموجود على الهاتف.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'كيفية الحصول على PAIOS',
        anchor: 'get-it',
      },
      {
        label: 'PAIOS في لمحة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو PAIOS',
        anchor: 'what-is-paios',
      },
      {
        label: 'كيفية البدء',
        anchor: 'how-to-get-started',
      },
      {
        label: 'الميزات وعناصر التحكم',
        anchor: 'features',
      },
      {
        label: 'متطلبات الجهاز',
        anchor: 'requirements',
      },
      {
        label: 'الخصوصية واستخدام الشبكة',
        anchor: 'privacy',
      },
      {
        label: 'من صانع التطبيق',
        anchor: 'from-the-maker',
      },
      {
        label: 'المفاضلات: المزايا مقابل القيود',
        anchor: 'tradeoffs',
      },
      {
        label: 'PAIOS مقابل البدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'من يجب أن يستخدم PAIOS',
        anchor: 'who-should-use',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الحكم النهائي',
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
            text: 'منذ إصدار ربيع 2026، تحوّل PAIOS من دردشة نصية إلى مساعد أندرويد يدعم الصور والأدوات وخادماً على الشبكة المحلية.',
          },
          {
            type: 'plain-terms',
            text: 'إنه نافذة على نموذج الذكاء الاصطناعي الصغير الذي يوفره Android مسبقاً في بعض الهواتف.',
          },
        ],
        items: [
          'السعر: مجاني برخصة متساهلة جداً على نمط الملكية العامة.',
          'الهاتف: وفق README يلزم Android 14 أو أحدث و8 GB RAM على الأقل ومحمّل إقلاع مقفل.',
          'الخصوصية: تُعالج المحادثات على الهاتف ويمكن إيقاف التحليلات.',
          'النماذج: Gemini Nano v4 هو النموذج المستقر على الهواتف التي تدعمه أصلاً، مثل Pixel 10 و11.',
          'الصوت: عبر تطبيق الصوت المرافق المنفصل من المطوّر.',
        ],
      },
      getItPAIOS: {
        id: 'get-it',
        title: 'كيفية الحصول على PAIOS',
        content: [
          '**قناتا التنزيل مجانيتان.** يحدّث Google Play التطبيق تلقائياً ويوفر GitHub ملف APK. ويلزم وجود متجر Play في الحالتين لأن AI Core يعتمد عليه.',
          'يرد PAIOS أيضاً في [دليل برامج LLM المحلية](/ar/directory) من PromptQuorum.',
        ],
        columns: [
          'القناة',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'القناة': 'Google Play',
            'كيفية الحصول عليه': '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios)',
          },
          {
            'القناة': 'GitHub APK',
            'كيفية الحصول عليه': '[PAIOS v1.9.1 APK](https://github.com/Puzzaks/PAIOS/releases)',
          },
          {
            'القناة': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[Puzzaks/PAIOS](https://github.com/Puzzaks/PAIOS)',
          },
          {
            'القناة': 'موقع المطوّر',
            'كيفية الحصول عليه': '[puzzak.page](https://puzzak.page)',
          },
        ],
        note: 'الإصدارات الأقدم من 1.1.2 تستخدم اسم حزمة قديماً ولم تعد مدعومة. تُنشر كذلك إصدارات ليلية تجريبية.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'PAIOS في لمحة',
        columns: [
          'الخاصية',
          'PAIOS',
        ],
        rows: [
          {
            'الخاصية': 'المنصة',
            PAIOS: 'Android فقط',
          },
          {
            'الخاصية': 'الإصدار الحالي',
            PAIOS: '1.9.1 (18 ديسمبر 2026)',
          },
          {
            'الخاصية': 'السعر / الرخصة',
            PAIOS: 'مجاني / Unlicense',
          },
          {
            'الخاصية': 'النموذج',
            PAIOS: 'المستقر: v4 على Pixel 10 و11، وv3 على Pixel 9؛ ومعاينة v4 عبر النسخة التجريبية من AICore',
          },
          {
            'الخاصية': 'إدخال الصور',
            PAIOS: 'نعم: الكاميرا والمعرض',
          },
          {
            'الخاصية': 'الصوت (إدخال / إخراج)',
            PAIOS: 'عبر تطبيق صوت مرافق منفصل',
          },
          {
            'الخاصية': 'خادم على الشبكة المحلية',
            PAIOS: 'نعم: واجهة API متوافقة مع OpenAI وواجهة ويب (المنفذ 11435)',
          },
          {
            'الخاصية': 'ملفات نماذج خاصة',
            PAIOS: 'لا',
          },
          {
            'الخاصية': 'لغات التطبيق',
            PAIOS: 'الإنجليزية والأوكرانية والصينية (2) والألمانية والتركية',
          },
          {
            'الخاصية': 'تقييم Play الأمريكي',
            PAIOS: '2.0 من 5 و25 مراجعة وأكثر من 5000 تنزيل',
          },
        ],
        note: 'بيانات الإصدار واللغات والميزات مأخوذة من README الخاص بالمشروع، وقُرئ التقييم من صفحة Google Play الأمريكية في 14 ديسمبر 2026. لم نحلل المراجعات واحدة واحدة.',
      },
      whatIsPAIOS: {
        id: 'what-is-paios',
        title: 'ما هو PAIOS',
        content: [
          '**PAIOS واجهة أمامية: يشغّل Google AI Core النموذج ويوفر PAIOS المحادثات والإعدادات والمساعد.** وهو مشروع مستقل للمطوّر Puzzak يذكر أنه غير تابع لشركة Google.',
          'بدأ مشروعَ هواية ونُشر أولاً باسم «Gemini Nano» حتى أزالت Google صفحته بسبب انتحال الهوية. وعرضت حلقة من HowToMen [إصداراً مبكراً](https://youtu.be/iY3FBMTA15A?t=831).',
          'راجعنا README والأسئلة الشائعة وسجل التغييرات وخارطة الطريق والشيفرة والإصدارات وصفحة Play. لم نختبر التطبيق على جهاز، لذلك لا نقيّم السرعة ولا جودة الإجابات.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'كيفية البدء',
        content: [
          '**لا يلزم حساب.** يفحص معالج الإعداد الجهاز وينزّل نموذجاً عند الحاجة.',
        ],
        numberedItems: [
          {
            title: 'تحقق من هاتفك',
            whyItMatters: 'قارنه بـ[قائمة أجهزة ML Kit GenAI من Google](https://developers.google.com/ml-kit/genai#prompt-device) قبل التثبيت.',
          },
          {
            title: 'ثبّت PAIOS',
            whyItMatters: 'عبر Google Play أو ملف APK من GitHub.',
          },
          {
            title: 'نزّل نموذجاً',
            whyItMatters: 'يدير AI Core ملفات النموذج ويعرض PAIOS التقدم.',
          },
          {
            title: 'اختياري: اجعله مساعدك',
            whyItMatters: 'اختر PAIOS مساعداً رقمياً افتراضياً لفتحه فوق التطبيقات الأخرى.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'الميزات وعناصر التحكم',
        content: [
          '**أصبح التطبيق يقدّم أكثر بكثير من الدردشة.** جميع النقاط أدناه مأخوذة من ملف README وسجل التغييرات للمشروع.',
        ],
        items: [
          '**المحادثات والمطالبات.** محادثات متعددة وأرشيف وتعليمات مخصصة ودرجة حرارة وحد tokens لكل محادثة واستيراد وتصدير Markdown.',
          '**الصور.** أرفق صورة واسأل عنها.',
          '**وضع المساعد.** لوحة عائمة تقرأ لقطة الشاشة ونصها حين تسأل عنهما.',
          '**تبديل النموذج.** قناتا Stable وPreview. تصنّف قائمة أجهزة جوجل هاتفي Pixel 10 و11 ضمن Gemini Nano 4، لذا فإن v4 هو النموذج المستقر عليهما، بينما يظهر Pixel 9 مع v3. ويمكن للأجهزة المدعومة الأخرى المسجلة في النسخة التجريبية من AICore تجربة إصدارات معاينة من v4. ويتطلب وضع التفكير v4.',
          '**الأدوات.** أدوات مدمجة للجهاز والتوثيق وعمليات بحث اختيارية في Wikipedia وDuckDuckGo والطقس، وهي متوقفة افتراضياً.',
          '**الإضافات.** يمكن للتطبيقات المتوافقة أن توفر أدوات لـPAIOS على الجهاز.',
          '**خادم ذكاء اصطناعي محلي وواجهة ويب.** منذ الإصدار 1.9.0 يستطيع الهاتف تقديم واجهة API متوافقة مع OpenAI على المنفذ 11435، فتستخدم برامج الحاسوب Gemini Nano مثل أي نموذج آخر. وتعرض واجهة في المتصفح على العنوان http://<IP الهاتف>:11435/ المحادثات نفسها. ويجب تفعيل الوصول من الشبكة المحلية.',
          '**الصوت.** يعمل الإدخال الصوتي والقراءة بصوت عالٍ عند تثبيت تطبيق الصوت المرافق من المطوّر.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'متطلبات الجهاز',
        content: [
          '**يطلب README نظام Android 14 أو أحدث و8 GB RAM على الأقل ومحمّل إقلاع مقفلاً وGoogle AI Core.**',
          'ويذكر أمثلةً هواتف Pixel 8 و9 و10 وGalaxy S24 وZ6 وS25 وأجهزة MediaTek Dimensity 9300+. اعتبرها دليلاً فقط، فشركة Google تحدد أي هاتف يحصل على أي نموذج وقائمتها هي المرجع.',
          'الإجابات قصيرة بطبيعتها: للنموذج حد إخراج 256 token ونافذة توليد 25 ثانية. ويكمل PAIOS الإجابات المقطوعة تلقائياً ضمن حدود.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**وفق المشروع تُعالج المطالبات والمحادثات والمرفقات على الهاتف.** وتقول الأسئلة الشائعة إنها لا تُرسل إلى خوادم ذكاء اصطناعي سحابية.',
          'ومع ذلك يستخدم التطبيق الشبكة لأمور منها تحديث الترجمات والتوثيق وأدوات الويب عند تفعيلها والتحليلات مع تقارير الأعطال. وفي شيفرة الإصدار 1.9.1 التي قرأناها تكون التحليلات مفعّلة من البداية. وتوفر شاشة الإعداد مفتاحاً لإيقافها. وبحسب ملاحظات الإصدار، يُبقي الإصدار 1.10.3 (24 ديسمبر 2026) التحليلات متوقفة إلى أن توافق عليها.',
          'عندما قرأنا تصريح Google Play كان يذكر أنه لا تُجمع بيانات ولا تُشارك. وفي 29 ديسمبر 2026 أبلغنا المطوّر بأن الصفحة صُحّحت منذ ذلك الحين وصارت تعكس القياس عن بُعد وتقارير الأعطال؛ ولم نعد التحقق منها. لم نفحص حركة الشبكة، فتحقق من المفتاح ومن الحركة بنفسك إن كان ذلك يهمك.',
          'في وضع المساعد يمكن لنظام Android تمرير لقطة الشاشة ونصها إلى PAIOS. ويمكن تعطيلهما من إعدادات المساعد الرقمي في Android.',
          '**الخادم المحلي غير متاح على الشبكة افتراضياً.** في الشيفرة المصدرية للإصدار 1.9.1 التي قرأناها، يستمع على الهاتف فقط إلى أن يُفعَّل الوصول عبر الشبكة، ولم نجد أي تحقق من كلمة مرور أو مفتاح API. وبعد تفعيله، افترض أن أي شخص على الشبكة نفسها يستطيع استخدامه وقراءة المحادثات المعروضة في واجهة الويب. لا تفعّله إلا على شبكة موثوقة. وبحسب ملاحظات الإصدار، يضيف الإصدار 1.10.3 (24 ديسمبر 2026) رمز API مطلوباً افتراضياً لواجهة API المحلية المتوافقة مع OpenAI، وقد أكّد المطوّر ذلك في 29 ديسمبر 2026. ومن المخطط أيضاً إضافة تسجيل دخول لواجهة الويب؛ ويبقى الوصول عبر الشبكة اختيارياً ومخصصاً للشبكات الخاصة الموثوقة. لم نقرأ الشيفرة المصدرية للإصدار 1.10.3.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من صانع التطبيق',
        content: [
          '**الرد أدناه يعود إلى 5 أكتوبر 2026 ويخص الإصدار 1.1.8.** استؤنفت الإصدارات بعد ذلك، لذا فإن أجزاء منه لم تعد محدّثة. في جولة ثانية في ديسمبر 2026، صحّح المطوّر معلوماتنا عن النماذج: لم يعد Gemini Nano v4 نسخة معاينة على الهواتف التي تدعمه أصلاً، مثل Pixel 10 وما بعده. وأشار المطوّر أيضاً إلى الإصدار 1.9.1 بواجهة الويب والوصول عبر الشبكة المحلية. تحققنا من النقطتين وحدّثنا هذه المراجعة.',
          'بعد نشر هذه المراجعة، قرأها Puzzak، مطوّر PAIOS، وردّ بتصحيحات وسياق إضافي. ما يلي مقدَّم بصفته كلمات المطوّر نفسه، مكثّفة وأُعيد تنسيقها قليلًا في فقرات لتسهيل القراءة، وليس بوصفه تقييمًا تحريريًا مستقلًا من PromptQuorum:',
          '«PAIOS مشروع هواية خاص بي. صدر أول مرة على متجر Play باسم “Gemini Nano”، وبقي يومين، وجمع أكثر من 5000 تثبيت أصلي، ثم أزالته جوجل بسبب انتحال الهوية، ومن هنا تغيير اسم الحزمة.',
          'يُدعم Gemini Nano فقط، ولن يكون هناك نموذج آخر في وقت قريب. لا يوجد دعم للوسائط المتعددة بعد: يستطيع النموذج قبول الصور، لكنني لم أنفّذ ذلك.',
          'ملف README ليس المصدر النهائي للحقيقة بشأن الأجهزة. تحديد الهواتف التي تدعم Gemini Nano بيد جوجل، وأحيانًا لا أعرف ذلك أنا نفسي. ولهذا السبب لا يقتصر التطبيق على هواتف معينة: لا أستطيع تعديل قائمة مدعومة بالسرعة التي تغيّرها بها جوجل. إن Pixel 9 وPixel 10 مجرد أمثلة، وهناك هواتف أكثر تدعمه فعلًا.',
          'يحتاج التطبيق إلى متجر Play ليعمل. يمكنك تثبيته من GitHub، لكن AI Core يتطلب متجر Play، وهناك قواعد جديدة تتعلق بالتحقق من المطورين.',
          'ملاحظاتك بأن المستودع شبه مهجور صحيحة في معظمها. ليس لدي وقت كافٍ لصيانته، وتضم خارطة الطريق الكثير مما أود تحسينه أو تنفيذه.',
          'ظهرت نسخة سابقة من التطبيق في حلقة من HowToMen».',
        ],
        note: '— Puzzak، مطوّر. روابط ذات صلة: [وثائق Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) · [حلقة HowToMen التي ظهرت فيها نسخة سابقة](https://youtu.be/iY3FBMTA15A?t=831)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المفاضلات: المزايا مقابل القيود',
        columns: [
          'الميزة',
          'ما تعنيه في الاستخدام الفعلي',
          'القيد / الملاحظة',
        ],
        rows: [
          {
            'الميزة': 'مجاني ومفتوح المصدر',
            'ما تعنيه في الاستخدام الفعلي': 'بلا حساب وشيفرة يمكن قراءتها.',
            'القيد / الملاحظة': 'مطوّر واحد أساساً وقد أشار في أكتوبر إلى ضيق وقته.',
          },
          {
            'الميزة': 'لا ملفات لإدارتها',
            'ما تعنيه في الاستخدام الفعلي': 'يوفر AI Core نموذج Gemini Nano.',
            'القيد / الملاحظة': 'لا نماذج أخرى، والنماذج الخاصة في خارطة الطريق فقط.',
          },
          {
            'الميزة': 'مساعد يقبل الصور',
            'ما تعنيه في الاستخدام الفعلي': 'اسأل عن صورة أو عن الشاشة.',
            'القيد / الملاحظة': 'الوصول إلى الشاشة حساس فراجع مفاتيح Android.',
          },
          {
            'الميزة': 'أدوات ويب اختيارية',
            'ما تعنيه في الاستخدام الفعلي': 'للبحث عن معلومة حين لا يكفي النموذج الصغير.',
            'القيد / الملاحظة': 'عند تفعيلها ترسل طلبات إلى خدمات خارجية.',
          },
          {
            'الميزة': 'إصدارات متلاحقة',
            'ما تعنيه في الاستخدام الفعلي': 'إصلاحات كثيرة في ديسمبر 2026.',
            'القيد / الملاحظة': 'نص Play ما زال يصفه بأنه ألفا فتوقع تغييرات.',
          },
          {
            'الميزة': 'يخدم حاسوبك أيضاً',
            'ما تعنيه في الاستخدام الفعلي': 'يمكن لبرامج سطح المكتب على الشبكة نفسها استخدام Gemini Nano من الهاتف.',
            'القيد / الملاحظة': 'لم يكن في الإصدار 1.9.1 تحقق من كلمة مرور؛ ويضيف 1.10.3 رمز API مفعّلاً افتراضياً؛ استخدمه على الشبكات الموثوقة فقط.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'PAIOS مقابل البدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر والترخيص',
          'مرونة النماذج',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': 'PAIOS',
            'المنصات': 'Android',
            'السعر والترخيص': 'مجاني, Unlicense',
            'مرونة النماذج': 'Gemini Nano عبر AI Core',
            'الفرق الرئيسي': 'عميل Gemini Nano مع وضع المساعد وخادم محلي',
          },
          {
            'التطبيق': '[Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review)',
            'المنصات': 'Android, iOS, macOS',
            'السعر والترخيص': 'مجاني, Apache 2.0',
            'مرونة النماذج': 'Gemma ونماذج أخرى مدرجة',
            'الفرق الرئيسي': 'تطبيق Google لنماذج Gemma',
          },
          {
            'التطبيق': '[Layla](/ar/power-local-llm/layla-review)',
            'المنصات': 'Android, iOS',
            'السعر والترخيص': 'مجاني مع ترقيات، مغلق المصدر',
            'مرونة النماذج': 'GGUF ومحركات أخرى',
            'الفرق الرئيسي': 'خيارات نماذج أوسع وشيفرة مغلقة',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'Android, iOS',
            'السعر والترخيص': 'مجاني, MIT',
            'مرونة النماذج': 'تنزيلات GGUF',
            'الفرق الرئيسي': 'محرك خاص وملفات تختارها',
          },
          {
            'التطبيق': '[Off Grid AI](/ar/power-local-llm/off-grid-ai-review)',
            'المنصات': 'Android, iOS, macOS, Windows, Linux',
            'السعر والترخيص': 'مجاني مع ترقيات، MIT للهاتف / AGPL للحاسوب',
            'مرونة النماذج': 'نماذج محلية وOllama',
            'الفرق الرئيسي': 'يغطي الحاسوب أيضاً',
          },
        ],
        note: 'تتغير أسعار ومنصات التطبيقات الأخرى، فراجع صفحة كل منها.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم PAIOS',
        items: [
          '**مناسب:** لأصحاب الهواتف المدعومة الراغبين في مساعد مجاني للنموذج المدمج.',
          '**مناسب:** لمن يحب ضبط المطالبات وقراءة الشيفرة.',
          '**غير مناسب:** لمن يريد نماذج أخرى، فانظر [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Layla](/ar/power-local-llm/layla-review).',
          '**غير مناسب:** لمستخدمي iPhone أو الحاسوب، إذ يغطي [Off Grid AI](/ar/power-local-llm/off-grid-ai-review) منصات أكثر.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ماذا يعني اسم PAIOS؟',
            a: 'Personal AI Operating System. يعبّر الاسم عن طموح المطوّر، لكنه اليوم تطبيق لا نظام تشغيل.',
          },
          {
            q: 'هل يتوفر APK خارج Google Play؟',
            a: 'نعم، يتضمنه كل إصدار على GitHub. نزّله من صفحة المشروع نفسه فقط.',
          },
          {
            q: 'هل يعمل PAIOS دون إنترنت؟',
            a: 'تعمل المحادثة مع نموذج منزّل على الجهاز، أما أدوات الويب والتحديثات فتحتاج اتصالاً.',
          },
          {
            q: 'ما هواتف Gemini Nano المدعومة؟',
            a: 'لا توجد قائمة داخلية تقيّدك. إذا وفّر AI Core نموذجاً على هاتفك أمكن لـPAIOS استخدامه.',
          },
          {
            q: 'لماذا يظهر أن AI Core غير مدعوم؟',
            a: 'تشير الأسئلة الشائعة إلى قائمة الأجهزة أو قِدم AI Core أو فتح محمّل الإقلاع.',
          },
          {
            q: 'هل ما زال PAIOS مُصاناً؟',
            a: 'نعم حتى الآن: أحدث إصدار بتاريخ 18 ديسمبر 2026.',
          },
          {
            q: 'هل يمكنني استخدام PAIOS من الحاسوب؟',
            a: 'نعم، منذ الإصدار 1.9.0. فعّل الوصول عبر الشبكة للخادم المحلي، ثم صِل تطبيقاً متوافقاً مع OpenAI بعنوان الهاتف على المنفذ 11435، أو افتح واجهة الويب في المتصفح.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم النهائي',
        content: [
          'أصبح PAIOS من أكثر الطرق مفتوحة المصدر طموحاً لاستخدام Gemini Nano: دردشة وصور ولوحة مساعد وأدوات وخادم لشبكتك الخاصة في تطبيق مجاني واحد.',
          'قيوده متطلبات الجهاز وصغر النموذج وحداثة الشيفرة وسرعة تغيرها. تحقق من مفتاح التحليلات عند الإعداد.',
          'إذا كان هاتفك مؤهلاً فجرّبه بأسئلتك، وإن أردت اختيار النماذج فاختر تطبيقاً آخر.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[PAIOS (GitHub)](https://github.com/Puzzaks/PAIOS) — README والأسئلة الشائعة وخارطة الطريق والشيفرة والرخصة.',
          '[PAIOS releases](https://github.com/Puzzaks/PAIOS/releases) — ملاحظات الإصدار 1.9.1 وملف APK.',
          '[شيفرة خادم PAIOS 1.9.1](https://github.com/Puzzaks/PAIOS/blob/v1.9.1/lib/services/local_ai_server.dart) — الربط بالشبكة ونقاط الوصول.',
          '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios) — الصفحة وتاريخ التحديث والتقييم وأمان البيانات.',
          '[puzzak.page](https://puzzak.page) — موقع المطوّر.',
          '[Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) — الأجهزة المدعومة لواجهة Prompt API.',
          '[HowToMen](https://youtu.be/iY3FBMTA15A?t=831) — مقطع فيديو أشار إليه المطوّر.',
          'رد المطوّر الوارد في 5 أكتوبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) — تطبيق Google على الجهاز.',
          '[Layla](/ar/power-local-llm/layla-review) — مساعد محلي بخيارات نماذج أوسع.',
          '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل محادثة GGUF مفتوح المصدر.',
          '[Off Grid AI](/ar/power-local-llm/off-grid-ai-review) — تطبيق ذكاء اصطناعي محلي متعدد المنصات.',
          '[Local LLM Software Directory](/ar/directory) — أدوات الذكاء الاصطناعي المحلي على المنصات.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/paios-review-hero-ko.webp',
    title: 'PAIOS 리뷰: 안드로이드용 오프라인 Gemini Nano 채팅',
    seoTitle: 'PAIOS 리뷰: 안드로이드에서 Gemini Nano 오프라인 사용',
    intro: 'PAIOS(Personal AI Operating System)는 구글의 Gemini Nano로 로컬 AI와 대화하는 무료 오픈소스 안드로이드 앱입니다. 이 글은 1.9.1 버전에 필요한 휴대전화, 기기에 남는 데이터, 한계를 다룹니다. 공개 자료를 바탕으로 하며 실제 기기 시험은 하지 않았습니다.',
    metaDescription: 'PAIOS 리뷰: Gemini Nano를 쓰는 무료 안드로이드 로컬 AI 앱. 로컬 네트워크 서버와 웹 UI를 지원합니다. 버전 1.9.1의 기기, 개인정보, 한계.',
    twitterDescription: 'PAIOS 1.9.1: 이미지 입력, 어시스턴트 모드, 웹 UI, 로컬 네트워크 API를 지원하는 안드로이드 Gemini Nano 앱.',
    audience: 'Gemini Nano를 지원하는 최신 휴대전화를 가지고 있고 무료 오픈소스 로컬 AI 채팅 앱을 찾는 안드로이드 사용자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PAIOS review',
    targetKeywords: [
      'paios review',
      'paios android app',
      'gemini nano android app',
      'run gemini nano offline',
      'google ai core chat app',
      'puzzak paios',
      'open source gemini nano client',
      'offline ai chat android pixel',
    ],
    current_hardware_mentioned: [
      'Pixel 8',
      'Pixel 9',
      'Pixel 10',
      'Galaxy S24',
      'Galaxy S25',
    ],
    leadAnswerBlock: '**PAIOS는 Google AI Core를 통해 휴대전화에서 직접 실행되는 Gemini Nano용 무료 채팅 및 어시스턴트 앱입니다.** 코드는 [Unlicense](https://github.com/Puzzaks/PAIOS)로 공개되어 있습니다. 지원 기기 사용자에게 맞으며, 자신의 모델을 가져오려는 분에게는 맞지 않습니다.',
    quickAnswerTop: {
      ko: {
        question: '안드로이드 휴대전화에 PAIOS를 설치할 만합니까?',
        answer: '기기가 요건을 충족하고 클라우드 채팅 서비스 없이 구글 내장 모델을 써 보고 싶다면 시도할 만합니다.',
        bullets: [
          '최신 버전: 1.9.1, 2026년 12월 18일 공개.',
          '카메라와 갤러리 이미지를 지원합니다.',
          '어시스턴트 모드는 화면 내용을 활용할 수 있습니다.',
          '새 기능: 로컬 네트워크의 PC 앱이 휴대전화의 Gemini Nano를 사용할 수 있습니다.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'PAIOS 받기',
        anchor: 'get-it',
      },
      {
        label: 'PAIOS 한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: 'PAIOS란 무엇인가',
        anchor: 'what-is-paios',
      },
      {
        label: '시작하는 방법',
        anchor: 'how-to-get-started',
      },
      {
        label: '기능과 설정',
        anchor: 'features',
      },
      {
        label: '기기 요구 사항',
        anchor: 'requirements',
      },
      {
        label: '개인정보 보호 및 네트워크 사용',
        anchor: 'privacy',
      },
      {
        label: '개발자의 말',
        anchor: 'from-the-maker',
      },
      {
        label: '장단점: 이점과 한계',
        anchor: 'tradeoffs',
      },
      {
        label: 'PAIOS 대 대안 앱',
        anchor: 'vs-alternatives',
      },
      {
        label: 'PAIOS를 사용해야 하는 사람',
        anchor: 'who-should-use',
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
        label: '관련 읽을거리',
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
            text: '2026년 봄 버전 이후 PAIOS는 텍스트 채팅에서 이미지 입력, 도구, 로컬 네트워크 서버를 갖춘 안드로이드 어시스턴트로 발전했습니다.',
          },
          {
            type: 'plain-terms',
            text: '일부 휴대전화에 안드로이드가 이미 제공하는 소형 AI 모델을 쓰기 위한 창입니다.',
          },
        ],
        items: [
          '가격: 무료이며 퍼블릭 도메인에 가까운 매우 관대한 라이선스입니다.',
          '휴대전화: README에 따르면 Android 14 이상, RAM 8GB 이상, 잠긴 부트로더가 필요합니다.',
          '개인정보: 대화는 휴대전화에서 처리되며 분석 기능은 끌 수 있습니다.',
          '모델: 픽셀 10과 11처럼 기본 지원하는 휴대전화에서는 Gemini Nano v4가 안정 버전 모델입니다.',
          '음성: 개발자가 따로 제공하는 음성 보조 앱으로 사용합니다.',
        ],
      },
      getItPAIOS: {
        id: 'get-it',
        title: 'PAIOS 받기',
        content: [
          '**두 가지 다운로드 경로 모두 무료입니다.** Google Play는 자동 업데이트를 제공하고 GitHub에는 APK 파일이 있습니다. AI Core가 의존하므로 어느 경우든 Play 스토어가 있어야 합니다.',
          'PAIOS는 PromptQuorum의 [로컬 LLM 소프트웨어 디렉터리](/ko/directory)에도 등록되어 있습니다.',
        ],
        columns: [
          '경로',
          '받는 방법',
        ],
        rows: [
          {
            '경로': 'Google Play',
            '받는 방법': '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios)',
          },
          {
            '경로': 'GitHub APK',
            '받는 방법': '[PAIOS v1.9.1 APK](https://github.com/Puzzaks/PAIOS/releases)',
          },
          {
            '경로': '소스 코드',
            '받는 방법': '[Puzzaks/PAIOS](https://github.com/Puzzaks/PAIOS)',
          },
          {
            '경로': '개발자 웹사이트',
            '받는 방법': '[puzzak.page](https://puzzak.page)',
          },
        ],
        note: '1.1.2 미만 버전은 예전 패키지 이름을 써서 더 이상 지원되지 않습니다. 먼저 써 보려는 분을 위한 나이틀리 빌드도 배포됩니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'PAIOS 한눈에 보기',
        columns: [
          '항목',
          'PAIOS',
        ],
        rows: [
          {
            '항목': '플랫폼',
            PAIOS: 'Android 전용',
          },
          {
            '항목': '현재 버전',
            PAIOS: '1.9.1 (2026년 12월 18일)',
          },
          {
            '항목': '가격 / 라이선스',
            PAIOS: '무료 / Unlicense',
          },
          {
            '항목': '모델',
            PAIOS: '안정 버전: 픽셀 10·11은 v4, 픽셀 9는 v3. v4 미리보기는 AICore 베타로 이용',
          },
          {
            '항목': '이미지 입력',
            PAIOS: '지원: 카메라, 갤러리',
          },
          {
            '항목': '음성 입출력',
            PAIOS: '별도의 음성 보조 앱으로 지원',
          },
          {
            '항목': '로컬 네트워크 서버',
            PAIOS: '지원: OpenAI 호환 API와 웹 UI (포트 11435)',
          },
          {
            '항목': '자체 모델 파일',
            PAIOS: '불가',
          },
          {
            '항목': '앱 언어',
            PAIOS: '영어, 우크라이나어, 중국어 2종, 독일어, 튀르키예어',
          },
          {
            '항목': '미국 Play 평점',
            PAIOS: '5점 만점에 2.0, 리뷰 25개, 다운로드 5,000회 이상',
          },
        ],
        note: '버전, 언어, 기능은 프로젝트 README를 따랐고 평점은 2026년 12월 14일 미국 Google Play 페이지에서 확인했습니다. 개별 리뷰 내용은 분석하지 않았습니다.',
      },
      whatIsPAIOS: {
        id: 'what-is-paios',
        title: 'PAIOS란 무엇인가',
        content: [
          '**PAIOS는 프런트엔드입니다. 모델은 Google AI Core가 실행하고 PAIOS는 대화, 설정, 어시스턴트 기능을 제공합니다.** 개발자 Puzzak의 독립 프로젝트이며 구글과 무관하다고 밝히고 있습니다.',
          '개인 프로젝트로 시작해 처음에는 "Gemini Nano"라는 이름으로 출시했으나, 구글이 사칭을 이유로 삭제했습니다. HowToMen 방송에서 [초기 버전](https://youtu.be/iY3FBMTA15A?t=831)을 소개한 적이 있습니다.',
          'README, FAQ, 변경 기록, 로드맵, 소스 코드, 릴리스, Play 페이지를 확인했습니다. 기기에서 시험하지 않았으므로 속도와 답변 품질은 평가하지 않습니다.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하는 방법',
        content: [
          '**계정은 필요 없습니다.** 설정 마법사가 기기를 확인하고 필요하면 모델을 내려받습니다.',
        ],
        numberedItems: [
          {
            title: '휴대전화 확인',
            whyItMatters: '설치 전에 [구글의 ML Kit GenAI 지원 기기 목록](https://developers.google.com/ml-kit/genai#prompt-device)과 비교합니다.',
          },
          {
            title: 'PAIOS 설치',
            whyItMatters: 'Google Play 또는 GitHub의 APK를 사용합니다.',
          },
          {
            title: '모델 내려받기',
            whyItMatters: '모델 파일은 AI Core가 관리하고 PAIOS는 진행 상황을 보여 줍니다.',
          },
          {
            title: '선택: 어시스턴트로 지정',
            whyItMatters: '안드로이드 기본 디지털 어시스턴트로 지정하면 다른 앱 위에서 열 수 있습니다.',
          },
        ],
      },
      features: {
        id: 'features',
        title: '기능과 설정',
        content: [
          '**이제 앱은 채팅 이상의 일을 합니다.** 아래 내용은 모두 프로젝트의 README와 변경 기록에 근거합니다.',
        ],
        items: [
          '**대화와 프롬프트.** 여러 대화, 보관함, 사용자 지시, 대화별 온도와 토큰 한도, Markdown 가져오기와 내보내기.',
          '**이미지.** 사진을 첨부해 질문합니다.',
          '**어시스턴트 모드.** 질문할 때 화면 캡처와 텍스트를 읽는 떠 있는 창입니다.',
          '**모델 전환.** Stable과 Preview 채널이 있습니다. 구글의 기기 목록은 픽셀 10과 11을 Gemini Nano 4로 분류하므로 이 기기에서는 v4가 안정 버전이며, 픽셀 9는 v3로 표시됩니다. AICore 베타에 등록한 다른 지원 기기에서는 v4 미리보기 버전을 써 볼 수 있습니다. 사고 모드는 v4가 필요합니다.',
          '**도구.** 기기 및 문서 도구가 내장되어 있고, Wikipedia, DuckDuckGo, 날씨 검색은 선택 사항이며 기본적으로 꺼져 있습니다.',
          '**확장.** 호환 앱이 기기 안에서 PAIOS에 도구를 제공할 수 있습니다.',
          '**로컬 AI 서버와 웹 UI.** 버전 1.9.0부터 휴대전화가 포트 11435에서 OpenAI 호환 API를 제공할 수 있어, PC의 앱이 다른 모델처럼 Gemini Nano를 사용할 수 있습니다. http://<휴대전화 IP>:11435/ 의 브라우저 화면에서 채팅을 그대로 볼 수 있습니다. 로컬 네트워크 접속은 직접 켜야 합니다.',
          '**음성.** 개발자의 음성 보조 앱을 설치하면 음성 입력과 읽어주기가 작동합니다.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '기기 요구 사항',
        content: [
          '**README는 Android 14 이상, RAM 8GB 이상, 잠긴 부트로더, Google AI Core를 요구합니다.**',
          '예시로 Pixel 8, 9, 10과 Galaxy S24, Z6, S25, MediaTek Dimensity 9300+ 기기를 듭니다. 참고용일 뿐이며 어떤 휴대전화에 어떤 모델을 배포할지는 구글이 정하므로 구글의 목록이 기준입니다.',
          '답변은 원래 짧습니다. 모델의 출력 한도는 256 토큰, 생성 시간 창은 25초입니다. PAIOS는 끊긴 답변을 일정 범위에서 자동으로 이어 씁니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호 및 네트워크 사용',
        content: [
          '**프로젝트에 따르면 프롬프트, 대화, 첨부 파일은 휴대전화에서 처리됩니다.** FAQ는 이를 클라우드 AI 서버로 보내지 않는다고 설명합니다.',
          '다만 번역과 문서 업데이트, 켠 경우의 웹 도구, 충돌 보고를 포함한 분석 기능은 네트워크를 사용합니다. 저희가 읽은 1.9.1 소스 코드에서는 분석 기능이 처음부터 켜져 있습니다. 설정 화면의 스위치로 끌 수 있습니다. 릴리스 노트에 따르면 버전 1.10.3(2026년 12월 24일)부터는 동의하기 전까지 분석 기능이 꺼져 있습니다.',
          '저희가 확인했을 때 Google Play의 신고 내용은 데이터를 수집하거나 공유하지 않는다는 것이었습니다. 2026년 12월 29일 개발자가 그 뒤 목록을 수정해 텔레메트리와 충돌 보고를 반영했다고 알려 왔으며, 저희는 이를 다시 확인하지 않았습니다. 네트워크 트래픽은 검사하지 않았으니 스위치를 확인하고 필요하면 트래픽을 직접 살펴보시기 바랍니다.',
          '어시스턴트 모드에서는 안드로이드가 화면 캡처와 텍스트를 PAIOS에 넘길 수 있습니다. 둘 다 안드로이드의 디지털 어시스턴트 설정에서 끌 수 있습니다.',
          '**로컬 서버는 기본적으로 네트워크에 노출되지 않습니다.** 확인한 1.9.1 소스 코드에서는 네트워크 접속을 켜기 전까지 휴대전화 안에서만 대기하며, 비밀번호나 API 키 확인 절차는 찾지 못했습니다. 켠 뒤에는 같은 네트워크의 누구나 서버를 사용하고 웹 UI에 표시되는 채팅을 읽을 수 있다고 가정하세요. 신뢰할 수 있는 네트워크에서만 켜세요. 릴리스 노트에 따르면 버전 1.10.3(2026년 12월 24일)에서 로컬 OpenAI 호환 API에 기본적으로 필수인 API 토큰이 추가되었으며, 개발자도 2026년 12월 29일에 이를 확인했습니다. 웹 UI 로그인도 추가할 계획이며, 네트워크 접속은 계속 선택 사항으로 신뢰할 수 있는 사설 네트워크용입니다. 1.10.3 소스 코드는 읽지 않았습니다.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          '**아래 답변은 2026년 10월 5일 것으로, 버전 1.1.8을 기준으로 합니다.** 이후 릴리스가 재개되어 일부 내용은 오래되었습니다. 2026년 12월의 두 번째 연락에서 개발자는 모델 정보를 바로잡았습니다. 픽셀 10 이후처럼 기본 지원하는 휴대전화에서 Gemini Nano v4는 더 이상 미리보기가 아닙니다. 또한 웹 UI와 로컬 네트워크 접속을 갖춘 버전 1.9.1을 알려 주었습니다. 두 가지를 확인하고 이 리뷰를 업데이트했습니다.',
          '이 리뷰가 게시된 후 PAIOS를 개발한 Puzzak이 리뷰를 읽고 정정 사항과 배경 설명으로 답변했습니다. 다음 내용은 가독성을 위해 요약되어 단락으로 가볍게 재구성되었을 뿐, 개발자 본인의 말 그대로 제시되는 것이며 PromptQuorum의 독립적인 편집상의 평가가 아닙니다:',
          '"PAIOS는 제 개인 프로젝트입니다. 처음에는 플레이 스토어에 \'Gemini Nano\'라는 이름으로 출시되어 이틀 동안 존재했고, 5,000회 넘는 네이티브 설치를 기록했지만 구글이 사칭을 이유로 삭제했습니다. 그래서 패키지 이름이 바뀌었습니다.',
          'Gemini Nano만 지원하며, 당분간 다른 모델은 없을 것입니다. 아직 멀티모달은 지원하지 않습니다. 모델은 이미지를 받을 수 있지만 제가 그 기능을 구현하지 않았습니다.',
          'README가 기기에 관한 최종적인 정보원은 아닙니다. 어떤 휴대전화가 Gemini Nano를 지원하는지는 구글에 달려 있고, 저도 모를 때가 있습니다. 그래서 앱은 특정 휴대전화에 묶여 있지 않습니다. 구글만큼 자주 지원 목록을 바꿀 수는 없기 때문입니다. 픽셀 9과 10은 예시일 뿐이며, 더 많은 휴대전화가 실제로 지원합니다.',
          '앱이 작동하려면 플레이 스토어가 필요합니다. GitHub에서 설치할 수는 있지만 AI Core가 플레이 스토어를 요구하며, 개발자 인증에 관한 새로운 규정도 있습니다.',
          '저장소가 반쯤 방치되어 있다는 지적은 대부분 사실입니다. 유지 관리할 시간이 충분하지 않고, 로드맵에는 개선하거나 구현하고 싶은 항목이 많이 나열되어 있습니다.',
          '이 앱의 이전 버전은 HowToMen 에피소드에 소개된 적이 있습니다."',
        ],
        note: '— Puzzak, 개발자. 관련 링크: [Google ML Kit GenAI 문서](https://developers.google.com/ml-kit/genai#prompt-device) · [이전 버전이 소개된 HowToMen 에피소드](https://youtu.be/iY3FBMTA15A?t=831)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점: 이점과 한계',
        columns: [
          '이점',
          '실제 사용에서의 의미',
          '한계 / 유의 사항',
        ],
        rows: [
          {
            '이점': '무료 오픈소스',
            '실제 사용에서의 의미': '계정이 필요 없고 코드를 읽을 수 있습니다.',
            '한계 / 유의 사항': '사실상 1인 개발이며 10월에 시간 부족을 언급했습니다.',
          },
          {
            '이점': '관리할 모델 파일 없음',
            '실제 사용에서의 의미': 'AI Core가 Gemini Nano를 제공합니다.',
            '한계 / 유의 사항': '다른 모델은 없으며 자체 모델은 로드맵 단계입니다.',
          },
          {
            '이점': '이미지를 받는 어시스턴트',
            '실제 사용에서의 의미': '사진이나 현재 화면을 질문할 수 있습니다.',
            '한계 / 유의 사항': '화면 접근은 민감하므로 안드로이드 설정을 확인해야 합니다.',
          },
          {
            '이점': '선택형 웹 도구',
            '실제 사용에서의 의미': '소형 모델로 부족할 때 정보를 찾습니다.',
            '한계 / 유의 사항': '켜면 외부 서비스로 요청이 전송됩니다.',
          },
          {
            '이점': '잦은 릴리스',
            '실제 사용에서의 의미': '2026년 12월에 많은 수정이 있었습니다.',
            '한계 / 유의 사항': 'Play 설명은 아직 알파라고 하므로 변화가 예상됩니다.',
          },
          {
            '이점': 'PC에서도 사용',
            '실제 사용에서의 의미': '같은 네트워크의 데스크톱 앱이 휴대전화의 Gemini Nano를 사용할 수 있습니다.',
            '한계 / 유의 사항': '버전 1.9.1에는 비밀번호 확인이 없었고 1.10.3에서 기본으로 켜져 있는 API 토큰이 추가되었습니다. 신뢰할 수 있는 네트워크에서만 사용하세요.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'PAIOS 대 대안 앱',
        columns: [
          '앱',
          '플랫폼',
          '가격 및 라이선스',
          '모델 유연성',
          '핵심 차이점',
        ],
        rows: [
          {
            '앱': 'PAIOS',
            '플랫폼': 'Android',
            '가격 및 라이선스': '무료, Unlicense',
            '모델 유연성': 'AI Core의 Gemini Nano',
            '핵심 차이점': '어시스턴트 모드와 로컬 서버를 갖춘 Gemini Nano 클라이언트',
          },
          {
            '앱': '[Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)',
            '플랫폼': 'Android, iOS, macOS',
            '가격 및 라이선스': '무료, Apache 2.0',
            '모델 유연성': 'Gemma 등 목록의 모델',
            '핵심 차이점': '구글의 Gemma 모델용 자체 앱',
          },
          {
            '앱': '[Layla](/ko/power-local-llm/layla-review)',
            '플랫폼': 'Android, iOS',
            '가격 및 라이선스': '부분 유료, 비공개 소스',
            '모델 유연성': 'GGUF 및 기타 백엔드',
            '핵심 차이점': '모델 선택이 넓지만 비공개 소스',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'Android, iOS',
            '가격 및 라이선스': '무료, MIT',
            '모델 유연성': 'GGUF 다운로드',
            '핵심 차이점': '자체 엔진, 모델 파일 선택 가능',
          },
          {
            '앱': '[Off Grid AI](/ko/power-local-llm/off-grid-ai-review)',
            '플랫폼': 'Android, iOS, macOS, Windows, Linux',
            '가격 및 라이선스': '부분 유료, 모바일 MIT / 데스크톱 AGPL',
            '모델 유연성': '로컬 모델과 Ollama',
            '핵심 차이점': '데스크톱도 지원',
          },
        ],
        note: '다른 앱의 가격과 플랫폼은 바뀔 수 있으니 각 페이지를 확인하시기 바랍니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'PAIOS를 사용해야 하는 사람',
        items: [
          '**적합:** 지원 기기가 있고 내장 모델용 무료 어시스턴트를 원하는 분.',
          '**적합:** 프롬프트 조정과 코드 읽기를 좋아하는 분.',
          '**부적합:** 다른 모델을 원하면 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)나 [Layla](/ko/power-local-llm/layla-review)를 보시기 바랍니다.',
          '**부적합:** iPhone이나 PC 사용자. [Off Grid AI](/ko/power-local-llm/off-grid-ai-review)가 더 많은 플랫폼을 지원합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'PAIOS는 무슨 뜻입니까?',
            a: 'Personal AI Operating System의 약자입니다. 개발자의 목표를 담은 이름이며 지금은 운영체제가 아니라 앱입니다.',
          },
          {
            q: 'Google Play 밖에서 APK를 받을 수 있습니까?',
            a: 'GitHub의 각 릴리스에 포함되어 있습니다. 프로젝트 공식 페이지에서만 받으시기 바랍니다.',
          },
          {
            q: 'PAIOS는 오프라인에서 작동합니까?',
            a: '내려받은 모델과의 대화는 기기에서 실행됩니다. 웹 도구와 업데이트에는 연결이 필요합니다.',
          },
          {
            q: '어떤 Gemini Nano 휴대전화를 지원합니까?',
            a: '앱이 자체 목록으로 제한하지 않습니다. AI Core가 모델을 제공하면 사용할 수 있습니다.',
          },
          {
            q: 'AI Core가 지원되지 않는다고 나오는 이유는 무엇입니까?',
            a: 'FAQ는 기기 목록, 오래된 AI Core, 잠금 해제된 부트로더를 흔한 원인으로 듭니다.',
          },
          {
            q: 'PAIOS는 아직 관리되고 있습니까?',
            a: '현재로서는 그렇습니다. 최신 버전은 2026년 12월 18일에 나왔습니다.',
          },
          {
            q: 'PC에서 PAIOS를 사용할 수 있나요?',
            a: '네, 버전 1.9.0부터 가능합니다. 로컬 서버의 네트워크 접속을 켠 다음 OpenAI 호환 앱을 휴대전화 주소의 포트 11435에 연결하거나 브라우저에서 웹 UI를 여세요.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: [
          'PAIOS는 이제 Gemini Nano를 활용하는 오픈소스 방식 중에서도 야심 찬 앱입니다. 채팅, 이미지, 어시스턴트 창, 도구, 내 네트워크용 서버를 무료 앱 하나에 담았습니다.',
          '한계는 기기 요건, 작은 모델, 빠르게 바뀌는 새 코드입니다. 설정할 때 분석 스위치를 확인하시기 바랍니다.',
          '휴대전화가 조건에 맞으면 직접 질문해 보고, 모델을 고르고 싶다면 다른 앱을 선택하시기 바랍니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[PAIOS (GitHub)](https://github.com/Puzzaks/PAIOS) — README, FAQ, 로드맵, 소스 코드, 라이선스.',
          '[PAIOS releases](https://github.com/Puzzaks/PAIOS/releases) — 1.9.1 릴리스 노트와 APK.',
          '[PAIOS 1.9.1 서버 소스](https://github.com/Puzzaks/PAIOS/blob/v1.9.1/lib/services/local_ai_server.dart) — 네트워크 바인딩과 엔드포인트.',
          '[PAIOS (Google Play)](https://play.google.com/store/apps/details?id=page.puzzak.paios) — 페이지, 업데이트 날짜, 평점, 데이터 보안 신고.',
          '[puzzak.page](https://puzzak.page) — 개발자 웹사이트.',
          '[Google ML Kit GenAI](https://developers.google.com/ml-kit/genai#prompt-device) — Prompt API 지원 기기.',
          '[HowToMen](https://youtu.be/iY3FBMTA15A?t=831) — 개발자가 알려 준 영상 구간.',
          '2026년 10월 5일에 받은 개발자 답변.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review) — 구글의 온디바이스 앱.',
          '[Layla](/ko/power-local-llm/layla-review) — 모델 선택이 넓은 로컬 어시스턴트.',
          '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review) — 오픈소스 GGUF 채팅 클라이언트.',
          '[Off Grid AI](/ko/power-local-llm/off-grid-ai-review) — 크로스 플랫폼 로컬 AI 앱.',
          '[Local LLM Software Directory](/ko/directory) — 플랫폼별 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
