// Power Local LLM — barrel of all written articles.
// Slugs registered in slugs.ts but absent from this map will fall through to the
// "Coming Soon" template at the article page level.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { localAiApps } from './apps-barrel'
import { applyDirectoryDate, DIRECTORY_ARTICLE_KEY } from './directory-date'

import { article as a_aori_ai_personal_agent_review } from './articles/aori-ai-personal-agent-review'
import { article as a_rapr_ai_review } from './articles/rapr-ai-review'
import { article as a_open_felix_review } from './articles/open-felix-review'
import { article as a_bobe_review } from './articles/bobe-review'
import { article as a_osaurus_ai_review } from './articles/osaurus-ai-review'
import { article as a_hanoki_review } from './articles/hanoki-review'
import { article as a_voxa_review } from './articles/voxa-review'
import { article as a_voxtmini_review } from './articles/voxtmini-review'
import { article as a_jarvis_mac_review } from './articles/jarvis-mac-review'
import { article as a_locally_ai_review } from './articles/locally-ai-review'
import { article as a_arbiter_local_ai_chat_review } from './articles/arbiter-local-ai-chat-review'
import { article as a_chatty_mini_review } from './articles/chatty-mini-review'
import { article as a_continue_dev_review } from './articles/continue-dev-review'
import { article as a_cline_review } from './articles/cline-review'
import { article as a_cognira_review } from './articles/cognira-review'
import { article as a_atlarix_review } from './articles/atlarix-review'
import { article as a_pearai_review } from './articles/pearai-review'
import { article as a_windsurf_review } from './articles/windsurf-review'
import { article as a_sourcegraph_cody_review } from './articles/sourcegraph-cody-review'
import { article as a_tabby_review } from './articles/tabby-review'
import { article as a_codegpt_review } from './articles/codegpt-review'
import { article as a_openhands_review } from './articles/openhands-review'
import { article as a_cursor_local_mode_review } from './articles/cursor-local-mode-review'
import { article as a_chapper_review } from './articles/chapper-review'
import { article as a_controlnet_review } from './articles/controlnet-review'
import { article as a_maid_review } from './articles/maid-review'
import { article as a_stableswarmui_review } from './articles/stableswarmui-review'
import { article as a_fooocus_review } from './articles/fooocus-review'
import { article as a_invokeai_review } from './articles/invokeai-review'
import { article as a_automatic1111_review } from './articles/automatic1111-review'
import { article as a_llm_farm_review } from './articles/llm-farm-review'
import { article as a_layla_review } from './articles/layla-review'
import { article as a_private_mind_review } from './articles/private-mind-review'
import { article as a_llm_hub_review } from './articles/llm-hub-review'
import { article as a_lm_playground_review } from './articles/lm-playground-review'
import { article as a_localmind_review } from './articles/localmind-review'
import { article as a_tokforge_review } from './articles/tokforge-review'
import { article as a_local_ai_geetmark_review } from './articles/local-ai-geetmark-review'
import { article as a_local_ai_mail_review } from './articles/local-ai-mail-review'
import { article as a_pcai_photo_retouch_review } from './articles/pcai-photo-retouch-review'
import { article as a_honey_llm_review } from './articles/honey-llm-review'
import { article as a_secret_ai_review } from './articles/secret-ai-review'
import { article as a_swerve_ai_review } from './articles/swerve-ai-review'
import { article as a_friedrichai_review } from './articles/friedrichai-review'
import { article as a_snug_protocol_review } from './articles/snug-protocol-review'
import { article as a_spiritbox_ultimate_review } from './articles/spiritbox-ultimate-review'
import { article as a_oscilla_review } from './articles/oscilla-review'
import { article as a_tina_review } from './articles/tina-review'
import { article as a_return_editor_review } from './articles/return-editor-review'
import { article as a_mlxhub_review } from './articles/mlxhub-review'
import { article as a_local_ai_chat_pocket_review } from './articles/local-ai-chat-pocket-review'
import { article as a_pixlstash_review } from './articles/pixlstash-review'
import { article as a_photoprism_review } from './articles/photoprism-review'
import { article as a_photoview_review } from './articles/photoview-review'
import { article as a_whisper_notes_review } from './articles/whisper-notes-review'
import { article as a_aiko_review } from './articles/aiko-review'
import { article as a_weesper_transcribe_review } from './articles/weesper-transcribe-review'
import { article as a_wafflenote_review } from './articles/wafflenote-review'
import { article as a_thunai_edge_review } from './articles/thunai-edge-review'
import { article as a_loyal_ai_review } from './articles/loyal-ai-review'
import { article as a_vostlinx_review } from './articles/vostlinx-review'
import { article as a_outlier_review } from './articles/outlier-review'
import { article as a_readanydoc_review } from './articles/readanydoc-review'
import { article as a_chattermate_review } from './articles/chattermate-review'
import { article as a_pocketbot_review } from './articles/pocketbot-review'
import { article as a_chocky_review } from './articles/chocky-review'
import { article as a_nosignal_ai_review } from './articles/nosignal-ai-review'
import { article as a_local_ai_huaxiaoman_review } from './articles/local-ai-huaxiaoman-review'
import { article as a_locul_review } from './articles/locul-review'
import { article as a_exprism_review } from './articles/exprism-review'
import { article as a_vanta_client_review } from './articles/vanta-client-review'
import { article as a_diffusionbear_review } from './articles/diffusionbear-review'
import { article as a_amuse_review } from './articles/amuse-review'
import { article as a_keeploop_review } from './articles/keeploop-review'
import { article as a_davinci_resolve_studio_review } from './articles/davinci-resolve-studio-review'
import { article as a_raycast_review } from './articles/raycast-review'
import { article as a_enconvo_review } from './articles/enconvo-review'
import { article as a_kerlig_review } from './articles/kerlig-review'
import { article as a_immersive_translate_review } from './articles/immersive-translate-review'
import { article as a_chatwise_review } from './articles/chatwise-review'
import { article as a_utsuwa_review } from './articles/utsuwa-review'
import { article as a_thunderai_review } from './articles/thunderai-review'
import { article as a_stability_matrix_review } from './articles/stability-matrix-review'
import { article as a_guaardvark_review } from './articles/guaardvark-review'
import { article as a_topaz_photo_review } from './articles/topaz-photo-review'
import { article as a_upscayl_review } from './articles/upscayl-review'
import { article as a_topaz_gigapixel_review } from './articles/topaz-gigapixel-review'
import { article as a_unbagrnd_review } from './articles/unbagrnd-review'
import { article as a_alh_pro_review } from './articles/alh-pro-review'
import { article as a_phosphene_review } from './articles/phosphene-review'
import { article as a_llm_radar_review } from './articles/llm-radar-review'
import { article as a_docsgpt_review } from './articles/docsgpt-review'
import { article as a_notely_voice_review } from './articles/notely-voice-review'
import { article as a_voiceink_review } from './articles/voiceink-review'
import { article as a_superwhisper_review } from './articles/superwhisper-review'
import { article as a_typingmind_review } from './articles/typingmind-review'
import { article as a_brainsoup_review } from './articles/brainsoup-review'
import { article as a_yap_dictation_review } from './articles/yap-dictation-review'
import { article as a_phorminx_review } from './articles/phorminx-review'
import { article as a_bloks_review } from './articles/bloks-review'
import { article as a_vibe_transcribe_review } from './articles/vibe-transcribe-review'
import { article as a_open_wispr_review } from './articles/open-wispr-review'
import { article as a_localtext2voice_review } from './articles/localtext2voice-review'
import { article as a_dictate_keyboard_review } from './articles/dictate-keyboard-review'
import { article as a_speakoflow_review } from './articles/speakoflow-review'
import { article as a_futo_voice_input_review } from './articles/futo-voice-input-review'
import { article as a_macparakeet_review } from './articles/macparakeet-review'
import { article as a_dicta_actnow_review } from './articles/dicta-actnow-review'
import { article as a_murmure_review } from './articles/murmure-review'
import { article as a_voicetypr_review } from './articles/voicetypr-review'
import { article as a_smart_second_brain_review } from './articles/smart-second-brain-review'
import { article as a_openchatcut_review } from './articles/openchatcut-review'
import { article as a_miosub_review } from './articles/miosub-review'
import { article as a_smartsub_review } from './articles/smartsub-review'
import { article as a_note_companion_review } from './articles/note-companion-review'
import { article as a_appflowy_review } from './articles/appflowy-review'
import { article as a_writeopia_review } from './articles/writeopia-review'
import { article as a_everywhere_review } from './articles/everywhere-review'
import { article as a_notegen_review } from './articles/notegen-review'
import { article as a_airunner_review } from './articles/airunner-review'
import { article as a_orcah_studio_review } from './articles/orcah-studio-review'
import { article as a_affine_review } from './articles/affine-review'
import { article as a_grist_review } from './articles/grist-review'
import { article as a_silverbullet_review } from './articles/silverbullet-review'
import { article as a_netron_review } from './articles/netron-review'
import { article as a_turnstone_review } from './articles/turnstone-review'
import { article as a_lekh_ai_review } from './articles/lekh-ai-review'
import { article as a_colloqio_review } from './articles/colloqio-review'
import { article as a_local_by_base_compute_review } from './articles/local-by-base-compute-review'
import { article as a_apfel_review } from './articles/apfel-review'
import { article as a_docmost_review } from './articles/docmost-review'
import { article as a_localsr_review } from './articles/localsr-review'
import { article as a_mercury_cli_review } from './articles/mercury-cli-review'
import { article as a_localbrief_review } from './articles/localbrief-review'
import { article as a_vegaflow_review } from './articles/vegaflow-review'
import { article as a_localdive_review } from './articles/localdive-review'
import { article as a_dux_review } from './articles/dux-review'
import { article as a_media_search_review } from './articles/media-search-review'
import { article as a_arden_review } from './articles/arden-review'
import { article as a_openflowkit_review } from './articles/openflowkit-review'
import { article as a_kiln_review } from './articles/kiln-review'
import { article as a_pygpt_review } from './articles/pygpt-review'
import { article as a_qownnotes_review } from './articles/qownnotes-review'
import { article as a_kelivo_review } from './articles/kelivo-review'
import { article as a_applio_review } from './articles/applio-review'
import { article as a_chainner_review } from './articles/chainner-review'
import { article as a_topaz_video_review } from './articles/topaz-video-review'
import { article as a_5ire_review } from './articles/5ire-review'
import { article as a_selene_review } from './articles/selene-review'
import { article as a_short_video_factory_review } from './articles/short-video-factory-review'
import { article as a_kangaroo_review } from './articles/kangaroo-review'
import { article as a_codepilot_review } from './articles/codepilot-review'
import { article as a_row_bot_review } from './articles/row-bot-review'
import { article as a_chat2db_review } from './articles/chat2db-review'
import { article as a_pinokio_review } from './articles/pinokio-review'
import { article as a_deepchat_review } from './articles/deepchat-review'
import { article as a_open_notebook_review } from './articles/open-notebook-review'
import { article as a_kotaemon_review } from './articles/kotaemon-review'
import { article as a_videolingo_review } from './articles/videolingo-review'
import { article as a_witsy_review } from './articles/witsy-review'
import { article as a_aloe_scribe_review } from './articles/aloe-scribe-review'
import { article as a_openscribe_review } from './articles/openscribe-review'
import { article as a_note67_review } from './articles/note67-review'
import { article as a_synfu_review } from './articles/synfu-review'
import { article as a_voicely_review } from './articles/voicely-review'
import { article as a_vow_ask_your_files_review } from './articles/vow-ask-your-files-review'
import { article as a_indie_ingenuity_compass_review } from './articles/indie-ingenuity-compass-review'
import { article as a_onetrainer_review } from './articles/onetrainer-review'
import { article as a_pr_agent_review } from './articles/pr-agent-review'
import { article as a_openqodex_review } from './articles/openqodex-review'
import { article as a_fabric_review } from './articles/fabric-review'
import { article as a_bolt_diy_review } from './articles/bolt-diy-review'
import { article as a_librephotos_review } from './articles/librephotos-review'
import { article as a_pictaria_server_review } from './articles/pictaria-server-review'
import { article as a_frigate_review } from './articles/frigate-review'
import { article as a_gpt_researcher_review } from './articles/gpt-researcher-review'
import { article as a_fish_speech_review } from './articles/fish-speech-review'
import { article as a_mtplx_review } from './articles/mtplx-review'
import { article as a_amical_review } from './articles/amical-review'
import { article as a_argos_translate_review } from './articles/argos-translate-review'
import { article as a_linguister_review } from './articles/linguister-review'
import { article as a_dayflow_review } from './articles/dayflow-review'
import { article as a_ai_notebook_review } from './articles/ai-notebook-review'
import { article as a_univocal_review } from './articles/univocal-review'
import { article as a_openmausbot_review } from './articles/openmausbot-review'
import { article as a_stirling_pdf_review } from './articles/stirling-pdf-review'
import { article as a_stratosort_review } from './articles/stratosort-review'
import { article as a_sprich_review } from './articles/sprich-review'
import { article as a_weesper_neon_flow_review } from './articles/weesper-neon-flow-review'
import { article as a_whispy_review } from './articles/whispy-review'
import { article as a_pixafind_review } from './articles/pixafind-review'
import { article as a_refto_review } from './articles/refto-review'
import { article as a_rin_chat_review } from './articles/rin-chat-review'
import { article as a_sablate_review } from './articles/sablate-review'
import { article as a_cocoindex_review } from './articles/cocoindex-review'
import { article as a_opendataloader_pdf_review } from './articles/opendataloader-pdf-review'
import { article as a_nutrient_review } from './articles/nutrient-review'
import { article as a_docling_review } from './articles/docling-review'
import { article as a_marker_review } from './articles/marker-review'
import { article as a_mineru_review } from './articles/mineru-review'
import { article as a_unstructured_review } from './articles/unstructured-review'
import { article as a_transcriptionsuite_review } from './articles/transcriptionsuite-review'
import { article as a_parrot_review } from './articles/parrot-review'
import { article as a_hiwaifu_review } from './articles/hiwaifu-review'
import { article as a_memoryai_review } from './articles/memoryai-review'
import { article as a_perfect_memory_review } from './articles/perfect-memory-review'
import { article as a_meetini_review } from './articles/meetini-review'
import { article as a_on_device_ai_translator_review } from './articles/on-device-ai-translator-review'
import { article as a_llamatik_review } from './articles/llamatik-review'
import { article as a_castmates_review } from './articles/castmates-review'
import { article as a_pajdo_review } from './articles/pajdo-review'
import { article as a_tecadrisebot_review } from './articles/tecadrisebot-review'
import { article as a_immich_review } from './articles/immich-review'
import { article as a_evershelf_review } from './articles/evershelf-review'
import { article as a_facet_review } from './articles/facet-review'
import { article as a_excire_foto_review } from './articles/excire-foto-review'
import { article as a_mylio_photos_review } from './articles/mylio-photos-review'
import { article as a_acdsee_photo_studio_ultimate_review } from './articles/acdsee-photo-studio-ultimate-review'
import { article as a_photomator_review } from './articles/photomator-review'
import { article as a_luminar_neo_review } from './articles/luminar-neo-review'
import { article as a_aftershoot_review } from './articles/aftershoot-review'
import { article as a_pixelmator_pro_review } from './articles/pixelmator-pro-review'
import { article as a_on1_photo_raw_review } from './articles/on1-photo-raw-review'
import { article as a_tonfotos_review } from './articles/tonfotos-review'
import { article as a_ai_file_sorter_review } from './articles/ai-file-sorter-review'
import { article as a_home_gallery_review } from './articles/home-gallery-review'
import { article as a_frankly_ai_review } from './articles/frankly-ai-review'
import { article as a_haplo_ai_review } from './articles/haplo-ai-review'
import { article as a_surfsense_review } from './articles/surfsense-review'
import { article as a_strata_review } from './articles/strata-review'
import { article as a_basalt_review } from './articles/basalt-review'
import { article as a_splash_review } from './articles/splash-review'
import { article as a_coil_review } from './articles/coil-review'
import { article as a_phone_harness_review } from './articles/phone-harness-review'
import { article as a_kruvo_review } from './articles/kruvo-review'
import { article as a_localghost_review } from './articles/localghost-review'
import { article as a_llm_studio_go_review } from './articles/llm-studio-go-review'
import { article as a_openclient_review } from './articles/openclient-review'
import { article as a_zero1llm_review } from './articles/zero1llm-review'
import { article as a_speechbrain_review } from './articles/speechbrain-review'
import { article as a_localmcp_review } from './articles/localmcp-review'
import { article as a_libredb_studio_review } from './articles/libredb-studio-review'
import { article as a_openrag_review } from './articles/openrag-review'
import { article as a_arynwood_mcp_review } from './articles/arynwood-mcp-review'
import { article as a_localmindai_review } from './articles/localmindai-review'
import { article as a_murmur_review } from './articles/murmur-review'
import { article as a_fullmoon_review } from './articles/fullmoon-review'
import { article as a_reins_review } from './articles/reins-review'
import { article as a_conduit_review } from './articles/conduit-review'
import { article as a_phantasm_review } from './articles/phantasm-review'
import { article as a_openvoiceos_review } from './articles/openvoiceos-review'
import { article as a_hillnote_review } from './articles/hillnote-review'
import { article as a_trilium_notes_review } from './articles/trilium-notes-review'
import { article as a_ramen_review } from './articles/ramen-review'
import { article as a_llm_vision_review } from './articles/llm-vision-review'
import { article as a_picoclaw_review } from './articles/picoclaw-review'
import { article as a_scrypted_review } from './articles/scrypted-review'
import { article as a_screenpipe_review } from './articles/screenpipe-review'
import { article as a_dyad_review } from './articles/dyad-review'
import { article as a_genoffice_review } from './articles/genoffice-review'
import { article as a_modly_review } from './articles/modly-review'
import { article as a_open_generative_ai_review } from './articles/open-generative-ai-review'
import { article as a_labelme_review } from './articles/labelme-review'
import { article as a_openwork_review } from './articles/openwork-review'
import { article as a_airi_review } from './articles/airi-review'
import { article as a_inbox_zero_review } from './articles/inbox-zero-review'
import { article as a_inboxly_review } from './articles/inboxly-review'
import { article as a_browser_use_review } from './articles/browser-use-review'
import { article as a_nanobrowser_review } from './articles/nanobrowser-review'
import { article as a_pagegrok_review } from './articles/pagegrok-review'
import { article as a_cc_switch_review } from './articles/cc-switch-review'
import { article as a_ultimate_vocal_remover_review } from './articles/ultimate-vocal-remover-review'
import { article as a_skales_review } from './articles/skales-review'
import { article as a_halo_review } from './articles/halo-review'
import { article as a_yovoice_review } from './articles/yovoice-review'
import { article as a_voicestudio_review } from './articles/voicestudio-review'
import { article as a_open_science_desktop_review } from './articles/open-science-desktop-review'
import { article as a_cozyclay_review } from './articles/cozyclay-review'
import { article as a_papersgpt_review } from './articles/papersgpt-review'
import { article as a_solomd_review } from './articles/solomd-review'
import { article as a_nativ_review } from './articles/nativ-review'
import { article as a_newelle_review } from './articles/newelle-review'
import { article as a_oleafly_review } from './articles/oleafly-review'
import { article as a_rescript_review } from './articles/rescript-review'
import { article as a_minutes_review } from './articles/minutes-review'
import { article as a_doodlenote_review } from './articles/doodlenote-review'
import { article as a_sokuji_review } from './articles/sokuji-review'
import { article as a_aqbot_review } from './articles/aqbot-review'
import { article as a_lyonesse_review } from './articles/lyonesse-review'
import { article as a_open_llm_vtuber_review } from './articles/open-llm-vtuber-review'
import { article as a_presenton_review } from './articles/presenton-review'
import { article as a_buzz_captions_review } from './articles/buzz-captions-review'
import { article as a_logseq_review } from './articles/logseq-review'
import { article as a_anarlog_review } from './articles/anarlog-review'
import { article as a_searxng_review } from './articles/searxng-review'
import { article as a_linkwarden_review } from './articles/linkwarden-review'
import { article as a_kuku_review } from './articles/kuku-review'
import { article as a_feeds_fun_review } from './articles/feeds-fun-review'
import { article as a_handy_review } from './articles/handy-review'
import { article as a_fluidvoice_review } from './articles/fluidvoice-review'
import { article as a_openwhispr_review } from './articles/openwhispr-review'
import { article as a_voicebox_review } from './articles/voicebox-review'
import { article as a_krita_ai_diffusion_review } from './articles/krita-ai-diffusion-review'
import { article as a_tolaria_review } from './articles/tolaria-review'
import { article as a_subtitle_edit_review } from './articles/subtitle-edit-review'
import { article as a_tero_subtitler_review } from './articles/tero-subtitler-review'
import { article as a_home_assistant_assist_review } from './articles/home-assistant-assist-review'
import { article as a_home_generative_agent_review } from './articles/home-generative-agent-review'
import { article as a_ente_photos_review } from './articles/ente-photos-review'
import { article as a_local_operator_review } from './articles/local-operator-review'
import { article as a_nekoni_review } from './articles/nekoni-review'
import { article as a_iimagine_desktop_review } from './articles/iimagine-desktop-review'
import { article as a_zeno_review } from './articles/zeno-review'
import { article as a_asiden_review } from './articles/asiden-review'
import { article as a_ensu_review } from './articles/ensu-review'
import { article as a_kernelai_review } from './articles/kernelai-review'
import { article as a_llama_app_review } from './articles/llama-app-review'
import { article as a_on_device_llm_review } from './articles/on-device-llm-review'
import { article as a_caelum_review } from './articles/caelum-review'
import { article as a_chaterminal_review } from './articles/chaterminal-review'
import { article as a_lm_mini_review } from './articles/lm-mini-review'
import { article as a_compass_local_ai_review } from './articles/compass-local-ai-review'
import { article as a_cloak_local_ai_review } from './articles/cloak-local-ai-review'
import { article as a_greencube_review } from './articles/greencube-review'
import { article as a_kai_9000_review } from './articles/kai-9000-review'
import { article as a_laria_review } from './articles/laria-review'
import { article as a_compactifai_app_review } from './articles/compactifai-app-review'
import { article as a_blorple_review } from './articles/blorple-review'
import { article as a_obscurify_review } from './articles/obscurify-review'
import { article as a_genva_review } from './articles/genva-review'
import { article as a_anyllm_review } from './articles/anyllm-review'
import { article as a_ollama_local_ai_review } from './articles/ollama-local-ai-review'
import { article as a_comfyui_review } from './articles/comfyui-review'
import { article as a_rikkahub_review } from './articles/rikkahub-review'
import { article as a_anythingllm_mobile_review } from './articles/anythingllm-mobile-review'
import { article as a_anythingllm_review } from './articles/anythingllm-review'
import { article as a_twinny_review } from './articles/twinny-review'
import { article as a_aider_review } from './articles/aider-review'
import { article as a_opencode_review } from './articles/opencode-review'
import { article as a_shell_gpt_review } from './articles/shell-gpt-review'
import { article as a_aichat_review } from './articles/aichat-review'
import { article as a_tgpt_review } from './articles/tgpt-review'
import { article as a_blackbox_ai_cli_review } from './articles/blackbox-ai-cli-review'
import { article as a_privategpt_review } from './articles/privategpt-review'
import { article as a_whisper_cpp_review } from './articles/whisper-cpp-review'
import { article as a_faster_whisper_review } from './articles/faster-whisper-review'
import { article as a_voz_review } from './articles/voz-review'
import { article as a_dograh_review } from './articles/dograh-review'
import { article as a_exo_review } from './articles/exo-review'
import { article as a_piper_tts_review } from './articles/piper-tts-review'
import { article as a_local_llm_voice_audio_compared } from './articles/local-llm-voice-audio-compared'
import { article as a_local_llm_images_video_compared } from './articles/local-llm-images-video-compared'
import { article as a_local_llm_run_serve_compared } from './articles/local-llm-run-serve-compared'
import { article as a_local_llm_knowledge_retrieval_compared } from './articles/local-llm-knowledge-retrieval-compared'
import { article as a_local_pdf_parsers_compared } from './articles/local-pdf-parsers-compared'
import { article as a_local_ai_camera_smart_home_compared } from './articles/local-ai-camera-smart-home-compared'
import { article as a_local_ai_writing_document_apps_compared } from './articles/local-ai-writing-document-apps-compared'
import { article as a_local_ai_chat_with_data_compared } from './articles/local-ai-chat-with-data-compared'
import { article as a_local_ai_browser_sidebars_compared } from './articles/local-ai-browser-sidebars-compared'
import { article as a_local_ai_translation_apps_compared } from './articles/local-ai-translation-apps-compared'
import { article as a_local_ai_video_editing_compared } from './articles/local-ai-video-editing-compared'
import { article as a_best_offline_speech_to_text_apps } from './articles/best-offline-speech-to-text-apps'
import { article as a_best_local_ai_chat_with_data_apps } from './articles/best-local-ai-chat-with-data-apps'
import { article as a_best_local_ai_voice_agents } from './articles/best-local-ai-voice-agents'
import { article as a_best_local_ai_voice_assistants } from './articles/best-local-ai-voice-assistants'
import { article as a_best_local_ai_browser_assistants } from './articles/best-local-ai-browser-assistants'
import { article as a_best_local_ai_chatbot_platforms } from './articles/best-local-ai-chatbot-platforms'
import { article as a_best_local_ai_one_click_installers } from './articles/best-local-ai-one-click-installers'
import { article as a_best_local_multi_agent_orchestration_tools } from './articles/best-local-multi-agent-orchestration-tools'
import { article as a_best_local_ai_agent_memory_tools } from './articles/best-local-ai-agent-memory-tools'
import { article as a_best_local_llm_runtimes } from './articles/best-local-llm-runtimes'
import { article as a_best_local_llm_routers_gateways } from './articles/best-local-llm-routers-gateways'
import { article as a_best_local_llm_observability_tools } from './articles/best-local-llm-observability-tools'
import { article as a_best_local_llm_evaluation_tools } from './articles/best-local-llm-evaluation-tools'
import { article as a_best_local_data_labeling_tools } from './articles/best-local-data-labeling-tools'
import { article as a_best_local_llm_gpu_monitoring_apps } from './articles/best-local-llm-gpu-monitoring-apps'
import { article as a_best_local_ai_agent_sandboxes } from './articles/best-local-ai-agent-sandboxes'
import { article as a_best_local_ai_deep_research_tools } from './articles/best-local-ai-deep-research-tools'
import { article as a_best_local_ai_smart_home_apps } from './articles/best-local-ai-smart-home-apps'
import { article as a_best_local_ai_developer_tools } from './articles/best-local-ai-developer-tools'
import { article as a_best_local_ai_fine_tuning_tools } from './articles/best-local-ai-fine-tuning-tools'
import { article as a_best_local_ai_sdks } from './articles/best-local-ai-sdks'
import { article as a_best_local_ai_agent_frameworks } from './articles/best-local-ai-agent-frameworks'
import { article as a_best_local_ai_resume_builders } from './articles/best-local-ai-resume-builders'
import { article as a_best_local_rag_frameworks } from './articles/best-local-rag-frameworks'
import { article as a_best_local_chat_with_documents_apps } from './articles/best-local-chat-with-documents-apps'
import { article as a_local_ai_subtitles_dubbing_compared } from './articles/local-ai-subtitles-dubbing-compared'
import { article as a_best_local_voice_cloning_apps_open_source } from './articles/best-local-voice-cloning-apps-open-source'
import { article as a_best_local_voice_cloning_apps_for_windows } from './articles/best-local-voice-cloning-apps-for-windows'
import { article as a_best_local_voice_cloning_apps_for_mac } from './articles/best-local-voice-cloning-apps-for-mac'
import { article as a_best_local_subtitle_dubbing_apps_open_source } from './articles/best-local-subtitle-dubbing-apps-open-source'
import { article as a_best_local_subtitle_dubbing_apps_for_windows } from './articles/best-local-subtitle-dubbing-apps-for-windows'
import { article as a_best_local_subtitle_dubbing_apps_for_mac } from './articles/best-local-subtitle-dubbing-apps-for-mac'
import { article as a_best_local_ai_music_audio_apps_open_source } from './articles/best-local-ai-music-audio-apps-open-source'
import { article as a_best_local_ai_music_audio_apps_for_windows } from './articles/best-local-ai-music-audio-apps-for-windows'
import { article as a_best_local_ai_music_audio_apps_for_mac } from './articles/best-local-ai-music-audio-apps-for-mac'
import { article as a_best_local_ai_video_editing_apps_open_source } from './articles/best-local-ai-video-editing-apps-open-source'
import { article as a_best_local_ai_video_editing_apps_for_windows } from './articles/best-local-ai-video-editing-apps-for-windows'
import { article as a_best_local_ai_video_editing_apps_for_mac } from './articles/best-local-ai-video-editing-apps-for-mac'
import { article as a_best_local_video_generation_apps_for_windows } from './articles/best-local-video-generation-apps-for-windows'
import { article as a_best_local_rag_frameworks_for_linux } from './articles/best-local-rag-frameworks-for-linux'
import { article as a_best_local_rag_frameworks_for_windows } from './articles/best-local-rag-frameworks-for-windows'
import { article as a_best_local_rag_frameworks_for_mac } from './articles/best-local-rag-frameworks-for-mac'
import { article as a_best_local_ai_workflow_builders_open_source } from './articles/best-local-ai-workflow-builders-open-source'
import { article as a_best_local_ai_workflow_builders_for_windows } from './articles/best-local-ai-workflow-builders-for-windows'
import { article as a_best_local_ai_workflow_builders_for_mac } from './articles/best-local-ai-workflow-builders-for-mac'
import { article as a_best_local_terminal_coding_agents_open_source } from './articles/best-local-terminal-coding-agents-open-source'
import { article as a_best_local_terminal_coding_agents_for_windows } from './articles/best-local-terminal-coding-agents-for-windows'
import { article as a_best_local_terminal_coding_agents_for_mac } from './articles/best-local-terminal-coding-agents-for-mac'
import { article as a_best_local_ai_writing_apps_for_windows } from './articles/best-local-ai-writing-apps-for-windows'
import { article as a_best_local_ai_writing_apps_for_mac } from './articles/best-local-ai-writing-apps-for-mac'
import { article as a_local_ai_multi_agent_orchestration_compared } from './articles/local-ai-multi-agent-orchestration-compared'
import { article as a_local_ai_photo_libraries_compared } from './articles/local-ai-photo-libraries-compared'
import { article as a_local_ai_agent_memory_compared } from './articles/local-ai-agent-memory-compared'
import { article as a_local_llm_routers_gateways_compared } from './articles/local-llm-routers-gateways-compared'
import { article as a_local_ai_terminal_coding_agents_compared } from './articles/local-ai-terminal-coding-agents-compared'
import { article as a_local_ai_computer_use_agents_compared } from './articles/local-ai-computer-use-agents-compared'
import { article as a_best_offline_translation_apps_open_source } from './articles/best-offline-translation-apps-open-source'
import { article as a_best_offline_translation_apps_for_windows } from './articles/best-offline-translation-apps-for-windows'
import { article as a_best_offline_translation_apps_for_mac } from './articles/best-offline-translation-apps-for-mac'
import { article as a_local_ai_search_apps_compared } from './articles/local-ai-search-apps-compared'
import { article as a_best_local_ai_code_assistants_open_source } from './articles/best-local-ai-code-assistants-open-source'
import { article as a_best_local_ai_code_assistants_for_windows } from './articles/best-local-ai-code-assistants-for-windows'
import { article as a_best_local_ai_code_assistants_for_mac } from './articles/best-local-ai-code-assistants-for-mac'
import { article as a_local_ai_notes_apps_compared } from './articles/local-ai-notes-apps-compared'
import { article as a_best_local_ai_roleplay_companion_apps_for_windows } from './articles/best-local-ai-roleplay-companion-apps-for-windows'
import { article as a_best_local_text_to_speech_apps_open_source } from './articles/best-local-text-to-speech-apps-open-source'
import { article as a_best_local_text_to_speech_apps_for_windows } from './articles/best-local-text-to-speech-apps-for-windows'
import { article as a_best_local_ai_photo_libraries_for_windows } from './articles/best-local-ai-photo-libraries-for-windows'
import { article as a_best_local_photo_editing_upscaling_apps_for_windows } from './articles/best-local-photo-editing-upscaling-apps-for-windows'
import { article as a_best_local_photo_editing_upscaling_apps_for_mac } from './articles/best-local-photo-editing-upscaling-apps-for-mac'
import { article as a_best_local_image_generation_apps_for_mac } from './articles/best-local-image-generation-apps-for-mac'
import { article as a_local_mcp_servers_compared } from './articles/local-mcp-servers-compared'
import { article as a_best_local_ai_search_apps_open_source } from './articles/best-local-ai-search-apps-open-source'
import { article as a_best_local_ai_search_apps_for_windows } from './articles/best-local-ai-search-apps-for-windows'
import { article as a_best_local_ai_search_apps_for_mac } from './articles/best-local-ai-search-apps-for-mac'
import { article as a_local_ai_personal_assistants_compared } from './articles/local-ai-personal-assistants-compared'
import { article as a_local_ai_agents_compared } from './articles/local-ai-agents-compared'
import { article as a_best_local_ocr_apps_for_windows } from './articles/best-local-ocr-apps-for-windows'
import { article as a_best_local_ocr_apps_for_mac } from './articles/best-local-ocr-apps-for-mac'
import { article as a_local_ai_meeting_notes_apps_compared } from './articles/local-ai-meeting-notes-apps-compared'
import { article as a_best_local_ai_photo_libraries_for_mac } from './articles/best-local-ai-photo-libraries-for-mac'
import { article as a_best_local_inference_engines_for_windows } from './articles/best-local-inference-engines-for-windows'
import { article as a_best_local_inference_engines_for_mac } from './articles/best-local-inference-engines-for-mac'
import { article as a_local_ai_dictation_apps_compared } from './articles/local-ai-dictation-apps-compared'
import { article as a_best_local_computer_use_agents_for_mac } from './articles/best-local-computer-use-agents-for-mac'
import { article as a_best_local_ai_agents_open_source } from './articles/best-local-ai-agents-open-source'
import { article as a_best_local_ai_agents_for_windows } from './articles/best-local-ai-agents-for-windows'
import { article as a_best_local_ai_agents_for_mac } from './articles/best-local-ai-agents-for-mac'
import { article as a_best_local_ai_chat_apps_offline } from './articles/best-local-ai-chat-apps-offline'
import { article as a_best_local_ai_chat_apps_open_source } from './articles/best-local-ai-chat-apps-open-source'
import { article as a_best_local_ai_chat_apps_for_linux } from './articles/best-local-ai-chat-apps-for-linux'
import { article as a_local_ai_speech_to_text_apps_compared } from './articles/local-ai-speech-to-text-apps-compared'
import { article as a_best_local_chat_with_documents_apps_for_windows } from './articles/best-local-chat-with-documents-apps-for-windows'
import { article as a_best_local_chat_with_documents_apps_for_mac } from './articles/best-local-chat-with-documents-apps-for-mac'
import { article as a_best_local_chat_with_documents_apps_for_android } from './articles/best-local-chat-with-documents-apps-for-android'
import { article as a_best_local_mcp_servers_offline } from './articles/best-local-mcp-servers-offline'
import { article as a_best_local_mcp_servers_for_linux } from './articles/best-local-mcp-servers-for-linux'
import { article as a_best_local_mcp_servers_for_windows } from './articles/best-local-mcp-servers-for-windows'
import { article as a_best_local_mcp_servers_for_mac } from './articles/best-local-mcp-servers-for-mac'
import { article as a_best_local_ai_meeting_notes_apps_open_source } from './articles/best-local-ai-meeting-notes-apps-open-source'
import { article as a_best_local_ai_meeting_notes_apps_for_windows } from './articles/best-local-ai-meeting-notes-apps-for-windows'
import { article as a_best_local_ai_personal_assistants_for_windows } from './articles/best-local-ai-personal-assistants-for-windows'
import { article as a_best_local_ai_personal_assistants_for_mac } from './articles/best-local-ai-personal-assistants-for-mac'
import { article as a_best_local_ai_personal_assistants_for_iphone } from './articles/best-local-ai-personal-assistants-for-iphone'
import { article as a_best_local_ai_personal_assistants_for_android } from './articles/best-local-ai-personal-assistants-for-android'
import { article as a_best_local_ai_meeting_notes_apps_for_mac } from './articles/best-local-ai-meeting-notes-apps-for-mac'
import { article as a_best_local_ai_meeting_notes_apps_for_iphone } from './articles/best-local-ai-meeting-notes-apps-for-iphone'
import { article as a_best_local_ai_notes_apps_for_mac } from './articles/best-local-ai-notes-apps-for-mac'
import { article as a_best_offline_dictation_apps_for_windows } from './articles/best-offline-dictation-apps-for-windows'
import { article as a_best_offline_dictation_apps_for_mac } from './articles/best-offline-dictation-apps-for-mac'
import { article as a_best_offline_dictation_apps_for_iphone } from './articles/best-offline-dictation-apps-for-iphone'
import { article as a_best_offline_dictation_apps_for_android } from './articles/best-offline-dictation-apps-for-android'
import { article as a_best_offline_speech_to_text_apps_for_windows } from './articles/best-offline-speech-to-text-apps-for-windows'
import { article as a_best_offline_speech_to_text_apps_for_mac } from './articles/best-offline-speech-to-text-apps-for-mac'
import { article as a_best_offline_speech_to_text_apps_for_iphone } from './articles/best-offline-speech-to-text-apps-for-iphone'
import { article as a_best_free_open_source_local_ai_apps } from './articles/best-free-open-source-local-ai-apps'
import { article as a_best_local_ai_apps_for_raspberry_pi } from './articles/best-local-ai-apps-for-raspberry-pi'
import { article as a_best_local_ai_apps_for_ipad } from './articles/best-local-ai-apps-for-ipad'
import { article as a_best_local_ai_apps_for_linux } from './articles/best-local-ai-apps-for-linux'
import { article as a_best_local_ai_roleplay_companion_apps } from './articles/best-local-ai-roleplay-companion-apps'
import { article as a_best_local_ai_apps_for_windows } from './articles/best-local-ai-apps-for-windows'
import { article as a_best_local_ai_security_camera_apps } from './articles/best-local-ai-security-camera-apps'
import { article as a_best_local_voice_cloning_apps } from './articles/best-local-voice-cloning-apps'
import { article as a_best_local_video_generation_apps } from './articles/best-local-video-generation-apps'
import { article as a_best_local_ai_music_audio_apps } from './articles/best-local-ai-music-audio-apps'
import { article as a_best_local_ai_video_editing_apps } from './articles/best-local-ai-video-editing-apps'
import { article as a_best_local_ai_writing_apps } from './articles/best-local-ai-writing-apps'
import { article as a_best_local_ai_workflow_builders } from './articles/best-local-ai-workflow-builders'
import { article as a_best_local_subtitle_dubbing_apps } from './articles/best-local-subtitle-dubbing-apps'
import { article as a_best_local_ai_photo_libraries } from './articles/best-local-ai-photo-libraries'
import { article as a_best_local_ocr_apps } from './articles/best-local-ocr-apps'
import { article as a_best_local_text_to_speech_apps } from './articles/best-local-text-to-speech-apps'
import { article as a_best_local_terminal_coding_agents } from './articles/best-local-terminal-coding-agents'
import { article as a_best_local_photo_editing_upscaling_apps } from './articles/best-local-photo-editing-upscaling-apps'
import { article as a_best_local_image_generation_apps } from './articles/best-local-image-generation-apps'
import { article as a_best_local_ai_code_assistants } from './articles/best-local-ai-code-assistants'
import { article as a_best_local_computer_use_agents } from './articles/best-local-computer-use-agents'
import { article as a_best_local_ai_notes_apps } from './articles/best-local-ai-notes-apps'
import { article as a_best_offline_translation_apps } from './articles/best-offline-translation-apps'
import { article as a_best_local_ai_agents } from './articles/best-local-ai-agents'
import { article as a_best_local_mcp_servers } from './articles/best-local-mcp-servers'
import { article as a_best_local_ai_search_apps } from './articles/best-local-ai-search-apps'
import { article as a_best_local_ai_chat_apps } from './articles/best-local-ai-chat-apps'
import { article as a_best_local_inference_engines } from './articles/best-local-inference-engines'
import { article as a_best_local_ai_meeting_notes_apps } from './articles/best-local-ai-meeting-notes-apps'
import { article as a_best_local_ai_personal_assistants } from './articles/best-local-ai-personal-assistants'
import { article as a_best_offline_dictation_apps } from './articles/best-offline-dictation-apps'
import { article as a_local_ai_photo_editing_upscaling_compared } from './articles/local-ai-photo-editing-upscaling-compared'
import { article as a_local_llm_chat_assistants_compared } from './articles/local-llm-chat-assistants-compared'
import { article as a_local_llm_code_development_compared } from './articles/local-llm-code-development-compared'
import { article as a_local_llm_train_operate_compared } from './articles/local-llm-train-operate-compared'
import { article as a_coqui_tts_review } from './articles/coqui-tts-review'
import { article as a_xtts_v2_review } from './articles/xtts-v2-review'
import { article as a_bark_tts_review } from './articles/bark-tts-review'
import { article as a_styletts_2_review } from './articles/styletts-2-review'
import { article as a_piper_vs_kokoro_tts } from './articles/piper-vs-kokoro-tts'
import { article as a_piper_vs_chatterbox_tts } from './articles/piper-vs-chatterbox-tts'
import { article as a_kokoro_vs_elevenlabs } from './articles/kokoro-vs-elevenlabs'
import { article as a_chatterbox_vs_elevenlabs } from './articles/chatterbox-vs-elevenlabs'
import { article as a_best_tts_for_ollama } from './articles/best-tts-for-ollama'
import { article as a_best_local_tts_raspberry_pi } from './articles/best-local-tts-raspberry-pi'
import { article as a_best_local_tts_mac } from './articles/best-local-tts-mac'
import { article as a_best_local_tts_nvidia_gpu } from './articles/best-local-tts-nvidia-gpu'
import { article as a_llava_review } from './articles/llava-review'
import { article as a_ollama_vision_models_review } from './articles/ollama-vision-models-review'
import { article as a_idefics_review } from './articles/idefics-review'
import { article as a_mlc_chat_review } from './articles/mlc-chat-review'
import { article as a_pocketpal_ai_review } from './articles/pocketpal-ai-review'
import { article as a_private_llm_review } from './articles/private-llm-review'
import { article as a_google_ai_edge_gallery_review } from './articles/google-ai-edge-gallery-review'
import { article as a_off_grid_ai_review } from './articles/off-grid-ai-review'
import { article as a_pocket_ai_review } from './articles/pocket-ai-review'
import { article as a_paios_review } from './articles/paios-review'
import { article as a_stable_diffusion_review } from './articles/stable-diffusion-review'
import { article as a_enterprise_llm_inference_servers_vllm_tgi_nim_2026 } from './articles/enterprise-llm-inference-servers-vllm-tgi-nim-2026'
import { article as a_best_local_llms_customer_support_call_centers_enterprise } from './articles/best-local-llms-customer-support-call-centers-enterprise'
import { article as a_enterprise_chatbot_deployment_helpdesk_hr_bots } from './articles/enterprise-chatbot-deployment-helpdesk-hr-bots'
import { article as a_best_ai_hr_software_enterprise_2026 } from './articles/best-ai-hr-software-enterprise-2026'
import { article as a_best_ai_marketing_software_enterprise_2026 } from './articles/best-ai-marketing-software-enterprise-2026'
import { article as a_shadow_ai_controls_by_company_size } from './articles/shadow-ai-controls-by-company-size'
import { article as a_agentic_ai_security_identity_access } from './articles/agentic-ai-security-identity-access'
import { article as a_ai_generated_content_ip_risk } from './articles/ai-generated-content-ip-risk'
import { article as a_us_state_ai_employment_laws_compliance } from './articles/us-state-ai-employment-laws-compliance'
import { article as a_anythingllm_vs_privategpt_vs_openwebui_rag } from './articles/anythingllm-vs-privategpt-vs-openwebui-rag'
import { article as a_autonomous_local_agents_actually_work } from './articles/autonomous-local-agents-actually-work'
import { article as a_babyagi_review_autonomous_agent } from './articles/babyagi-review-autonomous-agent'
import { article as a_best_embedding_models_local_rag_2026 } from './articles/best-embedding-models-local-rag-2026'
import { article as a_best_gpu_buying_guide_local_llm_2026 } from './articles/best-gpu-buying-guide-local-llm-2026'
import { article as a_best_mac_for_local_ai_2026 } from './articles/best-mac-for-local-ai-2026'
import { article as a_asus_mini_pc_local_ai_2026 } from './articles/asus-mini-pc-local-ai-2026'
import { article as a_olares_one_local_ai_review } from './articles/olares-one-local-ai-review'
import { article as a_local_llm_electricity_cost_balcony_solar_2026 } from './articles/local-llm-electricity-cost-balcony-solar-2026'
import { article as a_local_ai_workstation_build_guide_2026 } from './articles/local-ai-workstation-build-guide'
import { article as a_best_vpn_ai_privacy_local_llm_2026 } from './articles/best-vpn-ai-privacy-local-llm-2026'
import { article as a_best_nas_storage_local_ai_models_2026 } from './articles/best-nas-storage-local-ai-models-2026'
import { article as a_best_ai_coding_tools_comparison_2026 } from './articles/best-ai-coding-tools-comparison-2026'
import { article as a_best_monitors_ai_development_2026 } from './articles/best-monitors-ai-development-2026'
import { article as a_best_laptop_for_local_llm } from './articles/best-laptop-for-local-llm'
import { article as a_best_ai_courses_certifications_2026 } from './articles/best-ai-courses-certifications-2026'
import { article as a_elevenlabs_vs_local_tts_piper_xtts } from './articles/elevenlabs-vs-local-tts-piper-xtts'
import { article as a_best_local_ai_app_low_end_pc } from './articles/best-local-ai-app-low-end-pc'
import { article as a_best_local_coding_models_2026 } from './articles/best-local-coding-models-2026'
import { article as a_best_local_llm_apps_android_2026 } from './articles/best-local-llm-apps-android-2026'
import { article as a_local_ai_on_android_guide } from './articles/local-ai-on-android-guide'
import { article as a_best_local_llm_apps_iphone_2026 } from './articles/best-local-llm-apps-iphone-2026'
import { article as a_local_ai_on_iphone_guide } from './articles/local-ai-on-iphone-guide'
import { article as a_best_local_llm_apps_mac } from './articles/best-local-llm-apps-mac'
import { article as a_local_llm_app_alternatives } from './articles/local-llm-app-alternatives'
import { article as a_enclave_ai_review_2026 } from './articles/enclave-ai-review-2026'
import { article as a_liquid_apollo_review } from './articles/liquid-apollo-review'
import { article as a_noema_review } from './articles/noema-review'
import { article as a_ai_on_device_review } from './articles/ai-on-device-review'
import { article as a_on_device_ai_review } from './articles/on-device-ai-review'
import { article as a_best_local_llm_creative_writing } from './articles/best-local-llm-creative-writing'
import { article as a_best_local_models_tool_calling } from './articles/best-local-models-tool-calling'
import { article as a_chat_with_1000_pdfs_locally } from './articles/chat-with-1000-pdfs-locally'
import { article as a_continue_dev_vs_cline_vs_aider_local } from './articles/continue-dev-vs-cline-vs-aider-local'
import { article as a_bodega_one_code_review_2026 } from './articles/bodega-one-code-review-2026'
import { article as a_edge_ai_hardware_for_local_llms } from './articles/edge-ai-hardware-for-local-llms'
import { article as a_vla_models_robots_local_inference } from './articles/vla-models-robots-local-inference'
import { article as a_vlm_video_analytics_drones_edge } from './articles/vlm-video-analytics-drones-edge'
import { article as a_local_ai_agents_business_workflows_eu_compliance } from './articles/local-ai-agents-business-workflows-eu-compliance'
import { article as a_local_ai_agents_with_mcp } from './articles/local-ai-agents-with-mcp'
import { article as a_mcp_spec_changes_local_ai } from './articles/mcp-spec-changes-local-ai'
import { article as a_lm_studio_vs_jan_vs_gpt4all_2026 } from './articles/lm-studio-vs-jan-vs-gpt4all-2026'
import { article as a_local_ai_app_non_technical_users } from './articles/local-ai-app-non-technical-users'
import { article as a_local_ai_app_with_built_in_rag } from './articles/local-ai-app-with-built-in-rag'
import { article as a_local_coding_llm_without_internet } from './articles/local-coding-llm-without-internet'
import { article as a_local_llm_code_review_ci_cd } from './articles/local-llm-code-review-ci-cd'
import { article as a_local_llm_software_directory_2026 } from './articles/local-llm-software-directory-2026'
import { article as a_ai_tool_licenses_explained } from './articles/ai-tool-licenses-explained'
import { article as a_local_llm_with_obsidian_2026 } from './articles/local-llm-with-obsidian-2026'
import { article as a_local_llm_with_logseq_and_joplin } from './articles/local-llm-with-logseq-and-joplin'
import { article as a_obsidian_logseq_ai_plugins } from './articles/obsidian-logseq-ai-plugins'
import { article as a_local_llm_personal_knowledge_base_2026 } from './articles/local-llm-personal-knowledge-base-2026'
import { article as a_local_rag_for_private_business_data } from './articles/local-rag-for-private-business-data'
import { article as a_local_rag_on_your_pdfs_step_by_step } from './articles/local-rag-on-your-pdfs-step-by-step'
import { article as a_mobile_llm_models_phi4_gemma_smollm } from './articles/mobile-llm-models-phi4-gemma-smollm'
import { article as a_replace_github_copilot_with_local_llm } from './articles/replace-github-copilot-with-local-llm'
import { article as a_replace_grammarly_notion_ai_with_local } from './articles/replace-grammarly-notion-ai-with-local'
import { article as a_rtx_3090_local_llm_buy_or_rent } from './articles/rtx-3090-local-llm-buy-or-rent'
import { article as a_run_ai_on_tablet_ipad_android } from './articles/run-ai-on-tablet-ipad-android'
import { article as a_replace_zapier_with_local_ai_agents } from './articles/replace-zapier-with-local-ai-agents'
import { article as a_easiest_local_ai_app_windows_mac_linux } from './articles/easiest-local-ai-app-windows-mac-linux'
import { article as a_local_llm_email_and_calendar_automation } from './articles/local-llm-email-and-calendar-automation'
import { article as a_local_llm_prompts_for_fiction_writers } from './articles/local-llm-prompts-for-fiction-writers'
import { article as a_local_llm_screenwriting_and_novel_drafting } from './articles/local-llm-screenwriting-and-novel-drafting'
import { article as a_sillytavern_vs_agnai_vs_risuai_roleplay } from './articles/sillytavern-vs-agnai-vs-risuai-roleplay'
import { article as a_metagpt_agnai_risuai_explained } from './articles/metagpt-agnai-risuai-explained'
import { article as a_uncensored_local_llm_creative_writing_ethics } from './articles/uncensored-local-llm-creative-writing-ethics'
import { article as a_uncensored_llm_models } from './articles/uncensored-llm-models'
import { article as a_voice_assistant_local_mobile_offline } from './articles/voice-assistant-local-mobile-offline'
import { article as a_local_whisper_stt_comparison_2026 } from './articles/local-whisper-stt-comparison'
import { article as a_local_vision_models_llava_ollama_2026 } from './articles/local-vision-models-llava-ollama-2026'
import { article as a_local_tts_voice_cloning_piper_coqui_xtts } from './articles/local-tts-voice-cloning-piper-coqui-xtts'
import { article as a_build_local_voice_assistant_2026 } from './articles/build-local-voice-assistant-2026'
import { article as a_local_multimodal_pipeline_voice_vision_text } from './articles/local-multimodal-pipeline-voice-vision-text'
import { article as a_best_affiliate_tools_ai_developers_2026 } from './articles/best-affiliate-tools-ai-developers-2026'
import { article as a_apple_mlx_vs_nvidia_cuda_local_llm_2026 } from './articles/apple-mlx-vs-nvidia-cuda-local-llm-2026'
import { article as a_cursor_vs_windsurf_vs_copilot_cline_2026 } from './articles/cursor-vs-windsurf-vs-copilot-cline-2026'
import { article as a_pinecone_vs_weaviate_vs_qdrant_vs_chroma_2026 } from './articles/pinecone-vs-weaviate-vs-qdrant-vs-chroma-2026'
// Commercial Sprint 2026-05-26
import { article as a_qwen_local_deployment_complete_guide_2026 } from './articles/qwen-local-deployment-complete-guide-2026'
// China Sprint 2026-05-26
import { article as a_deepseek_vs_qwen_local_comparison_2026 } from './articles/deepseek-vs-qwen-local-comparison-2026'
import { article as a_local_ai_behind_firewall_offline_2026 } from './articles/local-ai-behind-firewall-offline-2026'
import { article as a_wechat_local_llm_integration_2026 } from './articles/wechat-local-llm-integration-2026'
// DeepSeek Series 2026-06-19
import { article as a_deepseek_r1_vs_distills_explained_2026 } from './articles/deepseek-r1-vs-distills-explained-2026'
import { article as a_deepseek_offline_china_self_hosted_2026 } from './articles/deepseek-offline-china-self-hosted-2026'
import { article as a_local_ai_video_generation_vs_cloud } from './articles/local-ai-video-generation-vs-cloud'
import { article as a_local_ai_image_generation_vs_cloud } from './articles/local-ai-image-generation-vs-cloud'
import { article as a_animatediff_video_generation_guide_2026 } from './articles/animatediff-video-generation-guide-2026'
import { article as a_loci_ai_review_offline_local_ai } from './articles/loci-ai-review-offline-local-ai'
import { article as a_backyard_ai_review_local_roleplay_2026 } from './articles/backyard-ai-review-local-roleplay-2026'
import { article as a_voice_ai_writers_cloud_vs_local } from './articles/voice-ai-writers-cloud-vs-local'
import { article as a_uncensored_ai_writing_cloud } from './articles/uncensored-ai-writing-cloud'
import { article as a_deepseek_vs_qwen_coding_local_2026 } from './articles/deepseek-vs-qwen-coding-local-2026'
import { article as a_best_workstation_build_local_ai_2026 } from './articles/best-workstation-build-local-ai-2026'
import { article as a_best_local_llm_ide_plugins_2026 } from './articles/best-local-llm-ide-plugins-2026'
import { article as a_best_rag_tools_for_business_documents } from './articles/best-rag-tools-for-business-documents'
import { article as a_enterprise_rag_vector_database_deployment_guide_2026 } from './articles/enterprise-rag-vector-database-deployment-guide-2026'
import { article as a_wechat_bot_local_llm_personal_assistant_2026 } from './articles/wechat-bot-local-llm-personal-assistant-2026'
import { article as a_best_web_hosting_2026 } from './articles/best-web-hosting-2026'
import { article as a_digitalocean_vs_aws_cloud_for_ai_companies } from './articles/digitalocean-vs-aws-cloud-for-ai-companies'
import { article as a_best_cloud_gpu_providers } from './articles/best-cloud-gpu-providers'
import { article as a_gpu_server_hosting_cudo_cherry_database_mart } from './articles/gpu-server-hosting-cudo-cherry-database-mart'
import { article as a_vultr_digitalocean_upcloud_gpu_cloud } from './articles/vultr-digitalocean-upcloud-gpu-cloud'
import { article as a_novita_ai_review } from './articles/novita-ai-review'
import { article as a_clore_ai_review } from './articles/clore-ai-review'
import { article as a_vast_ai_review } from './articles/vast-ai-review'
import { article as a_runpod_review } from './articles/runpod-review'
import { article as a_flowise_ai_visual_workflow_builder_review } from './articles/flowise-ai-visual-workflow-builder-review'
import { article as a_haystack_deepset_rag_framework_review } from './articles/haystack-deepset-rag-framework-review'
import { article as a_dify_ai_workflow_builder_review } from './articles/dify-ai-workflow-builder-review'
import { article as a_n8n_review } from './articles/n8n-review'
import { article as a_h2ogpt_review_2026 } from './articles/h2ogpt-review-2026'
import { article as a_langflow_visual_ai_orchestration_review } from './articles/langflow-visual-ai-orchestration-review'
import { article as a_langchain_review } from './articles/langchain-review'
import { article as a_autogen_review } from './articles/autogen-review'
import { article as a_crewai_review } from './articles/crewai-review'
import { article as a_langgraph_review } from './articles/langgraph-review'
import { article as a_semantic_kernel_review } from './articles/semantic-kernel-review'
import { article as a_letta_review } from './articles/letta-review'
import { article as a_leon_ai_review } from './articles/leon-ai-review'
import { article as a_agent_zero_review } from './articles/agent-zero-review'
import { article as a_frona_review } from './articles/frona-review'
import { article as a_nanobot_review } from './articles/nanobot-review'
import { article as a_taskweaver_review } from './articles/taskweaver-review'
import { article as a_dspy_review } from './articles/dspy-review'
import { article as a_camel_review } from './articles/camel-review'
import { article as a_gpt_engineer_review } from './articles/gpt-engineer-review'
import { article as a_pydantic_ai_review } from './articles/pydantic-ai-review'
import { article as a_microsoft_agent_framework_review } from './articles/microsoft-agent-framework-review'
import { article as a_llamaindex_rag_framework_review } from './articles/llamaindex-rag-framework-review'
import { article as a_txtai_embedded_vector_database_review } from './articles/txtai-embedded-vector-database-review'
import { article as a_librechat_review_2026 } from './articles/librechat-review-2026'
import { article as a_quivr_self_hosted_knowledge_assistant_review } from './articles/quivr-self-hosted-knowledge-assistant-review'
import { article as a_ragflow_document_understanding_rag_review } from './articles/ragflow-document-understanding-rag-review'
import { article as a_maxkb_review } from './articles/maxkb-review'
import { article as a_lemonade_review } from './articles/lemonade-review'
import { article as a_onyx_review } from './articles/onyx-review'
import { article as a_vane_review } from './articles/vane-review'
import { article as a_khoj_ai_second_brain_review } from './articles/khoj-ai-second-brain-review'
import { article as a_second_me_review_2026 } from './articles/second-me-review-2026'
import { article as a_real_esrgan_ai_image_upscaler_review } from './articles/real-esrgan-ai-image-upscaler-review'
import { article as a_autogpt_local_review_2026 } from './articles/autogpt-local-review-2026'
import { article as a_atomic_chat_review } from './articles/atomic-chat-review'
import { article as a_atomic_agent_review } from './articles/atomic-agent-review'
import { article as a_goose_review } from './articles/goose-review'
import { article as a_atomic_bot_review } from './articles/atomic-bot-review'
import { article as a_hermes_agent_review_2026 } from './articles/hermes-agent-review-2026'
import { article as a_open_interpreter_review } from './articles/open-interpreter-review'
import { article as a_openclaw_review } from './articles/openclaw-review'
import { article as a_openhuman_review } from './articles/openhuman-review'
import { article as a_msty_go_review_2026 } from './articles/msty-go-review-2026'
import { article as a_msty_review } from './articles/msty-review'
import { article as a_enchanted_review } from './articles/enchanted-review'
import { article as a_boltai_review } from './articles/boltai-review'
import { article as a_recursechat_review } from './articles/recursechat-review'
import { article as a_jan_review } from './articles/jan-review'
import { article as a_gpt4all_review } from './articles/gpt4all-review'
import { article as a_locally_uncensored_review } from './articles/locally-uncensored-review'
import { article as a_docker_model_runner_review } from './articles/docker-model-runner-review'
import { article as a_runanywhere_review } from './articles/runanywhere-review'
import { article as a_draw_things_review } from './articles/draw-things-review'
import { article as a_ekorbia_review } from './articles/ekorbia-review'
// HilbertRaum review — maker outreach — 2026-09-25
import { article as a_hilbertraum_review } from './articles/hilbertraum-review'
import { article as a_amd_gaia_review } from './articles/amd-gaia-review'
import { article as a_foundry_local_review } from './articles/foundry-local-review'
import { article as a_ollama_review } from './articles/ollama-review'
import { article as a_hyperlink_nexa_review } from './articles/hyperlink-nexa-review'
import { article as a_lm_studio_review } from './articles/lm-studio-review'
import { article as a_llama_cpp_explained } from './articles/llama-cpp-explained'
import { article as a_vllm_explained } from './articles/vllm-explained'
import { article as a_koboldcpp_review } from './articles/koboldcpp-review'
import { article as a_exllamav2_explained } from './articles/exllamav2-explained'
import { article as a_mlc_llm_explained } from './articles/mlc-llm-explained'
import { article as a_localai_explained } from './articles/localai-explained'
import { article as a_tensorrt_llm_explained } from './articles/tensorrt-llm-explained'
import { article as a_llamafile_explained } from './articles/llamafile-explained'
import { article as a_sglang_explained } from './articles/sglang-explained'
import { article as a_mlx_lm_explained } from './articles/mlx-lm-explained'
import { article as a_unsloth_review } from './articles/unsloth-review'
import { article as a_litellm_review } from './articles/litellm-review'
import { article as a_llama_factory_review } from './articles/llama-factory-review'
import { article as a_multica_review } from './articles/multica-review'
import { article as a_superagi_review } from './articles/superagi-review'
import { article as a_toolneuron_review } from './articles/toolneuron-review'
import { article as a_localai_apexcreator_review } from './articles/localai-apexcreator-review'
import { article as a_diffusionbee_review } from './articles/diffusionbee-review'
import { article as a_easy_diffusion_review } from './articles/easy-diffusion-review'
import { article as a_macwhisper_review } from './articles/macwhisper-review'
import { article as a_aquavoice_review } from './articles/aquavoice-review'
import { article as a_solair_ai_review } from './articles/solair-ai-review'
import { article as a_kilo_code_review } from './articles/kilo-code-review'
// Agnai, MetaGPT, RisuAI single-subject reviews — 2026-09-12
import { article as a_agnai_review } from './articles/agnai-review'
import { article as a_metagpt_review } from './articles/metagpt-review'
import { article as a_risuai_review } from './articles/risuai-review'
import { article as a_rakugo_review } from './articles/rakugo-review'
import { article as a_zed_review } from './articles/zed-review'
import { article as a_github_copilot_cli_review } from './articles/github-copilot-cli-review'
import { article as a_copilot_for_obsidian_review } from './articles/copilot-for-obsidian-review'
import { article as a_nvidia_g_assist_review } from './articles/nvidia-g-assist-review'
import { article as a_gpustack_review } from './articles/gpustack-review'
import { article as a_bmo_chatbot_review } from './articles/bmo-chatbot-review'
import { article as a_text_generator_review } from './articles/text-generator-review'
import { article as a_odysseus_review } from './articles/odysseus-review'
import { article as a_phoneclaw_review } from './articles/phoneclaw-review'
import { article as a_ypipe_review } from './articles/ypipe-review'
import { article as a_joplin_ai_agent_review } from './articles/joplin-ai-agent-review'
import { article as a_logseq_copilot_review } from './articles/logseq-copilot-review'
import { article as a_smart_connections_review } from './articles/smart-connections-review'
import { article as a_siyuan_review } from './articles/siyuan-review'
import { article as a_milvus_review } from './articles/milvus-review'
import { article as a_langchain_chatchat_review } from './articles/langchain-chatchat-review'
import { article as a_langfuse_review } from './articles/langfuse-review'
import { article as a_qdrant_review } from './articles/qdrant-review'
import { article as a_meetily_review } from './articles/meetily-review'
import { article as a_cognee_review } from './articles/cognee-review'
import { article as a_chroma_review } from './articles/chroma-review'
import { article as a_karakeep_review } from './articles/karakeep-review'
import { article as a_omlx_review } from './articles/omlx-review'
import { article as a_weaviate_review } from './articles/weaviate-review'
import { article as a_self_hosted_ai_starter_kit_review } from './articles/self-hosted-ai-starter-kit-review'
import { article as a_stable_diffusion_forge_review } from './articles/stable-diffusion-forge-review'
import { article as a_openllm_review } from './articles/openllm-review'
import { article as a_blinko_review } from './articles/blinko-review'
import { article as a_local_deep_research_review } from './articles/local-deep-research-review'
import { article as a_aiclient2api_review } from './articles/aiclient2api-review'
import { article as a_dynamo_review } from './articles/dynamo-review'
import { article as a_lmdeploy_review } from './articles/lmdeploy-review'
import { article as a_agentic_inbox_review } from './articles/agentic-inbox-review'
import { article as a_plano_review } from './articles/plano-review'
import { article as a_turbo_fieldfare_review } from './articles/turbo-fieldfare-review'
import { article as a_clawrouter_review } from './articles/clawrouter-review'
import { article as a_dreamserver_review } from './articles/dreamserver-review'
import { article as a_intentkit_review } from './articles/intentkit-review'
import { article as a_funclip_review } from './articles/funclip-review'
import { article as a_mission_control_review } from './articles/mission-control-review'
import { article as a_kserve_review } from './articles/kserve-review'
import { article as a_baserow_review } from './articles/baserow-review'
import { article as a_firecrawl_review } from './articles/firecrawl-review'
import { article as a_xberg_review } from './articles/xberg-review'
import { article as a_shimmy_review } from './articles/shimmy-review'
import { article as a_longmemory_review } from './articles/longmemory-review'
import { article as a_lorax_review } from './articles/lorax-review'
import { article as a_rapid_mlx_review } from './articles/rapid-mlx-review'
import { article as a_farfalle_review } from './articles/farfalle-review'
import { article as a_surf_review } from './articles/surf-review'
import { article as a_claude_code_local_review } from './articles/claude-code-local-review'
import { article as a_sidekick_review } from './articles/sidekick-review'
import { article as a_lastbrowser_review } from './articles/lastbrowser-review'
import { article as a_browseros_review } from './articles/browseros-review'
import { article as a_lucebox_review } from './articles/lucebox-review'
import { article as a_little_coder_review } from './articles/little-coder-review'
import { article as a_translate_books_with_llms_review } from './articles/translate-books-with-llms-review'
import { article as a_openai_edge_tts_review } from './articles/openai-edge-tts-review'
import { article as a_ollitert_review } from './articles/ollitert-review'
import { article as a_parlor_review } from './articles/parlor-review'
import { article as a_izwi_review } from './articles/izwi-review'
import { article as a_vllm_mlx_review } from './articles/vllm-mlx-review'
import { article as a_mlx_audio_review } from './articles/mlx-audio-review'
import { article as a_mlxcel_review } from './articles/mlxcel-review'
import { article as a_mlx_serve_review } from './articles/mlx-serve-review'
import { article as a_willow_inference_server_review } from './articles/willow-inference-server-review'
import { article as a_web_search_mcp_review } from './articles/web-search-mcp-review'
import { article as a_candle_vllm_review } from './articles/candle-vllm-review'
import { article as a_swiftlm_review } from './articles/swiftlm-review'
import { article as a_radiant_canvas } from './articles/radiant-canvas'
import { article as a_ai_cutoutwerk_review } from './articles/ai-cutoutwerk-review'
import { article as a_openmontage_review } from './articles/openmontage-review'
import { article as a_ecc_review } from './articles/ecc-review'
import { article as a_memex_review } from './articles/memex-review'
import { article as a_fablecut_review } from './articles/fablecut-review'
import { article as a_openshorts_review } from './articles/openshorts-review'
import { article as a_lexora_review } from './articles/lexora-review'
import { article as a_alpaca_review } from './articles/alpaca-review'
import { article as a_kition_review } from './articles/kition-review'
import { article as a_pooled_review } from './articles/pooled-review'
import { article as a_askimo_review } from './articles/askimo-review'
import { article as a_myagents_review } from './articles/myagents-review'
import { article as a_libretranslate_review } from './articles/libretranslate-review'
import { article as a_gamestringer_review } from './articles/gamestringer-review'
import { article as a_humla_review } from './articles/humla-review'
import { article as a_llmfit_review } from './articles/llmfit-review'
import { article as a_orca_review } from './articles/orca-review'
import { article as a_valo_review } from './articles/valo-review'
import { article as a_webbrain_review } from './articles/webbrain-review'
import { article as a_nativemind_review } from './articles/nativemind-review'
import { article as a_audiosmith_review } from './articles/audiosmith-review'
import { article as a_atomic_review } from './articles/atomic-review'
import { article as a_reactive_resume_review } from './articles/reactive-resume-review'
import { article as a_t3_code_review } from './articles/t3-code-review'
import { article as a_paperclip_review } from './articles/paperclip-review'
import { article as a_next_ai_draw_io_review } from './articles/next-ai-draw-io-review'
import { article as a_oriveo_review } from './articles/oriveo-review'
import { article as a_open_paper_review } from './articles/open-paper-review'
import { article as a_sentient_os_review } from './articles/sentient-os-review'
import { article as a_remynd_review } from './articles/remynd-review'
import { article as a_rowboat_review } from './articles/rowboat-review'
import { article as a_pyvideotrans_review } from './articles/pyvideotrans-review'
import { article as a_snapotter_review } from './articles/snapotter-review'
import { article as a_wake_review } from './articles/wake-review'
import { article as a_holaos_review } from './articles/holaos-review'
import { article as a_terax_review } from './articles/terax-review'
import { article as a_wren_ai_review } from './articles/wren-ai-review'
import { article as a_bambooai_review } from './articles/bambooai-review'
import { article as a_aipoch_open_science_review } from './articles/aipoch-open-science-review'
import { article as a_munder_difflin_review } from './articles/munder-difflin-review'
import { article as a_photonix_review } from './articles/photonix-review'
import { article as a_subwave_review } from './articles/subwave-review'
import { article as a_penecho_review } from './articles/penecho-review'
import { article as a_meme_search_review } from './articles/meme-search-review'
import { article as a_lingarr_review } from './articles/lingarr-review'
import { article as a_weknora_review } from './articles/weknora-review'
import { article as a_nocobase_review } from './articles/nocobase-review'
import { article as a_budibase_review } from './articles/budibase-review'
import { article as a_tooljet_review } from './articles/tooljet-review'
import { article as a_kady_review } from './articles/kady-review'
import { article as a_activepieces_review } from './articles/activepieces-review'
import { article as a_unstract_review } from './articles/unstract-review'
import { article as a_pipeshub_review } from './articles/pipeshub-review'
import { article as a_pandawiki_review } from './articles/pandawiki-review'
import { article as a_notediscovery_review } from './articles/notediscovery-review'
import { article as a_brave_leo_review } from './articles/brave-leo-review'
import { article as a_qwenpaw_review } from './articles/qwenpaw-review'
import { article as a_lobsterai_review } from './articles/lobsterai-review'
import { article as a_docspell_review } from './articles/docspell-review'
import { article as a_taxhacker_review } from './articles/taxhacker-review'
import { article as a_morphic_review } from './articles/morphic-review'
import { article as a_cindy_review } from './articles/cindy-review'
import { article as a_openagent_review } from './articles/openagent-review'
import { article as a_moltis_review } from './articles/moltis-review'
import { article as a_deeix_chat_review } from './articles/deeix-chat-review'
import { article as a_octop_review } from './articles/octop-review'
import { article as a_bitterbot_review } from './articles/bitterbot-review'
import { article as a_zeroclaw_review } from './articles/zeroclaw-review'
import { article as a_olares_review } from './articles/olares-review'
import { article as a_onlyoffice_docs_review } from './articles/onlyoffice-docs-review'
import { article as a_agenvoy_review } from './articles/agenvoy-review'
import { article as a_laya_review } from './articles/laya-review'
import { article as a_super_agent_party_review } from './articles/super-agent-party-review'
import { article as a_trailsnap_review } from './articles/trailsnap-review'
import { article as a_nocodb_review } from './articles/nocodb-review'
import { article as a_typebot_review } from './articles/typebot-review'
import { article as a_tabpilot_review } from './articles/tabpilot-review'
import { article as a_opcode_review } from './articles/opcode-review'
import { article as a_emdash_review } from './articles/emdash-review'
import { article as a_sim_review } from './articles/sim-review'
import { article as a_chatwoot_review } from './articles/chatwoot-review'
import { article as a_fastgpt_review } from './articles/fastgpt-review'
import { article as a_langbot_review } from './articles/langbot-review'
import { article as a_libre_webui_review } from './articles/libre-webui-review'

import { article as a_label_studio_review } from './articles/label-studio-review'
import { article as a_browser_mcp_review } from './articles/browser-mcp-review'
import { article as a_lollms_webui_review } from './articles/lollms-webui-review'
import { article as a_cloud_cli_review } from './articles/cloud-cli-review'
import { article as a_codeg_review } from './articles/codeg-review'
import { article as a_1panel_review } from './articles/1panel-review'
import { article as a_repomix_review } from './articles/repomix-review'
import { article as a_atlas_review } from './articles/atlas-review'
import { article as a_pi_desktop_review } from './articles/pi-desktop-review'
import { article as a_cvat_review } from './articles/cvat-review'
import { article as a_fiftyone_review } from './articles/fiftyone-review'
import { article as a_claude_mem_review } from './articles/claude-mem-review'
import { article as a_trendradar_review } from './articles/trendradar-review'
import { article as a_h2o_llm_studio_review } from './articles/h2o-llm-studio-review'
import { article as a_agenta_review } from './articles/agenta-review'
import { article as a_apache_maka_review } from './articles/apache-maka-review'
import { article as a_claude_devtools_review } from './articles/claude-devtools-review'
import { article as a_openbitfun_review } from './articles/openbitfun-review'
import { article as a_vibe_research_review } from './articles/vibe-research-review'
import { article as a_chainforge_review } from './articles/chainforge-review'
import { article as a_lithe_review } from './articles/lithe-review'
import { article as a_usertour_review } from './articles/usertour-review'
import { article as a_claude_real_video_review } from './articles/claude-real-video-review'
import { article as a_memmy_agent_review } from './articles/memmy-agent-review'
import { article as a_mindfs_review } from './articles/mindfs-review'
import { article as a_openadapt_review } from './articles/openadapt-review'
import { article as a_inkeep_agents_review } from './articles/inkeep-agents-review'
import { article as a_specstory_review } from './articles/specstory-review'
import { article as a_hexabot_review } from './articles/hexabot-review'
import { article as a_synaplan_review } from './articles/synaplan-review'
import { article as a_frontman_review } from './articles/frontman-review'
import { article as a_sleap_review } from './articles/sleap-review'
import { article as a_kibitz_review } from './articles/kibitz-review'
import { article as a_rssbox_review } from './articles/rssbox-review'
import { article as a_avibe_review } from './articles/avibe-review'
import { article as a_dagu_review } from './articles/dagu-review'
import { article as a_compunity_review } from './articles/compunity-review'
import { article as a_dictaflow_review } from './articles/dictaflow-review'
import { article as a_heynixi_review } from './articles/heynixi-review'
import { article as a_ghosty_notes_review } from './articles/ghosty-notes-review'
import { article as a_voik_review } from './articles/voik-review'
import { article as a_prokoll_review } from './articles/prokoll-review'
import { article as a_respectaso_review } from './articles/respectaso-review'
import { article as a_akatheon_review } from './articles/akatheon-review'
import { article as a_timesheetme_review } from './articles/timesheetme-review'
import { article as a_caretaky_review } from './articles/caretaky-review'
import { article as a_tabroost_review } from './articles/tabroost-review'
import { article as a_dognugget_review } from './articles/dognugget-review'
import { article as a_cedesk_review } from './articles/cedesk-review'
import { article as a_martinloop_review } from './articles/martinloop-review'
import { article as a_vigil_soc_review } from './articles/vigil-soc-review'
import { article as a_ilastik_review } from './articles/ilastik-review'
import { article as a_lightning_pose_review } from './articles/lightning-pose-review'
import { article as a_seekerclaw_review } from './articles/seekerclaw-review'
import { article as a_devo_review } from './articles/devo-review'
import { article as a_olla_review } from './articles/olla-review'
import { article as a_tiledesk_review } from './articles/tiledesk-review'
import { article as a_bankmcp_review } from './articles/bankmcp-review'
import { article as a_audiototext_review } from './articles/audiototext-review'
import { article as a_my_virtual_office_review } from './articles/my-virtual-office-review'
import { article as a_stella_review } from './articles/stella-review'
import { article as a_llmkube_review } from './articles/llmkube-review'
import { article as a_sdmetrics_review } from './articles/sdmetrics-review'
import { article as a_mattermost_agents_review } from './articles/mattermost-agents-review'
import { article as a_orbi_review } from './articles/orbi-review'
import { article as a_starcat_review } from './articles/starcat-review'
import { article as a_claude_command_center_review } from './articles/claude-command-center-review'
import { article as a_inference_gateway_review } from './articles/inference-gateway-review'
import { article as a_appfl_review } from './articles/appfl-review'
import { article as a_forge_orchestrator_review } from './articles/forge-orchestrator-review'
import { article as a_taskuary_review } from './articles/taskuary-review'
import { article as a_jenny_review } from './articles/jenny-review'
import { article as a_swarm_workspace_manager_review } from './articles/swarm-workspace-manager-review'
import { article as a_nextcloud_assistant_review } from './articles/nextcloud-assistant-review'
import { article as a_writher_review } from './articles/writher-review'
import { article as a_fed_biomed_review } from './articles/fed-biomed-review'
import { article as a_front_porch_ai_review } from './articles/front-porch-ai-review'
import { article as a_doc_haus_review } from './articles/doc-haus-review'
import { article as a_total_agent_memory_review } from './articles/total-agent-memory-review'
import { article as a_paperwise_review } from './articles/paperwise-review'
import { article as a_taskyon_review } from './articles/taskyon-review'
import { article as a_capka_review } from './articles/capka-review'
import { article as a_eidon_ai_review } from './articles/eidon-ai-review'
import { article as a_pretype_review } from './articles/pretype-review'
import { article as a_lunargate_review } from './articles/lunargate-review'
import { article as a_whisperstream_review } from './articles/whisperstream-review'
import { article as a_transcribe_offline_review } from './articles/transcribe-offline-review'
import { article as a_open_assistant_review } from './articles/open-assistant-review'
import { article as a_llm_router_review } from './articles/llm-router-review'
import { article as a_remembra_review } from './articles/remembra-review'
import { article as a_voxkey_review } from './articles/voxkey-review'
import { article as a_pathrule_review } from './articles/pathrule-review'
import { article as a_audiobud_review } from './articles/audiobud-review'
import { article as a_captain_memo_review } from './articles/captain-memo-review'
import { article as a_napari_chat_assistant_review } from './articles/napari-chat-assistant-review'
import { article as a_palace_review } from './articles/palace-review'
import { article as a_personalclaw_review } from './articles/personalclaw-review'
import { article as a_diariz_review } from './articles/diariz-review'
import { article as a_nox_review } from './articles/nox-review'
import { article as a_aiursoft_ollama_gateway_review } from './articles/aiursoft-ollama-gateway-review'
import { article as a_nobodywho_chat_review } from './articles/nobodywho-chat-review'
import { article as a_llm_fw_review } from './articles/llm-fw-review'
import { article as a_qube_review } from './articles/qube-review'
import { article as a_holdspeak_review } from './articles/holdspeak-review'
import { article as a_marbor_review } from './articles/marbor-review'
import { article as a_next_wiki_review } from './articles/next-wiki-review'
import { article as a_remiai_review } from './articles/remiai-review'
import { article as a_talk_dat_review } from './articles/talk-dat-review'
import { article as a_zettabrain_rag_review } from './articles/zettabrain-rag-review'
import { article as a_chatz_review } from './articles/chatz-review'
import { article as a_void_review } from './articles/void-review'
import { article as a_tandem_browser_review } from './articles/tandem-browser-review'
import { article as a_flymd_review } from './articles/flymd-review'
import { article as a_cellpose_review } from './articles/cellpose-review'
import { article as a_torrix_review } from './articles/torrix-review'
import { article as a_avclabs_photo_enhancer_review } from './articles/avclabs-photo-enhancer-review'
import { article as a_blue_iris_review } from './articles/blue-iris-review'
import { article as a_dictivo_review } from './articles/dictivo-review'
import { article as a_digikam_review } from './articles/digikam-review'
import { article as a_izotope_nectar_review } from './articles/izotope-nectar-review'
import { article as a_izotope_neoverb_review } from './articles/izotope-neoverb-review'
import { article as a_izotope_ozone_review } from './articles/izotope-ozone-review'
import { article as a_izotope_rx_review } from './articles/izotope-rx-review'
import { article as a_gptlocalhost_review } from './articles/gptlocalhost-review'
import { article as a_hovor_review } from './articles/hovor-review'
import { article as a_memo_ai_review } from './articles/memo-ai-review'
import { article as a_octipus_review } from './articles/octipus-review'
import { article as a_omit_redact_review } from './articles/omit-redact-review'
import { article as a_private_ai_models_review } from './articles/private-ai-models-review'
import { article as a_photolife_review } from './articles/photolife-review'
import { article as a_radiant_photo_review } from './articles/radiant-photo-review'
import { article as a_sandbook_review } from './articles/sandbook-review'
import { article as a_scrieb_review } from './articles/scrieb-review'
import { article as a_sonible_pure_level_review } from './articles/sonible-pure-level-review'
import { article as a_sonible_pure_unmask_review } from './articles/sonible-pure-unmask-review'
import { article as a_sonible_smartchain_review } from './articles/sonible-smartchain-review'
import { article as a_sonible_smarteq_review } from './articles/sonible-smarteq-review'
import { article as a_speakup_review } from './articles/speakup-review'
import { article as a_speechpulse_review } from './articles/speechpulse-review'
import { article as a_videoproc_converter_ai_review } from './articles/videoproc-converter-ai-review'
import { article as a_voibe_review } from './articles/voibe-review'
import { article as a_whisper_mate_review } from './articles/whisper-mate-review'
import { article as a_whisperian_review } from './articles/whisperian-review'
import { article as a_tts_webui_review } from './articles/tts-webui-review'
import { article as a_usecomputer_review } from './articles/usecomputer-review'
import { article as a_dictus_desktop_review } from './articles/dictus-desktop-review'
import { article as a_aiden_review } from './articles/aiden-review'
import { article as a_riffado_review } from './articles/riffado-review'
import { article as a_ownpilot_review } from './articles/ownpilot-review'
import { article as a_new_api_review } from './articles/new-api-review'
import { article as a_hindsight_review } from './articles/hindsight-review'
import { article as a_kestra_review } from './articles/kestra-review'
import { article as a_nanoclaw_review } from './articles/nanoclaw-review'
import { article as a_vibe_trading_review } from './articles/vibe-trading-review'
import { article as a_daily_stock_analysis_review } from './articles/daily-stock-analysis-review'
import { article as a_moneyprinterturbo_review } from './articles/moneyprinterturbo-review'
import { article as a_deeptutor_review } from './articles/deeptutor-review'
import { article as a_ocrmypdf_review } from './articles/ocrmypdf-review'
import { article as a_openmaic_review } from './articles/openmaic-review'
import { article as a_open_design_review } from './articles/open-design-review'
import { article as a_opencodereview_review } from './articles/opencodereview-review'
import { article as a_oh_my_pi_review } from './articles/oh-my-pi-review'
import { article as a_aionui_review } from './articles/aionui-review'
import { article as a_prefy_review } from './articles/prefy-review'
import { article as a_tradingagents_review } from './articles/tradingagents-review'
import { article as a_headroom_review } from './articles/headroom-review'
import { article as a_graphify_review } from './articles/graphify-review'
import { article as a_eigent_review } from './articles/eigent-review'
import { article as a_mlflow_review } from './articles/mlflow-review'
import { article as a_promptfoo_review } from './articles/promptfoo-review'
import { article as a_opik_review } from './articles/opik-review'
import { article as a_windmill_review } from './articles/windmill-review'
import { article as a_codewhale_review } from './articles/codewhale-review'
import { article as a_concat_review } from './articles/concat-review'
import { article as a_maxun_review } from './articles/maxun-review'
import { article as a_hyperframes_review } from './articles/hyperframes-review'
import { article as a_shotcut_review } from './articles/shotcut-review'
import { article as a_rembg_review } from './articles/rembg-review'
import { article as a_whisperx_review } from './articles/whisperx-review'
import { article as a_ebook2audiobook_review } from './articles/ebook2audiobook-review'
import { article as a_hyprwhspr_review } from './articles/hyprwhspr-review'
import { article as a_vocalinux_review } from './articles/vocalinux-review'
import { article as a_muesli_review } from './articles/muesli-review'
import { article as a_cotabby_review } from './articles/cotabby-review'
import { article as a_code_review_graph_review } from './articles/code-review-graph-review'
import { article as a_kodus_review } from './articles/kodus-review'
import { article as a_obot_review } from './articles/obot-review'
import { article as a_qmd_review } from './articles/qmd-review'
import { article as a_openchamber_review } from './articles/openchamber-review'
import { article as a_papra_review } from './articles/papra-review'
import { article as a_basic_memory_review } from './articles/basic-memory-review'
import { article as a_zoneminder_review } from './articles/zoneminder-review'
import { article as a_viseron_review } from './articles/viseron-review'
import { article as a_openscreen_review } from './articles/openscreen-review'
import { article as a_the_anime_scripter_review } from './articles/the-anime-scripter-review'
import { article as a_text_grab_review } from './articles/text-grab-review'
import { article as a_koharu_review } from './articles/koharu-review'
import { article as a_read_frog_review } from './articles/read-frog-review'
import { article as a_esearch_review } from './articles/esearch-review'
import { article as a_pictopy_review } from './articles/pictopy-review'
import { article as a_local_lens_review } from './articles/local-lens-review'
import { article as a_calibraw_review } from './articles/calibraw-review'
import { article as a_stranslate_review } from './articles/stranslate-review'
import { article as a_snow_shot_review } from './articles/snow-shot-review'
import { article as a_pdf_craft_review } from './articles/pdf-craft-review'
import { article as a_translate_it_review } from './articles/translate-it-review'
import { article as a_gptme_review } from './articles/gptme-review'
import { article as a_hollama_review } from './articles/hollama-review'
import { article as a_memanto_review } from './articles/memanto-review'
import { article as a_erudi_review } from './articles/erudi-review'
import { article as a_audioscript_review } from './articles/audioscript-review'
import { article as a_delive_review } from './articles/delive-review'
import { article as a_mediachef_review } from './articles/mediachef-review'
import { article as a_whispaste_review } from './articles/whispaste-review'
import { article as a_transub_review } from './articles/transub-review'
import { article as a_tomoru_review } from './articles/tomoru-review'
import { article as a_rollfilm_review } from './articles/rollfilm-review'
import { article as a_baocut_review } from './articles/baocut-review'
import { article as a_commonplace_review } from './articles/commonplace-review'
import { article as a_lumina_review } from './articles/lumina-review'
import { article as a_agentgateway_review } from './articles/agentgateway-review'
import { article as a_llm_d_review } from './articles/llm-d-review'
import { article as a_mcphub_review } from './articles/mcphub-review'
import { article as a_toolhive_review } from './articles/toolhive-review'
import { article as a_markra_review } from './articles/markra-review'
import { article as a_nowen_note_review } from './articles/nowen-note-review'
import { article as a_holmesgpt_review } from './articles/holmesgpt-review'
import { article as a_eca_review } from './articles/eca-review'
import { article as a_ralph_tui_review } from './articles/ralph-tui-review'
import { article as a_roborev_review } from './articles/roborev-review'
import { article as a_devoxxgenie_review } from './articles/devoxxgenie-review'
import { article as a_codanna_review } from './articles/codanna-review'
import { article as a_sourcebot_review } from './articles/sourcebot-review'
import { article as a_ramalama_review } from './articles/ramalama-review'
import { article as a_rapidocr_review } from './articles/rapidocr-review'
import { article as a_rembrandt_review } from './articles/rembrandt-review'
import { article as a_nextgenup_review } from './articles/nextgenup-review'
import { article as a_remiqora_review } from './articles/remiqora-review'
import { article as a_neural_amp_modeler_review } from './articles/neural-amp-modeler-review'
import { article as a_aurora_sre_review } from './articles/aurora-sre-review'
import { article as a_blurt_review } from './articles/blurt-review'
import { article as a_chordvox_review } from './articles/chordvox-review'
import { article as a_grimoire_review } from './articles/grimoire-review'
import { article as a_higress_review } from './articles/higress-review'
import { article as a_lexicon_review } from './articles/lexicon-review'
import { article as a_marimo_review } from './articles/marimo-review'
import { article as a_mirobody_review } from './articles/mirobody-review'
import { article as a_oh_my_ppt_review } from './articles/oh-my-ppt-review'
import { article as a_ollaya_review } from './articles/ollaya-review'
import { article as a_openasr_review } from './articles/openasr-review'
import { article as a_openresearch_review } from './articles/openresearch-review'
import { article as a_orange_data_mining_review } from './articles/orange-data-mining-review'
import { article as a_peekaboo_review } from './articles/peekaboo-review'
import { article as a_rag_assistant_for_zotero_review } from './articles/rag-assistant-for-zotero-review'
import { article as a_ranuts_document_review } from './articles/ranuts-document-review'
import { article as a_talkify_review } from './articles/talkify-review'
import { article as a_tensorsharp_review } from './articles/tensorsharp-review'
import { article as a_vocamac_review } from './articles/vocamac-review'
import { article as a_xerj_review } from './articles/xerj-review'
import { article as a_paperless_ngx_review } from './articles/paperless-ngx-review'
import { article as a_paddleocr_review } from './articles/paddleocr-review'
import { article as a_pdfmathtranslate_review } from './articles/pdfmathtranslate-review'
import { article as a_skyvern_review } from './articles/skyvern-review'
import { article as a_pi_coding_agent_review } from './articles/pi-coding-agent-review'
import { article as a_deerflow_review } from './articles/deerflow-review'
import { article as a_crush_review } from './articles/crush-review'
import { article as a_agenticseek_review } from './articles/agenticseek-review'
import { article as a_astrbot_review } from './articles/astrbot-review'
import { article as a_cowagent_review } from './articles/cowagent-review'
import { article as a_lunatranslator_review } from './articles/lunatranslator-review'
import { article as a_easydict_review } from './articles/easydict-review'
import { article as a_darktable_review } from './articles/darktable-review'
import { article as a_rapidraw_review } from './articles/rapidraw-review'
import { article as a_vidbee_review } from './articles/vidbee-review'
import { article as a_kiss_translator_review } from './articles/kiss-translator-review'
import { article as a_agentmemory_review } from './articles/agentmemory-review'
import { article as a_agno_review } from './articles/agno-review'
import { article as a_archon_review } from './articles/archon-review'
import { article as a_autoclip_review } from './articles/autoclip-review'
import { article as a_axolotl_review } from './articles/axolotl-review'
import { article as a_bisheng_review } from './articles/bisheng-review'
import { article as a_cactus_review } from './articles/cactus-review'
import { article as a_codecompanion_nvim_review } from './articles/codecompanion-nvim-review'
import { article as a_codex_cli_review } from './articles/codex-cli-review'
import { article as a_crawl4ai_review } from './articles/crawl4ai-review'
import { article as a_cua_review } from './articles/cua-review'
import { article as a_db_gpt_review } from './articles/db-gpt-review'
import { article as a_funasr_review } from './articles/funasr-review'
import { article as a_garak_review } from './articles/garak-review'
import { article as a_hermes_desktop_review } from './articles/hermes-desktop-review'
import { article as a_jcode_review } from './articles/jcode-review'
import { article as a_kdenlive_review } from './articles/kdenlive-review'
import { article as a_llama_swap_review } from './articles/llama-swap-review'
import { article as a_magnitude_review } from './articles/magnitude-review'
import { article as a_masscode_review } from './articles/masscode-review'
import { article as a_mastra_review } from './articles/mastra-review'
import { article as a_mem0_review } from './articles/mem0-review'
import { article as a_memos_review } from './articles/memos-review'
import { article as a_memu_review } from './articles/memu-review'
import { article as a_opengym_review } from './articles/opengym-review'
import { article as a_openviking_review } from './articles/openviking-review'
import { article as a_phoenix_review } from './articles/phoenix-review'
import { article as a_ruoyi_ai_review } from './articles/ruoyi-ai-review'
import { article as a_semantica_review } from './articles/semantica-review'
import { article as a_sqlbot_review } from './articles/sqlbot-review'
import { article as a_webllm_review } from './articles/webllm-review'
import { article as a_bifrost_review } from './articles/bifrost-review'
import { article as a_code_graph_rag_review } from './articles/code-graph-rag-review'
import { article as a_codeburn_review } from './articles/codeburn-review'
import { article as a_cog_review } from './articles/cog-review'
import { article as a_digup_review } from './articles/digup-review'
import { article as a_engram_review } from './articles/engram-review'
import { article as a_falkordb_review } from './articles/falkordb-review'
import { article as a_geniex_review } from './articles/geniex-review'
import { article as a_genkit_review } from './articles/genkit-review'
import { article as a_hex_review } from './articles/hex-review'
import { article as a_linger_review } from './articles/linger-review'
import { article as a_litert_lm_review } from './articles/litert-lm-review'
import { article as a_litgpt_review } from './articles/litgpt-review'
import { article as a_ludwig_review } from './articles/ludwig-review'
import { article as a_manifest_llm_gateway_review } from './articles/manifest-llm-gateway-review'
import { article as a_nullclaw_review } from './articles/nullclaw-review'
import { article as a_opencompass_review } from './articles/opencompass-review'
import { article as a_openmed_review } from './articles/openmed-review'
import { article as a_openvino_review } from './articles/openvino-review'
import { article as a_orkas_review } from './articles/orkas-review'
import { article as a_vespa_review } from './articles/vespa-review'
import { article as a_vllm_semantic_router_review } from './articles/vllm-semantic-router-review'
import { article as a_yogurt_review } from './articles/yogurt-review'
import { article as a_strix_review } from './articles/strix-review'
import { article as a_pentagi_review } from './articles/pentagi-review'
import { article as a_ifixai_review } from './articles/ifixai-review'
import { article as a_skillspector_review } from './articles/skillspector-review'
import { article as a_discourse_ai_review } from './articles/discourse-ai-review'
import { article as a_kong_gateway_review } from './articles/kong-gateway-review'
import { article as a_helicone_review } from './articles/helicone-review'
import { article as a_deepspeed_review } from './articles/deepspeed-review'
import { article as a_colossalai_review } from './articles/colossalai-review'
import { article as a_megatron_lm_review } from './articles/megatron-lm-review'
import { article as a_faiss_review } from './articles/faiss-review'
import { article as a_lmcache_review } from './articles/lmcache-review'
import { article as a_flashinfer_review } from './articles/flashinfer-review'
import { article as a_vllm_omni_review } from './articles/vllm-omni-review'
import { article as a_triton_inference_server_review } from './articles/triton-inference-server-review'
import { article as a_tensorflow_serving_review } from './articles/tensorflow-serving-review'
import { article as a_soup_review } from './articles/soup-review'
import { article as a_experiential_review } from './articles/experiential-review'
import { article as a_openbot_review } from './articles/openbot-review'
import { article as a_learnharness_review } from './articles/learnharness-review'
import { article as a_horizon_review } from './articles/horizon-review'
import { article as a_quantdinger_review } from './articles/quantdinger-review'
import { article as a_everos_review } from './articles/everos-review'
import { article as a_opencreator_review } from './articles/opencreator-review'
import { article as a_arcreel_review } from './articles/arcreel-review'
import { article as a_open_multi_agent_review } from './articles/open-multi-agent-review'
import { article as a_dossier_review } from './articles/dossier-review'
import { article as a_autorag_review } from './articles/autorag-review'
import { article as a_lean_ctx_review } from './articles/lean-ctx-review'
import { article as a_reme_review } from './articles/reme-review'
import { article as a_memmachine_review } from './articles/memmachine-review'
import { article as a_mcp_memory_service_review } from './articles/mcp-memory-service-review'
import { article as a_ctranslate2_review } from './articles/ctranslate2-review'
import { article as a_fastflowlm_review } from './articles/fastflowlm-review'
import { article as a_roboflow_inference_review } from './articles/roboflow-inference-review'
import { article as a_mercury_agent_review } from './articles/mercury-agent-review'
import { article as a_nanocoder_review } from './articles/nanocoder-review'
import { article as a_zoo_code_review } from './articles/zoo-code-review'
import { article as a_paca_review } from './articles/paca-review'
import { article as a_future_agi_review } from './articles/future-agi-review'
import { article as a_langwatch_review } from './articles/langwatch-review'
import { article as a_openlit_review } from './articles/openlit-review'
import { article as a_nono_review } from './articles/nono-review'
import { article as a_whispering_review } from './articles/whispering-review'
import { article as a_openless_review } from './articles/openless-review'
import { article as a_freeflow_review } from './articles/freeflow-review'
import { article as a_openoats_review } from './articles/openoats-review'
import { article as a_morphik_core_review } from './articles/morphik-core-review'
import { article as a_vexa_review } from './articles/vexa-review'
import { article as a_bionic_gpt_review } from './articles/bionic-gpt-review'
import { article as a_ltx_desktop_review } from './articles/ltx-desktop-review'
import { article as a_mike_review } from './articles/mike-review'
import { article as a_rikai_translate_review } from './articles/rikai-translate-review'
import { article as a_lichtfeld_studio_review } from './articles/lichtfeld-studio-review'
import { article as a_clearcam_review } from './articles/clearcam-review'
import { article as a_manga_image_translator_review } from './articles/manga-image-translator-review'
import { article as a_openutau_review } from './articles/openutau-review'
import { article as a_autosubs_review } from './articles/autosubs-review'
import { article as a_neuralnote_review } from './articles/neuralnote-review'
import { article as a_waveprompt_review } from './articles/waveprompt-review'
import { article as a_separatevocals_review } from './articles/separatevocals-review'
import { article as a_vocal2midi_review } from './articles/vocal2midi-review'
import { article as a_harly_review } from './articles/harly-review'
import { article as a_transcribeit_review } from './articles/transcribeit-review'
import { article as a_voxstudio_review } from './articles/voxstudio-review'
import { article as a_crisp_video_review } from './articles/crisp-video-review'
import { article as a_vieneu_tts_review } from './articles/vieneu-tts-review'
import { article as a_nodetool_review } from './articles/nodetool-review'
import { article as a_ohmyshot_review } from './articles/ohmyshot-review'
import { article as a_trex_review } from './articles/trex-review'
import { article as a_paddler_review } from './articles/paddler-review'
import { article as a_llamastash_review } from './articles/llamastash-review'
import { article as a_dive_review } from './articles/dive-review'
import { article as a_nomily_review } from './articles/nomily-review'
import { article as a_knownote_review } from './articles/knownote-review'
import { article as a_abu_review } from './articles/abu-review'
import { article as a_observer_ai_review } from './articles/observer-ai-review'
import { article as a_camera_ui_review } from './articles/camera-ui-review'
import { article as a_lightnvr_review } from './articles/lightnvr-review'
import { article as a_opennvr_review } from './articles/opennvr-review'
import { article as a_cowork_os_review } from './articles/cowork-os-review'
import { article as a_isair_jarvis_review } from './articles/isair-jarvis-review'
import { article as a_wingman_ai_review } from './articles/wingman-ai-review'
import { article as a_overtchat_review } from './articles/overtchat-review'
import { article as a_mimvox_review } from './articles/mimvox-review'
import { article as a_vocello_review } from './articles/vocello-review'
import { article as a_pandrator_review } from './articles/pandrator-review'
import { article as a_sdai_review } from './articles/sdai-review'
import { article as a_freestyle_review } from './articles/freestyle-review'
import { article as a_meeting_transcriber_review } from './articles/meeting-transcriber-review'
import { article as a_stenoai_review } from './articles/stenoai-review'
import { article as a_voquill_review } from './articles/voquill-review'
import { article as a_opentypeless_review } from './articles/opentypeless-review'
import { article as a_sayit_review } from './articles/sayit-review'
import { article as a_apipark_review } from './articles/apipark-review'
import { article as a_audioghost_ai_review } from './articles/audioghost-ai-review'
import { article as a_autohand_code_review } from './articles/autohand-code-review'
import { article as a_beetroot_review } from './articles/beetroot-review'
import { article as a_cicada_review } from './articles/cicada-review'
import { article as a_cove_review } from './articles/cove-review'
import { article as a_dashai_review } from './articles/dashai-review'
import { article as a_defthand_review } from './articles/defthand-review'
import { article as a_docling_studio_review } from './articles/docling-studio-review'
import { article as a_dodari_review } from './articles/dodari-review'
import { article as a_gaia_review } from './articles/gaia-review'
import { article as a_gomodel_review } from './articles/gomodel-review'
import { article as a_heard_review } from './articles/heard-review'
import { article as a_helix_review } from './articles/helix-review'
import { article as a_hippo_memory_review } from './articles/hippo-memory-review'
import { article as a_hob_review } from './articles/hob-review'
import { article as a_knovum_review } from './articles/knovum-review'
import { article as a_kraken_review } from './articles/kraken-review'
import { article as a_kronk_review } from './articles/kronk-review'
import { article as a_localminidrama_review } from './articles/localminidrama-review'
import { article as a_memorix_review } from './articles/memorix-review'
import { article as a_mibee_nvr_review } from './articles/mibee-nvr-review'
import { article as a_mika_review } from './articles/mika-review'
import { article as a_mindroom_review } from './articles/mindroom-review'
import { article as a_mirli_review } from './articles/mirli-review'
import { article as a_omni_review } from './articles/omni-review'
import { article as a_openvino_model_server_review } from './articles/openvino-model-server-review'
import { article as a_pagekin_review } from './articles/pagekin-review'
import { article as a_pasteguard_review } from './articles/pasteguard-review'
import { article as a_pdfmathtranslate_next_review } from './articles/pdfmathtranslate-next-review'
import { article as a_pinvou_agent_review } from './articles/pinvou-agent-review'
import { article as a_pocket_tank_review } from './articles/pocket-tank-review'
import { article as a_project_maya_review } from './articles/project-maya-review'
import { article as a_qtranslate_review } from './articles/qtranslate-review'
import { article as a_sourceweft_review } from './articles/sourceweft-review'
import { article as a_superlocalmemory_review } from './articles/superlocalmemory-review'
import { article as a_taos_review } from './articles/taos-review'
import { article as a_thclaws_review } from './articles/thclaws-review'
import { article as a_uteke_review } from './articles/uteke-review'
import { article as a_wenlan_review } from './articles/wenlan-review'
import { article as a_librefang_review } from './articles/librefang-review'
import { article as a_zeraix_review } from './articles/zeraix-review'
import { article as a_orbit_review } from './articles/orbit-review'
import { article as a_opensubs_review } from './articles/opensubs-review'
import { article as a_arara_voice_review } from './articles/arara-voice-review'
import { article as a_voltip_review } from './articles/voltip-review'
import { article as a_llamactl_review } from './articles/llamactl-review'
import { article as a_better_vault_review } from './articles/better-vault-review'
import { article as a_nod_review } from './articles/nod-review'
import { article as a_flide_review } from './articles/flide-review'
import { article as a_dreamshift_review } from './articles/dreamshift-review'
import { article as a_flyx_review } from './articles/flyx-review'
import { article as a_superpicky_review } from './articles/superpicky-review'
import { article as a_iv_studio_review } from './articles/iv-studio-review'
import { article as a_songe_review } from './articles/songe-review'
import { article as a_lettuceai_review } from './articles/lettuceai-review'
import { article as a_synthadoc_review } from './articles/synthadoc-review'
import { article as a_hermes_router_review } from './articles/hermes-router-review'
import { article as a_algernon_review } from './articles/algernon-review'
import { article as a_pmetal_review } from './articles/pmetal-review'
import { article as a_suparagent_review } from './articles/suparagent-review'
import { article as a_openhack_review } from './articles/openhack-review'
import { article as a_keystone_review } from './articles/keystone-review'
import { article as a_kwant_review } from './articles/kwant-review'
import { article as a_kindi_review } from './articles/kindi-review'
import { article as a_loors_review } from './articles/loors-review'
import { article as a_plinth_review } from './articles/plinth-review'
import { article as a_verdict_review } from './articles/verdict-review'
import { article as a_waifu2x_extension_gui_review } from './articles/waifu2x-extension-gui-review'
import { article as a_openjet_review } from './articles/openjet-review'
import { article as a_lumio_review } from './articles/lumio-review'
import { article as a_autodoc_review } from './articles/autodoc-review'
import { article as a_gno_review } from './articles/gno-review'
import { article as a_phasyn_studio_review } from './articles/phasyn-studio-review'
import { article as a_vapourkit_review } from './articles/vapourkit-review'
import { article as a_frameshift_review } from './articles/frameshift-review'
import { article as a_kaman_ai_translator_review } from './articles/kaman-ai-translator-review'
import { article as a_sillage_review } from './articles/sillage-review'
import { article as a_ollama_client_review } from './articles/ollama-client-review'
import { article as a_lilbee_review } from './articles/lilbee-review'
import { article as a_scanly_review } from './articles/scanly-review'
import { article as a_zmninjang_review } from './articles/zmninjang-review'
import { article as a_papyrus_review } from './articles/papyrus-review'
import { article as a_panelize_review } from './articles/panelize-review'
import { article as a_click_n_translate_review } from './articles/click-n-translate-review'
import { article as a_rwkv_app_review } from './articles/rwkv-app-review'
import { article as a_cutawan_review } from './articles/cutawan-review'
import { article as a_tale_review } from './articles/tale-review'
import { article as a_nuxiva_review } from './articles/nuxiva-review'
import { article as a_janus_review } from './articles/janus-review'
import { article as a_ocak_review } from './articles/ocak-review'
import { article as a_plainsay_review } from './articles/plainsay-review'
import { article as a_vortelio_review } from './articles/vortelio-review'
import { article as a_nekko_agent_review } from './articles/nekko-agent-review'
import { article as a_jestype_review } from './articles/jestype-review'
import { article as a_spokenly_review } from './articles/spokenly-review'
import { article as a_talat_review } from './articles/talat-review'
import { article as a_lumabrowser_review } from './articles/lumabrowser-review'
import { article as a_neomind_review } from './articles/neomind-review'
import { article as a_opencodex_review } from './articles/opencodex-review'
import { article as a_echobird_review } from './articles/echobird-review'
import { article as a_mix_studio_review } from './articles/mix-studio-review'
import { article as a_ratica_review } from './articles/ratica-review'
import { article as a_youcoded_review } from './articles/youcoded-review'
import { article as a_lucinate_review } from './articles/lucinate-review'
import { article as a_nurby_review } from './articles/nurby-review'
import { article as a_joebro_review } from './articles/joebro-review'
import { article as a_ambersight_review } from './articles/ambersight-review'
import { article as a_mold_review } from './articles/mold-review'
import { article as a_tater_review } from './articles/tater-review'
import { article as a_voxta_review } from './articles/voxta-review'
import { article as a_offlinegpt_review } from './articles/offlinegpt-review'
import { article as a_lemolm_review } from './articles/lemolm-review'
import { article as a_m1k3_review } from './articles/m1k3-review'
import { article as a_kun_review } from './articles/kun-review'
import { article as a_minuspod_review } from './articles/minuspod-review'
import { article as a_lonelynathan_review } from './articles/lonelynathan-review'
import { article as a_draggy_review } from './articles/draggy-review'
import { article as a_uniquechat_review } from './articles/uniquechat-review'
import { article as a_captionshaper_review } from './articles/captionshaper-review'
import { article as a_diction_review } from './articles/diction-review'
import { article as a_screenmind_review } from './articles/screenmind-review'
import { article as a_toshllm_review } from './articles/toshllm-review'
import { article as a_alzeo_review } from './articles/alzeo-review'
import { article as a_reelsaw_review } from './articles/reelsaw-review'
import { article as a_reply_better_ai_review } from './articles/reply-better-ai-review'
import { article as a_nosia_review } from './articles/nosia-review'
import { article as a_tonguetype_review } from './articles/tonguetype-review'
import { article as a_openwhisper_review } from './articles/openwhisper-review'
import { article as a_blitztext_review } from './articles/blitztext-review'
import { article as a_enviouswispr_review } from './articles/enviouswispr-review'
import { article as a_turbollm_review } from './articles/turbollm-review'
import { article as a_shiyin_review } from './articles/shiyin-review'
import { article as a_kokon_review } from './articles/kokon-review'
import { article as a_dodaios_review } from './articles/dodaios-review'
import { article as a_pibot_review } from './articles/pibot-review'
import { article as a_hitoku_draft_review } from './articles/hitoku-draft-review'
import { article as a_joanium_review } from './articles/joanium-review'
import { article as a_quo_review } from './articles/quo-review'
import { article as a_tierlm_review } from './articles/tierlm-review'
import { article as a_deskdive_review } from './articles/deskdive-review'
import { article as a_openskydive_review } from './articles/openskydive-review'
import { article as a_mlx_studio_review } from './articles/mlx-studio-review'
import { article as a_backglance_review } from './articles/backglance-review'
import { article as a_grux_ai_review } from './articles/grux-ai-review'
import { article as a_inferpal_review } from './articles/inferpal-review'
import { article as a_cogitae_review } from './articles/cogitae-review'
import { article as a_inferencer_review } from './articles/inferencer-review'
import { article as a_ownai_review } from './articles/ownai-review'
import { article as a_quobi_review } from './articles/quobi-review'
import { article as a_verzeta_studio_review } from './articles/verzeta-studio-review'
import { article as a_biscotti_review } from './articles/biscotti-review'
import { article as a_typewhisper_review } from './articles/typewhisper-review'
import { article as a_hyperwhisper_review } from './articles/hyperwhisper-review'
import { article as a_tuxtalk_review } from './articles/tuxtalk-review'
import { article as a_voconly_review } from './articles/voconly-review'
import { article as a_vocaphone_review } from './articles/vocaphone-review'
import { article as a_fregata_review } from './articles/fregata-review'
import { article as a_aigoodbye_review } from './articles/aigoodbye-review'
import { article as a_askbotty_review } from './articles/askbotty-review'
import { article as a_cabin_ai_review } from './articles/cabin-ai-review'
import { article as a_clearminutes_review } from './articles/clearminutes-review'
import { article as a_conjure_review } from './articles/conjure-review'
import { article as a_dontkeep_review } from './articles/dontkeep-review'
import { article as a_keysay_review } from './articles/keysay-review'
import { article as a_lelau_review } from './articles/lelau-review'
import { article as a_local_ai_notes_review } from './articles/local-ai-notes-review'
import { article as a_localpix_review } from './articles/localpix-review'
import { article as a_localmee_review } from './articles/localmee-review'
import { article as a_metalmind_review } from './articles/metalmind-review'
import { article as a_mollama_review } from './articles/mollama-review'
import { article as a_mortise_review } from './articles/mortise-review'
import { article as a_newton_review } from './articles/newton-review'
import { article as a_nodal_review } from './articles/nodal-review'
import { article as a_mura_review } from './articles/mura-review'
import { article as a_ondia_review } from './articles/ondia-review'
import { article as a_pastura_review } from './articles/pastura-review'
import { article as a_privacy_ai_review } from './articles/privacy-ai-review'
import { article as a_l3m_review } from './articles/l3m-review'
import { article as a_basil_review } from './articles/basil-review'
import { article as a_private_transcriber_review } from './articles/private-transcriber-review'
import { article as a_radostllm_review } from './articles/radostllm-review'
import { article as a_ragondin_review } from './articles/ragondin-review'
import { article as a_resident_review } from './articles/resident-review'
import { article as a_scribekit_review } from './articles/scribekit-review'
import { article as a_thoth_ai_scribe_review } from './articles/thoth-ai-scribe-review'
import { article as a_ultrajournal_review } from './articles/ultrajournal-review'
import { article as a_viska_review } from './articles/viska-review'
import { article as a_vocatim_review } from './articles/vocatim-review'
import { article as a_ygor_review } from './articles/ygor-review'
import { article as a_why_local_llm_refuses_harmless_requests } from './articles/why-local-llm-refuses-harmless-requests'
import { article as a_huiyi_review } from './articles/huiyi-review'
import { article as a_resume_matcher_review } from './articles/resume-matcher-review'
import { article as a_career_ops_review } from './articles/career-ops-review'
import { article as a_jadeai_review } from './articles/jadeai-review'
import { article as a_ostt_review } from './articles/ostt-review'
import { article as a_local_studio_review } from './articles/local-studio-review'
import { article as a_ai_go_review } from './articles/ai-go-review'
import { article as a_fully_local_transcribe_review } from './articles/fully-local-transcribe-review'
import { article as a_kea_voice_review } from './articles/kea-voice-review'
import { article as a_local_transcriber_review } from './articles/local-transcriber-review'
import { article as a_voiceflow_review } from './articles/voiceflow-review'
import { article as a_vocaldi_review } from './articles/vocaldi-review'
import { article as a_ia_locale_facile_studio_review } from './articles/ia-locale-facile-studio-review'
import { article as a_oats_review } from './articles/oats-review'
import { article as a_braina_review } from './articles/braina-review'
import { article as a_penguinharness_review } from './articles/penguinharness-review'
import { article as a_agent_safehouse_review } from './articles/agent-safehouse-review'
import { article as a_siliconscope_review } from './articles/siliconscope-review'
import { article as a_x_anylabeling_review } from './articles/x-anylabeling-review'
import { article as a_sdnext_review } from './articles/sdnext-review'
import { article as a_paritok_review } from './articles/paritok-review'
import { article as a_wigolo_review } from './articles/wigolo-review'
import { article as a_agentfield_review } from './articles/agentfield-review'
import { article as a_laminar_review } from './articles/laminar-review'
import { article as a_areno_review } from './articles/areno-review'
import { article as a_fast_agent_review } from './articles/fast-agent-review'
import { article as a_okf_agent_memory_review } from './articles/okf-agent-memory-review'
import { article as a_opensre_review } from './articles/opensre-review'
import { article as a_synapseorch_review } from './articles/synapseorch-review'
import { article as a_ai_playground_review } from './articles/ai-playground-review'
import { article as a_fastsurfer_review } from './articles/fastsurfer-review'
import { article as a_fx_review } from './articles/fx-review'
import { article as a_mcpjam_review } from './articles/mcpjam-review'
import { article as a_reef_review } from './articles/reef-review'
import { article as a_agent_qa_review } from './articles/agent-qa-review'
import { article as a_archestra_review } from './articles/archestra-review'
import { article as a_elephas_review } from './articles/elephas-review'
import { article as a_sandboxd_review } from './articles/sandboxd-review'
import { article as a_zinc_review } from './articles/zinc-review'
import { article as a_darkmoon_review } from './articles/darkmoon-review'
import { article as a_dstack_review } from './articles/dstack-review'
import { article as a_geti_review } from './articles/geti-review'
import { article as a_kagent_review } from './articles/kagent-review'
import { article as a_versus_incident_review } from './articles/versus-incident-review'
import { article as a_agency_orchestrator_review } from './articles/agency-orchestrator-review'
import { article as a_baml_review } from './articles/baml-review'
import { article as a_escriptorium_review } from './articles/escriptorium-review'
import { article as a_google_ai_edge_eloquent_review } from './articles/google-ai-edge-eloquent-review'
import { article as a_swanlab_review } from './articles/swanlab-review'
import { article as a_resuma_review } from './articles/resuma-review'
import { article as a_applire_review } from './articles/applire-review'
import { article as a_destbreso_cv_generator_review } from './articles/destbreso-cv-generator-review'
import { article as a_applyjin_review } from './articles/applyjin-review'
import { article as a_open_accountant_review } from './articles/open-accountant-review'
import { article as a_ofintech_desk_review } from './articles/ofintech-desk-review'
import { article as a_rechly_review } from './articles/rechly-review'
import { article as a_writeamp_review } from './articles/writeamp-review'
import { article as a_boki_review } from './articles/boki-review'
import { article as a_ragleap_core_review } from './articles/ragleap-core-review'
import { article as a_ai_agent_vision_review } from './articles/ai-agent-vision-review'
export const powerLLMContent: Record<string, Partial<Record<Language, LLMArticle>>> = {
  'hermes-agent-review-2026':               a_hermes_agent_review_2026,
  'anythingllm-vs-privategpt-vs-openwebui-rag': a_anythingllm_vs_privategpt_vs_openwebui_rag,
  'autonomous-local-agents-actually-work':  a_autonomous_local_agents_actually_work,
  'babyagi-review-autonomous-agent':        a_babyagi_review_autonomous_agent,
  'best-embedding-models-local-rag-2026':   a_best_embedding_models_local_rag_2026,
  'best-gpu-buying-guide-local-llm-2026':   a_best_gpu_buying_guide_local_llm_2026,
  'best-mac-for-local-ai-2026':             a_best_mac_for_local_ai_2026,
  'asus-mini-pc-local-ai-2026':             a_asus_mini_pc_local_ai_2026,
  'olares-one-local-ai-review':             a_olares_one_local_ai_review,
  'local-llm-electricity-cost-balcony-solar-2026': a_local_llm_electricity_cost_balcony_solar_2026,
  'local-ai-workstation-build-guide':  a_local_ai_workstation_build_guide_2026,
  'best-vpn-ai-privacy-local-llm-2026':     a_best_vpn_ai_privacy_local_llm_2026,
  'best-nas-storage-local-ai-models-2026':  a_best_nas_storage_local_ai_models_2026,
  'best-ai-coding-tools-comparison-2026':   a_best_ai_coding_tools_comparison_2026,
  'best-monitors-ai-development-2026':      a_best_monitors_ai_development_2026,
  'best-laptop-for-local-llm':            a_best_laptop_for_local_llm,
  'best-ai-courses-certifications-2026':    a_best_ai_courses_certifications_2026,
  'elevenlabs-vs-local-tts-piper-xtts':     a_elevenlabs_vs_local_tts_piper_xtts,
  'best-local-ai-app-low-end-pc':           a_best_local_ai_app_low_end_pc,
  'best-local-coding-models-2026':          a_best_local_coding_models_2026,
  'best-local-llm-apps-android-2026':       a_best_local_llm_apps_android_2026,
  'local-ai-on-android-guide':              a_local_ai_on_android_guide,
  'best-local-llm-apps-iphone-2026':        a_best_local_llm_apps_iphone_2026,
  'local-ai-on-iphone-guide':               a_local_ai_on_iphone_guide,
  'best-local-llm-apps-mac':                a_best_local_llm_apps_mac,
  'local-llm-app-alternatives':             a_local_llm_app_alternatives,
  'best-local-llm-creative-writing':   a_best_local_llm_creative_writing,
  'best-local-models-tool-calling':    a_best_local_models_tool_calling,
  'chat-with-1000-pdfs-locally':            a_chat_with_1000_pdfs_locally,
  'continue-dev-vs-cline-vs-aider-local':   a_continue_dev_vs_cline_vs_aider_local,
  'local-ai-agents-business-workflows-eu-compliance': a_local_ai_agents_business_workflows_eu_compliance,
  'local-ai-agents-with-mcp':          a_local_ai_agents_with_mcp,
  'mcp-spec-changes-local-ai': a_mcp_spec_changes_local_ai,
  'lm-studio-vs-jan-vs-gpt4all-2026':       a_lm_studio_vs_jan_vs_gpt4all_2026,
  'local-ai-app-non-technical-users':       a_local_ai_app_non_technical_users,
  'local-ai-app-with-built-in-rag':         a_local_ai_app_with_built_in_rag,
  'local-coding-llm-without-internet':      a_local_coding_llm_without_internet,
  'local-llm-code-review-ci-cd':            a_local_llm_code_review_ci_cd,
  'local-llm-software-directory-2026':      a_local_llm_software_directory_2026,
  'ai-tool-licenses-explained':              a_ai_tool_licenses_explained,
  'local-llm-with-obsidian-2026':           a_local_llm_with_obsidian_2026,
  'local-llm-with-logseq-and-joplin':       a_local_llm_with_logseq_and_joplin,
  'obsidian-logseq-ai-plugins':             a_obsidian_logseq_ai_plugins,
  'local-llm-personal-knowledge-base-2026': a_local_llm_personal_knowledge_base_2026,
  'local-rag-for-private-business-data':    a_local_rag_for_private_business_data,
  'local-rag-on-your-pdfs-step-by-step':    a_local_rag_on_your_pdfs_step_by_step,
  'loci-ai-review-offline-local-ai':        a_loci_ai_review_offline_local_ai,
  'backyard-ai-review-local-roleplay-2026': a_backyard_ai_review_local_roleplay_2026,
  'mobile-llm-models-phi4-gemma-smollm':    a_mobile_llm_models_phi4_gemma_smollm,
  'replace-github-copilot-with-local-llm':  a_replace_github_copilot_with_local_llm,
  'replace-grammarly-notion-ai-with-local': a_replace_grammarly_notion_ai_with_local,
  'rtx-3090-local-llm-buy-or-rent':         a_rtx_3090_local_llm_buy_or_rent,
  'run-ai-on-tablet-ipad-android':          a_run_ai_on_tablet_ipad_android,
  'replace-zapier-with-local-ai-agents':    a_replace_zapier_with_local_ai_agents,
  'easiest-local-ai-app-windows-mac-linux':       a_easiest_local_ai_app_windows_mac_linux,
  'local-llm-email-and-calendar-automation':     a_local_llm_email_and_calendar_automation,
  'local-llm-prompts-for-fiction-writers':       a_local_llm_prompts_for_fiction_writers,
  'local-llm-screenwriting-and-novel-drafting':  a_local_llm_screenwriting_and_novel_drafting,
  'sillytavern-vs-agnai-vs-risuai-roleplay':     a_sillytavern_vs_agnai_vs_risuai_roleplay,
  'metagpt-agnai-risuai-explained':              a_metagpt_agnai_risuai_explained,
  'uncensored-local-llm-creative-writing-ethics': a_uncensored_local_llm_creative_writing_ethics,
  'uncensored-llm-models': a_uncensored_llm_models,
  'voice-assistant-local-mobile-offline':              a_voice_assistant_local_mobile_offline,
  'local-whisper-stt-comparison':                 a_local_whisper_stt_comparison_2026,
  'local-vision-models-llava-ollama-2026':             a_local_vision_models_llava_ollama_2026,
  'local-tts-voice-cloning-piper-coqui-xtts':          a_local_tts_voice_cloning_piper_coqui_xtts,
  'build-local-voice-assistant-2026':                  a_build_local_voice_assistant_2026,
  'local-multimodal-pipeline-voice-vision-text':       a_local_multimodal_pipeline_voice_vision_text,
  'voice-ai-writers-cloud-vs-local':                   a_voice_ai_writers_cloud_vs_local,
  'uncensored-ai-writing-cloud': a_uncensored_ai_writing_cloud,
  'best-affiliate-tools-ai-developers-2026':           a_best_affiliate_tools_ai_developers_2026,
  'apple-mlx-vs-nvidia-cuda-local-llm-2026':           a_apple_mlx_vs_nvidia_cuda_local_llm_2026,
  'cursor-vs-windsurf-vs-copilot-cline-2026':          a_cursor_vs_windsurf_vs_copilot_cline_2026,
  'pinecone-vs-weaviate-vs-qdrant-vs-chroma-2026':     a_pinecone_vs_weaviate_vs_qdrant_vs_chroma_2026,
  // Commercial Sprint 2026-05-26
  'qwen-local-deployment-complete-guide-2026':         a_qwen_local_deployment_complete_guide_2026,
  'deepseek-vs-qwen-coding-local-2026':                a_deepseek_vs_qwen_coding_local_2026,
  'best-workstation-build-local-ai-2026':              a_best_workstation_build_local_ai_2026,
  'best-local-llm-ide-plugins-2026':                   a_best_local_llm_ide_plugins_2026,
  'best-rag-tools-for-business-documents':        a_best_rag_tools_for_business_documents,
  'enterprise-rag-vector-database-deployment-guide-2026': a_enterprise_rag_vector_database_deployment_guide_2026,
  'wechat-bot-local-llm-personal-assistant-2026':      a_wechat_bot_local_llm_personal_assistant_2026,
  // China Sprint 2026-05-26
  'deepseek-vs-qwen-local-comparison-2026':            a_deepseek_vs_qwen_local_comparison_2026,
  'local-ai-behind-firewall-offline-2026':             a_local_ai_behind_firewall_offline_2026,
  'wechat-local-llm-integration-2026':                 a_wechat_local_llm_integration_2026,
  // DeepSeek Series 2026-06-19
  'deepseek-r1-vs-distills-explained-2026':            a_deepseek_r1_vs_distills_explained_2026,
  'deepseek-offline-china-self-hosted-2026':           a_deepseek_offline_china_self_hosted_2026,
  // Category 11 — Image & Video Generation
  'local-ai-video-generation-vs-cloud':                a_local_ai_video_generation_vs_cloud,
  'local-ai-image-generation-vs-cloud':                a_local_ai_image_generation_vs_cloud,
  'animatediff-video-generation-guide-2026':           a_animatediff_video_generation_guide_2026,
  'best-web-hosting-2026':                             a_best_web_hosting_2026,
  'digitalocean-vs-aws-cloud-for-ai-companies':         a_digitalocean_vs_aws_cloud_for_ai_companies,
  'best-cloud-gpu-providers': a_best_cloud_gpu_providers,
  'gpu-server-hosting-cudo-cherry-database-mart': a_gpu_server_hosting_cudo_cherry_database_mart,
  'vultr-digitalocean-upcloud-gpu-cloud': a_vultr_digitalocean_upcloud_gpu_cloud,
  'novita-ai-review': a_novita_ai_review,
  'clore-ai-review': a_clore_ai_review,
  'vast-ai-review': a_vast_ai_review,
  'runpod-review': a_runpod_review,
  'flowise-ai-visual-workflow-builder-review':         a_flowise_ai_visual_workflow_builder_review,
  'haystack-deepset-rag-framework-review':             a_haystack_deepset_rag_framework_review,
  'enterprise-llm-inference-servers-vllm-tgi-nim-2026': a_enterprise_llm_inference_servers_vllm_tgi_nim_2026,
  'dify-ai-workflow-builder-review':                   a_dify_ai_workflow_builder_review,
  'n8n-review':                                        a_n8n_review,
  'h2ogpt-review-2026':                                a_h2ogpt_review_2026,
  'langflow-visual-ai-orchestration-review':           a_langflow_visual_ai_orchestration_review,
  'langchain-review':                                  a_langchain_review,
  'autogen-review':                                    a_autogen_review,
  'crewai-review':                                     a_crewai_review,
  'langgraph-review':                                  a_langgraph_review,
  'semantic-kernel-review':                            a_semantic_kernel_review,
  'letta-review':                                      a_letta_review,
  'leon-ai-review':                                    a_leon_ai_review,
  'agent-zero-review':                                 a_agent_zero_review,
  'frona-review': a_frona_review,
  'nanobot-review':                                    a_nanobot_review,
  'taskweaver-review':                                 a_taskweaver_review,
  'dspy-review':                                        a_dspy_review,
  'camel-review':                                       a_camel_review,
  'gpt-engineer-review':                               a_gpt_engineer_review,
  'pydantic-ai-review':                                a_pydantic_ai_review,
  'microsoft-agent-framework-review':                  a_microsoft_agent_framework_review,
  'llamaindex-rag-framework-review':                   a_llamaindex_rag_framework_review,
  'txtai-embedded-vector-database-review':             a_txtai_embedded_vector_database_review,
  'quivr-self-hosted-knowledge-assistant-review':      a_quivr_self_hosted_knowledge_assistant_review,
  'ragflow-document-understanding-rag-review':         a_ragflow_document_understanding_rag_review,
  'maxkb-review':                                      a_maxkb_review,
  'lemonade-review':                                   a_lemonade_review,
  'onyx-review':                                        a_onyx_review,
  'vane-review':                                        a_vane_review,
  'khoj-ai-second-brain-review':                       a_khoj_ai_second_brain_review,
  'second-me-review-2026':                             a_second_me_review_2026,
  'real-esrgan-ai-image-upscaler-review':              a_real_esrgan_ai_image_upscaler_review,
  'best-local-llms-customer-support-call-centers-enterprise': a_best_local_llms_customer_support_call_centers_enterprise,
  'enterprise-chatbot-deployment-helpdesk-hr-bots': a_enterprise_chatbot_deployment_helpdesk_hr_bots,
  'best-ai-hr-software-enterprise-2026':            a_best_ai_hr_software_enterprise_2026,
  'best-ai-marketing-software-enterprise-2026':     a_best_ai_marketing_software_enterprise_2026,
  // AutoGPT classic-vs-Platform review — 2026-09-02
  'autogpt-local-review-2026':                         a_autogpt_local_review_2026,
  // Atomic Chat review — 2026-09-03
  'atomic-chat-review':                                a_atomic_chat_review,
  // Atomic Agent review — 2026-09-12
  'atomic-agent-review':                               a_atomic_agent_review,
  // goose review — 2026-09-12
  'goose-review':                                      a_goose_review,
  // Atomic Bot review — 2026-09-12
  'atomic-bot-review':                                 a_atomic_bot_review,
  // LibreChat review — 2026-09-03
  'librechat-review-2026':                             a_librechat_review_2026,
  // Bodega One Code review — 2026-09-03
  'bodega-one-code-review-2026':                       a_bodega_one_code_review_2026,
  // Open Interpreter Rust/Codex-fork review — 2026-09-03
  'open-interpreter-review':                           a_open_interpreter_review,
  'openclaw-review':                                   a_openclaw_review,
  'openhuman-review':                                  a_openhuman_review,
  // Edge & Embedded AI — 2026-09-02, folded in from the removed /edge-ai cluster
  'edge-ai-hardware-for-local-llms':                   a_edge_ai_hardware_for_local_llms,
  'vla-models-robots-local-inference':                 a_vla_models_robots_local_inference,
  'vlm-video-analytics-drones-edge':                   a_vlm_video_analytics_drones_edge,
  'msty-go-review-2026':                               a_msty_go_review_2026,
  'msty-review':                                       a_msty_review,
  'enchanted-review':                                  a_enchanted_review,
  'boltai-review':                                     a_boltai_review,
  'recursechat-review':                                a_recursechat_review,
  'jan-review':                                        a_jan_review,
  'gpt4all-review':                                    a_gpt4all_review,
  'locally-uncensored-review':                         a_locally_uncensored_review,
  'docker-model-runner-review':                        a_docker_model_runner_review,
  'runanywhere-review':                                a_runanywhere_review,
  'draw-things-review':                                a_draw_things_review,
  'ekorbia-review':                                    a_ekorbia_review,
  'hilbertraum-review':                                a_hilbertraum_review,
  // Enterprise/B2B — governance & risk — 2026-09-03
  'shadow-ai-controls-by-company-size':                a_shadow_ai_controls_by_company_size,
  'agentic-ai-security-identity-access':               a_agentic_ai_security_identity_access,
  'ai-generated-content-ip-risk':                      a_ai_generated_content_ip_risk,
  'us-state-ai-employment-laws-compliance':            a_us_state_ai_employment_laws_compliance,
  // Enclave AI review — 2026-09-03
  'enclave-ai-review-2026':                            a_enclave_ai_review_2026,
  // Liquid Apollo review (hybrid local+cloud) — 2026-09-12
  'liquid-apollo-review':                              a_liquid_apollo_review,
  'noema-review':                                      a_noema_review,
  'ai-on-device-review':                                a_ai_on_device_review,
  // On Device AI review — 2026-09-12
  'on-device-ai-review':                                a_on_device_ai_review,
  // Aori, RAPR AI, Open Felix, BoBe, Osaurus, Hanoki, Voxa, Jarvis (Mac),
  // Locally AI, Arbiter reviews — 2026-09-04
  'aori-ai-personal-agent-review':                     a_aori_ai_personal_agent_review,
  'rapr-ai-review':                                a_rapr_ai_review,
  'open-felix-review':                             a_open_felix_review,
  'bobe-review':                                   a_bobe_review,
  'osaurus-ai-review':                             a_osaurus_ai_review,
  'hanoki-review':                                 a_hanoki_review,
  'voxa-review':                                   a_voxa_review,
  'voxtmini-review':                               a_voxtmini_review,
  'jarvis-mac-review':                             a_jarvis_mac_review,
  'locally-ai-review':                             a_locally_ai_review,
  'arbiter-local-ai-chat-review':                  a_arbiter_local_ai_chat_review,
  'chatty-mini-review':                            a_chatty_mini_review,
  // Continue.dev, Cline, PearAI reviews — 2026-09-05
  'continue-dev-review':                           a_continue_dev_review,
  'cline-review':                                  a_cline_review,
  'cognira-review':                                a_cognira_review,
  'atlarix-review':                                a_atlarix_review,
  'pearai-review':                                 a_pearai_review,
  'whisper-cpp-review':                            a_whisper_cpp_review,
  'faster-whisper-review':                         a_faster_whisper_review,
  'voz-review':                                    a_voz_review,
  'dograh-review':                                 a_dograh_review,
  'exo-review':                                    a_exo_review,
  'piper-tts-review':                               a_piper_tts_review,
  'local-llm-voice-audio-compared':                 a_local_llm_voice_audio_compared,
  'local-llm-images-video-compared':                a_local_llm_images_video_compared,
  'local-llm-run-serve-compared':                   a_local_llm_run_serve_compared,
  'local-llm-knowledge-retrieval-compared':         a_local_llm_knowledge_retrieval_compared,
  'local-ai-photo-editing-upscaling-compared': a_local_ai_photo_editing_upscaling_compared,
  'local-ai-video-editing-compared': a_local_ai_video_editing_compared,
  'best-offline-speech-to-text-apps': a_best_offline_speech_to_text_apps,
  'best-local-ai-chat-with-data-apps': a_best_local_ai_chat_with_data_apps,
  'best-local-ai-voice-agents': a_best_local_ai_voice_agents,
  'best-local-ai-voice-assistants': a_best_local_ai_voice_assistants,
  'best-local-ai-browser-assistants': a_best_local_ai_browser_assistants,
  'best-local-ai-chatbot-platforms': a_best_local_ai_chatbot_platforms,
  'best-local-ai-one-click-installers': a_best_local_ai_one_click_installers,
  'best-local-multi-agent-orchestration-tools': a_best_local_multi_agent_orchestration_tools,
  'best-local-ai-agent-memory-tools': a_best_local_ai_agent_memory_tools,
  'best-local-llm-runtimes': a_best_local_llm_runtimes,
  'best-local-llm-routers-gateways': a_best_local_llm_routers_gateways,
  'best-local-llm-observability-tools': a_best_local_llm_observability_tools,
  'best-local-llm-evaluation-tools': a_best_local_llm_evaluation_tools,
  'best-local-data-labeling-tools': a_best_local_data_labeling_tools,
  'best-local-llm-gpu-monitoring-apps': a_best_local_llm_gpu_monitoring_apps,
  'best-local-ai-agent-sandboxes': a_best_local_ai_agent_sandboxes,
  'best-local-ai-deep-research-tools': a_best_local_ai_deep_research_tools,
  'best-local-ai-smart-home-apps': a_best_local_ai_smart_home_apps,
  'best-local-ai-developer-tools': a_best_local_ai_developer_tools,
  'best-local-ai-fine-tuning-tools': a_best_local_ai_fine_tuning_tools,
  'best-local-ai-sdks': a_best_local_ai_sdks,
  'best-local-ai-agent-frameworks': a_best_local_ai_agent_frameworks,
  'best-local-ai-resume-builders': a_best_local_ai_resume_builders,
  'best-local-rag-frameworks': a_best_local_rag_frameworks,
  'best-local-chat-with-documents-apps': a_best_local_chat_with_documents_apps,
  'local-ai-subtitles-dubbing-compared': a_local_ai_subtitles_dubbing_compared,
  'best-local-voice-cloning-apps-open-source': a_best_local_voice_cloning_apps_open_source,
  'best-local-voice-cloning-apps-for-windows': a_best_local_voice_cloning_apps_for_windows,
  'best-local-voice-cloning-apps-for-mac': a_best_local_voice_cloning_apps_for_mac,
  'best-local-subtitle-dubbing-apps-open-source': a_best_local_subtitle_dubbing_apps_open_source,
  'best-local-subtitle-dubbing-apps-for-windows': a_best_local_subtitle_dubbing_apps_for_windows,
  'best-local-subtitle-dubbing-apps-for-mac': a_best_local_subtitle_dubbing_apps_for_mac,
  'best-local-ai-music-audio-apps-open-source': a_best_local_ai_music_audio_apps_open_source,
  'best-local-ai-music-audio-apps-for-windows': a_best_local_ai_music_audio_apps_for_windows,
  'best-local-ai-music-audio-apps-for-mac': a_best_local_ai_music_audio_apps_for_mac,
  'best-local-ai-video-editing-apps-open-source': a_best_local_ai_video_editing_apps_open_source,
  'best-local-ai-video-editing-apps-for-windows': a_best_local_ai_video_editing_apps_for_windows,
  'best-local-ai-video-editing-apps-for-mac': a_best_local_ai_video_editing_apps_for_mac,
  'best-local-video-generation-apps-for-windows': a_best_local_video_generation_apps_for_windows,
  'best-local-rag-frameworks-for-linux': a_best_local_rag_frameworks_for_linux,
  'best-local-rag-frameworks-for-windows': a_best_local_rag_frameworks_for_windows,
  'best-local-rag-frameworks-for-mac': a_best_local_rag_frameworks_for_mac,
  'best-local-ai-workflow-builders-open-source': a_best_local_ai_workflow_builders_open_source,
  'best-local-ai-workflow-builders-for-windows': a_best_local_ai_workflow_builders_for_windows,
  'best-local-ai-workflow-builders-for-mac': a_best_local_ai_workflow_builders_for_mac,
  'best-local-terminal-coding-agents-open-source': a_best_local_terminal_coding_agents_open_source,
  'best-local-terminal-coding-agents-for-windows': a_best_local_terminal_coding_agents_for_windows,
  'best-local-terminal-coding-agents-for-mac': a_best_local_terminal_coding_agents_for_mac,
  'best-local-ai-writing-apps-for-windows': a_best_local_ai_writing_apps_for_windows,
  'best-local-ai-writing-apps-for-mac': a_best_local_ai_writing_apps_for_mac,
  'local-ai-multi-agent-orchestration-compared': a_local_ai_multi_agent_orchestration_compared,
  'local-ai-photo-libraries-compared': a_local_ai_photo_libraries_compared,
  'local-ai-agent-memory-compared': a_local_ai_agent_memory_compared,
  'local-llm-routers-gateways-compared': a_local_llm_routers_gateways_compared,
  'local-ai-terminal-coding-agents-compared': a_local_ai_terminal_coding_agents_compared,
  'local-ai-computer-use-agents-compared': a_local_ai_computer_use_agents_compared,
  'best-offline-translation-apps-open-source': a_best_offline_translation_apps_open_source,
  'best-offline-translation-apps-for-windows': a_best_offline_translation_apps_for_windows,
  'best-offline-translation-apps-for-mac': a_best_offline_translation_apps_for_mac,
  'local-ai-search-apps-compared': a_local_ai_search_apps_compared,
  'best-local-ai-code-assistants-open-source': a_best_local_ai_code_assistants_open_source,
  'best-local-ai-code-assistants-for-windows': a_best_local_ai_code_assistants_for_windows,
  'best-local-ai-code-assistants-for-mac': a_best_local_ai_code_assistants_for_mac,
  'local-ai-notes-apps-compared': a_local_ai_notes_apps_compared,
  'best-local-ai-roleplay-companion-apps-for-windows': a_best_local_ai_roleplay_companion_apps_for_windows,
  'best-local-text-to-speech-apps-open-source': a_best_local_text_to_speech_apps_open_source,
  'best-local-text-to-speech-apps-for-windows': a_best_local_text_to_speech_apps_for_windows,
  'best-local-ai-photo-libraries-for-windows': a_best_local_ai_photo_libraries_for_windows,
  'best-local-photo-editing-upscaling-apps-for-windows': a_best_local_photo_editing_upscaling_apps_for_windows,
  'best-local-photo-editing-upscaling-apps-for-mac': a_best_local_photo_editing_upscaling_apps_for_mac,
  'best-local-image-generation-apps-for-mac': a_best_local_image_generation_apps_for_mac,
  'local-mcp-servers-compared': a_local_mcp_servers_compared,
  'best-local-ai-search-apps-open-source': a_best_local_ai_search_apps_open_source,
  'best-local-ai-search-apps-for-windows': a_best_local_ai_search_apps_for_windows,
  'best-local-ai-search-apps-for-mac': a_best_local_ai_search_apps_for_mac,
  'local-ai-personal-assistants-compared': a_local_ai_personal_assistants_compared,
  'local-ai-agents-compared': a_local_ai_agents_compared,
  'best-local-ocr-apps-for-windows': a_best_local_ocr_apps_for_windows,
  'best-local-ocr-apps-for-mac': a_best_local_ocr_apps_for_mac,
  'local-ai-meeting-notes-apps-compared': a_local_ai_meeting_notes_apps_compared,
  'best-local-ai-photo-libraries-for-mac': a_best_local_ai_photo_libraries_for_mac,
  'best-local-inference-engines-for-windows': a_best_local_inference_engines_for_windows,
  'best-local-inference-engines-for-mac': a_best_local_inference_engines_for_mac,
  'local-ai-dictation-apps-compared': a_local_ai_dictation_apps_compared,
  'best-local-computer-use-agents-for-mac': a_best_local_computer_use_agents_for_mac,
  'best-local-ai-agents-open-source': a_best_local_ai_agents_open_source,
  'best-local-ai-agents-for-windows': a_best_local_ai_agents_for_windows,
  'best-local-ai-agents-for-mac': a_best_local_ai_agents_for_mac,
  'best-local-ai-chat-apps-offline': a_best_local_ai_chat_apps_offline,
  'best-local-ai-chat-apps-open-source': a_best_local_ai_chat_apps_open_source,
  'best-local-ai-chat-apps-for-linux': a_best_local_ai_chat_apps_for_linux,
  'local-ai-speech-to-text-apps-compared': a_local_ai_speech_to_text_apps_compared,
  'best-local-chat-with-documents-apps-for-windows': a_best_local_chat_with_documents_apps_for_windows,
  'best-local-chat-with-documents-apps-for-mac': a_best_local_chat_with_documents_apps_for_mac,
  'best-local-chat-with-documents-apps-for-android': a_best_local_chat_with_documents_apps_for_android,
  'best-local-mcp-servers-offline': a_best_local_mcp_servers_offline,
  'best-local-mcp-servers-for-linux': a_best_local_mcp_servers_for_linux,
  'best-local-mcp-servers-for-windows': a_best_local_mcp_servers_for_windows,
  'best-local-mcp-servers-for-mac': a_best_local_mcp_servers_for_mac,
  'best-local-ai-meeting-notes-apps-open-source': a_best_local_ai_meeting_notes_apps_open_source,
  'best-local-ai-meeting-notes-apps-for-windows': a_best_local_ai_meeting_notes_apps_for_windows,
  'best-local-ai-personal-assistants-for-windows': a_best_local_ai_personal_assistants_for_windows,
  'best-local-ai-personal-assistants-for-mac': a_best_local_ai_personal_assistants_for_mac,
  'best-local-ai-personal-assistants-for-iphone': a_best_local_ai_personal_assistants_for_iphone,
  'best-local-ai-personal-assistants-for-android': a_best_local_ai_personal_assistants_for_android,
  'best-local-ai-meeting-notes-apps-for-mac': a_best_local_ai_meeting_notes_apps_for_mac,
  'best-local-ai-meeting-notes-apps-for-iphone': a_best_local_ai_meeting_notes_apps_for_iphone,
  'best-local-ai-notes-apps-for-mac': a_best_local_ai_notes_apps_for_mac,
  'best-offline-dictation-apps-for-windows': a_best_offline_dictation_apps_for_windows,
  'best-offline-dictation-apps-for-mac': a_best_offline_dictation_apps_for_mac,
  'best-offline-dictation-apps-for-iphone': a_best_offline_dictation_apps_for_iphone,
  'best-offline-dictation-apps-for-android': a_best_offline_dictation_apps_for_android,
  'best-offline-speech-to-text-apps-for-windows': a_best_offline_speech_to_text_apps_for_windows,
  'best-offline-speech-to-text-apps-for-mac': a_best_offline_speech_to_text_apps_for_mac,
  'best-offline-speech-to-text-apps-for-iphone': a_best_offline_speech_to_text_apps_for_iphone,
  'best-free-open-source-local-ai-apps': a_best_free_open_source_local_ai_apps,
  'best-local-ai-apps-for-raspberry-pi': a_best_local_ai_apps_for_raspberry_pi,
  'best-local-ai-apps-for-ipad': a_best_local_ai_apps_for_ipad,
  'best-local-ai-apps-for-linux': a_best_local_ai_apps_for_linux,
  'best-local-ai-roleplay-companion-apps': a_best_local_ai_roleplay_companion_apps,
  'best-local-ai-apps-for-windows': a_best_local_ai_apps_for_windows,
  'best-local-ai-security-camera-apps': a_best_local_ai_security_camera_apps,
  'best-local-voice-cloning-apps': a_best_local_voice_cloning_apps,
  'best-local-video-generation-apps': a_best_local_video_generation_apps,
  'best-local-ai-music-audio-apps': a_best_local_ai_music_audio_apps,
  'best-local-ai-video-editing-apps': a_best_local_ai_video_editing_apps,
  'best-local-ai-writing-apps': a_best_local_ai_writing_apps,
  'best-local-ai-workflow-builders': a_best_local_ai_workflow_builders,
  'best-local-subtitle-dubbing-apps': a_best_local_subtitle_dubbing_apps,
  'best-local-ai-photo-libraries': a_best_local_ai_photo_libraries,
  'best-local-ocr-apps': a_best_local_ocr_apps,
  'best-local-text-to-speech-apps': a_best_local_text_to_speech_apps,
  'best-local-terminal-coding-agents': a_best_local_terminal_coding_agents,
  'best-local-photo-editing-upscaling-apps': a_best_local_photo_editing_upscaling_apps,
  'best-local-image-generation-apps': a_best_local_image_generation_apps,
  'best-local-ai-code-assistants': a_best_local_ai_code_assistants,
  'best-local-computer-use-agents': a_best_local_computer_use_agents,
  'best-local-ai-notes-apps': a_best_local_ai_notes_apps,
  'best-offline-translation-apps': a_best_offline_translation_apps,
  'best-local-ai-agents': a_best_local_ai_agents,
  'best-local-mcp-servers': a_best_local_mcp_servers,
  'best-local-ai-search-apps': a_best_local_ai_search_apps,
  'best-local-ai-chat-apps': a_best_local_ai_chat_apps,
  'best-local-inference-engines': a_best_local_inference_engines,
  'best-local-ai-meeting-notes-apps': a_best_local_ai_meeting_notes_apps,
  'best-local-ai-personal-assistants': a_best_local_ai_personal_assistants,
  'best-offline-dictation-apps': a_best_offline_dictation_apps,
  'local-ai-translation-apps-compared': a_local_ai_translation_apps_compared,
  'local-ai-browser-sidebars-compared': a_local_ai_browser_sidebars_compared,
  'local-ai-chat-with-data-compared': a_local_ai_chat_with_data_compared,
  'local-ai-writing-document-apps-compared': a_local_ai_writing_document_apps_compared,
  'local-ai-camera-smart-home-compared': a_local_ai_camera_smart_home_compared,
  'local-pdf-parsers-compared':                     a_local_pdf_parsers_compared,
  'local-llm-chat-assistants-compared':             a_local_llm_chat_assistants_compared,
  'local-llm-code-development-compared':            a_local_llm_code_development_compared,
  'local-llm-train-operate-compared':               a_local_llm_train_operate_compared,
  'coqui-tts-review':                               a_coqui_tts_review,
  'xtts-v2-review':                                 a_xtts_v2_review,
  'bark-tts-review':                                a_bark_tts_review,
  'styletts-2-review':                             a_styletts_2_review,
  'piper-vs-kokoro-tts':                           a_piper_vs_kokoro_tts,
  'piper-vs-chatterbox-tts':                       a_piper_vs_chatterbox_tts,
  'kokoro-vs-elevenlabs':                          a_kokoro_vs_elevenlabs,
  'chatterbox-vs-elevenlabs':                      a_chatterbox_vs_elevenlabs,
  'best-tts-for-ollama':                           a_best_tts_for_ollama,
  'best-local-tts-raspberry-pi':                   a_best_local_tts_raspberry_pi,
  'best-local-tts-mac':                            a_best_local_tts_mac,
  'best-local-tts-nvidia-gpu':                     a_best_local_tts_nvidia_gpu,
  'llava-review':                                  a_llava_review,
  'ollama-vision-models-review':                   a_ollama_vision_models_review,
  'idefics-review':                                a_idefics_review,
  'mlc-chat-review':                                a_mlc_chat_review,
  'pocketpal-ai-review':                           a_pocketpal_ai_review,
  'private-llm-review':                            a_private_llm_review,
  'google-ai-edge-gallery-review':                 a_google_ai_edge_gallery_review,
  // Off Grid AI review — 2026-09-12
  'off-grid-ai-review':                            a_off_grid_ai_review,
  // Pocket AI - No Internet review — 2026-09-11
  'pocket-ai-review':                              a_pocket_ai_review,
  'paios-review':                                  a_paios_review,
  // Stable Diffusion review — 2026-09-05
  'stable-diffusion-review':                        a_stable_diffusion_review,
  'amd-gaia-review':                                a_amd_gaia_review,
  'foundry-local-review':                            a_foundry_local_review,
  'ollama-review':                                  a_ollama_review,
  'hyperlink-nexa-review':                          a_hyperlink_nexa_review,
  'lm-studio-review':                               a_lm_studio_review,
  'llama-cpp-explained':                           a_llama_cpp_explained,
  'vllm-explained':                                a_vllm_explained,
  'koboldcpp-review':                              a_koboldcpp_review,
  'exllamav2-explained':                           a_exllamav2_explained,
  'mlc-llm-explained':                             a_mlc_llm_explained,
  'localai-explained':                             a_localai_explained,
  'tensorrt-llm-explained':                        a_tensorrt_llm_explained,
  'llamafile-explained':                           a_llamafile_explained,
  'sglang-explained':                              a_sglang_explained,
  'mlx-lm-explained':                              a_mlx_lm_explained,
  'unsloth-review':                                a_unsloth_review,
  'litellm-review':                                a_litellm_review,
  'llama-factory-review':                          a_llama_factory_review,
  'multica-review':                                a_multica_review,
  // Runtimes & Engines — 2026-09-05
  // Windsurf, Sourcegraph Cody, Tabby reviews — 2026-09-05
  'windsurf-review':                               a_windsurf_review,
  'sourcegraph-cody-review':                       a_sourcegraph_cody_review,
  'tabby-review':                                  a_tabby_review,
  // CodeGPT, OpenHands, Cursor (local mode) reviews — 2026-09-05
  'codegpt-review':                                a_codegpt_review,
  'openhands-review':                              a_openhands_review,
  'cursor-local-mode-review':                       a_cursor_local_mode_review,
  // Chapper review — 2026-09-06
  'chapper-review':                                a_chapper_review,
  // ControlNet review — 2026-09-06
  'controlnet-review':                             a_controlnet_review,
  // Maid review — 2026-09-06
  'maid-review':                                   a_maid_review,
  // SwarmUI (formerly StableSwarmUI) review — 2026-09-06
  'stableswarmui-review':                          a_stableswarmui_review,
  // Fooocus review — 2026-09-06
  'fooocus-review':                                a_fooocus_review,
  // InvokeAI review — 2026-09-06
  'invokeai-review':                               a_invokeai_review,
  // AUTOMATIC1111 WebUI review — 2026-09-06
  'automatic1111-review':                          a_automatic1111_review,
  // LLM Farm review — 2026-09-06
  'llm-farm-review':                               a_llm_farm_review,
  // Layla review — 2026-09-06
  'layla-review':                                  a_layla_review,
  'private-mind-review':                           a_private_mind_review,
  'llm-hub-review':                                a_llm_hub_review,
  'lm-playground-review':                          a_lm_playground_review,
  'localmind-review':                              a_localmind_review,
  'tokforge-review':                               a_tokforge_review,
  'local-ai-geetmark-review':                      a_local_ai_geetmark_review,
  'local-ai-mail-review':                         a_local_ai_mail_review,
  'pcai-photo-retouch-review':                    a_pcai_photo_retouch_review,
  'honey-llm-review':                             a_honey_llm_review,
  'secret-ai-review':                             a_secret_ai_review,
  'swerve-ai-review':                             a_swerve_ai_review,
  'friedrichai-review':                            a_friedrichai_review,
  'snug-protocol-review':                          a_snug_protocol_review,
  'spiritbox-ultimate-review':                     a_spiritbox_ultimate_review,
  'oscilla-review':                                a_oscilla_review,
  'tina-review':                                   a_tina_review,
  'return-editor-review':                          a_return_editor_review,
  'mlxhub-review':                                 a_mlxhub_review,
  'local-ai-chat-pocket-review':                   a_local_ai_chat_pocket_review,
  'pixlstash-review':                              a_pixlstash_review,
  'photoprism-review':                             a_photoprism_review,
  'photoview-review':                              a_photoview_review,
  'whisper-notes-review':                          a_whisper_notes_review,
  'aiko-review':                                   a_aiko_review,
  'weesper-transcribe-review':                     a_weesper_transcribe_review,
  'wafflenote-review':                             a_wafflenote_review,
  'thunai-edge-review': a_thunai_edge_review,
  'loyal-ai-review': a_loyal_ai_review,
  'vostlinx-review':                               a_vostlinx_review,
  'outlier-review':                                a_outlier_review,
  'readanydoc-review':                             a_readanydoc_review,
  'chattermate-review':                            a_chattermate_review,
  'pocketbot-review':                              a_pocketbot_review,
  'chocky-review':                                 a_chocky_review,
  'nosignal-ai-review': a_nosignal_ai_review,
  'local-ai-huaxiaoman-review': a_local_ai_huaxiaoman_review,
  'locul-review': a_locul_review,
  'exprism-review': a_exprism_review,
  'vanta-client-review':                           a_vanta_client_review,
  'diffusionbear-review':                          a_diffusionbear_review,
  'amuse-review':                                  a_amuse_review,
  'keeploop-review':                               a_keeploop_review,
  'davinci-resolve-studio-review':                 a_davinci_resolve_studio_review,
  'raycast-review':                                a_raycast_review,
  'enconvo-review':                                a_enconvo_review,
  'kerlig-review':                                 a_kerlig_review,
  'immersive-translate-review':                    a_immersive_translate_review,
  'chatwise-review':                               a_chatwise_review,
  'utsuwa-review':                                 a_utsuwa_review,
  'thunderai-review':                              a_thunderai_review,
  'stability-matrix-review':                       a_stability_matrix_review,
  'guaardvark-review':                             a_guaardvark_review,
  'topaz-photo-review':                            a_topaz_photo_review,
  'upscayl-review':                                a_upscayl_review,
  'topaz-gigapixel-review':                        a_topaz_gigapixel_review,
  'unbagrnd-review':                               a_unbagrnd_review,
  'alh-pro-review':                                a_alh_pro_review,
  'phosphene-review':                              a_phosphene_review,
  'llm-radar-review':                              a_llm_radar_review,
  'docsgpt-review': a_docsgpt_review,
  'notely-voice-review': a_notely_voice_review,
  'voiceink-review': a_voiceink_review,
  'superwhisper-review': a_superwhisper_review,
  'typingmind-review': a_typingmind_review,
  'brainsoup-review': a_brainsoup_review,
  'yap-dictation-review': a_yap_dictation_review,
  'phorminx-review': a_phorminx_review,
  'bloks-review': a_bloks_review,
  'vibe-transcribe-review': a_vibe_transcribe_review,
  'open-wispr-review': a_open_wispr_review,
  'localtext2voice-review': a_localtext2voice_review,
  'dictate-keyboard-review': a_dictate_keyboard_review,
  'speakoflow-review': a_speakoflow_review,
  'futo-voice-input-review': a_futo_voice_input_review,
  'macparakeet-review': a_macparakeet_review,
  'dicta-actnow-review': a_dicta_actnow_review,
  'murmure-review': a_murmure_review,
  'voicetypr-review': a_voicetypr_review,
  'smart-second-brain-review': a_smart_second_brain_review,
  'openchatcut-review': a_openchatcut_review,
  'miosub-review': a_miosub_review,
  'smartsub-review': a_smartsub_review,
  'note-companion-review': a_note_companion_review,
  'appflowy-review': a_appflowy_review,
  'writeopia-review': a_writeopia_review,
  'everywhere-review': a_everywhere_review,
  'notegen-review': a_notegen_review,
  'airunner-review': a_airunner_review,
  'orcah-studio-review': a_orcah_studio_review,
  'affine-review': a_affine_review,
  'grist-review': a_grist_review,
  'silverbullet-review': a_silverbullet_review,
  'netron-review': a_netron_review,
  'turnstone-review': a_turnstone_review,
  'lekh-ai-review': a_lekh_ai_review,
  'colloqio-review': a_colloqio_review,
  'local-by-base-compute-review': a_local_by_base_compute_review,
  'apfel-review': a_apfel_review,
  'docmost-review': a_docmost_review,
  'localsr-review': a_localsr_review,
  'mercury-cli-review': a_mercury_cli_review,
  'localbrief-review': a_localbrief_review,
  'vegaflow-review': a_vegaflow_review,
  'localdive-review': a_localdive_review,
  'dux-review': a_dux_review,
  'media-search-review': a_media_search_review,
  'arden-review': a_arden_review,
  'openflowkit-review': a_openflowkit_review,
  'kiln-review': a_kiln_review,
  'pygpt-review': a_pygpt_review,
  'qownnotes-review': a_qownnotes_review,
  'kelivo-review': a_kelivo_review,
  'applio-review': a_applio_review,
  'chainner-review': a_chainner_review,
  'topaz-video-review': a_topaz_video_review,
  '5ire-review': a_5ire_review,
  'selene-review': a_selene_review,
  'short-video-factory-review': a_short_video_factory_review,
  'kangaroo-review': a_kangaroo_review,
  'codepilot-review': a_codepilot_review,
  'row-bot-review': a_row_bot_review,
  'chat2db-review': a_chat2db_review,
  'pinokio-review': a_pinokio_review,
  'deepchat-review': a_deepchat_review,
  'open-notebook-review': a_open_notebook_review,
  'kotaemon-review': a_kotaemon_review,
  'videolingo-review': a_videolingo_review,
  'witsy-review': a_witsy_review,
  'aloe-scribe-review': a_aloe_scribe_review,
  'openscribe-review': a_openscribe_review,
  'note67-review': a_note67_review,
  'synfu-review': a_synfu_review,
  'voicely-review': a_voicely_review,
  'vow-ask-your-files-review': a_vow_ask_your_files_review,
  'indie-ingenuity-compass-review': a_indie_ingenuity_compass_review,
  'onetrainer-review': a_onetrainer_review,
  'pr-agent-review': a_pr_agent_review,
  'openqodex-review': a_openqodex_review,
  'fabric-review': a_fabric_review,
  'bolt-diy-review': a_bolt_diy_review,
  'librephotos-review': a_librephotos_review,
  'pictaria-server-review': a_pictaria_server_review,
  'frigate-review': a_frigate_review,
  'gpt-researcher-review': a_gpt_researcher_review,
  'fish-speech-review': a_fish_speech_review,
  'mtplx-review':                              a_mtplx_review,
  'amical-review':                                 a_amical_review,
  'argos-translate-review':                        a_argos_translate_review,
  'linguister-review':                             a_linguister_review,
  'dayflow-review':                                a_dayflow_review,
  'ai-notebook-review':                            a_ai_notebook_review,
  'univocal-review':                               a_univocal_review,
  'openmausbot-review':                            a_openmausbot_review,
  'stirling-pdf-review':                           a_stirling_pdf_review,
  'stratosort-review':                             a_stratosort_review,
  'sprich-review':                                 a_sprich_review,
  'weesper-neon-flow-review':                      a_weesper_neon_flow_review,
  'whispy-review':                                 a_whispy_review,
  'pixafind-review':                               a_pixafind_review,
  'refto-review': a_refto_review,
  'rin-chat-review':                               a_rin_chat_review,
  'sablate-review':                                a_sablate_review,
  'cocoindex-review':                              a_cocoindex_review,
  'opendataloader-pdf-review':                     a_opendataloader_pdf_review,
  'docling-review':                                a_docling_review,
  'marker-review':                                 a_marker_review,
  'nutrient-review':                               a_nutrient_review,
  'mineru-review':                                 a_mineru_review,
  'unstructured-review':                           a_unstructured_review,
  'transcriptionsuite-review':                     a_transcriptionsuite_review,
  'parrot-review':                                 a_parrot_review,
  'hiwaifu-review':                                a_hiwaifu_review,
  'memoryai-review':                               a_memoryai_review,
  'perfect-memory-review':                         a_perfect_memory_review,
  'meetini-review':                                a_meetini_review,
  'on-device-ai-translator-review':                a_on_device_ai_translator_review,
  'llamatik-review':                               a_llamatik_review,
  'castmates-review':                              a_castmates_review,
  'pajdo-review':                                  a_pajdo_review,
  'tecadrisebot-review':                           a_tecadrisebot_review,
  'immich-review':                                 a_immich_review,
  'evershelf-review':                              a_evershelf_review,
  'facet-review':                                  a_facet_review,
  'excire-foto-review':                            a_excire_foto_review,
  'mylio-photos-review':                           a_mylio_photos_review,
  'acdsee-photo-studio-ultimate-review':           a_acdsee_photo_studio_ultimate_review,
  'photomator-review':                             a_photomator_review,
  'luminar-neo-review':                            a_luminar_neo_review,
  'aftershoot-review':                             a_aftershoot_review,
  'pixelmator-pro-review':                         a_pixelmator_pro_review,
  'on1-photo-raw-review':                          a_on1_photo_raw_review,
  'tonfotos-review':                               a_tonfotos_review,
  'ai-file-sorter-review':                         a_ai_file_sorter_review,
  'home-gallery-review':                           a_home_gallery_review,
  'frankly-ai-review':                             a_frankly_ai_review,
  'haplo-ai-review':                              a_haplo_ai_review,
  'surfsense-review':                              a_surfsense_review,
  'strata-review':                                 a_strata_review,
  'basalt-review': a_basalt_review,
  'splash-review': a_splash_review,
  'coil-review':                                   a_coil_review,
  'phone-harness-review':                          a_phone_harness_review,
  'kruvo-review':                                  a_kruvo_review,
  'localghost-review':                             a_localghost_review,
  'llm-studio-go-review':                          a_llm_studio_go_review,
  'openclient-review':                             a_openclient_review,
  'zero1llm-review':                               a_zero1llm_review,
  'speechbrain-review':                            a_speechbrain_review,
  'localmcp-review':                               a_localmcp_review,
  'libredb-studio-review':                         a_libredb_studio_review,
  'openrag-review':                                a_openrag_review,
  'arynwood-mcp-review':                           a_arynwood_mcp_review,
  'localmindai-review':                            a_localmindai_review,
  'murmur-review':                                 a_murmur_review,
  'fullmoon-review':                               a_fullmoon_review,
  'reins-review':                                  a_reins_review,
  'conduit-review':                                a_conduit_review,
  'phantasm-review':                               a_phantasm_review,
  'openvoiceos-review':                            a_openvoiceos_review,
  'hillnote-review':                               a_hillnote_review,
  'trilium-notes-review':                          a_trilium_notes_review,
  'ramen-review':                                  a_ramen_review,
  'llm-vision-review':                             a_llm_vision_review,
  'picoclaw-review':                               a_picoclaw_review,
  'scrypted-review':                               a_scrypted_review,
  'screenpipe-review':                             a_screenpipe_review,
  'dyad-review':                                   a_dyad_review,
  'genoffice-review':                              a_genoffice_review,
  'modly-review':                                  a_modly_review,
  'open-generative-ai-review':                     a_open_generative_ai_review,
  'labelme-review':                                a_labelme_review,
  'openwork-review':                               a_openwork_review,
  'airi-review':                                   a_airi_review,
  'inbox-zero-review':                             a_inbox_zero_review,
  'inboxly-review':                                a_inboxly_review,
  'browser-use-review':                            a_browser_use_review,
  'nanobrowser-review':                            a_nanobrowser_review,
  'pagegrok-review': a_pagegrok_review,
  'cc-switch-review':                              a_cc_switch_review,
  'ultimate-vocal-remover-review':                 a_ultimate_vocal_remover_review,
  'skales-review':                                 a_skales_review,
  'halo-review':                                   a_halo_review,
  'yovoice-review':                                a_yovoice_review,
  'voicestudio-review':                            a_voicestudio_review,
  'open-science-desktop-review':                   a_open_science_desktop_review,
  'cozyclay-review':                              a_cozyclay_review,
  'papersgpt-review':                             a_papersgpt_review,
  'solomd-review':                                a_solomd_review,
  'nativ-review':                                 a_nativ_review,
  'newelle-review':                               a_newelle_review,
  'oleafly-review':                               a_oleafly_review,
  'rescript-review':                              a_rescript_review,
  'minutes-review':                               a_minutes_review,
  'doodlenote-review':                            a_doodlenote_review,
  'sokuji-review':                                a_sokuji_review,
  'aqbot-review':                                 a_aqbot_review,
  'lyonesse-review':                               a_lyonesse_review,
  'open-llm-vtuber-review':                        a_open_llm_vtuber_review,
  'presenton-review':                              a_presenton_review,
  'buzz-captions-review':                          a_buzz_captions_review,
  'logseq-review':                                 a_logseq_review,
  'anarlog-review':                                a_anarlog_review,
  'searxng-review':                                a_searxng_review,
  'linkwarden-review':                             a_linkwarden_review,
  'kuku-review':                                   a_kuku_review,
  'feeds-fun-review':                              a_feeds_fun_review,
  'handy-review':                                  a_handy_review,
  'fluidvoice-review':                             a_fluidvoice_review,
  'openwhispr-review':                             a_openwhispr_review,
  'voicebox-review':                               a_voicebox_review,
  'krita-ai-diffusion-review':                     a_krita_ai_diffusion_review,
  'tolaria-review':                                a_tolaria_review,
  'subtitle-edit-review':                          a_subtitle_edit_review,
  'tero-subtitler-review':                         a_tero_subtitler_review,
  'home-assistant-assist-review':                  a_home_assistant_assist_review,
  'home-generative-agent-review':                  a_home_generative_agent_review,
  'ente-photos-review':                            a_ente_photos_review,
  'local-operator-review':                         a_local_operator_review,
  'nekoni-review':                                 a_nekoni_review,
  'iimagine-desktop-review':                       a_iimagine_desktop_review,
  'zeno-review':                                   a_zeno_review,
  'asiden-review':                                 a_asiden_review,
  'ensu-review':                                   a_ensu_review,
  'kernelai-review':                               a_kernelai_review,
  'llama-app-review':                              a_llama_app_review,
  'on-device-llm-review':                          a_on_device_llm_review,
  'caelum-review':                                 a_caelum_review,
  'chaterminal-review':                            a_chaterminal_review,
  'lm-mini-review':                                a_lm_mini_review,
  'compass-local-ai-review':                       a_compass_local_ai_review,
  'cloak-local-ai-review':                         a_cloak_local_ai_review,
  'greencube-review':                              a_greencube_review,
  'kai-9000-review':                               a_kai_9000_review,
  'laria-review':                                  a_laria_review,
  'compactifai-app-review':                        a_compactifai_app_review,
  'blorple-review':                                a_blorple_review,
  'obscurify-review':                              a_obscurify_review,
  'genva-review':                                  a_genva_review,
  'anyllm-review':                                 a_anyllm_review,
  'ollama-local-ai-review':                        a_ollama_local_ai_review,
  // ComfyUI review — 2026-09-06
  'comfyui-review':                                a_comfyui_review,
  // RikkaHub review — 2026-09-06
  'rikkahub-review':                               a_rikkahub_review,
  // AnythingLLM Mobile review — 2026-09-06
  'anythingllm-mobile-review':                      a_anythingllm_mobile_review,
  'anythingllm-review':                             a_anythingllm_review,
  // Twinny, Aider, shell-gpt reviews — 2026-09-06
  'twinny-review':                                  a_twinny_review,
  'aider-review':                                   a_aider_review,
  // OpenCode review — 2026-09-12
  'opencode-review':                                a_opencode_review,
  'shell-gpt-review':                               a_shell_gpt_review,
  // aichat, tgpt, Blackbox AI CLI, PrivateGPT reviews — 2026-09-06
  'aichat-review':                                  a_aichat_review,
  'tgpt-review':                                    a_tgpt_review,
  'blackbox-ai-cli-review':                         a_blackbox_ai_cli_review,
  'privategpt-review':                              a_privategpt_review,
  // SuperAGI review (agent frameworks series, 8/14) — 2026-09-07
  'superagi-review':                                a_superagi_review,
  // ToolNeuron review — 2026-09-12
  'toolneuron-review':                              a_toolneuron_review,
  'localai-apexcreator-review':                      a_localai_apexcreator_review,
  // DiffusionBee review — 2026-09-12
  'diffusionbee-review':                            a_diffusionbee_review,
  'easy-diffusion-review':                         a_easy_diffusion_review,
  // MacWhisper review — 2026-09-12
  'macwhisper-review':                              a_macwhisper_review,
  // AquaVoice review — 2026-10-03
  'aquavoice-review':                               a_aquavoice_review,
  // Solair AI review — 2026-09-12
  'solair-ai-review':                               a_solair_ai_review,
  // Kilo Code review — 2026-09-12
  'kilo-code-review':                               a_kilo_code_review,
  // Agnai, MetaGPT, RisuAI single-subject reviews — 2026-09-12
  'agnai-review':                                   a_agnai_review,
  'metagpt-review':                                 a_metagpt_review,
  'risuai-review':                                  a_risuai_review,
  'rakugo-review':                                  a_rakugo_review,
  'zed-review':                                      a_zed_review,
  'github-copilot-cli-review':                       a_github_copilot_cli_review,
  'copilot-for-obsidian-review':                      a_copilot_for_obsidian_review,
  'nvidia-g-assist-review':                           a_nvidia_g_assist_review,
  'gpustack-review':                                  a_gpustack_review,
  'bmo-chatbot-review':                                a_bmo_chatbot_review,
  'text-generator-review':                             a_text_generator_review,
  'odysseus-review':                                  a_odysseus_review,
  'phoneclaw-review':                                 a_phoneclaw_review,
  'ypipe-review':                                      a_ypipe_review,
  'logseq-copilot-review':                            a_logseq_copilot_review,
  'joplin-ai-agent-review':                           a_joplin_ai_agent_review,
  'smart-connections-review':                         a_smart_connections_review,
  'siyuan-review':                                     a_siyuan_review,
  'milvus-review':                                     a_milvus_review,
  'langchain-chatchat-review':                         a_langchain_chatchat_review,
  'langfuse-review':                                   a_langfuse_review,
  'qdrant-review':                                     a_qdrant_review,
  'meetily-review':                                    a_meetily_review,
  'cognee-review':                                     a_cognee_review,
  'chroma-review':                                     a_chroma_review,
  'karakeep-review':                                   a_karakeep_review,
  'omlx-review':                                        a_omlx_review,
  'weaviate-review':                                    a_weaviate_review,
  'self-hosted-ai-starter-kit-review':                  a_self_hosted_ai_starter_kit_review,
  'stable-diffusion-forge-review':                      a_stable_diffusion_forge_review,
  'openllm-review':                                     a_openllm_review,
  'blinko-review':                                      a_blinko_review,
  'local-deep-research-review':                         a_local_deep_research_review,
  'aiclient2api-review':                                a_aiclient2api_review,
  'dynamo-review':                                      a_dynamo_review,
  'lmdeploy-review':                                    a_lmdeploy_review,
  'agentic-inbox-review':                               a_agentic_inbox_review,
  'plano-review':                                        a_plano_review,
  'turbo-fieldfare-review':                              a_turbo_fieldfare_review,
  'clawrouter-review':                                   a_clawrouter_review,
  'dreamserver-review':                                  a_dreamserver_review,
  'intentkit-review':                                    a_intentkit_review,
  'funclip-review':                                      a_funclip_review,
  'mission-control-review':                              a_mission_control_review,
  'kserve-review':                                       a_kserve_review,
  'baserow-review':                                      a_baserow_review,
  'firecrawl-review':                                    a_firecrawl_review,
  'xberg-review':                                        a_xberg_review,
  'shimmy-review':                                       a_shimmy_review,
  'longmemory-review':                                   a_longmemory_review,
  'lorax-review':                                        a_lorax_review,
  'rapid-mlx-review':                                    a_rapid_mlx_review,
  'farfalle-review':                                     a_farfalle_review,
  'surf-review':                                         a_surf_review,
  'claude-code-local-review':                            a_claude_code_local_review,
  'sidekick-review':                                     a_sidekick_review,
  'lastbrowser-review':                                  a_lastbrowser_review,
  'browseros-review':                                    a_browseros_review,
  'lucebox-review':                                      a_lucebox_review,
  'little-coder-review':                                 a_little_coder_review,
  'translate-books-with-llms-review':                    a_translate_books_with_llms_review,
  'openai-edge-tts-review':                              a_openai_edge_tts_review,
  'ollitert-review':                                     a_ollitert_review,
  'parlor-review':                                       a_parlor_review,
  'izwi-review':                                         a_izwi_review,
  'vllm-mlx-review':                                     a_vllm_mlx_review,
  'mlx-audio-review':                                    a_mlx_audio_review,
  'mlxcel-review':                                       a_mlxcel_review,
  'mlx-serve-review':                                    a_mlx_serve_review,
  'willow-inference-server-review':                      a_willow_inference_server_review,
  'web-search-mcp-review':                               a_web_search_mcp_review,
  'candle-vllm-review':                                  a_candle_vllm_review,
  'swiftlm-review':                                      a_swiftlm_review,
  'radiant-canvas':                                      a_radiant_canvas,
  'ai-cutoutwerk-review':                                a_ai_cutoutwerk_review,
  'openmontage-review':                                  a_openmontage_review,
  'ecc-review':                                          a_ecc_review,
  'memex-review':                                        a_memex_review,
  'fablecut-review':                                     a_fablecut_review,
  'openshorts-review':                                   a_openshorts_review,
  'lexora-review':                                       a_lexora_review,
  'alpaca-review':                                       a_alpaca_review,
  'kition-review':                                       a_kition_review,
  'pooled-review':                                       a_pooled_review,
  'askimo-review':                                       a_askimo_review,
  'myagents-review':                                     a_myagents_review,
  'libretranslate-review':                               a_libretranslate_review,
  'gamestringer-review':                                 a_gamestringer_review,
  'humla-review':                                        a_humla_review,
  'llmfit-review':                                       a_llmfit_review,
  'orca-review':                                         a_orca_review,
  'valo-review':                                         a_valo_review,
  'webbrain-review':                                     a_webbrain_review,
  'nativemind-review':                                   a_nativemind_review,
  'audiosmith-review':                                   a_audiosmith_review,
  'atomic-review':                                       a_atomic_review,
  'reactive-resume-review':                              a_reactive_resume_review,
  't3-code-review':                                      a_t3_code_review,
  'paperclip-review':                                    a_paperclip_review,
  'next-ai-draw-io-review':                              a_next_ai_draw_io_review,
  'oriveo-review':                                       a_oriveo_review,
  'open-paper-review':                                   a_open_paper_review,
  'sentient-os-review':                                  a_sentient_os_review,
  'remynd-review':                                       a_remynd_review,
  'rowboat-review':                                      a_rowboat_review,
  'pyvideotrans-review':                                 a_pyvideotrans_review,
  'snapotter-review': a_snapotter_review,
  'wake-review': a_wake_review,
  'holaos-review': a_holaos_review,
  'terax-review': a_terax_review,
  'wren-ai-review': a_wren_ai_review,
  'bambooai-review': a_bambooai_review,
  'aipoch-open-science-review': a_aipoch_open_science_review,
  'munder-difflin-review': a_munder_difflin_review,
  'photonix-review': a_photonix_review,
  'subwave-review': a_subwave_review,
  'penecho-review': a_penecho_review,
  'meme-search-review': a_meme_search_review,
  'lingarr-review': a_lingarr_review,
  'weknora-review': a_weknora_review,
  'nocobase-review': a_nocobase_review,
  'budibase-review': a_budibase_review,
  'tooljet-review': a_tooljet_review,
  'kady-review': a_kady_review,
  'activepieces-review': a_activepieces_review,
  'unstract-review': a_unstract_review,
  'pipeshub-review': a_pipeshub_review,
  'pandawiki-review': a_pandawiki_review,
  'notediscovery-review': a_notediscovery_review,
  'brave-leo-review': a_brave_leo_review,
  'qwenpaw-review': a_qwenpaw_review,
  'lobsterai-review': a_lobsterai_review,
  'docspell-review': a_docspell_review,
  'taxhacker-review': a_taxhacker_review,
  'morphic-review': a_morphic_review,
  'cindy-review': a_cindy_review,
  'openagent-review': a_openagent_review,
  'moltis-review': a_moltis_review,
  'deeix-chat-review': a_deeix_chat_review,
  'octop-review': a_octop_review,
  'bitterbot-review': a_bitterbot_review,
  'zeroclaw-review': a_zeroclaw_review,
  'olares-review': a_olares_review,
  'onlyoffice-docs-review': a_onlyoffice_docs_review,
  'agenvoy-review': a_agenvoy_review,
  'laya-review': a_laya_review,
  'super-agent-party-review': a_super_agent_party_review,
  'trailsnap-review': a_trailsnap_review,
  'nocodb-review': a_nocodb_review,
  'typebot-review': a_typebot_review,
  'tabpilot-review': a_tabpilot_review,
  'opcode-review': a_opcode_review,
  'emdash-review': a_emdash_review,
  'sim-review': a_sim_review,
  'chatwoot-review': a_chatwoot_review,
  'fastgpt-review': a_fastgpt_review,
  'langbot-review': a_langbot_review,
  'libre-webui-review': a_libre_webui_review,
  'label-studio-review': a_label_studio_review,
  'browser-mcp-review': a_browser_mcp_review,
  'lollms-webui-review': a_lollms_webui_review,
  'cloud-cli-review': a_cloud_cli_review,
  'codeg-review': a_codeg_review,
  '1panel-review': a_1panel_review,
  'repomix-review': a_repomix_review,
  'atlas-review': a_atlas_review,
  'pi-desktop-review': a_pi_desktop_review,
  'cvat-review': a_cvat_review,
  'fiftyone-review': a_fiftyone_review,
  'claude-mem-review': a_claude_mem_review,
  'trendradar-review': a_trendradar_review,
  'h2o-llm-studio-review': a_h2o_llm_studio_review,
  'agenta-review': a_agenta_review,
  'apache-maka-review': a_apache_maka_review,
  'claude-devtools-review': a_claude_devtools_review,
  'openbitfun-review': a_openbitfun_review,
  'vibe-research-review': a_vibe_research_review,
  'chainforge-review': a_chainforge_review,
  'lithe-review': a_lithe_review,
  'usertour-review': a_usertour_review,
  'claude-real-video-review': a_claude_real_video_review,
  'memmy-agent-review': a_memmy_agent_review,
  'mindfs-review': a_mindfs_review,
  'openadapt-review': a_openadapt_review,
  'inkeep-agents-review': a_inkeep_agents_review,
  'specstory-review': a_specstory_review,
  'hexabot-review': a_hexabot_review,
  'synaplan-review': a_synaplan_review,
  'frontman-review': a_frontman_review,
  'sleap-review': a_sleap_review,
  'kibitz-review': a_kibitz_review,
  'rssbox-review': a_rssbox_review,
  'avibe-review': a_avibe_review,
  'dagu-review': a_dagu_review,
  'compunity-review': a_compunity_review,
  'dictaflow-review': a_dictaflow_review,
  'heynixi-review': a_heynixi_review,
  'ghosty-notes-review': a_ghosty_notes_review,
  'voik-review': a_voik_review,
  'prokoll-review': a_prokoll_review,
  'respectaso-review': a_respectaso_review,
  'akatheon-review': a_akatheon_review,
  'timesheetme-review': a_timesheetme_review,
  'caretaky-review': a_caretaky_review,
  'tabroost-review': a_tabroost_review,
  'dognugget-review': a_dognugget_review,
  'cedesk-review': a_cedesk_review,
  'martinloop-review': a_martinloop_review,
  'vigil-soc-review': a_vigil_soc_review,
  'ilastik-review': a_ilastik_review,
  'lightning-pose-review': a_lightning_pose_review,
  'seekerclaw-review': a_seekerclaw_review,
  'devo-review': a_devo_review,
  'olla-review': a_olla_review,
  'tiledesk-review': a_tiledesk_review,
  'bankmcp-review': a_bankmcp_review,
  'audiototext-review': a_audiototext_review,
  'my-virtual-office-review': a_my_virtual_office_review,
  'stella-review': a_stella_review,
  'llmkube-review': a_llmkube_review,
  'sdmetrics-review': a_sdmetrics_review,
  'mattermost-agents-review': a_mattermost_agents_review,
  'orbi-review': a_orbi_review,
  'starcat-review': a_starcat_review,
  'claude-command-center-review': a_claude_command_center_review,
  'inference-gateway-review': a_inference_gateway_review,
  'appfl-review': a_appfl_review,
  'forge-orchestrator-review': a_forge_orchestrator_review,
  'taskuary-review': a_taskuary_review,
  'jenny-review': a_jenny_review,
  'swarm-workspace-manager-review': a_swarm_workspace_manager_review,
  'nextcloud-assistant-review': a_nextcloud_assistant_review,
  'writher-review': a_writher_review,
  'fed-biomed-review': a_fed_biomed_review,
  'front-porch-ai-review': a_front_porch_ai_review,
  'doc-haus-review': a_doc_haus_review,
  'total-agent-memory-review': a_total_agent_memory_review,
  'paperwise-review': a_paperwise_review,
  'taskyon-review': a_taskyon_review,
  'capka-review': a_capka_review,
  'eidon-ai-review': a_eidon_ai_review,
  'pretype-review': a_pretype_review,
  'lunargate-review': a_lunargate_review,
  'whisperstream-review': a_whisperstream_review,
  'transcribe-offline-review': a_transcribe_offline_review,
  'open-assistant-review': a_open_assistant_review,
  'llm-router-review': a_llm_router_review,
  'remembra-review': a_remembra_review,
  'voxkey-review': a_voxkey_review,
  'pathrule-review': a_pathrule_review,
  'audiobud-review': a_audiobud_review,
  'captain-memo-review': a_captain_memo_review,
  'napari-chat-assistant-review': a_napari_chat_assistant_review,
  'palace-review': a_palace_review,
  'personalclaw-review': a_personalclaw_review,
  'diariz-review': a_diariz_review,
  'nox-review': a_nox_review,
  'aiursoft-ollama-gateway-review': a_aiursoft_ollama_gateway_review,
  'nobodywho-chat-review': a_nobodywho_chat_review,
  'llm-fw-review': a_llm_fw_review,
  'qube-review': a_qube_review,
  'holdspeak-review': a_holdspeak_review,
  'marbor-review': a_marbor_review,
  'next-wiki-review': a_next_wiki_review,
  'remiai-review': a_remiai_review,
  'talk-dat-review': a_talk_dat_review,
  'zettabrain-rag-review': a_zettabrain_rag_review,
  'chatz-review': a_chatz_review,
  'void-review': a_void_review,
  'tandem-browser-review': a_tandem_browser_review,
  'flymd-review': a_flymd_review,
  'cellpose-review': a_cellpose_review,
  'torrix-review': a_torrix_review,
  'avclabs-photo-enhancer-review': a_avclabs_photo_enhancer_review,
  'blue-iris-review': a_blue_iris_review,
  'dictivo-review': a_dictivo_review,
  'digikam-review': a_digikam_review,
  'izotope-nectar-review': a_izotope_nectar_review,
  'izotope-neoverb-review': a_izotope_neoverb_review,
  'izotope-ozone-review': a_izotope_ozone_review,
  'izotope-rx-review': a_izotope_rx_review,
  'gptlocalhost-review': a_gptlocalhost_review,
  'hovor-review': a_hovor_review,
  'memo-ai-review': a_memo_ai_review,
  'octipus-review': a_octipus_review,
  'omit-redact-review': a_omit_redact_review,
  'private-ai-models-review': a_private_ai_models_review,
  'photolife-review': a_photolife_review,
  'radiant-photo-review': a_radiant_photo_review,
  'sandbook-review': a_sandbook_review,
  'scrieb-review': a_scrieb_review,
  'sonible-pure-level-review': a_sonible_pure_level_review,
  'sonible-pure-unmask-review': a_sonible_pure_unmask_review,
  'sonible-smartchain-review': a_sonible_smartchain_review,
  'sonible-smarteq-review': a_sonible_smarteq_review,
  'speakup-review': a_speakup_review,
  'speechpulse-review': a_speechpulse_review,
  'videoproc-converter-ai-review': a_videoproc_converter_ai_review,
  'voibe-review': a_voibe_review,
  'whisper-mate-review': a_whisper_mate_review,
  'whisperian-review': a_whisperian_review,
  'tts-webui-review': a_tts_webui_review,
  'usecomputer-review': a_usecomputer_review,
  'dictus-desktop-review': a_dictus_desktop_review,
  'aiden-review': a_aiden_review,
  'riffado-review': a_riffado_review,
  'ownpilot-review': a_ownpilot_review,
  'new-api-review': a_new_api_review,
  'hindsight-review': a_hindsight_review,
  'kestra-review': a_kestra_review,
  'nanoclaw-review': a_nanoclaw_review,
  'vibe-trading-review': a_vibe_trading_review,
  'daily-stock-analysis-review': a_daily_stock_analysis_review,
  'moneyprinterturbo-review': a_moneyprinterturbo_review,
  'deeptutor-review': a_deeptutor_review,
  'ocrmypdf-review': a_ocrmypdf_review,
  'openmaic-review': a_openmaic_review,
  'open-design-review': a_open_design_review,
  'opencodereview-review': a_opencodereview_review,
  'oh-my-pi-review': a_oh_my_pi_review,
  'aionui-review': a_aionui_review,
  'prefy-review': a_prefy_review,
  'tradingagents-review': a_tradingagents_review,
  'headroom-review': a_headroom_review,
  'graphify-review': a_graphify_review,
  'eigent-review': a_eigent_review,
  'mlflow-review': a_mlflow_review,
  'promptfoo-review': a_promptfoo_review,
  'opik-review': a_opik_review,
  'windmill-review': a_windmill_review,
  'codewhale-review': a_codewhale_review,
  'concat-review': a_concat_review,
  'maxun-review': a_maxun_review,
  'hyperframes-review': a_hyperframes_review,
  'shotcut-review': a_shotcut_review,
  'rembg-review': a_rembg_review,
  'whisperx-review': a_whisperx_review,
  'ebook2audiobook-review': a_ebook2audiobook_review,
  'hyprwhspr-review': a_hyprwhspr_review,
  'vocalinux-review': a_vocalinux_review,
  'muesli-review': a_muesli_review,
  'cotabby-review': a_cotabby_review,
  'code-review-graph-review': a_code_review_graph_review,
  'kodus-review': a_kodus_review,
  'obot-review': a_obot_review,
  'qmd-review': a_qmd_review,
  'openchamber-review': a_openchamber_review,
  'papra-review': a_papra_review,
  'basic-memory-review': a_basic_memory_review,
  'zoneminder-review': a_zoneminder_review,
  'viseron-review': a_viseron_review,
  'openscreen-review': a_openscreen_review,
  'the-anime-scripter-review': a_the_anime_scripter_review,
  'text-grab-review': a_text_grab_review,
  'koharu-review': a_koharu_review,
  'read-frog-review': a_read_frog_review,
  'esearch-review': a_esearch_review,
  'pictopy-review': a_pictopy_review,
  'local-lens-review': a_local_lens_review,
  'calibraw-review': a_calibraw_review,
  'stranslate-review': a_stranslate_review,
  'snow-shot-review': a_snow_shot_review,
  'pdf-craft-review': a_pdf_craft_review,
  'translate-it-review': a_translate_it_review,
  'gptme-review': a_gptme_review,
  'hollama-review': a_hollama_review,
  'memanto-review': a_memanto_review,
  'erudi-review': a_erudi_review,
  'audioscript-review': a_audioscript_review,
  'delive-review': a_delive_review,
  'mediachef-review': a_mediachef_review,
  'whispaste-review': a_whispaste_review,
  'transub-review': a_transub_review,
  'tomoru-review': a_tomoru_review,
  'rollfilm-review': a_rollfilm_review,
  'baocut-review': a_baocut_review,
  'commonplace-review': a_commonplace_review,
  'lumina-review': a_lumina_review,
  'agentgateway-review': a_agentgateway_review,
  'llm-d-review': a_llm_d_review,
  'mcphub-review': a_mcphub_review,
  'toolhive-review': a_toolhive_review,
  'markra-review': a_markra_review,
  'nowen-note-review': a_nowen_note_review,
  'holmesgpt-review': a_holmesgpt_review,
  'eca-review': a_eca_review,
  'ralph-tui-review': a_ralph_tui_review,
  'roborev-review': a_roborev_review,
  'devoxxgenie-review': a_devoxxgenie_review,
  'codanna-review': a_codanna_review,
  'sourcebot-review': a_sourcebot_review,
  'ramalama-review': a_ramalama_review,
  'rapidocr-review': a_rapidocr_review,
  'rembrandt-review': a_rembrandt_review,
  'nextgenup-review': a_nextgenup_review,
  'remiqora-review': a_remiqora_review,
  'neural-amp-modeler-review': a_neural_amp_modeler_review,
  'aurora-sre-review': a_aurora_sre_review,
  'blurt-review': a_blurt_review,
  'chordvox-review': a_chordvox_review,
  'grimoire-review': a_grimoire_review,
  'higress-review': a_higress_review,
  'lexicon-review': a_lexicon_review,
  'marimo-review': a_marimo_review,
  'mirobody-review': a_mirobody_review,
  'oh-my-ppt-review': a_oh_my_ppt_review,
  'ollaya-review': a_ollaya_review,
  'openasr-review': a_openasr_review,
  'openresearch-review': a_openresearch_review,
  'orange-data-mining-review': a_orange_data_mining_review,
  'peekaboo-review': a_peekaboo_review,
  'rag-assistant-for-zotero-review': a_rag_assistant_for_zotero_review,
  'ranuts-document-review': a_ranuts_document_review,
  'talkify-review': a_talkify_review,
  'tensorsharp-review': a_tensorsharp_review,
  'vocamac-review': a_vocamac_review,
  'xerj-review': a_xerj_review,
  'paperless-ngx-review': a_paperless_ngx_review,
  'paddleocr-review': a_paddleocr_review,
  'pdfmathtranslate-review': a_pdfmathtranslate_review,
  'skyvern-review': a_skyvern_review,
  'pi-coding-agent-review': a_pi_coding_agent_review,
  'deerflow-review': a_deerflow_review,
  'crush-review': a_crush_review,
  'agenticseek-review': a_agenticseek_review,
  'astrbot-review': a_astrbot_review,
  'cowagent-review': a_cowagent_review,
  'lunatranslator-review': a_lunatranslator_review,
  'easydict-review': a_easydict_review,
  'darktable-review': a_darktable_review,
  'rapidraw-review': a_rapidraw_review,
  'vidbee-review': a_vidbee_review,
  'kiss-translator-review': a_kiss_translator_review,
  'agentmemory-review': a_agentmemory_review,
  'agno-review': a_agno_review,
  'archon-review': a_archon_review,
  'autoclip-review': a_autoclip_review,
  'axolotl-review': a_axolotl_review,
  'bisheng-review': a_bisheng_review,
  'cactus-review': a_cactus_review,
  'codecompanion-nvim-review': a_codecompanion_nvim_review,
  'codex-cli-review': a_codex_cli_review,
  'crawl4ai-review': a_crawl4ai_review,
  'cua-review': a_cua_review,
  'db-gpt-review': a_db_gpt_review,
  'funasr-review': a_funasr_review,
  'garak-review': a_garak_review,
  'hermes-desktop-review': a_hermes_desktop_review,
  'jcode-review': a_jcode_review,
  'kdenlive-review': a_kdenlive_review,
  'llama-swap-review': a_llama_swap_review,
  'magnitude-review': a_magnitude_review,
  'masscode-review': a_masscode_review,
  'mastra-review': a_mastra_review,
  'mem0-review': a_mem0_review,
  'memos-review': a_memos_review,
  'memu-review': a_memu_review,
  'opengym-review': a_opengym_review,
  'openviking-review': a_openviking_review,
  'phoenix-review': a_phoenix_review,
  'ruoyi-ai-review': a_ruoyi_ai_review,
  'semantica-review': a_semantica_review,
  'sqlbot-review': a_sqlbot_review,
  'webllm-review': a_webllm_review,
  'bifrost-review': a_bifrost_review,
  'code-graph-rag-review': a_code_graph_rag_review,
  'codeburn-review': a_codeburn_review,
  'cog-review': a_cog_review,
  'digup-review': a_digup_review,
  'engram-review': a_engram_review,
  'falkordb-review': a_falkordb_review,
  'geniex-review': a_geniex_review,
  'genkit-review': a_genkit_review,
  'hex-review': a_hex_review,
  'linger-review': a_linger_review,
  'litert-lm-review': a_litert_lm_review,
  'litgpt-review': a_litgpt_review,
  'ludwig-review': a_ludwig_review,
  'manifest-llm-gateway-review': a_manifest_llm_gateway_review,
  'nullclaw-review': a_nullclaw_review,
  'opencompass-review': a_opencompass_review,
  'openmed-review': a_openmed_review,
  'openvino-review': a_openvino_review,
  'orkas-review': a_orkas_review,
  'vespa-review': a_vespa_review,
  'vllm-semantic-router-review': a_vllm_semantic_router_review,
  'yogurt-review': a_yogurt_review,
  'strix-review': a_strix_review,
  'pentagi-review': a_pentagi_review,
  'ifixai-review': a_ifixai_review,
  'skillspector-review': a_skillspector_review,
  'discourse-ai-review': a_discourse_ai_review,
  'kong-gateway-review': a_kong_gateway_review,
  'helicone-review': a_helicone_review,
  'deepspeed-review': a_deepspeed_review,
  'colossalai-review': a_colossalai_review,
  'megatron-lm-review': a_megatron_lm_review,
  'faiss-review': a_faiss_review,
  'lmcache-review': a_lmcache_review,
  'flashinfer-review': a_flashinfer_review,
  'vllm-omni-review': a_vllm_omni_review,
  'triton-inference-server-review': a_triton_inference_server_review,
  'tensorflow-serving-review': a_tensorflow_serving_review,
  'soup-review': a_soup_review,
  'experiential-review': a_experiential_review,
  'openbot-review': a_openbot_review,
  'learnharness-review': a_learnharness_review,
  'horizon-review': a_horizon_review,
  'quantdinger-review': a_quantdinger_review,
  'everos-review': a_everos_review,
  'opencreator-review': a_opencreator_review,
  'arcreel-review': a_arcreel_review,
  'open-multi-agent-review': a_open_multi_agent_review,
  'dossier-review': a_dossier_review,
  'autorag-review': a_autorag_review,
  'lean-ctx-review': a_lean_ctx_review,
  'reme-review': a_reme_review,
  'memmachine-review': a_memmachine_review,
  'mcp-memory-service-review': a_mcp_memory_service_review,
  'ctranslate2-review': a_ctranslate2_review,
  'fastflowlm-review': a_fastflowlm_review,
  'roboflow-inference-review': a_roboflow_inference_review,
  'mercury-agent-review': a_mercury_agent_review,
  'nanocoder-review': a_nanocoder_review,
  'zoo-code-review': a_zoo_code_review,
  'paca-review': a_paca_review,
  'future-agi-review': a_future_agi_review,
  'langwatch-review': a_langwatch_review,
  'openlit-review': a_openlit_review,
  'nono-review': a_nono_review,
  'whispering-review': a_whispering_review,
  'openless-review': a_openless_review,
  'freeflow-review': a_freeflow_review,
  'openoats-review': a_openoats_review,
  'morphik-core-review': a_morphik_core_review,
  'vexa-review': a_vexa_review,
  'bionic-gpt-review': a_bionic_gpt_review,
  'ltx-desktop-review': a_ltx_desktop_review,
  'mike-review': a_mike_review,
  'rikai-translate-review': a_rikai_translate_review,
  'lichtfeld-studio-review': a_lichtfeld_studio_review,
  'clearcam-review': a_clearcam_review,
  'manga-image-translator-review': a_manga_image_translator_review,
  'openutau-review': a_openutau_review,
  'autosubs-review': a_autosubs_review,
  'neuralnote-review': a_neuralnote_review,
  'waveprompt-review': a_waveprompt_review,
  'separatevocals-review': a_separatevocals_review,
  'vocal2midi-review': a_vocal2midi_review,
  'harly-review': a_harly_review,
  'transcribeit-review': a_transcribeit_review,
  'voxstudio-review': a_voxstudio_review,
  'crisp-video-review': a_crisp_video_review,
  'vieneu-tts-review': a_vieneu_tts_review,
  'nodetool-review': a_nodetool_review,
  'ohmyshot-review': a_ohmyshot_review,
  'trex-review': a_trex_review,
  'paddler-review': a_paddler_review,
  'llamastash-review': a_llamastash_review,
  'dive-review': a_dive_review,
  'nomily-review': a_nomily_review,
  'knownote-review': a_knownote_review,
  'abu-review': a_abu_review,
  'observer-ai-review': a_observer_ai_review,
  'camera-ui-review': a_camera_ui_review,
  'lightnvr-review': a_lightnvr_review,
  'opennvr-review': a_opennvr_review,
  'cowork-os-review': a_cowork_os_review,
  'isair-jarvis-review': a_isair_jarvis_review,
  'wingman-ai-review': a_wingman_ai_review,
  'overtchat-review': a_overtchat_review,
  'mimvox-review': a_mimvox_review,
  'vocello-review': a_vocello_review,
  'pandrator-review': a_pandrator_review,
  'sdai-review': a_sdai_review,
  'freestyle-review': a_freestyle_review,
  'meeting-transcriber-review': a_meeting_transcriber_review,
  'stenoai-review': a_stenoai_review,
  'voquill-review': a_voquill_review,
  'opentypeless-review': a_opentypeless_review,
  'sayit-review': a_sayit_review,
  'apipark-review': a_apipark_review,
  'audioghost-ai-review': a_audioghost_ai_review,
  'autohand-code-review': a_autohand_code_review,
  'beetroot-review': a_beetroot_review,
  'cicada-review': a_cicada_review,
  'cove-review': a_cove_review,
  'dashai-review': a_dashai_review,
  'defthand-review': a_defthand_review,
  'docling-studio-review': a_docling_studio_review,
  'dodari-review': a_dodari_review,
  'gaia-review': a_gaia_review,
  'gomodel-review': a_gomodel_review,
  'heard-review': a_heard_review,
  'helix-review': a_helix_review,
  'hippo-memory-review': a_hippo_memory_review,
  'hob-review': a_hob_review,
  'knovum-review': a_knovum_review,
  'kraken-review': a_kraken_review,
  'kronk-review': a_kronk_review,
  'localminidrama-review': a_localminidrama_review,
  'memorix-review': a_memorix_review,
  'mibee-nvr-review': a_mibee_nvr_review,
  'mika-review': a_mika_review,
  'mindroom-review': a_mindroom_review,
  'mirli-review': a_mirli_review,
  'omni-review': a_omni_review,
  'openvino-model-server-review': a_openvino_model_server_review,
  'pagekin-review': a_pagekin_review,
  'pasteguard-review': a_pasteguard_review,
  'pdfmathtranslate-next-review': a_pdfmathtranslate_next_review,
  'pinvou-agent-review': a_pinvou_agent_review,
  'pocket-tank-review': a_pocket_tank_review,
  'project-maya-review': a_project_maya_review,
  'qtranslate-review': a_qtranslate_review,
  'sourceweft-review': a_sourceweft_review,
  'superlocalmemory-review': a_superlocalmemory_review,
  'taos-review': a_taos_review,
  'thclaws-review': a_thclaws_review,
  'uteke-review': a_uteke_review,
  'wenlan-review': a_wenlan_review,
  'librefang-review': a_librefang_review,
  'zeraix-review': a_zeraix_review,
  'orbit-review': a_orbit_review,
  'opensubs-review': a_opensubs_review,
  'arara-voice-review': a_arara_voice_review,
  'voltip-review': a_voltip_review,
  'llamactl-review': a_llamactl_review,
  'better-vault-review': a_better_vault_review,
  'nod-review': a_nod_review,
  'flide-review': a_flide_review,
  'dreamshift-review': a_dreamshift_review,
  'flyx-review': a_flyx_review,
  'superpicky-review': a_superpicky_review,
  'iv-studio-review': a_iv_studio_review,
  'songe-review': a_songe_review,
  'lettuceai-review': a_lettuceai_review,
  'synthadoc-review': a_synthadoc_review,
  'hermes-router-review': a_hermes_router_review,
  'algernon-review': a_algernon_review,
  'pmetal-review': a_pmetal_review,
  'suparagent-review': a_suparagent_review,
  'openhack-review': a_openhack_review,
  'keystone-review': a_keystone_review,
  'kwant-review': a_kwant_review,
  'kindi-review': a_kindi_review,
  'loors-review': a_loors_review,
  'plinth-review': a_plinth_review,
  'verdict-review': a_verdict_review,
  'waifu2x-extension-gui-review': a_waifu2x_extension_gui_review,
  'openjet-review': a_openjet_review,
  'lumio-review': a_lumio_review,
  'autodoc-review': a_autodoc_review,
  'gno-review': a_gno_review,
  'phasyn-studio-review': a_phasyn_studio_review,
  'vapourkit-review': a_vapourkit_review,
  'frameshift-review': a_frameshift_review,
  'kaman-ai-translator-review': a_kaman_ai_translator_review,
  'sillage-review': a_sillage_review,
  'ollama-client-review': a_ollama_client_review,
  'lilbee-review': a_lilbee_review,
  'scanly-review': a_scanly_review,
  'zmninjang-review': a_zmninjang_review,
  'papyrus-review': a_papyrus_review,
  'panelize-review': a_panelize_review,
  'click-n-translate-review': a_click_n_translate_review,
  'rwkv-app-review': a_rwkv_app_review,
  'cutawan-review': a_cutawan_review,
  'tale-review': a_tale_review,
  'nuxiva-review': a_nuxiva_review,
  'janus-review': a_janus_review,
  'ocak-review': a_ocak_review,
  'plainsay-review': a_plainsay_review,
  'vortelio-review': a_vortelio_review,
  'nekko-agent-review': a_nekko_agent_review,
  'jestype-review': a_jestype_review,
  'spokenly-review': a_spokenly_review,
  'talat-review': a_talat_review,
  'lumabrowser-review': a_lumabrowser_review,
  'neomind-review': a_neomind_review,
  'opencodex-review': a_opencodex_review,
  'echobird-review': a_echobird_review,
  'mix-studio-review': a_mix_studio_review,
  'ratica-review': a_ratica_review,
  'youcoded-review': a_youcoded_review,
  'lucinate-review': a_lucinate_review,
  'nurby-review': a_nurby_review,
  'joebro-review': a_joebro_review,
  'ambersight-review': a_ambersight_review,
  'mold-review': a_mold_review,
  'tater-review': a_tater_review,
  'voxta-review': a_voxta_review,
  'offlinegpt-review': a_offlinegpt_review,
  'lemolm-review': a_lemolm_review,
  'm1k3-review': a_m1k3_review,
  'kun-review': a_kun_review,
  'minuspod-review': a_minuspod_review,
  'lonelynathan-review': a_lonelynathan_review,
  'draggy-review': a_draggy_review,
  'uniquechat-review': a_uniquechat_review,
  'captionshaper-review': a_captionshaper_review,
  'diction-review': a_diction_review,
  'screenmind-review': a_screenmind_review,
  'toshllm-review': a_toshllm_review,
  'alzeo-review': a_alzeo_review,
  'reelsaw-review': a_reelsaw_review,
  'reply-better-ai-review': a_reply_better_ai_review,
  'nosia-review': a_nosia_review,
  'tonguetype-review': a_tonguetype_review,
  'openwhisper-review': a_openwhisper_review,
  'blitztext-review': a_blitztext_review,
  'enviouswispr-review': a_enviouswispr_review,
  'turbollm-review': a_turbollm_review,
  'shiyin-review': a_shiyin_review,
  'kokon-review': a_kokon_review,
  'dodaios-review': a_dodaios_review,
  'pibot-review': a_pibot_review,
  'hitoku-draft-review': a_hitoku_draft_review,
  'joanium-review': a_joanium_review,
  'quo-review': a_quo_review,
  'tierlm-review': a_tierlm_review,
  'deskdive-review': a_deskdive_review,
  'openskydive-review': a_openskydive_review,
  'mlx-studio-review': a_mlx_studio_review,
  'backglance-review': a_backglance_review,
  'grux-ai-review': a_grux_ai_review,
  'inferpal-review': a_inferpal_review,
  'cogitae-review': a_cogitae_review,
  'inferencer-review': a_inferencer_review,
  'ownai-review': a_ownai_review,
  'quobi-review': a_quobi_review,
  'verzeta-studio-review': a_verzeta_studio_review,
  'biscotti-review': a_biscotti_review,
  'typewhisper-review': a_typewhisper_review,
  'hyperwhisper-review': a_hyperwhisper_review,
  'tuxtalk-review': a_tuxtalk_review,
  'voconly-review': a_voconly_review,
  'vocaphone-review': a_vocaphone_review,
  'fregata-review': a_fregata_review,
  'aigoodbye-review': a_aigoodbye_review,
  'askbotty-review': a_askbotty_review,
  'cabin-ai-review': a_cabin_ai_review,
  'clearminutes-review': a_clearminutes_review,
  'conjure-review': a_conjure_review,
  'dontkeep-review': a_dontkeep_review,
  'keysay-review': a_keysay_review,
  'lelau-review': a_lelau_review,
  'local-ai-notes-review': a_local_ai_notes_review,
  'localpix-review': a_localpix_review,
  'localmee-review': a_localmee_review,
  'metalmind-review': a_metalmind_review,
  'mollama-review': a_mollama_review,
  'mortise-review': a_mortise_review,
  'newton-review': a_newton_review,
  'nodal-review': a_nodal_review,
  'mura-review': a_mura_review,
  'ondia-review': a_ondia_review,
  'pastura-review': a_pastura_review,
  'privacy-ai-review': a_privacy_ai_review,
  'l3m-review': a_l3m_review,
  'basil-review': a_basil_review,
  'private-transcriber-review': a_private_transcriber_review,
  'radostllm-review': a_radostllm_review,
  'ragondin-review': a_ragondin_review,
  'resident-review': a_resident_review,
  'scribekit-review': a_scribekit_review,
  'thoth-ai-scribe-review': a_thoth_ai_scribe_review,
  'ultrajournal-review': a_ultrajournal_review,
  'viska-review': a_viska_review,
  'vocatim-review': a_vocatim_review,
  'ygor-review': a_ygor_review,
  'why-local-llm-refuses-harmless-requests': a_why_local_llm_refuses_harmless_requests,
  'huiyi-review': a_huiyi_review,
  'resume-matcher-review': a_resume_matcher_review,
  'career-ops-review': a_career_ops_review,
  'jadeai-review': a_jadeai_review,
  'ostt-review': a_ostt_review,
  'local-studio-review': a_local_studio_review,
  'ai-go-review': a_ai_go_review,
  'fully-local-transcribe-review': a_fully_local_transcribe_review,
  'kea-voice-review': a_kea_voice_review,
  'local-transcriber-review': a_local_transcriber_review,
  'voiceflow-review': a_voiceflow_review,
  'vocaldi-review': a_vocaldi_review,
  'ia-locale-facile-studio-review': a_ia_locale_facile_studio_review,
  'oats-review': a_oats_review,
  'braina-review': a_braina_review,
  'penguinharness-review': a_penguinharness_review,
  'agent-safehouse-review': a_agent_safehouse_review,
  'siliconscope-review': a_siliconscope_review,
  'x-anylabeling-review': a_x_anylabeling_review,
  'sdnext-review': a_sdnext_review,
  'paritok-review': a_paritok_review,
  'wigolo-review': a_wigolo_review,
  'agentfield-review': a_agentfield_review,
  'laminar-review': a_laminar_review,
  'areno-review': a_areno_review,
  'fast-agent-review': a_fast_agent_review,
  'okf-agent-memory-review': a_okf_agent_memory_review,
  'opensre-review': a_opensre_review,
  'synapseorch-review': a_synapseorch_review,
  'ai-playground-review': a_ai_playground_review,
  'fastsurfer-review': a_fastsurfer_review,
  'fx-review': a_fx_review,
  'mcpjam-review': a_mcpjam_review,
  'reef-review': a_reef_review,
  'agent-qa-review': a_agent_qa_review,
  'archestra-review': a_archestra_review,
  'elephas-review': a_elephas_review,
  'sandboxd-review': a_sandboxd_review,
  'zinc-review': a_zinc_review,
  'darkmoon-review': a_darkmoon_review,
  'dstack-review': a_dstack_review,
  'geti-review': a_geti_review,
  'kagent-review': a_kagent_review,
  'versus-incident-review': a_versus_incident_review,
  'agency-orchestrator-review': a_agency_orchestrator_review,
  'baml-review': a_baml_review,
  'escriptorium-review': a_escriptorium_review,
  'google-ai-edge-eloquent-review': a_google_ai_edge_eloquent_review,
  'swanlab-review': a_swanlab_review,
  'resuma-review': a_resuma_review,
  'applire-review': a_applire_review,
  'destbreso-cv-generator-review': a_destbreso_cv_generator_review,
  'applyjin-review': a_applyjin_review,
  'open-accountant-review': a_open_accountant_review,
  'ofintech-desk-review': a_ofintech_desk_review,
  'ai-agent-vision-review': a_ai_agent_vision_review,
  'rechly-review': a_rechly_review,
  'writeamp-review': a_writeamp_review,
  'boki-review': a_boki_review,
  'ragleap-core-review': a_ragleap_core_review,
}

// The directory page's "Last updated" date follows the tool list: every 5 tools added after the article's own
// dateModified move it to the day the 5th was added (see directory-date.ts). Runs once at import, so the page badge,
// JSON-LD, OG modifiedTime, sitemap lastmod and the generated metadata all see the same date.
applyDirectoryDate(powerLLMContent[DIRECTORY_ARTICLE_KEY], localAiApps)
