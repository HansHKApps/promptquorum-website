export type AskHansBannerVariant = 'A' | 'B' | 'C' | 'D'
export type AskHansBannerPlacement = 'top' | 'mid40' | 'mid70' | 'left' | 'right'
export type AskHansBannerShape = '728' | '468' | '320' | '160x600'

/** One page group (English path; all 9 locale versions share it). */
export interface AskHansBannerEntry {
  top: true
  mid40?: true
  mid70?: true
  panel?: 'left' | 'right'
  variant: AskHansBannerVariant
  /** 2 = added 2026-12-06 (43 more groups), 3 = 207 more (former Academy controls); absent = wave 1 (the first 50). Read the waves separately. */
  wave?: 2 | 3
}
