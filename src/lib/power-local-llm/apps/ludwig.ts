// Local AI App Directory — Ludwig (declarative deep-learning and LLM fine-tuning framework, Linux Foundation AI & Data)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: github.com/ludwig-ai/ludwig (README, release v0.18.5, config_generation.py), ludwig.ai docs. HQ unset: no privacy policy or impressum states one.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ludwig',
  name: 'Ludwig',
  categories: ['fine-tuning-lora'],
  interfaces: ['cli', 'library'],
  locality: 'local',
  platforms: ['linux', 'mac', 'selfhosted'],
  worksWith: null,
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 11795,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'ludwig.ai',
  storeLinks: { web: 'https://ludwig.ai', github: 'https://github.com/ludwig-ai/ludwig' },
  installEffort: 'one-command',
  installEvidence: 'README and ludwig.ai installation page: pip install ludwig (Python 3.12+) or prebuilt Docker images; checked 2026-12-25',
  tagline: {
    en: "Train and fine-tune LLMs and other neural networks from one YAML file; its config generator calls a cloud model",
    de: "LLMs und andere neuronale Netze aus einer YAML-Datei trainieren; der Konfigurationsgenerator ruft ein Cloud-Modell auf",
    fr: "Entraînez et affinez des LLM et d’autres réseaux depuis un fichier YAML ; le générateur de configuration appelle un modèle en ligne",
    ja: "1つのYAMLファイルでLLMなどを学習・微調整。設定生成機能はクラウドのモデルを呼び出します",
    zh: "用一个 YAML 文件训练和微调大模型及其他神经网络；配置生成功能会调用云端模型",
    es: "Entrena y ajusta LLM y otras redes desde un archivo YAML; su generador de configuración llama a un modelo en la nube",
    pt: "Treine e ajuste LLMs e outras redes a partir de um arquivo YAML; o gerador de configuração chama um modelo na nuvem",
    ar: "درّب النماذج اللغوية وغيرها واضبطها من ملف YAML واحد، ومولّد الإعدادات فيه يستدعي نموذجاً سحابياً",
    ko: "YAML 파일 하나로 LLM과 다른 신경망을 학습·파인튜닝. 설정 생성 기능은 클라우드 모델을 호출합니다",
  },
  reviewSlug: 'ludwig-review',
  pqReview: { date: '2026-12-25', version: 'v0.18.5', versionSourceUrl: 'https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5' },
  compare: { loraQlora: true, multiGpu: true, lowVram: true },
  verdict: 'Best for developers who prefer a YAML file to training code and have a suitable GPU; limited by fast-moving releases, experimental Apple Metal support and a generate_config command that calls a cloud model.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5',
}
