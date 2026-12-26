// Local AI App Directory: Kokon by Gabriele Lozupone (layer: desktop, local AI photo editor on stable-diffusion.cpp)
// Added 2026-12-25. Facts read 2026-12-25 from kokon.app (home, requirements, FAQ), the raw README of github.com/GabrieleLozupone/kokon
// (AGPL-3.0 code, requirements, privacy, FAQ, licence) and GitHub Releases (v0.14.0 published 2026-12-21).
// Editing, gallery, MCP server and API talk to 127.0.0.1 only; network use is setup downloads (GitHub engine, Hugging Face models) and an optional daily
// update check. Default model Qwen-Image 2.1 Turbo is under the Qwen Research License (research and evaluation only, no commercial use of images).
// No prices (free). HQ not stated (no privacy policy page or imprint, maker named only as an individual) so no flag. No hands-on testing by PromptQuorum.
// No compare block: kokon is not listed in the photo-editing segment `tools` in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kokon',
  name: 'Kokon',
  categories: ['editing-upscaling', 'image-generation'],
  interfaces: ['desktop', 'web'],
  locality: 'local', // README: only setup downloads and an optional update check go online; editing, gallery, MCP and API use 127.0.0.1
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Qwen-Image', 'stable-diffusion.cpp', 'MCP'],
  engine: 'builtin', // bundles stable-diffusion.cpp (and its own Mac engine) and downloads Qwen-Image 2.1 Turbo
  license: 'AGPL-3.0', // code only; default model Qwen Research License (non-commercial)
  price: 'free',
  hardware: { ramGb: 16, vramGb: 12, cpuOnly: false }, // README: 16 GB RAM, 12 GB VRAM class (6-8 GB beta), Apple Silicon 16 GB unified memory (beta)
  stars: 579, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'kokon.app',
  storeLinks: {
    github: 'https://github.com/GabrieleLozupone/kokon',
    web: 'https://kokon.app',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases v0.14.0 (2026-12-21) carries Kokon_0.14.0_x64-setup.exe, Kokon_0.14.0_aarch64.dmg, Kokon_0.14.0_amd64.deb and Kokon-0.14.0-1.x86_64.rpm; the README says about 12 GB of models download on first run and the Mac build is not notarized',
  tagline: {
    en: 'Free open-source local AI photo editor: brush an area, describe the change, and Qwen-Image edits it on your own GPU; images from the default model are non-commercial',
    de: 'Kostenloser, quelloffener lokaler KI-Fotoeditor: Bereich ausmalen, Änderung beschreiben, Qwen-Image bearbeitet auf Ihrer eigenen Grafikkarte; Bilder des Standardmodells nur nicht-kommerziell',
    fr: "Retouche photo IA locale, gratuite et open source : pinceautez une zone, décrivez le changement, Qwen-Image la modifie sur votre propre carte graphique ; images du modèle par défaut non commerciales",
    ja: '無料のオープンソースのローカルAI写真編集アプリ。範囲を塗って変更を文章で指示すると、自分のGPUでQwen-Imageが編集します。標準モデルの画像は非商用のみ',
    zh: '免费开源的本地AI修图应用：涂出区域、描述修改，Qwen-Image 在你自己的显卡上完成编辑；默认模型生成的图片仅限非商业使用',
    es: 'Editor de fotos con IA local, gratuito y de código abierto: pinta una zona, describe el cambio y Qwen-Image la edita en tu propia GPU; imágenes del modelo por defecto solo no comerciales',
    pt: 'Editor de fotos com IA local, gratuito e de código aberto: pinte uma área, descreva a mudança e o Qwen-Image edita na sua própria GPU; imagens do modelo padrão só não comerciais',
    ar: 'محرر صور مجاني ومفتوح المصدر بالذكاء الاصطناعي المحلي: تطلي منطقة وتصف التغيير فيحرّرها Qwen-Image على بطاقتك الرسومية؛ صور النموذج الافتراضي غير تجارية فقط',
    ko: '무료 오픈소스 로컬 AI 사진 편집기로, 영역을 칠하고 변경을 설명하면 내 GPU에서 Qwen-Image가 편집합니다. 기본 모델의 이미지는 비상업용만 가능',
  },
  reviewSlug: 'kokon-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.14.0',
    versionSourceUrl: 'https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0',
  },
  verdict: 'Best for people with a 12 GB NVIDIA card or a 16 GB Apple Silicon Mac who want free private photo edits and can work within a non-commercial image licence; limited by the Qwen Research License on the default model, beta Mac and Linux builds, about 12 GB of first-run downloads, and quality PromptQuorum could not check.',
  compare: { upscaling: true, objectRemoval: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21', // GitHub Release v0.14.0 published 2026-12-21T18:53Z
  lastUpstreamUpdateSource: 'https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0',
}
