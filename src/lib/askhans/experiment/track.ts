'use client'

// Event sender for the Ask Hans button experiment. Client only. Every function swallows its own errors:
// analytics must never stop the assistant from opening.

import { CTA_EVENTS, CTA_UMAMI_ONLY, CTA_EXPERIMENT_ENABLED, CTA_EXPERIMENT_ID, pageCategory, type CtaEvent, type CtaPlacement } from './config'
import { getAssignment } from './variant'

export interface CtaEventExtra {
  via?: CtaPlacement | 'other'
  /** ask_hans_session_end only: conversations / questions / active seconds of one use session */
  convs?: number
  qs?: number
  secs?: number
  /** ask_hans_consent_choice only */
  choice?: 'yes' | 'no'
}

const onceMemory = new Set<string>()

/** True the first time `key` is seen in this page load (memory only, nothing is written to browser storage). */
export function onceCta(key: string): boolean {
  const k = `askhans.cta.once.${key}`
  if (onceMemory.has(k)) return false
  onceMemory.add(k)
  return true
}

function device(): 'mobile' | 'desktop' {
  try {
    return window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop'
  } catch {
    return 'desktop'
  }
}

function langOf(pathname: string): string {
  return /^\/(de|fr|ja|zh|es|pt|ar|ko)(?=\/|$)/.exec(pathname)?.[1] ?? 'en'
}

/**
 * Sends one experiment event. `consentYes` is the caller's current Ask Hans consent: events marked consent-only in
 * CTA_EVENTS are dropped unless it is true. Counters go to /api/ask/exp (Redis, no visitor ID); the same event is
 * mirrored to Umami (cookieless) under the same name. Events in CTA_UMAMI_ONLY go to Umami only.
 */
export function trackCta(event: CtaEvent, consentYes: boolean, extra: CtaEventExtra = {}): void {
  try {
    if (!CTA_EXPERIMENT_ENABLED) return
    if (CTA_EVENTS[event].consent && !consentYes) return
    const a = getAssignment()
    if (!a.tracked) return
    const page = window.location.pathname
    const base = { exp: CTA_EXPERIMENT_ID, variant: a.variant, lang: langOf(page), device: device(), cat: pageCategory(page) }
    try {
      // The impression sends only the variant (the URL is already recorded by Umami); the other CTA events send the full base.
      window.umami?.track(event, event === 'ask_hans_button_impression' ? { variant: a.variant } : { ...base, via: extra.via })
    } catch {
      // ignore
    }
    if (CTA_UMAMI_ONLY.includes(event)) return
    void fetch('/api/ask/exp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ev: event, ...base, ...extra }),
      keepalive: true,
    }).catch(() => undefined)
  } catch {
    // never disturb the visitor
  }
}
