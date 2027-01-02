// Local AI App Directory — vLLM-Omni (layer: multimodal model serving on top of vLLM)
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts read 2026-12-25: docs.vllm.ai/projects/vllm-omni (quickstart, GPU installation, serving), README, release v0.34.0 (2026-11-22); version re-checked 2027-01-01 against release v0.36.0 (2026-12-31),
// vLLM usage-stats docs, GitHub API. Last substantive commit on main 2026-12-25 -> NOT stale. No HQ flag: no privacy policy or impressum found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vllm-omni',
  name: 'vLLM-Omni',
  categories: ['inference-engines'],
  interfaces: ['cli', 'library'],
  exposesApi: true,
  locality: 'local', // runs on the operator's GPUs; the underlying vLLM sends anonymous usage data by default unless disabled
  platforms: ['linux', 'selfhosted'],
  worksWith: ['vLLM', 'Hugging Face', 'Docker'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 8579,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'docs.vllm.ai/projects/vllm-omni',
  storeLinks: {
    web: 'https://docs.vllm.ai/projects/vllm-omni/en/latest/',
    github: 'https://github.com/vllm-project/vllm-omni',
  },
  installEffort: 'one-command',
  installEvidence: 'vLLM-Omni GPU installation page: official Docker image vllm/vllm-omni run with one docker command, or uv pip install after vllm (Linux); checked 2026-12-25',
  tagline: {
    en: 'Open source framework that extends vLLM to serve image, audio, video and omni models on your own Linux GPU servers',
    de: 'Open-Source-Framework, das vLLM um Bild-, Audio-, Video- und Omni-Modelle auf eigenen Linux-GPU-Servern erweitert',
    fr: 'Framework open source qui étend vLLM aux modèles image, audio, vidéo et omni sur vos serveurs GPU Linux',
    ja: 'vLLMを拡張し、画像・音声・動画・オムニモデルを自分のLinux GPUサーバーで配信するオープンソース基盤',
    zh: '扩展 vLLM、在自有 Linux GPU 服务器上提供图像、音频、视频和全模态模型服务的开源框架',
    es: 'Framework de código abierto que amplía vLLM para servir modelos de imagen, audio, vídeo y omni en tus servidores Linux con GPU',
    pt: 'Framework de código aberto que estende o vLLM para servir modelos de imagem, áudio, vídeo e omni nos seus servidores Linux com GPU',
    ar: 'إطار مفتوح المصدر يوسّع vLLM لخدمة نماذج الصورة والصوت والفيديو والنماذج الشاملة على خوادم Linux لديك',
    ko: 'vLLM을 확장해 자체 Linux GPU 서버에서 이미지·음성·영상·옴니 모델을 서빙하는 오픈소스 프레임워크',
  },
  reviewSlug: 'vllm-omni-review',
  pqReview: {
    date: '2027-01-01',
    version: '0.36.0',
    versionSourceUrl: 'https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0',
  },
  compare: { openaiApi: true, nvidiaGpu: true, amdGpu: true, distributed: true, },
  verdict: 'Best for teams already running vLLM who now need speech, image or video models; limited to Linux, to matching vLLM versions and to large GPU memory for bigger models.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0',
}
