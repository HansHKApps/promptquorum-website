import { ASK_HANS_BANNER_GROUPS } from './pilot'
import { ASK_HANS_BANNER_PILOT_ON } from './config'
import type { AskHansBannerEntry } from './types'

const LOCALE_PREFIX = /^\/(?:de|fr|ja|zh|es|pt|ar|ko)(?=\/|$)/

/** English path of a URL path: locale prefix, query, hash and trailing slash removed. */
export function askHansBannerGroupKey(pathname: string): string {
  return pathname.split('?')[0].split('#')[0].replace(LOCALE_PREFIX, '').replace(/\/+$/, '')
}

/** The pilot entry of the current page, or null (pilot off, control page, page outside the pilot). */
export function askHansBannerEntryFor(pathname: string): AskHansBannerEntry | null {
  if (!ASK_HANS_BANNER_PILOT_ON) return null
  return ASK_HANS_BANNER_GROUPS[askHansBannerGroupKey(pathname)] ?? null
}
