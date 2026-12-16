import { INLINE_BUTTON_TEST_ARMS, type InlineButtonArm } from '@/lib/inline-button-test-arms.generated'
import { INLINE_SHOP_LABEL } from '@/lib/inline-shop-label.generated'

/**
 * In-text affiliate button test (docs/affiliate-inline-button-test.md, designed 2026-12-15).
 * Arms per English page path (all 9 locales share the arm):
 *   P0 big picture button (what runs today) | T0 old purple text button | W1-W3 picture + action wording | S1-S3 small picture + short wording.
 * Pages that are not in the generated file render exactly as P0 and report `inline_arm: 'none'` (they are outside the test).
 */
export type { InlineButtonArm }
export type InlineGroup = 'P0' | 'T0' | 'W' | 'S'
export type WordingArm = 'W1' | 'W2' | 'W3' | 'S1' | 'S2' | 'S3'

const LOCALE_PREFIX = /^\/(de|fr|es|pt|ja|zh|ko|ar)(?=\/|$)/

/** English page path from any locale's pathname: locale prefix, query, hash and trailing slash removed. */
export const englishPath = (pathname: string): string => pathname.split(/[?#]/)[0].replace(LOCALE_PREFIX, '').replace(/\/+$/, '') || '/'

export interface InlineArmInfo {
  /** Arm that decides how the buttons render (P0 for pages outside the test). */
  arm: InlineButtonArm
  group: InlineGroup
  /** False for pages outside the test: they render as P0 and send inline_arm 'none'. */
  inTest: boolean
}

export function inlineButtonArmFor(pathname: string): InlineArmInfo {
  const arm = INLINE_BUTTON_TEST_ARMS[englishPath(pathname)]
  if (!arm) return { arm: 'P0', group: 'P0', inTest: false }
  return { arm, group: arm.startsWith('W') ? 'W' : arm.startsWith('S') ? 'S' : (arm as 'P0' | 'T0'), inTest: true }
}

type Wording = Record<WordingArm, string>

/**
 * Button wording per locale. Bare action phrases, no price claim, no "best" / "cheap" / "lowest" / "only" / "guaranteed".
 * Registers follow docs/geo-translation.md: DE Sie, FR vous, ES tu, PT voce, JA desu/masu (label form), ZH direct, AR MSA, KO hapsyoche.
 * W3 is the owner's "Get a great offer"; if the risk gate fails it, set W3_FALLBACK = true (the "See your offer" lines below).
 */
const WORDING: Record<string, Wording> = {
  en: { W1: 'Check price', W2: 'Find your dream setup', W3: 'Get a great offer', S1: 'Shop here', S2: 'Look for prices', S3: "See what's on the market" },
  de: { W1: 'Preis prüfen', W2: 'Ihr Traum-Setup finden', W3: 'Tolles Angebot sichern', S1: 'Hier shoppen', S2: 'Preise ansehen', S3: 'Marktangebot ansehen' },
  fr: { W1: 'Voir le prix', W2: 'Trouvez votre setup de rêve', W3: 'Profitez d’une super offre', S1: 'Acheter ici', S2: 'Voir les prix', S3: 'Voir l’offre du marché' },
  es: { W1: 'Consulta el precio', W2: 'Encuentra tu setup soñado', W3: 'Consigue una gran oferta', S1: 'Compra aquí', S2: 'Busca precios', S3: 'Mira qué hay en el mercado' },
  pt: { W1: 'Ver o preço', W2: 'Encontre seu setup dos sonhos', W3: 'Aproveite uma ótima oferta', S1: 'Compre aqui', S2: 'Procure preços', S3: 'Veja o que há no mercado' },
  ja: { W1: '価格を確認', W2: '夢のセットアップを探す', W3: 'お得なオファーを見る', S1: 'こちらで購入', S2: '価格を探す', S3: '市場の製品を見る' },
  zh: { W1: '查看价格', W2: '找到您的梦想配置', W3: '获取优惠报价', S1: '在此选购', S2: '查找价格', S3: '查看市面上的产品' },
  ar: { W1: 'تحقق من السعر', W2: 'اعثر على إعداد أحلامك', W3: 'احصل على عرض رائع', S1: 'تسوّق هنا', S2: 'ابحث عن الأسعار', S3: 'اطّلع على ما في السوق' },
  ko: { W1: '가격 확인', W2: '꿈의 구성 찾기', W3: '훌륭한 혜택 받기', S1: '여기에서 쇼핑', S2: '가격 찾아보기', S3: '시장 제품 보기' },
}

/** "See your offer" in 9 locales: used instead of W3 when the risk gate rejects "Get a great offer". */
const W3_FALLBACK_LINES: Record<string, string> = {
  en: 'See your offer', de: 'Ihr Angebot ansehen', fr: 'Voir votre offre', es: 'Mira tu oferta', pt: 'Veja sua oferta',
  ja: 'オファーを見る', zh: '查看您的报价', ar: 'اطّلع على عرضك', ko: '제안 확인',
}
/** Risk gate 2026-12-15 (EN+DE read): W3 'Get a great offer' fails (REVIEW, HIGH) -> the fallback lines are live. See docs/affiliate-inline-button-test.md. */
export const W3_FALLBACK = true

/** Wording for a W or S arm in the page language; undefined for P0 / T0. */
export function inlineButtonWording(arm: InlineButtonArm, lang: string): string | undefined {
  if (arm === 'P0' || arm === 'T0') return undefined
  if (arm === 'W3' && W3_FALLBACK) return W3_FALLBACK_LINES[lang] ?? W3_FALLBACK_LINES.en
  return (WORDING[lang] ?? WORDING.en)[arm]
}

export const INLINE_WORDING_TABLE = WORDING
export const INLINE_W3_FALLBACK_TABLE = W3_FALLBACK_LINES

/** Shop name in the wording: on half of the W and S pages (seed 20261217, scripts/assign-inline-shop-label.mjs). P0 / T0 and pages outside the test: never. */
export const shopLabelOn = (pathname: string): boolean => INLINE_SHOP_LABEL[englishPath(pathname)] === 'on'

type ShopForm = (wording: string, shop: string) => string
const SHOP_FORM: Record<string, ShopForm> = {
  en: (w, s) => `${w} at ${s}`, de: (w, s) => `${w} bei ${s}`, fr: (w, s) => `${w} chez ${s}`, es: (w, s) => `${w} en ${s}`,
  pt: (w, s) => `${w} em ${s}`, ja: (w, s) => `${s}で${w}`, zh: (w, s) => `在${s}${w}`, ar: (w, s) => `${w} لدى ${s}`, ko: (w, s) => `${s}에서 ${w}`,
}
/** S1 says "here" ("Shop here"), which cannot be combined with a shop name, so it has its own line. */
const S1_SHOP: Record<string, (s: string) => string> = {
  en: (s) => `Shop at ${s}`, de: (s) => `Shoppen bei ${s}`, fr: (s) => `Acheter chez ${s}`, es: (s) => `Compra en ${s}`,
  pt: (s) => `Compre em ${s}`, ja: (s) => `${s}で購入`, zh: (s) => `在${s}选购`, ar: (s) => `تسوّق من ${s}`, ko: (s) => `${s}에서 쇼핑`,
}
/** Risk gate 2026-12-16: "See your offer at Amazon.de" attributes a personal offer to a named shop (HIGH), so W3 with a shop is the neutral "View at {shop}". */
const W3_SHOP: Record<string, (s: string) => string> = {
  en: (s) => `View at ${s}`, de: (s) => `Bei ${s} ansehen`, fr: (s) => `Voir chez ${s}`, es: (s) => `Ver en ${s}`,
  pt: (s) => `Ver em ${s}`, ja: (s) => `${s}で見る`, zh: (s) => `在${s}查看`, ar: (s) => `شاهد لدى ${s}`, ko: (s) => `${s}에서 보기`,
}
/** Wording of a W / S arm with the shop name; without a shop, the normal wording. */
export function inlineButtonShopWording(arm: InlineButtonArm, lang: string, shop: string | null): string | undefined {
  const w = inlineButtonWording(arm, lang)
  if (!w || !shop) return w
  if (arm === 'S1') return (S1_SHOP[lang] ?? S1_SHOP.en)(shop)
  if (arm === 'W3' && W3_FALLBACK) return (W3_SHOP[lang] ?? W3_SHOP.en)(shop)
  return (SHOP_FORM[lang] ?? SHOP_FORM.en)(w, shop)
}
