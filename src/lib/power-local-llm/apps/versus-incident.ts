// Local AI App Directory — Versus Incident (VersusControl/versus-incident): self-hosted incident detection and alerting with an optional AI analyst.
// Added 2027-01-02. No maker outreach, no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: README, config/config.yaml, docs (detect mode, redaction, Kubernetes quickstart), release v1.4.39.
// Ollama is listed as a provider in the config and docs, not advertised in the README or site; the default provider is openai and AI is off by default.
// No HQ flag: no company or country stated in the README, organisation profile or site.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'versus-incident',
  name: 'Versus Incident',
  categories: ['kubernetes-cloud-native', 'autonomous-agents'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Kubernetes', 'Ollama', 'OpenAI', 'Slack', 'Microsoft Teams'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 993,
  uses: ['agent'],
  url: 'versusincident.com',
  storeLinks: {
    web: 'https://versusincident.com',
    github: 'https://github.com/VersusControl/versus-incident',
  },
  installEffort: 'one-command',
  installEvidence: 'Kubernetes quickstart: one kubectl apply or one helm install from oci://ghcr.io/versuscontrol/charts/versus-incident; checked 2027-01-02 (not run)',
  pqReview: {
    date: '2027-01-02',
    version: '1.4.39',
    versionSourceUrl: 'https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39',
  },
  compare: {
    localLlm: true,
    ollama: true,
  },
  verdict: 'Best for small operations teams that want self-hosted alert routing and log-pattern detection and can choose their own model; metrics and traces are Enterprise, and PromptQuorum has not tested it.',
  smallestLlm: {
    basis: 'not-stated',
    externalServers: ['Ollama'],
    sourceUrl: 'https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml',
    readDate: '2027-01-02',
  },
  lastUpstreamUpdate: '2026-12-27',
  lastUpstreamUpdateSource: 'https://github.com/VersusControl/versus-incident/commits/main',
  addedDate: '2027-01-02',
  status: 'listed',
  reviewSlug: 'versus-incident-review',
  lastVerifiedDate: '2027-01-02',
  tagline: {
    en: 'Self-hosted agent that watches logs and Kubernetes, routes alerts and can analyse them with a model you choose',
    de: 'Selbst gehosteter Agent, der Logs und Kubernetes beobachtet, Alarme verteilt und mit wählbarem Modell analysiert',
    fr: 'Agent auto-hébergé qui surveille logs et Kubernetes, achemine les alertes et les analyse avec le modèle choisi',
    es: 'Agente autoalojado que vigila logs y Kubernetes, envía alertas y las analiza con el modelo que elijas',
    pt: 'Agente auto-hospedado que observa logs e Kubernetes, envia alertas e os analisa com o modelo que você escolher',
    ja: 'ログとKubernetesを監視してアラートを届け、選んだモデルで分析できる自己ホスト型エージェント',
    zh: '自托管智能体：监看日志与 Kubernetes、推送告警，并可用所选模型分析',
    ar: 'وكيل ذاتي الاستضافة يراقب السجلات وKubernetes ويوزّع التنبيهات ويحللها بالنموذج الذي تختاره',
    ko: '로그와 Kubernetes를 감시해 알림을 보내고 선택한 모델로 분석하는 셀프 호스팅 에이전트',
  },
}
