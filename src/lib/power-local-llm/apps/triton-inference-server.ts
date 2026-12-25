// Local AI App Directory — Triton Inference Server (layer: model serving on NVIDIA GPUs and CPUs)
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts read 2026-12-25: developer.nvidia.com/dynamo-triton, README, quickstart, secure deployment guide, releases 2.70.0 (Windows
// removed) and 2.76.0 (2026-12-22), GitHub API. Last release 2026-12-22 -> NOT stale.
// HQ: NVIDIA privacy policy (data controller NVIDIA, data stored in the United States).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'triton-inference-server',
  name: 'Triton Inference Server',
  categories: ['inference-engines'],
  interfaces: ['cli', 'library'],
  exposesApi: true,
  locality: 'local', // runs on the operator's own servers
  platforms: ['linux', 'selfhosted'],
  worksWith: ['TensorRT', 'PyTorch', 'ONNX', 'OpenVINO', 'Docker'],
  engine: 'builtin',
  license: 'BSD-3-Clause',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 11226,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'developer.nvidia.com/dynamo-triton',
  storeLinks: {
    web: 'https://developer.nvidia.com/dynamo-triton',
    github: 'https://github.com/triton-inference-server/server',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://www.nvidia.com/en-us/about-nvidia/privacy-policy/',
  installEffort: 'one-command',
  installEvidence: 'Triton quickstart: NVIDIA container image nvcr.io/nvidia/tritonserver run with a docker command (needs a model repository); checked 2026-12-25',
  tagline: {
    en: 'Open source model server from NVIDIA for TensorRT, PyTorch, ONNX and more, over HTTP and gRPC on Linux GPUs or CPUs',
    de: 'Open-Source-Modellserver von NVIDIA für TensorRT, PyTorch, ONNX und mehr, per HTTP und gRPC auf Linux mit GPU oder CPU',
    fr: 'Serveur de modèles open source de NVIDIA pour TensorRT, PyTorch, ONNX et autres, en HTTP et gRPC sous Linux, GPU ou CPU',
    ja: 'TensorRT、PyTorch、ONNXなどをLinuxのGPUやCPUでHTTP・gRPC配信するNVIDIAのオープンソースサーバー',
    zh: 'NVIDIA 开源模型服务器，在 Linux 的 GPU 或 CPU 上通过 HTTP 和 gRPC 服务 TensorRT、PyTorch、ONNX 等模型',
    es: 'Servidor de modelos de código abierto de NVIDIA para TensorRT, PyTorch, ONNX y más, por HTTP y gRPC en Linux con GPU o CPU',
    pt: 'Servidor de modelos de código aberto da NVIDIA para TensorRT, PyTorch, ONNX e outros, por HTTP e gRPC no Linux com GPU ou CPU',
    ar: 'خادم نماذج مفتوح المصدر من NVIDIA لنماذج TensorRT وPyTorch وONNX وغيرها عبر HTTP وgRPC على Linux بمعالج رسومي أو مركزي',
    ko: 'TensorRT, PyTorch, ONNX 등을 Linux GPU·CPU에서 HTTP와 gRPC로 서빙하는 NVIDIA의 오픈소스 모델 서버',
  },
  reviewSlug: 'triton-inference-server-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.76.0',
    versionSourceUrl: 'https://github.com/triton-inference-server/server/releases/tag/v2.76.0',
  },
  compare: {
    nvidiaGpu: true,
    cpuInference: true,
  },
  verdict: 'Best for Linux teams serving mixed model types behind their own gateway; current releases have no Windows server, and the server is not meant to be exposed to untrusted networks.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/triton-inference-server/server/releases/latest',
}
