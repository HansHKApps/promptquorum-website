import { ImageResponse } from 'next/og'
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { splitBidiRuns } from '@/lib/hero/bidi-runs'
import * as opentype from 'opentype.js'

export const runtime = 'nodejs'

// Google Discover cards are shown mostly on phones, at thumbnail size, next to
// three other cards. Dense body copy (the old 3-5 line bullet layout) is
// illegible there. The hero is therefore a poster: one huge headline plus at
// most three short punch lines (~30 words in total), full-bleed gradient,
// no body text smaller than ~40px at 1200px wide.
//
// Callers (113 gen-*-heroes.mjs scripts) still pass long prose bullets/tables.
// Truncating prose mid-sentence produces nonsense fragments, so long bullets
// are DROPPED, not cut: the poster falls back to short `facts` values
// (license, RAM, price...) and, failing that, to the headline alone. Authors
// who want punch lines set `highlights` explicitly.

const CJK_LANGS = new Set(['zh', 'ja', 'ko'])
const MAX_LINES = 3
const MAX_WORDS_PER_LINE = 9
const MAX_CJK_CHARS_PER_LINE = 20

type HeroSpec = {
  lang: string
  title: string
  // Optional forced line breaks for the headline (LTR only), e.g. CJK titles that would split a word.
  titleLines?: string[]
  subtitle?: string
  // Preferred: up to 3 hand-written lines, ~7 words each (~30 words total
  // with the title). Anything over the per-line budget is dropped.
  highlights?: string[]
  columns?: string[]
  rows?: string[][]
  callout?: { formula: string; note: string }
  bullets?: string[]
  // Short chips ("MIT", "6 GB RAM") — used as punch lines when no
  // highlights/short bullets exist.
  facts?: { label?: string; value: string }[]
  footer?: string
  // Optional photo under public/images (e.g. 'olares-one-desk.webp'), drawn full-bleed behind a dark gradient.
  photo?: string
}

const stripMarkdown = (t: string) => t.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim()

function fits(text: string, lang: string): boolean {
  return CJK_LANGS.has(lang) ? text.length <= MAX_CJK_CHARS_PER_LINE : text.split(' ').length <= MAX_WORDS_PER_LINE
}

function punchLines(spec: HeroSpec): string[] {
  const clean = (arr?: string[]) => (arr ?? []).map(stripMarkdown).filter((t) => t && fits(t, spec.lang))
  const candidates = [
    clean(spec.highlights),
    clean(spec.bullets),
    clean(spec.callout ? [spec.callout.note] : undefined),
    clean(spec.facts?.map((f) => (f.label ? `${f.label}: ${f.value}` : f.value))),
  ]
  return (candidates.find((c) => c.length > 0) ?? []).slice(0, MAX_LINES)
}

// Scale the headline to its length so it always fills the width without
// wrapping past 3 lines. CJK glyphs are wider per character.
function titleSize(title: string, lang: string): number {
  const n = CJK_LANGS.has(lang) ? title.length * 1.9 : title.length
  if (n <= 24) return 92
  if (n <= 40) return 80
  if (n <= 56) return 68
  return 58
}

// The brand mark (public/logo.svg) is 4 bars of fading opacity. Satori can't
// rasterize an <img> SVG data URI, so reproduce it as plain divs.
function LogoMark({ color, barWidth = 10, barHeight = 44 }: { color: string; barWidth?: number; barHeight?: number }) {
  const opacities = [1, 0.75, 0.5, 0.3]
  return (
    <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end' }}>
      {opacities.map((o, i) => (
        <div key={i} style={{ display: 'flex', width: `${barWidth}px`, height: `${barHeight}px`, background: color, opacity: o, borderRadius: '2px' }} />
      ))}
    </div>
  )
}

// RTL text: one flex item per Arabic word, one intact LTR item per Latin/number
// run (see src/lib/hero/bidi-runs.ts). The parent is a row-reverse flex.
// Satori sizes each Arabic word box from unshaped (isolated-form) glyph advances but draws the
// shaped, connected word inside it, so boxes come out wider than the ink and the gaps between
// words are uneven. Give every Arabic word an explicit width equal to its shaped width instead
// (opentype.js applies the Arabic joining features).
let beirutiBold: opentype.Font | undefined
function rtlShapedEm(word: string): number {
  beirutiBold ??= (() => {
    const buf = fs.readFileSync(path.join(process.cwd(), 'public/fonts/Beiruti-Bold.ttf'))
    return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))
  })()
  const shaped = beirutiBold.stringToGlyphs(word).reduce((sum, g) => sum + g.advanceWidth!, 0)
  return shaped / beirutiBold.unitsPerEm
}
function renderRtlRuns(text: string, fontPx: number) {
  return splitBidiRuns(text).map((r, i) => (
    <div key={i} style={{ display: 'flex', direction: r.dir, whiteSpace: 'nowrap', ...(r.dir === 'rtl' ? { width: `${Math.ceil(rtlShapedEm(r.text) * fontPx)}px`, flexShrink: 0 } : {}) }}>{r.text}</div>
  ))
}

// Internal content-tooling route: renders Discover-compliant (1200x675 raster,
// 16:9) poster-style hero images for article body/schema use, sharing the same
// Satori+resvg pipeline as /api/og/[slug] so CJK and Arabic shaping render
// correctly — unlike sharp's system-font SVG rasterization, which drops
// katakana glyphs and fails to shape Arabic. Not linked from any page;
// blocked from crawlers by the same /api/ robots.txt rule as other
// non-og internal routes.
export async function POST(request: Request) {
  const spec = (await request.json()) as HeroSpec
  const isRtl = spec.lang === 'ar'
  const rowDir = isRtl ? 'row-reverse' : 'row'
  const textAlign = isRtl ? 'right' : 'left'

  if (!spec.title?.trim()) {
    return new Response('Rejected: title is required.', { status: 400 })
  }

  // A newline in the title is kept as a forced line break (CJK headlines that would split a word).
  const title = spec.title.split('\n').map(stripMarkdown).join('\n')
  const lines = punchLines(spec)
  const showFormula = !!spec.callout && !spec.bullets?.length
  const fontSize = titleSize(title, spec.lang)
  const photoName = spec.photo && /^[\w.-]+\.(webp|png|jpe?g)$/i.test(spec.photo) ? spec.photo : null
  // Satori cannot decode webp, so the photo is composed with sharp (dark canvas in the photo's own
  // background colour, photo placed on the text-free side) and handed over as JPEG.
  let photoUri: string | null = null
  if (photoName) {
    const file = path.join(process.cwd(), 'public/images', photoName)
    const shot = await sharp(file).resize({ width: 900 }).toBuffer()
    const corner = await sharp(file).extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer()
    const canvas = await sharp({ create: { width: 1200, height: 675, channels: 3, background: { r: corner[0], g: corner[1], b: corner[2] } } })
      .composite([{ input: shot, left: isRtl ? -210 : 420, top: 220 }])
      .jpeg({ quality: 90 })
      .toBuffer()
    photoUri = `data:image/jpeg;base64,${canvas.toString('base64')}`
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '675px',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #1E0A4A 0%, #4C1D95 38%, #6750A4 62%, #C026D3 100%)',
          color: '#FFFFFF',
          fontFamily: isRtl ? 'Beiruti' : 'Plus Jakarta Sans, system-ui, sans-serif',
          direction: isRtl ? 'rtl' : 'ltr',
          padding: '56px 72px',
        }}
      >
        {photoUri && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoUri} alt="" width={1200} height={675} style={{ position: 'absolute', top: '-56px', left: '-72px', width: '1200px', height: '675px' }} />
            <div style={{ display: 'flex', position: 'absolute', top: '-56px', left: '-72px', width: '1200px', height: '675px', background: isRtl ? 'linear-gradient(270deg, rgba(30,10,74,0.9) 0%, rgba(30,10,74,0.55) 50%, rgba(30,10,74,0) 100%)' : 'linear-gradient(90deg, rgba(30,10,74,0.9) 0%, rgba(30,10,74,0.55) 50%, rgba(30,10,74,0) 100%)' }} />
          </>
        )}
        {/* Shine: soft glows plus a diagonal sheen band */}
        <div style={{ display: 'flex', position: 'absolute', top: '-180px', ...(isRtl ? { left: '-120px' } : { right: '-120px' }), width: '620px', height: '620px', borderRadius: '9999px', background: 'radial-gradient(circle, rgba(251,191,36,0.55) 0%, rgba(251,191,36,0) 68%)' }} />
        <div style={{ display: 'flex', position: 'absolute', bottom: '-240px', ...(isRtl ? { right: '-160px' } : { left: '-160px' }), width: '700px', height: '700px', borderRadius: '9999px', background: 'radial-gradient(circle, rgba(232,121,249,0.5) 0%, rgba(232,121,249,0) 70%)' }} />
        <div style={{ display: 'flex', position: 'absolute', top: '-100px', left: '420px', width: '150px', height: '900px', background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.14) 50%, rgba(255,255,255,0) 100%)', transform: 'rotate(24deg)' }} />

        {/* Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', gap: '34px' }}>
          <div
            style={{
              display: 'flex',
              ...(isRtl ? { flexDirection: 'row-reverse' as const, flexWrap: 'wrap' as const, columnGap: '0.28em' } : {}),
              ...(!isRtl && spec.titleLines?.length ? { flexDirection: 'column' as const } : {}),
              fontSize: `${fontSize}px`,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: isRtl ? 'normal' : '-0.02em',
              textAlign,
              textShadow: '0 4px 24px rgba(0,0,0,0.35)',
              ...(title.includes('\n') ? { whiteSpace: 'pre-wrap' as const } : {}),
            }}
          >
            {/* RTL: Satori picks the paragraph direction from the first strong char, so a title starting with a Latin brand name (e.g. "DeepSeek V4 مقابل …") renders with reversed word order. Word-per-flex-item + row-reverse (same trick as the highlight lines) keeps logical order; join Latin multi-word names with NBSP in the caller. */}
            {isRtl ? renderRtlRuns(title, fontSize) : spec.titleLines?.length ? spec.titleLines.map((l) => <div key={l} style={{ display: 'flex' }}>{l}</div>) : title}
          </div>

          {showFormula && (
            <div style={{ display: 'flex', fontSize: '60px', fontWeight: 800, color: '#FDE68A', fontFamily: 'SF Mono, Monaco, monospace', textAlign }}>
              {spec.callout!.formula}
            </div>
          )}

          {lines.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {lines.map((line, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: rowDir, alignItems: 'center', gap: '22px' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexShrink: 0,
                      width: '52px',
                      height: '52px',
                      borderRadius: '9999px',
                      background: '#FBBF24',
                      color: '#3B0764',
                      fontSize: '30px',
                      fontWeight: 800,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {i + 1}
                  </div>
                  <div style={{ display: 'flex', flexDirection: rowDir, flexWrap: 'wrap', columnGap: isRtl ? '10px' : '0px', fontSize: '44px', fontWeight: 700, lineHeight: 1.15, textAlign, textShadow: '0 2px 12px rgba(0,0,0,0.3)' }}>
                    {/* Satori's bidi reorders multi-word Arabic text nodes inconsistently, so for RTL each word is its own flex item and row-reverse fixes the word order; shaping stays intact within a word. */}
                    {isRtl ? renderRtlRuns(line, 44) : line}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Brand strip */}
        <div style={{ display: 'flex', flexDirection: rowDir, justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
          <div style={{ display: 'flex', flexDirection: rowDir, alignItems: 'center', gap: '16px' }}>
            <LogoMark color="#FFFFFF" />
            <div style={{ display: 'flex', fontSize: '30px', fontWeight: 800 }}>PromptQuorum</div>
          </div>
          <div style={{ display: 'flex', fontSize: '26px', fontWeight: 700, color: '#FDE68A' }}>promptquorum.com</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 675,
      fonts: isRtl
        ? [
            { name: 'Beiruti', data: fs.readFileSync(path.join(process.cwd(), 'public/fonts/Beiruti-Regular.ttf')), weight: 400, style: 'normal' },
            { name: 'Beiruti', data: fs.readFileSync(path.join(process.cwd(), 'public/fonts/Beiruti-Bold.ttf')), weight: 700, style: 'normal' },
          ]
        : [
            { name: 'Plus Jakarta Sans', data: fs.readFileSync(path.join(process.cwd(), 'public/fonts/PlusJakartaSans-700.woff')), weight: 700, style: 'normal' },
            { name: 'Plus Jakarta Sans', data: fs.readFileSync(path.join(process.cwd(), 'public/fonts/PlusJakartaSans-800.woff')), weight: 800, style: 'normal' },
          ],
      headers: {
        'Content-Type': 'image/png',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    },
  )
}
