// Local AI App Directory — Viseron (layer: self-hosted NVR with local computer vision)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against viseron.netlify.app (home, installation, authentication, component pages) and
// github.com/roflcoopter/viseron (README, LICENSE, release v3.7.0). No HQ flag: no privacy policy or impressum exists
// (the maintainer's GitHub profile names Sweden; left for the owner to decide).
// Last upstream update: commits on dev 2026-12-23; release v3.7.0 (2026-09-17) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'viseron',
  name: 'Viseron',
  categories: ['security-cameras-nvr', 'smart-home-ai'],
  interfaces: ['web'],
  locality: 'local',
  platforms: ['linux', 'selfhosted', 'rpi'],
  worksWith: null,
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 3770,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'viseron.netlify.app',
  storeLinks: { web: 'https://viseron.netlify.app', github: 'https://github.com/roflcoopter/viseron' },
  installEffort: 'one-command',
  installEvidence: 'viseron.netlify.app installation page: a single docker run of roflcoopter/viseron (or docker compose); configuration file needed; checked 2026-12-25',
  tagline: {
    en: 'Free self-hosted camera recorder with local object, face and plate detection, run in Docker',
    de: 'Kostenloser selbst gehosteter Kamerarekorder mit lokaler Objekt-, Gesichts- und Kennzeichenerkennung in Docker',
    fr: 'Enregistreur de caméras auto-hébergé gratuit avec détection locale d’objets, visages et plaques, sous Docker',
    es: 'Grabador de cámaras autoalojado y gratuito con detección local de objetos, caras y matrículas en Docker',
    pt: 'Gravador de câmeras auto-hospedado e grátis com detecção local de objetos, rostos e placas em Docker',
    ja: '物体・顔・ナンバーをローカルで検出する、Docker上の無料セルフホスト型カメラ録画ソフト',
    zh: '免费的自托管摄像头录像软件，在 Docker 中本地检测目标、人脸和车牌',
    ar: 'مسجّل كاميرات مجاني ذاتي الاستضافة بكشف محلي للأجسام والوجوه واللوحات عبر Docker',
    ko: '객체·얼굴·번호판을 로컬에서 감지하는 Docker 기반 무료 셀프 호스팅 카메라 녹화 소프트웨어',
  },
  reviewSlug: 'viseron-review',
  pqReview: { date: '2026-12-25', version: '3.7.0', versionSourceUrl: 'https://github.com/roflcoopter/viseron/releases/tag/v3.7.0' },
  compare: { objectDetection: true, recording: true, homeAssistant: true },
  verdict: 'Best for people who want a free self-hosted recorder with mixable local detectors and are comfortable with Docker and a config file; login is off until you enable it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/roflcoopter/viseron/commits/dev',
}
