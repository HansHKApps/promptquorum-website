#!/usr/bin/env node
// Hero generator for chatwoot-review, fastgpt-review and langbot-review (9 locales each): title + 3 highlights + facts.
// Usage: APP=chatwoot|fastgpt|langbot [ONLY=en] HERO_BASE=http://localhost:3591 node scripts/gen-wave5-chatbots-review-heroes.mjs
// Needs the dev server: npx next dev --webpack --port 3591
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3591'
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
  chatwoot: {
    platform: 'Docker · Linux · Web', license: 'MIT + Enterprise', version: '4.21.0',
    L: {
      en: ['Chatwoot Review: Self-Hosted Support Desk', ['Live chat and shared inbox', 'Captain AI needs a paid plan', 'OpenAI key, optional endpoint'], 'Free core + paid plans'],
      de: ['Chatwoot Test: Support-Desk selbst hosten', ['Live-Chat und gemeinsamer Posteingang', 'Captain-KI nur mit Bezahlplan', 'OpenAI-Schlüssel, Endpunkt optional'], 'Kostenloser Kern + Bezahltarife'],
      es: ['Chatwoot: centro de soporte autoalojado', ['Chat en vivo y bandeja compartida', 'Captain IA requiere plan de pago', 'Clave OpenAI, endpoint opcional'], 'Núcleo gratis + planes de pago'],
      fr: ['Chatwoot : support client auto-hébergé', ['Chat en direct, boîte partagée', 'Captain IA : offre payante requise', 'Clé OpenAI, point d’accès optionnel'], 'Cœur gratuit + offres payantes'],
      ja: ['Chatwoot：セルフホスト型サポート', ['ライブチャットと共有受信箱', 'Captain AIは有料プラン', 'OpenAIキー、接続先は任意'], '無料コア＋有料プラン'],
      zh: ['Chatwoot：自托管客服平台', ['在线聊天与共享收件箱', 'Captain AI 需付费方案', 'OpenAI 密钥即可'], '免费核心＋付费方案'],
      pt: ['Chatwoot: central de suporte auto-hospedada', ['Chat ao vivo e caixa compartilhada', 'Captain IA exige plano pago', 'Chave OpenAI, endpoint opcional'], 'Núcleo grátis + planos pagos'],
      ar: ['مراجعة Chatwoot: مكتب دعم ذاتي الاستضافة', ['دردشة مباشرة وصندوق مشترك', 'Captain AI بخطة مدفوعة', 'مفتاح OpenAI ونقطة اتصال اختيارية'], 'نواة مجانية + خطط مدفوعة'],
      ko: ['Chatwoot 리뷰: 고객 지원', ['라이브 채팅과 공유 받은편지함', 'Captain AI 유료 전용', 'OpenAI 키 사용'], '무료 코어 + 유료 플랜'],
    },
  },
  fastgpt: {
    platform: 'Docker · Linux · macOS · Windows', license: 'Apache-2.0 + conditions', version: '4.18.3',
    L: {
      en: ['FastGPT Review: Self-Hosted RAG Platform', ['Knowledge bases and agent workflows', 'AI Proxy with Ollama guide', 'Commercial edition adds SSO'], 'Free Community + paid editions'],
      de: ['FastGPT Test: RAG-Plattform selbst hosten', ['Wissensdatenbanken und Agenten-Workflows', 'AI Proxy mit Ollama-Anleitung', 'Commercial ergänzt SSO'], 'Community kostenlos + Bezahl-Editionen'],
      es: ['FastGPT: plataforma RAG autoalojada', ['Bases de conocimiento y flujos de agentes', 'AI Proxy con guía de Ollama', 'Commercial añade SSO'], 'Community gratis + ediciones de pago'],
      fr: ['FastGPT : plateforme RAG auto-hébergée', ['Bases de connaissances, workflows d’agents', 'AI Proxy avec guide Ollama', 'Commercial ajoute le SSO'], 'Community gratuite + éditions payantes'],
      ja: ['FastGPT：セルフホストのRAG基盤', ['ナレッジベースとエージェント', 'Ollamaの手順あり', 'Commercial版でSSO'], 'Community無料＋有料版'],
      zh: ['FastGPT：自托管 RAG 平台', ['知识库与智能体工作流', '有 Ollama 指南', '付费版含 SSO'], 'Community 免费＋付费版'],
      pt: ['FastGPT: plataforma RAG auto-hospedada', ['Bases de conhecimento e fluxos de agentes', 'AI Proxy com guia do Ollama', 'Commercial acrescenta SSO'], 'Community grátis + edições pagas'],
      ar: ['مراجعة FastGPT: منصة RAG ذاتية الاستضافة', ['قواعد معرفة وسير عمل وكلاء', 'AI Proxy مع دليل Ollama', 'Commercial تضيف SSO'], 'Community مجانية + نسخ مدفوعة'],
      ko: ['FastGPT 리뷰: 자체 호스팅 RAG', ['지식 베이스·에이전트', 'Ollama 안내 있음', '유료판에 SSO'], 'Community 무료 + 유료 에디션'],
    },
  },
  langbot: {
    platform: 'Docker · Linux · macOS · Windows', license: 'Apache-2.0', version: '4.12.4',
    L: {
      en: ['LangBot Review: Self-Hosted AI Chat Bots', ['Discord, Telegram, Slack, WeChat', 'Ollama and LM Studio named', 'Opt-out telemetry, per its docs'], 'Free self-hosted'],
      de: ['LangBot Test: KI-Chatbots selbst hosten', ['Discord, Telegram, Slack, WeChat', 'Ollama und LM Studio genannt', 'Doku: Telemetrie abschaltbar'], 'Selbst gehostet kostenlos'],
      es: ['LangBot: bots de IA autoalojados', ['Discord, Telegram, Slack, WeChat', 'Ollama y LM Studio citados', 'Doc: telemetría desactivable'], 'Autoalojado gratis'],
      fr: ['LangBot : bots IA auto-hébergés', ['Discord, Telegram, Slack, WeChat', 'Ollama et LM Studio cités', 'Doc : télémétrie désactivable'], 'Auto-hébergé gratuit'],
      ja: ['LangBot：AIチャットボット', ['主要チャットに対応', 'OllamaとLM Studio', 'テレメトリはオフにできる'], 'セルフホストは無料'],
      zh: ['LangBot：自托管 AI 机器人', ['支持主流聊天应用', '可接 Ollama', '遥测可关闭'], '自托管免费'],
      pt: ['LangBot: bots de IA auto-hospedados', ['Discord, Telegram, Slack, WeChat', 'Ollama e LM Studio citados', 'Doc: telemetria desativável'], 'Auto-hospedado grátis'],
      ar: ['مراجعة LangBot: روبوتات دردشة ذكية', ['يدعم تطبيقات الدردشة الرئيسية', 'النماذج المحلية عبر Ollama', 'القياس عن بُعد قابل للإيقاف'], 'مجاني عند الاستضافة الذاتية'],
      ko: ['LangBot 리뷰: 자체 호스팅 AI 봇', ['주요 채팅 앱 지원', 'Ollama 언급', '텔레메트리 끌 수 있음'], '자체 호스팅 무료'],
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
