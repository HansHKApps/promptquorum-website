import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-subtitles-dubbing-compared/de'
import { copy as fr } from './local-ai-subtitles-dubbing-compared/fr'
import { copy as ja } from './local-ai-subtitles-dubbing-compared/ja'
import { copy as zh } from './local-ai-subtitles-dubbing-compared/zh'
import { copy as es } from './local-ai-subtitles-dubbing-compared/es'
import { copy as pt } from './local-ai-subtitles-dubbing-compared/pt'
import { copy as ar } from './local-ai-subtitles-dubbing-compared/ar'
import { copy as ko } from './local-ai-subtitles-dubbing-compared/ko'

// Guide: subtitles and dubbing. Question answered: "which kinds of local AI subtitle and dubbing apps exist and how do they differ?" (where recognition, translation and voices run, what comes out, dubbing, platforms, licence).
// The list page best-local-subtitle-dubbing-apps answers "which one should I pick?"; its sub-lists (Mac, Windows, open source) have their own picks. This guide has no picks and no ranking.
// Overlap: the umbrella guide local-llm-images-video-compared compares image, video, vision and OCR tools by attribute; local-ai-speech-to-text-apps-compared sorts transcription apps (several apps carry both tags),
// local-ai-translation-apps-compared covers text translation and local-ai-video-editing-compared covers video editors (BaoCut, OpenChatCut and others carry both tags).
// This guide is the cross-app overview of the subtitles-dubbing tag only, sorted by product shape (subtitle editor, subtitle generator, add-on or server, video translator with dubbing, voice studio, live subtitles, clip maker, video editor).
// Table = every reviewed app with the subtitles-dubbing tag (same set as the list page); no include/exclude. openshorts is a frozen title-test app: it appears in the table only, never named in the text.
// MioSub (quiet: last update over 90 days) is not used as an example. Maker pages checked 2026-12-26 (see sources).
export const en: GuideCopy = {
  title: 'Local AI Subtitle and Dubbing Apps Compared: Kinds, Platforms and Licences',
  seoTitle: 'Local AI Subtitle and Dubbing Apps Compared: Kinds',
  metaDescription: 'Local AI subtitle and dubbing apps compared by kind: editors, generators, video translators, voice studios and live subtitles. Platforms, price, licence.',
  twitterDescription: 'Eight kinds of local AI subtitle and dubbing apps and how they differ: where recognition and voices run, outputs, translation, platforms and licence, in one table.',
  intro: 'Subtitle and dubbing apps are not one kind of product: some edit subtitle files, some turn a video into subtitles, some translate a whole video and dub it with a new voice, and some show live subtitles for whatever your computer plays. This guide sorts the {N} reviewed apps in the PromptQuorum directory with the subtitles and dubbing tag into eight kinds and shows how they differ in where speech recognition, translation and voices run, what comes out, platforms, price and licence. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing local AI subtitle and dubbing apps who first need to know which kind fits their video: a subtitle editor, a subtitle generator, a video translator with dubbing, a voice studio or live subtitles',
  readTime: '10 min read',
  primaryTerm: 'local ai subtitle and dubbing apps compared',
  targetKeywords: ['local ai subtitle and dubbing apps compared', 'ai subtitle generator comparison', 'video dubbing software comparison', 'subtitle edit alternatives', 'offline subtitle generator comparison', 'types of subtitle and dubbing apps', 'open source video translation comparison', 'whisper subtitle app comparison'],
  leadAnswerBlock: '**The {N} subtitle and dubbing apps in the directory fall into eight kinds: subtitle editors, subtitle generators, add-ons and servers, video translators, voice studios, live subtitle apps, clip makers and video editors. They differ in where recognition and voices run, outputs and licence.**',
  quickAnswer: {
    question: 'What kinds of local AI subtitle and dubbing apps exist, and how do they differ?',
    answer: 'This guide sorts the apps into eight kinds by what each maker says its product is: a subtitle editor, a subtitle generator for video files, an add-on or server that works with another system, a video translator that can dub, a voice studio, a live subtitle app, a clip maker or a video editor with subtitle features. Within a kind, apps differ in where speech recognition, translation and voices run (Local or Hybrid), what comes out, how they translate, platforms, price and licence.',
    bullets: [
      'A subtitle file you edit or create: subtitle editors, subtitle generators, and add-ons for video editors or media servers.',
      'A whole video in another language: video translators and voice studios, which add a synthesized voice.',
      'Subtitles while something plays: live subtitle apps. Captions inside a short clip or an edit: clip makers and video editors.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Local AI subtitle and dubbing apps differ first by kind, from subtitle editors and generators to video translators, voice studios and live subtitles, and then by where recognition, translation and voices run, what comes out, platforms, price and licence.',
    plain: 'A subtitle app turns the speech in a video into timed text, and a dubbing app also replaces the speech with a synthesized voice in another language. “Local” means the models run on your own computer; “Hybrid” means parts, such as translation or the voice, can use a cloud service or a model server you connect, so check the Runs column and the maker’s page.',
    items: [
      'Eight kinds: subtitle editors and workbenches, subtitle generators for video files, add-ons and servers, video translators with dubbing, voice studios, live subtitle apps, clip and short-video makers, and video editors with subtitle features.',
      'Apps differ in which steps run on your computer: recognition often does, while translation and voices often use an engine or API key you choose.',
      'Outputs differ: a subtitle file, a video with burned-in subtitles, a dubbed audio track or video, or a live overlay.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of local subtitle and dubbing apps](/power-local-llm/best-local-subtitle-dubbing-apps).',
    ],
  },
  kinds: {
    title: 'Eight Kinds of Local AI Subtitle and Dubbing Apps',
    text: 'The kinds follow what each maker says its product is. One app can fit more than one kind, and the example apps are clear cases, not a ranking.',
    items: [
      '**Subtitle editors and workbenches.** You open a video and a subtitle file, fix text and timing, convert formats, and add machine transcription or translation as an option. The [Subtitle Edit README](https://github.com/SubtitleEdit/subtitleedit) describes an open-source subtitle editor with editing, converting and video playback, [Tero Subtitler](https://uruworks.net) describes a cross-platform editor with a Subtitling Assistant that uses whisper.cpp, and [Transub](https://github.com/dlsandy/Transub) describes a batch tool that handles transcription, translation, quality checks, editing and burn-in. Examples: {app:subtitle-edit}, {app:tero-subtitler}, {app:transub}.',
      '**Subtitle generators for video files.** You give the app a video and get subtitles back, often with translation and burned-in captions. [OpenSubs](https://opensubs.app) describes a subtitle generator with a web app, desktop apps, an iPhone app and a command line, [Captionshaper](https://hollowbit.dev/captionshaper) describes an offline app for Mac and Windows with caption styles, [Sablate](https://sablate.com) describes transcription on your computer with faster-whisper plus translation and burned-in captions, and [MediaChef](https://mediachef.app) describes an FFmpeg converter that adds Whisper transcripts and SRT and VTT export. Examples: {app:opensubs}, {app:captionshaper}, {app:sablate}, {app:mediachef}.',
      '**Add-ons and servers that work inside another system.** They do one job for a program or library you already use. [AutoSubs](https://github.com/tmoroney/auto-subs) is a subtitle generator that also connects to DaVinci Resolve, Premiere Pro and After Effects, and [Lingarr](https://github.com/lingarr-translate/lingarr) is a Docker service that translates existing subtitle files and, per its [configuration page](https://lingarr.com/getting-started/configuration.html), connects to Radarr and Sonarr. Examples: {app:autosubs}, {app:lingarr}.',
      '**Video translators that can dub.** One pipeline takes a video through speech recognition, subtitle translation and, optionally, a synthesized voice in the new language. [pyVideoTrans](https://pyvideotrans.com) describes recognition, subtitle translation, AI dubbing and video composition, with a desktop app, a web UI and a command line, [VideoLingo](https://github.com/Huanshere/VideoLingo) describes recognition, translation, segmentation and dubbing in a Streamlit interface, [SmartSub](https://smartsub.linxiaodong.com) describes a desktop app that chains transcription, translation, proofreading, dubbing and burn-in, and [OpenCreator](https://www.open-creator.ai) describes a desktop workspace for video translation, subtitles and dubbing. Examples: {app:pyvideotrans}, {app:videolingo}, {app:smartsub}, {app:opencreator}.',
      '**Voice studios that also dub video.** The main product is a voice tool, and dubbing a video is one of its jobs. [VoiceStudio](https://voicestudio.sh) describes cloning and designing voices and dubbing video with transcription, translation and per-speaker timing, [AudioSmith](https://actnow.dev/audiosmith) describes a Mac studio for speech, audiobooks, dubs and music, [Mimvox](https://hevlich.com/mimvox) describes cloning your own voice for speech, audiobooks and video dubbing, and [Pandrator](https://pandrator.liniewicz.eu) describes audiobooks, subtitles and voiceovers for Windows and Linux. The [voice cloning list](/power-local-llm/best-local-voice-cloning-apps) and the [text-to-speech list](/power-local-llm/best-local-text-to-speech-apps) cover the voice side. Examples: {app:voicestudio}, {app:audiosmith}, {app:mimvox}, {app:pandrator}.',
      '**Live subtitle and speech translation apps.** They show subtitles or translated speech while something plays or someone talks, without a finished video. [AudioScript](https://audioscript.looplooptech.com) describes live bilingual subtitles for system audio, selected app audio or a microphone, [Tomoru](https://tomoru.acane.dev) describes floating bilingual subtitles for anything your computer plays, and [Sokuji](https://github.com/kizuna-ai-lab/sokuji) describes real-time translation for bilingual meetings with a desktop app and a browser extension. Examples: {app:audioscript}, {app:tomoru}, {app:sokuji}.',
      '**Clip and short-video makers with captions.** Subtitles are one step in a pipeline that cuts or builds short vertical videos. [AutoClip](https://autoclip.tv) and [Cutawan](https://cutawan.xyz) describe cutting long videos into captioned short clips, [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) turns a topic into a short video with voice-over and subtitles, and [AI Short Video Factory](https://short-video-factory.yils.blog) describes a script, voice-over and subtitles generated from a topic or selling point. Examples: {app:autoclip}, {app:cutawan}, {app:moneyprinterturbo}, {app:short-video-factory}.',
      '**Video editors and downloaders with subtitle features.** Subtitles come with a larger job such as editing or downloading. [BaoCut](https://baocut.com) describes an editor that an AI agent operates, with transcripts, bilingual subtitle tracks and dubbing, [OpenChatCut](https://openchatcut.com) describes a chat-driven multitrack editor with auto captions, [Rescript](https://getrescript.com) describes editing by deleting words in a Whisper transcript with SRT and VTT export, and [VidBee](https://vidbee.org) describes a video downloader with speech-to-text. The [video editing comparison](/power-local-llm/local-ai-video-editing-compared) goes deeper. Examples: {app:baocut}, {app:openchatcut}, {app:rescript}, {app:vidbee}.',
    ],
  },
  differ: {
    title: 'How Local AI Subtitle and Dubbing Apps Differ',
    items: [
      '**Where recognition, translation and voices run.** The Runs column shows Local or Hybrid. Local means the models run on your own computer; Hybrid means parts can use a cloud service or a model server you connect. Makers split the steps differently: [Captionshaper](https://hollowbit.dev/captionshaper) describes speech recognition on your computer after a one-time model download, [VideoLingo](https://github.com/Huanshere/VideoLingo) describes local recognition by default but a translation step that needs an OpenAI-compatible API you configure, and [Cutawan](https://cutawan.xyz) says AI clip finding needs a connection you choose while local Whisper captions need no AI service. Where a step uses an online provider, the text, audio or frames you send go to that provider.',
      '**What comes out.** Outputs range from a subtitle file to a finished video. [OpenSubs](https://opensubs.app) lists SRT, VTT, ASS and TXT plus a burned-in video, [Captionshaper](https://hollowbit.dev/captionshaper) lists SRT, VTT, ASS, plain text and an MP4 with captions burned in, [MediaChef](https://mediachef.app) lists TXT, SRT, VTT and JSON, and [SmartSub](https://smartsub.linxiaodong.com) lists hard-burned or soft-muxed subtitles, bilingual subtitles and dubbed audio mixed into the video. [Tomoru](https://tomoru.acane.dev) shows floating subtitles on screen, and [Sokuji](https://github.com/kizuna-ai-lab/sokuji) can speak the translation through a virtual microphone or show live subtitles.',
      '**How subtitles are translated.** Some apps translate offline, some use a service you choose, and some translate only into English. [Sablate](https://sablate.com) describes offline translation with Argos and DeepL, OpenAI or Claude only with your own API key, the [Subtitle Edit auto-translate documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/auto-translate.md) lists local options such as LM Studio, Ollama and llama.cpp next to online services, and [Lingarr](https://github.com/lingarr-translate/lingarr) lists LibreTranslate, local AI through Ollama or an OpenAI-compatible model, and hosted services. [MediaChef](https://mediachef.app) translates speech into English only.',
      '**Dubbing and voices.** Many subtitle apps do not dub: [Sablate](https://sablate.com) says it does no dubbing or text to speech. Apps that dub name different voice engines: [pyVideoTrans](https://pyvideotrans.com) names F5-TTS, Edge-TTS and OmniVoice, [SmartSub](https://smartsub.linxiaodong.com) lists local text to speech such as Kokoro and VITS next to Edge TTS and voice-cloning options, [VideoLingo](https://github.com/Huanshere/VideoLingo) lists OpenAI, Fish Audio, SiliconFlow, GPT-SoVITS, Edge TTS and F5-TTS, and [AudioSmith](https://actnow.dev/audiosmith) describes video dubbing in a Mac studio whose models run on the Mac GPU. Voice engines can be local models or online services, so check which one an app uses before you send a script or a voice sample.',
      '**How you use it, platforms and automation.** The Interface and Platforms columns show how you run each app. Most are desktop apps, [OpenSubs](https://opensubs.app) also lists a browser app, an extension and a command line, [Lingarr](https://github.com/lingarr-translate/lingarr) is installed as a Docker service, and [Sokuji](https://github.com/kizuna-ai-lab/sokuji) pairs a desktop app with a Chrome and Edge extension. Platform support can be narrow: [Captionshaper](https://hollowbit.dev/captionshaper) lists macOS 12 or later on Apple silicon and 64-bit Windows 10 and 11, [AudioSmith](https://actnow.dev/audiosmith) lists macOS 15 or later on Apple silicon, and [Pandrator](https://pandrator.liniewicz.eu) offers downloads for Windows and Linux. Some apps add an agent route: [AutoClip](https://autoclip.tv) describes a command line with JSON output and an MCP server, and [BaoCut](https://baocut.com) describes a command line and MCP.',
      '**Price, licence and model licences.** Each app is labelled Free, Freemium or Paid, and the licence can be permissive, copyleft, source-available or proprietary. [VideoLingo](https://github.com/Huanshere/VideoLingo) lists Apache 2.0, [pyVideoTrans](https://pyvideotrans.com) lists GPL-3.0, [Rescript](https://getrescript.com) is free for noncommercial use under PolyForm Noncommercial 1.0.0 with a paid licence for commercial use, [Mimvox](https://hevlich.com/mimvox) is free for personal use with a one-time commercial licence, and [VoiceStudio](https://voicestudio.sh) pairs an AGPL-3.0 desktop app with a separate paid Pro build under a commercial licence. The models an app uses carry their own licences: [AutoSubs](https://github.com/tmoroney/auto-subs) says its optional alignment model weights are licensed for noncommercial use, [AudioScript](https://audioscript.looplooptech.com) says NLLB-200 is non-commercial only, and [AudioSmith](https://actnow.dev/audiosmith) says its OmniVoice model is non-commercial.',
      '**Last update.** Each review states the date of the app’s last update where a primary source gives one. A date shows that a project has changed, not how well it works, and an app with no dated update is shown without a date, never as “no update”. Apps with no update in more than three months carry a warning in the directory.',
    ],
  },
  table: {
    title: 'All {N} Subtitle and Dubbing Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the subtitles and dubbing tag, including editors, clip makers, voice studios and live subtitle apps. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review and read down a column to compare one fact; PromptQuorum has not run speed or quality comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, GPL-3.0, AGPL-3.0, Apache-2.0 or Proprietary. A label can carry a note such as “source-available” or “core”, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the record lists, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted. One app can list several, and a phone app is only listed if the maker offers one.',
      '**Runs:** Local means the models the app uses run on your own computer. Hybrid means parts can use a cloud service or a remote model server, for example translation, a voice or clip finding; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Web UI, Plugin or Command-line interface. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which app is right for you. For picks, use the [list of local subtitle and dubbing apps](/power-local-llm/best-local-subtitle-dubbing-apps).',
      'It makes no claim about recognition accuracy, translation quality, voice quality or speed. The table is built from directory records, not from measurements, and PromptQuorum has not run speed or quality comparisons on these apps. The table has no columns for output formats, translation engines, dubbing voices or languages, so check the maker’s page for those.',
      'Facts change. Prices, licences, platforms, supported languages and defaults change with new releases, so check the maker’s page before you install or pay.',
      'Local does not mean private by default. Hybrid apps can send audio, text or video frames to an online provider you choose, and recordings, transcripts and voice samples can contain personal data about identifiable people, so read the app’s privacy information before you connect a service.',
      'This guide is general information, not legal or security advice. Cloning or imitating a voice needs the consent of the person it belongs to, and copyright and licence rules for subtitling or dubbing someone else’s video differ by country. Machine subtitles and translations contain mistakes, so read them against the audio before you publish.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or documentation. Every example app was checked against its maker’s page, and the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record, and the table reads them from there. A licence named here covers the app itself; the models an app uses carry their own licences.',
      'PromptQuorum has not run speed or quality comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is a local AI subtitle and dubbing app?', a: 'It is an app that turns the speech in a video into timed text, translates it, and in some cases replaces the speech with a synthesized voice, with the main steps running on your own computer instead of a hosted video service. The Runs column shows Local or Hybrid for each app. The tag also holds clip makers, voice studios and live subtitle apps, and the kinds section separates them.' },
      { q: 'What kinds of local AI subtitle and dubbing apps exist?', a: 'The directory has eight kinds: subtitle editors and workbenches, subtitle generators for video files, add-ons and servers that work inside another system, video translators that can dub, voice studios that also dub video, live subtitle and speech translation apps, clip and short-video makers with captions, and video editors and downloaders with subtitle features. Many apps fit more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'Does speech recognition run on my computer or online?', a: 'The Runs column answers it per app: Local means the models run on your own computer, and Hybrid means parts can use a cloud service or a model server you connect. Makers describe it in their own words, for example [Captionshaper](https://hollowbit.dev/captionshaper) describes recognition on your computer after a one-time model download, and [Cutawan](https://cutawan.xyz) says local Whisper captions need no AI service. Read the maker’s privacy information before you connect an online provider.' },
      { q: 'Can I translate subtitles without a cloud service?', a: 'Some apps can. The [Subtitle Edit auto-translate documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/auto-translate.md) lists local options such as LM Studio, Ollama and llama.cpp, [Sablate](https://sablate.com) describes offline translation with Argos, and [Lingarr](https://github.com/lingarr-translate/lingarr) lists LibreTranslate and local AI through Ollama. Translation quality and language coverage differ, and the table has no translation column, so check the maker’s page.' },
      { q: 'Can these apps dub a video into another language?', a: 'Some can, mostly the video translators and the voice studios. [pyVideoTrans](https://pyvideotrans.com), [VideoLingo](https://github.com/Huanshere/VideoLingo) and [SmartSub](https://smartsub.linxiaodong.com) describe a pipeline from recognition and translation to a synthesized voice, and [VoiceStudio](https://voicestudio.sh) describes dubbing video with per-speaker timing. Many subtitle apps do not dub, and cloning a voice needs the consent of the person it belongs to.' },
      { q: 'Are there apps for live subtitles while a video plays or in a meeting?', a: 'Yes, a separate kind: [AudioScript](https://audioscript.looplooptech.com) describes live bilingual subtitles for system audio, app audio or a microphone, [Tomoru](https://tomoru.acane.dev) describes floating bilingual subtitles for what your computer plays, and [Sokuji](https://github.com/kizuna-ai-lab/sokuji) describes real-time translation for bilingual meetings. They show subtitles on screen instead of making a finished video, so check each maker’s page for supported audio sources and languages.' },
      { q: 'Which local AI subtitle and dubbing apps are free or open source?', a: 'Read down the Price and Licence columns: every app has a Free, Freemium or Paid label and a licence label. Free does not always mean open source, because some free apps are source-available with limits, some open-source apps have a paid Pro edition, and some apps are free for personal use only. The models an app uses can carry their own licences.' },
      { q: 'Which local AI subtitle and dubbing app should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of local subtitle and dubbing apps](/power-local-llm/best-local-subtitle-dubbing-apps), or use the list for one device or licence: [Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac), [Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows) or [open source](/power-local-llm/best-local-subtitle-dubbing-apps-open-source).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for subtitle editors and workbenches: [Subtitle Edit](https://github.com/SubtitleEdit/subtitleedit), [Tero Subtitler](https://uruworks.net), [Transub](https://github.com/dlsandy/Transub).',
      'Maker pages checked for subtitle generators for video files: [OpenSubs](https://opensubs.app), [Captionshaper](https://hollowbit.dev/captionshaper), [Sablate](https://sablate.com), [MediaChef](https://mediachef.app).',
      'Maker pages checked for add-ons and servers: [AutoSubs](https://github.com/tmoroney/auto-subs), [Lingarr](https://github.com/lingarr-translate/lingarr) and its [configuration page](https://lingarr.com/getting-started/configuration.html).',
      'Maker pages checked for video translators that can dub: [pyVideoTrans](https://pyvideotrans.com), [VideoLingo](https://github.com/Huanshere/VideoLingo), [SmartSub](https://smartsub.linxiaodong.com), [OpenCreator](https://www.open-creator.ai).',
      'Maker pages checked for voice studios that also dub video: [VoiceStudio](https://voicestudio.sh), [AudioSmith](https://actnow.dev/audiosmith), [Mimvox](https://hevlich.com/mimvox), [Pandrator](https://pandrator.liniewicz.eu).',
      'Maker pages checked for live subtitle and speech translation apps: [AudioScript](https://audioscript.looplooptech.com), [Tomoru](https://tomoru.acane.dev), [Sokuji](https://github.com/kizuna-ai-lab/sokuji).',
      'Maker pages checked for clip and short-video makers: [AutoClip](https://autoclip.tv), [Cutawan](https://cutawan.xyz), [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo), [AI Short Video Factory](https://short-video-factory.yils.blog).',
      'Maker pages checked for video editors and downloaders with subtitle features: [BaoCut](https://baocut.com), [OpenChatCut](https://openchatcut.com), [Rescript](https://getrescript.com), [VidBee](https://vidbee.org).',
      'Documentation checked: [Subtitle Edit speech-to-text](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/speech-to-text.md) and [auto-translate](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/auto-translate.md).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local Subtitle and Dubbing Apps for Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac): a separate list with its own picks for one device.',
      '[Best Local Subtitle and Dubbing Apps for Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows): a separate list with its own picks for one device.',
      '[Best Open-Source Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps-open-source): a separate list with its own picks by licence.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the umbrella guide that compares image, video, vision and OCR tools by attribute; this guide sorts every app with the subtitles and dubbing tag into kinds, with where the work runs, outputs and dubbing as the axes.',
      '[Local AI Speech-to-Text Apps Compared](/power-local-llm/local-ai-speech-to-text-apps-compared): the same kind of comparison for transcription apps, the recognition step behind most subtitle apps.',
      '[Local AI Translation Apps Compared](/power-local-llm/local-ai-translation-apps-compared): the same kind of comparison for translation apps, the translation step.',
      '[Local AI Video Editing Apps Compared](/power-local-llm/local-ai-video-editing-compared): the comparison for video editors; several apps carry both tags, and this guide looks at the subtitle and dubbing side.',
      '[Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps) and [Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps): the picks lists for the voice side of dubbing.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Subtitles', 'Dubbing', 'Speech recognition'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-subtitles-dubbing-compared',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-subtitle-dubbing-apps',
  roundup: { cats: ['subtitles-dubbing'], columns: ['interfaces'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
