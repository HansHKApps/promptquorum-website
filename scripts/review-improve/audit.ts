// Mechanical checks of one refreshed review against the owner's rules, across all 9 locales.
import fs from 'node:fs'
import path from 'node:path'

const [slug, sweep, currency] = process.argv.slice(2)
const NOT_TESTED = /not hands-on tested|has not (?:installed|tested|run)|nicht (?:selbst )?(?:getestet|installiert|ausprobiert|praktisch)|pas (?:été )?(?:testé|installé)|no (?:ha |hemos )?(?:probado|instalado)|não (?:testou|instalou|testamos|foi testad)|実際に(?:は)?(?:試して|テストして|インストールして)|未(?:实际|亲自)?(?:测试|安装|上手)|لم (?:تختبر|يختبر|تُجرّب|يجرب)|직접 (?:테스트|설치|사용)(?:해 보)?(?:하)?지 (?:않|못)/gi

async function main() {
  const { article } = await import(path.resolve(`src/lib/power-local-llm/articles/${slug}.ts`))
  const problems: string[] = []
  if (sweep !== '0 fail') problems.push(`status-sweep ${sweep}`)
  if (currency !== 'ok') problems.push('currency')
  const en = article.en
  const slugs = fs.readFileSync('src/lib/power-local-llm/slugs.ts', 'utf8')
  const keys = Object.keys(en.sections)
  for (const [lang, a] of Object.entries<any>(article)) {
    if (a.designSkin !== 'hub') problems.push(`${lang}: designSkin`)
    const k = Object.keys(a.sections)
    if (k.join() !== keys.join()) problems.push(`${lang}: sections differ from en`)
    const ids = new Set(Object.values<any>(a.sections).map((s) => s.id).concat('quick-answer'))
    const dead = (a.toc || []).filter((t: any) => !ids.has(t.anchor)).map((t: any) => t.anchor)
    if (dead.length) problems.push(`${lang}: toc without section ${dead.join(',')}`)
    const hits = JSON.stringify(a.sections).match(new RegExp(`[^."]{0,80}(?:${NOT_TESTED.source})[^."]{0,40}`, "gi")) ?? []
    const n = hits.length
    if (n > 1 && process.env.SHOW) console.log(lang, hits)
    if (n > 1) problems.push(`${lang}: "not tested" ${n}x`)
    for (const s of Object.values<any>(a.sections)) {
      for (const row of s.rows || []) for (const c of s.columns || []) if (!(c in row)) problems.push(`${lang}: ${s.id} row lacks column "${c}"`)
    }
    for (const m of JSON.stringify(a.sections).matchAll(/\]\((\/[^)#\s]*)/g)) {
      const u = m[1]
      if (lang !== 'en' && !u.startsWith(`/${lang}/`) && !u.startsWith(`/${lang}`)) problems.push(`${lang}: EN link ${u}`)
      const s = u.match(/power-local-llm\/([a-z0-9-]+)$/)?.[1]
      if (s && !fs.existsSync(`src/lib/power-local-llm/articles/${s}.ts`) && !slugs.includes(`'${s}'`)) problems.push(`${lang}: broken link ${u}`)
    }
  }
  console.log(`${slug}: ${problems.length ? [...new Set(problems)].join(' | ') : 'ok'}  [${en.seoTitle || en.title}]`)
}
main()
