// Local AI App Directory — Neural Amp Modeler (layer: audio; free open-source neural guitar amp and pedal modeling plugin)
// Added 2026-12-25 (not hands-on tested). Review: neural-amp-modeler-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: neuralampmodeler.com (home, gateway, users, A2 and Gateway v1.1 posts), sdatkinson/NeuralAmpModelerPlugin
// (README, release v0.8.2), sdatkinson/neural-amp-modeler. No privacy policy, terms or impressum found -> no HQ flag.
// Gateway (website installer, hosted on Google Drive) is a fork of the plugin; no public Gateway repository found.
// Last upstream update: 2026-12-11 (Gateway 1.1.2; plugin v0.8.2 on 2026-12-10) -> NOT stale.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'neural-amp-modeler',
  name: 'Neural Amp Modeler',
  categories: ['music-audio'],
  interfaces: ['desktop', 'plugin'],
  locality: 'local', // models run inside the plugin on the computer
  platforms: ['mac', 'win'],
  worksWith: ['VST3', 'AudioUnit'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // no GPU needed to play models; no RAM figure published
  stars: 3135, // GitHub API (plugin repository), 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'neuralampmodeler.com',
  storeLinks: { web: 'https://www.neuralampmodeler.com', github: 'https://github.com/sdatkinson/NeuralAmpModelerPlugin' },
  installEffort: 'installer',
  installEvidence: 'neuralampmodeler.com/gateway: Windows and macOS installer links (Gateway 1.1.2 on Google Drive); plugin release v0.8.2 assets NeuralAmpModeler-v0.8.2-mac.dmg and -win.zip. Checked 2026-12-25.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, dawPlugin: true },
  lastUpstreamUpdate: '2026-12-11',
  lastUpstreamUpdateSource: 'https://www.neuralampmodeler.com/post/gateway-v1-1-is-released',
  pqReview: { date: '2026-12-25', version: '0.8.2', versionSourceUrl: 'https://github.com/sdatkinson/NeuralAmpModelerPlugin/releases/tag/v0.8.2' },
  tagline: {
    en: 'Free open-source neural modeling of guitar amps and pedals, played in a plugin on Windows and macOS',
    de: 'Kostenlose Open-Source-Nachbildung von Gitarrenverstärkern und Pedalen mit neuronalen Netzen, als Plugin für Windows und macOS',
    fr: 'Simulation neuronale libre et gratuite d’amplis et de pédales de guitare, en plugin pour Windows et macOS',
    es: 'Modelado neuronal gratuito y abierto de amplificadores y pedales de guitarra, en un plugin para Windows y macOS',
    pt: 'Modelagem neural gratuita e aberta de amplificadores e pedais de guitarra, em plugin para Windows e macOS',
    ja: 'ギターアンプやペダルをニューラルネットで再現する無料のオープンソースプラグイン（Windows・macOS）',
    zh: '免费开源的神经网络吉他音箱与效果器模拟插件，支持 Windows 和 macOS',
    ar: 'محاكاة عصبية مجانية ومفتوحة المصدر لمضخمات الغيتار ودواساته في إضافة لنظامي Windows وmacOS',
    ko: '기타 앰프와 페달을 신경망으로 재현하는 무료 오픈소스 플러그인(Windows, macOS)',
  },
  reviewSlug: 'neural-amp-modeler-review',
  verdict: 'Best for guitarists and bassists who want free neural amp models in a DAW or standalone app; limited by two separate installers, no published source found for the website build, no privacy policy and no official Linux plugin.',
  lastVerifiedDate: '2026-12-25',
}
