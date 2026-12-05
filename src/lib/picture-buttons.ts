/**
 * Small InVideo picture buttons (owner 2026-12-05, "five additional pages" test).
 * Only the pages listed here use them: every standard purple affiliate button on these pages (all 9 locales) becomes a
 * small single picture button with the provider name in big letters. All other pages keep their buttons untouched.
 * Rules: Key Folder HOS/claude/vpn-button-rules-2026-12-05.md
 */
export const PICTURE_BUTTON_PAGES: ReadonlySet<string> = new Set([
  'runpod-vs-vastai-pricing',
  'cloud-gpu-cost-per-hour',
  'chatterbox-vs-elevenlabs',
  'kokoro-vs-elevenlabs',
  'vultr-digitalocean-upcloud-gpu-cloud',
])

/** productName keyword (lowercase, matches localized names too, e.g. "Vast.aiマーケットプレイス") -> picture key + brand name. */
const BRANDS: ReadonlyArray<{ match: string; key: string; alt: string }> = [
  { match: 'runpod', key: 'runpod', alt: 'RunPod' },
  { match: 'vast', key: 'vastai', alt: 'Vast.ai' },
  { match: 'lambda', key: 'lambda', alt: 'Lambda' },
  { match: 'elevenlabs', key: 'elevenlabs', alt: 'ElevenLabs' },
  { match: 'chatterbox', key: 'chatterbox', alt: 'Chatterbox' },
  { match: 'kokoro', key: 'kokoro', alt: 'Kokoro' },
  { match: 'vultr', key: 'vultr', alt: 'Vultr' },
  { match: 'digitalocean', key: 'digitalocean', alt: 'DigitalOcean' },
  { match: 'upcloud', key: 'upcloud', alt: 'UpCloud' },
]

/** Picture for a product name, or undefined (then the standard button stays). Files: /images/btn/<key>.webp (640x100) and <key>-320.webp (320x50). */
export function pictureButtonFor(productName: string): { src1x: string; src2x: string; alt: string } | undefined {
  const n = productName.toLowerCase()
  const b = BRANDS.find((x) => n.includes(x.match))
  if (!b) return undefined
  return { src1x: `/images/btn/${b.key}-320.webp`, src2x: `/images/btn/${b.key}.webp`, alt: b.alt }
}
