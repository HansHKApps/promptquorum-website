// Device buttons on a page (order 2026-12-06): which links are devices, and where each device's ONE card goes.
// Rule (Hans): one card per device per page, directly next to the text about that device (inside its ranked card, or right under the bullet / paragraph that names it),
// never again in a quick-picks or kit list, never a second "Amazon" button for the same device.
import { DEVICES, type Device } from '@/lib/affiliate-routing/devices'
import { parseContentBlocks } from '@/lib/parseContentBlocks'
import type { LLMSection } from '@/lib/local-llms/types'

/** English paths of the pages that use device cards. Other pages keep their normal buttons. */
export const DEVICE_BUTTON_PAGES: readonly string[] = [
  '/smart-home/best-mini-pc-home-assistant-local-ai',
  '/smart-home/best-smart-home-devices-2026',
  '/power-local-llm/best-workstation-build-local-ai-2026',
  // batch 2 (random pick of 10, 2026-12-06)
  '/power-local-llm/best-laptop-for-local-llm',
  '/power-local-llm/best-mac-for-local-ai-2026',
  '/power-local-llm/best-monitors-ai-development-2026',
  '/power-local-llm/best-nas-storage-local-ai-models-2026',
  '/power-local-llm/local-ai-workstation-build-guide',
  '/smart-home/best-hardware-for-local-smart-home',
  '/smart-home/best-local-security-cameras-2027',
  '/smart-home/best-smart-locks-local-control-2027',
  '/smart-home/best-smart-thermostats-local-ai-2027',
  '/smart-home/best-zigbee-thread-dongles-2027',
  // batch 3 (all remaining hardware pages, 2026-12-06)
  '/local-llms/best-amd-gpus-local-llm',
  '/local-llms/best-amd-mini-pc-local-llm-2026',
  '/local-llms/best-budget-gpus-local-llm',
  '/local-llms/best-gpu-for-llm-inference-under-500-2026',
  '/local-llms/best-gpus-for-local-llms',
  '/local-llms/best-laptops-local-llm',
  '/local-llms/best-mini-pcs-local-llm',
  '/local-llms/best-nas-storage-local-llm',
  '/local-llms/enterprise-gpu-server-buying-guide',
  '/local-llms/local-llm-hardware-guide',
  '/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark',
  '/local-llms/qwen-local-deployment-guide-2026',
  '/local-llms/rtx-5090-vs-rtx-4090-local-llm',
  '/prompt-bites/best-budget-ai-laptop-under-1000',
  '/prompt-bites/best-deepseek-distill-for-your-gpu',
  '/prompt-bites/best-egpu-ollama-macbook',
  '/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026',
  '/prompt-bites/best-gpu-local-llm-japan-price',
  '/prompt-bites/best-gpu-local-llm-uae-price',
  '/prompt-bites/best-gpu-under-1000-local-llm',
  '/prompt-bites/best-gpu-under-300-local-llm',
  '/prompt-bites/best-gpu-under-600-local-llm',
  '/prompt-bites/best-intel-arc-gpu-local-llm',
  '/prompt-bites/best-local-llm-32gb-unified-memory-mac',
  '/prompt-bites/best-local-llm-legal-medical-privacy',
  '/prompt-bites/best-local-llm-macbook-air-no-egpu',
  '/prompt-bites/best-local-llm-obsidian-integration',
  '/prompt-bites/best-npu-copilot-pc-local-llm',
  '/prompt-bites/best-rtx-4090-setup-70b-models',
  '/prompt-bites/best-ssd-fast-model-loading',
  '/prompt-bites/best-windows-laptop-local-llm-under-1500',
  '/prompt-bites/deepseek-r1-distill-vram-cheatsheet',
  '/prompt-bites/fine-tuning-7b-model-locally-hardware',
  '/prompt-bites/is-balcony-solar-legal-california',
  '/prompt-bites/is-balcony-solar-legal-colorado',
  '/prompt-bites/is-balcony-solar-legal-connecticut',
  '/prompt-bites/is-balcony-solar-legal-maine',
  '/prompt-bites/is-balcony-solar-legal-maryland',
  '/prompt-bites/is-balcony-solar-legal-new-hampshire',
  '/prompt-bites/is-balcony-solar-legal-new-jersey',
  '/prompt-bites/is-balcony-solar-legal-new-york',
  '/prompt-bites/is-balcony-solar-legal-utah',
  '/prompt-bites/is-balcony-solar-legal-vermont',
  '/prompt-bites/is-balcony-solar-legal-virginia',
  '/prompt-bites/m4-max-vs-m4-pro-local-llm',
  '/prompt-bites/mac-mini-m4-local-llm',
  '/prompt-bites/rtx-4060-vs-rtx-3060-12gb',
  '/prompt-bites/strix-halo-ollama-vulkan',
  '/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm-2026',
  '/power-local-llm/asus-mini-pc-local-ai',
  '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
  '/power-local-llm/deepseek-vs-qwen-coding-local-2026',
  '/power-local-llm/local-llm-electricity-cost-balcony-solar',
  '/power-local-llm/olares-one-local-ai-review',
  '/power-local-llm/wechat-bot-local-llm-personal-assistant-2026',
  '/smart-home/beelink-eq14-local-ai-review',
  '/smart-home/beelink-ser8-local-ai-review',
  '/smart-home/best-energy-monitoring-smart-plugs-2027',
  '/smart-home/best-smart-home-hubs-2027',
  '/smart-home/geekom-a9-max-local-ai-review',
  '/smart-home/gmktec-g3-plus-local-ai-review',
  '/smart-home/minisforum-um890-pro-local-ai-review',
  '/balcony-solar/allpowers-balcony-solar',
  '/balcony-solar/best-balcony-solar-batteries-2026',
  '/balcony-solar/best-balcony-solar-kits-2026',
  '/balcony-solar/best-balcony-solar-microinverters',
  '/balcony-solar/bluetti-balcony-solar',
  '/balcony-solar/jackery-balcony-solar',
  '/balcony-solar/renogy-balcony-solar',
]
export const isDeviceButtonPage = (pathname: string): boolean => DEVICE_BUTTON_PAGES.includes(pathname.replace(/^\/(de|fr|ja|zh|es|pt|ar|ko)(?=\/)/, ''))

const norm = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
/** Name key: no bracketed notes ("(used)", "(64GB)"), "64 GB" = "64GB" = "64 Go", so a translated or reformatted product name still finds its device. */
const nameKey = (s: string) => norm(s.replace(/\([^)]*\)/g, ' ').replace(/(\d)\s*(gb|go|tb|to)\b/gi, (_m, d, u) => d + (u.toLowerCase() === 'go' ? 'gb' : u.toLowerCase() === 'to' ? 'tb' : u.toLowerCase())))
const BY_NAME = new Map<string, Device>()
for (const d of DEVICES) for (const n of [d.name, ...d.aliases]) { BY_NAME.set(norm(n), d); BY_NAME.set(nameKey(n), d) }
export const deviceForName = (name: string | undefined | null): Device | null => (name ? BY_NAME.get(norm(name)) ?? BY_NAME.get(nameKey(name)) ?? null : null)

export interface RawLink { url: string; productName?: string; productCategory?: string; priceRange?: string; label?: string }
/** The name a link is known by: its productName, else (ranked items) the item heading. */
export const deviceOfLink = (l: RawLink, heading?: string): Device | null =>
  deviceForName(l.productName) ?? (l.productName ? null : deviceForName(heading) ?? bundleFromUrl(l.url))

/** Workstation build links that carry no product name (ranked cards in every language): the search words in the shop URL say which build it is. */
function bundleFromUrl(url: string): Device | null {
  let q = ''
  try { const u = new URL(url); q = u.searchParams.get('k') ?? u.searchParams.get('q') ?? u.searchParams.get('keyword') ?? '' } catch { return null }
  const t = norm(q)
  if (!t) return null
  const key = t.includes('threadripper') ? 'professional-workstation-build'
    : t.includes('4090') && t.includes('9950x') ? 'recommended-workstation-build'
    : t.includes('3090') && (t === 'rtx 3090' || /budget|7700x|64gb/.test(t)) ? 'budget-workstation-build' : null
  return key ? DEVICES.find((d) => d.key === key) ?? null : null
}

/** One link per device, other links untouched. */
export function dedupeDeviceLinks<T extends RawLink>(links: T[], heading?: string, devicesOnly = false): T[] {
  const seen = new Set<string>()
  return links.filter((l) => {
    const d = deviceOfLink(l, heading)
    if (!d) return !devicesOnly // on device pages only device links are shown (owner 2026-12-06)
    if (seen.has(d.key)) return false
    seen.add(d.key)
    return true
  })
}

export interface DeviceHome { sectionKey: string; kind: 'ranked' | 'bullet' | 'paragraph' | 'list' | 'end' | 'article'; a: number; b: number }
export interface DevicePlan {
  /** where each device gets its single card (devices with kind 'ranked' keep it inside their ranked card) */
  home: Record<string, DeviceHome>
  /** cards to show under a bullet / paragraph / list item: key = `${sectionKey}|bullet|i`, `${sectionKey}|paragraph|i`, `${sectionKey}|list|i|j` */
  slots: Record<string, Device[]>
  /** section object -> its key in article.sections (the renderers get the section object, not its key) */
  keys: Map<LLMSection, string>
}

const SUMMARY_ID = /quick|kit|summary|tldr|verdict|decision|overview/i
const plainText = (s: string) => s.replace(/<[^>]*>/g, '').replace(/[*_`]/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
/** Texts of a section that can carry a card: bullets, paragraphs and list items inside content. */
function textsOf(sec: LLMSection): { kind: DeviceHome['kind']; a: number; b: number; text: string }[] {
  const out: { kind: DeviceHome['kind']; a: number; b: number; text: string }[] = []
  if (sec.content && !sec.isTldr) {
    const arr = Array.isArray(sec.content) ? sec.content : [sec.content]
    const blocks = parseContentBlocks(sec.content)
    if (!(arr.length >= 2 && arr.filter((x) => x.trim())[0]?.startsWith('|'))) {
      blocks.forEach((b, i) => {
        if (b.type === 'p') out.push({ kind: 'paragraph', a: i, b: 0, text: plainText(b.text) })
        if (b.type === 'ul') b.items.forEach((t, j) => out.push({ kind: 'list', a: i, b: j, text: plainText(t) }))
      })
    }
  }
  if (!sec.isTldr && sec.items) sec.items.forEach((t, i) => out.push({ kind: 'bullet', a: i, b: 0, text: plainText(t) }))
  return out
}

/** Best text for a device: the one that names it, preferring the one that starts with the name or has it in its bold lead. */
function mention(sec: LLMSection, d: Device): { kind: DeviceHome['kind']; a: number; b: number; score: number } | null {
  const names = [...new Set([d.name, ...d.aliases].flatMap((n) => [norm(n), nameKey(n)]))].filter((n) => n.length >= 4)
  const model = names.map((n) => n.split(' ').slice(1).join(' ')).filter((m) => m.length >= 4)
  let best: { kind: DeviceHome['kind']; a: number; b: number; score: number } | null = null
  for (const t of textsOf(sec)) {
    const n = norm(t.text)
    const head = n.slice(0, 60)
    let score = 0
    if (names.some((x) => n.includes(x))) score = head && names.some((x) => head.includes(x)) ? 3 : 2
    else if (model.some((m) => n.includes(m))) score = 1
    if (score && (!best || score > best.score)) best = { kind: t.kind, a: t.a, b: t.b, score }
  }
  return best
}

interface ArticleLike { sections: Record<string, LLMSection | undefined>; affiliateLinks?: RawLink[] }
export function planDeviceCards(article: ArticleLike): DevicePlan {
  const entries = Object.entries(article.sections).filter((e): e is [string, LLMSection] => !!e[1])
  const home: Record<string, DeviceHome> = {}
  const keys = new Map<LLMSection, string>(entries.map(([k, sec]) => [sec, k]))
  // 1. a device that has a ranked card keeps its card there
  for (const [key, sec] of entries) sec.rankedItems?.forEach((it, i) => {
    const heading = (it as { title?: string; name?: string }).title ?? (it as { name?: string }).name ?? ''
    for (const l of (it as { affiliateLinks?: RawLink[] }).affiliateLinks ?? []) { const d = deviceOfLink(l, heading); if (d && !home[d.key]) home[d.key] = { sectionKey: key, kind: 'ranked', a: i, b: 0 } }
  })
  // 2. every other device: the best place in the sections that list it (a text that names it; not a summary section)
  const cands: Record<string, { sectionKey: string; sec: LLMSection }[]> = {}
  for (const [key, sec] of entries) for (const l of sec.affiliateLinks ?? []) { const d = deviceOfLink(l); if (d && !home[d.key]) (cands[d.key] ??= []).push({ sectionKey: key, sec }) }
  const slots: Record<string, Device[]> = {}
  for (const [dk, list] of Object.entries(cands)) {
    const d = DEVICES.find((x) => x.key === dk)!
    let best: { sectionKey: string; m: ReturnType<typeof mention>; rank: number; order: number } | null = null
    list.forEach((c, order) => {
      const m = mention(c.sec, d)
      const rank = (m ? m.score : 0) * 10 + (SUMMARY_ID.test(c.sectionKey) ? 0 : 5) - order * 0.01
      if (!best || rank > best.rank) best = { sectionKey: c.sectionKey, m, rank, order }
    })
    const b = best!
    if (b.m) {
      home[dk] = { sectionKey: b.sectionKey, kind: b.m.kind, a: b.m.a, b: b.m.b }
      ;(slots[`${b.sectionKey}|${b.m.kind}|${b.m.a}|${b.m.b}`] ??= []).push(d)
    } else home[dk] = { sectionKey: b.sectionKey, kind: 'end', a: 0, b: 0 }
  }
  // 3. article-level only devices stay where they are
  for (const l of article.affiliateLinks ?? []) { const d = deviceOfLink(l); if (d && !home[d.key]) home[d.key] = { sectionKey: '', kind: 'article', a: 0, b: 0 } }
  return { home, slots, keys }
}

/** Links a list should still show: device links only when this list is the device's end-of-section home. */
export function visibleLinks<T extends RawLink>(links: T[], plan: DevicePlan | null, sectionKey: string): T[] {
  if (!plan) return links
  const seen = new Set<string>()
  return links.filter((l) => {
    const d = deviceOfLink(l)
    if (!d) return false // on device pages only device links are shown (owner 2026-12-06)
    const h = plan.home[d.key]
    const keep = h && ((h.kind === 'end' && h.sectionKey === sectionKey) || (h.kind === 'article' && sectionKey === ''))
    if (!keep || seen.has(d.key)) return false
    seen.add(d.key)
    return true
  })
}
