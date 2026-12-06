export type AcademyBannerVariant = 'A' | 'B' | 'C' | 'D'
export type AcademyBannerPlacement = 'top' | 'mid40' | 'mid70' | 'left' | 'right'
export type AcademyBannerShape = '728' | '468' | '320' | '160x600'

/** One page group (English path; all 9 locale versions share it). */
export interface AcademyBannerEntry {
  top: true
  mid40?: true
  mid70?: true
  panel?: 'left' | 'right'
  variant: AcademyBannerVariant
  /** 2 = added 2026-12-06 (200 more groups); absent = wave 1 (the first 50). Read the waves separately: they launch on different dates. */
  wave?: 2
}
