// Local AI App Directory — Netron (layer: free, open-source MIT viewer for neural network, deep learning and machine learning model files; browser, desktop (macOS, Windows, Linux) and Python package)
// Added 2026-12-22 at the owner's request (ordered app list). No maker outreach — independent PromptQuorum entry; no founder-review badge. NOT hands-on tested.
// Sources read 2026-12-22: github.com/lutzroeder/netron (GitHub API metadata, README, LICENSE, package.json, source/app.js, source/browser.js, latest release v9.4.1 with asset list, commits), netron.app (home page).
// Notes:
// - Licence: MIT (GitHub API, LICENSE file "Copyright (c) Lutz Roeder", package.json).
// - Version: 9.4.1, GitHub release v9.4.1 published 2026-12-18T15:37Z (assets: Windows setup .exe, macOS .dmg and .zip, Linux .deb and .rpm); last commit on main 2026-12-22T06:17Z ("Update dagre.js").
// - Stars: GitHub API 33808 on 2026-12-22.
// - Price: free (MIT, no paid tier mentioned anywhere in README or repository).
// - What it is: a model-file viewer, not an AI app. It draws the graph of ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors and NumPy files;
//   MLIR, JAX, GGUF, RKNN, ncnn, MNN, PaddlePaddle and scikit-learn are "experimental" (README). It does not run models, so engine is 'external' (no inference in-process) and there is no compare segment.
// - Install (README): browser version at netron.app, macOS .dmg or `brew install --cask netron`, Linux .deb/.rpm, Windows .exe or `winget install -s winget netron`, Python `pip install netron`.
// - locality 'local': no AI model or account involved; you open files you already have. Privacy notes come from the source code, not from a policy (none found): source/browser.js of the packaged browser build shows a notice
//   "This app uses cookies to report errors and anonymous usage information" and reports page views and errors through Google Analytics (measurement ID in the code), after an ipinfo.io country lookup decides whether to show the notice;
//   source/app.js calls electron-updater's checkForUpdates in packaged desktop builds. PromptQuorum did not inspect network traffic. Wording in the review is attributed ("according to the source code").
// - HQ country: NOT set. No privacy policy, terms or imprint exist in the repository or on netron.app; the maintainer is an individual (GitHub user lutzroeder). No flag per owner rule.
// - Category: dev-tools-testing-docs only (no category fits a model viewer exactly; quantization-conversion would add it to the inference-engines compare segment, which does not describe it). No compare attributes.
// Last upstream update: 2026-12-22 (last commit on main; latest release v9.4.1 on 2026-12-18; GitHub API 2026-12-22) -> NOT stale (3-month rule; 0 days).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'netron',
  name: 'Netron',
  categories: ['dev-tools-testing-docs'],
  interfaces: ['web', 'desktop', 'cli'],
  locality: 'local', // viewer for model files you already have; no AI model or account; browser, desktop and pip package (README)
  platforms: ['web', 'mac', 'win', 'linux'],
  worksWith: ['ONNX', 'TensorFlow Lite', 'PyTorch', 'Core ML', 'Keras', 'Safetensors', 'GGUF (experimental)'], // README
  engine: 'external', // no inference in-process: it only draws the model graph
  license: 'MIT', // GitHub API, LICENSE file, package.json
  price: 'free', // MIT; no paid tier mentioned
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // no hardware requirement stated in README
  stars: 33808, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['build'],
  url: 'netron.app',
  storeLinks: {
    web: 'https://netron.app',
    github: 'https://github.com/lutzroeder/netron',
  },
  installEffort: 'installer',
  installEvidence: 'On 2026-12-22 the README offered the browser version at netron.app, a macOS .dmg (or brew cask), Linux .deb and .rpm, a Windows .exe (or winget) and `pip install netron`. GitHub release v9.4.1 (2026-12-18) listed Netron-Setup-9.4.1.exe, Netron-9.4.1.dmg, Netron-9.4.1-mac.zip, Netron-9.4.1-amd64.deb and Netron-9.4.1-x86_64.rpm. No account or API key is mentioned.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, webUi: true, cliTool: true },
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/lutzroeder/netron/commits/main (last commit 2026-12-22; latest release v9.4.1, 2026-12-18)',
  pqReview: { date: '2026-12-22', version: '9.4.1', versionSourceUrl: 'https://github.com/lutzroeder/netron/releases/tag/v9.4.1' },
  tagline: {
    en: 'Free, open-source (MIT) viewer for neural network, deep learning and machine learning model files. It runs in the browser, as a desktop app for macOS, Windows and Linux, or from Python, and it draws the model graph without running the model',
    de: 'Kostenloser, quelloffener (MIT) Viewer für Modelldateien neuronaler Netze, Deep Learning und Machine Learning. Er läuft im Browser, als Desktop-App für macOS, Windows und Linux oder aus Python und zeichnet den Modellgraphen, ohne das Modell auszuführen',
    fr: 'Visionneuse gratuite et open source (MIT) pour les fichiers de modèles de réseaux de neurones, de deep learning et de machine learning. Elle fonctionne dans le navigateur, comme appli de bureau pour macOS, Windows et Linux, ou depuis Python, et dessine le graphe du modèle sans l’exécuter',
    ja: 'ニューラルネットワーク、ディープラーニング、機械学習のモデルファイルを表示する無料のオープンソース（MIT）ビューア。ブラウザ、macOS・Windows・Linux用デスクトップアプリ、Pythonから使え、モデルを実行せずにグラフを描画します',
    zh: '免费开源（MIT）的神经网络、深度学习和机器学习模型文件查看器。可在浏览器、macOS、Windows 和 Linux 桌面应用或 Python 中使用，只绘制模型结构图，不运行模型',
    es: 'Visor gratuito y de código abierto (MIT) para archivos de modelos de redes neuronales, deep learning y machine learning. Funciona en el navegador, como app de escritorio para macOS, Windows y Linux o desde Python, y dibuja el grafo del modelo sin ejecutarlo',
    pt: 'Visualizador gratuito e de código aberto (MIT) para arquivos de modelos de redes neurais, deep learning e machine learning. Funciona no navegador, como app de desktop para macOS, Windows e Linux ou a partir do Python, e desenha o grafo do modelo sem executá-lo',
    ar: 'عارض مجاني ومفتوح المصدر (MIT) لملفات نماذج الشبكات العصبية والتعلم العميق وتعلّم الآلة. يعمل في المتصفح أو كتطبيق لسطح المكتب على macOS وWindows وLinux أو من Python، ويرسم مخطط النموذج دون تشغيله',
    ko: '신경망, 딥러닝, 머신러닝 모델 파일을 보여 주는 무료 오픈소스(MIT) 뷰어입니다. 브라우저, macOS·Windows·Linux 데스크톱 앱, Python에서 쓸 수 있으며 모델을 실행하지 않고 모델 그래프만 그립니다',
  },
  reviewSlug: 'netron-review',
  lastVerifiedDate: '2026-12-22',
}
