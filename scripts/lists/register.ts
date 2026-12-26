// Registers finished list pages in the shared files. Run by the orchestrator ONLY (agents never touch these files), one
// run after each batch, so parallel agents and other sessions never edit the same lines.
//   npx tsx scripts/lists/register.ts <slug> [<slug> ...]
// Per slug (idempotent): slugs.ts, articles-barrel.ts (import + map), published.ts, HUB_THEMES in page-helpers.tsx
// (inserted right after the page's guide), and the table filter in list-roundups.ts.
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { join } from 'node:path'
import type { ListSpec } from './list-spec'
import type { GuideSpec } from './guide-spec'

const D = 'src/lib/power-local-llm'
const ANCHOR = 'best-offline-speech-to-text-apps' // the first registered list page; new lines go right after its lines
const ANCHOR_FN = 'a_best_offline_speech_to_text_apps'
const read = (f: string) => readFileSync(join(D, f), 'utf8')
const write = (f: string, s: string) => writeFileSync(join(D, f), s)

function after(src: string, needle: string, add: string, label: string): string {
  const lines = src.split('\n')
  const i = lines.findIndex((l) => l.includes(needle))
  if (i < 0) throw new Error(`anchor not found for ${label}: ${needle}`)
  lines.splice(i + 1, 0, add)
  return lines.join('\n')
}

async function main() {
for (const slug of process.argv.slice(2)) {
  const spec = (await import(pathToFileURL(join('scripts/lists/specs', `${slug}.ts`)).href)).spec as ListSpec | GuideSpec
  const fn = 'a_' + slug.replace(/-/g, '_')
  const log: string[] = []

  let s = read('slugs.ts')
  if (!s.includes(`'${slug}':`)) { s = after(s, `'${ANCHOR}': '${ANCHOR}',`, `  '${slug}': '${slug}',`, 'slugs'); write('slugs.ts', s); log.push('slugs') }

  s = read('articles-barrel.ts')
  if (!s.includes(`${fn} }`)) {
    s = after(s, `${ANCHOR_FN} } from`, `import { article as ${fn} } from './articles/${slug}'`, 'barrel import')
    s = after(s, `'${ANCHOR}': ${ANCHOR_FN},`, `  '${slug}': ${fn},`, 'barrel map')
    write('articles-barrel.ts', s); log.push('barrel')
  }

  s = read('published.ts')
  if (!s.includes(`'${slug}',`)) { s = after(s, `'${ANCHOR}',`, `  '${slug}',`, 'published'); write('published.ts', s); log.push('published') }

  s = read('page-helpers.tsx')
  if (!s.includes(`'${slug}',`)) {
    const lines = s.split('\n')
    const start = lines.findIndex((l) => l.startsWith('const HUB_THEMES'))
    const i = lines.findIndex((l, k) => k > start && l.trim() === `'${spec.guideSlug}',`)
    if (start < 0 || i < 0) throw new Error(`guide '${spec.guideSlug}' not found in HUB_THEMES (needed to place ${slug} in a hub)`)
    lines.splice(i + 1, 0, lines[i]!.replace(spec.guideSlug, slug))
    write('page-helpers.tsx', lines.join('\n')); log.push('hub')
  }

  s = read('list-roundups.ts')
  if (!s.includes(`'${slug}':`)) {
    const f = JSON.stringify(spec.roundup).replace(/"([a-zA-Z]+)":/g, '$1: ').replace(/"/g, "'").replace(/,(?=\S)/g, ', ').replace(/\{/, '{ ').replace(/\}$/, ' }')
    const lines = s.split('\n'); const end = lines.lastIndexOf('}')
    lines.splice(end, 0, `  '${slug}': ${f},`)
    write('list-roundups.ts', lines.join('\n')); log.push('roundup')
  }
  console.log(`${slug}: ${log.length ? 'registered ' + log.join(', ') : 'already registered'}`)
}
}

main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1) })
