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
  /** True for our own AI-generated photos: they go through PhotoStage (full banner) but carry no credit line. */
  photo?: true
}

const f = (name: string) => `https://commons.wikimedia.org/wiki/File:${name}`

export const BANNER_IMAGES: Partial<Record<OfferId, BannerImage>> = {
  'gpu-24gb': { src: '/images/aff-banner/neon-gpu.webp', alt: 'Graphics card floating above a glossy floor with neon rings' },
  'gpu-budget': { src: '/images/aff-banner/neon-gpu.webp', alt: 'Graphics card floating above a glossy floor with neon rings' },
  'mini-pc': { src: '/images/aff-banner/neon-mini-pc.webp', alt: 'Compact mini PC floating above a glossy floor with neon rings' },
  mac: { src: '/images/aff-banner/neon-mac.webp', alt: 'Compact desktop computer and display above a glossy floor with neon rings' },
  laptop: { src: '/images/aff-banner/neon-laptop.webp', alt: 'Laptop floating above a glossy floor with neon rings' },
  nas: { src: '/images/aff-banner/neon-nas.webp', alt: 'Four-bay storage enclosure floating above a glossy floor with neon rings' },
  sbc: { src: '/images/aff-banner/neon-sbc.webp', alt: 'Single-board computer floating above a glossy floor with neon rings' },
  monitor: { src: '/images/aff-banner/neon-monitor.webp', alt: 'Computer monitor above a glossy floor with neon rings' },
  'solar-kit': { src: '/images/aff-banner/neon-solar-kit.webp', alt: 'Solar panel and portable battery above a glossy floor with neon rings' },
  'memory-storage': { src: '/images/aff-banner/neon-memory-storage.webp', alt: 'Memory modules and an SSD floating above a glossy floor with neon rings' },
  'cloud-gpu': { src: '/images/aff-banner/neon-cloud-gpu.webp', alt: 'Graphics card on a glowing cloud with neon rings' },
  software: { src: '/images/aff-banner/neon-software.webp', alt: 'App window with abstract interface blocks and a chip floating above a glossy floor with neon rings' },
  'dev-ai-tools': { src: '/images/aff-banner/neon-dev-ai-tools.webp', alt: 'Code editor window with connected nodes floating above a glossy floor with neon rings' },
  'enterprise-software': { src: '/images/aff-banner/neon-enterprise-software.webp', alt: 'Server cabinet behind a glowing shield above a glossy floor with neon rings' },
  'affiliate-tools': { src: '/images/aff-banner/neon-affiliate-tools.webp', alt: 'Tablet with a rising bar chart and a chain link above a glossy floor with neon rings' },
  'ai-courses': { src: '/images/aff-banner/neon-ai-courses.webp', alt: 'Graduation cap above an open glowing book with neon rings' },
  'web-hosting': { src: '/images/aff-banner/neon-web-hosting.webp', alt: 'Stack of web servers and a globe above a glossy floor with neon rings' },
  vpn: { src: '/images/aff-banner/neon-vpn.webp', alt: 'Padlock inside a shield above a glossy floor with neon rings' },
  'smart-hub': { src: '/images/aff-banner/neon-smart-home.webp', alt: 'Smart home hub with three sensors above a glossy floor with neon rings' },
  'smart-thermostat': { src: '/images/aff-banner/neon-smart-home.webp', alt: 'Smart home hub with three sensors above a glossy floor with neon rings' },
}

/** Multi-element pictures for single pages (owner 2026-12-05): page path (English, no locale) -> picture used instead of the offer picture. Strip files: <base>-strip-<w>x<h>[@2x].webp. */
export const PAGE_BANNER_IMAGES: Readonly<Record<string, BannerImage>> = {
  '/local-llms/best-laptops-local-llm': { src: '/images/aff-banner/neon-multi-laptops.webp', alt: 'Three different laptops above a glossy floor with neon rings' },
  '/local-llms/best-amd-gpus-local-llm': { src: '/images/aff-banner/neon-multi-gpus.webp', alt: 'Two different graphics cards above a glossy floor with neon rings' },
  '/smart-home/best-mini-pc-home-assistant-local-ai': { src: '/images/aff-banner/neon-multi-mini2.webp', alt: 'Two different mini PCs above a glossy floor with neon rings' },
  '/local-llms/best-nas-storage-local-llm': { src: '/images/aff-banner/neon-multi-nas2.webp', alt: 'Two different network storage devices above a glossy floor with neon rings' },
  '/power-local-llm/best-monitors-ai-development-2026': { src: '/images/aff-banner/neon-multi-monitors2.webp', alt: 'Two different monitors above a glossy floor with neon rings' },
  '/power-local-llm/best-mac-for-local-ai-2026': { src: '/images/aff-banner/neon-multi-computers2.webp', alt: 'A compact desktop computer and a laptop above a glossy floor with neon rings' },
  '/prompt-bites/rtx-4060-vs-rtx-3060-12gb': { src: '/images/aff-banner/neon-multi-gpus.webp', alt: 'Two different graphics cards above a glossy floor with neon rings' },
  '/local-llms/best-budget-gpus-local-llm': { src: '/images/aff-banner/neon-multi-gpus3.webp', alt: 'Three different graphics cards above a glossy floor with neon rings' },
  '/local-llms/best-gpus-for-local-llms': { src: '/images/aff-banner/neon-multi-gpus3.webp', alt: 'Three different graphics cards above a glossy floor with neon rings' },
  '/local-llms/best-mini-pcs-local-llm': { src: '/images/aff-banner/neon-multi-mini3.webp', alt: 'Three different mini PCs above a glossy floor with neon rings' },
  '/power-local-llm/asus-mini-pc-local-ai': { src: '/images/aff-banner/neon-multi-mini3.webp', alt: 'Three different mini PCs above a glossy floor with neon rings' },
  '/prompt-bites/mac-mini-m4-local-llm': { src: '/images/aff-banner/neon-multi-computers3.webp', alt: 'A compact desktop computer and two laptops above a glossy floor with neon rings' },
  '/prompt-bites/local-llm-raspberry-pi-5': { src: '/images/aff-banner/neon-multi-sbc3.webp', alt: 'Three different single-board computers above a glossy floor with neon rings' },
  '/local-llms/local-llm-hardware-guide': { src: '/images/aff-banner/neon-multi-memory3.webp', alt: 'A memory module and two kinds of SSD above a glossy floor with neon rings' },
  '/power-local-llm/best-nas-storage-local-ai-models-2026': { src: '/images/aff-banner/neon-multi-nas3.webp', alt: 'Three different network storage devices above a glossy floor with neon rings' },
  '/prompt-bites/best-windows-laptop-local-llm-under-1500': { src: '/images/aff-banner/neon-multi-laptops.webp', alt: 'Three different laptops above a glossy floor with neon rings' },
  '/prompt-bites/best-local-llm-32gb-unified-memory-mac': { src: '/images/aff-banner/neon-multi-computers3.webp', alt: 'A compact desktop computer and two laptops above a glossy floor with neon rings' },
  '/power-local-llm/best-gpu-buying-guide-local-llm-2026': { src: '/images/aff-banner/neon-multi-gpus4.webp', alt: 'Four different graphics cards above a glossy floor with neon rings' },
  '/local-llms/best-amd-mini-pc-local-llm-2026': { src: '/images/aff-banner/neon-multi-mini4.webp', alt: 'Four different mini PCs above a glossy floor with neon rings' },
  '/prompt-bites/best-budget-ai-laptop-under-1000': { src: '/images/aff-banner/neon-multi-laptops4.webp', alt: 'Four different laptops above a glossy floor with neon rings' },
  '/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm-2026': { src: '/images/aff-banner/neon-multi-computers4.webp', alt: 'A compact desktop computer, two laptops and an all-in-one above a glossy floor with neon rings' },
  '/power-local-llm/best-workstation-build-local-ai-2026': { src: '/images/aff-banner/neon-multi-parts4.webp', alt: 'A graphics card, a processor, a memory module and an SSD above a glossy floor with neon rings' },
}

/** AI-generated v2 images (image test, 2026-12-19): photorealistic product shots, variant 'a'. No license attribution. */
export const BANNER_IMAGES_V2: Partial<Record<OfferId, BannerImage>> = {
  'gpu-24gb':    { src: '/images/aff-banner/gpu-24gb-v2-a.webp',    alt: 'Large high-end graphics card with triple fans and purple lighting',     photo: true },
  'gpu-budget':  { src: '/images/aff-banner/gpu-budget-v2-a.webp',  alt: 'Entry-level graphics card on a neutral grey studio background',         photo: true },
  'mini-pc':     { src: '/images/aff-banner/mini-pc-v2-a.webp',     alt: 'Sleek brushed-aluminium mini PC on a white studio background',          photo: true },
  mac:           { src: '/images/aff-banner/mac-v2-a.webp',         alt: 'Thin silver aluminium laptop open at an angle on a white background',   photo: true },
  laptop:        { src: '/images/aff-banner/laptop-v2-a.webp',      alt: 'Slim modern laptop half-open at a three-quarter angle',                 photo: true },
  'cloud-gpu':   { src: '/images/aff-banner/cloud-gpu-v2-a.webp',   alt: 'Server rack corridor with blue and teal lighting',                      photo: true },
  nas:           { src: '/images/aff-banner/nas-v2-a.webp',         alt: 'Network attached storage tower with four drive bays and green LEDs',    photo: true },
  vpn:           { src: '/images/aff-banner/vpn-v2-a.webp',         alt: 'Glowing shield with digital network nodes on a dark background',        photo: true },
  'solar-kit':   { src: '/images/aff-banner/solar-kit-v2-a.webp',   alt: 'Compact solar panel mounted on an apartment balcony railing',           photo: true },
  'smart-hub':   { src: '/images/aff-banner/smart-hub-v2-a.webp',   alt: 'Round smart home hub with ambient glow on a living room shelf',         photo: true },
  monitor:       { src: '/images/aff-banner/monitor-v2-a.webp',     alt: 'Curved ultrawide monitor with colourful gradient on dark background',   photo: true },
  sbc:           { src: '/images/aff-banner/sbc-v2-a.webp',         alt: 'Single-board computer with GPIO pins on a white macro background',      photo: true },
  software:      { src: '/images/aff-banner/software-v2-a.webp',    alt: 'Floating code windows and UI panels in dark space with green glow',     photo: true },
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
  '/images/aff-banner/neon-affiliate-tools.webp': [480],
  '/images/aff-banner/neon-ai-courses.webp': [480],
  '/images/aff-banner/neon-dev-ai-tools.webp': [480],
  '/images/aff-banner/neon-enterprise-software.webp': [480],
  '/images/aff-banner/neon-mac.webp': [480],
  '/images/aff-banner/neon-monitor.webp': [480],
  '/images/aff-banner/neon-sbc.webp': [480],
  '/images/aff-banner/neon-smart-home.webp': [480],
  '/images/aff-banner/neon-software.webp': [480],
  '/images/aff-banner/neon-solar-kit.webp': [480],
  '/images/aff-banner/neon-vpn.webp': [480],
  '/images/aff-banner/neon-web-hosting.webp': [480],
}
export function bannerSrcSet(src: string): string | undefined {
  const base = src.replace(/\.webp$/, '')
  const ws = VARIANTS[src] ?? []
  if (ws.length === 0) return undefined
  return [...ws.map((w) => `${base}-${w}.webp ${w}w`), `${src} 960w`].sort((a, b) => parseInt(a.split(' ')[1]) - parseInt(b.split(' ')[1])).join(', ')
}
