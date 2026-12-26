// Local AI App Directory — Label Studio by HumanSignal (layer: self-hosted data labeling web app)
// Added 2026-12-25 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: labelstud.io (home, install guide, edition comparison, security, signup and ML guides), humansignal.com (pricing, about,
// privacy policy, customer agreement, cloud terms), GitHub repository, README, releases 1.23.1/1.23.2, security advisories, tagged 1.23.2 source, PyPI.
// Notes:
// - Self-hosted server used in the browser; data is stored on the host. Usage statistics and Sentry error reports are on by default (see review).
// - HQ country US: the customer agreement names HumanSignal, Inc., San Francisco, California, and California law. The privacy policy names no country; no imprint found.
// - No compare block: the directory has no data-labeling comparison segment (compare-schema.ts).
// - Version 1.23.2 (GitHub release and PyPI, 2026-09-29). Latest substantive commit seen: 2026-12-22 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'label-studio',
  name: 'Label Studio',
  categories: ['data-labeling'],
  interfaces: ['web', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI'], // providers of the llm_interactive example ML backend
  engine: 'external', // models run in a separate ML backend
  license: 'Apache-2.0', // Community Edition repository; Starter Cloud and Enterprise are paid
  price: 'freemium',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // install guide: minimum 8 GB RAM, 16 GB recommended
  stars: 28924,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'image', 'audio'],
  url: 'labelstud.io',
  storeLinks: {
    github: 'https://github.com/HumanSignal/label-studio',
    web: 'https://labelstud.io',
  },
  installEffort: 'one-command',
  installEvidence: 'README and labelstud.io/guide/install.html on 2026-12-25: `pip install label-studio` (Python 3.10+ per README/PyPI), a single `docker run` command, or a Homebrew tap; GitHub release 1.23.2 ships only a wheel and a source archive, no desktop installer.',
  tagline: {
    en: 'Open-source, self-hosted data labeling web app for images, text, audio, video and time series, with model pre-labeling through a separate ML backend.',
    de: 'Quelloffene, selbst gehostete Web-App zum Labeln von Bildern, Text, Audio, Video und Zeitreihen, mit Vorlabeln durch Modelle über ein separates ML-Backend.',
    fr: 'Application web open source et auto-hébergée pour annoter images, texte, audio, vidéo et séries temporelles, avec préannotation par modèle via un backend ML séparé.',
    ja: '画像・テキスト・音声・動画・時系列にラベルを付ける、セルフホスト型のオープンソースWebアプリ。別のMLバックエンド経由でモデルの事前ラベル付けができます。',
    zh: '开源、自托管的数据标注网页应用，支持图像、文本、音频、视频和时间序列，可通过独立的 ML 后端让模型做预标注。',
    es: 'Aplicación web de código abierto y autoalojada para etiquetar imágenes, texto, audio, vídeo y series temporales, con preetiquetado por modelos mediante un backend de ML aparte.',
    pt: 'Aplicativo web de código aberto e auto-hospedado para rotular imagens, texto, áudio, vídeo e séries temporais, com pré-rotulagem por modelos via um backend de ML separado.',
    ar: 'تطبيق ويب مفتوح المصدر وذاتي الاستضافة لوسم الصور والنصوص والصوت والفيديو والسلاسل الزمنية، مع وسم أولي بالنماذج عبر خلفية تعلم آلي منفصلة.',
    ko: '이미지, 텍스트, 오디오, 비디오, 시계열에 라벨을 붙이는 오픈소스 셀프 호스팅 웹 앱으로, 별도의 ML 백엔드를 통해 모델이 사전 라벨링을 할 수 있습니다.',
  },
  reviewSlug: 'label-studio-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.23.2',
    versionSourceUrl: 'https://github.com/HumanSignal/label-studio/releases/tag/1.23.2',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://humansignal.com/legal/customer-agreement',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dockerDeploy: true, labelImages: true, labelVideo: true, labelAudio: true, labelText: true, autoLabel: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // last substantive commit (GitHub API, 2026-12-25); latest release 1.23.2 on 2026-09-29
  lastUpstreamUpdateSource: 'https://github.com/HumanSignal/label-studio/commits/develop',
}
