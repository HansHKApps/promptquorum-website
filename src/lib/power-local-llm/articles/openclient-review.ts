// OpenClient Review: Free Apple Chat App for Ollama and LiteLLM
// Slug: openclient-review
// Companion to: enchanted-review, msty-review, librechat-review-2026, best-local-llm-apps-iphone-2026
// Sources: the maker's page and privacy policy (arturocarreterocalvo.com/openclient-llm, policy and terms dated 2026-12-14), the GitHub repo
// artcc/openclient-llm (README, AGPL-3.0 licence field, Releases, contributors) and the App Store listing id6761379499 via the iTunes
// lookup API (free in US/DE/FR/JP/ES/BR/KR storefronts), first read 2026-10-24, re-read 2026-12-18. No hands-on use; the request came from the site owner and
// no maker comment exists. Last upstream update 2026-12-18 (App Store v1.8.0) => no stale warning. 9 locales.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/openclient-review-hero-en.webp',
    title: 'OpenClient Review: Free Open-Source Chat App for iPhone and Mac',
    seoTitle: 'OpenClient Review: Open-Source iOS Chat App for Ollama',
    intro:
      'OpenClient is a free, open-source chat app for iPhone, iPad and Mac from Arturo Carretero Calvo, an independent developer. Since version 1.8.0 it can run models on a compatible Apple device (Apple Intelligence or a downloaded MLX model), and it can also connect to an Ollama, LiteLLM, LM Studio or other OpenAI-compatible server that you run. This review reflects the App Store listing, the GitHub repository and the maker\'s website, privacy policy and terms.',
    metaDescription:
      'OpenClient review: a free, open-source iPhone, iPad and Mac chat app for on-device models or your own Ollama or LM Studio server. Privacy and limits.',
    twitterDescription:
      'OpenClient review: a free, open-source Apple chat app that runs models on the device or connects to your own server. What the sources confirm and what was not tested.',
    audience:
      'Apple users who want local AI on an iPhone, iPad or Mac, on the device or from their own server, and want to know what this app needs and what the sources do not confirm.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'OpenClient review',
    targetKeywords: [
      'openclient review',
      'openclient llm',
      'ollama client iphone',
      'litellm client ios',
      'native ollama app mac',
      'openai-compatible chat app iphone',
      'openclient vs enchanted',
      'openclient github',
      'ios chat app open source',
      'ollama ios app',
      'lm studio iphone client',
      'offline ai chat iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      '**OpenClient is a free, open-source chat app for iPhone, iPad and Mac that answers either with a model on a compatible Apple device or through your own Ollama, LiteLLM, LM Studio or OpenAI-compatible server.**',
    quickAnswerTop: {
      en: {
        question: 'What do I need to use OpenClient?',
        answer:
          'An Apple device on version 26.6 or later of its operating system, plus one of two things: hardware that supports Apple Intelligence or an MLX model, or a server you run. The app is free. Speed and answer quality were not tested here.',
        bullets: [
          'Free on the [App Store](https://apps.apple.com/us/app/id6761379499) for iPhone, iPad and Mac.',
          'Offline chat on compatible devices, using Apple Intelligence or a downloaded MLX model.',
          'Or connect Ollama, LiteLLM, LM Studio or another OpenAI-compatible server.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is OpenClient?', anchor: 'what-is-openclient' },
      { label: 'Get It', anchor: 'get-it' },
      {
        label: 'Running Models on the Device',
        anchor: 'on-device-models',
      },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Privacy and Network Use', anchor: 'privacy' },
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
            text: 'OpenClient is an open-source Apple-platform chat app that runs models on a compatible device or connects to a server you operate.',
          },
          {
            type: 'plain-terms',
            text: 'You install it like any app, then either download a model in the Models screen or enter your server\'s address in Settings. An on-device reply is generated on your device; a server reply depends on your server and on any cloud provider it forwards to.',
          },
        ],
        items: [
          'Maker: Arturo Carretero Calvo, an independent developer; the repository dates from 29 March 2026 and the App Store release from 8 April 2026.',
          'License: GNU AGPL v3.0, with the full source public on GitHub.',
          'Pace: the App Store shows version 1.8.0 dated 18 December 2026, and GitHub lists a Mac build 1.8.5 dated 15 December 2026, so the project is actively updated.',
          'Languages: ten interface languages, including English, German, French, Spanish, Italian, Portuguese (Portugal) and Japanese; no Chinese, Arabic or Korean interface is listed.',
        ],
      },
      overview: {
        id: 'what-is-openclient',
        title: 'What Is OpenClient?',
        content: [
          '**OpenClient is a chat app with two ways to get a reply: a model on your device, or a server whose address you enter.** The maker\'s site uses the line "Your AI, Your Way" and names Apple Intelligence and MLX for on-device use, and Ollama, LiteLLM and LM Studio for servers.',
          'The App Store title is "OpenClient: Private AI Chat" and the seller is Arturo Carretero Calvo, who also publishes the source code on GitHub. An earlier App Store version, 1.7.30, listed server connections only, so older write-ups may describe it as a server-only client.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**OpenClient installs like any Apple app: from the App Store or as a signed Mac download, without a terminal.** A server is optional on hardware that can run a model itself; otherwise set up Ollama, LM Studio or a LiteLLM proxy first and enter its address in the app\'s Settings.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          {
            'Platform': 'iPhone and iPad',
            'Where to get it': '[App Store](https://apps.apple.com/us/app/id6761379499) (free, iOS or iPadOS 26.6 or later)',
          },
          {
            'Platform': 'Mac',
            'Where to get it': '[App Store](https://apps.apple.com/us/app/id6761379499) or the signed [.dmg download](https://github.com/artcc/openclient-llm/releases) (macOS 26.6 or later)',
          },
          {
            'Platform': 'Beta',
            'Where to get it': '[TestFlight](https://testflight.apple.com/join/MDxfUnGc)',
          },
          {
            'Platform': 'Website',
            'Where to get it': '[arturocarreterocalvo.com/openclient-llm](https://www.arturocarreterocalvo.com/openclient-llm/)',
          },
          {
            'Platform': 'Privacy policy',
            'Where to get it': '[Privacy policy](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) (dated 14 December 2026)',
          },
          {
            'Platform': 'Source code',
            'Where to get it': '[GitHub](https://github.com/artcc/openclient-llm) (AGPL v3.0)',
          },
        ],
        note: 'Version reviewed: 1.8.0, with an App Store release date of 18 December 2026 (GitHub lists a Mac build 1.8.5 dated 15 December). The app is free and no feature needs a purchase. Optional support in the US store, accessed 18 December 2026: tips of $2.99, $3.99 or $8.99, or a subscription at $2.99 per month or $8.99 per year.',
      },
      onDevice: {
        id: 'on-device-models',
        title: 'Running Models on the Device',
        content: [
          '**On a compatible iPhone, iPad or Mac, OpenClient can chat offline without any server.** The developer added this in version 1.8.0.',
        ],
        items: [
          '**Two engines.** Apple Intelligence (Apple\'s built-in Foundation Models) or a downloaded MLX model on supported Apple silicon.',
          '**Setup.** Open Models and look for On Device to check compatibility and download sizes; downloads can be paused, resumed and removed without losing chats.',
          '**Choosing.** Pick an on-device model per chat or set one as the default; the app asks for confirmation before an on-device chat moves to a server model.',
          '**Tools.** Compatible models can check the date and time and use memory offline; server tools are off by default in on-device chats.',
        ],
        note: 'Model downloads come from Hugging Face and each model has its own license. Which devices can run which model depends on memory and storage; no model was run for this review.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker\'s page, the README or the App Store description.**',
        ],
        items: [
          '**Chat.** Streaming Markdown replies, a collapsible "Thinking" block for reasoning models, a system prompt and parameters per conversation, and token and cost estimates when the server returns usage data.',
          '**Attachments and media.** Photos, camera shots and PDFs for multimodal models; image generation with compatible models on your server; speech-to-text dictation and text-to-speech playback.',
          '**Tools.** An agent loop for models that support function calling, web search through your server, and MCP tools exposed by a LiteLLM backend.',
          '**Conversations.** History with search, pins and tags, branching from any message, a private session-only chat, JSON backup and export, and optional iCloud sync.',
          '**Apple integration.** Share Sheet, Shortcuts and Siri actions, a Control Center toggle, widgets and, on the Mac, a menu bar companion.',
          '**Memory and templates.** Notes you save yourself or let the model save, a user profile and reusable system-prompt templates.',
          '**Organizing.** Folders, favorite messages, a gallery of attached images and documents, and drag and drop.',
        ],
        note: 'None of these was tested for this review, and several depend on what your server supports.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**According to the privacy policy, OpenClient has no developer-operated backend for conversations, analytics, telemetry or crash reports.** On-device chats generate replies on the device; remote chats go to the server you configure. API keys and the server URL are kept in the device Keychain, and iCloud sync, if you switch it on, uses your own account.',
          'The policy, dated 14 December 2026, names the outside services: Hugging Face for model downloads (it sees your IP address and the files), whatever your server forwards to, Apple\'s speech recognition if you choose it, iCloud, the Votice feedback board, and RevenueCat for optional purchases. When configured, RevenueCat is contacted at launch even if you never buy anything, with a pseudonymous ID and technical data. If you enable server tools in an on-device chat, conversation details, queries or images may be sent to your server. Apple does not guarantee that its speech recognition runs on the device, and the Votice board may send a random persistent device identifier with technical data.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The source code is public, so the data handling can be inspected, but PromptQuorum did not read the code or monitor network traffic. If your server forwards to a cloud provider, that provider\'s policy applies to your messages.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Apple users who already run Ollama or LiteLLM** and want a native iPhone, iPad and Mac front end.',
          '**People who want to read the source** of the chat app that handles their prompts.',
          '**LiteLLM users** who want MCP tools and cost data in a mobile client.',
          '**People who want offline chat on a supported Apple device** and may add a home server later.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on quality.** On-device speed and memory use, streaming, battery use, reliability on mobile networks and answer quality were not tested.',
          '**Server compatibility.** The README says basic chat needs only model listing and chat completions; whether a given server supports every feature was not checked.',
          '**Remote-access security.** How you expose and protect your server is outside the app and was not assessed.',
          '**Long-term support.** GitHub lists a single contributor; the README links a public roadmap but the sources state no support commitment.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            'App': '[Enchanted](/power-local-llm/enchanted-review)',
            'Platforms': 'iOS, macOS',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Minimal Apple client for Ollama only',
          },
          {
            'App': '[Msty](/power-local-llm/msty-review)',
            'Platforms': 'Windows, macOS, Linux',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Desktop chat app for local and cloud models',
          },
          {
            'App': '[LibreChat](/power-local-llm/librechat-review-2026)',
            'Platforms': 'Web (self-hosted)',
            'Price / license': 'Free / MIT',
            'Key difference': 'Self-hosted multi-model chat with team features',
          },
          {
            App: '[Reins](/power-local-llm/reins-review)',
            Platforms: 'iOS, iPadOS, macOS',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Also offers on-device MLX; paid Pro tier',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use OpenClient with only a cloud API key?',
            a: 'The README says it works with any server that implements model listing and chat completions in the OpenAI-compatible format. Whether a particular cloud vendor\'s endpoint qualifies was not tested.',
          },
          {
            q: 'Is there a Windows or Android version?',
            a: 'No. The maker\'s page lists iOS, iPadOS and macOS only, and the app is written in Swift with SwiftUI.',
          },
          {
            q: 'What address do I enter in Settings?',
            a: 'For LiteLLM, your proxy\'s address on port 4000. For Ollama directly, its address on port 11434 including the /v1 path, because the app appends API paths without adding or removing /v1.',
          },
          {
            q: 'Does OpenClient work without a server?',
            a: 'Yes, on a compatible device: it uses Apple Intelligence or a downloaded MLX model. On other hardware you need a server.',
          },
          {
            q: 'What does OpenClient cost?',
            a: 'The app is free and all features are available without paying. Tips and monthly or annual support subscriptions are optional, and your model provider may charge for usage.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'OpenClient suits Apple users who want one free, open-source app for on-device chat and for their own Ollama, LM Studio or LiteLLM server. It needs version 26.6, and on-device use needs supported hardware. The sources show a feature-rich, frequently updated project, but speed, reliability and the privacy claims were not tested here. Compare [Enchanted](/power-local-llm/enchanted-review) if you only use Ollama, [Reins](/power-local-llm/reins-review) for another app with on-device models, or [Msty](/power-local-llm/msty-review) for a desktop app.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[OpenClient on the App Store](https://apps.apple.com/us/app/id6761379499) — version, update date, price, support tiers, requirements and release notes.',
          '[OpenClient website](https://www.arturocarreterocalvo.com/openclient-llm/) — on-device models, supported servers and pricing statement.',
          '[OpenClient privacy policy](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) and [terms of use](https://www.arturocarreterocalvo.com/openclient-llm/terms) — data handling, third-party services and purchases; both dated 14 December 2026.',
          '[artcc/openclient-llm on GitHub](https://github.com/artcc/openclient-llm) — README, AGPL v3.0 license, releases, roadmap link and contributor list.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Enchanted Review](/power-local-llm/enchanted-review) — a minimal macOS and iOS client for Ollama.',
          '[Msty Review](/power-local-llm/msty-review) — a cross-platform chat app for local and cloud models.',
          '[LibreChat Review](/power-local-llm/librechat-review-2026) — a self-hosted multi-model chat interface.',
          '[Reins Review](/power-local-llm/reins-review) — an iPhone, iPad and Mac app with server and on-device modes.',
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the broader iPhone roundup.',
          '[Local LLM Software Directory](/directory) — the full catalog, including OpenClient\'s entry.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'OpenClient Review: Free Open-Source Chat App for iPhone and Mac',
      description:
        'OpenClient review: a free, open-source Apple chat app that runs models on the device or connects to your own server. What the sources confirm and what was not tested.',
      url: 'https://www.promptquorum.com/power-local-llm/openclient-review',
      inLanguage: 'en',
      datePublished: '2026-10-24',
      dateModified: '2026-12-18',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'Apple users who want local AI on the device or from their own server' },
      about: [
        { '@type': 'Thing', name: 'OpenClient' },
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'LiteLLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/openclient-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'OpenClient Review', item: 'https://www.promptquorum.com/power-local-llm/openclient-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/openclient-review-hero-de.webp',
    title: 'OpenClient-Rezension: kostenlose Open-Source-Chat-App für iPhone und Mac',
    seoTitle: 'OpenClient-Rezension: Open-Source-Chat für iOS und Ollama',
    intro:
      'OpenClient ist eine kostenlose, quelloffene Chat-App für iPhone, iPad und Mac von Arturo Carretero Calvo, einem unabhängigen Entwickler. Seit Version 1.8.0 kann sie Modelle auf einem kompatiblen Apple-Gerät ausführen (Apple Intelligence oder ein heruntergeladenes MLX-Modell) und sich außerdem mit einem Ollama-, LiteLLM-, LM-Studio- oder anderen OpenAI-kompatiblen Server verbinden, den Sie selbst betreiben. Diese Rezension beruht auf dem App-Store-Eintrag, dem GitHub-Repository sowie der Website, Datenschutzerklärung und den Nutzungsbedingungen des Entwicklers.',
    metaDescription:
      'OpenClient-Rezension: kostenlose Open-Source-Chat-App für iPhone, iPad und Mac, mit Modellen auf dem Gerät oder eigenem Ollama- oder LM-Studio-Server.',
    twitterDescription:
      'OpenClient-Rezension: kostenlose, quelloffene Apple-Chat-App mit Modellen auf dem Gerät oder eigenem Server. Was die Quellen belegen und was nicht getestet wurde.',
    audience:
      'Apple-Nutzer, die lokale KI auf iPhone, iPad oder Mac wollen, auf dem Gerät oder vom eigenen Server, und wissen möchten, was die App benötigt und was die Quellen nicht belegen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'OpenClient Rezension',
    targetKeywords: [
      'openclient rezension',
      'openclient llm',
      'ollama client iphone',
      'litellm client ios',
      'native ollama app mac',
      'openai-kompatible chat app iphone',
      'openclient vs enchanted',
      'openclient',
      'open client app',
      'openclient rezension app',
      'openclient ios',
      'ollama app iphone',
      'lm studio iphone client',
      'offline ki chat iphone',
      'open source chat app ios',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      '**OpenClient ist eine kostenlose, quelloffene Chat-App für iPhone, iPad und Mac, die entweder mit einem Modell auf einem kompatiblen Apple-Gerät oder über Ihren eigenen Ollama-, LiteLLM-, LM-Studio- oder OpenAI-kompatiblen Server antwortet.**',
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich für OpenClient?',
        answer:
          'Ein Apple-Gerät mit Betriebssystemversion 26.6 oder neuer und dazu eines von beiden: Hardware, die Apple Intelligence oder ein MLX-Modell unterstützt, oder einen eigenen Server. Die App ist kostenlos. Tempo und Antwortqualität wurden hier nicht getestet.',
        bullets: [
          'Kostenlos im [App Store](https://apps.apple.com/de/app/id6761379499) für iPhone, iPad und Mac.',
          'Offline-Chat auf kompatiblen Geräten mit Apple Intelligence oder einem heruntergeladenen MLX-Modell.',
          'Oder Ollama, LiteLLM, LM Studio oder einen anderen OpenAI-kompatiblen Server verbinden.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist OpenClient?', anchor: 'what-is-openclient' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      {
        label: 'Modelle auf dem Gerät ausführen',
        anchor: 'on-device-models',
      },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Datenschutz und Netzwerknutzung', anchor: 'privacy' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenClient ist eine quelloffene Chat-App für Apple-Plattformen, die Modelle auf einem kompatiblen Gerät ausführt oder sich mit einem von Ihnen betriebenen Server verbindet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App wie jede andere und laden dann entweder unter „Modelle“ ein Modell herunter oder tragen in den Einstellungen die Adresse Ihres Servers ein. Antworten auf dem Gerät entstehen dort; bei Serverantworten kommt es auf Ihren Server und jeden Cloud-Anbieter an, an den er weiterleitet.',
          },
        ],
        items: [
          'Entwickler: Arturo Carretero Calvo, ein unabhängiger Entwickler; das Repository stammt vom 29. März 2026, die Veröffentlichung im App Store vom 8. April 2026.',
          'Lizenz: GNU AGPL v3.0, der vollständige Quellcode ist auf GitHub öffentlich.',
          'Update-Rhythmus: Der App Store zeigt Version 1.8.0 vom 18. Dezember 2026, GitHub führt einen Mac-Build 1.8.5 vom 15. Dezember 2026; das Projekt wird also aktiv gepflegt.',
          'Sprachen: zehn Oberflächensprachen, darunter Englisch, Deutsch, Französisch, Spanisch, Italienisch, Portugiesisch (Portugal) und Japanisch; Chinesisch, Arabisch und Koreanisch sind nicht aufgeführt.',
        ],
      },
      overview: {
        id: 'what-is-openclient',
        title: 'Was ist OpenClient?',
        content: [
          '**OpenClient ist eine Chat-App mit zwei Wegen zur Antwort: ein Modell auf Ihrem Gerät oder ein Server, dessen Adresse Sie eintragen.** Die Website des Entwicklers wirbt mit „Your AI, Your Way“ und nennt Apple Intelligence und MLX für das Gerät sowie Ollama, LiteLLM und LM Studio für Server.',
          'Im App Store heißt die App „OpenClient: Private AI Chat“; Verkäufer ist Arturo Carretero Calvo, der auch den Quellcode auf GitHub veröffentlicht. Die frühere App-Store-Version 1.7.30 nannte nur Serververbindungen, ältere Beschreibungen stellen sie daher als reinen Server-Client dar.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**OpenClient wird wie jede Apple-App installiert: aus dem App Store oder als signierter Mac-Download, ohne Terminal.** Auf Hardware, die selbst ein Modell ausführen kann, ist ein Server optional; sonst richten Sie zuerst Ollama, LM Studio oder einen LiteLLM-Proxy ein und tragen dessen Adresse in den Einstellungen ein.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            'Plattform': 'iPhone und iPad',
            'Bezugsquelle': '[App Store](https://apps.apple.com/de/app/id6761379499) (kostenlos, iOS oder iPadOS 26.6 oder neuer)',
          },
          {
            'Plattform': 'Mac',
            'Bezugsquelle': '[App Store](https://apps.apple.com/de/app/id6761379499) oder der signierte [.dmg-Download](https://github.com/artcc/openclient-llm/releases) (macOS 26.6 oder neuer)',
          },
          {
            'Plattform': 'Beta',
            'Bezugsquelle': '[TestFlight](https://testflight.apple.com/join/MDxfUnGc)',
          },
          {
            'Plattform': 'Website',
            'Bezugsquelle': '[arturocarreterocalvo.com/openclient-llm](https://www.arturocarreterocalvo.com/openclient-llm/)',
          },
          {
            'Plattform': 'Datenschutzerklärung',
            'Bezugsquelle': '[Datenschutzerklärung](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) (Stand 14. Dezember 2026)',
          },
          {
            'Plattform': 'Quellcode',
            'Bezugsquelle': '[GitHub](https://github.com/artcc/openclient-llm) (AGPL v3.0)',
          },
        ],
        note: 'Geprüfte Version: 1.8.0, laut App Store am 18. Dezember 2026 aktualisiert (GitHub führt einen Mac-Build 1.8.5 vom 15. Dezember). Die App ist kostenlos und keine Funktion erfordert einen Kauf. Freiwillige Unterstützung im deutschen Store, geprüft am 18. Dezember 2026: Trinkgelder von 2,99 €, 4,99 € oder 9,99 € oder ein Abo für 2,99 € pro Monat oder 9,99 € pro Jahr.',
      },
      onDevice: {
        id: 'on-device-models',
        title: 'Modelle auf dem Gerät ausführen',
        content: [
          '**Auf einem kompatiblen iPhone, iPad oder Mac kann OpenClient offline ohne Server chatten.** Der Entwickler hat das in Version 1.8.0 ergänzt.',
        ],
        items: [
          '**Zwei Wege.** Apple Intelligence (die eingebauten Foundation Models von Apple) oder ein heruntergeladenes MLX-Modell auf unterstützten Apple-Chips.',
          '**Einrichtung.** Unter „Modelle“ den Bereich „Auf dem Gerät“ öffnen, um Kompatibilität und Downloadgrößen zu sehen; Downloads lassen sich pausieren, fortsetzen und entfernen, ohne Chats zu verlieren.',
          '**Auswahl.** Ein Gerätemodell je Chat wählen oder als Standard setzen; vor dem Wechsel eines Geräte-Chats auf ein Servermodell fragt die App nach.',
          '**Werkzeuge.** Kompatible Modelle können offline Datum und Uhrzeit abfragen und das Gedächtnis nutzen; Server-Werkzeuge sind in Geräte-Chats standardmäßig aus.',
        ],
        note: 'Modelle werden von Hugging Face geladen und haben jeweils eigene Lizenzen. Welches Gerät welches Modell ausführen kann, hängt von Arbeitsspeicher und Speicherplatz ab; für diese Rezension wurde kein Modell ausgeführt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder der folgenden Punkte stammt von der Seite des Entwicklers, aus der README oder aus der App-Store-Beschreibung.**',
        ],
        items: [
          '**Chat.** Gestreamte Markdown-Antworten, ein ausklappbarer „Thinking“-Block für Reasoning-Modelle, ein Systemprompt samt Parametern pro Unterhaltung sowie Token- und Kostenschätzungen, wenn der Server Nutzungsdaten liefert.',
          '**Anhänge und Medien.** Fotos, Kameraaufnahmen und PDFs für multimodale Modelle; Bildgenerierung mit kompatiblen Modellen auf Ihrem Server; Diktat per Spracherkennung und Wiedergabe per Sprachausgabe.',
          '**Werkzeuge.** Eine Agentenschleife für Modelle mit Function Calling, Websuche über Ihren Server und MCP-Werkzeuge, die ein LiteLLM-Backend bereitstellt.',
          '**Unterhaltungen.** Verlauf mit Suche, Anheften und Tags, Verzweigen ab jeder Nachricht, ein privater Chat nur für die Sitzung, JSON-Backup und -Export sowie optionale iCloud-Synchronisierung.',
          '**Apple-Integration.** Share Sheet, Kurzbefehle und Siri-Aktionen, ein Schalter im Kontrollzentrum, Widgets und auf dem Mac ein Begleiter in der Menüleiste.',
          '**Gedächtnis und Vorlagen.** Notizen, die Sie selbst speichern oder vom Modell speichern lassen, ein Nutzerprofil und wiederverwendbare Systemprompt-Vorlagen.',
          '**Organisation.** Ordner, favorisierte Nachrichten, eine Galerie angehängter Bilder und Dokumente sowie Drag-and-drop.',
        ],
        note: 'Keine dieser Funktionen wurde für diese Rezension getestet, und einige hängen davon ab, was Ihr Server unterstützt.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Laut Datenschutzerklärung hat OpenClient kein vom Entwickler betriebenes Backend für Unterhaltungen, Analysen, Telemetrie oder Absturzberichte.** Geräte-Chats erzeugen Antworten auf dem Gerät; Remote-Chats gehen an den konfigurierten Server. API-Schlüssel und Server-URL liegen im Schlüsselbund des Geräts, und die iCloud-Synchronisierung nutzt, falls aktiviert, Ihr eigenes Konto.',
          'Die Erklärung vom 14. Dezember 2026 nennt die externen Dienste: Hugging Face für Modell-Downloads (dort sind Ihre IP-Adresse und die Dateien sichtbar), alles, wohin Ihr Server weiterleitet, Apples Spracherkennung, falls Sie sie wählen, iCloud, das Feedback-Board von Votice und RevenueCat für freiwillige Käufe. Ist RevenueCat konfiguriert, wird es beim Start auch ohne Kauf kontaktiert, mit pseudonymer ID und technischen Daten. Aktivieren Sie in einem Geräte-Chat Server-Werkzeuge, können Gesprächsdetails, Suchanfragen oder Bilder an Ihren Server gesendet werden. Apple garantiert nicht, dass seine Spracherkennung auf dem Gerät läuft, und das Votice-Board kann eine zufällige dauerhafte Gerätekennung mit technischen Daten senden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Der Quellcode ist öffentlich, die Datenverarbeitung lässt sich also prüfen, doch PromptQuorum hat weder den Code gelesen noch den Netzwerkverkehr überwacht. Leitet Ihr Server an einen Cloud-Anbieter weiter, gelten für Ihre Nachrichten dessen Richtlinien.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Apple-Nutzer, die bereits Ollama oder LiteLLM betreiben** und eine native Oberfläche für iPhone, iPad und Mac wollen.',
          '**Menschen, die den Quellcode lesen möchten** der Chat-App, die ihre Prompts verarbeitet.',
          '**LiteLLM-Nutzer,** die MCP-Werkzeuge und Kostendaten in einem mobilen Client wünschen.',
          '**Wer offline auf einem unterstützten Apple-Gerät chatten will** und vielleicht später einen Heimserver ergänzt.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Praxisqualität.** Tempo und Speicherbedarf auf dem Gerät, Streaming, Akkuverbrauch, Zuverlässigkeit im Mobilfunk und Antwortqualität wurden nicht getestet.',
          '**Serverkompatibilität.** Laut README braucht ein einfacher Chat nur Modellliste und Chat-Completions; ob ein bestimmter Server jede Funktion unterstützt, wurde nicht geprüft.',
          '**Sicherheit beim Fernzugriff.** Wie Sie Ihren Server erreichbar machen und schützen, liegt außerhalb der App und wurde nicht bewertet.',
          '**Langfristige Pflege.** GitHub führt einen einzigen Mitwirkenden; die README verlinkt eine öffentliche Roadmap, eine Support-Zusage nennen die Quellen aber nicht.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            'App': '[Enchanted](/de/power-local-llm/enchanted-review)',
            'Plattformen': 'iOS, macOS',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Minimaler Apple-Client nur für Ollama',
          },
          {
            'App': '[Msty](/de/power-local-llm/msty-review)',
            'Plattformen': 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Freemium / nicht quelloffen',
            'Wesentlicher Unterschied': 'Desktop-Chat-App für lokale und Cloud-Modelle',
          },
          {
            'App': '[LibreChat](/de/power-local-llm/librechat-review-2026)',
            'Plattformen': 'Web (selbst gehostet)',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Selbst gehosteter Multi-Modell-Chat mit Teamfunktionen',
          },
          {
            App: '[Reins](/de/power-local-llm/reins-review)',
            Plattformen: 'iOS, iPadOS, macOS',
            'Preis / Lizenz': 'Freemium / proprietär',
            'Wesentlicher Unterschied': 'Auch MLX auf dem Gerät; Pro-Stufe kostet',
          },
        ],
        note: 'Details der Wettbewerber ändern sich häufig; prüfen Sie Preis, Lizenz und Plattformen jeder App im jeweiligen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich OpenClient nur mit einem Cloud-API-Schlüssel nutzen?',
            a: 'Laut README funktioniert die App mit jedem Server, der Modellliste und Chat-Completions im OpenAI-kompatiblen Format bereitstellt. Ob der Endpunkt eines bestimmten Cloud-Anbieters dazugehört, wurde nicht getestet.',
          },
          {
            q: 'Gibt es eine Windows- oder Android-Version?',
            a: 'Nein. Die Seite des Entwicklers nennt nur iOS, iPadOS und macOS, und die App ist in Swift mit SwiftUI geschrieben.',
          },
          {
            q: 'Welche Adresse trage ich in den Einstellungen ein?',
            a: 'Bei LiteLLM die Adresse Ihres Proxys auf Port 4000. Bei Ollama direkt dessen Adresse auf Port 11434 samt Pfad /v1, weil die App API-Pfade anhängt, ohne /v1 hinzuzufügen oder zu entfernen.',
          },
          {
            q: 'Funktioniert OpenClient ohne Server?',
            a: 'Ja, auf einem kompatiblen Gerät: Es nutzt Apple Intelligence oder ein heruntergeladenes MLX-Modell. Auf anderer Hardware brauchen Sie einen Server.',
          },
          {
            q: 'Was kostet OpenClient?',
            a: 'Die App ist kostenlos, alle Funktionen stehen ohne Zahlung bereit. Trinkgelder und monatliche oder jährliche Unterstützer-Abos sind freiwillig; Ihr Modellanbieter kann Nutzung berechnen.',
          },
          {
            q: 'Was tun, wenn das iPhone den Ollama-Server nicht erreicht?',
            a: 'Ollama lauscht in der Voreinstellung nur auf 127.0.0.1, Port 11434, andere Geräte kommen daher nicht durch. Setzen Sie auf dem Rechner die Umgebungsvariable OLLAMA_HOST auf 0.0.0.0:11434, starten Sie Ollama neu und tragen Sie in der App statt localhost die IP-Adresse des Rechners samt /v1 ein. Damit erreichen auch andere Geräte im selben Netz den Server. Die lokale API verlangt keine Anmeldung: Geben Sie den Port deshalb nicht im Router ins Internet frei, sondern nutzen Sie unterwegs ein VPN wie Tailscale.',
          },
          {
            q: 'Welche Geräte unterstützen Apple Intelligence, auch auf Deutsch?',
            a: 'Apples Supportseite (geprüft am 19. Dezember 2026) nennt unter anderem iPhone 15 Pro und 15 Pro Max, iPhone Air, iPhone 16 und neuer, iPad mini ab A17 Pro sowie iPads und Macs ab M1; Deutsch gehört zu den unterstützten Sprachen. Die Qualität deutscher Antworten wurde für diese Rezension nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'OpenClient passt zu Apple-Nutzern, die eine kostenlose, quelloffene App für Chats auf dem Gerät und mit dem eigenen Ollama-, LM-Studio- oder LiteLLM-Server wollen. Sie braucht Version 26.6, und die Nutzung auf dem Gerät setzt unterstützte Hardware voraus. Die Quellen zeigen ein funktionsreiches, häufig aktualisiertes Projekt, doch Tempo, Zuverlässigkeit und die Datenschutzangaben wurden hier nicht getestet. Vergleichen Sie [Enchanted](/de/power-local-llm/enchanted-review), wenn Sie nur Ollama nutzen, [Reins](/de/power-local-llm/reins-review) als weitere App mit Gerätemodellen oder [Msty](/de/power-local-llm/msty-review) für eine Desktop-App.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[OpenClient im App Store](https://apps.apple.com/de/app/id6761379499) — Version, Aktualisierungsdatum, Preis, Unterstützungsstufen, Anforderungen und Versionshinweise.',
          '[OpenClient-Website](https://www.arturocarreterocalvo.com/openclient-llm/) — Modelle auf dem Gerät, unterstützte Server und Preisangabe.',
          '[Datenschutzerklärung](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) und [Nutzungsbedingungen](https://www.arturocarreterocalvo.com/openclient-llm/terms) — Datenverarbeitung, Drittdienste und Käufe; beide Stand 14. Dezember 2026.',
          '[artcc/openclient-llm auf GitHub](https://github.com/artcc/openclient-llm) — README, Lizenz AGPL v3.0, Releases, Roadmap-Link und Mitwirkende.',
          '[Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) und [API-Authentifizierung](https://docs.ollama.com/api/authentication) — voreingestellte Adresse, OLLAMA_HOST und lokale API ohne Anmeldung, geprüft am 19. Dezember 2026.',
          '[Apple Support: Apple Intelligence verwenden](https://support.apple.com/de-de/121115) — unterstützte Geräte und Sprachen, geprüft am 19. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Enchanted-Rezension](/de/power-local-llm/enchanted-review) — ein minimaler macOS- und iOS-Client für Ollama.',
          '[Msty-Rezension](/de/power-local-llm/msty-review) — eine plattformübergreifende Chat-App für lokale und Cloud-Modelle.',
          '[LibreChat-Rezension](/de/power-local-llm/librechat-review-2026) — eine selbst gehostete Multi-Modell-Chat-Oberfläche.',
          '[Reins-Rezension](/de/power-local-llm/reins-review) — App für iPhone, iPad und Mac mit Server- und Gerätemodus.',
          '[Die besten lokalen LLM-Apps für das iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — der breitere iPhone-Überblick.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog samt Eintrag zu OpenClient.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/openclient-review-hero-es.webp',
    title: 'Análisis de OpenClient: app de chat open source para iPhone y Mac',
    seoTitle: 'Análisis de OpenClient: chat open source para iOS y Ollama',
    intro:
      'OpenClient es una app de chat gratuita y de código abierto para iPhone, iPad y Mac de Arturo Carretero Calvo, un desarrollador independiente. Desde la versión 1.8.0 puede ejecutar modelos en un dispositivo Apple compatible (Apple Intelligence o un modelo MLX descargado) y también conectarse a un servidor Ollama, LiteLLM, LM Studio u otro compatible con OpenAI que tú administres. Este análisis se basa en la ficha de la App Store, el repositorio de GitHub y la web, la política de privacidad y los términos del desarrollador.',
    metaDescription:
      'OpenClient: app de chat gratuita y de código abierto para iPhone, iPad y Mac, con modelos en el dispositivo o tu servidor Ollama o LM Studio.',
    twitterDescription:
      'OpenClient: app de chat gratuita y de código abierto para Apple, con modelos en el dispositivo o tu propio servidor. Qué confirman las fuentes y qué no se probó.',
    audience:
      'Usuarios de Apple que quieren IA local en iPhone, iPad o Mac, en el dispositivo o desde su propio servidor, y quieren saber qué necesita la app y qué no confirman las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de OpenClient',
    targetKeywords: [
      'análisis openclient',
      'openclient llm',
      'cliente ollama iphone',
      'cliente litellm ios',
      'app nativa ollama mac',
      'app de chat iphone compatible con openai',
      'openclient vs enchanted',
      'openclient',
      'openclient análisis',
      'openclient ios',
      'app ollama iphone',
      'cliente lm studio iphone',
      'chat ia sin conexión iphone',
      'app de chat código abierto ios',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      '**OpenClient es una app de chat gratuita y de código abierto para iPhone, iPad y Mac que responde con un modelo en un dispositivo Apple compatible o a través de tu propio servidor Ollama, LiteLLM, LM Studio o compatible con OpenAI.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para usar OpenClient?',
        answer:
          'Un dispositivo Apple con la versión 26.6 o posterior del sistema y además una de dos cosas: hardware compatible con Apple Intelligence o con un modelo MLX, o un servidor propio. La app es gratuita. Aquí no se probó la velocidad ni la calidad de las respuestas.',
        bullets: [
          'Gratis en la [App Store](https://apps.apple.com/es/app/id6761379499) para iPhone, iPad y Mac.',
          'Chat sin conexión en dispositivos compatibles, con Apple Intelligence o un modelo MLX descargado.',
          'O conecta Ollama, LiteLLM, LM Studio u otro servidor compatible con OpenAI.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es OpenClient?', anchor: 'what-is-openclient' },
      { label: 'Cómo obtenerla', anchor: 'get-it' },
      {
        label: 'Ejecutar modelos en el dispositivo',
        anchor: 'on-device-models',
      },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Privacidad y uso de la red', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenClient es una app de chat de código abierto para plataformas Apple que ejecuta modelos en un dispositivo compatible o se conecta a un servidor que tú gestionas.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas como cualquier app y después descargas un modelo en la pantalla Models o escribes la dirección de tu servidor en Ajustes. La respuesta en el dispositivo se genera allí; la del servidor depende de tu servidor y de cualquier proveedor en la nube al que reenvíe.',
          },
        ],
        items: [
          'Desarrollador: Arturo Carretero Calvo, un desarrollador independiente; el repositorio es del 29 de marzo de 2026 y la versión en la App Store, del 8 de abril de 2026.',
          'Licencia: GNU AGPL v3.0, con todo el código fuente público en GitHub.',
          'Ritmo: la App Store muestra la versión 1.8.0 con fecha 18 de diciembre de 2026 y GitHub lista una compilación Mac 1.8.5 del 15 de diciembre de 2026, así que el proyecto se actualiza activamente.',
          'Idiomas: diez idiomas de interfaz, entre ellos inglés, alemán, francés, español, italiano, portugués (Portugal) y japonés; no figuran chino, árabe ni coreano.',
        ],
      },
      overview: {
        id: 'what-is-openclient',
        title: '¿Qué es OpenClient?',
        content: [
          '**OpenClient es una app de chat con dos vías para obtener respuesta: un modelo en tu dispositivo o un servidor cuya dirección escribes.** La web del desarrollador usa el lema «Your AI, Your Way» y nombra Apple Intelligence y MLX para el dispositivo, y Ollama, LiteLLM y LM Studio como servidores.',
          'En la App Store se llama «OpenClient: Private AI Chat» y el vendedor es Arturo Carretero Calvo, que también publica el código en GitHub. La versión anterior 1.7.30 de la App Store solo mencionaba conexiones a servidores, por lo que textos antiguos la describen como un cliente solo de servidor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerla',
        content: [
          '**OpenClient se instala como cualquier app de Apple: desde la App Store o como descarga firmada para Mac, sin terminal.** En hardware capaz de ejecutar un modelo, el servidor es opcional; si no, configura primero Ollama, LM Studio o un proxy LiteLLM e introduce su dirección en los Ajustes.',
        ],
        columns: ['Plataforma', 'Dónde obtenerla'],
        rows: [
          {
            'Plataforma': 'iPhone y iPad',
            'Dónde obtenerla': '[App Store](https://apps.apple.com/es/app/id6761379499) (gratis, iOS o iPadOS 26.6 o posterior)',
          },
          {
            'Plataforma': 'Mac',
            'Dónde obtenerla': '[App Store](https://apps.apple.com/es/app/id6761379499) o la [descarga .dmg](https://github.com/artcc/openclient-llm/releases) firmada (macOS 26.6 o posterior)',
          },
          {
            'Plataforma': 'Beta',
            'Dónde obtenerla': '[TestFlight](https://testflight.apple.com/join/MDxfUnGc)',
          },
          {
            'Plataforma': 'Sitio web',
            'Dónde obtenerla': '[arturocarreterocalvo.com/openclient-llm](https://www.arturocarreterocalvo.com/openclient-llm/)',
          },
          {
            'Plataforma': 'Política de privacidad',
            'Dónde obtenerla': '[Política de privacidad](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) (con fecha 14 de diciembre de 2026)',
          },
          {
            'Plataforma': 'Código fuente',
            'Dónde obtenerla': '[GitHub](https://github.com/artcc/openclient-llm) (AGPL v3.0)',
          },
        ],
        note: 'Versión analizada: 1.8.0, actualizada según la App Store el 18 de diciembre de 2026 (GitHub lista una compilación Mac 1.8.5 del 15 de diciembre). La app es gratuita y ninguna función exige compra. Apoyo opcional en la tienda española, consultado el 18 de diciembre de 2026: propinas de 2,99 €, 4,99 € o 9,99 €, o una suscripción de 2,99 € al mes o 9,99 € al año.',
      },
      onDevice: {
        id: 'on-device-models',
        title: 'Ejecutar modelos en el dispositivo',
        content: [
          '**En un iPhone, iPad o Mac compatible, OpenClient puede chatear sin conexión y sin servidor.** El desarrollador lo añadió en la versión 1.8.0.',
        ],
        items: [
          '**Dos motores.** Apple Intelligence (los Foundation Models integrados de Apple) o un modelo MLX descargado en chips Apple compatibles.',
          '**Configuración.** Abre Models y busca On Device para ver compatibilidad y tamaños de descarga; puedes pausar, reanudar y borrar descargas sin perder chats.',
          '**Elección.** Elige un modelo del dispositivo por chat o ponlo como predeterminado; la app pide confirmación antes de pasar un chat local a un modelo de servidor.',
          '**Herramientas.** Los modelos compatibles pueden consultar fecha y hora y usar la memoria sin conexión; las herramientas del servidor vienen desactivadas en los chats del dispositivo.',
        ],
        note: 'Los modelos se descargan de Hugging Face y cada uno tiene su licencia. Qué dispositivo puede ejecutar cuál depende de la memoria y el almacenamiento; para este análisis no se ejecutó ningún modelo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todos los puntos siguientes proceden de la página del desarrollador, del README o de la descripción de la App Store.**',
        ],
        items: [
          '**Chat.** Respuestas en Markdown con streaming, un bloque «Thinking» plegable para modelos de razonamiento, prompt de sistema y parámetros por conversación, y estimaciones de tokens y coste cuando el servidor devuelve datos de uso.',
          '**Adjuntos y multimedia.** Fotos, capturas de cámara y PDF para modelos multimodales; generación de imágenes con modelos compatibles de tu servidor; dictado por voz y lectura en voz alta.',
          '**Herramientas.** Un bucle de agente para modelos con llamada a funciones, búsqueda web a través de tu servidor y herramientas MCP que expone un backend LiteLLM.',
          '**Conversaciones.** Historial con búsqueda, fijado y etiquetas, ramificación desde cualquier mensaje, un chat privado solo de sesión, copia y exportación en JSON y sincronización opcional con iCloud.',
          '**Integración con Apple.** Hoja de compartir, acciones de Atajos y Siri, un control en el Centro de control, widgets y, en el Mac, un acompañante en la barra de menús.',
          '**Memoria y plantillas.** Notas que guardas tú o deja guardar al modelo, un perfil de usuario y plantillas reutilizables de prompt de sistema.',
          '**Organización.** Carpetas, mensajes favoritos, una galería de imágenes y documentos adjuntos, y arrastrar y soltar.',
        ],
        note: 'Ninguna de estas funciones se probó para este análisis, y varias dependen de lo que admita tu servidor.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**Según la política de privacidad, OpenClient no tiene un backend operado por el desarrollador para conversaciones, analítica, telemetría ni informes de fallos.** Los chats en el dispositivo generan allí las respuestas; los remotos van al servidor que configures. Las claves de API y la URL del servidor se guardan en el llavero del dispositivo, y la sincronización con iCloud, si la activas, usa tu propia cuenta.',
          'La política, con fecha 14 de diciembre de 2026, nombra los servicios externos: Hugging Face para descargar modelos (ve tu dirección IP y los archivos), lo que reenvíe tu servidor, el reconocimiento de voz de Apple si lo eliges, iCloud, el tablón de sugerencias Votice y RevenueCat para compras opcionales. Cuando está configurado, RevenueCat se contacta al abrir la app aunque nunca compres, con un identificador seudónimo y datos técnicos. Si activas herramientas de servidor en un chat local, pueden enviarse a tu servidor datos de la conversación, búsquedas o imágenes. Apple no garantiza que su reconocimiento de voz se ejecute en el dispositivo, y el tablón Votice puede enviar un identificador aleatorio persistente del dispositivo con datos técnicos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'El código fuente es público, así que el tratamiento de datos se puede inspeccionar, pero PromptQuorum no leyó el código ni monitorizó el tráfico de red. Si tu servidor reenvía a un proveedor en la nube, a tus mensajes se aplica la política de ese proveedor.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Apple que ya ejecutan Ollama o LiteLLM** y quieren una interfaz nativa para iPhone, iPad y Mac.',
          '**Quienes quieren leer el código fuente** de la app de chat que gestiona sus prompts.',
          '**Usuarios de LiteLLM** que quieren herramientas MCP y datos de coste en un cliente móvil.',
          '**Quien quiera chatear sin conexión en un dispositivo Apple compatible** y quizá añadir un servidor doméstico más adelante.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad en la práctica.** No se probó la velocidad ni el uso de memoria en el dispositivo, el streaming, la batería, la fiabilidad en redes móviles ni la calidad de las respuestas.',
          '**Compatibilidad con servidores.** Según el README, el chat básico solo necesita la lista de modelos y chat completions; no se comprobó si un servidor concreto admite todas las funciones.',
          '**Seguridad del acceso remoto.** Cómo expones y proteges tu servidor queda fuera de la app y no se evaluó.',
          '**Soporte a largo plazo.** GitHub lista un solo colaborador; el README enlaza una hoja de ruta pública, pero las fuentes no declaran ningún compromiso de soporte.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            'App': '[Enchanted](/es/power-local-llm/enchanted-review)',
            'Plataformas': 'iOS, macOS',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Cliente Apple mínimo solo para Ollama',
          },
          {
            'App': '[Msty](/es/power-local-llm/msty-review)',
            'Plataformas': 'Windows, macOS, Linux',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'App de chat de escritorio para modelos locales y en la nube',
          },
          {
            'App': '[LibreChat](/es/power-local-llm/librechat-review-2026)',
            'Plataformas': 'Web (autoalojado)',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat multimodelo autoalojado con funciones de equipo',
          },
          {
            App: '[Reins](/es/power-local-llm/reins-review)',
            Plataformas: 'iOS, iPadOS, macOS',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'También MLX local; nivel Pro de pago',
          },
        ],
        note: 'Los detalles de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar OpenClient solo con una clave de API en la nube?',
            a: 'El README dice que funciona con cualquier servidor que implemente la lista de modelos y chat completions en formato compatible con OpenAI. No se probó si el endpoint de un proveedor concreto en la nube cumple ese requisito.',
          },
          {
            q: '¿Hay versión para Windows o Android?',
            a: 'No. La página del desarrollador solo menciona iOS, iPadOS y macOS, y la app está escrita en Swift con SwiftUI.',
          },
          {
            q: '¿Qué dirección introduzco en Ajustes?',
            a: 'Para LiteLLM, la dirección de tu proxy en el puerto 4000. Para Ollama directamente, su dirección en el puerto 11434 con la ruta /v1, porque la app añade las rutas de la API sin agregar ni quitar /v1.',
          },
          {
            q: '¿Funciona OpenClient sin servidor?',
            a: 'Sí, en un dispositivo compatible: usa Apple Intelligence o un modelo MLX descargado. En otro hardware necesitas un servidor.',
          },
          {
            q: '¿Cuánto cuesta OpenClient?',
            a: 'La app es gratuita y todas las funciones están disponibles sin pagar. Las propinas y las suscripciones de apoyo mensuales o anuales son opcionales; tu proveedor de modelos puede cobrar por el uso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'OpenClient encaja con usuarios de Apple que quieren una sola app gratuita y de código abierto para chatear en el dispositivo y con su propio servidor Ollama, LM Studio o LiteLLM. Requiere la versión 26.6 y el uso local necesita hardware compatible. Las fuentes muestran un proyecto rico en funciones y actualizado con frecuencia, pero aquí no se probaron la velocidad, la fiabilidad ni las afirmaciones de privacidad. Compara [Enchanted](/es/power-local-llm/enchanted-review) si solo usas Ollama, [Reins](/es/power-local-llm/reins-review) como otra app con modelos en el dispositivo, o [Msty](/es/power-local-llm/msty-review) para escritorio.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[OpenClient en la App Store](https://apps.apple.com/es/app/id6761379499) — versión, fecha de actualización, precio, niveles de apoyo, requisitos y notas de versión.',
          '[Web de OpenClient](https://www.arturocarreterocalvo.com/openclient-llm/) — modelos en el dispositivo, servidores compatibles y precio.',
          '[Política de privacidad](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) y [términos de uso](https://www.arturocarreterocalvo.com/openclient-llm/terms) — tratamiento de datos, servicios de terceros y compras; ambos del 14 de diciembre de 2026.',
          '[artcc/openclient-llm en GitHub](https://github.com/artcc/openclient-llm) — README, licencia AGPL v3.0, versiones, enlace a la hoja de ruta y colaboradores.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Enchanted](/es/power-local-llm/enchanted-review) — un cliente mínimo de macOS e iOS para Ollama.',
          '[Análisis de Msty](/es/power-local-llm/msty-review) — una app de chat multiplataforma para modelos locales y en la nube.',
          '[Análisis de LibreChat](/es/power-local-llm/librechat-review-2026) — una interfaz de chat multimodelo autoalojada.',
          '[Análisis de Reins](/es/power-local-llm/reins-review) — app para iPhone, iPad y Mac con modo servidor y modo local.',
          '[Las mejores apps de LLM locales para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el repaso más amplio para iPhone.',
          '[Directorio de software de LLM locales](/es/directory) — el catálogo completo, con la ficha de OpenClient.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/openclient-review-hero-fr.webp',
    title: 'Avis OpenClient : chat open source gratuit pour iPhone et Mac',
    seoTitle: 'Avis OpenClient : chat open source pour iOS et Ollama',
    intro:
      'OpenClient est une app de chat gratuite et open source pour iPhone, iPad et Mac, développée par Arturo Carretero Calvo, un développeur indépendant. Depuis la version 1.8.0, elle peut exécuter des modèles sur un appareil Apple compatible (Apple Intelligence ou un modèle MLX téléchargé) et se connecter à un serveur Ollama, LiteLLM, LM Studio ou compatible OpenAI que vous administrez. Cet avis s’appuie sur la fiche App Store, le dépôt GitHub ainsi que le site, la politique de confidentialité et les conditions du développeur.',
    metaDescription:
      'OpenClient : app de chat gratuite et open source pour iPhone, iPad et Mac, avec modèles sur l’appareil ou votre serveur Ollama ou LM Studio.',
    twitterDescription:
      'OpenClient : app de chat Apple gratuite et open source, avec modèles sur l’appareil ou votre propre serveur. Ce que confirment les sources et ce qui n’a pas été testé.',
    audience:
      'Les utilisateurs Apple qui veulent une IA locale sur iPhone, iPad ou Mac, sur l’appareil ou depuis leur propre serveur, et savoir ce que l’app exige et ce que les sources ne confirment pas.',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis OpenClient',
    targetKeywords: [
      'avis openclient',
      'openclient llm',
      'client ollama iphone',
      'client litellm ios',
      'appli ollama native mac',
      'appli de chat iphone compatible openai',
      'openclient vs enchanted',
      'openclient',
      'openclient avis',
      'openclient ios',
      'application ollama iphone',
      'client lm studio iphone',
      'chat ia hors ligne iphone',
      'application de chat open source ios',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      '**OpenClient est une app de chat gratuite et open source pour iPhone, iPad et Mac qui répond avec un modèle sur un appareil Apple compatible ou via votre propre serveur Ollama, LiteLLM, LM Studio ou compatible OpenAI.**',
    quickAnswerTop: {
      fr: {
        question: 'Que faut-il pour utiliser OpenClient ?',
        answer:
          'Un appareil Apple en version 26.6 ou ultérieure du système et l’une des deux options : un matériel compatible avec Apple Intelligence ou un modèle MLX, ou un serveur que vous administrez. L’app est gratuite. La vitesse et la qualité des réponses n’ont pas été testées ici.',
        bullets: [
          'Gratuit sur l’[App Store](https://apps.apple.com/fr/app/id6761379499) pour iPhone, iPad et Mac.',
          'Chat hors ligne sur les appareils compatibles, avec Apple Intelligence ou un modèle MLX téléchargé.',
          'Ou connectez Ollama, LiteLLM, LM Studio ou un autre serveur compatible OpenAI.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce qu\'OpenClient ?', anchor: 'what-is-openclient' },
      { label: 'Où la télécharger', anchor: 'get-it' },
      {
        label: 'Exécuter des modèles sur l’appareil',
        anchor: 'on-device-models',
      },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Confidentialité et usage du réseau', anchor: 'privacy' },
      { label: 'À qui elle convient', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenClient est une app de chat open source pour les plateformes Apple qui exécute des modèles sur un appareil compatible ou se connecte à un serveur que vous gérez.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez comme toute app, puis vous téléchargez un modèle dans l’écran Models ou saisissez l’adresse de votre serveur dans les réglages. Une réponse locale est générée sur l’appareil ; une réponse serveur dépend de votre serveur et de tout fournisseur cloud vers lequel il transfère.',
          },
        ],
        items: [
          'Développeur : Arturo Carretero Calvo, développeur indépendant ; le dépôt date du 29 mars 2026 et la sortie sur l\'App Store du 8 avril 2026.',
          'Licence : GNU AGPL v3.0, avec tout le code source public sur GitHub.',
          'Rythme : l’App Store affiche la version 1.8.0 datée du 18 décembre 2026 et GitHub liste une version Mac 1.8.5 datée du 15 décembre 2026 ; le projet est donc activement mis à jour.',
          'Langues : dix langues d’interface, dont l’anglais, l’allemand, le français, l’espagnol, l’italien, le portugais (Portugal) et le japonais ; ni chinois, ni arabe, ni coréen ne sont indiqués.',
        ],
      },
      overview: {
        id: 'what-is-openclient',
        title: 'Qu\'est-ce qu\'OpenClient ?',
        content: [
          '**OpenClient est une app de chat avec deux façons d’obtenir une réponse : un modèle sur votre appareil ou un serveur dont vous saisissez l’adresse.** Le site du développeur reprend le slogan « Your AI, Your Way » et cite Apple Intelligence et MLX pour l’appareil, Ollama, LiteLLM et LM Studio pour les serveurs.',
          'Sur l’App Store, l’app s’appelle « OpenClient: Private AI Chat » ; le vendeur est Arturo Carretero Calvo, qui publie aussi le code sur GitHub. L’ancienne version 1.7.30 ne mentionnait que les connexions à un serveur, si bien que d’anciens articles la décrivent comme un simple client de serveur.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où la télécharger',
        content: [
          '**OpenClient s’installe comme toute app Apple : depuis l’App Store ou en téléchargement Mac signé, sans terminal.** Sur un matériel capable d’exécuter un modèle, le serveur est facultatif ; sinon, configurez d’abord Ollama, LM Studio ou un proxy LiteLLM et saisissez son adresse dans les réglages.',
        ],
        columns: ['Plateforme', 'Où la trouver'],
        rows: [
          {
            'Plateforme': 'iPhone et iPad',
            'Où la trouver': '[App Store](https://apps.apple.com/fr/app/id6761379499) (gratuit, iOS ou iPadOS 26.6 ou ultérieur)',
          },
          {
            'Plateforme': 'Mac',
            'Où la trouver': '[App Store](https://apps.apple.com/fr/app/id6761379499) ou le [téléchargement .dmg](https://github.com/artcc/openclient-llm/releases) signé (macOS 26.6 ou ultérieur)',
          },
          {
            'Plateforme': 'Bêta',
            'Où la trouver': '[TestFlight](https://testflight.apple.com/join/MDxfUnGc)',
          },
          {
            'Plateforme': 'Site web',
            'Où la trouver': '[arturocarreterocalvo.com/openclient-llm](https://www.arturocarreterocalvo.com/openclient-llm/)',
          },
          {
            'Plateforme': 'Politique de confidentialité',
            'Où la trouver': '[Politique de confidentialité](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) (datée du 14 décembre 2026)',
          },
          {
            'Plateforme': 'Code source',
            'Où la trouver': '[GitHub](https://github.com/artcc/openclient-llm) (AGPL v3.0)',
          },
        ],
        note: 'Version examinée : 1.8.0, mise à jour le 18 décembre 2026 selon l’App Store (GitHub liste une version Mac 1.8.5 du 15 décembre). L’app est gratuite et aucune fonction n’exige d’achat. Soutien facultatif sur la boutique française, relevé le 18 décembre 2026 : pourboires de 2,99 €, 4,99 € ou 9,99 €, ou abonnement à 2,99 € par mois ou 9,99 € par an.',
      },
      onDevice: {
        id: 'on-device-models',
        title: 'Exécuter des modèles sur l’appareil',
        content: [
          '**Sur un iPhone, iPad ou Mac compatible, OpenClient peut converser hors ligne sans aucun serveur.** Le développeur a ajouté cette fonction dans la version 1.8.0.',
        ],
        items: [
          '**Deux moteurs.** Apple Intelligence (les Foundation Models intégrés d’Apple) ou un modèle MLX téléchargé sur les puces Apple compatibles.',
          '**Mise en place.** Ouvrez Models puis On Device pour vérifier la compatibilité et la taille des téléchargements ; vous pouvez les suspendre, reprendre et supprimer sans perdre de discussions.',
          '**Choix.** Un modèle local par discussion ou par défaut ; l’app demande confirmation avant de faire passer une discussion locale vers un modèle de serveur.',
          '**Outils.** Les modèles compatibles peuvent consulter la date et l’heure et utiliser la mémoire hors ligne ; les outils serveur sont désactivés par défaut dans les discussions locales.',
        ],
        note: 'Les modèles viennent de Hugging Face et ont chacun leur licence. La compatibilité dépend de la mémoire et du stockage de l’appareil ; aucun modèle n’a été exécuté pour cet avis.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque élément ci-dessous provient de la page du développeur, du README ou de la description de l\'App Store.**',
        ],
        items: [
          '**Chat.** Réponses Markdown en streaming, un bloc « Thinking » repliable pour les modèles de raisonnement, un prompt système et des paramètres par conversation, et des estimations de jetons et de coût lorsque le serveur renvoie des données d\'usage.',
          '**Pièces jointes et médias.** Photos, prises de vue et PDF pour les modèles multimodaux ; génération d\'images avec des modèles compatibles de votre serveur ; dictée vocale et lecture à voix haute.',
          '**Outils.** Une boucle d\'agent pour les modèles qui gèrent l\'appel de fonctions, la recherche web via votre serveur et les outils MCP exposés par un backend LiteLLM.',
          '**Conversations.** Historique avec recherche, épingles et étiquettes, ramification à partir de n\'importe quel message, un chat privé limité à la session, sauvegarde et export JSON, et synchronisation iCloud facultative.',
          '**Intégration Apple.** Feuille de partage, actions Raccourcis et Siri, une commande du Centre de contrôle, des widgets et, sur Mac, un compagnon dans la barre des menus.',
          '**Mémoire et modèles.** Notes que vous enregistrez vous-même ou que le modèle enregistre, un profil utilisateur et des modèles de prompt système réutilisables.',
          '**Organisation.** Dossiers, messages favoris, galerie des images et documents joints, et glisser-déposer.',
        ],
        note: 'Aucune de ces fonctions n\'a été testée pour cet avis, et plusieurs dépendent de ce que gère votre serveur.',
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**Selon la politique de confidentialité, OpenClient n’a aucun backend exploité par le développeur pour les conversations, l’analyse, la télémétrie ou les rapports de plantage.** Les discussions locales génèrent les réponses sur l’appareil ; les discussions distantes vont au serveur configuré. Les clés d’API et l’URL du serveur sont conservées dans le trousseau, et la synchronisation iCloud, si vous l’activez, utilise votre compte.',
          'La politique, datée du 14 décembre 2026, nomme les services externes : Hugging Face pour télécharger les modèles (qui voit votre adresse IP et les fichiers), tout ce vers quoi votre serveur transfère, la reconnaissance vocale d’Apple si vous la choisissez, iCloud, le tableau de retours Votice et RevenueCat pour les achats facultatifs. Lorsqu’il est configuré, RevenueCat est contacté au lancement même sans aucun achat, avec un identifiant pseudonyme et des données techniques. Si vous activez des outils serveur dans une discussion locale, des détails de la conversation, des requêtes ou des images peuvent être envoyés à votre serveur. Apple ne garantit pas que sa reconnaissance vocale s’exécute sur l’appareil, et le tableau Votice peut envoyer un identifiant d’appareil aléatoire et persistant avec des données techniques.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Le code source est public, le traitement des données peut donc être inspecté, mais PromptQuorum n\'a ni lu le code ni surveillé le trafic réseau. Si votre serveur transmet à un fournisseur cloud, la politique de ce fournisseur s\'applique à vos messages.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle convient',
        items: [
          '**Utilisateurs Apple qui exploitent déjà Ollama ou LiteLLM** et veulent une interface native pour iPhone, iPad et Mac.',
          '**Ceux qui veulent lire le code source** de l\'appli de chat qui traite leurs prompts.',
          '**Utilisateurs de LiteLLM** qui veulent les outils MCP et les données de coût dans un client mobile.',
          '**Ceux qui veulent converser hors ligne sur un appareil Apple compatible** et ajouter éventuellement un serveur domestique plus tard.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Qualité à l’usage.** La vitesse et la mémoire utilisée sur l’appareil, le streaming, la batterie, la fiabilité en réseau mobile et la qualité des réponses n’ont pas été testés.',
          '**Compatibilité des serveurs.** Selon le README, un chat de base n\'exige que la liste des modèles et les chat completions ; la prise en charge de chaque fonction par un serveur donné n\'a pas été vérifiée.',
          '**Sécurité de l\'accès distant.** La manière d\'exposer et de protéger votre serveur sort du cadre de l\'appli et n\'a pas été évaluée.',
          '**Suivi à long terme.** GitHub indique un seul contributeur ; le README renvoie vers une feuille de route publique, mais les sources n’annoncent aucun engagement de support.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            'Application': '[Enchanted](/fr/power-local-llm/enchanted-review)',
            'Plateformes': 'iOS, macOS',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Client Apple minimal pour Ollama uniquement',
          },
          {
            'Application': '[Msty](/fr/power-local-llm/msty-review)',
            'Plateformes': 'Windows, macOS, Linux',
            'Prix / licence': 'Freemium / code fermé',
            'Différence clé': 'Appli de chat de bureau pour modèles locaux et cloud',
          },
          {
            'Application': '[LibreChat](/fr/power-local-llm/librechat-review-2026)',
            'Plateformes': 'Web (auto-hébergé)',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Chat multi-modèles auto-hébergé avec fonctions d\'équipe',
          },
          {
            Application: '[Reins](/fr/power-local-llm/reins-review)',
            Plateformes: 'iOS, iPadOS, macOS',
            'Prix / licence': 'Freemium / code fermé',
            'Différence clé': 'Aussi MLX sur l’appareil ; offre Pro payante',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque appli.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je utiliser OpenClient avec une simple clé d\'API cloud ?',
            a: 'Le README indique qu\'il fonctionne avec tout serveur qui propose la liste des modèles et les chat completions au format compatible OpenAI. Le fait que le point d\'accès d\'un fournisseur cloud précis convienne n\'a pas été testé.',
          },
          {
            q: 'Existe-t-il une version Windows ou Android ?',
            a: 'Non. La page du développeur ne mentionne qu\'iOS, iPadOS et macOS, et l\'appli est écrite en Swift avec SwiftUI.',
          },
          {
            q: 'Quelle adresse saisir dans les Réglages ?',
            a: 'Pour LiteLLM, l\'adresse de votre proxy sur le port 4000. Pour Ollama directement, son adresse sur le port 11434 avec le chemin /v1, car l\'appli ajoute les chemins d\'API sans ajouter ni retirer /v1.',
          },
          {
            q: 'OpenClient fonctionne-t-il sans serveur ?',
            a: 'Oui, sur un appareil compatible : il utilise Apple Intelligence ou un modèle MLX téléchargé. Sur un autre matériel, il faut un serveur.',
          },
          {
            q: 'Combien coûte OpenClient ?',
            a: 'L’app est gratuite et toutes les fonctions sont disponibles sans payer. Les pourboires et abonnements de soutien mensuels ou annuels sont facultatifs ; votre fournisseur de modèles peut facturer l’usage.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'OpenClient convient aux utilisateurs Apple qui veulent une app gratuite et open source pour converser sur l’appareil et avec leur propre serveur Ollama, LM Studio ou LiteLLM. Il faut la version 26.6, et l’usage local exige un matériel compatible. Les sources montrent un projet riche en fonctions et souvent mis à jour, mais la vitesse, la fiabilité et les promesses de confidentialité n’ont pas été testées ici. Comparez [Enchanted](/fr/power-local-llm/enchanted-review) si vous n’utilisez qu’Ollama, [Reins](/fr/power-local-llm/reins-review) comme autre app avec modèles locaux, ou [Msty](/fr/power-local-llm/msty-review) pour le bureau.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[OpenClient sur l’App Store](https://apps.apple.com/fr/app/id6761379499) — version, date de mise à jour, prix, formules de soutien, configuration requise et notes de version.',
          '[Site d’OpenClient](https://www.arturocarreterocalvo.com/openclient-llm/) — modèles sur l’appareil, serveurs pris en charge et tarification.',
          '[Politique de confidentialité](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) et [conditions d’utilisation](https://www.arturocarreterocalvo.com/openclient-llm/terms) — données, services tiers et achats ; datées du 14 décembre 2026.',
          '[artcc/openclient-llm sur GitHub](https://github.com/artcc/openclient-llm) — README, licence AGPL v3.0, versions, lien vers la feuille de route et contributeurs.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis Enchanted](/fr/power-local-llm/enchanted-review) — un client macOS et iOS minimal pour Ollama.',
          '[Avis Msty](/fr/power-local-llm/msty-review) — une appli de chat multiplateforme pour modèles locaux et cloud.',
          '[Avis LibreChat](/fr/power-local-llm/librechat-review-2026) — une interface de chat multi-modèles auto-hébergée.',
          '[Avis Reins](/fr/power-local-llm/reins-review) — app iPhone, iPad et Mac avec modes serveur et local.',
          '[Les meilleures applis de LLM locaux pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le panorama plus large pour iPhone.',
          '[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet, avec la fiche d\'OpenClient.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/openclient-review-hero-ja.webp',
    title: 'OpenClientレビュー：iPhoneとMacの無料オープンソースチャットアプリ',
    seoTitle: 'OpenClientレビュー：iOS向けOSSチャット',
    intro:
      'OpenClientは、個人開発者Arturo Carretero Calvo氏による、iPhone・iPad・Mac向けの無料オープンソースチャットアプリです。バージョン1.8.0以降、対応するApple端末上でモデル（Apple IntelligenceまたはダウンロードしたMLXモデル）を実行でき、ご自身で運用するOllama、LiteLLM、LM Studio、その他のOpenAI互換サーバーにも接続できます。本レビューはApp Storeの掲載情報、GitHubリポジトリ、開発者のサイト・プライバシーポリシー・利用規約を確認した内容に基づきます。',
    metaDescription:
      'OpenClientレビュー：端末上のモデルでも、自分のOllamaやLM Studioサーバーでも使える無料のiPhone・iPad・Mac用OSSチャットアプリ。',
    twitterDescription:
      'OpenClientレビュー：端末上のモデルか自分のサーバーにつなぐ、無料のオープンソースApple向けチャットアプリ。確認できた内容と未検証の点を整理します。',
    audience:
      'iPhone・iPad・MacでローカルAIを端末上または自分のサーバーから使いたく、アプリの要件と情報源で確認できない点を知りたいAppleユーザー向けです。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'OpenClient レビュー',
    targetKeywords: [
      'openclient レビュー',
      'openclient llm',
      'ollama クライアント iphone',
      'litellm クライアント ios',
      'ollama ネイティブアプリ mac',
      'openai互換 チャットアプリ iphone',
      'openclient vs enchanted',
      'openclient',
      'openclient ios',
      'iphone ollama アプリ',
      'lm studio iphone クライアント',
      'iphone オフライン ai チャット',
      'オープンソース チャットアプリ ios',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      '**OpenClientは、対応するApple端末上のモデル、またはご自身のOllama・LiteLLM・LM Studio・OpenAI互換サーバーを使って回答する、無料のオープンソースiPhone/iPad/Mac用チャットアプリです。**',
    quickAnswerTop: {
      ja: {
        question: 'OpenClientを使うには何が必要ですか？',
        answer:
          'OSがバージョン26.6以降のApple端末に加え、Apple IntelligenceまたはMLXモデルに対応するハードウェアか、ご自身で運用するサーバーのいずれかが必要です。アプリは無料です。速度と回答品質はここでは検証していません。',
        bullets: [
          '[App Store](https://apps.apple.com/jp/app/id6761379499)でiPhone・iPad・Mac向けに無料公開。',
          '対応端末ではApple IntelligenceまたはダウンロードしたMLXモデルでオフラインチャット。',
          'Ollama、LiteLLM、LM Studioなど OpenAI互換サーバーへの接続も可能。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'OpenClientとは?', anchor: 'what-is-openclient' },
      { label: '入手方法', anchor: 'get-it' },
      {
        label: '端末上でモデルを実行する',
        anchor: 'on-device-models',
      },
      { label: '情報源で確認できる機能', anchor: 'key-features' },
      { label: 'プライバシーとネットワーク利用', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替アプリ', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenClientは、対応端末でモデルを実行するか、ご自身で運用するサーバーに接続する、Apple向けのオープンソースチャットアプリです。',
          },
          {
            type: 'plain-terms',
            text: '通常のアプリと同じようにインストールし、「モデル」画面でモデルをダウンロードするか、設定でサーバーのアドレスを入力します。端末上の回答は端末で生成され、サーバーの回答はサーバーと、その転送先のクラウド事業者に左右されます。',
          },
        ],
        items: [
          '開発者:独立開発者のArturo Carretero Calvo氏。リポジトリは2026年3月29日、App Storeでの公開は2026年4月8日です。',
          'ライセンス:GNU AGPL v3.0で、ソースコードはすべてGitHubで公開されています。',
          '更新状況：App Storeはバージョン1.8.0（2026年12月18日付）、GitHubはMac版1.8.5（2026年12月15日付）を掲載しており、活発に更新されています。',
          '言語：英語、ドイツ語、フランス語、スペイン語、イタリア語、ポルトガル語（ポルトガル）、日本語を含む10言語。中国語・アラビア語・韓国語の表示はありません。',
        ],
      },
      overview: {
        id: 'what-is-openclient',
        title: 'OpenClientとは?',
        content: [
          '**OpenClientには回答を得る方法が2つあります。端末上のモデルか、アドレスを入力したサーバーです。** 開発者のサイトは「Your AI, Your Way」を掲げ、端末向けにApple IntelligenceとMLX、サーバー向けにOllama、LiteLLM、LM Studioを挙げています。',
          'App Storeでの名称は「OpenClient: Private AI Chat」、販売者はArturo Carretero Calvo氏で、ソースコードはGitHubで公開されています。以前のバージョン1.7.30はサーバー接続のみを案内していたため、古い記事ではサーバー専用クライアントと説明されている場合があります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**OpenClientは通常のAppleアプリと同じく、App Storeまたは署名済みのMac版ダウンロードから、ターミナルなしで導入できます。** モデルを実行できる端末ならサーバーは任意です。そうでない場合は、先にOllama、LM Studio、LiteLLMプロキシを用意し、設定にアドレスを入力してください。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': 'iPhoneとiPad',
            '入手先': '[App Store](https://apps.apple.com/jp/app/id6761379499)（無料、iOS / iPadOS 26.6以降）',
          },
          {
            'プラットフォーム': 'Mac',
            '入手先': '[App Store](https://apps.apple.com/jp/app/id6761379499)または署名済み[.dmgダウンロード](https://github.com/artcc/openclient-llm/releases)（macOS 26.6以降）',
          },
          {
            'プラットフォーム': 'ベータ版',
            '入手先': '[TestFlight](https://testflight.apple.com/join/MDxfUnGc)',
          },
          {
            'プラットフォーム': 'ウェブサイト',
            '入手先': '[arturocarreterocalvo.com/openclient-llm](https://www.arturocarreterocalvo.com/openclient-llm/)',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[プライバシーポリシー](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html)（2026年12月14日付）',
          },
          {
            'プラットフォーム': 'ソースコード',
            '入手先': '[GitHub](https://github.com/artcc/openclient-llm)(AGPL v3.0)',
          },
        ],
        note: '確認したバージョン：1.8.0（App Storeの更新日は2026年12月18日。GitHubには12月15日付のMac版1.8.5があります）。アプリは無料で、どの機能も購入を必要としません。任意の支援（日本のストア、2026年12月18日確認）：チップ¥500・¥600・¥1,500、または月額¥500／年額¥1,500のサブスクリプション。',
      },
      onDevice: {
        id: 'on-device-models',
        title: '端末上でモデルを実行する',
        content: [
          '**対応するiPhone・iPad・Macでは、サーバーなしでオフラインチャットができます。** この機能はバージョン1.8.0で追加されました。',
        ],
        items: [
          '**2つの方式。** Apple Intelligence（Apple内蔵のFoundation Models）か、対応するAppleシリコン上のダウンロードしたMLXモデル。',
          '**設定。** 「モデル」の「デバイス上」で対応状況とダウンロード容量を確認できます。チャットを失わずに一時停止、再開、削除が可能です。',
          '**選択。** チャットごとに端末モデルを選ぶか既定にできます。端末チャットをサーバーモデルに切り替える前には確認が表示されます。',
          '**ツール。** 対応モデルはオフラインで日時の確認とメモリ利用ができます。端末チャットではサーバーツールは初期状態でオフです。',
        ],
        note: 'モデルはHugging Faceからダウンロードし、それぞれ独自のライセンスがあります。どの端末でどのモデルが動くかはメモリと空き容量に依存します。本レビューではモデルを実行していません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下の項目はすべて、開発者のページ、README、App Storeの説明に基づいています。**',
        ],
        items: [
          '**チャット。** Markdown形式のストリーミング返信、推論モデル向けの折りたたみ式「Thinking」ブロック、会話ごとのシステムプロンプトとパラメータ、サーバーが使用量データを返す場合のトークン数とコストの目安。',
          '**添付とメディア。** マルチモーダルモデル向けの写真、カメラ撮影、PDF。サーバー上の対応モデルによる画像生成。音声入力と読み上げ。',
          '**ツール。** 関数呼び出しに対応するモデル向けのエージェントループ、サーバー経由のWeb検索、LiteLLMバックエンドが公開するMCPツール。',
          '**会話。** 検索・ピン留め・タグ付きの履歴、任意のメッセージからの分岐、セッション限定のプライベートチャット、JSONでのバックアップとエクスポート、任意のiCloud同期。',
          '**Appleとの連携。** 共有シート、ショートカットとSiriのアクション、コントロールセンターのスイッチ、ウィジェット、Macではメニューバーのコンパニオン。',
          '**メモリとテンプレート。** 自分で保存する、またはモデルに保存させるメモ、ユーザープロフィール、再利用できるシステムプロンプトのテンプレート。',
          '**整理。** フォルダ、お気に入りメッセージ、添付画像と書類のギャラリー、ドラッグ＆ドロップ。',
        ],
        note: 'これらの機能はいずれもこのレビューのために試していません。また、一部はサーバーが対応しているかどうかに左右されます。',
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**プライバシーポリシーによると、OpenClientには会話・分析・テレメトリ・クラッシュ報告のための開発者運営のバックエンドはありません。** 端末チャットは端末上で回答を生成し、リモートチャットは設定したサーバーに送られます。APIキーとサーバーURLは端末のキーチェーンに保存され、iCloud同期を有効にした場合はご自身のアカウントが使われます。',
          '2026年12月14日付のポリシーは外部サービスとして、モデル取得用のHugging Face（IPアドレスとファイルが分かります）、サーバーの転送先、選択した場合のApple音声認識、iCloud、フィードバック掲示板のVotice、任意購入のRevenueCatを挙げています。RevenueCatは設定されている場合、購入しなくても起動時に接続され、仮名IDと技術情報が送られます。端末チャットでサーバーツールを有効にすると、会話の内容や検索語、画像がサーバーに送られる場合があります。Appleは音声認識が端末上で実行されることを保証していません。また、Voticeの掲示板はランダムな永続的端末識別子と技術情報を送る場合があります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'ソースコードは公開されているためデータの扱いは確認できますが、PromptQuorumはコードを読んでおらず、ネットワーク通信も監視していません。サーバーがクラウド事業者に転送する場合、そのメッセージにはその事業者のポリシーが適用されます。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**すでにOllamaやLiteLLMを運用しているAppleユーザー**で、iPhone・iPad・Mac用のネイティブな画面がほしい人。',
          '**ソースコードを読みたい人。** プロンプトを扱うチャットアプリの中身を確認できます。',
          '**LiteLLMユーザー**で、MCPツールとコスト情報をモバイルクライアントで使いたい人。',
          '**対応するApple端末でオフラインチャットをしたい人**。後から自宅サーバーを追加することもできます。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実使用の品質。** 端末上の速度やメモリ使用量、ストリーミング、電池消費、モバイル回線での安定性、回答品質は検証していません。',
          '**サーバーとの互換性。** READMEによると基本のチャットにはモデル一覧とチャット補完だけが必要ですが、特定のサーバーがすべての機能に対応するかは確認していません。',
          '**リモート接続の安全性。** サーバーの公開方法と保護はアプリの範囲外であり、評価していません。',
          '**長期的なサポート。** GitHubの貢献者は1人です。READMEは公開ロードマップを案内していますが、サポートの約束は情報源にありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Enchanted](/ja/power-local-llm/enchanted-review)',
            'プラットフォーム': 'iOS、macOS',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'Ollama専用の最小限のAppleクライアント',
          },
          {
            'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
            'プラットフォーム': 'Windows、macOS、Linux',
            '価格 / ライセンス': 'フリーミアム / クローズドソース',
            '主な違い': 'ローカルとクラウドのモデル向けデスクトップチャット',
          },
          {
            'アプリ': '[LibreChat](/ja/power-local-llm/librechat-review-2026)',
            'プラットフォーム': 'Web(セルフホスト)',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'チーム機能付きのセルフホスト型マルチモデルチャット',
          },
          {
            'アプリ': '[Reins](/ja/power-local-llm/reins-review)',
            'プラットフォーム': 'iOS, iPadOS, macOS',
            '価格 / ライセンス': 'フリーミアム / 非公開ソース',
            '主な違い': '端末MLXにも対応。Proは有料',
          },
        ],
        note: '競合の情報は頻繁に変わります。各アプリの最新の価格、ライセンス、対応プラットフォームは、それぞれの掲載ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'クラウドのAPIキーだけでOpenClientを使えますか?',
            a: 'READMEによると、モデル一覧とチャット補完をOpenAI互換の形式で提供するサーバーであれば動作します。特定のクラウド事業者のエンドポイントが該当するかは検証していません。',
          },
          {
            q: 'WindowsやAndroid版はありますか?',
            a: 'ありません。開発者のページに記載があるのはiOS、iPadOS、macOSのみで、アプリはSwiftとSwiftUIで書かれています。',
          },
          {
            q: '設定にはどのアドレスを入力しますか?',
            a: 'LiteLLMの場合は、ポート4000のプロキシのアドレスです。Ollamaに直接接続する場合は、ポート11434のアドレスに/v1パスを含めます。アプリはAPIパスを追加するだけで、/v1を足したり削ったりしないためです。',
          },
          {
            q: 'OpenClientはサーバーなしで使えますか？',
            a: 'はい、対応端末ではApple IntelligenceまたはダウンロードしたMLXモデルを使えます。それ以外の端末ではサーバーが必要です。',
          },
          {
            q: 'OpenClientの料金はいくらですか？',
            a: 'アプリは無料で、支払わずに全機能を使えます。チップと月額・年額の支援サブスクリプションは任意です。モデル提供者が利用料を請求する場合があります。',
          },
          {
            q: 'iPhoneからOllamaサーバーに接続できないときは何を確認しますか？',
            a: 'Ollamaは初期設定では127.0.0.1のポート11434でのみ待ち受けるため、他の端末からは接続できません。パソコン側で環境変数OLLAMA_HOSTを0.0.0.0:11434に設定してOllamaを再起動し、アプリにはlocalhostではなくそのパソコンのIPアドレスと/v1パスを入力してください。この設定では同じネットワーク内の他の端末からも接続できます。ローカルAPIには認証がないため、ルーターのポートをインターネットに開放せず、外出先からはTailscaleなどのVPN経由が安全です。',
          },
          {
            q: 'Apple Intelligenceはどの端末と言語で使えますか？',
            a: 'Appleのサポートページ（2026年12月19日確認）は、iPhone 15 ProとPro Max、iPhone Air、iPhone 16以降、A17 Pro以降のiPad mini、M1以降のiPadとMacなどを対応端末に挙げ、対応言語には日本語が含まれます。本レビューでは日本語の回答品質は検証していません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'OpenClientは、端末上のチャットと自分のOllama・LM Studio・LiteLLMサーバーの両方を、1つの無料オープンソースアプリで使いたいAppleユーザーに向いています。バージョン26.6が必要で、端末上の利用には対応ハードウェアが要ります。情報源からは機能が豊富で更新の多いプロジェクトと分かりますが、速度・信頼性・プライバシーの主張はここでは検証していません。Ollamaだけを使うなら[Enchanted](/ja/power-local-llm/enchanted-review)、端末モデル対応の別アプリなら[Reins](/ja/power-local-llm/reins-review)、デスクトップなら[Msty](/ja/power-local-llm/msty-review)も比較してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[App StoreのOpenClient](https://apps.apple.com/jp/app/id6761379499) — バージョン、更新日、価格、支援プラン、要件、リリースノート。',
          '[OpenClient公式サイト](https://www.arturocarreterocalvo.com/openclient-llm/) — 端末上のモデル、対応サーバー、料金の説明。',
          '[プライバシーポリシー](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html)と[利用規約](https://www.arturocarreterocalvo.com/openclient-llm/terms) — データの扱い、外部サービス、購入（いずれも2026年12月14日付）。',
          '[GitHubのartcc/openclient-llm](https://github.com/artcc/openclient-llm) — README、AGPL v3.0ライセンス、リリース、ロードマップ、貢献者。',
          '[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)と[API認証の説明](https://docs.ollama.com/api/authentication) — 初期の待ち受けアドレス、OLLAMA_HOST、ローカルAPIの認証（2026年12月19日確認）。',
          '[Appleサポート：Apple Intelligenceを利用する方法](https://support.apple.com/ja-jp/121115) — 対応端末と言語（2026年12月19日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Enchantedレビュー](/ja/power-local-llm/enchanted-review) — Ollama向けの最小限のmacOS・iOSクライアント。',
          '[Mstyレビュー](/ja/power-local-llm/msty-review) — ローカルとクラウドのモデル向けのクロスプラットフォームのチャットアプリ。',
          '[LibreChatレビュー](/ja/power-local-llm/librechat-review-2026) — セルフホスト型のマルチモデルチャット画面。',
          '[Reinsレビュー](/ja/power-local-llm/reins-review) — サーバーと端末の両モードを持つiPhone・iPad・Mac向けアプリ。',
          '[2026年版 iPhone向けローカルLLMアプリ ベスト](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone向けのより広い比較。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — OpenClientの掲載を含む全カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/openclient-review-hero-pt.webp',
    title: 'Análise do OpenClient: app de chat open source para iPhone e Mac',
    seoTitle: 'Análise do OpenClient: chat open source para iOS e Ollama',
    intro:
      'O OpenClient é um app de chat gratuito e de código aberto para iPhone, iPad e Mac, de Arturo Carretero Calvo, um desenvolvedor independente. Desde a versão 1.8.0, ele pode executar modelos em um aparelho Apple compatível (Apple Intelligence ou um modelo MLX baixado) e também se conectar a um servidor Ollama, LiteLLM, LM Studio ou outro compatível com OpenAI que você administra. Esta análise se baseia na página da App Store, no repositório do GitHub e no site, na política de privacidade e nos termos do desenvolvedor.',
    metaDescription:
      'OpenClient: app de chat grátis e de código aberto para iPhone, iPad e Mac, com modelos no aparelho ou no seu servidor Ollama ou LM Studio. Veja limites.',
    twitterDescription:
      'OpenClient: app de chat gratuito e de código aberto para Apple, com modelos no aparelho ou no seu servidor. O que as fontes confirmam e o que não foi testado.',
    audience:
      'Usuários Apple que querem IA local no iPhone, iPad ou Mac, no aparelho ou no próprio servidor, e querem saber do que o app precisa e o que as fontes não confirmam.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do OpenClient',
    targetKeywords: [
      'análise openclient',
      'openclient llm',
      'cliente ollama iphone',
      'cliente litellm ios',
      'app nativo ollama mac',
      'app de chat iphone compatível com openai',
      'openclient vs enchanted',
      'openclient',
      'openclient análise',
      'openclient ios',
      'app ollama iphone',
      'cliente lm studio iphone',
      'chat de ia offline iphone',
      'app de chat código aberto ios',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      '**O OpenClient é um app de chat gratuito e de código aberto para iPhone, iPad e Mac que responde com um modelo em um aparelho Apple compatível ou pelo seu servidor Ollama, LiteLLM, LM Studio ou compatível com OpenAI.**',
    quickAnswerTop: {
      pt: {
        question: 'Do que preciso para usar o OpenClient?',
        answer:
          'Um aparelho Apple com a versão 26.6 ou posterior do sistema e uma das duas opções: hardware compatível com Apple Intelligence ou com um modelo MLX, ou um servidor próprio. O app é gratuito. Velocidade e qualidade das respostas não foram testadas aqui.',
        bullets: [
          'Grátis na [App Store](https://apps.apple.com/br/app/id6761379499) para iPhone, iPad e Mac.',
          'Chat offline em aparelhos compatíveis, com Apple Intelligence ou um modelo MLX baixado.',
          'Ou conecte Ollama, LiteLLM, LM Studio ou outro servidor compatível com OpenAI.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o OpenClient?', anchor: 'what-is-openclient' },
      { label: 'Como obter', anchor: 'get-it' },
      {
        label: 'Rodar modelos no aparelho',
        anchor: 'on-device-models',
      },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Privacidade e uso da rede', anchor: 'privacy' },
      { label: 'Para quem é indicado', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O OpenClient é um app de chat de código aberto para plataformas Apple que executa modelos em um aparelho compatível ou se conecta a um servidor que você opera.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala como qualquer app e depois baixa um modelo na tela Models ou informa o endereço do seu servidor nos Ajustes. A resposta local é gerada no aparelho; a do servidor depende do seu servidor e de qualquer provedor de nuvem para o qual ele repasse.',
          },
        ],
        items: [
          'Desenvolvedor: Arturo Carretero Calvo, um desenvolvedor independente; o repositório é de 29 de março de 2026 e o lançamento na App Store, de 8 de abril de 2026.',
          'Licença: GNU AGPL v3.0, com todo o código-fonte público no GitHub.',
          'Ritmo: a App Store mostra a versão 1.8.0 com data de 18 de dezembro de 2026 e o GitHub lista uma build para Mac 1.8.5 de 15 de dezembro de 2026, então o projeto é atualizado ativamente.',
          'Idiomas: dez idiomas de interface, entre eles inglês, alemão, francês, espanhol, italiano, português (Portugal) e japonês; não há chinês, árabe nem coreano listados.',
        ],
      },
      overview: {
        id: 'what-is-openclient',
        title: 'O que é o OpenClient?',
        content: [
          '**O OpenClient é um app de chat com dois caminhos para a resposta: um modelo no seu aparelho ou um servidor cujo endereço você informa.** O site do desenvolvedor usa o lema “Your AI, Your Way” e cita Apple Intelligence e MLX para o aparelho, e Ollama, LiteLLM e LM Studio para servidores.',
          'Na App Store o app se chama “OpenClient: Private AI Chat” e o vendedor é Arturo Carretero Calvo, que também publica o código no GitHub. A versão anterior 1.7.30 citava apenas conexões com servidores, por isso textos antigos o descrevem como um cliente só de servidor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O OpenClient se instala como qualquer app Apple: pela App Store ou por um download assinado para Mac, sem terminal.** Em hardware capaz de rodar um modelo, o servidor é opcional; caso contrário, configure antes o Ollama, o LM Studio ou um proxy LiteLLM e informe o endereço nos Ajustes.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            'Plataforma': 'iPhone e iPad',
            'Onde obter': '[App Store](https://apps.apple.com/br/app/id6761379499) (grátis, iOS ou iPadOS 26.6 ou posterior)',
          },
          {
            'Plataforma': 'Mac',
            'Onde obter': '[App Store](https://apps.apple.com/br/app/id6761379499) ou o [download .dmg](https://github.com/artcc/openclient-llm/releases) assinado (macOS 26.6 ou posterior)',
          },
          {
            'Plataforma': 'Beta',
            'Onde obter': '[TestFlight](https://testflight.apple.com/join/MDxfUnGc)',
          },
          {
            'Plataforma': 'Site',
            'Onde obter': '[arturocarreterocalvo.com/openclient-llm](https://www.arturocarreterocalvo.com/openclient-llm/)',
          },
          {
            'Plataforma': 'Política de privacidade',
            'Onde obter': '[Política de privacidade](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) (datada de 14 de dezembro de 2026)',
          },
          {
            'Plataforma': 'Código-fonte',
            'Onde obter': '[GitHub](https://github.com/artcc/openclient-llm) (AGPL v3.0)',
          },
        ],
        note: 'Versão analisada: 1.8.0, atualizada segundo a App Store em 18 de dezembro de 2026 (o GitHub lista uma build para Mac 1.8.5 de 15 de dezembro). O app é gratuito e nenhum recurso exige compra. Apoio opcional na loja brasileira, consultado em 18 de dezembro de 2026: gorjetas de R$ 19,90, R$ 24,90 ou R$ 59,90, ou assinatura de R$ 19,90 por mês ou R$ 59,90 por ano.',
      },
      onDevice: {
        id: 'on-device-models',
        title: 'Rodar modelos no aparelho',
        content: [
          '**Em um iPhone, iPad ou Mac compatível, o OpenClient pode conversar offline, sem servidor.** O desenvolvedor adicionou isso na versão 1.8.0.',
        ],
        items: [
          '**Dois motores.** Apple Intelligence (os Foundation Models integrados da Apple) ou um modelo MLX baixado em chips Apple compatíveis.',
          '**Configuração.** Abra Models e procure On Device para ver compatibilidade e tamanhos de download; é possível pausar, retomar e remover downloads sem perder conversas.',
          '**Escolha.** Selecione um modelo local por conversa ou defina como padrão; o app pede confirmação antes de levar uma conversa local para um modelo de servidor.',
          '**Ferramentas.** Modelos compatíveis podem consultar data e hora e usar a memória offline; ferramentas de servidor vêm desligadas nas conversas locais.',
        ],
        note: 'Os modelos vêm do Hugging Face e cada um tem sua licença. Qual aparelho roda qual modelo depende de memória e armazenamento; nenhum modelo foi executado para esta análise.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem da página do desenvolvedor, do README ou da descrição da App Store.**',
        ],
        items: [
          '**Chat.** Respostas em Markdown com streaming, um bloco "Thinking" recolhível para modelos de raciocínio, prompt de sistema e parâmetros por conversa, e estimativas de tokens e custo quando o servidor devolve dados de uso.',
          '**Anexos e mídia.** Fotos, capturas da câmera e PDFs para modelos multimodais; geração de imagens com modelos compatíveis no seu servidor; ditado por voz e leitura em voz alta.',
          '**Ferramentas.** Um ciclo de agente para modelos com chamada de funções, busca na web pelo seu servidor e ferramentas MCP expostas por um backend LiteLLM.',
          '**Conversas.** Histórico com busca, fixação e tags, ramificação a partir de qualquer mensagem, um chat privado só da sessão, backup e exportação em JSON e sincronização opcional com o iCloud.',
          '**Integração com a Apple.** Folha de compartilhamento, ações de Atalhos e Siri, um controle na Central de Controle, widgets e, no Mac, um acompanhante na barra de menus.',
          '**Memória e modelos.** Notas que você salva ou deixa o modelo salvar, um perfil de usuário e modelos reutilizáveis de prompt de sistema.',
          '**Organização.** Pastas, mensagens favoritas, galeria de imagens e documentos anexados e arrastar e soltar.',
        ],
        note: 'Nenhum desses recursos foi testado para esta análise, e vários dependem do que o seu servidor suporta.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**Segundo a política de privacidade, o OpenClient não tem backend operado pelo desenvolvedor para conversas, análises, telemetria ou relatórios de falhas.** Conversas no aparelho geram as respostas ali; as remotas vão ao servidor configurado. Chaves de API e URL do servidor ficam no Keychain do aparelho, e a sincronização com o iCloud, se ativada, usa a sua conta.',
          'A política, datada de 14 de dezembro de 2026, nomeia os serviços externos: Hugging Face para baixar modelos (vê seu endereço IP e os arquivos), o que seu servidor repassar, o reconhecimento de fala da Apple se você escolher, o iCloud, o mural de feedback Votice e o RevenueCat para compras opcionais. Quando configurado, o RevenueCat é contatado na abertura mesmo sem compra, com um ID pseudônimo e dados técnicos. Se você ativar ferramentas de servidor em uma conversa local, detalhes da conversa, buscas ou imagens podem ser enviados ao seu servidor. A Apple não garante que o reconhecimento de fala seja executado no aparelho, e o mural Votice pode enviar um identificador aleatório persistente do aparelho com dados técnicos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O código-fonte é público, então o tratamento de dados pode ser inspecionado, mas a PromptQuorum não leu o código nem monitorou o tráfego de rede. Se o seu servidor encaminha a um provedor de nuvem, a política desse provedor se aplica às suas mensagens.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é indicado',
        items: [
          '**Usuários da Apple que já operam Ollama ou LiteLLM** e querem uma interface nativa para iPhone, iPad e Mac.',
          '**Quem quer ler o código-fonte** do app de chat que lida com os seus prompts.',
          '**Usuários de LiteLLM** que querem ferramentas MCP e dados de custo em um cliente móvel.',
          '**Quem quer conversar offline em um aparelho Apple compatível** e talvez adicionar um servidor doméstico depois.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade no uso.** Velocidade e memória no aparelho, streaming, bateria, estabilidade em redes móveis e qualidade das respostas não foram testadas.',
          '**Compatibilidade com servidores.** Segundo o README, o chat básico precisa apenas da lista de modelos e de chat completions; não foi verificado se um servidor específico suporta todos os recursos.',
          '**Segurança do acesso remoto.** Como você expõe e protege o seu servidor está fora do app e não foi avaliado.',
          '**Suporte no longo prazo.** O GitHub lista um único colaborador; o README aponta um roadmap público, mas as fontes não declaram compromisso de suporte.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            'App': '[Enchanted](/pt/power-local-llm/enchanted-review)',
            'Plataformas': 'iOS, macOS',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Cliente Apple mínimo só para Ollama',
          },
          {
            'App': '[Msty](/pt/power-local-llm/msty-review)',
            'Plataformas': 'Windows, macOS, Linux',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'App de chat para desktop com modelos locais e na nuvem',
          },
          {
            'App': '[LibreChat](/pt/power-local-llm/librechat-review-2026)',
            'Plataformas': 'Web (auto-hospedado)',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Chat multimodelo auto-hospedado com recursos de equipe',
          },
          {
            App: '[Reins](/pt/power-local-llm/reins-review)',
            Plataformas: 'iOS, iPadOS, macOS',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Também MLX local; plano Pro pago',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme o preço, a licença e as plataformas atuais na página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o OpenClient só com uma chave de API na nuvem?',
            a: 'O README diz que ele funciona com qualquer servidor que implemente a lista de modelos e chat completions no formato compatível com OpenAI. Não foi testado se o endpoint de um provedor de nuvem específico atende a esse requisito.',
          },
          {
            q: 'Existe versão para Windows ou Android?',
            a: 'Não. A página do desenvolvedor lista apenas iOS, iPadOS e macOS, e o app é escrito em Swift com SwiftUI.',
          },
          {
            q: 'Que endereço digito nos Ajustes?',
            a: 'Para o LiteLLM, o endereço do seu proxy na porta 4000. Para o Ollama diretamente, o endereço dele na porta 11434 com o caminho /v1, porque o app acrescenta os caminhos da API sem adicionar nem remover /v1.',
          },
          {
            q: 'O OpenClient funciona sem servidor?',
            a: 'Sim, em um aparelho compatível: usa Apple Intelligence ou um modelo MLX baixado. Em outro hardware, você precisa de um servidor.',
          },
          {
            q: 'Quanto custa o OpenClient?',
            a: 'O app é gratuito e todos os recursos funcionam sem pagar. Gorjetas e assinaturas de apoio mensais ou anuais são opcionais; seu provedor de modelos pode cobrar pelo uso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O OpenClient combina com usuários Apple que querem um app gratuito e de código aberto para conversar no aparelho e com o próprio servidor Ollama, LM Studio ou LiteLLM. Exige a versão 26.6, e o uso local requer hardware compatível. As fontes mostram um projeto cheio de recursos e atualizado com frequência, mas velocidade, confiabilidade e as promessas de privacidade não foram testadas aqui. Compare o [Enchanted](/pt/power-local-llm/enchanted-review) se você usa apenas Ollama, o [Reins](/pt/power-local-llm/reins-review) como outro app com modelos locais, ou o [Msty](/pt/power-local-llm/msty-review) para desktop.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[OpenClient na App Store](https://apps.apple.com/br/app/id6761379499) — versão, data de atualização, preço, níveis de apoio, requisitos e notas da versão.',
          '[Site do OpenClient](https://www.arturocarreterocalvo.com/openclient-llm/) — modelos no aparelho, servidores compatíveis e preço.',
          '[Política de privacidade](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) e [termos de uso](https://www.arturocarreterocalvo.com/openclient-llm/terms) — dados, serviços de terceiros e compras; ambos de 14 de dezembro de 2026.',
          '[artcc/openclient-llm no GitHub](https://github.com/artcc/openclient-llm) — README, licença AGPL v3.0, releases, link do roadmap e colaboradores.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Enchanted](/pt/power-local-llm/enchanted-review) — um cliente mínimo de macOS e iOS para Ollama.',
          '[Análise do Msty](/pt/power-local-llm/msty-review) — um app de chat multiplataforma para modelos locais e na nuvem.',
          '[Análise do LibreChat](/pt/power-local-llm/librechat-review-2026) — uma interface de chat multimodelo auto-hospedada.',
          '[Análise do Reins](/pt/power-local-llm/reins-review) — app para iPhone, iPad e Mac com modo servidor e modo local.',
          '[Melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama mais amplo para iPhone.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo, com a página do OpenClient.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/openclient-review-hero-ar.webp',
    title: 'مراجعة OpenClient: تطبيق دردشة مجاني ومفتوح المصدر لـ iPhone وأجهزة Mac',
    seoTitle: 'مراجعة OpenClient: دردشة مفتوحة المصدر لـ iOS وOllama',
    intro:
      'OpenClient تطبيق دردشة مجاني ومفتوح المصدر لأجهزة iPhone وiPad وMac من المطوّر المستقل Arturo Carretero Calvo. منذ الإصدار 1.8.0 يمكنه تشغيل نماذج على جهاز Apple متوافق (Apple Intelligence أو نموذج MLX تنزّله)، ويمكنه أيضًا الاتصال بخادم Ollama أو LiteLLM أو LM Studio أو أي خادم متوافق مع OpenAI تديره بنفسك. تستند هذه المراجعة إلى صفحة App Store ومستودع GitHub وموقع المطوّر وسياسة الخصوصية وشروط الاستخدام، وقد رُوجعت في 18 ديسمبر 2026.',
    metaDescription:
      'مراجعة OpenClient: تطبيق دردشة مجاني ومفتوح المصدر لـ iPhone وiPad وMac بنماذج على الجهاز أو عبر خادم Ollama أو LM Studio الخاص بك.',
    twitterDescription:
      'مراجعة OpenClient: تطبيق دردشة مجاني ومفتوح المصدر لأجهزة Apple يعمل بنماذج على الجهاز أو بخادمك. ما تؤكده المصادر وما لم يُختبر.',
    audience:
      'مستخدمو Apple الذين يريدون ذكاءً اصطناعيًا محليًا على iPhone أو iPad أو Mac، على الجهاز أو من خادمهم، ويريدون معرفة متطلبات التطبيق وما لا تؤكده المصادر.',
    readTime: '7 دقائق قراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة OpenClient',
    targetKeywords: [
      'مراجعة openclient',
      'openclient llm',
      'عميل ollama لـ iphone',
      'عميل litellm لـ ios',
      'تطبيق ollama أصلي لـ mac',
      'تطبيق دردشة متوافق مع openai على iphone',
      'openclient vs enchanted',
      'openclient',
      'openclient ios',
      'تطبيق ollama للايفون',
      'عميل lm studio للايفون',
      'دردشة ذكاء اصطناعي بدون انترنت',
      'تطبيق دردشة مفتوح المصدر ios',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      '**OpenClient تطبيق دردشة مجاني ومفتوح المصدر لأجهزة iPhone وiPad وMac، يجيب بنموذج على جهاز Apple متوافق أو عبر خادم Ollama أو LiteLLM أو LM Studio أو خادم متوافق مع OpenAI تديره.**',
    quickAnswerTop: {
      ar: {
        question: 'ماذا أحتاج لاستخدام OpenClient؟',
        answer:
          'جهاز Apple بإصدار 26.6 أو أحدث من نظام التشغيل، إضافة إلى أحد أمرين: عتاد يدعم Apple Intelligence أو نموذج MLX، أو خادم تديره بنفسك. التطبيق مجاني. لم تُختبر هنا السرعة ولا جودة الإجابات.',
        bullets: [
          'مجاني على [App Store](https://apps.apple.com/sa/app/id6761379499) لأجهزة iPhone وiPad وMac.',
          'دردشة دون اتصال على الأجهزة المتوافقة باستخدام Apple Intelligence أو نموذج MLX منزَّل.',
          'أو اربط Ollama أو LiteLLM أو LM Studio أو خادمًا آخر متوافقًا مع OpenAI.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو OpenClient؟', anchor: 'what-is-openclient' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      {
        label: 'تشغيل النماذج على الجهاز',
        anchor: 'on-device-models',
      },
      { label: 'الميزات التي تؤكدها المصادر', anchor: 'key-features' },
      { label: 'الخصوصية واستخدام الشبكة', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenClient تطبيق دردشة مفتوح المصدر لمنصات Apple يشغّل النماذج على جهاز متوافق أو يتصل بخادم تديره.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته كأي تطبيق، ثم تنزّل نموذجًا من شاشة Models أو تكتب عنوان خادمك في الإعدادات. الإجابة المحلية تُولَّد على الجهاز؛ أما إجابة الخادم فتعتمد على خادمك وعلى أي مزوّد سحابي يحوّل إليه.',
          },
        ],
        items: [
          'المطوّر: أرتورو كاريتيرو كالفو، وهو مطوّر مستقل؛ أُنشئ المستودع في 29 مارس 2026 وصدر التطبيق على App Store في 8 أبريل 2026.',
          'الترخيص: GNU AGPL v3.0، مع إتاحة الشيفرة المصدرية كاملة على GitHub.',
          'وتيرة التحديث: يعرض App Store الإصدار 1.8.0 بتاريخ 18 ديسمبر 2026، ويدرج GitHub إصدار Mac رقم 1.8.5 بتاريخ 15 ديسمبر 2026، أي أن المشروع يُحدَّث بانتظام.',
          'اللغات: عشر لغات للواجهة، منها الإنجليزية والألمانية والفرنسية والإسبانية والإيطالية والبرتغالية (البرتغال) واليابانية؛ ولا تُذكر واجهة صينية أو عربية أو كورية.',
        ],
      },
      overview: {
        id: 'what-is-openclient',
        title: 'ما هو OpenClient؟',
        content: [
          '**OpenClient تطبيق دردشة بطريقتين للحصول على الإجابة: نموذج على جهازك، أو خادم تكتب عنوانه.** يستخدم موقع المطوّر عبارة «Your AI, Your Way» ويذكر Apple Intelligence وMLX للتشغيل على الجهاز، وOllama وLiteLLM وLM Studio للخوادم.',
          'اسمه في App Store هو «OpenClient: Private AI Chat» والبائع Arturo Carretero Calvo، الذي ينشر أيضًا الشيفرة على GitHub. كان الإصدار السابق 1.7.30 يذكر الاتصال بالخوادم فقط، لذا قد تصفه مقالات أقدم بأنه عميل للخوادم فقط.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت OpenClient كأي تطبيق Apple: من App Store أو بتنزيل موقَّع لـ Mac دون سطر أوامر.** الخادم اختياري على العتاد القادر على تشغيل نموذج؛ وإلا فأعدّ أولًا Ollama أو LM Studio أو وكيل LiteLLM وأدخل عنوانه في إعدادات التطبيق.',
        ],
        columns: ['المنصة', 'مكان الحصول عليه'],
        rows: [
          {
            'المنصة': 'iPhone وiPad',
            'مكان الحصول عليه': '[App Store](https://apps.apple.com/sa/app/id6761379499) (مجاني، iOS أو iPadOS 26.6 أو أحدث)',
          },
          {
            'المنصة': 'Mac',
            'مكان الحصول عليه': '[App Store](https://apps.apple.com/sa/app/id6761379499) أو [تنزيل .dmg](https://github.com/artcc/openclient-llm/releases) الموقَّع (macOS 26.6 أو أحدث)',
          },
          {
            'المنصة': 'النسخة التجريبية',
            'مكان الحصول عليه': '[TestFlight](https://testflight.apple.com/join/MDxfUnGc)',
          },
          {
            'المنصة': 'الموقع الإلكتروني',
            'مكان الحصول عليه': '[arturocarreterocalvo.com/openclient-llm](https://www.arturocarreterocalvo.com/openclient-llm/)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[سياسة الخصوصية](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) (بتاريخ 14 ديسمبر 2026)',
          },
          {
            'المنصة': 'الشيفرة المصدرية',
            'مكان الحصول عليه': '[GitHub](https://github.com/artcc/openclient-llm) (AGPL v3.0)',
          },
        ],
        note: 'الإصدار المُراجَع: 1.8.0، ويظهر في App Store محدَّثًا بتاريخ 18 ديسمبر 2026 (ويدرج GitHub إصدار Mac رقم 1.8.5 بتاريخ 15 ديسمبر). التطبيق مجاني ولا تتطلب أي ميزة شراءً. الدعم الاختياري في المتجر السعودي (رُوجع في 18 ديسمبر 2026): إكراميات بقيمة 12.99 أو 17.99 أو 39.99 ريالًا، أو اشتراك بقيمة 12.99 ريالًا شهريًا أو 39.99 ريالًا سنويًا.',
      },
      onDevice: {
        id: 'on-device-models',
        title: 'تشغيل النماذج على الجهاز',
        content: [
          '**على iPhone أو iPad أو Mac متوافق يمكن لـ OpenClient الدردشة دون اتصال ودون أي خادم.** أضاف المطوّر هذه الميزة في الإصدار 1.8.0.',
        ],
        items: [
          '**محرّكان.** Apple Intelligence (نماذج Foundation Models المدمجة من Apple) أو نموذج MLX منزَّل على رقاقات Apple المدعومة.',
          '**الإعداد.** افتح Models وابحث عن On Device لمعرفة التوافق وأحجام التنزيل؛ ويمكن إيقاف التنزيلات واستئنافها وحذفها دون فقدان المحادثات.',
          '**الاختيار.** اختر نموذجًا محليًا لكل محادثة أو اجعله الافتراضي؛ ويطلب التطبيق تأكيدًا قبل نقل محادثة محلية إلى نموذج على الخادم.',
          '**الأدوات.** تستطيع النماذج المتوافقة معرفة التاريخ والوقت واستخدام الذاكرة دون اتصال؛ وأدوات الخادم متوقفة افتراضيًا في المحادثات المحلية.',
        ],
        note: 'تُنزَّل النماذج من Hugging Face ولكل منها ترخيصه. ويعتمد ما يشغّله كل جهاز على الذاكرة ومساحة التخزين؛ ولم يُشغَّل أي نموذج لهذه المراجعة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي تؤكدها المصادر',
        content: [
          '**كل بند أدناه مصدره صفحة المطوّر أو ملف README أو وصف App Store.**',
        ],
        items: [
          '**الدردشة.** ردود Markdown متدفقة، وكتلة "Thinking" قابلة للطي لنماذج الاستدلال، وموجّه نظام ومعلمات لكل محادثة، وتقديرات للرموز والتكلفة عندما يعيد الخادم بيانات الاستخدام.',
          '**المرفقات والوسائط.** صور ولقطات كاميرا وملفات PDF للنماذج متعددة الوسائط؛ وتوليد صور بنماذج متوافقة على خادمك؛ وإملاء صوتي وقراءة بصوت عالٍ.',
          '**الأدوات.** حلقة وكيل للنماذج التي تدعم استدعاء الدوال، وبحث على الويب عبر خادمك، وأدوات MCP التي يوفرها خادم LiteLLM.',
          '**المحادثات.** سجل مع بحث وتثبيت ووسوم، والتفرع من أي رسالة، ومحادثة خاصة تقتصر على الجلسة، ونسخ احتياطي وتصدير بصيغة JSON، ومزامنة اختيارية عبر iCloud.',
          '**التكامل مع Apple.** ورقة المشاركة، وإجراءات الاختصارات وSiri، ومفتاح في مركز التحكم، وودجات، وعلى Mac مساعد في شريط القوائم.',
          '**الذاكرة والقوالب.** ملاحظات تحفظها بنفسك أو تتيح للنموذج حفظها، وملف مستخدم، وقوالب موجّه نظام قابلة لإعادة الاستخدام.',
          '**التنظيم.** مجلدات، ورسائل مفضلة، ومعرض للصور والمستندات المرفقة، والسحب والإفلات.',
        ],
        note: 'لم تُختبر أي من هذه الميزات لأجل هذه المراجعة، ويعتمد بعضها على ما يدعمه خادمك.',
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**وفق سياسة الخصوصية، لا يشغّل المطوّر خادمًا خلفيًا للمحادثات أو التحليلات أو القياس عن بُعد أو تقارير الأعطال.** المحادثات المحلية تُولَّد إجاباتها على الجهاز، والبعيدة تُرسل إلى الخادم الذي تضبطه. تُحفظ مفاتيح API وعنوان الخادم في سلسلة المفاتيح، وتستخدم مزامنة iCloud، إن فعّلتها، حسابك أنت.',
          'تذكر السياسة المؤرخة 14 ديسمبر 2026 الخدمات الخارجية: Hugging Face لتنزيل النماذج (ويرى عنوان IP والملفات)، وما يحوّل إليه خادمك، والتعرف على الكلام من Apple إن اخترته، وiCloud، ولوحة الملاحظات Votice، وRevenueCat للمشتريات الاختيارية. عند ضبطه يتصل التطبيق بـ RevenueCat عند التشغيل حتى دون أي شراء، بمعرّف مستعار وبيانات تقنية. وإذا فعّلت أدوات الخادم في محادثة محلية فقد تُرسل تفاصيل المحادثة أو الاستعلامات أو الصور إلى خادمك. لا تضمن Apple أن يعمل التعرف على الكلام على الجهاز، وقد ترسل لوحة Votice معرّفًا عشوائيًا دائمًا للجهاز مع بيانات تقنية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'الشيفرة المصدرية متاحة للعموم، لذا يمكن فحص طريقة التعامل مع البيانات، لكن PromptQuorum لم تقرأ الشيفرة ولم ترصد حركة الشبكة. إذا كان خادمك يحوّل إلى مزوّد سحابي، فتنطبق سياسة ذلك المزوّد على رسائلك.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Apple الذين يشغّلون Ollama أو LiteLLM بالفعل** ويريدون واجهة أصلية لأجهزة iPhone وiPad وMac.',
          '**من يريدون قراءة الشيفرة المصدرية** لتطبيق الدردشة الذي يتعامل مع مطالباتهم.',
          '**مستخدمو LiteLLM** الذين يريدون أدوات MCP وبيانات التكلفة في عميل للجوال.',
          '**من يريد الدردشة دون اتصال على جهاز Apple مدعوم** وقد يضيف خادمًا منزليًا لاحقًا.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة العملية.** لم تُختبر السرعة واستهلاك الذاكرة على الجهاز، ولا البث، ولا استهلاك البطارية، ولا الاعتمادية على شبكات الجوال، ولا جودة الإجابات.',
          '**توافق الخوادم.** يذكر README أن الدردشة الأساسية لا تحتاج إلا إلى قائمة النماذج وإكمال الدردشة؛ ولم يُتحقق مما إذا كان خادم معيّن يدعم كل الميزات.',
          '**أمان الوصول عن بُعد.** كيفية إتاحة خادمك وحمايته خارج نطاق التطبيق ولم تُقيَّم.',
          '**الدعم الطويل الأمد.** يدرج GitHub مساهمًا واحدًا؛ ويرتبط ملف README بخارطة طريق عامة، لكن المصادر لا تذكر التزامًا بالدعم.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[Enchanted](/ar/power-local-llm/enchanted-review)',
            'المنصات': 'iOS وmacOS',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'عميل Apple بسيط لـ Ollama فقط',
          },
          {
            'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني جزئيًا / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق دردشة لسطح المكتب للنماذج المحلية والسحابية',
          },
          {
            'التطبيق': '[LibreChat](/ar/power-local-llm/librechat-review-2026)',
            'المنصات': 'ويب (استضافة ذاتية)',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'دردشة متعددة النماذج بالاستضافة الذاتية مع ميزات للفرق',
          },
          {
            'التطبيق': '[Reins](/ar/power-local-llm/reins-review)',
            'المنصات': 'iOS, iPadOS, macOS',
            'السعر / الترخيص': 'مجاني جزئيًا / مغلق المصدر',
            'الفرق الرئيسي': 'يدعم MLX محليًا أيضًا؛ Pro مدفوع',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني استخدام OpenClient بمفتاح API سحابي فقط؟',
            a: 'يذكر README أنه يعمل مع أي خادم يوفر قائمة النماذج وإكمال الدردشة بصيغة متوافقة مع OpenAI. ولم يُختبر ما إذا كانت نقطة النهاية لمزوّد سحابي معيّن تستوفي ذلك.',
          },
          {
            q: 'هل توجد نسخة لنظام Windows أو Android؟',
            a: 'لا. تذكر صفحة المطوّر iOS وiPadOS وmacOS فقط، والتطبيق مكتوب بلغة Swift مع SwiftUI.',
          },
          {
            q: 'ما العنوان الذي أُدخله في الإعدادات؟',
            a: 'في LiteLLM، عنوان الوكيل على المنفذ 4000. وفي Ollama مباشرةً، عنوانه على المنفذ 11434 مع المسار /v1، لأن التطبيق يُلحق مسارات API دون أن يضيف /v1 أو يزيله.',
          },
          {
            q: 'هل يعمل OpenClient دون خادم؟',
            a: 'نعم على جهاز متوافق: يستخدم Apple Intelligence أو نموذج MLX منزَّل. أما العتاد الآخر فيحتاج إلى خادم.',
          },
          {
            q: 'كم تكلفة OpenClient؟',
            a: 'التطبيق مجاني وكل ميزاته متاحة دون دفع. الإكراميات واشتراكات الدعم الشهرية أو السنوية اختيارية، وقد يتقاضى مزوّد النماذج رسوم استخدام.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'يناسب OpenClient مستخدمي Apple الذين يريدون تطبيقًا مجانيًا مفتوح المصدر للدردشة على الجهاز ومع خادمهم من Ollama أو LM Studio أو LiteLLM. يتطلب الإصدار 26.6، والاستخدام المحلي يحتاج إلى عتاد مدعوم. تُظهر المصادر مشروعًا غنيًا بالميزات ويُحدَّث كثيرًا، لكن السرعة والاعتمادية وادعاءات الخصوصية لم تُختبر هنا. قارن [Enchanted](/ar/power-local-llm/enchanted-review) إن كنت تستخدم Ollama فقط، أو [Reins](/ar/power-local-llm/reins-review) كتطبيق آخر بنماذج على الجهاز، أو [Msty](/ar/power-local-llm/msty-review) لسطح المكتب.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[OpenClient على App Store](https://apps.apple.com/sa/app/id6761379499) — الإصدار وتاريخ التحديث والسعر وفئات الدعم والمتطلبات وملاحظات الإصدار، رُوجع في 18 ديسمبر 2026.',
          '[موقع OpenClient](https://www.arturocarreterocalvo.com/openclient-llm/) — النماذج على الجهاز والخوادم المدعومة وبيان التسعير.',
          '[سياسة الخصوصية](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) و[شروط الاستخدام](https://www.arturocarreterocalvo.com/openclient-llm/terms) — معالجة البيانات وخدمات الأطراف الثالثة والمشتريات؛ كلاهما بتاريخ 14 ديسمبر 2026.',
          '[artcc/openclient-llm على GitHub](https://github.com/artcc/openclient-llm) — ملف README وترخيص AGPL v3.0 والإصدارات ورابط خارطة الطريق والمساهمون، رُوجع في 18 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Enchanted](/ar/power-local-llm/enchanted-review) — عميل بسيط لنظامي macOS وiOS لـ Ollama.',
          '[مراجعة Msty](/ar/power-local-llm/msty-review) — تطبيق دردشة متعدد المنصات للنماذج المحلية والسحابية.',
          '[مراجعة LibreChat](/ar/power-local-llm/librechat-review-2026) — واجهة دردشة متعددة النماذج بالاستضافة الذاتية.',
          '[مراجعة Reins](/ar/power-local-llm/reins-review) — تطبيق لـ iPhone وiPad وMac بوضعي الخادم والجهاز.',
          '[أفضل تطبيقات النماذج اللغوية المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — نظرة أوسع على تطبيقات iPhone.',
          '[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل، ويشمل صفحة OpenClient.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/openclient-review-hero-zh.webp',
    title: 'OpenClient 评测：iPhone 和 Mac 上的免费开源聊天应用',
    seoTitle: 'OpenClient 评测：iOS 开源聊天应用',
    intro:
      'OpenClient 是独立开发者 Arturo Carretero Calvo 开发的免费开源聊天应用，支持 iPhone、iPad 和 Mac。从 1.8.0 版起，它可以在兼容的苹果设备上运行模型（Apple Intelligence 或下载的 MLX 模型），也可以连接你自行运行的 Ollama、LiteLLM、LM Studio 或其他兼容 OpenAI 的服务器。本评测依据 App Store 页面、GitHub 仓库以及开发者的网站、隐私政策和使用条款，于 2026年12月18日核对。',
    metaDescription:
      'OpenClient 评测：免费开源的 iPhone、iPad、Mac 聊天应用，可用设备端模型，或连接你自己的 Ollama、LM Studio 服务器。了解隐私与局限。',
    twitterDescription:
      'OpenClient 评测：免费开源的苹果聊天应用，可在设备上运行模型或连接自己的服务器。整理来源确认的内容和未测试的部分。',
    audience:
      '希望在 iPhone、iPad 或 Mac 上使用本地 AI（设备端或自有服务器），并想了解应用需求和来源未确认事项的苹果用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'OpenClient 评测',
    targetKeywords: [
      'openclient 评测',
      'openclient llm',
      'ollama 客户端 iphone',
      'litellm 客户端 ios',
      'ollama 原生应用 mac',
      '兼容 openai 的聊天应用 iphone',
      'openclient vs enchanted',
      'openclient',
      'openclient ios',
      'iphone ollama 应用',
      'lm studio iphone 客户端',
      'iphone 离线 ai 聊天',
      'ios 开源聊天应用',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      '**OpenClient 是免费开源的 iPhone、iPad 和 Mac 聊天应用，可用兼容苹果设备上的模型回答，也可通过你自己的 Ollama、LiteLLM、LM Studio 或兼容 OpenAI 的服务器回答。**',
    quickAnswerTop: {
      zh: {
        question: '使用 OpenClient 需要什么？',
        answer:
          '需要系统版本 26.6 或更高的苹果设备，外加二者之一：支持 Apple Intelligence 或 MLX 模型的硬件，或你自己运行的服务器。应用免费。本文未测试速度和回答质量。',
        bullets: [
          '在 [App Store](https://apps.apple.com/us/app/id6761379499) 免费提供，支持 iPhone、iPad 和 Mac（2026年12月18日查询时，中国大陆区商店未上架）。',
          '兼容设备可使用 Apple Intelligence 或下载的 MLX 模型离线聊天。',
          '也可连接 Ollama、LiteLLM、LM Studio 或其他兼容 OpenAI 的服务器。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速解答', anchor: 'quick-answer' },
      { label: 'OpenClient 是什么？', anchor: 'what-is-openclient' },
      { label: '获取方式', anchor: 'get-it' },
      {
        label: '在设备上运行模型',
        anchor: 'on-device-models',
      },
      { label: '来源已确认的功能', anchor: 'key-features' },
      { label: '隐私与网络使用', anchor: 'privacy' },
      { label: '适合哪些人使用', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '延伸阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenClient 是面向苹果平台的开源聊天应用，可在兼容设备上运行模型，或连接你运行的服务器。',
          },
          {
            type: 'plain-terms',
            text: '像普通应用一样安装，然后在 Models 界面下载模型，或在设置中填写服务器地址。设备端回答在设备上生成；服务器回答取决于你的服务器以及它转发到的任何云服务商。',
          },
        ],
        items: [
          '开发者：独立开发者 Arturo Carretero Calvo；仓库创建于 2026 年 3 月 29 日，App Store 版本发布于 2026 年 4 月 8 日。',
          '许可证：GNU AGPL v3.0，完整源代码在 GitHub 公开。',
          '更新节奏：App Store 显示 2026年12月18日的 1.8.0 版，GitHub 列有 2026年12月15日的 Mac 版 1.8.5，项目仍在积极更新。',
          '语言：界面支持十种语言，包括英语、德语、法语、西班牙语、意大利语、葡萄牙语（葡萄牙）和日语；未列出中文、阿拉伯语或韩语界面。',
        ],
      },
      overview: {
        id: 'what-is-openclient',
        title: 'OpenClient 是什么？',
        content: [
          '**OpenClient 获得回答的方式有两种：设备上的模型，或你填写地址的服务器。** 开发者网站以“Your AI, Your Way”为口号，设备端列出 Apple Intelligence 和 MLX，服务器端列出 Ollama、LiteLLM 和 LM Studio。',
          'App Store 名称为“OpenClient: Private AI Chat”，销售者是 Arturo Carretero Calvo，他也在 GitHub 公开源代码。此前的 1.7.30 版只介绍服务器连接，因此较早的介绍会把它描述为仅连服务器的客户端。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**OpenClient 像普通苹果应用一样安装：从 App Store 或下载经过签名的 Mac 版，无需终端。** 能自行运行模型的硬件可不配服务器；否则请先搭建 Ollama、LM Studio 或 LiteLLM 代理，并在应用设置中填写地址。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': 'iPhone 和 iPad',
            '获取方式': '[App Store](https://apps.apple.com/us/app/id6761379499)（免费，iOS 或 iPadOS 26.6 及以上）',
          },
          {
            '平台': 'Mac',
            '获取方式': '[App Store](https://apps.apple.com/us/app/id6761379499) 或经签名的 [.dmg 下载](https://github.com/artcc/openclient-llm/releases)（macOS 26.6 及以上）',
          },
          {
            '平台': '测试版',
            '获取方式': '[TestFlight](https://testflight.apple.com/join/MDxfUnGc)',
          },
          {
            '平台': '官方网站',
            '获取方式': '[arturocarreterocalvo.com/openclient-llm](https://www.arturocarreterocalvo.com/openclient-llm/)',
          },
          {
            '平台': '隐私政策',
            '获取方式': '[隐私政策](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html)（2026年12月14日版）',
          },
          {
            '平台': '源代码',
            '获取方式': '[GitHub](https://github.com/artcc/openclient-llm)（AGPL v3.0）',
          },
        ],
        note: '评测版本：1.8.0，App Store 显示更新于 2026年12月18日（GitHub 列有 12月15日的 Mac 版 1.8.5）。应用免费，任何功能都无需购买。可选支持（美国区商店）：打赏 2.99、3.99 或 8.99 美元，或订阅每月 2.99 美元、每年 8.99 美元。',
      },
      onDevice: {
        id: 'on-device-models',
        title: '在设备上运行模型',
        content: [
          '**在兼容的 iPhone、iPad 或 Mac 上，OpenClient 无需任何服务器即可离线聊天。** 该功能由开发者在 1.8.0 版中加入。',
        ],
        items: [
          '**两种引擎。** Apple Intelligence（苹果内置的 Foundation Models），或在受支持的苹果芯片上运行下载的 MLX 模型。',
          '**设置。** 打开 Models 并查找 On Device，可查看兼容性和下载大小；下载可暂停、继续或删除，不会丢失聊天记录。',
          '**选择。** 可为每个聊天选择设备端模型或设为默认；设备端聊天切换到服务器模型前会要求确认。',
          '**工具。** 兼容模型可离线查询日期时间并使用记忆；设备端聊天中服务器工具默认关闭。',
        ],
        note: '模型从 Hugging Face 下载，各有自己的许可证。哪台设备能运行哪个模型取决于内存和存储空间；本评测未运行任何模型。',
      },
      features: {
        id: 'key-features',
        title: '来源已确认的功能',
        content: [
          '**以下每一项均来自开发者页面、README 或 App Store 描述。**',
        ],
        items: [
          '**聊天。** 流式 Markdown 回复、面向推理模型的可折叠“Thinking”区块、每个对话独立的系统提示词和参数，以及服务器返回用量数据时的 token 与费用估算。',
          '**附件与多媒体。** 为多模态模型提供照片、相机拍摄和 PDF；使用服务器上兼容模型生成图片；语音听写与朗读播放。',
          '**工具。** 面向支持函数调用的模型的代理循环、通过你的服务器进行的网页搜索，以及 LiteLLM 后端提供的 MCP 工具。',
          '**对话。** 带搜索、置顶和标签的历史记录、从任意消息分支、仅限当前会话的私密聊天、JSON 备份与导出，以及可选的 iCloud 同步。',
          '**Apple 集成。** 共享面板、快捷指令与 Siri 操作、控制中心开关、小组件，以及 Mac 上的菜单栏助手。',
          '**记忆与模板。** 你自己保存或让模型保存的笔记、用户资料，以及可复用的系统提示词模板。',
          '**整理。** 文件夹、收藏消息、附件图片和文档图库，以及拖放。',
        ],
        note: '以上功能均未在本评测中测试，其中一些还取决于你的服务器支持什么。',
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**根据隐私政策，OpenClient 没有由开发者运营的、用于对话、分析、遥测或崩溃报告的后端。** 设备端聊天在设备上生成回答；远程聊天发往你配置的服务器。API 密钥和服务器网址保存在设备钥匙串中；如开启 iCloud 同步，则使用你自己的账户。',
          '2026年12月14日版政策列出的外部服务包括：下载模型的 Hugging Face（可看到你的 IP 地址和所取文件）、你的服务器转发到的服务、你选择时的苹果语音识别、iCloud、Votice 反馈板，以及处理可选购买的 RevenueCat。配置后，即使从未购买，应用启动时也会连接 RevenueCat，发送假名 ID 和技术信息。如果在设备端聊天中启用服务器工具，对话内容、查询或图片可能发送到你的服务器。苹果不保证其语音识别在设备上运行；Votice 反馈板可能发送随机的持久设备标识符和技术信息。',
        ],
        callouts: [
          {
            type: 'note',
            text: '源代码是公开的，因此数据处理方式可以检查，但 PromptQuorum 没有阅读代码，也没有监测网络流量。如果你的服务器转发到云服务商，你的消息适用该服务商的政策。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人使用',
        items: [
          '**已经在运行 Ollama 或 LiteLLM 的 Apple 用户**，想要 iPhone、iPad 和 Mac 上的原生界面。',
          '**想阅读源代码的人**——处理你提示词的聊天应用，其代码可供查看。',
          '**LiteLLM 用户**，想在移动客户端中使用 MCP 工具和费用数据。',
          '**希望在受支持的苹果设备上离线聊天**、以后再添加家用服务器的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**实际使用质量。** 未测试设备端速度和内存占用、流式输出、耗电、移动网络下的稳定性和回答质量。',
          '**服务器兼容性。** README 称基础聊天只需要模型列表和聊天补全；某台服务器是否支持全部功能，未做检查。',
          '**远程访问的安全性。** 如何开放和保护你的服务器超出应用范围，未做评估。',
          '**长期支持。** GitHub 只列出一名贡献者；README 链接了公开路线图，但来源未给出支持承诺。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Enchanted](/zh/power-local-llm/enchanted-review)',
            '平台': 'iOS、macOS',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '仅支持 Ollama 的极简 Apple 客户端',
          },
          {
            '应用': '[Msty](/zh/power-local-llm/msty-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费增值 / 闭源',
            '主要区别': '面向本地和云端模型的桌面聊天应用',
          },
          {
            '应用': '[LibreChat](/zh/power-local-llm/librechat-review-2026)',
            '平台': 'Web（自托管）',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '带团队功能的自托管多模型聊天',
          },
          {
            '应用': '[Reins](/zh/power-local-llm/reins-review)',
            '平台': 'iOS, iPadOS, macOS',
            '价格 / 许可证': '免费增值 / 闭源',
            '主要区别': '也支持设备端 MLX；Pro 付费',
          },
        ],
        note: '竞品信息经常变化；请在各应用自己的页面确认当前的价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '只有云端 API 密钥也能使用 OpenClient 吗？',
            a: 'README 称，只要服务器以兼容 OpenAI 的格式提供模型列表和聊天补全即可使用。某个具体云服务商的端点是否符合，未经测试。',
          },
          {
            q: '有 Windows 或 Android 版本吗？',
            a: '没有。开发者页面只列出 iOS、iPadOS 和 macOS，应用使用 Swift 和 SwiftUI 编写。',
          },
          {
            q: '在设置里应该填写什么地址？',
            a: '使用 LiteLLM 时，填写代理在 4000 端口的地址。直接连接 Ollama 时，填写其 11434 端口的地址并带上 /v1 路径，因为应用只追加 API 路径，不会添加或去掉 /v1。',
          },
          {
            q: 'OpenClient 不用服务器能运行吗？',
            a: '可以，在兼容设备上使用 Apple Intelligence 或下载的 MLX 模型。其他硬件则需要服务器。',
          },
          {
            q: 'OpenClient 要多少钱？',
            a: '应用免费，不付费即可使用全部功能。打赏和按月或按年的支持订阅为可选项；你的模型服务商可能另行收费。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          '如果苹果用户想用一款免费开源应用同时完成设备端聊天和连接自己的 Ollama、LM Studio 或 LiteLLM 服务器，OpenClient 很合适。它需要 26.6 版系统，设备端使用还要求受支持的硬件。来源显示这是一个功能丰富、更新频繁的项目，但本文未测试速度、可靠性和隐私声明。只用 Ollama 可比较 [Enchanted](/zh/power-local-llm/enchanted-review)，另一款带设备端模型的应用可看 [Reins](/zh/power-local-llm/reins-review)，桌面端可看 [Msty](/zh/power-local-llm/msty-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 OpenClient](https://apps.apple.com/us/app/id6761379499) — 版本、更新日期、价格、支持档位、系统要求和版本说明。',
          '[OpenClient 网站](https://www.arturocarreterocalvo.com/openclient-llm/) — 设备端模型、支持的服务器和收费说明。',
          '[隐私政策](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html)和[使用条款](https://www.arturocarreterocalvo.com/openclient-llm/terms) — 数据处理、第三方服务和购买；均为 2026年12月14日版。',
          '[GitHub 上的 artcc/openclient-llm](https://github.com/artcc/openclient-llm) — README、AGPL v3.0 许可证、版本发布、路线图链接和贡献者。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Enchanted 评测](/zh/power-local-llm/enchanted-review) — 面向 Ollama 的极简 macOS 和 iOS 客户端。',
          '[Msty 评测](/zh/power-local-llm/msty-review) — 面向本地和云端模型的跨平台聊天应用。',
          '[LibreChat 评测](/zh/power-local-llm/librechat-review-2026) — 自托管的多模型聊天界面。',
          '[Reins 评测](/zh/power-local-llm/reins-review) — 带服务器和设备端两种模式的 iPhone、iPad、Mac 应用。',
          '[2026 年最佳 iPhone 本地大模型应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 更全面的 iPhone 应用盘点。',
          '[本地大模型软件目录](/zh/directory) — 完整目录，包含 OpenClient 的条目。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/openclient-review-hero-ko.webp',
    title: 'OpenClient 리뷰: iPhone과 Mac용 무료 오픈소스 채팅 앱',
    seoTitle: 'OpenClient 리뷰: iOS용 오픈소스 Ollama 채팅 앱',
    intro:
      'OpenClient는 개인 개발자 Arturo Carretero Calvo가 만든 iPhone, iPad, Mac용 무료 오픈소스 채팅 앱입니다. 1.8.0 버전부터 호환 Apple 기기에서 모델(Apple Intelligence 또는 내려받은 MLX 모델)을 실행할 수 있고, 직접 운영하는 Ollama, LiteLLM, LM Studio 또는 OpenAI 호환 서버에도 연결할 수 있습니다. 이 리뷰는 App Store 등록 정보, GitHub 저장소, 개발자 웹사이트, 개인정보 처리방침, 이용 약관을 확인한 내용을 바탕으로 합니다.',
    metaDescription:
      'OpenClient 리뷰: 기기 내 모델이나 직접 운영하는 Ollama·LM Studio 서버를 쓰는 iPhone·iPad·Mac용 무료 오픈소스 채팅 앱. 개인정보와 한계 정리.',
    twitterDescription:
      'OpenClient 리뷰: 기기 내 모델이나 내 서버로 동작하는 무료 오픈소스 Apple 채팅 앱. 자료로 확인되는 점과 테스트하지 않은 점을 정리합니다.',
    audience:
      'iPhone, iPad, Mac에서 로컬 AI를 기기 내 또는 자체 서버로 쓰고 싶고, 앱의 요구 사항과 자료로 확인되지 않는 점을 알고 싶은 Apple 사용자를 위한 글입니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'OpenClient 리뷰',
    targetKeywords: [
      'openclient 리뷰',
      'openclient llm',
      'ollama 클라이언트 iphone',
      'litellm 클라이언트 ios',
      'ollama 네이티브 앱 mac',
      'openai 호환 채팅 앱 iphone',
      'openclient vs enchanted',
      'openclient',
      'openclient ios',
      '아이폰 ollama 앱',
      '아이폰 lm studio 클라이언트',
      '아이폰 오프라인 ai 채팅',
      'ios 오픈소스 채팅 앱',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      '**OpenClient는 호환 Apple 기기의 모델이나 직접 운영하는 Ollama, LiteLLM, LM Studio, OpenAI 호환 서버로 답하는 iPhone·iPad·Mac용 무료 오픈소스 채팅 앱입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'OpenClient를 쓰려면 무엇이 필요합니까?',
        answer:
          '운영체제 26.6 이상의 Apple 기기와 함께, Apple Intelligence나 MLX 모델을 지원하는 하드웨어 또는 직접 운영하는 서버 중 하나가 필요합니다. 앱은 무료입니다. 속도와 답변 품질은 여기서 테스트하지 않았습니다.',
        bullets: [
          '[App Store](https://apps.apple.com/kr/app/id6761379499)에서 iPhone, iPad, Mac용 무료 제공.',
          '호환 기기에서 Apple Intelligence나 내려받은 MLX 모델로 오프라인 채팅.',
          'Ollama, LiteLLM, LM Studio 등 OpenAI 호환 서버 연결도 가능.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'OpenClient란 무엇인가?', anchor: 'what-is-openclient' },
      { label: '어디서 받나요?', anchor: 'get-it' },
      {
        label: '기기에서 모델 실행하기',
        anchor: 'on-device-models',
      },
      { label: '출처로 확인되는 기능', anchor: 'key-features' },
      { label: '개인정보와 네트워크 사용', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenClient는 호환 기기에서 모델을 실행하거나 직접 운영하는 서버에 연결하는 Apple 플랫폼용 오픈소스 채팅 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '일반 앱처럼 설치한 뒤 Models 화면에서 모델을 내려받거나 설정에 서버 주소를 입력합니다. 기기 내 답변은 기기에서 생성되고, 서버 답변은 서버와 그 서버가 전달하는 클라우드 제공업체에 따라 달라집니다.',
          },
        ],
        items: [
          '개발자: 독립 개발자 Arturo Carretero Calvo입니다. 저장소는 2026년 3월 29일, App Store 출시는 2026년 4월 8일입니다.',
          '라이선스: GNU AGPL v3.0이며, 전체 소스 코드가 GitHub에 공개되어 있습니다.',
          '업데이트: App Store에는 2026년 12월 18일자 1.8.0, GitHub에는 2026년 12월 15일자 Mac 빌드 1.8.5가 있어 활발히 업데이트되고 있습니다.',
          '언어: 영어, 독일어, 프랑스어, 스페인어, 이탈리아어, 포르투갈어(포르투갈), 일본어 등 10개 인터페이스 언어를 제공하며 중국어, 아랍어, 한국어는 표시되어 있지 않습니다.',
        ],
      },
      overview: {
        id: 'what-is-openclient',
        title: 'OpenClient란 무엇인가?',
        content: [
          '**OpenClient에서 답변을 얻는 방법은 두 가지입니다. 기기의 모델 또는 주소를 입력한 서버입니다.** 개발자 사이트는 “Your AI, Your Way”라는 문구와 함께 기기용으로 Apple Intelligence와 MLX, 서버용으로 Ollama, LiteLLM, LM Studio를 안내합니다.',
          'App Store 이름은 “OpenClient: Private AI Chat”이며 판매자는 GitHub에 소스 코드를 공개하는 Arturo Carretero Calvo입니다. 이전 1.7.30 버전은 서버 연결만 안내했기 때문에 오래된 글에서는 서버 전용 클라이언트로 설명하기도 합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '어디서 받나요?',
        content: [
          '**OpenClient는 일반 Apple 앱처럼 App Store나 서명된 Mac용 다운로드로 터미널 없이 설치합니다.** 모델을 직접 실행할 수 있는 하드웨어라면 서버는 선택 사항이며, 그렇지 않으면 먼저 Ollama, LM Studio 또는 LiteLLM 프록시를 준비해 앱 설정에 주소를 입력하십시오.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': 'iPhone·iPad',
            '받는 곳': '[App Store](https://apps.apple.com/kr/app/id6761379499) (무료, iOS 또는 iPadOS 26.6 이상)',
          },
          {
            '플랫폼': 'Mac',
            '받는 곳': '[App Store](https://apps.apple.com/kr/app/id6761379499) 또는 서명된 [.dmg 다운로드](https://github.com/artcc/openclient-llm/releases) (macOS 26.6 이상)',
          },
          {
            '플랫폼': '베타',
            '받는 곳': '[TestFlight](https://testflight.apple.com/join/MDxfUnGc)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[arturocarreterocalvo.com/openclient-llm](https://www.arturocarreterocalvo.com/openclient-llm/)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 곳': '[개인정보 처리방침](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) (2026년 12월 14일자)',
          },
          {
            '플랫폼': '소스 코드',
            '받는 곳': '[GitHub](https://github.com/artcc/openclient-llm) (AGPL v3.0)',
          },
        ],
        note: '검토 버전: 1.8.0, App Store 기준 2026년 12월 18일 업데이트(GitHub에는 12월 15일자 Mac 빌드 1.8.5가 있습니다). 앱은 무료이며 어떤 기능도 구매가 필요하지 않습니다. 선택형 후원(한국 스토어, 2026년 12월 18일 확인): ₩4,400, ₩6,600, ₩15,000의 팁 또는 월 ₩4,400, 연 ₩15,000 구독.',
      },
      onDevice: {
        id: 'on-device-models',
        title: '기기에서 모델 실행하기',
        content: [
          '**호환되는 iPhone, iPad, Mac에서는 서버 없이 오프라인으로 채팅할 수 있습니다.** 이 기능은 1.8.0 버전에서 추가되었습니다.',
        ],
        items: [
          '**두 가지 방식.** Apple Intelligence(Apple 내장 Foundation Models) 또는 지원 Apple 실리콘에서 실행하는 내려받은 MLX 모델.',
          '**설정.** Models에서 On Device를 열어 호환성과 다운로드 크기를 확인합니다. 채팅을 잃지 않고 다운로드를 일시 중지, 재개, 삭제할 수 있습니다.',
          '**선택.** 채팅별로 기기 모델을 고르거나 기본값으로 설정합니다. 기기 채팅을 서버 모델로 전환하기 전에 확인을 요청합니다.',
          '**도구.** 호환 모델은 오프라인에서 날짜와 시간을 확인하고 메모리를 사용할 수 있습니다. 기기 채팅에서는 서버 도구가 기본적으로 꺼져 있습니다.',
        ],
        note: '모델은 Hugging Face에서 내려받으며 각각 고유 라이선스가 있습니다. 어떤 기기에서 어떤 모델이 실행되는지는 메모리와 저장 공간에 달려 있으며, 이 리뷰에서는 모델을 실행하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 항목은 모두 개발자 페이지, README 또는 App Store 설명에서 나온 것입니다.**',
        ],
        items: [
          '**채팅.** Markdown 스트리밍 답변, 추론 모델용 접이식 "Thinking" 블록, 대화별 시스템 프롬프트와 매개변수, 서버가 사용량 데이터를 돌려줄 때의 토큰·비용 추정.',
          '**첨부와 미디어.** 멀티모달 모델용 사진, 카메라 촬영, PDF. 서버의 호환 모델로 이미지 생성. 음성 받아쓰기와 음성 읽기.',
          '**도구.** 함수 호출을 지원하는 모델을 위한 에이전트 루프, 서버를 통한 웹 검색, LiteLLM 백엔드가 제공하는 MCP 도구.',
          '**대화.** 검색·고정·태그가 있는 기록, 모든 메시지에서 분기, 세션 한정 비공개 채팅, JSON 백업과 내보내기, 선택형 iCloud 동기화.',
          '**Apple 연동.** 공유 시트, 단축어와 Siri 동작, 제어 센터 토글, 위젯, Mac에서는 메뉴 막대 도우미.',
          '**메모리와 템플릿.** 직접 저장하거나 모델이 저장하게 하는 메모, 사용자 프로필, 재사용할 수 있는 시스템 프롬프트 템플릿.',
          '**정리.** 폴더, 즐겨찾기 메시지, 첨부 이미지와 문서 갤러리, 드래그 앤 드롭.',
        ],
        note: '이 기능들은 이번 리뷰를 위해 시험하지 않았으며, 일부는 서버가 무엇을 지원하는지에 따라 달라집니다.',
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 네트워크 사용',
        content: [
          '**개인정보 처리방침에 따르면 OpenClient에는 대화, 분석, 텔레메트리, 충돌 보고를 위한 개발자 운영 백엔드가 없습니다.** 기기 채팅은 기기에서 답변을 생성하고, 원격 채팅은 설정한 서버로 전송됩니다. API 키와 서버 URL은 기기 키체인에 저장되며, iCloud 동기화를 켜면 본인 계정을 사용합니다.',
          '2026년 12월 14일자 처리방침은 외부 서비스를 명시합니다. 모델 다운로드용 Hugging Face(IP 주소와 파일을 알 수 있음), 서버가 전달하는 곳, 선택 시 Apple 음성 인식, iCloud, 피드백 게시판 Votice, 선택형 구매용 RevenueCat입니다. RevenueCat이 설정되어 있으면 구매하지 않아도 앱 실행 시 가명 ID와 기술 정보를 보내며 연결합니다. 기기 채팅에서 서버 도구를 켜면 대화 내용, 검색어, 이미지가 서버로 전송될 수 있습니다. Apple은 음성 인식이 기기에서 실행된다고 보장하지 않으며, Votice 게시판은 무작위 영구 기기 식별자와 기술 정보를 보낼 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '소스 코드가 공개되어 있어 데이터 처리 방식을 직접 확인할 수 있지만, PromptQuorum은 코드를 읽지도 네트워크 트래픽을 감시하지도 않았습니다. 서버가 클라우드 업체로 전달하는 경우 그 메시지에는 해당 업체의 정책이 적용됩니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**이미 Ollama나 LiteLLM을 운영하는 Apple 사용자**로, iPhone·iPad·Mac용 네이티브 화면을 원하는 분.',
          '**소스 코드를 직접 읽고 싶은 분.** 내 프롬프트를 다루는 채팅 앱의 코드를 확인할 수 있습니다.',
          '**LiteLLM 사용자**로, 모바일 클라이언트에서 MCP 도구와 비용 데이터를 쓰고 싶은 분.',
          '**지원되는 Apple 기기에서 오프라인 채팅을 원하고** 나중에 가정용 서버를 추가할 수도 있는 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**실사용 품질.** 기기 내 속도와 메모리 사용량, 스트리밍, 배터리 소모, 모바일 네트워크 안정성, 답변 품질은 테스트하지 않았습니다.',
          '**서버 호환성.** README에 따르면 기본 채팅에는 모델 목록과 채팅 완성만 필요하지만, 특정 서버가 모든 기능을 지원하는지는 확인하지 않았습니다.',
          '**원격 접속 보안.** 서버를 외부에 노출하고 보호하는 방법은 앱의 범위 밖이며 평가하지 않았습니다.',
          '**장기 지원.** GitHub 기여자는 한 명입니다. README에 공개 로드맵 링크가 있지만 자료에는 지원 약속이 없습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[Enchanted](/ko/power-local-llm/enchanted-review)',
            '플랫폼': 'iOS, macOS',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'Ollama 전용 최소형 Apple 클라이언트',
          },
          {
            '앱': '[Msty](/ko/power-local-llm/msty-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '프리미엄 / 비공개 소스',
            '핵심 차이': '로컬·클라우드 모델용 데스크톱 채팅 앱',
          },
          {
            '앱': '[LibreChat](/ko/power-local-llm/librechat-review-2026)',
            '플랫폼': '웹(셀프 호스팅)',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '팀 기능이 있는 셀프 호스팅 멀티 모델 채팅',
          },
          {
            '앱': '[Reins](/ko/power-local-llm/reins-review)',
            '플랫폼': 'iOS, iPadOS, macOS',
            '가격 / 라이선스': '부분 유료 / 비공개 소스',
            '핵심 차이': '기기 내 MLX 지원, Pro는 유료',
          },
        ],
        note: '경쟁 앱의 세부 사항은 자주 바뀝니다. 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 게재 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '클라우드 API 키만으로 OpenClient를 쓸 수 있습니까?',
            a: 'README에 따르면 모델 목록과 채팅 완성을 OpenAI 호환 형식으로 제공하는 서버라면 작동합니다. 특정 클라우드 업체의 엔드포인트가 이에 해당하는지는 시험하지 않았습니다.',
          },
          {
            q: 'Windows나 Android 버전이 있습니까?',
            a: '없습니다. 개발자 페이지에는 iOS, iPadOS, macOS만 나와 있으며, 앱은 Swift와 SwiftUI로 작성되었습니다.',
          },
          {
            q: '설정에는 어떤 주소를 입력합니까?',
            a: 'LiteLLM의 경우 4000번 포트의 프록시 주소를 입력합니다. Ollama에 직접 연결할 때는 11434번 포트 주소에 /v1 경로를 포함합니다. 앱은 API 경로를 덧붙일 뿐 /v1을 더하거나 빼지 않기 때문입니다.',
          },
          {
            q: 'OpenClient는 서버 없이 작동합니까?',
            a: '네, 호환 기기에서는 Apple Intelligence나 내려받은 MLX 모델을 사용합니다. 다른 하드웨어에서는 서버가 필요합니다.',
          },
          {
            q: 'OpenClient 비용은 얼마입니까?',
            a: '앱은 무료이며 결제 없이 모든 기능을 사용할 수 있습니다. 팁과 월간·연간 후원 구독은 선택 사항이고, 모델 제공업체가 사용료를 부과할 수 있습니다.',
          },
          {
            q: 'iPhone에서 Ollama 서버에 연결되지 않으면 무엇을 확인해야 합니까?',
            a: 'Ollama는 기본 설정에서 127.0.0.1의 11434번 포트에서만 요청을 받으므로 다른 기기에서는 접속할 수 없습니다. 컴퓨터에서 환경 변수 OLLAMA_HOST를 0.0.0.0:11434로 설정해 Ollama를 다시 시작하고, 앱에는 localhost가 아니라 그 컴퓨터의 IP 주소와 /v1 경로를 입력하십시오. 이렇게 설정하면 같은 네트워크의 다른 기기도 접속할 수 있습니다. 로컬 API에는 인증이 없으므로 공유기 포트를 인터넷에 열지 말고, 외부에서는 Tailscale 같은 VPN을 사용하는 편이 안전합니다.',
          },
          {
            q: 'OpenClient의 Apple Intelligence는 어떤 기기와 언어에서 쓸 수 있습니까?',
            a: 'Apple 지원 문서(2026년 12월 19일 확인)는 iPhone 15 Pro와 15 Pro Max, iPhone Air, iPhone 16 이후 모델, A17 Pro 이상의 iPad mini, M1 이후 칩의 iPad와 Mac 등을 지원 기기로 안내하며, 지원 언어에는 한국어가 포함됩니다. OpenClient의 화면 언어에는 한국어가 표시되어 있지 않으며, 이 리뷰에서는 한국어 답변 품질을 시험하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'OpenClient는 기기 내 채팅과 자체 Ollama, LM Studio, LiteLLM 서버 연결을 하나의 무료 오픈소스 앱으로 쓰려는 Apple 사용자에게 맞습니다. 26.6 버전이 필요하며 기기 내 사용에는 지원 하드웨어가 필요합니다. 자료상 기능이 풍부하고 자주 업데이트되는 프로젝트이지만 속도, 안정성, 개인정보 관련 주장은 여기서 테스트하지 않았습니다. Ollama만 쓴다면 [Enchanted](/ko/power-local-llm/enchanted-review), 기기 모델을 지원하는 다른 앱은 [Reins](/ko/power-local-llm/reins-review), 데스크톱은 [Msty](/ko/power-local-llm/msty-review)를 비교해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 OpenClient](https://apps.apple.com/kr/app/id6761379499) — 버전, 업데이트 날짜, 가격, 후원 단계, 요구 사항, 릴리스 노트.',
          '[OpenClient 웹사이트](https://www.arturocarreterocalvo.com/openclient-llm/) — 기기 내 모델, 지원 서버, 요금 안내.',
          '[개인정보 처리방침](https://www.arturocarreterocalvo.com/openclient-llm/privacy.html) 및 [이용 약관](https://www.arturocarreterocalvo.com/openclient-llm/terms) — 데이터 처리, 제3자 서비스, 구매. 모두 2026년 12월 14일자.',
          '[GitHub의 artcc/openclient-llm](https://github.com/artcc/openclient-llm) — README, AGPL v3.0 라이선스, 릴리스, 로드맵 링크, 기여자.',
          '[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) 및 [API 인증 문서](https://docs.ollama.com/api/authentication) — 기본 바인드 주소, OLLAMA_HOST, 로컬 API 인증. 2026년 12월 19일 확인.',
          '[Apple 지원: Apple Intelligence 사용 방법](https://support.apple.com/ko-kr/121115) — 지원 기기와 언어. 2026년 12월 19일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Enchanted 리뷰](/ko/power-local-llm/enchanted-review) — Ollama용 최소형 macOS·iOS 클라이언트.',
          '[Msty 리뷰](/ko/power-local-llm/msty-review) — 로컬·클라우드 모델용 크로스 플랫폼 채팅 앱.',
          '[LibreChat 리뷰](/ko/power-local-llm/librechat-review-2026) — 셀프 호스팅 멀티 모델 채팅 인터페이스.',
          '[Reins 리뷰](/ko/power-local-llm/reins-review) — 서버 모드와 기기 모드를 갖춘 iPhone, iPad, Mac 앱.',
          '[2026년 iPhone용 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone용 더 넓은 비교.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — OpenClient 항목을 포함한 전체 카탈로그.',
        ],
      },
    },
  },
}
