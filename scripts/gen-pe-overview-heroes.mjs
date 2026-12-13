// Renders the 1200x675 overview images of four prompt-engineering articles in all 9 locales.
// Title, subtitle and bullets are read from the article files, so a text fix only needs a re-run.
// Chromium (Playwright) does the layout, which gives correct Arabic bidi and CJK fonts.
// Usage: node scripts/gen-pe-overview-heroes.mjs [article-slug ...]
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const LANGS = ['en', 'de', 'es', 'fr', 'ja', 'pt', 'ar', 'zh', 'ko']
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'pe-heroes-'))

// The article files import path aliases Node cannot resolve; drop the imports and stub the two runtime helpers.
async function loadArticle(slug) {
  const source = fs.readFileSync(path.join(ROOT, `src/lib/prompt-engineering/articles/${slug}.ts`), 'utf8')
  const file = path.join(TMP, `${slug}.mts`)
  fs.writeFileSync(file, 'const keyToSlug=(k:string)=>k; const buildOgImageObject=(..._a:unknown[])=>({}); const authorPerson=()=>({});\n' + source.replace(/^import .*$/gm, (line) => {
    // Keep section translations that live in a sibling *Translations.ts file.
    const m = line.match(/^import \{(.+)\} from ["']@\/lib\/prompt-engineering\/(\w+Translations)["']/)
    if (!m) return ''
    const tr = fs.readFileSync(path.join(ROOT, `src/lib/prompt-engineering/${m[2]}.ts`), 'utf8')
    fs.writeFileSync(path.join(TMP, `${m[2]}.mts`), tr.replace(/^import .*$/gm, ''))
    return `import {${m[1]}} from './${m[2]}.mts';`
  }))
  return (await import(pathToFileURL(file).href)).article
}

// Fixed bullets: the article has no short list that fits this image.
const CODE_REVIEW = {
  "en": [
    "In a July 2025 test run by Greptile (50 bugs), catch rates were: Greptile 82%, Cursor 58%, Copilot 52%, CodeRabbit 44%",
    "New CodeRabbit customers pay per review ($1 or\u00a0$3); Cursor Bugbot averages\u00a0$1.00–$1.50 per review",
    "Snyk Code scored 92/100 on AI-generated code in a 2025 comparison by sanj.dev",
    "Scope the prompt: ask for logic bugs, security and performance, and leave style to linters"
  ],
  "de": [
    "In einem Test von Greptile (Juli 2025, 50 Fehler) lagen die Fundquoten bei: Greptile 82\u00a0%, Cursor 58\u00a0%, Copilot 52\u00a0%, CodeRabbit 44\u00a0%",
    "Neue CodeRabbit-Kunden zahlen pro Review (1\u00a0$ oder 3\u00a0$); Cursor Bugbot kostet im Schnitt 1,00–1,50\u00a0$ pro Review",
    "Snyk Code erreichte 92/100 bei KI-generiertem Code in einem Vergleich von sanj.dev (2025)",
    "Prompt eingrenzen: Logikfehler, Sicherheit und Performance prüfen, Stil den Lintern überlassen"
  ],
  "es": [
    "En una prueba de Greptile (julio de 2025, 50 errores), las tasas de detección fueron: Greptile 82\u00a0%, Cursor 58\u00a0%, Copilot 52\u00a0%, CodeRabbit 44\u00a0%",
    "Los nuevos clientes de CodeRabbit pagan por revisión (1\u00a0$ o 3\u00a0$); Cursor Bugbot cuesta de media 1,00–1,50\u00a0$ por revisión",
    "Snyk Code obtuvo 92/100 en código generado por IA en una comparativa de sanj.dev (2025)",
    "Acota el prompt: pide errores de lógica, seguridad y rendimiento, y deja el estilo a los linters"
  ],
  "fr": [
    "Dans un test mené par Greptile (juillet 2025, 50 bugs), les taux de détection étaient : Greptile 82\u00a0%, Cursor 58\u00a0%, Copilot 52\u00a0%, CodeRabbit 44\u00a0%",
    "Les nouveaux clients de CodeRabbit paient à la revue (1\u00a0$ ou 3\u00a0$) ; Cursor Bugbot coûte en moyenne 1,00 à 1,50\u00a0$ par revue",
    "Snyk Code a obtenu 92/100 sur du code généré par IA dans un comparatif de sanj.dev (2025)",
    "Cadrez le prompt : bugs de logique, sécurité et performances, et laissez le style aux linters"
  ],
  "ja": [
    "Greptileが実施した2025年7月のテスト（バグ50件）の検出率：Greptile 82%、Cursor 58%、Copilot 52%、CodeRabbit 44%",
    "CodeRabbitの新規顧客はレビューごとの課金（1ドルまたは3ドル）、Cursor Bugbotは平均で1レビュー1.00～1.50ドル",
    "sanj.devの2025年の比較で、Snyk CodeはAI生成コードに対して92/100を記録",
    "プロンプトの範囲を絞る：ロジックのバグ、セキュリティ、性能を確認し、スタイルはリンターに任せる"
  ],
  "pt": [
    "Em um teste da Greptile (julho de 2025, 50 bugs), as taxas de detecção foram: Greptile 82%, Cursor 58%, Copilot 52%, CodeRabbit 44%",
    "Novos clientes do CodeRabbit pagam por revisão (US$ 1 ou US$ 3); o Cursor Bugbot custa em média US$ 1,00–1,50 por revisão",
    "O Snyk Code marcou 92/100 em código gerado por IA em uma comparação da sanj.dev (2025)",
    "Delimite o prompt: peça bugs de lógica, segurança e desempenho, e deixe o estilo para os linters"
  ],
  "ar": [
    "في اختبار أجرته Greptile (يوليو 2025، 50 خطأ) بلغت نسب الاكتشاف: Greptile 82%‏، Cursor 58%‏، Copilot 52%‏، CodeRabbit 44%",
    "عملاء CodeRabbit الجدد يدفعون لكل مراجعة (1$ أو 3$)، ومتوسط Cursor Bugbot من 1.00$ إلى 1.50$ للمراجعة",
    "حصل Snyk Code على 92/100 في الشيفرة المولّدة بالذكاء الاصطناعي في مقارنة أجرتها sanj.dev عام 2025",
    "حدّد نطاق الموجّه: أخطاء المنطق والأمان والأداء، واترك التنسيق لأدوات linter"
  ],
  "zh": [
    "在 Greptile 于 2025 年 7 月自行开展的测试中（50 个缺陷），检出率为：Greptile 82%、Cursor 58%、Copilot 52%、CodeRabbit 44%",
    "CodeRabbit 新客户按每次评审付费（1 美元或 3 美元）；Cursor Bugbot 平均每次评审 1.00–1.50 美元",
    "在 sanj.dev 2025 年的对比中，Snyk Code 在 AI 生成代码上得分 92/100",
    "限定提示词范围：检查逻辑缺陷、安全和性能，代码风格交给 linter"
  ],
  "ko": [
    "Greptile이 2025년 7월 실시한 테스트(버그 50개)의 탐지율: Greptile 82%, Cursor 58%, Copilot 52%, CodeRabbit 44%",
    "CodeRabbit 신규 고객은 리뷰당 결제(1달러 또는 3달러)하며, Cursor Bugbot은 리뷰당 평균 1.00–1.50달러입니다",
    "sanj.dev의 2025년 비교에서 Snyk Code는 AI 생성 코드 부문 92/100을 받았습니다",
    "프롬프트 범위를 정하세요: 로직 버그, 보안, 성능을 검토하고 스타일은 린터에 맡깁니다"
  ]
}

const BUILD_CHECKS = {
  "en": [
    "AI code can call unreal APIs, import fake packages and break requirements",
    "Layer the gates: pre-commit, pull request, CI, security and runtime",
    "A package that exists is not automatically safe: check it and lock it",
    "Prove each gate blocks a bad merge and measure false positives"
  ],
  "de": [
    "KI-Code kann APIs erfinden, falsche Pakete laden und Anforderungen verletzen",
    "Gates schichten: Pre-Commit, Pull Request, CI, Sicherheit und Laufzeit",
    "Ein existierendes Paket ist nicht automatisch sicher: prüfen und fixieren",
    "Belegen, dass jedes Gate blockiert, und False Positives messen"
  ],
  "es": [
    "El código de IA puede inventar APIs y paquetes e incumplir requisitos",
    "Gates por capas: pre-commit, pull request, CI, seguridad y ejecución",
    "Que un paquete exista no lo hace seguro: revísalo y fíjalo",
    "Demuestra que cada gate bloquea y mide los falsos positivos"
  ],
  "fr": [
    "Le code IA peut inventer des API et des packages et violer les exigences",
    "Gates par couches : pre-commit, pull request, CI, sécurité et production",
    "Un package existant n’est pas forcément sûr : vérifiez-le et verrouillez-le",
    "Prouvez que chaque gate bloque et mesurez les faux positifs"
  ],
  "ja": [
    "AI生成コードは架空のAPIやパッケージを使い、要件を破ることがある",
    "ゲートを重ねる：プリコミット、PR、CI、セキュリティ、ランタイム",
    "実在するパッケージでも安全とは限らない：確認して固定する",
    "各ゲートがマージを止めることを確かめ、偽陽性を測る"
  ],
  "pt": [
    "Código de IA pode inventar APIs e pacotes e violar requisitos",
    "Gates em camadas: pre-commit, pull request, CI, segurança e execução",
    "Um pacote existir não o torna seguro: verifique e fixe a versão",
    "Prove que cada gate bloqueia e meça os falsos positivos"
  ],
  "ar": [
    "قد يخترع كود الذكاء الاصطناعي واجهات وحزمًا ويخالف المتطلبات",
    "بوابات متعددة الطبقات: pre-commit وطلب السحب وCI والأمان والتشغيل",
    "وجود الحزمة لا يعني أنها آمنة: دقّقها وثبّت إصدارها",
    "أثبت أن كل بوابة تمنع الدمج وقِس الإيجابيات الكاذبة"
  ],
  "zh": [
    "AI代码可能调用不存在的API、引入虚假软件包并违背需求",
    "分层门控：预提交、拉取请求、CI、安全和运行时",
    "软件包存在并不代表安全：核查并锁定版本",
    "验证每道门控确实能阻止合并，并测量误报"
  ],
  "ko": [
    "AI 코드는 없는 API와 패키지를 쓰고 요구사항을 어길 수 있습니다",
    "게이트 계층화: pre-commit, PR, CI, 보안, 런타임",
    "패키지가 있다고 안전하지는 않습니다: 확인하고 버전을 고정하십시오",
    "각 게이트가 병합을 막는지 확인하고 오탐을 측정하십시오"
  ]
}

const PAGES = [
  { slug: 'prompt-engineering-setup-small-teams', image: 'prompt-engineering-setup-small-teams-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'prompt-engineering-history', image: 'prompt-engineering-history-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'ai-powered-research', image: 'ai-powered-research-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'rag-explained', image: 'rag-explained-overview', quote: true },
  { slug: 'tree-of-thought-react', image: 'tree-of-thought-react-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4).map((t) => t.replaceAll('`', '')) },
  { slug: 'build-a-prompt-library', image: 'build-a-prompt-library-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'build-quality-checks', image: 'build-quality-checks-overview', bullets: (_a, lang) => BUILD_CHECKS[lang] },
  { slug: 'tokens-costs-limits', image: 'tokens-costs-limits-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'ai-code-review', image: 'ai-code-review-overview', bullets: (_a, lang) => CODE_REVIEW[lang] },
  { slug: 'fundamentals-of-prompt-optimization', image: 'fundamentals-of-prompt-optimization-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'prompt-building-blocks', image: 'prompt-building-blocks-5-blocks-overview', bullets: (a) => a.sections.tldr.items.slice(0, 5) },
  { slug: 'control-the-output', image: 'control-the-output-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'single-prompt-method', image: 'single-prompt-method-overview', quote: true },
  { slug: 'prompt-engineering-glossary', image: 'prompt-engineering-glossary-overview', quoteLangs: LANGS },
  { slug: 'best-prompt-optimization-tools-teams', image: 'best-prompt-optimization-tools-teams-overview', quote: true },
  { slug: 'best-tools-structured-output', image: 'best-tools-structured-output-overview', quote: true },
  { slug: 'chain-of-thought-prompting', image: 'chain-of-thought-prompting-overview', quote: true },
  { slug: 'prompt-with-images', image: 'prompt-with-images-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'constrained-prompting', image: 'constrained-prompting-overview', quoteLangs: ['ja', 'zh'], bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'prompt-for-speed', image: 'prompt-for-speed-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'which-framework-to-use', image: 'which-framework-to-use-overview', quoteLangs: LANGS },
  { slug: 'best-prompt-engineering-ides', image: 'best-prompt-engineering-ides-overview', quoteLangs: LANGS },
  { slug: 'prompt-evaluation-metrics', image: 'prompt-evaluation-metrics-overview', bullets: (a) => a.sections.tldr.items.slice(0, 4) },
  { slug: 'prompts-for-reliable-structured-data', image: 'prompts-for-reliable-structured-data-overview', bullets: (a, lang) => (a.sections.tldr?.items ?? a.sections.keyTakeaways.content).slice(0, ['es', 'fr'].includes(lang) ? 3 : 4) },
]

// Short table cells for the building-blocks quick reference (only these four locales use this image).
const QUICK_REF = {
  en: ['5 Building Blocks: Quick Reference', 'When to use what', ['Point', 'Detail'], [['Minimum viable prompt', 'Task + Output Format (2 blocks)'], ['High-value addition', 'One constraint can reduce hallucination risk'], ['Maps to', 'CRAFT, CO-STAR, SPECS, RTF and similar']], 'Different framework names, largely overlapping elements.'],
  de: ['5 Bausteine: Schnellreferenz', 'Wann was verwenden', ['Punkt', 'Detail'], [['Minimaler brauchbarer Prompt', 'Aufgabe + Ausgabeformat (2 Bausteine)'], ['Nützliche Ergänzung', 'Eine Einschränkung kann das Halluzinationsrisiko senken'], ['Entspricht', 'CRAFT, CO-STAR, SPECS, RTF und ähnlichen']], 'Unterschiedliche Namen, weitgehend überlappende Elemente.'],
  fr: ['5 blocs : référence rapide', 'Quand utiliser quoi', ['Point', 'Détail'], [['Prompt minimum viable', 'Tâche + Format de sortie (2 blocs)'], ['Ajout utile', 'Une contrainte peut réduire le risque d’hallucination'], ['Correspond à', 'CRAFT, CO-STAR, SPECS, RTF et similaires']], 'Noms différents, éléments qui se recoupent largement.'],
  ko: ['5가지 구성 요소: 빠른 참조', '언제 무엇을 사용할지', ['항목', '세부 내용'], [['최소한의 실용적 프롬프트', '작업 + 출력 형식 (2개 요소)'], ['유용한 추가 요소', '제약 조건 하나로 환각 위험을 줄일 수 있습니다'], ['대응 관계', 'CRAFT, CO-STAR, SPECS, RTF 등']], '이름은 다르지만 요소가 상당 부분 겹칩니다.'],
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')

const FONTS = {
  ja: '"Hiragino Sans", "Hiragino Kaku Gothic ProN"',
  zh: '"PingFang SC", "Hiragino Sans GB"',
  ko: '"Apple SD Gothic Neo"',
  ar: '"SF Arabic", "Geeza Pro"',
}

function shell(lang, body) {
  const font = `${FONTS[lang] ? FONTS[lang] + ', ' : ''}"Helvetica Neue", Arial, sans-serif`
  return `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:675px;overflow:hidden;background:#fff;color:#1f2430;font-family:${font};word-break:${lang === 'ko' ? 'keep-all' : 'normal'}}
.page{position:relative;overflow:hidden;width:1200px;height:675px;display:flex;flex-direction:column}
.c1,.c2{position:absolute;border-radius:50%}
.c1{width:260px;height:260px;inset-inline-end:-60px;top:150px;background:#f6f4fb}
.c2{width:170px;height:170px;inset-inline-start:-40px;bottom:-60px;background:#fffaf3}
header{background:#674ea7;color:#fff;padding:28px 60px 24px;position:relative}
h1{font-size:34px;font-weight:600;line-height:1.28;display:flex;gap:18px;align-items:center}
.mark{flex:none;display:flex;gap:3px}.mark i{width:5px;height:28px;background:#fff}.mark i:nth-child(n+3){opacity:.55}
.sub{margin-top:12px;font-size:19px;line-height:1.45;color:#ece8f6}
main{flex:1;position:relative;display:flex;flex-direction:column;justify-content:center;padding:8px 60px 40px}
ol{list-style:none;display:flex;flex-direction:column;gap:24px}
li{display:flex;gap:18px;align-items:flex-start;font-size:23px;line-height:1.45}
li .n{flex:none;width:32px;height:32px;border-radius:6px;background:#f1eef9;color:#674ea7;font-size:16px;display:flex;align-items:center;justify-content:center}
li b{font-weight:500;color:#674ea7}
blockquote{border-inline-start:4px solid #674ea7;padding-inline-start:26px;font-size:32px;line-height:1.6;max-width:1010px}
table{width:100%;border-collapse:collapse;font-size:21px}
th{font-size:15px;font-weight:400;color:#7a7f8c;text-align:start;padding:0 0 12px;border-bottom:2px solid #e5e3ee}
td{padding:22px 12px 22px 0;border-bottom:1px solid #eeecf5}td+td{color:#674ea7}
footer{position:relative;display:flex;justify-content:space-between;padding:0 60px 28px;font-size:15px;color:#7a7f8c}
</style></head><body><div class="page"><div class="c1"></div><div class="c2"></div>${body}</div></body></html>`
}

const footer = (left) => `<footer><span><bdi>${esc(left)}</bdi></span><span dir="ltr">promptquorum.com</span></footer>`
const head = (title, sub) => `<header><h1><span class="mark"><i></i><i></i><i></i><i></i></span><span>${esc(title)}</span></h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}</header>`

const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {})
const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
const problems = []

async function render(lang, html, name) {
  await page.setContent(html, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  // Fail loudly if the text does not fit between header and footer.
  const overflow = await page.evaluate(() => {
    const main = document.querySelector('main')
    const content = main.firstElementChild.getBoundingClientRect()
    const box = main.getBoundingClientRect()
    return content.bottom > box.bottom || content.top < box.top || content.left < 0 || content.right > 1200 || document.querySelector('footer').getBoundingClientRect().bottom > 675
  })
  if (overflow) problems.push(name)
  await sharp(await page.screenshot()).webp({ lossless: true, effort: 6 }).toFile(path.join(ROOT, 'public/images', `${name}.webp`))
}

// Pass article slugs as arguments to re-render only those pages.
const only = process.argv.slice(2)
for (const spec of PAGES.filter((p) => !only.length || only.includes(p.slug))) {
  const article = await loadArticle(spec.slug)
  for (const lang of LANGS) {
    const a = article[lang]
    const quote = spec.quote || spec.quoteLangs?.includes(lang)
    const body = quote
      ? `<main><blockquote>${esc(a.metaDescription)}</blockquote></main>`
      : `<main><ol>${spec.bullets(a, lang).map((t, i) => `<li><span class="n">${i + 1}</span><span>${inline(t)}</span></li>`).join('')}</ol></main>`
    await render(lang, shell(lang, head(a.title, spec.quote ? '' : a.metaDescription ?? a.intro) + body + footer('Prompt Engineering Guide')), `${spec.image}-hero-${lang}`)
  }
}

for (const [lang, [title, sub, cols, rows, note]] of Object.entries(only.length ? {} : QUICK_REF)) {
  const table = `<table><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  await render(lang, shell(lang, head(title, sub) + `<main>${table}</main>` + footer(note)), `prompt-building-blocks-quick-reference-hero-${lang}`)
}

await browser.close()
fs.rmSync(TMP, { recursive: true, force: true })
if (problems.length) {
  console.error('Text overflows:', problems.join(', '))
  process.exit(1)
}
console.log('Rendered all overview images.')
