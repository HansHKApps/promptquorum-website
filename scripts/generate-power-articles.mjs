#!/usr/bin/env node
// Writes every Power Local LLM article to generated-articles/<key>.json.gz (prebuild).
// Why: importing ./articles/${key}.ts at request time bundled ALL articles into each article-page function
// (272 MB on 2026-12-25, over Vercel's size limit). The page now reads only the one file it needs.
// Fails the build if an article does not survive the JSON round trip unchanged.
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'src/lib/power-local-llm/articles')
const OUT = path.join(ROOT, 'generated-articles')
const jiti = createJiti(import.meta.url, { tsconfigPaths: true })

// First difference between the module value and its JSON copy (a key holding undefined counts as absent).
function diff(a, b, at) {
  if (Object.is(a, b)) return null
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return `${at}: ${typeof a} became ${typeof b}`
  const proto = Object.getPrototypeOf(a)
  if (!Array.isArray(a) && proto && Object.getPrototypeOf(proto)) return `${at}: not a plain object`
  if (Array.isArray(a) && a.length !== b.length) return `${at}: length`
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const d = diff(a[k], b[k], `${at}.${k}`)
    if (d) return d
  }
  return null
}

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(OUT, { recursive: true })
let count = 0
let bytes = 0
const failed = []
for (const file of fs.readdirSync(SRC).filter((f) => f.endsWith('.ts')).sort()) {
  const { article } = await jiti.import(path.join(SRC, file))
  if (!article) continue
  const json = JSON.stringify(article)
  const d = diff(article, JSON.parse(json), 'article')
  if (d) failed.push(`${file}: ${d}`)
  const buf = zlib.gzipSync(json, { level: 9 })
  fs.writeFileSync(path.join(OUT, file.replace(/\.ts$/, '.json.gz')), buf)
  count++
  bytes += buf.length
}
// The index for the hub pages. Loaded after the single files: the barrel adjusts the directory article's date in
// place, and load-article.ts applies that same adjustment to the file it reads.
const { powerLLMContent } = await jiti.import(path.join(ROOT, 'src/lib/power-local-llm/articles-barrel.ts'))
const index = {}
for (const [key, byLang] of Object.entries(powerLLMContent)) {
  index[key] = {}
  for (const [lang, a] of Object.entries(byLang ?? {})) {
    if (!a) continue
    index[key][lang] = {
      title: a.title,
      publishDate: a.publishDate,
      dateModified: a.dateModified,
      sections: Object.keys(a.sections ?? {}).length > 0 ? { written: true } : {},
    }
  }
}
fs.writeFileSync(path.join(OUT, '_index.json'), JSON.stringify(index))

if (failed.length) {
  console.error(`[power-articles] ${failed.length} article(s) cannot be stored as JSON:\n  ${failed.slice(0, 20).join('\n  ')}`)
  process.exit(1)
}
console.log(`[power-articles] ${count} articles, ${(bytes / 1e6).toFixed(1)} MB compressed`)
