// Vanta Review: iPhone and iPad chat app for your own server, on-device GGUF/MLX models and your own API keys
// Slug: vanta-client-review (not the unrelated compliance company Vanta)
// Facts verified 2026-12-12: App Store id6758898098 (3.1.3, 2026-12-08, iOS 18+, US $5.99) and vantaclient.app (privacy, pricing, compatibility, changelog, FAQ).
// Storefront prices (iTunes lookup 2026-12-12): DE/FR/ES EUR 6,99, JP JPY 1,000, CN CNY 38.00, BR R$ 19,90, KR KRW 9,900, SA SAR 24.99.
// The developer emailed the owner and disclosed the app is their own; the review rests on public pages. Not hands-on tested, no network capture.
// 2026-12-12: the developer read the review against the app, confirmed it, asked for the reviewed mark and sent the fromTheMaker note.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-12',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/vanta-client-review-hero-en.webp',
    title: 'Vanta Review: Local AI and Self-Hosted Chat for iPhone and iPad',
    seoTitle: 'Vanta Review: Local AI Chat App for iPhone and iPad',
    intro: 'Vanta is a paid-once iPhone and iPad chat app that talks to your own Ollama or LM Studio server, runs GGUF and MLX models on the device, and accepts your own cloud API keys. This review covers what the developer and the App Store document, what leaves the device, and which phone apps to compare it with.',
    metaDescription: 'Vanta connects an iPhone or iPad to your Ollama or LM Studio server, runs GGUF and MLX models offline and takes your API keys. Paid once. Review.',
    twitterDescription: 'Vanta review: iPhone and iPad chat app for your own server, offline GGUF and MLX models and your own API keys. Sources checked, not hands-on tested.',
    audience: 'iPhone and iPad owners who run models on a home server, or want offline models and their own API keys in one app without a subscription.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vanta app review',
    targetKeywords: [
      'vanta app review',
      'vanta ai chat app',
      'ollama client iphone',
      'lm studio iphone app',
      'gguf mlx app ios',
      'local ai iphone self-hosted',
    ],
    current_models_mentioned: [
      'Apple Intelligence',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Vanta is a closed-source chat app for iPhone and iPad that connects to your own model server, runs downloaded GGUF and MLX models on the device, or sends requests to a cloud provider with your own key.** This review covers version 3.1.3 of 8 December 2026 and rests on public pages, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is Vanta worth it for using local AI on an iPhone?',
        answer: 'It fits best if you already run Ollama or LM Studio and also want small offline models in the same app. It is paid up front, so check your server is in the supported list first.',
        bullets: [
          'Requires iOS or iPadOS 18; Apple Intelligence chat needs iOS 26 and a supported device.',
          'On your network, try the guided setup; away from home, use a VPN or HTTPS.',
          'For offline use, start with a small model and a short context.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Get Vanta',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What Vanta Is',
        anchor: 'what-is-vanta',
      },
      {
        label: 'Price and What Can Cost Extra',
        anchor: 'pricing',
      },
      {
        label: 'Privacy and Open Questions',
        anchor: 'privacy',
      },
      {
        label: "From the Maker",
        anchor: 'from-the-maker',
      },
      {
        label: 'Vanta vs. Alternatives',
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
            text: 'Vanta is one iPhone and iPad app for three kinds of model: your own server, models downloaded to the device, and cloud APIs with your own key.',
          },
          {
            type: 'plain-terms',
            text: 'You buy it once, then point it at the computer running your models, or download a small model to the phone.',
          },
        ],
        items: [
          'Price, per the App Store: $5.99 once in the United States, with no subscription, no account and Family Sharing.',
          'Servers: the developer lists Ollama, LM Studio, llama.cpp, vLLM and others with a compatible chat API.',
          'New in 3.1.3: see loaded server models, and on Ollama and LM Studio 0.4 or later load, unload and download them from the phone.',
          'On the device: GGUF and MLX from Hugging Face or ModelScope, plus GGUF files you import.',
          'Extras per the developer: PDF questions, photos with vision models, MCP tools, web search with your own Tavily key, memory and group chats.',
          'Developer: Ezel Bayraktar, who emailed PromptQuorum and disclosed that the app is their own.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get Vanta',
        content: [
          '**It is a paid App Store download for iPhone and iPad; the developer’s pages list no Android, Windows or Linux version.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Website',
            Link: '[vantaclient.app](https://vantaclient.app/)',
          },
          {
            Item: 'App Store',
            Link: '[Vanta: Local AI & Self-Hosted](https://apps.apple.com/us/app/id6758898098)',
          },
          {
            Item: 'Privacy policy',
            Link: '[Vanta privacy policy](https://vantaclient.app/privacy/)',
          },
          {
            Item: 'Support',
            Link: '[Vanta support](https://vantaclient.app/support/)',
          },
          {
            Item: 'GitHub',
            Link: '[EzeLLM/vanta](https://github.com/EzeLLM/vanta) — guides and issue tracker, not source code',
          },
        ],
        note: 'Requires iOS or iPadOS 18.0 or later; the App Store lists about 66 MB before any model download. This Vanta is not related to the security compliance company of the same name.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'Vanta',
        ],
        rows: [
          {
            Attribute: 'Version',
            Vanta: '3.1.3',
          },
          {
            Attribute: 'Last updated',
            Vanta: '8 December 2026 (App Store)',
          },
          {
            Attribute: 'Where it runs',
            Vanta: 'On the device, your server or a cloud API',
          },
          {
            Attribute: 'Works offline',
            Vanta: 'Yes, with a downloaded GGUF or MLX model',
          },
          {
            Attribute: 'Photo questions',
            Vanta: 'Selected MLX models and remote vision models; not GGUF',
          },
          {
            Attribute: 'Voice',
            Vanta: 'Voice input and read-aloud',
          },
          {
            Attribute: 'Import own models',
            Vanta: 'Yes, GGUF files',
          },
          {
            Attribute: 'App languages',
            Vanta: '13, including English, German and Japanese',
          },
        ],
      },
      whatIs: {
        id: 'what-is-vanta',
        title: 'What Vanta Is',
        content: [
          '**Vanta is a chat client that lets you switch between your server, a cloud model and an on-device model in the same conversation.** For your own server, a guided setup covers Ollama, LM Studio, Jan, llama.cpp, Docker Model Runner and vLLM: the developer says it looks for the server on your Wi-Fi and tests a reply. Other servers connect with their address. If you are new to this, see [Local AI on iPhone](/power-local-llm/local-ai-on-iphone-guide).',
          'On the phone, GGUF models run through llama.cpp and are text only in Vanta, with no model tool calling. Selected MLX models can also read images and call tools. The developer says a supported format does not guarantee that a model loads or runs comfortably, because memory matters more than storage. This review did not install the app, so it rates neither speed nor answer quality.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Price and What Can Cost Extra',
        content: [
          '**Vanta costs $5.99 once in the United States, per the App Store, and the developer says there is no in-app purchase.** At the check the App Store showed 6,99 € in Germany, France and Spain, ¥1,000 in Japan, R$ 19,90 in Brazil, ₩9,900 in South Korea, ¥38.00 in China and SAR 24.99 in Saudi Arabia. There is no free tier to try first.',
          'The purchase covers the app only. Cloud providers bill their own API usage, a consumer chat subscription may not include API access, and search or transcription services may charge separately.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Open Questions',
        content: [
          '**The privacy policy says Vanta has no account, no analytics and no server of its own, and that conversations stay on the iPhone or iPad with API keys in the iOS Keychain.** These are the developer’s statements; the code is closed and this review did not inspect network traffic. What to weigh:',
        ],
        items: [
          'With a server or cloud model, the request goes to that endpoint and can include chat history, memories and document passages.',
          'Plain HTTP on a home network is not encrypted; use a VPN such as Tailscale or HTTPS away from home.',
          'Web search, MCP tools, remote embeddings and cloud transcription send data out even when the chat model is local.',
          'The optional weather template sends your location to Open-Meteo; per the policy it is off unless you turn it on.',
          'The App Store showed 7 US ratings at the check, so there is little outside feedback.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: "From the Maker",
        content: [
          "Ezel Bayraktar, the developer of Vanta, sent this note to PromptQuorum. It is the developer's own account, not PromptQuorum's independent assessment, and PromptQuorum has not run the app.",
          "“I built Vanta because I wanted one app on my iPhone for every model I use: the Ollama or LM Studio server on my own computer, small models on the phone for when there is no connection, and cloud models through my own API keys. Most apps do one of these. Vanta does all three, and you can switch between them in the same conversation. It is a paid app you buy once, with no account and no server of mine in between. I work on it alone, and requests from the people who use it decide what I build next.”",
        ],
        note: "— Ezel Bayraktar, developer of Vanta",
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Vanta vs. Alternatives',
        content: [
          'Four other phone chat apps from the directory are the natural comparison.',
        ],
        columns: [
          'App',
          'Platforms',
          'Price model and license',
          'Key difference',
        ],
        rows: [
          {
            App: '**Vanta**',
            Platforms: 'iPhone, iPad',
            'Price model and license': 'Paid once, closed source',
            'Key difference': 'Server, on-device GGUF and MLX, and your own API keys',
          },
          {
            App: '[Reins](/power-local-llm/reins-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price model and license': 'Freemium, closed source (older versions GPL-3.0)',
            'Key difference': 'Free to download; server client with on-device MLX',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iOS, Android',
            'Price model and license': 'Free, MIT',
            'Key difference': 'Open source; also on Android',
          },
          {
            App: '[Private LLM](/power-local-llm/private-llm-review)',
            Platforms: 'iOS, macOS',
            'Price model and license': 'Paid, closed source',
            'Key difference': 'Focused on on-device models; also on Mac',
          },
          {
            App: '[Enclave AI](/power-local-llm/enclave-ai-review)',
            Platforms: 'iOS, macOS',
            'Price model and license': 'Freemium, closed source',
            'Key difference': 'Pro subscription; optional cloud models',
          },
        ],
        note: 'Third-party features and prices change; check each project before deciding.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Vanta manage the models on my Ollama server?',
            a: 'Per the developer, yes since 3.1.3: you can load, unload, keep a model loaded and pull new ones. Nothing on the server changes without a tap.',
          },
          {
            q: 'Why does localhost not work?',
            a: 'On an iPhone, localhost means the phone itself. Use your computer’s network address and make sure the server listens on the network.',
          },
          {
            q: 'Is it open source?',
            a: 'No. The GitHub repository holds guides and bug reports only.',
          },
          {
            q: 'Which app languages are there?',
            a: 'English, German, French, Spanish, Italian, Polish, Russian, Brazilian Portuguese, Japanese, Korean, Simplified and Traditional Chinese, and Afrikaans.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Vanta looks like a sensible choice if you want your home server, offline models and your own API keys in one iPhone app and prefer paying once.',
          'The reservations: closed code, privacy statements not independently checked, no free trial and few store ratings. If you want a free or open-source app, compare the alternatives above.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Vanta website](https://vantaclient.app/) — features, supported servers.',
          '[Vanta App Store listing](https://apps.apple.com/us/app/id6758898098) — version, requirements, price, release notes.',
          '[Vanta privacy policy](https://vantaclient.app/privacy/) — what leaves the device.',
          '[Vanta compatibility page](https://vantaclient.app/compatibility/) — capabilities by runtime.',
          '[Vanta updates](https://vantaclient.app/changelog/) — release history.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Reins Review](/power-local-llm/reins-review) — another iPhone client for your own server.',
          '[Local AI on iPhone](/power-local-llm/local-ai-on-iphone-guide) — what works on a phone and what does not.',
          '[Best Local AI Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone-2026) — the wider roundup.',
          '[The Complete Local LLM Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-12',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/vanta-client-review-hero-de.webp',
    title: 'Vanta Rezension: Lokale KI und eigener Server auf iPhone und iPad',
    seoTitle: 'Vanta Rezension: Lokale KI-Chat-App für das iPhone',
    intro: 'Vanta ist eine Chat-App für iPhone und iPad zum Einmalkauf, die mit Ihrem eigenen Ollama- oder LM-Studio-Server spricht, GGUF- und MLX-Modelle auf dem Gerät ausführt und eigene Cloud-API-Schlüssel annimmt. Diese Rezension zeigt, was Entwickler und App Store dokumentieren, was das Gerät verlässt und mit welchen Handy-Apps Sie vergleichen können.',
    metaDescription: 'Vanta verbindet iPhone und iPad mit Ihrem Ollama- oder LM-Studio-Server, führt GGUF und MLX offline aus und nutzt Ihre API-Schlüssel. Einmalkauf.',
    twitterDescription: 'Vanta Rezension: Chat-App für iPhone und iPad für eigenen Server, Offline-Modelle in GGUF und MLX und eigene API-Schlüssel. Quellen geprüft, nicht getestet.',
    audience: 'iPhone- und iPad-Nutzer, die Modelle auf einem Heimserver betreiben oder Offline-Modelle und eigene API-Schlüssel in einer App ohne Abonnement wünschen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vanta app review',
    targetKeywords: [
      'vanta app test',
      'vanta ki chat app',
      'ollama client iphone',
      'lm studio app iphone',
      'gguf mlx app ios',
      'lokale ki iphone eigener server',
    ],
    current_models_mentioned: [
      'Apple Intelligence',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Vanta ist eine Chat-App mit geschlossenem Quellcode für iPhone und iPad, die sich mit Ihrem eigenen Modellserver verbindet, heruntergeladene GGUF- und MLX-Modelle auf dem Gerät ausführt oder Anfragen mit Ihrem Schlüssel an einen Cloud-Anbieter schickt.** Diese Rezension behandelt Version 3.1.3 vom 8. Dezember 2026 und beruht auf öffentlichen Seiten, nicht auf eigenen Tests.',
    quickAnswerTop: {
      de: {
        question: 'Lohnt sich Vanta, um lokale KI auf dem iPhone zu nutzen?',
        answer: 'Am besten passt die App, wenn Sie bereits Ollama oder LM Studio betreiben und zusätzlich kleine Offline-Modelle in derselben App wollen. Sie wird vorab bezahlt, prüfen Sie daher zuerst, ob Ihr Server in der Liste der unterstützten steht.',
        bullets: [
          'Benötigt iOS oder iPadOS 18; der Chat mit Apple Intelligence braucht iOS 26 und ein unterstütztes Gerät.',
          'Im eigenen Netz hilft die geführte Einrichtung; unterwegs nutzen Sie ein VPN oder HTTPS.',
          'Offline starten Sie mit einem kleinen Modell und kurzem Kontext.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vanta laden',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was Vanta ist',
        anchor: 'what-is-vanta',
      },
      {
        label: 'Preis und mögliche Zusatzkosten',
        anchor: 'pricing',
      },
      {
        label: 'Datenschutz und offene Fragen',
        anchor: 'privacy',
      },
      {
        label: "Vom Entwickler",
        anchor: 'from-the-maker',
      },
      {
        label: 'Vanta im Vergleich mit Alternativen',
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
            text: 'Vanta ist eine App für iPhone und iPad für drei Arten von Modellen: den eigenen Server, auf das Gerät geladene Modelle und Cloud-APIs mit eigenem Schlüssel.',
          },
          {
            type: 'plain-terms',
            text: 'Sie kaufen die App einmal und verbinden sie dann mit dem Rechner, auf dem Ihre Modelle laufen, oder laden ein kleines Modell auf das Telefon.',
          },
        ],
        items: [
          'Preis laut App Store: einmalig 6,99 € in Deutschland, ohne Abonnement, ohne Konto und mit Familienfreigabe.',
          'Server: Der Entwickler nennt Ollama, LM Studio, llama.cpp, vLLM und weitere mit kompatibler Chat-API.',
          'Neu in 3.1.3: geladene Servermodelle sehen und auf Ollama und LM Studio ab 0.4 vom Telefon aus laden, entladen und herunterladen.',
          'Auf dem Gerät: GGUF und MLX von Hugging Face oder ModelScope, dazu selbst importierte GGUF-Dateien.',
          'Extras laut Entwickler: Fragen zu PDFs, Fotos mit Vision-Modellen, MCP-Tools, Websuche mit eigenem Tavily-Schlüssel, Gedächtnis und Gruppenchats.',
          'Entwickler: Ezel Bayraktar, per E-Mail an PromptQuorum mit dem Hinweis, dass es die eigene App ist.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Vanta laden',
        content: [
          '**Die App ist ein kostenpflichtiger Download im App Store für iPhone und iPad; die Seiten des Entwicklers nennen keine Version für Android, Windows oder Linux.**',
        ],
        columns: [
          'Angebot',
          'Link',
        ],
        rows: [
          {
            Angebot: 'Website',
            Link: '[vantaclient.app](https://vantaclient.app/de/)',
          },
          {
            Angebot: 'App Store',
            Link: '[Vanta: Local AI & Self-Hosted](https://apps.apple.com/de/app/id6758898098)',
          },
          {
            Angebot: 'Datenschutzerklärung',
            Link: '[Datenschutzerklärung von Vanta](https://vantaclient.app/privacy/)',
          },
          {
            Angebot: 'Support',
            Link: '[Vanta-Support](https://vantaclient.app/support/)',
          },
          {
            Angebot: 'GitHub',
            Link: '[EzeLLM/vanta](https://github.com/EzeLLM/vanta) — Anleitungen und Fehlermeldungen, kein Quellcode',
          },
        ],
        note: 'Benötigt iOS oder iPadOS 18.0 oder neuer; der App Store nennt etwa 66 MB ohne Modell-Downloads. Dieses Vanta hat nichts mit dem gleichnamigen Unternehmen für Sicherheits-Compliance zu tun. Im deutschen App Store heißt die App „Vanta: Lokale KI, Self-Hosting“.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'Vanta',
        ],
        rows: [
          {
            Merkmal: 'Version',
            Vanta: '3.1.3',
          },
          {
            Merkmal: 'Zuletzt aktualisiert',
            Vanta: '8. Dezember 2026 (App Store)',
          },
          {
            Merkmal: 'Wo es läuft',
            Vanta: 'Auf dem Gerät, auf Ihrem Server oder über eine Cloud-API',
          },
          {
            Merkmal: 'Offline nutzbar',
            Vanta: 'Ja, mit heruntergeladenem GGUF- oder MLX-Modell',
          },
          {
            Merkmal: 'Fragen zu Fotos',
            Vanta: 'Ausgewählte MLX-Modelle und entfernte Vision-Modelle; nicht GGUF',
          },
          {
            Merkmal: 'Sprache',
            Vanta: 'Spracheingabe und Vorlesen',
          },
          {
            Merkmal: 'Eigene Modelle importieren',
            Vanta: 'Ja, GGUF-Dateien',
          },
          {
            Merkmal: 'App-Sprachen',
            Vanta: '13, darunter Deutsch, Englisch und Japanisch',
          },
        ],
      },
      whatIs: {
        id: 'what-is-vanta',
        title: 'Was Vanta ist',
        content: [
          '**Vanta ist ein Chat-Client, mit dem Sie im selben Gespräch zwischen Ihrem Server, einem Cloud-Modell und einem Modell auf dem Gerät wechseln können.** Für den eigenen Server gibt es eine geführte Einrichtung für Ollama, LM Studio, Jan, llama.cpp, Docker Model Runner und vLLM: Laut Entwickler sucht die App den Server im WLAN und prüft eine Antwort. Andere Server verbinden Sie über ihre Adresse. Einen Einstieg bietet [Lokale KI auf dem iPhone](/de/power-local-llm/local-ai-on-iphone-guide).',
          'Auf dem Telefon laufen GGUF-Modelle über llama.cpp und verarbeiten in Vanta nur Text, ohne Tool-Aufrufe durch das Modell. Ausgewählte MLX-Modelle können auch Bilder lesen und Tools aufrufen. Laut Entwickler garantiert ein unterstütztes Format nicht, dass ein Modell lädt oder flüssig läuft, weil der Arbeitsspeicher wichtiger ist als der freie Speicherplatz. Für diese Rezension wurde die App nicht installiert, sie bewertet daher weder Tempo noch Antwortqualität.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und mögliche Zusatzkosten',
        content: [
          '**Vanta kostet laut App Store in Deutschland einmalig 6,99 €; laut Entwickler gibt es keine In-App-Käufe.** Bei der Prüfung zeigte der App Store ebenfalls 6,99 € in Frankreich und Spanien, 5,99 $ in den USA und ¥1.000 in Japan. Eine kostenlose Stufe zum Ausprobieren gibt es nicht.',
          'Der Kauf deckt nur die App ab. Cloud-Anbieter rechnen ihre API-Nutzung selbst ab, ein Chat-Abonnement enthält nicht unbedingt API-Zugang, und Such- oder Transkriptionsdienste können extra kosten.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und offene Fragen',
        content: [
          '**Laut Datenschutzerklärung hat Vanta kein Konto, keine Analyse und keinen eigenen Server; Gespräche bleiben auf iPhone oder iPad, API-Schlüssel liegen im iOS-Schlüsselbund.** Das sind Angaben des Entwicklers; der Code ist geschlossen und der Netzwerkverkehr wurde für diese Rezension nicht untersucht. Abzuwägen ist:',
        ],
        items: [
          'Bei einem Server- oder Cloud-Modell geht die Anfrage an diesen Endpunkt und kann Verlauf, Erinnerungen und Dokumentauszüge enthalten.',
          'Reines HTTP im Heimnetz ist unverschlüsselt; unterwegs nutzen Sie ein VPN wie Tailscale oder HTTPS.',
          'Websuche, MCP-Tools, entfernte Embeddings und Cloud-Transkription senden Daten nach außen, auch wenn das Chat-Modell lokal ist.',
          'Die optionale Wettervorlage sendet Ihren Standort an Open-Meteo; laut Richtlinie ist sie aus, bis Sie sie einschalten.',
          'Der App Store zeigte bei der Prüfung 7 Bewertungen in den USA, Rückmeldungen von außen sind also selten.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: "Vom Entwickler",
        content: [
          "Ezel Bayraktar, Entwickler von Vanta, hat PromptQuorum diese Mitteilung geschickt. Es ist die eigene Darstellung des Entwicklers, keine unabhängige Einschätzung von PromptQuorum, und PromptQuorum hat die App nicht ausgeführt.",
          "„Ich habe Vanta gebaut, weil ich auf meinem iPhone eine App für jedes Modell wollte, das ich nutze: den Ollama- oder LM-Studio-Server auf meinem eigenen Computer, kleine Modelle auf dem Telefon für den Fall, dass es keine Verbindung gibt, und Cloud-Modelle über meine eigenen API-Schlüssel. Die meisten Apps können eines davon. Vanta kann alle drei, und man kann innerhalb desselben Gesprächs zwischen ihnen wechseln. Es ist eine kostenpflichtige App, die man einmal kauft, ohne Konto und ohne einen Server von mir dazwischen. Ich arbeite allein daran, und die Wünsche der Nutzer entscheiden, was ich als Nächstes baue.“",
        ],
        note: "— Ezel Bayraktar, Entwickler von Vanta",
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Vanta im Vergleich mit Alternativen',
        content: [
          'Vier andere Chat-Apps für das Telefon aus dem Verzeichnis bieten sich zum Vergleich an.',
        ],
        columns: [
          'App',
          'Plattformen',
          'Preismodell und Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '**Vanta**',
            Plattformen: 'iPhone, iPad',
            'Preismodell und Lizenz': 'Einmalkauf, geschlossen',
            'Wichtigster Unterschied': 'Server, GGUF und MLX auf dem Gerät und eigene API-Schlüssel',
          },
          {
            App: '[Reins](/de/power-local-llm/reins-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preismodell und Lizenz': 'Freemium, geschlossen (ältere Versionen GPL-3.0)',
            'Wichtigster Unterschied': 'Kostenloser Download; Server-Client mit MLX auf dem Gerät',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iOS, Android',
            'Preismodell und Lizenz': 'Kostenlos, MIT',
            'Wichtigster Unterschied': 'Open Source; auch für Android',
          },
          {
            App: '[Private LLM](/de/power-local-llm/private-llm-review)',
            Plattformen: 'iOS, macOS',
            'Preismodell und Lizenz': 'Kostenpflichtig, geschlossen',
            'Wichtigster Unterschied': 'Auf Modelle auf dem Gerät ausgerichtet; auch auf dem Mac',
          },
          {
            App: '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
            Plattformen: 'iOS, macOS',
            'Preismodell und Lizenz': 'Freemium, geschlossen',
            'Wichtigster Unterschied': 'Pro-Abonnement; optionale Cloud-Modelle',
          },
        ],
        note: 'Funktionen und Preise Dritter ändern sich; prüfen Sie jedes Projekt vor der Entscheidung.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann Vanta die Modelle auf meinem Ollama-Server verwalten?',
            a: 'Laut Entwickler ja, seit 3.1.3: Sie können Modelle laden, entladen, geladen halten und neue holen. Ohne Antippen ändert sich auf dem Server nichts.',
          },
          {
            q: 'Warum funktioniert localhost nicht?',
            a: 'Auf dem iPhone meint localhost das Telefon selbst. Nutzen Sie die Netzwerkadresse des Rechners und stellen Sie sicher, dass der Server im Netzwerk erreichbar ist.',
          },
          {
            q: 'Ist die App Open Source?',
            a: 'Nein. Das GitHub-Repository enthält nur Anleitungen und Fehlermeldungen.',
          },
          {
            q: 'Welche App-Sprachen gibt es?',
            a: 'Deutsch, Englisch, Französisch, Spanisch, Italienisch, Polnisch, Russisch, brasilianisches Portugiesisch, Japanisch, Koreanisch, vereinfachtes und traditionelles Chinesisch sowie Afrikaans.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Vanta wirkt wie eine vernünftige Wahl, wenn Sie Heimserver, Offline-Modelle und eigene API-Schlüssel in einer iPhone-App wollen und lieber einmal zahlen.',
          'Die Vorbehalte: geschlossener Code, nicht unabhängig geprüfte Datenschutzangaben, keine kostenlose Testmöglichkeit und wenige Bewertungen. Wer eine kostenlose oder quelloffene App sucht, sollte die Alternativen oben vergleichen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Vanta](https://vantaclient.app/) — Funktionen, unterstützte Server.',
          '[App-Store-Eintrag von Vanta](https://apps.apple.com/de/app/id6758898098) — Version, Anforderungen, Preis, Versionshinweise.',
          '[Datenschutzerklärung von Vanta](https://vantaclient.app/privacy/) — was das Gerät verlässt.',
          '[Kompatibilitätsseite von Vanta](https://vantaclient.app/compatibility/) — Fähigkeiten je Laufzeit.',
          '[Vanta-Updates](https://vantaclient.app/changelog/) — Versionsverlauf.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Reins Rezension](/de/power-local-llm/reins-review) — ein weiterer iPhone-Client für den eigenen Server.',
          '[Lokale KI auf dem iPhone](/de/power-local-llm/local-ai-on-iphone-guide) — was auf dem Telefon geht und was nicht.',
          '[Die besten Apps für lokale KI auf dem iPhone](/de/power-local-llm/best-local-llm-apps-iphone-2026) — der größere Überblick.',
          '[Das komplette Verzeichnis lokaler LLM-Software](/de/directory) — weitere Werkzeuge für lokale KI.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-12',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/vanta-client-review-hero-es.webp',
    title: 'Reseña de Vanta: IA local y servidor propio en iPhone y iPad',
    seoTitle: 'Reseña de Vanta: app de chat de IA local en iPhone',
    intro: 'Vanta es una app de chat para iPhone y iPad de pago único que habla con tu propio servidor Ollama o LM Studio, ejecuta modelos GGUF y MLX en el dispositivo y admite tus claves de API en la nube. Esta reseña repasa lo que documentan el desarrollador y la App Store, qué sale del dispositivo y con qué apps de móvil compararla.',
    metaDescription: 'Vanta conecta iPhone o iPad con tu servidor Ollama o LM Studio, ejecuta modelos GGUF y MLX sin conexión y usa tus claves de API. Pago único.',
    twitterDescription: 'Reseña de Vanta: app de chat para iPhone y iPad con tu servidor, modelos GGUF y MLX sin conexión y tus claves de API. Fuentes revisadas, sin prueba práctica.',
    audience: 'Usuarios de iPhone y iPad que ejecutan modelos en un servidor doméstico o quieren modelos sin conexión y sus claves de API en una app sin suscripción.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vanta app review',
    targetKeywords: [
      'reseña vanta app',
      'vanta app de chat ia',
      'cliente ollama iphone',
      'app lm studio iphone',
      'app gguf mlx ios',
      'ia local iphone servidor propio',
    ],
    current_models_mentioned: [
      'Apple Intelligence',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Vanta es una app de chat de código cerrado para iPhone y iPad que se conecta a tu propio servidor de modelos, ejecuta en el dispositivo modelos GGUF y MLX descargados o envía las peticiones a un proveedor en la nube con tu clave.** Esta reseña cubre la versión 3.1.3 del 8 de diciembre de 2026 y se basa en páginas públicas, no en pruebas prácticas.',
    quickAnswerTop: {
      es: {
        question: '¿Merece la pena Vanta para usar IA local en un iPhone?',
        answer: 'Encaja mejor si ya usas Ollama o LM Studio y además quieres modelos pequeños sin conexión en la misma app. Se paga por adelantado, así que comprueba antes que tu servidor está en la lista de compatibles.',
        bullets: [
          'Requiere iOS o iPadOS 18; el chat con Apple Intelligence necesita iOS 26 y un dispositivo compatible.',
          'En tu red, usa la configuración guiada; fuera de casa, una VPN o HTTPS.',
          'Sin conexión, empieza con un modelo pequeño y un contexto corto.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Conseguir Vanta',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es Vanta',
        anchor: 'what-is-vanta',
      },
      {
        label: 'Precio y posibles costes extra',
        anchor: 'pricing',
      },
      {
        label: 'Privacidad y preguntas abiertas',
        anchor: 'privacy',
      },
      {
        label: "Del desarrollador",
        anchor: 'from-the-maker',
      },
      {
        label: 'Vanta frente a las alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
            text: 'Vanta es una sola app de iPhone y iPad para tres tipos de modelo: tu servidor, modelos descargados en el dispositivo y API en la nube con tu clave.',
          },
          {
            type: 'plain-terms',
            text: 'La compras una vez y la conectas al ordenador donde corren tus modelos, o descargas un modelo pequeño en el teléfono.',
          },
        ],
        items: [
          'Precio según la App Store: 6,99 € una vez en España, sin suscripción, sin cuenta y con En Familia.',
          'Servidores: el desarrollador cita Ollama, LM Studio, llama.cpp, vLLM y otros con API de chat compatible.',
          'Novedad en 3.1.3: ver los modelos cargados en el servidor y, en Ollama y LM Studio 0.4 o posterior, cargarlos, descargarlos de memoria y bajar nuevos desde el teléfono.',
          'En el dispositivo: GGUF y MLX desde Hugging Face o ModelScope, además de archivos GGUF que importes.',
          'Extras según el desarrollador: preguntas sobre PDF, fotos con modelos de visión, herramientas MCP, búsqueda web con tu clave de Tavily, memoria y chats en grupo.',
          'Desarrollador: Ezel Bayraktar, que escribió a PromptQuorum e indicó que la app es suya.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Conseguir Vanta',
        content: [
          '**Es una descarga de pago de la App Store para iPhone y iPad; las páginas del desarrollador no mencionan versión para Android, Windows ni Linux.**',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Enlace: '[vantaclient.app](https://vantaclient.app/es/)',
          },
          {
            Elemento: 'App Store',
            Enlace: '[Vanta: Local AI & Self-Hosted](https://apps.apple.com/es/app/id6758898098)',
          },
          {
            Elemento: 'Política de privacidad',
            Enlace: '[Política de privacidad de Vanta](https://vantaclient.app/privacy/)',
          },
          {
            Elemento: 'Soporte',
            Enlace: '[Soporte de Vanta](https://vantaclient.app/support/)',
          },
          {
            Elemento: 'GitHub',
            Enlace: '[EzeLLM/vanta](https://github.com/EzeLLM/vanta) — guías y registro de incidencias, sin código fuente',
          },
        ],
        note: 'Requiere iOS o iPadOS 18.0 o posterior; la App Store indica unos 66 MB antes de descargar modelos. Esta Vanta no tiene relación con la empresa de cumplimiento de seguridad del mismo nombre. En la App Store de España figura como «Vanta: IA local y autoalojada».',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Característica',
          'Vanta',
        ],
        rows: [
          {
            Característica: 'Versión',
            Vanta: '3.1.3',
          },
          {
            Característica: 'Última actualización',
            Vanta: '8 de diciembre de 2026 (App Store)',
          },
          {
            Característica: 'Dónde se ejecuta',
            Vanta: 'En el dispositivo, en tu servidor o en una API en la nube',
          },
          {
            Característica: 'Funciona sin conexión',
            Vanta: 'Sí, con un modelo GGUF o MLX descargado',
          },
          {
            Característica: 'Preguntas sobre fotos',
            Vanta: 'Modelos MLX seleccionados y modelos de visión remotos; no GGUF',
          },
          {
            Característica: 'Voz',
            Vanta: 'Entrada por voz y lectura en voz alta',
          },
          {
            Característica: 'Importar modelos propios',
            Vanta: 'Sí, archivos GGUF',
          },
          {
            Característica: 'Idiomas de la app',
            Vanta: '13, incluidos español, inglés y japonés',
          },
        ],
      },
      whatIs: {
        id: 'what-is-vanta',
        title: 'Qué es Vanta',
        content: [
          '**Vanta es un cliente de chat que permite cambiar entre tu servidor, un modelo en la nube y un modelo del dispositivo en la misma conversación.** Para tu servidor hay una configuración guiada de Ollama, LM Studio, Jan, llama.cpp, Docker Model Runner y vLLM: según el desarrollador, busca el servidor en tu wifi y prueba una respuesta. Otros servidores se conectan con su dirección. Para empezar, consulta [IA local en el iPhone](/es/power-local-llm/local-ai-on-iphone-guide).',
          'En el teléfono, los modelos GGUF se ejecutan con llama.cpp y en Vanta solo trabajan con texto, sin llamadas a herramientas desde el modelo. Algunos modelos MLX también leen imágenes y usan herramientas. El desarrollador indica que un formato compatible no garantiza que un modelo cargue o funcione con soltura, porque la memoria importa más que el almacenamiento. No se instaló la app para esta reseña, así que no valora ni la velocidad ni la calidad de las respuestas.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y posibles costes extra',
        content: [
          '**Vanta cuesta 6,99 € una sola vez en España, según la App Store, y el desarrollador indica que no hay compras dentro de la app.** En la consulta, la App Store mostraba también 6,99 € en Alemania y Francia, 5,99 $ en EE. UU. y 19,90 R$ en Brasil. No hay nivel gratuito para probarla antes.',
          'La compra cubre solo la app. Los proveedores en la nube facturan su propio uso de la API, una suscripción de chat no siempre incluye acceso a la API y los servicios de búsqueda o transcripción pueden cobrar aparte.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y preguntas abiertas',
        content: [
          '**La política de privacidad dice que Vanta no tiene cuenta, ni analítica, ni servidor propio, y que las conversaciones se quedan en el iPhone o iPad con las claves de API en el llavero de iOS.** Son afirmaciones del desarrollador; el código es cerrado y esta reseña no inspeccionó el tráfico de red. Conviene valorar:',
        ],
        items: [
          'Con un modelo de servidor o en la nube, la petición va a ese destino y puede incluir el historial, recuerdos y fragmentos de documentos.',
          'El HTTP sin cifrar en la red doméstica no está protegido; fuera de casa usa una VPN como Tailscale o HTTPS.',
          'La búsqueda web, las herramientas MCP, los embeddings remotos y la transcripción en la nube envían datos fuera aunque el modelo de chat sea local.',
          'La plantilla opcional del tiempo envía tu ubicación a Open-Meteo; según la política está desactivada salvo que la actives.',
          'En la consulta, la App Store mostraba 7 valoraciones en EE. UU., así que hay poca opinión externa.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: "Del desarrollador",
        content: [
          "Ezel Bayraktar, desarrollador de Vanta, envió esta nota a PromptQuorum. Es el relato del propio desarrollador, no una evaluación independiente de PromptQuorum, y PromptQuorum no ha ejecutado la app.",
          "«Creé Vanta porque quería en mi iPhone una sola app para todos los modelos que uso: el servidor Ollama o LM Studio de mi propio ordenador, modelos pequeños en el teléfono para cuando no hay conexión y modelos en la nube mediante mis propias claves API. La mayoría de las apps hacen una de estas cosas. Vanta hace las tres, y puedes cambiar entre ellas en la misma conversación. Es una app de pago que se compra una sola vez, sin cuenta y sin ningún servidor mío de por medio. Trabajo en ella yo solo, y las peticiones de quienes la usan deciden lo que construyo a continuación.»",
        ],
        note: "— Ezel Bayraktar, desarrollador de Vanta",
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Vanta frente a las alternativas',
        content: [
          'Cuatro apps de chat para móvil del directorio son la comparación natural.',
        ],
        columns: [
          'App',
          'Plataformas',
          'Modelo de precio y licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '**Vanta**',
            Plataformas: 'iPhone, iPad',
            'Modelo de precio y licencia': 'Pago único, código cerrado',
            'Diferencia principal': 'Servidor, GGUF y MLX en el dispositivo y tus claves de API',
          },
          {
            App: '[Reins](/es/power-local-llm/reins-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de precio y licencia': 'Freemium, código cerrado (versiones antiguas GPL-3.0)',
            'Diferencia principal': 'Descarga gratuita; cliente de servidor con MLX en el dispositivo',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            'Modelo de precio y licencia': 'Gratis, MIT',
            'Diferencia principal': 'Código abierto; también en Android',
          },
          {
            App: '[Private LLM](/es/power-local-llm/private-llm-review)',
            Plataformas: 'iOS, macOS',
            'Modelo de precio y licencia': 'De pago, código cerrado',
            'Diferencia principal': 'Centrada en modelos en el dispositivo; también en Mac',
          },
          {
            App: '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
            Plataformas: 'iOS, macOS',
            'Modelo de precio y licencia': 'Freemium, código cerrado',
            'Diferencia principal': 'Suscripción Pro; modelos en la nube opcionales',
          },
        ],
        note: 'Las funciones y precios de terceros cambian; revisa cada proyecto antes de decidir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede Vanta gestionar los modelos de mi servidor Ollama?',
            a: 'Según el desarrollador, sí desde la 3.1.3: puedes cargarlos, sacarlos de memoria, mantener uno cargado y bajar nuevos. En el servidor nada cambia sin que toques.',
          },
          {
            q: '¿Por qué no funciona localhost?',
            a: 'En un iPhone, localhost es el propio teléfono. Usa la dirección de red del ordenador y asegúrate de que el servidor escucha en la red.',
          },
          {
            q: '¿Es de código abierto?',
            a: 'No. El repositorio de GitHub solo contiene guías e informes de errores.',
          },
          {
            q: '¿En qué idiomas está la app?',
            a: 'Español, inglés, alemán, francés, italiano, polaco, ruso, portugués de Brasil, japonés, coreano, chino simplificado y tradicional, y afrikáans.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Vanta parece una opción sensata si quieres tu servidor doméstico, modelos sin conexión y tus claves de API en una sola app de iPhone y prefieres pagar una vez.',
          'Las reservas: código cerrado, afirmaciones de privacidad sin comprobación independiente, sin prueba gratuita y pocas valoraciones. Si buscas una app gratuita o de código abierto, compara las alternativas anteriores.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Vanta](https://vantaclient.app/) — funciones y servidores compatibles.',
          '[Ficha de Vanta en la App Store](https://apps.apple.com/es/app/id6758898098) — versión, requisitos, precio, notas de versión.',
          '[Política de privacidad de Vanta](https://vantaclient.app/privacy/) — qué sale del dispositivo.',
          '[Página de compatibilidad de Vanta](https://vantaclient.app/compatibility/) — capacidades por motor.',
          '[Actualizaciones de Vanta](https://vantaclient.app/changelog/) — historial de versiones.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Reins](/es/power-local-llm/reins-review) — otro cliente de iPhone para tu servidor.',
          '[IA local en el iPhone](/es/power-local-llm/local-ai-on-iphone-guide) — qué funciona en el teléfono y qué no.',
          '[Las mejores apps de IA local para iPhone](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el panorama más amplio.',
          '[El directorio completo de software LLM local](/es/directory) — más herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-12',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/vanta-client-review-hero-fr.webp',
    title: 'Test de Vanta : IA locale et serveur personnel sur iPhone et iPad',
    seoTitle: 'Test de Vanta : appli de chat IA locale sur iPhone',
    intro: 'Vanta est une appli de chat pour iPhone et iPad en achat unique : elle parle à votre serveur Ollama ou LM Studio, exécute des modèles GGUF et MLX sur l’appareil et accepte vos clés d’API cloud. Ce test reprend ce que documentent le développeur et l’App Store, ce qui quitte l’appareil et les applis à comparer.',
    metaDescription: 'Vanta relie un iPhone ou iPad à votre serveur Ollama ou LM Studio, exécute GGUF et MLX hors ligne et utilise vos clés d’API. Achat unique.',
    twitterDescription: 'Test de Vanta : chat pour iPhone et iPad avec votre serveur, modèles GGUF et MLX hors ligne et vos clés d’API. Sources vérifiées, sans essai pratique.',
    audience: 'Utilisateurs d’iPhone et d’iPad qui font tourner des modèles sur un serveur domestique ou veulent modèles hors ligne et clés d’API sans abonnement.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vanta app review',
    targetKeywords: [
      'test vanta appli',
      'vanta appli chat ia',
      'client ollama iphone',
      'application lm studio iphone',
      'application gguf mlx ios',
      'ia locale iphone serveur personnel',
    ],
    current_models_mentioned: [
      'Apple Intelligence',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Vanta est une appli de chat à code fermé pour iPhone et iPad qui se connecte à votre serveur de modèles, exécute sur l’appareil des modèles GGUF et MLX téléchargés, ou envoie les requêtes à un fournisseur cloud avec votre clé.** Ce test porte sur la version 3.1.3 du 8 décembre 2026 et s’appuie sur des pages publiques, sans essai pratique.',
    quickAnswerTop: {
      fr: {
        question: 'Vanta vaut-elle le coup pour utiliser une IA locale sur iPhone ?',
        answer: 'Elle convient surtout si vous utilisez déjà Ollama ou LM Studio et voulez aussi de petits modèles hors ligne. Le paiement se fait d’avance : vérifiez d’abord que votre serveur est pris en charge.',
        bullets: [
          'iOS ou iPadOS 18 requis ; Apple Intelligence demande iOS 26 et un appareil compatible.',
          'Chez vous, suivez la configuration guidée ; à l’extérieur, passez par un VPN ou HTTPS.',
          'Hors ligne, commencez avec un petit modèle et un contexte court.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Obtenir Vanta',
        anchor: 'get-it',
      },
      {
        label: 'En un coup d’œil',
        anchor: 'at-a-glance',
      },
      {
        label: 'Ce qu’est Vanta',
        anchor: 'what-is-vanta',
      },
      {
        label: 'Prix et frais éventuels',
        anchor: 'pricing',
      },
      {
        label: 'Confidentialité et questions ouvertes',
        anchor: 'privacy',
      },
      {
        label: "Le mot du développeur",
        anchor: 'from-the-maker',
      },
      {
        label: 'Vanta face aux alternatives',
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
        label: 'À lire aussi',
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
            text: 'Vanta réunit sur iPhone et iPad trois types de modèles : votre serveur, des modèles téléchargés sur l’appareil et des API cloud avec votre clé.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’achetez une fois, puis vous la reliez à l’ordinateur qui fait tourner vos modèles ou téléchargez un petit modèle sur le téléphone.',
          },
        ],
        items: [
          'Prix selon l’App Store : 6,99 € une fois en France, sans abonnement ni compte, avec le partage familial.',
          'Serveurs : le développeur cite Ollama, LM Studio, llama.cpp, vLLM et d’autres avec une API de chat compatible.',
          'Nouveau en 3.1.3 : voir les modèles chargés et, sur Ollama et LM Studio 0.4 ou plus, les charger, décharger et télécharger depuis le téléphone.',
          'Sur l’appareil : GGUF et MLX depuis Hugging Face ou ModelScope, et import de fichiers GGUF.',
          'Selon le développeur : questions sur des PDF, photos avec modèles de vision, outils MCP, recherche web avec votre clé Tavily, mémoire et discussions de groupe.',
          'Développeur : Ezel Bayraktar, qui a écrit à PromptQuorum en précisant que l’appli est la sienne.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Vanta',
        content: [
          '**C’est un téléchargement payant sur l’App Store pour iPhone et iPad ; les pages du développeur n’indiquent aucune version Android, Windows ou Linux.**',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Site web',
            Lien: '[vantaclient.app](https://vantaclient.app/fr/)',
          },
          {
            'Élément': 'App Store',
            Lien: '[Vanta: Local AI & Self-Hosted](https://apps.apple.com/fr/app/id6758898098)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Lien: '[Politique de confidentialité de Vanta](https://vantaclient.app/privacy/)',
          },
          {
            'Élément': 'Assistance',
            Lien: '[Assistance Vanta](https://vantaclient.app/support/)',
          },
          {
            'Élément': 'GitHub',
            Lien: '[EzeLLM/vanta](https://github.com/EzeLLM/vanta) — guides et suivi des bugs, pas le code source',
          },
        ],
        note: 'iOS ou iPadOS 18.0 ou version ultérieure ; l’App Store indique environ 66 Mo avant tout modèle. Cette Vanta n’a aucun lien avec l’entreprise de conformité en sécurité du même nom. Sur l’App Store français, elle s’appelle « Vanta: IA locale auto-hébergée ».',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En un coup d’œil',
        columns: [
          'Critère',
          'Vanta',
        ],
        rows: [
          {
            Critère: 'Version',
            Vanta: '3.1.3',
          },
          {
            Critère: 'Dernière mise à jour',
            Vanta: '8 décembre 2026 (App Store)',
          },
          {
            Critère: 'Lieu d’exécution',
            Vanta: 'Sur l’appareil, votre serveur ou une API cloud',
          },
          {
            Critère: 'Fonctionne hors ligne',
            Vanta: 'Oui, avec un modèle GGUF ou MLX téléchargé',
          },
          {
            Critère: 'Questions sur des photos',
            Vanta: 'Certains modèles MLX et modèles de vision distants ; pas GGUF',
          },
          {
            Critère: 'Voix',
            Vanta: 'Saisie vocale et lecture à voix haute',
          },
          {
            Critère: 'Import de modèles',
            Vanta: 'Oui, fichiers GGUF',
          },
          {
            Critère: 'Langues de l’appli',
            Vanta: '13, dont français, anglais et japonais',
          },
        ],
      },
      whatIs: {
        id: 'what-is-vanta',
        title: 'Ce qu’est Vanta',
        content: [
          '**Vanta est un client de chat qui permet de passer, dans une même conversation, de votre serveur à un modèle cloud ou à un modèle sur l’appareil.** Pour votre serveur, une configuration guidée couvre Ollama, LM Studio, Jan, llama.cpp, Docker Model Runner et vLLM : selon le développeur, elle cherche le serveur sur votre Wi-Fi et teste une réponse. Les autres serveurs se connectent par leur adresse. Pour débuter, voir [L’IA locale sur iPhone](/fr/power-local-llm/local-ai-on-iphone-guide).',
          'Sur le téléphone, les modèles GGUF passent par llama.cpp et, dans Vanta, ne traitent que du texte, sans appels d’outils par le modèle. Certains modèles MLX lisent aussi des images et appellent des outils. Selon le développeur, un format pris en charge ne garantit pas qu’un modèle se charge ou reste fluide, la mémoire comptant plus que le stockage. L’appli n’a pas été installée pour ce test, qui ne juge donc ni la vitesse ni la qualité des réponses.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et frais éventuels',
        content: [
          '**Vanta coûte 6,99 € une fois en France, selon l’App Store, et le développeur indique qu’il n’y a pas d’achat intégré.** Lors de la vérification, l’App Store affichait aussi 6,99 € en Allemagne et en Espagne et 5,99 $ aux États-Unis. Aucune offre gratuite ne permet de l’essayer.',
          'L’achat ne couvre que l’appli. Les fournisseurs cloud facturent leur API, un abonnement de chat n’inclut pas forcément l’accès à l’API, et les services de recherche ou de transcription peuvent être payants.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et questions ouvertes',
        content: [
          '**La politique de confidentialité indique que Vanta n’a ni compte, ni analyse d’audience, ni serveur propre, et que les conversations restent sur l’iPhone ou l’iPad, les clés d’API étant dans le trousseau iOS.** Ce sont les déclarations du développeur ; le code est fermé et le trafic réseau n’a pas été inspecté. À prendre en compte :',
        ],
        items: [
          'Avec un modèle serveur ou cloud, la requête part vers ce point d’accès et peut contenir l’historique, des souvenirs et des extraits de documents.',
          'Le HTTP simple sur un réseau domestique n’est pas chiffré ; à l’extérieur, utilisez un VPN comme Tailscale ou HTTPS.',
          'Recherche web, outils MCP, embeddings distants et transcription cloud envoient des données même si le modèle de chat est local.',
          'Le modèle météo facultatif envoie votre position à Open-Meteo ; selon la politique, il est désactivé par défaut.',
          'L’App Store affichait 7 notes aux États-Unis, les retours extérieurs sont donc rares.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: "Le mot du développeur",
        content: [
          "Ezel Bayraktar, développeur de Vanta, a envoyé cette note à PromptQuorum. C'est le récit du développeur lui-même, pas une évaluation indépendante de PromptQuorum, et PromptQuorum n'a pas fait fonctionner l'application.",
          "« J'ai créé Vanta parce que je voulais sur mon iPhone une seule application pour tous les modèles que j'utilise : le serveur Ollama ou LM Studio de mon propre ordinateur, de petits modèles sur le téléphone quand il n'y a pas de connexion, et des modèles cloud avec mes propres clés API. La plupart des applications font l'une de ces choses. Vanta fait les trois, et vous pouvez passer de l'une à l'autre dans la même conversation. C'est une application payante que l'on achète une fois, sans compte et sans serveur à moi entre les deux. J'y travaille seul, et les demandes de ceux qui l'utilisent décident de ce que je développe ensuite. »",
        ],
        note: "— Ezel Bayraktar, développeur de Vanta",
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Vanta face aux alternatives',
        content: [
          'Quatre autres applis de chat mobile de l’annuaire se prêtent à la comparaison.',
        ],
        columns: [
          'Appli',
          'Plateformes',
          'Prix et licence',
          'Différence principale',
        ],
        rows: [
          {
            Appli: '**Vanta**',
            Plateformes: 'iPhone, iPad',
            'Prix et licence': 'Achat unique, code fermé',
            'Différence principale': 'Serveur, GGUF et MLX sur l’appareil, vos clés d’API',
          },
          {
            Appli: '[Reins](/fr/power-local-llm/reins-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix et licence': 'Freemium, code fermé (anciennes versions GPL-3.0)',
            'Différence principale': 'Téléchargement gratuit ; client serveur avec MLX sur l’appareil',
          },
          {
            Appli: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iOS, Android',
            'Prix et licence': 'Gratuit, MIT',
            'Différence principale': 'Open source ; aussi sur Android',
          },
          {
            Appli: '[Private LLM](/fr/power-local-llm/private-llm-review)',
            Plateformes: 'iOS, macOS',
            'Prix et licence': 'Payante, code fermé',
            'Différence principale': 'Centrée sur les modèles embarqués ; aussi sur Mac',
          },
          {
            Appli: '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
            Plateformes: 'iOS, macOS',
            'Prix et licence': 'Freemium, code fermé',
            'Différence principale': 'Abonnement Pro ; modèles cloud facultatifs',
          },
        ],
        note: 'Les fonctions et prix des tiers évoluent ; vérifiez chaque projet avant de choisir.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Vanta peut-elle gérer les modèles de mon serveur Ollama ?',
            a: 'Selon le développeur, oui depuis la 3.1.3 : charger, décharger, garder un modèle en mémoire et en télécharger. Rien ne change sur le serveur sans votre action.',
          },
          {
            q: 'Pourquoi localhost ne fonctionne-t-il pas ?',
            a: 'Sur un iPhone, localhost désigne le téléphone. Utilisez l’adresse réseau de l’ordinateur et vérifiez que le serveur écoute sur le réseau.',
          },
          {
            q: 'Est-elle open source ?',
            a: 'Non. Le dépôt GitHub ne contient que des guides et des rapports de bugs.',
          },
          {
            q: 'Quelles sont les langues de l’appli ?',
            a: 'Français, anglais, allemand, espagnol, italien, polonais, russe, portugais du Brésil, japonais, coréen, chinois simplifié et traditionnel, et afrikaans.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Vanta semble un choix raisonnable pour réunir serveur domestique, modèles hors ligne et clés d’API dans une seule appli iPhone, en payant une fois.',
          'Les réserves : code fermé, déclarations de confidentialité non vérifiées de façon indépendante, pas d’essai gratuit et peu de notes. Pour une appli gratuite ou open source, comparez les alternatives ci-dessus.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Vanta](https://vantaclient.app/) — fonctions et serveurs pris en charge.',
          '[Fiche App Store de Vanta](https://apps.apple.com/fr/app/id6758898098) — version, configuration, prix, notes de version.',
          '[Politique de confidentialité de Vanta](https://vantaclient.app/privacy/) — ce qui quitte l’appareil.',
          '[Page de compatibilité de Vanta](https://vantaclient.app/compatibility/) — capacités par moteur.',
          '[Mises à jour de Vanta](https://vantaclient.app/changelog/) — historique des versions.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de l\'application Reins](/fr/power-local-llm/reins-review) — un autre client iPhone pour votre serveur.',
          '[L’IA locale sur iPhone](/fr/power-local-llm/local-ai-on-iphone-guide) — ce qui marche sur le téléphone ou non.',
          '[Les meilleures applis d’IA locale pour iPhone](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le panorama complet.',
          '[L’annuaire complet des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-12',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/vanta-client-review-hero-ja.webp',
    title: 'Vantaレビュー：iPhone・iPadのローカルAIと自宅サーバー接続',
    seoTitle: 'Vantaレビュー：iPhoneのローカルAIチャットアプリ',
    intro: 'Vantaは買い切りのiPhone・iPad向けチャットアプリです。自分のOllamaやLM Studioサーバーに接続し、端末上でGGUF・MLXモデルを実行し、自分のクラウドAPIキーも使えます。このレビューでは、開発者とApp Storeの記載内容、端末から送られるデータ、比較対象のアプリを整理します。',
    metaDescription: 'VantaはiPhoneやiPadを自分のOllama・LM Studioサーバーに接続し、GGUF・MLXモデルをオフラインでも実行。APIキーも使える買い切りアプリです。',
    twitterDescription: 'Vantaレビュー：自分のサーバー、オフラインのGGUF・MLXモデル、APIキーに対応するiPhone・iPadアプリ。公開情報を確認、実機検証はしていません。',
    audience: '自宅サーバーでモデルを動かしている人や、サブスクなしでオフラインモデルとAPIキーを1つのアプリにまとめたいiPhone・iPadユーザー。',
    readTime: '約5分',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vanta app review',
    targetKeywords: [
      'vanta アプリ レビュー',
      'vanta ai チャット',
      'ollama iphone クライアント',
      'lm studio iphone アプリ',
      'gguf mlx ios アプリ',
      'iphone ローカルai 自宅サーバー',
    ],
    current_models_mentioned: [
      'Apple Intelligence',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Vantaはクローズドソースのチャットアプリです。自分のモデルサーバーに接続するか、ダウンロードしたGGUF・MLXモデルを端末で実行するか、自分のキーでクラウド事業者にリクエストを送ります。**本レビューは2026年12月8日のバージョン3.1.3が対象で、実機検証ではなく公開ページに基づきます。',
    quickAnswerTop: {
      ja: {
        question: 'iPhoneでローカルAIを使うのにVantaは向いていますか？',
        answer: 'すでにOllamaやLM Studioを使っていて、小型のオフラインモデルも同じアプリで扱いたい人に向きます。先払いなので、使うサーバーが対応一覧にあるか先に確認してください。',
        bullets: [
          'iOS/iPadOS 18以降が必要。Apple IntelligenceはiOS 26と対応端末が必要です。',
          '自宅ではガイド付き設定を使い、外出先ではVPNかHTTPSを利用します。',
          'オフラインでは小型モデルと短いコンテキストから始めます。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: '先に結論',
        anchor: 'quick-answer',
      },
      {
        label: 'Vantaの入手',
        anchor: 'get-it',
      },
      {
        label: 'ひと目でわかる仕様',
        anchor: 'at-a-glance',
      },
      {
        label: 'Vantaとは',
        anchor: 'what-is-vanta',
      },
      {
        label: '価格と追加費用',
        anchor: 'pricing',
      },
      {
        label: 'プライバシーと未確認点',
        anchor: 'privacy',
      },
      {
        label: "開発者より",
        anchor: 'from-the-maker',
      },
      {
        label: 'Vantaと代替アプリの比較',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Vantaは、自分のサーバー、端末にダウンロードしたモデル、自分のキーで使うクラウドAPIの3種類を1つにまとめたiPhone・iPadアプリです。',
          },
          {
            type: 'plain-terms',
            text: '一度購入して、モデルを動かしているパソコンにつなぐか、小型モデルをスマホに入れて使います。',
          },
        ],
        items: [
          '価格（App Store）：日本では買い切り¥1,000。サブスクもアカウントも不要で、ファミリー共有に対応。',
          'サーバー：開発者はOllama、LM Studio、llama.cpp、vLLMなど互換チャットAPIを持つものを挙げています。',
          '3.1.3の新機能：サーバーで読み込み中のモデルを表示。OllamaとLM Studio 0.4以降は読み込み・解放・ダウンロードもスマホから可能。',
          '端末上：Hugging FaceかModelScopeのGGUF・MLXに加え、GGUFファイルの取り込みに対応。',
          '開発者の説明では、PDFへの質問、画像対応モデルでの写真、MCPツール、自分のTavilyキーでのWeb検索、メモリー、グループチャットも利用可能。',
          '開発者：Ezel Bayraktar氏。本人のアプリであることを明記してPromptQuorumにメールがありました。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Vantaの入手',
        content: [
          '**iPhone・iPad向けの有料App Storeアプリです。開発者のページにAndroid、Windows、Linux版の記載はありません。**',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': '公式サイト',
            'リンク': '[vantaclient.app](https://vantaclient.app/ja/)',
          },
          {
            '項目': 'App Store',
            'リンク': '[Vanta: Local AI & Self-Hosted](https://apps.apple.com/jp/app/id6758898098)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[Vantaのプライバシーポリシー](https://vantaclient.app/privacy/)',
          },
          {
            '項目': 'サポート',
            'リンク': '[Vantaサポート](https://vantaclient.app/support/)',
          },
          {
            '項目': 'GitHub',
            'リンク': '[EzeLLM/vanta](https://github.com/EzeLLM/vanta) — ガイドと不具合報告用。ソースコードではありません',
          },
        ],
        note: 'iOS/iPadOS 18.0以降が必要です。App Storeの容量はモデルを除いて約66 MBです。同名のセキュリティコンプライアンス企業とは無関係です。日本のApp Storeでの名称は「Vanta：ローカルAIと自前サーバーでチャット」です。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'ひと目でわかる仕様',
        columns: [
          '項目',
          'Vanta',
        ],
        rows: [
          {
            '項目': 'バージョン',
            Vanta: '3.1.3',
          },
          {
            '項目': '最終更新',
            Vanta: '2026年12月8日（App Store）',
          },
          {
            '項目': '実行場所',
            Vanta: '端末、自分のサーバー、またはクラウドAPI',
          },
          {
            '項目': 'オフライン利用',
            Vanta: '可能（GGUFかMLXモデルをダウンロードした場合）',
          },
          {
            '項目': '写真への質問',
            Vanta: '一部のMLXモデルと接続先の画像対応モデル。GGUFは非対応',
          },
          {
            '項目': '音声',
            Vanta: '音声入力と読み上げ',
          },
          {
            '項目': 'モデルの取り込み',
            Vanta: '可能（GGUFファイル）',
          },
          {
            '項目': 'アプリの言語',
            Vanta: '日本語、英語など13言語',
          },
        ],
      },
      whatIs: {
        id: 'what-is-vanta',
        title: 'Vantaとは',
        content: [
          '**Vantaは、1つの会話の中で自分のサーバー、クラウドモデル、端末上のモデルを切り替えられるチャットクライアントです。** 自分のサーバー向けには、Ollama、LM Studio、Jan、llama.cpp、Docker Model Runner、vLLMのガイド付き設定があります。開発者によると、Wi-Fi上のサーバーを探して応答をテストします。その他のサーバーはアドレスを指定して接続します。基礎は[iPhoneのローカルAI](/ja/power-local-llm/local-ai-on-iphone-guide)をご覧ください。',
          'スマホ上のGGUFモデルはllama.cppで動き、Vantaではテキストのみで、モデルからのツール呼び出しはできません。一部のMLXモデルは画像の読み取りとツール呼び出しに対応します。開発者は、対応形式でもモデルが読み込めて快適に動くとは限らず、ストレージよりメモリーが重要だと説明しています。本レビューではアプリを導入していないため、速度や回答品質は評価していません。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '価格と追加費用',
        content: [
          '**App Storeによると、Vantaは日本では買い切り¥1,000です。開発者によるとアプリ内課金はありません。** 確認時点では米国5.99ドル、ドイツ・フランス・スペイン6,99ユーロでした。無料で試せるプランはありません。',
          '購入で得られるのはアプリのみです。クラウド事業者はAPI利用料を別途請求し、チャットの月額契約にAPI利用が含まれるとは限りません。検索や文字起こしのサービスも別料金の場合があります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーと未確認点',
        content: [
          '**プライバシーポリシーには、Vantaにはアカウントも解析も自社サーバーもなく、会話はiPhoneやiPadに残り、APIキーはiOSのキーチェーンに保存されるとあります。** これは開発者の説明です。コードは非公開で、通信内容は調べていません。次の点を考慮してください。',
        ],
        items: [
          'サーバーやクラウドのモデルでは、リクエストは接続先へ送られ、履歴、メモリー、文書の抜粋を含む場合があります。',
          '自宅内の通常のHTTPは暗号化されません。外出先ではTailscaleなどのVPNかHTTPSを使ってください。',
          'Web検索、MCPツール、外部の埋め込み、クラウド文字起こしは、チャットモデルがローカルでも外部にデータを送ります。',
          '任意の天気テンプレートは位置情報をOpen-Meteoに送ります。ポリシーによると、オンにしない限り無効です。',
          '確認時点で米国App Storeの評価は7件で、第三者の感想はまだ多くありません。',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: "開発者より",
        content: [
          "Vantaの開発者であるEzel Bayraktar氏が、このメモをPromptQuorumに送ってくれました。これは開発者自身の説明であり、PromptQuorumによる独立した評価ではありません。PromptQuorumはこのアプリを実行していません。",
          "「私がVantaを作ったのは、自分が使うすべてのモデルを扱えるアプリがiPhoneに一つ欲しかったからです。自分のコンピューター上のOllamaやLM Studioのサーバー、接続がないときのためのスマートフォン上の小型モデル、そして自分のAPIキーで使うクラウドモデルです。多くのアプリはこのうちの一つに対応しています。Vantaは三つすべてに対応し、同じ会話の中で切り替えられます。一度購入すれば使える有料アプリで、アカウントは不要で、間に私のサーバーが入ることもありません。私は一人で開発していて、次に何を作るかは使っている人たちからの要望で決まります。」",
        ],
        note: "— Ezel Bayraktar、Vantaの開発者",
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Vantaと代替アプリの比較',
        content: [
          'ディレクトリ内の次の4つのスマホ向けチャットアプリが比較対象です。',
        ],
        columns: [
          'アプリ',
          '対応端末',
          '価格形態とライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '**Vanta**',
            '対応端末': 'iPhone, iPad',
            '価格形態とライセンス': '買い切り、クローズド',
            '主な違い': 'サーバー、端末上のGGUF・MLX、APIキー',
          },
          {
            'アプリ': '[Reins](/ja/power-local-llm/reins-review)',
            '対応端末': 'iPhone, iPad, Mac',
            '価格形態とライセンス': 'フリーミアム、クローズド（旧版はGPL-3.0）',
            '主な違い': '無料で入手可。サーバー接続と端末上のMLX',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応端末': 'iOS, Android',
            '価格形態とライセンス': '無料、MIT',
            '主な違い': 'オープンソース。Androidにも対応',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            '対応端末': 'iOS, macOS',
            '価格形態とライセンス': '有料、クローズド',
            '主な違い': '端末上のモデル中心。Macにも対応',
          },
          {
            'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
            '対応端末': 'iOS, macOS',
            '価格形態とライセンス': 'フリーミアム、クローズド',
            '主な違い': 'Proはサブスク。クラウドモデルは任意',
          },
        ],
        note: '他社の機能と価格は変わります。決める前に各アプリを確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'OllamaサーバーのモデルをVantaで管理できますか？',
            a: '開発者によると3.1.3から可能で、読み込み、解放、常駐、新規取得ができます。タップしない限りサーバー側は変わりません。',
          },
          {
            q: 'localhostで接続できないのはなぜですか？',
            a: 'iPhoneではlocalhostはスマホ自身を指します。パソコンのネットワークアドレスを使い、サーバーがネットワークで待ち受けているか確認してください。',
          },
          {
            q: 'オープンソースですか？',
            a: 'いいえ。GitHubのリポジトリにはガイドと不具合報告だけがあります。',
          },
          {
            q: 'アプリはどの言語に対応していますか？',
            a: '日本語、英語、ドイツ語、フランス語、スペイン語、イタリア語、ポーランド語、ロシア語、ブラジルポルトガル語、韓国語、簡体字・繁体字中国語、アフリカーンス語です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          '自宅サーバー、オフラインモデル、APIキーを1つのiPhoneアプリにまとめ、一度の支払いで済ませたいなら、妥当な選択肢に見えます。',
          '留意点は、コードが非公開であること、プライバシーの説明が独立に検証されていないこと、無料で試せないこと、評価が少ないことです。無料やオープンソースを重視するなら上の代替アプリと比べてください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Vanta公式サイト](https://vantaclient.app/) — 機能と対応サーバー。',
          '[VantaのApp Storeページ](https://apps.apple.com/jp/app/id6758898098) — バージョン、要件、価格、更新内容。',
          '[Vantaのプライバシーポリシー](https://vantaclient.app/privacy/) — 端末から送られる情報。',
          '[Vantaの互換性ページ](https://vantaclient.app/compatibility/) — 実行方式ごとの機能。',
          '[Vantaの更新履歴](https://vantaclient.app/changelog/) — リリースの経緯。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Reinsレビュー](/ja/power-local-llm/reins-review) — 自分のサーバー向けの別のiPhoneクライアント。',
          '[iPhoneのローカルAI](/ja/power-local-llm/local-ai-on-iphone-guide) — スマホでできることとできないこと。',
          '[iPhone向けローカルAIアプリのおすすめ](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — より広い比較。',
          '[ローカルLLMソフトウェア総合ディレクトリ](/ja/directory) — ほかのローカルAIツール。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-12',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/vanta-client-review-hero-pt.webp',
    title: 'Análise do Vanta: IA local e servidor próprio no iPhone e iPad',
    seoTitle: 'Análise do Vanta: app de chat de IA local no iPhone',
    intro: 'O Vanta é um app de chat para iPhone e iPad de compra única que conversa com o seu servidor Ollama ou LM Studio, roda modelos GGUF e MLX no aparelho e aceita suas chaves de API na nuvem. Esta análise mostra o que o desenvolvedor e a App Store documentam, o que sai do aparelho e com quais apps comparar.',
    metaDescription: 'O Vanta liga iPhone ou iPad ao seu servidor Ollama ou LM Studio, roda modelos GGUF e MLX offline e usa suas chaves de API. Compra única.',
    twitterDescription: 'Análise do Vanta: chat no iPhone e iPad com seu servidor, modelos GGUF e MLX offline e suas chaves de API. Fontes conferidas, sem teste prático.',
    audience: 'Donos de iPhone e iPad que rodam modelos em um servidor em casa ou querem modelos offline e suas chaves de API em um app sem assinatura.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vanta app review',
    targetKeywords: [
      'análise vanta app',
      'vanta app de chat ia',
      'cliente ollama iphone',
      'app lm studio iphone',
      'app gguf mlx ios',
      'ia local iphone servidor próprio',
    ],
    current_models_mentioned: [
      'Apple Intelligence',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**O Vanta é um app de chat de código fechado para iPhone e iPad que se conecta ao seu servidor de modelos, roda no aparelho modelos GGUF e MLX baixados ou envia os pedidos a um provedor na nuvem com a sua chave.** Esta análise cobre a versão 3.1.3, de 8 de dezembro de 2026, e se baseia em páginas públicas, não em testes práticos.',
    quickAnswerTop: {
      pt: {
        question: 'Vale a pena usar o Vanta para IA local no iPhone?',
        answer: 'Ele serve melhor para quem já usa Ollama ou LM Studio e quer também modelos pequenos offline no mesmo app. O pagamento é antecipado, então confira antes se o seu servidor é compatível.',
        bullets: [
          'Exige iOS ou iPadOS 18; o chat com Apple Intelligence precisa de iOS 26 e aparelho compatível.',
          'Na sua rede, use a configuração guiada; fora de casa, VPN ou HTTPS.',
          'Offline, comece com um modelo pequeno e contexto curto.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Obter o Vanta',
        anchor: 'get-it',
      },
      {
        label: 'Visão geral',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é o Vanta',
        anchor: 'what-is-vanta',
      },
      {
        label: 'Preço e possíveis custos extras',
        anchor: 'pricing',
      },
      {
        label: 'Privacidade e questões em aberto',
        anchor: 'privacy',
      },
      {
        label: "Do desenvolvedor",
        anchor: 'from-the-maker',
      },
      {
        label: 'Vanta e as alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Vanta é um único app de iPhone e iPad para três tipos de modelo: seu servidor, modelos baixados no aparelho e APIs na nuvem com sua chave.',
          },
          {
            type: 'plain-terms',
            text: 'Você compra uma vez e o conecta ao computador que roda seus modelos, ou baixa um modelo pequeno no telefone.',
          },
        ],
        items: [
          'Preço segundo a App Store: R$ 19,90 uma vez no Brasil, sem assinatura, sem conta e com Compartilhamento Familiar.',
          'Servidores: o desenvolvedor cita Ollama, LM Studio, llama.cpp, vLLM e outros com API de chat compatível.',
          'Novo na 3.1.3: ver os modelos carregados e, no Ollama e no LM Studio 0.4 ou posterior, carregar, descarregar e baixar pelo telefone.',
          'No aparelho: GGUF e MLX do Hugging Face ou ModelScope, além de arquivos GGUF importados.',
          'Extras segundo o desenvolvedor: perguntas sobre PDFs, fotos com modelos de visão, ferramentas MCP, busca na web com sua chave Tavily, memória e chats em grupo.',
          'Desenvolvedor: Ezel Bayraktar, que escreveu à PromptQuorum informando que o app é seu.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obter o Vanta',
        content: [
          '**É um download pago da App Store para iPhone e iPad; as páginas do desenvolvedor não citam versão para Android, Windows ou Linux.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Site',
            Link: '[vantaclient.app](https://vantaclient.app/pt-br/)',
          },
          {
            Item: 'App Store',
            Link: '[Vanta: Local AI & Self-Hosted](https://apps.apple.com/br/app/id6758898098)',
          },
          {
            Item: 'Política de privacidade',
            Link: '[Política de privacidade do Vanta](https://vantaclient.app/privacy/)',
          },
          {
            Item: 'Suporte',
            Link: '[Suporte do Vanta](https://vantaclient.app/support/)',
          },
          {
            Item: 'GitHub',
            Link: '[EzeLLM/vanta](https://github.com/EzeLLM/vanta) — guias e registro de problemas, sem código-fonte',
          },
        ],
        note: 'Exige iOS ou iPadOS 18.0 ou posterior; a App Store informa cerca de 66 MB antes de baixar modelos. Este Vanta não tem relação com a empresa de conformidade de segurança de mesmo nome. Na App Store do Brasil, aparece como “Vanta: IA local e offline”.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'Vanta',
        ],
        rows: [
          {
            Atributo: 'Versão',
            Vanta: '3.1.3',
          },
          {
            Atributo: 'Última atualização',
            Vanta: '8 de dezembro de 2026 (App Store)',
          },
          {
            Atributo: 'Onde roda',
            Vanta: 'No aparelho, no seu servidor ou em uma API na nuvem',
          },
          {
            Atributo: 'Funciona offline',
            Vanta: 'Sim, com um modelo GGUF ou MLX baixado',
          },
          {
            Atributo: 'Perguntas sobre fotos',
            Vanta: 'Alguns modelos MLX e modelos de visão remotos; não GGUF',
          },
          {
            Atributo: 'Voz',
            Vanta: 'Entrada por voz e leitura em voz alta',
          },
          {
            Atributo: 'Importar modelos próprios',
            Vanta: 'Sim, arquivos GGUF',
          },
          {
            Atributo: 'Idiomas do app',
            Vanta: '13, incluindo português do Brasil, inglês e japonês',
          },
        ],
      },
      whatIs: {
        id: 'what-is-vanta',
        title: 'O que é o Vanta',
        content: [
          '**O Vanta é um cliente de chat que permite alternar, na mesma conversa, entre seu servidor, um modelo na nuvem e um modelo no aparelho.** Para o seu servidor há uma configuração guiada para Ollama, LM Studio, Jan, llama.cpp, Docker Model Runner e vLLM: segundo o desenvolvedor, ela procura o servidor no seu Wi-Fi e testa uma resposta. Outros servidores se conectam pelo endereço. Para começar, veja [IA local no iPhone](/pt/power-local-llm/local-ai-on-iphone-guide).',
          'No telefone, os modelos GGUF rodam com llama.cpp e, no Vanta, só trabalham com texto, sem chamadas de ferramentas pelo modelo. Alguns modelos MLX também leem imagens e chamam ferramentas. O desenvolvedor avisa que um formato compatível não garante que um modelo carregue ou rode com folga, pois a memória pesa mais que o armazenamento. O app não foi instalado para esta análise, que não avalia velocidade nem qualidade das respostas.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e possíveis custos extras',
        content: [
          '**O Vanta custa R$ 19,90 uma única vez no Brasil, segundo a App Store, e o desenvolvedor informa que não há compras dentro do app.** Na consulta, a App Store mostrava US$ 5,99 nos EUA e 6,99 € na Alemanha, França e Espanha. Não há versão gratuita para experimentar antes.',
          'A compra cobre apenas o app. Provedores na nuvem cobram o uso da própria API, uma assinatura de chat nem sempre inclui acesso à API, e serviços de busca ou transcrição podem cobrar à parte.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e questões em aberto',
        content: [
          '**A política de privacidade diz que o Vanta não tem conta, análise de uso nem servidor próprio, e que as conversas ficam no iPhone ou iPad, com as chaves de API nas Chaves do iOS.** São declarações do desenvolvedor; o código é fechado e o tráfego de rede não foi inspecionado. Vale considerar:',
        ],
        items: [
          'Com modelo de servidor ou na nuvem, o pedido vai para esse destino e pode incluir o histórico, memórias e trechos de documentos.',
          'HTTP simples na rede de casa não é criptografado; fora de casa, use uma VPN como o Tailscale ou HTTPS.',
          'Busca na web, ferramentas MCP, embeddings remotos e transcrição na nuvem enviam dados mesmo com o modelo de chat local.',
          'O modelo opcional de clima envia sua localização ao Open-Meteo; segundo a política, fica desligado até você ativar.',
          'A App Store mostrava 7 avaliações nos EUA, portanto há pouco retorno externo.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: "Do desenvolvedor",
        content: [
          "Ezel Bayraktar, desenvolvedor do Vanta, enviou esta nota ao PromptQuorum. É o relato do próprio desenvolvedor, não uma avaliação independente do PromptQuorum, e o PromptQuorum não executou o app.",
          "“Criei o Vanta porque queria no meu iPhone um único app para todos os modelos que uso: o servidor Ollama ou LM Studio no meu próprio computador, modelos pequenos no telefone para quando não há conexão e modelos na nuvem por meio das minhas próprias chaves de API. A maioria dos apps faz uma dessas coisas. O Vanta faz as três, e você pode alternar entre elas na mesma conversa. É um app pago que se compra uma única vez, sem conta e sem nenhum servidor meu no meio. Trabalho nele sozinho, e os pedidos de quem o usa decidem o que vou criar em seguida.”",
        ],
        note: "— Ezel Bayraktar, desenvolvedor do Vanta",
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Vanta e as alternativas',
        content: [
          'Quatro outros apps de chat para celular do diretório são a comparação natural.',
        ],
        columns: [
          'App',
          'Plataformas',
          'Preço e licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '**Vanta**',
            Plataformas: 'iPhone, iPad',
            'Preço e licença': 'Compra única, código fechado',
            'Principal diferença': 'Servidor, GGUF e MLX no aparelho e suas chaves de API',
          },
          {
            App: '[Reins](/pt/power-local-llm/reins-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço e licença': 'Freemium, código fechado (versões antigas GPL-3.0)',
            'Principal diferença': 'Download gratuito; cliente de servidor com MLX no aparelho',
          },
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            'Preço e licença': 'Grátis, MIT',
            'Principal diferença': 'Código aberto; também no Android',
          },
          {
            App: '[Private LLM](/pt/power-local-llm/private-llm-review)',
            Plataformas: 'iOS, macOS',
            'Preço e licença': 'Pago, código fechado',
            'Principal diferença': 'Focado em modelos no aparelho; também no Mac',
          },
          {
            App: '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
            Plataformas: 'iOS, macOS',
            'Preço e licença': 'Freemium, código fechado',
            'Principal diferença': 'Assinatura Pro; modelos na nuvem opcionais',
          },
        ],
        note: 'Recursos e preços de terceiros mudam; confira cada projeto antes de decidir.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Vanta gerencia os modelos do meu servidor Ollama?',
            a: 'Segundo o desenvolvedor, sim desde a 3.1.3: dá para carregar, descarregar, manter um modelo na memória e baixar novos. Nada muda no servidor sem um toque.',
          },
          {
            q: 'Por que localhost não funciona?',
            a: 'No iPhone, localhost é o próprio telefone. Use o endereço de rede do computador e confirme que o servidor escuta na rede.',
          },
          {
            q: 'É de código aberto?',
            a: 'Não. O repositório no GitHub contém apenas guias e relatos de erros.',
          },
          {
            q: 'Quais idiomas o app tem?',
            a: 'Português do Brasil, inglês, alemão, francês, espanhol, italiano, polonês, russo, japonês, coreano, chinês simplificado e tradicional e africâner.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Vanta parece uma escolha sensata para quem quer o servidor de casa, modelos offline e as próprias chaves de API em um só app de iPhone, pagando uma vez.',
          'As ressalvas: código fechado, declarações de privacidade sem verificação independente, sem teste gratuito e poucas avaliações. Se você quer um app grátis ou de código aberto, compare as alternativas acima.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Vanta](https://vantaclient.app/) — recursos e servidores compatíveis.',
          '[Página do Vanta na App Store](https://apps.apple.com/br/app/id6758898098) — versão, requisitos, preço, notas da versão.',
          '[Política de privacidade do Vanta](https://vantaclient.app/privacy/) — o que sai do aparelho.',
          '[Página de compatibilidade do Vanta](https://vantaclient.app/compatibility/) — recursos por motor.',
          '[Atualizações do Vanta](https://vantaclient.app/changelog/) — histórico de versões.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Reins](/pt/power-local-llm/reins-review) — outro cliente de iPhone para o seu servidor.',
          '[IA local no iPhone](/pt/power-local-llm/local-ai-on-iphone-guide) — o que funciona no telefone e o que não.',
          '[Melhores apps de IA local para iPhone](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama mais amplo.',
          '[O diretório completo de software LLM local](/pt/directory) — mais ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-12',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/vanta-client-review-hero-ar.webp',
    title: 'مراجعة Vanta: ذكاء اصطناعي محلي وخادمك الخاص على iPhone وiPad',
    seoTitle: 'مراجعة Vanta: تطبيق دردشة بذكاء محلي على iPhone',
    intro: 'Vanta تطبيق دردشة لـ iPhone وiPad يُشترى مرة واحدة، يتصل بخادم Ollama أو LM Studio الخاص بك، ويشغّل نماذج GGUF وMLX على الجهاز، ويقبل مفاتيح API السحابية الخاصة بك. توضح هذه المراجعة ما يوثقه المطور وApp Store، وما يغادر الجهاز، والتطبيقات التي يمكن مقارنته بها.',
    metaDescription: 'يربط Vanta هاتف iPhone أو iPad بخادم Ollama أو LM Studio، ويشغّل نماذج GGUF وMLX دون اتصال ويستخدم مفاتيح API الخاصة بك. شراء لمرة واحدة.',
    twitterDescription: 'مراجعة Vanta: دردشة على iPhone وiPad مع خادمك ونماذج GGUF وMLX دون اتصال ومفاتيح API الخاصة بك. تحققنا من المصادر دون اختبار عملي.',
    audience: 'مستخدمو iPhone وiPad الذين يشغّلون نماذج على خادم منزلي، أو يريدون نماذج دون اتصال ومفاتيح API في تطبيق واحد بلا اشتراك.',
    readTime: '5 دقائق قراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vanta app review',
    targetKeywords: [
      'مراجعة تطبيق vanta',
      'تطبيق دردشة vanta',
      'عميل ollama لـ iphone',
      'تطبيق lm studio لـ iphone',
      'تطبيق gguf mlx ios',
      'ذكاء اصطناعي محلي iphone',
    ],
    current_models_mentioned: [
      'Apple Intelligence',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Vanta تطبيق دردشة مغلق المصدر لـ iPhone وiPad يتصل بخادم النماذج الخاص بك، أو يشغّل على الجهاز نماذج GGUF وMLX بعد تنزيلها، أو يرسل الطلبات إلى مزود سحابي بمفتاحك.** تغطي المراجعة الإصدار 3.1.3 بتاريخ 8 ديسمبر 2026، وتعتمد على صفحات عامة لا على اختبار عملي.',
    quickAnswerTop: {
      ar: {
        question: 'هل يستحق Vanta الشراء لاستخدام الذكاء الاصطناعي المحلي على iPhone؟',
        answer: 'يناسبك أكثر إن كنت تستخدم Ollama أو LM Studio بالفعل وتريد أيضًا نماذج صغيرة دون اتصال في التطبيق نفسه. الدفع مسبق، فتأكد أولًا من أن خادمك مدعوم.',
        bullets: [
          'يتطلب iOS أو iPadOS 18؛ ودردشة Apple Intelligence تحتاج iOS 26 وجهازًا مدعومًا.',
          'في شبكتك استخدم الإعداد الموجَّه؛ وخارج المنزل استخدم VPN أو HTTPS.',
          'دون اتصال، ابدأ بنموذج صغير وسياق قصير.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'الحصول على Vanta',
        anchor: 'get-it',
      },
      {
        label: 'نظرة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو Vanta',
        anchor: 'what-is-vanta',
      },
      {
        label: 'السعر والتكاليف الإضافية',
        anchor: 'pricing',
      },
      {
        label: 'الخصوصية والأسئلة المفتوحة',
        anchor: 'privacy',
      },
      {
        label: "من المطوّر",
        anchor: 'from-the-maker',
      },
      {
        label: 'Vanta مقارنة بالبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
            text: 'Vanta تطبيق واحد لـ iPhone وiPad لثلاثة أنواع من النماذج: خادمك، ونماذج منزّلة على الجهاز، وواجهات سحابية بمفتاحك.',
          },
          {
            type: 'plain-terms',
            text: 'تشتريه مرة واحدة ثم توصله بالحاسوب الذي يشغّل نماذجك، أو تنزّل نموذجًا صغيرًا على الهاتف.',
          },
        ],
        items: [
          'السعر حسب App Store: 24.99 ريال سعودي لمرة واحدة، بلا اشتراك ولا حساب ومع المشاركة العائلية.',
          'الخوادم: يذكر المطور Ollama وLM Studio وllama.cpp وvLLM وغيرها ذات واجهة دردشة متوافقة.',
          'الجديد في 3.1.3: عرض النماذج المحمّلة على الخادم، وفي Ollama وLM Studio 0.4 أو أحدث تحميلها وإخراجها من الذاكرة وتنزيلها من الهاتف.',
          'على الجهاز: نماذج GGUF وMLX من Hugging Face أو ModelScope، مع استيراد ملفات GGUF.',
          'إضافات حسب المطور: أسئلة حول ملفات PDF، وصور مع نماذج الرؤية، وأدوات MCP، وبحث ويب بمفتاح Tavily، وذاكرة ومحادثات جماعية.',
          'المطور: Ezel Bayraktar، وقد راسل PromptQuorum موضحًا أن التطبيق من تطويره.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على Vanta',
        content: [
          '**التطبيق تنزيل مدفوع من App Store لـ iPhone وiPad؛ ولا تذكر صفحات المطور إصدارًا لـ Android أو Windows أو Linux.**',
        ],
        columns: [
          'العنصر',
          'الرابط',
        ],
        rows: [
          {
            'العنصر': 'الموقع',
            'الرابط': '[vantaclient.app](https://vantaclient.app/)',
          },
          {
            'العنصر': 'App Store',
            'الرابط': '[Vanta: Local AI & Self-Hosted](https://apps.apple.com/sa/app/id6758898098)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'الرابط': '[سياسة خصوصية Vanta](https://vantaclient.app/privacy/)',
          },
          {
            'العنصر': 'الدعم',
            'الرابط': '[دعم Vanta](https://vantaclient.app/support/)',
          },
          {
            'العنصر': 'GitHub',
            'الرابط': '[EzeLLM/vanta](https://github.com/EzeLLM/vanta) — أدلة وتتبع المشكلات، لا شيفرة مصدرية',
          },
        ],
        note: 'يتطلب iOS أو iPadOS 18.0 أو أحدث؛ ويذكر App Store حجمًا نحو 66 ميغابايت قبل تنزيل أي نموذج. لا علاقة لهذا التطبيق بشركة الامتثال الأمني التي تحمل الاسم نفسه.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'نظرة سريعة',
        columns: [
          'الخاصية',
          'Vanta',
        ],
        rows: [
          {
            'الخاصية': 'الإصدار',
            Vanta: '3.1.3',
          },
          {
            'الخاصية': 'آخر تحديث',
            Vanta: '8 ديسمبر 2026 (App Store)',
          },
          {
            'الخاصية': 'مكان التشغيل',
            Vanta: 'على الجهاز أو خادمك أو واجهة سحابية',
          },
          {
            'الخاصية': 'العمل دون اتصال',
            Vanta: 'نعم، مع نموذج GGUF أو MLX منزَّل',
          },
          {
            'الخاصية': 'أسئلة حول الصور',
            Vanta: 'بعض نماذج MLX ونماذج الرؤية البعيدة؛ لا تشمل GGUF',
          },
          {
            'الخاصية': 'الصوت',
            Vanta: 'إدخال صوتي وقراءة بصوت مسموع',
          },
          {
            'الخاصية': 'استيراد النماذج',
            Vanta: 'نعم، ملفات GGUF',
          },
          {
            'الخاصية': 'لغات التطبيق',
            Vanta: '13 لغة منها الإنجليزية والألمانية واليابانية',
          },
        ],
      },
      whatIs: {
        id: 'what-is-vanta',
        title: 'ما هو Vanta',
        content: [
          '**Vanta عميل دردشة يتيح التنقل في المحادثة نفسها بين خادمك ونموذج سحابي ونموذج على الجهاز.** لخادمك إعداد موجَّه يشمل Ollama وLM Studio وJan وllama.cpp وDocker Model Runner وvLLM: يقول المطور إنه يبحث عن الخادم في شبكة Wi-Fi ويختبر ردًا. وتتصل الخوادم الأخرى بعنوانها. للبدء راجع [الذكاء الاصطناعي المحلي على iPhone](/ar/power-local-llm/local-ai-on-iphone-guide).',
          'على الهاتف تعمل نماذج GGUF عبر llama.cpp وتقتصر في Vanta على النص دون استدعاء الأدوات من النموذج. وتستطيع بعض نماذج MLX قراءة الصور واستدعاء الأدوات. ويشير المطور إلى أن دعم الصيغة لا يضمن تحميل النموذج أو سلاسته، فالذاكرة أهم من مساحة التخزين. لم يُثبَّت التطبيق لهذه المراجعة، لذا لا تقيّم السرعة ولا جودة الإجابات.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'السعر والتكاليف الإضافية',
        content: [
          '**سعر Vanta حسب App Store السعودي 24.99 ريال لمرة واحدة، ويقول المطور إنه لا توجد مشتريات داخل التطبيق.** وعند التحقق ظهر 5.99 دولار في الولايات المتحدة و6.99 يورو في ألمانيا وفرنسا وإسبانيا. ولا توجد فئة مجانية للتجربة.',
          'يشمل الشراء التطبيق فقط. يحاسبك المزودون السحابيون على استخدام واجهاتهم، وقد لا يتضمن اشتراك الدردشة وصولًا إلى API، وقد تكون خدمات البحث أو التفريغ الصوتي مدفوعة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والأسئلة المفتوحة',
        content: [
          '**تقول سياسة الخصوصية إن Vanta بلا حساب ولا تحليلات ولا خادم خاص به، وإن المحادثات تبقى على iPhone أو iPad ومفاتيح API في سلسلة مفاتيح iOS.** هذه أقوال المطور؛ فالشيفرة مغلقة ولم نفحص حركة الشبكة. ينبغي مراعاة ما يلي:',
        ],
        items: [
          'مع نموذج خادم أو سحابي يذهب الطلب إلى تلك الوجهة وقد يتضمن السجل والذكريات ومقاطع المستندات.',
          'اتصال HTTP العادي في الشبكة المنزلية غير مشفّر؛ استخدم خارج المنزل VPN مثل Tailscale أو HTTPS.',
          'بحث الويب وأدوات MCP والتضمينات البعيدة والتفريغ السحابي ترسل بيانات حتى لو كان نموذج الدردشة محليًا.',
          'قالب الطقس الاختياري يرسل موقعك إلى Open-Meteo؛ وحسب السياسة يبقى معطلًا ما لم تفعّله.',
          'أظهر App Store سبعة تقييمات في الولايات المتحدة عند التحقق، فالآراء الخارجية قليلة.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: "من المطوّر",
        content: [
          "أرسل Ezel Bayraktar، مطوّر Vanta، هذه الرسالة إلى PromptQuorum. وهي رواية المطوّر نفسه وليست تقييمًا مستقلًا من PromptQuorum، ولم يشغّل PromptQuorum التطبيق.",
          "«بنيت Vanta لأنني أردت تطبيقًا واحدًا على iPhone لكل نموذج أستخدمه: خادم Ollama أو LM Studio على حاسوبي الخاص، ونماذج صغيرة على الهاتف عندما لا يتوفر اتصال، ونماذج سحابية عبر مفاتيح API الخاصة بي. معظم التطبيقات تقدّم واحدًا من هذه. أما Vanta فيقدّم الثلاثة، ويمكنك التبديل بينها في المحادثة نفسها. إنه تطبيق مدفوع تشتريه مرة واحدة، بلا حساب ولا خادم لي في الوسط. أعمل عليه بمفردي، وطلبات من يستخدمونه هي التي تحدد ما أبنيه بعد ذلك.»",
        ],
        note: "— Ezel Bayraktar، مطوّر Vanta",
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Vanta مقارنة بالبدائل',
        content: [
          'أربعة تطبيقات دردشة للهاتف من الدليل هي المقارنة الطبيعية.',
        ],
        columns: [
          'التطبيق',
          'المنصات',
          'نموذج السعر والترخيص',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '**Vanta**',
            'المنصات': 'iPhone, iPad',
            'نموذج السعر والترخيص': 'دفعة واحدة، مغلق المصدر',
            'الفرق الأساسي': 'خادم ونماذج GGUF وMLX على الجهاز ومفاتيح API خاصة',
          },
          {
            'التطبيق': '[Reins](/ar/power-local-llm/reins-review)',
            'المنصات': 'iPhone, iPad, Mac',
            'نموذج السعر والترخيص': 'مجاني مع مزايا مدفوعة، مغلق (الإصدارات القديمة GPL-3.0)',
            'الفرق الأساسي': 'تنزيل مجاني؛ عميل خادم مع MLX على الجهاز',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iOS, Android',
            'نموذج السعر والترخيص': 'مجاني، MIT',
            'الفرق الأساسي': 'مفتوح المصدر؛ متاح أيضًا على Android',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iOS, macOS',
            'نموذج السعر والترخيص': 'مدفوع، مغلق المصدر',
            'الفرق الأساسي': 'يركّز على النماذج على الجهاز؛ متاح على Mac أيضًا',
          },
          {
            'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
            'المنصات': 'iOS, macOS',
            'نموذج السعر والترخيص': 'مجاني مع مزايا مدفوعة، مغلق',
            'الفرق الأساسي': 'اشتراك Pro؛ نماذج سحابية اختيارية',
          },
        ],
        note: 'تتغير مزايا وأسعار الأطراف الأخرى؛ تحقق من كل مشروع قبل القرار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يدير Vanta النماذج على خادم Ollama لدي؟',
            a: 'حسب المطور نعم منذ 3.1.3: التحميل والإخراج من الذاكرة وإبقاء نموذج محمّلًا وسحب نماذج جديدة. لا يتغير شيء على الخادم دون لمسة منك.',
          },
          {
            q: 'لماذا لا يعمل localhost؟',
            a: 'على iPhone يعني localhost الهاتف نفسه. استخدم عنوان الحاسوب على الشبكة وتأكد من أن الخادم يستمع عليها.',
          },
          {
            q: 'هل هو مفتوح المصدر؟',
            a: 'لا. مستودع GitHub يحتوي الأدلة وبلاغات الأخطاء فقط.',
          },
          {
            q: 'ما لغات التطبيق؟',
            a: 'الإنجليزية والألمانية والفرنسية والإسبانية والإيطالية والبولندية والروسية والبرتغالية البرازيلية واليابانية والكورية والصينية المبسطة والتقليدية والأفريكانية، ولا توجد العربية ضمنها.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يبدو Vanta خيارًا معقولًا إن أردت خادمك المنزلي ونماذج دون اتصال ومفاتيح API في تطبيق iPhone واحد بدفعة واحدة.',
          'التحفظات: شيفرة مغلقة، وأقوال خصوصية لم تُفحص باستقلال، ولا تجربة مجانية، وتقييمات قليلة. إن أردت تطبيقًا مجانيًا أو مفتوح المصدر فقارن البدائل أعلاه.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Vanta](https://vantaclient.app/) — المزايا والخوادم المدعومة.',
          '[صفحة Vanta في App Store](https://apps.apple.com/sa/app/id6758898098) — الإصدار والمتطلبات والسعر وملاحظات الإصدار.',
          '[سياسة خصوصية Vanta](https://vantaclient.app/privacy/) — ما يغادر الجهاز.',
          '[صفحة توافق Vanta](https://vantaclient.app/compatibility/) — القدرات حسب المحرك.',
          '[تحديثات Vanta](https://vantaclient.app/changelog/) — سجل الإصدارات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Reins](/ar/power-local-llm/reins-review) — عميل آخر على iPhone لخادمك.',
          '[الذكاء الاصطناعي المحلي على iPhone](/ar/power-local-llm/local-ai-on-iphone-guide) — ما يعمل على الهاتف وما لا يعمل.',
          '[أفضل تطبيقات الذكاء الاصطناعي المحلي لـ iPhone](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — استعراض أوسع.',
          '[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-12',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/vanta-client-review-hero-zh.webp',
    title: 'Vanta评测：iPhone和iPad上的本地AI与自建服务器聊天',
    seoTitle: 'Vanta评测：iPhone本地AI聊天应用，支持自建服务器',
    intro: 'Vanta是一款一次买断的iPhone和iPad聊天应用，可连接你自己的Ollama或LM Studio服务器，在设备上运行GGUF和MLX模型，也可使用你自己的云端API密钥。本评测整理开发者和App Store的公开说明、哪些数据会离开设备，以及可对比的手机应用。',
    metaDescription: 'Vanta把iPhone或iPad连接到你的Ollama或LM Studio服务器，离线运行GGUF和MLX模型，并支持自有API密钥。一次买断，本文评测功能与隐私。',
    twitterDescription: 'Vanta评测：支持自建服务器、离线GGUF和MLX模型及自有API密钥的iPhone和iPad应用。已核对公开资料，未做实机测试。',
    audience: '在家用服务器上运行模型，或希望在一个无订阅应用中使用离线模型和自有API密钥的iPhone和iPad用户。',
    readTime: '约5分钟阅读',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vanta app review',
    targetKeywords: [
      'vanta 应用评测',
      'vanta ai 聊天应用',
      'iphone ollama 客户端',
      'lm studio iphone 应用',
      'gguf mlx ios 应用',
      'iphone 本地ai 自建服务器',
    ],
    current_models_mentioned: [
      'Apple Intelligence',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Vanta是一款闭源的iPhone和iPad聊天应用，可连接你自己的模型服务器，在设备上运行已下载的GGUF和MLX模型，或用你的密钥向云服务商发送请求。**本评测针对2026年12月8日的3.1.3版本，依据公开页面，未做实机测试。',
    quickAnswerTop: {
      zh: {
        question: '想在iPhone上使用本地AI，Vanta值得买吗？',
        answer: '如果你已经在用Ollama或LM Studio，又想在同一应用里使用小型离线模型，它比较合适。需要先付费，请先确认你的服务器在支持列表中。',
        bullets: [
          '需要iOS或iPadOS 18；Apple Intelligence聊天需要iOS 26和受支持的设备。',
          '在家中可使用引导设置；外出时请用VPN或HTTPS。',
          '离线使用时，先从小模型和较短上下文开始。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '获取Vanta',
        anchor: 'get-it',
      },
      {
        label: '概览',
        anchor: 'at-a-glance',
      },
      {
        label: 'Vanta是什么',
        anchor: 'what-is-vanta',
      },
      {
        label: '价格与额外费用',
        anchor: 'pricing',
      },
      {
        label: '隐私与待确认问题',
        anchor: 'privacy',
      },
      {
        label: "开发者寄语",
        anchor: 'from-the-maker',
      },
      {
        label: 'Vanta与同类应用对比',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        label: '延伸阅读',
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
            text: 'Vanta是一款iPhone和iPad应用，整合三类模型：自建服务器、下载到设备的模型，以及用自有密钥调用的云端API。',
          },
          {
            type: 'plain-terms',
            text: '购买一次，然后连接运行模型的电脑，或者把小模型下载到手机上。',
          },
        ],
        items: [
          '价格（App Store）：中国区一次性¥38.00，无订阅、无需账号，支持家人共享。',
          '服务器：开发者列出Ollama、LM Studio、llama.cpp、vLLM及其他兼容聊天API的服务。',
          '3.1.3新增：查看服务器已加载的模型；在Ollama和LM Studio 0.4及以上版本中可从手机加载、卸载和下载模型。',
          '设备端：支持从Hugging Face或ModelScope下载GGUF和MLX，也可导入GGUF文件。',
          '开发者称还支持PDF提问、视觉模型识图、MCP工具、用你的Tavily密钥联网搜索、记忆和群聊。',
          '开发者：Ezel Bayraktar，来信告知PromptQuorum这是本人的应用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取Vanta',
        content: [
          '**这是App Store上的付费应用，适用于iPhone和iPad；开发者页面未提及Android、Windows或Linux版本。**',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': '官网',
            '链接': '[vantaclient.app](https://vantaclient.app/)',
          },
          {
            '项目': 'App Store',
            '链接': '[Vanta: Local AI & Self-Hosted](https://apps.apple.com/cn/app/id6758898098)',
          },
          {
            '项目': '隐私政策',
            '链接': '[Vanta隐私政策](https://vantaclient.app/privacy/)',
          },
          {
            '项目': '支持',
            '链接': '[Vanta支持页面](https://vantaclient.app/support/)',
          },
          {
            '项目': 'GitHub',
            '链接': '[EzeLLM/vanta](https://github.com/EzeLLM/vanta) — 使用指南与问题反馈，并非源代码',
          },
        ],
        note: '需要iOS或iPadOS 18.0及以上；App Store显示约66 MB，不含模型。本应用与同名的安全合规公司无关。中国区App Store名称为“Vanta：本地大模型与离线AI客户端”。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '概览',
        columns: [
          '属性',
          'Vanta',
        ],
        rows: [
          {
            '属性': '版本',
            Vanta: '3.1.3',
          },
          {
            '属性': '最近更新',
            Vanta: '2026年12月8日（App Store）',
          },
          {
            '属性': '运行位置',
            Vanta: '设备端、你的服务器或云端API',
          },
          {
            '属性': '可否离线',
            Vanta: '可以，需先下载GGUF或MLX模型',
          },
          {
            '属性': '照片提问',
            Vanta: '部分MLX模型和远程视觉模型；GGUF不支持',
          },
          {
            '属性': '语音',
            Vanta: '语音输入与朗读',
          },
          {
            '属性': '导入自有模型',
            Vanta: '支持GGUF文件',
          },
          {
            '属性': '应用语言',
            Vanta: '13种，含简体中文、英语和日语',
          },
        ],
      },
      whatIs: {
        id: 'what-is-vanta',
        title: 'Vanta是什么',
        content: [
          '**Vanta是一款聊天客户端，可在同一对话中在你的服务器、云端模型和设备端模型之间切换。** 针对自建服务器，它为Ollama、LM Studio、Jan、llama.cpp、Docker Model Runner和vLLM提供引导设置：开发者称应用会在Wi-Fi中查找服务器并测试回复。其他服务器通过地址连接。入门可参阅[iPhone上的本地AI](/zh/power-local-llm/local-ai-on-iphone-guide)。',
          '手机上的GGUF模型通过llama.cpp运行，在Vanta中仅处理文本，模型不能调用工具。部分MLX模型还能识图和调用工具。开发者指出，格式受支持并不保证模型能加载或流畅运行，内存比存储空间更关键。本评测未安装该应用，因此不评价速度和回答质量。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格与额外费用',
        content: [
          '**据App Store，Vanta在中国区一次性售价¥38.00；开发者称没有应用内购买。** 核查时美国区为5.99美元，德国、法国和西班牙区为6.99欧元。没有可先试用的免费版本。',
          '购买只包含应用本身。云服务商按各自API用量收费，聊天订阅未必包含API访问权限，搜索或转写服务也可能另外收费。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与待确认问题',
        content: [
          '**隐私政策称Vanta没有账号、没有分析统计、也没有自有服务器，对话保存在iPhone或iPad上，API密钥存于iOS钥匙串。** 这些是开发者的说法；代码闭源，本评测未检查网络流量。需要权衡：',
        ],
        items: [
          '使用服务器或云端模型时，请求会发往该地址，可能包含聊天记录、记忆和文档片段。',
          '家庭网络中的普通HTTP未加密；外出时请使用Tailscale等VPN或HTTPS。',
          '即使聊天模型在本地，联网搜索、MCP工具、远程嵌入和云端转写仍会向外发送数据。',
          '可选的天气模板会把位置发送给Open-Meteo；政策称默认关闭。',
          '核查时美国区App Store只有7个评分，外部反馈较少。',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: "开发者寄语",
        content: [
          "Vanta 的开发者 Ezel Bayraktar 向 PromptQuorum 发来了这段话。以下是开发者本人的说法，并非 PromptQuorum 的独立评估；PromptQuorum 没有运行过该应用。",
          "“我开发 Vanta，是因为我想在 iPhone 上用一个应用使用我用到的所有模型：我自己电脑上的 Ollama 或 LM Studio 服务器、没有网络时在手机上运行的小模型，以及用我自己的 API 密钥调用的云端模型。大多数应用只做其中一样。Vanta 三样都做，而且可以在同一段对话里切换。它是一款一次买断的付费应用，不需要账号，中间也没有我的服务器。我一个人开发，下一步做什么由使用者的需求决定。”",
        ],
        note: "— Ezel Bayraktar，Vanta 开发者",
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Vanta与同类应用对比',
        content: [
          '目录中的另外四款手机聊天应用是自然的对比对象。',
        ],
        columns: [
          '应用',
          '平台',
          '价格模式与许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '**Vanta**',
            '平台': 'iPhone, iPad',
            '价格模式与许可': '买断，闭源',
            '主要区别': '服务器、设备端GGUF与MLX、自有API密钥',
          },
          {
            '应用': '[Reins](/zh/power-local-llm/reins-review)',
            '平台': 'iPhone, iPad, Mac',
            '价格模式与许可': '免费增值，闭源（旧版本GPL-3.0）',
            '主要区别': '免费下载；服务器客户端，支持设备端MLX',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iOS, Android',
            '价格模式与许可': '免费，MIT',
            '主要区别': '开源；也支持Android',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iOS, macOS',
            '价格模式与许可': '付费，闭源',
            '主要区别': '以设备端模型为主；也支持Mac',
          },
          {
            '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
            '平台': 'iOS, macOS',
            '价格模式与许可': '免费增值，闭源',
            '主要区别': 'Pro为订阅制；云端模型可选',
          },
        ],
        note: '第三方的功能和价格会变化，决定前请逐一核实。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Vanta能管理我Ollama服务器上的模型吗？',
            a: '开发者称自3.1.3起可以：加载、卸载、保持常驻和拉取新模型。不点按就不会改动服务器。',
          },
          {
            q: '为什么localhost无法连接？',
            a: '在iPhone上，localhost指手机自身。请使用电脑的局域网地址，并确认服务器在网络上监听。',
          },
          {
            q: '它开源吗？',
            a: '不开源。GitHub仓库只有指南和问题反馈。',
          },
          {
            q: '应用支持哪些语言？',
            a: '简体和繁体中文、英语、德语、法语、西班牙语、意大利语、波兰语、俄语、巴西葡萄牙语、日语、韩语和南非荷兰语。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果你想把家用服务器、离线模型和自有API密钥放进一个iPhone应用，并且更愿意一次付清，Vanta看起来是合理的选择。',
          '保留意见：代码闭源、隐私说法未经独立核实、没有免费试用、评分很少。若需要免费或开源应用，请对比上面的同类产品。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Vanta官网](https://vantaclient.app/) — 功能与支持的服务器。',
          '[Vanta的App Store页面](https://apps.apple.com/cn/app/id6758898098) — 版本、要求、价格、更新说明。',
          '[Vanta隐私政策](https://vantaclient.app/privacy/) — 哪些数据离开设备。',
          '[Vanta兼容性页面](https://vantaclient.app/compatibility/) — 各运行方式的能力。',
          '[Vanta更新记录](https://vantaclient.app/changelog/) — 版本历史。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Reins评测](/zh/power-local-llm/reins-review) — 另一款连接自建服务器的iPhone客户端。',
          '[iPhone上的本地AI](/zh/power-local-llm/local-ai-on-iphone-guide) — 手机能做什么、不能做什么。',
          '[iPhone本地AI应用推荐](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 更全面的盘点。',
          '[本地LLM软件完整目录](/zh/directory) — 更多本地AI工具。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-12',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/vanta-client-review-hero-ko.webp',
    title: 'Vanta 리뷰: iPhone·iPad의 로컬 AI와 자체 서버 채팅',
    seoTitle: 'Vanta 리뷰: iPhone 로컬 AI 채팅 앱, 자체 서버 연결',
    intro: 'Vanta는 한 번만 구매하는 iPhone·iPad 채팅 앱으로, 직접 운영하는 Ollama나 LM Studio 서버에 연결하고, 기기에서 GGUF·MLX 모델을 실행하며, 본인의 클라우드 API 키도 사용합니다. 이 리뷰는 개발자와 App Store의 설명, 기기 밖으로 나가는 데이터, 비교할 앱을 정리합니다.',
    metaDescription: 'Vanta는 iPhone·iPad를 직접 운영하는 Ollama·LM Studio 서버에 연결하고 GGUF·MLX 모델을 오프라인으로 실행하며 API 키도 지원합니다.',
    twitterDescription: 'Vanta 리뷰: 자체 서버, 오프라인 GGUF·MLX 모델, API 키를 지원하는 iPhone·iPad 앱. 공개 자료를 확인했으며 실사용 테스트는 하지 않았습니다.',
    audience: '홈 서버에서 모델을 실행하거나, 구독 없이 오프라인 모델과 API 키를 한 앱에서 쓰려는 iPhone·iPad 사용자.',
    readTime: '5분 분량',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Vanta app review',
    targetKeywords: [
      'vanta 앱 리뷰',
      'vanta ai 채팅 앱',
      'iphone ollama 클라이언트',
      'lm studio iphone 앱',
      'gguf mlx ios 앱',
      'iphone 로컬 ai 자체 서버',
    ],
    current_models_mentioned: [
      'Apple Intelligence',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Vanta는 비공개 소스 iPhone·iPad 채팅 앱으로, 직접 운영하는 모델 서버에 연결하거나, 내려받은 GGUF·MLX 모델을 기기에서 실행하거나, 본인 키로 클라우드 업체에 요청을 보냅니다.** 이 리뷰는 2026년 12월 8일 버전 3.1.3을 대상으로 하며, 직접 사용해 보지 않고 공개 페이지를 바탕으로 합니다.',
    quickAnswerTop: {
      ko: {
        question: 'iPhone에서 로컬 AI를 쓰기에 Vanta는 괜찮을까요?',
        answer: '이미 Ollama나 LM Studio를 쓰면서 작은 오프라인 모델도 같은 앱에서 쓰고 싶다면 잘 맞습니다. 선결제이므로 사용하는 서버가 지원 목록에 있는지 먼저 확인하세요.',
        bullets: [
          'iOS 또는 iPadOS 18 이상 필요. Apple Intelligence 채팅은 iOS 26과 지원 기기가 필요합니다.',
          '집에서는 안내형 설정을, 밖에서는 VPN이나 HTTPS를 사용하세요.',
          '오프라인에서는 작은 모델과 짧은 컨텍스트로 시작하세요.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Vanta 받기',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: 'Vanta란',
        anchor: 'what-is-vanta',
      },
      {
        label: '가격과 추가 비용',
        anchor: 'pricing',
      },
      {
        label: '개인정보와 남은 질문',
        anchor: 'privacy',
      },
      {
        label: "개발자의 말",
        anchor: 'from-the-maker',
      },
      {
        label: 'Vanta와 대안 비교',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Vanta는 자체 서버, 기기에 내려받은 모델, 본인 키를 쓰는 클라우드 API를 하나로 묶은 iPhone·iPad 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '한 번 구매한 뒤 모델이 돌아가는 컴퓨터에 연결하거나 작은 모델을 휴대폰에 내려받아 씁니다.',
          },
        ],
        items: [
          'App Store 가격: 한국에서 한 번 ₩9,900. 구독과 계정이 없고 가족 공유를 지원합니다.',
          '서버: 개발자는 Ollama, LM Studio, llama.cpp, vLLM 등 호환 채팅 API 서버를 제시합니다.',
          '3.1.3의 새 기능: 서버에 로드된 모델 확인, Ollama와 LM Studio 0.4 이상에서는 휴대폰에서 로드·언로드·다운로드 가능.',
          '기기 내: Hugging Face나 ModelScope의 GGUF·MLX, 직접 가져온 GGUF 파일.',
          '개발자에 따르면 PDF 질문, 비전 모델로 사진 분석, MCP 도구, 본인 Tavily 키 웹 검색, 메모리, 그룹 채팅도 지원합니다.',
          '개발자: Ezel Bayraktar. 본인의 앱임을 밝히며 PromptQuorum에 이메일을 보냈습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Vanta 받기',
        content: [
          '**iPhone·iPad용 유료 App Store 앱입니다. 개발자 페이지에는 Android, Windows, Linux 버전이 언급되지 않습니다.**',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '링크': '[vantaclient.app](https://vantaclient.app/)',
          },
          {
            '항목': 'App Store',
            '링크': '[Vanta: Local AI & Self-Hosted](https://apps.apple.com/kr/app/id6758898098)',
          },
          {
            '항목': '개인정보 처리방침',
            '링크': '[Vanta 개인정보 처리방침](https://vantaclient.app/privacy/)',
          },
          {
            '항목': '지원',
            '링크': '[Vanta 지원](https://vantaclient.app/support/)',
          },
          {
            '항목': 'GitHub',
            '링크': '[EzeLLM/vanta](https://github.com/EzeLLM/vanta) — 가이드와 이슈 접수용이며 소스 코드가 아님',
          },
        ],
        note: 'iOS 또는 iPadOS 18.0 이상이 필요하며, App Store 표기 용량은 모델 제외 약 66 MB입니다. 같은 이름의 보안 컴플라이언스 회사와는 관계가 없습니다. 한국 App Store에서의 이름은 ‘Vanta: 로컬 AI와 내 서버’입니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '속성',
          'Vanta',
        ],
        rows: [
          {
            '속성': '버전',
            Vanta: '3.1.3',
          },
          {
            '속성': '마지막 업데이트',
            Vanta: '2026년 12월 8일(App Store)',
          },
          {
            '속성': '실행 위치',
            Vanta: '기기, 자체 서버 또는 클라우드 API',
          },
          {
            '속성': '오프라인 사용',
            Vanta: '가능(GGUF 또는 MLX 모델을 내려받은 경우)',
          },
          {
            '속성': '사진 질문',
            Vanta: '일부 MLX 모델과 원격 비전 모델, GGUF는 미지원',
          },
          {
            '속성': '음성',
            Vanta: '음성 입력과 읽어 주기',
          },
          {
            '속성': '모델 가져오기',
            Vanta: '가능(GGUF 파일)',
          },
          {
            '속성': '앱 언어',
            Vanta: '한국어, 영어, 일본어 등 13개',
          },
        ],
      },
      whatIs: {
        id: 'what-is-vanta',
        title: 'Vanta란',
        content: [
          '**Vanta는 한 대화 안에서 자체 서버, 클라우드 모델, 기기 내 모델을 오갈 수 있는 채팅 클라이언트입니다.** 자체 서버용으로 Ollama, LM Studio, Jan, llama.cpp, Docker Model Runner, vLLM 안내형 설정을 제공합니다. 개발자에 따르면 Wi-Fi에서 서버를 찾아 응답을 시험합니다. 다른 서버는 주소로 연결합니다. 처음이라면 [iPhone의 로컬 AI](/ko/power-local-llm/local-ai-on-iphone-guide)를 참고하세요.',
          '휴대폰에서 GGUF 모델은 llama.cpp로 실행되며 Vanta에서는 텍스트만 처리하고 모델의 도구 호출은 지원하지 않습니다. 일부 MLX 모델은 이미지를 읽고 도구를 호출합니다. 개발자는 지원 형식이라고 해서 모델이 반드시 로드되거나 쾌적하게 돌아가는 것은 아니며 저장 공간보다 메모리가 중요하다고 설명합니다. 이 리뷰에서는 앱을 설치하지 않았으므로 속도와 답변 품질은 평가하지 않습니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격과 추가 비용',
        content: [
          '**App Store 기준 Vanta는 한국에서 한 번 ₩9,900입니다. 개발자에 따르면 앱 내 구입은 없습니다.** 확인 당시 미국은 5.99달러, 독일·프랑스·스페인은 6.99유로였습니다. 먼저 써 볼 수 있는 무료 등급은 없습니다.',
          '구매는 앱만 포함합니다. 클라우드 업체는 API 사용료를 따로 청구하고, 채팅 구독에 API 접근이 포함되지 않을 수 있으며, 검색·전사 서비스도 별도 요금일 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 남은 질문',
        content: [
          '**개인정보 처리방침에 따르면 Vanta에는 계정, 분석 도구, 자체 서버가 없고, 대화는 iPhone·iPad에 남으며 API 키는 iOS 키체인에 저장됩니다.** 이는 개발자의 설명입니다. 코드는 비공개이며 네트워크 통신은 점검하지 않았습니다. 고려할 점:',
        ],
        items: [
          '서버나 클라우드 모델을 쓰면 요청이 해당 주소로 전송되며 대화 기록, 메모리, 문서 일부가 포함될 수 있습니다.',
          '가정 네트워크의 일반 HTTP는 암호화되지 않습니다. 밖에서는 Tailscale 같은 VPN이나 HTTPS를 사용하세요.',
          '채팅 모델이 로컬이어도 웹 검색, MCP 도구, 원격 임베딩, 클라우드 전사는 데이터를 외부로 보냅니다.',
          '선택형 날씨 템플릿은 위치를 Open-Meteo로 보냅니다. 방침에 따르면 켜기 전에는 꺼져 있습니다.',
          '확인 당시 미국 App Store 평점은 7개여서 외부 평가는 많지 않습니다.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: "개발자의 말",
        content: [
          "Vanta의 개발자 Ezel Bayraktar가 PromptQuorum에 보내온 글입니다. 이는 개발자 본인의 설명이며 PromptQuorum의 독립적인 평가가 아닙니다. PromptQuorum은 이 앱을 실행해 보지 않았습니다.",
          "“제가 Vanta를 만든 이유는 제가 쓰는 모든 모델을 위한 앱 하나를 iPhone에 두고 싶었기 때문입니다. 제 컴퓨터의 Ollama 또는 LM Studio 서버, 연결이 없을 때 쓰는 휴대전화의 소형 모델, 그리고 제 API 키로 사용하는 클라우드 모델입니다. 대부분의 앱은 이 중 하나를 지원합니다. Vanta는 세 가지를 모두 지원하며, 같은 대화 안에서 서로 전환할 수 있습니다. 한 번 구매하는 유료 앱이며, 계정이 필요 없고 중간에 제 서버도 없습니다. 저는 혼자 개발하고 있으며, 다음에 무엇을 만들지는 사용자들의 요청이 결정합니다.”",
        ],
        note: "— Ezel Bayraktar, Vanta 개발자",
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Vanta와 대안 비교',
        content: [
          '디렉터리의 다른 휴대폰 채팅 앱 네 가지가 비교 대상입니다.',
        ],
        columns: [
          '앱',
          '플랫폼',
          '가격 방식과 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '**Vanta**',
            '플랫폼': 'iPhone, iPad',
            '가격 방식과 라이선스': '일회성 구매, 비공개 소스',
            '주요 차이': '서버, 기기 내 GGUF·MLX, 본인 API 키',
          },
          {
            '앱': '[Reins](/ko/power-local-llm/reins-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 방식과 라이선스': '부분 유료, 비공개(구버전 GPL-3.0)',
            '주요 차이': '무료 다운로드, 서버 클라이언트와 기기 내 MLX',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iOS, Android',
            '가격 방식과 라이선스': '무료, MIT',
            '주요 차이': '오픈 소스, Android도 지원',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iOS, macOS',
            '가격 방식과 라이선스': '유료, 비공개',
            '주요 차이': '기기 내 모델 중심, Mac도 지원',
          },
          {
            '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
            '플랫폼': 'iOS, macOS',
            '가격 방식과 라이선스': '부분 유료, 비공개',
            '주요 차이': 'Pro는 구독, 클라우드 모델 선택 가능',
          },
        ],
        note: '타사 기능과 가격은 바뀝니다. 결정 전에 각 프로젝트를 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Vanta로 Ollama 서버의 모델을 관리할 수 있나요?',
            a: '개발자에 따르면 3.1.3부터 가능합니다. 로드, 언로드, 상주, 새 모델 받기를 할 수 있고, 누르지 않으면 서버는 바뀌지 않습니다.',
          },
          {
            q: 'localhost는 왜 안 되나요?',
            a: 'iPhone에서 localhost는 휴대폰 자체입니다. 컴퓨터의 네트워크 주소를 쓰고 서버가 네트워크에서 수신 중인지 확인하세요.',
          },
          {
            q: '오픈 소스인가요?',
            a: '아닙니다. GitHub 저장소에는 가이드와 오류 신고만 있습니다.',
          },
          {
            q: '앱은 어떤 언어를 지원하나요?',
            a: '한국어, 영어, 독일어, 프랑스어, 스페인어, 이탈리아어, 폴란드어, 러시아어, 브라질 포르투갈어, 일본어, 중국어 간체·번체, 아프리칸스어입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '홈 서버, 오프라인 모델, API 키를 iPhone 앱 하나에 담고 한 번만 결제하고 싶다면 합리적인 선택으로 보입니다.',
          '유의할 점은 비공개 코드, 독립적으로 검증되지 않은 개인정보 설명, 무료 체험 부재, 적은 평점입니다. 무료나 오픈 소스 앱을 원하면 위의 대안을 비교하세요.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Vanta 웹사이트](https://vantaclient.app/) — 기능과 지원 서버.',
          '[Vanta App Store 페이지](https://apps.apple.com/kr/app/id6758898098) — 버전, 요구 사항, 가격, 업데이트 내용.',
          '[Vanta 개인정보 처리방침](https://vantaclient.app/privacy/) — 기기 밖으로 나가는 정보.',
          '[Vanta 호환성 페이지](https://vantaclient.app/compatibility/) — 실행 방식별 기능.',
          '[Vanta 업데이트 기록](https://vantaclient.app/changelog/) — 버전 이력.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Reins 리뷰](/ko/power-local-llm/reins-review) — 자체 서버용 또 다른 iPhone 클라이언트.',
          '[iPhone의 로컬 AI](/ko/power-local-llm/local-ai-on-iphone-guide) — 휴대폰에서 되는 것과 안 되는 것.',
          '[iPhone 로컬 AI 앱 추천](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — 더 넓은 비교.',
          '[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
