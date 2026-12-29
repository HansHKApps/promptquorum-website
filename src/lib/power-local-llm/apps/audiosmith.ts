// Local AI App Directory — AudioSmith (layer: native macOS app for Apple silicon; speech, voice-cloning, dubbing, transcription and music models run on the Mac through MLX).
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: audiosmith-review. 2026-12-24: maker reply (York, ActNow) applied, maker comment added, founder-reviewed (owner instruction).
// Sources read 2026-12-22: actnow.dev/audiosmith (maker site), actnow.dev/audiosmith/changelog (0.5.4, Dec 20, 2026, stable), actnow.dev/download/audiosmith,
// actnow.dev/legal/privacy (last updated 2026-12-18), /legal/terms (2026-11-17), /legal/refunds, /press, github.com/hehehai/AudioSmith (README, GitHub API: licence AGPL-3.0,
// last push 2026-12-20, commit "release: 0.5.4", Releases list = prereleases only, latest v0.5.0-beta.7 of 2026-12-13 with DMG).
// WHAT: an open-source Mac voice studio (text to speech, voice design and cloning, stories, audiobooks, dubbing, transcription with speakers, dictation, voice isolation,
//   music generation) with a local MCP server and a local OpenAI-compatible API on 127.0.0.1:3901.
// LOCALITY = local: README and maker site say speech is made and recognised on the Mac, "the engine never connects to the network", works offline once models are downloaded.
//   Optional opt-in network paths: cloud writing/translation providers (DeepL, Google, Microsoft, cloud model) "only if you set one up", Twilio calls feature, link downloads (yt-dlp), daily update check.
// LICENCE: AGPL-3.0 for the app (versions up to 0.4.0-beta.1 were Apache-2.0). Model weights keep their own licences (OmniVoice CC BY-NC 4.0, non-commercial; others Apache-2.0 / MIT, Sortformer NVIDIA Open Model License, ACE Music Flash Community License).
// PRICE: free (maker site: "Free and open source (AGPL-3.0)"); the maker's other apps (Inboxly, Pik, Dicta) are paid, AudioSmith is not.
// VERSION: 0.5.4 stable (maker changelog 2026-12-20; GitHub release entry 2026-12-23, DMG attached). 0.5.0 (2026-12-16) was the first stable release (README, maker).
// HQ FLAG: NOT set. The terms and refund policy name "ActionNow, LLC, the company behind ActNow"; no page read (privacy, terms, refunds, press, footer) gives an address, country or governing law.
// Stale warning is OFF (last upstream update 2026-12-25: README commit, GitHub API 2026-12-28; newest release v0.5.4 of 2026-12-23).
// 2026-12-28: second founder round (York, ActNow, via the owner): the maker thanked for the review and sent no corrections for this page; review's fromTheMaker note records the round; founderReviewDates [2026-12-24, 2026-12-28].
// compare (text-to-speech segment, verified 2026-12-22 against README and maker site): voiceCloning true ("clones and designs voices"); apiServer true (OpenAI-compatible API on 127.0.0.1:3901/v1).
// Not set on purpose: languages (many models with different language sets; no single count), streaming (README: /ws/tts streams speech and one model streams, but not stated for the app as a whole), cpuUsable (Apple silicon GPU/MLX only).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'audiosmith',
  name: 'AudioSmith',
  categories: ['text-to-speech', 'voice-cloning', 'subtitles-dubbing', 'speech-to-text', 'music-audio'],
  interfaces: ['desktop'], // native macOS app (Go UI with a Swift/MLX engine); also exposes a local MCP server and an OpenAI-compatible local API
  locality: 'local', // the maker says speech is made and recognised on the Mac and the engine never connects to the network; cloud translation/writing providers and phone calls are opt-in
  platforms: ['mac'], // macOS 15 or later, Apple silicon (M1 or later) only
  worksWith: ['MLX', 'Qwen3-TTS', 'Qwen3-ASR', 'Kokoro', 'Chatterbox Turbo', 'Whisper', 'ACE-Step', 'Ollama', 'MCP', 'OpenAI-compatible API'],
  engine: 'builtin', // the app ships its own inference engine (Swift helper on mlx-audio-swift); models are downloaded in-app
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: false, variesByModel: true }, // README: 8 GB runs the Fast pack, 16 GB recommended, 24 GB for the Quality pack; Apple silicon unified memory
  stars: 293, // github.com/hehehai/AudioSmith, GitHub API 2026-12-24
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'actnow.dev/audiosmith',
  storeLinks: {
    web: 'https://actnow.dev/audiosmith',
    github: 'https://github.com/hehehai/AudioSmith',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'On 2026-12-22 actnow.dev/audiosmith offered a free download (the download page asks for a free ActNow account) and the README says the DMG can also be taken from GitHub Releases without an account; the latest GitHub release (v0.5.0-beta.7, a prerelease) ships AudioSmith-0.5.0-beta.7-arm64.dmg. README: "Releases are signed with a Developer ID, notarized by Apple"; a setup wizard then suggests a model pack (1.3 GB to 17 GB of models).',
  tagline: {
    en: 'Free open-source Mac voice studio that, according to its maker, runs text to speech, voice cloning, dubbing, transcription and music models on the Mac',
    de: 'Kostenloses quelloffenes Mac-Sprachstudio, das laut Entwickler Text-zu-Sprache, Stimmklonen, Synchronisation, Transkription und Musikmodelle auf dem Mac ausführt',
    fr: 'Studio vocal open source et gratuit pour Mac qui, selon son auteur, exécute synthèse vocale, clonage de voix, doublage, transcription et musique sur le Mac',
    ja: 'Mac用の無料オープンソース音声スタジオ。開発元によると、音声合成、声のクローン、吹き替え、文字起こし、音楽生成のモデルをMac上で実行します',
    zh: '免费开源的 Mac 语音工作室；据开发者介绍，文字转语音、声音克隆、配音、转写和音乐生成模型都在 Mac 本机运行',
    es: 'Estudio de voz gratuito y de código abierto para Mac que, según su autor, ejecuta en el Mac la voz sintética, la clonación de voz, el doblaje, la transcripción y la música',
    pt: 'Estúdio de voz gratuito e de código aberto para Mac que, segundo o autor, executa no Mac texto para voz, clonagem de voz, dublagem, transcrição e música',
    ar: 'استوديو صوتي مجاني ومفتوح المصدر لنظام Mac يشغّل، بحسب مطوّره، نماذج تحويل النص إلى كلام واستنساخ الصوت والدبلجة والتفريغ النصي وتوليد الموسيقى على الجهاز نفسه',
    ko: '개발자에 따르면 음성 합성, 음성 복제, 더빙, 받아쓰기, 음악 생성 모델을 Mac에서 직접 실행하는 무료 오픈소스 Mac 음성 스튜디오',
  },
  founderReviewedDate: '2026-12-28', // second round 2026-12-28 (maker re-reviewed, no corrections for this page; owner instruction); first round 2026-12-24: corrections + maker comment applied
  founderReviewDates: ['2026-12-24', '2026-12-28'],
  founder: {
    who: {
      en: "York, maker of AudioSmith (ActNow)",
      de: "York, Entwickler von AudioSmith (ActNow)",
      es: "York, desarrollador de AudioSmith (ActNow)",
      fr: "York, développeur d’AudioSmith (ActNow)",
      ja: "York氏、AudioSmith開発者（ActNow）",
      zh: "York，AudioSmith 开发者（ActNow）",
      pt: "York, desenvolvedor do AudioSmith (ActNow)",
      ar: "York، مطوّر AudioSmith ‏(ActNow)",
      ko: "York, AudioSmith 개발자(ActNow)",
    },
    providedDate: '2026-12-24',
    why: {
      en: "I built AudioSmith because I wanted voice work to run on my own Mac, without uploading recordings or paying per character.",
      de: "Ich habe AudioSmith gebaut, weil ich wollte, dass Sprachproduktion auf meinem eigenen Mac läuft, ohne Aufnahmen hochzuladen oder pro Zeichen zu bezahlen.",
      es: "Creé AudioSmith porque quería que el trabajo de voz se ejecutara en mi propio Mac, sin subir grabaciones ni pagar por carácter.",
      fr: "J’ai créé AudioSmith parce que je voulais que le travail vocal s’exécute sur mon propre Mac, sans envoyer d’enregistrements ni payer au caractère.",
      ja: "AudioSmithを作ったのは、録音をアップロードしたり文字数ごとに料金を払ったりせずに、音声の作業を自分のMacで実行したかったからです。",
      zh: "我开发 AudioSmith，是因为我希望语音工作能在自己的 Mac 上完成，不用上传录音，也不用按字符付费。",
      pt: "Criei o AudioSmith porque queria que o trabalho de voz rodasse no meu próprio Mac, sem enviar gravações nem pagar por caractere.",
      ar: "بنيتُ AudioSmith لأنني أردت أن يعمل الإنتاج الصوتي على جهاز Mac الخاص بي، دون رفع التسجيلات أو الدفع مقابل كل حرف.",
      ko: "AudioSmith를 만든 이유는 녹음을 업로드하거나 글자 수만큼 비용을 내지 않고 제 Mac에서 음성 작업을 하고 싶었기 때문입니다.",
    },
    best: {
      en: "What it does best is take a whole job from start to finish: a book becomes an M4B with chapters, or a video is dubbed in each speaker's own cloned voice.",
      de: "Am besten ist es darin, eine ganze Aufgabe von Anfang bis Ende zu erledigen: Aus einem Buch wird ein M4B mit Kapiteln, oder ein Video wird mit der geklonten Stimme jeder sprechenden Person synchronisiert.",
      es: "Lo que mejor hace es completar un trabajo de principio a fin: un libro se convierte en un M4B con capítulos, o un vídeo se dobla con la voz clonada de cada hablante.",
      fr: "Ce qu’il fait le mieux, c’est mener un travail complet du début à la fin : un livre devient un M4B avec chapitres, ou une vidéo est doublée avec la voix clonée de chaque intervenant.",
      ja: "いちばん得意なのは、ひとつの仕事を最初から最後まで仕上げることです。",
      zh: "它最擅长的是把一整项工作从头做到尾：一本书变成带章节的 M4B，或者一段视频用每位说话人自己的克隆声音完成配音。",
      pt: "O que ele faz melhor é levar um trabalho inteiro do começo ao fim: um livro vira um M4B com capítulos, ou um vídeo é dublado com a voz clonada de cada falante.",
      ar: "وأفضل ما يفعله هو إنجاز المهمة كاملة من البداية إلى النهاية: يتحول الكتاب إلى ملف M4B بفصول، أو يُدبلَج الفيديو بالصوت المستنسخ لكل متحدث.",
      ko: "가장 잘하는 일은 작업 하나를 처음부터 끝까지 마치는 것입니다.",
    },
    pullQuote: {
      en: "I built AudioSmith because I wanted voice work to run on my own Mac, without uploading recordings or paying per character.",
      de: "Ich habe AudioSmith gebaut, weil ich wollte, dass Sprachproduktion auf meinem eigenen Mac läuft, ohne Aufnahmen hochzuladen oder pro Zeichen zu bezahlen.",
      es: "Creé AudioSmith porque quería que el trabajo de voz se ejecutara en mi propio Mac, sin subir grabaciones ni pagar por carácter.",
      fr: "J’ai créé AudioSmith parce que je voulais que le travail vocal s’exécute sur mon propre Mac, sans envoyer d’enregistrements ni payer au caractère.",
      ja: "AudioSmithを作ったのは、録音をアップロードしたり文字数ごとに料金を払ったりせずに、音声の作業を自分のMacで実行したかったからです。",
      zh: "我开发 AudioSmith，是因为我希望语音工作能在自己的 Mac 上完成，不用上传录音，也不用按字符付费。",
      pt: "Criei o AudioSmith porque queria que o trabalho de voz rodasse no meu próprio Mac, sem enviar gravações nem pagar por caractere.",
      ar: "بنيتُ AudioSmith لأنني أردت أن يعمل الإنتاج الصوتي على جهاز Mac الخاص بي، دون رفع التسجيلات أو الدفع مقابل كل حرف.",
      ko: "AudioSmith를 만든 이유는 녹음을 업로드하거나 글자 수만큼 비용을 내지 않고 제 Mac에서 음성 작업을 하고 싶었기 때문입니다.",
    },
    fullQuote: {
      en: ["I built AudioSmith because I wanted voice work to run on my own Mac, without uploading recordings or paying per character. It is for podcasters, audiobook authors and video makers, and for developers who need speech on localhost. What it does best is take a whole job from start to finish: a book becomes an M4B with chapters, or a video is dubbed in each speaker's own cloned voice. It is free and open source, and I keep working on speed and on more natural voices.", "AudioSmith puts text to speech, voice cloning, transcription and dubbing in one Mac app, using open models that run locally. It is free and open source under AGPL-3.0, so anyone can read how it works."],
      de: ["Ich habe AudioSmith gebaut, weil ich wollte, dass Sprachproduktion auf meinem eigenen Mac läuft, ohne Aufnahmen hochzuladen oder pro Zeichen zu bezahlen. Es ist für Podcaster, Hörbuchautoren und Videomacher gedacht und für Entwickler, die Sprachfunktionen auf localhost brauchen. Am besten ist es darin, eine ganze Aufgabe von Anfang bis Ende zu erledigen: Aus einem Buch wird ein M4B mit Kapiteln, oder ein Video wird mit der geklonten Stimme jeder sprechenden Person synchronisiert. Es ist kostenlos und quelloffen, und ich arbeite weiter an der Geschwindigkeit und an natürlicheren Stimmen.", "AudioSmith vereint Text-to-Speech, Stimmklonen, Transkription und Synchronisation in einer Mac-App und nutzt dafür offene Modelle, die lokal laufen. Es ist kostenlos und Open Source unter AGPL-3.0, sodass jeder nachlesen kann, wie es funktioniert."],
      es: ["Creé AudioSmith porque quería que el trabajo de voz se ejecutara en mi propio Mac, sin subir grabaciones ni pagar por carácter. Es para podcasters, autores de audiolibros y creadores de vídeo, y para desarrolladores que necesitan voz en localhost. Lo que mejor hace es completar un trabajo de principio a fin: un libro se convierte en un M4B con capítulos, o un vídeo se dobla con la voz clonada de cada hablante. Es gratuito y de código abierto, y sigo trabajando en la velocidad y en voces más naturales.", "AudioSmith reúne texto a voz, clonación de voz, transcripción y doblaje en una sola app para Mac, con modelos abiertos que se ejecutan en local. Es gratuito y de código abierto bajo AGPL-3.0, así que cualquiera puede ver cómo funciona."],
      fr: ["J’ai créé AudioSmith parce que je voulais que le travail vocal s’exécute sur mon propre Mac, sans envoyer d’enregistrements ni payer au caractère. Il s’adresse aux podcasteurs, aux auteurs de livres audio et aux vidéastes, ainsi qu’aux développeurs qui ont besoin de la voix sur localhost. Ce qu’il fait le mieux, c’est mener un travail complet du début à la fin : un livre devient un M4B avec chapitres, ou une vidéo est doublée avec la voix clonée de chaque intervenant. Il est gratuit et open source, et je continue à travailler sur la vitesse et sur des voix plus naturelles.", "AudioSmith réunit synthèse vocale, clonage de voix, transcription et doublage dans une seule appli Mac, avec des modèles ouverts qui s’exécutent en local. Il est gratuit et open source sous licence AGPL-3.0 : chacun peut donc lire son fonctionnement."],
      ja: ["AudioSmithを作ったのは、録音をアップロードしたり文字数ごとに料金を払ったりせずに、音声の作業を自分のMacで実行したかったからです。ポッドキャスター、オーディオブックの著者、動画制作者、そしてlocalhostで音声機能を必要とする開発者に向けたアプリです。いちばん得意なのは、ひとつの仕事を最初から最後まで仕上げることです。本は章付きのM4Bになり、動画は話者それぞれのクローン音声で吹き替えられます。無料のオープンソースで、速度の向上とより自然な声のための開発を続けています。", "AudioSmithは、音声合成、音声クローン、文字起こし、吹き替えを1つのMacアプリにまとめ、ローカルで動作するオープンモデルを使います。AGPL-3.0の無料オープンソースなので、誰でも仕組みを確認できます。"],
      zh: ["我开发 AudioSmith，是因为我希望语音工作能在自己的 Mac 上完成，不用上传录音，也不用按字符付费。它面向播客创作者、有声书作者和视频制作者，也面向需要在 localhost 上使用语音功能的开发者。它最擅长的是把一整项工作从头做到尾：一本书变成带章节的 M4B，或者一段视频用每位说话人自己的克隆声音完成配音。它免费且开源，我也在持续改进速度，让声音更自然。", "AudioSmith 把文字转语音、声音克隆、转写和配音集成在一个 Mac 应用里，使用在本地运行的开放模型。它在 AGPL-3.0 下免费开源，任何人都可以查看其工作原理。"],
      pt: ["Criei o AudioSmith porque queria que o trabalho de voz rodasse no meu próprio Mac, sem enviar gravações nem pagar por caractere. Ele é para podcasters, autores de audiolivros e criadores de vídeo, e para desenvolvedores que precisam de voz em localhost. O que ele faz melhor é levar um trabalho inteiro do começo ao fim: um livro vira um M4B com capítulos, ou um vídeo é dublado com a voz clonada de cada falante. É gratuito e de código aberto, e continuo trabalhando na velocidade e em vozes mais naturais.", "O AudioSmith reúne texto para fala, clonagem de voz, transcrição e dublagem em um único app para Mac, usando modelos abertos que rodam localmente. É gratuito e de código aberto sob a AGPL-3.0, então qualquer pessoa pode ver como funciona."],
      ar: ["بنيتُ AudioSmith لأنني أردت أن يعمل الإنتاج الصوتي على جهاز Mac الخاص بي، دون رفع التسجيلات أو الدفع مقابل كل حرف. وهو موجّه لصانعي البودكاست ومؤلفي الكتب الصوتية ومنتجي الفيديو، وللمطورين الذين يحتاجون إلى خدمات الكلام على localhost. وأفضل ما يفعله هو إنجاز المهمة كاملة من البداية إلى النهاية: يتحول الكتاب إلى ملف M4B بفصول، أو يُدبلَج الفيديو بالصوت المستنسخ لكل متحدث. وهو مجاني ومفتوح المصدر، وأواصل العمل على السرعة وعلى أصوات أكثر طبيعية.", "يجمع AudioSmith تحويل النص إلى كلام واستنساخ الصوت والتفريغ النصي والدبلجة في تطبيق واحد لجهاز Mac، باستخدام نماذج مفتوحة تعمل محليًا. وهو مجاني ومفتوح المصدر بموجب رخصة AGPL-3.0، ليتمكن أي شخص من الاطلاع على طريقة عمله."],
      ko: ["AudioSmith를 만든 이유는 녹음을 업로드하거나 글자 수만큼 비용을 내지 않고 제 Mac에서 음성 작업을 하고 싶었기 때문입니다. 팟캐스터, 오디오북 저자, 영상 제작자, 그리고 localhost에서 음성 기능이 필요한 개발자를 위한 앱입니다. 가장 잘하는 일은 작업 하나를 처음부터 끝까지 마치는 것입니다. 책은 챕터가 있는 M4B가 되고, 영상은 화자마다 복제한 본인의 목소리로 더빙됩니다. 무료 오픈소스이며, 속도와 더 자연스러운 목소리를 위해 계속 작업하고 있습니다.", "AudioSmith는 음성 합성, 음성 복제, 받아쓰기, 더빙을 하나의 Mac 앱에 담았으며 로컬에서 실행되는 오픈 모델을 사용합니다. AGPL-3.0 라이선스의 무료 오픈소스이므로 누구나 작동 방식을 직접 확인할 수 있습니다."],
    },
  },
  reviewSlug: 'audiosmith-review',
  pqReview: {
    date: '2026-12-29',
    version: '0.5.4',
    versionSourceUrl: 'https://actnow.dev/audiosmith/changelog',
  },
  // Comparison attributes (text-to-speech segment): each value read from the README and maker site on 2026-12-22; a missing key = not stated, never false.
  compare: { voiceCloning: true, apiServer: true, desktopApp: true, musicGeneration: true },
  lastVerifiedDate: '2026-12-29',
  lastUpstreamUpdate: '2026-12-25', // GitHub API 2026-12-29 (commits: newest still 2026-12-25) / 2026-12-28: last push/commit 2026-12-25 (README); newest release v0.5.4 published 2026-12-23T15:26:56Z; maker changelog dates 0.5.4 to 2026-12-20
  lastUpstreamUpdateSource: 'https://github.com/hehehai/AudioSmith/commits/main',
}
