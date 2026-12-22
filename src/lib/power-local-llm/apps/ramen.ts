// Local AI App Directory — RAMen (layer: inference engine / session-memory layer in front of llama.cpp; Apple-silicon Mac, Windows x64, Linux x64 + ARM64; CLI + local OpenAI-, Anthropic- and Ollama-style APIs).
// Added 2026-11-06 on request; re-verified 2026-12-22 (refresh) against: getramenai.com (home page, how-it-works, changelog newest entry 2026-11-17, refunds, security page updated 2026-11-14, developers page),
// plans read 2026-12-22: Free $0 (50 notes, 3 must-know facts, 2 connected apps, 3 Endless saves a month; excludes RAMen Desktop) / Pro $1.99 per month or $19 per year with a 14-day trial that takes a card, includes Desktop on up to 3 computers /
// Lifetime $79 ($49 for the first 500 buyers) / RAMen Cloud AI from $9.99 per month / business licenses unlisted; payments by Polar; refunds 14 days (30 days for the earlier Pro-for-life offer),
// getramenai.com/privacy.html + terms.html (both effective 2026-11-17; NEOTECH Inc., a Delaware corporation, Delaware law per the license agreement; paid use sends the license key, store identifier and an anonymous machine label to Polar at start-up; model downloads connect to Hugging Face; no analytics, crash reporting or tracking in Desktop; no reverse engineering),
// the 1.4.1 release notes (2026-11-11: Desktop needs Pro, Lifetime or the trial; a free key covers only the online Memory/Endless features; team server mode comes with business licenses),
// install.sh / install.ps1 (macOS arm64 only — Intel Mac refused; Linux x64 and ARM64, CPU or CUDA build chosen via nvidia-smi, Vulkan preview via RAMEN_VULKAN=1; Windows 10/11 x64 CPU or CUDA build; packages from github.com/MatthewLeibel/ramen-releases with sha256 check),
// and the GitHub API for MatthewLeibel/ramen-releases (a releases-only repository, no source code, no license file; 7 releases v1.0.0 2026-11-06 to v1.4.2 2026-11-12, repository last pushed 2026-11-12; the separate ramen-mcp and ramen-plugins repositories list MIT).
// PRICE = paid: RAMen Desktop (the app this tile lists) needs Pro, Lifetime or the 14-day trial; the Free plan does not include it (license agreement + 1.4.1 notes). The earlier "freemium" value came from the 2026-11-06 text, which has since changed.
// LOCALITY = local: inference runs through a bundled llama-server on the user's machine; per the maker's privacy policy chats stay there unless the user links RAMen Online or adds a cloud-model key. Network use named by the maker: install download, model download from Hugging Face, license check on paid use.
// Not found: a public source repository for RAMen Desktop (the releases repo has none), an independent audit, a Mac App Store / Microsoft Store listing, minimum OS or RAM figures. Benchmarks are the maker's own; not tested hands-on.
// App last-update (maintenance recency, read 2026-12-22): vendor changelog newest entry 2026-11-17 (https://getramenai.com/changelog.html); newest Desktop build v1.4.2 published 2026-11-12. About 35 days, so the stale warning is off; it turns on after about 2027-02-15 unless a newer update is verified.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ramen',
  name: 'RAMen',
  categories: ['inference-engines'],
  interfaces: ['cli'],
  exposesApi: true, // local OpenAI-, Anthropic Messages- and Ollama-style APIs at http://127.0.0.1:8090/v1 (maker's pages); 1.4.1 notes add a team server mode with one key per person for business licenses
  locality: 'local', // bundled llama-server runs on the user's machine; per the privacy policy (effective 2026-11-17) chats stay there unless RAMen Online or a cloud-model key is linked; paid use contacts Polar for the license check
  platforms: ['mac', 'win', 'linux'], // Apple-silicon Mac only (installer refuses Intel Macs), Windows 10/11 x64, Linux x64 and ARM64 (ARM64 CUDA build for DGX Spark and Jetson since 1.4.2)
  worksWith: ['Cline', 'Continue', 'Aider', 'OpenCode', 'Open WebUI'], // `ramen connect` targets named on the maker's pages; `ramen claude` and `ramen connect codex` also start Claude Code and Codex on a local model
  engine: 'builtin', // ships its own build of llama.cpp (llama-server) plus RAMen's session memory and selective reading
  license: 'Proprietary', // proprietary software under the license agreement (effective 2026-11-17); llama.cpp inside is MIT
  price: 'paid', // Desktop needs Pro ($1.99/month or $19/year, 14-day trial that takes a card) or Lifetime ($79, $49 first 500 buyers); the Free plan ($0) covers only the online memory service; verified 2026-12-22
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum stated; CPU and CUDA builds exist (plus a Vulkan preview on Linux); the published speed results cover NVIDIA cards and an Apple-silicon Mac only
  stars: null, // no public source repository found; the releases-only GitHub repository has no stars to track
  addedDate: '2026-11-06',
  status: 'listed',
  uses: ['serve', 'agent'],
  url: 'getramenai.com',
  storeLinks: {
    web: 'https://getramenai.com',
  },
  installEffort: 'one-command',
  installEvidence: 'getramenai.com home page, changelog and install.sh / install.ps1 read 2026-12-22: `curl -fsSL https://getramenai.com/install.sh | bash` (macOS Apple silicon, Linux x64 and ARM64) and `irm https://getramenai.com/install.ps1 | iex` (Windows 10/11 x64), then `ramen start`; GitHub Releases v1.4.2 (2026-11-12) hold only .tar.gz/.zip packages with .sha256 checksums, no double-click installer, no store listing; Desktop needs Pro, Lifetime or the 14-day trial',
  tagline: {
    en: 'Proprietary local session-memory layer on top of llama.cpp that saves every chat to disk and, the maker says, speeds up long chats, with local OpenAI-, Anthropic- and Ollama-style APIs; needs a paid plan or the 14-day trial',
    de: 'Proprietäre lokale Sitzungsspeicher-Schicht auf llama.cpp, die jeden Chat auf der Festplatte sichert und lange Chats laut Hersteller beschleunigt, mit lokalen APIs im Stil von OpenAI, Anthropic und Ollama; erfordert einen bezahlten Tarif oder die 14-tägige Testphase',
    fr: 'Couche propriétaire de mémoire de session locale au-dessus de llama.cpp, qui sauvegarde chaque conversation sur disque et, selon le fabricant, accélère les longues conversations, avec des API locales à la manière d’OpenAI, d’Anthropic et d’Ollama ; exige une formule payante ou l’essai de 14 jours',
    ja: 'llama.cpp の上で動く独自仕様のローカルセッションメモリ層。すべてのチャットをディスクに保存し、メーカーによると長いチャットを高速化。OpenAI、Anthropic、Ollama 形式のローカルAPIを備え、有料プランまたは14日間のトライアルが必要',
    zh: '构建在 llama.cpp 之上的专有本地会话记忆层，将每次聊天保存到磁盘，并据厂商称可加快长对话速度，提供 OpenAI、Anthropic 和 Ollama 风格的本地 API；需要付费方案或 14 天试用',
    es: 'Capa propietaria de memoria de sesión local sobre llama.cpp que guarda cada chat en disco y, según el fabricante, acelera los chats largos, con API locales al estilo de OpenAI, Anthropic y Ollama; requiere un plan de pago o la prueba de 14 días',
    pt: 'Camada proprietária de memória de sessão local sobre o llama.cpp que salva cada chat em disco e, segundo o fabricante, acelera chats longos, com APIs locais no estilo da OpenAI, da Anthropic e do Ollama; exige um plano pago ou o teste de 14 dias',
    ar: 'طبقة ذاكرة جلسات محلية مملوكة فوق llama.cpp تحفظ كل محادثة على القرص وتسرّع المحادثات الطويلة بحسب الشركة الصانعة، مع واجهات API محلية بأسلوب OpenAI وAnthropic وOllama؛ تتطلب خطة مدفوعة أو الفترة التجريبية البالغة 14 يومًا',
    ko: 'llama.cpp 위에서 동작하는 독점 로컬 세션 메모리 계층으로, 모든 채팅을 디스크에 저장하고 개발사에 따르면 긴 채팅을 빠르게 하며 OpenAI, Anthropic, Ollama 방식의 로컬 API를 제공합니다. 유료 플랜 또는 14일 체험이 필요합니다',
  },
  // Comparison attributes (inference-engines segment), re-read from the maker's pages on 2026-12-22: openaiApi (OpenAI-style local API), nvidiaGpu (CUDA builds),
  // appleSilicon (arm64 build) and cpuInference (CPU builds for Linux and Windows) are stated; amdGpu (only a Vulkan preview on Linux) and distributed are not — unset, never false.
  compare: { openaiApi: true, nvidiaGpu: true, appleSilicon: true, cpuInference: true },
  reviewSlug: 'ramen-review',
  pqReview: {
    date: '2026-12-22',
    version: '1.4.2',
    versionSourceUrl: 'https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2',
  },
  verdict: 'Best for people who run llama.cpp-style local models for long chats or coding agents, want sessions that survive restarts and accept a subscription after a 14-day trial; it is proprietary with no public source repository found, the speed figures are the maker\'s own, paid use contacts a license server at start-up, plans and terms changed within six weeks of the first release, and PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-11-17', // maker's changelog newest entry 17 November 2026, read 2026-12-22; Desktop v1.4.2 published 2026-11-12T05:32:42Z (GitHub API MatthewLeibel/ramen-releases)
  lastUpstreamUpdateSource: 'https://getramenai.com/changelog.html',
  founderReviewedDate: '2026-11-06', // Matthew (founder) checked the finished write-up against the RAMen pages and installer on 2026-11-06 and called it all correct, plus answered the saved-chats FAQ; drives the Founder-reviewed banner + star. NOTE 2026-12-22 refresh: the product, plans, prices and terms the founder reviewed have since changed (1.0.0 to 1.4.2, new plans from 2026-11-11, terms effective 2026-11-17); the founder has not reviewed the current text. Owner decision 2026-12-22: keep the badge at 2026-11-06 (no founderReviewDates change) and add a dated note in the review (tldr callout, 9 locales) saying the founder reviewed version 1.0.0 as of 6 November 2026 and that plans, prices and terms were updated afterwards without a new founder review. Maker note (fromTheMaker / founder record) still to come.
}
