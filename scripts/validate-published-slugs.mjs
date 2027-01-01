// Every published.ts entry must be a live URL slug. A stale entry (e.g. the old name after a URL rename)
// silently serves the renamed page as noindex, as happened to 24 pages in December 2026.
import { readFileSync } from 'node:fs'

let bad = 0
for (const cluster of ['power-local-llm', 'smart-home', 'prompt-bites']) {
  const slugs = new Set([...readFileSync(`src/lib/${cluster}/slugs.ts`, 'utf8').matchAll(/^\s*'([a-z0-9-]+)':\s*'/gm)].map((m) => m[1]))
  const published = [...readFileSync(`src/lib/${cluster}/published.ts`, 'utf8').matchAll(/^\s*'([a-z0-9-]+)'\s*,/gm)].map((m) => m[1])
  for (const s of published.filter((s) => !slugs.has(s))) {
    console.error(`${cluster}/published.ts: '${s}' is not a URL slug in slugs.ts (the page would be noindex)`)
    bad++
  }
}
if (bad) process.exit(1)
console.log('published slugs OK')
