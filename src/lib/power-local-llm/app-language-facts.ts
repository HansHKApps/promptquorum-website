// Builds the "languages and smallest LLM" block of an app review page from its tile record, in the page
// language. Server-side only (the dictionary stays out of the client bundle). An app without data returns
// undefined, so its page does not change. Never states that a language is unsupported.
import type { Language } from '@/lib/blog/blogContent'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import type { ProcessingLanguageKind, ToolFactSource, ToolLanguages, ToolRecord, ToolSmallestLlm } from './apps/types'

export interface AppLanguageFactsRow {
  key: string
  label: string
  lines: string[]
  sourceUrl: string
  sourceLabel: string
}

export interface AppLanguageFacts {
  title: string
  rows: AppLanguageFactsRow[]
}

interface Copy {
  titleBoth: string
  titleLanguages: string
  llm: string
  menu: string
  processing: Record<ProcessingLanguageKind, string>
  andMore: (list: string) => string
  count: (n: string) => string
  minimum: string
  named: string
  notStated: string
  notApplicable: string
  otherModel: string
  params: (v: string) => string
  download: (v: string) => string
  memory: (v: string) => string
  external: (list: string) => string
  source: (date: string) => string
}

const COPY: Record<Language, Copy> = {
  en: {
    titleBoth: 'Languages and smallest LLM',
    titleLanguages: 'Languages',
    llm: 'Smallest LLM',
    menu: 'Menu languages',
    processing: { speech: 'Speech recognition languages', translation: 'Translation languages', voices: 'Voice languages' },
    andMore: (l) => `${l} and more`,
    count: (n) => `${n} languages`,
    minimum: 'Minimum stated by the maker',
    named: 'Smallest model the maker names as working (not a stated minimum)',
    notStated: 'No minimum stated by the maker',
    notApplicable: 'Not applicable: the app uses no LLM',
    otherModel: 'Smallest model the maker names for it',
    params: (v) => `${v} parameters`,
    download: (v) => `download ${v}`,
    memory: (v) => `memory needed ${v}`,
    external: (l) => `Connects to external model servers: ${l}. That does not mean every small model works well with it.`,
    source: (d) => `Source, read ${d}`,
  },
  de: {
    titleBoth: 'Sprachen und kleinstes LLM',
    titleLanguages: 'Sprachen',
    llm: 'Kleinstes LLM',
    menu: 'Menüsprachen',
    processing: { speech: 'Sprachen der Spracherkennung', translation: 'Übersetzungssprachen', voices: 'Sprachen der Stimmen' },
    andMore: (l) => `${l} und weitere`,
    count: (n) => `${n} Sprachen`,
    minimum: 'Vom Hersteller genanntes Minimum',
    named: 'Kleinstes Modell, das der Hersteller als lauffähig nennt (kein angegebenes Minimum)',
    notStated: 'Der Hersteller nennt kein Minimum',
    notApplicable: 'Nicht zutreffend: Die App nutzt kein LLM',
    otherModel: 'Kleinstes Modell, das der Hersteller dafür nennt',
    params: (v) => `${v} Parameter`,
    download: (v) => `Download ${v}`,
    memory: (v) => `Speicherbedarf ${v}`,
    external: (l) => `Verbindet sich mit externen Modellservern: ${l}. Das heißt nicht, dass jedes kleine Modell damit gut funktioniert.`,
    source: (d) => `Quelle, gelesen am ${d}`,
  },
  fr: {
    titleBoth: 'Langues et plus petit LLM',
    titleLanguages: 'Langues',
    llm: 'Plus petit LLM',
    menu: 'Langues des menus',
    processing: { speech: 'Langues de reconnaissance vocale', translation: 'Langues de traduction', voices: 'Langues des voix' },
    andMore: (l) => `${l} et d’autres`,
    count: (n) => `${n} langues`,
    minimum: 'Minimum indiqué par l’éditeur',
    named: 'Plus petit modèle que l’éditeur cite comme fonctionnel (ce n’est pas un minimum indiqué)',
    notStated: 'Aucun minimum indiqué par l’éditeur',
    notApplicable: 'Sans objet : l’application n’utilise pas de LLM',
    otherModel: 'Plus petit modèle que l’éditeur cite pour cette application',
    params: (v) => `${v} paramètres`,
    download: (v) => `téléchargement ${v}`,
    memory: (v) => `mémoire requise ${v}`,
    external: (l) => `Se connecte à des serveurs de modèles externes : ${l}. Cela ne signifie pas que tous les petits modèles fonctionnent bien avec elle.`,
    source: (d) => `Source, consultée le ${d}`,
  },
  es: {
    titleBoth: 'Idiomas y LLM más pequeño',
    titleLanguages: 'Idiomas',
    llm: 'LLM más pequeño',
    menu: 'Idiomas de los menús',
    processing: { speech: 'Idiomas de reconocimiento de voz', translation: 'Idiomas de traducción', voices: 'Idiomas de las voces' },
    andMore: (l) => `${l} y más`,
    count: (n) => `${n} idiomas`,
    minimum: 'Mínimo indicado por el desarrollador',
    named: 'Modelo más pequeño que el desarrollador cita como funcional (no es un mínimo indicado)',
    notStated: 'El desarrollador no indica un mínimo',
    notApplicable: 'No aplica: la app no usa ningún LLM',
    otherModel: 'Modelo más pequeño que el desarrollador cita para la app',
    params: (v) => `${v} parámetros`,
    download: (v) => `descarga ${v}`,
    memory: (v) => `memoria necesaria ${v}`,
    external: (l) => `Se conecta a servidores de modelos externos: ${l}. Eso no significa que cualquier modelo pequeño funcione bien con ella.`,
    source: (d) => `Fuente, consultada el ${d}`,
  },
  pt: {
    titleBoth: 'Idiomas e menor LLM',
    titleLanguages: 'Idiomas',
    llm: 'Menor LLM',
    menu: 'Idiomas dos menus',
    processing: { speech: 'Idiomas de reconhecimento de fala', translation: 'Idiomas de tradução', voices: 'Idiomas das vozes' },
    andMore: (l) => `${l} e outros`,
    count: (n) => `${n} idiomas`,
    minimum: 'Mínimo informado pelo desenvolvedor',
    named: 'Menor modelo que o desenvolvedor cita como funcional (não é um mínimo informado)',
    notStated: 'O desenvolvedor não informa um mínimo',
    notApplicable: 'Não se aplica: o app não usa LLM',
    otherModel: 'Menor modelo que o desenvolvedor cita para o app',
    params: (v) => `${v} parâmetros`,
    download: (v) => `download de ${v}`,
    memory: (v) => `memória necessária ${v}`,
    external: (l) => `Conecta-se a servidores de modelos externos: ${l}. Isso não significa que todo modelo pequeno funcione bem com ele.`,
    source: (d) => `Fonte, consultada em ${d}`,
  },
  ja: {
    titleBoth: '対応言語と最小LLM',
    titleLanguages: '対応言語',
    llm: '最小LLM',
    menu: 'メニューの言語',
    processing: { speech: '音声認識の言語', translation: '翻訳の言語', voices: '音声（読み上げ）の言語' },
    andMore: (l) => `${l} ほか`,
    count: (n) => `${n}言語`,
    minimum: '開発元が明記している最小要件',
    named: '開発元が動作例として挙げる最小のモデル（明記された最小要件ではありません）',
    notStated: '開発元は最小要件を明記していません',
    notApplicable: '該当なし：このアプリはLLMを使いません',
    otherModel: '開発元がこのアプリ向けに挙げる最小のモデル',
    params: (v) => `パラメータ数 ${v}`,
    download: (v) => `ダウンロード ${v}`,
    memory: (v) => `必要メモリ ${v}`,
    external: (l) => `外部のモデルサーバーに接続できます：${l}。どの小型モデルでも快適に動くという意味ではありません。`,
    source: (d) => `出典（${d}に確認）`,
  },
  zh: {
    titleBoth: '支持语言与最小 LLM',
    titleLanguages: '支持语言',
    llm: '最小 LLM',
    menu: '界面语言',
    processing: { speech: '语音识别语言', translation: '翻译语言', voices: '语音合成语言' },
    andMore: (l) => `${l}等`,
    count: (n) => `${n} 种语言`,
    minimum: '开发者注明的最低要求',
    named: '开发者列举的可用最小模型（并非注明的最低要求）',
    notStated: '开发者未注明最低要求',
    notApplicable: '不适用：该应用不使用 LLM',
    otherModel: '开发者为该应用列举的最小模型',
    params: (v) => `${v} 参数`,
    download: (v) => `下载大小 ${v}`,
    memory: (v) => `所需内存 ${v}`,
    external: (l) => `可连接外部模型服务器：${l}。这并不代表任何小模型都能运行良好。`,
    source: (d) => `来源（${d}查阅）`,
  },
  ar: {
    titleBoth: 'اللغات وأصغر نموذج LLM',
    titleLanguages: 'اللغات',
    llm: 'أصغر نموذج LLM',
    menu: 'لغات القوائم',
    processing: { speech: 'لغات التعرّف على الكلام', translation: 'لغات الترجمة', voices: 'لغات الأصوات' },
    andMore: (l) => `${l} وغيرها`,
    count: (n) => `عدد اللغات: ${n}`,
    minimum: 'الحد الأدنى الذي يذكره المطوّر',
    named: 'أصغر نموذج يذكر المطوّر أنه يعمل (وليس حدًا أدنى معلنًا)',
    notStated: 'لا يذكر المطوّر حدًا أدنى',
    notApplicable: 'لا ينطبق: التطبيق لا يستخدم نموذج LLM',
    otherModel: 'أصغر نموذج يذكره المطوّر لهذا التطبيق',
    params: (v) => `المعاملات: ${v}`,
    download: (v) => `حجم التنزيل: ${v}`,
    memory: (v) => `الذاكرة المطلوبة: ${v}`,
    external: (l) => `يتصل بخوادم نماذج خارجية: ${l}. هذا لا يعني أن كل نموذج صغير يعمل معه جيدًا.`,
    source: (d) => `المصدر، اطُّلع عليه في ${d}`,
  },
  ko: {
    titleBoth: '지원 언어와 최소 LLM',
    titleLanguages: '지원 언어',
    llm: '최소 LLM',
    menu: '메뉴 언어',
    processing: { speech: '음성 인식 언어', translation: '번역 언어', voices: '음성(TTS) 언어' },
    andMore: (l) => `${l} 등`,
    count: (n) => `${n}개 언어`,
    minimum: '개발사가 명시한 최소 사양',
    named: '개발사가 작동한다고 언급한 가장 작은 모델(명시된 최소 사양은 아닙니다)',
    notStated: '개발사가 최소 사양을 명시하지 않았습니다',
    notApplicable: '해당 없음: 이 앱은 LLM을 사용하지 않습니다',
    otherModel: '개발사가 이 앱에 대해 언급한 가장 작은 모델',
    params: (v) => `파라미터 ${v}`,
    download: (v) => `다운로드 ${v}`,
    memory: (v) => `필요 메모리 ${v}`,
    external: (l) => `외부 모델 서버에 연결할 수 있습니다: ${l}. 모든 소형 모델이 잘 작동한다는 뜻은 아닙니다.`,
    source: (d) => `출처(${d} 확인)`,
  },
}

const locale = (lang: Language): string => (lang === 'pt' ? 'pt-BR' : lang)

const joinList = (items: string[], lang: Language): string => {
  if (lang === 'zh' || lang === 'ja') return items.join('、')
  return items.join(lang === 'ar' ? '، ' : ', ')
}

function languageLine(entry: ToolLanguages, lang: Language): string | undefined {
  const t = COPY[lang]
  const names = new Intl.DisplayNames([locale(lang)], { type: 'language' })
  const list = entry.codes?.length ? joinList(entry.codes.map((c) => names.of(c) ?? c), lang) : ''
  const shown = list && entry.andMore ? t.andMore(list) : list
  const total = entry.count ? t.count(entry.count) : ''
  if (total && shown) return `${total}: ${shown}`
  return total || shown || undefined
}

function llmLines(llm: ToolSmallestLlm, lang: Language): string[] {
  const t = COPY[lang]
  const lines: string[] = []
  const size = (v: string) => (lang === 'de' ? v.replace(/(\d)\.(\d)/g, '$1,$2') : v)
  const describe = (m: { model: string; paramSize?: string; downloadSize?: string; memoryNeed?: string }) =>
    joinList([m.model, m.paramSize && t.params(size(m.paramSize)), m.downloadSize && t.download(size(m.downloadSize)), m.memoryNeed && t.memory(size(m.memoryNeed))].filter((v): v is string => Boolean(v)), lang)

  if (llm.basis === 'not-stated') lines.push(t.notStated)
  else if (llm.basis === 'not-applicable') {
    lines.push(t.notApplicable)
    if (llm.model) lines.push(`${t.otherModel}: ${describe({ ...llm, model: llm.model })}`)
  } else {
    lines.push(describe(llm), llm.basis === 'stated-minimum' ? t.minimum : t.named)
  }
  if (llm.externalServers?.length) lines.push(t.external(joinList(llm.externalServers, lang)))
  return lines
}

export function buildAppLanguageFacts(app: ToolRecord, lang: Language): AppLanguageFacts | undefined {
  const t = COPY[lang]
  const rows: AppLanguageFactsRow[] = []
  const add = (key: string, label: string, lines: string[], src: ToolFactSource) =>
    rows.push({ key, label, lines, sourceUrl: src.sourceUrl, sourceLabel: t.source(formatDisplayDate(src.readDate, lang)) })

  const languageRow = (key: string, label: string, entry: ToolLanguages) => {
    const line = languageLine(entry, lang)
    if (line) add(key, label, [line], entry)
  }
  if (app.menuLanguages) languageRow('menu', t.menu, app.menuLanguages)
  for (const entry of app.processingLanguages ?? []) languageRow(entry.kind, t.processing[entry.kind], entry)
  const hasLanguages = rows.length > 0
  if (app.smallestLlm) add('llm', t.llm, llmLines(app.smallestLlm, lang), app.smallestLlm)

  if (rows.length === 0) return undefined
  const title = !app.smallestLlm ? t.titleLanguages : hasLanguages ? t.titleBoth : t.llm
  return { title, rows }
}
