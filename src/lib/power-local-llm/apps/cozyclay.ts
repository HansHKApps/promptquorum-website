// Local AI App Directory — CozyClay by Doyun / NomaDamas (layer: browser-based 3D previs studio for AI video, with an MCP server)
// Added 2026-11-17 at the owner's request (ranked list). No maker outreach — independent PromptQuorum entry; no founder-review badge. NOT hands-on tested.
// Sources read 2026-11-17 and again 2026-12-23: cozyclay.org (home page, Studio page, privacy page effective 2026-11-18, previs-software comparison), GitHub repository HaD0Yun/CozyClay (API metadata, README, LICENSING.md,
// CLA.md, docs/privacy.md, mcp/README.md, CHANGELOG.md), GitHub releases (v3.3.10 tag, windows-installer asset CozyClay-Setup.exe), the cozyclay-releases repo
// (macos-1.0.3, CozyClay.dmg), the npm registry entry for cozyclay (latest 3.3.10, 2026-12-14).
// 2026-12-23: the README now separates the open-source Studio (this tile) from CozyClay Desktop (separate Mac early-access app, not listed here); Storyboard projects were removed in 3.3.0.
// Notes:
// - License: GitHub API AGPL-3.0; LICENSING.md says AGPL-3.0-or-later. Before 2026-08-21 the project was GPL-3.0-or-later (LICENSING.md).
// - Stars: refreshed from the GitHub API on 2026-12-23 (refresh-app-stars); 1948 on 2026-11-17.
// - Categories: video-generation first (the app prepares shots for an external AI video model; it does not generate the final video itself), then mcp-servers-skills.
// - locality 'hybrid': the studio and the deterministic motion compiler run in the browser/locally; the agent panel uses model providers (ChatGPT sign-in or own keys),
//   and the final video is made by an external video model the user picks. No cloud account is needed for the studio itself (not tested).
// - engine 'external': the agent models are external; no bundled language model.
// - hardware: README says no GPU, Python or model download is needed; Node.js 22.19+ and a Chromium browser. No RAM figure published.
// - Telemetry: anonymous PostHog usage analytics on the site and the npm package, opt-out via `cclay telemetry off` or DO_NOT_TRACK=1 (docs/privacy.md).
// - HQ country: NOT set. 2026-12-23 re-check of the home, Studio, privacy, comparison and guide pages, README, LICENSING.md and CLA.md found no company, address, governing law or authority. The GitHub profile of the maintainer says Seoul, South Korea
//   and the NomaDamas org says Korea, South, but a profile field is not a company HQ statement. Left unset for the owner to decide.
// - Windows installer is not code-signed (release notes). macOS: signed and notarized .dmg per CHANGELOG.
// Last upstream update: 2026-12-22 (last commit on main; latest release v3.3.10 and npm 3.3.10 on 2026-12-14) → NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cozyclay',
  name: 'CozyClay',
  categories: ['video-generation', 'mcp-servers-skills'],
  interfaces: ['web', 'desktop', 'cli'],
  locality: 'hybrid', // studio and motion compiler run locally in the browser; agent panel uses model providers; the final video comes from an external video model
  platforms: ['mac', 'win', 'linux', 'web'],
  worksWith: ['Claude Desktop', 'Claude Code', 'Cursor'], // MCP clients named on the maker's site and in the README
  engine: 'external', // agent models are external (ChatGPT sign-in or own API keys); no bundled language model
  license: 'AGPL-3.0', // GitHub API AGPL-3.0; LICENSING.md: AGPL-3.0-or-later (GPL-3.0-or-later before 2026-08-21)
  price: 'free', // free and open source; offer price 0 in the site's JSON-LD
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: false }, // README: no GPU, Python or model download needed; Node.js 22.19+ and a Chromium browser; no RAM figure published
  stars: 1780,
  addedDate: '2026-11-17',
  status: 'listed',
  uses: ['agent', 'image'],
  url: 'cozyclay.org',
  storeLinks: {
    github: 'https://github.com/HaD0Yun/CozyClay',
    web: 'https://cozyclay.org',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'On 2026-12-23 cozyclay.org offered CozyClay.dmg for macOS (GitHub release macos-1.0.3 in HaD0Yun/cozyclay-releases, 2026-11-13; signed and notarized per the release page) and CozyClay-Setup.exe for Windows (GitHub release windows-installer, 2026-11-12; not code-signed; installs for the current user and brings its own Node.js). Linux and the other route use npx cozyclay with Node.js 22.19+ (one command); a hosted web studio is at cozyclay.org/app.',
  tagline: {
    en: 'Free, open-source 3D previs studio that runs in your browser: block a scene, pose characters, set the camera, then hand the shot to an AI video model, with an MCP server for Claude, Cursor and other agents. Free and AGPL-licensed per the maker; the external AI video model and any agent model provider are billed separately.',
    de: 'Kostenloses Open-Source-3D-Previs-Studio im Browser: Szene blocken, Figuren posieren, Kamera setzen und den Shot an ein KI-Videomodell übergeben, mit MCP-Server für Claude, Cursor und andere Agenten. Laut Entwickler kostenlos und unter AGPL-Lizenz; das externe KI-Videomodell und jeder Modellanbieter für den Agenten werden separat abgerechnet.',
    fr: 'Studio de previs 3D gratuit et open source dans votre navigateur : blocage de scène, poses des personnages, caméra, puis envoi du plan à un modèle vidéo IA, avec un serveur MCP pour Claude, Cursor et d\'autres agents. Gratuit et sous licence AGPL selon le développeur ; le modèle vidéo IA externe et tout fournisseur de modèle pour l\'agent sont facturés séparément.',
    ja: 'ブラウザで動く無料のオープンソース3Dプリビズスタジオ。シーンの配置、キャラクターのポーズ、カメラ設定を行い、そのショットをAI動画モデルに渡せます。Claude、Cursorなどのエージェント向けMCPサーバー付き。開発者によると無料でAGPLライセンスですが、外部のAI動画モデルとエージェント用のモデルプロバイダーの料金は別途かかります。',
    zh: '在浏览器中运行的免费开源 3D 预演工作室：布置场景、摆放角色姿势、设置镜头，再把镜头交给 AI 视频模型，并提供面向 Claude、Cursor 等智能体的 MCP 服务器。据开发者称免费并采用 AGPL 许可证；外部 AI 视频模型和智能体所用的模型提供商另行计费。',
    es: 'Estudio de previs 3D gratuito y de código abierto que funciona en el navegador: bloquea la escena, posa a los personajes, coloca la cámara y pasa el plano a un modelo de vídeo con IA, con servidor MCP para Claude, Cursor y otros agentes. Gratuito y con licencia AGPL según el desarrollador; el modelo de vídeo con IA externo y cualquier proveedor de modelos del agente se facturan aparte.',
    pt: 'Estúdio de previs 3D gratuito e de código aberto que roda no navegador: bloqueie a cena, posicione personagens, ajuste a câmera e envie o plano a um modelo de vídeo com IA, com servidor MCP para Claude, Cursor e outros agentes. Gratuito e com licença AGPL, segundo o desenvolvedor; o modelo de vídeo com IA externo e qualquer provedor de modelos do agente são cobrados à parte.',
    ar: 'استوديو مجاني ومفتوح المصدر للمعاينة المسبقة ثلاثية الأبعاد يعمل في المتصفح: رتّب المشهد، وضع الشخصيات، حدّد الكاميرا، ثم مرّر اللقطة إلى نموذج فيديو بالذكاء الاصطناعي، مع خادم MCP لـ Claude وCursor ووكلاء آخرين. مجاني وبترخيص AGPL بحسب المطوّر؛ أما نموذج فيديو الذكاء الاصطناعي الخارجي وأي مزوّد نماذج للوكيل فيُحاسَبان بشكل منفصل.',
    ko: '브라우저에서 실행되는 무료 오픈소스 3D 프리비즈 스튜디오로, 장면 배치, 캐릭터 포즈, 카메라 설정 후 그 샷을 AI 영상 모델에 넘길 수 있으며 Claude, Cursor 등 에이전트용 MCP 서버를 제공합니다. 개발자에 따르면 무료이며 AGPL 라이선스이고, 외부 AI 영상 모델과 에이전트용 모델 제공업체는 별도로 과금됩니다.',
  },
  reviewSlug: 'cozyclay-review',
  pqReview: {
    date: '2026-12-23',
    version: '3.3.10',
    versionSourceUrl: 'https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10',
  },
  compare: { videoGeneration: false, webUi: true, cliTool: true },
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-22', // last commit on main 2026-12-22T15:59Z (GitHub API, 2026-12-23; pushed_at 2026-12-23T00:00Z); latest release v3.3.10 and npm 3.3.10 published 2026-12-14
  lastUpstreamUpdateSource: 'https://github.com/HaD0Yun/CozyClay (last commit on main 2026-12-22; latest release v3.3.10, 2026-12-14)',
}
