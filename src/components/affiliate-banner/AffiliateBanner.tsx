'use client'

// AffiliateBanner: high-impact product-link banner for the affiliate-banner pilot (docs/affiliate-banner-pilot.md).
//
// Honest by construction: plain product links, no affiliate tag, no commission. The disclosure is always visible under the
// buttons. No fake urgency, no ratings, no photos, no brand logos (typeset vendor names, our own category symbols).
// - Formats: single (A) = one offer; compare (B) = two options side by side. 1 or 3 merchant buttons per offer.
// - Motion: one shine sweep, one icon pop, two glow pulses when first in view; then still. transform/opacity only.
//   motion-safe: only; reduced-motion users get a static banner with a stronger border. Max 1 flash per 1.2 s (WCAG 2.3.1).
// - Reserved height per cell and breakpoint, so the banner causes no layout shift. Colors from hub tokens (no hex).
// - aff_banner_view fires once per page view at >=50% visible for >=1 s; aff_banner_click fires before navigation.

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { bannerRoutingOn } from '@/lib/affiliate-routing/config'
import { goHref, routeProps, useRouteMeta, type RouteMeta } from '@/lib/affiliate-routing/client'
import { AFF_RESERVED_HEIGHT, AFF_VIEW_MIN_MS, AFF_VIEW_THRESHOLD } from '@/lib/affiliate-banners/config'
import { BANNER_UI, INTERNAL_UI, type OfferId } from '@/lib/affiliate-banners/copy'
import { OFFER_TABLE } from '@/lib/affiliate-banners/offer-table.generated'
import { BANNER_IMAGES, PAGE_BANNER_IMAGES, PHOTO_CREDIT, bannerSrcSet } from '@/lib/affiliate-banners/images'
import { internalPageForOffer } from '@/lib/affiliate-banners/internal'
import { buildMerchantUrl, merchantRel, priceIsShowable } from '@/lib/affiliate-banners/link'
import { AFF_SIDE_PANEL_PAGES } from '@/lib/affiliate-banners/extra'
import { bannerPlansFor, type BannerPlan } from '@/lib/affiliate-banners/lookup'
import { CELL_FORMAT, CELL_MERCHANTS, type BannerLocale, type BannerOffer, type MerchantLink } from '@/lib/affiliate-banners/types'
import { trackAffBanner, type AffBannerContext } from '@/lib/tracking/affiliate-banner'
import { localeFromPath } from '@/lib/tracking/promo'
import { localizeProviderUrl } from '@/lib/provider-locale-urls'
import { CategoryIcon } from './CategoryIcon'

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 shrink-0 rtl:rotate-180">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
const StoreIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 shrink-0">
    <path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6" />
  </svg>
)

type ShopOnClick = (offer: BannerOffer, link: MerchantLink, slot: number, route?: Record<string, string | boolean>) => void

interface OfferBlockProps {
  offer: BannerOffer
  locale: BannerLocale
  count: 1 | 3
  compare: boolean
  played: boolean
  onClick: ShopOnClick
}

/** The product photo (real, freely licensed, credited) on a white stage; offers without a photo get a large category symbol. */
function PhotoStage({ offer, locale, compare, played }: { offer: BannerOffer; locale: BannerLocale; compare: boolean; played: boolean }) {
  const img = BANNER_IMAGES[offer.id as OfferId]
  const copy = offer.copy[locale]
  const neon = !!img && !img.author
  const badge = !neon && copy.bestFor && (
    <span className="absolute start-3 top-3 z-10 rounded-full bg-hub-amber-tint px-3 py-1 text-xs font-black uppercase tracking-wide text-hub-amber-ink shadow-lg">{copy.bestFor}</span>
  )
  return (
    <div className={`relative ${compare || neon ? '' : 'sm:rotate-2'} ${played ? 'motion-safe:animate-aff-icon-pop' : ''}`}>
      {badge}
      <div className={neon ? 'overflow-hidden rounded-2xl shadow-2xl ring-1 ring-fuchsia-400/50' : 'overflow-hidden rounded-2xl bg-white p-1.5 shadow-2xl ring-1 ring-white/60'}>
        <div className={`relative aspect-[4/3] overflow-hidden ${neon ? 'rounded-2xl bg-[#0b0618]' : 'rounded-xl bg-white'}`}>
          {img ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} srcSet={bannerSrcSet(img.src)} sizes="(max-width: 639px) 40vw, (min-width: 1360px) 256px, 480px" alt={img.alt} width={960} height={720} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              {img.author && img.page && <a
                href={img.page}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-1.5 end-1.5 z-10 max-w-[92%] truncate rounded bg-black/60 px-1.5 py-0.5 text-[11px] leading-tight text-white hover:bg-black/80"
              >
                {PHOTO_CREDIT[locale] ?? 'Photo'}: {img.author}, {img.license}
              </a>}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-hub-orange to-hub-indigo text-white">
              <CategoryIcon category={offer.category} className="h-20 w-20 sm:h-28 sm:w-28" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function OfferBlock({ offer, locale, count, compare, played, onClick }: OfferBlockProps) {
  const ui = BANNER_UI[locale]
  const copy = offer.copy[locale]
  const links = offer.merchantsByLocale[locale].slice(0, count)
  // Country routing (flag ROUTING_ON, default off): once the routing facts are loaded, the PRIMARY button goes through /go
  // and its label names the shop the visitor will really reach. Until then (and for buttons 2 and 3) the fixed shop of the page language stays.
  const pathname = usePathname() ?? ''
  const routing: RouteMeta | null = useRouteMeta(offer.id, locale, 'banner', internalPageForOffer(offer.id, locale), ROUTING_ON)
  const anyPrice = links.find((l) => priceIsShowable(l))
  const buttons = (
    <div className="col-span-2 row-start-2 flex flex-wrap gap-2 sm:col-auto sm:row-auto">
      {links.map((link, i) => {
        const primary = i === 0
        const routed = primary && ROUTING_ON && routing !== null
        const label = ui.cta.replace('{vendor}', routed ? routing.merchant : link.vendor)
        return (
          <a
            key={link.vendor}
            href={routed ? goHref(offer.id, locale, 'banner', pathname, internalPageForOffer(offer.id, locale)) : buildMerchantUrl(link)}
            target="_blank"
            rel={routed && routing.has_tag ? 'nofollow sponsored noopener noreferrer' : merchantRel(link)}
            onClick={() => onClick(offer, link, i + 1, routed ? routeProps(routing, offer.id) : undefined)}
            className={`group/cta ${primary ? "after:absolute after:inset-0 after:z-[5] after:content-['']" : 'relative z-10'} inline-flex items-center justify-center gap-2 rounded-xl font-black transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:hover:scale-[1.03] ${
              primary
                ? `w-full bg-gradient-to-r from-fuchsia-600 to-violet-600 px-5 py-3.5 text-base text-white shadow-xl ring-2 ring-white/70 hover:brightness-110 sm:w-auto ${compare ? '' : 'sm:px-7 sm:py-4 sm:text-lg'}`
                : 'basis-[calc(50%-0.25rem)] border-2 border-white/80 bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/20 sm:basis-auto sm:px-5 sm:py-3 sm:text-base'
            }`}
          >
            <span className={primary ? '' : 'hidden sm:inline'}><StoreIcon /></span>
            <span>{label}</span>
            <ArrowIcon />
          </a>
        )
      })}
    </div>
  )
  const text = (
    <div className="flex min-w-0 flex-col gap-3">
      <p className={`col-start-2 row-start-1 self-center font-black leading-tight tracking-tight sm:col-auto sm:row-auto sm:self-auto ${compare ? 'text-base min-[420px]:text-lg sm:text-2xl' : 'text-lg min-[420px]:text-xl sm:text-4xl'}`}>{copy.headline}</p>
      <p className={`hidden leading-relaxed text-white sm:block ${compare ? 'text-base' : 'text-base sm:text-lg'}`}>{copy.reason}</p>
      {anyPrice?.priceRange && <span className="col-span-2 inline-block w-fit rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">{anyPrice.priceRange}</span>}
      {buttons}
    </div>
  )
  if (compare) {
    return (
      <div className="relative grid grid-cols-[38%_1fr] items-center gap-x-3 gap-y-2 rounded-2xl bg-black/25 p-2.5 ring-1 ring-white/25 sm:flex sm:flex-col sm:gap-4 sm:p-4">
        <div className="col-start-1 row-start-1 sm:col-auto sm:row-auto"><PhotoStage offer={offer} locale={locale} compare played={played} /></div>
        {text}
      </div>
    )
  }
  return (
    <div className="relative grid grid-cols-1 items-center gap-y-4 sm:grid-cols-[1.15fr_1fr] sm:gap-8">
      {text}
      <div className="row-start-1 sm:col-start-2">
        <PhotoStage offer={offer} locale={locale} compare={false} played={played} />
      </div>
    </div>
  )
}

const ROUTING_ON = bannerRoutingOn()

export function AffiliateBanner({ plan, locale }: { plan: BannerPlan; locale: BannerLocale }) {
  return (
    <>
      {plan.internalCategory ? <InternalBanner plan={plan} locale={locale} /> : <ShopBanner plan={plan} locale={locale} />}
      {AFF_RAIL_ON && plan.bannerSlot === 'top' && <Rail plan={plan} locale={locale} />}
    </>
  )
}


/** Pure-picture banner (Hans 2026-12-05): only the picture, the whole card is the link, one pill button with the shop name and an arrow-out icon so it is clear a click leaves the site. */
function PureBanner({ plan, offer, locale, innerRef, played, onClick }: { plan: BannerPlan; offer: BannerOffer; locale: BannerLocale; innerRef: React.RefObject<HTMLElement | null>; played: boolean; onClick: ShopOnClick }) {
  const ui = BANNER_UI[locale]
  const copy = offer.copy[locale]
  const link = offer.merchantsByLocale[locale][0]
  const img = plan.extra ?? PAGE_BANNER_IMAGES[plan.group] ?? BANNER_IMAGES[offer.id as OfferId]!
  const pathname = usePathname() ?? ''
  const routing: RouteMeta | null = useRouteMeta(offer.id, locale, 'banner', internalPageForOffer(offer.id, locale), ROUTING_ON)
  const routed = ROUTING_ON && routing !== null
  const label = ui.cta.replace('{vendor}', routed ? routing.merchant : link.vendor)
  const base = img.src.replace('.webp', '')
  // Three compositions per picture (centred, left, zoomed right) so the strips do not all look the same; stable per page.
  const v = plan.extra ? (plan.extra.v ?? '') : PAGE_BANNER_IMAGES[plan.group] ? '' : ['', '-b', '-c'][[...plan.group].reduce((n, c) => n + c.charCodeAt(0), 0) % 3]
  return (
    <aside
      ref={innerRef}
      dir={locale === 'ar' ? 'rtl' : undefined}
      lang={locale === 'pt' ? 'pt-BR' : locale}
      data-aff-banner={plan.group}
      data-aff-cell={plan.cell}
      data-aff-placement={plan.placement}
      aria-label={ui.label}
      className="relative mx-auto my-3 w-full max-w-[728px]"
    >
      <a
        href={routed ? goHref(offer.id, locale, 'banner', pathname, internalPageForOffer(offer.id, locale), plan.extra ? (plan.placement === 'AP4' ? 'late' : 'mid') : undefined) : buildMerchantUrl(link)}
        target="_blank"
        rel={routed && routing.has_tag ? 'nofollow sponsored noopener noreferrer' : merchantRel(link)}
        onClick={() => onClick(offer, link, 1, routed ? routeProps(routing, offer.id) : undefined)}
        aria-label={`${copy.headline}: ${label}`}
        className="group relative block h-[50px] w-full overflow-hidden rounded-md sm:h-[60px] md:h-[90px] bg-[#0b0618] ring-1 ring-fuchsia-400/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-500"
      >
        <picture>
          <source media="(min-width: 768px)" srcSet={`${base}-strip${v}-728x90.webp 1x, ${base}-strip${v}-728x90@2x.webp 2x`} />
          <source media="(min-width: 640px)" srcSet={`${base}-strip${v}-468x60.webp 1x, ${base}-strip${v}-468x60@2x.webp 2x`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}-strip${v}-320x50.webp`} srcSet={`${base}-strip${v}-320x50.webp 1x, ${base}-strip${v}-320x50@2x.webp 2x`} alt={img.alt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
        </picture>
        <span className="absolute inset-y-0 end-2 flex items-center">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white shadow-lg ring-1 ring-white/60 transition-transform group-hover:scale-110 md:h-10 md:w-10">
            <span className="sr-only">{label}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 md:h-5 md:w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.4 11.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 7H6" /></svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="-ms-1 -mt-3 h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </span>
        </span>
      </a>
      <p className="mt-1 text-[11px] leading-snug text-text-secondary">{ui.disclosure}</p>
    </aside>
  )
}

/** The three VPN pages of the brand-box test (owner order 2026-12-05). Cells, placement and page-offers are unchanged; only the look of the vpn offer changes. */
const VPN_BRAND_PAGES: ReadonlySet<string> = new Set([
  '/power-local-llm/best-vpn-ai-privacy-local-llm-2026',
  '/prompt-bites/best-vpn-downloading-ai-models',
  '/prompt-bites/best-vpn-for-ai-development-china-2026',
])
const vpnLink = (vendor: string, url: string): MerchantLink => ({ vendor, url, market: 'global', currency: 'USD', affiliateStatus: 'none' })
/** Name is baked into the picture, so alt = provider name only. */
const VPN_BRANDS = [
  { link: vpnLink('NordVPN', 'https://nordvpn.com/'), src: '/images/aff-banner/vpn-nordvpn.webp', alt: 'NordVPN' },
  { link: vpnLink('ExpressVPN', 'https://www.expressvpn.com/'), src: '/images/aff-banner/vpn-expressvpn.webp', alt: 'ExpressVPN' },
  { link: vpnLink('Surfshark', 'https://surfshark.com/'), src: '/images/aff-banner/vpn-surfshark.webp', alt: 'Surfshark' },
] as const
// Feather all four edges into the stage colour (Rule 1, picture-design-rules-2026-12-05): two linear masks, intersected.
const FEATHER = 'linear-gradient(to right, transparent 0, #000 3.5%, #000 96.5%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 22%, #000 78%, transparent 100%)'
const FEATHER_STYLE = { WebkitMaskImage: FEATHER, maskImage: FEATHER, WebkitMaskComposite: 'source-in', maskComposite: 'intersect' } as React.CSSProperties

/** One box per brand: 16:9 picture (object-contain, never cropped) with its own button. The whole box is the link; no internal link, so no second click target. */
function VpnBrandBanner({ plan, offer, locale, innerRef, onClick }: { plan: BannerPlan; offer: BannerOffer; locale: BannerLocale; innerRef: React.RefObject<HTMLElement | null>; onClick: ShopOnClick }) {
  const ui = BANNER_UI[locale]
  return (
    <aside
      ref={innerRef}
      dir={locale === 'ar' ? 'rtl' : undefined}
      lang={locale === 'pt' ? 'pt-BR' : locale}
      data-aff-banner={plan.group}
      data-aff-cell={plan.cell}
      data-aff-placement={plan.placement}
      aria-label={ui.label}
      className="relative my-10 rounded-3xl bg-gradient-to-br from-[#2a0c46] to-[#3a0f5c] p-3 text-white shadow-2xl ring-1 ring-fuchsia-400/40 sm:p-4"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {VPN_BRANDS.map((b, i) => (
          <div key={b.alt} className="relative flex flex-col gap-2 rounded-2xl p-1">
            <div className="relative aspect-video w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.src} srcSet={`${b.src.replace('.webp', '-480.webp')} 480w, ${b.src} 960w, ${b.src.replace('.webp', '-1440.webp')} 1440w`} sizes="(max-width: 639px) 92vw, 320px" alt={b.alt} width={1920} height={1088} loading="lazy" decoding="async" className="h-full w-full object-contain" style={FEATHER_STYLE} />
            </div>
            <a
              href={buildMerchantUrl({ ...b.link, url: localizeProviderUrl(b.link.url, locale) })}
              target="_blank"
              rel={merchantRel(b.link)}
              onClick={() => onClick(offer, b.link, i + 1)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-3 py-3 text-sm font-black text-white shadow-xl ring-2 ring-white/70 after:absolute after:inset-0 after:z-[5] after:rounded-2xl after:content-[''] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{ui.cta.replace('{vendor}', b.link.vendor)}</span>
              <ArrowIcon />
            </a>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-white">
        <span className="me-2 inline-block rounded-full bg-white/20 px-2 py-0.5 font-bold uppercase tracking-wide">{ui.tag}</span>
        {ui.disclosure}
      </p>
    </aside>
  )
}

function ShopBanner({ plan, locale }: { plan: BannerPlan; locale: BannerLocale }) {
  const ref = useRef<HTMLElement>(null)
  const [played, setPlayed] = useState(false)
  const format = CELL_FORMAT[plan.cell]
  const count = CELL_MERCHANTS[plan.cell]
  const compare = format === 'compare'
  const ui = BANNER_UI[locale]
  const ctxFor = (offer: BannerOffer): AffBannerContext => ({
    bannerId: `${plan.group.split('/').pop()}:${offer.id}`,
    cell: plan.cell,
    format,
    merchantCount: count,
    placement: plan.placement,
    phase: plan.phase,
    category: offer.category,
    testGroup: plan.testGroup,
    bannerSlot: plan.bannerSlot,
    bannerCount: plan.bannerCount,
  })
  const ctxRef = useRef(ctxFor(plan.offers[0]))
  useEffect(() => {
    ctxRef.current = ctxFor(plan.offers[0])
  })

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    let timer: ReturnType<typeof setTimeout> | undefined
    let done = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (done) return
        if (entry.isIntersecting && entry.intersectionRatio >= AFF_VIEW_THRESHOLD) {
          setPlayed(true)
          timer ??= setTimeout(() => {
            done = true
            trackAffBanner('aff_banner_view', ctxRef.current)
            io.disconnect()
          }, AFF_VIEW_MIN_MS)
        } else if (timer) {
          clearTimeout(timer)
          timer = undefined
        }
      },
      { threshold: [0, AFF_VIEW_THRESHOLD, 1] },
    )
    io.observe(el)
    return () => {
      if (timer) clearTimeout(timer)
      io.disconnect()
    }
  }, [])

  const onClick = (offer: BannerOffer, link: MerchantLink, slot: number, route?: Record<string, string | boolean>) =>
    trackAffBanner('aff_banner_click', ctxFor(offer), {
      route,
      vendor: link.vendor,
      url: link.url,
      slot,
      market: link.market,
      productKey: offer.productKeys[0],
      priceShown: priceIsShowable(link),
    })

  const first = plan.offers[0]
  const firstImg = first ? BANNER_IMAGES[first.id as OfferId] : undefined
  if (first && first.id === 'vpn' && VPN_BRAND_PAGES.has(plan.group)) {
    return <VpnBrandBanner plan={plan} offer={first} locale={locale} innerRef={ref} onClick={onClick} />
  }
  // Strip for every shop banner (owner 2026-12-05): two-offer cells show the first offer's strip only.
  if (firstImg && !firstImg.author) {
    return <PureBanner plan={plan} offer={first} locale={locale} innerRef={ref} played={played} onClick={onClick} />
  }
  const key = `${compare ? 'compare' : 'single'}${count}` as keyof typeof AFF_RESERVED_HEIGHT
  const [hMobile, hDesktop] = AFF_RESERVED_HEIGHT[key]

  return (
    <aside
      ref={ref}
      dir={locale === 'ar' ? 'rtl' : undefined}
      lang={locale === 'pt' ? 'pt-BR' : locale}
      data-aff-banner={plan.group}
      data-aff-cell={plan.cell}
      data-aff-placement={plan.placement}
      aria-label={ui.label}
      style={{ ['--aff-h' as string]: `${hMobile}px`, ['--aff-h-sm' as string]: `${hDesktop}px` }}
      className={`relative my-10 flex min-h-[var(--aff-h)] flex-col justify-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a0b33] via-[#0b0618] to-[#2a0f4d] p-4 text-white shadow-2xl ring-2 ring-hub-indigo-edge motion-reduce:ring-white/80 sm:min-h-[var(--aff-h-sm)] sm:p-8${AFF_RAIL_ON && plan.bannerSlot === 'top' ? ' min-[1360px]:hidden' : ''}`}
    >
      {/* One-shot effects (transform/opacity only). Hidden from assistive tech, never block clicks. */}
      <span aria-hidden="true" className={`pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-2 ring-white/80 ${played ? 'motion-safe:animate-aff-glow' : ''}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 start-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 ${played ? 'motion-safe:animate-aff-shine' : ''}`} />

      {/* Decorative depth: soft light blobs and a faint grid (pure CSS, no assets). */}
      <span aria-hidden="true" className="pointer-events-none absolute -start-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-28 -end-20 h-80 w-80 rounded-full bg-hub-orange/40 blur-3xl" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className={`relative ${compare ? 'grid gap-4 sm:grid-cols-2 sm:gap-6' : ''}`}>
        {compare && (
          <span aria-hidden="true" className="absolute start-1/2 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sm font-black uppercase text-hub-indigo-ink shadow-xl ring-4 ring-hub-orange ltr:-translate-x-1/2 rtl:translate-x-1/2 sm:flex">vs</span>
        )}
        {plan.offers.map((offer) => (
          <OfferBlock key={offer.id} offer={offer} locale={locale} count={count} compare={compare} played={played} onClick={onClick} />
        ))}
      </div>

      <p className="relative text-xs leading-relaxed text-white">
        <span className="me-2 inline-block rounded-full bg-white/20 px-2 py-0.5 font-bold uppercase tracking-wide">{ui.tag}</span>
        {ui.disclosure}
      </p>
    </aside>
  )
}

/** Internal banner: no shop, no partner link. Headline = category label from the Offer table, button opens the category's internal page. */
function InternalBanner({ plan, locale }: { plan: BannerPlan; locale: BannerLocale }) {
  const ref = useRef<HTMLElement>(null)
  const row = OFFER_TABLE.find((r) => r.key === plan.internalCategory)
  const ui = INTERNAL_UI[locale]
  const path = row?.page ?? '/'
  const href = locale === 'en' ? path : `/${locale}${path === '/' ? '' : path}`
  const ctx: AffBannerContext = {
    bannerId: `${plan.group.split('/').pop()}:internal-${plan.internalCategory}`, cell: 'A1', format: 'single', merchantCount: 1, placement: plan.placement, phase: plan.phase,
    category: 'other', testGroup: 'internal', bannerSlot: plan.bannerSlot, bannerCount: plan.bannerCount,
  }
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    let timer: ReturnType<typeof setTimeout> | undefined
    let done = false
    const io = new IntersectionObserver(([entry]) => {
      if (done) return
      if (entry.isIntersecting && entry.intersectionRatio >= AFF_VIEW_THRESHOLD) {
        timer ??= setTimeout(() => { done = true; trackAffBanner('aff_banner_view', ctx); io.disconnect() }, AFF_VIEW_MIN_MS)
      } else if (timer) { clearTimeout(timer); timer = undefined }
    }, { threshold: [0, AFF_VIEW_THRESHOLD, 1] })
    io.observe(el)
    return () => { if (timer) clearTimeout(timer); io.disconnect() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <aside ref={ref} dir={locale === 'ar' ? 'rtl' : undefined} lang={locale === 'pt' ? 'pt-BR' : locale} data-aff-banner={plan.group} data-aff-cell="A1" data-aff-placement={plan.placement} data-aff-test-group="internal"
      aria-label={ui.label} style={{ ['--aff-h' as string]: '300px', ['--aff-h-sm' as string]: '240px' }}
      className={`relative my-10 flex min-h-[var(--aff-h)] flex-col justify-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-hub-indigo via-hub-violet to-hub-indigo-ink p-5 text-white shadow-2xl sm:min-h-[var(--aff-h-sm)] sm:p-8${AFF_RAIL_ON && plan.bannerSlot === 'top' ? ' min-[1360px]:hidden' : ''}`}>
      <p className="text-2xl font-black leading-tight tracking-tight sm:text-4xl">{row?.labels[locale] ?? row?.labels.en ?? ''}</p>
      <p className="text-base leading-relaxed text-white sm:text-lg">{ui.reason}</p>
      <div>
        <a href={href} onClick={() => trackAffBanner('aff_banner_click', ctx, { vendor: 'PromptQuorum', url: `https://www.promptquorum.com${href}`, slot: 1, market: 'global', productKey: plan.internalCategory ?? 'internal', priceShown: false, route: { route_step: 'internal', has_tag: false } })}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-hub-orange px-5 py-3.5 text-base font-black text-white shadow-xl ring-2 ring-white/70 after:absolute after:inset-0 after:z-[5] after:content-[''] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-7 sm:py-4 sm:text-lg">
          <span>{ui.cta}</span>
          <ArrowIcon />
        </a>
      </div>
      <p className="relative text-xs leading-relaxed text-white">
        <span className="me-2 inline-block rounded-full bg-white/20 px-2 py-0.5 font-bold uppercase tracking-wide">{ui.tag}</span>
        {ui.disclosure}
      </p>
    </aside>
  )
}

/** Side rail (order 2026-12-05, section 7): from 1,360 px viewport width the top banner moves from the text into a 256 px column beside the article. */
/** Hans 2026-12-05: top banner on every page at every width; the side rail is off (set true to bring it back). */
const AFF_RAIL_ON = false
const RAIL_STYLE = { insetInlineStart: 'calc(50% + 25rem)' } as const

function useBannerView(ref: React.RefObject<HTMLElement | null>, ctx: AffBannerContext) {
  const ctxRef = useRef(ctx)
  useEffect(() => { ctxRef.current = ctx })
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    let timer: ReturnType<typeof setTimeout> | undefined
    let done = false
    const io = new IntersectionObserver(([entry]) => {
      if (done) return
      if (entry.isIntersecting && entry.intersectionRatio >= AFF_VIEW_THRESHOLD) {
        timer ??= setTimeout(() => { done = true; trackAffBanner('aff_banner_view', ctxRef.current); io.disconnect() }, AFF_VIEW_MIN_MS)
      } else if (timer) { clearTimeout(timer); timer = undefined }
    }, { threshold: [0, AFF_VIEW_THRESHOLD, 1] })
    io.observe(el)
    return () => { if (timer) clearTimeout(timer); io.disconnect() }
  }, [ref])
}

function RailOffer({ offer, locale, ctx }: { offer: BannerOffer; locale: BannerLocale; ctx: AffBannerContext }) {
  const ui = BANNER_UI[locale]
  const copy = offer.copy[locale]
  const link = offer.merchantsByLocale[locale][0]
  const img = BANNER_IMAGES[offer.id as OfferId]
  const pathname = usePathname() ?? ''
  const routing: RouteMeta | null = useRouteMeta(offer.id, locale, 'banner', internalPageForOffer(offer.id, locale), ROUTING_ON)
  if (!link) return null
  const routed = ROUTING_ON && routing !== null
  const label = ui.cta.replace('{vendor}', routed ? routing.merchant : link.vendor)
  return (
    <div className="relative flex flex-col gap-2">
      <div className="overflow-hidden rounded-xl bg-white p-1 ring-1 ring-white/60">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white">
          {img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img.src} srcSet={bannerSrcSet(img.src)} sizes="256px" alt={img.alt} width={960} height={720} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-hub-orange to-hub-indigo text-white"><CategoryIcon category={offer.category} className="h-16 w-16" /></div>
          )}
        </div>
      </div>
      <p className="text-base font-black leading-snug">{copy.headline}</p>
      <a
        href={routed ? goHref(offer.id, locale, 'banner', pathname, internalPageForOffer(offer.id, locale)) : buildMerchantUrl(link)}
        target="_blank"
        rel={routed && routing.has_tag ? 'nofollow sponsored noopener noreferrer' : merchantRel(link)}
        onClick={() =>
          trackAffBanner('aff_banner_click', ctx, { route: routed ? routeProps(routing, offer.id) : undefined, vendor: link.vendor, url: link.url, slot: 1, market: link.market, productKey: offer.productKeys[0], priceShown: false })
        }
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-hub-orange px-4 py-3 text-sm font-black text-white shadow-xl ring-2 ring-white/70 after:absolute after:inset-0 after:z-[5] after:content-[''] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span>{label}</span>
        <ArrowIcon />
      </a>
    </div>
  )
}

function Rail({ plan, locale }: { plan: BannerPlan; locale: BannerLocale }) {
  const ref = useRef<HTMLElement>(null)
  const ui = plan.internalCategory ? INTERNAL_UI[locale] : BANNER_UI[locale]
  const first = plan.offers[0]
  const ctx: AffBannerContext = {
    bannerId: `${plan.group.split('/').pop()}:${plan.internalCategory ? 'internal-' + plan.internalCategory : first?.id}`,
    cell: plan.cell, format: 'single', merchantCount: 1, placement: plan.placement, phase: plan.phase, category: first?.category ?? 'other',
    testGroup: plan.testGroup, bannerSlot: 'rail', bannerCount: plan.bannerCount,
  }
  useBannerView(ref, ctx)
  const row = plan.internalCategory ? OFFER_TABLE.find((r) => r.key === plan.internalCategory) : undefined
  const path = row?.page ?? '/'
  const href = locale === 'en' ? path : `/${locale}${path === '/' ? '' : path}`
  return (
    <aside
      ref={ref}
      dir={locale === 'ar' ? 'rtl' : undefined}
      lang={locale === 'pt' ? 'pt-BR' : locale}
      data-aff-banner={plan.group}
      data-aff-rail="true"
      data-aff-test-group={plan.testGroup}
      aria-label={ui.label}
      style={RAIL_STYLE}
      className="fixed top-28 z-30 hidden max-h-[calc(100vh-8rem)] w-64 flex-col gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-hub-indigo via-hub-violet to-hub-indigo-ink p-3 text-white shadow-2xl ring-2 ring-hub-indigo-edge min-[1360px]:flex"
    >
      {plan.internalCategory ? (
        <div className="relative flex flex-col gap-2">
          <p className="text-lg font-black leading-snug">{row?.labels[locale] ?? row?.labels.en ?? ''}</p>
          <a
            href={href}
            onClick={() => trackAffBanner('aff_banner_click', ctx, { vendor: 'PromptQuorum', url: `https://www.promptquorum.com${href}`, slot: 1, market: 'global', productKey: plan.internalCategory ?? 'internal', priceShown: false, route: { route_step: 'internal', has_tag: false } })}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-hub-orange px-4 py-3 text-sm font-black text-white shadow-xl ring-2 ring-white/70 after:absolute after:inset-0 after:z-[5] after:content-[''] hover:brightness-110"
          >
            <span>{(ui as (typeof INTERNAL_UI)['en']).cta}</span>
            <ArrowIcon />
          </a>
        </div>
      ) : (
        plan.offers.map((o) => <RailOffer key={o.id} offer={o} locale={locale} ctx={ctx} />)
      )}
      <p className="text-[11px] leading-snug text-white">
        <span className="me-1.5 inline-block rounded-full bg-white/20 px-1.5 py-0.5 font-bold uppercase tracking-wide">{ui.tag}</span>
        {ui.disclosure}
      </p>
    </aside>
  )
}

// Side panels (owner 2026-12-05): 160x600 panels left and right of the article on very wide, tall screens (>= 1600 px wide).
// Only on pages with extra banners (extra.ts). Sticky inside a column as tall as the article, so each panel stays in view while scrolling and stops
// at the end of the article. The caption under the panel is the same disclosure string as the top banner and is part of the sticky block.
// Same target/rel as the top banner links; no "Ad" label (there is no affiliate agreement). Hidden below the breakpoint (display: none), so the
// image is not loaded and no view is counted there.
const PANEL_NAME: Partial<Record<string, string>> = {
  'gpu-24gb': 'gpu', 'gpu-budget': 'gpu', 'mini-pc': 'mini-pc', mac: 'mac', 'memory-storage': 'memory-storage', nas: 'nas', laptop: 'laptop',
  'solar-kit': 'solar-kit', vpn: 'vpn', monitor: 'monitor', 'cloud-gpu': 'cloud-gpu',
}

// The panel follows the scroll and sits vertically centred in the window, never under the header and never cut off: its height shrinks on short
// windows (600 px at most) so panel + caption (~5rem) always fit between the header (5.5rem) and the bottom edge.
const PANEL_H = 'min(600px, max(260px, calc(100vh - 14rem)))'
const STICKY_STYLE = { ['--ph' as string]: PANEL_H, top: 'max(5.5rem, calc((100vh - var(--ph) - 5rem) / 2))' } as React.CSSProperties

function SidePanel({ plan, slot, locale }: { plan: BannerPlan; slot?: 'mid' | 'late'; locale: BannerLocale }) {
  const ref = useRef<HTMLElement>(null)
  const ui = BANNER_UI[locale]
  const offer = plan.offers[0]
  const pathname = usePathname() ?? ''
  const routing: RouteMeta | null = useRouteMeta(offer?.id, locale, 'banner', internalPageForOffer(offer?.id ?? '', locale), ROUTING_ON)
  const ctx: AffBannerContext = {
    bannerId: `${plan.group.split('/').pop()}:${offer?.id}`, cell: 'A1', format: 'single', merchantCount: 1, placement: plan.placement, phase: plan.phase,
    category: offer?.category ?? 'other', testGroup: plan.testGroup, bannerSlot: 'side', bannerCount: plan.bannerCount,
  }
  useBannerView(ref, ctx)
  const name = offer ? PANEL_NAME[offer.id] : undefined
  const link = offer?.merchantsByLocale[locale][0]
  if (!offer || !name || !link) return null
  const routed = ROUTING_ON && routing !== null
  const label = ui.cta.replace('{vendor}', routed ? routing.merchant : link.vendor)
  const base = `/images/aff-banner/panel-${name}-160x600`
  const alt = (plan.extra ?? BANNER_IMAGES[offer.id as OfferId])?.alt ?? offer.copy[locale].headline
  return (
    <aside ref={ref} dir={locale === 'ar' ? 'rtl' : undefined} lang={locale === 'pt' ? 'pt-BR' : locale} data-aff-banner={plan.group} data-aff-side="true" data-aff-placement={plan.placement} aria-label={ui.label} className="w-[160px]">
      <a
        href={routed ? goHref(offer.id, locale, 'banner', pathname, internalPageForOffer(offer.id, locale), slot) : buildMerchantUrl(link)}
        target="_blank"
        rel={routed && routing.has_tag ? 'nofollow sponsored noopener noreferrer' : merchantRel(link)}
        onClick={() => trackAffBanner('aff_banner_click', ctx, { route: routed ? routeProps(routing, offer.id) : undefined, vendor: link.vendor, url: link.url, slot: 1, market: link.market, productKey: offer.productKeys[0], priceShown: false })}
        aria-label={`${offer.copy[locale].headline}: ${label}`}
        className="group relative block h-[var(--ph)] w-[160px] overflow-hidden rounded-md bg-[#0b0618] ring-1 ring-fuchsia-400/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-500"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}.webp`} srcSet={`${base}.webp 1x, ${base}@2x.webp 2x`} width={160} height={600} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        <span className="absolute bottom-3 end-3 flex items-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white shadow-lg ring-1 ring-white/60 transition-transform group-hover:scale-110">
            <span className="sr-only">{label}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.4 11.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 7H6" /></svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="-ms-1 -mt-3 h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </span>
        </span>
      </a>
      <p className="mt-1 w-[160px] text-[11px] leading-snug text-text-secondary">{ui.disclosure}</p>
    </aside>
  )
}

/** One side panel column (left or right, per AFF_SIDE_PANEL_PAGES). Place as the first child of the positioned (relative) page-content wrapper (max-w-3xl), so they span the whole page text from the title down. */
export function AffiliateSidePanels() {
  const pathname = usePathname() ?? ''
  const locale = localeFromPath(pathname) as BannerLocale
  const plans = bannerPlansFor(pathname)
  if (plans.length < 1 || plans[0].testGroup === 'internal' || !AFF_SIDE_PANEL_PAGES[plans[0].group]) return null
  const side = AFF_SIDE_PANEL_PAGES[plans[0].group]
  const top = plans[0]
  const mid = plans.find((p) => p.placement === 'AP2')
  const late = plans.find((p) => p.placement === 'AP4')
  // <section>, not <div>: some page wrappers style direct <div> children (border + padding).
  const show = 'pointer-events-none absolute inset-y-0 hidden w-[160px] min-[1600px]:block'
  return (
    <>
      {side === 'left' && (
        <section role="presentation" className={show} style={{ right: 'calc(100% + 1.5rem)' }}>
          <div className="pointer-events-auto sticky" style={STICKY_STYLE}><SidePanel plan={late ?? top} slot={late ? 'late' : undefined} locale={locale} /></div>
        </section>
      )}
      {side === 'right' && (
        <section role="presentation" className={show} style={{ left: 'calc(100% + 1.5rem)' }}>
          <div className="pointer-events-auto sticky" style={STICKY_STYLE}><SidePanel plan={mid ?? top} slot={mid ? 'mid' : undefined} locale={locale} /></div>
        </section>
      )}
    </>
  )
}
