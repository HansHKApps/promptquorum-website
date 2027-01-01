// Local AI App Directory — HeyNixi by Blackwood Research Inc. (layer: free voice assistant and dictation, Windows, Mac and Linux beta)
// Added 2026-12-28 after a maker email (Abrar Habib, Blackwood Research, Toronto) asking to be listed.
// 2026-12-30: maker replied to the review: facts match except two corrections (applied): heynixi.app DOES offer the Mac download (button 'Download for Mac' on a Mac; on Windows Download, then
// 'Need it for a Mac?'; the plain-text home page only mentioned Windows), and a licence agreement exists at heynixi.app/eula (app stays closed source). Maker also confirmed: daily check-in cannot be
// turned off, neither installer is signed. Maker notes added (founder record + fromTheMaker); founder-reviewed. EULA read 2026-12-30: governed by the laws of Ontario, Canada.
// Facts read 2026-12-28 from heynixi.app (home, privacy updated 2026-11-26, blog posts) and the GitHub releases of xbrxr03/heynixi-releases
// (v0.6.4 notes, assets). Not hands-on tested. Closed source per the maker's email; the repo only hosts release files.
// The Mac beta (.dmg, Apple silicon) is also in the v0.6.4 release assets and notes.
// Last upstream update: 2026-12-31 (GitHub release v0.7.0, adds Linux; read 2027-01-01) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'heynixi',
  name: 'HeyNixi',
  categories: ['dictation', 'speech-to-text', 'voice-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid', // speech recognition and the built-in AI run on the PC; the agent can optionally use an online brain the user picks
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['LM Studio', 'Ollama', 'ChatGPT', 'Claude'],
  engine: 'both',
  license: 'Proprietary (closed source)', // maker's email 2026-12-28; end-user licence agreement at https://heynixi.app/eula (read 2026-12-30)
  price: 'free', // "Nixi's dictation is free with no word limit"; no paid tier found (heynixi.app, 2026-12-28)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // heynixi.app: 8 GB memory recommended, about 4 GB free disk, graphics card optional (Windows); Mac: Apple silicon
  stars: null,
  addedDate: '2026-12-28',
  status: 'listed',
  uses: ['audio', 'chat'],
  url: 'heynixi.app',
  storeLinks: {
    web: 'https://heynixi.app',
    github: 'https://github.com/xbrxr03/heynixi-releases',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.7.0 assets heynixi-windows-setup.exe, heynixi-mac.dmg and heynixi-linux.deb (beta builds, Windows installer not code-signed); checked 2027-01-01',
  tagline: {
    en: 'Free voice assistant and dictation for Windows, Mac and Linux (beta); speech recognition runs on the computer, installer not code-signed',
    de: 'Kostenloser Sprachassistent mit Diktierfunktion für Windows, Mac und Linux (Beta); Spracherkennung läuft auf dem Rechner, Installer nicht signiert',
    fr: 'Assistant vocal et dictée gratuits pour Windows, Mac et Linux (bêta) ; la reconnaissance vocale tourne sur l’ordinateur, installeur non signé',
    es: 'Asistente de voz y dictado gratuito para Windows, Mac y Linux (beta); el reconocimiento de voz se ejecuta en el equipo, instalador sin firmar',
    pt: 'Assistente de voz e ditado gratuito para Windows, Mac e Linux (beta); o reconhecimento de voz roda no computador, instalador sem assinatura',
    ja: 'Windows・Mac・Linux向け無料の音声アシスタント兼音声入力（ベータ）。音声認識はPC上で動作、インストーラーは未署名',
    zh: '适用于 Windows、Mac 和 Linux（测试版）的免费语音助手与听写；语音识别在电脑上运行，安装程序未签名',
    ar: 'مساعد صوتي وإملاء مجاني لأنظمة Windows وMac وLinux (نسخة تجريبية)؛ يعمل التعرف على الكلام على الجهاز، والمثبّت غير موقّع',
    ko: 'Windows·Mac·Linux용 무료 음성 비서 및 받아쓰기(베타). 음성 인식은 컴퓨터에서 실행, 설치 파일은 서명되지 않음',
  },
  hqCountry: 'CA', // maker's own statement (email 2026-12-28: Blackwood Research, Scarborough, Ontario); the EULA names Ontario, Canada as governing law (read 2026-12-30)
  hqCountrySource: 'https://heynixi.app/eula', // governing law and courts: Ontario, Canada
  reviewSlug: 'heynixi-review',
  pqReview: { date: '2027-01-01', version: '0.7.0', versionSourceUrl: 'https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0' },
  founder: {
    who: {
      en: "Abrar Habib, maker of HeyNixi",
      de: "Abrar Habib, Entwickler von HeyNixi",
      fr: "Abrar Habib, créateur de HeyNixi",
      es: "Abrar Habib, creador de HeyNixi",
      pt: "Abrar Habib, criador do HeyNixi",
      ja: "HeyNixi開発者のAbrar Habib氏",
      zh: "HeyNixi 开发者 Abrar Habib",
      ar: "Abrar Habib، مطوّر HeyNixi",
      ko: "HeyNixi 개발자 Abrar Habib",
    },
    providedDate: '2026-12-30',
    why: {
      en: "I've been trying to build a real-life JARVIS since the start of 2026, one that runs fully on your own computer. Lots of people are making small AI models smarter. I wanted to build the face for them, something even my mom and dad can easily use.",
      de: "Seit Anfang 2026 versuche ich, einen echten JARVIS zu bauen, der vollständig auf dem eigenen Computer läuft. Viele Leute machen kleine KI-Modelle schlauer. Ich wollte das Gesicht dafür bauen, etwas, das sogar meine Eltern leicht benutzen können.",
      fr: "Depuis début 2026, j’essaie de construire un vrai JARVIS, qui tourne entièrement sur votre propre ordinateur. Beaucoup de gens rendent les petits modèles d’IA plus intelligents. Je voulais construire le visage de ces modèles, quelque chose que même ma mère et mon père peuvent utiliser facilement.",
      es: "Desde principios de 2026 intento construir un JARVIS de verdad, que funcione por completo en tu propio ordenador. Mucha gente está haciendo más inteligentes los modelos de IA pequeños. Yo quería construir la cara de esos modelos, algo que hasta mi madre y mi padre puedan usar con facilidad.",
      pt: "Desde o começo de 2026 tento construir um JARVIS de verdade, que rode totalmente no seu próprio computador. Muita gente está deixando os modelos de IA pequenos mais inteligentes. Eu queria construir a cara deles, algo que até minha mãe e meu pai consigam usar com facilidade.",
      ja: "私は2026年の初めから、完全に自分のコンピューター上で動く、現実の「JARVIS」を作ろうとしてきました。多くの人が小さなAIモデルを賢くしています。私は、そのモデルの「顔」となる、両親でも簡単に使えるものを作りたかったのです。",
      zh: "从2026年初开始，我一直想做一个现实版的 JARVIS，完全在你自己的电脑上运行。很多人在让小型 AI 模型变得更聪明，我想为它们做一个“门面”，让我的爸爸妈妈也能轻松使用。",
      ar: "أحاول منذ بداية 2026 أن أبني «جارفيس» حقيقيًا يعمل بالكامل على حاسوبك الخاص. يعمل كثيرون على جعل نماذج الذكاء الاصطناعي الصغيرة أذكى، وأردت أن أبني لها الواجهة، شيئًا يستطيع حتى أبي وأمي استخدامه بسهولة.",
      ko: "저는 2026년 초부터 내 컴퓨터에서 완전히 실행되는 현실판 자비스(JARVIS)를 만들려고 해 왔습니다. 많은 사람들이 작은 AI 모델을 더 똑똑하게 만들고 있습니다. 저는 그 모델들의 얼굴이 될, 부모님도 쉽게 쓸 수 있는 무언가를 만들고 싶었습니다.",
    },
    best: {
      en: "You talk, and it types for you, opens your apps and finds your files.",
      de: "Man spricht, und es tippt für einen, öffnet die Apps und findet die Dateien.",
      fr: "Vous parlez, et il tape à votre place, ouvre vos applications et retrouve vos fichiers.",
      es: "Hablas, y escribe por ti, abre tus apps y encuentra tus archivos.",
      pt: "Você fala, e ele digita por você, abre seus apps e encontra seus arquivos.",
      ja: "話しかけると、代わりに入力し、アプリを開き、ファイルを探してくれます。",
      zh: "你开口说，它替你打字、打开你的应用、查找你的文件。",
      ar: "تتكلم، فيكتب عنك، ويفتح تطبيقاتك، ويجد ملفاتك.",
      ko: "말하면 대신 입력해 주고, 앱을 열고, 파일을 찾아 줍니다.",
    },
    fullQuote: {
      en: [
        "“I've been trying to build a real-life JARVIS since the start of 2026, one that runs fully on your own computer. Lots of people are making small AI models smarter. I wanted to build the face for them, something even my mom and dad can easily use. So I built HeyNixi: you talk, and it types for you, opens your apps and finds your files. It took months of work, on my own. The first public version came out on October 18, and I've put out 13 so far. A lot of the fixes came from people telling me what broke.”",
        "“Next is version 0.7, with meeting notes, better control of your apps by voice, and a first Linux version. After that I want every button and setting to work by voice. For 1.0 I plan to have signed installers, and personalities and voices to choose from.”"
      ],
      de: [
        "„Seit Anfang 2026 versuche ich, einen echten JARVIS zu bauen, der vollständig auf dem eigenen Computer läuft. Viele Leute machen kleine KI-Modelle schlauer. Ich wollte das Gesicht dafür bauen, etwas, das sogar meine Eltern leicht benutzen können. Also habe ich HeyNixi gebaut: Man spricht, und es tippt für einen, öffnet die Apps und findet die Dateien. Es hat Monate Arbeit gekostet, allein. Die erste öffentliche Version erschien am 18. Oktober, und bisher habe ich 13 herausgebracht. Viele Korrekturen kamen von Leuten, die mir sagten, was kaputt war.“",
        "„Als Nächstes kommt Version 0.7 mit Meeting-Notizen, besserer Sprachsteuerung der Apps und einer ersten Linux-Version. Danach soll jede Schaltfläche und jede Einstellung per Sprache funktionieren. Für 1.0 plane ich signierte Installer sowie Persönlichkeiten und Stimmen zur Auswahl.“"
      ],
      fr: [
        "« Depuis début 2026, j’essaie de construire un vrai JARVIS, qui tourne entièrement sur votre propre ordinateur. Beaucoup de gens rendent les petits modèles d’IA plus intelligents. Je voulais construire le visage de ces modèles, quelque chose que même ma mère et mon père peuvent utiliser facilement. J’ai donc créé HeyNixi : vous parlez, et il tape à votre place, ouvre vos applications et retrouve vos fichiers. Cela a demandé des mois de travail, seul. La première version publique est sortie le 18 octobre, et j’en ai publié 13 jusqu’ici. Beaucoup de corrections viennent de personnes qui m’ont dit ce qui ne fonctionnait pas. »",
        "« La suite, c’est la version 0.7, avec des notes de réunion, un meilleur contrôle vocal de vos applications et une première version Linux. Ensuite, je veux que chaque bouton et chaque réglage fonctionne à la voix. Pour la 1.0, je prévois des installeurs signés, ainsi que des personnalités et des voix au choix. »"
      ],
      es: [
        "“Desde principios de 2026 intento construir un JARVIS de verdad, que funcione por completo en tu propio ordenador. Mucha gente está haciendo más inteligentes los modelos de IA pequeños. Yo quería construir la cara de esos modelos, algo que hasta mi madre y mi padre puedan usar con facilidad. Así que creé HeyNixi: hablas, y escribe por ti, abre tus apps y encuentra tus archivos. Me llevó meses de trabajo, yo solo. La primera versión pública salió el 18 de octubre y llevo publicadas 13. Muchas correcciones vinieron de personas que me contaron qué fallaba.”",
        "“Lo siguiente es la versión 0.7, con notas de reuniones, mejor control de tus apps por voz y una primera versión para Linux. Después quiero que cada botón y cada ajuste funcione por voz. Para la 1.0 planeo instaladores firmados y personalidades y voces para elegir.”"
      ],
      pt: [
        "“Desde o começo de 2026 tento construir um JARVIS de verdade, que rode totalmente no seu próprio computador. Muita gente está deixando os modelos de IA pequenos mais inteligentes. Eu queria construir a cara deles, algo que até minha mãe e meu pai consigam usar com facilidade. Então criei o HeyNixi: você fala, e ele digita por você, abre seus apps e encontra seus arquivos. Foram meses de trabalho, sozinho. A primeira versão pública saiu em 18 de outubro, e já lancei 13. Muitas correções vieram de pessoas que me contaram o que quebrou.”",
        "“A próxima é a versão 0.7, com notas de reunião, melhor controle dos seus apps por voz e uma primeira versão para Linux. Depois, quero que cada botão e cada configuração funcione por voz. Para a 1.0, planejo instaladores assinados e personalidades e vozes para escolher.”"
      ],
      ja: [
        "「私は2026年の初めから、完全に自分のコンピューター上で動く、現実の「JARVIS」を作ろうとしてきました。多くの人が小さなAIモデルを賢くしています。私は、そのモデルの「顔」となる、両親でも簡単に使えるものを作りたかったのです。 そうして作ったのがHeyNixiです。話しかけると、代わりに入力し、アプリを開き、ファイルを探してくれます。 何か月もかけて、一人で作りました。最初の公開バージョンは10月18日に出て、これまでに13のバージョンを公開しました。修正の多くは、何が壊れたかを教えてくれた人たちのおかげです。」",
        "「次はバージョン0.7で、会議メモ、音声によるアプリ操作の改善、最初のLinux版を予定しています。その後は、すべてのボタンと設定を音声で操作できるようにしたいと考えています。1.0では、署名付きインストーラーと、選べる人格と音声を計画しています。」"
      ],
      zh: [
        "“从2026年初开始，我一直想做一个现实版的 JARVIS，完全在你自己的电脑上运行。很多人在让小型 AI 模型变得更聪明，我想为它们做一个“门面”，让我的爸爸妈妈也能轻松使用。 于是我做了 HeyNixi：你开口说，它替你打字、打开你的应用、查找你的文件。 这花了我几个月的时间，都是我一个人完成的。第一个公开版本在10月18日发布，到目前为止我已经发布了13个版本。很多修复来自用户告诉我哪里出了问题。”",
        "“下一个是 0.7 版，将加入会议笔记、更好的语音控制应用功能，以及首个 Linux 版本。之后，我希望每个按钮和每项设置都能用语音操作。1.0 版计划提供签名的安装程序，以及可选择的个性和声音。”"
      ],
      ar: [
        "«أحاول منذ بداية 2026 أن أبني «جارفيس» حقيقيًا يعمل بالكامل على حاسوبك الخاص. يعمل كثيرون على جعل نماذج الذكاء الاصطناعي الصغيرة أذكى، وأردت أن أبني لها الواجهة، شيئًا يستطيع حتى أبي وأمي استخدامه بسهولة. فبنيت HeyNixi: تتكلم، فيكتب عنك، ويفتح تطبيقاتك، ويجد ملفاتك. استغرق الأمر شهورًا من العمل، وحدي. صدرت أول نسخة عامة في 18 أكتوبر، وأصدرت حتى الآن 13 نسخة. جاء كثير من الإصلاحات من أشخاص أخبروني بما تعطّل.»",
        "«التالي هو الإصدار 0.7، ويضم ملاحظات الاجتماعات وتحكمًا صوتيًا أفضل في تطبيقاتك ونسخة أولى لنظام Linux. بعد ذلك أريد أن يعمل كل زر وكل إعداد بالصوت. وفي الإصدار 1.0 أخطط لمثبّتات موقّعة وشخصيات وأصوات للاختيار منها.»"
      ],
      ko: [
        "“저는 2026년 초부터 내 컴퓨터에서 완전히 실행되는 현실판 자비스(JARVIS)를 만들려고 해 왔습니다. 많은 사람들이 작은 AI 모델을 더 똑똑하게 만들고 있습니다. 저는 그 모델들의 얼굴이 될, 부모님도 쉽게 쓸 수 있는 무언가를 만들고 싶었습니다. 그렇게 HeyNixi를 만들었습니다. 말하면 대신 입력해 주고, 앱을 열고, 파일을 찾아 줍니다. 혼자서 몇 달에 걸쳐 만들었습니다. 첫 공개 버전은 10월 18일에 나왔고 지금까지 13개 버전을 내놓았습니다. 수정의 상당수는 무엇이 고장 났는지 알려 준 사용자들 덕분입니다.”",
        "“다음은 회의 메모, 더 나은 음성 앱 제어, 첫 Linux 버전을 담은 0.7 버전입니다. 그다음에는 모든 버튼과 설정을 음성으로 쓸 수 있게 하려 합니다. 1.0에서는 서명된 설치 파일과 선택 가능한 성격·음성을 계획하고 있습니다.”"
      ],
    },
  },
  // Comparison attributes from heynixi.app and the release notes on 2026-12-28; a missing key = not stated there, never false.
  compare: { cpuUsable: true }, // home page: "a graphics card is optional"
  verdict: 'Best for people who want a free hold-to-talk dictation and voice-command tool with local speech recognition on Windows, Mac or Linux; limited by beta status, unsigned installers and closed source.',
  founderReviewedDate: '2026-12-30', // maker (Abrar Habib, Blackwood Research) replied to the review 2026-12-30: two corrections applied, rest matches; maker notes added
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.7.0',
}
