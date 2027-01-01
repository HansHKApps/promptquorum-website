'use client'

/**
 * GooglePreferredSourcesCard
 * -------------------------
 * Subtle, non-intrusive card that appears after 30 seconds on article pages.
 * Educates users about Google preferred sources and provides a CTA.
 * Minimal visual footprint — no dark overlay, small card positioned discreetly.
 *
 * Trigger: 30 seconds on page OR return visit in same session
 * Dismissal: 14 days (localStorage)
 */

import { useEffect, useRef, useState, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { useLang } from '@/hooks/useLang'
import { claimPromptSlot, releasePromptSlot } from '@/lib/promptSlot'
import { otherPromptsHoldMs } from '@/lib/reader-prompt/hold'
import { trackPrefSource } from '@/lib/preferredSource'
import { PreferredSourceConfirmDialog } from './PreferredSourceConfirmDialog'

const DISMISS_KEY = 'pq_google_ps_dismissed_until'
const DISMISS_DURATION_MS = 14 * 24 * 60 * 60 * 1000
const SHOWN_KEY = 'pq_google_ps_shown_until'
const SHOWN_DURATION_MS = 14 * 24 * 60 * 60 * 1000
const SHOW_DELAY_MS = 30 * 1000
const SLOT_ID = 'google_preferred_sources'

// Fallback for browsers where localStorage throws (Safari ITP/private mode, blocked
// in-app webviews, quota errors): keeps the cap effective for the life of this tab
// even though it can't survive a reload or a new tab.
let sessionShownFallback = false

// /academy: no popups over the learning tool (QA audit F12), it covered the "Continue" button.
const HIDDEN_PATH_PATTERNS = [/\/download(\/|$)/, /\/settings(\/|$)/, /\/preferences(\/|$)/, /\/academy(\/|$)/]

type Copy = {
  title: string
  description: string
  cta: string
  dismiss: string
}

const COPY: Record<string, Copy> = {
  en: {
    title: 'Improve your PromptQuorum results in Google',
    description: 'Add PromptQuorum to your Google favorites. Your searches will prioritize our guides and tools in Google results.',
    cta: 'Add to favorites',
    dismiss: 'Not now',
  },
  de: {
    title: 'Verbessern Sie Ihre PromptQuorum-Ergebnisse in Google',
    description: 'Fügen Sie PromptQuorum zu Ihren Google-Favoriten hinzu. Ihre Suchergebnisse werden unsere Leitfäden und Tools priorisieren.',
    cta: 'Zu Favoriten hinzufügen',
    dismiss: 'Jetzt nicht',
  },
  fr: {
    title: 'Améliorez vos résultats PromptQuorum dans Google',
    description: 'Ajoutez PromptQuorum à vos favoris dans Google. Vos recherches prioriseront nos guides et outils dans les résultats.',
    cta: 'Ajouter aux favoris',
    dismiss: 'Pas maintenant',
  },
  es: {
    title: 'Mejora tus resultados de PromptQuorum en Google',
    description: 'Añade PromptQuorum a tus favoritos de Google. Tus búsquedas priorizarán nuestras guías y herramientas en los resultados.',
    cta: 'Añadir a favoritos',
    dismiss: 'Ahora no',
  },
  pt: {
    title: 'Melhore seus resultados do PromptQuorum no Google',
    description: 'Adicione PromptQuorum aos seus favoritos do Google. Suas buscas priorizarão nossos guias e ferramentas nos resultados.',
    cta: 'Adicionar aos favoritos',
    dismiss: 'Agora não',
  },
  ja: {
    title: 'Google での PromptQuorum 結果を改善',
    description: 'PromptQuorum を Google のお気に入りに追加してください。検索結果で当社のガイドとツールが優先されます。',
    cta: 'Google でお気に入りに追加',
    dismiss: 'あとで',
  },
  zh: {
    title: '改进您在 Google 中的 PromptQuorum 结果',
    description: '将 PromptQuorum 添加到您的 Google 收藏。您的搜索将在结果中优先显示我们的指南和工具。',
    cta: '在 Google 中添加到收藏',
    dismiss: '暂不设置',
  },
  ko: {
    title: 'Google에서 PromptQuorum 결과 개선',
    description: 'PromptQuorum을 Google의 즐겨찾기에 추가하세요. 검색 결과에서 당사의 가이드와 도구를 우선으로 표시합니다.',
    cta: 'Google에서 즐겨찾기에 추가',
    dismiss: '나중에',
  },
  ar: {
    title: 'حسّن نتائج PromptQuorum في Google',
    description: 'أضف PromptQuorum إلى مفضّلتك في Google. ستعطي عمليات البحث الأولوية لأدلتنا وأدواتنا في النتائج.',
    cta: 'إضافة إلى المفضّلة في Google',
    dismiss: 'ليس الآن',
  },
}

function isHiddenPath(pathname: string | null): boolean {
  if (!pathname) return false
  return HIDDEN_PATH_PATTERNS.some((re) => re.test(pathname))
}

export function GooglePreferredSourcesCard() {
  const pathname = usePathname()
  const lang = useLang()
  const c = COPY[lang] ?? COPY.en
  const dir = lang === 'ar' ? 'rtl' : undefined

  const [mountedVisible, setMountedVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  // Respect prior dismissal or a recent passive "shown" impression, then arm the 30-second timer
  useEffect(() => {
    if (sessionShownFallback) return

    try {
      const until = localStorage.getItem(DISMISS_KEY)
      if (until && Date.now() < parseInt(until, 10)) {
        setDismissed(true)
        return
      }
      const shownUntil = localStorage.getItem(SHOWN_KEY)
      if (shownUntil && Date.now() < parseInt(shownUntil, 10)) {
        setDismissed(true)
        return
      }
    } catch {
      // Can't verify the cap — assume it's set rather than showing on every page view.
      setDismissed(true)
      return
    }

    const show = () => {
      // On a review page the reader prompt goes first (lib/reader-prompt).
      const hold = otherPromptsHoldMs()
      if (hold > 0) {
        timerRef.current = setTimeout(show, hold)
        return
      }
      // Re-check the cap right before showing — the localStorage read above ran when
      // this timer was armed, up to 30s ago. Another tab (e.g. several article links
      // middle-clicked from one search results page) can have shown the card and
      // written the cap keys in the meantime; without re-checking here, this tab
      // would show a second time in the same 14-day window.
      if (sessionShownFallback) return
      try {
        const until = localStorage.getItem(DISMISS_KEY)
        if (until && Date.now() < parseInt(until, 10)) return
        const shownUntil = localStorage.getItem(SHOWN_KEY)
        if (shownUntil && Date.now() < parseInt(shownUntil, 10)) return
      } catch {
        return
      }

      // Never stack on the push opt-in banner — one interruptive prompt at a time.
      if (!claimPromptSlot(SLOT_ID)) return
      setMountedVisible(true)
      try {
        localStorage.setItem(SHOWN_KEY, String(Date.now() + SHOWN_DURATION_MS))
      } catch {
        sessionShownFallback = true
      }
      trackPrefSource('shown', { surface: 'popup_card', lang })
    }
    timerRef.current = setTimeout(show, SHOW_DELAY_MS)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      releasePromptSlot(SLOT_ID)
    }
  }, [pathname, lang])

  const dismiss = useCallback(() => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now() + DISMISS_DURATION_MS))
    } catch {
      /* ignore */
    }
    setDismissed(true)
    setMountedVisible(false)
    releasePromptSlot(SLOT_ID)
  }, [])

  if (dismissed || !mountedVisible || isHiddenPath(pathname)) return null

  return (
    <div
      dir={dir}
      className="fixed z-50 bottom-6 left-6 max-w-sm rounded-lg border border-gray-200 bg-white p-4 shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-text-primary">{c.title}</h3>
          <p className="mt-1.5 text-xs text-text-secondary leading-relaxed">{c.description}</p>
          <div className="mt-3 flex flex-col gap-2">
            <button
              onClick={() => {
                setShowConfirm(true)
                trackPrefSource('cta_clicked', { surface: 'popup_card', lang })
              }}
              className="inline-flex items-center justify-center rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {c.cta}
            </button>
            <button
              onClick={() => {
                dismiss()
                trackPrefSource('dismissed', { surface: 'popup_card', lang })
              }}
              className="text-xs text-text-secondary hover:text-text-primary transition-colors"
            >
              {c.dismiss}
            </button>
          </div>
        </div>
        <button
          onClick={() => {
            dismiss()
            trackPrefSource('dismissed', { surface: 'popup_card', via: 'close_button', lang })
          }}
          aria-label="Close"
          className="flex-none text-text-muted hover:text-text-secondary transition-colors p-1 -m-1"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {showConfirm && (
        <PreferredSourceConfirmDialog
          surface="popup_card"
          lang={lang}
          dir={dir}
          onClose={() => setShowConfirm(false)}
        />
      )}
    </div>
  )
}
