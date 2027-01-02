// Local AI App Directory — dstack (dstackai/dstack): GPU orchestration for training and model serving.
// Added 2027-01-02. No maker outreach, no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: repository README, release 0.22.14, docs (fleets, services, server deployment), dstack.ai imprint and terms.
// Free self-hosted (MPL-2.0); the hosted dstack Sky GPU marketplace is paid with prepaid credits.
// HQ DE: imprint, dstack GmbH, Munich.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dstack',
  name: 'dstack',
  categories: ['distributed-inference', 'runtimes-managers'],
  interfaces: ['cli', 'web'],
  exposesApi: true,
  locality: 'hybrid',
  platforms: ['mac', 'linux', 'win', 'selfhosted'],
  worksWith: ['vLLM', 'SGLang', 'Kubernetes', 'Slurm'],
  engine: 'external',
  license: 'MPL-2.0',
  price: 'freemium',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 2361,
  uses: ['serve', 'build'],
  url: 'dstack.ai',
  storeLinks: {
    web: 'https://dstack.ai',
    github: 'https://github.com/dstackai/dstack',
  },
  installEffort: 'one-command',
  installEvidence: 'README: uv tool install "dstack[all]" then dstack server (Linux, macOS, Windows via WSL 2); Docker image dstackai/dstack; checked 2027-01-02 (not run)',
  pqReview: {
    date: '2027-01-02',
    version: '0.22.14',
    versionSourceUrl: 'https://github.com/dstackai/dstack/releases/tag/0.22.14',
  },
  compare: {
    openaiApi: true,
    headless: true,
  },
  verdict: 'Best for teams that share several GPU machines or clouds and want one way to run jobs and model endpoints; it is infrastructure work, and PromptQuorum has not tested it.',
  smallestLlm: {
    basis: 'not-stated',
    externalServers: ['vLLM', 'SGLang'],
    sourceUrl: 'https://dstack.ai/docs/concepts/services',
    readDate: '2027-01-02',
  },
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/dstackai/dstack/commits/master',
  hqCountry: 'DE',
  hqCountrySource: 'https://dstack.ai/imprint',
  addedDate: '2027-01-02',
  status: 'listed',
  reviewSlug: 'dstack-review',
  lastVerifiedDate: '2027-01-02',
  tagline: {
    en: 'Open-source control plane that runs training jobs and model endpoints on your own GPU servers, Kubernetes or cloud',
    de: 'Open-Source-Steuerzentrale für Trainingsjobs und Modell-Endpunkte auf eigenen GPU-Servern, Kubernetes oder Cloud',
    fr: 'Plan de contrôle libre pour lancer entraînements et points d’accès de modèles sur vos serveurs GPU ou le cloud',
    es: 'Plano de control libre para lanzar entrenamientos y endpoints de modelos en tus servidores GPU o en la nube',
    pt: 'Plano de controle de código aberto para rodar treinamentos e endpoints de modelos em servidores GPU ou na nuvem',
    ja: '自社のGPUサーバーやKubernetes、クラウドで学習ジョブとモデル公開を管理するオープンソース基盤',
    zh: '开源控制平台，在自有 GPU 服务器、Kubernetes 或云上运行训练任务和模型接口',
    ar: 'منصة تحكم مفتوحة المصدر لتشغيل مهام التدريب ونقاط النماذج على خوادمك أو Kubernetes أو السحابة',
    ko: '내 GPU 서버, Kubernetes, 클라우드에서 학습 작업과 모델 엔드포인트를 운영하는 오픈 소스 관리 도구',
  },
}
