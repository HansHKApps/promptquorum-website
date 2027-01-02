// Generates src/lib/power-local-llm/articles/<slug>.ts from scripts/lists/specs/<slug>.ts.
//   npx tsx scripts/lists/gen-list.ts best-offline-speech-to-text-apps
// The article file is plain literal code (locale blocks, template-literal facts read from the tool records at build time),
// so the static validators see the same structure as every other article. Never edit the generated file by hand: edit the spec.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Lang, ListCopy, ListSpec } from './list-spec'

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

function block(spec: ListSpec, lang: Lang): string {
  const c: ListCopy = spec.copy[lang]
  const url = `https://www.promptquorum.com${lang === 'en' ? '' : '/' + lang}/power-local-llm/${spec.slug}`
  const home = `https://www.promptquorum.com${lang === 'en' ? '' : '/' + lang}`
  const L = `LABELS.${lang}`
  const picksArg = `PICKS.${lang}`
  const pickSections = c.picks
    .map(
      (p) => `      pick_${p.slug.replace(/-/g, '_')}: {
        id: 'pick-${p.slug}',
        title: \`\${toolOf('${p.slug}').name}: ${esc(p.role)}\`,
        content: [
          ${tpl(p.why, lang)},
          \`\${factsLine('${p.slug}', '${lang}', ${L})}\`,
          ${tpl(p.skip, lang)},
        ],
      },`,
    )
    .join('\n')
  const toc = [
    [c.tldr.title, 'tldr'],
    [c.which.title, 'which-app'],
    ...c.picks.map((p) => [`${'${NAME_' + p.slug.replace(/-/g, '_') + '}'}: ${p.role}`, `pick-${p.slug}`]),
    [c.table.title, 'picks-table'],
    [c.how.title, 'how-to-choose'],
    [c.all.title, 'all-apps'],
    [c.method.title, 'how-we-chose'],
    [c.mistakes.title, 'common-mistakes'],
    [c.faq.title, 'faq'],
    [c.sources.title, 'sources'],
    [c.related.title, 'related-reading'],
  ]
  const tocLines = toc
    .map(([label, anchor]) => {
      const m = /^\$\{NAME_([a-z0-9_]+)\}: (.*)$/.exec(label as string)
      const text = m ? '`${toolOf(\'' + m[1]!.replace(/_/g, '-') + '\').name}: ' + esc(m[2]!) + '`' : tpl(label as string, lang)
      return `      { label: ${text}, anchor: '${anchor}' },`
    })
    .join('\n')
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
    title: ${tpl(c.title, lang)},${spec.hero ? `\n    heroImage: '/images/${spec.slug}-hero-${lang}.webp',` : ''}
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
      whichApp: {
        id: 'which-app',
        title: ${tpl(c.which.title, lang)},
        content: ${tpl(c.which.text, lang)},
        items: ${arr(c.which.items, lang, '        ')},
      },
${pickSections}
      picksTable: {
        id: 'picks-table',
        title: ${tpl(c.table.title, lang)},
        content: ${tpl(c.table.text, lang)},
        columns: pickColumns(${L}),
        rows: pickRows(${picksArg}, '${lang}', ${L}),
      },
      howToChoose: {
        id: 'how-to-choose',
        title: ${tpl(c.how.title, lang)},
        items: ${arr(c.how.items, lang, '        ')},
      },
      allApps: {
        id: 'all-apps',
        title: ${tpl(c.all.title, lang)},
        content: ${tpl(c.all.text, lang)},
        component: 'CategoryCompareTable',
      },
      howWeChose: {
        id: 'how-we-chose',
        title: ${tpl(c.method.title, lang)},
        content: ${arr(c.method.content, lang, '        ')},
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: ${tpl(c.mistakes.title, lang)},
        items: ${arr(c.mistakes.items, lang, '        ')},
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
  if (!slug) throw new Error('usage: gen-list.ts <slug>')
  const mod = await import(pathToFileURL(join(process.cwd(), 'scripts/lists/specs', `${slug}.ts`)).href)
  const spec: ListSpec = mod.spec
  const pickSlugs = spec.copy.en.picks.map((p) => p.slug)
  for (const l of LANGS) {
    const got = spec.copy[l].picks.map((p) => p.slug).join()
    if (got !== pickSlugs.join()) throw new Error(`${l}: picks differ from EN`)
    if (spec.copy[l].faq.faqs.length !== spec.copy.en.faq.faqs.length) throw new Error(`${l}: FAQ count differs from EN`)
    if (spec.copy[l].tldr.items.length !== spec.copy.en.tldr.items.length) throw new Error(`${l}: TL;DR count differs from EN`)
  }
  const labelsObj = Object.fromEntries(LANGS.map((l) => [l, spec.copy[l].labels]))
  const picksObj = Object.fromEntries(LANGS.map((l) => [l, spec.copy[l].picks.map((p) => ({ slug: p.slug, bestFor: p.bestFor }))]))
  const header = `// Generated by scripts/lists/gen-list.ts from scripts/lists/specs/${slug}.ts. Edit the spec, not this file.
// List page "${slug}": hand-written picks and advice; every app fact (price, platforms, licence, runs, last update, review link)
// is read from the tool records at build time. The table at the end fills itself from the same records (list-roundups.ts).
// PromptQuorum did not run or benchmark these apps for this page: picks rest on each maker's documented features.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'
import { listRoundupTools } from '@/lib/power-local-llm/compare-data'
import { factsLine, pickColumns, pickRows, reviewLink, toolOf, type ListLabels } from '@/lib/power-local-llm/list-kit'

const SLUG = '${slug}'
const N = listRoundupTools(SLUG).length

const LABELS: Record<Language, ListLabels> = ${JSON.stringify(labelsObj, null, 2)}

const PICKS: Record<Language, Array<{ slug: string; bestFor: string }>> = ${JSON.stringify(picksObj, null, 2)}

export const article: Partial<Record<Language, LLMArticle>> = {
`
  const body = LANGS.map((l) => block(spec, l)).join('\n')
  const out = header + body + '\n}\n'
  writeFileSync(join(process.cwd(), 'src/lib/power-local-llm/articles', `${slug}.ts`), out)
  console.log(`wrote articles/${slug}.ts (${out.length} bytes)`)
}
main()
