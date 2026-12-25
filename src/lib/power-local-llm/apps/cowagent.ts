// Local AI App Directory — CowAgent (layer: self-run personal agent for desktop, phone and chat apps; AI angle = Ollama/vLLM/LocalAI via custom provider)
// Added 2026-12-25 from the owner's request. No maker outreach; no founder-review badge; not hands-on tested. Review: cowagent-review.
// Facts read 2026-12-25 from cowagent.ai, docs.cowagent.ai, the zhayujie/CowAgent README (formerly chatgpt-on-wechat), SECURITY.md, config.py,
// config-template.json, run.sh, docker-compose.yml, release 2.3.1 (2026-12-16) and the GitHub advisory GHSA-qwjc-xv6c-mqfx.
// Website: the repository homepage field and README link to cowagent.ai.
// Last upstream update: 2026-12-25 (substantive commits on master) -> NOT stale.
// HQ: no policy for the self-run app; the Cloud terms name Minimal Future Tech Limited (Hong Kong law) while cowagent.cn shows a
// Guangdong ICP number -> conflicting, no flag (owner to decide).
// Care: permission modes are argument checks, not an OS sandbox; agent_security.sandbox is off by default and not on Windows (SECURITY.md).
// Price: MIT app free; CowAgent Cloud is a paid hosted service.
// compare: localLlm/ollama (docs models/custom), voice, memory, toolUse, codeExecution, webBrowsing (README); sandbox omitted (optional).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cowagent',
  name: 'CowAgent',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop', 'web', 'cli', 'mobile'],
  locality: 'hybrid', // self-run; default model is a cloud one, local models via a custom OpenAI-compatible provider
  platforms: ['mac', 'win', 'linux', 'android', 'ios', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'LocalAI', 'OpenAI API', 'Claude', 'Gemini', 'DeepSeek', 'Telegram', 'Slack', 'Discord', 'WeChat'],
  engine: 'external', // no model bundled
  license: 'MIT',
  price: 'freemium', // app free; CowAgent Cloud paid
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 48497, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'cowagent.ai',
  storeLinks: { web: 'https://cowagent.ai', github: 'https://github.com/zhayujie/CowAgent' },
  installEffort: 'installer',
  installEvidence: 'cowagent.ai/download and release 2.3.1 list macOS .dmg (arm64/x64), Windows setup.exe and an Android .apk; iOS is a TestFlight beta, Linux uses run.sh or Docker; checked 2026-12-25 (files not downloaded)',
  installOn: ['mac', 'win', 'android'],
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/zhayujie/CowAgent/commits/master',
  pqReview: { date: '2026-12-25', version: '2.3.1', versionSourceUrl: 'https://github.com/zhayujie/CowAgent/releases/tag/2.3.1' },
  compare: { localLlm: true, ollama: true, voice: true, memory: true, toolUse: true, codeExecution: true, webBrowsing: true },
  verdict: 'Best for people who want one agent on desktop, phone and chat apps and will set its limits; the permission modes are not an OS sandbox and the optional sandbox is off by default.',
  tagline: {
    en: 'MIT-licensed personal AI agent with memory, tools and chat-app channels; desktop, mobile beta and server installs, with Ollama through a custom provider',
    de: 'Persönlicher KI-Agent unter MIT-Lizenz mit Gedächtnis, Werkzeugen und Chat-Kanälen; Desktop, Mobil-Beta und Server, Ollama über eigenen Anbieter',
    fr: 'Agent d’IA personnel sous licence MIT avec mémoire, outils et messageries ; bureau, bêta mobile et serveur, Ollama via un fournisseur personnalisé',
    ja: '記憶、ツール、チャット連携を備えたMITライセンスの個人向けAIエージェント。デスクトップ、モバイルβ、サーバーに対応し、Ollamaはカスタム設定で接続',
    zh: 'MIT 许可证的个人 AI 智能体，带记忆、工具和聊天渠道；支持桌面、移动测试版和服务器安装，可通过自定义提供商接入 Ollama',
    es: 'Agente personal de IA con licencia MIT, memoria, herramientas y canales de chat; escritorio, beta móvil y servidor, con Ollama vía proveedor propio',
    pt: 'Agente pessoal de IA com licença MIT, memória, ferramentas e canais de mensagens; desktop, beta mobile e servidor, com Ollama via provedor próprio',
    ar: 'وكيل ذكاء اصطناعي شخصي برخصة MIT بذاكرة وأدوات وقنوات محادثة؛ لسطح المكتب والهاتف (تجريبي) والخوادم، ويتصل بـ Ollama عبر مزوّد مخصص',
    ko: '기억, 도구, 메신저 채널을 갖춘 MIT 라이선스 개인용 AI 에이전트. 데스크톱, 모바일 베타, 서버 설치를 지원하며 Ollama는 사용자 지정 제공자로 연결합니다',
  },
  reviewSlug: 'cowagent-review',
  lastVerifiedDate: '2026-12-25',
}
