'use client'

import { usePathname } from 'next/navigation'
import { Flag } from '@/components/Flag'
import { LANG_COUNTRY } from '@/lib/i18n/constants'
import { PILOT_LANGS, PILOT_LANG_CODES, type PilotLang } from '@/lib/pilot/config'

const CORE = [
  ['en', 'English'], ['de', 'Deutsch'], ['fr', 'Français'], ['ja', '日本語'], ['zh', '中文'],
  ['es', 'Español'], ['pt', 'Português'], ['ar', 'العربية'], ['ko', '한국어'],
] as const

// All 19 versions of the article, as plain crawlable links inside a <details> menu.
export function PilotLanguageSwitcher({ lang, label }: { lang: PilotLang; label: string }) {
  const enPath = usePathname().replace(`/${lang}`, '')
  const items = [
    ...CORE.map(([code, name]) => ({ code: code as string, name: name as string, flag: LANG_COUNTRY[code], href: code === 'en' ? enPath : `/${code}${enPath}` })),
    ...PILOT_LANG_CODES.map((code) => ({ code: code as string, name: PILOT_LANGS[code].name as string, flag: PILOT_LANGS[code].flag as string, href: `/${code}${enPath}` })),
  ]
  // A core choice is remembered, so the browser-language redirect does not override it on the English page.
  const remember = (code: string) => {
    if (CORE.some(([c]) => c === code)) document.cookie = `pq_lang=${code}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`
  }
  return (
    <details className="relative text-sm">
      <summary className="flex items-center gap-2 cursor-pointer list-none px-3 py-1.5 rounded-lg border border-gray-200">
        <Flag country={PILOT_LANGS[lang].flag} label={label} />
        <span>{PILOT_LANGS[lang].name}</span>
      </summary>
      <ul className="absolute right-0 mt-1 z-50 max-h-[70vh] overflow-y-auto min-w-[200px] bg-white border border-gray-200 rounded-lg shadow-lg py-1">
        {items.map((i) => (
          <li key={i.code}>
            <a href={i.href} onClick={() => remember(i.code)} className={`flex items-center gap-2 px-4 py-2 hover:bg-gray-50 ${i.code === lang ? 'bg-primary/5 text-primary' : 'text-text-primary'}`}>
              <Flag country={i.flag} label={i.name} />
              <span>{i.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}
