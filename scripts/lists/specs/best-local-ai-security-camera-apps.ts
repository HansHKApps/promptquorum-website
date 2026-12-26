import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-security-camera-apps/de'
import { copy as fr } from './best-local-ai-security-camera-apps/fr'
import { copy as ja } from './best-local-ai-security-camera-apps/ja'
import { copy as zh } from './best-local-ai-security-camera-apps/zh'
import { copy as es } from './best-local-ai-security-camera-apps/es'
import { copy as pt } from './best-local-ai-security-camera-apps/pt'
import { copy as ar } from './best-local-ai-security-camera-apps/ar'
import { copy as ko } from './best-local-ai-security-camera-apps/ko'

// List #30 (wave 1): security cameras and smart-home AI. Question answered: "which local app do I pick to run AI object or person detection on my security cameras on my own hardware?"
// Different from local-ai-camera-smart-home-compared (the side-by-side guide), local-ai-security-camera and frigate-nvr-home-assistant-setup (Frigate how-tos)
// and best-local-security-cameras-2027 (camera hardware, held page, link only). Smart-home voice assistants are not part of this list.
export const en: ListCopy = {
  title: 'Best Local AI Security Camera Apps: 8 Picks for Your Own Hardware',
  seoTitle: 'Best Local AI Security Camera Apps for Your Own Hardware',
  metaDescription: 'Eight apps that run AI object detection for security cameras on your own hardware: Frigate, Blue Iris, Fregata, Scrypted and more. Platforms and licence.',
  twitterDescription: 'Which local app should detect people and objects on your security cameras? Eight picks by platform and need, with price type and licence from the app records.',
  intro: 'Eight apps cover most ways to run AI detection on security cameras with your own hardware: {app:frigate}, {app:blue-iris}, {app:fregata}, {app:scrypted}, {app:ambersight}, {app:keystone}, {app:clearcam} and {app:llm-vision}. This list tells you which one to pick for your computer, your cameras and your smart-home setup. Price type, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} camera and smart-home AI apps in the directory.',
  audience: 'People with IP cameras who want local person and object detection on a computer they own, with or without Home Assistant, Apple Home or UniFi Protect',
  readTime: '8 min read',
  primaryTerm: 'local AI security camera apps',
  targetKeywords: ['local ai security camera', 'self-hosted nvr software', 'ai object detection security camera', 'nvr with ai detection', 'frigate alternatives', 'home assistant camera ai', 'best nvr software for home'],
  leadAnswerBlock: '**For most people with a Linux computer or Home Assistant, pick Frigate: it is free, MIT-licensed and detects objects on your own hardware. On Windows pick Blue Iris (paid), on an Apple Silicon Mac pick Fregata (paid), and for Apple Home, Google Home or Alexa pick Scrypted.**',
  quickAnswer: {
    question: 'Which local AI app should I use for my security cameras?',
    answer: 'It depends on your computer and your smart-home system. Frigate is the free all-round pick for Linux and Home Assistant, Blue Iris is the paid pick for Windows and Fregata the paid pick for Apple Silicon Macs. Scrypted connects cameras to Apple Home, Google Home and Alexa; Keystone, Clearcam and LLM Vision cover UniFi Protect, phone alerts and written event descriptions.',
    bullets: [
      'Linux, Docker, Home Assistant: Frigate (free, MIT licence).',
      'Windows: Blue Iris (paid, one-time licence). Any home desktop: AmberSight (free for noncommercial use).',
      'Apple Silicon Mac: Fregata (paid, one-time licence with a year of updates).',
      'Apple Home, Google Home, Alexa: Scrypted. UniFi Protect cameras: Keystone.',
      'Phone alerts from your own computer: Clearcam. Written event descriptions in Home Assistant: LLM Vision.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight camera apps are picked by operating system and smart-home setup, with price type, platforms and licence read from each app’s directory record.',
    plain: 'Local AI detection means a program on your own computer analyses the camera stream and labels what it sees, such as a person, a vehicle or an animal, instead of a camera cloud doing it. The cameras, their own cloud accounts and any online model providers are separate from the app, so check the Runs column (Local or Hybrid) and each pick’s notes.',
    items: [
      'Free all-round pick for Linux and Home Assistant: {app:frigate}.',
      'Windows: {app:blue-iris} (paid). Apple Silicon Mac: {app:fregata} (paid). Any home desktop: {app:ambersight} (free for noncommercial use).',
      'Apple Home, Google Home, Alexa: {app:scrypted}. UniFi Protect: {app:keystone}.',
      'Phone alerts from your computer: {app:clearcam}. Written event descriptions from a vision model in Home Assistant: {app:llm-vision}.',
      'Recording people and public spaces is regulated in many countries; read the first item under Common Mistakes before you install anything.',
    ],
  },
  which: {
    title: 'Which App for Which Setup',
    text: '**Pick by operating system and smart-home system first, then by what you want the app to tell you.** Each line names the app to try first.',
    items: [
      '**Linux computer, Docker or Home Assistant:** {app:frigate}.',
      '**Windows PC:** {app:blue-iris} (paid) or {app:ambersight} (free for noncommercial use).',
      '**Apple Silicon Mac:** {app:fregata} (paid) or {app:ambersight}.',
      '**Apple Home, Google Home or Alexa:** {app:scrypted}.',
      '**UniFi Protect cameras:** {app:keystone}.',
      '**Phone alerts from your own computer:** {app:clearcam}. **Written descriptions of camera events in Home Assistant:** {app:llm-vision}.',
    ],
  },
  picks: [
    {
      slug: 'frigate',
      role: 'Free NVR With Local Object Detection',
      bestFor: 'Linux, Docker, Home Assistant',
      why: '**Frigate is a free, MIT-licensed NVR that runs object detection on your own hardware.** Its [README](https://github.com/blakeblackshear/frigate) describes real-time local detection for IP cameras, 24/7 recording with retention based on detected objects, MQTT and a Home Assistant integration. The [installation docs](https://docs.frigate.video/frigate/installation) cover Docker on Linux and on Apple Silicon Macs and name accelerators such as Google Coral, Hailo and NVIDIA GPUs.',
      skip: 'Skip it if you run Windows: the [installation docs](https://docs.frigate.video/frigate/installation) say Windows is not officially supported. You also set up Docker, a config file and a detector yourself.',
    },
    {
      slug: 'blue-iris',
      role: 'Paid Windows Recorder With Built-In AI Detection',
      bestFor: 'Windows PCs',
      why: '**Blue Iris is a paid Windows camera recorder with AI detection built in.** [The maker’s site](https://blueirissoftware.com) sells a one-time licence with a year of maintenance included, names Windows 10 64-bit as the minimum, and lists CodeProject AI and Blue Onyx as external AI servers. It also describes a built-in web server for viewing from a browser.',
      skip: 'Skip it if you use a Mac or Linux, or want open-source software: it is a paid Windows program.',
    },
    {
      slug: 'fregata',
      role: 'Native Mac Recorder Built on Frigate',
      bestFor: 'Apple Silicon Macs',
      why: '**Fregata is a paid macOS camera recorder built on the open-source Frigate engine.** [The maker’s site](https://fregata.app) says it runs on Apple Silicon without Docker or a Linux VM, uses the Apple Neural Engine for detection, works with the Frigate integration for Home Assistant and has built-in Apple Home support. It is sold as a one-time licence with 12 months of updates.',
      skip: 'Skip it if you want open-source software or a Windows or Linux server: [the maker’s site](https://fregata.app) calls the macOS port proprietary and lists Apple Silicon Macs only.',
    },
    {
      slug: 'scrypted',
      role: 'Bridge to Apple Home, Google Home and Alexa',
      bestFor: 'Apple Home, Google Home, Alexa',
      why: '**Scrypted is a video integration platform that streams your cameras into Apple Home, Google Home, Alexa and Home Assistant.** [The maker’s site](https://www.scrypted.app) describes HomeKit Secure Video and smart detections, plus a separate Scrypted NVR plugin for 24/7 recording. The [docs](https://docs.scrypted.app/) list installs for macOS, Windows, Linux with Docker, Proxmox and Unraid.',
      skip: 'Skip it if you want one self-contained recorder: [the maker’s site](https://www.scrypted.app) describes HomeKit Secure Video events recorded in iCloud, and the NVR is a separate plugin, so check its terms before you build around it.',
    },
    {
      slug: 'ambersight',
      role: 'Free Home Recorder for Any Desktop',
      bestFor: 'Free home use on any desktop',
      why: '**AmberSight is self-hosted camera software with AI detection that runs on your own graphics card or processor.** [The maker’s site](https://ambersight.app) says it detects people, vehicles, animals and packages, works with most RTSP and ONVIF cameras and needs no cloud account. The server runs on Windows, macOS, Linux, Raspberry Pi, Docker and Unraid, with viewing apps for Android, iPhone, iPad and TVs.',
      skip: 'Skip it for business use: [the maker’s site](https://ambersight.app) says it is free for personal and other noncommercial use under the PolyForm Noncommercial licence, which is source-available rather than open source.',
    },
    {
      slug: 'keystone',
      role: 'Local Detections for UniFi Protect',
      bestFor: 'UniFi Protect owners',
      why: '**Keystone is a free, Apache-2.0 virtual AI Key and AI Port that adds local detections to UniFi Protect.** [The maker’s site](https://keystone.armstr.ng) says third-party ONVIF cameras paired with the AI Port get person, vehicle and animal detection that runs on your own computer. It also describes text search across cameras and event descriptions from a vision model such as one served by Ollama.',
      skip: 'Skip it if you do not use UniFi Protect: it adds to Protect and is not a standalone recorder.',
    },
    {
      slug: 'clearcam',
      role: 'Phone Alerts From Your Own Computer',
      bestFor: 'Phone alerts from RTSP cameras',
      why: '**Clearcam adds object detection, tracking, notifications and search to RTSP cameras, with detection running on your own computer.** Its [README](https://github.com/roryclear/clearcam) shows a GPL-3.0 licence, a setup with Python and ffmpeg, a web interface and iOS and Android apps. [The maker’s site](https://clearcam.org) says the software is free and the paid Premium plan covers mobile notifications and remote viewing.',
      skip: 'Skip it if you want phone alerts without an account: [the maker’s site](https://clearcam.org) says Premium needs a sign-in and uses Clearcam’s servers and cloud storage.',
    },
    {
      slug: 'llm-vision',
      role: 'Written Event Descriptions in Home Assistant',
      bestFor: 'Describing events in Home Assistant',
      why: '**LLM Vision is a free, Apache-2.0 Home Assistant integration that asks a vision model to describe camera images, video and Frigate events.** Its [README](https://github.com/valentinfrlch/ha-llmvision) lists Ollama, Open WebUI and LocalAI next to hosted providers such as OpenAI, Anthropic and Google Gemini, and it installs through HACS.',
      skip: 'Skip it if you need a recorder or a detector on its own: it is an integration that works with a model provider you choose, and [the maker’s site](https://llmvision.org) recommends a local provider such as Ollama for the most private setup.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the computer that stays on.** The app runs on a computer you own, so check the Platforms column: Windows, Mac, Linux, a small board or a Docker host.',
      '**Check that your cameras give you a stream.** AmberSight, Clearcam, Fregata and Keystone name RTSP or ONVIF on their sites; a camera that only works through its maker’s cloud app may not fit, so look at the camera’s own settings first.',
      '**Separate detection from description.** Detection labels what is in the picture, such as a person, a vehicle or an animal; a vision model writes a sentence about an event. Keystone and LLM Vision use a vision model for descriptions, and both work with hosted providers as well as local ones.',
      '**Read the maker’s hardware notes before you buy anything.** Frigate’s docs name accelerators such as Google Coral, Hailo and NVIDIA GPUs, Fregata names the Apple Neural Engine, and AmberSight says it uses a graphics card or processor.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and Hybrid apps can also use online services; remote viewing and phone alerts may go through a server, for example with Clearcam Premium or HomeKit Secure Video in iCloud.',
      '**Look at the licence, the price type and the update date.** AmberSight is free for noncommercial use only, Blue Iris and Fregata are paid, and an app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Camera and Smart-Home AI Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged security cameras or NVR, plus smart-home AI apps whose directory record lists camera features. Home voice assistants and other smart-home apps without camera features are not in it. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price type, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; detection models, vision models and camera firmware carry their own licences.',
      'The picks follow each maker’s website, README or documentation. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about detection quality, latency, speed or how many cameras an app handles on your hardware. Hardware needs are only what the makers state.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a camera setup as a purely technical choice.** Recording people, public space, a neighbour’s property, audio or employees is regulated in many countries, and the rules on notices, storage time and sharing footage differ by country and region; in the EU, for example, the GDPR can apply. This is general information, not legal advice: check the rules where you live, or ask a lawyer or your data protection authority.',
      '**Treating detections as a safety guarantee.** A detection is an app’s output on one camera stream. PromptQuorum did not test how often any of these apps misses or mislabels something, so do not rely on a single app as the only safeguard for people or property.',
      '**Reading “local” as a promise about every part of the setup.** Check the Runs column and each pick: Clearcam’s maker says its Premium plan uses Clearcam’s servers, Scrypted’s maker describes HomeKit Secure Video events recorded in iCloud, and LLM Vision works with hosted providers as well as local ones.',
      '**Buying hardware before reading the maker’s requirements.** Detection can call for a graphics card, an accelerator or an Apple Silicon Mac, and each maker states what it supports; read the installation page first.',
      '**Expecting every camera to work.** A camera that only works through its maker’s cloud app may not give the stream these apps read, so check RTSP or ONVIF support on the camera before you buy.',
      '**Opening remote access without a plan.** Every camera, recorder or login you can reach from the internet is another way in; AmberSight’s maker suggests a VPN such as Tailscale for remote access, so read each maker’s notes before you open anything.',
      '**Overlooking the licence.** AmberSight is free for noncommercial use only, Blue Iris and Fregata are paid, and Scrypted’s NVR is a separate plugin, so check its terms; read the terms before you use an app for a business.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI app for security cameras?', a: 'For most people on Linux or with Home Assistant, Frigate: it is free, MIT-licensed and runs object detection on your own hardware. Windows users look at Blue Iris (paid) and Apple Silicon Mac users at Fregata (paid). The right pick depends on your computer, your cameras and whether you use Apple Home, Google Home or UniFi Protect.' },
      { q: 'Which of these apps are free?', a: 'Frigate, Keystone and LLM Vision are listed as free, and AmberSight is free for noncommercial use only. Scrypted and Clearcam are freemium, and Blue Iris and Fregata are paid. LLM Vision itself is free, but a hosted model provider may charge per request; check each review for limits and optional paid parts.' },
      { q: 'Do I need a graphics card or accelerator for detection?', a: 'It depends on the app and on your cameras. Frigate’s documentation names accelerators such as Google Coral, Hailo and NVIDIA GPUs, AmberSight’s site says detection runs on your graphics card or processor, and Fregata’s says it uses the Apple Neural Engine. PromptQuorum did not measure speed, so read each maker’s requirements before you buy hardware.' },
      { q: 'Which of these apps work with Home Assistant?', a: 'The makers of Frigate, Fregata, AmberSight and Scrypted describe a Home Assistant integration, and LLM Vision is itself a Home Assistant integration. For Blue Iris, Keystone and Clearcam, check the maker’s page before you rely on it.' },
      { q: 'Which apps work with Apple Home or have phone apps?', a: 'Scrypted streams cameras into HomeKit, and Fregata describes built-in Apple Home support. AmberSight lists viewing apps for Android, iPhone, iPad and TVs, and Clearcam has iOS and Android apps for notifications and remote viewing. Blue Iris describes a built-in web server for viewing in any browser.' },
      { q: 'Can a local app describe camera events in words?', a: 'Yes, with a vision model: Keystone needs one for event descriptions, and LLM Vision sends images and Frigate events to a model you choose. Both name local options such as Ollama as well as hosted providers, so the description step can run on your own hardware or online, depending on your setup. Detection, which labels a person or a car, is a separate feature.' },
      { q: 'Is it legal to record with cameras at home?', a: 'That depends on the country, the place being filmed and who is recorded, so there is no single answer. Rules can cover filming public space or a neighbour’s property, recording audio, filming employees or visitors, signs and notices, and how long footage is kept; in the EU the GDPR may apply, and other regions have their own laws. This is general information, not legal advice: ask a lawyer or your data protection authority, and note that running detection on your own computer does not by itself settle the question.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Maker pages used for the picks: [Frigate](https://github.com/blakeblackshear/frigate) and its [documentation](https://docs.frigate.video/frigate/installation), [Blue Iris](https://blueirissoftware.com), [Fregata](https://fregata.app), [Scrypted](https://www.scrypted.app) and its [documentation](https://docs.scrypted.app/), [AmberSight](https://ambersight.app), [Keystone](https://keystone.armstr.ng), [Clearcam](https://clearcam.org) with its [README](https://github.com/roryclear/clearcam), and [LLM Vision](https://llmvision.org) with its [README](https://github.com/valentinfrlch/ha-llmvision).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Camera and Smart Home Tools Compared](/power-local-llm/local-ai-camera-smart-home-compared): the guide that compares camera, NVR and smart-home AI tools side by side.',
      '[Local Image, Video and Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the wider guide to local tools that work with pictures and video.',
      '[Local AI Security Cameras With Frigate](/smart-home/local-ai-security-camera): how a Frigate setup with local detection fits together.',
      '[Frigate NVR Setup: Detectors, Zones and Home Assistant](/smart-home/frigate-nvr-home-assistant-setup): the step-by-step setup after you have picked Frigate.',
      '[Best Local Security Cameras for Home Assistant and Frigate](/smart-home/best-local-security-cameras-2027): the camera hardware side of the same setup.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Security camera', 'Network video recorder', 'Object detection'],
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
  slug: 'best-local-ai-security-camera-apps',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['security-cameras-nvr'], include: ['home-generative-agent', 'nuxiva'] },
  guideSlug: 'local-ai-camera-smart-home-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
