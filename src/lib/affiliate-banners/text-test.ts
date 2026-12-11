// Banner text and position test (owner decision 2026-12-11, docs/affiliate-banner-text-position-test.md).
// One arm per page (all 9 locales share it): C untouched | T1 neutral | T2 price | T3 compare | T4 bold (text laid over the strip) |
// P1 position (top strip moves to the ~40% slot, no text). Text and position are never changed together on a page.
// Copy rules: no superlatives, no price, discount or stock claim, no fake urgency ("now" only invites a comparison).
// Locale rules from docs/geo-translation.md: DE Sie, FR vous, ES tu, PT-BR voce, JA desu/masu, KO formal, AR MSA, tech terms Latin.
// The product noun is bare (no article, no adjective) so no template needs gender or case agreement.
import { BANNER_TEXT_TEST_ARMS } from './text-test-arms.generated'
import type { BannerCategory, BannerLocale } from './types'

export type TextArm = 'C' | 'T1' | 'T2' | 'T3' | 'T4' | 'P1'

export function textArmFor(group: string): TextArm | null {
  return (BANNER_TEXT_TEST_ARMS[group] as TextArm | undefined) ?? null
}

type L = BannerLocale
type Line = Record<L, string>

const LINES: Record<'T1' | 'T2' | 'T3' | 'T4', Line> = {
  T1: {
    en: 'Check {product} at {vendor}',
    de: '{product} bei {vendor} ansehen',
    fr: '{product} : voir chez {vendor}',
    ja: '{product}を{vendor}で見る',
    zh: '在 {vendor} 查看{product}',
    es: '{product}: ver en {vendor}',
    pt: '{product}: ver na {vendor}',
    ar: 'اطّلع على {product} في {vendor}',
    ko: '{vendor}에서 {product} 보기',
  },
  T2: {
    en: "See today's price for {product}",
    de: 'Aktuellen Preis für {product} ansehen',
    fr: '{product} : voir le prix du jour',
    ja: '{product}の今日の価格を見る',
    zh: '查看{product}今日价格',
    es: '{product}: ver el precio de hoy',
    pt: '{product}: ver o preço de hoje',
    ar: 'اطّلع على سعر {product} اليوم',
    ko: '오늘의 {product} 가격 보기',
  },
  T3: {
    en: 'Compare {product} prices now',
    de: 'Preise für {product} jetzt vergleichen',
    fr: '{product} : comparer les prix maintenant',
    ja: '{product}の価格を今すぐ比較',
    zh: '立即比较{product}价格',
    es: '{product}: compara precios ahora',
    pt: '{product}: compare preços agora',
    ar: 'قارن أسعار {product} الآن',
    ko: '{product} 가격 지금 비교하기',
  },
  T4: {
    en: 'Your next upgrade: {product}',
    de: 'Ihr nächstes Upgrade: {product}',
    fr: 'Votre prochaine mise à niveau : {product}',
    ja: '次のアップグレードは、{product}',
    zh: '您的下一次升级：{product}',
    es: 'Tu próxima mejora: {product}',
    pt: 'Seu próximo upgrade: {product}',
    ar: 'ترقيتك التالية: {product}',
    ko: '다음 업그레이드: {product}',
  },
}

const n = (en: string, de: string, fr: string, ja: string, zh: string, es: string, pt: string, ar: string, ko: string): Line => ({ en, de, fr, ja, zh, es, pt, ar, ko })

/** Bare product noun per banner category. A category without an entry shows no text (and reports text_variant 'none'). */
const NOUNS: Partial<Record<BannerCategory, Line>> = {
  gpu: n('GPU', 'GPU', 'GPU', 'GPU', '显卡', 'GPU', 'GPU', 'وحدة GPU', 'GPU'),
  'cloud-gpu': n('cloud GPU', 'Cloud-GPU', 'GPU cloud', 'クラウドGPU', '云 GPU', 'GPU en la nube', 'GPU na nuvem', 'GPU سحابية', '클라우드 GPU'),
  'mini-pc': n('mini PC', 'Mini-PC', 'mini-PC', 'ミニPC', '迷你主机', 'mini PC', 'mini PC', 'حاسوب مصغّر', '미니 PC'),
  mac: n('Mac', 'Mac', 'Mac', 'Mac', 'Mac', 'Mac', 'Mac', 'Mac', 'Mac'),
  laptop: n('laptop', 'Laptop', 'ordinateur portable', 'ノートPC', '笔记本电脑', 'portátil', 'notebook', 'حاسوب محمول', '노트북'),
  software: n('local AI app', 'lokale KI-App', "application d'IA locale", 'ローカルAIアプリ', '本地 AI 应用', 'app de IA local', 'app de IA local', 'تطبيق ذكاء اصطناعي محلي', '로컬 AI 앱'),
  'dev-tools': n('AI coding tool', 'KI-Coding-Tool', 'outil de code IA', 'AIコーディングツール', 'AI 编程工具', 'herramienta de IA para programar', 'ferramenta de IA para programar', 'أداة برمجة بالذكاء الاصطناعي', 'AI 코딩 도구'),
  enterprise: n('enterprise AI software', 'KI-Unternehmenssoftware', "logiciel d'IA d'entreprise", '企業向けAIソフト', '企业级 AI 软件', 'software de IA para empresas', 'software de IA corporativo', 'برنامج ذكاء اصطناعي للشركات', '기업용 AI 소프트웨어'),
  solar: n('balcony solar kit', 'Balkonkraftwerk', 'kit solaire de balcon', 'ベランダ用ソーラーキット', '阳台光伏套件', 'kit solar de balcón', 'kit solar de varanda', 'طقم طاقة شمسية للشرفة', '베란다 태양광 키트'),
  'router-hub': n('smart home hub', 'Smart-Home-Zentrale', 'hub domotique', 'スマートホームハブ', '智能家居中枢', 'hub de domótica', 'hub de casa inteligente', 'مركز المنزل الذكي', '스마트홈 허브'),
  thermostat: n('smart thermostat', 'Smart-Thermostat', 'thermostat connecté', 'スマートサーモスタット', '智能温控器', 'termostato inteligente', 'termostato inteligente', 'ثرموستات ذكي', '스마트 온도조절기'),
  vpn: n('VPN', 'VPN', 'VPN', 'VPN', 'VPN', 'VPN', 'VPN', 'VPN', 'VPN'),
  nas: n('NAS', 'NAS', 'NAS', 'NAS', 'NAS', 'NAS', 'NAS', 'NAS', 'NAS'),
  memory: n('memory upgrade', 'Speicher-Upgrade', 'extension mémoire', 'メモリ増設', '内存升级', 'ampliación de memoria', 'upgrade de memória', 'ترقية الذاكرة', '메모리 업그레이드'),
  monitor: n('monitor', 'Monitor', 'écran', 'モニター', '显示器', 'monitor', 'monitor', 'شاشة', '모니터'),
  hosting: n('web hosting', 'Webhosting', 'hébergement web', 'Webホスティング', '网站托管', 'alojamiento web', 'hospedagem web', 'استضافة الويب', '웹 호스팅'),
  courses: n('AI course', 'KI-Kurs', "cours d'IA", 'AIコース', 'AI 课程', 'curso de IA', 'curso de IA', 'دورة ذكاء اصطناعي', 'AI 강의'),
  sbc: n('single-board computer', 'Einplatinencomputer', 'ordinateur monocarte', 'シングルボードコンピューター', '单板计算机', 'ordenador de placa única', 'computador de placa única', 'حاسوب أحادي اللوحة', '싱글 보드 컴퓨터'),
}

/** The visible strip text for an arm, or null (control arm, position arm, unknown category). First letter upper-cased when the noun opens the line. */
export function bannerLine(arm: TextArm | null, category: BannerCategory, locale: BannerLocale, vendor: string): string | null {
  if (arm !== 'T1' && arm !== 'T2' && arm !== 'T3' && arm !== 'T4') return null
  const noun = NOUNS[category]?.[locale]
  if (!noun) return null
  const out = LINES[arm][locale].replace('{product}', noun).replace('{vendor}', vendor)
  return out.charAt(0).toUpperCase() + out.slice(1)
}
