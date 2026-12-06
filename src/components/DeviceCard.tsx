'use client'
// Device card (order 2026-12-06): ONE card per device, 21:9, whole card is the link /go/<device>. The device name is HTML text laid over the topic picture
// (its left half is empty); a long name or a device without a topic uses the neutral picture. Name text comes from the page data, never from a picture.
import { usePathname } from 'next/navigation'
import { createContext, useContext } from 'react'
import { goHref } from '@/lib/affiliate-routing/client'
import type { Device } from '@/lib/affiliate-routing/devices'
import { fitDeviceName } from '@/lib/device-name-fit'
import { planDeviceCards, type DevicePlan } from '@/lib/device-links'

export const DevicePlanContext = createContext<DevicePlan | null>(null)
export const useDevicePlan = () => useContext(DevicePlanContext)
export { planDeviceCards }

function trackDeviceClick(d: Device, lang: string, placement: string) {
  try {
    const path = typeof window !== 'undefined' ? window.location.pathname : ''
    ;(window as unknown as { umami?: { track: (n: string, p: Record<string, unknown>) => void } }).umami?.track('affiliate_click', {
      destination_domain: `go/${d.key}`, product_category: d.offer, product_name: d.name, price_range: 'n/a', source_page: path, language: lang,
      partner: `go/${d.key}`, product: d.name.slice(0, 80), placement, page: path, has_tag: false, route_step: 'device', program: 'none',
      button_format: 'picture', page_format: `${path}|picture`, page_tag: `${path}|notag`,
    })
  } catch { /* tracking must never block the click */ }
}

export function DeviceCard({ device, lang, placement = 'device-card' }: { device: Device; lang: string; placement?: string }) {
  const pathname = usePathname() ?? ''
  const fit = fitDeviceName(device.name, device.topic !== 'neutral')
  const base = `/images/device-bg/${fit.picture === 'neutral' ? 'neutral' : device.topic}`
  return (
    <a
      href={goHref(device.key, lang, 'picture', pathname.replace(/^\/(de|fr|ja|zh|es|pt|ar|ko)(?=\/)/, ''))}
      target="_blank"
      rel="nofollow sponsored noopener"
      onClick={() => trackDeviceClick(device, lang, placement)}
      aria-label={device.name}
      dir="ltr"
      data-device={device.key}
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
