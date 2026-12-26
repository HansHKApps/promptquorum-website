// Local AI App Directory — MiBee NVR (layer: self-hosted network video recorder with browser-side object detection)
// Added 2026-12-25 from the owner's batch intake. No maker outreach; no founder-review badge; not hands-on tested. Review: mibee-nvr-review.
// Facts read 2026-12-25 from nvr.mickeybee.cn (home, /privacy), github.com/Mi-Bee-Studio/MiBeeNvr (README, docs/en: features, desktop,
// ai-detection-tuning, install-linux; releases; AGPL-3.0).
// HQ: the official site and its privacy policy footer name 广州市觅宸贝技术有限责任公司 (Guangzhou) with a Guangdong ICP and police filing number -> CN. No separate impressum.
// Last upstream update: 2026-12-22 (release v0.17.1; substantive commits on main up to 2026-12-25) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mibee-nvr',
  name: 'MiBee NVR',
  categories: ['security-cameras-nvr'],
  interfaces: ['web', 'desktop'],
  locality: 'local', // self-hosted recorder; AI inference in the viewer's browser
  platforms: ['win', 'mac', 'linux', 'selfhosted', 'rpi'],
  worksWith: ['Home Assistant', 'MQTT', 'ONVIF'],
  engine: 'builtin', // YOLO11 via ONNX Runtime Web
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: 1, vramGb: null, cpuOnly: true }, // README: runs on 1GB RAM, low-power ARM
  stars: 227, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'nvr.mickeybee.cn',
  storeLinks: { web: 'https://nvr.mickeybee.cn', github: 'https://github.com/Mi-Bee-Studio/MiBeeNvr' },
  installEffort: 'installer',
  installOn: ['win', 'mac', 'linux'],
  installEvidence: 'Release v0.17.1 assets (read 2026-12-25): MiBeeNVR-Setup-v0.17.1-windows-amd64.exe, MiBeeNVR-v0.17.1-macOS-universal.dmg, .deb and .rpm packages.',
  hqCountry: 'CN',
  hqCountrySource: 'https://nvr.mickeybee.cn/privacy',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1',
  pqReview: { date: '2026-12-25', version: '0.17.1', versionSourceUrl: 'https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1' },
  verdict: 'Best for a small self-hosted recorder with installers; the built-in detection needs an active browser tab, so it is not a round-the-clock alarm.',
  tagline: {
    en: 'Self-hosted camera recorder for small ARM boards and PCs; its built-in object detection runs in the browser',
    de: 'Selbst gehosteter Kamerarekorder für kleine ARM-Boards und PCs; die eingebaute Objekterkennung läuft im Browser',
    fr: 'Enregistreur de caméras auto-hébergé pour cartes ARM et PC ; la détection d’objets intégrée tourne dans le navigateur',
    ja: '小型ARMボードやPC向けの自前運用カメラ録画機。内蔵の物体検出はブラウザーで動きます',
    zh: '适用于小型 ARM 开发板和电脑的自托管摄像头录像机；内置目标检测在浏览器中运行',
    es: 'Grabador de cámaras autoalojado para placas ARM y PC; su detección de objetos integrada funciona en el navegador',
    pt: 'Gravador de câmeras auto-hospedado para placas ARM e PCs; a detecção de objetos integrada roda no navegador',
    ar: 'مسجّل كاميرات ذاتي الاستضافة للوحات ARM والحواسيب؛ كشف الأجسام المدمج يعمل في المتصفح',
    ko: '소형 ARM 보드와 PC용 자체 호스팅 카메라 녹화기. 내장 객체 감지는 브라우저에서 실행됩니다',
  },
  reviewSlug: 'mibee-nvr-review',
  compare: { objectDetection: true, recording: true, homeAssistant: true },
  lastVerifiedDate: '2026-12-25',
}
