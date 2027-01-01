// Name and page of a directory app. Server only: the app list is large.
import { localAiApps } from '@/lib/power-local-llm/apps-barrel'
import type { Lang } from './labels'

export function appLink(slug: string, lang: Lang): { name: string; href: string } {
  const app = localAiApps.find((a) => a.slug === slug)
  const prefix = lang === 'en' ? '' : `/${lang}`
  return {
    name: app?.name ?? slug,
    href: app?.reviewSlug ? `${prefix}/power-local-llm/${app.reviewSlug}#feedback` : `${prefix}/directory`,
  }
}
