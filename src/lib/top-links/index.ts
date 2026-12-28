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

export interface TopLink {
  href: string
  title: string
  image?: string
}

type Meta = Record<string, string[]>

const PLAN: Record<string, string[]> = plan
const META: Record<string, Meta> = { en, de, fr, ja, zh, es, pt, ar, ko }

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
  return (PLAN[`/${cluster}/${slug}`] ?? []).flatMap((path) => {
    const entry = meta[path]
    return entry ? [{ href: `${prefix}${path}`, title: cardTitle(entry[0], `${cluster}/${slug}>${path}`), image: entry[1] }] : []
  })
}
