// Local AI App Directory — Arara Voice (layer: free open-source voice dictation for Brazilian Portuguese on Windows, macOS and Linux, Whisper via whisper.cpp)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from arara-voice.vercel.app (home, politica.html; robots.txt read first), github.com/davimatosms/Arara-voice (README, DECISOES.md, docs/linux.md, releases v0.7.0, issues).
// Local/cloud (maker statements, attributed in the review): speech recognition runs on the computer; network only for the model download (Hugging Face) and an update check that can be turned off; no telemetry.
// HQ: not clear. Site, policy page and README name an individual GitHub user and no company, address or country. Flag left unset.
// Signing: README says the Windows installer has no code signature yet; the policy page says Windows files are signed via SignPath Foundation. Not reconciled; the review says so.
// Last upstream update: 2026-12-10 (release v0.7.0) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'arara-voice',
  name: 'Arara Voice',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // maker: transcription on the computer with whisper.cpp; network only for model download and update check
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Whisper', 'Parakeet'],
  engine: 'builtin',
  license: 'MIT (models carry their own licences)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // site "só CPU"; no RAM figure stated
  stars: 206, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'arara-voice.vercel.app',
  storeLinks: {
    web: 'https://arara-voice.vercel.app',
    github: 'https://github.com/davimatosms/Arara-voice',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v0.7.0 (2026-12-10) ships Arara-Setup.exe for Windows, Arara-Mac-AppleSilicon.dmg and Arara-Mac-Intel.dmg, and Arara-x86_64.AppImage for Linux; the site marks Mac and Linux as beta and the Mac build is not Apple-signed',
  compare: { realtime: true, cpuUsable: true }, // README: live text preview while speaking; site: "só CPU"
  tagline: {
    en: 'Free MIT-licensed dictation app for Windows, Mac and Linux that, per the maker, runs Whisper on your computer and pastes Brazilian Portuguese at the cursor',
    de: 'Kostenlose Diktier-App unter MIT-Lizenz für Windows, Mac und Linux, die laut Hersteller Whisper auf Ihrem Rechner ausführt und brasilianisches Portugiesisch an der Cursorposition einfügt',
    fr: 'Appli de dictée gratuite sous licence MIT pour Windows, Mac et Linux qui, selon l’éditeur, exécute Whisper sur votre ordinateur et colle du portugais brésilien au curseur',
    ja: 'メーカーによれば、パソコン上でWhisperを実行し、ブラジルポルトガル語をカーソル位置に貼り付ける、Windows・Mac・Linux向けの無料MITライセンスのディクテーションアプリ',
    zh: '适用于 Windows、Mac 和 Linux 的免费 MIT 许可听写应用，据开发者称在你的电脑上运行 Whisper，并把巴西葡萄牙语粘贴到光标处',
    es: 'App de dictado gratuita con licencia MIT para Windows, Mac y Linux que, según el fabricante, ejecuta Whisper en tu equipo y pega portugués de Brasil en el cursor',
    pt: 'App de ditado gratuito com licença MIT para Windows, Mac e Linux que, segundo o fabricante, roda o Whisper no seu computador e cola português do Brasil no cursor',
    ar: 'تطبيق إملاء مجاني بترخيص MIT لويندوز وماك ولينكس يشغّل Whisper على حاسوبك بحسب المطوّر ويلصق البرتغالية البرازيلية عند المؤشر',
    ko: '개발사에 따르면 컴퓨터에서 Whisper를 실행해 브라질 포르투갈어를 커서 위치에 붙여 넣는 Windows·Mac·Linux용 무료 MIT 라이선스 받아쓰기 앱',
  },
  reviewSlug: 'arara-voice-review',
  pqReview: { date: '2026-12-25', version: '0.7.0', versionSourceUrl: 'https://github.com/davimatosms/Arara-voice/releases/tag/v0.7.0' },
  verdict: 'Best for people who dictate in Brazilian Portuguese on Windows and want a free, open-source app with the speech model on their own computer, as the maker describes; limited by a Portuguese-forced language setting, CPU-only recognition on Windows and Linux, beta Mac and Linux builds and speed and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-10',
  lastUpstreamUpdateSource: 'https://github.com/davimatosms/Arara-voice/releases/tag/v0.7.0',
}
