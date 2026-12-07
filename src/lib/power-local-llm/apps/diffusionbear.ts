// Local AI App Directory — DiffusionBear (layer: image)
// Added 2026-12-07 at the owner's request. Maker: "Ouinche" (GitHub OuincheWinch), an independent developer.
// Facts verified 2026-12-07 against www.diffusionbear.com (home, /about, /licenses), the GitHub API for OuincheWinch/DiffusionBear
// (MIT, 34 stars, created 2026-09-21, not archived, last push 2026-12-06) and the GitHub releases feed (v0.5.3, 2026-12-04; v0.5.2, 2026-11-30).
// The project started as "MLX-Diffusion" and was renamed DiffusionBear in October 2026 (maker's blog, 2026-10-11).
// NOT the same product as DiffusionBee (diffusionbee-review): the about page says it is an homage, not a fork and not affiliated.
// Locality = local: the site says generation is offline after the model download, no account, no telemetry (maker's own claim; no network capture by PromptQuorum).
// Benchmarks on the site are the maker's own single-run figures. Not hands-on tested by PromptQuorum.
// HQ country: NOT set. The site, about page and the maker's blog name no country or company address (owner rule 2026-11-18: leave unset when not clear).
// Last upstream update: 2026-12-04 (GitHub release v0.5.3). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'diffusionbear',
  name: 'DiffusionBear',
  categories: ['image-generation'],
  interfaces: ['desktop'],
  locality: 'local', // site: offline after the model download, weights run on the Mac via MLX, no account, no telemetry (maker's claim)
  platforms: ['mac'], // Apple silicon only (M1 or later), macOS 26.2+; no Intel, Windows or Linux build
  worksWith: null,
  engine: 'builtin', // ships its own MLX engines and downloads model weights itself (Hugging Face / Civitai)
  license: 'MIT', // app code; the model weights carry their own licences (several are non-commercial), see www.diffusionbear.com/licenses
  price: 'free',
  hardware: { ramGb: 16, vramGb: null, cpuOnly: false, variesByModel: true }, // site: "16 GB recommended", unified memory, 869 MB app, weights download on first run
  stars: 34, // GitHub API, read 2026-12-07
  addedDate: '2026-12-07',
  status: 'listed',
  uses: ['image'],
  url: 'www.diffusionbear.com',
  storeLinks: {
    github: 'https://github.com/OuincheWinch/DiffusionBear',
    web: 'https://www.diffusionbear.com',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.5.3 (2026-12-04) ships DiffusionBear-0.5.3-arm64.dmg (323.6 MB per the site) and a .zip; the app is ad-hoc signed, so the first launch needs the one-line Terminal command xattr -cr /Applications/DiffusionBear.app (www.diffusionbear.com, read 2026-12-07); model weights download on first run',
  tagline: {
    en: 'Free, open-source (MIT) image studio for Apple silicon Macs that runs FLUX, Qwen-Image, Z-Image and SDXL models on MLX, offline after the model download',
    de: 'Kostenloses Open-Source-Bildstudio (MIT) für Macs mit Apple Silicon, das FLUX-, Qwen-Image-, Z-Image- und SDXL-Modelle auf MLX ausführt, nach dem Modell-Download offline',
    fr: 'Studio d’images libre et gratuit (MIT) pour Mac Apple Silicon, qui exécute les modèles FLUX, Qwen-Image, Z-Image et SDXL sur MLX, hors ligne après le téléchargement du modèle',
    ja: 'FLUX、Qwen-Image、Z-Image、SDXLの各モデルをMLXで動かす、Apple Silicon Mac向けの無料オープンソース（MIT）画像スタジオ。モデルのダウンロード後はオフラインで動作',
    zh: '面向 Apple Silicon Mac 的免费开源（MIT）图像工作室，基于 MLX 运行 FLUX、Qwen-Image、Z-Image 和 SDXL 模型，模型下载后可离线使用',
    es: 'Estudio de imágenes gratuito y de código abierto (MIT) para Mac con Apple Silicon que ejecuta modelos FLUX, Qwen-Image, Z-Image y SDXL en MLX, sin conexión tras descargar el modelo',
    pt: 'Estúdio de imagens gratuito e de código aberto (MIT) para Macs com Apple Silicon que executa modelos FLUX, Qwen-Image, Z-Image e SDXL no MLX, offline após o download do modelo',
    ar: 'استوديو صور مجاني ومفتوح المصدر (MIT) لأجهزة Mac بمعالج Apple Silicon يشغّل نماذج FLUX وQwen-Image وZ-Image وSDXL على MLX، ويعمل دون اتصال بعد تنزيل النموذج',
    ko: 'FLUX, Qwen-Image, Z-Image, SDXL 모델을 MLX로 실행하는 Apple 실리콘 Mac용 무료 오픈소스(MIT) 이미지 스튜디오로, 모델 다운로드 후에는 오프라인으로 동작합니다',
  },
  // Comparison attributes (image-video-generation segment) from www.diffusionbear.com, verified 2026-12-07: masked inpainting/edit (FIBO 2.0 Edit Turbo, FLUX.2 masked fill),
  // a local REST API (FastAPI on 127.0.0.1:8001). Video generation, a node editor and extensions are not stated, so those keys are omitted (never false).
  // Low-VRAM mode is not claimed as a named mode: the site describes loading one model stage at a time for 16 GB Macs, so that key is omitted too.
  compare: { inpainting: true, apiServer: true },
  reviewSlug: 'diffusionbear-review',
  pqReview: {
    date: '2026-12-07',
    version: '0.5.3',
    versionSourceUrl: 'https://github.com/OuincheWinch/DiffusionBear/releases',
  },
  verdict: 'Best for Apple silicon Mac owners with 16 GB or more who want a free, MIT-licensed local image studio with many current models, reference editing and a local API; limited by macOS 26.2+, an app only weeks old with 34 GitHub stars, an ad-hoc-signed build that needs a Terminal command on first launch, several non-commercial model licences, and speed and no-telemetry claims PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-07',
  lastUpstreamUpdate: '2026-12-04', // GitHub release v0.5.3 published 2026-12-04 (releases feed, read 2026-12-07)
  lastUpstreamUpdateSource: 'https://github.com/OuincheWinch/DiffusionBear/releases',
}
