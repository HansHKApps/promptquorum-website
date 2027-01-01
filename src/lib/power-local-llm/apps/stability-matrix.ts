// Local AI App Directory — Stability Matrix (layer: one-click installers + image generation; desktop package manager and launcher for local Stable Diffusion UIs with a built-in Inference UI)
// Added 2026-12-24 from the owner's request (not hands-on tested). Review: stability-matrix-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: lykos.ai (single-page app; footer and pricing strings read from its published JavaScript bundle, legal pages rendered at lykos.ai/legal/eula, /legal/privacy, /legal/terms,
// /legal/gen-ai-terms), github.com/LykosAI/StabilityMatrix (README, LICENSE AGPL-3.0, GitHub API: not archived, last push 2026-12-12, releases v2.17.0 and earlier), docs.lykos.ai/stability-matrix
// (installation, first-launch, supported-packages, hardware-support, settings, inference overview).
// Notes:
// - Stability Matrix runs no model itself: it installs, updates and launches other packages (ComfyUI, Automatic1111, Forge variants, InvokeAI, SD.Next, SwarmUI, training UIs ...) and
//   offers an Inference UI that sends a graph to a ComfyUI backend (docs: "Inference requires a compatible backend, typically the ComfyUI package installed through Stability Matrix"). engine 'external'.
// - Maker (Lykos, LLC): EULA section 17 gives "8 The Green, STE D, Dover, DE 19901, United States" and section 15 Delaware law; Terms say "a Delaware limited liability company". -> HQ US.
// - Local/cloud (maker statements, attributed in the review): EULA section 2 "installation, configuration, management, and launching of third-party software packages on your local hardware";
//   website FAQ "Only for initial installation and downloading models. Stability Matrix and its packages can be used entirely offline."; optional online features: Lykos account, membership check,
//   update check, anonymous analytics, Prompt Amplifier and other cloud features (account + internet + credits), Image Analyzer. Label: local (optional cloud extras are separate and opt-in by use).
// - Analytics: the Privacy Policy (lastUpdated 2026-11-29) says analytics are opt-in during first-time setup; the settings documentation says "enabled by default (opt-out)". Both are quoted in the
//   review as the maker's statements; the two documents differ.
// - Price: free core app (AGPL-3.0 source; pre-built binaries under the Lykos EULA, "free software"). Optional paid memberships (Supporter, Insider, Pioneer, Visionary) at lykos.ai/pricing add early
//   access builds, Accelerated Model Discovery, more cloud credits; amounts are loaded from Stripe at runtime, so no amount is typed anywhere.
// - Hardware (maker FAQ): Windows 10/11, Linux, macOS; 20 GB free disk (50 GB recommended); 12 GB+ RAM; NVIDIA 4 GB+ VRAM, AMD 4 GB+ (experimental on some packages), Apple Silicon. Docs: CPU is a (much slower) fallback.
// - Platforms from release v2.17.0 assets: StabilityMatrix-win-x64.zip, StabilityMatrix-linux-x64.zip (AppImage inside), StabilityMatrix-macos-arm64.dmg. No Intel Mac build.
// Last upstream update: 2026-12-12 (last push to main, "Merge pull request #1823 ... omnichar-package"); latest release v2.17.0 published 2026-11-24 -> NOT stale (3-month rule). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'stability-matrix',
  name: 'Stability Matrix',
  categories: ['one-click-installers', 'image-generation'],
  interfaces: ['desktop'],
  locality: 'local', // maker: installs, manages and launches packages on your own hardware, usable offline after downloads; optional Lykos account, update check, analytics and cloud features (Prompt Amplifier) go online
  platforms: ['win', 'mac', 'linux'], // Windows x64 zip, macOS Apple Silicon dmg, Linux x64 zip with AppImage (release v2.17.0); no Intel Mac build
  worksWith: ['ComfyUI', 'Automatic1111', 'Forge', 'InvokeAI', 'SD.Next', 'SwarmUI', 'Fooocus', 'CivitAI', 'Hugging Face'],
  engine: 'external', // runs no model itself; installs and launches third-party UIs, its Inference UI talks to a ComfyUI backend
  license: 'AGPL 3.0 source; pre-built binaries under the Lykos EULA', // LICENSE file (AGPL-3.0), README and EULA section 1, 2026-12-24
  price: 'free', // core app free; optional paid Lykos memberships (early access builds, cloud credits) are separate and not required, per the maker's Terms section 5
  hardware: { ramGb: 12, vramGb: 4, cpuOnly: true, variesByModel: true }, // maker FAQ: 12 GB+ RAM, NVIDIA/AMD 4 GB+ VRAM, Apple Silicon; docs: CPU is a much slower fallback; real needs depend on the package and model
  stars: 9178, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image', 'build'],
  url: 'lykos.ai',
  hqCountry: 'US',
  hqCountrySource: 'https://lykos.ai/legal/eula', // section 17 contact address (Dover, DE, United States) and section 15 governing law (State of Delaware); Terms: "a Delaware limited liability company"
  storeLinks: {
    web: 'https://lykos.ai',
    github: 'https://github.com/LykosAI/StabilityMatrix',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v2.17.1 (2026-12-26) assets: StabilityMatrix-win-x64.zip (extract, run StabilityMatrix.exe), StabilityMatrix-macos-arm64.dmg (drag to Applications), StabilityMatrix-linux-x64.zip (contains an AppImage); docs: "Official releases are portable and self-contained", no global Python or Git needed. Checked 2027-01-01.',
  compare: { desktopApp: true, modelLibrary: true, videoGeneration: true }, // desktop app (releases above); Model Browser for CivitAI and Hugging Face (README); Inference UI video tabs (release notes v2.17.0: Text to Video, Image to Video). Not stated: inpainting, local API server, headless mode, node editor of its own.
  lastUpstreamUpdate: '2026-12-26',
  lastUpstreamUpdateSource: 'https://github.com/LykosAI/StabilityMatrix/releases/tag/v2.17.1',
  pqReview: { date: '2027-01-01', version: '2.17.1', versionSourceUrl: 'https://github.com/LykosAI/StabilityMatrix/releases/tag/v2.17.1' },
  tagline: {
    en: 'Free, AGPL-3.0 desktop package manager and launcher for Windows, macOS and Linux that installs and runs local Stable Diffusion UIs such as ComfyUI and Automatic1111, with a built-in Inference UI and a CivitAI and Hugging Face model browser',
    de: 'Kostenloser Desktop-Paketmanager und Launcher unter AGPL-3.0 für Windows, macOS und Linux, der lokale Stable-Diffusion-Oberflächen wie ComfyUI und Automatic1111 installiert und startet, mit eigener Inference-Oberfläche und Modell-Browser für CivitAI und Hugging Face',
    fr: 'Gestionnaire de paquets et lanceur de bureau gratuit sous AGPL-3.0 pour Windows, macOS et Linux, qui installe et lance des interfaces Stable Diffusion locales comme ComfyUI et Automatic1111, avec une interface Inference intégrée et un navigateur de modèles CivitAI et Hugging Face',
    ja: 'ComfyUIやAutomatic1111などのローカルStable Diffusion UIをインストール・起動する、Windows・macOS・Linux対応の無料デスクトップ用パッケージマネージャー兼ランチャー（AGPL-3.0）。Inference UIとCivitAI・Hugging Faceのモデルブラウザーを内蔵',
    zh: '免费的桌面软件包管理器与启动器（AGPL-3.0），支持 Windows、macOS 和 Linux，可安装并运行 ComfyUI、Automatic1111 等本地 Stable Diffusion 界面，内置 Inference 界面以及 CivitAI 和 Hugging Face 模型浏览器',
    es: 'Gestor de paquetes y lanzador de escritorio gratuito (AGPL-3.0) para Windows, macOS y Linux que instala y ejecuta interfaces locales de Stable Diffusion como ComfyUI y Automatic1111, con una interfaz Inference integrada y un navegador de modelos de CivitAI y Hugging Face',
    pt: 'Gerenciador de pacotes e lançador de desktop gratuito (AGPL-3.0) para Windows, macOS e Linux que instala e executa interfaces locais de Stable Diffusion como ComfyUI e Automatic1111, com interface Inference integrada e navegador de modelos do CivitAI e do Hugging Face',
    ar: 'مدير حزم ومُشغِّل مجاني لسطح المكتب (AGPL-3.0) لأنظمة Windows وmacOS وLinux يثبّت ويشغّل واجهات Stable Diffusion المحلية مثل ComfyUI وAutomatic1111، مع واجهة Inference مدمجة ومتصفح نماذج لـ CivitAI وHugging Face',
    ko: 'ComfyUI, Automatic1111 같은 로컬 Stable Diffusion UI를 설치하고 실행하는 Windows·macOS·Linux용 무료 데스크톱 패키지 관리자 겸 런처(AGPL-3.0)로, Inference UI와 CivitAI·Hugging Face 모델 브라우저를 내장',
  },
  reviewSlug: 'stability-matrix-review',
  verdict: 'Best for people with an NVIDIA, AMD (Windows or Linux), Intel Arc or Apple silicon computer who want one free launcher to install, update and switch between local Stable Diffusion UIs, as the maker describes; limited by the hardware and storage those packages need, optional online features (Lykos account, analytics, cloud prompt tools) that the maker documents, third-party packages and models that carry their own licences, and speed and privacy claims PromptQuorum could not verify.',
  lastVerifiedDate: '2027-01-01',
}
