// Local AI App Directory — Tabroost: tab suspender with a Windows helper that frees browser RAM for local AI (layer: MCP servers)
// Added 2027-01-01 after an email from the maker (Ohteq) to hello@promptquorum.com. Facts read 2027-01-01 from the Chrome Web Store listing
// (version 0.1.7, updated 2026-12-20) and ohteq.com (tabroost, tabroost/ai-tools, privacy updated 2026-12-15, terms updated 2026-11-25). No hands-on test.
// HQ GB: privacy, terms and the store listing name MSELIM LTD, 128 City Road, London (company 16637465, England and Wales).
// Locality local: unloading runs in the browser; a random trial ID (helper) and weekly licence checks (paid) go to the maker.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tabroost',
  name: 'Tabroost',
  categories: ['mcp-servers-skills'],
  interfaces: ['plugin', 'desktop'],
  locality: 'local',
  platforms: ['win', 'mac', 'linux'], // extension; the helper (AI mode, MCP) is Windows only. ChromeOS also named by the maker
  worksWith: ['MCP', 'Claude Code', 'Ollama', 'LM Studio', 'ComfyUI'],
  engine: 'external', // no AI model included
  license: 'Proprietary', // no source repository or open-source licence found 2027-01-01
  price: 'freemium', // free unloading; Pro $5/month or $50/year, Premium $10/$100, 30-day pass $15
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['agent'],
  url: 'ohteq.com/tabroost',
  storeLinks: { web: 'https://ohteq.com/tabroost/' },
  installEffort: 'installer',
  installEvidence: 'On 2027-01-01 the Chrome Web Store offered extension 0.1.7 and ohteq.com/tabroost offered Tabroost-Setup-0.7.0.exe (1.07 MB) for the optional Windows helper.',
  tagline: {
    en: 'Unloads idle browser tabs to free RAM, and on Windows does it automatically when Ollama, LM Studio or ComfyUI starts',
    de: 'Entlädt ungenutzte Browser-Tabs und gibt RAM frei, unter Windows auch automatisch beim Start von Ollama, LM Studio oder ComfyUI',
    fr: 'Décharge les onglets inactifs pour libérer de la RAM, et le fait automatiquement sous Windows au lancement d’Ollama, LM Studio ou ComfyUI',
    ja: '使っていないタブを解放してRAMを空けます。WindowsではOllama、LM Studio、ComfyUIの起動時に自動で実行します',
    zh: '卸载闲置标签页释放内存；在 Windows 上，Ollama、LM Studio 或 ComfyUI 启动时可自动执行',
    es: 'Descarga las pestañas inactivas para liberar RAM y en Windows lo hace automáticamente al arrancar Ollama, LM Studio o ComfyUI',
    pt: 'Descarrega abas ociosas para liberar RAM e, no Windows, faz isso automaticamente quando Ollama, LM Studio ou ComfyUI iniciam',
    ar: 'يفرّغ ألسنة التبويب الخاملة لتحرير الذاكرة، وعلى Windows يفعل ذلك تلقائياً عند تشغيل Ollama أو LM Studio أو ComfyUI',
    ko: '쓰지 않는 탭을 내려 RAM을 확보하며, Windows에서는 Ollama, LM Studio, ComfyUI가 시작되면 자동으로 실행합니다',
  },
  mcpSupport: true,
  reviewSlug: 'tabroost-review',
  compare: { mcpServer: true },
  pqReview: { date: '2027-01-01', version: '0.1.7', versionSourceUrl: 'https://chromewebstore.google.com/detail/agpdfekmcnjhpbeoojalackglhikbeko' },
  verdict: 'Best for Windows users who run local models with many browser tabs open and want the browser to hand RAM back first; limited by a Windows-only helper, paid trimming, no freeing of GPU memory and no published source code, and not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  hqCountry: 'GB',
  hqCountrySource: 'https://ohteq.com/privacy/',
  lastUpstreamUpdate: '2026-12-20', // Chrome Web Store "Updated" date of extension 0.1.7
  lastUpstreamUpdateSource: 'https://chromewebstore.google.com/detail/agpdfekmcnjhpbeoojalackglhikbeko',
}
