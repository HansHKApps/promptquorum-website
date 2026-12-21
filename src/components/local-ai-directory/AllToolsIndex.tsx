// Plain-HTML list of every directory tool, so each one has a crawlable <a href> (the card grid pages
// its results client-side). Server component: no hooks, no fetch; <details> is display only.
import type { Language } from '@/lib/blog/blogContent'
import { CATEGORY_GROUPS, CATEGORY_GROUP_LABEL_I18N, CATEGORY_SUB_GROUP } from '@/lib/power-local-llm/apps/categories'
import type { ToolRecord } from '@/lib/power-local-llm/apps/types'
import { featureReviewUrl } from './reviewLinks'

const SUMMARY: Record<Language, string> = {
  en: 'All {n} tools by category',
  de: 'Alle {n} Tools nach Kategorie',
  fr: 'Les {n} outils par catégorie',
  es: 'Las {n} herramientas por categoría',
  pt: 'Todas as {n} ferramentas por categoria',
  ja: 'カテゴリ別の全{n}ツール',
  zh: '按类别查看全部{n}款工具',
  ko: '카테고리별 전체 도구 {n}개',
  ar: 'جميع الأدوات حسب الفئة ({n})',
}

// Own review first, then the official site, then a store listing, then the tool's directory entry.
function toolHref(app: ToolRecord, lang: Language): string {
  const review = featureReviewUrl(app.slug, lang)
  if (review) return review
  if (app.url && app.url !== 'TODO') return `https://${app.url}`
  const store = Object.values(app.storeLinks ?? {})[0]
  return store ?? `${lang === 'en' ? '' : `/${lang}`}/directory?tool=${app.slug}`
}

export function AllToolsIndex({ apps, lang }: { apps: ToolRecord[]; lang: Language }) {
  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
      <details className="rounded-xl border border-border bg-surface p-4 text-start">
        <summary className="cursor-pointer text-sm font-bold text-text-primary">
          {SUMMARY[lang].replace('{n}', String(apps.length))}
        </summary>
        {CATEGORY_GROUPS.map(({ key }) => {
          const tools = apps.filter((a) => CATEGORY_SUB_GROUP[a.categories[0]] === key).sort((a, b) => a.name.localeCompare(b.name))
          if (!tools.length) return null
          return (
            <div key={key} className="mt-4">
              <p className="text-sm font-semibold text-text-secondary">{CATEGORY_GROUP_LABEL_I18N[key][lang]}</p>
              <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {tools.map((app) => (
                  <li key={app.slug}>
                    <a href={toolHref(app, lang)} data-tool={app.slug} className="text-primary hover:underline">{app.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </details>
    </div>
  )
}
