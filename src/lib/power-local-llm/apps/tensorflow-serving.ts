// Local AI App Directory — TensorFlow Serving (layer: model server)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: tensorflow.org/tfx/guide/serving, github.com/tensorflow/serving (README, g3doc, main.cc, release 2.22.0, issue 1948).
// HQ: policies.google.com/terms (linked from the tensorflow.org footer) names Google LLC, Mountain View, California, USA.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tensorflow-serving',
  name: 'TensorFlow Serving',
  categories: ['inference-engines', 'kubernetes-cloud-native'],
  interfaces: ['cli', 'library'],
  locality: 'local',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['TensorFlow', 'Docker', 'Kubernetes', 'Prometheus'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 6368,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'tensorflow.org/tfx/guide/serving',
  storeLinks: { web: 'https://www.tensorflow.org/tfx/guide/serving', github: 'https://github.com/tensorflow/serving' },
  installEffort: 'one-command',
  installEvidence: 'README and g3doc/docker.md: docker pull tensorflow/serving, then one docker run command (recommended route); APT packages for amd64; checked 2026-12-25',
  tagline: {
    en: 'Model server that puts trained TensorFlow models behind gRPC and REST; gRPC is unencrypted unless you configure SSL',
    de: 'Modellserver, der trainierte TensorFlow-Modelle über gRPC und REST bereitstellt; gRPC ist ohne SSL-Konfiguration unverschlüsselt',
    fr: 'Serveur de modèles qui expose des modèles TensorFlow en gRPC et REST ; gRPC n’est pas chiffré sans configuration SSL',
    ja: '学習済みTensorFlowモデルをgRPCとRESTで配信するサーバー。SSLを設定しないとgRPCは非暗号化です',
    zh: '通过 gRPC 和 REST 提供 TensorFlow 模型的服务器；不配置 SSL 时 gRPC 不加密',
    es: 'Servidor de modelos que expone modelos TensorFlow por gRPC y REST; gRPC va sin cifrar si no configuras SSL',
    pt: 'Servidor de modelos que expõe modelos TensorFlow via gRPC e REST; o gRPC fica sem criptografia sem SSL configurado',
    ar: 'خادم نماذج يقدّم نماذج TensorFlow عبر gRPC وREST، ويبقى gRPC غير مشفَّر ما لم تضبط SSL',
    ko: '학습된 TensorFlow 모델을 gRPC와 REST로 제공하는 서버. SSL을 설정하지 않으면 gRPC는 암호화되지 않습니다',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://policies.google.com/terms',
  reviewSlug: 'tensorflow-serving-review',
  pqReview: { date: '2026-12-25', version: '2.22.0', versionSourceUrl: 'https://github.com/tensorflow/serving/releases/tag/2.22.0' },
  compare: { nvidiaGpu: true, cpuInference: true },
  verdict: 'Best for teams that already export TensorFlow SavedModels and want versioned serving with batching; limited by unencrypted gRPC unless SSL or ALTS is configured, and no chat interface.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // latest commit on master; release 2.22.0 is 2026-12-16
  lastUpstreamUpdateSource: 'https://github.com/tensorflow/serving/commits/master',
}
