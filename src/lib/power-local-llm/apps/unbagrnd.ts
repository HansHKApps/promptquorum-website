// Local AI App Directory — unbagrnd (layer: image editing; free open-source background remover with local ONNX models, desktop and Android, optional self-hosted API server)
// Added 2026-12-24 from the owner's list (the list is only a pointer; everything below was read from primary sources). NOT hands-on tested. Review: unbagrnd-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: zidniryi.space/unbagrnd (home page text incl. download section; the GitHub repo's homepage field points here), github.com/zidniryi/unbagrnd (README, LICENSE, GitHub API: not archived, MIT,
// created 2026-08-24, default branch main; releases v0.1.0 ... v0.7.0; release notes v0.6.0 and v0.7.0; core/src/models.rs model catalogue), GitHub user zidniryi (created 2016, location "Internet").
// Notes:
// - Official site: zidniryi.space/unbagrnd (the maker's personal site; no separate domain). Repo: zidniryi/unbagrnd. The two match: repo homepage field = site, site links = repo, same maker name (Zidni Ridwan Nulmuarif).
// - Local/cloud (maker statements, attributed in the review): README "No cloud API, no account, no telemetry, and no internet access required after a one-time setup step"; "no image, filename, or metadata is ever sent anywhere";
//   site: "no analytics, no update checks, no telemetry", "entirely on your CPU". Only network requests: one-time model downloads. Label: local. Optional self-hosted REST API (Axum, Docker Compose) is described in the README, not run.
// - Models: README "How it works" names IS-Net general use; core/src/models.rs lists silueta (default, ~44 MB), u2net, birefnet-general-lite, u2net_human_seg, u2net_cloth_seg, isnet-anime and a comment says they are re-hosted
//   release assets of developersharif/bgremover-app (README says weights come from rembg release assets). The review states both and says which default the newest build uses could not be told from public pages.
// - Price: free (README "no API keys, no paid tiers, no usage limits"; Ko-fi donations). Licence: MIT (LICENSE file "Copyright (c) 2026 zidniryi" + GitHub API spdx MIT).
// - Platforms: macOS Apple Silicon only, Windows 10/11 x64 (.exe/.msi), Linux x86_64 (AppImage/.deb/.rpm + Arch PKGBUILDs), Android arm64 (.apk/.aab; not on the Play Store per the site). Installers not code-signed / notarized (site + README).
//   The site's download buttons still link v0.1.0 (Android v0.3.0); GitHub Releases has v0.7.0 (2026-12-23).
// - HQ: no company, imprint, privacy policy or terms page found; GitHub location "Internet" -> hqCountry left UNSET (list in report).
// - Last upstream update: release v0.7.0 published 2026-12-23 and last push on main 2026-12-23 -> NOT stale (3-month rule).
// - No compare block: editing-upscaling has no comparison segment in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'unbagrnd',
  name: 'unbagrnd',
  categories: ['editing-upscaling'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local', // maker: "No cloud API, no account, no telemetry"; only network requests are one-time model downloads (README + site, read 2026-12-24); not independently tested
  platforms: ['mac', 'win', 'linux', 'android'], // macOS Apple Silicon only, Windows 10/11 x64, Linux x86_64, Android arm64 APK (site + README + release v0.7.0 assets)
  worksWith: ['ONNX Runtime', 'IS-Net', 'U2-Net', 'BiRefNet'], // README: ONNX Runtime via the Rust ort bindings; model catalogue in core/src/models.rs
  engine: 'builtin', // bundles its own ONNX Runtime inference; models are downloaded once on first use
  license: 'MIT', // LICENSE file + GitHub API spdx MIT, read 2026-12-24 (model weights have their own licences)
  price: 'free', // README: "no API keys, no paid tiers, no usage limits"; optional Ko-fi donations
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // site: the network predicts the mask "entirely on your CPU"; no RAM figure documented
  stars: 220, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'zidniryi.space/unbagrnd',
  storeLinks: {
    web: 'https://zidniryi.space/unbagrnd/',
    github: 'https://github.com/zidniryi/unbagrnd',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux', 'android'],
  installEvidence: 'GitHub release v0.7.0 (2026-12-23) assets, checked 2026-12-24: unbagrnd_0.7.0_aarch64.dmg, unbagrnd_0.7.0_x64-setup.exe and .msi, unbagrnd_0.7.0_amd64.AppImage / .deb, unbagrnd-0.7.0-1.x86_64.rpm, unbagrnd-v0.7.0-android.apk / .aab; builds are not code-signed or notarized (site + README); the model (about 44 MB default) downloads on first use',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/zidniryi/unbagrnd/releases/tag/v0.7.0',
  pqReview: { date: '2026-12-24', version: '0.7.0', versionSourceUrl: 'https://github.com/zidniryi/unbagrnd/releases/tag/v0.7.0' },
  tagline: {
    en: 'Free MIT-licensed background remover for macOS, Windows, Linux and Android that, according to the maker, runs AI models on your own device with no cloud API, account or telemetry; models download once, and an optional self-hosted API server is documented',
    de: 'Kostenloser Hintergrundentferner unter MIT-Lizenz für macOS, Windows, Linux und Android, der laut Hersteller KI-Modelle auf dem eigenen Gerät ausführt, ohne Cloud-API, Konto oder Telemetrie; Modelle werden einmalig geladen, ein optionaler selbst gehosteter API-Server ist dokumentiert',
    fr: 'Détoureur gratuit sous licence MIT pour macOS, Windows, Linux et Android qui, selon l’éditeur, exécute des modèles d’IA sur votre appareil, sans API cloud, compte ni télémétrie ; les modèles se téléchargent une fois, et un serveur d’API auto-hébergé facultatif est documenté',
    ja: 'macOS・Windows・Linux・Android向けの無料MITライセンスの背景除去アプリ。開発元によると、クラウドAPI・アカウント・テレメトリなしでAIモデルを自分のデバイス上で実行し、モデルは初回のみダウンロード。任意のセルフホストAPIサーバーも文書化されています',
    zh: '适用于 macOS、Windows、Linux 和 Android 的免费 MIT 许可抠图工具，据开发者称在你自己的设备上运行 AI 模型，无云端 API、账号和遥测；模型只需下载一次，另有文档说明的可选自托管 API 服务器',
    es: 'Quitafondos gratuito con licencia MIT para macOS, Windows, Linux y Android que, según el desarrollador, ejecuta modelos de IA en tu propio dispositivo, sin API en la nube, cuenta ni telemetría; los modelos se descargan una vez y hay documentado un servidor de API autoalojado opcional',
    pt: 'Removedor de fundo gratuito com licença MIT para macOS, Windows, Linux e Android que, segundo o desenvolvedor, executa modelos de IA no seu próprio dispositivo, sem API na nuvem, conta ou telemetria; os modelos são baixados uma vez e há um servidor de API auto-hospedado opcional documentado',
    ar: 'أداة مجانية بترخيص MIT لإزالة الخلفية على macOS وWindows وLinux وAndroid، تشغّل بحسب المطوّر نماذج ذكاء اصطناعي على جهازك دون واجهة API سحابية أو حساب أو قياس عن بُعد؛ تُنزَّل النماذج مرة واحدة، ويوثّق المطوّر خادم API اختياريًا مستضافًا ذاتيًا',
    ko: 'macOS, Windows, Linux, Android용 무료 MIT 라이선스 배경 제거 앱으로, 개발사에 따르면 클라우드 API, 계정, 텔레메트리 없이 AI 모델을 내 기기에서 실행합니다. 모델은 한 번만 내려받으며 선택 사항인 자체 호스팅 API 서버도 문서화되어 있습니다',
  },
  reviewSlug: 'unbagrnd-review',
  verdict: 'Best for people who want a focused, free background remover that, according to its maker, keeps images on their own device and runs on macOS (Apple Silicon), Windows, Linux or Android; limited by a young single-developer project, unsigned installers, a website whose download buttons lag behind the newest release, no privacy policy or company details, and privacy and quality claims that PromptQuorum has not tested.',
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { backgroundRemoval: true, batch: true },
  lastVerifiedDate: '2026-12-24',
}
