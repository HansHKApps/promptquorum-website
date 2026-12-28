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

export function getTopLinks(cluster: string, slug: string, lang: string): TopLink[] {
  const meta = META[lang]
  if (!meta) return []
  const prefix = lang === 'en' ? '' : `/${lang}`
  return (PLAN[`/${cluster}/${slug}`] ?? []).flatMap((path) => {
    const entry = meta[path]
    return entry ? [{ href: `${prefix}${path}`, title: entry[0], image: entry[1] }] : []
  })
}
