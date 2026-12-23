#!/usr/bin/env node
// Hero generator for trailsnap-review, nocodb-review and typebot-review (9 locales each): title + 3 highlights + facts.
// Usage: APP=trailsnap|nocodb|typebot [ONLY=en] HERO_BASE=http://localhost:3563 node scripts/gen-wave4-misc-review-heroes.mjs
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
  trailsnap: {
    platform: 'Windows · macOS · Linux · Docker', license: 'AGPL-3.0', version: '0.22.5',
    L: {
      en: ['TrailSnap Review: Private AI Photo Album', ['Face, scene and OCR search', 'Desktop installer, Docker, NAS', 'Local AI, AGPL-3.0'], 'Free'],
      de: ['TrailSnap Test: KI-Fotoalbum selbst hosten', ['Gesichter, Motive, OCR-Suche', 'Installer, Docker oder NAS', 'Lokale KI, AGPL-3.0'], 'Kostenlos'],
      es: ['TrailSnap: álbum de fotos con IA propio', ['Búsqueda por caras y OCR', 'Instalador, Docker o NAS', 'IA local, AGPL-3.0'], 'Gratis'],
      fr: ['TrailSnap : album photo IA auto-hébergé', ['Recherche visages, scènes, OCR', 'Installateur, Docker ou NAS', 'IA locale, AGPL-3.0'], 'Gratuit'],
      ja: ['TrailSnap：AI写真アルバム', ['顔・シーン・OCR検索', 'インストーラー・Docker・NAS', 'ローカルAI対応'], '無料'],
      zh: ['TrailSnap 评测：自托管 AI 相册', ['人脸、场景、OCR 搜索', '安装包、Docker、NAS', '支持本地 AI'], '免费'],
      pt: ['TrailSnap: álbum de fotos com IA próprio', ['Busca por rostos e OCR', 'Instalador, Docker ou NAS', 'IA local, AGPL-3.0'], 'Grátis'],
      ar: ['مراجعة TrailSnap: ألبوم صور ذكي', ['بحث بالوجوه والمشاهد وOCR', 'مثبّت أو Docker أو NAS', 'ذكاء اصطناعي محلي'], 'مجاني'],
      ko: ['TrailSnap 리뷰: 자체 호스팅 AI 앨범', ['얼굴·장면·OCR 검색', '설치 프로그램·Docker·NAS', '로컬 AI 지원'], '무료'],
    },
  },
  nocodb: {
    platform: 'Docker · Linux · macOS · Windows', license: 'Sustainable Use', version: '2026.12.0',
    L: {
      en: ['NocoDB Review: No-Code Database with AI', ['Self-host with one Docker command', 'OpenAI-compatible model endpoints', 'Self-hosted AI: Business plan+'], 'Free + paid plans'],
      de: ['NocoDB Test: No-Code-Datenbank mit KI', ['Ein Docker-Befehl zum Selbsthosten', 'OpenAI-kompatible Modell-Endpunkte', 'Selbst gehostet: KI nur mit Lizenz'], 'Kostenlos + Bezahltarife'],
      es: ['NocoDB: base de datos sin código con IA', ['Autoalójala con un comando Docker', 'Endpoints compatibles con OpenAI', 'En autoalojado, IA con plan de pago'], 'Gratis + planes de pago'],
      fr: ['NocoDB : base sans code avec IA', ['Auto-hébergée en une commande', 'Points d’accès compatibles OpenAI', 'IA auto-hébergée : offre payante'], 'Gratuit + offres payantes'],
      ja: ['NocoDBレビュー：AI付きノーコードDB', ['Docker一行でセルフホスト', 'OpenAI互換エンドポイント', '自前環境のAIは有料プラン'], '無料＋有料プラン'],
      zh: ['NocoDB 评测：带 AI 的无代码数据库', ['一条 Docker 命令自托管', '兼容 OpenAI 的模型接口', '自托管 AI 需付费方案'], '免费＋付费方案'],
      pt: ['NocoDB: banco de dados no-code com IA', ['Auto-hospede com um comando Docker', 'Endpoints compatíveis com OpenAI', 'IA auto-hospedada exige plano pago'], 'Grátis + planos pagos'],
      ar: ['مراجعة NocoDB: قاعدة بيانات بلا كود', ['استضافة ذاتية بأمر Docker واحد', 'نقاط نماذج متوافقة مع OpenAI', 'الذكاء الاصطناعي بخطة مدفوعة'], 'مجاني + خطط مدفوعة'],
      ko: ['NocoDB 리뷰: AI 노코드 데이터베이스', ['Docker 한 줄로 자체 호스팅', 'OpenAI 호환 모델 엔드포인트', '자체 호스팅 AI는 유료 플랜'], '무료 + 유료 플랜'],
    },
  },
  typebot: {
    platform: 'Docker · Postgres · Web', license: 'FSL-1.1-Apache-2.0', version: '3.19.1',
    L: {
      en: ['Typebot Review: Self-Hosted Chatbot Builder', ['Visual chatbot builder', 'Self-host with Docker and Postgres', 'OpenAI block with custom base URL'], 'Free + paid plans'],
      de: ['Typebot Test: Chatbot-Builder selbst hosten', ['Visueller Chatbot-Builder', 'Docker und Postgres, selbst gehostet', 'OpenAI-Block mit eigener Basis-URL'], 'Kostenlos + Bezahltarife'],
      es: ['Typebot: creador de chatbots autoalojado', ['Constructor visual de chatbots', 'Docker y Postgres, en tu servidor', 'Bloque OpenAI con URL base propia'], 'Gratis + planes de pago'],
      fr: ['Typebot : créateur de chatbots auto-hébergé', ['Éditeur visuel de chatbots', 'Docker et Postgres, chez vous', 'Bloc OpenAI à URL de base libre'], 'Gratuit + offres payantes'],
      ja: ['Typebotレビュー：チャットボット作成', ['ビジュアルなボット作成', 'Dockerで自前運用', 'OpenAIブロックのURL変更可'], '無料＋有料プラン'],
      zh: ['Typebot 评测：自托管聊天机器人构建器', ['可视化搭建聊天机器人', 'Docker 自托管', 'OpenAI 模块可改 URL'], '免费＋付费方案'],
      pt: ['Typebot: criador de chatbots auto-hospedado', ['Construtor visual de chatbots', 'Docker e Postgres no seu servidor', 'Bloco OpenAI com URL base própria'], 'Grátis + planos pagos'],
      ar: ['مراجعة Typebot: منشئ روبوتات دردشة', ['منشئ مرئي لروبوتات الدردشة', 'Docker وPostgres على خادمك', 'كتلة OpenAI بعنوان أساسي مخصص'], 'مجاني + خطط مدفوعة'],
      ko: ['Typebot 리뷰: 챗봇 빌더 자체 호스팅', ['시각적 챗봇 빌더', 'Docker로 직접 운영', 'OpenAI 블록 기본 URL 변경'], '무료 + 유료 플랜'],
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
