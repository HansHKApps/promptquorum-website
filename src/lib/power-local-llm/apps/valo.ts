// Local AI App Directory — Valo: closed-source desktop workspace for hosted coding assistants and local models (Charm Works Ltd)
// Added 2026-11-28. Facts verified 2026-11-28 against getvalo.dev (home, /download, /features, /pricing, /faq, /about, /privacy
// last updated 2026-11-25, /terms last updated 2026-07-18): v1.4.2 "released November 26, 2026". Stale warning OFF.
// /impressum, /changelog and /docs returned 404; no source repository link found.
// 2026-11-29: maker (Ben) replied with two corrections (MCP supported; Ollama works, privacy policy wording outdated) and a comment.
// Verified same day: privacy policy "Last updated: November 29, 2026" names Ollama, six AI routes and MCP; features page lists MCP servers.
// Founder-reviewed badge set on the owner's instruction (2026-11-29). The maker did not give a surname.
// Not checked: app binary, network traffic, Ollama support in 1.4.2. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'valo',
  name: 'Valo',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // projects, chats and vault stored locally per the maker; hosted assistants send requests to their provider; local models via Ollama
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Gemini', 'Cursor', 'GLM', 'Ollama'],
  engine: 'external', // drives provider command-line tools and Ollama; ships no model of its own
  license: 'Proprietary (closed source)', // terms: "The application is closed-source"
  price: 'freemium', // free plan; Valo Pro US$12.99/month via Paddle; 14-day Pro trial; hosted models need the user's own plan or API credits
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no requirement stated
  stars: null,
  addedDate: '2026-11-28',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'getvalo.dev',
  installEffort: 'installer',
  installEvidence: 'getvalo.dev/download checked 2026-11-28, v1.4.2: Valo-Setup-1.4.2.exe, Valo-1.4.2-arm64.dmg, Valo-1.4.2-x64.dmg, Valo-1.4.2.AppImage, valo_1.4.2_amd64.deb, valo-1.4.2.x86_64.rpm on updates.getvalo.dev (files not downloaded or run)',
  hqCountry: 'GB',
  hqCountrySource: 'https://getvalo.dev/', // footer: "Charm Works Ltd · Registered in the United Kingdom · Company number 17489768"; privacy policy and terms name no country
  tagline: {
    en: 'Closed-source desktop workspace that runs Claude, Codex, Gemini, Cursor, GLM and, per the maker, Ollama local models side by side',
    de: 'Desktop-Arbeitsbereich mit geschlossenem Quellcode für Claude, Codex, Gemini, Cursor, GLM und laut Anbieter lokale Ollama-Modelle',
    fr: 'Espace de travail de bureau propriétaire pour Claude, Codex, Gemini, Cursor, GLM et, selon l’éditeur, des modèles locaux via Ollama',
    ja: 'Claude・Codex・Gemini・Cursor・GLM、開発元によればOllamaのローカルモデルも並べて使える非公開ソースのデスクトップ作業環境',
    zh: '闭源桌面工作台：并排使用 Claude、Codex、Gemini、Cursor、GLM，据开发者称还支持 Ollama 本地模型',
    es: 'Espacio de trabajo de escritorio de código cerrado para Claude, Codex, Gemini, Cursor, GLM y, según el creador, modelos locales con Ollama',
    pt: 'Ambiente de trabalho para desktop, de código fechado, com Claude, Codex, Gemini, Cursor, GLM e, segundo o fabricante, modelos locais via Ollama',
    ar: 'مساحة عمل مكتبية مغلقة المصدر تشغّل Claude وCodex وGemini وCursor وGLM، وبحسب المطوّر نماذج Ollama المحلية',
    ko: 'Claude, Codex, Gemini, Cursor, GLM과 개발사 설명에 따르면 Ollama 로컬 모델까지 함께 쓰는 비공개 소스 데스크톱 작업 공간',
  },
  // Pricing, FAQ and features pages: local models through Ollama; "Code editing and terminal". A missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, agentMode: true },
  reviewSlug: 'valo-review',
  mcpSupport: true, // features page + privacy policy 2026-11-29
  founderReviewedDate: '2026-11-29', // owner instruction 2026-11-29 after the maker's reply with corrections + comment
  founder: {
    who: {
      en: 'Ben, maker of Valo',
      de: 'Ben, Entwickler von Valo',
      fr: 'Ben, créateur de Valo',
      es: 'Ben, creador de Valo',
      pt: 'Ben, criador do Valo',
      ja: 'Ben氏、Valo開発者',
      zh: 'Ben，Valo开发者',
      ar: 'Ben، مطوّر Valo',
      ko: 'Ben, Valo 개발자',
    },
    providedDate: '2026-11-29',
    why: {
      en: 'Every AI tool I tried was built for programmers. Valo is for everyone else: one window for Claude, Codex or a local model, passwords encrypted on your computer, and you decide what the AI can touch.',
      de: 'Jedes KI-Tool, das ich ausprobiert habe, war für Programmierer gebaut. Valo ist für alle anderen: ein Fenster für Claude, Codex oder ein lokales Modell, Passwörter verschlüsselt auf Ihrem Rechner, und Sie entscheiden, was die KI anfassen darf.',
      fr: 'Tous les outils d’IA que j’ai essayés étaient conçus pour les programmeurs. Valo est pour tous les autres : une seule fenêtre pour Claude, Codex ou un modèle local, des mots de passe chiffrés sur votre ordinateur, et c’est vous qui décidez de ce que l’IA peut toucher.',
      es: 'Todas las herramientas de IA que probé estaban hechas para programadores. Valo es para todos los demás: una sola ventana para Claude, Codex o un modelo local, contraseñas cifradas en tu equipo, y tú decides qué puede tocar la IA.',
      pt: 'Toda ferramenta de IA que testei foi feita para programadores. O Valo é para todo o resto: uma única janela para o Claude, o Codex ou um modelo local, senhas criptografadas no seu computador, e você decide no que a IA pode mexer.',
      ja: '私が試したAIツールはどれもプログラマー向けに作られていました。Valoはそれ以外のすべての人のためのものです。Claude、Codex、ローカルモデルを一つの画面で使え、パスワードは端末内で暗号化され、AIが何に触れてよいかはあなたが決めます。',
      zh: '我试过的每一款AI工具都是为程序员打造的。Valo面向其他所有人：Claude、Codex或本地模型集中在一个窗口里，密码在你的电脑上加密保存，AI能碰什么由你决定。',
      ar: 'كل أداة ذكاء اصطناعي جرّبتها كانت مصممة للمبرمجين. أما Valo فهو لكل من سواهم: نافذة واحدة لـ Claude أو Codex أو نموذج محلي، وكلمات مرور مشفّرة على حاسوبك، وأنت من يقرر ما يمكن للذكاء الاصطناعي أن يمسّه.',
      ko: '제가 써 본 AI 도구는 모두 프로그래머를 위해 만들어져 있었습니다. Valo는 그 밖의 모든 사람을 위한 것입니다. Claude, Codex, 로컬 모델을 한 창에서 쓰고, 비밀번호는 컴퓨터에 암호화해 보관하며, AI가 무엇을 건드릴 수 있는지는 직접 정합니다.',
    },
    pullQuote: {
      en: 'Valo is for everyone else: one window for Claude, Codex or a local model, passwords encrypted on your computer, and you decide what the AI can touch.',
      de: 'Valo ist für alle anderen: ein Fenster für Claude, Codex oder ein lokales Modell, Passwörter verschlüsselt auf Ihrem Rechner, und Sie entscheiden, was die KI anfassen darf.',
      fr: 'Valo est pour tous les autres : une seule fenêtre pour Claude, Codex ou un modèle local, des mots de passe chiffrés sur votre ordinateur, et c’est vous qui décidez de ce que l’IA peut toucher.',
      es: 'Valo es para todos los demás: una sola ventana para Claude, Codex o un modelo local, contraseñas cifradas en tu equipo, y tú decides qué puede tocar la IA.',
      pt: 'O Valo é para todo o resto: uma única janela para o Claude, o Codex ou um modelo local, senhas criptografadas no seu computador, e você decide no que a IA pode mexer.',
      ja: 'Valoはそれ以外のすべての人のためのものです。Claude、Codex、ローカルモデルを一つの画面で使え、パスワードは端末内で暗号化され、AIが何に触れてよいかはあなたが決めます。',
      zh: 'Valo面向其他所有人：Claude、Codex或本地模型集中在一个窗口里，密码在你的电脑上加密保存，AI能碰什么由你决定。',
      ar: 'أما Valo فهو لكل من سواهم: نافذة واحدة لـ Claude أو Codex أو نموذج محلي، وكلمات مرور مشفّرة على حاسوبك، وأنت من يقرر ما يمكن للذكاء الاصطناعي أن يمسّه.',
      ko: 'Valo는 그 밖의 모든 사람을 위한 것입니다. Claude, Codex, 로컬 모델을 한 창에서 쓰고, 비밀번호는 컴퓨터에 암호화해 보관하며, AI가 무엇을 건드릴 수 있는지는 직접 정합니다.',
    },
    fullQuote: {
      en: ['Every AI tool I tried was built for programmers. Valo is for everyone else: one window for Claude, Codex or a local model, passwords encrypted on your computer, and you decide what the AI can touch. Next: making the first five minutes even easier.'],
      de: ['Jedes KI-Tool, das ich ausprobiert habe, war für Programmierer gebaut. Valo ist für alle anderen: ein Fenster für Claude, Codex oder ein lokales Modell, Passwörter verschlüsselt auf Ihrem Rechner, und Sie entscheiden, was die KI anfassen darf. Als Nächstes: die ersten fünf Minuten noch einfacher machen.'],
      fr: ['Tous les outils d’IA que j’ai essayés étaient conçus pour les programmeurs. Valo est pour tous les autres : une seule fenêtre pour Claude, Codex ou un modèle local, des mots de passe chiffrés sur votre ordinateur, et c’est vous qui décidez de ce que l’IA peut toucher. Prochaine étape : rendre les cinq premières minutes encore plus simples.'],
      es: ['Todas las herramientas de IA que probé estaban hechas para programadores. Valo es para todos los demás: una sola ventana para Claude, Codex o un modelo local, contraseñas cifradas en tu equipo, y tú decides qué puede tocar la IA. Lo siguiente: hacer aún más fáciles los primeros cinco minutos.'],
      pt: ['Toda ferramenta de IA que testei foi feita para programadores. O Valo é para todo o resto: uma única janela para o Claude, o Codex ou um modelo local, senhas criptografadas no seu computador, e você decide no que a IA pode mexer. Próximo passo: deixar os primeiros cinco minutos ainda mais fáceis.'],
      ja: ['私が試したAIツールはどれもプログラマー向けに作られていました。Valoはそれ以外のすべての人のためのものです。Claude、Codex、ローカルモデルを一つの画面で使え、パスワードは端末内で暗号化され、AIが何に触れてよいかはあなたが決めます。次の目標は、最初の5分間をさらに簡単にすることです。'],
      zh: ['我试过的每一款AI工具都是为程序员打造的。Valo面向其他所有人：Claude、Codex或本地模型集中在一个窗口里，密码在你的电脑上加密保存，AI能碰什么由你决定。下一步：让最初的五分钟更轻松。'],
      ar: ['كل أداة ذكاء اصطناعي جرّبتها كانت مصممة للمبرمجين. أما Valo فهو لكل من سواهم: نافذة واحدة لـ Claude أو Codex أو نموذج محلي، وكلمات مرور مشفّرة على حاسوبك، وأنت من يقرر ما يمكن للذكاء الاصطناعي أن يمسّه. الخطوة التالية: جعل الدقائق الخمس الأولى أسهل.'],
      ko: ['제가 써 본 AI 도구는 모두 프로그래머를 위해 만들어져 있었습니다. Valo는 그 밖의 모든 사람을 위한 것입니다. Claude, Codex, 로컬 모델을 한 창에서 쓰고, 비밀번호는 컴퓨터에 암호화해 보관하며, AI가 무엇을 건드릴 수 있는지는 직접 정합니다. 다음 목표는 처음 5분을 더 쉽게 만드는 것입니다.'],
    },
  },
  pqReview: {
    date: '2026-11-29',
    version: '1.4.2',
    versionSourceUrl: 'https://getvalo.dev/download',
  },
  verdict: 'Best for people who already pay for Claude, ChatGPT or GLM access and want those assistants in one desktop app with saved chats, per-tool permissions and a credential vault; limited by closed source and hosted models sending requests to their providers; local models run through Ollama per the maker, not tested by PromptQuorum.',
  lastVerifiedDate: '2026-11-29',
  lastUpstreamUpdate: '2026-11-26', // download page: "Version 1.4.2 · released November 26, 2026"
  lastUpstreamUpdateSource: 'https://getvalo.dev/download',
}
