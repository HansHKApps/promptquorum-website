// Title pictures for the three small "best ... apps" lists (2027-01-02). Needs a dev server: BASE=http://localhost:3427
// ONLY_SLUG=<slug> renders one list. No app counts on the pictures, so they do not go stale when a list grows.
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.BASE || 'http://localhost:3427'
const OUT = path.join(process.cwd(), 'public', 'images')

// per language: [title, highlights[3]]
const PAGES = {
  'best-local-ai-agent-sandboxes': {
    en: ['Local Sandboxes for AI Agents', ['Files and network', 'Containers', 'Your own machine']],
    de: ['Lokale Sandboxes für KI-Agenten', ['Dateien und Netzwerk', 'Container', 'Eigener Rechner']],
    fr: ['Sandbox locales pour agents IA', ['Fichiers et réseau', 'Conteneurs', 'Votre machine']],
    es: ['Sandbox locales para agentes de IA', ['Archivos y red', 'Contenedores', 'Tu propio equipo']],
    pt: ['Sandboxes locais para agentes de IA', ['Arquivos e rede', 'Contêineres', 'Seu computador']],
    ja: ['AIエージェント用サンドボックス', ['ファイルと通信', 'コンテナ', '自分のマシン']],
    zh: ['本地AI智能体沙盒', ['文件与网络', '容器隔离', '自己的电脑']],
    ko: ['로컬 AI 에이전트 샌드박스', ['파일과 네트워크', '컨테이너', '내 컴퓨터']],
    ar: ['بيئات عزل محلية لوكلاء الذكاء الاصطناعي', ['الملفات والشبكة', 'الحاويات', 'على جهازك']],
  },
  'best-local-llm-gpu-monitoring-apps': {
    en: ['GPU Monitors for Local LLMs', ['GPU and memory', 'Mac and Linux', 'Your own machine']],
    de: ['GPU-Monitore für lokale LLMs', ['GPU und Speicher', 'Mac und Linux', 'Eigener Rechner']],
    fr: ['Moniteurs GPU pour LLM locaux', ['GPU et mémoire', 'Mac et Linux', 'Votre machine']],
    es: ['Monitores de GPU para LLM locales', ['GPU y memoria', 'Mac y Linux', 'Tu propio equipo']],
    pt: ['Monitores de GPU para LLMs locais', ['GPU e memória', 'Mac e Linux', 'Seu computador']],
    ja: ['ローカルLLM向けGPUモニター', ['GPUとメモリ', 'MacとLinux', '自分のマシン']],
    zh: ['本地LLM显卡监控工具', ['显卡与内存', 'Mac 与 Linux', '自己的电脑']],
    ko: ['로컬 LLM용 GPU 모니터', ['GPU와 메모리', 'Mac과 Linux', '내 컴퓨터']],
    ar: ['مراقبات GPU لنماذج LLM المحلية', ['GPU والذاكرة', 'Mac وLinux', 'على جهازك']],
  },
  'best-local-data-labeling-tools': {
    en: ['Local Data Labeling Tools', ['Images and video', 'Text and audio', 'Your own machine']],
    de: ['Lokale Tools für Datenlabeling', ['Bilder und Video', 'Text und Audio', 'Eigener Rechner']],
    fr: ['Outils locaux d’annotation', ['Images et vidéo', 'Texte et audio', 'Votre machine']],
    es: ['Etiquetado local de datos', ['Imágenes y vídeo', 'Texto y audio', 'Tu propio equipo']],
    pt: ['Rotulagem local de dados', ['Imagens e vídeo', 'Texto e áudio', 'Seu computador']],
    ja: ['ローカルのデータラベリング', ['画像と動画', 'テキストと音声', '自分のマシン']],
    zh: ['本地数据标注工具', ['图像与视频', '文本与音频', '自己的电脑']],
    ko: ['로컬 데이터 라벨링 도구', ['이미지와 영상', '텍스트와 음성', '내 컴퓨터']],
    ar: ['أدوات ترميز البيانات المحلية', ['الصور والفيديو', 'النص والصوت', 'على جهازك']],
  },
}

for (const [slug, L] of Object.entries(PAGES)) {
  if (process.env.ONLY_SLUG && process.env.ONLY_SLUG !== slug) continue
  for (const [lang, [title, highlights]] of Object.entries(L)) {
    const res = await fetch(`${BASE}/api/hero-image`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, title, highlights, footer: 'PromptQuorum Guide' }),
    })
    if (!res.ok) throw new Error(`${slug} ${lang}: HTTP ${res.status} ${await res.text()}`)
    const file = path.join(OUT, `${slug}-hero-${lang}.webp`)
    const info = await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675).webp({ quality: 80, effort: 5 }).toFile(file)
    console.log(`${slug}-hero-${lang}.webp ${Math.round(info.size / 1024)} KB`)
  }
}
