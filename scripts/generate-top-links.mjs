#!/usr/bin/env node
// Keeps the related-reading cards (src/lib/top-links/) current. Runs in prebuild.
// - A newly published article gets 3 cards, and up to 3 similar articles get a card pointing to it.
// - Existing lists stay as they are; unpublished targets are dropped.
// - Card titles and pictures are re-read from the article content.
// Pages in the HOLD group of src/data/seo-holdout.json are never given or changed.
//
// Usage: node scripts/generate-top-links.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIR = path.join(ROOT, 'src/lib/top-links')
const jiti = createJiti(import.meta.url, { tsconfigPaths: true })
const load = (p) => jiti(path.join(ROOT, p))
const LANGS = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']

const CLUSTERS = [
  ['local-llms', 'content.ts', 'llmContent', 'LLM_SLUG_TO_KEY', null],
  ['prompt-engineering', 'content.ts', 'peContent', 'PE_SLUG_TO_KEY', null],
  ['power-local-llm', 'content.ts', 'powerLLMContent', 'POWER_LLM_SLUG_TO_KEY', 'isPowerLLMArticlePublished'],
  ['prompt-bites', 'articles-barrel.ts', 'promptBitesContent', 'PROMPT_BITES_SLUG_TO_KEY', 'isPromptBitePublished'],
  ['smart-home', 'content.ts', 'smartHomeContent', 'SMART_HOME_SLUG_TO_KEY', 'isSmartHomeArticlePublished'],
  ['balcony-solar', 'content.ts', 'balconySolarContent', 'BALCONY_SOLAR_SLUG_TO_KEY', 'isBalconySolarArticlePublished'],
]

const pages = new Map() // '/cluster/slug' -> { cluster, byLang }
for (const [cluster, file, contentName, mapName, publishedName] of CLUSTERS) {
  const content = load(`src/lib/${cluster}/${file}`)[contentName]
  const slugs = load(`src/lib/${cluster}/slugs.ts`)[mapName]
  const published = publishedName ? load(`src/lib/${cluster}/published.ts`)[publishedName] : () => true
  for (const [slug, key] of Object.entries(slugs)) {
    if (slug === 'local-llm-software-directory' || !content[key]?.en || !published(slug, 'en')) continue
    pages.set(`/${cluster}/${slug}`, { cluster, byLang: content[key] })
  }
}

const holdFile = path.join(ROOT, 'src/data/seo-holdout.json')
const held = new Set(JSON.parse(fs.readFileSync(holdFile, 'utf8')).pairs.map((p) => p.hold))

const planFile = path.join(DIR, 'plan.json')
const plan = JSON.parse(fs.readFileSync(planFile, 'utf8'))
for (const [source, targets] of Object.entries(plan)) plan[source] = targets.filter((t) => pages.has(t))

const STOP = new Set('the a an and or for to of in on your with how what best local llm llms ai model models review vs guide run running can you is are'.split(' '))
const tokens = new Map()
const frequency = new Map()
for (const [url, page] of pages) {
  const words = `${url.split('/').pop()} ${page.byLang.en.title}`.toLowerCase().match(/[a-z0-9]+/g) ?? []
  const set = new Set(words.filter((w) => w.length > 1 && !STOP.has(w) && !/^20\d\d$/.test(w)))
  tokens.set(url, set)
  for (const w of set) frequency.set(w, (frequency.get(w) ?? 0) + 1)
}
const similarity = (a, b) => {
  let score = pages.get(a).cluster === pages.get(b).cluster ? 2 : 0
  for (const w of tokens.get(a)) if (tokens.get(b).has(w)) score += Math.log(pages.size / frequency.get(w))
  return score
}
const closest = (url, candidates, count) =>
  candidates
    .map((other) => [other, similarity(url, other)])
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, count)
    .map(([other]) => other)

const fresh = [...pages.keys()].filter((url) => !(url in plan) && !held.has(url)).sort()
for (const url of fresh) {
  const others = [...pages.keys()].filter((o) => o !== url)
  plan[url] = closest(url, others, 3)
  const sources = others.filter((o) => !held.has(o) && o in plan && plan[o].length < 6 && !plan[o].includes(url))
  for (const source of closest(url, sources, 3)) plan[source].push(url)
}

const targets = [...new Set(Object.values(plan).flat())].sort()
for (const lang of LANGS) {
  const meta = {}
  for (const target of targets) {
    const article = pages.get(target).byLang[lang]
    if (!article?.title) continue
    const image = typeof article.heroImage === 'string' ? article.heroImage : ''
    const exists = image.startsWith('/') && fs.existsSync(path.join(ROOT, 'public', image.split('?')[0]))
    meta[target] = exists ? [article.title, image] : [article.title]
  }
  fs.writeFileSync(path.join(DIR, `meta.${lang}.json`), JSON.stringify(meta))
}
const sorted = Object.fromEntries(Object.keys(plan).sort().map((k) => [k, plan[k]]))
fs.writeFileSync(planFile, JSON.stringify(sorted))
console.log(`top-links: ${pages.size} pages, ${Object.keys(sorted).length} with cards, ${fresh.length} new`)
