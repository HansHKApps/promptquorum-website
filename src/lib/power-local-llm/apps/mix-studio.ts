// Local AI App Directory — Mix Studio (Black Mixture, Atlanta-area P.O. Box on contact page, no country named) (layer: local web interface that builds ComfyUI graphs for image, edit and video jobs)
// Added 2026-12-25 in intake round b22 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: github.com/BlackMixture/Mix-Studio (README, docs/installation-and-operations.md, CHANGELOG, GitHub API repo + release v1.3.1 + assets),
// blackmixture.com (home, /ai-tools, /contact-us), blackmixture.github.io/Mix-Studio (download page).
// Notes:
// - Website judgment call: blackmixture.com home is a course sales page without Mix Studio; /ai-tools has a Mix Studio section linking to the github.io download page;
//   the repo homepage field is blackmixture.com. Stars are 312, so github.io alone would not count. Used url 'blackmixture.com/ai-tools'; only storeLinks.github set (web would need the same host).
// - License: GPL-3.0 (GitHub API spdx). Free. The paid Windows Standalone beta (Patreon, unsigned) is a separate edition, not reviewed.
// - locality 'local': Node.js server on the user's machine; remote prompt providers (OpenAI, Gemini) are optional and documented in the install guide.
// - engine 'external': needs a working ComfyUI.
// - Install: Windows install_MixStudio.bat is one command (installs Git and Node via winget); macOS and Linux need a source ComfyUI environment first, so installOn is win only.
// - HQ country: NOT set. No privacy policy, terms or imprint page; contact page lists a P.O. Box in Atlanta, Georgia and "Black Mixture Agency LLC" but names no country.
// - Stars: GitHub API 312 on 2026-12-25 (under 5000).
// - Version 1.3.1: latest GitHub release (2026-12-25). Last upstream update 2026-12-25 → NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mix-studio',
  name: 'Mix Studio',
  categories: ['image-generation', 'video-generation'],
  interfaces: ['web'],
  locality: 'local', // Node.js server on the user's machine; remote prompt providers optional (install guide)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['ComfyUI', 'Ollama', 'LM Studio', 'vLLM', 'llama.cpp'], // README + install guide
  engine: 'external', // needs a working ComfyUI
  license: 'GPL 3.0', // GitHub API spdx
  price: 'free', // README; paid Standalone beta is a separate edition
  hardware: { ramGb: null, vramGb: 16, cpuOnly: null, variesByModel: true }, // install guide: 16 GB recommended for images, 4 GB lowest guided tier
  stars: 312, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'blackmixture.com/ai-tools',
  storeLinks: {
    github: 'https://github.com/BlackMixture/Mix-Studio',
  },
  installEffort: 'one-command',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-25: on Windows the release asset install_MixStudio.bat installs Git and Node.js through winget and starts Mix Studio at http://127.0.0.1:3300/; macOS (install_MixStudio.command) and Linux (git clone, ./start-mixstudio.sh) need Git, Node.js 22 or newer and a source ComfyUI environment first, and every platform is a Git checkout rather than a packaged app. A working ComfyUI is required. Installers not run.',
  tagline: {
    en: 'Free, GPL-3.0 local web interface that turns simple image, edit, video and upscale controls into ComfyUI graphs; needs Git, Node.js 22 and a working ComfyUI, and is usable from a phone on the same network.',
    de: 'Kostenlose lokale Weboberfläche unter GPL-3.0, die einfache Bild-, Bearbeitungs-, Video- und Upscale-Steuerung in ComfyUI-Graphen umsetzt; braucht Git, Node.js 22 und ein laufendes ComfyUI und lässt sich im selben Netzwerk vom Handy nutzen.',
    fr: 'Interface web locale gratuite sous GPL-3.0 qui transforme des commandes simples d\'image, d\'édition, de vidéo et d\'upscale en graphes ComfyUI ; exige Git, Node.js 22 et un ComfyUI fonctionnel, utilisable depuis un téléphone sur le même réseau.',
    ja: 'シンプルな画像・編集・動画・アップスケール操作をComfyUIグラフに変換する、無料のGPL-3.0ローカルWebインターフェース。Git、Node.js 22、動作するComfyUIが必要で、同じネットワーク上のスマートフォンからも使えます。',
    zh: '免费的 GPL-3.0 本地网页界面，把简单的图像、编辑、视频和放大控件转换成 ComfyUI 图；需要 Git、Node.js 22 和可用的 ComfyUI，同一网络下可用手机访问。',
    es: 'Interfaz web local gratuita bajo GPL-3.0 que convierte controles sencillos de imagen, edición, vídeo y ampliación en grafos de ComfyUI; necesita Git, Node.js 22 y un ComfyUI en marcha, y se puede usar desde el móvil en la misma red.',
    pt: 'Interface web local gratuita sob GPL-3.0 que transforma controles simples de imagem, edição, vídeo e ampliação em grafos do ComfyUI; exige Git, Node.js 22 e um ComfyUI funcionando, e pode ser usada do celular na mesma rede.',
    ar: 'واجهة ويب محلية مجانية بترخيص GPL-3.0 تحوّل عناصر تحكم بسيطة للصور والتحرير والفيديو والتكبير إلى رسوم ComfyUI؛ تحتاج إلى Git وNode.js 22 وComfyUI يعمل، ويمكن استخدامها من الهاتف على الشبكة نفسها.',
    ko: '간단한 이미지·편집·비디오·업스케일 조작을 ComfyUI 그래프로 바꿔 주는 무료 GPL-3.0 로컬 웹 인터페이스로, Git, Node.js 22, 작동하는 ComfyUI가 필요하며 같은 네트워크의 휴대폰에서도 쓸 수 있습니다.',
  },
  reviewSlug: 'mix-studio-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.3.1',
    versionSourceUrl: 'https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1',
  },
  verdict: 'Best for people who already run ComfyUI on a strong NVIDIA GPU and want simpler, phone-friendly controls; it needs Git, Node.js 22 and a working ComfyUI, installs as a Git checkout, can send prompts to remote providers if you pick one, stores saved API keys as plain text, and PromptQuorum has not tested it.',
  compare: { inpainting: true, videoGeneration: true, lowVram: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // GitHub API 2026-12-25: release v1.3.1
  lastUpstreamUpdateSource: 'https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1',
}
