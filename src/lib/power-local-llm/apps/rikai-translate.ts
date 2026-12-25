// Local AI App Directory — Rikai 3.3B Alpha (layer: small Japanese<->English translation model, open weights)
// Added 2026-12-25 after the maker (Ryan Farrar) wrote to the owner and asked for it to be considered for the translation guide. No founder badge:
// the finished text has not been approved by the maker yet. NOT hands-on tested by PromptQuorum.
// Facts read 2026-12-25 from primary sources:
//   - huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF (card, file list: Q4_K_M 2.07 GB, Q8_0 3.57 GB, licence mit)
//   - huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha (main card: MIT, base cyberagent/CAT-Translate-3.3b, benchmarks by Claude Sonnet 5.5 judge, GGUF caveats)
//   - Hugging Face API 2026-12-25: GGUF repo created 2026-12-25T02:30Z, last commit 2026-12-25T03:37Z; main repo created 2026-11-26, last modified 2026-12-25T18:50Z
//   - rikaillm.com (home, technology page, privacy, terms); terms give rikai LLC, Pennsylvania, USA
// The maker's own test; the 'Index-Translate 2B' and 'translate-bench' claims in his email were NOT found on any page and are not used.
// The Ollama command comes from the maker's email (hf.co/<repo>:<quant> is Ollama's standard pull pattern); the GGUF card does not print it.
// Same maker also has the rikai iPhone study app (rikaillm.com); that app is NOT part of this entry.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rikai-translate',
  name: 'Rikai 3.3B Alpha',
  categories: ['translation'],
  interfaces: ['cli'],
  locality: 'local', // card: "fully offline"; weights are downloaded once and run in Ollama, llama.cpp or MLX
  platforms: ['mac', 'win', 'linux'], // llama.cpp/Ollama builds; the maker benchmarked on an Apple M4 Pro with MLX
  worksWith: ['Ollama', 'llama.cpp', 'MLX'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // no RAM figure published; Q4_K_M file is 2.07 GB
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat'],
  url: 'huggingface.co/rikai-translate', // no separate model website; rikaillm.com is the maker's site and hosts the technology page
  storeLinks: { web: 'https://huggingface.co/rikai-translate' },
  installEffort: 'one-command',
  installEvidence: 'Maker email and Hugging Face GGUF repo (Q4_K_M 2.07 GB): `ollama run hf.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF:Q4_K_M`; no installer; checked 2026-12-25',
  tagline: {
    en: 'MIT-licensed 3.3B model that translates Japanese and English in both directions offline; 2.07 GB at Q4_K_M, alpha',
    de: 'MIT-lizenziertes 3,3B-Modell für Japanisch↔Englisch, läuft offline; 2,07 GB als Q4_K_M, Alpha',
    fr: 'Modèle 3,3B sous licence MIT qui traduit japonais↔anglais hors ligne ; 2,07 Go en Q4_K_M, alpha',
    ja: '日本語と英語を双方向に翻訳する、MITライセンスの3.3Bモデル。オフライン動作、Q4_K_Mで2.07GB、アルファ版',
    zh: '采用 MIT 许可的 3.3B 日英互译模型，可离线运行；Q4_K_M 版 2.07 GB，处于 alpha 阶段',
    es: 'Modelo 3,3B con licencia MIT que traduce japonés↔inglés sin conexión; 2,07 GB en Q4_K_M, alfa',
    pt: 'Modelo 3,3B com licença MIT que traduz japonês↔inglês offline; 2,07 GB em Q4_K_M, alfa',
    ar: 'نموذج 3.3B برخصة MIT يترجم بين اليابانية والإنجليزية دون اتصال؛ 2.07 غيغابايت بصيغة Q4_K_M، إصدار ألفا',
    ko: '일본어와 영어를 양방향으로 오프라인 번역하는 MIT 라이선스 3.3B 모델, Q4_K_M 2.07GB, 알파 버전',
  },
  reviewSlug: 'rikai-translate-review',
  hqCountry: 'US',
  hqCountrySource: 'https://rikaillm.com/terms/', // terms give rikai LLC, a Pennsylvania limited liability company, with a US address
  pqReview: { date: '2026-12-25', version: '3.3B alpha', versionSourceUrl: 'https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha-GGUF' },
  compare: { localEngine: true, ollama: true }, // card: fully offline; Ollama command from the maker; web pages, documents, subtitles, games and API server not stated -> unset
  verdict: 'For people who need local Japanese-English translation in a small download and accept an alpha model with self-reported scores; the GGUF build is not the one the benchmarks were run on.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // main repo lastModified 2026-12-25T18:50Z, GGUF repo last commit 2026-12-25T03:37Z (Hugging Face API)
  lastUpstreamUpdateSource: 'https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha',
}
