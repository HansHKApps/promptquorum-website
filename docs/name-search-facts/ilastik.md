# ilastik (read for /power-local-llm/ilastik-review)

## 1. Not said up front
- GPU builds speed up pre-trained neural network models on NVIDIA GPUs; other workflows work as before. | https://www.ilastik.org/documentation/basics/installation.html | read 2026-12-25
- At least 8 GB RAM; 32 GB for Autocontext on large 3D data. | same page | read 2026-12-25
- Learning weights in Tracking with Learning needs a commercial solver. | same page | read 2026-12-25

## 2. Known problems
- Open issue 1075: memory leak and speed with TXY data (user report, not reproduced). | https://github.com/ilastik/ilastik/issues/1075 | read 2026-12-25
- Apple Silicon: only 2D networks accelerated (1.4.1 notes). | https://www.ilastik.org/download.html | read 2026-12-25

## 3. Reasons for care
- We found no privacy policy or imprint on ilastik.org. | https://www.ilastik.org | read 2026-12-25
- Remote neural network workflow computes on a TikTorch server. | https://www.ilastik.org/documentation/nn/nn | read 2026-12-25

## 4. Alternatives (and when each is better)
- Labelme, CVAT, Label Studio: better for creating annotations to train a model elsewhere. | our reviews | read 2026-12-25

## 5. What our page adds
- Which build to download, memory and solver needs, data flow, annotation alternatives, 9 languages. Nothing installed or tested.
