'use client'

// Academy banners (pilot, brief 2026-12-06): our own offer for PromptQuorum Academy. HTML/CSS text over a drawn background (text stays localizable).
// The WHOLE banner is one <button> (open in place) or one <a> (link action): the arrow is a visual cue only. Strips 728x90 / 468x60 / 320x50 by viewport,
// a 160x600 side panel at >= 1600 px. Heights are reserved in CSS, so nothing shifts. Events: lib/academy-banners/tracking.ts.
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/hooks/useLang'
import { ACADEMY_BANNER_COPY, ACADEMY_BANNER_MARKER, ACADEMY_BANNER_UI } from '@/lib/academy-banners/copy'
import {
  ACADEMY_BANNER_ACTION,
  ACADEMY_BANNER_VIEW_MIN_MS,
  ACADEMY_BANNER_VIEW_THRESHOLD,
  ACADEMY_PANEL_MIN_WRAPPER_HEIGHT,
  academyBannerSource,
} from '@/lib/academy-banners/config'
import { academyBannerEntryFor } from '@/lib/academy-banners/lookup'
import { stripShape, trackAcademyBanner } from '@/lib/academy-banners/tracking'
import type { AcademyBannerPlacement, AcademyBannerShape, AcademyBannerVariant } from '@/lib/academy-banners/types'
import { openAcademyFromBanner } from '@/lib/promo/open'
import { localeFromPath } from '@/lib/tracking/promo'

const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e879f9]'
const GLOW = 'pointer-events-none absolute -start-8 -top-10 h-28 w-48 rounded-full bg-[#a21caf] opacity-45 blur-2xl'

function useView(ref: React.RefObject<HTMLElement | null>, placement: AcademyBannerPlacement, variant: AcademyBannerVariant, shape: () => AcademyBannerShape, enabled = true) {
  const shapeRef = useRef(shape)
  useEffect(() => {
    shapeRef.current = shape
  })
  useEffect(() => {
    const el = ref.current
    if (!enabled || !el || typeof IntersectionObserver === 'undefined') return
    let timer: ReturnType<typeof setTimeout> | undefined
    let done = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (done) return
        if (entry.isIntersecting && entry.intersectionRatio >= ACADEMY_BANNER_VIEW_THRESHOLD) {
          timer ??= setTimeout(() => {
            done = true
            trackAcademyBanner('view', { placement, variant, shape: shapeRef.current() })
            io.disconnect()
          }, ACADEMY_BANNER_VIEW_MIN_MS)
        } else if (timer) {
          clearTimeout(timer)
          timer = undefined
        }
      },
      { threshold: [0, ACADEMY_BANNER_VIEW_THRESHOLD, 1] },
    )
    io.observe(el)
    return () => {
      if (timer) clearTimeout(timer)
      io.disconnect()
    }
  }, [ref, placement, variant, enabled])
}

/** Largest font size (px, <= max) at which `text` fits `avail` px on one line; estimated per character class (Latin ~0.56em, CJK/Hangul/kana 1em, Arabic ~0.52em). Below `min` it truncates. */
function fitPx(text: string, avail: number, max: number, min: number): number {
  let em = 0
  for (const ch of text) {
    const c = ch.codePointAt(0) ?? 0
    em += c === 32 ? 0.28 : c >= 0x2e80 ? 1.05 : c >= 0x0600 && c <= 0x06ff ? 0.56 : 0.6
  }
  return Math.max(min, Math.min(max, Math.floor((avail / Math.max(em, 1)) * 10) / 10))
}

function Cap({ size }: { size: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 34" width={size} height={size * (34 / 36)}>
      <path d="M8 15v7c0 3 5 6 10 6s10-3 10-6v-7l-10 5z" fill="#c026d3" />
      <path d="M18 2 34 10 18 18 2 10z" fill="#f0abfc" />
      <path d="M32 11v10" stroke="#f0abfc" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function Icon({ ring, cap }: { ring: number; cap: number }) {
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[#e879f9] bg-[#1a0b33]" style={{ width: ring, height: ring }}>
      <Cap size={cap} />
    </span>
  )
}

function Marker({ px }: { px: number }) {
  return (
    <span dir="ltr" className="inline-block self-start whitespace-nowrap rounded-full bg-[#e879f9] font-extrabold uppercase leading-none text-[#1a0b33]" style={{ fontSize: px, letterSpacing: '0.1px', padding: `${Math.max(1.5, px / 4)}px ${px * 0.8}px` }}>
      {ACADEMY_BANNER_MARKER}
    </span>
  )
}

function Arrow({ size, rtl }: { size: number; rtl: boolean }) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#c026d3] font-bold text-white shadow-[0_0_12px_#e879f9]" style={{ width: size, height: size, fontSize: size * 0.5, transform: rtl ? 'scaleX(-1)' : undefined }}>
      →
    </span>
  )
}

function useAction(placement: AcademyBannerPlacement, variant: AcademyBannerVariant, shape: () => AcademyBannerShape, locale: Lang) {
  const source = academyBannerSource(placement)
  const href = ACADEMY_BANNER_ACTION === 'link' ? `${locale === 'en' ? '' : `/${locale}`}/academy?via=${source}` : undefined
  const onClick = () => {
    trackAcademyBanner('click', { placement, variant, shape: shape() })
    if (!href) openAcademyFromBanner(source)
  }
  return { href, onClick }
}

function Shell({ href, onClick, className, label, children, innerRef }: { href?: string; onClick: () => void; className: string; label: string; children: React.ReactNode; innerRef: React.Ref<HTMLElement> }) {
  return href ? (
    <a ref={innerRef as React.Ref<HTMLAnchorElement>} href={href} onClick={onClick} aria-label={label} className={className}>{children}</a>
  ) : (
    <button ref={innerRef as React.Ref<HTMLButtonElement>} type="button" onClick={onClick} aria-label={label} className={className}>{children}</button>
  )
}

function Strip({ placement, variant, locale }: { placement: AcademyBannerPlacement; variant: AcademyBannerVariant; locale: Lang }) {
  const ref = useRef<HTMLElement>(null)
  const text = ACADEMY_BANNER_COPY[variant][locale] ?? ACADEMY_BANNER_COPY[variant].en
  const ui = ACADEMY_BANNER_UI[locale] ?? ACADEMY_BANNER_UI.en
  const rtl = locale === 'ar'
  useView(ref, placement, variant, stripShape)
  const { href, onClick } = useAction(placement, variant, stripShape, locale)
  const base = 'relative overflow-hidden bg-[#0b0618] text-start ring-1 ring-[#e879f9]/40'
  return (
    <aside dir={rtl ? 'rtl' : undefined} lang={locale === 'pt' ? 'pt-BR' : locale} data-academy-banner={placement} data-academy-variant={variant} className="my-6 flex justify-center">
      <Shell
        innerRef={ref}
        href={href}
        onClick={onClick}
        label={`${text.headline} ${ui.open}`}
        className={`group block h-[50px] w-[320px] max-w-full rounded-[5px] min-[640px]:h-[60px] min-[640px]:w-[468px] min-[640px]:rounded-[5px] min-[768px]:h-[90px] min-[768px]:w-[728px] min-[768px]:rounded-[6px] ${base} ${FOCUS}`}
      >
        <span className={GLOW} />
        {/* 728x90 */}
        <span className="relative hidden h-full items-center gap-3 px-4 min-[768px]:flex">
          <Icon ring={52} cap={30} />
          <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
            <Marker px={8} />
            <span className="block truncate font-extrabold leading-[26px] text-white" style={{ fontSize: fitPx(text.headline, 520, 22, 14) }}>{text.headline}</span>
            <span className="block text-[12.5px] leading-[14px] text-[#d8b4fe] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">{text.sub}</span>
          </span>
          <Arrow size={44} rtl={rtl} />
          <span className="pointer-events-none absolute end-4 top-1.5 text-[9px] leading-none text-[#a78bfa]">{ui.own}</span>
        </span>
        {/* 468x60 */}
        <span className="relative hidden h-full items-center gap-2 px-3 min-[640px]:max-[767px]:flex">
          <Icon ring={36} cap={20} />
          <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
            <Marker px={7} />
            <span className="block truncate font-extrabold leading-[19px] text-white" style={{ fontSize: fitPx(text.short, 340, 16, 12) }}>{text.short}</span>
            <span className="block truncate text-[8px] leading-[10px] text-[#a78bfa]">{ui.own}</span>
          </span>
          <Arrow size={32} rtl={rtl} />
        </span>
        {/* 320x50 */}
        <span className="relative flex h-full items-center gap-2 px-2.5 min-[640px]:hidden">
          <Icon ring={30} cap={17} />
          <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
            <Marker px={5.5} />
            <span className="block truncate font-extrabold leading-[18px] text-white" style={{ fontSize: fitPx(text.short, 225, 15, 11.5) }}>{text.short}</span>
          </span>
          <Arrow size={30} rtl={rtl} />
        </span>
      </Shell>
    </aside>
  )
}

/** One Academy strip at one insertion point of a post template. Nothing renders when the pilot is off, on control pages and on pages outside the pilot. */
export function AcademyBannerSlot({ placement }: { placement: 'top' | 'mid40' | 'mid70' }) {
  const pathname = usePathname() ?? ''
  const entry = academyBannerEntryFor(pathname)
  if (!entry || !entry[placement]) return null
  return <Strip placement={placement} variant={entry.variant} locale={localeFromPath(pathname) as Lang} />
}

const PANEL_H = 'min(600px, max(260px, calc(100vh - 14rem)))'
const STICKY_STYLE = { ['--ph' as string]: PANEL_H, top: 'max(5.5rem, calc((100vh - var(--ph) - 5rem) / 2))' } as React.CSSProperties

function Panel({ side, variant, locale, tall }: { side: 'left' | 'right'; variant: AcademyBannerVariant; locale: Lang; tall: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const text = ACADEMY_BANNER_COPY[variant][locale] ?? ACADEMY_BANNER_COPY[variant].en
  const ui = ACADEMY_BANNER_UI[locale] ?? ACADEMY_BANNER_UI.en
  const rtl = locale === 'ar'
  const shape = () => '160x600' as const
  useView(ref, side, variant, shape, tall)
  const { href, onClick } = useAction(side, variant, shape, locale)
  if (!tall) return null
  return (
    <aside dir={rtl ? 'rtl' : undefined} lang={locale === 'pt' ? 'pt-BR' : locale} data-academy-banner={side} data-academy-variant={variant} className="w-[160px]">
      <Shell
        innerRef={ref}
        href={href}
        onClick={onClick}
        label={`${text.headline} ${ui.open}`}
        className={`group relative flex h-[var(--ph)] w-[160px] flex-col gap-3 overflow-hidden rounded-lg bg-[#0b0618] p-3 text-start ring-1 ring-[#e879f9]/40 ${FOCUS}`}
      >
        <span className={GLOW} />
        <span className="relative"><Icon ring={52} cap={30} /></span>
        <span className="relative flex min-h-0 flex-1 flex-col gap-2">
          <Marker px={7} />
          <span className="block hyphens-auto break-words text-2xl font-extrabold leading-[1.1] text-white">{text.short}</span>
          <span className="block hyphens-auto break-words text-[13px] leading-[1.35] text-[#d8b4fe]">{text.sub}</span>
        </span>
        <span className="relative flex items-end justify-between gap-2">
          <span className="text-[9px] leading-tight text-[#a78bfa]">{ui.own}</span>
          <Arrow size={44} rtl={rtl} />
        </span>
      </Shell>
    </aside>
  )
}

/** One side panel column. Place as the first child of the positioned (relative) page-content wrapper, next to <AffiliateSidePanels />. Shows at >= 1600 px, and only when that wrapper is tall enough. */
export function AcademyBannerPanels() {
  const pathname = usePathname() ?? ''
  const entry = academyBannerEntryFor(pathname)
  const holder = useRef<HTMLElement>(null)
  const [tall, setTall] = useState(false)
  const enabled = !!entry?.panel
  useEffect(() => {
    const parent = holder.current?.parentElement
    if (!enabled || !parent) return
    const measure = () => setTall(parent.offsetHeight >= ACADEMY_PANEL_MIN_WRAPPER_HEIGHT)
    measure()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    ro?.observe(parent)
    return () => ro?.disconnect()
  }, [enabled])
  if (!entry || !entry.panel) return null
  const locale = localeFromPath(pathname) as Lang
  const show = 'pointer-events-none absolute inset-y-0 hidden w-[160px] min-[1600px]:block'
  const style = entry.panel === 'left' ? { right: 'calc(100% + 1.5rem)' } : { left: 'calc(100% + 1.5rem)' }
  // <section>, not <div>: some page wrappers style direct <div> children (border + padding).
  return (
    <section ref={holder} role="presentation" className={show} style={style}>
      <div className="pointer-events-auto sticky" style={STICKY_STYLE}><Panel side={entry.panel} variant={entry.variant} locale={locale} tall={tall} /></div>
    </section>
  )
}
