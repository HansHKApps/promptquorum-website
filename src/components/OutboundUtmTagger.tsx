'use client'

import { useEffect } from 'react'
import { campaignForPath, contentForPath, withUtm, type Placement } from '@/lib/outbound-utm'

// Adds our source tag (src/lib/outbound-utm.ts) to every external link in the DOM: once after hydration, again for
// links added later (MutationObserver), and at hover/focus/touch/right-click as a safety net. Order U1 (2026-12-05):
// before this ran only on interaction, so a page scan without interaction saw no tag.
// Server HTML keeps the clean URL (documented rule, CLAUDE.md); /go redirects tag their own target on the server.
// Opt out for a single link with data-no-utm.

const EVENTS = ['mouseover', 'focusin', 'touchstart', 'pointerdown', 'contextmenu', 'auxclick'] as const

function placementFor(a: HTMLAnchorElement): Placement {
  if (a.closest('[data-aff-banner],[data-aff-rail],[data-aff-side]')) return 'banner'
  if (a.closest('[data-askhans-picture]')) return 'askhans-picture'
  if (a.hasAttribute('data-placement') || a.closest('[data-check-price]')) return 'check-price'
  const c = campaignForPath(window.location.pathname)
  if (c === 'directory' || c === 'app-review') return 'directory'
  if (a.closest('article,main,[data-article-body]')) return 'in-text'
  return 'other'
}

function tagLink(a: Element) {
  if (!(a instanceof HTMLAnchorElement) || a.hasAttribute('data-no-utm')) return
  const href = a.getAttribute('href') ?? ''
  if (!/^https?:\/\//i.test(href)) return
  const tagged = withUtm(href, { campaign: placementFor(a), content: contentForPath(window.location.pathname) })
  if (tagged !== href) a.setAttribute('href', tagged)
}

function tag(e: Event) {
  const target = e.target
  if (!(target instanceof Element)) return
  const a = target.closest('a[href]')
  if (a) tagLink(a)
}

function tagAll(root: ParentNode) {
  root.querySelectorAll('a[href^="http"]').forEach(tagLink)
}

export function OutboundUtmTagger() {
  useEffect(() => {
    for (const ev of EVENTS) document.addEventListener(ev, tag, { capture: true, passive: true })
    tagAll(document)
    let timer: number | undefined
    const mo = new MutationObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => tagAll(document), 150)
    })
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] })
    return () => {
      for (const ev of EVENTS) document.removeEventListener(ev, tag, { capture: true })
      mo.disconnect()
      window.clearTimeout(timer)
    }
  }, [])
  return null
}
