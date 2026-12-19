import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { localeVideos, localeVideoDuration, type LocaleVideo } from '@/lib/videos/locale-videos'
import { PAGE_VIDEO_LABELS, type VideoLabelLang } from '@/lib/videos/labels'

/** The page-language videos: long and 2-minute stacked, Shorts in a horizontally scrolling row. No heading. */
export function LocaleVideos({ videoKey, lang, className = '' }: { videoKey: string; lang: string; className?: string }) {
  const videos = localeVideos(videoKey, lang)
  if (!videos.length) return null
  const caption = PAGE_VIDEO_LABELS[lang as VideoLabelLang].aiNote
  const embed = (v: LocaleVideo) => (
    <YouTubeEmbed
      key={v.id}
      id={v.id}
      title={v.title}
      durationIso={localeVideoDuration(v.seconds)}
      aspect={v.kind === 'short' ? '9:16' : '16:9'}
      lang={lang}
      caption={caption}
      maxWidth={v.kind === 'short' ? 280 : undefined}
    />
  )
  const shorts = videos.filter((v) => v.kind === 'short')
  return (
    <div className={className} data-locale-videos={lang}>
      {videos.filter((v) => v.kind !== 'short').map(embed)}
      {shorts.length > 0 && (
        <div className="flex snap-x gap-4 overflow-x-auto px-1 pb-2">
          {shorts.map((v) => (
            <div key={v.id} className="mx-auto w-[240px] shrink-0 snap-start sm:w-[280px]">{embed(v)}</div>
          ))}
        </div>
      )}
    </div>
  )
}
