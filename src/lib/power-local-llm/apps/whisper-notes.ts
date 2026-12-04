// Local AI App Directory — Whisper Notes (layer: stt)
// Added 2026-10-17 on Hans's request (whispernotes.app, utm_source=localhosted.com).
// Verified 2026-10-17 against: whispernotes.app (platforms, pricing, features, privacy statement), the App Store listing
// (id6447090616 — seller SmashMelon LLC, $7.99, v1.8.8, iOS 18+/macOS 14+), and whispernotes.app/changelog (Mac DMG v1.6.3, 6 Oct 2026).
// Not taken at face value: the site names no maker, so none is asserted beyond the App Store seller; the page lists an "Android Version"
// link that contradicts its own FAQ ("no Android version"), so Android is NOT listed; no source repository exists (closed source;
// only the Whisper/Parakeet models it runs are open). Dedicated PromptQuorum review added 2026-10-18 (whisper-notes-review).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'whisper-notes',
  name: 'Whisper Notes',
  categories: ['speech-to-text'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // transcription runs on-device (works in airplane mode); models download once inside the app
  platforms: ['ios', 'mac'], // iPhone 12+/iPad on iOS 18+, Apple-silicon Mac on macOS 14+; no Intel Mac, Windows or Android per the FAQ
  worksWith: ['Whisper', 'Parakeet'], // open-source Whisper models plus Parakeet V3 on the Apple Neural Engine
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'paid', // $7.99 one-time on the App Store (iPhone/iPad + Mac App Store); Mac DMG free up to 5,000 words/week, $14 one-time full version
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // Apple silicon / iPhone 12+ required (Neural Engine); no RAM figure stated
  stars: null,
  addedDate: '2026-10-17',
  status: 'listed',
  uses: ['audio'],
  url: 'whispernotes.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/app/id6447090616',
    web: 'https://whispernotes.app',
  },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6447090616 (iPhone/iPad/Mac) and a signed Mac DMG at whispernotes.app, checked 2026-10-17',
  tagline: {
    en: 'Offline speech-to-text for iPhone, iPad and Apple-silicon Mac, with speaker labels and no cloud',
    de: 'Offline-Spracherkennung für iPhone, iPad und Apple-Silicon-Macs, mit Sprecherzuordnung und ohne Cloud',
    fr: 'Reconnaissance vocale hors ligne pour iPhone, iPad et Mac Apple silicon, avec étiquettes de locuteurs et sans cloud',
    ja: 'iPhone・iPad・Apple siliconのMacで使える、話者ラベル付きでクラウド不要のオフライン文字起こし',
    zh: '适用于 iPhone、iPad 和 Apple 芯片 Mac 的离线语音转文字,支持说话人标注,无需云端',
    es: 'Voz a texto sin conexión para iPhone, iPad y Mac con Apple silicon, con etiquetas de hablante y sin nube',
    pt: 'Transcrição de voz offline para iPhone, iPad e Mac com Apple silicon, com identificação de falantes e sem nuvem',
    ar: 'تحويل الكلام إلى نص دون اتصال لأجهزة iPhone وiPad وأجهزة Mac بمعالج Apple silicon، مع تمييز المتحدثين ودون سحابة',
    ko: 'iPhone, iPad, Apple 실리콘 Mac용 오프라인 음성 인식. 화자 구분 지원, 클라우드 불필요',
  },
  // Comparison attributes: each value taken from whispernotes.app on 2026-10-17; a missing key = not stated, never false.
  // The site claims 100+ languages while the App Store lists English + 36 others, so the conservative 36+1 is not asserted; `languages` is left unset.
  compare: { speakerLabels: true, cpuUsable: false },
  reviewSlug: 'whisper-notes-review', // dedicated PromptQuorum review
  pqReview: {
    date: '2026-10-18', // iOS/iPadOS 1.8.8 per the App Store lookup API (released 2026-09-18); Mac direct-download DMG is 1.6.3 (2026-10-06)
    version: '1.8.8',
    versionSourceUrl: 'https://apps.apple.com/us/app/whisper-notes-speech-to-text/id6447090616',
  },
  lastVerifiedDate: '2026-12-02',
  lastUpstreamUpdate: '2026-11-20', // iOS 1.9.6 per the App Store lookup API (currentVersionReleaseDate 2026-11-20), read 2026-12-02; Mac DMG v1.6.9 on 19 Nov per whispernotes.app/changelog
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/whisper-notes-speech-to-text/id6447090616',
  // Maker round 2026-12-02: Ke (maker, by email) said the review's "no live transcription" was out of date (iPhone 1.9.4, 6 Nov 2026: live text in
  // English + 24 other European languages; Mac meeting recorder shows a live transcript). Confirmed against the App Store description (1.9.6) and the
  // Mac changelog (1.6.6, 3 Nov: live transcript panel for meetings). Review corrected in all 9 locales; prices confirmed unchanged by the maker.
  // Badge set on the owner's explicit instruction (2026-12-02): the maker read the review closely (table, FAQ, verdict) and confirmed the prices.
  // Maker round 2026-12-04: Ke sent a founder comment (why, what is different, models, plans) after the 12-02 update; added verbatim as `founder` + the review's From the Maker
  // section in 9 locales. Apple Watch and the on-device claims match whispernotes.app. Date bumped per the founder re-review rule.
  founderReviewedDate: '2026-12-04',
  founderReviewDates: ['2026-12-02', '2026-12-04'],
  founder: {
    who: {
      en: 'Ke, founder of Whisper Notes',
      de: 'Ke, Gründer von Whisper Notes',
      fr: 'Ke, fondateur de Whisper Notes',
      ja: 'Whisper Notes創業者 Ke',
      zh: 'Whisper Notes创始人 Ke',
      es: 'Ke, fundador de Whisper Notes',
      pt: 'Ke, fundador do Whisper Notes',
      ar: 'Ke، مؤسس Whisper Notes',
      ko: 'Whisper Notes 창업자 Ke',
    },
    providedDate: '2026-12-04',
    why: {
      en: 'I wanted to talk instead of type, without my voice leaving my phone. Once speech models got good enough to run on an iPhone, I built the app I wanted for myself.',
      de: 'Ich wollte sprechen statt tippen, ohne dass meine Stimme mein Telefon verlässt. Als Sprachmodelle gut genug wurden, um auf einem iPhone zu laufen, habe ich die App gebaut, die ich selbst haben wollte.',
      fr: 'Je voulais parler au lieu de taper, sans que ma voix quitte mon téléphone. Quand les modèles de reconnaissance vocale sont devenus assez bons pour tourner sur un iPhone, j\'ai créé l\'application que je voulais pour moi.',
      ja: 'タイプする代わりに話したい、しかも自分の声をスマートフォンの外に出したくない。音声認識モデルがiPhone上で動かせるほど優れてきたので、自分が欲しかったアプリを作りました。',
      zh: '我想用说话代替打字，同时不让我的声音离开手机。当语音模型好到可以在iPhone上运行时，我就做出了自己想要的应用。',
      es: 'Quería hablar en lugar de escribir, sin que mi voz saliera de mi teléfono. Cuando los modelos de voz fueron lo bastante buenos para funcionar en un iPhone, creé la app que quería para mí.',
      pt: 'Eu queria falar em vez de digitar, sem que minha voz saísse do meu celular. Quando os modelos de voz ficaram bons o bastante para rodar em um iPhone, criei o app que eu queria para mim.',
      ar: 'أردتُ أن أتحدث بدل أن أكتب، دون أن يغادر صوتي هاتفي. وعندما أصبحت نماذج الكلام جيدة بما يكفي لتعمل على iPhone، بنيتُ التطبيق الذي أردته لنفسي.',
      ko: '타이핑 대신 말하고 싶었고, 제 목소리가 휴대폰 밖으로 나가는 것은 원하지 않았습니다. 음성 모델이 iPhone에서 돌아갈 만큼 좋아지자, 제가 원하던 앱을 직접 만들었습니다.',
    },
    best: {
      en: 'It uses different speech models for different languages: Parakeet for 25 European languages, and Whisper and SenseVoice for many others, including Chinese and Japanese.',
      de: 'Für verschiedene Sprachen kommen verschiedene Sprachmodelle zum Einsatz: Parakeet für 25 europäische Sprachen sowie Whisper und SenseVoice für viele weitere, darunter Chinesisch und Japanisch.',
      fr: 'Elle utilise des modèles vocaux différents selon les langues : Parakeet pour 25 langues européennes, et Whisper et SenseVoice pour de nombreuses autres, dont le chinois et le japonais.',
      ja: '言語ごとに異なる音声認識モデルを使い分けます。ヨーロッパの25言語にはParakeet、中国語や日本語を含む他の多くの言語にはWhisperとSenseVoiceを使います。',
      zh: '它会针对不同语言使用不同的语音模型：Parakeet用于25种欧洲语言，Whisper和SenseVoice用于包括中文和日语在内的许多其他语言。',
      es: 'Usa modelos de voz distintos según el idioma: Parakeet para 25 idiomas europeos, y Whisper y SenseVoice para muchos otros, incluidos el chino y el japonés.',
      pt: 'Ele usa modelos de voz diferentes para cada idioma: Parakeet para 25 idiomas europeus, e Whisper e SenseVoice para muitos outros, incluindo chinês e japonês.',
      ar: 'يستخدم نماذج كلام مختلفة للغات مختلفة: Parakeet لـ 25 لغة أوروبية، وWhisper وSenseVoice للعديد من اللغات الأخرى، ومنها الصينية واليابانية.',
      ko: '언어마다 다른 음성 모델을 사용합니다. 유럽 25개 언어에는 Parakeet을, 중국어와 일본어를 포함한 다른 많은 언어에는 Whisper와 SenseVoice를 사용합니다.',
    },
    fullQuote: {
      en: [
        'I wanted to talk instead of type, without my voice leaving my phone. Once speech models got good enough to run on an iPhone, I built the app I wanted for myself.',
        'Everything happens on the device: recording, transcription and telling speakers apart. There\'s no account, and nothing gets uploaded. It\'s a one-time purchase with no subscription. It works on iPhone, Mac and Apple Watch. On the iPhone a voice keyboard lets you dictate into any app; on the Mac you hold Fn in any app and speak.',
        'It uses different speech models for different languages: Parakeet for 25 European languages, and Whisper and SenseVoice for many others, including Chinese and Japanese.',
        'Plans: keep making it faster and more reliable, and keep it all on the device.',
      ],
      de: [
        'Ich wollte sprechen statt tippen, ohne dass meine Stimme mein Telefon verlässt. Als Sprachmodelle gut genug wurden, um auf einem iPhone zu laufen, habe ich die App gebaut, die ich selbst haben wollte.',
        'Alles geschieht auf dem Gerät: Aufnahme, Transkription und die Unterscheidung der Sprecher. Es gibt kein Konto, und nichts wird hochgeladen. Es ist ein Einmalkauf ohne Abo. Die App läuft auf iPhone, Mac und Apple Watch. Auf dem iPhone kann man über eine Sprachtastatur in jede App diktieren; auf dem Mac hält man in jeder App die Fn-Taste gedrückt und spricht.',
        'Für verschiedene Sprachen kommen verschiedene Sprachmodelle zum Einsatz: Parakeet für 25 europäische Sprachen sowie Whisper und SenseVoice für viele weitere, darunter Chinesisch und Japanisch.',
        'Pläne: Die App weiter schneller und zuverlässiger machen und alles auf dem Gerät behalten.',
      ],
      fr: [
        'Je voulais parler au lieu de taper, sans que ma voix quitte mon téléphone. Quand les modèles de reconnaissance vocale sont devenus assez bons pour tourner sur un iPhone, j\'ai créé l\'application que je voulais pour moi.',
        'Tout se passe sur l\'appareil : l\'enregistrement, la transcription et la distinction des locuteurs. Il n\'y a pas de compte et rien n\'est envoyé. C\'est un achat unique, sans abonnement. L\'application fonctionne sur iPhone, Mac et Apple Watch. Sur l\'iPhone, un clavier vocal permet de dicter dans n\'importe quelle app ; sur le Mac, on maintient Fn dans n\'importe quelle app et on parle.',
        'Elle utilise des modèles vocaux différents selon les langues : Parakeet pour 25 langues européennes, et Whisper et SenseVoice pour de nombreuses autres, dont le chinois et le japonais.',
        'Projets : continuer à la rendre plus rapide et plus fiable, et tout garder sur l\'appareil.',
      ],
      ja: [
        'タイプする代わりに話したい、しかも自分の声をスマートフォンの外に出したくない。音声認識モデルがiPhone上で動かせるほど優れてきたので、自分が欲しかったアプリを作りました。',
        '録音、文字起こし、話者の区別まで、すべてデバイス上で行われます。アカウントは不要で、何もアップロードされません。買い切りで、サブスクリプションはありません。iPhone、Mac、Apple Watchで使えます。iPhoneでは音声キーボードを使ってどのアプリにも音声入力でき、MacではどのアプリでもFnキーを押しながら話せます。',
        '言語ごとに異なる音声認識モデルを使い分けます。ヨーロッパの25言語にはParakeet、中国語や日本語を含む他の多くの言語にはWhisperとSenseVoiceを使います。',
        '今後の予定：さらに高速で信頼性の高いアプリにし続け、すべてをデバイス上に保つことです。',
      ],
      zh: [
        '我想用说话代替打字，同时不让我的声音离开手机。当语音模型好到可以在iPhone上运行时，我就做出了自己想要的应用。',
        '一切都在设备上完成：录音、转写和区分说话人。没有账号，也不会上传任何内容。它是一次性买断，没有订阅。可在iPhone、Mac和Apple Watch上使用。在iPhone上，语音键盘可以让你向任何应用听写；在Mac上，在任何应用中按住Fn键说话即可。',
        '它会针对不同语言使用不同的语音模型：Parakeet用于25种欧洲语言，Whisper和SenseVoice用于包括中文和日语在内的许多其他语言。',
        '计划：继续让它更快、更可靠，并且一切都保留在设备上。',
      ],
      es: [
        'Quería hablar en lugar de escribir, sin que mi voz saliera de mi teléfono. Cuando los modelos de voz fueron lo bastante buenos para funcionar en un iPhone, creé la app que quería para mí.',
        'Todo ocurre en el dispositivo: la grabación, la transcripción y la distinción de los hablantes. No hay cuenta y no se sube nada. Es una compra única, sin suscripción. Funciona en iPhone, Mac y Apple Watch. En el iPhone, un teclado de voz permite dictar en cualquier app; en el Mac, se mantiene pulsada la tecla Fn en cualquier app y se habla.',
        'Usa modelos de voz distintos según el idioma: Parakeet para 25 idiomas europeos, y Whisper y SenseVoice para muchos otros, incluidos el chino y el japonés.',
        'Planes: seguir haciéndola más rápida y fiable, y mantenerlo todo en el dispositivo.',
      ],
      pt: [
        'Eu queria falar em vez de digitar, sem que minha voz saísse do meu celular. Quando os modelos de voz ficaram bons o bastante para rodar em um iPhone, criei o app que eu queria para mim.',
        'Tudo acontece no dispositivo: a gravação, a transcrição e a identificação dos falantes. Não há conta e nada é enviado. É uma compra única, sem assinatura. Funciona no iPhone, no Mac e no Apple Watch. No iPhone, um teclado de voz permite ditar em qualquer app; no Mac, você segura a tecla Fn em qualquer app e fala.',
        'Ele usa modelos de voz diferentes para cada idioma: Parakeet para 25 idiomas europeus, e Whisper e SenseVoice para muitos outros, incluindo chinês e japonês.',
        'Planos: continuar deixando o app mais rápido e confiável, e manter tudo no dispositivo.',
      ],
      ar: [
        'أردتُ أن أتحدث بدل أن أكتب، دون أن يغادر صوتي هاتفي. وعندما أصبحت نماذج الكلام جيدة بما يكفي لتعمل على iPhone، بنيتُ التطبيق الذي أردته لنفسي.',
        'كل شيء يحدث على الجهاز: التسجيل والتفريغ النصي والتمييز بين المتحدثين. لا يوجد حساب، ولا يُرفع أي شيء. وهو شراء لمرة واحدة دون اشتراك. ويعمل على iPhone وMac وApple Watch. وعلى iPhone تتيح لوحة مفاتيح صوتية الإملاء في أي تطبيق؛ وعلى Mac تضغط مع الاستمرار على مفتاح Fn في أي تطبيق وتتحدث.',
        'يستخدم نماذج كلام مختلفة للغات مختلفة: Parakeet لـ 25 لغة أوروبية، وWhisper وSenseVoice للعديد من اللغات الأخرى، ومنها الصينية واليابانية.',
        'الخطط: مواصلة جعله أسرع وأكثر موثوقية، وإبقاء كل شيء على الجهاز.',
      ],
      ko: [
        '타이핑 대신 말하고 싶었고, 제 목소리가 휴대폰 밖으로 나가는 것은 원하지 않았습니다. 음성 모델이 iPhone에서 돌아갈 만큼 좋아지자, 제가 원하던 앱을 직접 만들었습니다.',
        '녹음, 문자 변환, 화자 구분까지 모든 것이 기기에서 이루어집니다. 계정이 없고 아무것도 업로드되지 않습니다. 구독 없는 1회 구매입니다. iPhone, Mac, Apple Watch에서 사용할 수 있습니다. iPhone에서는 음성 키보드로 어떤 앱에든 받아쓰기를 할 수 있고, Mac에서는 어떤 앱에서든 Fn 키를 누른 채 말하면 됩니다.',
        '언어마다 다른 음성 모델을 사용합니다. 유럽 25개 언어에는 Parakeet을, 중국어와 일본어를 포함한 다른 많은 언어에는 Whisper와 SenseVoice를 사용합니다.',
        '계획: 앱을 계속 더 빠르고 안정적으로 만들고, 모든 것을 기기에서 처리하는 방식을 유지하는 것입니다.',
      ],
    },
  },
}
