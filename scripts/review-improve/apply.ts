// Apply content patches to one review article without retyping what does not change.
//
//   npx -y tsx@4.21.0 scripts/review-improve/apply.ts <slug> --dump <lang>      print one locale block as JSON
//   npx -y tsx@4.21.0 scripts/review-improve/apply.ts <slug> <patch-dir>        apply <patch-dir>/<lang>.json
//
// A patch file holds only what changes, for one locale:
// {
//   "set":       { "title": "...", "seoTitle": "...", "metaDescription": "...", "leadAnswerBlock": "...", ... },
//   "nugget":    { "angle": "", "fact": "", "sourceUrl": "", "readDate": "" } or "none-found",     (en.json only)
//   "qa":        { "question": "", "answer": "", "bullets": [] },
//   "sections":  { "<key>": { "id": "...", "title": "...", ... } or null to remove },
//   "order":     [ "<section key>", ... ]   (optional; keys not listed keep their place at the end)
//   "tocLabels": { "<anchor>": "<label>" }  (optional; otherwise the old label if the title is unchanged, else the title)
// }
// The article is rewritten from its data, so the header comments and imports stay and every locale is re-serialised.
// dateModified is never touched here.
import fs from 'node:fs'
import path from 'node:path'
import { authorRef } from '../../src/lib/author'

type Obj = Record<string, any>
const [slug, arg, dumpLang] = process.argv.slice(2)
const file = ['power-local-llm', 'local-llms', 'smart-home', 'prompt-engineering']
  .map((c) => path.resolve(`src/lib/${c}/articles/${slug}.ts`))
  .find((f) => fs.existsSync(f))
if (!file || !arg) throw new Error('usage: apply.ts <slug> (--dump <lang> | <patch-dir>)')

async function main() {
  const mod = await import(file!)
  const article: Obj = structuredClone(mod.article)
  if (arg === '--dump') {
    process.stdout.write(JSON.stringify(article[dumpLang || 'en'], null, 1) + '\n')
    return
  }
  const langs: string[] = []
  for (const lang of Object.keys(article)) {
    const pf = path.join(arg, `${lang}.json`)
    if (!fs.existsSync(pf)) continue
    const p: Obj = JSON.parse(fs.readFileSync(pf, 'utf8'))
    const a = article[lang]
    langs.push(lang)
    Object.assign(a, p.set)
    if (p.nugget) a.nugget = p.nugget
    if (p.qa) {
      const q = a.quickAnswerTop?.[lang] ?? a.quickAnswerTop
      if (!q) throw new Error(`${lang}: no quickAnswerTop to patch`)
      Object.assign(q, p.qa)
    }
    if (p.sections) {
      const before: Obj = a.sections
      const merged: Obj = { ...before }
      for (const [k, v] of Object.entries(p.sections)) {
        if (v === null) delete merged[k]
        else merged[k] = v
      }
      const keys: string[] = p.order
        ? [...p.order.filter((k: string) => k in merged), ...Object.keys(merged).filter((k) => !p.order.includes(k))]
        : Object.keys(merged)
      a.sections = Object.fromEntries(keys.map((k) => [k, merged[k]]))
      if (a.toc) {
        const old = Object.fromEntries(a.toc.map((t: Obj) => [t.anchor, t.label]))
        const anchors = new Set(Object.values(a.sections).map((s: any) => s.id))
        const extra = a.toc.filter((t: Obj) => !anchors.has(t.anchor) && !Object.values(before).some((s: any) => s.id === t.anchor))
        a.toc = [
          ...extra,
          ...Object.values(a.sections)
            .filter((s: any) => !s.isTldr && s.title && s.id)
            .map((s: any) => ({ label: p.tocLabels?.[s.id] ?? (Object.values(before).some((b: any) => b.id === s.id && b.title === s.title) ? old[s.id] : undefined) ?? s.title, anchor: s.id })),
        ]
      }
      if (p.sections.faq) delete a.faqSchema
    }
    if (a.schema) {
      if (p.set?.title) a.schema.headline = p.set.title
      if (p.set?.metaDescription) a.schema.description = p.set.metaDescription
    }
  }
  if (!langs.length) throw new Error(`no <lang>.json files in ${arg}`)

  const src = fs.readFileSync(file!, 'utf8')
  const at = src.indexOf('export const article')
  const decl = src.slice(at, src.indexOf('{', src.indexOf('=', at)))
  const author = JSON.stringify(authorRef())
  const mark = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(mark)
    if (v && typeof v === 'object') {
      if (JSON.stringify(v) === author) return '__AUTHOR__'
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, mark(x)]))
    }
    return v
  }
  const body = JSON.stringify(mark(article), null, 2).replace(/"__AUTHOR__"/g, 'authorRef()')
  const rest = Object.keys(mod).filter((k) => k !== 'article')
  if (rest.length) throw new Error(`other exports in file (${rest.join(', ')}): edit by hand`)
  // site scripts match unquoted keys (en: {), so strip quotes from identifier keys
  fs.writeFileSync(file!, src.slice(0, at) + decl + body.replace(/^(\s*)"([A-Za-z_][A-Za-z0-9_]*)":/gm, '$1$2:') + '\n')
  console.log(`${slug}: patched ${langs.join(' ')}`)
}

main()
