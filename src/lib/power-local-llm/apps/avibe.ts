// Local AI App Directory — Avibe by avibe-bot (layer: local-first agent workspace / personal assistant)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against avibe.bot (home, privacy policy dated 2026-12-25), docs.avibe.bot (Model Hub, local-first,
// install) and github.com/avibe-bot/avibe (README, LICENSE MIT, releases, commits). avibe.bot/terms and /impressum are 404 and the
// privacy policy names hosting regions but no operator country, so no HQ flag.
// The iPhone app (public TestFlight beta) is only a client for Avibe on your computer, so ios is not listed in platforms.
// Last upstream update: 2026-12-25 (feature commits on master; latest stable release v3.2.14 on 2026-12-18) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'avibe',
  name: 'Avibe',
  categories: ['personal-assistants', 'multi-agent-orchestration'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // agents and files run on your computer; the model is the provider you connect (cloud subscription, API key or your own compatible server)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'Antigravity', 'Slack', 'Discord', 'Telegram', 'MCP'],
  engine: 'external', // no model is bundled
  license: 'MIT',
  price: 'free', // free and open source; you pay your model provider
  hardware: null, // no requirement stated
  stars: 663, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'code'],
  url: 'avibe.bot',
  storeLinks: {
    web: 'https://avibe.bot',
    github: 'https://github.com/avibe-bot/avibe',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'avibe.bot download: Avibe_3.2.14_aarch64/x86_64-apple-darwin.dmg and Avibe_3.2.14_x86_64-pc-windows-msvc.exe; Linux uses the install.sh command line; checked 2026-12-25',
  tagline: {
    en: 'Free, MIT-licensed agent workspace that runs on your own computer; you connect a cloud subscription, an API key or your own compatible model server',
    de: 'Kostenloser Agenten-Arbeitsplatz unter MIT-Lizenz, der auf Ihrem Rechner läuft; Modell per Cloud-Abo, API-Schlüssel oder eigenem kompatiblem Server',
    fr: 'Espace de travail d’agents gratuit sous licence MIT qui tourne sur votre ordinateur ; modèle via abonnement cloud, clé API ou serveur compatible à vous',
    es: 'Espacio de agentes gratuito con licencia MIT que se ejecuta en tu equipo; conectas una suscripción en la nube, una clave API o tu propio servidor compatible',
    pt: 'Espaço de agentes gratuito sob licença MIT que roda no seu computador; você conecta uma assinatura na nuvem, uma chave de API ou seu servidor compatível',
    ja: '自分のコンピュータで動く、MITライセンスの無料エージェント環境。クラウド契約、APIキー、自前の互換モデルサーバーを接続して使う',
    zh: '在自己电脑上运行的免费 MIT 许可智能体工作区；可接入云端订阅、API 密钥或自建的兼容模型服务器',
    ar: 'مساحة عمل مجانية للوكلاء بترخيص MIT تعمل على حاسوبك؛ تربط بها اشتراكًا سحابيًا أو مفتاح API أو خادم نماذج متوافقًا خاصًا بك',
    ko: '내 컴퓨터에서 실행되는 MIT 라이선스 무료 에이전트 작업 공간. 클라우드 구독, API 키 또는 자체 호환 모델 서버를 연결해 사용',
  },
  reviewSlug: 'avibe-review',
  pqReview: { date: '2026-12-25', version: '3.2.14', versionSourceUrl: 'https://github.com/avibe-bot/avibe/releases/tag/v3.2.14' },
  // Comparison attributes from the README, privacy policy and docs on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, voice: true, memory: true, toolUse: true, desktopApp: true, cliTool: true }, // README FAQ (own model in Model Hub), voice input, per-Bot memory, real files and commands
  verdict: 'Best for people who want scheduled, long-running agents on their own computer and already pay for a model plan; a local model works only through a compatible server, and voice input goes through avibe.bot.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/avibe-bot/avibe/commits/master',
}
