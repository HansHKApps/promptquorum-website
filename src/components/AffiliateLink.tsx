'use client'

import { affiliateRelFor, trackAffiliateClick } from '@/lib/tracking/affiliate'
import { useContext } from 'react'
import { usePathname } from 'next/navigation'
import { DeviceCard } from '@/components/DeviceCard'
import { deviceForName, isDeviceButtonPage } from '@/lib/device-links'
import { localizeProviderUrl } from '@/lib/provider-locale-urls'
import { pictureButtonFor } from '@/lib/picture-buttons'
import { PictureButtonsContext } from '@/components/PictureButtonsContext'
import { inlineButtonArmFor, inlineButtonWording } from '@/lib/inline-button-test'
import {
  AFFILIATE_LINK_MARKER,
  getAffiliateProduct,
  type AffiliateProductKey,
} from '@/lib/affiliate-links'

interface AffiliateLinkProps {
  /**
   * Reference a product from the central catalog (src/lib/affiliate-links.ts).
   * When set, url / productName / productCategory / priceRange / default label
   * are resolved from the catalog and the explicit props below become optional.
   */
  productKey?: AffiliateProductKey
  url?: string
  productName?: string
  productCategory?: string
  priceRange?: string
  lang: string
  /** Visible link text. Defaults to the catalog/product label. */
  label?: string
  /** 'inline' = text link in prose; 'button' = standalone call-to-action; 'card' = picture card (needs `image`). */
  variant?: 'inline' | 'button' | 'card'
  /** Brand picture for variant 'card': base path of the .webp (a -480 and -1440 sibling must exist). Alt = product name only. */
  image?: string
  /** Render the disclosed product-link marker beside the link. Default true. */
  showMarker?: boolean
  /** Where the link sits, for analytics: top-box, table, inline, footer. Default "inline". */
  placement?: string
}

const ShoppingBagIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="shrink-0"
  >
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
)

const CARD_FEATHER =
  'linear-gradient(to right, transparent 0, #000 3.5%, #000 96.5%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 22%, #000 78%, transparent 100%)'
const CARD_FEATHER_STYLE = {
  WebkitMaskImage: CARD_FEATHER,
  maskImage: CARD_FEATHER,
  WebkitMaskComposite: 'source-in',
  maskComposite: 'intersect',
} as React.CSSProperties

/** Light feather for the small picture buttons: the big letters must never fade, only the outermost edge. */
const BUTTON_FEATHER =
  'linear-gradient(to right, transparent 0, #000 3%, #000 97%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 9%, #000 91%, transparent 100%)'
const BUTTON_FEATHER_STYLE = {
  WebkitMaskImage: BUTTON_FEATHER,
  maskImage: BUTTON_FEATHER,
  WebkitMaskComposite: 'source-in',
  maskComposite: 'intersect',
} as React.CSSProperties

/**
 * Outbound product link for affiliate buying-guide articles.
 *
 * rel is chosen per link by affiliateRelFor(): a plain provider URL carries
 * rel="nofollow" (no commission is earned on it), and a URL that carries a real
 * referral / affiliate code (see monetised-link-signals.json) carries
 * rel="nofollow sponsored". Nothing to flip at go-live: writing the code into the
 * link is what changes the rel.
 */
export function AffiliateLink({
  productKey,
  url,
  productName,
  productCategory,
  priceRange,
  lang,
  label,
  variant = 'inline',
  image,
  showMarker = true,
  placement,
}: AffiliateLinkProps) {
  // Resolve from the central catalog when a productKey is supplied; explicit
  // props always win if both are passed.
  const product = productKey ? getAffiliateProduct(productKey) : undefined
  const pictureOn = useContext(PictureButtonsContext)
  const pathname = usePathname() ?? ''
  // In-text button test (docs/affiliate-inline-button-test.md): the arm comes from the English page path, so every template and locale agrees.
  const test = inlineButtonArmFor(pathname)
  const wording = inlineButtonWording(test.arm, lang)
  // T0 shows the old purple button; the provider link itself stays identical in every arm.
  const showPicture = pictureOn && test.group !== 'T0'
  const testAttrs = { 'data-arm': test.inTest ? test.arm : 'none', 'data-wording': wording ?? '' }
  // Local-language page of the provider when one exists (owner rule: local versions always).
  const resolvedUrl = localizeProviderUrl(url ?? product?.url ?? '', lang, pictureOn) || undefined
  const resolvedName = productName ?? product?.label
  const resolvedCategory = productCategory ?? product?.category
  const resolvedPrice = priceRange ?? product?.priceRange

  if (!resolvedUrl || !resolvedName || !resolvedCategory) {
    throw new Error(
      'AffiliateLink requires a productKey or explicit url/productName/productCategory',
    )
  }

  // Device pages (src/lib/device-links.ts): a link for a known device is ONE device card that goes through /go/<device>.
  const device = variant !== 'inline' && isDeviceButtonPage(pathname) ? deviceForName(resolvedName) : null
  if (device) return <DeviceCard device={device} lang={lang} placement={placement} />

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackAffiliateClick({
      format: (e.currentTarget.dataset.format as 'text' | 'picture' | 'picture-text' | 'picture-small' | undefined) ?? (e.currentTarget.classList.contains('affiliate-picture-button') ? 'picture' : 'text'),
      arm: e.currentTarget.dataset.arm,
      wording: e.currentTarget.dataset.wording,
      placement: e.currentTarget.dataset.placement,
      url: resolvedUrl,
      productName: resolvedName,
      productCategory: resolvedCategory,
      priceRange: resolvedPrice,
      lang,
    })
  }

  const text = label ?? resolvedName
  const marker = AFFILIATE_LINK_MARKER[lang] ?? AFFILIATE_LINK_MARKER.en

  if (variant === 'card' && image) {
    // Picture card: ONLY the picture (brand name is in the image) plus one text-free coin-stack icon. No label, price or tag on the card.
    // Whole picture is the link; accessible name = brand name; same rel / tracking as the button variant.
    // Edges are feathered into the page background (picture-design-rules Rule 1).
    return (
      <a
        href={resolvedUrl}
        target="_blank"
        rel={affiliateRelFor(resolvedUrl)}
        onClick={handleClick}
        data-placement={placement}
        data-format="picture"
        {...testAttrs}
        aria-label={resolvedName}
        className="affiliate-link group relative block aspect-video w-full min-w-0 overflow-hidden rounded-2xl no-underline"
      >
        <img
          src={image}
          srcSet={`${image.replace('.webp', '-480.webp')} 480w, ${image} 960w, ${image.replace('.webp', '-1440.webp')} 1440w`}
          sizes="(max-width: 639px) 92vw, 720px"
          alt={resolvedName}
          width={1920}
          height={1088}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
          style={CARD_FEATHER_STYLE}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[6%] start-[4%] inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white shadow-lg ring-1 ring-white/30 group-hover:from-fuchsia-500 group-hover:to-violet-500 sm:h-9 sm:w-9"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <ellipse cx="12" cy="6" rx="7" ry="3" />
            <path d="M5 6v4c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
            <path d="M5 10v4c0 1.66 3.13 3 7 3s7-1.34 7-3v-4" />
            <path d="M5 14v4c0 1.66 3.13 3 7 3s7-1.34 7-3v-4" />
          </svg>
        </span>
      </a>
    )
  }

  if (variant === 'button' && showPicture) {
    // Small InVideo picture button (320x50): picture only, no label / price / tagline. Whole picture is the link.
    // Sits next to its siblings at the same level when the row is wide enough (parent is a flex-wrap row) and wraps when not.
    const pb = pictureButtonFor(resolvedName, resolvedUrl)
    if (pb) {
      const small = test.group === 'S' && !!wording
      const withText = test.group === 'W' && !!wording
      const format = small ? 'picture-small' : withText ? 'picture-text' : 'picture'
      return (
        <span className="inline-flex max-w-full items-start self-start">
          <a
            href={resolvedUrl}
            target="_blank"
            rel={affiliateRelFor(resolvedUrl)}
            onClick={handleClick}
            data-placement={placement}
            data-format={format}
            {...testAttrs}
            aria-label={wording ? `${pb.alt}: ${wording}` : pb.alt}
            className={`affiliate-link affiliate-picture-button relative block max-w-full overflow-hidden no-underline ${
              small ? 'w-[200px] rounded-xl shadow-sm ring-1 ring-white/10 transition hover:brightness-110 hover:shadow-md' : 'w-[320px] rounded-lg'
            }`}
            style={{ aspectRatio: '32 / 5' }}
          >
            <img
              src={pb.src1x}
              srcSet={small ? undefined : `${pb.src1x} 320w, ${pb.src2x} 640w`}
              sizes={small ? '200px' : '320px'}
              alt={pb.alt}
              width={small ? 320 : 640}
              height={small ? 50 : 100}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover"
              style={BUTTON_FEATHER_STYLE}
            />
            {wording ? (
              // Action wording is real HTML on top of the picture (name left in the picture, action right). Physical right/left on purpose:
              // the picture is not mirrored on RTL pages, so the pill must stay on the side without the brand name.
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-white/95 font-semibold leading-tight text-slate-900 shadow ${
                  small ? 'max-w-[52%] px-1.5 py-px text-[10px] leading-[11px]' : 'max-w-[50%] px-2.5 py-0.5 text-[12px]'
                }`}
              >
                {wording}
              </span>
            ) : null}
          </a>
        </span>
      )
    }
  }

  if (variant === 'button') {
    return (
      <span className="inline-flex flex-col gap-0.5">
        <a
          href={resolvedUrl}
          target="_blank"
          rel={affiliateRelFor(resolvedUrl)}
          onClick={handleClick}
          data-placement={placement}
          data-format="text"
          {...testAttrs}
          className="affiliate-link inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-white no-underline hover:bg-primary/90"
        >
          <ShoppingBagIcon />
          {text}
        </a>
        {showMarker && (
          <span className="text-[10px] uppercase tracking-wide text-text-secondary">
            {marker}
          </span>
        )}
      </span>
    )
  }

  return (
    <a
      href={resolvedUrl}
      target="_blank"
      rel={affiliateRelFor(resolvedUrl)}
      onClick={handleClick}
      data-placement={placement}
      data-format="text"
      {...testAttrs}
      className="affiliate-link inline-flex items-center gap-1 font-medium text-primary hover:underline"
    >
      <ShoppingBagIcon />
      {text}
      {showMarker && (
        <span className="ml-1 text-[10px] uppercase tracking-wide text-text-secondary">
          ({marker})
        </span>
      )}
    </a>
  )
}
