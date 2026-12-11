// Umami `video_play` event for every video embed. Cookieless, anonymous. Fired once, when the visitor starts a video.
import { localeAndCluster, sendWhenUmamiReady } from '@/lib/tracking/umami-events'

export type VideoFormat = 'short' | '2min' | 'full'

export function trackVideoPlay(videoId: string, format: VideoFormat): void {
  try {
    const page = window.location.pathname
    sendWhenUmamiReady('video_play', { video_id: videoId, format, page, locale: localeAndCluster(page).locale })
  } catch {
    // analytics must never block the visitor
  }
}
