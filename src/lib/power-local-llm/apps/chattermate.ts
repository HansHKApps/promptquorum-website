// Local AI App Directory — ChatterMate (open-core AI customer support platform, self-hosted or cloud)
// Added 2026-12-11 at Hans's request. Facts verified 2026-12-11 from chattermate.chat (home, self-hosted, open-source, pricing,
// about, privacy, terms), github.com/chattermate/chattermate.chat (README, LICENSE, releases) and the GitHub API. Not installed or run by PromptQuorum.
// HYBRID: self-hosted with a local OpenAI-compatible model keeps message text on your own servers; the cloud edition and any hosted model provider do not.
// HQ: not set. No country, postal address or governing law found on the privacy, terms, about or contact pages (no imprint linked).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chattermate',
  name: 'ChatterMate',
  categories: ['chat-app-bots'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['linux', 'web', 'selfhosted'], // self-hosted page: Linux or any Docker host; hosted cloud edition
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'MCP'], // releases v1.0.34 / v1.0.37, self-hosted page
  engine: 'external',
  license: 'Apache-2.0', // open core: some features are only in the hosted edition
  price: 'freemium',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // Coolify guide + maker 2026-12-17: 4 GB, 2 vCPUs (about 1.6 GB idle); self-hosted page still suggests 8 GB; a local model needs more
  stars: 204, // GitHub page 2026-12-17
  addedDate: '2026-12-11',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'chattermate.chat',
  storeLinks: {
    web: 'https://chattermate.chat',
    github: 'https://github.com/chattermate/chattermate.chat',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README / self-hosted page: npm install -g chattermate-deploy, then init and start (needs Node 16+, Docker with Compose); checked 2026-12-11',
  tagline: {
    en: 'Open-core customer support platform with a website chat widget, shared inbox and tickets; self-host it with your own local model or use the paid cloud',
    de: 'Kundensupport-Plattform (Open Core) mit Chat-Widget, gemeinsamem Postfach und Tickets; selbst hosten mit eigenem lokalem Modell oder die Cloud nutzen',
    fr: 'Plateforme de support client open core avec widget de chat, boîte partagée et tickets ; à héberger avec votre modèle local ou à utiliser dans le cloud',
    es: 'Plataforma de atención al cliente open core con widget de chat, bandeja compartida y tickets; alójala con tu modelo local o usa la nube',
    pt: 'Plataforma de suporte ao cliente open core com widget de chat, caixa compartilhada e tickets; hospede com seu modelo local ou use a nuvem',
    ja: 'チャットウィジェット、共有受信箱、チケットを備えたオープンコアのカスタマーサポート基盤。ローカルモデルで自己ホストするか、クラウド版を利用できます',
    zh: '开放核心的客服平台，提供网站聊天组件、共享收件箱和工单；可用本地模型自托管，也可使用云端版',
    ar: 'منصة دعم عملاء مفتوحة النواة تضم أداة دردشة للموقع وصندوق وارد مشتركًا وتذاكر؛ استضِفها بنموذجك المحلي أو استخدم النسخة السحابية',
    ko: '웹 채팅 위젯, 공유 받은편지함, 티켓을 갖춘 오픈 코어 고객 지원 플랫폼. 로컬 모델로 직접 호스팅하거나 클라우드를 사용할 수 있습니다',
  },
  reviewSlug: 'chattermate-review',
  pqReview: { date: '2026-12-17', version: 'v1.0.43', versionSourceUrl: 'https://github.com/chattermate/chattermate.chat/releases/tag/v1.0.43' },
  mcpSupport: true,
  founderReviewedDate: '2026-12-17', // maker sent corrections to the published review; applied
  founder: {
    who: {
      en: "Runix B, founder of ChatterMate",
      de: "Runix B, Gründer von ChatterMate",
      fr: "Runix B, fondateur de ChatterMate",
      es: "Runix B, fundador de ChatterMate",
      pt: "Runix B, fundador do ChatterMate",
      ja: "Runix B氏、ChatterMate創業者",
      zh: "Runix B，ChatterMate 创始人",
      ar: "Runix B، مؤسس ChatterMate",
      ko: "Runix B, ChatterMate 창업자",
    },
    providedDate: '2026-12-17',
    why: {
      en: "I built ChatterMate because the chatbot platforms I saw were fitting AI into whatever they already had. None of them was designed around AI from the start, and none used what it can really do. ChatterMate is built for the AI era: it’s quick to set up, the AI handles most of the work, and your team gets its time back for the conversations that need a person. I made it open source so others don’t have to reinvent it.",
      de: "Ich habe ChatterMate gebaut, weil die Chatbot-Plattformen, die ich sah, KI in das einpassten, was sie schon hatten. Keine war von Anfang an um KI herum entworfen, und keine nutzte, was KI wirklich kann. ChatterMate ist für das KI-Zeitalter gebaut: schnell eingerichtet, die KI übernimmt den größten Teil der Arbeit, und Ihr Team gewinnt Zeit für die Gespräche, die einen Menschen brauchen. Ich habe es als Open Source veröffentlicht, damit andere es nicht neu erfinden müssen.",
      fr: "J’ai créé ChatterMate parce que les plateformes de chatbot que je voyais ajoutaient l’IA à ce qu’elles avaient déjà. Aucune n’avait été conçue autour de l’IA dès le départ, et aucune n’exploitait ce qu’elle sait vraiment faire. ChatterMate est conçu pour l’ère de l’IA : il se met en place vite, l’IA fait l’essentiel du travail et votre équipe récupère du temps pour les conversations qui demandent une personne. Je l’ai publié en open source pour que d’autres n’aient pas à le réinventer.",
      es: "Creé ChatterMate porque las plataformas de chatbot que veía encajaban la IA en lo que ya tenían. Ninguna se había diseñado desde el principio en torno a la IA y ninguna aprovechaba lo que realmente puede hacer. ChatterMate está hecho para la era de la IA: se configura rápido, la IA hace la mayor parte del trabajo y tu equipo recupera tiempo para las conversaciones que necesitan a una persona. Lo publiqué como código abierto para que otros no tengan que reinventarlo.",
      pt: "Criei o ChatterMate porque as plataformas de chatbot que eu via encaixavam a IA no que já tinham. Nenhuma foi projetada desde o início em torno da IA, e nenhuma usava o que ela realmente sabe fazer. O ChatterMate foi feito para a era da IA: é rápido de configurar, a IA cuida da maior parte do trabalho e sua equipe ganha tempo para as conversas que precisam de uma pessoa. Publiquei como código aberto para que outros não precisem reinventá-lo.",
      ja: "私がChatterMateを作ったのは、目にしたチャットボット基盤が、どれも既存の仕組みにAIをはめ込んでいたからです。最初からAIを中心に設計されたものはなく、AIの本当の力を使っているものもありませんでした。ChatterMateはAI時代のために作られています。すぐに導入でき、作業の大半はAIが担い、チームは人が必要な会話に時間を使えます。ほかの人が作り直さなくて済むように、オープンソースにしました。",
      zh: "我开发 ChatterMate，是因为我看到的聊天机器人平台都在把 AI 塞进已有的东西里。没有一个从一开始就围绕 AI 设计，也没有一个用上了 AI 的真正能力。ChatterMate 是为 AI 时代打造的：部署很快，大部分工作由 AI 完成，你的团队可以把时间留给真正需要人来处理的对话。我把它开源，是为了让别人不必重新发明一遍。",
      ar: "بنيتُ ChatterMate لأن منصات روبوتات الدردشة التي رأيتها كانت تُدخل الذكاء الاصطناعي في ما لديها أصلًا. لم تُصمَّم أي منها حول الذكاء الاصطناعي من البداية، ولم تستفد أي منها من قدراته الحقيقية. صُمّم ChatterMate لعصر الذكاء الاصطناعي: إعداده سريع، ويتولى الذكاء الاصطناعي معظم العمل، ويستعيد فريقك وقته للمحادثات التي تحتاج إلى إنسان. جعلته مفتوح المصدر كي لا يضطر غيري إلى اختراعه من جديد.",
      ko: "ChatterMate를 만든 이유는 제가 본 챗봇 플랫폼들이 이미 있던 것에 AI를 끼워 넣고 있었기 때문입니다. 처음부터 AI를 중심으로 설계된 곳도, AI의 진짜 능력을 활용하는 곳도 없었습니다. ChatterMate는 AI 시대를 위해 만들었습니다. 빠르게 설정할 수 있고, 대부분의 일은 AI가 처리하며, 팀은 사람이 필요한 대화에 쓸 시간을 되찾습니다. 다른 사람이 다시 만들지 않아도 되도록 오픈 소스로 공개했습니다.",
    },
    fullQuote: {
      en: ["I built ChatterMate because the chatbot platforms I saw were fitting AI into whatever they already had. None of them was designed around AI from the start, and none used what it can really do. ChatterMate is built for the AI era: it’s quick to set up, the AI handles most of the work, and your team gets its time back for the conversations that need a person. I made it open source so others don’t have to reinvent it."],
      de: ["Ich habe ChatterMate gebaut, weil die Chatbot-Plattformen, die ich sah, KI in das einpassten, was sie schon hatten. Keine war von Anfang an um KI herum entworfen, und keine nutzte, was KI wirklich kann. ChatterMate ist für das KI-Zeitalter gebaut: schnell eingerichtet, die KI übernimmt den größten Teil der Arbeit, und Ihr Team gewinnt Zeit für die Gespräche, die einen Menschen brauchen. Ich habe es als Open Source veröffentlicht, damit andere es nicht neu erfinden müssen."],
      fr: ["J’ai créé ChatterMate parce que les plateformes de chatbot que je voyais ajoutaient l’IA à ce qu’elles avaient déjà. Aucune n’avait été conçue autour de l’IA dès le départ, et aucune n’exploitait ce qu’elle sait vraiment faire. ChatterMate est conçu pour l’ère de l’IA : il se met en place vite, l’IA fait l’essentiel du travail et votre équipe récupère du temps pour les conversations qui demandent une personne. Je l’ai publié en open source pour que d’autres n’aient pas à le réinventer."],
      es: ["Creé ChatterMate porque las plataformas de chatbot que veía encajaban la IA en lo que ya tenían. Ninguna se había diseñado desde el principio en torno a la IA y ninguna aprovechaba lo que realmente puede hacer. ChatterMate está hecho para la era de la IA: se configura rápido, la IA hace la mayor parte del trabajo y tu equipo recupera tiempo para las conversaciones que necesitan a una persona. Lo publiqué como código abierto para que otros no tengan que reinventarlo."],
      pt: ["Criei o ChatterMate porque as plataformas de chatbot que eu via encaixavam a IA no que já tinham. Nenhuma foi projetada desde o início em torno da IA, e nenhuma usava o que ela realmente sabe fazer. O ChatterMate foi feito para a era da IA: é rápido de configurar, a IA cuida da maior parte do trabalho e sua equipe ganha tempo para as conversas que precisam de uma pessoa. Publiquei como código aberto para que outros não precisem reinventá-lo."],
      ja: ["私がChatterMateを作ったのは、目にしたチャットボット基盤が、どれも既存の仕組みにAIをはめ込んでいたからです。最初からAIを中心に設計されたものはなく、AIの本当の力を使っているものもありませんでした。ChatterMateはAI時代のために作られています。すぐに導入でき、作業の大半はAIが担い、チームは人が必要な会話に時間を使えます。ほかの人が作り直さなくて済むように、オープンソースにしました。"],
      zh: ["我开发 ChatterMate，是因为我看到的聊天机器人平台都在把 AI 塞进已有的东西里。没有一个从一开始就围绕 AI 设计，也没有一个用上了 AI 的真正能力。ChatterMate 是为 AI 时代打造的：部署很快，大部分工作由 AI 完成，你的团队可以把时间留给真正需要人来处理的对话。我把它开源，是为了让别人不必重新发明一遍。"],
      ar: ["بنيتُ ChatterMate لأن منصات روبوتات الدردشة التي رأيتها كانت تُدخل الذكاء الاصطناعي في ما لديها أصلًا. لم تُصمَّم أي منها حول الذكاء الاصطناعي من البداية، ولم تستفد أي منها من قدراته الحقيقية. صُمّم ChatterMate لعصر الذكاء الاصطناعي: إعداده سريع، ويتولى الذكاء الاصطناعي معظم العمل، ويستعيد فريقك وقته للمحادثات التي تحتاج إلى إنسان. جعلته مفتوح المصدر كي لا يضطر غيري إلى اختراعه من جديد."],
      ko: ["ChatterMate를 만든 이유는 제가 본 챗봇 플랫폼들이 이미 있던 것에 AI를 끼워 넣고 있었기 때문입니다. 처음부터 AI를 중심으로 설계된 곳도, AI의 진짜 능력을 활용하는 곳도 없었습니다. ChatterMate는 AI 시대를 위해 만들었습니다. 빠르게 설정할 수 있고, 대부분의 일은 AI가 처리하며, 팀은 사람이 필요한 대화에 쓸 시간을 되찾습니다. 다른 사람이 다시 만들지 않아도 되도록 오픈 소스로 공개했습니다."],
    },
  },
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, dockerDeploy: true, chatWidget: true, sharedInbox: true, localLlm: true },
  lastVerifiedDate: '2026-12-17',
  lastUpstreamUpdate: '2026-12-16', // release v1.0.43
  lastUpstreamUpdateSource: 'https://github.com/chattermate/chattermate.chat',
}
