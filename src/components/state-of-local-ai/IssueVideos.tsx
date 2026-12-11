import type { Language } from '@/lib/blog/blogContent'
import { toOutputLocale } from '@/lib/i18n/constants'
import { PAGE_VIDEO_LABELS } from '@/lib/videos/labels'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { SOTA_Q4_2026_UPLOAD_DATE, sotaVideo, type SotaVideoKey } from '@/data/sota-q4-2026-videos'

// Videos exist for one issue so far.
const SLUG = '2026-q4'
const KEYS: SotaVideoKey[] = ['full', 'twoMin', 's1', 's2']
const SLOT = { full: 'full', twoMin: 'twoMin', s1: 'short', s2: 'short' } as const

const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`

/** VideoObject JSON-LD for the videos shown on this locale's page. */
export function issueVideoObjects(slug: string, lang: Language, description: string) {
  if (slug !== SLUG) return []
  return KEYS.map((key) => {
    const v = sotaVideo(lang, key)
    return {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: v.title,
      description,
      thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
      uploadDate: SOTA_Q4_2026_UPLOAD_DATE,
      duration: isoDuration(v.seconds),
      embedUrl: `https://www.youtube.com/embed/${v.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
      inLanguage: toOutputLocale(v.lang),
    }
  })
}

/** Full video, then the 2-minute version, then the two Shorts, with one AI note underneath. */
export function IssueVideos({ slug, lang, topic }: { slug: string; lang: Language; topic: string }) {
  if (slug !== SLUG) return null
  const labels = PAGE_VIDEO_LABELS[lang]
  const embed = (key: SotaVideoKey) => {
    const v = sotaVideo(lang, key)
    return (
      <YouTubeEmbed
        key={v.id}
        id={v.id}
        title={v.title}
        durationIso={isoDuration(v.seconds)}
        aspect={SLOT[key] === 'short' ? '9:16' : '16:9'}
        slot={SLOT[key]}
        lang={lang}
        // The two Shorts share a kind label; their own titles keep the play buttons apart.
        topic={SLOT[key] === 'short' ? v.title : topic}
        grouped
        ownLanguage={v.lang === lang}
      />
    )
  }
  return (
    <div className="mb-10 no-print">
      <h2 className="mb-0 text-xl font-semibold text-text-primary">{labels.sectionHeading}</h2>
      {embed('full')}
      <div className="mx-auto max-w-xl">{embed('twoMin')}</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
        {embed('s1')}
        {embed('s2')}
      </div>
      <p className="text-center text-sm text-text-muted">{labels.aiNote}</p>
    </div>
  )
}
