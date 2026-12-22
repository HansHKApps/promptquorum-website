// Pajdo Review: Apple Health Companion That Answers on the iPhone
// Slug: pajdo-review
// Companion to: castmates-review (same developer), lyonesse-review (same developer), best-local-llm-apps-iphone-2026, local-ai-on-iphone-guide
// Sources: App Store listing, version history and release notes (US/DE/ES/FR/JP/BR/KR storefronts) and iTunes lookup record, the product website (get-pajdo.app) with
// its press page, privacy policy and English comparison page, Apple's Health page, and the US App Store listings of Athlytic and Bevel, all read 2026-12-22 — no hands-on testing.
// Storefront prices (Pro monthly / yearly / lifetime), unchanged since 2026-10-26: US $7.99/$39.99/$69.99, DE/ES/FR €8,99/€44,99/€79,99, JP ¥1,300/¥6,000/¥11,000,
// BR R$ 49,90/R$ 249,90/R$ 499,90, KR ₩12,000/₩66,000/₩110,000 (plan labels read from each storefront page).
// Latest upstream update: version 1.7 on 2026-12-06 (US App Store version history), first release 2026-10-13; 18 listed releases from 2026-10-15; no stale warning.
// Developer: Josip Markovic confirmed by email on 2026-10-26 that he also develops Castmates and Lyonesse; the App Store seller name is identical on all three
// and the Pajdo and Lyonesse listings carry the copyright line "Markovic Software". The developer reviewed the first version of this page and sent a maker note on 2026-10-26
// (From the Maker section, founder block on the tile); the 2026-12-22 additions (version, alternatives and source sections) were not part of that review.
// Search check 2026-12-22: no independent review of Pajdo found in EN/KO/JA/DE searches (see competitor files in the refresh log).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pajdo-review-hero-en.webp',
    title: 'Pajdo Review: Apple Health Companion With On-Device AI, Per Its Maker',
    seoTitle: 'Pajdo Review: Apple Health Companion on the iPhone',
    intro:
      'Pajdo is an iPhone, iPad and Apple Watch app that reads Apple Health data and, per its maker, answers questions about it with Apple Intelligence on the device. The App Store lists it under the seller name Josip Markovic, the same developer as [Castmates](/power-local-llm/castmates-review) and [Lyonesse](/power-local-llm/lyonesse-review), and since version 1.5.1 under the title "Fitness & Habit Tracker: Pajdo". It was first released on 13 October 2026, and its latest version, 1.7, came out on 6 December 2026. This review reflects its App Store listing, website and privacy policy read on 22 December 2026.',
    metaDescription:
      'Pajdo review: free iPhone and Apple Watch app that turns Apple Health data into moods and, per its maker, answers on the device. Updates, pricing, privacy.',
    twitterDescription:
      'Pajdo review: a free, closed-source Apple Health companion for iPhone and Apple Watch, latest version released on 6 December 2026. Pricing, privacy, alternatives and what the sources do not confirm.',
    audience:
      'iPhone and Apple Watch owners who want their Apple Health data explained by an on-device AI, and who need to know what it costs, what leaves the phone and what the sources do not confirm.',
    readTime: '9 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pajdo review',
    targetKeywords: [
      'pajdo app',
      'pajdo app review',
      'pajdo apple watch',
      'apple health ai companion iphone',
      'on-device ai health app',
      'apple watch sleep hrv app',
      'pajdo vs athlytic bevel',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Watch'],
    leadAnswerBlock:
      '**Pajdo is a free iPhone and Apple Watch app that shows Apple Health data as one of eight moods and, per its maker, answers questions on the device.** It is closed source, needs iOS 26 and had its latest release on 6 December 2026 (App Store).',
    quickAnswerTop: {
      en: {
        question: 'Does Pajdo really keep your health data on the iPhone?',
        answer:
          'Per its website and privacy policy, yes: health data, the calculations and the question answering stay on the device, with no account. Optional usage statistics, purchase status and, if you turn on the calendar sync, calendar entries can leave it. Nobody outside the developer can verify this in code, because the app is closed source.',
        bullets: [
          'Free on the [App Store](https://apps.apple.com/us/app/fitness-habit-tracker-pajdo/id6811650058) for iPhone, iPad and Apple Watch; the listing requires iOS, iPadOS and watchOS 26.0 or later.',
          'Latest release: version 1.7 on 6 December 2026, per the App Store version history.',
          'Reads sleep, HRV, resting heart rate, breathing rate, wrist temperature, steps and workouts from Apple Health.',
          'Compares each number with your own usual range, not with population averages.',
          'Questions are answered by Apple Intelligence; without it the app falls back to prewritten replies.',
          'A wellness companion, not a medical device: it describes measurements and does not diagnose.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Pajdo?', anchor: 'what-is-pajdo' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Pricing', anchor: 'pricing' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Recent Updates', anchor: 'recent-updates' },
      { label: 'Other Apple Watch Health Apps', anchor: 'vs-alternatives' },
      { label: 'Privacy and Network Use', anchor: 'privacy' },
      { label: 'From the Maker', anchor: 'from-the-maker' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What PromptQuorum Could Not Verify', anchor: 'who-should-not-use' },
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
            text: 'Pajdo is a closed-source Apple Health companion for iPhone and Apple Watch that, per its maker, answers questions on the device through Apple Intelligence, with no account and a free tier.',
          },
          {
            type: 'plain-terms',
            text: 'You allow access to Apple Health, and the app shows how your sleep, heart and activity compare with your own usual range, then lets you ask questions about the numbers.',
          },
        ],
        items: [
          'Developer: Markovic Software, a sole-proprietor business in Croatia per its press page, which also makes Castmates and Lyonesse; no public source code.',
          'Maintenance: first release on 13 October 2026 and version 1.7 on 6 December 2026, per the App Store version history read on 22 December 2026, so no stale-project warning applies.',
          'Track record: the US, German, Japanese and Korean App Store pages showed no ratings on 22 December 2026, and PromptQuorum found no independent review.',
          'Requirements: iOS, iPadOS and watchOS 26.0 or later; an Apple Watch is optional but adds sleep and heart data.',
          'Languages: the app follows the iPhone language and lists 17, including eight of this site\'s nine languages (not Arabic).',
          'Maker review: Josip Markovic, the developer, reviewed the first version of this page on 26 October 2026 and supplied a note (see From the Maker).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the App Store listing, the developer\'s website, press page and privacy policy, read on 22 December 2026. PromptQuorum has not installed, tested or benchmarked the app. Pajdo is a wellness app and this review is not medical advice.',
          },
        ],
      },
      overview: {
        id: 'what-is-pajdo',
        title: 'What Is Pajdo?',
        content: [
          '**Pajdo is a wellness app built around a small green mascot that wears your Apple Health data as a mood.** The website lists eight moods, such as Steady, Tired, Running warm and Couch mode, each opening the chart behind it. The name is Croatian for "buddy".',
          'The developer behind Pajdo is Josip Markovic, who told PromptQuorum on 26 October 2026 that he also makes [Castmates](/power-local-llm/castmates-review), an offline roleplay app, and [Lyonesse](/power-local-llm/lyonesse-review), an on-device transcription app. The App Store shows the same seller name on all three apps, and the privacy policy names the operator as Markovic Software, obrt za usluge.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Pajdo is installed from the App Store; no Android build, desktop build or source code is offered.** The links below are the ones the listing and the developer\'s site use.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          { 'Platform': 'iPhone, iPad, Apple Watch', 'Where to get it': '[App Store](https://apps.apple.com/us/app/fitness-habit-tracker-pajdo/id6811650058) (iOS, iPadOS, watchOS 26.0 or later, 109.7 MB)' },
          { 'Platform': 'Website', 'Where to get it': '[get-pajdo.app](https://get-pajdo.app/)' },
          { 'Platform': 'Privacy policy', 'Where to get it': '[get-pajdo.app/privacy](https://get-pajdo.app/privacy/) (dated 29 October 2026)' },
          { 'Platform': 'Consumer health data', 'Where to get it': '[get-pajdo.app/privacy](https://get-pajdo.app/privacy/#consumer-health-data) (section)' },
          { 'Platform': 'Press kit', 'Where to get it': '[get-pajdo.app/press](https://get-pajdo.app/press/)' },
        ],
        note: 'Version read: 1.7, released on 6 December 2026 per the App Store listing read on 22 December 2026; the first release was on 13 October 2026. The listing also names Mac with Apple silicon and Apple Vision Pro as compatible. The AI answers need a device that supports Apple Intelligence; on other devices the website says Pajdo uses prewritten replies.',
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing',
        content: [
          '**Pajdo is free to download, and Pajdo Pro is sold as a monthly or yearly subscription or as a one-time lifetime purchase.** The listing says there is no free trial because the free version has no time limit. The prices below are from the US App Store, read on 22 December 2026, and differ by storefront.',
        ],
        columns: ['Plan', 'What it includes', 'US price'],
        rows: [
          { 'Plan': 'Free', 'What it includes': 'All 8 moods, 30 days of trends, 5 questions a week', 'US price': '$0' },
          { 'Plan': 'Pro monthly', 'What it includes': 'Unlimited questions, full history, workout plans', 'US price': '$7.99/month' },
          { 'Plan': 'Pro yearly', 'What it includes': 'Same as monthly', 'US price': '$39.99/year' },
          { 'Plan': 'Pro lifetime', 'What it includes': 'Same as monthly, bought once', 'US price': '$69.99' },
        ],
        note: 'The German, Spanish and French stores show €8,99, €44,99 and €79,99; the Japanese store ¥1,300, ¥6,000 and ¥11,000; the Brazilian store R$ 49,90, R$ 249,90 and R$ 499,90; the Korean store ₩12,000, ₩66,000 and ₩110,000. The prices were the same as on 26 October 2026. Subscriptions renew until you cancel in your Apple Account.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**Setup follows the order described on the website and listing; PromptQuorum has not run these steps.**',
        ],
        numberedItems: [
          {
            title: 'Check your device',
            whyItMatters: 'Pajdo needs iOS or iPadOS 26.0 or later. For AI answers the iPhone must support Apple Intelligence; otherwise you get prewritten replies.',
          },
          {
            title: 'Install the app and allow Apple Health access',
            whyItMatters: 'The app reads only the Apple Health categories you permit, and the website says no account or sign-up is needed.',
          },
          {
            title: 'Wear the Apple Watch, if you have one',
            whyItMatters: 'The watch is optional, but sleep and heart data come from it. Pajdo compares your numbers with your own last 28 days, or 60 days for HRV.',
          },
          {
            title: 'Tap a mood to see the chart',
            whyItMatters: 'Each mood opens the data behind it, so you can check the finding yourself.',
          },
          {
            title: 'Ask a question',
            whyItMatters: 'The free plan allows 5 questions a week about your sleep, heart or workouts; Pro removes the limit. Per the 1.3.7 and 1.5.2 release notes, questions you answer with a tap do not use up the free ones.',
          },
          {
            title: 'Pick a 30-day fresh start',
            whyItMatters: 'Optional, from version 1.7: choose a goal such as moving more or sleeping better. Per the release notes, days tick off from Apple Health, one rest pass a week is allowed and trophies come at 7, 14, 21 and 30 days.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the App Store listing and release notes, the website or the privacy policy, read on 22 December 2026.**',
        ],
        items: [
          '**Moods and charts.** Eight moods summarize your data; each is tappable and shows the underlying chart.',
          '**Questions about your numbers.** You ask in plain words and get your own figures back; the website says plain code does the math and Apple Intelligence phrases the answer.',
          '**Small talk and memory.** Per the 1.5.2 release notes (19 November 2026), with Apple Intelligence Pajdo remembers the day\'s conversation and shows a "What I know about you" view.',
          '**Daily briefing and weekly recap.** A short briefing is written on the device each morning, and notifications are limited to about two a day.',
          '**Logging.** Mood, energy, symptoms and mindful minutes can be logged from the iPhone, Apple Watch or a widget; mood, symptoms and mindful minutes can be written back to Apple Health.',
          '**Coaching plans.** Per the release notes: Walk to run (free, 9 weeks), Get into riding (free, 8 weeks of 3 rides), a 30-day fresh start (free, since 1.7), race plans built from a running-coach interview and, for Pro, event rides of 50, 100 or 160 km.',
          '**Pro tools.** Workout plans that adapt to sleep and HRV and can be sent to the Apple Watch, race plans from 5K to marathon, two-week tests such as a caffeine curfew, correlations, training load, a self-tagging journal and a PDF report for doctor visits with trends, symptoms, medications and lab results.',
          '**Cycle log.** An optional cycle log and calendar exist, and the listing says Pajdo never makes predictions from it.',
        ],
      },
      recentUpdates: {
        id: 'recent-updates',
        title: 'Recent Updates',
        content: [
          '**The App Store version history lists 18 releases between 15 October and 6 December 2026, and version 1.7 is the latest.** The table summarizes the release notes read on 22 December 2026; the developer writes them, and PromptQuorum has not tested what changed.',
        ],
        columns: ['Version', 'Released', 'What changed'],
        rows: [
          { 'Version': '1.7', 'Released': '6 December 2026', 'What changed': 'Free 30-day fresh start, weekly rest pass, trophies' },
          { 'Version': '1.5.2', 'Released': '19 November 2026', 'What changed': 'Small talk; daily memory; "What I know about you"' },
          { 'Version': '1.5.1', 'Released': '14 November 2026', 'What changed': 'US App Store name changed to Fitness & Habit Tracker' },
          { 'Version': '1.5', 'Released': '12 November 2026', 'What changed': 'Running-coach interview for race plans, weekly check-in' },
          { 'Version': '1.4', 'Released': '9 November 2026', 'What changed': 'Cycling: rides, records, 8-week and event plans' },
          { 'Version': '1.3.8', 'Released': '4 November 2026', 'What changed': 'Pajdo\'s lab: Pro two-week tests, e.g. caffeine curfew' },
          { 'Version': '1.3.6', 'Released': '1 November 2026', 'What changed': 'Walk to run (free, 9 weeks), follow-up questions' },
          { 'Version': '1.3.3', 'Released': '25 October 2026', 'What changed': 'Breathing breaks, easier race plan, sleep-rating prompt' },
        ],
        note: 'Both the 1.5.2 and 1.7 notes end with "As always, it all stays on your device." That is the developer\'s statement; see Privacy and Network Use for what the policy says leaves the phone.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Other Apple Watch Health Apps',
        content: [
          '**Pajdo is one of several apps that read the same Apple Health data, so the difference is the presentation and where the questions are answered.** The Pajdo website says the same of Athlytic and Bevel: "They all read the same Apple Health data. Pajdo turns it into a mood instead of a score, opens the chart behind every reason and lets you ask about your numbers on your iPhone."',
          'The developer also publishes a [comparison of seven apps](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) and writes "We make Pajdo, so we\'re not neutral." PromptQuorum found no independent review or hands-on comparison of Pajdo in English, Korean, Japanese or German searches on 22 December 2026, so the table below uses only the listings read that day.',
        ],
        columns: ['App', 'Price model', 'Key difference'],
        rows: [
          { 'App': 'Pajdo', 'Price model': 'Free; Pro subscription or lifetime', 'Key difference': 'Moods and questions answered on the iPhone, per maker' },
          { 'App': '[Athlytic](https://apps.apple.com/us/app/athlytic-fitness-recovery/id1543571755)', 'Price model': 'Free download; Pro subscription', 'Key difference': 'Recovery and exertion scores; Apple Intelligence Q&A' },
          { 'App': '[Bevel](https://apps.apple.com/us/app/bevel-ai-health-coach/id6456176249)', 'Price model': 'Free download; Pro subscription', 'Key difference': 'Scores for recovery, sleep, strain, stress, nutrition' },
          { 'App': '[Apple Health app](https://www.apple.com/health/)', 'Price model': 'Preinstalled on iPhone', 'Key difference': 'Readiness and sleep scores, per Apple\'s Health page' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The privacy policy, dated 29 October 2026, says health data never leaves the phone and that none of your data goes "to us, to analytics, to iCloud or to an AI service in the cloud".** It adds that "the AI that answers your questions runs on your device too", that health data and what Pajdo learns are kept out of iCloud and device backups, so a new phone starts fresh, and that the iPhone and Apple Watch exchange data in encrypted form.',
          'Per the policy, what leaves the phone is limited. Usage analytics go to Mixpanel, stored in the EU, only if you consent, under a random ID and without health values or journal text, and are deleted after two years. RevenueCat receives purchase status and an anonymous ID, Apple handles payments, and Vercel hosts the website. If you share usage statistics and send feedback, the policy says emails, phone numbers and other numbers are stripped from it first. "Delete all data" in the settings removes what is on the device.',
          'The policy lists some reads and exceptions: cycling power and FTP, period days for cycle awareness, an optional import of an Apple Health export, and an optional "Runs in my calendar" feature, where iCloud or Google calendar sync takes entries off the phone. The App Store privacy label says "Data Not Linked to You" and lists device ID and product-interaction data for analytics; that label is declared by the developer.',
          'The policy points to Croatia\'s data protection authority AZOP as a possible regulator and has a consumer health data section that cites Washington state.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The app is closed source, so none of these claims can be checked in code, and PromptQuorum has not audited network traffic. Anyone handling sensitive health data should verify the behavior on their own device.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'Josip Markovic, the developer of Pajdo, reviewed the draft of this review on 26 October 2026 and sent the note below. It is presented as the developer\'s own words, not as PromptQuorum\'s independent editorial assessment. The version, alternatives and source sections added on 22 December 2026 were not part of that review. He adds that the health data never leaves the phone, not to him, not to iCloud and not to a cloud AI service; PromptQuorum could not verify this in code, because the app is closed source:',
          '"I wanted my Apple Watch data explained like a friend would, without sending my health data anywhere. So the numbers are done by plain code, Apple\'s on-device model only puts them into words, and Pajdo\'s face shows how you\'re doing at a glance. It\'s a wellness buddy, not a medical app, and it never diagnoses. Next up is more coaching for runners and for sleep, based on what people actually ask it."',
        ],
        note: '— Josip Markovic, developer',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Apple Watch owners who want their sleep and HRV explained.** The charts sit behind every finding.',
          '**People who prefer health data kept on the phone.** The developer says nothing is uploaded, with the caveats in the privacy section.',
          '**Runners and new riders who want recovery-based plans.** The race plans and workout suggestions are Pro features; the walk-to-run and riding starter plans are free per the release notes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What PromptQuorum Could Not Verify',
        items: [
          '**Hands-on quality.** PromptQuorum did not run the app, so the accuracy of the moods, the quality of the answers and battery use are not assessed.',
          '**The on-device AI claim.** The website names Apple Intelligence, the policy only says the AI runs on the device, and no model details are given; none of it can be checked in code.',
          '**Source code and license.** The app is closed source and no public repository was found.',
          '**Traffic.** PromptQuorum has not audited network traffic, so the analytics described in the policy are not independently verified.',
          '**Track record.** The app was first released in October 2026, the US, German, Japanese and Korean App Store pages showed no ratings on 22 December 2026, and no support commitment is given.',
          '**Medical use.** The developer states it is not a medical device and never diagnoses; talk to a doctor about persistent changes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need an Apple Watch?',
            a: 'No. The website calls the watch optional; it adds sleep and heart data and enables the watch app, complications and workout plans sent to the wrist.',
          },
          {
            q: 'Does Pajdo work without Apple Intelligence?',
            a: 'Partly. Per the website, without Apple Intelligence the app uses prewritten replies instead of generated answers; the moods and charts are calculated by plain code.',
          },
          {
            q: 'Which languages does it support?',
            a: 'The website and listing name 17 languages, including English, German, French, Spanish, Portuguese, Japanese, Korean and Chinese; the app follows the language set on the iPhone. Arabic is not among them. The developer\'s website also exists in German, Spanish, French, Japanese, Korean, Portuguese and Simplified Chinese.',
          },
          {
            q: 'Is Pajdo a medical app?',
            a: 'No. The developer calls it a wellness companion that describes your measurements and never diagnoses, and the listing rates it 13+ (12+ on the Korean store).',
          },
          {
            q: 'Is it from the same developer as Castmates and Lyonesse?',
            a: 'Yes, per the developer\'s email to PromptQuorum on 26 October 2026 and the identical App Store seller name. The website itself does not mention the other apps.',
          },
          {
            q: 'Is Pajdo still being updated?',
            a: 'Per the App Store version history read on 22 December 2026, yes: version 1.7 was released on 6 December 2026, after releases roughly every few days since 15 October 2026. PromptQuorum shows a stale warning for apps with no update for more than three months; none applies here.',
          },
          {
            q: 'How does Pajdo differ from Athlytic or Bevel?',
            a: 'Per the Pajdo website, all three read the same Apple Health data; Pajdo shows a mood instead of a score and lets you ask about your numbers on the iPhone. Per their App Store listings, Athlytic and Bevel centre on recovery scores and are free downloads with a Pro subscription. PromptQuorum has not compared them hands-on.',
          },
          {
            q: 'Why is it called "Fitness & Habit Tracker: Pajdo" on the App Store?',
            a: 'The 1.5.1 release notes (14 November 2026) say Pajdo has a new name on the App Store so that people looking for a health and sleep tracker can find it, and that everything works as before. The title differs by storefront, for example "Gewohnheiten & Fitness: Pajdo" on the German store.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Pajdo is a free Apple Health companion that, per its maker, answers questions on the iPhone through Apple Intelligence, with eight moods, charts behind every finding, free coaching plans and Pro tools for workout planning. Its latest release came out on 6 December 2026 and new versions keep arriving, so no stale warning applies. Against that, it is closed source, young, with no ratings on the US, German, Japanese and Korean App Store pages read on 22 December 2026, requires iOS 26, and the on-device claim cannot be checked. It suits Apple Watch owners who want their numbers explained and accept a young, closed app; readers looking for the same developer\'s other work can read the [Lyonesse review](/power-local-llm/lyonesse-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Pajdo on the App Store](https://apps.apple.com/us/app/fitness-habit-tracker-pajdo/id6811650058) — price, version history, release notes, requirements, age rating, privacy label and in-app purchases, read on 22 December 2026.',
          '[Pajdo website](https://get-pajdo.app/) — features, plans, AI and privacy claims and languages, read on 22 December 2026.',
          '[Pajdo privacy policy](https://get-pajdo.app/privacy/) — operator, data handling, analytics and retention, dated 29 October 2026, read on 22 December 2026.',
          '[Pajdo press page](https://get-pajdo.app/press/) — developer location and press kit, read on 22 December 2026.',
          '[Pajdo comparison page](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) — the developer\'s own comparison of seven apps, read on 22 December 2026.',
          '[Athlytic](https://apps.apple.com/us/app/athlytic-fitness-recovery/id1543571755) and [Bevel](https://apps.apple.com/us/app/bevel-ai-health-coach/id6456176249) on the App Store — price model and features, read on 22 December 2026.',
          '[Apple Health](https://www.apple.com/health/) — Apple\'s description of the Health app, read on 22 December 2026.',
          'Email from the developer to PromptQuorum, 26 October 2026 — confirms the same developer as Castmates and Lyonesse and supplies the maker note; not independently verified.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Lyonesse Review](/power-local-llm/lyonesse-review) — the same developer\'s on-device transcription and document chat app.',
          '[Castmates Review](/power-local-llm/castmates-review) — the same developer\'s offline AI character chat app.',
          '[Local AI on iPhone Guide](/power-local-llm/local-ai-on-iphone-guide) — what local AI can and cannot do on an iPhone.',
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the broader iPhone roundup.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Pajdo Review: Apple Health Companion With On-Device AI, Per Its Maker',
      description:
        'Pajdo review: a free, closed-source iPhone and Apple Watch app that explains Apple Health data and, per its maker, answers questions with Apple Intelligence on the device. Updates, pricing, alternatives, privacy and what the sources do not confirm.',
      url: 'https://www.promptquorum.com/power-local-llm/pajdo-review',
      inLanguage: 'en',
      datePublished: '2026-10-26',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'iPhone and Apple Watch owners evaluating an on-device Apple Health companion' },
      about: [
        { '@type': 'Thing', name: 'Pajdo' },
        { '@type': 'Thing', name: 'On-device AI' },
        { '@type': 'Thing', name: 'Apple Intelligence' },
        { '@type': 'Thing', name: 'Apple Health' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/pajdo-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Pajdo Review', item: 'https://www.promptquorum.com/power-local-llm/pajdo-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pajdo-review-hero-de.webp',
    title: 'Pajdo-Rezension: Apple-Health-Begleiter mit KI auf dem Gerät, laut Entwickler',
    seoTitle: 'Pajdo-Rezension: Apple-Health-Begleiter auf dem iPhone',
    intro:
      'Pajdo ist eine App für iPhone, iPad und Apple Watch, die Apple-Health-Daten liest und Fragen dazu laut Entwickler mit Apple Intelligence auf dem Gerät beantwortet. Der App Store führt sie unter dem Verkäufernamen Josip Markovic, demselben Entwickler wie [Castmates](/de/power-local-llm/castmates-review) und [Lyonesse](/de/power-local-llm/lyonesse-review); im deutschen Store heißt sie „Gewohnheiten & Fitness: Pajdo“. Sie erschien erstmals am 13. Oktober 2026 und wurde zuletzt am 6. Dezember 2026 aktualisiert (Version 1.7). Diese Rezension gibt den App-Store-Eintrag, die Website und die Datenschutzerklärung wieder, gelesen am 22. Dezember 2026.',
    metaDescription:
      'Pajdo-Rezension: kostenlose iPhone- und Apple-Watch-App, die Apple-Health-Daten erklärt und laut Entwickler auf dem Gerät antwortet. Updates, Preise.',
    twitterDescription:
      'Pajdo-Rezension: ein kostenloser, nicht quelloffener Apple-Health-Begleiter für iPhone und Apple Watch, zuletzt aktualisiert am 6. Dezember 2026. Preise, Datenschutz, Alternativen und was die Quellen nicht bestätigen.',
    audience:
      'iPhone- und Apple-Watch-Nutzer, die ihre Apple-Health-Daten von einer KI auf dem Gerät erklären lassen möchten und wissen müssen, was die App kostet, was das Telefon verlässt und was die Quellen nicht bestätigen.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pajdo Rezension',
    targetKeywords: [
      'pajdo',
      'pajdo deutsch',
      'pajdo app deutsch',
      'pajdo app erfahrungen',
      'pajdo app test',
      'apple health ki begleiter iphone',
      'ki gesundheits-app auf dem gerät',
      'apple watch schlaf hrv app',
      'pajdo vs athlytic bevel',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Watch'],
    leadAnswerBlock:
      '**Pajdo ist eine kostenlose App für iPhone und Apple Watch, die Apple-Health-Daten als eine von acht Stimmungen zeigt und laut Entwickler Fragen auf dem Gerät beantwortet.** Sie ist nicht quelloffen, erfordert iOS 26 und wurde laut App Store zuletzt am 6. Dezember 2026 aktualisiert.',
    quickAnswerTop: {
      de: {
        question: 'Bleiben Ihre Gesundheitsdaten bei Pajdo wirklich auf dem iPhone?',
        answer:
          'Laut Website und Datenschutzerklärung ja: Gesundheitsdaten, Berechnungen und die Beantwortung von Fragen bleiben auf dem Gerät, ohne Konto. Optionale Nutzungsstatistiken, der Kaufstatus und bei aktivierter Kalender-Synchronisierung Kalendereinträge können es verlassen. Außerhalb des Entwicklers kann das niemand im Code prüfen, weil die App nicht quelloffen ist.',
        bullets: [
          'Kostenlos im [App Store](https://apps.apple.com/de/app/gewohnheiten-fitness-pajdo/id6811650058) für iPhone, iPad und Apple Watch; laut Eintrag ab iOS, iPadOS und watchOS 26.0.',
          'Zuletzt aktualisiert am 6. Dezember 2026 (Version 1.7), laut Versionsverlauf im App Store.',
          'Liest Schlaf, HRV, Ruheherzfrequenz, Atemfrequenz, Handgelenktemperatur, Schritte und Workouts aus Apple Health.',
          'Vergleicht jeden Wert mit Ihrem eigenen üblichen Bereich, nicht mit Bevölkerungsdurchschnitten.',
          'Fragen beantwortet Apple Intelligence; ohne sie greift die App auf vorgefertigte Antworten zurück.',
          'Ein Wellness-Begleiter, kein Medizinprodukt: Er beschreibt Messwerte und stellt keine Diagnosen.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Pajdo?', anchor: 'what-is-pajdo' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Preise', anchor: 'pricing' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Aktuelle Updates', anchor: 'recent-updates' },
      { label: 'Weitere Apple-Watch-Gesundheits-Apps', anchor: 'vs-alternatives' },
      { label: 'Datenschutz und Netzwerknutzung', anchor: 'privacy' },
      { label: 'Vom Entwickler', anchor: 'from-the-maker' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was PromptQuorum nicht überprüfen konnte', anchor: 'who-should-not-use' },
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
            text: 'Pajdo ist ein nicht quelloffener Apple-Health-Begleiter für iPhone und Apple Watch, dessen Fragenbeantwortung laut Entwickler über Apple Intelligence auf dem Gerät läuft, ohne Konto und mit kostenloser Stufe.',
          },
          {
            type: 'plain-terms',
            text: 'Sie erlauben den Zugriff auf Apple Health, und die App zeigt, wie Ihr Schlaf, Ihr Herz und Ihre Aktivität im Vergleich zu Ihrem eigenen üblichen Bereich aussehen; danach können Sie Fragen zu den Werten stellen.',
          },
        ],
        items: [
          'Entwickler: Markovic Software, laut Presseseite ein Einzelunternehmen in Kroatien, das auch Castmates und Lyonesse herstellt; kein öffentlicher Quellcode.',
          'Pflege: Die erste Veröffentlichung erfolgte am 13. Oktober 2026, Version 1.7 am 6. Dezember 2026, laut Versionsverlauf im App Store, gelesen am 22. Dezember 2026; daher gilt keine Warnung vor einem veralteten Projekt.',
          'Erfahrungswerte: Die App-Store-Seiten für die USA, Deutschland, Japan und Korea zeigten am 22. Dezember 2026 keine Bewertungen, und PromptQuorum fand keine unabhängige Rezension.',
          'Anforderungen: iOS, iPadOS bzw. watchOS 26.0 oder neuer; eine Apple Watch ist optional, liefert aber Schlaf- und Herzdaten.',
          'Sprachen: Die App folgt der iPhone-Sprache und nennt 17, darunter Deutsch und acht der neun Sprachen dieser Website (ohne Arabisch).',
          'Prüfung durch den Hersteller: Josip Markovic, der Entwickler, hat die erste Fassung dieser Seite am 26. Oktober 2026 durchgesehen und eine Anmerkung geliefert (siehe Vom Entwickler).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf den App-Store-Eintrag sowie Website, Presseseite und Datenschutzerklärung des Entwicklers, gelesen am 22. Dezember 2026. PromptQuorum hat die App weder installiert noch getestet oder gemessen. Pajdo ist eine Wellness-App, und diese Rezension ist keine medizinische Beratung.',
          },
        ],
      },
      overview: {
        id: 'what-is-pajdo',
        title: 'Was ist Pajdo?',
        content: [
          '**Pajdo ist eine Wellness-App rund um ein kleines grünes Maskottchen, das Ihre Apple-Health-Daten als Stimmung trägt.** Die Website nennt acht Stimmungen, etwa Steady, Tired, Running warm und Couch mode, die jeweils das zugehörige Diagramm öffnen. Der Name ist kroatisch für „Kumpel“.',
          'Der Entwickler hinter Pajdo ist Josip Markovic, der PromptQuorum am 26. Oktober 2026 bestätigt hat, dass er auch [Castmates](/de/power-local-llm/castmates-review), eine Offline-Rollenspiel-App, und [Lyonesse](/de/power-local-llm/lyonesse-review), eine Transkriptions-App auf dem Gerät, entwickelt. Der App Store zeigt bei allen drei Apps denselben Verkäufernamen, und die Datenschutzerklärung nennt als Betreiber Markovic Software, obrt za usluge.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Pajdo wird über den App Store installiert; ein Android-Build, ein Desktop-Build oder Quellcode werden nicht angeboten.** Die folgenden Links sind die, die Eintrag und Entwickler-Website verwenden.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          { 'Plattform': 'iPhone, iPad, Apple Watch', 'Bezugsquelle': '[App Store](https://apps.apple.com/de/app/gewohnheiten-fitness-pajdo/id6811650058) (ab iOS, iPadOS, watchOS 26.0, 109,7 MB)' },
          { 'Plattform': 'Website', 'Bezugsquelle': '[get-pajdo.app](https://get-pajdo.app/de/)' },
          { 'Plattform': 'Datenschutzerklärung', 'Bezugsquelle': '[get-pajdo.app/privacy](https://get-pajdo.app/de/privacy/) (Datum: 29. Oktober 2026)' },
          { 'Plattform': 'Verbrauchergesundheitsdaten', 'Bezugsquelle': '[get-pajdo.app/privacy](https://get-pajdo.app/de/privacy/#consumer-health-data) (Abschnitt)' },
          { 'Plattform': 'Pressekit', 'Bezugsquelle': '[get-pajdo.app/press](https://get-pajdo.app/de/press/)' },
        ],
        note: 'Gelesene Version: 1.7, laut App-Store-Eintrag (gelesen am 22. Dezember 2026) am 6. Dezember 2026 veröffentlicht; die erste Veröffentlichung war am 13. Oktober 2026. Der Eintrag nennt zusätzlich Macs mit Apple Silicon und Apple Vision Pro als kompatibel. Die KI-Antworten erfordern ein Gerät, das Apple Intelligence unterstützt; auf anderen Geräten nutzt Pajdo laut Website vorgefertigte Antworten.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preise',
        content: [
          '**Pajdo ist kostenlos ladbar, und Pajdo Pro wird als Monats- oder Jahresabo oder als einmaliger Lifetime-Kauf verkauft.** Laut Eintrag gibt es keine kostenlose Testphase, weil die kostenlose Version zeitlich nicht begrenzt ist. Die Preise stammen aus dem deutschen App Store, gelesen am 22. Dezember 2026, und unterscheiden sich je nach Storefront.',
        ],
        columns: ['Tarif', 'Enthalten', 'Preis (DE-Store)'],
        rows: [
          { 'Tarif': 'Kostenlos', 'Enthalten': 'Alle 8 Stimmungen, 30 Tage Trends, 5 Fragen pro Woche', 'Preis (DE-Store)': '0 €' },
          { 'Tarif': 'Pro monatlich', 'Enthalten': 'Unbegrenzt Fragen, voller Verlauf, Trainingspläne', 'Preis (DE-Store)': '8,99 €/Monat' },
          { 'Tarif': 'Pro jährlich', 'Enthalten': 'Wie monatlich', 'Preis (DE-Store)': '44,99 €/Jahr' },
          { 'Tarif': 'Pro Lifetime', 'Enthalten': 'Wie monatlich, einmalig gekauft', 'Preis (DE-Store)': '79,99 €' },
        ],
        note: 'Der US-Store zeigt 7,99 $, 39,99 $ und 69,99 $; der japanische Store 1.300 ¥, 6.000 ¥ und 11.000 ¥; der brasilianische Store R$ 49,90, R$ 249,90 und R$ 499,90; der koreanische Store 12.000 ₩, 66.000 ₩ und 110.000 ₩. Die Preise waren am 26. Oktober 2026 dieselben. Abos verlängern sich, bis Sie in Ihrem Apple-Account kündigen.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Einrichtung folgt der auf Website und Eintrag beschriebenen Reihenfolge; PromptQuorum hat diese Schritte nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Gerät prüfen',
            whyItMatters: 'Pajdo erfordert iOS bzw. iPadOS 26.0 oder neuer. Für KI-Antworten muss das iPhone Apple Intelligence unterstützen; andernfalls erhalten Sie vorgefertigte Antworten.',
          },
          {
            title: 'App installieren und Apple-Health-Zugriff erlauben',
            whyItMatters: 'Die App liest nur die Apple-Health-Kategorien, die Sie freigeben, und laut Website sind weder Konto noch Registrierung nötig.',
          },
          {
            title: 'Apple Watch tragen, falls vorhanden',
            whyItMatters: 'Die Uhr ist optional, doch Schlaf- und Herzdaten stammen von ihr. Pajdo vergleicht Ihre Werte mit Ihren eigenen letzten 28 Tagen, bei HRV mit 60 Tagen.',
          },
          {
            title: 'Auf eine Stimmung tippen, um das Diagramm zu sehen',
            whyItMatters: 'Jede Stimmung öffnet die Daten dahinter, sodass Sie die Aussage selbst prüfen können.',
          },
          {
            title: 'Eine Frage stellen',
            whyItMatters: 'Die kostenlose Stufe erlaubt 5 Fragen pro Woche zu Schlaf, Herz oder Workouts; Pro hebt das Limit auf. Laut den Release Notes zu 1.3.7 und 1.5.2 zählen per Tipp beantwortete Fragen nicht zu den kostenlosen.',
          },
          {
            title: 'Einen 30-Tage-Neustart wählen',
            whyItMatters: 'Optional, ab Version 1.7: Wählen Sie ein Ziel, etwa mehr Bewegung oder besseren Schlaf. Laut Release Notes werden Tage aus Apple Health abgehakt, pro Woche ist ein Ruhetag-Pass erlaubt, und Pokale gibt es nach 7, 14, 21 und 30 Tagen.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder der folgenden Punkte stammt aus dem App-Store-Eintrag samt Release Notes, der Website oder der Datenschutzerklärung, gelesen am 22. Dezember 2026.**',
        ],
        items: [
          '**Stimmungen und Diagramme.** Acht Stimmungen fassen Ihre Daten zusammen; jede lässt sich antippen und zeigt das zugrunde liegende Diagramm.',
          '**Fragen zu Ihren Werten.** Sie fragen in einfachen Worten und erhalten Ihre eigenen Zahlen zurück; laut Website rechnet gewöhnlicher Code, und Apple Intelligence formuliert die Antwort.',
          '**Smalltalk und Gedächtnis.** Laut Release Notes zu 1.5.2 (19. November 2026) merkt sich Pajdo mit Apple Intelligence das Gespräch des Tages und zeigt eine Ansicht „What I know about you“.',
          '**Tagesbriefing und Wochenrückblick.** Ein kurzes Briefing wird jeden Morgen auf dem Gerät verfasst, und Benachrichtigungen sind auf etwa zwei pro Tag begrenzt.',
          '**Protokollieren.** Stimmung, Energie, Symptome und achtsame Minuten lassen sich per iPhone, Apple Watch oder Widget erfassen; Stimmung, Symptome und achtsame Minuten können zurück nach Apple Health geschrieben werden.',
          '**Coaching-Pläne.** Laut Release Notes: Walk to run (kostenlos, 9 Wochen), Get into riding (kostenlos, 8 Wochen mit je 3 Fahrten), ein 30-Tage-Neustart (kostenlos, seit 1.7), Wettkampfpläne aus einem Lauftrainer-Interview und für Pro Eventfahrten über 50, 100 oder 160 km.',
          '**Pro-Werkzeuge.** Trainingspläne, die sich an Schlaf und HRV anpassen und an die Apple Watch gesendet werden können, Wettkampfpläne von 5 km bis Marathon, Zwei-Wochen-Tests wie eine Koffein-Sperrzeit, Korrelationen, Trainingsbelastung, ein sich selbst verschlagwortendes Tagebuch und ein PDF-Bericht für Arztbesuche mit Trends, Symptomen, Medikamenten und Laborwerten.',
          '**Zyklusprotokoll.** Ein optionales Zyklusprotokoll samt Kalender ist vorhanden, und laut Eintrag erstellt Pajdo daraus nie Prognosen.',
        ],
      },
      recentUpdates: {
        id: 'recent-updates',
        title: 'Aktuelle Updates',
        content: [
          '**Der Versionsverlauf im App Store nennt 18 Veröffentlichungen zwischen dem 15. Oktober und dem 6. Dezember 2026; Version 1.7 ist die neueste.** Die Tabelle fasst die am 22. Dezember 2026 gelesenen Release Notes zusammen; der Entwickler schreibt sie, und PromptQuorum hat die Änderungen nicht getestet.',
        ],
        columns: ['Version', 'Veröffentlicht', 'Was sich geändert hat'],
        rows: [
          { 'Version': '1.7', 'Veröffentlicht': '6. Dezember 2026', 'Was sich geändert hat': 'Kostenloser 30-Tage-Neustart, Ruhetag-Pass, Pokale' },
          { 'Version': '1.5.2', 'Veröffentlicht': '19. November 2026', 'Was sich geändert hat': 'Smalltalk; Tagesgedächtnis; „What I know about you“' },
          { 'Version': '1.5.1', 'Veröffentlicht': '14. November 2026', 'Was sich geändert hat': 'US-Store-Name geändert in Fitness & Habit Tracker' },
          { 'Version': '1.5', 'Veröffentlicht': '12. November 2026', 'Was sich geändert hat': 'Lauftrainer-Interview für Wettkampfpläne, Wochen-Check-in' },
          { 'Version': '1.4', 'Veröffentlicht': '9. November 2026', 'Was sich geändert hat': 'Radfahren: Fahrten, Rekorde, 8-Wochen- und Eventpläne' },
          { 'Version': '1.3.8', 'Veröffentlicht': '4. November 2026', 'Was sich geändert hat': 'Pajdo\'s lab: Pro-Zwei-Wochen-Tests, z. B. Koffein-Sperrzeit' },
          { 'Version': '1.3.6', 'Veröffentlicht': '1. November 2026', 'Was sich geändert hat': 'Walk to run (kostenlos, 9 Wochen), Rückfragen' },
          { 'Version': '1.3.3', 'Veröffentlicht': '25. Oktober 2026', 'Was sich geändert hat': 'Atempausen, leichterer Wettkampfplan, Schlafbewertung' },
        ],
        note: 'Die Release Notes zu 1.5.2 und 1.7 enden mit „As always, it all stays on your device.“ Das ist die Aussage des Entwicklers; was laut Erklärung das Telefon verlässt, steht im Abschnitt Datenschutz und Netzwerknutzung.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Weitere Apple-Watch-Gesundheits-Apps',
        content: [
          '**Pajdo ist eine von mehreren Apps, die dieselben Apple-Health-Daten lesen; der Unterschied liegt in der Darstellung und darin, wo Fragen beantwortet werden.** Die Pajdo-Website sagt das auch über Athlytic und Bevel: „They all read the same Apple Health data. Pajdo turns it into a mood instead of a score, opens the chart behind every reason and lets you ask about your numbers on your iPhone.“',
          'Der Entwickler veröffentlicht außerdem einen [Vergleich von sieben Apps](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) und schreibt: „We make Pajdo, so we\'re not neutral.“ PromptQuorum fand bei Suchen auf Englisch, Koreanisch, Japanisch und Deutsch am 22. Dezember 2026 keine unabhängige Rezension und keinen Praxisvergleich zu Pajdo; die Tabelle stützt sich daher nur auf die an diesem Tag gelesenen Einträge.',
        ],
        columns: ['App', 'Preismodell', 'Kernunterschied'],
        rows: [
          { 'App': 'Pajdo', 'Preismodell': 'Kostenlos; Pro-Abo oder Lifetime', 'Kernunterschied': 'Stimmungen, Fragen laut Entwickler auf dem iPhone' },
          { 'App': '[Athlytic](https://apps.apple.com/de/app/athlytic-fitness-erholung/id1543571755)', 'Preismodell': 'Gratis-Download; Pro-Abo', 'Kernunterschied': 'Erholungs-/Belastungswerte; Fragen per Apple Intelligence' },
          { 'App': '[Bevel](https://apps.apple.com/de/app/bevel-ki-gesundheitscoach/id6456176249)', 'Preismodell': 'Gratis-Download; Pro-Abo', 'Kernunterschied': 'Werte für Erholung, Schlaf, Belastung, Stress, Ernährung' },
          { 'App': '[Apple Health App](https://www.apple.com/de/health/)', 'Preismodell': 'Auf dem iPhone vorinstalliert', 'Kernunterschied': 'Tagesform- und Schlafwerte laut Apples Health-Seite' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Die Datenschutzerklärung mit Datum vom 29. Oktober 2026 sagt, Gesundheitsdaten verließen das Telefon nie und keine Ihrer Daten gingen „an uns, an Analysedienste, an iCloud oder an einen KI-Dienst in der Cloud“.** Sie ergänzt, die KI, die Ihre Fragen beantwortet, laufe ebenfalls auf Ihrem Gerät, Gesundheitsdaten und das, was Pajdo lernt, blieben außerhalb von iCloud und Geräte-Backups, sodass ein neues Telefon bei null beginnt, und iPhone und Apple Watch tauschten Daten verschlüsselt aus.',
          'Laut Erklärung ist das, was das Telefon verlässt, begrenzt. Nutzungsanalysen gehen nur mit Ihrer Einwilligung an Mixpanel, gespeichert in der EU, unter einer zufälligen ID und ohne Gesundheitswerte oder Tagebuchtext, und werden nach zwei Jahren gelöscht. RevenueCat erhält den Kaufstatus und eine anonyme ID, Apple wickelt Zahlungen ab, und Vercel hostet die Website. Wenn Sie Nutzungsstatistiken teilen und Feedback senden, werden laut Erklärung E-Mail-Adressen, Telefonnummern und andere Zahlen zuvor entfernt. „Delete all data“ in den Einstellungen entfernt, was auf dem Gerät liegt.',
          'Die Erklärung nennt einige Lesezugriffe und Ausnahmen: Radleistung und FTP, Periodentage für die Zyklus-Wahrnehmung, einen optionalen Import eines Apple-Health-Exports und die optionale Funktion „Runs in my calendar“, bei der die Synchronisierung mit iCloud- oder Google-Kalender Einträge vom Telefon wegbringt. Das Datenschutzlabel im App Store lautet „Nicht mit dir verknüpfte Daten“ und nennt Geräte-ID und Interaktionsdaten für Analysen; dieses Label gibt der Entwickler selbst an.',
          'Die Erklärung verweist auf die kroatische Datenschutzbehörde AZOP als mögliche Aufsichtsbehörde und enthält einen Abschnitt zu Verbrauchergesundheitsdaten, der den US-Bundesstaat Washington nennt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die App ist nicht quelloffen, daher lassen sich diese Angaben nicht im Code prüfen, und PromptQuorum hat den Netzwerkverkehr nicht geprüft. Wer sensible Gesundheitsdaten verarbeitet, sollte das Verhalten auf dem eigenen Gerät prüfen.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          'Josip Markovic, der Entwickler von Pajdo, hat den Entwurf dieser Rezension am 26. Oktober 2026 durchgesehen und die folgende Anmerkung geschickt. Sie wird als Aussage des Entwicklers wiedergegeben, nicht als unabhängige redaktionelle Bewertung von PromptQuorum. Die am 22. Dezember 2026 ergänzten Abschnitte zu Versionen, Alternativen und Quellen waren nicht Teil dieser Durchsicht. Er ergänzt, dass die Gesundheitsdaten das Telefon nie verlassen, weder zu ihm noch zu iCloud noch zu einem Cloud-KI-Dienst; PromptQuorum konnte das im Code nicht überprüfen, weil die App nicht quelloffen ist:',
          '„Ich wollte meine Apple-Watch-Daten so erklärt bekommen, wie ein Freund es tun würde, ohne meine Gesundheitsdaten irgendwohin zu schicken. Deshalb werden die Zahlen von einfachem Code berechnet, Apples Modell auf dem Gerät formuliert sie nur in Worte, und Pajdos Gesicht zeigt auf einen Blick, wie es Ihnen geht. Es ist ein Wellness-Begleiter, keine medizinische App, und es stellt nie Diagnosen. Als Nächstes folgt mehr Coaching für Läufer und für den Schlaf, basierend darauf, was die Leute tatsächlich fragen.“',
        ],
        note: '— Josip Markovic, Entwickler',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Apple-Watch-Besitzer, die ihren Schlaf und ihre HRV erklärt haben möchten.** Hinter jeder Aussage steht ein Diagramm.',
          '**Menschen, die Gesundheitsdaten lieber auf dem Telefon behalten.** Laut Entwickler wird nichts hochgeladen, mit den Einschränkungen im Datenschutzabschnitt.',
          '**Läufer und Radeinsteiger, die erholungsbasierte Pläne wünschen.** Die Wettkampfpläne und Trainingsvorschläge sind Pro-Funktionen; die Einsteigerpläne für Walk to run und Radfahren sind laut Release Notes kostenlos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was PromptQuorum nicht überprüfen konnte',
        items: [
          '**Qualität im Praxistest.** PromptQuorum hat die App nicht ausgeführt; die Treffsicherheit der Stimmungen, die Qualität der Antworten und der Akkuverbrauch sind nicht bewertet.',
          '**Die Aussage zur KI auf dem Gerät.** Die Website nennt Apple Intelligence, die Erklärung sagt nur, die KI laufe auf dem Gerät, und Modelldetails fehlen; nichts davon lässt sich im Code prüfen.',
          '**Quellcode und Lizenz.** Die App ist nicht quelloffen, ein öffentliches Repository wurde nicht gefunden.',
          '**Datenverkehr.** PromptQuorum hat den Netzwerkverkehr nicht geprüft; die in der Erklärung beschriebenen Analysen sind daher nicht unabhängig verifiziert.',
          '**Erfahrungswerte.** Die App erschien erstmals im Oktober 2026, die App-Store-Seiten für die USA, Deutschland, Japan und Korea zeigten am 22. Dezember 2026 keine Bewertungen, und eine Support-Zusage gibt es nicht.',
          '**Medizinische Nutzung.** Der Entwickler erklärt, sie sei kein Medizinprodukt und stelle nie Diagnosen; sprechen Sie dauerhafte Veränderungen mit einer Ärztin oder einem Arzt an.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Brauche ich eine Apple Watch?',
            a: 'Nein. Die Website nennt die Uhr optional; sie liefert zusätzlich Schlaf- und Herzdaten und ermöglicht die Watch-App, Komplikationen und an das Handgelenk gesendete Trainingspläne.',
          },
          {
            q: 'Funktioniert Pajdo ohne Apple Intelligence?',
            a: 'Teilweise. Laut Website nutzt die App ohne Apple Intelligence vorgefertigte Antworten statt generierter; die Stimmungen und Diagramme berechnet gewöhnlicher Code.',
          },
          {
            q: 'Gibt es Pajdo auf Deutsch, und welche Sprachen werden unterstützt?',
            a: 'Ja. Website und Eintrag nennen 17 Sprachen, darunter Deutsch, Englisch, Französisch, Spanisch, Portugiesisch, Japanisch, Koreanisch und Chinesisch; die App folgt der auf dem iPhone eingestellten Sprache. Der deutsche App-Store-Eintrag heißt „Gewohnheiten & Fitness: Pajdo“ (Preise 8,99 €, 44,99 € und 79,99 €), die Website gibt es auf Deutsch unter [get-pajdo.app/de](https://get-pajdo.app/de/). Arabisch gehört nicht zu den Sprachen.',
          },
          {
            q: 'Ist Pajdo eine medizinische App?',
            a: 'Nein. Der Entwickler nennt sie einen Wellness-Begleiter, der Ihre Messwerte beschreibt und nie diagnostiziert, und der Eintrag stuft sie ab 13 ein (auf dem koreanischen Store ab 12).',
          },
          {
            q: 'Stammt sie vom selben Entwickler wie Castmates und Lyonesse?',
            a: 'Ja, laut der E-Mail des Entwicklers an PromptQuorum vom 26. Oktober 2026 und dem identischen Verkäufernamen im App Store. Die Website selbst erwähnt die anderen Apps nicht.',
          },
          {
            q: 'Wird Pajdo noch aktualisiert?',
            a: 'Laut Versionsverlauf im App Store, gelesen am 22. Dezember 2026, ja: Version 1.7 erschien am 6. Dezember 2026, nach Veröffentlichungen im Abstand weniger Tage seit dem 15. Oktober 2026. PromptQuorum zeigt eine Warnung für Apps ohne Update seit mehr als drei Monaten; sie trifft hier nicht zu.',
          },
          {
            q: 'Wie unterscheidet sich Pajdo von Athlytic oder Bevel?',
            a: 'Laut Pajdo-Website lesen alle drei dieselben Apple-Health-Daten; Pajdo zeigt eine Stimmung statt eines Werts und lässt Sie auf dem iPhone Fragen zu Ihren Zahlen stellen. Laut ihren App-Store-Einträgen stehen bei Athlytic und Bevel Erholungswerte im Mittelpunkt, beide sind kostenlos ladbar mit Pro-Abo. PromptQuorum hat sie nicht im Praxistest verglichen.',
          },
          {
            q: 'Warum heißt die App im App Store „Gewohnheiten & Fitness: Pajdo“?',
            a: 'Laut den Release Notes zu 1.5.1 (14. November 2026) hat Pajdo im App Store einen neuen Namen, damit Menschen, die einen Gesundheits- und Schlaf-Tracker suchen, die App finden; alles funktioniere wie zuvor. Der Titel unterscheidet sich je nach Storefront, im US-Store lautet er „Fitness & Habit Tracker: Pajdo“.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Pajdo ist ein kostenloser Apple-Health-Begleiter, der laut Entwickler Fragen über Apple Intelligence auf dem iPhone beantwortet, mit acht Stimmungen, Diagrammen hinter jeder Aussage, kostenlosen Coaching-Plänen und Pro-Werkzeugen für die Trainingsplanung. Die App wurde am 6. Dezember 2026 zuletzt aktualisiert und wird aktiv veröffentlicht, daher gilt keine Warnung vor einem veralteten Projekt. Dagegen steht: Die App ist nicht quelloffen, jung, auf den am 22. Dezember 2026 gelesenen App-Store-Seiten der USA, Deutschlands, Japans und Koreas ohne Bewertungen, erfordert iOS 26, und die Aussage zur Ausführung auf dem Gerät lässt sich nicht prüfen. Sie eignet sich für Apple-Watch-Besitzer, die ihre Werte erklärt haben möchten und eine junge, geschlossene App akzeptieren; wer die übrigen Apps desselben Entwicklers sucht, findet sie in der [Lyonesse-Rezension](/de/power-local-llm/lyonesse-review).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Pajdo im App Store](https://apps.apple.com/de/app/gewohnheiten-fitness-pajdo/id6811650058) — Preis, Versionsverlauf, Release Notes, Anforderungen, Altersfreigabe, Datenschutzlabel und In-App-Käufe, gelesen am 22. Dezember 2026.',
          '[Pajdo-Website](https://get-pajdo.app/de/) — Funktionen, Tarife, Angaben zu KI und Datenschutz sowie Sprachen, gelesen am 22. Dezember 2026.',
          '[Pajdo-Datenschutzerklärung](https://get-pajdo.app/de/privacy/) — Betreiber, Datenverarbeitung, Analysen und Aufbewahrung, Datum 29. Oktober 2026, gelesen am 22. Dezember 2026.',
          '[Pajdo-Presseseite](https://get-pajdo.app/de/press/) — Standort des Entwicklers und Pressekit, gelesen am 22. Dezember 2026.',
          '[Pajdo-Vergleichsseite](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) — der eigene Vergleich von sieben Apps durch den Entwickler (auf Englisch), gelesen am 22. Dezember 2026.',
          '[Athlytic](https://apps.apple.com/de/app/athlytic-fitness-erholung/id1543571755) und [Bevel](https://apps.apple.com/de/app/bevel-ki-gesundheitscoach/id6456176249) im App Store — Preismodell und Funktionen, gelesen am 22. Dezember 2026.',
          '[Apple Health](https://www.apple.com/de/health/) — Apples Beschreibung der Health-App, gelesen am 22. Dezember 2026.',
          'E-Mail des Entwicklers an PromptQuorum, 26. Oktober 2026 — bestätigt, dass es derselbe Entwickler wie bei Castmates und Lyonesse ist, und liefert die Anmerkung des Herstellers; nicht unabhängig überprüft.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Lyonesse-Rezension](/de/power-local-llm/lyonesse-review) — die Transkriptions- und Dokumenten-Chat-App auf dem Gerät vom selben Entwickler.',
          '[Castmates-Rezension](/de/power-local-llm/castmates-review) — die Offline-KI-Charakterchat-App vom selben Entwickler.',
          '[Lokale KI auf dem iPhone: Leitfaden](/de/power-local-llm/local-ai-on-iphone-guide) — was lokale KI auf dem iPhone kann und was nicht.',
          '[Die besten lokalen LLM-Apps für iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — die breitere Übersicht für das iPhone.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pajdo-review-hero-es.webp',
    title: 'Reseña de Pajdo: compañero de Apple Health con IA en el dispositivo, según su desarrollador',
    seoTitle: 'Reseña de Pajdo: compañero de Apple Health en el iPhone',
    intro:
      'Pajdo es una app para iPhone, iPad y Apple Watch que lee los datos de Apple Health y, según su desarrollador, responde preguntas sobre ellos con Apple Intelligence en el dispositivo. Figura con el nombre de vendedor Josip Markovic, el mismo desarrollador de [Castmates](/es/power-local-llm/castmates-review) y [Lyonesse](/es/power-local-llm/lyonesse-review); en la tienda española se llama «Hábitos y fitness: Pajdo». Se lanzó el 13 de octubre de 2026 y se actualizó por última vez el 6 de diciembre de 2026 (versión 1.7). Esta reseña refleja su ficha del App Store, su sitio web y su política de privacidad, leídos el 22 de diciembre de 2026.',
    metaDescription:
      'Reseña de Pajdo: app gratis para iPhone y Apple Watch que explica datos de Apple Health y, según su desarrollador, responde en el dispositivo. Precios.',
    twitterDescription:
      'Reseña de Pajdo: un compañero de Apple Health gratuito y de código cerrado para iPhone y Apple Watch, actualizado por última vez el 6 de diciembre de 2026. Precios, privacidad, alternativas y lo que las fuentes no confirman.',
    audience:
      'Personas con iPhone y Apple Watch que quieren que una IA en el dispositivo les explique sus datos de Apple Health y necesitan saber cuánto cuesta, qué sale del teléfono y qué no confirman las fuentes.',
    readTime: '9 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Pajdo',
    targetKeywords: [
      'pajdo app',
      'reseña pajdo app',
      'pajdo apple watch',
      'compañero ia apple health iphone',
      'app de salud con ia en el dispositivo',
      'app de sueño y hrv para apple watch',
      'pajdo vs athlytic bevel',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Watch'],
    leadAnswerBlock:
      '**Pajdo es una app gratuita para iPhone y Apple Watch que muestra datos de Apple Health como uno de ocho estados de ánimo y, según su desarrollador, responde en el dispositivo.** Es de código cerrado, requiere iOS 26 y se actualizó el 6 de diciembre de 2026.',
    quickAnswerTop: {
      es: {
        question: '¿Pajdo mantiene de verdad tus datos de salud en el iPhone?',
        answer:
          'Según su sitio web y su política de privacidad, sí: los datos de salud, los cálculos y las respuestas a las preguntas se quedan en el dispositivo, sin cuenta. Las estadísticas de uso opcionales, el estado de la compra y, si activas la sincronización del calendario, las entradas del calendario pueden salir. Nadie ajeno al desarrollador puede comprobarlo en el código, porque la app es de código cerrado.',
        bullets: [
          'Gratis en el [App Store](https://apps.apple.com/es/app/h%C3%A1bitos-y-fitness-pajdo/id6811650058) para iPhone, iPad y Apple Watch; según la ficha, requiere iOS, iPadOS y watchOS 26.0 o posterior.',
          'Última actualización el 6 de diciembre de 2026 (versión 1.7), según el historial de versiones del App Store.',
          'Lee de Apple Health el sueño, la HRV, la frecuencia cardíaca en reposo, la frecuencia respiratoria, la temperatura de la muñeca, los pasos y los entrenamientos.',
          'Compara cada cifra con tu propio rango habitual, no con promedios de la población.',
          'Las preguntas las responde Apple Intelligence; sin ella, la app recurre a respuestas predefinidas.',
          'Es un compañero de bienestar, no un producto sanitario: describe mediciones y no diagnostica.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Pajdo?', anchor: 'what-is-pajdo' },
      { label: 'Dónde conseguirla', anchor: 'get-it' },
      { label: 'Precios', anchor: 'pricing' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Actualizaciones recientes', anchor: 'recent-updates' },
      { label: 'Otras apps de salud para Apple Watch', anchor: 'vs-alternatives' },
      { label: 'Privacidad y uso de red', anchor: 'privacy' },
      { label: 'La palabra del desarrollador', anchor: 'from-the-maker' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que PromptQuorum no pudo verificar', anchor: 'who-should-not-use' },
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
            text: 'Pajdo es un compañero de Apple Health de código cerrado para iPhone y Apple Watch que, según su desarrollador, ejecuta las respuestas a tus preguntas en el dispositivo mediante Apple Intelligence, sin cuenta y con un nivel gratuito.',
          },
          {
            type: 'plain-terms',
            text: 'Das acceso a Apple Health y la app muestra cómo se comparan tu sueño, tu corazón y tu actividad con tu propio rango habitual; después puedes hacer preguntas sobre las cifras.',
          },
        ],
        items: [
          'Desarrollador: Markovic Software, un negocio de autónomo en Croacia según su página de prensa, que también hace Castmates y Lyonesse; sin código fuente público.',
          'Mantenimiento: primer lanzamiento el 13 de octubre de 2026 y versión 1.7 el 6 de diciembre de 2026, según el historial de versiones del App Store leído el 22 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Historial: las fichas del App Store de EE. UU., Alemania, Japón y Corea no mostraban valoraciones el 22 de diciembre de 2026, y PromptQuorum no encontró ninguna reseña independiente.',
          'Requisitos: iOS, iPadOS y watchOS 26.0 o posterior; un Apple Watch es opcional, pero aporta datos de sueño y de corazón.',
          'Idiomas: la app sigue el idioma del iPhone y enumera 17, entre ellos ocho de los nueve idiomas de este sitio (no el árabe).',
          'Revisión del creador: Josip Markovic, el desarrollador, revisó la primera versión de esta página el 26 de octubre de 2026 y aportó una nota (véase «La palabra del desarrollador»).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en la ficha del App Store, el sitio web, la página de prensa y la política de privacidad del desarrollador, leídos el 22 de diciembre de 2026. PromptQuorum no ha instalado, probado ni medido la app. Pajdo es una app de bienestar y esta reseña no es asesoramiento médico.',
          },
        ],
      },
      overview: {
        id: 'what-is-pajdo',
        title: '¿Qué es Pajdo?',
        content: [
          '**Pajdo es una app de bienestar construida en torno a una pequeña mascota verde que lleva tus datos de Apple Health puestos como un estado de ánimo.** El sitio web enumera ocho estados, como Steady, Tired, Running warm y Couch mode, y cada uno abre el gráfico que hay detrás. El nombre significa «colega» en croata.',
          'El desarrollador de Pajdo es Josip Markovic, que confirmó a PromptQuorum el 26 de octubre de 2026 que también hace [Castmates](/es/power-local-llm/castmates-review), una app de rol sin conexión, y [Lyonesse](/es/power-local-llm/lyonesse-review), una app de transcripción en el dispositivo. El App Store muestra el mismo nombre de vendedor en las tres apps, y la política de privacidad nombra al operador como Markovic Software, obrt za usluge.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Pajdo se instala desde el App Store; no se ofrece versión para Android, para escritorio ni código fuente.** Los enlaces de abajo son los que usan la ficha y el sitio del desarrollador.',
        ],
        columns: ['Plataforma', 'Dónde conseguirla'],
        rows: [
          { 'Plataforma': 'iPhone, iPad, Apple Watch', 'Dónde conseguirla': '[App Store](https://apps.apple.com/es/app/h%C3%A1bitos-y-fitness-pajdo/id6811650058) (iOS, iPadOS, watchOS 26.0 o posterior, 109,7 MB)' },
          { 'Plataforma': 'Sitio web', 'Dónde conseguirla': '[get-pajdo.app](https://get-pajdo.app/es/)' },
          { 'Plataforma': 'Política de privacidad', 'Dónde conseguirla': '[get-pajdo.app/privacy](https://get-pajdo.app/es/privacy/) (fecha: 29 de octubre de 2026)' },
          { 'Plataforma': 'Datos de salud del consumidor', 'Dónde conseguirla': '[get-pajdo.app/privacy](https://get-pajdo.app/es/privacy/#consumer-health-data) (sección)' },
          { 'Plataforma': 'Kit de prensa', 'Dónde conseguirla': '[get-pajdo.app/press](https://get-pajdo.app/es/press/)' },
        ],
        note: 'Versión leída: 1.7, publicada el 6 de diciembre de 2026 según la ficha del App Store leída el 22 de diciembre de 2026; el primer lanzamiento fue el 13 de octubre de 2026. La ficha indica además compatibilidad con Mac con chip Apple y con Apple Vision Pro. Las respuestas de IA requieren un dispositivo compatible con Apple Intelligence; en otros dispositivos, según el sitio web, Pajdo usa respuestas predefinidas.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precios',
        content: [
          '**Pajdo se descarga gratis, y Pajdo Pro se vende como suscripción mensual o anual o como compra única de por vida.** La ficha dice que no hay prueba gratuita porque la versión gratuita no tiene límite de tiempo. Los precios de abajo son del App Store de España, leídos el 22 de diciembre de 2026, y varían según la tienda.',
        ],
        columns: ['Plan', 'Qué incluye', 'Precio (tienda ES)'],
        rows: [
          { 'Plan': 'Gratis', 'Qué incluye': 'Los 8 estados, 30 días de tendencias, 5 preguntas por semana', 'Precio (tienda ES)': '0 €' },
          { 'Plan': 'Pro mensual', 'Qué incluye': 'Preguntas ilimitadas, historial, planes de entrenamiento', 'Precio (tienda ES)': '8,99 €/mes' },
          { 'Plan': 'Pro anual', 'Qué incluye': 'Igual que el mensual', 'Precio (tienda ES)': '44,99 €/año' },
          { 'Plan': 'Pro de por vida', 'Qué incluye': 'Igual que el mensual, pago único', 'Precio (tienda ES)': '79,99 €' },
        ],
        note: 'La tienda de EE. UU. muestra 7,99 $, 39,99 $ y 69,99 $; las de Alemania y Francia, los mismos importes en euros que la de España; la de Japón, 1.300 ¥, 6.000 ¥ y 11.000 ¥; la de Brasil, R$ 49,90, R$ 249,90 y R$ 499,90; la de Corea, 12.000 ₩, 66.000 ₩ y 110.000 ₩. Los precios eran los mismos el 26 de octubre de 2026. Las suscripciones se renuevan hasta que las canceles en tu cuenta de Apple.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**La configuración sigue el orden descrito en el sitio web y la ficha; PromptQuorum no ha ejecutado estos pasos.**',
        ],
        numberedItems: [
          {
            title: 'Comprueba tu dispositivo',
            whyItMatters: 'Pajdo necesita iOS o iPadOS 26.0 o posterior. Para las respuestas de IA, el iPhone debe ser compatible con Apple Intelligence; de lo contrario, obtienes respuestas predefinidas.',
          },
          {
            title: 'Instala la app y permite el acceso a Apple Health',
            whyItMatters: 'La app lee solo las categorías de Apple Health que permites y, según el sitio web, no hace falta cuenta ni registro.',
          },
          {
            title: 'Usa el Apple Watch, si tienes uno',
            whyItMatters: 'El reloj es opcional, pero los datos de sueño y de corazón vienen de él. Pajdo compara tus cifras con tus propios últimos 28 días, o 60 días en el caso de la HRV.',
          },
          {
            title: 'Toca un estado de ánimo para ver el gráfico',
            whyItMatters: 'Cada estado abre los datos que hay detrás, para que puedas comprobar el hallazgo tú mismo.',
          },
          {
            title: 'Haz una pregunta',
            whyItMatters: 'El plan gratuito permite 5 preguntas por semana sobre tu sueño, tu corazón o tus entrenamientos; Pro elimina el límite. Según las notas de las versiones 1.3.7 y 1.5.2, las preguntas que respondes con un toque no gastan las gratuitas.',
          },
          {
            title: 'Elige un nuevo comienzo de 30 días',
            whyItMatters: 'Opcional, desde la versión 1.7: elige un objetivo, como moverte más o dormir mejor. Según las notas de la versión, los días se marcan desde Apple Health, se permite un pase de descanso por semana y hay trofeos a los 7, 14, 21 y 30 días.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede de la ficha del App Store y sus notas de versión, del sitio web o de la política de privacidad, leídos el 22 de diciembre de 2026.**',
        ],
        items: [
          '**Estados de ánimo y gráficos.** Ocho estados resumen tus datos; cada uno se puede tocar y muestra el gráfico subyacente.',
          '**Preguntas sobre tus cifras.** Preguntas con tus propias palabras y recibes tus propias cifras; según el sitio web, el cálculo lo hace código simple y Apple Intelligence redacta la respuesta.',
          '**Charla y memoria.** Según las notas de la versión 1.5.2 (19 de noviembre de 2026), con Apple Intelligence Pajdo recuerda la conversación del día y muestra una vista «What I know about you».',
          '**Resumen diario y repaso semanal.** Cada mañana se redacta un resumen breve en el dispositivo, y las notificaciones se limitan a unas dos al día.',
          '**Registros.** El ánimo, la energía, los síntomas y los minutos de atención plena se pueden registrar desde el iPhone, el Apple Watch o un widget; el ánimo, los síntomas y los minutos de atención plena pueden escribirse de vuelta en Apple Health.',
          '**Planes de entrenamiento guiado.** Según las notas de la versión: Walk to run (gratis, 9 semanas), Get into riding (gratis, 8 semanas de 3 salidas), un nuevo comienzo de 30 días (gratis, desde la 1.7), planes de carrera a partir de una entrevista con un entrenador de running y, en Pro, salidas en bici de 50, 100 o 160 km.',
          '**Herramientas Pro.** Planes de entrenamiento que se adaptan al sueño y a la HRV y se pueden enviar al Apple Watch, planes de carrera de 5K a maratón, pruebas de dos semanas como un límite horario para la cafeína, correlaciones, carga de entrenamiento, un diario que se etiqueta solo y un informe en PDF para las consultas médicas con tendencias, síntomas, medicamentos y resultados de laboratorio.',
          '**Registro del ciclo.** Existe un registro y calendario del ciclo opcional, y la ficha dice que Pajdo nunca hace predicciones a partir de él.',
        ],
      },
      recentUpdates: {
        id: 'recent-updates',
        title: 'Actualizaciones recientes',
        content: [
          '**El historial de versiones del App Store enumera 18 lanzamientos entre el 15 de octubre y el 6 de diciembre de 2026, y la versión 1.7 es la más reciente.** La tabla resume las notas de versión leídas el 22 de diciembre de 2026; las escribe el desarrollador, y PromptQuorum no ha probado los cambios.',
        ],
        columns: ['Versión', 'Publicada', 'Qué cambió'],
        rows: [
          { 'Versión': '1.7', 'Publicada': '6 de diciembre de 2026', 'Qué cambió': 'Nuevo comienzo gratis de 30 días, pase de descanso, trofeos' },
          { 'Versión': '1.5.2', 'Publicada': '19 de noviembre de 2026', 'Qué cambió': 'Charla; memoria diaria; «What I know about you»' },
          { 'Versión': '1.5.1', 'Publicada': '14 de noviembre de 2026', 'Qué cambió': 'Nombre en la tienda de EE. UU.: Fitness & Habit Tracker' },
          { 'Versión': '1.5', 'Publicada': '12 de noviembre de 2026', 'Qué cambió': 'Entrevista de running para planes, balance semanal' },
          { 'Versión': '1.4', 'Publicada': '9 de noviembre de 2026', 'Qué cambió': 'Ciclismo: salidas, récords, planes de 8 semanas y de evento' },
          { 'Versión': '1.3.8', 'Publicada': '4 de noviembre de 2026', 'Qué cambió': 'Pajdo\'s lab: pruebas Pro de dos semanas, p. ej. cafeína' },
          { 'Versión': '1.3.6', 'Publicada': '1 de noviembre de 2026', 'Qué cambió': 'Walk to run (gratis, 9 semanas), preguntas de seguimiento' },
          { 'Versión': '1.3.3', 'Publicada': '25 de octubre de 2026', 'Qué cambió': 'Pausas de respiración, plan más suave, valorar el sueño' },
        ],
        note: 'Las notas de las versiones 1.5.2 y 1.7 terminan con «As always, it all stays on your device.» Es una afirmación del desarrollador; lo que según la política sale del teléfono está en Privacidad y uso de red.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Otras apps de salud para Apple Watch',
        content: [
          '**Pajdo es una de varias apps que leen los mismos datos de Apple Health, así que la diferencia está en la presentación y en dónde se responden las preguntas.** El sitio web de Pajdo dice lo mismo de Athlytic y Bevel: «They all read the same Apple Health data. Pajdo turns it into a mood instead of a score, opens the chart behind every reason and lets you ask about your numbers on your iPhone.»',
          'El desarrollador también publica una [comparación de siete apps](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) y escribe «We make Pajdo, so we\'re not neutral.» PromptQuorum no encontró ninguna reseña independiente ni comparación práctica de Pajdo en búsquedas en inglés, coreano, japonés y alemán el 22 de diciembre de 2026, así que la tabla usa solo las fichas leídas ese día.',
        ],
        columns: ['App', 'Modelo de precio', 'Diferencia principal'],
        rows: [
          { 'App': 'Pajdo', 'Modelo de precio': 'Gratis; Pro por suscripción o de por vida', 'Diferencia principal': 'Estados; respuestas en el iPhone, según el desarrollador' },
          { 'App': '[Athlytic](https://apps.apple.com/es/app/athlytic-forma-y-recuperaci%C3%B3n/id1543571755)', 'Modelo de precio': 'Descarga gratis; suscripción Pro', 'Diferencia principal': 'Recuperación y esfuerzo; preguntas con Apple Intelligence' },
          { 'App': '[Bevel](https://apps.apple.com/es/app/bevel-coach-de-salud-ia/id6456176249)', 'Modelo de precio': 'Descarga gratis; suscripción Pro', 'Diferencia principal': 'Recuperación, sueño, esfuerzo, estrés, nutrición' },
          { 'App': '[App Salud de Apple](https://www.apple.com/es/health/)', 'Modelo de precio': 'Preinstalada en el iPhone', 'Diferencia principal': 'Preparación y sueño, según la página de Apple' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de red',
        content: [
          '**La política de privacidad, con fecha del 29 de octubre de 2026, dice que los datos de salud nunca salen del teléfono y que ninguno de tus datos va «a nosotros, a analítica, a iCloud ni a un servicio de IA en la nube».** Añade que la IA que responde a tus preguntas también se ejecuta en tu dispositivo, que los datos de salud y lo que Pajdo aprende se mantienen fuera de iCloud y de las copias de seguridad del dispositivo, de modo que un teléfono nuevo empieza de cero, y que el iPhone y el Apple Watch intercambian datos cifrados.',
          'Según la política, lo que sale del teléfono es limitado. La analítica de uso va a Mixpanel, almacenada en la UE, solo si das tu consentimiento, con un ID aleatorio y sin valores de salud ni texto del diario, y se borra a los dos años. RevenueCat recibe el estado de la compra y un ID anónimo, Apple gestiona los pagos y Vercel aloja el sitio web. Si compartes estadísticas de uso y envías comentarios, la política dice que antes se eliminan los correos, teléfonos y otros números. «Delete all data» en los ajustes borra lo que hay en el dispositivo.',
          'La política enumera algunas lecturas y excepciones: potencia y FTP de ciclismo, días de regla para la conciencia del ciclo, una importación opcional de una exportación de Apple Health y una función opcional «Runs in my calendar», en la que la sincronización con el calendario de iCloud o Google saca entradas del teléfono. La etiqueta de privacidad del App Store dice «Datos no vinculados contigo» y enumera el ID del dispositivo y datos de interacción con el producto para analítica; esa etiqueta la declara el propio desarrollador.',
          'La política señala a la autoridad croata de protección de datos AZOP como posible regulador y tiene una sección de datos de salud del consumidor que cita el estado de Washington.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La app es de código cerrado, así que ninguna de estas afirmaciones puede comprobarse en el código, y PromptQuorum no ha auditado el tráfico de red. Quien maneje datos de salud sensibles debería verificar el comportamiento en su propio dispositivo.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La palabra del desarrollador',
        content: [
          'Josip Markovic, el desarrollador de Pajdo, revisó el borrador de esta reseña el 26 de octubre de 2026 y envió la nota siguiente. Se presenta como palabras del propio desarrollador, no como valoración editorial independiente de PromptQuorum. Las secciones de versiones, alternativas y fuentes añadidas el 22 de diciembre de 2026 no formaron parte de esa revisión. Añade que los datos de salud nunca salen del teléfono: ni hacia él, ni hacia iCloud, ni hacia un servicio de IA en la nube; PromptQuorum no pudo verificarlo en el código, porque la app es de código cerrado:',
          '«Quería que mis datos del Apple Watch me los explicaran como lo haría un amigo, sin enviar mis datos de salud a ninguna parte. Por eso las cifras las calcula código simple, el modelo de Apple en el dispositivo solo las pone en palabras, y la carita de Pajdo muestra de un vistazo cómo estás. Es un compañero de bienestar, no una app médica, y nunca diagnostica. Lo siguiente es más coaching para corredores y para el sueño, según lo que la gente le pregunte de verdad.»',
        ],
        note: '— Josip Markovic, desarrollador',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas con Apple Watch que quieren que les expliquen su sueño y su HRV.** Detrás de cada hallazgo hay un gráfico.',
          '**Quienes prefieren que los datos de salud se queden en el teléfono.** El desarrollador dice que no se sube nada, con las salvedades de la sección de privacidad.',
          '**Corredores y ciclistas principiantes que quieren planes basados en la recuperación.** Los planes de carrera y las sugerencias de entrenamiento son funciones Pro; los planes de iniciación para caminar a correr y para montar en bici son gratuitos según las notas de la versión.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que PromptQuorum no pudo verificar',
        items: [
          '**Calidad en el uso real.** PromptQuorum no ejecutó la app, así que no se evalúan la precisión de los estados de ánimo, la calidad de las respuestas ni el uso de batería.',
          '**La afirmación sobre la IA en el dispositivo.** El sitio web nombra Apple Intelligence, la política solo dice que la IA se ejecuta en el dispositivo y no se dan detalles del modelo; nada de esto puede comprobarse en el código.',
          '**Código fuente y licencia.** La app es de código cerrado y no se encontró ningún repositorio público.',
          '**Tráfico.** PromptQuorum no ha auditado el tráfico de red, por lo que la analítica descrita en la política no está verificada de forma independiente.',
          '**Historial.** La app se lanzó en octubre de 2026, las fichas del App Store de EE. UU., Alemania, Japón y Corea no mostraban valoraciones el 22 de diciembre de 2026 y no se da ningún compromiso de soporte.',
          '**Uso médico.** El desarrollador afirma que no es un producto sanitario y que nunca diagnostica; habla con un médico si los cambios persisten.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito un Apple Watch?',
            a: 'No. El sitio web lo llama opcional; aporta datos de sueño y de corazón y habilita la app del reloj, las complicaciones y los planes de entrenamiento enviados a la muñeca.',
          },
          {
            q: '¿Pajdo funciona sin Apple Intelligence?',
            a: 'En parte. Según el sitio web, sin Apple Intelligence la app usa respuestas predefinidas en lugar de respuestas generadas; los estados de ánimo y los gráficos los calcula código simple.',
          },
          {
            q: '¿Qué idiomas admite y hay versión en español?',
            a: 'El sitio web y la ficha nombran 17 idiomas, entre ellos español, inglés, alemán, francés, portugués, japonés, coreano y chino; la app sigue el idioma configurado en el iPhone. La ficha española se llama «Hábitos y fitness: Pajdo» (8,99 €, 44,99 € y 79,99 €) y el sitio web existe en español en [get-pajdo.app/es](https://get-pajdo.app/es/). El árabe no está entre los idiomas.',
          },
          {
            q: '¿Pajdo es una app médica?',
            a: 'No. El desarrollador la describe como un compañero de bienestar que describe tus mediciones y nunca diagnostica, y la ficha la clasifica para mayores de 13 (de 12 en la tienda coreana).',
          },
          {
            q: '¿Es del mismo desarrollador que Castmates y Lyonesse?',
            a: 'Sí, según el correo del desarrollador a PromptQuorum del 26 de octubre de 2026 y el mismo nombre de vendedor en el App Store. El propio sitio web no menciona las otras apps.',
          },
          {
            q: '¿Pajdo se sigue actualizando?',
            a: 'Según el historial de versiones del App Store, leído el 22 de diciembre de 2026, sí: la versión 1.7 salió el 6 de diciembre de 2026, tras lanzamientos cada pocos días desde el 15 de octubre de 2026. PromptQuorum muestra una advertencia para las apps sin actualizar en más de tres meses; aquí no se aplica.',
          },
          {
            q: '¿En qué se diferencia Pajdo de Athlytic o Bevel?',
            a: 'Según el sitio web de Pajdo, las tres leen los mismos datos de Apple Health; Pajdo muestra un estado de ánimo en lugar de una puntuación y te deja preguntar por tus cifras en el iPhone. Según sus fichas del App Store, Athlytic y Bevel se centran en puntuaciones de recuperación y son de descarga gratuita con suscripción Pro. PromptQuorum no las ha comparado en la práctica.',
          },
          {
            q: '¿Por qué se llama «Hábitos y fitness: Pajdo» en el App Store?',
            a: 'Según las notas de la versión 1.5.1 (14 de noviembre de 2026), Pajdo tiene un nombre nuevo en el App Store para que quienes buscan un rastreador de salud y sueño lo encuentren, y todo funciona como antes. El título cambia según la tienda; en la de EE. UU. es «Fitness & Habit Tracker: Pajdo».',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Pajdo es un compañero de Apple Health gratuito que, según su desarrollador, responde a tus preguntas en el iPhone mediante Apple Intelligence, con ocho estados de ánimo, gráficos detrás de cada hallazgo, planes guiados gratuitos y herramientas Pro para planificar entrenamientos. Se actualizó por última vez el 6 de diciembre de 2026 y se publica con frecuencia, así que no se aplica ninguna advertencia de proyecto abandonado. En contra: es de código cerrado, joven, sin valoraciones en las fichas del App Store de EE. UU., Alemania, Japón y Corea leídas el 22 de diciembre de 2026, requiere iOS 26 y la afirmación sobre el funcionamiento en el dispositivo no puede comprobarse. Encaja con quienes tienen Apple Watch y quieren que les expliquen sus cifras y aceptan una app joven y cerrada; quien busque el resto del trabajo del mismo desarrollador puede leer la [reseña de Lyonesse](/es/power-local-llm/lyonesse-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Pajdo en el App Store](https://apps.apple.com/es/app/h%C3%A1bitos-y-fitness-pajdo/id6811650058) — precio, historial de versiones, notas de versión, requisitos, clasificación por edad, etiqueta de privacidad y compras dentro de la app, leídos el 22 de diciembre de 2026.',
          '[Sitio web de Pajdo](https://get-pajdo.app/es/) — funciones, planes, afirmaciones sobre IA y privacidad e idiomas, leídos el 22 de diciembre de 2026.',
          '[Política de privacidad de Pajdo](https://get-pajdo.app/es/privacy/) — operador, tratamiento de datos, analítica y conservación, con fecha del 29 de octubre de 2026, leída el 22 de diciembre de 2026.',
          '[Página de prensa de Pajdo](https://get-pajdo.app/es/press/) — ubicación del desarrollador y kit de prensa, leídos el 22 de diciembre de 2026.',
          '[Página de comparación de Pajdo](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) — la comparación de siete apps del propio desarrollador (en inglés), leída el 22 de diciembre de 2026.',
          '[Athlytic](https://apps.apple.com/es/app/athlytic-forma-y-recuperaci%C3%B3n/id1543571755) y [Bevel](https://apps.apple.com/es/app/bevel-coach-de-salud-ia/id6456176249) en el App Store — modelo de precio y funciones, leídos el 22 de diciembre de 2026.',
          '[Apple Salud](https://www.apple.com/es/health/) — la descripción de Apple de la app Salud, leída el 22 de diciembre de 2026.',
          'Correo del desarrollador a PromptQuorum, 26 de octubre de 2026 — confirma que es el mismo desarrollador que Castmates y Lyonesse y aporta la nota del creador; no verificado de forma independiente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Lyonesse](/es/power-local-llm/lyonesse-review) — la app de transcripción en el dispositivo y chat de documentos del mismo desarrollador.',
          '[Reseña de Castmates](/es/power-local-llm/castmates-review) — la app de chat de personajes con IA sin conexión del mismo desarrollador.',
          '[IA local en el iPhone: guía](/es/power-local-llm/local-ai-on-iphone-guide) — qué puede y qué no puede hacer la IA local en un iPhone.',
          '[Las mejores apps de LLM local para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el resumen más amplio para iPhone.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pajdo-review-hero-fr.webp',
    title: 'Avis sur Pajdo : compagnon Apple Health, IA sur l\'appareil selon son développeur',
    seoTitle: 'Avis sur Pajdo : compagnon Apple Health sur l\'iPhone',
    intro:
      'Pajdo est une application pour iPhone, iPad et Apple Watch qui lit les données d\'Apple Health et, selon son développeur, répond aux questions à leur sujet avec Apple Intelligence, sur l\'appareil. Elle est publiée sous le nom de vendeur Josip Markovic, le même développeur que [Castmates](/fr/power-local-llm/castmates-review) et [Lyonesse](/fr/power-local-llm/lyonesse-review) ; sur la boutique française, elle s\'appelle « Habitudes & sport : Pajdo ». Elle est sortie le 13 octobre 2026 et a été mise à jour pour la dernière fois le 6 décembre 2026 (version 1.7). Cet avis reflète sa fiche App Store, son site web et sa politique de confidentialité, lus le 22 décembre 2026.',
    metaDescription:
      'Avis sur Pajdo : appli gratuite iPhone et Apple Watch qui explique les données Apple Health et, selon son développeur, répond sur l\'appareil. Prix.',
    twitterDescription:
      'Avis sur Pajdo : un compagnon Apple Health gratuit et propriétaire pour iPhone et Apple Watch, mis à jour pour la dernière fois le 6 décembre 2026. Prix, vie privée, alternatives et points que les sources ne confirment pas.',
    audience:
      'Propriétaires d\'iPhone et d\'Apple Watch qui veulent que leurs données Apple Health soient expliquées par une IA sur l\'appareil, et qui veulent savoir ce que l\'appli coûte, ce qui quitte le téléphone et ce que les sources ne confirment pas.',
    readTime: '9 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Pajdo',
    targetKeywords: [
      'pajdo appli',
      'avis pajdo appli',
      'pajdo apple watch',
      'compagnon ia apple health iphone',
      'appli santé ia sur l\'appareil',
      'appli sommeil hrv apple watch',
      'pajdo vs athlytic bevel',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Watch'],
    leadAnswerBlock:
      '**Pajdo est une appli gratuite pour iPhone et Apple Watch qui affiche les données Apple Health sous forme d\'une de huit humeurs et, selon son développeur, répond sur l\'appareil.** Elle est propriétaire, exige iOS 26 et a reçu sa dernière version le 6 décembre 2026 (App Store).',
    quickAnswerTop: {
      fr: {
        question: 'Pajdo garde-t-elle vraiment vos données de santé sur l\'iPhone ?',
        answer:
          'D\'après son site et sa politique de confidentialité, oui : les données de santé, les calculs et les réponses aux questions restent sur l\'appareil, sans compte. Des statistiques d\'usage facultatives, l\'état des achats et, si vous activez la synchronisation du calendrier, des entrées de calendrier peuvent le quitter. Personne en dehors du développeur ne peut le vérifier dans le code, car l\'appli est propriétaire.',
        bullets: [
          'Gratuite sur l\'[App Store](https://apps.apple.com/fr/app/habitudes-sport-pajdo/id6811650058) pour iPhone, iPad et Apple Watch ; selon la fiche, iOS, iPadOS et watchOS 26.0 ou plus récent.',
          'Dernière mise à jour le 6 décembre 2026 (version 1.7), d\'après l\'historique des versions de l\'App Store.',
          'Lit le sommeil, la HRV, la fréquence cardiaque au repos, la fréquence respiratoire, la température au poignet, les pas et les séances d\'entraînement depuis Apple Health.',
          'Compare chaque valeur à votre propre plage habituelle, pas à des moyennes de population.',
          'Les questions reçoivent une réponse d\'Apple Intelligence ; sans elle, l\'appli retombe sur des réponses préécrites.',
          'Un compagnon de bien-être, pas un dispositif médical : il décrit des mesures et ne pose aucun diagnostic.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que Pajdo ?', anchor: 'what-is-pajdo' },
      { label: 'Où la télécharger', anchor: 'get-it' },
      { label: 'Tarifs', anchor: 'pricing' },
      { label: 'Pour bien démarrer', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Mises à jour récentes', anchor: 'recent-updates' },
      { label: 'Autres applis santé pour Apple Watch', anchor: 'vs-alternatives' },
      { label: 'Vie privée et usage du réseau', anchor: 'privacy' },
      { label: 'Le mot du développeur', anchor: 'from-the-maker' },
      { label: 'À qui s\'adresse-t-elle', anchor: 'who-should-use' },
      { label: 'Ce que PromptQuorum n\'a pas pu vérifier', anchor: 'who-should-not-use' },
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
            text: 'Pajdo est un compagnon Apple Health propriétaire pour iPhone et Apple Watch qui, selon son développeur, répond aux questions sur l\'appareil grâce à Apple Intelligence, sans compte et avec un niveau gratuit.',
          },
          {
            type: 'plain-terms',
            text: 'Vous autorisez l\'accès à Apple Health, et l\'appli montre comment votre sommeil, votre cœur et votre activité se situent par rapport à votre propre plage habituelle, puis vous laisse poser des questions sur les chiffres.',
          },
        ],
        items: [
          'Développeur : Markovic Software, une entreprise individuelle en Croatie selon sa page presse, qui réalise aussi Castmates et Lyonesse ; pas de code source public.',
          'Maintenance : première version le 13 octobre 2026 et version 1.7 le 6 décembre 2026, d\'après l\'historique des versions de l\'App Store lu le 22 décembre 2026, donc aucun avertissement de projet abandonné ne s\'applique.',
          'Retours : les pages App Store des États-Unis, d\'Allemagne, du Japon et de Corée n\'affichaient aucune note le 22 décembre 2026, et PromptQuorum n\'a trouvé aucun avis indépendant.',
          'Prérequis : iOS, iPadOS et watchOS 26.0 ou plus récent ; une Apple Watch est facultative mais ajoute les données de sommeil et de cœur.',
          'Langues : l\'appli suit la langue de l\'iPhone et en annonce 17, dont huit des neuf langues de ce site (pas l\'arabe).',
          'Relecture du développeur : Josip Markovic, le développeur, a relu la première version de cette page le 26 octobre 2026 et a fourni une note (voir Le mot du développeur).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s\'appuie sur la fiche App Store, le site du développeur, sa page presse et sa politique de confidentialité, lus le 22 décembre 2026. PromptQuorum n\'a ni installé, ni testé, ni mesuré l\'appli. Pajdo est une appli de bien-être et cet avis ne constitue pas un conseil médical.',
          },
        ],
      },
      overview: {
        id: 'what-is-pajdo',
        title: 'Qu\'est-ce que Pajdo ?',
        content: [
          '**Pajdo est une appli de bien-être construite autour d\'une petite mascotte verte qui porte vos données Apple Health comme une humeur.** Le site liste huit humeurs, comme Steady, Tired, Running warm et Couch mode, chacune ouvrant le graphique qui la justifie. Le nom signifie « copain » en croate.',
          'Le développeur de Pajdo est Josip Markovic, qui a confirmé à PromptQuorum le 26 octobre 2026 qu\'il réalise aussi [Castmates](/fr/power-local-llm/castmates-review), une appli de jeu de rôle hors ligne, et [Lyonesse](/fr/power-local-llm/lyonesse-review), une appli de transcription sur l\'appareil. L\'App Store affiche le même nom de vendeur pour les trois applis, et la politique de confidentialité désigne l\'exploitant comme Markovic Software, obrt za usluge.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où la télécharger',
        content: [
          '**Pajdo s\'installe depuis l\'App Store ; aucune version Android, aucune version bureau ni code source n\'est proposé.** Les liens ci-dessous sont ceux qu\'utilisent la fiche et le site du développeur.',
        ],
        columns: ['Plateforme', 'Où la télécharger'],
        rows: [
          { 'Plateforme': 'iPhone, iPad, Apple Watch', 'Où la télécharger': '[App Store](https://apps.apple.com/fr/app/habitudes-sport-pajdo/id6811650058) (iOS, iPadOS, watchOS 26.0 ou plus, 109,7 Mo)' },
          { 'Plateforme': 'Site web', 'Où la télécharger': '[get-pajdo.app](https://get-pajdo.app/fr/)' },
          { 'Plateforme': 'Politique de confidentialité', 'Où la télécharger': '[get-pajdo.app/privacy](https://get-pajdo.app/fr/privacy/) (date : 29 octobre 2026)' },
          { 'Plateforme': 'Données de santé grand public', 'Où la télécharger': '[get-pajdo.app/privacy](https://get-pajdo.app/fr/privacy/#consumer-health-data) (section)' },
          { 'Plateforme': 'Kit presse', 'Où la télécharger': '[get-pajdo.app/press](https://get-pajdo.app/fr/press/)' },
        ],
        note: 'Version lue : 1.7, publiée le 6 décembre 2026 d\'après la fiche App Store lue le 22 décembre 2026 ; la première version date du 13 octobre 2026. La fiche indique aussi la compatibilité avec les Mac à puce Apple et l\'Apple Vision Pro. Les réponses IA exigent un appareil compatible avec Apple Intelligence ; sur les autres, le site indique que Pajdo utilise des réponses préécrites.',
      },
      pricing: {
        id: 'pricing',
        title: 'Tarifs',
        content: [
          '**Pajdo se télécharge gratuitement, et Pajdo Pro se vend en abonnement mensuel ou annuel, ou en achat unique à vie.** La fiche indique qu\'il n\'y a pas d\'essai gratuit, car la version gratuite n\'a pas de limite de durée. Les prix ci-dessous viennent de l\'App Store français, lu le 22 décembre 2026, et varient selon la boutique.',
        ],
        columns: ['Offre', 'Contenu', 'Prix (boutique FR)'],
        rows: [
          { 'Offre': 'Gratuit', 'Contenu': 'Les 8 humeurs, 30 jours de tendances, 5 questions/semaine', 'Prix (boutique FR)': '0 €' },
          { 'Offre': 'Pro mensuel', 'Contenu': 'Questions illimitées, historique, plans d\'entraînement', 'Prix (boutique FR)': '8,99 €/mois' },
          { 'Offre': 'Pro annuel', 'Contenu': 'Comme le mensuel', 'Prix (boutique FR)': '44,99 €/an' },
          { 'Offre': 'Pro à vie', 'Contenu': 'Comme le mensuel, achat unique', 'Prix (boutique FR)': '79,99 €' },
        ],
        note: 'La boutique américaine affiche 7,99 $, 39,99 $ et 69,99 $ ; la boutique japonaise 1 300 ¥, 6 000 ¥ et 11 000 ¥ ; la boutique brésilienne R$ 49,90, R$ 249,90 et R$ 499,90 ; la boutique coréenne 12 000 ₩, 66 000 ₩ et 110 000 ₩. Les prix étaient les mêmes le 26 octobre 2026. Les abonnements se renouvellent jusqu\'à résiliation dans votre compte Apple.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Pour bien démarrer',
        content: [
          '**La mise en route suit l\'ordre décrit sur le site et la fiche ; PromptQuorum n\'a pas exécuté ces étapes.**',
        ],
        numberedItems: [
          {
            title: 'Vérifier votre appareil',
            whyItMatters: 'Pajdo exige iOS ou iPadOS 26.0 ou plus récent. Pour les réponses IA, l\'iPhone doit être compatible avec Apple Intelligence ; sinon vous obtenez des réponses préécrites.',
          },
          {
            title: 'Installer l\'appli et autoriser l\'accès à Apple Health',
            whyItMatters: 'L\'appli ne lit que les catégories d\'Apple Health que vous autorisez, et le site indique qu\'aucun compte ni inscription n\'est nécessaire.',
          },
          {
            title: 'Porter l\'Apple Watch, si vous en avez une',
            whyItMatters: 'La montre est facultative, mais les données de sommeil et de cœur viennent d\'elle. Pajdo compare vos valeurs à vos propres 28 derniers jours, ou 60 jours pour la HRV.',
          },
          {
            title: 'Toucher une humeur pour voir le graphique',
            whyItMatters: 'Chaque humeur ouvre les données qui la justifient, ce qui vous permet de vérifier la conclusion vous-même.',
          },
          {
            title: 'Poser une question',
            whyItMatters: 'L\'offre gratuite autorise 5 questions par semaine sur votre sommeil, votre cœur ou vos entraînements ; Pro supprime la limite. D\'après les notes des versions 1.3.7 et 1.5.2, les questions auxquelles vous répondez d\'un geste ne comptent pas parmi les gratuites.',
          },
          {
            title: 'Choisir un nouveau départ de 30 jours',
            whyItMatters: 'Facultatif, depuis la version 1.7 : choisissez un objectif, comme bouger davantage ou mieux dormir. D\'après les notes de version, les jours se cochent depuis Apple Health, un jour de repos par semaine est permis et des trophées arrivent à 7, 14, 21 et 30 jours.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient de la fiche App Store et de ses notes de version, du site ou de la politique de confidentialité, lus le 22 décembre 2026.**',
        ],
        items: [
          '**Humeurs et graphiques.** Huit humeurs résument vos données ; chacune est cliquable et affiche le graphique sous-jacent.',
          '**Questions sur vos chiffres.** Vous demandez en langage courant et recevez vos propres chiffres ; selon le site, du code ordinaire fait les calculs et Apple Intelligence formule la réponse.',
          '**Conversation et mémoire.** D\'après les notes de la version 1.5.2 (19 novembre 2026), avec Apple Intelligence Pajdo se souvient de la conversation du jour et propose une vue « What I know about you ».',
          '**Point du jour et bilan hebdomadaire.** Un court point est rédigé sur l\'appareil chaque matin, et les notifications sont limitées à environ deux par jour.',
          '**Suivi.** L\'humeur, l\'énergie, les symptômes et les minutes de pleine conscience se saisissent depuis l\'iPhone, l\'Apple Watch ou un widget ; l\'humeur, les symptômes et les minutes de pleine conscience peuvent être réécrits dans Apple Health.',
          '**Plans d\'accompagnement.** D\'après les notes de version : Walk to run (gratuit, 9 semaines), Get into riding (gratuit, 8 semaines de 3 sorties), un nouveau départ de 30 jours (gratuit, depuis la 1.7), des plans de course issus d\'un entretien avec un coach de course et, en Pro, des sorties vélo de 50, 100 ou 160 km.',
          '**Outils Pro.** Des plans d\'entraînement qui s\'adaptent au sommeil et à la HRV et peuvent être envoyés à l\'Apple Watch, des plans de course du 5 km au marathon, des tests de deux semaines comme une heure limite pour la caféine, des corrélations, la charge d\'entraînement, un journal qui s\'étiquette seul et un rapport PDF pour les consultations médicales avec tendances, symptômes, médicaments et résultats d\'analyses.',
          '**Suivi du cycle.** Un suivi du cycle et un calendrier facultatifs existent, et la fiche indique que Pajdo n\'en tire jamais de prédictions.',
        ],
      },
      recentUpdates: {
        id: 'recent-updates',
        title: 'Mises à jour récentes',
        content: [
          '**L\'historique des versions de l\'App Store compte 18 publications entre le 15 octobre et le 6 décembre 2026, et la version 1.7 est la plus récente.** Le tableau résume les notes de version lues le 22 décembre 2026 ; c\'est le développeur qui les rédige, et PromptQuorum n\'a pas testé les changements.',
        ],
        columns: ['Version', 'Publiée le', 'Ce qui a changé'],
        rows: [
          { 'Version': '1.7', 'Publiée le': '6 décembre 2026', 'Ce qui a changé': 'Nouveau départ gratuit de 30 jours, jour de repos, trophées' },
          { 'Version': '1.5.2', 'Publiée le': '19 novembre 2026', 'Ce qui a changé': 'Conversation ; mémoire du jour ; « What I know about you »' },
          { 'Version': '1.5.1', 'Publiée le': '14 novembre 2026', 'Ce qui a changé': 'Nom sur l\'App Store américain : Fitness & Habit Tracker' },
          { 'Version': '1.5', 'Publiée le': '12 novembre 2026', 'Ce qui a changé': 'Entretien de coach pour plans de course, bilan hebdomadaire' },
          { 'Version': '1.4', 'Publiée le': '9 novembre 2026', 'Ce qui a changé': 'Vélo : sorties, records, plans de 8 semaines et d\'événement' },
          { 'Version': '1.3.8', 'Publiée le': '4 novembre 2026', 'Ce qui a changé': 'Pajdo\'s lab : tests Pro de deux semaines, ex. caféine' },
          { 'Version': '1.3.6', 'Publiée le': '1er novembre 2026', 'Ce qui a changé': 'Walk to run (gratuit, 9 semaines), questions de suivi' },
          { 'Version': '1.3.3', 'Publiée le': '25 octobre 2026', 'Ce qui a changé': 'Pauses respiration, plan de course allégé, note de sommeil' },
        ],
        note: 'Les notes des versions 1.5.2 et 1.7 se terminent par « As always, it all stays on your device. » C\'est une déclaration du développeur ; ce qui, selon la politique, quitte le téléphone figure dans Vie privée et usage du réseau.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Autres applis santé pour Apple Watch',
        content: [
          '**Pajdo est l\'une des nombreuses applis qui lisent les mêmes données Apple Health ; la différence tient à la présentation et à l\'endroit où l\'on répond aux questions.** Le site de Pajdo dit la même chose d\'Athlytic et de Bevel : « They all read the same Apple Health data. Pajdo turns it into a mood instead of a score, opens the chart behind every reason and lets you ask about your numbers on your iPhone. »',
          'Le développeur publie aussi une [comparaison de sept applis](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) et écrit « We make Pajdo, so we\'re not neutral. » PromptQuorum n\'a trouvé aucun avis indépendant ni comparaison en conditions réelles de Pajdo lors de recherches en anglais, coréen, japonais et allemand le 22 décembre 2026 ; le tableau s\'appuie donc uniquement sur les fiches lues ce jour-là.',
        ],
        columns: ['Appli', 'Modèle de prix', 'Différence principale'],
        rows: [
          { 'Appli': 'Pajdo', 'Modèle de prix': 'Gratuite ; Pro par abonnement ou à vie', 'Différence principale': 'Humeurs ; réponses sur l\'iPhone, selon le développeur' },
          { 'Appli': '[Athlytic](https://apps.apple.com/fr/app/athlytic-forme-r%C3%A9cup%C3%A9ration/id1543571755)', 'Modèle de prix': 'Téléchargement gratuit ; abonnement Pro', 'Différence principale': 'Récupération et effort ; questions via Apple Intelligence' },
          { 'Appli': '[Bevel](https://apps.apple.com/fr/app/bevel-coach-sant%C3%A9-ia/id6456176249)', 'Modèle de prix': 'Téléchargement gratuit ; abonnement Pro', 'Différence principale': 'Scores récupération, sommeil, effort, stress, nutrition' },
          { 'Appli': '[Appli Santé d\'Apple](https://www.apple.com/fr/health/)', 'Modèle de prix': 'Préinstallée sur l\'iPhone', 'Différence principale': 'Scores de forme et de sommeil, selon la page Santé d\'Apple' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Vie privée et usage du réseau',
        content: [
          '**La politique de confidentialité, datée du 29 octobre 2026, dit que les données de santé ne quittent jamais le téléphone et qu\'aucune de vos données ne va « chez nous, chez un service d\'analyse, dans iCloud ni vers un service d\'IA dans le cloud ».** Elle ajoute que l\'IA qui répond à vos questions s\'exécute aussi sur votre appareil, que les données de santé et ce que Pajdo apprend restent hors d\'iCloud et des sauvegardes de l\'appareil, si bien qu\'un nouveau téléphone repart de zéro, et que l\'iPhone et l\'Apple Watch échangent des données chiffrées.',
          'Selon la politique, ce qui quitte le téléphone est limité. Les analyses d\'usage vont à Mixpanel, stockées dans l\'UE, uniquement avec votre consentement, sous un identifiant aléatoire et sans valeurs de santé ni texte du journal, et sont supprimées après deux ans. RevenueCat reçoit l\'état des achats et un identifiant anonyme, Apple gère les paiements et Vercel héberge le site. Si vous partagez des statistiques d\'usage et envoyez un commentaire, la politique indique que les e-mails, numéros de téléphone et autres nombres en sont retirés au préalable. « Delete all data » dans les réglages efface ce qui se trouve sur l\'appareil.',
          'La politique énumère quelques lectures et exceptions : puissance et FTP en vélo, jours de règles pour la prise en compte du cycle, une importation facultative d\'un export Apple Health et une fonction facultative « Runs in my calendar », où la synchronisation avec le calendrier iCloud ou Google fait sortir des entrées du téléphone. L\'étiquette de confidentialité de l\'App Store indique « Données n\'établissant aucun lien avec vous » et cite l\'identifiant d\'appareil et les données d\'interaction avec le produit pour l\'analyse ; cette étiquette est déclarée par le développeur.',
          'La politique renvoie à l\'autorité croate de protection des données AZOP comme régulateur possible et comporte une section sur les données de santé grand public qui cite l\'État de Washington.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'L\'appli est propriétaire, ces affirmations ne peuvent donc pas être vérifiées dans le code, et PromptQuorum n\'a pas audité le trafic réseau. Quiconque traite des données de santé sensibles devrait vérifier le comportement sur son propre appareil.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          'Josip Markovic, le développeur de Pajdo, a relu le projet de cet avis le 26 octobre 2026 et envoyé la note ci-dessous. Elle est présentée comme les propres mots du développeur, et non comme l’évaluation éditoriale indépendante de PromptQuorum. Les sections sur les versions, les alternatives et les sources, ajoutées le 22 décembre 2026, ne faisaient pas partie de cette relecture. Il ajoute que les données de santé ne quittent jamais le téléphone, ni vers lui, ni vers iCloud, ni vers un service d’IA dans le cloud ; PromptQuorum n’a pas pu le vérifier dans le code, car l’application est à code fermé :',
          '« Je voulais que mes données Apple Watch soient expliquées comme le ferait un ami, sans envoyer mes données de santé où que ce soit. Les chiffres sont donc calculés par du code simple, le modèle d’Apple sur l’appareil ne fait que les mettre en mots, et le visage de Pajdo montre d’un coup d’œil comment vous allez. C’est un compagnon de bien-être, pas une application médicale, et il ne pose jamais de diagnostic. La suite, ce sera davantage de coaching pour les coureurs et pour le sommeil, à partir de ce que les gens lui demandent réellement. »',
        ],
        note: '— Josip Markovic, développeur',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s\'adresse-t-elle',
        items: [
          '**Les propriétaires d\'Apple Watch qui veulent comprendre leur sommeil et leur HRV.** Un graphique se cache derrière chaque conclusion.',
          '**Ceux qui préfèrent garder leurs données de santé sur le téléphone.** Le développeur dit que rien n\'est envoyé, avec les réserves de la section sur la vie privée.',
          '**Les coureurs et les cyclistes débutants qui veulent des plans fondés sur la récupération.** Les plans de course et les suggestions d\'entraînement sont des fonctions Pro ; les plans de départ pour passer de la marche à la course et pour se mettre au vélo sont gratuits d\'après les notes de version.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que PromptQuorum n\'a pas pu vérifier',
        items: [
          '**Qualité en conditions réelles.** PromptQuorum n\'a pas exécuté l\'appli ; la justesse des humeurs, la qualité des réponses et la consommation de batterie ne sont pas évaluées.',
          '**L\'affirmation d\'une IA sur l\'appareil.** Le site nomme Apple Intelligence, la politique dit seulement que l\'IA s\'exécute sur l\'appareil, et aucun détail de modèle n\'est donné ; rien de cela ne peut être vérifié dans le code.',
          '**Code source et licence.** L\'appli est propriétaire et aucun dépôt public n\'a été trouvé.',
          '**Trafic.** PromptQuorum n\'a pas audité le trafic réseau ; les analyses décrites dans la politique ne sont donc pas vérifiées de manière indépendante.',
          '**Antécédents.** L\'appli est sortie en octobre 2026, les pages App Store des États-Unis, d\'Allemagne, du Japon et de Corée n\'affichaient aucune note le 22 décembre 2026 et aucun engagement de support n\'est donné.',
          '**Usage médical.** Le développeur déclare qu\'elle n\'est pas un dispositif médical et ne pose jamais de diagnostic ; parlez à un médecin de tout changement persistant.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Ai-je besoin d\'une Apple Watch ?',
            a: 'Non. Le site qualifie la montre de facultative ; elle ajoute les données de sommeil et de cœur et active l\'appli montre, les complications et les plans d\'entraînement envoyés au poignet.',
          },
          {
            q: 'Pajdo fonctionne-t-elle sans Apple Intelligence ?',
            a: 'En partie. Selon le site, sans Apple Intelligence l\'appli utilise des réponses préécrites au lieu de réponses générées ; les humeurs et les graphiques sont calculés par du code ordinaire.',
          },
          {
            q: 'Quelles langues sont prises en charge, et Pajdo existe-t-elle en français ?',
            a: 'Le site et la fiche citent 17 langues, dont le français, l\'anglais, l\'allemand, l\'espagnol, le portugais, le japonais, le coréen et le chinois ; l\'appli suit la langue réglée sur l\'iPhone. La fiche française s\'appelle « Habitudes & sport : Pajdo » (8,99 €, 44,99 € et 79,99 €) et le site existe en français sur [get-pajdo.app/fr](https://get-pajdo.app/fr/). L\'arabe ne fait pas partie des langues.',
          },
          {
            q: 'Pajdo est-elle une appli médicale ?',
            a: 'Non. Le développeur la présente comme un compagnon de bien-être qui décrit vos mesures et ne pose jamais de diagnostic, et la fiche la classe 13+ (12+ sur la boutique coréenne).',
          },
          {
            q: 'Vient-elle du même développeur que Castmates et Lyonesse ?',
            a: 'Oui, d\'après l\'e-mail du développeur à PromptQuorum du 26 octobre 2026 et le nom de vendeur identique sur l\'App Store. Le site lui-même ne mentionne pas les autres applis.',
          },
          {
            q: 'Pajdo est-elle encore mise à jour ?',
            a: 'D\'après l\'historique des versions de l\'App Store lu le 22 décembre 2026, oui : la version 1.7 est sortie le 6 décembre 2026, après des publications tous les quelques jours depuis le 15 octobre 2026. PromptQuorum affiche un avertissement pour les applis sans mise à jour depuis plus de trois mois ; il ne s\'applique pas ici.',
          },
          {
            q: 'En quoi Pajdo diffère-t-elle d\'Athlytic ou de Bevel ?',
            a: 'Selon le site de Pajdo, les trois lisent les mêmes données Apple Health ; Pajdo affiche une humeur plutôt qu\'un score et vous laisse poser des questions sur vos chiffres sur l\'iPhone. Selon leurs fiches App Store, Athlytic et Bevel misent sur des scores de récupération et se téléchargent gratuitement avec un abonnement Pro. PromptQuorum ne les a pas comparées en conditions réelles.',
          },
          {
            q: 'Pourquoi s\'appelle-t-elle « Habitudes & sport : Pajdo » sur l\'App Store ?',
            a: 'D\'après les notes de la version 1.5.1 (14 novembre 2026), Pajdo a un nouveau nom sur l\'App Store pour que ceux qui cherchent un suivi de santé et de sommeil la trouvent, et tout fonctionne comme avant. Le titre varie selon la boutique ; sur la boutique américaine, c\'est « Fitness & Habit Tracker: Pajdo ».',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Pajdo est un compagnon Apple Health gratuit qui, selon son développeur, répond aux questions sur l\'iPhone grâce à Apple Intelligence, avec huit humeurs, des graphiques derrière chaque conclusion, des plans d\'accompagnement gratuits et des outils Pro pour planifier ses entraînements. Elle a été mise à jour pour la dernière fois le 6 décembre 2026 et reçoit des versions régulières, donc aucun avertissement de projet abandonné ne s\'applique. En face : l\'appli est propriétaire, récente, sans note sur les pages App Store des États-Unis, d\'Allemagne, du Japon et de Corée lues le 22 décembre 2026, exige iOS 26, et l\'affirmation d\'un fonctionnement sur l\'appareil ne peut pas être vérifiée. Elle convient aux propriétaires d\'Apple Watch qui veulent comprendre leurs chiffres et acceptent une appli jeune et fermée ; ceux qui cherchent les autres réalisations du même développeur peuvent lire le [avis sur Lyonesse](/fr/power-local-llm/lyonesse-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Pajdo sur l\'App Store](https://apps.apple.com/fr/app/habitudes-sport-pajdo/id6811650058) — prix, historique des versions, notes de version, prérequis, classification d\'âge, étiquette de confidentialité et achats intégrés, lus le 22 décembre 2026.',
          '[Site web de Pajdo](https://get-pajdo.app/fr/) — fonctions, offres, affirmations sur l\'IA et la vie privée, et langues, lus le 22 décembre 2026.',
          '[Politique de confidentialité de Pajdo](https://get-pajdo.app/fr/privacy/) — exploitant, traitement des données, analyses et conservation, datée du 29 octobre 2026, lue le 22 décembre 2026.',
          '[Page presse de Pajdo](https://get-pajdo.app/fr/press/) — localisation du développeur et kit presse, lus le 22 décembre 2026.',
          '[Page de comparaison de Pajdo](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) — la comparaison de sept applis par le développeur lui-même (en anglais), lue le 22 décembre 2026.',
          '[Athlytic](https://apps.apple.com/fr/app/athlytic-forme-r%C3%A9cup%C3%A9ration/id1543571755) et [Bevel](https://apps.apple.com/fr/app/bevel-coach-sant%C3%A9-ia/id6456176249) sur l\'App Store — modèle de prix et fonctions, lus le 22 décembre 2026.',
          '[Apple Santé](https://www.apple.com/fr/health/) — la description de l\'appli Santé par Apple, lue le 22 décembre 2026.',
          'E-mail du développeur à PromptQuorum, 26 octobre 2026 — confirme qu’il s’agit du même développeur que Castmates et Lyonesse et fournit la note du développeur ; non vérifié de manière indépendante.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Lyonesse](/fr/power-local-llm/lyonesse-review) — l\'appli de transcription et de chat de documents sur l\'appareil du même développeur.',
          '[Avis sur Castmates](/fr/power-local-llm/castmates-review) — l\'appli de chat de personnages IA hors ligne du même développeur.',
          '[IA locale sur iPhone : le guide](/fr/power-local-llm/local-ai-on-iphone-guide) — ce que l\'IA locale peut et ne peut pas faire sur un iPhone.',
          '[Les meilleures applis de LLM local pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le panorama plus large pour iPhone.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pajdo-review-hero-ja.webp',
    title: 'Pajdoレビュー：開発者によれば端末上のAIで答えるApple Healthコンパニオン',
    seoTitle: 'Pajdoレビュー：iPhoneのApple Healthアプリ',
    intro:
      'Pajdoは、Apple Healthのデータを読み取り、開発者によれば端末上のApple Intelligenceでそのデータに関する質問に答える、iPhone・iPad・Apple Watch向けのアプリです。App Storeでは販売元名Josip Markovicで掲載されており、[Castmates](/ja/power-local-llm/castmates-review)や[Lyonesse](/ja/power-local-llm/lyonesse-review)と同じ開発者です。日本のApp Storeでの名称は「習慣トラッカー・フィットネス: Pajdo」です。初回リリースは2026年10月13日、最終更新は2026年12月6日（バージョン1.7）です。本レビューは、2026年12月22日に読み取ったApp Storeの掲載情報、公式サイト、プライバシーポリシーに基づいています。',
    metaDescription:
      'Pajdoレビュー：Apple Healthのデータを解説し、開発者によれば端末上で質問に答える無料のiPhone・Apple Watchアプリ。更新履歴、料金、プライバシーを整理します。',
    twitterDescription:
      'Pajdoレビュー：無料でクローズドソースのApple Healthコンパニオン（iPhone・Apple Watch向け）、最終更新は2026年12月6日。料金、プライバシー、類似アプリ、情報源が確認していない点。',
    audience:
      'Apple Healthのデータを端末上のAIに解説してほしいiPhoneとApple Watchのユーザーで、料金、端末から出ていくデータ、情報源が確認していない点を知りたい方。',
    readTime: '9分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pajdo レビュー',
    targetKeywords: [
      'pajdo アプリ',
      'pajdo アプリ レビュー',
      'pajdo apple watch',
      'apple health ai コンパニオン iphone',
      'オンデバイス ai ヘルスケア アプリ',
      'apple watch 睡眠 hrv アプリ',
      'pajdo athlytic bevel 比較',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Watch'],
    leadAnswerBlock:
      '**Pajdoは、Apple Healthのデータを8つのムードの1つとして表示し、開発者によれば端末上で質問に答える、無料のiPhone・Apple Watch向けアプリです。** クローズドソースでiOS 26が必要で、App Storeによると最終更新は2026年12月6日です。',
    quickAnswerTop: {
      ja: {
        question: 'Pajdoは本当に健康データをiPhoneの中にとどめますか？',
        answer:
          '公式サイトとプライバシーポリシーによれば、そのとおりです。健康データ、計算、質問への回答は端末上にとどまり、アカウントは不要です。端末の外に出うるのは、任意の利用統計、購入状況、そしてカレンダー同期をオンにした場合のカレンダーの項目です。アプリはクローズドソースのため、開発者以外にはコードでこれを確認できません。',
        bullets: [
          '[App Store](https://apps.apple.com/jp/app/%E7%BF%92%E6%85%A3%E3%83%88%E3%83%A9%E3%83%83%E3%82%AB%E3%83%BC-%E3%83%95%E3%82%A3%E3%83%83%E3%83%88%E3%83%8D%E3%82%B9-pajdo/id6811650058)でiPhone・iPad・Apple Watch向けに無料。掲載情報ではiOS／iPadOS／watchOS 26.0以降が必要です。',
          '最終更新は2026年12月6日（バージョン1.7）。App Storeのバージョン履歴によります。',
          'Apple Healthから、睡眠、HRV、安静時心拍数、呼吸数、手首の皮膚温、歩数、ワークアウトを読み取ります。',
          '各数値は、母集団の平均ではなく、あなた自身のふだんの範囲と比べます。',
          '質問にはApple Intelligenceが答えます。使えない場合は、あらかじめ用意された返答に切り替わります。',
          '健康を気づかうためのコンパニオンで、医療機器ではありません。測定値を説明するだけで、診断はしません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Pajdoとは', anchor: 'what-is-pajdo' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '料金', anchor: 'pricing' },
      { label: 'はじめ方', anchor: 'getting-started' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: '最近の更新', anchor: 'recent-updates' },
      { label: '他のApple Watch向けヘルスアプリ', anchor: 'vs-alternatives' },
      { label: 'プライバシーとネットワーク利用', anchor: 'privacy' },
      { label: '開発者より', anchor: 'from-the-maker' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: 'PromptQuorumが確認できなかったこと', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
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
            text: 'Pajdoは、iPhoneとApple Watch向けのクローズドソースのApple Healthコンパニオンで、開発者によれば質問への回答はApple Intelligenceによって端末上で動作し、アカウント不要で無料枠があります。',
          },
          {
            type: 'plain-terms',
            text: 'Apple Healthへのアクセスを許可すると、睡眠、心拍、活動量があなた自身のふだんの範囲と比べてどうかが表示され、その数値について質問できます。',
          },
        ],
        items: [
          '開発者：プレスページによればクロアチアの個人事業者Markovic Softwareで、CastmatesとLyonesseも手がけています。ソースコードは公開されていません。',
          '保守状況：初回リリースは2026年10月13日で、2026年12月22日に読み取ったApp Storeのバージョン履歴ではバージョン1.7が2026年12月6日に出ているため、放置プロジェクトの警告は該当しません。',
          '利用実績：2026年12月22日時点で、米国・ドイツ・日本・韓国のApp Storeページには評価がなく、PromptQuorumは独立したレビューも見つけられませんでした。',
          '要件：iOS／iPadOS／watchOS 26.0以降。Apple Watchは必須ではありませんが、睡眠と心拍のデータが加わります。',
          '言語：アプリはiPhoneの言語に従い、日本語を含む17言語に対応します。当サイトの9言語のうち8言語が含まれます（アラビア語は含まれません）。',
          '開発者によるレビュー：開発者のJosip Markovic氏が2026年10月26日にこのページの初版を確認し、一言コメントを寄せました（「開発者より」を参照）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、2026年12月22日に読み取ったApp Storeの掲載情報、開発者の公式サイト、プレスページ、プライバシーポリシーに基づいています。PromptQuorumはアプリをインストールしておらず、テストも計測もしていません。Pajdoは健康を気づかうためのアプリであり、本レビューは医療上の助言ではありません。',
          },
        ],
      },
      overview: {
        id: 'what-is-pajdo',
        title: 'Pajdoとは',
        content: [
          '**Pajdoは、小さな緑のマスコットを軸にしたウェルネスアプリで、マスコットがApple Healthのデータをムードとして身にまといます。** 公式サイトには、Steady（安定）、Tired（疲れ）、Running warm（体温高め）、Couch mode（ソファモード）など8つのムードが挙げられ、それぞれタップすると根拠のグラフが開きます。名前はクロアチア語で「相棒」を意味します。',
          'Pajdoの開発者はJosip Markovic氏で、2026年10月26日にPromptQuorumへ、オフラインのロールプレイアプリ[Castmates](/ja/power-local-llm/castmates-review)と、端末上の文字起こしアプリ[Lyonesse](/ja/power-local-llm/lyonesse-review)も手がけていると確認しました。App Storeでは3つのアプリに同じ販売元名が表示され、プライバシーポリシーは運営者をMarkovic Software, obrt za usluge（個人事業者）としています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**PajdoはApp Storeからインストールします。Android版、デスクトップ版、ソースコードは提供されていません。** 以下のリンクは、掲載情報と開発者サイトが使っているものです。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          { 'プラットフォーム': 'iPhone・iPad・Apple Watch', '入手先': '[App Store](https://apps.apple.com/jp/app/%E7%BF%92%E6%85%A3%E3%83%88%E3%83%A9%E3%83%83%E3%82%AB%E3%83%BC-%E3%83%95%E3%82%A3%E3%83%83%E3%83%88%E3%83%8D%E3%82%B9-pajdo/id6811650058)（iOS／iPadOS／watchOS 26.0以降、109.7 MB）' },
          { 'プラットフォーム': '公式サイト', '入手先': '[get-pajdo.app](https://get-pajdo.app/ja/)' },
          { 'プラットフォーム': 'プライバシーポリシー', '入手先': '[get-pajdo.app/privacy](https://get-pajdo.app/ja/privacy/)（記載日：2026年10月29日）' },
          { 'プラットフォーム': '消費者健康データ', '入手先': '[get-pajdo.app/privacy](https://get-pajdo.app/ja/privacy/#consumer-health-data)（該当の節）' },
          { 'プラットフォーム': 'プレスキット', '入手先': '[get-pajdo.app/press](https://get-pajdo.app/ja/press/)' },
        ],
        note: '読み取ったバージョン：1.7。2026年12月22日に読み取ったApp Storeの掲載情報では2026年12月6日にリリースされており、初回リリースは2026年10月13日です。掲載情報はAppleシリコン搭載のMacとApple Vision Proにも対応としています。AIによる回答にはApple Intelligenceに対応した端末が必要で、それ以外の端末では、公式サイトによればPajdoはあらかじめ用意された返答を使います。',
      },
      pricing: {
        id: 'pricing',
        title: '料金',
        content: [
          '**Pajdoは無料でダウンロードでき、Pajdo Proは月額・年額のサブスクリプションか、買い切りの永久版として販売されています。** 掲載情報によれば、無料版に期限がないため無料トライアルはありません。以下の価格は2026年12月22日に読み取った日本のApp Storeのもので、ストアによって異なります。',
        ],
        columns: ['プラン', '内容', '価格（日本ストア）'],
        rows: [
          { 'プラン': '無料', '内容': 'ムード8種すべて、30日分のトレンド、週5回の質問', '価格（日本ストア）': '¥0' },
          { 'プラン': 'Pro 月額', '内容': '質問無制限、全履歴、ワークアウト計画', '価格（日本ストア）': '¥1,300/月' },
          { 'プラン': 'Pro 年額', '内容': '月額と同じ', '価格（日本ストア）': '¥6,000/年' },
          { 'プラン': 'Pro 買い切り', '内容': '月額と同じ、一度の購入', '価格（日本ストア）': '¥11,000' },
        ],
        note: '米国ストアでは$7.99、$39.99、$69.99です。ドイツ、スペイン、フランスのストアでは€8,99、€44,99、€79,99、ブラジルのストアではR$ 49,90、R$ 249,90、R$ 499,90、韓国のストアでは₩12,000、₩66,000、₩110,000です。価格は2026年10月26日と同じでした。サブスクリプションは、Appleアカウントで解約するまで更新されます。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'はじめ方',
        content: [
          '**手順は公式サイトと掲載情報に書かれた順序に従っています。PromptQuorumはこれらの手順を実行していません。**',
        ],
        numberedItems: [
          {
            title: '端末を確認する',
            whyItMatters: 'PajdoにはiOS／iPadOS 26.0以降が必要です。AIによる回答を使うには、iPhoneがApple Intelligenceに対応している必要があり、そうでない場合はあらかじめ用意された返答になります。',
          },
          {
            title: 'アプリをインストールし、Apple Healthへのアクセスを許可する',
            whyItMatters: 'アプリは、許可したApple Healthのカテゴリだけを読み取ります。公式サイトによれば、アカウントやサインアップは不要です。',
          },
          {
            title: 'お持ちならApple Watchを着ける',
            whyItMatters: 'Apple Watchは必須ではありませんが、睡眠と心拍のデータはそこから得られます。Pajdoは、あなたの数値を直近28日間（HRVは60日間）の自分自身の範囲と比べます。',
          },
          {
            title: 'ムードをタップしてグラフを見る',
            whyItMatters: '各ムードは根拠となるデータを開くので、結果を自分で確かめられます。',
          },
          {
            title: '質問する',
            whyItMatters: '無料プランでは、睡眠、心拍、ワークアウトについて週5回まで質問できます。Proでは上限がなくなります。バージョン1.3.7と1.5.2のリリースノートによれば、タップで答える質問は無料の回数に数えられません。',
          },
          {
            title: '30日間のフレッシュスタートを選ぶ',
            whyItMatters: '任意で、バージョン1.7から利用できます。もっと体を動かす、よく眠るなど目標を選びます。リリースノートによれば、日数はApple Healthから自動でチェックされ、週に1回の休みパスが使え、7日・14日・21日・30日でトロフィーが贈られます。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて、App Storeの掲載情報とリリースノート、公式サイト、またはプライバシーポリシーに基づいています。2026年12月22日に読み取った内容です。**',
        ],
        items: [
          '**ムードとグラフ。** 8つのムードでデータを要約します。それぞれタップでき、根拠のグラフが表示されます。',
          '**数値についての質問。** ふつうの言葉で質問すると、あなた自身の数値が返ってきます。公式サイトによれば、計算はふつうのコードが行い、Apple Intelligenceが答えの文章を作ります。',
          '**雑談と記憶。** バージョン1.5.2（2026年11月19日）のリリースノートによれば、Apple Intelligenceを使うとPajdoはその日の会話を覚え、「What I know about you」の画面を表示します。',
          '**毎日のブリーフィングと週次のまとめ。** 短いブリーフィングが毎朝、端末上で作られ、通知は1日あたり2件程度に抑えられます。',
          '**記録。** ムード、元気度、症状、マインドフルネス時間を、iPhone、Apple Watch、ウィジェットから記録できます。ムード、症状、マインドフルネス時間はApple Healthに書き戻すこともできます。',
          '**コーチングプラン。** リリースノートによれば、Walk to run（無料、9週間）、Get into riding（無料、週3回のライドを8週間）、30日間のフレッシュスタート（無料、1.7から）、ランニングコーチの質問から作るレース計画、Proでは50km・100km・160kmのイベントライドがあります。',
          '**Proの機能。** 睡眠とHRVに合わせて調整され、Apple Watchに送れるワークアウト計画、5Kからマラソンまでのレース計画、カフェイン制限のような2週間のテスト、相関、トレーニング負荷、自動でタグ付けされるジャーナル、トレンド・症状・服薬・検査結果を含む診察用のPDFレポートがあります。',
          '**周期記録。** 任意の周期記録とカレンダーがあり、掲載情報によれば、Pajdoはそこから予測を行うことはありません。',
        ],
      },
      recentUpdates: {
        id: 'recent-updates',
        title: '最近の更新',
        content: [
          '**App Storeのバージョン履歴には2026年10月15日から12月6日までに18回のリリースがあり、バージョン1.7が最新です。** 表は2026年12月22日に読み取ったリリースノートの要約です。リリースノートは開発者が書いたもので、PromptQuorumは変更点を試していません。',
        ],
        columns: ['バージョン', 'リリース日', '変更点'],
        rows: [
          { 'バージョン': '1.7', 'リリース日': '2026年12月6日', '変更点': '無料の30日間フレッシュスタート、休みパス、トロフィー' },
          { 'バージョン': '1.5.2', 'リリース日': '2026年11月19日', '変更点': '雑談、その日の記憶、「What I know about you」' },
          { 'バージョン': '1.5.1', 'リリース日': '2026年11月14日', '変更点': '米国App Storeの名称をFitness & Habit Trackerに変更' },
          { 'バージョン': '1.5', 'リリース日': '2026年11月12日', '変更点': 'レース計画のためのコーチ質問、週次チェックイン' },
          { 'バージョン': '1.4', 'リリース日': '2026年11月9日', '変更点': 'サイクリング：ライド、記録、8週間・イベント計画' },
          { 'バージョン': '1.3.8', 'リリース日': '2026年11月4日', '変更点': 'Pajdo\'s lab：Proの2週間テスト（例：カフェイン）' },
          { 'バージョン': '1.3.6', 'リリース日': '2026年11月1日', '変更点': 'Walk to run（無料、9週間）、追加の質問' },
          { 'バージョン': '1.3.3', 'リリース日': '2026年10月25日', '変更点': '呼吸休憩、軽いレース計画、睡眠評価の表示' },
        ],
        note: 'バージョン1.5.2と1.7のリリースノートは「As always, it all stays on your device.」で終わっています。これは開発者の説明です。ポリシーによれば何が端末の外に出るかは、「プライバシーとネットワーク利用」を参照してください。',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '他のApple Watch向けヘルスアプリ',
        content: [
          '**Pajdoは同じApple Healthのデータを読む複数のアプリの1つで、違いは見せ方と質問に答える場所にあります。** Pajdoの公式サイトはAthlyticとBevelについて同じことを述べています。「They all read the same Apple Health data. Pajdo turns it into a mood instead of a score, opens the chart behind every reason and lets you ask about your numbers on your iPhone.」',
          '開発者は[7つのアプリの比較](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/)も公開しており、「We make Pajdo, so we\'re not neutral.」と書いています。PromptQuorumは2026年12月22日に英語・韓国語・日本語・ドイツ語で検索しましたが、Pajdoの独立したレビューや実機での比較は見つかりませんでした。そのため、下の表はその日に読み取った掲載情報だけに基づいています。',
        ],
        columns: ['アプリ', '料金モデル', '主な違い'],
        rows: [
          { 'アプリ': 'Pajdo', '料金モデル': '無料、Proは購読または買い切り', '主な違い': 'ムード表示。回答はiPhone上（開発者の説明）' },
          { 'アプリ': '[Athlytic](https://apps.apple.com/jp/app/athlytic-fitness-recovery/id1543571755)', '料金モデル': '無料ダウンロード、Pro購読', '主な違い': '回復・負荷スコア、Apple Intelligenceで質問' },
          { 'アプリ': '[Bevel](https://apps.apple.com/jp/app/bevel-ai%E3%83%98%E3%83%AB%E3%82%B9%E3%82%B3%E3%83%BC%E3%83%81/id6456176249)', '料金モデル': '無料ダウンロード、Pro購読', '主な違い': '回復・睡眠・負荷・ストレス・栄養のスコア' },
          { 'アプリ': '[Appleのヘルスケアアプリ](https://www.apple.com/jp/health/)', '料金モデル': 'iPhoneにプリインストール', '主な違い': 'コンディションと睡眠のスコア（Appleのページより）' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**2026年10月29日付のプライバシーポリシーは、健康データが端末の外に出ることはなく、あなたのデータは「当社にも、分析にも、iCloudにも、クラウド上のAIサービスにも」送られないと述べています。** さらに、質問に答えるAIも端末上で動くこと、健康データとPajdoが学習した内容はiCloudやデバイスのバックアップに含まれず、新しいiPhoneでは最初からやり直しになること、iPhoneとApple Watchは暗号化された形でデータをやり取りすることも記されています。',
          'ポリシーによれば、端末の外に出るものは限られています。利用分析は、同意した場合にのみ、ランダムなIDで、健康の数値やジャーナルの文章を含まない形でMixpanel（EUで保管）に送られ、2年後に削除されます。RevenueCatは購入状況と匿名のIDを受け取り、決済はApple、公式サイトのホスティングはVercelが担います。利用統計を共有してフィードバックを送る場合は、メールアドレス、電話番号、その他の数字が事前に除かれるとポリシーは述べています。設定の「Delete all data」で端末上のデータが削除されます。',
          'ポリシーには、読み取りや例外もいくつか挙げられています。サイクリングのパワーとFTP、周期の把握のための生理日、Apple Healthのエクスポートの任意の取り込み、そして任意の「Runs in my calendar」機能です。この機能では、iCloudまたはGoogleのカレンダー同期により項目が端末の外に出ます。App Storeのプライバシーラベルは「ユーザに関連付けられないデータ」で、分析のためのデバイスIDと製品の操作データが挙げられていますが、このラベルは開発者の自己申告です。',
          'ポリシーは、クロアチアのデータ保護当局AZOPを規制当局の可能性として挙げ、ワシントン州を引用した消費者健康データの節を設けています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'アプリはクローズドソースのため、これらの主張をコードで確認することはできず、PromptQuorumはネットワーク通信を監査していません。機微な健康データを扱う場合は、ご自身の端末で動作を確認してください。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者より',
        content: [
          'Pajdoの開発者であるJosip Markovic氏が、2026年10月26日にこのレビューの草稿を確認し、以下の一言コメントを寄せました。これは開発者自身の言葉として掲載するもので、PromptQuorumの独立した編集上の評価ではありません。2026年12月22日に追加したバージョン、類似アプリ、情報源の節は、この確認の対象ではありません。開発者はさらに、健康データは開発者にも、iCloudにも、クラウド上のAIサービスにも送られず、iPhoneの外に出ることはないと述べています。アプリはクローズドソースのため、PromptQuorumはコードでこれを確認できませんでした。',
          '「Apple Watchのデータを、健康データをどこにも送ることなく、友人のように説明してほしかったのです。そのため、数値はふつうのコードで計算し、Appleの端末上のモデルはそれを言葉にするだけで、Pajdoの顔でひと目で今の調子がわかります。これはウェルネスの相棒であって医療アプリではなく、診断は決してしません。次は、ユーザーが実際に尋ねる内容をもとに、ランナーや睡眠向けのコーチングを増やしていきます。」',
        ],
        note: '— Josip Markovic氏、開発者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**睡眠やHRVの解説がほしいApple Watchユーザー。** すべての結果の裏にグラフがあります。',
          '**健康データを端末内にとどめたい人。** 開発者は何もアップロードされないと述べています。ただしプライバシーの節の注意点があります。',
          '**回復状況に基づく計画がほしいランナーや、これから自転車を始める人。** レース計画とワークアウトの提案はProの機能で、ウォーキングからランニングへ、自転車の入門プランはリリースノートによれば無料です。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorumが確認できなかったこと',
        items: [
          '**実際の使用感。** PromptQuorumはアプリを実行していないため、ムードの正確さ、回答の質、バッテリー消費は評価していません。',
          '**端末上のAIという主張。** 公式サイトはApple Intelligenceと名指しし、ポリシーはAIが端末上で動くとだけ述べ、モデルの詳細は示されていません。いずれもコードでは確認できません。',
          '**ソースコードとライセンス。** アプリはクローズドソースで、公開リポジトリは見つかりませんでした。',
          '**通信。** ネットワーク通信は監査していないため、ポリシーに記載された分析は独立して検証されていません。',
          '**実績。** アプリの初回リリースは2026年10月で、2026年12月22日に読み取った米国・ドイツ・日本・韓国のApp Storeページには評価がなく、サポートの約束もありません。',
          '**医療での利用。** 開発者は、医療機器ではなく診断も行わないと述べています。続く変化があれば医師に相談してください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Apple Watchは必要ですか？',
            a: 'いいえ。公式サイトはApple Watchを必須ではないとしています。Apple Watchがあると、睡眠と心拍のデータが加わり、Watchアプリ、コンプリケーション、手首に送るワークアウト計画も使えます。',
          },
          {
            q: 'Apple Intelligenceなしでも使えますか？',
            a: '一部は使えます。公式サイトによれば、Apple Intelligenceがない場合、アプリは生成された回答の代わりにあらかじめ用意された返答を使います。ムードとグラフはふつうのコードで計算されます。',
          },
          {
            q: '日本語に対応していますか？ 対応言語は何ですか？',
            a: 'はい。公式サイトと掲載情報には日本語を含む17言語が挙げられ、英語、ドイツ語、フランス語、スペイン語、ポルトガル語、韓国語、中国語も含まれます。アプリはiPhoneに設定した言語に従います。日本のApp Storeでの名称は「習慣トラッカー・フィットネス: Pajdo」で、価格は月額¥1,300、年額¥6,000、買い切り¥11,000です。公式サイトは[get-pajdo.app/ja](https://get-pajdo.app/ja/)で日本語でも読めます。アラビア語は含まれていません。',
          },
          {
            q: 'Pajdoは医療アプリですか？',
            a: 'いいえ。開発者はウェルネスのコンパニオンと呼び、測定値を説明するだけで診断はしないと述べています。掲載情報の年齢区分は13+です（韓国のストアでは12+）。',
          },
          {
            q: 'CastmatesやLyonesseと同じ開発者ですか？',
            a: 'はい。2026年10月26日の開発者からPromptQuorumへのメールと、App Storeの同一の販売元名によります。公式サイト自体は、ほかのアプリに触れていません。',
          },
          {
            q: 'Pajdoは今も更新されていますか？',
            a: '2026年12月22日に読み取ったApp Storeのバージョン履歴によれば、はい。バージョン1.7が2026年12月6日にリリースされ、2026年10月15日以降は数日おきにリリースが続いています。PromptQuorumは3か月以上更新のないアプリに警告を表示しますが、ここには該当しません。',
          },
          {
            q: 'PajdoはAthlyticやBevelとどう違いますか？',
            a: 'Pajdoの公式サイトによれば、3つとも同じApple Healthのデータを読みます。Pajdoはスコアではなくムードで表示し、数値についてiPhone上で質問できます。App Storeの掲載情報によれば、AthlyticとBevelは回復スコアが中心で、無料でダウンロードでき、Pro購読があります。PromptQuorumは実機で比較していません。',
          },
          {
            q: 'なぜApp Storeで「習慣トラッカー・フィットネス: Pajdo」という名前なのですか？',
            a: 'バージョン1.5.1（2026年11月14日）のリリースノートによれば、ヘルスと睡眠のトラッカーを探す人が見つけやすいよう、PajdoのApp Storeでの名前が変わりました。使い方は以前と同じとのことです。名称はストアごとに異なり、米国ストアでは「Fitness & Habit Tracker: Pajdo」です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'Pajdoは、開発者によれば質問への回答がApple IntelligenceによってiPhone上で動く無料のApple Healthコンパニオンで、8つのムード、すべての結果の裏にあるグラフ、無料のコーチングプラン、ワークアウト計画のためのPro機能を備えています。最終更新は2026年12月6日で、リリースが続いているため、放置プロジェクトの警告は該当しません。一方で、クローズドソースで新しく、2026年12月22日に読み取った米国・ドイツ・日本・韓国のApp Storeページでは評価がなく、iOS 26が必要で、端末上で動作するという主張は確認できません。自分の数値を説明してほしく、新しくてクローズドなアプリを受け入れられるApple Watchユーザーに向いています。同じ開発者の別のアプリは[Lyonesseレビュー](/ja/power-local-llm/lyonesse-review)で読めます。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのPajdo](https://apps.apple.com/jp/app/%E7%BF%92%E6%85%A3%E3%83%88%E3%83%A9%E3%83%83%E3%82%AB%E3%83%BC-%E3%83%95%E3%82%A3%E3%83%83%E3%83%88%E3%83%8D%E3%82%B9-pajdo/id6811650058) — 価格、バージョン履歴、リリースノート、要件、年齢区分、プライバシーラベル、アプリ内課金。2026年12月22日に読み取った。',
          '[Pajdo公式サイト](https://get-pajdo.app/ja/) — 機能、プラン、AIとプライバシーに関する主張、対応言語。2026年12月22日に読み取った。',
          '[Pajdoプライバシーポリシー](https://get-pajdo.app/ja/privacy/) — 運営者、データの扱い、分析、保持期間。記載日は2026年10月29日、2026年12月22日に読み取った。',
          '[Pajdoプレスページ](https://get-pajdo.app/ja/press/) — 開発者の所在地とプレスキット。2026年12月22日に読み取った。',
          '[Pajdo比較ページ](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) — 開発者自身による7つのアプリの比較（英語）。2026年12月22日に読み取った。',
          'App Storeの[Athlytic](https://apps.apple.com/jp/app/athlytic-fitness-recovery/id1543571755)と[Bevel](https://apps.apple.com/jp/app/bevel-ai%E3%83%98%E3%83%AB%E3%82%B9%E3%82%B3%E3%83%BC%E3%83%81/id6456176249) — 料金モデルと機能。2026年12月22日に読み取った。',
          '[Appleのヘルスケア](https://www.apple.com/jp/health/) — Appleによるヘルスケアアプリの説明。2026年12月22日に読み取った。',
          '開発者からPromptQuorumへのメール（2026年10月26日）— CastmatesおよびLyonesseと同じ開発者であることの確認と、開発者の一言コメント。独立した検証はしていません。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Lyonesseレビュー](/ja/power-local-llm/lyonesse-review) — 同じ開発者による、端末上の文字起こしとドキュメントチャットのアプリ。',
          '[Castmatesレビュー](/ja/power-local-llm/castmates-review) — 同じ開発者による、オフラインのAIキャラクターチャットアプリ。',
          '[iPhoneで使うローカルAIガイド](/ja/power-local-llm/local-ai-on-iphone-guide) — iPhoneのローカルAIにできることとできないこと。',
          '[2026年のiPhone向けローカルLLMアプリ ベスト](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone向けのより広い比較。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pajdo-review-hero-pt.webp',
    title: 'Análise do Pajdo: companheiro do Apple Health com IA no aparelho, segundo o desenvolvedor',
    seoTitle: 'Análise do Pajdo: companheiro do Apple Health no iPhone',
    intro:
      'O Pajdo é um app para iPhone, iPad e Apple Watch que lê os dados do Apple Health e, segundo o desenvolvedor, responde a perguntas sobre eles com a Apple Intelligence no aparelho. Está listado com o nome de vendedor Josip Markovic, o mesmo desenvolvedor do [Castmates](/pt/power-local-llm/castmates-review) e do [Lyonesse](/pt/power-local-llm/lyonesse-review); na loja brasileira, chama-se "Hábitos e fitness: Pajdo". Foi lançado em 13 de outubro de 2026 e atualizado pela última vez em 6 de dezembro de 2026 (versão 1.7). Esta análise reflete a página da App Store, o site e a política de privacidade, lidos em 22 de dezembro de 2026.',
    metaDescription:
      'Análise do Pajdo: app grátis para iPhone e Apple Watch que explica dados do Apple Health e, segundo o desenvolvedor, responde no aparelho. Preços.',
    twitterDescription:
      'Análise do Pajdo: um companheiro do Apple Health gratuito e de código fechado para iPhone e Apple Watch, atualizado pela última vez em 6 de dezembro de 2026. Preços, privacidade, alternativas e o que as fontes não confirmam.',
    audience:
      'Donos de iPhone e Apple Watch que querem ter os dados do Apple Health explicados por uma IA no aparelho e precisam saber quanto custa, o que sai do celular e o que as fontes não confirmam.',
    readTime: '9 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Pajdo',
    targetKeywords: [
      'pajdo app',
      'análise pajdo app',
      'pajdo apple watch',
      'companheiro ia apple health iphone',
      'app de saúde com ia no aparelho',
      'app de sono e hrv para apple watch',
      'pajdo vs athlytic bevel',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Watch'],
    leadAnswerBlock:
      '**O Pajdo é um app gratuito para iPhone e Apple Watch que mostra dados do Apple Health como um de oito humores e, segundo o desenvolvedor, responde no aparelho.** É de código fechado, exige iOS 26 e foi atualizado em 6 de dezembro de 2026 (App Store).',
    quickAnswerTop: {
      pt: {
        question: 'O Pajdo mantém mesmo seus dados de saúde no iPhone?',
        answer:
          'Segundo o site e a política de privacidade, sim: os dados de saúde, os cálculos e as respostas às perguntas ficam no aparelho, sem conta. Estatísticas de uso opcionais, o status da compra e, se você ativar a sincronização do calendário, entradas do calendário podem sair. Ninguém fora do desenvolvedor consegue verificar isso no código, porque o app é de código fechado.',
        bullets: [
          'Gratuito na [App Store](https://apps.apple.com/br/app/h%C3%A1bitos-e-fitness-pajdo/id6811650058) para iPhone, iPad e Apple Watch; segundo a página, exige iOS, iPadOS e watchOS 26.0 ou posterior.',
          'Última atualização em 6 de dezembro de 2026 (versão 1.7), segundo o histórico de versões da App Store.',
          'Lê do Apple Health o sono, a HRV, a frequência cardíaca em repouso, a frequência respiratória, a temperatura do pulso, os passos e os treinos.',
          'Compara cada número com a sua própria faixa habitual, não com médias da população.',
          'As perguntas são respondidas pela Apple Intelligence; sem ela, o app recorre a respostas predefinidas.',
          'É um companheiro de bem-estar, não um dispositivo médico: descreve medições e não faz diagnósticos.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Pajdo?', anchor: 'what-is-pajdo' },
      { label: 'Onde baixar', anchor: 'get-it' },
      { label: 'Preços', anchor: 'pricing' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Atualizações recentes', anchor: 'recent-updates' },
      { label: 'Outros apps de saúde para Apple Watch', anchor: 'vs-alternatives' },
      { label: 'Privacidade e uso de rede', anchor: 'privacy' },
      { label: 'A palavra do desenvolvedor', anchor: 'from-the-maker' },
      { label: 'Para quem é', anchor: 'who-should-use' },
      { label: 'O que a PromptQuorum não conseguiu verificar', anchor: 'who-should-not-use' },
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
            text: 'O Pajdo é um companheiro do Apple Health de código fechado para iPhone e Apple Watch que, segundo o desenvolvedor, executa as respostas às suas perguntas no aparelho por meio da Apple Intelligence, sem conta e com um nível gratuito.',
          },
          {
            type: 'plain-terms',
            text: 'Você libera o acesso ao Apple Health e o app mostra como seu sono, seu coração e sua atividade se comparam com a sua própria faixa habitual; depois você pode fazer perguntas sobre os números.',
          },
        ],
        items: [
          'Desenvolvedor: a Markovic Software, um negócio de profissional autônomo na Croácia, segundo a página de imprensa, que também faz o Castmates e o Lyonesse; sem código-fonte público.',
          'Manutenção: primeiro lançamento em 13 de outubro de 2026 e versão 1.7 em 6 de dezembro de 2026, segundo o histórico de versões da App Store lido em 22 de dezembro de 2026, então nenhum aviso de projeto abandonado se aplica.',
          'Histórico: as páginas da App Store dos EUA, da Alemanha, do Japão e da Coreia não mostravam avaliações em 22 de dezembro de 2026, e a PromptQuorum não encontrou nenhuma análise independente.',
          'Requisitos: iOS, iPadOS e watchOS 26.0 ou posterior; um Apple Watch é opcional, mas acrescenta dados de sono e de coração.',
          'Idiomas: o app segue o idioma do iPhone e lista 17, incluindo oito dos nove idiomas deste site (não o árabe).',
          'Revisão do desenvolvedor: Josip Markovic, o desenvolvedor, revisou a primeira versão desta página em 26 de outubro de 2026 e enviou uma nota (veja A palavra do desenvolvedor).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia na página da App Store, no site, na página de imprensa e na política de privacidade do desenvolvedor, lidos em 22 de dezembro de 2026. A PromptQuorum não instalou, testou nem mediu o app. O Pajdo é um app de bem-estar e esta análise não é aconselhamento médico.',
          },
        ],
      },
      overview: {
        id: 'what-is-pajdo',
        title: 'O que é o Pajdo?',
        content: [
          '**O Pajdo é um app de bem-estar construído em torno de um pequeno mascote verde que veste seus dados do Apple Health como um humor.** O site lista oito humores, como Steady, Tired, Running warm e Couch mode, e cada um abre o gráfico por trás dele. O nome significa "parceiro" em croata.',
          'O desenvolvedor por trás do Pajdo é Josip Markovic, que confirmou à PromptQuorum em 26 de outubro de 2026 que também faz o [Castmates](/pt/power-local-llm/castmates-review), um app de roleplay offline, e o [Lyonesse](/pt/power-local-llm/lyonesse-review), um app de transcrição no aparelho. A App Store mostra o mesmo nome de vendedor nos três apps, e a política de privacidade nomeia o operador como Markovic Software, obrt za usluge.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde baixar',
        content: [
          '**O Pajdo é instalado pela App Store; não há versão para Android, para desktop nem código-fonte.** Os links abaixo são os que a página e o site do desenvolvedor usam.',
        ],
        columns: ['Plataforma', 'Onde baixar'],
        rows: [
          { 'Plataforma': 'iPhone, iPad, Apple Watch', 'Onde baixar': '[App Store](https://apps.apple.com/br/app/h%C3%A1bitos-e-fitness-pajdo/id6811650058) (iOS, iPadOS, watchOS 26.0 ou posterior, 109,7 MB)' },
          { 'Plataforma': 'Site', 'Onde baixar': '[get-pajdo.app](https://get-pajdo.app/pt/)' },
          { 'Plataforma': 'Política de privacidade', 'Onde baixar': '[get-pajdo.app/privacy](https://get-pajdo.app/pt/privacy/) (data: 29 de outubro de 2026)' },
          { 'Plataforma': 'Dados de saúde do consumidor', 'Onde baixar': '[get-pajdo.app/privacy](https://get-pajdo.app/pt/privacy/#consumer-health-data) (seção)' },
          { 'Plataforma': 'Kit de imprensa', 'Onde baixar': '[get-pajdo.app/press](https://get-pajdo.app/pt/press/)' },
        ],
        note: 'Versão lida: 1.7, lançada em 6 de dezembro de 2026 segundo a página da App Store lida em 22 de dezembro de 2026; o primeiro lançamento foi em 13 de outubro de 2026. A página também indica compatibilidade com Macs com chip Apple e com o Apple Vision Pro. As respostas de IA exigem um aparelho compatível com a Apple Intelligence; em outros aparelhos, segundo o site, o Pajdo usa respostas predefinidas.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preços',
        content: [
          '**O Pajdo é gratuito para baixar, e o Pajdo Pro é vendido como assinatura mensal ou anual ou como compra única vitalícia.** A página diz que não há teste gratuito porque a versão gratuita não tem limite de tempo. Os preços abaixo são da App Store do Brasil, lida em 22 de dezembro de 2026, e variam conforme a loja.',
        ],
        columns: ['Plano', 'O que inclui', 'Preço (loja BR)'],
        rows: [
          { 'Plano': 'Grátis', 'O que inclui': 'Os 8 humores, 30 dias de tendências, 5 perguntas por semana', 'Preço (loja BR)': 'R$ 0' },
          { 'Plano': 'Pro mensal', 'O que inclui': 'Perguntas ilimitadas, histórico completo, planos de treino', 'Preço (loja BR)': 'R$ 49,90/mês' },
          { 'Plano': 'Pro anual', 'O que inclui': 'Igual ao mensal', 'Preço (loja BR)': 'R$ 249,90/ano' },
          { 'Plano': 'Pro vitalício', 'O que inclui': 'Igual ao mensal, compra única', 'Preço (loja BR)': 'R$ 499,90' },
        ],
        note: 'A loja dos EUA mostra US$ 7,99, US$ 39,99 e US$ 69,99; as da Alemanha, da Espanha e da França, € 8,99, € 44,99 e € 79,99; a do Japão, ¥ 1.300, ¥ 6.000 e ¥ 11.000; a da Coreia, ₩ 12.000, ₩ 66.000 e ₩ 110.000. Os preços eram os mesmos em 26 de outubro de 2026. As assinaturas renovam até você cancelar na sua conta Apple.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**A configuração segue a ordem descrita no site e na página; a PromptQuorum não executou esses passos.**',
        ],
        numberedItems: [
          {
            title: 'Confira seu aparelho',
            whyItMatters: 'O Pajdo exige iOS ou iPadOS 26.0 ou posterior. Para as respostas de IA, o iPhone precisa ser compatível com a Apple Intelligence; caso contrário, você recebe respostas predefinidas.',
          },
          {
            title: 'Instale o app e permita o acesso ao Apple Health',
            whyItMatters: 'O app lê apenas as categorias do Apple Health que você permitir e, segundo o site, não é preciso conta nem cadastro.',
          },
          {
            title: 'Use o Apple Watch, se tiver um',
            whyItMatters: 'O relógio é opcional, mas os dados de sono e de coração vêm dele. O Pajdo compara seus números com os seus próprios últimos 28 dias, ou 60 dias no caso da HRV.',
          },
          {
            title: 'Toque em um humor para ver o gráfico',
            whyItMatters: 'Cada humor abre os dados por trás dele, para você conferir a conclusão por conta própria.',
          },
          {
            title: 'Faça uma pergunta',
            whyItMatters: 'O plano gratuito permite 5 perguntas por semana sobre seu sono, seu coração ou seus treinos; o Pro remove o limite. Segundo as notas das versões 1.3.7 e 1.5.2, as perguntas que você responde com um toque não gastam as gratuitas.',
          },
          {
            title: 'Escolha um recomeço de 30 dias',
            whyItMatters: 'Opcional, a partir da versão 1.7: escolha uma meta, como se mexer mais ou dormir melhor. Segundo as notas da versão, os dias são marcados a partir do Apple Health, há um passe de descanso por semana e troféus aos 7, 14, 21 e 30 dias.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem da página da App Store e de suas notas de versão, do site ou da política de privacidade, lidos em 22 de dezembro de 2026.**',
        ],
        items: [
          '**Humores e gráficos.** Oito humores resumem seus dados; cada um pode ser tocado e mostra o gráfico por trás.',
          '**Perguntas sobre seus números.** Você pergunta com suas próprias palavras e recebe seus próprios números de volta; segundo o site, código simples faz a conta e a Apple Intelligence redige a resposta.',
          '**Conversa e memória.** Segundo as notas da versão 1.5.2 (19 de novembro de 2026), com a Apple Intelligence o Pajdo lembra a conversa do dia e mostra uma tela "What I know about you".',
          '**Resumo diário e retrospectiva semanal.** Um resumo curto é escrito no aparelho a cada manhã, e as notificações se limitam a cerca de duas por dia.',
          '**Registros.** Humor, energia, sintomas e minutos de atenção plena podem ser registrados pelo iPhone, pelo Apple Watch ou por um widget; humor, sintomas e minutos de atenção plena podem ser gravados de volta no Apple Health.',
          '**Planos de treino guiado.** Segundo as notas da versão: Walk to run (grátis, 9 semanas), Get into riding (grátis, 8 semanas de 3 pedaladas), um recomeço de 30 dias (grátis, desde a 1.7), planos de corrida a partir de uma entrevista com um treinador e, no Pro, pedaladas de evento de 50, 100 ou 160 km.',
          '**Ferramentas Pro.** Planos de treino que se adaptam ao sono e à HRV e podem ser enviados ao Apple Watch, planos de corrida de 5K a maratona, testes de duas semanas como um horário-limite para a cafeína, correlações, carga de treino, um diário que se etiqueta sozinho e um relatório em PDF para consultas médicas com tendências, sintomas, medicamentos e resultados de exames.',
          '**Registro do ciclo.** Existe um registro e calendário de ciclo opcional, e a página diz que o Pajdo nunca faz previsões a partir dele.',
        ],
      },
      recentUpdates: {
        id: 'recent-updates',
        title: 'Atualizações recentes',
        content: [
          '**O histórico de versões da App Store lista 18 lançamentos entre 15 de outubro e 6 de dezembro de 2026, e a versão 1.7 é a mais recente.** A tabela resume as notas de versão lidas em 22 de dezembro de 2026; quem as escreve é o desenvolvedor, e a PromptQuorum não testou as mudanças.',
        ],
        columns: ['Versão', 'Lançada em', 'O que mudou'],
        rows: [
          { 'Versão': '1.7', 'Lançada em': '6 de dezembro de 2026', 'O que mudou': 'Recomeço grátis de 30 dias, passe de descanso, troféus' },
          { 'Versão': '1.5.2', 'Lançada em': '19 de novembro de 2026', 'O que mudou': 'Conversa; memória do dia; "What I know about you"' },
          { 'Versão': '1.5.1', 'Lançada em': '14 de novembro de 2026', 'O que mudou': 'Nome na loja dos EUA: Fitness & Habit Tracker' },
          { 'Versão': '1.5', 'Lançada em': '12 de novembro de 2026', 'O que mudou': 'Entrevista de corrida para planos, check-in semanal' },
          { 'Versão': '1.4', 'Lançada em': '9 de novembro de 2026', 'O que mudou': 'Ciclismo: pedaladas, recordes, planos de 8 semanas' },
          { 'Versão': '1.3.8', 'Lançada em': '4 de novembro de 2026', 'O que mudou': 'Pajdo\'s lab: testes Pro de duas semanas, ex. cafeína' },
          { 'Versão': '1.3.6', 'Lançada em': '1 de novembro de 2026', 'O que mudou': 'Walk to run (grátis, 9 semanas), perguntas de acompanhamento' },
          { 'Versão': '1.3.3', 'Lançada em': '25 de outubro de 2026', 'O que mudou': 'Pausas de respiração, plano de corrida leve, avaliar o sono' },
        ],
        note: 'As notas das versões 1.5.2 e 1.7 terminam com "As always, it all stays on your device." Essa é uma afirmação do desenvolvedor; o que, segundo a política, sai do celular está em Privacidade e uso de rede.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Outros apps de saúde para Apple Watch',
        content: [
          '**O Pajdo é um dos vários apps que leem os mesmos dados do Apple Health, então a diferença está na apresentação e em onde as perguntas são respondidas.** O site do Pajdo diz o mesmo sobre o Athlytic e o Bevel: "They all read the same Apple Health data. Pajdo turns it into a mood instead of a score, opens the chart behind every reason and lets you ask about your numbers on your iPhone."',
          'O desenvolvedor também publica uma [comparação de sete apps](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) e escreve "We make Pajdo, so we\'re not neutral." A PromptQuorum não encontrou nenhuma análise independente nem comparação prática do Pajdo em buscas em inglês, coreano, japonês e alemão em 22 de dezembro de 2026, então a tabela usa apenas as páginas lidas nesse dia.',
        ],
        columns: ['App', 'Modelo de preço', 'Diferença principal'],
        rows: [
          { 'App': 'Pajdo', 'Modelo de preço': 'Grátis; Pro por assinatura ou vitalício', 'Diferença principal': 'Humores; respostas no iPhone, segundo o desenvolvedor' },
          { 'App': '[Athlytic](https://apps.apple.com/br/app/athlytic-fitness-recovery/id1543571755)', 'Modelo de preço': 'Download grátis; assinatura Pro', 'Diferença principal': 'Recuperação e esforço; perguntas com Apple Intelligence' },
          { 'App': '[Bevel](https://apps.apple.com/br/app/bevel-coach-de-sa%C3%BAde-ia/id6456176249)', 'Modelo de preço': 'Download grátis; assinatura Pro', 'Diferença principal': 'Notas de recuperação, sono, esforço, estresse, nutrição' },
          { 'App': '[App Saúde da Apple](https://www.apple.com/br/health/)', 'Modelo de preço': 'Pré-instalado no iPhone', 'Diferença principal': 'Notas de prontidão e sono, segundo a página da Apple' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso de rede',
        content: [
          '**A política de privacidade, com data de 29 de outubro de 2026, diz que os dados de saúde nunca saem do celular e que nenhum dos seus dados vai "para nós, para análises, para o iCloud ou para um serviço de IA na nuvem".** Acrescenta que a IA que responde às suas perguntas também roda no seu aparelho, que os dados de saúde e o que o Pajdo aprende ficam fora do iCloud e dos backups do aparelho, de modo que um celular novo começa do zero, e que o iPhone e o Apple Watch trocam dados de forma criptografada.',
          'Segundo a política, o que sai do celular é limitado. A análise de uso vai para o Mixpanel, armazenada na UE, apenas se você consentir, com um ID aleatório e sem valores de saúde nem texto do diário, e é apagada após dois anos. A RevenueCat recebe o status da compra e um ID anônimo, a Apple processa os pagamentos e a Vercel hospeda o site. Se você compartilhar estatísticas de uso e enviar comentários, a política diz que e-mails, telefones e outros números são removidos antes. "Delete all data" nos ajustes remove o que está no aparelho.',
          'A política lista algumas leituras e exceções: potência e FTP no ciclismo, dias de menstruação para a percepção do ciclo, uma importação opcional de uma exportação do Apple Health e um recurso opcional "Runs in my calendar", em que a sincronização com o calendário do iCloud ou do Google tira entradas do celular. O rótulo de privacidade da App Store diz "Dados não vinculados a você" e lista ID do dispositivo e dados de interação com o produto para análises; esse rótulo é declarado pelo próprio desenvolvedor.',
          'A política aponta a autoridade croata de proteção de dados AZOP como possível reguladora e tem uma seção sobre dados de saúde do consumidor que cita o estado de Washington.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O app é de código fechado, então nenhuma dessas afirmações pode ser verificada no código, e a PromptQuorum não auditou o tráfego de rede. Quem lida com dados de saúde sensíveis deve verificar o comportamento no próprio aparelho.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do desenvolvedor',
        content: [
          'Josip Markovic, o desenvolvedor do Pajdo, revisou o rascunho desta análise em 26 de outubro de 2026 e enviou a nota abaixo. Ela é apresentada como palavras do próprio desenvolvedor, não como avaliação editorial independente da PromptQuorum. As seções de versões, alternativas e fontes acrescentadas em 22 de dezembro de 2026 não fizeram parte dessa revisão. Ele acrescenta que os dados de saúde nunca saem do celular, nem para ele, nem para o iCloud, nem para um serviço de IA na nuvem; a PromptQuorum não pôde verificar isso no código, porque o app é de código fechado:',
          '"Eu queria meus dados do Apple Watch explicados como um amigo explicaria, sem enviar meus dados de saúde para lugar nenhum. Por isso, os números são calculados por código simples, o modelo da Apple no aparelho só os transforma em palavras, e o rosto do Pajdo mostra como você está num relance. É um companheiro de bem-estar, não um app médico, e nunca faz diagnósticos. Os próximos passos são mais orientação para corredores e para o sono, com base no que as pessoas realmente perguntam."',
        ],
        note: '— Josip Markovic, desenvolvedor',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Donos de Apple Watch que querem o sono e a HRV explicados.** Os gráficos ficam por trás de cada conclusão.',
          '**Quem prefere manter os dados de saúde no celular.** O desenvolvedor diz que nada é enviado, com as ressalvas da seção de privacidade.',
          '**Corredores e ciclistas iniciantes que querem planos baseados na recuperação.** Os planos de corrida e as sugestões de treino são recursos Pro; os planos de iniciação para caminhar e correr e para pedalar são gratuitos, segundo as notas da versão.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que a PromptQuorum não conseguiu verificar',
        items: [
          '**Qualidade no uso real.** A PromptQuorum não executou o app, então a precisão dos humores, a qualidade das respostas e o uso de bateria não são avaliados.',
          '**A afirmação sobre a IA no aparelho.** O site nomeia a Apple Intelligence, a política só diz que a IA roda no aparelho e nenhum detalhe do modelo é dado; nada disso pode ser verificado no código.',
          '**Código-fonte e licença.** O app é de código fechado e nenhum repositório público foi encontrado.',
          '**Tráfego.** A PromptQuorum não auditou o tráfego de rede, então as análises descritas na política não foram verificadas de forma independente.',
          '**Histórico.** O app foi lançado em outubro de 2026, as páginas da App Store dos EUA, da Alemanha, do Japão e da Coreia não mostravam avaliações em 22 de dezembro de 2026 e não há nenhum compromisso de suporte.',
          '**Uso médico.** O desenvolvedor afirma que não é um dispositivo médico e que nunca faz diagnósticos; fale com um médico sobre mudanças persistentes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de um Apple Watch?',
            a: 'Não. O site o chama de opcional; ele acrescenta dados de sono e de coração e habilita o app do relógio, as complicações e os planos de treino enviados ao pulso.',
          },
          {
            q: 'O Pajdo funciona sem a Apple Intelligence?',
            a: 'Em parte. Segundo o site, sem a Apple Intelligence o app usa respostas predefinidas em vez de respostas geradas; os humores e os gráficos são calculados por código simples.',
          },
          {
            q: 'Quais idiomas ele suporta e existe em português?',
            a: 'O site e a página nomeiam 17 idiomas, entre eles português, inglês, alemão, francês, espanhol, japonês, coreano e chinês; o app segue o idioma definido no iPhone. A página brasileira chama-se "Hábitos e fitness: Pajdo" (R$ 49,90, R$ 249,90 e R$ 499,90) e o site existe em português em [get-pajdo.app/pt](https://get-pajdo.app/pt/). O árabe não está entre os idiomas.',
          },
          {
            q: 'O Pajdo é um app médico?',
            a: 'Não. O desenvolvedor o descreve como um companheiro de bem-estar que descreve suas medições e nunca faz diagnósticos, e a página o classifica entre 12+ e 13+, conforme a loja.',
          },
          {
            q: 'É do mesmo desenvolvedor do Castmates e do Lyonesse?',
            a: 'Sim, segundo o e-mail do desenvolvedor à PromptQuorum em 26 de outubro de 2026 e o mesmo nome de vendedor na App Store. O próprio site não menciona os outros apps.',
          },
          {
            q: 'O Pajdo ainda recebe atualizações?',
            a: 'Segundo o histórico de versões da App Store, lido em 22 de dezembro de 2026, sim: a versão 1.7 saiu em 6 de dezembro de 2026, depois de lançamentos a cada poucos dias desde 15 de outubro de 2026. A PromptQuorum mostra um aviso para apps sem atualização há mais de três meses; aqui ele não se aplica.',
          },
          {
            q: 'Como o Pajdo se diferencia do Athlytic ou do Bevel?',
            a: 'Segundo o site do Pajdo, os três leem os mesmos dados do Apple Health; o Pajdo mostra um humor em vez de uma nota e deixa você perguntar sobre seus números no iPhone. Segundo as páginas da App Store, o Athlytic e o Bevel giram em torno de notas de recuperação e são de download gratuito com assinatura Pro. A PromptQuorum não os comparou na prática.',
          },
          {
            q: 'Por que se chama "Hábitos e fitness: Pajdo" na App Store?',
            a: 'Segundo as notas da versão 1.5.1 (14 de novembro de 2026), o Pajdo ganhou um novo nome na App Store para que quem procura um monitor de saúde e sono o encontre, e tudo funciona como antes. O título varia conforme a loja; na dos EUA é "Fitness & Habit Tracker: Pajdo".',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O Pajdo é um companheiro do Apple Health gratuito que, segundo o desenvolvedor, responde às suas perguntas no iPhone por meio da Apple Intelligence, com oito humores, gráficos por trás de cada conclusão, planos guiados gratuitos e ferramentas Pro para planejar treinos. Foi atualizado pela última vez em 6 de dezembro de 2026 e recebe versões com frequência, então nenhum aviso de projeto abandonado se aplica. Em contrapartida, é de código fechado, jovem, sem avaliações nas páginas da App Store dos EUA, da Alemanha, do Japão e da Coreia lidas em 22 de dezembro de 2026, exige iOS 26 e a afirmação sobre o funcionamento no aparelho não pode ser verificada. Serve para donos de Apple Watch que querem os números explicados e aceitam um app jovem e fechado; quem procura o outro trabalho do mesmo desenvolvedor pode ler a [análise do Lyonesse](/pt/power-local-llm/lyonesse-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Pajdo na App Store](https://apps.apple.com/br/app/h%C3%A1bitos-e-fitness-pajdo/id6811650058) — preço, histórico de versões, notas de versão, requisitos, classificação etária, rótulo de privacidade e compras no app, lidos em 22 de dezembro de 2026.',
          '[Site do Pajdo](https://get-pajdo.app/pt/) — recursos, planos, afirmações sobre IA e privacidade e idiomas, lidos em 22 de dezembro de 2026.',
          '[Política de privacidade do Pajdo](https://get-pajdo.app/pt/privacy/) — operador, tratamento de dados, análises e retenção, com data de 29 de outubro de 2026, lida em 22 de dezembro de 2026.',
          '[Página de imprensa do Pajdo](https://get-pajdo.app/pt/press/) — localização do desenvolvedor e kit de imprensa, lidos em 22 de dezembro de 2026.',
          '[Página de comparação do Pajdo](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) — a comparação de sete apps feita pelo próprio desenvolvedor (em inglês), lida em 22 de dezembro de 2026.',
          '[Athlytic](https://apps.apple.com/br/app/athlytic-fitness-recovery/id1543571755) e [Bevel](https://apps.apple.com/br/app/bevel-coach-de-sa%C3%BAde-ia/id6456176249) na App Store — modelo de preço e recursos, lidos em 22 de dezembro de 2026.',
          '[Apple Saúde](https://www.apple.com/br/health/) — a descrição da Apple do app Saúde, lida em 22 de dezembro de 2026.',
          'E-mail do desenvolvedor à PromptQuorum, 26 de outubro de 2026 — confirma que é o mesmo desenvolvedor do Castmates e do Lyonesse e envia a nota do desenvolvedor; não verificado de forma independente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Lyonesse](/pt/power-local-llm/lyonesse-review) — o app de transcrição no aparelho e chat de documentos do mesmo desenvolvedor.',
          '[Análise do Castmates](/pt/power-local-llm/castmates-review) — o app de chat de personagens com IA offline do mesmo desenvolvedor.',
          '[IA local no iPhone: guia](/pt/power-local-llm/local-ai-on-iphone-guide) — o que a IA local pode e não pode fazer em um iPhone.',
          '[Os melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama mais amplo para iPhone.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pajdo-review-hero-ar.webp',
    title: 'مراجعة Pajdo: رفيق Apple Health يجيب على iPhone وفق مطوّره',
    seoTitle: 'مراجعة Pajdo: رفيق لبيانات Apple Health على iPhone',
    intro:
      'Pajdo تطبيق لأجهزة iPhone وiPad وApple Watch يقرأ بيانات Apple Health ويجيب، وفق مطوّره، عن الأسئلة المتعلقة بها باستخدام Apple Intelligence على الجهاز. وهو مدرج في App Store باسم البائع Josip Markovic، أي المطوّر نفسه الذي يقف وراء [Castmates](/ar/power-local-llm/castmates-review) و[Lyonesse](/ar/power-local-llm/lyonesse-review)، ويظهر منذ الإصدار 1.5.1 في المتجر الأمريكي بعنوان "Fitness & Habit Tracker: Pajdo". صدر لأول مرة في 13 أكتوبر 2026 وجرى تحديثه آخر مرة في 6 ديسمبر 2026 (الإصدار 1.7). تعكس هذه المراجعة صفحة App Store والموقع وسياسة الخصوصية كما قُرئت في 22 ديسمبر 2026.',
    metaDescription:
      'مراجعة Pajdo: تطبيق مجاني لأجهزة iPhone وApple Watch يشرح بيانات Apple Health ويجيب عن الأسئلة، وفق مطوّره، على الجهاز. التحديثات والأسعار والخصوصية.',
    twitterDescription:
      'مراجعة Pajdo: رفيق مجاني ومغلق المصدر لبيانات Apple Health على iPhone وApple Watch، آخر تحديث له في 6 ديسمبر 2026. الأسعار والخصوصية والبدائل وما لا تؤكده المصادر.',
    audience:
      'مستخدمو iPhone وApple Watch الذين يريدون أن يشرح لهم ذكاء اصطناعي على الجهاز بيانات Apple Health، ويحتاجون إلى معرفة تكلفته وما يغادر الهاتف وما لا تؤكده المصادر.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Pajdo',
    targetKeywords: [
      'pajdo',
      'مراجعة تطبيق pajdo',
      'pajdo apple watch',
      'رفيق ذكاء اصطناعي لتطبيق apple health على iphone',
      'تطبيق صحي بالذكاء الاصطناعي على الجهاز',
      'تطبيق apple watch للنوم وتقلب معدل ضربات القلب',
      'pajdo مقابل athlytic وbevel',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Watch'],
    leadAnswerBlock:
      '**Pajdo تطبيق مجاني لأجهزة iPhone وApple Watch يعرض بيانات Apple Health على هيئة واحدة من ثماني حالات مزاجية، ويجيب عن الأسئلة، وفق مطوّره، على الجهاز.** وهو مغلق المصدر ويتطلب iOS 26، وكان آخر تحديث له في 6 ديسمبر 2026 (App Store).',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي Pajdo بياناتك الصحية فعلًا على iPhone؟',
        answer:
          'وفق موقعه وسياسة الخصوصية، نعم: تبقى البيانات الصحية والحسابات والإجابة عن الأسئلة على الجهاز، دون حساب. وقد تغادره إحصاءات الاستخدام الاختيارية وحالة الشراء، وكذلك عناصر التقويم إذا فعّلت مزامنته. ولا يستطيع أحد خارج المطوّر التحقق من ذلك في الشفرة، لأن التطبيق مغلق المصدر.',
        bullets: [
          'مجاني على [App Store](https://apps.apple.com/us/app/fitness-habit-tracker-pajdo/id6811650058) لأجهزة iPhone وiPad وApple Watch؛ وتشترط الصفحة iOS وiPadOS وwatchOS 26.0 أو أحدث.',
          'آخر تحديث في 6 ديسمبر 2026 (الإصدار 1.7)، وفق سجل الإصدارات في App Store.',
          'يقرأ من Apple Health النوم وتقلب معدل ضربات القلب (HRV) ومعدل ضربات القلب أثناء الراحة ومعدل التنفس ودرجة حرارة المعصم والخطوات والتمارين.',
          'يقارن كل رقم بنطاقك المعتاد أنت، لا بمتوسطات السكان.',
          'تجيب Apple Intelligence عن الأسئلة؛ وبدونها يعود التطبيق إلى ردود مكتوبة مسبقًا.',
          'رفيق للعافية وليس جهازًا طبيًا: يصف القياسات ولا يشخّص.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Pajdo؟', anchor: 'what-is-pajdo' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'الأسعار', anchor: 'pricing' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'ميزات أكدتها المصادر', anchor: 'key-features' },
      { label: 'آخر التحديثات', anchor: 'recent-updates' },
      { label: 'تطبيقات صحية أخرى لـ Apple Watch', anchor: 'vs-alternatives' },
      { label: 'الخصوصية واستخدام الشبكة', anchor: 'privacy' },
      { label: 'من مطوّر التطبيق', anchor: 'from-the-maker' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم تتمكن PromptQuorum من التحقق منه', anchor: 'who-should-not-use' },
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
            text: 'Pajdo رفيق مغلق المصدر لبيانات Apple Health على iPhone وApple Watch، يقول المطوّر إن الإجابة عن الأسئلة فيه تعمل على الجهاز عبر Apple Intelligence، دون حساب وبفئة مجانية.',
          },
          {
            type: 'plain-terms',
            text: 'تمنح التطبيق إذن الوصول إلى Apple Health، فيعرض كيف يقارن نومك وقلبك ونشاطك بنطاقك المعتاد، ثم يتيح لك طرح أسئلة عن الأرقام.',
          },
        ],
        items: [
          'المطوّر: Markovic Software، منشأة فردية في كرواتيا وفق صفحة الصحافة، وهي نفسها التي تصنع Castmates وLyonesse؛ ولا توجد شفرة مصدرية عامة.',
          'الصيانة: صدر أول إصدار في 13 أكتوبر 2026 وصدر الإصدار 1.7 في 6 ديسمبر 2026، وفق سجل الإصدارات في App Store كما قُرئ في 22 ديسمبر 2026، فلا ينطبق تحذير المشروع المهجور.',
          'السجل: لم تعرض صفحات App Store في الولايات المتحدة وألمانيا واليابان وكوريا أي تقييمات في 22 ديسمبر 2026، ولم تجد PromptQuorum أي مراجعة مستقلة.',
          'المتطلبات: iOS وiPadOS وwatchOS 26.0 أو أحدث؛ وساعة Apple Watch اختيارية لكنها تضيف بيانات النوم والقلب.',
          'اللغات: يتبع التطبيق لغة iPhone ويذكر 17 لغة، من بينها ثماني لغات من لغات هذا الموقع التسع (ليس من بينها العربية).',
          'مراجعة المطوّر: راجع Josip Markovic، مطوّر التطبيق، النسخة الأولى من هذه الصفحة في 26 أكتوبر 2026 وقدّم ملاحظة (انظر «من مطوّر التطبيق»).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحة App Store وموقع المطوّر وصفحة الصحافة وسياسة الخصوصية، كما قُرئت في 22 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره ولم تقِس أداءه. Pajdo تطبيق للعافية وهذه المراجعة ليست نصيحة طبية.',
          },
        ],
      },
      overview: {
        id: 'what-is-pajdo',
        title: 'ما هو Pajdo؟',
        content: [
          '**Pajdo تطبيق للعافية يدور حول تميمة خضراء صغيرة ترتدي بيانات Apple Health على هيئة حالة مزاجية.** يسرد الموقع ثماني حالات مثل Steady وTired وRunning warm وCouch mode، تفتح كل منها الرسم البياني الذي يقف خلفها. والاسم كرواتي ومعناه "صديق".',
          'المطوّر وراء Pajdo هو Josip Markovic، وقد أكد لـ PromptQuorum في 26 أكتوبر 2026 أنه يصنع أيضًا [Castmates](/ar/power-local-llm/castmates-review)، وهو تطبيق للعب الأدوار دون إنترنت، و[Lyonesse](/ar/power-local-llm/lyonesse-review)، وهو تطبيق للتفريغ الصوتي على الجهاز. ويعرض App Store اسم البائع نفسه على التطبيقات الثلاثة، وتسمّي سياسة الخصوصية الجهة المشغّلة Markovic Software, obrt za usluge.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Pajdo من App Store؛ ولا يُقدَّم إصدار لـ Android ولا إصدار لسطح المكتب ولا شفرة مصدرية.** الروابط أدناه هي التي تستخدمها الصفحة وموقع المطوّر.',
        ],
        columns: ['المنصة', 'كيف تحصل عليه'],
        rows: [
          { 'المنصة': 'iPhone وiPad وApple Watch', 'كيف تحصل عليه': '[App Store](https://apps.apple.com/us/app/fitness-habit-tracker-pajdo/id6811650058) (iOS وiPadOS وwatchOS 26.0 أو أحدث، 109.7 MB)' },
          { 'المنصة': 'الموقع', 'كيف تحصل عليه': '[get-pajdo.app](https://get-pajdo.app/)' },
          { 'المنصة': 'سياسة الخصوصية', 'كيف تحصل عليه': '[get-pajdo.app/privacy](https://get-pajdo.app/privacy/) (بتاريخ 29 أكتوبر 2026)' },
          { 'المنصة': 'بيانات الصحة الاستهلاكية', 'كيف تحصل عليه': '[get-pajdo.app/privacy](https://get-pajdo.app/privacy/#consumer-health-data) (قسم)' },
          { 'المنصة': 'حزمة الصحافة', 'كيف تحصل عليه': '[get-pajdo.app/press](https://get-pajdo.app/press/)' },
        ],
        note: 'الإصدار المقروء: 1.7، صدر في 6 ديسمبر 2026 وفق صفحة App Store كما قُرئت في 22 ديسمبر 2026؛ وكان أول إصدار في 13 أكتوبر 2026. وتذكر الصفحة أيضًا التوافق مع أجهزة Mac بمعالج Apple وApple Vision Pro. تحتاج إجابات الذكاء الاصطناعي إلى جهاز يدعم Apple Intelligence؛ وعلى الأجهزة الأخرى يقول الموقع إن Pajdo يستخدم ردودًا مكتوبة مسبقًا.',
      },
      pricing: {
        id: 'pricing',
        title: 'الأسعار',
        content: [
          '**تنزيل Pajdo مجاني، وتُباع Pajdo Pro باشتراك شهري أو سنوي أو بشراء لمرة واحدة مدى الحياة.** تقول الصفحة إنه لا توجد فترة تجريبية مجانية لأن النسخة المجانية بلا حد زمني. الأسعار أدناه من App Store الأمريكي كما قُرئت في 22 ديسمبر 2026 وتختلف بحسب المتجر.',
        ],
        columns: ['الخطة', 'ما تشمله', 'السعر (المتجر الأمريكي)'],
        rows: [
          { 'الخطة': 'مجاني', 'ما تشمله': 'الحالات الثماني، اتجاهات 30 يومًا، 5 أسئلة أسبوعيًا', 'السعر (المتجر الأمريكي)': '$0' },
          { 'الخطة': 'Pro شهري', 'ما تشمله': 'أسئلة غير محدودة، السجل الكامل، خطط التمارين', 'السعر (المتجر الأمريكي)': '$7.99/شهر' },
          { 'الخطة': 'Pro سنوي', 'ما تشمله': 'مثل الشهري', 'السعر (المتجر الأمريكي)': '$39.99/سنة' },
          { 'الخطة': 'Pro مدى الحياة', 'ما تشمله': 'مثل الشهري، شراء لمرة واحدة', 'السعر (المتجر الأمريكي)': '$69.99' },
        ],
        note: 'تعرض متاجر ألمانيا وإسبانيا وفرنسا €8,99 و€44,99 و€79,99، والمتجر الياباني ¥1,300 و¥6,000 و¥11,000، والمتجر البرازيلي R$ 49,90 وR$ 249,90 وR$ 499,90، والمتجر الكوري ₩12,000 و₩66,000 و₩110,000. وكانت الأسعار نفسها في 26 أكتوبر 2026. تتجدد الاشتراكات حتى تلغيها في حسابك على Apple.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**يتبع الإعداد الترتيب الموصوف في الموقع والصفحة؛ ولم تنفّذ PromptQuorum هذه الخطوات.**',
        ],
        numberedItems: [
          {
            title: 'تحقق من جهازك',
            whyItMatters: 'يحتاج Pajdo إلى iOS أو iPadOS 26.0 أو أحدث. ولإجابات الذكاء الاصطناعي يجب أن يدعم iPhone ميزة Apple Intelligence؛ وإلا فستحصل على ردود مكتوبة مسبقًا.',
          },
          {
            title: 'ثبّت التطبيق وامنحه إذن الوصول إلى Apple Health',
            whyItMatters: 'لا يقرأ التطبيق سوى فئات Apple Health التي تسمح بها، ويقول الموقع إنه لا حاجة إلى حساب أو تسجيل.',
          },
          {
            title: 'ارتدِ ساعة Apple Watch إن كانت لديك',
            whyItMatters: 'الساعة اختيارية، لكن بيانات النوم والقلب تأتي منها. يقارن Pajdo أرقامك بآخر 28 يومًا لديك، أو 60 يومًا لتقلب معدل ضربات القلب (HRV).',
          },
          {
            title: 'اضغط على حالة مزاجية لترى الرسم البياني',
            whyItMatters: 'تفتح كل حالة البيانات التي تقف خلفها، فتتحقق بنفسك من النتيجة.',
          },
          {
            title: 'اطرح سؤالًا',
            whyItMatters: 'تتيح الخطة المجانية 5 أسئلة أسبوعيًا عن نومك أو قلبك أو تمارينك؛ وتزيل Pro هذا الحد. وبحسب ملاحظات الإصدارين 1.3.7 و1.5.2، لا تُحتسب الأسئلة التي تجيب عنها بضغطة من الأسئلة المجانية.',
          },
          {
            title: 'اختر بداية جديدة لمدة 30 يومًا',
            whyItMatters: 'اختياري، بدءًا من الإصدار 1.7: اختر هدفًا مثل التحرك أكثر أو النوم بشكل أفضل. وبحسب ملاحظات الإصدار، تُشطب الأيام من Apple Health، ويُسمح بتمرير راحة واحد أسبوعيًا، وتُمنح كؤوس عند 7 و14 و21 و30 يومًا.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'ميزات أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من صفحة App Store وملاحظات إصداراتها أو الموقع أو سياسة الخصوصية، كما قُرئت في 22 ديسمبر 2026.**',
        ],
        items: [
          '**الحالات المزاجية والرسوم البيانية.** تلخّص ثماني حالات بياناتك؛ وكل حالة قابلة للضغط وتعرض الرسم البياني الكامن خلفها.',
          '**أسئلة عن أرقامك.** تسأل بكلمات عادية فتحصل على أرقامك أنت؛ ويقول الموقع إن شفرة عادية تجري الحسابات وإن Apple Intelligence تصوغ الإجابة.',
          '**الدردشة والذاكرة.** وبحسب ملاحظات الإصدار 1.5.2 (19 نوفمبر 2026)، يتذكر Pajdo مع Apple Intelligence محادثة اليوم ويعرض شاشة "What I know about you".',
          '**الموجز اليومي والملخص الأسبوعي.** يُكتب موجز قصير على الجهاز كل صباح، وتقتصر الإشعارات على نحو اثنين يوميًا.',
          '**التسجيل.** يمكن تسجيل المزاج والطاقة والأعراض ودقائق التأمل الذهني من iPhone أو Apple Watch أو أداة على الشاشة؛ ويمكن كتابة المزاج والأعراض ودقائق التأمل الذهني إلى Apple Health.',
          '**خطط التدريب الموجَّه.** بحسب ملاحظات الإصدار: Walk to run (مجانية، 9 أسابيع)، وGet into riding (مجانية، 8 أسابيع بثلاث جولات)، وبداية جديدة لمدة 30 يومًا (مجانية، منذ 1.7)، وخطط سباقات تُبنى من مقابلة مع مدرب جري، وفي Pro جولات دراجات لمناسبات بطول 50 و100 و160 كم.',
          '**أدوات Pro.** خطط تمارين تتكيف مع النوم وتقلب معدل ضربات القلب (HRV) ويمكن إرسالها إلى Apple Watch، وخطط سباقات من 5K إلى الماراثون، واختبارات مدتها أسبوعان مثل حظر الكافيين المسائي، وارتباطات، وحمل التدريب، ودفتر يوميات يضع وسومه بنفسه، وتقرير PDF لزيارات الطبيب يتضمن الاتجاهات والأعراض والأدوية ونتائج التحاليل.',
          '**سجل الدورة.** يتوفر سجل وتقويم اختياريان للدورة، وتقول الصفحة إن Pajdo لا يضع أي توقعات اعتمادًا عليهما.',
        ],
      },
      recentUpdates: {
        id: 'recent-updates',
        title: 'آخر التحديثات',
        content: [
          '**يسرد سجل الإصدارات في App Store 18 إصدارًا بين 15 أكتوبر و6 ديسمبر 2026، والإصدار 1.7 هو الأحدث.** يلخّص الجدول ملاحظات الإصدار كما قُرئت في 22 ديسمبر 2026؛ يكتبها المطوّر، ولم تختبر PromptQuorum التغييرات.',
        ],
        columns: ['الإصدار', 'تاريخ الصدور', 'ما الذي تغيّر'],
        rows: [
          { 'الإصدار': '1.7', 'تاريخ الصدور': '6 ديسمبر 2026', 'ما الذي تغيّر': 'بداية جديدة مجانية لمدة 30 يومًا، تمرير راحة، كؤوس' },
          { 'الإصدار': '1.5.2', 'تاريخ الصدور': '19 نوفمبر 2026', 'ما الذي تغيّر': 'دردشة؛ ذاكرة يومية؛ "What I know about you"' },
          { 'الإصدار': '1.5.1', 'تاريخ الصدور': '14 نوفمبر 2026', 'ما الذي تغيّر': 'تغيير اسم المتجر الأمريكي إلى Fitness & Habit Tracker' },
          { 'الإصدار': '1.5', 'تاريخ الصدور': '12 نوفمبر 2026', 'ما الذي تغيّر': 'مقابلة مدرب جري لخطط السباقات، ومراجعة أسبوعية' },
          { 'الإصدار': '1.4', 'تاريخ الصدور': '9 نوفمبر 2026', 'ما الذي تغيّر': 'ركوب الدراجات: جولات وأرقام قياسية وخطط 8 أسابيع' },
          { 'الإصدار': '1.3.8', 'تاريخ الصدور': '4 نوفمبر 2026', 'ما الذي تغيّر': 'Pajdo\'s lab: اختبارات Pro لأسبوعين، مثل الكافيين' },
          { 'الإصدار': '1.3.6', 'تاريخ الصدور': '1 نوفمبر 2026', 'ما الذي تغيّر': 'Walk to run (مجانية، 9 أسابيع)، وأسئلة متابعة' },
          { 'الإصدار': '1.3.3', 'تاريخ الصدور': '25 أكتوبر 2026', 'ما الذي تغيّر': 'استراحات تنفس، وخطة سباق أخف، وتقييم النوم' },
        ],
        note: 'تنتهي ملاحظات الإصدارين 1.5.2 و1.7 بعبارة "As always, it all stays on your device." وهذا ما يقوله المطوّر؛ أما ما يغادر الهاتف بحسب السياسة فمذكور في قسم الخصوصية واستخدام الشبكة.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'تطبيقات صحية أخرى لـ Apple Watch',
        content: [
          '**Pajdo واحد من عدة تطبيقات تقرأ بيانات Apple Health نفسها، فالفرق في طريقة العرض وفي مكان الإجابة عن الأسئلة.** ويقول موقع Pajdo الأمر نفسه عن Athlytic وBevel: "They all read the same Apple Health data. Pajdo turns it into a mood instead of a score, opens the chart behind every reason and lets you ask about your numbers on your iPhone."',
          'وينشر المطوّر أيضًا [مقارنة بين سبعة تطبيقات](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) ويكتب "We make Pajdo, so we\'re not neutral." ولم تجد PromptQuorum أي مراجعة مستقلة أو مقارنة عملية لـ Pajdo في عمليات بحث بالإنجليزية والكورية واليابانية والألمانية في 22 ديسمبر 2026، لذا يعتمد الجدول أدناه على الصفحات التي قُرئت في ذلك اليوم فقط.',
        ],
        columns: ['التطبيق', 'نموذج التسعير', 'الفرق الرئيسي'],
        rows: [
          { 'التطبيق': 'Pajdo', 'نموذج التسعير': 'مجاني؛ Pro باشتراك أو مدى الحياة', 'الفرق الرئيسي': 'حالات مزاجية؛ إجابات على iPhone وفق المطوّر' },
          { 'التطبيق': '[Athlytic](https://apps.apple.com/us/app/athlytic-fitness-recovery/id1543571755)', 'نموذج التسعير': 'تنزيل مجاني؛ اشتراك Pro', 'الفرق الرئيسي': 'درجات التعافي والجهد؛ أسئلة عبر Apple Intelligence' },
          { 'التطبيق': '[Bevel](https://apps.apple.com/us/app/bevel-ai-health-coach/id6456176249)', 'نموذج التسعير': 'تنزيل مجاني؛ اشتراك Pro', 'الفرق الرئيسي': 'درجات التعافي والنوم والجهد والتوتر والتغذية' },
          { 'التطبيق': '[تطبيق Health من Apple](https://www.apple.com/ae-ar/health/)', 'نموذج التسعير': 'مثبّت مسبقًا على iPhone', 'الفرق الرئيسي': 'درجات الجاهزية والنوم وفق صفحة Apple' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تقول سياسة الخصوصية، بتاريخ 29 أكتوبر 2026، إن البيانات الصحية لا تغادر الهاتف أبدًا وإن أيًّا من بياناتك لا يذهب "إلى الشركة ولا إلى التحليلات ولا إلى iCloud ولا إلى خدمة ذكاء اصطناعي سحابية".** وتضيف أن الذكاء الاصطناعي الذي يجيب عن أسئلتك يعمل هو أيضًا على جهازك، وأن البيانات الصحية وما يتعلمه Pajdo تبقى خارج iCloud والنسخ الاحتياطية للجهاز، فيبدأ الهاتف الجديد من الصفر، وأن iPhone وApple Watch يتبادلان البيانات بصيغة مشفّرة.',
          'بحسب السياسة، ما يغادر الهاتف محدود. تذهب تحليلات الاستخدام إلى Mixpanel، وتُخزَّن في الاتحاد الأوروبي، ولا يحدث ذلك إلا بموافقتك، بمعرّف عشوائي ودون قيم صحية أو نص دفتر اليوميات، وتُحذف بعد سنتين. ويتلقى RevenueCat حالة الشراء ومعرّفًا مجهولًا، وتتولى Apple الدفع، وتستضيف Vercel الموقع. وإذا شاركت إحصاءات الاستخدام وأرسلت ملاحظات، تقول السياسة إن عناوين البريد وأرقام الهاتف والأرقام الأخرى تُزال منها أولًا. ويزيل خيار "Delete all data" في الإعدادات ما هو موجود على الجهاز.',
          'وتذكر السياسة بعض عمليات القراءة والاستثناءات: قدرة الدراجة (power) وFTP، وأيام الدورة الشهرية لميزة الوعي بالدورة، واستيراد اختياري لملف تصدير من Apple Health، وميزة اختيارية باسم "Runs in my calendar" تُخرج فيها مزامنة تقويم iCloud أو Google عناصر من الهاتف. وتقول بطاقة الخصوصية في App Store "Data Not Linked to You" وتذكر معرّف الجهاز وبيانات التفاعل مع المنتج للتحليلات؛ وهذه البطاقة يصرّح بها المطوّر نفسه.',
          'تشير السياسة إلى هيئة حماية البيانات الكرواتية AZOP بوصفها جهة تنظيمية محتملة، وفيها قسم عن بيانات الصحة الاستهلاكية يستشهد بولاية واشنطن.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'التطبيق مغلق المصدر، لذا لا يمكن التحقق من هذه الادعاءات في الشفرة، ولم تدقّق PromptQuorum حركة الشبكة. على من يتعامل مع بيانات صحية حساسة أن يتحقق من السلوك على جهازه.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من مطوّر التطبيق',
        content: [
          'راجع Josip Markovic، مطوّر Pajdo، مسودة هذه المراجعة في 26 أكتوبر 2026 وأرسل الملاحظة أدناه. وهي معروضة بوصفها كلام المطوّر نفسه، لا بوصفها تقييمًا تحريريًا مستقلًا من PromptQuorum. أما أقسام الإصدارات والبدائل والمصادر التي أضيفت في 22 ديسمبر 2026 فلم تكن جزءًا من تلك المراجعة. ويضيف أن البيانات الصحية لا تغادر الهاتف أبدًا، لا إليه ولا إلى iCloud ولا إلى خدمة ذكاء اصطناعي سحابية؛ ولم تستطع PromptQuorum التحقق من ذلك في الشفرة لأن التطبيق مغلق المصدر:',
          '«أردت أن تُشرح لي بيانات Apple Watch كما يشرحها صديق، دون إرسال بياناتي الصحية إلى أي مكان. لذلك تُجرى الأرقام بشيفرة عادية، ولا يقوم نموذج Apple على الجهاز إلا بصياغتها في كلمات، ويُظهر وجه Pajdo حالتك في لمحة. إنه رفيق للعافية لا تطبيق طبي، ولا يشخّص أبدًا. والخطوة التالية مزيد من التدريب للعدّائين وللنوم، بحسب ما يسأل عنه الناس فعلًا.»',
        ],
        note: '— Josip Markovic، مطوّر التطبيق',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مالكو Apple Watch الذين يريدون شرحًا لنومهم وتقلب معدل ضربات القلب (HRV).** تقف الرسوم البيانية خلف كل نتيجة.',
          '**من يفضّلون إبقاء بياناتهم الصحية على الهاتف.** يقول المطوّر إن شيئًا لا يُرفع، مع التحفظات الواردة في قسم الخصوصية.',
          '**العدّاؤون ومبتدئو ركوب الدراجات الذين يريدون خططًا قائمة على التعافي.** خطط السباقات واقتراحات التمارين من ميزات Pro؛ أما خطتا البداية للمشي إلى الجري ولركوب الدراجات فمجانيتان بحسب ملاحظات الإصدار.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم تتمكن PromptQuorum من التحقق منه',
        items: [
          '**الجودة عمليًا.** لم تشغّل PromptQuorum التطبيق، لذا لم تُقيَّم دقة الحالات المزاجية ولا جودة الإجابات ولا استهلاك البطارية.',
          '**ادعاء الذكاء الاصطناعي على الجهاز.** يذكر الموقع Apple Intelligence، وتقول السياسة فقط إن الذكاء الاصطناعي يعمل على الجهاز، ولا تُعطى تفاصيل عن النموذج؛ ولا يمكن التحقق من أي من ذلك في الشفرة.',
          '**الشفرة المصدرية والترخيص.** التطبيق مغلق المصدر ولم يُعثر على مستودع عام.',
          '**الحركة على الشبكة.** لم تدقّق PromptQuorum حركة الشبكة، لذا فالتحليلات الواردة في السياسة غير موثّقة بشكل مستقل.',
          '**السجل.** صدر التطبيق لأول مرة في أكتوبر 2026، ولم تعرض صفحات App Store في الولايات المتحدة وألمانيا واليابان وكوريا أي تقييمات في 22 ديسمبر 2026، ولا يقدّم أي التزام بالدعم.',
          '**الاستخدام الطبي.** يذكر المطوّر أنه ليس جهازًا طبيًا ولا يشخّص أبدًا؛ استشر طبيبًا بشأن أي تغيرات مستمرة.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى Apple Watch؟',
            a: 'لا. يصف الموقع الساعة بأنها اختيارية؛ فهي تضيف بيانات النوم والقلب وتتيح تطبيق الساعة والمؤشرات المصغّرة وخطط التمارين المرسلة إلى المعصم.',
          },
          {
            q: 'هل يعمل Pajdo دون Apple Intelligence؟',
            a: 'جزئيًا. بحسب الموقع، يستخدم التطبيق دون Apple Intelligence ردودًا مكتوبة مسبقًا بدل الإجابات المولَّدة؛ أما الحالات المزاجية والرسوم البيانية فتحسبها شفرة عادية.',
          },
          {
            q: 'ما اللغات التي يدعمها؟',
            a: 'يذكر الموقع والصفحة 17 لغة، منها الإنجليزية والألمانية والفرنسية والإسبانية والبرتغالية واليابانية والكورية والصينية؛ ويتبع التطبيق اللغة المضبوطة على iPhone. والعربية ليست من بينها، ولم يُعثر على نسخة عربية من موقع المطوّر.',
          },
          {
            q: 'هل Pajdo تطبيق طبي؟',
            a: 'لا. يصفه المطوّر برفيق للعافية يصف قياساتك ولا يشخّص أبدًا، وتصنّفه الصفحة 13+ (و12+ في المتجر الكوري).',
          },
          {
            q: 'هل هو من المطوّر نفسه الذي صنع Castmates وLyonesse؟',
            a: 'نعم، بحسب رسالة المطوّر إلى PromptQuorum في 26 أكتوبر 2026 واسم البائع المتطابق في App Store. ولا يذكر الموقع نفسه التطبيقين الآخرين.',
          },
          {
            q: 'هل ما زال Pajdo يتلقى تحديثات؟',
            a: 'بحسب سجل الإصدارات في App Store كما قُرئ في 22 ديسمبر 2026، نعم: صدر الإصدار 1.7 في 6 ديسمبر 2026، بعد إصدارات متتالية كل بضعة أيام منذ 15 أكتوبر 2026. وتعرض PromptQuorum تحذيرًا للتطبيقات التي لم تُحدَّث منذ أكثر من ثلاثة أشهر؛ ولا ينطبق ذلك هنا.',
          },
          {
            q: 'بماذا يختلف Pajdo عن Athlytic أو Bevel؟',
            a: 'بحسب موقع Pajdo، تقرأ التطبيقات الثلاثة بيانات Apple Health نفسها؛ ويعرض Pajdo حالة مزاجية بدل درجة، ويتيح لك السؤال عن أرقامك على iPhone. وبحسب صفحاتهما في App Store، يركّز Athlytic وBevel على درجات التعافي، ويمكن تنزيلهما مجانًا مع اشتراك Pro. ولم تقارن PromptQuorum بينها عمليًا.',
          },
          {
            q: 'لماذا يسمى "Fitness & Habit Tracker: Pajdo" في App Store؟',
            a: 'بحسب ملاحظات الإصدار 1.5.1 (14 نوفمبر 2026)، حصل Pajdo على اسم جديد في App Store ليجده من يبحثون عن متتبّع للصحة والنوم، وكل شيء يعمل كما كان. ويختلف العنوان بحسب المتجر؛ فهو في المتجر الأمريكي "Fitness & Habit Tracker: Pajdo" وفي المتجر الألماني "Gewohnheiten & Fitness: Pajdo".',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'Pajdo رفيق مجاني لبيانات Apple Health يقول مطوّره إن الإجابة عن الأسئلة فيه تعمل على iPhone عبر Apple Intelligence، مع ثماني حالات مزاجية ورسوم بيانية خلف كل نتيجة وخطط تدريب مجانية وأدوات Pro لتخطيط التمارين. وكان آخر تحديث له في 6 ديسمبر 2026 وتصدر إصداراته باستمرار، فلا ينطبق تحذير المشروع المهجور. في المقابل هو مغلق المصدر، وحديث، وبلا تقييمات في صفحات App Store في الولايات المتحدة وألمانيا واليابان وكوريا التي قُرئت في 22 ديسمبر 2026، ويتطلب iOS 26، ولا يمكن التحقق من ادعاء التشغيل على الجهاز. يناسب مالكي Apple Watch الذين يريدون شرح أرقامهم ويقبلون تطبيقًا حديثًا ومغلقًا؛ ومن يبحث عن أعمال المطوّر نفسه الأخرى يمكنه قراءة [مراجعة Lyonesse](/ar/power-local-llm/lyonesse-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Pajdo على App Store](https://apps.apple.com/us/app/fitness-habit-tracker-pajdo/id6811650058) — السعر وسجل الإصدارات وملاحظات الإصدار والمتطلبات والتصنيف العمري وبطاقة الخصوصية وعمليات الشراء داخل التطبيق، قُرئت في 22 ديسمبر 2026.',
          '[موقع Pajdo](https://get-pajdo.app/) — الميزات والخطط وادعاءات الذكاء الاصطناعي والخصوصية واللغات، قُرئ في 22 ديسمبر 2026.',
          '[سياسة خصوصية Pajdo](https://get-pajdo.app/privacy/) — الجهة المشغّلة ومعالجة البيانات والتحليلات والاحتفاظ بالبيانات، بتاريخ 29 أكتوبر 2026، قُرئت في 22 ديسمبر 2026.',
          '[صفحة الصحافة في Pajdo](https://get-pajdo.app/press/) — موقع المطوّر وحزمة الصحافة، قُرئت في 22 ديسمبر 2026.',
          '[صفحة مقارنة Pajdo](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) — مقارنة المطوّر نفسه بين سبعة تطبيقات (بالإنجليزية)، قُرئت في 22 ديسمبر 2026.',
          '[Athlytic](https://apps.apple.com/us/app/athlytic-fitness-recovery/id1543571755) و[Bevel](https://apps.apple.com/us/app/bevel-ai-health-coach/id6456176249) على App Store — نموذج التسعير والميزات، قُرئا في 22 ديسمبر 2026.',
          '[Apple Health](https://www.apple.com/ae-ar/health/) — وصف Apple لتطبيق Health، قُرئ في 22 ديسمبر 2026.',
          'رسالة بريد إلكتروني من المطوّر إلى PromptQuorum، 26 أكتوبر 2026 — تؤكد أنه المطوّر نفسه الذي صنع Castmates وLyonesse وتقدّم ملاحظة المطوّر؛ لم يجرِ التحقق منها بصورة مستقلة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Lyonesse](/ar/power-local-llm/lyonesse-review) — تطبيق التفريغ الصوتي والدردشة مع المستندات على الجهاز من المطوّر نفسه.',
          '[مراجعة Castmates](/ar/power-local-llm/castmates-review) — تطبيق دردشة الشخصيات بالذكاء الاصطناعي دون إنترنت من المطوّر نفسه.',
          '[دليل الذكاء الاصطناعي المحلي على iPhone](/ar/power-local-llm/local-ai-on-iphone-guide) — ما يستطيع الذكاء الاصطناعي المحلي فعله على iPhone وما لا يستطيعه.',
          '[أفضل تطبيقات LLM المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — النظرة الأوسع على iPhone.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pajdo-review-hero-zh.webp',
    title: 'Pajdo 评测：据开发者称在 iPhone 上回答问题的 Apple Health 助手',
    seoTitle: 'Pajdo 评测：Apple Health 数据助手',
    intro:
      'Pajdo 是一款适用于 iPhone、iPad 和 Apple Watch 的应用，它读取 Apple Health 数据，并据开发者称用设备上的 Apple Intelligence 回答与这些数据有关的问题。它在 App Store 中以卖家名称 Josip Markovic 上架，与 [Castmates](/zh/power-local-llm/castmates-review) 和 [Lyonesse](/zh/power-local-llm/lyonesse-review) 出自同一位开发者；自 1.5.1 版起，它在美国商店的标题为“Fitness & Habit Tracker: Pajdo”。它于 2026 年 10 月 13 日首次发布，最近一次更新是 2026 年 12 月 6 日（1.7 版）。本评测基于 2026 年 12 月 22 日阅读的 App Store 页面、官网和隐私政策。',
    metaDescription:
      'Pajdo 评测：免费的 iPhone 和 Apple Watch 应用，解读 Apple Health 数据，据开发者称在设备上回答问题。更新记录、价格与隐私。',
    twitterDescription:
      'Pajdo 评测：一款免费、闭源的 iPhone 和 Apple Watch 版 Apple Health 助手，最近更新于 2026 年 12 月 6 日。价格、隐私、同类应用以及来源未能证实的内容。',
    audience:
      '想让设备上的 AI 解读 Apple Health 数据的 iPhone 和 Apple Watch 用户，需要了解它的价格、哪些数据会离开手机，以及来源未能证实的内容。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pajdo 评测',
    targetKeywords: [
      'pajdo 应用',
      'pajdo 应用评测',
      'pajdo apple watch',
      'apple health ai 助手 iphone',
      '本地 ai 健康应用',
      'apple watch 睡眠 hrv 应用',
      'pajdo athlytic bevel 对比',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Watch'],
    leadAnswerBlock:
      '**Pajdo 是一款免费的 iPhone 和 Apple Watch 应用，把 Apple Health 数据显示为八种心情之一，并且据开发者称，在设备上回答问题。** 它闭源，需要 iOS 26，最近一次更新是 2026 年 12 月 6 日（App Store）。',
    quickAnswerTop: {
      zh: {
        question: 'Pajdo 真的把健康数据留在 iPhone 上吗？',
        answer:
          '据官网和隐私政策，是的：健康数据、计算和问题回答都留在设备上，无需账号。可选的使用统计、购买状态，以及开启日历同步后的日历条目，则可能离开设备。由于该应用闭源，开发者之外的人无法在代码中验证这一点。',
        bullets: [
          '在 [App Store](https://apps.apple.com/us/app/fitness-habit-tracker-pajdo/id6811650058) 免费提供，支持 iPhone、iPad 和 Apple Watch；商店页面要求 iOS、iPadOS 和 watchOS 26.0 或更高版本。',
          '最近一次更新是 2026 年 12 月 6 日（1.7 版），依据是 App Store 版本历史。',
          '从 Apple Health 读取睡眠、HRV、静息心率、呼吸频率、腕部温度、步数和锻炼记录。',
          '把每项数据与你自己的日常范围比较，而不是与人群平均值比较。',
          '问题由 Apple Intelligence 回答；没有它时，应用会退回到预先写好的回复。',
          '这是健康陪伴类应用，不是医疗器械：它描述测量结果，不做诊断。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'Pajdo 是什么？', anchor: 'what-is-pajdo' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '价格', anchor: 'pricing' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '来源确认的功能', anchor: 'key-features' },
      { label: '近期更新', anchor: 'recent-updates' },
      { label: '其他 Apple Watch 健康应用', anchor: 'vs-alternatives' },
      { label: '隐私与网络使用', anchor: 'privacy' },
      { label: '来自开发者', anchor: 'from-the-maker' },
      { label: '适合谁用', anchor: 'who-should-use' },
      { label: 'PromptQuorum 未能确认的内容', anchor: 'who-should-not-use' },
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
            text: 'Pajdo 是一款面向 iPhone 和 Apple Watch 的闭源 Apple Health 助手，据开发者称其问题回答通过 Apple Intelligence 在设备上运行，无需账号，并提供免费版。',
          },
          {
            type: 'plain-terms',
            text: '你允许访问 Apple Health 后，应用会显示你的睡眠、心脏和活动数据与你自己的日常范围相比如何，并让你就这些数字提问。',
          },
        ],
        items: [
          '开发者：据新闻页面，是位于克罗地亚的个体经营者 Markovic Software，同时也是 Castmates 和 Lyonesse 的开发者；没有公开源代码。',
          '维护情况：首个版本发布于 2026 年 10 月 13 日，1.7 版发布于 2026 年 12 月 6 日（依据 2026 年 12 月 22 日阅读的 App Store 版本历史），因此不适用“项目停更”警告。',
          '使用记录：2026 年 12 月 22 日，美国、德国、日本和韩国的 App Store 页面均没有评分，PromptQuorum 也没有找到独立评测。',
          '要求：iOS、iPadOS 和 watchOS 26.0 及以上；Apple Watch 为可选，但会增加睡眠和心脏数据。',
          '语言：应用跟随 iPhone 的语言，列出 17 种，涵盖本站九种语言中的八种（不含阿拉伯语）。',
          '开发者审阅：开发者 Josip Markovic 于 2026 年 10 月 26 日审阅了本页的初版，并提供了一段说明（见“来自开发者”）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于 2026 年 12 月 22 日阅读的 App Store 页面、开发者官网、新闻页面和隐私政策。PromptQuorum 没有安装、测试或评测该应用。Pajdo 是健康陪伴类应用，本评测不构成医疗建议。',
          },
        ],
      },
      overview: {
        id: 'what-is-pajdo',
        title: 'Pajdo 是什么？',
        content: [
          '**Pajdo 是一款围绕绿色小吉祥物打造的健康应用，吉祥物会把你的 Apple Health 数据“穿”成一种心情。** 官网列出八种心情，例如 Steady（平稳）、Tired（疲惫）、Running warm（体温偏高）和 Couch mode（沙发模式），每一种都能打开背后的图表。名字在克罗地亚语中意为“伙伴”。',
          'Pajdo 的开发者是 Josip Markovic，他在 2026 年 10 月 26 日向 PromptQuorum 确认，自己也开发了离线角色扮演应用 [Castmates](/zh/power-local-llm/castmates-review) 和设备端转写应用 [Lyonesse](/zh/power-local-llm/lyonesse-review)。App Store 中三款应用显示相同的卖家名称，隐私政策则把运营方写为 Markovic Software, obrt za usluge（个体经营者）。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Pajdo 通过 App Store 安装，不提供 Android 版、桌面版或源代码。** 下面的链接就是商店页面和开发者官网所用的链接。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          { '平台': 'iPhone、iPad、Apple Watch', '获取方式': '[App Store](https://apps.apple.com/us/app/fitness-habit-tracker-pajdo/id6811650058)（iOS、iPadOS、watchOS 26.0 及以上，109.7 MB）' },
          { '平台': '官网', '获取方式': '[get-pajdo.app](https://get-pajdo.app/zh-hans/)' },
          { '平台': '隐私政策', '获取方式': '[get-pajdo.app/privacy](https://get-pajdo.app/zh-hans/privacy/)（政策注明日期：2026 年 10 月 29 日）' },
          { '平台': '消费者健康数据', '获取方式': '[get-pajdo.app/privacy](https://get-pajdo.app/zh-hans/privacy/#consumer-health-data)（相关章节）' },
          { '平台': '新闻素材包', '获取方式': '[get-pajdo.app/press](https://get-pajdo.app/zh-hans/press/)' },
        ],
        note: '阅读的版本：1.7，据 2026 年 12 月 22 日阅读的 App Store 页面，发布于 2026 年 12 月 6 日；首个版本发布于 2026 年 10 月 13 日。商店页面还列出搭载 Apple 芯片的 Mac 和 Apple Vision Pro 为兼容设备。AI 回答需要支持 Apple Intelligence 的设备；在其他设备上，官网称 Pajdo 会使用预先写好的回复。',
      },
      pricing: {
        id: 'pricing',
        title: '价格',
        content: [
          '**Pajdo 可免费下载，Pajdo Pro 以月度或年度订阅，或一次性买断的方式销售。** 商店页面称不提供免费试用，因为免费版没有时间限制。以下为 2026 年 12 月 22 日阅读的美国 App Store 价格，各地区商店价格不同。',
        ],
        columns: ['方案', '包含内容', '美国商店价格'],
        rows: [
          { '方案': '免费', '包含内容': '全部 8 种心情、30 天趋势、每周 5 次提问', '美国商店价格': '$0' },
          { '方案': 'Pro 月度', '包含内容': '不限提问、完整历史、运动计划', '美国商店价格': '$7.99/月' },
          { '方案': 'Pro 年度', '包含内容': '同月度', '美国商店价格': '$39.99/年' },
          { '方案': 'Pro 买断', '包含内容': '同月度，一次性购买', '美国商店价格': '$69.99' },
        ],
        note: '德国、西班牙和法国的商店显示 €8,99、€44,99 和 €79,99，日本商店显示 ¥1,300、¥6,000 和 ¥11,000，巴西商店显示 R$ 49,90、R$ 249,90 和 R$ 499,90，韩国商店显示 ₩12,000、₩66,000 和 ₩110,000。这些价格与 2026 年 10 月 26 日相同。订阅会持续续费，直到你在 Apple 账户中取消。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**设置顺序遵循官网和商店页面的描述；PromptQuorum 没有执行过这些步骤。**',
        ],
        numberedItems: [
          {
            title: '检查你的设备',
            whyItMatters: 'Pajdo 需要 iOS 或 iPadOS 26.0 或更高版本。要使用 AI 回答，iPhone 必须支持 Apple Intelligence，否则只会得到预先写好的回复。',
          },
          {
            title: '安装应用并允许访问 Apple Health',
            whyItMatters: '应用只读取你允许的 Apple Health 类别，官网称无需账号或注册。',
          },
          {
            title: '如果有 Apple Watch，请佩戴',
            whyItMatters: 'Apple Watch 是可选的，但睡眠和心脏数据来自它。Pajdo 会把你的数据与你自己最近 28 天的范围比较，HRV 则为 60 天。',
          },
          {
            title: '点按一种心情查看图表',
            whyItMatters: '每种心情都会打开背后的数据，你可以自己查看结论的依据。',
          },
          {
            title: '提问',
            whyItMatters: '免费方案每周允许就睡眠、心脏或锻炼提问 5 次；Pro 取消该限制。据 1.3.7 和 1.5.2 版的更新说明，点按作答的问题不占用免费提问次数。',
          },
          {
            title: '选择一个 30 天重新开始计划',
            whyItMatters: '可选，1.7 版起提供：选择一个目标，例如多运动或睡得更好。据更新说明，天数会根据 Apple Health 自动打勾，每周可用一次休息券，并在第 7、14、21 和 30 天获得奖杯。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下每一项都来自 App Store 页面及其更新说明、官网或隐私政策，均为 2026 年 12 月 22 日阅读的内容。**',
        ],
        items: [
          '**心情与图表。** 八种心情概括你的数据；每一种都可点按，并显示背后的图表。',
          '**就你的数据提问。** 你用日常用语提问，得到的是你自己的数字；官网称计算由普通代码完成，由 Apple Intelligence 来组织回答的措辞。',
          '**闲聊与记忆。** 据 1.5.2 版（2026 年 11 月 19 日）的更新说明，借助 Apple Intelligence，Pajdo 会记住当天的对话，并提供“What I know about you”页面。',
          '**每日简报与每周回顾。** 每天早上会在设备上生成一份简短简报，通知限制在每天大约两条。',
          '**记录。** 可从 iPhone、Apple Watch 或小组件记录心情、精力、症状和正念分钟数；心情、症状和正念分钟数也可以写回 Apple Health。',
          '**指导计划。** 据更新说明：Walk to run（免费，9 周）、Get into riding（免费，8 周，每周 3 次骑行）、30 天重新开始计划（免费，1.7 版起）、根据跑步教练式问答生成的比赛计划，以及 Pro 中 50、100 或 160 公里的赛事骑行计划。',
          '**Pro 工具。** 根据睡眠和 HRV 调整、可发送到 Apple Watch 的运动计划，从 5K 到马拉松的比赛计划，例如咖啡因截止时间这样的两周测试，相关性分析，训练负荷，自动打标签的日志，以及用于就诊的 PDF 报告（含趋势、症状、用药和化验结果）。',
          '**周期记录。** 提供可选的周期记录和日历，商店页面称 Pajdo 不会据此做任何预测。',
        ],
      },
      recentUpdates: {
        id: 'recent-updates',
        title: '近期更新',
        content: [
          '**App Store 版本历史列出了 2026 年 10 月 15 日至 12 月 6 日之间的 18 次发布，1.7 版是最新版本。** 下表概括了 2026 年 12 月 22 日阅读的更新说明；说明由开发者撰写，PromptQuorum 没有测试这些变化。',
        ],
        columns: ['版本', '发布日期', '变化'],
        rows: [
          { '版本': '1.7', '发布日期': '2026 年 12 月 6 日', '变化': '免费 30 天重新开始计划、休息券、奖杯' },
          { '版本': '1.5.2', '发布日期': '2026 年 11 月 19 日', '变化': '闲聊；当日记忆；“What I know about you”' },
          { '版本': '1.5.1', '发布日期': '2026 年 11 月 14 日', '变化': '美国商店名称改为 Fitness & Habit Tracker' },
          { '版本': '1.5', '发布日期': '2026 年 11 月 12 日', '变化': '比赛计划的教练式问答、每周回顾' },
          { '版本': '1.4', '发布日期': '2026 年 11 月 9 日', '变化': '骑行：骑行记录、纪录、8 周和赛事计划' },
          { '版本': '1.3.8', '发布日期': '2026 年 11 月 4 日', '变化': 'Pajdo\'s lab：Pro 两周测试，如咖啡因' },
          { '版本': '1.3.6', '发布日期': '2026 年 11 月 1 日', '变化': 'Walk to run（免费，9 周）、追问' },
          { '版本': '1.3.3', '发布日期': '2026 年 10 月 25 日', '变化': '呼吸休息、放宽比赛计划、睡眠评分提示' },
        ],
        note: '1.5.2 和 1.7 版的更新说明都以“As always, it all stays on your device.”结尾。这是开发者的说法；政策称哪些数据会离开手机，见“隐私与网络使用”。',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '其他 Apple Watch 健康应用',
        content: [
          '**Pajdo 是读取同一份 Apple Health 数据的几款应用之一，区别在于呈现方式，以及问题在哪里回答。** Pajdo 官网对 Athlytic 和 Bevel 也是这样说的：“They all read the same Apple Health data. Pajdo turns it into a mood instead of a score, opens the chart behind every reason and lets you ask about your numbers on your iPhone.”',
          '开发者还发布了[七款应用的对比页](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/)，并写道“We make Pajdo, so we\'re not neutral.”PromptQuorum 在 2026 年 12 月 22 日用英语、韩语、日语和德语搜索，没有找到关于 Pajdo 的独立评测或实测对比，因此下表只依据当天阅读的商店页面。',
        ],
        columns: ['应用', '收费模式', '主要区别'],
        rows: [
          { '应用': 'Pajdo', '收费模式': '免费；Pro 订阅或买断', '主要区别': '以心情呈现；据开发者称回答在 iPhone 上' },
          { '应用': '[Athlytic](https://apps.apple.com/us/app/athlytic-fitness-recovery/id1543571755)', '收费模式': '免费下载；Pro 订阅', '主要区别': '恢复与消耗评分；用 Apple Intelligence 提问' },
          { '应用': '[Bevel](https://apps.apple.com/us/app/bevel-ai-health-coach/id6456176249)', '收费模式': '免费下载；Pro 订阅', '主要区别': '恢复、睡眠、负荷、压力、营养评分' },
          { '应用': '[Apple 健康应用](https://www.apple.com.cn/health/)', '收费模式': 'iPhone 预装', '主要区别': '准备度与睡眠评分（据 Apple 页面）' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**注明日期为 2026 年 10 月 29 日的隐私政策称，健康数据从不离开手机，你的任何数据都不会发送“给我们、给分析服务、给 iCloud，或给云端的 AI 服务”。** 政策还称，回答你问题的 AI 同样在你的设备上运行，健康数据和 Pajdo 学到的内容不会进入 iCloud 和设备备份，因此换新手机后会从头开始，iPhone 与 Apple Watch 之间以加密形式交换数据。',
          '据政策称，离开手机的内容有限。使用分析仅在你同意后发送到 Mixpanel（存储在欧盟），使用随机 ID，不含健康数值或日志文字，两年后删除。RevenueCat 接收购买状态和一个匿名 ID，Apple 处理付款，Vercel 托管官网。如果你分享使用统计并发送反馈，政策称邮箱、电话和其他数字会先被去除。设置中的“Delete all data”会删除设备上的数据。',
          '政策还列出了一些读取项和例外：骑行功率和 FTP，用于周期感知的经期日期，可选的 Apple Health 导出文件导入，以及可选的“Runs in my calendar”功能，其中 iCloud 或 Google 日历同步会把条目带出手机。App Store 的隐私标签为“Data Not Linked to You”，列出用于分析的设备 ID 和产品交互数据；该标签由开发者自行申报。',
          '政策提到克罗地亚数据保护机构 AZOP 可能是监管机构，并设有一个引用华盛顿州的消费者健康数据章节。',
        ],
        callouts: [
          {
            type: 'note',
            text: '该应用闭源，因此这些说法无法在代码中验证，PromptQuorum 也没有审计网络流量。处理敏感健康数据的用户应在自己的设备上验证其行为。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          'Pajdo 的开发者 Josip Markovic 于 2026 年 10 月 26 日审阅了本评测的草稿，并发来了下面的说明。以下内容作为开发者自己的话呈现，并非 PromptQuorum 的独立编辑评价。2026 年 12 月 22 日新增的版本、同类应用和来源部分不在那次审阅范围内。他补充说，健康数据从不离开手机，不会发给他，不会进入 iCloud，也不会发给云端的 AI 服务；由于该应用闭源，PromptQuorum 无法在代码中验证这一点：',
          '“我希望我的 Apple Watch 数据能像朋友那样给我讲清楚，同时不把我的健康数据发到任何地方。所以数字由普通代码计算，Apple 的设备端模型只负责把它们说成话，Pajdo 的表情则让你一眼看出自己的状态。它是一个健康陪伴应用，不是医疗应用，也从不做诊断。接下来会根据用户实际提出的问题，为跑者和睡眠增加更多指导。”',
        ],
        note: '— Josip Markovic，开发者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁用',
        items: [
          '**想了解自己睡眠和 HRV 的 Apple Watch 用户。** 每项结论背后都有图表。',
          '**希望健康数据留在手机上的人。** 开发者称不会上传任何内容，但需注意隐私部分的说明。',
          '**想要基于恢复情况制定计划的跑者，以及刚开始骑行的人。** 比赛计划和运动建议属于 Pro 功能；据更新说明，从步行到跑步和骑行入门计划是免费的。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum 未能确认的内容',
        items: [
          '**实际使用表现。** PromptQuorum 没有运行该应用，因此没有评估心情判断的准确性、回答质量和耗电。',
          '**设备端 AI 的说法。** 官网点名了 Apple Intelligence，政策只说 AI 在设备上运行，也没有给出模型细节；这些都无法在代码中验证。',
          '**源代码与许可证。** 该应用闭源，也没有找到公开仓库。',
          '**流量。** PromptQuorum 没有审计网络流量，因此政策中所述的分析未经独立验证。',
          '**使用记录。** 该应用于 2026 年 10 月首次发布，2026 年 12 月 22 日阅读的美国、德国、日本和韩国 App Store 页面均没有评分，也没有任何支持承诺。',
          '**医疗用途。** 开发者称它不是医疗器械，也从不做诊断；如有持续的变化，请咨询医生。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要 Apple Watch 吗？',
            a: '不需要。官网称 Apple Watch 为可选；有了它会增加睡眠和心脏数据，并可使用手表应用、表盘组件，以及发送到手腕的运动计划。',
          },
          {
            q: '没有 Apple Intelligence 能用吗？',
            a: '部分可用。据官网，没有 Apple Intelligence 时，应用会用预先写好的回复代替生成的回答；心情和图表由普通代码计算。',
          },
          {
            q: '支持哪些语言？',
            a: '官网和商店页面列出 17 种语言，包括英语、德语、法语、西班牙语、葡萄牙语、日语、韩语以及简体和繁体中文；应用跟随 iPhone 上设置的语言。其中不包括阿拉伯语。开发者官网也提供简体中文版，见 [get-pajdo.app/zh-hans](https://get-pajdo.app/zh-hans/)。',
          },
          {
            q: 'Pajdo 是医疗应用吗？',
            a: '不是。开发者称它是健康陪伴类应用，只描述你的测量结果，从不做诊断，商店页面的年龄分级为 13+（韩国商店为 12+）。',
          },
          {
            q: '它与 Castmates 和 Lyonesse 出自同一位开发者吗？',
            a: '是的，依据是开发者 2026 年 10 月 26 日发给 PromptQuorum 的邮件，以及完全相同的 App Store 卖家名称。官网本身没有提到其他应用。',
          },
          {
            q: 'Pajdo 还在更新吗？',
            a: '据 2026 年 12 月 22 日阅读的 App Store 版本历史，是的：1.7 版于 2026 年 12 月 6 日发布，此前自 2026 年 10 月 15 日起每隔几天就有新版本。PromptQuorum 会对超过三个月没有更新的应用显示警告；此处不适用。',
          },
          {
            q: 'Pajdo 与 Athlytic 或 Bevel 有什么不同？',
            a: '据 Pajdo 官网，三者读取的是同一份 Apple Health 数据；Pajdo 显示心情而不是评分，并让你在 iPhone 上就自己的数字提问。据 App Store 页面，Athlytic 和 Bevel 以恢复评分为主，可免费下载，并提供 Pro 订阅。PromptQuorum 没有对它们做实测对比。',
          },
          {
            q: '为什么它在 App Store 上叫“Fitness & Habit Tracker: Pajdo”？',
            a: '据 1.5.1 版（2026 年 11 月 14 日）的更新说明，Pajdo 在 App Store 上改了名字，方便想找健康和睡眠追踪应用的人搜到它，其余功能与之前一样。标题因商店而异，例如德国商店为“Gewohnheiten & Fitness: Pajdo”。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Pajdo 是一款免费的 Apple Health 助手，据开发者称其问题回答通过 Apple Intelligence 在 iPhone 上运行，有八种心情、每项结论背后的图表、免费的指导计划，以及用于运动计划的 Pro 工具。它最近一次更新是 2026 年 12 月 6 日，版本发布持续不断，因此不适用“项目停更”警告。但另一方面，它闭源、较新、2026 年 12 月 22 日阅读的美国、德国、日本和韩国 App Store 页面上没有评分、需要 iOS 26，且设备端运行的说法无法验证。它适合想让别人解读自己数据、并能接受一款较新且封闭应用的 Apple Watch 用户；想了解同一位开发者其他作品的读者可以阅读 [Lyonesse 评测](/zh/power-local-llm/lyonesse-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 Pajdo](https://apps.apple.com/us/app/fitness-habit-tracker-pajdo/id6811650058) — 价格、版本历史、更新说明、系统要求、年龄分级、隐私标签和应用内购买，2026 年 12 月 22 日阅读。',
          '[Pajdo 官网](https://get-pajdo.app/zh-hans/) — 功能、方案、AI 与隐私说法以及语言，2026 年 12 月 22 日阅读。',
          '[Pajdo 隐私政策](https://get-pajdo.app/zh-hans/privacy/) — 运营方、数据处理、分析和保留期限，注明日期 2026 年 10 月 29 日，2026 年 12 月 22 日阅读。',
          '[Pajdo 新闻页面](https://get-pajdo.app/zh-hans/press/) — 开发者所在地和新闻素材包，2026 年 12 月 22 日阅读。',
          '[Pajdo 对比页](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) — 开发者自己对七款应用的对比（英文），2026 年 12 月 22 日阅读。',
          'App Store 上的 [Athlytic](https://apps.apple.com/us/app/athlytic-fitness-recovery/id1543571755) 和 [Bevel](https://apps.apple.com/us/app/bevel-ai-health-coach/id6456176249) — 收费模式和功能，2026 年 12 月 22 日阅读。',
          '[Apple 健康](https://www.apple.com.cn/health/) — Apple 对健康应用的介绍，2026 年 12 月 22 日阅读。',
          '开发者致 PromptQuorum 的邮件，2026 年 10 月 26 日 — 确认与 Castmates 和 Lyonesse 出自同一位开发者，并提供了开发者说明；未经独立验证。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Lyonesse 评测](/zh/power-local-llm/lyonesse-review) — 同一位开发者的设备端转写与文档对话应用。',
          '[Castmates 评测](/zh/power-local-llm/castmates-review) — 同一位开发者的离线 AI 角色聊天应用。',
          '[iPhone 本地 AI 指南](/zh/power-local-llm/local-ai-on-iphone-guide) — 本地 AI 在 iPhone 上能做什么、不能做什么。',
          '[2026 年 iPhone 本地大模型应用推荐](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 更广泛的 iPhone 应用盘点。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pajdo-review-hero-ko.webp',
    title: 'Pajdo 리뷰: 개발자에 따르면 iPhone에서 답하는 Apple Health 도우미',
    seoTitle: 'Pajdo 리뷰: iPhone용 Apple Health 도우미 앱',
    intro:
      'Pajdo는 Apple Health 데이터를 읽고, 개발자에 따르면 기기 내 Apple Intelligence로 질문에 답하는 iPhone, iPad, Apple Watch용 앱입니다. App Store에는 판매자명 Josip Markovic으로 등록되어 있으며, [Castmates](/ko/power-local-llm/castmates-review)와 [Lyonesse](/ko/power-local-llm/lyonesse-review)를 만든 개발자와 같습니다. 한국 App Store에서는 "습관 트래커·피트니스: Pajdo"라는 이름으로 표시됩니다. 2026년 10월 13일에 처음 출시되었고 2026년 12월 6일에 마지막으로 업데이트되었습니다(버전 1.7). 이 리뷰는 2026년 12월 22일에 읽은 App Store 페이지, 웹사이트, 개인정보 처리방침을 반영합니다.',
    metaDescription:
      'Pajdo 리뷰: Apple Health 데이터를 설명하고 개발자에 따르면 기기에서 질문에 답하는 무료 iPhone·Apple Watch 앱. 업데이트, 가격, 개인정보.',
    twitterDescription:
      'Pajdo 리뷰: 무료 비공개 소스 Apple Health 도우미(iPhone, Apple Watch), 마지막 업데이트는 2026년 12월 6일. 가격, 개인정보, 대안 앱, 출처가 확인하지 못한 내용.',
    audience:
      'Apple Health 데이터를 기기 내 AI가 설명해 주기를 원하는 iPhone·Apple Watch 사용자로서, 비용과 기기 밖으로 나가는 데이터, 출처가 확인하지 못한 내용을 알아야 하는 분.',
    readTime: '9분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pajdo 리뷰',
    targetKeywords: [
      'pajdo 앱',
      'pajdo 앱 리뷰',
      'pajdo 애플워치',
      'iphone apple health ai 도우미',
      '온디바이스 ai 건강 앱',
      'apple watch 수면 hrv 앱',
      'pajdo athlytic bevel 비교',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Watch'],
    leadAnswerBlock:
      '**Pajdo는 Apple Health 데이터를 여덟 가지 기분 중 하나로 보여 주고, 개발자에 따르면 기기에서 질문에 답하는 무료 iPhone·Apple Watch 앱입니다.** 비공개 소스이며 iOS 26이 필요하고, App Store에 따르면 2026년 12월 6일에 마지막으로 업데이트되었습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Pajdo는 정말 건강 데이터를 iPhone에만 보관합니까?',
        answer:
          '웹사이트와 개인정보 처리방침에 따르면 그렇습니다. 건강 데이터, 계산, 질문 응답이 계정 없이 기기에 머뭅니다. 선택적 사용 통계, 구매 상태, 그리고 캘린더 동기화를 켠 경우의 캘린더 항목은 기기 밖으로 나갈 수 있습니다. 앱이 비공개 소스이므로 개발자 외에는 코드로 이를 검증할 수 없습니다.',
        bullets: [
          '[App Store](https://apps.apple.com/kr/app/%EC%8A%B5%EA%B4%80-%ED%8A%B8%EB%9E%98%EC%BB%A4-%ED%94%BC%ED%8A%B8%EB%8B%88%EC%8A%A4-pajdo/id6811650058)에서 iPhone, iPad, Apple Watch용으로 무료 제공되며, 페이지에는 iOS, iPadOS, watchOS 26.0 이상이 필요하다고 나와 있습니다.',
          '마지막 업데이트는 2026년 12월 6일(버전 1.7)이며, App Store 버전 기록에 따릅니다.',
          'Apple Health에서 수면, HRV, 안정 시 심박수, 호흡수, 손목 온도, 걸음 수, 운동을 읽습니다.',
          '각 수치를 인구 평균이 아니라 본인의 평소 범위와 비교합니다.',
          '질문에는 Apple Intelligence가 답하며, 없으면 앱은 미리 작성된 답변으로 돌아갑니다.',
          '의료기기가 아니라 웰니스 도우미이며, 측정값을 설명할 뿐 진단하지 않습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Pajdo란?', anchor: 'what-is-pajdo' },
      { label: '받는 방법', anchor: 'get-it' },
      { label: '가격', anchor: 'pricing' },
      { label: '시작하기', anchor: 'getting-started' },
      { label: '출처로 확인된 기능', anchor: 'key-features' },
      { label: '최근 업데이트', anchor: 'recent-updates' },
      { label: '다른 Apple Watch 건강 앱', anchor: 'vs-alternatives' },
      { label: '개인정보와 네트워크 사용', anchor: 'privacy' },
      { label: '개발자의 말', anchor: 'from-the-maker' },
      { label: '추천 대상', anchor: 'who-should-use' },
      { label: 'PromptQuorum이 확인하지 못한 내용', anchor: 'who-should-not-use' },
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
            text: 'Pajdo는 iPhone과 Apple Watch용 비공개 소스 Apple Health 도우미로, 개발자는 질문 응답이 Apple Intelligence를 통해 기기에서 실행되며 계정이 필요 없고 무료 플랜이 있다고 밝힙니다.',
          },
          {
            type: 'plain-terms',
            text: 'Apple Health 접근을 허용하면 앱이 수면, 심장, 활동이 본인의 평소 범위와 어떻게 다른지 보여 주고, 수치에 관해 질문할 수 있게 해 줍니다.',
          },
        ],
        items: [
          '개발자: 프레스 킷 페이지에 따르면 크로아티아의 개인사업자 Markovic Software로, Castmates와 Lyonesse도 만들었으며 공개 소스 코드는 없습니다.',
          '유지 관리: 첫 릴리스는 2026년 10월 13일이었고, 2026년 12월 22일에 읽은 App Store 버전 기록에 따르면 버전 1.7이 2026년 12월 6일에 나왔으므로 방치된 프로젝트 경고는 해당되지 않습니다.',
          '이용 실적: 2026년 12월 22일 기준 미국, 독일, 일본, 한국 App Store 페이지에 평점이 없었고, PromptQuorum은 독립적인 리뷰도 찾지 못했습니다.',
          '요구 사항: iOS, iPadOS, watchOS 26.0 이상이며, Apple Watch는 선택 사항이지만 수면과 심장 데이터를 더해 줍니다.',
          '언어: 앱은 iPhone 언어를 따르며 한국어를 포함해 17개 언어를 제공하는데, 이 사이트의 9개 언어 중 8개가 포함됩니다(아랍어는 제외).',
          '개발자 검토: 개발자 Josip Markovic이 2026년 10월 26일에 이 페이지의 초판을 검토하고 메모를 보내 왔습니다(개발자의 말 참조).',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 22일에 읽은 App Store 페이지, 개발자 웹사이트, 프레스 킷 페이지, 개인정보 처리방침에 근거합니다. PromptQuorum은 앱을 설치하거나 테스트하거나 벤치마크하지 않았습니다. Pajdo는 웰니스 앱이며 이 리뷰는 의학적 조언이 아닙니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-pajdo',
        title: 'Pajdo란?',
        content: [
          '**Pajdo는 Apple Health 데이터를 기분으로 입고 나타나는 작은 초록색 마스코트를 중심으로 만든 웰니스 앱입니다.** 웹사이트에는 Steady, Tired, Running warm, Couch mode 등 여덟 가지 기분이 나와 있으며, 각 기분은 그 뒤에 있는 차트를 엽니다. 이름은 크로아티아어로 "친구"를 뜻합니다.',
          'Pajdo의 개발자는 Josip Markovic이며, 2026년 10월 26일 PromptQuorum에 오프라인 롤플레이 앱 [Castmates](/ko/power-local-llm/castmates-review)와 기기 내 음성 받아쓰기 앱 [Lyonesse](/ko/power-local-llm/lyonesse-review)도 만든다고 확인했습니다. App Store는 세 앱 모두에 같은 판매자명을 표시하며, 개인정보 처리방침은 운영 주체를 Markovic Software, obrt za usluge로 밝히고 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Pajdo는 App Store에서 설치하며 Android 빌드, 데스크톱 빌드, 소스 코드는 제공되지 않습니다.** 아래 링크는 페이지와 개발자 사이트가 사용하는 것입니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          { '플랫폼': 'iPhone·iPad·Apple Watch', '받는 곳': '[App Store](https://apps.apple.com/kr/app/%EC%8A%B5%EA%B4%80-%ED%8A%B8%EB%9E%98%EC%BB%A4-%ED%94%BC%ED%8A%B8%EB%8B%88%EC%8A%A4-pajdo/id6811650058) (iOS, iPadOS, watchOS 26.0 이상, 109.7 MB)' },
          { '플랫폼': '웹사이트', '받는 곳': '[get-pajdo.app](https://get-pajdo.app/ko/)' },
          { '플랫폼': '개인정보 처리방침', '받는 곳': '[get-pajdo.app/privacy](https://get-pajdo.app/ko/privacy/) (표기 날짜: 2026년 10월 29일)' },
          { '플랫폼': '소비자 건강 데이터', '받는 곳': '[get-pajdo.app/privacy](https://get-pajdo.app/ko/privacy/#consumer-health-data) (섹션)' },
          { '플랫폼': '프레스 킷', '받는 곳': '[get-pajdo.app/press](https://get-pajdo.app/ko/press/)' },
        ],
        note: '읽은 버전: 1.7로, 2026년 12월 22일에 읽은 App Store 페이지에 따르면 2026년 12월 6일에 출시되었으며 첫 릴리스는 2026년 10월 13일이었습니다. 페이지에는 Apple 실리콘 Mac과 Apple Vision Pro도 호환 기기로 나와 있습니다. AI 답변에는 Apple Intelligence를 지원하는 기기가 필요하며, 그렇지 않은 기기에서는 웹사이트에 따르면 Pajdo가 미리 작성된 답변을 사용합니다.',
      },
      pricing: {
        id: 'pricing',
        title: '가격',
        content: [
          '**Pajdo는 무료로 내려받을 수 있으며 Pajdo Pro는 월간·연간 구독 또는 한 번 결제하는 평생 구매로 판매됩니다.** 페이지에는 무료 버전에 기간 제한이 없으므로 무료 체험은 없다고 나와 있습니다. 아래 가격은 2026년 12월 22일에 읽은 한국 App Store 기준이며 스토어마다 다릅니다. 구독은 Apple 계정에서 해지할 때까지 갱신됩니다.',
        ],
        columns: ['플랜', '포함 내용', '가격(한국 스토어)'],
        rows: [
          { '플랜': '무료', '포함 내용': '기분 8종 전체, 30일 추세, 주 5회 질문', '가격(한국 스토어)': '₩0' },
          { '플랜': 'Pro 월간', '포함 내용': '질문 무제한, 전체 기록, 운동 계획', '가격(한국 스토어)': '₩12,000/월' },
          { '플랜': 'Pro 연간', '포함 내용': '월간과 동일', '가격(한국 스토어)': '₩66,000/년' },
          { '플랜': 'Pro 평생', '포함 내용': '월간과 동일, 한 번 구매', '가격(한국 스토어)': '₩110,000' },
        ],
        note: '미국 스토어는 $7.99, $39.99, $69.99를, 독일, 스페인, 프랑스 스토어는 €8,99, €44,99, €79,99를, 일본 스토어는 ¥1,300, ¥6,000, ¥11,000을, 브라질 스토어는 R$ 49,90, R$ 249,90, R$ 499,90을 표시합니다. 가격은 2026년 10월 26일과 같았습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하기',
        content: [
          '**설정 순서는 웹사이트와 페이지에 설명된 순서를 따릅니다. PromptQuorum은 이 단계를 실행해 보지 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '기기 확인',
            whyItMatters: 'Pajdo에는 iOS 또는 iPadOS 26.0 이상이 필요합니다. AI 답변을 받으려면 iPhone이 Apple Intelligence를 지원해야 하며, 그렇지 않으면 미리 작성된 답변이 표시됩니다.',
          },
          {
            title: '앱 설치 후 Apple Health 접근 허용',
            whyItMatters: '앱은 허용한 Apple Health 항목만 읽으며, 웹사이트에 따르면 계정이나 가입이 필요 없습니다.',
          },
          {
            title: 'Apple Watch가 있다면 착용',
            whyItMatters: '워치는 선택 사항이지만 수면과 심장 데이터는 워치에서 옵니다. Pajdo는 수치를 본인의 최근 28일(HRV는 60일)과 비교합니다.',
          },
          {
            title: '기분을 탭해 차트 확인',
            whyItMatters: '각 기분은 그 뒤에 있는 데이터를 열어 주므로 결과를 직접 확인할 수 있습니다.',
          },
          {
            title: '질문하기',
            whyItMatters: '무료 플랜에서는 수면, 심장, 운동에 관해 주 5회 질문할 수 있으며, Pro는 한도를 없앱니다. 버전 1.3.7과 1.5.2의 릴리스 노트에 따르면 탭으로 답하는 질문은 무료 횟수에 포함되지 않습니다.',
          },
          {
            title: '30일 새 출발 고르기',
            whyItMatters: '선택 사항이며 버전 1.7부터 제공됩니다. 더 움직이기나 잠 잘 자기 같은 목표를 고릅니다. 릴리스 노트에 따르면 날짜는 Apple Health에서 자동으로 체크되고, 주 1회 휴식권을 쓸 수 있으며, 7일, 14일, 21일, 30일에 트로피가 주어집니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 App Store 페이지와 릴리스 노트, 웹사이트 또는 개인정보 처리방침에서 나온 것으로, 2026년 12월 22일에 읽은 내용입니다.**',
        ],
        items: [
          '**기분과 차트.** 여덟 가지 기분이 데이터를 요약하며, 각 기분은 탭할 수 있고 그 바탕이 되는 차트를 보여 줍니다.',
          '**수치에 관한 질문.** 평소 말투로 물으면 본인의 수치가 돌아옵니다. 웹사이트에 따르면 계산은 일반 코드가 하고 Apple Intelligence가 답변을 표현합니다.',
          '**잡담과 기억.** 버전 1.5.2(2026년 11월 19일) 릴리스 노트에 따르면 Apple Intelligence를 쓸 때 Pajdo가 그날의 대화를 기억하고 "What I know about you" 화면을 보여 줍니다.',
          '**일일 브리핑과 주간 요약.** 매일 아침 기기에서 짧은 브리핑이 작성되며, 알림은 하루 약 두 번으로 제한됩니다.',
          '**기록.** 기분, 에너지, 증상, 마음챙김 시간을 iPhone, Apple Watch 또는 위젯에서 기록할 수 있으며, 기분, 증상, 마음챙김 시간은 Apple Health에 되쓸 수 있습니다.',
          '**코칭 계획.** 릴리스 노트에 따르면 Walk to run(무료, 9주), Get into riding(무료, 주 3회 라이딩 8주), 30일 새 출발(무료, 1.7부터), 러닝 코치식 질문으로 만드는 레이스 계획, Pro의 50km, 100km, 160km 이벤트 라이딩이 있습니다.',
          '**Pro 도구.** 수면과 HRV에 맞춰 조정되어 Apple Watch로 보낼 수 있는 운동 계획, 5K부터 마라톤까지의 레이스 계획, 카페인 제한 같은 2주 테스트, 상관관계, 훈련 부하, 스스로 태그를 붙이는 일지, 추세·증상·복용 약·검사 결과가 담긴 진료용 PDF 리포트를 제공합니다.',
          '**주기 기록.** 선택 사항인 주기 기록과 달력이 있으며, 페이지에 따르면 Pajdo는 이를 바탕으로 예측하지 않습니다.',
        ],
      },
      recentUpdates: {
        id: 'recent-updates',
        title: '최근 업데이트',
        content: [
          '**App Store 버전 기록에는 2026년 10월 15일부터 12월 6일까지 18번의 릴리스가 있으며, 버전 1.7이 가장 최신입니다.** 표는 2026년 12월 22일에 읽은 릴리스 노트를 요약한 것입니다. 노트는 개발자가 쓴 것이며 PromptQuorum은 변경 사항을 테스트하지 않았습니다.',
        ],
        columns: ['버전', '출시일', '변경 내용'],
        rows: [
          { '버전': '1.7', '출시일': '2026년 12월 6일', '변경 내용': '무료 30일 새 출발, 휴식권, 트로피' },
          { '버전': '1.5.2', '출시일': '2026년 11월 19일', '변경 내용': '잡담, 그날의 기억, "What I know about you"' },
          { '버전': '1.5.1', '출시일': '2026년 11월 14일', '변경 내용': '미국 스토어 이름을 Fitness & Habit Tracker로 변경' },
          { '버전': '1.5', '출시일': '2026년 11월 12일', '변경 내용': '레이스 계획용 코치 질문, 주간 점검' },
          { '버전': '1.4', '출시일': '2026년 11월 9일', '변경 내용': '사이클링: 라이딩, 기록, 8주·이벤트 계획' },
          { '버전': '1.3.8', '출시일': '2026년 11월 4일', '변경 내용': 'Pajdo\'s lab: Pro 2주 테스트(예: 카페인)' },
          { '버전': '1.3.6', '출시일': '2026년 11월 1일', '변경 내용': 'Walk to run(무료, 9주), 후속 질문' },
          { '버전': '1.3.3', '출시일': '2026년 10월 25일', '변경 내용': '호흡 휴식, 완화된 레이스 계획, 수면 평가 안내' },
        ],
        note: '버전 1.5.2와 1.7의 릴리스 노트는 "As always, it all stays on your device."로 끝납니다. 이는 개발자의 설명이며, 방침에 따라 무엇이 기기 밖으로 나가는지는 개인정보와 네트워크 사용 섹션을 참고하십시오.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '다른 Apple Watch 건강 앱',
        content: [
          '**Pajdo는 같은 Apple Health 데이터를 읽는 여러 앱 중 하나이며, 차이는 보여 주는 방식과 질문에 답하는 위치에 있습니다.** Pajdo 웹사이트는 Athlytic과 Bevel에 대해서도 같은 말을 합니다. "They all read the same Apple Health data. Pajdo turns it into a mood instead of a score, opens the chart behind every reason and lets you ask about your numbers on your iPhone."',
          '개발자는 [앱 일곱 개의 비교 페이지](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/)도 공개하며 "We make Pajdo, so we\'re not neutral."이라고 씁니다. PromptQuorum은 2026년 12월 22일에 영어, 한국어, 일본어, 독일어로 검색했지만 Pajdo에 대한 독립적인 리뷰나 실사용 비교를 찾지 못했습니다. 따라서 아래 표는 그날 읽은 스토어 페이지에만 근거합니다.',
        ],
        columns: ['앱', '요금 구조', '주요 차이'],
        rows: [
          { '앱': 'Pajdo', '요금 구조': '무료, Pro는 구독 또는 평생 구매', '주요 차이': '기분 표시, 답변은 iPhone에서(개발자 설명)' },
          { '앱': '[Athlytic](https://apps.apple.com/kr/app/athlytic-fitness-recovery/id1543571755)', '요금 구조': '무료 다운로드, Pro 구독', '주요 차이': '회복·노력 점수, Apple Intelligence 질문' },
          { '앱': '[Bevel](https://apps.apple.com/kr/app/bevel-ai-health-coach/id6456176249)', '요금 구조': '무료 다운로드, Pro 구독', '주요 차이': '회복·수면·부하·스트레스·영양 점수' },
          { '앱': '[Apple 건강 앱](https://www.apple.com/kr/health/)', '요금 구조': 'iPhone에 기본 설치', '주요 차이': '컨디션·수면 점수(Apple 페이지 기준)' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 네트워크 사용',
        content: [
          '**2026년 10월 29일 날짜의 개인정보 처리방침은 건강 데이터가 휴대폰을 떠나지 않으며, 어떤 데이터도 "당사, 분석 서비스, iCloud, 클라우드 AI 서비스로" 전송되지 않는다고 밝힙니다.** 또한 질문에 답하는 AI도 기기에서 실행되며, 건강 데이터와 Pajdo가 학습한 내용은 iCloud와 기기 백업에서 제외되므로 새 휴대폰에서는 처음부터 시작하고, iPhone과 Apple Watch는 암호화된 형태로 데이터를 주고받는다고 덧붙입니다.',
          '방침에 따르면 기기 밖으로 나가는 것은 제한적입니다. 사용 분석은 동의한 경우에만 무작위 ID로 EU에 저장되는 Mixpanel로 전송되며 건강 수치나 일지 텍스트는 포함되지 않고, 2년 뒤 삭제됩니다. RevenueCat은 구매 상태와 익명 ID를 받고, 결제는 Apple이 처리하며, 웹사이트는 Vercel이 호스팅합니다. 사용 통계를 공유하고 피드백을 보내면 이메일, 전화번호, 그 밖의 숫자가 먼저 제거된다고 방침은 밝힙니다. 설정의 "Delete all data"는 기기에 있는 데이터를 삭제합니다.',
          '방침에는 읽기 항목과 예외도 나와 있습니다. 사이클링 파워와 FTP, 주기 인식을 위한 생리일, 선택적인 Apple Health 내보내기 파일 가져오기, 선택 기능인 "Runs in my calendar"가 그것이며, 마지막 기능에서는 iCloud 또는 Google 캘린더 동기화가 항목을 휴대폰 밖으로 내보냅니다. App Store 개인정보 라벨은 "연결되지 않은 데이터"이며 분석용 기기 ID와 제품 상호작용 데이터를 나열하는데, 이 라벨은 개발자가 직접 신고한 것입니다.',
          '방침은 크로아티아 개인정보 보호 당국 AZOP를 잠재적 규제 기관으로 언급하며, 워싱턴주를 인용하는 소비자 건강 데이터 섹션이 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '앱이 비공개 소스이므로 이러한 주장은 코드로 확인할 수 없으며, PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다. 민감한 건강 데이터를 다루는 분은 본인 기기에서 동작을 직접 확인하십시오.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          'Pajdo의 개발자 Josip Markovic이 2026년 10월 26일에 이 리뷰의 초안을 검토하고 아래 메모를 보내 왔습니다. 이는 개발자 본인의 말로 제시되며 PromptQuorum의 독립적인 편집 평가가 아닙니다. 2026년 12월 22일에 추가한 버전, 대안 앱, 출처 섹션은 그 검토에 포함되지 않았습니다. 개발자는 건강 데이터가 휴대폰을 떠나지 않으며 자신에게도, iCloud에도, 클라우드 AI 서비스에도 전송되지 않는다고 덧붙입니다. 앱이 비공개 소스이므로 PromptQuorum은 이를 코드로 확인할 수 없었습니다.',
          '"저는 건강 데이터를 어디에도 보내지 않으면서 Apple Watch 데이터를 친구가 설명해 주듯 풀어 주기를 원했습니다. 그래서 수치는 일반 코드로 계산하고, Apple의 온디바이스 모델은 그것을 말로 풀어 줄 뿐이며, Pajdo의 얼굴은 지금 상태가 어떤지 한눈에 보여 줍니다. 이 앱은 의료 앱이 아니라 웰니스 도우미이며 진단하지 않습니다. 다음 계획은 사용자 여러분이 실제로 묻는 내용을 바탕으로 러너와 수면을 위한 코칭을 늘리는 것입니다."',
        ],
        note: '— Josip Markovic, 개발자',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**수면과 HRV에 대한 설명을 원하는 Apple Watch 사용자.** 모든 결과 뒤에 차트가 있습니다.',
          '**건강 데이터를 휴대폰에 두고 싶은 분.** 개발자는 아무것도 업로드되지 않는다고 하며, 단서는 개인정보 섹션에 있습니다.',
          '**회복 기반 계획을 원하는 러너와 이제 막 자전거를 시작하는 사람.** 레이스 계획과 운동 제안은 Pro 기능이며, 걷기에서 달리기로, 자전거 입문 계획은 릴리스 노트에 따르면 무료입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum이 확인하지 못한 내용',
        items: [
          '**실사용 품질.** PromptQuorum은 앱을 실행해 보지 않았으므로 기분의 정확도, 답변 품질, 배터리 사용량은 평가하지 않았습니다.',
          '**기기 내 AI 주장.** 웹사이트는 Apple Intelligence를 언급하고 방침은 AI가 기기에서 실행된다고만 하며 모델 세부 정보는 없습니다. 어느 것도 코드로 확인할 수 없습니다.',
          '**소스 코드와 라이선스.** 앱은 비공개 소스이며 공개 저장소를 찾지 못했습니다.',
          '**트래픽.** PromptQuorum은 네트워크 트래픽을 점검하지 않았으므로 방침에 설명된 분석은 독립적으로 검증되지 않았습니다.',
          '**이용 실적.** 앱은 2026년 10월에 처음 출시되었고, 2026년 12월 22일에 읽은 미국, 독일, 일본, 한국 App Store 페이지에 평점이 없었으며, 지원에 대한 약속도 제시하지 않습니다.',
          '**의료 용도.** 개발자는 의료기기가 아니며 진단하지 않는다고 밝힙니다. 지속적인 변화는 의사와 상담하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Apple Watch가 필요합니까?',
            a: '아니요. 웹사이트는 워치를 선택 사항이라고 설명하며, 워치는 수면과 심장 데이터를 더하고 워치 앱, 컴플리케이션, 손목으로 보내는 운동 계획을 가능하게 합니다.',
          },
          {
            q: 'Apple Intelligence 없이도 Pajdo가 작동합니까?',
            a: '일부만 작동합니다. 웹사이트에 따르면 Apple Intelligence가 없으면 생성된 답변 대신 미리 작성된 답변을 사용하며, 기분과 차트는 일반 코드가 계산합니다.',
          },
          {
            q: '한국어를 지원합니까? 어떤 언어를 지원합니까?',
            a: '네. 웹사이트와 페이지에는 한국어를 포함해 영어, 독일어, 프랑스어, 스페인어, 포르투갈어, 일본어, 중국어 등 17개 언어가 나와 있으며, 앱은 iPhone에 설정된 언어를 따릅니다. 한국 App Store에서는 "습관 트래커·피트니스: Pajdo"라는 이름이고 가격은 월 ₩12,000, 연 ₩66,000, 평생 ₩110,000입니다. 개발자 웹사이트도 [get-pajdo.app/ko](https://get-pajdo.app/ko/)에서 한국어로 볼 수 있습니다. 아랍어는 포함되어 있지 않습니다.',
          },
          {
            q: 'Pajdo는 의료 앱입니까?',
            a: '아니요. 개발자는 측정값을 설명할 뿐 진단하지 않는 웰니스 도우미라고 설명하며, 페이지는 12+로 분류합니다.',
          },
          {
            q: 'Castmates, Lyonesse와 같은 개발자의 앱입니까?',
            a: '네. 2026년 10월 26일 개발자가 PromptQuorum에 보낸 이메일과 동일한 App Store 판매자명에 따릅니다. 웹사이트 자체는 다른 앱을 언급하지 않습니다.',
          },
          {
            q: 'Pajdo는 지금도 업데이트됩니까?',
            a: '2026년 12월 22일에 읽은 App Store 버전 기록에 따르면 그렇습니다. 버전 1.7이 2026년 12월 6일에 나왔고, 2026년 10월 15일 이후 며칠 간격으로 릴리스가 이어졌습니다. PromptQuorum은 3개월 넘게 업데이트가 없는 앱에 경고를 표시하는데, 여기에는 해당되지 않습니다.',
          },
          {
            q: 'Pajdo는 Athlytic이나 Bevel과 어떻게 다릅니까?',
            a: 'Pajdo 웹사이트에 따르면 셋 모두 같은 Apple Health 데이터를 읽으며, Pajdo는 점수 대신 기분을 보여 주고 iPhone에서 수치에 관해 질문할 수 있게 합니다. App Store 페이지에 따르면 Athlytic과 Bevel은 회복 점수 중심이며 무료로 내려받고 Pro 구독이 있습니다. PromptQuorum은 이들을 실사용으로 비교하지 않았습니다.',
          },
          {
            q: 'App Store에서 왜 "습관 트래커·피트니스: Pajdo"라는 이름입니까?',
            a: '버전 1.5.1(2026년 11월 14일) 릴리스 노트에 따르면 건강·수면 트래커를 찾는 사람이 앱을 찾을 수 있도록 Pajdo의 App Store 이름이 바뀌었고, 앱은 이전과 똑같이 동작합니다. 이름은 스토어마다 다르며 미국 스토어에서는 "Fitness & Habit Tracker: Pajdo"입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Pajdo는 개발자에 따르면 질문 응답이 Apple Intelligence를 통해 iPhone에서 실행되는 무료 Apple Health 도우미로, 기분 8종, 모든 결과 뒤의 차트, 무료 코칭 계획, 운동 계획용 Pro 도구를 제공합니다. 마지막 업데이트는 2026년 12월 6일이고 릴리스가 이어지고 있어 방치된 프로젝트 경고는 해당되지 않습니다. 반면 비공개 소스이고, 비교적 새롭고, 2026년 12월 22일에 읽은 미국, 독일, 일본, 한국 App Store 페이지에 평점이 없으며, iOS 26이 필요하고, 기기 내 실행 주장은 확인할 수 없습니다. 수치를 설명받고 싶고 새롭고 비공개인 앱을 받아들일 수 있는 Apple Watch 사용자에게 적합합니다. 같은 개발자의 다른 앱이 궁금한 분은 [Lyonesse 리뷰](/ko/power-local-llm/lyonesse-review)를 읽어 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Pajdo](https://apps.apple.com/kr/app/%EC%8A%B5%EA%B4%80-%ED%8A%B8%EB%9E%98%EC%BB%A4-%ED%94%BC%ED%8A%B8%EB%8B%88%EC%8A%A4-pajdo/id6811650058) — 가격, 버전 기록, 릴리스 노트, 요구 사항, 연령 등급, 개인정보 라벨, 앱 내 구입. 2026년 12월 22일에 읽은 내용.',
          '[Pajdo 웹사이트](https://get-pajdo.app/ko/) — 기능, 플랜, AI 및 개인정보 주장, 언어. 2026년 12월 22일에 읽은 내용.',
          '[Pajdo 개인정보 처리방침](https://get-pajdo.app/ko/privacy/) — 운영 주체, 데이터 처리, 분석, 보관 기간. 표기 날짜 2026년 10월 29일, 2026년 12월 22일에 읽은 내용.',
          '[Pajdo 프레스 킷 페이지](https://get-pajdo.app/ko/press/) — 개발자 소재지와 프레스 킷. 2026년 12월 22일에 읽은 내용.',
          '[Pajdo 비교 페이지](https://get-pajdo.app/compare/apple-watch-sleep-hrv-apps/) — 개발자가 직접 만든 앱 일곱 개 비교(영어). 2026년 12월 22일에 읽은 내용.',
          'App Store의 [Athlytic](https://apps.apple.com/kr/app/athlytic-fitness-recovery/id1543571755)과 [Bevel](https://apps.apple.com/kr/app/bevel-ai-health-coach/id6456176249) — 요금 구조와 기능. 2026년 12월 22일에 읽은 내용.',
          '[Apple 건강](https://www.apple.com/kr/health/) — Apple의 건강 앱 소개. 2026년 12월 22일에 읽은 내용.',
          '개발자가 PromptQuorum에 보낸 이메일, 2026년 10월 26일 — Castmates, Lyonesse와 같은 개발자임을 확인하고 개발자 메모를 제공. 독립적으로 검증되지 않음.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Lyonesse 리뷰](/ko/power-local-llm/lyonesse-review) — 같은 개발자의 기기 내 음성 받아쓰기 및 문서 채팅 앱.',
          '[Castmates 리뷰](/ko/power-local-llm/castmates-review) — 같은 개발자의 오프라인 AI 캐릭터 채팅 앱.',
          '[iPhone 로컬 AI 가이드](/ko/power-local-llm/local-ai-on-iphone-guide) — iPhone에서 로컬 AI가 할 수 있는 일과 할 수 없는 일.',
          '[2026년 iPhone용 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone용 더 넓은 비교.',
        ],
      },
    },
  },
}
