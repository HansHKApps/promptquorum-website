// YouTube videos embedded on articles (PromptQuorum channel, uploaded 2026-12-07).
// IDs verified against https://www.youtube.com/oembed on 2026-12-07 (titles match).
// Titles stay English (they are the YouTube titles); only the caption label is localized
// (see ./labels.ts). Placement is keyed by article slug, so article text files stay untouched.

import pageVideos from '@/data/page-videos.json'
import { MATH_SHORT_24GB, MATH_SHORT_24GB_PAGES } from '@/data/math-short-24gb'
import { PAGE_VIDEO_LABELS, type VideoLabelLang } from './labels'

export type VideoAspect = '16:9' | '9:16'

export interface ArticleVideo {
  id: string
  /** English YouTube title, shown verbatim in every locale. */
  title: string
  /** One-sentence English description for VideoObject JSON-LD. */
  description: string
  /** ISO 8601 duration. */
  durationIso: string
  aspect: VideoAspect
  uploadDate: string
  /** Set for entries from page-videos.json: drives the localized kind label, alt text and the YouTube fallback link. */
  slot?: 'twoMin' | 'full' | 'short'
  /** Replaces the default caption label (which says the audio is English). */
  caption?: string
}

export const VIDEOS: Record<string, ArticleVideo> = {
  D3xPxCc2RrU: {
    id: 'D3xPxCc2RrU',
    title: 'Local LLM hardware guide: the complete walkthrough (VRAM, GPUs, Macs)',
    description: 'A seven-minute walkthrough of how much VRAM, which GPUs and which Macs you need to run local LLMs.',
    durationIso: 'PT7M3S',
    aspect: '16:9',
    uploadDate: '2026-12-07',
  },
  dxblvnTSEss: {
    id: 'dxblvnTSEss',
    title: 'Which hardware runs which AI model? 8 GB to 128 GB',
    description: 'A two-minute overview of which local AI models fit hardware from 8 GB to 128 GB of memory.',
    durationIso: 'PT2M19S',
    aspect: '16:9',
    uploadDate: '2026-12-07',
  },
  '4-7g4Qtp5mA': {
    id: '4-7g4Qtp5mA',
    title: "A Mac can run the AI model a 24 GB GPU can't",
    description: 'A 33-second short on how unified memory lets a Mac load a local AI model that does not fit in 24 GB of GPU VRAM.',
    durationIso: 'PT33S',
    aspect: '9:16',
    uploadDate: '2026-12-07',
  },
  'iZkAoo-y0K8': {
    id: 'iZkAoo-y0K8',
    title: 'Uncensored LLMs explained: abliteration, Heretic, models, risks and the law',
    description: 'A video explainer on how uncensored local LLMs are made (abliteration, Heretic), which models exist, and the risks and legal questions.',
    durationIso: 'PT7M34S',
    aspect: '16:9',
    uploadDate: '2026-12-07',
  },
  NFJtlTIFVf4: {
    id: 'NFJtlTIFVf4',
    title: 'Which uncensored local AI model fits your PC? 8 GB to 24 GB',
    description: 'A short guide to which uncensored local AI model fits a PC with 8 GB to 24 GB of VRAM.',
    durationIso: 'PT1M42S',
    aspect: '16:9',
    uploadDate: '2026-12-07',
  },
  '4pf1zQctNXY': {
    id: '4pf1zQctNXY',
    title: 'Downloading an uncensored AI model? This file type can run code',
    description: 'A short warning that pickle-based model file formats can execute code when loaded, and which formats are safer.',
    durationIso: 'PT34S',
    aspect: '16:9',
    uploadDate: '2026-12-07',
  },
  'u-IECRWjZeU': {
    id: 'u-IECRWjZeU',
    title: 'DiffusionBear review: free local AI image generator for Mac (specs, licenses, catches)',
    description: 'A five-minute review of DiffusionBear, a free local AI image generator for Mac, covering specs, licenses and catches.',
    durationIso: 'PT4M59S',
    aspect: '16:9',
    uploadDate: '2026-12-07',
  },
  suFV98DP1Wk: {
    id: 'suFV98DP1Wk',
    title: 'DiffusionBear for Mac: free local AI image generator in 40 seconds',
    description: 'A 40-second summary of DiffusionBear, a free local AI image generator for Mac.',
    durationIso: 'PT40S',
    aspect: '16:9',
    uploadDate: '2026-12-07',
  },
}

/** 'afterIntro' = directly under the intro paragraph; otherwise the section key after which the video renders. */
export type VideoPlacement = 'afterIntro' | string

export interface PageVideo {
  videoId: string
  placement: VideoPlacement
}

export const PAGE_VIDEOS: Record<string, PageVideo[]> = {
  'local-llm-hardware-guide': [
    { videoId: 'D3xPxCc2RrU', placement: 'afterIntro' },
    { videoId: 'dxblvnTSEss', placement: 'vramTiers' },
    { videoId: '4-7g4Qtp5mA', placement: 'mac' },
  ],
  'uncensored-llm-models': [
    { videoId: 'iZkAoo-y0K8', placement: 'afterIntro' },
    { videoId: 'NFJtlTIFVf4', placement: 'modelTable' },
    { videoId: '4pf1zQctNXY', placement: 'downloadSources' },
  ],
  'diffusionbear-review': [
    { videoId: 'u-IECRWjZeU', placement: 'afterIntro' },
    { videoId: 'suFV98DP1Wk', placement: 'verdict' },
  ],
}


// ---- Per-page summary + full videos (src/data/page-videos.json) ----
// Entries with an empty id are skipped at render time; scripts/validate-page-videos.mjs fails the build for them.
function isoDuration(sec: number): string {
  const m = Math.floor(sec / 60), s = sec % 60
  return `PT${m ? `${m}M` : ''}${s || !m ? `${s}S` : ''}`
}
for (const [slug, entry] of Object.entries(pageVideos as Record<string, any>)) {
  if (slug.startsWith('_')) continue
  const list: PageVideo[] = (PAGE_VIDEOS[slug] ??= [])
  for (const [slot, placement] of [['twoMin', 'afterIntro'], ['full', entry.full?.placement ?? 'afterIntro']] as const) {
    const e = entry[slot]
    if (!e?.id) continue
    VIDEOS[e.id] = { id: e.id, title: e.title, description: e.description, durationIso: isoDuration(e.durationSeconds), aspect: '16:9', uploadDate: e.uploadDate, slot }
    list.push({ videoId: e.id, placement })
    // The one Short a page shows (`embedShort`) sits directly after the 2-minute embed. The `shorts` lists are not rendered.
    const sh = entry.embedShort
    if (slot === 'twoMin' && sh?.id) {
      VIDEOS[sh.id] = { id: sh.id, title: sh.title, description: '', durationIso: isoDuration(sh.durationSeconds), aspect: '9:16', uploadDate: '', slot: 'short' }
      list.push({ videoId: sh.id, placement })
    }
  }
}

export function videosFor(slug: string, placement: VideoPlacement, lang = 'en'): ArticleVideo[] {
  const shared = (PAGE_VIDEOS[slug] ?? [])
    .filter((p) => p.placement === placement || p.placement.split('|').includes(placement))
    .map((p) => VIDEOS[p.videoId])
    .filter((v): v is ArticleVideo => Boolean(v))
  return MATH_SHORT_24GB_PAGES[slug] === placement ? [...shared, mathShort(lang)] : shared
}

/** The 24 GB Short in the page's own language. No VideoObject markup, like the other embedded Shorts. */
function mathShort(lang: string): ArticleVideo {
  const l = (lang in MATH_SHORT_24GB ? lang : 'en') as VideoLabelLang
  const v = MATH_SHORT_24GB[l]
  return { id: v.id, title: v.title, description: '', durationIso: isoDuration(v.seconds), aspect: '9:16', uploadDate: '', caption: PAGE_VIDEO_LABELS[l].aiNote }
}

export function allVideosFor(slug: string): ArticleVideo[] {
  return (PAGE_VIDEOS[slug] ?? []).map((p) => VIDEOS[p.videoId]).filter((v): v is ArticleVideo => Boolean(v))
}

/** VideoObject JSON-LD nodes for a page (same for every locale; name/description stay English like the video). */
export function buildVideoObjects(slug: string, inLanguage = 'en') {
  // Embedded Shorts carry no VideoObject markup (no verified upload date or description).
  return allVideosFor(slug).filter((v) => v.slot !== 'short').map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`],
    uploadDate: v.uploadDate,
    duration: v.durationIso,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    inLanguage,
  }))
}
