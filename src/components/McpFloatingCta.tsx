'use client'

/**
 * McpFloatingCta
 * ---------------
 * Small floating pill (bottom-right) that links straight to /mcp-stats, the
 * page for PromptQuorum's MCP server. Replaces the former Beta pill
 * (BetaFloatingCta), which expanded into a download card.
 *
 * Mounted once in the root layout, so it resolves its language from the URL
 * via useLang() rather than receiving initialLang as a prop.
 */

import { usePathname } from 'next/navigation'
import { useLang } from '@/hooks/useLang'

// Already on the MCP page, or on pages that carry their own CTA.
const HIDDEN_PATH_PATTERNS = [/\/mcp-stats(\/|$)/, /\/download(\/|$)/]

const ARIA: Record<string, string> = {
  en: 'PromptQuorum MCP server',
  de: 'PromptQuorum MCP-Server',
  fr: 'Serveur MCP PromptQuorum',
  es: 'Servidor MCP de PromptQuorum',
  pt: 'Servidor MCP do PromptQuorum',
  ja: 'PromptQuorum MCPサーバー',
  zh: 'PromptQuorum MCP 服务器',
  ko: 'PromptQuorum MCP 서버',
  ar: 'خادم MCP من PromptQuorum',
}

export function McpFloatingCta() {
  const pathname = usePathname()
  const lang = useLang()
  if (pathname && HIDDEN_PATH_PATTERNS.some((re) => re.test(pathname))) return null

  const href = lang === 'en' ? '/mcp-stats' : `/${lang}/mcp-stats`

  return (
    <a
      href={href}
      aria-label={ARIA[lang] ?? ARIA.en}
      onClick={() => {
        try {
          window.umami?.track('mcp_fab_click', { source_page: pathname })
        } catch {
          // silent
        }
      }}
      className="group fixed z-[80] bottom-20 right-4 md:bottom-6 md:right-6 isolate flex h-11 w-[76px] items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#1a0b3d] text-sm font-extrabold text-white ring-2 ring-white shadow-[0_8px_20px_-4px_rgba(103,80,164,0.7),0_0_14px_1px_rgba(192,132,252,0.45)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-4px_rgba(103,80,164,0.8),0_0_22px_3px_rgba(192,132,252,0.7)]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-right bg-no-repeat opacity-80 transition-transform duration-500 group-hover:scale-110"
        style={{ backgroundImage: 'url(/images/home-cta/mcp.webp)' }}
      />
      <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 drop-shadow-[0_0_4px_rgba(216,180,254,0.9)]">
        <path d="M12 22v-5" /><path d="M9 8V2" /><path d="M15 8V2" /><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
      </svg>
      <span className="[text-shadow:0_1px_6px_rgba(10,0,40,0.8)]">MCP</span>
    </a>
  )
}
