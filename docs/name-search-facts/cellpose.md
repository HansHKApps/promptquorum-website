# Cellpose (read for /power-local-llm/cellpose-review)

## 1. Not said up front
- README: all Cellpose models are trained on data licensed CC-BY-NC; the Cellpose annotated dataset is also CC-BY-NC. The line sits mid-page, under the v4.2+ update | https://github.com/MouseLand/cellpose#readme | read 2026-12-25
- Code licence is BSD-3-Clause (copyright Howard Hughes Medical Institute); the Hugging Face model card is tagged bsd-3-clause | https://github.com/MouseLand/cellpose/blob/main/LICENSE and https://huggingface.co/mouseland/cellpose-sam | read 2026-12-25
- Issue 1510 (opened 2026-12-10) asks about commercial use of fine-tuned cpsam models; maintainer carsen-stringer replied 2026-12-21 that HHMI's IP team is preparing a statement to be added to the README. No statement in the README on the read date | https://github.com/MouseLand/cellpose/issues/1510 | read 2026-12-25
- First run of a model downloads weights: cpsam_v2 (default) 1,233,586,851 bytes, cpdino-vitb 343,599,997 bytes | https://huggingface.co/mouseland/cellpose-sam/tree/main | read 2026-12-25
- The downloadable Windows/Mac executables named in the README are for Cellpose 1.0, Intel, no GPU | README | read 2026-12-25
- CellposeDINO models need the separate DINOv3 package (Meta, DINOv3 License) | README, https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md | read 2026-12-25

## 2. Known problems
- macOS: docs say less well tested than Windows 10 and Ubuntu 18.04 | https://cellpose.readthedocs.io/en/latest/installation.html | read 2026-12-25
- User report: BFloat16 error on the MPS backend; reporter on an Intel Mac, another user traced a similar case to an x86 conda install | https://github.com/MouseLand/cellpose/issues/1468 | read 2026-12-25
- GUI does not autosave after running a model; save with Ctrl+S; the image folder must be writable | https://cellpose.readthedocs.io/en/latest/gui.html | read 2026-12-25
- GUI takes no input while computing; no native multiclass segmentation | https://cellpose.readthedocs.io/en/latest/faq.html | read 2026-12-25
- AMD ROCm acceleration on Linux only, not Windows | installation docs | read 2026-12-25

## 3. Reasons for care
- The upload box on cellpose.org and the Hugging Face Space run on a server (images leave the computer); the Space needs a free account | https://www.cellpose.org , README | read 2026-12-25
- cellpose.org loads Google Analytics; /privacy and /impressum return 404 | https://www.cellpose.org | read 2026-12-25
- Source (v4.3): weights from huggingface.co (cellpose/models.py); GUI fetches a logo and a help image from cellpose.org when missing (cellpose/gui/gui.py). A text search found no telemetry library in the package; this is not a traffic audit | GitHub main, commit 9a86c9a4 | read 2026-12-25

## 4. Alternatives (and when each is better)
- ilastik: learns from brush strokes, ready-made installers | /power-local-llm/ilastik-review
- Labelme: desktop annotation for your own training data | /power-local-llm/labelme-review
- CVAT: team annotation on a self-hosted server | /power-local-llm/cvat-review

## 5. What our page adds
- Licence split (code vs. training data) and the open commercial-use question, version and date, download sizes, local vs. browser-demo data flow, alternatives.

## Release and HQ
- Release v4.3, 2026-12-22 (GitHub release and PyPI 4.3); latest commit on main 2026-12-22 (9a86c9a4). Not stale.
- HQ: US. No Cellpose privacy policy or imprint exists; LICENSE names Howard Hughes Medical Institute, setup.py lists a janelia.hhmi.org author address, and the Stringer Lab page at Janelia gives Ashburn, Virginia | https://www.janelia.org/lab/stringer-lab | read 2026-12-25
