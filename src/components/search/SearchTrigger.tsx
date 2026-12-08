'use client'

import { useEffect, useRef, useState } from 'react'
import { useLang } from '@/hooks/useLang'
import { translations } from '@/translations'
import { SearchModal } from './SearchModal'
import { AskHansSearchModal } from './AskHansSearchModal'
import { ASK_HANS_OPEN_EVENT } from '@/lib/askhans/config'
import { useCta } from '@/components/askhans/experiment/useCta'

export function SearchTrigger() {
  const [isOpen, setIsOpen] = useState(false)
  const lang = useLang()
  const t = translations[lang as keyof typeof translations] || translations.en
  const askHansOn = process.env.NEXT_PUBLIC_ASK_HANS_ENABLED === 'true'
  // Button-wording experiment (askhans-cta-v1): only the wording/tooltip differ; both buttons still open the same box.
  const { bind: bindMobile, label: labelMobile, sub: subMobile, onClick: clickMobile } = useCta('header')
  const { bind: bindDesktop, mode: modeDesktop, label: labelDesktop, sub: subDesktop, onClick: clickDesktop } = useCta('header')
  /** the box was opened by clicking the pill (not Cmd/Ctrl+K): the chat it hands the question to counts as opened by the button */
  const viaPill = useRef(false)
  const openFromPill = (track: () => void) => {
    track()
    viaPill.current = true
    setIsOpen(true)
  }
  const accessibleName = (label: string | null, sub: string | null) => (label ? (sub ? `${label} — ${sub}` : label) : undefined)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        viaPill.current = false
        setIsOpen(true)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <>
      {/* Mobile: icon-only, 44×44px tap target */}
      <button
        ref={bindMobile}
        onClick={() => openFromPill(clickMobile)}
        title={accessibleName(labelMobile, subMobile)}
        className={askHansOn
          ? 'askhans-cta md:hidden flex h-10 w-10 items-center justify-center rounded-full relative isolate overflow-hidden bg-[#1a0b3d] text-white ring-2 ring-white shadow-[0_4px_12px_-2px_rgba(103,80,164,0.7),0_0_10px_rgba(192,132,252,0.45)] transition-shadow hover:shadow-[0_6px_16px_-2px_rgba(103,80,164,0.8),0_0_16px_2px_rgba(192,132,252,0.7)]'
          : 'md:hidden w-11 h-11 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors'}
        aria-label={askHansOn ? (accessibleName(labelMobile, subMobile) ?? 'Ask Hans') : 'Search'}
      >
        {askHansOn && (
          <>
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-right bg-no-repeat rtl:-scale-x-100" style={{ backgroundImage: 'url(/images/home-cta/askhans.webp)' }} />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1a0b3d]/90 via-[#1a0b3d]/65 to-[#1a0b3d]/25 rtl:bg-gradient-to-l" />
          </>
        )}
        {askHansOn ? (
          <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9L19 14z" /></svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        )}
      </button>

      {/* Desktop: compact button with text + keyboard hint */}
      <button
        ref={bindDesktop}
        onClick={() => openFromPill(clickDesktop)}
        title={accessibleName(labelDesktop, subDesktop)}
        className={askHansOn
          ? `askhans-cta hidden md:flex items-center gap-2 ${modeDesktop !== 'off' ? 'rounded-2xl px-3 py-1.5 text-[12px]' : 'rounded-full px-4 py-2 text-base'} relative isolate overflow-hidden bg-[#1a0b3d] font-extrabold text-white ring-2 ring-white shadow-[0_4px_12px_-2px_rgba(103,80,164,0.7),0_0_10px_rgba(192,132,252,0.45)] hover:shadow-[0_6px_16px_-2px_rgba(103,80,164,0.8),0_0_16px_2px_rgba(192,132,252,0.7)] transition-[filter] hover:brightness-110`
          : 'hidden md:flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 border border-gray-200 rounded-lg px-3 py-1.5 hover:border-gray-300 transition-colors'}
        aria-label={askHansOn ? (accessibleName(labelDesktop, subDesktop) ?? 'Ask Hans') : t.searchAriaLabel}
      >
        {askHansOn && (
          <>
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-right bg-no-repeat rtl:-scale-x-100" style={{ backgroundImage: 'url(/images/home-cta/askhans.webp)' }} />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1a0b3d]/90 via-[#1a0b3d]/65 to-[#1a0b3d]/25 rtl:bg-gradient-to-l" />
          </>
        )}
        {askHansOn ? (
          <svg className={`h-4 w-4 flex-shrink-0 ${modeDesktop !== 'off' ? 'hidden' : ''}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9L19 14z" /></svg>
        ) : (
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        )}
        {askHansOn && modeDesktop !== 'off' ? (
          // Fixed footprint (about the width of the original pill, no icon / kbd hint) so the wording never shifts or widens
          // the header: up to three small lines. Until the visitor's variant is known (server render) the original wording
          // stays in the DOM but invisible.
          <span className={`block w-[8.5rem] text-start text-[12px] leading-[14px] ${labelDesktop ? '' : 'invisible'}`}>
            {labelDesktop ?? 'Ask Hans'}
          </span>
        ) : (
          <span className={askHansOn ? 'whitespace-nowrap' : 'whitespace-nowrap font-medium text-gray-700'}>{askHansOn ? 'Ask Hans' : t.searchPlaceholder}</span>
        )}
        <kbd className={askHansOn ? `${modeDesktop !== 'off' ? 'hidden ' : ''}rounded border border-white/40 bg-white/20 px-1 py-0.5 font-mono text-[11px] leading-none text-white` : 'text-[11px] text-gray-400 border border-gray-200 rounded px-1 py-0.5 font-mono leading-none'}>⌘K</kbd>
      </button>

      {/* With ASK_HANS_ENABLED=true the header search box of every language hands the typed question to Ask Hans on
          Enter (Cmd/Ctrl+K opens the same box). The classic Fuse.js search stays only as the kill-switch fallback. */}
      {askHansOn
        ? <AskHansSearchModal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            onSubmit={(question) => {
              window.dispatchEvent(new CustomEvent(ASK_HANS_OPEN_EVENT, { detail: { question, ...(viaPill.current ? { cta: 'header' } : {}) } }))
              viaPill.current = false
            }}
            onPower={() => {
              window.dispatchEvent(new CustomEvent(ASK_HANS_OPEN_EVENT, { detail: { power: true, ...(viaPill.current ? { cta: 'header' } : {}) } }))
              viaPill.current = false
            }}
          />
        : <SearchModal isOpen={isOpen} onClose={() => setIsOpen(false)} lang={lang} />}
    </>
  )
}
