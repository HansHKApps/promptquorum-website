import type { NextConfig } from 'next'
import bundleAnalyzer from '@next/bundle-analyzer'

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

// Article-key -> URL-slug redirects (2026-12-23, Ahrefs 404 report). Several clusters key articles by a name that differs from the
// public URL slug (e.g. key prompt-engineering-history, slug how-prompt-engineering-evolved). Anything that links the key (old
// crawls, hand-written links, absolute URLs) used to 404. Generated from the slugs.ts maps; skips keys that already have a redirect.
const KEY_TO_SLUG_REDIRECTS: Array<[string, string, string]> = [
    ['prompt-engineering', 'prompt-engineering-history', 'how-prompt-engineering-evolved'],
    ['prompt-engineering', 'prompt-building-blocks', '5-building-blocks-every-prompt-needs'],
    ['prompt-engineering', 'prompt-for-speed', 'faster-ai-answers-how-to-prompt-for-speed'],
    ['prompt-engineering', 'temperature-and-top-p', 'temperature-and-top-p-control-ai-creativity'],
    ['prompt-engineering', 'context-windows-explained', 'context-windows-explained-why-ai-forgets'],
    ['prompt-engineering', 'prompt-with-images', 'beyond-text-how-to-prompt-with-images'],
    ['prompt-engineering', 'tokens-costs-limits', 'tokens-costs-limits-economics-of-ai-prompting'],
    ['prompt-engineering', 'system-prompt-vs-user-prompt', 'system-prompt-vs-user-prompt-whats-the-difference'],
    ['prompt-engineering', 'gpt-claude-gemini-which-model', 'gpt-claude-or-gemini-how-to-pick-the-right-model'],
    ['prompt-engineering', 'which-framework-to-use', 'which-prompt-framework-should-you-use'],
    ['prompt-engineering', 'single-prompt-method', 'the-single-step-prompt-method'],
    ['prompt-engineering', 'google-prompting-guide', 'googles-prompting-guide'],
    ['prompt-engineering', 'build-your-own-framework', 'build-your-own-prompt-framework'],
    ['prompt-engineering', 'tree-of-thought-react', 'tree-of-thought-and-react'],
    ['prompt-engineering', 'structured-output-json-mode', 'structured-output-and-json-mode'],
    ['prompt-engineering', 'best-pe-tools-2026', 'best-prompt-engineering-tools-2026'],
    ['prompt-engineering', 'best-prompt-optimization-tools-teams', 'best-prompt-optimization-tools-for-teams'],
    ['prompt-engineering', 'best-prompt-testing-tools', 'best-prompt-testing-evaluation-tools'],
    ['prompt-engineering', 'braintrust-vs-prompthub-vs-vellum', 'braintrust-vs-prompthub-vs-vellum-vs-promptfoo'],
    ['prompt-engineering', 'prompt-engineering-vs-rag', 'prompt-engineering-vs-rag-decision'],
    ['prompt-engineering', 'prompt-version-control', 'prompt-version-control-workflows'],
    ['prompt-engineering', 'prompt-governance-production', 'prompt-governance-in-production'],
    ['prompt-engineering', 'prompt-security-tools', 'prompt-security-tools-injection-testing'],
    ['prompt-engineering', 'prompt-audit-regression', 'prompt-audit-and-regression-risk'],
    ['prompt-engineering', 'best-tools-structured-output', 'best-tools-structured-output-json'],
    ['prompt-engineering', 'multi-model-prompt-testing', 'multi-model-prompt-testing-workflows'],
    ['prompt-engineering', 'prompt-library-team-management', 'prompt-library-management-for-teams'],
    ['prompt-engineering', 'pe-for-content-teams', 'prompt-engineering-for-content-teams'],
    ['prompt-engineering', 'pe-for-developers-workflow', 'prompt-engineering-for-developers-workflow'],
    ['prompt-engineering', 'pe-for-support-operations', 'prompt-engineering-for-support-operations'],
    ['prompt-engineering', 'prompt-framework-for-teams', 'prompt-framework-selection-for-teams'],
    ['prompt-engineering', 'pe-setup-small-teams', 'prompt-engineering-setup-small-teams'],
]

const YEAR_SLUG_REDIRECTS: Array<[string, string]> = [
      ['/balcony-solar/best-balcony-solar-kits-2026', '/balcony-solar/best-balcony-solar-kits'],
      ['/local-llms/galaxy-s26-local-ai-on-device-2026', '/local-llms/galaxy-s26-local-ai-on-device'],
      ['/local-llms/ollama-on-mac-apple-silicon-setup-2026', '/local-llms/ollama-on-mac-apple-silicon-setup'],
      ['/power-local-llm/best-local-coding-models-2026', '/power-local-llm/best-local-coding-models'],
      ['/power-local-llm/best-local-llm-ide-plugins-2026', '/power-local-llm/best-local-llm-ide-plugins'],
      ['/power-local-llm/best-mac-for-local-ai-2026', '/power-local-llm/best-mac-for-local-ai'],
      ['/power-local-llm/best-monitors-ai-development-2026', '/power-local-llm/best-monitors-ai-development'],
      ['/power-local-llm/best-nas-storage-local-ai-models-2026', '/power-local-llm/best-nas-storage-local-ai-models'],
      ['/power-local-llm/deepseek-offline-china-self-hosted-2026', '/power-local-llm/deepseek-offline-china-self-hosted'],
      ['/power-local-llm/deepseek-vs-qwen-coding-local-2026', '/power-local-llm/deepseek-vs-qwen-coding-local'],
      ['/power-local-llm/deepseek-vs-qwen-local-comparison-2026', '/power-local-llm/deepseek-vs-qwen-local-comparison'],
      ['/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026', '/prompt-bites/best-egpu-setup-for-macbook-local-llm'],
      ['/smart-home/best-local-security-cameras-2027', '/smart-home/best-local-security-cameras'],
      ['/smart-home/best-smart-home-hubs-2027', '/smart-home/best-smart-home-hubs'],
      ['/smart-home/best-zigbee-thread-dongles-2027', '/smart-home/best-zigbee-thread-dongles'],
      ['/smart-home/ikea-matter-ecosystem-guide-2027', '/smart-home/ikea-matter-ecosystem-guide'],
      ['/prompt-bites/best-vpn-for-ai-development-china-2026', '/prompt-bites/best-vpn-for-ai-development-china'],
      ['/prompt-bites/local-ai-trend-2027-ai-nas-home-server', '/prompt-bites/local-ai-trend-ai-nas-home-server'],
      ['/prompt-bites/local-ai-trend-2027-ai-pc-npu-normalization', '/prompt-bites/local-ai-trend-ai-pc-npu-normalization'],
      ['/prompt-bites/local-ai-trend-2027-data-sovereignty-compliance', '/prompt-bites/local-ai-trend-data-sovereignty-compliance'],
      ['/prompt-bites/local-ai-trend-2027-no-code-fine-tuning', '/prompt-bites/local-ai-trend-no-code-fine-tuning'],
      ['/prompt-bites/local-ai-trend-2027-private-rag', '/prompt-bites/local-ai-trend-private-rag'],
      ['/local-llms/best-local-llms-2026', '/local-llms/best-local-llms'],
      ['/local-llms/local-llm-model-updates-2026', '/local-llms/local-llm-model-updates'],
      ['/local-llms/glm-5-2-open-weights-frontier-2026', '/local-llms/glm-5-2-open-weights-frontier'],
      ['/local-llms/local-rag-2026', '/local-llms/local-rag'],
      ['/local-llms/uae-pdpl-data-sovereignty-local-ai-2026', '/local-llms/uae-pdpl-data-sovereignty-local-ai'],
      ['/local-llms/best-arabic-local-llms-2026', '/local-llms/best-arabic-local-llms'],
      ['/local-llms/best-amd-mini-pc-local-llm-2026', '/local-llms/best-amd-mini-pc-local-llm'],
      ['/local-llms/cloud-gpu-rental-comparison-2026', '/local-llms/cloud-gpu-rental-comparison'],
      ['/local-llms/eu-cloud-gpu-gdpr-2026', '/local-llms/eu-cloud-gpu-gdpr'],
      ['/local-llms/apple-silicon-local-llm-guide-2026', '/local-llms/apple-silicon-local-llm-guide'],
      ['/local-llms/m5-pro-max-llm-benchmarks-2026', '/local-llms/m5-pro-max-llm-benchmarks'],
      ['/local-llms/best-models-apple-silicon-2026', '/local-llms/best-models-apple-silicon'],
      ['/local-llms/qwen-vs-claude-vs-deepseek-local-2026', '/local-llms/qwen-vs-claude-vs-deepseek-local'],
      ['/local-llms/run-qwen-locally-guide-2026', '/local-llms/run-qwen-locally-guide'],
      ['/local-llms/qwen-coder-vs-deepseek-mistral-local-2026', '/local-llms/qwen-coder-vs-deepseek-mistral-local'],
      ['/local-llms/qwen-gdpr-privacy-manifesto-2026', '/local-llms/qwen-gdpr-privacy-manifesto'],
      ['/local-llms/qwen-local-gdpr-setup-guide-2026', '/local-llms/qwen-local-gdpr-setup-guide'],
      ['/local-llms/gdpr-llm-risk-comparison-2026', '/local-llms/gdpr-llm-risk-comparison'],
      ['/local-llms/run-qwen-vl-locally-2026', '/local-llms/run-qwen-vl-locally'],
      ['/local-llms/qwen-local-deployment-guide-2026', '/local-llms/qwen-local-deployment-guide'],
      ['/local-llms/best-gpu-for-llm-inference-under-500-2026', '/local-llms/best-gpu-for-llm-inference-under-500'],
      ['/local-llms/local-llm-cost-calculator-build-vs-rent-2026', '/local-llms/local-llm-cost-calculator-build-vs-rent'],
      ['/local-llms/saudi-pdpl-data-sovereignty-local-ai-2026', '/local-llms/saudi-pdpl-data-sovereignty-local-ai'],
      ['/local-llms/best-saudi-arabic-local-llms-allam-2026', '/local-llms/best-saudi-arabic-local-llms-allam'],
      ['/local-llms/galaxy-vs-iphone-on-device-ai-2026', '/local-llms/galaxy-vs-iphone-on-device-ai'],
      ['/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026', '/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix'],
      ['/local-llms/local-llm-lgpd-compliance-brazil-2026', '/local-llms/local-llm-lgpd-compliance-brazil'],
      ['/local-llms/best-local-llms-portuguese-language-2026', '/local-llms/best-local-llms-portuguese-language'],
      ['/local-llms/deepseek-local-china-data-privacy-2026', '/local-llms/deepseek-local-china-data-privacy'],
      ['/power-local-llm/best-embedding-models-local-rag-2026', '/power-local-llm/best-embedding-models-local-rag'],
      ['/power-local-llm/best-local-llm-apps-iphone-2026', '/power-local-llm/best-local-llm-apps-iphone'],
      ['/power-local-llm/best-local-llm-apps-android-2026', '/power-local-llm/best-local-llm-apps-android'],
      ['/power-local-llm/local-llm-with-obsidian-2026', '/power-local-llm/local-llm-with-obsidian'],
      ['/power-local-llm/local-llm-personal-knowledge-base-2026', '/power-local-llm/local-llm-personal-knowledge-base'],
      ['/power-local-llm/best-gpu-buying-guide-local-llm-2026', '/power-local-llm/best-gpu-buying-guide-local-llm'],
      ['/power-local-llm/best-vpn-ai-privacy-local-llm-2026', '/power-local-llm/best-vpn-ai-privacy-local-llm'],
      ['/power-local-llm/best-ai-coding-tools-comparison-2026', '/power-local-llm/best-ai-coding-tools-comparison'],
      ['/power-local-llm/best-ai-courses-certifications-2026', '/power-local-llm/best-ai-courses-certifications'],
      ['/power-local-llm/best-affiliate-tools-ai-developers-2026', '/power-local-llm/best-affiliate-tools-ai-developers'],
      ['/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm-2026', '/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm'],
      ['/power-local-llm/qwen-local-deployment-complete-guide-2026', '/power-local-llm/qwen-local-deployment-complete-guide'],
      ['/power-local-llm/best-workstation-build-local-ai-2026', '/power-local-llm/best-workstation-build-local-ai'],
      ['/power-local-llm/wechat-bot-local-llm-personal-assistant-2026', '/power-local-llm/wechat-bot-local-llm-personal-assistant'],
      ['/power-local-llm/local-ai-behind-firewall-offline-2026', '/power-local-llm/local-ai-behind-firewall-offline'],
      ['/power-local-llm/wechat-local-llm-integration-2026', '/power-local-llm/wechat-local-llm-integration'],
      ['/power-local-llm/local-vision-models-llava-ollama-2026', '/power-local-llm/local-vision-models-llava-ollama'],
      ['/power-local-llm/build-local-voice-assistant-2026', '/power-local-llm/build-local-voice-assistant'],
      ['/power-local-llm/deepseek-r1-vs-distills-explained-2026', '/power-local-llm/deepseek-r1-vs-distills-explained'],
      ['/prompt-engineering/best-prompt-engineering-tools-2026', '/prompt-engineering/best-prompt-engineering-tools'],
      ['/smart-home/best-smart-home-devices-2026', '/smart-home/best-smart-home-devices'],
      ['/smart-home/eu-data-act-smart-home-2027', '/smart-home/eu-data-act-smart-home'],
      ['/smart-home/best-smart-locks-local-control-2027', '/smart-home/best-smart-locks-local-control'],
      ['/smart-home/best-smart-thermostats-local-ai-2027', '/smart-home/best-smart-thermostats-local-ai'],
      ['/smart-home/best-energy-monitoring-smart-plugs-2027', '/smart-home/best-energy-monitoring-smart-plugs'],
      ['/balcony-solar/best-balcony-solar-batteries-2026', '/balcony-solar/best-balcony-solar-batteries'],
      ['/balcony-solar/best-balcony-solar-home-battery-us-2026', '/balcony-solar/best-balcony-solar-home-battery-us'],
      ['/balcony-solar/balcony-solar-battery-storage-standard-2027', '/balcony-solar/balcony-solar-battery-storage-standard'],
      ['/balcony-solar/eu-800w-balcony-solar-standard-2027', '/balcony-solar/eu-800w-balcony-solar-standard'],
      ['/balcony-solar/net-metering-rollback-balcony-solar-2027', '/balcony-solar/net-metering-rollback-balcony-solar'],
      ['/balcony-solar/balcony-solar-japan-status-2027', '/balcony-solar/balcony-solar-japan-status'],
      ['/balcony-solar/balcony-solar-china-2027', '/balcony-solar/balcony-solar-china'],
      ['/balcony-solar/balcony-solar-brazil-status-2027', '/balcony-solar/balcony-solar-brazil-status'],
      ['/balcony-solar/where-balcony-solar-doesnt-exist-yet-2027', '/balcony-solar/where-balcony-solar-doesnt-exist-yet'],
      ['/balcony-solar/balcony-solar-greece-status-2027', '/balcony-solar/balcony-solar-greece-status'],
]

const keyToSlugRedirects = KEY_TO_SLUG_REDIRECTS.flatMap(([cluster, key, slug]) => [
  { source: `/${cluster}/${key}`, destination: `/${cluster}/${slug}`, permanent: true },
  { source: `/:lang(de|fr|ja|zh|es|pt|ar|ko)/${cluster}/${key}`, destination: `/:lang/${cluster}/${slug}`, permanent: true },
])

const nextConfig: NextConfig = {
  // Frozen at build time so freshness-badge logic (src/lib/article-freshness.ts)
  // is deterministic across ISR revalidations within the same deployment —
  // using `new Date()` there would make output wall-clock-dependent and defeat
  // any unchanged-content caching exemption.
  env: {
    BUILD_DATE: new Date().toISOString(),
    // Ask Hans kill switch, inlined for the browser at build time. Hans only ever sets
    // ASK_HANS_ENABLED; unset or anything but "true" = the German search behaves exactly as before.
    NEXT_PUBLIC_ASK_HANS_ENABLED: process.env.ASK_HANS_ENABLED === 'true' ? 'true' : 'false',
    // Academy promo slots: on only while the Academy itself is on (same switch the server uses for AcademyRoot).
    NEXT_PUBLIC_ACADEMY_PROMO_ENABLED: process.env.ACADEMY_ENABLED === 'true' ? 'true' : 'false',
  },
  compress: true,
  trailingSlash: false,
  // Build was OOMing ("JavaScript heap out of memory") in the prerender/
  // static-generation phase — this site fans out to ~684 articles x up to 9
  // locales. Per Next.js's own memory-usage guide, source maps are kept in
  // memory by default during that phase; disabling them there (and turning
  // on the general webpack memory optimizations) is the documented fix for
  // OOM appearing after "Generating static pages", independent of the
  // per-process heap flags in build-with-fix.js, which weren't reaching the
  // worker process that actually crashed.
  enablePrerenderSourceMaps: false,
  // api/hero-image reads public/images/<name> with a dynamic filename, so file tracing
  // pulled the whole images folder (~600 MB) into the function and broke the deploy
  // (250 MB limit). The route is a local generator; the photo option only works in dev.
  outputFileTracingExcludes: {
    '/api/hero-image': ['./public/images/**/*'],
  },
  // The chat and MCP functions read the article corpus as data files (scripts/generate-askhans-corpus.mjs, written
  // in prebuild) instead of importing every article barrel, which crashed them with out-of-memory on cold start.
  // The files are read via a runtime path, so tracing cannot see them: include them explicitly (~40 MB gzip).
  outputFileTracingIncludes: {
    // Power Local LLM pages read one article file at request time (scripts/generate-power-articles.mjs).
    '/**/power-local-llm/**': ['./generated-articles/*'],
    '/api/ask': ['./generated-corpus/**/*'],
    '/api/ask/solution': ['./generated-corpus/**/*'],
    '/api/mcp': ['./generated-corpus/**/*'],
    '/api/search-index': ['./generated-corpus/search-*.json'],
    '/api/search-index/*': ['./generated-corpus/search-*.json'],
  },
  experimental: {
    // One root layout per language folder (src/app/(en), src/app/de, …) for a server-side
    // <html lang>; unmatched URLs then need app/global-not-found.tsx.
    globalNotFound: true,
    cpus: 1,
    workerThreads: false,
    webpackMemoryOptimizations: true,
    // Turbopack builds peaked at ~7.9 GB RSS (cold, 2026-11-06) against Vercel's 8 GB build container,
    // and wrote a 268 MB .map next to the 211 MB article-corpus chunk. Source maps are only needed for
    // readable server stack traces, so they are off to cut memory, time and upload size.
    turbopackSourceMaps: false,
    turbopackInputSourceMaps: false,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      // Wrong-cluster / removed / renamed URLs seen in the Ahrefs 404 report (2026-12-23). Each target verified 200.
      ...([
        ['/power-local-llm/localhosted-review', '/power-local-llm'], // Localhosted removed 2026-10-28 (a web directory, not an app)
        ['/power-local-llm/cherry-studio-ai-desktop-client-2026', '/local-llms/cherry-studio-ai-desktop-client'],
        ['/prompt-bites/best-local-llm-creative-writing', '/power-local-llm/best-local-llm-creative-writing'],
        ['/prompt-bites/best-local-llm-creative-writing-2026', '/power-local-llm/best-local-llm-creative-writing'],
        ['/prompt-bites/sillytavern-vs-agnai-vs-risuai-roleplay', '/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay'],
        ['/local-llms/llama.cpp-vs-ollama-vs-vllm', '/local-llms/llamacpp-vs-ollama-vs-vllm'],
        ['/prompt-engineering/fine-tuning-vs-prompting', '/prompt-engineering/prompt-engineering-vs-fine-tuning'],
        ['/prompt-engineering/fine-tuning-vs-prompt-engineering', '/prompt-engineering/prompt-engineering-vs-fine-tuning'],
        ['/prompt-engineering/what-is-prompt-engineering-a-beginners-guide', '/prompt-engineering/what-is-prompt-engineering'],
      ] as Array<[string, string]>).flatMap(([from, to]) => [
        { source: from, destination: to, permanent: true },
        { source: `/:lang(de|fr|ja|zh|es|pt|ar|ko)${from}`, destination: to === '/power-local-llm' ? '/:lang/power-local-llm' : `/:lang${to}`, permanent: true },
      ]),
      // Year dropped from slugs (2026-12-26, owner order): old year URL -> year-free URL, all 9 locales.
      ...(YEAR_SLUG_REDIRECTS).flatMap(([from, to]) => [
        { source: from, destination: to, permanent: true },
        { source: `/:lang(de|fr|ja|zh|es|pt|ar|ko)${from}`, destination: `/:lang${to}`, permanent: true },
      ]),
      ...keyToSlugRedirects,
      // English lives at the root, never under /en (PATH_PREFIX_LANGS has no 'en'). /en and /en/... used to 404;
      // anyone who guesses or links the prefixed form lands on the real page instead (2026-11-08).
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
      // Year dropped from the slug (2026-12-23): best-rag-tools-for-business-documents-2026 -> best-rag-tools-for-business-documents (all 9 locales).
      {
        source: '/power-local-llm/best-rag-tools-for-business-documents-2026',
        destination: '/power-local-llm/best-rag-tools-for-business-documents',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-rag-tools-for-business-documents-2026',
        destination: '/:lang/power-local-llm/best-rag-tools-for-business-documents',
        permanent: true,
      },
      // Year dropped from the slug (2026-11-02): local-ai-agents-with-mcp-2026 -> local-ai-agents-with-mcp (all 9 locales).
      {
        source: '/power-local-llm/local-ai-agents-with-mcp-2026',
        destination: '/power-local-llm/local-ai-agents-with-mcp',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/local-ai-agents-with-mcp-2026',
        destination: '/:lang/power-local-llm/local-ai-agents-with-mcp',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-23): alibaba-cloud-vs-tencent-cloud-gpu-ai-2026 -> alibaba-cloud-vs-tencent-cloud-gpu-ai (all 9 locales).
      {
        source: '/local-llms/alibaba-cloud-vs-tencent-cloud-gpu-ai-2026',
        destination: '/local-llms/alibaba-cloud-vs-tencent-cloud-gpu-ai',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/alibaba-cloud-vs-tencent-cloud-gpu-ai-2026',
        destination: '/:lang/local-llms/alibaba-cloud-vs-tencent-cloud-gpu-ai',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-23): best-local-reasoning-model-deepseek-r1-2026 -> best-local-reasoning-model-deepseek-r1 (all 9 locales).
      {
        source: '/local-llms/best-local-reasoning-model-deepseek-r1-2026',
        destination: '/local-llms/best-local-reasoning-model-deepseek-r1',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/best-local-reasoning-model-deepseek-r1-2026',
        destination: '/:lang/local-llms/best-local-reasoning-model-deepseek-r1',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-23): best-local-models-tool-calling-2026 -> best-local-models-tool-calling (all 9 locales).
      {
        source: '/power-local-llm/best-local-models-tool-calling-2026',
        destination: '/power-local-llm/best-local-models-tool-calling',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-local-models-tool-calling-2026',
        destination: '/:lang/power-local-llm/best-local-models-tool-calling',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-22): local-ai-trend-2027-cloud-subsidy-collapse -> local-ai-trend-cloud-subsidy-collapse (all 9 locales).
      {
        source: '/prompt-bites/local-ai-trend-2027-cloud-subsidy-collapse',
        destination: '/prompt-bites/local-ai-trend-cloud-subsidy-collapse',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/prompt-bites/local-ai-trend-2027-cloud-subsidy-collapse',
        destination: '/:lang/prompt-bites/local-ai-trend-cloud-subsidy-collapse',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-22): local-ai-trend-2027-small-language-models -> local-ai-trend-small-language-models (all 9 locales).
      {
        source: '/prompt-bites/local-ai-trend-2027-small-language-models',
        destination: '/prompt-bites/local-ai-trend-small-language-models',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/prompt-bites/local-ai-trend-2027-small-language-models',
        destination: '/:lang/prompt-bites/local-ai-trend-small-language-models',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-22): local-ai-trend-2027-local-agentic-ai -> local-ai-trend-local-agentic-ai (all 9 locales).
      {
        source: '/prompt-bites/local-ai-trend-2027-local-agentic-ai',
        destination: '/prompt-bites/local-ai-trend-local-agentic-ai',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/prompt-bites/local-ai-trend-2027-local-agentic-ai',
        destination: '/:lang/prompt-bites/local-ai-trend-local-agentic-ai',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-22): local-ai-trend-2027-frontier-desktop-ai -> local-ai-trend-frontier-desktop-ai (all 9 locales).
      {
        source: '/prompt-bites/local-ai-trend-2027-frontier-desktop-ai',
        destination: '/prompt-bites/local-ai-trend-frontier-desktop-ai',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/prompt-bites/local-ai-trend-2027-frontier-desktop-ai',
        destination: '/:lang/prompt-bites/local-ai-trend-frontier-desktop-ai',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-22): local-ai-trend-2027-hybrid-local-cloud-routing -> local-ai-trend-hybrid-local-cloud-routing (all 9 locales).
      {
        source: '/prompt-bites/local-ai-trend-2027-hybrid-local-cloud-routing',
        destination: '/prompt-bites/local-ai-trend-hybrid-local-cloud-routing',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/prompt-bites/local-ai-trend-2027-hybrid-local-cloud-routing',
        destination: '/:lang/prompt-bites/local-ai-trend-hybrid-local-cloud-routing',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-22): balcony-solar-payback-worth-it-2026 -> balcony-solar-payback-worth-it (all 9 locales).
      {
        source: '/balcony-solar/balcony-solar-payback-worth-it-2026',
        destination: '/balcony-solar/balcony-solar-payback-worth-it',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/balcony-solar/balcony-solar-payback-worth-it-2026',
        destination: '/:lang/balcony-solar/balcony-solar-payback-worth-it',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-22): balcony-solar-housing-associations-b2b-2027 -> balcony-solar-housing-associations-b2b (all 9 locales).
      {
        source: '/balcony-solar/balcony-solar-housing-associations-b2b-2027',
        destination: '/balcony-solar/balcony-solar-housing-associations-b2b',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/balcony-solar/balcony-solar-housing-associations-b2b-2027',
        destination: '/:lang/balcony-solar/balcony-solar-housing-associations-b2b',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-22): local-smart-home-energy-management-2027 -> local-smart-home-energy-management (all 9 locales).
      {
        source: '/smart-home/local-smart-home-energy-management-2027',
        destination: '/smart-home/local-smart-home-energy-management',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/smart-home/local-smart-home-energy-management-2027',
        destination: '/:lang/smart-home/local-smart-home-energy-management',
        permanent: true,
      },
      // Year dropped from the slug (2026-12-22): home-as-energy-microgrid-2027 -> home-as-energy-microgrid (all 9 locales).
      {
        source: '/smart-home/home-as-energy-microgrid-2027',
        destination: '/smart-home/home-as-energy-microgrid',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/smart-home/home-as-energy-microgrid-2027',
        destination: '/:lang/smart-home/home-as-energy-microgrid',
        permanent: true,
      },
      // App renamed PocketLLM Lite -> Blorple (2026-12-02): review slug pocketllm-lite-review -> blorple-review (all 9 locales).
      {
        source: '/power-local-llm/pocketllm-lite-review',
        destination: '/power-local-llm/blorple-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/pocketllm-lite-review',
        destination: '/:lang/power-local-llm/blorple-review',
        permanent: true,
      },
      // Local AI workstation pages moved from Software (/power-local-llm) to Hardware (/local-llms) on 2026-11-01.
      {
        source: '/power-local-llm/:slug(local-ai-workstations-strix-halo-vs-dgx-spark|nvidia-dgx-spark-local-ai-workstation|amd-ryzen-ai-halo-local-ai-workstation|framework-desktop-local-ai-workstation|hp-z2-mini-g1a-local-ai-workstation|gmktec-evo-x2-local-ai-workstation|minisforum-ms-s1-max-local-ai-workstation)',
        destination: '/local-llms/:slug',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/:slug(local-ai-workstations-strix-halo-vs-dgx-spark|nvidia-dgx-spark-local-ai-workstation|amd-ryzen-ai-halo-local-ai-workstation|framework-desktop-local-ai-workstation|hp-z2-mini-g1a-local-ai-workstation|gmktec-evo-x2-local-ai-workstation|minisforum-ms-s1-max-local-ai-workstation)',
        destination: '/:lang/local-llms/:slug',
        permanent: true,
      },
      // Blog cluster retired (2026-09-20): hub + all 17 posts, all 9 locales, 301 to /about.
      // :slug* (zero or more) matches /blog itself as well as /blog/<any-post>.
      {
        source: '/blog/:slug*',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/blog/:slug*',
        destination: '/:lang/about',
        permanent: true,
      },
      // PQ Apps consolidation (2026-09-20): /compare, /features (+ its 2 sub-pages),
      // /how-it-works, and /faq were merged into the single /pq-apps page.
      {
        source: '/compare',
        destination: '/pq-apps#compare-tools',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/compare',
        destination: '/:lang/pq-apps#compare-tools',
        permanent: true,
      },
      {
        source: '/features',
        destination: '/pq-apps#features',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/features',
        destination: '/:lang/pq-apps#features',
        permanent: true,
      },
      {
        source: '/features/optimization',
        destination: '/pq-apps#features',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/features/optimization',
        destination: '/:lang/pq-apps#features',
        permanent: true,
      },
      {
        source: '/features/quorum',
        destination: '/pq-apps#features',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/features/quorum',
        destination: '/:lang/pq-apps#features',
        permanent: true,
      },
      // Waitlist retired (2026-10-18): the app is in free public beta, so every
      // /waitlist URL goes to the download page.
      {
        source: '/waitlist',
        destination: '/download',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/waitlist',
        destination: '/:lang/download',
        permanent: true,
      },
      {
        source: '/how-it-works',
        destination: '/pq-apps#how-it-works',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/how-it-works',
        destination: '/:lang/pq-apps#how-it-works',
        permanent: true,
      },
      {
        source: '/faq',
        destination: '/pq-apps#faq',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/faq',
        destination: '/:lang/pq-apps#faq',
        permanent: true,
      },
      // Hands-on tests moved next to the app's review (2026-10-09).
      {
        source: '/hands-on-tests/draw-things',
        destination: '/power-local-llm/draw-things-hands-on-test',
        permanent: true,
      },
      {
        source: '/local-llms/quantization-offloading-layer-splitting',
        destination: '/local-llms/llm-quantization-explained',
        permanent: true,
      },
      // Framework consolidation: /prompt-engineering/*-framework → /frameworks/*
      {
        source: '/prompt-engineering/craft-framework',
        destination: '/frameworks/craft',
        permanent: true,
      },
      {
        source: '/prompt-engineering/trace-framework',
        destination: '/frameworks/trace',
        permanent: true,
      },
      {
        source: '/prompt-engineering/risen-framework',
        destination: '/frameworks/risen',
        permanent: true,
      },
      {
        source: '/prompt-engineering/rtf-framework',
        destination: '/frameworks/rtf',
        permanent: true,
      },
      {
        source: '/prompt-engineering/co-star-framework',
        destination: '/frameworks/co-star',
        permanent: true,
      },
      // Slug corrections: fix broken internal links
      {
        source: '/prompt-engineering/ai-hallucinations-how-to-stop',
        destination: '/prompt-engineering/ai-hallucinations-why-ai-makes-things-up',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/prompt-engineering/ai-hallucinations-how-to-stop',
        destination: '/:lang/prompt-engineering/ai-hallucinations-why-ai-makes-things-up',
        permanent: true,
      },
      {
        source: '/local-llms/langchain-tutorial',
        destination: '/local-llms/local-ai-agents-langgraph-ollama',
        permanent: true,
      },
      {
        source: '/local-llms/rag-retrieval-augmented-generation',
        destination: '/prompt-engineering/rag-explained',
        permanent: true,
      },
      // Slug fix: short apple-silicon slug missing -m5-max suffix
      {
        source: '/local-llms/running-70b-models-apple-silicon',
        destination: '/local-llms/running-70b-models-apple-silicon-m5-max',
        permanent: true,
      },
      // Cannibalization fix: redirect weaker page to definitive MLX vs CUDA comparison
      {
        source: '/local-llms/apple-silicon-vs-nvidia-gpu-local-llm',
        destination: '/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm-2026',
        permanent: true,
      },
      // Dead URLs still requested by crawlers/old links (no in-repo source): send to the nearest live page.
      {
        source: '/prompt-engineering/cost-optimization',
        destination: '/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/prompt-engineering/cost-optimization',
        destination: '/:lang/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        permanent: true,
      },
      {
        source: '/local-llms/gpu-requirements-local-llm',
        destination: '/local-llms/how-much-vram-local-llm',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/gpu-requirements-local-llm',
        destination: '/:lang/local-llms/how-much-vram-local-llm',
        permanent: true,
      },
      // English-only pages: no /{lang}/* routes exist; sitemap bug caused Google to crawl these
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar)/image-license',
        destination: '/image-license',
        permanent: true,
      },
      // Cloud provider guide consolidation (2026-09-05): the RunPod/Lambda/Vast.ai
      // rental-marketplace guide was folded into the broader 8-provider
      // DigitalOcean/AWS/CoreWeave/RunPod/Lambda/GCP/Azure/OCI comparison, to avoid
      // duplicating RunPod/Lambda coverage across two pages.
      {
        source: '/power-local-llm/cloud-gpu-rental-guide-2026',
        destination: '/power-local-llm/digitalocean-vs-aws-cloud-for-ai-companies',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/cloud-gpu-rental-guide-2026',
        destination: '/:lang/power-local-llm/digitalocean-vs-aws-cloud-for-ai-companies',
        permanent: true,
      },
      // Web hosting consolidation (2026-08-31): eight per-country slugs were
      // merged into the single multi-language page /power-local-llm/best-web-hosting-2026,
      // where each locale block is its own native local edition.
      {
        source: '/power-local-llm/beste-webhosting-anbieter-deutschland-2026',
        destination: '/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/beste-webhosting-anbieter-deutschland-2026',
        destination: '/:lang/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/power-local-llm/meilleur-hebergeur-web-france-2026',
        destination: '/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/meilleur-hebergeur-web-france-2026',
        destination: '/:lang/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/power-local-llm/mejor-hosting-web-espana-latinoamerica-2026',
        destination: '/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/mejor-hosting-web-espana-latinoamerica-2026',
        destination: '/:lang/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/power-local-llm/melhor-hospedagem-site-brasil-2026',
        destination: '/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/melhor-hospedagem-site-brasil-2026',
        destination: '/:lang/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/power-local-llm/best-web-hosting-japan-2026',
        destination: '/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-web-hosting-japan-2026',
        destination: '/:lang/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/power-local-llm/best-web-hosting-china-2026',
        destination: '/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-web-hosting-china-2026',
        destination: '/:lang/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/power-local-llm/best-web-hosting-korea-2026',
        destination: '/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-web-hosting-korea-2026',
        destination: '/:lang/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/power-local-llm/best-web-hosting-arab-gulf-2026',
        destination: '/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-web-hosting-arab-gulf-2026',
        destination: '/:lang/power-local-llm/best-web-hosting',
        permanent: true,
      },
      // 2026-URL cleanup (2026-09-04): strip the publish-year from slugs for
      // every article added in the last 10 days, per the "No Year or Month in
      // Slugs / URLs" rule — a permanent URL should never carry a year.
      {
        source: '/local-llms/best-ai-agent-framework-2026',
        destination: '/local-llms/best-ai-agent-framework',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/best-ai-agent-framework-2026',
        destination: '/:lang/local-llms/best-ai-agent-framework',
        permanent: true,
      },
      {
        source: '/local-llms/best-ai-code-review-tools-2026',
        destination: '/local-llms/best-ai-code-review-tools',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/best-ai-code-review-tools-2026',
        destination: '/:lang/local-llms/best-ai-code-review-tools',
        permanent: true,
      },
      {
        source: '/local-llms/best-llm-api-gateway-2026',
        destination: '/local-llms/best-llm-api-gateway',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/best-llm-api-gateway-2026',
        destination: '/:lang/local-llms/best-llm-api-gateway',
        permanent: true,
      },
      {
        source: '/local-llms/best-llm-evaluation-tools-2026',
        destination: '/local-llms/best-llm-evaluation-tools',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/best-llm-evaluation-tools-2026',
        destination: '/:lang/local-llms/best-llm-evaluation-tools',
        permanent: true,
      },
      {
        source: '/local-llms/best-llm-fine-tuning-framework-2026',
        destination: '/local-llms/best-llm-fine-tuning-framework',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/best-llm-fine-tuning-framework-2026',
        destination: '/:lang/local-llms/best-llm-fine-tuning-framework',
        permanent: true,
      },
      {
        source: '/local-llms/best-llm-observability-tools-2026',
        destination: '/local-llms/best-llm-observability-tools',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/best-llm-observability-tools-2026',
        destination: '/:lang/local-llms/best-llm-observability-tools',
        permanent: true,
      },
      {
        source: '/power-local-llm/lm-studio-vs-jan-vs-gpt4all-2026',
        destination: '/power-local-llm/lm-studio-vs-jan-vs-gpt4all',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/lm-studio-vs-jan-vs-gpt4all-2026',
        destination: '/:lang/power-local-llm/lm-studio-vs-jan-vs-gpt4all',
        permanent: true,
      },
      {
        source: '/local-llms/mram-in-memory-computing-local-ai-2026',
        destination: '/local-llms/mram-in-memory-computing-local-ai',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/mram-in-memory-computing-local-ai-2026',
        destination: '/:lang/local-llms/mram-in-memory-computing-local-ai',
        permanent: true,
      },
      {
        source: '/local-llms/best-vector-database-2026',
        destination: '/local-llms/best-vector-database',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/best-vector-database-2026',
        destination: '/:lang/local-llms/best-vector-database',
        permanent: true,
      },
      {
        source: '/local-llms/cherry-studio-ai-desktop-client-2026',
        destination: '/local-llms/cherry-studio-ai-desktop-client',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/cherry-studio-ai-desktop-client-2026',
        destination: '/:lang/local-llms/cherry-studio-ai-desktop-client',
        permanent: true,
      },
      {
        source: '/local-llms/enterprise-gpu-server-buying-guide-2026',
        destination: '/local-llms/enterprise-gpu-server-buying-guide',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/enterprise-gpu-server-buying-guide-2026',
        destination: '/:lang/local-llms/enterprise-gpu-server-buying-guide',
        permanent: true,
      },
      {
        source: '/local-llms/local-ai-code-review-vs-coderabbit-2026',
        destination: '/local-llms/local-ai-code-review-vs-coderabbit',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/local-ai-code-review-vs-coderabbit-2026',
        destination: '/:lang/local-llms/local-ai-code-review-vs-coderabbit',
        permanent: true,
      },
      {
        source: '/power-local-llm/animatediff-video-generation-guide-2026',
        destination: '/power-local-llm/animatediff-video-generation-guide',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/animatediff-video-generation-guide-2026',
        destination: '/:lang/power-local-llm/animatediff-video-generation-guide',
        permanent: true,
      },
      {
        source: '/power-local-llm/arbiter-local-ai-chat-review-2026',
        destination: '/power-local-llm/arbiter-local-ai-chat-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/arbiter-local-ai-chat-review-2026',
        destination: '/:lang/power-local-llm/arbiter-local-ai-chat-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/asus-mini-pc-local-ai-2026',
        destination: '/power-local-llm/asus-mini-pc-local-ai',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/asus-mini-pc-local-ai-2026',
        destination: '/:lang/power-local-llm/asus-mini-pc-local-ai',
        permanent: true,
      },
      {
        source: '/power-local-llm/autogpt-local-review-2026',
        destination: '/power-local-llm/autogpt-local-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/autogpt-local-review-2026',
        destination: '/:lang/power-local-llm/autogpt-local-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/backyard-ai-review-local-roleplay-2026',
        destination: '/power-local-llm/backyard-ai-review-local-roleplay',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/backyard-ai-review-local-roleplay-2026',
        destination: '/:lang/power-local-llm/backyard-ai-review-local-roleplay',
        permanent: true,
      },
      {
        source: '/power-local-llm/best-ai-hr-software-enterprise-2026',
        destination: '/power-local-llm/best-ai-hr-software-enterprise',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-ai-hr-software-enterprise-2026',
        destination: '/:lang/power-local-llm/best-ai-hr-software-enterprise',
        permanent: true,
      },
      {
        source: '/power-local-llm/best-ai-marketing-software-enterprise-2026',
        destination: '/power-local-llm/best-ai-marketing-software-enterprise',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-ai-marketing-software-enterprise-2026',
        destination: '/:lang/power-local-llm/best-ai-marketing-software-enterprise',
        permanent: true,
      },
      {
        source: '/power-local-llm/best-web-hosting-2026',
        destination: '/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-web-hosting-2026',
        destination: '/:lang/power-local-llm/best-web-hosting',
        permanent: true,
      },
      {
        source: '/power-local-llm/bobe-review-2026',
        destination: '/power-local-llm/bobe-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/bobe-review-2026',
        destination: '/:lang/power-local-llm/bobe-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/bodega-one-code-review-2026',
        destination: '/power-local-llm/bodega-one-code-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/bodega-one-code-review-2026',
        destination: '/:lang/power-local-llm/bodega-one-code-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/cursor-vs-windsurf-vs-copilot-cline-2026',
        destination: '/power-local-llm/cursor-vs-windsurf-vs-copilot-cline',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/cursor-vs-windsurf-vs-copilot-cline-2026',
        destination: '/:lang/power-local-llm/cursor-vs-windsurf-vs-copilot-cline',
        permanent: true,
      },
      {
        source: '/power-local-llm/enclave-ai-review-2026',
        destination: '/power-local-llm/enclave-ai-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/enclave-ai-review-2026',
        destination: '/:lang/power-local-llm/enclave-ai-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/enterprise-llm-inference-servers-vllm-tgi-nim-2026',
        destination: '/power-local-llm/enterprise-llm-inference-servers-vllm-tgi-nim',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/enterprise-llm-inference-servers-vllm-tgi-nim-2026',
        destination: '/:lang/power-local-llm/enterprise-llm-inference-servers-vllm-tgi-nim',
        permanent: true,
      },
      {
        source: '/power-local-llm/enterprise-rag-vector-database-deployment-guide-2026',
        destination: '/power-local-llm/enterprise-rag-vector-database-deployment-guide',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/enterprise-rag-vector-database-deployment-guide-2026',
        destination: '/:lang/power-local-llm/enterprise-rag-vector-database-deployment-guide',
        permanent: true,
      },
      {
        source: '/power-local-llm/h2ogpt-review-2026',
        destination: '/power-local-llm/h2ogpt-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/h2ogpt-review-2026',
        destination: '/:lang/power-local-llm/h2ogpt-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/hanoki-review-2026',
        destination: '/power-local-llm/hanoki-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/hanoki-review-2026',
        destination: '/:lang/power-local-llm/hanoki-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/hermes-agent-review-2026',
        destination: '/power-local-llm/hermes-agent-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/hermes-agent-review-2026',
        destination: '/:lang/power-local-llm/hermes-agent-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/jarvis-mac-review-2026',
        destination: '/power-local-llm/jarvis-mac-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/jarvis-mac-review-2026',
        destination: '/:lang/power-local-llm/jarvis-mac-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/librechat-review-2026',
        destination: '/power-local-llm/librechat-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/librechat-review-2026',
        destination: '/:lang/power-local-llm/librechat-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/local-llm-electricity-cost-balcony-solar-2026',
        destination: '/power-local-llm/local-llm-electricity-cost-balcony-solar',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/local-llm-electricity-cost-balcony-solar-2026',
        destination: '/:lang/power-local-llm/local-llm-electricity-cost-balcony-solar',
        permanent: true,
      },
      {
        source: '/power-local-llm/local-llm-software-directory-2026',
        destination: '/directory',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/local-llm-software-directory-2026',
        destination: '/:lang/directory',
        permanent: true,
      },
      {
        source: '/power-local-llm/local-llm-software-directory',
        destination: '/directory',
        statusCode: 301,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/local-llm-software-directory',
        destination: '/:lang/directory',
        statusCode: 301,
      },
      // Year dropped from the slug (2026-12-22): sensor-fusion-smart-home-2027 -> sensor-fusion-smart-home (all 9 locales).
      {
        source: '/smart-home/sensor-fusion-smart-home-2027',
        destination: '/smart-home/sensor-fusion-smart-home',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/smart-home/sensor-fusion-smart-home-2027',
        destination: '/:lang/smart-home/sensor-fusion-smart-home',
        permanent: true,
      },
      // Year removed from slug (2026-10-19): no year or month in URLs.
      {
        source: '/power-local-llm/local-ai-workstation-build-guide-2026',
        destination: '/power-local-llm/local-ai-workstation-build-guide',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/local-ai-workstation-build-guide-2026',
        destination: '/:lang/power-local-llm/local-ai-workstation-build-guide',
        permanent: true,
      },
      {
        source: '/power-local-llm/locally-ai-review-2026',
        destination: '/power-local-llm/locally-ai-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/locally-ai-review-2026',
        destination: '/:lang/power-local-llm/locally-ai-review',
        permanent: true,
      },
      // Year removed from slug (2026-10-17): no year or month in URLs.
      {
        source: '/local-llms/local-llm-hardware-guide-2026',
        destination: '/local-llms/local-llm-hardware-guide',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/local-llms/local-llm-hardware-guide-2026',
        destination: '/:lang/local-llms/local-llm-hardware-guide',
        permanent: true,
      },
      {
        source: '/power-local-llm/local-whisper-stt-comparison-2026',
        destination: '/power-local-llm/local-whisper-stt-comparison',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/local-whisper-stt-comparison-2026',
        destination: '/:lang/power-local-llm/local-whisper-stt-comparison',
        permanent: true,
      },
      // Year removed from slug (2026-10-17): no year or month in URLs.
      {
        source: '/power-local-llm/best-local-llm-creative-writing-2026',
        destination: '/power-local-llm/best-local-llm-creative-writing',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-local-llm-creative-writing-2026',
        destination: '/:lang/power-local-llm/best-local-llm-creative-writing',
        permanent: true,
      },
      {
        source: '/power-local-llm/msty-go-review-2026',
        destination: '/power-local-llm/msty-go-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/msty-go-review-2026',
        destination: '/:lang/power-local-llm/msty-go-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/open-felix-review-2026',
        destination: '/power-local-llm/open-felix-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/open-felix-review-2026',
        destination: '/:lang/power-local-llm/open-felix-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/osaurus-ai-review-2026',
        destination: '/power-local-llm/osaurus-ai-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/osaurus-ai-review-2026',
        destination: '/:lang/power-local-llm/osaurus-ai-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma-2026',
        destination: '/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma-2026',
        destination: '/:lang/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma',
        permanent: true,
      },
      {
        source: '/power-local-llm/rapr-ai-review-2026',
        destination: '/power-local-llm/rapr-ai-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/rapr-ai-review-2026',
        destination: '/:lang/power-local-llm/rapr-ai-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/second-me-review-2026',
        destination: '/power-local-llm/second-me-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/second-me-review-2026',
        destination: '/:lang/power-local-llm/second-me-review',
        permanent: true,
      },
      {
        source: '/power-local-llm/voxa-review-2026',
        destination: '/power-local-llm/voxa-review',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/voxa-review-2026',
        destination: '/:lang/power-local-llm/voxa-review',
        permanent: true,
      },
      {
        source: '/prompt-engineering/langsmith-vs-helicone-vs-langfuse-2026',
        destination: '/prompt-engineering/langsmith-vs-helicone-vs-langfuse',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/prompt-engineering/langsmith-vs-helicone-vs-langfuse-2026',
        destination: '/:lang/prompt-engineering/langsmith-vs-helicone-vs-langfuse',
        permanent: true,
      },
      {
        source: '/power-local-llm/best-laptops-local-llm-2026',
        destination: '/power-local-llm/best-laptop-for-local-llm',
        permanent: true,
      },
      {
        source: '/:lang(de|fr|ja|zh|es|pt|ar|ko)/power-local-llm/best-laptops-local-llm-2026',
        destination: '/:lang/power-local-llm/best-laptop-for-local-llm',
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/lib/s/:match*',
        destination: 'https://cloud.umami.is/:match*',
      },
    ]
  },
  async headers() {
    const cspHeader = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.onesignal.com https://scripts.clarity.ms https://www.clarity.ms https://*.clarity.ms",
      "worker-src 'self'",
      // Without an explicit frame-src this fell back to `default-src 'self'`, which blocked
      // every YouTube embed rendered by YouTubeFacade.tsx — a silent CSP violation on any
      // article carrying a video.
      "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self'",
      "img-src 'self' data: https:",
      "connect-src 'self' https://i.clarity.ms https://*.clarity.ms https://c.bing.com https://onesignal.com https://*.onesignal.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')

    return [
      {
        // The GEO audit widget is only an iframe embed of /prompt-engineering/seo-meets-ai;
        // as its own URL it ranked at position ~60 with no value (owner rule 2026-11-02).
        source: '/widgets/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, follow' },
        ],
      },
      {
        // Reusable CC BY symbol SVGs are downloadable assets, not pages (no <h1> possible;
        // Bing flagged them as "H1 missing" 2026-12-05).
        source: '/state-of-local-ai/:issue/symbols/:file',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex' },
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=3600',
          },
        ],
      },
      {
        // OG images are fetched cross-origin by social crawlers and link previewers.
        // Overrides the broader /api/:path* Cache-Control below (s-maxage=3600) —
        // without this, generated PNGs never get a durable edge-cache hit.
        source: '/api/og/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Cache-Control', value: 'public, max-age=86400, s-maxage=31536000, immutable' },
        ],
      },
      {
        // Chrome's prefetch proxy probes this on every origin; without the file each probe was a 404.
        source: '/.well-known/traffic-advice',
        headers: [{ key: 'Content-Type', value: 'application/trafficadvice+json' }],
      },
      {
        // The MCP server and its usage-counter status endpoint are live,
        // per-request state (tool-call results, aggregate call counts) —
        // never edge-cacheable. Overrides the broader /api/:path*
        // Cache-Control above (s-maxage=3600), which otherwise served
        // /api/mcp-status stale for up to an hour after a real tool call
        // had already incremented the counters.
        source: '/api/mcp',
        headers: [{ key: 'Cache-Control', value: 'no-store' }],
      },
      {
        source: '/api/mcp-status',
        headers: [{ key: 'Cache-Control', value: 'no-store' }],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
          // QA audit F14 (2026-11-19). HSTS is deliberately untouched: includeSubDomains/preload affect every subdomain.
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/presentations/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self' data:",
              "img-src 'self' data: https:",
              "frame-ancestors 'self'",
              "base-uri 'self'",
              "form-action 'none'",
            ].join('; '),
          },
        ],
      },
      {
        // Self-hosted font files. Their names contain a content hash, so they can be cached for good
        // (overrides the catch-all `/:path*` Cache-Control above — last matching rule wins).
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        // The desktop app fetches this on launch to check for newer versions.
        // Must be public, CORS-open for the Electron client, and short-cached
        // so version bumps propagate within minutes (overrides the catch-all
        // `/:path*` Cache-Control above — last matching rule wins).
        source: '/version.json',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Cache-Control', value: 'public, max-age=300, s-maxage=300' },
        ],
      },
      {
        // Read by scripts/vercel-ignore-build-step.sh to age the live production
        // build for the 3h build throttle. Must never be edge-cached, or the
        // throttle reads a stale timestamp and skips builds indefinitely
        // (overrides the catch-all `/:path*` Cache-Control above — last
        // matching rule wins).
        source: '/build-info.json',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        // Country routing (order 2026-12-04): the answer depends on the visitor's country header, so it must NEVER be edge- or browser-cached.
        // Without this the catch-all `/:path*` rule above (s-maxage=86400) would let the CDN serve one country's redirect to everyone.
        // Last matching rule wins, so these two stay after the catch-all.
        source: '/go/:path*',
        headers: [{ key: 'Cache-Control', value: 'private, no-store' }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/api/go-meta',
        headers: [{ key: 'Cache-Control', value: 'private, no-store' }],
      },
      {
        // Live Academy programme total for the static homepage tile. The catch-all `/:path*` above would cache it for
        // a day in the browser and at the edge; last matching rule wins, so this one keeps it to one minute.
        source: '/api/academy/totals',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=60, stale-while-revalidate=300' }],
      },
    ]
  },
}

export default process.env.ANALYZE === 'true' ? withBundleAnalyzer(nextConfig) : nextConfig
