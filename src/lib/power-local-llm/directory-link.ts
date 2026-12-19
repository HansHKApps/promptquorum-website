// Short "browse the directory" link used on selected guides and the /local-llms hub. Server-side only.
import type { Language } from '@/lib/blog/blogContent'
import { localAiApps } from './apps-barrel'

export interface DirectoryLink {
  href: string
  label: string
}

const LABEL: Record<Language, string> = {
  en: 'Browse the Local AI app directory ({n} tools)',
  de: 'Verzeichnis für lokale KI-Apps durchsuchen ({n} Tools)',
  fr: 'Parcourir l’annuaire des applications d’IA locale ({n} outils)',
  es: 'Explorar el directorio de apps de IA local ({n} herramientas)',
  pt: 'Explorar o diretório de apps de IA local ({n} ferramentas)',
  ja: 'ローカルAIアプリ一覧を見る（{n}ツール）',
  zh: '浏览本地AI应用目录（{n}款工具）',
  ko: '로컬 AI 앱 디렉터리 둘러보기 (도구 {n}개)',
  ar: 'تصفّح دليل تطبيقات الذكاء الاصطناعي المحلي ({n} أداة)',
}

export function buildDirectoryLink(lang: Language): DirectoryLink {
  return {
    href: lang === 'en' ? '/directory' : `/${lang}/directory`,
    label: LABEL[lang].replace('{n}', String(localAiApps.length)),
  }
}
