// HiWaifu Review: Cloud AI Character Chat (Android; iPhone listing gone)
// Slug: hiwaifu-review
// Companion to: tokforge-review, risuai-review, agnai-review, sillytavern-vs-agnai-vs-risuai-roleplay

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-17',
    theme: 'Creative & Roleplay',
    heroImage: '/images/hiwaifu-review-hero-en.webp',
    title: 'HiWaifu Review: Cloud AI Character Chat for Android, iPhone Status',
    seoTitle: 'HiWaifu App Review 2026: Android, iPhone Status, Safety',
    intro:
      'HiWaifu is an AI roleplay and chat app with a community library of characters, available for Android on Google Play; its iPhone and iPad listing is no longer on the App Store. This review covers what the store listings and privacy notice document, what stays unclear, and how it compares with local and self-hosted roleplay tools.',
    metaDescription:
      'HiWaifu (hi waifu) is a freemium AI character chat app on Google Play; the iPhone listing is gone. Login, price, safety, privacy and local alternatives.',
    twitterDescription:
      'HiWaifu review: a freemium AI character chat app for Android. iPhone listing status, features, pricing, age rating, privacy, open points and local roleplay alternatives.',
    audience:
      'People who compare AI character chat apps and want to know where HiWaifu can be installed, whether it is cloud or local, what it costs and what its privacy notice does and does not say.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HiWaifu review',
    targetKeywords: [
      'hiwaifu review',
      'hiwaifu app',
      'hi waifu',
      'hiwaifu login',
      'hiwaifu website',
      'hiwaifu ai character chat',
      'hiwaifu ios',
      'ai character chat iphone',
      'ai roleplay app iphone',
      'hiwaifu privacy',
      'hiwaifu alternatives',
      'is hiwaifu safe',
      'is hiwaifu free',
      'hiwaifu android',
    ],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad', 'Apple silicon', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**HiWaifu is a freemium, closed-source AI character chat app that is available for Android on Google Play, while its iPhone and iPad listing is no longer on the App Store.** It appears to be a cloud service, not a local one: neither the store listing nor the privacy notice says where the model runs.',
    quickAnswerTop: {
      en: {
        question: 'Is HiWaifu a local AI app, and is it worth trying for character roleplay?',
        answer:
          'It is worth trying if you want a large ready-made character library on an Android phone and accept a cloud app with ads and optional purchases. It is not a fit if you need offline use, on-device privacy or an iPhone app.',
        bullets: [
          'Thousands of community-made characters across anime, fantasy, romance, horror and everyday genres.',
          'Long-term memory, lorebooks, scene images and group chats of up to 10 characters.',
          'Tools to create your own characters and keep them private or share them.',
          'Fifteen interface languages, with automatic translation of chats.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'Get HiWaifu', anchor: 'get-it' },
      { label: 'What HiWaifu Is', anchor: 'what-is-hiwaifu' },
      { label: 'Features', anchor: 'features' },
      { label: 'Pricing, Age Rating and Privacy', anchor: 'privacy' },
      { label: 'What We Could Not Verify', anchor: 'not-verified' },
      { label: 'HiWaifu vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use HiWaifu', anchor: 'who-should-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'HiWaifu is a freemium app for chatting and roleplaying with AI characters; Google Play lists it under the publisher name TOKENIX, and its privacy notice names the Hong Kong company Language Power Media Limited.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a social app for AI characters: you pick or create a character, and the app keeps a memory of your story, with the heavy lifting apparently done on its servers.',
          },
        ],
        items: [
          'Current Android version: 3.11.0, released 16 November 2026 per the [Google Play listing](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=en).',
          'Price: free to download, with ads and in-app purchases of $1.99 to $129.99 per item on Google Play (US store, 12 December 2026).',
          'Platform: Android 7.0 or later. The iPhone and iPad app is no longer listed on the App Store.',
          'Openness: closed source; no public repository was found.',
          'Age rating: Mature 17+ on Google Play in the US; the former App Store rating was 18+.',
        ],
        callouts: [
          { type: 'warning', text: 'The iPhone and iPad version is not available on the App Store: the listing has returned no result since at least 3 November 2026, and on 12 December 2026 it was missing in 11 country stores. We found no official explanation. The Android app is listed on Google Play.' },
        ],
      },
      getItHiwaifu: {
        id: 'get-it',
        title: 'Get HiWaifu',
        content: [
          '**HiWaifu is currently distributed for Android through Google Play.** The download is free, with ads and in-app purchases.',
        ],
        columns: ['Channel', 'Get It'],
        rows: [
          {
            'Channel': 'Google Play',
            'Get It': '[HiWaifu: AI Roleplay & Chat on Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=en)',
          },
          {
            'Channel': 'Website',
            'Get It': '[hiwaifu.com](https://www.hiwaifu.com)',
          },
          {
            'Channel': 'Privacy policy',
            'Get It': '[HiWaifu privacy notice](https://www.hiwaifu.com/privacy.html)',
          },
        ],
        note: 'The official website answered our request with a bot check, so its content was not read. The former iPhone listing (ID 6447806780) no longer opens, so it is not linked.',
      },
      whatIsHiwaifu: {
        id: 'what-is-hiwaifu',
        title: 'What HiWaifu Is',
        content: [
          '**HiWaifu is a character chat and roleplay app that centers on a shared library of user-made AI characters.** The Google Play listing speaks of thousands of characters and replies laid out like a novel, with narration, quoted dialogue and, for adventure characters, a status panel with location, stamina and quest progress.',
          'Google Play shows TOKENIX as the publisher and links hiwaifu.com and its privacy notice, which names LANGUAGE POWER MEDIA LIMITED of Hong Kong. That company also published the former iPhone app, whose release history started in April 2023.',
          'This review draws on the Google Play listing, the App Store listing as it read on 17 October 2026 and the privacy notice. PromptQuorum has not tested HiWaifu, so reply quality, speed and moderation are not rated here.',
        ],
      },
      features: {
        id: 'features',
        title: 'Features',
        content: [
          '**The listed selling points are memory, world-building tools and a large character catalog.** Everything below comes from the developer\'s store descriptions.',
        ],
        items: [
          '**Long-term memory.** The app remembers details you mention, so a character can ask about them days later.',
          '**Lorebooks and scenarios.** World-building entries and scenario images were added in versions 3.10.0 and 3.10.1.',
          '**Scene images.** Images are tied to the mood of the scene.',
          '**Group chats.** Up to 10 characters can share one conversation.',
          '**Character creation.** You can build characters and publish them or keep them to yourself.',
          '**Discovery.** Featured and ranking lists show what others are chatting with, and a short-video feed opens the chat of a character you like.',
          '**Voices and personas.** You can pick or record a character voice, switch your own persona between stories and set custom chat backgrounds.',
          '**Languages.** The app is available in 15 languages with automatic chat translation.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Pricing, Age Rating and Privacy',
        content: [
          '**HiWaifu is free to download, with ads and in-app purchases.** On 12 December 2026, Google Play (US store) listed items from $1.99 to $129.99. In the former US App Store listing from 17 October 2026, the monthly plan cost $12.99 and the season pass $29.99, with a Premium+ tier, energy packs (200 for $1.99) and crystal and diamond packs; Premium was described as removing ads and adding unlimited message energy.',
          '**The app is for adults.** Google Play rates it Mature 17+ in the US (18 in Germany and Brazil) and notes that users can interact. The former App Store listing rated it 18+ and flagged sexual content or nudity.',
          '**The privacy notice is a general app notice.** It lists account data, social-login data, device and usage data and location data, names Google Cloud Platform and Firebase as providers, and lists advertising and analytics partners including a Pollfish survey SDK.',
          '**The Google Play data safety section is declared by the developer.** It says data such as device IDs, app interactions, installed apps and precise location may be shared, and that name, email, photos and sexual orientation may be collected. Data is encrypted in transit and deletion can be requested. PromptQuorum has not inspected network traffic. Separately, an [Exodus Privacy report](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) on Android version 3.9.2 (22 August 2026) found code signatures of 30 trackers and 56 permissions, including camera and audio recording. That static analysis does not prove any tracker was active.',
        ],
      },
      notVerified: {
        id: 'not-verified',
        title: 'What We Could Not Verify',
        content: ['**Several points that matter for a local-AI reader are not documented in any source we could read.**'],
        items: [
          'Which model it is and where it runs: neither the listing nor the privacy notice says. Server-side features such as synced memory and community characters suggest a cloud service.',
          'Whether chats are used to train models, and where they are stored: the privacy notice does not mention chat content or AI.',
          'Offline use: no offline mode is listed.',
          'What the official website says, and whether a browser version exists: the site blocked our request.',
          'Why the iPhone listing disappeared and whether it will return: we found no official statement.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'HiWaifu vs. Alternatives',
        columns: ['App', 'Platforms', 'Price and license', 'Where the AI runs', 'Key difference'],
        rows: [
          {
            'App': 'HiWaifu',
            'Platforms': 'Android',
            'Price and license': 'Freemium, closed source',
            'Where the AI runs': 'Not stated; server features',
            'Key difference': 'Huge ready-made character library; rated 17+ or 18+, depending on the country',
          },
          {
            'App': '[TokForge](/power-local-llm/tokforge-review)',
            'Platforms': 'Android',
            'Price and license': 'Free, proprietary',
            'Where the AI runs': 'On the device',
            'Key difference': 'Offline roleplay characters, image generation and voice',
          },
          {
            'App': '[RisuAI](/power-local-llm/risuai-review)',
            'Platforms': 'Web, desktop, mobile',
            'Price and license': 'Free, GPL 3.0',
            'Where the AI runs': 'Your chosen backend',
            'Key difference': 'Open-source roleplay frontend with character cards',
          },
          {
            'App': '[Agnai](/power-local-llm/agnai-review)',
            'Platforms': 'Web',
            'Price and license': 'Free, AGPL-3.0',
            'Where the AI runs': 'Your chosen backend',
            'Key difference': 'Open-source web frontend with character cards',
          },
        ],
        note: 'Platform, price and feature details for third-party apps change often. Check each app\'s own page before deciding.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use HiWaifu',
        items: [
          '**Adults who want characters to chat with right away.** Nothing needs setting up.',
          '**Storytellers who value memory and lorebooks.** Both are core features.',
          '**Not for offline or on-device privacy needs.** Try [TokForge](/power-local-llm/tokforge-review) on Android, or [RisuAI](/power-local-llm/risuai-review) with a local backend.',
          '**Not for iPhone or iPad users right now.** The App Store listing is gone.',
          '**Not for anyone under 18.** Google Play rates it Mature 17+ (18 in some countries).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is there a HiWaifu login, website or web version?',
            a: 'The app works with an account: the privacy notice mentions account data and Google Sign-In. Google Play links [hiwaifu.com](https://www.hiwaifu.com) as the website. Our request to that site hit a bot check, so we could not confirm a browser version or a web login page.',
          },
          {
            q: 'Is "Hi Waifu" the same app as HiWaifu?',
            a: 'Yes, searches for "Hi Waifu" refer to HiWaifu. On Google Play the app is called "HiWaifu: AI Roleplay & Chat", with the package name com.hiwaifu.app. Check that name before installing look-alike apps.',
          },
          {
            q: 'Does HiWaifu run on Android, iPhone or Mac?',
            a: 'Android 7.0 or later, through Google Play. The iPhone and iPad listing, which also covered Apple-silicon Macs and visionOS, is no longer on the App Store.',
          },
          {
            q: 'Can I run HiWaifu offline or with my own local model?',
            a: 'No offline mode or local-model option is listed. For local roleplay, see the open-source frontends in the comparison above.',
          },
          {
            q: 'Why does the app appear under different publisher names?',
            a: 'Google Play shows TOKENIX, while the privacy notice it links names LANGUAGE POWER MEDIA LIMITED of Hong Kong, the publisher of the former iPhone app. The listings do not explain the relationship.',
          },
          {
            q: 'Why can\'t I download HiWaifu on iPhone?',
            a: 'The App Store listing no longer returns the app, and we found no official explanation. Avoid unofficial IPA files from other sites, because their origin cannot be checked. Android users can get the app on Google Play.',
          },
          {
            q: 'Is HiWaifu down or shut down?',
            a: 'We found no shutdown notice. The Google Play listing is online and shows an update on 16 November 2026; what disappeared is the iPhone and iPad listing. PromptQuorum has not tested whether the servers respond. For current status, the Google Play listing points to the developer\'s [Reddit community](https://www.reddit.com/r/Hi_Waifu_chatbot_app/) and [Discord server](https://discord.gg/QtZfWvSyh4).',
          },
          {
            q: 'Is HiWaifu free, and are messages unlimited?',
            a: 'The download is free, but it shows ads and sells items from $1.99 to $129.99 (Google Play US). Messages use an energy system; the former iPhone listing described unlimited message energy as a Premium feature. Check the in-app terms before paying.',
          },
          {
            q: 'Is HiWaifu safe?',
            a: 'It is an adult-rated cloud app with ads. Its Google Play data safety section says data including precise location and device IDs may be shared. Do not enter private or identifying details in chats, and review the app permissions.',
          },
          {
            q: 'Can others see my HiWaifu chats?',
            a: 'The privacy notice does not say who can read chats, how long chat text is kept or whether it trains models, and it does not describe end-to-end encryption. Treat chats as readable by the operator. It says ending your account leads to deactivation or deletion, though some data may be kept, for example to prevent fraud.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'HiWaifu is a good fit on paper for adults who want a large character catalog with long-term memory, lorebooks and group chats on an Android phone.',
          'It is the wrong tool for offline or on-device privacy. For those needs start with [TokForge](/power-local-llm/tokforge-review) or a self-hosted frontend such as [RisuAI](/power-local-llm/risuai-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[HiWaifu on Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=en) — version, update date, features, price range, age rating and data safety.',
          'Apple App Store listing, ID 6447806780, as it read on 17 October 2026 (no longer online) — former iPhone version, prices and age rating.',
          '[Exodus Privacy report for com.hiwaifu.app](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) — tracker signatures and permissions found in version 3.9.2.',
          '[HiWaifu privacy notice](https://www.hiwaifu.com/privacy.html) — data collected and providers named.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[TokForge Review](/power-local-llm/tokforge-review) — offline Android chat with roleplay characters and image generation.',
          '[RisuAI Review](/power-local-llm/risuai-review) — an open-source roleplay frontend for web, desktop and mobile.',
          '[Agnai Review](/power-local-llm/agnai-review) — an open-source web roleplay frontend with character cards.',
          '[SillyTavern vs. Agnai vs. RisuAI](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — three roleplay frontends compared.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-17',
    theme: 'Creative & Roleplay',
    heroImage: '/images/hiwaifu-review-hero-de.webp',
    title: 'HiWaifu Rezension: KI-Charakter-Chat für Android, iPhone-Status',
    seoTitle: 'HiWaifu App Test 2026: Android, iPhone-Status, Sicherheit',
    intro:
      'HiWaifu ist eine KI-Rollenspiel- und Chat-App mit einer Community-Bibliothek von Charakteren, erhältlich für Android bei Google Play; der Eintrag für iPhone und iPad ist nicht mehr im App Store. Diese Rezension zeigt, was Store-Einträge und Datenschutzerklärung belegen, was offen bleibt und wie die App im Vergleich zu lokalen und selbst gehosteten Rollenspiel-Tools abschneidet.',
    metaDescription:
      'HiWaifu (Hi Waifu) ist eine Freemium-KI-Charakter-Chat-App bei Google Play; der iPhone-Eintrag ist weg. Login, Preise, Sicherheit, lokale Alternativen.',
    twitterDescription:
      'HiWaifu Rezension: eine Freemium-KI-Charakter-Chat-App für Android. Status des iPhone-Eintrags, Funktionen, Preise, Altersfreigabe, Datenschutz und lokale Alternativen.',
    audience:
      'Menschen, die KI-Charakter-Chat-Apps vergleichen und wissen möchten, wo sich HiWaifu installieren lässt, ob es in der Cloud oder lokal läuft, was es kostet und was die Datenschutzerklärung aussagt und was nicht.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HiWaifu Rezension',
    targetKeywords: [
      'hiwaifu test',
      'hiwaifu app',
      'hiwaifu ki-charakter-chat',
      'hiwaifu ios',
      'ki charakter chat iphone',
      'ki rollenspiel app iphone',
      'hiwaifu datenschutz',
      'hiwaifu alternativen',
      'ist hiwaifu sicher',
      'hiwaifu android',
      'hi waifu',
    ],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad', 'Apple silicon', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**HiWaifu ist eine Freemium-App mit geschlossenem Quellcode für Chats mit KI-Charakteren, die für Android bei Google Play erhältlich ist; der Eintrag für iPhone und iPad ist nicht mehr im App Store.** Sie scheint ein Cloud-Dienst zu sein, keine lokale Lösung: Weder Store-Eintrag noch Datenschutzerklärung nennen, wo das Modell läuft.',
    quickAnswerTop: {
      de: {
        question: 'Ist HiWaifu eine lokale KI-App, und lohnt sie sich für Charakter-Rollenspiele?',
        answer:
          'Sie lohnt sich, wenn Sie eine große fertige Charakter-Bibliothek auf einem Android-Smartphone möchten und eine Cloud-App mit Werbung und optionalen Käufen akzeptieren. Nicht geeignet ist sie, wenn Sie Offline-Nutzung, Datenschutz auf dem Gerät oder eine iPhone-App brauchen.',
        bullets: [
          'Tausende Community-Charaktere aus Anime, Fantasy, Romance, Horror und Alltag.',
          'Langzeitgedächtnis, Lorebooks, Szenenbilder und Gruppenchats mit bis zu 10 Charakteren.',
          'Werkzeuge, um eigene Charaktere zu erstellen und privat zu halten oder zu teilen.',
          'Fünfzehn Oberflächensprachen mit automatischer Übersetzung der Chats.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'HiWaifu herunterladen', anchor: 'get-it' },
      { label: 'Was HiWaifu ist', anchor: 'what-is-hiwaifu' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'Preise, Altersfreigabe und Datenschutz', anchor: 'privacy' },
      { label: 'Was wir nicht prüfen konnten', anchor: 'not-verified' },
      { label: 'HiWaifu im Vergleich zu Alternativen', anchor: 'vs-alternatives' },
      { label: 'Für wen HiWaifu geeignet ist', anchor: 'who-should-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'HiWaifu ist eine Freemium-App für Chats und Rollenspiele mit KI-Charakteren; Google Play führt sie unter dem Anbieternamen TOKENIX, und die Datenschutzerklärung nennt die Hongkonger Firma Language Power Media Limited.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie es sich als soziale App für KI-Charaktere vor: Sie wählen oder erstellen einen Charakter, die App merkt sich Ihre Geschichte, und die Rechenarbeit erledigen offenbar die Server.',
          },
        ],
        items: [
          'Aktuelle Android-Version: 3.11.0, zuletzt aktualisiert am 16. November 2026, laut [Google-Play-Eintrag](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=de).',
          'Preis: kostenloser Download mit Werbung und In-App-Käufen von 2,09 € bis 144,99 € pro Artikel bei Google Play (Deutschland, Stand 12. Dezember 2026).',
          'Plattform: Android 7.0 oder neuer. Die App für iPhone und iPad ist nicht mehr im App Store gelistet.',
          'Offenheit: Quellcode geschlossen; ein öffentliches Repository wurde nicht gefunden.',
          'Altersfreigabe: USK ab 18 bei Google Play in Deutschland; im früheren App-Store-Eintrag galt ebenfalls 18.',
        ],
        callouts: [
          { type: 'warning', text: 'Die Version für iPhone und iPad ist nicht im App Store erhältlich: Der Eintrag liefert seit mindestens dem 3. November 2026 kein Ergebnis, am 12. Dezember 2026 fehlte er in 11 Länderstores. Eine offizielle Erklärung haben wir nicht gefunden. Die Android-App ist bei Google Play gelistet.' },
        ],
      },
      getItHiwaifu: {
        id: 'get-it',
        title: 'HiWaifu herunterladen',
        content: [
          '**HiWaifu wird derzeit für Android über Google Play vertrieben.** Der Download ist kostenlos, mit Werbung und In-App-Käufen.',
        ],
        columns: ['Kanal', 'Bezugsquelle'],
        rows: [
          {
            'Kanal': 'Google Play',
            'Bezugsquelle': '[HiWaifu: KI-Chat & Rollenspiel bei Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=de)',
          },
          {
            'Kanal': 'Website',
            'Bezugsquelle': '[hiwaifu.com](https://www.hiwaifu.com)',
          },
          {
            'Kanal': 'Datenschutzerklärung',
            'Bezugsquelle': '[Datenschutzerklärung von HiWaifu](https://www.hiwaifu.com/privacy.html)',
          },
        ],
        note: 'Die offizielle Website beantwortete unsere Anfrage mit einer Bot-Prüfung, ihr Inhalt wurde daher nicht gelesen. Der frühere iPhone-Eintrag (ID 6447806780) lässt sich nicht mehr öffnen und ist deshalb nicht verlinkt.',
      },
      whatIsHiwaifu: {
        id: 'what-is-hiwaifu',
        title: 'Was HiWaifu ist',
        content: [
          '**HiWaifu ist eine Charakter-Chat- und Rollenspiel-App rund um eine gemeinsame Bibliothek von Nutzern erstellter KI-Charaktere.** Der Google-Play-Eintrag spricht von Tausenden Charakteren und Antworten, die wie ein Roman gesetzt sind, mit Erzähltext, wörtlicher Rede und bei Abenteuer-Charakteren einer Statusanzeige für Ort, Ausdauer und Questfortschritt.',
          'Google Play nennt TOKENIX als Anbieter und verlinkt hiwaifu.com samt Datenschutzerklärung, die LANGUAGE POWER MEDIA LIMITED aus Hongkong nennt. Diese Firma veröffentlichte auch die frühere iPhone-App, deren Versionshistorie im April 2023 begann.',
          'Diese Rezension stützt sich auf den Google-Play-Eintrag, den App-Store-Eintrag im Stand vom 17. Oktober 2026 und die Datenschutzerklärung. PromptQuorum hat HiWaifu nicht getestet, daher werden Antwortqualität, Tempo und Moderation hier nicht bewertet.',
        ],
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        content: [
          '**Die Verkaufsargumente der Einträge sind Gedächtnis, Werkzeuge zum Weltenbau und ein großer Charakterkatalog.** Alles Folgende stammt aus den Store-Beschreibungen des Entwicklers.',
        ],
        items: [
          '**Langzeitgedächtnis.** Die App merkt sich Details, die Sie erwähnen, sodass ein Charakter Tage später danach fragen kann.',
          '**Lorebooks und Szenarien.** Einträge zum Weltenbau und Szenenbilder kamen mit den Versionen 3.10.0 und 3.10.1 hinzu.',
          '**Szenenbilder.** Die Bilder richten sich nach der Stimmung der Szene.',
          '**Gruppenchats.** Bis zu 10 Charaktere können an einer Unterhaltung teilnehmen.',
          '**Charaktererstellung.** Sie können Charaktere bauen und veröffentlichen oder für sich behalten.',
          '**Entdecken.** Listen mit Empfehlungen und Ranglisten zeigen, mit wem andere gerade chatten, und ein Kurzvideo-Feed öffnet den Chat eines Charakters, der Ihnen gefällt.',
          '**Stimmen und Personas.** Sie können eine Charakterstimme wählen oder aufnehmen, Ihre eigene Persona von Geschichte zu Geschichte wechseln und eigene Chat-Hintergründe einstellen.',
          '**Sprachen.** Die App ist in 15 Sprachen verfügbar, mit automatischer Übersetzung der Chats.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Preise, Altersfreigabe und Datenschutz',
        content: [
          '**HiWaifu lässt sich kostenlos laden, mit Werbung und In-App-Käufen.** Google Play (Deutschland) nennt am 12. Dezember 2026 Artikel von 2,09 € bis 144,99 €. Im früheren deutschen App-Store-Eintrag kostete das Monatsabo mit Stand 17. Oktober 2026 14,99 € und der Saisonpass 34,99 €, dazu kamen die Stufe Premium+, Energiepakete (200 für 1,99 €) sowie Kristall- und Diamantpakete; Premium sollte die Werbung entfernen und unbegrenzte Nachrichtenenergie bieten.',
          '**Die App richtet sich an Erwachsene.** Google Play stuft sie in Deutschland mit USK ab 18 ein (in den USA Mature 17+) und weist auf Chats hin. Der frühere App-Store-Eintrag stufte sie ab 18 ein und nannte sexuelle Inhalte oder Nacktheit.',
          '**Die Datenschutzerklärung ist eine allgemeine App-Erklärung.** Sie nennt Kontodaten, Daten aus Social-Logins, Geräte-, Nutzungs- und Standortdaten, führt Google Cloud Platform und Firebase als Anbieter auf sowie Werbe- und Analysepartner, darunter ein Pollfish-Umfrage-SDK.',
          '**Die Angaben zur Datensicherheit bei Google Play stammen vom Entwickler.** Demnach können unter anderem Geräte-IDs, App-Interaktionen, installierte Apps und der genaue Standort weitergegeben sowie Name, E-Mail-Adresse, Fotos und sexuelle Orientierung erhoben werden. Die Übertragung ist verschlüsselt, eine Löschung kann beantragt werden. PromptQuorum hat den Netzwerkverkehr nicht untersucht. Unabhängig davon fand ein [Bericht von Exodus Privacy](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) zur Android-Version 3.9.2 (22. August 2026) Code-Signaturen von 30 Trackern sowie 56 Berechtigungen, darunter Kamera und Tonaufnahme. Diese statische Analyse beweist nicht, dass ein Tracker aktiv war.',
        ],
      },
      notVerified: {
        id: 'not-verified',
        title: 'Was wir nicht prüfen konnten',
        content: ['**Mehrere Punkte, die für Leser lokaler KI wichtig sind, sind in keiner von uns lesbaren Quelle dokumentiert.**'],
        items: [
          'Wo das KI-Modell läuft und welches Modell es ist: Weder Eintrag noch Datenschutzerklärung sagen es. Serverseitige Funktionen wie synchronisiertes Gedächtnis und Community-Charaktere deuten auf einen Cloud-Dienst hin.',
          'Ob Chats zum Training von Modellen genutzt werden und wo sie gespeichert sind: Die Datenschutzerklärung erwähnt weder Chat-Inhalte noch KI.',
          'Offline-Nutzung: Ein Offline-Modus ist nicht aufgeführt.',
          'Was die offizielle Website sagt und ob es eine Browser-Version gibt: Die Seite blockierte unsere Anfrage.',
          'Warum der iPhone-Eintrag verschwunden ist und ob er zurückkehrt: Wir haben keine offizielle Aussage gefunden.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'HiWaifu im Vergleich zu Alternativen',
        columns: ['App', 'Plattformen', 'Preis und Lizenz', 'Wo die KI läuft', 'Hauptunterschied'],
        rows: [
          {
            'App': 'HiWaifu',
            'Plattformen': 'Android',
            'Preis und Lizenz': 'Freemium, Quellcode geschlossen',
            'Wo die KI läuft': 'Nicht angegeben; Serverfunktionen',
            'Hauptunterschied': 'Riesige fertige Charakter-Bibliothek; Altersfreigabe 17+ oder 18, je nach Land',
          },
          {
            'App': '[TokForge](/de/power-local-llm/tokforge-review)',
            'Plattformen': 'Android',
            'Preis und Lizenz': 'Kostenlos, proprietär',
            'Wo die KI läuft': 'Auf dem Gerät',
            'Hauptunterschied': 'Offline-Rollenspiel-Charaktere, Bilderzeugung und Sprache',
          },
          {
            'App': '[RisuAI](/de/power-local-llm/risuai-review)',
            'Plattformen': 'Web, Desktop, Mobil',
            'Preis und Lizenz': 'Kostenlos, GPL 3.0',
            'Wo die KI läuft': 'Ihr gewähltes Backend',
            'Hauptunterschied': 'Quelloffenes Rollenspiel-Frontend mit Charakterkarten',
          },
          {
            'App': '[Agnai](/de/power-local-llm/agnai-review)',
            'Plattformen': 'Web',
            'Preis und Lizenz': 'Kostenlos, AGPL-3.0',
            'Wo die KI läuft': 'Ihr gewähltes Backend',
            'Hauptunterschied': 'Quelloffenes Web-Frontend mit Charakterkarten',
          },
        ],
        note: 'Plattform-, Preis- und Funktionsangaben zu Apps von Drittanbietern ändern sich häufig. Prüfen Sie vor der Entscheidung die jeweilige Seite der App.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen HiWaifu geeignet ist',
        items: [
          '**Erwachsene, die sofort mit Charakteren chatten möchten.** Es muss nichts eingerichtet werden.',
          '**Geschichtenerzähler, denen Gedächtnis und Lorebooks wichtig sind.** Beides sind Kernfunktionen.',
          '**Nicht für Offline-Nutzung oder Datenschutz auf dem Gerät.** Probieren Sie [TokForge](/de/power-local-llm/tokforge-review) unter Android oder [RisuAI](/de/power-local-llm/risuai-review) mit lokalem Backend.',
          '**Derzeit nicht für iPhone- oder iPad-Nutzer.** Der App-Store-Eintrag ist verschwunden.',
          '**Nicht für Personen unter 18.** Google Play stuft die App in Deutschland ab 18 ein.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Gibt es ein HiWaifu-Login, eine Website oder eine Web-Version?',
            a: 'Die App arbeitet mit einem Konto: Die Datenschutzerklärung erwähnt Kontodaten und die Anmeldung über Google. Google Play verlinkt [hiwaifu.com](https://www.hiwaifu.com) als Website. Unsere Anfrage an diese Seite landete bei einer Bot-Prüfung, daher konnten wir weder eine Browser-Version noch eine Login-Seite bestätigen.',
          },
          {
            q: 'Ist „Hi Waifu“ dieselbe App wie HiWaifu?',
            a: 'Ja, die Suche nach „Hi Waifu“ meint HiWaifu. Bei Google Play heißt die App in Deutschland „HiWaifu: KI-Chat & Rollenspiel“ mit dem Paketnamen com.hiwaifu.app. Prüfen Sie diesen Namen, bevor Sie ähnlich aussehende Apps installieren.',
          },
          {
            q: 'Läuft HiWaifu auf Android, iPhone oder Mac?',
            a: 'Auf Android 7.0 oder neuer, über Google Play. Der Eintrag für iPhone und iPad, der auch Macs mit Apple-Chip und visionOS abdeckte, ist nicht mehr im App Store.',
          },
          {
            q: 'Kann ich HiWaifu offline oder mit einem eigenen lokalen Modell nutzen?',
            a: 'Ein Offline-Modus oder eine Option für lokale Modelle ist nicht aufgeführt. Für lokale Rollenspiele sehen Sie sich die quelloffenen Frontends im Vergleich oben an.',
          },
          {
            q: 'Warum erscheint die App unter verschiedenen Anbieternamen?',
            a: 'Google Play nennt TOKENIX, die dort verlinkte Datenschutzerklärung dagegen LANGUAGE POWER MEDIA LIMITED aus Hongkong, den Anbieter der früheren iPhone-App. Die Einträge erklären den Zusammenhang nicht.',
          },
          {
            q: 'Warum kann ich HiWaifu nicht auf dem iPhone laden?',
            a: 'Der App Store liefert die App nicht mehr, und wir haben keine offizielle Erklärung gefunden. Meiden Sie inoffizielle IPA-Dateien von anderen Seiten, weil sich ihre Herkunft nicht prüfen lässt. Android-Nutzer erhalten die App bei Google Play.',
          },
          {
            q: 'Ist HiWaifu ausgefallen oder eingestellt?',
            a: 'Eine Einstellungsmitteilung haben wir nicht gefunden. Der Google-Play-Eintrag ist online und zeigt ein Update vom 16. November 2026; verschwunden ist der Eintrag für iPhone und iPad. Ob die Server antworten, hat PromptQuorum nicht getestet. Zum aktuellen Stand verweist der Google-Play-Eintrag auf die [Reddit-Community](https://www.reddit.com/r/Hi_Waifu_chatbot_app/) und den [Discord-Server](https://discord.gg/QtZfWvSyh4) des Entwicklers.',
          },
          {
            q: 'Ist HiWaifu kostenlos, und sind Nachrichten unbegrenzt?',
            a: 'Der Download ist kostenlos, die App zeigt aber Werbung und verkauft Artikel von 2,09 € bis 144,99 € (Google Play Deutschland, 12. Dezember 2026). Nachrichten verbrauchen Energie; im früheren iPhone-Eintrag war unbegrenzte Nachrichtenenergie eine Premium-Funktion. Prüfen Sie vor dem Kauf die Bedingungen in der App.',
          },
          {
            q: 'Ist HiWaifu sicher?',
            a: 'Es ist eine Cloud-App für Erwachsene mit Werbung. Laut den Angaben zur Datensicherheit bei Google Play können unter anderem der genaue Standort und Geräte-IDs weitergegeben werden. Geben Sie in Chats keine privaten oder identifizierenden Daten ein und prüfen Sie die Berechtigungen.',
          },
          {
            q: 'Können andere meine HiWaifu-Chats sehen?',
            a: 'Die Datenschutzerklärung sagt nicht, wer Chats lesen kann, wie lange der Text gespeichert wird oder ob damit Modelle trainiert werden, und sie beschreibt keine Ende-zu-Ende-Verschlüsselung. Gehen Sie davon aus, dass der Betreiber mitlesen kann. Laut Erklärung führt die Kündigung des Kontos zur Deaktivierung oder Löschung; manche Daten können jedoch aufbewahrt werden, etwa zur Betrugsabwehr.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'HiWaifu passt auf dem Papier zu Erwachsenen, die auf einem Android-Smartphone einen großen Charakterkatalog mit Langzeitgedächtnis, Lorebooks und Gruppenchats wünschen.',
          'Für Offline-Nutzung oder Datenschutz auf dem Gerät ist sie das falsche Werkzeug. Beginnen Sie dafür mit [TokForge](/de/power-local-llm/tokforge-review) oder einem selbst gehosteten Frontend wie [RisuAI](/de/power-local-llm/risuai-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[HiWaifu bei Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=de) — Version, Aktualisierungsdatum, Funktionen, Preisspanne, Altersfreigabe und Datensicherheit.',
          'App-Store-Eintrag von Apple, ID 6447806780, Stand 17. Oktober 2026 (nicht mehr online) — frühere iPhone-Version, Preise und Altersfreigabe.',
          '[Exodus-Privacy-Bericht zu com.hiwaifu.app](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) — gefundene Tracker-Signaturen und Berechtigungen in Version 3.9.2.',
          '[Datenschutzerklärung von HiWaifu](https://www.hiwaifu.com/privacy.html) — erhobene Daten und genannte Anbieter.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[TokForge Rezension](/de/power-local-llm/tokforge-review) — Offline-Chat für Android mit Rollenspiel-Charakteren und Bilderzeugung.',
          '[RisuAI Rezension](/de/power-local-llm/risuai-review) — ein quelloffenes Rollenspiel-Frontend für Web, Desktop und Mobilgeräte.',
          '[Agnai Rezension](/de/power-local-llm/agnai-review) — ein quelloffenes Web-Rollenspiel-Frontend mit Charakterkarten.',
          '[SillyTavern, Agnai und RisuAI im Vergleich](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — drei Rollenspiel-Frontends im Vergleich.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-17',
    theme: 'Creative & Roleplay',
    heroImage: '/images/hiwaifu-review-hero-fr.webp',
    title: 'Avis HiWaifu : chat de personnages IA sur Android, statut iPhone',
    seoTitle: 'Avis HiWaifu 2026 : Android, statut iPhone, sécurité',
    intro:
      'HiWaifu est une appli de jeu de rôle et de chat avec IA, dotée d\'une bibliothèque communautaire de personnages, disponible pour Android sur Google Play ; sa fiche iPhone et iPad n\'est plus sur l\'App Store. Cet avis présente ce que documentent les fiches et la politique de confidentialité, ce qui reste flou, et la comparaison avec des outils de jeu de rôle locaux ou auto-hébergés.',
    metaDescription:
      'HiWaifu (hi waifu) est une appli freemium de chat avec personnages IA sur Google Play ; la fiche iPhone a disparu. Connexion, prix, sécurité, options.',
    twitterDescription:
      'Avis HiWaifu : appli Android freemium de chat avec personnages IA. Statut de la fiche iPhone, fonctions, prix, âge minimal, confidentialité et alternatives locales.',
    audience:
      'Les personnes qui comparent des applis de chat avec personnages IA et veulent savoir où installer HiWaifu, si elle tourne dans le cloud ou en local, combien elle coûte et ce que dit sa politique de confidentialité.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis HiWaifu',
    targetKeywords: [
      'avis hiwaifu',
      'hiwaifu appli',
      'hiwaifu chat personnages ia',
      'hiwaifu ios',
      'chat personnage ia iphone',
      'appli jeu de rôle ia iphone',
      'hiwaifu confidentialité',
      'alternatives à hiwaifu',
      'hiwaifu android',
      'hiwaifu est-il sûr',
    ],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad', 'Apple silicon', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**HiWaifu est une appli freemium au code fermé de chat avec des personnages IA, disponible pour Android sur Google Play, tandis que sa fiche iPhone et iPad n\'est plus sur l\'App Store.** Il s\'agit apparemment d\'un service cloud, pas d\'une solution locale : ni la fiche ni la politique de confidentialité n\'indiquent où tourne le modèle.',
    quickAnswerTop: {
      fr: {
        question: 'HiWaifu est-elle une appli d\'IA locale, et vaut-elle le coup pour le jeu de rôle avec personnages ?',
        answer:
          'Elle vaut l\'essai si vous voulez une grande bibliothèque de personnages prête à l\'emploi sur un téléphone Android et acceptez une appli cloud avec publicités et achats facultatifs. Elle ne convient pas pour un usage hors ligne, une confidentialité sur l\'appareil ou une appli iPhone.',
        bullets: [
          'Des milliers de personnages créés par la communauté : anime, fantasy, romance, horreur et vie quotidienne.',
          'Mémoire longue, lorebooks, images de scène et discussions de groupe jusqu\'à 10 personnages.',
          'Outils pour créer vos propres personnages et les garder privés ou les partager.',
          'Quinze langues d\'interface, avec traduction automatique des discussions.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Obtenir HiWaifu', anchor: 'get-it' },
      { label: 'Ce qu\'est HiWaifu', anchor: 'what-is-hiwaifu' },
      { label: 'Fonctions', anchor: 'features' },
      { label: 'Prix, âge minimal et confidentialité', anchor: 'privacy' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'not-verified' },
      { label: 'HiWaifu face aux alternatives', anchor: 'vs-alternatives' },
      { label: 'À qui s\'adresse HiWaifu', anchor: 'who-should-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'HiWaifu est une appli freemium de chat et de jeu de rôle avec des personnages IA ; Google Play l\'affiche sous le nom d\'éditeur TOKENIX, et sa politique de confidentialité désigne la société hongkongaise Language Power Media Limited.',
          },
          {
            type: 'plain-terms',
            text: 'Voyez-la comme un réseau social de personnages IA : vous choisissez ou créez un personnage, l\'appli garde la mémoire de votre histoire, et le gros du calcul semble fait sur ses serveurs.',
          },
        ],
        items: [
          'Version Android actuelle : 3.11.0, mise à jour le 16 novembre 2026, d\'après la [fiche Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=fr).',
          'Prix : téléchargement gratuit, avec publicités et achats intégrés de 2,09 € à 144,99 € par article sur Google Play (France, au 12 décembre 2026).',
          'Plateforme : Android 7.0 ou version ultérieure. L\'appli iPhone et iPad n\'est plus répertoriée sur l\'App Store.',
          'Ouverture : code fermé ; aucun dépôt public n\'a été trouvé.',
          'Âge minimal : « Mature 17+ » sur Google Play aux États-Unis ; l\'ancienne fiche App Store indiquait 18+.',
        ],
        callouts: [
          { type: 'warning', text: 'La version iPhone et iPad n\'est pas disponible sur l\'App Store : la fiche ne renvoie plus de résultat depuis au moins le 3 novembre 2026, et le 12 décembre 2026 elle manquait dans 11 boutiques nationales. Nous n\'avons trouvé aucune explication officielle. L\'appli Android est répertoriée sur Google Play.' },
        ],
      },
      getItHiwaifu: {
        id: 'get-it',
        title: 'Obtenir HiWaifu',
        content: [
          '**HiWaifu est actuellement distribuée pour Android via Google Play.** Le téléchargement est gratuit, avec publicités et achats intégrés.',
        ],
        columns: ['Canal', 'Où l\'obtenir'],
        rows: [
          {
            'Canal': 'Google Play',
            'Où l\'obtenir': '[HiWaifu sur Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=fr)',
          },
          {
            'Canal': 'Site web',
            'Où l\'obtenir': '[hiwaifu.com](https://www.hiwaifu.com)',
          },
          {
            'Canal': 'Politique de confidentialité',
            'Où l\'obtenir': '[Politique de confidentialité de HiWaifu](https://www.hiwaifu.com/privacy.html)',
          },
        ],
        note: 'Le site officiel a répondu à notre requête par une vérification anti-robot ; son contenu n\'a donc pas été lu. L\'ancienne fiche iPhone (ID 6447806780) ne s\'ouvre plus et n\'est pas liée.',
      },
      whatIsHiwaifu: {
        id: 'what-is-hiwaifu',
        title: 'Ce qu\'est HiWaifu',
        content: [
          '**HiWaifu est une appli de chat et de jeu de rôle centrée sur une bibliothèque partagée de personnages IA créés par les utilisateurs.** La fiche Google Play évoque des milliers de personnages et des réponses mises en page comme un roman, avec narration, dialogues entre guillemets et, pour les personnages d\'aventure, un panneau d\'état (lieu, endurance, progression de la quête).',
          'Google Play affiche TOKENIX comme éditeur et renvoie vers hiwaifu.com et sa politique de confidentialité, qui désigne LANGUAGE POWER MEDIA LIMITED de Hong Kong. Cette société éditait aussi l\'ancienne appli iPhone, dont l\'historique commence en avril 2023.',
          'Cet avis s\'appuie sur la fiche Google Play, la fiche App Store telle qu\'elle se lisait le 17 octobre 2026 et la politique de confidentialité. PromptQuorum n\'a pas testé HiWaifu ; la qualité des réponses, la vitesse et la modération ne sont donc pas notées ici.',
        ],
      },
      features: {
        id: 'features',
        title: 'Fonctions',
        content: [
          '**Les arguments mis en avant sont la mémoire, les outils de création d\'univers et un grand catalogue de personnages.** Tout ce qui suit provient des descriptions de boutique du développeur.',
        ],
        items: [
          '**Mémoire longue.** L\'appli retient les détails que vous mentionnez, si bien qu\'un personnage peut les évoquer des jours plus tard.',
          '**Lorebooks et scénarios.** Les entrées de création de monde et les images de scénario ont été ajoutées dans les versions 3.10.0 et 3.10.1.',
          '**Images de scène.** Les images suivent l\'ambiance de la scène.',
          '**Discussions de groupe.** Jusqu\'à 10 personnages peuvent partager une conversation.',
          '**Création de personnages.** Vous pouvez en construire et les publier ou les garder pour vous.',
          '**Découverte.** Des listes de sélection et de classement montrent avec qui les autres discutent, et un flux de courtes vidéos ouvre la discussion d\'un personnage qui vous plaît.',
          '**Voix et personas.** Vous pouvez choisir ou enregistrer la voix d\'un personnage, changer de persona d\'une histoire à l\'autre et définir des arrière-plans de chat.',
          '**Langues.** L\'appli est disponible en 15 langues, avec traduction automatique des discussions.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Prix, âge minimal et confidentialité',
        content: [
          '**HiWaifu se télécharge gratuitement, avec publicités et achats intégrés.** Au 12 décembre 2026, Google Play (France) affiche des articles de 2,09 € à 144,99 €. Sur l\'ancienne fiche App Store française, au 17 octobre 2026, l\'abonnement mensuel coûtait 14,99 € et le pass de saison 34,99 €, avec un niveau Premium+, des packs d\'énergie (200 pour 1,99 €) et des packs de cristaux et de diamants ; Premium était décrit comme supprimant les publicités et offrant une énergie de messages illimitée.',
          '**L\'appli est réservée aux adultes.** Google Play la classe « Mature 17+ » aux États-Unis (18 ans en Allemagne et au Brésil) et signale des interactions entre utilisateurs. L\'ancienne fiche App Store la classait 18+ et signalait des contenus sexuels ou de la nudité.',
          '**La politique de confidentialité est générale.** Elle cite les données de compte, de connexion sociale, d\'appareil, d\'usage et de localisation, nomme Google Cloud Platform et Firebase comme prestataires, ainsi que des partenaires publicitaires et d\'analyse, dont un SDK de sondage Pollfish.',
          '**La rubrique « Sécurité des données » de Google Play est déclarée par le développeur.** Selon elle, des données telles que les identifiants d\'appareil, les interactions, les applis installées et la position précise peuvent être partagées, et le nom, l\'e-mail, les photos et l\'orientation sexuelle peuvent être collectés. Les données sont chiffrées en transit et leur suppression peut être demandée. PromptQuorum n\'a pas inspecté le trafic réseau. Par ailleurs, un [rapport d\'Exodus Privacy](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) sur la version Android 3.9.2 (22 août 2026) a relevé les signatures de 30 pisteurs et 56 autorisations, dont l\'appareil photo et l\'enregistrement audio. Cette analyse statique ne prouve pas qu\'un pisteur était actif.',
        ],
      },
      notVerified: {
        id: 'not-verified',
        title: 'Ce que nous n\'avons pas pu vérifier',
        content: ['**Plusieurs points importants pour un lecteur d\'IA locale ne sont documentés dans aucune source que nous avons pu lire.**'],
        items: [
          'Où tourne le modèle d\'IA et de quel modèle il s\'agit : ni la fiche ni la politique de confidentialité ne le disent. Des fonctions côté serveur comme la mémoire synchronisée et les personnages communautaires laissent penser à un service cloud.',
          'Si les discussions servent à entraîner des modèles et où elles sont stockées : la politique de confidentialité ne mentionne ni le contenu des discussions ni l\'IA.',
          'Usage hors ligne : aucun mode hors ligne n\'est indiqué.',
          'Ce que dit le site officiel et s\'il existe une version navigateur : le site a bloqué notre requête.',
          'Pourquoi la fiche iPhone a disparu et si elle reviendra : nous n\'avons trouvé aucune déclaration officielle.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'HiWaifu face aux alternatives',
        columns: ['Appli', 'Plateformes', 'Prix et licence', 'Où tourne l\'IA', 'Différence clé'],
        rows: [
          {
            'Appli': 'HiWaifu',
            'Plateformes': 'Android',
            'Prix et licence': 'Freemium, code fermé',
            'Où tourne l\'IA': 'Non indiqué ; fonctions serveur',
            'Différence clé': 'Immense bibliothèque de personnages ; classée 17+ ou 18+ selon le pays',
          },
          {
            'Appli': '[TokForge](/fr/power-local-llm/tokforge-review)',
            'Plateformes': 'Android',
            'Prix et licence': 'Gratuit, propriétaire',
            'Où tourne l\'IA': 'Sur l\'appareil',
            'Différence clé': 'Personnages de jeu de rôle hors ligne, images et voix',
          },
          {
            'Appli': '[RisuAI](/fr/power-local-llm/risuai-review)',
            'Plateformes': 'Web, bureau, mobile',
            'Prix et licence': 'Gratuit, GPL 3.0',
            'Où tourne l\'IA': 'Le backend de votre choix',
            'Différence clé': 'Interface de jeu de rôle open source avec cartes de personnage',
          },
          {
            'Appli': '[Agnai](/fr/power-local-llm/agnai-review)',
            'Plateformes': 'Web',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Où tourne l\'IA': 'Le backend de votre choix',
            'Différence clé': 'Interface web open source avec cartes de personnage',
          },
        ],
        note: 'Les plateformes, prix et fonctions des applis tierces changent souvent. Vérifiez la page de chaque appli avant de décider.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s\'adresse HiWaifu',
        items: [
          '**Les adultes qui veulent discuter tout de suite avec des personnages.** Rien à configurer.',
          '**Les conteurs qui tiennent à la mémoire et aux lorebooks.** Les deux sont des fonctions centrales.',
          '**Pas pour un usage hors ligne ou la confidentialité sur l\'appareil.** Essayez [TokForge](/fr/power-local-llm/tokforge-review) sous Android ou [RisuAI](/fr/power-local-llm/risuai-review) avec un backend local.',
          '**Pas pour les utilisateurs d\'iPhone ou d\'iPad pour l\'instant.** La fiche App Store a disparu.',
          '**Pas pour les moins de 18 ans.** Google Play la classe « Mature 17+ » (18 ans dans certains pays).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Existe-t-il une connexion, un site web ou une version web de HiWaifu ?',
            a: 'L\'appli fonctionne avec un compte : la politique de confidentialité mentionne les données de compte et la connexion Google. Google Play indique [hiwaifu.com](https://www.hiwaifu.com) comme site web. Notre requête vers ce site a abouti à une vérification anti-robot ; nous n\'avons donc pu confirmer ni version navigateur ni page de connexion.',
          },
          {
            q: '« Hi Waifu » est-il la même appli que HiWaifu ?',
            a: 'Oui, les recherches « Hi Waifu » désignent HiWaifu. Sur Google Play, l\'appli a pour nom de paquet com.hiwaifu.app. Vérifiez-le avant d\'installer des applis ressemblantes.',
          },
          {
            q: 'HiWaifu fonctionne-t-elle sur Android, iPhone ou Mac ?',
            a: 'Sur Android 7.0 ou ultérieur, via Google Play. La fiche iPhone et iPad, qui couvrait aussi les Mac à puce Apple et visionOS, n\'est plus sur l\'App Store.',
          },
          {
            q: 'Puis-je utiliser HiWaifu hors ligne ou avec mon propre modèle local ?',
            a: 'Aucun mode hors ligne ni option de modèle local n\'est indiqué. Pour du jeu de rôle local, consultez les interfaces open source du comparatif ci-dessus.',
          },
          {
            q: 'Pourquoi l\'appli apparaît-elle sous des noms d\'éditeur différents ?',
            a: 'Google Play affiche TOKENIX, alors que la politique de confidentialité liée désigne LANGUAGE POWER MEDIA LIMITED de Hong Kong, éditeur de l\'ancienne appli iPhone. Les fiches n\'expliquent pas ce lien.',
          },
          {
            q: 'Pourquoi ne puis-je pas télécharger HiWaifu sur iPhone ?',
            a: 'L\'App Store ne propose plus l\'appli et nous n\'avons trouvé aucune explication officielle. Évitez les fichiers IPA non officiels d\'autres sites, dont l\'origine est invérifiable. Les utilisateurs Android la trouvent sur Google Play.',
          },
          {
            q: 'HiWaifu est-elle en panne ou fermée ?',
            a: 'Nous n\'avons trouvé aucune annonce de fermeture. La fiche Google Play est en ligne et affiche une mise à jour du 16 novembre 2026 ; c\'est la fiche iPhone et iPad qui a disparu. PromptQuorum n\'a pas testé si les serveurs répondent. Pour l\'état actuel, la fiche Google Play renvoie vers la [communauté Reddit](https://www.reddit.com/r/Hi_Waifu_chatbot_app/) et le [serveur Discord](https://discord.gg/QtZfWvSyh4) du développeur.',
          },
          {
            q: 'HiWaifu est-elle gratuite et les messages sont-ils illimités ?',
            a: 'Le téléchargement est gratuit, mais l\'appli affiche des publicités et vend des articles de 2,09 € à 144,99 € (Google Play France, 12 décembre 2026). Les messages consomment de l\'énergie ; l\'ancienne fiche iPhone présentait l\'énergie illimitée comme une fonction Premium. Lisez les conditions avant de payer.',
          },
          {
            q: 'HiWaifu est-elle sûre ?',
            a: 'C\'est une appli cloud pour adultes avec publicités. La rubrique « Sécurité des données » de Google Play indique que des données, dont la position précise et les identifiants d\'appareil, peuvent être partagées. N\'écrivez rien de privé ou d\'identifiant dans les chats et vérifiez les autorisations.',
          },
          {
            q: 'D\'autres personnes peuvent-elles lire mes chats HiWaifu ?',
            a: 'La politique de confidentialité ne dit pas qui peut lire les chats, combien de temps le texte est conservé ni s\'il sert à entraîner des modèles, et ne décrit aucun chiffrement de bout en bout. Partez du principe que l\'exploitant peut les lire. Elle indique que la clôture du compte entraîne sa désactivation ou sa suppression, certaines données pouvant être conservées, par exemple contre la fraude.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Sur le papier, HiWaifu convient aux adultes qui veulent sur Android un grand catalogue de personnages avec mémoire longue, lorebooks et discussions de groupe.',
          'Ce n\'est pas le bon outil pour un usage hors ligne ou la confidentialité sur l\'appareil. Pour cela, commencez par [TokForge](/fr/power-local-llm/tokforge-review) ou une interface auto-hébergée comme [RisuAI](/fr/power-local-llm/risuai-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[HiWaifu sur Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=fr) — version, date de mise à jour, fonctions, fourchette de prix, âge minimal et sécurité des données.',
          'Fiche App Store d\'Apple, ID 6447806780, telle qu\'elle se lisait le 17 octobre 2026 (plus en ligne) — ancienne version iPhone, prix et âge minimal.',
          '[Rapport Exodus Privacy pour com.hiwaifu.app](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) — pisteurs et autorisations relevés dans la version 3.9.2.',
          '[Politique de confidentialité de HiWaifu](https://www.hiwaifu.com/privacy.html) — données collectées et prestataires nommés.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis TokForge](/fr/power-local-llm/tokforge-review) — chat Android hors ligne avec personnages de jeu de rôle et génération d\'images.',
          '[Avis RisuAI](/fr/power-local-llm/risuai-review) — une interface de jeu de rôle open source pour web, bureau et mobile.',
          '[Avis Agnai](/fr/power-local-llm/agnai-review) — une interface web de jeu de rôle open source avec cartes de personnage.',
          '[SillyTavern, Agnai et RisuAI comparés](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — trois interfaces de jeu de rôle comparées.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-17',
    theme: 'Creative & Roleplay',
    heroImage: '/images/hiwaifu-review-hero-ja.webp',
    title: 'HiWaifuレビュー:Android版のAIキャラチャットとiPhone版の現状',
    seoTitle: 'HiWaifuレビュー2026:Android版とiPhone',
    intro:
      'HiWaifuは、コミュニティ作成のキャラクターがそろうAIロールプレイ・チャットアプリで、Android版はGoogle Playで入手できます。iPhone・iPad版の掲載はApp Storeにもうありません。本レビューでは、ストア掲載情報とプライバシー通知で確認できること、不明な点、ローカル型やセルフホスト型のロールプレイツールとの違いをまとめます。',
    metaDescription:
      'HiWaifu(Hi Waifu)はGoogle Playで配信中の基本無料AIキャラチャットアプリです。iPhone版の掲載は終了しています。ログイン、料金、安全性、代替手段を解説。',
    twitterDescription:
      'HiWaifuレビュー:Android向け基本無料AIキャラチャット。iPhone版の掲載状況、機能、料金、年齢制限、プライバシー、ローカルの代替手段。',
    audience:
      'AIキャラチャットアプリを比較し、HiWaifuをどこで入手できるか、クラウド型かローカル型か、料金とプライバシー通知の内容を知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HiWaifuレビュー',
    targetKeywords: [
      'hiwaifu レビュー',
      'hiwaifu アプリ',
      'hiwaifu aiキャラクターチャット',
      'hiwaifu ios',
      'aiキャラチャット iphone',
      'aiロールプレイ アプリ iphone',
      'hiwaifu プライバシー',
      'hiwaifu 代替',
      'hiwaifu android',
      'hiwaifu 安全',
    ],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad', 'Apple silicon', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**HiWaifuは、ソース非公開で基本無料のAIキャラクターチャットアプリで、Android版はGoogle Playにあり、iPhone・iPad版の掲載はApp Storeから消えています。** ローカル型ではなくクラウドサービスとみられます。掲載情報にもプライバシー通知にも、モデルの実行場所は書かれていません。',
    quickAnswerTop: {
      ja: {
        question: 'HiWaifuはローカルAIアプリですか。キャラクターとのロールプレイに向いていますか。',
        answer:
          'Androidスマートフォンで大量の既製キャラクターを使いたく、広告と任意の課金があるクラウドアプリを受け入れられるなら試す価値があります。オフライン利用、端末内のプライバシー、iPhoneアプリが必要な場合は向きません。',
        bullets: [
          'アニメ、ファンタジー、ロマンス、ホラー、日常など、数千体のコミュニティ製キャラクター。',
          '長期記憶、ロアブック、シーン画像、最大10体のグループチャット。',
          '自分のキャラクターを作成し、非公開にも共有にもできるツール。',
          '15の表示言語に対応し、チャットの自動翻訳も可能。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'HiWaifuを入手する', anchor: 'get-it' },
      { label: 'HiWaifuとは', anchor: 'what-is-hiwaifu' },
      { label: '機能', anchor: 'features' },
      { label: '料金・年齢区分・プライバシー', anchor: 'privacy' },
      { label: '確認できなかった点', anchor: 'not-verified' },
      { label: 'HiWaifuと代替アプリの比較', anchor: 'vs-alternatives' },
      { label: 'HiWaifuが向いている人', anchor: 'who-should-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'HiWaifuはAIキャラクターとチャットやロールプレイを楽しむ基本無料アプリで、Google Playでは発行元名がTOKENIX、プライバシー通知には香港のLanguage Power Media Limitedが記載されています。',
          },
          {
            type: 'plain-terms',
            text: 'AIキャラクター版のソーシャルアプリと考えてください。キャラクターを選ぶか作ると、アプリが物語を記憶し、重い処理はサーバー側で行われているようです。',
          },
        ],
        items: [
          '現行のAndroid版は3.11.0で、2026年11月16日に更新されています([Google Playの掲載ページ](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=ja))。',
          '料金:ダウンロードは無料。広告があり、Google Play(日本)のアプリ内購入は2026年12月12日時点で1点￥280〜￥19,700です。',
          '対応:Android 7.0以降。iPhone・iPad版はApp Storeに掲載されていません。',
          '公開性:ソース非公開。公開リポジトリは見つかりませんでした。',
          '年齢区分:米国のGoogle Playでは「Mature 17+」、以前のApp Store掲載では18+でした。',
        ],
        callouts: [
          { type: 'warning', text: 'iPhone・iPad版はApp Storeで入手できません。少なくとも2026年11月3日以降、掲載情報は取得できず、2026年12月12日には11の国別ストアで見つかりませんでした。公式の説明は確認できていません。Android版はGoogle Playに掲載されています。' },
        ],
      },
      getItHiwaifu: {
        id: 'get-it',
        title: 'HiWaifuを入手する',
        content: [
          '**HiWaifuは現在、Android版がGoogle Playで配信されています。** ダウンロードは無料で、広告とアプリ内購入があります。',
        ],
        columns: ['入手経路', '入手先'],
        rows: [
          {
            '入手経路': 'Google Play',
            '入手先': '[Google PlayのHiWaifu](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=ja)',
          },
          {
            '入手経路': 'ウェブサイト',
            '入手先': '[hiwaifu.com](https://www.hiwaifu.com)',
          },
          {
            '入手経路': 'プライバシーポリシー',
            '入手先': '[HiWaifuのプライバシー通知](https://www.hiwaifu.com/privacy.html)',
          },
        ],
        note: '公式サイトは当方のアクセスにボット確認を返したため、内容は読んでいません。以前のiPhone版ページ(ID 6447806780)は開けないため、リンクしていません。',
      },
      whatIsHiwaifu: {
        id: 'what-is-hiwaifu',
        title: 'HiWaifuとは',
        content: [
          '**HiWaifuは、ユーザーが作成したAIキャラクターの共有ライブラリを中心にしたチャット・ロールプレイアプリです。** Google Playの掲載情報では、数千体のキャラクター、地の文とかぎ括弧のせりふで小説のように組まれた返信、冒険系キャラの現在地・体力・クエスト進行を示すステータス欄が紹介されています。',
          'Google Playでは発行元がTOKENIXと表示され、hiwaifu.comとプライバシー通知へのリンクがあります。通知には香港のLANGUAGE POWER MEDIA LIMITEDが記載されています。同社は以前のiPhone版も公開しており、その履歴は2023年4月に始まりました。',
          '本レビューは、Google Playの掲載情報、2026年10月17日時点のApp Store掲載情報、プライバシー通知に基づきます。PromptQuorumはHiWaifuを実機テストしていないため、返答の質、速度、モデレーションは評価していません。',
        ],
      },
      features: {
        id: 'features',
        title: '機能',
        content: [
          '**掲載情報の売りは、記憶、世界設定ツール、豊富なキャラクターです。** 以下はすべて開発元のストア説明文に基づきます。',
        ],
        items: [
          '**長期記憶。** 話した内容をアプリが覚えており、数日後にキャラクターがそれについて尋ねることがあります。',
          '**ロアブックとシナリオ。** 世界観のエントリーとシナリオ画像は、バージョン3.10.0と3.10.1で追加されました。',
          '**シーン画像。** 画像は場面の雰囲気に合わせて作られます。',
          '**グループチャット。** 最大10体のキャラクターが1つの会話に参加できます。',
          '**キャラクター作成。** キャラクターを作り、公開することも自分だけで使うこともできます。',
          '**発見機能。** おすすめやランキングで他のユーザーが話している相手が分かり、ショート動画フィードから気に入ったキャラクターのチャットを開けます。',
          '**ボイスとペルソナ。** キャラの声を選ぶか録音でき、物語ごとに自分のペルソナを切り替え、チャット背景も設定できます。',
          '**言語。** アプリは15言語で利用でき、チャットを自動翻訳します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '料金・年齢区分・プライバシー',
        content: [
          '**HiWaifuはダウンロード無料で、広告とアプリ内課金があります。** Google Play(日本)では2026年12月12日時点で1点￥280〜￥19,700です。2026年10月17日時点の以前の日本のApp Storeでは、月額プランが¥2,000、シーズンパスが¥4,500で、Premium+、エナジーパック(200個で¥300)、クリスタルやダイヤのパックもあり、Premiumは広告なしでメッセージエナジー無制限と説明されていました。',
          '**大人向けのアプリです。** Google Playは米国で「Mature 17+」(ドイツとブラジルでは18歳以上)とし、ユーザー間の交流があると表示しています。以前のApp Store掲載は18+で、性的な内容やヌードの表示がありました。',
          '**プライバシー通知はアプリ全般向けの内容です。** アカウント、ソーシャルログイン、端末、利用状況、位置情報を挙げ、委託先としてGoogle Cloud PlatformとFirebase、広告・分析の提携先としてPollfishのアンケートSDKなどを記載しています。',
          '**Google Playの「データ セーフティ」は開発元の申告です。** 端末ID、アプリ操作、インストール済みアプリ、正確な位置情報などが共有される可能性があり、氏名、メールアドレス、写真、性的指向が収集される可能性があるとしています。通信は暗号化され、削除を依頼できます。PromptQuorumは通信内容を調べていません。別途、[Exodus Privacyのレポート](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/)(Android版3.9.2、2026年8月22日)では、30件のトラッカーのコード署名と、カメラや録音を含む56件の権限が検出されています。静的解析のため、トラッカーが実際に動作した証拠ではありません。',
        ],
      },
      notVerified: {
        id: 'not-verified',
        title: '確認できなかった点',
        content: ['**ローカルAIの読者にとって重要な点のいくつかは、読めた範囲のどの情報源にも記載がありません。**'],
        items: [
          'AIモデルがどこで動くか、どのモデルか:掲載情報にもプライバシー通知にも記載がありません。同期される記憶やコミュニティキャラクターなどサーバー側の機能から、クラウドサービスとみられます。',
          'チャットがモデルの学習に使われるか、どこに保存されるか:プライバシー通知はチャット内容にもAIにも触れていません。',
          'オフライン利用:オフラインモードの記載はありません。',
          '公式サイトの記載内容とブラウザ版の有無:サイトが当方のアクセスを遮断しました。',
          'iPhone版の掲載が消えた理由と再開の有無:公式発表は見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'HiWaifuと代替アプリの比較',
        columns: ['アプリ', '対応環境', '価格とライセンス', 'AIの動作場所', '主な違い'],
        rows: [
          {
            'アプリ': 'HiWaifu',
            '対応環境': 'Android',
            '価格とライセンス': 'フリーミアム、クローズドソース',
            'AIの動作場所': '記載なし(サーバー機能あり)',
            '主な違い': '大規模な既製キャラクターライブラリ、年齢区分は国により17+または18+',
          },
          {
            'アプリ': '[TokForge](/ja/power-local-llm/tokforge-review)',
            '対応環境': 'Android',
            '価格とライセンス': '無料、プロプライエタリ',
            'AIの動作場所': '端末上',
            '主な違い': 'オフラインのロールプレイキャラクター、画像生成、音声',
          },
          {
            'アプリ': '[RisuAI](/ja/power-local-llm/risuai-review)',
            '対応環境': 'ウェブ、デスクトップ、モバイル',
            '価格とライセンス': '無料、GPL 3.0',
            'AIの動作場所': '選んだバックエンド',
            '主な違い': 'キャラクターカード対応のオープンソースのロールプレイ用フロントエンド',
          },
          {
            'アプリ': '[Agnai](/ja/power-local-llm/agnai-review)',
            '対応環境': 'ウェブ',
            '価格とライセンス': '無料、AGPL-3.0',
            'AIの動作場所': '選んだバックエンド',
            '主な違い': 'キャラクターカード対応のオープンソースのウェブ用フロントエンド',
          },
        ],
        note: 'サードパーティ製アプリの対応環境、価格、機能は頻繁に変わります。決める前に各アプリの公式ページで確認してください。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'HiWaifuが向いている人',
        items: [
          '**すぐにキャラクターとチャットを始めたい成人。** 設定は不要です。',
          '**記憶とロアブックを重視するストーリーテラー。** どちらも中核機能です。',
          '**オフライン利用や端末内のプライバシーが必要な人には不向き。** Androidなら[TokForge](/ja/power-local-llm/tokforge-review)、ローカルバックエンドと組み合わせるなら[RisuAI](/ja/power-local-llm/risuai-review)を試してください。',
          '**現時点でiPhone・iPadユーザーには向きません。** App Storeの掲載がなくなっています。',
          '**18歳未満の利用には向きません。** Google Playでは米国で「Mature 17+」、国によっては18歳以上です。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'HiWaifuにログインやウェブサイト、ブラウザ版はありますか?',
            a: 'アカウントを使うアプリです。プライバシー通知にはアカウント情報とGoogleログインが記載されています。Google Playは[hiwaifu.com](https://www.hiwaifu.com)を公式サイトとして示しています。当方のアクセスはボット確認で止まったため、ブラウザ版やログインページは確認できませんでした。',
          },
          {
            q: '「Hi Waifu」とHiWaifuは同じアプリですか?',
            a: 'はい。「Hi Waifu」の検索はHiWaifuを指します。Google Playでのパッケージ名はcom.hiwaifu.appです。似た名前のアプリを入れる前に確認してください。',
          },
          {
            q: 'HiWaifuはAndroid、iPhone、Macで動きますか?',
            a: 'Android 7.0以降で、Google Playから入手できます。AppleシリコンMacやvisionOSにも対応していたiPhone・iPad版の掲載は、App Storeにもうありません。',
          },
          {
            q: 'HiWaifuをオフラインや自前のローカルモデルで使えますか?',
            a: 'オフラインモードもローカルモデルの選択肢も記載されていません。ローカルでロールプレイするなら、上の比較にあるオープンソースのフロントエンドを参照してください。',
          },
          {
            q: 'なぜ発行元名が異なって表示されるのですか?',
            a: 'Google PlayはTOKENIXと表示しますが、リンク先のプライバシー通知には、以前のiPhone版の発行元である香港のLANGUAGE POWER MEDIA LIMITEDが記載されています。両者の関係は掲載情報では説明されていません。',
          },
          {
            q: 'iPhoneでHiWaifuをダウンロードできないのはなぜですか?',
            a: 'App Storeでは現在提供されておらず、公式の説明は見つかりません。出どころを確認できないため、他サイトの非公式IPAファイルは避けてください。Android版はGoogle Playで入手できます。',
          },
          {
            q: 'HiWaifuは停止やサービス終了をしたのですか?',
            a: '終了の告知は見つかりませんでした。Google Playのページは公開中で、2026年11月16日の更新が表示されています。消えたのはiPhone・iPad版の掲載です。サーバーが応答するかはPromptQuorumでは確認していません。最新の状況は、Google Playの掲載情報にある開発元の[Redditコミュニティ](https://www.reddit.com/r/Hi_Waifu_chatbot_app/)と[Discordサーバー](https://discord.gg/QtZfWvSyh4)で確認できます。',
          },
          {
            q: 'HiWaifuは無料ですか。メッセージは無制限ですか?',
            a: 'ダウンロードは無料ですが、広告があり、￥280〜￥19,700の課金アイテムがあります(日本のGoogle Play、2026年12月12日時点)。メッセージはエナジー制で、以前のiPhone版では無制限がPremium機能とされていました。支払う前にアプリ内の条件を確認してください。',
          },
          {
            q: 'HiWaifuは安全ですか?',
            a: '広告のある大人向けクラウドアプリです。Google Playのデータ セーフティでは、正確な位置情報や端末IDなどが共有される可能性があるとされています。個人を特定できる情報は入力せず、権限も確認してください。',
          },
          {
            q: 'HiWaifuのチャットは他人に見られますか?',
            a: 'プライバシー通知には、誰がチャットを読めるか、本文の保存期間、学習に使うかは書かれておらず、エンドツーエンド暗号化の説明もありません。運営側が読める前提で使ってください。通知によると、アカウントを解約すると停止または削除されますが、不正防止などの目的で一部のデータが保持される場合があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          '記載上、HiWaifuはAndroidで長期記憶、ロアブック、グループチャットを備えた豊富なキャラクターを楽しみたい大人に向いています。',
          'オフライン利用や端末内のプライバシーには不向きです。その場合は[TokForge](/ja/power-local-llm/tokforge-review)か、[RisuAI](/ja/power-local-llm/risuai-review)のようなセルフホスト型フロントエンドから始めてください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Google PlayのHiWaifu](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=ja) — バージョン、更新日、機能、価格帯、年齢区分、データ セーフティ。',
          'AppleのApp Store掲載情報(ID 6447806780、2026年10月17日時点、現在は非公開) — 以前のiPhone版、価格、年齢区分。',
          '[com.hiwaifu.appのExodus Privacyレポート](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) — バージョン3.9.2で検出されたトラッカーと権限。',
          '[HiWaifuのプライバシー通知](https://www.hiwaifu.com/privacy.html) — 収集されるデータと記載された提供事業者。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[TokForgeレビュー](/ja/power-local-llm/tokforge-review) — ロールプレイキャラクターと画像生成を備えたオフラインのAndroidチャット。',
          '[RisuAIレビュー](/ja/power-local-llm/risuai-review) — ウェブ、デスクトップ、モバイル向けのオープンソースのロールプレイ用フロントエンド。',
          '[Agnaiレビュー](/ja/power-local-llm/agnai-review) — キャラクターカード対応のオープンソースのウェブ用ロールプレイフロントエンド。',
          '[SillyTavern・Agnai・RisuAI比較](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 3つのロールプレイ用フロントエンドを比較。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-17',
    theme: 'Creative & Roleplay',
    heroImage: '/images/hiwaifu-review-hero-zh.webp',
    title: 'HiWaifu评测：Android版AI角色聊天与iPhone版现状',
    seoTitle: 'HiWaifu评测2026：安卓版、iPhone版现状与安全',
    intro:
      'HiWaifu是一款带社区角色库的AI角色扮演与聊天应用，Android版可在Google Play下载；iPhone和iPad版页面已不在App Store。本评测说明商店页面和隐私声明记载了什么、哪些仍不清楚，以及它与本地和自托管角色扮演工具的区别。',
    metaDescription:
      'HiWaifu（Hi Waifu）是Google Play上的免费增值AI角色聊天应用，iPhone版页面已从App Store消失。本文介绍登录、价格、安全、隐私以及本地角色扮演的替代方案。',
    twitterDescription:
      'HiWaifu评测：Android端免费增值AI角色聊天应用。iPhone版现状、功能、价格、年龄分级、隐私与本地替代方案。',
    audience:
      '比较AI角色聊天应用、想了解HiWaifu在哪里安装、是云端还是本地、费用如何以及隐私声明写了什么的用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HiWaifu评测',
    targetKeywords: [
      'hiwaifu评测',
      'hiwaifu应用',
      'hiwaifu ai角色聊天',
      'hiwaifu ios',
      'iphone ai角色聊天',
      'iphone ai角色扮演应用',
      'hiwaifu隐私',
      'hiwaifu替代品',
      'hiwaifu 安卓',
      'hiwaifu 安全吗',
    ],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad', 'Apple silicon', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**HiWaifu是一款闭源的免费增值AI角色聊天应用，Android版可在Google Play获取，而iPhone和iPad版页面已不在App Store。** 它看起来是云服务而非本地应用：商店页面和隐私声明都没有说明模型在哪里运行。',
    quickAnswerTop: {
      zh: {
        question: 'HiWaifu是本地AI应用吗？值得用来进行角色扮演吗？',
        answer:
          '如果你想在Android手机上使用大量现成角色，并接受带广告和可选内购的云端应用，可以试用。如果需要离线使用、数据留在设备上或iPhone应用，则不适合。',
        bullets: [
          '数千个社区创建的角色，涵盖动漫、奇幻、恋爱、恐怖和日常题材。',
          '长期记忆、Lorebook、场景图片，以及最多10个角色的群聊。',
          '可创建自己的角色，并选择保持私密或公开分享。',
          '支持15种界面语言，并可自动翻译聊天内容。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: '获取HiWaifu', anchor: 'get-it' },
      { label: 'HiWaifu是什么', anchor: 'what-is-hiwaifu' },
      { label: '功能', anchor: 'features' },
      { label: '定价、年龄分级与隐私', anchor: 'privacy' },
      { label: '我们无法核实的事项', anchor: 'not-verified' },
      { label: 'HiWaifu与替代方案对比', anchor: 'vs-alternatives' },
      { label: '适合使用HiWaifu的人', anchor: 'who-should-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'HiWaifu是一款与AI角色聊天和角色扮演的免费增值应用；Google Play显示的发行者名称是TOKENIX，其隐私声明写明的是香港公司Language Power Media Limited。',
          },
          {
            type: 'plain-terms',
            text: '可以把它看作AI角色的社交应用：选择或创建角色，应用会记住你的故事，繁重的计算似乎在其服务器上完成。',
          },
        ],
        items: [
          '当前Android版本：3.11.0，2026年11月16日更新，见[Google Play页面](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=zh_CN)。',
          '价格：免费下载，含广告；Google Play（美国区）应用内购买单项$1.99至$129.99（2026年12月12日）。',
          '平台：Android 7.0及以上。iPhone和iPad版已不在App Store上架。',
          '开放性：闭源；未发现公开代码仓库。',
          '年龄分级：美国Google Play为“Mature 17+”；此前App Store页面为18+。',
        ],
        callouts: [
          { type: 'warning', text: 'iPhone和iPad版目前无法从App Store获取：至少自2026年11月3日起，该页面查询不到结果，2026年12月12日在11个国家和地区的商店中均未找到。我们没有找到官方说明。Android版在Google Play上架。' },
        ],
      },
      getItHiwaifu: {
        id: 'get-it',
        title: '获取HiWaifu',
        content: [
          '**HiWaifu目前通过Google Play提供Android版。** 免费下载，含广告和应用内购买。',
        ],
        columns: ['渠道', '获取方式'],
        rows: [
          {
            '渠道': 'Google Play',
            '获取方式': '[Google Play上的HiWaifu](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=zh_CN)',
          },
          {
            '渠道': '网站',
            '获取方式': '[hiwaifu.com](https://www.hiwaifu.com)',
          },
          {
            '渠道': '隐私政策',
            '获取方式': '[HiWaifu隐私声明](https://www.hiwaifu.com/privacy.html)',
          },
        ],
        note: '官方网站对我们的访问返回了机器人验证，因此未读取其内容。此前的iPhone页面（ID 6447806780）已无法打开，故不提供链接。',
      },
      whatIsHiwaifu: {
        id: 'what-is-hiwaifu',
        title: 'HiWaifu是什么',
        content: [
          '**HiWaifu是以用户创作的共享AI角色库为中心的聊天与角色扮演应用。** Google Play页面称有数千个角色，回复像小说一样排版，包含旁白和引号对白；冒险类角色还可显示位置、体力和任务进度状态栏。',
          'Google Play将TOKENIX列为发行者，并链接到hiwaifu.com及其隐私声明，声明中写明香港的LANGUAGE POWER MEDIA LIMITED。该公司此前也发行iPhone版，版本记录始于2023年4月。',
          '本评测依据Google Play页面、2026年10月17日时的App Store页面和隐私声明。PromptQuorum未实测HiWaifu，因此这里不评价回复质量、速度和内容审核。',
        ],
      },
      features: {
        id: 'features',
        title: '功能',
        content: [
          '**页面主打记忆功能、世界观构建工具和庞大的角色库。** 以下内容均来自开发者的商店说明。',
        ],
        items: [
          '**长期记忆。** 应用会记住你提到的细节，角色可以在几天后重新问起。',
          '**Lorebook与场景。** 世界观条目和场景图片在3.10.0和3.10.1版本中加入。',
          '**场景图片。** 图片与场景氛围相关联。',
          '**群聊。** 最多10个角色可参与同一场对话。',
          '**角色创建。** 你可以创建角色，选择发布或仅自己使用。',
          '**发现。** 推荐和排行榜列表显示其他人正在与谁聊天，短视频信息流可直接打开你喜欢的角色的聊天。',
          '**语音与人设。** 可选择或录制角色语音，在不同故事间切换自己的人设，并设置聊天背景。',
          '**语言。** 应用提供15种语言，并可自动翻译聊天。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '定价、年龄分级与隐私',
        content: [
          '**HiWaifu可免费下载，含广告和应用内购买。** Google Play（美国区）单项价格为$1.99至$129.99。此前美国App Store页面在2026年10月17日显示：月度订阅$12.99、赛季通行证$29.99，另有Premium+、能量包（200个$1.99）及水晶和钻石礼包；页面称Premium去除广告并提供无限消息能量。',
          '**该应用面向成年人。** Google Play在美国将其评为“Mature 17+”（德国和巴西为18岁），并注明用户可互动。此前App Store页面评级为18+，并标注色情内容或裸露。',
          '**隐私声明是通用的应用声明。** 列出账户、社交登录、设备、使用和位置数据，写明服务商为Google Cloud Platform和Firebase，并列出广告与分析合作方，包括Pollfish问卷SDK。',
          '**Google Play的数据安全信息由开发者自行申报。** 其中称设备ID、应用操作、已安装应用和精确位置等数据可能被共享，姓名、邮箱、照片和性取向可能被收集；传输过程加密，可申请删除数据。PromptQuorum未检查网络流量。另外，[Exodus Privacy报告](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/)对Android 3.9.2版（2026年8月22日）的静态分析发现了30个跟踪器的代码特征和56项权限，包括摄像头和录音。该结果并不证明任何跟踪器实际运行过。',
        ],
      },
      notVerified: {
        id: 'not-verified',
        title: '我们无法核实的事项',
        content: ['**对关注本地AI的读者很重要的若干事项，在我们能读取的任何来源中都没有记载。**'],
        items: [
          'AI模型在哪里运行、是哪个模型：页面和隐私声明均未说明。同步记忆和社区角色等服务器端功能表明这是云服务。',
          '聊天内容是否用于训练模型、存储在何处：隐私声明未提及聊天内容或AI。',
          '离线使用：页面未列出任何离线模式。',
          '官方网站写了什么、是否有网页版：网站拦截了我们的访问。',
          'iPhone版页面为何消失、是否会恢复：未找到官方声明。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'HiWaifu与替代方案对比',
        columns: ['应用', '平台', '价格与许可证', 'AI运行位置', '主要区别'],
        rows: [
          {
            '应用': 'HiWaifu',
            '平台': 'Android',
            '价格与许可证': '免费增值，闭源',
            'AI运行位置': '未说明；有服务器端功能',
            '主要区别': '规模庞大的现成角色库；年龄分级为17+或18+，视国家而定',
          },
          {
            '应用': '[TokForge](/zh/power-local-llm/tokforge-review)',
            '平台': 'Android',
            '价格与许可证': '免费，专有',
            'AI运行位置': '设备端',
            '主要区别': '离线角色扮演角色、图像生成和语音',
          },
          {
            '应用': '[RisuAI](/zh/power-local-llm/risuai-review)',
            '平台': '网页、桌面、移动',
            '价格与许可证': '免费，GPL 3.0',
            'AI运行位置': '你选择的后端',
            '主要区别': '支持角色卡的开源角色扮演前端',
          },
          {
            '应用': '[Agnai](/zh/power-local-llm/agnai-review)',
            '平台': '网页',
            '价格与许可证': '免费，AGPL-3.0',
            'AI运行位置': '你选择的后端',
            '主要区别': '支持角色卡的开源网页前端',
          },
        ],
        note: '第三方应用的平台、价格和功能经常变化。决定前请查看各应用自己的页面。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合使用HiWaifu的人',
        items: [
          '**想立刻与角色聊天的成年人。** 无需任何设置。',
          '**看重记忆和Lorebook的故事创作者。** 两者都是核心功能。',
          '**不适合需要离线使用或设备端隐私的人。** 可在Android上试用[TokForge](/zh/power-local-llm/tokforge-review)，或搭配本地后端使用[RisuAI](/zh/power-local-llm/risuai-review)。',
          '**目前不适合iPhone或iPad用户。** App Store页面已消失。',
          '**未满18岁者不适用。** Google Play在美国评为“Mature 17+”，部分国家为18岁。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'HiWaifu有登录页面、网站或网页版吗？',
            a: '该应用需要账户：隐私声明提到账户数据和Google登录。Google Play将[hiwaifu.com](https://www.hiwaifu.com)列为网站。我们访问时遇到机器人验证，因此无法确认网页版或网页登录页面。',
          },
          {
            q: '“Hi Waifu”和HiWaifu是同一个应用吗？',
            a: '是的，搜索“Hi Waifu”指的就是HiWaifu。它在Google Play上的包名是com.hiwaifu.app。安装名称相近的应用前请核对。',
          },
          {
            q: 'HiWaifu能在Android、iPhone或Mac上运行吗？',
            a: '支持Android 7.0及以上，通过Google Play安装。此前同时覆盖Apple芯片Mac和visionOS的iPhone和iPad版页面，已不在App Store。',
          },
          {
            q: '可以离线使用HiWaifu，或接入自己的本地模型吗？',
            a: '页面未列出离线模式或本地模型选项。如需本地角色扮演，请参阅上方对比中的开源前端。',
          },
          {
            q: '为什么发行者名称显示不同？',
            a: 'Google Play显示TOKENIX，而所链接的隐私声明写的是香港LANGUAGE POWER MEDIA LIMITED，即此前iPhone版的发行者。页面没有说明两者关系。',
          },
          {
            q: '为什么iPhone上下载不了HiWaifu？',
            a: 'App Store已不再提供该应用，我们也没有找到官方说明。其他网站的非官方IPA文件来源无法核实，请避免安装。Android用户可在Google Play获取。',
          },
          {
            q: 'HiWaifu是宕机还是停运了？',
            a: '我们没有找到停运公告。Google Play页面在线，显示2026年11月16日有更新；消失的是iPhone和iPad版页面。PromptQuorum未测试服务器是否正常响应。如需了解当前状态，可查看Google Play页面列出的开发者[Reddit社区](https://www.reddit.com/r/Hi_Waifu_chatbot_app/)和[Discord服务器](https://discord.gg/QtZfWvSyh4)。',
          },
          {
            q: 'HiWaifu免费吗？消息是无限的吗？',
            a: '下载免费，但有广告，并出售$1.99至$129.99的项目（美国Google Play）。消息消耗能量；此前iPhone页面将无限能量列为Premium功能。付费前请查看应用内条款。',
          },
          {
            q: 'HiWaifu安全吗？',
            a: '它是一款带广告的成人向云端应用。Google Play数据安全信息显示，精确位置和设备ID等数据可能被共享。请勿在聊天中输入隐私或可识别身份的信息，并检查应用权限。',
          },
          {
            q: '别人能看到我的HiWaifu聊天吗？',
            a: '隐私声明没有说明谁能读取聊天、文本保存多久、是否用于训练模型，也没有描述端到端加密。请按运营方可以读取来对待。声明称注销账户后账户会被停用或删除，但部分数据可能出于防欺诈等原因保留。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '从页面描述看，HiWaifu适合想在Android手机上使用大量角色，并看重长期记忆、Lorebook和群聊的成年人。',
          '对于离线使用或设备端隐私，它不是合适的工具。此类需求请先试用[TokForge](/zh/power-local-llm/tokforge-review)，或[RisuAI](/zh/power-local-llm/risuai-review)这类自托管前端。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Google Play上的HiWaifu](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=zh_CN) — 版本、更新日期、功能、价格区间、年龄分级和数据安全。',
          'Apple App Store页面（ID 6447806780，2026年10月17日时的内容，现已下线） — 此前的iPhone版、价格和年龄分级。',
          '[com.hiwaifu.app的Exodus Privacy报告](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) — 3.9.2版中发现的跟踪器和权限。',
          '[HiWaifu隐私声明](https://www.hiwaifu.com/privacy.html) — 收集的数据和点名的服务提供方。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[TokForge评测](/zh/power-local-llm/tokforge-review) — 带角色扮演角色和图像生成的离线Android聊天应用。',
          '[RisuAI评测](/zh/power-local-llm/risuai-review) — 适用于网页、桌面和移动端的开源角色扮演前端。',
          '[Agnai评测](/zh/power-local-llm/agnai-review) — 支持角色卡的开源网页角色扮演前端。',
          '[SillyTavern、Agnai与RisuAI对比](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 三款角色扮演前端的对比。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-17',
    theme: 'Creative & Roleplay',
    heroImage: '/images/hiwaifu-review-hero-es.webp',
    title: 'Reseña de HiWaifu: chat con personajes IA en Android y estado en iPhone',
    seoTitle: 'Hi Waifu 2026: qué es, seguridad, Android y iPhone',
    intro:
      'HiWaifu (Hi Waifu) es una app de rol y chat con IA, con una biblioteca comunitaria de personajes, disponible para Android en Google Play; su ficha para iPhone y iPad ya no está en la App Store. Esta reseña explica qué documentan las fichas y el aviso de privacidad, qué queda sin aclarar y cómo se compara con herramientas de rol locales o autoalojadas.',
    metaDescription:
      'Hi Waifu (HiWaifu) es una app freemium de chat con personajes de IA en Google Play; la ficha de iPhone ya no está. Seguridad, precio y alternativas.',
    twitterDescription:
      'Reseña de HiWaifu: app Android freemium de chat con personajes de IA. Estado en iPhone, funciones, precios, edad mínima, privacidad y alternativas locales.',
    audience:
      'Personas que comparan apps de chat con personajes de IA y quieren saber dónde se puede instalar HiWaifu, si funciona en la nube o en local, cuánto cuesta y qué dice su aviso de privacidad.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de HiWaifu',
    targetKeywords: [
      'reseña hiwaifu',
      'hiwaifu app',
      'hiwaifu chat de personajes ia',
      'hiwaifu ios',
      'chat de personajes ia iphone',
      'app de rol con ia iphone',
      'hiwaifu privacidad',
      'alternativas a hiwaifu',
      'que es hi waifu',
      'hi waifu es seguro',
      'hiwaifu android',
      'hi waifu app store',
    ],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad', 'Apple silicon', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**HiWaifu (Hi Waifu) es una app freemium de código cerrado para chatear con personajes de IA, disponible para Android en Google Play, mientras que su ficha para iPhone y iPad ya no está en la App Store.** Parece un servicio en la nube, no local: ni la ficha ni el aviso de privacidad indican dónde se ejecuta el modelo.',
    quickAnswerTop: {
      es: {
        question: '¿Es HiWaifu una app de IA local y merece la pena para el rol con personajes?',
        answer:
          'Vale la pena si quieres una gran biblioteca de personajes lista para usar en un móvil Android y aceptas una app en la nube con anuncios y compras opcionales. No sirve si necesitas uso sin conexión, privacidad en el dispositivo o una app para iPhone.',
        bullets: [
          'Miles de personajes creados por la comunidad: anime, fantasía, romance, terror y vida cotidiana.',
          'Memoria a largo plazo, lorebooks, imágenes de escena y chats grupales de hasta 10 personajes.',
          'Herramientas para crear tus propios personajes y mantenerlos privados o compartirlos.',
          'Quince idiomas de interfaz, con traducción automática de los chats.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Cómo obtener HiWaifu', anchor: 'get-it' },
      { label: 'Qué es HiWaifu', anchor: 'what-is-hiwaifu' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Precios, edad mínima y privacidad', anchor: 'privacy' },
      { label: 'Lo que no pudimos verificar', anchor: 'not-verified' },
      { label: 'HiWaifu frente a las alternativas', anchor: 'vs-alternatives' },
      { label: 'Para quién es HiWaifu', anchor: 'who-should-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'HiWaifu es una app freemium para chatear y hacer rol con personajes de IA; Google Play la muestra con el nombre de editor TOKENIX y su aviso de privacidad nombra a la empresa de Hong Kong Language Power Media Limited.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en ella como una red social de personajes de IA: eliges o creas un personaje, la app guarda memoria de tu historia y el trabajo pesado parece hacerse en sus servidores.',
          },
        ],
        items: [
          'Versión actual para Android: 3.11.0, actualizada el 16 de noviembre de 2026, según la [ficha de Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=es).',
          'Precio: descarga gratuita, con anuncios y compras dentro de la app de 2,09 € a 144,99 € por artículo en Google Play (España, a 12 de diciembre de 2026).',
          'Plataforma: Android 7.0 o posterior. La app para iPhone y iPad ya no figura en la App Store.',
          'Apertura: código cerrado; no se encontró repositorio público.',
          'Edad mínima: «Mature 17+» en Google Play en EE. UU.; la antigua ficha de la App Store marcaba 18+.',
        ],
        callouts: [
          { type: 'warning', text: 'La versión para iPhone y iPad no está disponible en la App Store: la ficha no devuelve resultados desde al menos el 3 de noviembre de 2026, y el 12 de diciembre de 2026 faltaba en 11 tiendas nacionales. No hemos encontrado una explicación oficial. La app de Android figura en Google Play.' },
        ],
      },
      getItHiwaifu: {
        id: 'get-it',
        title: 'Cómo obtener HiWaifu',
        content: [
          '**HiWaifu se distribuye actualmente para Android a través de Google Play.** La descarga es gratuita, con anuncios y compras dentro de la app.',
        ],
        columns: ['Canal', 'Dónde conseguirla'],
        rows: [
          {
            'Canal': 'Google Play',
            'Dónde conseguirla': '[HiWaifu en Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=es)',
          },
          {
            'Canal': 'Sitio web',
            'Dónde conseguirla': '[hiwaifu.com](https://www.hiwaifu.com)',
          },
          {
            'Canal': 'Política de privacidad',
            'Dónde conseguirla': '[Aviso de privacidad de HiWaifu](https://www.hiwaifu.com/privacy.html)',
          },
        ],
        note: 'El sitio oficial respondió a nuestra petición con una comprobación antibots, por lo que no se leyó su contenido. La antigua ficha de iPhone (ID 6447806780) ya no se abre y no se enlaza.',
      },
      whatIsHiwaifu: {
        id: 'what-is-hiwaifu',
        title: 'Qué es HiWaifu',
        content: [
          '**HiWaifu es una app de chat y rol centrada en una biblioteca compartida de personajes de IA creados por usuarios.** La ficha de Google Play habla de miles de personajes y respuestas maquetadas como una novela, con narración, diálogos entre comillas y, en los personajes de aventura, un panel de estado con ubicación, energía y avance de la misión.',
          'Google Play muestra a TOKENIX como editor y enlaza hiwaifu.com y su aviso de privacidad, que nombra a LANGUAGE POWER MEDIA LIMITED, de Hong Kong. Esa empresa publicaba también la antigua app de iPhone, cuyo historial empezó en abril de 2023.',
          'Esta reseña se basa en la ficha de Google Play, la ficha de la App Store tal como estaba el 17 de octubre de 2026 y el aviso de privacidad. PromptQuorum no ha probado HiWaifu, así que aquí no se valoran la calidad de las respuestas, la velocidad ni la moderación.',
        ],
      },
      features: {
        id: 'features',
        title: 'Funciones',
        content: [
          '**Los puntos destacados son la memoria, las herramientas para crear mundos y un gran catálogo de personajes.** Todo lo siguiente procede de las descripciones de tienda del desarrollador.',
        ],
        items: [
          '**Memoria a largo plazo.** La app recuerda los detalles que mencionas, de modo que un personaje puede preguntar por ellos días después.',
          '**Lorebooks y escenarios.** Las entradas de creación de mundos y las imágenes de escenario se añadieron en las versiones 3.10.0 y 3.10.1.',
          '**Imágenes de escena.** Las imágenes están ligadas al ambiente de la escena.',
          '**Chats grupales.** Hasta 10 personajes pueden compartir una conversación.',
          '**Creación de personajes.** Puedes crear personajes y publicarlos o quedártelos para ti.',
          '**Descubrimiento.** Las listas de destacados y clasificaciones muestran con quién chatean otros, y un feed de vídeos cortos abre el chat de un personaje que te guste.',
          '**Voces y personas.** Puedes elegir o grabar la voz de un personaje, cambiar tu propia persona entre historias y poner fondos de chat personalizados.',
          '**Idiomas.** La app está disponible en 15 idiomas, con traducción automática de los chats.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Precios, edad mínima y privacidad',
        content: [
          '**HiWaifu se descarga gratis, con anuncios y compras dentro de la app.** A 12 de diciembre de 2026, Google Play (España) muestra artículos de 2,09 € a 144,99 €. En la antigua ficha de la App Store de España, a 17 de octubre de 2026, el plan mensual costaba 14,99 € y el pase de temporada 34,99 €, con un nivel Premium+, paquetes de energía (200 por 1,99 €) y paquetes de cristales y diamantes; se decía que Premium quitaba los anuncios y daba energía de mensajes ilimitada.',
          '**La app es para adultos.** Google Play la clasifica «Mature 17+» en EE. UU. (18 en Alemania y Brasil) y avisa de que los usuarios interactúan. La antigua ficha de la App Store la marcaba 18+ y señalaba contenido sexual o desnudos.',
          '**El aviso de privacidad es genérico para la app.** Enumera datos de cuenta, de inicio de sesión social, del dispositivo, de uso y de ubicación, nombra a Google Cloud Platform y Firebase como proveedores y a socios de publicidad y analítica, entre ellos un SDK de encuestas de Pollfish.',
          '**La sección de seguridad de los datos de Google Play la declara el desarrollador.** Según ella, datos como identificadores del dispositivo, interacciones, apps instaladas y ubicación precisa pueden compartirse, y pueden recogerse nombre, correo, fotos y orientación sexual. Los datos se cifran en tránsito y se puede pedir su eliminación. PromptQuorum no ha inspeccionado el tráfico de red. Aparte, un [informe de Exodus Privacy](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) sobre la versión 3.9.2 de Android (22 de agosto de 2026) detectó firmas de 30 rastreadores y 56 permisos, entre ellos cámara y grabación de audio. Ese análisis estático no prueba que algún rastreador estuviera activo.',
        ],
      },
      notVerified: {
        id: 'not-verified',
        title: 'Lo que no pudimos verificar',
        content: ['**Varios puntos importantes para quien busca IA local no están documentados en ninguna fuente que pudimos leer.**'],
        items: [
          'Dónde se ejecuta el modelo de IA y de qué modelo se trata: ni la ficha ni el aviso de privacidad lo dicen. Las funciones del lado del servidor, como la memoria sincronizada y los personajes de la comunidad, apuntan a un servicio en la nube.',
          'Si los chats se usan para entrenar modelos y dónde se almacenan: el aviso de privacidad no menciona el contenido de los chats ni la IA.',
          'Uso sin conexión: no se indica ningún modo sin conexión.',
          'Qué dice el sitio oficial y si hay versión para navegador: el sitio bloqueó nuestra petición.',
          'Por qué desapareció la ficha de iPhone y si volverá: no hemos encontrado ninguna declaración oficial.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'HiWaifu frente a las alternativas',
        columns: ['App', 'Plataformas', 'Precio y licencia', 'Dónde corre la IA', 'Diferencia clave'],
        rows: [
          {
            'App': 'HiWaifu',
            'Plataformas': 'Android',
            'Precio y licencia': 'Freemium, código cerrado',
            'Dónde corre la IA': 'No se indica; funciones de servidor',
            'Diferencia clave': 'Enorme biblioteca de personajes hechos; clasificación 17+ o 18+ según el país',
          },
          {
            'App': '[TokForge](/es/power-local-llm/tokforge-review)',
            'Plataformas': 'Android',
            'Precio y licencia': 'Gratis, propietaria',
            'Dónde corre la IA': 'En el dispositivo',
            'Diferencia clave': 'Personajes de rol sin conexión, imágenes y voz',
          },
          {
            'App': '[RisuAI](/es/power-local-llm/risuai-review)',
            'Plataformas': 'Web, escritorio, móvil',
            'Precio y licencia': 'Gratis, GPL 3.0',
            'Dónde corre la IA': 'El backend que elijas',
            'Diferencia clave': 'Interfaz de rol de código abierto con tarjetas de personaje',
          },
          {
            'App': '[Agnai](/es/power-local-llm/agnai-review)',
            'Plataformas': 'Web',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Dónde corre la IA': 'El backend que elijas',
            'Diferencia clave': 'Interfaz web de código abierto con tarjetas de personaje',
          },
        ],
        note: 'Las plataformas, los precios y las funciones de las apps de terceros cambian con frecuencia. Consulta la página de cada app antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es HiWaifu',
        items: [
          '**Adultos que quieren chatear con personajes de inmediato.** No hay que configurar nada.',
          '**Narradores que valoran la memoria y los lorebooks.** Ambos son funciones centrales.',
          '**No es para quien necesite uso sin conexión o privacidad en el dispositivo.** Prueba [TokForge](/es/power-local-llm/tokforge-review) en Android o [RisuAI](/es/power-local-llm/risuai-review) con un backend local.',
          '**Por ahora no es para usuarios de iPhone o iPad.** La ficha de la App Store ha desaparecido.',
          '**No es para menores de 18.** Google Play la clasifica «Mature 17+» (18 en algunos países).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Hay inicio de sesión, sitio web o versión web de HiWaifu?',
            a: 'La app funciona con cuenta: el aviso de privacidad menciona datos de cuenta y el inicio de sesión con Google. Google Play indica [hiwaifu.com](https://www.hiwaifu.com) como sitio web. Nuestra petición a ese sitio topó con una comprobación antibots, así que no pudimos confirmar una versión para navegador ni una página de acceso.',
          },
          {
            q: '¿«Hi Waifu» es la misma app que HiWaifu?',
            a: 'Sí, las búsquedas de «Hi Waifu» se refieren a HiWaifu. En Google Play su nombre de paquete es com.hiwaifu.app. Compruébalo antes de instalar apps parecidas.',
          },
          {
            q: '¿Funciona HiWaifu en Android, iPhone o Mac?',
            a: 'En Android 7.0 o posterior, a través de Google Play. La ficha de iPhone y iPad, que también cubría los Mac con chip de Apple y visionOS, ya no está en la App Store.',
          },
          {
            q: '¿Puedo usar HiWaifu sin conexión o con mi propio modelo local?',
            a: 'No se indica ningún modo sin conexión ni opción de modelo local. Para rol en local, consulta las interfaces de código abierto de la comparativa anterior.',
          },
          {
            q: '¿Por qué la app aparece con nombres de editor distintos?',
            a: 'Google Play muestra TOKENIX, pero el aviso de privacidad enlazado nombra a LANGUAGE POWER MEDIA LIMITED, de Hong Kong, editor de la antigua app de iPhone. Las fichas no explican la relación.',
          },
          {
            q: '¿Por qué no puedo descargar Hi Waifu en iPhone?',
            a: 'La App Store ya no ofrece la app y no hemos encontrado una explicación oficial. Evita archivos IPA no oficiales de otras webs, porque no se puede comprobar su origen. En Android se puede obtener en Google Play.',
          },
          {
            q: '¿Se ha caído o ha cerrado HiWaifu?',
            a: 'No hemos encontrado ningún aviso de cierre. La ficha de Google Play está en línea y muestra una actualización del 16 de noviembre de 2026; lo que desapareció es la ficha de iPhone y iPad. PromptQuorum no ha comprobado si los servidores responden. Para saber el estado actual, la ficha de Google Play remite a la [comunidad de Reddit](https://www.reddit.com/r/Hi_Waifu_chatbot_app/) y al [servidor de Discord](https://discord.gg/QtZfWvSyh4) del desarrollador.',
          },
          {
            q: '¿Es gratis Hi Waifu y tiene mensajes ilimitados?',
            a: 'La descarga es gratuita, pero muestra anuncios y vende artículos de 2,09 € a 144,99 € (Google Play de España, 12 de diciembre de 2026). Los mensajes gastan energía; la antigua ficha de iPhone presentaba la energía ilimitada como función Premium. Revisa las condiciones en la app antes de pagar.',
          },
          {
            q: '¿Es seguro Hi Waifu o es peligroso?',
            a: 'Es una app en la nube para adultos, con anuncios. La sección de seguridad de los datos de Google Play indica que pueden compartirse datos como la ubicación precisa y los identificadores del dispositivo. No escribas datos privados o identificativos en los chats y revisa los permisos.',
          },
          {
            q: '¿Pueden ver mis conversaciones en Hi Waifu?',
            a: 'El aviso de privacidad no dice quién puede leer los chats, cuánto tiempo se guarda el texto ni si se usa para entrenar modelos, y no describe cifrado de extremo a extremo. Da por hecho que el operador puede leerlos. Indica que al cerrar la cuenta se desactiva o elimina, aunque algunos datos pueden conservarse, por ejemplo para prevenir fraudes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Sobre el papel, HiWaifu encaja con adultos que quieren en Android un gran catálogo de personajes con memoria a largo plazo, lorebooks y chats grupales.',
          'No es la herramienta adecuada para el uso sin conexión o la privacidad en el dispositivo. Para eso, empieza por [TokForge](/es/power-local-llm/tokforge-review) o por una interfaz autoalojada como [RisuAI](/es/power-local-llm/risuai-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[HiWaifu en Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=es) — versión, fecha de actualización, funciones, rango de precios, edad mínima y seguridad de los datos.',
          'Ficha de la App Store de Apple, ID 6447806780, tal como estaba el 17 de octubre de 2026 (ya no está en línea) — antigua versión para iPhone, precios y edad mínima.',
          '[Informe de Exodus Privacy sobre com.hiwaifu.app](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) — rastreadores y permisos detectados en la versión 3.9.2.',
          '[Aviso de privacidad de HiWaifu](https://www.hiwaifu.com/privacy.html) — datos recopilados y proveedores nombrados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de TokForge](/es/power-local-llm/tokforge-review) — chat sin conexión para Android con personajes de rol y generación de imágenes.',
          '[Reseña de RisuAI](/es/power-local-llm/risuai-review) — una interfaz de rol de código abierto para web, escritorio y móvil.',
          '[Reseña de Agnai](/es/power-local-llm/agnai-review) — una interfaz web de rol de código abierto con tarjetas de personaje.',
          '[SillyTavern, Agnai y RisuAI comparados](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — tres interfaces de rol comparadas.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-17',
    theme: 'Creative & Roleplay',
    heroImage: '/images/hiwaifu-review-hero-pt.webp',
    title: 'Análise do HiWaifu: chat de IA no Android e a situação no iPhone',
    seoTitle: 'Análise do HiWaifu 2026: Android, iPhone e segurança',
    intro:
      'O HiWaifu é um app de roleplay e chat com IA, com uma biblioteca de personagens da comunidade, disponível para Android no Google Play; a página para iPhone e iPad não está mais na App Store. Esta análise mostra o que as páginas das lojas e o aviso de privacidade documentam, o que continua incerto e como o app se compara a ferramentas de roleplay locais e auto-hospedadas.',
    metaDescription:
      'HiWaifu (Hi Waifu) é um app freemium de chat com personagens de IA no Google Play; a página do iPhone saiu do ar. Login, preço, segurança e opções.',
    twitterDescription:
      'Análise do HiWaifu: app Android freemium de chat com personagens de IA. Situação no iPhone, recursos, preços, faixa etária, privacidade e alternativas locais.',
    audience:
      'Pessoas que comparam apps de chat com personagens de IA e querem saber onde instalar o HiWaifu, se ele roda na nuvem ou localmente, quanto custa e o que o aviso de privacidade diz e não diz.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do HiWaifu',
    targetKeywords: [
      'hiwaifu análise',
      'hiwaifu app',
      'hiwaifu chat de personagens ia',
      'hiwaifu ios',
      'chat de personagens ia iphone',
      'app de roleplay com ia iphone',
      'hiwaifu privacidade',
      'alternativas ao hiwaifu',
      'hiwaifu caiu',
      'hiwaifu android',
      'hiwaifu é seguro',
    ],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad', 'Apple silicon', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**O HiWaifu é um app freemium de código fechado para conversar com personagens de IA, disponível para Android no Google Play, enquanto a página para iPhone e iPad não está mais na App Store.** Parece ser um serviço na nuvem, não local: nem a página da loja nem o aviso de privacidade informam onde o modelo é executado.',
    quickAnswerTop: {
      pt: {
        question: 'O HiWaifu é um app de IA local e vale a pena para roleplay com personagens?',
        answer:
          'Vale testar se você quer uma grande biblioteca de personagens pronta em um celular Android e aceita um app na nuvem com anúncios e compras opcionais. Não serve se você precisa de uso offline, privacidade no aparelho ou um app para iPhone.',
        bullets: [
          'Milhares de personagens criados pela comunidade: anime, fantasia, romance, terror e cotidiano.',
          'Memória de longo prazo, lorebooks, imagens de cena e chats em grupo com até 10 personagens.',
          'Ferramentas para criar seus próprios personagens e mantê-los privados ou compartilhá-los.',
          'Quinze idiomas de interface, com tradução automática dos chats.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'Como obter o HiWaifu', anchor: 'get-it' },
      { label: 'O que é o HiWaifu', anchor: 'what-is-hiwaifu' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Preços, faixa etária e privacidade', anchor: 'privacy' },
      { label: 'O que não conseguimos verificar', anchor: 'not-verified' },
      { label: 'HiWaifu x alternativas', anchor: 'vs-alternatives' },
      { label: 'Para quem é o HiWaifu', anchor: 'who-should-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O HiWaifu é um app freemium de chat e roleplay com personagens de IA; o Google Play o mostra com o nome de editor TOKENIX, e o aviso de privacidade cita a empresa de Hong Kong Language Power Media Limited.',
          },
          {
            type: 'plain-terms',
            text: 'Pense nele como uma rede social de personagens de IA: você escolhe ou cria um personagem, o app guarda a memória da sua história e o trabalho pesado parece ser feito em seus servidores.',
          },
        ],
        items: [
          'Versão atual para Android: 3.11.0, atualizada em 16 de novembro de 2026, segundo a [página no Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=pt_BR).',
          'Preço: download gratuito, com anúncios e compras no app de R$ 4,99 a R$ 659,99 por item no Google Play (Brasil, em 12 de dezembro de 2026).',
          'Plataforma: Android 7.0 ou posterior. O app para iPhone e iPad não aparece mais na App Store.',
          'Abertura: código fechado; nenhum repositório público foi encontrado.',
          'Faixa etária: 18 anos no Google Play do Brasil; a antiga página da App Store também indicava 18+.',
        ],
        callouts: [
          { type: 'warning', text: 'A versão para iPhone e iPad não está disponível na App Store: a página não retorna resultado desde pelo menos 3 de novembro de 2026, e em 12 de dezembro de 2026 ela faltava em 11 lojas nacionais. Não encontramos explicação oficial. O app para Android está listado no Google Play.' },
        ],
      },
      getItHiwaifu: {
        id: 'get-it',
        title: 'Como obter o HiWaifu',
        content: [
          '**O HiWaifu é distribuído atualmente para Android pelo Google Play.** O download é gratuito, com anúncios e compras no app.',
        ],
        columns: ['Canal', 'Onde obter'],
        rows: [
          {
            'Canal': 'Google Play',
            'Onde obter': '[HiWaifu no Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=pt_BR)',
          },
          {
            'Canal': 'Site',
            'Onde obter': '[hiwaifu.com](https://www.hiwaifu.com)',
          },
          {
            'Canal': 'Política de privacidade',
            'Onde obter': '[Aviso de privacidade do HiWaifu](https://www.hiwaifu.com/privacy.html)',
          },
        ],
        note: 'O site oficial respondeu ao nosso pedido com uma verificação contra robôs, por isso seu conteúdo não foi lido. A antiga página do iPhone (ID 6447806780) não abre mais e não é linkada.',
      },
      whatIsHiwaifu: {
        id: 'what-is-hiwaifu',
        title: 'O que é o HiWaifu',
        content: [
          '**O HiWaifu é um app de chat e roleplay centrado em uma biblioteca compartilhada de personagens de IA criados por usuários.** A página no Google Play fala em milhares de personagens e respostas organizadas como um romance, com narração, diálogos entre aspas e, em personagens de aventura, um painel de status com localização, vigor e progresso da missão.',
          'O Google Play mostra a TOKENIX como editora e traz links para hiwaifu.com e para o aviso de privacidade, que cita a LANGUAGE POWER MEDIA LIMITED, de Hong Kong. Essa empresa também publicava o antigo app para iPhone, cujo histórico começou em abril de 2023.',
          'Esta análise se baseia na página do Google Play, na página da App Store como estava em 17 de outubro de 2026 e no aviso de privacidade. A PromptQuorum não testou o HiWaifu, portanto qualidade das respostas, velocidade e moderação não são avaliadas aqui.',
        ],
      },
      features: {
        id: 'features',
        title: 'Recursos',
        content: [
          '**Os destaques anunciados são memória, ferramentas de criação de mundos e um grande catálogo de personagens.** Tudo a seguir vem das descrições de loja do desenvolvedor.',
        ],
        items: [
          '**Memória de longo prazo.** O app lembra detalhes que você menciona, então um personagem pode perguntar sobre eles dias depois.',
          '**Lorebooks e cenários.** Entradas de criação de mundo e imagens de cenário foram adicionadas nas versões 3.10.0 e 3.10.1.',
          '**Imagens de cena.** As imagens acompanham o clima da cena.',
          '**Chats em grupo.** Até 10 personagens podem participar da mesma conversa.',
          '**Criação de personagens.** Você pode criar personagens e publicá-los ou mantê-los só para você.',
          '**Descoberta.** Listas de destaques e rankings mostram com quem outras pessoas estão conversando, e um feed de vídeos curtos abre o chat de um personagem de que você gostou.',
          '**Vozes e personas.** Você pode escolher ou gravar a voz de um personagem, trocar sua própria persona entre histórias e definir fundos de chat.',
          '**Idiomas.** O app está disponível em 15 idiomas, com tradução automática dos chats.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Preços, faixa etária e privacidade',
        content: [
          '**O HiWaifu pode ser baixado de graça, com anúncios e compras no app.** Em 12 de dezembro de 2026, o Google Play (Brasil) mostra itens de R$ 4,99 a R$ 659,99. Na antiga página da App Store brasileira, em 17 de outubro de 2026, o plano mensal custava R$ 39,90 e o passe de temporada R$ 49,90, com um nível Premium+, pacotes de energia (200 por R$ 12,90) e de cristais e diamantes; o Premium era descrito como sem anúncios e com energia de mensagens ilimitada.',
          '**O app é para adultos.** O Google Play o classifica como 18 anos no Brasil (Mature 17+ nos EUA) e informa que os usuários interagem. A antiga página da App Store indicava 18+ e sinalizava conteúdo sexual ou nudez.',
          '**O aviso de privacidade é genérico.** Ele lista dados de conta, de login social, do aparelho, de uso e de localização, cita Google Cloud Platform e Firebase como provedores e parceiros de publicidade e análise, entre eles um SDK de pesquisas da Pollfish.',
          '**A seção de segurança dos dados do Google Play é declarada pelo desenvolvedor.** Segundo ela, dados como identificadores do aparelho, interações, apps instalados e localização precisa podem ser compartilhados, e nome, e-mail, fotos e orientação sexual podem ser coletados. Os dados são criptografados em trânsito e é possível pedir a exclusão. A PromptQuorum não inspecionou o tráfego de rede. Além disso, um [relatório do Exodus Privacy](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) sobre a versão 3.9.2 para Android (22 de agosto de 2026) encontrou assinaturas de 30 rastreadores e 56 permissões, incluindo câmera e gravação de áudio. Essa análise estática não prova que algum rastreador estava ativo.',
        ],
      },
      notVerified: {
        id: 'not-verified',
        title: 'O que não conseguimos verificar',
        content: ['**Vários pontos importantes para quem busca IA local não estão documentados em nenhuma fonte que conseguimos ler.**'],
        items: [
          'Onde o modelo de IA roda e qual é o modelo: nem a página nem o aviso de privacidade dizem. Recursos do lado do servidor, como memória sincronizada e personagens da comunidade, sugerem um serviço na nuvem.',
          'Se os chats são usados para treinar modelos e onde ficam armazenados: o aviso de privacidade não menciona o conteúdo dos chats nem IA.',
          'Uso offline: nenhum modo offline é informado.',
          'O que diz o site oficial e se há versão para navegador: o site bloqueou nosso pedido.',
          'Por que a página do iPhone sumiu e se vai voltar: não encontramos declaração oficial.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'HiWaifu x alternativas',
        columns: ['App', 'Plataformas', 'Preço e licença', 'Onde a IA roda', 'Diferença principal'],
        rows: [
          {
            'App': 'HiWaifu',
            'Plataformas': 'Android',
            'Preço e licença': 'Freemium, código fechado',
            'Onde a IA roda': 'Não informado; recursos de servidor',
            'Diferença principal': 'Enorme biblioteca de personagens prontos; classificação 17+ ou 18 anos, conforme o país',
          },
          {
            'App': '[TokForge](/pt/power-local-llm/tokforge-review)',
            'Plataformas': 'Android',
            'Preço e licença': 'Grátis, proprietário',
            'Onde a IA roda': 'No aparelho',
            'Diferença principal': 'Personagens de roleplay offline, imagens e voz',
          },
          {
            'App': '[RisuAI](/pt/power-local-llm/risuai-review)',
            'Plataformas': 'Web, desktop, mobile',
            'Preço e licença': 'Grátis, GPL 3.0',
            'Onde a IA roda': 'O backend que você escolher',
            'Diferença principal': 'Interface de roleplay de código aberto com cartões de personagem',
          },
          {
            'App': '[Agnai](/pt/power-local-llm/agnai-review)',
            'Plataformas': 'Web',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Onde a IA roda': 'O backend que você escolher',
            'Diferença principal': 'Interface web de código aberto com cartões de personagem',
          },
        ],
        note: 'Plataformas, preços e recursos de apps de terceiros mudam com frequência. Confira a página de cada app antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é o HiWaifu',
        items: [
          '**Adultos que querem conversar com personagens de imediato.** Não há nada para configurar.',
          '**Contadores de histórias que valorizam memória e lorebooks.** Ambos são recursos centrais.',
          '**Não é para quem precisa de uso offline ou privacidade no aparelho.** Experimente o [TokForge](/pt/power-local-llm/tokforge-review) no Android ou o [RisuAI](/pt/power-local-llm/risuai-review) com um backend local.',
          '**Por enquanto, não é para usuários de iPhone ou iPad.** A página na App Store sumiu.',
          '**Não é para menores de 18 anos.** No Brasil, o Google Play o classifica como 18 anos.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Há login, site ou versão web do HiWaifu?',
            a: 'O app funciona com conta: o aviso de privacidade menciona dados de conta e login com Google. O Google Play indica [hiwaifu.com](https://www.hiwaifu.com) como site. Nosso pedido a esse site caiu em uma verificação contra robôs, então não conseguimos confirmar uma versão para navegador nem uma página de login.',
          },
          {
            q: '"Hi Waifu" é o mesmo app que o HiWaifu?',
            a: 'Sim, buscas por "Hi Waifu" se referem ao HiWaifu. No Google Play, o nome de pacote é com.hiwaifu.app. Confira antes de instalar apps parecidos.',
          },
          {
            q: 'O HiWaifu funciona no Android, no iPhone ou no Mac?',
            a: 'No Android 7.0 ou posterior, pelo Google Play. A página de iPhone e iPad, que também incluía Macs com chip Apple e visionOS, não está mais na App Store.',
          },
          {
            q: 'Posso usar o HiWaifu offline ou com meu próprio modelo local?',
            a: 'Nenhum modo offline nem opção de modelo local é listado. Para roleplay local, veja as interfaces de código aberto na comparação acima.',
          },
          {
            q: 'Por que o app aparece com nomes de editor diferentes?',
            a: 'O Google Play mostra TOKENIX, mas o aviso de privacidade linkado cita a LANGUAGE POWER MEDIA LIMITED, de Hong Kong, editora do antigo app para iPhone. As páginas não explicam a relação.',
          },
          {
            q: 'Por que não consigo baixar o HiWaifu no iPhone?',
            a: 'A App Store não oferece mais o app e não encontramos explicação oficial. Evite arquivos IPA não oficiais de outros sites, pois a origem não pode ser verificada. No Android, o app está no Google Play.',
          },
          {
            q: 'O HiWaifu caiu, fechou ou saiu da Play Store?',
            a: 'Não encontramos aviso de encerramento. A página no Google Play está no ar e mostra atualização em 16 de novembro de 2026; o que sumiu foi a página de iPhone e iPad. A PromptQuorum não testou se os servidores respondem. Para o status atual, a página do Google Play indica a [comunidade no Reddit](https://www.reddit.com/r/Hi_Waifu_chatbot_app/) e o [servidor no Discord](https://discord.gg/QtZfWvSyh4) do desenvolvedor.',
          },
          {
            q: 'O HiWaifu é grátis e as mensagens são ilimitadas?',
            a: 'O download é grátis, mas há anúncios e itens à venda de R$ 4,99 a R$ 659,99 (Google Play do Brasil, 12 de dezembro de 2026). As mensagens usam energia; a antiga página do iPhone apresentava energia ilimitada como recurso Premium. Leia os termos no app antes de pagar.',
          },
          {
            q: 'O HiWaifu é seguro?',
            a: 'É um app na nuvem para adultos, com anúncios. A seção de segurança dos dados do Google Play diz que dados como localização precisa e identificadores do aparelho podem ser compartilhados. Não escreva informações privadas ou que identifiquem você nos chats e revise as permissões.',
          },
          {
            q: 'Outras pessoas podem ver meus chats no HiWaifu?',
            a: 'O aviso de privacidade não diz quem pode ler os chats, por quanto tempo o texto é guardado nem se ele treina modelos, e não descreve criptografia de ponta a ponta. Parta do princípio de que o operador pode lê-los. Ele diz que o encerramento da conta leva à desativação ou exclusão, mas alguns dados podem ser mantidos, por exemplo para evitar fraudes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'No papel, o HiWaifu serve para adultos que querem no Android um grande catálogo de personagens com memória de longo prazo, lorebooks e chats em grupo.',
          'Ele é a ferramenta errada para uso offline ou privacidade no aparelho. Para isso, comece pelo [TokForge](/pt/power-local-llm/tokforge-review) ou por uma interface auto-hospedada como o [RisuAI](/pt/power-local-llm/risuai-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[HiWaifu no Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=pt_BR) — versão, data de atualização, recursos, faixa de preços, classificação e segurança dos dados.',
          'Página da App Store da Apple, ID 6447806780, como estava em 17 de outubro de 2026 (fora do ar) — antiga versão para iPhone, preços e classificação.',
          '[Relatório do Exodus Privacy sobre com.hiwaifu.app](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) — rastreadores e permissões encontrados na versão 3.9.2.',
          '[Aviso de privacidade do HiWaifu](https://www.hiwaifu.com/privacy.html) — dados coletados e provedores citados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do TokForge](/pt/power-local-llm/tokforge-review) — chat offline para Android com personagens de roleplay e geração de imagens.',
          '[Análise do RisuAI](/pt/power-local-llm/risuai-review) — uma interface de roleplay de código aberto para web, desktop e mobile.',
          '[Análise do Agnai](/pt/power-local-llm/agnai-review) — uma interface web de roleplay de código aberto com cartões de personagem.',
          '[SillyTavern, Agnai e RisuAI comparados](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — três interfaces de roleplay comparadas.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-17',
    theme: 'Creative & Roleplay',
    heroImage: '/images/hiwaifu-review-hero-ar.webp',
    title: 'مراجعة HiWaifu: دردشة شخصيات AI على أندرويد ووضع نسخة آيفون',
    seoTitle: 'مراجعة HiWaifu 2026: أندرويد ووضع آيفون والأمان',
    intro:
      'HiWaifu تطبيق لعب أدوار ودردشة بالذكاء الاصطناعي مع مكتبة شخصيات من المجتمع، ومتاح لنظام Android على Google Play؛ أما صفحته لأجهزة iPhone وiPad فلم تعد موجودة في App Store. تعرض هذه المراجعة ما توثقه صفحات المتاجر وإشعار الخصوصية، وما يبقى غير واضح، وكيف يقارن بأدوات لعب الأدوار المحلية والمستضافة ذاتيًا.',
    metaDescription:
      'HiWaifu (Hi Waifu) تطبيق دردشة شخصيات بالذكاء الاصطناعي بنموذج freemium على Google Play، ونسخة آيفون لم تعد متاحة. الدخول والسعر والأمان والبدائل.',
    twitterDescription:
      'مراجعة HiWaifu: تطبيق أندرويد لدردشة الشخصيات بالذكاء الاصطناعي. وضع نسخة آيفون والميزات والأسعار والفئة العمرية والخصوصية والبدائل المحلية.',
    audience:
      'من يقارنون تطبيقات دردشة الشخصيات ويريدون معرفة أين يمكن تثبيت HiWaifu، وهل هو سحابي أم محلي، وكم يكلف، وما الذي يقوله إشعار الخصوصية.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة HiWaifu',
    targetKeywords: [
      'مراجعة hiwaifu',
      'تطبيق hiwaifu',
      'hiwaifu دردشة شخصيات ذكاء اصطناعي',
      'hiwaifu ios',
      'دردشة شخصيات ذكاء اصطناعي آيفون',
      'تطبيق لعب أدوار بالذكاء الاصطناعي آيفون',
      'خصوصية hiwaifu',
      'بدائل hiwaifu',
      'تطبيق hiwaifu أندرويد',
      'هل hiwaifu آمن',
    ],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad', 'Apple silicon', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**HiWaifu تطبيق مغلق المصدر بنموذج freemium للدردشة مع شخصيات الذكاء الاصطناعي، متاح لنظام Android على Google Play، بينما لم تعد صفحته لأجهزة iPhone وiPad في App Store.** ويبدو أنه خدمة سحابية لا محلية: لا صفحة المتجر ولا إشعار الخصوصية يذكران أين يعمل النموذج.',
    quickAnswerTop: {
      ar: {
        question: 'هل HiWaifu تطبيق ذكاء اصطناعي محلي، وهل يستحق التجربة للعب الأدوار مع الشخصيات؟',
        answer:
          'يستحق التجربة إذا أردت مكتبة كبيرة من الشخصيات الجاهزة على هاتف Android وقبلت تطبيقًا سحابيًا فيه إعلانات ومشتريات اختيارية. ولا يناسبك إذا احتجت إلى العمل دون إنترنت أو خصوصية على الجهاز أو تطبيق لآيفون.',
        bullets: [
          'آلاف الشخصيات من صنع المجتمع في الأنمي والخيال والرومانسية والرعب والحياة اليومية.',
          'ذاكرة طويلة المدى وLorebook وصور للمشاهد ودردشات جماعية حتى 10 شخصيات.',
          'أدوات لإنشاء شخصياتك الخاصة وإبقائها خاصة أو مشاركتها.',
          'خمس عشرة لغة للواجهة مع ترجمة تلقائية للدردشات.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'الحصول على HiWaifu', anchor: 'get-it' },
      { label: 'ما هو HiWaifu', anchor: 'what-is-hiwaifu' },
      { label: 'الميزات', anchor: 'features' },
      { label: 'الأسعار والفئة العمرية والخصوصية', anchor: 'privacy' },
      { label: 'ما لم نستطع التحقق منه', anchor: 'not-verified' },
      { label: 'HiWaifu مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'لمن يناسب HiWaifu', anchor: 'who-should-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'HiWaifu تطبيق freemium للدردشة ولعب الأدوار مع شخصيات الذكاء الاصطناعي؛ يعرضه Google Play باسم الناشر TOKENIX، ويذكر إشعار الخصوصية شركة Language Power Media Limited في هونغ كونغ.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّله تطبيقًا اجتماعيًا لشخصيات الذكاء الاصطناعي: تختار شخصية أو تنشئها، ويحتفظ التطبيق بذاكرة لقصتك، ويبدو أن العمل الثقيل يتم على خوادمه.',
          },
        ],
        items: [
          'إصدار Android الحالي: 3.11.0، وحُدّث في 16 نوفمبر 2026 وفق [صفحة Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=ar).',
          'السعر: التنزيل مجاني، مع إعلانات ومشتريات داخل التطبيق من $1.99 إلى $129.99 للعنصر على Google Play (متجر الولايات المتحدة).',
          'المنصة: Android 7.0 أو أحدث. تطبيق iPhone وiPad لم يعد مدرجًا في App Store.',
          'الانفتاح: مغلق المصدر، ولم يُعثر على مستودع عام.',
          'الفئة العمرية: «Mature 17+» على Google Play في الولايات المتحدة؛ وكانت صفحة App Store السابقة 18+.',
        ],
        callouts: [
          { type: 'warning', text: 'نسخة iPhone وiPad غير متاحة في App Store: لا تُظهر الصفحة نتيجة منذ 3 نوفمبر 2026 على الأقل، وفي 12 ديسمبر 2026 لم تكن موجودة في 11 متجرًا وطنيًا. لم نعثر على تفسير رسمي. تطبيق Android مدرج على Google Play.' },
        ],
      },
      getItHiwaifu: {
        id: 'get-it',
        title: 'الحصول على HiWaifu',
        content: [
          '**يوزَّع HiWaifu حاليًا لنظام Android عبر Google Play.** التنزيل مجاني مع إعلانات ومشتريات داخل التطبيق.',
        ],
        columns: ['القناة', 'رابط الحصول'],
        rows: [
          {
            'القناة': 'Google Play',
            'رابط الحصول': '[HiWaifu على Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=ar)',
          },
          {
            'القناة': 'الموقع',
            'رابط الحصول': '[hiwaifu.com](https://www.hiwaifu.com)',
          },
          {
            'القناة': 'سياسة الخصوصية',
            'رابط الحصول': '[إشعار خصوصية HiWaifu](https://www.hiwaifu.com/privacy.html)',
          },
        ],
        note: 'ردّ الموقع الرسمي على طلبنا بفحص مضاد للروبوتات، لذا لم نقرأ محتواه. صفحة iPhone السابقة (المعرّف 6447806780) لم تعد تفتح، ولذلك لا نضع رابطًا لها.',
      },
      whatIsHiwaifu: {
        id: 'what-is-hiwaifu',
        title: 'ما هو HiWaifu',
        content: [
          '**HiWaifu تطبيق دردشة ولعب أدوار يقوم على مكتبة مشتركة من شخصيات ينشئها المستخدمون.** تتحدث صفحة Google Play عن آلاف الشخصيات وردود منسقة كرواية، مع سرد وحوار بين علامتي اقتباس، ولوحة حالة لشخصيات المغامرة تعرض الموقع والقدرة على التحمل وتقدم المهمة.',
          'يعرض Google Play اسم TOKENIX ناشرًا، ويربط بموقع hiwaifu.com وإشعار الخصوصية الذي يذكر LANGUAGE POWER MEDIA LIMITED في هونغ كونغ. وقد نشرت هذه الشركة أيضًا تطبيق iPhone السابق الذي بدأ سجل إصداراته في أبريل 2023.',
          'تعتمد هذه المراجعة على صفحة Google Play، وصفحة App Store كما كانت في 17 أكتوبر 2026، وإشعار الخصوصية. لم تختبر PromptQuorum تطبيق HiWaifu، لذا لا نقيّم هنا جودة الردود أو السرعة أو الإشراف على المحتوى.',
        ],
      },
      features: {
        id: 'features',
        title: 'الميزات',
        content: [
          '**أبرز ما تعرضه الصفحات: الذاكرة وأدوات بناء العوالم ومكتبة كبيرة من الشخصيات.** كل ما يلي مأخوذ من أوصاف المطوّر في المتاجر.',
        ],
        items: [
          '**ذاكرة طويلة المدى.** يتذكر التطبيق التفاصيل التي تذكرها، فقد تسأل الشخصية عنها بعد أيام.',
          '**Lorebook والسيناريوهات.** أُضيفت مدخلات بناء العالم وصور السيناريو في الإصدارين 3.10.0 و3.10.1.',
          '**صور المشاهد.** ترتبط الصور بأجواء المشهد.',
          '**دردشات جماعية.** يمكن لما يصل إلى 10 شخصيات المشاركة في محادثة واحدة.',
          '**إنشاء الشخصيات.** يمكنك إنشاء شخصيات ونشرها أو إبقاؤها لنفسك.',
          '**الاكتشاف.** قوائم المميّزة والترتيب تُظهر مع من يدردش الآخرون، ويفتح موجز مقاطع الفيديو القصيرة دردشة شخصية أعجبتك.',
          '**الأصوات والشخصيات الخاصة بك.** يمكنك اختيار صوت للشخصية أو تسجيله، وتبديل شخصيتك بين القصص، وضبط خلفيات الدردشة.',
          '**اللغات.** يتوفر التطبيق بـ 15 لغة مع ترجمة تلقائية للدردشات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الأسعار والفئة العمرية والخصوصية',
        content: [
          '**يمكن تنزيل HiWaifu مجانًا، مع إعلانات ومشتريات داخل التطبيق.** يعرض Google Play (متجر الولايات المتحدة) عناصر من $1.99 إلى $129.99. وفي صفحة App Store الأمريكية السابقة، حتى 17 أكتوبر 2026، كانت الخطة الشهرية $12.99 والتصريح الموسمي $29.99، مع مستوى Premium+ وحزم طاقة (200 مقابل $1.99) وحزم كريستال وألماس؛ ووُصف Premium بأنه يزيل الإعلانات ويمنح طاقة رسائل غير محدودة.',
          '**التطبيق مخصص للبالغين.** يصنفه Google Play «Mature 17+» في الولايات المتحدة (18 في ألمانيا والبرازيل) ويشير إلى تفاعل المستخدمين. وكانت صفحة App Store السابقة تصنفه 18+ وتشير إلى محتوى جنسي أو عري.',
          '**إشعار الخصوصية إشعار عام للتطبيق.** يذكر بيانات الحساب وتسجيل الدخول الاجتماعي والجهاز والاستخدام والموقع، ويسمي Google Cloud Platform وFirebase مزودين، وشركاء إعلان وتحليلات منهم حزمة استطلاعات Pollfish.',
          '**قسم أمان البيانات في Google Play يصرّح به المطوّر.** ويذكر أنه قد تُشارك بيانات مثل معرّفات الجهاز وتفاعلات التطبيق والتطبيقات المثبتة والموقع الدقيق، وقد يُجمع الاسم والبريد والصور والتوجه الجنسي. البيانات مشفرة أثناء النقل ويمكن طلب حذفها. لم تفحص PromptQuorum حركة الشبكة. ومن جهة أخرى، رصد [تقرير Exodus Privacy](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) لإصدار Android رقم 3.9.2 (22 أغسطس 2026) تواقيع برمجية لـ30 متتبعًا و56 إذنًا، منها الكاميرا وتسجيل الصوت. وهذا تحليل ساكن لا يثبت أن أي متتبع كان نشطًا.',
        ],
      },
      notVerified: {
        id: 'not-verified',
        title: 'ما لم نستطع التحقق منه',
        content: ['**عدة نقاط مهمة لقارئ الذكاء الاصطناعي المحلي غير موثقة في أي مصدر استطعنا قراءته.**'],
        items: [
          'أين يعمل نموذج الذكاء الاصطناعي وأي نموذج هو: لا تذكر ذلك الصفحة ولا إشعار الخصوصية. وتشير الميزات من جهة الخادم مثل الذاكرة المتزامنة وشخصيات المجتمع إلى خدمة سحابية.',
          'هل تُستخدم الدردشات لتدريب النماذج وأين تُخزَّن: لا يذكر إشعار الخصوصية محتوى الدردشات ولا الذكاء الاصطناعي.',
          'العمل دون إنترنت: لا يُذكر أي وضع دون اتصال.',
          'ما يقوله الموقع الرسمي، وهل توجد نسخة للمتصفح: حجب الموقع طلبنا.',
          'سبب اختفاء صفحة iPhone وهل ستعود: لم نعثر على بيان رسمي.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'HiWaifu مقابل البدائل',
        columns: ['التطبيق', 'المنصات', 'السعر والترخيص', 'مكان تشغيل الذكاء الاصطناعي', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': 'HiWaifu',
            'المنصات': 'Android',
            'السعر والترخيص': 'مجاني مع مشتريات، مغلق المصدر',
            'مكان تشغيل الذكاء الاصطناعي': 'غير مذكور؛ ميزات خادم',
            'الفرق الرئيسي': 'مكتبة شخصيات جاهزة ضخمة؛ تصنيف عمري 17+ أو 18+ حسب البلد',
          },
          {
            'التطبيق': '[TokForge](/ar/power-local-llm/tokforge-review)',
            'المنصات': 'Android',
            'السعر والترخيص': 'مجاني، ملكية خاصة',
            'مكان تشغيل الذكاء الاصطناعي': 'على الجهاز',
            'الفرق الرئيسي': 'شخصيات لعب أدوار دون إنترنت وتوليد صور وصوت',
          },
          {
            'التطبيق': '[RisuAI](/ar/power-local-llm/risuai-review)',
            'المنصات': 'ويب وسطح مكتب وجوال',
            'السعر والترخيص': 'مجاني، GPL 3.0',
            'مكان تشغيل الذكاء الاصطناعي': 'الواجهة الخلفية التي تختارها',
            'الفرق الرئيسي': 'واجهة لعب أدوار مفتوحة المصدر مع بطاقات شخصيات',
          },
          {
            'التطبيق': '[Agnai](/ar/power-local-llm/agnai-review)',
            'المنصات': 'ويب',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'مكان تشغيل الذكاء الاصطناعي': 'الواجهة الخلفية التي تختارها',
            'الفرق الرئيسي': 'واجهة ويب مفتوحة المصدر مع بطاقات شخصيات',
          },
        ],
        note: 'تتغير تفاصيل المنصات والأسعار والميزات في تطبيقات الجهات الخارجية كثيرًا. راجع صفحة كل تطبيق قبل أن تقرر.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب HiWaifu',
        items: [
          '**البالغون الذين يريدون الدردشة مع الشخصيات فورًا.** لا يلزم أي إعداد.',
          '**رواة القصص الذين يقدّرون الذاكرة وLorebook.** كلاهما ميزة أساسية.',
          '**غير مناسب لمن يحتاج إلى الاستخدام دون إنترنت أو خصوصية على الجهاز.** جرّب [TokForge](/ar/power-local-llm/tokforge-review) على Android أو [RisuAI](/ar/power-local-llm/risuai-review) مع واجهة خلفية محلية.',
          '**لا يناسب حاليًا مستخدمي iPhone أو iPad.** صفحة App Store اختفت.',
          '**ليس لمن هم دون 18 عامًا.** يصنفه Google Play «Mature 17+» (و18 في بعض الدول).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يوجد تسجيل دخول أو موقع أو نسخة ويب لتطبيق HiWaifu؟',
            a: 'يعمل التطبيق بحساب: يذكر إشعار الخصوصية بيانات الحساب وتسجيل الدخول عبر Google. ويعرض Google Play الموقع [hiwaifu.com](https://www.hiwaifu.com). واجه طلبنا فحصًا مضادًا للروبوتات، لذا لم نتمكن من تأكيد نسخة للمتصفح أو صفحة دخول.',
          },
          {
            q: 'هل «Hi Waifu» هو نفسه تطبيق HiWaifu؟',
            a: 'نعم، البحث عن «Hi Waifu» يقصد HiWaifu. اسم الحزمة على Google Play هو com.hiwaifu.app. تحقق منه قبل تثبيت تطبيقات مشابهة.',
          },
          {
            q: 'هل يعمل HiWaifu على Android أو iPhone أو Mac؟',
            a: 'على Android 7.0 أو أحدث عبر Google Play. أما صفحة iPhone وiPad، التي شملت أيضًا أجهزة Mac بمعالج Apple وvisionOS، فلم تعد في App Store.',
          },
          {
            q: 'هل يمكنني استخدام HiWaifu دون إنترنت أو مع نموذج محلي خاص بي؟',
            a: 'لا يوجد وضع دون إنترنت ولا خيار نموذج محلي مذكور. للعب الأدوار محليًا، راجع الواجهات المفتوحة المصدر في المقارنة أعلاه.',
          },
          {
            q: 'لماذا يظهر التطبيق بأسماء ناشرين مختلفة؟',
            a: 'يعرض Google Play اسم TOKENIX، بينما يذكر إشعار الخصوصية المرتبط LANGUAGE POWER MEDIA LIMITED في هونغ كونغ، ناشر تطبيق iPhone السابق. ولا توضح الصفحات العلاقة بينهما.',
          },
          {
            q: 'لماذا لا أستطيع تنزيل HiWaifu على iPhone؟',
            a: 'لم يعد App Store يعرض التطبيق ولم نعثر على تفسير رسمي. تجنب ملفات IPA غير الرسمية من مواقع أخرى لأن مصدرها لا يمكن التحقق منه. يمكن لمستخدمي Android الحصول عليه من Google Play.',
          },
          {
            q: 'هل تعطل HiWaifu أو أُغلق؟',
            a: 'لم نعثر على إشعار إغلاق. صفحة Google Play متاحة وتُظهر تحديثًا في 16 نوفمبر 2026؛ الذي اختفى هو صفحة iPhone وiPad. لم تختبر PromptQuorum استجابة الخوادم. ولمعرفة الوضع الحالي، تشير صفحة Google Play إلى [مجتمع Reddit](https://www.reddit.com/r/Hi_Waifu_chatbot_app/) و[خادم Discord](https://discord.gg/QtZfWvSyh4) الخاصين بالمطوّر.',
          },
          {
            q: 'هل HiWaifu مجاني، وهل الرسائل غير محدودة؟',
            a: 'التنزيل مجاني، لكنه يعرض إعلانات ويبيع عناصر من $1.99 إلى $129.99 (Google Play في الولايات المتحدة). تستهلك الرسائل طاقة؛ وكانت صفحة iPhone السابقة تعدّ الطاقة غير المحدودة ميزة Premium. راجع الشروط داخل التطبيق قبل الدفع.',
          },
          {
            q: 'هل HiWaifu آمن؟',
            a: 'هو تطبيق سحابي للبالغين فيه إعلانات. ويذكر قسم أمان البيانات في Google Play أنه قد تُشارك بيانات منها الموقع الدقيق ومعرّفات الجهاز. لا تكتب معلومات خاصة أو تعريفية في الدردشة وراجع الأذونات.',
          },
          {
            q: 'هل يمكن للآخرين رؤية محادثاتي في HiWaifu؟',
            a: 'لا يذكر إشعار الخصوصية من يمكنه قراءة المحادثات أو مدة حفظ النص أو استخدامه في تدريب النماذج، ولا يصف تشفيرًا من طرف إلى طرف. تعامل على أساس أن المشغّل يستطيع قراءتها. ويذكر أن إنهاء الحساب يؤدي إلى تعطيله أو حذفه، مع إمكان الاحتفاظ ببعض البيانات، مثلًا لمنع الاحتيال.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يبدو HiWaifu على الورق مناسبًا للبالغين الذين يريدون على Android مكتبة شخصيات كبيرة مع ذاكرة طويلة المدى وLorebook ودردشات جماعية.',
          'وهو الأداة الخطأ للاستخدام دون إنترنت أو للخصوصية على الجهاز. لذلك ابدأ بـ [TokForge](/ar/power-local-llm/tokforge-review) أو بواجهة مستضافة ذاتيًا مثل [RisuAI](/ar/power-local-llm/risuai-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[HiWaifu على Google Play](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=ar) — الإصدار وتاريخ التحديث والميزات ونطاق الأسعار والفئة العمرية وأمان البيانات.',
          'صفحة App Store من Apple، المعرّف 6447806780، كما كانت في 17 أكتوبر 2026 (لم تعد متاحة) — إصدار iPhone السابق والأسعار والفئة العمرية.',
          '[تقرير Exodus Privacy عن com.hiwaifu.app](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) — المتتبعات والأذونات المرصودة في الإصدار 3.9.2.',
          '[إشعار خصوصية HiWaifu](https://www.hiwaifu.com/privacy.html) — البيانات المجمعة والمزوّدون المذكورون.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة TokForge](/ar/power-local-llm/tokforge-review) — دردشة Android دون إنترنت مع شخصيات لعب أدوار وتوليد صور.',
          '[مراجعة RisuAI](/ar/power-local-llm/risuai-review) — واجهة لعب أدوار مفتوحة المصدر للويب وسطح المكتب والجوال.',
          '[مراجعة Agnai](/ar/power-local-llm/agnai-review) — واجهة ويب مفتوحة المصدر للعب الأدوار مع بطاقات شخصيات.',
          '[مقارنة SillyTavern وAgnai وRisuAI](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — مقارنة بين ثلاث واجهات للعب الأدوار.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-17',
    theme: 'Creative & Roleplay',
    heroImage: '/images/hiwaifu-review-hero-ko.webp',
    title: 'HiWaifu 리뷰: 안드로이드 AI 캐릭터 채팅과 아이폰 버전 현황',
    seoTitle: 'HiWaifu 리뷰 2026: 안드로이드, 아이폰 현황, 안전성',
    intro:
      'HiWaifu는 커뮤니티 캐릭터 라이브러리를 갖춘 AI 롤플레이·채팅 앱으로, 안드로이드 버전은 Google Play에서 받을 수 있습니다. 아이폰·아이패드 버전 페이지는 App Store에서 더 이상 보이지 않습니다. 이 리뷰는 스토어 정보와 개인정보 처리 안내에서 확인되는 내용, 불분명한 점, 로컬·셀프 호스팅 롤플레이 도구와의 차이를 다룹니다.',
    metaDescription:
      'HiWaifu(Hi Waifu)는 Google Play에서 받을 수 있는 부분 유료 AI 캐릭터 채팅 앱이며 아이폰 버전 페이지는 사라졌습니다. 로그인, 가격, 안전성, 대안을 정리합니다.',
    twitterDescription:
      'HiWaifu 리뷰: 안드로이드용 부분 유료 AI 캐릭터 채팅 앱. 아이폰 버전 현황, 기능, 가격, 연령 등급, 개인정보와 로컬 대안.',
    audience:
      'AI 캐릭터 채팅 앱을 비교하며 HiWaifu를 어디서 설치할 수 있는지, 클라우드인지 로컬인지, 비용과 개인정보 안내 내용을 알고 싶은 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HiWaifu 리뷰',
    targetKeywords: [
      'hiwaifu 리뷰',
      'hiwaifu 앱',
      'hiwaifu ai 캐릭터 채팅',
      'hiwaifu ios',
      '아이폰 ai 캐릭터 채팅',
      '아이폰 ai 롤플레이 앱',
      'hiwaifu 개인정보',
      'hiwaifu 대안',
      'hiwaifu 안드로이드',
      'hiwaifu 안전',
    ],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad', 'Apple silicon', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**HiWaifu는 소스가 공개되지 않은 부분 유료 AI 캐릭터 채팅 앱으로, 안드로이드 버전은 Google Play에 있으며 아이폰·아이패드 버전 페이지는 App Store에서 사라졌습니다.** 로컬이 아니라 클라우드 서비스로 보입니다. 스토어 정보와 개인정보 안내 모두 모델 실행 위치를 밝히지 않습니다.',
    quickAnswerTop: {
      ko: {
        question: 'HiWaifu는 로컬 AI 앱인가요, 캐릭터 롤플레이용으로 써 볼 만한가요?',
        answer:
          '안드로이드 폰에서 미리 만들어진 다양한 캐릭터를 원하고, 광고와 선택 결제가 있는 클라우드 앱을 받아들일 수 있다면 써볼 만합니다. 오프라인 사용, 기기 내 개인정보 보호, 아이폰 앱이 필요하다면 맞지 않습니다.',
        bullets: [
          '애니메, 판타지, 로맨스, 호러, 일상 등 수천 개의 커뮤니티 제작 캐릭터.',
          '장기 기억, 로어북, 장면 이미지, 최대 10명의 캐릭터가 참여하는 그룹 채팅.',
          '나만의 캐릭터를 만들어 비공개로 두거나 공유할 수 있는 도구.',
          '15개 인터페이스 언어와 채팅 자동 번역.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'HiWaifu 받기', anchor: 'get-it' },
      { label: 'HiWaifu란', anchor: 'what-is-hiwaifu' },
      { label: '기능', anchor: 'features' },
      { label: '가격, 연령 등급, 개인정보', anchor: 'privacy' },
      { label: '확인하지 못한 사항', anchor: 'not-verified' },
      { label: 'HiWaifu와 대안 비교', anchor: 'vs-alternatives' },
      { label: 'HiWaifu가 맞는 사용자', anchor: 'who-should-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'HiWaifu는 AI 캐릭터와 채팅하고 롤플레이하는 부분 유료 앱입니다. Google Play에는 게시자 이름이 TOKENIX로 표시되고, 개인정보 안내에는 홍콩 회사 Language Power Media Limited가 적혀 있습니다.',
          },
          {
            type: 'plain-terms',
            text: 'AI 캐릭터를 위한 소셜 앱이라고 생각하면 됩니다. 캐릭터를 고르거나 만들면 앱이 이야기를 기억하고, 무거운 연산은 서버에서 처리되는 것으로 보입니다.',
          },
        ],
        items: [
          '현재 안드로이드 버전은 3.11.0이며 2026년 11월 16일에 업데이트되었습니다([Google Play 페이지](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=ko)).',
          '가격: 다운로드는 무료이며 광고가 있고, Google Play(미국 스토어) 인앱 구입은 2026년 12월 12일 기준 항목당 ₩2,900~₩190,000입니다.',
          '플랫폼: Android 7.0 이상. 아이폰·아이패드 앱은 App Store에 더 이상 등록되어 있지 않습니다.',
          '공개성: 소스 비공개. 공개 저장소를 찾지 못했습니다.',
          '연령 등급: 미국 Google Play는 "Mature 17+", 이전 App Store 페이지는 18+였습니다.',
        ],
        callouts: [
          { type: 'warning', text: '아이폰·아이패드 버전은 App Store에서 받을 수 없습니다. 최소 2026년 11월 3일부터 조회 결과가 없으며, 2026년 12월 12일에는 11개 국가 스토어에서 찾을 수 없었습니다. 공식 설명은 확인되지 않았습니다. 안드로이드 앱은 Google Play에 등록되어 있습니다.' },
        ],
      },
      getItHiwaifu: {
        id: 'get-it',
        title: 'HiWaifu 받기',
        content: [
          '**HiWaifu는 현재 Google Play를 통해 안드로이드용으로 배포됩니다.** 다운로드는 무료이며 광고와 앱 내 구입이 있습니다.',
        ],
        columns: ['채널', '받는 곳'],
        rows: [
          {
            '채널': 'Google Play',
            '받는 곳': '[Google Play의 HiWaifu](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=ko)',
          },
          {
            '채널': '웹사이트',
            '받는 곳': '[hiwaifu.com](https://www.hiwaifu.com)',
          },
          {
            '채널': '개인정보 처리방침',
            '받는 곳': '[HiWaifu 개인정보 처리 안내](https://www.hiwaifu.com/privacy.html)',
          },
        ],
        note: '공식 웹사이트가 봇 확인 화면으로 응답해 내용을 읽지 않았습니다. 이전 아이폰 페이지(ID 6447806780)는 더 이상 열리지 않아 링크하지 않습니다.',
      },
      whatIsHiwaifu: {
        id: 'what-is-hiwaifu',
        title: 'HiWaifu란',
        content: [
          '**HiWaifu는 사용자가 만든 AI 캐릭터를 공유하는 라이브러리를 중심으로 한 채팅·롤플레이 앱입니다.** Google Play 정보에는 수천 개의 캐릭터, 서술과 따옴표 대사가 소설처럼 배치된 답변, 모험 캐릭터의 위치·체력·퀘스트 진행 상태창이 소개되어 있습니다.',
          'Google Play는 TOKENIX를 게시자로 표시하고 hiwaifu.com과 개인정보 안내를 연결합니다. 안내에는 홍콩의 LANGUAGE POWER MEDIA LIMITED가 적혀 있습니다. 이 회사는 이전 아이폰 앱도 게시했으며 버전 기록은 2023년 4월에 시작됩니다.',
          '이 리뷰는 Google Play 페이지, 2026년 10월 17일 기준 App Store 페이지, 개인정보 안내를 바탕으로 합니다. PromptQuorum은 HiWaifu를 테스트하지 않았으므로 답변 품질, 속도, 콘텐츠 관리는 평가하지 않습니다.',
        ],
      },
      features: {
        id: 'features',
        title: '기능',
        content: [
          '**내세우는 장점은 기억 기능, 세계관 도구, 방대한 캐릭터 목록입니다.** 아래 내용은 모두 개발사의 스토어 설명에서 가져왔습니다.',
        ],
        items: [
          '**장기 기억.** 말한 세부 사항을 앱이 기억하므로 캐릭터가 며칠 뒤에 그에 대해 물어볼 수 있습니다.',
          '**로어북과 시나리오.** 세계관 항목과 시나리오 이미지는 버전 3.10.0과 3.10.1에서 추가되었습니다.',
          '**장면 이미지.** 이미지는 장면의 분위기와 연결됩니다.',
          '**그룹 채팅.** 최대 10명의 캐릭터가 한 대화에 참여할 수 있습니다.',
          '**캐릭터 제작.** 캐릭터를 만들어 공개하거나 혼자 쓸 수 있습니다.',
          '**탐색.** 추천 및 순위 목록에서 다른 사용자가 누구와 채팅하는지 볼 수 있고, 짧은 동영상 피드에서 마음에 드는 캐릭터의 채팅을 바로 열 수 있습니다.',
          '**음성과 페르소나.** 캐릭터 음성을 고르거나 녹음하고, 이야기마다 내 페르소나를 바꾸며, 채팅 배경을 설정할 수 있습니다.',
          '**언어.** 앱은 15개 언어로 제공되며 채팅을 자동 번역합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '가격, 연령 등급, 개인정보',
        content: [
          '**HiWaifu는 무료로 다운로드할 수 있고 광고와 앱 내 구입이 있습니다.** Google Play(한국)의 항목 가격은 2026년 12월 12일 기준 ₩2,900~₩190,000입니다. 2026년 10월 17일 기준 이전 한국 App Store에서는 월간 요금제가 ₩19,000, 시즌 패스가 ₩44,000이었고 Premium+ 등급, 에너지 팩(200개 ₩3,300), 크리스탈·다이아몬드 팩이 있었으며, Premium은 광고 제거와 무제한 메시지 에너지를 제공한다고 설명되었습니다.',
          '**성인용 앱입니다.** Google Play는 미국에서 "Mature 17+"(독일과 브라질은 18세)로 분류하고 사용자 간 상호작용이 있다고 안내합니다. 이전 App Store 페이지는 18+였고 성적 콘텐츠나 노출을 표시했습니다.',
          '**개인정보 처리 안내는 앱 전반에 대한 일반 문서입니다.** 계정, 소셜 로그인, 기기, 이용, 위치 데이터를 나열하고, 제공업체로 Google Cloud Platform과 Firebase를, 광고·분석 파트너로 Pollfish 설문 SDK 등을 명시합니다.',
          '**Google Play의 데이터 보안 항목은 개발사가 신고한 내용입니다.** 기기 ID, 앱 상호작용, 설치된 앱, 정확한 위치 등의 데이터가 공유될 수 있고, 이름, 이메일, 사진, 성적 지향이 수집될 수 있다고 합니다. 전송 중 암호화되며 삭제를 요청할 수 있습니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 별도로 [Exodus Privacy 보고서](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/)는 안드로이드 3.9.2 버전(2026년 8월 22일)에서 트래커 30개의 코드 서명과 카메라·녹음을 포함한 권한 56개를 확인했습니다. 정적 분석이므로 트래커가 실제로 작동했다는 증거는 아닙니다.',
        ],
      },
      notVerified: {
        id: 'not-verified',
        title: '확인하지 못한 사항',
        content: ['**로컬 AI에 관심 있는 독자에게 중요한 여러 사항이 우리가 읽을 수 있었던 어떤 출처에도 기록되어 있지 않습니다.**'],
        items: [
          'AI 모델이 어디에서 실행되는지, 어떤 모델인지: 정보와 개인정보 처리 안내 모두 밝히지 않습니다. 동기화되는 기억과 커뮤니티 캐릭터 같은 서버 측 기능은 클라우드 서비스임을 시사합니다.',
          '채팅이 모델 학습에 쓰이는지, 어디에 저장되는지: 개인정보 처리 안내는 채팅 내용이나 AI를 언급하지 않습니다.',
          '오프라인 사용: 오프라인 모드는 안내되어 있지 않습니다.',
          '공식 웹사이트의 내용과 브라우저 버전 여부: 사이트가 요청을 차단했습니다.',
          '아이폰 버전 페이지가 사라진 이유와 복귀 여부: 공식 발표를 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'HiWaifu와 대안 비교',
        columns: ['앱', '플랫폼', '가격과 라이선스', 'AI 실행 위치', '핵심 차이'],
        rows: [
          {
            '앱': 'HiWaifu',
            '플랫폼': 'Android',
            '가격과 라이선스': '부분 유료, 비공개 소스',
            'AI 실행 위치': '미표기, 서버 기능 있음',
            '핵심 차이': '대규모 기성 캐릭터 라이브러리, 국가에 따라 17+ 또는 18+ 등급',
          },
          {
            '앱': '[TokForge](/ko/power-local-llm/tokforge-review)',
            '플랫폼': 'Android',
            '가격과 라이선스': '무료, 독점',
            'AI 실행 위치': '기기 내',
            '핵심 차이': '오프라인 롤플레이 캐릭터, 이미지 생성, 음성',
          },
          {
            '앱': '[RisuAI](/ko/power-local-llm/risuai-review)',
            '플랫폼': '웹, 데스크톱, 모바일',
            '가격과 라이선스': '무료, GPL 3.0',
            'AI 실행 위치': '선택한 백엔드',
            '핵심 차이': '캐릭터 카드를 지원하는 오픈소스 롤플레이 프런트엔드',
          },
          {
            '앱': '[Agnai](/ko/power-local-llm/agnai-review)',
            '플랫폼': '웹',
            '가격과 라이선스': '무료, AGPL-3.0',
            'AI 실행 위치': '선택한 백엔드',
            '핵심 차이': '캐릭터 카드를 지원하는 오픈소스 웹 프런트엔드',
          },
        ],
        note: '서드파티 앱의 플랫폼, 가격, 기능은 자주 바뀝니다. 결정하기 전에 각 앱의 자체 페이지를 확인하십시오.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'HiWaifu가 맞는 사용자',
        items: [
          '**바로 캐릭터와 채팅을 시작하고 싶은 성인.** 따로 설정할 것이 없습니다.',
          '**기억과 로어북을 중시하는 스토리텔러.** 둘 다 핵심 기능입니다.',
          '**오프라인 사용이나 기기 내 개인정보 보호가 필요한 사람에게는 맞지 않습니다.** Android에서는 [TokForge](/ko/power-local-llm/tokforge-review)를, 로컬 백엔드와 함께라면 [RisuAI](/ko/power-local-llm/risuai-review)를 써 보십시오.',
          '**현재 아이폰·아이패드 사용자에게는 맞지 않습니다.** App Store 페이지가 사라졌습니다.',
          '**18세 미만에게는 맞지 않습니다.** Google Play는 미국에서 "Mature 17+", 일부 국가에서는 18세로 분류합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'HiWaifu 로그인, 웹사이트, 웹 버전이 있나요?',
            a: '계정을 사용하는 앱입니다. 개인정보 안내에는 계정 데이터와 Google 로그인이 언급됩니다. Google Play는 [hiwaifu.com](https://www.hiwaifu.com)을 웹사이트로 표시합니다. 저희 요청은 봇 확인에 걸려 브라우저 버전이나 로그인 페이지를 확인하지 못했습니다.',
          },
          {
            q: '"Hi Waifu"와 HiWaifu는 같은 앱인가요?',
            a: '네, "Hi Waifu" 검색은 HiWaifu를 가리킵니다. Google Play 패키지 이름은 com.hiwaifu.app입니다. 비슷한 앱을 설치하기 전에 확인하세요.',
          },
          {
            q: 'HiWaifu는 Android, iPhone, Mac에서 실행되나요?',
            a: 'Android 7.0 이상에서 Google Play로 설치합니다. Apple 실리콘 Mac과 visionOS도 지원하던 아이폰·아이패드 버전 페이지는 App Store에서 사라졌습니다.',
          },
          {
            q: 'HiWaifu를 오프라인이나 내 로컬 모델로 사용할 수 있나요?',
            a: '오프라인 모드나 로컬 모델 옵션은 표기되어 있지 않습니다. 로컬 롤플레이는 위 비교의 오픈소스 프런트엔드를 참고하십시오.',
          },
          {
            q: '게시자 이름이 다르게 보이는 이유는 무엇인가요?',
            a: 'Google Play에는 TOKENIX가 표시되지만, 연결된 개인정보 안내에는 이전 아이폰 앱의 게시자인 홍콩 LANGUAGE POWER MEDIA LIMITED가 적혀 있습니다. 두 곳의 관계는 설명되어 있지 않습니다.',
          },
          {
            q: '아이폰에서 HiWaifu를 다운로드할 수 없는 이유는 무엇인가요?',
            a: 'App Store에서 더 이상 제공되지 않으며 공식 설명은 찾지 못했습니다. 출처를 확인할 수 없으므로 다른 사이트의 비공식 IPA 파일은 피하세요. 안드로이드 사용자는 Google Play에서 받을 수 있습니다.',
          },
          {
            q: 'HiWaifu가 중단되었거나 서비스가 종료되었나요?',
            a: '종료 공지는 찾지 못했습니다. Google Play 페이지는 열려 있고 2026년 11월 16일 업데이트가 표시됩니다. 사라진 것은 아이폰·아이패드 페이지입니다. 서버 응답 여부는 PromptQuorum이 확인하지 않았습니다. 현재 상태는 Google Play 페이지에 안내된 개발사의 [Reddit 커뮤니티](https://www.reddit.com/r/Hi_Waifu_chatbot_app/)와 [Discord 서버](https://discord.gg/QtZfWvSyh4)에서 확인할 수 있습니다.',
          },
          {
            q: 'HiWaifu는 무료인가요? 메시지는 무제한인가요?',
            a: '다운로드는 무료지만 광고가 있고 ₩2,900~₩190,000의 항목을 판매합니다(한국 Google Play, 2026년 12월 12일). 메시지는 에너지를 사용하며, 이전 아이폰 페이지는 무제한 에너지를 Premium 기능으로 설명했습니다. 결제 전에 앱 내 조건을 확인하세요.',
          },
          {
            q: 'HiWaifu는 안전한가요?',
            a: '광고가 있는 성인용 클라우드 앱입니다. Google Play 데이터 보안 항목에는 정확한 위치와 기기 ID 등이 공유될 수 있다고 되어 있습니다. 채팅에 개인 식별 정보를 입력하지 말고 앱 권한을 확인하세요.',
          },
          {
            q: '다른 사람이 내 HiWaifu 대화를 볼 수 있나요?',
            a: '개인정보 안내에는 누가 대화를 읽을 수 있는지, 얼마나 보관하는지, 모델 학습에 쓰는지가 없고 종단간 암호화 설명도 없습니다. 운영자가 읽을 수 있다고 생각하고 사용하세요. 안내에 따르면 계정을 해지하면 비활성화 또는 삭제되지만, 사기 방지 등을 위해 일부 데이터는 보관될 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '설명상 HiWaifu는 안드로이드에서 장기 기억, 로어북, 그룹 채팅을 갖춘 다양한 캐릭터를 원하는 성인에게 맞습니다.',
          '오프라인 사용이나 기기 내 개인정보 보호에는 맞지 않습니다. 그런 경우에는 [TokForge](/ko/power-local-llm/tokforge-review)나 [RisuAI](/ko/power-local-llm/risuai-review) 같은 자체 호스팅 프런트엔드부터 시작하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Google Play의 HiWaifu](https://play.google.com/store/apps/details?id=com.hiwaifu.app&hl=ko) — 버전, 업데이트 날짜, 기능, 가격대, 연령 등급, 데이터 보안.',
          'Apple App Store 페이지(ID 6447806780, 2026년 10월 17일 기준, 현재 비공개) — 이전 아이폰 버전, 가격, 연령 등급.',
          '[com.hiwaifu.app Exodus Privacy 보고서](https://reports.exodus-privacy.eu.org/en/reports/com.hiwaifu.app/latest/) — 3.9.2 버전에서 확인된 트래커와 권한.',
          '[HiWaifu 개인정보 처리 안내](https://www.hiwaifu.com/privacy.html) — 수집 데이터와 명시된 제공업체.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[TokForge 리뷰](/ko/power-local-llm/tokforge-review) — 롤플레이 캐릭터와 이미지 생성을 갖춘 오프라인 Android 채팅.',
          '[RisuAI 리뷰](/ko/power-local-llm/risuai-review) — 웹, 데스크톱, 모바일용 오픈소스 롤플레이 프런트엔드.',
          '[Agnai 리뷰](/ko/power-local-llm/agnai-review) — 캐릭터 카드를 지원하는 오픈소스 웹 롤플레이 프런트엔드.',
          '[SillyTavern·Agnai·RisuAI 비교](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 세 가지 롤플레이 프런트엔드 비교.',
        ],
      },
    },
  },
}
