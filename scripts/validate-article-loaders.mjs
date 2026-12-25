#!/usr/bin/env node
// load-article.ts imports ./articles/<barrel key>, so every barrel key must equal its file name.
// Also: nothing an article page imports statically may pull in a whole article barrel (500 in production).
import fs from 'node:fs'
import path from 'node:path'

let failed = false
const fail = (msg) => { console.error(`[article-loaders] ${msg}`); failed = true }

for (const cluster of ['power-local-llm', 'local-llms']) {
  const barrel = fs.readFileSync(`src/lib/${cluster}/articles-barrel.ts`, 'utf8')
  const files = Object.fromEntries(
    [...barrel.matchAll(/import\s*\{\s*article\s+as\s+(\w+)\s*\}\s*from\s*["']\.\/articles\/([^"']+)["']/g)].map((m) => [m[1], m[2]]),
  )
  const entries = [...barrel.matchAll(/^\s*["']?([\w-]+)["']?:\s*(a_\w+),/gm)]
  if (entries.length === 0) fail(`${cluster}: no barrel entries found`)
  for (const [, key, name] of entries) {
    if (files[name] !== key) fail(`${cluster}: barrel key "${key}" must match its file name (is "${files[name]}")`)
  }
}

const resolve = (from, spec) => {
  const base = spec.startsWith('@/') ? `src/${spec.slice(2)}` : spec.startsWith('.') ? path.join(path.dirname(from), spec) : null
  if (!base) return null
  return ['', '.ts', '.tsx', '/index.ts', '/index.tsx'].map((e) => base + e).find((f) => fs.existsSync(f) && fs.statSync(f).isFile())
}
const entry = 'src/app/de/power-local-llm/[slug]/page.tsx'
const parent = new Map([[entry, null]])
const queue = [entry]
while (queue.length) {
  const file = queue.shift()
  const text = fs.readFileSync(file, 'utf8')
  // Static imports and re-exports only (dynamic import() is loaded on demand).
  for (const m of text.matchAll(/^(?:import|export)\s+(?!type\b)(?:[^'"]*?\bfrom\s*)?['"]([^'"]+)['"]/gm)) {
    const next = resolve(file, m[1])
    if (next && !parent.has(next)) { parent.set(next, file); queue.push(next) }
  }
}
for (const file of parent.keys()) {
  if (!/src\/lib\/(power-local-llm|local-llms)\/articles-barrel\.ts$/.test(file)) continue
  const chain = [file]
  while (parent.get(chain.at(-1))) chain.push(parent.get(chain.at(-1)))
  fail(`article page loads a whole barrel: ${chain.join(' <- ')}`)
}

if (failed) process.exit(1)
console.log(`[article-loaders] OK (${parent.size} modules behind an article page, no barrel)`)
