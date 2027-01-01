// Lets the other popups stand back on a review page. Memory only: nothing is stored.

import { OTHER_PROMPTS_HOLD_MS, READER_PROMPT_ENABLED } from './config'

type ReaderPromptWindow = Window & { __pqReviewSince?: number; __pqReaderPromptShown?: string[] }

export const readerWindow = (): ReaderPromptWindow => window as ReaderPromptWindow

/** Milliseconds another popup still has to wait; 0 outside review pages or when the prompt is off. */
export function otherPromptsHoldMs(): number {
  if (!READER_PROMPT_ENABLED || typeof window === 'undefined') return 0
  const since = readerWindow().__pqReviewSince
  return since ? Math.max(0, OTHER_PROMPTS_HOLD_MS - (Date.now() - since)) : 0
}

/** True once the reader prompt was shown during this page load (the directory popup then stays away). */
export function readerPromptWasShown(): boolean {
  return Boolean(readerWindow().__pqReaderPromptShown?.length)
}
