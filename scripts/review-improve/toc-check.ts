// TOC labels left behind when a section was retitled: label equals the base label although the section title changed.
// npx -y tsx@4.21.0 scripts/review-improve/toc-check.ts [--write]
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
const BASE = 'd4d145702'
const dir = 'src/lib/power-local-llm/articles'
const write = process.argv.includes('--write')
async function main() {
  const changed = execFileSync('git', ['diff', '--name-only', BASE, '--', dir]).toString().split('\n').filter((f) => f.endsWith('-review.ts') && fs.existsSync(f))
  const tmp = path.resolve(dir, '__toc_base__')
  let total = 0
  for (const f of changed) {
    let old: any
    try {
      fs.writeFileSync(`${tmp}.ts`, execFileSync('git', ['show', `${BASE}:${f}`], { stdio: ['ignore', 'pipe', 'ignore'] }))
    } catch { continue }
    fs.mkdirSync(`${tmp}d`, { recursive: true })
    const copy = path.resolve(dir, `__toc_base_${path.basename(f)}`)
    fs.renameSync(`${tmp}.ts`, copy)
    try { old = (await import(copy)).article } finally { fs.rmSync(copy); fs.rmSync(`${tmp}d`, { recursive: true }) }
    const now = (await import(path.resolve(f))).article
    let src = fs.readFileSync(f, 'utf8')
    for (const lang of Object.keys(now)) {
      for (const t of now[lang].toc ?? []) {
        const sec: any = Object.values(now[lang].sections).find((s: any) => s.id === t.anchor)
        const was: any = Object.values(old[lang]?.sections ?? {}).find((s: any) => s.id === t.anchor)
        const oldToc = (old[lang]?.toc ?? []).find((x: any) => x.anchor === t.anchor)
        if (!sec?.title || !was?.title || !oldToc) continue
        if (sec.title !== was.title && t.label === oldToc.label && t.label !== sec.title && oldToc.label === was.title) {
          total++
          // locales are processed in file order, so the first remaining match is this locale's
          if (write) src = src.replace(`label: ${JSON.stringify(t.label)},\n        anchor: ${JSON.stringify(t.anchor)}`, () => `label: ${JSON.stringify(sec.title)},\n        anchor: ${JSON.stringify(t.anchor)}`)
          console.log(`${path.basename(f)} ${lang} #${t.anchor}: "${t.label}" -> "${sec.title}"`)
        }
      }
    }
    if (write) fs.writeFileSync(f, src)
  }
  console.log(`${total} stale labels in ${changed.length} files`)
}
main()
