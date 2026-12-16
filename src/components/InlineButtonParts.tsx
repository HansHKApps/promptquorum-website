// Shared look of the in-text button test arms, used by AffiliateLink and DeviceCard so both are identical.
export const PURPLE_BUTTON_CLASS =
  'affiliate-link inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-white no-underline hover:bg-primary/90'

export const SMALL_BUTTON_CLASS = 'rounded-xl shadow-sm ring-1 ring-white/10 transition hover:brightness-110 hover:shadow-md'

export const ShoppingBagIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
)

export const ButtonMarker = ({ text }: { text: string }) => <span className="text-[10px] uppercase tracking-wide text-text-secondary">{text}</span>
