// Cards near the top of each article: one list keyed by the English path, shown in every language.
// Server-only: import from pages and page helpers, never from a client component.
import plan from './plan.json'
import en from './meta.en.json'
import de from './meta.de.json'
import fr from './meta.fr.json'
import ja from './meta.ja.json'
import zh from './meta.zh.json'
import es from './meta.es.json'
import pt from './meta.pt.json'
import ar from './meta.ar.json'
import ko from './meta.ko.json'
import intext from './intext.json'
import auto from './auto.json'
import variants from './variants.json'

export interface TopLink {
  href: string
  title: string
  image?: string
  // True for the single sentence with a text link; `title` is then the sentence with [anchor].
  sentence?: boolean
}

type Meta = Record<string, string[]>

const PLAN: Record<string, string[]> = plan
const META: Record<string, Meta> = { en, de, fr, ja, zh, es, pt, ar, ko }
// Keyed by English path. Kept on the server so the whole file is never sent to the browser.
const INTEXT = intext as Record<string, Record<string, string>>
// Pages without a hand-written sentence: a short pointer whose anchor is the target's own title.
const AUTO: Record<string, string> = auto
const POINTERS: Record<string, string[]> = {
  en: ['Related guide: [{t}].', 'See also: [{t}].', 'Worth reading next: [{t}].', 'On a related topic: [{t}].'],
  de: ['Passender Beitrag: [{t}].', 'Siehe auch: [{t}].', 'Als Nächstes lesenswert: [{t}].', 'Zu einem verwandten Thema: [{t}].'],
  fr: ['Guide associé : [{t}].', 'Voir aussi : [{t}].', 'À lire ensuite : [{t}].', 'Sur un sujet proche : [{t}].'],
  ja: ['関連ガイド：[{t}]', 'あわせて読みたい：[{t}]', '次に読む記事：[{t}]', '関連するテーマ：[{t}]'],
  zh: ['相关指南：[{t}]', '另请参阅：[{t}]', '推荐继续阅读：[{t}]', '相近主题：[{t}]'],
  es: ['Guía relacionada: [{t}].', 'Consulta también: [{t}].', 'Para seguir leyendo: [{t}].', 'Sobre un tema cercano: [{t}].'],
  pt: ['Guia relacionado: [{t}].', 'Veja também: [{t}].', 'Para continuar lendo: [{t}].', 'Sobre um tema próximo: [{t}].'],
  ar: ['دليل ذو صلة: [{t}].', 'انظر أيضًا: [{t}].', 'للقراءة التالية: [{t}].', 'حول موضوع قريب: [{t}].'],
  ko: ['관련 가이드: [{t}]', '함께 보기: [{t}]', '다음으로 읽을 글: [{t}]', '비슷한 주제: [{t}]'],
}

// Extra wordings for the most linked targets, so one anchor text does not repeat on hundreds of pages.
const VARIANTS: Record<string, Record<string, string>[]> = variants

function hashOf(key: string): number {
  let hash = 0
  for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) | 0
  return Math.abs(hash)
}

function shortTitle(title: string): string {
  return title.split(/[:：]| [—–|] | \(|（/)[0].replace(/[[\]]/g, '').trim()
}

// Vary the wording: about half of the source pages show the part of the title before the subtitle.
function cardTitle(title: string, key: string): string {
  const short = title.split(/[:：]| [—–|] | \(|（/)[0].trim()
  let hash = 0
  for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) | 0
  return hash % 2 !== 0 && short.length >= 10 ? short : title
}

export function getTopLinks(cluster: string, slug: string, lang: string): TopLink[] {
  const meta = META[lang]
  if (!meta) return []
  const prefix = lang === 'en' ? '' : `/${lang}`
  const own = INTEXT[`/${cluster}/${slug}`]
  const sentence: TopLink[] = own?.[lang] ? [{ href: `${prefix}${own.to}`, title: own[lang], sentence: true }] : []
  const to = own ? undefined : AUTO[`/${cluster}/${slug}`]
  if (to && meta[to] && POINTERS[lang]) {
    const hash = hashOf(`${cluster}/${slug}`)
    const extra = VARIANTS[to] ?? []
    // Choice 0 uses the target's own title; the others use the extra wordings.
    const choice = hash % (extra.length + 1)
    const pointer = POINTERS[lang][hash % POINTERS[lang].length]
    const title = choice > 0 ? extra[choice - 1][lang] : pointer.replace('{t}', () => shortTitle(meta[to][0]))
    sentence.push({ href: `${prefix}${to}`, title, sentence: true })
  }
  const cards: TopLink[] = (PLAN[`/${cluster}/${slug}`] ?? []).flatMap((path) => {
    const entry = meta[path]
    return entry ? [{ href: `${prefix}${path}`, title: cardTitle(entry[0], `${cluster}/${slug}>${path}`), image: entry[1] }] : []
  })
  return [...sentence, ...cards]
}
