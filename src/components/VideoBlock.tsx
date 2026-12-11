import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { videoDuration, type SiteVideo } from '@/data/site-videos'
import { PAGE_VIDEO_LABELS, VIDEO_BLOCK_LABELS, type VideoLabelLang } from '@/lib/videos/labels'

/** "Videos" section: long video first, then the 2-minute videos, then a horizontally scrolling Shorts row. */
export function VideoBlock({ videos, lang, className = '' }: { videos: SiteVideo[]; lang: string; className?: string }) {
  const l = (lang in VIDEO_BLOCK_LABELS ? lang : 'en') as VideoLabelLang
  const { heading, inEnglish } = VIDEO_BLOCK_LABELS[l]
  const caption = `${inEnglish} · ${PAGE_VIDEO_LABELS[l].aiNote}`
  const embed = (v: SiteVideo) => (
    <YouTubeEmbed
      key={v.id}
      id={v.id}
      title={v.title}
      durationIso={videoDuration(v.seconds)}
      aspect={v.kind === 'short' ? '9:16' : '16:9'}
      lang={l}
      caption={caption}
      maxWidth={v.kind === 'short' ? 280 : '100%'}
    />
  )
  const wide = [...videos.filter((v) => v.kind === 'long'), ...videos.filter((v) => v.kind === 'twoMin')]
  return (
    <section id="videos" aria-labelledby="videos-title" className={`scroll-mt-24 ${className}`}>
      <h2 id="videos-title" className="text-2xl font-bold tracking-tight text-text-primary">{heading}</h2>
      {wide.map(embed)}
      <h3 id="videos-shorts" className="mt-6 text-lg font-semibold text-text-primary">Shorts</h3>
      <div role="group" aria-labelledby="videos-shorts" className="flex snap-x gap-4 overflow-x-auto px-1 pb-2">
        {videos.filter((v) => v.kind === 'short').map((v) => (
          <div key={v.id} className="w-[240px] max-w-[280px] shrink-0 snap-start sm:w-[280px]">{embed(v)}</div>
        ))}
      </div>
    </section>
  )
}
