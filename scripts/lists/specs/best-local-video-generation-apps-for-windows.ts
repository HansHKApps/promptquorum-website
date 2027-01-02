import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-video-generation-apps-for-windows/de'
import { copy as fr } from './best-local-video-generation-apps-for-windows/fr'
import { copy as ja } from './best-local-video-generation-apps-for-windows/ja'
import { copy as zh } from './best-local-video-generation-apps-for-windows/zh'
import { copy as es } from './best-local-video-generation-apps-for-windows/es'
import { copy as pt } from './best-local-video-generation-apps-for-windows/pt'
import { copy as ar } from './best-local-video-generation-apps-for-windows/ar'
import { copy as ko } from './best-local-video-generation-apps-for-windows/ko'

// Sub-list of best-local-video-generation-apps (wave 3): "which video generation app should I pick on a Windows PC?"
// Picks chosen for the PC: graphics card brand, VRAM, install route (Windows installer, .bat script, WSL2, Steam); each checked on the maker's own page on 2026-12-26.
// Left off the picks after the device check: Mold (its README: the published Windows build is CPU and remote-hosts only), Open Generative AI (README: calls Muapi.ai's API by default, local video only through a Wan2GP engine you install yourself),
// NodeTool (video through provider keys), AnimateDiff (latest commit on GitHub 2024-07-17), Phasyn Studio (no Windows build on its page), ArcReel and CozyClay (online providers / 3D reference shots), Loci AI (no video feature on its page).
export const en: ListCopy = {
  title: 'Best Local AI Video Generator Apps for Windows: 11 Picks by GPU and VRAM',
  seoTitle: 'Best Local AI Video Generator Apps for Windows: 11 Picks',
  metaDescription: 'Eleven local AI video generator apps for Windows PCs: Amuse, ComfyUI, LTX Desktop, Mix Studio and more, with the makers’ own GPU and VRAM figures.',
  twitterDescription: 'Which app should you pick to generate video on a Windows PC? Eleven picks by graphics card, VRAM and install route, with the makers’ own limits and facts from the app records.',
  intro: 'Eleven apps cover the main ways to generate video clips on a Windows PC: {app:sdnext}, {app:ai-playground}, {app:ia-locale-facile-studio}, {app:amuse}, {app:comfyui}, {app:ltx-desktop}, {app:mix-studio}, {app:locally-uncensored}, {app:iv-studio}, {app:guaardvark} and {app:friedrichai}. This list tells you which one to pick for your graphics card, its VRAM and your install route, and it quotes each maker’s own limits instead of a minimum of its own; for other systems see the [list for every system](/power-local-llm/best-local-video-generation-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed Windows apps for video generation, including ones that call online models.',
  audience: 'Windows PC owners who want to generate short video clips from text or still images and need an app that fits their graphics card, its VRAM and their install route',
  readTime: '9 min read',
  primaryTerm: 'best local ai video generator for windows',
  targetKeywords: ['ai video generator windows', 'local ai video generator windows', 'text to video windows nvidia', 'image to video windows offline', 'run ltx video on windows', 'wan 2.2 windows app', 'comfyui video generation windows', 'ai video generator amd gpu windows'],
  leadAnswerBlock: '**Start with Amuse, a free Windows app that lists NVIDIA, AMD and Intel support, or ComfyUI for node graphs. LTX Desktop suits an NVIDIA card with 24 GB or more of VRAM, and Guaardvark runs on Windows 11 through WSL2.**',
  quickAnswer: {
    question: 'Which app should I pick to generate video on a Windows PC?',
    answer: 'It depends on your graphics card, its VRAM and how you want to install. Amuse is the Windows-native pick that lists NVIDIA, AMD and Intel support, ComfyUI the node-graph studio with a Windows desktop app, LTX Desktop the app for the LTX models on an NVIDIA card with 24 GB or more of VRAM and Guaardvark the all-in-one studio that runs on Windows 11 through WSL2. Mix Studio, Locally Uncensored, IV Studio and FriedrichAI cover a simpler interface on ComfyUI, an installer that sets ComfyUI up for you, a film studio and a Steam app with a video add-on.',
    bullets: [
      'Windows-native app that lists NVIDIA, AMD and Intel GPUs: Amuse (free, Apache-2.0 source).',
      'Node graphs: ComfyUI (free, GPL-3.0). A simpler interface on top of ComfyUI: Mix Studio (free, GPL-3.0).',
      'The LTX models on an NVIDIA card with 24 GB or more of VRAM: LTX Desktop (free, Apache-2.0 app).',
      'One installer that sets up ComfyUI for you: Locally Uncensored (freemium, AGPL-3.0). A film studio on your own ComfyUI or the cloud: IV Studio (free, MIT app).',
      'A full studio through WSL2 or Docker Desktop: Guaardvark (free, MIT). A paid Steam app with a free video add-on: FriedrichAI.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven video generation apps are picked by graphics card, VRAM and install route, with price, platforms and licence read from each app’s directory record and the limits taken from the makers’ own pages.',
    plain: 'Local video generation means an app on your PC turns a text prompt or a still image into a short clip with a video model that you download once. Video models load into the graphics card’s own memory (VRAM) where they can, so VRAM largely decides which models an app offers, and the makers state their own figures. “Local” means the work runs on your own hardware; some apps also offer online options, so check the Runs column.',
    items: [
      'Windows-native with several GPU brands: {app:amuse}. Node graphs: {app:comfyui}. A simpler interface on ComfyUI: {app:mix-studio}.',
      'The LTX models: {app:ltx-desktop}, whose README lists an NVIDIA GPU with 24 GB or more of VRAM on Windows.',
      'An installer that sets up ComfyUI: {app:locally-uncensored}. A film studio: {app:iv-studio}.',
      'A studio that runs on Windows 11 through WSL2 or Docker Desktop: {app:guaardvark}. A Steam app with a video add-on: {app:friedrichai}.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about video quality or speed.',
      'Windows with no node wiring: {app:ia-locale-facile-studio}.',
      'One browser interface for images and video across many graphics cards: {app:sdnext}.',
      'Intel Core Ultra or Arc PC: {app:ai-playground}.',
    ],
  },
  which: {
    title: 'Pick by GPU and VRAM First, Then by Install Route',
    text: '**Check your graphics card and its VRAM first, then choose by how you want to install the app and how much control you want.** Each line names the app to try first; for other systems see the [list for every system](/power-local-llm/best-local-video-generation-apps).',
    items: [
      '**A Windows-native app that lists NVIDIA, AMD and Intel GPUs:** {app:amuse}, whose site recommends 16 GB or more of VRAM for video and larger models. **Node graphs and many video models:** {app:comfyui} through its Comfy Desktop app.',
      '**The LTX models on an NVIDIA card:** {app:ltx-desktop}; its README lists an NVIDIA GPU with CUDA and 24 GB or more of VRAM on Windows, 64 GB of RAM and 100 GB or more of free disk space.',
      '**A simpler interface on top of ComfyUI:** {app:mix-studio}, whose README says Windows with NVIDIA supports the full curated workflow set. **One installer that sets ComfyUI up for you:** {app:locally-uncensored}, whose README lists video models from 6 to 8 GB up to 16 GB or more of VRAM.',
      '**A film studio driven through your own ComfyUI or a cloud GPU:** {app:iv-studio}, whose README says MiniMax H3 and LTX 2.5 run free on your PC and the other video models run online. Check MiniMax’s H3 licence for your country before you use H3.',
      '**A full studio through WSL2:** {app:guaardvark}, which its install guide says runs on Windows 11 inside WSL2 or through Docker Desktop. **A Steam app with a video add-on:** {app:friedrichai}, whose store page calls video generation experimental and hardware-heavy.',
      '**Online video models directed from a PC:** {app:arcreel} manages online model providers and {app:cozyclay} stages shots in 3D as a reference for a video model, according to their READMEs; neither is a local generator and neither is a pick. **Still images, cutting clips or music instead:** the [image list](/power-local-llm/best-local-image-generation-apps), the [Windows video editing list](/power-local-llm/best-local-ai-video-editing-apps-for-windows) and the [Windows music and audio list](/power-local-llm/best-local-ai-music-audio-apps-for-windows).',
      '**Windows PC with an NVIDIA or Intel Arc card and no wish to wire nodes:** {app:ia-locale-facile-studio}.',
      '**NVIDIA, AMD, Intel or Apple graphics and one browser interface for images and video:** {app:sdnext}.',
      '**Intel Core Ultra or Arc PC with images, video and chat in one app:** {app:ai-playground}.',
    ],
  },
  picks: [
    {
      slug: 'amuse',
      role: 'Windows-Native Studio for NVIDIA, AMD and Intel GPUs',
      bestFor: 'Non-NVIDIA cards, no sign-up',
      why: '**Amuse is a free Windows app for local image, video, music and speech generation that lists NVIDIA, AMD and Intel graphics support.** According to its [site](https://amuse-ai.com) it runs on 64-bit Windows 10 (1809 or later) and Windows 11, uses CUDA or Vulkan on NVIDIA, ROCm or Vulkan on AMD and Vulkan on Intel, and its video studio offers text to video, image to video, video to video and frame to frame with models such as Wan 2.2, LTX-2.5, HunyuanVideo 1.5 and MiniMax H3. The site says no sign-up or login is needed and that the source code is Apache 2.0 while compiled releases use the Amuse 2.0 License.',
      skip: 'Skip it on a Mac or a Linux PC, because the site’s FAQ says it is not available there. The site recommends 16 GB or more of VRAM for video and larger models and says support varies by GPU and driver, so check its GPU list for your card. It needs the internet to download models, backends and updates, according to the site.',
    },
    {
      slug: 'comfyui',
      role: 'Node-Based Studio With a Windows Desktop App',
      bestFor: 'Control over every step, many video models',
      why: '**ComfyUI is a free, GPL-3.0 node-based studio whose Comfy Desktop app installs on Windows.** The [maker’s documentation](https://docs.comfy.org/installation/desktop/windows) lists Windows 10 or later on x64 or ARM64, recommends a dedicated NVIDIA or AMD GPU without requiring one and asks for at least 4.85 GB of free disk space per build, and its [README](https://github.com/Comfy-Org/ComfyUI) names video models such as Wan 2.1 and 2.2, LTX-Video 2 and 2.3 and HunyuanVideo 1.5. The [download page](https://www.comfy.org/download) says open models such as Wan 2.1 and LTX can run locally.',
      skip: 'Skip it if you want a ready-made window with one prompt box: you work with node graphs and download models yourself, and the pages read for this list give no VRAM figure for video. On Windows ARM64 the documentation says local builds need an NVIDIA GPU, so check the build list before you download.',
    },
    {
      slug: 'ltx-desktop',
      role: 'Desktop App for the LTX Models on NVIDIA GPUs With Plenty of VRAM',
      bestFor: 'LTX models, NVIDIA GPU with 24 GB or more',
      why: '**LTX Desktop is a free, Apache-2.0 desktop app from Lightricks that generates video with LTX models on supported NVIDIA GPUs on Windows.** According to its [README](https://github.com/Lightricks/LTX-Desktop) it offers text to video, image to video with an optional end frame and audio to video, installs on Windows from LTX-Desktop-Setup.exe and downloads model weights separately. For Windows the README lists an NVIDIA GPU with CUDA and 24 GB or more of VRAM (32 GB recommended) and 64 GB of RAM, with lower RAM figures when the models sit on an NVMe drive.',
      skip: 'Skip it on an AMD or Intel graphics card, because the README lists NVIDIA GPUs for Windows. It also asks for 100 GB or more of free disk space and a Hugging Face sign-in for gated models such as the 2.5 weights, and the Runs column says Hybrid because the README names optional cloud features such as Gemini prompt enhancement.',
    },
    {
      slug: 'mix-studio',
      role: 'Simple Web Interface on ComfyUI With the Full Workflow Set on NVIDIA',
      bestFor: 'ComfyUI on Windows with focused controls',
      why: '**Mix Studio is a free, GPL-3.0 local web interface that builds ComfyUI graphs for image, edit, video and upscale jobs from focused controls.** According to its [README](https://github.com/BlackMixture/Mix-Studio) Windows with NVIDIA supports the complete curated workflow set, and its [installation guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) lists 8 GB of VRAM as an experimental offload tier for most video workflows, 24 GB as the practical recommendation and a 12 GB guided tier for MiniMax H3.',
      skip: 'Skip it on an AMD card if you want a settled setup: the guide calls AMD ROCm integration on Windows experimental and says it requires an already working ROCm-enabled ComfyUI and PyTorch setup. It installs by running a .bat file that adds Git and Node.js through winget when needed, clones the repository and opens a local page, and it connects to a ComfyUI installation that it detects or offers to set up from the official ComfyUI Desktop installer.',
    },
    {
      slug: 'locally-uncensored',
      role: 'Windows Installer That Sets Up ComfyUI for You',
      bestFor: 'One installer for chat, images and video',
      why: '**Locally Uncensored is a desktop app for chat, images and video that installs on Windows 10 and 11 from an NSIS setup file or an .msi.** According to its [README](https://github.com/PurpleDoubleD/locally-uncensored) it is AGPL-3.0-only, and its Create page makes images and video on your own GPU through a ComfyUI that the app installs, starts, repairs and updates. The README lists video models with VRAM figures, from AnimateDiff Lightning and FramePack F1 at 6 to 8 GB up to LTX Video 2.3 22B FP8 at 16 GB or more, and says images and video run on AMD RX 7000 and RX 9000 cards on Windows.',
      skip: 'Skip it if an unsigned installer is a problem: the README says the installer carries no code-signing certificate yet, so Windows SmartScreen shows a warning when you run it. The README also says the app checks GitHub Releases for updates shortly after it starts. Its name says uncensored, so read what its README says about content filters before you use it, and remember that the model’s licence and local law still decide what you may generate and share.',
    },
    {
      slug: 'iv-studio',
      role: 'Desktop Film Studio on Your Own ComfyUI or a Cloud GPU',
      bestFor: 'Multi-shot film projects on NVIDIA or in the cloud',
      why: '**IV Studio is a free, MIT-licensed desktop film studio that installs on Windows 10 and 11 from IV-Studio-Setup.exe.** According to its [README](https://github.com/hollisorg/iv-studio) it needs ComfyUI 0.33 or newer on the same PC, works best with an NVIDIA card with 24 GB of VRAM (16 GB works) and recommends 64 GB of RAM, and its model picker marks MiniMax H3 and LTX 2.5 as free on the PC while the other video models run online. For renders on a cloud GPU the README names RunPod, Modal and Comfy Cloud.',
      skip: 'Skip it if you want every video model to run on your own PC: the README says the others run online with the price shown first, through your own Comfy, Higgsfield, fal.ai or ChatGPT account, and the Runs column says Hybrid. It asks for about 60 GB of disk space for the H3 models, and the README says using MiniMax H3 through the app means agreeing to terms that carry MiniMax’s use restrictions. MiniMax’s H3 licence lists the EU, the UK, South Korea and the USA as excluded territories, so check the licence before you use H3.',
    },
    {
      slug: 'guaardvark',
      role: 'Full Studio on Windows 11 Through WSL2 or Docker Desktop',
      bestFor: 'Video, chat and agents in one studio on an NVIDIA card',
      why: '**Guaardvark is a free, MIT-licensed self-hosted AI studio that generates video, images, music and voice on your own GPU and also offers chat with your files and agents.** According to its [install guide](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) it runs on Windows 11 inside WSL2 or through Docker Desktop, with a current NVIDIA driver on Windows, and the guide describes an RTX 5060 Ti 16 GB running Wan 2.2 5B video. The [README](https://github.com/guaardvark/guaardvark) lists 15 local video models across six families and gives 6 GB of VRAM for the Wan 2.2 5B model and 8 GB for the 14B image-to-video model.',
      skip: 'Skip it if you want a native Windows app: Ubuntu in WSL2 gets half of the PC’s RAM unless you set a limit in a .wslconfig file, and the guide says Guaardvark can use only the RAM Ubuntu sees. The one-line installer runs inside Ubuntu, and the guide says the first image or video generation triggers a one-time multi-GB model download.',
    },
    {
      slug: 'friedrichai',
      role: 'Steam App With an Experimental Video Add-On',
      bestFor: 'A Steam purchase with a free video add-on',
      why: '**FriedrichAI is a Windows assistant app sold on Steam, with a free add-on named FriedrichAI Video Generation.** According to its [Steam page](https://store.steampowered.com/app/4111530) it runs on Windows 10 and 11, lists an NVIDIA RTX 3080 with 10 GB or more of VRAM as the recommended minimum for the app, and calls video generation, image-to-video and morph workflows experimental and hardware-heavy. For video the page recommends 12 GB or more of VRAM, and 16 GB or more for longer or heavier clips.',
      skip: 'Skip it if you want open-source software or a free base app: it is a paid Steam app with a proprietary licence. The Steam page says the app itself works with Wi-Fi turned off but does not say whether the video add-on does, and it labels AMD GPU support beta.',
    },
    {
      slug: 'ia-locale-facile-studio',
      role: 'Windows Studio for Images and Video Without Nodes',
      bestFor: 'No node wiring, Windows',
      why: '**IA Locale Facile Studio is a Windows app that, according to [its README](https://github.com/gm59110-blip/ia-locale-facile-studio), installs the ComfyUI engine and models into its own folder and needs no node wiring.** It covers images, short Wan 2.2 video clips, audio and chat, with a free edition and a one-time Premium licence.',
      skip: 'Skip it if you have an AMD graphics card, a Mac or Linux, or if you require open source. The maker names 6 GB of video memory, 16 GB of RAM and 40 GB of disk as the minimum. The app is very new, made by one person, and the free edition contacts a licence server.',
    },
    {
      slug: 'sdnext',
      role: 'Browser Interface for Images and Video Across Many GPU Types',
      bestFor: 'One web interface on NVIDIA, AMD, Intel or Apple',
      why: '**SD.Next is a free, open-source web interface that creates and edits images and video with diffusion models on your own hardware.** According to its [repository](https://github.com/vladmandic/sdnext) it covers NVIDIA, AMD, Intel and Apple hardware, added a Vulkan backend in December 2026 and includes inpainting, ControlNet and LoRA. A launcher installs it on Windows; the licence file is Apache-2.0.',
      skip: 'Skip it if you want a very simple app: it is a full web interface, and on Linux and macOS you clone the repository and run a script. The documentation names no minimum video memory, the Windows launcher needs 6 GB or more of free disk space before any models, and each model carries its own licence.',
    },
    {
      slug: 'ai-playground',
      role: 'Intel’s Installer for Local Images, Video and Chat',
      bestFor: 'Intel Core Ultra or Arc PCs',
      why: '**AI Playground is Intel’s free, MIT-licensed desktop app that creates images and video and runs chat on your own PC.** According to its [README](https://github.com/intel/AI-Playground) it installs from a Windows installer, with an experimental Linux package, and offers image models such as SDXL, Flux.1 and Z-Image and video models such as LTX and Wan.',
      skip: 'Skip it if you do not have supported Intel hardware: the README names a Core Series 3 chip with 12 GB of memory for Essentials mode, and a Core Ultra processor or an Arc card with at least 8 GB of video memory for Studio mode. It is beta software, recommends 82 GB or more of disk space, has optional cloud models you add with your own keys, and each model carries its own licence.',
    },
  ],
  table: {
    title: 'Comparison of the 11 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Check your graphics card first.** Video models load into VRAM where they can, and the makers state their own figures: LTX Desktop’s README lists an NVIDIA GPU with 24 GB or more of VRAM, Amuse’s site recommends 16 GB or more for video, IV Studio’s README says 24 GB is best and 16 GB works, and FriedrichAI’s Steam page recommends 12 GB or more. PromptQuorum has no minimum of its own.',
      '**Check the GPU brand.** LTX Desktop lists NVIDIA GPUs on Windows, Amuse lists NVIDIA, AMD and Intel, ComfyUI recommends NVIDIA or AMD, Locally Uncensored lists AMD RX 7000 and RX 9000 cards on Windows, and Mix Studio calls AMD ROCm on Windows experimental.',
      '**Choose the install route.** Amuse, LTX Desktop, Comfy Desktop, IV Studio and Locally Uncensored install from a Windows installer; Mix Studio runs a .bat file; Guaardvark runs inside WSL2 or Docker Desktop; FriedrichAI comes through Steam.',
      '**Plan the disk space.** Video models are large downloads: LTX Desktop’s README asks for 100 GB or more of free disk space, IV Studio’s README lists about 60 GB for the H3 models, and Comfy Desktop needs at least 4.85 GB of free disk space for each build before any models.',
      '**Keep the app licence and the model licence apart.** An app can be MIT or Apache-2.0 while the model you load has its own terms: IV Studio’s README says using MiniMax H3 through the app means agreeing to terms that carry MiniMax’s use restrictions, and Amuse’s site says compiled releases use the Amuse 2.0 License while its source is Apache 2.0. MiniMax’s H3 licence lists the EU, the UK, South Korea and the USA as excluded territories, so check the licence before you use H3.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid: LTX Desktop names optional cloud features, IV Studio runs most of its video models online, and some apps in the table call online video models that you connect.',
      '**Check the update date.** An app with no update for more than three months carries a warning on its directory tile and on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Video Generation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged video generation and whose record lists Windows under platforms, plus ComfyUI and FriedrichAI, which their makers describe as able to make video. Left out are apps that are not built to generate video on your own graphics card: Loci AI (a general assistant), CozyClay (3D shot staging), ArcReel, LocalMiniDrama and OpenMontage (they mainly drive online providers or a coding assistant), Mold (its published Windows build is CPU or remote-hosts only) and AnimateDiff (research code run from Python). Studios that call online video models stay in, so use the Platforms, Runs and Best-for columns to narrow it down; the records, not PromptQuorum tests, give platform and licence.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the video models an app downloads carry their own licences.',
      'The picks and the VRAM, RAM and Windows limits follow each maker’s website, README or store page, linked in the picks and under Sources. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about video quality, speed or how closely a clip follows a prompt.',
      'An app is only listed with its own PromptQuorum review. Apps whose published Windows build does not run video on your graphics card, or that send video work to online providers by default, are not picks, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing the app before checking your graphics card and its VRAM.** The makers’ own figures differ: LTX Desktop’s README lists an NVIDIA GPU with 24 GB or more of VRAM, Amuse’s site recommends 16 GB or more for video, and FriedrichAI’s Steam page recommends 12 GB or more.',
      '**Treating the app licence as the licence for your clips.** The app can be open source while the model has its own terms: IV Studio’s README says using MiniMax H3 through the app means agreeing to terms that carry MiniMax’s use restrictions, and the READMEs of LTX Desktop and Mix Studio say model weights can carry their own licences and terms. MiniMax’s H3 licence lists the EU, the UK, South Korea and the USA as excluded territories, so check the licence before you use H3. Local apps run whatever model you load, so the model’s licence and the law where you live decide what you may generate and share, especially for clips of real people; this is general information, not legal advice.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the settings: LTX Desktop names optional cloud features, IV Studio runs most of its video models through online accounts, Amuse’s site says it needs the internet to download models and updates, and Locally Uncensored’s README says the app checks GitHub Releases for updates.',
      '**Clicking through an installer warning or running a script without reading it.** Locally Uncensored’s README says its installer has no code-signing certificate yet and Windows SmartScreen warns about it, Mix Studio’s .bat file installs Git and Node.js through winget when needed, and Guaardvark’s guide has you run a one-line installer inside Ubuntu; take installers from the maker’s own page and read a script before you run it.',
      '**Opening a firewall for phone access without checking who can reach the app.** Mix Studio’s guide says that when a phone cannot connect over the local network you can allow Node through Windows Defender Firewall for private networks. Before you switch such access on, read what the maker says about who can reach it.',
      '**Reading a maker’s run figure as your own.** PromptQuorum did not run these apps, and figures on maker pages come from the maker’s hardware: LTX Desktop’s README, for example, says a 16 GB card runs some clip lengths in parts rather than in one pass, and Guaardvark’s guide describes one RTX 5060 Ti 16 GB setup.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI video generator for Windows?', a: 'There is no single best one, because it depends on your graphics card, its VRAM and how you want to install. Amuse is the Windows-native pick that lists NVIDIA, AMD and Intel support, ComfyUI the node-graph studio, LTX Desktop the app for the LTX models on an NVIDIA card with 24 GB or more of VRAM and Guaardvark the all-in-one studio through WSL2. This list compares platforms, licences and the makers’ stated limits, not video quality.' },
      { q: 'How much VRAM does a Windows PC need to generate video locally?', a: 'PromptQuorum did not test these apps and has no minimum of its own, so read each maker’s figures. LTX Desktop’s README lists an NVIDIA GPU with 24 GB or more of VRAM and also names a 9 GiB check on Windows with an fp8-capable GPU, Amuse’s site recommends 16 GB or more for video, and Locally Uncensored’s README lists models from 6 to 8 GB up to 16 GB or more. Check the maker’s page for the current number.' },
      { q: 'Can I generate video locally without an NVIDIA graphics card?', a: 'Some makers say yes. Amuse lists AMD and Intel graphics, ComfyUI’s documentation recommends NVIDIA or AMD, and Locally Uncensored’s README says AMD RX 7000 and RX 9000 cards run images and video on Windows. LTX Desktop’s README lists NVIDIA GPUs on Windows, Mix Studio calls AMD ROCm on Windows experimental, and IV Studio’s README says it needs an NVIDIA GPU or the cloud.' },
      { q: 'Which of these apps need extra setup such as WSL2 or ComfyUI?', a: 'Guaardvark needs WSL2 or Docker Desktop on Windows 11. IV Studio needs ComfyUI 0.33 or newer on the same PC, Mix Studio connects to a ComfyUI installation and offers to set one up from the official ComfyUI Desktop installer, and Locally Uncensored installs and starts ComfyUI itself. Amuse, LTX Desktop and Comfy Desktop install from a Windows installer.' },
      { q: 'Why are some video generator apps for Windows not picks?', a: 'As read at the time of the last refresh, their makers’ own pages show no local video route that runs on your graphics card out of the box. Mold’s README says its published Windows build is CPU and remote-hosts only and points to a desktop guide for the CUDA recipe, Open Generative AI’s README says it calls Muapi.ai’s API by default and runs local video only through a Wan2GP engine that you install yourself, and NodeTool’s README says it runs supported text and image models locally and uses your own provider keys for other models. ArcReel manages online model providers, CozyClay stages 3D reference shots, LocalMiniDrama’s README lists online services for video and a local Ollama only for text, OpenMontage’s README describes a pipeline that a coding assistant runs and treats local GPU video models as an optional add-on, and AnimateDiff’s [GitHub commit history](https://github.com/guoyww/AnimateDiff/commits/main) shows no commit since July 2024.' },
      { q: 'Can these apps turn a still image into a video?', a: 'Yes, according to the makers’ pages: Amuse and LTX Desktop list image to video, Guaardvark’s README lists text and image to video models, and FriedrichAI’s Steam page lists image-to-video and morph workflows as experimental. ComfyUI and Mix Studio use models that support it. Which models run depends on the app and your VRAM, and this list does not compare how well any of them animates a picture.' },
      { q: 'Does the app licence cover the clips I generate?', a: 'Not by itself. The app is the program you open; the model is the set of learned weights it loads, such as LTX, Wan or MiniMax H3, and each model has its own licence. IV Studio’s README says using MiniMax H3 through the app means agreeing to terms that carry MiniMax’s use restrictions. MiniMax’s H3 licence lists the EU, the UK, South Korea and the USA as excluded territories, so check the licence before you use H3. Read the model’s licence and check local law, especially for clips of real people; this is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Amuse website](https://amuse-ai.com): operating systems, GPU support, VRAM recommendation, video studio, licence and internet use.',
      '[Comfy Desktop Windows documentation](https://docs.comfy.org/installation/desktop/windows), [ComfyUI README](https://github.com/Comfy-Org/ComfyUI) and [ComfyUI download page](https://www.comfy.org/download): Windows requirements, video models and licence.',
      '[LTX Desktop README](https://github.com/Lightricks/LTX-Desktop): Windows and NVIDIA requirements, disk space, optional cloud features and licence.',
      '[Mix Studio README](https://github.com/BlackMixture/Mix-Studio) and [installation guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md): the Windows setup, AMD status and VRAM tiers.',
      '[Locally Uncensored README](https://github.com/PurpleDoubleD/locally-uncensored): Windows installer, video models and VRAM figures, AMD support and licence.',
      '[IV Studio README](https://github.com/hollisorg/iv-studio): Windows install, requirements, local and online models, cloud GPU options and licences.',
      '[MiniMax H3 licence](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE): the territories excluded for H3.',
      '[Guaardvark install guide](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) and [Guaardvark README](https://github.com/guaardvark/guaardvark): Windows 11 through WSL2 or Docker Desktop, video models and VRAM figures.',
      '[FriedrichAI Steam page](https://store.steampowered.com/app/4111530): system requirements, the video add-on and its limits.',
      'The READMEs of [Mold](https://github.com/utensils/mold), [Open Generative AI](https://github.com/Anil-matcha/Open-Generative-AI), [NodeTool](https://github.com/nodetool-ai/nodetool), [ArcReel](https://github.com/ArcReel/ArcReel), [CozyClay](https://github.com/HaD0Yun/CozyClay), [LocalMiniDrama](https://github.com/xuanyustudio/LocalMiniDrama) and [OpenMontage](https://github.com/OpenMontageInc/OpenMontage), and the AnimateDiff [README](https://github.com/guoyww/AnimateDiff) and [commit history](https://github.com/guoyww/AnimateDiff/commits/main): why these apps are not Windows picks.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      '[SD.Next README](https://github.com/vladmandic/sdnext): README and project site: platforms, hardware, install method and licence.',
      '[AI Playground README](https://github.com/intel/AI-Playground): README and project site: platforms, hardware, install method and licence.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image and video generation tools with vision and OCR tools, one job at a time.',
      '[Best Local AI Video Generator Apps](/power-local-llm/best-local-video-generation-apps): the parent list with picks for Windows, Mac and Linux.',
      '[Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps): the neighbour list for still images, with picks for Windows, Mac and Linux.',
      '[Best Local AI Video Editing Apps for Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows) and [Best Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps): the neighbour lists for cutting and finishing clips after you generate them.',
      '[Best Local AI Music and Audio Apps for Windows](/power-local-llm/best-local-ai-music-audio-apps-for-windows) and [Best Local AI Music and Audio Apps](/power-local-llm/best-local-ai-music-audio-apps): the neighbour lists for songs and sound, which some video apps also make.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): the wider Windows list for chat, images, voice and code.',
      '[Invideo vs Local AI Video](/power-local-llm/local-ai-video-generation-vs-cloud): the comparison of local video models with a cloud service, including licences and the hardware gate.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Video generation', 'Windows', 'GPU'],
  labels: {
    facts: 'Facts from the app record',
    price: 'Price',
    platforms: 'Platforms',
    licence: 'Licence',
    runs: 'Runs',
    lastUpdate: 'Last update',
    notDated: 'no dated update recorded',
    readReview: 'Read the review',
    selfHosted: 'Self-hosted',
    quietWarning: 'This app has had no update since {date}, so it may be unmaintained; check before relying on it.',
    colApp: 'App',
    colBestFor: 'Best for',
  },
}

export const spec: ListSpec = {
  slug: 'best-local-video-generation-apps-for-windows',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-video-generation-apps',
  roundup: { cats: ['video-generation'], plat: 'win', include: ['ai-playground', 'comfyui', 'friedrichai'], exclude: ['loci-ai', 'cozyclay', 'animatediff', 'arcreel', 'mold', 'localminidrama', 'openmontage'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
