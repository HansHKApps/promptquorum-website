// Castmates Review: Offline AI Character Chat for iPhone
// Slug: castmates-review
// Companion to: sillytavern-review, private-mind-review, pocketpal-ai-review, memoryai-review,
// best-local-llm-apps-iphone-2026
// Sources: App Store listing (US/DE/ES/FR/JP/BR storefronts) and iTunes lookup record, the developer's website
// (get-castmates.com), its privacy policy and its content-and-safety page, all checked 2026-10-19 — no hands-on
// testing. Storefront prices: US $6.99/$29.99/$44.99, DE/ES/FR €7.99/€34.99/€49.99, JP ¥1,100/¥5,000/¥7,000,
// BR R$ 49,90/R$ 199,90/R$ 299,90; the KR storefront page returned 404 (no Korean price verified).
// Updated 2026-10-26 to v1.2.3 (App Store record + release notes, website now 35 characters / 127 scenarios / voice calls / card import,
// developer message of 2026-10-26 for the speech/voice engine names). Storefront prices above were NOT re-checked in this update.
// Updated 2026-12-18 to v1.3.14 (iTunes lookup, App Store version history, website, privacy, terms and content pages): new local model not named,
// five chat languages, group scenes, Winter Nights, card-format and chat-history import. US/DE/ES/FR/JP/BR prices re-checked, unchanged; KR storefront still 404.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/castmates-review-hero-en.webp',
    title: 'Castmates Review: Offline AI Character Chat for iPhone',
    seoTitle: 'Castmates Review: Offline AI Character Chat for iPhone',
    intro:
      'AI Character Chat: Castmates is an iPhone app for roleplay and character chat, listed on the App Store under the seller name Josip Markovic and, according to its privacy policy, developed and operated from Croatia. It was first released on 6 July 2026. This review reflects its App Store listing, website and privacy policy in their state on 18 December 2026.',
    metaDescription:
      'Castmates review: free offline iPhone app with 35 AI characters, custom characters and no account. Pricing, privacy and what the sources do not confirm.',
    twitterDescription:
      'Castmates review: a free, closed-source iPhone app that says it runs AI character chat on the phone after a one-time model download. Pricing, privacy and age controls from the listing and policy.',
    audience:
      'Adult iPhone users who want an offline AI roleplay app, and who need to know what it costs, what leaves the phone and what the sources do not confirm.',
    readTime: '8 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Castmates review',
    targetKeywords: [
      'castmates app review',
      'offline ai character chat iphone',
      'on-device ai roleplay app',
      'ai companion app no account',
      'castmates ai characters privacy',
      'offline roleplay chat ios',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad'],
    leadAnswerBlock:
      '**Castmates (version 1.3.14, released 17 December 2026) is a free iPhone and iPad app that, per its maker, generates character chats on the device after a one-time model download of about 1.8 GB.** It has 35 ready-made characters and needs no account.',
    quickAnswerTop: {
      en: {
        question: 'Is Castmates really offline and free?',
        answer:
          'Per its listing and website, the app is free to download and, once the model is installed, chats are generated on the phone without a connection. The free tier is capped, and Pro lifts the cap. Anonymous usage statistics still leave the phone, according to the privacy policy.',
        bullets: [
          'Free on the [App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) for iPhone and iPad, iOS 17.0 or later.',
          '35 hand-written characters in 8 genres, plus characters you create yourself.',
          'Session summaries let characters remember you across chats.',
          'Group scenes and holiday characters (version 1.3.11): two characters in one chat, English chats only; six Winter Nights characters until 6 January.',
          'Voice calls (version 1.2.3): talk to a character out loud; per the website, speech recognition and the voice run on the iPhone, English voices only, after a one-time download of about 360 MB.',
          'Character cards (versions 1.2.2 and 1.3.2): import SillyTavern, Chub, JanitorAI and RisuAI cards, plus CHARX and BYAF files, per the website and release notes.',
          'Chat and interface in English, plus Spanish, French, Italian and Portuguese (beta); voice calls are English only. No Android or desktop version is mentioned.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Castmates?', anchor: 'what-is-castmates' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Pricing', anchor: 'pricing' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Privacy and Network Use', anchor: 'privacy' },
      { label: 'Age Rating and Content Controls', anchor: 'content-safety' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'From the Maker', anchor: 'from-the-maker' },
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
            text: 'Castmates is a closed-source iPhone app for roleplay with AI characters that says its model runs on the phone, with no account and a capped free tier.',
          },
          {
            type: 'plain-terms',
            text: 'You install it, download a model once, and then chat with ready-made or self-made characters; the developer says the conversations are generated and stored on the phone.',
          },
        ],
        items: [
          'Developer: a single App Store seller, with no company named on the website and no public source code.',
          'Maintenance: the first release was on 6 July 2026 and version 1.3.14 followed on 17 December 2026, so no stale-project warning applies.',
          'Reach: the App Store shows a 4.2 average from 5 ratings, so the app has little public track record.',
          'Platforms: iPhone and iPad on iOS or iPadOS 17.0 or later, in English plus four beta languages (Spanish, French, Italian, Portuguese).',
          'Age: the listing rates it 18+ and the Mature mode sits behind Pro and a date-of-birth check.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the App Store listing, the developer\'s website and its privacy and content pages as they stood on 18 December 2026. PromptQuorum has not installed, tested or benchmarked the app.',
          },
        ],
      },
      overview: {
        id: 'what-is-castmates',
        title: 'What Is Castmates?',
        content: [
          '**Castmates is a roleplay app where you chat with fictional characters, each with a backstory, an opening line and several scenarios.** The website lists 35 hand-written characters across eight genres (Companions, Romance, Fantasy, Sci-Fi, Anime, Historical, Mystery & Horror and Adventure), 127 scenarios in all, and says characters reply with actions and scene-setting rather than one-liners. You can also create a character with a name, tagline, persona, greeting, appearance, tone, tags and an opening scenario, and pick a style such as Friendship, Romance, Mentorship, Rivalry or Adventure. The Winter Nights event, which runs until 6 January, adds six holiday characters, each with a three-part story.',
          'The App Store subtitle is "Private offline story game", and the app takes its name from its cast of characters, the "castmates".',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Castmates is installed from the App Store; no Android build, desktop build or source code is offered.** The links below are the ones the listing and the developer\'s site use.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          { 'Platform': 'iPhone and iPad', 'Where to get it': '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) (iOS/iPadOS 17.0+, 83 MB; listing: up to 1.9 GB)' },
          { 'Platform': 'Website', 'Where to get it': '[get-castmates.com](https://get-castmates.com)' },
          { 'Platform': 'Privacy policy', 'Where to get it': '[get-castmates.com/privacy](https://get-castmates.com/privacy) (dated 10 October 2026)' },
          { 'Platform': 'Content and safety', 'Where to get it': '[get-castmates.com/age-suitability](https://get-castmates.com/age-suitability)' },
          { 'Platform': 'Terms', 'Where to get it': '[get-castmates.com/terms](https://get-castmates.com/terms)' },
        ],
        note: 'Version reviewed: 1.3.14, released on 17 December 2026 per the App Store listing. The listing asks for an iPhone 12 Pro, 13 Pro, 14 or newer, or an iPad with 6 GB of memory or more (the 1.2.8 release note of 3 November had named 4 GB iPhones too). That note announced a new local model; neither the listing nor the website names it, and the developer had named Impish Llama 3B on 19 October 2026. The website gives the model download as about 1.8 GB and the separate voice download as about 360 MB (the 1.2.9 release note said about 220 MB).',
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing',
        content: [
          '**Castmates is free to download, and Pro is sold as a monthly or annual subscription or as a one-time lifetime purchase.** The prices below are from the US App Store on 18 December 2026 and differ by storefront. Subscriptions renew until you cancel in the App Store.',
        ],
        columns: ['Plan', 'What it includes', 'US price'],
        rows: [
          { 'Plan': 'Free', 'What it includes': 'Per day: 30 msgs, 3 call, 5 group msgs; 1 custom character', 'US price': '$0' },
          { 'Plan': 'Pro monthly', 'What it includes': 'Unlimited messages, characters and voice calls, Mature mode', 'US price': '$6.99/month' },
          { 'Plan': 'Pro annual', 'What it includes': 'Same as monthly', 'US price': '$29.99/year' },
          { 'Plan': 'Pro lifetime', 'What it includes': 'Same as monthly, bought once', 'US price': '$44.99' },
        ],
        note: 'The German, Spanish and French stores show €7.99, €34.99 and €49.99; the Japanese store ¥1,100, ¥5,000 and ¥7,000; the Brazilian store R$ 49,90, R$ 199,90 and R$ 299,90. The free tier includes the whole standard cast and needs no account. Release notes add 5 free group messages a day and 3 free imported characters; the website still says an imported card counts as a custom character.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**Setup follows the order described on the website and listing; PromptQuorum has not run these steps.**',
        ],
        numberedItems: [
          {
            title: 'Install the app',
            whyItMatters: 'Download Castmates from the App Store; the website says no sign-up, email or profile is needed.',
          },
          {
            title: 'Download the model on Wi-Fi',
            whyItMatters: 'The first run fetches a one-time model file of about 1.8 GB, which you can delete later to free space. After that, the developer says the app works without a connection.',
          },
          {
            title: 'Pick or create a character',
            whyItMatters: 'Choose one of the ready-made characters and a scenario, or build your own; the free tier allows one custom character.',
          },
          {
            title: 'Optionally try a voice call',
            whyItMatters: 'Tap the phone in a chat to talk to the character out loud. The voice is a one-time download of about 360 MB, fetched ahead on Wi-Fi since version 1.3.13, and the free plan allows 3 call messages a day.',
          },
          {
            title: 'Optionally unlock Pro',
            whyItMatters: 'Pro removes the daily limit and is required for the Mature mode; the content page says the device needs enough memory to run the mature model.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the App Store listing, the website, the privacy policy or, where marked, the developer\'s own statements.**',
        ],
        items: [
          '**Session memory.** The app summarizes past sessions so characters can recall you; the privacy policy says memories are stored on the phone and can be cleared by deleting a conversation\'s memory.',
          '**Returning to a chat.** The 1.1.7 release notes add a "Previously" recap and tappable suggestion chips after a character\'s first reply.',
          '**Custom avatars.** A custom character can take its avatar from your photo library.',
          '**Voice calls (1.2.3).** Tap the phone in a chat to call a character. The release notes and the website say speech recognition and the spoken voice both run on the iPhone, so calls also work offline, with English voices only and a one-time download of about 360 MB; the free plan includes 3 call messages a day. The developer names Apple\'s on-device SpeechAnalyzer (iOS 26) or SFSpeechRecognizer (earlier versions) for recognition and Kokoro for the voice (developer statement). Since version 1.2.9 every character has its own voice, per the release notes, so the voice engine named on 26 October may have changed.',
          '**Character cards (1.2.2 and 1.3.2).** Castmates imports SillyTavern, Chub, JanitorAI and RisuAI cards as PNG or JSON (V1, V2 and V3), including lorebooks and alternate greetings, and exports your own characters as cards. Version 1.3.2 added CHARX and BYAF files, pasted Chub or RisuRealm links and, per its release note, 3 free imported characters. No API key is needed.',
          '**Lorebooks and chat editing (1.2.3).** The release notes add lorebooks, which give your own characters world details that come into play when a keyword appears, and let you edit what a character said, continue it or branch a chat from any message.',
          '**Sharing and notifications (1.2.3).** The release notes add a share card for a favorite reply, where only the card is shared, and optional notifications: characters can message you first and a new scene can wait in the evening, both switchable in Settings › Notifications.',
          '**Model control.** Settings include on-device model management, a content-lock PIN and the Mature-mode switch.',
          '**Battery use.** The FAQ says replies draw power much like a game and that nothing runs in the background; the 1.3.1 release note says messages your characters send while you are away are written in the background.',
          '**Group scenes (1.3.11).** Two characters can share one chat; name one to pick who answers. The release note says 5 group messages a day are free, Pro is unlimited, and group scenes work in English chats only for now.',
          '**Languages (1.3.0).** Chat in Spanish, French, Italian or Portuguese (beta) and get answers in that language; with the iPhone set to one of them the app is translated too. Voice calls are English only.',
          '**Old chats and writing help (1.3.4 and 1.3.5).** The release notes add import of chat histories from SillyTavern, Chub, Character.AI (CAI Tools), Agnai, RisuAI, oobabooga or KoboldAI Lite, and a "Write for me" button that suggests three replies.',
          '**Winter Nights (1.3.11).** A holiday event until 6 January with six new characters (Santa, Mrs. Claus, Sable, Rowan, Theo and Clara) and new holiday scenes for six existing ones.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The developer says conversations, custom characters, avatars and memories stay on the iPhone and that the company never receives, sees or stores them.** The policy names one kind of remote download: the one-time language-model files, fetched from models.get-castmates.com on Cloudflare R2.',
          'The App Store label reads "Data Not Linked to You", in line with the [privacy policy](https://get-castmates.com/privacy), dated 10 October 2026, which says anonymous usage events go to Mixpanel (app opens, onboarding progress, paywall views and message counts, tied to a random on-device identifier, with IP-based location disabled) and that RevenueCat tracks subscription status through an anonymized app-user ID. The policy says these events hold no message content and nothing that identifies you, and it does not state how long Mixpanel keeps them. Purchases go through Apple.',
          '**The privacy policy does not mention voice calls (1.2.3).** It is dated 10 October 2026, before they shipped, and says nothing about speech recognition, voice output or the voice download. The website and the release notes say recognition and the voice both run on the phone, so audio stays on the phone, per those sources; the one-time voice download of about 360 MB is a second remote download, and the sources do not say where it is hosted. The 1.3.3 release note also describes a 48 MB Wi-Fi-only download that arrives in the background.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The app is closed source, so none of these claims can be checked in code, and PromptQuorum has not audited network traffic. Anyone handling confidential data should verify the behavior on their own device.',
          },
        ],
      },
      contentSafety: {
        id: 'content-safety',
        title: 'Age Rating and Content Controls',
        content: [
          '**The App Store rates Castmates 18+ and flags frequent sexual content or nudity and suggestive themes; the developer\'s content page says it runs by default in a safe-for-work mode (no explicit content), and the age rating remains 18+.** The details below come from that page, and PromptQuorum has not tested how well the controls hold up.',
        ],
        items: [
          '**Default mode.** Romance and mature themes appear, but an on-device guard fades intimate scenes to black; the page says "Castmates is not a pornography app".',
          '**Mature mode.** Optional and for adults: it needs an active Pro plan, a one-time date-of-birth check (entries under 18 are refused), the PIN if one is set, and enough device memory for the mature model.',
          '**Content-lock PIN.** A parent or guardian can set a PIN in Settings; it is stored only as a salted hash.',
          '**Always blocked.** Per that page, an on-device filter on chat messages and created characters is meant to block any sexualization of minors and other clearly illegal content in every mode.',
          '**Reporting.** Every AI message and character has a Report action.',
          '**Fiction only.** Characters are fictional and not a source of medical, legal or psychological advice, including coach or mentor personas.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Adults who want character roleplay without creating an account.** The free tier covers the standard cast.',
          '**People who prefer chats kept on the phone.** The developer says nothing is uploaded, with the caveats in the privacy section.',
          '**Hobby writers who want their own characters.** Custom characters have their own persona, tone and opening scenario fields.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on quality.** PromptQuorum did not run the app, so reply quality, speed, battery use and the real strength of the content filter are not assessed.',
          '**Voice calls and card import.** PromptQuorum did not try either. The on-device recognition and voice, the 360 MB voice download and the supported card formats come from the website, the release notes and the developer, and the privacy policy predates voice calls. Group scenes and the translated interface were not tried either, and no source names the current model.',
          '**Source code and license.** The app is closed source and no public repository was found.',
          '**Traffic.** PromptQuorum has not audited network traffic, so the analytics described in the policy are not independently verified.',
          '**Company details.** The website shows "© 2026 Castmates" and a support email, the App Store copyright line names Markovic Software, obrt za usluge, and the privacy policy names no legal entity.',
          '**Track record.** The app is a little over five months old and the sources give no support commitment.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[SillyTavern](/local-llms/sillytavern-review)', 'Platforms': 'Windows, macOS, Linux, web', 'Price / license': 'Free / AGPL 3.0', 'Key difference': 'Open-source roleplay front end that connects to model backends you run' },
          { 'App': '[Private Mind](/power-local-llm/private-mind-review)', 'Platforms': 'iOS, Android', 'Price / license': 'Free / MIT', 'Key difference': 'Open-source offline chat with document Q&A, not roleplay-focused' },
          { 'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)', 'Platforms': 'iOS, Android', 'Price / license': 'Free / MIT', 'Key difference': 'Open-source on-device client where you pick your own models' },
          { 'App': '[MemoryAI](/power-local-llm/memoryai-review)', 'Platforms': 'iOS, Android', 'Price / license': 'Free / closed source', 'Key difference': 'Offline chat with editable memory and a PIN-locked Kid Mode' },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Castmates have voice chat?',
            a: 'Yes, since version 1.2.3: tap the phone in a chat to call a character. Per the website and release notes, speech recognition and the voice run on the iPhone, voices are English only, a one-time voice download of about 360 MB is needed, and the free plan allows 3 call messages a day. PromptQuorum has not tried it.',
          },
          {
            q: 'Can I import character cards from SillyTavern or other apps?',
            a: 'Per the website, yes: Castmates imports SillyTavern, Chub, JanitorAI and RisuAI cards as PNG or JSON (V1, V2 and V3), including lorebooks, and can export your own characters. Version 1.3.2 added CHARX and BYAF files and Chub or RisuRealm links. The release note says the first 3 imports are free; the website says an imported card counts as a custom character. PromptQuorum has not tested the import.',
          },
          {
            q: 'Does it work without an internet connection?',
            a: 'Per the developer, yes once the model is installed, and the website says voice calls work offline too after the voice download. The model download, the voice download, purchases and the anonymous usage statistics described in the privacy policy involve the network.',
          },
          {
            q: 'Can I use it on an iPad or an Android phone?',
            a: 'The listing allows iPhone and iPad on version 17.0 or later; none of the sources mention an Android version. The listing names iPhone 12 Pro, 13 Pro, 14 or newer, or an iPad with 6 GB of memory or more.',
          },
          {
            q: 'Is my chat used to train a model?',
            a: 'The App Store listing says nothing is logged on the developer\'s servers or used to train models. The privacy policy says the company never receives, sees or stores conversations. PromptQuorum has not verified this.',
          },
          {
            q: 'Can I delete the model?',
            a: 'Yes, the website says the model file can be deleted to free space; it is downloaded again when you want to chat.',
          },
          {
            q: 'Which languages does Castmates support?',
            a: 'English, plus Spanish, French, Italian and Portuguese in beta since version 1.3.0, both for chat and, when the iPhone is set to that language, for the interface. Voice calls and group scenes are English only.',
          },
          {
            q: 'Can two characters chat with me at once?',
            a: 'Yes, since version 1.3.11. Start a group scene from Discover or from the More menu in a chat. Per the release note, 5 group messages a day are free, Pro is unlimited, and it works in English chats only for now.',
          },
          {
            q: 'Does Castmates still use Impish Llama 3B?',
            a: 'The current model is not named on the listing or website. The developer named Impish Llama 3B (Llama 3 based, Q4_K_M, via llama.cpp) on 19 October 2026; the 1.2.8 release note of 3 November announced a new, smaller local model.',
          },
          {
            q: 'Is Castmates one word, or Cast Mates?',
            a: 'It is one word, Castmates, according to the website. The name refers to the cast of characters you chat with, each one a castmate.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'Josip Markovic, the developer behind Castmates, shared the following about the app and the reasons for building it. It is presented as the developer\'s own words, lightly edited for readability, not as PromptQuorum\'s independent editorial assessment:',
          '"I built Castmates because every character app I tried wanted an account and sent every message to a server. A 3B model on a phone sounded too small for real stories, so most of the work went into making it hold a scene: session summaries so characters remember you, guards that catch the model breaking character, and a lot of eval runs on a Mac before anything ships. Next up is a faster first download and seasonal characters, starting with three Halloween ones."',
          'Developer update, 26 October 2026 (before 1.2.8): version 1.2.2 added character-card import and export, version 1.2.3 added voice calls, and three Halloween characters brought the cast to 35 characters and 127 scenarios. According to the developer, the model, the RAM requirement and the privacy label are unchanged.',
        ],
        note: '— Josip Markovic, developer',
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Castmates is a free iPhone roleplay app that says its character chat runs on the device, with 35 ready-made characters, custom characters, group scenes, session memory and age controls for its optional Mature mode. It is updated often: version 1.3.14 arrived on 17 December 2026. Against that, it is closed source, a little over five months old, rated by few users, its languages beyond English are in beta, and it needs a newer iPhone with 6 GB of memory or more. It suits adults who want account-free character chat and accept a young, closed app; readers who want open code and their own models can compare [SillyTavern](/local-llms/sillytavern-review) or [PocketPal AI](/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Castmates on the App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) — price, version history, requirements, age rating and privacy label.',
          '[Castmates website](https://get-castmates.com) — features, pricing, on-device claims and FAQ.',
          '[Castmates privacy policy](https://get-castmates.com/privacy) — data handling, analytics and model hosting, dated 10 October 2026.',
          '[Castmates content and safety page](https://get-castmates.com/age-suitability) — age gating, Mature mode and content filter (dated 30 June 2026).',
          'Developer message to PromptQuorum, 26 October 2026 — updated character and scenario counts, the on-device speech recognition and voice engines, and the card import details; not independently verified.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[SillyTavern Review](/local-llms/sillytavern-review) — the open-source roleplay front end.',
          '[Private Mind Review](/power-local-llm/private-mind-review) — a free, MIT-licensed offline chat app for iPhone and Android.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.',
          '[MemoryAI Review](/power-local-llm/memoryai-review) — a free offline chat app with editable memory.',
          '[Pajdo Review](/power-local-llm/pajdo-review) — an Apple Health companion from the same developer, with questions answered on the iPhone.',
          '[Lyonesse Review](/power-local-llm/lyonesse-review) — an on-device transcription and document chat app from the same developer.',
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the broader iPhone roundup.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Castmates Review: Offline AI Character Chat for iPhone',
      description:
        'Castmates review: a free, closed-source iPhone app for offline AI character chat with 35 characters, custom characters and no account. Pricing, privacy, age controls and what the sources do not confirm.',
      url: 'https://www.promptquorum.com/power-local-llm/castmates-review',
      inLanguage: 'en',
      datePublished: '2026-10-19',
      dateModified: '2026-12-18',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'Adult iPhone users evaluating an offline AI character chat app' },
      about: [
        { '@type': 'Thing', name: 'Castmates' },
        { '@type': 'Thing', name: 'On-device AI' },
        { '@type': 'Thing', name: 'AI roleplay' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/castmates-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Castmates Review', item: 'https://www.promptquorum.com/power-local-llm/castmates-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/castmates-review-hero-de.webp',
    title: 'Castmates-Rezension: Offline-KI-Charakterchat für das iPhone',
    seoTitle: 'Castmates-Rezension: Offline-KI-Charakterchat fürs iPhone',
    intro:
      'KI-Figuren-Chat: Castmates ist eine iPhone-App für Rollenspiele und Charakterchats, die im App Store unter dem Verkäufernamen Josip Markovic geführt wird und laut Datenschutzerklärung in Kroatien entwickelt und betrieben wird. Sie erschien erstmals am 6. Juli 2026. Diese Rezension gibt den App-Store-Eintrag, die Website und die Datenschutzerklärung wieder.',
    metaDescription:
      'Castmates-Rezension: kostenlose Offline-iPhone-App mit 35 KI-Charakteren, eigenen Charakteren und ohne Konto. Preise, Datenschutz und offene Punkte.',
    twitterDescription:
      'Castmates-Rezension: eine kostenlose, nicht quelloffene iPhone-App, die laut Entwickler KI-Charakterchats nach einem einmaligen Modell-Download auf dem Telefon ausführt. Preise, Datenschutz und Altersfreigabe laut Eintrag und Erklärung.',
    audience:
      'Erwachsene iPhone-Nutzer, die eine Offline-KI-Rollenspiel-App suchen und wissen müssen, was sie kostet, was das Telefon verlässt und was die Quellen nicht bestätigen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Castmates Rezension',
    targetKeywords: [
      'castmates app test',
      'offline ki charakter chat iphone',
      'ki rollenspiel app auf dem gerät',
      'ki begleiter app ohne konto',
      'castmates ai characters datenschutz',
      'offline rollenspiel chat ios',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad'],
    leadAnswerBlock:
      '**Castmates (Version 1.3.14, erschienen am 17. Dezember 2026) ist eine kostenlose App für iPhone und iPad, die laut Entwickler Charakterchats nach einem einmaligen Modell-Download von etwa 1,8 GB auf dem Gerät erzeugt.** Sie bietet 35 fertige Charaktere und braucht kein Konto.',
    quickAnswerTop: {
      de: {
        question: 'Läuft Castmates wirklich offline und kostenlos?',
        answer:
          'Laut Eintrag und Website ist die App kostenlos ladbar, und sobald das Modell installiert ist, werden Chats ohne Verbindung auf dem Telefon erzeugt. Die kostenlose Stufe ist begrenzt, Pro hebt das Limit auf. Anonyme Nutzungsstatistiken verlassen laut Datenschutzerklärung dennoch das Telefon.',
        bullets: [
          'Kostenlos im [App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) für iPhone und iPad, ab iOS 17.0.',
          '35 handgeschriebene Charaktere in 8 Genres sowie selbst erstellte Charaktere.',
          'Sitzungszusammenfassungen lassen Charaktere sich über Chats hinweg an Sie erinnern.',
          'Gruppenszenen und Feiertagscharaktere (Version 1.3.11): zwei Charaktere in einem Chat, nur in englischen Chats; sechs Winter-Nights-Charaktere bis 6. Januar.',
          'Sprachanrufe (Version 1.2.3): Sie sprechen laut mit einem Charakter; laut Website laufen Spracherkennung und Stimme auf dem iPhone, nur englische Stimmen, nach einem einmaligen Download von etwa 360 MB.',
          'Charakterkarten (Versionen 1.2.2 und 1.3.2): laut Website und Release Notes Import von SillyTavern-, Chub-, JanitorAI- und RisuAI-Karten sowie von CHARX- und BYAF-Dateien.',
          'Chat und Oberfläche auf Englisch sowie Spanisch, Französisch, Italienisch und Portugiesisch (Beta); Sprachanrufe nur auf Englisch. Eine Android- oder Desktop-Version wird nicht erwähnt.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Castmates?', anchor: 'what-is-castmates' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Preise', anchor: 'pricing' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Datenschutz und Netzwerknutzung', anchor: 'privacy' },
      { label: 'Altersfreigabe und Inhaltskontrollen', anchor: 'content-safety' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Vom Entwickler', anchor: 'from-the-maker' },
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
            text: 'Castmates ist eine nicht quelloffene iPhone-App für Rollenspiele mit KI-Charakteren, deren Modell laut Entwickler auf dem Telefon läuft, ohne Konto und mit begrenzter kostenloser Stufe.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, laden einmal ein Modell herunter und chatten dann mit fertigen oder selbst erstellten Charakteren; laut Entwickler werden die Gespräche auf dem Telefon erzeugt und gespeichert.',
          },
        ],
        items: [
          'Entwickler: ein einzelner App-Store-Verkäufer, ohne auf der Website genanntes Unternehmen und ohne öffentlichen Quellcode.',
          'Pflege: Die erste Veröffentlichung erfolgte am 6. Juli 2026, Version 1.3.14 folgte am 17. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.',
          'Reichweite: Der App Store zeigt einen Durchschnitt von 4,2 aus 5 Bewertungen, die App hat also kaum öffentliche Erfahrungswerte.',
          'Plattformen: iPhone und iPad ab iOS bzw. iPadOS 17.0, auf Englisch sowie in vier Beta-Sprachen (Spanisch, Französisch, Italienisch, Portugiesisch).',
          'Alter: Der Eintrag ordnet sie ab 18 ein, und der Mature-Modus liegt hinter Pro und einer Geburtsdatumsprüfung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf den App-Store-Eintrag, die Website des Entwicklers sowie dessen Datenschutz- und Inhaltsseiten. PromptQuorum hat die App weder installiert noch getestet oder gemessen.',
          },
        ],
      },
      overview: {
        id: 'what-is-castmates',
        title: 'Was ist Castmates?',
        content: [
          '**Castmates ist eine Rollenspiel-App, in der Sie mit fiktiven Charakteren chatten, die jeweils eine Hintergrundgeschichte, einen Eröffnungssatz und mehrere Szenarien haben.** Die Website nennt 35 handgeschriebene Charaktere in acht Genres (Begleiter, Romantik, Fantasy, Sci-Fi, Anime, Historisch, Mystery & Horror und Abenteuer), insgesamt 127 Szenarien, und sagt, die Charaktere antworteten mit Handlungen und Szenenbeschreibungen statt mit Einzeilern. Sie können auch einen Charakter mit Name, Tagline, Persona, Begrüßung, Aussehen, Tonfall, Tags und Eröffnungsszenario anlegen und einen Stil wie Freundschaft, Romantik, Mentoring, Rivalität oder Abenteuer wählen. Das Ereignis Winter Nights läuft bis 6. Januar und bringt sechs Feiertagscharaktere mit je einer dreiteiligen Geschichte.',
          'Der Untertitel im App Store lautet „Private offline story game“, und die App trägt ihren Namen nach ihrer Besetzung aus Charakteren, den „Castmates“.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Castmates wird über den App Store installiert; ein Android-Build, ein Desktop-Build oder Quellcode werden nicht angeboten.** Die folgenden Links sind die, die Eintrag und Entwickler-Website verwenden.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          { 'Plattform': 'iPhone und iPad', 'Bezugsquelle': '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) (iOS/iPadOS ab 17.0, 83 MB; Eintrag: bis 1,9 GB)' },
          { 'Plattform': 'Website', 'Bezugsquelle': '[get-castmates.com](https://get-castmates.com)' },
          { 'Plattform': 'Datenschutzerklärung', 'Bezugsquelle': '[get-castmates.com/privacy](https://get-castmates.com/privacy) (Stand 10. Oktober 2026)' },
          { 'Plattform': 'Inhalte und Sicherheit', 'Bezugsquelle': '[get-castmates.com/age-suitability](https://get-castmates.com/age-suitability)' },
          { 'Plattform': 'Nutzungsbedingungen', 'Bezugsquelle': '[get-castmates.com/terms](https://get-castmates.com/terms)' },
        ],
        note: 'Geprüfte Version: 1.3.14, laut App-Store-Eintrag am 17. Dezember 2026 veröffentlicht. Der Eintrag verlangt ein iPhone 12 Pro, 13 Pro, 14 oder neuer oder ein iPad mit mindestens 6 GB Arbeitsspeicher (die Release Note zu 1.2.8 vom 3. November hatte auch iPhones mit 4 GB genannt). Diese Release Note kündigte ein neues lokales Modell an; weder Eintrag noch Website nennen seinen Namen, der Entwickler hatte am 19. Oktober 2026 Impish Llama 3B angegeben. Die Website gibt den Modell-Download mit etwa 1,8 GB und den separaten Sprach-Download mit etwa 360 MB an (die Release Note zu 1.2.9 sprach von etwa 220 MB).',
      },
      pricing: {
        id: 'pricing',
        title: 'Preise',
        content: [
          '**Castmates ist kostenlos ladbar, und Pro wird als Monats- oder Jahresabo oder als einmaliger Lifetime-Kauf verkauft.** Die Preise stammen aus dem deutschen App Store und unterscheiden sich je nach Storefront. Abos verlängern sich, bis Sie im App Store kündigen.',
        ],
        columns: ['Tarif', 'Enthalten', 'Preis (DE-Store)'],
        rows: [
          { 'Tarif': 'Kostenlos', 'Enthalten': 'Pro Tag: 30 Nachr., 3 Anruf, 5 Gruppe; 1 eigener Charakter', 'Preis (DE-Store)': '0 €' },
          { 'Tarif': 'Pro monatlich', 'Enthalten': 'Unbegrenzt Nachrichten, Charaktere und Sprachanrufe, Mature-Modus', 'Preis (DE-Store)': '7,99 €/Monat' },
          { 'Tarif': 'Pro jährlich', 'Enthalten': 'Wie monatlich', 'Preis (DE-Store)': '34,99 €/Jahr' },
          { 'Tarif': 'Pro Lifetime', 'Enthalten': 'Wie monatlich, einmalig gekauft', 'Preis (DE-Store)': '49,99 €' },
        ],
        note: 'Der US-Store zeigt 6,99 $, 29,99 $ und 44,99 $. Die kostenlose Stufe enthält die gesamte Standardbesetzung und erfordert kein Konto. Die Release Notes nennen zusätzlich 5 kostenlose Gruppennachrichten pro Tag und 3 kostenlose importierte Charaktere; laut Website zählt eine importierte Karte weiterhin als eigener Charakter.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Einrichtung folgt der auf Website und Eintrag beschriebenen Reihenfolge; PromptQuorum hat diese Schritte nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'App installieren',
            whyItMatters: 'Laden Sie Castmates aus dem App Store; laut Website sind weder Registrierung noch E-Mail oder Profil nötig.',
          },
          {
            title: 'Modell per WLAN laden',
            whyItMatters: 'Beim ersten Start wird eine einmalige Modelldatei von etwa 1,8 GB geladen, die Sie später löschen können, um Speicher freizugeben. Danach funktioniert die App laut Entwickler ohne Verbindung.',
          },
          {
            title: 'Charakter wählen oder erstellen',
            whyItMatters: 'Wählen Sie einen fertigen Charakter samt Szenario oder bauen Sie einen eigenen; die kostenlose Stufe erlaubt einen eigenen Charakter.',
          },
          {
            title: 'Optional einen Sprachanruf ausprobieren',
            whyItMatters: 'Tippen Sie in einem Chat auf das Telefon-Symbol, um laut mit dem Charakter zu sprechen. Die Stimme ist ein einmaliger Download von etwa 360 MB, der seit Version 1.3.13 vorab per WLAN geladen wird, und die kostenlose Stufe erlaubt 3 Anruf-Nachrichten pro Tag.',
          },
          {
            title: 'Optional Pro freischalten',
            whyItMatters: 'Pro hebt das Tageslimit auf und ist für den Mature-Modus nötig; laut Inhaltsseite braucht das Gerät genug Arbeitsspeicher für das Mature-Modell.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder der folgenden Punkte stammt aus dem App-Store-Eintrag, der Website, der Datenschutzerklärung oder, wo gekennzeichnet, aus Aussagen des Entwicklers.**',
        ],
        items: [
          '**Sitzungsgedächtnis.** Die App fasst frühere Sitzungen zusammen, damit sich Charaktere an Sie erinnern; laut Datenschutzerklärung liegen die Erinnerungen auf dem Telefon und lassen sich löschen, indem man das Gedächtnis einer Unterhaltung entfernt.',
          '**Rückkehr in einen Chat.** Die Release Notes zu 1.1.7 ergänzen eine „Previously“-Zusammenfassung und antippbare Vorschlags-Chips nach der ersten Antwort eines Charakters.',
          '**Eigene Avatare.** Ein eigener Charakter kann seinen Avatar aus Ihrer Fotomediathek beziehen.',
          '**Sprachanrufe (1.2.3).** Tippen Sie in einem Chat auf das Telefon, um einen Charakter anzurufen. Release Notes und Website sagen, dass Spracherkennung und gesprochene Stimme beide auf dem iPhone laufen, Anrufe also auch offline funktionieren, mit ausschließlich englischen Stimmen und einem einmaligen Download von etwa 360 MB; die kostenlose Stufe enthält 3 Anruf-Nachrichten pro Tag. Der Entwickler nennt für die Erkennung Apples SpeechAnalyzer auf dem Gerät (iOS 26) bzw. SFSpeechRecognizer (frühere Versionen) und für die Stimme Kokoro (Aussage des Entwicklers). Seit Version 1.2.9 hat laut Release Notes jeder Charakter eine eigene Stimme, die am 26. Oktober genannte Stimm-Engine kann sich also geändert haben.',
          '**Charakterkarten (1.2.2 und 1.3.2).** Castmates importiert Karten von SillyTavern, Chub, JanitorAI und RisuAI als PNG oder JSON (V1, V2 und V3), samt Lorebooks und alternativen Begrüßungen, und exportiert eigene Charaktere als Karten. Version 1.3.2 ergänzte CHARX- und BYAF-Dateien, eingefügte Chub- oder RisuRealm-Links und laut Release Note 3 kostenlose importierte Charaktere. Ein API-Schlüssel ist nicht nötig.',
          '**Lorebooks und Chat-Bearbeitung (1.2.3).** Die Release Notes ergänzen Lorebooks, die eigenen Charakteren Weltdetails geben, die bei einem Stichwort ins Spiel kommen, und erlauben es, eine Charakterantwort zu bearbeiten, fortsetzen zu lassen oder einen Chat ab jeder Nachricht zu verzweigen.',
          '**Teilen und Benachrichtigungen (1.2.3).** Die Release Notes ergänzen eine Teilen-Karte für eine Lieblingsantwort, bei der nur die Karte geteilt wird, sowie optionale Benachrichtigungen: Charaktere können Sie zuerst anschreiben, und abends kann eine neue Szene warten; beides lässt sich unter Settings › Notifications abschalten.',
          '**Modellverwaltung.** Die Einstellungen enthalten die Verwaltung des Modells auf dem Gerät, eine Inhaltssperre per PIN und den Schalter für den Mature-Modus.',
          '**Akkuverbrauch.** Laut FAQ verbrauchen Antworten ähnlich viel Strom wie ein Spiel, und im Hintergrund läuft nichts; laut der Release Note zu 1.3.1 werden Nachrichten, die Charaktere während Ihrer Abwesenheit senden, im Hintergrund geschrieben.',
          '**Gruppenszenen (1.3.11).** Zwei Charaktere können sich einen Chat teilen; wer namentlich angesprochen wird, antwortet. Laut Release Note sind 5 Gruppennachrichten pro Tag kostenlos, Pro ist unbegrenzt, und Gruppenszenen funktionieren vorerst nur in englischen Chats.',
          '**Sprachen (1.3.0).** Sie können auf Spanisch, Französisch, Italienisch oder Portugiesisch (Beta) chatten und erhalten Antworten in dieser Sprache; ist das iPhone darauf eingestellt, ist auch die App übersetzt. Sprachanrufe gibt es nur auf Englisch.',
          '**Alte Chats und Schreibhilfe (1.3.4 und 1.3.5).** Die Release Notes ergänzen den Import von Chatverläufen aus SillyTavern, Chub, Character.AI (CAI Tools), Agnai, RisuAI, oobabooga oder KoboldAI Lite und eine Schaltfläche „Write for me“ mit drei Antwortvorschlägen.',
          '**Winter Nights (1.3.11).** Ein Feiertagsereignis bis 6. Januar mit sechs neuen Charakteren (Santa, Mrs. Claus, Sable, Rowan, Theo und Clara) und neuen Feiertagsszenen für sechs vorhandene.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Laut Entwickler bleiben Gespräche, eigene Charaktere, Avatare und Erinnerungen auf dem iPhone, und das Unternehmen erhält, sieht oder speichert sie nie.** Die Erklärung nennt eine Art von Fremd-Download: die einmaligen Sprachmodell-Dateien von models.get-castmates.com, gehostet bei Cloudflare R2.',
          'Das App-Store-Label lautet „Nicht mit dir verknüpfte Daten“, passend zur [Datenschutzerklärung](https://get-castmates.com/privacy) (zuletzt aktualisiert am 10. Oktober 2026), die angibt, dass anonyme Nutzungsereignisse an Mixpanel gehen (App-Starts, Onboarding-Fortschritt, Paywall-Aufrufe und Nachrichtenzahlen, verknüpft mit einer zufälligen Kennung auf dem Gerät, bei deaktivierter IP-basierter Ortung) und dass RevenueCat den Abostatus über eine anonymisierte App-Nutzer-ID verwaltet. Die Erklärung sagt, diese Ereignisse enthielten keine Nachrichteninhalte und nichts, was Sie identifiziert, und nennt keine Speicherdauer bei Mixpanel. Käufe laufen über Apple.',
          '**Die Datenschutzerklärung erwähnt Sprachanrufe (1.2.3) nicht.** Sie wurde zuletzt am 10. Oktober 2026 aktualisiert, vor deren Erscheinen, und sagt nichts zu Spracherkennung, Sprachausgabe oder Sprach-Download. Laut Website und Release Notes laufen Erkennung und Stimme beide auf dem Telefon, das Audio bleibt demnach auf dem Gerät; der einmalige Sprach-Download von etwa 360 MB ist ein zweiter Fremd-Download, und die Quellen sagen nicht, wo er gehostet wird. Die Release Note zu 1.3.3 beschreibt außerdem einen 48-MB-Download nur per WLAN, der im Hintergrund eintrifft.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die App ist nicht quelloffen, daher lassen sich diese Angaben nicht im Code prüfen, und PromptQuorum hat den Netzwerkverkehr nicht geprüft. Wer vertrauliche Daten verarbeitet, sollte das Verhalten auf dem eigenen Gerät prüfen.',
          },
        ],
      },
      contentSafety: {
        id: 'content-safety',
        title: 'Altersfreigabe und Inhaltskontrollen',
        content: [
          '**Der App Store stuft Castmates ab 18 ein und nennt häufige sexuelle Inhalte oder Nacktheit sowie anzügliche Themen; die Inhaltsseite des Entwicklers sagt, die App laufe standardmäßig in einem Safe-for-Work-Modus (ohne explizite Inhalte); die Altersfreigabe bleibt ab 18.** Die Details stammen von dieser Seite, und PromptQuorum hat nicht getestet, wie gut die Kontrollen greifen.',
        ],
        items: [
          '**Standardmodus.** Romantik und reife Themen kommen vor, doch eine Schutzfunktion auf dem Gerät blendet intime Szenen ab; die Seite sagt „Castmates is not a pornography app“.',
          '**Mature-Modus.** Optional und für Erwachsene: Er erfordert ein aktives Pro-Abo, eine einmalige Geburtsdatumsprüfung (Angaben unter 18 werden abgelehnt), die PIN, falls gesetzt, und genug Gerätespeicher für das Mature-Modell.',
          '**PIN-Inhaltssperre.** Eltern oder Erziehungsberechtigte können in den Einstellungen eine PIN setzen; sie wird nur als gesalzener Hash gespeichert.',
          '**Immer gesperrt.** Laut dieser Seite soll ein Filter auf dem Gerät für Chatnachrichten und erstellte Charaktere in jedem Modus jede Sexualisierung Minderjähriger und andere eindeutig illegale Inhalte blockieren.',
          '**Melden.** Jede KI-Nachricht und jeder Charakter hat eine Melden-Funktion.',
          '**Nur Fiktion.** Die Charaktere sind fiktiv und keine Quelle für medizinische, rechtliche oder psychologische Beratung, auch nicht als Coach- oder Mentor-Personas.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Erwachsene, die Charakter-Rollenspiele ohne Konto wollen.** Die kostenlose Stufe deckt die Standardbesetzung ab.',
          '**Menschen, die Chats lieber auf dem Telefon behalten.** Laut Entwickler wird nichts hochgeladen, mit den Einschränkungen im Datenschutzabschnitt.',
          '**Hobbyautoren, die eigene Charaktere möchten.** Eigene Charaktere haben Felder für Persona, Tonfall und Eröffnungsszenario.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität im Praxistest.** PromptQuorum hat die App nicht ausgeführt; Antwortqualität, Geschwindigkeit, Akkuverbrauch und die tatsächliche Stärke des Inhaltsfilters sind nicht bewertet.',
          '**Sprachanrufe und Kartenimport.** PromptQuorum hat keines von beiden ausprobiert. Die Erkennung und Stimme auf dem Gerät, der Sprach-Download von 360 MB und die unterstützten Kartenformate stammen von Website, Release Notes und Entwickler, und die Datenschutzerklärung ist älter als die Sprachanrufe. Auch Gruppenszenen und die übersetzte Oberfläche wurden nicht ausprobiert, und keine Quelle nennt das aktuelle Modell.',
          '**Quellcode und Lizenz.** Die App ist nicht quelloffen, ein öffentliches Repository wurde nicht gefunden.',
          '**Datenverkehr.** PromptQuorum hat den Netzwerkverkehr nicht geprüft; die in der Erklärung beschriebenen Analysen sind daher nicht unabhängig verifiziert.',
          '**Unternehmensangaben.** Die Website zeigt „© 2026 Castmates“ und eine Support-E-Mail, die Copyright-Zeile im App Store nennt Markovic Software, obrt za usluge, und die Datenschutzerklärung nennt keine juristische Person.',
          '**Erfahrungswerte.** Die App ist gut fünf Monate alt, und die Quellen machen keine Support-Zusage.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Hauptunterschied'],
        rows: [
          { 'App': '[SillyTavern](/de/local-llms/sillytavern-review)', 'Plattformen': 'Windows, macOS, Linux, Web', 'Preis / Lizenz': 'Kostenlos / AGPL 3.0', 'Hauptunterschied': 'Quelloffene Rollenspiel-Oberfläche für Modell-Backends, die Sie selbst betreiben' },
          { 'App': '[Private Mind](/de/power-local-llm/private-mind-review)', 'Plattformen': 'iOS, Android', 'Preis / Lizenz': 'Kostenlos / MIT', 'Hauptunterschied': 'Quelloffener Offline-Chat mit Dokumenten-Q&A, nicht auf Rollenspiel ausgerichtet' },
          { 'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)', 'Plattformen': 'iOS, Android', 'Preis / Lizenz': 'Kostenlos / MIT', 'Hauptunterschied': 'Quelloffener On-Device-Client mit eigener Modellwahl' },
          { 'App': '[MemoryAI](/de/power-local-llm/memoryai-review)', 'Plattformen': 'iOS, Android', 'Preis / Lizenz': 'Kostenlos / nicht quelloffen', 'Hauptunterschied': 'Offline-Chat mit editierbarem Gedächtnis und PIN-gesperrtem Kindermodus' },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Hat Castmates Sprachchat?',
            a: 'Ja, seit Version 1.2.3: Tippen Sie in einem Chat auf das Telefon, um einen Charakter anzurufen. Laut Website und Release Notes laufen Spracherkennung und Stimme auf dem iPhone, es gibt nur englische Stimmen, ein einmaliger Sprach-Download von etwa 360 MB ist nötig, und die kostenlose Stufe erlaubt 3 Anruf-Nachrichten pro Tag. PromptQuorum hat es nicht ausprobiert.',
          },
          {
            q: 'Kann ich Charakterkarten aus SillyTavern oder anderen Apps importieren?',
            a: 'Laut Website ja: Castmates importiert Karten von SillyTavern, Chub, JanitorAI und RisuAI als PNG oder JSON (V1, V2 und V3), samt Lorebooks, und kann eigene Charaktere exportieren. Version 1.3.2 ergänzte CHARX- und BYAF-Dateien sowie Chub- oder RisuRealm-Links. Laut Release Note sind die ersten 3 Importe kostenlos; laut Website zählt eine importierte Karte als eigener Charakter. PromptQuorum hat den Import nicht getestet.',
          },
          {
            q: 'Funktioniert sie ohne Internetverbindung?',
            a: 'Laut Entwickler ja, sobald das Modell installiert ist, und laut Website funktionieren Sprachanrufe nach dem Sprach-Download ebenfalls offline. Der Modell-Download, der Sprach-Download, Käufe und die in der Datenschutzerklärung beschriebenen anonymen Nutzungsstatistiken benötigen das Netzwerk.',
          },
          {
            q: 'Kann ich sie auf einem iPad oder Android-Telefon nutzen?',
            a: 'Der Eintrag erlaubt iPhone und iPad ab Version 17.0; keine der Quellen erwähnt eine Android-Version. Der Eintrag nennt iPhone 12 Pro, 13 Pro, 14 oder neuer oder ein iPad mit mindestens 6 GB Arbeitsspeicher.',
          },
          {
            q: 'Wird mein Chat zum Training eines Modells verwendet?',
            a: 'Laut App-Store-Eintrag wird nichts auf den Servern des Entwicklers protokolliert oder zum Training von Modellen verwendet. Die Datenschutzerklärung sagt, das Unternehmen erhalte, sehe oder speichere Gespräche nie. PromptQuorum hat das nicht überprüft.',
          },
          {
            q: 'Kann ich das Modell löschen?',
            a: 'Ja, laut Website lässt sich die Modelldatei löschen, um Speicher freizugeben; sie wird erneut geladen, wenn Sie chatten möchten.',
          },
          {
            q: 'Welche Sprachen unterstützt Castmates?',
            a: 'Englisch sowie seit Version 1.3.0 Spanisch, Französisch, Italienisch und Portugiesisch als Beta, für den Chat und, wenn das iPhone auf diese Sprache eingestellt ist, für die Oberfläche. Deutsch nennt keine der Quellen. Sprachanrufe und Gruppenszenen gibt es nur auf Englisch.',
          },
          {
            q: 'Können zwei Charaktere gleichzeitig mit mir chatten?',
            a: 'Ja, seit Version 1.3.11. Eine Gruppenszene starten Sie über Discover oder über das More-Menü eines Chats. Laut Release Note sind 5 Gruppennachrichten pro Tag kostenlos, Pro ist unbegrenzt, und es funktioniert vorerst nur in englischen Chats.',
          },
          {
            q: 'Nutzt Castmates noch Impish Llama 3B als lokales Modell?',
            a: 'Eintrag und Website nennen das aktuelle Modell nicht. Der Entwickler hatte am 19. Oktober 2026 Impish Llama 3B (auf Llama 3 basierend, Q4_K_M, über llama.cpp) genannt; die Release Note zu 1.2.8 vom 3. November kündigte ein neues, kleineres lokales Modell an.',
          },
          {
            q: 'Heißt es Castmates oder Cast Mates?',
            a: 'Laut Website ist es ein Wort: Castmates. Der Name bezieht sich auf die Besetzung der Charaktere, mit denen Sie chatten, jeder davon ein Castmate.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          'Josip Markovic, der Entwickler hinter Castmates, hat Folgendes zur App und zu den Gründen für ihre Entwicklung mitgeteilt. Es wird als eigene Worte des Entwicklers wiedergegeben, zur besseren Lesbarkeit leicht redigiert, nicht als unabhängige redaktionelle Einschätzung von PromptQuorum:',
          '„Ich habe Castmates gebaut, weil jede Charakter-App, die ich ausprobiert habe, ein Konto wollte und jede Nachricht an einen Server schickte. Ein 3B-Modell auf einem Telefon klang zu klein für echte Geschichten, deshalb ging der Großteil der Arbeit darauf, es eine Szene halten zu lassen: Sitzungszusammenfassungen, damit sich Charaktere an Sie erinnern, Schutzmechanismen, die erkennen, wenn das Modell aus der Rolle fällt, und viele Eval-Läufe auf einem Mac, bevor etwas erscheint. Als Nächstes kommen ein schnellerer erster Download und saisonale Charaktere, beginnend mit drei Halloween-Charakteren.“',
          'Update des Entwicklers, 26. Oktober 2026 (vor 1.2.8): Version 1.2.2 brachte Import und Export von Charakterkarten, Version 1.2.3 brachte Sprachanrufe, und drei Halloween-Charaktere erweiterten die Besetzung auf 35 Charaktere und 127 Szenarien. Laut Entwickler sind Modell, RAM-Anforderung und Datenschutzlabel unverändert.',
        ],
        note: '— Josip Markovic, Entwickler',
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Castmates ist eine kostenlose iPhone-Rollenspiel-App, die laut Entwickler ihren Charakterchat auf dem Gerät ausführt, mit 35 fertigen Charakteren, eigenen Charakteren, Gruppenszenen, Sitzungsgedächtnis und Alterskontrollen für den optionalen Mature-Modus. Sie wird häufig aktualisiert: Version 1.3.14 erschien am 17. Dezember 2026. Dagegen steht: Sie ist nicht quelloffen, gut fünf Monate alt, von wenigen Nutzern bewertet, Sprachen außer Englisch sind noch Beta, und sie braucht ein neueres iPhone mit mindestens 6 GB Arbeitsspeicher. Sie eignet sich für Erwachsene, die Charakterchat ohne Konto wollen und eine junge, geschlossene App akzeptieren; wer offenen Code und eigene Modelle möchte, kann [SillyTavern](/de/local-llms/sillytavern-review) oder [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Castmates im App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) — Preis, Versionshistorie, Anforderungen, Altersfreigabe und Datenschutzlabel.',
          '[Castmates-Website](https://get-castmates.com) — Funktionen, Preise, Angaben zur Ausführung auf dem Gerät und FAQ.',
          '[Castmates-Datenschutzerklärung](https://get-castmates.com/privacy) — Datenverarbeitung, Analysen und Modell-Hosting, zuletzt aktualisiert am 10. Oktober 2026.',
          '[Castmates-Seite zu Inhalten und Sicherheit](https://get-castmates.com/age-suitability) — Altersprüfung, Mature-Modus und Inhaltsfilter. Stand 30. Juni 2026.',
          'Nachricht des Entwicklers an PromptQuorum, 26. Oktober 2026 — aktualisierte Charakter- und Szenarienzahlen, die Spracherkennungs- und Stimm-Engines auf dem Gerät und Details zum Kartenimport; nicht unabhängig verifiziert.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[SillyTavern-Rezension](/de/local-llms/sillytavern-review) — die quelloffene Rollenspiel-Oberfläche.',
          '[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine kostenlose, MIT-lizenzierte Offline-Chat-App für iPhone und Android.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener On-Device-Chat-Client für iOS und Android.',
          '[MemoryAI-Rezension](/de/power-local-llm/memoryai-review) — eine kostenlose Offline-Chat-App mit editierbarem Gedächtnis.',
          '[Pajdo-Rezension](/de/power-local-llm/pajdo-review) — ein Apple-Health-Begleiter vom selben Entwickler, dessen Fragen auf dem iPhone beantwortet werden.',
          '[Lyonesse-Rezension](/de/power-local-llm/lyonesse-review) — eine On-Device-App für Transkription und Dokumenten-Chat vom selben Entwickler.',
          '[Die besten lokalen LLM-Apps für iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — die breitere Übersicht für das iPhone.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/castmates-review-hero-es.webp',
    title: 'Reseña de Castmates: chat de personajes con IA sin conexión para iPhone',
    seoTitle: 'Reseña de Castmates: chat de personajes con IA offline',
    intro:
      'Personajes IA: Castmates es una app para iPhone de rol y chat con personajes, publicada en el App Store con el nombre de vendedor Josip Markovic y, según su política de privacidad, desarrollada y operada desde Croacia. Se lanzó por primera vez el 6 de julio de 2026. Esta reseña refleja su ficha del App Store, su sitio web y su política de privacidad tal como se comprobaron el 18 de diciembre de 2026.',
    metaDescription:
      'Reseña de Castmates: app gratis para iPhone sin conexión con 35 personajes de IA, personajes propios y sin cuenta. Precios, privacidad y dudas abiertas.',
    twitterDescription:
      'Reseña de Castmates: una app gratuita para iPhone, de código cerrado, que dice ejecutar el chat de personajes con IA en el teléfono tras una descarga única del modelo. Precios, privacidad y controles de edad según la ficha y la política.',
    audience:
      'Usuarios adultos de iPhone que quieren una app de rol con IA sin conexión y necesitan saber cuánto cuesta, qué sale del teléfono y qué no confirman las fuentes.',
    readTime: '8 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Castmates',
    targetKeywords: [
      'reseña castmates app',
      'chat de personajes ia sin conexión iphone',
      'app de rol con ia en el dispositivo',
      'app de compañero ia sin cuenta',
      'castmates ai characters privacidad',
      'chat de rol offline ios',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad'],
    leadAnswerBlock:
      '**Castmates (versión 1.3.14, publicada el 17 de diciembre de 2026) es una app gratuita para iPhone y iPad que, según su desarrollador, genera los chats con personajes en el dispositivo tras una descarga única de unos 1,8 GB.** Trae 35 personajes y no pide cuenta.',
    quickAnswerTop: {
      es: {
        question: '¿Castmates funciona de verdad sin conexión y es gratis?',
        answer:
          'Según su ficha y su sitio web, la app se descarga gratis y, una vez instalado el modelo, los chats se generan en el teléfono sin conexión. El nivel gratuito tiene límites y Pro los elimina. Según la política de privacidad, las estadísticas de uso anónimas sí salen del teléfono.',
        bullets: [
          'Gratis en el [App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) para iPhone y iPad, con iOS 17.0 o posterior.',
          '35 personajes escritos a mano en 8 géneros, más personajes que creas tú.',
          'Los resúmenes de sesión permiten que los personajes te recuerden entre chats.',
          'Escenas en grupo y personajes navideños (versión 1.3.11): dos personajes en un chat, solo en inglés; seis personajes de Winter Nights hasta el 6 de enero.',
          'Llamadas de voz (versión 1.2.3): hablas en voz alta con un personaje; según el sitio web, el reconocimiento de voz y la voz se ejecutan en el iPhone, solo con voces en inglés, tras una descarga única de unos 360 MB.',
          'Fichas de personaje (versiones 1.2.2 y 1.3.2): según la web y las notas de versión, importa fichas de SillyTavern, Chub, JanitorAI y RisuAI, además de archivos CHARX y BYAF.',
          'Chat e interfaz en inglés, más español, francés, italiano y portugués (beta); las llamadas de voz son solo en inglés. No se menciona versión para Android ni escritorio.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Castmates?', anchor: 'what-is-castmates' },
      { label: 'Dónde conseguirla', anchor: 'get-it' },
      { label: 'Precios', anchor: 'pricing' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Privacidad y uso de red', anchor: 'privacy' },
      { label: 'Clasificación por edad y controles de contenido', anchor: 'content-safety' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'La voz del creador', anchor: 'from-the-maker' },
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
            text: 'Castmates es una app de código cerrado para iPhone de rol con personajes de IA cuyo modelo, según el desarrollador, se ejecuta en el teléfono, sin cuenta y con un nivel gratuito limitado.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas, descargas un modelo una vez y chateas con personajes ya hechos o creados por ti; el desarrollador dice que las conversaciones se generan y se guardan en el teléfono.',
          },
        ],
        items: [
          'Desarrollador: un único vendedor del App Store, sin empresa nombrada en el sitio web y sin código fuente público.',
          'Mantenimiento: la primera versión salió el 6 de julio de 2026 y la 1.3.14 el 17 de diciembre de 2026, así que no corresponde ningún aviso de proyecto abandonado.',
          'Alcance: el App Store muestra una media de 4,2 con 5 valoraciones, por lo que la app tiene poco historial público.',
          'Plataformas: iPhone y iPad con iOS o iPadOS 17.0 o posterior, en inglés y en cuatro idiomas en beta (español, francés, italiano y portugués).',
          'Edad: la ficha la clasifica para mayores de 18 y el modo Mature queda tras Pro y una comprobación de fecha de nacimiento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en la ficha del App Store, el sitio web del desarrollador y sus páginas de privacidad y contenido. PromptQuorum no ha instalado, probado ni medido la app.',
          },
        ],
      },
      overview: {
        id: 'what-is-castmates',
        title: '¿Qué es Castmates?',
        content: [
          '**Castmates es una app de rol en la que chateas con personajes ficticios, cada uno con una historia, una frase de apertura y varios escenarios.** El sitio web enumera 35 personajes escritos a mano en ocho géneros (Compañeros, Romance, Fantasía, Ciencia ficción, Anime, Histórico, Misterio y terror y Aventura), 127 escenarios en total, y dice que los personajes responden con acciones y ambientación en lugar de frases sueltas. También puedes crear un personaje con nombre, lema, personalidad, saludo, aspecto, tono, etiquetas y un escenario inicial, y elegir un estilo como Amistad, Romance, Mentoría, Rivalidad o Aventura. El evento Winter Nights, activo hasta el 6 de enero, añade seis personajes navideños, cada uno con una historia en tres partes.',
          'El subtítulo en el App Store es «Private offline story game», y la app toma su nombre de su reparto de personajes, los «castmates».',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Castmates se instala desde el App Store; no se ofrece versión para Android, para escritorio ni código fuente.** Los enlaces de abajo son los que usan la ficha y el sitio del desarrollador.',
        ],
        columns: ['Plataforma', 'Dónde conseguirla'],
        rows: [
          { 'Plataforma': 'iPhone y iPad', 'Dónde conseguirla': '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) (iOS/iPadOS 17.0+, 83 MB; ficha: hasta 1,9 GB)' },
          { 'Plataforma': 'Sitio web', 'Dónde conseguirla': '[get-castmates.com](https://get-castmates.com)' },
          { 'Plataforma': 'Política de privacidad', 'Dónde conseguirla': '[get-castmates.com/privacy](https://get-castmates.com/privacy) (actualizada el 10 de octubre de 2026)' },
          { 'Plataforma': 'Contenido y seguridad', 'Dónde conseguirla': '[get-castmates.com/age-suitability](https://get-castmates.com/age-suitability)' },
          { 'Plataforma': 'Términos', 'Dónde conseguirla': '[get-castmates.com/terms](https://get-castmates.com/terms)' },
        ],
        note: 'Versión analizada: 1.3.14, publicada el 17 de diciembre de 2026 según la ficha de App Store. La ficha exige un iPhone 12 Pro, 13 Pro, 14 o posterior, o un iPad con 6 GB de memoria o más (la nota de la 1.2.8, del 3 de noviembre, mencionaba también iPhones de 4 GB). Esa nota anunció un nuevo modelo local; ni la ficha ni la web lo nombran, y el desarrollador había citado Impish Llama 3B el 19 de octubre de 2026. La web indica unos 1,8 GB para el modelo y unos 360 MB para la descarga de voz aparte (la nota de la 1.2.9 hablaba de unos 220 MB).',
      },
      pricing: {
        id: 'pricing',
        title: 'Precios',
        content: [
          '**Castmates se descarga gratis, y Pro se vende como suscripción mensual o anual o como compra única de por vida.** Los precios de abajo son del App Store de España a 18 de diciembre de 2026 y varían según la tienda. Las suscripciones se renuevan hasta que las canceles en el App Store.',
        ],
        columns: ['Plan', 'Qué incluye', 'Precio (tienda ES)'],
        rows: [
          { 'Plan': 'Gratis', 'Qué incluye': 'Al día: 30 mens., 3 de llamada, 5 de grupo; 1 propio', 'Precio (tienda ES)': '0 €' },
          { 'Plan': 'Pro mensual', 'Qué incluye': 'Mensajes, personajes y llamadas de voz ilimitados, modo Mature', 'Precio (tienda ES)': '7,99 €/mes' },
          { 'Plan': 'Pro anual', 'Qué incluye': 'Igual que el mensual', 'Precio (tienda ES)': '34,99 €/año' },
          { 'Plan': 'Pro de por vida', 'Qué incluye': 'Igual que el mensual, pago único', 'Precio (tienda ES)': '49,99 €' },
        ],
        note: 'La tienda de EE. UU. muestra 6,99 $, 29,99 $ y 44,99 $. El nivel gratuito incluye todo el reparto estándar y no requiere cuenta. Las notas de versión añaden 5 mensajes de grupo gratis al día y 3 personajes importados gratis; la web aún dice que una ficha importada cuenta como personaje propio.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**La configuración sigue el orden descrito en el sitio web y la ficha; PromptQuorum no ha ejecutado estos pasos.**',
        ],
        numberedItems: [
          {
            title: 'Instala la app',
            whyItMatters: 'Descarga Castmates desde el App Store; según el sitio web, no hace falta registro, correo ni perfil.',
          },
          {
            title: 'Descarga el modelo con Wi-Fi',
            whyItMatters: 'El primer arranque descarga un archivo de modelo único de unos 1,8 GB, que puedes borrar después para liberar espacio. Luego, según el desarrollador, la app funciona sin conexión.',
          },
          {
            title: 'Elige o crea un personaje',
            whyItMatters: 'Escoge uno de los personajes listos y un escenario, o crea el tuyo; el nivel gratuito permite un personaje propio.',
          },
          {
            title: 'Opcionalmente, prueba una llamada de voz',
            whyItMatters: 'Toca el teléfono en un chat para hablar en voz alta con el personaje. La voz es una descarga única de unos 360 MB, que desde la versión 1.3.13 se baja por adelantado con Wi-Fi, y el plan gratuito permite 3 mensajes de llamada al día.',
          },
          {
            title: 'Desbloquea Pro si quieres',
            whyItMatters: 'Pro elimina el límite diario y es necesario para el modo Mature; según la página de contenido, el dispositivo necesita memoria suficiente para ejecutar el modelo Mature.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede de la ficha del App Store, del sitio web, de la política de privacidad o, donde se indica, de declaraciones del propio desarrollador.**',
        ],
        items: [
          '**Memoria de sesión.** La app resume sesiones anteriores para que los personajes te recuerden; la política de privacidad dice que los recuerdos se guardan en el teléfono y se pueden borrar eliminando la memoria de una conversación.',
          '**Volver a un chat.** Las notas de la versión 1.1.7 añaden un resumen «Previously» y botones de sugerencia tras la primera respuesta de un personaje.',
          '**Avatares propios.** Un personaje propio puede tomar su avatar de tu fototeca.',
          '**Llamadas de voz (1.2.3).** Toca el teléfono en un chat para llamar a un personaje. Las notas de la versión y el sitio web dicen que el reconocimiento de voz y la voz hablada se ejecutan en el iPhone, así que las llamadas también funcionan sin conexión, solo con voces en inglés y una descarga única de unos 360 MB; el plan gratuito incluye 3 mensajes de llamada al día. El desarrollador nombra el SpeechAnalyzer de Apple en el dispositivo (iOS 26) o SFSpeechRecognizer (versiones anteriores) para el reconocimiento y Kokoro para la voz (declaración del desarrollador). Desde la versión 1.2.9 cada personaje tiene su propia voz, según las notas, así que el motor de voz citado el 26 de octubre puede haber cambiado.',
          '**Fichas de personaje (1.2.2 y 1.3.2).** Castmates importa fichas de SillyTavern, Chub, JanitorAI y RisuAI en PNG o JSON (V1, V2 y V3), con lorebooks y saludos alternativos, y exporta tus personajes como fichas. La versión 1.3.2 añadió archivos CHARX y BYAF, enlaces pegados de Chub o RisuRealm y, según su nota, 3 personajes importados gratis. No hace falta clave de API.',
          '**Lorebooks y edición del chat (1.2.3).** Las notas de la versión añaden lorebooks, que dan a tus personajes propios detalles del mundo que entran en juego cuando aparece una palabra clave, y permiten editar lo que dijo un personaje, hacer que continúe o ramificar un chat desde cualquier mensaje.',
          '**Compartir y notificaciones (1.2.3).** Las notas de la versión añaden una tarjeta para compartir una respuesta favorita, de la que solo se comparte la tarjeta, y notificaciones opcionales: los personajes pueden escribirte primero y una escena nueva puede esperarte por la tarde; ambas se desactivan en Settings › Notifications.',
          '**Control del modelo.** Los ajustes incluyen la gestión del modelo en el dispositivo, un bloqueo de contenido con PIN y el interruptor del modo Mature.',
          '**Uso de batería.** Las preguntas frecuentes dicen que las respuestas consumen energía como un juego y que nada se ejecuta en segundo plano; la nota de la 1.3.1 dice que los mensajes que los personajes envían mientras no estás se escriben en segundo plano.',
          '**Escenas en grupo (1.3.11).** Dos personajes pueden compartir un chat; si nombras a uno, responde ese. Según la nota de versión, hay 5 mensajes de grupo gratis al día, Pro es ilimitado y por ahora solo funciona en chats en inglés.',
          '**Idiomas (1.3.0).** Puedes chatear en español, francés, italiano o portugués (beta) y recibir respuesta en ese idioma; con el iPhone en uno de ellos, la app también aparece traducida. Las llamadas de voz son solo en inglés.',
          '**Chats anteriores y ayuda al escribir (1.3.4 y 1.3.5).** Las notas añaden la importación de historiales de SillyTavern, Chub, Character.AI (CAI Tools), Agnai, RisuAI, oobabooga o KoboldAI Lite, y un botón «Write for me» que propone tres respuestas.',
          '**Winter Nights (1.3.11).** Un evento navideño hasta el 6 de enero con seis personajes nuevos (Santa, Mrs. Claus, Sable, Rowan, Theo y Clara) y escenas navideñas nuevas para seis ya existentes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de red',
        content: [
          '**El desarrollador dice que las conversaciones, los personajes propios, los avatares y los recuerdos se quedan en el iPhone y que la empresa nunca los recibe, ve ni almacena.** La política nombra un tipo de descarga remota: los archivos del modelo de lenguaje, que se bajan una vez desde models.get-castmates.com en Cloudflare R2.',
          'La etiqueta del App Store dice «Datos no vinculados contigo», en línea con la [política de privacidad](https://get-castmates.com/privacy), actualizada por última vez el 10 de octubre de 2026, que dice que los eventos de uso anónimos van a Mixpanel (aperturas de la app, progreso de incorporación, vistas del muro de pago y recuento de mensajes, ligados a un identificador aleatorio del dispositivo, con la ubicación por IP desactivada) y que RevenueCat gestiona el estado de la suscripción mediante un ID de usuario de app anonimizado. La política afirma que estos eventos no contienen mensajes ni nada que te identifique, y no indica cuánto tiempo los conserva Mixpanel. Las compras pasan por Apple.',
          '**La política de privacidad no menciona las llamadas de voz (1.2.3).** Se actualizó por última vez el 10 de octubre de 2026, antes de su lanzamiento, y no dice nada sobre el reconocimiento de voz, la salida de voz ni la descarga de voz. Según el sitio web y las notas de la versión, el reconocimiento y la voz se ejecutan en el teléfono, por lo que el audio se queda en el dispositivo; la descarga de voz única de unos 360 MB es una segunda descarga remota, y las fuentes no indican dónde se aloja. La nota de la 1.3.3 describe además una descarga de 48 MB, solo con Wi-Fi, que llega en segundo plano.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La app es de código cerrado, así que ninguna de estas afirmaciones puede comprobarse en el código, y PromptQuorum no ha auditado el tráfico de red. Quien maneje datos confidenciales debería verificar el comportamiento en su propio dispositivo.',
          },
        ],
      },
      contentSafety: {
        id: 'content-safety',
        title: 'Clasificación por edad y controles de contenido',
        content: [
          '**El App Store clasifica Castmates para mayores de 18 y señala contenido sexual o desnudez frecuentes y temas sugerentes; la página de contenido del desarrollador dice que por defecto funciona en un modo «safe-for-work» (sin contenido explícito); la clasificación sigue siendo para mayores de 18.** Los detalles proceden de esa página, y PromptQuorum no ha probado la eficacia de los controles.',
        ],
        items: [
          '**Modo predeterminado.** Aparecen romance y temas maduros, pero una protección en el dispositivo funde a negro las escenas íntimas; la página dice «Castmates is not a pornography app».',
          '**Modo Mature.** Opcional y para adultos: requiere un plan Pro activo, una comprobación única de fecha de nacimiento (se rechazan fechas de menores de 18), el PIN si hay uno y memoria suficiente en el dispositivo para el modelo maduro.',
          '**Bloqueo de contenido con PIN.** Un padre, madre o tutor puede fijar un PIN en Ajustes; solo se guarda como hash con sal.',
          '**Siempre bloqueado.** Según esa página, un filtro en el dispositivo para mensajes y personajes creados está pensado para bloquear en todos los modos cualquier sexualización de menores y otros contenidos claramente ilegales.',
          '**Denuncias.** Cada mensaje de la IA y cada personaje tiene una acción Denunciar.',
          '**Solo ficción.** Los personajes son ficticios y no son fuente de consejo médico, legal ni psicológico, tampoco los de tipo coach o mentor.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Adultos que quieren rol con personajes sin crear una cuenta.** El nivel gratuito cubre el reparto estándar.',
          '**Quienes prefieren que los chats se queden en el teléfono.** El desarrollador dice que no se sube nada, con las salvedades de la sección de privacidad.',
          '**Escritores aficionados que quieren sus propios personajes.** Los personajes propios tienen campos de personalidad, tono y escenario inicial.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad en el uso real.** PromptQuorum no ejecutó la app, así que no se evalúan la calidad de las respuestas, la velocidad, el uso de batería ni la eficacia real del filtro de contenido.',
          '**Llamadas de voz e importación de tarjetas.** PromptQuorum no probó ninguna de las dos. El reconocimiento y la voz en el dispositivo, la descarga de voz de 360 MB y los formatos de tarjeta admitidos proceden del sitio web, las notas de la versión y el desarrollador, y la política de privacidad es anterior a las llamadas de voz. Tampoco se probaron las escenas en grupo ni la interfaz traducida, y ninguna fuente nombra el modelo actual.',
          '**Código fuente y licencia.** La app es de código cerrado y no se encontró ningún repositorio público.',
          '**Tráfico.** PromptQuorum no ha auditado el tráfico de red, por lo que la analítica descrita en la política no está verificada de forma independiente.',
          '**Datos de la empresa.** El sitio web muestra «© 2026 Castmates» y un correo de soporte, la línea de copyright del App Store nombra a Markovic Software, obrt za usluge, y la política de privacidad no indica una entidad legal.',
          '**Trayectoria.** La app tiene algo más de cinco meses y las fuentes no ofrecen ningún compromiso de soporte.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          { 'App': '[SillyTavern](/es/local-llms/sillytavern-review)', 'Plataformas': 'Windows, macOS, Linux, web', 'Precio / licencia': 'Gratis / AGPL 3.0', 'Diferencia clave': 'Interfaz de rol de código abierto para backends de modelos que ejecutas tú' },
          { 'App': '[Private Mind](/es/power-local-llm/private-mind-review)', 'Plataformas': 'iOS, Android', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': 'Chat sin conexión de código abierto con preguntas sobre documentos, no centrado en rol' },
          { 'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)', 'Plataformas': 'iOS, Android', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': 'Cliente en el dispositivo de código abierto donde eliges tus modelos' },
          { 'App': '[MemoryAI](/es/power-local-llm/memoryai-review)', 'Plataformas': 'iOS, Android', 'Precio / licencia': 'Gratis / código cerrado', 'Diferencia clave': 'Chat sin conexión con memoria editable y modo infantil con PIN' },
        ],
        note: 'Los detalles de los competidores cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Castmates tiene chat de voz?',
            a: 'Sí, desde la versión 1.2.3: toca el teléfono en un chat para llamar a un personaje. Según el sitio web y las notas de la versión, el reconocimiento de voz y la voz se ejecutan en el iPhone, las voces solo están en inglés, hace falta una descarga de voz única de unos 360 MB y el plan gratuito permite 3 mensajes de llamada al día. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Puedo importar tarjetas de personaje de SillyTavern u otras apps?',
            a: 'Según la web, sí: Castmates importa fichas de SillyTavern, Chub, JanitorAI y RisuAI en PNG o JSON (V1, V2 y V3), con lorebooks, y puede exportar tus personajes. La versión 1.3.2 añadió archivos CHARX y BYAF y enlaces de Chub o RisuRealm. Según la nota de versión, las 3 primeras importaciones son gratis; la web dice que una ficha importada cuenta como personaje propio. PromptQuorum no ha probado la importación.',
          },
          {
            q: '¿Funciona sin conexión a internet?',
            a: 'Según el desarrollador, sí una vez instalado el modelo, y según el sitio web las llamadas de voz también funcionan sin conexión tras la descarga de voz. La descarga del modelo, la descarga de voz, las compras y las estadísticas de uso anónimas descritas en la política de privacidad usan la red.',
          },
          {
            q: '¿Puedo usarla en un iPad o en un teléfono Android?',
            a: 'La ficha permite iPhone y iPad con la versión 17.0 o posterior; ninguna fuente menciona una versión para Android. La ficha indica iPhone 12 Pro, 13 Pro, 14 o posterior, o un iPad con 6 GB de memoria o más.',
          },
          {
            q: '¿Se usa mi chat para entrenar un modelo?',
            a: 'Según la ficha del App Store, nada se registra en los servidores del desarrollador ni se usa para entrenar modelos. La política de privacidad dice que la empresa nunca recibe, ve ni almacena las conversaciones. PromptQuorum no lo ha verificado.',
          },
          {
            q: '¿Puedo borrar el modelo?',
            a: 'Sí, el sitio web dice que el archivo del modelo puede borrarse para liberar espacio; se vuelve a descargar cuando quieras chatear.',
          },
          {
            q: '¿En qué idiomas funciona Castmates?',
            a: 'En inglés y, en beta desde la versión 1.3.0, en español, francés, italiano y portugués, tanto en el chat como en la interfaz si el iPhone está en ese idioma. Las llamadas de voz y las escenas en grupo son solo en inglés.',
          },
          {
            q: '¿Pueden chatear conmigo dos personajes a la vez?',
            a: 'Sí, desde la versión 1.3.11. Inicia una escena en grupo desde Discover o desde el menú More de un chat. Según la nota de versión, hay 5 mensajes de grupo gratis al día, Pro es ilimitado y por ahora solo funciona en inglés.',
          },
          {
            q: '¿Sigue Castmates usando el modelo local Impish Llama 3B?',
            a: 'Ni la ficha ni la web nombran el modelo actual. El desarrollador citó Impish Llama 3B (basado en Llama 3, Q4_K_M, con llama.cpp) el 19 de octubre de 2026; la nota de la 1.2.8, del 3 de noviembre, anunció un modelo local nuevo y más pequeño.',
          },
          {
            q: '¿Se escribe Castmates o Cast Mates?',
            a: 'Según la web es una sola palabra: Castmates. El nombre alude al reparto de personajes con los que chateas, cada uno un castmate.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La voz del creador',
        content: [
          'Josip Markovic, el desarrollador de Castmates, compartió lo siguiente sobre la app y los motivos por los que la creó. Se presenta como las propias palabras del desarrollador, ligeramente editadas para facilitar la lectura, no como una evaluación editorial independiente de PromptQuorum:',
          '«Creé Castmates porque todas las apps de personajes que probé querían una cuenta y enviaban cada mensaje a un servidor. Un modelo de 3B en un teléfono parecía demasiado pequeño para historias de verdad, así que la mayor parte del trabajo consistió en lograr que mantuviera una escena: resúmenes de sesión para que los personajes te recuerden, protecciones que detectan cuando el modelo rompe el personaje y muchas pruebas de evaluación en un Mac antes de publicar nada. Lo siguiente son una primera descarga más rápida y personajes de temporada, empezando por tres de Halloween.»',
          'Actualización del desarrollador, 26 de octubre de 2026 (antes de la 1.2.8): la versión 1.2.2 añadió la importación y exportación de tarjetas de personaje, la versión 1.2.3 añadió las llamadas de voz y tres personajes de Halloween llevaron el reparto a 35 personajes y 127 escenarios. Según el desarrollador, el modelo, el requisito de RAM y la etiqueta de privacidad no han cambiado.',
        ],
        note: '— Josip Markovic, desarrollador',
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Castmates es una app gratuita de rol para iPhone que dice ejecutar el chat de personajes en el dispositivo, con 35 personajes incluidos, personajes propios, escenas en grupo, memoria de sesiones y controles de edad para su modo Mature opcional. Se actualiza a menudo: la versión 1.3.14 llegó el 17 de diciembre de 2026. En contra: es de código cerrado, tiene algo más de cinco meses, pocas valoraciones, los idiomas distintos del inglés están en beta y necesita un iPhone reciente con 6 GB de memoria o más. Encaja con adultos que quieren chat de personajes sin cuenta y aceptan una app joven y cerrada; quien quiera código abierto y sus propios modelos puede comparar [SillyTavern](/es/local-llms/sillytavern-review) o [PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Castmates en el App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) — precio, historial de versiones, requisitos, clasificación por edad y etiqueta de privacidad.',
          '[Sitio web de Castmates](https://get-castmates.com) — funciones, precios, afirmaciones sobre el funcionamiento en el dispositivo y preguntas frecuentes.',
          '[Política de privacidad de Castmates](https://get-castmates.com/privacy) — tratamiento de datos, analítica y alojamiento del modelo, actualizada por última vez el 10 de octubre de 2026.',
          '[Página de contenido y seguridad de Castmates](https://get-castmates.com/age-suitability) — verificación de edad, modo Mature y filtro de contenido. Actualizada el 30 de junio de 2026.',
          'Mensaje del desarrollador a PromptQuorum, 26 de octubre de 2026 — recuentos actualizados de personajes y escenarios, los motores de reconocimiento y voz en el dispositivo y los detalles de la importación de tarjetas; no verificado de forma independiente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de SillyTavern](/es/local-llms/sillytavern-review) — la interfaz de rol de código abierto.',
          '[Reseña de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat sin conexión gratuita con licencia MIT para iPhone y Android.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat en el dispositivo gratuito y de código abierto para iOS y Android.',
          '[Reseña de MemoryAI](/es/power-local-llm/memoryai-review) — una app de chat sin conexión gratuita con memoria editable.',
          '[Reseña de Pajdo](/es/power-local-llm/pajdo-review) — un compañero de Apple Salud del mismo desarrollador, con preguntas respondidas en el iPhone.',
          '[Reseña de Lyonesse](/es/power-local-llm/lyonesse-review) — una app de transcripción y chat de documentos en el dispositivo del mismo desarrollador.',
          '[Las mejores apps de LLM local para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el resumen más amplio para iPhone.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/castmates-review-hero-fr.webp',
    title: 'Test de Castmates : chat de personnages IA hors ligne pour iPhone',
    seoTitle: 'Test de Castmates : chat de personnages IA hors ligne',
    intro:
      'Personnages IA : Castmates est une application iPhone de jeu de rôle et de chat avec des personnages, publiée sur l\'App Store sous le nom de vendeur Josip Markovic et, selon sa politique de confidentialité, développée et exploitée depuis la Croatie. Elle est sortie pour la première fois le 6 juillet 2026. Ce test reflète sa fiche App Store, son site web et sa politique de confidentialité.',
    metaDescription:
      'Test de Castmates : appli iPhone gratuite hors ligne, 35 personnages IA, personnages perso, sans compte. Prix, vie privée et points non confirmés.',
    twitterDescription:
      'Test de Castmates : une appli iPhone gratuite et propriétaire qui dit exécuter le chat de personnages IA sur le téléphone après un téléchargement unique du modèle. Prix, vie privée et contrôles d\'âge selon la fiche et la politique.',
    audience:
      'Utilisateurs adultes d\'iPhone qui cherchent une appli de jeu de rôle IA hors ligne et veulent savoir ce qu\'elle coûte, ce qui quitte le téléphone et ce que les sources ne confirment pas.',
    readTime: '8 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test Castmates',
    targetKeywords: [
      'test castmates appli',
      'chat personnages ia hors ligne iphone',
      'appli jeu de rôle ia sur l\'appareil',
      'appli compagnon ia sans compte',
      'castmates ai characters confidentialité',
      'chat jeu de rôle hors ligne ios',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad'],
    leadAnswerBlock:
      '**Castmates (version 1.3.14, parue le 17 décembre 2026) est une appli gratuite pour iPhone et iPad qui, selon son développeur, génère les discussions avec les personnages sur l’appareil après un téléchargement unique d’environ 1,8 Go.** Elle propose 35 personnages, sans compte.',
    quickAnswerTop: {
      fr: {
        question: 'Castmates fonctionne-t-elle vraiment hors ligne et gratuitement ?',
        answer:
          'D\'après sa fiche et son site, l\'appli se télécharge gratuitement et, une fois le modèle installé, les chats sont générés sur le téléphone sans connexion. Le niveau gratuit est limité, Pro lève la limite. Selon la politique de confidentialité, des statistiques d\'usage anonymes quittent tout de même le téléphone.',
        bullets: [
          'Gratuite sur l\'[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) pour iPhone et iPad, iOS 17.0 ou plus récent.',
          '35 personnages écrits à la main dans 8 genres, plus des personnages que vous créez.',
          'Des résumés de session permettent aux personnages de se souvenir de vous d\'un chat à l\'autre.',
          'Scènes de groupe et personnages de fêtes (version 1.3.11) : deux personnages dans une discussion, en anglais uniquement ; six personnages Winter Nights jusqu’au 6 janvier.',
          'Appels vocaux (version 1.2.3) : vous parlez à voix haute à un personnage ; selon le site, la reconnaissance vocale et la voix s\'exécutent sur l\'iPhone, voix en anglais uniquement, après un téléchargement unique d\'environ 360 Mo.',
          'Cartes de personnage (versions 1.2.2 et 1.3.2) : selon le site et les notes de version, import des cartes SillyTavern, Chub, JanitorAI et RisuAI, ainsi que des fichiers CHARX et BYAF.',
          'Discussion et interface en anglais, plus espagnol, français, italien et portugais (bêta) ; les appels vocaux sont en anglais uniquement. Aucune version Android ou de bureau n’est mentionnée.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que Castmates ?', anchor: 'what-is-castmates' },
      { label: 'Où la télécharger', anchor: 'get-it' },
      { label: 'Tarifs', anchor: 'pricing' },
      { label: 'Pour bien démarrer', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Vie privée et usage du réseau', anchor: 'privacy' },
      { label: 'Classification d\'âge et contrôles de contenu', anchor: 'content-safety' },
      { label: 'À qui s\'adresse-t-elle', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Le mot du développeur', anchor: 'from-the-maker' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Castmates est une appli iPhone propriétaire de jeu de rôle avec des personnages IA dont le modèle, selon le développeur, tourne sur le téléphone, sans compte et avec un niveau gratuit limité.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l\'installez, téléchargez un modèle une fois, puis discutez avec des personnages prêts à l\'emploi ou créés par vous ; le développeur dit que les conversations sont générées et stockées sur le téléphone.',
          },
        ],
        items: [
          'Développeur : un vendeur unique sur l\'App Store, sans société nommée sur le site et sans code source public.',
          'Maintenance : la première version date du 6 juillet 2026 et la 1.3.14 du 17 décembre 2026, aucune alerte de projet à l’abandon ne s’applique donc.',
          'Audience : l\'App Store affiche une moyenne de 4,2 sur 5 notes, l\'appli a donc peu d\'historique public.',
          'Plateformes : iPhone et iPad sous iOS ou iPadOS 17.0 ou ultérieur, en anglais et dans quatre langues en bêta (espagnol, français, italien, portugais).',
          'Âge : la fiche la classe 18+ et le mode Mature est réservé à Pro et à une vérification de la date de naissance.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce test repose sur la fiche App Store, le site du développeur et ses pages de confidentialité et de contenu. PromptQuorum n\'a ni installé, ni testé, ni mesuré l\'appli.',
          },
        ],
      },
      overview: {
        id: 'what-is-castmates',
        title: 'Qu\'est-ce que Castmates ?',
        content: [
          '**Castmates est une appli de jeu de rôle où vous discutez avec des personnages fictifs, chacun doté d\'un passé, d\'une phrase d\'ouverture et de plusieurs scénarios.** Le site recense 35 personnages écrits à la main dans huit genres (Compagnons, Romance, Fantasy, Science-fiction, Anime, Historique, Mystère et horreur, Aventure), soit 127 scénarios au total, et affirme que les personnages répondent par des actions et des descriptions de scène plutôt que par des phrases isolées. Vous pouvez aussi créer un personnage avec un nom, un slogan, une personnalité, un message d\'accueil, une apparence, un ton, des étiquettes et un scénario d\'ouverture, et choisir un style comme Amitié, Romance, Mentorat, Rivalité ou Aventure. L’événement Winter Nights, ouvert jusqu’au 6 janvier, ajoute six personnages de fêtes, chacun avec une histoire en trois parties.',
          'Le sous-titre sur l\'App Store est « Private offline story game », et l\'appli tire son nom de sa distribution de personnages, les « castmates ».',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où la télécharger',
        content: [
          '**Castmates s\'installe depuis l\'App Store ; aucune version Android, aucune version bureau ni code source n\'est proposé.** Les liens ci-dessous sont ceux qu\'utilisent la fiche et le site du développeur.',
        ],
        columns: ['Plateforme', 'Où la télécharger'],
        rows: [
          { 'Plateforme': 'iPhone et iPad', 'Où la télécharger': '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) (iOS/iPadOS 17.0+, 83 Mo ; fiche : jusqu’à 1,9 Go)' },
          { 'Plateforme': 'Site web', 'Où la télécharger': '[get-castmates.com](https://get-castmates.com)' },
          { 'Plateforme': 'Politique de confidentialité', 'Où la télécharger': '[get-castmates.com/privacy](https://get-castmates.com/privacy) (mise à jour le 10 octobre 2026)' },
          { 'Plateforme': 'Contenu et sécurité', 'Où la télécharger': '[get-castmates.com/age-suitability](https://get-castmates.com/age-suitability)' },
          { 'Plateforme': 'Conditions', 'Où la télécharger': '[get-castmates.com/terms](https://get-castmates.com/terms)' },
        ],
        note: 'Version examinée : 1.3.14, parue le 17 décembre 2026 selon la fiche App Store. La fiche demande un iPhone 12 Pro, 13 Pro, 14 ou plus récent, ou un iPad avec au moins 6 Go de mémoire (la note de la 1.2.8, du 3 novembre, citait aussi les iPhone de 4 Go). Cette note annonçait un nouveau modèle local ; ni la fiche ni le site ne le nomment, et le développeur avait indiqué Impish Llama 3B le 19 octobre 2026. Le site annonce environ 1,8 Go pour le modèle et environ 360 Mo pour le téléchargement vocal séparé (la note de la 1.2.9 parlait d’environ 220 Mo).',
      },
      pricing: {
        id: 'pricing',
        title: 'Tarifs',
        content: [
          '**Castmates se télécharge gratuitement, et Pro se vend en abonnement mensuel ou annuel, ou en achat unique à vie.** Les prix ci-dessous viennent de l\'App Store français au 18 décembre 2026 et varient selon la boutique. Les abonnements se renouvellent jusqu\'à résiliation dans l\'App Store.',
        ],
        columns: ['Offre', 'Contenu', 'Prix (boutique FR)'],
        rows: [
          { 'Offre': 'Gratuit', 'Contenu': 'Par jour : 30 msg, 3 en appel, 5 en groupe ; 1 perso', 'Prix (boutique FR)': '0 €' },
          { 'Offre': 'Pro mensuel', 'Contenu': 'Messages, personnages et appels vocaux illimités, mode Mature', 'Prix (boutique FR)': '7,99 €/mois' },
          { 'Offre': 'Pro annuel', 'Contenu': 'Comme le mensuel', 'Prix (boutique FR)': '34,99 €/an' },
          { 'Offre': 'Pro à vie', 'Contenu': 'Comme le mensuel, achat unique', 'Prix (boutique FR)': '49,99 €' },
        ],
        note: 'La boutique américaine affiche 6,99 $, 29,99 $ et 44,99 $. Le niveau gratuit inclut toute la distribution standard et ne demande aucun compte. Les notes de version ajoutent 5 messages de groupe gratuits par jour et 3 personnages importés gratuits ; le site indique toujours qu’une carte importée compte comme personnage personnalisé.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Pour bien démarrer',
        content: [
          '**La mise en route suit l\'ordre décrit sur le site et la fiche ; PromptQuorum n\'a pas exécuté ces étapes.**',
        ],
        numberedItems: [
          {
            title: 'Installer l\'appli',
            whyItMatters: 'Téléchargez Castmates depuis l\'App Store ; selon le site, ni inscription, ni e-mail, ni profil ne sont nécessaires.',
          },
          {
            title: 'Télécharger le modèle en Wi-Fi',
            whyItMatters: 'Le premier lancement récupère un fichier de modèle unique d\'environ 1,8 Go, que vous pouvez supprimer ensuite pour libérer de l\'espace. Ensuite, selon le développeur, l\'appli fonctionne sans connexion.',
          },
          {
            title: 'Choisir ou créer un personnage',
            whyItMatters: 'Choisissez un personnage prêt à l\'emploi et un scénario, ou créez le vôtre ; le niveau gratuit autorise un personnage perso.',
          },
          {
            title: 'Essayer éventuellement un appel vocal',
            whyItMatters: 'Touchez le téléphone dans un chat pour parler à voix haute au personnage. La voix est un téléchargement unique d\'environ 360 Mo, récupéré à l\'avance en Wi-Fi depuis la version 1.3.13, et l\'offre gratuite autorise 3 messages d\'appel par jour.',
          },
          {
            title: 'Débloquer Pro si besoin',
            whyItMatters: 'Pro supprime la limite quotidienne et il est requis pour le mode Mature ; selon la page sur les contenus, l’appareil doit avoir assez de mémoire pour exécuter le modèle Mature.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient de la fiche App Store, du site web, de la politique de confidentialité ou, lorsque c\'est indiqué, de déclarations du développeur.**',
        ],
        items: [
          '**Mémoire de session.** L\'appli résume les sessions passées pour que les personnages se souviennent de vous ; la politique indique que les souvenirs sont stockés sur le téléphone et peuvent être effacés en supprimant la mémoire d\'une conversation.',
          '**Reprendre un chat.** Les notes de version 1.1.7 ajoutent un récapitulatif « Previously » et des suggestions à toucher après la première réponse d\'un personnage.',
          '**Avatars personnalisés.** Un personnage perso peut prendre son avatar dans votre photothèque.',
          '**Appels vocaux (1.2.3).** Touchez le téléphone dans un chat pour appeler un personnage. Les notes de version et le site indiquent que la reconnaissance vocale et la voix parlée s\'exécutent toutes deux sur l\'iPhone, donc les appels fonctionnent aussi hors ligne, avec des voix en anglais uniquement et un téléchargement unique d\'environ 360 Mo ; l\'offre gratuite inclut 3 messages d\'appel par jour. Le développeur cite SpeechAnalyzer d\'Apple sur l\'appareil (iOS 26) ou SFSpeechRecognizer (versions antérieures) pour la reconnaissance et Kokoro pour la voix (déclaration du développeur). Depuis la version 1.2.9, chaque personnage a sa propre voix selon les notes de version ; le moteur vocal cité le 26 octobre a donc pu changer.',
          '**Cartes de personnage (1.2.2 et 1.3.2).** Castmates importe les cartes SillyTavern, Chub, JanitorAI et RisuAI en PNG ou JSON (V1, V2 et V3), lorebooks et salutations alternatives compris, et exporte vos personnages en cartes. La version 1.3.2 a ajouté les fichiers CHARX et BYAF, les liens Chub ou RisuRealm collés et, selon sa note, 3 personnages importés gratuits. Aucune clé d’API n’est nécessaire.',
          '**Lorebooks et édition du chat (1.2.3).** Les notes de version ajoutent les lorebooks, qui donnent à vos propres personnages des détails de monde qui entrent en jeu lorsqu\'un mot-clé apparaît, et permettent de modifier ce qu\'un personnage a dit, de le laisser continuer ou de créer une branche du chat à partir de n\'importe quel message.',
          '**Partage et notifications (1.2.3).** Les notes de version ajoutent une carte à partager pour une réponse favorite, dont seule la carte est partagée, et des notifications facultatives : les personnages peuvent vous écrire en premier et une nouvelle scène peut vous attendre le soir ; les deux se désactivent dans Settings › Notifications.',
          '**Contrôle du modèle.** Les réglages comprennent la gestion du modèle sur l\'appareil, un verrou de contenu par code PIN et l\'interrupteur du mode Mature.',
          '**Consommation de batterie.** La FAQ indique que les réponses consomment à peu près comme un jeu et que rien ne tourne en arrière-plan ; la note de la 1.3.1 indique que les messages envoyés par les personnages en votre absence sont rédigés en arrière-plan.',
          '**Scènes de groupe (1.3.11).** Deux personnages peuvent partager une discussion ; nommez-en un pour choisir qui répond. Selon la note de version, 5 messages de groupe par jour sont gratuits, Pro est illimité, et cela ne fonctionne pour l’instant qu’en anglais.',
          '**Langues (1.3.0).** Vous pouvez discuter en espagnol, français, italien ou portugais (bêta) et recevoir les réponses dans cette langue ; si l’iPhone est réglé sur l’une d’elles, l’appli est aussi traduite. Les appels vocaux sont en anglais uniquement.',
          '**Anciennes discussions et aide à l’écriture (1.3.4 et 1.3.5).** Les notes ajoutent l’import d’historiques depuis SillyTavern, Chub, Character.AI (CAI Tools), Agnai, RisuAI, oobabooga ou KoboldAI Lite, et un bouton « Write for me » qui propose trois réponses.',
          '**Winter Nights (1.3.11).** Un événement de fêtes jusqu’au 6 janvier avec six nouveaux personnages (Santa, Mrs. Claus, Sable, Rowan, Theo et Clara) et de nouvelles scènes de fêtes pour six personnages existants.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Vie privée et usage du réseau',
        content: [
          '**Selon le développeur, les conversations, personnages personnalisés, avatars et souvenirs restent sur l’iPhone et la société ne les reçoit, ne les voit ni ne les stocke jamais.** La politique nomme un seul type de téléchargement distant : les fichiers du modèle de langage, récupérés une fois sur models.get-castmates.com, hébergé chez Cloudflare R2.',
          'L\'étiquette de l\'App Store indique « Données non liées à vous », en accord avec la [politique de confidentialité](https://get-castmates.com/privacy), mise à jour le 10 octobre 2026, qui dit que des événements d\'usage anonymes sont envoyés à Mixpanel (ouvertures de l\'appli, progression de l\'onboarding, vues du paywall et nombre de messages, associés à un identifiant aléatoire de l\'appareil, la localisation par IP étant désactivée) et que RevenueCat suit l\'état de l\'abonnement via un identifiant d\'utilisateur anonymisé. La politique affirme que ces événements ne contiennent aucun message ni rien qui vous identifie, et n\'indique pas combien de temps Mixpanel les conserve. Les achats passent par Apple.',
          '**La politique de confidentialité ne mentionne pas les appels vocaux (1.2.3).** Elle a été mise à jour pour la dernière fois le 10 octobre 2026, avant leur arrivée, et ne dit rien de la reconnaissance vocale, de la sortie vocale ni du téléchargement vocal. Selon le site et les notes de version, la reconnaissance et la voix s\'exécutent sur le téléphone, donc l\'audio reste sur l\'appareil ; le téléchargement vocal unique d\'environ 360 Mo est un second téléchargement distant, et les sources n\'indiquent pas où il est hébergé. La note de la 1.3.3 décrit aussi un téléchargement de 48 Mo, en Wi-Fi uniquement, qui arrive en arrière-plan.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'L\'appli est propriétaire : aucune de ces affirmations ne peut être vérifiée dans le code, et PromptQuorum n\'a pas audité le trafic réseau. Quiconque traite des données confidentielles devrait vérifier le comportement sur son propre appareil.',
          },
        ],
      },
      contentSafety: {
        id: 'content-safety',
        title: 'Classification d\'âge et contrôles de contenu',
        content: [
          '**L\'App Store classe Castmates 18+ et signale du contenu sexuel ou de la nudité fréquents ainsi que des thèmes suggestifs ; la page de contenu du développeur indique qu\'elle fonctionne par défaut en mode « safe-for-work » (sans contenu explicite) ; la classification reste 18+.** Les détails ci-dessous viennent de cette page, et PromptQuorum n\'a pas testé l\'efficacité des contrôles.',
        ],
        items: [
          '**Mode par défaut.** Romance et thèmes matures apparaissent, mais une protection sur l\'appareil fait un fondu au noir sur les scènes intimes ; la page affirme « Castmates is not a pornography app ».',
          '**Mode Mature.** Optionnel et réservé aux adultes : il exige un abonnement Pro actif, une vérification unique de la date de naissance (les dates de moins de 18 ans sont refusées), le code PIN s\'il est défini et assez de mémoire sur l\'appareil pour le modèle mature.',
          '**Verrou de contenu par PIN.** Un parent ou tuteur peut définir un code PIN dans les Réglages ; il n\'est stocké que sous forme de hachage salé.',
          '**Toujours bloqué.** Selon cette page, un filtre sur l’appareil, appliqué aux messages et aux personnages créés, est censé bloquer dans tous les modes toute sexualisation de mineurs et les autres contenus clairement illégaux.',
          '**Signalement.** Chaque message de l\'IA et chaque personnage dispose d\'une action Signaler.',
          '**Fiction uniquement.** Les personnages sont fictifs et ne constituent pas une source de conseils médicaux, juridiques ou psychologiques, y compris les personas de coach ou de mentor.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s\'adresse-t-elle',
        items: [
          '**Les adultes qui veulent du jeu de rôle avec personnages sans créer de compte.** Le niveau gratuit couvre la distribution standard.',
          '**Ceux qui préfèrent garder leurs chats sur le téléphone.** Le développeur dit que rien n\'est envoyé, avec les réserves de la section sur la vie privée.',
          '**Les auteurs amateurs qui veulent leurs propres personnages.** Les personnages perso ont des champs de personnalité, de ton et de scénario d\'ouverture.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Qualité à l\'usage.** PromptQuorum n\'a pas exécuté l\'appli : la qualité des réponses, la vitesse, la consommation de batterie et la robustesse réelle du filtre de contenu ne sont pas évaluées.',
          '**Appels vocaux et import de cartes.** PromptQuorum n\'a essayé ni l\'un ni l\'autre. La reconnaissance et la voix sur l\'appareil, le téléchargement vocal de 360 Mo et les formats de carte pris en charge proviennent du site, des notes de version et du développeur, et la politique de confidentialité est antérieure aux appels vocaux. Les scènes de groupe et l’interface traduite n’ont pas été essayées non plus, et aucune source ne nomme le modèle actuel.',
          '**Code source et licence.** L\'appli est propriétaire et aucun dépôt public n\'a été trouvé.',
          '**Trafic.** PromptQuorum n\'a pas audité le trafic réseau ; les analyses décrites dans la politique ne sont donc pas vérifiées de façon indépendante.',
          '**Informations sur la société.** Le site affiche « © 2026 Castmates » et une adresse de support, la mention de copyright de l\'App Store nomme Markovic Software, obrt za usluge, et la politique de confidentialité ne donne aucune entité juridique.',
          '**Recul.** L’appli a un peu plus de cinq mois et les sources ne prennent aucun engagement de support.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Appli', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          { 'Appli': '[SillyTavern](/fr/local-llms/sillytavern-review)', 'Plateformes': 'Windows, macOS, Linux, web', 'Prix / licence': 'Gratuit / AGPL 3.0', 'Différence clé': 'Interface de jeu de rôle open source pour des moteurs de modèles que vous faites tourner' },
          { 'Appli': '[Private Mind](/fr/power-local-llm/private-mind-review)', 'Plateformes': 'iOS, Android', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': 'Chat hors ligne open source avec questions sur documents, pas centré sur le jeu de rôle' },
          { 'Appli': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)', 'Plateformes': 'iOS, Android', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': 'Client open source sur l\'appareil où vous choisissez vos modèles' },
          { 'Appli': '[MemoryAI](/fr/power-local-llm/memoryai-review)', 'Plateformes': 'iOS, Android', 'Prix / licence': 'Gratuit / propriétaire', 'Différence clé': 'Chat hors ligne avec mémoire modifiable et mode enfant protégé par PIN' },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque appli.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Castmates propose-t-elle un chat vocal ?',
            a: 'Oui, depuis la version 1.2.3 : touchez le téléphone dans un chat pour appeler un personnage. Selon le site et les notes de version, la reconnaissance vocale et la voix s\'exécutent sur l\'iPhone, les voix sont en anglais uniquement, un téléchargement vocal unique d\'environ 360 Mo est nécessaire et l\'offre gratuite autorise 3 messages d\'appel par jour. PromptQuorum ne l\'a pas essayé.',
          },
          {
            q: 'Puis-je importer des cartes de personnage de SillyTavern ou d\'autres applis ?',
            a: 'Selon le site, oui : Castmates importe les cartes SillyTavern, Chub, JanitorAI et RisuAI en PNG ou JSON (V1, V2 et V3), lorebooks compris, et peut exporter vos personnages. La version 1.3.2 a ajouté les fichiers CHARX et BYAF et les liens Chub ou RisuRealm. Selon la note de version, les 3 premiers imports sont gratuits ; le site indique qu’une carte importée compte comme personnage personnalisé. PromptQuorum n’a pas testé l’import.',
          },
          {
            q: 'Fonctionne-t-elle sans connexion internet ?',
            a: 'Selon le développeur, oui une fois le modèle installé, et selon le site les appels vocaux fonctionnent aussi hors ligne après le téléchargement vocal. Le téléchargement du modèle, le téléchargement vocal, les achats et les statistiques d\'usage anonymes décrites dans la politique de confidentialité utilisent le réseau.',
          },
          {
            q: 'Puis-je l\'utiliser sur un iPad ou un téléphone Android ?',
            a: 'La fiche autorise iPhone et iPad à partir de la version 17.0 ; aucune source ne mentionne de version Android. La fiche cite l’iPhone 12 Pro, 13 Pro, 14 ou plus récent, ou un iPad avec au moins 6 Go de mémoire.',
          },
          {
            q: 'Mon chat sert-il à entraîner un modèle ?',
            a: 'Selon la fiche App Store, rien n’est journalisé sur les serveurs du développeur ni utilisé pour entraîner des modèles. La politique de confidentialité dit que la société ne reçoit, ne voit ni ne stocke jamais les conversations. PromptQuorum ne l’a pas vérifié.',
          },
          {
            q: 'Puis-je supprimer le modèle ?',
            a: 'Oui, le site indique que le fichier du modèle peut être supprimé pour libérer de l\'espace ; il est retéléchargé quand vous voulez discuter.',
          },
          {
            q: 'Quelles langues Castmates prend-il en charge ?',
            a: 'L’anglais et, en bêta depuis la version 1.3.0, l’espagnol, le français, l’italien et le portugais, pour la discussion et, si l’iPhone est réglé sur cette langue, pour l’interface. Les appels vocaux et les scènes de groupe sont en anglais uniquement.',
          },
          {
            q: 'Deux personnages peuvent-ils discuter avec moi en même temps ?',
            a: 'Oui, depuis la version 1.3.11. Lancez une scène de groupe depuis Discover ou le menu More d’une discussion. Selon la note de version, 5 messages de groupe par jour sont gratuits, Pro est illimité, et seul l’anglais fonctionne pour l’instant.',
          },
          {
            q: 'Castmates utilise-t-il toujours le modèle local Impish Llama 3B ?',
            a: 'Ni la fiche ni le site ne nomment le modèle actuel. Le développeur avait indiqué Impish Llama 3B (basé sur Llama 3, Q4_K_M, via llama.cpp) le 19 octobre 2026 ; la note de la 1.2.8, du 3 novembre, a annoncé un nouveau modèle local plus petit.',
          },
          {
            q: 'Faut-il écrire Castmates ou Cast Mates ?',
            a: 'Selon le site, c’est un seul mot : Castmates. Le nom renvoie à la distribution de personnages avec qui vous discutez, chacun étant un castmate.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          'Josip Markovic, le développeur de Castmates, a partagé ce qui suit au sujet de l\'application et des raisons pour lesquelles il l\'a créée. Ce texte est présenté comme les propres mots du développeur, légèrement retouchés pour la lisibilité, et non comme une évaluation éditoriale indépendante de PromptQuorum :',
          '« J\'ai créé Castmates parce que chaque appli de personnages que j\'ai essayée exigeait un compte et envoyait chaque message à un serveur. Un modèle de 3B sur un téléphone semblait trop petit pour de vraies histoires ; l\'essentiel du travail a donc consisté à lui faire tenir une scène : des résumés de session pour que les personnages se souviennent de vous, des garde-fous qui repèrent quand le modèle sort de son rôle, et de nombreuses séries d\'évaluation sur un Mac avant toute publication. Prochaines étapes : un premier téléchargement plus rapide et des personnages saisonniers, en commençant par trois personnages d\'Halloween. »',
          'Mise à jour du développeur, 26 octobre 2026 (avant la 1.2.8) : la version 1.2.2 a ajouté l\'import et l\'export de cartes de personnage, la version 1.2.3 les appels vocaux, et trois personnages d\'Halloween ont porté la distribution à 35 personnages et 127 scénarios. Selon le développeur, le modèle, la RAM requise et l\'étiquette de confidentialité n\'ont pas changé.',
        ],
        note: '— Josip Markovic, développeur',
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Castmates est une appli de jeu de rôle gratuite pour iPhone qui dit exécuter la discussion de personnages sur l’appareil, avec 35 personnages prêts à l’emploi, des personnages personnalisés, des scènes de groupe, une mémoire des sessions et des contrôles d’âge pour son mode Mature facultatif. Elle est souvent mise à jour : la version 1.3.14 est arrivée le 17 décembre 2026. En revanche, son code est fermé, elle a un peu plus de cinq mois, peu d’avis, les langues autres que l’anglais sont en bêta et elle exige un iPhone récent avec au moins 6 Go de mémoire. Elle convient aux adultes qui veulent discuter avec des personnages sans compte et acceptent une appli jeune et fermée ; pour du code ouvert et vos propres modèles, comparez [SillyTavern](/fr/local-llms/sillytavern-review) ou [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Castmates sur l\'App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) — prix, historique des versions, prérequis, classification d\'âge et étiquette de confidentialité.',
          '[Site web de Castmates](https://get-castmates.com) — fonctions, tarifs, affirmations sur le fonctionnement sur l\'appareil et FAQ.',
          '[Politique de confidentialité de Castmates](https://get-castmates.com/privacy) — traitement des données, analyses et hébergement du modèle, mise à jour le 10 octobre 2026.',
          '[Page contenu et sécurité de Castmates](https://get-castmates.com/age-suitability) — vérification d\'âge, mode Mature et filtre de contenu. Mise à jour le 30 juin 2026.',
          'Message du développeur à PromptQuorum, 26 octobre 2026 — nombres de personnages et de scénarios mis à jour, moteurs de reconnaissance et de voix sur l\'appareil et détails de l\'import de cartes ; non vérifié de manière indépendante.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de SillyTavern](/fr/local-llms/sillytavern-review) — l\'interface de jeu de rôle open source.',
          '[Test de Private Mind](/fr/power-local-llm/private-mind-review) — une appli de chat hors ligne gratuite sous licence MIT pour iPhone et Android.',
          '[Test de PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat open source et gratuit sur l\'appareil pour iOS et Android.',
          '[Test de MemoryAI](/fr/power-local-llm/memoryai-review) — une appli de chat hors ligne gratuite avec mémoire modifiable.',
          '[Avis sur Pajdo](/fr/power-local-llm/pajdo-review) — un compagnon Apple Santé du même développeur, dont les questions sont traitées sur l\'iPhone.',
          '[Test de Lyonesse](/fr/power-local-llm/lyonesse-review) — une appli de transcription et de chat de documents sur l\'appareil, du même développeur.',
          '[Les meilleures applis de LLM local pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le panorama plus large pour iPhone.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/castmates-review-hero-ja.webp',
    title: 'Castmatesレビュー：iPhone向けオフラインAIキャラクターチャット',
    seoTitle: 'Castmatesレビュー：オフラインAIキャラクターチャット',
    intro:
      'AIキャラとチャット: Castmatesは、ロールプレイとキャラクターチャット向けのiPhoneアプリです。App Storeでは販売元名Josip Markovicで掲載され、プライバシーポリシーによればクロアチアで開発・運営されています。初回リリースは2026年7月6日です。本レビューは、確認したApp Storeの掲載情報、公式サイト、プライバシーポリシーに基づいています。',
    metaDescription:
      'Castmatesレビュー：35体のAIキャラクターとカスタムキャラクターを備え、アカウント不要で使える無料のオフラインiPhoneアプリ。料金、プライバシー、未確認事項を整理します。',
    twitterDescription:
      'Castmatesレビュー：モデルを一度ダウンロードした後、端末上でAIキャラクターチャットを動かすと説明する無料のクローズドソースiPhoneアプリ。掲載情報とポリシーに基づく料金、プライバシー、年齢制限。',
    audience:
      'オフラインのAIロールプレイアプリを探している成人のiPhoneユーザーで、料金、端末から出ていくデータ、情報源が確認していない点を知りたい方。',
    readTime: '8分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Castmates レビュー',
    targetKeywords: [
      'castmates アプリ レビュー',
      'オフライン AI キャラクターチャット iphone',
      'オンデバイス AI ロールプレイ アプリ',
      'アカウント不要 AI コンパニオン',
      'castmates プライバシー',
      'オフライン ロールプレイ チャット ios',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad'],
    leadAnswerBlock:
      '**Castmates（バージョン1.3.14、2026年12月17日公開）は、約1.8 GBのモデルを一度ダウンロードすれば、開発者によるとキャラクターとの会話を端末上で生成する、iPhone・iPad向けの無料アプリです。**35体のキャラクターを収録し、アカウントは不要です。',
    quickAnswerTop: {
      ja: {
        question: 'Castmatesは本当にオフラインで無料で使えますか？',
        answer:
          '掲載情報と公式サイトによれば、アプリは無料でダウンロードでき、モデルのインストール後は通信なしで端末上にチャットが生成されます。無料枠には上限があり、Proで解除されます。プライバシーポリシーによると、匿名の利用統計は端末の外に送信されます。',
        bullets: [
          '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694)でiPhoneとiPad向けに無料、iOS 17.0以降。',
          '手書きの35キャラクター（8ジャンル）と、自分で作るキャラクター。',
          'セッション要約により、キャラクターが過去のチャットを覚えています。',
          'グループシーンと季節限定キャラクター（バージョン1.3.11）：1つのチャットに2体が参加（英語チャットのみ）。Winter Nightsの6体は1月6日までのイベントで登場。',
          '音声通話（バージョン1.2.3）：キャラクターと声で会話できます。公式サイトによれば、音声認識と音声はiPhone上で動作し、英語の音声のみで、約360 MBを一度ダウンロードします。',
          'キャラクターカード（バージョン1.2.2と1.3.2）：公式サイトとリリースノートによると、SillyTavern、Chub、JanitorAI、RisuAIのカードに加え、CHARXとBYAFのファイルも読み込めます。',
          'チャットと画面表示は英語に加え、スペイン語、フランス語、イタリア語、ポルトガル語（ベータ）に対応。音声通話は英語のみ。Android版やデスクトップ版の記載はありません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Castmatesとは', anchor: 'what-is-castmates' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '料金', anchor: 'pricing' },
      { label: 'はじめ方', anchor: 'getting-started' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: 'プライバシーとネットワーク利用', anchor: 'privacy' },
      { label: '年齢区分とコンテンツ制御', anchor: 'content-safety' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかったこと', anchor: 'who-should-not-use' },
      { label: '競合と代替', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '開発者から', anchor: 'from-the-maker' },
      { label: '結論', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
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
            text: 'Castmatesは、AIキャラクターとロールプレイするクローズドソースのiPhoneアプリで、開発者によればモデルは端末上で動作し、アカウント不要、無料枠には上限があります。',
          },
          {
            type: 'plain-terms',
            text: 'インストールしてモデルを一度ダウンロードすると、用意済みまたは自作のキャラクターとチャットできます。開発者は、会話は端末上で生成・保存されると説明しています。',
          },
        ],
        items: [
          '開発者：App Storeの単一の販売元で、公式サイトに会社名はなく、ソースコードも公開されていません。',
          '保守状況：初回公開は2026年7月6日、バージョン1.3.14は2026年12月17日に公開されており、放置プロジェクトの警告は該当しません。',
          '利用実績：App Storeの評価は5件で平均4.2と、公開された実績はまだ少ないです。',
          '対応環境：iOSまたはiPadOS 17.0以降のiPhoneとiPad。英語に加え、4言語がベータ対応（スペイン語、フランス語、イタリア語、ポルトガル語）。日本語への対応はどの情報源にも記載がありません。',
          '年齢：掲載情報は18歳以上で、MatureモードはProと生年月日の確認が必要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、確認したApp Storeの掲載情報、開発者の公式サイトとそのプライバシー・コンテンツのページに基づいています。PromptQuorumはアプリをインストールしておらず、テストも計測もしていません。',
          },
        ],
      },
      overview: {
        id: 'what-is-castmates',
        title: 'Castmatesとは',
        content: [
          '**Castmatesは、背景設定、最初のセリフ、複数のシナリオを持つ架空のキャラクターとチャットするロールプレイアプリです。** 公式サイトによると、手書きの35キャラクターが8ジャンル（コンパニオン、ロマンス、ファンタジー、SF、アニメ、歴史、ミステリー＆ホラー、冒険）に分かれ、シナリオは合計127。キャラクターは一言ではなく、動作や場面描写を交えて返答するとされています。名前、キャッチコピー、ペルソナ、あいさつ、外見、口調、タグ、最初のシナリオを指定して自分のキャラクターを作り、友情、ロマンス、メンター、ライバル、冒険といったスタイルを選ぶこともできます。1月6日まで開催されるイベントWinter Nightsでは、それぞれ3部構成の物語を持つ6体の季節限定キャラクターが追加されます。',
          'App Storeのサブタイトルは「Private offline story game」で、アプリ名は登場キャラクター（「castmates」）に由来します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**CastmatesはApp Storeからインストールします。Android版、デスクトップ版、ソースコードは提供されていません。** 以下のリンクは、掲載情報と開発者サイトが使っているものです。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          { 'プラットフォーム': 'iPhone・iPad', '入手先': '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694)（iOS／iPadOS 17.0以降、83 MB。掲載情報：最大1.9 GB）' },
          { 'プラットフォーム': '公式サイト', '入手先': '[get-castmates.com](https://get-castmates.com)' },
          { 'プラットフォーム': 'プライバシーポリシー', '入手先': '[get-castmates.com/privacy](https://get-castmates.com/privacy)（2026年10月10日更新）' },
          { 'プラットフォーム': 'コンテンツと安全', '入手先': '[get-castmates.com/age-suitability](https://get-castmates.com/age-suitability)' },
          { 'プラットフォーム': '利用規約', '入手先': '[get-castmates.com/terms](https://get-castmates.com/terms)' },
        ],
        note: '確認したバージョン：1.3.14（App Storeの掲載情報では2026年12月17日公開）。掲載情報ではiPhone 12 Pro、13 Pro、14以降、またはメモリ6 GB以上のiPadが必要です（11月3日の1.2.8のリリースノートは4 GBのiPhoneも挙げていました）。このノートは新しいローカルモデルを告知しましたが、掲載情報にも公式サイトにもモデル名はありません。開発者は2026年10月19日時点でImpish Llama 3Bと説明していました。公式サイトはモデルを約1.8 GB、別途必要な音声データを約360 MBとしています（1.2.9のリリースノートでは約220 MB）。',
      },
      pricing: {
        id: 'pricing',
        title: '料金',
        content: [
          '**Castmatesは無料でダウンロードでき、Proは月額・年額のサブスクリプションか、買い切りの永久版として販売されています。** 以下の価格は2026年12月18日時点の日本のApp Storeのもので、ストアによって異なります。サブスクリプションは、App Storeで解約するまで更新されます。',
        ],
        columns: ['プラン', '内容', '価格（日本ストア）'],
        rows: [
          { 'プラン': '無料', '内容': '1日：通常30件・通話3件・グループ5件、自作1体', '価格（日本ストア）': '¥0' },
          { 'プラン': 'Pro 月額', '内容': 'メッセージ・キャラ・音声通話が無制限、Matureモード', '価格（日本ストア）': '¥1,100/月' },
          { 'プラン': 'Pro 年額', '内容': '月額と同じ', '価格（日本ストア）': '¥5,000/年' },
          { 'プラン': 'Pro 買い切り', '内容': '月額と同じ、一度の購入', '価格（日本ストア）': '¥7,000' },
        ],
        note: '米国ストアでは$6.99、$29.99、$44.99です。無料枠には標準キャラクター全員が含まれ、アカウントは不要です。リリースノートによると、このほかグループメッセージが1日5件無料、読み込んだキャラクター3体が無料です。公式サイトは引き続き、読み込んだカードはカスタムキャラクターとして数えると記載しています。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'はじめ方',
        content: [
          '**手順は公式サイトと掲載情報に書かれた順序に従っています。PromptQuorumはこれらの手順を実行していません。**',
        ],
        numberedItems: [
          {
            title: 'アプリをインストールする',
            whyItMatters: 'App StoreからCastmatesをダウンロードします。公式サイトによると、サインアップ、メール、プロフィールは不要です。',
          },
          {
            title: 'Wi-Fiでモデルをダウンロードする',
            whyItMatters: '初回起動時に約1.8 GBのモデルファイルを一度だけ取得します。後で削除して容量を空けることもできます。その後は、開発者によれば通信なしで動作します。',
          },
          {
            title: 'キャラクターを選ぶか作る',
            whyItMatters: '用意済みのキャラクターとシナリオを選ぶか、自分で作成します。無料枠では自作キャラクターは1体までです。',
          },
          {
            title: '必要に応じて音声通話を試す',
            whyItMatters: 'チャット内の電話アイコンをタップすると、キャラクターと声で会話できます。約360 MBの音声データは一度きりのダウンロードで、バージョン1.3.13以降はWi-Fi経由で事前に取得されます。無料プランでは通話メッセージが1日3件までです。',
          },
          {
            title: '必要ならProを解除する',
            whyItMatters: 'Proで1日の上限が外れ、Matureモードにも必要です。コンテンツに関するページによると、Matureモデルを動かせる十分なメモリを備えた端末が必要です。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目は、App Storeの掲載情報、公式サイト、プライバシーポリシー、または明記した箇所では開発者自身の説明に基づいています。**',
        ],
        items: [
          '**セッションメモリ。** 過去のセッションを要約し、キャラクターがあなたを覚えられるようにします。プライバシーポリシーによれば、記憶は端末に保存され、会話のメモリを削除すれば消せます。',
          '**チャットへの復帰。** 1.1.7のリリースノートで、「Previously」の要約と、キャラクターの最初の返答後にタップできる提案チップが加わりました。',
          '**カスタムアバター。** 自作キャラクターのアバターには、フォトライブラリの画像を使えます。',
          '**音声通話（1.2.3）。** チャット内の電話アイコンをタップしてキャラクターに電話をかけます。リリースノートと公式サイトによれば、音声認識と読み上げ音声はどちらもiPhone上で動作するため、通話はオフラインでも使えます。音声は英語のみで、約360 MBを一度ダウンロードし、無料プランには通話メッセージが1日3件含まれます。開発者は、認識にAppleの端末上のSpeechAnalyzer（iOS 26）またはSFSpeechRecognizer（それ以前）、音声にKokoroを使っていると説明しています（開発者の説明）。リリースノートによると、バージョン1.2.9以降は各キャラクターが固有の声を持つため、10月26日時点で示された音声エンジンは変わった可能性があります。',
          '**キャラクターカード（1.2.2と1.3.2）。**CastmatesはSillyTavern、Chub、JanitorAI、RisuAIのカードをPNGまたはJSON（V1、V2、V3）で、ロアブックや別の挨拶文も含めて読み込み、自作キャラクターをカードとして書き出せます。1.3.2ではCHARXとBYAFのファイル、ChubやRisuRealmのリンク貼り付け、リリースノートによると読み込みキャラクター3体の無料枠が追加されました。APIキーは不要です。',
          '**ロアブックとチャット編集（1.2.3）。** リリースノートでは、キーワードが出たときに働く世界設定を自作キャラクターに持たせるロアブックが加わり、キャラクターの発言の編集、続きの生成、任意のメッセージからのチャット分岐ができるようになりました。',
          '**共有と通知（1.2.3）。** リリースノートでは、お気に入りの返答をカードにして共有する機能（共有されるのはカードのみ）と、任意の通知が加わりました。キャラクターから先にメッセージが届くことがあり、夕方に新しい場面が待っていることもあります。どちらもSettings › Notificationsでオフにできます。',
          '**モデル管理。** 設定には、端末上のモデル管理、PINによるコンテンツロック、Matureモードの切り替えがあります。',
          '**バッテリー消費。** FAQによると、返答時の消費電力はゲームと同程度で、バックグラウンドでは何も動きません。一方、1.3.1のリリースノートは、不在中にキャラクターが送るメッセージはバックグラウンドで作成されるとしています。',
          '**グループシーン（1.3.11）。**2体のキャラクターが1つのチャットに参加でき、名前を呼ぶと誰が答えるかを指定できます。リリースノートによると、グループメッセージは1日5件まで無料、Proは無制限で、現時点では英語チャットのみです。',
          '**対応言語（1.3.0）。**スペイン語、フランス語、イタリア語、ポルトガル語（ベータ）でチャットすると、その言語で返答します。iPhoneをこれらの言語に設定すると画面表示も翻訳されます。音声通話は英語のみです。',
          '**過去の会話と入力支援（1.3.4と1.3.5）。**リリースノートによると、SillyTavern、Chub、Character.AI（CAI Tools）、Agnai、RisuAI、oobabooga、KoboldAI Liteの会話履歴を読み込めるほか、返信案を3つ示す「Write for me」ボタンが追加されました。',
          '**Winter Nights（1.3.11）。**1月6日までの季節イベントで、新キャラクター6体（Santa、Mrs. Claus、Sable、Rowan、Theo、Clara）と、既存6体の新しいシーンが加わります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**開発者によると、会話、カスタムキャラクター、アバター、記憶はiPhone内に留まり、会社が受け取る、閲覧する、保存することはありません。**ポリシーが挙げる外部ダウンロードは、言語モデルのファイルのみです。Cloudflare R2上のmodels.get-castmates.comから一度だけ取得します。',
          'App Storeのラベルは「ユーザに関連付けられないデータ」で、2026年10月10日更新の[プライバシーポリシー](https://get-castmates.com/privacy)の内容と一致しています。同ポリシーは、匿名の利用イベントがMixpanelに送られ（アプリの起動、オンボーディングの進行、ペイウォールの表示、メッセージ数。端末上のランダムな識別子に紐づき、IPによる位置情報は無効）、RevenueCatが匿名化されたアプリユーザーIDでサブスクリプション状態を管理すると説明しています。ポリシーは、これらのイベントにメッセージの内容や個人を特定できる情報は含まれないとし、Mixpanelでの保持期間は示していません。購入はAppleを通じて行われます。',
          '**プライバシーポリシーは音声通話（1.2.3）に触れていません。** 最終更新は提供前の2026年10月10日で、音声認識、音声出力、音声データのダウンロードについての記載はありません。公式サイトとリリースノートによれば、認識と音声はどちらも端末上で動作するため、音声は端末内にとどまります。約360 MBの音声データの一度きりのダウンロードは2つ目の外部ダウンロードで、配信元はどの情報源にも記載がありません。1.3.3のリリースノートには、Wi-Fi接続時のみバックグラウンドで届く48 MBのダウンロードも記載されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'アプリはクローズドソースのため、これらの主張をコードで確認することはできず、PromptQuorumはネットワーク通信を監査していません。機密データを扱う場合は、ご自身の端末で動作を確認してください。',
          },
        ],
      },
      contentSafety: {
        id: 'content-safety',
        title: '年齢区分とコンテンツ制御',
        content: [
          '**App StoreはCastmatesを18歳以上とし、頻繁な性的コンテンツや露出、きわどいテーマを挙げています。開発者のコンテンツページでは、初期状態では露骨な内容を含まないSFW（職場でも安全な）モードで動作するとされています。年齢区分は18歳以上のままです。** 以下の詳細はそのページに基づいており、PromptQuorumは制御がどれほど機能するかをテストしていません。',
        ],
        items: [
          '**標準モード。** ロマンスや大人向けのテーマは登場しますが、端末上のガードが親密な場面をフェードアウトさせます。ページには「Castmates is not a pornography app」とあります。',
          '**Matureモード。** 任意で成人向けです。有効なProプラン、一度きりの生年月日の確認（18歳未満の入力は拒否）、PINが設定されていればそのPIN、そしてMature用モデルを動かせるだけの端末メモリが必要です。',
          '**PINによるコンテンツロック。** 保護者は設定でPINを設定できます。PINはソルト付きハッシュとしてのみ保存されます。',
          '**常にブロック。** 同ページによると、チャットメッセージと作成したキャラクターに適用される端末上のフィルターは、未成年者の性的描写やその他の明らかに違法なコンテンツを、すべてのモードでブロックすることを意図しています。',
          '**報告。** すべてのAIメッセージとキャラクターに「報告」アクションがあります。',
          '**フィクションのみ。** キャラクターは架空の存在であり、コーチやメンターのペルソナも含め、医療・法律・心理に関する助言の情報源ではありません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**アカウントを作らずにキャラクターとのロールプレイを楽しみたい成人。** 無料枠で標準キャラクターを利用できます。',
          '**チャットを端末内にとどめたい人。** 開発者は何もアップロードされないと述べています。ただしプライバシーの節の注意点があります。',
          '**自分のキャラクターを作りたい趣味の書き手。** 自作キャラクターにはペルソナ、口調、最初のシナリオの欄があります。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**実際の使用感。** PromptQuorumはアプリを実行していないため、返答の質、速度、バッテリー消費、コンテンツフィルターの実際の強度は評価していません。',
          '**音声通話とカードのインポート。** PromptQuorumはどちらも試していません。端末上の認識と音声、360 MBの音声データ、対応するカード形式は、公式サイト、リリースノート、開発者の説明によるもので、プライバシーポリシーは音声通話の提供前のものです。グループシーンと翻訳された画面表示も試しておらず、現在のモデル名を示す情報源はありません。',
          '**ソースコードとライセンス。** アプリはクローズドソースで、公開リポジトリは見つかりませんでした。',
          '**通信。** ネットワーク通信は監査していないため、ポリシーに記載された分析は独立して検証されていません。',
          '**会社情報。** 公式サイトには「© 2026 Castmates」とサポート用メールアドレスがあり、App Storeの著作権表示にはMarkovic Software, obrt za uslugeの名があります。プライバシーポリシーに法人名はありません。',
          '**実績。**公開から5か月あまりのアプリで、情報源にサポートの約束は見当たりません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: ['アプリ', '対応環境', '価格／ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[SillyTavern](/ja/local-llms/sillytavern-review)', '対応環境': 'Windows、macOS、Linux、Web', '価格／ライセンス': '無料／AGPL 3.0', '主な違い': '自分で動かすモデルバックエンドにつなぐオープンソースのロールプレイ用フロントエンド' },
          { 'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)', '対応環境': 'iOS、Android', '価格／ライセンス': '無料／MIT', '主な違い': '文書Q&A付きのオープンソースのオフラインチャット。ロールプレイ特化ではない' },
          { 'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)', '対応環境': 'iOS、Android', '価格／ライセンス': '無料／MIT', '主な違い': '好きなモデルを選べるオープンソースのオンデバイスクライアント' },
          { 'アプリ': '[MemoryAI](/ja/power-local-llm/memoryai-review)', '対応環境': 'iOS、Android', '価格／ライセンス': '無料／クローズドソース', '主な違い': '編集可能なメモリとPIN付きキッズモードを備えたオフラインチャット' },
        ],
        note: '競合の詳細は頻繁に変わります。各アプリの最新の価格、ライセンス、対応環境は、それぞれの掲載情報で確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Castmatesに音声チャットはありますか？',
            a: 'はい、バージョン1.2.3からあります。チャット内の電話アイコンをタップするとキャラクターに電話できます。公式サイトとリリースノートによれば、音声認識と音声はiPhone上で動作し、音声は英語のみ、約360 MBの音声データを一度ダウンロードする必要があり、無料プランでは通話メッセージが1日3件までです。PromptQuorumは試していません。',
          },
          {
            q: 'SillyTavernなど他のアプリのキャラクターカードをインポートできますか？',
            a: '公式サイトによると可能です。SillyTavern、Chub、JanitorAI、RisuAIのカードをPNGまたはJSON（V1、V2、V3）で、ロアブックも含めて読み込め、自作キャラクターの書き出しもできます。1.3.2でCHARXとBYAFのファイル、ChubやRisuRealmのリンクに対応しました。リリースノートでは最初の3件の読み込みは無料、公式サイトでは読み込んだカードはカスタムキャラクターとして数えます。PromptQuorumは読み込みを試していません。',
          },
          {
            q: 'インターネット接続なしで動きますか？',
            a: '開発者によれば、モデルのインストール後は動作し、公式サイトによれば音声通話も音声データのダウンロード後はオフラインで使えます。モデルのダウンロード、音声データのダウンロード、購入、プライバシーポリシーにある匿名の利用統計には、ネットワークが関わります。',
          },
          {
            q: 'iPadやAndroidスマートフォンで使えますか？',
            a: '掲載情報はバージョン17.0以降のiPhoneとiPadを対象としています。Android版に触れている情報源はありません。掲載情報はiPhone 12 Pro、13 Pro、14以降、またはメモリ6 GB以上のiPadを挙げています。',
          },
          {
            q: 'チャットがモデルの学習に使われますか？',
            a: 'App Storeの掲載情報では、開発者のサーバーには何も記録されず、モデルの学習にも使われないとされています。プライバシーポリシーは、同社が会話を受け取ったり、見たり、保存したりすることはないとしています。PromptQuorumはこれを検証していません。',
          },
          {
            q: 'モデルを削除できますか？',
            a: 'はい。公式サイトによると、容量を空けるためにモデルファイルを削除でき、再びチャットしたいときに再ダウンロードされます。',
          },
          {
            q: 'Castmatesは日本語に対応していますか？',
            a: '情報源に日本語の記載はありません。対応言語は英語と、バージョン1.3.0からベータのスペイン語、フランス語、イタリア語、ポルトガル語です。音声通話とグループシーンは英語のみです。',
          },
          {
            q: '2体のキャラクターと同時に会話できますか？',
            a: 'はい、バージョン1.3.11から可能です。Discover、またはチャットのMoreメニューからグループシーンを始めます。リリースノートによると1日5件まで無料、Proは無制限で、現時点では英語チャットのみです。',
          },
          {
            q: 'CastmatesのローカルAIモデルは今もImpish Llama 3Bですか？',
            a: '掲載情報にも公式サイトにも現在のモデル名はありません。開発者は2026年10月19日にImpish Llama 3B（Llama 3ベース、Q4_K_M、llama.cpp）と説明しましたが、11月3日の1.2.8のリリースノートは、より小さい新しいローカルモデルを告知しています。',
          },
          {
            q: 'CastmatesとCast Matesのどちらが正しい表記ですか？',
            a: '公式サイトによると1語のCastmatesです。会話相手となるキャラクターの「キャスト」に由来し、その一人ひとりがcastmateです。',
          },
          {
            q: '日本語で、端末内で動くキャラクターチャットアプリはありますか？',
            a: '[キャラチャ](https://apps.apple.com/jp/app/id6723862749)（開発者表示名Atsushi Fujimoto）は、日本のApp Storeの掲載情報によると日本語と英語に対応する無料アプリで、開発者はAIが端末内で動作し、チャット内容を外部サーバーに送信しないと説明しています。公式キャラクター16種類のほか、自分のキャラクターも作れます。一方、最終更新は2025年1月15日（バージョン1.1.0）で3か月以上更新がなく、保守されていない可能性があります。App Storeのプライバシー欄では、位置情報やIDなどが他社のアプリやサイトをまたぐトラッキングとサードパーティ広告に使われる場合があると開発者が申告しています（Apple未検証、2026年12月18日確認）。PromptQuorumはこのアプリをテストしていません。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者から',
        content: [
          'Castmatesの開発者であるJosip Markovic氏が、このアプリと開発の理由について次のように述べています。以下は、読みやすさのために軽く編集した開発者自身の言葉として提示するものであり、PromptQuorumによる独立した編集上の評価ではありません:',
          '「私がCastmatesを作ったのは、これまで試したキャラクターアプリがどれもアカウントを求め、すべてのメッセージをサーバーに送っていたからです。スマートフォン上の3Bモデルでは本格的な物語には小さすぎるように思えたため、作業の大半は、場面を保たせることに費やしました。キャラクターが自分のことを覚えているためのセッション要約、モデルがキャラクターを崩したときに検知するガード、そして公開前にMacで重ねた多数の評価実行です。次は、初回ダウンロードの高速化と季節限定キャラクターで、最初はハロウィンの3キャラクターを予定しています。」',
          '開発者からの更新（2026年10月26日、1.2.8より前）：バージョン1.2.2でキャラクターカードのインポートとエクスポートが、1.2.3で音声通話が加わり、ハロウィンの3キャラクターによってキャラクターは35体、シナリオは127になりました。開発者によれば、モデル、必要RAM、プライバシーラベルは変わっていません。',
        ],
        note: '— Josip Markovic氏、開発者',
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'Castmatesは、キャラクターとの会話を端末上で実行するとしている無料のiPhone向けロールプレイアプリです。35体のキャラクター、自作キャラクター、グループシーン、会話の記憶、任意のMatureモード向けの年齢確認を備えます。更新は頻繁で、バージョン1.3.14が2026年12月17日に公開されました。一方、ソースコードは非公開、公開から5か月あまりで評価件数は少なく、英語以外の言語はベータで、メモリ6 GB以上の比較的新しいiPhoneが必要です。アカウントなしでキャラクターチャットを楽しみたく、若いクローズドなアプリを受け入れられる成人に向いています。公開コードや自分のモデルを使いたい場合は[SillyTavern](/ja/local-llms/sillytavern-review)や[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)と比較してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのCastmates](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) — 価格、バージョン履歴、要件、年齢区分、プライバシーラベル。',
          '[Castmates公式サイト](https://get-castmates.com) — 機能、料金、端末上での動作に関する主張、FAQ。',
          '[Castmatesプライバシーポリシー](https://get-castmates.com/privacy) — データの扱い、分析、モデルのホスティング。2026年10月10日更新。',
          '[Castmatesのコンテンツと安全のページ](https://get-castmates.com/age-suitability) — 年齢確認、Matureモード、コンテンツフィルター。2026年6月30日更新。',
          '[App Storeのキャラチャ](https://apps.apple.com/jp/app/id6723862749) — 対応言語、端末内動作の説明、更新日、プライバシー欄。2026年12月18日確認。',
          '開発者からPromptQuorumへのメッセージ（2026年10月26日）— 更新されたキャラクター数とシナリオ数、端末上の音声認識・音声エンジン、カードのインポートの詳細。独立した検証はしていません。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[SillyTavernレビュー](/ja/local-llms/sillytavern-review) — オープンソースのロールプレイ用フロントエンド。',
          '[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — iPhoneとAndroid向けの無料でMITライセンスのオフラインチャットアプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの無料でオープンソースのオンデバイスチャットクライアント。',
          '[MemoryAIレビュー](/ja/power-local-llm/memoryai-review) — 編集可能なメモリを備えた無料のオフラインチャットアプリ。',
          '[Pajdoレビュー](/ja/power-local-llm/pajdo-review) — 同じ開発者によるApple Healthコンパニオン。質問への回答はiPhone上で行われます。',
          '[Lyonesseレビュー](/ja/power-local-llm/lyonesse-review) — 同じ開発者による、オンデバイスの文字起こし・ドキュメントチャットアプリ。',
          '[2026年のiPhone向けローカルLLMアプリ ベスト](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone向けのより広い比較。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/castmates-review-hero-pt.webp',
    title: 'Análise do Castmates: chat de personagens com IA offline para iPhone',
    seoTitle: 'Análise do Castmates: chat de personagens com IA offline',
    intro:
      'O Personagens IA: Castmates é um app para iPhone de roleplay e chat com personagens, listado na App Store com o nome de vendedor Josip Markovic e, segundo sua política de privacidade, desenvolvido e operado na Croácia. Foi lançado pela primeira vez em 6 de julho de 2026. Esta análise reflete a página da App Store, o site e a política de privacidade.',
    metaDescription:
      'Análise do Castmates: app grátis e offline para iPhone com 35 personagens de IA, personagens próprios, sem conta. Preços, privacidade e pontos em aberto.',
    twitterDescription:
      'Análise do Castmates: um app gratuito e de código fechado para iPhone que diz executar o chat de personagens com IA no aparelho após um download único do modelo. Preços, privacidade e controles de idade segundo a página e a política.',
    audience:
      'Usuários adultos de iPhone que querem um app de roleplay com IA offline e precisam saber quanto custa, o que sai do aparelho e o que as fontes não confirmam.',
    readTime: '8 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Castmates',
    targetKeywords: [
      'análise castmates app',
      'chat de personagens ia offline iphone',
      'app de roleplay com ia no aparelho',
      'app de companhia ia sem conta',
      'castmates ai characters privacidade',
      'chat de roleplay offline ios',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad'],
    leadAnswerBlock:
      '**O Castmates (versão 1.3.14, lançada em 17 de dezembro de 2026) é um app gratuito para iPhone e iPad que, segundo o desenvolvedor, gera as conversas com personagens no aparelho após um download único de cerca de 1,8 GB.** Traz 35 personagens e dispensa conta.',
    quickAnswerTop: {
      pt: {
        question: 'O Castmates é mesmo offline e gratuito?',
        answer:
          'Segundo a página e o site, o app é gratuito para baixar e, depois que o modelo é instalado, os chats são gerados no aparelho sem conexão. O nível gratuito tem limite e o Pro o remove. De acordo com a política de privacidade, estatísticas de uso anônimas ainda saem do aparelho.',
        bullets: [
          'Gratuito na [App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) para iPhone e iPad, com iOS 17.0 ou posterior.',
          '35 personagens escritos à mão em 8 gêneros, mais personagens que você mesmo cria.',
          'Resumos de sessão permitem que os personagens se lembrem de você entre chats.',
          'Cenas em grupo e personagens de fim de ano (versão 1.3.11): dois personagens no mesmo chat, só em inglês; seis personagens do Winter Nights até 6 de janeiro.',
          'Chamadas de voz (versão 1.2.3): você fala em voz alta com um personagem; segundo o site, o reconhecimento de voz e a voz rodam no iPhone, só com vozes em inglês, após um download único de cerca de 360 MB.',
          'Cartões de personagem (versões 1.2.2 e 1.3.2): segundo o site e as notas de versão, importa cartões do SillyTavern, Chub, JanitorAI e RisuAI, além de arquivos CHARX e BYAF.',
          'Chat e interface em inglês, além de espanhol, francês, italiano e português (beta); as chamadas de voz são só em inglês. Não há menção a versão para Android ou desktop.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Castmates?', anchor: 'what-is-castmates' },
      { label: 'Onde baixar', anchor: 'get-it' },
      { label: 'Preços', anchor: 'pricing' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Privacidade e uso de rede', anchor: 'privacy' },
      { label: 'Classificação etária e controles de conteúdo', anchor: 'content-safety' },
      { label: 'Para quem é', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'A palavra do criador', anchor: 'from-the-maker' },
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
            text: 'O Castmates é um app de código fechado para iPhone de roleplay com personagens de IA cujo modelo, segundo o desenvolvedor, roda no aparelho, sem conta e com um nível gratuito limitado.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala, baixa um modelo uma vez e conversa com personagens prontos ou criados por você; o desenvolvedor diz que as conversas são geradas e armazenadas no aparelho.',
          },
        ],
        items: [
          'Desenvolvedor: um único vendedor da App Store, sem empresa nomeada no site e sem código-fonte público.',
          'Manutenção: a primeira versão saiu em 6 de julho de 2026 e a 1.3.14 em 17 de dezembro de 2026, portanto não se aplica aviso de projeto parado.',
          'Alcance: a App Store mostra média de 4,2 em 5 avaliações, então o app tem pouco histórico público.',
          'Plataformas: iPhone e iPad com iOS ou iPadOS 17.0 ou posterior, em inglês e em quatro idiomas beta (espanhol, francês, italiano e português).',
          'Idade: a página o classifica como 18+ e o modo Mature fica atrás do Pro e de uma verificação de data de nascimento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia na página da App Store, no site do desenvolvedor e em suas páginas de privacidade e conteúdo. A PromptQuorum não instalou, testou nem mediu o app.',
          },
        ],
      },
      overview: {
        id: 'what-is-castmates',
        title: 'O que é o Castmates?',
        content: [
          '**O Castmates é um app de roleplay em que você conversa com personagens fictícios, cada um com uma história, uma fala de abertura e vários cenários.** O site lista 35 personagens escritos à mão em oito gêneros (Companheiros, Romance, Fantasia, Ficção científica, Anime, Histórico, Mistério e terror e Aventura), 127 cenários no total, e diz que os personagens respondem com ações e descrição de cena, em vez de frases curtas. Você também pode criar um personagem com nome, slogan, persona, saudação, aparência, tom, tags e um cenário inicial, e escolher um estilo como Amizade, Romance, Mentoria, Rivalidade ou Aventura. O evento Winter Nights, ativo até 6 de janeiro, acrescenta seis personagens de fim de ano, cada um com uma história em três partes.',
          'O subtítulo na App Store é "Private offline story game", e o app tira o nome do seu elenco de personagens, os "castmates".',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde baixar',
        content: [
          '**O Castmates é instalado pela App Store; não há versão para Android, para desktop nem código-fonte.** Os links abaixo são os que a página e o site do desenvolvedor usam.',
        ],
        columns: ['Plataforma', 'Onde baixar'],
        rows: [
          { 'Plataforma': 'iPhone e iPad', 'Onde baixar': '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) (iOS/iPadOS 17.0+, 83 MB; página: até 1,9 GB)' },
          { 'Plataforma': 'Site', 'Onde baixar': '[get-castmates.com](https://get-castmates.com)' },
          { 'Plataforma': 'Política de privacidade', 'Onde baixar': '[get-castmates.com/privacy](https://get-castmates.com/privacy) (atualizada em 10 de outubro de 2026)' },
          { 'Plataforma': 'Conteúdo e segurança', 'Onde baixar': '[get-castmates.com/age-suitability](https://get-castmates.com/age-suitability)' },
          { 'Plataforma': 'Termos', 'Onde baixar': '[get-castmates.com/terms](https://get-castmates.com/terms)' },
        ],
        note: 'Versão analisada: 1.3.14, lançada em 17 de dezembro de 2026 segundo a página da App Store. A página exige iPhone 12 Pro, 13 Pro, 14 ou mais novo, ou um iPad com 6 GB de memória ou mais (a nota da 1.2.8, de 3 de novembro, citava também iPhones com 4 GB). Essa nota anunciou um novo modelo local; nem a página nem o site informam o nome, e o desenvolvedor havia citado o Impish Llama 3B em 19 de outubro de 2026. O site informa cerca de 1,8 GB para o modelo e cerca de 360 MB para o download de voz à parte (a nota da 1.2.9 falava em cerca de 220 MB).',
      },
      pricing: {
        id: 'pricing',
        title: 'Preços',
        content: [
          '**O Castmates é gratuito para baixar, e o Pro é vendido como assinatura mensal ou anual ou como compra única vitalícia.** Os preços abaixo são da App Store do Brasil em 18 de dezembro de 2026 e variam conforme a loja. As assinaturas renovam até você cancelar na App Store.',
        ],
        columns: ['Plano', 'O que inclui', 'Preço (loja BR)'],
        rows: [
          { 'Plano': 'Grátis', 'O que inclui': 'Por dia: 30 msgs, 3 em chamada, 5 em grupo; 1 próprio', 'Preço (loja BR)': 'R$ 0' },
          { 'Plano': 'Pro mensal', 'O que inclui': 'Mensagens, personagens e chamadas de voz ilimitados, modo Mature', 'Preço (loja BR)': 'R$ 49,90/mês' },
          { 'Plano': 'Pro anual', 'O que inclui': 'Igual ao mensal', 'Preço (loja BR)': 'R$ 199,90/ano' },
          { 'Plano': 'Pro vitalício', 'O que inclui': 'Igual ao mensal, compra única', 'Preço (loja BR)': 'R$ 299,90' },
        ],
        note: 'A loja dos EUA mostra US$ 6,99, US$ 29,99 e US$ 44,99. O nível gratuito inclui todo o elenco padrão e não exige conta. As notas de versão acrescentam 5 mensagens em grupo grátis por dia e 3 personagens importados grátis; o site ainda diz que um cartão importado conta como personagem próprio.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**A configuração segue a ordem descrita no site e na página; a PromptQuorum não executou esses passos.**',
        ],
        numberedItems: [
          {
            title: 'Instale o app',
            whyItMatters: 'Baixe o Castmates na App Store; segundo o site, não é preciso cadastro, e-mail nem perfil.',
          },
          {
            title: 'Baixe o modelo no Wi-Fi',
            whyItMatters: 'Na primeira execução, o app busca um arquivo de modelo único de cerca de 1,8 GB, que você pode apagar depois para liberar espaço. Depois disso, segundo o desenvolvedor, o app funciona sem conexão.',
          },
          {
            title: 'Escolha ou crie um personagem',
            whyItMatters: 'Escolha um personagem pronto e um cenário, ou crie o seu; o nível gratuito permite um personagem próprio.',
          },
          {
            title: 'Opcionalmente, experimente uma chamada de voz',
            whyItMatters: 'Toque no telefone em um chat para falar em voz alta com o personagem. A voz é um download único de cerca de 360 MB, baixado com antecedência no Wi-Fi desde a versão 1.3.13, e o plano gratuito permite 3 mensagens de chamada por dia.',
          },
          {
            title: 'Libere o Pro, se quiser',
            whyItMatters: 'O Pro remove o limite diário e é necessário para o modo Mature; segundo a página de conteúdo, o aparelho precisa de memória suficiente para rodar o modelo Mature.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem da página da App Store, do site, da política de privacidade ou, onde indicado, de declarações do próprio desenvolvedor.**',
        ],
        items: [
          '**Memória de sessão.** O app resume sessões anteriores para que os personagens se lembrem de você; a política diz que as memórias ficam no aparelho e podem ser apagadas excluindo a memória de uma conversa.',
          '**Voltar a um chat.** As notas da versão 1.1.7 acrescentam um resumo "Previously" e botões de sugestão tocáveis após a primeira resposta de um personagem.',
          '**Avatares personalizados.** Um personagem próprio pode usar como avatar uma imagem da sua biblioteca de fotos.',
          '**Chamadas de voz (1.2.3).** Toque no telefone em um chat para ligar para um personagem. As notas da versão e o site dizem que o reconhecimento de voz e a voz falada rodam no iPhone, então as chamadas funcionam também offline, só com vozes em inglês e um download único de cerca de 360 MB; o plano gratuito inclui 3 mensagens de chamada por dia. O desenvolvedor cita o SpeechAnalyzer da Apple no aparelho (iOS 26) ou o SFSpeechRecognizer (versões anteriores) para o reconhecimento e o Kokoro para a voz (declaração do desenvolvedor). Desde a versão 1.2.9 cada personagem tem voz própria, segundo as notas, então o motor de voz citado em 26 de outubro pode ter mudado.',
          '**Cartões de personagem (1.2.2 e 1.3.2).** O Castmates importa cartões do SillyTavern, Chub, JanitorAI e RisuAI em PNG ou JSON (V1, V2 e V3), com lorebooks e saudações alternativas, e exporta seus personagens como cartões. A versão 1.3.2 trouxe arquivos CHARX e BYAF, links colados do Chub ou RisuRealm e, segundo a nota, 3 personagens importados grátis. Não é preciso chave de API.',
          '**Lorebooks e edição do chat (1.2.3).** As notas da versão acrescentam lorebooks, que dão aos seus personagens próprios detalhes de mundo que entram em jogo quando uma palavra-chave aparece, e permitem editar o que um personagem disse, deixá-lo continuar ou ramificar um chat a partir de qualquer mensagem.',
          '**Compartilhamento e notificações (1.2.3).** As notas da versão acrescentam um cartão para compartilhar uma resposta favorita, do qual só o cartão é compartilhado, e notificações opcionais: os personagens podem escrever primeiro e uma cena nova pode esperar à noite; ambas se desativam em Settings › Notifications.',
          '**Controle do modelo.** As configurações incluem o gerenciamento do modelo no aparelho, um bloqueio de conteúdo por PIN e a chave do modo Mature.',
          '**Uso de bateria.** O FAQ diz que as respostas consomem energia como um jogo e que nada roda em segundo plano; a nota da 1.3.1 diz que as mensagens que os personagens enviam enquanto você está fora são escritas em segundo plano.',
          '**Cenas em grupo (1.3.11).** Dois personagens podem dividir um chat; cite o nome de um para escolher quem responde. Segundo a nota de versão, há 5 mensagens em grupo grátis por dia, o Pro é ilimitado e por enquanto só funciona em chats em inglês.',
          '**Idiomas (1.3.0).** Dá para conversar em espanhol, francês, italiano ou português (beta) e receber respostas nesse idioma; com o iPhone em um deles, o app também aparece traduzido. As chamadas de voz são só em inglês.',
          '**Conversas antigas e ajuda para escrever (1.3.4 e 1.3.5).** As notas incluem a importação de históricos do SillyTavern, Chub, Character.AI (CAI Tools), Agnai, RisuAI, oobabooga ou KoboldAI Lite e um botão "Write for me" que sugere três respostas.',
          '**Winter Nights (1.3.11).** Evento de fim de ano até 6 de janeiro com seis personagens novos (Santa, Mrs. Claus, Sable, Rowan, Theo e Clara) e novas cenas para seis já existentes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso de rede',
        content: [
          '**Segundo o desenvolvedor, conversas, personagens próprios, avatares e memórias ficam no iPhone e a empresa nunca os recebe, vê ou armazena.** A política cita um único tipo de download remoto: os arquivos do modelo de linguagem, baixados uma vez de models.get-castmates.com, hospedado no Cloudflare R2.',
          'O rótulo da App Store diz "Dados não vinculados a você", em linha com a [política de privacidade](https://get-castmates.com/privacy), atualizada em 10 de outubro de 2026, que diz que eventos de uso anônimos vão para o Mixpanel (aberturas do app, progresso da integração, visualizações do paywall e contagem de mensagens, ligados a um identificador aleatório do aparelho, com a localização por IP desativada) e que o RevenueCat gerencia o status da assinatura por meio de um ID de usuário do app anonimizado. A política afirma que esses eventos não contêm conteúdo de mensagens nem nada que identifique você, e não informa por quanto tempo o Mixpanel os guarda. As compras passam pela Apple.',
          '**A política de privacidade não menciona as chamadas de voz (1.2.3).** Foi atualizada pela última vez em 10 de outubro de 2026, antes de elas serem lançadas, e não diz nada sobre reconhecimento de voz, saída de voz nem sobre o download de voz. Segundo o site e as notas da versão, o reconhecimento e a voz rodam no celular, então o áudio fica no aparelho; o download de voz único de cerca de 360 MB é um segundo download remoto, e as fontes não dizem onde ele é hospedado. A nota da 1.3.3 descreve ainda um download de 48 MB, só no Wi-Fi, que chega em segundo plano.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O app é de código fechado, então nenhuma dessas afirmações pode ser verificada no código, e a PromptQuorum não auditou o tráfego de rede. Quem lida com dados confidenciais deve verificar o comportamento no próprio aparelho.',
          },
        ],
      },
      contentSafety: {
        id: 'content-safety',
        title: 'Classificação etária e controles de conteúdo',
        content: [
          '**A App Store classifica o Castmates como 18+ e aponta conteúdo sexual ou nudez frequentes e temas sugestivos; a página de conteúdo do desenvolvedor diz que, por padrão, ele funciona em um modo "safe-for-work" (sem conteúdo explícito); a classificação continua 18+.** Os detalhes abaixo vêm dessa página, e a PromptQuorum não testou a eficácia dos controles.',
        ],
        items: [
          '**Modo padrão.** Aparecem romance e temas maduros, mas uma proteção no aparelho escurece cenas íntimas; a página diz "Castmates is not a pornography app".',
          '**Modo Mature.** Opcional e para adultos: exige um plano Pro ativo, uma verificação única de data de nascimento (datas de menores de 18 são recusadas), o PIN, se houver, e memória suficiente no aparelho para o modelo maduro.',
          '**Bloqueio de conteúdo por PIN.** Um responsável pode definir um PIN em Ajustes; ele é armazenado apenas como hash com salt.',
          '**Sempre bloqueado.** Segundo essa página, um filtro no aparelho para mensagens e personagens criados se destina a bloquear em todos os modos qualquer sexualização de menores e outros conteúdos claramente ilegais.',
          '**Denúncia.** Cada mensagem da IA e cada personagem tem uma ação Denunciar.',
          '**Apenas ficção.** Os personagens são fictícios e não são fonte de aconselhamento médico, jurídico ou psicológico, inclusive as personas de coach ou mentor.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Adultos que querem roleplay com personagens sem criar uma conta.** O nível gratuito cobre o elenco padrão.',
          '**Quem prefere manter os chats no aparelho.** O desenvolvedor diz que nada é enviado, com as ressalvas da seção de privacidade.',
          '**Escritores amadores que querem os próprios personagens.** Os personagens próprios têm campos de persona, tom e cenário inicial.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade no uso real.** A PromptQuorum não executou o app, então qualidade das respostas, velocidade, uso de bateria e a força real do filtro de conteúdo não foram avaliados.',
          '**Chamadas de voz e importação de cartões.** A PromptQuorum não testou nenhuma das duas. O reconhecimento e a voz no aparelho, o download de voz de 360 MB e os formatos de cartão aceitos vêm do site, das notas da versão e do desenvolvedor, e a política de privacidade é anterior às chamadas de voz. As cenas em grupo e a interface traduzida também não foram testadas, e nenhuma fonte informa o modelo atual.',
          '**Código-fonte e licença.** O app é de código fechado e nenhum repositório público foi encontrado.',
          '**Tráfego.** A PromptQuorum não auditou o tráfego de rede, então as análises descritas na política não foram verificadas de forma independente.',
          '**Dados da empresa.** O site mostra "© 2026 Castmates" e um e-mail de suporte, a linha de copyright da App Store cita Markovic Software, obrt za usluge, e a política de privacidade não informa uma entidade legal.',
          '**Histórico.** O app tem pouco mais de cinco meses e as fontes não assumem compromisso de suporte.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[SillyTavern](/pt/local-llms/sillytavern-review)', 'Plataformas': 'Windows, macOS, Linux, web', 'Preço / licença': 'Grátis / AGPL 3.0', 'Diferença principal': 'Interface de roleplay de código aberto para backends de modelos que você mesmo executa' },
          { 'App': '[Private Mind](/pt/power-local-llm/private-mind-review)', 'Plataformas': 'iOS, Android', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': 'Chat offline de código aberto com perguntas sobre documentos, sem foco em roleplay' },
          { 'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)', 'Plataformas': 'iOS, Android', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': 'Cliente no aparelho de código aberto em que você escolhe seus modelos' },
          { 'App': '[MemoryAI](/pt/power-local-llm/memoryai-review)', 'Plataformas': 'iOS, Android', 'Preço / licença': 'Grátis / código fechado', 'Diferença principal': 'Chat offline com memória editável e modo infantil com PIN' },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Castmates tem chat de voz?',
            a: 'Sim, desde a versão 1.2.3: toque no telefone em um chat para ligar para um personagem. Segundo o site e as notas da versão, o reconhecimento de voz e a voz rodam no iPhone, as vozes são só em inglês, é preciso um download de voz único de cerca de 360 MB e o plano gratuito permite 3 mensagens de chamada por dia. A PromptQuorum não testou.',
          },
          {
            q: 'Posso importar cartões de personagem do SillyTavern ou de outros apps?',
            a: 'Segundo o site, sim: o Castmates importa cartões do SillyTavern, Chub, JanitorAI e RisuAI em PNG ou JSON (V1, V2 e V3), com lorebooks, e exporta seus personagens. A versão 1.3.2 trouxe arquivos CHARX e BYAF e links do Chub ou RisuRealm. Segundo a nota de versão, as 3 primeiras importações são grátis; o site diz que um cartão importado conta como personagem próprio. A PromptQuorum não testou a importação.',
          },
          {
            q: 'Funciona sem conexão com a internet?',
            a: 'Segundo o desenvolvedor, sim, depois que o modelo é instalado, e segundo o site as chamadas de voz também funcionam offline após o download de voz. O download do modelo, o download de voz, as compras e as estatísticas de uso anônimas descritas na política de privacidade usam a rede.',
          },
          {
            q: 'Posso usar em um iPad ou em um celular Android?',
            a: 'A página permite iPhone e iPad na versão 17.0 ou posterior; nenhuma fonte menciona uma versão para Android. A página cita iPhone 12 Pro, 13 Pro, 14 ou mais novo, ou um iPad com 6 GB de memória ou mais.',
          },
          {
            q: 'Meu chat é usado para treinar um modelo?',
            a: 'Segundo a página da App Store, nada é registrado nos servidores do desenvolvedor nem usado para treinar modelos. A política de privacidade diz que a empresa nunca recebe, vê ou armazena conversas. A PromptQuorum não verificou isso.',
          },
          {
            q: 'Posso apagar o modelo?',
            a: 'Sim, o site diz que o arquivo do modelo pode ser apagado para liberar espaço; ele é baixado de novo quando você quiser conversar.',
          },
          {
            q: 'Em quais idiomas o Castmates funciona?',
            a: 'Em inglês e, em beta desde a versão 1.3.0, em espanhol, francês, italiano e português, no chat e, com o iPhone nesse idioma, na interface. As chamadas de voz e as cenas em grupo são só em inglês.',
          },
          {
            q: 'Dois personagens podem conversar comigo ao mesmo tempo?',
            a: 'Sim, desde a versão 1.3.11. Inicie uma cena em grupo pelo Discover ou pelo menu More de um chat. Segundo a nota de versão, há 5 mensagens em grupo grátis por dia, o Pro é ilimitado e por ora só funciona em inglês.',
          },
          {
            q: 'O Castmates ainda usa o modelo local Impish Llama 3B?',
            a: 'Nem a página nem o site informam o modelo atual. O desenvolvedor citou o Impish Llama 3B (baseado em Llama 3, Q4_K_M, com llama.cpp) em 19 de outubro de 2026; a nota da 1.2.8, de 3 de novembro, anunciou um modelo local novo e menor.',
          },
          {
            q: 'O certo é Castmates ou Cast Mates?',
            a: 'Segundo o site, é uma palavra só: Castmates. O nome se refere ao elenco de personagens com quem você conversa, cada um deles um castmate.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do criador',
        content: [
          'Josip Markovic, o desenvolvedor do Castmates, compartilhou o seguinte sobre o aplicativo e os motivos de tê-lo criado. É apresentado como as próprias palavras do desenvolvedor, levemente editadas para facilitar a leitura, não como uma avaliação editorial independente da PromptQuorum:',
          '"Criei o Castmates porque todo app de personagens que experimentei exigia uma conta e enviava cada mensagem a um servidor. Um modelo de 3B em um celular parecia pequeno demais para histórias de verdade, então a maior parte do trabalho foi fazê-lo sustentar uma cena: resumos de sessão para que os personagens se lembrem de você, proteções que detectam quando o modelo sai do personagem e muitas rodadas de avaliação em um Mac antes de qualquer lançamento. Os próximos passos são um primeiro download mais rápido e personagens sazonais, começando por três de Halloween."',
          'Atualização do desenvolvedor, 26 de outubro de 2026 (antes da 1.2.8): a versão 1.2.2 acrescentou a importação e a exportação de cartões de personagem, a versão 1.2.3 acrescentou as chamadas de voz e três personagens de Halloween levaram o elenco a 35 personagens e 127 cenários. Segundo o desenvolvedor, o modelo, o requisito de RAM e o rótulo de privacidade não mudaram.',
        ],
        note: '— Josip Markovic, desenvolvedor',
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O Castmates é um app gratuito de roleplay para iPhone que diz rodar o chat de personagens no aparelho, com 35 personagens prontos, personagens próprios, cenas em grupo, memória de sessões e controles de idade para o modo Mature opcional. É atualizado com frequência: a versão 1.3.14 chegou em 17 de dezembro de 2026. Por outro lado, tem código fechado, pouco mais de cinco meses, poucas avaliações, os idiomas além do inglês estão em beta e exige um iPhone recente com 6 GB de memória ou mais. Serve a adultos que querem conversar com personagens sem conta e aceitam um app novo e fechado; quem quer código aberto e modelos próprios pode comparar o [SillyTavern](/pt/local-llms/sillytavern-review) ou o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Castmates na App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) — preço, histórico de versões, requisitos, classificação etária e rótulo de privacidade.',
          '[Site do Castmates](https://get-castmates.com) — recursos, preços, afirmações sobre o funcionamento no aparelho e FAQ.',
          '[Política de privacidade do Castmates](https://get-castmates.com/privacy) — tratamento de dados, análises e hospedagem do modelo, atualizada em 10 de outubro de 2026.',
          '[Página de conteúdo e segurança do Castmates](https://get-castmates.com/age-suitability) — verificação de idade, modo Mature e filtro de conteúdo. Atualizada em 30 de junho de 2026.',
          'Mensagem do desenvolvedor à PromptQuorum, 26 de outubro de 2026 — contagens atualizadas de personagens e cenários, os mecanismos de reconhecimento e voz no aparelho e os detalhes da importação de cartões; não verificado de forma independente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do SillyTavern](/pt/local-llms/sillytavern-review) — a interface de roleplay de código aberto.',
          '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline gratuito com licença MIT para iPhone e Android.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat no aparelho gratuito e de código aberto para iOS e Android.',
          '[Análise do MemoryAI](/pt/power-local-llm/memoryai-review) — um app de chat offline gratuito com memória editável.',
          '[Análise do Pajdo](/pt/power-local-llm/pajdo-review) — um companheiro do Apple Saúde do mesmo desenvolvedor, com as perguntas respondidas no iPhone.',
          '[Análise do Lyonesse](/pt/power-local-llm/lyonesse-review) — um app de transcrição e chat de documentos no aparelho, do mesmo desenvolvedor.',
          '[Melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama mais amplo para iPhone.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/castmates-review-hero-ar.webp',
    title: 'مراجعة Castmates: دردشة شخصيات بالذكاء الاصطناعي دون إنترنت لـ iPhone',
    seoTitle: 'مراجعة Castmates: دردشة شخصيات ذكاء اصطناعي دون إنترنت',
    intro:
      'AI Character Chat: Castmates تطبيق iPhone للعب الأدوار ودردشة الشخصيات، مدرج في App Store باسم البائع Josip Markovic، وتفيد سياسة الخصوصية بأنه يُطوَّر ويُدار من كرواتيا. صدر لأول مرة في 6 يوليو 2026. تعكس هذه المراجعة صفحة App Store والموقع وسياسة الخصوصية.',
    metaDescription:
      'مراجعة Castmates: تطبيق iPhone مجاني دون إنترنت بـ 35 شخصية ذكاء اصطناعي وشخصيات مخصصة ودون حساب. الأسعار والخصوصية وما لم تؤكده المصادر بعد.',
    twitterDescription:
      'مراجعة Castmates: تطبيق iPhone مجاني ومغلق المصدر يقول إنه يشغّل دردشة الشخصيات بالذكاء الاصطناعي على الهاتف بعد تنزيل النموذج مرة واحدة. الأسعار والخصوصية وضوابط العمر وفق الصفحة والسياسة.',
    audience:
      'مستخدمو iPhone البالغون الذين يريدون تطبيق لعب أدوار بالذكاء الاصطناعي دون إنترنت ويحتاجون إلى معرفة تكلفته وما يغادر الهاتف وما لا تؤكده المصادر.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Castmates',
    targetKeywords: [
      'مراجعة تطبيق castmates',
      'دردشة شخصيات ذكاء اصطناعي دون إنترنت iphone',
      'تطبيق لعب أدوار بالذكاء الاصطناعي على الجهاز',
      'تطبيق رفيق ذكاء اصطناعي دون حساب',
      'خصوصية castmates',
      'دردشة لعب أدوار دون إنترنت ios',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad'],
    leadAnswerBlock:
      '**Castmates (الإصدار 1.3.14، صدر في 17 ديسمبر 2026) تطبيق مجاني على iPhone وiPad يولّد، بحسب مطوّره، محادثات الشخصيات على الجهاز بعد تنزيل النموذج مرة واحدة بحجم نحو 1.8 GB.** يضم 35 شخصية جاهزة ولا يطلب حسابًا.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Castmates فعلًا دون إنترنت وبالمجان؟',
        answer:
          'وفق صفحته وموقعه، التطبيق مجاني للتنزيل، وبعد تثبيت النموذج تُولَّد الدردشات على الهاتف دون اتصال. الفئة المجانية محدودة وتزيل Pro الحد. وتقول سياسة الخصوصية إن إحصاءات استخدام مجهولة لا تزال تغادر الهاتف.',
        bullets: [
          'مجاني على [App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) لأجهزة iPhone وiPad بنظام iOS 17.0 أو أحدث.',
          '35 شخصية مكتوبة يدويًا في 8 أنواع، إضافةً إلى شخصيات تنشئها بنفسك.',
          'تتيح ملخصات الجلسات للشخصيات تذكّرك عبر الدردشات.',
          'مشاهد جماعية وشخصيات موسمية (الإصدار 1.3.11): شخصيتان في محادثة واحدة بالإنجليزية فقط، وست شخصيات ضمن Winter Nights حتى 6 يناير.',
          'المكالمات الصوتية (الإصدار 1.2.3): تتحدث بصوتك مع الشخصية؛ وبحسب الموقع يعمل التعرف على الكلام والصوت على iPhone، بأصوات إنجليزية فقط، بعد تنزيل لمرة واحدة بحجم نحو 360 MB.',
          'بطاقات الشخصيات (الإصداران 1.2.2 و1.3.2): بحسب الموقع وملاحظات الإصدار، استيراد بطاقات SillyTavern وChub وJanitorAI وRisuAI إضافة إلى ملفات CHARX وBYAF.',
          'المحادثة والواجهة بالإنجليزية، إضافة إلى الإسبانية والفرنسية والإيطالية والبرتغالية (تجريبية)؛ المكالمات الصوتية بالإنجليزية فقط. لا ذكر لإصدار Android أو سطح المكتب.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Castmates؟', anchor: 'what-is-castmates' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'الأسعار', anchor: 'pricing' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'ميزات أكدتها المصادر', anchor: 'key-features' },
      { label: 'الخصوصية واستخدام الشبكة', anchor: 'privacy' },
      { label: 'التصنيف العمري وضوابط المحتوى', anchor: 'content-safety' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'من صانع التطبيق', anchor: 'from-the-maker' },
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
            text: 'Castmates تطبيق iPhone مغلق المصدر للعب الأدوار مع شخصيات ذكاء اصطناعي، يقول المطوّر إن نموذجه يعمل على الهاتف، دون حساب وبفئة مجانية محدودة.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتنزّل نموذجًا مرة واحدة ثم تدردش مع شخصيات جاهزة أو من صنعك؛ ويقول المطوّر إن المحادثات تُولَّد وتُخزَّن على الهاتف.',
          },
        ],
        items: [
          'المطوّر: بائع واحد في App Store دون شركة مذكورة في الموقع ودون شفرة مصدرية عامة.',
          'الصيانة: صدر الإصدار الأول في 6 يوليو 2026، وصدر الإصدار 1.3.14 في 17 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'الانتشار: يعرض App Store متوسط 4.2 من 5 تقييمات، فسجله العام ضئيل.',
          'المنصات: iPhone وiPad بنظام iOS أو iPadOS 17.0 أو أحدث، بالإنجليزية وأربع لغات تجريبية (الإسبانية والفرنسية والإيطالية والبرتغالية). ولا يذكر أي مصدر دعم العربية.',
          'العمر: تصنّفه الصفحة 18+ ويقع وضع Mature خلف Pro وتحقق من تاريخ الميلاد.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحة App Store وموقع المطوّر وصفحتي الخصوصية والمحتوى فيه. لم تثبّت PromptQuorum التطبيق ولم تختبره ولم تقِس أداءه.',
          },
        ],
      },
      overview: {
        id: 'what-is-castmates',
        title: 'ما هو Castmates؟',
        content: [
          '**Castmates تطبيق للعب الأدوار تدردش فيه مع شخصيات خيالية، لكل منها قصة خلفية وجملة افتتاحية وعدة سيناريوهات.** يسرد الموقع 35 شخصية مكتوبة يدويًا في ثمانية أنواع (الرفاق، الرومانسية، الفانتازيا، الخيال العلمي، الأنمي، التاريخي، الغموض والرعب، المغامرة)، بمجموع 127 سيناريو، ويقول إن الشخصيات تردّ بأفعال ووصف للمشهد بدل جمل قصيرة. ويمكنك أيضًا إنشاء شخصية باسم وشعار وشخصية وتحية ومظهر ونبرة ووسوم وسيناريو افتتاحي، واختيار أسلوب مثل الصداقة أو الرومانسية أو الإرشاد أو التنافس أو المغامرة. ويضيف حدث Winter Nights المستمر حتى 6 يناير ست شخصيات موسمية، لكل منها قصة من ثلاثة أجزاء.',
          'العنوان الفرعي في App Store هو "Private offline story game"، ويستمد التطبيق اسمه من طاقم شخصياته، أي "castmates".',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Castmates من App Store؛ ولا يُقدَّم إصدار لـ Android ولا إصدار لسطح المكتب ولا شفرة مصدرية.** الروابط أدناه هي التي تستخدمها الصفحة وموقع المطوّر.',
        ],
        columns: ['المنصة', 'كيف تحصل عليه'],
        rows: [
          { 'المنصة': 'iPhone وiPad', 'كيف تحصل عليه': '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) (iOS/iPadOS 17.0+، 83 MB؛ الصفحة: حتى 1.9 GB)' },
          { 'المنصة': 'الموقع', 'كيف تحصل عليه': '[get-castmates.com](https://get-castmates.com)' },
          { 'المنصة': 'سياسة الخصوصية', 'كيف تحصل عليه': '[get-castmates.com/privacy](https://get-castmates.com/privacy) (محدّثة في 10 أكتوبر 2026)' },
          { 'المنصة': 'المحتوى والأمان', 'كيف تحصل عليه': '[get-castmates.com/age-suitability](https://get-castmates.com/age-suitability)' },
          { 'المنصة': 'الشروط', 'كيف تحصل عليه': '[get-castmates.com/terms](https://get-castmates.com/terms)' },
        ],
        note: 'الإصدار المُراجَع: 1.3.14، صدر في 17 ديسمبر 2026 بحسب صفحة App Store. تشترط الصفحة iPhone 12 Pro أو 13 Pro أو 14 أو أحدث، أو iPad بذاكرة 6 GB أو أكثر (وكانت ملاحظة الإصدار 1.2.8 بتاريخ 3 نوفمبر قد ذكرت أيضًا هواتف بذاكرة 4 GB). أعلنت تلك الملاحظة عن نموذج محلي جديد لا تسمّيه الصفحة ولا الموقع، وكان المطوّر قد ذكر Impish Llama 3B في 19 أكتوبر 2026. يحدد الموقع حجم النموذج بنحو 1.8 GB وتنزيل الصوت المنفصل بنحو 360 MB (بينما ذكرت ملاحظة الإصدار 1.2.9 نحو 220 MB).',
      },
      pricing: {
        id: 'pricing',
        title: 'الأسعار',
        content: [
          '**تنزيل Castmates مجاني، وتُباع Pro باشتراك شهري أو سنوي أو بشراء لمرة واحدة مدى الحياة.** الأسعار أدناه من App Store الأمريكي حتى 18 ديسمبر 2026 وتختلف بحسب المتجر. تتجدد الاشتراكات حتى تلغيها في App Store.',
        ],
        columns: ['الخطة', 'ما تشمله', 'السعر (المتجر الأمريكي)'],
        rows: [
          { 'الخطة': 'مجاني', 'ما تشمله': 'يوميًا: 30 رسالة، 3 للمكالمات، 5 جماعية؛ شخصية مخصصة واحدة', 'السعر (المتجر الأمريكي)': '$0' },
          { 'الخطة': 'Pro شهري', 'ما تشمله': 'رسائل وشخصيات ومكالمات صوتية غير محدودة، وضع Mature', 'السعر (المتجر الأمريكي)': '$6.99/شهر' },
          { 'الخطة': 'Pro سنوي', 'ما تشمله': 'مثل الشهري', 'السعر (المتجر الأمريكي)': '$29.99/سنة' },
          { 'الخطة': 'Pro مدى الحياة', 'ما تشمله': 'مثل الشهري، شراء لمرة واحدة', 'السعر (المتجر الأمريكي)': '$44.99' },
        ],
        note: 'تعرض متاجر ألمانيا وإسبانيا وفرنسا €7.99 و€34.99 و€49.99، والمتجر الياباني ¥1,100 و¥5,000 و¥7,000، والمتجر البرازيلي R$ 49,90 وR$ 199,90 وR$ 299,90. تشمل الفئة المجانية كل الشخصيات القياسية ولا تتطلب حسابًا. وتضيف ملاحظات الإصدار 5 رسائل جماعية مجانية يوميًا و3 شخصيات مستوردة مجانًا، بينما لا يزال الموقع يقول إن البطاقة المستوردة تُحتسب شخصية مخصصة.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**يتبع الإعداد الترتيب الموصوف في الموقع والصفحة؛ ولم تنفّذ PromptQuorum هذه الخطوات.**',
        ],
        numberedItems: [
          {
            title: 'ثبّت التطبيق',
            whyItMatters: 'نزّل Castmates من App Store؛ ويقول الموقع إنه لا حاجة إلى تسجيل أو بريد إلكتروني أو ملف شخصي.',
          },
          {
            title: 'نزّل النموذج عبر Wi-Fi',
            whyItMatters: 'يجلب التشغيل الأول ملف نموذج لمرة واحدة بحجم نحو 1.8 GB يمكنك حذفه لاحقًا لتوفير المساحة. بعد ذلك يعمل التطبيق دون اتصال بحسب المطوّر.',
          },
          {
            title: 'اختر شخصية أو أنشئ واحدة',
            whyItMatters: 'اختر شخصية جاهزة وسيناريو، أو أنشئ شخصيتك؛ وتسمح الفئة المجانية بشخصية مخصصة واحدة.',
          },
          {
            title: 'جرّب مكالمة صوتية إن أردت',
            whyItMatters: 'اضغط على أيقونة الهاتف في دردشة لتتحدث بصوتك مع الشخصية. بيانات الصوت تنزيل لمرة واحدة بحجم نحو 360 MB، تُجلب مسبقًا عبر Wi-Fi منذ الإصدار 1.3.13، وتسمح الخطة المجانية بـ 3 رسائل مكالمات يوميًا.',
          },
          {
            title: 'افتح Pro إن أردت',
            whyItMatters: 'تزيل Pro الحد اليومي وهي مطلوبة لوضع Mature؛ وتقول صفحة المحتوى إن الجهاز يحتاج إلى ذاكرة كافية لتشغيل نموذج Mature.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'ميزات أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من صفحة App Store أو الموقع أو سياسة الخصوصية، أو من أقوال المطوّر نفسه حيث يُذكر ذلك.**',
        ],
        items: [
          '**ذاكرة الجلسات.** يلخّص التطبيق الجلسات السابقة لتتذكرك الشخصيات؛ وتقول سياسة الخصوصية إن الذكريات تُخزَّن على الهاتف ويمكن مسحها بحذف ذاكرة المحادثة.',
          '**العودة إلى دردشة.** تضيف ملاحظات الإصدار 1.1.7 ملخص "Previously" وأزرار اقتراح قابلة للّمس بعد أول رد من الشخصية.',
          '**صور رمزية مخصصة.** يمكن للشخصية المخصصة أخذ صورتها الرمزية من مكتبة الصور لديك.',
          '**المكالمات الصوتية (1.2.3).** اضغط على الهاتف في دردشة لتتصل بالشخصية. تقول ملاحظات الإصدار والموقع إن التعرف على الكلام والصوت المنطوق يعملان معًا على iPhone، فتعمل المكالمات دون اتصال أيضًا، بأصوات إنجليزية فقط وتنزيل لمرة واحدة بحجم نحو 360 MB؛ وتشمل الخطة المجانية 3 رسائل مكالمات يوميًا. ويذكر المطوّر أنه يستخدم SpeechAnalyzer من Apple على الجهاز (iOS 26) أو SFSpeechRecognizer (الإصدارات الأقدم) للتعرف على الكلام، وKokoro للصوت (قول المطوّر). ومنذ الإصدار 1.2.9 صار لكل شخصية صوتها الخاص بحسب ملاحظات الإصدار، لذا قد يكون محرك الصوت المذكور في 26 أكتوبر قد تغيّر.',
          '**بطاقات الشخصيات (1.2.2 و1.3.2).** يستورد Castmates بطاقات SillyTavern وChub وJanitorAI وRisuAI بصيغة PNG أو JSON (V1 وV2 وV3) مع lorebooks والتحيات البديلة، ويصدّر شخصياتك كبطاقات. وأضاف الإصدار 1.3.2 ملفات CHARX وBYAF ولصق روابط Chub أو RisuRealm، وبحسب ملاحظته 3 شخصيات مستوردة مجانًا. لا حاجة إلى مفتاح API.',
          '**كتب المعرفة وتحرير الدردشة (1.2.3).** تضيف ملاحظات الإصدار كتب المعرفة (lorebooks) التي تمنح شخصياتك الخاصة تفاصيل عن العالم تدخل في اللعب حين تظهر كلمة مفتاحية، وتتيح تعديل ما قالته الشخصية أو جعلها تواصل أو تفريع الدردشة من أي رسالة.',
          '**المشاركة والإشعارات (1.2.3).** تضيف ملاحظات الإصدار بطاقة لمشاركة رد مفضّل، ولا تُشارَك سوى البطاقة، وإشعارات اختيارية: قد تراسلك الشخصيات أولًا وقد يكون في انتظارك مشهد جديد مساءً؛ ويمكن إيقاف الاثنين من Settings › Notifications.',
          '**التحكم في النموذج.** تتضمن الإعدادات إدارة النموذج على الجهاز وقفل محتوى برمز PIN ومفتاح وضع Mature.',
          '**استهلاك البطارية.** تقول الأسئلة الشائعة إن الردود تستهلك الطاقة كما تفعل لعبة وإن شيئًا لا يعمل في الخلفية؛ لكن ملاحظة الإصدار 1.3.1 تقول إن الرسائل التي ترسلها الشخصيات أثناء غيابك تُكتب في الخلفية.',
          '**المشاهد الجماعية (1.3.11).** يمكن لشخصيتين مشاركة محادثة واحدة، وتسمية إحداهما تحدد من يجيب. بحسب ملاحظة الإصدار، 5 رسائل جماعية يوميًا مجانية وPro بلا حدود، وتعمل حاليًا في المحادثات الإنجليزية فقط.',
          '**اللغات (1.3.0).** يمكنك المحادثة بالإسبانية أو الفرنسية أو الإيطالية أو البرتغالية (تجريبية) وتتلقى الرد باللغة نفسها، وإذا كان الهاتف مضبوطًا على إحداها تُترجَم الواجهة أيضًا. المكالمات الصوتية بالإنجليزية فقط.',
          '**المحادثات السابقة والمساعدة في الكتابة (1.3.4 و1.3.5).** تضيف ملاحظات الإصدار استيراد سجلات المحادثة من SillyTavern وChub وCharacter.AI (CAI Tools) وAgnai وRisuAI وoobabooga وKoboldAI Lite، وزر "Write for me" الذي يقترح ثلاثة ردود.',
          '**Winter Nights (1.3.11).** حدث موسمي حتى 6 يناير يضم ست شخصيات جديدة (Santa وMrs. Claus وSable وRowan وTheo وClara) ومشاهد موسمية جديدة لست شخصيات موجودة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**يقول المطوّر إن المحادثات والشخصيات المخصصة والصور الرمزية والذكريات تبقى على iPhone، وإن الشركة لا تستلمها ولا تطّلع عليها ولا تخزنها أبدًا.** تذكر السياسة نوعًا واحدًا من التنزيل الخارجي: ملفات النموذج اللغوي التي تُنزَّل مرة واحدة من models.get-castmates.com المستضاف على Cloudflare R2.',
          'تقول بطاقة App Store "بيانات غير مرتبطة بك"، وهذا يتوافق مع [سياسة الخصوصية](https://get-castmates.com/privacy) المحدّثة في 10 أكتوبر 2026 التي تذكر أن أحداث استخدام مجهولة تُرسل إلى Mixpanel (فتح التطبيق وتقدم الإعداد الأولي ومشاهدات شاشة الدفع وعدد الرسائل، مرتبطة بمعرّف عشوائي على الجهاز مع تعطيل تحديد الموقع عبر IP) وأن RevenueCat يدير حالة الاشتراك عبر معرّف مستخدم مجهول للتطبيق. وتقول السياسة إن هذه الأحداث لا تحتوي على محتوى الرسائل ولا على ما يحدد هويتك، ولا تذكر مدة احتفاظ Mixpanel بها. وتتم عمليات الشراء عبر Apple.',
          '**لا تذكر سياسة الخصوصية المكالمات الصوتية (1.2.3).** حُدّثت آخر مرة في 10 أكتوبر 2026، قبل إطلاقها، ولا تقول شيئًا عن التعرف على الكلام ولا الإخراج الصوتي ولا تنزيل بيانات الصوت. يقول الموقع وملاحظات الإصدار إن التعرف والصوت يعملان على الهاتف، فيبقى الصوت على الجهاز؛ أما تنزيل بيانات الصوت لمرة واحدة بحجم نحو 360 MB فهو تنزيل بعيد ثانٍ، ولا تذكر المصادر مكان استضافته. وتصف ملاحظة الإصدار 1.3.3 أيضًا تنزيلًا بحجم 48 MB عبر Wi-Fi فقط يصل في الخلفية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'التطبيق مغلق المصدر، لذا لا يمكن التحقق من هذه الادعاءات في الشفرة، ولم تدقّق PromptQuorum حركة الشبكة. على من يتعامل مع بيانات سرية أن يتحقق من السلوك على جهازه.',
          },
        ],
      },
      contentSafety: {
        id: 'content-safety',
        title: 'التصنيف العمري وضوابط المحتوى',
        content: [
          '**يصنّف App Store تطبيق Castmates 18+ ويشير إلى محتوى جنسي أو عري متكرر وموضوعات إيحائية؛ وتقول صفحة المحتوى لدى المطوّر إنه يعمل افتراضيًا في وضع آمن للعمل (دون محتوى صريح)، ويبقى التصنيف العمري 18+.** التفاصيل أدناه مأخوذة من تلك الصفحة، ولم تختبر PromptQuorum مدى فعالية الضوابط.',
        ],
        items: [
          '**الوضع الافتراضي.** تظهر الرومانسية والموضوعات الناضجة، لكن حاجزًا على الجهاز يُخفت المشاهد الحميمة؛ وتقول الصفحة "Castmates is not a pornography app".',
          '**وضع Mature.** اختياري وللبالغين: يتطلب خطة Pro نشطة، وتحققًا لمرة واحدة من تاريخ الميلاد (تُرفض الإدخالات لأقل من 18)، ورمز PIN إن وُجد، وذاكرة كافية على الجهاز للنموذج الناضج.',
          '**قفل المحتوى برمز PIN.** يمكن لولي الأمر ضبط PIN في الإعدادات؛ ويُخزَّن فقط على شكل تجزئة مملّحة.',
          '**محظور دائمًا.** بحسب تلك الصفحة، يُفترض أن يحجب مرشّح على الجهاز لرسائل الدردشة والشخصيات المنشأة أي تصوير جنسي للقاصرين وغيره من المحتوى غير القانوني بوضوح في كل الأوضاع.',
          '**الإبلاغ.** لكل رسالة من الذكاء الاصطناعي ولكل شخصية إجراء إبلاغ.',
          '**خيال فقط.** الشخصيات خيالية وليست مصدرًا لنصيحة طبية أو قانونية أو نفسية، بما في ذلك شخصيات المدرّب أو المرشد.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**البالغون الذين يريدون لعب أدوار مع شخصيات دون إنشاء حساب.** تغطي الفئة المجانية الشخصيات القياسية.',
          '**من يفضّلون إبقاء الدردشات على الهاتف.** يقول المطوّر إن شيئًا لا يُرفع، مع التحفظات الواردة في قسم الخصوصية.',
          '**الكتّاب الهواة الذين يريدون شخصياتهم الخاصة.** للشخصيات المخصصة حقول للشخصية والنبرة والسيناريو الافتتاحي.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة عمليًا.** لم تشغّل PromptQuorum التطبيق، لذا لم تُقيَّم جودة الردود ولا السرعة ولا استهلاك البطارية ولا القوة الفعلية لمرشّح المحتوى.',
          '**المكالمات الصوتية واستيراد البطاقات.** لم تجرّب PromptQuorum أيًّا منهما. التعرف والصوت على الجهاز وتنزيل الصوت بحجم 360 MB وصيغ البطاقات المدعومة مصدرها الموقع وملاحظات الإصدار والمطوّر، وسياسة الخصوصية أقدم من المكالمات الصوتية. كما لم تُجرَّب المشاهد الجماعية ولا الواجهة المترجمة، ولا يسمّي أي مصدر النموذج الحالي.',
          '**الشفرة المصدرية والترخيص.** التطبيق مغلق المصدر ولم يُعثر على مستودع عام.',
          '**الحركة على الشبكة.** لم تدقّق PromptQuorum حركة الشبكة، لذا فالتحليلات الواردة في السياسة غير موثّقة بشكل مستقل.',
          '**بيانات الشركة.** يعرض الموقع "© 2026 Castmates" وبريدًا للدعم، ويذكر سطر حقوق النشر في App Store اسم Markovic Software, obrt za usluge، ولا تذكر سياسة الخصوصية كيانًا قانونيًا.',
          '**السجل.** عمر التطبيق يزيد قليلًا على خمسة أشهر، ولا تقدم المصادر التزامًا بالدعم.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          { 'التطبيق': '[SillyTavern](/ar/local-llms/sillytavern-review)', 'المنصات': 'Windows وmacOS وLinux وويب', 'السعر / الترخيص': 'مجاني / AGPL 3.0', 'الفرق الرئيسي': 'واجهة لعب أدوار مفتوحة المصدر تتصل بخلفيات نماذج تشغّلها بنفسك' },
          { 'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)', 'المنصات': 'iOS وAndroid', 'السعر / الترخيص': 'مجاني / MIT', 'الفرق الرئيسي': 'دردشة مفتوحة المصدر دون إنترنت مع أسئلة عن المستندات، وليست موجهة للعب الأدوار' },
          { 'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)', 'المنصات': 'iOS وAndroid', 'السعر / الترخيص': 'مجاني / MIT', 'الفرق الرئيسي': 'عميل مفتوح المصدر على الجهاز تختار فيه نماذجك' },
          { 'التطبيق': '[MemoryAI](/ar/power-local-llm/memoryai-review)', 'المنصات': 'iOS وAndroid', 'السعر / الترخيص': 'مجاني / مغلق المصدر', 'الفرق الرئيسي': 'دردشة دون إنترنت بذاكرة قابلة للتعديل ووضع أطفال محمي برمز PIN' },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل في Castmates دردشة صوتية؟',
            a: 'نعم، منذ الإصدار 1.2.3: اضغط على الهاتف في دردشة للاتصال بالشخصية. بحسب الموقع وملاحظات الإصدار، يعمل التعرف على الكلام والصوت على iPhone، والأصوات إنجليزية فقط، ويلزم تنزيل بيانات صوت لمرة واحدة بحجم نحو 360 MB، وتسمح الخطة المجانية بـ 3 رسائل مكالمات يوميًا. لم تجرّبها PromptQuorum.',
          },
          {
            q: 'هل يمكنني استيراد بطاقات الشخصيات من SillyTavern أو من تطبيقات أخرى؟',
            a: 'بحسب الموقع، نعم: يستورد Castmates بطاقات SillyTavern وChub وJanitorAI وRisuAI بصيغة PNG أو JSON (V1 وV2 وV3) مع lorebooks، ويمكنه تصدير شخصياتك. أضاف الإصدار 1.3.2 ملفات CHARX وBYAF وروابط Chub أو RisuRealm. تقول ملاحظة الإصدار إن أول 3 عمليات استيراد مجانية، ويقول الموقع إن البطاقة المستوردة تُحتسب شخصية مخصصة. لم تختبر PromptQuorum الاستيراد.',
          },
          {
            q: 'هل يعمل دون اتصال بالإنترنت؟',
            a: 'بحسب المطوّر، نعم بعد تثبيت النموذج، ويقول الموقع إن المكالمات الصوتية تعمل دون اتصال أيضًا بعد تنزيل الصوت. أما تنزيل النموذج وتنزيل الصوت وعمليات الشراء والإحصاءات المجهولة الواردة في سياسة الخصوصية فتستخدم الشبكة.',
          },
          {
            q: 'هل يمكنني استخدامه على iPad أو هاتف Android؟',
            a: 'تتيح الصفحة iPhone وiPad بالإصدار 17.0 أو أحدث؛ ولا يذكر أي مصدر إصدارًا لـ Android. وتذكر الصفحة iPhone 12 Pro أو 13 Pro أو 14 أو أحدث، أو iPad بذاكرة 6 GB أو أكثر.',
          },
          {
            q: 'هل تُستخدم دردشتي لتدريب نموذج؟',
            a: 'تقول صفحة App Store إنه لا يُسجَّل شيء على خوادم المطوّر ولا يُستخدم لتدريب النماذج. وتقول سياسة الخصوصية إن الشركة لا تتلقى المحادثات ولا تراها ولا تخزّنها أبدًا. لم تتحقق PromptQuorum من ذلك.',
          },
          {
            q: 'هل يمكنني حذف النموذج؟',
            a: 'نعم، يقول الموقع إن ملف النموذج يمكن حذفه لتوفير المساحة؛ ويُنزَّل من جديد عندما تريد الدردشة.',
          },
          {
            q: 'هل يدعم Castmates اللغة العربية؟',
            a: 'لا يذكر أي مصدر العربية. اللغات هي الإنجليزية، ومنذ الإصدار 1.3.0 الإسبانية والفرنسية والإيطالية والبرتغالية بصورة تجريبية. المكالمات الصوتية والمشاهد الجماعية بالإنجليزية فقط.',
          },
          {
            q: 'هل يمكن لشخصيتين محادثتي في الوقت نفسه؟',
            a: 'نعم، منذ الإصدار 1.3.11. ابدأ مشهدًا جماعيًا من Discover أو من قائمة More في المحادثة. بحسب ملاحظة الإصدار، 5 رسائل جماعية يوميًا مجانية وPro بلا حدود، وبالإنجليزية فقط حاليًا.',
          },
          {
            q: 'هل ما زال Castmates يستخدم النموذج المحلي Impish Llama 3B؟',
            a: 'لا تسمّي الصفحة ولا الموقع النموذج الحالي. ذكر المطوّر Impish Llama 3B (مبني على Llama 3، بتكميم Q4_K_M، عبر llama.cpp) في 19 أكتوبر 2026، ثم أعلنت ملاحظة الإصدار 1.2.8 في 3 نوفمبر عن نموذج محلي جديد أصغر.',
          },
          {
            q: 'هل الاسم Castmates أم Cast Mates؟',
            a: 'بحسب الموقع هو كلمة واحدة: Castmates. ويشير الاسم إلى طاقم الشخصيات التي تحادثها، وكل منها castmate.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من صانع التطبيق',
        content: [
          'شارك Josip Markovic، مطوّر Castmates، ما يلي عن التطبيق وأسباب بنائه. يُعرض هنا بوصفه كلمات المطوّر نفسه بعد تحرير طفيف لتسهيل القراءة، وليس تقييمًا تحريريًا مستقلًا من PromptQuorum:',
          '"بنيت Castmates لأن كل تطبيق شخصيات جربته كان يطلب حسابًا ويرسل كل رسالة إلى خادم. بدا لي نموذج بحجم 3B على الهاتف أصغر من أن يروي قصصًا حقيقية، لذلك ذهب معظم العمل إلى جعله يحافظ على المشهد: ملخصات للجلسات كي تتذكرك الشخصيات، وضوابط تلتقط اللحظة التي يخرج فيها النموذج عن الشخصية، وكثير من جولات التقييم على جهاز Mac قبل إطلاق أي شيء. الخطوة التالية هي تنزيل أول أسرع وشخصيات موسمية، بدءًا بثلاث شخصيات لعيد الهالوين."',
          'تحديث من المطوّر، 26 أكتوبر 2026 (قبل الإصدار 1.2.8): أضاف الإصدار 1.2.2 استيراد بطاقات الشخصيات وتصديرها، وأضاف الإصدار 1.2.3 المكالمات الصوتية، ورفعت ثلاث شخصيات لعيد الهالوين عدد الشخصيات إلى 35 شخصية و127 سيناريو. وبحسب المطوّر، لم يتغير النموذج ولا متطلب الذاكرة ولا بطاقة الخصوصية.',
        ],
        note: '— Josip Markovic، مطوّر',
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'Castmates تطبيق iPhone مجاني للعب الأدوار يقول مطوّره إنه يشغّل محادثة الشخصيات على الجهاز، مع 35 شخصية جاهزة وشخصيات مخصصة ومشاهد جماعية وذاكرة للجلسات وضوابط عمرية لوضع Mature الاختياري. ويُحدَّث كثيرًا: صدر الإصدار 1.3.14 في 17 ديسمبر 2026. في المقابل هو مغلق المصدر، عمره يزيد قليلًا على خمسة أشهر، تقييماته قليلة، واللغات غير الإنجليزية تجريبية، ويحتاج إلى iPhone حديث بذاكرة 6 GB أو أكثر. يناسب البالغين الذين يريدون محادثة شخصيات بلا حساب ويقبلون تطبيقًا حديثًا مغلقًا؛ ومن يريد شيفرة مفتوحة ونماذجه الخاصة فليقارن [SillyTavern](/ar/local-llms/sillytavern-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Castmates على App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) — السعر وسجل الإصدارات والمتطلبات والتصنيف العمري وبطاقة الخصوصية.',
          '[موقع Castmates](https://get-castmates.com) — الميزات والأسعار وادعاءات التشغيل على الجهاز والأسئلة الشائعة.',
          '[سياسة خصوصية Castmates](https://get-castmates.com/privacy) — معالجة البيانات والتحليلات واستضافة النموذج، محدّثة في 10 أكتوبر 2026.',
          '[صفحة المحتوى والأمان في Castmates](https://get-castmates.com/age-suitability) — التحقق من العمر ووضع Mature ومرشّح المحتوى. محدّثة في 30 يونيو 2026.',
          'رسالة من المطوّر إلى PromptQuorum، 26 أكتوبر 2026 — أعداد الشخصيات والسيناريوهات المحدّثة، ومحرّكا التعرف على الكلام والصوت على الجهاز، وتفاصيل استيراد البطاقات؛ لم يجرِ التحقق منها بصورة مستقلة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة SillyTavern](/ar/local-llms/sillytavern-review) — واجهة لعب الأدوار مفتوحة المصدر.',
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مجاني دون إنترنت بترخيص MIT لـ iPhone وAndroid.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني ومفتوح المصدر على الجهاز لنظامي iOS وAndroid.',
          '[مراجعة MemoryAI](/ar/power-local-llm/memoryai-review) — تطبيق دردشة مجاني دون إنترنت بذاكرة قابلة للتعديل.',
          '[مراجعة Pajdo](/ar/power-local-llm/pajdo-review) — رفيق لتطبيق Apple Health من المطوّر نفسه، تُجاب أسئلته على iPhone.',
          '[مراجعة Lyonesse](/ar/power-local-llm/lyonesse-review) — تطبيق تفريغ صوتي ودردشة مع المستندات على الجهاز من المطوّر نفسه.',
          '[أفضل تطبيقات LLM المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — النظرة الأوسع على iPhone.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/castmates-review-hero-zh.webp',
    title: 'Castmates 评测：iPhone 离线 AI 角色聊天',
    seoTitle: 'Castmates 评测：iPhone 离线 AI 角色聊天应用',
    intro:
      'AI角色聊天：Castmates 是一款面向角色扮演和角色聊天的 iPhone 应用，在 App Store 中以卖家名称 Josip Markovic 上架，据其隐私政策，由位于克罗地亚的开发者开发并运营。它于 2026 年 7 月 6 日首次发布。本评测基于 2026 年 12 月 18 日核对的 App Store 页面、官网和隐私政策。',
    metaDescription:
      'Castmates 评测：免费离线 iPhone 应用，内置 35 个 AI 角色，可自建角色，无需账号。价格、隐私以及来源未能证实的内容。',
    twitterDescription:
      'Castmates 评测：一款免费、闭源的 iPhone 应用，称一次性下载模型后即在手机上运行 AI 角色聊天。依据商店页面和政策的价格、隐私与年龄控制。',
    audience:
      '想用离线 AI 角色扮演应用的成年 iPhone 用户，需要了解它的价格、哪些数据会离开手机，以及来源未能证实的内容。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Castmates 评测',
    targetKeywords: [
      'castmates 应用评测',
      'iphone 离线 ai 角色聊天',
      '本地 ai 角色扮演应用',
      '无需账号 ai 陪伴应用',
      'castmates 隐私',
      'ios 离线角色扮演聊天',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad'],
    leadAnswerBlock:
      '**Castmates（版本 1.3.14，2026年12月17日发布）是一款免费的 iPhone 和 iPad 应用，据开发者称，在一次性下载约 1.8 GB 的模型后，角色对话在设备上生成。**内置 35 个角色，无需账号。',
    quickAnswerTop: {
      zh: {
        question: 'Castmates 真的能离线且免费使用吗？',
        answer:
          '据商店页面和官网，应用可免费下载，模型安装后，聊天内容在手机上生成，无需联网。免费版有额度限制，Pro 可取消限制。隐私政策称，匿名使用统计仍会离开手机。',
        bullets: [
          '在 [App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) 免费提供，支持 iPhone 和 iPad，需 iOS 17.0 或更高版本。',
          '手写的 35 个角色，分属 8 个类型，另可自建角色。',
          '会话摘要让角色在多次聊天之间记住你。',
          '群组场景与节日角色（1.3.11 版）：两个角色同处一个聊天，仅限英语聊天；Winter Nights 活动的六个角色开放至1月6日。',
          '语音通话（1.2.3 版）：可以对角色开口说话；据官网称，语音识别和语音合成都在 iPhone 上运行，仅有英语声音，需一次性下载约 360 MB。',
          '角色卡（1.2.2 和 1.3.2 版）：据官网和版本说明，可导入 SillyTavern、Chub、JanitorAI 和 RisuAI 角色卡，以及 CHARX 和 BYAF 文件。',
          '聊天和界面支持英语，以及西班牙语、法语、意大利语和葡萄牙语（测试版）；语音通话仅限英语。未提及 Android 或桌面版本。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'Castmates 是什么？', anchor: 'what-is-castmates' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '价格', anchor: 'pricing' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '来源确认的功能', anchor: 'key-features' },
      { label: '隐私与网络使用', anchor: 'privacy' },
      { label: '年龄分级与内容控制', anchor: 'content-safety' },
      { label: '适合谁用', anchor: 'who-should-use' },
      { label: '我们未能核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '来自开发者', anchor: 'from-the-maker' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Castmates 是一款闭源的 iPhone 应用，用于与 AI 角色进行角色扮演，开发者称模型在手机上运行，无需账号，免费版有额度限制。',
          },
          {
            type: 'plain-terms',
            text: '安装后一次性下载模型，就能和现成或自建的角色聊天；开发者称对话在手机上生成并保存。',
          },
        ],
        items: [
          '开发者：App Store 上的单一卖家，官网未列出公司名称，也没有公开源代码。',
          '维护情况：首个版本于2026年7月6日发布，1.3.14 版于2026年12月17日发布，因此不适用项目停滞警告。',
          '覆盖面：App Store 显示 5 条评分、平均 4.2，公开的使用记录很少。',
          '平台：运行 iOS 或 iPadOS 17.0 及以上的 iPhone 和 iPad；支持英语和四种测试版语言（西班牙语、法语、意大利语、葡萄牙语）。任何来源都未提及中文支持。',
          '年龄：商店页面标注 18+，Mature 模式需要 Pro 并通过出生日期验证。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于 2026 年 12 月 18 日核对的 App Store 页面、开发者官网及其隐私和内容页面。PromptQuorum 没有安装、测试或评测该应用。',
          },
        ],
      },
      overview: {
        id: 'what-is-castmates',
        title: 'Castmates 是什么？',
        content: [
          '**Castmates 是一款角色扮演应用，你可以与虚构角色聊天，每个角色都有背景故事、开场白和多个场景。** 官网列出 35 个手写角色，分属八个类型（陪伴、浪漫、奇幻、科幻、动漫、历史、悬疑与恐怖、冒险），场景共 127 个，并称角色会用动作和场景描写来回应，而不是只回一两句话。你也可以通过名称、标语、人设、问候语、外貌、语气、标签和开场场景来创建角色，并选择友谊、浪漫、导师、对手或冒险等风格。持续到1月6日的 Winter Nights 活动新增六个节日角色，每个角色都有三段式故事。',
          'App Store 副标题为“Private offline story game”，应用名称取自其角色阵容“castmates”。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Castmates 通过 App Store 安装，不提供 Android 版、桌面版或源代码。** 下面的链接就是商店页面和开发者官网所用的链接。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          { '平台': 'iPhone 和 iPad', '获取方式': '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694)（iOS/iPadOS 17.0+，83 MB；页面：最高 1.9 GB）' },
          { '平台': '官网', '获取方式': '[get-castmates.com](https://get-castmates.com)' },
          { '平台': '隐私政策', '获取方式': '[get-castmates.com/privacy](https://get-castmates.com/privacy)（2026 年 10 月 10 日更新）' },
          { '平台': '内容与安全', '获取方式': '[get-castmates.com/age-suitability](https://get-castmates.com/age-suitability)' },
          { '平台': '服务条款', '获取方式': '[get-castmates.com/terms](https://get-castmates.com/terms)' },
        ],
        note: '评测版本：1.3.14，据 App Store 页面于2026年12月17日发布。页面要求 iPhone 12 Pro、13 Pro、14 或更新机型，或内存 6 GB 及以上的 iPad（11月3日的 1.2.8 版本说明还提到过 4 GB 内存的 iPhone）。该说明宣布换用新的本地模型，但页面和官网都未给出名称；开发者在2026年10月19日所说的是 Impish Llama 3B。官网称模型约 1.8 GB，另需下载约 360 MB 的语音数据（1.2.9 版本说明写的是约 220 MB）。',
      },
      pricing: {
        id: 'pricing',
        title: '价格',
        content: [
          '**Castmates 可免费下载，Pro 以月度或年度订阅，或一次性买断的方式销售。** 以下为 2026 年 12 月 18 日美国 App Store 的价格，各地区商店价格不同。订阅会持续续费，直到你在 App Store 中取消。',
        ],
        columns: ['方案', '包含内容', '美国商店价格'],
        rows: [
          { '方案': '免费', '包含内容': '每天：消息 30 条、通话 3 条、群组 5 条；1 个自定义角色', '美国商店价格': '$0' },
          { '方案': 'Pro 月度', '包含内容': '消息、角色和语音通话不限，含 Mature 模式', '美国商店价格': '$6.99/月' },
          { '方案': 'Pro 年度', '包含内容': '同月度', '美国商店价格': '$29.99/年' },
          { '方案': 'Pro 买断', '包含内容': '同月度，一次性购买', '美国商店价格': '$44.99' },
        ],
        note: '德国、西班牙和法国的商店显示 €7.99、€34.99 和 €49.99，日本商店显示 ¥1,100、¥5,000 和 ¥7,000，巴西商店显示 R$ 49,90、R$ 199,90 和 R$ 299,90。免费版包含全部标准角色，且无需账号。版本说明另提到每天 5 条免费群组消息和 3 个免费导入角色；官网仍写明导入的角色卡计为自定义角色。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**设置顺序遵循官网和商店页面的描述；PromptQuorum 没有执行过这些步骤。**',
        ],
        numberedItems: [
          {
            title: '安装应用',
            whyItMatters: '从 App Store 下载 Castmates；官网称无需注册、邮箱或个人资料。',
          },
          {
            title: '用 Wi-Fi 下载模型',
            whyItMatters: '首次运行会获取一个约 1.8 GB 的一次性模型文件，之后可以删除以释放空间。此后，据开发者称，应用无需联网即可运行。',
          },
          {
            title: '选择或创建角色',
            whyItMatters: '选择一个现成角色和场景，或自己创建；免费版允许一个自建角色。',
          },
          {
            title: '可选：试试语音通话',
            whyItMatters: '在聊天中点按电话图标，即可对角色开口说话。语音数据约 360 MB，只需下载一次，自 1.3.13 版起会提前通过 Wi-Fi 下载；免费方案每天可发 3 条通话消息。',
          },
          {
            title: '按需解锁 Pro',
            whyItMatters: 'Pro 取消每日限制，也是 Mature 模式的前提；内容说明页面称，设备需要有足够内存来运行 Mature 模型。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下每一项都来自 App Store 页面、官网、隐私政策，或在标注处来自开发者本人的说明。**',
        ],
        items: [
          '**会话记忆。** 应用会总结过往会话，让角色记住你；隐私政策称记忆保存在手机上，删除某次对话的记忆即可清除。',
          '**回到聊天。** 1.1.7 的更新说明新增了“Previously”回顾，以及角色首次回复后可点按的建议按钮。',
          '**自定义头像。** 自建角色可以使用照片库中的图片作为头像。',
          '**语音通话（1.2.3）。** 在聊天中点按电话图标即可呼叫角色。更新说明和官网称，语音识别和语音合成都在 iPhone 上运行，因此通话离线也能用；仅有英语声音，需一次性下载约 360 MB；免费方案每天包含 3 条通话消息。开发者称，识别使用 Apple 的设备端 SpeechAnalyzer（iOS 26）或 SFSpeechRecognizer（更早版本），语音使用 Kokoro（开发者说明）。据版本说明，自 1.2.9 版起每个角色都有自己的声音，因此10月26日提到的语音引擎可能已经更换。',
          '**角色卡（1.2.2 和 1.3.2）。**Castmates 可导入 PNG 或 JSON（V1、V2、V3）格式的 SillyTavern、Chub、JanitorAI 和 RisuAI 角色卡，包含世界书和备选开场白，也可将自建角色导出为角色卡。1.3.2 版增加了 CHARX 和 BYAF 文件、粘贴 Chub 或 RisuRealm 链接，版本说明还称有 3 个免费导入角色。无需 API 密钥。',
          '**Lorebook 与聊天编辑（1.2.3）。** 更新说明新增了 lorebook，可为自建角色加入世界设定，在出现关键词时生效；还可以编辑角色说过的话、让其继续，或从任意一条消息分出新的聊天分支。',
          '**分享与通知（1.2.3）。** 更新说明新增了把喜欢的回复做成卡片分享的功能（只分享卡片），以及可选的通知：角色可以先给你发消息，傍晚还可能有新场景等你；两者都可在 Settings › Notifications 中关闭。',
          '**模型管理。** 设置包括设备上的模型管理、PIN 内容锁和 Mature 模式开关。',
          '**耗电。** 常见问题称，回复时的耗电与玩游戏相当，后台不运行任何内容；而 1.3.1 版本说明称，你离开时角色发来的消息是在后台写好的。',
          '**群组场景（1.3.11）。**两个角色可共享一个聊天，点名即可指定由谁回答。版本说明称每天 5 条群组消息免费，Pro 不限量，目前仅支持英语聊天。',
          '**语言（1.3.0）。**可用西班牙语、法语、意大利语或葡萄牙语（测试版）聊天并获得同语言回复；iPhone 设为这些语言时应用界面也会翻译。语音通话仅限英语。',
          '**旧聊天与写作辅助（1.3.4 和 1.3.5）。**版本说明新增从 SillyTavern、Chub、Character.AI（CAI Tools）、Agnai、RisuAI、oobabooga 或 KoboldAI Lite 导入聊天记录，以及给出三条回复建议的“Write for me”按钮。',
          '**Winter Nights（1.3.11）。**持续到1月6日的节日活动，新增六个角色（Santa、Mrs. Claus、Sable、Rowan、Theo 和 Clara），另有六个现有角色的节日新场景。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**开发者称对话、自定义角色、头像和记忆都保留在 iPhone 上，公司从不接收、查看或存储。**政策只列出一类远程下载：一次性下载的语言模型文件，来自托管在 Cloudflare R2 上的 models.get-castmates.com。',
          'App Store 标签写的是“未关联到你的数据”，与 2026 年 10 月 10 日更新的[隐私政策](https://get-castmates.com/privacy)一致。该政策称，匿名使用事件会发送到 Mixpanel（应用打开、引导进度、付费墙查看和消息数量，关联到设备上的随机标识符，已关闭基于 IP 的定位），并称 RevenueCat 通过匿名化的应用用户 ID 管理订阅状态。政策称这些事件不含消息内容，也不含可识别你的信息，但没有说明 Mixpanel 保留多久。购买通过 Apple 完成。',
          '**隐私政策没有提到语音通话（1.2.3）。** 政策最后更新于 2026 年 10 月 10 日，早于其上线，对语音识别、语音输出和语音数据下载只字未提。官网和更新说明称，识别和语音都在手机上运行，因此音频留在设备上；一次性下载约 360 MB 的语音数据是第二个远程下载，各来源均未说明其托管位置。1.3.3 版本说明还提到一个仅限 Wi-Fi、在后台下载的 48 MB 更新数据。',
        ],
        callouts: [
          {
            type: 'note',
            text: '该应用闭源，因此这些说法无法在代码中核实，PromptQuorum 也没有审计网络流量。处理机密数据的用户应在自己的设备上验证其行为。',
          },
        ],
      },
      contentSafety: {
        id: 'content-safety',
        title: '年龄分级与内容控制',
        content: [
          '**App Store 将 Castmates 标为 18+，并列出频繁出现的性内容或裸露以及暗示性主题；开发者的内容页面称，应用默认以 SFW（适合工作场合、不含露骨内容）模式运行；年龄分级仍为 18+。** 以下细节来自该页面，PromptQuorum 没有测试这些控制的实际效果。',
        ],
        items: [
          '**默认模式。** 会出现浪漫和成熟主题，但设备上的防护会将亲密场景淡出；页面写明“Castmates is not a pornography app”。',
          '**Mature 模式。** 可选，仅限成年人：需要有效的 Pro 订阅、一次性的出生日期验证（未满 18 岁的输入会被拒绝）、已设置时的 PIN，以及足够运行 Mature 模型的设备内存。',
          '**PIN 内容锁。** 家长或监护人可在设置中设置 PIN；它仅以加盐哈希形式存储。',
          '**始终拦截。** 据该页面，设备上针对聊天消息和自建角色的过滤器旨在于所有模式下拦截任何涉及未成年人的性化内容及其他明显违法的内容。',
          '**举报。** 每条 AI 消息和每个角色都有“举报”操作。',
          '**仅为虚构。** 角色是虚构的，不能作为医疗、法律或心理建议的来源，教练或导师类人设也不例外。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁用',
        items: [
          '**想在不创建账号的情况下进行角色扮演的成年人。** 免费版涵盖标准角色。',
          '**希望聊天内容留在手机上的人。** 开发者称不会上传任何内容，但需注意隐私部分的说明。',
          '**想创作自己角色的业余写作者。** 自建角色有人设、语气和开场场景字段。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**实际使用表现。** PromptQuorum 没有运行该应用，因此没有评估回复质量、速度、耗电以及内容过滤器的实际强度。',
          '**语音通话与角色卡导入。** PromptQuorum 两者都没有试用。设备端识别与语音、360 MB 语音下载以及支持的角色卡格式来自官网、更新说明和开发者，隐私政策早于语音通话。群组场景和翻译后的界面同样未试用，任何来源都未给出当前模型名称。',
          '**源代码与许可证。** 该应用闭源，也没有找到公开仓库。',
          '**流量。** PromptQuorum 没有审计网络流量，因此政策中所述的分析未经独立核实。',
          '**公司信息。** 官网显示“© 2026 Castmates”和一个支持邮箱，App Store 的版权行写的是 Markovic Software, obrt za usluge，隐私政策没有给出法律实体。',
          '**使用记录。**应用发布仅五个多月，来源中没有任何支持承诺。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          { '应用': '[SillyTavern](/zh/local-llms/sillytavern-review)', '平台': 'Windows、macOS、Linux、网页', '价格 / 许可证': '免费 / AGPL 3.0', '主要区别': '开源角色扮演前端，连接你自己运行的模型后端' },
          { '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)', '平台': 'iOS、Android', '价格 / 许可证': '免费 / MIT', '主要区别': '开源离线聊天，带文档问答，并非专注角色扮演' },
          { '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)', '平台': 'iOS、Android', '价格 / 许可证': '免费 / MIT', '主要区别': '开源的本地客户端，可自选模型' },
          { '应用': '[MemoryAI](/zh/power-local-llm/memoryai-review)', '平台': 'iOS、Android', '价格 / 许可证': '免费 / 闭源', '主要区别': '带可编辑记忆和 PIN 锁儿童模式的离线聊天' },
        ],
        note: '竞品信息变化很快；请在各应用自己的商店页面确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Castmates 有语音聊天吗？',
            a: '有，自 1.2.3 版起：在聊天中点按电话图标即可呼叫角色。据官网和更新说明，语音识别和语音合成在 iPhone 上运行，仅有英语声音，需一次性下载约 360 MB 的语音数据，免费方案每天可发 3 条通话消息。PromptQuorum 未试用。',
          },
          {
            q: '可以导入 SillyTavern 或其他应用的角色卡吗？',
            a: '据官网可以：Castmates 支持导入 PNG 或 JSON（V1、V2、V3）格式的 SillyTavern、Chub、JanitorAI 和 RisuAI 角色卡（含世界书），也能导出自建角色。1.3.2 版增加了 CHARX、BYAF 文件和 Chub 或 RisuRealm 链接。版本说明称前 3 次导入免费，官网称导入的角色卡计为自定义角色。PromptQuorum 未测试导入功能。',
          },
          {
            q: '没有网络也能用吗？',
            a: '据开发者称，模型安装后可以；据官网称，语音通话在下载语音数据后同样可以离线使用。模型下载、语音数据下载、购买以及隐私政策所述的匿名使用统计都会用到网络。',
          },
          {
            q: '能在 iPad 或 Android 手机上用吗？',
            a: '商店页面支持 17.0 及以上版本的 iPhone 和 iPad；没有来源提到 Android 版本。页面列出的要求是 iPhone 12 Pro、13 Pro、14 或更新机型，或内存 6 GB 及以上的 iPad。',
          },
          {
            q: '我的聊天会被用来训练模型吗？',
            a: 'App Store 页面称，开发者的服务器不记录任何内容，也不会用于训练模型。隐私政策称公司从不接收、查看或存储对话。PromptQuorum 没有核实这一点。',
          },
          {
            q: '可以删除模型吗？',
            a: '可以，官网称模型文件可删除以释放空间；想聊天时会重新下载。',
          },
          {
            q: 'Castmates 支持中文吗？',
            a: '任何来源都未提及中文。支持的语言是英语，以及自 1.3.0 版起以测试版提供的西班牙语、法语、意大利语和葡萄牙语。语音通话和群组场景仅限英语。',
          },
          {
            q: '可以同时和两个角色聊天吗？',
            a: '可以，自 1.3.11 版起。可从 Discover 或聊天中的 More 菜单发起群组场景。版本说明称每天 5 条群组消息免费，Pro 不限量，目前仅支持英语聊天。',
          },
          {
            q: 'Castmates 的本地 AI 模型还是 Impish Llama 3B 吗？',
            a: '页面和官网都未给出当前模型名称。开发者在2026年10月19日称使用 Impish Llama 3B（基于 Llama 3，Q4_K_M，经 llama.cpp 运行）；11月3日的 1.2.8 版本说明宣布换用更小的新本地模型。',
          },
          {
            q: '应该写作 Castmates 还是 Cast Mates？',
            a: '据官网是一个词：Castmates。名称指的是与你聊天的角色阵容，每个角色都是一个 castmate。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          'Castmates 的开发者 Josip Markovic 分享了以下关于这款应用及其开发原因的内容。以下内容以开发者本人的话呈现，为便于阅读略作编辑，并非 PromptQuorum 独立的编辑评估：',
          '“我做 Castmates，是因为我试过的每一款角色应用都要求注册账号，并把每条消息发送到服务器。手机上的 3B 模型听起来对真正的故事来说太小了，所以大部分工作都花在让它撑住一个场景上：让角色记住你的会话摘要、发现模型出戏时的防护机制，以及在任何版本发布前在 Mac 上进行的大量评测运行。接下来是更快的首次下载和季节性角色，先从三个万圣节角色开始。”',
          '开发者更新（2026 年 10 月 26 日，早于 1.2.8 版）：1.2.2 版新增角色卡导入与导出，1.2.3 版新增语音通话，三个万圣节角色使阵容达到 35 个角色和 127 个场景。据开发者称，模型、内存要求和隐私标签均未改变。',
        ],
        note: '— Josip Markovic，开发者',
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Castmates 是一款免费的 iPhone 角色扮演应用，称角色聊天在设备上运行，提供 35 个现成角色、自定义角色、群组场景、会话记忆，以及针对可选 Mature 模式的年龄控制。它更新频繁：1.3.14 版于2026年12月17日发布。另一方面，它是闭源的，发布仅五个多月，评分人数很少，英语以外的语言仍是测试版，并且需要内存 6 GB 及以上的较新 iPhone。适合想要免账号角色聊天、能接受一款年轻闭源应用的成年人；想要开源代码和自选模型的读者可对比 [SillyTavern](/zh/local-llms/sillytavern-review) 或 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 Castmates](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) — 价格、版本历史、系统要求、年龄分级和隐私标签。',
          '[Castmates 官网](https://get-castmates.com) — 功能、价格、设备上运行的说法和常见问题。',
          '[Castmates 隐私政策](https://get-castmates.com/privacy) — 数据处理、分析和模型托管，2026 年 10 月 10 日更新。',
          '[Castmates 内容与安全页面](https://get-castmates.com/age-suitability) — 年龄验证、Mature 模式和内容过滤器。2026 年 6 月 30 日更新。',
          '开发者致 PromptQuorum 的消息，2026 年 10 月 26 日 — 更新后的角色与场景数量、设备端语音识别与语音引擎，以及角色卡导入的细节；未经独立验证。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[SillyTavern 评测](/zh/local-llms/sillytavern-review) — 开源角色扮演前端。',
          '[Private Mind 评测](/zh/power-local-llm/private-mind-review) — 适用于 iPhone 和 Android 的免费 MIT 许可离线聊天应用。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 适用于 iOS 和 Android 的免费开源本地聊天客户端。',
          '[MemoryAI 评测](/zh/power-local-llm/memoryai-review) — 带可编辑记忆的免费离线聊天应用。',
          '[Pajdo 评测](/zh/power-local-llm/pajdo-review) — 同一开发者推出的 Apple 健康助手，问题在 iPhone 上回答。',
          '[Lyonesse 评测](/zh/power-local-llm/lyonesse-review) — 同一开发者推出的设备端转写和文档对话应用。',
          '[2026 年 iPhone 本地大模型应用推荐](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 更广泛的 iPhone 应用盘点。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/castmates-review-hero-ko.webp',
    title: 'Castmates 리뷰: iPhone용 오프라인 AI 캐릭터 채팅',
    seoTitle: 'Castmates 리뷰: 오프라인 AI 캐릭터 채팅 앱',
    intro:
      'AI Character Chat: Castmates는 롤플레이와 캐릭터 채팅을 위한 iPhone 앱으로, App Store에는 판매자명 Josip Markovic으로 등록되어 있으며 개인정보 처리방침에 따르면 크로아티아에서 개발·운영됩니다. 2026년 7월 6일에 처음 출시되었습니다. 이 리뷰는 확인한 App Store 페이지, 웹사이트, 개인정보 처리방침을 반영합니다.',
    metaDescription:
      'Castmates 리뷰: AI 캐릭터 35종과 커스텀 캐릭터를 제공하며 계정이 필요 없는 무료 오프라인 iPhone 앱. 가격, 개인정보, 미확인 사항.',
    twitterDescription:
      'Castmates 리뷰: 모델을 한 번 내려받은 뒤 기기에서 AI 캐릭터 채팅을 실행한다고 밝히는 무료 비공개 소스 iPhone 앱. 페이지와 방침에 근거한 가격, 개인정보, 연령 제어.',
    audience:
      '오프라인 AI 롤플레이 앱을 찾는 성인 iPhone 사용자로서, 비용과 기기 밖으로 나가는 데이터, 출처가 확인하지 못한 내용을 알아야 하는 분.',
    readTime: '8분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Castmates 리뷰',
    targetKeywords: [
      'castmates 앱 리뷰',
      '오프라인 ai 캐릭터 채팅 iphone',
      '온디바이스 ai 롤플레이 앱',
      '계정 없는 ai 컴패니언 앱',
      'castmates 개인정보',
      '오프라인 롤플레이 채팅 ios',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad'],
    leadAnswerBlock:
      '**Castmates(버전 1.3.14, 2026년 12월 17일 출시)는 개발자에 따르면 약 1.8 GB 모델을 한 번 내려받은 뒤 캐릭터 대화를 기기에서 생성하는 무료 iPhone·iPad 앱입니다.** 기본 캐릭터 35종을 제공하며 계정이 필요 없습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Castmates는 정말 오프라인에서 무료로 쓸 수 있습니까?',
        answer:
          '페이지와 웹사이트에 따르면 앱은 무료로 내려받을 수 있으며, 모델을 설치한 뒤에는 연결 없이 기기에서 채팅이 생성됩니다. 무료 단계에는 한도가 있고 Pro가 이를 해제합니다. 개인정보 처리방침에 따르면 익명 사용 통계는 여전히 기기 밖으로 전송됩니다.',
        bullets: [
          '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694)에서 iPhone과 iPad용으로 무료 제공되며 iOS 17.0 이상이 필요합니다.',
          '직접 쓴 캐릭터 35종(8개 장르)과 직접 만드는 캐릭터.',
          '세션 요약 덕분에 캐릭터가 채팅 사이에도 사용자를 기억합니다.',
          '그룹 장면과 연말 캐릭터(버전 1.3.11): 한 채팅에 캐릭터 두 명, 영어 채팅에서만 지원합니다. Winter Nights 캐릭터 6종은 1월 6일까지 진행되는 이벤트로 제공됩니다.',
          '음성 통화(버전 1.2.3): 캐릭터와 소리 내어 대화합니다. 웹사이트에 따르면 음성 인식과 음성은 iPhone에서 실행되며, 영어 음성만 지원하고 약 360 MB를 한 번 내려받아야 합니다.',
          '캐릭터 카드(버전 1.2.2 및 1.3.2): 웹사이트와 릴리스 노트에 따르면 SillyTavern, Chub, JanitorAI, RisuAI 카드와 CHARX, BYAF 파일을 가져올 수 있습니다.',
          '채팅과 화면은 영어와 스페인어, 프랑스어, 이탈리아어, 포르투갈어(베타)를 지원하며, 음성 통화는 영어만 됩니다. Android나 데스크톱 버전은 언급이 없습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Castmates란?', anchor: 'what-is-castmates' },
      { label: '받는 방법', anchor: 'get-it' },
      { label: '가격', anchor: 'pricing' },
      { label: '시작하기', anchor: 'getting-started' },
      { label: '출처로 확인된 기능', anchor: 'key-features' },
      { label: '개인정보와 네트워크 사용', anchor: 'privacy' },
      { label: '연령 등급과 콘텐츠 제어', anchor: 'content-safety' },
      { label: '추천 대상', anchor: 'who-should-use' },
      { label: '확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '개발자의 말', anchor: 'from-the-maker' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Castmates는 AI 캐릭터와 롤플레이하는 비공개 소스 iPhone 앱으로, 개발자는 모델이 기기에서 실행되며 계정이 필요 없고 무료 단계에는 한도가 있다고 밝힙니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 모델을 한 번 내려받으면 기본 캐릭터나 직접 만든 캐릭터와 채팅할 수 있으며, 개발자는 대화가 기기에서 생성·저장된다고 설명합니다.',
          },
        ],
        items: [
          '개발자: App Store의 단일 판매자이며 웹사이트에 회사명이 없고 공개 소스 코드도 없습니다.',
          '유지 관리: 첫 출시는 2026년 7월 6일, 버전 1.3.14는 2026년 12월 17일에 나왔으므로 방치 프로젝트 경고는 해당하지 않습니다.',
          '이용 실적: App Store 평점은 5건에 평균 4.2로, 공개된 이용 실적이 거의 없습니다.',
          '플랫폼: iOS 또는 iPadOS 17.0 이상의 iPhone과 iPad이며, 영어와 베타 언어 4종(스페인어, 프랑스어, 이탈리아어, 포르투갈어)을 지원합니다. 한국어 지원은 어느 출처에도 없습니다.',
          '연령: 페이지는 18+로 분류하며 Mature 모드는 Pro와 생년월일 확인이 필요합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 확인한 App Store 페이지, 개발자 웹사이트와 개인정보·콘텐츠 페이지에 근거합니다. PromptQuorum은 앱을 설치하거나 테스트하거나 벤치마크하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-castmates',
        title: 'Castmates란?',
        content: [
          '**Castmates는 배경 이야기, 첫 대사, 여러 시나리오를 가진 가상의 캐릭터와 채팅하는 롤플레이 앱입니다.** 웹사이트에는 직접 쓴 캐릭터 35종이 여덟 개 장르(컴패니언, 로맨스, 판타지, SF, 애니메, 역사, 미스터리·호러, 모험)로 나뉘어 있고 시나리오는 총 127개이며, 캐릭터는 한 줄 답변이 아니라 행동과 장면 묘사를 곁들여 답한다고 나와 있습니다. 이름, 한 줄 소개, 페르소나, 인사말, 외모, 말투, 태그, 첫 시나리오를 정해 직접 캐릭터를 만들고 우정, 로맨스, 멘토링, 라이벌, 모험 같은 스타일을 고를 수도 있습니다. 1월 6일까지 열리는 Winter Nights 이벤트에서는 각각 3부작 이야기를 가진 연말 캐릭터 6종이 추가됩니다.',
          'App Store 부제는 "Private offline story game"이며, 앱 이름은 캐릭터 출연진을 뜻하는 "castmates"에서 따왔습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Castmates는 App Store에서 설치하며 Android 빌드, 데스크톱 빌드, 소스 코드는 제공되지 않습니다.** 아래 링크는 페이지와 개발자 사이트가 사용하는 것입니다.',
          '**한국 App Store에서는 2026년 12월 18일 확인 시 Castmates 페이지가 조회되지 않았습니다.** 같은 날 미국, 일본, 독일 스토어에서는 조회됐습니다. 이유는 확인하지 못했으므로, 설치 전에 사용 중인 스토어에서 검색되는지 확인하십시오.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          { '플랫폼': 'iPhone·iPad', '받는 곳': '[App Store](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) (iOS/iPadOS 17.0+, 83 MB, 페이지 표기 최대 1.9 GB)' },
          { '플랫폼': '웹사이트', '받는 곳': '[get-castmates.com](https://get-castmates.com)' },
          { '플랫폼': '개인정보 처리방침', '받는 곳': '[get-castmates.com/privacy](https://get-castmates.com/privacy) (2026년 10월 10일 업데이트)' },
          { '플랫폼': '콘텐츠와 안전', '받는 곳': '[get-castmates.com/age-suitability](https://get-castmates.com/age-suitability)' },
          { '플랫폼': '이용약관', '받는 곳': '[get-castmates.com/terms](https://get-castmates.com/terms)' },
        ],
        note: '검토 버전: 1.3.14, App Store 페이지 기준 2026년 12월 17일 출시. 페이지는 iPhone 12 Pro, 13 Pro, 14 이상 또는 메모리 6 GB 이상의 iPad를 요구합니다(11월 3일자 1.2.8 릴리스 노트는 4 GB iPhone도 언급했습니다). 이 노트는 새 로컬 모델을 알렸지만 페이지와 웹사이트 모두 이름을 밝히지 않으며, 개발자는 2026년 10월 19일에 Impish Llama 3B라고 설명했습니다. 웹사이트는 모델을 약 1.8 GB, 별도의 음성 데이터를 약 360 MB로 안내합니다(1.2.9 릴리스 노트는 약 220 MB).',
      },
      pricing: {
        id: 'pricing',
        title: '가격',
        content: [
          '**Castmates는 무료로 내려받을 수 있으며 Pro는 월간·연간 구독 또는 한 번 결제하는 평생 구매로 판매됩니다.** 아래 가격은 2026년 12월 18일 기준 미국 App Store 가격이며 스토어마다 다릅니다. 구독은 App Store에서 해지할 때까지 갱신됩니다.',
        ],
        columns: ['플랜', '포함 내용', '가격(미국 스토어)'],
        rows: [
          { '플랜': '무료', '포함 내용': '하루: 메시지 30건·통화 3건·그룹 5건, 커스텀 1개', '가격(미국 스토어)': '$0' },
          { '플랜': 'Pro 월간', '포함 내용': '메시지·캐릭터·음성 통화 무제한, Mature 모드', '가격(미국 스토어)': '$6.99/월' },
          { '플랜': 'Pro 연간', '포함 내용': '월간과 동일', '가격(미국 스토어)': '$29.99/년' },
          { '플랜': 'Pro 평생', '포함 내용': '월간과 동일, 한 번 구매', '가격(미국 스토어)': '$44.99' },
        ],
        note: '독일, 스페인, 프랑스 스토어는 €7.99, €34.99, €49.99를, 일본 스토어는 ¥1,100, ¥5,000, ¥7,000을, 브라질 스토어는 R$ 49,90, R$ 199,90, R$ 299,90을 표시합니다. 한국 스토어 가격은 확인하지 못했습니다. 무료 단계에는 모든 기본 캐릭터가 포함되며 계정이 필요 없습니다. 릴리스 노트에는 하루 무료 그룹 메시지 5건과 무료 가져오기 캐릭터 3개가 추가로 나오며, 웹사이트는 여전히 가져온 카드를 커스텀 캐릭터로 센다고 안내합니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하기',
        content: [
          '**설정 순서는 웹사이트와 페이지에 설명된 순서를 따릅니다. PromptQuorum은 이 단계를 실행해 보지 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '앱 설치',
            whyItMatters: 'App Store에서 Castmates를 내려받습니다. 웹사이트에 따르면 가입, 이메일, 프로필이 필요 없습니다.',
          },
          {
            title: 'Wi-Fi로 모델 내려받기',
            whyItMatters: '첫 실행 때 약 1.8 GB의 일회성 모델 파일을 가져오며, 나중에 삭제해 저장 공간을 확보할 수 있습니다. 이후에는 개발자에 따르면 연결 없이 작동합니다.',
          },
          {
            title: '캐릭터 선택 또는 만들기',
            whyItMatters: '기본 캐릭터와 시나리오를 고르거나 직접 만듭니다. 무료 단계에서는 커스텀 캐릭터를 하나 만들 수 있습니다.',
          },
          {
            title: '원하면 음성 통화 해 보기',
            whyItMatters: '채팅에서 전화 아이콘을 탭하면 캐릭터와 소리 내어 대화할 수 있습니다. 음성 데이터(약 360 MB)는 한 번만 내려받으며 버전 1.3.13부터는 Wi-Fi로 미리 받습니다. 무료 플랜은 하루 3개의 통화 메시지를 허용합니다.',
          },
          {
            title: '필요하면 Pro 활성화',
            whyItMatters: 'Pro는 일일 한도를 없애며 Mature 모드에 필요합니다. 콘텐츠 안내 페이지에 따르면 Mature 모델을 실행할 수 있는 충분한 메모리를 갖춘 기기가 필요합니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 App Store 페이지, 웹사이트, 개인정보 처리방침 또는 표시된 경우 개발자 본인의 설명에서 나온 것입니다.**',
        ],
        items: [
          '**세션 메모리.** 앱이 지난 세션을 요약해 캐릭터가 사용자를 기억하게 합니다. 개인정보 처리방침에 따르면 기억은 기기에 저장되며 대화의 메모리를 삭제해 지울 수 있습니다.',
          '**채팅으로 돌아오기.** 1.1.7 릴리스 노트에서 "Previously" 요약과 캐릭터의 첫 응답 뒤에 탭할 수 있는 추천 칩이 추가되었습니다.',
          '**커스텀 아바타.** 커스텀 캐릭터는 사진 보관함의 이미지를 아바타로 쓸 수 있습니다.',
          '**음성 통화(1.2.3).** 채팅에서 전화 아이콘을 탭해 캐릭터에게 전화합니다. 릴리스 노트와 웹사이트에 따르면 음성 인식과 음성 출력이 모두 iPhone에서 실행되므로 통화는 오프라인에서도 작동하며, 영어 음성만 지원하고 약 360 MB를 한 번 내려받아야 합니다. 무료 플랜에는 하루 3개의 통화 메시지가 포함됩니다. 개발자는 인식에 Apple의 기기 내 SpeechAnalyzer(iOS 26) 또는 SFSpeechRecognizer(이전 버전), 음성에 Kokoro를 사용한다고 밝혔습니다(개발자 설명). 릴리스 노트에 따르면 버전 1.2.9부터 캐릭터마다 고유한 목소리가 있으므로 10월 26일에 언급된 음성 엔진은 바뀌었을 수 있습니다.',
          '**캐릭터 카드(1.2.2 및 1.3.2).** Castmates는 SillyTavern, Chub, JanitorAI, RisuAI 카드를 PNG 또는 JSON(V1, V2, V3)으로, 로어북과 대체 인사말까지 가져오며 직접 만든 캐릭터를 카드로 내보냅니다. 1.3.2에서는 CHARX와 BYAF 파일, Chub·RisuRealm 링크 붙여넣기, 릴리스 노트 기준 무료 가져오기 캐릭터 3개가 추가됐습니다. API 키는 필요 없습니다.',
          '**로어북과 채팅 편집(1.2.3).** 릴리스 노트에서 키워드가 나올 때 작동하는 세계관 정보를 직접 만든 캐릭터에 부여하는 로어북이 추가되었고, 캐릭터가 한 말을 수정하거나 이어 가게 하거나 어느 메시지에서든 채팅을 분기할 수 있게 되었습니다.',
          '**공유와 알림(1.2.3).** 릴리스 노트에서 마음에 드는 응답을 카드로 만들어 공유하는 기능(카드만 공유됨)과 선택 알림이 추가되었습니다. 캐릭터가 먼저 메시지를 보낼 수 있고 저녁에 새 장면이 기다리고 있을 수 있으며, 둘 다 Settings › Notifications에서 끌 수 있습니다.',
          '**모델 제어.** 설정에는 기기 내 모델 관리, PIN 콘텐츠 잠금, Mature 모드 스위치가 있습니다.',
          '**배터리 사용.** FAQ에 따르면 응답은 게임과 비슷한 전력을 쓰며 백그라운드에서는 아무것도 실행되지 않습니다. 다만 1.3.1 릴리스 노트는 자리를 비운 동안 캐릭터가 보내는 메시지를 백그라운드에서 작성한다고 설명합니다.',
          '**그룹 장면(1.3.11).** 캐릭터 두 명이 한 채팅에 함께할 수 있으며, 이름을 부르면 누가 답할지 정해집니다. 릴리스 노트에 따르면 하루 그룹 메시지 5건이 무료이고 Pro는 무제한이며, 현재는 영어 채팅에서만 됩니다.',
          '**언어(1.3.0).** 스페인어, 프랑스어, 이탈리아어, 포르투갈어(베타)로 대화하면 같은 언어로 답하며, iPhone을 해당 언어로 설정하면 앱 화면도 번역됩니다. 음성 통화는 영어만 지원합니다.',
          '**이전 대화와 작성 도움(1.3.4 및 1.3.5).** 릴리스 노트에 따르면 SillyTavern, Chub, Character.AI(CAI Tools), Agnai, RisuAI, oobabooga, KoboldAI Lite의 대화 기록을 가져올 수 있고, 답장 세 개를 제안하는 "Write for me" 버튼이 추가됐습니다.',
          '**Winter Nights(1.3.11).** 1월 6일까지의 연말 이벤트로, 새 캐릭터 6종(Santa, Mrs. Claus, Sable, Rowan, Theo, Clara)과 기존 캐릭터 6종의 새 장면이 더해집니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 네트워크 사용',
        content: [
          '**개발자는 대화, 커스텀 캐릭터, 아바타, 메모리가 iPhone에 머물며 회사가 이를 받거나 보거나 저장하지 않는다고 설명합니다.** 정책이 언급하는 원격 다운로드는 언어 모델 파일 한 종류이며, Cloudflare R2에서 호스팅되는 models.get-castmates.com에서 한 번 내려받습니다.',
          'App Store 라벨은 "사용자에게 연결되지 않은 데이터"로, 2026년 10월 10일에 업데이트된 [개인정보 처리방침](https://get-castmates.com/privacy)과 일치합니다. 이 방침은 익명 사용 이벤트가 Mixpanel로 전송되며(앱 열기, 온보딩 진행, 결제 화면 조회, 메시지 수. 기기의 임의 식별자에 연결되고 IP 기반 위치는 비활성화) RevenueCat이 익명화된 앱 사용자 ID로 구독 상태를 관리한다고 설명합니다. 방침은 이 이벤트에 메시지 내용이나 사용자를 식별하는 정보가 없다고 하며, Mixpanel이 이를 얼마나 보관하는지는 밝히지 않습니다. 결제는 Apple을 통해 이루어집니다.',
          '**개인정보 처리방침은 음성 통화(1.2.3)를 언급하지 않습니다.** 방침은 음성 통화가 출시되기 전인 2026년 10월 10일에 마지막으로 갱신되었고, 음성 인식, 음성 출력, 음성 데이터 다운로드에 대해 아무 말도 하지 않습니다. 웹사이트와 릴리스 노트에 따르면 인식과 음성은 모두 휴대폰에서 실행되므로 오디오는 기기에 머뭅니다. 약 360 MB의 음성 데이터 일회성 다운로드는 두 번째 원격 다운로드이며, 어느 출처도 호스팅 위치를 밝히지 않습니다. 1.3.3 릴리스 노트에는 Wi-Fi에서만 백그라운드로 받는 48 MB 다운로드도 설명되어 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 앱은 비공개 소스이므로 위 주장을 코드로 확인할 수 없고, PromptQuorum은 네트워크 트래픽을 감사하지 않았습니다. 기밀 데이터를 다루는 경우 본인의 기기에서 동작을 직접 확인하십시오.',
          },
        ],
      },
      contentSafety: {
        id: 'content-safety',
        title: '연령 등급과 콘텐츠 제어',
        content: [
          '**App Store는 Castmates를 18+로 분류하며 빈번한 성적 콘텐츠 또는 노출과 암시적인 주제를 표시합니다. 개발자의 콘텐츠 페이지는 기본적으로 노골적인 내용이 없는 SFW(직장에서도 안전한) 모드로 실행된다고 설명하며, 연령 등급은 18+ 그대로입니다.** 아래 세부 내용은 그 페이지에 근거하며, PromptQuorum은 제어 기능이 얼마나 잘 작동하는지 테스트하지 않았습니다.',
        ],
        items: [
          '**기본 모드.** 로맨스와 성숙한 주제가 등장하지만 기기 내 보호 장치가 은밀한 장면을 페이드아웃합니다. 페이지에는 "Castmates is not a pornography app"이라고 적혀 있습니다.',
          '**Mature 모드.** 선택 사항이며 성인용입니다. 활성 Pro 플랜, 일회성 생년월일 확인(18세 미만 입력은 거부), 설정된 경우 PIN, Mature 모델을 실행할 만큼의 기기 메모리가 필요합니다.',
          '**PIN 콘텐츠 잠금.** 보호자는 설정에서 PIN을 지정할 수 있으며, PIN은 솔트가 적용된 해시로만 저장됩니다.',
          '**항상 차단.** 해당 페이지에 따르면 채팅 메시지와 만든 캐릭터에 적용되는 기기 내 필터는 모든 모드에서 미성년자를 성적으로 묘사하는 내용과 명백히 불법적인 그 밖의 콘텐츠를 차단하도록 만들어졌습니다.',
          '**신고.** 모든 AI 메시지와 캐릭터에는 신고 동작이 있습니다.',
          '**픽션 전용.** 캐릭터는 가상의 존재이며 코치나 멘토 페르소나를 포함해 의료·법률·심리 조언의 출처가 아닙니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**계정을 만들지 않고 캐릭터 롤플레이를 원하는 성인.** 무료 단계에서 기본 캐릭터를 이용할 수 있습니다.',
          '**채팅을 기기에 두고 싶은 사람.** 개발자는 아무것도 업로드되지 않는다고 하지만 개인정보 항목의 단서가 있습니다.',
          '**자기만의 캐릭터를 만들고 싶은 취미 작가.** 커스텀 캐릭터에는 페르소나, 말투, 첫 시나리오 항목이 있습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**실제 사용 품질.** PromptQuorum은 앱을 실행하지 않았으므로 응답 품질, 속도, 배터리 사용, 콘텐츠 필터의 실제 강도는 평가하지 않았습니다.',
          '**음성 통화와 카드 가져오기.** PromptQuorum은 둘 다 사용해 보지 않았습니다. 기기 내 인식과 음성, 360 MB 음성 다운로드, 지원되는 카드 형식은 웹사이트, 릴리스 노트, 개발자에게서 나온 것이며 개인정보 처리방침은 음성 통화보다 앞선 것입니다. 그룹 장면과 번역된 화면도 시험하지 않았으며, 현재 모델 이름을 밝힌 출처는 없습니다.',
          '**소스 코드와 라이선스.** 앱은 비공개 소스이며 공개 저장소를 찾지 못했습니다.',
          '**트래픽.** 네트워크 트래픽을 감사하지 않았으므로 방침에 나온 분석은 독립적으로 검증되지 않았습니다.',
          '**회사 정보.** 웹사이트에는 "© 2026 Castmates"와 지원 이메일이 있고, App Store 저작권 표시에는 Markovic Software, obrt za usluge가 적혀 있으며, 개인정보 처리방침에는 법인명이 없습니다.',
          '**실적.** 출시된 지 다섯 달이 조금 넘었고, 출처에는 지원 약속이 없습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          { '앱': '[SillyTavern](/ko/local-llms/sillytavern-review)', '플랫폼': 'Windows, macOS, Linux, 웹', '가격 / 라이선스': '무료 / AGPL 3.0', '주요 차이': '직접 운영하는 모델 백엔드에 연결하는 오픈소스 롤플레이 프런트엔드' },
          { '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)', '플랫폼': 'iOS, Android', '가격 / 라이선스': '무료 / MIT', '주요 차이': '문서 Q&A를 갖춘 오픈소스 오프라인 채팅, 롤플레이 중심은 아님' },
          { '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)', '플랫폼': 'iOS, Android', '가격 / 라이선스': '무료 / MIT', '주요 차이': '원하는 모델을 고르는 오픈소스 온디바이스 클라이언트' },
          { '앱': '[MemoryAI](/ko/power-local-llm/memoryai-review)', '플랫폼': 'iOS, Android', '가격 / 라이선스': '무료 / 비공개 소스', '주요 차이': '편집 가능한 메모리와 PIN 잠금 키즈 모드를 갖춘 오프라인 채팅' },
        ],
        note: '경쟁 앱의 세부 정보는 자주 바뀝니다. 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Castmates에 음성 채팅이 있습니까?',
            a: '네, 버전 1.2.3부터 있습니다. 채팅에서 전화 아이콘을 탭하면 캐릭터에게 전화할 수 있습니다. 웹사이트와 릴리스 노트에 따르면 음성 인식과 음성은 iPhone에서 실행되고, 음성은 영어만 지원하며, 약 360 MB의 음성 데이터를 한 번 내려받아야 하고, 무료 플랜은 하루 3개의 통화 메시지를 허용합니다. PromptQuorum은 사용해 보지 않았습니다.',
          },
          {
            q: 'SillyTavern이나 다른 앱의 캐릭터 카드를 가져올 수 있습니까?',
            a: '웹사이트에 따르면 가능합니다. SillyTavern, Chub, JanitorAI, RisuAI 카드를 PNG 또는 JSON(V1, V2, V3)으로 로어북까지 가져오고, 직접 만든 캐릭터도 내보낼 수 있습니다. 1.3.2에서 CHARX, BYAF 파일과 Chub·RisuRealm 링크가 추가됐습니다. 릴리스 노트는 처음 3건의 가져오기가 무료라고 하고, 웹사이트는 가져온 카드를 커스텀 캐릭터로 센다고 합니다. PromptQuorum은 가져오기를 시험하지 않았습니다.',
          },
          {
            q: '인터넷 연결 없이도 작동합니까?',
            a: '개발자에 따르면 모델을 설치한 뒤에는 그렇고, 웹사이트에 따르면 음성 통화도 음성 데이터를 내려받은 뒤에는 오프라인에서 작동합니다. 모델 다운로드, 음성 데이터 다운로드, 결제, 개인정보 처리방침에 설명된 익명 사용 통계에는 네트워크가 사용됩니다.',
          },
          {
            q: 'iPad나 Android 폰에서 쓸 수 있습니까?',
            a: '페이지는 버전 17.0 이상의 iPhone과 iPad를 지원합니다. Android 버전을 언급한 출처는 없습니다. 페이지는 iPhone 12 Pro, 13 Pro, 14 이상 또는 메모리 6 GB 이상의 iPad를 명시합니다.',
          },
          {
            q: '내 채팅이 모델 학습에 쓰입니까?',
            a: 'App Store 페이지에 따르면 개발자의 서버에는 아무것도 기록되지 않으며 모델 학습에도 쓰이지 않습니다. 개인정보 처리방침은 회사가 대화를 받거나 보거나 저장하지 않는다고 합니다. PromptQuorum은 이를 검증하지 않았습니다.',
          },
          {
            q: '모델을 삭제할 수 있습니까?',
            a: '네. 웹사이트에 따르면 저장 공간을 확보하기 위해 모델 파일을 삭제할 수 있으며, 다시 채팅하려면 재다운로드됩니다.',
          },
          {
            q: 'Castmates는 한국어를 지원하나요?',
            a: '어느 출처에도 한국어는 없습니다. 지원 언어는 영어와, 버전 1.3.0부터 베타로 제공되는 스페인어, 프랑스어, 이탈리아어, 포르투갈어입니다. 음성 통화와 그룹 장면은 영어만 됩니다.',
          },
          {
            q: '캐릭터 두 명과 동시에 대화할 수 있나요?',
            a: '네, 버전 1.3.11부터 가능합니다. Discover나 채팅의 More 메뉴에서 그룹 장면을 시작합니다. 릴리스 노트에 따르면 하루 5건이 무료이고 Pro는 무제한이며, 현재는 영어 채팅만 지원합니다.',
          },
          {
            q: 'Castmates는 아직도 로컬 모델 Impish Llama 3B를 쓰나요?',
            a: '페이지와 웹사이트 모두 현재 모델 이름을 밝히지 않습니다. 개발자는 2026년 10월 19일에 Impish Llama 3B(Llama 3 기반, Q4_K_M, llama.cpp)라고 설명했고, 11월 3일자 1.2.8 릴리스 노트는 더 작은 새 로컬 모델을 알렸습니다.',
          },
          {
            q: 'Castmates와 Cast Mates 중 어느 표기가 맞나요?',
            a: '웹사이트에 따르면 한 단어인 Castmates입니다. 대화 상대가 되는 캐릭터 출연진을 뜻하며, 각 캐릭터가 castmate입니다.',
          },
          {
            q: '한국 App Store에서 Castmates를 받을 수 있나요?',
            a: '2026년 12월 18일 확인 시에는 받을 수 없었습니다. 한국 스토어에서는 앱 페이지가 조회되지 않았고, 미국·일본·독일 스토어에서는 조회됐습니다. 이유와 향후 출시 여부는 확인하지 못했습니다.',
          },
          {
            q: '제타(zeta) 같은 앱인가요?',
            a: '캐릭터와 이야기를 주고받는다는 점은 비슷하지만 차이가 있습니다. [제타의 한국 App Store 페이지](https://apps.apple.com/kr/app/id1619030760)는 개발사를 Scatter Lab, Inc.로 표시하며 한국어를 지원하고, 앱 내 구입이 있는 무료 앱입니다. 페이지 설명에는 기기에서 실행되거나 오프라인으로 작동한다는 내용이 없고, 개인정보 라벨(Apple 미검증)에는 신원에 연결될 수 있는 데이터로 사용자 콘텐츠가 올라 있습니다. Castmates는 개발자에 따르면 대화를 기기에서 생성하지만 한국어 지원이 확인되지 않습니다. PromptQuorum은 두 앱을 테스트하지 않았습니다.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          'Castmates의 개발자 Josip Markovic이 앱과 개발 이유에 대해 다음과 같이 전했습니다. 가독성을 위해 가볍게 편집한 개발자 본인의 말로 제시하는 것이며, PromptQuorum의 독립적인 편집 평가가 아닙니다:',
          '"제가 Castmates를 만든 이유는, 써 본 캐릭터 앱이 하나같이 계정을 요구하고 모든 메시지를 서버로 보냈기 때문입니다. 휴대폰에서 돌아가는 3B 모델은 제대로 된 이야기를 하기에 너무 작아 보였기에, 작업의 대부분은 모델이 장면을 유지하게 만드는 데 들어갔습니다. 캐릭터가 나를 기억하도록 하는 세션 요약, 모델이 캐릭터에서 벗어나는 것을 잡아내는 가드, 그리고 출시 전에 Mac에서 돌린 많은 평가 실행입니다. 다음은 더 빠른 첫 다운로드와 시즌 한정 캐릭터이며, 먼저 할로윈 캐릭터 세 개를 선보입니다."',
          '개발자 업데이트(2026년 10월 26일, 1.2.8 이전): 버전 1.2.2에서 캐릭터 카드 가져오기와 내보내기가, 1.2.3에서 음성 통화가 추가되었고, 할로윈 캐릭터 세 개로 캐릭터는 35종, 시나리오는 127개가 되었습니다. 개발자에 따르면 모델, RAM 요구 사항, 개인정보 라벨은 그대로입니다.',
        ],
        note: '— Josip Markovic, 개발자',
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Castmates는 캐릭터 채팅을 기기에서 실행한다고 밝히는 무료 iPhone 롤플레이 앱으로, 기본 캐릭터 35종, 커스텀 캐릭터, 그룹 장면, 세션 메모리, 선택형 Mature 모드의 연령 통제를 갖췄습니다. 업데이트가 잦아 버전 1.3.14가 2026년 12월 17일에 나왔습니다. 반면 소스가 비공개이고, 출시 다섯 달 남짓이며, 평가 수가 적고, 영어 외 언어는 베타이며, 메모리 6 GB 이상의 비교적 최신 iPhone이 필요합니다. 계정 없이 캐릭터 채팅을 원하고 신생 비공개 앱을 받아들일 수 있는 성인에게 맞습니다. 공개 코드와 직접 고른 모델을 원한다면 [SillyTavern](/ko/local-llms/sillytavern-review)이나 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)를 비교해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Castmates](https://apps.apple.com/us/app/castmates-ai-characters/id6785844694) — 가격, 버전 기록, 요구 사항, 연령 등급, 개인정보 라벨.',
          '[Castmates 웹사이트](https://get-castmates.com) — 기능, 가격, 기기 내 실행 주장, FAQ.',
          '[Castmates 개인정보 처리방침](https://get-castmates.com/privacy) — 데이터 처리, 분석, 모델 호스팅. 2026년 10월 10일 업데이트.',
          '[Castmates 콘텐츠 및 안전 페이지](https://get-castmates.com/age-suitability) — 연령 확인, Mature 모드, 콘텐츠 필터. 2026년 6월 30일 업데이트.',
          '[App Store의 제타(zeta)](https://apps.apple.com/kr/app/id1619030760) — 개발사, 지원 언어, 앱 설명, 개인정보 라벨. 2026년 12월 18일 확인.',
          '개발자가 PromptQuorum에 보낸 메시지(2026년 10월 26일) — 갱신된 캐릭터·시나리오 수, 기기 내 음성 인식·음성 엔진, 카드 가져오기 세부 사항. 독립적으로 검증되지 않음.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[SillyTavern 리뷰](/ko/local-llms/sillytavern-review) — 오픈소스 롤플레이 프런트엔드.',
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — iPhone과 Android용 무료 MIT 라이선스 오프라인 채팅 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 무료 오픈소스 온디바이스 채팅 클라이언트.',
          '[MemoryAI 리뷰](/ko/power-local-llm/memoryai-review) — 편집 가능한 메모리를 갖춘 무료 오프라인 채팅 앱.',
          '[Pajdo 리뷰](/ko/power-local-llm/pajdo-review) — 같은 개발자가 만든 Apple 건강 도우미로, 질문에 대한 답변이 iPhone에서 생성됩니다.',
          '[Lyonesse 리뷰](/ko/power-local-llm/lyonesse-review) — 같은 개발자가 만든 온디바이스 음성 받아쓰기 및 문서 채팅 앱.',
          '[2026년 iPhone용 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone용 더 넓은 비교.',
        ],
      },
    },
  },
}
