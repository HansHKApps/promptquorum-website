'use client'

import { useEffect, useRef, type IframeHTMLAttributes } from 'react'
import { trackVideoPlay } from '@/lib/tracking/video'

/**
 * Plain YouTube iframe (section.youtubeUrl) that reports `video_play`. A click inside a cross-origin iframe
 * is invisible to the page, but it moves focus there: the window blurs and the iframe becomes the active
 * element. So this counts the first click into the player, once per page view.
 */
export function TrackedYouTubeIframe({ src, ...props }: IframeHTMLAttributes<HTMLIFrameElement> & { src: string }) {
  const ref = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const videoId = /\/embed\/([A-Za-z0-9_-]{11})/.exec(src)?.[1]
    if (!videoId) return
    let timer = 0
    let sent = false
    const onBlur = () => {
      // activeElement updates just after the blur event.
      timer = window.setTimeout(() => {
        if (sent || document.activeElement !== ref.current) return
        sent = true
        trackVideoPlay(videoId, 'full')
      }, 0)
    }
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('blur', onBlur)
      window.clearTimeout(timer)
    }
  }, [src])

  return <iframe ref={ref} src={src} {...props} />
}
