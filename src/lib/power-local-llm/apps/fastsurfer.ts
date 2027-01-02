// Local AI App Directory — FastSurfer by Deep-MI (layer: research pipeline for structural brain MRI)
// Added 2027-01-02 (app intake). No maker outreach, no founder badge. No hands-on test.
// Research software: the project says it is not for clinical decision support. Make no medical claims.
// Facts read 2027-01-02 from deep-mi.org and github.com/deep-mi/FastSurfer (README, macOS guide, release 2.6.1, commits).
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fastsurfer',
  name: 'FastSurfer',
  categories: ['science-research'],
  interfaces: ['cli'],
  locality: 'local',
  platforms: ['mac', 'linux', 'win'],
  worksWith: ['PyTorch', 'FreeSurfer', 'Docker', 'Apptainer'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true },
  stars: 652,
  uses: ['image'],
  url: 'deep-mi.org',
  storeLinks: { web: 'https://deep-mi.org/research/fastsurfer/', github: 'https://github.com/deep-mi/FastSurfer' },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'macOS guide on 2027-01-02: unsigned .pkg for Apple silicon; Linux and Windows use Docker or Apptainer images.',
  hqCountry: 'DE',
  hqCountrySource: 'https://deep-mi.org/impressum/',
  pqReview: { date: '2027-01-02', version: '2.6.1', versionSourceUrl: 'https://github.com/deep-mi/FastSurfer/releases/tag/v2.6.1' },
  verdict: 'Fits MRI research groups who want FreeSurfer-compatible results on their own hardware; research use only, not for clinical decisions, and PromptQuorum has not tested it.',
  compare: { gpuAccel: true, pretrained: true },
  smallestLlm: { basis: 'not-applicable', sourceUrl: 'https://github.com/deep-mi/FastSurfer', readDate: '2027-01-02' },
  tagline: {
    en: 'Free open-source deep-learning pipeline for brain MRI research with FreeSurfer-compatible output; not for clinical use',
    de: 'Freie Deep-Learning-Pipeline für Hirn-MRT-Forschung mit FreeSurfer-kompatibler Ausgabe; nicht für klinische Nutzung',
    fr: 'Pipeline libre d’apprentissage profond pour la recherche en IRM cérébrale, compatible FreeSurfer ; pas d’usage clinique',
    es: 'Pipeline gratuito de aprendizaje profundo para investigar RM cerebral, compatible con FreeSurfer; no para uso clínico',
    pt: 'Pipeline gratuito de aprendizado profundo para pesquisa em RM cerebral, compatível com FreeSurfer; não para uso clínico',
    ja: 'FreeSurfer互換の脳MRI研究向け無料深層学習パイプライン。臨床利用は不可',
    zh: '免费开源的脑部MRI研究深度学习流程，输出兼容FreeSurfer；不可临床使用',
    ar: 'خط معالجة مجاني بالتعلم العميق لأبحاث رنين الدماغ متوافق مع FreeSurfer، وليس للاستخدام السريري',
    ko: 'FreeSurfer 호환 출력을 내는 무료 뇌 MRI 연구용 딥러닝 파이프라인. 임상용 아님',
  },
  reviewSlug: 'fastsurfer-review',
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/deep-mi/FastSurfer/commits/dev',
  addedDate: '2027-01-02',
  status: 'listed',
}
