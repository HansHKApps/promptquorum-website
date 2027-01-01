// Counts "active reading" time. Pure: the caller passes the clock, so it is tested without a browser.

import { READER_PROMPT_IDLE_MS, READER_PROMPT_TICK_MS, SCAN_VIEWPORTS, SCAN_WINDOW_MS } from './config'

export interface TickState {
  visible: boolean
  focused: boolean
  /** the article text is on screen */
  inArticle: boolean
}

export function createReadingTracker(startY = 0) {
  let activeMs = 0
  let lastInput = Number.NEGATIVE_INFINITY
  let lastY = startY
  let scanningUntil = 0
  let moves: { at: number; px: number }[] = []

  return {
    input(now: number) {
      lastInput = now
    },
    scroll(now: number, y: number, viewportHeight: number) {
      lastInput = now
      moves = moves.filter((m) => now - m.at < SCAN_WINDOW_MS)
      moves.push({ at: now, px: Math.abs(y - lastY) })
      lastY = y
      if (moves.reduce((sum, m) => sum + m.px, 0) > viewportHeight * SCAN_VIEWPORTS) scanningUntil = now + SCAN_WINDOW_MS
    },
    /** Call once per tick; returns the total active time. */
    tick(now: number, { visible, focused, inArticle }: TickState): number {
      if (visible && focused && inArticle && now - lastInput < READER_PROMPT_IDLE_MS && now >= scanningUntil) {
        activeMs += READER_PROMPT_TICK_MS
      }
      return activeMs
    },
  }
}
