// Local AI App Directory — Voltip (layer: open-source dictation for Windows, macOS, Linux and Android; default recognition runs on the Voltip project's cloud service, local models optional)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from voltip.firlab.app (home, privacy; robots.txt read first) and github.com/sunerpy/voltip (README, releases, commits).
// Local/cloud: default = built-in cloud service (Qwen3-ASR 1.7B) run by the Voltip project; optional on-device models and own providers -> hybrid.
// HQ: not clear. Privacy page names "the Voltip project" and no company, address or country. Flag left unset.
// Last upstream update: 2026-12-25 (main commits that day; newest published release v0.3.3 on 2026-12-03) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voltip',
  name: 'Voltip',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // default built-in cloud service; optional on-device models and own providers
  platforms: ['win', 'mac', 'linux', 'android'],
  worksWith: ['Whisper', 'Ollama', 'Groq', 'OpenAI'],
  engine: 'both', // on-device models or cloud recognition
  license: 'AGPL-3.0-or-later (0.0.20 and earlier Apache-2.0)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 178, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'voltip.firlab.app',
  storeLinks: {
    web: 'https://voltip.firlab.app',
    github: 'https://github.com/sunerpy/voltip',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v0.3.3 (2026-12-03) lists a Windows setup.exe and portable zip, Linux .deb and .AppImage, macOS .dmg for Apple silicon and Intel, and an Android APK; the Windows installer is not code-signed and the macOS build is self-signed and not notarized',
  compare: { realtime: true, cpuUsable: true }, // README: live preview with a streaming model; on-device models use the CPU when no GPU
  tagline: {
    en: 'Open-source dictation for Windows, Mac, Linux and Android that pastes text at the cursor; the default recognition runs on the maker’s cloud service, with optional on-device models',
    de: 'Open-Source-Diktat für Windows, Mac, Linux und Android, das Text an der Cursorposition einfügt; die Standarderkennung läuft im Cloud-Dienst des Herstellers, lokale Modelle sind optional',
    fr: 'Dictée open source pour Windows, Mac, Linux et Android qui colle le texte au curseur ; la reconnaissance par défaut passe par le service cloud de l’éditeur, avec des modèles locaux en option',
    ja: 'Windows・Mac・Linux・Android向けのオープンソース音声入力。標準の認識は開発元のクラウドサービスで動き、端末内モデルは任意で、テキストをカーソル位置に貼り付けます',
    zh: '适用于 Windows、Mac、Linux 和 Android 的开源听写应用，把文字粘贴到光标处；默认识别由开发者的云服务完成，可选本地模型',
    es: 'Dictado de código abierto para Windows, Mac, Linux y Android que pega el texto en el cursor; el reconocimiento predeterminado usa el servicio en la nube del fabricante, con modelos locales opcionales',
    pt: 'Ditado de código aberto para Windows, Mac, Linux e Android que cola o texto no cursor; o reconhecimento padrão usa o serviço em nuvem do fabricante, com modelos locais opcionais',
    ar: 'إملاء مفتوح المصدر لويندوز وماك ولينكس وأندرويد يلصق النص عند المؤشر؛ التعرّف الافتراضي يعمل على خدمة المطوّر السحابية مع نماذج محلية اختيارية',
    ko: 'Windows·Mac·Linux·Android용 오픈소스 받아쓰기 앱으로 커서 위치에 붙여 넣습니다. 기본 인식은 개발사 클라우드 서비스에서 처리하고 기기 내 모델은 선택 사항입니다',
  },
  reviewSlug: 'voltip-review',
  pqReview: { date: '2026-12-25', version: '0.3.3', versionSourceUrl: 'https://github.com/sunerpy/voltip/releases/tag/v0.3.3' },
  verdict: 'Best for people who want free open-source dictation on a computer or Android phone and accept that the default recognition goes to the maker’s cloud service, or who download a local model instead; limited by the built-in AI polish ending on 15 January 2027, an unsigned Windows installer, a self-signed macOS build and speed and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/sunerpy/voltip/commits/main',
}
