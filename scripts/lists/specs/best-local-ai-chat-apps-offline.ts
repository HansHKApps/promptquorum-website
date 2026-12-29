import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-chat-apps-offline/de'
import { copy as fr } from './best-local-ai-chat-apps-offline/fr'
import { copy as ja } from './best-local-ai-chat-apps-offline/ja'
import { copy as zh } from './best-local-ai-chat-apps-offline/zh'
import { copy as es } from './best-local-ai-chat-apps-offline/es'
import { copy as pt } from './best-local-ai-chat-apps-offline/pt'
import { copy as ar } from './best-local-ai-chat-apps-offline/ar'
import { copy as ko } from './best-local-ai-chat-apps-offline/ko'

// Sub-list of best-local-ai-chat-apps (wave 3): "which chat app works without an internet connection?"
// Question: chat apps whose maker's own page says the app works offline once a model is on the device.
// "Offline" is only ever the maker's statement, quoted or paraphrased and linked on each pick; PromptQuorum did not test it.
// Every pick also says what still needs a connection (model download, updates, optional web search or cloud providers).
// Chat only; no Mac, iPhone or Android sub-list for chat apps (owner rule), so the picks mix systems on purpose.
export const en: ListCopy = {
  title: 'Best Offline Local AI Chat Apps: 9 Picks Whose Makers Say They Work Without Internet',
  seoTitle: 'Best Offline Local AI Chat Apps: 9 Picks to Download',
  metaDescription: 'Nine local AI chat apps whose makers say they work offline once the model is downloaded: Ensu, Jan, GreenCube, Erudi, Hob, Llamatik and three more.',
  twitterDescription: 'Which local AI chat app works without internet? Nine picks, each with the maker’s own offline statement quoted or paraphrased, and what still needs a connection.',
  intro: 'Nine local AI chat apps say on their makers’ own pages that they work without an internet connection once a model is on the device: {app:ensu}, {app:jan}, {app:greencube}, {app:erudi}, {app:hob}, {app:private-mind}, {app:llamatik}, {app:google-ai-edge-gallery} and {app:nativ}. “Offline” here is each maker’s statement, quoted or paraphrased and linked on the pick, and PromptQuorum did not test it. Each pick also names what still needs a connection, such as the model download, app updates, optional web search or cloud providers. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} chat apps whose record says they run locally.',
  audience: 'People who want a chat app for local AI models that keeps working without an internet connection after the model is downloaded, and want to know what the makers say about it',
  readTime: '8 min read',
  primaryTerm: 'offline local AI chat apps',
  targetKeywords: ['offline ai chat app', 'ai chat app without internet', 'local ai chat app offline', 'offline llm chat app', 'offline chatbot app', 'run ai chat offline', 'offline ai chat app open source', 'private offline ai chat'],
  leadAnswerBlock: '**For a chat app its maker says works offline after the model download, start with Ensu on a phone or computer, or Jan or Erudi on a desktop. Every pick needs a connection to download the model, and some also for updates, web search or cloud providers.**',
  quickAnswer: {
    question: 'What is the best offline local AI chat app?',
    answer: 'It depends on your device and on what the maker says about offline use. Ensu runs a downloaded model on phone and computer, Jan, Erudi and Hob are desktop apps, Private Mind and Google AI Edge Gallery run on phones, and Nativ is for Apple Silicon Macs. All nine need a connection at least once, to download a model.',
    bullets: [
      'One app on phone and computer: Ensu. Llamatik also covers Android, iOS, Mac, Windows, Linux and the web.',
      'Desktop chat: Jan, or Erudi for chatting with your documents, or Hob for working on your files.',
      'Phone apps: Private Mind (iOS and Android) and Google AI Edge Gallery (Android and iOS, with a Mac download).',
      'A Mac app for Apple Silicon: Nativ.',
      'Chat apps under any condition: [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine local AI chat apps whose makers say they work offline once a model is on the device, with each statement linked and what still needs a connection named.',
    plain: 'An offline chat app runs a model that is already saved on your device, so chatting does not need the network. The download of that model needs a connection, and so can updates, web search, connected tools and cloud providers. “Offline” on this page is the maker’s statement, not a PromptQuorum test.',
    items: [
      'Phone and computer: {app:ensu}, with {app:llamatik} across Android, iOS, Mac, Windows, Linux and the web.',
      'Desktop: {app:jan} and {app:erudi} for chat and documents, {app:hob} for work on your files.',
      'Windows and Linux desktop: {app:greencube}, free and MIT-licensed.',
      'Phone: {app:private-mind} and {app:google-ai-edge-gallery}. Mac with Apple Silicon: {app:nativ}.',
      'What still needs a connection differs per app: the model download for all, and for some updates, web search, skills from a URL or cloud providers.',
      'Chat apps by licence or for Linux have their own lists, linked in the next section.',
    ],
  },
  which: {
    title: 'Which Offline Chat App for Which Device',
    text: '**Pick by device first, then by what the chat is for.** The lines below name the app to try first, and the table shows every chat app whose record says it runs locally.',
    items: [
      '**One app on phone and computer, with no account:** {app:ensu}.',
      '**A desktop chat app with a large model catalog:** {app:jan}. **A desktop app that also chats with your documents:** {app:erudi}.',
      '**A free desktop app for Windows or Linux:** {app:greencube}.',
      '**A desktop assistant that works on your files:** {app:hob}.',
      '**A phone app, on iOS or Android:** {app:private-mind} for chat with document questions, {app:google-ai-edge-gallery} for Google’s on-device models.',
      '**One app across phone, desktop and browser:** {app:llamatik}. **A Mac with Apple Silicon:** {app:nativ}.',
      '**Chat apps by licence or for Linux:** the [open-source chat apps](/power-local-llm/best-local-ai-chat-apps-open-source) and [Linux chat apps](/power-local-llm/best-local-ai-chat-apps-for-linux) lists, or the [Mac](/power-local-llm/best-local-llm-apps-mac), [iPhone](/power-local-llm/best-local-llm-apps-iphone) and [Android](/power-local-llm/best-local-llm-apps-android) lists.',
    ],
  },
  picks: [
    {
      slug: 'ensu',
      role: 'One Chat App on Phone and Computer That Runs a Downloaded Model',
      bestFor: 'One app on phone and computer',
      why: '**Ensu is a free chat app from Ente that runs a downloaded model on your device, and Ente’s FAQ says the connection is only needed for the first launch.** The [FAQ](https://ente.com/help/ensu/faq/) says the model “needs to be downloaded (roughly 1 GB depending on the model)”, that “after that, Ensu works fully offline” and that no Ente account is currently required. It lists iOS, Android, macOS, Windows, Linux and an experimental web version.',
      skip: 'Skip it if you need sync or a backup: the FAQ says encrypted sync and backup are built but not enabled in the current release. The releases are numbered 0.1.x, so expect an early product.',
    },
    {
      slug: 'jan',
      role: 'Desktop Chat App With a Model Catalog and Optional Cloud Providers',
      bestFor: 'A desktop chat app with a model catalog',
      why: '**Jan is a free desktop chat app, and its README describes it as an open-source alternative to ChatGPT that “runs 100% offline on your computer”.** The [README](https://github.com/janhq/jan) says you can download models such as Llama, Gemma and Qwen from Hugging Face and that “everything runs locally when you want it to”.',
      skip: 'Skip it if the chat must never reach a hosted model: the same README lists optional connections to OpenAI, Anthropic, Mistral, Groq, MiniMax and others, so offline means using a model you downloaded. The model download itself needs a connection.',
    },
    {
      slug: 'greencube',
      role: 'Desktop App for Windows and Linux That Works Offline After the First Download',
      bestFor: 'A free desktop app for Windows and Linux',
      why: '**GreenCube is a free desktop AI app under the MIT licence for Windows and Linux, and its own site says that after it downloads the AI once, it works fully offline.** The [your-data page](https://greencube.app/your-data) says that, the [download page](https://greencube.app/download) lists 8 GB of memory and says no graphics card is needed, the [repository](https://github.com/greencube-ai/greencube) carries the MIT licence, and the [v0.1.58 release](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) lists a Linux AppImage and a .deb package.',
      skip: 'Skip it if you need email, Google or bookings on Linux: the maker’s [connections page](https://greencube.app/connections) says these are not ready there yet. The first run also downloads a model of a few GB and an optional web search switch uses the internet, so check the Runs column.',
    },
    {
      slug: 'erudi',
      role: 'Desktop App That Downloads Models and Chats With Your Documents',
      bestFor: 'Desktop chat with your documents',
      why: '**Erudi is a free MIT-licensed desktop app that downloads open models, runs them on your computer and chats with your documents.** Asked whether it works offline, its [maker page](https://www.erudi.app/open-source/desktop) answers “Yes, fully, once a model is downloaded” and “Pull the network cable and it keeps working”. The page lists macOS 14 or newer on Apple Silicon, Windows 10 and 11 and Linux.',
      skip: 'Skip it on an Intel Mac: the page says Intel Macs are not supported. It also says two requests go out without you asking, an update check you can turn off in Settings and a fetch of a model’s generation defaults after you download it.',
    },
    {
      slug: 'hob',
      role: 'Desktop Assistant That Works on Your Files With Open-Weight Models',
      bestFor: 'A desktop assistant for your files',
      why: '**Hob is a free MIT-licensed desktop assistant that works on your files with open-weight models on your own computer.** Its [FAQ](https://hob.chat) says that “Hob works fully offline, apart from downloading its models and updates” and that you need a connection to download Hob and its model, install updates and use web tools or connected services. It runs on Apple Silicon Macs, Windows PCs and Linux with at least 8 GB of memory.',
      skip: 'Skip it on a small disk: the FAQ says to keep 10 to 25 GB free for Hob and its models, or about 75 GB for the largest model. Because it works on your files, read what it plans to change before you approve it.',
    },
    {
      slug: 'private-mind',
      role: 'Open-Source Chat App for iPhone and Android With Document Questions',
      bestFor: 'A phone app on iOS or Android',
      why: '**Private Mind is a free chat app for iOS and Android whose site says “inference happens on-device, so chats work offline — in airplane mode included”.** The [site](https://privatemind.swmansion.com) says a connection is needed for the initial model download and for optional web search, that the models are open-weight models from Hugging Face and that the app itself is open source.',
      skip: 'Skip it if you want web search to stay off: the site says that feature needs a connection, so leave it unused when the chat must stay offline. The model download also needs a connection.',
    },
    {
      slug: 'llamatik',
      role: 'MIT-Licensed Chatbot for Android, iOS, Mac, Windows, Linux and the Web',
      bestFor: 'One app across phone, desktop and browser',
      why: '**Llamatik is a free MIT-licensed chatbot, and its site shows a “Works offline” badge and says “once a model is downloaded, the network is optional”.** The [site](https://llamatik.com) says models come from a built-in catalog or from your device, that Whisper transcribes speech offline and that it runs on Android, iOS, Mac, Windows, Linux and the web.',
      skip: 'Skip it if you plan to share models between devices on a network you do not control: the site says device sharing uses plain HTTP and advises keeping connections on networks you trust. The model download needs a connection.',
    },
    {
      slug: 'google-ai-edge-gallery',
      role: 'Google’s Apache-2.0 App for Running Models on a Phone',
      bestFor: 'Google’s on-device models on a phone',
      why: '**Google AI Edge Gallery is a free Apache-2.0 app from Google, and its README says “no internet is required” and that all model inferences happen directly on your device hardware.** The [README](https://github.com/google-ai-edge/gallery) says you download models from a list or load your own, and names Android 12 and up and iOS 17 and up, with a macOS download linked.',
      skip: 'Skip it if you need every feature offline: the README says some features may use the network, such as loading skills from a URL or using Wikipedia for fact-grounding. Models are downloaded from Hugging Face, which needs a connection.',
    },
    {
      slug: 'nativ',
      role: 'MIT-Licensed Mac App for Apple Silicon That Runs Open Models',
      bestFor: 'A Mac with Apple Silicon',
      why: '**Nativ is a free MIT-licensed Mac app, and its site says “Nativ works offline once a model is downloaded and needs no account”.** The [site](https://runnativ.ai) says it only goes online to download new models and to check for app updates, and it names Apple Silicon Macs (M1 or later) on macOS 26 or later.',
      skip: 'Skip it on an Intel Mac or an older macOS: the site says Intel Macs are not supported and names macOS 26 or later. The app checks for updates and downloads models over a connection.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Device, Offline Statement and What Still Needs a Connection',
    items: [
      '**Read the maker’s offline wording.** Each pick quotes or paraphrases it and links the page; the exact words differ, from “once a model is downloaded” to “apart from downloading its models and updates”.',
      '**Plan the model download first.** Ensu’s FAQ gives roughly 1 GB for its model, and Hob’s FAQ asks for 10 to 25 GB of free disk for the app and its models, so download on a connection you trust before you go offline.',
      '**Check what else uses the network.** Jan lists optional cloud providers, Hob names web tools and connected services, Private Mind has optional web search, Google AI Edge Gallery can load skills from a URL, and Erudi has an update check you can turn off.',
      '**Check the device limits the maker gives.** Hob asks for 8 GB of memory, Erudi and Nativ name Apple Silicon Macs, Nativ needs macOS 26, and Google AI Edge Gallery names Android 12 and iOS 17.',
      '**Check where the model runs.** The Runs column shows Local for every app in the table; a hybrid app can send your text to a hosted model and is not in it.',
      '**Check the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Local Chat Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged as a general chat app and whose record says it runs locally. It also contains paid apps and apps that are closed source, and it leaves out clients that only connect to a model server, so check the Price, Licence and Platforms columns before you pick. Whether an app works offline comes from its maker’s own statement, which the picks link and the table does not repeat. The records, not PromptQuorum tests, give price and platforms, and the table fills itself from the directory.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'An app is only a pick when its maker’s own page, README or FAQ says that it works without an internet connection once a model is on the device, and the pick links that page. Those statements are the makers’ claims: PromptQuorum did not turn off a network connection or run these apps for this list, and it makes no claim about speed or answer quality.',
      'An app is only listed with its own PromptQuorum review, and the category is large, so the list picks apps by device and use instead of ranking every app in the table. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting an offline app to work before the first download.** Every pick needs a connection once, to download the model, and some also to download the app or install updates.',
      '**Reading the maker’s offline statement as a test result.** The statements on this page are the makers’ words; turn off the connection after the download and send a message if you want to see it for yourself.',
      '**Forgetting the optional online features.** Jan can connect to cloud providers, Hob has web tools and connected services, Private Mind has web search and Google AI Edge Gallery can load skills from a URL; a hosted model or a web tool receives what you send it.',
      '**Letting an assistant change your files without a look.** An app that works on your files, such as Hob, can change them, so read its plan and review the changes before you accept them.',
      '**Expecting a large model on a small device.** Models take disk space and memory on top of the app; Hob’s FAQ asks for 10 to 25 GB of free disk and at least 8 GB of memory, so start with a small model.',
      '**Mixing up “local” and “offline”.** A local app runs the model on your device but can still use the network for downloads, updates and optional features, so check what each maker lists.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline local AI chat app?', a: 'For one app on phone and computer, Ensu: Ente’s FAQ says it works offline after the first model download. Jan and Erudi are the desktop picks, Hob works on your files, Private Mind and Google AI Edge Gallery are phone apps and Nativ is for Apple Silicon Macs. The right pick depends on your device and on what the maker says.' },
      { q: 'Do these chat apps really work without an internet connection?', a: 'Each maker’s own page says so once a model is on the device, and each pick quotes or paraphrases that statement. PromptQuorum did not test it, so turn off your connection after the download if you want to confirm it. Downloads, updates and optional features such as web search still use a connection.' },
      { q: 'Do I need internet to download the model?', a: 'Yes, at least once. Ensu’s FAQ says the model downloads on first launch, Private Mind’s site says a connection is needed for the initial model download, and Hob’s FAQ says you need one to download Hob and its model. After that the makers say the chat works offline.' },
      { q: 'Which of these apps work on a phone?', a: 'Ensu, Private Mind, Llamatik and Google AI Edge Gallery name iOS or Android, and Nativ also has a mobile app according to its site. For lists of phone chat apps, see the [iPhone](/power-local-llm/best-local-llm-apps-iphone) and [Android](/power-local-llm/best-local-llm-apps-android) lists.' },
      { q: 'Are these offline chat apps open source?', a: 'All nine list an open-source licence in the directory records: Ensu (AGPL-3.0), Jan (Apache 2.0 with an attribution request), Erudi, Hob, Private Mind, Llamatik and Nativ (MIT) and Google AI Edge Gallery (Apache 2.0). Private Mind’s site also says the app itself is open source. The [open-source chat apps list](/power-local-llm/best-local-ai-chat-apps-open-source) has the licence detail.' },
      { q: 'Is my chat private when I use an offline app?', a: 'The makers make privacy statements, for example Ente says it does not collect or transmit what you type and Erudi’s page says your data never leaves your machine, and PromptQuorum did not verify them. Optional online features and updates do use the network, so read what each maker lists.' },
      { q: 'How can I check that an app works offline?', a: 'Download the model, then turn off the connection, for example with airplane mode, and send a message. If you get an answer, the chat does not depend on the network for that step; downloads, updates and web tools are separate. This is a simple self-check, not a test PromptQuorum ran.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, FAQ or store listing, linked from its pick and from its PromptQuorum review.',
      'Pages read for this list: Ente’s [Ensu FAQ](https://ente.com/help/ensu/faq/), the [Jan README](https://github.com/janhq/jan), the [Erudi page](https://www.erudi.app/open-source/desktop), the [Hob site](https://hob.chat), the [Private Mind site](https://privatemind.swmansion.com), the [Llamatik site](https://llamatik.com), the [Google AI Edge Gallery README](https://github.com/google-ai-edge/gallery) and the [Nativ site](https://runnativ.ai).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps): the parent list with picks for desktop, phone, browser and server.',
      '[Best Local AI Chat Apps for Linux](/power-local-llm/best-local-ai-chat-apps-for-linux) and [Best Open-Source Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps-open-source): the sibling lists by system and by licence.',
      '[Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines): the apps that load and serve the models a chat client talks to.',
      '[How to Build a Secure Offline Local LLM Workflow](/local-llms/secure-offline-local-llm-workflow): an air-gapped setup, including how to get the model onto an offline machine.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): offline apps for turning recordings into text; this page is only about chat.',
      '[Easiest Local AI App for Windows, Mac and Linux](/power-local-llm/easiest-local-ai-app-windows-mac-linux): a narrower comparison of three beginner-friendly chat apps across three systems.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Chat apps', 'Offline', 'Local AI'],
  labels: {
    facts: 'Facts from the app record',
    price: 'Price',
    platforms: 'Platforms',
    licence: 'Licence',
    runs: 'Runs',
    lastUpdate: 'Last update',
    notDated: 'no dated update recorded',
    readReview: 'Read the review',
    selfHosted: 'Self-hosted',
    quietWarning: 'This app has had no update since {date}, so it may be unmaintained; check before relying on it.',
    colApp: 'App',
    colBestFor: 'Best for',
  },
}

export const spec: ListSpec = {
  slug: 'best-local-ai-chat-apps-offline',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-chat-apps',
  roundup: {
    cats: ['general-chat-clients'],
    localOnly: true,
    exclude: ['anythingllm-mobile', 'arbiter', 'chapper', 'phantasm', 'tina', 'enchanted', 'radostllm', 'nosignal-ai', 'lumabrowser', 'page-assist', 'inferencer'],
  },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
