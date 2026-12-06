import fs from 'fs'
const done = new Set(['best-mini-pc-home-assistant-local-ai','best-smart-home-devices-2026','best-workstation-build-local-ai-2026','best-laptop-for-local-llm','best-mac-for-local-ai-2026','best-monitors-ai-development-2026','best-nas-storage-local-ai-models-2026','local-ai-workstation-build-guide','best-hardware-for-local-smart-home','best-local-security-cameras-2027','best-smart-locks-local-control-2027','best-smart-thermostats-local-ai-2027','best-zigbee-thread-dongles-2027'])
const LANGS = ['en','de','fr','ja','zh','es','pt','ar','ko']
async function main() {
  const out: any[] = []
  for (const cl of ['local-llms','prompt-bites','power-local-llm','smart-home','balcony-solar']) {
    for (const f of fs.readdirSync(`src/lib/${cl}/articles`).filter((x) => x.endsWith('.ts'))) {
      const slug = f.slice(0, -3); if (done.has(slug)) continue
      let art: any; try { art = (await import(`../src/lib/${cl}/articles/${slug}`)).article } catch (e) { continue }
      const rec: any = { cl, slug, links: [] }
      for (const lang of LANGS) {
        const a = art[lang]; if (!a) continue
        const push = (where: string, l: any) => rec.links.push({ lang, where, url: l.url, name: l.productName ?? null, cat: l.productCategory ?? null, label: l.label })
        for (const l of a.affiliateLinks ?? []) push('article', l)
        for (const [k, s] of Object.entries<any>(a.sections ?? {})) {
          for (const l of s?.affiliateLinks ?? []) push(`sec:${k}`, l)
          ;(s?.rankedItems ?? []).forEach((it: any, i: number) => (it.affiliateLinks ?? []).forEach((l: any) => push(`rank:${k}:${i}:${it.title ?? it.name ?? ''}`, l)))
        }
      }
      if (rec.links.length) out.push(rec)
    }
  }
  fs.writeFileSync('/tmp/extract.json', JSON.stringify(out))
  console.log(out.length, 'pages')
}
main()
