// Meetini Review: Meeting and Interview Assistant for Apple Silicon Macs
// Slug: meetini-review
// Companion to: anarlog-review, meetily-review, wafflenote-review, perfect-memory-review, local-llm-voice-audio-compared
// Sources: meetini.net (home, /pricing, /download, /privacy effective 2026-12-20, /terms effective 2026-12-08, /ai-mock-interview, /general-interview and the blog post of
// 2026-12-08) read on 2026-12-22 — no hands-on testing. Prices are the maker's USD figures (vendor-billed via PayPal), never converted.
// The version (0.1.18) comes only from the installer file name; no release date is published, so lastUpstreamUpdate stays unset on the tile.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/meetini-review-hero-en.webp',
    title: 'Meetini Review: Meeting and Interview Assistant for Mac',
    seoTitle: 'Meetini Review: Mac Meeting and Interview Assistant',
    intro:
      "Meetini is a closed-source meeting and interview assistant for Apple Silicon Macs from [Moonveil AI Inc.](https://meetini.net) with live captions, notes, AI mock interviews and pop-out windows that the maker says stay out of screen shares. A free Notes plan covers transcription; paid plans add AI features. Its privacy notice, effective 20 December 2026, says transcription runs on the Mac while AI features send content to an unnamed AI provider. PromptQuorum read the maker's website, pricing, terms, privacy notice and blog on 22 December 2026 and has not tested the app hands-on.",
    metaDescription:
      'Meetini review: Mac app with a free Notes plan, paid AI mock interviews and hidden pop-out windows. Transcription runs on the Mac; AI uses a cloud service.',
    twitterDescription:
      "Meetini review: free and paid plans, Mac requirements, what its privacy notice says stays on the device and where the maker's own interview-use rules apply.",
    audience:
      'Mac users comparing meeting-notes and interview tools who need to know which parts run on the device, which reach a cloud service and what the maker says about interview use.',
    readTime: '8 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Meetini review',
    targetKeywords: [
      'meetini review',
      'meetini.net',
      'meetini pricing',
      'meetini free plan',
      'meeting assistant mac apple silicon',
      'ai mock interview app mac',
      'bot-free meeting notes mac',
      'meetini privacy',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon', 'macOS 14.2'],
    leadAnswerBlock:
      "**Meetini is a closed-source Mac app for Apple Silicon that, per its privacy notice, transcribes meetings on the Mac, writes notes without a bot in the call and adds paid AI interview features.** The notice, effective 20 December 2026, also says AI features send content to an unnamed provider.",
    quickAnswerTop: {
      en: {
        question: 'Is Meetini a local LLM app?',
        answer:
          "Partly, by its own privacy notice. The notice, effective 20 December 2026, says transcription and speaker recognition run on the Mac and meeting audio is not uploaded. AI notes, key terms, auto answers and mock interviews send meeting text, resumes or audio to an unnamed AI provider, and cloud sync is on by default after sign-in.",
        bullets: [
          'Notes Free includes unlimited transcription, which the pricing page says runs on your Mac.',
          'Paid Notes adds AI notes with cloud saving; Career adds unlimited AI mock interviews.',
          'Key terms, follow-up questions and auto answers use AI minutes: 60 free, once per account.',
          'The homepage says pop-out windows are hidden from screen sharing on supported Macs and meeting apps.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Meetini?', anchor: 'what-is-meetini' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Local vs. Cloud: Data Flow and Privacy', anchor: 'privacy' },
      { label: 'Data Path by Step', anchor: 'data-path' },
      { label: 'Hidden Windows and Interview Rules', anchor: 'interview-use' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What the Sources Leave Open', anchor: 'who-should-not-use' },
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
            text: 'Meetini is a closed-source Mac app with a free transcription plan and paid AI features for meeting notes and interview practice.',
          },
          {
            type: 'plain-terms',
            text: "It listens to your Mac's sound without a bot in the call; its notice says transcription stays on the Mac while AI features send text to a cloud provider.",
          },
        ],
        items: [
          "Maintenance: the installer file name shows version 0.1.18, but no release date is published, so the app's last update could not be dated and no stale-project warning applies.",
          'Cost: a free Notes plan; paid Notes from $4 every 7 days; Career from $74.99 every 30 days; billed in US dollars through PayPal.',
          "Platforms: Apple Silicon Macs on macOS 14.2 or later; the maker's blog says a Windows app is coming soon.",
          'Data: per the privacy notice, audio is transcribed on the Mac; AI features send content to an unnamed provider; cloud sync is on by default.',
          "Interview use: the homepage markets pop-out windows as “Hidden from screen sharing”, while the maker's blog says hidden help in a live round counts as cheating.",
        ],
        callouts: [
          {
            type: 'note',
            text: "This review is based on the maker's website, pricing page, terms, privacy notice and blog, read on 22 December 2026. PromptQuorum has not installed or tested the app, so caption accuracy, answer quality, latency and the hiding feature are not assessed.",
          },
        ],
      },
      overview: {
        id: 'what-is-meetini',
        title: 'What Is Meetini?',
        content: [
          "**Meetini helps you follow live meetings, produce transcripts and notes and practise interviews with an AI interviewer.** That is how its terms of use describe it; the homepage adds that Meetini runs on your Mac, listens to the meeting's sound and your microphone, and works with Zoom, Google Meet and Microsoft Teams without a bot joining. The operator is Moonveil AI Inc., which gives a Menlo Park, California address in its privacy notice.",
          'The product has three sides. Notes cover captions, transcripts and, after the meeting ends, a summary with decisions and next steps. The interview side adds key terms, follow-up questions, auto answers and AI mock interviews for behavioral, coding, system design and machine learning rounds. The terms also mention an Interviewer mode that comes with recruiter invitations for 14 days.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          "**Meetini is a DMG download for Apple Silicon Macs from the maker's download page; the pages read list no Windows, Linux, mobile or web version.**",
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          { 'Option': 'macOS', 'How to get it': '[Download page](https://meetini.net/download); Apple silicon, macOS 14.2 or later' },
          { 'Option': 'Free plan', 'How to get it': 'Notes Free, no card needed' },
          { 'Option': 'Paid Notes', 'How to get it': '$4 / 7 days, $10.99 / month, $21 / 3 months' },
          { 'Option': 'Career', 'How to get it': '$74.99 / 30 days, $200 / 90 days, $290 / 365 days' },
          { 'Option': 'Website', 'How to get it': '[meetini.net](https://meetini.net)' },
          { 'Option': 'Privacy notice', 'How to get it': '[meetini.net/privacy](https://meetini.net/privacy)' },
          { 'Option': 'Source code', 'How to get it': 'Not published' },
        ],
        note: "Version reviewed: 0.1.18, taken from the installer file name that the download link served on 22 December 2026; no page read gives a release date, so the app's last upstream update is undated and no stale warning is set. Prices are the maker's US-dollar figures, paid by card through PayPal, read on 22 December 2026 and not converted; the pages read do not say whether tax is added. The homepage FAQ adds that “Model 1 requires macOS 26 or later; use Model 2 on earlier versions” without explaining the models.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**These steps come from the download page, the homepage FAQ and the terms of use; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Download and open the installer',
            whyItMatters: 'Download the DMG from the download page, drag Meetini into Applications and open it; the page says you sign in or create a free account in your browser the first time.',
          },
          {
            title: 'Allow audio capture',
            whyItMatters: "The terms say Meetini captures your microphone and, if you allow it, your computer's system audio, which can include other people's voices.",
          },
          {
            title: 'Tell the other participants',
            whyItMatters: 'The terms ask you to inform participants and obtain consent where the law that applies to you or to them requires it; for recordings they add that some laws, including California’s, require the consent of all participants.',
          },
          {
            title: 'Test the hiding feature first',
            whyItMatters: 'The maker says hiding depends on the Mac and the meeting app and advises testing once with a private share to a second device. Use the pop-out windows in a live interview only where the employer allows AI help; see Hidden Windows and Interview Rules below.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          "**Every item below comes from the maker's website, pricing page or terms; none has been independently tested.**",
        ],
        items: [
          '**Free transcription.** Notes Free includes unlimited transcription that the pricing page says runs on your Mac, plus one AI meeting note per account saved on the Mac.',
          '**Live captions and notes.** Live captions are part of every plan; AI notes with decisions and next steps are prepared after the meeting ends, and paid Notes saves them to the cloud.',
          '**Pop-out windows.** Live captions, key terms and auto answers appear in small windows that the maker says stay out of screen shares on supported Macs and meeting apps; the main window is not hidden.',
          '**AI mock interviews.** You enter a position and some background, an AI interviewer asks questions out loud and Meetini shows what worked and what to improve; the maker says it gives no scores.',
          '**Auto answers.** For live calls the app drafts a suggested answer when it hears a question, with key terms and follow-up questions beside it. Coding help can use a window or screen you select.',
        ],
        note: "Key terms, follow-up questions, auto answers and mock interviews use AI minutes unless you have a paid Career plan; each account gets 60 free AI minutes once, and captions continue when they run out. The maker's pages state English or Simplified Chinese for the interviewer and for auto answers.",
      },
      privacy: {
        id: 'privacy',
        title: 'Local vs. Cloud: Data Flow and Privacy',
        content: [
          "**The maker's pages now agree that transcription runs on the Mac.** The privacy notice, effective 20 December 2026, says Meetini transcribes meeting audio on your Mac and that meeting audio is not uploaded to Meetini's servers, its AI provider or your cloud history, except for recordings you choose to sync. A temporary encrypted audio backup stays on the Mac and is deleted once its text is saved, and in any case within 24 hours.",
          "**AI features send content to an unnamed provider.** The notice says that when you use an AI feature, the meeting text it needs, the background, job description and resume you enter and an image of any window or screen you share are sent through Meetini's server to “our AI provider”. During a mock interview, microphone audio streams directly from the Mac to that provider. The notice names neither the provider nor its retention periods.",
          "**Text is kept in the cloud by default.** After you sign in, cloud sync is on by default: new transcripts sync, and AI notes sync on paid Notes or Career. Cloud text stays until you delete it and may remain recoverable for up to 30 days. The notice lists Clerk, Cloudflare, PayPal, Vercel, PostHog, Tally and Google Ads as other providers, says the website loads a Google Ads tag that the desktop app does not, and says Moonveil does not sell personal information for money. Account self-deletion is not available yet; the notice asks you to email the maker.",
          "**Voice data.** The notice calls a voiceprint biometric-derived data. Speaker recognition runs on the device, but saving or naming a person syncs that person's name and derived voice template to your account, and your own voiceprint syncs only if you choose it.",
        ],
        callouts: [
          {
            type: 'note',
            text: "These are the maker's declarations, not audit results; no source code is published and PromptQuorum has not inspected the app's network traffic. PromptQuorum found no EU or UK data-protection framework, international-transfer section or legal basis named in the notice or terms on 22 December 2026, so readers in those regions may want to ask the maker. Recording meetings can capture other people's voices; this is not legal advice.",
          },
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Data Path by Step',
        content: [
          "**Bot-free capture, local transcription, local AI and local storage are four separate questions, and the notice answers them differently.**",
        ],
        columns: ['Step', 'Where, per the notice'],
        rows: [
          { 'Step': 'Bot in the call', 'Where, per the notice': "None; listens to the Mac's sound and microphone" },
          { 'Step': 'Transcription', 'Where, per the notice': 'On the Mac' },
          { 'Step': 'Speaker recognition', 'Where, per the notice': 'On the Mac; saved people sync to the account' },
          { 'Step': 'AI notes and answers', 'Where, per the notice': "Text sent via Meetini's server to an unnamed provider" },
          { 'Step': 'Mock interview audio', 'Where, per the notice': 'Streams from the Mac to the AI provider' },
          { 'Step': 'Transcript history', 'Where, per the notice': 'Cloud sync on by default after sign-in' },
        ],
        note: "Source: the privacy notice effective 20 December 2026, read on 22 December 2026. These are the maker's statements; PromptQuorum has not verified them in the app.",
      },
      interviewUse: {
        id: 'interview-use',
        title: 'Hidden Windows and Interview Rules',
        content: [
          "**Meetini markets itself as “Hidden from screen sharing”.** The homepage headline reads “AI help on every call. Hidden from screen sharing.” Its FAQ says Meetini asks macOS to keep pop-out windows out of screen shares and recordings, that this works only on Macs and meeting apps that support it, that some newer macOS versions still show the windows and that the main window is not hidden.",
          "**The maker's own blog draws a line.** A Meetini blog post dated 8 December 2026 says “Hidden help in a live round counts as cheating” and advises asking the recruiter and, if the answer is yes, using such a tool in the open. The terms ask users to follow meeting, workplace and platform rules on transcription and AI note-taking. Employers' and examiners' rules on AI help differ, so check the rules that apply before using auto answers in a real interview; this is not legal advice.",
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac users on Apple Silicon** who want captions and notes without a bot in the call and accept a free Notes tier with paid AI features.',
          '**Job candidates** who want mock interviews for a given role in English or Simplified Chinese.',
          '**People who accept cloud processing for AI features**, including text and resumes sent to an unnamed AI provider.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What the Sources Leave Open',
        items: [
          '**Which AI provider.** The notice names none and gives no retention periods, and PromptQuorum could not observe the app\'s network traffic.',
          '**Speech model and transcription languages.** No page read names a speech model or the languages transcription supports; only the interviewer and auto answers are stated as English or Simplified Chinese.',
          '**Release date.** The installer file name shows 0.1.18, but no page gives a release date, so the app\'s last update is undated.',
          '**Quality and fit.** Caption accuracy, answer quality, latency, battery use and whether pop-out windows stay hidden are untested.',
          '**Offline use.** No page says whether the app works without a connection; its AI features send content to a server.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[Anarlog](/power-local-llm/anarlog-review)', 'Platforms': 'macOS, Windows, Linux', 'Price / license': 'Free plan / MIT', 'Key difference': 'Open-source, bot-free meeting notepad; on-device transcription on Apple Silicon, local or cloud AI' },
          { 'App': '[Meetily](/power-local-llm/meetily-review)', 'Platforms': 'Windows, macOS', 'Price / license': 'Free Community Edition / MIT', 'Key difference': 'Self-hosted meeting notetaker; local transcription, summaries via Ollama' },
          { 'App': '[Wafflenote](/power-local-llm/wafflenote-review)', 'Platforms': 'Windows, macOS', 'Price / license': 'Free plan / closed source', 'Key difference': 'Transcription and notes on the computer by default; the paid Pro plan adds cloud' },
          { 'App': '[Perfect Memory AI](/power-local-llm/perfect-memory-review)', 'Platforms': 'Windows, macOS', 'Price / license': 'Free plan / closed source', 'Key difference': 'Searchable screen and meeting memory; local AI only with Ollama, LM Studio or Jan' },
        ],
        note: "Only Meetini describes interview practice among these reviewed tools; confirm each app's current price, license and platforms on its own listing.",
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Meetini work offline?',
            a: "No page read says it does. The privacy notice says transcription runs on the Mac, but AI features and mock interviews send content through Meetini's server to its AI provider, so those parts need a connection.",
          },
          {
            q: 'Can I delete my meeting data?',
            a: 'The notice says you can delete cloud transcripts on your Account page and local data under Settings; deleted cloud text may stay recoverable for up to 30 days, and neither action deletes data already sent to the AI provider. Account self-deletion is not available yet; the notice asks you to email the maker.',
          },
          {
            q: 'Is there a free plan?',
            a: 'Yes. Per the pricing page, Notes Free needs no card and includes unlimited transcription and one AI meeting note per account; each account also gets 60 free AI minutes once for mock interviews and other AI features.',
          },
          {
            q: 'Which languages does Meetini support?',
            a: "The maker's mock-interview and auto-answer pages state English or Simplified Chinese. No page read states which languages transcription supports, and the pages read are in English.",
          },
          {
            q: 'Is Meetini hidden in every screen share?',
            a: "No, according to the maker's FAQ: hiding works on Macs and meeting apps that support it, some newer macOS versions still show the windows and the main window is not hidden. The maker advises testing with a private share first.",
          },
          {
            q: 'Do I need consent to use Meetini in a meeting?',
            a: "The terms ask users to inform participants and obtain consent where the law that applies to them or to the other participants requires it, and to follow workplace and platform rules. Capturing audio without a bot does not remove that step. This is not legal advice.",
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          "Meetini is a closed-source Mac option that combines bot-free meeting notes with interview practice, which the other reviewed meeting-notes apps do not describe. Its pages now agree that transcription runs on the Mac, and a free Notes plan exists. Against that stand AI features that send text and resumes to an unnamed provider, cloud sync that is on by default, no way yet to delete an account without email, an undated version 0.1.18 and pop-out windows marketed as hidden from screen sharing, while the maker's blog says hidden help in a live interview round counts as cheating. It suits Apple Silicon users who accept cloud AI processing and check the rules of their employer or examiner first; anyone who needs all content to stay on the device should turn cloud sync off (the notice says existing cloud records remain until deleted and usage events still go to PostHog), skip the AI features and ask the maker which provider receives content.",
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          "[Meetini website](https://meetini.net) — product description, FAQ and plan summary, read on 22 December 2026.",
          '[Pricing](https://meetini.net/pricing) — plans, free allowance and billing, read on 22 December 2026.',
          '[Download page](https://meetini.net/download) — platform and macOS requirement; the installer link served version 0.1.18 in its file name, read on 22 December 2026.',
          '[Privacy notice](https://meetini.net/privacy) — audio path, AI provider, cloud sync, retention and deletion, effective 20 December 2026, read on 22 December 2026.',
          '[Terms of service](https://meetini.net/terms) — plans, consent and acceptable use, effective 8 December 2026, read on 22 December 2026.',
          '[AI mock interview page](https://meetini.net/ai-mock-interview) and [live interview page](https://meetini.net/general-interview) — interview kinds and English or Simplified Chinese, read on 22 December 2026.',
          '[Meetini blog: Is Using AI in an Interview Cheating?](https://meetini.net/blog/is-using-ai-in-an-interview-cheating) — the maker’s position on hidden help and the note that a Windows app is coming soon, dated 8 December 2026, read on 22 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Anarlog Review](/power-local-llm/anarlog-review) — an open-source meeting notepad with a local or cloud AI choice.',
          '[Meetily Review](/power-local-llm/meetily-review) — a self-hosted meeting notetaker with local summaries.',
          '[Wafflenote Review](/power-local-llm/wafflenote-review) — a meeting notetaker that works on the computer by default.',
          '[Perfect Memory AI Review](/power-local-llm/perfect-memory-review) — searchable screen and meeting memory.',
          '[Voice and Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — the category comparison for transcription tools.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Meetini Review: Meeting and Interview Assistant for Mac',
      description:
        "Meetini review: a closed-source meeting and interview assistant for Apple Silicon Macs. Plans, requirements, data flow and what the maker's privacy notice and blog say about AI features and interview use.",
      url: 'https://www.promptquorum.com/power-local-llm/meetini-review',
      inLanguage: 'en',
      datePublished: '2026-11-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'Mac users evaluating a meeting and interview assistant' },
      about: [
        { '@type': 'Thing', name: 'Meetini' },
        { '@type': 'Thing', name: 'Meeting transcription' },
        { '@type': 'Thing', name: 'Interview preparation' },
        { '@type': 'Thing', name: 'Live captions' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/meetini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Meetini Review', item: 'https://www.promptquorum.com/power-local-llm/meetini-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/meetini-review-hero-de.webp',
    title: 'Meetini-Rezension: Meeting- und Interview-Assistent für den Mac',
    seoTitle: 'Meetini-Rezension: Mac-Assistent für Meetings, Interviews',
    intro:
      'Meetini ist ein Closed-Source-Assistent für Meetings und Interviews auf Macs mit Apple Silicon von [Moonveil AI Inc.](https://meetini.net) mit Live-Untertiteln, Notizen, KI-Probeinterviews und Pop-out-Fenstern, die laut Hersteller in Bildschirmfreigaben nicht erscheinen. Ein kostenloser Notes-Tarif deckt die Transkription ab; Bezahltarife ergänzen KI-Funktionen. Laut Datenschutzerklärung (gültig ab 20. Dezember 2026) läuft die Transkription auf dem Mac, während KI-Funktionen Inhalte an einen nicht genannten KI-Anbieter senden. PromptQuorum hat Website, Preisseite, Bedingungen, Datenschutzerklärung und Blog des Herstellers am 22. Dezember 2026 gelesen und die App nicht selbst getestet.',
    metaDescription:
      'Meetini-Rezension: Mac-App mit Gratis-Tarif Notes, KI-Probeinterviews und versteckten Pop-out-Fenstern. Transkription lokal, KI per Cloud-Anbieter.',
    twitterDescription:
      'Meetini-Rezension: Gratis- und Bezahltarife, Mac-Voraussetzungen, was laut Datenschutzerklärung auf dem Gerät bleibt und was der Hersteller zur Interview-Nutzung sagt.',
    audience:
      'Mac-Nutzer, die Meeting-Notiz- und Interview-Werkzeuge vergleichen und wissen müssen, was auf dem Gerät läuft, was einen Cloud-Dienst erreicht und was der Hersteller zur Interview-Nutzung sagt.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Meetini Rezension',
    targetKeywords: [
      'meetini rezension',
      'meetini.net',
      'meetini preise',
      'meetini kostenlos',
      'meeting assistent mac apple silicon',
      'ki probeinterview app mac',
      'meeting notizen ohne bot mac',
      'meetini datenschutz',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon', 'macOS 14.2'],
    leadAnswerBlock:
      '**Meetini ist eine Closed-Source-Mac-App für Apple Silicon, die laut Datenschutzerklärung Meetings auf dem Mac transkribiert, Notizen ohne Bot im Gespräch schreibt und kostenpflichtige KI-Funktionen für Interviews ergänzt.** Laut Erklärung (gültig ab 20. Dezember 2026) senden KI-Funktionen zudem Inhalte an einen nicht genannten Anbieter.',
    quickAnswerTop: {
      de: {
        question: 'Ist Meetini eine App mit lokalem LLM?',
        answer:
          'Teilweise, laut eigener Datenschutzerklärung. Die Erklärung (gültig ab 20. Dezember 2026) sagt, Transkription und Sprechererkennung liefen auf dem Mac und Meeting-Audio werde nicht hochgeladen. KI-Notizen, Stichwörter, automatische Antworten und Probeinterviews senden Meeting-Text, Lebensläufe oder Audio an einen nicht genannten KI-Anbieter, und die Cloud-Synchronisierung ist nach der Anmeldung standardmäßig an.',
        bullets: [
          'Notes Free enthält unbegrenzte Transkription, die laut Preisseite auf Ihrem Mac läuft.',
          'Bezahltes Notes ergänzt KI-Notizen mit Cloud-Speicherung; Career ergänzt unbegrenzte KI-Probeinterviews.',
          'Stichwörter, Rückfragen und automatische Antworten verbrauchen KI-Minuten: 60 gratis, einmal pro Konto.',
          'Laut Startseite bleiben Pop-out-Fenster auf unterstützten Macs und Meeting-Apps in der Bildschirmfreigabe verborgen.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Meetini?', anchor: 'what-is-meetini' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Lokal oder Cloud: Datenfluss und Datenschutz', anchor: 'privacy' },
      { label: 'Datenweg Schritt für Schritt', anchor: 'data-path' },
      { label: 'Versteckte Fenster und Interview-Regeln', anchor: 'interview-use' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was die Quellen offenlassen', anchor: 'who-should-not-use' },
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
            text: 'Meetini ist eine Closed-Source-Mac-App mit kostenlosem Transkriptions-Tarif und kostenpflichtigen KI-Funktionen für Meeting-Notizen und Interviewtraining.',
          },
          {
            type: 'plain-terms',
            text: 'Sie hört den Ton Ihres Macs mit, ohne dass ein Bot im Gespräch ist; laut Datenschutzerklärung bleibt die Transkription auf dem Mac, während KI-Funktionen Text an einen Cloud-Anbieter senden.',
          },
        ],
        items: [
          'Pflege: Der Dateiname des Installers zeigt Version 0.1.18, ein Veröffentlichungsdatum ist aber nicht angegeben; das letzte Update der App ließ sich daher nicht datieren, und eine Warnung vor einem eingeschlafenen Projekt entfällt.',
          'Kosten: ein kostenloser Notes-Tarif; bezahltes Notes ab 4 $ alle 7 Tage; Career ab 74,99 $ alle 30 Tage; Abrechnung in US-Dollar über PayPal.',
          'Plattformen: Macs mit Apple Silicon ab macOS 14.2; laut Blog des Herstellers soll bald eine Windows-App erscheinen.',
          'Daten: laut Datenschutzerklärung wird Audio auf dem Mac transkribiert; KI-Funktionen senden Inhalte an einen nicht genannten Anbieter; die Cloud-Synchronisierung ist standardmäßig an.',
          'Interview-Nutzung: Die Startseite bewirbt Pop-out-Fenster als „Hidden from screen sharing“, während der Blog des Herstellers sagt, versteckte Hilfe in einer Live-Runde gelte als Schummeln.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf Website, Preisseite, Bedingungen, Datenschutzerklärung und Blog des Herstellers, gelesen am 22. Dezember 2026. PromptQuorum hat die App weder installiert noch getestet; Untertitelgenauigkeit, Antwortqualität, Latenz und die Versteck-Funktion sind daher nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-meetini',
        title: 'Was ist Meetini?',
        content: [
          '**Meetini hilft Ihnen, Live-Meetings zu verfolgen, Transkripte und Notizen zu erstellen und Interviews mit einem KI-Interviewer zu üben.** So beschreiben es die Nutzungsbedingungen; die Startseite ergänzt, dass Meetini auf Ihrem Mac läuft, den Ton des Meetings und Ihr Mikrofon mithört und mit Zoom, Google Meet und Microsoft Teams funktioniert, ohne dass ein Bot beitritt. Betreiber ist Moonveil AI Inc., die in ihrer Datenschutzerklärung eine Adresse in Menlo Park, Kalifornien, angibt.',
          'Das Produkt hat drei Seiten. Die Notizseite umfasst Untertitel, Transkripte und nach dem Ende des Meetings eine Zusammenfassung mit Entscheidungen und nächsten Schritten. Die Interviewseite ergänzt Stichwörter, Rückfragen, automatische Antworten und KI-Probeinterviews für Runden zu Verhalten, Coding, Systemdesign und Machine Learning. Die Bedingungen erwähnen außerdem einen Interviewer-Modus, der mit Einladungen von Recruitern für 14 Tage mitgeliefert wird.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Meetini ist ein DMG-Download für Macs mit Apple Silicon von der Download-Seite des Herstellers; die gelesenen Seiten führen keine Version für Windows, Linux, Mobilgeräte oder den Browser auf.**',
        ],
        columns: ['Option', 'So erhalten Sie sie'],
        rows: [
          { 'Option': 'macOS', 'So erhalten Sie sie': '[Download-Seite](https://meetini.net/download); Apple Silicon, macOS 14.2 oder neuer' },
          { 'Option': 'Gratis-Tarif', 'So erhalten Sie sie': 'Notes Free, keine Karte nötig' },
          { 'Option': 'Bezahltes Notes', 'So erhalten Sie sie': '4 $ / 7 Tage, 10,99 $ / Monat, 21 $ / 3 Monate' },
          { 'Option': 'Career', 'So erhalten Sie sie': '74,99 $ / 30 Tage, 200 $ / 90 Tage, 290 $ / 365 Tage' },
          { 'Option': 'Website', 'So erhalten Sie sie': '[meetini.net](https://meetini.net)' },
          { 'Option': 'Datenschutzerklärung', 'So erhalten Sie sie': '[meetini.net/privacy](https://meetini.net/privacy)' },
          { 'Option': 'Quellcode', 'So erhalten Sie sie': 'Nicht veröffentlicht' },
        ],
        note: 'Rezensierte Version: 0.1.18, entnommen dem Dateinamen des Installers, den der Download-Link am 22. Dezember 2026 auslieferte; keine gelesene Seite nennt ein Veröffentlichungsdatum, daher ist das letzte Upstream-Update der App undatiert und es wird keine Veraltet-Warnung gesetzt. Die Preise sind die US-Dollar-Angaben des Herstellers, per Karte über PayPal bezahlt, gelesen am 22. Dezember 2026 und nicht umgerechnet; die gelesenen Seiten sagen nicht, ob Steuern hinzukommen. Die FAQ der Startseite ergänzt, „Model 1 requires macOS 26 or later; use Model 2 on earlier versions“, ohne die Modelle zu erklären.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Diese Schritte stammen von der Download-Seite, der FAQ der Startseite und den Nutzungsbedingungen; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Installer laden und öffnen',
            whyItMatters: 'Laden Sie das DMG von der Download-Seite, ziehen Sie Meetini in den Ordner „Programme“ und öffnen Sie die App; laut Seite melden Sie sich beim ersten Mal im Browser an oder legen ein kostenloses Konto an.',
          },
          {
            title: 'Audioaufnahme erlauben',
            whyItMatters: 'Laut Nutzungsbedingungen erfasst Meetini Ihr Mikrofon und, wenn Sie es erlauben, das System-Audio Ihres Computers, das auch die Stimmen anderer Personen enthalten kann.',
          },
          {
            title: 'Die anderen Teilnehmer informieren',
            whyItMatters: 'Die Bedingungen bitten Sie, Teilnehmer zu informieren und, wo das für Sie oder für sie geltende Recht es verlangt, deren Einwilligung einzuholen; für Aufnahmen ergänzen sie, dass einige Gesetze, darunter das kalifornische, die Einwilligung aller Teilnehmer verlangen.',
          },
          {
            title: 'Die Versteck-Funktion zuerst testen',
            whyItMatters: 'Laut Hersteller hängt das Verbergen vom Mac und von der Meeting-App ab; er rät, es einmal mit einer privaten Freigabe auf ein zweites Gerät zu testen. Setzen Sie die Pop-out-Fenster in einem Live-Interview nur ein, wo der Arbeitgeber KI-Hilfe erlaubt; siehe „Versteckte Fenster und Interview-Regeln“.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von Website, Preisseite oder Bedingungen des Herstellers; keiner wurde unabhängig getestet.**',
        ],
        items: [
          '**Kostenlose Transkription.** Notes Free enthält unbegrenzte Transkription, die laut Preisseite auf Ihrem Mac läuft, plus eine KI-Meeting-Notiz pro Konto, die auf dem Mac gespeichert wird.',
          '**Live-Untertitel und Notizen.** Live-Untertitel gehören zu jedem Tarif; KI-Notizen mit Entscheidungen und nächsten Schritten entstehen nach dem Ende des Meetings, und bezahltes Notes speichert sie in der Cloud.',
          '**Pop-out-Fenster.** Live-Untertitel, Stichwörter und automatische Antworten erscheinen in kleinen Fenstern, die laut Hersteller auf unterstützten Macs und Meeting-Apps nicht in Bildschirmfreigaben auftauchen; das Hauptfenster bleibt sichtbar.',
          '**KI-Probeinterviews.** Sie geben eine Position und etwas Hintergrund ein, ein KI-Interviewer stellt Fragen laut, und Meetini zeigt, was gut war und was besser geht; laut Hersteller vergibt es keine Punkte.',
          '**Automatische Antworten.** Bei Live-Gesprächen entwirft die App eine Antwort, sobald sie eine Frage hört, mit Stichwörtern und Rückfragen daneben. Für Coding-Hilfe kann ein von Ihnen ausgewähltes Fenster oder ein Bildschirm genutzt werden.',
        ],
        note: 'Stichwörter, Rückfragen, automatische Antworten und Probeinterviews verbrauchen KI-Minuten, außer Sie haben einen bezahlten Career-Tarif; jedes Konto erhält einmalig 60 kostenlose KI-Minuten, und Untertitel laufen weiter, wenn sie aufgebraucht sind. Die Seiten des Herstellers nennen für den Interviewer und die automatischen Antworten Englisch oder vereinfachtes Chinesisch.',
      },
      privacy: {
        id: 'privacy',
        title: 'Lokal oder Cloud: Datenfluss und Datenschutz',
        content: [
          '**Die Seiten des Herstellers stimmen jetzt darin überein, dass die Transkription auf dem Mac läuft.** Die Datenschutzerklärung (gültig ab 20. Dezember 2026) sagt, Meetini transkribiere Meeting-Audio auf Ihrem Mac, und Meeting-Audio werde nicht auf die Server von Meetini, zu seinem KI-Anbieter oder in Ihren Cloud-Verlauf hochgeladen, außer bei Aufnahmen, die Sie zur Synchronisierung auswählen. Eine verschlüsselte temporäre Audiosicherung bleibt auf dem Mac und wird gelöscht, sobald ihr Text gespeichert ist, in jedem Fall binnen 24 Stunden.',
          '**KI-Funktionen senden Inhalte an einen nicht genannten Anbieter.** Laut Erklärung werden bei einer KI-Funktion der benötigte Meeting-Text, der von Ihnen eingegebene Hintergrund, die Stellenbeschreibung und der Lebenslauf sowie ein Bild eines freigegebenen Fensters oder Bildschirms über den Server von Meetini an „our AI provider“ gesendet. Bei einem Probeinterview wird Mikrofon-Audio direkt vom Mac zu diesem Anbieter gestreamt. Die Erklärung nennt weder den Anbieter noch dessen Aufbewahrungsfristen.',
          '**Text liegt standardmäßig in der Cloud.** Nach der Anmeldung ist die Cloud-Synchronisierung standardmäßig an: Neue Transkripte werden synchronisiert, KI-Notizen bei bezahltem Notes oder Career. Cloud-Text bleibt, bis Sie ihn löschen, und kann bis zu 30 Tage wiederherstellbar bleiben. Die Erklärung nennt Clerk, Cloudflare, PayPal, Vercel, PostHog, Tally und Google Ads als weitere Anbieter, sagt, die Website lade ein Google-Ads-Tag, die Desktop-App aber nicht, und Moonveil verkaufe keine personenbezogenen Daten gegen Geld. Eine Selbstlöschung des Kontos ist noch nicht möglich; die Erklärung bittet darum, den Hersteller per E-Mail zu kontaktieren.',
          '**Stimmdaten.** Die Erklärung bezeichnet einen Voiceprint als biometrisch abgeleitete Daten. Die Sprechererkennung läuft auf dem Gerät, doch das Speichern oder Benennen einer Person synchronisiert deren Namen und abgeleitete Stimmvorlage mit Ihrem Konto, und Ihr eigener Voiceprint wird nur synchronisiert, wenn Sie das wählen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Herstellers, keine Prüfergebnisse; Quellcode ist nicht veröffentlicht, und PromptQuorum hat den Netzwerkverkehr der App nicht untersucht. PromptQuorum fand am 22. Dezember 2026 in Erklärung und Bedingungen weder einen EU- oder UK-Datenschutzrahmen noch einen Abschnitt zu internationalen Übermittlungen oder eine genannte Rechtsgrundlage; Leser in diesen Regionen sollten gegebenenfalls beim Hersteller nachfragen. Wer Meetings aufzeichnet, erfasst möglicherweise die Stimmen anderer Personen; das ist keine Rechtsberatung.',
          },
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Datenweg Schritt für Schritt',
        content: [
          '**Bot-freie Aufnahme, lokale Transkription, lokale KI und lokale Speicherung sind vier getrennte Fragen, und die Erklärung beantwortet sie unterschiedlich.**',
        ],
        columns: ['Schritt', 'Wo, laut Erklärung'],
        rows: [
          { 'Schritt': 'Bot im Gespräch', 'Wo, laut Erklärung': 'Keiner; hört Ton und Mikrofon des Macs' },
          { 'Schritt': 'Transkription', 'Wo, laut Erklärung': 'Auf dem Mac' },
          { 'Schritt': 'Sprechererkennung', 'Wo, laut Erklärung': 'Auf dem Mac; gespeicherte Personen werden synchronisiert' },
          { 'Schritt': 'KI-Notizen und Antworten', 'Wo, laut Erklärung': 'Text über den Meetini-Server an nicht genannten Anbieter' },
          { 'Schritt': 'Audio im Probeinterview', 'Wo, laut Erklärung': 'Wird vom Mac zum KI-Anbieter gestreamt' },
          { 'Schritt': 'Transkript-Verlauf', 'Wo, laut Erklärung': 'Cloud-Sync nach Anmeldung standardmäßig an' },
        ],
        note: 'Quelle: Datenschutzerklärung, gültig ab 20. Dezember 2026, gelesen am 22. Dezember 2026. Das sind Angaben des Herstellers; PromptQuorum hat sie in der App nicht überprüft.',
      },
      interviewUse: {
        id: 'interview-use',
        title: 'Versteckte Fenster und Interview-Regeln',
        content: [
          '**Meetini bewirbt sich als „Hidden from screen sharing“.** Die Überschrift der Startseite lautet „AI help on every call. Hidden from screen sharing.“ Laut FAQ bittet Meetini macOS, Pop-out-Fenster aus Bildschirmfreigaben und Aufnahmen herauszuhalten; das funktioniere nur auf Macs und Meeting-Apps, die das unterstützen, einige neuere macOS-Versionen zeigten die Fenster dennoch, und das Hauptfenster sei nicht verborgen.',
          '**Der Blog des Herstellers zieht selbst eine Grenze.** Ein Meetini-Blogbeitrag vom 8. Dezember 2026 sagt „Hidden help in a live round counts as cheating“ und rät, die Recruiter zu fragen und ein solches Werkzeug bei einer Zusage offen zu nutzen. Die Bedingungen bitten, Regeln für Meetings, Arbeitsplatz und Plattform zu Transkription und KI-Notizen zu befolgen. Regeln von Arbeitgebern und Prüfern zu KI-Hilfe unterscheiden sich; prüfen Sie daher vor automatischen Antworten in einem echten Interview die für Sie geltenden Regeln. Das ist keine Rechtsberatung.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Mac-Nutzer mit Apple Silicon**, die Untertitel und Notizen ohne Bot im Gespräch möchten und einen kostenlosen Notes-Tarif mit bezahlten KI-Funktionen akzeptieren.',
          '**Bewerber**, die Probeinterviews für eine bestimmte Rolle auf Englisch oder in vereinfachtem Chinesisch wollen.',
          '**Menschen, die Cloud-Verarbeitung für KI-Funktionen akzeptieren**, einschließlich Text und Lebensläufen, die an einen nicht genannten KI-Anbieter gehen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was die Quellen offenlassen',
        items: [
          '**Welcher KI-Anbieter.** Die Erklärung nennt keinen und keine Aufbewahrungsfristen, und PromptQuorum konnte den Netzwerkverkehr der App nicht beobachten.',
          '**Sprachmodell und Transkriptionssprachen.** Keine gelesene Seite nennt ein Sprachmodell oder die unterstützten Transkriptionssprachen; nur für Interviewer und automatische Antworten sind Englisch oder vereinfachtes Chinesisch genannt.',
          '**Veröffentlichungsdatum.** Der Installer-Dateiname zeigt 0.1.18, doch keine Seite nennt ein Veröffentlichungsdatum, daher ist das letzte Update der App undatiert.',
          '**Qualität und Eignung.** Untertitelgenauigkeit, Antwortqualität, Latenz, Akkuverbrauch und ob Pop-out-Fenster verborgen bleiben, sind ungetestet.',
          '**Offline-Nutzung.** Keine Seite sagt, ob die App ohne Verbindung funktioniert; ihre KI-Funktionen senden Inhalte an einen Server.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          { 'App': '[Anarlog](/de/power-local-llm/anarlog-review)', 'Plattformen': 'macOS, Windows, Linux', 'Preis / Lizenz': 'Gratis-Tarif / MIT', 'Wesentlicher Unterschied': 'Quelloffenes Meeting-Notizbuch ohne Bot; Transkription auf dem Gerät mit Apple Silicon, lokale oder Cloud-KI' },
          { 'App': '[Meetily](/de/power-local-llm/meetily-review)', 'Plattformen': 'Windows, macOS', 'Preis / Lizenz': 'Kostenlose Community Edition / MIT', 'Wesentlicher Unterschied': 'Selbst gehosteter Meeting-Notizer; lokale Transkription, Zusammenfassungen über Ollama' },
          { 'App': '[Wafflenote](/de/power-local-llm/wafflenote-review)', 'Plattformen': 'Windows, macOS', 'Preis / Lizenz': 'Gratis-Tarif / Closed Source', 'Wesentlicher Unterschied': 'Transkription und Notizen standardmäßig auf dem Computer; der bezahlte Pro-Tarif ergänzt die Cloud' },
          { 'App': '[Perfect Memory AI](/de/power-local-llm/perfect-memory-review)', 'Plattformen': 'Windows, macOS', 'Preis / Lizenz': 'Gratis-Tarif / Closed Source', 'Wesentlicher Unterschied': 'Durchsuchbares Bildschirm- und Meeting-Gedächtnis; lokale KI nur mit Ollama, LM Studio oder Jan' },
        ],
        note: 'Unter diesen rezensierten Werkzeugen beschreibt nur Meetini Interviewtraining; prüfen Sie Preis, Lizenz und Plattformen jeder App im jeweiligen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Meetini offline?',
            a: 'Keine gelesene Seite sagt das. Laut Datenschutzerklärung läuft die Transkription auf dem Mac, doch KI-Funktionen und Probeinterviews senden Inhalte über den Server von Meetini an den KI-Anbieter; diese Teile brauchen daher eine Verbindung.',
          },
          {
            q: 'Kann ich meine Meeting-Daten löschen?',
            a: 'Laut Erklärung können Sie Cloud-Transkripte auf Ihrer Kontoseite und lokale Daten unter „Settings“ löschen; gelöschter Cloud-Text kann bis zu 30 Tage wiederherstellbar bleiben, und keine der beiden Aktionen löscht Daten, die bereits an den KI-Anbieter gesendet wurden. Eine Selbstlöschung des Kontos ist noch nicht möglich; die Erklärung bittet darum, den Hersteller per E-Mail zu kontaktieren.',
          },
          {
            q: 'Gibt es einen kostenlosen Tarif?',
            a: 'Ja. Laut Preisseite braucht Notes Free keine Karte und enthält unbegrenzte Transkription und eine KI-Meeting-Notiz pro Konto; jedes Konto erhält zudem einmalig 60 kostenlose KI-Minuten für Probeinterviews und andere KI-Funktionen.',
          },
          {
            q: 'Welche Sprachen unterstützt Meetini?',
            a: 'Die Seiten des Herstellers zu Probeinterview und automatischen Antworten nennen Englisch oder vereinfachtes Chinesisch. Keine gelesene Seite nennt die Sprachen der Transkription, und die gelesenen Seiten sind auf Englisch; Deutsch wird nirgends erwähnt.',
          },
          {
            q: 'Ist Meetini in jeder Bildschirmfreigabe verborgen?',
            a: 'Nein, laut FAQ des Herstellers: Das Verbergen funktioniert auf Macs und Meeting-Apps, die es unterstützen, einige neuere macOS-Versionen zeigen die Fenster dennoch, und das Hauptfenster bleibt sichtbar. Der Hersteller rät, zuerst mit einer privaten Freigabe zu testen.',
          },
          {
            q: 'Brauche ich für Meetini in einem Meeting die Einwilligung der Teilnehmer?',
            a: 'Die Bedingungen bitten Nutzer, Teilnehmer zu informieren und, wo das für sie oder die anderen Teilnehmer geltende Recht es verlangt, deren Einwilligung einzuholen. § 201 des Strafgesetzbuchs (gelesen am 22. Dezember 2026 auf [gesetze-im-internet.de](https://www.gesetze-im-internet.de/stgb/__201.html)) bedroht mit Freiheitsstrafe bis zu drei Jahren oder Geldstrafe, wer unbefugt das nichtöffentlich gesprochene Wort eines anderen auf einen Tonträger aufnimmt; ob eine Live-Transkription darunter fällt, hat PromptQuorum nicht bewertet. Das ist keine Rechtsberatung.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Meetini ist eine Closed-Source-Option für den Mac, die Meeting-Notizen ohne Bot mit Interviewtraining verbindet, was die anderen rezensierten Meeting-Notiz-Apps nicht beschreiben. Die Seiten des Herstellers stimmen jetzt darin überein, dass die Transkription auf dem Mac läuft, und es gibt einen kostenlosen Notes-Tarif. Dagegen stehen KI-Funktionen, die Text und Lebensläufe an einen nicht genannten Anbieter senden, eine standardmäßig aktive Cloud-Synchronisierung, keine Kontolöschung ohne E-Mail, eine undatierte Version 0.1.18 und als „hidden from screen sharing“ beworbene Pop-out-Fenster, während der Blog des Herstellers sagt, versteckte Hilfe in einer Live-Interviewrunde gelte als Schummeln. Die App eignet sich für Nutzer mit Apple Silicon, die Cloud-KI-Verarbeitung akzeptieren und zuvor die Regeln ihres Arbeitgebers oder Prüfers prüfen; wer alle Inhalte auf dem Gerät halten muss, sollte die Cloud-Synchronisierung ausschalten (laut Erklärung bleiben bestehende Cloud-Einträge bis zur Löschung erhalten, und Nutzungsereignisse gehen weiterhin an PostHog), die KI-Funktionen weglassen und den Hersteller fragen, welcher Anbieter Inhalte erhält.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Meetini](https://meetini.net) — Produktbeschreibung, FAQ und Tarifübersicht, gelesen am 22. Dezember 2026.',
          '[Preise](https://meetini.net/pricing) — Tarife, Gratis-Kontingent und Abrechnung, gelesen am 22. Dezember 2026.',
          '[Download-Seite](https://meetini.net/download) — Plattform und macOS-Voraussetzung; der Installer-Link lieferte Version 0.1.18 im Dateinamen, gelesen am 22. Dezember 2026.',
          '[Datenschutzerklärung](https://meetini.net/privacy) — Audioweg, KI-Anbieter, Cloud-Synchronisierung, Aufbewahrung und Löschung, gültig ab 20. Dezember 2026, gelesen am 22. Dezember 2026.',
          '[Nutzungsbedingungen](https://meetini.net/terms) — Tarife, Einwilligung und zulässige Nutzung, gültig ab 8. Dezember 2026, gelesen am 22. Dezember 2026.',
          '[Seite zum KI-Probeinterview](https://meetini.net/ai-mock-interview) und [Seite zum Live-Interview](https://meetini.net/general-interview) — Interviewarten sowie Englisch oder vereinfachtes Chinesisch, gelesen am 22. Dezember 2026.',
          '[Meetini-Blog: Is Using AI in an Interview Cheating?](https://meetini.net/blog/is-using-ai-in-an-interview-cheating) — Position des Herstellers zu versteckter Hilfe und Hinweis auf eine kommende Windows-App, datiert 8. Dezember 2026, gelesen am 22. Dezember 2026.',
          '[§ 201 StGB](https://www.gesetze-im-internet.de/stgb/__201.html) — Verletzung der Vertraulichkeit des Wortes, gelesen am 22. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Anarlog-Rezension](/de/power-local-llm/anarlog-review) — ein quelloffenes Meeting-Notizbuch mit lokaler oder Cloud-KI zur Wahl.',
          '[Meetily-Rezension](/de/power-local-llm/meetily-review) — ein selbst gehosteter Meeting-Notizer mit lokalen Zusammenfassungen.',
          '[Wafflenote-Rezension](/de/power-local-llm/wafflenote-review) — ein Meeting-Notizer, der standardmäßig auf dem Computer arbeitet.',
          '[Perfect Memory AI-Rezension](/de/power-local-llm/perfect-memory-review) — durchsuchbares Bildschirm- und Meeting-Gedächtnis.',
          '[Sprach- und Audio-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — der Kategorievergleich für Transkriptionswerkzeuge.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/meetini-review-hero-es.webp',
    title: 'Reseña de Meetini: asistente de reuniones y entrevistas para Mac',
    seoTitle: 'Reseña de Meetini: reuniones y entrevistas en Mac',
    intro:
      'Meetini es un asistente de reuniones y entrevistas de código cerrado para Mac con Apple Silicon, de [Moonveil AI Inc.](https://meetini.net), con subtítulos en directo, notas, entrevistas simuladas con IA y ventanas emergentes que, según el fabricante, no aparecen al compartir pantalla. Un plan Notes gratuito cubre la transcripción; los planes de pago añaden funciones de IA. Su aviso de privacidad, vigente desde el 20 de diciembre de 2026, dice que la transcripción se ejecuta en el Mac mientras que las funciones de IA envían contenido a un proveedor de IA sin nombre. PromptQuorum leyó el sitio, la página de precios, las condiciones, el aviso de privacidad y el blog del fabricante el 22 de diciembre de 2026 y no ha probado la app.',
    metaDescription:
      'Reseña de Meetini: app para Mac con plan Notes gratuito, entrevistas simuladas con IA y ventanas ocultas. Transcripción en el Mac; la IA usa la nube.',
    twitterDescription:
      'Reseña de Meetini: planes gratuito y de pago, requisitos del Mac, qué dice su aviso de privacidad que se queda en el dispositivo y qué dice el fabricante del uso en entrevistas.',
    audience:
      'Usuarios de Mac que comparan herramientas de notas de reuniones y entrevistas y necesitan saber qué se ejecuta en el dispositivo, qué llega a un servicio en la nube y qué dice el fabricante sobre el uso en entrevistas.',
    readTime: '8 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Reseña de Meetini',
    targetKeywords: [
      'reseña meetini',
      'meetini.net',
      'meetini precio',
      'meetini gratis',
      'asistente de reuniones mac apple silicon',
      'entrevista simulada ia mac',
      'notas de reuniones sin bot mac',
      'meetini privacidad',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon', 'macOS 14.2'],
    leadAnswerBlock:
      '**Meetini es una app de código cerrado para Mac con Apple Silicon que, según su aviso, transcribe reuniones en el Mac, escribe notas sin bot y añade IA de pago para entrevistas.** Según ese aviso, la IA envía contenido a un proveedor sin nombre.',
    quickAnswerTop: {
      es: {
        question: '¿Es Meetini una app de LLM local?',
        answer:
          'En parte, según su propio aviso de privacidad. El aviso, vigente desde el 20 de diciembre de 2026, dice que la transcripción y el reconocimiento de hablantes se ejecutan en el Mac y que el audio de las reuniones no se sube. Las notas de IA, las palabras clave, las respuestas automáticas y las entrevistas simuladas envían texto de la reunión, currículos o audio a un proveedor de IA sin nombre, y la sincronización en la nube está activada por defecto tras iniciar sesión.',
        bullets: [
          'Notes Free incluye transcripción ilimitada que, según la página de precios, se ejecuta en tu Mac.',
          'Notes de pago añade notas de IA con guardado en la nube; Career añade entrevistas simuladas ilimitadas.',
          'Palabras clave, preguntas de seguimiento y respuestas automáticas usan minutos de IA: 60 gratis, una vez por cuenta.',
          'Según la página de inicio, las ventanas emergentes quedan ocultas al compartir pantalla en Mac y apps de reunión compatibles.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Meetini?', anchor: 'what-is-meetini' },
      { label: 'Dónde conseguirla', anchor: 'get-it' },
      { label: 'Primeros pasos', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Local o nube: flujo de datos y privacidad', anchor: 'privacy' },
      { label: 'Recorrido de los datos paso a paso', anchor: 'data-path' },
      { label: 'Ventanas ocultas y reglas de entrevista', anchor: 'interview-use' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que las fuentes dejan abierto', anchor: 'who-should-not-use' },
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
            text: 'Meetini es una app de código cerrado para Mac con un plan de transcripción gratuito y funciones de IA de pago para notas de reuniones y práctica de entrevistas.',
          },
          {
            type: 'plain-terms',
            text: 'Escucha el sonido de tu Mac sin bot en la llamada; según su aviso de privacidad, la transcripción se queda en el Mac mientras que las funciones de IA envían texto a un proveedor en la nube.',
          },
        ],
        items: [
          'Mantenimiento: el nombre del archivo del instalador muestra la versión 0.1.18, pero no se publica fecha de lanzamiento; por eso no se pudo datar la última actualización de la app y no se aplica ninguna advertencia de proyecto inactivo.',
          'Coste: un plan Notes gratuito; Notes de pago desde 4 $ cada 7 días; Career desde 74,99 $ cada 30 días; facturación en dólares estadounidenses mediante PayPal.',
          'Plataformas: Mac con Apple Silicon y macOS 14.2 o posterior; el blog del fabricante dice que una app para Windows llegará pronto.',
          'Datos: según el aviso de privacidad, el audio se transcribe en el Mac; las funciones de IA envían contenido a un proveedor sin nombre; la sincronización en la nube está activada por defecto.',
          'Uso en entrevistas: la página de inicio presenta las ventanas emergentes como «Hidden from screen sharing», mientras que el blog del fabricante dice que la ayuda oculta en una ronda en directo cuenta como trampa.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio, la página de precios, las condiciones, el aviso de privacidad y el blog del fabricante, leídos el 22 de diciembre de 2026. PromptQuorum no ha instalado ni probado la app, así que no evalúa la precisión de los subtítulos, la calidad de las respuestas, la latencia ni la función de ocultación.',
          },
        ],
      },
      overview: {
        id: 'what-is-meetini',
        title: '¿Qué es Meetini?',
        content: [
          '**Meetini te ayuda a seguir reuniones en directo, producir transcripciones y notas y practicar entrevistas con un entrevistador de IA.** Así lo describen sus condiciones de uso; la página de inicio añade que Meetini se ejecuta en tu Mac, escucha el sonido de la reunión y tu micrófono, y funciona con Zoom, Google Meet y Microsoft Teams sin que un bot se una. El operador es Moonveil AI Inc., que indica en su aviso de privacidad una dirección en Menlo Park, California.',
          'El producto tiene tres vertientes. Las notas cubren subtítulos, transcripciones y, al terminar la reunión, un resumen con decisiones y próximos pasos. La vertiente de entrevistas añade palabras clave, preguntas de seguimiento, respuestas automáticas y entrevistas simuladas con IA para rondas de comportamiento, programación, diseño de sistemas y aprendizaje automático. Las condiciones mencionan además un modo Interviewer que llega durante 14 días con las invitaciones de reclutadores.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Meetini es una descarga DMG para Mac con Apple Silicon desde la página de descargas del fabricante; las páginas leídas no listan versión para Windows, Linux, móvil ni web.**',
        ],
        columns: ['Opción', 'Cómo conseguirla'],
        rows: [
          { 'Opción': 'macOS', 'Cómo conseguirla': '[Página de descarga](https://meetini.net/download); Apple Silicon, macOS 14.2 o posterior' },
          { 'Opción': 'Plan gratuito', 'Cómo conseguirla': 'Notes Free, sin tarjeta' },
          { 'Opción': 'Notes de pago', 'Cómo conseguirla': '4 $ / 7 días, 10,99 $ / mes, 21 $ / 3 meses' },
          { 'Opción': 'Career', 'Cómo conseguirla': '74,99 $ / 30 días, 200 $ / 90 días, 290 $ / 365 días' },
          { 'Opción': 'Sitio web', 'Cómo conseguirla': '[meetini.net](https://meetini.net)' },
          { 'Opción': 'Aviso de privacidad', 'Cómo conseguirla': '[meetini.net/privacy](https://meetini.net/privacy)' },
          { 'Opción': 'Código fuente', 'Cómo conseguirla': 'No publicado' },
        ],
        note: 'Versión revisada: 0.1.18, tomada del nombre de archivo del instalador que sirvió el enlace de descarga el 22 de diciembre de 2026; ninguna página leída da fecha de lanzamiento, así que la última actualización upstream no tiene fecha y no se activa aviso de obsolescencia. Los precios son las cifras en dólares estadounidenses del fabricante, pagadas con tarjeta mediante PayPal, leídas el 22 de diciembre de 2026 y sin convertir; las páginas leídas no indican si se añaden impuestos. Las preguntas frecuentes de la página de inicio añaden que «Model 1 requires macOS 26 or later; use Model 2 on earlier versions», sin explicar los modelos.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Primeros pasos',
        content: [
          '**Estos pasos proceden de la página de descarga, las preguntas frecuentes de la página de inicio y las condiciones de uso; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Descargar y abrir el instalador',
            whyItMatters: 'Descarga el DMG desde la página de descarga, arrastra Meetini a Aplicaciones y ábrela; según la página, la primera vez inicias sesión o creas una cuenta gratuita en el navegador.',
          },
          {
            title: 'Permitir la captura de audio',
            whyItMatters: 'Según las condiciones, Meetini capta tu micrófono y, si lo permites, el audio del sistema de tu ordenador, que puede incluir voces de otras personas.',
          },
          {
            title: 'Avisar a los demás participantes',
            whyItMatters: 'Las condiciones te piden informar a los participantes y obtener su consentimiento cuando lo exija la ley aplicable a ti o a ellos; para las grabaciones añaden que algunas leyes, incluida la de California, exigen el consentimiento de todos los participantes.',
          },
          {
            title: 'Probar antes la función de ocultación',
            whyItMatters: 'El fabricante dice que la ocultación depende del Mac y de la app de reunión, y aconseja probar una vez con un uso compartido privado hacia un segundo dispositivo. Usa las ventanas emergentes en una entrevista en directo solo si el empleador permite la ayuda de IA; consulta «Ventanas ocultas y reglas de entrevista».',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede del sitio, la página de precios o las condiciones del fabricante; ninguno se ha probado de forma independiente.**',
        ],
        items: [
          '**Transcripción gratuita.** Notes Free incluye transcripción ilimitada que, según la página de precios, se ejecuta en tu Mac, más una nota de reunión de IA por cuenta guardada en el Mac.',
          '**Subtítulos en directo y notas.** Los subtítulos en directo forman parte de todos los planes; las notas de IA con decisiones y próximos pasos se preparan al terminar la reunión, y Notes de pago las guarda en la nube.',
          '**Ventanas emergentes.** Subtítulos en directo, palabras clave y respuestas automáticas aparecen en ventanas pequeñas que, según el fabricante, quedan fuera de lo que se comparte en Mac y apps de reunión compatibles; la ventana principal no se oculta.',
          '**Entrevistas simuladas con IA.** Introduces un puesto y algo de contexto, un entrevistador de IA hace preguntas en voz alta y Meetini muestra qué funcionó y qué mejorar; según el fabricante, no da puntuaciones.',
          '**Respuestas automáticas.** En llamadas en directo, la app redacta una respuesta sugerida cuando oye una pregunta, con palabras clave y preguntas de seguimiento al lado. La ayuda para programar puede usar una ventana o pantalla que selecciones.',
        ],
        note: 'Palabras clave, preguntas de seguimiento, respuestas automáticas y entrevistas simuladas usan minutos de IA salvo que tengas un plan Career de pago; cada cuenta recibe una vez 60 minutos de IA gratis, y los subtítulos continúan cuando se agotan. Las páginas del fabricante indican inglés o chino simplificado para el entrevistador y las respuestas automáticas.',
      },
      privacy: {
        id: 'privacy',
        title: 'Local o nube: flujo de datos y privacidad',
        content: [
          '**Las páginas del fabricante ya coinciden en que la transcripción se ejecuta en el Mac.** El aviso de privacidad, vigente desde el 20 de diciembre de 2026, dice que Meetini transcribe el audio de las reuniones en tu Mac y que ese audio no se sube a los servidores de Meetini, a su proveedor de IA ni a tu historial en la nube, salvo las grabaciones que elijas sincronizar. Una copia de seguridad de audio cifrada y temporal permanece en el Mac y se borra en cuanto se guarda su texto, y en cualquier caso en 24 horas.',
          '**Las funciones de IA envían contenido a un proveedor sin nombre.** Según el aviso, cuando usas una función de IA, el texto de la reunión que necesita, el contexto, la descripción del puesto y el currículo que introduces y una imagen de cualquier ventana o pantalla que compartas se envían a través del servidor de Meetini a «our AI provider». Durante una entrevista simulada, el audio del micrófono se transmite directamente del Mac a ese proveedor. El aviso no nombra al proveedor ni sus plazos de conservación.',
          '**El texto se guarda en la nube por defecto.** Tras iniciar sesión, la sincronización en la nube está activada por defecto: las transcripciones nuevas se sincronizan, y las notas de IA con Notes de pago o Career. El texto en la nube permanece hasta que lo borres y puede seguir siendo recuperable hasta 30 días. El aviso cita a Clerk, Cloudflare, PayPal, Vercel, PostHog, Tally y Google Ads como otros proveedores, dice que el sitio web carga una etiqueta de Google Ads que la app de escritorio no carga, y que Moonveil no vende información personal a cambio de dinero. La eliminación de la cuenta por cuenta propia aún no está disponible; el aviso pide escribir al fabricante.',
          '**Datos de voz.** El aviso califica una huella de voz como dato de origen biométrico. El reconocimiento de hablantes se ejecuta en el dispositivo, pero guardar o nombrar a una persona sincroniza su nombre y su plantilla de voz derivada con tu cuenta, y tu propia huella de voz solo se sincroniza si lo eliges.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante, no resultados de auditoría; no se publica código fuente y PromptQuorum no ha inspeccionado el tráfico de red de la app. El 22 de diciembre de 2026, PromptQuorum no encontró en el aviso ni en las condiciones ningún marco de protección de datos de la UE o del Reino Unido, ninguna sección sobre transferencias internacionales ni base jurídica citada; los lectores de esas regiones pueden querer preguntar al fabricante. Grabar reuniones puede captar voces de otras personas; esto no es asesoramiento jurídico.',
          },
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Recorrido de los datos paso a paso',
        content: [
          '**Captura sin bot, transcripción local, IA local y almacenamiento local son cuatro preguntas distintas, y el aviso las responde de forma diferente.**',
        ],
        columns: ['Paso', 'Dónde, según el aviso'],
        rows: [
          { 'Paso': 'Bot en la llamada', 'Dónde, según el aviso': 'Ninguno; escucha el sonido y el micrófono del Mac' },
          { 'Paso': 'Transcripción', 'Dónde, según el aviso': 'En el Mac' },
          { 'Paso': 'Reconocimiento de hablantes', 'Dónde, según el aviso': 'En el Mac; las personas guardadas se sincronizan' },
          { 'Paso': 'Notas y respuestas de IA', 'Dónde, según el aviso': 'Texto enviado por el servidor a un proveedor sin nombre' },
          { 'Paso': 'Audio de la entrevista simulada', 'Dónde, según el aviso': 'Se transmite del Mac al proveedor de IA' },
          { 'Paso': 'Historial de transcripciones', 'Dónde, según el aviso': 'Sincronización en la nube activada tras iniciar sesión' },
        ],
        note: 'Fuente: aviso de privacidad vigente desde el 20 de diciembre de 2026, leído el 22 de diciembre de 2026. Son declaraciones del fabricante; PromptQuorum no las ha verificado en la app.',
      },
      interviewUse: {
        id: 'interview-use',
        title: 'Ventanas ocultas y reglas de entrevista',
        content: [
          '**Meetini se presenta como «Hidden from screen sharing».** El titular de la página de inicio dice «AI help on every call. Hidden from screen sharing.» Según sus preguntas frecuentes, Meetini pide a macOS que mantenga las ventanas emergentes fuera de lo que se comparte y de las grabaciones; eso solo funciona en Mac y apps de reunión compatibles, algunas versiones recientes de macOS siguen mostrando las ventanas y la ventana principal no se oculta.',
          '**El propio blog del fabricante marca un límite.** Una entrada del blog de Meetini fechada el 8 de diciembre de 2026 dice «Hidden help in a live round counts as cheating» y aconseja preguntar al reclutador y, si la respuesta es sí, usar una herramienta así abiertamente. Las condiciones piden seguir las reglas de reunión, de trabajo y de plataforma sobre transcripción y notas de IA. Las reglas de empleadores y examinadores sobre la ayuda de la IA difieren; comprueba las que te afectan antes de usar respuestas automáticas en una entrevista real; esto no es asesoramiento jurídico.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac con Apple Silicon** que quieren subtítulos y notas sin bot en la llamada y aceptan un plan Notes gratuito con funciones de IA de pago.',
          '**Candidatos** que quieren entrevistas simuladas para un puesto concreto en inglés o chino simplificado.',
          '**Personas que aceptan el procesamiento en la nube para las funciones de IA**, incluidos texto y currículos enviados a un proveedor de IA sin nombre.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que las fuentes dejan abierto',
        items: [
          '**Qué proveedor de IA.** El aviso no nombra ninguno ni da plazos de conservación, y PromptQuorum no pudo observar el tráfico de red de la app.',
          '**Modelo de voz e idiomas de transcripción.** Ninguna página leída nombra un modelo de voz ni los idiomas que admite la transcripción; solo el entrevistador y las respuestas automáticas figuran como inglés o chino simplificado.',
          '**Fecha de lanzamiento.** El nombre del archivo del instalador muestra 0.1.18, pero ninguna página da fecha de lanzamiento, así que la última actualización de la app no tiene fecha.',
          '**Calidad y encaje.** La precisión de los subtítulos, la calidad de las respuestas, la latencia, el consumo de batería y si las ventanas emergentes siguen ocultas no se han probado.',
          '**Uso sin conexión.** Ninguna página dice si la app funciona sin conexión; sus funciones de IA envían contenido a un servidor.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          { 'App': '[Anarlog](/es/power-local-llm/anarlog-review)', 'Plataformas': 'macOS, Windows, Linux', 'Precio / licencia': 'Plan gratuito / MIT', 'Diferencia clave': 'Bloc de notas de reuniones de código abierto y sin bot; transcripción en el dispositivo con Apple Silicon, IA local o en la nube' },
          { 'App': '[Meetily](/es/power-local-llm/meetily-review)', 'Plataformas': 'Windows, macOS', 'Precio / licencia': 'Community Edition gratuita / MIT', 'Diferencia clave': 'Tomador de notas de reuniones autoalojado; transcripción local, resúmenes con Ollama' },
          { 'App': '[Wafflenote](/es/power-local-llm/wafflenote-review)', 'Plataformas': 'Windows, macOS', 'Precio / licencia': 'Plan gratuito / código cerrado', 'Diferencia clave': 'Transcripción y notas en el ordenador por defecto; el plan Pro de pago añade la nube' },
          { 'App': '[Perfect Memory AI](/es/power-local-llm/perfect-memory-review)', 'Plataformas': 'Windows, macOS', 'Precio / licencia': 'Plan gratuito / código cerrado', 'Diferencia clave': 'Memoria consultable de pantalla y reuniones; IA local solo con Ollama, LM Studio o Jan' },
        ],
        note: 'De estas herramientas reseñadas, solo Meetini describe práctica de entrevistas; confirma el precio, la licencia y las plataformas de cada app en su propia ficha.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Meetini sin conexión?',
            a: 'Ninguna página leída lo dice. Según el aviso de privacidad, la transcripción se ejecuta en el Mac, pero las funciones de IA y las entrevistas simuladas envían contenido a través del servidor de Meetini a su proveedor de IA, así que esas partes necesitan conexión.',
          },
          {
            q: '¿Puedo borrar mis datos de reuniones?',
            a: 'Según el aviso, puedes borrar las transcripciones en la nube desde la página de tu cuenta y los datos locales en los ajustes; el texto borrado en la nube puede seguir siendo recuperable hasta 30 días, y ninguna de las dos acciones borra los datos ya enviados al proveedor de IA. La eliminación de la cuenta por cuenta propia aún no está disponible; el aviso pide escribir al fabricante.',
          },
          {
            q: '¿Hay un plan gratuito?',
            a: 'Sí. Según la página de precios, Notes Free no pide tarjeta e incluye transcripción ilimitada y una nota de reunión de IA por cuenta; cada cuenta recibe además una vez 60 minutos de IA gratis para entrevistas simuladas y otras funciones de IA.',
          },
          {
            q: '¿Qué idiomas admite Meetini?',
            a: 'Las páginas del fabricante sobre la entrevista simulada y las respuestas automáticas indican inglés o chino simplificado. Ninguna página leída indica los idiomas de la transcripción, y las páginas leídas están en inglés; el español no se menciona.',
          },
          {
            q: '¿Está Meetini oculta en todos los usos compartidos de pantalla?',
            a: 'No, según las preguntas frecuentes del fabricante: la ocultación funciona en Mac y apps de reunión compatibles, algunas versiones recientes de macOS siguen mostrando las ventanas y la ventana principal no se oculta. El fabricante aconseja probar antes con un uso compartido privado.',
          },
          {
            q: '¿Necesito consentimiento para usar Meetini en una reunión?',
            a: 'Las condiciones piden informar a los participantes y obtener su consentimiento cuando lo exija la ley aplicable al usuario o a los demás participantes, y seguir las reglas del lugar de trabajo y de la plataforma. Captar el audio sin bot no elimina ese paso. Esto no es asesoramiento jurídico.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Meetini es una opción de código cerrado para Mac que combina notas de reuniones sin bot con práctica de entrevistas, algo que las demás apps de notas de reuniones reseñadas no describen. Sus páginas ya coinciden en que la transcripción se ejecuta en el Mac, y existe un plan Notes gratuito. En contra: funciones de IA que envían texto y currículos a un proveedor sin nombre, sincronización en la nube activada por defecto, ninguna forma de borrar la cuenta sin correo, una versión 0.1.18 sin fecha y ventanas emergentes presentadas como ocultas al compartir pantalla, mientras el blog del fabricante dice que la ayuda oculta en una ronda de entrevista en directo cuenta como trampa. Encaja con usuarios de Apple Silicon que aceptan el procesamiento de IA en la nube y comprueban antes las reglas de su empleador o examinador; quien necesite mantener todo el contenido en el dispositivo debería desactivar la sincronización en la nube (según el aviso, los registros ya subidos permanecen hasta que se borren y los eventos de uso siguen yendo a PostHog), evitar las funciones de IA y preguntar al fabricante qué proveedor recibe el contenido.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Meetini](https://meetini.net) — descripción del producto, preguntas frecuentes y resumen de planes, leído el 22 de diciembre de 2026.',
          '[Precios](https://meetini.net/pricing) — planes, asignación gratuita y facturación, leído el 22 de diciembre de 2026.',
          '[Página de descarga](https://meetini.net/download) — plataforma y requisito de macOS; el enlace del instalador servía la versión 0.1.18 en el nombre del archivo, leído el 22 de diciembre de 2026.',
          '[Aviso de privacidad](https://meetini.net/privacy) — ruta del audio, proveedor de IA, sincronización en la nube, conservación y borrado, vigente desde el 20 de diciembre de 2026, leído el 22 de diciembre de 2026.',
          '[Condiciones de uso](https://meetini.net/terms) — planes, consentimiento y uso aceptable, vigentes desde el 8 de diciembre de 2026, leídas el 22 de diciembre de 2026.',
          '[Página de la entrevista simulada con IA](https://meetini.net/ai-mock-interview) y [página de la entrevista en directo](https://meetini.net/general-interview) — tipos de entrevista e inglés o chino simplificado, leídas el 22 de diciembre de 2026.',
          '[Blog de Meetini: Is Using AI in an Interview Cheating?](https://meetini.net/blog/is-using-ai-in-an-interview-cheating) — postura del fabricante sobre la ayuda oculta y nota de que llegará una app para Windows, fechado el 8 de diciembre de 2026, leído el 22 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Anarlog](/es/power-local-llm/anarlog-review) — un bloc de notas de reuniones de código abierto con IA local o en la nube a elegir.',
          '[Reseña de Meetily](/es/power-local-llm/meetily-review) — un tomador de notas de reuniones autoalojado con resúmenes locales.',
          '[Reseña de Wafflenote](/es/power-local-llm/wafflenote-review) — un tomador de notas de reuniones que trabaja por defecto en el ordenador.',
          '[Reseña de Perfect Memory AI](/es/power-local-llm/perfect-memory-review) — memoria consultable de pantalla y reuniones.',
          '[Herramientas de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — la comparativa de la categoría de herramientas de transcripción.',
          '[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/meetini-review-hero-fr.webp',
    title: 'Avis sur Meetini : assistant de réunions et d’entretiens pour Mac',
    seoTitle: 'Avis sur Meetini : assistant réunions et entretiens Mac',
    intro:
      'Meetini est un assistant de réunions et d’entretiens à code fermé pour Mac Apple Silicon, édité par [Moonveil AI Inc.](https://meetini.net), avec sous-titres en direct, notes, entretiens simulés par IA et fenêtres flottantes qui, selon l’éditeur, restent hors des partages d’écran. Une offre Notes gratuite couvre la transcription ; les offres payantes ajoutent des fonctions d’IA. Selon sa politique de confidentialité, en vigueur depuis le 20 décembre 2026, la transcription s’exécute sur le Mac tandis que les fonctions d’IA envoient du contenu à un fournisseur d’IA non nommé. PromptQuorum a lu le site, la page des prix, les conditions, la politique de confidentialité et le blog de l’éditeur le 22 décembre 2026 et n’a pas testé l’application.',
    metaDescription:
      'Avis sur Meetini : appli Mac avec offre Notes gratuite, entretiens simulés par IA et fenêtres masquées. Transcription sur le Mac, IA via un cloud.',
    twitterDescription:
      'Avis sur Meetini : offres gratuite et payantes, prérequis Mac, ce que la politique de confidentialité dit rester sur l’appareil et ce que l’éditeur dit de l’usage en entretien.',
    audience:
      'Utilisateurs de Mac qui comparent des outils de notes de réunion et d’entretien et veulent savoir ce qui s’exécute sur l’appareil, ce qui part vers un service cloud et ce que l’éditeur dit de l’usage en entretien.',
    readTime: '8 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Meetini',
    targetKeywords: [
      'avis meetini',
      'meetini.net',
      'meetini prix',
      'meetini gratuit',
      'assistant de réunion mac apple silicon',
      'entretien simulé ia mac',
      'notes de réunion sans bot mac',
      'meetini confidentialité',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon', 'macOS 14.2'],
    leadAnswerBlock:
      '**Meetini est une application Mac à code fermé pour Apple Silicon qui, selon sa politique, transcrit les réunions sur le Mac, rédige des notes sans bot et ajoute de l’IA payante pour les entretiens.** Elle ajoute que l’IA envoie du contenu à un fournisseur non nommé.',
    quickAnswerTop: {
      fr: {
        question: 'Meetini est-elle une application de LLM local ?',
        answer:
          'En partie, selon sa propre politique de confidentialité. Celle-ci, en vigueur depuis le 20 décembre 2026, indique que la transcription et la reconnaissance des locuteurs s’exécutent sur le Mac et que l’audio des réunions n’est pas téléversé. Les notes d’IA, les mots-clés, les réponses automatiques et les entretiens simulés envoient du texte de réunion, des CV ou de l’audio à un fournisseur d’IA non nommé, et la synchronisation cloud est activée par défaut après la connexion.',
        bullets: [
          'Notes Free inclut une transcription illimitée qui, selon la page des prix, s’exécute sur votre Mac.',
          'Notes payant ajoute des notes d’IA avec sauvegarde cloud ; Career ajoute des entretiens simulés illimités.',
          'Mots-clés, questions de suivi et réponses automatiques consomment des minutes d’IA : 60 gratuites, une fois par compte.',
          'Selon la page d’accueil, les fenêtres flottantes restent masquées lors du partage d’écran sur les Mac et applis de réunion compatibles.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu’est-ce que Meetini ?', anchor: 'what-is-meetini' },
      { label: 'Où l’obtenir', anchor: 'get-it' },
      { label: 'Premiers pas', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Local ou cloud : flux de données et confidentialité', anchor: 'privacy' },
      { label: 'Trajet des données étape par étape', anchor: 'data-path' },
      { label: 'Fenêtres masquées et règles d’entretien', anchor: 'interview-use' },
      { label: 'À qui s’adresse-t-elle ?', anchor: 'who-should-use' },
      { label: 'Ce que les sources laissent ouvert', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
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
            text: 'Meetini est une application Mac à code fermé avec une offre de transcription gratuite et des fonctions d’IA payantes pour les notes de réunion et l’entraînement aux entretiens.',
          },
          {
            type: 'plain-terms',
            text: 'Elle écoute le son de votre Mac sans bot dans l’appel ; selon sa politique de confidentialité, la transcription reste sur le Mac tandis que les fonctions d’IA envoient du texte à un fournisseur cloud.',
          },
        ],
        items: [
          'Maintenance : le nom du fichier d’installation indique la version 0.1.18, mais aucune date de sortie n’est publiée ; la dernière mise à jour de l’application n’a donc pas pu être datée et aucun avertissement de projet inactif ne s’applique.',
          'Coût : une offre Notes gratuite ; Notes payant à partir de 4 $ tous les 7 jours ; Career à partir de 74,99 $ tous les 30 jours ; facturation en dollars américains via PayPal.',
          'Plateformes : Mac Apple Silicon sous macOS 14.2 ou version ultérieure ; le blog de l’éditeur annonce une appli Windows prochainement.',
          'Données : selon la politique de confidentialité, l’audio est transcrit sur le Mac ; les fonctions d’IA envoient du contenu à un fournisseur non nommé ; la synchronisation cloud est activée par défaut.',
          'Usage en entretien : la page d’accueil présente les fenêtres flottantes comme « Hidden from screen sharing », alors que le blog de l’éditeur dit qu’une aide cachée pendant un entretien en direct relève de la triche.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur le site, la page des prix, les conditions, la politique de confidentialité et le blog de l’éditeur, lus le 22 décembre 2026. PromptQuorum n’a ni installé ni testé l’application : la précision des sous-titres, la qualité des réponses, la latence et la fonction de masquage ne sont donc pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is-meetini',
        title: 'Qu’est-ce que Meetini ?',
        content: [
          '**Meetini vous aide à suivre des réunions en direct, à produire des transcriptions et des notes et à vous entraîner aux entretiens avec un intervieweur IA.** C’est ainsi que le décrivent ses conditions d’utilisation ; la page d’accueil ajoute que Meetini s’exécute sur votre Mac, écoute le son de la réunion et votre microphone, et fonctionne avec Zoom, Google Meet et Microsoft Teams sans qu’un bot rejoigne l’appel. L’exploitant est Moonveil AI Inc., qui indique dans sa politique de confidentialité une adresse à Menlo Park, en Californie.',
          'Le produit a trois volets. Les notes couvrent les sous-titres, les transcriptions et, une fois la réunion terminée, un résumé avec décisions et prochaines étapes. Le volet entretien ajoute des mots-clés, des questions de suivi, des réponses automatiques et des entretiens simulés par IA pour des tours comportementaux, de programmation, de conception de systèmes et d’apprentissage automatique. Les conditions mentionnent aussi un mode Interviewer fourni pendant 14 jours avec les invitations de recruteurs.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Meetini est un téléchargement DMG pour Mac Apple Silicon depuis la page de téléchargement de l’éditeur ; les pages lues ne mentionnent aucune version Windows, Linux, mobile ou web.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          { 'Option': 'macOS', 'Comment l’obtenir': '[Téléchargement](https://meetini.net/download) ; Apple Silicon, macOS 14.2+' },
          { 'Option': 'Offre gratuite', 'Comment l’obtenir': 'Notes Free, sans carte bancaire' },
          { 'Option': 'Notes payant', 'Comment l’obtenir': '4 $ / 7 jours, 10,99 $ / mois, 21 $ / 3 mois' },
          { 'Option': 'Career', 'Comment l’obtenir': '74,99 $ / 30 jours, 200 $ / 90 jours, 290 $ / 365 jours' },
          { 'Option': 'Site web', 'Comment l’obtenir': '[meetini.net](https://meetini.net)' },
          { 'Option': 'Confidentialité', 'Comment l’obtenir': '[meetini.net/privacy](https://meetini.net/privacy)' },
          { 'Option': 'Code source', 'Comment l’obtenir': 'Non publié' },
        ],
        note: 'Version examinée : 0.1.18, relevée dans le nom du fichier d’installation servi par le lien de téléchargement le 22 décembre 2026 ; aucune page lue ne donne de date de sortie, donc la dernière mise à jour en amont est non datée et aucun avertissement d’obsolescence n’est posé. Les prix sont les montants en dollars américains de l’éditeur, payés par carte via PayPal, lus le 22 décembre 2026 et non convertis ; les pages lues n’indiquent pas si des taxes s’y ajoutent. La FAQ de la page d’accueil précise que « Model 1 requires macOS 26 or later; use Model 2 on earlier versions », sans expliquer ces modèles.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Ces étapes proviennent de la page de téléchargement, de la FAQ de la page d’accueil et des conditions d’utilisation ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Télécharger et ouvrir l’installateur',
            whyItMatters: 'Téléchargez le DMG depuis la page de téléchargement, glissez Meetini dans Applications puis ouvrez-le ; selon la page, vous vous connectez ou créez un compte gratuit dans le navigateur la première fois.',
          },
          {
            title: 'Autoriser la capture audio',
            whyItMatters: 'Selon les conditions, Meetini capte votre microphone et, si vous l’autorisez, l’audio système de votre ordinateur, qui peut contenir les voix d’autres personnes.',
          },
          {
            title: 'Prévenir les autres participants',
            whyItMatters: 'Les conditions vous demandent d’informer les participants et d’obtenir leur consentement lorsque le droit qui s’applique à vous ou à eux l’exige ; pour les enregistrements, elles ajoutent que certaines lois, dont celle de Californie, exigent le consentement de tous les participants.',
          },
          {
            title: 'Tester d’abord la fonction de masquage',
            whyItMatters: 'L’éditeur indique que le masquage dépend du Mac et de l’application de réunion, et conseille de tester une fois avec un partage privé vers un second appareil. N’utilisez les fenêtres flottantes lors d’un entretien en direct que si l’employeur autorise l’aide de l’IA ; voir « Fenêtres masquées et règles d’entretien ».',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient du site, de la page des prix ou des conditions de l’éditeur ; aucun n’a été testé de manière indépendante.**',
        ],
        items: [
          '**Transcription gratuite.** Notes Free inclut une transcription illimitée qui, selon la page des prix, s’exécute sur votre Mac, plus une note de réunion d’IA par compte enregistrée sur le Mac.',
          '**Sous-titres en direct et notes.** Les sous-titres en direct font partie de chaque offre ; les notes d’IA avec décisions et prochaines étapes sont préparées à la fin de la réunion, et Notes payant les enregistre dans le cloud.',
          '**Fenêtres flottantes.** Sous-titres en direct, mots-clés et réponses automatiques apparaissent dans de petites fenêtres qui, selon l’éditeur, restent hors des partages d’écran sur les Mac et applis de réunion compatibles ; la fenêtre principale n’est pas masquée.',
          '**Entretiens simulés par IA.** Vous saisissez un poste et un peu de contexte, un intervieweur IA pose des questions à voix haute et Meetini indique ce qui a fonctionné et ce qui peut être amélioré ; selon l’éditeur, il ne donne pas de notes chiffrées.',
          '**Réponses automatiques.** Pour les appels en direct, l’application rédige une réponse suggérée lorsqu’elle entend une question, avec des mots-clés et des questions de suivi à côté. L’aide au code peut utiliser une fenêtre ou un écran que vous sélectionnez.',
        ],
        note: 'Mots-clés, questions de suivi, réponses automatiques et entretiens simulés consomment des minutes d’IA sans offre Career payante ; chaque compte reçoit une fois 60 minutes d’IA gratuites, et les sous-titres continuent lorsqu’elles sont épuisées. Les pages de l’éditeur indiquent l’anglais ou le chinois simplifié pour l’intervieweur et les réponses automatiques.',
      },
      privacy: {
        id: 'privacy',
        title: 'Local ou cloud : flux de données et confidentialité',
        content: [
          '**Les pages de l’éditeur s’accordent désormais sur le fait que la transcription s’exécute sur le Mac.** La politique de confidentialité, en vigueur depuis le 20 décembre 2026, indique que Meetini transcrit l’audio des réunions sur votre Mac et que cet audio n’est téléversé ni vers les serveurs de Meetini, ni vers son fournisseur d’IA, ni vers votre historique cloud, sauf pour les enregistrements que vous choisissez de synchroniser. Une sauvegarde audio chiffrée temporaire reste sur le Mac et est supprimée dès que son texte est enregistré, et dans tous les cas sous 24 heures.',
          '**Les fonctions d’IA envoient du contenu à un fournisseur non nommé.** Selon la politique, lorsque vous utilisez une fonction d’IA, le texte de réunion nécessaire, le contexte, la description de poste et le CV que vous saisissez, ainsi qu’une image de toute fenêtre ou de tout écran partagé, sont envoyés via le serveur de Meetini à « our AI provider ». Pendant un entretien simulé, l’audio du microphone est diffusé directement du Mac vers ce fournisseur. La politique ne nomme ni le fournisseur ni ses durées de conservation.',
          '**Le texte est conservé dans le cloud par défaut.** Après la connexion, la synchronisation cloud est activée par défaut : les nouvelles transcriptions se synchronisent, et les notes d’IA avec Notes payant ou Career. Le texte cloud reste jusqu’à sa suppression et peut rester récupérable jusqu’à 30 jours. La politique cite Clerk, Cloudflare, PayPal, Vercel, PostHog, Tally et Google Ads comme autres prestataires, précise que le site charge une balise Google Ads que l’application de bureau ne charge pas, et que Moonveil ne vend pas d’informations personnelles contre de l’argent. La suppression de compte en libre-service n’est pas encore disponible ; la politique demande d’écrire à l’éditeur.',
          '**Données vocales.** La politique qualifie une empreinte vocale de donnée dérivée biométrique. La reconnaissance des locuteurs s’exécute sur l’appareil, mais enregistrer ou nommer une personne synchronise son nom et son modèle vocal dérivé avec votre compte, et votre propre empreinte vocale ne se synchronise que si vous le choisissez.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit de déclarations de l’éditeur, non de résultats d’audit ; aucun code source n’est publié et PromptQuorum n’a pas inspecté le trafic réseau de l’application. Le 22 décembre 2026, PromptQuorum n’a trouvé dans la politique et les conditions ni cadre de protection des données de l’UE ou du Royaume-Uni, ni section sur les transferts internationaux, ni base juridique nommée ; les lecteurs de ces régions peuvent souhaiter interroger l’éditeur. Enregistrer des réunions peut capter la voix d’autres personnes ; ceci n’est pas un avis juridique.',
          },
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Trajet des données étape par étape',
        content: [
          '**Capture sans bot, transcription locale, IA locale et stockage local sont quatre questions distinctes, et la politique y répond de façons différentes.**',
        ],
        columns: ['Étape', 'Où (selon la politique)'],
        rows: [
          { 'Étape': 'Bot dans l’appel', 'Où (selon la politique)': 'Aucun ; écoute le son et le micro du Mac' },
          { 'Étape': 'Transcription', 'Où (selon la politique)': 'Sur le Mac' },
          { 'Étape': 'Reconnaissance des voix', 'Où (selon la politique)': 'Sur le Mac ; personnes enregistrées synchronisées' },
          { 'Étape': 'Notes et réponses d’IA', 'Où (selon la politique)': 'Texte envoyé via le serveur à un fournisseur non nommé' },
          { 'Étape': 'Audio de l’entretien simulé', 'Où (selon la politique)': 'Diffusé du Mac vers le fournisseur d’IA' },
          { 'Étape': 'Historique des transcriptions', 'Où (selon la politique)': 'Synchro cloud activée par défaut après connexion' },
        ],
        note: 'Source : politique de confidentialité en vigueur depuis le 20 décembre 2026, lue le 22 décembre 2026. Ce sont des déclarations de l’éditeur ; PromptQuorum ne les a pas vérifiées dans l’application.',
      },
      interviewUse: {
        id: 'interview-use',
        title: 'Fenêtres masquées et règles d’entretien',
        content: [
          '**Meetini se présente comme « Hidden from screen sharing ».** Le titre de la page d’accueil est « AI help on every call. Hidden from screen sharing. » Selon sa FAQ, Meetini demande à macOS de garder les fenêtres flottantes hors des partages d’écran et des enregistrements ; cela ne fonctionne que sur les Mac et applis de réunion compatibles, certaines versions récentes de macOS affichent encore les fenêtres, et la fenêtre principale n’est pas masquée.',
          '**Le blog de l’éditeur trace lui-même une limite.** Un article du blog de Meetini daté du 8 décembre 2026 affirme que « Hidden help in a live round counts as cheating » et conseille de demander au recruteur puis, si la réponse est oui, d’utiliser un tel outil ouvertement. Les conditions demandent de respecter les règles de réunion, de travail et de plateforme sur la transcription et les notes d’IA. Les règles des employeurs et des examinateurs sur l’aide de l’IA varient : vérifiez celles qui s’appliquent à vous avant d’utiliser les réponses automatiques lors d’un vrai entretien ; ceci n’est pas un avis juridique.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse-t-elle ?',
        items: [
          '**Les utilisateurs de Mac Apple Silicon** qui veulent des sous-titres et des notes sans bot dans l’appel et acceptent une offre Notes gratuite avec des fonctions d’IA payantes.',
          '**Les candidats** qui veulent des entretiens simulés pour un poste donné, en anglais ou en chinois simplifié.',
          '**Les personnes qui acceptent un traitement cloud pour les fonctions d’IA**, y compris du texte et des CV envoyés à un fournisseur d’IA non nommé.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que les sources laissent ouvert',
        items: [
          '**Quel fournisseur d’IA.** La politique n’en nomme aucun ni ne donne de durées de conservation, et PromptQuorum n’a pas pu observer le trafic réseau de l’application.',
          '**Modèle vocal et langues de transcription.** Aucune page lue ne nomme un modèle vocal ni les langues prises en charge par la transcription ; seuls l’intervieweur et les réponses automatiques sont indiqués en anglais ou chinois simplifié.',
          '**Date de sortie.** Le nom du fichier d’installation indique 0.1.18, mais aucune page ne donne de date de sortie ; la dernière mise à jour de l’application n’est donc pas datée.',
          '**Qualité et adéquation.** La précision des sous-titres, la qualité des réponses, la latence, la consommation de batterie et le maintien du masquage des fenêtres flottantes ne sont pas testés.',
          '**Usage hors ligne.** Aucune page ne dit si l’application fonctionne sans connexion ; ses fonctions d’IA envoient du contenu à un serveur.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          { 'Application': '[Anarlog](/fr/power-local-llm/anarlog-review)', 'Plateformes': 'macOS, Windows, Linux', 'Prix / licence': 'Offre gratuite / MIT', 'Différence principale': 'Bloc-notes de réunion open source sans bot ; transcription sur l’appareil avec Apple Silicon, IA locale ou cloud' },
          { 'Application': '[Meetily](/fr/power-local-llm/meetily-review)', 'Plateformes': 'Windows, macOS', 'Prix / licence': 'Community Edition gratuite / MIT', 'Différence principale': 'Preneur de notes de réunion auto-hébergé ; transcription locale, résumés via Ollama' },
          { 'Application': '[Wafflenote](/fr/power-local-llm/wafflenote-review)', 'Plateformes': 'Windows, macOS', 'Prix / licence': 'Offre gratuite / code fermé', 'Différence principale': 'Transcription et notes sur l’ordinateur par défaut ; l’offre Pro payante ajoute le cloud' },
          { 'Application': '[Perfect Memory AI](/fr/power-local-llm/perfect-memory-review)', 'Plateformes': 'Windows, macOS', 'Prix / licence': 'Offre gratuite / code fermé', 'Différence principale': 'Mémoire consultable de l’écran et des réunions ; IA locale seulement avec Ollama, LM Studio ou Jan' },
        ],
        note: 'Parmi ces outils examinés, seul Meetini décrit un entraînement aux entretiens ; vérifiez le prix, la licence et les plateformes de chaque application sur sa propre fiche.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Meetini fonctionne-t-elle hors ligne ?',
            a: 'Aucune page lue ne l’affirme. Selon la politique de confidentialité, la transcription s’exécute sur le Mac, mais les fonctions d’IA et les entretiens simulés envoient du contenu via le serveur de Meetini à son fournisseur d’IA ; ces parties exigent donc une connexion.',
          },
          {
            q: 'Puis-je supprimer mes données de réunion ?',
            a: 'Selon la politique, vous pouvez supprimer les transcriptions cloud sur votre page de compte et les données locales dans les réglages ; le texte cloud supprimé peut rester récupérable jusqu’à 30 jours, et aucune des deux actions ne supprime les données déjà envoyées au fournisseur d’IA. La suppression de compte en libre-service n’est pas encore disponible ; la politique demande d’écrire à l’éditeur.',
          },
          {
            q: 'Existe-t-il une offre gratuite ?',
            a: 'Oui. Selon la page des prix, Notes Free ne demande pas de carte et inclut une transcription illimitée et une note de réunion d’IA par compte ; chaque compte reçoit aussi une fois 60 minutes d’IA gratuites pour les entretiens simulés et d’autres fonctions d’IA.',
          },
          {
            q: 'Quelles langues Meetini prend-elle en charge ?',
            a: 'Les pages de l’éditeur sur l’entretien simulé et les réponses automatiques indiquent l’anglais ou le chinois simplifié. Aucune page lue n’indique les langues de la transcription, et les pages lues sont en anglais ; le français n’y est pas mentionné.',
          },
          {
            q: 'Meetini est-elle masquée dans tous les partages d’écran ?',
            a: 'Non, selon la FAQ de l’éditeur : le masquage fonctionne sur les Mac et applis de réunion compatibles, certaines versions récentes de macOS affichent encore les fenêtres et la fenêtre principale n’est pas masquée. L’éditeur conseille de tester d’abord avec un partage privé.',
          },
          {
            q: 'Faut-il un consentement pour utiliser Meetini dans une réunion ?',
            a: 'Les conditions demandent d’informer les participants et d’obtenir leur consentement lorsque le droit qui s’applique à l’utilisateur ou aux autres participants l’exige, et de respecter les règles du lieu de travail et de la plateforme. Capter l’audio sans bot ne supprime pas cette étape. Ceci n’est pas un avis juridique.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Meetini est une option Mac à code fermé qui associe des notes de réunion sans bot à un entraînement aux entretiens, ce que les autres applications de notes de réunion examinées ne décrivent pas. Ses pages s’accordent désormais sur une transcription exécutée sur le Mac, et une offre Notes gratuite existe. En face : des fonctions d’IA qui envoient texte et CV à un fournisseur non nommé, une synchronisation cloud activée par défaut, pas de suppression de compte sans e-mail, une version 0.1.18 non datée et des fenêtres flottantes présentées comme masquées lors du partage d’écran, alors que le blog de l’éditeur dit qu’une aide cachée pendant un entretien en direct relève de la triche. Elle convient aux utilisateurs Apple Silicon qui acceptent un traitement d’IA dans le cloud et vérifient d’abord les règles de leur employeur ou examinateur ; qui veut garder tout le contenu sur l’appareil devrait désactiver la synchronisation cloud (selon la politique, les enregistrements déjà synchronisés restent jusqu’à leur suppression et les événements d’usage partent toujours vers PostHog), laisser de côté les fonctions d’IA et demander à l’éditeur quel fournisseur reçoit le contenu.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Meetini](https://meetini.net) — description du produit, FAQ et résumé des offres, lu le 22 décembre 2026.',
          '[Prix](https://meetini.net/pricing) — offres, quota gratuit et facturation, lu le 22 décembre 2026.',
          '[Page de téléchargement](https://meetini.net/download) — plateforme et prérequis macOS ; le lien d’installation servait la version 0.1.18 dans le nom du fichier, lu le 22 décembre 2026.',
          '[Politique de confidentialité](https://meetini.net/privacy) — chemin de l’audio, fournisseur d’IA, synchronisation cloud, conservation et suppression, en vigueur depuis le 20 décembre 2026, lue le 22 décembre 2026.',
          '[Conditions d’utilisation](https://meetini.net/terms) — offres, consentement et usage acceptable, en vigueur depuis le 8 décembre 2026, lues le 22 décembre 2026.',
          '[Page de l’entretien simulé par IA](https://meetini.net/ai-mock-interview) et [page de l’entretien en direct](https://meetini.net/general-interview) — types d’entretien et anglais ou chinois simplifié, lues le 22 décembre 2026.',
          '[Blog de Meetini : Is Using AI in an Interview Cheating?](https://meetini.net/blog/is-using-ai-in-an-interview-cheating) — position de l’éditeur sur l’aide cachée et mention d’une appli Windows à venir, daté du 8 décembre 2026, lu le 22 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Anarlog](/fr/power-local-llm/anarlog-review) — un bloc-notes de réunion open source avec IA locale ou cloud au choix.',
          '[Avis sur Meetily](/fr/power-local-llm/meetily-review) — un preneur de notes de réunion auto-hébergé avec résumés locaux.',
          '[Avis sur Wafflenote](/fr/power-local-llm/wafflenote-review) — un preneur de notes de réunion qui travaille par défaut sur l’ordinateur.',
          '[Avis sur Perfect Memory AI](/fr/power-local-llm/perfect-memory-review) — mémoire consultable de l’écran et des réunions.',
          '[Outils vocaux et audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — la comparaison de la catégorie des outils de transcription.',
          '[Annuaire des logiciels de LLM local](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/meetini-review-hero-ja.webp',
    title: 'Meetini レビュー：Mac向け会議・面接アシスタント',
    seoTitle: 'Meetini レビュー：Mac向け会議・面接アシスタント',
    intro:
      'Meetiniは、[Moonveil AI Inc.](https://meetini.net)が提供するApple Silicon搭載Mac向けのクローズドソースの会議・面接アシスタントです。ライブ字幕、メモ、AI模擬面接、そして提供元が画面共有に映らないと説明するポップアウトウィンドウを備えています。無料のNotesプランで文字起こしを使え、有料プランでAI機能が加わります。2026年12月20日施行のプライバシー通知は、文字起こしはMac上で動き、AI機能は社名の明かされていないAIプロバイダーにコンテンツを送ると述べています。PromptQuorumは2026年12月22日に提供元のWebサイト、料金ページ、利用規約、プライバシー通知、ブログを読み取りましたが、実機での検証は行っていません。',
    metaDescription:
      'Meetiniのレビュー。無料のNotesプラン、有料のAI模擬面接、画面共有に映らないウィンドウを備えたMacアプリ。文字起こしはMac上、AI機能はクラウド処理です。',
    twitterDescription:
      'Meetiniのレビュー：無料・有料プラン、Macの要件、プライバシー通知でデバイス上に残るとされる範囲、面接での利用に関する提供元自身のルールを整理します。',
    audience:
      '会議メモや面接対策のツールを比較しているMacユーザーで、どこがデバイス上で動き、どこがクラウドに送られ、提供元が面接での利用について何と述べているのかを知りたい方向けの記事です。',
    readTime: '8分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Meetini レビュー',
    targetKeywords: [
      'meetini レビュー',
      'meetini.net',
      'meetini 料金',
      'meetini 無料',
      '会議 アシスタント mac apple silicon',
      'ai 模擬面接 アプリ mac',
      'ボットなし 議事録 mac',
      'meetini プライバシー',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon', 'macOS 14.2'],
    leadAnswerBlock:
      '**Meetiniは、プライバシー通知によれば、Mac上で会議を文字起こしし、ボットなしでメモを作る、Apple Silicon向けのクローズドソースのアプリです。** 同じ通知（2026年12月20日施行）は、AI機能が名前の明かされていないプロバイダーにコンテンツを送るとも述べています。',
    quickAnswerTop: {
      ja: {
        question: 'MeetiniはローカルLLMアプリですか？',
        answer:
          '自社のプライバシー通知によれば、一部のみです。2026年12月20日施行の通知は、文字起こしと話者認識はMac上で動き、会議音声はアップロードされないと述べています。AIメモ、キーワード、自動回答、模擬面接は、会議のテキスト、履歴書、音声を社名の明かされていないAIプロバイダーに送り、サインイン後はクラウド同期が既定でオンです。',
        bullets: [
          'Notes Freeには文字起こしが無制限で含まれ、料金ページによればMac上で動きます。',
          '有料のNotesはクラウド保存付きのAIメモを追加し、Careerは模擬面接を無制限にします。',
          'キーワード、フォローアップの質問、自動回答はAI分数を使います。無料枠は1アカウントにつき一度だけ60分です。',
          'トップページによれば、ポップアウトウィンドウは対応するMacと会議アプリで画面共有に映りません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Meetiniとは', anchor: 'what-is-meetini' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '使い始める手順', anchor: 'getting-started' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: 'ローカルかクラウドか：データの流れとプライバシー', anchor: 'privacy' },
      { label: '手順ごとのデータの経路', anchor: 'data-path' },
      { label: '非表示ウィンドウと面接のルール', anchor: 'interview-use' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '情報源が明らかにしていない点', anchor: 'who-should-not-use' },
      { label: '競合と代替ツール', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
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
            text: 'Meetiniは、無料の文字起こしプランと、会議メモや面接練習向けの有料AI機能を備えたクローズドソースのMacアプリです。',
          },
          {
            type: 'plain-terms',
            text: '通話にボットを参加させずにMacの音を聞き取ります。通知によれば、文字起こしはMac上に残り、AI機能はテキストをクラウドのプロバイダーに送ります。',
          },
        ],
        items: [
          'メンテナンス：インストーラーのファイル名はバージョン0.1.18を示しますが、公開されたリリース日はなく、アプリの最終更新日を特定できなかったため、停滞プロジェクトの警告は付けていません。',
          '費用：無料のNotesプラン、有料のNotesは7日ごとに4ドルから、Careerは30日ごとに74.99ドルから。請求は米ドルで、PayPal経由です。',
          '対応環境：macOS 14.2以降のApple Silicon搭載Mac。提供元のブログはWindows版が近日登場すると述べています。',
          'データ：プライバシー通知によれば、音声はMac上で文字起こしされ、AI機能は社名の明かされていないプロバイダーにコンテンツを送り、クラウド同期は既定でオンです。',
          '面接での利用：トップページはポップアウトウィンドウを「Hidden from screen sharing」として訴求する一方、提供元のブログは、ライブの面接で隠れて使う支援は不正に当たると述べています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは、2026年12月22日に読み取った提供元のWebサイト、料金ページ、利用規約、プライバシー通知、ブログに基づきます。PromptQuorumはアプリをインストールも検証もしていないため、字幕の精度、回答の質、遅延、非表示機能は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-meetini',
        title: 'Meetiniとは',
        content: [
          '**Meetiniは、ライブ会議を追い、文字起こしとメモを作り、AI面接官を相手に面接を練習するためのアプリです。** 利用規約はこのように説明しており、トップページはMeetiniがMac上で動き、会議の音とマイクを聞き取り、ボットを参加させずにZoom、Google Meet、Microsoft Teamsで使えると付け加えています。運営はMoonveil AI Inc.で、プライバシー通知にカリフォルニア州メンロパークの住所が記載されています。',
          '製品には3つの側面があります。Notesは字幕、文字起こし、会議終了後の決定事項と次のステップの要約を扱います。面接向けの機能は、キーワード、フォローアップの質問、自動回答、行動面接、コーディング、システム設計、機械学習の面接向けAI模擬面接を加えます。利用規約には、採用担当者の招待とともに14日間届くInterviewerモードの記載もあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Meetiniは、提供元のダウンロードページから入手するApple Silicon搭載Mac向けのDMGです。読み取ったページにWindows、Linux、モバイル、Web版の記載はありません。**',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          { '項目': 'macOS', '入手方法': '[ダウンロードページ](https://meetini.net/download)；Apple Silicon、macOS 14.2以降' },
          { '項目': '無料プラン', '入手方法': 'Notes Free、カード不要' },
          { '項目': '有料Notes', '入手方法': '4ドル/7日、10.99ドル/月、21ドル/3か月' },
          { '項目': 'Career', '入手方法': '74.99ドル/30日、200ドル/90日、290ドル/365日' },
          { '項目': 'Webサイト', '入手方法': '[meetini.net](https://meetini.net)' },
          { '項目': 'プライバシー通知', '入手方法': '[meetini.net/privacy](https://meetini.net/privacy)' },
          { '項目': 'ソースコード', '入手方法': '非公開' },
        ],
        note: 'レビュー対象のバージョン：0.1.18。2026年12月22日にダウンロードリンクが返したインストーラーのファイル名から取りました。読み取ったどのページにもリリース日がないため、アプリの最終アップストリーム更新日は不明で、停滞の警告は設定していません。価格は提供元が示す米ドルの金額で、PayPalでカード決済され、2026年12月22日に読み取った値を換算せずに掲載しています。読み取ったページには、税が加算されるかどうかの記載はありません。トップページのFAQには「Model 1 requires macOS 26 or later; use Model 2 on earlier versions」とありますが、モデルの説明はありません。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '使い始める手順',
        content: [
          '**以下の手順はダウンロードページ、トップページのFAQ、利用規約に基づくもので、PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'インストーラーをダウンロードして開く',
            whyItMatters: 'ダウンロードページからDMGを取得し、MeetiniをApplicationsにドラッグして開きます。ページによれば、初回はブラウザーでサインインするか無料アカウントを作成します。',
          },
          {
            title: '音声の取り込みを許可する',
            whyItMatters: '利用規約によれば、Meetiniはマイクと、許可した場合はコンピューターのシステム音声を取り込み、他の参加者の声が含まれることがあります。',
          },
          {
            title: '他の参加者に伝える',
            whyItMatters: '利用規約は、自分または相手に適用される法律が求める場合に、参加者に知らせて同意を得るよう求めています。録音については、カリフォルニア州を含む一部の法律が全参加者の同意を求めると付け加えています。',
          },
          {
            title: '先に非表示機能を試す',
            whyItMatters: '提供元は、非表示の可否はMacと会議アプリに依存すると述べ、2台目のデバイスへの非公開の共有で一度試すよう勧めています。ライブの面接でポップアウトウィンドウを使うのは、雇用主がAIの支援を認めている場合に限ってください。「非表示ウィンドウと面接のルール」を参照してください。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて提供元のWebサイト、料金ページ、利用規約に基づくもので、独立した検証は行っていません。**',
        ],
        items: [
          '**無料の文字起こし。** Notes Freeには文字起こしが無制限で含まれ、料金ページによればMac上で動きます。AI会議メモも1アカウントにつき1件、Macに保存されます。',
          '**ライブ字幕とメモ。** ライブ字幕は全プランに含まれます。決定事項と次のステップを含むAIメモは会議終了後に作成され、有料のNotesはそれをクラウドに保存します。',
          '**ポップアウトウィンドウ。** ライブ字幕、キーワード、自動回答は小さなウィンドウに表示され、提供元によれば、対応するMacと会議アプリでは画面共有に映りません。メインウィンドウは非表示になりません。',
          '**AI模擬面接。** 職種と背景を入力すると、AI面接官が音声で質問し、Meetiniが良かった点と改善点を示します。提供元によれば、点数は付きません。',
          '**自動回答。** ライブ通話では、質問を聞き取ると回答案を作成し、隣にキーワードとフォローアップの質問を表示します。コーディング支援では、選択したウィンドウや画面を使えます。',
        ],
        note: 'キーワード、フォローアップの質問、自動回答、模擬面接は、有料のCareerプランでない限りAI分数を使います。各アカウントには一度だけ60分の無料枠があり、使い切っても字幕は続きます。提供元のページは、面接官と自動回答について英語または簡体字中国語と記しています。',
      },
      privacy: {
        id: 'privacy',
        title: 'ローカルかクラウドか：データの流れとプライバシー',
        content: [
          '**提供元の各ページは、文字起こしがMac上で動くという点で一致するようになりました。** 2026年12月20日施行のプライバシー通知は、Meetiniが会議音声をMac上で文字起こしし、同期を選んだ録音を除き、会議音声はMeetiniのサーバー、AIプロバイダー、クラウド履歴にアップロードされないと述べています。暗号化された一時的な音声バックアップはMacに残り、テキストが保存されると削除され、遅くとも24時間以内に削除されます。',
          '**AI機能は社名の明かされていないプロバイダーにコンテンツを送ります。** 通知によれば、AI機能を使うと、必要な会議テキスト、入力した背景、職務記述書、履歴書、共有したウィンドウや画面の画像が、Meetiniのサーバー経由で「our AI provider」に送られます。模擬面接中は、マイクの音声がMacからそのプロバイダーに直接ストリーミングされます。通知はプロバイダー名も保持期間も示していません。',
          '**テキストは既定でクラウドに保存されます。** サインイン後はクラウド同期が既定でオンで、新しい文字起こしが同期され、有料のNotesまたはCareerではAIメモも同期されます。クラウド上のテキストは削除するまで残り、最大30日間は復元できる可能性があります。通知はClerk、Cloudflare、PayPal、Vercel、PostHog、Tally、Google Adsを他のプロバイダーとして挙げ、WebサイトはGoogle Adsのタグを読み込むがデスクトップアプリは読み込まないこと、Moonveilが個人情報を金銭目的で販売しないことを述べています。アカウントの自己削除はまだできず、通知は提供元へのメールを求めています。',
          '**音声データ。** 通知は声紋を生体由来のデータと位置づけています。話者認識はデバイス上で動きますが、人物を保存または命名すると、その名前と派生した音声テンプレートがアカウントに同期され、自分自身の声紋は選択した場合にのみ同期されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは提供元の申告であり、監査結果ではありません。ソースコードは公開されておらず、PromptQuorumはアプリの通信を調べていません。2026年12月22日の時点で、通知と利用規約にEUや英国のデータ保護の枠組み、国際移転の項目、法的根拠の記載は見つかりませんでした。これらの地域の読者は提供元に問い合わせるとよいでしょう。会議の録音には他の人の声が含まれることがあります。これは法的助言ではありません。',
          },
        ],
      },
      dataPath: {
        id: 'data-path',
        title: '手順ごとのデータの経路',
        content: [
          '**ボットなしの取り込み、ローカルの文字起こし、ローカルのAI、ローカルの保存は別々の4つの問いで、通知はそれぞれ異なる答えを示しています。**',
        ],
        columns: ['手順', '通知による処理場所'],
        rows: [
          { '手順': '通話内のボット', '通知による処理場所': 'なし。Macの音とマイクを聞き取る' },
          { '手順': '文字起こし', '通知による処理場所': 'Mac上' },
          { '手順': '話者認識', '通知による処理場所': 'Mac上。保存した人物はアカウントに同期' },
          { '手順': 'AIメモと回答', '通知による処理場所': 'サーバー経由で社名不明のプロバイダーへ送信' },
          { '手順': '模擬面接の音声', '通知による処理場所': 'MacからAIプロバイダーへストリーミング' },
          { '手順': '文字起こし履歴', '通知による処理場所': 'サインイン後はクラウド同期が既定でオン' },
        ],
        note: '情報源：2026年12月22日に読み取った、2026年12月20日施行のプライバシー通知。これらは提供元の記述であり、PromptQuorumはアプリで検証していません。',
      },
      interviewUse: {
        id: 'interview-use',
        title: '非表示ウィンドウと面接のルール',
        content: [
          '**Meetiniは「Hidden from screen sharing」を打ち出しています。** トップページの見出しは「AI help on every call. Hidden from screen sharing.」です。FAQによれば、MeetiniはmacOSにポップアウトウィンドウを画面共有と録画から外すよう求め、これは対応するMacと会議アプリでのみ機能し、新しいmacOSの一部では依然として表示され、メインウィンドウは非表示になりません。',
          '**提供元自身のブログは一線を引いています。** 2026年12月8日付のMeetiniのブログ記事は「Hidden help in a live round counts as cheating」と述べ、採用担当者に尋ね、可ならそのようなツールを公然と使うよう勧めています。利用規約は、文字起こしとAIメモ作成に関する会議、職場、プラットフォームのルールに従うよう求めています。AIの支援に関する雇用主や試験官のルールは異なるため、実際の面接で自動回答を使う前に、自分に適用されるルールを確認してください。これは法的助言ではありません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Apple Silicon搭載のMacユーザー**で、通話にボットを入れずに字幕とメモがほしく、無料のNotesと有料のAI機能という構成を受け入れられる方。',
          '**求職者**で、特定の職種向けに英語または簡体字中国語で模擬面接をしたい方。',
          '**AI機能のクラウド処理を受け入れられる方。** テキストや履歴書が社名の明かされていないAIプロバイダーに送られることを含みます。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '情報源が明らかにしていない点',
        items: [
          '**どのAIプロバイダーか。** 通知は名前も保持期間も示しておらず、PromptQuorumはアプリの通信を観察できませんでした。',
          '**音声モデルと文字起こしの対応言語。** 読み取ったどのページも音声モデル名や文字起こしの対応言語を示しておらず、英語または簡体字中国語と明記されているのは面接官と自動回答のみです。',
          '**リリース日。** インストーラーのファイル名は0.1.18を示しますが、リリース日を示すページはなく、アプリの最終更新日は不明です。',
          '**品質と適合性。** 字幕の精度、回答の質、遅延、バッテリー消費、ポップアウトウィンドウが実際に非表示のままかどうかは、検証していません。',
          '**オフライン利用。** オフラインで動くかどうかを述べたページはなく、AI機能はコンテンツをサーバーに送ります。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応環境', '価格/ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[Anarlog](/ja/power-local-llm/anarlog-review)', '対応環境': 'macOS、Windows、Linux', '価格/ライセンス': '無料プラン / MIT', '主な違い': 'オープンソースでボットなしの会議メモ。Apple Siliconでデバイス上の文字起こし、AIはローカルまたはクラウド' },
          { 'アプリ': '[Meetily](/ja/power-local-llm/meetily-review)', '対応環境': 'Windows、macOS', '価格/ライセンス': '無料のCommunity Edition / MIT', '主な違い': 'セルフホスト型の議事録ツール。ローカルで文字起こしし、要約はOllama経由' },
          { 'アプリ': '[Wafflenote](/ja/power-local-llm/wafflenote-review)', '対応環境': 'Windows、macOS', '価格/ライセンス': '無料プラン / クローズドソース', '主な違い': '文字起こしとメモは既定でコンピューター上。有料のProプランでクラウドを追加' },
          { 'アプリ': '[Perfect Memory AI](/ja/power-local-llm/perfect-memory-review)', '対応環境': 'Windows、macOS', '価格/ライセンス': '無料プラン / クローズドソース', '主な違い': '検索できる画面と会議の記憶。ローカルAIはOllama、LM Studio、Janを使う場合のみ' },
        ],
        note: 'PromptQuorumがレビューしたこれらのツールのうち、面接練習を挙げているのはMeetiniだけです。各アプリの最新の価格、ライセンス、対応環境はそれぞれの掲載ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Meetiniはオフラインで動きますか？',
            a: '読み取ったどのページにも、動くとは書かれていません。プライバシー通知は文字起こしがMac上で動くと述べていますが、AI機能と模擬面接はMeetiniのサーバー経由でAIプロバイダーにコンテンツを送るため、これらの部分には接続が必要です。',
          },
          {
            q: '会議のデータを削除できますか？',
            a: '通知によれば、クラウドの文字起こしはアカウントページで、ローカルのデータは設定から削除できます。削除したクラウド上のテキストは最大30日間復元できる可能性があり、どちらの操作もAIプロバイダーに送信済みのデータは削除しません。アカウントの自己削除はまだできず、通知は提供元へのメールを求めています。',
          },
          {
            q: '無料プランはありますか？',
            a: 'はい。料金ページによれば、Notes Freeはカード不要で、文字起こしが無制限、AI会議メモが1アカウントにつき1件含まれます。各アカウントには、模擬面接などのAI機能向けに、一度だけ60分の無料AI枠もあります。',
          },
          {
            q: 'Meetiniは日本語に対応していますか？',
            a: '提供元の模擬面接と自動回答のページは、英語または簡体字中国語と記しています。文字起こしの対応言語はどのページにも書かれておらず、読み取ったページは英語で、日本語への言及はありません。日本語で使う場合は、先に無料のNotesで確かめるのが現実的です。',
          },
          {
            q: 'Meetiniはすべての画面共有で非表示になりますか？',
            a: '提供元のFAQによれば、なりません。非表示は対応するMacと会議アプリで機能し、新しいmacOSの一部では依然として表示され、メインウィンドウは非表示になりません。提供元は、先に非公開の共有で試すよう勧めています。',
          },
          {
            q: '会議でMeetiniを使うのに同意は必要ですか？',
            a: '利用規約は、自分または他の参加者に適用される法律が求める場合に、参加者に知らせて同意を得ること、職場とプラットフォームのルールに従うことを求めています。ボットなしで音声を取り込んでも、この手順はなくなりません。これは法的助言ではありません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'Meetiniは、ボットなしの会議メモと面接練習を組み合わせたクローズドソースのMac向け選択肢で、PromptQuorumがレビューした他の会議メモアプリにはその記載がありません。提供元の各ページは文字起こしがMac上で動くという点で一致するようになり、無料のNotesプランもあります。一方で、AI機能はテキストと履歴書を社名の明かされていないプロバイダーに送り、クラウド同期は既定でオンで、メールなしにはアカウントを削除できず、バージョン0.1.18は日付が不明で、ポップアウトウィンドウは画面共有で非表示と訴求される一方、提供元のブログはライブの面接で隠れて使う支援を不正と述べています。クラウドでのAI処理を受け入れ、雇用主や試験官のルールを先に確認するApple Siliconユーザーに向いています。すべてのコンテンツをデバイス上に留めたい方は、クラウド同期をオフにし（通知によれば、既存のクラウド上の記録は削除するまで残り、利用イベントは引き続きPostHogに送られます）、AI機能を使わず、どのプロバイダーがコンテンツを受け取るのかを提供元に尋ねてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Meetini公式サイト](https://meetini.net) — 製品説明、FAQ、プランの概要。2026年12月22日に読み取った。',
          '[料金](https://meetini.net/pricing) — プラン、無料枠、請求。2026年12月22日に読み取った。',
          '[ダウンロードページ](https://meetini.net/download) — 対応環境とmacOSの要件。インストーラーのリンクはファイル名にバージョン0.1.18を示していた。2026年12月22日に読み取った。',
          '[プライバシー通知](https://meetini.net/privacy) — 音声の経路、AIプロバイダー、クラウド同期、保持と削除。2026年12月20日施行、2026年12月22日に読み取った。',
          '[利用規約](https://meetini.net/terms) — プラン、同意、許容される利用。2026年12月8日施行、2026年12月22日に読み取った。',
          '[AI模擬面接のページ](https://meetini.net/ai-mock-interview)と[ライブ面接のページ](https://meetini.net/general-interview) — 面接の種類と英語または簡体字中国語。2026年12月22日に読み取った。',
          '[Meetiniブログ：Is Using AI in an Interview Cheating?](https://meetini.net/blog/is-using-ai-in-an-interview-cheating) — 隠れた支援に対する提供元の立場とWindows版が近日登場するという記述。2026年12月8日付、2026年12月22日に読み取った。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Anarlogレビュー](/ja/power-local-llm/anarlog-review) — ローカルAIとクラウドAIを選べるオープンソースの会議メモ。',
          '[Meetilyレビュー](/ja/power-local-llm/meetily-review) — ローカルで要約するセルフホスト型の議事録ツール。',
          '[Wafflenoteレビュー](/ja/power-local-llm/wafflenote-review) — 既定でコンピューター上で動く議事録ツール。',
          '[Perfect Memory AIレビュー](/ja/power-local-llm/perfect-memory-review) — 検索できる画面と会議の記憶。',
          '[音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 文字起こしツールのカテゴリ比較。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/meetini-review-hero-pt.webp',
    title: 'Análise do Meetini: assistente de reuniões e entrevistas para Mac',
    seoTitle: 'Análise do Meetini: reuniões e entrevistas no Mac',
    intro:
      'O Meetini é um assistente de reuniões e entrevistas de código fechado para Macs com Apple Silicon, da [Moonveil AI Inc.](https://meetini.net), com legendas ao vivo, notas, entrevistas simuladas com IA e janelas flutuantes que, segundo o fabricante, ficam fora do compartilhamento de tela. Um plano Notes gratuito cobre a transcrição; os planos pagos acrescentam recursos de IA. O aviso de privacidade, em vigor desde 20 de dezembro de 2026, diz que a transcrição roda no Mac, enquanto os recursos de IA enviam conteúdo a um provedor de IA sem nome. O PromptQuorum leu o site, a página de preços, os termos, o aviso de privacidade e o blog do fabricante em 22 de dezembro de 2026 e não testou o app na prática.',
    metaDescription:
      'Análise do Meetini: app para Mac com plano Notes gratuito, entrevistas simuladas com IA e janelas ocultas. Transcrição no Mac; a IA usa a nuvem.',
    twitterDescription:
      'Análise do Meetini: planos gratuito e pago, requisitos do Mac, o que o aviso de privacidade diz que fica no dispositivo e o que o fabricante diz sobre o uso em entrevistas.',
    audience:
      'Usuários de Mac que comparam ferramentas de notas de reuniões e entrevistas e precisam saber o que roda no dispositivo, o que chega a um serviço na nuvem e o que o fabricante diz sobre o uso em entrevistas.',
    readTime: '8 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do Meetini',
    targetKeywords: [
      'análise meetini',
      'meetini.net',
      'meetini preço',
      'meetini grátis',
      'assistente de reuniões mac apple silicon',
      'entrevista simulada ia mac',
      'notas de reunião sem bot mac',
      'meetini privacidade',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon', 'macOS 14.2'],
    leadAnswerBlock:
      '**O Meetini é um app de código fechado para Mac com Apple Silicon que, segundo o aviso de privacidade, transcreve reuniões no Mac, escreve notas sem bot e acrescenta IA paga para entrevistas.** O aviso diz também que a IA envia conteúdo a um provedor sem nome.',
    quickAnswerTop: {
      pt: {
        question: 'O Meetini é um app com LLM local?',
        answer:
          'Em parte, segundo o próprio aviso de privacidade. O aviso, em vigor desde 20 de dezembro de 2026, diz que a transcrição e o reconhecimento de falantes rodam no Mac e que o áudio das reuniões não é enviado. Notas de IA, termos-chave, respostas automáticas e entrevistas simuladas enviam texto da reunião, currículos ou áudio a um provedor de IA sem nome, e a sincronização na nuvem vem ativada por padrão após o login.',
        bullets: [
          'O Notes Free inclui transcrição ilimitada que, segundo a página de preços, roda no seu Mac.',
          'O Notes pago acrescenta notas de IA com armazenamento na nuvem; o Career acrescenta entrevistas simuladas ilimitadas.',
          'Termos-chave, perguntas de acompanhamento e respostas automáticas usam minutos de IA: 60 grátis, uma vez por conta.',
          'Segundo a página inicial, as janelas flutuantes ficam ocultas no compartilhamento de tela em Macs e apps de reunião compatíveis.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Meetini?', anchor: 'what-is-meetini' },
      { label: 'Onde conseguir', anchor: 'get-it' },
      { label: 'Primeiros passos', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Local ou nuvem: fluxo de dados e privacidade', anchor: 'privacy' },
      { label: 'Caminho dos dados passo a passo', anchor: 'data-path' },
      { label: 'Janelas ocultas e regras de entrevista', anchor: 'interview-use' },
      { label: 'Para quem é', anchor: 'who-should-use' },
      { label: 'O que as fontes deixam em aberto', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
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
            text: 'O Meetini é um app de código fechado para Mac com um plano gratuito de transcrição e recursos pagos de IA para notas de reuniões e prática de entrevistas.',
          },
          {
            type: 'plain-terms',
            text: 'Ele escuta o som do seu Mac sem bot na chamada; segundo o aviso, a transcrição fica no Mac, enquanto os recursos de IA enviam texto a um provedor na nuvem.',
          },
        ],
        items: [
          'Manutenção: o nome do arquivo do instalador mostra a versão 0.1.18, mas não há data de lançamento publicada; por isso a última atualização do app não pôde ser datada e nenhum aviso de projeto parado se aplica.',
          'Custo: um plano Notes gratuito; Notes pago a partir de US$ 4 a cada 7 dias; Career a partir de US$ 74,99 a cada 30 dias; cobrança em dólares americanos via PayPal.',
          'Plataformas: Macs com Apple Silicon e macOS 14.2 ou posterior; o blog do fabricante diz que um app para Windows chegará em breve.',
          'Dados: segundo o aviso de privacidade, o áudio é transcrito no Mac; os recursos de IA enviam conteúdo a um provedor sem nome; a sincronização na nuvem vem ativada por padrão.',
          'Uso em entrevistas: a página inicial anuncia as janelas flutuantes como “Hidden from screen sharing”, enquanto o blog do fabricante diz que ajuda oculta numa rodada ao vivo conta como trapaça.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site, na página de preços, nos termos, no aviso de privacidade e no blog do fabricante, lidos em 22 de dezembro de 2026. O PromptQuorum não instalou nem testou o app, então precisão das legendas, qualidade das respostas, latência e o recurso de ocultação não são avaliados.',
          },
        ],
      },
      overview: {
        id: 'what-is-meetini',
        title: 'O que é o Meetini?',
        content: [
          '**O Meetini ajuda você a acompanhar reuniões ao vivo, gerar transcrições e notas e praticar entrevistas com um entrevistador de IA.** É assim que seus termos de uso o descrevem; a página inicial acrescenta que o Meetini roda no seu Mac, escuta o som da reunião e o seu microfone e funciona com Zoom, Google Meet e Microsoft Teams sem que um bot entre na chamada. A operadora é a Moonveil AI Inc., que informa um endereço em Menlo Park, Califórnia, no aviso de privacidade.',
          'O produto tem três lados. As notas cobrem legendas, transcrições e, depois que a reunião termina, um resumo com decisões e próximos passos. O lado de entrevistas acrescenta termos-chave, perguntas de acompanhamento, respostas automáticas e entrevistas simuladas com IA para rodadas comportamentais, de programação, de design de sistemas e de aprendizado de máquina. Os termos também mencionam um modo Interviewer que chega por 14 dias com convites de recrutadores.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde conseguir',
        content: [
          '**O Meetini é um DMG para Macs com Apple Silicon, disponível na página de download do fabricante; as páginas lidas não listam versão para Windows, Linux, celular ou web.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          { 'Opção': 'macOS', 'Como obter': '[Página de download](https://meetini.net/download); Apple Silicon, macOS 14.2 ou posterior' },
          { 'Opção': 'Plano gratuito', 'Como obter': 'Notes Free, sem cartão' },
          { 'Opção': 'Notes pago', 'Como obter': 'US$ 4 / 7 dias, US$ 10,99 / mês, US$ 21 / 3 meses' },
          { 'Opção': 'Career', 'Como obter': 'US$ 74,99 / 30 dias, US$ 200 / 90 dias, US$ 290 / 365 dias' },
          { 'Opção': 'Site', 'Como obter': '[meetini.net](https://meetini.net)' },
          { 'Opção': 'Aviso de privacidade', 'Como obter': '[meetini.net/privacy](https://meetini.net/privacy)' },
          { 'Opção': 'Código-fonte', 'Como obter': 'Não publicado' },
        ],
        note: 'Versão analisada: 0.1.18, tirada do nome de arquivo do instalador que o link de download serviu em 22 de dezembro de 2026; nenhuma página lida informa a data de lançamento, então a última atualização do app é desconhecida e nenhum aviso de abandono foi definido. Os preços são os valores em dólares americanos do fabricante, pagos com cartão via PayPal, lidos em 22 de dezembro de 2026 e não convertidos; as páginas lidas não informam se há impostos adicionais. O FAQ da página inicial acrescenta que “Model 1 requires macOS 26 or later; use Model 2 on earlier versions”, sem explicar os modelos.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Primeiros passos',
        content: [
          '**Estes passos vêm da página de download, do FAQ da página inicial e dos termos de uso; o PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Baixar e abrir o instalador',
            whyItMatters: 'Baixe o DMG na página de download, arraste o Meetini para Aplicativos e abra-o; segundo a página, na primeira vez você entra ou cria uma conta gratuita no navegador.',
          },
          {
            title: 'Permitir a captura de áudio',
            whyItMatters: 'Segundo os termos, o Meetini captura seu microfone e, se você permitir, o áudio do sistema do seu computador, que pode incluir a voz de outras pessoas.',
          },
          {
            title: 'Avisar os outros participantes',
            whyItMatters: 'Os termos pedem que você informe os participantes e obtenha consentimento quando a lei aplicável a você ou a eles exigir; para gravações, acrescentam que algumas leis, inclusive a da Califórnia, exigem o consentimento de todos os participantes.',
          },
          {
            title: 'Testar antes o recurso de ocultação',
            whyItMatters: 'O fabricante diz que a ocultação depende do Mac e do app de reunião e aconselha testar uma vez com um compartilhamento privado para um segundo dispositivo. Use as janelas flutuantes numa entrevista ao vivo só se o empregador permitir ajuda de IA; veja “Janelas ocultas e regras de entrevista”.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site, da página de preços ou dos termos do fabricante; nenhum foi testado de forma independente.**',
        ],
        items: [
          '**Transcrição gratuita.** O Notes Free inclui transcrição ilimitada que, segundo a página de preços, roda no seu Mac, além de uma nota de reunião de IA por conta salva no Mac.',
          '**Legendas ao vivo e notas.** As legendas ao vivo fazem parte de todos os planos; as notas de IA com decisões e próximos passos são preparadas depois que a reunião termina, e o Notes pago as salva na nuvem.',
          '**Janelas flutuantes.** Legendas ao vivo, termos-chave e respostas automáticas aparecem em janelas pequenas que, segundo o fabricante, ficam fora do compartilhamento de tela em Macs e apps de reunião compatíveis; a janela principal não é ocultada.',
          '**Entrevistas simuladas com IA.** Você informa um cargo e algum contexto, um entrevistador de IA faz perguntas em voz alta e o Meetini mostra o que funcionou e o que melhorar; segundo o fabricante, não há notas.',
          '**Respostas automáticas.** Em chamadas ao vivo, o app redige uma resposta sugerida quando ouve uma pergunta, com termos-chave e perguntas de acompanhamento ao lado. A ajuda de programação pode usar uma janela ou tela que você selecionar.',
        ],
        note: 'Termos-chave, perguntas de acompanhamento, respostas automáticas e entrevistas simuladas usam minutos de IA, a menos que você tenha um plano Career pago; cada conta recebe 60 minutos de IA grátis uma vez, e as legendas continuam quando eles acabam. As páginas do fabricante indicam inglês ou chinês simplificado para o entrevistador e as respostas automáticas.',
      },
      privacy: {
        id: 'privacy',
        title: 'Local ou nuvem: fluxo de dados e privacidade',
        content: [
          '**As páginas do fabricante agora concordam que a transcrição roda no Mac.** O aviso de privacidade, em vigor desde 20 de dezembro de 2026, diz que o Meetini transcreve o áudio das reuniões no seu Mac e que esse áudio não é enviado aos servidores do Meetini, ao provedor de IA nem ao seu histórico na nuvem, exceto as gravações que você escolher sincronizar. Um backup de áudio criptografado e temporário fica no Mac e é apagado assim que o texto é salvo, e em todo caso em 24 horas.',
          '**Os recursos de IA enviam conteúdo a um provedor sem nome.** Segundo o aviso, quando você usa um recurso de IA, o texto da reunião de que ele precisa, o contexto, a descrição da vaga e o currículo que você informa e uma imagem de qualquer janela ou tela que você compartilhar são enviados, pelo servidor do Meetini, ao “our AI provider”. Durante uma entrevista simulada, o áudio do microfone segue direto do Mac para esse provedor. O aviso não nomeia o provedor nem seus prazos de retenção.',
          '**O texto fica na nuvem por padrão.** Depois do login, a sincronização na nuvem vem ativada por padrão: as novas transcrições são sincronizadas, e as notas de IA também no Notes pago ou no Career. O texto na nuvem permanece até você apagá-lo e pode continuar recuperável por até 30 dias. O aviso cita Clerk, Cloudflare, PayPal, Vercel, PostHog, Tally e Google Ads como outros provedores, diz que o site carrega uma tag do Google Ads que o app de desktop não carrega e que a Moonveil não vende informações pessoais por dinheiro. A exclusão da conta pelo próprio usuário ainda não está disponível; o aviso pede que você escreva ao fabricante.',
          '**Dados de voz.** O aviso trata uma impressão de voz como dado de origem biométrica. O reconhecimento de falantes roda no dispositivo, mas salvar ou nomear uma pessoa sincroniza o nome e o modelo de voz derivado com a sua conta, e a sua própria impressão de voz só é sincronizada se você escolher.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante, não resultados de auditoria; o código-fonte não é publicado e o PromptQuorum não inspecionou o tráfego de rede do app. Em 22 de dezembro de 2026, o PromptQuorum não encontrou no aviso nem nos termos nenhum marco de proteção de dados da UE ou do Reino Unido, seção de transferência internacional ou base legal citada; leitores dessas regiões podem querer perguntar ao fabricante. Gravar reuniões pode captar a voz de outras pessoas; isto não é aconselhamento jurídico.',
          },
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Caminho dos dados passo a passo',
        content: [
          '**Captura sem bot, transcrição local, IA local e armazenamento local são quatro perguntas distintas, e o aviso responde a cada uma de forma diferente.**',
        ],
        columns: ['Etapa', 'Onde, segundo o aviso'],
        rows: [
          { 'Etapa': 'Bot na chamada', 'Onde, segundo o aviso': 'Nenhum; escuta o som e o microfone do Mac' },
          { 'Etapa': 'Transcrição', 'Onde, segundo o aviso': 'No Mac' },
          { 'Etapa': 'Reconhecimento de falantes', 'Onde, segundo o aviso': 'No Mac; pessoas salvas sincronizam com a conta' },
          { 'Etapa': 'Notas e respostas de IA', 'Onde, segundo o aviso': 'Texto enviado pelo servidor a um provedor sem nome' },
          { 'Etapa': 'Áudio da entrevista simulada', 'Onde, segundo o aviso': 'Segue do Mac para o provedor de IA' },
          { 'Etapa': 'Histórico de transcrições', 'Onde, segundo o aviso': 'Sincronização na nuvem ativa após o login' },
        ],
        note: 'Fonte: aviso de privacidade em vigor desde 20 de dezembro de 2026, lido em 22 de dezembro de 2026. São declarações do fabricante; o PromptQuorum não as verificou no app.',
      },
      interviewUse: {
        id: 'interview-use',
        title: 'Janelas ocultas e regras de entrevista',
        content: [
          '**O Meetini se anuncia como “Hidden from screen sharing”.** O título da página inicial diz “AI help on every call. Hidden from screen sharing.” O FAQ diz que o Meetini pede ao macOS que mantenha as janelas flutuantes fora do compartilhamento de tela e das gravações, que isso só funciona em Macs e apps de reunião compatíveis, que algumas versões mais novas do macOS ainda mostram as janelas e que a janela principal não é ocultada.',
          '**O próprio blog do fabricante traça um limite.** Uma postagem do blog do Meetini de 8 de dezembro de 2026 diz “Hidden help in a live round counts as cheating” e aconselha perguntar ao recrutador e, se a resposta for sim, usar uma ferramenta assim abertamente. Os termos pedem que os usuários sigam as regras de reunião, de trabalho e de plataforma sobre transcrição e notas de IA. As regras de empregadores e examinadores sobre ajuda de IA variam; confira as que se aplicam a você antes de usar respostas automáticas numa entrevista real; isto não é aconselhamento jurídico.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Usuários de Mac com Apple Silicon** que querem legendas e notas sem bot na chamada e aceitam um plano Notes gratuito com recursos pagos de IA.',
          '**Candidatos a vagas** que querem entrevistas simuladas para um cargo específico em inglês ou chinês simplificado.',
          '**Pessoas que aceitam o processamento na nuvem para os recursos de IA**, incluindo texto e currículos enviados a um provedor de IA sem nome.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que as fontes deixam em aberto',
        items: [
          '**Qual provedor de IA.** O aviso não nomeia nenhum nem dá prazos de retenção, e o PromptQuorum não pôde observar o tráfego de rede do app.',
          '**Modelo de voz e idiomas de transcrição.** Nenhuma página lida nomeia um modelo de voz nem os idiomas que a transcrição aceita; só o entrevistador e as respostas automáticas constam como inglês ou chinês simplificado.',
          '**Data de lançamento.** O nome do arquivo do instalador mostra 0.1.18, mas nenhuma página informa a data de lançamento, então a última atualização do app é desconhecida.',
          '**Qualidade e adequação.** Precisão das legendas, qualidade das respostas, latência, consumo de bateria e se as janelas flutuantes continuam ocultas não foram testados.',
          '**Uso offline.** Nenhuma página diz se o app funciona sem conexão; seus recursos de IA enviam conteúdo a um servidor.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[Anarlog](/pt/power-local-llm/anarlog-review)', 'Plataformas': 'macOS, Windows, Linux', 'Preço / licença': 'Plano gratuito / MIT', 'Diferença principal': 'Bloco de notas de reuniões de código aberto e sem bot; transcrição no dispositivo com Apple Silicon, IA local ou na nuvem' },
          { 'App': '[Meetily](/pt/power-local-llm/meetily-review)', 'Plataformas': 'Windows, macOS', 'Preço / licença': 'Community Edition gratuita / MIT', 'Diferença principal': 'Anotador de reuniões auto-hospedado; transcrição local, resumos via Ollama' },
          { 'App': '[Wafflenote](/pt/power-local-llm/wafflenote-review)', 'Plataformas': 'Windows, macOS', 'Preço / licença': 'Plano gratuito / código fechado', 'Diferença principal': 'Transcrição e notas no computador por padrão; o plano Pro pago acrescenta a nuvem' },
          { 'App': '[Perfect Memory AI](/pt/power-local-llm/perfect-memory-review)', 'Plataformas': 'Windows, macOS', 'Preço / licença': 'Plano gratuito / código fechado', 'Diferença principal': 'Memória pesquisável de tela e reuniões; IA local só com Ollama, LM Studio ou Jan' },
        ],
        note: 'Entre estas ferramentas analisadas, só o Meetini descreve prática de entrevistas; confirme o preço, a licença e as plataformas de cada app na própria ficha.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Meetini funciona offline?',
            a: 'Nenhuma página lida diz que funciona. Segundo o aviso de privacidade, a transcrição roda no Mac, mas os recursos de IA e as entrevistas simuladas enviam conteúdo pelo servidor do Meetini ao provedor de IA, então essas partes precisam de conexão.',
          },
          {
            q: 'Posso apagar meus dados de reuniões?',
            a: 'Segundo o aviso, você pode apagar as transcrições na nuvem na página da sua conta e os dados locais nas configurações; o texto apagado na nuvem pode continuar recuperável por até 30 dias, e nenhuma das ações apaga dados já enviados ao provedor de IA. A exclusão da conta pelo próprio usuário ainda não está disponível; o aviso pede que você escreva ao fabricante.',
          },
          {
            q: 'Existe um plano gratuito?',
            a: 'Sim. Segundo a página de preços, o Notes Free não pede cartão e inclui transcrição ilimitada e uma nota de reunião de IA por conta; cada conta também recebe, uma vez, 60 minutos de IA grátis para entrevistas simuladas e outros recursos de IA.',
          },
          {
            q: 'Quais idiomas o Meetini aceita?',
            a: 'As páginas do fabricante sobre entrevista simulada e respostas automáticas indicam inglês ou chinês simplificado. Nenhuma página lida informa os idiomas da transcrição, e as páginas lidas estão em inglês; o português não é mencionado.',
          },
          {
            q: 'O Meetini fica oculto em todo compartilhamento de tela?',
            a: 'Não, segundo o FAQ do fabricante: a ocultação funciona em Macs e apps de reunião compatíveis, algumas versões mais novas do macOS ainda mostram as janelas e a janela principal não é ocultada. O fabricante aconselha testar antes com um compartilhamento privado.',
          },
          {
            q: 'Preciso de consentimento para usar o Meetini numa reunião?',
            a: 'Os termos pedem que os usuários informem os participantes e obtenham consentimento quando a lei aplicável a eles ou aos outros participantes exigir, e que sigam as regras do local de trabalho e da plataforma. Captar áudio sem bot não elimina essa etapa. Isto não é aconselhamento jurídico.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'O Meetini é uma opção de código fechado para Mac que combina notas de reuniões sem bot com prática de entrevistas, algo que os outros apps de notas de reuniões analisados não descrevem. Suas páginas agora concordam que a transcrição roda no Mac, e existe um plano Notes gratuito. Em contrapartida, há recursos de IA que enviam texto e currículos a um provedor sem nome, sincronização na nuvem ativada por padrão, nenhuma forma de apagar a conta sem e-mail, uma versão 0.1.18 sem data e janelas flutuantes anunciadas como ocultas no compartilhamento de tela, enquanto o blog do fabricante diz que ajuda oculta numa rodada de entrevista ao vivo conta como trapaça. Serve a usuários de Apple Silicon que aceitam o processamento de IA na nuvem e conferem antes as regras do empregador ou do examinador; quem precisa manter todo o conteúdo no dispositivo deve desativar a sincronização na nuvem (segundo o aviso, os registros já enviados permanecem até serem apagados e os eventos de uso continuam indo para o PostHog), evitar os recursos de IA e perguntar ao fabricante qual provedor recebe o conteúdo.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Meetini](https://meetini.net) — descrição do produto, FAQ e resumo dos planos, lido em 22 de dezembro de 2026.',
          '[Preços](https://meetini.net/pricing) — planos, franquia gratuita e cobrança, lido em 22 de dezembro de 2026.',
          '[Página de download](https://meetini.net/download) — plataforma e requisito de macOS; o link do instalador serviu a versão 0.1.18 no nome do arquivo, lido em 22 de dezembro de 2026.',
          '[Aviso de privacidade](https://meetini.net/privacy) — caminho do áudio, provedor de IA, sincronização na nuvem, retenção e exclusão, em vigor desde 20 de dezembro de 2026, lido em 22 de dezembro de 2026.',
          '[Termos de uso](https://meetini.net/terms) — planos, consentimento e uso aceitável, em vigor desde 8 de dezembro de 2026, lidos em 22 de dezembro de 2026.',
          '[Página da entrevista simulada com IA](https://meetini.net/ai-mock-interview) e [página da entrevista ao vivo](https://meetini.net/general-interview) — tipos de entrevista e inglês ou chinês simplificado, lidas em 22 de dezembro de 2026.',
          '[Blog do Meetini: Is Using AI in an Interview Cheating?](https://meetini.net/blog/is-using-ai-in-an-interview-cheating) — posição do fabricante sobre ajuda oculta e a nota de que um app para Windows chegará em breve, de 8 de dezembro de 2026, lido em 22 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Anarlog](/pt/power-local-llm/anarlog-review) — um bloco de notas de reuniões de código aberto com escolha entre IA local ou na nuvem.',
          '[Análise do Meetily](/pt/power-local-llm/meetily-review) — um anotador de reuniões auto-hospedado com resumos locais.',
          '[Análise do Wafflenote](/pt/power-local-llm/wafflenote-review) — um anotador de reuniões que trabalha no computador por padrão.',
          '[Análise do Perfect Memory AI](/pt/power-local-llm/perfect-memory-review) — memória pesquisável de tela e reuniões.',
          '[Ferramentas de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — a comparação da categoria de ferramentas de transcrição.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/meetini-review-hero-ar.webp',
    title: 'مراجعة Meetini: مساعد اجتماعات ومقابلات لجهاز Mac',
    seoTitle: 'مراجعة Meetini: مساعد الاجتماعات والمقابلات على Mac',
    intro:
      'Meetini مساعد اجتماعات ومقابلات مغلق المصدر لأجهزة Mac بمعالج Apple Silicon من [Moonveil AI Inc.](https://meetini.net)، يقدّم ترجمة فورية نصية وملاحظات ومقابلات تجريبية بالذكاء الاصطناعي ونوافذ منبثقة تقول الشركة إنها لا تظهر في مشاركة الشاشة. تغطي خطة Notes المجانية النسخ النصي، وتضيف الخطط المدفوعة ميزات الذكاء الاصطناعي. يقول إشعار الخصوصية، السارية صيغته منذ 20 ديسمبر 2026، إن النسخ النصي يعمل على جهاز Mac بينما ترسل ميزات الذكاء الاصطناعي المحتوى إلى مزوّد ذكاء اصطناعي غير مسمّى. قرأ PromptQuorum موقع الشركة وصفحة الأسعار والشروط وإشعار الخصوصية والمدونة في 22 ديسمبر 2026، ولم يجرّب التطبيق عمليًا.',
    metaDescription:
      'مراجعة Meetini: تطبيق Mac بخطة Notes مجانية ومقابلات تجريبية بالذكاء الاصطناعي ونوافذ مخفية. النسخ النصي على Mac والذكاء الاصطناعي عبر السحابة.',
    twitterDescription:
      'مراجعة Meetini: الخطط المجانية والمدفوعة ومتطلبات Mac وما يقول إشعار الخصوصية إنه يبقى على الجهاز وما تقوله الشركة عن استخدامه في المقابلات.',
    audience:
      'مستخدمو Mac الذين يقارنون أدوات ملاحظات الاجتماعات والمقابلات ويريدون معرفة ما يعمل على الجهاز وما يصل إلى خدمة سحابية وما تقوله الشركة عن الاستخدام في المقابلات.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Meetini',
    targetKeywords: [
      'مراجعة meetini',
      'meetini.net',
      'سعر meetini',
      'meetini مجاني',
      'مساعد اجتماعات mac apple silicon',
      'مقابلة تجريبية بالذكاء الاصطناعي mac',
      'ملاحظات اجتماعات بدون بوت mac',
      'خصوصية meetini',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon', 'macOS 14.2'],
    leadAnswerBlock:
      '**Meetini تطبيق مغلق المصدر لأجهزة Mac بمعالج Apple Silicon ينسخ الاجتماعات نصيًا على الجهاز، بحسب إشعار الخصوصية، ويكتب الملاحظات دون بوت في المكالمة ويضيف ميزات مدفوعة للمقابلات بالذكاء الاصطناعي.** ويضيف الإشعار، السارية صيغته منذ 20 ديسمبر 2026، أن ميزات الذكاء الاصطناعي ترسل المحتوى إلى مزوّد غير مسمّى.',
    quickAnswerTop: {
      ar: {
        question: 'هل Meetini تطبيق بنموذج لغوي محلي؟',
        answer:
          'جزئيًا، بحسب إشعار الخصوصية الخاص به. يقول الإشعار، السارية صيغته منذ 20 ديسمبر 2026، إن النسخ النصي والتعرّف على المتحدثين يعملان على جهاز Mac وإن صوت الاجتماعات لا يُرفع. أما ملاحظات الذكاء الاصطناعي والمصطلحات الرئيسية والإجابات التلقائية والمقابلات التجريبية فترسل نص الاجتماع أو السير الذاتية أو الصوت إلى مزوّد ذكاء اصطناعي غير مسمّى، والمزامنة السحابية مفعّلة افتراضيًا بعد تسجيل الدخول.',
        bullets: [
          'تتضمن Notes Free نسخًا نصيًا غير محدود تقول صفحة الأسعار إنه يعمل على جهاز Mac.',
          'تضيف Notes المدفوعة ملاحظات الذكاء الاصطناعي مع الحفظ السحابي، وتضيف Career مقابلات تجريبية غير محدودة.',
          'تستهلك المصطلحات الرئيسية وأسئلة المتابعة والإجابات التلقائية دقائق الذكاء الاصطناعي: 60 دقيقة مجانًا مرة واحدة لكل حساب.',
          'تقول الصفحة الرئيسية إن النوافذ المنبثقة مخفية عن مشاركة الشاشة على أجهزة Mac وتطبيقات الاجتماعات المدعومة.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'ما هو Meetini؟', anchor: 'what-is-meetini' },
      { label: 'طريقة الحصول عليه', anchor: 'get-it' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات المؤكدة من المصادر', anchor: 'key-features' },
      { label: 'محلي أم سحابي: تدفق البيانات والخصوصية', anchor: 'privacy' },
      { label: 'مسار البيانات خطوة بخطوة', anchor: 'data-path' },
      { label: 'النوافذ المخفية وقواعد المقابلات', anchor: 'interview-use' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما تتركه المصادر مفتوحًا', anchor: 'who-should-not-use' },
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
            text: 'Meetini تطبيق Mac مغلق المصدر بخطة نسخ نصي مجانية وميزات ذكاء اصطناعي مدفوعة لملاحظات الاجتماعات والتدرّب على المقابلات.',
          },
          {
            type: 'plain-terms',
            text: 'يستمع إلى صوت جهاز Mac دون بوت في المكالمة؛ وبحسب إشعاره يبقى النسخ النصي على Mac بينما ترسل ميزات الذكاء الاصطناعي النص إلى مزوّد سحابي.',
          },
        ],
        items: [
          'الصيانة: يُظهر اسم ملف المثبّت الإصدار 0.1.18، لكن لا يوجد تاريخ إصدار منشور، لذلك تعذّر تحديد تاريخ آخر تحديث للتطبيق ولا ينطبق تحذير المشروع المتوقف.',
          'التكلفة: خطة Notes مجانية؛ وNotes المدفوعة بدءًا من 4 دولارات كل 7 أيام؛ وCareer بدءًا من 74.99 دولارًا كل 30 يومًا؛ والفوترة بالدولار الأمريكي عبر PayPal.',
          'المنصات: أجهزة Mac بمعالج Apple Silicon وmacOS 14.2 أو أحدث؛ وتقول مدونة الشركة إن تطبيق Windows قادم قريبًا.',
          'البيانات: بحسب إشعار الخصوصية يُنسخ الصوت نصيًا على Mac؛ وترسل ميزات الذكاء الاصطناعي المحتوى إلى مزوّد غير مسمّى؛ والمزامنة السحابية مفعّلة افتراضيًا.',
          'الاستخدام في المقابلات: تسوّق الصفحة الرئيسية النوافذ المنبثقة بعبارة “Hidden from screen sharing”، بينما تقول مدونة الشركة إن المساعدة الخفية في جولة مباشرة تُعدّ غشًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى موقع الشركة وصفحة الأسعار والشروط وإشعار الخصوصية والمدونة، وقد قُرئت في 22 ديسمبر 2026. لم يثبّت PromptQuorum التطبيق ولم يجرّبه، لذلك لا تُقيَّم دقة الترجمة النصية الفورية وجودة الإجابات وزمن الاستجابة وميزة الإخفاء.',
          },
        ],
      },
      overview: {
        id: 'what-is-meetini',
        title: 'ما هو Meetini؟',
        content: [
          '**يساعدك Meetini على متابعة الاجتماعات المباشرة وإنتاج النصوص والملاحظات والتدرّب على المقابلات مع محاور بالذكاء الاصطناعي.** هكذا تصفه شروط الاستخدام؛ وتضيف الصفحة الرئيسية أنه يعمل على جهاز Mac ويستمع إلى صوت الاجتماع وميكروفونك ويعمل مع Zoom وGoogle Meet وMicrosoft Teams دون انضمام بوت. الجهة المشغّلة هي Moonveil AI Inc.، وتذكر في إشعار الخصوصية عنوانًا في مينلو بارك بولاية كاليفورنيا.',
          'للمنتج ثلاثة جوانب. تغطي Notes الترجمة النصية الفورية والنصوص، وبعد انتهاء الاجتماع ملخصًا بالقرارات والخطوات التالية. ويضيف جانب المقابلات المصطلحات الرئيسية وأسئلة المتابعة والإجابات التلقائية ومقابلات تجريبية بالذكاء الاصطناعي لجولات السلوك والبرمجة وتصميم الأنظمة والتعلّم الآلي. وتذكر الشروط أيضًا وضع Interviewer الذي يصل لمدة 14 يومًا مع دعوات القائمين على التوظيف.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**Meetini ملف DMG لأجهزة Mac بمعالج Apple Silicon من صفحة التنزيل لدى الشركة؛ ولا تذكر الصفحات المقروءة إصدارًا لـ Windows أو Linux أو الجوال أو الويب.**',
        ],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          { 'الخيار': 'macOS', 'طريقة الحصول': '[صفحة التنزيل](https://meetini.net/download)؛ Apple Silicon وmacOS 14.2+' },
          { 'الخيار': 'الخطة المجانية', 'طريقة الحصول': 'Notes Free دون بطاقة' },
          { 'الخيار': 'Notes المدفوعة', 'طريقة الحصول': '$4 / 7 أيام، $10.99 / شهر، $21 / 3 أشهر' },
          { 'الخيار': 'Career', 'طريقة الحصول': '$74.99 / 30 يومًا، $200 / 90 يومًا، $290 / سنة' },
          { 'الخيار': 'الموقع', 'طريقة الحصول': '[meetini.net](https://meetini.net)' },
          { 'الخيار': 'إشعار الخصوصية', 'طريقة الحصول': '[meetini.net/privacy](https://meetini.net/privacy)' },
          { 'الخيار': 'الشيفرة المصدرية', 'طريقة الحصول': 'غير منشورة' },
        ],
        note: 'الإصدار محل المراجعة: 0.1.18، مأخوذ من اسم ملف المثبّت الذي قدّمه رابط التنزيل في 22 ديسمبر 2026؛ لا تذكر أي صفحة مقروءة تاريخ إصدار، لذلك فإن آخر تحديث للتطبيق غير مؤرَّخ ولم يُضبط أي تحذير بالتوقف. الأسعار هي أرقام الشركة بالدولار الأمريكي، تُدفع بالبطاقة عبر PayPal، وقُرئت في 22 ديسمبر 2026 ولم تُحوَّل؛ ولا تذكر الصفحات المقروءة ما إذا كانت الضرائب تُضاف. وتضيف الأسئلة الشائعة في الصفحة الرئيسية أن “Model 1 requires macOS 26 or later; use Model 2 on earlier versions” دون شرح النموذجين.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**تأتي هذه الخطوات من صفحة التنزيل والأسئلة الشائعة في الصفحة الرئيسية وشروط الاستخدام؛ ولم ينفّذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'نزّل المثبّت وافتحه',
            whyItMatters: 'نزّل ملف DMG من صفحة التنزيل واسحب Meetini إلى Applications ثم افتحه؛ وبحسب الصفحة تسجّل الدخول أو تنشئ حسابًا مجانيًا في المتصفح عند أول مرة.',
          },
          {
            title: 'اسمح بالتقاط الصوت',
            whyItMatters: 'بحسب الشروط يلتقط Meetini ميكروفونك، وإن سمحت صوت النظام في حاسوبك، وقد يتضمن ذلك أصوات أشخاص آخرين.',
          },
          {
            title: 'أخبر المشاركين الآخرين',
            whyItMatters: 'تطلب الشروط إبلاغ المشاركين والحصول على موافقتهم حيث يقتضي القانون المنطبق عليك أو عليهم ذلك؛ وتضيف بخصوص التسجيلات أن بعض القوانين، ومنها قانون كاليفورنيا، تشترط موافقة جميع المشاركين.',
          },
          {
            title: 'اختبر ميزة الإخفاء أولًا',
            whyItMatters: 'تقول الشركة إن الإخفاء يعتمد على جهاز Mac وتطبيق الاجتماع، وتنصح بالاختبار مرة واحدة بمشاركة خاصة إلى جهاز ثانٍ. لا تستخدم النوافذ المنبثقة في مقابلة مباشرة إلا إذا كان صاحب العمل يسمح بمساعدة الذكاء الاصطناعي؛ راجع «النوافذ المخفية وقواعد المقابلات».',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات المؤكدة من المصادر',
        content: [
          '**كل بند أدناه مصدره موقع الشركة أو صفحة الأسعار أو الشروط؛ ولم يُختبر أي منها بصورة مستقلة.**',
        ],
        items: [
          '**نسخ نصي مجاني.** تتضمن Notes Free نسخًا نصيًا غير محدود تقول صفحة الأسعار إنه يعمل على جهاز Mac، إضافة إلى ملاحظة اجتماع واحدة بالذكاء الاصطناعي لكل حساب تُحفظ على Mac.',
          '**ترجمة فورية وملاحظات.** الترجمة النصية الفورية جزء من كل الخطط؛ وتُجهَّز ملاحظات الذكاء الاصطناعي بالقرارات والخطوات التالية بعد انتهاء الاجتماع، وتحفظها Notes المدفوعة في السحابة.',
          '**النوافذ المنبثقة.** تظهر الترجمة الفورية والمصطلحات الرئيسية والإجابات التلقائية في نوافذ صغيرة تقول الشركة إنها تبقى خارج مشاركة الشاشة على أجهزة Mac وتطبيقات الاجتماعات المدعومة؛ أما النافذة الرئيسية فلا تُخفى.',
          '**مقابلات تجريبية بالذكاء الاصطناعي.** تُدخل المنصب وبعض الخلفية، ويطرح محاور بالذكاء الاصطناعي الأسئلة بصوت مسموع، ويعرض Meetini ما نجح وما يحتاج إلى تحسين؛ وتقول الشركة إنه لا يمنح درجات.',
          '**إجابات تلقائية.** في المكالمات المباشرة يصيغ التطبيق إجابة مقترحة عندما يسمع سؤالًا، مع المصطلحات الرئيسية وأسئلة المتابعة بجانبها. ويمكن لمساعدة البرمجة استخدام نافذة أو شاشة تحددها.',
        ],
        note: 'تستهلك المصطلحات الرئيسية وأسئلة المتابعة والإجابات التلقائية والمقابلات التجريبية دقائق الذكاء الاصطناعي ما لم تكن لديك خطة Career مدفوعة؛ يحصل كل حساب على 60 دقيقة ذكاء اصطناعي مجانية مرة واحدة، وتستمر الترجمة الفورية عند نفادها. وتذكر صفحات الشركة الإنجليزية أو الصينية المبسّطة للمحاور وللإجابات التلقائية.',
      },
      privacy: {
        id: 'privacy',
        title: 'محلي أم سحابي: تدفق البيانات والخصوصية',
        content: [
          '**تتفق صفحات الشركة الآن على أن النسخ النصي يعمل على جهاز Mac.** يقول إشعار الخصوصية، السارية صيغته منذ 20 ديسمبر 2026، إن Meetini ينسخ صوت الاجتماعات نصيًا على جهازك وإن هذا الصوت لا يُرفع إلى خوادم Meetini ولا إلى مزوّد الذكاء الاصطناعي ولا إلى سجلك السحابي، باستثناء التسجيلات التي تختار مزامنتها. وتبقى نسخة احتياطية صوتية مشفّرة مؤقتة على Mac وتُحذف بمجرد حفظ نصها، وفي كل الأحوال خلال 24 ساعة.',
          '**ترسل ميزات الذكاء الاصطناعي المحتوى إلى مزوّد غير مسمّى.** بحسب الإشعار، عند استخدام ميزة ذكاء اصطناعي يُرسَل نص الاجتماع الذي تحتاجه والخلفية والوصف الوظيفي والسيرة الذاتية التي تُدخلها وصورة لأي نافذة أو شاشة تشاركها عبر خادم Meetini إلى “our AI provider”. وأثناء المقابلة التجريبية يُبثّ صوت الميكروفون مباشرة من Mac إلى ذلك المزوّد. ولا يسمّي الإشعار المزوّد ولا مدد الاحتفاظ لديه.',
          '**يُحفظ النص في السحابة افتراضيًا.** بعد تسجيل الدخول تكون المزامنة السحابية مفعّلة افتراضيًا: تُزامَن النصوص الجديدة، وتُزامَن ملاحظات الذكاء الاصطناعي في Notes المدفوعة أو Career. ويبقى النص السحابي حتى تحذفه وقد يظل قابلًا للاسترداد لمدة تصل إلى 30 يومًا. ويذكر الإشعار Clerk وCloudflare وPayPal وVercel وPostHog وTally وGoogle Ads مزوّدين آخرين، ويقول إن الموقع يحمّل وسم Google Ads لا يحمّله تطبيق سطح المكتب، وإن Moonveil لا تبيع المعلومات الشخصية مقابل المال. حذف الحساب بنفسك غير متاح بعد؛ ويطلب الإشعار مراسلة الشركة.',
          '**بيانات الصوت.** يصف الإشعار بصمة الصوت بأنها بيانات مشتقة من القياسات الحيوية. يعمل التعرّف على المتحدثين على الجهاز، لكن حفظ شخص أو تسميته يزامن اسمه وقالب صوته المشتق مع حسابك، ولا تُزامَن بصمة صوتك أنت إلا إذا اخترت ذلك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه إقرارات من الشركة وليست نتائج تدقيق؛ لا تُنشر الشيفرة المصدرية ولم يفحص PromptQuorum حركة الشبكة للتطبيق. ولم يجد PromptQuorum في 22 ديسمبر 2026 في الإشعار أو الشروط أي إطار لحماية البيانات في الاتحاد الأوروبي أو المملكة المتحدة، ولا قسمًا للنقل الدولي، ولا أساسًا قانونيًا مذكورًا؛ فقد يرغب القراء في تلك المناطق في سؤال الشركة. قد يلتقط تسجيل الاجتماعات أصوات أشخاص آخرين؛ وهذا ليس استشارة قانونية.',
          },
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'مسار البيانات خطوة بخطوة',
        content: [
          '**الالتقاط دون بوت والنسخ النصي المحلي والذكاء الاصطناعي المحلي والتخزين المحلي أربعة أسئلة منفصلة، ويجيب الإشعار عن كل منها بشكل مختلف.**',
        ],
        columns: ['الخطوة', 'أين، بحسب الإشعار'],
        rows: [
          { 'الخطوة': 'بوت في المكالمة', 'أين، بحسب الإشعار': 'لا يوجد؛ يستمع إلى صوت Mac والميكروفون' },
          { 'الخطوة': 'النسخ النصي', 'أين، بحسب الإشعار': 'على Mac' },
          { 'الخطوة': 'التعرّف على المتحدثين', 'أين، بحسب الإشعار': 'على Mac؛ الأشخاص المحفوظون يُزامَنون مع الحساب' },
          { 'الخطوة': 'ملاحظات وإجابات الذكاء الاصطناعي', 'أين، بحسب الإشعار': 'نص يُرسَل عبر الخادم إلى مزوّد غير مسمّى' },
          { 'الخطوة': 'صوت المقابلة التجريبية', 'أين، بحسب الإشعار': 'يُبثّ من Mac إلى مزوّد الذكاء الاصطناعي' },
          { 'الخطوة': 'سجل النصوص', 'أين، بحسب الإشعار': 'المزامنة السحابية مفعّلة بعد تسجيل الدخول' },
        ],
        note: 'المصدر: إشعار الخصوصية السارية صيغته منذ 20 ديسمبر 2026، قُرئ في 22 ديسمبر 2026. هذه أقوال الشركة؛ ولم يتحقق منها PromptQuorum داخل التطبيق.',
      },
      interviewUse: {
        id: 'interview-use',
        title: 'النوافذ المخفية وقواعد المقابلات',
        content: [
          '**يسوّق Meetini نفسه بعبارة “Hidden from screen sharing”.** عنوان الصفحة الرئيسية هو “AI help on every call. Hidden from screen sharing.” وتقول أسئلتها الشائعة إن Meetini يطلب من macOS إبقاء النوافذ المنبثقة خارج مشاركة الشاشة والتسجيلات، وإن هذا لا يعمل إلا على أجهزة Mac وتطبيقات الاجتماعات المدعومة، وإن بعض إصدارات macOS الأحدث ما زالت تُظهر النوافذ، وإن النافذة الرئيسية لا تُخفى.',
          '**مدونة الشركة نفسها ترسم حدًّا.** تقول تدوينة في مدونة Meetini بتاريخ 8 ديسمبر 2026 “Hidden help in a live round counts as cheating” وتنصح بسؤال القائم على التوظيف، وإن كانت الإجابة نعم فباستخدام أداة كهذه علنًا. وتطلب الشروط من المستخدمين اتباع قواعد الاجتماعات والعمل والمنصات بشأن النسخ النصي وتدوين الملاحظات بالذكاء الاصطناعي. تختلف قواعد أصحاب العمل والممتحنين بشأن مساعدة الذكاء الاصطناعي، فتحقق من القواعد المنطبقة عليك قبل استخدام الإجابات التلقائية في مقابلة حقيقية؛ وهذا ليس استشارة قانونية.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Mac بمعالج Apple Silicon** الذين يريدون ترجمة نصية فورية وملاحظات دون بوت في المكالمة ويقبلون خطة Notes مجانية مع ميزات ذكاء اصطناعي مدفوعة.',
          '**الباحثون عن عمل** الذين يريدون مقابلات تجريبية لمنصب محدد بالإنجليزية أو الصينية المبسّطة.',
          '**من يقبلون المعالجة السحابية لميزات الذكاء الاصطناعي**، بما في ذلك النصوص والسير الذاتية المرسلة إلى مزوّد ذكاء اصطناعي غير مسمّى.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما تتركه المصادر مفتوحًا',
        items: [
          '**أي مزوّد للذكاء الاصطناعي.** لا يسمّي الإشعار أحدًا ولا يذكر مدد الاحتفاظ، ولم يستطع PromptQuorum ملاحظة حركة الشبكة للتطبيق.',
          '**نموذج الكلام ولغات النسخ النصي.** لا تسمّي أي صفحة مقروءة نموذج كلام ولا اللغات التي يدعمها النسخ النصي؛ والمذكور بالإنجليزية أو الصينية المبسّطة هو المحاور والإجابات التلقائية فقط.',
          '**تاريخ الإصدار.** يُظهر اسم ملف المثبّت 0.1.18، لكن لا تذكر أي صفحة تاريخ إصدار، فآخر تحديث للتطبيق غير مؤرَّخ.',
          '**الجودة والملاءمة.** لم تُختبر دقة الترجمة النصية الفورية وجودة الإجابات وزمن الاستجابة واستهلاك البطارية وهل تبقى النوافذ المنبثقة مخفية.',
          '**الاستخدام دون اتصال.** لا تقول أي صفحة هل يعمل التطبيق دون اتصال؛ وترسل ميزاته الذكية المحتوى إلى خادم.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          { 'التطبيق': '[Anarlog](/ar/power-local-llm/anarlog-review)', 'المنصات': 'macOS وWindows وLinux', 'السعر / الترخيص': 'خطة مجانية / MIT', 'الفرق الرئيسي': 'دفتر ملاحظات اجتماعات مفتوح المصدر ودون بوت؛ نسخ نصي على الجهاز مع Apple Silicon وذكاء اصطناعي محلي أو سحابي' },
          { 'التطبيق': '[Meetily](/ar/power-local-llm/meetily-review)', 'المنصات': 'Windows وmacOS', 'السعر / الترخيص': 'Community Edition مجانية / MIT', 'الفرق الرئيسي': 'مدوّن اجتماعات ذاتي الاستضافة؛ نسخ نصي محلي وملخصات عبر Ollama' },
          { 'التطبيق': '[Wafflenote](/ar/power-local-llm/wafflenote-review)', 'المنصات': 'Windows وmacOS', 'السعر / الترخيص': 'خطة مجانية / مغلق المصدر', 'الفرق الرئيسي': 'نسخ نصي وملاحظات على الحاسوب افتراضيًا؛ وخطة Pro المدفوعة تضيف السحابة' },
          { 'التطبيق': '[Perfect Memory AI](/ar/power-local-llm/perfect-memory-review)', 'المنصات': 'Windows وmacOS', 'السعر / الترخيص': 'خطة مجانية / مغلق المصدر', 'الفرق الرئيسي': 'ذاكرة قابلة للبحث للشاشة والاجتماعات؛ ذكاء اصطناعي محلي فقط مع Ollama أو LM Studio أو Jan' },
        ],
        note: 'من بين هذه الأدوات التي راجعها PromptQuorum، لا يصف أيٌّ منها التدرّب على المقابلات سوى Meetini؛ تأكد من السعر الحالي والترخيص والمنصات لكل تطبيق في صفحته الخاصة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Meetini دون اتصال؟',
            a: 'لا تقول أي صفحة مقروءة إنه يعمل. يقول إشعار الخصوصية إن النسخ النصي يعمل على Mac، لكن ميزات الذكاء الاصطناعي والمقابلات التجريبية ترسل المحتوى عبر خادم Meetini إلى مزوّد الذكاء الاصطناعي، فتحتاج هذه الأجزاء إلى اتصال.',
          },
          {
            q: 'هل يمكنني حذف بيانات اجتماعاتي؟',
            a: 'يقول الإشعار إنك تستطيع حذف النصوص السحابية من صفحة حسابك والبيانات المحلية من الإعدادات؛ وقد يبقى النص السحابي المحذوف قابلًا للاسترداد لمدة تصل إلى 30 يومًا، ولا يحذف أيٌّ من الإجراءين البيانات المرسلة أصلًا إلى مزوّد الذكاء الاصطناعي. حذف الحساب بنفسك غير متاح بعد؛ ويطلب الإشعار مراسلة الشركة.',
          },
          {
            q: 'هل توجد خطة مجانية؟',
            a: 'نعم. بحسب صفحة الأسعار لا تحتاج Notes Free إلى بطاقة وتتضمن نسخًا نصيًا غير محدود وملاحظة اجتماع واحدة بالذكاء الاصطناعي لكل حساب؛ كما يحصل كل حساب مرة واحدة على 60 دقيقة ذكاء اصطناعي مجانية للمقابلات التجريبية وميزات الذكاء الاصطناعي الأخرى.',
          },
          {
            q: 'ما اللغات التي يدعمها Meetini؟',
            a: 'تذكر صفحات الشركة عن المقابلة التجريبية والإجابات التلقائية الإنجليزية أو الصينية المبسّطة. ولا تذكر أي صفحة مقروءة لغات النسخ النصي، والصفحات المقروءة بالإنجليزية؛ ولا تُذكر العربية.',
          },
          {
            q: 'هل يكون Meetini مخفيًا في كل مشاركة للشاشة؟',
            a: 'لا، بحسب الأسئلة الشائعة لدى الشركة: يعمل الإخفاء على أجهزة Mac وتطبيقات الاجتماعات المدعومة، وبعض إصدارات macOS الأحدث ما زالت تُظهر النوافذ، والنافذة الرئيسية لا تُخفى. وتنصح الشركة بالاختبار أولًا بمشاركة خاصة.',
          },
          {
            q: 'هل أحتاج إلى موافقة لاستخدام Meetini في اجتماع؟',
            a: 'تطلب الشروط من المستخدمين إبلاغ المشاركين والحصول على موافقتهم حيث يقتضي القانون المنطبق عليهم أو على المشاركين الآخرين ذلك، واتباع قواعد مكان العمل والمنصة. والتقاط الصوت دون بوت لا يلغي هذه الخطوة. وهذا ليس استشارة قانونية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'Meetini خيار مغلق المصدر لأجهزة Mac يجمع بين ملاحظات الاجتماعات دون بوت والتدرّب على المقابلات، وهو ما لا تصفه تطبيقات ملاحظات الاجتماعات الأخرى التي راجعها PromptQuorum. وتتفق صفحاته الآن على أن النسخ النصي يعمل على Mac، وتوجد خطة Notes مجانية. في المقابل هناك ميزات ذكاء اصطناعي ترسل النصوص والسير الذاتية إلى مزوّد غير مسمّى، ومزامنة سحابية مفعّلة افتراضيًا، ولا سبيل لحذف الحساب دون بريد إلكتروني، وإصدار 0.1.18 غير مؤرَّخ، ونوافذ منبثقة تُسوَّق على أنها مخفية عن مشاركة الشاشة بينما تقول مدونة الشركة إن المساعدة الخفية في جولة مقابلة مباشرة تُعدّ غشًا. يناسب مستخدمي Apple Silicon الذين يقبلون معالجة الذكاء الاصطناعي في السحابة ويتحققون أولًا من قواعد صاحب العمل أو الممتحن؛ ومن يحتاج إلى إبقاء كل المحتوى على الجهاز فعليه تعطيل المزامنة السحابية (بحسب الإشعار تبقى السجلات السحابية الموجودة حتى تحذفها وتستمر أحداث الاستخدام في الذهاب إلى PostHog) وتجنّب ميزات الذكاء الاصطناعي وسؤال الشركة عن المزوّد الذي يتلقى المحتوى.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Meetini](https://meetini.net) — وصف المنتج والأسئلة الشائعة وملخص الخطط، قُرئ في 22 ديسمبر 2026.',
          '[الأسعار](https://meetini.net/pricing) — الخطط والحصة المجانية والفوترة، قُرئت في 22 ديسمبر 2026.',
          '[صفحة التنزيل](https://meetini.net/download) — المنصة ومتطلب macOS؛ وقدّم رابط المثبّت الإصدار 0.1.18 في اسم الملف، قُرئت في 22 ديسمبر 2026.',
          '[إشعار الخصوصية](https://meetini.net/privacy) — مسار الصوت ومزوّد الذكاء الاصطناعي والمزامنة السحابية والاحتفاظ والحذف، ساري منذ 20 ديسمبر 2026، قُرئ في 22 ديسمبر 2026.',
          '[شروط الاستخدام](https://meetini.net/terms) — الخطط والموافقة والاستخدام المقبول، سارية منذ 8 ديسمبر 2026، قُرئت في 22 ديسمبر 2026.',
          '[صفحة المقابلة التجريبية بالذكاء الاصطناعي](https://meetini.net/ai-mock-interview) و[صفحة المقابلة المباشرة](https://meetini.net/general-interview) — أنواع المقابلات والإنجليزية أو الصينية المبسّطة، قُرئتا في 22 ديسمبر 2026.',
          '[مدونة Meetini: Is Using AI in an Interview Cheating?](https://meetini.net/blog/is-using-ai-in-an-interview-cheating) — موقف الشركة من المساعدة الخفية وملاحظة أن تطبيق Windows قادم قريبًا، بتاريخ 8 ديسمبر 2026، قُرئت في 22 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Anarlog](/ar/power-local-llm/anarlog-review) — دفتر ملاحظات اجتماعات مفتوح المصدر مع خيار الذكاء الاصطناعي المحلي أو السحابي.',
          '[مراجعة Meetily](/ar/power-local-llm/meetily-review) — مدوّن اجتماعات ذاتي الاستضافة بملخصات محلية.',
          '[مراجعة Wafflenote](/ar/power-local-llm/wafflenote-review) — مدوّن اجتماعات يعمل على الحاسوب افتراضيًا.',
          '[مراجعة Perfect Memory AI](/ar/power-local-llm/perfect-memory-review) — ذاكرة قابلة للبحث للشاشة والاجتماعات.',
          '[مقارنة أدوات الصوت والكلام](/ar/power-local-llm/local-llm-voice-audio-compared) — مقارنة فئة أدوات النسخ النصي.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/meetini-review-hero-zh.webp',
    title: 'Meetini 点评：Mac 会议与面试助手',
    seoTitle: 'Meetini 点评：Mac 会议与面试助手的方案与隐私',
    intro:
      'Meetini 是 [Moonveil AI Inc.](https://meetini.net) 推出的闭源会议与面试助手，面向搭载 Apple Silicon 的 Mac，提供实时字幕、笔记、AI 模拟面试，以及开发方称不会出现在屏幕共享中的弹出窗口。免费的 Notes 方案覆盖转写，付费方案增加 AI 功能。其隐私声明（2026 年 12 月 20 日起生效）称，转写在 Mac 上运行，AI 功能则把内容发送给一家未具名的 AI 服务商。PromptQuorum 于 2026 年 12 月 22 日读取了开发方的官网、定价页、条款、隐私声明和博客，未对该应用做实机测试。',
    metaDescription:
      'Meetini 点评：Mac 应用，含免费 Notes 方案、付费 AI 模拟面试和隐藏的弹出窗口。转写在 Mac 上运行，AI 功能使用云端服务商。',
    twitterDescription:
      'Meetini 点评：免费与付费方案、Mac 要求、隐私声明称留在设备上的内容，以及开发方自己对面试场景使用的说明。',
    audience:
      '正在比较会议笔记与面试工具的 Mac 用户，想知道哪些部分在设备上运行、哪些会到达云服务，以及开发方对面试场景使用怎么说。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Meetini 点评',
    targetKeywords: [
      'meetini 点评',
      'meetini.net',
      'meetini 价格',
      'meetini 免费',
      '会议助手 mac apple silicon',
      'ai 模拟面试 mac',
      '无机器人 会议笔记 mac',
      'meetini 隐私',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon', 'macOS 14.2'],
    leadAnswerBlock:
      '**据其隐私声明，Meetini 是面向 Apple Silicon Mac 的闭源应用，在 Mac 上转写会议，无需机器人即可生成笔记。** 该声明（2026 年 12 月 20 日起生效）还称，AI 功能会把内容发送给一家未具名的服务商。',
    quickAnswerTop: {
      zh: {
        question: 'Meetini 是本地 LLM 应用吗？',
        answer:
          '据其自身的隐私声明，只是一部分。该声明（2026 年 12 月 20 日起生效）称，转写和说话人识别在 Mac 上运行，会议音频不会上传。AI 笔记、关键词、自动回答和模拟面试会把会议文本、简历或音频发送给一家未具名的 AI 服务商，登录后云同步默认开启。',
        bullets: [
          'Notes Free 含无限转写，定价页称其在你的 Mac 上运行。',
          '付费 Notes 增加带云端保存的 AI 笔记；Career 增加无限 AI 模拟面试。',
          '关键词、追问和自动回答会消耗 AI 分钟：每个账号一次性赠送 60 分钟。',
          '官网称，在受支持的 Mac 和会议应用上，弹出窗口不会出现在屏幕共享中。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'Meetini 是什么？', anchor: 'what-is-meetini' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '来源已证实的功能', anchor: 'key-features' },
      { label: '本地还是云端：数据流向与隐私', anchor: 'privacy' },
      { label: '数据路径逐步说明', anchor: 'data-path' },
      { label: '隐藏窗口与面试规则', anchor: 'interview-use' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: '来源未说明的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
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
            text: 'Meetini 是闭源的 Mac 应用，提供免费转写方案，以及用于会议笔记和面试练习的付费 AI 功能。',
          },
          {
            type: 'plain-terms',
            text: '它无需机器人加入通话，直接收听 Mac 的声音；据其声明，转写留在 Mac 上，而 AI 功能会把文本发送给云端服务商。',
          },
        ],
        items: [
          '维护情况：安装包文件名显示版本为 0.1.18，但未公布发布日期，因此无法确定该应用的最近更新日期，也不适用停更警告。',
          '费用：免费的 Notes 方案；付费 Notes 每 7 天 $4 起；Career 每 30 天 $74.99 起；以美元计费，经 PayPal 支付。',
          '平台：搭载 Apple Silicon、运行 macOS 14.2 或更高版本的 Mac；开发方博客称 Windows 版即将推出。',
          '数据：据隐私声明，音频在 Mac 上转写；AI 功能把内容发送给一家未具名的服务商；云同步默认开启。',
          '面试场景：官网把弹出窗口宣传为“Hidden from screen sharing”，而开发方博客称，在现场面试环节中隐藏式的帮助属于作弊。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本点评基于 2026 年 12 月 22 日读取的开发方官网、定价页、条款、隐私声明和博客。PromptQuorum 没有安装或测试该应用，因此不评估字幕准确度、回答质量、延迟和隐藏功能。',
          },
        ],
      },
      overview: {
        id: 'what-is-meetini',
        title: 'Meetini 是什么？',
        content: [
          '**Meetini 帮助你跟进实时会议、生成转写和笔记，并与 AI 面试官练习面试。** 其使用条款是这样描述的；官网补充说，Meetini 在你的 Mac 上运行，收听会议声音和你的麦克风，可配合 Zoom、Google Meet 和 Microsoft Teams 使用，无需机器人加入。运营方是 Moonveil AI Inc.，其隐私声明列出了加利福尼亚州门洛帕克的地址。',
          '该产品有三个方面。Notes 涵盖字幕、转写，以及会议结束后包含决定和后续步骤的摘要。面试方面增加关键词、追问、自动回答，以及面向行为面试、编程、系统设计和机器学习环节的 AI 模拟面试。条款还提到一个 Interviewer 模式，随招聘方邀请提供 14 天。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Meetini 是面向 Apple Silicon Mac 的 DMG 安装包，从开发方的下载页获取；已读取的页面未列出 Windows、Linux、移动端或网页版。**',
        ],
        columns: ['选项', '获取方式'],
        rows: [
          { '选项': 'macOS', '获取方式': '[下载页](https://meetini.net/download)；Apple Silicon，macOS 14.2 或更高' },
          { '选项': '免费方案', '获取方式': 'Notes Free，无需银行卡' },
          { '选项': '付费 Notes', '获取方式': '$4 / 7 天，$10.99 / 月，$21 / 3 个月' },
          { '选项': 'Career', '获取方式': '$74.99 / 30 天，$200 / 90 天，$290 / 365 天' },
          { '选项': '官网', '获取方式': '[meetini.net](https://meetini.net)' },
          { '选项': '隐私声明', '获取方式': '[meetini.net/privacy](https://meetini.net/privacy)' },
          { '选项': '源代码', '获取方式': '未公开' },
        ],
        note: '点评的版本：0.1.18，取自 2026 年 12 月 22 日下载链接返回的安装包文件名；已读取的页面均未给出发布日期，因此该应用的最近上游更新日期不明，未设置停更警告。价格是开发方以美元标示的金额，经 PayPal 刷卡支付，读取于 2026 年 12 月 22 日，未做换算；已读取的页面未说明是否另加税费。官网常见问题还提到“Model 1 requires macOS 26 or later; use Model 2 on earlier versions”，但未解释这两个模型。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**以下步骤来自下载页、官网常见问题和使用条款；PromptQuorum 没有实际执行。**',
        ],
        numberedItems: [
          {
            title: '下载并打开安装包',
            whyItMatters: '从下载页获取 DMG，把 Meetini 拖进“应用程序”并打开；据该页面，首次使用时需在浏览器中登录或创建免费账号。',
          },
          {
            title: '允许音频采集',
            whyItMatters: '条款称，Meetini 会采集你的麦克风，并在你允许时采集电脑的系统音频，其中可能包含他人的声音。',
          },
          {
            title: '告知其他参与者',
            whyItMatters: '条款要求在适用于你或对方的法律有规定时，告知参与者并取得同意；对于录音，条款补充说，包括加利福尼亚州在内的一些法律要求所有参与者同意。',
          },
          {
            title: '先测试隐藏功能',
            whyItMatters: '开发方称，隐藏效果取决于 Mac 和会议应用，建议先用私下共享到第二台设备测试一次。仅在雇主允许 AI 辅助时，才在现场面试中使用弹出窗口；参见“隐藏窗口与面试规则”。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**下面每一项都来自开发方的官网、定价页或条款；均未经独立测试。**',
        ],
        items: [
          '**免费转写。** Notes Free 含无限转写，定价页称其在你的 Mac 上运行，另含每个账号一条保存在 Mac 上的 AI 会议笔记。',
          '**实时字幕与笔记。** 实时字幕包含在所有方案中；含决定和后续步骤的 AI 笔记在会议结束后生成，付费 Notes 会将其保存到云端。',
          '**弹出窗口。** 实时字幕、关键词和自动回答显示在小窗口中，开发方称在受支持的 Mac 和会议应用上这些窗口不会出现在屏幕共享里；主窗口不会被隐藏。',
          '**AI 模拟面试。** 你输入职位和一些背景，AI 面试官口头提问，Meetini 显示哪些回答有效、哪些需要改进；开发方称不打分。',
          '**自动回答。** 在实时通话中，应用听到问题时会起草一个建议回答，旁边显示关键词和追问。编码辅助可使用你选择的窗口或屏幕。',
        ],
        note: '除非你有付费的 Career 方案，关键词、追问、自动回答和模拟面试会消耗 AI 分钟；每个账号一次性获得 60 分钟免费 AI 时长，用完后字幕仍会继续。开发方的页面称面试官和自动回答使用英语或简体中文。',
      },
      privacy: {
        id: 'privacy',
        title: '本地还是云端：数据流向与隐私',
        content: [
          '**开发方的各页面现在一致表示，转写在 Mac 上运行。** 隐私声明（2026 年 12 月 20 日起生效）称，Meetini 在你的 Mac 上转写会议音频，除你选择同步的录音外，会议音频不会上传到 Meetini 的服务器、其 AI 服务商或你的云端历史记录。一份加密的临时音频备份保留在 Mac 上，文本保存后即删除，无论如何不超过 24 小时。',
          '**AI 功能会把内容发送给一家未具名的服务商。** 声明称，当你使用 AI 功能时，所需的会议文本、你输入的背景、职位描述和简历，以及你共享的任何窗口或屏幕的图像，会经 Meetini 的服务器发送给“our AI provider”。模拟面试期间，麦克风音频直接从 Mac 流式传输给该服务商。声明既未指明服务商，也未给出其保留期限。',
          '**文本默认保存在云端。** 登录后云同步默认开启：新的转写会同步，在付费 Notes 或 Career 上 AI 笔记也会同步。云端文本保留到你删除为止，之后最多 30 天内可能仍可恢复。声明列出 Clerk、Cloudflare、PayPal、Vercel、PostHog、Tally 和 Google Ads 作为其他服务商，称网站会加载 Google Ads 标签而桌面应用不会，并称 Moonveil 不会为金钱而出售个人信息。账号自助删除尚不可用；声明要求你给开发方发邮件。',
          '**声音数据。** 声明把声纹称为源自生物特征的数据。说话人识别在设备上运行，但保存或命名某个人会把其姓名和派生的声音模板同步到你的账号，而你自己的声纹仅在你选择时才同步。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发方的声明，不是审计结果；源代码未公开，PromptQuorum 也没有检查该应用的网络流量。2026 年 12 月 22 日，PromptQuorum 在声明和条款中没有找到欧盟或英国的数据保护框架、国际传输章节或所列的法律依据，这些地区的读者可能需要向开发方询问。录制会议可能录下他人的声音；这不构成法律建议。',
          },
        ],
      },
      dataPath: {
        id: 'data-path',
        title: '数据路径逐步说明',
        content: [
          '**无机器人采集、本地转写、本地 AI 和本地存储是四个不同的问题，声明对它们的回答各不相同。**',
        ],
        columns: ['步骤', '据声明，在哪里'],
        rows: [
          { '步骤': '通话中的机器人', '据声明，在哪里': '无；收听 Mac 的声音和麦克风' },
          { '步骤': '转写', '据声明，在哪里': '在 Mac 上' },
          { '步骤': '说话人识别', '据声明，在哪里': '在 Mac 上；已保存的人员同步到账号' },
          { '步骤': 'AI 笔记与回答', '据声明，在哪里': '文本经服务器发送给未具名服务商' },
          { '步骤': '模拟面试音频', '据声明，在哪里': '从 Mac 流式传给 AI 服务商' },
          { '步骤': '转写历史', '据声明，在哪里': '登录后默认开启云同步' },
        ],
        note: '来源：2026 年 12 月 20 日起生效的隐私声明，读取于 2026 年 12 月 22 日。这些是开发方的说法；PromptQuorum 没有在应用中验证。',
      },
      interviewUse: {
        id: 'interview-use',
        title: '隐藏窗口与面试规则',
        content: [
          '**Meetini 把自己宣传为“Hidden from screen sharing”。** 官网标题是“AI help on every call. Hidden from screen sharing.”其常见问题称，Meetini 会请求 macOS 让弹出窗口不出现在屏幕共享和录制中，这仅在受支持的 Mac 和会议应用上有效，部分较新的 macOS 版本仍会显示这些窗口，主窗口不会被隐藏。',
          '**开发方自己的博客划了一条线。** Meetini 博客 2026 年 12 月 8 日的一篇文章称“Hidden help in a live round counts as cheating”，并建议先询问招聘方，如果答案是可以，就公开使用这类工具。条款要求用户遵守会议、工作场所和平台关于转写与 AI 笔记的规则。雇主和考官对 AI 帮助的规定各不相同，在真实面试中使用自动回答之前，请先核对适用于你的规则；这不构成法律建议。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用 Apple Silicon Mac 的用户**，想在通话中不加机器人也获得字幕和笔记，并接受免费 Notes 加付费 AI 功能的组合。',
          '**求职者**，想针对特定职位用英语或简体中文做模拟面试。',
          '**接受 AI 功能云端处理的人**，包括把文本和简历发送给一家未具名 AI 服务商。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '来源未说明的内容',
        items: [
          '**用的是哪家 AI 服务商。** 声明未指明，也没有给出保留期限，PromptQuorum 无法观察该应用的网络流量。',
          '**语音模型与转写语言。** 已读取的页面都没有指明语音模型或转写支持的语言；只有面试官和自动回答被说明为英语或简体中文。',
          '**发布日期。** 安装包文件名显示 0.1.18，但没有页面给出发布日期，因此该应用的最近更新日期不明。',
          '**质量与适配。** 字幕准确度、回答质量、延迟、耗电，以及弹出窗口是否始终保持隐藏，均未测试。',
          '**离线使用。** 没有页面说明该应用能否在无网络时工作；其 AI 功能会把内容发送到服务器。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可', '主要区别'],
        rows: [
          { '应用': '[Anarlog](/zh/power-local-llm/anarlog-review)', '平台': 'macOS、Windows、Linux', '价格 / 许可': '免费方案 / MIT', '主要区别': '开源、无机器人的会议记事本；Apple Silicon 上设备端转写，本地或云端 AI' },
          { '应用': '[Meetily](/zh/power-local-llm/meetily-review)', '平台': 'Windows、macOS', '价格 / 许可': '免费 Community Edition / MIT', '主要区别': '自托管的会议记录工具；本地转写，通过 Ollama 生成摘要' },
          { '应用': '[Wafflenote](/zh/power-local-llm/wafflenote-review)', '平台': 'Windows、macOS', '价格 / 许可': '免费方案 / 闭源', '主要区别': '转写和笔记默认在电脑上；付费 Pro 方案增加云端' },
          { '应用': '[Perfect Memory AI](/zh/power-local-llm/perfect-memory-review)', '平台': 'Windows、macOS', '价格 / 许可': '免费方案 / 闭源', '主要区别': '可搜索的屏幕与会议记忆；仅配合 Ollama、LM Studio 或 Jan 时为本地 AI' },
        ],
        note: '在 PromptQuorum 点评过的这些工具中，只有 Meetini 提到面试练习；各应用当前的价格、许可和平台，请以其各自的页面为准。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Meetini 可以离线使用吗？',
            a: '已读取的页面都没有说可以。隐私声明称转写在 Mac 上运行，但 AI 功能和模拟面试会经 Meetini 的服务器把内容发送给其 AI 服务商，因此这些部分需要联网。',
          },
          {
            q: '我可以删除我的会议数据吗？',
            a: '声明称，你可以在账号页面删除云端转写，在设置中删除本地数据；删除后的云端文本最多 30 天内可能仍可恢复，两种操作都不会删除已发送给 AI 服务商的数据。账号自助删除尚不可用；声明要求你给开发方发邮件。',
          },
          {
            q: '有免费方案吗？',
            a: '有。据定价页，Notes Free 无需银行卡，包含无限转写和每个账号一条 AI 会议笔记；每个账号还一次性获得 60 分钟免费 AI 时长，用于模拟面试和其他 AI 功能。',
          },
          {
            q: 'Meetini 支持哪些语言？',
            a: '开发方关于模拟面试和自动回答的页面称使用英语或简体中文。已读取的页面均未说明转写支持哪些语言，且这些页面是英文的。如需用中文转写，建议先用免费的 Notes 试一试。',
          },
          {
            q: 'Meetini 在所有屏幕共享中都会隐藏吗？',
            a: '不会，据开发方的常见问题：隐藏仅在受支持的 Mac 和会议应用上有效，部分较新的 macOS 版本仍会显示这些窗口，主窗口也不会被隐藏。开发方建议先用私下共享测试。',
          },
          {
            q: '在会议中使用 Meetini 需要征得同意吗？',
            a: '条款要求用户在适用于自己或其他参与者的法律有规定时，告知参与者并取得同意，并遵守工作场所和平台的规则。无需机器人采集音频并不能省去这一步。这不构成法律建议。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Meetini 是闭源的 Mac 选择，把无机器人会议笔记与面试练习结合在一起，PromptQuorum 点评过的其他会议笔记应用没有这样的描述。其各页面现在一致表示转写在 Mac 上运行，也有免费的 Notes 方案。另一方面，AI 功能会把文本和简历发送给一家未具名的服务商，云同步默认开启，不发邮件就无法删除账号，0.1.18 版本没有日期，弹出窗口被宣传为不会出现在屏幕共享中，而开发方博客称在现场面试环节中隐藏式的帮助属于作弊。它适合接受云端 AI 处理、并先核对雇主或考官规则的 Apple Silicon 用户；需要让全部内容留在设备上的人，应关闭云同步（据声明，云端已有记录在删除前仍会保留，使用事件仍会发送给 PostHog）、不使用 AI 功能，并询问开发方是哪家服务商接收内容。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Meetini 官网](https://meetini.net) — 产品说明、常见问题和方案概览，读取于 2026 年 12 月 22 日。',
          '[定价](https://meetini.net/pricing) — 方案、免费额度和计费，读取于 2026 年 12 月 22 日。',
          '[下载页](https://meetini.net/download) — 平台和 macOS 要求；安装包链接在文件名中给出版本 0.1.18，读取于 2026 年 12 月 22 日。',
          '[隐私声明](https://meetini.net/privacy) — 音频路径、AI 服务商、云同步、保留与删除，2026 年 12 月 20 日起生效，读取于 2026 年 12 月 22 日。',
          '[使用条款](https://meetini.net/terms) — 方案、同意与可接受的使用，2026 年 12 月 8 日起生效，读取于 2026 年 12 月 22 日。',
          '[AI 模拟面试页面](https://meetini.net/ai-mock-interview)和[现场面试页面](https://meetini.net/general-interview) — 面试类型以及英语或简体中文，读取于 2026 年 12 月 22 日。',
          '[Meetini 博客：Is Using AI in an Interview Cheating?](https://meetini.net/blog/is-using-ai-in-an-interview-cheating) — 开发方对隐藏式帮助的立场，以及 Windows 版即将推出的说明，日期为 2026 年 12 月 8 日，读取于 2026 年 12 月 22 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Anarlog 点评](/zh/power-local-llm/anarlog-review) — 可选本地或云端 AI 的开源会议记事本。',
          '[Meetily 点评](/zh/power-local-llm/meetily-review) — 带本地摘要的自托管会议记录工具。',
          '[Wafflenote 点评](/zh/power-local-llm/wafflenote-review) — 默认在电脑上工作的会议记录工具。',
          '[Perfect Memory AI 点评](/zh/power-local-llm/perfect-memory-review) — 可搜索的屏幕与会议记忆。',
          '[语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 转写工具类别的对比。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/meetini-review-hero-ko.webp',
    title: 'Meetini 리뷰: Mac용 회의·면접 어시스턴트',
    seoTitle: 'Meetini 리뷰: Mac용 회의·면접 어시스턴트',
    intro:
      'Meetini는 [Moonveil AI Inc.](https://meetini.net)가 만든 Apple Silicon Mac용 클로즈드 소스 회의·면접 어시스턴트로, 실시간 자막, 메모, AI 모의 면접, 그리고 제작사가 화면 공유에 나타나지 않는다고 설명하는 팝아웃 창을 제공합니다. 무료 Notes 플랜으로 전사를 쓸 수 있고, 유료 플랜은 AI 기능을 더합니다. 2026년 12월 20일 시행된 개인정보 처리 안내는 전사가 Mac에서 실행되고 AI 기능은 이름이 밝혀지지 않은 AI 제공업체로 콘텐츠를 보낸다고 밝힙니다. PromptQuorum은 2026년 12월 22일에 제작사의 웹사이트, 요금 페이지, 약관, 개인정보 처리 안내, 블로그를 읽었으며 앱을 직접 테스트하지는 않았습니다.',
    metaDescription:
      'Meetini 리뷰: 무료 Notes 플랜, 유료 AI 모의 면접, 숨김 팝아웃 창을 갖춘 Mac 앱. 전사는 Mac에서, AI 기능은 클라우드 제공업체를 사용합니다.',
    twitterDescription:
      'Meetini 리뷰: 무료·유료 플랜, Mac 요구 사항, 개인정보 처리 안내가 기기에 남는다고 밝히는 범위, 면접 사용에 대한 제작사 자신의 규칙을 정리합니다.',
    audience:
      '회의 메모와 면접 준비 도구를 비교하는 Mac 사용자로서, 어떤 부분이 기기에서 실행되고 어떤 부분이 클라우드로 전달되는지, 면접 사용에 대해 제작사가 무엇이라고 말하는지 알고 싶은 분을 위한 글입니다.',
    readTime: '8분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Meetini 리뷰',
    targetKeywords: [
      'meetini 리뷰',
      'meetini.net',
      'meetini 가격',
      'meetini 무료',
      '회의 어시스턴트 mac apple silicon',
      'ai 모의 면접 앱 mac',
      '봇 없는 회의록 mac',
      'meetini 개인정보',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon', 'macOS 14.2'],
    leadAnswerBlock:
      '**Meetini는 개인정보 처리 안내에 따르면 Mac에서 회의를 전사하고 봇 없이 메모를 작성하는 Apple Silicon용 클로즈드 소스 앱입니다.** 2026년 12월 20일 시행된 같은 안내는 AI 기능이 이름이 밝혀지지 않은 제공업체로 콘텐츠를 보낸다고도 밝힙니다.',
    quickAnswerTop: {
      ko: {
        question: 'Meetini는 로컬 LLM 앱인가요?',
        answer:
          '자체 개인정보 처리 안내에 따르면 일부만 그렇습니다. 2026년 12월 20일 시행된 안내는 전사와 화자 인식이 Mac에서 실행되고 회의 오디오는 업로드되지 않는다고 밝힙니다. AI 메모, 핵심 용어, 자동 답변, 모의 면접은 회의 텍스트, 이력서 또는 오디오를 이름이 밝혀지지 않은 AI 제공업체로 보내며, 로그인 후에는 클라우드 동기화가 기본으로 켜져 있습니다.',
        bullets: [
          'Notes Free에는 무제한 전사가 포함되며, 요금 페이지는 이것이 사용자의 Mac에서 실행된다고 밝힙니다.',
          '유료 Notes는 클라우드 저장이 되는 AI 메모를 더하고, Career는 무제한 AI 모의 면접을 더합니다.',
          '핵심 용어, 후속 질문, 자동 답변은 AI 분을 사용합니다. 계정당 한 번 60분이 무료입니다.',
          '홈페이지는 지원되는 Mac과 회의 앱에서 팝아웃 창이 화면 공유에 나타나지 않는다고 밝힙니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Meetini란?', anchor: 'what-is-meetini' },
      { label: '받는 방법', anchor: 'get-it' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '출처로 확인된 기능', anchor: 'key-features' },
      { label: '로컬과 클라우드: 데이터 흐름과 개인정보', anchor: 'privacy' },
      { label: '단계별 데이터 경로', anchor: 'data-path' },
      { label: '숨김 창과 면접 규칙', anchor: 'interview-use' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '출처가 밝히지 않은 내용', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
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
            text: 'Meetini는 무료 전사 플랜과, 회의 메모 및 면접 연습을 위한 유료 AI 기능을 갖춘 클로즈드 소스 Mac 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '통화에 봇 없이 Mac의 소리를 듣습니다. 안내에 따르면 전사는 Mac에 남고 AI 기능은 텍스트를 클라우드 제공업체로 보냅니다.',
          },
        ],
        items: [
          '유지 관리: 설치 파일 이름은 버전 0.1.18을 보여 주지만 공개된 출시일이 없어 앱의 마지막 업데이트 날짜를 확인할 수 없었으므로, 개발 중단 경고는 적용하지 않았습니다.',
          '비용: 무료 Notes 플랜, 유료 Notes는 7일에 $4부터, Career는 30일에 $74.99부터이며, 미국 달러로 PayPal을 통해 결제합니다.',
          '플랫폼: macOS 14.2 이상의 Apple Silicon Mac. 제작사 블로그는 Windows 앱이 곧 나온다고 밝힙니다.',
          '데이터: 개인정보 처리 안내에 따르면 오디오는 Mac에서 전사되고, AI 기능은 이름이 밝혀지지 않은 제공업체로 콘텐츠를 보내며, 클라우드 동기화는 기본으로 켜져 있습니다.',
          '면접 사용: 홈페이지는 팝아웃 창을 “Hidden from screen sharing”으로 홍보하지만, 제작사 블로그는 실시간 면접에서 숨긴 도움은 부정행위에 해당한다고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 22일에 읽은 제작사의 웹사이트, 요금 페이지, 약관, 개인정보 처리 안내, 블로그를 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 테스트하지 않았으므로 자막 정확도, 답변 품질, 지연 시간, 숨김 기능은 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-meetini',
        title: 'Meetini란?',
        content: [
          '**Meetini는 실시간 회의를 따라가고, 전사와 메모를 만들고, AI 면접관과 면접을 연습하도록 돕는 앱입니다.** 이용 약관이 이렇게 설명하며, 홈페이지는 Meetini가 Mac에서 실행되어 회의 소리와 마이크를 듣고, 봇이 참여하지 않아도 Zoom, Google Meet, Microsoft Teams와 함께 작동한다고 덧붙입니다. 운영사는 Moonveil AI Inc.이며 개인정보 처리 안내에 캘리포니아주 멘로파크의 주소를 적어 두었습니다.',
          '제품은 세 부분으로 이루어집니다. Notes는 자막, 전사, 회의가 끝난 뒤 결정 사항과 다음 단계가 담긴 요약을 다룹니다. 면접 부분은 핵심 용어, 후속 질문, 자동 답변, 그리고 행동 면접, 코딩, 시스템 설계, 머신러닝 면접용 AI 모의 면접을 더합니다. 약관에는 채용 담당자의 초대와 함께 14일 동안 제공되는 Interviewer 모드도 언급되어 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Meetini는 제작사의 다운로드 페이지에서 받는 Apple Silicon Mac용 DMG이며, 읽은 페이지에는 Windows, Linux, 모바일, 웹 버전이 나와 있지 않습니다.**',
        ],
        columns: ['항목', '받는 방법'],
        rows: [
          { '항목': 'macOS', '받는 방법': '[다운로드 페이지](https://meetini.net/download); Apple Silicon, macOS 14.2 이상' },
          { '항목': '무료 플랜', '받는 방법': 'Notes Free, 카드 불필요' },
          { '항목': '유료 Notes', '받는 방법': '$4 / 7일, $10.99 / 월, $21 / 3개월' },
          { '항목': 'Career', '받는 방법': '$74.99 / 30일, $200 / 90일, $290 / 365일' },
          { '항목': '웹사이트', '받는 방법': '[meetini.net](https://meetini.net)' },
          { '항목': '개인정보 처리 안내', '받는 방법': '[meetini.net/privacy](https://meetini.net/privacy)' },
          { '항목': '소스 코드', '받는 방법': '비공개' },
        ],
        note: '리뷰한 버전: 0.1.18. 2026년 12월 22일에 다운로드 링크가 내려 준 설치 파일 이름에서 가져왔습니다. 읽은 어떤 페이지에도 출시일이 없으므로 앱의 마지막 업스트림 업데이트는 날짜를 알 수 없으며 정체 경고는 설정하지 않았습니다. 가격은 제작사가 미국 달러로 제시한 금액이며 PayPal로 카드 결제하고, 2026년 12월 22일에 읽은 값을 환산 없이 실었습니다. 읽은 페이지에는 세금이 별도로 붙는지 나와 있지 않습니다. 홈페이지 FAQ에는 “Model 1 requires macOS 26 or later; use Model 2 on earlier versions”라는 문장도 있으나 두 모델에 대한 설명은 없습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**아래 단계는 다운로드 페이지, 홈페이지 FAQ, 이용 약관에 따른 것이며 PromptQuorum이 직접 실행해 보지는 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '설치 파일을 내려받아 열기',
            whyItMatters: '다운로드 페이지에서 DMG를 받아 Meetini를 응용 프로그램으로 끌어다 놓고 엽니다. 페이지에 따르면 처음에는 브라우저에서 로그인하거나 무료 계정을 만듭니다.',
          },
          {
            title: '오디오 캡처 허용하기',
            whyItMatters: '약관에 따르면 Meetini는 마이크와, 허용한 경우 컴퓨터의 시스템 오디오를 캡처하며, 여기에 다른 사람의 목소리가 포함될 수 있습니다.',
          },
          {
            title: '다른 참가자에게 알리기',
            whyItMatters: '약관은 본인 또는 상대에게 적용되는 법이 요구하는 경우 참가자에게 알리고 동의를 얻도록 요청합니다. 녹음에 대해서는 캘리포니아주를 포함한 일부 법이 모든 참가자의 동의를 요구한다고 덧붙입니다.',
          },
          {
            title: '숨김 기능을 먼저 시험하기',
            whyItMatters: '제작사는 숨김 여부가 Mac과 회의 앱에 달려 있다고 밝히며, 두 번째 기기로 비공개 공유를 한 번 해 보라고 권합니다. 실시간 면접에서는 고용주가 AI 지원을 허용하는 경우에만 팝아웃 창을 사용하십시오. “숨김 창과 면접 규칙”을 참고하십시오.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 제작사의 웹사이트, 요금 페이지, 약관에 근거하며, 독립적으로 테스트하지는 않았습니다.**',
        ],
        items: [
          '**무료 전사.** Notes Free에는 요금 페이지에 따르면 Mac에서 실행되는 무제한 전사와, 계정당 하나의 AI 회의 메모(Mac에 저장)가 포함됩니다.',
          '**실시간 자막과 메모.** 실시간 자막은 모든 플랜에 포함됩니다. 결정 사항과 다음 단계가 담긴 AI 메모는 회의가 끝난 뒤 만들어지며, 유료 Notes는 이를 클라우드에 저장합니다.',
          '**팝아웃 창.** 실시간 자막, 핵심 용어, 자동 답변은 작은 창에 표시되며, 제작사에 따르면 지원되는 Mac과 회의 앱에서 화면 공유에 나타나지 않습니다. 메인 창은 숨겨지지 않습니다.',
          '**AI 모의 면접.** 직무와 배경을 입력하면 AI 면접관이 소리 내어 질문하고, Meetini가 잘한 점과 개선할 점을 보여 줍니다. 제작사에 따르면 점수는 주지 않습니다.',
          '**자동 답변.** 실시간 통화에서 질문을 들으면 앱이 답변 초안을 작성하며, 옆에 핵심 용어와 후속 질문이 함께 표시됩니다. 코딩 지원은 사용자가 선택한 창이나 화면을 사용할 수 있습니다.',
        ],
        note: '유료 Career 플랜이 없다면 핵심 용어, 후속 질문, 자동 답변, 모의 면접은 AI 분을 사용합니다. 각 계정은 한 번 60분의 무료 AI 시간을 받으며, 소진된 뒤에도 자막은 계속됩니다. 제작사의 페이지는 면접관과 자동 답변에 영어 또는 중국어 간체를 명시합니다.',
      },
      privacy: {
        id: 'privacy',
        title: '로컬과 클라우드: 데이터 흐름과 개인정보',
        content: [
          '**제작사의 페이지들은 이제 전사가 Mac에서 실행된다는 점에서 일치합니다.** 2026년 12월 20일 시행된 개인정보 처리 안내는 Meetini가 회의 오디오를 Mac에서 전사하며, 동기화하기로 선택한 녹음을 제외하면 회의 오디오가 Meetini 서버, AI 제공업체, 클라우드 기록으로 업로드되지 않는다고 밝힙니다. 암호화된 임시 오디오 백업은 Mac에 남아 있다가 텍스트가 저장되면 삭제되며, 어떤 경우에도 24시간 안에 삭제됩니다.',
          '**AI 기능은 이름이 밝혀지지 않은 제공업체로 콘텐츠를 보냅니다.** 안내에 따르면 AI 기능을 사용할 때 필요한 회의 텍스트, 입력한 배경, 채용 공고, 이력서, 공유한 창이나 화면의 이미지가 Meetini 서버를 거쳐 “our AI provider”로 전송됩니다. 모의 면접 중에는 마이크 오디오가 Mac에서 해당 제공업체로 직접 스트리밍됩니다. 안내는 제공업체의 이름도 보관 기간도 밝히지 않습니다.',
          '**텍스트는 기본으로 클라우드에 보관됩니다.** 로그인하면 클라우드 동기화가 기본으로 켜져 새 전사가 동기화되고, 유료 Notes나 Career에서는 AI 메모도 동기화됩니다. 클라우드의 텍스트는 삭제할 때까지 남으며 최대 30일 동안 복구될 수 있습니다. 안내는 Clerk, Cloudflare, PayPal, Vercel, PostHog, Tally, Google Ads를 다른 제공업체로 열거하고, 웹사이트는 Google Ads 태그를 불러오지만 데스크톱 앱은 불러오지 않는다고 밝히며, Moonveil이 개인정보를 금전을 받고 판매하지 않는다고 밝힙니다. 계정 직접 삭제는 아직 제공되지 않으며, 안내는 제작사에 이메일을 보내라고 합니다.',
          '**음성 데이터.** 안내는 성문을 생체 정보에서 파생된 데이터로 규정합니다. 화자 인식은 기기에서 실행되지만, 사람을 저장하거나 이름을 붙이면 그 이름과 파생된 음성 템플릿이 계정에 동기화되며, 본인의 성문은 직접 선택한 경우에만 동기화됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 선언이며 감사 결과가 아닙니다. 소스 코드는 공개되어 있지 않고 PromptQuorum은 앱의 네트워크 트래픽을 점검하지 않았습니다. 2026년 12월 22일 기준으로 안내와 약관에서 EU나 영국의 데이터 보호 체계, 국제 이전 항목, 명시된 법적 근거를 찾지 못했으므로, 해당 지역의 독자는 제작사에 문의해 볼 수 있습니다. 회의 녹음에는 다른 사람의 목소리가 담길 수 있으며, 이는 법률 자문이 아닙니다.',
          },
        ],
      },
      dataPath: {
        id: 'data-path',
        title: '단계별 데이터 경로',
        content: [
          '**봇 없는 캡처, 로컬 전사, 로컬 AI, 로컬 저장은 서로 다른 네 가지 질문이며, 안내는 각각에 다르게 답합니다.**',
        ],
        columns: ['단계', '안내에 따른 위치'],
        rows: [
          { '단계': '통화 속 봇', '안내에 따른 위치': '없음. Mac의 소리와 마이크를 들음' },
          { '단계': '전사', '안내에 따른 위치': 'Mac에서' },
          { '단계': '화자 인식', '안내에 따른 위치': 'Mac에서. 저장한 사람은 계정에 동기화' },
          { '단계': 'AI 메모와 답변', '안내에 따른 위치': '서버를 거쳐 이름 미공개 제공업체로 전송' },
          { '단계': '모의 면접 오디오', '안내에 따른 위치': 'Mac에서 AI 제공업체로 스트리밍' },
          { '단계': '전사 기록', '안내에 따른 위치': '로그인 후 클라우드 동기화 기본 켜짐' },
        ],
        note: '출처: 2026년 12월 20일 시행된 개인정보 처리 안내, 2026년 12월 22일에 읽음. 이는 제작사의 진술이며 PromptQuorum이 앱에서 확인한 것이 아닙니다.',
      },
      interviewUse: {
        id: 'interview-use',
        title: '숨김 창과 면접 규칙',
        content: [
          '**Meetini는 스스로를 “Hidden from screen sharing”으로 홍보합니다.** 홈페이지 헤드라인은 “AI help on every call. Hidden from screen sharing.”입니다. FAQ에 따르면 Meetini는 macOS에 팝아웃 창을 화면 공유와 녹화에서 제외하도록 요청하며, 이는 지원되는 Mac과 회의 앱에서만 작동하고, 일부 최신 macOS에서는 창이 여전히 보이며, 메인 창은 숨겨지지 않습니다.',
          '**제작사 블로그 자신이 선을 긋습니다.** 2026년 12월 8일자 Meetini 블로그 글은 “Hidden help in a live round counts as cheating”이라고 밝히며, 채용 담당자에게 먼저 물어보고 허용된다면 그런 도구를 공개적으로 사용하라고 조언합니다. 약관은 전사와 AI 메모 작성에 관한 회의, 직장, 플랫폼의 규칙을 따르도록 요청합니다. AI 지원에 대한 고용주와 시험 주관자의 규칙은 서로 다르므로, 실제 면접에서 자동 답변을 쓰기 전에 본인에게 적용되는 규칙을 확인하십시오. 이는 법률 자문이 아닙니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Apple Silicon Mac 사용자**로서 통화에 봇 없이 자막과 메모를 원하고, 무료 Notes에 유료 AI 기능이 붙는 구성을 받아들이는 분.',
          '**구직자**로서 특정 직무에 대해 영어 또는 중국어 간체로 모의 면접을 하고 싶은 분.',
          '**AI 기능의 클라우드 처리를 받아들이는 분**으로, 텍스트와 이력서가 이름이 밝혀지지 않은 AI 제공업체로 전송되는 것을 포함합니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '출처가 밝히지 않은 내용',
        items: [
          '**어느 AI 제공업체인지.** 안내는 이름도 보관 기간도 밝히지 않으며, PromptQuorum은 앱의 네트워크 트래픽을 관찰할 수 없었습니다.',
          '**음성 모델과 전사 언어.** 읽은 어떤 페이지도 음성 모델이나 전사가 지원하는 언어를 밝히지 않으며, 영어 또는 중국어 간체로 명시된 것은 면접관과 자동 답변뿐입니다.',
          '**출시일.** 설치 파일 이름은 0.1.18을 보여 주지만 출시일을 밝힌 페이지가 없어 앱의 마지막 업데이트는 날짜를 알 수 없습니다.',
          '**품질과 적합성.** 자막 정확도, 답변 품질, 지연 시간, 배터리 사용량, 팝아웃 창이 실제로 계속 숨겨지는지는 테스트하지 않았습니다.',
          '**오프라인 사용.** 앱이 연결 없이 작동하는지 밝힌 페이지는 없으며, AI 기능은 콘텐츠를 서버로 보냅니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          { '앱': '[Anarlog](/ko/power-local-llm/anarlog-review)', '플랫폼': 'macOS, Windows, Linux', '가격 / 라이선스': '무료 플랜 / MIT', '주요 차이': '오픈 소스, 봇 없는 회의 노트패드. Apple Silicon에서 기기 내 전사, 로컬 또는 클라우드 AI' },
          { '앱': '[Meetily](/ko/power-local-llm/meetily-review)', '플랫폼': 'Windows, macOS', '가격 / 라이선스': '무료 Community Edition / MIT', '주요 차이': '셀프 호스팅 회의 기록 도구. 로컬 전사, Ollama를 통한 요약' },
          { '앱': '[Wafflenote](/ko/power-local-llm/wafflenote-review)', '플랫폼': 'Windows, macOS', '가격 / 라이선스': '무료 플랜 / 클로즈드 소스', '주요 차이': '전사와 메모가 기본으로 컴퓨터에서 실행. 유료 Pro 플랜이 클라우드를 추가' },
          { '앱': '[Perfect Memory AI](/ko/power-local-llm/perfect-memory-review)', '플랫폼': 'Windows, macOS', '가격 / 라이선스': '무료 플랜 / 클로즈드 소스', '주요 차이': '검색 가능한 화면·회의 기억. 로컬 AI는 Ollama, LM Studio, Jan 사용 시에만' },
        ],
        note: 'PromptQuorum이 리뷰한 이 도구들 가운데 면접 연습을 설명하는 것은 Meetini뿐입니다. 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 목록 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Meetini는 오프라인에서 작동하나요?',
            a: '읽은 어떤 페이지에도 작동한다는 언급이 없습니다. 개인정보 처리 안내는 전사가 Mac에서 실행된다고 밝히지만, AI 기능과 모의 면접은 Meetini 서버를 거쳐 AI 제공업체로 콘텐츠를 보내므로 그 부분은 연결이 필요합니다.',
          },
          {
            q: '회의 데이터를 삭제할 수 있나요?',
            a: '안내에 따르면 클라우드 전사는 계정 페이지에서, 로컬 데이터는 설정에서 삭제할 수 있습니다. 삭제된 클라우드 텍스트는 최대 30일 동안 복구될 수 있으며, 어느 쪽도 이미 AI 제공업체로 전송된 데이터를 삭제하지는 않습니다. 계정 직접 삭제는 아직 제공되지 않으며, 안내는 제작사에 이메일을 보내라고 합니다.',
          },
          {
            q: '무료 플랜이 있나요?',
            a: '네. 요금 페이지에 따르면 Notes Free는 카드가 필요 없고 무제한 전사와 계정당 AI 회의 메모 하나를 포함하며, 각 계정은 모의 면접과 다른 AI 기능을 위해 한 번 60분의 무료 AI 시간도 받습니다.',
          },
          {
            q: 'Meetini는 어떤 언어를 지원하나요?',
            a: '제작사의 모의 면접과 자동 답변 페이지는 영어 또는 중국어 간체를 명시합니다. 전사가 지원하는 언어는 읽은 어떤 페이지에도 나와 있지 않고, 읽은 페이지는 영어로 되어 있으며 한국어는 언급되지 않습니다. 한국어로 쓰려면 먼저 무료 Notes로 직접 확인해 보는 것이 현실적입니다.',
          },
          {
            q: 'Meetini는 모든 화면 공유에서 숨겨지나요?',
            a: '제작사의 FAQ에 따르면 그렇지 않습니다. 숨김은 지원되는 Mac과 회의 앱에서 작동하고, 일부 최신 macOS에서는 창이 여전히 보이며, 메인 창은 숨겨지지 않습니다. 제작사는 먼저 비공개 공유로 시험해 보라고 권합니다.',
          },
          {
            q: '회의에서 Meetini를 쓰려면 동의가 필요한가요?',
            a: '약관은 본인 또는 다른 참가자에게 적용되는 법이 요구하는 경우 참가자에게 알리고 동의를 얻으며, 직장과 플랫폼의 규칙을 따르도록 요청합니다. 봇 없이 오디오를 캡처한다고 해서 이 단계가 사라지지는 않습니다. 이는 법률 자문이 아닙니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Meetini는 봇 없는 회의 메모와 면접 연습을 결합한 클로즈드 소스 Mac 선택지이며, PromptQuorum이 리뷰한 다른 회의 메모 앱은 이를 설명하지 않습니다. 제작사의 페이지들은 이제 전사가 Mac에서 실행된다는 점에서 일치하고, 무료 Notes 플랜도 있습니다. 반면 AI 기능은 텍스트와 이력서를 이름이 밝혀지지 않은 제공업체로 보내고, 클라우드 동기화는 기본으로 켜져 있으며, 이메일 없이는 계정을 삭제할 수 없고, 버전 0.1.18은 날짜를 알 수 없으며, 팝아웃 창은 화면 공유에서 숨겨진다고 홍보되는 한편 제작사 블로그는 실시간 면접에서 숨긴 도움을 부정행위라고 밝힙니다. 클라우드 AI 처리를 받아들이고 고용주나 시험 주관자의 규칙을 먼저 확인하는 Apple Silicon 사용자에게 맞습니다. 모든 콘텐츠를 기기에 두어야 하는 분은 클라우드 동기화를 끄고(안내에 따르면 이미 올라간 클라우드 기록은 삭제할 때까지 남고 사용 이벤트는 계속 PostHog로 전송됩니다), AI 기능을 쓰지 않으며, 어느 제공업체가 콘텐츠를 받는지 제작사에 문의하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Meetini 웹사이트](https://meetini.net) — 제품 설명, FAQ, 플랜 요약. 2026년 12월 22일에 읽음.',
          '[요금](https://meetini.net/pricing) — 플랜, 무료 제공량, 결제. 2026년 12월 22일에 읽음.',
          '[다운로드 페이지](https://meetini.net/download) — 플랫폼과 macOS 요구 사항. 설치 파일 링크가 파일 이름에 버전 0.1.18을 제공함. 2026년 12월 22일에 읽음.',
          '[개인정보 처리 안내](https://meetini.net/privacy) — 오디오 경로, AI 제공업체, 클라우드 동기화, 보관과 삭제. 2026년 12월 20일 시행, 2026년 12월 22일에 읽음.',
          '[이용 약관](https://meetini.net/terms) — 플랜, 동의, 허용되는 사용. 2026년 12월 8일 시행, 2026년 12월 22일에 읽음.',
          '[AI 모의 면접 페이지](https://meetini.net/ai-mock-interview)와 [실시간 면접 페이지](https://meetini.net/general-interview) — 면접 종류와 영어 또는 중국어 간체. 2026년 12월 22일에 읽음.',
          '[Meetini 블로그: Is Using AI in an Interview Cheating?](https://meetini.net/blog/is-using-ai-in-an-interview-cheating) — 숨긴 도움에 대한 제작사의 입장과 Windows 앱이 곧 나온다는 언급. 2026년 12월 8일자, 2026년 12월 22일에 읽음.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Anarlog 리뷰](/ko/power-local-llm/anarlog-review) — 로컬 또는 클라우드 AI를 고를 수 있는 오픈 소스 회의 노트패드.',
          '[Meetily 리뷰](/ko/power-local-llm/meetily-review) — 로컬 요약을 쓰는 셀프 호스팅 회의 기록 도구.',
          '[Wafflenote 리뷰](/ko/power-local-llm/wafflenote-review) — 기본으로 컴퓨터에서 작동하는 회의 기록 도구.',
          '[Perfect Memory AI 리뷰](/ko/power-local-llm/perfect-memory-review) — 검색 가능한 화면·회의 기억.',
          '[음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 전사 도구 카테고리 비교.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
