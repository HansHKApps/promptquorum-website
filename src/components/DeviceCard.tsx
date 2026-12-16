'use client'
// Device card (order 2026-12-06): ONE card per device, 21:9, whole card is the link /go/<device>. The device name is HTML text laid over the topic picture
// (its left half is empty); a long name or a device without a topic uses the neutral picture. Name text comes from the page data, never from a picture.
import { usePathname } from 'next/navigation'
import { createContext, useContext } from 'react'
import { ButtonMarker, PURPLE_BUTTON_CLASS, ShoppingBagIcon, SMALL_BUTTON_CLASS } from '@/components/InlineButtonParts'
import { AFFILIATE_LINK_MARKER } from '@/lib/affiliate-links'
import { goHref, useVisitorCountry } from '@/lib/affiliate-routing/client'
import { resolveDevice, type Device } from '@/lib/affiliate-routing/devices'
import { inlineButtonArmFor, inlineButtonShopWording, inlineButtonWording, shopLabelOn } from '@/lib/inline-button-test'
import { deviceShopName, hostOf } from '@/lib/inline-shop-name'
import { inlineTestProps } from '@/lib/tracking/affiliate'
import { inlineClickProps, localeAndCluster, testClickProps, type InlineClickInfo } from '@/lib/tracking/umami-events'
import { fitDeviceName } from '@/lib/device-name-fit'
import { planDeviceCards, type DevicePlan } from '@/lib/device-links'

export const DevicePlanContext = createContext<DevicePlan | null>(null)
export const useDevicePlan = () => useContext(DevicePlanContext)
export { planDeviceCards }

type Format = 'picture' | 'picture-text' | 'picture-small' | 'text'
interface Click { format: Format; arm: string; wording: string; info: InlineClickInfo }

function trackDeviceClick(d: Device, lang: string, placement: string, c: Click) {
  try {
    const path = typeof window !== 'undefined' ? window.location.pathname : ''
    ;(window as unknown as { umami?: { track: (n: string, p: Record<string, unknown>) => void } }).umami?.track('affiliate_click', {
      destination_domain: `go/${d.key}`, product_category: d.offer, product_name: d.name, price_range: 'n/a', source_page: path, language: lang,
      partner: `go/${d.key}`, product: d.name.slice(0, 80), placement, page: path, has_tag: false, route_step: 'device', program: 'none',
      button_format: c.format, page_format: `${path}|${c.format}`, page_tag: `${path}|notag`,
      ...localeAndCluster(path || '/'),
      ...inlineTestProps(c.arm, c.wording),
      ...inlineClickProps(c.info, c.arm, path),
      ...testClickProps(),
    })
  } catch { /* tracking must never block the click */ }
}

/** One card per device. In the in-text button test the page arm decides the look (P0 / outside the test: the 21:9 card); the /go link is the same in every arm. */
export function DeviceCard({ device, lang, placement = 'device-card' }: { device: Device; lang: string; placement?: string }) {
  const pathname = usePathname() ?? ''
  const test = inlineButtonArmFor(pathname)
  const visitorCountry = useVisitorCountry()
  // Same decision as /go (resolveDevice), with the same country header.
  const route = visitorCountry ? resolveDevice(device.key, visitorCountry === 'unknown' ? null : visitorCountry, lang) : null
  const shop = route && shopLabelOn(pathname) ? deviceShopName(route) : null
  const wording = inlineButtonWording(test.arm, lang)
  const label = inlineButtonShopWording(test.arm, lang, shop)
  const format: Format = test.group === 'T0' ? 'text' : test.group === 'S' ? 'picture-small' : test.group === 'W' ? 'picture-text' : 'picture'
  const fit = fitDeviceName(device.name, device.topic !== 'neutral')
  const base = `/images/device-bg/${fit.picture === 'neutral' ? 'neutral' : device.topic}`
  const link = {
    href: goHref(device.key, lang, 'picture', pathname.replace(/^\/(de|fr|ja|zh|es|pt|ar|ko)(?=\/)/, '')),
    target: '_blank',
    rel: 'nofollow sponsored noopener',
    onClick: () =>
      trackDeviceClick(device, lang, placement, {
        format, arm: test.inTest ? test.arm : 'none', wording: wording ?? '',
        info: {
          element: 'device-card', shopShown: !!shop, visitorCountry,
          shop: route ? hostOf(route.destination) : 'unknown',
          shopRouteStep: route ? (route.resolved?.step ?? route.step) : 'pending',
        },
      }),
    'data-device': device.key,
    'data-arm': test.inTest ? test.arm : 'none',
    'data-format': format,
  }

  if (test.group === 'T0') {
    return (
      <span className="inline-flex flex-col gap-0.5 self-start">
        <a {...link} className={PURPLE_BUTTON_CLASS}>
          <ShoppingBagIcon />
          {device.name}
        </a>
        <ButtonMarker text={AFFILIATE_LINK_MARKER[lang] ?? AFFILIATE_LINK_MARKER.en} />
      </span>
    )
  }

  if (test.group === 'S') {
    return (
      <a
        {...link}
        aria-label={`${device.name}: ${label}`}
        dir="ltr"
        className={`affiliate-link affiliate-device-small relative flex w-[200px] max-w-full items-center justify-between gap-1 self-start overflow-hidden bg-slate-900 py-0.5 pl-2 pr-1 no-underline ${SMALL_BUTTON_CLASS}`}
        style={{ minHeight: '32px' }}
      >
        <img src={`${base}-480.webp`} alt="" width={480} height={206} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <span className="relative min-w-0 text-[10px] font-extrabold leading-[11px] text-white" style={{ textShadow: '0 1px 4px rgba(10,4,30,.9)' }}>{device.name}</span>
        <span aria-hidden="true" dir="auto" className="relative max-w-[55%] shrink-0 rounded-xl bg-white/95 px-1.5 py-px text-center text-[10px] font-semibold leading-[11px] text-slate-900 shadow">{label}</span>
      </a>
    )
  }

  return (
    <a
      {...link}
      aria-label={label ? `${device.name}: ${label}` : device.name}
      dir="ltr"
      className="affiliate-link affiliate-device-card group relative block w-full max-w-[480px] overflow-hidden rounded-xl no-underline"
      style={{ aspectRatio: '21 / 9', containerType: 'inline-size' }}
    >
      <img
        src={`${base}-960.webp`}
        srcSet={`${base}-480.webp 480w, ${base}-960.webp 960w, ${base}-1440.webp 1440w`}
        sizes="(max-width: 520px) 92vw, 480px"
        alt=""
        width={1440}
        height={617}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
      />
      <span className="absolute inset-y-0 left-0 flex items-center" style={{ width: fit.picture === 'neutral' ? '100%' : '54%', paddingLeft: '5cqw', paddingRight: '3cqw' }}>
        <span className="font-extrabold text-white" style={{ fontSize: `${fit.sizeCqw}cqw`, lineHeight: 1.06, textShadow: '0 1px 8px rgba(10,4,30,.7)' }}>
          {fit.lines.map((l, i) => (<span key={i} className="block whitespace-nowrap">{l}</span>))}
        </span>
      </span>
      {label ? (
        // W arms: action wording bottom right, below the vertically centred name, so a long name is never covered.
        <span aria-hidden="true" dir="auto" className="absolute bottom-[5%] right-[3%] max-w-[52%] rounded-2xl bg-white/95 px-2.5 py-0.5 text-center text-[12px] font-semibold leading-tight text-slate-900 shadow">{label}</span>
      ) : null}
    </a>
  )
}

/** Cards the plan puts under one bullet / paragraph / list item. `as` = li inside a list, div elsewhere. */
export function DevicePlaced({ sectionKey, kind, a, b = 0, lang, as = 'div' }: { sectionKey: string; kind: 'bullet' | 'paragraph' | 'list'; a: number; b?: number; lang: string; as?: 'li' | 'div' }) {
  const plan = useDevicePlan()
  const devs = plan?.slots[`${sectionKey}|${kind}|${a}|${b}`]
  if (!devs || devs.length === 0) return null
  const inner = <div className="flex flex-wrap gap-3 my-2">{devs.map((d) => <DeviceCard key={d.key} device={d} lang={lang} />)}</div>
  return as === 'li' ? <li className="list-none">{inner}</li> : inner
}
