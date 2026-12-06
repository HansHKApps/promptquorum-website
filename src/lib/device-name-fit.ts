// How a device name is written on the card (order 2026-12-06). The name is HTML text laid over a topic picture whose left half is empty.
// Rule: break the name into at most 2 lines at word boundaries; if both lines fit the empty left half at a readable size, use the topic picture.
// Otherwise (long name or no topic) use the neutral picture, where the name may use the full width. Sizes are in cqw (percent of the card width).
export interface NameFit { picture: 'topic' | 'neutral'; lines: string[]; sizeCqw: number }

/** Average width of one bold character as a fraction of the font size (conservative for mixed caps and digits). */
export const CHAR_EM = 0.62
export const MAX_SIZE_CQW = 11
/** Narrowest readable size on the topic picture: 6.2 cqw = 30 px on a 480 px card, 20 px on a 330 px phone card. */
export const MIN_TOPIC_SIZE_CQW = 6.2
export const MIN_NEUTRAL_SIZE_CQW = 4.4
export const TOPIC_ZONE_CQW = 48
export const NEUTRAL_ZONE_CQW = 86

function bestLines(words: string[]): string[][] {
  const out: string[][] = [[words.join(' ')]]
  for (let i = 1; i < words.length; i++) out.push([words.slice(0, i).join(' '), words.slice(i).join(' ')])
  return out
}
const size = (lines: string[], zone: number) => Math.min(MAX_SIZE_CQW, zone / (Math.max(...lines.map((l) => [...l].length)) * CHAR_EM))

export function fitDeviceName(name: string, hasTopic = true): NameFit {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const options = bestLines(words)
  const pick = (zone: number) => options.map((l) => ({ lines: l, s: size(l, zone) })).sort((a, b) => b.s - a.s)[0]
  if (hasTopic) {
    const t = pick(TOPIC_ZONE_CQW)
    if (t.s >= MIN_TOPIC_SIZE_CQW) return { picture: 'topic', lines: t.lines, sizeCqw: Math.round(t.s * 10) / 10 }
  }
  const n = pick(NEUTRAL_ZONE_CQW)
  return { picture: 'neutral', lines: n.lines, sizeCqw: Math.round(Math.max(MIN_NEUTRAL_SIZE_CQW, n.s) * 10) / 10 }
}
