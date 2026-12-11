// State of Local AI Q4 2026: one set of videos per site language (PromptQuorum channel, AI-generated voice and images).
// IDs and titles checked against YouTube on 2026-12-11. Thumbnails are self-hosted: public/video-thumbs/<id>.jpg.
import type { Language } from '@/lib/blog/blogContent'

export type SotaVideoKey = 'full' | 'twoMin' | 's1' | 's2'
export interface SotaVideo { id: string; seconds: number; title: string }

export const SOTA_Q4_2026_UPLOAD_DATE = '2026-12-10'

export const SOTA_Q4_2026_VIDEOS: Record<Language, Record<SotaVideoKey, SotaVideo>> = {
  en: {
    full: { id: 'JEc3ALEVlaw', seconds: 189, title: 'The State of Local AI, Q4 2026' },
    twoMin: { id: '9iCkSkjoNvA', seconds: 102, title: 'Local AI in 2026: few chickens, even fewer eggs (2 min)' },
    s1: { id: 'XN7iLKrCDwE', seconds: 29, title: 'Only 5.5% of gaming PCs have 24 GB of graphics memory' },
    s2: { id: '6FpnHCCvlbw', seconds: 28, title: 'We tested 9 local AI apps: 4 of 8 did their one job poorly' },
  },
  de: {
    full: { id: 'phdnd-EMnBM', seconds: 215, title: 'Stand der lokalen KI Q4 2026: Der ganze Bericht in drei Minuten' },
    twoMin: { id: '-F-_Idap1ac', seconds: 115, title: 'Stand der lokalen KI Q4 2026: Wenige Hühner, noch weniger Eier' },
    s1: { id: 'kLFgNKqORuw', seconds: 31, title: 'Nur 5,5 % der Gaming-PCs haben 24 GB Grafikspeicher' },
    s2: { id: 'H54uJo4WlUk', seconds: 30, title: 'Vier von acht lokalen KI-Apps erfüllen ihre Hauptaufgabe schlecht' },
  },
  fr: {
    full: { id: 'TpJQKyxXcDU', seconds: 200, title: 'État de l\'IA locale T4 2026 : le rapport complet en trois minutes' },
    twoMin: { id: 'l3n7ofThEMk', seconds: 110, title: 'État de l\'IA locale T4 2026 : le rapport en deux minutes' },
    s1: { id: 'LdbLmauAL_Q', seconds: 32, title: 'Seulement 5,5 % des PC gamer ont 24 Go de mémoire graphique' },
    s2: { id: 'gBUebiDY8MM', seconds: 31, title: 'Quatre applications d\'IA locale sur huit ont échoué à leur tâche principale' },
  },
  es: {
    full: { id: '5MPU-UkF0ek', seconds: 215, title: 'Estado de la IA local T4 2026: el informe completo en tres minutos' },
    twoMin: { id: '4x2QlwKWXG0', seconds: 117, title: 'Estado de la IA local T4 2026: el informe en dos minutos' },
    s1: { id: 'hKzwQM9jTNc', seconds: 34, title: 'Solo el 5,5 % de los PC gamer tienen 24 GB de memoria gráfica' },
    s2: { id: 'JhouDNCc8Wc', seconds: 31, title: 'Cuatro de ocho apps de IA local fallaron en su tarea principal' },
  },
  pt: {
    full: { id: 'NDn0YnSXtXk', seconds: 212, title: 'Estado da IA local T4 2026: o relatório completo em três minutos' },
    twoMin: { id: 'Zxy_UVLGlNc', seconds: 115, title: 'Estado da IA local T4 2026: o relatório em dois minutos' },
    s1: { id: 'Lt3D67uZjxI', seconds: 34, title: 'Só 5,5 % dos PCs gamer têm 24 GB de memória gráfica' },
    s2: { id: 'lNJAZDBqMq0', seconds: 31, title: 'Quatro de oito apps de IA local falharam na tarefa principal' },
  },
  ja: {
    full: { id: 'R6Ko8pnq63Y', seconds: 223, title: 'ローカルAIの現状 2026年第4四半期｜完全版レポート' },
    twoMin: { id: 'K_GOxBWadpY', seconds: 119, title: '鶏は少なく、卵はさらに少ない｜ローカルAIの現状 2026年Q4・2分版' },
    s1: { id: '5Lf2tLv278k', seconds: 38, title: '24GB VRAMのゲーマーPCはわずか5.5%｜ローカルAIの現状 2026年Q4' },
    s2: { id: 'FX0_th7BoMQ', seconds: 35, title: '8本中4本のローカルAIアプリが基本機能を満たせず｜2026年Q4' },
  },
  zh: {
    full: { id: 'Yi5Jc-GfbvI', seconds: 189, title: '本地AI现状 2026年第四季度｜完整版报告' },
    twoMin: { id: 'dM05DX0X3FM', seconds: 104, title: '鸡很少，蛋更少｜本地AI现状 2026年第四季度·2分钟版' },
    s1: { id: 'ysZoJQNI_Jc', seconds: 32, title: '仅5.5%的玩家电脑配备24GB显存｜本地AI现状 2026年第四季度' },
    s2: { id: 'Ag-OWTv6HIA', seconds: 30, title: '8款本地AI应用中，4款基本功能不达标｜2026年第四季度' },
  },
  ko: {
    full: { id: 'e_swjPxLSeY', seconds: 201, title: '로컬 AI 현황 2026년 4분기: 닭은 적고 달걀은 더 적다 – 전체 보고서' },
    twoMin: { id: 'HXQ5XD4WvHI', seconds: 108, title: '로컬 AI에는 닭이 적고 달걀은 더 적다: 2026년 4분기 로컬 AI 현황' },
    s1: { id: 'DXRzH5hHXvI', seconds: 35, title: '게이머 PC의 5.5%만 24GB VRAM을 갖췄다' },
    s2: { id: 'BMRTU6Yj4cg', seconds: 33, title: '로컬 AI 앱 8개 중 4개가 핵심 기능에서 실패했다' },
  },
  ar: {
    full: { id: 'h7TpUGOgX4Y', seconds: 244, title: 'حالة الذكاء الاصطناعي المحلي: الربع الرابع 2026 | التقرير الكامل' },
    twoMin: { id: 'atbxWKyDOPM', seconds: 136, title: 'حالة الذكاء الاصطناعي المحلي: الربع الرابع 2026 في دقيقتين' },
    s1: { id: 'ZQCC4d5keBA', seconds: 40, title: '5.5% فقط من أجهزة الألعاب لديها 24GB من ذاكرة الفيديو' },
    s2: { id: 'vqUuQu9XobA', seconds: 36, title: 'جرّبنا 9 تطبيقات للذكاء الاصطناعي المحلي: 4 من 8 فشلت في وظيفتها الأساسية' },
  },
}

/** The locale's own video; English only when the locale has none. `lang` is the language actually spoken. */
export function sotaVideo(lang: Language, key: SotaVideoKey): SotaVideo & { lang: Language } {
  const own = SOTA_Q4_2026_VIDEOS[lang]?.[key]
  return own?.id ? { ...own, lang } : { ...SOTA_Q4_2026_VIDEOS.en[key], lang: 'en' }
}
