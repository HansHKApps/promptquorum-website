# Orange Data Mining (read for /power-local-llm/orange-data-mining-review)

Original source: https://orangedatamining.com

## 1. Not said up front
- The FAQ says Orange works without an internet connection, except embedding widgets, which send data to the server | https://orangedatamining.com/faq/ | read 2026-12-25
- Text add-on 1.18.0 runs all Document Embedding models locally (downloaded on first use); Image Analytics 0.14.0 computes embeddings locally with ONNX Runtime | https://github.com/biolab/orange3-text/releases/tag/1.18.0 , https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0 | read 2026-12-25
- Source code still sends data to api.garaza.io for: image embedders VGG-16, VGG-19, Painters, DeepLoc, openface and the non-local Inception v3 entry; Semantic Viewer; mBERT keywords; Score Documents' SBERT similarity | https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py , https://github.com/biolab/orange3-text/tree/master/orangecontrib/text | read 2026-12-25
- Usage statistics are sent only if the setting is switched on (default False) | https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py | read 2026-12-25

## 2. Known problems
- Windows 11 Smart App Control can block Orange 3.41.0; a maintainer wrote on 2026-11-17 that there was no other solution than disabling it | https://github.com/biolab/orange3/issues/7371 (user report + maintainer comment), https://orangedatamining.com/download/ | read 2026-12-25

## 3. Reasons for care
- Turning off Smart App Control lowers a Windows protection for all programs (our judgement); Image/Text features download models on first use

## 4. Alternatives (and when each is better)
- ilastik: interactive image segmentation and classification
- FiftyOne: curating computer vision datasets
- dux: plain-language questions about data files with a local model

## 5. What our page adds
- Which widgets run locally and which still use a server; the Smart App Control issue

## Freshness
- Orange 3.41.0, 2026-11-08 | https://github.com/biolab/orange3/releases/tag/3.41.0
- Last substantive commit on master 2026-12-14 | https://github.com/biolab/orange3/commits/master
- Add-ons: Text 1.18.1 and Image Analytics 0.14.0, 2026-12-22
