// Local AI App Directory — Nurby (layer: NVR / security cameras)
// Added 2026-12-25 in the app intake. Facts from nurby.ai (robots.txt allows all; the pages are rendered by script, read from the served HTML: features, privacy,
// terms), the GitHub repo (README, llms.txt, LICENSE, VERSION, scripts/install.sh) read 2026-12-25; no hands-on testing.
// hybrid: detection, face and plate recognition and rules run on the host; scene captions and Ask Nurby need a vision model, local through Ollama or a cloud provider.
// hqCountry unset: the privacy policy and the terms name no company, address or country.
// Last upstream update: 2026-12-15 = newest substantive commit on main (rule builder and review queue changes); there is no GitHub release or tag, VERSION file says 0.1.0.
// Open point: the website Terms (personal, non-commercial licence, subscription fees) differ from the AGPL-3.0 licence and "no paid tier" in the repository.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nurby',
  name: 'Nurby',
  categories: ['security-cameras-nvr'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Docker Compose; README says the same setup runs on macOS, Windows and Linux
  worksWith: ['Ollama', 'Home Assistant'],
  engine: 'both', // bundled detection and face models plus an optional Ollama container or external cloud vision providers
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // README: about 4 GB free RAM for a small setup, GPU optional, more for larger local vision models
  stars: 13, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'serve'],
  url: 'nurby.ai',
  storeLinks: { web: 'https://nurby.ai', github: 'https://github.com/eshpelin/nurby' },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-25: the README needs Docker Desktop, then either a one-line install script (checks git, curl, unzip and Docker, fetches models of about 430 MB, builds and starts the stack) or git clone, cp .env.example .env, bash scripts/fetch-models.sh and docker compose up --build; it says the first build takes 5 to 20 minutes. No GitHub release or installer exists.',
  tagline: {
    en: 'Free self-hosted camera recorder with face and plate recognition and plain-language questions about your footage, using a local or cloud vision model',
    de: 'Kostenloser selbst gehosteter Kamerarekorder mit Gesichts- und Kennzeichenerkennung und Fragen an Ihre Aufnahmen in normaler Sprache, mit lokalem oder Cloud-Bildmodell',
    fr: 'Enregistreur de caméras gratuit et auto-hébergé, avec reconnaissance des visages et des plaques et questions en langage naturel sur vos vidéos, via un modèle de vision local ou cloud',
    ja: '顔とナンバープレートの認識を備え、映像について普通の言葉で質問できる、無料のセルフホスト型カメラレコーダー（ローカルまたはクラウドの画像モデルを使用）',
    zh: '免费自托管摄像头录像软件，支持人脸和车牌识别，可用日常语言查询录像，视觉模型可选本地或云端',
    es: 'Grabador de cámaras gratuito y autoalojado con reconocimiento de caras y matrículas y preguntas en lenguaje natural sobre tus grabaciones, con un modelo de visión local o en la nube',
    pt: 'Gravador de câmeras gratuito e auto-hospedado, com reconhecimento de rostos e placas e perguntas em linguagem natural sobre suas gravações, com modelo de visão local ou na nuvem',
    ar: 'مسجّل كاميرات مجاني ذاتي الاستضافة مع التعرف على الوجوه واللوحات وأسئلة بلغة عادية عن تسجيلاتك، بنموذج رؤية محلي أو سحابي',
    ko: '얼굴·번호판 인식과 일상 언어로 영상에 질문하는 기능을 갖춘 무료 셀프호스팅 카메라 녹화 프로그램 (로컬 또는 클라우드 비전 모델 사용)',
  },
  reviewSlug: 'nurby-review',
  pqReview: { date: '2026-12-25', version: '0.1.0', versionSourceUrl: 'https://github.com/eshpelin/nurby/blob/main/VERSION' },
  // No compare block: Nurby is not named in the cameras-and-smart-home segment of compare-schema.ts.
  verdict: 'Best for self-hosters who want a camera recorder with face and plate recognition and plain-language questions about footage, and who will settle the licence question with the maker; limited by a Docker setup, a local vision model that needs strong hardware, website Terms that differ from the AGPL licence, and privacy and recognition claims PromptQuorum could not check.',
  compare: { objectDetection: true, recording: true, localLlm: true, homeAssistant: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15', // newest substantive commit on main, read 2026-12-25 (no release or tag exists)
  lastUpstreamUpdateSource: 'https://github.com/eshpelin/nurby/commits/main',
}
