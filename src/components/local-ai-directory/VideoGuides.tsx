import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { directoryVideoDuration, liveDirectoryVideos } from '@/data/directory-videos'

/** "Video guides" on the English directory page: longer videos first, then the Shorts in a grid. */
export function VideoGuides() {
  const videos = liveDirectoryVideos()
  if (!videos.length) return null
  const embed = (v: (typeof videos)[number]) => (
    <YouTubeEmbed
      key={v.id}
      id={v.id}
      title={v.title}
      durationIso={directoryVideoDuration(v.seconds)}
      aspect={v.kind === 'short' ? '9:16' : '16:9'}
      caption="AI-generated narration and visuals"
    />
  )
  return (
    <section id="video-guides" aria-labelledby="video-guides-title" className="mb-10 scroll-mt-24">
      <h2 id="video-guides-title" className="text-2xl font-bold text-text-primary">Video guides</h2>
      {videos.filter((v) => v.kind !== 'short').map(embed)}
      <div className="grid grid-cols-2 gap-x-4 sm:grid-cols-3">{videos.filter((v) => v.kind === 'short').map(embed)}</div>
    </section>
  )
}
