// "Best X" list pages (wave-1 list plan, 2026-12-26): each list page ends with a self-filling table of every reviewed
// directory app that matches the list's filter, built from the tool records (see buildListRoundupData in compare-data.ts).
// The hand-written part of a list (picks, advice) never reads this file; only the table and the app counts in the text do.
//
// One entry per list page, keyed by the page's URL slug. `cats` = category tags that put an app on the list;
// `plat` = optional platform filter (device lists); `include` / `exclude` = per-app overrides after checking the app itself.
import type { OSKey } from './apps/types'

export interface ListRoundupFilter {
  cats: string[]
  plat?: OSKey
  /** Free-and-open-source lists: only apps with price "free" and a plain standard open-source licence label (see isPlainOpenSourceLicense). */
  openSource?: boolean
  /** "Runs on your own device" lists: only apps whose record says the model runs locally (locality 'local'; hybrid apps are left out). */
  localOnly?: boolean
  /** Guide pages: extra common columns after price, licence, platforms and runs. */
  columns?: Array<'interfaces'>
  include?: string[]
  exclude?: string[]
}

// A licence label counts as plain open source only when the whole label is a standard licence name (optionally "OR" / "/" pairs),
// so labels with extra terms, source-available, custom or proprietary parts ("Apache 2.0 (variant)", "MIT (core) + Enterprise") never match.
const PLAIN_OSS =
  /^(MIT|ISC|Unlicense|Apache[ -]2\.0|AGPL[ -]3\.0(-only|-or-later)?|GPL[ -]?[23](\.0)?(-only|-or-later)?|LGPL[ -]?[23](\.\d)?(-only|-or-later)?|BSD[ -][23][ -]Clause|MPL[ -]2\.0|EUPL-1\.2|(MIT|Apache[ -]2\.0)( OR | or | \/ )(MIT|Apache[ -]2\.0))( \(models carry their own licen[cs]es\))?$/i

export function isPlainOpenSourceLicense(raw: string | undefined | null): boolean {
  return !!raw && PLAIN_OSS.test(raw.trim())
}

export const LIST_ROUNDUP: Record<string, ListRoundupFilter> = {
  'best-offline-speech-to-text-apps': { cats: ['speech-to-text'] },
  'best-offline-dictation-apps': { cats: ['dictation'] },
  'best-local-ai-personal-assistants': { cats: ['personal-assistants'] },
  'best-local-ai-meeting-notes-apps': { cats: ['meeting-notes'] },
  'best-local-inference-engines': { cats: ['inference-engines'] },
  'best-local-ai-chat-apps': { cats: ['general-chat-clients'] },
  'best-local-ai-search-apps': { cats: ['local-search'] },
  'best-local-mcp-servers': { cats: ['mcp-servers-skills'] },
  'best-local-ai-agents': { cats: ['autonomous-agents'] },
  'best-offline-translation-apps': { cats: ['translation'] },
  'best-local-ai-notes-apps': { cats: ['notes-integrations'] },
  'best-local-computer-use-agents': { cats: ['computer-browser-agents'] },
  'best-local-ai-code-assistants': { cats: ['code-assistants-ide-plugins'] },
  'best-local-image-generation-apps': { cats: ['image-generation'] },
  'best-local-photo-editing-upscaling-apps': { cats: ['editing-upscaling'], exclude: ['davinci-resolve-studio', 'topaz-video', 'vapourkit', 'videoproc-converter-ai', 'crisp-video', 'frameshift', 'alh-pro', 'funclip', 'subtitle-edit', 'koharu', 'manga-image-translator'] },
  'best-local-terminal-coding-agents': { cats: ['terminal-coding-agents'] },
  'best-local-text-to-speech-apps': { cats: ['text-to-speech'] },
  'best-local-ocr-apps': { cats: ['ocr-document-parsing'], include: ['snow-shot', 'stranslate', 'ollama-vision-models'] },
  'best-local-ai-photo-libraries': { cats: ['photo-libraries'] },
  'best-local-subtitle-dubbing-apps': { cats: ['subtitles-dubbing'] },
  'best-local-ai-workflow-builders': { cats: ['workflow-node-builders'] },
  'best-local-ai-writing-apps': { cats: ['writing-email'] },
  'best-local-ai-video-editing-apps': { cats: ['video-editing'] },
  'best-local-ai-music-audio-apps': { cats: ['music-audio', 'stem-separation-cleanup'] },
  'best-local-video-generation-apps': { cats: ['video-generation'] },
  'best-local-voice-cloning-apps': { cats: ['voice-cloning'] },
  'best-local-ai-security-camera-apps': { cats: ['security-cameras-nvr'], include: ['home-generative-agent', 'nuxiva'] },
  'best-local-ai-apps-for-windows': { cats: ['image-generation', 'runtimes-managers', 'one-click-installers', 'ocr-document-parsing'], plat: 'win', include: ['vibe-transcribe', 'anythingllm', 'inferpal', 'yogurt'] },
  'best-local-ai-roleplay-companion-apps': { cats: ['roleplay-companions'] },
  'best-local-ai-apps-for-linux': { cats: ['runtimes-managers', 'image-generation', 'ai-code-editors', 'one-click-installers', 'terminal-chat-clients'], plat: 'linux', include: ['newelle', 'anythingllm', 'transcribe-offline', 'vocalinux', 'digikam'] },
  'best-local-ai-apps-for-ipad': { cats: ['general-chat-clients', 'speech-to-text', 'meeting-notes', 'notes-integrations', 'document-pdf-chat', 'editing-upscaling', 'image-generation', 'text-to-speech'], plat: 'ipados' },
  'best-local-ai-apps-for-raspberry-pi': { cats: ['inference-engines', 'voice-assistants', 'personal-assistants', 'multi-agent-orchestration', 'ocr-document-parsing', 'photo-libraries', 'security-cameras-nvr', 'translation'], plat: 'rpi', include: ['whisper-cpp'] },
  'best-free-open-source-local-ai-apps': { cats: ['image-generation', 'document-pdf-chat', 'local-search', 'text-to-speech'], openSource: true, include: ['ensu', 'ollama', 'vibe-transcribe', 'nanocoder'] },
  'best-offline-speech-to-text-apps-for-iphone': { cats: ['speech-to-text'], plat: 'ios', exclude: ['shiyin', 'yogurt', 'voz', 'voquill', 'sokuji'] },
  'best-offline-speech-to-text-apps-for-mac': { cats: ['speech-to-text'], plat: 'mac', exclude: ['diariz', 'vexa', 'voz', 'ultrajournal', 'exprism', 'perfect-memory', 'baocut', 'audiototext', 'transub', 'openscribe', 'voicebox', 'voicestudio', 'audiosmith', 'izwi', 'univocal'] },
  'best-offline-speech-to-text-apps-for-windows': { cats: ['speech-to-text'], plat: 'win', exclude: ['audiototext', 'speechbrain', 'funasr', 'voz', 'willow-inference-server', 'izwi', 'text-grab', 'voicebox', 'voicestudio', 'pandrator', 'exprism', 'ultrajournal', 'baocut', 'rescript', 'sokuji', 'vexa', 'diariz', 'shiyin', 'openscribe'] },
  'best-offline-dictation-apps-for-android': { cats: ['dictation'], plat: 'android', exclude: ['voltip', 'voquill', 'notely-voice'] },
  'best-offline-dictation-apps-for-iphone': { cats: ['dictation'], plat: 'ios', exclude: ['openless', 'yogurt', 'voquill'] },
  'best-offline-dictation-apps-for-mac': { cats: ['dictation'], plat: 'mac', exclude: ['doodlenote', 'yogurt', 'minutes', 'mediachef', 'voicebox', 'voicestudio', 'nativ', 'loyal-ai'] },
  'best-offline-dictation-apps-for-windows': { cats: ['dictation'], plat: 'win', exclude: ['quobi', 'voibe', 'sprich', 'loyal-ai', 'hovor', 'doodlenote', 'yogurt', 'mediachef', 'minutes', 'voicebox', 'voicestudio'] },
  'best-local-ai-notes-apps-for-mac': { cats: ['notes-integrations'], plat: 'mac', exclude: ['basic-memory', 'grimoire', 'papersgpt', 'synthadoc', 'kuku', 'affine'] },
  'best-local-ai-meeting-notes-apps-for-iphone': { cats: ['meeting-notes'], plat: 'ios', exclude: ['blitztext', 'hex', 'hovor', 'openwhispr', 'cicada', 'shiyin', 'nomily'] },
  'best-local-ai-meeting-notes-apps-for-mac': { cats: ['meeting-notes'], plat: 'mac', exclude: ['blitztext', 'hovor', 'enviouswispr', 'speakoflow', 'loyal-ai', 'openscribe', 'audioscript', 'cicada', 'transcriptionsuite', 'diariz', 'vexa', 'memo-ai', 'perfect-memory'] },
  'best-local-ai-personal-assistants-for-android': { cats: ['personal-assistants'], plat: 'android', exclude: ['nullclaw', 'inbox-zero'] },
  'best-local-ai-personal-assistants-for-iphone': { cats: ['personal-assistants'], plat: 'ios', exclude: ['on-device-ai-translator'] },
  'best-local-ai-personal-assistants-for-mac': { cats: ['personal-assistants'], plat: 'mac', exclude: ['ai-notebook', 'anarlog', 'backglance', 'better-vault', 'dayflow', 'freestyle', 'humla', 'joebro', 'loyal-ai', 'meetily', 'memmy-agent', 'open-notebook', 'perfect-memory', 'second-me', 'selene', 'siyuan', 'super-agent-party', 'timesheetme'] },
  'best-local-ai-personal-assistants-for-windows': { cats: ['personal-assistants'], plat: 'win', exclude: ['ai-notebook', 'anarlog', 'asiden', 'backglance', 'better-vault', 'freestyle', 'joebro', 'loyal-ai', 'meetily', 'memmy-agent', 'open-notebook', 'perfect-memory', 'second-me', 'selene', 'siyuan', 'super-agent-party', 'timesheetme'] },
  'best-local-ai-meeting-notes-apps-for-windows': { cats: ['meeting-notes'], plat: 'win', exclude: ['audioscript', 'blitztext', 'hex', 'hovor', 'voibe', 'loyal-ai', 'openscribe', 'cicada', 'vexa', 'diariz'] },
  'best-local-ai-meeting-notes-apps-open-source': { cats: ['meeting-notes'], openSource: true, include: ['meetily', 'anarlog', 'humla', 'doodlenote', 'shiyin'], exclude: ['audioscript', 'cicada', 'openscribe', 'hex', 'blitztext', 'enviouswispr', 'transcriptionsuite'] },
  'best-local-mcp-servers-for-mac': { cats: ['mcp-servers-skills'], plat: 'mac' },
  'best-local-mcp-servers-for-windows': { cats: ['mcp-servers-skills'], plat: 'win' },
  'best-local-mcp-servers-for-linux': { cats: ['mcp-servers-skills'], plat: 'linux', exclude: ['5ire', 'autoclip', 'cozyclay', 'kelivo', 'kition', 'masscode', 'minutes', 'mirobody', 'next-ai-draw-io', 'nowen-note', 'openchatcut', 'openhuman', 'openwork', 'papersgpt', 'pygpt', 'quantdinger', 'solomd', 'trendradar', 'yovoice'] },
  'best-local-mcp-servers-offline': { cats: ['mcp-servers-skills'], localOnly: true, include: ['uteke'], exclude: ['loci-ai', 'yovoice'] },
  'best-local-chat-with-documents-apps-for-android': { cats: ['document-pdf-chat'], plat: 'android', include: ['kernelai', 'off-grid-ai'], exclude: ['solomd', 'synaplan'] },
  'best-local-chat-with-documents-apps-for-mac': { cats: ['document-pdf-chat'], plat: 'mac', exclude: ['presenton', 'genoffice', 'guaardvark', 'stratosort', 'rag-assistant-for-zotero', 'synthadoc', 'stella', 'return-editor', 'newelle', 'solomd', 'local-ai-notes', 'morphik-core', 'openrag', 'quivr'] },
  'best-local-chat-with-documents-apps-for-windows': { cats: ['document-pdf-chat'], plat: 'win', exclude: ['presenton', 'genoffice', 'guaardvark', 'stratosort', 'rag-assistant-for-zotero', 'synthadoc', 'stella', 'return-editor', 'solomd', 'morphik-core', 'openrag'] },
  'local-ai-speech-to-text-apps-compared': { cats: ['speech-to-text'], columns: ['interfaces'] },
  'best-local-ai-chat-apps-for-linux': { cats: ['general-chat-clients'], plat: 'linux', exclude: ['panelize', 'conduit', 'nosignal-ai', 'capka', 'lumabrowser'] },
  'best-local-ai-chat-apps-open-source': { cats: ['general-chat-clients'], openSource: true, include: ['jan'], exclude: ['panelize', 'lumabrowser', 'capka', 'fabric', 'open-science-desktop'] },
  'best-local-ai-chat-apps-offline': { cats: ['general-chat-clients'], localOnly: true, exclude: ['anythingllm-mobile', 'arbiter', 'chapper', 'phantasm', 'tina', 'enchanted', 'radostllm', 'nosignal-ai', 'lumabrowser', 'page-assist', 'inferencer'] },
  'best-local-ai-agents-for-mac': { cats: ['autonomous-agents'], plat: 'mac', exclude: ['agentic-inbox', 'aurora-sre', 'holmesgpt', 'openhack', 'pentagi', 'strix', 'vigil-soc', 'tradingagents', 'phone-harness', 'orbi', 'nanobrowser', 'webbrain', 'browser-use', 'skyvern', 'bisheng', 'paperclip', 'multica', 'loci-ai'] },
  'best-local-ai-agents-for-windows': { cats: ['autonomous-agents'], plat: 'win', exclude: ['holmesgpt', 'pentagi', 'strix', 'phone-harness', 'nanobrowser', 'webbrain', 'browser-use', 'skyvern', 'bisheng', 'multica', 'loci-ai'] },
  'best-local-ai-agents-open-source': { cats: ['autonomous-agents'], openSource: true, include: ['abu'], exclude: ['aurora-sre', 'holmesgpt', 'strix', 'openhack', 'vigil-soc', 'pentagi', 'tradingagents', 'phone-harness', 'mika', 'seekerclaw', 'nanobrowser', 'webbrain', 'browser-use', 'skyvern', 'orbi', 'paperclip', 'multica', 'agenta', 'paca', 'bisheng', 'helix', 'loci-ai'] },
  'best-local-computer-use-agents-for-mac': { cats: ['computer-browser-agents'], plat: 'mac', exclude: ['loci-ai', 'nativemind', 'observer-ai', 'phone-harness', 'sentient-os'] },
  'local-ai-dictation-apps-compared': { cats: ['dictation'], columns: ['interfaces'] },
  'best-local-inference-engines-for-mac': { cats: ['inference-engines'], plat: 'mac', exclude: ['loci-ai', 'roboflow-inference', 'cog', 'ramen'] },
  'best-local-inference-engines-for-windows': { cats: ['inference-engines'], plat: 'win', exclude: ['loci-ai', 'roboflow-inference', 'cog', 'ramen'] },
  'best-local-ai-photo-libraries-for-mac': { cats: ['photo-libraries'], plat: 'mac', exclude: ['pictaria-server', 'pixafind'] },
  'local-ai-meeting-notes-apps-compared': { cats: ['meeting-notes'], columns: ['interfaces'] },
  'best-local-ocr-apps-for-mac': { cats: ['vision-ocr', 'ocr-document-parsing'], plat: 'mac', exclude: ['ai-file-sorter', 'digikam', 'ente-photos', 'excire-foto', 'facet', 'home-gallery', 'idefics', 'librephotos', 'llava', 'local-lens', 'mylio-photos', 'orcah-studio', 'photoprism', 'pictaria-server', 'pictopy', 'pixlstash', 'roboflow-inference', 'tonfotos', 'trailsnap'] },
  'best-local-ocr-apps-for-windows': { cats: ['vision-ocr', 'ocr-document-parsing'], plat: 'win', exclude: ['acdsee-photo-studio-ultimate', 'ai-file-sorter', 'digikam', 'ente-photos', 'excire-foto', 'facet', 'home-gallery', 'idefics', 'librephotos', 'llava', 'local-lens', 'mylio-photos', 'photoprism', 'pictopy', 'pixlstash', 'roboflow-inference', 'tonfotos', 'trailsnap'] },
  'local-ai-agents-compared': { cats: ['autonomous-agents'], columns: ['interfaces'] },
  'local-ai-personal-assistants-compared': { cats: ['personal-assistants'], columns: ['interfaces'] },
  'best-local-ai-search-apps-for-mac': { cats: ['local-search'], plat: 'mac', exclude: ['ai-file-sorter', 'backglance', 'dayflow', 'inboxly', 'hyperlink-nexa', 'excire-foto', 'facet', 'home-gallery', 'librephotos', 'mylio-photos', 'photoprism', 'pictopy', 'pixlstash', 'tonfotos', 'trailsnap', 'orcah-studio'] },
  'best-local-ai-search-apps-for-windows': { cats: ['local-search'], plat: 'win', exclude: ['ai-file-sorter', 'backglance', 'excire-foto', 'facet', 'home-gallery', 'hyperlink-nexa', 'librephotos', 'mylio-photos', 'photoprism', 'pictopy', 'pixlstash', 'tonfotos', 'trailsnap'] },
  'best-local-ai-search-apps-open-source': { cats: ['local-search'], openSource: true, exclude: ['ai-file-sorter', 'backglance', 'facet', 'home-gallery', 'immich', 'librephotos', 'meme-search', 'photonix', 'photoview', 'pictopy', 'pixlstash', 'trailsnap'] },
  'local-mcp-servers-compared': { cats: ['mcp-servers-skills'], columns: ['interfaces'] },
  'best-local-image-generation-apps-for-mac': { cats: ['image-generation'], plat: 'mac', exclude: ['animatediff', 'controlnet', 'stable-diffusion'] },
  'best-local-photo-editing-upscaling-apps-for-mac': { cats: ['editing-upscaling'], plat: 'mac', exclude: ['davinci-resolve-studio', 'topaz-video', 'vapourkit', 'videoproc-converter-ai', 'crisp-video', 'frameshift', 'alh-pro', 'funclip', 'subtitle-edit', 'koharu', 'manga-image-translator'] },
  'best-local-photo-editing-upscaling-apps-for-windows': { cats: ['editing-upscaling'], plat: 'win', exclude: ['davinci-resolve-studio', 'topaz-video', 'vapourkit', 'videoproc-converter-ai', 'crisp-video', 'frameshift', 'alh-pro', 'funclip', 'subtitle-edit', 'koharu', 'manga-image-translator'] },
  'best-local-ai-photo-libraries-for-windows': { cats: ['photo-libraries'], plat: 'win', exclude: ['pixafind'] },
  'best-local-text-to-speech-apps-for-windows': { cats: ['text-to-speech'], plat: 'win', exclude: ['baocut', 'applio', 'willow-inference-server', 'openai-edge-tts'] },
  'best-local-text-to-speech-apps-open-source': { cats: ['text-to-speech'], openSource: true, include: ['mirli', 'localtext2voice'], exclude: ['applio', 'willow-inference-server', 'openai-edge-tts', 'speechbrain'] },
  'best-local-ai-roleplay-companion-apps-for-windows': { cats: ['roleplay-companions'], plat: 'win', exclude: ['backyard-ai', 'synfu'] },
  'local-ai-notes-apps-compared': { cats: ['notes-integrations'], columns: ['interfaces'] },
  'best-local-ai-code-assistants-for-mac': { cats: ['code-assistants-ide-plugins'], plat: 'mac', exclude: ['libredb-studio', 'aqbot', 'skales', 'dodaios', 'ecc'], include: ['draggy'] },
  'best-local-ai-code-assistants-for-windows': { cats: ['code-assistants-ide-plugins'], plat: 'win', exclude: ['libredb-studio', 'aqbot', 'skales', 'dodaios', 'ecc'], include: ['draggy', 'terax'] },
  'best-local-ai-code-assistants-open-source': { cats: ['code-assistants-ide-plugins'], openSource: true, include: ['twinny', 'kilo-code', 'zed', 'draggy'], exclude: ['libredb-studio', 'aqbot', 'dodaios', 'cc-switch', 'pi-desktop'] },
  'local-ai-search-apps-compared': { cats: ['local-search'], columns: ['interfaces'], exclude: ['ai-file-sorter'] },
  'best-offline-translation-apps-for-mac': { cats: ['translation'], plat: 'mac', exclude: ['inboxly', 'transub'] },
  'best-offline-translation-apps-for-windows': { cats: ['translation'], plat: 'win', exclude: ['rikai-translate'] },
  'best-offline-translation-apps-open-source': { cats: ['translation'], openSource: true, exclude: ['rikai-translate', 'dodari'] },
  'local-ai-computer-use-agents-compared': { cats: ['computer-browser-agents'], columns: ['interfaces'] },
  'local-ai-terminal-coding-agents-compared': { cats: ['terminal-coding-agents'], columns: ['interfaces'] },
  'local-llm-routers-gateways-compared': { cats: ['routers-gateways'], columns: ['interfaces'] },
  'local-ai-agent-memory-compared': { cats: ['agent-memory'], columns: ['interfaces'] },
  'local-ai-photo-libraries-compared': { cats: ['photo-libraries'], columns: ['interfaces'] },
  'local-ai-multi-agent-orchestration-compared': { cats: ['multi-agent-orchestration'], columns: ['interfaces'], include: ['langgraph', 'microsoft-agent-framework', 'semantic-kernel', 'rapr-ai'], exclude: ['holaos'] },
  'best-local-ai-writing-apps-for-mac': { cats: ['writing-email'], plat: 'mac', exclude: ['dossier', 'open-science-desktop', 'loyal-ai', 'text-generator', 'rowboat', 'gaia', 'flymd'] },
  'best-local-ai-writing-apps-for-windows': { cats: ['writing-email'], plat: 'win', exclude: ['loyal-ai', 'open-science-desktop', 'onlyoffice-docs', 'text-generator', 'rowboat', 'gaia', 'flymd', 'beetroot'] },
  'best-local-terminal-coding-agents-for-mac': { cats: ['terminal-coding-agents'], plat: 'mac', exclude: ['claude-command-center', 'cloud-cli', 'codeg', 'mindfs', 'munder-difflin', 'openchamber', 'valo', 'eca', 'loors', 'blackbox-ai', 'terax', 'openbitfun'] },
  'best-local-terminal-coding-agents-for-windows': { cats: ['terminal-coding-agents'], plat: 'win', exclude: ['claude-command-center', 'cloud-cli', 'codeg', 'mindfs', 'munder-difflin', 'openchamber', 'valo', 'eca', 'loors', 'blackbox-ai', 'terax', 'openbitfun'] },
  'best-local-terminal-coding-agents-open-source': { cats: ['terminal-coding-agents'], openSource: true, include: ['codex-cli', 'opencode', 'jcode'], exclude: ['codeg', 'mindfs', 'openchamber', 'eca', 'shellgpt', 'terax'] },
  'best-local-ai-workflow-builders-for-mac': { cats: ['workflow-node-builders'], plat: 'mac', include: ['self-hosted-ai-starter-kit'], exclude: ['baserow', 'nocodb', 'comfyui', 'langbot', 'lonelynathan', 'inkeep-agents'] },
  'best-local-ai-workflow-builders-for-windows': { cats: ['workflow-node-builders'], plat: 'win', include: ['activepieces'], exclude: ['baserow', 'nocodb', 'comfyui', 'langbot', 'lonelynathan', 'inkeep-agents'] },
  'best-local-ai-workflow-builders-open-source': { cats: ['workflow-node-builders'], openSource: true, include: ['sim', 'dagu', 'kestra', 'activepieces', 'windmill'], exclude: ['comfyui', 'lonelynathan'] },
  'best-local-rag-frameworks-for-mac': { cats: ['rag-frameworks'], plat: 'mac', include: ['privategpt', 'langchain'], exclude: ['longmemory', 'vane', 'surfsense'] },
  'best-local-rag-frameworks-for-windows': { cats: ['rag-frameworks'], plat: 'win', include: ['privategpt', 'langchain'], exclude: ['longmemory', 'vane', 'surfsense'] },
  'best-local-rag-frameworks-for-linux': { cats: ['rag-frameworks'], plat: 'linux', include: ['privategpt', 'langchain', 'ragflow'], exclude: ['longmemory', 'vane', 'surfsense'] },
  'best-local-video-generation-apps-for-windows': { cats: ['video-generation'], plat: 'win', include: ['comfyui', 'friedrichai'], exclude: ['loci-ai', 'cozyclay', 'animatediff', 'arcreel', 'mold', 'localminidrama', 'openmontage'] },
  'best-local-ai-video-editing-apps-for-mac': { cats: ['video-editing'], plat: 'mac', exclude: ['moneyprinterturbo', 'short-video-factory', 'hyperframes', 'orcah-studio', 'reelsaw', 'exprism'] },
  'best-local-ai-video-editing-apps-for-windows': { cats: ['video-editing'], plat: 'win', exclude: ['moneyprinterturbo', 'short-video-factory', 'hyperframes', 'reelsaw'] },
  'best-local-ai-video-editing-apps-open-source': { cats: ['video-editing'], openSource: true, include: ['frameshift', 'vapourkit', 'openchatcut'], exclude: ['moneyprinterturbo', 'short-video-factory'] },
  'best-local-ai-music-audio-apps-for-mac': { cats: ['music-audio', 'stem-separation-cleanup'], plat: 'mac', exclude: ['minuspod', 'subwave'] },
  'best-local-ai-music-audio-apps-for-windows': { cats: ['music-audio', 'stem-separation-cleanup'], plat: 'win', exclude: ['minuspod', 'subwave'] },
  'best-local-ai-music-audio-apps-open-source': { cats: ['music-audio', 'stem-separation-cleanup'], openSource: true, include: ['audioghost-ai', 'mirli'], exclude: ['minuspod'] },
  'best-local-subtitle-dubbing-apps-for-mac': { cats: ['subtitles-dubbing'], plat: 'mac', include: ['whisper-mate', 'buzz-captions'], exclude: ['short-video-factory', 'autoclip', 'cutawan', 'moneyprinterturbo', 'openchatcut', 'baocut', 'audioscript', 'tomoru', 'sokuji', 'rescript', 'vidbee', 'transub', 'lingarr'] },
  'best-local-subtitle-dubbing-apps-for-windows': { cats: ['subtitles-dubbing'], plat: 'win', include: ['buzz-captions'], exclude: ['short-video-factory', 'autoclip', 'cutawan', 'moneyprinterturbo', 'openchatcut', 'baocut', 'audioscript', 'tomoru', 'sokuji', 'rescript', 'vidbee'] },
  'best-local-subtitle-dubbing-apps-open-source': { cats: ['subtitles-dubbing'], openSource: true, include: ['opencreator', 'buzz-captions'], exclude: ['short-video-factory', 'autoclip', 'cutawan', 'moneyprinterturbo', 'audioscript', 'tomoru', 'sokuji'] },
  'best-local-voice-cloning-apps-for-mac': { cats: ['voice-cloning'], plat: 'mac', exclude: ['xtts-v2', 'vieneu-tts'] },
  'best-local-voice-cloning-apps-for-windows': { cats: ['voice-cloning'], plat: 'win', exclude: ['xtts-v2'] },
  'best-local-voice-cloning-apps-open-source': { cats: ['voice-cloning'], openSource: true, include: ['vocello', 'voicestudio', 'mirli', 'localtext2voice'] },
  'local-ai-subtitles-dubbing-compared': { cats: ['subtitles-dubbing'], columns: ['interfaces'] },
  'best-local-chat-with-documents-apps': { cats: ['document-pdf-chat'], include: ['off-grid-ai', 'kernelai'], exclude: ['presenton', 'genoffice', 'guaardvark', 'stratosort', 'rag-assistant-for-zotero', 'synthadoc', 'stella', 'return-editor', 'solomd', 'synaplan', 'morphik-core', 'openrag', 'quivr'] },
  'best-local-rag-frameworks': { cats: ['rag-frameworks'], include: ['privategpt', 'langchain', 'ragflow'], exclude: ['longmemory', 'vane', 'surfsense'] },
  'best-local-ai-resume-builders': { cats: [], include: ['reactive-resume', 'resume-matcher', 'dossier'] },
  'best-local-ai-agent-frameworks': { cats: ['agent-frameworks'], exclude: ['atomic-chat', 'locally-uncensored', 'open-interpreter', 'cline', 'openhands', 'dify', 'web-search-mcp', 'multica', 'dreamserver', 'paperclip', 'mission-control', 'bloks', 'activepieces', 'hexabot', 'taskyon', 'pi-coding-agent', 'db-gpt', 'ruoyi-ai', 'fast-agent', 'goose', 'atomic-agent', 'rapr-ai'] },
}
