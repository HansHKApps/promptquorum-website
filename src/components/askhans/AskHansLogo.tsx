'use client'

// Round-cornered "Ask Hans" pill shown after the window was closed. Same corner and layer as the MCP pill
// (McpFloatingCta: bottom-20/right-4 on mobile, bottom-6/right-6 from md), sitting directly to its LEFT
// on the same baseline: the space above the pill is taken by the table-of-contents button
// (TableOfContentsButton: bottom-40 / md:bottom-24). A single click / tap (or Enter / Space) reopens the window.

import { forwardRef } from 'react'
import { Logo } from '@/components/Logo'
import { useAskCopy } from './copy'
import { useCta } from './experiment/useCta'

interface Props {
  onOpen: () => void
}

export const AskHansLogo = forwardRef<HTMLButtonElement, Props>(function AskHansLogo({ onOpen }, ref) {
  const tx = useAskCopy()
  // Button-wording experiment (askhans-cta-v1): wording + tooltip only; the click still just reopens the window.
  const cta = useCta('floating')
  const named = cta.label ? (cta.sub ? `${cta.label} — ${cta.sub}` : cta.label) : null

  return (
    <button
      type="button"
      ref={(el) => {
        cta.bind(el)
        if (typeof ref === 'function') ref(el)
        else if (ref) ref.current = el
      }}
      aria-label={named ?? tx.logoLabel}
      title={named ?? tx.logoTitle}
      onClick={() => {
        cta.onClick()
        onOpen()
      }}
      style={{ touchAction: 'manipulation' }}
      className="fixed z-[80] bottom-[4.75rem] right-[6rem] md:bottom-5 md:right-[6.5rem] isolate flex h-12 items-center gap-2 overflow-hidden rounded-full bg-[#1a0b3d] pl-1.5 pr-4 text-sm font-extrabold text-white ring-2 ring-white shadow-[0_8px_20px_-4px_rgba(103,80,164,0.7),0_0_14px_1px_rgba(192,132,252,0.45)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-4px_rgba(103,80,164,0.8),0_0_22px_3px_rgba(192,132,252,0.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-right bg-no-repeat rtl:-scale-x-100" style={{ backgroundImage: 'url(/images/home-cta/askhans.webp)' }} />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1a0b3d]/90 via-[#1a0b3d]/70 to-[#1a0b3d]/20 rtl:bg-gradient-to-l" />
      <span className="rounded-full bg-white p-1.5" aria-hidden="true">
        <Logo size={26} aria-hidden="true" role="presentation" />
      </span>
      {cta.label ? (
        // experiment/winner wording: up to two small lines on phones (never wider than the space left of the MCP pill), one line from md
        <span aria-hidden="true" className="max-w-[calc(100vw-9.5rem)] text-start text-xs leading-tight sm:text-sm md:max-w-none md:whitespace-nowrap">{cta.label}</span>
      ) : (
        <span aria-hidden="true" className="whitespace-nowrap">Ask Hans</span>
      )}
    </button>
  )
})
