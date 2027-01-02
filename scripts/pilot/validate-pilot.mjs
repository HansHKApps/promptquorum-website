// Prebuild: every (article, language) pair in src/lib/pilot/config.ts has a complete content file.
import fs from 'node:fs'

const config = fs.readFileSync('src/lib/pilot/config.ts', 'utf8')
const langs = [...config.matchAll(/^ {2}'?([a-z-]+)'?: \{ htmlLang/gm)].map((m) => m[1])
const paths = [...config.matchAll(/^ {2}'(\/[a-z-]+\/[a-z0-9-]+)': ALL,/gm)].map((m) => m[1])
const errors = []
if (langs.length !== 10 || paths.length !== 10) errors.push(`config: ${langs.length} languages, ${paths.length} articles (expected 10 and 10)`)
for (const lang of langs) {
  if (!fs.existsSync(`src/app/${lang}/layout.tsx`) || !fs.existsSync(`src/app/${lang}/[cluster]/[slug]/page.tsx`)) errors.push(`${lang}: route folder missing`)
  for (const p of paths) {
    const file = `src/lib/pilot/content/${lang}/${p.split('/')[2]}.json`
    if (!fs.existsSync(file)) { errors.push(`missing ${file}`); continue }
    const doc = JSON.parse(fs.readFileSync(file, 'utf8'))
    if (!doc.meta?.title || !doc.meta?.metaDescription || !doc.meta?.dateModified || !doc.sections?.length) errors.push(`incomplete ${file}`)
  }
}
if (errors.length) { console.error('validate-pilot FAILED:\n' + errors.join('\n')); process.exit(1) }
console.log(`validate-pilot OK: ${langs.length * paths.length} pilot pages`)
