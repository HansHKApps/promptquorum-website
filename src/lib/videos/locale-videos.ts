// Videos spoken in the page's own language (src/data/locale-videos.json). Only ko and ja have entries.
import data from '@/data/locale-videos.json'

export interface LocaleVideo {
  id: string
  kind: 'long' | 'twoMin' | 'short'
  /** YouTube title, already in the page language. */
  title: string
  description: string
  uploadDate: string
  seconds: number
}

/** `key` = article slug, 'academy' or 'directory'. Order in the data file: long, 2-minute, Shorts. */
export function localeVideos(key: string, lang: string): LocaleVideo[] {
  return (data as unknown as Record<string, Record<string, LocaleVideo[]>>)[key]?.[lang] ?? []
}

export const localeVideoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`

export function localeVideoObjects(key: string, lang: string) {
  return localeVideos(key, lang).map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`],
    uploadDate: v.uploadDate,
    duration: localeVideoDuration(v.seconds),
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    inLanguage: lang,
  }))
}
