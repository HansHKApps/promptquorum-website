// Engaged-reader prompt on app review pages ("Are you using this tool?"). Every tunable lives here.

/** The one switch: false turns the prompt off and gives the other popups their old timing back. */
export const READER_PROMPT_ENABLED = true
/** Active reading time on one review page before the card appears. */
export const READER_PROMPT_ACTIVE_MS = 60_000
/** No scroll, touch, mouse or key input for this long pauses the count. */
export const READER_PROMPT_IDLE_MS = 20_000
/** Scrolling more than SCAN_VIEWPORTS screen heights within SCAN_WINDOW_MS is scanning, not reading. */
export const SCAN_WINDOW_MS = 2_000
export const SCAN_VIEWPORTS = 1
export const READER_PROMPT_TICK_MS = 1_000
/** The directory popup, Google card and push banner wait at least this long on a review page. */
export const OTHER_PROMPTS_HOLD_MS = 180_000
export const READER_PROMPT_SLOT_ID = 'reader-prompt'

/** localStorage: JSON array of app slugs the visitor said they use. Written only on that click. */
export const USED_APPS_KEY = 'pq_reader_prompt_used'
/** sessionStorage: JSON array of app slugs answered or closed in this visit. Written only on that click. */
export const DONE_APPS_KEY = 'pq_reader_prompt_done'
