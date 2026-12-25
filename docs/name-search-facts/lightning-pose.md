# Lightning Pose (read for /power-local-llm/lightning-pose-review)

## 1. Not said up front
- Core code is MIT, but the pre-trained Mighty Mouse weights are CC BY-NC 4.0 (non-commercial) | https://huggingface.co/paninski-lab/mightymouse-v14-base | read 2026-12-25
- The documentation says the DINOv3 licence also applies to the DINOv3-derived parts of Mighty Mouse | https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html | read 2026-12-25
- The app adds Umami web analytics to its browser page unless DO_NOT_TRACK=1; a notice is printed in the terminal at start | https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py | read 2026-12-25
- Maintainers recommend a GPU with at least 8 GB, preferably 16 GB | https://lightning-pose.readthedocs.io/en/latest/source/faqs.html | read 2026-12-25

## 2. Known problems
- macOS runs on CPU only; no semi-supervised training on macOS or native Windows; Windows app does not show predictions in the Viewer | https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html | read 2026-12-25
- Open Windows issues in the app repository: 218, 219, 220, 221 | https://github.com/paninski-lab/lightning-pose-app/issues | read 2026-12-25
- App startup exits with an upgrade prompt when PyPI has a newer version unless LP_IGNORE_UPGRADE=1 (source read, not run) | https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py | read 2026-12-25
- SLEAP conversion bug (issue 536) closed; fix listed in release 2.5.2 | https://github.com/paninski-lab/lightning-pose/releases/tag/v2.5.2 | read 2026-12-25

## 3. Reasons for care
- Usage analytics on by default (see 1); upgrade check calls PyPI at start (see 2)
- README states Linux or WSL with NVIDIA GPU is required; the OS page lists partial macOS and Windows support | https://github.com/paninski-lab/lightning-pose | read 2026-12-25
- No privacy policy or imprint page found on the documentation site or repositories | https://lightning-pose.readthedocs.io | read 2026-12-25

## 4. Alternatives (and when each is better)
- Label Studio, CVAT, Labelme: general annotation tools, better when the job is labeling rather than training animal pose models | /power-local-llm/label-studio-review, cvat-review, labelme-review
- DeepLabCut and SLEAP: other pose tools; Lightning Pose can convert their labels | https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html | read 2026-12-25

## 5. What our page adds
- Licence split, analytics default and per-OS limits in one place, with sources
