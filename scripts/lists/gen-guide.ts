// Generates a topic GUIDE article src/lib/power-local-llm/articles/<slug>.ts from scripts/lists/specs/<slug>.ts (GuideSpec).
//   npx tsx scripts/lists/gen-guide.ts local-ai-agents-compared
// The article file is plain literal code (locale blocks, template-literal facts read from the tool records at build time),
// so the static validators see the same structure as every other article. Never edit the generated file by hand: edit the spec.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Lang, GuideCopy, GuideSpec } from './guide-spec'

const LANGS: Lang[] = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
const IN_LANGUAGE: Record<Lang, string> = { en: 'en', de: 'de', fr: 'fr', ja: 'ja', zh: 'zh', es: 'es', pt: 'pt-BR', ar: 'ar', ko: 'ko' }

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')

/** Escape for a template literal, resolve {app:slug} and {N} tokens, and add the language prefix to internal links. */
function tpl(text: string, lang: Lang): string {
  const prefixed = lang === 'en' ? text : text.replace(/\]\(\/(?!\/)/g, `](/${lang}/`)
  const out = prefixed
    .split(/(\{app:[a-z0-9-]+\}|\{N\})/)
    .map((part) => {
      const m = /^\{app:([a-z0-9-]+)\}$/.exec(part)
      if (m) return `\${reviewLink('${m[1]}', '${lang}')}`
      if (part === '{N}') return '${N}'
      return esc(part)
    })
    .join('')
  return '`' + out + '`'
}

const arr = (items: string[], lang: Lang, pad: string) => `[\n${items.map((i) => `${pad}  ${tpl(i, lang)},`).join('\n')}\n${pad}]`

function block(spec: GuideSpec, lang: Lang): string {
  const c: GuideCopy = spec.copy[lang]
  const url = `https://www.promptquorum.com${lang === 'en' ? '' : '/' + lang}/power-local-llm/${spec.slug}`
  const home = `https://www.promptquorum.com${lang === 'en' ? '' : '/' + lang}`
  const toc = [
    [c.tldr.title, 'tldr'],
    [c.kinds.title, 'kinds'],
    [c.differ.title, 'how-they-differ'],
    [c.table.title, 'all-apps'],
    [c.read.title, 'read-the-table'],
    [c.limits.title, 'limits'],
    [c.method.title, 'how-we-compared'],
    [c.faq.title, 'faq'],
    [c.sources.title, 'sources'],
    [c.related.title, 'related-reading'],
  ]
  const tocLines = toc.map(([label, anchor]) => `      { label: ${tpl(label as string, lang)}, anchor: '${anchor}' },`).join('\n')
  return `  ${lang}: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,${lang === 'en' ? `
    affiliatePage: true,
    originalSource: 'none',
    nugget: 'none-found',` : ''}
    publishDate: '${spec.publishDate}',
    dateModified: '${spec.publishDate}',
    next_refresh_due: '${spec.nextRefreshDue}',
    designSkin: 'hub',
    theme: '${spec.theme}',
    title: ${tpl(c.title, lang)},
    seoTitle: ${tpl(c.seoTitle, lang)},
    intro: ${tpl(c.intro, lang)},
    metaDescription: ${tpl(c.metaDescription, lang)},
    twitterDescription: ${tpl(c.twitterDescription, lang)},
    audience: ${tpl(c.audience, lang)},
    readTime: ${tpl(c.readTime, lang)},
    educationalLevel: 'Beginner',
    primaryTerm: ${tpl(c.primaryTerm, lang)},
    targetKeywords: ${arr(c.targetKeywords, lang, '    ')},
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: ${tpl(c.leadAnswerBlock, lang)},
    quickAnswerTop: {
      ${lang}: {
        question: ${tpl(c.quickAnswer.question, lang)},
        answer: ${tpl(c.quickAnswer.answer, lang)},
        bullets: ${arr(c.quickAnswer.bullets, lang, '        ')},
      },
    },
    toc: [
${tocLines}
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: ${tpl(c.tldr.title, lang)},
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: ${tpl(c.tldr.one, lang)} },
          { type: 'plain-terms', text: ${tpl(c.tldr.plain, lang)} },
        ],
        items: ${arr(c.tldr.items, lang, '        ')},
      },
      kinds: {
        id: 'kinds',
        title: ${tpl(c.kinds.title, lang)},
        content: ${tpl(c.kinds.text, lang)},
        items: ${arr(c.kinds.items, lang, '        ')},
      },
      howTheyDiffer: {
        id: 'how-they-differ',
        title: ${tpl(c.differ.title, lang)},
        items: ${arr(c.differ.items, lang, '        ')},
      },
      allApps: {
        id: 'all-apps',
        title: ${tpl(c.table.title, lang)},
        content: ${tpl(c.table.text, lang)},
        component: 'CategoryCompareTable',
      },
      readTheTable: {
        id: 'read-the-table',
        title: ${tpl(c.read.title, lang)},
        items: ${arr(c.read.items, lang, '        ')},
      },
      limits: {
        id: 'limits',
        title: ${tpl(c.limits.title, lang)},
        items: ${arr(c.limits.items, lang, '        ')},
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: ${tpl(c.method.title, lang)},
        content: ${arr(c.method.content, lang, '        ')},
      },
      faq: {
        id: 'faq',
        title: ${tpl(c.faq.title, lang)},
        faqs: [
${c.faq.faqs.map((f) => `          { q: ${tpl(f.q, lang)}, a: ${tpl(f.a, lang)} },`).join('\n')}
        ],
      },
      sources: {
        id: 'sources',
        title: ${tpl(c.sources.title, lang)},
        items: ${arr(c.sources.items, lang, '        ')},
      },
      relatedReading: {
        id: 'related-reading',
        title: ${tpl(c.related.title, lang)},
        items: ${arr(c.related.items, lang, '        ')},
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: ${tpl(c.title, lang)},
      description: ${tpl(c.metaDescription, lang)},
      url: '${url}',
      inLanguage: '${IN_LANGUAGE[lang]}',
      datePublished: '${spec.publishDate}',
      dateModified: '${spec.publishDate}',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: ${tpl(c.audience, lang)} },
      about: [${c.aboutTerms.map((t) => `{ '@type': 'Thing', name: ${JSON.stringify(t)} }`).join(', ')}],
      mainEntityOfPage: { '@type': 'WebPage', '@id': '${url}' },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ${tpl(c.breadcrumbHome, lang)}, item: '${home}' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: '${home}/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: ${tpl(c.title, lang)}, item: '${url}' },
      ],
    },
  },`
}

async function main() {
  const slug = process.argv[2]
  if (!slug) throw new Error('usage: gen-guide.ts <slug>')
  const mod = await import(pathToFileURL(join(process.cwd(), 'scripts/lists/specs', `${slug}.ts`)).href)
  const spec: GuideSpec = mod.spec
  for (const l of LANGS) {
    if (spec.copy[l].faq.faqs.length !== spec.copy.en.faq.faqs.length) throw new Error(`${l}: FAQ count differs from EN`)
    if (spec.copy[l].tldr.items.length !== spec.copy.en.tldr.items.length) throw new Error(`${l}: TL;DR count differs from EN`)
    if (spec.copy[l].kinds.items.length !== spec.copy.en.kinds.items.length) throw new Error(`${l}: kinds count differs from EN`)
  }
  const header = `// Generated by scripts/lists/gen-guide.ts from scripts/lists/specs/${slug}.ts. Edit the spec, not this file.
// Topic guide "${slug}": what kinds of apps exist and how they differ. Hand-written overview text; every app fact (price, platforms,
// licence, runs, interface, review link) is read from the tool records at build time. The table fills itself from the same records
// (list-roundups.ts). PromptQuorum did not run or benchmark these apps for this page: there is no ranking and no winner.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'
import { listRoundupTools } from '@/lib/power-local-llm/compare-data'
import { reviewLink } from '@/lib/power-local-llm/list-kit'

const SLUG = '${slug}'
const N = listRoundupTools(SLUG).length

export const article: Partial<Record<Language, LLMArticle>> = {
`
  const body = LANGS.map((l) => block(spec, l)).join('\n')
  const out = header + body + '\n}\n'
  writeFileSync(join(process.cwd(), 'src/lib/power-local-llm/articles', `${slug}.ts`), out)
  console.log(`wrote articles/${slug}.ts (${out.length} bytes)`)
}
main()
