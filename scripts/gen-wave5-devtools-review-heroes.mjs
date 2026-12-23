#!/usr/bin/env node
// Hero generator for sim-review, emdash-review and opcode-review (9 locales each): title + 3 highlights + facts.
// Usage: APP=sim|emdash|opcode [ONLY=en] HERO_BASE=http://localhost:3563 node scripts/gen-wave5-devtools-review-heroes.mjs
// Needs the dev server: npx next dev --webpack --port 3563
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3563'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const LANGS = ['en', 'de', 'es', 'fr', 'ja', 'zh', 'pt', 'ar', 'ko']
const LABELS = {
  en: ['Platform', 'Price', 'License', 'Version'],
  de: ['Plattform', 'Preis', 'Lizenz', 'Version'],
  es: ['Plataforma', 'Precio', 'Licencia', 'Versión'],
  fr: ['Plateforme', 'Prix', 'Licence', 'Version'],
  ja: ['対応', '料金', 'ライセンス', 'バージョン'],
  zh: ['平台', '价格', '许可证', '版本'],
  pt: ['Plataforma', 'Preço', 'Licença', 'Versão'],
  ar: ['المنصة', 'السعر', 'الرخصة', 'الإصدار'],
  ko: ['플랫폼', '가격', '라이선스', '버전'],
}
const TONES = ['slate', 'emerald', 'slate', 'amber']

// L[lang] = [title, [3 highlights], price text]
const APPS = {
  sim: {
    platform: 'Docker · Kubernetes · Web', license: 'Apache-2.0', version: '0.9.90',
    L: {
      en: ['Sim Review: Self-Hosted AI Agent Builder', ['Visual agent workflow builder', 'Self-host with Docker', 'Ollama, vLLM, LM Studio'], 'Free + paid cloud'],
      de: ['Sim Test: KI-Agenten-Builder selbst hosten', ['Visueller Agenten-Workflow-Builder', 'Selbst hosten mit Docker', 'Ollama, vLLM, LM Studio'], 'Kostenlos + Cloud-Tarife'],
      es: ['Sim: creador de agentes de IA autoalojado', ['Flujos de agentes visuales', 'Autoalójalo con Docker', 'Ollama, vLLM, LM Studio'], 'Gratis + nube de pago'],
      fr: ['Sim : créateur d’agents IA auto-hébergé', ['Workflows d’agents visuels', 'Auto-hébergé avec Docker', 'Ollama, vLLM, LM Studio'], 'Gratuit + cloud payant'],
      ja: ['Simレビュー：AIエージェントビルダー', ['ビジュアルなエージェント作成', 'Dockerでセルフホスト', 'Ollama・vLLM・LM Studio'], '無料＋有料クラウド'],
      zh: ['Sim 评测：自托管 AI 智能体构建器', ['可视化智能体工作流', 'Docker 自托管', '支持 Ollama、vLLM'], '免费＋付费云端'],
      pt: ['Sim: construtor de agentes de IA próprio', ['Fluxos de agentes visuais', 'Auto-hospede com Docker', 'Ollama, vLLM, LM Studio'], 'Grátis + nuvem paga'],
      ar: ['مراجعة Sim: منشئ وكلاء الذكاء الاصطناعي', ['منشئ مرئي لمسارات الوكلاء', 'استضافة ذاتية بـ Docker', 'Ollama وvLLM وLM Studio'], 'مجاني + سحابة مدفوعة'],
      ko: ['Sim 리뷰: 자체 호스팅 AI 에이전트 빌더', ['시각적 에이전트 워크플로', 'Docker로 직접 호스팅', 'Ollama·vLLM·LM Studio'], '무료 + 유료 클라우드'],
    },
  },
  emdash: {
    platform: 'macOS · Windows · Linux', license: 'Apache-2.0', version: '1.2.22',
    L: {
      en: ['Emdash Review: Parallel Coding Agents App', ['Run coding agents in parallel', 'One Git worktree per task', 'No model of its own'], 'Free'],
      de: ['Emdash Test: Coding-Agenten parallel', ['Coding-Agenten parallel ausführen', 'Ein Git-Worktree pro Aufgabe', 'Kein eigenes Modell'], 'Kostenlos'],
      es: ['Emdash: agentes de código en paralelo', ['Agentes de código en paralelo', 'Un git worktree por tarea', 'Sin modelo propio'], 'Gratis'],
      fr: ['Emdash : agents de code en parallèle', ['Agents de code en parallèle', 'Un git worktree par tâche', 'Aucun modèle propre'], 'Gratuit'],
      ja: ['Emdashレビュー：並列コーディング', ['コーディングエージェントを並列実行', 'タスクごとにgit worktree', '独自モデルなし'], '無料'],
      zh: ['Emdash 评测：并行编程智能体', ['并行运行编程智能体', '每个任务一个 worktree', '自身不带模型'], '免费'],
      pt: ['Emdash: agentes de código em paralelo', ['Agentes de código em paralelo', 'Um git worktree por tarefa', 'Sem modelo próprio'], 'Grátis'],
      ar: ['مراجعة Emdash: وكلاء برمجة متوازون', ['تشغيل وكلاء البرمجة بالتوازي', 'شجرة عمل Git لكل مهمة', 'دون نموذج خاص به'], 'مجاني'],
      ko: ['Emdash 리뷰: 병렬 코딩 에이전트', ['코딩 에이전트를 병렬 실행', '작업마다 git worktree', '자체 모델 없음'], '무료'],
    },
  },
  opcode: {
    platform: 'macOS · Linux (Windows: source)', license: 'AGPL-3.0', version: '0.2.0',
    L: {
      en: ['opcode Review: Desktop GUI for Claude Code', ['Sessions, agents, usage dashboard', 'Needs the Claude Code CLI', 'No local model documented'], 'Free'],
      de: ['opcode Test: Desktop-GUI für Claude Code', ['Sitzungen, Agenten, Nutzungsübersicht', 'Braucht die Claude-Code-CLI', 'Kein lokales Modell dokumentiert'], 'Kostenlos'],
      es: ['opcode: interfaz de escritorio de Claude Code', ['Sesiones, agentes y uso', 'Requiere la CLI de Claude Code', 'Sin modelo local documentado'], 'Gratis'],
      fr: ['opcode : interface de bureau pour Claude Code', ['Sessions, agents, suivi d’usage', 'Exige la CLI Claude Code', 'Aucun modèle local documenté'], 'Gratuit'],
      ja: ['opcodeレビュー：Claude Code GUI', ['セッション・エージェント・使用量', 'Claude Code CLIが必要', 'ローカルモデルの記載なし'], '無料'],
      zh: ['opcode 评测：Claude Code 桌面界面', ['会话、智能体、用量面板', '需要 Claude Code CLI', '未记载本地模型'], '免费'],
      pt: ['opcode: interface de desktop do Claude Code', ['Sessões, agentes e uso', 'Exige a CLI do Claude Code', 'Sem modelo local documentado'], 'Grátis'],
      ar: ['مراجعة opcode: واجهة Claude Code', ['جلسات ووكلاء ولوحة استخدام', 'يتطلب Claude Code CLI', 'لا نموذج محلي موثق'], 'مجاني'],
      ko: ['opcode 리뷰: Claude Code 데스크톱 GUI', ['세션·에이전트·사용량 대시보드', 'Claude Code CLI 필요', '로컬 모델 문서 없음'], '무료'],
    },
  },
}

const app = process.env.APP
if (!APPS[app]) { console.error('set APP=' + Object.keys(APPS).join('|')); process.exit(1) }
const A = APPS[app]

async function main() {
  let generated = 0
  for (const lang of LANGS) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const [title, highlights, price] = A.L[lang]
    const lb = LABELS[lang]
    const spec = {
      lang, title, highlights,
      facts: [
        { label: lb[0], value: A.platform, tone: TONES[0] },
        { label: lb[1], value: price, tone: TONES[1] },
        { label: lb[2], value: A.license, tone: TONES[2] },
        { label: lb[3], value: A.version, tone: TONES[3] },
      ],
      footer: 'PromptQuorum Guide',
    }
    const webpPath = path.join(IMAGES_DIR, `${app}-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `${app}-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, buf)
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log(`  ${webpPath}`)
      generated++
    } catch (e) {
      console.error(`FAILED ${lang}:`, e.message)
    }
  }
  console.log(`done: ${generated}`)
}
main()
