'use client'

import { OPEN_CONSENT_EVENT } from '@/lib/consent'

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT))} className="hover:text-primary bg-transparent border-0 p-0 cursor-pointer text-inherit">
      {label}
    </button>
  )
}
