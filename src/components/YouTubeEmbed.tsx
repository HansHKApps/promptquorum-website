'use client'

import { useState } from 'react'
import { VIDEO_LABELS, PAGE_VIDEO_LABELS, type VideoLabelLang } from '@/lib/videos/labels'
import type { VideoAspect } from '@/lib/videos/registry'
import { trackVideoPlay, type VideoFormat } from '@/lib/tracking/video'

interface Props {
  id: string
  title: string
  durationIso: string
  aspect: VideoAspect
  /** Caption label (localized); the English video title is appended. */
  caption?: string
  lang?: string
  /** Page-video mode (page-videos.json): localized kind label, thumbnail alt, caption and a plain YouTube link. */
  slot?: 'twoMin' | 'full' | 'short'
  /** The page's own localized H1. */
  topic?: string
  /** Part of a group that has its own heading and AI note: the caption shows only the kind. */
  grouped?: boolean
  /** The video is spoken in the page's language, so no "narration in English" note. */
  ownLanguage?: boolean
  /** Overrides the default width cap (320 vertical, 720 wide). */
  maxWidth?: number | string
}

/**
 * Click-to-load YouTube facade. Before the click there is NO request to YouTube/Google:
 * the thumbnail is a self-hosted copy (public/video-thumbs/<id>.jpg). The iframe, from
 * youtube-nocookie.com, is created only after the click. The aspect-ratio box is reserved
 * up front so layout shift is zero.
 */
export function YouTubeEmbed({ id, title, durationIso, aspect, caption, lang = 'en', slot, topic, grouped, ownLanguage, maxWidth }: Props) {
  const [active, setActive] = useState(false)
  const labels = VIDEO_LABELS[(lang as VideoLabelLang) in VIDEO_LABELS ? (lang as VideoLabelLang) : 'en']
  const pv = slot ? PAGE_VIDEO_LABELS[(lang as VideoLabelLang) in VIDEO_LABELS ? (lang as VideoLabelLang) : 'en'] : null
  const kind = pv ? { twoMin: pv.kindTwoMin, full: pv.kindFull, short: pv.kindShort }[slot!] : ''
  const vertical = aspect === '9:16'
  const label = pv
    ? [kind, !ownLanguage && pv.englishNarration, !grouped && pv.aiNote].filter(Boolean).join(' · ')
    : (caption ?? labels.caption)
  const heading = pv && topic ? `${kind}: ${topic}` : title
  const mins = /PT(?:(\d+)M)?(?:(\d+)S)?/.exec(durationIso)
  const duration = mins ? `${mins[1] ?? '0'}:${String(mins[2] ?? '0').padStart(2, '0')}` : ''

  // Embeds without a slot (registry.ts) are classed by shape and length.
  const seconds = mins ? Number(mins[1] ?? 0) * 60 + Number(mins[2] ?? 0) : 0
  const format: VideoFormat = slot
    ? ({ twoMin: '2min', full: 'full', short: 'short' } as const)[slot]
    : vertical || seconds <= 60 ? 'short' : seconds <= 150 ? '2min' : 'full'
  const play = () => {
    setActive(true)
    trackVideoPlay(id, format)
  }

  return (
    <>
    {pv && slot === 'twoMin' && !grouped && (
      <h2 className="mt-8 mb-0 text-xl font-semibold text-text-primary" dir={lang === 'ar' ? 'rtl' : undefined}>{pv.sectionHeading}</h2>
    )}
    <figure
      className="yt-embed my-8 mx-auto w-full"
      style={{ maxWidth: maxWidth ?? (vertical ? 320 : 720) }}
      data-video-id={id}
    >
      <div
        className="relative w-full overflow-hidden rounded-lg shadow-md bg-black"
        style={{ aspectRatio: vertical ? '9 / 16' : '16 / 9' }}
        dir="ltr"
      >
        {active ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={heading}
            loading="lazy"
            className="absolute inset-0 h-full w-full"
            allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={play}
            aria-label={pv && topic ? `${pv.playLabel}: ${kind} – ${topic}` : `${labels.play}: ${title}${duration ? ` (${duration})` : ''}`}
            className="group absolute inset-0 h-full w-full cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500"
          >
            <img
              src={`/video-thumbs/${id}.jpg`}
              alt={pv && topic ? `${pv.thumbAltPrefix}: ${kind} – ${topic}` : ''}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" aria-hidden="true" />
            <span
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600 shadow-lg transition-transform group-hover:scale-110"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-white"><path d="M8 5v14l11-7z" /></svg>
            </span>
            {duration && (
              <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white" aria-hidden="true">
                {duration}
              </span>
            )}
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-center text-sm text-text-secondary">
        {pv ? label : <>{label}: <bdi dir="ltr">{title}</bdi></>}
        {pv && (
          <>
            {' · '}
            <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">{pv.watchOnYouTube}</a>
          </>
        )}
      </figcaption>
    </figure>
    </>
  )
}
