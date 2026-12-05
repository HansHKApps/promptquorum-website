// Real hardware photos for the banners. Every file is freely licensed (CC0 or CC BY) from Wikimedia Commons, never a retailer or
// vendor press image. CC BY requires the credit line (author, licence, link to the source); the banner shows it under the photo.
// Files were resized to 960x720 and cropped to 4:3 (the credit says so). Offers without a photo (vpn, software, smart-hub) use the
// large category symbol instead. Add a photo: put a licensed WebP in public/images/aff-banner/<offer-id>.webp and an entry here.
import type { OfferId } from './copy'

export interface BannerImage {
  src: string
  /** Neutral description of what the photo shows (alt text, English; the photo carries no text we translate). */
  alt: string
  /** Credit fields exist only for third-party photos; our own generated pictures carry none. */
  author?: string
  license?: 'CC0' | 'CC BY 3.0' | 'CC BY 4.0'
  page?: string
}

const f = (name: string) => `https://commons.wikimedia.org/wiki/File:${name}`

export const BANNER_IMAGES: Partial<Record<OfferId, BannerImage>> = {
  'gpu-24gb': { src: '/images/aff-banner/neon-gpu.webp', alt: 'Graphics card floating above a glossy floor with neon rings' },
  'gpu-budget': { src: '/images/aff-banner/neon-gpu.webp', alt: 'Graphics card floating above a glossy floor with neon rings' },
  'mini-pc': { src: '/images/aff-banner/neon-mini-pc.webp', alt: 'Compact mini PC floating above a glossy floor with neon rings' },
  mac: { src: '/images/aff-banner/mac.webp', alt: 'Apple Mac mini (M4, 2024)', author: 'Seasider53', license: 'CC BY 4.0', page: f('Mac_mini_2024_M4.jpg') },
  laptop: { src: '/images/aff-banner/neon-laptop.webp', alt: 'Laptop floating above a glossy floor with neon rings' },
  nas: { src: '/images/aff-banner/neon-nas.webp', alt: 'Four-bay storage enclosure floating above a glossy floor with neon rings' },
  sbc: { src: '/images/aff-banner/sbc.webp', alt: 'Raspberry Pi 5 single-board computer', author: 'SimonWaldherr', license: 'CC BY 4.0', page: f('Raspberry_Pi_5.jpg') },
  monitor: { src: '/images/aff-banner/monitor.webp', alt: '27-inch computer monitor on a desk', author: 'Hayden Schiff', license: 'CC BY 4.0', page: f('ASUS_PB278Q_(PXL_20250914_223256075).jpg') },
  'solar-kit': { src: '/images/aff-banner/solar-kit.webp', alt: 'Solar panels mounted on the balconies of an apartment building', author: 'Nikolai Twin', license: 'CC BY 4.0', page: f('Balkonkraftwerk2.jpg') },
  'memory-storage': { src: '/images/aff-banner/neon-memory-storage.webp', alt: 'Memory modules and an SSD floating above a glossy floor with neon rings' },
  'cloud-gpu': { src: '/images/aff-banner/neon-cloud-gpu.webp', alt: 'Graphics card on a glowing cloud with neon rings' },
}

/** Credit line text per locale: "Photo: {author}, {licence}" (names and licence ids stay as they are). */
export const PHOTO_CREDIT: Record<string, string> = {
  en: 'Photo', de: 'Foto', fr: 'Photo', ja: '写真', zh: '图片', es: 'Foto', pt: 'Foto', ar: 'صورة', ko: '사진',
}

/** srcset for a banner picture: `<id>.webp` is the 960 px file; `<id>-480.webp` and `<id>-1440.webp` are added when they exist in public/images/aff-banner (listed here). */
const VARIANTS: Readonly<Record<string, readonly number[]>> = {
  '/images/aff-banner/neon-laptop.webp': [480, 1440],
  '/images/aff-banner/neon-gpu.webp': [480, 1440],
  '/images/aff-banner/neon-mini-pc.webp': [480, 1440],
  '/images/aff-banner/neon-cloud-gpu.webp': [480, 1440],
  '/images/aff-banner/neon-memory-storage.webp': [480, 1440],
  '/images/aff-banner/neon-nas.webp': [480, 1440],
}
export function bannerSrcSet(src: string): string | undefined {
  const base = src.replace(/\.webp$/, '')
  const ws = VARIANTS[src] ?? []
  if (ws.length === 0) return undefined
  return [...ws.map((w) => `${base}-${w}.webp ${w}w`), `${src} 960w`].sort((a, b) => parseInt(a.split(' ')[1]) - parseInt(b.split(' ')[1])).join(', ')
}
