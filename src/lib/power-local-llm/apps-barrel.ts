// Power Local LLM — Local AI App Directory barrel.
// Phase 1 data migration — one ToolRecord per tool, generated from
// local-llm-software-directory-2026.ts. See plan:
// /Users/hanskuepper/.claude/plans/see-the-directory-page-virtual-cocke.md
//
// Mirrors the articles-barrel.ts / slugs.ts pattern used by every other
// content cluster in this repo, so existing auto-discovery conventions
// (validators, search-index scanning, etc.) can be pointed at this pair
// with minimal new code once Phase 2/3 wire it up.

import type { ToolRecord } from './apps/types'

import { app as app_ollama } from './apps/ollama'
import { app as app_llama_cpp } from './apps/llama-cpp'
import { app as app_vllm } from './apps/vllm'
import { app as app_localai } from './apps/localai'
import { app as app_tensorrt_llm } from './apps/tensorrt-llm'
import { app as app_mlc_llm } from './apps/mlc-llm'
import { app as app_sglang } from './apps/sglang'
import { app as app_exllamav2 } from './apps/exllamav2'
import { app as app_koboldcpp } from './apps/koboldcpp'
import { app as app_llamafile } from './apps/llamafile'
import { app as app_mlx_lm } from './apps/mlx-lm'
import { app as app_lm_studio } from './apps/lm-studio'
import { app as app_atomic_chat } from './apps/atomic-chat'
import { app as app_jan } from './apps/jan'
import { app as app_gpt4all } from './apps/gpt4all'
import { app as app_anythingllm } from './apps/anythingllm'
import { app as app_msty } from './apps/msty'
import { app as app_cherry_studio } from './apps/cherry-studio'
import { app as app_backyard_ai } from './apps/backyard-ai'
import { app as app_enchanted } from './apps/enchanted'
import { app as app_h2ogpt } from './apps/h2ogpt'
import { app as app_open_interpreter } from './apps/open-interpreter'
import { app as app_locally_uncensored } from './apps/locally-uncensored'
import { app as app_boltai } from './apps/boltai'
import { app as app_recursechat } from './apps/recursechat'
import { app as app_draw_things } from './apps/draw-things'
import { app as app_ekorbia } from './apps/ekorbia'
import { app as app_hanoki } from './apps/hanoki'
import { app as app_hilbertraum } from './apps/hilbertraum'
import { app as app_open_felix } from './apps/open-felix'
import { app as app_osaurus } from './apps/osaurus'
import { app as app_bobe } from './apps/bobe'
import { app as app_voxa } from './apps/voxa'
import { app as app_voxtmini } from './apps/voxtmini'
import { app as app_jarvis } from './apps/jarvis'
import { app as app_open_webui } from './apps/open-webui'
import { app as app_librechat } from './apps/librechat'
import { app as app_text_generation_webui } from './apps/text-generation-webui'
import { app as app_sillytavern } from './apps/sillytavern'
import { app as app_lobechat } from './apps/lobechat'
import { app as app_big_agi } from './apps/big-agi'
import { app as app_nextchat } from './apps/nextchat'
import { app as app_page_assist } from './apps/page-assist'
import { app as app_lastbrowser } from './apps/lastbrowser'
import { app as app_browseros } from './apps/browseros'
import { app as app_chatbox } from './apps/chatbox'
import { app as app_continue_dev } from './apps/continue-dev'
import { app as app_cline } from './apps/cline'
import { app as app_atlarix } from './apps/atlarix'
import { app as app_pearai } from './apps/pearai'
import { app as app_windsurf } from './apps/windsurf'
import { app as app_sourcegraph_cody } from './apps/sourcegraph-cody'
import { app as app_tabby } from './apps/tabby'
import { app as app_codegpt } from './apps/codegpt'
import { app as app_openhands } from './apps/openhands'
import { app as app_cursor } from './apps/cursor'
import { app as app_twinny } from './apps/twinny'
import { app as app_bodega_one_code } from './apps/bodega-one-code'
import { app as app_aider } from './apps/aider'
import { app as app_shellgpt } from './apps/shellgpt'
import { app as app_aichat } from './apps/aichat'
import { app as app_tgpt } from './apps/tgpt'
import { app as app_blackbox_ai } from './apps/blackbox-ai'
import { app as app_privategpt } from './apps/privategpt'
import { app as app_quivr } from './apps/quivr'
import { app as app_khoj } from './apps/khoj'
import { app as app_dify } from './apps/dify'
import { app as app_flowise } from './apps/flowise'
import { app as app_feeds_fun } from './apps/feeds-fun'
import { app as app_langflow } from './apps/langflow'
import { app as app_llamaindex } from './apps/llamaindex'
import { app as app_haystack } from './apps/haystack'
import { app as app_ragflow } from './apps/ragflow'
import { app as app_txtai } from './apps/txtai'
import { app as app_langchain } from './apps/langchain'
import { app as app_crewai } from './apps/crewai'
import { app as app_autogen } from './apps/autogen'
import { app as app_microsoft_agent_framework } from './apps/microsoft-agent-framework'
import { app as app_semantic_kernel } from './apps/semantic-kernel'
import { app as app_langgraph } from './apps/langgraph'
import { app as app_letta } from './apps/letta'
import { app as app_pydantic_ai } from './apps/pydantic-ai'
import { app as app_superagi } from './apps/superagi'
import { app as app_leon_ai } from './apps/leon-ai'
import { app as app_agent_zero } from './apps/agent-zero'
import { app as app_frona } from './apps/frona'
import { app as app_gpt_engineer } from './apps/gpt-engineer'
import { app as app_camel } from './apps/camel'
import { app as app_taskweaver } from './apps/taskweaver'
import { app as app_dspy } from './apps/dspy'
import { app as app_openclaw } from './apps/openclaw'
import { app as app_openhuman } from './apps/openhuman'
import { app as app_hermes_agent } from './apps/hermes-agent'
import { app as app_msty_go } from './apps/msty-go'
import { app as app_whisper_cpp } from './apps/whisper-cpp'
import { app as app_faster_whisper } from './apps/faster-whisper'
import { app as app_voz } from './apps/voz'
import { app as app_piper_tts } from './apps/piper-tts'
import { app as app_parrot } from './apps/parrot'
import { app as app_coqui_tts } from './apps/coqui-tts'
import { app as app_xtts_v2 } from './apps/xtts-v2'
import { app as app_bark } from './apps/bark'
import { app as app_styletts_2 } from './apps/styletts-2'
import { app as app_llava } from './apps/llava'
import { app as app_ollama_vision_models } from './apps/ollama-vision-models'
import { app as app_idefics } from './apps/idefics'
import { app as app_mlc_chat } from './apps/mlc-chat'
import { app as app_pocketpal_ai } from './apps/pocketpal-ai'
import { app as app_pocket_ai } from './apps/pocket-ai'
import { app as app_private_llm } from './apps/private-llm'
import { app as app_google_ai_edge_gallery } from './apps/google-ai-edge-gallery'
import { app as app_llm_farm } from './apps/llm-farm'
import { app as app_ollama_local_ai } from './apps/ollama-local-ai'
import { app as app_private_mind } from './apps/private-mind'
import { app as app_llm_hub } from './apps/llm-hub'
import { app as app_lm_playground } from './apps/lm-playground'
import { app as app_localmind } from './apps/localmind'
import { app as app_tokforge } from './apps/tokforge'
import { app as app_friedrichai } from './apps/friedrichai'
import { app as app_snug_protocol } from './apps/snug-protocol'
import { app as app_spiritbox_ultimate } from './apps/spiritbox-ultimate'
import { app as app_oscilla } from './apps/oscilla'
import { app as app_tina } from './apps/tina'
import { app as app_return_editor } from './apps/return-editor'
import { app as app_mlxhub } from './apps/mlxhub'
import { app as app_local_ai_chat_pocket } from './apps/local-ai-chat-pocket'
import { app as app_castmates } from './apps/castmates'
import { app as app_pajdo } from './apps/pajdo'
import { app as app_tecadrisebot } from './apps/tecadrisebot'
import { app as app_frankly_ai } from './apps/frankly-ai'
import { app as app_haplo_ai } from './apps/haplo-ai'
import { app as app_pixlstash } from './apps/pixlstash'
import { app as app_photoprism } from './apps/photoprism'
import { app as app_photoview } from './apps/photoview'
import { app as app_immich } from './apps/immich'
import { app as app_evershelf } from './apps/evershelf'
import { app as app_facet } from './apps/facet'
import { app as app_excire_foto } from './apps/excire-foto'
import { app as app_mylio_photos } from './apps/mylio-photos'
import { app as app_acdsee_photo_studio_ultimate } from './apps/acdsee-photo-studio-ultimate'
import { app as app_photomator } from './apps/photomator'
import { app as app_luminar_neo } from './apps/luminar-neo'
import { app as app_aftershoot } from './apps/aftershoot'
import { app as app_pixelmator_pro } from './apps/pixelmator-pro'
import { app as app_on1_photo_raw } from './apps/on1-photo-raw'
import { app as app_tonfotos } from './apps/tonfotos'
import { app as app_ai_file_sorter } from './apps/ai-file-sorter'
import { app as app_home_gallery } from './apps/home-gallery'
import { app as app_swerve_ai } from './apps/swerve-ai'
import { app as app_hiwaifu } from './apps/hiwaifu'
import { app as app_memoryai } from './apps/memoryai'
import { app as app_on_device_ai_translator } from './apps/on-device-ai-translator'
import { app as app_llamatik } from './apps/llamatik'
import { app as app_caelum } from './apps/caelum'
import { app as app_chaterminal } from './apps/chaterminal'
import { app as app_lm_mini } from './apps/lm-mini'
import { app as app_compass_local_ai } from './apps/compass-local-ai'
import { app as app_cloak_local_ai } from './apps/cloak-local-ai'
import { app as app_greencube } from './apps/greencube'
import { app as app_kai_9000 } from './apps/kai-9000'
import { app as app_laria } from './apps/laria'
import { app as app_blorple } from './apps/blorple'
import { app as app_obscurify } from './apps/obscurify'
import { app as app_genva } from './apps/genva'
import { app as app_whisper_notes } from './apps/whisper-notes'
import { app as app_aiko } from './apps/aiko'
import { app as app_weesper_transcribe } from './apps/weesper-transcribe'
import { app as app_wafflenote } from './apps/wafflenote'
import { app as app_thunai_edge } from './apps/thunai-edge'
import { app as app_loyal_ai } from './apps/loyal-ai'
import { app as app_brave_leo } from './apps/brave-leo'
import { app as app_qwenpaw } from './apps/qwenpaw'
import { app as app_lobsterai } from './apps/lobsterai'
import { app as app_vostlinx } from './apps/vostlinx'
import { app as app_outlier } from './apps/outlier'
import { app as app_readanydoc } from './apps/readanydoc'
import { app as app_chattermate } from './apps/chattermate'
import { app as app_pocketbot } from './apps/pocketbot'
import { app as app_chocky } from './apps/chocky'
import { app as app_nosignal_ai } from './apps/nosignal-ai'
import { app as app_local_ai_huaxiaoman } from './apps/local-ai-huaxiaoman'
import { app as app_locul } from './apps/locul'
import { app as app_exprism } from './apps/exprism'
import { app as app_vanta_client } from './apps/vanta-client'
import { app as app_diffusionbear } from './apps/diffusionbear'
import { app as app_amuse } from './apps/amuse'
import { app as app_keeploop } from './apps/keeploop'
import { app as app_davinci_resolve_studio } from './apps/davinci-resolve-studio'
import { app as app_raycast } from './apps/raycast'
import { app as app_enconvo } from './apps/enconvo'
import { app as app_kerlig } from './apps/kerlig'
import { app as app_immersive_translate } from './apps/immersive-translate'
import { app as app_chatwise } from './apps/chatwise'
import { app as app_utsuwa } from './apps/utsuwa'
import { app as app_thunderai } from './apps/thunderai'
import { app as app_stability_matrix } from './apps/stability-matrix'
import { app as app_guaardvark } from './apps/guaardvark'
import { app as app_topaz_photo } from './apps/topaz-photo'
import { app as app_upscayl } from './apps/upscayl'
import { app as app_topaz_gigapixel } from './apps/topaz-gigapixel'
import { app as app_unbagrnd } from './apps/unbagrnd'
import { app as app_alh_pro } from './apps/alh-pro'
import { app as app_phosphene } from './apps/phosphene'
import { app as app_llm_radar } from './apps/llm-radar'
import { app as app_docsgpt } from './apps/docsgpt'
import { app as app_notely_voice } from './apps/notely-voice'
import { app as app_voiceink } from './apps/voiceink'
import { app as app_superwhisper } from './apps/superwhisper'
import { app as app_typingmind } from './apps/typingmind'
import { app as app_brainsoup } from './apps/brainsoup'
import { app as app_yap_dictation } from './apps/yap-dictation'
import { app as app_phorminx } from './apps/phorminx'
import { app as app_bloks } from './apps/bloks'
import { app as app_vibe_transcribe } from './apps/vibe-transcribe'
import { app as app_open_wispr } from './apps/open-wispr'
import { app as app_localtext2voice } from './apps/localtext2voice'
import { app as app_dictate_keyboard } from './apps/dictate-keyboard'
import { app as app_speakoflow } from './apps/speakoflow'
import { app as app_futo_voice_input } from './apps/futo-voice-input'
import { app as app_macparakeet } from './apps/macparakeet'
import { app as app_dicta_actnow } from './apps/dicta-actnow'
import { app as app_murmure } from './apps/murmure'
import { app as app_voicetypr } from './apps/voicetypr'
import { app as app_smart_second_brain } from './apps/smart-second-brain'
import { app as app_openchatcut } from './apps/openchatcut'
import { app as app_miosub } from './apps/miosub'
import { app as app_smartsub } from './apps/smartsub'
import { app as app_note_companion } from './apps/note-companion'
import { app as app_appflowy } from './apps/appflowy'
import { app as app_writeopia } from './apps/writeopia'
import { app as app_everywhere } from './apps/everywhere'
import { app as app_notegen } from './apps/notegen'
import { app as app_airunner } from './apps/airunner'
import { app as app_orcah_studio } from './apps/orcah-studio'
import { app as app_affine } from './apps/affine'
import { app as app_grist } from './apps/grist'
import { app as app_silverbullet } from './apps/silverbullet'
import { app as app_netron } from './apps/netron'
import { app as app_turnstone } from './apps/turnstone'
import { app as app_lekh_ai } from './apps/lekh-ai'
import { app as app_colloqio } from './apps/colloqio'
import { app as app_local_by_base_compute } from './apps/local-by-base-compute'
import { app as app_apfel } from './apps/apfel'
import { app as app_docmost } from './apps/docmost'
import { app as app_localsr } from './apps/localsr'
import { app as app_mercury_cli } from './apps/mercury-cli'
import { app as app_localbrief } from './apps/localbrief'
import { app as app_vegaflow } from './apps/vegaflow'
import { app as app_localdive } from './apps/localdive'
import { app as app_dux } from './apps/dux'
import { app as app_media_search } from './apps/media-search'
import { app as app_arden } from './apps/arden'
import { app as app_openflowkit } from './apps/openflowkit'
import { app as app_kiln } from './apps/kiln'
import { app as app_pygpt } from './apps/pygpt'
import { app as app_qownnotes } from './apps/qownnotes'
import { app as app_kelivo } from './apps/kelivo'
import { app as app_applio } from './apps/applio'
import { app as app_chainner } from './apps/chainner'
import { app as app_topaz_video } from './apps/topaz-video'
import { app as app_5ire } from './apps/5ire'
import { app as app_selene } from './apps/selene'
import { app as app_short_video_factory } from './apps/short-video-factory'
import { app as app_kangaroo } from './apps/kangaroo'
import { app as app_codepilot } from './apps/codepilot'
import { app as app_row_bot } from './apps/row-bot'
import { app as app_chat2db } from './apps/chat2db'
import { app as app_pinokio } from './apps/pinokio'
import { app as app_deepchat } from './apps/deepchat'
import { app as app_open_notebook } from './apps/open-notebook'
import { app as app_kotaemon } from './apps/kotaemon'
import { app as app_librephotos } from './apps/librephotos'
import { app as app_pictaria_server } from './apps/pictaria-server'
import { app as app_frigate } from './apps/frigate'
import { app as app_gpt_researcher } from './apps/gpt-researcher'
import { app as app_fish_speech } from './apps/fish-speech'
import { app as app_mtplx } from './apps/mtplx'
import { app as app_amical } from './apps/amical'
import { app as app_argos_translate } from './apps/argos-translate'
import { app as app_linguister } from './apps/linguister'
import { app as app_dayflow } from './apps/dayflow'
import { app as app_ai_notebook } from './apps/ai-notebook'
import { app as app_obscura } from './apps/obscura'
import { app as app_univocal } from './apps/univocal'
import { app as app_openmausbot } from './apps/openmausbot'
import { app as app_stirling_pdf } from './apps/stirling-pdf'
import { app as app_stratosort } from './apps/stratosort'
import { app as app_sprich } from './apps/sprich'
import { app as app_weesper_neon_flow } from './apps/weesper-neon-flow'
import { app as app_whispy } from './apps/whispy'
import { app as app_pixafind } from './apps/pixafind'
import { app as app_refto } from './apps/refto'
import { app as app_rin_chat } from './apps/rin-chat'
import { app as app_sablate } from './apps/sablate'
import { app as app_cocoindex } from './apps/cocoindex'
import { app as app_opendataloader_pdf } from './apps/opendataloader-pdf'
import { app as app_nutrient } from './apps/nutrient'
import { app as app_docling } from './apps/docling'
import { app as app_marker } from './apps/marker'
import { app as app_mineru } from './apps/mineru'
import { app as app_unstructured } from './apps/unstructured'
import { app as app_anyllm } from './apps/anyllm'
import { app as app_local_ai_geetmark } from './apps/local-ai-geetmark'
import { app as app_local_ai_mail } from './apps/local-ai-mail'
import { app as app_pcai_photo_retouch } from './apps/pcai-photo-retouch'
import { app as app_honey_llm } from './apps/honey-llm'
import { app as app_secret_ai } from './apps/secret-ai'
import { app as app_layla } from './apps/layla'
import { app as app_maid } from './apps/maid'
import { app as app_chapper } from './apps/chapper'
import { app as app_rikkahub } from './apps/rikkahub'
import { app as app_anythingllm_mobile } from './apps/anythingllm-mobile'
import { app as app_enclave_ai } from './apps/enclave-ai'
import { app as app_liquid_apollo } from './apps/liquid-apollo'
import { app as app_noema } from './apps/noema'
import { app as app_ai_on_device } from './apps/ai-on-device'
import { app as app_locally_ai } from './apps/locally-ai'
import { app as app_arbiter } from './apps/arbiter'
import { app as app_loci_ai } from './apps/loci-ai'
import { app as app_stable_diffusion } from './apps/stable-diffusion'
import { app as app_comfyui } from './apps/comfyui'
import { app as app_automatic1111_webui } from './apps/automatic1111-webui'
import { app as app_invoke_ai } from './apps/invoke-ai'
import { app as app_fooocus } from './apps/fooocus'
import { app as app_stableswarmui } from './apps/stableswarmui'
import { app as app_controlnet } from './apps/controlnet'
import { app as app_real_esrgan } from './apps/real-esrgan'
import { app as app_animatediff } from './apps/animatediff'
import { app as app_smart_connections } from './apps/smart-connections'
import { app as app_copilot_for_obsidian } from './apps/copilot-for-obsidian'
import { app as app_text_generator } from './apps/text-generator'
import { app as app_logseq_copilot } from './apps/logseq-copilot'
import { app as app_bmo_chatbot } from './apps/bmo-chatbot'
import { app as app_joplin_ai } from './apps/joplin-ai'
import { app as app_autogpt } from './apps/autogpt'
import { app as app_babyagi } from './apps/babyagi'
import { app as app_metagpt } from './apps/metagpt'
import { app as app_agnai } from './apps/agnai'
import { app as app_risuai } from './apps/risuai'
import { app as app_rakugo } from './apps/rakugo'
import { app as app_second_me } from './apps/second-me'

// Section A + B additions from apps-to-add.md — approved 2026-09-05
import { app as app_goose } from './apps/goose'
import { app as app_zed } from './apps/zed'
import { app as app_lemonade } from './apps/lemonade'
import { app as app_foundry_local } from './apps/foundry-local'
import { app as app_amd_gaia } from './apps/amd-gaia'
import { app as app_atomic_agent } from './apps/atomic-agent'
import { app as app_dograh } from './apps/dograh'
import { app as app_kilo_code } from './apps/kilo-code'
import { app as app_opencode } from './apps/opencode'
import { app as app_maxkb } from './apps/maxkb'
import { app as app_runanywhere } from './apps/runanywhere'
import { app as app_nvidia_g_assist } from './apps/nvidia-g-assist'
import { app as app_hyperlink_nexa } from './apps/hyperlink-nexa'
import { app as app_github_copilot_cli_local } from './apps/github-copilot-cli-local'
import { app as app_atomic_bot } from './apps/atomic-bot'
import { app as app_odysseus } from './apps/odysseus'
import { app as app_exo } from './apps/exo'
import { app as app_gpustack } from './apps/gpustack'
import { app as app_onyx } from './apps/onyx'
import { app as app_phoneclaw } from './apps/phoneclaw'
import { app as app_ypipe } from './apps/ypipe'
import { app as app_n8n } from './apps/n8n'
import { app as app_off_grid_ai } from './apps/off-grid-ai'
import { app as app_toolneuron } from './apps/toolneuron'
import { app as app_diffusionbee } from './apps/diffusionbee'
import { app as app_easy_diffusion } from './apps/easy-diffusion'
import { app as app_localai_apexcreator } from './apps/localai-apexcreator'
import { app as app_macwhisper } from './apps/macwhisper'
import { app as app_aquavoice } from './apps/aquavoice'
import { app as app_solair_ai } from './apps/solair-ai'
import { app as app_docker_model_runner } from './apps/docker-model-runner'
import { app as app_on_device_ai } from './apps/on-device-ai'
import { app as app_aori } from './apps/aori'
import { app as app_rapr_ai } from './apps/rapr-ai'
import { app as app_chatty_mini } from './apps/chatty-mini'
import { app as app_unsloth } from './apps/unsloth'
import { app as app_llama_factory } from './apps/llama-factory'
import { app as app_litellm } from './apps/litellm'
import { app as app_multica } from './apps/multica'
import { app as app_nanobot } from './apps/nanobot'
import { app as app_vane } from './apps/vane'
import { app as app_agentic_inbox } from './apps/agentic-inbox'
import { app as app_aiclient2api } from './apps/aiclient2api'
import { app as app_baserow } from './apps/baserow'
import { app as app_firecrawl } from './apps/firecrawl'
import { app as app_xberg } from './apps/xberg'
import { app as app_blinko } from './apps/blinko'
import { app as app_surfsense } from './apps/surfsense'
import { app as app_strata } from './apps/strata'
import { app as app_basalt } from './apps/basalt'
import { app as app_splash } from './apps/splash'
import { app as app_coil } from './apps/coil'
import { app as app_phone_harness } from './apps/phone-harness'
import { app as app_kruvo } from './apps/kruvo'
import { app as app_localghost } from './apps/localghost'
import { app as app_llm_studio_go } from './apps/llm-studio-go'
import { app as app_openclient } from './apps/openclient'
import { app as app_zero1llm } from './apps/zero1llm'
import { app as app_mlx_audio } from './apps/mlx-audio'
import { app as app_speechbrain } from './apps/speechbrain'
import { app as app_handy } from './apps/handy'
import { app as app_fluidvoice } from './apps/fluidvoice'
import { app as app_openwhispr } from './apps/openwhispr'
import { app as app_voicebox } from './apps/voicebox'
import { app as app_krita_ai_diffusion } from './apps/krita-ai-diffusion'
import { app as app_localmcp } from './apps/localmcp'
import { app as app_libredb_studio } from './apps/libredb-studio'
import { app as app_openrag } from './apps/openrag'
import { app as app_arynwood_mcp } from './apps/arynwood-mcp'
import { app as app_localmindai } from './apps/localmindai'
import { app as app_murmur } from './apps/murmur'
import { app as app_fullmoon } from './apps/fullmoon'
import { app as app_reins } from './apps/reins'
import { app as app_conduit } from './apps/conduit'
import { app as app_phantasm } from './apps/phantasm'
import { app as app_openvoiceos } from './apps/openvoiceos'
import { app as app_hillnote } from './apps/hillnote'
import { app as app_memex } from './apps/memex'
import { app as app_trilium_notes } from './apps/trilium-notes'
import { app as app_ramen } from './apps/ramen'
import { app as app_llm_vision } from './apps/llm-vision'
import { app as app_picoclaw } from './apps/picoclaw'
import { app as app_scrypted } from './apps/scrypted'
import { app as app_screenpipe } from './apps/screenpipe'
import { app as app_dyad } from './apps/dyad'
import { app as app_genoffice } from './apps/genoffice'
import { app as app_modly } from './apps/modly'
import { app as app_open_generative_ai } from './apps/open-generative-ai'
import { app as app_labelme } from './apps/labelme'
import { app as app_openwork } from './apps/openwork'
import { app as app_airi } from './apps/airi'
import { app as app_inbox_zero } from './apps/inbox-zero'
import { app as app_inboxly } from './apps/inboxly'
import { app as app_browser_use } from './apps/browser-use'
import { app as app_nanobrowser } from './apps/nanobrowser'
import { app as app_pagegrok } from './apps/pagegrok'
import { app as app_cc_switch } from './apps/cc-switch'
import { app as app_ultimate_vocal_remover } from './apps/ultimate-vocal-remover'
import { app as app_skales } from './apps/skales'
import { app as app_halo } from './apps/halo'
import { app as app_yovoice } from './apps/yovoice'
import { app as app_voicestudio } from './apps/voicestudio'
import { app as app_open_science_desktop } from './apps/open-science-desktop'
import { app as app_cozyclay } from './apps/cozyclay'
import { app as app_papersgpt } from './apps/papersgpt'
import { app as app_solomd } from './apps/solomd'
import { app as app_nativ } from './apps/nativ'
import { app as app_newelle } from './apps/newelle'
import { app as app_oleafly } from './apps/oleafly'
import { app as app_rescript } from './apps/rescript'
import { app as app_minutes } from './apps/minutes'
import { app as app_doodlenote } from './apps/doodlenote'
import { app as app_sokuji } from './apps/sokuji'
import { app as app_aqbot } from './apps/aqbot'
import { app as app_lyonesse } from './apps/lyonesse'
import { app as app_open_llm_vtuber } from './apps/open-llm-vtuber'
import { app as app_presenton } from './apps/presenton'
import { app as app_buzz_captions } from './apps/buzz-captions'
import { app as app_logseq } from './apps/logseq'
import { app as app_anarlog } from './apps/anarlog'
import { app as app_perfect_memory } from './apps/perfect-memory'
import { app as app_meetini } from './apps/meetini'
import { app as app_searxng } from './apps/searxng'
import { app as app_linkwarden } from './apps/linkwarden'
import { app as app_tolaria } from './apps/tolaria'
import { app as app_subtitle_edit } from './apps/subtitle-edit'
import { app as app_tero_subtitler } from './apps/tero-subtitler'
import { app as app_home_assistant_assist } from './apps/home-assistant-assist'
import { app as app_home_generative_agent } from './apps/home-generative-agent'
import { app as app_ente_photos } from './apps/ente-photos'
import { app as app_local_operator } from './apps/local-operator'
import { app as app_nekoni } from './apps/nekoni'
import { app as app_compactifai_app } from './apps/compactifai-app'
import { app as app_iimagine_desktop } from './apps/iimagine-desktop'
import { app as app_zeno } from './apps/zeno'
import { app as app_asiden } from './apps/asiden'
import { app as app_ensu } from './apps/ensu'
import { app as app_kernelai } from './apps/kernelai'
import { app as app_llama_app } from './apps/llama-app'
import { app as app_on_device_llm } from './apps/on-device-llm'
import { app as app_candle_vllm } from './apps/candle-vllm'
import { app as app_chroma } from './apps/chroma'
import { app as app_claude_code_local } from './apps/claude-code-local'
import { app as app_clawrouter } from './apps/clawrouter'
import { app as app_cognee } from './apps/cognee'
import { app as app_cognira } from './apps/cognira'
import { app as app_dreamserver } from './apps/dreamserver'
import { app as app_dynamo } from './apps/dynamo'
import { app as app_farfalle } from './apps/farfalle'
import { app as app_fablecut } from './apps/fablecut'
import { app as app_openshorts } from './apps/openshorts'
import { app as app_lexora } from './apps/lexora'
import { app as app_alpaca } from './apps/alpaca'
import { app as app_kition } from './apps/kition'
import { app as app_pooled } from './apps/pooled'
import { app as app_askimo } from './apps/askimo'
import { app as app_myagents } from './apps/myagents'
import { app as app_libretranslate } from './apps/libretranslate'
import { app as app_gamestringer } from './apps/gamestringer'
import { app as app_humla } from './apps/humla'
import { app as app_llmfit } from './apps/llmfit'
import { app as app_orca } from './apps/orca'
import { app as app_valo } from './apps/valo'
import { app as app_webbrain } from './apps/webbrain'
import { app as app_nativemind } from './apps/nativemind'
import { app as app_audiosmith } from './apps/audiosmith'
import { app as app_atomic } from './apps/atomic'
import { app as app_kuku } from './apps/kuku'
import { app as app_reactive_resume } from './apps/reactive-resume'
import { app as app_t3_code } from './apps/t3-code'
import { app as app_paperclip } from './apps/paperclip'
import { app as app_next_ai_draw_io } from './apps/next-ai-draw-io'
import { app as app_funclip } from './apps/funclip'
import { app as app_intentkit } from './apps/intentkit'
import { app as app_izwi } from './apps/izwi'
import { app as app_karakeep } from './apps/karakeep'
import { app as app_kserve } from './apps/kserve'
import { app as app_langchain_chatchat } from './apps/langchain-chatchat'
import { app as app_langfuse } from './apps/langfuse'
import { app as app_little_coder } from './apps/little-coder'
import { app as app_lmdeploy } from './apps/lmdeploy'
import { app as app_local_deep_research } from './apps/local-deep-research'
import { app as app_longmemory } from './apps/longmemory'
import { app as app_lorax } from './apps/lorax'
import { app as app_lucebox } from './apps/lucebox'
import { app as app_meetily } from './apps/meetily'
import { app as app_transcriptionsuite } from './apps/transcriptionsuite'
import { app as app_milvus } from './apps/milvus'
import { app as app_mission_control } from './apps/mission-control'
import { app as app_mlx_serve } from './apps/mlx-serve'
import { app as app_mlxcel } from './apps/mlxcel'
import { app as app_ollitert } from './apps/ollitert'
import { app as app_omlx } from './apps/omlx'
import { app as app_openai_edge_tts } from './apps/openai-edge-tts'
import { app as app_openllm } from './apps/openllm'
import { app as app_parlor } from './apps/parlor'
import { app as app_plano } from './apps/plano'
import { app as app_qdrant } from './apps/qdrant'
import { app as app_rapid_mlx } from './apps/rapid-mlx'
import { app as app_self_hosted_ai_starter_kit } from './apps/self-hosted-ai-starter-kit'
import { app as app_shimmy } from './apps/shimmy'
import { app as app_sidekick } from './apps/sidekick'
import { app as app_siyuan } from './apps/siyuan'
import { app as app_stable_diffusion_forge } from './apps/stable-diffusion-forge'
import { app as app_surf } from './apps/surf'
import { app as app_swiftlm } from './apps/swiftlm'
import { app as app_translate_books_with_llms } from './apps/translate-books-with-llms'
import { app as app_turbo_fieldfare } from './apps/turbo-fieldfare'
import { app as app_vllm_mlx } from './apps/vllm-mlx'
import { app as app_weaviate } from './apps/weaviate'
import { app as app_web_search_mcp } from './apps/web-search-mcp'
import { app as app_willow_inference_server } from './apps/willow-inference-server'
import { app as app_radiant_canvas } from './apps/radiant-canvas'
import { app as app_paios } from './apps/paios'
import { app as app_ai_cutoutwerk } from './apps/ai-cutoutwerk'
import { app as app_openmontage } from './apps/openmontage'
import { app as app_ecc } from './apps/ecc'
import { app as app_oriveo } from './apps/oriveo'
import { app as app_open_paper } from './apps/open-paper'
import { app as app_sentient_os } from './apps/sentient-os'
import { app as app_remynd } from './apps/remynd'
import { app as app_webai } from './apps/webai'
import { app as app_local_ai_nuracode } from './apps/local-ai-nuracode'
import { app as app_rowboat } from './apps/rowboat'
import { app as app_pyvideotrans } from './apps/pyvideotrans'
import { app as app_videolingo } from './apps/videolingo'
import { app as app_witsy } from './apps/witsy'
import { app as app_aloe_scribe } from './apps/aloe-scribe'
import { app as app_openscribe } from './apps/openscribe'
import { app as app_note67 } from './apps/note67'
import { app as app_synfu } from './apps/synfu'
import { app as app_voicely } from './apps/voicely'
import { app as app_vow_ask_your_files } from './apps/vow-ask-your-files'
import { app as app_indie_ingenuity_compass } from './apps/indie-ingenuity-compass'
import { app as app_onetrainer } from './apps/onetrainer'
import { app as app_pr_agent } from './apps/pr-agent'
import { app as app_openqodex } from './apps/openqodex'
import { app as app_fabric } from './apps/fabric'
import { app as app_bolt_diy } from './apps/bolt-diy'
import { app as app_snapotter } from './apps/snapotter'
import { app as app_wake } from './apps/wake'
import { app as app_holaos } from './apps/holaos'
import { app as app_terax } from './apps/terax'
import { app as app_wren_ai } from './apps/wren-ai'
import { app as app_bambooai } from './apps/bambooai'
import { app as app_aipoch_open_science } from './apps/aipoch-open-science'
import { app as app_munder_difflin } from './apps/munder-difflin'
import { app as app_photonix } from './apps/photonix'
import { app as app_subwave } from './apps/subwave'
import { app as app_penecho } from './apps/penecho'
import { app as app_meme_search } from './apps/meme-search'
import { app as app_lingarr } from './apps/lingarr'
import { app as app_weknora } from './apps/weknora'
import { app as app_nocobase } from './apps/nocobase'
import { app as app_budibase } from './apps/budibase'
import { app as app_tooljet } from './apps/tooljet'
import { app as app_kady } from './apps/kady'
import { app as app_unstract } from './apps/unstract'
import { app as app_pipeshub } from './apps/pipeshub'
import { app as app_pandawiki } from './apps/pandawiki'
import { app as app_notediscovery } from './apps/notediscovery'
import { app as app_docspell } from './apps/docspell'
import { app as app_taxhacker } from './apps/taxhacker'
import { app as app_morphic } from './apps/morphic'
import { app as app_cindy } from './apps/cindy'
import { app as app_openagent } from './apps/openagent'
import { app as app_moltis } from './apps/moltis'
import { app as app_deeix_chat } from './apps/deeix-chat'
import { app as app_octop } from './apps/octop'
import { app as app_bitterbot } from './apps/bitterbot'
import { app as app_zeroclaw } from './apps/zeroclaw'
import { app as app_olares } from './apps/olares'
import { app as app_onlyoffice_docs } from './apps/onlyoffice-docs'
import { app as app_agenvoy } from './apps/agenvoy'
import { app as app_laya } from './apps/laya'
import { app as app_super_agent_party } from './apps/super-agent-party'
import { app as app_trailsnap } from './apps/trailsnap'
import { app as app_nocodb } from './apps/nocodb'
import { app as app_typebot } from './apps/typebot'
import { app as app_activepieces } from './apps/activepieces'
import { app as app_libre_webui } from './apps/libre-webui'
import { app as app_tabpilot } from './apps/tabpilot'
import { app as app_opcode } from './apps/opcode'
import { app as app_emdash } from './apps/emdash'
import { app as app_sim } from './apps/sim'
import { app as app_chatwoot } from './apps/chatwoot'
import { app as app_fastgpt } from './apps/fastgpt'
import { app as app_langbot } from './apps/langbot'

import { app as app_label_studio } from './apps/label-studio'
import { app as app_browser_mcp } from './apps/browser-mcp'
import { app as app_lollms_webui } from './apps/lollms-webui'
import { app as app_cloud_cli } from './apps/cloud-cli'
import { app as app_codeg } from './apps/codeg'
import { app as app_1panel } from './apps/1panel'
import { app as app_repomix } from './apps/repomix'
import { app as app_atlas } from './apps/atlas'
import { app as app_pi_desktop } from './apps/pi-desktop'
import { app as app_cvat } from './apps/cvat'
import { app as app_fiftyone } from './apps/fiftyone'
import { app as app_claude_mem } from './apps/claude-mem'
import { app as app_trendradar } from './apps/trendradar'
import { app as app_h2o_llm_studio } from './apps/h2o-llm-studio'
import { app as app_agenta } from './apps/agenta'
import { app as app_apache_maka } from './apps/apache-maka'
import { app as app_claude_devtools } from './apps/claude-devtools'
import { app as app_openbitfun } from './apps/openbitfun'
import { app as app_vibe_research } from './apps/vibe-research'
import { app as app_chainforge } from './apps/chainforge'
import { app as app_lithe } from './apps/lithe'
import { app as app_usertour } from './apps/usertour'
import { app as app_claude_real_video } from './apps/claude-real-video'
import { app as app_memmy_agent } from './apps/memmy-agent'
import { app as app_mindfs } from './apps/mindfs'
import { app as app_openadapt } from './apps/openadapt'
import { app as app_inkeep_agents } from './apps/inkeep-agents'
import { app as app_specstory } from './apps/specstory'
import { app as app_hexabot } from './apps/hexabot'
import { app as app_synaplan } from './apps/synaplan'
import { app as app_frontman } from './apps/frontman'
import { app as app_sleap } from './apps/sleap'
import { app as app_kibitz } from './apps/kibitz'
import { app as app_rssbox } from './apps/rssbox'
import { app as app_avibe } from './apps/avibe'
import { app as app_dagu } from './apps/dagu'
import { app as app_compunity } from './apps/compunity'
import { app as app_dictaflow } from './apps/dictaflow'
import { app as app_heynixi } from './apps/heynixi'
import { app as app_ghosty_notes } from './apps/ghosty-notes'
import { app as app_voik } from './apps/voik'
import { app as app_prokoll } from './apps/prokoll'
import { app as app_respectaso } from './apps/respectaso'
import { app as app_akatheon } from './apps/akatheon'
import { app as app_transcribeit } from './apps/transcribeit'
import { app as app_voxstudio } from './apps/voxstudio'
import { app as app_martinloop } from './apps/martinloop'
import { app as app_vigil_soc } from './apps/vigil-soc'
import { app as app_ilastik } from './apps/ilastik'
import { app as app_lightning_pose } from './apps/lightning-pose'
import { app as app_seekerclaw } from './apps/seekerclaw'
import { app as app_devo } from './apps/devo'
import { app as app_olla } from './apps/olla'
import { app as app_tiledesk } from './apps/tiledesk'
import { app as app_bankmcp } from './apps/bankmcp'
import { app as app_audiototext } from './apps/audiototext'
import { app as app_my_virtual_office } from './apps/my-virtual-office'
import { app as app_stella } from './apps/stella'
import { app as app_llmkube } from './apps/llmkube'
import { app as app_sdmetrics } from './apps/sdmetrics'
import { app as app_mattermost_agents } from './apps/mattermost-agents'
import { app as app_orbi } from './apps/orbi'
import { app as app_starcat } from './apps/starcat'
import { app as app_claude_command_center } from './apps/claude-command-center'
import { app as app_inference_gateway } from './apps/inference-gateway'
import { app as app_appfl } from './apps/appfl'
import { app as app_forge_orchestrator } from './apps/forge-orchestrator'
import { app as app_taskuary } from './apps/taskuary'
import { app as app_jenny } from './apps/jenny'
import { app as app_swarm_workspace_manager } from './apps/swarm-workspace-manager'
import { app as app_nextcloud_assistant } from './apps/nextcloud-assistant'
import { app as app_writher } from './apps/writher'
import { app as app_fed_biomed } from './apps/fed-biomed'
import { app as app_front_porch_ai } from './apps/front-porch-ai'
import { app as app_doc_haus } from './apps/doc-haus'
import { app as app_total_agent_memory } from './apps/total-agent-memory'
import { app as app_paperwise } from './apps/paperwise'
import { app as app_taskyon } from './apps/taskyon'
import { app as app_capka } from './apps/capka'
import { app as app_eidon_ai } from './apps/eidon-ai'
import { app as app_pretype } from './apps/pretype'
import { app as app_lunargate } from './apps/lunargate'
import { app as app_whisperstream } from './apps/whisperstream'
import { app as app_transcribe_offline } from './apps/transcribe-offline'
import { app as app_open_assistant } from './apps/open-assistant'
import { app as app_llm_router } from './apps/llm-router'
import { app as app_remembra } from './apps/remembra'
import { app as app_voxkey } from './apps/voxkey'
import { app as app_pathrule } from './apps/pathrule'
import { app as app_audiobud } from './apps/audiobud'
import { app as app_captain_memo } from './apps/captain-memo'
import { app as app_napari_chat_assistant } from './apps/napari-chat-assistant'
import { app as app_palace } from './apps/palace'
import { app as app_personalclaw } from './apps/personalclaw'
import { app as app_diariz } from './apps/diariz'
import { app as app_nox } from './apps/nox'
import { app as app_aiursoft_ollama_gateway } from './apps/aiursoft-ollama-gateway'
import { app as app_nobodywho_chat } from './apps/nobodywho-chat'
import { app as app_llm_fw } from './apps/llm-fw'
import { app as app_qube } from './apps/qube'
import { app as app_holdspeak } from './apps/holdspeak'
import { app as app_marbor } from './apps/marbor'
import { app as app_next_wiki } from './apps/next-wiki'
import { app as app_remiai } from './apps/remiai'
import { app as app_talk_dat } from './apps/talk-dat'
import { app as app_zettabrain_rag } from './apps/zettabrain-rag'
import { app as app_chatz } from './apps/chatz'
import { app as app_void } from './apps/void'
import { app as app_tandem_browser } from './apps/tandem-browser'
import { app as app_flymd } from './apps/flymd'
import { app as app_cellpose } from './apps/cellpose'
import { app as app_torrix } from './apps/torrix'
import { app as app_avclabs_photo_enhancer } from './apps/avclabs-photo-enhancer'
import { app as app_blue_iris } from './apps/blue-iris'
import { app as app_dictivo } from './apps/dictivo'
import { app as app_digikam } from './apps/digikam'
import { app as app_izotope_nectar } from './apps/izotope-nectar'
import { app as app_izotope_neoverb } from './apps/izotope-neoverb'
import { app as app_izotope_ozone } from './apps/izotope-ozone'
import { app as app_izotope_rx } from './apps/izotope-rx'
import { app as app_gptlocalhost } from './apps/gptlocalhost'
import { app as app_hovor } from './apps/hovor'
import { app as app_memo_ai } from './apps/memo-ai'
import { app as app_octipus } from './apps/octipus'
import { app as app_omit_redact } from './apps/omit-redact'
import { app as app_private_ai_models } from './apps/private-ai-models'
import { app as app_photolife } from './apps/photolife'
import { app as app_radiant_photo } from './apps/radiant-photo'
import { app as app_sandbook } from './apps/sandbook'
import { app as app_scrieb } from './apps/scrieb'
import { app as app_sonible_pure_level } from './apps/sonible-pure-level'
import { app as app_sonible_pure_unmask } from './apps/sonible-pure-unmask'
import { app as app_sonible_smartchain } from './apps/sonible-smartchain'
import { app as app_sonible_smarteq } from './apps/sonible-smarteq'
import { app as app_speakup } from './apps/speakup'
import { app as app_speechpulse } from './apps/speechpulse'
import { app as app_videoproc_converter_ai } from './apps/videoproc-converter-ai'
import { app as app_voibe } from './apps/voibe'
import { app as app_whisper_mate } from './apps/whisper-mate'
import { app as app_whisperian } from './apps/whisperian'
import { app as app_tts_webui } from './apps/tts-webui'
import { app as app_usecomputer } from './apps/usecomputer'
import { app as app_dictus_desktop } from './apps/dictus-desktop'
import { app as app_aiden } from './apps/aiden'
import { app as app_riffado } from './apps/riffado'
import { app as app_ownpilot } from './apps/ownpilot'
import { app as app_new_api } from './apps/new-api'
import { app as app_hindsight } from './apps/hindsight'
import { app as app_kestra } from './apps/kestra'
import { app as app_nanoclaw } from './apps/nanoclaw'
import { app as app_vibe_trading } from './apps/vibe-trading'
import { app as app_daily_stock_analysis } from './apps/daily-stock-analysis'
import { app as app_moneyprinterturbo } from './apps/moneyprinterturbo'
import { app as app_deeptutor } from './apps/deeptutor'
import { app as app_ocrmypdf } from './apps/ocrmypdf'
import { app as app_openmaic } from './apps/openmaic'
import { app as app_open_design } from './apps/open-design'
import { app as app_opencodereview } from './apps/opencodereview'
import { app as app_oh_my_pi } from './apps/oh-my-pi'
import { app as app_aionui } from './apps/aionui'
import { app as app_prefy } from './apps/prefy'
import { app as app_tradingagents } from './apps/tradingagents'
import { app as app_headroom } from './apps/headroom'
import { app as app_graphify } from './apps/graphify'
import { app as app_eigent } from './apps/eigent'
import { app as app_mlflow } from './apps/mlflow'
import { app as app_promptfoo } from './apps/promptfoo'
import { app as app_opik } from './apps/opik'
import { app as app_windmill } from './apps/windmill'
import { app as app_codewhale } from './apps/codewhale'
import { app as app_concat } from './apps/concat'
import { app as app_maxun } from './apps/maxun'
import { app as app_hyperframes } from './apps/hyperframes'
import { app as app_shotcut } from './apps/shotcut'
import { app as app_rembg } from './apps/rembg'
import { app as app_whisperx } from './apps/whisperx'
import { app as app_ebook2audiobook } from './apps/ebook2audiobook'
import { app as app_hyprwhspr } from './apps/hyprwhspr'
import { app as app_vocalinux } from './apps/vocalinux'
import { app as app_muesli } from './apps/muesli'
import { app as app_cotabby } from './apps/cotabby'
import { app as app_code_review_graph } from './apps/code-review-graph'
import { app as app_kodus } from './apps/kodus'
import { app as app_obot } from './apps/obot'
import { app as app_qmd } from './apps/qmd'
import { app as app_openchamber } from './apps/openchamber'
import { app as app_papra } from './apps/papra'
import { app as app_basic_memory } from './apps/basic-memory'
import { app as app_zoneminder } from './apps/zoneminder'
import { app as app_viseron } from './apps/viseron'
import { app as app_openscreen } from './apps/openscreen'
import { app as app_the_anime_scripter } from './apps/the-anime-scripter'
import { app as app_text_grab } from './apps/text-grab'
import { app as app_koharu } from './apps/koharu'
import { app as app_read_frog } from './apps/read-frog'
import { app as app_esearch } from './apps/esearch'
import { app as app_pictopy } from './apps/pictopy'
import { app as app_local_lens } from './apps/local-lens'
import { app as app_calibraw } from './apps/calibraw'
import { app as app_stranslate } from './apps/stranslate'
import { app as app_snow_shot } from './apps/snow-shot'
import { app as app_pdf_craft } from './apps/pdf-craft'
import { app as app_translate_it } from './apps/translate-it'
import { app as app_gptme } from './apps/gptme'
import { app as app_hollama } from './apps/hollama'
import { app as app_memanto } from './apps/memanto'
import { app as app_erudi } from './apps/erudi'
import { app as app_audioscript } from './apps/audioscript'
import { app as app_delive } from './apps/delive'
import { app as app_mediachef } from './apps/mediachef'
import { app as app_whispaste } from './apps/whispaste'
import { app as app_transub } from './apps/transub'
import { app as app_tomoru } from './apps/tomoru'
import { app as app_rollfilm } from './apps/rollfilm'
import { app as app_baocut } from './apps/baocut'
import { app as app_commonplace } from './apps/commonplace'
import { app as app_lumina } from './apps/lumina'
import { app as app_agentgateway } from './apps/agentgateway'
import { app as app_llm_d } from './apps/llm-d'
import { app as app_mcphub } from './apps/mcphub'
import { app as app_toolhive } from './apps/toolhive'
import { app as app_markra } from './apps/markra'
import { app as app_nowen_note } from './apps/nowen-note'
import { app as app_holmesgpt } from './apps/holmesgpt'
import { app as app_eca } from './apps/eca'
import { app as app_ralph_tui } from './apps/ralph-tui'
import { app as app_roborev } from './apps/roborev'
import { app as app_devoxxgenie } from './apps/devoxxgenie'
import { app as app_codanna } from './apps/codanna'
import { app as app_sourcebot } from './apps/sourcebot'
import { app as app_ramalama } from './apps/ramalama'
import { app as app_rapidocr } from './apps/rapidocr'
import { app as app_rembrandt } from './apps/rembrandt'
import { app as app_nextgenup } from './apps/nextgenup'
import { app as app_remiqora } from './apps/remiqora'
import { app as app_neural_amp_modeler } from './apps/neural-amp-modeler'
import { app as app_aurora_sre } from './apps/aurora-sre'
import { app as app_blurt } from './apps/blurt'
import { app as app_chordvox } from './apps/chordvox'
import { app as app_grimoire } from './apps/grimoire'
import { app as app_higress } from './apps/higress'
import { app as app_lexicon } from './apps/lexicon'
import { app as app_marimo } from './apps/marimo'
import { app as app_mirobody } from './apps/mirobody'
import { app as app_oh_my_ppt } from './apps/oh-my-ppt'
import { app as app_ollaya } from './apps/ollaya'
import { app as app_openasr } from './apps/openasr'
import { app as app_openresearch } from './apps/openresearch'
import { app as app_orange_data_mining } from './apps/orange-data-mining'
import { app as app_peekaboo } from './apps/peekaboo'
import { app as app_rag_assistant_for_zotero } from './apps/rag-assistant-for-zotero'
import { app as app_ranuts_document } from './apps/ranuts-document'
import { app as app_talkify } from './apps/talkify'
import { app as app_tensorsharp } from './apps/tensorsharp'
import { app as app_vocamac } from './apps/vocamac'
import { app as app_xerj } from './apps/xerj'
import { app as app_paperless_ngx } from './apps/paperless-ngx'
import { app as app_paddleocr } from './apps/paddleocr'
import { app as app_pdfmathtranslate } from './apps/pdfmathtranslate'
import { app as app_skyvern } from './apps/skyvern'
import { app as app_pi_coding_agent } from './apps/pi-coding-agent'
import { app as app_deerflow } from './apps/deerflow'
import { app as app_crush } from './apps/crush'
import { app as app_agenticseek } from './apps/agenticseek'
import { app as app_astrbot } from './apps/astrbot'
import { app as app_cowagent } from './apps/cowagent'
import { app as app_lunatranslator } from './apps/lunatranslator'
import { app as app_easydict } from './apps/easydict'
import { app as app_darktable } from './apps/darktable'
import { app as app_rapidraw } from './apps/rapidraw'
import { app as app_vidbee } from './apps/vidbee'
import { app as app_kiss_translator } from './apps/kiss-translator'
import { app as app_agentmemory } from './apps/agentmemory'
import { app as app_agno } from './apps/agno'
import { app as app_archon } from './apps/archon'
import { app as app_autoclip } from './apps/autoclip'
import { app as app_axolotl } from './apps/axolotl'
import { app as app_bisheng } from './apps/bisheng'
import { app as app_cactus } from './apps/cactus'
import { app as app_codecompanion_nvim } from './apps/codecompanion-nvim'
import { app as app_codex_cli } from './apps/codex-cli'
import { app as app_crawl4ai } from './apps/crawl4ai'
import { app as app_cua } from './apps/cua'
import { app as app_db_gpt } from './apps/db-gpt'
import { app as app_funasr } from './apps/funasr'
import { app as app_garak } from './apps/garak'
import { app as app_hermes_desktop } from './apps/hermes-desktop'
import { app as app_jcode } from './apps/jcode'
import { app as app_kdenlive } from './apps/kdenlive'
import { app as app_llama_swap } from './apps/llama-swap'
import { app as app_magnitude } from './apps/magnitude'
import { app as app_masscode } from './apps/masscode'
import { app as app_mastra } from './apps/mastra'
import { app as app_mem0 } from './apps/mem0'
import { app as app_memos } from './apps/memos'
import { app as app_memu } from './apps/memu'
import { app as app_opengym } from './apps/opengym'
import { app as app_openviking } from './apps/openviking'
import { app as app_phoenix } from './apps/phoenix'
import { app as app_ruoyi_ai } from './apps/ruoyi-ai'
import { app as app_semantica } from './apps/semantica'
import { app as app_sqlbot } from './apps/sqlbot'
import { app as app_webllm } from './apps/webllm'
import { app as app_bifrost } from './apps/bifrost'
import { app as app_code_graph_rag } from './apps/code-graph-rag'
import { app as app_codeburn } from './apps/codeburn'
import { app as app_cog } from './apps/cog'
import { app as app_digup } from './apps/digup'
import { app as app_engram } from './apps/engram'
import { app as app_falkordb } from './apps/falkordb'
import { app as app_geniex } from './apps/geniex'
import { app as app_genkit } from './apps/genkit'
import { app as app_hex } from './apps/hex'
import { app as app_linger } from './apps/linger'
import { app as app_litert_lm } from './apps/litert-lm'
import { app as app_litgpt } from './apps/litgpt'
import { app as app_ludwig } from './apps/ludwig'
import { app as app_manifest_llm_gateway } from './apps/manifest-llm-gateway'
import { app as app_nullclaw } from './apps/nullclaw'
import { app as app_opencompass } from './apps/opencompass'
import { app as app_openmed } from './apps/openmed'
import { app as app_openvino } from './apps/openvino'
import { app as app_orkas } from './apps/orkas'
import { app as app_vespa } from './apps/vespa'
import { app as app_vllm_semantic_router } from './apps/vllm-semantic-router'
import { app as app_yogurt } from './apps/yogurt'
import { app as app_strix } from './apps/strix'
import { app as app_pentagi } from './apps/pentagi'
import { app as app_ifixai } from './apps/ifixai'
import { app as app_skillspector } from './apps/skillspector'
import { app as app_discourse_ai } from './apps/discourse-ai'
import { app as app_kong_gateway } from './apps/kong-gateway'
import { app as app_helicone } from './apps/helicone'
import { app as app_deepspeed } from './apps/deepspeed'
import { app as app_colossalai } from './apps/colossalai'
import { app as app_megatron_lm } from './apps/megatron-lm'
import { app as app_faiss } from './apps/faiss'
import { app as app_lmcache } from './apps/lmcache'
import { app as app_flashinfer } from './apps/flashinfer'
import { app as app_vllm_omni } from './apps/vllm-omni'
import { app as app_triton_inference_server } from './apps/triton-inference-server'
import { app as app_tensorflow_serving } from './apps/tensorflow-serving'
import { app as app_soup } from './apps/soup'
import { app as app_experiential } from './apps/experiential'
import { app as app_openbot } from './apps/openbot'
import { app as app_learnharness } from './apps/learnharness'
import { app as app_horizon } from './apps/horizon'
import { app as app_quantdinger } from './apps/quantdinger'
import { app as app_everos } from './apps/everos'
import { app as app_opencreator } from './apps/opencreator'
import { app as app_arcreel } from './apps/arcreel'
import { app as app_open_multi_agent } from './apps/open-multi-agent'
import { app as app_dossier } from './apps/dossier'
import { app as app_autorag } from './apps/autorag'
import { app as app_lean_ctx } from './apps/lean-ctx'
import { app as app_reme } from './apps/reme'
import { app as app_memmachine } from './apps/memmachine'
import { app as app_mcp_memory_service } from './apps/mcp-memory-service'
import { app as app_ctranslate2 } from './apps/ctranslate2'
import { app as app_fastflowlm } from './apps/fastflowlm'
import { app as app_roboflow_inference } from './apps/roboflow-inference'
import { app as app_mercury_agent } from './apps/mercury-agent'
import { app as app_nanocoder } from './apps/nanocoder'
import { app as app_zoo_code } from './apps/zoo-code'
import { app as app_paca } from './apps/paca'
import { app as app_future_agi } from './apps/future-agi'
import { app as app_langwatch } from './apps/langwatch'
import { app as app_openlit } from './apps/openlit'
import { app as app_nono } from './apps/nono'
import { app as app_whispering } from './apps/whispering'
import { app as app_openless } from './apps/openless'
import { app as app_freeflow } from './apps/freeflow'
import { app as app_openoats } from './apps/openoats'
import { app as app_morphik_core } from './apps/morphik-core'
import { app as app_vexa } from './apps/vexa'
import { app as app_bionic_gpt } from './apps/bionic-gpt'
import { app as app_ltx_desktop } from './apps/ltx-desktop'
import { app as app_mike } from './apps/mike'
import { app as app_rikai_translate } from './apps/rikai-translate'
import { app as app_lichtfeld_studio } from './apps/lichtfeld-studio'
import { app as app_clearcam } from './apps/clearcam'
import { app as app_manga_image_translator } from './apps/manga-image-translator'
import { app as app_openutau } from './apps/openutau'
import { app as app_autosubs } from './apps/autosubs'
import { app as app_neuralnote } from './apps/neuralnote'
import { app as app_waveprompt } from './apps/waveprompt'
import { app as app_separatevocals } from './apps/separatevocals'
import { app as app_vocal2midi } from './apps/vocal2midi'
import { app as app_harly } from './apps/harly'
import { app as app_crisp_video } from './apps/crisp-video'
import { app as app_vieneu_tts } from './apps/vieneu-tts'
import { app as app_nodetool } from './apps/nodetool'
import { app as app_ohmyshot } from './apps/ohmyshot'
import { app as app_trex } from './apps/trex'
import { app as app_paddler } from './apps/paddler'
import { app as app_llamastash } from './apps/llamastash'
import { app as app_dive } from './apps/dive'
import { app as app_nomily } from './apps/nomily'
import { app as app_knownote } from './apps/knownote'
import { app as app_abu } from './apps/abu'
import { app as app_observer_ai } from './apps/observer-ai'
import { app as app_camera_ui } from './apps/camera-ui'
import { app as app_lightnvr } from './apps/lightnvr'
import { app as app_opennvr } from './apps/opennvr'
import { app as app_cowork_os } from './apps/cowork-os'
import { app as app_isair_jarvis } from './apps/isair-jarvis'
import { app as app_wingman_ai } from './apps/wingman-ai'
import { app as app_overtchat } from './apps/overtchat'
import { app as app_mimvox } from './apps/mimvox'
import { app as app_vocello } from './apps/vocello'
import { app as app_pandrator } from './apps/pandrator'
import { app as app_sdai } from './apps/sdai'
import { app as app_freestyle } from './apps/freestyle'
import { app as app_meeting_transcriber } from './apps/meeting-transcriber'
import { app as app_stenoai } from './apps/stenoai'
import { app as app_voquill } from './apps/voquill'
import { app as app_opentypeless } from './apps/opentypeless'
import { app as app_sayit } from './apps/sayit'
import { app as app_apipark } from './apps/apipark'
import { app as app_audioghost_ai } from './apps/audioghost-ai'
import { app as app_autohand_code } from './apps/autohand-code'
import { app as app_beetroot } from './apps/beetroot'
import { app as app_cicada } from './apps/cicada'
import { app as app_cove } from './apps/cove'
import { app as app_dashai } from './apps/dashai'
import { app as app_defthand } from './apps/defthand'
import { app as app_docling_studio } from './apps/docling-studio'
import { app as app_dodari } from './apps/dodari'
import { app as app_gaia } from './apps/gaia'
import { app as app_gomodel } from './apps/gomodel'
import { app as app_heard } from './apps/heard'
import { app as app_helix } from './apps/helix'
import { app as app_hippo_memory } from './apps/hippo-memory'
import { app as app_hob } from './apps/hob'
import { app as app_knovum } from './apps/knovum'
import { app as app_kraken } from './apps/kraken'
import { app as app_kronk } from './apps/kronk'
import { app as app_localminidrama } from './apps/localminidrama'
import { app as app_memorix } from './apps/memorix'
import { app as app_mibee_nvr } from './apps/mibee-nvr'
import { app as app_mika } from './apps/mika'
import { app as app_mindroom } from './apps/mindroom'
import { app as app_mirli } from './apps/mirli'
import { app as app_omni } from './apps/omni'
import { app as app_openvino_model_server } from './apps/openvino-model-server'
import { app as app_pagekin } from './apps/pagekin'
import { app as app_pasteguard } from './apps/pasteguard'
import { app as app_pdfmathtranslate_next } from './apps/pdfmathtranslate-next'
import { app as app_pinvou_agent } from './apps/pinvou-agent'
import { app as app_pocket_tank } from './apps/pocket-tank'
import { app as app_project_maya } from './apps/project-maya'
import { app as app_qtranslate } from './apps/qtranslate'
import { app as app_sourceweft } from './apps/sourceweft'
import { app as app_superlocalmemory } from './apps/superlocalmemory'
import { app as app_taos } from './apps/taos'
import { app as app_thclaws } from './apps/thclaws'
import { app as app_uteke } from './apps/uteke'
import { app as app_wenlan } from './apps/wenlan'
import { app as app_librefang } from './apps/librefang'
import { app as app_zeraix } from './apps/zeraix'
import { app as app_orbit } from './apps/orbit'
import { app as app_opensubs } from './apps/opensubs'
import { app as app_arara_voice } from './apps/arara-voice'
import { app as app_voltip } from './apps/voltip'
import { app as app_llamactl } from './apps/llamactl'
import { app as app_better_vault } from './apps/better-vault'
import { app as app_nod } from './apps/nod'
import { app as app_flide } from './apps/flide'
import { app as app_dreamshift } from './apps/dreamshift'
import { app as app_flyx } from './apps/flyx'
import { app as app_superpicky } from './apps/superpicky'
import { app as app_iv_studio } from './apps/iv-studio'
import { app as app_songe } from './apps/songe'
import { app as app_lettuceai } from './apps/lettuceai'
import { app as app_synthadoc } from './apps/synthadoc'
import { app as app_hermes_router } from './apps/hermes-router'
import { app as app_algernon } from './apps/algernon'
import { app as app_pmetal } from './apps/pmetal'
import { app as app_suparagent } from './apps/suparagent'
import { app as app_openhack } from './apps/openhack'
import { app as app_keystone } from './apps/keystone'
import { app as app_kwant } from './apps/kwant'
import { app as app_kindi } from './apps/kindi'
import { app as app_loors } from './apps/loors'
import { app as app_plinth } from './apps/plinth'
import { app as app_verdict } from './apps/verdict'
import { app as app_waifu2x_extension_gui } from './apps/waifu2x-extension-gui'
import { app as app_openjet } from './apps/openjet'
import { app as app_lumio } from './apps/lumio'
import { app as app_autodoc } from './apps/autodoc'
import { app as app_gno } from './apps/gno'
import { app as app_phasyn_studio } from './apps/phasyn-studio'
import { app as app_vapourkit } from './apps/vapourkit'
import { app as app_frameshift } from './apps/frameshift'
import { app as app_kaman_ai_translator } from './apps/kaman-ai-translator'
import { app as app_sillage } from './apps/sillage'
import { app as app_ollama_client } from './apps/ollama-client'
import { app as app_lilbee } from './apps/lilbee'
import { app as app_scanly } from './apps/scanly'
import { app as app_zmninjang } from './apps/zmninjang'
import { app as app_papyrus } from './apps/papyrus'
import { app as app_panelize } from './apps/panelize'
import { app as app_click_n_translate } from './apps/click-n-translate'
import { app as app_rwkv_app } from './apps/rwkv-app'
import { app as app_cutawan } from './apps/cutawan'
import { app as app_tale } from './apps/tale'
import { app as app_nuxiva } from './apps/nuxiva'
import { app as app_janus } from './apps/janus'
import { app as app_ocak } from './apps/ocak'
import { app as app_plainsay } from './apps/plainsay'
import { app as app_vortelio } from './apps/vortelio'
import { app as app_nekko_agent } from './apps/nekko-agent'
import { app as app_jestype } from './apps/jestype'
import { app as app_spokenly } from './apps/spokenly'
import { app as app_talat } from './apps/talat'
import { app as app_lumabrowser } from './apps/lumabrowser'
import { app as app_neomind } from './apps/neomind'
import { app as app_opencodex } from './apps/opencodex'
import { app as app_echobird } from './apps/echobird'
import { app as app_mix_studio } from './apps/mix-studio'
import { app as app_ratica } from './apps/ratica'
import { app as app_youcoded } from './apps/youcoded'
import { app as app_lucinate } from './apps/lucinate'
import { app as app_nurby } from './apps/nurby'
import { app as app_joebro } from './apps/joebro'
import { app as app_ambersight } from './apps/ambersight'
import { app as app_mold } from './apps/mold'
import { app as app_tater } from './apps/tater'
import { app as app_voxta } from './apps/voxta'
import { app as app_offlinegpt } from './apps/offlinegpt'
import { app as app_lemolm } from './apps/lemolm'
import { app as app_m1k3 } from './apps/m1k3'
import { app as app_kun } from './apps/kun'
import { app as app_minuspod } from './apps/minuspod'
import { app as app_lonelynathan } from './apps/lonelynathan'
import { app as app_draggy } from './apps/draggy'
import { app as app_uniquechat } from './apps/uniquechat'
import { app as app_captionshaper } from './apps/captionshaper'
import { app as app_diction } from './apps/diction'
import { app as app_screenmind } from './apps/screenmind'
import { app as app_toshllm } from './apps/toshllm'
import { app as app_alzeo } from './apps/alzeo'
import { app as app_reelsaw } from './apps/reelsaw'
import { app as app_reply_better_ai } from './apps/reply-better-ai'
import { app as app_nosia } from './apps/nosia'
import { app as app_tonguetype } from './apps/tonguetype'
import { app as app_openwhisper } from './apps/openwhisper'
import { app as app_blitztext } from './apps/blitztext'
import { app as app_enviouswispr } from './apps/enviouswispr'
import { app as app_turbollm } from './apps/turbollm'
import { app as app_shiyin } from './apps/shiyin'
import { app as app_kokon } from './apps/kokon'
import { app as app_dodaios } from './apps/dodaios'
import { app as app_pibot } from './apps/pibot'
import { app as app_hitoku_draft } from './apps/hitoku-draft'
import { app as app_joanium } from './apps/joanium'
import { app as app_quo } from './apps/quo'
import { app as app_tierlm } from './apps/tierlm'
import { app as app_deskdive } from './apps/deskdive'
import { app as app_openskydive } from './apps/openskydive'
import { app as app_mlx_studio } from './apps/mlx-studio'
import { app as app_backglance } from './apps/backglance'
import { app as app_grux_ai } from './apps/grux-ai'
import { app as app_inferpal } from './apps/inferpal'
import { app as app_cogitae } from './apps/cogitae'
import { app as app_inferencer } from './apps/inferencer'
import { app as app_ownai } from './apps/ownai'
import { app as app_quobi } from './apps/quobi'
import { app as app_verzeta_studio } from './apps/verzeta-studio'
import { app as app_biscotti } from './apps/biscotti'
import { app as app_typewhisper } from './apps/typewhisper'
import { app as app_hyperwhisper } from './apps/hyperwhisper'
import { app as app_tuxtalk } from './apps/tuxtalk'
import { app as app_voconly } from './apps/voconly'
import { app as app_vocaphone } from './apps/vocaphone'
import { app as app_fregata } from './apps/fregata'
import { app as app_aigoodbye } from './apps/aigoodbye'
import { app as app_askbotty } from './apps/askbotty'
import { app as app_cabin_ai } from './apps/cabin-ai'
import { app as app_clearminutes } from './apps/clearminutes'
import { app as app_conjure } from './apps/conjure'
import { app as app_dontkeep } from './apps/dontkeep'
import { app as app_keysay } from './apps/keysay'
import { app as app_lelau } from './apps/lelau'
import { app as app_local_ai_notes } from './apps/local-ai-notes'
import { app as app_localpix } from './apps/localpix'
import { app as app_localmee } from './apps/localmee'
import { app as app_metalmind } from './apps/metalmind'
import { app as app_mollama } from './apps/mollama'
import { app as app_mortise } from './apps/mortise'
import { app as app_newton } from './apps/newton'
import { app as app_nodal } from './apps/nodal'
import { app as app_mura } from './apps/mura'
import { app as app_ondia } from './apps/ondia'
import { app as app_pastura } from './apps/pastura'
import { app as app_privacy_ai } from './apps/privacy-ai'
import { app as app_l3m } from './apps/l3m'
import { app as app_basil } from './apps/basil'
import { app as app_private_transcriber } from './apps/private-transcriber'
import { app as app_radostllm } from './apps/radostllm'
import { app as app_ragondin } from './apps/ragondin'
import { app as app_resident } from './apps/resident'
import { app as app_scribekit } from './apps/scribekit'
import { app as app_thoth_ai_scribe } from './apps/thoth-ai-scribe'
import { app as app_ultrajournal } from './apps/ultrajournal'
import { app as app_viska } from './apps/viska'
import { app as app_vocatim } from './apps/vocatim'
import { app as app_ygor } from './apps/ygor'
import { app as app_timesheetme } from './apps/timesheetme'
import { app as app_caretaky } from './apps/caretaky'
import { app as app_tabroost } from './apps/tabroost'
import { app as app_dognugget } from './apps/dognugget'
import { app as app_cedesk } from './apps/cedesk'
import { app as app_huiyi } from './apps/huiyi'
import { app as app_resume_matcher } from './apps/resume-matcher'
import { app as app_jadeai } from './apps/jadeai'
import { app as app_career_ops } from './apps/career-ops'
import { app as app_ostt } from './apps/ostt'
import { app as app_local_studio } from './apps/local-studio'
import { app as app_ai_go } from './apps/ai-go'
import { app as app_fully_local_transcribe } from './apps/fully-local-transcribe'
import { app as app_kea_voice } from './apps/kea-voice'
import { app as app_local_transcriber } from './apps/local-transcriber'
import { app as app_voiceflow } from './apps/voiceflow'
import { app as app_vocaldi } from './apps/vocaldi'
import { app as app_ia_locale_facile_studio } from './apps/ia-locale-facile-studio'
import { app as app_oats } from './apps/oats'
import { app as app_braina } from './apps/braina'
import { app as app_penguinharness } from './apps/penguinharness'
import { app as app_agent_safehouse } from './apps/agent-safehouse'
import { app as app_siliconscope } from './apps/siliconscope'
import { app as app_x_anylabeling } from './apps/x-anylabeling'
import { app as app_sdnext } from './apps/sdnext'
import { app as app_paritok } from './apps/paritok'
import { app as app_wigolo } from './apps/wigolo'
import { app as app_agentfield } from './apps/agentfield'
import { app as app_laminar } from './apps/laminar'
import { app as app_areno } from './apps/areno'
import { app as app_fast_agent } from './apps/fast-agent'
import { app as app_okf_agent_memory } from './apps/okf-agent-memory'
import { app as app_opensre } from './apps/opensre'
import { app as app_synapseorch } from './apps/synapseorch'
import { app as app_ai_playground } from './apps/ai-playground'
import { app as app_fastsurfer } from './apps/fastsurfer'
import { app as app_fx } from './apps/fx'
import { app as app_mcpjam } from './apps/mcpjam'
import { app as app_reef } from './apps/reef'
import { app as app_agent_qa } from './apps/agent-qa'
import { app as app_archestra } from './apps/archestra'
import { app as app_elephas } from './apps/elephas'
import { app as app_sandboxd } from './apps/sandboxd'
import { app as app_zinc } from './apps/zinc'
import { app as app_darkmoon } from './apps/darkmoon'
import { app as app_dstack } from './apps/dstack'
import { app as app_geti } from './apps/geti'
import { app as app_kagent } from './apps/kagent'
import { app as app_versus_incident } from './apps/versus-incident'
import { app as app_agency_orchestrator } from './apps/agency-orchestrator'
import { app as app_baml } from './apps/baml'
import { app as app_escriptorium } from './apps/escriptorium'
import { app as app_google_ai_edge_eloquent } from './apps/google-ai-edge-eloquent'
import { app as app_swanlab } from './apps/swanlab'
import { app as app_resuma } from './apps/resuma'
import { app as app_applire } from './apps/applire'
import { app as app_destbreso_cv_generator } from './apps/destbreso-cv-generator'
import { app as app_applyjin } from './apps/applyjin'
import { app as app_open_accountant } from './apps/open-accountant'
import { app as app_ofintech_desk } from './apps/ofintech-desk'
import { app as app_rechly } from './apps/rechly'
import { app as app_writeamp } from './apps/writeamp'
import { app as app_boki } from './apps/boki'
import { app as app_ragleap_core } from './apps/ragleap-core'
import { app as app_ai_agent_vision } from './apps/ai-agent-vision'
export const localAiApps: ToolRecord[] = [
  app_ollama,
  app_llama_cpp,
  app_vllm,
  app_localai,
  app_tensorrt_llm,
  app_mlc_llm,
  app_sglang,
  app_exllamav2,
  app_koboldcpp,
  app_llamafile,
  app_mlx_lm,
  app_lm_studio,
  app_atomic_chat,
  app_jan,
  app_gpt4all,
  app_anythingllm,
  app_msty,
  app_cherry_studio,
  app_backyard_ai,
  app_enchanted,
  app_h2ogpt,
  app_open_interpreter,
  app_locally_uncensored,
  app_boltai,
  app_recursechat,
  app_draw_things,
  app_ekorbia,
  app_hanoki,
  app_hilbertraum,
  app_open_felix,
  app_osaurus,
  app_bobe,
  app_voxa,
  app_voxtmini,
  app_jarvis,
  app_open_webui,
  app_librechat,
  app_text_generation_webui,
  app_sillytavern,
  app_lobechat,
  app_big_agi,
  app_nextchat,
  app_page_assist,
  app_lastbrowser,
  app_browseros,
  app_chatbox,
  app_continue_dev,
  app_cline,
  app_atlarix,
  app_pearai,
  app_windsurf,
  app_sourcegraph_cody,
  app_tabby,
  app_codegpt,
  app_openhands,
  app_cursor,
  app_twinny,
  app_bodega_one_code,
  app_aider,
  app_shellgpt,
  app_aichat,
  app_tgpt,
  app_blackbox_ai,
  app_privategpt,
  app_quivr,
  app_khoj,
  app_dify,
  app_flowise,
  app_feeds_fun,
  app_langflow,
  app_llamaindex,
  app_haystack,
  app_ragflow,
  app_txtai,
  app_langchain,
  app_crewai,
  app_autogen,
  app_microsoft_agent_framework,
  app_semantic_kernel,
  app_langgraph,
  app_letta,
  app_pydantic_ai,
  app_superagi,
  app_leon_ai,
  app_agent_zero,
  app_frona,
  app_gpt_engineer,
  app_camel,
  app_taskweaver,
  app_dspy,
  app_openclaw,
  app_openhuman,
  app_hermes_agent,
  app_msty_go,
  app_whisper_cpp,
  app_faster_whisper,
  app_voz,
  app_piper_tts,
  app_parrot,
  app_coqui_tts,
  app_xtts_v2,
  app_bark,
  app_styletts_2,
  app_llava,
  app_ollama_vision_models,
  app_idefics,
  app_mlc_chat,
  app_pocketpal_ai,
  app_pocket_ai,
  app_private_llm,
  app_google_ai_edge_gallery,
  app_llm_farm,
  app_layla,
  app_maid,
  app_chapper,
  app_rikkahub,
  app_anythingllm_mobile,
  app_enclave_ai,
  app_liquid_apollo,
  app_noema,
  app_ai_on_device,
  app_locally_ai,
  app_arbiter,
  app_loci_ai,
  app_off_grid_ai,
  app_stable_diffusion,
  app_comfyui,
  app_automatic1111_webui,
  app_invoke_ai,
  app_fooocus,
  app_stableswarmui,
  app_controlnet,
  app_real_esrgan,
  app_animatediff,
  app_smart_connections,
  app_copilot_for_obsidian,
  app_text_generator,
  app_logseq_copilot,
  app_bmo_chatbot,
  app_joplin_ai,
  app_autogpt,
  app_babyagi,
  app_metagpt,
  app_agnai,
  app_risuai,
  app_rakugo,
  app_second_me,
  app_goose,
  app_zed,
  app_lemonade,
  app_foundry_local,
  app_amd_gaia,
  app_atomic_agent,
  app_dograh,
  app_kilo_code,
  app_opencode,
  app_maxkb,
  app_runanywhere,
  app_nvidia_g_assist,
  app_hyperlink_nexa,
  app_github_copilot_cli_local,
  app_atomic_bot,
  app_odysseus,
  app_exo,
  app_gpustack,
  app_onyx,
  app_phoneclaw,
  app_ypipe,
  app_n8n,
  app_docker_model_runner,
  app_on_device_ai,
  app_toolneuron,
  app_localai_apexcreator,
  app_diffusionbee,
  app_easy_diffusion,
  app_macwhisper,
  app_aquavoice,
  app_solair_ai,
  app_aori,
  app_rapr_ai,
  app_chatty_mini,
  app_unsloth,
  app_llama_factory,
  app_litellm,
  app_multica,
  app_nanobot,
  app_vane,
  app_agentic_inbox,
  app_aiclient2api,
  app_baserow,
  app_firecrawl,
  app_xberg,
  app_blinko,
  app_surfsense,
  app_strata,
  app_basalt,
  app_splash,
  app_coil,
  app_phone_harness,
  app_kruvo,
  app_localghost,
  app_llm_studio_go,
  app_openclient,
  app_zero1llm,
  app_mlx_audio,
  app_speechbrain,
  app_handy,
  app_fluidvoice,
  app_openwhispr,
  app_voicebox,
  app_krita_ai_diffusion,
  app_localmcp,
  app_libredb_studio,
  app_openrag,
  app_arynwood_mcp,
  app_localmindai,
  app_murmur,
  app_fullmoon,
  app_reins,
  app_conduit,
  app_phantasm,
  app_openvoiceos,
  app_hillnote,
  app_memex,
  app_trilium_notes,
  app_ramen,
  app_llm_vision,
  app_picoclaw,
  app_scrypted,
  app_screenpipe,
  app_dyad,
  app_genoffice,
  app_modly,
  app_open_generative_ai,
  app_labelme,
  app_openwork,
  app_airi,
  app_inbox_zero,
  app_inboxly,
  app_browser_use,
  app_nanobrowser,
  app_pagegrok,
  app_cc_switch,
  app_ultimate_vocal_remover,
  app_skales,
  app_halo,
  app_yovoice,
  app_voicestudio,
  app_open_science_desktop,
  app_cozyclay,
  app_papersgpt,
  app_solomd,
  app_nativ,
  app_newelle,
  app_oleafly,
  app_rescript,
  app_minutes,
  app_doodlenote,
  app_sokuji,
  app_aqbot,
  app_lyonesse,
  app_open_llm_vtuber,
  app_presenton,
  app_buzz_captions,
  app_logseq,
  app_anarlog,
  app_perfect_memory,
  app_meetini,
  app_searxng,
  app_linkwarden,
  app_tolaria,
  app_subtitle_edit,
  app_tero_subtitler,
  app_home_assistant_assist,
  app_home_generative_agent,
  app_ente_photos,
  app_local_operator,
  app_nekoni,
  app_iimagine_desktop,
  app_zeno,
  app_asiden,
  app_ensu,
  app_kernelai,
  app_llama_app,
  app_on_device_llm,
  app_candle_vllm,
  app_chroma,
  app_claude_code_local,
  app_clawrouter,
  app_cognee,
  app_cognira,
  app_dreamserver,
  app_dynamo,
  app_farfalle,
  app_fablecut,
  app_openshorts,
  app_lexora,
  app_alpaca,
  app_kition,
  app_pooled,
  app_askimo,
  app_myagents,
  app_libretranslate,
  app_gamestringer,
  app_humla,
  app_llmfit,
  app_orca,
  app_valo,
  app_webbrain,
  app_nativemind,
  app_audiosmith,
  app_atomic,
  app_kuku,
  app_reactive_resume,
  app_t3_code,
  app_paperclip,
  app_next_ai_draw_io,
  app_funclip,
  app_intentkit,
  app_izwi,
  app_karakeep,
  app_kserve,
  app_langchain_chatchat,
  app_langfuse,
  app_little_coder,
  app_lmdeploy,
  app_local_deep_research,
  app_longmemory,
  app_lorax,
  app_lucebox,
  app_meetily,
  app_transcriptionsuite,
  app_milvus,
  app_mission_control,
  app_mlx_serve,
  app_mlxcel,
  app_ollitert,
  app_omlx,
  app_openai_edge_tts,
  app_openllm,
  app_parlor,
  app_plano,
  app_qdrant,
  app_rapid_mlx,
  app_self_hosted_ai_starter_kit,
  app_shimmy,
  app_sidekick,
  app_siyuan,
  app_stable_diffusion_forge,
  app_surf,
  app_swiftlm,
  app_translate_books_with_llms,
  app_turbo_fieldfare,
  app_vllm_mlx,
  app_weaviate,
  app_web_search_mcp,
  app_willow_inference_server,
  app_radiant_canvas,
  app_ollama_local_ai,
  app_paios,
  app_ai_cutoutwerk,
  app_openmontage,
  app_private_mind,
  app_llm_hub,
  app_lm_playground,
  app_localmind,
  app_tokforge,
  app_friedrichai,
  app_snug_protocol,
  app_spiritbox_ultimate,
  app_oscilla,
  app_tina,
  app_return_editor,
  app_mlxhub,
  app_local_ai_chat_pocket,
  app_castmates,
  app_pajdo,
  app_tecadrisebot,
  app_frankly_ai,
  app_haplo_ai,
  app_pixlstash,
  app_photoprism,
  app_photoview,
  app_immich,
  app_evershelf,
  app_facet,
  app_excire_foto,
  app_mylio_photos,
  app_acdsee_photo_studio_ultimate,
  app_photomator,
  app_luminar_neo,
  app_aftershoot,
  app_pixelmator_pro,
  app_on1_photo_raw,
  app_tonfotos,
  app_ai_file_sorter,
  app_home_gallery,
  app_hiwaifu,
  app_memoryai,
  app_on_device_ai_translator,
  app_llamatik,
  app_caelum,
  app_chaterminal,
  app_lm_mini,
  app_compass_local_ai,
  app_cloak_local_ai,
  app_greencube,
  app_kai_9000,
  app_laria,
  app_compactifai_app,
  app_blorple,
  app_obscurify,
  app_genva,
  app_whisper_notes,
  app_aiko,
  app_weesper_transcribe,
  app_wafflenote,
  app_thunai_edge,
  app_loyal_ai,
  app_brave_leo,
  app_qwenpaw,
  app_lobsterai,
  app_vostlinx,
  app_outlier,
  app_readanydoc,
  app_chattermate,
  app_pocketbot,
  app_chocky,
  app_nosignal_ai,
  app_local_ai_huaxiaoman,
  app_locul,
  app_exprism,
  app_vanta_client,
  app_diffusionbear,
  app_amuse,
  app_keeploop,
  app_davinci_resolve_studio,
  app_raycast,
  app_enconvo,
  app_kerlig,
  app_immersive_translate,
  app_chatwise,
  app_utsuwa,
  app_thunderai,
  app_stability_matrix,
  app_guaardvark,
  app_topaz_photo,
  app_upscayl,
  app_topaz_gigapixel,
  app_unbagrnd,
  app_alh_pro,
  app_phosphene,
  app_llm_radar,
  app_docsgpt,
  app_notely_voice,
  app_voiceink,
  app_superwhisper,
  app_typingmind,
  app_brainsoup,
  app_yap_dictation,
  app_phorminx,
  app_bloks,
  app_vibe_transcribe,
  app_open_wispr,
  app_localtext2voice,
  app_dictate_keyboard,
  app_speakoflow,
  app_futo_voice_input,
  app_macparakeet,
  app_dicta_actnow,
  app_murmure,
  app_voicetypr,
  app_smart_second_brain,
  app_openchatcut,
  app_miosub,
  app_smartsub,
  app_note_companion,
  app_appflowy,
  app_writeopia,
  app_everywhere,
  app_notegen,
  app_airunner,
  app_orcah_studio,
  app_affine,
  app_grist,
  app_silverbullet,
  app_netron,
  app_turnstone,
  app_lekh_ai,
  app_colloqio,
  app_local_by_base_compute,
  app_apfel,
  app_docmost,
  app_localsr,
  app_mercury_cli,
  app_localbrief,
  app_vegaflow,
  app_localdive,
  app_dux,
  app_media_search,
  app_arden,
  app_openflowkit,
  app_kiln,
  app_pygpt,
  app_qownnotes,
  app_kelivo,
  app_applio,
  app_chainner,
  app_topaz_video,
  app_5ire,
  app_selene,
  app_short_video_factory,
  app_kangaroo,
  app_codepilot,
  app_row_bot,
  app_chat2db,
  app_pinokio,
  app_deepchat,
  app_open_notebook,
  app_kotaemon,
  app_librephotos,
  app_pictaria_server,
  app_frigate,
  app_gpt_researcher,
  app_fish_speech,
  app_mtplx,
  app_amical,
  app_argos_translate,
  app_linguister,
  app_dayflow,
  app_ai_notebook,
  app_obscura,
  app_univocal,
  app_openmausbot,
  app_stirling_pdf,
  app_stratosort,
  app_sprich,
  app_weesper_neon_flow,
  app_whispy,
  app_pixafind,
  app_refto,
  app_rin_chat,
  app_sablate,
  app_cocoindex,
  app_opendataloader_pdf,
  app_nutrient,
  app_docling,
  app_marker,
  app_mineru,
  app_unstructured,
  app_anyllm,
  app_local_ai_geetmark,
  app_local_ai_mail,
  app_pcai_photo_retouch,
  app_honey_llm,
  app_secret_ai,
  app_swerve_ai,
  app_ecc,
  app_oriveo,
  app_open_paper,
  app_sentient_os,
  app_remynd,
  app_webai,
  app_local_ai_nuracode,
  app_rowboat,
  app_pyvideotrans,
  app_videolingo,
  app_witsy,
  app_aloe_scribe,
  app_openscribe,
  app_note67,
  app_synfu,
  app_voicely,
  app_vow_ask_your_files,
  app_indie_ingenuity_compass,
  app_onetrainer,
  app_pr_agent,
  app_openqodex,
  app_fabric,
  app_bolt_diy,
  app_snapotter,
  app_wake,
  app_holaos,
  app_terax,
  app_wren_ai,
  app_bambooai,
  app_aipoch_open_science,
  app_munder_difflin,
  app_photonix,
  app_subwave,
  app_penecho,
  app_meme_search,
  app_lingarr,
  app_weknora,
  app_nocobase,
  app_budibase,
  app_tooljet,
  app_kady,
  app_unstract,
  app_pipeshub,
  app_pandawiki,
  app_notediscovery,
  app_docspell,
  app_taxhacker,
  app_morphic,
  app_cindy,
  app_openagent,
  app_moltis,
  app_deeix_chat,
  app_octop,
  app_bitterbot,
  app_zeroclaw,
  app_olares,
  app_onlyoffice_docs,
  app_agenvoy,
  app_laya,
  app_super_agent_party,
  app_trailsnap,
  app_nocodb,
  app_typebot,
  app_activepieces,
  app_libre_webui,
  app_tabpilot,
  app_opcode,
  app_emdash,
  app_sim,
  app_chatwoot,
  app_fastgpt,
  app_langbot,
  app_label_studio,
  app_browser_mcp,
  app_lollms_webui,
  app_cloud_cli,
  app_codeg,
  app_1panel,
  app_repomix,
  app_atlas,
  app_pi_desktop,
  app_cvat,
  app_fiftyone,
  app_claude_mem,
  app_trendradar,
  app_h2o_llm_studio,
  app_agenta,
  app_apache_maka,
  app_claude_devtools,
  app_openbitfun,
  app_vibe_research,
  app_chainforge,
  app_lithe,
  app_usertour,
  app_claude_real_video,
  app_memmy_agent,
  app_mindfs,
  app_openadapt,
  app_inkeep_agents,
  app_specstory,
  app_hexabot,
  app_synaplan,
  app_frontman,
  app_sleap,
  app_kibitz,
  app_rssbox,
  app_avibe,
  app_dagu,
  app_compunity,
  app_dictaflow,
  app_heynixi,
  app_ghosty_notes,
  app_voik,
  app_prokoll,
  app_respectaso,
  app_akatheon,
  app_transcribeit,
  app_voxstudio,
  app_martinloop,
  app_vigil_soc,
  app_ilastik,
  app_lightning_pose,
  app_seekerclaw,
  app_devo,
  app_olla,
  app_tiledesk,
  app_bankmcp,
  app_audiototext,
  app_my_virtual_office,
  app_stella,
  app_llmkube,
  app_sdmetrics,
  app_mattermost_agents,
  app_orbi,
  app_starcat,
  app_claude_command_center,
  app_inference_gateway,
  app_appfl,
  app_forge_orchestrator,
  app_taskuary,
  app_jenny,
  app_swarm_workspace_manager,
  app_nextcloud_assistant,
  app_writher,
  app_fed_biomed,
  app_front_porch_ai,
  app_doc_haus,
  app_total_agent_memory,
  app_paperwise,
  app_taskyon,
  app_capka,
  app_eidon_ai,
  app_pretype,
  app_lunargate,
  app_whisperstream,
  app_transcribe_offline,
  app_open_assistant,
  app_llm_router,
  app_remembra,
  app_voxkey,
  app_pathrule,
  app_audiobud,
  app_captain_memo,
  app_napari_chat_assistant,
  app_palace,
  app_personalclaw,
  app_diariz,
  app_nox,
  app_aiursoft_ollama_gateway,
  app_nobodywho_chat,
  app_llm_fw,
  app_qube,
  app_holdspeak,
  app_marbor,
  app_next_wiki,
  app_remiai,
  app_talk_dat,
  app_zettabrain_rag,
  app_chatz,
  app_void,
  app_tandem_browser,
  app_flymd,
  app_cellpose,
  app_torrix,
  app_avclabs_photo_enhancer,
  app_blue_iris,
  app_dictivo,
  app_digikam,
  app_izotope_nectar,
  app_izotope_neoverb,
  app_izotope_ozone,
  app_izotope_rx,
  app_gptlocalhost,
  app_hovor,
  app_memo_ai,
  app_octipus,
  app_omit_redact,
  app_private_ai_models,
  app_photolife,
  app_radiant_photo,
  app_sandbook,
  app_scrieb,
  app_sonible_pure_level,
  app_sonible_pure_unmask,
  app_sonible_smartchain,
  app_sonible_smarteq,
  app_speakup,
  app_speechpulse,
  app_videoproc_converter_ai,
  app_voibe,
  app_whisper_mate,
  app_whisperian,
  app_tts_webui,
  app_usecomputer,
  app_dictus_desktop,
  app_aiden,
  app_riffado,
  app_ownpilot,
  app_new_api,
  app_hindsight,
  app_kestra,
  app_nanoclaw,
  app_vibe_trading,
  app_daily_stock_analysis,
  app_moneyprinterturbo,
  app_deeptutor,
  app_ocrmypdf,
  app_openmaic,
  app_open_design,
  app_opencodereview,
  app_oh_my_pi,
  app_aionui,
  app_prefy,
  app_tradingagents,
  app_headroom,
  app_graphify,
  app_eigent,
  app_mlflow,
  app_promptfoo,
  app_opik,
  app_windmill,
  app_codewhale,
  app_concat,
  app_maxun,
  app_hyperframes,
  app_shotcut,
  app_rembg,
  app_whisperx,
  app_ebook2audiobook,
  app_hyprwhspr,
  app_vocalinux,
  app_muesli,
  app_cotabby,
  app_code_review_graph,
  app_kodus,
  app_obot,
  app_qmd,
  app_openchamber,
  app_papra,
  app_basic_memory,
  app_zoneminder,
  app_viseron,
  app_openscreen,
  app_the_anime_scripter,
  app_text_grab,
  app_koharu,
  app_read_frog,
  app_esearch,
  app_pictopy,
  app_local_lens,
  app_calibraw,
  app_stranslate,
  app_snow_shot,
  app_pdf_craft,
  app_translate_it,
  app_gptme,
  app_hollama,
  app_memanto,
  app_erudi,
  app_audioscript,
  app_delive,
  app_mediachef,
  app_whispaste,
  app_transub,
  app_tomoru,
  app_rollfilm,
  app_baocut,
  app_commonplace,
  app_lumina,
  app_agentgateway,
  app_llm_d,
  app_mcphub,
  app_toolhive,
  app_markra,
  app_nowen_note,
  app_holmesgpt,
  app_eca,
  app_ralph_tui,
  app_roborev,
  app_devoxxgenie,
  app_codanna,
  app_sourcebot,
  app_ramalama,
  app_rapidocr,
  app_rembrandt,
  app_nextgenup,
  app_remiqora,
  app_neural_amp_modeler,
  app_aurora_sre,
  app_blurt,
  app_chordvox,
  app_grimoire,
  app_higress,
  app_lexicon,
  app_marimo,
  app_mirobody,
  app_oh_my_ppt,
  app_ollaya,
  app_openasr,
  app_openresearch,
  app_orange_data_mining,
  app_peekaboo,
  app_rag_assistant_for_zotero,
  app_ranuts_document,
  app_talkify,
  app_tensorsharp,
  app_vocamac,
  app_xerj,
  app_paperless_ngx,
  app_paddleocr,
  app_pdfmathtranslate,
  app_skyvern,
  app_pi_coding_agent,
  app_deerflow,
  app_crush,
  app_agenticseek,
  app_astrbot,
  app_cowagent,
  app_lunatranslator,
  app_easydict,
  app_darktable,
  app_rapidraw,
  app_vidbee,
  app_kiss_translator,
  app_agentmemory,
  app_agno,
  app_archon,
  app_autoclip,
  app_axolotl,
  app_bisheng,
  app_cactus,
  app_codecompanion_nvim,
  app_codex_cli,
  app_crawl4ai,
  app_cua,
  app_db_gpt,
  app_funasr,
  app_garak,
  app_hermes_desktop,
  app_jcode,
  app_kdenlive,
  app_llama_swap,
  app_magnitude,
  app_masscode,
  app_mastra,
  app_mem0,
  app_memos,
  app_memu,
  app_opengym,
  app_openviking,
  app_phoenix,
  app_ruoyi_ai,
  app_semantica,
  app_sqlbot,
  app_webllm,
  app_bifrost,
  app_code_graph_rag,
  app_codeburn,
  app_cog,
  app_digup,
  app_engram,
  app_falkordb,
  app_geniex,
  app_genkit,
  app_hex,
  app_linger,
  app_litert_lm,
  app_litgpt,
  app_ludwig,
  app_manifest_llm_gateway,
  app_nullclaw,
  app_opencompass,
  app_openmed,
  app_openvino,
  app_orkas,
  app_vespa,
  app_vllm_semantic_router,
  app_yogurt,
  app_strix,
  app_pentagi,
  app_ifixai,
  app_skillspector,
  app_discourse_ai,
  app_kong_gateway,
  app_helicone,
  app_deepspeed,
  app_colossalai,
  app_megatron_lm,
  app_faiss,
  app_lmcache,
  app_flashinfer,
  app_vllm_omni,
  app_triton_inference_server,
  app_tensorflow_serving,
  app_soup,
  app_experiential,
  app_openbot,
  app_learnharness,
  app_horizon,
  app_quantdinger,
  app_everos,
  app_opencreator,
  app_arcreel,
  app_open_multi_agent,
  app_dossier,
  app_autorag,
  app_lean_ctx,
  app_reme,
  app_memmachine,
  app_mcp_memory_service,
  app_ctranslate2,
  app_fastflowlm,
  app_roboflow_inference,
  app_mercury_agent,
  app_nanocoder,
  app_zoo_code,
  app_paca,
  app_future_agi,
  app_langwatch,
  app_openlit,
  app_nono,
  app_whispering,
  app_openless,
  app_freeflow,
  app_openoats,
  app_morphik_core,
  app_vexa,
  app_bionic_gpt,
  app_ltx_desktop,
  app_mike,
  app_rikai_translate,
  app_lichtfeld_studio,
  app_clearcam,
  app_manga_image_translator,
  app_openutau,
  app_autosubs,
  app_neuralnote,
  app_waveprompt,
  app_separatevocals,
  app_vocal2midi,
  app_harly,
  app_crisp_video,
  app_vieneu_tts,
  app_nodetool,
  app_ohmyshot,
  app_trex,
  app_paddler,
  app_llamastash,
  app_dive,
  app_nomily,
  app_knownote,
  app_abu,
  app_observer_ai,
  app_camera_ui,
  app_lightnvr,
  app_opennvr,
  app_cowork_os,
  app_isair_jarvis,
  app_wingman_ai,
  app_overtchat,
  app_mimvox,
  app_vocello,
  app_pandrator,
  app_sdai,
  app_freestyle,
  app_meeting_transcriber,
  app_stenoai,
  app_voquill,
  app_opentypeless,
  app_sayit,
  app_apipark,
  app_audioghost_ai,
  app_autohand_code,
  app_beetroot,
  app_cicada,
  app_cove,
  app_dashai,
  app_defthand,
  app_docling_studio,
  app_dodari,
  app_gaia,
  app_gomodel,
  app_heard,
  app_helix,
  app_hippo_memory,
  app_hob,
  app_knovum,
  app_kraken,
  app_kronk,
  app_localminidrama,
  app_memorix,
  app_mibee_nvr,
  app_mika,
  app_mindroom,
  app_mirli,
  app_omni,
  app_openvino_model_server,
  app_pagekin,
  app_pasteguard,
  app_pdfmathtranslate_next,
  app_pinvou_agent,
  app_pocket_tank,
  app_project_maya,
  app_qtranslate,
  app_sourceweft,
  app_superlocalmemory,
  app_taos,
  app_thclaws,
  app_uteke,
  app_wenlan,
  app_librefang,
  app_zeraix,
  app_orbit,
  app_opensubs,
  app_arara_voice,
  app_voltip,
  app_llamactl,
  app_better_vault,
  app_nod,
  app_flide,
  app_dreamshift,
  app_flyx,
  app_superpicky,
  app_iv_studio,
  app_songe,
  app_lettuceai,
  app_synthadoc,
  app_hermes_router,
  app_algernon,
  app_pmetal,
  app_suparagent,
  app_openhack,
  app_keystone,
  app_kwant,
  app_kindi,
  app_loors,
  app_plinth,
  app_verdict,
  app_waifu2x_extension_gui,
  app_openjet,
  app_lumio,
  app_autodoc,
  app_gno,
  app_phasyn_studio,
  app_vapourkit,
  app_frameshift,
  app_kaman_ai_translator,
  app_sillage,
  app_ollama_client,
  app_lilbee,
  app_scanly,
  app_zmninjang,
  app_papyrus,
  app_panelize,
  app_click_n_translate,
  app_rwkv_app,
  app_cutawan,
  app_tale,
  app_nuxiva,
  app_janus,
  app_ocak,
  app_plainsay,
  app_vortelio,
  app_nekko_agent,
  app_jestype,
  app_spokenly,
  app_talat,
  app_lumabrowser,
  app_neomind,
  app_opencodex,
  app_echobird,
  app_mix_studio,
  app_ratica,
  app_youcoded,
  app_lucinate,
  app_nurby,
  app_joebro,
  app_ambersight,
  app_mold,
  app_tater,
  app_voxta,
  app_offlinegpt,
  app_lemolm,
  app_m1k3,
  app_kun,
  app_minuspod,
  app_lonelynathan,
  app_draggy,
  app_uniquechat,
  app_captionshaper,
  app_diction,
  app_screenmind,
  app_toshllm,
  app_alzeo,
  app_reelsaw,
  app_reply_better_ai,
  app_nosia,
  app_tonguetype,
  app_openwhisper,
  app_blitztext,
  app_enviouswispr,
  app_turbollm,
  app_shiyin,
  app_kokon,
  app_dodaios,
  app_pibot,
  app_hitoku_draft,
  app_joanium,
  app_quo,
  app_tierlm,
  app_deskdive,
  app_openskydive,
  app_mlx_studio,
  app_backglance,
  app_grux_ai,
  app_inferpal,
  app_cogitae,
  app_inferencer,
  app_ownai,
  app_quobi,
  app_verzeta_studio,
  app_biscotti,
  app_typewhisper,
  app_hyperwhisper,
  app_tuxtalk,
  app_voconly,
  app_vocaphone,
  app_fregata,
  app_aigoodbye,
  app_askbotty,
  app_cabin_ai,
  app_clearminutes,
  app_conjure,
  app_dontkeep,
  app_keysay,
  app_lelau,
  app_local_ai_notes,
  app_localpix,
  app_localmee,
  app_metalmind,
  app_mollama,
  app_mortise,
  app_newton,
  app_nodal,
  app_mura,
  app_ondia,
  app_pastura,
  app_privacy_ai,
  app_l3m,
  app_basil,
  app_private_transcriber,
  app_radostllm,
  app_ragondin,
  app_resident,
  app_scribekit,
  app_thoth_ai_scribe,
  app_ultrajournal,
  app_viska,
  app_vocatim,
  app_ygor,
  app_timesheetme,
  app_caretaky,
  app_tabroost,
  app_dognugget,
  app_cedesk,
  app_huiyi,
  app_resume_matcher,
  app_jadeai,
  app_career_ops,
  app_ostt,
  app_local_studio,
  app_ai_go,
  app_fully_local_transcribe,
  app_kea_voice,
  app_local_transcriber,
  app_voiceflow,
  app_vocaldi,
  app_ia_locale_facile_studio,
  app_oats,
  app_braina,
  app_penguinharness,
  app_agent_safehouse,
  app_siliconscope,
  app_x_anylabeling,
  app_sdnext,
  app_paritok,
  app_wigolo,
  app_agentfield,
  app_laminar,
  app_areno,
  app_fast_agent,
  app_okf_agent_memory,
  app_opensre,
  app_synapseorch,
  app_ai_playground,
  app_fastsurfer,
  app_fx,
  app_mcpjam,
  app_reef,
  app_agent_qa,
  app_archestra,
  app_elephas,
  app_sandboxd,
  app_zinc,
  app_darkmoon,
  app_dstack,
  app_geti,
  app_kagent,
  app_versus_incident,
  app_agency_orchestrator,
  app_baml,
  app_escriptorium,
  app_google_ai_edge_eloquent,
  app_swanlab,
  app_resuma,
  app_applire,
  app_destbreso_cv_generator,
  app_applyjin,
  app_open_accountant,
  app_ofintech_desk,
  app_ai_agent_vision,
  app_rechly,
  app_writeamp,
  app_boki,
  app_ragleap_core,
]

export const TOTAL_TOOL_COUNT = localAiApps.length

export const TOTAL_TOOL_COUNT_BY_LOCALITY = localAiApps.reduce(
  (counts, tool) => {
    counts[tool.locality] = (counts[tool.locality] ?? 0) + 1
    return counts
  },
  {} as Record<ToolRecord['locality'], number>
)
